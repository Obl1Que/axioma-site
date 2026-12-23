from PIL import Image
import numpy as np
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png").convert("RGBA")
a = np.asarray(im).astype(np.float32)
reg = a[20:120, 520:620]
comp = reg[...,:3].mean(axis=2)*(reg[...,3]/255) + 29*(1-reg[...,3]/255)
idx = np.argsort(-comp.ravel())[:25]
ys,xs = np.unravel_index(idx, comp.shape)
for y,x in zip(ys.tolist(), xs.tolist()):
    print((x+520,y+20), "comp %.0f"%comp[y,x], "rgba", reg[y,x].astype(int).tolist())
print("median comp", np.median(comp))