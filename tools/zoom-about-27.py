from PIL import Image
im = Image.open(r"C:\Users\Obl1Que\Desktop\site\screenshots\27-about.png")
im.crop((120, 60, 700, 520)).resize((1160, 920), Image.LANCZOS).save(r"C:\Users\Obl1Que\Desktop\site\tools\about-27-zoom.png")
print("saved")