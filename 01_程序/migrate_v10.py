# -*- coding: utf-8 -*-
"""
v1.0 数据迁移器 —— 把旧版 json 记录 / live_*.csv 日志转成 v1.1 的 records\\*.csv

为什么需要它：
    v1.0 把一条记录存成 .json（points 只含 时间/功率/电流/电压），
    另外还会在 logs\\ 下写一份连续原始 CSV（time 只有时分秒，8 列）。
    v1.1 只认 records\\<名字>.csv（11 列、带完整日期）。直接丢进去，
    列表里要么不显示，要么每一行都被判成「不合法」而显示为空。

它做什么：
    1. 读 logs\\live_*.csv，按文件名里的日期把「时分秒」补成完整时间戳，
       跨零点自动进位；建立「时刻 → 原始帧」索引。
    2. 读 records\\*.json，用 json 里用户起的名字建 csv；
       若日志里有同一秒的原始帧，就把 PF、设备电量、累计时长一并补上
       （v1.0 这几项本来就是错的，不如从 raw_hex 重新解）。
    3. 剩下来没被任何 json 覆盖的日志（比如程序最后几次忘了保存的会话），
       用「月_日_时_分_秒」建成独立记录，不丢数据。
    4. 已经被记录覆盖的日志不重复建记录（否则列表里全是重复的空调曲线），
       原文件连同处理过的 json 一起移到 records\\旧格式备份\\。
    5. 累积电量 cum_kwh 用梯形法重算，从本条记录第一个点开始归零，
       与 v1.1 的算法完全一致。

用法：
    python migrate_v10.py "D:\\...\\电瞳PC_v1.1\\电瞳\\records"
    python migrate_v10.py "..." --dry      # 只打印计划，不写文件

安全：
    - 目标 csv 已存在就跳过，不覆盖。
    - 只移动源文件到 旧格式备份\\，不删除任何东西。
"""
import csv
import json
import os
import re
import shutil
import sys
from datetime import datetime, timedelta

_HERE = os.path.dirname(os.path.abspath(__file__))
if _HERE not in sys.path:
    sys.path.insert(0, _HERE)
import meter  # noqa: E402

CSV_HEADER = ['time', 'ok', 'power_w', 'current_a', 'volt_v', 'pf',
              'energy_kwh', 'minutes', 'cum_kwh', 'note', 'raw_hex']
BACKUP = '旧格式备份'
LOG_RE = re.compile(r'^live_(\d{8})_(\d{6})\.csv$', re.I)
BAD = set('\\/:*?"<>|')


def safe_name(s):
    s = ''.join('_' if (c in BAD or ord(c) < 32) else c for c in str(s))
    return ' '.join(s.split()).strip().strip('.')[:60]


def unique(path_dir, base):
    if not os.path.exists(os.path.join(path_dir, base + '.csv')):
        return base
    for i in range(2, 999):
        n = '%s(%d)' % (base, i)
        if not os.path.exists(os.path.join(path_dir, n + '.csv')):
            return n
    return '%s_%d' % (base, int(datetime.now().timestamp()))


# ---------------------------------------------------------------- 读日志
def load_log(path):
    """返回 {datetime: 行} —— 时分秒按文件名日期补全，跨零点进位"""
    m = LOG_RE.match(os.path.basename(path))
    if not m:
        return {}
    day = datetime.strptime(m.group(1), '%Y%m%d')
    out = {}
    prev = None
    with open(path, encoding='utf-8-sig', newline='') as f:
        r = csv.reader(f)
        next(r, None)
        for row in r:
            if len(row) < 7 or not row[0]:
                continue
            try:
                t = datetime.combine(day.date(), datetime.strptime(row[0], '%H:%M:%S').time())
            except ValueError:
                continue
            if prev is not None and t < prev - timedelta(hours=12):
                day = day + timedelta(days=1)
                t = datetime.combine(day.date(), datetime.strptime(row[0], '%H:%M:%S').time())
            prev = t
            out[t] = row
    return out


def row_from_raw(t, raw_hex, note=''):
    """32 字节原始帧 → 一行 csv 的字段（PF / 电量 / 时长取自帧内，不靠 v1.0 缓存）"""
    try:
        p = bytes.fromhex(raw_hex.replace(' ', ''))
    except ValueError:
        p = b''
    if len(p) != 32:
        return None
    f = meter.known_fields(p)
    ok = meter.chk_ok(p)
    return dict(t=t, ok=1 if ok else 0, power=f['power'], amp=f['amp'], volt=f['volt'],
                pf=f['pf'], energy=f['energy_kwh'], mins=f['minutes'],
                note=note, raw=raw_hex)


# ---------------------------------------------------------------- 写记录
def write_csv(path, rows):
    """rows: [{t, ok, power, amp, volt, pf, energy, mins, note, raw}]，cum 由本函数积分"""
    cum = 0.0
    prev_t = None
    prev_p = 0.0
    n = 0
    with open(path, 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.writer(f)
        w.writerow(CSV_HEADER)
        for row in rows:
            p = row.get('power') or 0.0
            if prev_t is not None:
                dt = (row['t'] - prev_t).total_seconds()
                if 0 < dt < 3600:
                    cum += (prev_p + p) / 2.0 * dt / 3.6e6
            prev_t, prev_p = row['t'], p
            w.writerow([
                row['t'].strftime('%Y-%m-%d %H:%M:%S'),
                row.get('ok', 1),
                '' if row.get('power') is None else '%.1f' % row['power'],
                '' if row.get('amp') is None else '%.3f' % row['amp'],
                '' if row.get('volt') is None else '%.1f' % row['volt'],
                '' if row.get('pf') is None else '%.2f' % row['pf'],
                '' if row.get('energy') is None else '%.2f' % row['energy'],
                '' if row.get('mins') is None else int(row['mins']),
                '%.5f' % cum,
                row.get('note', ''),
                row.get('raw', '')])
            n += 1
    return n, cum


# ---------------------------------------------------------------- 主流程
def main(folder, dry=False):
    records = os.path.abspath(folder)
    if not os.path.isdir(records):
        print('目录不存在: %s' % records)
        return 2
    backup = os.path.join(records, BACKUP)
    logs = {}
    log_files = []
    for n in sorted(os.listdir(records)):
        m = LOG_RE.match(n)
        if m:
            p = os.path.join(records, n)
            logs[n] = load_log(p)
            log_files.append(p)

    log_span = {}
    for n, d in logs.items():
        if d:
            log_span[n] = (min(d), max(d))

    jsons = [os.path.join(records, n) for n in sorted(os.listdir(records))
             if n.lower().endswith('.json')]

    used = set()
    made = []
    for jp in jsons:
        try:
            with open(jp, encoding='utf-8') as f:
                rec = json.load(f)
        except Exception as e:
            print('跳过 %s: %r' % (os.path.basename(jp), e))
            continue
        pts = rec.get('points') or []
        if not pts:
            continue
        name = safe_name(rec.get('name') or os.path.splitext(os.path.basename(jp))[0])
        rows = []
        filled = 0
        for item in pts:
            try:
                t = datetime.fromisoformat(item[0])
            except Exception:
                continue
            src = None
            for ln, idx in logs.items():
                if t in idx:
                    src = idx[t]
                    used.add(ln)
                    break
            if src is not None and len(src) >= 8:
                r = row_from_raw(t, src[7], note='migrated')
                if r is not None:
                    filled += 1
                    rows.append(r)
                    continue
            try:
                p = float(item[1])
            except Exception:
                p = None
            rows.append(dict(
                t=t, ok=1, power=p,
                amp=(float(item[2]) if len(item) > 2 and item[2] != '' else None),
                volt=(float(item[3]) if len(item) > 3 and item[3] != '' else None),
                pf=None, energy=None, mins=None, note='migrated', raw=''))
        if not rows:
            continue
        out = unique(records, name)
        path = os.path.join(records, out + '.csv')
        if dry:
            print('[dry] %s → %s（%d 行，补帧 %d）' % (os.path.basename(jp), out + '.csv',
                                                  len(rows), filled))
        else:
            n, kwh = write_csv(path, rows)
            made.append((out, n, rows[0]['t'], rows[-1]['t'], kwh))
            print('JSON → %-22s %6d 行  %s → %s  %.3f kWh  补帧 %d' % (
                out, n, rows[0]['t'].strftime('%m-%d %H:%M:%S'),
                rows[-1]['t'].strftime('%H:%M:%S'), kwh, filled))

    # 日志中没被任何记录覆盖的会话 → 单独成记录
    for ln in sorted(logs):
        if ln in used:
            continue
        idx = logs[ln]
        if not idx:
            continue
        ts = sorted(idx)
        rows = []
        for t in ts:
            r = row_from_raw(t, idx[t][7], note='from_log')
            if r is None:
                continue
            rows.append(r)
        if len(rows) < 2:
            continue
        base = rows[0]['t'].strftime('%m_%d_%H_%M_%S')
        out = unique(records, base)
        path = os.path.join(records, out + '.csv')
        if dry:
            print('[dry] %s → %s（%d 行）' % (ln, out + '.csv', len(rows)))
        else:
            n, kwh = write_csv(path, rows)
            made.append((out, n, rows[0]['t'], rows[-1]['t'], kwh))
            print('LOG  → %-22s %6d 行  %s → %s  %.3f kWh' % (
                out, n, rows[0]['t'].strftime('%m-%d %H:%M:%S'),
                rows[-1]['t'].strftime('%H:%M:%S'), kwh))

    # 原件归档
    if not dry:
        moved = 0
        for p in jsons + log_files:
            try:
                os.makedirs(backup, exist_ok=True)
                dst = os.path.join(backup, os.path.basename(p))
                if os.path.exists(dst):
                    dst = os.path.join(backup, '%s_%d' % (
                        os.path.basename(p), int(datetime.now().timestamp())))
                shutil.move(p, dst)
                moved += 1
            except Exception as e:
                print('归档失败 %s: %r' % (os.path.basename(p), e))
        print('\n共生成 %d 条记录，%d 个原件移入 %s\\' % (len(made), moved, BACKUP))
    return 0


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        print(__doc__)
        sys.exit(1)
    sys.exit(main(args[0], dry='--dry' in sys.argv))