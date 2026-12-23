from PIL import Image
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\screenshots\11-desktop-hero.png").convert("RGB")
px = im.load()
w, h = im.size
print("shot:", w, h)
# маpquee: CSS y 815..869 -> px 1630..1738, cutout x CSS 854..1184 -> px 1708..2368
for cy in (820, 830, 840):
    y = cy * 2
    row = [px[x, y] for x in range(1708, 2368, 6)]
    non_marq = sum(1 for c in row if not (abs(c[0]-217)<16 and abs(c[1]-233)<16 and abs(c[2]-255)<16))
    print("CSS y=%d (in marquee): non-marquee px %d / %d" % (cy, non_marq, len(row)), "sample:", row[::14][:6])
# лента вне фото должна оставаться лентой
row2 = [px[x, 830*2] for x in range(100, 600, 10)]
print("marquee left side sample:", row2[:5])
# реплика по центру: белый пузырь в CSS 846..1192 x 150..201 -> px 1692..2384 x 300..402
row3 = [px[x, 350] for x in range(1700, 2380, 10)]
whites = sum(1 for c in row3 if c[0] > 248 and c[1] > 248 and c[2] > 248)
print("speech row whites:", whites, "/", len(row3))