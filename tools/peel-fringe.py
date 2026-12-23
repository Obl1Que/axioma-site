from PIL import Image
import numpy as np, glob, os
BASE = r"C:\Users\Obl1Que\Desktop\site\img"
OFFS = [(dy, dx) for dy in (-1, 0, 1) for dx in (-1, 0, 1) if not (dx == 0 and dy == 0)]

def shifts(mask, arr=None):
    h, w = mask.shape
    p = np.pad(mask, 1, constant_values=False)
    out = np.zeros_like(mask, dtype=bool)
    for dy, dx in OFFS:
        out |= p[1+dy:1+dy+h, 1+dx:1+dx+w]
    return out

for f in sorted(glob.glob(os.path.join(BASE, "mascot-*.png"))):
    im = Image.open(f).convert("RGBA")
    a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    alpha = a[..., 3].copy()
    rgb = a[..., :3].copy()
    total_changed = 0
    for it in range(6):
        solid = alpha == 255
        nonsolid = alpha < 255
        pad = np.pad(nonsolid, 1, constant_values=True)
        adj_ns = np.zeros_like(solid)
        for dy, dx in OFFS:
            adj_ns |= pad[1+dy:1+dy+h, 1+dx:1+dx+w]
        boundary = solid & adj_ns
        # соседи, которые ещё полностью непрозрачны
        sumc = np.zeros((h, w, 3), dtype=np.float32)
        cnt = np.zeros((h, w), dtype=np.float32)
        rgb_p = np.pad(rgb, ((1,1),(1,1),(0,0)))
        sol_p = np.pad(solid.astype(np.float32), 1)
        for dy, dx in OFFS:
            m = sol_p[1+dy:1+dy+h, 1+dx:1+dx+w]
            sumc += rgb_p[1+dy:1+dy+h, 1+dx:1+dx+w] * m[..., None]
            cnt += m
        F = np.where(cnt[..., None] > 0, sumc / np.maximum(cnt[..., None], 1), rgb)
        B = 254.0
        v = F - B; wv = rgb - B
        denom = (v * v).sum(axis=2); num = (wv * v).sum(axis=2)
        a_est = np.clip(num / np.maximum(denom, 1e-6), 0.0, 1.0)
        lum = rgb.mean(axis=2)
        cand = boundary & (cnt > 0) & (denom >= 900.0) & (a_est < 0.97) & (lum > 170.0)
        n = int(cand.sum())
        if n == 0:
            break
        alpha[cand] = np.round(a_est[cand] * 255.0)
        rgb[cand] = F[cand]
        total_changed += n
        print("  ", os.path.basename(f), "iter", it, "changed:", n)
    if total_changed:
        out = np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), np.clip(alpha, 0, 255).astype(np.uint8)])
        Image.fromarray(out, "RGBA").save(f, optimize=True)
    print(os.path.basename(f), "peel changed total:", total_changed)