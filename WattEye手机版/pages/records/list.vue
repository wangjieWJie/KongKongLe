<template>
<view class="page">

	<view class="top">
		<text class="top-n">共 {{ items.length }} 条 · {{ usageText }}</text>
		<text class="top-a" @tap="exportAll">导出全部</text>
	</view>

	<view v-if="mode === 'storage'" class="warn-bar">
		当前没有文件读写权限，记录暂存在应用内置存储里；装上正式包后会自动落到文件。
	</view>

	<view v-if="!items.length" class="empty">
		<text class="empty-t">还没有记录</text>
		<text class="empty-s">回首页连上插座，连上的那一刻就开始自动记录</text>
	</view>

	<view v-for="it in items" :key="it.name" class="rec" hover-class="rec-hover"
		@tap="open(it)" @longpress="more(it)">
		<view class="rec-top">
			<text class="rec-name">{{ it.name }}</text>
			<text :class="['rec-energy', it.state === 'open' ? 'rec-open' : '']">{{ energy(it.kwh) }}</text>
		</view>
		<view class="rec-mid">
			<text class="rec-time">{{ date(it.start) }} 起 · {{ dur(it) }}</text>
		</view>
		<view class="rec-bot">
			<text class="rec-tag">{{ it.n }} 点</text>
			<text class="rec-tag">峰 {{ num(it.peak).toFixed(0) }} W</text>
			<text class="rec-tag">均 {{ num(it.avg).toFixed(0) }} W</text>
			<text v-if="it.devKwh1 != null" class="rec-tag">表 {{ num(it.devKwh1).toFixed(2) }} 度</text>
		</view>
		<view v-if="flags(it).length" class="rec-flags">
			<text v-for="(f, i) in flags(it)" :key="i" class="flag">{{ f }}</text>
		</view>
	</view>

	<view v-if="items.length" class="tip">点开看曲线 · 长按改名、删除、导出这一条</view>

</view>
</template>

<script>
import * as Recorder from '../../common/recorder.js'
import { dateTime, durText, energyText } from '../../common/fmt.js'

export default {
	data() {
		return {
			items: [],
			usageText: '',
			mode: ''
		}
	},

	onShow() {
		this.reload()
	},

	methods: {
		async reload() {
			try {
				await Recorder.init()
				this.mode = Recorder.mode()
				this.items = await Recorder.list()
				const u = await Recorder.usage()
				this.usageText = this.sizeText(u.bytes)
			} catch (e) {
				uni.showToast({ title: '读取记录失败：' + (e && e.message ? e.message : e), icon: 'none' })
			}
		},

		sizeText(b) {
			if (!b) return '0 KB'
			if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB'
			return (b / 1048576).toFixed(2) + ' MB'
		},

		energy(kwh) {
			return energyText(kwh)
		},

		num(v) {
			const x = Number(v)
			return isFinite(x) ? x : 0
		},

		date(ts) {
			return dateTime(ts)
		},

		dur(it) {
			return durText(((it.end || it.start) - it.start) / 1000)
		},

		/**
		 * 记录体检：不用打开文件就能看出这份记录值不值得信。
		 * 只看索引里的快字段，点进去才有完整明细。
		 */
		flags(it) {
			const out = []
			if (it.legacy) out.push('旧版转换')
			if (it.state === 'open') out.push('未结束')
			if (it.n < 10) out.push('点太少')
			const hours = ((it.end || it.start) - it.start) / 3600000
			if (it.n >= 20 && hours > 0.1) {
				const perMin = it.n / (hours * 60)
				const expect = 60 / (it.interval || 1)
				if (perMin < expect * 0.5) out.push('采样稀疏')
			}
			if (it.devKwh0 != null && it.devKwh1 != null) {
				const delta = it.devKwh1 - it.devKwh0
				if (delta < -0.05) out.push('表读数回退')
				else if (delta > 0.05) {
					const diff = Math.abs(it.kwh - delta) / delta
					if (diff > 0.15) out.push('积分偏差 ' + (diff * 100).toFixed(0) + '%')
				}
			}
			return out
		},

		open(it) {
			uni.navigateTo({ url: '/pages/records/detail?id=' + encodeURIComponent(it.name) })
		},

		more(it) {
			uni.showActionSheet({
				itemList: ['改名', '导出到下载目录', '删除'],
				success: (res) => {
					if (res.tapIndex === 0) this.rename(it)
					else if (res.tapIndex === 1) this.exportOne(it)
					else this.remove(it)
				}
			})
		},

		rename(it) {
			uni.showModal({
				title: '记录改名',
				editable: true,
				content: it.name,
				placeholderText: '例如 电动车充电器',
				confirmText: '改名',
				success: async (res) => {
					if (!res.confirm) return
					const name = String(res.content || '').trim()
					if (!name || name === it.name) return
					try {
						await Recorder.renameRecord(it.name, name)
						uni.showToast({ title: '已改名，数据没动', icon: 'none' })
						this.reload()
					} catch (e) {
						uni.showToast({ title: '改名失败：' + (e && e.message ? e.message : e), icon: 'none' })
					}
				}
			})
		},

		remove(it) {
			uni.showModal({
				title: '删除记录',
				content: '「' + it.name + '」连同文件一起删掉，无法恢复。',
				confirmColor: '#e0593a',
				confirmText: '删除',
				success: async (res) => {
					if (!res.confirm) return
					try {
						await Recorder.removeRecord(it.name)
						this.reload()
					} catch (e) {
						uni.showToast({ title: '删除失败：' + (e && e.message ? e.message : e), icon: 'none' })
					}
				}
			})
		},

		async exportOne(it) {
			try {
				const path = await Recorder.exportOne(it.name)
				uni.showModal({ title: '已导出', content: path || '已复制到下载目录', showCancel: false })
			} catch (e) {
				uni.showModal({
					title: '导出没成功',
					content: String(e && e.message ? e.message : e) + '\n安卓 11 以后分区存储可能不让写下载目录。',
					showCancel: false
				})
			}
		},

		async exportAll() {
			if (!this.items.length) return
			uni.showModal({
				title: '导出全部',
				content: '把 ' + this.items.length + ' 个 CSV 复制到手机「下载/电瞳/」，数据线一插就能拷走。',
				confirmText: '开始',
				success: async (res) => {
					if (!res.confirm) return
					uni.showLoading({ title: '导出中' })
					try {
						const r = await Recorder.exportAll()
						uni.hideLoading()
						let msg = '成功 ' + r.ok + ' / ' + r.total
						if (r.fail.length) msg += '，失败 ' + r.fail.length + '：' + r.fail[0].msg
						if (r.dir) msg += '\n' + r.dir
						uni.showModal({ title: '导出完成', content: msg, showCancel: false })
					} catch (e) {
						uni.hideLoading()
						uni.showModal({ title: '导出失败', content: String(e && e.message ? e.message : e), showCancel: false })
					}
				}
			})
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
.top {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 8rpx 8rpx 20rpx;
}
.top-n {
	color: #6f7f96;
	font-size: 22rpx;
}
.top-a {
	color: #25e0b0;
	font-size: 22rpx;
	padding: 6rpx 4rpx;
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
.empty {
	padding: 140rpx 0;
	text-align: center;
}
.empty-t {
	display: block;
	color: #56657c;
	font-size: 28rpx;
}
.empty-s {
	display: block;
	color: #36435a;
	font-size: 22rpx;
	margin-top: 14rpx;
}
.rec {
	background: #0e141d;
	border-radius: 24rpx;
	padding: 24rpx;
	margin-bottom: 18rpx;
	border: 1rpx solid #161e2a;
}
.rec-hover {
	background: #131b26;
}
.rec-top {
	display: flex;
	align-items: baseline;
	justify-content: space-between;
}
.rec-name {
	color: #e9f2ff;
	font-size: 30rpx;
	font-weight: bold;
	max-width: 440rpx;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
}
.rec-energy {
	color: #25e0b0;
	font-size: 30rpx;
	font-weight: bold;
}
.rec-open {
	color: #c9a24a;
}
.rec-mid {
	margin-top: 10rpx;
}
.rec-time {
	color: #56657c;
	font-size: 22rpx;
}
.rec-bot {
	display: flex;
	flex-wrap: wrap;
	margin-top: 14rpx;
}
.rec-tag {
	color: #4c5a70;
	font-size: 20rpx;
	background: #101725;
	border-radius: 10rpx;
	padding: 6rpx 14rpx;
	margin: 0 12rpx 8rpx 0;
}
.rec-flags {
	display: flex;
	flex-wrap: wrap;
	margin-top: 6rpx;
}
.flag {
	color: #c9a24a;
	background: #1a1710;
	border: 1rpx solid #3d3418;
	font-size: 18rpx;
	border-radius: 8rpx;
	padding: 4rpx 10rpx;
	margin: 0 10rpx 8rpx 0;
}
.tip {
	color: #36435a;
	font-size: 20rpx;
	text-align: center;
	margin-top: 24rpx;
}
</style>