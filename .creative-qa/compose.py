from PIL import Image,ImageOps,ImageDraw,ImageFilter
from pathlib import Path
import base64,io
root=Path('.creative-qa')
src=Path('portfolio/assets/optimized')
def raw(name):
    return Image.open(io.BytesIO(base64.b64decode((root/(name+'.b64')).read_text()))).convert('RGB')
def pub(name):
    return Image.open(src/(name+'.webp')).convert('RGB')
# All artwork is original portfolio content. Crops preserve artwork rather than repaint it.
doll=raw('doll'); character=raw('character'); userpic=raw('userpic'); social=raw('social')
present=pub('presentations')
# Use two slides from the sample sheet, avoiding a miniature contact sheet.
present=present.crop((int(present.width*.008),int(present.height*.065),int(present.width*.55),int(present.height*.25)))
poster=pub('poster-gothic')
poster=poster.crop((0,0,poster.width//3,poster.height//3))
merch=pub('streetwear')
merch=merch.crop((int(merch.width*.15),int(merch.height*.13),int(merch.width*.79),int(merch.height*.58)))
social=social.crop((0,int(social.height*.38),social.width,int(social.height*.76)))
web=pub('web')
web=web.crop((0,0,web.width,int(web.height*.56)))
info=pub('infographic')
W,H=1440,820
canvas=Image.new('RGB',(W,H),'#e8e2d9')
# A compact gallery wall: one strong vertical anchor and mixed editorial proportions.
def tile(im, box, fill='#f4eee5', cover=False, center=(.5,.5)):
    x,y,w,h=box
    shadow=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(shadow);d.rounded_rectangle((x+3,y+5,x+w+3,y+h+5),radius=8,fill=(38,28,21,80))
    canvas.paste(shadow.filter(ImageFilter.GaussianBlur(5)),(0,0),shadow.filter(ImageFilter.GaussianBlur(5)))
    frame=Image.new('RGB',(w,h),fill)
    inner=(w-10,h-10)
    fitted=ImageOps.fit(im,inner,Image.Resampling.LANCZOS,centering=center) if cover else ImageOps.contain(im,inner,Image.Resampling.LANCZOS)
    frame.paste(fitted,((w-fitted.width)//2,(h-fitted.height)//2))
    canvas.paste(frame,(x,y))
tile(doll,(18,18,390,784),'#f4dce0')
tile(present,(420,18,602,202),'#14202c')
tile(userpic,(1034,18,388,202),'#061b2b')
tile(character,(420,232,278,400),'#dedbdb',True,(.5,.28))
tile(poster,(710,232,260,400),'#1c1b19')
tile(web,(982,232,440,400),'#eee6ed',True,(.5,.2))
tile(social,(420,644,435,158),'#f6f7fa')
tile(merch,(867,644,555,158),'#151515',True,(.5,.45))
# Keep the main illustrative collage lightweight. Artwork labels remain on the originals.
out=Path('portfolio/assets/optimized/creative-collage-20261212.webp')
canvas.save(out,'WEBP',quality=84,method=6)
assert out.stat().st_size<450000
print('COLLAGE',out,canvas.size,out.stat().st_size)
