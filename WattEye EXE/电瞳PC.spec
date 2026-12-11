# -*- mode: python ; coding: utf-8 -*-
"""
电瞳 PC 打包配置

用法(在 05_发行 目录内):
    C:\\Users\\35122\\.conda\\envs\\wangjie\\python.exe -m PyInstaller --noconfirm --clean 电瞳PC.spec

产物: dist\\电瞳\\ 整个文件夹即绿色版, 拷走就能跑。
"""
import os

CONSOLE = bool(os.environ.get('EYE_CONSOLE'))
NAME = '电瞳_debug' if CONSOLE else '电瞳'

APP_DIR = os.path.abspath(os.path.join(SPECPATH, '..', '01_程序'))
ENTRY = os.path.join(APP_DIR, 'watt_eye_pc.py')
ICON = os.path.join(APP_DIR, 'app.ico')

# bleak 的 Windows 后端是运行期按平台动态选择的, 静态分析看不到, 必须显式声明
HIDDEN = [
    'bleak.backends.winrt',
    'bleak.backends.winrt.client',
    'bleak.backends.winrt.scanner',
    'bleak.backends.winrt.util',
    'bleak.backends.characteristic',
    'bleak.backends.service',
    'winrt.windows.devices.bluetooth',
    'winrt.windows.devices.bluetooth.advertisement',
    'winrt.windows.devices.bluetooth.genericattributeprofile',
    'winrt.windows.devices.enumeration',
    'winrt.windows.devices.radios',
    'winrt.windows.foundation',
    'winrt.windows.foundation.collections',
    'winrt.windows.storage.streams',
]

EXCLUDES = [
    'PyQt5', 'PyQt6', 'PySide2', 'PySide6', 'wx', 'gi', 'gtk',
    'IPython', 'jupyter', 'pytest', 'sphinx', 'scipy', 'pandas',
    'matplotlib.backends.backend_qt5agg',
    'matplotlib.backends.backend_qtagg',
    'matplotlib.backends.backend_wxagg',
    'matplotlib.backends.backend_gtk3agg',
    'matplotlib.backends.backend_webagg',
]

a = Analysis(
    [ENTRY],
    pathex=[APP_DIR],
    binaries=[],
    datas=[(os.path.join(APP_DIR, 'app.ico'), '.')],
    hiddenimports=HIDDEN,
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=EXCLUDES,
    noarchive=False,
    optimize=0,
)

pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name=NAME,
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    console=CONSOLE,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
    icon=ICON,
    version=os.path.join(SPECPATH, 'version_info.txt'),
)

coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=False,
    upx_exclude=[],
    name=NAME,
)
