from PIL import Image
import numpy as np, shutil, os

P = r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png"
BK = os.path.join(os.environ.get("TEMP", r"C:\Users\Obl1Que\AppData\Local\Temp"), "mascot-all-can-backup.png")
shutil.copy2(P, BK)
print("backup:", BK)

a = np.asarray(Image.open(P).convert("RGBA")).astype(np.float32)
h, w = a.shape[:2]
orig_alpha = a[..., 3].astype(np.uint8)
opaque = orig_alpha > 0
rgb = a[..., :3].copy()
OFFS = [(dy, dx) for dy in (-1, 0, 1) for dx in (-1, 0, 1) if not (dx == 0 and dy == 0)]
pad = np.pad(opaque, 1, constant_values=False)
nb = np.zeros_like(opaque)
for dy, dx in OFFS:
    nb |= ~pad[1+dy:1+dy+h, 1+dx:1+dx+w]
ring0 = opaque & nb
inner = opaque & ~ring0
inner_p = np.pad(inner, 1)
rgb_p = np.pad(rgb, ((1,1),(1,1),(0,0)))
sumc = np.zeros((h,w,3), dtype=np.float32); cnt = np.zeros((h,w), dtype=np.float32)
for dy, dx in OFFS:
    m = inner_p[1+dy:1+dy+h, 1+dx:1+dx+w].astype(np.float32)
    sumc += rgb_p[1+dy:1+dy+h, 1+dx:1+dx+w] * m[..., None]
    cnt += m
F = np.where(cnt[..., None] > 0, sumc / np.maximum(cnt[..., None], 1), rgb)
B = 254.0
v = F - B; wv = rgb - B
denom = (v*v).sum(axis=2); num = (wv*v).sum(axis=2)
a_est = np.clip(num / np.maximum(denom, 1e-6), 0.0, 1.0)
bad = (denom < 900.0) | (cnt < 1)
a_est = np.where(bad, 1.0, a_est)
new_alpha = orig_alpha.astype(np.float32).copy()
new_alpha[ring0] = a_est[ring0] * 255.0
out_rgb = rgb.copy()
out_rgb[ring0] = F[ring0]
out = np.dstack([np.clip(out_rgb, 0, 255).astype(np.uint8), np.clip(new_alpha, 0, 255).astype(np.uint8)])
Image.fromarray(out, "RGBA").save(P, optimize=True)
print("pass1 done. ring0:", int(ring0.sum()), "semi:", int(((new_alpha>0)&(new_alpha<255)).sum()), "forced opaque bad:", int((ring0 & bad).sum()))

# контроль: яркие граничные пиксели после pass1
al2 = out[...,3].astype(np.int16); lum = out[...,:3].astype(np.int16).mean(axis=2)
op2 = al2>0; pad2 = np.pad(op2,1,constant_values=False); nb2=np.zeros_like(op2)
for dy,dx in OFFS: nb2 |= ~pad2[1+dy:1+dy+h,1+dx:1+dx+w]
border2 = op2 & nb2
print("after pass1: border:", int(border2.sum()), "bright>240:", int((border2&(lum>240)).sum()), "bright>220:", int((border2&(lum>220)).sum()), "alpha==255 on border:", int((border2&(al2==255)).sum()))