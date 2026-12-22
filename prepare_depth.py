import time,json,torch,numpy as np
from pathlib import Path
from PIL import Image,ImageFilter
from transformers import DepthAnythingForDepthEstimation
torch.set_num_threads(3)
d=Path(__file__).resolve().parent
pub=d/'public'
pub.mkdir(exist_ok=True)
net=DepthAnythingForDepthEstimation.from_pretrained(d/'model',local_files_only=True).eval()
def box(a):
 x=np.pad(a,4,mode='reflect')
 s=np.pad(x,((1,0),(1,0))).cumsum(0,dtype='d').cumsum(1)
 return ((s[9:,9:]-s[:-9,9:]-s[9:,:-9]+s[:-9,:-9])/81).astype('f')
stats={}
for n in json.loads((d/'property.json').read_text(encoding='utf-8'))['photos']['files']:
 if (pub/f'tour{n}-1.png').exists():continue
 start=time.perf_counter()
 im=Image.open(d/f'photos/{n}.webp').convert('RGB')
 w,h=im.size
 (pub/f'{n}.webp').write_bytes((d/f'photos/{n}.webp').read_bytes())
 x=np.asarray(im.resize((518,round(h/w*37)*14)),dtype='f')/255
 x=torch.tensor((x-[.485,.456,.406])/[.229,.224,.225],dtype=torch.float32).permute(2,0,1)[None]
 with torch.inference_mode():
  z=net(pixel_values=x).predicted_depth
  z=torch.nn.functional.interpolate(z[:,None],(h,w),mode='bicubic',align_corners=False)[0,0].numpy()
 lo,hi=np.percentile(z,[.3,99.7])
 z=np.clip((z-lo)/(hi-lo),0,1).astype('f')
 g=np.asarray(im.convert('L'),dtype='f')/255
 u,v=box(g),box(z)
 a=(box(g*z)-u*v)/(box(g*g)-u*u+.001)
 z=np.clip(box(a)*g+box(v-a*u),0,1)
 Image.fromarray(np.uint16(z*65535)).save(pub/f'd{n}.png')
 Image.fromarray(np.uint8(z*255)).resize((320,224)).save(pub/f'grid{n}.png')
 for i,c in enumerate([.33,.66]):
  mask=Image.fromarray(np.uint8(255*np.clip((z-c)*18+.5,0,1))).filter(ImageFilter.GaussianBlur(1.6))
  mask.save(pub/f'm{n}-{i}.png')
  alpha=Image.new('LA',mask.size,255)
  alpha.putalpha(mask)
  alpha.save(pub/f'tour{n}-{i}.png')
 stats[n]=round(time.perf_counter()-start,2)
 print(n,stats[n],flush=True)
Path('tour_timing.json').write_text(json.dumps(stats))

