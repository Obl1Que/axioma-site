from PIL import Image
import numpy as np
P = r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png"
im = Image.open(P).convert("RGBA")
bg = Image.new("RGBA", im.size, (20, 30, 38, 255))
comp = Image.alpha_composite(bg, im).convert("RGB")
comp.save(r"C:\Users\Obl1Que\Desktop\site\tools\all-can-dark.png")
# зум фрагментов: голова/волосы, кружка, книги, ноутбук
w,h = comp.size
comp.crop((420, 0, 900, 330)).resize((960, 660), Image.NEAREST).save(r"C:\Users\Obl1Que\Desktop\site\tools\all-can-zoom-head.png")
comp.crop((0, 380, 460, 800)).resize((920, 840), Image.NEAREST).save(r"C:\Users\Obl1Que\Desktop\site\tools\all-can-zoom-books.png")
print("saved")