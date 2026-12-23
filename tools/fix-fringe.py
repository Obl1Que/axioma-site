from PIL import Image
import numpy as np, glob, os

SRC = r"C:\Users\Obl1Que\Desktop\site\img"

def nb_offsets():
    return [(dy, dx) for dy in (-1, 0, 1) for dx in (-1, 0, 1) if not (dx == 0 and dy == 0)]

def process(path):
    name = os.path.basename(path)
    im = Image.open(path).convert("RGBA")
    a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    orig_alpha = a[..., 3].astype(np.uint8)
    opaque = orig_alpha > 0
    rgb = a[..., :3].copy()
    pad = np.pad(opaque, 1, constant_values=False)
    nb = np.zeros_like(opaque)
    for dy, dx in nb_offsets():
        nb |= ~pad[1 + dy:1 + dy + h, 1 + dx:1 + dx + w]
    ring0 = opaque & nb
    inner = opaque & ~ring0
    inner_p = np.pad(inner, 1)
    rgb_p = np.pad(rgb, ((1, 1), (1, 1), (0, 0)))
    sumc = np.zeros((h, w, 3), dtype=np.float32)
    cnt = np.zeros((h, w), dtype=np.float32)
    for dy, dx in nb_offsets():
        m = inner_p[1 + dy:1 + dy + h, 1 + dx:1 + dx + w].astype(np.float32)
        sumc += rgb_p[1 + dy:1 + dy + h, 1 + dx:1 + dx + w] * m[..., None]
        cnt += m
    F = np.where(cnt[..., None] > 0, sumc / np.maximum(cnt[..., None], 1), rgb)
    B = 254.0
    v = F - B; wv = rgb - B
    denom = (v * v).sum(axis=2); num = (wv * v).sum(axis=2)
    a_est = np.clip(num / np.maximum(denom, 1e-6), 0.0, 1.0)
    bad = (denom < 900.0) | (cnt < 1)
    a_est = np.where(bad, 1.0, a_est)
    new_alpha = orig_alpha.astype(np.float32).copy()
    new_alpha[ring0] = a_est[ring0] * 255.0
    out_rgb = rgb.copy()
    out_rgb[ring0] = F[ring0]

    # --- pass2: «застрявшие» яркие пиксели (pass1 не смог оценить) ---
    lum = out_rgb.mean(axis=2)
    stuck = ring0 & bad & (lum > 240) & (new_alpha > 128)
    ys, xs = np.where(stuck)
    fixed = 0; kept = 0
    for y, x in zip(ys.tolist(), xs.tolist()):
        # соседи с уже очищенным цветом (alpha>0), исключаем светлые (это могут быть такие же искры/белые детали)
        cols = []
        for dy, dx in nb_offsets():
            yy, xx = y + dy, x + dx
            if 0 <= yy < h and 0 <= xx < w and new_alpha[yy, xx] > 0:
                c = out_rgb[yy, xx]
                if c.mean() < 235:
                    cols.append(c)
        if not cols:
            kept += 1
            continue
        F2 = np.mean(np.array(cols), axis=0)
        v2 = F2 - B; w2 = out_rgb[y, x] - B
        d2 = float((v2 * v2).sum())
        if d2 < 900.0:
            kept += 1
            continue
        a2 = float(np.clip((w2 * v2).sum() / d2, 0.0, 1.0))
        new_alpha[y, x] = a2 * 255.0
        out_rgb[y, x] = F2
        fixed += 1
    out = np.dstack([np.clip(out_rgb, 0, 255).astype(np.uint8), np.clip(new_alpha, 0, 255).astype(np.uint8)])
    Image.fromarray(out, "RGBA").save(path, optimize=True)
    al2 = out[..., 3].astype(np.int16); lum2 = out[..., :3].astype(np.int16).mean(axis=2)
    op2 = al2 > 0; pad2 = np.pad(op2, 1, constant_values=False); hh, ww = op2.shape
    nb2 = np.zeros_like(op2)
    for dy, dx in nb_offsets():
        nb2 |= ~pad2[1 + dy:1 + dy + hh, 1 + dx:1 + dx + ww]
    b2 = op2 & nb2
    print(name, "| fixed stuck:", fixed, "kept(white detail):", kept, "| border>240 left:", int((b2 & (lum2 > 240)).sum()), "| semi:", int(((al2 > 0) & (al2 < 255)).sum()))

for f in sorted(glob.glob(os.path.join(SRC, "mascot-*.png"))):
    process(f)