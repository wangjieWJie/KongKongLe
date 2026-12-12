# -*- coding: utf-8 -*-
"""
电瞳 PC v1.1 —— 控控乐 YM-1S 蓝牙计量插座 桌面客户端

本版相对 v1.0 的改动（详见 电瞳电脑版/开发日志.md 第九节）:
    1. 字段修正: 电量 u16(5,6)×0.01 / 时长 u16(9,10) 分 / 功率因数 b17÷100 / 金额按电量×单价算
    2. 样本数改「绿色成功 / 红色失败」
    3. 右上角连接改成按钮, 启动不自动连接, 掉线自动重试 3 次
    4. 相对偏差改为「连接基线 → 增量比增量」, 并识别设备清零
    5. 顶部命名栏, 一条记录一个 CSV, 边采边写, 随时改名
    6. 工具条最右显示可见区间平均功率
    7. 鼠标滚轮缩放横坐标(最小 1 分钟, 最大全部) + 曲线游标读数

线程模型:
    Sampler 线程跑 asyncio 负责 BLE；主线程跑 Tk 负责界面与绘图；
    两者用 加锁的 samples 列表 + queue 通信。
"""
import asyncio
import bisect
import csv
import json
import os
import queue
import shutil
import sys
import threading
import time
import traceback
from datetime import datetime, timedelta

import tkinter as tk
from tkinter import ttk, simpledialog, messagebox, filedialog

import matplotlib
matplotlib.use('TkAgg')
matplotlib.rcParams['font.sans-serif'] = ['Microsoft YaHei', 'Microsoft YaHei UI',
                                          'SimHei', 'DejaVu Sans']
matplotlib.rcParams['axes.unicode_minus'] = False
from matplotlib.figure import Figure
from matplotlib.backends.backend_tkagg import FigureCanvasTkAgg
import matplotlib.dates as mdates

_HERE = os.path.dirname(os.path.abspath(__file__))
if _HERE not in sys.path:
    sys.path.insert(0, _HERE)

import meter  # noqa: E402  协议层
from bleak import BleakClient  # noqa: E402

# ---------------------------------------------------------------- 常量
APP_NAME = '电瞳 PC'
APP_VER = '1.3.0'

INTERVALS = ['0.5', '1', '2', '3', '5', '10', '30', '60']
CLEAR_KINDS = [('money', '金额清零'), ('time', '时间清零'),
               ('energy', '电量清零'), ('all', '全部清零')]
CLEAR_NAME = dict(CLEAR_KINDS)

MIN_SPAN = 60.0          # 横坐标最小 1 分钟
GAP_MIN = 120.0          # 相邻采样超过 2 分钟就视为「空白段」（软件没在记）
GAP_SHARE = 0.35         # 所有空白段加起来最多占画面 35%，防止把两侧数据挤没
ZOOM_IN = 1 / 1.3
ZOOM_OUT = 1.3

CSV_HEADER = ['time', 'ok', 'power_w', 'current_a', 'volt_v', 'pf',
              'energy_kwh', 'minutes', 'cum_kwh', 'note', 'raw_hex']
IDX_CUM = 8

BG = '#0e1218'
CARD = '#151b24'
CARD2 = '#1c2431'
LINE = '#26313f'
FG = '#e9eff8'
DIM = '#8b98aa'
ACC = '#3ddc97'
BLUE = '#4aa8ff'
RED = '#ff6b6b'
AMBER = '#f5b455'
FONT = 'Microsoft YaHei UI'

MAX_POINTS = 200000

if sys.stdout is None:
    sys.stdout = open(os.devnull, 'w', encoding='utf-8')
if sys.stderr is None:
    sys.stderr = open(os.devnull, 'w', encoding='utf-8')


# ---------------------------------------------------------------- 路径
def app_dir():
    if getattr(sys, 'frozen', False):
        return os.path.dirname(sys.executable)
    return _HERE


def res_dir():
    if getattr(sys, 'frozen', False):
        return getattr(sys, '_MEIPASS', app_dir())
    return _HERE


def log_error(msg):
    try:
        with open(os.path.join(app_dir(), 'error.log'), 'a', encoding='utf-8') as f:
            f.write('[%s] %s\n' % (datetime.now().strftime('%Y-%m-%d %H:%M:%S'), msg))
    except Exception:
        pass


# ---------------------------------------------------------------- 配置
DEFAULT_CFG = {'mac': meter.MAC, 'interval': 1.0, 'span': 300}


def load_config():
    path = os.path.join(app_dir(), 'config.json')
    cfg = dict(DEFAULT_CFG)
    try:
        if os.path.exists(path):
            with open(path, encoding='utf-8') as f:
                data = json.load(f) or {}
            if isinstance(data, dict):
                cfg.update(data)
        else:
            save_config(cfg)
    except Exception as e:
        log_error('load_config: %r' % (e,))
    return cfg


def save_config(cfg):
    try:
        with open(os.path.join(app_dir(), 'config.json'), 'w', encoding='utf-8') as f:
            json.dump(cfg, f, ensure_ascii=False, indent=2)
    except Exception as e:
        log_error('save_config: %r' % (e,))


# ---------------------------------------------------------------- 小工具
_BAD = set('\\/:*?"<>|')


def safe_name(s):
    s = ''.join('_' if (c in _BAD or ord(c) < 32) else c for c in str(s))
    s = ' '.join(s.split()).strip().strip('.')
    return s[:60]


def unique_name(folder, name):
    if not os.path.exists(os.path.join(folder, name + '.csv')):
        return name
    for i in range(2, 999):
        n = '%s(%d)' % (name, i)
        if not os.path.exists(os.path.join(folder, n + '.csv')):
            return n
    return '%s_%d' % (name, int(time.time()))


def default_name():
    return datetime.now().strftime('%m_%d_%H_%M_%S')


PARKING_NAME = '_待命'      # 打开软件后、点「开始记录」之前的数据都记到这里
NEW_REC_LABEL = '＋ 新建记录'


def fmt_energy(kwh):
    if kwh is None:
        return '--'
    if abs(kwh) < 1.0:
        return '%.1f Wh' % (kwh * 1000.0)
    return '%.3f kWh' % kwh


def fmt_dur(sec):
    sec = int(max(0, sec))
    h, m = divmod(sec // 60, 60)
    if h:
        return '%d 小时 %02d 分' % (h, m)
    if m:
        return '%d 分 %02d 秒' % (m, sec % 60)
    return '%d 秒' % sec


def fmt_span(sec):
    if sec is None:
        return '全部'
    if sec < 120:
        return '%d 秒' % int(sec)
    if sec < 3600:
        return '%d 分' % int(round(sec / 60.0))
    return '%.1f 小时' % (sec / 3600.0)


def load_samples(path, limit=MAX_POINTS):
    """把一条旧记录的 csv 读成绘图点，用于「续写旧记录」时接着画。

    返回 7 元组列表 (时间, 功率, 电流, 电压, 功率因数, 累计电量, 设备电量)，
    点太多时等间隔抽稀，保证界面不卡。
    """
    pts = []
    try:
        with open(path, encoding='utf-8-sig', newline='') as f:
            r = csv.reader(f)
            next(r, None)
            for row in r:
                if len(row) <= IDX_CUM or row[1] != '1':
                    continue
                try:
                    t = datetime.strptime(row[0], '%Y-%m-%d %H:%M:%S')
                    p = float(row[2])
                except Exception:
                    continue
                def _f(idx, default=0.0):
                    try:
                        return float(row[idx])
                    except Exception:
                        return default
                e = _f(6, None)
                pts.append((t, p, _f(3), _f(4), _f(5), _f(IDX_CUM), e))
    except Exception as ex:
        log_error('load_samples %s: %r' % (path, ex))
    if limit and len(pts) > limit:
        step = int(len(pts) / float(limit)) + 1
        pts = pts[::step]
    return pts


def cum_from_energy(es, fallback):
    """用设备电量差做「累计用电量」曲线。

    为什么不用 csv 里那列 cum：cum 是软件自己积出来的，每次重开软件都从 0 开始，
    一条记录跨了几次开机，画出来就会「涨着涨着掉到 0」。设备电量是插座自己累计的，
    只增不减，还包含软件没开的那段，画成曲线才是对的。
    电表被清零（数值突然变小）时用偏移修补，保证曲线连续、单调。
    """
    base = None
    for x in es:
        if x is not None:
            base = x
            break
    if base is None:
        return list(fallback)
    out = []
    last = base
    offset = 0.0
    for x in es:
        if x is None:
            x = last
        if x + 0.005 < last:      # 电表被清零
            offset += last
        last = x
        out.append(max(0.0, x + offset - base))
    return out


def gap_layout(ts, gap_min=GAP_MIN, max_share=GAP_SHARE):
    """把时间轴压成「虚拟横坐标」，让空白段不会撑满画面。

    真实空白（相邻两点间隔 > gap_min）只保留一部分宽度，
    保证所有空白加起来最多占画面 max_share，剩下的留给有数据的部分。
    返回 (v, gaps)：v 是每个点的虚拟秒数，gaps 是
    [(v0, v1, 真实秒数, 左点下标, 右点下标), ...]
    """
    n = len(ts)
    if n < 2:
        return [0.0] * n, []
    raw = [(ts[i] - ts[0]).total_seconds() for i in range(n)]
    seg = [(i - 1, i, raw[i] - raw[i - 1]) for i in range(1, n)
           if raw[i] - raw[i - 1] > gap_min]
    total_gap = sum(s[2] for s in seg)
    if total_gap <= 0:
        return raw, []
    data_real = max(1.0, raw[-1] - total_gap)
    budget = data_real * max_share / (1.0 - max_share)
    k = min(1.0, budget / total_gap)
    v = [0.0] * n
    gaps = []
    gi = 0
    for i in range(1, n):
        dt = raw[i] - raw[i - 1]
        if gi < len(seg) and seg[gi][1] == i:
            disp = dt * k
            gaps.append((v[i - 1], v[i - 1] + disp, dt, i - 1, i))
            v[i] = v[i - 1] + disp
            gi += 1
        else:
            v[i] = v[i - 1] + dt
    return v, gaps


def pick_index(nums, x):
    """在有序的横坐标列表里找离 x 最近的下标。"""
    if not nums:
        return 0
    i = bisect.bisect_left(nums, x)
    if i >= len(nums):
        return len(nums) - 1
    if i > 0 and (x - nums[i - 1]) < (nums[i] - x):
        return i - 1
    return i


def range_stats(ts, ws, es, i0, i1):
    """量一段区间：时长 / 平均功率（只算采样段）/ 耗电量（设备电量差，含空白）。

    返回 (秒, 平均瓦, 千瓦时或 None, 空白秒)。耗电量优先用设备电量差，
    这样区间里跨了软件没开的那段也算得进去，不会低估。
    """
    if i1 < i0:
        i0, i1 = i1, i0
    if i1 <= i0:
        return 0.0, 0.0, None, 0.0
    dur = (ts[i1] - ts[i0]).total_seconds()
    area = 0.0
    samp = 0.0
    for i in range(i0 + 1, i1 + 1):
        dt = (ts[i] - ts[i - 1]).total_seconds()
        if 0 < dt <= GAP_MIN:
            area += (ws[i] + ws[i - 1]) / 2.0 * dt
            samp += dt
    avg = (area / samp) if samp else 0.0
    e0 = None
    e1 = None
    for e in es[i0:i1 + 1]:
        if e is not None:
            e0 = e
            break
    for e in reversed(es[i0:i1 + 1]):
        if e is not None:
            e1 = e
            break
    kwh = (e1 - e0) if (e0 is not None and e1 is not None and e1 >= e0) else None
    return dur, avg, kwh, max(0.0, dur - samp)


def place_ann(canvas, ann, ax, xv, p, txt):
    """把读数框摆在游标旁边，并做像素级夹紧，保证整框留在绘图区里。

    先按「右上」摆；点落在右半边就翻到左边、落在上半边就翻到下面，
    再用像素包围盒夹一次，避免峰值处框顶出图、最右端框跑出窗口。
    注意 xv 是压缩后的横坐标（秒），不是 datetime。
    """
    ann.xy = (xv, p)
    ann.set_text(txt)
    xl0, xl1 = ax.get_xlim()
    yl0, yl1 = ax.get_ylim()
    dx_span = (xl1 - xl0) or 1.0
    dy_span = (yl1 - yl0) or 1.0
    xf = (xv - xl0) / dx_span
    yf = (p - yl0) / dy_span
    dx = 12.0 if xf < 0.55 else -12.0
    dy = 14.0 if yf < 0.55 else -14.0
    ann.set_horizontalalignment('left' if dx > 0 else 'right')
    ann.set_verticalalignment('bottom' if dy > 0 else 'top')
    ann.set_position((dx, dy))
    ann.set_visible(True)
    try:
        r = canvas.get_renderer()
        bb = ann.get_window_extent(r)
        ab = ax.bbox
        m = 4.0
        if bb.x1 > ab.x1 - m:
            dx -= (bb.x1 - (ab.x1 - m))
        if bb.x0 < ab.x0 + m:
            dx += (ab.x0 + m - bb.x0)
        if bb.y1 > ab.y1 - m:
            dy -= (bb.y1 - (ab.y1 - m))
        if bb.y0 < ab.y0 + m:
            dy += (ab.y0 + m - bb.y0)
        ann.set_position((dx, dy))
    except Exception:
        pass


class MiniSlider(tk.Canvas):
    """折线图下面的自绘横向滑块。

    Tk 自带的 Scrollbar 在深色界面里非常丑，这里用 Canvas 画一条细轨道
    加一个圆角绿滑块，跟 CARD 底色、ACC 强调色一致。
    pos: 0 = 最左（最旧），1 = 最右（最新）；frac: 滑块长度占轨道的比例。
    """

    def __init__(self, master, on_change, height=16):
        super().__init__(master, height=height, bg=CARD, highlightthickness=0,
                         bd=0, cursor='hand2')
        self.on_change = on_change
        self.pos = 1.0
        self.frac = 1.0
        self._press = None
        self.bind('<Configure>', lambda e: self._paint())
        self.bind('<Button-1>', self._down)
        self.bind('<B1-Motion>', self._move)
        self.bind('<ButtonRelease-1>', self._up)

    def set(self, pos, frac=None):
        self.pos = min(1.0, max(0.0, pos))
        if frac is not None:
            self.frac = min(1.0, max(0.05, frac))
        self._paint()

    def _geom(self):
        w = max(24, self.winfo_width())
        pad = 8.0
        tw = max(1.0, w - 2 * pad)
        th = max(18.0, self.frac * tw)
        th = min(th, tw)
        x0 = pad + (tw - th) * self.pos
        return w, pad, tw, x0, th

    def _paint(self):
        try:
            self.delete('all')
        except Exception:
            return
        w, pad, tw, x0, th = self._geom()
        cy = max(2, int(self.winfo_height()) // 2)
        self.create_line(pad, cy, pad + tw, cy, fill='#2b3746', width=5,
                         capstyle='round')
        full = th >= tw - 0.5
        self.create_line(x0 + 1, cy, x0 + th - 1, cy,
                         fill='#3f5a6b' if full else ACC, width=7,
                         capstyle='round')
        if not full:
            # 两端各点一个小亮点，看起来像能抓的东西
            for xx in (x0 + 4, x0 + th - 4):
                self.create_oval(xx - 1.5, cy - 1.5, xx + 1.5, cy + 1.5,
                                 fill=CARD, outline='')

    def _down(self, event):
        w, pad, tw, x0, th = self._geom()
        if th >= tw - 0.5:
            return
        if x0 <= event.x <= x0 + th:
            self._press = (event.x, x0, tw, th)
        else:
            self._press = (event.x, x0, tw, th)
            self._apply((event.x - pad - th / 2.0) / max(1.0, tw - th))

    def _move(self, event):
        if not self._press:
            return
        x_start, x0, tw, th = self._press
        base = (x0 - 8.0) / max(1.0, tw - th)
        self._apply(base + (event.x - x_start) / max(1.0, tw - th))

    def _up(self, _event):
        self._press = None

    def _apply(self, pos):
        pos = min(1.0, max(0.0, pos))
        if abs(pos - self.pos) < 1e-4:
            return
        self.pos = pos
        self._paint()
        try:
            self.on_change(pos)
        except Exception:
            log_error('slider: %s' % traceback.format_exc())


def style_axes(ax):
    ax.set_facecolor(CARD)
    ax.grid(True, color=LINE, linestyle=':', linewidth=0.8, alpha=0.9)
    for sp in ax.spines.values():
        sp.set_color(LINE)
    ax.tick_params(colors=DIM, labelsize=8)
    ax.yaxis.label.set_color(DIM)


# ---------------------------------------------------------------- 记录写手
class RecordWriter(object):
    """一条记录 = 一个 CSV。写与改名跨线程，全程持锁。

    Windows 下文件被写入时不能改名，所以改名流程是：
        关句柄 → os.replace → 按新名字重开
    期间 append 会被锁挡住，不会丢行。
    """

    def __init__(self, folder, name):
        self.dir = folder
        self.name = name
        self.path = None
        self.fh = None
        self.w = None
        self.lock = threading.RLock()

    # ---- 内部
    def _open(self):
        self.path = os.path.join(self.dir, self.name + '.csv')
        if os.path.exists(self.path):
            self.fh = open(self.path, 'a', newline='', encoding='utf-8')
            self.w = csv.writer(self.fh)
        else:
            os.makedirs(self.dir, exist_ok=True)
            self.fh = open(self.path, 'w', newline='', encoding='utf-8-sig')
            self.w = csv.writer(self.fh)
            self.w.writerow(CSV_HEADER)
            self.fh.flush()

    def _close(self):
        if self.fh:
            try:
                self.fh.close()
            except Exception:
                pass
        self.fh = None
        self.w = None

    # ---- 对外
    def append(self, t, ok, p=None, a=None, v=None, pf=None, e=None,
               mins=None, cum=None, note='', raw=''):
        with self.lock:
            if self.fh is None:
                self._open()
            self.w.writerow([
                t.strftime('%Y-%m-%d %H:%M:%S'), 1 if ok else 0,
                '' if p is None else '%.1f' % p,
                '' if a is None else '%.3f' % a,
                '' if v is None else '%.1f' % v,
                '' if pf is None else '%.2f' % pf,
                '' if e is None else '%.2f' % e,
                '' if mins is None else int(mins),
                '' if cum is None else '%.5f' % cum,
                note, raw])
            self.fh.flush()

    def rename(self, newname):
        with self.lock:
            if self.fh is None:
                self.name = newname
                return newname
            old = self.path
            self._close()
            newpath = os.path.join(self.dir, newname + '.csv')
            if os.path.abspath(old) != os.path.abspath(newpath):
                os.replace(old, newpath)
            self.name = newname
            self._open()
            return newname

    def close(self):
        with self.lock:
            self._close()

    def touch(self):
        """点「开始记录」时立刻把文件建出来，用户能看到它"""
        with self.lock:
            if self.fh is None:
                self._open()

    def exists(self):
        with self.lock:
            return self.path is not None and os.path.exists(self.path)


class Holder(object):
    """让采样线程与界面共享「当前记录」，换记录时只换里面的引用"""

    def __init__(self, rec):
        self.rec = rec


# ---------------------------------------------------------------- 旧记录迁移
def migrate_old_records(folder):
    """v1.0 的 json 记录 → 同名 csv，原件移入 旧格式备份/"""
    backup = os.path.join(folder, '旧格式备份')
    moved = 0
    try:
        names = [n for n in os.listdir(folder) if n.lower().endswith('.json')]
    except Exception:
        return 0
    for n in names:
        src = os.path.join(folder, n)
        base = n[:-5]
        try:
            with open(src, encoding='utf-8') as f:
                rec = json.load(f) or {}
            # v1.0 里用户起的名字优先，没有就用时间戳原名
            named = safe_name(rec.get('name') or '')
            if named:
                base = unique_name(folder, named)
            dst = os.path.join(folder, base + '.csv')
            if not os.path.exists(dst):
                pts = rec.get('points') or []
                cum = 0.0
                prev_t = None
                prev_p = 0.0
                with open(dst, 'w', newline='', encoding='utf-8-sig') as f:
                    w = csv.writer(f)
                    w.writerow(CSV_HEADER)
                    for row in pts:
                        t = datetime.fromisoformat(row[0])
                        p = float(row[1])
                        a = float(row[2]) if len(row) > 2 else None
                        v = float(row[3]) if len(row) > 3 else None
                        if prev_t is not None:
                            dt = (t - prev_t).total_seconds()
                            if 0 < dt < 3600:
                                cum += (prev_p + p) / 2.0 * dt / 3.6e6
                        prev_t, prev_p = t, p
                        w.writerow([t.strftime('%Y-%m-%d %H:%M:%S'), 1,
                                    '%.1f' % p, '' if a is None else '%.3f' % a,
                                    '' if v is None else '%.1f' % v, '',
                                    '', '', '%.5f' % cum, 'migrated', ''])
            os.makedirs(backup, exist_ok=True)
            shutil.move(src, os.path.join(backup, n))
            moved += 1
        except Exception as e:
            log_error('migrate %s: %r' % (n, e))
    return moved


# ---------------------------------------------------------------- 采集线程
class Sampler(threading.Thread):
    MAX_RETRY = 3

    def __init__(self, mac, interval, samples, lock, dev, holder):
        super().__init__(daemon=True)
        self.mac = mac
        self.interval = max(0.2, float(interval))
        self.samples = samples
        self.lock = lock
        self.dev = dev
        self.holder = holder

        self.running = True
        self.sampling = True
        self.state = 'connecting'      # connecting / connected / retrying / stopped
        self.retries = 0
        self.last_error = ''

        self.ok_count = 0
        self.fail_count = 0
        self.cum = 0.0
        self.base_e = None
        self.base_cum = 0.0
        self.last_e = None
        self.rebased = 0

        self.cmds = queue.Queue()
        self.results = queue.Queue()
        self._buf = bytearray()
        self._prev_t = None
        self._prev_p = 0.0
        self._prev_e = None

        self.gap_e = 0.0        # 空白段里设备自己耗掉的电（软件没开的那段）
        self.gap_seed = None    # 续写旧记录时，上次最后一帧的设备电量
        self.rec_sec = 0.0      # 当前这条记录的有效采样秒数（空白不算）

    # ---------- 底层
    def _on_notify(self, _c, data):
        self._buf.extend(data)

    def _mark(self, note):
        try:
            self.holder.rec.append(datetime.now(), 0, note=note)
        except Exception:
            pass

    async def _read_once(self, cli, timeout=3.0):
        self._buf.clear()
        await cli.write_gatt_char(meter.UUID_RX, meter.build(meter.CMD), response=False)
        t0 = time.time()
        while time.time() - t0 < timeout:
            await asyncio.sleep(0.02)
            frames = meter.parse_frames(meter.bx(bytes(self._buf)))
            good = [p for p, _c, ok in frames if ok and len(p) == 32]
            if good:
                return meter.unmask(good[0])
        return None

    def _push(self, payload, now):
        f = meter.known_fields(payload)
        p = f.get('power') or 0.0
        e = f.get('energy_kwh')
        mins = f.get('minutes')

        # 梯形积分（跨断点 <1 小时也积，近似认为功率恒定）
        dt = 0.0
        if self._prev_t is not None:
            dt = (now - self._prev_t).total_seconds()
            if 0 < dt < 3600:
                self.cum += (self._prev_p + p) / 2.0 * dt / 3.6e6
            # 断档期间设备还在耗电，这段电量单独记账，不进积分的分母
            if dt > GAP_MIN and e is not None and self._prev_e is not None:
                self.gap_e += max(0.0, e - self._prev_e)
        self._prev_t, self._prev_p = now, p
        if self.gap_seed is not None and e is not None:
            self.gap_e += max(0.0, e - self.gap_seed)
            self.gap_seed = None
        if e is not None:
            self._prev_e = e
        if 0 < dt <= GAP_MIN:
            self.rec_sec += dt

        # 基线：连接后第一帧；检测到电量回跳（别处清零）则重设
        if e is not None:
            if self.base_e is None:
                self.base_e = e
                self.base_cum = self.cum
            elif self.last_e is not None and e + 0.005 < self.last_e:
                self.base_e = e
                self.base_cum = self.cum
                self.rebased += 1
            self.last_e = e

        with self.lock:
            self.samples.append((now, p, f.get('amp') or 0.0,
                                 f.get('volt') or 0.0, f.get('pf') or 0.0, self.cum, e))
            if len(self.samples) > MAX_POINTS:
                # 抽稀：前一半每两点合一点，内存恒定
                half = len(self.samples) // 2
                src = self.samples[:half]
                thinned = []
                for i in range(0, len(src) - 1, 2):
                    a, b = src[i], src[i + 1]
                    thinned.append((b[0], (a[1] + b[1]) / 2, (a[2] + b[2]) / 2,
                                    b[3], (a[4] + b[4]) / 2, b[5], b[6]))
                self.samples[:] = thinned + self.samples[half:]

        dev = {
            'energy': e,
            'minutes': mins,
            'money': f.get('money'),
            'price': f.get('price'),
            'alarm': f.get('alarm_w'),
            'chk': meter.chk_ok(payload),
            'co2': f.get('co2_kg'),
            'pf': f.get('pf'),
            'base_e': self.base_e,
            'delta_dev': (e - self.base_e) if (e is not None and self.base_e is not None) else None,
            'delta_my': self.cum - self.base_cum,
            'rebased': self.rebased,
            'gap_e': self.gap_e,
            'raw': payload.hex(' '),
            'time': now,
        }
        with self.lock:
            self.dev.clear()
            self.dev.update(dev)

        self.ok_count += 1
        try:
            self.holder.rec.append(now, 1, p, f.get('amp'), f.get('volt'), f.get('pf'),
                                   e, mins, self.cum, '', payload.hex(' '))
        except Exception as e2:
            log_error('record append: %r' % (e2,))

    async def _do_clear(self, cli, kind):
        frame = meter.build(meter.CLEAR[kind])
        self._buf.clear()
        try:
            await cli.write_gatt_char(meter.UUID_RX, frame, response=False)
        except Exception as e:
            self.results.put(('err', kind, '%s 发送失败: %s' % (CLEAR_NAME[kind], e)))
            return
        t0 = time.time()
        got = None
        while time.time() - t0 < 2.5:
            await asyncio.sleep(0.05)
            for pl, _c, ok in meter.parse_frames(meter.bx(bytes(self._buf))):
                if ok and len(pl) == 16:
                    got = meter.unmask(pl)
                    break
            if got is not None:
                break
        self.results.put(('ack', kind, got))

    # ---------- 主循环
    async def _main(self):
        while self.running:
            try:
                self.state = 'connecting' if self.retries == 0 else 'retrying'
                async with BleakClient(self.mac, timeout=15.0) as cli:
                    self.state = 'connected'
                    self.retries = 0
                    self.last_error = ''
                    await cli.start_notify(meter.UUID_TX, self._on_notify)
                    while self.running:
                        kind = None
                        try:
                            kind = self.cmds.get_nowait()
                        except queue.Empty:
                            pass
                        if kind:
                            await self._do_clear(cli, kind)
                            continue
                        if not self.sampling:
                            await asyncio.sleep(0.2)
                            continue
                        p = await self._read_once(cli)
                        now = datetime.now()
                        if p is None:
                            self.fail_count += 1
                            try:
                                self.holder.rec.append(now, 0, note='timeout')
                            except Exception:
                                pass
                        else:
                            self._push(p, now)
                        await asyncio.sleep(self.interval)
            except Exception as e:
                self.last_error = '%s: %s' % (type(e).__name__, e)
                log_error('sampler: %s' % traceback.format_exc())
                if not self.running:
                    break
                self._mark('disconnect:%s' % type(e).__name__)
                if self.retries >= self.MAX_RETRY:
                    self.state = 'stopped'
                    break
                self.retries += 1
                self.state = 'retrying'
                await asyncio.sleep(3.0)
        self.state = 'stopped'

    def run(self):
        try:
            asyncio.run(self._main())
        except Exception:
            log_error('sampler thread: %s' % traceback.format_exc())
            self.state = 'stopped'

    def stop(self):
        self.running = False


# ---------------------------------------------------------------- 记录读取
def first_time(path):
    """读 csv 里第一条能解析的时间，用来给记录排序（不整文件扫）。"""
    try:
        with open(path, encoding='utf-8-sig', newline='') as f:
            r = csv.reader(f)
            next(r, None)
            for row in r:
                if len(row) > 1:
                    try:
                        return datetime.strptime(row[0], '%Y-%m-%d %H:%M:%S')
                    except Exception:
                        continue
    except Exception:
        pass
    return None


def scan_record(path):
    """列表用：扫一遍拿统计，不保留数据。

    sampled 是「有效采样时长」：只累加间隔不超过 GAP_MIN 的相邻点，
    软件没开的那段时间不进分母，所以平均功率不会被空白拖低。
    """
    n = 0
    start = end = None
    energy = 0.0
    peak = 0.0
    sampled = 0.0
    area = 0.0
    gap_kwh = 0.0
    e0 = elast = None
    prev = None
    prev_e = None
    prev_w = 0.0
    try:
        with open(path, encoding='utf-8-sig', newline='') as f:
            r = csv.reader(f)
            next(r, None)
            for row in r:
                if len(row) <= IDX_CUM or row[1] != '1':
                    continue
                n += 1
                if start is None:
                    start = row[0]
                end = row[0]
                p = 0.0
                try:
                    p = float(row[2])
                    peak = max(peak, p)
                except Exception:
                    pass
                try:
                    energy = float(row[IDX_CUM])
                except Exception:
                    pass
                try:
                    e = float(row[6])
                except Exception:
                    e = None
                if e is not None:
                    if e0 is None:
                        e0 = e
                    elast = e
                try:
                    t = datetime.strptime(row[0], '%Y-%m-%d %H:%M:%S')
                except Exception:
                    t = None
                if t is not None:
                    if prev is not None:
                        dt = (t - prev).total_seconds()
                        if 0 < dt <= GAP_MIN:
                            sampled += dt
                            try:
                                area += (float(row[2]) + prev_w) / 2.0 * dt
                            except Exception:
                                pass
                        elif dt > GAP_MIN and e is not None and prev_e is not None:
                            gap_kwh += max(0.0, e - prev_e)
                    prev = t
                    prev_w = p
                    prev_e = e if e is not None else prev_e
    except Exception as e:
        log_error('scan %s: %r' % (path, e))
    # 用电量优先用设备电量差：那条累积曲线跨重启会归零，不能当总量
    if e0 is not None and elast is not None and elast >= e0:
        energy = elast - e0
    return {'name': os.path.splitext(os.path.basename(path))[0], 'path': path,
            'n': n, 'start': start, 'end': end, 'energy': energy, 'peak': peak,
            'avg': (area / sampled) if sampled else 0.0,
            'sampled': sampled, 'e0': e0, 'elast': elast, 'gap_kwh': gap_kwh}


def load_record(path):
    """返回 (ts, 功率, 电流, 累计电量, 设备电量)"""
    ts, ws, amps, cum, es = [], [], [], [], []
    try:
        with open(path, encoding='utf-8-sig', newline='') as f:
            r = csv.reader(f)
            next(r, None)
            for row in r:
                if len(row) <= IDX_CUM or row[1] != '1':
                    continue
                try:
                    t = datetime.strptime(row[0], '%Y-%m-%d %H:%M:%S')
                    p = float(row[2])
                except Exception:
                    continue
                try:
                    a = float(row[3])
                except Exception:
                    a = 0.0
                try:
                    c = float(row[IDX_CUM])
                except Exception:
                    c = 0.0
                try:
                    e = float(row[6])
                except Exception:
                    e = None
                ts.append(t)
                ws.append(p)
                amps.append(a)
                cum.append(c)
                es.append(e)
    except Exception as e:
        log_error('load %s: %r' % (path, e))
    return ts, ws, amps, cum, es


def load_series(path):
    """把一条记录整条读成字典（详情窗口用，多带电压和功率因数）。"""
    d = {'ts': [], 'ws': [], 'amps': [], 'volts': [], 'pfs': [], 'cum': [], 'es': []}
    try:
        with open(path, encoding='utf-8-sig', newline='') as f:
            r = csv.reader(f)
            next(r, None)
            for row in r:
                if len(row) <= IDX_CUM or row[1] != '1':
                    continue
                try:
                    t = datetime.strptime(row[0], '%Y-%m-%d %H:%M:%S')
                    p = float(row[2])
                except Exception:
                    continue
                def num(idx, dv=0.0):
                    try:
                        return float(row[idx])
                    except Exception:
                        return dv
                try:
                    e = float(row[6])
                except Exception:
                    e = None
                d['ts'].append(t)
                d['ws'].append(p)
                d['amps'].append(num(3))
                d['volts'].append(num(4))
                d['pfs'].append(num(5))
                d['cum'].append(num(IDX_CUM))
                d['es'].append(e)
    except Exception as e:
        log_error('load_series %s: %r' % (path, e))
    return d


# ---------------------------------------------------------------- 记录详情
class RecordDetail(tk.Toplevel):
    """记录详情：滚轮缩放（以鼠标为中心）、左键拖动平移、游标读数、
    点两下量区间、底部滑块。数据是死的，所有交互都在内存里做。"""

    def __init__(self, master, path):
        super().__init__(master)
        self.path = path
        self.name = os.path.splitext(os.path.basename(path))[0]
        self.title(self.name)
        self.configure(bg=BG)
        self.geometry('1060x780')
        self.minsize(780, 620)

        d = load_series(path)
        self.ts = d['ts']
        self.ws = d['ws']
        self.amps = d['amps']
        self.volts = d['volts']
        self.pfs = d['pfs']
        self.es = d['es']
        self.cum_full = cum_from_energy(self.es, d['cum'])
        self.span = None
        self.offset = 0.0
        self._sel = []
        self._sel_art = []
        self._press = None
        self._drag = None
        self._v = []
        self._i0 = self._i1 = 0

        ts = self.ts
        top = tk.Frame(self, bg=BG)
        top.pack(fill='x', padx=16, pady=(14, 6))
        tk.Label(top, text=self.name, bg=BG, fg=FG,
                 font=(FONT, 16, 'bold')).pack(anchor='w')
        sub = '%s → %s   共 %d 点' % (
            ts[0].strftime('%m-%d %H:%M:%S') if ts else '--',
            ts[-1].strftime('%m-%d %H:%M:%S') if ts else '--', len(ts))
        tk.Label(top, text=sub, bg=BG, fg=DIM, font=(FONT, 9)).pack(anchor='w', pady=(2, 0))

        cards = tk.Frame(self, bg=BG)
        cards.pack(fill='x', padx=16, pady=8)
        sampled = 0.0
        area = 0.0
        for i in range(1, len(ts)):
            dt = (ts[i] - ts[i - 1]).total_seconds()
            if 0 < dt <= GAP_MIN:
                sampled += dt
                area += (self.ws[i] + self.ws[i - 1]) / 2.0 * dt
        avg = (area / sampled) if sampled else 0.0
        peak = max(self.ws) if self.ws else 0.0
        total = self.cum_full[-1] if self.cum_full else 0.0
        span = (ts[-1] - ts[0]).total_seconds() if len(ts) > 1 else 0
        blank = max(0.0, span - sampled)
        dur_txt = fmt_dur(sampled) if sampled else '--'
        if blank > GAP_MIN:
            dur_txt += ' (空 %s)' % fmt_span(blank)
        for i, (k, val, color) in enumerate([
                ('用电量', fmt_energy(total), ACC),
                ('平均功率（仅采样段）', '%.1f W' % avg, BLUE),
                ('峰值功率', '%.1f W' % peak, AMBER),
                ('有效时长', dur_txt, FG)]):
            f = tk.Frame(cards, bg=CARD, highlightthickness=1, highlightbackground=LINE)
            f.grid(row=0, column=i, sticky='nsew', padx=(0 if i == 0 else 8, 0))
            cards.columnconfigure(i, weight=1)
            tk.Label(f, text=k, bg=CARD, fg=DIM, font=(FONT, 9)).pack(anchor='w', padx=12, pady=(9, 0))
            tk.Label(f, text=val, bg=CARD, fg=color, font=(FONT, 15, 'bold')).pack(anchor='w', padx=12, pady=(1, 9))

        holder = tk.Frame(self, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        holder.pack(fill='both', expand=True, padx=16, pady=(4, 12))
        self.fig = Figure(figsize=(9, 5.4), facecolor=CARD, dpi=100)
        self.ax1 = self.fig.add_subplot(211)
        self.ax2 = self.fig.add_subplot(212, sharex=self.ax1)
        self.canvas = FigureCanvasTkAgg(self.fig, master=holder)
        self.canvas.get_tk_widget().configure(bg=CARD, highlightthickness=0)
        self.canvas.get_tk_widget().pack(fill='both', expand=True, padx=6, pady=(6, 0))
        self.slid = MiniSlider(holder, self.on_slider, height=16)
        self.slid.pack(fill='x', padx=8)
        info = tk.Frame(holder, bg=CARD)
        info.pack(fill='x', padx=10, pady=(0, 4))
        self.lb_sel = tk.Label(info, text='', bg=CARD, fg=ACC, font=(FONT, 9))
        self.lb_sel.pack(side='left')
        tk.Label(info, text='滚轮缩放 · 左键拖动平移 · 点两下量区间 · Esc 取消',
                 bg=CARD, fg=DIM, font=(FONT, 8)).pack(side='right')

        self.canvas.mpl_connect('scroll_event', self.on_scroll)
        self.canvas.mpl_connect('motion_notify_event', self.on_motion)
        self.canvas.mpl_connect('button_press_event', self.on_press)
        self.canvas.mpl_connect('button_release_event', self.on_release)
        self.canvas.mpl_connect('axes_leave_event', lambda e: self.hide_cursor())
        self.canvas.get_tk_widget().bind('<Leave>', lambda e: self.hide_cursor())
        self.bind('<Escape>', lambda e: self.clear_sel())

        self._redraw()

    # ---------- 视图
    def _total(self):
        if len(self.ts) < 2:
            return 0.0
        return (self.ts[-1] - self.ts[0]).total_seconds()

    def _window(self):
        ts = self.ts
        if not ts:
            return None, 0, 0
        total = self._total()
        if not self.span:
            return (ts[0], ts[-1]), 0, len(ts) - 1
        end = ts[-1] - timedelta(seconds=self.offset)
        start = end - timedelta(seconds=self.span)
        if start < ts[0]:
            start = ts[0]
            end = start + timedelta(seconds=self.span)
            if end > ts[-1]:
                end = ts[-1]
        i0 = bisect.bisect_left(ts, start)
        i1 = bisect.bisect_right(ts, end) - 1
        i0 = max(0, min(i0, len(ts) - 1))
        i1 = max(i0, min(i1, len(ts) - 1))
        return (ts[i0], ts[i1]), i0, i1

    def _redraw(self):
        ts_all = self.ts
        if len(ts_all) < 2:
            return
        win, i0, i1 = self._window()
        self._i0, self._i1 = i0, i1
        ts = ts_all[i0:i1 + 1]
        ws = self.ws[i0:i1 + 1]
        amps = self.amps[i0:i1 + 1]
        es = self.es[i0:i1 + 1]
        cumd = self.cum_full[i0:i1 + 1]
        v, gaps = gap_layout(ts)

        xs, yw, ya, yc = [], [], [], []
        seg = 0
        for (_v0, _v1, _d, _a, i1g) in gaps:
            for i in range(seg, i1g):
                xs.append(v[i]); yw.append(ws[i]); ya.append(amps[i]); yc.append(cumd[i])
            xs.append(float('nan')); yw.append(float('nan'))
            ya.append(float('nan')); yc.append(float('nan'))
            seg = i1g
        for i in range(seg, len(v)):
            xs.append(v[i]); yw.append(ws[i]); ya.append(amps[i]); yc.append(cumd[i])

        self.ax1.cla()
        self.ax2.cla()
        for ax in (self.ax1, self.ax2):
            style_axes(ax)
        self.ax1.plot(xs, yw, lw=1.2, color=RED)
        self.ax1.set_ylabel('功率 (W)')
        self.ax1.tick_params(labelbottom=False)
        self.ax1.set_title('功率曲线（灰色带 = 软件没在记的空白）', color=FG,
                           fontsize=10, loc='left')
        self.ax2.plot(xs, yc, lw=1.4, color=ACC)
        self.ax2.set_ylabel('累计用电量 (kWh)')
        self.ax2.set_title('累计用电量曲线（设备计量，含空白，只增不减）',
                           color=FG, fontsize=10, loc='left')
        for (v0, v1, gdur, a0, a1) in gaps:
            for ax in (self.ax1, self.ax2):
                ax.axvspan(v0, v1, facecolor='#2b3746', alpha=0.55, lw=0, zorder=0)
            if (v[-1] - v[0]) > 0 and (v1 - v0) / max(1.0, v[-1] - v[0]) > 0.03:
                lbl = '无记录 %s' % fmt_dur(gdur)
                if es[a0] is not None and es[a1] is not None and es[a1] >= es[a0]:
                    lbl += '\n设备 +%.2f kWh' % (es[a1] - es[a0])
                self.ax1.text((v0 + v1) / 2.0, 0.94, lbl,
                              transform=self.ax1.get_xaxis_transform(),
                              ha='center', va='top', color=DIM, fontsize=8, zorder=5)

        win_s = max(1.0, (win[1] - win[0]).total_seconds())
        fmt = '%H:%M:%S' if win_s <= 120 else ('%H:%M' if win_s <= 21600 else '%m-%d %H:%M')
        pos, labels, last_x = [], [], None
        for k in range(7):
            xv = v[0] + (v[-1] - v[0]) * k / 6.0
            j = bisect.bisect_left(v, xv)
            j = min(max(j, 0), len(v) - 1)
            lb = ts[j].strftime(fmt)
            if last_x is not None and (v[j] - last_x) < (v[-1] - v[0]) * 0.11:
                continue
            if labels and labels[-1] == lb:
                continue
            pos.append(v[j]); labels.append(lb); last_x = v[j]
        self.ax2.set_xticks(pos)
        self.ax2.set_xticklabels(labels)

        pad = max(1.0, v[-1] * 0.02)
        self.ax1.set_xlim(v[0], v[-1] + pad)
        self.ax1.set_ylim(0, max((max(ws) if ws else 10) * 1.25, 50))
        self.ax2.set_ylim(0, max((max(amps) if amps else 1) * 1.35, 0.5))

        # 游标（每次重画都重建，cla 会把旧的带走）
        self.vline1 = self.ax1.axvline(0, color=DIM, lw=0.7, ls='--', visible=False)
        self.vline2 = self.ax2.axvline(0, color=DIM, lw=0.7, ls='--', visible=False)
        self.mk1, = self.ax1.plot([], [], 'o', ms=4, color=RED, visible=False)
        self.mk2, = self.ax2.plot([], [], 'o', ms=4, color=BLUE, visible=False)
        self.ann = self.ax1.annotate('', xy=(0, 0), xytext=(12, 14),
                                     textcoords='offset pixels', color=FG,
                                     fontsize=9, visible=False, zorder=20,
                                     annotation_clip=False,
                                     bbox=dict(boxstyle='round,pad=0.45', fc=CARD2,
                                               ec=LINE, alpha=0.96))
        self.fig.tight_layout(pad=1.2)

        self._v = v
        self._ts_v = ts
        self._p_v = ws
        self._a_v = amps
        self._volt_v = self.volts[i0:i1 + 1]
        self._pf_v = self.pfs[i0:i1 + 1]
        self._cum_v = cumd
        self._win_t = win

        self._sync_slider()
        try:
            self.canvas.draw_idle()
        except Exception:
            pass
        self._draw_sel()

    def _sync_slider(self):
        total = self._total()
        span = self.span or total
        if total > 0:
            frac = min(1.0, max(0.05, span / total))
            pos = 1.0 - min(1.0, max(0.0, self.offset / max(1.0, total)))
            if span >= total * 0.98:
                pos = 0.0
        else:
            frac, pos = 1.0, 0.0
        try:
            self.slid.set(pos, frac)
        except Exception:
            pass

    def on_slider(self, pos):
        total = self._total()
        span = self.span or total
        max_off = max(0.0, total - span)
        if not total or max_off <= 0:
            return
        self.offset = min(max(0.0, (1.0 - pos) * max_off), max_off)
        self._redraw()

    def on_scroll(self, event):
        total = self._total()
        up = event.button == 'up'
        factor = ZOOM_IN if up else ZOOM_OUT
        cur = self.span if self.span else (total or 600.0)
        new = max(MIN_SPAN, cur * factor)
        if new >= total * 0.98:
            new = None
        if new == self.span:
            return
        anchor_t = None
        frac = 1.0
        if event.inaxes in (self.ax1, self.ax2) and event.xdata is not None and self._v:
            i = pick_index(self._v, event.xdata)
            anchor_t = self._ts_v[i]
            win0, win1 = self._win_t
            real = max(1.0, (win1 - win0).total_seconds())
            frac = min(1.0, max(0.0, (anchor_t - win0).total_seconds() / real))
        self.span = new
        if new is None:
            self.offset = 0.0
        elif anchor_t is None:
            self.offset = min(self.offset, max(0.0, total - new))
        else:
            new_end = anchor_t + timedelta(seconds=(1.0 - frac) * new)
            off = (self.ts[-1] - new_end).total_seconds()
            self.offset = min(max(0.0, off), max(0.0, total - new))
        self._redraw()

    # ---------- 鼠标
    def on_press(self, event):
        if event.inaxes not in (self.ax1, self.ax2) or event.button != 1:
            return
        self._press = {'x': event.x, 'y': event.y, 'off': self.offset,
                       'moved': False, 'xdata': event.xdata}

    def on_release(self, event):
        press, self._press = self._press, None
        was_drag = self._drag is not None
        self._drag = None
        try:
            self.canvas.get_tk_widget().configure(cursor='')
        except Exception:
            pass
        if was_drag or not press or press['moved'] or not self._v:
            return
        if event.inaxes not in (self.ax1, self.ax2):
            return
        xd = press['xdata'] if press['xdata'] is not None else event.xdata
        if xd is None:
            return
        i = pick_index(self._v, xd)
        t = self._ts_v[i]
        if len(self._sel) != 1:
            self._sel = [t]
        else:
            if abs((t - self._sel[0]).total_seconds()) < 0.5:
                self._sel = [t]
            else:
                self._sel = [self._sel[0], t]
        self._draw_sel()

    def on_motion(self, event):
        if self._press is not None and self._drag is None:
            if (abs(event.x - self._press['x']) > 4
                    or abs(event.y - self._press['y']) > 4):
                self._press['moved'] = True
                if self.span:
                    self._drag = {'x': self._press['x'], 'off': self._press['off']}
                    try:
                        self.canvas.get_tk_widget().configure(cursor='fleur')
                    except Exception:
                        pass
                    self.hide_cursor()
        if self._drag is not None:
            total = self._total()
            try:
                w = max(1.0, self.ax1.bbox.width)
            except Exception:
                w = 600.0
            win0, win1 = self._win_t
            real = max(1.0, (win1 - win0).total_seconds())
            d_sec = (event.x - self._drag['x']) * (real / w)
            max_off = max(0.0, total - (self.span or total))
            self.offset = min(max(0.0, self._drag['off'] + d_sec), max_off)
            self._redraw()
            return
        if event.inaxes not in (self.ax1, self.ax2) or not self._v:
            self.hide_cursor()
            return
        if event.xdata is None:
            return
        i = pick_index(self._v, event.xdata)
        xv = min(max(event.xdata, self._v[0]), self._v[-1])
        self.vline1.set_xdata([xv, xv])
        self.vline2.set_xdata([xv, xv])
        self.mk1.set_data([self._v[i]], [self._p_v[i]])
        self.mk2.set_data([self._v[i]], [self._a_v[i]])
        for art in (self.vline1, self.vline2, self.mk1, self.mk2):
            art.set_visible(True)
        txt = '%s\n功率 %.1f W\n电流 %.3f A\n电压 %.1f V\n功率因数 %.2f\n累计用电 %.3f kWh' % (
            self._ts_v[i].strftime('%m-%d %H:%M:%S'), self._p_v[i], self._a_v[i],
            self._volt_v[i], self._pf_v[i], self._cum_v[i])
        place_ann(self.canvas, self.ann, self.ax1, xv, self._p_v[i], txt)
        try:
            self.canvas.draw_idle()
        except Exception:
            pass

    def hide_cursor(self):
        for art in (self.vline1, self.vline2, self.mk1, self.mk2, self.ann):
            try:
                art.set_visible(False)
            except Exception:
                pass
        try:
            self.canvas.draw_idle()
        except Exception:
            pass

    # ---------- 选段
    def clear_sel(self):
        self._sel = []
        self._draw_sel()

    def _draw_sel(self):
        for art in self._sel_art:
            try:
                art.remove()
            except Exception:
                pass
        self._sel_art = []
        if not self._sel or not self._v:
            try:
                self.lb_sel.configure(text='')
            except Exception:
                pass
            try:
                self.canvas.draw_idle()
            except Exception:
                pass
            return
        idx = []
        for t in self._sel:
            i = bisect.bisect_left(self._ts_v, t)
            i = min(max(i, 0), len(self._ts_v) - 1)
            idx.append(i)
        for i in idx:
            xv = self._v[i]
            for ax in (self.ax1, self.ax2):
                self._sel_art.append(ax.axvline(xv, color=ACC, lw=0.9, ls='-.',
                                                alpha=0.85, zorder=6))
            mk, = self.ax1.plot([xv], [self._p_v[i]], 'o', ms=5, color=ACC, zorder=7)
            self._sel_art.append(mk)
        if len(idx) == 1:
            self.lb_sel.configure(text='起点 %s · 再点一下定终点（Esc 取消）'
                                  % self._ts_v[idx[0]].strftime('%H:%M:%S'))
            self.canvas.draw_idle()
            return
        i0, i1 = sorted(idx)
        self._sel_art.append(self.ax1.axvspan(self._v[i0], self._v[i1],
                                             facecolor=ACC, alpha=0.10, lw=0, zorder=1))
        # 统计用整条数据（i0/i1 是可见窗口内的下标，要换算回全局）
        g0 = self._i0 + i0
        g1 = self._i0 + i1
        dur, avg, kwh, blank = range_stats(self.ts, self.ws, self.es, g0, g1)
        txt = '区间 %s → %s　%s　平均 %.1f W' % (
            self.ts[g0].strftime('%m-%d %H:%M:%S'),
            self.ts[g1].strftime('%H:%M:%S'), fmt_dur(dur), avg)
        if kwh is not None:
            txt += '　用电 %s' % fmt_energy(kwh)
        if blank > GAP_MIN:
            txt += '（含空白 %s）' % fmt_span(blank)
        self.lb_sel.configure(text=txt)
        try:
            self.canvas.draw_idle()
        except Exception:
            pass


# ---------------------------------------------------------------- 记录列表
class RecordList(tk.Toplevel):
    def __init__(self, master, folder):
        super().__init__(master)
        self.folder = folder
        self.title('记录')
        self.configure(bg=BG)
        self.geometry('900x580')
        self.minsize(700, 460)

        head = tk.Frame(self, bg=BG)
        head.pack(fill='x', padx=16, pady=(14, 8))
        tk.Label(head, text='已保存的记录', bg=BG, fg=FG,
                 font=(FONT, 14, 'bold')).pack(side='left')
        self.count_lbl = tk.Label(head, text='', bg=BG, fg=DIM, font=(FONT, 9))
        self.count_lbl.pack(side='right')

        body = tk.Frame(self, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        body.pack(fill='both', expand=True, padx=16, pady=(0, 8))

        st = ttk.Style(self)
        try:
            st.theme_use('clam')
        except Exception:
            pass
        st.configure('Rec.Treeview', background=CARD, fieldbackground=CARD,
                     foreground=FG, rowheight=26, borderwidth=0, font=(FONT, 9))
        st.configure('Rec.Treeview.Heading', background=CARD2, foreground=DIM,
                     borderwidth=0, font=(FONT, 9))
        st.map('Rec.Treeview', background=[('selected', CARD2)],
               foreground=[('selected', ACC)])

        cols = ('name', 'start', 'end', 'dur', 'blank', 'avg', 'energy', 'peak')
        self.tree = ttk.Treeview(body, columns=cols, show='headings',
                                 style='Rec.Treeview', selectmode='browse')
        widths = {'name': 210, 'start': 110, 'end': 110, 'dur': 100,
                  'blank': 80, 'avg': 90, 'energy': 95, 'peak': 80}
        titles = {'name': '名称', 'start': '开始', 'end': '结束', 'dur': '有效时长',
                  'blank': '空白', 'avg': '平均功率', 'energy': '用电量',
                  'peak': '峰值'}
        for c in cols:
            self.tree.heading(c, text=titles[c])
            self.tree.column(c, width=widths[c], anchor='w' if c == 'name' else 'center')
        sb = ttk.Scrollbar(body, orient='vertical', command=self.tree.yview)
        self.tree.configure(yscrollcommand=sb.set)
        self.tree.pack(side='left', fill='both', expand=True, padx=(8, 0), pady=8)
        sb.pack(side='right', fill='y', padx=(0, 8), pady=8)
        self.tree.bind('<Double-1>', lambda e: self.open_sel())

        bar = tk.Frame(self, bg=BG)
        bar.pack(fill='x', padx=16, pady=(0, 14))
        for text, cmd in (('打开', self.open_sel), ('改名', self.rename_sel),
                          ('删除', self.delete_sel), ('刷新', self.refresh)):
            b = tk.Button(bar, text=text, command=cmd, bg=CARD2, fg=FG,
                          activebackground=LINE, activeforeground=FG,
                          relief='flat', bd=0, font=(FONT, 9), padx=16, pady=6,
                          cursor='hand2')
            b.pack(side='left', padx=(0, 8))
        tk.Label(bar, text='双击也能打开', bg=BG, fg=DIM,
                 font=(FONT, 8)).pack(side='right')

        self.refresh()

    def refresh(self):
        for i in self.tree.get_children():
            self.tree.delete(i)
        files = []
        try:
            files = [n for n in os.listdir(self.folder) if n.lower().endswith('.csv')
                     and os.path.splitext(n)[0] != PARKING_NAME]
        except Exception:
            pass
        recs = [scan_record(os.path.join(self.folder, n)) for n in files]
        recs.sort(key=lambda r: r.get('start') or '', reverse=True)
        for r in recs:
            span = 0.0
            try:
                span = (datetime.strptime(r['end'], '%Y-%m-%d %H:%M:%S') -
                        datetime.strptime(r['start'], '%Y-%m-%d %H:%M:%S')).total_seconds()
            except Exception:
                pass
            sampled = r.get('sampled') or 0.0
            blank = max(0.0, span - sampled)
            self.tree.insert('', 'end', iid=r['path'], values=(
                os.path.splitext(os.path.basename(r['path']))[0],
                (r['start'] or '')[5:16].replace('T', ' '),
                (r['end'] or '')[5:16].replace('T', ' '),
                fmt_dur(sampled) if sampled else '--',
                ('%.0f 分' % (blank / 60.0)) if blank > GAP_MIN else '',
                ('%.0f W' % (r.get('avg') or 0.0)) if sampled else '--',
                fmt_energy(r['energy']), '%.0f W' % r['peak']))
        self.count_lbl.configure(text='共 %d 条' % len(recs))

    def _sel(self):
        s = self.tree.selection()
        if not s:
            messagebox.showinfo('提示', '先选中一条记录', parent=self)
            return None
        return s[0]

    def open_sel(self):
        p = self._sel()
        if p:
            RecordDetail(self, p)

    def rename_sel(self):
        p = self._sel()
        if not p:
            return
        old = os.path.splitext(os.path.basename(p))[0]
        name = simpledialog.askstring('改名', '新名称：', initialvalue=old, parent=self)
        if not name:
            return
        name = safe_name(name)
        if not name:
            return
        if name != old:
            name = unique_name(self.folder, name)
            try:
                os.replace(p, os.path.join(self.folder, name + '.csv'))
            except Exception as e:
                messagebox.showerror('改名失败', '文件可能正被占用。\n%s' % e, parent=self)
                return
        self.refresh()

    def delete_sel(self):
        p = self._sel()
        if not p:
            return
        if messagebox.askyesno('删除', '确定删除这条记录？删了就找不回来了。', parent=self):
            try:
                os.remove(p)
            except Exception as e:
                messagebox.showerror('删除失败', str(e), parent=self)
            self.refresh()


# ---------------------------------------------------------------- 主窗口
class App(tk.Tk):
    def __init__(self, cfg, offline=False):
        super().__init__()
        self.cfg = cfg
        self.offline = offline
        self.samples = []
        self.lock = threading.Lock()
        self.dev = {}
        self.records_dir = os.path.join(app_dir(), 'records')
        os.makedirs(self.records_dir, exist_ok=True)
        migrate_old_records(self.records_dir)

        # 打开软件先写「待命」文件，用户点「开始记录」才切到正式记录
        pk = os.path.join(self.records_dir, PARKING_NAME + '.csv')
        try:
            if os.path.exists(pk) and os.path.getsize(pk) > 3 * 1024 * 1024:
                os.remove(pk)       # 待命文件只留最近的，别无限长
        except Exception:
            pass
        self.parking = RecordWriter(self.records_dir, PARKING_NAME)
        self.record = None
        self.holder = Holder(self.parking)
        self.recording = False
        self.rec_sampled0 = 0.0     # 续写时旧记录已有的有效采样秒数
        self.rec_start = None
        self.rec_e0 = None
        self.rec_gap0 = 0.0
        self._drag = None
        self._gap_art = []
        self._time_labels = []
        self._vis_real = (0.0, 1.0)
        self._last_draw = 0.0

        self.interval = float(cfg.get('interval') or 1.0)
        if 'span' in cfg:
            self.span = (cfg.get('span') or None)      # 0 / None 都表示「全部」
        else:
            self.span = 300
        if self.span and self.span < MIN_SPAN:
            self.span = MIN_SPAN
        self.offset = 0.0
        self.paused = False
        self.sampler = None
        self.hide_before = None
        self._avg_w = None

        self.title('%s · 王杰出品，必属精品' % APP_NAME)
        self.configure(bg=BG)
        try:
            ico = os.path.join(res_dir(), 'app.ico')
            if os.path.exists(ico):
                self.iconbitmap(ico)
        except Exception:
            pass
        self.geometry('1220x900')
        self.minsize(1000, 800)

        self._init_style()
        self._build()
        self.protocol('WM_DELETE_WINDOW', self.on_close)
        self.after(300, self._tick)

    # ---------- 外观
    def _init_style(self):
        self.option_add('*TCombobox*Listbox.background', CARD2)
        self.option_add('*TCombobox*Listbox.foreground', FG)
        self.option_add('*TCombobox*Listbox.selectBackground', ACC)
        self.option_add('*TCombobox*Listbox.selectForeground', '#0b1016')
        st = ttk.Style(self)
        try:
            st.theme_use('clam')
        except Exception:
            pass
        st.configure('Dark.TCombobox', fieldbackground=CARD2, background=CARD2,
                     foreground=FG, arrowcolor=FG, bordercolor=LINE,
                     lightcolor=CARD2, darkcolor=CARD2, padding=4)
        st.map('Dark.TCombobox',
               fieldbackground=[('readonly', CARD2)],
               foreground=[('readonly', FG)])

    def _btn(self, parent, text, cmd, primary=False):
        return tk.Button(parent, text=text, command=cmd,
                         bg=(ACC if primary else CARD2),
                         fg=('#07120d' if primary else FG),
                         activebackground=(ACC if primary else LINE),
                         activeforeground=('#07120d' if primary else FG),
                         relief='flat', bd=0, highlightthickness=0,
                         font=(FONT, 9, 'bold' if primary else 'normal'),
                         padx=14, pady=6, cursor='hand2')

    def _kv(self, parent, key, color):
        f = tk.Frame(parent, bg=CARD)
        f.pack(side='left', expand=True, anchor='w')
        tk.Label(f, text=key, bg=CARD, fg=DIM, font=(FONT, 8)).pack(anchor='w')
        v = tk.Label(f, text='--', bg=CARD, fg=color, font=(FONT, 14, 'bold'))
        v.pack(anchor='w')
        return v

    def _kv_small(self, parent, key, row):
        tk.Label(parent, text=key, bg=CARD, fg=DIM,
                 font=(FONT, 8)).grid(row=row, column=0, sticky='w', pady=1)
        v = tk.Label(parent, text='--', bg=CARD, fg=FG, font=(FONT, 9))
        v.grid(row=row, column=1, sticky='e', padx=(12, 0), pady=1)
        parent.columnconfigure(1, weight=1)
        return v

    def _num_card(self, parent, title, unit, color):
        f = tk.Frame(parent, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        f.pack(side='left', fill='x', expand=True, padx=(0, 8))
        tk.Label(f, text=title, bg=CARD, fg=DIM, font=(FONT, 9)).pack(anchor='w', padx=14, pady=(9, 0))
        row = tk.Frame(f, bg=CARD)
        row.pack(anchor='w', padx=14, pady=(1, 10))
        v = tk.Label(row, text='--', bg=CARD, fg=color, font=(FONT, 25, 'bold'))
        v.pack(side='left')
        tk.Label(row, text=unit, bg=CARD, fg=DIM,
                 font=(FONT, 9)).pack(side='left', padx=(6, 0), pady=(9, 0))
        return v

    def _build(self):
        # ---------- 顶栏
        top = tk.Frame(self, bg=BG)
        top.pack(fill='x', padx=18, pady=(14, 6))

        self.btn_conn = self._btn(top, '连接', self.toggle_conn)
        self.btn_conn.configure(width=9)
        self.btn_conn.pack(side='right', pady=(2, 0))

        self.status_lbl = tk.Label(top, text='● 未连接', bg=BG, fg=DIM,
                                   font=(FONT, 9))
        self.status_lbl.pack(side='right', padx=(0, 10), pady=(8, 0))

        self.mac_lbl = tk.Label(top, text=self.cfg.get('mac', ''), bg=BG, fg=DIM,
                                font=('Consolas', 9))
        self.mac_lbl.pack(side='right', padx=(0, 14), pady=(8, 0))

        tk.Label(top, text='电瞳', bg=BG, fg=ACC,
                 font=(FONT, 20, 'bold')).pack(side='left')
        tk.Label(top, text='  WattEye · PC 版', bg=BG, fg=DIM,
                 font=(FONT, 10)).pack(side='left', pady=(8, 0))

        tk.Label(top, text='记录', bg=BG, fg=DIM,
                 font=(FONT, 9)).pack(side='left', padx=(18, 6))
        self.rec_var = tk.StringVar(value=NEW_REC_LABEL)
        self.cb_rec = ttk.Combobox(top, textvariable=self.rec_var, width=16,
                                   state='readonly', style='Dark.TCombobox',
                                   font=(FONT, 9))
        self.cb_rec.pack(side='left', pady=(4, 0))
        self.cb_rec.bind('<<ComboboxSelected>>', self.on_rec_pick)

        self.name_var = tk.StringVar(value=default_name())
        self.name_entry = tk.Entry(top, textvariable=self.name_var, width=16,
                                   bg=CARD2, fg=FG, insertbackground=ACC,
                                   relief='flat', bd=0, font=(FONT, 10),
                                   highlightthickness=1, highlightbackground=LINE,
                                   highlightcolor=ACC)
        self.name_entry.pack(side='left', ipady=4, padx=(6, 0), pady=(5, 0))
        self.name_entry.bind('<Return>', lambda e: self.commit_name())
        self.name_entry.bind('<FocusOut>', lambda e: self.commit_name())

        self.btn_rec = self._btn(top, '开始记录', self.toggle_record, primary=True)
        self.btn_rec.pack(side='left', padx=(6, 0), pady=(2, 0))

        # ---------- 四个大数字
        nums = tk.Frame(self, bg=BG)
        nums.pack(fill='x', padx=18, pady=(4, 5))
        self.v_power = self._num_card(nums, '有功功率', 'W', ACC)
        self.v_volt = self._num_card(nums, '电压', 'V', FG)
        self.v_amp = self._num_card(nums, '电流', 'A', BLUE)
        self.v_pf = self._num_card(nums, '功率因数', 'cosφ', AMBER)

        # ---------- 工具条
        bar1 = tk.Frame(self, bg=BG)
        bar1.pack(fill='x', padx=18, pady=(4, 6))

        self.lb_avg = tk.Label(bar1, text='可见平均 --', bg=BG, fg=ACC,
                               font=(FONT, 10, 'bold'))
        self.lb_avg.pack(side='right', pady=(6, 0))

        self.btn_run = self._btn(bar1, '暂停采样', self.toggle_run, primary=True)
        self.btn_run.pack(side='left')

        tk.Label(bar1, text='间隔', bg=BG, fg=DIM, font=(FONT, 9)).pack(side='left', padx=(14, 6))
        self.cb_interval = ttk.Combobox(bar1, values=INTERVALS, width=5, state='readonly',
                                        style='Dark.TCombobox', font=(FONT, 9))
        self.cb_interval.set('%g' % self.interval)
        self.cb_interval.pack(side='left')
        tk.Label(bar1, text='秒', bg=BG, fg=DIM, font=(FONT, 9)).pack(side='left', padx=(4, 12))
        self.cb_interval.bind('<<ComboboxSelected>>', self.on_interval)

        tk.Frame(bar1, bg=LINE, width=1, height=22).pack(side='left', padx=6)

        self.lb_span = tk.Label(bar1, text='范围 %s' % fmt_span(self.span), bg=BG,
                                fg=FG, font=(FONT, 9))
        self.lb_span.pack(side='left', padx=(4, 8))
        tk.Label(bar1, text='（滚轮缩放 · 按住左键拖动平移）', bg=BG, fg=DIM,
                 font=(FONT, 8)).pack(side='left', padx=(0, 10))

        self._btn(bar1, '回到最新', self.to_latest).pack(side='left', padx=2)
        self.btn_blank = self._btn(bar1, '清空显示', self.toggle_blank)
        self.btn_blank.pack(side='left', padx=(12, 0))

        # ---------- 曲线
        chart = tk.Frame(self, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        chart.pack(fill='both', expand=True, padx=18, pady=(2, 6))
        self.fig = Figure(figsize=(9, 3.4), facecolor=CARD, dpi=100)
        self.ax1 = self.fig.add_subplot(211)
        self.ax2 = self.fig.add_subplot(212, sharex=self.ax1)
        for ax in (self.ax1, self.ax2):
            style_axes(ax)
        self.ax1.set_ylabel('功率 (W)')
        self.ax2.set_ylabel('电流 (A)')
        self.ax1.tick_params(labelbottom=False)
        self.line_w, = self.ax1.plot([], [], lw=1.3, color=RED)
        self.line_a, = self.ax2.plot([], [], lw=1.1, color=BLUE)
        self.vline1 = self.ax1.axvline(0, color=DIM, lw=0.7, ls='--', visible=False)
        self.vline2 = self.ax2.axvline(0, color=DIM, lw=0.7, ls='--', visible=False)
        self.mk1, = self.ax1.plot([], [], 'o', ms=4, color=RED, visible=False)
        self.mk2, = self.ax2.plot([], [], 'o', ms=4, color=BLUE, visible=False)
        self.ann = self.ax1.annotate('', xy=(0, 0), xytext=(12, 14),
                                     textcoords='offset pixels', color=FG,
                                     fontsize=9, visible=False, zorder=20,
                                     annotation_clip=False,
                                     bbox=dict(boxstyle='round,pad=0.45', fc=CARD2,
                                               ec=LINE, alpha=0.96))
        self.fig.tight_layout(pad=1.2)
        self.canvas = FigureCanvasTkAgg(self.fig, master=chart)
        self.canvas.get_tk_widget().configure(bg=CARD, highlightthickness=0)
        self.canvas.get_tk_widget().pack(fill='both', expand=True, padx=6, pady=6)
        self.canvas.mpl_connect('scroll_event', self.on_scroll)
        self.canvas.mpl_connect('motion_notify_event', self.on_motion)
        self.canvas.mpl_connect('button_press_event', self.on_press)
        self.canvas.mpl_connect('button_release_event', self.on_release)
        self.canvas.mpl_connect('axes_leave_event', lambda e: self.hide_cursor())
        self.canvas.get_tk_widget().bind('<Leave>', lambda e: self.hide_cursor())

        # 滑块 + 选段读数（都放在图框内部，不另起边框，保持现在这块面板的整体感）
        self.slid = MiniSlider(chart, self.on_slider, height=16)
        self.slid.pack(fill='x', padx=8, pady=(0, 0))
        info = tk.Frame(chart, bg=CARD)
        info.pack(fill='x', padx=10, pady=(0, 4))
        self.lb_sel = tk.Label(info, text='', bg=CARD, fg=ACC, font=(FONT, 9))
        self.lb_sel.pack(side='left')
        tk.Label(info, text='滚轮缩放（以鼠标为中心）· 左键拖动平移 · 曲线上点两下量区间 · Esc 取消',
                 bg=CARD, fg=DIM, font=(FONT, 8)).pack(side='right')

        self._ts = []
        self._nums = []
        self._pt_p = []
        self._pt_a = []
        self._pt_v = []
        self._pt_pf = []
        self._pt_cum = []
        self._win = None
        self._now = None
        self._sel = []
        self._sel_art = []
        self._press = None
        self._drag = None
        self._last_motion = 0.0
        self._last_draw = 0.0
        self.bind('<Escape>', lambda e: self.clear_sel())

        # ---------- 累计对照 + 设备数据
        bottom = tk.Frame(self, bg=BG)
        bottom.pack(fill='x', padx=18, pady=(0, 6))
        bottom.columnconfigure(0, weight=3)
        bottom.columnconfigure(1, weight=3)
        bottom.columnconfigure(2, weight=2)

        eb = tk.Frame(bottom, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        eb.grid(row=0, column=0, sticky='nsew', padx=(0, 8))
        tk.Label(eb, text='累计电量对照', bg=CARD, fg=DIM,
                 font=(FONT, 9)).pack(anchor='w', padx=14, pady=(9, 2))
        row = tk.Frame(eb, bg=CARD)
        row.pack(fill='x', padx=14, pady=(0, 2))
        self.lb_dev_e = self._kv(row, '设备总电量', FG)
        self.lb_dev_d = self._kv(row, '本次增量·设备', ACC)
        self.lb_my_d = self._kv(row, '本次增量·积分', BLUE)
        self.lb_delta = self._kv(row, '相对偏差', AMBER)
        self.lb_base = tk.Label(eb, text='连接后记基线，偏差 = (积分增量 − 设备增量) ÷ 设备增量',
                                bg=CARD, fg=DIM, font=(FONT, 8))
        self.lb_base.pack(anchor='w', padx=14, pady=(0, 9))

        # ---- 本次记录
        rb = tk.Frame(bottom, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        rb.grid(row=0, column=1, sticky='nsew', padx=(0, 8))
        tk.Label(rb, text='本次记录', bg=CARD, fg=DIM,
                 font=(FONT, 9)).pack(anchor='w', padx=14, pady=(9, 2))
        rrow = tk.Frame(rb, bg=CARD)
        rrow.pack(fill='x', padx=14, pady=(0, 2))
        self.lb_rec_dur = self._kv(rrow, '时长', ACC)
        self.lb_rec_kwh = self._kv(rrow, '总用电量', BLUE)
        self.lb_rec_money = self._kv(rrow, '本次金额', AMBER)
        self.lb_rec_sub = tk.Label(rb, text='未开始记录', bg=CARD, fg=DIM,
                                   font=(FONT, 8))
        self.lb_rec_sub.pack(anchor='w', padx=14, pady=(0, 9))

        db = tk.Frame(bottom, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        db.grid(row=0, column=2, sticky='nsew')
        tk.Label(db, text='设备数据', bg=CARD, fg=DIM,
                 font=(FONT, 9)).pack(anchor='w', padx=14, pady=(9, 2))
        grid = tk.Frame(db, bg=CARD)
        grid.pack(fill='x', padx=14, pady=(0, 8))
        self.d_min = self._kv_small(grid, '累计时长', 0)
        self.d_money = self._kv_small(grid, '累计金额', 1)
        self.d_price = self._kv_small(grid, '电费单价', 2)
        self.d_alarm = self._kv_small(grid, '告警功率', 3)
        self.d_chk = self._kv_small(grid, '帧校验', 4)

        srow = tk.Frame(grid, bg=CARD)
        srow.grid(row=5, column=0, columnspan=2, sticky='ew', pady=(4, 0))
        tk.Label(srow, text='样本', bg=CARD, fg=DIM, font=(FONT, 8)).pack(side='left')
        self.lb_ok = tk.Label(srow, text='0', bg=CARD, fg=ACC, font=(FONT, 9, 'bold'))
        self.lb_ok.pack(side='left', padx=(8, 0))
        tk.Label(srow, text='/', bg=CARD, fg=DIM, font=(FONT, 9)).pack(side='left', padx=3)
        self.lb_fail = tk.Label(srow, text='0', bg=CARD, fg=RED, font=(FONT, 9, 'bold'))
        self.lb_fail.pack(side='left')

        # ---------- 底部按钮
        bar2 = tk.Frame(self, bg=BG)
        bar2.pack(fill='x', padx=18, pady=(0, 14))
        self._btn(bar2, '记录 ›', self.open_records).pack(side='left')
        self._btn(bar2, '导出 CSV', self.export_csv).pack(side='left', padx=8)
        tk.Label(bar2, text='清零：', bg=BG, fg=DIM, font=(FONT, 9)).pack(side='left', padx=(18, 6))
        for kind, name in CLEAR_KINDS:
            self._btn(bar2, name, lambda k=kind: self.do_clear(k)).pack(side='left', padx=3)
        self.lb_ack = tk.Label(bar2, text='', bg=BG, fg=DIM, font=(FONT, 8))
        self.lb_ack.pack(side='right')

        self.refresh_rec_choices()
        self._last_n = -1

    # ---------- 连接
    def toggle_conn(self):
        alive = self.sampler is not None and self.sampler.state in (
            'connecting', 'connected', 'retrying')
        if alive:
            self.sampler.stop()
        else:
            self._connect()

    def _connect(self):
        if self.sampler is not None and self.sampler.state in ('connecting', 'connected', 'retrying'):
            return
        self.sampler = Sampler(self.cfg.get('mac') or meter.MAC, self.interval,
                               self.samples, self.lock, self.dev, self.holder)
        self.sampler.start()
        self.btn_conn.configure(text='连接中…')

    def toggle_run(self):
        if not self.sampler or self.sampler.state not in ('connected', 'connecting', 'retrying'):
            messagebox.showinfo('提示', '先点右上角「连接」。', parent=self)
            return
        if self.paused:
            self.paused = False
            self.sampler.sampling = True
            self.btn_run.configure(text='暂停采样')
        else:
            self.paused = True
            self.sampler.sampling = False
            self.sampler._mark('pause')
            self.btn_run.configure(text='继续采样')

    def on_interval(self, _e=None):
        try:
            self.interval = float(self.cb_interval.get())
        except Exception:
            self.interval = 1.0
        self.cfg['interval'] = self.interval
        save_config(self.cfg)
        if self.sampler:
            self.sampler.interval = max(0.2, self.interval)

    # ---------- 视图
    def _total_seconds(self):
        with self.lock:
            if len(self.samples) < 2:
                return 0.0
            return (self.samples[-1][0] - self.samples[0][0]).total_seconds()

    def _zoom(self, factor, anchor_x=None):
        """缩放。给出 anchor_x（压缩后的横坐标）时以鼠标位置为中心，
        否则以右端（最新）为锚点——这就是以前「每次放大都往右缩」的原因。"""
        total = self._total_seconds()
        cur = self.span if self.span else (total or 600.0)
        new = max(MIN_SPAN, cur * factor)
        if total and new >= total * 0.98:
            new = None
        elif not total and new >= 3600:
            new = None
        if new == self.span:
            return

        win = getattr(self, '_win', None)
        now = getattr(self, '_now', None)
        frac = 1.0
        anchor_t = None
        if anchor_x is not None and win and self._nums:
            i = pick_index(self._nums, anchor_x)
            anchor_t = self._ts[i]
            real = max(1.0, (win[1] - win[0]).total_seconds())
            frac = (anchor_t - win[0]).total_seconds() / real
            frac = min(1.0, max(0.0, frac))

        self.span = new
        self.cfg['span'] = new or 0
        save_config(self.cfg)
        self.lb_span.configure(text='范围 %s' % fmt_span(self.span))

        if new is None or now is None or anchor_t is None:
            self.offset = 0.0 if new is None else min(
                self.offset, max(0.0, total - new))
        else:
            # 让 anchor_t 缩放后仍停在原来的屏幕比例位置
            new_end = anchor_t + timedelta(seconds=(1.0 - frac) * new)
            off = (now - new_end).total_seconds()
            self.offset = min(max(0.0, off), max(0.0, total - new))
        self._last_n = -1
        self._last_off = -1

    def on_scroll(self, event):
        up = event.button == 'up'
        ax = getattr(event, 'inaxes', None)
        if ax in (self.ax1, self.ax2) and event.xdata is not None:
            self._zoom(ZOOM_IN if up else ZOOM_OUT, anchor_x=event.xdata)
        else:
            self._zoom(ZOOM_IN if up else ZOOM_OUT)

    def on_slider(self, pos):
        """滑块：pos=1 贴最右（最新），pos=0 贴最左（最早）。"""
        total = self._total_seconds()
        if not total:
            return
        span = self.span or total
        max_off = max(0.0, total - span)
        if max_off <= 0:
            return
        self.offset = min(max(0.0, (1.0 - pos) * max_off), max_off)
        self._last_n = -1
        self._last_off = -1
        self._last_draw = 0.0
        self._draw()

    def pan(self, frac):
        total = self._total_seconds()
        step = (self.span or total or 600.0) * abs(frac)
        if frac > 0:
            self.offset = min(self.offset + step, max(0.0, total - (self.span or total)))
        else:
            self.offset = max(0.0, self.offset - step)
        self._last_n = -1
        self._last_off = -1

    def to_latest(self):
        self.offset = 0.0
        self._last_n = -1
        self._last_off = -1

    def toggle_blank(self):
        if self.hide_before is None:
            with self.lock:
                if self.samples:
                    self.hide_before = self.samples[-1][0]
            self.btn_blank.configure(text='恢复显示')
            self.offset = 0.0
        else:
            self.hide_before = None
            self.btn_blank.configure(text='清空显示')
        self._last_n = -1
        self._last_off = -1

    # ---------- 定时刷新
    def _tick(self):
        try:
            self._update_conn_ui()
            self._drain_results()
            self._update_numbers()
            self._draw()
        except Exception:
            log_error('tick: %s' % traceback.format_exc())
        self.after(400, self._tick)

    def _update_conn_ui(self):
        st = self.sampler.state if self.sampler else None
        if st is None or st == 'stopped':
            self.btn_conn.configure(text='连接', bg=CARD2, fg=FG,
                                    activebackground=LINE)
            self.status_lbl.configure(text='● 未连接' if st is None else '● 已断开', fg=DIM)
        elif st == 'connecting':
            self.btn_conn.configure(text='断开', bg=CARD2, fg=AMBER,
                                    activebackground=LINE)
            self.status_lbl.configure(text='● 连接中…', fg=AMBER)
        elif st == 'connected':
            self.btn_conn.configure(text='断开连接', bg=CARD2, fg=RED,
                                    activebackground=LINE)
            self.status_lbl.configure(text='● 已连接', fg=ACC)
        elif st == 'retrying':
            self.btn_conn.configure(text='断开', bg=CARD2, fg=AMBER,
                                    activebackground=LINE)
            self.status_lbl.configure(
                text='● 重连中 %d/%d' % (self.sampler.retries, Sampler.MAX_RETRY), fg=AMBER)

    def _drain_results(self):
        if not self.sampler:
            return
        while True:
            try:
                kind, which, payload = self.sampler.results.get_nowait()
            except queue.Empty:
                break
            if kind == 'err':
                messagebox.showerror('清零失败', payload, parent=self)
                continue
            name = CLEAR_NAME.get(which, '')
            if payload is None:
                self.lb_ack.configure(text='%s 已发送，未收到应答' % name, fg=AMBER)
                continue
            a = meter.decode_ack(payload)
            if a:
                txt = '%s 完成：时长 %d 分 / 金额 %.2f 元 / 校验%s' % (
                    name, a['minutes'], a['money_cents'] / 100.0,
                    '✓' if a['chk_ok'] else '✗')
                self.lb_ack.configure(text=txt, fg=(ACC if a['chk_ok'] else AMBER))
            else:
                self.lb_ack.configure(text='%s 应答格式异常' % name, fg=AMBER)

    def _update_numbers(self):
        with self.lock:
            last = self.samples[-1] if self.samples else None
            dev = dict(self.dev)
        if self.sampler:
            self.lb_ok.configure(text='%d' % self.sampler.ok_count)
            self.lb_fail.configure(text='%d' % self.sampler.fail_count)
        else:
            self.lb_ok.configure(text='0')
            self.lb_fail.configure(text='0')

        if last:
            _t, p, a, v, pf, _cum = last[:6]
            self.v_power.configure(text='%.1f' % p)
            self.v_volt.configure(text='%.1f' % v)
            self.v_amp.configure(text='%.3f' % a)
            self.v_pf.configure(text='%.2f' % pf if pf else '--')

        e = dev.get('energy')
        base = dev.get('base_e')
        dd = dev.get('delta_dev')
        dm = dev.get('delta_my')
        gap_e = dev.get('gap_e') or 0.0
        self.lb_dev_e.configure(text=fmt_energy(e))
        self.lb_dev_d.configure(text=fmt_energy(dd) if dd is not None else '--')
        self.lb_my_d.configure(text=fmt_energy(dm) if dm is not None else '--')
        # 偏差只比「软件在记的那段」：设备增量里要扣掉空白段设备自己耗的电
        if dd is not None and dm is not None and (dd - gap_e) >= 0.01:
            ratio = (dm - (dd - gap_e)) / (dd - gap_e) * 100.0
            self.lb_delta.configure(text='%+.1f%%' % ratio,
                                    fg=(ACC if abs(ratio) < 8 else AMBER))
        elif dd is not None and gap_e > 0.01 and dd <= gap_e:
            self.lb_delta.configure(text='—（增量都在空白段）', fg=DIM)
        else:
            self.lb_delta.configure(text='—', fg=DIM)

        if base is not None:
            tag = '基线 %.2f kWh（连接时）' % base
            if gap_e > 0.005:
                tag += '　·　空白段设备自耗 %.3f kWh' % gap_e
            if dev.get('rebased'):
                tag += '　·　检测到清零，已重新起算'
            self.lb_base.configure(text=tag)
        else:
            self.lb_base.configure(text='连接后记基线，偏差 = (积分增量 − 设备增量) ÷ 设备增量（空白段扣除）')

        self._update_rec_card(dev)

        if dev.get('minutes') is not None:
            mins = int(dev.get('minutes') or 0)
            h, m = divmod(mins, 60)
            self.d_min.configure(text=('%d h %02d m' % (h, m)) if h else ('%d 分' % m))
        if dev.get('money') is not None:
            self.d_money.configure(text='%.2f 元' % (dev.get('money') or 0.0))
        if dev.get('price') is not None:
            self.d_price.configure(text='%.2f 元/度' % (dev.get('price') or 0.0))
        if dev.get('alarm') is not None:
            self.d_alarm.configure(text='%d W' % (dev.get('alarm') or 0))
        if 'chk' in dev:
            ok = dev.get('chk')
            self.d_chk.configure(text='通过' if ok else '不符',
                                 fg=(ACC if ok else RED))

    def _update_rec_card(self, dev):
        """「本次记录」卡：时长只算有效采样；电量/金额都按设备电量差算（含空白段）。"""
        if not self.recording:
            sec = 0.0
            now = time.time()
            if now - getattr(self, '_park_t', 0) > 1.5:      # 待命文件别每 0.4 秒扫一遍
                self._park_t = now
                try:
                    if self.parking.path and os.path.exists(self.parking.path):
                        self._park_sec = scan_record(self.parking.path).get('sampled') or 0.0
                except Exception:
                    self._park_sec = 0.0
            sec = getattr(self, '_park_sec', 0.0)
            self.lb_rec_dur.configure(text=fmt_dur(sec) if sec >= 1 else '--')
            self.lb_rec_money.configure(text='--')
            self.lb_rec_kwh.configure(text='--')
            self.lb_rec_sub.configure(
                text='未开始记录 · 待命 %.0f 分（点「开始记录」才计入）' % (sec / 60.0),
                fg=DIM)
            return

        e_now = dev.get('energy')
        if self.rec_e0 is None and e_now is not None:
            self.rec_e0 = e_now
        if self.rec_start is None and self.samples:
            self.rec_start = self.samples[-1][0]
        sampled = self.rec_sampled0 + (self.sampler.rec_sec if self.sampler else 0.0)
        self.lb_rec_dur.configure(text=fmt_dur(sampled) if sampled >= 1 else '--')

        # 设备电量差 = 老记录那段 + 中间空白段 + 新记录那段，三段一起算
        price = dev.get('price')
        delta = None
        if e_now is not None and self.rec_e0 is not None:
            delta = max(0.0, e_now - self.rec_e0)
        if delta is not None:
            self.lb_rec_kwh.configure(text=fmt_energy(delta))
            if price:
                self.lb_rec_money.configure(text='%.2f 元' % (delta * price))
            else:
                self.lb_rec_money.configure(text='--')
        else:
            self.lb_rec_kwh.configure(text='--')
            self.lb_rec_money.configure(text='--')

        if self.rec_start is not None:
            span = (datetime.now() - self.rec_start).total_seconds()
            blank = max(0.0, span - sampled)
            txt = '起 %s · 跨度 %s' % (self.rec_start.strftime('%m-%d %H:%M'), fmt_span(span))
            if blank > GAP_MIN:
                txt += ' · 空白 %s' % fmt_span(blank)
            txt += ' · 电量含空白'
            self.lb_rec_sub.configure(text=txt, fg=DIM)

    def _draw(self):
        with self.lock:
            data = list(self.samples)
        if self.hide_before is not None:
            data = [d for d in data if d[0] >= self.hide_before]
        if not data:
            return
        if (len(data) == getattr(self, '_last_n', -1)
                and self.offset == getattr(self, '_last_off', 0)
                and self.span == getattr(self, '_last_span', 'x')
                and self.hide_before == getattr(self, '_last_hb', None)):
            return
        self._last_n = len(data)
        self._last_off = self.offset
        self._last_span = self.span
        self._last_hb = self.hide_before

        now = data[-1][0]
        end = now - timedelta(seconds=self.offset)
        if self.span:
            start = end - timedelta(seconds=self.span)
            # 刚连上只有十几秒数据时, 不要把点挤在最右边
            if self.offset == 0 and (now - data[0][0]).total_seconds() < self.span:
                start = data[0][0]
        else:
            start = data[0][0]
            end = now
        pts = [d for d in data if start <= d[0] <= end]
        if not pts:
            return

        ts = [d[0] for d in pts]
        ws = [d[1] for d in pts]
        amps = [d[2] for d in pts]
        es = [d[6] if len(d) > 6 else None for d in pts]

        # 空白段压成窄条，横坐标用「虚拟秒数」
        v, gaps = gap_layout(ts)
        # 空白处把曲线断开：分段拼接，段与段之间插 NaN
        xs, yw, ya = [], [], []
        seg_start = 0
        for (_v0, _v1, _d, _i0, i1) in gaps:
            for i in range(seg_start, i1):
                xs.append(v[i])
                yw.append(ws[i])
                ya.append(amps[i])
            xs.append(float('nan'))
            yw.append(float('nan'))
            ya.append(float('nan'))
            seg_start = i1
        for i in range(seg_start, len(v)):
            xs.append(v[i])
            yw.append(ws[i])
            ya.append(amps[i])
        self.line_w.set_data(xs, yw)
        self.line_a.set_data(xs, ya)

        span_s = max(1.0, (end - start).total_seconds())
        pad = max(1.0, v[-1] * 0.02)
        self.ax1.set_xlim(v[0], v[-1] + pad)
        self.ax1.set_ylim(0, max((max(ws) if ws else 10) * 1.25, 50))
        self.ax2.set_ylim(0, max((max(amps) if amps else 1) * 1.35, 0.5))

        # 空白带
        for art in self._gap_art:
            try:
                art.remove()
            except Exception:
                pass
        self._gap_art = []
        vw = max(1.0, v[-1] - v[0])
        for (v0, v1, dur, i0, i1) in gaps:
            for ax in (self.ax1, self.ax2):
                p = ax.axvspan(v0, v1, facecolor='#2b3746', alpha=0.55,
                               lw=0, zorder=0)
                self._gap_art.append(p)
            w = v1 - v0
            if w / vw < 0.03 or w < 26:
                continue
            e0 = es[i0]
            e1 = es[i1]
            lbl = '无记录 %s' % fmt_dur(dur)
            if e0 is not None and e1 is not None and e1 >= e0:
                lbl += '\n设备 +%.2f kWh' % (e1 - e0)
            t = self.ax1.text((v0 + v1) / 2.0, 0.94, lbl,
                              transform=self.ax1.get_xaxis_transform(),
                              ha='center', va='top', color=DIM, fontsize=7.5,
                              zorder=5, linespacing=1.25)
            self._gap_art.append(t)

        # 横坐标刻度：在虚拟坐标上均分，标签取最近的真实时间
        if span_s <= 120:
            fmt = '%H:%M:%S'
        elif span_s <= 21600:
            fmt = '%H:%M'
        else:
            fmt = '%m-%d %H:%M'
        pos, labels = [], []
        n_tick = 6
        last_x = None
        for k in range(n_tick + 1):
            xv = v[0] + (v[-1] - v[0]) * k / float(n_tick)
            i = bisect.bisect_left(v, xv)
            i = min(max(i, 0), len(v) - 1)
            lb = ts[i].strftime(fmt)
            if last_x is not None and (v[i] - last_x) < (v[-1] - v[0]) * 0.11:
                continue        # 挤在一起就不写，免得两条标签叠字
            if labels and labels[-1] == lb:
                continue
            pos.append(v[i])
            labels.append(lb)
            last_x = v[i]
        self.ax2.set_xticks(pos)
        self.ax2.set_xticklabels(labels)

        # 平均功率：只算有采样的那段（空白不进分母）
        area = 0.0
        dur = 0.0
        for i in range(1, len(pts)):
            dt = (ts[i] - ts[i - 1]).total_seconds()
            if 0 < dt <= GAP_MIN:
                area += (ws[i] + ws[i - 1]) / 2.0 * dt
                dur += dt
        blank = sum(g[2] for g in gaps)
        if dur > 0:
            self._avg_w = area / dur
            txt = '可见平均 %.1f W' % self._avg_w
            if blank > GAP_MIN:
                txt += '　（空白 %s 不计）' % fmt_span(blank)
            self.lb_avg.configure(text=txt)
        else:
            self.lb_avg.configure(text='可见平均 --')

        # 游标缓存（虚拟坐标）
        self._ts = ts
        self._nums = v
        self._vis_real = (start, end)
        self._pt_p = ws
        self._pt_a = amps
        self._pt_v = [d[3] for d in pts]
        self._pt_pf = [d[4] for d in pts]
        self._es_pt = es
        # 累计读数也用设备电量差，基准取整条数据的第一帧，平移不会跳
        es_all = [d[6] if len(d) > 6 else None for d in data]
        base_all = next((x for x in es_all if x is not None), None)
        if base_all is not None:
            self._pt_cum = [max(0.0, (x if x is not None else base_all) - base_all)
                            for x in es]
        else:
            self._pt_cum = [d[5] for d in pts]

        self._win = (start, end)
        self._now = now
        self._data0 = data[0][0]
        self._sync_slider()

        try:
            self.canvas.draw_idle()
        except Exception:
            pass
        # 选区画在曲线之上，重画后再补一次（每次 _draw 都重建，避免残留）
        self._draw_sel()

    def _sync_slider(self):
        total = self._total_seconds()
        span = self.span or total
        if total > 0:
            frac = min(1.0, max(0.05, span / total))
            pos = 1.0 - min(1.0, max(0.0, self.offset / max(1.0, total)))
            if span >= total * 0.98:
                pos = 0.0
        else:
            frac, pos = 1.0, 0.0
        try:
            self.slid.set(pos, frac)
        except Exception:
            pass

    # ---------- 选段测量（曲线上点两下）
    def clear_sel(self):
        self._sel = []
        for art in self._sel_art:
            try:
                art.remove()
            except Exception:
                pass
        self._sel_art = []
        try:
            self.lb_sel.configure(text='')
        except Exception:
            pass
        try:
            self.canvas.draw_idle()
        except Exception:
            pass

    def _draw_sel(self):
        for art in self._sel_art:
            try:
                art.remove()
            except Exception:
                pass
        self._sel_art = []
        if not self._sel or not self._ts:
            return
        idx = []
        for t in self._sel:
            i = bisect.bisect_left(self._ts, t)
            i = min(max(i, 0), len(self._ts) - 1)
            idx.append(i)
        for i in idx:
            xv = self._nums[i]
            for ax, y in ((self.ax1, self._pt_p[i]), (self.ax2, self._pt_a[i])):
                ln = ax.axvline(xv, color=ACC, lw=0.9, ls='-.', alpha=0.85, zorder=6)
                self._sel_art.append(ln)
            mk, = self.ax1.plot([xv], [self._pt_p[i]], 'o', ms=5, color=ACC,
                                zorder=7)
            self._sel_art.append(mk)
        if len(idx) == 1:
            try:
                self.lb_sel.configure(text='起点 %s · 再点一下定终点（Esc 取消）'
                                      % self._ts[idx[0]].strftime('%H:%M:%S'))
            except Exception:
                pass
            return
        i0, i1 = idx
        if i1 < i0:
            i0, i1 = i1, i0
        band = self.ax1.axvspan(self._nums[i0], self._nums[i1],
                                facecolor=ACC, alpha=0.10, lw=0, zorder=1)
        self._sel_art.append(band)
        dur, avg, kwh, blank = range_stats(self._ts, self._pt_p, self._es_pt, i0, i1)
        txt = '区间 %s → %s　%s　平均 %.1f W' % (
            self._ts[i0].strftime('%m-%d %H:%M:%S'),
            self._ts[i1].strftime('%H:%M:%S'), fmt_dur(dur), avg)
        if kwh is not None:
            txt += '　用电 %s' % fmt_energy(kwh)
        if blank > GAP_MIN:
            txt += '（含空白 %s）' % fmt_span(blank)
        try:
            self.lb_sel.configure(text=txt)
        except Exception:
            pass
        try:
            self.canvas.draw_idle()
        except Exception:
            pass

    # ---------- 游标 / 拖动 / 选段
    def on_press(self, event):
        if event.inaxes not in (self.ax1, self.ax2) or event.button != 1:
            return
        # 先记下按下点：移动超过 4 px 才算拖动，否则松手时当「点击选点」
        self._press = {'x': event.x, 'y': event.y, 'off': self.offset,
                       'moved': False, 'xdata': event.xdata}
        total = self._total_seconds()
        self._draggable = bool(self.span and total
                               and (self.span or 0) < total * 0.98)

    def on_release(self, event):
        press, self._press = self._press, None
        was_drag = self._drag is not None
        self._drag = None
        try:
            self.canvas.get_tk_widget().configure(cursor='')
        except Exception:
            pass
        if was_drag or not press or press['moved']:
            return
        # 点击：取最近的点做选段
        if event.inaxes not in (self.ax1, self.ax2) or len(self._nums) == 0:
            return
        xd = press['xdata'] if press['xdata'] is not None else (
            event.xdata if event.xdata is not None else None)
        if xd is None:
            return
        i = pick_index(self._nums, xd)
        t = self._ts[i]
        if len(self._sel) != 1:
            self._sel = [t]
        else:
            if abs((t - self._sel[0]).total_seconds()) < 0.5:
                self._sel = [t]
            else:
                self._sel = [self._sel[0], t]
        self._draw_sel()

    def on_motion(self, event):
        if self._press is not None and self._drag is None:
            if abs(event.x - self._press['x']) > 4 or abs(event.y - self._press['y']) > 4:
                self._press['moved'] = True
                if getattr(self, '_draggable', False):
                    self._drag = {'x': self._press['x'], 'off': self._press['off']}
                    try:
                        self.canvas.get_tk_widget().configure(cursor='fleur')
                    except Exception:
                        pass
                    self.hide_cursor()
        if self._drag is not None:
            total = self._total_seconds()
            if not total:
                return
            try:
                w = max(1.0, self.ax1.bbox.width)
            except Exception:
                w = 600.0
            start, end = self._vis_real
            real_span = max(1.0, (end - start).total_seconds())
            d_sec = (event.x - self._drag['x']) * (real_span / w)
            max_off = max(0.0, total - (self.span or total))
            self.offset = min(max(0.0, self._drag['off'] + d_sec), max_off)
            now = time.time()
            if now - self._last_draw > 0.04:
                self._last_draw = now
                self._last_n = -1
                self._draw()
            return
        if event.inaxes not in (self.ax1, self.ax2) or len(self._nums) == 0:
            self.hide_cursor()
            return
        if event.xdata is None:
            return
        x = event.xdata
        i = pick_index(self._nums, x)

        t = self._ts[i]
        # 竖线跟着鼠标走（夹在数据范围内），读数取最近的点
        xv = min(max(x, self._nums[0]), self._nums[-1])
        self.vline1.set_xdata([xv, xv])
        self.vline2.set_xdata([xv, xv])
        self.mk1.set_data([self._nums[i]], [self._pt_p[i]])
        self.mk2.set_data([self._nums[i]], [self._pt_a[i]])
        for art in (self.vline1, self.vline2, self.mk1, self.mk2):
            art.set_visible(True)

        txt = '%s\n功率 %.1f W\n电流 %.3f A\n电压 %.1f V\n功率因数 %.2f\n累计用电 %.3f kWh' % (
            t.strftime('%H:%M:%S'), self._pt_p[i], self._pt_a[i],
            self._pt_v[i], self._pt_pf[i], self._pt_cum[i])
        self._place_ann(xv, i, txt)

        now = time.time()
        if now - self._last_motion > 0.05:
            self._last_motion = now
            try:
                self.canvas.draw_idle()
            except Exception:
                pass

    def _place_ann(self, xv, i, txt):
        place_ann(self.canvas, self.ann, self.ax1, xv, self._pt_p[i], txt)

    def hide_cursor(self):
        changed = False
        for art in (self.vline1, self.vline2, self.mk1, self.mk2, self.ann):
            if art.get_visible():
                art.set_visible(False)
                changed = True
        if changed:
            try:
                self.canvas.draw_idle()
            except Exception:
                pass

    # ---------- 记录
    def refresh_rec_choices(self):
        """下拉里的顺序按「记录第一条数据的时间」排，新的在上面。

        以前是按文件名排的，于是 12_11_20_55 会排在 12-12 前面，看着像乱序。
        """
        recs = []
        try:
            for n in os.listdir(self.records_dir):
                if not n.lower().endswith('.csv'):
                    continue
                name = os.path.splitext(n)[0]
                if name == PARKING_NAME:
                    continue
                p = os.path.join(self.records_dir, n)
                t = first_time(p)
                recs.append((t or datetime(1970, 1, 1), name))
        except Exception:
            pass
        recs.sort(key=lambda x: (x[0], x[1]), reverse=True)
        names = [r[1] for r in recs]
        vals = [NEW_REC_LABEL] + names
        try:
            self.cb_rec.configure(values=vals)
        except Exception:
            pass
        if self.rec_var.get() not in vals:
            self.rec_var.set(NEW_REC_LABEL)

    def on_rec_pick(self, _e=None):
        pick = self.rec_var.get()
        if pick and pick != NEW_REC_LABEL:
            self.name_var.set(pick)

    def toggle_record(self):
        if self.recording:
            self.stop_recording()
        else:
            self.start_recording()

    def start_recording(self):
        if self.recording:
            return
        pick = self.rec_var.get()
        meta = None
        if not pick or pick == NEW_REC_LABEL:
            base = safe_name(self.name_var.get()) or default_name()
            if base == PARKING_NAME:
                base = default_name()
            name = unique_name(self.records_dir, base)
            path = os.path.join(self.records_dir, name + '.csv')
            rec = RecordWriter(self.records_dir, name)
            self.rec_sampled0 = 0.0
        else:
            name = pick
            path = os.path.join(self.records_dir, name + '.csv')
            if not os.path.exists(path):
                messagebox.showwarning('找不到记录', '这条记录的文件不见了：\n%s' % path,
                                       parent=self)
                self.refresh_rec_choices()
                return
            meta = scan_record(path)
            rec = RecordWriter(self.records_dir, name)
            self.rec_sampled0 = meta.get('sampled') or 0.0

        # 续写：把旧记录的点铺回曲线，否则画面上只剩新数据，之前的空白段也看不见
        if meta is not None:
            old = load_samples(path)
            with self.lock:
                self.samples[:] = old
            self._hist = True
            if old and self.sampler:
                self.sampler.cum = old[-1][5] or 0.0
                self.sampler.base_cum = self.sampler.cum
            self.lb_ack.configure(
                text='已载入旧记录 %d 点，接着往下画' % len(old), fg=DIM)
            # 续写时默认看「全部」，否则画面只剩最近几分钟，旧数据像没加载
            # （只改本次视图，不写进 config，免得以后每次启动都变「全部」）
            self.span = None
            self.offset = 0.0
            try:
                self.lb_span.configure(text='范围 全部')
            except Exception:
                pass
        elif getattr(self, '_hist', False):
            # 从「续写」切回「新建」：画布清空，免得新旧两条记录混在一张图上
            with self.lock:
                self.samples.clear()
            self._hist = False
            if self.sampler:
                self.sampler.cum = 0.0
                self.sampler.base_cum = 0.0
        self.record = rec
        self.holder.rec = rec
        try:
            rec.touch()
        except Exception as e:
            log_error('touch record: %r' % (e,))
        self.recording = True
        self.name_var.set(name)
        self.rec_e0 = (meta or {}).get('e0')
        self.rec_start = None
        if meta and meta.get('start'):
            try:
                self.rec_start = datetime.strptime(meta['start'], '%Y-%m-%d %H:%M:%S')
            except Exception:
                self.rec_start = None
        if self.sampler:
            self.sampler.rec_sec = 0.0
            self.sampler.gap_e = self.rec_gap0 = (meta or {}).get('gap_kwh', 0.0) or 0.0
            self.sampler.gap_seed = (meta or {}).get('elast')
        self.btn_rec.configure(text='停止记录', bg=RED, fg='#160b0b',
                               activebackground=RED)
        self.lb_rec_sub.configure(text='正在写入 %s.csv · 自动保存' % name, fg=ACC)
        self.lb_ack.configure(text='已开始记录 → %s' % name, fg=DIM)
        self._last_n = -1

    def stop_recording(self):
        if not self.recording:
            return
        self.recording = False
        self.holder.rec = self.parking
        try:
            if self.record:
                self.record.close()
        except Exception:
            pass
        self.record = None
        self.btn_rec.configure(text='开始记录', bg=ACC, fg='#07120d',
                               activebackground=ACC)
        self.lb_rec_sub.configure(text='已停止 · 再点「开始记录」可续写或新建', fg=DIM)
        self.lb_ack.configure(text='已停止记录', fg=DIM)
        self.refresh_rec_choices()
        self._last_n = -1

    def commit_name(self):
        raw = self.name_var.get()
        name = safe_name(raw)
        if not name or name == PARKING_NAME:
            name = default_name()
        if not self.recording or not self.record:
            # 还没开始记录：这里只是暂存名字，等点「开始记录」才建文件
            if self.name_var.get() != name:
                self.name_var.set(name)
            return
        if name == self.record.name:
            if raw != name:
                self.name_var.set(name)
            return
        name = unique_name(self.records_dir, name)
        try:
            self.record.rename(name)
            self.name_var.set(name)
            self.lb_rec_sub.configure(text='正在写入 %s.csv · 自动保存' % name, fg=ACC)
        except Exception as e:
            messagebox.showerror('改名失败', '文件可能正被占用，稍后再试。\n%s' % e, parent=self)
            self.name_var.set(self.record.name)

    def open_records(self):
        w = RecordList(self, self.records_dir)
        w.transient(self)
        w.bind('<Destroy>', lambda e: self.refresh_rec_choices())

    def export_csv(self):
        # 正在记录就导当前这条；否则导下拉框选中的那条，没选就导「待命」
        src = None
        label = ''
        if self.recording and self.record is not None:
            src = self.record.path
            label = self.record.name
            if src is None:
                path = os.path.join(self.records_dir, self.record.name + '.csv')
                src = path if os.path.exists(path) else None
        else:
            pick = self.rec_var.get()
            if pick and pick != NEW_REC_LABEL:
                p = os.path.join(self.records_dir, pick + '.csv')
                if os.path.exists(p):
                    src, label = p, pick
        if not src or not os.path.exists(src):
            messagebox.showinfo('提示', '还没有可导出的数据：先在顶栏选一条记录，或点「开始记录」。',
                                parent=self)
            return
        dst = filedialog.asksaveasfilename(
            parent=self, title='导出 CSV', defaultextension='.csv',
            initialfile=(label or 'record') + '.csv',
            filetypes=[('CSV 文件', '*.csv')])
        if not dst:
            return
        try:
            shutil.copyfile(src, dst)
            messagebox.showinfo('导出完成', '已保存到\n%s' % dst, parent=self)
        except Exception as e:
            messagebox.showerror('导出失败', str(e), parent=self)

    def do_clear(self, kind):
        name = CLEAR_NAME[kind]
        if not self.sampler or self.sampler.state != 'connected':
            messagebox.showwarning('未连接', '先连接设备再清零。', parent=self)
            return
        extra = '\n\n注意：清零不可撤销。' if kind in ('energy', 'all') else ''
        if not messagebox.askyesno('确认', '确定执行%s？%s' % (name, extra), parent=self):
            return
        self.sampler.cmds.put(kind)
        self.lb_ack.configure(text='%s 已发送，等待应答…' % name, fg=DIM)

    # ---------- 关闭
    def on_close(self):
        if self.sampler:
            self.sampler.stop()
        try:
            self.commit_name()
        except Exception:
            pass
        try:
            if self.record:
                self.record.close()
        except Exception:
            pass
        try:
            self.parking.close()
        except Exception:
            pass
        self.destroy()

    def shutdown(self):
        if self.sampler:
            self.sampler.stop()
        try:
            if self.record:
                self.record.close()
        except Exception:
            pass
        try:
            self.parking.close()
        except Exception:
            pass


# ---------------------------------------------------------------- 入口
def main():
    argv = sys.argv[1:]
    selftest = '--selftest' in argv

    if '--selftest-ble' in argv:
        from bleak import BleakScanner

        async def _scan():
            return await BleakScanner.discover(timeout=6.0)
        try:
            devs = asyncio.run(_scan())
            print('[ble] ok, found %d: %s' % (
                len(devs), [(d.name or '?') + '/' + d.address for d in devs][:10]))
            sys.exit(0)
        except Exception as e:
            print('[ble] FAIL %r' % (e,))
            sys.exit(2)

    if sys.platform == 'win32':
        try:
            import ctypes
            ctypes.windll.shcore.SetProcessDpiAwareness(1)
        except Exception:
            pass

    cfg = load_config()
    for i, a in enumerate(argv):
        if a == '--mac' and i + 1 < len(argv):
            cfg['mac'] = argv[i + 1]
            save_config(cfg)

    if '--selftest-read' in argv:
        async def _one():
            buf = bytearray()

            def _n(_c, data):
                buf.extend(data)

            async with BleakClient(cfg.get('mac') or meter.MAC, timeout=15.0) as cli:
                await cli.start_notify(meter.UUID_TX, _n)
                await cli.write_gatt_char(meter.UUID_RX, meter.build(meter.CMD),
                                          response=False)
                t0 = time.time()
                while time.time() - t0 < 5.0:
                    await asyncio.sleep(0.05)
                    for pl, _c, ok in meter.parse_frames(meter.bx(bytes(buf))):
                        if ok and len(pl) == 32:
                            return meter.unmask(pl)
            return None
        try:
            payload = asyncio.run(_one())
        except Exception as e:
            print('[read] FAIL %r' % (e,))
            sys.exit(2)
        if payload is None:
            print('[read] FAIL 无有效帧')
            sys.exit(3)
        f = meter.known_fields(payload)
        print('[read] ok  P=%.1fW V=%.1fV I=%.3fA pf=%.2f E=%.2fkWh min=%d money=%.2f chk=%s'
              % (f['power'], f['volt'], f['amp'], f['pf'], f['energy_kwh'],
                 f['minutes'], f['money'], meter.chk_ok(payload)))
        print('[read] raw %s' % payload.hex(' '))
        sys.exit(0)

    def hook(exc_type, exc, tb):
        log_error(''.join(traceback.format_exception(exc_type, exc, tb)))
        try:
            messagebox.showerror('出错', '%s: %s\n\n详情见 error.log' % (exc_type.__name__, exc))
        except Exception:
            pass
    sys.excepthook = hook

    app = App(cfg, offline=selftest)
    if selftest:
        app.withdraw()
        app.after(1500, lambda: (app.shutdown(), app.destroy()))
        print('[selftest] UI built ok, ver %s' % APP_VER)
    app.mainloop()
    if selftest:
        print('[selftest] exit ok')


if __name__ == '__main__':
    main()