/**
 * 电瞳 WattEye —— BLE 封装（uni-app App 端）
 *
 * 设备无需配对，直连即可。
 */

import { UUID_SERVICE, UUID_TX, UUID_RX } from './protocol.js'

let _deviceId = ''
let _serviceId = ''
let _txId = ''
let _rxId = ''
let _mtu = 23
let _notifyCb = null
let _foundCb = null
let _listening = false

/** 把 uni 返回的 ArrayBuffer 转成普通数组 */
export function abToArr(ab) {
	const u8 = new Uint8Array(ab)
	const out = new Array(u8.length)
	for (let i = 0; i < u8.length; i++) out[i] = u8[i]
	return out
}

/** 普通数组转 ArrayBuffer（写特征值用） */
export function arrToAB(arr) {
	const ab = new ArrayBuffer(arr.length)
	const dv = new DataView(ab)
	for (let i = 0; i < arr.length; i++) dv.setUint8(i, arr[i])
	return ab
}

function eqUuid(a, b) {
	return String(a || '').toUpperCase() === String(b || '').toUpperCase()
}

export function lastInfo() {
	return { deviceId: _deviceId, serviceId: _serviceId, txId: _txId, rxId: _rxId, mtu: _mtu }
}

/** 打开蓝牙适配器 */
export function initAdapter() {
	return new Promise((resolve, reject) => {
		uni.openBluetoothAdapter({
			success: () => resolve(true),
			fail: (e) => {
				const msg = (e && e.errMsg) || ''
				if (msg.indexOf('already') >= 0) return resolve(true)
				reject(new Error('蓝牙不可用：' + msg))
			}
		})
	})
}

/** 开始扫描，只回传名称形如 YUNM 开头的设备 */
export function startScan(onFound) {
	_foundCb = onFound
	if (!_listening) {
		_listening = true
		uni.onBluetoothDeviceFound((res) => {
			const list = (res && res.devices) || []
			list.forEach((d) => {
				const nm = (d.name || d.localName || '').toUpperCase()
				if (nm.indexOf('YUNM') === 0 && _foundCb) _foundCb(d)
			})
		})
	}
	return new Promise((resolve, reject) => {
		uni.startBluetoothDevicesDiscovery({
			allowDuplicatesKey: false,
			interval: 0,
			success: () => resolve(true),
			fail: (e) => reject(new Error('扫描失败：' + ((e && e.errMsg) || '')))
		})
	})
}

export function stopScan() {
	return new Promise((resolve) => {
		_foundCb = null
		uni.stopBluetoothDevicesDiscovery({
			complete: () => resolve(true)
		})
	})
}

/**
 * 连接并订阅通知
 * @param {string} deviceId 设备 MAC
 * @param {(bytes:number[])=>void} onBytes 收到通知字节时回调
 */
export async function connect(deviceId, onBytes) {
	await stopScan()
	await new Promise((r) => uni.closeBLEConnection({ deviceId, complete: () => r(true) }))

	await new Promise((resolve, reject) => {
		uni.createBLEConnection({
			deviceId,
			timeout: 12000,
			success: () => resolve(true),
			fail: (e) => reject(new Error('连接失败：' + ((e && e.errMsg) || '')))
		})
	})

	// 尝试加大 MTU。失败也无所谓：默认 23 时 38 字节的帧分两包到达，解析器已支持分包。
	await new Promise((r) => {
		uni.setBLEMTU({
			deviceId,
			mtu: 185,
			success: (res) => {
				_mtu = (res && res.mtu) || 185
				r(true)
			},
			fail: () => {
				_mtu = 23
				r(true)
			}
		})
	})

	const svcs = await new Promise((resolve, reject) => {
		uni.getBLEDeviceServices({
			deviceId,
			success: (res) => resolve((res && res.services) || []),
			fail: () => reject(new Error('读取服务失败'))
		})
	})

	let serviceId = ''
	for (let i = 0; i < svcs.length; i++) {
		if (eqUuid(svcs[i].uuid, UUID_SERVICE)) { serviceId = svcs[i].uuid; break }
	}
	if (!serviceId) {
		for (let i = 0; i < svcs.length; i++) {
			if (String(svcs[i].uuid).toUpperCase().indexOf('49535343') === 0) { serviceId = svcs[i].uuid; break }
		}
	}
	if (!serviceId) throw new Error('未找到透传服务，设备可能不是控控乐插座')

	const chars = await new Promise((resolve, reject) => {
		uni.getBLEDeviceCharacteristics({
			deviceId,
			serviceId,
			success: (res) => resolve((res && res.characteristics) || []),
			fail: () => reject(new Error('读取特征值失败'))
		})
	})

	let txId = ''
	let rxId = ''
	for (let i = 0; i < chars.length; i++) {
		const c = chars[i]
		if (eqUuid(c.uuid, UUID_TX)) txId = c.uuid
		if (eqUuid(c.uuid, UUID_RX)) rxId = c.uuid
	}
	if (!txId || !rxId) {
		for (let i = 0; i < chars.length; i++) {
			const c = chars[i]
			const u = String(c.uuid).toUpperCase()
			if (!txId && u.indexOf('1E4D') > 0) txId = c.uuid
			if (!rxId && u.indexOf('8841') > 0) rxId = c.uuid
		}
	}
	if (!txId || !rxId) throw new Error('未找到收发特征值')

	await new Promise((resolve, reject) => {
		uni.notifyBLECharacteristicValueChange({
			deviceId,
			serviceId,
			characteristicId: txId,
			state: true,
			success: () => resolve(true),
			fail: (e) => reject(new Error('订阅通知失败：' + ((e && e.errMsg) || '')))
		})
	})

	_notifyCb = onBytes
	try {
		if (uni.offBLECharacteristicValueChange) uni.offBLECharacteristicValueChange()
	} catch (e) {}
	uni.onBLECharacteristicValueChange((res) => {
		if (_notifyCb && res && res.value) _notifyCb(abToArr(res.value))
	})

	_deviceId = deviceId
	_serviceId = serviceId
	_txId = txId
	_rxId = rxId
	return { serviceId, txId, rxId, chars }
}

/** 写命令（无响应写）。用的是连接时实际发现到的 UUID，避免格式差异导致写空 */
export function write(bytes) {
	return new Promise((resolve, reject) => {
		if (!_deviceId) return reject(new Error('未连接'))
		uni.writeBLECharacteristicValue({
			deviceId: _deviceId,
			serviceId: _serviceId,
			characteristicId: _rxId,
			value: arrToAB(bytes),
			success: () => resolve(true),
			fail: (e) => reject(new Error('写入失败：' + ((e && e.errMsg) || '')))
		})
	})
}

export function disconnect() {
	const id = _deviceId
	_deviceId = ''
	_notifyCb = null
	return new Promise((resolve) => {
		if (!id) return resolve(true)
		uni.closeBLEConnection({ deviceId: id, complete: () => resolve(true) })
	})
}

export function closeAdapter() {
	return new Promise((resolve) => {
		uni.closeBluetoothAdapter({ complete: () => resolve(true) })
	})
}