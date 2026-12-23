from PIL import Image
import numpy as np, glob, os

for f in sorted(glob.glob(r"C:\Users\Obl1Que\Desktop\site\img\mascot-*.png")):
    im = Image.open(f).convert("RGBA")
    a = np.asarray(im).astype(np.int16).copy()
    al = a[..., 3]; rgb = a[..., :3]
    lum = rgb.mean(axis=2)
    op = al > 0
    h, w = op.shape
    pad = np.pad(op, 1, constant_values=False)
    nb = np.zeros_like(op)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if dx == 0 and dy == 0: continue
            nb |= ~pad[1+dy:1+dy+h, 1+dx:1+dx+w]
    border = op & nb
    specks = border & (lum > 235) & (al > 128)
    cnt = int(specks.sum())
    if cnt:
        a[..., 3][specks] = 0
        Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA").save(f, optimize=True)
    print(os.path.basename(f), "removed bright specks:", cnt)