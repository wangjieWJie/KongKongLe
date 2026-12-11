<template>
<view class="page">

	<view class="card">
		<text class="card-title">关于电瞳</text>
		<view class="hint">
			电瞳是一个独立于官方小程序的蓝牙计量插座客户端。官方小程序只能手动点刷新，这里可以按自定义间隔连续采样、画实时曲线、并把「设备累计电量」和「曲线积分电量」放在一起对照。
		</view>
		<view class="hint">
			协议全部由抓包逆推得到，未修改设备任何固件。读取是纯被动查询，清零命令带确认弹窗。
		</view>
	</view>

	<view class="card">
		<text class="card-title">协议速查</text>
		<view class="kv"><text class="k">帧结构</text><text class="v">EC ED | len(2) | payload | CRC16(2)</text></view>
		<view class="kv"><text class="k">整帧混淆</text><text class="v">XOR key，key = MAC 六字节和 &amp; 0xFF</text></view>
		<view class="kv"><text class="k">CRC16</text><text class="v">反射，init 0x012F，poly 0x3DF3</text></view>
		<view class="kv"><text class="k">payload 混淆</text><text class="v">每字节 XOR 0x8C</text></view>
		<view class="kv"><text class="k">数据帧校验</text><text class="v">b31 = 前 31 字节累加和</text></view>
		<view class="kv"><text class="k">读数命令</text><text class="v">payload 83 8B 83</text></view>
		<view class="kv"><text class="k">清零命令</text><text class="v">00 05 [k] [~k] 0F</text></view>
		<view class="hint">
			功能码 k：04 金额 / 05 时间 / 06 电量 / 07 全部。k 与它的反码之和恒为 0xFF，是设备自带的冗余校验。
		</view>
	</view>

	<view class="card">
		<text class="card-title">字段映射</text>
		<view class="kv"><text class="k">b5:b6</text><text class="v">累计电量 ÷ 100 → kWh（16 位，最大 655.35）</text></view>
		<view class="kv"><text class="k">b9:b10</text><text class="v">累计时长 → 分钟（16 位，最大 65535）</text></view>
		<view class="kv"><text class="k">b11:b12</text><text class="v">有功功率 ÷ 10 → W</text></view>
		<view class="kv"><text class="k">b13:b14</text><text class="v">电压 ÷ 10 → V</text></view>
		<view class="kv"><text class="k">b15:b16</text><text class="v">电流 ÷ 1000 → A</text></view>
		<view class="kv"><text class="k">b17</text><text class="v">功率因数 ÷ 100（实测 0.95）</text></view>
		<view class="kv"><text class="k">b18:b19</text><text class="v">告警功率 → W</text></view>
		<view class="kv"><text class="k">b20:b21</text><text class="v">恒为 0，已排除功率因数</text></view>
		<view class="kv"><text class="k">b22:b23</text><text class="v">电费单价 ÷ 100 → 元/度</text></view>
		<view class="kv"><text class="k">b27</text><text class="v">累计金额 ÷ 100 元（8 位，2.55 元回卷，派生量）</text></view>
		<view class="kv"><text class="k">b31</text><text class="v">校验和</text></view>
		<view class="hint">
			多字节字段均为大端。功率因数取设备上报的 b17，同时按 P÷(U×I) 现算一份做互检，两个值都进 CSV，谁也不算覆盖谁。
		</view>
	</view>

	<view class="card">
		<text class="card-title">已知的坑</text>
		<view class="bullet">设备计时是准的：实测 260 分对 261.9 分。「计时慢 25%」是早期只读 b10 得出的伪结论，已废弃。</view>
		<view class="bullet">电量是 16 位的，b5 进位、b6 回卷。只取 b6 会在 655.35 kWh 后归零，也会在刚进位时读成 0.76 这种鬼数。</view>
		<view class="bullet">累计金额只有 b27 一个字节，2.55 元就回卷，而且和「电量×单价」未必对得上，所以只当参考值展示。</view>
		<view class="bullet">插座同一时刻只允许一个中心连接。手机连着时，电脑端的采集脚本会连不上，反之亦然。</view>
		<view class="bullet">碳排放不是设备存的，是小程序用电量乘 0.785 算出来的，本 App 同样按此估算。</view>
		<view class="bullet">清零命令带确认弹窗，且已验证幂等，重复发送不会出错。</view>
	</view>

	<view class="card">
		<text class="card-title">记录文件</text>
		<view class="bullet">连上设备就自动开始记录，一条会话一个 CSV，存在应用私有目录 records/ 下。</view>
		<view class="bullet">改名只改文件名，数据不搬家，所以同一个会话永远只有一个文件。</view>
		<view class="bullet">每 5 个点或 10 秒落盘一次，中途断开、息屏、被杀，重连后接着往同一份里写。</view>
		<view class="bullet">文件头 #EVEYE1 记设备 MAC 与开始时间；#EVENT 记断开、重连、清零；#STATE closed 表示这份已收尾。</view>
		<view class="bullet">导出走「下载/电瞳/」，数据线插电脑就能拷；安卓 11 以后分区存储可能拦，失败会明确报错。</view>
	</view>

	<view class="card">
		<text class="card-title">使用提示</text>
		<view class="bullet">首次使用请在手机系统里打开蓝牙，App 会申请扫描与连接权限。</view>
		<view class="bullet">搜索时只显示广播名以 YUNM 开头的设备，避免被一堆耳机手环淹没。</view>
		<view class="bullet">观察长时间曲线时建议打开「常亮」，否则息屏后系统可能限制蓝牙回调。</view>
		<view class="bullet">「诊断模式」会在 CSV 里多存一列原始帧，平时关着，排查问题时再开。</view>
	</view>

	<view class="ver">电瞳 WattEye 1.3.1 · 协议逆向 by 控控乐项目</view>

</view>
</template>

<script>
export default {
	data() {
		return {}
	}
}
</script>

<style>
.page {
	min-height: 100vh;
	background: #080b11;
	padding: 24rpx 24rpx 60rpx;
	box-sizing: border-box;
}
.card {
	background: #0e141d;
	border-radius: 24rpx;
	padding: 24rpx;
	margin-bottom: 20rpx;
	border: 1rpx solid #161e2a;
}
.card-title {
	color: #dbe6f5;
	font-size: 28rpx;
	font-weight: bold;
	display: block;
	margin-bottom: 16rpx;
}
.kv {
	display: flex;
	padding: 10rpx 0;
	border-bottom: 1rpx solid #121924;
}
.k {
	width: 200rpx;
	color: #56657c;
	font-size: 22rpx;
	flex-shrink: 0;
}
.v {
	color: #cfe0f5;
	font-size: 22rpx;
	flex: 1;
}
.hint {
	color: #4c5a70;
	font-size: 21rpx;
	line-height: 1.65;
	margin-top: 14rpx;
}
.bullet {
	color: #6f7f96;
	font-size: 22rpx;
	line-height: 1.65;
	margin-top: 10rpx;
	padding-left: 22rpx;
	position: relative;
}
.bullet::before {
	content: '·';
	position: absolute;
	left: 6rpx;
	color: #25e0b0;
}
.ver {
	text-align: center;
	color: #2f3a4a;
	font-size: 20rpx;
	padding: 24rpx 0;
}
</style>