from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

root = Path(__file__).resolve().parents[1]
out = root / 'public/logos/portfolio-share.png'
S = 2
W,H = 1200,630
C = {'bg':'#183b3d','paper':'#f4f1ea','lime':'#d7f293','tile':'#eef1e8','line':'#a7c5a5','muted':'#b9d1c9','ink':'#233c3c'}
font_serif = '/System/Library/Fonts/Supplemental/Georgia.ttf'
font_sans = '/System/Library/Fonts/Avenir Next.ttc'

def font(size, serif=False, weight='regular'):
    if serif:return ImageFont.truetype(font_serif,int(size*S))
    return ImageFont.truetype(font_sans,int(size*S),index={'regular':7,'medium':5,'demi':2,'bold':0}[weight])

def box(draw, xy, **kw):
    draw.rounded_rectangle(tuple(int(v*S) for v in xy), radius=int(kw.pop('radius',0)*S), **kw)

def txt(draw, xy, value, size, fill, serif=False, weight='regular'):
    draw.text((int(xy[0]*S),int(xy[1]*S)),value,font=font(size,serif,weight),fill=fill,stroke_width=0)

im=Image.new('RGB',(W*S,H*S),C['bg'])
d=ImageDraw.Draw(im)
# Quiet editorial detail; the text and product marks remain the focus.
for i in range(7):
    d.line([(int((1010+i*28)*S),0),(int((785+i*28)*S),int(175*S))],fill='#21484a',width=2*S)
box(d,(35,31,1165,599),outline='#54817b',width=2*S,radius=0)
box(d,(58,48,207,80),fill=C['lime'],radius=0)
txt(d,(70,53),'G3NIE.TECH',14,C['ink'],weight='bold')
txt(d,(945,54),'PORTFOLIO',15,C['muted'],weight='demi')
# Name, with the exact spelling prominent at preview size.
txt(d,(55,95),'Zakaria',76,C['paper'],serif=True)
name_width=d.textbbox((0,0),'Zakaria',font=font(76,True))[2]/S
txt(d,(55+name_width+19,95),'Bounou.',76,C['lime'],serif=True)
d.line([(58*S,190*S),(1142*S,190*S)],fill=C['line'],width=2*S)
txt(d,(58,201),'SELECTED PROJECTS',14,C['lime'],weight='bold')
# Nine authentic app/platform marks, grouped into a compact 3 × 3 project index.
projects=[
 ('Miqat AI','miqat.png'),('Atelier Altagna','altagna.webp'),('BEON GmbH','beon.webp'),
 ('Nailah AI','nailah.png'),('OXEMT','oxemt.png'),('Tadartino','tadartino.webp'),
 ('Sakinah AI','sakinah.png'),('Wardak','wardak.png'),('Sahsah','sahsah.png'),
]
for i,(title,file) in enumerate(projects):
    col,row=i%3,i//3
    x,y=58+col*370,232+row*88
    box(d,(x,y,x+344,y+76),fill=C['tile'],radius=7)
    box(d,(x+9,y+8,x+71,y+68),fill='#2a2520' if file == 'altagna.webp' else '#ffffff',radius=6)
    logo=Image.open(root/'public/logos'/file).convert('RGBA')
    if file == 'tadartino.webp': logo=logo.crop((0,0,90,81))
    logo.thumbnail((54*S,52*S),Image.Resampling.LANCZOS)
    px=x*S+int((80*S-logo.width)/2)
    py=y*S+int((76*S-logo.height)/2)
    im.paste(logo,(px,py),logo)
    txt(d,(x+86,y+23),title,20,C['ink'],weight='demi')
# Contact strip and document labels are part of the image, so they are visual labels.
d.line([(58*S,506*S),(1142*S,506*S)],fill=C['line'],width=2*S)
# Phone icon: simple outlined handset inside a cream circle.
box(d,(58,527,90,559),fill=C['paper'],radius=16)
pts=[(67,535),(68,541),(72,546),(78,550),(83,551)]
d.line([(int(x*S),int(y*S)) for x,y in pts],fill=C['ink'],width=3*S,joint='curve')
d.line([(67*S,535*S),(71*S,533*S)],fill=C['ink'],width=4*S)
d.line([(83*S,551*S),(85*S,546*S)],fill=C['ink'],width=4*S)
txt(d,(100,531),'+33 7 43 96 98 24',15,C['paper'],weight='demi')
# Official service icon marks, cropped into neat square symbols.
for path,x in [(root/'assets/social/github-mark.png',300),(root/'assets/social/linkedin-mark.png',512)]:
    icon=Image.open(path).convert('RGBA').resize((32*S,32*S),Image.Resampling.LANCZOS)
    im.paste(icon,(x*S,527*S),icon)
txt(d,(342,531),'@zakariab0',15,C['paper'],weight='demi')
txt(d,(554,531),'in/zakariabounou',15,C['paper'],weight='demi')
box(d,(844,521,980,567),outline=C['lime'],width=2*S,radius=3)
box(d,(994,521,1142,567),fill=C['lime'],radius=3)
txt(d,(867,533),'RÉSUMÉ EN',15,C['paper'],weight='bold')
txt(d,(1017,533),'RÉSUMÉ FR',15,C['ink'],weight='bold')
# Small literal hint: the resume labels in a social image are visual, with live links on the website.
preview=im.resize((W,H),Image.Resampling.LANCZOS)
preview.save(out,optimize=True)
print(out, out.stat().st_size)
