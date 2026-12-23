from PIL import Image, ImageFilter
import numpy as np
from collections import deque
from pathlib import Path
import os

IMG = Path(r"C:\Users\Obl1Que\Desktop\site\img")
MAP = {
    "show_finger_with_notebook": "mascot-point",
    "come_on": "mascot-invite",
    "hmmm": "mascot-think",
    "china_lore": "mascot-china",
    "calculating": "mascot-calc",
    "great_job": "mascot-like",
}

def cutout(src_path, dst_path, name):
    im = Image.open(src_path).convert("RGB")
    w, h = im.size
    arr = np.asarray(im).astype(np.int16)
    mn = arr.min(axis=2); mx = arr.max(axis=2)
    near_white = (mn > 228) & ((mx - mn) < 30)
    visited = np.zeros((h, w), dtype=bool)
    dq = deque()
    for x in range(w):
        for y in (0, h - 1):
            if near_white[y, x] and not visited[y, x]: visited[y, x] = True; dq.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if near_white[y, x] and not visited[y, x]: visited[y, x] = True; dq.append((x, y))
    while dq:
        x, y = dq.popleft()
        if x + 1 < w and near_white[y, x + 1] and not visited[y, x + 1]: visited[y, x + 1] = True; dq.append((x + 1, y))
        if x - 1 >= 0 and near_white[y, x - 1] and not visited[y, x - 1]: visited[y, x - 1] = True; dq.append((x - 1, y))
        if y + 1 < h and near_white[y + 1, x] and not visited[y + 1, x]: visited[y + 1, x] = True; dq.append((x, y + 1))
        if y - 1 >= 0 and near_white[y - 1, x] and not visited[y - 1, x]: visited[y - 1, x] = True; dq.append((x, y - 1))
    fg = (~visited).astype(np.uint8) * 255
    alpha = np.asarray(Image.fromarray(fg, "L").filter(ImageFilter.GaussianBlur(1.1))).astype(np.float32) / 255.0
    lum = (0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]).astype(np.float32)
    sat = (mx - mn).astype(np.float32)
    yy = np.arange(h, dtype=np.float32)[:, None]
    # мягкое растворение тени у нижнего края
    fade = np.clip((238.0 - lum) / 55.0, 0.0, 1.0)
    shadow_zone = (yy > h - 130) & (sat < 34) & (lum > 175)
    alpha = np.where(shadow_zone, alpha * fade, alpha)
    vfade = np.clip(1.0 - (yy - (h - 88.0)) / 58.0, 0.0, 1.0)
    alpha = alpha * vfade
    a3 = np.clip(alpha, 0.0001, 1.0)[..., None]
    rgb = arr.astype(np.float32)
    defr = np.clip((rgb - (1.0 - a3) * 255.0) / a3, 0, 255)
    out_rgb = np.where((alpha[..., None] > 0.02) & (alpha[..., None] < 0.98), defr, rgb).astype(np.uint8)
    out = np.dstack([out_rgb, (alpha * 255).astype(np.uint8)])
    ys, xs = np.where(alpha > 0.05)
    pad = 8
    x0, x1 = max(0, xs.min() - pad), min(w, xs.max() + 1 + pad)
    y0, y1 = max(0, ys.min() - pad), min(h, ys.max() + 1 + pad)
    cut = Image.fromarray(out[y0:y1, x0:x1], "RGBA")
    cut.save(dst_path, optimize=True)
    print(name, "->", cut.size, os.path.getsize(dst_path), "bytes; bbox", (x0, y0, x1, y1), "fg %.1f%%" % (100*((alpha>0.05).mean())))
    return cut, visited

for src, dstname in MAP.items():
    cut, visited = cutout(IMG / (src + ".jpg"), IMG / (dstname + ".png"), dstname)
    if src == "calculating":
        # проверка: не съедено ли облачко (точка внутри него)
        vy = visited[200, 760]; print("   bubble inside (760,200) visited by bg flood?", bool(vy))
        vy2 = visited[100, 880]; print("   bubble inside (880,100) visited?", bool(vy2))
    if src == "hmmm":
        print("   qmark (660,70) visited?", bool(visited[70, 660]))
    if src == "come_on":
        print("   spark (170,340) visited?", bool(visited[340, 170]))