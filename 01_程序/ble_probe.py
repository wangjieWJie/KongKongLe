# -*- coding: utf-8 -*-
"""
控控乐蓝牙计量插座 —— PC 端调试脚本
模组：Microchip ISSC 系（BM77/BM78/RN4677 兼容），Transparent UART 透传

用法：
    pip install bleak
    python ble_probe.py scan                  # 扫描附近 BLE，列出广播名和 MAC
    python ble_probe.py dump  MAC或名字        # 连上后列出全部 Service/Characteristic
    python ble_probe.py conn  MAC或名字        # 订阅 TX，实时打印收到的字节，可手动发帧

连接后输入：
    01030000000AC5CD     发送十六进制帧（自动去空格）
    q                    退出
"""

import asyncio
import sys

from bleak import BleakClient, BleakScanner

SVC = "49535343-fe7d-4ae5-8fa9-9fafd205e455"
TX = "49535343-1e4d-4bd9-ba61-23c647249616"   # 模组 -> 手机/PC   Notify
RX = "49535343-8841-43f4-a8d4-ecbe34729bb3"   # 手机/PC -> 模组   Write Without Response

CHUNK = 20          # 每次写的最大字节数（MTU 23 时的安全值）
NAME_HINT = "YUNM"  # 用来认设备的名字前缀


def hexdump(data: bytes) -> str:
    hx = data.hex(" ").upper()
    txt = "".join(chr(b) if 32 <= b < 127 else "." for b in data)
    return f"{hx}   |{txt}|"


async def find(name_or_addr: str, timeout: float = 10.0):
    """按名字或 MAC 找设备，返回 BLEDevice。"""
    print(f"扫描中（{timeout:.0f}s）…")
    found = await BleakScanner.discover(timeout=timeout, return_adv=True)
    key = name_or_addr.upper().replace("-", ":")
    hits = []
    for dev, adv in found.values():
        name = (adv.local_name or dev.name or "")
        tag = f"{name}  {dev.address}"
        if key in tag.upper():
            hits.append((dev, adv))
            print(f"  [命中] {name:<24} {dev.address}  RSSI={adv.rssi}")
    if not hits:
        print("  没找到，附近扫到的设备：")
        for dev, adv in found.values():
            print(f"    {(adv.local_name or dev.name or 'N/A'):<28} {dev.address}  RSSI={adv.rssi}")
        return None
    return hits[0][0]


async def cmd_scan():
    found = await BleakScanner.discover(timeout=8, return_adv=True)
    print(f"\n共 {len(found)} 台：")
    for dev, adv in sorted(found.values(), key=lambda x: -x[1].rssi):
        name = adv.local_name or dev.name or "N/A"
        mark = "  <== 疑似" if NAME_HINT in name.upper() else ""
        print(f"  {name:<28} {dev.address}  RSSI={adv.rssi:>4}{mark}")


async def cmd_dump(target: str):
    dev = await find(target)
    if dev is None:
        return
    async with BleakClient(dev) as c:
        print(f"\n已连接：{c.address}   MTU={getattr(c, 'mtu_size', '未知')}")
        for svc in c.services:
            print(f"\n[SERVICE] {svc.uuid}  {svc.description}")
            for ch in svc.characteristics:
                props = ",".join(ch.properties)
                print(f"    [CHAR] {ch.uuid}  ({props})  -> handle {ch.handle}")


async def cmd_conn(target: str):
    dev = await find(target)
    if dev is None:
        return
    async with BleakClient(dev) as c:
        print(f"\n已连接：{c.address}")

        def on_data(_handle, data: bytearray):
            print(f"  <- {hexdump(bytes(data))}")

        await c.start_notify(TX, on_data)
        print("已订阅 TX，接下来收到的每一帧都会打印；静置 60 秒观察是否有主动上报。")
        print("输入十六进制直接发到 RX，q 退出。\n")

        idle = 0
        while True:
            try:
                line = await asyncio.wait_for(asyncio.to_thread(input, ">> "), timeout=60)
            except asyncio.TimeoutError:
                idle += 60
                print(f"  （静置 {idle}s，仍未收到主动上报）")
                if idle >= 60 and idle == 60:
                    print("  建议发一帧试探：01 03 00 00 00 0A C5 CD")
                continue
            line = line.strip()
            if line.lower() in ("q", "quit", "exit"):
                break
            if not line:
                continue
            try:
                payload = bytes.fromhex(line.replace(" ", "").replace("0x", ""))
            except ValueError:
                print("  不是合法的十六进制")
                continue
            for i in range(0, len(payload), CHUNK):
                await c.write_gatt_char(RX, payload[i:i + CHUNK], response=False)
                await asyncio.sleep(0.02)
            print(f"  -> {hexdump(payload)}")


async def cmd_probe(target: str, wait: float = 15.0):
    """自动探测：订阅 TX → 静置观察 → 依次发试探帧。"""
    dev = await find(target)
    if dev is None:
        return
    async with BleakClient(dev) as c:
        print(f"\n已连接：{c.address}")
        for u in ("00002a00-0000-1000-8000-00805f9b34fb",):
            try:
                v = await c.read_gatt_char(u)
                print(f"  2A00 名称: {v.hex(' ').upper()}  |{v.decode('ascii', 'replace')}|")
            except Exception as e:
                print(f"  读 2A00 失败: {e}")

        got = []

        def on_data(_h, data: bytearray):
            got.append(bytes(data))
            print(f"  <- {hexdump(bytes(data))}")

        await c.start_notify(TX, on_data)
        print(f"已订阅 TX，静置 {wait:.0f} 秒观察主动上报…")
        await asyncio.sleep(wait)
        if not got:
            print("  没有主动上报，开始试探。")

        frames = [
            ("Modbus 读 0~9 寄存器", "01030000000AC5CD"),
            ("ASCII AT", "41540D0A"),
            ("单字节 01", "01"),
            ("单字节 00", "00"),
            ("单字节 AA", "AA"),
        ]
        for label, hx in frames:
            payload = bytes.fromhex(hx)
            n0 = len(got)
            for i in range(0, len(payload), CHUNK):
                await c.write_gatt_char(RX, payload[i:i + CHUNK], response=False)
                await asyncio.sleep(0.02)
            print(f"  -> [{label}] {hexdump(payload)}")
            await asyncio.sleep(2.0)
            print(f"     {'有回应' if len(got) > n0 else '无回应'}")

        print(f"\n本次共收到 {len(got)} 帧。")


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    cmd = sys.argv[1].lower()
    arg = sys.argv[2] if len(sys.argv) > 2 else NAME_HINT

    if cmd == "scan":
        asyncio.run(cmd_scan())
    elif cmd == "dump":
        asyncio.run(cmd_dump(arg))
    elif cmd == "conn":
        asyncio.run(cmd_conn(arg))
    elif cmd == "probe":
        asyncio.run(cmd_probe(arg))
    else:
        print(__doc__)


if __name__ == "__main__":
    main()