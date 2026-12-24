from pathlib import Path
from PIL import Image,ImageFont,ImageDraw,ImageFilter
import os,json,math,functools,subprocess,time,sys
shots=json.load(open('shots.json'))
names='临水观亭 曲径入园 月洞寻幽 梅径拾光 花间月洞 月门框景 南庭小径 草际花径 疏影水廊 松汀晚照 松下听风 依汀观舟 云上望亭 青瓦重檐 檐铃寄春 花间望亭 映水听荷 临池观鲤 锦鳞相随 换一尾 檐下听风 一盏清茗 与你看夕阳 石畔相依 灯下相依 廊灯初上 松汀月色 月下长衣亭 星河望亭'.split()
assert len(names)==len(shots)
fonts=Path(os.environ['PAVILION_FONT_DIR'])
@functools.lru_cache(16)
def font(name,size):
 f=ImageFont.truetype(str(fonts/(name+'.ttf')),size)
 if name=='song':f.set_variation_by_axes([600])
 return f
def ease(t):
 x=max(0,min(1,t));return x*x*(3-2*x)
def title(night):
 img=Image.new('RGBA',(870,950))
 d=ImageDraw.Draw(img)
 for y in range(950):
  k=ease(y/110)*ease((950-y)/300)
  d.line((0,y,870,y),fill=(10,22,24,int(k*115)))
 a=img.getchannel('A')
 f=Image.new('L',img.size);df=ImageDraw.Draw(f)
 for i in range(870):df.line((i,0,i,950),fill=round(255*ease((860-i)/483)))
 from PIL import ImageChops
 img.putalpha(ImageChops.multiply(a,f))
 def col(s,x,y,size,step,face):
  for c in s:
   d.text((x+1,y+3),c,anchor='mm',font=font(face,size),fill='#181c18ac')
   d.text((x,y),c,anchor='mm',font=font(face,size),fill='#fff2cf')
   y+=step
 if not night:
  col('长衣亭',454,258,133,150,'ink')
  col('予张依婷',281,230,48,66,'song')
  x,y=281,535
 else:
  col('此生相守鬓成霜',407,198,65,79,'wenkai')
  col('愿挽星河缀嫁裳',292,198,65,79,'wenkai')
  x,y=170,633
 d.rounded_rectangle((x-31,y-45,x+31,y+54),4,fill='#9e3526')
 d.rounded_rectangle((x-26,y-39,x+26,y+48),3,outline='#f4d3a2',width=2)
 col('依婷',x,y-14,37,40,'ink')
 return img
def lower(j):
 img=Image.new('RGBA',(1550,310))
 d=ImageDraw.Draw(img)
 mask=Image.new('L',(1550,310));md=ImageDraw.Draw(mask)
 for x in range(1550):md.line((x,0,x,310),fill=int(255*ease((1450-x)/605)))
 for y in range(310):
  k=ease(y/133)*ease((310-y)/115);d.line((0,y,1550,y),fill=(6,21,23,round(172*k)))
 from PIL import ImageChops
 img.putalpha(ImageChops.multiply(img.getchannel('A'),mask))
 d.line((91,100,134,100),fill='#e2b881',width=3)
 d.text((151,100),'  '.join(names[j]),font=font('song',33),anchor='lm',fill='#ffddad',stroke_width=1,stroke_fill='#453021a8')
 d.text((90,171),shots[j][9],font=font('song',33),anchor='lm',fill='#fffaf0',stroke_width=1,stroke_fill='#11232099')
 return img
caps=[lower(j) if j and j<28 else title(j==28) for j in range(29)]
keys={1:'walk',2:'menu',3:'zoom',8:'gallery',9:'orbit',12:'quiet',15:'poem',18:'koi',19:'return',21:'letter',24:'rockery',25:'save',26:'model',27:'full'}
@functools.lru_cache(3)
def overlay(key):return Image.open('overlays/'+key+'.png').convert('RGBA')
def paste(im,lay,pos,a):
 if a<=0:return
 mask=lay.getchannel('A')
 if a<.999:mask=mask.point(lambda v:int(a*v))
 im.paste(lay,pos,mask)
def frame(j,i,sample=False):
 n=int(shots[j][1]*24)+10
 f=Path(('scout' if sample else 'frames')+f'/{j}-{i}.jpg')
 if not sample:
  for _ in range(900):
   if f.exists() and f.stat().st_size>50000:break
   time.sleep(.4)
 im=Image.open(f).convert('RGB')
 return im.resize((1920,1080),Image.Resampling.BICUBIC)
def draw(j,i,sample=False):
 n=int(shots[j][1]*24)+10
 im=frame(j,i,sample)
 if j<28 and i>=n-10 and not sample:
  im=Image.blend(im,frame(j+1,i-n+10),ease((i-n+11)/11))
 if j in keys:
  a=ease((i-8)/11)*ease((n-i-14)/12)
  key=keys[j]
  if j==19 and i<n*.53:key='next'
  if j==21 and i<37:key='tea'
  if j==21:
   a*=ease(abs(i-36)/6)
   if i>=36:im=im.filter(ImageFilter.GaussianBlur(2.4*ease((i-36)/6)))
  paste(im,overlay(key),(0,0),a)
 if j==0 or j==28:paste(im,caps[j],(0,53),ease((i-12)/19)*ease((n-i-17)/20))
 else:
  pos=(0,664) if j!=21 else (0,722)
  if j==21 and i>=36:pass
  else:paste(im,caps[j],pos,ease((i-9)/9)*ease((n-i-13)/10))
 if j==0 and i<11:im=Image.blend(Image.new('RGB',im.size,(7,18,21)),im,ease(i/11))
 if j==28 and i>n-23:im=Image.blend(im,Image.new('RGB',im.size,(7,18,21)),ease((i-n+23)/22))
 return im
if 'preview' in sys.argv:
 grid=Image.new('RGB',(1360,4*384),'#222')
 for k,j in enumerate([0,2,3,15,19,21,25,28]):
  im=draw(j,(int(shots[j][1]*24)+10)//2,True);im.thumbnail((678,382));grid.paste(im,(k%2*680,k//2*384))
 grid.save('film-preview.jpg',quality=94);quit()
# Keep the existing local gift's recorded track intact. Only trim and fade at the end.
audio=os.environ.get('PAVILION_EXISTING_AUDIO')
metadata=[';FFMETADATA1','title=长衣亭 · 予张依婷','comment=松窗月影 · 园中二十三景']
cursor=0
for j,s in enumerate(shots):
 n=int(s[1]*24)+(12 if j==28 else 0)
 metadata.extend(['[CHAPTER]','TIMEBASE=1/24',f'START={cursor}',f'END={cursor+n}','title='+names[j]])
 cursor+=n
assert cursor==2880
Path('chapters.txt').write_text('\n'.join(metadata)+'\n')
cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-framerate','24','-i','pipe:0','-stream_loop','5','-i',audio,'-i','chapters.txt','-map','0:v','-map','1:a:0','-map_metadata','2','-map_chapters','2','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-pix_fmt','yuv420p','-threads','4','-crf','17','-preset','fast','-maxrate','16M','-bufsize','30M','-g','48','-af','afade=t=out:st=118:d=2','-c:a','aac','-b:a','192k','-t','120','-movflags','+faststart','tour.mp4']
if not audio:
 a=cmd.index('-stream_loop');b=cmd.index('chapters.txt')-1
 del cmd[a:b]
 a=cmd.index('1:a:0')-1;b=cmd.index('-vf')
 cmd[a:b]=['-map_metadata','1','-map_chapters','1']
 del cmd[cmd.index('-af'):cmd.index('-t')]
proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
total=0
for j,s in enumerate(shots):
 n=int(s[1]*24)+10
 for i in range(10 if j else 0,n):
  im=draw(j,i);proc.stdin.write(im.tobytes());total+=1
 print(j,names[j],total,flush=True)
for k in range(2):proc.stdin.write(im.tobytes());total+=1
proc.stdin.close();assert proc.wait()==0 and total==2880
