from PIL import Image
import numpy as np
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\tools\uni-source.png").convert("RGB")
w, h = im.size
arr = np.asarray(im).astype(np.int16)
bg = np.array([252, 246, 255])
mask = np.abs(arr - bg).max(axis=2) > 28

# ищем строки с логотипами: по вертикальной проекции
rowsum = mask[:, 60:w-60].sum(axis=1)
bands = []
inb = False
for y in range(h):
    if rowsum[y] > 40 and not inb: inb = True; s = y
    if rowsum[y] <= 40 and inb: inb = False; bands.append((s, y))
print("row bands:", bands)
for (y0, y1) in bands:
    if y1 - y0 < 80: continue
    colsum = mask[y0:y1, :].sum(axis=0)
    runs = []
    inr = False
    for x in range(w):
        if colsum[x] > 6 and not inr: inr = True; xs = x
        if colsum[x] <= 6 and inr: inr = False; runs.append((xs, x))
    # объединяем близкие пробелы < 10px
    merged = []
    for r in runs:
        if merged and r[0] - merged[-1][1] < 12: merged[-1] = (merged[-1][0], r[1])
        else: merged.append(list(r) if False else (r[0], r[1]))
    print("band", (y0, y1), "runs:", len(merged))
    for i, (a, b) in enumerate(merged):
        print(i, a, b, "w", b - a)