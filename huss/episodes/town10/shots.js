import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put,studs}=W;
// town10: In this town, if you wave back at someone who wasn't waving at you, you have to move in with them.
// Kevin has been homeless since the Mountain sat on his house (town09), so he WANTS to. He starts the stadium wave, everybody waves back at him, and the whole town moves in with HIM.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),TO=new W.Toilet();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06 (the sneeze)
 const TW=W.townies(26),LI=TW[2],GR=TW[8],TX=TW[4];
 const C=[K,GM,D,TO,...TW];
 // the line-up on both pavements (everyone except Greg, who is busy moving)
 const LU=TW.filter(c=>c!==GR);const SL=LU.map((c,i)=>{const s=i%2?1:-1,k=i>>1;return[s*8.7,0,7-4.8*k-(s>0?2.4:0)]});
 const iLI=LU.indexOf(LI),iTX=LU.indexOf(TX);SL[iTX]=[8.7,0,-24.5];SL[iLI]=[-8.7,0,-28.5];
 const hid=i=>i!=iTX&&i!=iLI&&SL[i][0]>0&&SL[i][2]<-11&&SL[i][2]>-25;
 const GMP=[-6.4,0,8.6],DP=[3.4,0,6],KP=[0,0,11];
 // ---------- props
 const shade=(c,k=.85)=>new T.Color(c).multiplyScalar(k).getHex();
 const furn=(kind,c)=>{const g=G();let s;
  if(kind=='bed'){s=[4.4,1.5,2.4];g.add(at(box(4.4,.8,2.4,0x8a5a32,.08),0,-.35,0),at(box(4.2,.5,2.2,0xffffff,.15),0,.3,0),at(box(1.9,.52,2.22,c,.12),.9,.32,0),at(box(.9,.35,1.6,0xffffff,.15),-1.6,.62,0),at(box(.3,1.6,2.4,0x8a5a32,.06),-2.1,.2,0))}
  else if(kind=='couch'){s=[4,1.8,1.8];g.add(at(box(4,.9,1.8,c,.2),0,-.45,0),at(box(4,1.3,.5,c,.2),0,.25,-.65),at(box(.5,1.1,1.8,shade(c),.2),-1.75,-.1,0),at(box(.5,1.1,1.8,shade(c),.2),1.75,-.1,0),at(box(1.5,.3,1.2,shade(c,1.1),.12),-.8,.1,.2),at(box(1.5,.3,1.2,shade(c,1.1),.12),.8,.1,.2))}
  else if(kind=='tv'){s=[2.8,1.7,.4];g.add(at(box(2.8,1.7,.4,0x15151c,.08),0,0,0));const sc=sign('NEWS:\nGREG MOVED',2.4,1.3,{bg:'#2f6fd0',fg:'#ffffff',border:'#2f6fd0',size:80});sc.position.z=.18;g.add(sc)}
  else if(kind=='box'){s=[1.5,1.3,1.5];g.add(studs(1.5,1.3,1.5,0xc9975a));const l=sign('STUFF',1.2,.5,{bg:'#c9975a',fg:'#4a2c18',border:'#c9975a',size:120});l.position.set(0,0,.77);g.add(l)}
  else if(kind=='ward'){s=[2.2,4,1.2];g.add(at(box(2.2,4,1.2,0x9a6a3c,.08),0,0,0),at(box(.04,3.6,.05,0x5a3a22,0),0,0,.61),at(ball(.12,0xf2c84a),-.25,0,.64),at(ball(.12,0xf2c84a),.25,0,.64))}
  else if(kind=='tub'){s=[3.6,1.4,1.8];g.add(at(box(3.6,1.4,1.8,0xf7f6f2,.4),0,0,0),at(box(3.1,.1,1.3,0x86d9f7,.04),0,.66,0),at(ball(.25,0xffd21a),.8,.8,.2))}
  else if(kind=='chair'){s=[1.8,1.9,1.6];g.add(at(box(1.8,1,1.6,c,.25),0,-.45,0),at(box(1.8,1.6,.45,c,.2),0,.15,-.58))}
  else if(kind=='fridge'){s=[1.8,3.6,1.5];g.add(at(box(1.8,3.6,1.5,0xf4f6fb,.12),0,0,0),at(box(.1,1,.12,0xaab2c0,.03),-.65,.8,.78),at(box(1.7,.05,1.4,0xb9c0cc,0),0,.6,.04))}
  else {s=[3,1.3,2];g.add(at(box(3,.3,2,c,.06),0,.5,0),...[[-1.3,-.8],[1.3,-.8],[-1.3,.8],[1.3,.8]].map(([x,z])=>at(box(.25,1.1,.25,shade(c,.8),.04),x,-.15,z)))}
  return{g:add(g),s}};
 const law=add(sign("WAVED BACK BY MISTAKE?\nYOU LIVE THERE NOW.\nIT IS THE LAW.",6.4,3,{bg:'#fff6d8',fg:'#d11f33',size:70,post:true}));
 const hs=add(sign('MOVING DAY\n= HUSS!',4.4,2.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90,post:true}));
 const ks=add(sign("KEVIN'S HOUSE\n(A MOUNTAIN SAT ON IT)",4.8,2.2,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:70,post:true}));
 const nw=add(sign('NO WAVING ZONE\n(KEVIN NEARBY)',4.4,2.2,{bg:'#c4162a',fg:'#ffffff',border:'#ffffff',size:80,post:true}));
 const door=add(G(at(box(4,9,.3,0x2f6fd0,.06),0,4.5,0),at(box(4.6,.4,.6,0xf6dfc0,.04),0,9.2,0),at(ball(.24,0xf2c84a,{metalness:.5,roughness:.3}),1.5,4.2,.25)));
 const rub=add(G());{const R=rng(3);for(let i=0;i<16;i++){const w=1.4+R()*2.4,h=.6+R()*1.6,s=R()<.5?-1:1;rub.add(at(studs(w*.7,h*.6,1.2+R()*1.2,R()<.25?0xb5453c:0xf6dfc0),s*(2.9+R()*3.4),h*.3,12.6+R()*4.5,0,R()*2,0))}}
 const bag=add(G(at(box(1.9,.7,4.4,0x2f8f6c,.3),0,.35,0),at(box(1.95,.25,1.4,0x1f6f50,.12),0,.72,-1.2),at(box(1.3,.45,.9,0xffffff,.2),0,.6,1.6)));
 const roll=G(at(cyl(.5,.5,1.9,0x2f8f6c,16),0,0,0,0,0,PI/2));roll.position.set(0,-1.75,.3);K.aL.add(roll);
 const mega=G(at(cyl(.16,.6,1.2,0xff8a1f,16),0,-.6,0),at(cyl(.12,.12,.4,0x15151c,8),0,.1,0));mega.position.set(0,-1.5,0);D.aR.add(mega);
 const street=W.bigTown();
 // ---------- physics 1 (frame 1): Greg waved back at TaxEvader9, so all his stuff flies across the street, then Greg does too
 const tA0=-.7,A=new Sim(RAPIER,.7),R1=rng(21);
 A.add(['box',1,14,12],[11.6,7,-18],{kin:true});
 const GK=[['bed',0x3a7bd5,-.6],['couch',0x27b3c4,-.15],['tv',0,.45],['box',0,.95],['chair',0xe0602a,1.45],['box',0,1.9],['ward',0,2.4],['table',0xd8a040,2.85]];
 const GF=GK.map(([k,c,tl],i)=>{const f=furn(k,c),p0=[-10.4,2.5+R1()*1.5,-22.5+R1()*4],pt=[8+R1()*2,2+R1()*4,-21+R1()*4.5],Tf=1.05+R1()*.2;
  const b=A.add(['box',...f.s],[i*12,-100,0],{dens:.5,fr:.7,re:.2,ang:.3});b.setGravityScale(0,true);return{...f,b,tl,p0,pt,Tf}});
 const tG=L.a1.end-.75,GP=[-8.8,0,-13.6],GD=A.doll([GP[0],.05,GP[2]],[0,0,0]);GD.forEach(b=>b.setGravityScale(0,true));
 const ballis=(p0,pt,Tf)=>({x:(pt[0]-p0[0])/Tf,y:(pt[1]-p0[1])/Tf+14*Tf,z:(pt[2]-p0[2])/Tf});
 A.run(L.a3.end+1-tA0,s=>{const t=tA0+s;for(const f of GF)if(!f.go&&t>=f.tl){f.go=1;f.b.setTranslation({x:f.p0[0],y:f.p0[1],z:f.p0[2]},true);f.b.setGravityScale(1,true);f.b.wakeUp();f.b.setLinvel(ballis(f.p0,f.pt,f.Tf),true);f.b.setAngvel({x:(R1()-.5)*6,y:(R1()-.5)*6,z:(R1()-.5)*6},true)}
  if(!GD.go&&t>=tG){GD.go=1;const v=ballis([GP[0],2,GP[2]],[8.5,3,-18],1.0);GD.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:v.x+(R1()-.5),y:v.y,z:v.z},true);b.setAngvel({x:(R1()-.5)*5,y:(R1()-.5)*5,z:-4},true)})}});
 // ---------- physics 2: everybody (and everything) moves in with Kevin
 const tB0=L.h3.start-.35,B=new Sim(RAPIER,.75),R2=rng(77);
 B.add(['box',2.1,5.4,1.5],[KP[0],2.7,KP[2]],{kin:true});// Kevin (he stays put; the town lands on him)
 const PK=['bed','couch','fridge','box','ward','tub','chair','table','tv','box','couch','bed','chair','box','fridge','table','box','ward','couch','tub','chair','box','bed','table','box','couch','chair','box','fridge','box','tv','chair'];
 const PC=[0xd8352a,0x8e44ad,0x27b3c4,0xf2b92c,0x1fb36b,0x3a7bd5,0xff6fa8,0xe0602a];
 const PF=PK.map((k,i)=>{const f=furn(k,PC[i%PC.length]),s=i%2?1:-1,z0=4-R2()*58,p0=[s*10.6,2+R2()*4,z0];const r=R2(),pt=i%5==0?[(r-.5)*1.2,9+R2()*3,KP[2]]:i%5==1?[(i%2?1:-1)*(2.3+R2()),2+R2()*3,KP[2]+.6+R2()*1.2]:[(r-.5)*6.5,3+R2()*7,KP[2]-1.6-R2()*4.2];const Tf=.85+R2()*.55+Math.abs(z0)/120,tl=tB0+.2+i*.034;
  const b=B.add(['box',...f.s],[i*12,-100,0],{dens:.5,fr:.85,re:.08,ang:.5});b.setGravityScale(0,true);return{...f,b,tl,p0,pt,Tf}});
 const DL=LU.map((c,i)=>i).filter(i=>!hid(i)&&SL[i][2]>-30).slice(0,13).map((i,n)=>{const c=LU[i],p=SL[i];const d=B.doll([p[0],.05,p[2]],[0,0,0]);d.forEach(b=>b.setGravityScale(0,true));return{c,d,i,tl:tB0+.35+n*.05,pt:[(R2()-.5)*6,5+R2()*7,KP[2]-1.5-R2()*4]}});
 B.run(L.e2.end+1-tB0,s=>{const t=tB0+s;for(const f of PF)if(!f.go&&t>=f.tl){f.go=1;f.b.setTranslation({x:f.p0[0],y:f.p0[1],z:f.p0[2]},true);f.b.setGravityScale(1,true);f.b.wakeUp();f.b.setLinvel(ballis(f.p0,f.pt,f.Tf),true);f.b.setAngvel({x:(R2()-.5)*7,y:(R2()-.5)*6,z:(R2()-.5)*7},true)}
  for(const q of DL)if(!q.go&&t>=q.tl){q.go=1;const p=SL[q.i],v=ballis([p[0],2,p[2]],q.pt,.9+Math.abs(p[2])/90);q.d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:v.x+(R2()-.5)*1.5,y:v.y+(R2()-.5),z:v.z},true);b.setAngvel({x:(R2()-.5)*8,y:(R2()-.5)*6,z:(R2()-.5)*8},true)})}});
 // where the top of the pile ends up (Toilet, Grandma and the duck are put there by hand)
 const qEnd=L.e2.end+.9-tB0;const ends=PF.map(f=>({f,p:play(f.b,qEnd)})).filter(o=>Math.hypot(o.p[0],o.p[2]-KP[2]+2.5)<4.5).sort((a,b)=>b.p[1]-a.p[1]);
 const top=ends[0]?.p||[0,8,8],top2=(ends.find(o=>Math.hypot(o.p[0]-top[0],o.p[2]-top[2])>2.6)||ends[1])?.p||[2,7,8];
 const hAt=(x,z,r=2.4)=>Math.max(1.2,...PF.map(f=>{const p=play(f.b,qEnd);return Math.hypot(p[0]-x,p[2]-z)<r?p[1]+Math.max(...f.s)*.35:0}));
 const TOP=[-2.3,hAt(-2.3,6.6)+.2,6.6],GTOP=[2.7,hAt(2.7,7.2),7.2];
 const tLand=L.d1.start-.25;
 const fly=(c,p0,p1,t0,t1,t,ry=0)=>{if(t<t0)return -1;const u=cl((t-t0)/(t1-t0));c.place(lerp(p0[0],p1[0],u),lerp(p0[1],p1[1],u)+11*4*u*(1-u),lerp(p0[2],p1[2],u),ry+(u<1?u*PI*4:0));return u>=1?1:0};
 for(const o of[street,...P,...C.map(c=>c.g)])st.s.add(o);
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0)}roll.visible=false;mega.visible=false;street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const bub=(s,p,k=1,col='#15151c')=>{const[X,Y_]=scr(p),c=st.x;c.save();c.translate(X,Y_);c.scale(k,k);c.font='900 64px Inter';const w=c.measureText(s).width+70;c.fillStyle='#0b0b12';c.beginPath();c.roundRect(-w/2-8,-62,w+16,124,40);c.fill();c.beginPath();c.moveTo(-20,58);c.lineTo(0,100);c.lineTo(20,58);c.fill();c.fillStyle='#ffffff';c.beginPath();c.roundRect(-w/2,-54,w,108,34);c.fill();c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,3);c.restore()};
 const stampAt=(s,p,k,col='#e8281c',rot=-.15,size=86)=>{const[X,Y_,z]=scr(p);if(z<1)st.text(s,Y_,size,col,{x:X,k,rot})};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const ov=[];
 // close-ups of the pile: hide anything that sits between the camera and the speaker
 const occl=(tp,keep=2.2)=>{const c=st.cam.position,dT=c.distanceTo(V(...tp)),w=V();const chk=(o,p)=>{const d=c.distanceTo(p);if(d>dT-keep)return;const v=p.clone().project(st.cam);if(Math.abs(v.x)<1.8&&Math.abs(v.y)<1.8)o.visible=false};
  PF.forEach(f=>{if(f.g.visible)chk(f.g,f.g.position)});DL.forEach(q=>{if(q.c.g.visible){q.c.tor.getWorldPosition(w);chk(q.c.g,w.clone())}})};
 const wave1=(c,t,k=1)=>{aim(c.aR,.45+.35*sin(t*14),1,.25*k)};
 const pockets=c=>{aim(c.aL,.14,-1,-.08);aim(c.aR,-.14,-1,-.08);c.body.scale.y=.97};
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1);c.body.position.y=1.1*u};
 const tPk=word('b5',5);// "pockets"
 const zf=t=>lerp(9,-62,cl((t-L.h2.start+.05)/(L.h2.end+.25-L.h2.start)));
 const waveU=(z,t)=>t<L.h2.start-.2||t>L.h2.end+1?0:Math.exp(-(((z-zf(t))/6)**2));
 // the whole town at time t. o.only: skip the line-up
 const world=(t,o={})=>{
  street.visible=true;
  ks.visible=t<tB0+.7&&t>=L.a2.start-.05;ks.position.set(-2.8,3.7,7.4);ks.rotation.y=.2;rub.visible=true;
  if(t<tB0+.6){bag.visible=true;bag.position.set(-2.6,0,12.4);bag.rotation.y=.12}
  law.visible=true;law.position.set(-10.2,5.4,-9);law.rotation.y=.62;
  hs.visible=true;hs.position.set(10.2,4.8,-4.5);hs.rotation.y=-.62;
  nw.visible=t>=L.b5.start;nw.position.set(-10.4,4.6,1.5);nw.rotation.y=.7;
  // Greg's stuff (frame 1) on the far pavement
  const qa=t-tA0;GF.forEach(f=>{if(t>=f.tl)put(f.g,play(f.b,qa))});
  if(t>=tG&&t<L.a2.start)GR.rag(GD.map(b=>play(b,qa)));
  // the line-up
  if(!o.noLU)LU.forEach((c,i)=>{const q=DL.find(d=>d.c===c);if(q&&t>=q.tl){c.rag(q.d.map(b=>play(b,t-tB0)));c.f({open:1,wide:1,brow:-1,look:[0,.3]});return}
   if(c===LI&&o.noLI)return;if(hid(i)||(o.a1&&SL[i][0]<0&&SL[i][2]<-10&&SL[i][2]>-23))return;const[x,y,z]=SL[i];const s=x<0?1:-1;c.place(x,0,z,s*.85);c.idle(t+i*.7);
   const u=waveU(z,t);
   if(u>.02){armsUp(c,u);c.f({open:.6*u,mood:'smile',brow:.6,wide:.3*u,look:[0,.2]});return}
   if(t>=tPk-.15+(i%5)*.04){pockets(c);c.f({mood:'flat',brow:t>L.h2.end?-.8:.4,look:[s*-.4,0]});return}
   c.f({mood:i%3?'smile':'flat',brow:.3,look:[s*.3,0]});if(c===TX&&t<L.a2.start)wave1(c,t);if(c===LI&&t<L.a2.start)wave1(c,t)});
  // things that only exist after the move
  if(t>=tB0){const q=t-tB0;PF.forEach(f=>{if(t>=f.tl)put(f.g,play(f.b,q))})}
 };
 const kAt=(t,f,ry=0)=>{K.place(...KP,ry);K.idle(t);K.f(f)};
 const shot={
 a1(t,u){world(t,{a1:1});GR.visible=true;if(t<tG){GR.place(...GP,.9);GR.idle(t);aim(GR.aR,.4+.35*sin(t*14),1,.4);GR.f({mood:'smile',brow:.6,wide:.2,look:[.5,0]})}
  const pz=ss(cl(u/4.3));st.look([lerp(1.5,0.3,pz),lerp(8.2,7.6,pz),lerp(12,9.5,pz)],[0,5.2,-18],52,0,0,t);
  ov.push(()=>{const gp=t<tG?[GP[0],7,GP[2]]:(()=>{const r=play(GD[0],t-tA0);return[r[0],r[1]+3.2,r[2]]})();st.tag(t<tG?'GREG (WAVED BACK)':'GREG (MOVING IN)',gp,{s:40,c:'#ffd92e'});
   const tx=SL[iTX];st.tag('TAXEVADER9 (WAVING AT LINDA)',[tx[0],7.2,tx[2]],{s:36,c:'#ffffff'});if(t>2.2)stampAt('ILLEGAL WAVE',[GP[0]+1,9,GP[2]],back((t-2.2)/.14),'#e8281c',-.12,84)})},
 h1(t,u){shot.a1(t,u+L.h1.start-L.a1.start)},
 a2(t,u){world(t);kAt(t,{open:m('a2',t),mood:'smile',brow:.6,look:[0,0]});K.talk(t,m('a2',t)*.3);if(t>word('a2',5)-.1){aim(K.aR,-.3,-.4,1)}
  st.look([1.8,6.2,25.5-u*.5],[0,4.6,12.5],42,0,0,t)},
 a3(t,u){world(t);kAt(t,{open:m('a3',t),mood:'smile',brow:.8,wide:.3,look:[0,0]});const k=ss(cl(u/.5));aim(K.aL,lerp(-.2,-.6,k),lerp(-1,1,k),.15);aim(K.aR,lerp(.2,.6+.2*sin(t*15),k),lerp(-1,1,k),.15);K.aL.rotation.z-=.25*sin(t*15)*k;
  const p=t>word('a3',6)-.03?back((t-word('a3',6))/.12):0;st.look([.4,5.6,21.5-1.6*p],[0,5.2,11],44,0,.03*p,t);if(p>0)ov.push(()=>big('EVERYBODY','#ffd92e',p,1180))},
 b1(t,u){world(t,{noLI:1});LI.place(2.4,0,1.2,.18);LI.idle(t);LI.f({open:m('b1',t),mood:'smile',brow:-.4,wide:.3,look:[-.1,0]});LI.talk(t,m('b1',t)*.3);wave1(LI,t);
  GR.reset();GR.place(-3.4,0,15.2,PI-.2);GR.idle(t);GR.f({mood:'smile',brow:.5});
  st.look([.6,5.8,9.4-u*.3],[2.2,4.7,1.2],42,0,0,t);ov.push(()=>st.tag('LINDA',[2.4,7.3,1.2],{s:40,c:'#ff8f7a'}))},
 b2(t,u){world(t,{noLI:1});LI.place(2.4,0,1.2,.18);LI.idle(t);LI.f({mood:'flat',brow:.4,wide:.5,look:[0,0]});aim(LI.aR,.45,1,.25);
  K.place(...KP,PI+.2);K.idle(t);K.f({open:m('b2',t),mood:'smile',brow:.8,wide:.4,look:[0,0]});K.talk(t,m('b2',t)*.3);aim(K.aR,.6+.3*sin(t*16),1,.2);
  const gr=t>word('b2',4)-.2;if(gr){roll.visible=true;aim(K.aL,-.3,-.2,1)}
  GR.reset();GR.place(-3.4,0,15.2,PI-.2);GR.idle(t);GR.f({mood:'flat',brow:.2,look:[.3,0]});
  st.look([2.4,6.3,.6],[-.8,4.6,11.8],42,0,0,t);ov.push(()=>{st.tag('GREG (THE ONE SHE MEANT)',[-3.4,7.3,15.2],{s:36,c:'#ffd92e'})});
  if(t>word('b2',2)-.05)ov.push(()=>stampAt('ROOMMATE?',[.4,9.3,11],back((t-word('b2',2))/.14),'#1f9a55',-.1,96))},
 b3(t,u){world(t,{noLI:1});LI.place(2.4,0,1.2,.18);LI.idle(t);const k=ss(cl((t-L.b3.start-.1)/.7));LI.f({open:m('b3',t),mood:'flat',brow:.3,look:[k*.6,.3*k]});LI.talk(t,m('b3',t)*.15);
  aim(LI.aR,lerp(.45,-.5,k),1,.15);aim(LI.aL,lerp(.2,-.3,k),lerp(-1,1,k),.1);LI.body.rotation.z=.22*k;LI.head.rotation.z=.12*k;
  st.look([1.6,5.9,10.4-u*.4],[1.7,5.6,1.2],42,0,0,t);if(t>L.b3.end-.1)ov.push(()=>stampAt('STRETCHING (LIE)',[2.4,9.6,1.2],back((t-L.b3.end+.1)/.14),'#e8281c',-.12,92))},
 b5(t,u){world(t);mega.visible=true;D.place(...DP,-.15);D.idle(t);D.f({open:m('b5',t),mood:'flat',brow:.6,look:[0,0]});D.talk(t,m('b5',t)*.2);aim(D.aR,-.1,.1,1);
  kAt(t,{mood:'flat',brow:-.5,wide:.4,look:[.3,0]},PI-.3);
  st.look([1,9.8,26],[0,3.8,-6],50,0,0,t);
  ov.push(()=>{if(t>tPk)st.tag('SITTING ON HIS HANDS SINCE 2019',[SL[3][0],7.4,SL[3][2]],{s:34,c:'#ffd92e'});st.tag('POLICE (DUCK)',[DP[0],8.3,DP[2]],{s:38,c:'#ffe14d'})})},
 c1(t,u){world(t);const k=t>word('c1',4)-.15?ss(cl((t-word('c1',4)+.15)/.3)):0;kAt(t,{open:m('c1',t),mood:k?'grit':'flat',brow:k?-.6:.2,wide:.2,look:[0,0]});K.talk(t,m('c1',t)*.2);armsUp(K,k*.85);
  st.look([.3,2.8,19.5-u*.4],[0,5.6,8],46,0,.02*k,t);if(k>0)ov.push(()=>big('THE WAVE','#7fd3ff',back((t-word('c1',4))/.14),1180))},
 c2(t,u){world(t,{});GM.place(...GMP,.75);GM.idle(t);GM.f({open:m('c2',t),mood:'smile',brow:.6,wide:.2,look:[.3,0]});GM.talk(t,m('c2',t)*.2);pockets(GM);GM.aR.rotation.x+=.18*sin(t*40);GM.aL.rotation.x+=.18*sin(t*37);
  st.look([-3.0,5.4,14.2-u*.3],[-6.4,4.7,8.6],40,0,.01,t);ov.push(()=>st.tag('GRANDMA (DID THE WAVE AT HER OWN WEDDING)',[GMP[0],7.4,GMP[2]],{s:30,c:'#ff9ad5'}))},
 h2(t,u){world(t);armsUp(K,1);kAt(t,{open:.5,mood:'grit',brow:-.6,look:[0,0]});armsUp(K,1);
  const ug=waveU(GMP[2],t);GM.place(...GMP,.75);GM.idle(t);if(ug>.02)armsUp(GM,ug);else pockets(GM);GM.f({mood:'smile',brow:.6,open:.5*ug});
  const ud=waveU(DP[2],t);D.place(...DP,-.15);D.idle(t);aim(D.aL,lerp(.25,-.22,ud),lerp(-1,1,ud),.1);aim(D.aR,lerp(-.25,.22,ud),lerp(-1,1,ud),.1);D.body.position.y=ud;D.f({mood:'flat',brow:-.5,open:.3*ud});
  const b=beat('h2',t);st.look([0,13.5,27],[0,1.5,-28],46,0,.02*b,t);ov.push(()=>{st.tag('THE WAVE (UNSTOPPABLE)',[0,9,zf(t)],{s:44,c:'#7fd3ff'})})},
 c3(t,u){world(t);D.place(...DP,-.15);D.idle(t);D.f({open:m('c3',t),mood:'flat',brow:-.8,look:[-.4,0]});D.talk(t,m('c3',t)*.15);armsUp(D,.75);D.body.position.y=0;
  const p=t>word('c3',3)-.03?back((t-word('c3',3))/.12):0;st.look([4.3-.6*p,5.2,12.6-2.2*p],[3.4,4.9,6],40,0,.03*p,t);if(p>0)ov.push(()=>big('YOU','#ff5a4d',p,1180))},
 c4(t,u){world(t);K.place(...KP,PI-.45);K.idle(t);K.f({open:m('c4',t),mood:'smile',brow:.9,wide:.4,look:[0,0]});K.talk(t,m('c4',t)*.3);armsUp(K,1);K.body.position.y=.25*Math.abs(sin(t*9));
  st.look([2.6,5.6,4.8],[-.2,5.2,11],40,0,0,t)},
 c5(t,u){world(t);D.place(...DP,-.15);D.idle(t);D.f({open:m('c5',t),mood:'flat',brow:.7,look:[-.4,0]});D.talk(t,m('c5',t)*.2);aim(D.aR,-.6,.05,1);
  const p=t>word('c5',6)-.03?back((t-word('c5',6))/.12):0;st.look([4.3,5.3,12.6-1.8*p],[3.4,4.9,6],40,0,.04*p,t);if(t>L.c5.end-.05)ov.push(()=>big('MOVING DAY','#ffd92e',back((t-L.c5.end+.05)/.14),1180))},
 c6(t,u){world(t);K.place(...KP,PI-.45);K.idle(t);K.f({open:m('c6',t),mood:'grit',brow:-1,wide:.6,look:[0,0]});K.talk(t,m('c6',t)*.5);aim(K.aL,-.6,-.6,.7);aim(K.aR,.3,.5,.2);
  const p=t>word('c6',5)-.05?1:0;st.look([lerp(3,0.6,p),lerp(5.8,4.2,p),lerp(4.2,18.5,p)],[lerp(-.6,-2.4,p),lerp(5,1.2,p),lerp(11,12.4,p)],lerp(42,40,p),0,0,t);
  if(p>.6)ov.push(()=>stampAt('HIS HOUSE',[-2.6,2.6,12.4],back((t-word('c6',5)-.15)/.14),'#ffd92e',-.1,96))},
 h3(t,u){world(t);const lt=t>L.h3.start+.9;kAt(t,{open:.8,wide:1,brow:-1,look:[0,.6]});K.head.rotation.x=-.3;aim(K.aL,-.5,.8,.2);aim(K.aR,.5,.8,.2);
  // the three who come in by hand
  const r1=fly(TO,[9.6,0,-14],TOP,L.h3.start+.15,tLand,t,.0);if(r1<0)TO.g.visible=false;if(r1==1)TO.place(...TOP,0);TO.f({open:.6,wide:1,brow:-1});
  const r2=fly(GM,GMP,GTOP,L.h3.start+.3,tLand-.05,t,.4);if(r2<0){GM.place(...GMP,.75);pockets(GM)}if(r2==1)GM.place(...GTOP,.4);GM.f({mood:'smile',brow:.6,open:.4});
  const b=beat('h3',t),sh=t>L.h3.end&&t<L.h3.end+1.6?.22:.03*b;st.look([7.5,6.5,28],[0,7.5,-6],56,0,sh,t);
  ov.push(()=>{if(t>L.h3.end)st.tag('KEVIN',[0,7.6,KP[2]],{s:44,c:'#ff5a4d'});if(t>L.h3.start+.4)st.tag('THE WHOLE TOWN (MOVING IN)',[0,15,-10],{s:44,c:'#ffd92e'})})},
 d1(t,u){world(t);end(t,{to:{open:m('d1',t),mood:'smile',brow:.6,look:[0,0]}});TO.talk(t,m('d1',t)*.2);
  st.look([TOP[0]-4.6,TOP[1]+4.4,TOP[2]+10.5-u*.4],[TOP[0],TOP[1]+3.6,TOP[2]],42,0,0,t);occl([TOP[0],TOP[1]+3.6,TOP[2]]);ov.push(()=>st.tag('TOILET (MOVED IN)',[TOP[0],TOP[1]+7.2,TOP[2]],{s:38,c:'#cdb8ff'}))},
 d2(t,u){world(t);end(t,{k:{open:m('d2',t),mood:'flat',brow:-1,look:[0,0]}});
  st.look([.7,4.6,18.6-u*.4],[0,4.3,11],38,0,0,t);occl([0,4.3,11]);if(t>L.d2.end)ov.push(()=>stampAt('ROOMMATES: 2,417',[0,8.4,11],back((t-L.d2.end)/.14),'#ff5a4d',-.1,84))},
 e1(t,u){world(t);end(t,{gm:{open:m('e1',t),mood:'smile',brow:.6,look:[.5,0]},wave:1});
  st.look([GTOP[0]+4.2,GTOP[1]+3.6,GTOP[2]+10.5-u*.3],[GTOP[0]-.4,GTOP[1]+3.4,GTOP[2]],44,0,0,t);occl([GTOP[0],GTOP[1]+3.4,GTOP[2]]);ov.push(()=>st.tag('(WAVING AT THE DUCK)',[GTOP[0],GTOP[1]+7.6,GTOP[2]],{s:36,c:'#ff9ad5'}))},
 e2(t,u){world(t);const w=t<word('e2',2)-.05;end(t,{k:{open:m('e2',t),mood:w?'smile':'flat',brow:w?.6:-1,wide:w?0:.8,look:[0,0]},kw:w,wave:0});
  st.look([.7,4.8,19-u*.4],[0,4.5,11],40,0,0,t);occl([0,4.5,11]);if(!w)ov.push(()=>big('ILLEGAL WAVE','#e8281c',back((t-word('e2',2))/.14),1540))}};
 // the pile scenes: Kevin buried up to the neck, Toilet on top, Grandma next to him, the duck crawled out at the side
 function end(t,o){K.place(...KP,0);K.f(o.k||{mood:'flat',brow:-1,look:[0,0]});K.talk(t,(o.k?.open||0)*.2);aim(K.aL,-.3,-1,.2);aim(K.aR,.3,-1,.2);
  if(o.kw){aim(K.aR,.7+.3*sin(t*16),.6,.6)}
  TO.place(...TOP,0);TO.idle(t);TO.f(o.to||{mood:'smile',brow:.5,look:[0,-.3]});
  GM.place(...GTOP,-.5);GM.idle(t);GM.f(o.gm||{mood:'smile',brow:.5,look:[0,0]});if(o.wave!=null)wave1(GM,t,1);
  D.place(-6.6,0,3.6,.9);D.idle(t);D.f({mood:'flat',brow:-.6,look:[-.3,.2]})}
 const ids=TM.lines.map(l=>l.id);
 const rm=t=>{if(t<L.b2.start)return[0,'#7ef0b0'];if(t<L.b3.end)return['1?','#ffd92e'];if(t<L.h2.start)return[0,'#ff5a4d'];
  if(t<L.h2.end+.4){const n=Math.round(2417*ss(cl((t-L.h2.start)/(L.h2.end+.4-L.h2.start))));return[n.toLocaleString('en-US'),'#ffd92e']}return['2,417','#ff5a4d']};
 const lv=t=>t<L.h3.end+.5?['A BAG','#7fd3ff']:t<word('e2',2)?['UNDER A PILE','#ff9d1f']:['WITH GRANDMA','#ff3b30'];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  if(t>=L.a2.start-.04){const[a,ca]=rm(t),[b,cb]=lv(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0;st.board(a,b,t,Math.max(pz(L.h3.end+.5),pz(word('e2',2))),{la:'ROOMMATES',lb:'KEVIN LIVES IN',ca,cb,pa:Math.max(pz(L.b2.start),pz(L.b3.end),pz(L.h2.end+.4))})}
  TM.capY={a1:1560,h1:1560,b5:1600,h2:1640,h3:1640,c1:1560,d2:1500,e2:1720}[id]||1420;st.captions(TM,t)}}
