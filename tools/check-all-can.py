from PIL import Image
import numpy as np
from collections import deque

P = r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png"
im = Image.open(P).convert("RGBA")
a = np.asarray(im).astype(np.int16)
h, w = a.shape[:2]
al = a[..., 3].astype(np.int16)
rgb = a[..., :3].astype(np.int16)
lum = rgb.mean(axis=2)
print("size", (w, h), "alpha zeros:", round(100*(al==0).mean(),1), "% opaque:", round(100*(al>0).mean(),1), "%")

op = al > 0
pad = np.pad(op, 1, constant_values=False)
nb = np.zeros_like(op)
for dy in (-1, 0, 1):
    for dx in (-1, 0, 1):
        if dx == 0 and dy == 0: continue
        nb |= ~pad[1+dy:1+dy+h, 1+dx:1+dx+w]
border = op & nb
print("border px:", int(border.sum()))
print("border bright>200: %.1f%%" % (100*(lum[border]>200).mean()), "border bright>240: %d" % int((lum[border]>240).sum()), "border mean lum %.0f" % lum[border].mean(), "interior mean %.0f" % lum[op & ~border].mean())
# глубина каймы
mask = op.copy()
for k in range(4):
    p2 = np.pad(mask,1,constant_values=False); n2 = np.zeros_like(mask)
    for dy in (-1,0,1):
        for dx in (-1,0,1):
            if dx==0 and dy==0: continue
            n2 |= ~p2[1+dy:1+dy+h,1+dx:1+dx+w]
    ring = mask & n2
    print("ring", k, int(ring.sum()), "near-white %.1f%%" % (100*(lum[ring]>200).mean()), "mean lum %.0f" % lum[ring].mean())
    mask = mask & ~ring
# компоненты
vis = np.zeros_like(op, dtype=bool)
comps = []
for y0 in range(h):
    for x0 in range(w):
        if op[y0,x0] and not vis[y0,x0]:
            dq = deque([(x0,y0)]); vis[y0,x0] = True; cnt=0; minx=maxx=x0; miny=maxy=y0
            while dq:
                x,y = dq.popleft(); cnt += 1
                minx=min(minx,x); maxx=max(maxx,x); miny=min(miny,y); maxy=max(maxy,y)
                for nxx, nyy in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                    if 0<=nxx<w and 0<=nyy<h and op[nyy,nxx] and not vis[nyy,nxx]:
                        vis[nyy,nxx]=True; dq.append((nxx,nyy))
            comps.append((cnt,minx,miny,maxx,maxy))
comps.sort(reverse=True)
print("components:", len(comps))
for c in comps[:15]: print("  ", c)
print("small (<200 px):", [c for c in comps if c[0]<200][:30])