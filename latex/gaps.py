import sys,subprocess,glob,os
from PIL import Image
b=sys.argv[1];d=f'/tmp/claude-1000/s/256143762771/scratchpad/g{b}';os.makedirs(d,exist_ok=True)
for f in glob.glob(d+'/*'):os.remove(f)
subprocess.run(['pdftoppm','-r','30','-png',f'book-{b}.pdf',d+'/p'])
res=[]
for i,f in enumerate(sorted(glob.glob(d+'/*.png'))):
    im=Image.open(f).convert('RGB');w,h=im.size
    bg=im.getpixel((5,h//2))
    if abs(bg[0]-255)>8 or abs(bg[1]-247)>12: continue   # colored opener / cover
    top=int(h*0.09);bot=int(h*0.885)   # between header and footer
    last=top
    for y in range(top,bot):
        row=[im.getpixel((x,y)) for x in range(int(w*.09),int(w*.91),3)]
        if any(sum(abs(a-c) for a,c in zip(p,bg))>40 for p in row): last=y
    gap=(bot-last)/(bot-top)
    res.append((i+1,round(gap*100)))
th=int(sys.argv[2]) if len(sys.argv)>2 else 20
print(b,'pages with >%d%% empty bottom:'%th,[r for r in res if r[1]>th])
