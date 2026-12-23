from PIL import Image
import os
BASE = r"C:\Users\Obl1Que\Desktop\site\img"
names = ["mascot-main.png", "mascot-point.png", "mascot-calc.png", "mascot-like.png", "mascot-think.png", "mascot-china.png", "mascot-invite.png"]
thumb_h = 300
cells = []
for n in names:
    im = Image.open(os.path.join(BASE, n)).convert("RGBA")
    w, h = im.size
    tw = int(w * thumb_h / h)
    im = im.resize((tw, thumb_h), Image.LANCZOS)
    cell = Image.new("RGBA", (tw + 20, thumb_h + 20), (29, 53, 87, 255))
    cell.alpha_composite(im, (10, 10))
    cells.append(cell)
W = sum(c.size[0] for c in cells)
sheet = Image.new("RGB", (W, thumb_h + 20), (29, 53, 87))
x = 0
for c in cells:
    sheet.paste(c.convert("RGB"), (x, 0)); x += c.size[0]
sheet.save(r"C:\Users\Obl1Que\Desktop\site\tools\contact-sheet.png")
print("sheet", sheet.size)