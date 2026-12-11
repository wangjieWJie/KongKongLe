/**
 * 电瞳 —— 本地记录存储（v1.0–v1.2 的老实现，v1.3 起已停用）
 *
 * ⚠️ 已停用：记录改由 recorder.js + files.js + csvlog.js 负责，一条会话一个 CSV 文件。
 * 这个文件保留只为两件事：① `watt_sessions_v1` 这个键的格式还能被看懂；② recorder.js
 * 迁移老数据时读的就是同一份结构。新代码不要再 import 它。
 *
 * 旧的机制：用 uni.setStorageSync 存在手机本地，键 watt_sessions_v1。
 * 采样点按 [相对毫秒, 功率W, 电流A] 三元组压缩存放，省掉大量 JSON 字符。
 *
 * 容量控制：
 *   - 单条记录最多 MAX_SESSION_POINTS 点（超了按桶抽稀，保留首尾）
 *   - 全部记录合计最多 MAX_TOTAL_POINTS 点，超了删最旧的那条
 */

const KEY = 'watt_sessions_v1'
const MAX_SESSION_POINTS = 8000
const MAX_TOTAL_POINTS = 60000

function readAll() {
	try {
		const v = uni.getStorageSync(KEY)
		if (!v) return []
		return typeof v === 'string' ? JSON.parse(v) : v
	} catch (e) {
		return []
	}
}

function writeAll(arr) {
	try {
		uni.setStorageSync(KEY, JSON.stringify(arr))
		return true
	} catch (e) {
		return false
	}
}

function pointCount(rec) {
	return (rec && rec.s && rec.s.length) || 0
}

export function totalPoints() {
	let n = 0
	readAll().forEach((r) => { n += pointCount(r) })
	return n
}

/** 抽稀到不超过 max 点，首尾必留 */
function thin(list, max) {
	if (list.length <= max) return list
	const out = []
	const step = (list.length - 1) / (max - 1)
	for (let i = 0; i < max; i++) out.push(list[Math.round(i * step)])
	return out
}

/** 列表（不含采样点，省内存），新的在前 */
export function listSessions() {
	return readAll().map((r) => ({
		id: r.id,
		name: r.name,
		auto: !!r.auto,
		ts0: r.ts0,
		ts1: r.ts1,
		n: r.n,
		kwh: r.kwh,
		dev0: r.dev0,
		dev1: r.dev1,
		price: r.price,
		peak: r.peak,
		avg: r.avg,
		interval: r.interval,
		savedAt: r.savedAt
	})).sort((a, b) => b.ts0 - a.ts0)
}

/** 单条完整记录，采样点还原成 {t,p,a} */
export function getSession(id) {
	const r = readAll().filter((x) => x.id === id)[0]
	if (!r) return null
	const s = (r.s || []).map((a) => ({ t: r.ts0 + a[0], p: a[1], a: a[2] }))
	return {
		id: r.id, name: r.name, auto: !!r.auto, ts0: r.ts0, ts1: r.ts1,
		n: r.n, kwh: r.kwh, dev0: r.dev0, dev1: r.dev1, price: r.price,
		peak: r.peak, avg: r.avg, interval: r.interval, savedAt: r.savedAt,
		samples: s
	}
}

export function makeId() {
	return 'S' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

/**
 * 保存或覆盖一条记录
 * @param {object} rec {id?, name, auto?, ts0, ts1, kwh, dev0, dev1, price, peak, avg, interval, samples:[{t,p,a}]}
 * @returns {string|null} 记录 id，失败返回 null
 */
export function upsertSession(rec) {
	const arr = readAll()
	const id = rec.id || makeId()
	const packed = thin(rec.samples || [], MAX_SESSION_POINTS).map((x) => [
		Math.round(x.t - rec.ts0),
		Math.round(x.p * 10) / 10,
		Math.round(x.a * 1000) / 1000
	])
	const item = {
		id,
		name: rec.name || '未命名',
		auto: !!rec.auto,
		ts0: rec.ts0,
		ts1: rec.ts1,
		n: packed.length,
		kwh: rec.kwh || 0,
		dev0: rec.dev0 || 0,
		dev1: rec.dev1 || 0,
		price: rec.price || 0,
		peak: rec.peak || 0,
		avg: rec.avg || 0,
		interval: rec.interval || 0,
		savedAt: Date.now(),
		s: packed
	}

	const i = arr.findIndex((x) => x.id === id)
	if (i >= 0) arr[i] = item
	else arr.unshift(item)

	// 总量控制：超了就删最旧的（数组尾是最旧）
	let total = 0
	arr.forEach((x) => { total += pointCount(x) })
	while (total > MAX_TOTAL_POINTS && arr.length > 1) {
		const last = arr.pop()
		total -= pointCount(last)
	}

	return writeAll(arr) ? id : null
}

export function removeSession(id) {
	const arr = readAll().filter((x) => x.id !== id)
	return writeAll(arr)
}

export function renameSession(id, name) {
	const arr = readAll()
	const i = arr.findIndex((x) => x.id === id)
	if (i < 0) return false
	arr[i].name = name || arr[i].name
	arr[i].auto = false
	return writeAll(arr)
}

export function clearAll() {
	return writeAll([])
}

/** 粗略占用：总点数 × 约 30 字节 */
export function usageText() {
	const n = totalPoints()
	const kb = Math.max(1, Math.round(n * 30 / 1024))
	return n + ' 点 · 约 ' + kb + ' KB'
}