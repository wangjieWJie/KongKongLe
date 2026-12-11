/**
 * 电瞳 —— 通用格式化
 * 电量单位自动在 Wh / kWh 之间切换：小于 1 kWh 用 Wh，看着更直观。
 */

function pad2(n) {
	const s = String(n)
	return s.length < 2 ? '0' + s : s
}

/** 13:05:07 */
export function hhmmss(ts) {
	const d = new Date(ts)
	return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
}

/** 12-10 22:31 */
export function dateTime(ts) {
	const d = new Date(ts)
	return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
}

/** 只显示日期 2026-12-10 */
export function dateOnly(ts) {
	const d = new Date(ts)
	return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())
}

/** 秒数 → 1小时23分 / 23分15秒 / 15秒 */
export function durText(sec) {
	const s = Math.max(0, Math.round(sec))
	if (s < 60) return s + '秒'
	const m = Math.floor(s / 60)
	const rs = s % 60
	if (m < 60) return m + '分' + (rs > 0 ? rs + '秒' : '')
	const h = Math.floor(m / 60)
	const rm = m % 60
	return h + '小时' + (rm > 0 ? rm + '分' : '')
}

/**
 * 电量单位自适应
 * @param {number} kwh 千瓦时
 * @returns {{v:string, u:string}} 数值字符串与单位
 */
export function energyParts(kwh) {
	const x = Number(kwh)
	if (!isFinite(x)) return { v: '--', u: 'kWh' }
	const wh = x * 1000
	if (Math.abs(wh) < 1000) {
		if (Math.abs(wh) < 10) return { v: wh.toFixed(2), u: 'Wh' }
		if (Math.abs(wh) < 100) return { v: wh.toFixed(1), u: 'Wh' }
		return { v: wh.toFixed(0), u: 'Wh' }
	}
	if (Math.abs(x) < 10) return { v: x.toFixed(2), u: 'kWh' }
	return { v: x.toFixed(1), u: 'kWh' }
}

/** 12.3 Wh / 1.24 kWh，带单位的一整串 */
export function energyText(kwh) {
	const p = energyParts(kwh)
	return p.v + ' ' + p.u
}

/** 把 Wh 直接格式化成合适的单位（明细页能量轴用） */
export function whText(wh) {
	return energyText(wh / 1000)
}