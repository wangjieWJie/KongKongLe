# -*- coding: utf-8 -*-
"""
控控乐 BLE 计量插座 —— 实时功率曲线

结构:
    后台线程   -> 独立 asyncio 事件循环, 负责 BLE 连接 / 每秒读取 / 断线重连
    主线程     -> matplotlib(Tk) 事件循环, 负责画图

用法:
    python plot_live.py                      # 1 秒一次, X 轴显示最近 5 分钟
    python plot_live.py --interval 2 --window 600
    python plot_live.py --csv out.csv        # 默认自动按时间戳命名

关闭窗口即停止采集并断开连接。
"""
import argparse
import asyncio
import csv
import os
import sys
import threading
import time
from collections import deque
from datetime import datetime, timedelta

import matplotlib
matplotlib.use('TkAgg')
import matplotlib.animation as mpl_anim
import matplotlib.dates as mdates
import matplotlib.pyplot as plt
from matplotlib import gridspec

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import meter  # 复用协议层: build / parse_frames / bx / unmask / known_fields

from bleak import BleakClient

plt.rcParams['font.sans-serif'] = ['Microsoft YaHei', 'SimHei', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

CMD_FRAME = meter.build(meter.CMD)


# ---------------------------------------------------------------- 采集线程
class Worker(threading.Thread):
    def __init__(self, mac, interval, sock, csv_path):
        super().__init__(daemon=True)
        self.mac = mac
        self.interval = interval
        self.sock = sock
        self.running = True
        self.status = '启动中'
        self.buf = bytearray()
        self._fh = open(csv_path, 'w', newline='', encoding='utf-8-sig')
        self._w = csv.writer(self._fh)
        self._w.writerow(['time', 'ok', 'power_w', 'current_a', 'volt_v', 'pf', 'raw_hex'])

    def _on_notify(self, _c, data):
        self.buf.extend(data)

    async def _read_once(self, cli, timeout=3.0):
        self.buf.clear()
        await cli.write_gatt_char(meter.UUID_RX, CMD_FRAME, response=False)
        t0 = time.time()
        while time.time() - t0 < timeout:
            await asyncio.sleep(0.02)
            frames = meter.parse_frames(meter.bx(bytes(self.buf)))
            good = [p for p, _c, ok in frames if ok]
            if good:
                return meter.unmask(good[0])
        return None

    def _push(self, payload, now):
        f = meter.known_fields(payload)
        rec = (now, f['power'], f['amp'], f['volt'], f['pf'])
        with self.sock['lock']:
            self.sock['data'].append(rec)
        self._w.writerow([now.strftime('%H:%M:%S'), 1,
                          '%.1f' % f['power'], '%.3f' % f['amp'],
                          '%.1f' % f['volt'], '%.2f' % f['pf'],
                          payload.hex(' ')])
        self._fh.flush()

    def _fail(self, now, why):
        """读失败也留痕, 事后能看出哪一段有断档"""
        self._w.writerow([now.strftime('%H:%M:%S'), 0, '', '', '', '', why])
        self._fh.flush()

    async def _main(self):
        while self.running:
            try:
                self.status = '连接中…'
                async with BleakClient(self.mac, timeout=15.0) as cli:
                    self.status = '已连接'
                    await cli.start_notify(meter.UUID_TX, self._on_notify)
                    while self.running:
                        p = await self._read_once(cli)
                        if p is None:
                            self.status = '读取超时'
                            self._fail(datetime.now(), 'timeout')
                        else:
                            self._push(p, datetime.now())
                            self.status = '已连接'
                        await asyncio.sleep(self.interval)
            except Exception as e:
                self.status = '断开: %s' % type(e).__name__
                try:
                    self._fail(datetime.now(), 'disconnect:%s' % type(e).__name__)
                except Exception:
                    pass
                await asyncio.sleep(3)

    def run(self):
        try:
            asyncio.run(self._main())
        except Exception as e:
            self.status = '线程异常: %s' % e
        finally:
            self._fh.close()


# ---------------------------------------------------------------- 绘图
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--interval', type=float, default=1.0, help='采样间隔 秒, 默认 1')
    ap.add_argument('--window', type=float, default=300, help='X 轴显示最近多少秒, 默认 300')
    ap.add_argument('--mac', default=meter.MAC)
    ap.add_argument('--csv', default='')
    args = ap.parse_args()

    csv_path = args.csv or os.path.join(
        meter.data_dir(),
        'live_%s.csv' % time.strftime('%Y%m%d_%H%M%S'))

    sock = {'lock': threading.Lock(), 'data': deque(maxlen=200000)}
    worker = Worker(args.mac, args.interval, sock, csv_path)
    worker.start()

    fig = plt.figure(figsize=(11, 7))
    gs = gridspec.GridSpec(2, 1, height_ratios=[3, 2], hspace=0.28)
    ax1 = fig.add_subplot(gs[0])
    ax2 = fig.add_subplot(gs[1], sharex=ax1)

    line_w, = ax1.plot([], [], lw=1.4, color='#d62728')
    line_a, = ax2.plot([], [], lw=1.4, color='#1f77b4')

    ax1.set_ylabel('功率 (W)')
    ax2.set_ylabel('电流 (A)')
    ax2.set_xlabel('时间')
    for ax in (ax1, ax2):
        ax.grid(True, linestyle=':', alpha=0.5)
    ax1.tick_params(labelbottom=False)

    fmt = mdates.DateFormatter('%H:%M:%S')
    ax2.xaxis.set_major_formatter(fmt)
    fig.autofmt_xdate(rotation=0, ha='center')

    head = fig.text(0.5, 0.965, '连接中…', ha='center', va='top',
                    fontsize=13, fontweight='bold')

    state = {'peak': 0.0}

    def tick(_frame):
        with sock['lock']:
            data = list(sock['data'])
        if not data:
            head.set_text('%s   （等待数据）' % worker.status)
            return

        now = data[-1][0]
        t0 = now - timedelta(seconds=args.window)
        pts = [d for d in data if d[0] >= t0]
        ts = [d[0] for d in pts]
        ws = [d[1] for d in pts]
        amps = [d[2] for d in pts]

        line_w.set_data(ts, ws)
        line_a.set_data(ts, amps)

        ymax = max(ws) if ws else 10
        ax1.set_ylim(0, max(ymax * 1.2, 50))
        amax = max(amps) if amps else 1
        ax2.set_ylim(0, max(amax * 1.25, 0.5))

        x_end = now + timedelta(seconds=args.window * 0.02)
        ax1.set_xlim(t0, x_end)

        cur = data[-1]
        state['peak'] = max(state['peak'], cur[1])
        head.set_text('%s   %s   %0.1f W   %0.3f A   %0.1f V   峰值 %0.1f W'
                      % (worker.status, cur[0].strftime('%H:%M:%S'),
                         cur[1], cur[2], cur[3], state['peak']))

    ani = mpl_anim.FuncAnimation(
        fig, tick, interval=500, cache_frame_data=False)
    fig._ani = ani

    def on_close(_evt):
        worker.running = False

    fig.canvas.mpl_connect('close_event', on_close)

    print('[+] CSV -> %s' % csv_path)
    print('[+] 间隔 %.1fs, 显示窗口 %.0fs, 设备 %s' % (args.interval, args.window, args.mac))
    try:
        plt.show()
    finally:
        worker.running = False
        time.sleep(0.3)
        print('[+] 已停止, 数据在 %s' % csv_path)


if __name__ == '__main__':
    main()