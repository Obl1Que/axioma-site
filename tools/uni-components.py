from PIL import Image
import numpy as np
from collections import deque

im = Image.open(r"C:\Users\Obl1Que\Desktop\site\tools\uni-source.png").convert("RGB")
w, h = im.size
arr = np.asarray(im).astype(np.int16)
bg = np.array([252, 246, 255])
dist = np.abs(arr - bg).max(axis=2)
mask = dist > 28
# убираем тёмную рамку по краям: обрежем края на 10px
mask[:8, :] = False; mask[-8:, :] = False; mask[:, :8] = False; mask[:, -40:] = False
visited = np.zeros((h, w), dtype=bool)
comps = []
for y0 in range(h):
    for x0 in range(w):
        if mask[y0, x0] and not visited[y0, x0]:
            dq = deque([(x0, y0)]); visited[y0, x0] = True
            minx = maxx = x0; miny = maxy = y0; cnt = 0
            while dq:
                x, y = dq.popleft(); cnt += 1
                if x < minx: minx = x
                if x > maxx: maxx = x
                if y < miny: miny = y
                if y > maxy: maxy = y
                for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                    if 0 <= nx < w and 0 <= ny < h and mask[ny, nx] and not visited[ny, nx]:
                        visited[ny, nx] = True; dq.append((nx, ny))
            comps.append((cnt, minx, miny, maxx, maxy))
big = [c for c in comps if c[0] > 1500]
print("components total:", len(comps), "big:", len(big))
big.sort(key=lambda c: (c[2] // 100, c[1]))
import math
for i, (cnt, x0, y0, x1, y1) in enumerate(big[:80]):
    ww = x1 - x0 + 1; hh = y1 - y0 + 1
    print(i, "cnt", cnt, "bbox", (x0, y0, ww, hh), "ratio %.2f" % (ww / hh))