from PIL import Image
import numpy as np
P = r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png"
a = np.asarray(Image.open(P).convert("RGBA")).astype(np.float32)
h,w = a.shape[:2]
alpha = a[...,3].copy(); rgb = a[...,:3].copy()
OFFS=[(dy,dx) for dy in (-1,0,1) for dx in (-1,0,1) if not(dx==0 and dy==0)]
B = 254.0

def boundary_and_stats(alpha, rgb):
    solid = alpha == 255
    nonsolid = alpha < 255
    pad = np.pad(nonsolid, 1, constant_values=True)
    adj = np.zeros_like(solid)
    for dy,dx in OFFS: adj |= pad[1+dy:1+dy+h,1+dx:1+dx+w]
    boundary = solid & adj
    lum = rgb.mean(axis=2)
    lp = np.pad(lum.astype(np.float32),1); sp = np.pad(solid.astype(np.float32),1)
    sumc = np.zeros((h,w,3), np.float32); cnt = np.zeros((h,w), np.float32)
    for dy,dx in OFFS:
        m = sp[1+dy:1+dy+h,1+dx:1+dx+w]
        sumc += np.pad(rgb, ((1,1),(1,1),(0,0)))[1+dy:1+dy+h,1+dx:1+dx+w] * m[...,None]
        cnt += m
    F = sumc / np.maximum(cnt[...,None], 1)
    nlum = np.pad(lum.astype(np.float32),1); nsum=np.zeros((h,w),np.float32); ncnt=np.zeros((h,w),np.float32)
    for dy,dx in OFFS:
        nsum += nlum[1+dy:1+dy+h,1+dx:1+dx+w]*sp[1+dy:1+dy+h,1+dx:1+dx+w]
        ncnt += sp[1+dy:1+dy+h,1+dx:1+dx+w]
    mean_nb = nsum / np.maximum(ncnt,1)
    diff = lum - mean_nb
    cand = boundary & (cnt>0) & (diff>40) & (lum>140)
    return boundary, cand, F

total = 0
for it in range(8):
    boundary, cand, F = boundary_and_stats(alpha, rgb)
    n = int(cand.sum())
    print("iter", it, "candidates", n)
    if n == 0: break
    ys,xs = np.where(cand)
    for y,x in zip(ys.tolist(), xs.tolist()):
        C = rgb[y,x]; ff = F[y,x]
        v = ff - B; wv = C - B
        d = float((v*v).sum())
        if d < 900: continue
        ae = float(np.clip((wv*v).sum()/d, 0.0, 1.0))
        alpha[y,x] = ae*255.0
        rgb[y,x] = ff
    total += n
print("total changed:", total)
out = np.dstack([np.clip(rgb,0,255).astype(np.uint8), np.clip(alpha,0,255).astype(np.uint8)])
Image.fromarray(out, "RGBA").save(P, optimize=True)
print("saved; semi:", int(((out[...,3]>0)&(out[...,3]<255)).sum()))