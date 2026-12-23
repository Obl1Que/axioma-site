from PIL import Image
import numpy as np
P = r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png"
a = np.asarray(Image.open(P).convert("RGBA")).astype(np.int16)
h,w = a.shape[:2]; al = a[...,3]; rgb=a[...,:3]; lum=rgb.mean(axis=2)
op = al>0
pad = np.pad(op,1,constant_values=False)
nb = np.zeros_like(op)
for dy in (-1,0,1):
    for dx in (-1,0,1):
        if dx==0 and dy==0: continue
        nb |= ~pad[1+dy:1+dy+h,1+dx:1+dx+w]
border = op & nb
# средняя яркость соседей (внутренних)
lp = np.pad(lum.astype(np.float32),1); opp = np.pad((op & ~border),1)
sum=np.zeros((h,w),dtype=np.float32); cnt=np.zeros((h,w),dtype=np.float32)
for dy in (-1,0,1):
    for dx in (-1,0,1):
        if dx==0 and dy==0: continue
        sum += lp[1+dy:1+dy+h,1+dx:1+dx+w]*opp[1+dy:1+dy+h,1+dx:1+dx+w]
        cnt += opp[1+dy:1+dy+h,1+dx:1+dx+w]
mean_nb = sum/np.maximum(cnt,1)
diff = lum - mean_nb
susp = border & (cnt>0) & (diff>40) & (lum>140)
print("border:", int(border.sum()), "suspicious(bright>40 vs neighbours):", int(susp.sum()), "(%.1f%%)" % (100*susp.sum()/border.sum()))
print("diff percentiles:", np.percentile(diff[border & (cnt>0)], [50, 75, 90, 95, 99]).round(1))
ys,xs = np.where(susp)
print("sample coords:", list(zip(xs[:20].tolist(), ys[:20].tolist())))
# срез: строка y=90 сверху волос
for y in (60, 90, 120):
    xs2 = np.where(op[y])[0]
    if not len(xs2): continue
    x0 = xs2.min()
    print("row", y, "first opaque x", x0)
    for x in range(x0-2, x0+12):
        print("  ", x, a[y,x].tolist(), round(float(lum[y,x])))