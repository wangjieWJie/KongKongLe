/**
 * 离线自检：记录层（CSV 格式 + 会话管理）
 * 运行： node selftest-files.mjs
 *
 * 没有 plus 环境时 files.js 会自动退回 uni 本地存储，所以这里用一个内存版 uni 就能把
 * 「连接即记录 / 改名不断数据 / 续写 / 收尾 / 迁移旧记录」整套流程跑一遍。
 */
import * as CSV from './common/csvlog.js'
import * as Recorder from './common/recorder.js'

let pass = 0
let fail = 0
function check(name, got, want) {
	const ok = String(got) === String(want)
	ok ? pass++ : fail++
	console.log(`${ok ? '✓' : '✗'} ${name}`)
	if (!ok) console.log(`   得到 ${got}\n   期望 ${want}`)
}
function ok(name, cond, extra) {
	cond ? pass++ : fail++
	console.log(`${cond ? '✓' : '✗'} ${name}${cond || !extra ? '' : '  → ' + extra}`)
}

/* ---------------- 内存版 uni ---------------- */
const mem = new Map()
globalThis.uni = {
	getStorageSync: (k) => (mem.has(k) ? mem.get(k) : ''),
	setStorageSync: (k, v) => { mem.set(k, v) },
	removeStorageSync: (k) => { mem.delete(k) },
	getStorageInfoSync: () => ({ keys: Array.from(mem.keys()) })
}

/* ---------------- CSV 纯函数 ---------------- */
console.log('— CSV 格式 —')
const ts = new Date(2026, 11, 11, 15, 47, 5).getTime()
check('时间戳格式化', CSV.stamp(ts), '2026-12-11 15:47:05')
check('时间戳回环', CSV.parseStamp('2026-12-11 15:47:05'), ts)
check('名字清洗', CSV.sanitizeName('电动车/充电器, 夜间', 'x'), '电动车_充电器_ 夜间')
check('空名字有兜底', CSV.sanitizeName('   ', '未命名'), '未命名')
check('重名加序号', CSV.uniqueName('a', ['a', 'a(2)']), 'a(3)')

const line = CSV.pointLine({
	ts, ok: true, power: 567.8, volt: 229.3, amp: 2.592,
	pfDev: 0.95, pfCalc: 0.955, devKwh: 3.32, devMin: 603,
	moneyCalc: 1.83, moneyRaw: 1.98, raw: null
})
check('数据行列序', line, '2026-12-11 15:47:05,1,567.8,229.3,2.592,0.95,0.955,3.32,603,1.83,1.98,')

const bad = CSV.parsePoint('这不是一行数据')
check('坏行不抛异常', bad, 'null')

const parsedOne = CSV.parsePoint(line)
check('回读功率', parsedOne.power, 567.8)
check('回读 PF', parsedOne.pfDev, 0.95)
check('回读时长', parsedOne.devMin, 603)
check('回读 8 位金额', parsedOne.moneyRaw, 1.98)

// 统计：10 个点、每点间隔 1 秒、功率恒 2000 W → 9 秒 × 2000 W
const pts = []
for (let i = 0; i < 10; i++) {
	pts.push({ ts: ts + i * 1000, ok: true, power: 2000, volt: 220, amp: 9.2, pfDev: 0.98, pfCalc: 0.988, devKwh: 1 + i * 0.01, devMin: 100 + i })
}
const sum = CSV.summarize(pts, 1)
check('点数', sum.n, 10)
check('积分电量', sum.kwh.toFixed(6), '0.005000')
check('峰值', sum.peak, 2000)
check('表读数增量', (sum.devKwh1 - sum.devKwh0).toFixed(2), '0.09')
check('无断档', sum.gaps, 0)

// 中间插一个 30 秒空档：应识别为断档，且跨断档不积分
const ptsGap = pts.slice(0, 5).concat(pts.slice(5).map((p) => Object.assign({}, p, { ts: p.ts + 30000 })))
const sumGap = CSV.summarize(ptsGap, 1)
check('识别 1 处断档', sumGap.gaps, 1)
// 8 个 1 秒间隔 × 2000 W = 16000 J；中间那 31 秒的空档必须被跳过
check('断档不计入积分', sumGap.kwh.toFixed(6), '0.004444')

/* ---------------- 会话流程 ---------------- */
console.log('\n— 记录会话 —')
// 预置一条旧版记录，验证迁移
mem.set('watt_sessions_v1', [{
	name: '旧记录 A', ts0: ts - 3600000, ts1: ts - 3599000, kwh: 0.02, peak: 800, avg: 400,
	dev0: 1.0, dev1: 1.02, price: 0.55, interval: 1,
	s: [[0, 400, 1.8], [1000, 800, 3.6], [2000, 400, 1.8]]
}])

const st = await Recorder.init()
check('无 plus 时退回存储模式', st.mode, 'storage')
ok('旧记录已迁移成文件', mem.has('eyefile:旧记录 A.csv'), '找不到 旧记录 A.csv')
ok('旧存储键原样保留', !!mem.get('watt_sessions_v1'))
check('迁移标记已写', mem.get('eye_migrated_v1'), '1')
const legacyText = mem.get('eyefile:旧记录 A.csv')
ok('迁移文件带 UTF-8 BOM（Excel 不乱码）', legacyText.charCodeAt(0) === 0xFEFF)
ok('迁移文件带头注释', legacyText.replace(/^\uFEFF/, '').indexOf('#EVEYE1') === 0)
ok('迁移文件标了 legacy', legacyText.indexOf('legacy=1') > 0)
check('迁移保留了 3 个点', CSV.parseText(legacyText).points.length, 3)

// 新会话
const s1 = await Recorder.begin({ mac: '26:04:18:00:F3:32', interval: 1 })
ok('会话名默认是「月-日 时:分」', /^\d{2}-\d{2} \d{2}:\d{2}$/.test(s1.name), s1.name)

for (let i = 0; i < 12; i++) {
	await s1.push({ ts: Date.now() + i * 1000, ok: true, power: 2000 + i, volt: 229.3, amp: 9, pfDev: 0.95, pfCalc: 0.96, devKwh: 3.32 + i * 0.01, devMin: 603 + i, moneyCalc: 1.83, moneyRaw: 1.98 })
}
await s1.flush()
let text = mem.get('eyefile:' + s1.file)
check('12 个点全部落盘', CSV.parseText(text).points.length, 12)
ok('每 5 点落盘（有 2 次以上中间写）', text.split('#EVENT').length >= 2)
check('内存缓冲已清空', s1._buf.length, 0)

// 改名：数据必须一行不少，且目录里只有一个文件
const oldFile = s1.file
const newName = await s1.rename('电动车充电器')
check('改名成功', newName, '电动车充电器')
check('旧文件没了', mem.has('eyefile:' + oldFile), false)
const renamed = mem.get('eyefile:电动车充电器.csv')
check('改名后点数不变', CSV.parseText(renamed).points.length, 12)
ok('改名后文件头没被重写', renamed.indexOf('#EVEYE1') > 0)
const filesNow = await Recorder.list()
check('目录里只有 1 条新记录 + 1 条迁移记录', filesNow.length, 2)

// 改名后继续写，还是同一个文件
await s1.push({ ts: Date.now() + 20000, ok: false, power: 2100, volt: 229, amp: 9.1, pfDev: 0.95, pfCalc: 0.96, devKwh: 3.45, devMin: 616 })
await s1.flush()
const after = mem.get('eyefile:电动车充电器.csv')
const pAfter = CSV.parseText(after)
check('继续写入后 13 个点', pAfter.points.length, 13)
check('失败帧标记 ok=0', pAfter.points[12].ok, false)

// 收尾
await s1.finish('test')
const closed = mem.get('eyefile:电动车充电器.csv')
ok('#STATE closed 已写入', closed.indexOf('#STATE closed') > 0)
const eList = await Recorder.list()
const target = eList.find((x) => x.name === '电动车充电器')
ok('列表状态为封闭', target && target.state === 'closed', JSON.stringify(target && target.state))
check('列表点数', target.n, 13)

// 断点续写：再造一个没写收尾的文件，init 应该能认出来
const s2 = await Recorder.begin({ mac: '26:04:18:00:F3:32', interval: 2 })
await s2.push({ ts: Date.now(), ok: true, power: 100, volt: 230, amp: 0.5, devKwh: 1, devMin: 1 })
await s2.flush()
const s2Name = s2.name
const st2 = await (async () => {
	const mod = await import('./common/recorder.js?' + Date.now())
	return mod.init()
})()
ok('重启后发现未结束的记录', st2.resumed && st2.resumed.name === s2Name, JSON.stringify(st2.resumed))
const s3 = await Recorder.resume(st2.resumed, { mac: '26:04:18:00:F3:32', interval: 2 })
for (let i = 0; i < 3; i++) {
	await s3.push({ ts: Date.now() + i * 2000, ok: true, power: 120, volt: 230, amp: 0.6, devKwh: 1, devMin: 1 })
}
await s3.finish('resume-test')
const resumedText = mem.get('eyefile:' + s2Name + '.csv')
check('续写接在同一份里', CSV.parseText(resumedText).points.length, 4)
ok('续写有 resume 事件', resumedText.indexOf('resume') > 0)

// 探针会话：只有 2 个点就结束，文件要被丢掉，列表里不该出现
const probe = await Recorder.begin({ mac: '26:04:18:00:F3:32', interval: 1 })
await probe.push({ ts: Date.now(), ok: true, power: 5, volt: 230, amp: 0.02 })
await probe.push({ ts: Date.now() + 1000, ok: true, power: 6, volt: 230, amp: 0.02 })
const pr = await probe.finish('probe')
ok('短会话被识别为探针', pr && pr.dropped === true)
ok('探针文件已删除', !mem.has('eyefile:' + probe.name + '.csv'))

// 导出：没有公共下载目录时必须明确失败，不能假装成功
const ex = await Recorder.exportAll()
check('导出失败数等于记录数', ex.fail.length, ex.total)
ok('失败有原因', ex.fail.length === 0 || !!ex.fail[0].msg)

// 删除
const beforeDel = (await Recorder.list()).length
await Recorder.removeRecord('电动车充电器')
const afterDel = (await Recorder.list()).length
check('删除后少一条', afterDel, beforeDel - 1)

// 抽样
const many = []
for (let i = 0; i < 5000; i++) many.push({ ts: i * 1000, power: i, volt: 220, amp: 1, ok: true })
check('抽稀到 1200 点', CSV.thin(many, 1200).length, 1200)
check('抽稀保留首点', CSV.thin(many, 1200)[0].power, 0)
check('抽稀保留末点', CSV.thin(many, 1200)[1199].power, 4999)

console.log(`\n结果：通过 ${pass} 项，失败 ${fail} 项`)
process.exit(fail === 0 ? 0 : 1)