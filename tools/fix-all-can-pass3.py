from PIL import Image
import numpy as np
P = r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png"
a = np.asarray(Image.open(P).convert("RGBA")).astype(np.float32)
h,w = a.shape[:2]
alpha = a[...,3].copy(); rgb = a[...,:3].copy()
OFFS=[(dy,dx) for dy in (-1,0,1) for dx in (-1,0,1) if not(dx==0 and dy==0)]
B = 254.0

def stats(alpha, rgb):
    op = alpha > 0
    pad = np.pad(op,1,constant_values=False); nb=np.zeros_like(op)
    for dy,dx in OFFS: nb |= ~pad[1+dy:1+dy+h,1+dx:1+dx+w]
    boundary = op & nb
    solid = alpha == 255
    sp = np.pad(solid.astype(np.float32),1)
    rp = np.pad(rgb, ((1,1),(1,1),(0,0)))
    lp = np.pad(rgb.mean(axis=2).astype(np.float32),1)
    sumc = np.zeros((h,w,3),np.float32); cnt=np.zeros((h,w),np.float32); suml=np.zeros((h,w),np.float32)
    for dy,dx in OFFS:
        m = sp[1+dy:1+dy+h,1+dx:1+dx+w]
        sumc += rp[1+dy:1+dy+h,1+dx:1+dx+w]*m[...,None]
        suml += lp[1+dy:1+dy+h,1+dx:1+dx+w]*m
        cnt += m
    F = sumc/np.maximum(cnt[...,None],1)
    mean_l = suml/np.maximum(cnt,1)
    diff = rgb.mean(axis=2) - mean_l
    cand = boundary & (cnt>0) & (diff>40) & (rgb.mean(axis=2)>100)
    return boundary, cand, F, cnt

total=0
for it in range(12):
    boundary, cand, F, cnt = stats(alpha, rgb)
    n=int(cand.sum()); print("iter",it,"candidates",n)
    if n==0: break
    ys,xs = np.where(cand)
    for y,x in zip(ys.tolist(), xs.tolist()):
        C = rgb[y,x]; ff = F[y,x]
        v = ff - B; wv = C - B
        d = float((v*v).sum())
        if d < 900: continue
        ae = float(np.clip((wv*v).sum()/d, 0.0, 1.0))
        alpha[y,x] = ae*255.0; rgb[y,x] = ff
    total += n
print("total changed:", total)
out = np.dstack([np.clip(rgb,0,255).astype(np.uint8), np.clip(alpha,0,255).astype(np.uint8)])
Image.fromarray(out, "RGBA").save(P, optimize=True)
print("saved; semi:", int(((out[...,3]>0)&(out[...,3]<255)).sum()))