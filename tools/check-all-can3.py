from PIL import Image
import numpy as np
P = r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png"
a = np.asarray(Image.open(P).convert("RGBA")).astype(np.int16)
h,w = a.shape[:2]; al = a[...,3].astype(np.int32); rgb=a[...,:3].astype(np.float32); lum=rgb.mean(axis=2)
OFFS=[(dy,dx) for dy in (-1,0,1) for dx in (-1,0,1) if not(dx==0 and dy==0)]
solid = al==255
pad = np.pad(~solid, 1, constant_values=True)
adj_ns = np.zeros_like(solid)
for dy,dx in OFFS: adj_ns |= pad[1+dy:1+dy+h,1+dx:1+dx+w]
boundary = solid & adj_ns
# средняя яркость solid-соседей
lp=np.pad(lum.astype(np.float32),1); sp=np.pad(solid.astype(np.float32),1)
sum=np.zeros((h,w),np.float32); cnt=np.zeros((h,w),np.float32)
for dy,dx in OFFS:
    sum += lp[1+dy:1+dy+h,1+dx:1+dx+w]*sp[1+dy:1+dy+h,1+dx:1+dx+w]
    cnt += sp[1+dy:1+dy+h,1+dx:1+dx+w]
mean_nb = sum/np.maximum(cnt,1)
diff = lum - mean_nb
cand = boundary & (cnt>0) & (diff>40) & (lum>140)
print("solid boundary:", int(boundary.sum()), "candidates:", int(cand.sum()))
ys,xs = np.where(cand)
print(list(zip(xs[:40].tolist(), ys[:40].tolist())))
for i in range(min(10,len(xs))):
    x,y=int(xs[i]),int(ys[i]); print("  ", (x,y), a[y,x].tolist(), "mean_nb %.0f" % mean_nb[y,x])
# общий список светлых solid пикселей на границе
bb = boundary & (lum>235)
print("boundary lum>235:", int(bb.sum()))