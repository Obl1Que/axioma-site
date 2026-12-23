from PIL import Image
import numpy as np
from pathlib import Path
BASE = Path(r"C:\Users\Obl1Que\Desktop\site\img")
names = ["show_finger_with_notebook", "come_on", "hmmm", "china_lore", "calculating", "great_job"]
for n in names:
    im = Image.open(BASE / (n + ".jpg")).convert("RGB")
    w, h = im.size
    a = np.asarray(im).astype(np.int16)
    mn = a.min(axis=2); mx = a.max(axis=2)
    nw = (mn > 228) & ((mx - mn) < 30)
    print("==", n, w, h, "corner:", im.getpixel((2,2)), "nearwhite: %.1f%%" % (100*nw.mean()))
    for yy in (h-60, h-30, h-10):
        print("   row", yy, "center:", im.getpixel((w//2, yy)), "left:", im.getpixel((w//4, yy)))
    if n == "calculating":
        for pt in [(700,80),(760,200),(700,300),(880,100),(650,60),(600,130)]:
            print("   bubble sample", pt, im.getpixel(pt))
    if n == "hmmm":
        for pt in [(660,70),(650,120),(690,50)]:
            print("   qmark sample", pt, im.getpixel(pt))
    if n == "come_on":
        for pt in [(130,320),(170,340),(100,350)]:
            print("   spark sample", pt, im.getpixel(pt))