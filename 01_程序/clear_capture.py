# -*- coding: utf-8 -*-
"""从 bugreport 内层 zip 里抽出 BLE 交互时间线，用于定位清零指令"""
import sys, os, struct, zipfile
from datetime import datetime, timedelta

XOR_KEY = 0x67
HEADS = (b'\xec\xed', b'\xce\xde', b'\x93\x92')
EPOCH_0AD = 62168256000000000
PAYLOAD_XOR = 0x8C

H_WRITE = 0x0013
H_NOTIFY = 0x0010


def bx(d): return bytes(b ^ XOR_KEY for b in d)
def unmask(p): return bytes(b ^ PAYLOAD_XOR for b in p)


def load(path):
    z = zipfile.ZipFile(path)
    names = [n for n in z.namelist() if n.endswith('btsnoop_hci.log') or n.endswith('btsnoop_hci.log.last')]
    recs = []
    for n in names:
        buf = z.read(n)
        if buf[:8] != b'btsnoop\x00':
            continue
        ver, datalink = struct.unpack('>II', buf[8:16])
        pos = 16
        while pos + 24 <= len(buf):
            orig, inc, flags, drops, ts = struct.unpack('>IIIIQ', buf[pos:pos+24])
            pos += 24
            data = buf[pos:pos+inc]
            pos += inc
            if len(data) < inc:
                break
            try:
                t = datetime(1970,1,1) + timedelta(microseconds=ts-EPOCH_0AD) + timedelta(hours=8)
            except Exception:
                continue
            if datalink == 1002 and data:
                recs.append((t, data[0], data[1:]))
    recs.sort(key=lambda r: r[0])
    print('[*] %d 条 HCI 记录, 时间 %s ~ %s' % (len(recs), recs[0][0], recs[-1][0]))
    return recs


def att_events(recs):
    """返回 [(t, op, handle, value)]"""
    bufs, out = {}, []
    for t, h4, body in recs:
        if h4 != 0x02 or len(body) < 4:
            continue
        hf = struct.unpack('<H', body[0:2])[0]
        conn = hf & 0x0FFF
        pb = (hf >> 12) & 0x3
        dlen = struct.unpack('<H', body[2:4])[0]
        frag = body[4:4+dlen]
        if not frag:
            continue
        key = conn
        if pb == 0b10:
            bufs[key] = bytearray(frag)
        elif pb == 0b01:
            if key not in bufs: continue
            bufs[key] += frag
        else:
            bufs[key] = bytearray(frag)
        cur = bufs[key]
        while len(cur) >= 4:
            l2len = struct.unpack('<H', cur[0:2])[0]
            cid = struct.unpack('<H', cur[2:4])[0]
            if len(cur) < 4 + l2len: break
            pdu = bytes(cur[4:4+l2len]); del cur[:4+l2len]
            if cid != 0x0004 or len(pdu) < 3: continue
            op = pdu[0]
            handle = struct.unpack('<H', pdu[1:3])[0]
            if op in (0x12, 0x52, 0x1B, 0x1D):
                out.append((t, op, handle, pdu[3:]))
            elif op in (0x0A, 0x0B):
                out.append((t, op, handle, pdu[3:]))
    return out


def scan(buf):
    i, out = 0, []
    while i + 6 <= len(buf):
        if buf[i:i+2] in HEADS:
            ln = (buf[i+2] << 8) | buf[i+3]
            tot = ln + 6
            if i + tot > len(buf): break
            out.append(buf[i:i+tot]); i += tot
        else:
            i += 1
    return out, i


def u16(p, o): return (p[o] << 8) | p[o+1]


def main(path, t_from, t_to):
    recs = load(path)
    evs = att_events(recs)
    print('[*] ATT 事件 %d 条' % len(evs))
    nb = bytearray()
    for t, op, handle, val in evs:
        s = t.strftime('%H:%M:%S.%f')[:-3]
        if not (t_from <= s <= t_to):
            continue
        if handle == H_WRITE and op in (0x12, 0x52):
            dec = bx(val)
            print('%s  [手机→插座] 写  raw=%s' % (s, val.hex(' ')))
            print('%s                  解 =%s' % (' '*len(s), dec.hex(' ')))
        elif handle == H_NOTIFY and op in (0x1B, 0x1D):
            nb += val
            frames, used = scan(bx(bytes(nb)))
            del nb[:used]
            for f in frames:
                pl = unmask(f[4:-2])
                tag = ''
                if len(pl) == 32:
                    tag = '  P=%.1fW I=%.3fA V=%.1f  b6=%d b10=%d b27=%d b30=%d' % (
                        u16(pl,11)/10, u16(pl,15)/1000, u16(pl,13)/10, pl[6], pl[10], pl[27], pl[30])
                print('%s  [插座→手机] 收  %s%s' % (s, pl.hex(' '), tag))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3])