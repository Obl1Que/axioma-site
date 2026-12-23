from PIL import Image
import numpy as np
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\tools\uni-source.png").convert("RGB")
w, h = im.size
arr = np.asarray(im).astype(np.int16)
bg = np.array([252, 246, 255])
mask = np.abs(arr - bg).max(axis=2) > 28

def check(cx, cy, half=68):
    x0=max(0,cx-half); x1=min(w,cx+half); y0=max(0,cy-half); y1=min(h,cy+half)
    m = mask[y0:y1, x0:x1]
    ys, xs = np.where(m)
    if len(xs)==0: return None
    return (x0+xs.min(), y0+ys.min(), xs.max()-xs.min()+1, ys.max()-ys.min()+1, round(m.mean(),2))

print("ROW1 (cy=249):")
for i in range(19):
    cx = 181 + 136*i
    print(i+1, cx, check(cx, 249))
print("ROW2 (cy=397):")
for i in range(19):
    cx = 236 + 136*i
    print(i+1, cx, check(cx, 397))