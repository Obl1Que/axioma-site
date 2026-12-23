from PIL import Image
import numpy as np
a = np.asarray(Image.open(r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png").convert("RGBA")).astype(np.int16)
reg = a[20:120, 520:620]
lum = reg[...,:3].mean(axis=2); al=reg[...,3]
cand = np.argwhere((lum>70) & (al>20))
cand = sorted(cand.tolist(), key=lambda p: -lum[p[0],p[1]])[:30]
for yy,xx in cand[:20]:
    print((int(xx+520), int(yy+20)), reg[yy,xx].tolist(), round(float(lum[yy,xx])))