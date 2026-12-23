from PIL import Image
import numpy as np
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png").convert("RGBA")
a = np.asarray(im).astype(np.int16)
lum = a[...,:3].mean(axis=2); al = a[...,3]
# самые светлые пиксели с альфой в области волос
reg = a[20:250, 430:900]
rl = reg[...,:3].mean(axis=2); ra = reg[...,3]
idx = np.dstack(np.unravel_index(np.argsort(-(np.where(ra>100, rl, 0)).ravel())[:30], rl.shape))[0]
for yy,xx in idx[:20]:
    print((int(xx+430), int(yy+20)), reg[yy,xx].tolist())
bg = Image.new("RGBA", im.size, (20,30,38,255))
comp = Image.alpha_composite(bg, im).convert("RGB")
comp.crop((520, 20, 620, 120)).resize((600, 600), Image.NEAREST).save(r"C:\Users\Obl1Que\Desktop\site\tools\all-can-zoom-speck.png")
print("saved speck zoom")