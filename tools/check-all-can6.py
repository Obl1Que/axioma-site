from PIL import Image
import numpy as np
a = np.asarray(Image.open(r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png").convert("RGBA")).astype(np.int16)
h,w=a.shape[:2]; al=a[...,3]; rgb=a[...,:3].astype(np.float32); lum=rgb.mean(axis=2)
OFFS=[(dy,dx) for dy in (-1,0,1) for dx in (-1,0,1) if not(dx==0 and dy==0)]
solid = al==255
pad=np.pad(~solid,1,constant_values=True); adj=np.zeros_like(solid)
for dy,dx in OFFS: adj |= pad[1+dy:1+dy+h,1+dx:1+dx+w]
boundary = solid & adj
sp=np.pad(solid.astype(np.float32),1); lp=np.pad(lum,1)
sum=np.zeros((h,w),np.float32); cnt=np.zeros((h,w),np.float32)
for dy,dx in OFFS:
    m=sp[1+dy:1+dy+h,1+dx:1+dx+w]
    sum += lp[1+dy:1+dy+h,1+dx:1+dx+w]*m; cnt += m
mean_nb = sum/np.maximum(cnt,1)
diff = lum - mean_nb
for th in (40, 30, 25, 20):
    c = boundary & (cnt>0) & (diff>th) & (lum>100)
    print("th", th, "->", int(c.sum()))
c = boundary & (cnt>0) & (diff>25) & (lum>100)
ys,xs = np.where(c)
print(list(zip(xs[:30].tolist(), ys[:30].tolist())))