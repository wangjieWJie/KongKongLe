/**
 * 电瞳 WattEye —— 控控乐 YM-1S 蓝牙计量插座协议实现
 *
 * 全部常量与算法均来自实测抓包逆推，已用 417 条样本 + 5 条命令逐字节验证。
 *
 * 协议四层：
 *   1. 整帧 XOR key（key = MAC 六字节之和 & 0xFF）
 *   2. 帧结构  EC ED | len(2,大端) | payload | CRC16(2,大端)
 *      CRC16: 反射, init=0x012F, poly=0x3DF3, 只算 payload
 *   3. payload 每字节 XOR 0x8C
 *   4. 32 字节数据帧末字节 = 前 31 字节累加和 & 0xFF
 */

export const UUID_SERVICE = '49535343-FE7D-4AE5-8FA9-9FAFD205E455'
export const UUID_TX = '49535343-1E4D-4BD9-BA61-23C647249616' // 设备→手机 notify
export const UUID_RX = '49535343-8841-43F4-A8D4-ECBE34729BB3' // 手机→设备 write

const PAYLOAD_XOR = 0x8C
const CRC_INIT = 0x012F
const CRC_POLY = 0x3DF3

/** MAC 字符串 → 帧混淆密钥（六字节累加取低 8 位） */
export function macToKey(mac) {
  if (!mac) return 0x67
  const parts = String(mac).split(':')
  if (parts.length !== 6) return 0x67
  let sum = 0
  for (let i = 0; i < 6; i++) {
    const v = parseInt(parts[i], 16)
    if (isNaN(v)) return 0x67
    sum += v
  }
  return sum & 0xFF
}

/** CRC16 反射算法，只算 payload */
export function crc16(data) {
  let c = CRC_INIT
  for (let i = 0; i < data.length; i++) {
    c ^= data[i]
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? ((c >> 1) ^ CRC_POLY) : (c >> 1)
    }
  }
  return c & 0xFFFF
}

/** payload(线上形态) → 完整线上字节（已 XOR key），可直接写特征值 */
export function buildFrame(payload, key) {
  const len = payload.length
  const body = [0xEC, 0xED, (len >> 8) & 0xFF, len & 0xFF]
  for (let i = 0; i < len; i++) body.push(payload[i])
  const c = crc16(payload)
  body.push((c >> 8) & 0xFF, c & 0xFF)
  const out = new Uint8Array(body.length)
  for (let i = 0; i < body.length; i++) out[i] = body[i] ^ key
  return out
}

/** 读数命令 payload */
export function readPayload() {
  return [0x83, 0x8B, 0x83]
}

/**
 * 清零命令 payload
 * 解 0x8C 后结构: 00 05 [k] [~k] 0F   (k ⊕ ~k = 0xFF)
 * @param {'money'|'time'|'energy'|'all'} kind
 */
export function clearPayload(kind) {
  const K = { money: 0x04, time: 0x05, energy: 0x06, all: 0x07 }
  const k = K[kind]
  if (k === undefined) throw new Error('未知清零类型: ' + kind)
  return [0x8C, 0x89, 0x8C ^ k, 0x8C ^ (k ^ 0xFF), 0x83]
}

/**
 * 从字节流中切出完整帧
 * @returns {{frames: Array<{payload:number[], len:number}>, rest: Uint8Array}}
 */
export function parseStream(buf, key) {
	const frames = []
	const n = buf.length
	let i = 0
	while (i + 4 <= n) {
		if ((buf[i] ^ key) === 0xEC && (buf[i + 1] ^ key) === 0xED) {
			const len = ((buf[i + 2] ^ key) << 8) | (buf[i + 3] ^ key)
			if (len > 0 && len < 200) {
				// 关键：帧还没收完整时必须原样保留帧头，等下一包补齐。
				// 若继续往后扫，帧头会被丢掉，后面的分包永远凑不成一帧。
				if (i + len + 6 > n) break
				const raw = []
				for (let k = 0; k < len + 6; k++) raw.push(buf[i + k] ^ key)
				const payloadRaw = raw.slice(4, 4 + len)
				const crcGot = (raw[4 + len] << 8) | raw[5 + len]
				if (crcGot === crc16(payloadRaw)) {
					frames.push({ payload: payloadRaw.map(b => b ^ PAYLOAD_XOR), len })
					i += len + 6
					continue
				}
			}
		}
		i++
	}
	return { frames, rest: buf.slice(i) }
}

function u16(p, o) {
  return (p[o] << 8) | p[o + 1]
}

/** 解码 32 字节数据帧 */
export function decodeData(p) {
  if (!p || p.length !== 32) return null
  let sum = 0
  for (let i = 0; i < 31; i++) sum += p[i]
  const chkOk = (sum & 0xFF) === p[31]
  const power = u16(p, 11) / 10
  const volt = u16(p, 13) / 10
  const amp = u16(p, 15) / 1000
  // 电量是 16 位：b5 高位、b6 低位。只取 b6 会在 655.35 kWh 处回卷（实测已见 b5 进位）
  const devKwh = u16(p, 5) / 100
  // 时长是 16 位分钟：b9 高位、b10 低位
  const devMin = u16(p, 9)
  return {
    chkOk,
    power,
    volt,
    amp,
    pfDev: p[17] / 100,   // 设备上报功率因数，b17/100，实测 0.95
    pfCalc: volt > 10 && amp > 0.001 ? power / (volt * amp) : 0, // 按 P/(U·I) 现算，只作互检
    pfLocal: volt > 10 && amp > 0.001 ? power / (volt * amp) : 0, // 兼容旧引用
    alarmW: u16(p, 18),
    price: u16(p, 22) / 100,
    devKwh,
    devMin,
    devMoney: p[27] * 0.01, // 8 位、2.55 元回卷、派生量，仅参考
    b0: p[0], b1: p[1], b17: p[17], b30: p[30], b31: p[31],
    raw: p
  }
}

/** 解码 16 字节清零应答 */
export function decodeAck(p) {
  if (!p || p.length !== 16) return null
  let sum = 0
  for (let i = 0; i < 15; i++) sum += p[i]
  return {
    chkOk: (sum & 0xFF) === p[15],
    minutes: p[9],
    money: p[13] * 0.01,
    raw: p
  }
}