/**
 * 电瞳 —— 记录管理（会话 = 一个 CSV 文件）
 *
 * 三个原则：
 *   1. 连上就开文件，用户不需要点保存；
 *   2. 改名只改文件名，数据不动，一个会话永远只有一个文件；
 *   3. 索引只是缓存，文件本身才是真相；索引和目录对不上就以文件重建。
 */

import * as FS from './files.js'
import * as CSV from './csvlog.js'

const INDEX_KEY = 'eye_index_v2'
const OLD_KEY = 'watt_sessions_v1'
const MIGRATED_KEY = 'eye_migrated_v1'

/** 每 5 个点或 10 秒落一次盘：掉电最多丢 10 秒，又不至于把 IO 打满 */
const FLUSH_POINTS = 5
const FLUSH_MS = 10000

let savedIndex = null

/* ---------------- 索引 ---------------- */

function readIndex() {
	if (savedIndex) return savedIndex
	let o = {}
	try {
		o = uni.getStorageSync(INDEX_KEY) || {}
	} catch (e) {
		o = {}
	}
	savedIndex = o && typeof o === 'object' ? o : {}
	return savedIndex
}

function writeIndex() {
	try {
		uni.setStorageSync(INDEX_KEY, savedIndex || {})
	} catch (e) {}
}

function putIndex(name, info) {
	const idx = readIndex()
	idx[name] = Object.assign({}, idx[name] || {}, info, { updated: Date.now() })
	writeIndex()
}

function dropIndex(name) {
	const idx = readIndex()
	delete idx[name]
	writeIndex()
}

/* ---------------- 初始化：建目录、迁移旧数据 ---------------- */

let initState = { done: false, mode: 'storage', resumed: null }

export async function init() {
	if (initState.done) return initState
	const useFs = await FS.init()
	initState.mode = FS.mode()
	try {
		await migrateOld()
	} catch (e) {}
	initState.done = true
	initState.resumed = await findOpen()
	return initState
}

export function mode() {
	return FS.mode()
}

/** 老的 uni 存储记录（上一版 store.js 的格式）一次性转成 CSV，原数据保留不动 */
async function migrateOld() {
	let flag = ''
	try {
		flag = uni.getStorageSync(MIGRATED_KEY)
	} catch (e) {}
	if (flag) return
	let arr = []
	try {
		const v = uni.getStorageSync(OLD_KEY)
		arr = typeof v === 'string' ? JSON.parse(v) : (v || [])
	} catch (e) {
		arr = []
	}
	if (!Array.isArray(arr) || !arr.length) {
		try { uni.setStorageSync(MIGRATED_KEY, '1') } catch (e) {}
		return
	}
	const taken = await FS.list()
	for (let i = arr.length - 1; i >= 0; i--) {
		const r = arr[i] || {}
		const samples = r.s || []
		if (samples.length < 2) continue
		let name = CSV.uniqueName(CSV.sanitizeName(r.name, '旧记录'), taken.map((x) => x.replace(/\.csv$/i, '')))
		let file = name + '.csv'
		const lines = []
		lines.push('\uFEFF' + CSV.headerLine({ mac: '', interval: r.interval || 1, start: r.ts0 || Date.now(), legacy: true, note: '由旧版记录转换' }))
		samples.forEach((a) => {
			const ts = (r.ts0 || 0) + (a[0] || 0)
			lines.push(CSV.pointLine({ ts, ok: true, power: a[1], amp: a[2], moneyCalc: null }))
		})
		lines.push(CSV.stateLine('closed', { end: r.ts1 || (r.ts0 || 0) + (samples[samples.length - 1][0] || 0), n: samples.length, reason: 'migrated' }))
		try {
			await FS.append(file, lines.join('\n') + '\n')
			putIndex(name, {
				start: r.ts0 || 0, end: r.ts1 || 0, n: samples.length,
				kwh: r.kwh || 0, peak: r.peak || 0, avg: r.avg || 0,
				devKwh0: r.dev0 || 0, devKwh1: r.dev1 || 0,
				state: 'closed', interval: r.interval || 1, legacy: true
			})
			taken.push(file)
		} catch (e) {}
	}
	try { uni.setStorageSync(MIGRATED_KEY, '1') } catch (e) {}
}

/** 启动时找「没写 #STATE closed」的文件：上次是被杀掉的，问用户要不要续写 */
async function findOpen() {
	const files = await FS.list()
	const idx = readIndex()
	for (let i = 0; i < files.length; i++) {
		const name = files[i].replace(/\.csv$/i, '')
		// 索引说有收尾的就跳过，别为了一个已经关好的文件去读整个文件
		if (idx[name] && idx[name].state === 'closed') continue
		const text = await FS.read(files[i])
		if (!text) continue
		const tail = text.slice(-400)
		if (tail.indexOf('#STATE closed') >= 0) {
			putIndex(name, { state: 'closed' })
			continue
		}
		const parsed = CSV.parseText(text)
		return {
			name,
			file: files[i],
			n: parsed.points.length,
			start: parsed.header.start || (parsed.points[0] && parsed.points[0].ts) || 0,
			size: text.length
		}
	}
	return null
}

/* ---------------- 会话 ---------------- */

export class Session {
	constructor(opt) {
		const o = opt || {}
		this.name = o.name
		this.file = o.name + '.csv'
		this.mac = o.mac || ''
		this.interval = o.interval || 1
		this.startTs = o.append ? (o.startTs || Date.now()) : Date.now()
		this.append = !!o.append
		this.n = o.n || 0
		this.ok = 0
		this.fail = 0
		this.kwh = 0
		this.peak = 0
		this.sumP = 0
		this.price = 0
		this.lastT = 0
		this.lastP = 0
		this.devFirst = null
		this.devLast = null
		this.minFirst = null
		this.minLast = null
		this.closed = false
		this._buf = []
		this._lastFlush = Date.now()
		this._chain = Promise.resolve()
		this._err = ''
	}

	/** 写头（新文件才写） */
	async open() {
		if (this.append) {
			await this.event('resume', '本轮接着写')
			return
		}
		const head = '\uFEFF' + CSV.headerLine({ mac: this.mac, interval: this.interval, start: this.startTs }) + '\n'
		await this._write(head)
		await this.event('open', '开始采样')
	}

	async event(kind, detail) {
		await this._write(CSV.eventLine(Date.now(), kind, detail) + '\n')
	}

	/** 一个采样点：内存里攒着，达到阈值再落盘 */
	async push(s) {
		const now = Date.now()
		const ts = s.ts || now
		this.n++
		if (s.ok === false) this.fail++
		else this.ok++
		if (s.power > this.peak) this.peak = s.power
		this.sumP += s.power
		if (s.price != null) this.price = s.price
		if (s.devKwh != null) {
			if (this.devFirst === null) this.devFirst = s.devKwh
			this.devLast = s.devKwh
		}
		if (s.devMin != null) {
			if (this.minFirst === null) this.minFirst = s.devMin
			this.minLast = s.devMin
		}
		if (this.lastT && ts > this.lastT) {
			const dt = ts - this.lastT
			if (dt < 120000) this.kwh += (this.lastP + s.power) / 2 * dt / 1000 / 3600 / 1000
		}
		this.lastT = ts
		this.lastP = s.power

		this._buf.push(CSV.pointLine(s))
		if (this._buf.length >= FLUSH_POINTS || now - this._lastFlush >= FLUSH_MS) {
			await this.flush()
		}
	}

	async flush() {
		if (!this._buf.length) return
		const text = this._buf.join('\n') + '\n'
		this._buf = []
		this._lastFlush = Date.now()
		await this._write(text)
		this._touchIndex()
	}

	_write(text) {
		const name = this.file
		this._chain = this._chain.then(() => FS.append(name, text)).catch((e) => {
			this._err = String(e && e.message ? e.message : e)
		})
		return this._chain
	}

	_touchIndex() {
		putIndex(this.name, {
			start: this.startTs, end: this.lastT || Date.now(), n: this.n,
			kwh: this.kwh, peak: this.peak, avg: this.n ? this.sumP / this.n : 0,
			devKwh0: this.devFirst, devKwh1: this.devLast,
			min0: this.minFirst, min1: this.minLast,
			state: 'open', interval: this.interval, legacy: false
		})
	}

	/** 改名：flush → 关写 → moveTo → 换名继续写。数据一行不动 */
	async rename(newName) {
		const files = await FS.list()
		const taken = files.map((f) => f.replace(/\.csv$/i, '')).filter((n) => n !== this.name)
		const clean = CSV.uniqueName(CSV.sanitizeName(newName, this.name), taken)
		if (!clean || clean === this.name) return this.name
		await this.flush()
		await this._chain
		await FS.rename(this.file, clean + '.csv')
		dropIndex(this.name)
		const oldName = this.name
		this.name = clean
		this.file = clean + '.csv'
		this._touchIndex()
		return this.name
	}

	/** 正常结束：写收尾行，下一次连接才开新文件 */
	async finish(reason) {
		// 连着看一眼就断的「探针会话」不值得占列表：少于 3 个点直接删
		if (this.n < 3) {
			await this.drop()
			return { dropped: true, n: this.n }
		}
		await this.flush()
		await this._chain
		await this._write(CSV.stateLine('closed', { end: this.lastT || Date.now(), n: this.n, reason: reason || 'user' }) + '\n')
		await this._chain
		this.closed = true
		putIndex(this.name, {
			start: this.startTs, end: this.lastT || Date.now(), n: this.n,
			kwh: this.kwh, peak: this.peak, avg: this.n ? this.sumP / this.n : 0,
			devKwh0: this.devFirst, devKwh1: this.devLast,
			min0: this.minFirst, min1: this.minLast,
			state: 'closed', interval: this.interval, legacy: false
		})
	}

	/** 太短的会话（连着看一眼就断）直接删掉，别把列表塞满 */
	async drop() {
		await this._chain
		this.closed = true
		dropIndex(this.name)
		try {
			await FS.remove(this.file)
		} catch (e) {}
	}
}

/** 开一条新记录。任何一步出错都不抛，最差也给一个能写内存的会话，保证采样不中断 */
export async function begin(opt) {
	const o = opt || {}
	let taken = []
	try {
		await init()
	} catch (e) {}
	try {
		const files = await FS.list()
		taken = files.map((f) => f.replace(/\.csv$/i, ''))
	} catch (e) {
		taken = []
	}
	const name = CSV.uniqueName(CSV.sanitizeName(o.name, CSV.defaultName(Date.now())), taken)
	const s = new Session({ name, mac: o.mac, interval: o.interval })
	try {
		await s.open()
	} catch (e) {
		s._err = '建文件失败：' + (e && e.message ? e.message : e)
	}
	return s
}

/** 接着上次没结束的文件写 */
export async function resume(info, opt) {
	const o = opt || {}
	const started = info.start || Date.now()
	const s = new Session({
		name: info.name, append: true, startTs: started,
		mac: o.mac, interval: o.interval, n: info.n || 0
	})
	await s.event('resume', '继续上次未结束的记录')
	return s
}

/* ---------------- 列表 / 详情 ---------------- */

function indexEntryToItem(name, info) {
	return {
		id: name,
		name,
		file: name + '.csv',
		start: info.start || 0,
		end: info.end || 0,
		n: info.n || 0,
		kwh: info.kwh || 0,
		peak: info.peak || 0,
		avg: info.avg || 0,
		devKwh0: info.devKwh0,
		devKwh1: info.devKwh1,
		min0: info.min0,
		min1: info.min1,
		state: info.state || 'closed',
		interval: info.interval || 1,
		legacy: !!info.legacy,
		size: info.size || 0
	}
}

/** 列表：以目录为准，索引只提供快字段 */
export async function list() {
	const files = await FS.list()
	const idx = readIndex()
	const out = []
	for (let i = 0; i < files.length; i++) {
		const name = files[i].replace(/\.csv$/i, '')
		let info = idx[name]
		if (!info) {
			// 索引里没有（被清过 / 从别处拷进来的），现场补一条
			const text = await FS.read(files[i])
			const p = CSV.parseText(text)
			const st = CSV.summarize(p.points, p.header.interval)
			info = {
				start: p.header.start || st.start, end: st.end, n: st.n, kwh: st.kwh,
				peak: st.peak, avg: st.avg, devKwh0: st.devKwh0, devKwh1: st.devKwh1,
				min0: st.min0, min1: st.min1, state: p.state.state, interval: p.header.interval,
				size: text.length
			}
			putIndex(name, info)
		}
		out.push(indexEntryToItem(name, info))
	}
	// 索引里多出来的（文件已被删）顺手清掉
	Object.keys(idx).forEach((k) => {
		if (files.indexOf(k + '.csv') < 0) dropIndex(k)
	})
	return out.sort((a, b) => (b.start || 0) - (a.start || 0))
}

/** 详情用：一次读文件，拆成元信息、统计、抽样曲线、事件 */
export async function load(name) {
	const text = await FS.read(name + '.csv')
	if (!text) return null
	const parsed = CSV.parseText(text)
	const stats = CSV.summarize(parsed.points, parsed.header.interval)
	return {
		name,
		header: parsed.header,
		state: parsed.state,
		events: parsed.events,
		bad: parsed.bad,
		n: parsed.points.length,
		stats,
		size: text.length,
		text,
		points: parsed.points
	}
}

/** 大文件只取抽样点画概览，避免一次建几千个对象 */
export async function overview(name, maxPoints) {
	const rec = await load(name)
	if (!rec) return null
	const cap = maxPoints || 1200
	return Object.assign({}, rec, {
		points: CSV.thin(rec.points, cap),
		thinned: rec.points.length > cap
	})
}

export async function removeRecord(name) {
	dropIndex(name)
	await FS.remove(name + '.csv')
}

export async function renameRecord(oldName, newName) {
	const files = await FS.list()
	const taken = files.map((f) => f.replace(/\.csv$/i, ''))
	const clean = CSV.uniqueName(CSV.sanitizeName(newName, oldName), taken.filter((x) => x !== oldName))
	if (!clean || clean === oldName) return oldName
	await FS.rename(oldName + '.csv', clean + '.csv')
	const idx = readIndex()
	const info = idx[oldName] || {}
	dropIndex(oldName)
	putIndex(clean, info)
	return clean
}

/** 给没结束的记录补一行收尾（列表里手动「结束」时用） */
export async function finishRecord(name) {
	const text = await FS.read(name + '.csv')
	if (!text) return
	if (text.indexOf('#STATE closed') >= 0) return
	const parsed = CSV.parseText(text)
	const end = parsed.points.length ? parsed.points[parsed.points.length - 1].ts : Date.now()
	await FS.append(name + '.csv', CSV.stateLine('closed', { end, n: parsed.points.length, reason: 'manual' }) + '\n')
	putIndex(name, { state: 'closed', end })
}

/** 批量导出到手机「下载/电瞳/」 */
export async function exportAll() {
	const files = await FS.list()
	const ok = []
	const fail = []
	let lastPath = ''
	for (let i = 0; i < files.length; i++) {
		try {
			lastPath = await FS.exportToDownloads(files[i])
			ok.push(files[i])
		} catch (e) {
			fail.push({ file: files[i], msg: String(e && e.message ? e.message : e) })
		}
	}
	return { ok: ok.length, fail, dir: lastPath, total: files.length }
}

export async function exportOne(name) {
	return FS.exportToDownloads(name + '.csv')
}

/** 占用统计（列表页右上角） */
export async function usage() {
	const files = await FS.list()
	let bytes = 0
	for (let i = 0; i < files.length; i++) {
		bytes += await FS.size(files[i])
	}
	return { count: files.length, bytes }
}