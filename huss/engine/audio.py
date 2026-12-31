"""Build voices, HUSS chant, sfx and music for one episode.
usage: python3 audio.py <episode_dir> <kokoro.onnx> <voices.bin>   -> mix.wav, timing.json in <episode_dir>/build"""
import sys,os,json,re,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
from kokoro_onnx import Kokoro
EP,M,V=sys.argv[1:4]; HERE=os.path.dirname(os.path.abspath(__file__)); B=EP+'/build'; os.makedirs(B,exist_ok=True)
SR=44100; rng=np.random.default_rng(5); cast=json.load(open(HERE+'/cast.json')); ep=json.load(open(EP+'/script.json')); K=Kokoro(M,V)
HP=1.18  # HUSS pitch chosen by the owner
snd=lambda n: resample_poly(sf.read(f'{HERE}/sounds/{n}.wav')[0],100,int(100*HP))
def tts(l):
    c=cast[l['who']]; p=c['pitch']; a,sr=K.create(l.get('say',l['text']),voice=c['voice'],speed=l.get('speed',c['speed']),lang='en-gb' if c['voice'][0]=='b' else 'en-us')
    a=resample_poly(a,SR//100,int(round(sr*p))//100); n=np.where(abs(a)>.012)[0]; a=a[max(0,n[0]-200):n[-1]+400]
    if c.get('phone'): a=sosfilt(butter(4,[420,3000],'band',fs=SR,output='sos'),a); a=np.tanh(a/abs(a).max()*2.2)
    r=np.sqrt((a[abs(a)>.02]**2).mean()); a=a*(.17/r)*l.get('vol',1); w=int(.02*SR); e=[np.sqrt((a[i:i+w]**2).mean()) for i in range(0,len(a)-w,w)]; n=[i for i,x in enumerate(e) if x>.016]; a=a[max(0,(n[0]-1)*w):(n[-1]+3)*w]; return np.tanh(a*1.15)/1.15
def words(l,a,t0):
    ws=l['text'].split(); w=int(.02*SR); e=np.array([np.sqrt((a[i:i+w]**2).mean()) for i in range(0,len(a)-w,w)])<.016; gaps=[];i=0
    while i<len(e):
        if e[i]:
            j=i
            while j<len(e) and e[j]: j+=1
            if j-i>=5 and i>3 and j<len(e)-3: gaps.append((i*.02,j*.02))
            i=j
        else: i+=1
    cuts=[i+1 for i,x in enumerate(ws[:-1]) if re.search(r'[.!?,:]$',x)]
    while len(gaps)>len(cuts): gaps.remove(min(gaps,key=lambda g:g[1]-g[0]))
    if len(gaps)<len(cuts):  # pair each pause with the nearest punctuation by character share
        tot=sum(map(len,ws)); D=len(a)/SR; pos=lambda c: sum(map(len,ws[:c]))/tot*D; cuts=sorted({min(cuts,key=lambda c:abs(pos(c)-g[0])) for g in gaps}); gaps=gaps[:len(cuts)]
    out=[];k=0;s=0.
    for c,g in zip(cuts+[len(ws)],gaps+[(len(a)/SR,0)]):
        seg=ws[k:c]; tot=sum(len(x)+1.5 for x in seg)
        for x in seg: d=(g[0]-s)*(len(x)+1.5)/tot; out.append([x,round(t0+s,3),round(t0+s+d,3)]); s+=d
        k=c; s=g[1]
    return out
t=ep.get('lead',.05); L=[]; parts=[]; hits=[]
for l in ep['lines']:
    if l['who']=='huss':
        n=l['n']; crowd=l.get('crowd',False); H=[]
        for i in range(n): H.append(round(t+i*.21,3)); parts.append((t+i*.21,snd(('crowd_' if crowd else 'huss_')+('abcd' if crowd else 'ab')[i%(4 if crowd else 2)])*1.0))
        d=n*.21; L.append(dict(id=l['id'],who='huss',start=t,end=t+d,words=[],hits=H)); hits+=H
    else:
        a=tts(l)
        for o in l.get('also',[]):  # town29: other characters say the same words at the same time (a jinx)
            b=tts({**{k:v for k,v in l.items() if k!='speed'},'who':o})*l.get('also_g',.8); n_=max(len(a),len(b)); a=np.pad(a,(0,n_-len(a)))+np.pad(b,(0,n_-len(b)))
        if l.get('also'): a=np.tanh(a*1.1)/1.1
        d=len(a)/SR; parts.append((t,a))
        if l.get('echo'):  # last word bounces off the hills
            for i in range(1,5): parts.append((t+d+.42*i-.42,sosfilt(butter(2,[300,2600],'band',fs=SR,output='sos'),a[-int(.42*SR):])*.8*.62**i))
        e=[round(float(min(1,np.sqrt((a[int(i*SR/30):int((i+1)*SR/30)]**2).mean())/.22)),2) for i in range(int(d*30)+1) if int(i*SR/30)<len(a)]
        L.append(dict(id=l['id'],who=l['who'],start=round(t,3),end=round(t+d,3),words=words(l,a,t),env=e))
    t+=d+l.get('gap',.08)
DUR=round((t+ep.get('tail',0))*30)/30; N=int(DUR*SR); voice=np.zeros(N)
def add(buf,s,at,g=1.):
    i=int(at*SR); n=min(len(s),N-i)
    if i>=0 and n>0: buf[i:i+n]+=s[:n]*g
for at,a in parts: add(voice,a,at)
q=lambda d: np.arange(int(d*SR))/SR
bp=lambda x,lo,hi: sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
nrm=lambda x: x/abs(x).max()
def _drums(D=2.0):
    o=np.zeros(int(D*SR));r=np.random.default_rng(23)
    def hit(at,x):
        i=int(at*SR);n=min(len(x),len(o)-i)
        if n>0:o[i:i+n]+=x[:n]
    kick=lambda: np.sin(2*np.pi*(52*q(.3)+90*(1-np.exp(-q(.3)*30))/30))*np.exp(-q(.3)*9)
    snare=lambda: nrm(bp(r.normal(size=int(.22*SR)),900,6500))*np.exp(-q(.22)*17)*.7+np.sin(2*np.pi*190*q(.22))*np.exp(-q(.22)*22)*.5
    tom=lambda f: np.sin(2*np.pi*np.cumsum(f*(1-.3*q(.35)/.35))/SR)*np.exp(-q(.35)*9)*.8
    crash=lambda: nrm(bp(r.normal(size=int(1.2*SR)),3000,11000))*np.exp(-q(1.2)*3)*.45
    hat=lambda: nrm(bp(r.normal(size=int(.05*SR)),6000,12000))*np.exp(-q(.05)*70)*.3
    for k in range(16):
        at=k*D/16
        hit(at,hat())
        if k%4==0:hit(at,kick())
        if k%4==2:hit(at,snare())
        if k in(10,11,13,14,15):hit(at,tom([300,250,200,170,140][[10,11,13,14,15].index(k)]))
        if k==0:hit(at,crash())
        if k in(7,9):hit(at,kick()*.8)
    return np.tanh(o*1.2)
FX=dict(
 drums=_drums,
 eee=lambda: np.sin(2*np.pi*4200*q(2.6))*np.clip(q(2.6)/.08,0,1)*np.exp(-q(2.6)*1.1)*.5,
 buzz=lambda: np.tanh(2.5*np.sin(2*np.pi*165*q(.42))+np.sin(2*np.pi*330*q(.42)))*np.clip(np.minimum(q(.42),.42-q(.42))/.01,0,1)*.5,
 beep=lambda: np.sin(2*np.pi*np.where(q(.3)<.15,980,740)*q(.3))*np.clip((.3-q(.3))/.02,0,1)*.4,
 hic=lambda: np.tanh(2*sum(np.sin(2*np.pi*k*np.cumsum(420+900*(q(.13)/.13)**1.5)/SR)/k for k in(1,2,3)))*np.sin(np.pi*np.clip(q(.13)/.13,0,1))**.5*.6,
 boom=lambda: np.tanh(1.6*np.sin(2*np.pi*(46*q(1.1)+30*(1-np.exp(-q(1.1)*22))/22*2))*np.exp(-q(1.1)*3.6)),
 pop=lambda: np.sin(2*np.pi*(480*q(.11)+1100*q(.11)**2))*np.exp(-q(.11)*36),
 whoosh=lambda: nrm(bp(rng.normal(size=int(.45*SR)),300,2200))*np.sin(np.pi*q(.45)/.45)**2,
 squeak=lambda: np.sin(2*np.pi*(700*q(.16)+900*np.sin(q(.16)*20)/20))*np.sin(np.pi*q(.16)/.16)*.6,
 boing=lambda: np.sin(2*np.pi*(150*q(.6)+7*np.sin(2*np.pi*8*q(.6))*np.exp(-q(.6)*5)))*np.exp(-q(.6)*4.5),
 ding=lambda: (np.sin(2*np.pi*1180*q(.9))+.5*np.sin(2*np.pi*2360*q(.9)))*np.exp(-q(.9)*5)*.6,
 ring=lambda: sum(np.where((q(1.0)%.5)<.36,np.sin(2*np.pi*f*q(1.0)),0) for f in(880,1108))*.35*(.6+.4*np.sign(np.sin(2*np.pi*22*q(1.0)))),
 rustle=lambda: nrm(bp(rng.normal(size=int(.5*SR)),1800,6000))*np.exp(-q(.5)*6)*(.5+.5*np.sin(q(.5)*90)),
 splash=lambda: nrm(bp(rng.normal(size=int(1.8*SR)),180,2600))*np.clip(q(1.8)/.05,0,1)*np.exp(-q(1.8)*2.0),
 rumble=lambda: nrm(sosfilt(butter(2,120,fs=SR,output='sos'),rng.normal(size=int(1.6*SR))))*np.sin(np.pi*q(1.6)/1.6)**.7,
 creak=lambda: np.sin(2*np.pi*np.cumsum(180+120*q(.45)/.45+30*np.sin(q(.45)*160))/SR)*np.sin(np.pi*q(.45)/.45)*.5,
 riser=lambda: np.sin(2*np.pi*np.cumsum(200+900*(q(1.1)/1.1)**2)/SR)*(q(1.1)/1.1)**2*.6,
 sign=lambda: nrm(bp(rng.normal(size=int(.35*SR)),1500,5000))*(.5+.5*np.sign(np.sin(q(.35)*70)))*.5,
 thud=lambda: np.sin(2*np.pi*(85*q(.28)+60*(1-np.exp(-q(.28)*30))/30))*np.exp(-q(.28)*15),
 crash=lambda: nrm(bp(rng.normal(size=int(.9*SR)),250,5000)*np.exp(-q(.9)*5)*(.4+.6*(rng.random(int(.9*SR)//1800+1).repeat(1800)[:int(.9*SR)]>.45))),
 screech=lambda: np.sin(2*np.pi*np.cumsum(1500-500*q(.6)/.6+90*np.sin(q(.6)*210))/SR)*np.sin(np.pi*q(.6)/.6)**.6*.4,
 plop=lambda: np.sin(2*np.pi*np.cumsum(260+520*(q(.16)/.16)**2)/SR)*np.sin(np.pi*q(.16)/.16)**.6*.9+0,
 flush=lambda: nrm(bp(rng.normal(size=int(1.5*SR)),250,1800))*np.clip(q(1.5)/.2,0,1)*np.exp(-q(1.5)*1.0)*(.6+.4*np.sin(q(1.5)**1.5*30)),
 gasp=lambda: nrm(bp(rng.normal(size=int(.4*SR)),900,3800))*(q(.4)/.4)**1.5*np.exp(-np.clip(q(.4)-.33,0,1)*60)*.5,
 whistle=lambda: np.sin(2*np.pi*np.cumsum(1900-1300*q(.9)/.9)/SR)*np.clip(q(.9)/.1,0,1)*.35,
 oof=lambda: np.sin(2*np.pi*np.cumsum(330-190*(q(.22)/.22))/SR)*np.sin(np.pi*q(.22)/.22)**.5*(1+.5*np.sin(2*np.pi*660*q(.22))),
 crickets=lambda: np.sin(2*np.pi*4300*q(1.1))*(np.sin(2*np.pi*28*q(1.1))>0)*((q(1.1)%.42)<.2)*.35,
 snail=lambda: resample_poly(snd('huss_a'),10,17)*.7,
 alarm=lambda: (np.sin(2*np.pi*2350*q(.9))+.7*np.sin(2*np.pi*3120*q(.9)))*(.55+.45*np.sign(np.sin(2*np.pi*24*q(.9))))*np.clip((.9-q(.9))/.05,0,1)*.32,
 bigalarm=lambda: np.tanh(2.2*(np.sin(2*np.pi*620*q(2.4))+.8*np.sin(2*np.pi*785*q(2.4))+.4*np.sin(2*np.pi*1240*q(2.4)))*(.5+.5*np.sign(np.sin(2*np.pi*13*q(2.4)))))*np.clip((2.4-q(2.4))/.3,0,1)*.5,
 slap=lambda: nrm(bp(rng.normal(size=int(.09*SR)),600,5000))*np.exp(-q(.09)*45)*.9,
 tick=lambda: nrm(bp(rng.normal(size=int(.03*SR)),2000,7000))*np.exp(-q(.03)*120)*.6,
 fart=lambda: (lambda d: np.tanh(3.2*np.sin(2*np.pi*np.cumsum(95+45*np.sin(2*np.pi*7*q(d))-40*q(d)/d)/SR)+.5*bp(rng.normal(size=int(d*SR)),80,900)/.25)*(.55+.45*np.sign(np.sin(2*np.pi*23*q(d))))*np.clip(q(d)/.02,0,1)*np.clip((d-q(d))/.08,0,1)*.6)(.62),
 bigfart=lambda: (lambda d: np.tanh(3.5*np.sin(2*np.pi*np.cumsum(130-85*q(d)/d+30*np.sin(2*np.pi*5*q(d)))/SR)+.7*bp(rng.normal(size=int(d*SR)),60,1200)/.25)*(.6+.4*np.sign(np.sin(2*np.pi*(17+8*q(d)/d)*q(d))))*np.clip(q(d)/.03,0,1)*np.clip((d-q(d))/.3,0,1)*.7)(2.4),
 zip=lambda: nrm(bp(rng.normal(size=int(.26*SR)),2500,9000)*(np.sin(2*np.pi*np.cumsum(60+380*q(.26)/.26)/SR)>.6))*np.sin(np.pi*q(.26)/.26)**.4*.7,
 unzip=lambda: nrm(bp(rng.normal(size=int(.3*SR)),2200,8000)*(np.sin(2*np.pi*np.cumsum(420-330*q(.3)/.3)/SR)>.6))*np.sin(np.pi*q(.3)/.3)**.4*.7+np.sin(2*np.pi*(500*q(.3)+900*q(.3)**2))*np.exp(-np.clip(q(.3)-.24,0,1)*80)*(q(.3)>.24)*.5,
 mmf=lambda: sosfilt(butter(2,600,fs=SR,output='sos'),np.tanh(2*np.sin(2*np.pi*np.cumsum(170+40*np.sin(2*np.pi*3*q(.8)))/SR)))*(np.sin(np.pi*np.clip(q(.8)/.38,0,1))**.7*(q(.8)<.38)+np.sin(np.pi*np.clip((q(.8)-.42)/.38,0,1))**.7*(q(.8)>=.42))*.9,
 cuckoo=lambda: np.concatenate([(lambda f,d:(np.sin(2*np.pi*f*q(d))+.3*np.sin(4*np.pi*f*q(d)))*np.clip(q(d)/.015,0,1)*np.clip((d-q(d))/.04,0,1))(720,.17),np.zeros(int(.05*SR)),(lambda f,d:(np.sin(2*np.pi*f*q(d))+.3*np.sin(4*np.pi*f*q(d)))*np.clip(q(d)/.015,0,1)*np.exp(-q(d)*5))(576,.34)])*.45,  # town30
 bong=lambda: np.tanh(1.4*sum(a*np.sin(2*np.pi*196*r*q(2.6))*np.exp(-q(2.6)*k) for r,a,k in[(1,1,1.3),(2,.6,2.0),(2.4,.45,2.6),(3,.35,3.2),(4.2,.25,4.5),(.5,.4,1.0)]))*np.clip(q(2.6)/.004,0,1)*.6,
 fizz=lambda: nrm(bp(rng.normal(size=int(1.4*SR)),2500,9000))*(rng.random(int(1.4*SR))>.7)*np.clip(q(1.4)/.05,0,1)*np.clip((1.4-q(1.4))/.2,0,1)*.6,
 horn=lambda:sum(np.sign(np.sin(2*np.pi*f*q(.5))) for f in(233,277))*.18*np.exp(-q(.5)*1.5))
idx={x['id']:x for x in L}; fx=np.zeros(N)
for s in ep.get('sfx',[]):
    x=idx[s['line']]; a_=FX[s['fx']](); a_=a_[:int(s['dur']*SR)]*np.clip((s['dur']-np.arange(min(len(a_),int(s['dur']*SR)))/SR)/.03,0,1) if s.get('dur') else a_; add(fx,a_,(x['words'][s['word']][1] if 'word' in s else x['start'] if s.get('edge','start')=='start' else x['end'])+s.get('dt',0),s.get('g',.3))
# quiet sneaky pizzicato bed
mus=np.zeros(N); st=.21; bass=[40,None,47,None,43,None,47,None,45,None,52,None,47,None,46,None]; mel=[None,64,None,67,None,None,71,None,None,69,None,64,None,66,None,None]
pl=lambda m,d,k: np.sin(2*np.pi*440*2**((m-69)/12)*q(d))*np.exp(-q(d)*k)+.35*np.sin(4*np.pi*440*2**((m-69)/12)*q(d))*np.exp(-q(d)*k*1.6)
for i in range(int(DUR/st)):
    b=bass[i%16]; m=mel[i%16]
    if b: add(mus,pl(b,.5,7),i*st,.9)
    if m and (i//16)%4!=3: add(mus,pl(m,.35,11),i*st,.45)
ir=rng.normal(size=int(.5*SR))*np.exp(-q(.5)*9); ir/=np.sqrt((ir**2).sum()); mus=.8*mus+.3*fftconvolve(mus,ir)[:N]
vr=np.sqrt((voice[abs(voice)>.02]**2).mean()); mus*=.11*vr/np.sqrt((mus**2).mean()); w=int(.1*SR); lv=np.sqrt(np.convolve(voice**2,np.ones(w)/w,'same')); mus*=1-.45*np.clip(lv/.08,0,1)
for a,b in ep.get('music_off',[]): mus[int((idx[a]['start'])*SR):int(idx[b]['end']*SR)]*=0.0
mix=voice+fx+mus; mix=np.tanh(mix*1.05); mix*=.95/abs(mix).max(); f=int(.03*SR); mix[-f:]*=np.linspace(1,0,f)
sf.write(B+'/mix.wav',np.stack([mix,mix],1),SR); json.dump(dict(dur=DUR,lines=L,cast=cast),open(B+'/timing.json','w'))
for x in L: print(x['id'],x['who'],round(x['start'],2),round(x['end'],2))
print('DUR',DUR)
