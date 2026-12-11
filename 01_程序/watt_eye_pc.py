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
APP_VER = '1.1'

INTERVALS = ['0.5', '1', '2', '3', '5', '10', '30', '60']
CLEAR_KINDS = [('money', '金额清零'), ('time', '时间清零'),
               ('energy', '电量清零'), ('all', '全部清零')]
CLEAR_NAME = dict(CLEAR_KINDS)

MIN_SPAN = 60.0          # 横坐标最小 1 分钟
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
        if self._prev_t is not None:
            dt = (now - self._prev_t).total_seconds()
            if 0 < dt < 3600:
                self.cum += (self._prev_p + p) / 2.0 * dt / 3.6e6
        self._prev_t, self._prev_p = now, p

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
                                 f.get('volt') or 0.0, f.get('pf') or 0.0, self.cum))
            if len(self.samples) > MAX_POINTS:
                # 抽稀：前一半每两点合一点，内存恒定
                half = len(self.samples) // 2
                src = self.samples[:half]
                thinned = []
                for i in range(0, len(src) - 1, 2):
                    a, b = src[i], src[i + 1]
                    thinned.append((b[0], (a[1] + b[1]) / 2, (a[2] + b[2]) / 2,
                                    b[3], (a[4] + b[4]) / 2, b[5]))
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
def scan_record(path):
    """列表用：扫一遍拿统计，不保留数据"""
    n = 0
    start = end = None
    energy = 0.0
    peak = 0.0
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
                try:
                    peak = max(peak, float(row[2]))
                except Exception:
                    pass
                try:
                    energy = float(row[IDX_CUM])
                except Exception:
                    pass
    except Exception as e:
        log_error('scan %s: %r' % (path, e))
    return {'name': os.path.splitext(os.path.basename(path))[0], 'path': path,
            'n': n, 'start': start, 'end': end, 'energy': energy, 'peak': peak}


def load_record(path):
    ts, ws, amps, cum = [], [], [], []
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
                ts.append(t)
                ws.append(p)
                amps.append(a)
                cum.append(c)
    except Exception as e:
        log_error('load %s: %r' % (path, e))
    return ts, ws, amps, cum


# ---------------------------------------------------------------- 记录详情
class RecordDetail(tk.Toplevel):
    def __init__(self, master, path):
        super().__init__(master)
        name = os.path.splitext(os.path.basename(path))[0]
        self.title(name)
        self.configure(bg=BG)
        self.geometry('1000x760')
        self.minsize(760, 600)

        ts, ws, amps, cum = load_record(path)

        top = tk.Frame(self, bg=BG)
        top.pack(fill='x', padx=16, pady=(14, 6))
        tk.Label(top, text=name, bg=BG, fg=FG, font=(FONT, 16, 'bold')).pack(anchor='w')
        sub = '%s → %s   共 %d 点' % (
            ts[0].strftime('%m-%d %H:%M:%S') if ts else '--',
            ts[-1].strftime('%m-%d %H:%M:%S') if ts else '--', len(ts))
        tk.Label(top, text=sub, bg=BG, fg=DIM, font=(FONT, 9)).pack(anchor='w', pady=(2, 0))

        cards = tk.Frame(self, bg=BG)
        cards.pack(fill='x', padx=16, pady=8)
        dur = (ts[-1] - ts[0]).total_seconds() if len(ts) > 1 else 0
        avg = sum(ws) / len(ws) if ws else 0.0
        peak = max(ws) if ws else 0.0
        total = cum[-1] if cum else 0.0
        for i, (k, val, color) in enumerate([
                ('用电量', fmt_energy(total), ACC),
                ('平均功率', '%.1f W' % avg, BLUE),
                ('峰值功率', '%.1f W' % peak, AMBER),
                ('时长', fmt_dur(dur), FG)]):
            f = tk.Frame(cards, bg=CARD, highlightthickness=1, highlightbackground=LINE)
            f.grid(row=0, column=i, sticky='nsew', padx=(0 if i == 0 else 8, 0))
            cards.columnconfigure(i, weight=1)
            tk.Label(f, text=k, bg=CARD, fg=DIM, font=(FONT, 9)).pack(anchor='w', padx=12, pady=(9, 0))
            tk.Label(f, text=val, bg=CARD, fg=color, font=(FONT, 17, 'bold')).pack(anchor='w', padx=12, pady=(1, 9))

        fig = Figure(figsize=(9, 6), facecolor=CARD, dpi=100)
        ax1 = fig.add_subplot(211)
        ax2 = fig.add_subplot(212, sharex=ax1)
        for ax in (ax1, ax2):
            style_axes(ax)
        ax1.plot(ts, ws, lw=1.2, color=RED)
        ax1.set_ylabel('功率 (W)')
        ax1.tick_params(labelbottom=False)
        ax1.set_title('功率曲线', color=FG, fontsize=10, loc='left')
        ax2.plot(ts, [c * 1000.0 for c in cum], lw=1.4, color=ACC)
        ax2.set_ylabel('累计电量 (Wh)')
        ax2.set_title('累计用电量曲线', color=FG, fontsize=10, loc='left')
        if ts:
            ax2.xaxis.set_major_locator(mdates.AutoDateLocator())
            ax2.xaxis.set_major_formatter(mdates.DateFormatter('%H:%M'))
        fig.tight_layout(pad=1.4)

        holder = tk.Frame(self, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        holder.pack(fill='both', expand=True, padx=16, pady=(4, 12))
        canvas = FigureCanvasTkAgg(fig, master=holder)
        canvas.get_tk_widget().configure(bg=CARD, highlightthickness=0)
        canvas.get_tk_widget().pack(fill='both', expand=True, padx=6, pady=6)
        canvas.draw()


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

        cols = ('name', 'start', 'dur', 'energy', 'peak', 'n')
        self.tree = ttk.Treeview(body, columns=cols, show='headings',
                                 style='Rec.Treeview', selectmode='browse')
        widths = {'name': 260, 'start': 150, 'dur': 120, 'energy': 110, 'peak': 100, 'n': 70}
        titles = {'name': '名称', 'start': '开始时间', 'dur': '时长',
                  'energy': '用电量', 'peak': '峰值', 'n': '点数'}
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
            files = [n for n in os.listdir(self.folder) if n.lower().endswith('.csv')]
        except Exception:
            pass
        recs = [scan_record(os.path.join(self.folder, n)) for n in files]
        recs.sort(key=lambda r: r.get('start') or '', reverse=True)
        for r in recs:
            dur = 0.0
            try:
                dur = (datetime.strptime(r['end'], '%Y-%m-%d %H:%M:%S') -
                       datetime.strptime(r['start'], '%Y-%m-%d %H:%M:%S')).total_seconds()
            except Exception:
                pass
            self.tree.insert('', 'end', iid=r['path'], values=(
                os.path.splitext(os.path.basename(r['path']))[0],
                (r['start'] or '')[5:19].replace('T', ' '),
                fmt_dur(dur), fmt_energy(r['energy']), '%.0f W' % r['peak'], r['n']))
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

        self.record = RecordWriter(self.records_dir, default_name())
        self.holder = Holder(self.record)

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
                 font=(FONT, 9)).pack(side='left', padx=(18, 6), pady=(8, 0))
        self.name_var = tk.StringVar(value=self.record.name)
        self.name_entry = tk.Entry(top, textvariable=self.name_var, width=22,
                                   bg=CARD2, fg=FG, insertbackground=ACC,
                                   relief='flat', bd=0, font=(FONT, 10),
                                   highlightthickness=1, highlightbackground=LINE,
                                   highlightcolor=ACC)
        self.name_entry.pack(side='left', ipady=4, pady=(5, 0))
        self.name_entry.bind('<Return>', lambda e: self.commit_name())
        self.name_entry.bind('<FocusOut>', lambda e: self.commit_name())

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
        tk.Label(bar1, text='（滚轮缩放）', bg=BG, fg=DIM,
                 font=(FONT, 8)).pack(side='left', padx=(0, 10))

        self._btn(bar1, '◀', lambda: self.pan(+0.5)).pack(side='left', padx=2)
        self._btn(bar1, '▶', lambda: self.pan(-0.5)).pack(side='left', padx=2)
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
        self.ann = self.ax1.annotate('', xy=(0, 0), xytext=(10, 16),
                                     textcoords='offset points', color=FG,
                                     fontsize=9, visible=False,
                                     bbox=dict(boxstyle='round,pad=0.45', fc=CARD2,
                                               ec=LINE, alpha=0.96))
        self.fig.tight_layout(pad=1.2)
        self.canvas = FigureCanvasTkAgg(self.fig, master=chart)
        self.canvas.get_tk_widget().configure(bg=CARD, highlightthickness=0)
        self.canvas.get_tk_widget().pack(fill='both', expand=True, padx=6, pady=6)
        self.canvas.mpl_connect('scroll_event', self.on_scroll)
        self.canvas.mpl_connect('motion_notify_event', self.on_motion)
        self.canvas.mpl_connect('axes_leave_event', lambda e: self.hide_cursor())
        self.canvas.get_tk_widget().bind('<MouseWheel>', self.on_wheel)
        self.canvas.get_tk_widget().bind('<Leave>', lambda e: self.hide_cursor())

        self._ts = []
        self._nums = []
        self._pt_p = []
        self._pt_a = []
        self._pt_v = []
        self._pt_pf = []
        self._pt_cum = []
        self._last_motion = 0.0

        # ---------- 累计对照 + 设备数据
        bottom = tk.Frame(self, bg=BG)
        bottom.pack(fill='x', padx=18, pady=(0, 6))
        bottom.columnconfigure(0, weight=3)
        bottom.columnconfigure(1, weight=2)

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
        self.lb_base = tk.Label(eb, text='连接后记录基线，偏差 = (积分增量 − 设备增量) ÷ 设备增量',
                                bg=CARD, fg=DIM, font=(FONT, 8))
        self.lb_base.pack(anchor='w', padx=14, pady=(0, 9))

        db = tk.Frame(bottom, bg=CARD, highlightthickness=1, highlightbackground=LINE)
        db.grid(row=0, column=1, sticky='nsew')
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
        self._btn(bar2, '新建记录', self.new_record).pack(side='left')
        self._btn(bar2, '记录 ›', self.open_records).pack(side='left', padx=8)
        self._btn(bar2, '导出 CSV', self.export_csv).pack(side='left')
        tk.Label(bar2, text='清零：', bg=BG, fg=DIM, font=(FONT, 9)).pack(side='left', padx=(18, 6))
        for kind, name in CLEAR_KINDS:
            self._btn(bar2, name, lambda k=kind: self.do_clear(k)).pack(side='left', padx=3)
        self.lb_ack = tk.Label(bar2, text='', bg=BG, fg=DIM, font=(FONT, 8))
        self.lb_ack.pack(side='right')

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

    def _zoom(self, factor):
        total = self._total_seconds()
        cur = self.span if self.span else (total or 600.0)
        new = max(MIN_SPAN, cur * factor)
        if total and new >= total * 0.98:
            new = None
        elif not total and new >= 3600:
            new = None
        if new != self.span:
            self.span = new
            self.cfg['span'] = new or 0
            save_config(self.cfg)
            self.lb_span.configure(text='范围 %s' % fmt_span(self.span))
            self.offset = min(self.offset, max(0.0, total - (self.span or total)))
            self._last_n = -1
            self._last_off = -1

    def on_scroll(self, event):
        if event.button in ('up', 'down'):
            self._zoom(ZOOM_IN if event.button == 'up' else ZOOM_OUT)

    def on_wheel(self, event):
        self._zoom(ZOOM_IN if event.delta > 0 else ZOOM_OUT)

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
            _t, p, a, v, pf, _cum = last
            self.v_power.configure(text='%.1f' % p)
            self.v_volt.configure(text='%.1f' % v)
            self.v_amp.configure(text='%.3f' % a)
            self.v_pf.configure(text='%.2f' % pf if pf else '--')

        e = dev.get('energy')
        base = dev.get('base_e')
        dd = dev.get('delta_dev')
        dm = dev.get('delta_my')
        self.lb_dev_e.configure(text=fmt_energy(e))
        self.lb_dev_d.configure(text=fmt_energy(dd) if dd is not None else '--')
        self.lb_my_d.configure(text=fmt_energy(dm) if dm is not None else '--')
        if dd is not None and dm is not None and dd >= 0.01:
            ratio = (dm - dd) / dd * 100.0
            self.lb_delta.configure(text='%+.1f%%' % ratio,
                                    fg=(ACC if abs(ratio) < 8 else AMBER))
        else:
            self.lb_delta.configure(text='—', fg=DIM)

        if base is not None:
            tag = '基线 %.2f kWh（连接时）' % base
            if dev.get('rebased'):
                tag += '　·　检测到清零，已重新起算'
            self.lb_base.configure(text=tag)
        else:
            self.lb_base.configure(text='连接后记录基线，偏差 = (积分增量 − 设备增量) ÷ 设备增量')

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

    def _draw(self):
        with self.lock:
            data = list(self.samples)
        if self.hide_before is not None:
            data = [d for d in data if d[0] >= self.hide_before]
        if not data:
            return
        if (len(data) == getattr(self, '_last_n', -1)
                and self.offset == getattr(self, '_last_off', 0)
                and self.hide_before == getattr(self, '_last_hb', None)):
            return
        self._last_n = len(data)
        self._last_off = self.offset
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
        self.line_w.set_data(ts, ws)
        self.line_a.set_data(ts, amps)

        pad = max(1.0, (end - start).total_seconds() * 0.02)
        self.ax1.set_xlim(start, end + timedelta(seconds=pad))
        self.ax1.set_ylim(0, max((max(ws) if ws else 10) * 1.25, 50))
        self.ax2.set_ylim(0, max((max(amps) if amps else 1) * 1.35, 0.5))
        span_s = max(1.0, (end - start).total_seconds())
        step = span_s / 7.0
        for cand in (5, 10, 15, 30, 60, 120, 300, 600, 900, 1800,
                     3600, 7200, 14400, 21600):
            if cand >= step:
                step = cand
                break
        if step < 60:
            loc = mdates.SecondLocator(bysecond=range(0, 60, int(step)))
        elif step < 3600:
            loc = mdates.MinuteLocator(byminute=range(0, 60, max(1, int(step // 60))))
        else:
            loc = mdates.HourLocator(byhour=range(0, 24, max(1, int(step // 3600))))
        if span_s <= 120:
            fmt = '%H:%M:%S'
        elif span_s <= 21600:
            fmt = '%H:%M'
        else:
            fmt = '%m-%d %H:%M'
        self.ax2.xaxis.set_major_formatter(mdates.DateFormatter(fmt))
        self.ax2.xaxis.set_major_locator(loc)

        # 可见区间平均功率（梯形积分 / 时长）
        dur = (ts[-1] - ts[0]).total_seconds()
        if dur > 0:
            area = 0.0
            for i in range(1, len(pts)):
                dt = (ts[i] - ts[i - 1]).total_seconds()
                if 0 < dt < 3600:
                    area += (ws[i] + ws[i - 1]) / 2.0 * dt
            self._avg_w = area / dur
            self.lb_avg.configure(text='可见平均 %.1f W' % self._avg_w)
        else:
            self.lb_avg.configure(text='可见平均 --')

        # 游标缓存
        self._ts = ts
        self._nums = mdates.date2num(ts)
        self._pt_p = ws
        self._pt_a = amps
        self._pt_v = [d[3] for d in pts]
        self._pt_pf = [d[4] for d in pts]
        self._pt_cum = [d[5] for d in pts]

        try:
            self.canvas.draw_idle()
        except Exception:
            pass

    # ---------- 游标
    def on_motion(self, event):
        if event.inaxes not in (self.ax1, self.ax2) or len(self._nums) == 0:
            self.hide_cursor()
            return
        if event.xdata is None:
            return
        x = event.xdata
        i = bisect.bisect_left(self._nums, x)
        if i >= len(self._nums):
            i = len(self._nums) - 1
        elif i > 0 and (x - self._nums[i - 1]) < (self._nums[i] - x):
            i -= 1

        t = self._ts[i]
        self.vline1.set_xdata([t, t])
        self.vline2.set_xdata([t, t])
        self.mk1.set_data([t], [self._pt_p[i]])
        self.mk2.set_data([t], [self._pt_a[i]])
        for art in (self.vline1, self.vline2, self.mk1, self.mk2):
            art.set_visible(True)

        txt = '%s\n功率 %.1f W\n电流 %.3f A\n电压 %.1f V\n功率因数 %.2f\n累计 %.3f kWh' % (
            t.strftime('%H:%M:%S'), self._pt_p[i], self._pt_a[i],
            self._pt_v[i], self._pt_pf[i], self._pt_cum[i])
        self.ann.xy = (t, self._pt_p[i])
        self.ann.set_text(txt)
        self.ann.set_visible(True)

        now = time.time()
        if now - self._last_motion > 0.05:
            self._last_motion = now
            try:
                self.canvas.draw_idle()
            except Exception:
                pass

    def hide_cursor(self):
        if len(getattr(self, '_nums', [])) == 0:
            return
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
    def commit_name(self):
        raw = self.name_var.get()
        name = safe_name(raw)
        if not name:
            self.name_var.set(self.record.name)
            return
        if name == self.record.name:
            if raw != name:
                self.name_var.set(name)
            return
        name = unique_name(self.records_dir, name)
        try:
            self.record.rename(name)
            self.name_var.set(name)
        except Exception as e:
            messagebox.showerror('改名失败', '文件可能正被占用，稍后再试。\n%s' % e, parent=self)
            self.name_var.set(self.record.name)

    def new_record(self):
        if not messagebox.askyesno('新建记录',
                                   '当前记录会保留并停止写入，\n从现在开始记到新的一条里？',
                                   parent=self):
            return
        name = unique_name(self.records_dir, default_name())
        self.record.close()
        self.record = RecordWriter(self.records_dir, name)
        self.holder.rec = self.record
        self.name_var.set(name)
        if self.sampler:
            self.sampler.base_e = None
            self.sampler.base_cum = self.sampler.cum
        with self.lock:
            self.dev.pop('base_e', None)
            self.dev.pop('delta_dev', None)
            self.dev.pop('delta_my', None)
        self.lb_ack.configure(text='已新建记录 %s' % name, fg=DIM)

    def open_records(self):
        w = RecordList(self, self.records_dir)
        w.transient(self)

    def export_csv(self):
        src = self.record.path
        if not src or not os.path.exists(src):
            messagebox.showinfo('提示', '这条记录还没有数据。', parent=self)
            return
        dst = filedialog.asksaveasfilename(
            parent=self, title='导出 CSV', defaultextension='.csv',
            initialfile=self.record.name + '.csv',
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
        self.record.close()
        self.destroy()

    def shutdown(self):
        if self.sampler:
            self.sampler.stop()
        self.record.close()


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