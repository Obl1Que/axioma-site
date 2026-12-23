from PIL import Image
import numpy as np, os
from collections import deque
orig = np.asarray(Image.open(os.path.join(os.environ.get("TEMP", r"C:\Users\Obl1Que\AppData\Local\Temp"), "mascot-all-can-backup.png")).convert("RGBA")).astype(np.int16)
cur = np.asarray(Image.open(r"C:\Users\Obl1Que\Desktop\site\img\mascot-all-can.png").convert("RGBA")).astype(np.int16)
for nm, a in (("orig", orig), ("cur", cur)):
    op = a[...,3]>0
    ys,xs = np.where(op)
    print(nm, "opaque", int(op.sum()), "bbox", (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())), "semi", int(((a[...,3]>0)&(a[...,3]<255)).sum()))
op1 = orig[...,3]>0; op2 = cur[...,3]>0
print("alpha>0 identical mask:", bool((op1==op2).all()), "| diff", int((op1!=op2).sum()))
print("changed pixels total:", int((orig!=cur).any(axis=2).sum()))
# components cur
op = op2; h,w = op.shape; vis=np.zeros_like(op); comps=[]
for y0 in range(h):
    for x0 in range(w):
        if op[y0,x0] and not vis[y0,x0]:
            dq=deque([(x0,y0)]); vis[y0,x0]=True; c=0
            while dq:
                x,y=dq.popleft(); c+=1
                for nx,ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                    if 0<=nx<w and 0<=ny<h and op[ny,nx] and not vis[ny,nx]:
                        vis[ny,nx]=True; dq.append((nx,ny))
            comps.append(c)
comps.sort(reverse=True)
print("components:", comps)