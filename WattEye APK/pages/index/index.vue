<template>
<view class="page">

	<!-- 顶栏 -->
	<view class="hdr">
		<view class="hdr-l">
			<view class="logo-wrap"><text class="logo-txt">瞳</text></view>
			<view class="hdr-t">
				<text class="brand">电瞳</text>
				<text class="brand-sub">王杰出品，必属精品</text>
			</view>
		</view>
		<view class="hdr-r" @tap="onStateTap">
			<view :class="['dot', connected ? 'dot-on' : 'dot-off']"></view>
			<text :class="['state', connected ? 'state-on' : '']">{{ stateText }}</text>
		</view>
	</view>

	<!-- 未连接：扫描面板 -->
	<view v-if="!connected" class="card">
		<view class="card-hd">
			<text class="card-title">连接设备</text>
			<text class="card-note">请先打开手机蓝牙</text>
		</view>
		<view class="btn-row">
			<view class="btn btn-primary" @tap="doScan">{{ scanning ? '重新扫描' : '扫描插座' }}</view>
			<view v-if="scanning" class="btn" @tap="doStopScan">停止</view>
		</view>
		<view v-if="scanning && !devices.length" class="empty">正在搜索名称以 YUNM 开头的设备…</view>
		<view v-if="!scanning && !devices.length" class="empty">点「扫描插座」，设备广播名一般以 YUNM 开头</view>
		<view v-for="d in devices" :key="d.deviceId" class="dev" hover-class="dev-hover" @tap="doConnect(d)">
			<view class="dev-l">
				<text class="dev-name">{{ d.name || d.localName || '未命名设备' }}</text>
				<text class="dev-mac">{{ d.deviceId }}</text>
			</view>
			<text class="dev-rssi">{{ d.RSSI }} dBm</text>
		</view>
	</view>

	<block v-if="connected">

		<!-- 主数值 -->
		<view class="metrics">
			<view class="m m-main">
				<view class="m-line"><text class="m-v">{{ fmt(power, 1) }}</text><text class="m-u">W</text></view>
				<text class="m-l">实时功率</text>
			</view>
			<view class="m">
				<view class="m-line"><text class="m-v-s">{{ fmt(volt, 1) }}</text><text class="m-u-s">V</text></view>
				<text class="m-l">电压</text>
			</view>
			<view class="m">
				<view class="m-line"><text class="m-v-s">{{ fmt(amp, 3) }}</text><text class="m-u-s">A</text></view>
				<text class="m-l">电流</text>
			</view>
		</view>

		<!-- 曲线 -->
		<view class="card">
			<view class="card-hd">
				<text class="card-title">实时曲线</text>
				<view class="tabs">
					<text :class="['tab', series === 'power' ? 'tab-sel' : '']" @tap="setSeries('power')">功率</text>
					<text :class="['tab', series === 'current' ? 'tab-sel' : '']" @tap="setSeries('current')">电流</text>
				</view>
			</view>
			<view class="chips chips-sm">
				<text v-for="o in spanOpts" :key="o.v" :class="['chip', 'chip-xs', span === o.v ? 'chip-sel' : '']"
					@tap="setSpan(o.v)">{{ o.t }}</text>
			</view>
			<canvas canvas-id="chart" id="chart" class="chart"
				:style="{ width: chartW + 'px', height: chartH + 'px' }"
				@touchstart="onTouchStart" @touchmove.stop.prevent="onTouchMove" @touchend="onTouchEnd"></canvas>
			<view class="axis-note">
				<text>{{ windowLabel }}</text>
				<text :class="['rate', failCount > 0 ? 'rate-warn' : '']">成功 {{ okCount }} / 失败 {{ failCount }}</text>
			</view>
			<view class="cap-note">
				<text v-if="!follow" class="back-latest" @tap="backToLatest">↩ 回到最新</text>
				<text class="nav-btn" @tap="nudge(-1)">◀</text>
				<text class="nav-btn" @tap="nudge(1)">▶</text>
				<text>{{ samples.length }} / {{ maxKeep }} 点 · 拖动看历史</text>
			</view>
		</view>

		<!-- 双累计对比 -->
		<view class="card">
			<view class="card-hd">
				<text class="card-title">累计电量对比</text>
				<text class="card-note" @tap="resetSession">重置积分</text>
			</view>
			<view class="cmp">
				<view class="cmp-col">
					<view class="cmp-line">
						<text class="cmp-v">{{ devEnergy.v }}</text>
						<text class="cmp-u">{{ devEnergy.u }}</text>
					</view>
					<text class="cmp-l">设备增量</text>
				</view>
				<view class="cmp-col">
					<view class="cmp-line">
						<text class="cmp-v cmp-v2">{{ calcEnergy.v }}</text>
						<text class="cmp-u">{{ calcEnergy.u }}</text>
					</view>
					<text class="cmp-l">曲线积分</text>
				</view>
				<view class="cmp-col">
					<text :class="['cmp-v', 'cmp-diff', diffAbs > 10 ? 'warn' : '']">{{ fmt(diffPct, 1) }}%</text>
					<text class="cmp-l">相对偏差</text>
				</view>
			</view>
			<view class="hint">
				设备表是终身累计值，左边算的是「本次开始到现在涨了多少」，这样才和曲线积分比的是同一段时间。表只有 0.01 kWh 分辨率，小功率要很久才跳一格。
			</view>
			<view class="hint">
				本次积分 {{ energyText(calcKwh) }}，折合电费 {{ fmt(calcKwh * price, 2) }} 元；设备金额（b27，8 位、2.55 元回卷）{{ fmt(devMoney, 2) }} 元，两者口径不同，不要互相覆盖。
			</view>
		</view>

		<!-- 明细 -->
		<view class="card">
			<view class="card-hd">
				<text class="card-title">设备数据</text>
				<text class="card-note">{{ samples.length }} 个样本</text>
			</view>
			<view class="grid">
				<view class="g-item">
					<text class="g-l">累计时长</text>
					<text class="g-v">{{ durText }}</text>
				</view>
				<view class="g-item">
					<text class="g-l">设备金额 b27</text>
					<text class="g-v">{{ fmt(devMoney, 2) }} 元</text>
				</view>
				<view class="g-item">
					<text class="g-l">电费单价</text>
					<text class="g-v">{{ fmt(price, 2) }} 元/度</text>
				</view>
				<view class="g-item">
					<text class="g-l">告警功率</text>
					<text class="g-v">{{ fmt(alarmW, 0) }} W</text>
				</view>
				<view class="g-item">
					<text class="g-l">功率因数</text>
					<text class="g-v">{{ fmt(pfDev, 2) }} / {{ fmt(pfLocal, 2) }}</text>
				</view>
				<view class="g-item">
					<text class="g-l">碳排放估算</text>
					<text class="g-v">{{ fmt(devKwh * 0.785, 3) }} kg</text>
				</view>
				<view class="g-item">
					<text class="g-l">采样间隔</text>
					<text class="g-v">{{ interval }} s</text>
				</view>
				<view class="g-item">
					<text class="g-l">帧校验</text>
					<text :class="['g-v', chkOk ? 'ok' : 'bad']">{{ chkOk ? '通过' : '未取到' }}</text>
				</view>
			</view>
			<view class="hint">
				左边是设备自己上报的功率因数（b17÷100，实测 0.95），右边是 App 按 P÷(U×I) 现算的，两者应互相接近；差得多说明电压或电流采样有问题，而不是设备坏了。
			</view>
		</view>

		<!-- 采样控制 -->
		<view class="card">
			<view class="card-hd">
				<text class="card-title">采样设置</text>
			</view>
			<view class="chips">
				<text v-for="s in intervalOpts" :key="s" :class="['chip', interval === s ? 'chip-sel' : '']"
					@tap="setIntervalSec(s)">{{ s }}s</text>
			</view>
			<view class="btn-row">
				<view :class="['btn', running ? 'btn-danger' : 'btn-primary']" @tap="toggleRun">
					{{ running ? '暂停采样' : '开始采样' }}
				</view>
				<view class="btn" @tap="toggleKeepOn">{{ keepOn ? '常亮：开' : '常亮：关' }}</view>
			</view>
			<view class="hint">
				插座最低支持 100ms 连接间隔，0.5 秒采样毫无压力；间隔越短，积分对比越准，但手机耗电会略增。
			</view>
		</view>

		<!-- 本次记录 -->
		<view class="card">
			<view class="card-hd">
				<text class="card-title">本次记录</text>
				<text :class="['card-note', recState === 'open' ? 'rec-live' : '']">{{ recStateText }}</text>
			</view>
			<view class="rec-box" @tap="askRename">
				<text class="rec-name">{{ recName || '尚未开始' }}</text>
				<text class="rec-meta">{{ recN }} 个点 {{ recSizeText }}</text>
			</view>
			<view v-if="recErr" class="rec-err" @tap="retryRec">
				<text class="rec-err-t">记录没建起来：{{ recErr }}（点这里重试）</text>
			</view>
			<view class="btn-row">
				<view class="btn btn-primary" @tap="askRename">改名</view>
				<view class="btn" @tap="finishRec">结束本次</view>
			</view>
			<view class="btn-row">
				<view class="btn" @tap="exportCurrent">导出本文件</view>
				<view class="btn" @tap="openRecords">全部记录</view>
			</view>
			<view class="btn-row">
				<view class="btn" @tap="doDisconnect">断开连接</view>
				<view class="btn" @tap="toggleDiag">{{ diag ? '诊断模式：开' : '诊断模式：关' }}</view>
			</view>
			<view v-if="diag && rawHex" class="raw-box">
				<text class="raw-t">{{ rawHex }}</text>
			</view>
			<view class="hint">
				连上就自动开始写文件，每 5 个点或 10 秒落盘；改名只改文件名，数据一行不动；中途断开或杀掉 App，重连后接着往同一份里写。
			</view>
			<view v-if="recMode" class="hint">存储：{{ recMode }} · 一条会话一个 CSV</view>
		</view>

		<!-- 清零 -->
		<view class="card">
			<view class="card-hd">
				<text class="card-title">设备清零</text>
				<text v-if="ackText" class="card-note">{{ ackText }}</text>
			</view>
			<view class="btn-row btn-row-wrap">
				<view class="btn btn-sm" @tap="doClear('energy')">电量清零</view>
				<view class="btn btn-sm" @tap="doClear('time')">时间清零</view>
				<view class="btn btn-sm" @tap="doClear('money')">金额清零</view>
				<view class="btn btn-sm btn-danger" @tap="doClear('all')">全部清零</view>
			</view>
			<view class="hint">
				四类清零命令已完整逆向，功能码分别是 04 金额 / 05 时间 / 06 电量 / 07 全部，发出后设备会回一帧带校验的应答。
			</view>
		</view>

	</block>

	<view class="foot">
			<text class="foot-t" @tap="openRecords">记录 ›</text>
			<text class="foot-sep">·</text>
			<text class="foot-t" @tap="goSettings">协议说明 ›</text>
		</view>

</view>
</template>

<script>
import {
	macToKey, buildFrame, readPayload, clearPayload,
	parseStream, decodeData, decodeAck
} from '../../common/protocol.js'
import * as Ble from '../../common/ble.js'
import * as Recorder from '../../common/recorder.js'
import * as Files from '../../common/files.js'
import { hhmmss, energyParts, energyText as fmtEnergy } from '../../common/fmt.js'

/**
 * 内存里保留的采样点数上限。每个点 {t,p,a} 约 80 字节，6000 点约 0.5 MB。
 * 超过后把「较老的那一半」每两点合成一点：内存不会涨，但能记录的时间一直在延长
 * （1 秒采样时，前 100 分钟保持 1 秒精度，之后逐级变成 2 秒、4 秒…）。
 * 累计电量 calcKwh 是边采边加的，抽稀不影响它。
 */
const MAX_KEEP = 6000
const CARBON_FACTOR = 0.785

/** 给文件操作套个上限，防止 plus.io 回调不来时把整条采样链拖死 */
function withTimeout(p, ms) {
	return Promise.race([
		p,
		new Promise((resolve, reject) => {
			setTimeout(() => reject(new Error('文件操作超时')), ms)
		})
	])
}

function errMsg(e) {
	if (!e) return '未知错误'
	if (typeof e === 'string') return e
	return e.message || e.errMsg || e.code || '未知错误'
}

function lowerBound(arr, t) {
	let lo = 0
	let hi = arr.length
	while (lo < hi) {
		const mid = (lo + hi) >> 1
		if (arr[mid].t < t) lo = mid + 1
		else hi = mid
	}
	return lo
}

export default {
	data() {
		return {
			connected: false,
			connecting: false,
			scanning: false,
			stateText: '未连接',
			devices: [],
			deviceId: '',
			key: 0x67,

			power: 0,
			volt: 0,
			amp: 0,
			pfDev: 0,
			pfLocal: 0,
			alarmW: 0,
			price: 0,
			devKwh: 0,
			devMin: 0,
			devMoney: 0,
			chkOk: false,

			samples: [],
			maxKeep: MAX_KEEP,
			calcKwh: 0,
			lastT: 0,
			lastP: 0,

			startTs: 0,
			devStart: 0,
			askedExit: false,

			// 记录（文件型）
			recName: '',
			recN: 0,
			recBytes: 0,
			recState: 'idle',
			recErr: '',
			recMode: '',
			diag: false,
			rawHex: '',

			span: 120,
			spanOpts: [
				{ v: 60, t: '1分' },
				{ v: 120, t: '2分' },
				{ v: 300, t: '5分' },
				{ v: 600, t: '10分' },
				{ v: 1800, t: '30分' },
				{ v: 3600, t: '1时' },
				{ v: 0, t: '全部' }
			],
			follow: true,
			edgeTs: 0,
			dragging: false,
			dragX: 0,
			dragEdge: 0,

			interval: 1,
			intervalOpts: [0.5, 1, 2, 3, 5, 10, 30, 60],
			running: false,
			keepOn: false,

			series: 'power',
			chartW: 320,
			chartH: 210,

			okCount: 0,
			failCount: 0,
			ackText: '',

			buf: [],
			wait: null,
			timer: null,
			busy: false
		}
	},

	computed: {
		firstTs() {
			const s = this.samples
			return s.length ? s[0].t : 0
		},
		lastTs() {
			const s = this.samples
			return s.length ? s[s.length - 1].t : 0
		},
		spanMs() {
			return this.span * 1000
		},
		/** 曲线右边界（时间戳）。follow=true 时始终贴着最新一点 */
		windowEnd() {
			const last = this.lastTs
			if (!last) return 0
			if (this.follow || this.span === 0) return last
			let e = this.edgeTs || last
			if (e > last) e = last
			const min = this.firstTs + this.spanMs
			if (e < min) e = min
			return e
		},
		/** 曲线左边界 */
		windowStart() {
			if (this.span === 0) return this.firstTs
			if (this.lastTs - this.firstTs <= this.spanMs) return this.firstTs
			return this.windowEnd - this.spanMs
		},
		viewPoints() {
			const s = this.samples
			if (!s.length) return []
			const a = this.windowStart
			const b = this.windowEnd
			const out = []
			for (let i = lowerBound(s, a); i < s.length; i++) {
				if (s[i].t > b) break
				out.push(s[i])
			}
			return out
		},
		peak() {
			let m = 0
			this.viewPoints.forEach((s) => {
				const v = this.series === 'power' ? s.p : s.a
				if (v > m) m = v
			})
			return m
		},
		windowLabel() {
			if (!this.samples.length) return '等待数据'
			const unit = this.series === 'power' ? ' W' : ' A'
			return hhmmss(this.windowStart) + ' → ' + hhmmss(this.windowEnd) +
				' · 峰值 ' + this.fmt(this.peak, 1) + unit
		},
		devEnergy() {
			return energyParts(this.devDeltaKwh)
		},
		/** 设备表是终身累计值，能比的只有「本次开始到现在涨了多少」 */
		devDeltaKwh() {
			if (!this.devKwh) return 0
			return this.devKwh - this.devStart
		},
		calcEnergy() {
			return energyParts(this.calcKwh)
		},
		diffAbs() {
			const d = this.devDeltaKwh
			if (!d) return 0
			return Math.abs(this.calcKwh - d) / d * 100
		},
		diffPct() {
			const d = this.devDeltaKwh
			if (!d) return 0
			return (this.calcKwh - d) / d * 100
		},
		durText() {
			const d = Math.floor(this.devMin / 1440)
			const h = Math.floor((this.devMin % 1440) / 60)
			const m = this.devMin % 60
			return (d > 0 ? d + '天 ' : '') + h + '时' + m + '分'
		},
		recStateText() {
			if (this.recState === 'open') return '记录中'
			if (this.recState === 'closed') return '已结束'
			return '未开始'
		},
		recSizeText() {
			const b = this.recBytes
			if (!b) return ''
			if (b < 1024) return '· ' + b + ' B'
			if (b < 1024 * 1024) return '· ' + (b / 1024).toFixed(1) + ' KB'
			return '· ' + (b / 1048576).toFixed(2) + ' MB'
		}
	},

	onLoad() {
		const info = uni.getSystemInfoSync()
		this.chartW = Math.max(240, info.windowWidth - 48)
		this.chartH = 210
		this._onAppHide = () => this.flushRec()
		uni.$on('app-hide', this._onAppHide)
		// 设备主动掉线时立刻停采，否则会一直往 CSV 里写失败行
		this._onLink = (res) => this.onLinkChange(res)
		if (uni.onBLEConnectionStateChange) uni.onBLEConnectionStateChange(this._onLink)
		this.initRecorder()
		setTimeout(() => this.drawChart(), 300)
	},

	onShow() {
		uni.setNavigationBarTitle({ title: '电瞳 | 王杰出品，必属精品' })
		if (this._sess) this.refreshRecStat()
	},

	/** 数据是边采边落盘的，返回键直接退，不再拦人 */
	onBackPress() {
		this.flushRec()
		return false
	},

	onUnload() {
		if (this._onAppHide) uni.$off('app-hide', this._onAppHide)
		if (this._onLink && uni.offBLEConnectionStateChange) uni.offBLEConnectionStateChange(this._onLink)
		this.stopLoop()
		this.flushRec()
		Ble.disconnect()
		if (this.keepOn) uni.setKeepScreenOn({ keepScreenOn: false })
	},

	/** 连接状态变化：掉线就停采、记一笔事件，记录文件保持 open，重连接着往后写 */
	onLinkChange(res) {
		if (!this.deviceId || !res) return
		if (String(res.deviceId || '').toUpperCase() !== String(this.deviceId).toUpperCase()) return
		if (res.connected) return
		if (this._manual) return
		if (!this.connected) return
		this.stopLoop()
		this.connected = false
		this.connecting = false
		this.stateText = '已断开'
		if (this._sess) {
			this._sess.event('link_lost', '设备主动断开')
			this._sess.flush()
			this.refreshRecStat()
		}
		this.toast('设备已断开，记录文件保留，重连后接着写')
	},

	methods: {
		fmt(v, n) {
			const x = Number(v)
			if (!isFinite(x)) return '--'
			return x.toFixed(n)
		},

		energyText(kwh) {
			return fmtEnergy(kwh)
		},

		onStateTap() {
			if (this.connected) this.doDisconnect()
		},

		async doScan() {
			this.devices = []
			this.scanning = true
			try {
				await Ble.initAdapter()
				await Ble.startScan((d) => {
					if (!this.devices.some((x) => x.deviceId === d.deviceId)) {
						this.devices = this.devices.concat([{
							deviceId: d.deviceId,
							name: d.name || d.localName || '',
							RSSI: d.RSSI
						}])
					}
				})
			} catch (e) {
				this.scanning = false
				this.toast(e.message || '扫描失败')
			}
		},

		async doStopScan() {
			this.scanning = false
			await Ble.stopScan()
		},

		async doConnect(d) {
			if (this.connecting) return
			this.connecting = true
			this.stateText = '连接中…'
			try {
				await Ble.initAdapter()
				this.key = macToKey(d.deviceId)
				await Ble.connect(d.deviceId, (bytes) => this.onBytes(bytes))
				this.deviceId = d.deviceId
				this.connected = true
				this.scanning = false
				this.stateText = '已连接'
				this.buf = []
				this.resetSession()
				this._recTries = 0
				this._pending = null
				this.ensureRec()
				await this.readOnce()
				this.toggleRun(true)
			} catch (e) {
				this.stateText = '未连接'
				this.toast(e.message || '连接失败')
			} finally {
				this.connecting = false
			}
		},

		async doDisconnect() {
			this.stopLoop()
			this._manual = true
			await Ble.disconnect()
			Ble.closeAdapter()
			this.connected = false
			this.stateText = '未连接'
			this.devices = []
			if (this._sess) {
				await this._sess.event('disconnect', '手动断开')
				await this._sess.flush()
				await this.refreshRecStat()
			}
			setTimeout(() => { this._manual = false }, 800)
		},

		toast(msg) {
			uni.showToast({ title: String(msg).slice(0, 40), icon: 'none', duration: 2200 })
		},

		// ---------- 收发 ----------
		onBytes(bytes) {
			this.buf = this.buf.concat(bytes)
			if (this.buf.length > 1024) this.buf = this.buf.slice(-256)
			const r = parseStream(this.buf, this.key)
			this.buf = Array.from(r.rest)
			if (!r.frames.length && this.buf.length > 60) this.buf = this.buf.slice(-8)
			r.frames.forEach((f) => this.onFrame(f))
		},

		onFrame(f) {
			const w = this.wait
			if (w && f.len === w.expect) {
				this.wait = null
				if (w.timer) clearTimeout(w.timer)
				w.resolve(f.payload)
			}
		},

		request(payload, expect, timeout) {
			return new Promise((resolve) => {
				const token = {}
				const bytes = buildFrame(payload, this.key)
				if (this.wait && this.wait.timer) clearTimeout(this.wait.timer)
				this.wait = {
					expect,
					resolve,
					token,
					timer: setTimeout(() => {
						if (this.wait && this.wait.token === token) {
							this.wait = null
							resolve(null)
						}
					}, timeout)
				}
				Ble.write(Array.from(bytes)).catch(() => {
					if (this.wait && this.wait.token === token) {
						this.wait = null
						resolve(null)
					}
				})
			})
		},

		async readOnce() {
			if (this.busy) return false
			this.busy = true
			try {
				const payload = await this.request(readPayload(), 32, 1600)
				const d = decodeData(payload)
				if (!d) {
					this.failCount += 1
					// 失败帧也留一行 ok=0，曲线断在哪一段事后能看出来
					this.recPush({
						ts: Date.now(), ok: false, power: this.lastP,
						volt: this.volt, amp: this.amp, pfDev: this.pfDev, pfCalc: this.pfLocal,
						devKwh: this.devKwh, devMin: this.devMin,
						moneyCalc: null, moneyRaw: this.devMoney, raw: null
					})
					return false
				}
				this.applyData(d)
				this.okCount += 1
				return true
			} finally {
				this.busy = false
			}
		},

		applyData(d) {
			this.power = d.power
			this.volt = d.volt
			this.amp = d.amp
			this.pfDev = d.pfDev
			this.pfLocal = d.pfLocal
			this.alarmW = d.alarmW
			this.price = d.price
			this.devKwh = d.devKwh
			this.devMin = d.devMin
			this.devMoney = d.devMoney
			this.chkOk = d.chkOk
			if (this.diag) this.rawHex = this.hexOf(d.raw)

			const now = Date.now()

			if (this.lastT > 0 && now > this.lastT) {
				const dt = (now - this.lastT) / 1000
				if (dt < 120) {
					this.calcKwh += (this.lastP + d.power) / 2 * dt / 3600 / 1000
				}
			}
			this.lastT = now
			this.lastP = d.power

			if (this.startTs === 0) {
				this.startTs = now
				this.devStart = d.devKwh
			}

			this.samples.push({ t: now, p: d.power, a: d.amp })
			this.thinSamples()

			// 落盘：这一行同时带上设备字段和自算字段，事后不用再猜哪个是哪个
			this.recPush({
				ts: now,
				ok: d.chkOk,
				power: d.power,
				volt: d.volt,
				amp: d.amp,
				pfDev: d.pfDev,
				pfCalc: d.pfCalc,
				devKwh: d.devKwh,
				devMin: d.devMin,
				moneyCalc: this.price ? d.devKwh * this.price : null,
				moneyRaw: d.devMoney,
				raw: this.diag ? d.raw : null
			})

			this.drawChart()
		},

		/** 写一行，吞掉异常：采样不能因为写文件失败就停 */
		recPush(o) {
			if (!this._sess) {
				// 还没建好文件（连接时那次失败了，或还在建）：留一个点，建好后补进去，同时再催一次
				if (!this._pending) this._pending = o
				this.ensureRec()
				return
			}
			try {
				const p = this._sess.push(o)
				if (p && p.catch) p.catch(() => {})
				this.recN = this._sess.n
			} catch (e) {}
		},

		/**
		 * 内存保护：超过 MAX_KEEP 就把较老的一半每两点合一点。
		 * 内存恒定，能记的时长翻倍延长，只是老数据分辨率变粗。
		 */
		thinSamples() {
			if (this.samples.length <= MAX_KEEP) return
			const half = Math.floor(this.samples.length / 2)
			const kept = []
			for (let i = 0; i < half; i += 2) {
				const a = this.samples[i]
				const b = this.samples[i + 1] || a
				kept.push({ t: b.t, p: (a.p + b.p) / 2, a: (a.a + b.a) / 2 })
			}
			this.samples = kept.concat(this.samples.slice(half))
		},

		// ---------- 循环 ----------
		toggleRun(force) {
			const want = typeof force === 'boolean' ? force : !this.running
			if (want === this.running) return
			this.running = want
			if (want) this.tick()
			else this.stopLoop()
		},

		stopLoop() {
			this.running = false
			if (this.timer) {
				clearTimeout(this.timer)
				this.timer = null
			}
		},

		async tick() {
			if (!this.running || !this.connected) return
			const t0 = Date.now()
			await this.readOnce()
			if (!this.running) return
			const cost = Date.now() - t0
			const wait = Math.max(60, Math.round(this.interval * 1000) - cost)
			this.timer = setTimeout(() => this.tick(), wait)
		},

		setIntervalSec(s) {
			this.interval = s
			this.drawChart()
		},

		setSeries(s) {
			this.series = s
			this.drawChart()
		},

		setSpan(v) {
			this.span = v
			this.follow = true
			this.edgeTs = 0
			this.drawChart()
		},

		backToLatest() {
			this.follow = true
			this.edgeTs = 0
			this.drawChart()
		},

		/** 左右翻页，触摸拖不动时的备用操作 */
		nudge(dir) {
			if (this.span === 0 || !this.samples.length) return
			const step = this.spanMs / 2
			const min = this.firstTs + this.spanMs
			const max = this.lastTs
			let e = (this.follow ? this.lastTs : (this.edgeTs || this.lastTs)) + dir * step
			if (e < min) e = min
			if (e > max) e = max
			this.follow = false
			this.edgeTs = e
			this.drawChart()
		},

		// ---------- 曲线拖动 ----------
		onTouchStart(e) {
			if (!this.samples.length || this.span === 0) return
			const t = (e.touches && e.touches[0]) || null
			if (!t) return
			this.dragging = true
			this.dragX = t.x
			this.dragEdge = this.windowEnd
		},

		onTouchMove(e) {
			if (!this.dragging) return
			const t = (e.touches && e.touches[0]) || null
			if (!t) return
			const cw = this.chartW - 52
			const dt = (this.dragX - t.x) / cw * this.spanMs
			let ne = this.dragEdge + dt
			const min = this.firstTs + this.spanMs
			const max = this.lastTs
			if (ne < min) ne = min
			if (ne > max) ne = max
			this.follow = false
			this.edgeTs = ne
			this.drawChart()
		},

		onTouchEnd() {
			this.dragging = false
		},

		resetSession() {
			this.samples = []
			this.calcKwh = 0
			this.lastT = 0
			this.lastP = 0
			this.okCount = 0
			this.failCount = 0
			this.startTs = 0
			this.devStart = 0
			this.askedExit = false
			this.follow = true
			this.edgeTs = 0
			if (this._sess) this._sess.event('reset', '重置积分')
			this.drawChart()
		},

		// ---------- 记录文件 ----------
		async initRecorder() {
			try {
				const st = await Recorder.init()
				this.recMode = st.mode === 'file' ? '应用私有目录' : '内置存储（无文件权限）'
				if (st.resumed) {
					this._resume = st.resumed
					uni.showModal({
						title: '发现未结束的记录',
						content: '「' + st.resumed.name + '」上次没正常结束，已有 ' + st.resumed.n + ' 个点。接着往里写吗？',
						confirmText: '接着写',
						cancelText: '另起一条',
						success: (r) => {
							if (!r.confirm) {
								Recorder.finishRecord(st.resumed.name)
								this._resume = null
							}
						}
					})
				}
			} catch (e) {
				this.recMode = '内置存储（文件层异常）'
			}
		},

		openRec() {
			return this.ensureRec()
		},

		/**
		 * 保证有一份正在写的记录。可重复调用：
		 * 连上时先叫一次，万一那次失败，后面每个采样点都会再叫一次，自己补回来。
		 */
		async ensureRec() {
			if (this._sess) return this._sess
			if (this._opening) return null
			// 自动重试最多 3 次，避免文件层彻底坏掉时反复建出一堆空文件
			if ((this._recTries || 0) >= 3) return null
			this._opening = true
			this._recTries = (this._recTries || 0) + 1
			try {
				// 先等文件系统就绪：init 可能在页面 onLoad 里还没跑完，直接 begin 会拿不到目录
				try {
					await withTimeout(Recorder.init(), 3000)
					if (!this.recMode) this.recMode = Recorder.mode() === 'file' ? '应用私有目录' : '内置存储（无文件权限）'
				} catch (e) {}
				let s
				if (this._resume) {
					s = await withTimeout(Recorder.resume(this._resume, { mac: this.deviceId, interval: this.interval }), 5000)
					this._resume = null
				} else {
					s = await withTimeout(Recorder.begin({ mac: this.deviceId, interval: this.interval }), 5000)
				}
				if (!s) throw new Error('没拿到记录句柄')
				this._sess = s
				this._recTries = 0
				this.recName = s.name
				this.recState = 'open'
				this.recN = s.n || 0
				this.recErr = s._err || ''
				if (s._err) this.toast(s._err)
				console.log('[rec] 开始记录 ' + s.name)
				// 建记录期间来的第一个点补进去，别丢
				const p = this._pending
				this._pending = null
				if (p) this.recPush(p)
				this.refreshRecStat()
				return s
			} catch (e) {
				this.recErr = errMsg(e)
				console.log('[rec] 建记录失败：' + this.recErr)
				this.toast('记录文件建不起来：' + this.recErr)
				return null
			} finally {
				this._opening = false
			}
		},

		/** 卡片上的「重试」 */
		retryRec() {
			this.recErr = ''
			this._sess = null
			this._recTries = 0
			this.ensureRec()
		},

		async refreshRecStat() {
			if (!this._sess) return
			this.recN = this._sess.n
			try {
				this.recBytes = await Files.size(this._sess.file)
			} catch (e) {}
		},

		flushRec() {
			if (this._sess) this._sess.flush()
		},

		/** 改名：只动文件名，数据一行不改，所以曲线不会断 */
		async askRename() {
			if (!this._sess) {
				if (!this.connected) return this.toast('连上设备后才会开始记录')
				const s = await this.ensureRec()
				if (!s) return this.toast(this.recErr || '记录文件还没建起来')
			}
			uni.showModal({
				title: '记录改名',
				editable: true,
				content: this._sess.name,
				placeholderText: '例如 电动车充电器',
				confirmText: '改名',
				success: async (res) => {
					if (!res.confirm) return
					const want = String(res.content || '').trim()
					if (!want || want === this._sess.name) return
					try {
						const n = await this._sess.rename(want)
						this.recName = n
						this.toast('已改名为「' + n + '」，数据没动')
					} catch (e) {
						this.toast('改名失败：' + (e && e.message ? e.message : e))
					}
				}
			})
		},

		/** 结束：写收尾行，然后立刻开一条新的接着采，中间不断档 */
		async finishRec() {
			if (!this._sess) {
				if (!this.connected) return this.toast('连上设备后才会开始记录')
				const s0 = await this.ensureRec()
				if (!s0) return this.toast(this.recErr || '记录文件还没建起来')
			}
			const s = this._sess
			uni.showModal({
				title: '结束本次记录',
				content: '「' + s.name + '」共 ' + s.n + ' 个点。结束后不再往里写，后续数据另起一份。',
				confirmText: '结束',
				success: async (res) => {
					if (!res.confirm) return
					try {
						const r = await s.finish('user')
						this._sess = null
						this.recState = 'closed'
						this.recBytes = 0
						if (r && r.dropped) this.toast('这段只有 ' + r.n + ' 个点，太短，没留')
						if (this.connected) {
							await this.ensureRec()
							if (!(r && r.dropped)) this.toast('已结束，新记录：' + this.recName)
						}
					} catch (e) {
						this.toast('结束失败：' + (e && e.message ? e.message : e))
					}
				}
			})
		},

		/** 导出当前这份到手机「下载/电瞳/」，数据线一插就能考走 */
		async exportCurrent() {
			if (!this._sess) {
				if (!this.connected) return this.toast('还没有记录文件')
				const s = await this.ensureRec()
				if (!s) return this.toast(this.recErr || '还没有记录文件')
			}
			await this._sess.flush()
			try {
				const path = await Recorder.exportOne(this._sess.name)
				uni.showModal({
					title: '已导出',
					content: path || '已复制到下载目录',
					showCancel: false
				})
			} catch (e) {
				this.toast('导出失败：' + (e && e.message ? e.message : e) + '，可在「记录」里分享')
			}
		},

		toggleDiag() {
			this.diag = !this.diag
			if (!this.diag) this.rawHex = ''
			this.toast(this.diag ? '诊断模式开：CSV 会多存一列原始帧' : '诊断模式关')
		},

		hexOf(bytes) {
			if (!bytes || !bytes.length) return ''
			const out = []
			for (let i = 0; i < bytes.length; i++) out.push((bytes[i] < 16 ? '0' : '') + bytes[i].toString(16))
			return out.join(' ')
		},

		toggleKeepOn() {
			this.keepOn = !this.keepOn
			uni.setKeepScreenOn({ keepScreenOn: this.keepOn })
		},

		// ---------- 清零 ----------
		doClear(kind) {
			const names = { energy: '电量', time: '累计时长', money: '累计金额', all: '全部（电量+时长+金额）' }
			uni.showModal({
				title: '确认清零',
				content: '将清空插座上的' + names[kind] + '记录，操作不可撤销。',
				success: async (res) => {
					if (!res.confirm) return
					const wasRunning = this.running
					this.stopLoop()
					try {
						const ack = await this.request(clearPayload(kind), 16, 1800)
						const a = decodeAck(ack)
						if (!a) {
							this.ackText = '无应答'
							this.toast('设备没有应答')
						} else {
							this.ackText = '应答 OK'
							this.toast('已清零，设备剩余时长 ' + a.minutes + ' 分、金额 ' + a.money.toFixed(2) + ' 元')
							await this.readOnce()
						}
					} catch (e) {
						this.toast(e.message || '清零失败')
					} finally {
						if (wasRunning) this.toggleRun(true)
					}
				}
			})
		},


		openRecords() {
			uni.navigateTo({ url: '/pages/records/list' })
		},

		goSettings() {
			uni.navigateTo({ url: '/pages/settings/settings' })
		},

		// ---------- 画图 ----------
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

		drawChart() {
			if (!this.connected) return
			const w = this.chartW
			const h = this.chartH
			const padL = 40
			const padR = 12
			const padT = 14
			const padB = 22
			const cw = w - padL - padR
			const ch = h - padT - padB
			const ctx = uni.createCanvasContext('chart', this)

			ctx.setFillStyle('#0c1119')
			ctx.fillRect(0, 0, w, h)

			const pts = this.viewPoints
			let max = 0
			pts.forEach((s) => {
				const v = this.series === 'power' ? s.p : s.a
				if (v > max) max = v
			})
			max = this.niceCeil(max > 0 ? max * 1.15 : 1)

			// 网格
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
				const label = max * (1 - i / 4)
				ctx.fillText(label >= 100 ? label.toFixed(0) : label.toFixed(label < 10 ? 2 : 1), 4, y + 3)
			}

			if (pts.length > 1) {
				const color = this.series === 'power' ? '#25e0b0' : '#4da3ff'
				const t0 = this.windowStart
				const t1 = this.windowEnd
				const span = Math.max(1000, t1 - t0)
				const X = (t) => padL + cw * (t - t0) / span

				// 点太多就抽稀画，画布上超过 700 个点肉眼看不出差别
				let list = pts
				if (list.length > 700) {
					const step = (list.length - 1) / 699
					list = []
					for (let i = 0; i < 700; i++) list.push(pts[Math.round(i * step)])
				}

				// 面积填充
				ctx.beginPath()
				ctx.moveTo(padL, padT + ch)
				list.forEach((s) => {
					const v = this.series === 'power' ? s.p : s.a
					ctx.lineTo(X(s.t), padT + ch * (1 - v / max))
				})
				ctx.lineTo(padL + cw, padT + ch)
				ctx.closePath()
				ctx.setFillStyle(this.series === 'power' ? 'rgba(37,224,176,0.12)' : 'rgba(77,163,255,0.12)')
				ctx.fill()

				// 折线
				ctx.beginPath()
				list.forEach((s, i) => {
					const v = this.series === 'power' ? s.p : s.a
					const y = padT + ch * (1 - v / max)
					if (i === 0) ctx.moveTo(X(s.t), y)
					else ctx.lineTo(X(s.t), y)
				})
				ctx.setStrokeStyle(color)
				ctx.setLineWidth(2)
				ctx.stroke()

				// 最新一点
				if (this.follow) {
					const last = list[list.length - 1]
					const lv = this.series === 'power' ? last.p : last.a
					ctx.beginPath()
					ctx.arc(X(last.t), padT + ch * (1 - lv / max), 3.5, 0, Math.PI * 2)
					ctx.setFillStyle(color)
					ctx.fill()
				}

				// 时间轴：左、中、右
				ctx.setFillStyle('#54637a')
				ctx.setFontSize(9)
				ctx.fillText(hhmmss(t0), padL, h - 6)
				const midTxt = hhmmss(t0 + span / 2)
				ctx.fillText(midTxt, padL + cw / 2 - midTxt.length * 2.5, h - 6)
				const endTxt = hhmmss(t1)
				ctx.fillText(endTxt, w - padR - endTxt.length * 5, h - 6)
			} else {
				ctx.setFillStyle('#3d4a5e')
				ctx.setFontSize(12)
				ctx.fillText('等待数据…', padL + cw / 2 - 30, padT + ch / 2)
			}

			ctx.draw()
		}
	}
}
</script>

<style>
.page {
	min-height: 100vh;
	background: #080b11;
	padding: 0 24rpx 60rpx;
	box-sizing: border-box;
}

/* 顶栏 */
.hdr {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 32rpx 8rpx 24rpx;
}
.hdr-l {
	display: flex;
	align-items: center;
}
.logo-wrap {
	width: 64rpx;
	height: 64rpx;
	border-radius: 18rpx;
	background: linear-gradient(135deg, #25e0b0, #1a9bd1);
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 16rpx;
}
.logo-txt {
	color: #04120e;
	font-size: 34rpx;
	font-weight: bold;
}
.hdr-t {
	display: flex;
	flex-direction: column;
}
.brand {
	color: #e9f2ff;
	font-size: 36rpx;
	font-weight: bold;
	letter-spacing: 2rpx;
}
.brand-sub {
	color: #56657c;
	font-size: 20rpx;
	margin-top: 2rpx;
}
.hdr-r {
	display: flex;
	align-items: center;
	background: #101725;
	padding: 10rpx 20rpx;
	border-radius: 30rpx;
}
.dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 6rpx;
	margin-right: 10rpx;
}
.dot-on {
	background: #25e0b0;
}
.dot-off {
	background: #4a5666;
}
.state {
	color: #6f7f96;
	font-size: 22rpx;
}
.state-on {
	color: #25e0b0;
}

/* 卡片 */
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
	margin-bottom: 18rpx;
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

/* 主数值 */
.metrics {
	display: flex;
	margin-bottom: 20rpx;
}
.m {
	flex: 1;
	background: #0e141d;
	border-radius: 24rpx;
	padding: 24rpx 18rpx;
	margin-right: 16rpx;
	border: 1rpx solid #161e2a;
}
.m:last-child {
	margin-right: 0;
}
.m-main {
	flex: 1.4;
	background: linear-gradient(135deg, #10241f, #0e1a22);
	border-color: #1b3b35;
}
.m-line {
	display: flex;
	align-items: baseline;
}
.m-v {
	color: #25e0b0;
	font-size: 62rpx;
	font-weight: bold;
}
.m-v-s {
	color: #cfe0f5;
	font-size: 40rpx;
	font-weight: bold;
}
.m-u {
	color: #1f9c80;
	font-size: 26rpx;
	margin-left: 8rpx;
}
.m-u-s {
	color: #56657c;
	font-size: 22rpx;
	margin-left: 6rpx;
}
.m-l {
	color: #56657c;
	font-size: 22rpx;
	margin-top: 8rpx;
}

/* 曲线 */
.chart {
	background: #0c1119;
	border-radius: 16rpx;
}
.tabs {
	display: flex;
	background: #0a0f17;
	border-radius: 16rpx;
	padding: 4rpx;
}
.tab {
	color: #56657c;
	font-size: 22rpx;
	padding: 8rpx 22rpx;
	border-radius: 12rpx;
}
.tab-sel {
	background: #1a2434;
	color: #25e0b0;
}
.axis-note {
	display: flex;
	justify-content: space-between;
	margin-top: 12rpx;
	color: #4c5a70;
	font-size: 20rpx;
}
.rate-warn {
	color: #e0a13a;
}
.cap-note {
	margin-top: 8rpx;
	color: #36435a;
	font-size: 19rpx;
	text-align: center;
}
.back-latest {
	color: #25e0b0;
	font-size: 19rpx;
	margin-right: 16rpx;
}
.nav-btn {
	color: #6f7f96;
	font-size: 22rpx;
	background: #101725;
	border-radius: 8rpx;
	padding: 2rpx 16rpx;
	margin-right: 12rpx;
}
.chips-sm {
	margin-bottom: 4rpx;
}
.chip-xs {
	font-size: 20rpx;
	padding: 8rpx 18rpx;
	margin: 0 10rpx 10rpx 0;
	border-radius: 12rpx;
}
.cmp-line {
	display: flex;
	align-items: baseline;
	justify-content: center;
}
.cmp-u {
	color: #56657c;
	font-size: 22rpx;
	margin-left: 6rpx;
}

/* 对比 */
.cmp {
	display: flex;
}
.cmp-col {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 12rpx 0;
}
.cmp-v {
	color: #dbe6f5;
	font-size: 40rpx;
	font-weight: bold;
}
.cmp-v2 {
	color: #4da3ff;
}
.cmp-diff {
	color: #25e0b0;
}
.cmp-diff.warn {
	color: #e0a13a;
}
.cmp-l {
	color: #56657c;
	font-size: 20rpx;
	margin-top: 6rpx;
}
.warn {
	color: #e0a13a;
}

/* 明细 */
.grid {
	display: flex;
	flex-wrap: wrap;
}
.g-item {
	width: 50%;
	display: flex;
	flex-direction: column;
	padding: 10rpx 0;
}
.g-l {
	color: #56657c;
	font-size: 22rpx;
}
.g-v {
	color: #cfe0f5;
	font-size: 28rpx;
	margin-top: 4rpx;
}
.g-v.ok {
	color: #25e0b0;
}
.g-v.bad {
	color: #e0593a;
}

/* 按钮 */
.btn-row {
	display: flex;
	margin-top: 12rpx;
}
.btn-row-wrap {
	flex-wrap: wrap;
}
.btn {
	flex: 1;
	text-align: center;
	color: #aebfd6;
	font-size: 26rpx;
	background: #151d2a;
	border-radius: 16rpx;
	padding: 22rpx 0;
	margin-right: 16rpx;
}
.btn:last-child {
	margin-right: 0;
}
.btn-primary {
	background: linear-gradient(135deg, #25e0b0, #17a88b);
	color: #04120e;
	font-weight: bold;
}
.btn-danger {
	background: #2a1618;
	color: #e0593a;
}
.btn-sm {
	padding: 18rpx 0;
	font-size: 24rpx;
	margin-bottom: 12rpx;
}

/* 间隔 chips */
.chips {
	display: flex;
	flex-wrap: wrap;
	margin-bottom: 6rpx;
}
.chip {
	color: #6f7f96;
	font-size: 24rpx;
	background: #101725;
	border-radius: 14rpx;
	padding: 12rpx 24rpx;
	margin: 0 14rpx 14rpx 0;
	border: 1rpx solid #1a2331;
}
.chip-sel {
	background: #10241f;
	color: #25e0b0;
	border-color: #1b3b35;
}

/* 设备列表 */
.dev {
	display: flex;
	align-items: center;
	justify-content: space-between;
	background: #101725;
	border-radius: 16rpx;
	padding: 20rpx;
	margin-top: 14rpx;
}
.dev-hover {
	background: #16202f;
}
.dev-l {
	display: flex;
	flex-direction: column;
}
.dev-name {
	color: #dbe6f5;
	font-size: 26rpx;
}
.dev-mac {
	color: #4c5a70;
	font-size: 20rpx;
	margin-top: 4rpx;
}
.dev-rssi {
	color: #25e0b0;
	font-size: 22rpx;
}

.empty {
	color: #4c5a70;
	font-size: 22rpx;
	text-align: center;
	padding: 30rpx 0;
}

.hint {
	color: #3f4c5f;
	font-size: 20rpx;
	line-height: 1.6;
	margin-top: 12rpx;
}

.rec-box {
	background: #121a26;
	border: 1px solid #1d2837;
	border-radius: 10rpx;
	padding: 18rpx 20rpx;
	margin-bottom: 16rpx;
	display: flex;
	flex-direction: column;
}
.rec-name {
	color: #dce6f2;
	font-size: 30rpx;
	font-weight: 600;
	word-break: break-all;
}
.rec-meta {
	color: #54637a;
	font-size: 20rpx;
	margin-top: 8rpx;
}
.rec-err {
	background: #2a1718;
	border: 1px solid #4a2224;
	border-radius: 10rpx;
	padding: 14rpx 18rpx;
	margin-bottom: 16rpx;
}
.rec-err-t {
	color: #ff8a80;
	font-size: 21rpx;
	line-height: 1.5;
}
.rec-live {
	color: #25e0b0;
}
.raw-box {
	background: #0a1018;
	border: 1px dashed #243044;
	border-radius: 8rpx;
	padding: 12rpx;
	margin-top: 12rpx;
}
.raw-t {
	color: #4da3ff;
	font-size: 18rpx;
	font-family: monospace;
	line-height: 1.7;
	word-break: break-all;
}

.foot {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 20rpx 0 10rpx;
}
.foot-t {
	color: #3f4c5f;
	font-size: 22rpx;
	padding: 0 16rpx;
}
.foot-sep {
	color: #232c3a;
	font-size: 22rpx;
}
</style>
