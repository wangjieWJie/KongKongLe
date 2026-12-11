<script>
export default {
	onLaunch() {
		// 应用启动
	},
	onShow() {
		// 回到前台
	},
	onHide() {
		// 退到后台：通知首页把当前数据落一份，防止被系统杀掉丢数据
		uni.$emit('app-hide')
	}
}
</script>

<style>
page {
	background-color: #080b11;
	color: #dbe6f5;
	font-family: -apple-system, "PingFang SC", "Helvetica Neue", Helvetica, sans-serif;
}
</style>