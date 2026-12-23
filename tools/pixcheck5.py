from PIL import Image
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\screenshots\10-desktop-hero.png").convert("RGB")
w, h = im.size
print("hero shot:", w, h)
px = im.load()

# ищем полосу бегущей строки (#D9E9FF) по левому краю
marq_rows = [y for y in range(h) if all(abs(px[20, y][i] - c) < 10 for i, c in enumerate((217, 233, 255)))]
print("marquee rows (px):", (min(marq_rows), max(marq_rows)) if marq_rows else None, "-> css", (min(marq_rows)//2, max(marq_rows)//2) if marq_rows else None)

# CSS: photo box 854..1184 x 174..841 -> px *2
bx0, bx1, by0, by1 = 854*2, 1184*2, 174*2, 841*2
print("photo box px:", bx0, bx1, by0, by1)
# углы рамки изображения — должны быть фоном (прозрачно), не белым
for label, (x, y) in [("top-left", (bx0+8, by0+8)), ("top-right", (bx1-8, by0+8)), ("bottom-left", (bx0+8, by1-20)), ("center", ((bx0+bx1)//2, (by0+by1)//2)), ("torso", (bx0+200, by0+500)), ("left of photo", (bx0-40, (by0+by1)//2))]:
    print(label, (x, y), "->", px[x, y])

if marq_rows:
    my = (min(marq_rows) + max(marq_rows)) // 2
    row = [px[x, my] for x in range(bx0, bx1, 8)]
    non_marq = sum(1 for c in row if not (abs(c[0]-217)<14 and abs(c[1]-233)<14 and abs(c[2]-255)<14))
    print("at marquee midline y=", my, "non-marquee px in photo x-range:", non_marq, "/", len(row))
    print("sample colors at midline:", row[::6][:10])

# сколько белых пикселей в области фото (должно быть мало — только одежда/блики)
cnt = 0; tot = 0
for y in range(by0, by1, 4):
    for x in range(bx0, bx1, 4):
        r, g, b = px[x, y]; tot += 1
        if r > 248 and g > 248 and b > 248: cnt += 1
print("pure-white share in photo box: %.1f%%" % (100*cnt/tot))