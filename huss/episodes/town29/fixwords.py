# run after engine/audio.py (from the episode folder). Keeps audio.py's pause-based phrase starts and, inside each phrase,
# spreads the words over the voiced frames by word length, so captions don't run ahead of the voice.
import json,re
p='build/timing.json';T=json.load(open(p))
wt=lambda s:16 if re.search(r'\d',s) else len(s.strip('.,!?'))+1.2
for l in T['lines']:
    ws=l['words']
    if len(ws)<2:continue
    e=l['env'];seg=[0]+[i+1 for i,w in enumerate(ws[:-1]) if re.search(r'[.!?,]$',w[0])]
    for k,a in enumerate(seg):
        b=seg[k+1] if k+1<len(seg) else len(ws);t0=ws[a][1];t1=ws[b][1] if b<len(ws) else l['end']
        v=[i for i in range(int((t0-l['start'])*30),min(len(e),int((t1-l['start'])*30))) if e[i]>.12]
        if not v:continue
        W=[wt(w[0]) for w in ws[a:b]];tot=sum(W);acc=0
        for j,w in enumerate(ws[a:b]):
            w[1]=round(l['start']+v[min(len(v)-1,int(acc/tot*len(v)))]/30,3) if j else w[1];acc+=W[j]
    for i,w in enumerate(ws):w[2]=ws[i+1][1] if i+1<len(ws) else l['end']
json.dump(T,open(p,'w'))
# town22: if a line still has bunched words (< 70 ms each), spread all its words over the voiced frames by word length.
T=json.load(open(p))
for l in T['lines']:
    ws=l['words']
    if len(ws)<2 or min(ws[i+1][1]-ws[i][1] for i in range(len(ws)-1))>=.07:continue
    e=l['env'];v=[i for i in range(len(e)) if e[i]>.12]
    W=[wt(w[0]) for w in ws];tot=sum(W);acc=0
    for j,w in enumerate(ws):w[1]=round(l['start']+v[min(len(v)-1,int(acc/tot*len(v)))]/30,3);acc+=W[j]
    for i,w in enumerate(ws):w[2]=ws[i+1][1] if i+1<len(ws) else l['end']
json.dump(T,open(p,'w'))
