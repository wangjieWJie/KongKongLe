/**
 * 离线自检：protocol.js 产出的帧必须与实测抓包逐字节一致
 * 运行： node selfcheck.mjs
 */
import {
	macToKey, buildFrame, readPayload, clearPayload,
	parseStream, decodeData, decodeAck, crc16
} from './common/protocol.js'

const MAC = '26:04:18:00:F3:32'
const key = macToKey(MAC)
let pass = 0, fail = 0

function hex(u8) {
	return Array.from(u8).map(b => b.toString(16).padStart(2, '0')).join(' ')
}
function check(name, got, want) {
	const ok = got === want
	ok ? pass++ : fail++
	console.log(`${ok ? '✓' : '✗'} ${name}`)
	if (!ok) console.log(`   得到 ${got}\n   期望 ${want}`)
}

console.log(`MAC ${MAC} → key 0x${key.toString(16).toUpperCase()}`)
check('key 应为 0x67', '0x' + key.toString(16).toUpperCase(), '0x67')

const cases = [
	['读数    ', readPayload(), '8b 8a 67 64 e4 ec e4 6e 57'],
	['金额清零', clearPayload('money'), '8b 8a 67 62 eb ee ef 10 e4 61 77'],
	['时间清零', clearPayload('time'), '8b 8a 67 62 eb ee ee 11 e4 7c 42'],
	['电量清零', clearPayload('energy'), '8b 8a 67 62 eb ee ed 12 e4 5b 1d'],
	['全部清零', clearPayload('all'), '8b 8a 67 62 eb ee ec 13 e4 46 28']
]
for (const [name, pl, want] of cases) {
	check(name + ' 帧', hex(buildFrame(pl, key)), want)
}

// 用真实抓包的一帧反向解析
const capturedWire = '8b 8a 67 64 e4 ec e4 6e 57' // 读数命令
const st = parseStream(capturedWire.split(' ').map(h => parseInt(h, 16)), key)
check('回环解析出 1 帧', String(st.frames.length), '1')

// 真实数据帧（22:29:04 空载，payload 已解 0x8C）
const payload = [0x08, 0x1d, 0, 0, 0, 0, 0x05, 0, 0, 0, 0x85, 0, 0, 0x08, 0xf5, 0, 0, 0, 0x19, 0x64, 0, 0, 0, 0x37, 0, 0, 0, 0x02, 0, 0, 0x05, 0x67]
const d = decodeData(payload)
console.log('\n解码空载帧：')
console.log(`  功率 ${d.power} W   电压 ${d.volt} V   电流 ${d.amp} A`)
console.log(`  累计电量 ${d.devKwh} kWh   时长 ${d.devMin} 分   金额 ${d.devMoney} 元`)
console.log(`  单价 ${d.price} 元/度   告警 ${d.alarmW} W   校验 ${d.chkOk ? '通过' : '失败'}`)
check('功率 0', String(d.power), '0')
check('电压 229.3', String(d.volt), '229.3')
check('电量 0.05', String(d.devKwh), '0.05')
check('时长 133', String(d.devMin), '133')
check('金额 0.02', String(d.devMoney), '0.02')
check('单价 0.55', String(d.price), '0.55')
check('告警 6500', String(d.alarmW), '6500')
check('累加和校验', String(d.chkOk), 'true')

// 真实应答帧
const ack = [0x07, 0x0d, 0, 0, 0, 0, 0, 0, 0, 0x85, 0, 0, 0, 0x02, 0x05, 0xa0]
const a = decodeAck(ack)
check('应答时长 133', String(a.minutes), '133')
check('应答金额 0.02', String(a.money), '0.02')
check('应答校验', String(a.chkOk), 'true')

/* ------------------------------------------------------------------
 * 分包回归测试
 * 真机 MTU=23 时，38 字节的帧会拆成 20 + 18 两条通知送达。
 * 曾经因为「帧不完整时丢掉帧头」，导致永远凑不出一帧、全 0 无数据。
 * ------------------------------------------------------------------ */
const wire38 = Array.from(buildFrame(payload.map(b => b ^ 0x8C), key))
console.log(`\n构造一条 38 字节数据帧：${wire38.length} 字节`)

function feed(chunks) {
	let buf = []
	let got = 0
	chunks.forEach((c) => {
		buf = buf.concat(c)
		const r = parseStream(buf, key)
		buf = Array.from(r.rest)
		got += r.frames.length
	})
	return { got, left: buf.length }
}

const t1 = feed([wire38.slice(0, 20), wire38.slice(20)])
check('20+18 分包能拼出 1 帧', String(t1.got), '1')
check('拼完后缓冲区干净', String(t1.left), '0')

const bytewise = []
for (let i = 0; i < wire38.length; i++) bytewise.push([wire38[i]])
check('逐字节喂入能拼出 1 帧', String(feed(bytewise).got), '1')

check('10 字节一片能拼出 1 帧',
	String(feed([wire38.slice(0, 10), wire38.slice(10, 20), wire38.slice(20, 30), wire38.slice(30)]).got), '1')

check('前面掺垃圾也能找到帧',
	String(feed([[0x11, 0x22, 0x33], wire38.slice(0, 20), wire38.slice(20)]).got), '1')

const t2 = feed([wire38.concat(wire38)])
check('一次到两帧能全取出', String(t2.got), '2')
check('两帧后缓冲区干净', String(t2.left), '0')

// 分包拼出的帧必须能正确解码
let buf2 = []
let frame2 = null
;[wire38.slice(0, 20), wire38.slice(20)].forEach((c) => {
	buf2 = buf2.concat(c)
	const r = parseStream(buf2, key)
	buf2 = Array.from(r.rest)
	if (r.frames.length) frame2 = r.frames[0]
})
const d2 = decodeData(frame2 && frame2.payload)
check('分包帧解码电压 229.3', String(d2 && d2.volt), '229.3')
check('分包帧校验通过', String(d2 && d2.chkOk), 'true')

/* ------------------------------------------------------------------
 * v1.3 字段回归：电量/时长变 16 位、PF 取 b17
 * 基准帧 19:35:0x 实测，用来锁死口径，谁改坏了立刻红
 * ------------------------------------------------------------------ */
function fixSum(p) {
	let s = 0
	for (let i = 0; i < 31; i++) s += p[i]
	p[31] = s & 0xFF
	return p
}
function h(s) {
	return s.trim().split(/\s+/).map((x) => parseInt(x, 16))
}

const baseRaw = h('08 1D 00 00 00 01 4C 00 00 02 5B 16 2E 08 F5 0A 20 5F 19 64 00 00 00 37 00 00 00 C6 00 00 05 23')
const sum31 = baseRaw.slice(0, 31).reduce((a, b) => a + b, 0) & 0xFF
if (sum31 !== baseRaw[31]) {
	console.log(`  注意：笔记里的基准帧 b31=0x${baseRaw[31].toString(16)}，但前 31 字节累加为 0x${sum31.toString(16)}，两者不一致（多半是抄写笔误，字段值本身自洽）`)
}
const base = fixSum(baseRaw.slice())
const db = decodeData(base)
console.log('\n基准帧解码：')
console.log(`  功率 ${db.power} W  电压 ${db.volt} V  电流 ${db.amp} A  PF ${db.pfDev}（自算 ${db.pfCalc.toFixed(3)}）`)
console.log(`  电量 ${db.devKwh} kWh  时长 ${db.devMin} 分  金额 ${db.devMoney} 元`)
check('基准帧 电量 3.32', String(db.devKwh), '3.32')
check('基准帧 时长 603', String(db.devMin), '603')
check('基准帧 功率 567.8', String(db.power), '567.8')
check('基准帧 电压 229.3', String(db.volt), '229.3')
check('基准帧 电流 2.592', String(db.amp), '2.592')
check('基准帧 PF 0.95', String(db.pfDev), '0.95')
check('基准帧 金额 1.98', String(db.devMoney), '1.98')
check('基准帧 校验（b31 按前 31 字节重算）', String(db.chkOk), 'true')
check('自算 PF 与设备值接近', Math.abs(db.pfCalc - db.pfDev) < 0.05 ? 'yes' : 'no', 'yes')

// 进位：b5 从 00 跳到 01、b6 从 FF 回卷到 00，读数必须连续，不能掉回 0
const carryA = fixSum(base.slice())
carryA[5] = 0x00
carryA[6] = 0xff
const carryB = base.slice()
carryB[5] = 0x01
carryB[6] = 0x00
const da = decodeData(carryA)
const dbb = decodeData(carryB)
check('进位前 2.55', String(da.devKwh), '2.55')
check('进位后 2.56', String(dbb.devKwh), '2.56')
check('进位前后连续', dbb.devKwh - da.devKwh < 0.02 ? 'yes' : 'no', 'yes')

// 时长进位：b9 从 00 到 01、b10 从 FF 回卷
const minA = fixSum(base.slice())
minA[9] = 0x00
minA[10] = 0xff
const minB = base.slice()
minB[9] = 0x01
minB[10] = 0x00
check('时长进位前 255', String(decodeData(minA).devMin), '255')
check('时长进位后 256', String(decodeData(minB).devMin), '256')

console.log(`\n结果：通过 ${pass} 项，失败 ${fail} 项`)
process.exit(fail === 0 ? 0 : 1)