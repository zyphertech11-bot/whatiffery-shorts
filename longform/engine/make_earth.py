"""Earth textures from Natural Earth land polygons (public domain): colour, specular (ocean) and clouds. usage: python3 make_earth.py land.json outdir"""
import json,sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
W,H=4096,2048;land=json.load(open(sys.argv[1]));out=sys.argv[2]
m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m)
P=lambda lon,lat:((lon+180)/360*W,(90-lat)/180*H)
for f in land['features']:
    g=f['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    for poly in polys:
        for k,ring in enumerate(poly):
            lons=[ring[0][0]];
            for a,b in zip(ring,ring[1:]):
                dl=b[0]-a[0];dl-=360*round(dl/360);lons.append(lons[-1]+dl)
            pts=[P(lo,p[1]) for lo,p in zip(lons,ring)]
            if abs(lons[-1]-lons[0])>180:  # ring around a pole (Antarctica): close it along the pole
                pole=90 if sum(p[1] for p in ring)>0 else -90;pts=pts+[P(lons[-1],pole),P(lons[0],pole)]
            for sh in(-W,0,W):d.polygon([(x+sh,y) for x,y in pts],fill=0 if k else 255)
mask=np.asarray(m,np.float32)/255
rng=np.random.default_rng(4)
def fbm(h,w,oct=6,seed=0):
    r=np.random.default_rng(seed);acc=np.zeros((h,w),np.float32);amp=1;tot=0
    for o in range(oct):
        s=2**(o+3);n=r.random((s//2+1,s+1)).astype(np.float32);img=Image.fromarray((n*255).astype(np.uint8)).resize((w,h),Image.BICUBIC);acc+=amp*np.asarray(img,np.float32)/255;tot+=amp;amp*=.5
    return acc/tot
lat=np.linspace(90,-90,H)[:,None]*np.ones((1,W));al=np.abs(lat)
n1=fbm(H,W,8,1);n2=fbm(H,W,8,2)
# land colours: forest / grass / desert / tundra / ice by latitude + noise
forest=np.array([42,74,38]);grass=np.array([96,110,58]);desert=np.array([196,168,120]);tundra=np.array([118,112,96]);ice=np.array([238,242,246])
dry=np.clip(1-np.abs(al-24)/14,0,1)*np.clip((n1-.35)*3,0,1)
wet=np.clip(1-al/40,0,1)*np.clip((.65-n1)*3,0,1)
col=grass[None,None,:]*np.ones((H,W,1))
col=col*(1-wet[...,None])+forest*wet[...,None]
col=col*(1-dry[...,None])+desert*dry[...,None]
tu=np.clip((al-52)/12,0,1);col=col*(1-tu[...,None])+tundra*tu[...,None]
ic=np.clip((al-66)/6,0,1)*np.clip((n2-.2)*3,0,1)+np.clip((-lat-62)/4,0,1);ic=np.clip(ic,0,1);col=col*(1-ic[...,None])+ice*ic[...,None]
col=col*(.82+.36*n2[...,None])
# oceans: deep blue, lighter near coasts
coast=np.asarray(Image.fromarray((mask*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(10)),np.float32)/255
deep=np.array([8,28,62]);shallow=np.array([22,78,118])
oc=deep*(1-coast[...,None]*1.6).clip(0,1)+shallow*np.clip(coast[...,None]*1.6,0,1);oc=oc*(.9+.2*n1[...,None])
seaice=np.clip((al-74)/6,0,1)*np.clip((n2-.3)*3,0,1);oc=oc*(1-seaice[...,None])+ice*.9*seaice[...,None]
img=oc*(1-mask[...,None])+col*mask[...,None]
Image.fromarray(img.clip(0,255).astype(np.uint8)).save(out+'/earth_color.jpg',quality=92)
Image.fromarray(((1-mask)*(1-seaice)*200).astype(np.uint8)).resize((2048,1024)).save(out+'/earth_spec.jpg',quality=90)
# clouds: swirly fbm bands, more at mid-latitudes and the equator
c=fbm(H//2,W//2,8,7);c2=fbm(H//2,W//2,8,9);la=np.linspace(90,-90,H//2)[:,None]
band=.55+.25*np.cos(np.radians(la)*6)
cl=np.clip((c*.7+c2*.5-band*.6-.3)*3.0,0,1)**1.5
Image.fromarray((cl*255).astype(np.uint8)).save(out+'/earth_clouds.png')
print('ok',mask.mean())
