"""Original score + sound design for a long-form episode, generated in code (no samples, no licences needed).
usage: python3 score.py <ep_dir>   -> build/mix.wav (48 kHz stereo) using build/vo.wav and build/timing.json"""
import sys,json,numpy as np,soundfile as sf
from scipy.signal import oaconvolve as fftconvolve,butter,sosfilt,resample_poly
EP=sys.argv[1];T=json.load(open(EP+'/build/timing.json'));SR=24000;DUR=T['dur'];N=int(DUR*SR)+SR
rng=np.random.default_rng(7);S={s['id']:s for s in T['shots']}
tt=lambda d:np.arange(int(d*SR))/SR
def add(buf,x,t0,g=1.):
    i=int(t0*SR);n=min(len(x),len(buf)-i)
    if n>0 and i>=0:buf[i:i+n]+=x[:n]*g
def env(d,a=1.5,r=2.5):
    t=tt(d);return np.clip(t/a,0,1)*np.clip((d-t)/r,0,1)
hz=lambda m:440*2**((m-69)/12)
def pad(notes,d,bright=.5):
    t=tt(d);x=np.zeros_like(t)
    for m in notes:
        f=hz(m)
        for det in(-.12,0,.11):
            ph=2*np.pi*f*2**(det/12)*t+rng.random()*6
            x+=np.sin(ph)+bright*.35*np.sin(2*ph)+bright*.15*np.sin(3*ph)
    return x/len(notes)/3*env(d,2.2,3.0)*(1+.15*np.sin(2*np.pi*.11*t))
def pluck(m,d=1.6):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*6))*np.exp(-t*3.2)*np.clip(t/.004,0,1)
def drone(m,d):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.003*t))*env(d,3,4)
def pulse(m,d,bpm=96):
    t=tt(d);beat=60/bpm;k=(t%(beat/2))/(beat/2);f=hz(m)
    return np.sin(2*np.pi*f*t)*np.exp(-k*9)*env(d,1,1)
def boom(d=4.,f0=45):
    t=tt(d);return np.tanh(2*np.sin(2*np.pi*(f0*t+25*(1-np.exp(-t*8))/8)))*np.exp(-t*1.1)+bp(rng.normal(size=len(t)),60,900)*np.exp(-t*2.2)*.6
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def whoosh(d=1.2):
    t=tt(d);x=bp(rng.normal(size=len(t)),300,3000);return x/np.abs(x).max()*np.sin(np.pi*t/d)**2
def riser(d=3.):
    t=tt(d);return np.sin(2*np.pi*np.cumsum(110+700*(t/d)**2)/SR)*(t/d)**2*.5+bp(rng.normal(size=len(t)),800,6000)*(t/d)**3*.3
def crack():
    t=tt(1.5);return (np.tanh(6*bp(rng.normal(size=len(t)),40,4000))*np.exp(-t*7)+np.sin(2*np.pi*38*t)*np.exp(-t*3))
def wind(d,amt):
    t=tt(d);return bp(rng.normal(size=len(t)),150,1800)*env(d,.6,.6)*amt
mus=np.zeros(N,np.float32);sfx=np.zeros(N,np.float32)
# chord progressions per mood (MIDI notes); each chord lasts 8 s
MOODS={'calm':[[50,57,62,65],[46,53,58,62],[43,50,55,58],[45,52,57,61]],
 'drive':[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,55]],
 'space':[[52,59,64,66,71],[48,55,60,64,67],[50,57,62,66,69],[47,54,59,62,66]],
 'dark':[[38,45,50,53],[34,41,46,50],[36,43,48,51],[37,44,49,52]]}
CH={1:'calm',2:'calm',3:'drive',4:'drive',5:'drive',6:'drive',7:'space',8:'space',9:'space',10:'drive',11:'dark',12:'calm'}
shots=T['shots']
# build the bed chapter by chapter
chap={}
for s in shots:chap.setdefault(s['ci'],[s['start'],s['end']]);chap[s['ci']][1]=s['end']
for ci,(a,b) in sorted(chap.items()):
    mood=CH.get(ci,'calm');prog=MOODS[mood];k=0;t0=a
    while t0<b:
        d=min(8.6,b-t0+2.5);ch=prog[k%4]
        add(mus,pad(ch,d,.7 if mood=='drive' else .4),t0,.5)
        add(mus,drone(ch[0]-12,d),t0,.35 if mood!='space' else .2)
        if mood in('space','calm'):
            for j in range(8):
                if rng.random()<.7:add(mus,pluck(ch[(j*2)%len(ch)]+12+(12 if mood=='space' else 0)),t0+j,.16)
        if mood=='drive':add(mus,pulse(ch[0],d),t0,.25)
        if mood=='dark':add(mus,pulse(ch[0]-12,d,72),t0,.35)
        t0+=8;k+=1
# sound design on key moments
def at(i,edge='start',dt=0):s=S[i];return s[edge]+dt
for i,g in[('open1',1.),('ground5',1.)]:add(sfx,boom(6,40),at(i,'start',.35),g)
add(sfx,boom(3,55),at('ground4','start',S['ground4']['end']-S['ground4']['start']-1.2),.7)
add(sfx,boom(5,36),at('ground5b','start',.3)+0,0.25);add(sfx,boom(6,32),at('ground5b','start',.3+28.9),.9)
for i in['mach3','mach6']:add(sfx,crack(),at(i,'start',1.0),.8)
for s in shots:
    if s['newchap']:add(sfx,whoosh(1.4),s['start']-.3,.25);add(sfx,riser(2.4),s['start']-2.4,.12)
for i in['real1','real2']:s=S[i];add(sfx,bp(rng.normal(size=int((s['end']-s['start'])*SR)),40,600)*.6,s['start'],.35)
for i,a in[('s100',.15),('lift1',.3),('tyre1',.35),('mach1',.45),('mach3',.6),('mach4',.5),('mach5',.6),('heat1',.6),('heat2',.6),('heat3',.65),('heat4',.5),('heat5',.55),('ground2',.3),('ground3',.7)]:
    s=S[i];add(sfx,wind(s['end']-s['start'],a),s['start'],.5)
# reverb on the music (overlap-add, low memory)
ir=(rng.normal(size=int(2.8*SR))*np.exp(-tt(2.8)*2.2)).astype(np.float32);ir/=np.sqrt((ir**2).sum())
mus=mus.astype(np.float32);sfx=sfx.astype(np.float32);mus=.75*mus+.45*fftconvolve(mus,ir)[:N].astype(np.float32)
# everything at 24 kHz (the narration is 24 kHz at source); ffmpeg resamples for the final file
vo,vsr=sf.read(EP+'/build/vo.wav',dtype='float32');vo=resample_poly(vo,1,2).astype(np.float32);n=len(vo)
mus=np.pad(mus,(0,max(0,n-len(mus))))[:n];sfx=np.pad(sfx,(0,max(0,n-len(sfx))))[:n]
def smooth(x,w):c=np.cumsum(np.concatenate([[0],x]),dtype=np.float64);y=(c[w:]-c[:-w])/w;return np.pad(y,(w//2,len(x)-len(y)-w//2),mode='edge').astype(np.float32)
w=int(.15*SR);lv=np.sqrt(smooth(vo**2,w));duck=smooth(1-.55*np.clip(lv/.05,0,1),w*2)
sp=np.abs(vo)>.02;vr=np.sqrt((vo[sp]**2).mean());mus*=.4*vr/np.sqrt((mus**2).mean()+1e-12);mus*=duck;sfx*=.3*vr/np.sqrt((sfx[np.abs(sfx)>1e-3]**2).mean()+1e-12)
d=int(.012*SR);mix=np.zeros((n,2),np.float32);mix[:,0]=vo+mus+sfx;mix[d:,1]=mus[:-d];mix[:,1]+=vo+sfx
np.tanh(mix*1.1,out=mix);mix*=.93/np.abs(mix).max();f=int(1.5*SR);mix[-f:]*=np.linspace(1,0,f,dtype=np.float32)[:,None];g=int(.3*SR);mix[:g]*=np.linspace(0,1,g,dtype=np.float32)[:,None]
sf.write(EP+'/build/mix.wav',mix,SR,subtype='PCM_16')
def db(x):return 20*np.log10(np.sqrt((x.astype(np.float64)**2).mean())+1e-12)
print('voice dB',round(db(vo[sp]),1),'music dB (during speech)',round(db(mus[sp]),1),'music dB (gaps)',round(db(mus[~sp]),1),'sfx dB',round(db(sfx[np.abs(sfx)>1e-3]),1),'dur',n/SR)
