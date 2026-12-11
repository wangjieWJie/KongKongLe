<template>
<view class="page" v-if="rec">

	<view class="head">
		<text class="h-name">{{ rec.name }}</text>
		<text class="h-time">{{ date(st.stats.start) }} → {{ hhmm(st.stats.end) }} · {{ rec.sizeText }}</text>
	</view>

	<view v-if="rec.isOpen" class="warn-bar">这份记录还没写收尾行（上次可能被杀掉），数据已全部保留。</view>

	<view class="sum">
		<view class="s-item s-main">
			<view class="s-line">
				<text class="s-v">{{ totalE.v }}</text>
				<text class="s-u">{{ totalE.u }}</text>
			</view>
			<text class="s-l">曲线积分用电量</text>
		</view>
		<view class="s-item">
			<text class="s-v-s">{{ durText }}</text>
			<text class="s-l">时长</text>
		</view>
	</view>

	<view class="card">
		<view class="card-hd">
			<text class="card-title">功率曲线</text>
			<text class="card-note">峰值 {{ num(st.stats.peak).toFixed(0) }} W</text>
		</view>
		<canvas canvas-id="cp" id="cp" class="cv" :style="{ width: chartW + 'px', height: chartH + 'px' }"></canvas>
	</view>

	<view class="card">
		<view class="card-hd">
			<text class="card-title">累计用电量</text>
			<text class="card-note">{{ totalE.v }} {{ totalE.u }}</text>
		</view>
		<canvas canvas-id="ce" id="ce" class="cv" :style="{ width: chartW + 'px', height: chartH + 'px' }"></canvas>
	</view>

	<view class="card">
		<view class="card-hd"><text class="card-title">三方对照</text></view>
		<view class="kv"><text class="k">曲线积分</text><text class="v">{{ rec.stats.kwh.toFixed(3) }} kWh</text></view>
		<view class="kv"><text class="k">设备表读数增量</text><text class="v">{{ devDeltaText }}</text></view>
		<view class="kv"><text class="k">相对偏差</text><text :class="['v', diffBad ? 'bad' : '']">{{ devDiffText }}</text></view>
		<view class="kv"><text class="k">折算电费</text><text class="v">{{ moneyText }}</text></view>
		<view class="kv"><text class="k">设备金额 b27</text><text class="v">{{ moneyRawText }}</text></view>
	</view>

	<view class="card">
		<view class="card-hd"><text class="card-title">明细</text></view>
		<view class="kv"><text class="k">平均 / 峰值功率</text><text class="v">{{ num(st.stats.avg).toFixed(1) }} / {{ num(st.stats.peak).toFixed(1) }} W</text></view>
		<view class="kv"><text class="k">功率因数（设备 / 自算）</text><text class="v">{{ pfDevText }} / {{ pfCalcText }}</text></view>
		<view class="kv"><text class="k">采样点</text><text class="v">{{ rec.n }} 个（约 {{ rec.header.interval }} 秒一个）</text></view>
		<view class="kv"><text class="k">设备累计时长</text><text class="v">{{ devMinText }}</text></view>
		<view class="kv"><text class="k">成功 / 失败帧</text><text class="v">{{ st.stats.ok }} / {{ st.stats.fail }}</text></view>
		<view class="kv"><text class="k">断档</text><text :class="['v', st.stats.gaps > 0 ? 'bad' : '']">{{ gapText }}</text></view>
		<view v-if="rec.bad" class="kv"><text class="k">坏行（已跳过）</text><text class="v bad">{{ rec.bad }}</text></view>
		<view class="kv"><text class="k">采样间隔</text><text class="v">{{ rec.header.interval }} 秒</text></view>
	</view>

	<view v-if="rec.events.length" class="card">
		<view class="card-hd"><text class="card-title">事件</text><text class="card-note">{{ rec.events.length }} 条</text></view>
		<view v-for="(e, i) in rec.events" :key="i" class="ev">
			<text class="ev-t">{{ hhmm(e.ts) }}</text>
			<text class="ev-k">{{ e.kind }}</text>
			<text class="ev-d">{{ e.detail }}</text>
		</view>
	</view>

	<view class="btn-row">
		<view class="btn btn-primary" @tap="exportIt">导出这个文件</view>
		<view class="btn" @tap="showPath">文件在哪</view>
	</view>

	<view class="hint">
		积分为梯形法累加，只跳过超过 2.5 倍采样间隔的断档；设备表只到 0.01 kWh，小功率跑几十分钟可能根本不跳格，所以偏差大不等于积分错。
	</view>

</view>
</template>

<script>
import * as Recorder from '../../common/recorder.js'
import * as Files from '../../common/files.js'
import { dateTime, hhmmss, durText, energyParts } from '../../common/fmt.js'

export default {
	data() {
		return {
			rec: null,
			st: { stats: {} },
			totalE: { v: '--', u: 'Wh' },
			chartW: 300,
			chartH: 190
		}
	},

	computed: {
		durText() {
			const s = this.st.stats
			if (!s.start) return '--'
			return durText((s.end - s.start) / 1000)
		},
		devDeltaText() {
			const s = this.st.stats
			if (s.devKwh0 == null || s.devKwh1 == null) return '无数据'
			const d = s.devKwh1 - s.devKwh0
			if (Math.abs(d) < 0.005) return '无变化（低于 0.01 kWh 分辨率）'
			return d.toFixed(2) + ' kWh'
		},
		devDiff() {
			const s = this.st.stats
			if (s.devKwh0 == null || s.devKwh1 == null) return 0
			const d = s.devKwh1 - s.devKwh0
			if (Math.abs(d) < 0.01) return 0
			return (s.kwh - d) / d * 100
		},
		devDiffText() {
			const s = this.st.stats
			if (s.devKwh0 == null || s.devKwh1 == null) return '没法比'
			if (Math.abs(s.devKwh1 - s.devKwh0) < 0.01) return '表没跳格，没法比'
			return (this.devDiff >= 0 ? '+' : '') + this.devDiff.toFixed(1) + '%'
		},
		diffBad() {
			return Math.abs(this.devDiff) > 15
		},
		moneyText() {
			const p = this.price()
			if (!p) return '单价未知'
			return (this.st.stats.kwh * p).toFixed(2) + ' 元（' + p.toFixed(2) + ' 元/度）'
		},
		moneyRawText() {
			const pts = this.rec.points || []
			for (let i = pts.length - 1; i >= 0; i--) {
				if (pts[i].moneyRaw != null) return pts[i].moneyRaw.toFixed(2) + ' 元（8 位，2.55 元回卷）'
			}
			return '无'
		},
		pfDevText() {
			const v = this.st.stats.pfDev
			return v == null ? '--' : v.toFixed(2)
		},
		pfCalcText() {
			const v = this.st.stats.pfCalc
			return v == null ? '--' : v.toFixed(2)
		},
		devMinText() {
			const s = this.st.stats
			if (s.min0 == null || s.min1 == null) return '无数据'
			return (s.min1 - s.min0) + ' 分钟'
		},
		gapText() {
			const s = this.st.stats
			if (!s.gaps) return '无'
			return s.gaps + ' 处，最长 ' + (s.maxGap / 1000).toFixed(0) + ' 秒'
		}
	},

	async onLoad(opt) {
		const info = uni.getSystemInfoSync()
		this.chartW = Math.max(240, info.windowWidth - 96)
		this.chartH = 190

		const name = decodeURIComponent(opt.id || '')
		if (!name) return

		// 第一段：先把头和统计拿到，页面立刻有内容
		let rec = null
		try {
			rec = await Recorder.overview(name, 1200)
		} catch (e) {
			rec = null
		}
		if (!rec) {
			uni.showToast({ title: '记录不存在或读不出来', icon: 'none' })
			return
		}
		rec.sizeText = this.sizeText(rec.size)
		rec.isOpen = !!(rec.state && rec.state.state === 'open')
		this.rec = rec
		this.st = { stats: rec.stats }
		uni.setNavigationBarTitle({ title: rec.name })

		// 第二段：累计曲线按抽稀后的点算，只为画图，不作为统计口径
		const pts = rec.points || []
		let acc = 0
		let prev = null
		const e = []
		pts.forEach((p) => {
			if (prev && p.ts > prev.ts) acc += (prev.power + p.power) / 2 * (p.ts - prev.ts) / 1000 / 3600
			prev = p
			e.push(acc)
		})
		this.totalE = energyParts(rec.stats.kwh)

		// 第三段：等布局稳定再画，避免 canvas 拿到 0 宽
		setTimeout(() => {
			this.drawSeries('cp', pts.map((p) => p.power), '#25e0b0', 'rgba(37,224,176,0.12)', 1, 'W')
			this.drawSeries('ce', e, '#4da3ff', 'rgba(77,163,255,0.12)', 1000, 'Wh')
		}, 260)
	},

	methods: {
		date(ts) {
			return ts ? dateTime(ts) : '--'
		},
		hhmm(ts) {
			return ts ? hhmmss(ts) : '--'
		},
		num(v) {
			const x = Number(v)
			return isFinite(x) ? x : 0
		},
		sizeText(b) {
			if (!b) return '0 KB'
			if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB'
			return (b / 1048576).toFixed(2) + ' MB'
		},
		/** 单价从行里反推：money_calc 是按 devKwh×单价写的，取最后一条有效的 */
		price() {
			const pts = (this.rec && this.rec.points) || []
			for (let i = pts.length - 1; i >= 0; i--) {
				const p = pts[i]
				if (p.moneyCalc && p.devKwh > 0.01) return p.moneyCalc / p.devKwh
			}
			return 0
		},

		async exportIt() {
			try {
				const path = await Recorder.exportOne(this.rec.name)
				uni.showModal({ title: '已导出', content: path || '已复制到下载目录', showCancel: false })
			} catch (e) {
				uni.showModal({ title: '导出没成功', content: String(e && e.message ? e.message : e), showCancel: false })
			}
		},

		showPath() {
			const p = Files.localPath(this.rec.name + '.csv')
			uni.showModal({
				title: '文件位置',
				content: p ? p : '记录在内置存储里（当前没有文件权限）',
				showCancel: false
			})
		},

		niceCeil(v) {
			if (v <= 0) return 1
			const exp = Math.floor(Math.log10(v))
			const base = Math.pow(10, exp)
			const n = v / base
			let m
			if (n <= 1) m = 1
			else if (n <= 2) m = 2
			else if (n <= 5) m = 5
			else m = 10
			return m * base
		},

		drawSeries(id, values, color, fillColor, divisor, unit) {
			const rec = this.rec
			if (!rec || !rec.points.length) return
			const pts = rec.points
			const w = this.chartW
			const h = this.chartH
			const padL = 42
			const padR = 12
			const padT = 14
			const padB = 22
			const cw = w - padL - padR
			const ch = h - padT - padB
			const ctx = uni.createCanvasContext(id, this)

			ctx.setFillStyle('#0c1119')
			ctx.fillRect(0, 0, w, h)

			const n = values.length
			if (n < 2) return
			const t0 = pts[0].ts
			const t1 = pts[n - 1].ts
			const span = Math.max(1000, t1 - t0)
			const X = (t) => padL + cw * (t - t0) / span

			let max = 0
			values.forEach((v) => { if (v > max) max = v })
			max = this.niceCeil(max > 0 ? max * 1.15 : 1)
			let factor = 1
			let unitTxt = unit
			if (unit === 'Wh' && max >= 1000) {
				factor = 1000
				unitTxt = 'kWh'
			}

			for (let i = 0; i <= 4; i++) {
				const y = padT + ch * i / 4
				ctx.beginPath()
				ctx.setStrokeStyle(i === 4 ? '#243044' : '#161d29')
				ctx.setLineWidth(1)
				ctx.moveTo(padL, y)
				ctx.lineTo(padL + cw, y)
				ctx.stroke()

				ctx.setFillStyle('#54637a')
				ctx.setFontSize(9)
				const lab = max * (1 - i / 4) / factor
				ctx.fillText(lab >= 100 ? lab.toFixed(0) : lab.toFixed(lab < 10 ? 2 : 1), 4, y + 3)
			}

			let idx = []
			if (n <= 500) {
				for (let i = 0; i < n; i++) idx.push(i)
			} else {
				const step = (n - 1) / 499
				for (let i = 0; i < 500; i++) idx.push(Math.round(i * step))
			}

			ctx.beginPath()
			ctx.moveTo(X(pts[idx[0]].ts), padT + ch)
			idx.forEach((i) => {
				ctx.lineTo(X(pts[i].ts), padT + ch * (1 - values[i] / max))
			})
			ctx.lineTo(X(pts[idx[idx.length - 1]].ts), padT + ch)
			ctx.closePath()
			ctx.setFillStyle(fillColor)
			ctx.fill()

			ctx.beginPath()
			idx.forEach((i, k) => {
				const x = X(pts[i].ts)
				const y = padT + ch * (1 - values[i] / max)
				if (k === 0) ctx.moveTo(x, y)
				else ctx.lineTo(x, y)
			})
			ctx.setStrokeStyle(color)
			ctx.setLineWidth(2)
			ctx.stroke()

			ctx.setFillStyle('#54637a')
			ctx.setFontSize(9)
			ctx.fillText(hhmmss(t0), padL, h - 6)
			const mid = hhmmss(t0 + span / 2)
			ctx.fillText(mid, padL + cw / 2 - mid.length * 2.5, h - 6)
			ctx.fillText(unitTxt, 6, padT - 4)
			const endTxt = hhmmss(t1)
			ctx.fillText(endTxt, w - padR - endTxt.length * 5, h - 6)

			ctx.draw()
		}
	}
}
</script>

<style>
.page {
	min-height: 100vh;
	background: #080b11;
	padding: 20rpx 24rpx 60rpx;
	box-sizing: border-box;
}
.head {
	padding: 8rpx 8rpx 22rpx;
}
.h-name {
	display: block;
	color: #e9f2ff;
	font-size: 36rpx;
	font-weight: bold;
	word-break: break-all;
}
.h-time {
	display: block;
	color: #56657c;
	font-size: 22rpx;
	margin-top: 8rpx;
}
.warn-bar {
	background: #1d1a10;
	border: 1rpx solid #3d3418;
	color: #c9a24a;
	font-size: 20rpx;
	line-height: 1.6;
	padding: 14rpx 18rpx;
	border-radius: 12rpx;
	margin-bottom: 16rpx;
}
.sum {
	display: flex;
	margin-bottom: 20rpx;
}
.s-item {
	flex: 1;
	background: #0e141d;
	border-radius: 24rpx;
	padding: 26rpx 20rpx;
	margin-right: 16rpx;
	border: 1rpx solid #161e2a;
	text-align: center;
}
.s-item:last-child {
	margin-right: 0;
}
.s-main {
	flex: 1.6;
	background: linear-gradient(135deg, #10241f, #0e1a22);
	border-color: #1b3b35;
}
.s-line {
	display: flex;
	align-items: baseline;
	justify-content: center;
}
.s-v {
	color: #25e0b0;
	font-size: 56rpx;
	font-weight: bold;
}
.s-u {
	color: #25e0b0;
	font-size: 24rpx;
	margin-left: 8rpx;
	opacity: 0.75;
}
.s-v-s {
	color: #dbe6f5;
	font-size: 30rpx;
	font-weight: bold;
}
.s-l {
	display: block;
	color: #56657c;
	font-size: 20rpx;
	margin-top: 8rpx;
}
.card {
	background: #0e141d;
	border-radius: 24rpx;
	padding: 24rpx;
	margin-bottom: 20rpx;
	border: 1rpx solid #161e2a;
}
.card-hd {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 16rpx;
}
.card-title {
	color: #dbe6f5;
	font-size: 28rpx;
	font-weight: bold;
}
.card-note {
	color: #56657c;
	font-size: 22rpx;
}
.cv {
	background: #0c1119;
	border-radius: 16rpx;
}
.kv {
	display: flex;
	justify-content: space-between;
	padding: 12rpx 0;
	border-bottom: 1rpx solid #131a24;
}
.k {
	color: #56657c;
	font-size: 23rpx;
	flex: 0 0 300rpx;
}
.v {
	color: #a9bdd6;
	font-size: 23rpx;
	flex: 1;
	text-align: right;
}
.bad {
	color: #e0593a;
}
.ev {
	display: flex;
	align-items: baseline;
	padding: 10rpx 0;
	border-bottom: 1rpx solid #131a24;
}
.ev-t {
	color: #56657c;
	font-size: 21rpx;
	width: 130rpx;
}
.ev-k {
	color: #c9a24a;
	font-size: 21rpx;
	width: 170rpx;
}
.ev-d {
	color: #7c8ba1;
	font-size: 21rpx;
	flex: 1;
}
.btn-row {
	display: flex;
	margin-bottom: 16rpx;
}
.btn {
	flex: 1;
	background: #121a26;
	border: 1rpx solid #1d2837;
	border-radius: 14rpx;
	color: #a9bdd6;
	font-size: 26rpx;
	text-align: center;
	padding: 22rpx 0;
	margin-right: 16rpx;
}
.btn:last-child {
	margin-right: 0;
}
.btn-primary {
	background: #17352e;
	border-color: #1f574a;
	color: #25e0b0;
}
.hint {
	color: #3f4c5f;
	font-size: 20rpx;
	line-height: 1.7;
	padding: 4rpx 8rpx;
}
</style>