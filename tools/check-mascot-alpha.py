from PIL import Image
import glob
for f in ["img/mascot-invite.png","img/mascot-china.png","img/mascot-think.png","img/mascot-like.png","img/mascot-main.png","img/mascot-point.png","img/mascot-calc.png","img/mascot-all-can.png"]:
    im = Image.open("C:/Users/Obl1Que/Desktop/site/" + f)
    w,h = im.size
    bb = im.getchannel("A").getbbox() if im.mode == "RGBA" else None
    print(f, w, h, "alpha bbox:", bb, "crop %:", None if not bb else (round((1-(bb[3]-bb[1])/h)*100,1), round((1-(bb[2]-bb[0])/w)*100,1)))