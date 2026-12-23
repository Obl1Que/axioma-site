from PIL import Image
import numpy as np
a = np.asarray(Image.open(r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png").convert("RGBA")).astype(np.int16)
for y in range(49, 61):
    row=[]
    for x in range(568, 584):
        p=a[y,x]; row.append("%3d|%3d" % (round(p[:3].mean()), p[3]))
    print(y, " ".join(row))