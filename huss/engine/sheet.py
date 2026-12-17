"""python3 sheet.py <stills_dir> out.png [cols]  - tile stills into a contact sheet"""
import sys,glob,cv2,numpy as np
I=[cv2.resize(cv2.imread(f),(300,533),interpolation=cv2.INTER_AREA) for f in sorted(glob.glob(sys.argv[1]+'/*.jpg'))]; n=int(sys.argv[3]) if len(sys.argv)>3 else 8
while len(I)%n: I.append(np.zeros_like(I[0]))
cv2.imwrite(sys.argv[2],np.vstack([np.hstack(I[i:i+n]) for i in range(0,len(I),n)]))
