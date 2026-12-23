from PIL import Image
import numpy as np
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\tools\uni-source.png")
a = np.asarray(im)
print("shape", a.shape, "alpha range", a[...,3].min(), a[...,3].max())
rgb = a[..., :3].astype(np.int16)
print("sample pixels:", im.getpixel((0,0)), im.getpixel((5,5)), im.getpixel((30,30)), im.getpixel((100,300)), im.getpixel((1500,300)), im.getpixel((2000,50)), im.getpixel((2550,520)))
# гистограмма яркости
lum = rgb.mean(axis=2)
import collections
h,_ = np.histogram(lum, bins=[0,40,80,120,160,200,230,245,256])
print("lum hist:", h.tolist())
# доля тёмных (<80) по строкам — где рамка/фон
rows = (lum < 80).mean(axis=1)
print("rows dark share: top", np.round(rows[:30].mean(),2), "mid", np.round(rows[200:300].mean(),2), "bottom", np.round(rows[-15:].mean(),2))
cols = (lum < 80).mean(axis=0)
print("cols dark: left", np.round(cols[:20].mean(),2), "right", np.round(cols[-20:].mean(),2))