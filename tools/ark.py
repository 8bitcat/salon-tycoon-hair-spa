# python tools/ark.py ut.png kolumner bild1 bild2 …  – lägger skärmbilder bredvid varandra
import sys
from PIL import Image
I=[Image.open(x).convert('RGB') for x in sys.argv[3:]]; n=int(sys.argv[2]); W=max(i.width for i in I); H=max(i.height for i in I); A=Image.new('RGB',(W*n,H*((len(I)+n-1)//n)))
for i,x in enumerate(I): A.paste(x,(i%n*W,i//n*H))
A.save(sys.argv[1])
