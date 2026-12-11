/**
 * 电瞳 —— 记录文件（CSV）格式
 *
 * 设计目标：一条会话 = 一个文件，文件自包含，脱离 App 也能看懂、能被 Excel 打开。
 * 纯函数，不依赖 uni / plus，可以在 Node 里直接跑测试（selftest-files.mjs）。
 *
 * 文件长这样：
 *   #EVEYE1 mac=26:04:18:00:F3:32 interval=1 start=2026-12-11 15:47:03 tz=+08:00
 *   2026-12-11 15:47:05,1,12.3,229.3,0.123,0.44,0.437,0.05,133,1.83,2,
 *   2026-12-11 15:47:06,1,12.4,229.3,0.124,0.44,0.437,0.05,133,1.83,2,
 *   #EVENT 2026-12-11 15:52:10 disconnect timeout
 *   #STATE closed end=2026-12-11 16:10:00 n=1234
 *
 * 列顺序固定，宁可留空也不改顺序，否则老文件全废：
 *   0 time        2026-12-11 15:47:05（本地时间，排序友好）
 *   1 ok          1 成功 / 0 失败
 *   2 power_w     有功功率
 *   3 volt_v      电压
 *   4 current_a   电流
 *   5 pf_dev      设备上报功率因数 b17/100
 *   6 pf_calc     App 按 P/(U*I) 现算，用于互检
 *   7 energy_kwh  设备累计电量 u16(b5,b6)/100
 *   8 minutes     设备累计时长 u16(b9,b10)
 *   9 money_calc  电量 × 单价
 *  10 money_raw   设备原始 b27×0.01（8 位，2.55 元回卷，仅参考）
 *  11 raw_hex     诊断模式下才有，32 字节解混淆后的十六进制
 */

export const MAGIC = '#EVEYE1'

const pad = (n) => (n < 10 ? '0' + n : '' + n)

/** 时间戳 → 2026-12-11 15:47:05（本地时间，不用 toISOString，避免时区偏移） */
export function stamp(ts) {
	const d = new Date(ts)
	return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
		' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}

/** 2026-12-11 15:47:05 → 时间戳（按本地时间解析，不用 Date.parse，安卓各版本行为不一致） */
export function parseStamp(s) {
	if (!s || s.length < 19) return 0
	const y = +s.slice(0, 4)
	const mo = +s.slice(5, 7) - 1
	const d = +s.slice(8, 10)
	const h = +s.slice(11, 13)
	const mi = +s.slice(14, 16)
	const se = +s.slice(17, 19)
	return new Date(y, mo, d, h, mi, se).getTime()
}

export function tzOffset() {
	const m = -new Date().getTimezoneOffset()
	const sign = m >= 0 ? '+' : '-'
	const a = Math.abs(m)
	return sign + pad(Math.floor(a / 60)) + ':' + pad(a % 60)
}

/** 文件名就是记录名，所以名字里不能有路径字符和逗号 */
export function sanitizeName(raw, fallback) {
	let s = String(raw == null ? '' : raw).trim()
	s = s.replace(/[\\/:*?"<>|,\r\n\t]/g, '_')
	s = s.replace(/\s+/g, ' ')
	if (s.length > 40) s = s.slice(0, 40)
	return s || (fallback || '未命名')
}

/** 默认名：12-11 15:47 */
export function defaultName(ts) {
	const d = new Date(ts || Date.now())
	return pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
}

/** 同一分钟内连开多条时加序号，避免重名 */
export function uniqueName(base, taken) {
	const set = taken || []
	if (set.indexOf(base) < 0) return base
	for (let i = 2; i < 200; i++) {
		const n = base + '(' + i + ')'
		if (set.indexOf(n) < 0) return n
	}
	return base + '-' + Date.now()
}

export function headerLine(meta) {
	const parts = [MAGIC]
	parts.push('mac=' + (meta.mac || ''))
	parts.push('interval=' + (meta.interval || 1))
	parts.push('start=' + stamp(meta.start || Date.now()))
	parts.push('tz=' + tzOffset())
	if (meta.legacy) parts.push('legacy=1')
	if (meta.note) parts.push('note=' + sanitizeName(meta.note))
	return parts.join(' ')
}

const f1 = (v) => (isFinite(v) ? (+v).toFixed(1) : '')
const f2 = (v) => (isFinite(v) ? (+v).toFixed(2) : '')
const f3 = (v) => (isFinite(v) ? (+v).toFixed(3) : '')

/**
 * 一个采样点 → 一行
 * @param {object} s {ts, ok, power, volt, amp, pfDev, pfCalc, devKwh, devMin, moneyCalc, moneyRaw, raw}
 */
export function pointLine(s) {
	const raw = s.raw && s.raw.length ? Array.from(s.raw).map((b) => (b < 16 ? '0' : '') + b.toString(16)).join('') : ''
	return [
		stamp(s.ts),
		s.ok === false ? 0 : 1,
		f1(s.power),
		f1(s.volt),
		f3(s.amp),
		s.pfDev != null ? f2(s.pfDev) : '',
		s.pfCalc != null ? f3(s.pfCalc) : '',
		s.devKwh != null ? f2(s.devKwh) : '',
		s.devMin != null ? s.devMin : '',
		s.moneyCalc != null ? f2(s.moneyCalc) : '',
		s.moneyRaw != null ? f2(s.moneyRaw) : '',
		raw
	].join(',')
}

/** 事件行：断开、重连、清零、暂停…… 让曲线上的跳变有据可查 */
export function eventLine(ts, kind, detail) {
	return '#EVENT ' + stamp(ts) + ' ' + String(kind || '').replace(/\s+/g, '_') +
		(detail ? ' ' + String(detail).replace(/[\r\n]+/g, ' ') : '')
}

export function stateLine(state, meta) {
	const m = meta || {}
	let s = '#STATE ' + state
	if (m.end) s += ' end=' + stamp(m.end)
	if (m.n != null) s += ' n=' + m.n
	if (m.reason) s += ' reason=' + String(m.reason).replace(/\s+/g, '_')
	return s
}

export function isDirective(line) {
	return line.charAt(0) === '#'
}

/** 头注释 → {magic, mac, interval, start, tz, legacy} */
export function parseHeader(line) {
	const out = { magic: '', mac: '', interval: 1, start: 0, tz: '', legacy: false }
	if (!line || line.indexOf(MAGIC) !== 0) return out
	out.magic = MAGIC
	const rest = line.slice(MAGIC.length).trim()
	rest.split(/\s+/).forEach((kv) => {
		const i = kv.indexOf('=')
		if (i < 0) return
		const k = kv.slice(0, i)
		const v = kv.slice(i + 1)
		if (k === 'mac') out.mac = v
		else if (k === 'interval') out.interval = Number(v) || 1
		else if (k === 'start') out.start = parseStamp(v.replace('_', ' '))
		else if (k === 'tz') out.tz = v
		else if (k === 'legacy') out.legacy = v === '1'
	})
	return out
}

export function parseEvent(line) {
	// #EVENT 2026-12-11 15:52:10 disconnect timeout
	const body = line.slice(line.indexOf('#EVENT') + 6).trim()
	const ts = parseStamp(body.slice(0, 19))
	const tail = body.slice(19).trim().split(/\s+/)
	return { ts, kind: tail[0] || '', detail: tail.slice(1).join(' ') }
}

export function parseState(line) {
	const out = { state: 'open', end: 0, n: null, reason: '' }
	const body = line.slice(line.indexOf('#STATE') + 6).trim()
	const first = body.split(/\s+/)[0]
	out.state = first || 'open'
	body.split(/\s+/).forEach((kv) => {
		const i = kv.indexOf('=')
		if (i < 0) return
		const k = kv.slice(0, i)
		const v = kv.slice(i + 1)
		if (k === 'end') out.end = parseStamp(v.replace('_', ' '))
		else if (k === 'n') out.n = Number(v) || 0
		else if (k === 'reason') out.reason = v
	})
	return out
}

/** 一行 → 采样点；坏行返回 null（宁可跳过也不让整份记录打不开） */
export function parsePoint(line) {
	const c = line.split(',')
	if (c.length < 2) return null
	const ts = parseStamp(c[0])
	if (!ts) return null
	const num = (i) => {
		if (i >= c.length || c[i] === '') return null
		const v = Number(c[i])
		return isFinite(v) ? v : null
	}
	let raw = null
	if (c.length > 11 && c[11]) {
		const hex = c[11].trim()
		if (hex.length >= 64 && /^[0-9a-fA-F]+$/.test(hex)) {
			raw = []
			for (let i = 0; i < 32; i++) raw.push(parseInt(hex.substr(i * 2, 2), 16))
		}
	}
	return {
		ts,
		ok: c[1] === '0' ? false : true,
		power: num(2) || 0,
		volt: num(3) || 0,
		amp: num(4) || 0,
		pfDev: num(5),
		pfCalc: num(6),
		devKwh: num(7),
		devMin: num(8),
		moneyCalc: num(9),
		moneyRaw: num(10),
		raw
	}
}

/**
 * 整份文本 → 结构
 * @returns {{header:object, points:Array, events:Array, state:object, bad:number, lines:number}}
 */
export function parseText(text) {
	const out = { header: parseHeader(''), points: [], events: [], state: { state: '?', end: 0, n: null }, bad: 0, lines: 0 }
	if (!text) return out
	// 文件头带 UTF-8 BOM（让 Excel 直接双击不乱码），解析时先剥掉
	const rows = String(text).replace(/^\uFEFF/, '').split(/\r?\n/)
	for (let i = 0; i < rows.length; i++) {
		const line = rows[i]
		if (!line) continue
		out.lines++
		if (line.indexOf('#EVEYE1') === 0) {
			out.header = parseHeader(line)
		} else if (line.indexOf('#EVENT') === 0) {
			out.events.push(parseEvent(line))
		} else if (line.indexOf('#STATE') === 0) {
			out.state = parseState(line)
		} else if (line.charAt(0) === '#') {
			// 未知指令，忽略
		} else {
			const p = parsePoint(line)
			if (p) out.points.push(p)
			else out.bad++
		}
	}
	return out
}

/**
 * 统计：曲线积分、峰值、均值、断档数、设备增量
 * 只走一遍数组，不建中间对象，几千点也很快
 */
export function summarize(points, interval) {
	const r = {
		n: 0, ok: 0, fail: 0, kwh: 0, peak: 0, avg: 0,
		pfDev: null, pfCalc: null, gaps: 0, maxGap: 0,
		devKwh0: null, devKwh1: null, min0: null, min1: null,
		start: 0, end: 0
	}
	const list = points || []
	if (!list.length) return r
	const gapLimit = Math.max(2.5 * (interval || 1) * 1000, 8000)
	let sum = 0
	let pfD = 0, pfDn = 0, pfC = 0, pfCn = 0
	for (let i = 0; i < list.length; i++) {
		const p = list[i]
		r.n++
		if (p.ok) r.ok++
		else r.fail++
		if (p.power > r.peak) r.peak = p.power
		sum += p.power
		if (p.pfDev != null && p.pfDev > 0) { pfD += p.pfDev; pfDn++ }
		if (p.pfCalc != null && p.pfCalc > 0) { pfC += p.pfCalc; pfCn++ }
		if (p.devKwh != null) {
			if (r.devKwh0 === null) r.devKwh0 = p.devKwh
			r.devKwh1 = p.devKwh
		}
		if (p.devMin != null) {
			if (r.min0 === null) r.min0 = p.devMin
			r.min1 = p.devMin
		}
		if (i === 0) {
			r.start = p.ts
			continue
		}
		const prev = list[i - 1]
		const dt = p.ts - prev.ts
		if (dt > gapLimit) {
			r.gaps++
			if (dt > r.maxGap) r.maxGap = dt
		}
		if (dt > 0 && dt < gapLimit) {
			r.kwh += (prev.power + p.power) / 2 * dt / 1000 / 3600 / 1000
		}
	}
	r.end = list[list.length - 1].ts
	r.avg = sum / r.n
	if (pfDn) r.pfDev = pfD / pfDn
	if (pfCn) r.pfCalc = pfC / pfCn
	return r
}

/** 等距抽稀到不超过 max 个点，首尾必留（画图用，不影响统计） */
export function thin(list, max) {
	const arr = list || []
	if (arr.length <= max) return arr.slice()
	const out = []
	const step = (arr.length - 1) / (max - 1)
	for (let i = 0; i < max; i++) out.push(arr[Math.round(i * step)])
	return out
}