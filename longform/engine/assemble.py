"""Assemble the final episode from rendered parts, replacement clips and label overlays.
usage: python3 assemble.py <ep_dir> out.mp4
Files in <ep_dir>/build/parts: p_A-B.mp4 (main parts), fix_*_A-B.mp4 (replace frames A..B), ov_*_A-B.mov (alpha overlays at frames A..B)."""
import sys,os,re,glob,subprocess,json
EP,OUT=sys.argv[1],sys.argv[2];P=EP+'/build/parts';FPS=24
rng=lambda f:tuple(map(int,re.search(r'_(\d+)-(\d+)\.(mp4|mov)$',f).group(1,2)))
parts=sorted([(rng(f),f) for f in glob.glob(P+'/p_*.mp4')]);fixes=sorted([(rng(f),f) for f in glob.glob(P+'/fix_*.mp4')]);ovs=sorted([(rng(f),f) for f in glob.glob(P+'/ov_*.mov')])
total=parts[-1][0][1]
# timeline: for every frame range, which file and which frame inside it
segs=[];cur=0
events=sorted(fixes)
while cur<total:
    fx=next(((r,f) for r,f in events if r[0]<=cur<r[1]),None)
    if fx:(a,b),f=fx;segs.append((f,cur-a,b-cur));cur=b;continue
    (a,b),f=next(((r,f) for r,f in parts if r[0]<=cur<r[1]))
    nxt=min([b]+[r[0] for r,_ in events if r[0]>cur]);segs.append((f,cur-a,nxt-cur));cur=nxt
os.makedirs(EP+'/build/segs',exist_ok=True);lst=[];g0=0
for k,(f,s0,n) in enumerate(segs):
    g1=g0+n;out=f'{EP}/build/segs/seg_{k:02d}.mp4';lst.append(os.path.abspath(out))
    mine=[((a,b),o) for (a,b),o in ovs if a<g1 and b>g0]
    cmd=['ffmpeg','-v','error','-y','-i',f]+sum([['-i',o] for _,o in mine],[])
    fc=[f'[0:v]trim=start_frame={s0}:end_frame={s0+n},setpts=PTS-STARTPTS[b0]'];last='b0'
    for j,((a,b),o) in enumerate(mine):
        fc.append(f'[{j+1}:v]setpts=PTS-STARTPTS+{a-g0}/{FPS}/TB[o{j}]');fc.append(f"[{last}][o{j}]overlay=eof_action=pass:enable='between(n,{a-g0},{b-g0-1})'[b{j+1}]");last=f'b{j+1}'
    cmd+=['-filter_complex',';'.join(fc),'-map',f'[{last}]','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-r',str(FPS),'-g','48','-an',out]
    if not os.path.exists(out):subprocess.run(cmd,check=True)
    print('seg',k,os.path.basename(f),n,'frames, overlays',len(mine),flush=True);g0=g1
open(EP+'/build/segs/list.txt','w').write(''.join(f"file '{x}'\n" for x in lst))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',EP+'/build/segs/list.txt','-i',EP+'/build/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-shortest','-movflags','+faststart',OUT],check=True);print('ok',OUT)
