from PIL import Image
import numpy as np
a = np.asarray(Image.open(r"C:\Users\Obl1Que\Desktop\site\img\src\mascot-all-can.png").convert("RGBA")).astype(np.int16)
for y in range(50, 62):
    row = []
    for x in range(570, 584):
        p = a[y,x]
        row.append("%3d|%3d" % (round(p[:3].mean()), p[3]) if p[3] else "   -  ")
    print(y, " ".join(row))
print("px 576,55:", a[55,576].tolist())
print("px 575,55:", a[55,575].tolist(), "px 577,55:", a[55,577].tolist())