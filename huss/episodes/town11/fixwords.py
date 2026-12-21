# run after engine/audio.py: replaces caption word times for lines whose pauses the engine mis-placed (times from a pocketsphinx alignment)
import json
F={'a1':[.07,.17,.34,.79,.92,.98,1.21,1.49,1.86,2.12,2.5,2.58,2.77,2.84,3.02,3.24,3.34,3.8,4.18],
   'e1':[28.96,29.39,30.11,30.25,30.43,30.58,30.65],
   'e4':[34.54,34.8,35.17,35.75,35.92,36.16,36.6]}
p='build/timing.json';T=json.load(open(p))
for l in T['lines']:
    if l['id'] in F:
        s=F[l['id']];assert len(s)==len(l['words']),l['id']
        l['words']=[[w[0],s[i],(s[i+1] if i+1<len(s) else l['end'])] for i,w in enumerate(l['words'])]
json.dump(T,open(p,'w'))
