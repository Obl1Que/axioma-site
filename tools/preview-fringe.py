from PIL import Image
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\img\mascot-invite.png").convert("RGBA")
bg = Image.new("RGBA", im.size, (29, 53, 87, 255))
comp = Image.alpha_composite(bg, im).convert("RGB")
# кроп головы/руки вверху и увеличим x2
w, h = comp.size
crop = comp.crop((180, 0, 700, 420)).resize((1040, 840), Image.NEAREST)
crop.save(r"C:\Users\Obl1Que\Desktop\site\tools\preview-fringe.png")
print("saved crop", crop.size)