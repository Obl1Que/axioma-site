from PIL import Image
import numpy as np, glob, os
from collections import deque
BASE = r"C:\Users\Obl1Que\Desktop\site\img"
for f in sorted(glob.glob(os.path.join(BASE, "mascot-*.png"))):
    im = Image.open(f).convert("RGBA")
    a = np.asarray(im).astype(np.int16).copy()
    op = a[..., 3] > 0
    h, w = op.shape
    vis = np.zeros_like(op, dtype=bool)
    removed = 0
    for y0 in range(h):
        for x0 in range(w):
            if op[y0, x0] and not vis[y0, x0]:
                dq = deque([(x0, y0)]); vis[y0, x0] = True; comp = []
                while dq:
                    x, y = dq.popleft(); comp.append((x, y))
                    for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                        if 0 <= nx < w and 0 <= ny < h and op[ny, nx] and not vis[ny, nx]:
                            vis[ny, nx] = True; dq.append((nx, ny))
                if len(comp) < 50:
                    for (x, y) in comp: a[y, x] = 0
                    removed += len(comp)
    if removed:
        Image.fromarray(a.astype(np.uint8), "RGBA").save(f, optimize=True)
    print(os.path.basename(f), "removed floaters:", removed)