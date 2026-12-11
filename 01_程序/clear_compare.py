# -*- coding: utf-8 -*-
"""从 bugreport 内层 zip 抽出 BLE 交互，把所有写命令去重并按时间线对照应答帧。
用法: python clear_compare.py <内层zip> <HH:MM:SS> <HH:MM:SS>
"""
import sys, struct, zipfile
from datetime import datetime, timedelta

XOR_KEY = 0x67
HEADS = (b'\xec\xed', b'\xce\xde', b'\x93\x92')
EPOCH_0AD = 62168256000000000
PAYLOAD_XOR = 0x8C
H_WRITE = 0x0013
H_NOTIFY = 0x0010


def bx(d):
    return bytes(b ^ XOR_KEY for b in d)


def unmask(p):
    return bytes(b ^ PAYLOAD_XOR for b in p)


def u16(p, o):
    return (p[o] << 8) | p[o + 1]


def load(path):
    z = zipfile.ZipFile(path)
    names = [n for n in z.namelist()
             if n.endswith('btsnoop_hci.log') or n.endswith('btsnoop_hci.log.last')]
    recs, seen = [], set()
    for n in names:
        buf = z.read(n)
        if buf[:8] != b'btsnoop\x00':
            continue
        pos = 16
        while pos + 24 <= len(buf):
            orig, inc, flags, drops, ts = struct.unpack('>IIIIQ', buf[pos:pos + 24])
            pos += 24
            data = buf[pos:pos + inc]
            pos += inc
            if len(data) < inc:
                break
            k = (ts, data)
            if k in seen:
                continue
            seen.add(k)
            try:
                t = datetime(1970, 1, 1) + timedelta(microseconds=ts - EPOCH_0AD) + timedelta(hours=8)
            except Exception:
                continue
            if data:
                recs.append((t, data[0], data[1:]))
    recs.sort(key=lambda r: r[0])
    if recs:
        print('[*] %d 条 HCI 记录 (%d 个 btsnoop), 时间 %s ~ %s'
              % (len(recs), len(names), recs[0][0].strftime('%H:%M:%S'), recs[-1][0].strftime('%H:%M:%S')))
    return recs


def att_events(recs):
    bufs, out = {}, []
    for t, h4, body in recs:
        if h4 != 0x02 or len(body) < 4:
            continue
        hf = struct.unpack('<H', body[0:2])[0]
        conn = hf & 0x0FFF
        pb = (hf >> 12) & 0x3
        dlen = struct.unpack('<H', body[2:4])[0]
        frag = body[4:4 + dlen]
        if not frag:
            continue
        if pb == 0b10:
            bufs[conn] = bytearray(frag)
        elif pb == 0b01:
            if conn not in bufs:
                continue
            bufs[conn] += frag
        else:
            bufs[conn] = bytearray(frag)
        cur = bufs[conn]
        while len(cur) >= 4:
            l2len = struct.unpack('<H', cur[0:2])[0]
            cid = struct.unpack('<H', cur[2:4])[0]
            if len(cur) < 4 + l2len:
                break
            pdu = bytes(cur[4:4 + l2len])
            del cur[:4 + l2len]
            if cid != 0x0004 or len(pdu) < 3:
                continue
            op = pdu[0]
            handle = struct.unpack('<H', pdu[1:3])[0]
            if op in (0x12, 0x52, 0x1B, 0x1D):
                out.append((t, op, handle, pdu[3:]))
    return out


def scan(buf):
    i, out = 0, []
    while i + 6 <= len(buf):
        if buf[i:i + 2] in HEADS:
            ln = (buf[i + 2] << 8) | buf[i + 3]
            tot = ln + 6
            if i + tot > len(buf):
                break
            out.append(buf[i:i + tot])
            i += tot
        else:
            i += 1
    return out, i


def frame_info(raw):
    """raw = 解完 0x67 的整帧"""
    ln = u16(raw, 2)
    pl = unmask(raw[4:4 + ln])
    return pl


def describe(pl):
    if len(pl) == 32:
        return ('P=%.1fW I=%.3fA V=%.1f  b6=%d b10=%d b27=%d b30=%d'
                % (u16(pl, 11) / 10, u16(pl, 15) / 1000, u16(pl, 13) / 10,
                   pl[6], pl[10], pl[27], pl[30]))
    return ''


def main(path, t_from, t_to):
    recs = load(path)
    evs = att_events(recs)

    writes, notifies = [], []
    nb = bytearray()
    for t, op, handle, val in evs:
        s = t.strftime('%H:%M:%S.%f')[:-3]
        if not (t_from <= s <= t_to):
            continue
        if handle == H_WRITE and op in (0x12, 0x52):
            dec = bx(val)
            writes.append((s, t, val, dec))
        elif handle == H_NOTIFY and op in (0x1B, 0x1D):
            nb += val
            frames, used = scan(bx(bytes(nb)))
            del nb[:used]
            for f in frames:
                notifies.append((s, t, f))

    print('\n=========== 全部写命令（按出现顺序，已解两层） ===========')
    for i, (s, t, raw, dec) in enumerate(writes):
        pl = dec[4:-2] if len(dec) > 6 else b''
        print('%2d) %s  raw=%s' % (i + 1, s, raw.hex(' ')))
        print('      整帧=%s' % dec.hex(' '))
        print('      payload=%s   → 解0x8C: %s' % (pl.hex(' '), unmask(pl).hex(' ')))

    print('\n=========== 去重统计 ===========')
    groups = {}
    order = []
    for s, t, raw, dec in writes:
        k = raw.hex(' ')
        if k not in groups:
            groups[k] = []
            order.append(k)
        groups[k].append(s)
    for k in order:
        ts = groups[k]
        print('%s  ×%d   %s%s' % (k, len(ts), ts[0], ('' if len(ts) == 1 else ' ... ' + ts[-1])))

    print('\n=========== 完整时间线（写命令 + 其后 2 秒内的应答） ===========')
    for i, (s, tw, raw, dec) in enumerate(writes):
        pl = dec[4:-2] if len(dec) > 6 else b''
        print('\n>>> %s  发: %s   (payload %s → %s)'
              % (s, raw.hex(' '), pl.hex(' '), unmask(pl).hex(' ')))
        for sn, tn, f in notifies:
            if 0 <= (tn - tw).total_seconds() <= 2.0:
                p = frame_info(f)
                print('    %s  收: %s   len=%d  %s' % (sn, p.hex(' '), len(p), describe(p)))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3])