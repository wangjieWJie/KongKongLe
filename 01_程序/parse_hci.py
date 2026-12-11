# -*- coding: utf-8 -*-
"""
解析安卓 bugreport / btsnoop_hci.log，抽取 BLE ATT 层收发数据。

用法:
    python parse_hci.py "bugreport-xxx.zip"
    python parse_hci.py "btsnoop_hci.log"

针对控控乐蓝牙计量插座:
    MAC = 26:04:18:00:F3:32
    帧整体 XOR key = sum(MAC) & 0xFF = 0x67
    帧头可能是 EC ED / CE DE / 93 92
"""
import sys, os, io, struct, zipfile
from datetime import datetime, timedelta

XOR_KEY = 0x67
HEADS = (b'\xec\xed', b'\xce\xde', b'\x93\x92')
EPOCH_0AD = 62168256000000000  # 0000-01-01 到 1970-01-01 的微秒数


def bx(data, key=XOR_KEY):
    return bytes(b ^ key for b in data)


def pick_log(path):
    """从 zip 里找出 btsnoop 文件，返回 (名字, bytes)"""
    if path.lower().endswith('.zip'):
        z = zipfile.ZipFile(path)
        hits = [n for n in z.namelist() if 'btsnoop' in n.lower()]
        print('[*] zip 内匹配 btsnoop 的文件:')
        for h in hits:
            print('    ', h, z.getinfo(h).file_size, 'bytes')
        if not hits:
            print('[!] 没有找到 btsnoop，列出所有含 bluetooth 的条目:')
            for n in z.namelist():
                if 'bluetooth' in n.lower():
                    print('    ', n)
            return None, None
        # 优先取 logs 目录下的
        hits.sort(key=lambda n: (0 if '/logs/' in n else 1, -z.getinfo(n).file_size))
        name = hits[0]
        print('[*] 选用:', name)
        return name, z.read(name)
    with open(path, 'rb') as f:
        return os.path.basename(path), f.read()


def parse_btsnoop(buf):
    """返回 [(ts_datetime, sent:bool, h4type, payload)]"""
    if buf[:8] != b'btsnoop\x00':
        raise ValueError('不是 btsnoop 文件，头部为 %r' % buf[:16])
    version, datalink = struct.unpack('>II', buf[8:16])
    print('[*] btsnoop version=%d datalink=%d' % (version, datalink))
    pos = 16
    out = []
    n = len(buf)
    while pos + 24 <= n:
        orig, inc, flags, drops, ts = struct.unpack('>IIIIQ', buf[pos:pos + 24])
        pos += 24
        data = buf[pos:pos + inc]
        pos += inc
        if len(data) < inc:
            break
        try:
            t = datetime(1970, 1, 1) + timedelta(microseconds=ts - EPOCH_0AD)
            t = t + timedelta(hours=8)  # 转北京时间
        except Exception:
            t = None
        sent = bool(flags & 0x01)
        if datalink == 1002:
            if not data:
                continue
            out.append((t, sent, data[0], data[1:]))
        else:
            out.append((t, sent, None, data))
    print('[*] 记录数: %d' % len(out))
    return out, datalink


def extract_att(records, datalink):
    """重组 L2CAP，抽出 ATT 写/通知，返回 [(t, sent, att_handle, value)]"""
    bufs = {}   # (handle, sent) -> bytearray
    out = []
    for t, sent, h4, body in records:
        if datalink == 1002:
            if h4 != 0x02:
                continue
        else:
            # 1001: 无法区分类型，按 ACL 猜测(前两字节为连接句柄)
            if len(body) < 4:
                continue
        if len(body) < 4:
            continue
        hf = struct.unpack('<H', body[0:2])[0]
        conn = hf & 0x0FFF
        pb = (hf >> 12) & 0x3
        dlen = struct.unpack('<H', body[2:4])[0]
        frag = body[4:4 + dlen]
        if not frag:
            continue
        key = (conn, sent)
        if pb == 0b10:          # 新 PDU 开始
            bufs[key] = bytearray(frag)
        elif pb == 0b01:        # 续包
            if key in bufs:
                bufs[key] += frag
            else:
                continue
        else:                   # 0b00 未分片，单独成包
            bufs[key] = bytearray(frag)

        cur = bufs[key]
        while len(cur) >= 4:
            l2len = struct.unpack('<H', cur[0:2])[0]
            cid = struct.unpack('<H', cur[2:4])[0]
            if len(cur) < 4 + l2len:
                break
            pdu = bytes(cur[4:4 + l2len])
            del cur[:4 + l2len]
            if cid != 0x0004:   # 只要 ATT
                continue
            if len(pdu) < 3:
                continue
            op = pdu[0]
            handle = struct.unpack('<H', pdu[1:3])[0]
            if op in (0x12, 0x52, 0x1B, 0x1D):      # 写请求/写命令/通知/指示
                out.append((t, sent, handle, pdu[3:]))
            elif op in (0x0A, 0x0B, 0x08, 0x09):    # 读请求/读响应/按类型读
                out.append((t, sent, handle, pdu[3:]))
    return out


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    path = sys.argv[1]
    name, buf = pick_log(path)
    if buf is None:
        print('[!] 未能取到日志')
        return
    records, datalink = parse_btsnoop(buf)
    atts = extract_att(records, datalink)
    print('[*] ATT 层报文: %d 条\n' % len(atts))

    # 按 ATT handle 统计，找出像我们帧的那些
    from collections import Counter, defaultdict
    stat = Counter()
    streams = defaultdict(list)
    for t, sent, h, val in atts:
        stat[h] += 1
        streams[h].append((t, sent, val))

    print('[*] ATT handle 分布(handle: 条数):')
    for h, c in stat.most_common():
        sample = streams[h][0][2]
        tag = ''
        if len(sample) >= 2 and bx(sample[:2]) in HEADS:
            tag = '  <== 命中帧头 XOR 后 %s' % bx(sample[:2]).hex()
        print('    0x%04x : %5d  首包=%s%s' % (h, c, sample[:12].hex(' '), tag))

    print('\n[*] 疑似目标 handle 的完整收发(按时间):\n')
    for h, items in streams.items():
        if not items:
            continue
        first = items[0][2]
        if not (len(first) >= 2 and bx(first[:2]) in HEADS):
            continue
        print('===== ATT handle 0x%04x =====' % h)
        for t, sent, val in items:
            ts = t.strftime('%H:%M:%S.%f')[:-3] if t else '??'
            d = '手机->插座' if sent else '插座->手机'
            raw = val.hex(' ')
            dec = bx(val).hex(' ')
            mark = ''
            if len(val) >= 2 and bx(val[:2]) in HEADS:
                mark = '  ★帧头'
            print('%s %s len=%2d  raw: %s%s' % (ts, d, len(val), raw, mark))
            if mark:
                print('%s                  xor: %s' % (' ' * 12, dec))
        print()


if __name__ == '__main__':
    main()