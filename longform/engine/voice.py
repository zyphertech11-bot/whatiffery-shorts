"""Narration for a long-form episode. usage: python3 voice.py <ep_dir> [voice] [speed]
Reads script.txt, makes build/vo.wav (48 kHz mono) and build/timing.json with every shot's start/end and word times."""
import sys,os,json,re,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
EP=sys.argv[1];VOICE=sys.argv[2] if len(sys.argv)>2 else 'am_michael';SPEED=float(sys.argv[3]) if len(sys.argv)>3 else .92
SR=48000;K=Kokoro('/home/claude/models/kokoro-v1.0.onnx','/home/claude/models/voices-v1.0.bin');os.makedirs(EP+'/build/vo',exist_ok=True)
shots=[];chap=None;ci=0
for line in open(EP+'/script.txt'):
    line=line.rstrip('\n')
    if line.startswith('# CHAPTER:'):chap=line.split(':',1)[1].strip();ci+=1;newchap=True;continue
    if line.startswith('#') or not line.strip():continue
    if line.startswith('@'):
        sid,scene,vis=[x.strip() for x in line[1:].split('|',2)];shots.append(dict(id=sid,scene=scene,visual=vis,chapter=chap,ci=ci,text='',newchap=locals().get('newchap',False)));newchap=False;continue
    shots[-1]['text']+=(' ' if shots[-1]['text'] else '')+line.strip()
def tts(text,key):
    f=f'{EP}/build/vo/{key}.wav'
    if os.path.exists(f) and open(f+'.txt').read()==text+VOICE+str(SPEED):return sf.read(f)[0]
    parts=[];sents=re.split(r'(?<=[.!?])\s+',text)
    for s in sents:
        if not s.strip():continue
        a,sr=K.create(s,voice=VOICE,speed=SPEED,lang='en-gb' if VOICE[0]=='b' else 'en-us');a=resample_poly(a,SR//1000,sr//1000)
        nz=np.where(abs(a)>.01)[0];a=a[max(0,nz[0]-300):nz[-1]+600];parts+= [a,np.zeros(int(SR*(.28 if s.endswith('.') else .2)))]
    a=np.concatenate(parts[:-1]);a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.12;sf.write(f,a,SR);open(f+'.txt','w').write(text+VOICE+str(SPEED));return a
t=0.;out=[]
for i,s in enumerate(shots):
    pre=3.2 if s['newchap'] and i>0 else .45
    if i==0:pre=.6
    a=tts(s['text'],s['id']);d=len(a)/SR;post=float({'open1':1.6,'open4':3.0,'mach3':2.6,'heat3':2.5,'ground5':5.0,'ground4':2.0,'end4':4.0,'curve4':2.6,'trip4':3.5,'fast3':2.0,'trip1':1.8}.get(s['id'],1.2))
    s.update(start=round(t,3),vstart=round(t+pre,3),vend=round(t+pre+d,3),end=round(t+pre+d+post,3))
    ws=s['text'].split();tot=sum(len(w)+2 for w in ws);acc=0;W=[]
    for w in ws:W.append([w,round(s['vstart']+acc/tot*d,3)]);acc+=len(w)+2
    s['words']=W;out.append((s['vstart'],a));t=s['end']
DUR=round(t*24)/24;N=int(DUR*SR)+SR;vo=np.zeros(N)
for st,a in out:i=int(st*SR);vo[i:i+len(a)]+=a
sf.write(EP+'/build/vo.wav',vo[:int(DUR*SR)],SR)
json.dump(dict(dur=DUR,fps=24,shots=shots),open(EP+'/build/timing.json','w'),indent=0)
print('shots',len(shots),'DUR',DUR,'=',round(DUR/60,2),'min')
for s in shots:print(s['id'],s['scene'],s['start'],s['end'],round(s['end']-s['start'],1))
