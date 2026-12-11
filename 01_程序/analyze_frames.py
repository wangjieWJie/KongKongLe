# -*- coding: utf-8 -*-
"""
从 btsnoop 日志中还原控控乐插座的应用层帧。

已知:
    MAC   = 26:04:18:00:F3:32
    XOR   = 0x67
    TX 通知 ATT handle = 0x0010
    RX 写入 ATT handle = 0x0013
    帧 = [head_hi, head_lo, len_hi, len_lo, payload(len), crc_hi, crc_lo]
         整帧 XOR 0x67 ; 总长 = len + 6
"""
import struct, sys
from datetime import datetime, timedelta

EP = 62168256000000000
XOR_KEY = 0x67
HEADS = {b'\xec\xed': '普通', b'\xce\xde': '加密', b'\x93\x92': '无key'}
LOG = r"D:\Github\杂七杂八\控控乐\_hci\btsnoop_hci.log"


def bx(d):
    return bytes(b ^ XOR_KEY for b in d)


def tm(ts):
    return (datetime(1970, 1, 1) + timedelta(microseconds=ts - EP)
            + timedelta(hours=8)).strftime('%H:%M:%S.%f')[:-3]


def load(p):
    b = open(p, 'rb').read()
    pos, recs = 16, []
    while pos + 24 <= len(b):
        o, i, f, d, ts = struct.unpack('>IIIIQ', b[pos:pos + 24])
        pos += 24
        recs.append((ts, f & 1, b[pos:pos + i]))
        pos += i
    return recs


def att_events(recs):
    """产出 (时间, 方向, att_handle, 值)；方向 1=写入设备, 0=设备通知"""
    for ts, out, d in recs:
        if not d or d[0] != 0x02 or len(d) < 5:
            continue
        hf = struct.unpack('<H', d[1:3])[0]
        dl = struct.unpack('<H', d[3:5])[0]
        pl = d[5:5 + dl]
        if len(pl) < 4:
            continue
        l2len, cid = struct.unpack('<HH', pl[0:4])
        if cid != 0x0004:
            continue
        pdu = pl[4:4 + l2len]
        if len(pdu) < 3:
            continue
        op = pdu[0]
        h = struct.unpack('<H', pdu[1:3])[0]
        if op in (0x52, 0x12):
            yield ts, 1, h, pdu[3:]
        elif op in (0x1B, 0x1D):
            yield ts, 0, h, pdu[3:]


def split_frames(stream, label):
    """把连续字节流切成完整帧"""
    out, i = [], 0
    while i + 6 <= len(stream):
        head = stream[i:i + 2]
        if head not in HEADS:
            i += 1
            continue
        ln = struct.unpack('>H', stream[i + 2:i + 4])[0]
        total = ln + 6
        if i + total > len(stream):
            break
        frm = stream[i:i + total]
        crc = struct.unpack('>H', frm[-2:])[0]
        out.append((len(out), head, ln, frm[4:4 + ln], crc))
        i += total
    return out


def main():
    recs = load(LOG)
    tx_stream = bytearray()   # 设备 -> 手机
    writes = []
    for ts, out, h, val in att_events(recs):
        if h == 0x0010 and out == 0:
            tx_stream += val
        elif h == 0x0013:
            writes.append((ts, val))

    print('=== 手机写入设备的原始值 (%d 次) ===' % len(writes))
    for ts, v in writes:
        print('  %s  len=%2d  raw: %s' % (tm(ts), len(v), v.hex(' ')))
        for idx, head, ln, payload, crc in split_frames(bx(v), 'w'):
            print('              解出: head=%s len=%d payload=%s crc=%04x'
                  % (head.hex(), ln, payload.hex(' '), crc))

    print('\n=== 设备通知流 %d 字节，开始切帧 ===' % len(tx_stream))
    frames = split_frames(bx(bytes(tx_stream)), 'rx')
    print('共切出 %d 帧\n' % len(frames))
    for idx, head, ln, payload, crc in frames:
        print('#%02d  head=%-5s len=%2d crc=%04x' % (idx, HEADS.get(head, '?'), ln, crc))
        print('      payload: %s' % payload.hex(' '))


if __name__ == '__main__':
    main()