from PIL import Image
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\screenshots\27-about.png").convert("RGB")
pts = {"far left": (30,150), "above-left": (200,95), "above-center": (400,95), "left of img": (60,250), "right of img": (650,250), "below": (400,500), "far right": (1000,150)}
for k,(x,y) in pts.items(): print(k, (x,y), im.getpixel((x,y)))