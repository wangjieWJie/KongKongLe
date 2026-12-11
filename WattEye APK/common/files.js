/**
 * 电瞳 —— 记录文件读写
 *
 * 两条实现：
 *   1. 真机（有 plus）：plus.io 写应用私有文档目录 `_doc/records/`，一个会话一个 CSV；
 *   2. 无 plus（H5 预览 / 兜底）：退回 uni 本地存储，接口完全一致。
 *
 * 只对外暴露 Promise 接口，页面里不用关心底层是文件还是存储。
 */

const DIR_NAME = 'records'
const KEY_PREFIX = 'eyefile:'

let dirEntry = null      // plus 的 records 目录对象
let useFs = false        // 是否走真文件
let inited = false

function hasPlus() {
	return typeof plus !== 'undefined' && plus.io && plus.io.requestFileSystem
}

function p(fn, errback) {
	return new Promise((resolve, reject) => fn(resolve, errback || reject))
}

/** 拿到 records 目录（不存在就建） */
function openDir() {
	return new Promise((resolve, reject) => {
		plus.io.requestFileSystem(plus.io.PRIVATE_DOC, (fs) => {
			fs.root.getDirectory(DIR_NAME, { create: true }, (d) => resolve(d), reject)
		}, reject)
	})
}

export async function init() {
	if (inited) return useFs
	inited = true
	if (!hasPlus()) return false
	try {
		dirEntry = await openDir()
		useFs = true
	} catch (e) {
		useFs = false
	}
	return useFs
}

export function mode() {
	return useFs ? 'file' : 'storage'
}

/** 文件绝对路径（给用户看的），失败返回空串 */
export function localPath(name) {
	if (!useFs) return ''
	try {
		const url = dirEntry.toLocalURL() + name
		return plus.io.convertLocalFileSystemURL(url)
	} catch (e) {
		return ''
	}
}

function getFileEntry(name, create) {
	return new Promise((resolve, reject) => {
		dirEntry.getFile(name, { create: !!create }, resolve, reject)
	})
}

/** 追加一段文本。每次 flush 建一个新 writer，避开「同一个 writer 连续 seek(length) 失效」的坑 */
export function append(name, text) {
	if (!useFs) return appendStorage(name, text)
	return new Promise((resolve, reject) => {
		getFileEntry(name, true).then((fe) => {
			fe.createWriter((w) => {
				let done = false
				const finish = (err) => {
					if (done) return
					done = true
					err ? reject(err) : resolve()
				}
				w.onwrite = () => finish(null)
				w.onwriteend = () => finish(null)
				w.onerror = (e) => finish((e && e.message) || '写入失败')
				w.onabort = () => finish('写入被中断')
				try {
					w.seek(w.length)
					w.write(text)
				} catch (e) {
					finish((e && e.message) || '写入异常')
				}
			}, reject)
		}, reject)
	})
}

export function read(name) {
	if (!useFs) return readStorage(name)
	return new Promise((resolve, reject) => {
		getFileEntry(name, false).then((fe) => {
			fe.file((file) => {
				const reader = new plus.io.FileReader()
				reader.onloadend = (e) => resolve((e.target && e.target.result) || '')
				reader.onerror = () => reject('读取失败')
				reader.readAsText(file, 'utf-8')
			}, reject)
		}, () => resolve(''))
	})
}

export function size(name) {
	if (!useFs) {
		const t = uni.getStorageSync(KEY_PREFIX + name)
		return Promise.resolve(t ? String(t).length : 0)
	}
	return new Promise((resolve) => {
		getFileEntry(name, false).then((fe) => {
			fe.getMetadata((m) => resolve(m.size || 0), () => resolve(0))
		}, () => resolve(0))
	})
}

/** 改名：先关掉写入（由 recorder 负责），这里只做 moveTo */
export function rename(oldName, newName) {
	if (!useFs) {
		const t = uni.getStorageSync(KEY_PREFIX + oldName)
		if (!t) return Promise.reject('文件不存在')
		uni.setStorageSync(KEY_PREFIX + newName, t)
		uni.removeStorageSync(KEY_PREFIX + oldName)
		return Promise.resolve()
	}
	return new Promise((resolve, reject) => {
		getFileEntry(oldName, false).then((fe) => {
			fe.moveTo(dirEntry, newName, () => resolve(), (e) => reject((e && e.message) || '改名失败'))
		}, reject)
	})
}

export function remove(name) {
	if (!useFs) {
		uni.removeStorageSync(KEY_PREFIX + name)
		return Promise.resolve()
	}
	return new Promise((resolve, reject) => {
		getFileEntry(name, false).then((fe) => {
			fe.remove(() => resolve(), (e) => reject((e && e.message) || '删除失败'))
		}, () => resolve())
	})
}

export function exists(name) {
	if (!useFs) return Promise.resolve(!!uni.getStorageSync(KEY_PREFIX + name))
	return new Promise((resolve) => {
		getFileEntry(name, false).then(() => resolve(true), () => resolve(false))
	})
}

/** 目录列表（只返回 .csv） */
export function list() {
	if (!useFs) {
		const out = []
		try {
			const info = uni.getStorageInfoSync()
			;(info.keys || []).forEach((k) => {
				if (k.indexOf(KEY_PREFIX) === 0) out.push(k.slice(KEY_PREFIX.length))
			})
		} catch (e) {}
		return Promise.resolve(out)
	}
	return new Promise((resolve) => {
		const out = []
		let reader
		try {
			reader = dirEntry.createReader()
		} catch (e) {
			return resolve(out)
		}
		let batch = 0
		const readBatch = () => {
			// 有些机型 readEntries 会一直回同样的条目，加个上限防止死循环
			if (++batch > 50) return resolve(out)
			reader.readEntries((entries) => {
				if (!entries || !entries.length) return resolve(out)
				entries.forEach((en) => {
					if (en.isFile && /\.csv$/i.test(en.name) && out.indexOf(en.name) < 0) out.push(en.name)
				})
				readBatch()
			}, () => resolve(out))
		}
		readBatch()
	})
}

/**
 * 复制一份到手机「下载」目录，方便数据线拷走。
 * Android 11+ 分区存储可能拦，失败就老实报错，不假装成功。
 */
export function exportToDownloads(name) {
	if (!useFs) return Promise.reject('当前是存储模式，没有文件可导出')
	return new Promise((resolve, reject) => {
		if (!plus.io.PUBLIC_DOWNLOADS) return reject('系统不支持公共下载目录')
		plus.io.requestFileSystem(plus.io.PUBLIC_DOWNLOADS, (fs) => {
			fs.root.getDirectory('电瞳', { create: true }, (d) => {
				getFileEntry(name, false).then((fe) => {
					fe.copyTo(d, name, (newEntry) => {
						resolve(plus.io.convertLocalFileSystemURL(newEntry.toLocalURL()))
					}, (e) => reject((e && e.message) || '复制失败'))
				}, reject)
			}, (e) => reject((e && e.message) || '无法写入下载目录'))
		}, (e) => reject((e && e.message) || '无法打开下载目录'))
	})
}

/* ---------------- 兜底：uni 本地存储 ---------------- */

function appendStorage(name, text) {
	const key = KEY_PREFIX + name
	const old = uni.getStorageSync(key) || ''
	try {
		uni.setStorageSync(key, old + text)
		return Promise.resolve()
	} catch (e) {
		return Promise.reject('本地存储写入失败，空间可能已满')
	}
}

function readStorage(name) {
	return Promise.resolve(uni.getStorageSync(KEY_PREFIX + name) || '')
}