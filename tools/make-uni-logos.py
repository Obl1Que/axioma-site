from PIL import Image, ImageDraw
import numpy as np, hashlib, os

src = Image.open(r"C:\Users\Obl1Que\Desktop\site\tools\uni-source.png").convert("RGB")
outdir = r"C:\Users\Obl1Que\Desktop\site\img\uni"
os.makedirs(outdir, exist_ok=True)
arr = np.asarray(src).astype(np.int16)
bg = np.array([252, 246, 255])
mask = np.abs(arr - bg).max(axis=2) > 28
w, h = src.size

def bbox_center(cx, cy, half=68):
    x0 = max(0, cx-half); x1 = min(w, cx+half); y0 = max(0, cy-half); y1 = min(h, cy+half)
    m = mask[y0:y1, x0:x1]
    ys, xs = np.where(m)
    return (x0 + (xs.min()+xs.max()) / 2, y0 + (ys.min()+ys.max()) / 2)

crops = []
for row, (cy, start) in enumerate([(249, 181), (397, 236)]):
    for i in range(17):
        cx = start + 136*i
        ccx, ccy = bbox_center(cx, cy)
        half = 66
        box = (int(round(ccx-half)), int(round(ccy-half)), int(round(ccx-half))+132, int(round(ccy-half))+132)
        c = src.crop(box).convert("RGBA")
        # круглая маска (суперсэмплинг 4x)
        big = Image.new("L", (132*4, 132*4), 0)
        d = ImageDraw.Draw(big)
        d.ellipse((6, 6, 132*4-7, 132*4-7), fill=255)
        a = big.resize((132, 132), Image.LANCZOS)
        c.putalpha(a)
        crops.append(c)

# дедупликация по perceptual hash (8x8 ср. яркость)
def phash(im):
    g = im.convert("L").resize((8, 8))
    p = list(g.getdata()); avg = sum(p)/len(p)
    return "".join("1" if v > avg else "0" for v in p)

unique = {}
for c in crops:
    k = phash(c)
    if k not in unique: unique[k] = c
print("crops:", len(crops), "unique:", len(unique))

for i, (k, c) in enumerate(unique.items()):
    c.save(os.path.join(outdir, "uni-%02d.png" % (i+1)), optimize=True)
print("saved", len(unique), "logos to", outdir)
tot = sum(os.path.getsize(os.path.join(outdir, f)) for f in os.listdir(outdir))
print("total size:", tot, "bytes")
# проверим уголки прозрачны, центр нет
c0 = Image.open(os.path.join(outdir, "uni-01.png"))
print("corner alpha:", c0.getpixel((0,0))[3], "center:", c0.getpixel((66,66)))