from PIL import Image
im = Image.open("C:/Users/Obl1Que/Desktop/site/screenshots/33m-full.png")
w, h = im.size
print(w, h)
scale = 0.55
nh = int(h * scale)
imm = im.resize((int(w * scale), nh))
# contact sheet: 5 columns
cols = 5
ch = (nh + cols - 1) // cols
sheet = Image.new("RGB", (imm.width * cols + 8 * (cols - 1), ch), "white")
for i in range(cols):
    crop = imm.crop((0, i * ch, imm.width, min(nh, (i + 1) * ch)))
    sheet.paste(crop, (i * (imm.width + 8), 0))
sheet.save("C:/Users/Obl1Que/Desktop/site/screenshots/33m-full-sheet.png")
print("sheet", sheet.size)