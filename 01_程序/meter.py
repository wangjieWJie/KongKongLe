# -*- coding: utf-8 -*-
"""
控控乐蓝牙计量插座 —— PC 端实时读取 / 字段解析 / CSV 记录

协议(已由 HCI 抓包 + CRC 校验证实):
    MAC        = 26:04:18:00:F3:32
    XOR key    = sum(MAC) & 0xFF = 0x67            (整帧)
    帧         = EC ED | len(2,大端) | payload | crc(2,大端)
    CRC-16     = 反射算法, init=0x012F, poly=0x3DF3, 只算 payload
    业务层     = payload 每字节再 XOR 0x8C          (第二层混淆)
    读取命令   = 83 8B 83

已确认字段(解 0x8C 之后, 大端 16 位):
    payload[11:13] / 10    -> 有功功率 W      (22:04 实测 400.1W, 22:05 实测 526.8W)
    payload[13:15] / 10    -> 电压 V
    payload[15:17] / 1000  -> 电流 A          (反算 PF 稳定在 0.97)
    payload[18:20]         -> 告警功率 W
    payload[20:22]         -> 功率因数 ×100    (设备恒填 0)
    payload[22:24] / 100   -> 电费单价 元/度

待定字段(本次实验目标):
    payload[12]      -> 疑似电流
    payload[16:18]   -> 疑似视在功率 VA
    payload[30:32]   -> 未知

用法:
    python meter.py                    # 默认 3 秒一轮, 无限采集, 存 CSV
    python meter.py --interval 2 --duration 300
    python meter.py --once             # 只读一轮, 打全量 dump
"""
import argparse
import asyncio
import csv
import os
import struct
import sys
import time

from bleak import BleakClient

MAC = "26:04:18:00:F3:32"
UUID_TX = "49535343-1e4d-4bd9-ba61-23c647249616"   # 设备 -> 主机 (notify)
UUID_RX = "49535343-8841-43f4-a8d4-ecbe34729bb3"   # 主机 -> 设备 (write)

MAC_BYTES = [0x26, 0x04, 0x18, 0x00, 0xF3, 0x32]
XOR_KEY = sum(MAC_BYTES) & 0xFF
PAYLOAD_XOR = 0x8C
CRC_INIT = (MAC_BYTES[5] + MAC_BYTES[4] + 10) & 0xFFFF
CRC_POLY = (((MAC_BYTES[5] + 11) << 8) | MAC_BYTES[4]) & 0xFFFF

CMD = bytes.fromhex('838b83')

# 数据默认落到项目根的 02_实测数据, 没有就落在脚本旁边
_HERE = os.path.dirname(os.path.abspath(__file__))
_DATA_DIR = os.path.join(os.path.dirname(_HERE), '02_实测数据')


def data_dir():
    return _DATA_DIR if os.path.isdir(_DATA_DIR) else _HERE


# ---------------------------------------------------------------- 协议层
def crc16(data):
    c = CRC_INIT
    for b in data:
        c ^= b
        for _ in range(8):
            c = (c >> 1) ^ CRC_POLY if c & 1 else c >> 1
    return c & 0xFFFF


def bx(d):
    return bytes(b ^ XOR_KEY for b in d)


def build(payload):
    body = bytearray([0xEC, 0xED, 0x00, 0x00]) + bytearray(payload)
    c = crc16(payload)
    body += bytes([c >> 8, c & 0xFF])
    ln = len(body) - 6
    body[2] = ln >> 8
    body[3] = ln & 0xFF
    return bx(bytes(body))


def parse_frames(stream):
    """从已解 0x67 的字节流里切出完整帧"""
    frames, i = [], 0
    while i + 6 <= len(stream):
        if stream[i:i + 2] not in (b'\xec\xed', b'\xce\xde', b'\x93\x92'):
            i += 1
            continue
        ln = struct.unpack('>H', stream[i + 2:i + 4])[0]
        total = ln + 6
        if i + total > len(stream):
            break
        frm = stream[i:i + total]
        payload, crc = frm[4:-2], struct.unpack('>H', frm[-2:])[0]
        frames.append((payload, crc, crc16(payload) == crc))
        i += total
    return frames


def unmask(payload):
    """第二层: payload 每字节 XOR 0x8C"""
    return bytes(b ^ PAYLOAD_XOR for b in payload)


def chk_ok(p):
    """32 字节数据帧: 末字节 b31 = 前 31 字节累加和 & 0xFF (417/417 实测样本验证)"""
    return len(p) == 32 and (sum(p[:31]) & 0xFF) == p[31]


# ---------------------------------------------------------------- 清零命令
# 解 0x8C 后结构: 00 05 [k] [~k] 0F   (k ^ ~k = 0xFF, 末字节恒 0x0F)
# k = 0x04 金额  0x05 时间  0x06 电量  0x07 全部
# 以下为线上形态 payload, 直接喂给 build() 即可
CLEAR = {
    'money':  bytes([0x8C, 0x89, 0x88, 0x77, 0x83]),   # k=04 金额清零
    'time':   bytes([0x8C, 0x89, 0x89, 0x76, 0x83]),   # k=05 时间清零
    'energy': bytes([0x8C, 0x89, 0x8A, 0x75, 0x83]),   # k=06 电量清零
    'all':    bytes([0x8C, 0x89, 0x8B, 0x74, 0x83]),   # k=07 全部清零
}

CLEAR_NAME = {'money': '金额清零', 'time': '时间清零',
              'energy': '电量清零', 'all': '全部清零'}


def decode_ack(payload):
    """解码清零应答(16 字节)
    结构: [0]=07 [1]=0D(=0x0D 后续字节数) [9]=累计时长(分) [13]=累计金额(×0.01元)
          [14]=05 常量  [15]=前 15 字节累加和 & 0xFF
    """
    if len(payload) != 16:
        return None
    return {'raw': hexb(payload), 'minutes': payload[9], 'money_cents': payload[13],
            'tail': payload[14], 'chk': payload[15],
            'chk_ok': (sum(payload[:15]) & 0xFF) == payload[15]}


# ---------------------------------------------------------------- 字段层
def u16(p, off):
    if off + 1 >= len(p):
        return None
    return (p[off] << 8) | p[off + 1]


def known_fields(p):
    """字段换算 —— 以《控控乐-逆向笔记》2026-12-11 修订版为准

    电量/时长都是 16 位大端, 只取低位字节会在跨 256 个计数单位时整体少算;
    功率因数在 b17(÷100), b20:b21 恒为 0 已排除。
    """
    v = u16(p, 13)
    w = u16(p, 11)
    a = u16(p, 15)
    e = u16(p, 5)
    mins = u16(p, 9)
    price = (u16(p, 22) or 0) / 100.0
    energy = (e / 100.0) if e is not None else None
    return {
        'power': (w / 10.0) if w is not None else None,     # b11:b12 ÷10 W
        'volt': (v / 10.0) if v is not None else None,      # b13:b14 ÷10 V
        'amp': (a / 1000.0) if a is not None else None,     # b15:b16 ÷1000 A
        'alarm_w': u16(p, 18),                              # b18:b19 W
        'pf': (p[17] / 100.0) if len(p) > 17 else None,     # b17 ÷100
        'price': price,                                     # b22:b23 ÷100 元/度
        'energy_kwh': energy,                               # b5:b6 ×0.01 kWh
        'minutes': mins,                                    # b9:b10 分钟
        'money': round(energy * price, 2) if energy is not None else None,  # 派生
        'money_raw': (p[27] * 0.01) if len(p) > 27 else None,               # 仅参考
        'co2_kg': (energy * 0.785) if energy is not None else None,          # 计算值
    }


def hexb(bs):
    return ' '.join('%02X' % b for b in bs)


# ---------------------------------------------------------------- 采集
async def sample_once(cli, stream, timeout=2.5):
    """发一次读取命令, 等到一帧完整响应, 返回解混淆后的 payload"""
    cmd = build(CMD)
    stream.clear()
    await cli.write_gatt_char(UUID_RX, cmd, response=False)
    t0 = time.time()
    while time.time() - t0 < timeout:
        await asyncio.sleep(0.05)
        frames = parse_frames(bx(bytes(stream)))
        good = [unmask(p) for p, _, ok in frames if ok]
        verified = [p for p in good if chk_ok(p)]
        if verified:
            return verified[0]
        if good:
            return good[0]
    return None


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--interval', type=float, default=3.0, help='采样间隔 秒')
    ap.add_argument('--duration', type=float, default=0, help='总时长 秒, 0=无限')
    ap.add_argument('--once', action='store_true', help='只采一轮并全量 dump')
    ap.add_argument('--csv', default='', help='CSV 输出路径, 默认自动生成')
    ap.add_argument('--clear', default='', help='发清零命令: money/time/energy/all, 可逗号组合')
    args = ap.parse_args()

    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

    stream = bytearray()

    def on_notify(_c, data):
        stream.extend(data)

    async with BleakClient(MAC, timeout=20.0) as cli:
        print('[+] 已连接 %s   MTU=%s' % (MAC, getattr(cli, 'mtu_size', '?')))
        await cli.start_notify(UUID_TX, on_notify)
        print('[+] 命令帧(线上加密形态): %s' % build(CMD).hex(' '))

        # ---- 单次全量 dump
        if args.once:
            p = await sample_once(cli, stream)
            if p is None:
                print('[-] 没有收到合法帧')
            else:
                print('\n解混淆后 payload (%d 字节):' % len(p))
                print('  ' + hexb(p))
                print('\n按字节:')
                for i, b in enumerate(p):
                    print('  [%2d] 0x%02X  %d' % (i, b, b))
                print('\n按 16 位大端窗口:')
                for off in range(0, len(p) - 1):
                    print('  [%2d:%2d] 0x%04X  %d' % (off, off + 2, u16(p, off), u16(p, off)))
                f = known_fields(p)
                print('\n已知字段:')
                print('  有功功率 %.1f W' % f['power'])
                print('  电流     %.3f A' % f['amp'])
                print('  电压     %.1f V' % f['volt'])
                print('  功率因数 %.2f   (设备恒为 0)' % f['pf'])
                print('  告警功率 %.0f W' % f['alarm_w'])
                print('  电费单价 %.2f 元/度' % f['price'])
                print('  累计电量 %.2f kWh' % f['energy_kwh'])
                print('  累计时长 %d 分 (设备计时, 比真实约慢 25%%)' % f['minutes'])
                print('  累计金额 %.2f 元' % f['money'])
                print('  帧校验 b31 %s' % ('✓ 通过' if chk_ok(p) else '✗ 不符'))
            await cli.stop_notify(UUID_TX)
            return

        # ---- 清零
        if args.clear:
            kinds = [k.strip() for k in args.clear.split(',') if k.strip()]
            for k in kinds:
                if k not in CLEAR:
                    print('[-] 未知清零类型: %s (可选 money/time/energy/all)' % k)
                    continue
                cmd = build(CLEAR[k])
                stream.clear()
                await cli.write_gatt_char(UUID_RX, cmd, response=False)
                print('[>] %s  线上: %s' % (CLEAR_NAME[k], cmd.hex(' ')))
                t0 = time.time()
                got = None
                while time.time() - t0 < 2.0 and got is None:
                    await asyncio.sleep(0.05)
                    for frm in parse_frames(bx(bytes(stream))):
                        pl, crc, ok = frm
                        if ok:
                            got = unmask(pl)
                            break
                if got is None:
                    print('    [-] 无应答')
                else:
                    a = decode_ack(got)
                    if a:
                        print('    [<] %s   时长=%d分 金额=%d.%02d元 校验%s' % (
                            a['raw'], a['minutes'], a['money_cents'] // 100,
                            a['money_cents'] % 100, '✓' if a['chk_ok'] else '✗'))
                    else:
                        print('    [<] %s (%d 字节)' % (hexb(got), len(got)))
                time.sleep(0.5)
            await cli.stop_notify(UUID_TX)
            return

        # ---- 连续采集
        path = args.csv or ('log_%s.csv' % time.strftime('%Y%m%d_%H%M%S'))
        if not os.path.isabs(path):
            path = os.path.join(data_dir(), path)
        fh = open(path, 'w', newline='', encoding='utf-8-sig')
        w = csv.writer(fh)
        w.writerow(['time', 'ok'] + ['b%d' % i for i in range(32)])
        print('[+] CSV -> %s' % path)
        print('[+] 开始采集, 间隔 %.1fs, Ctrl+C 结束\n' % args.interval)

        prev = None
        n_ok = n_bad = 0
        t_start = time.time()
        idx = 0
        try:
            while True:
                if args.duration and (time.time() - t_start) >= args.duration:
                    break
                idx += 1
                p = await sample_once(cli, stream)
                ts = time.strftime('%H:%M:%S')
                if p is None:
                    n_bad += 1
                    w.writerow([ts, 0] + [''] * 32)
                    print('[%s] #%03d  × 无响应' % (ts, idx))
                else:
                    n_ok += 1
                    w.writerow([ts, 1] + list(p))
                    f = known_fields(p)
                    line = '[%s] #%03d  %8.1f W  %6.3f A  %6.1f V  pf=%.2f' % (
                        ts, idx, f['power'] or 0, f['amp'] or 0, f['volt'] or 0, f['pf'] or 0)
                    print(line)
                    if prev is not None and len(prev) == len(p):
                        diff = ['b%d:%02X->%02X' % (i, prev[i], p[i])
                                for i in range(len(p)) if prev[i] != p[i]]
                        if diff:
                            print('        Δ ' + '  '.join(diff))
                    prev = p
                fh.flush()
                await asyncio.sleep(args.interval)
        except KeyboardInterrupt:
            print('\n[!] 手动中断')
        finally:
            fh.close()
            print('\n[+] 结束: 成功 %d 次, 失败 %d 次' % (n_ok, n_bad))
            print('[+] CSV: %s' % path)
            try:
                await cli.stop_notify(UUID_TX)
            except Exception:
                pass


if __name__ == '__main__':
    asyncio.run(main())