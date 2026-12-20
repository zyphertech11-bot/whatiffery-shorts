import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put,studs}=W;
// town09: In this town, if you say "we should hang out sometime", you legally have to. Kevin says it to everyone. Tonight he wants pizza and nobody.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),M=new W.Mountain();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06 (the sneeze)
 const TW=W.townies(14),LI=TW[2];
 const S1=new W.Blocky({name:'stranger',hair:'afro',top:0x8fd14f,pants:0x24262e,skin:0xc98a5c,hairC:0x2a1712}),S2=new W.Blocky({name:'also stranger',hair:'flat',top:0x5a7bd6,pants:0x3b4252,skin:0xf0d0b0,hairC:0xd8a040});
 const C=[K,GM,D,M,S1,S2,...TW];
 // the queue: Linda at the door, Grandma second, then everybody Kevin has ever said it to
 const Q=[LI,GM,...TW.filter((c,i)=>i!=2)];
 const QZ=Q.map((c,i)=>i==0?10.4:3-6.6*(i-1)),QX=Q.map((c,i)=>i==0?-6.2:-4.5+(i%2?.5:-.5));
 const SIDE=Q.map((c,i)=>i==0?[-9.4,0,6]:i==1?[9.4,0,1.5]:[i%2?9.4:-9.4,0,QZ[i]-1.5]);
 const WHY=['SAID IT IN AN ELEVATOR','HIS FIRST WORDS','AT THE DENTIST','WRONG NUMBER','IN A DREAM','TO END A STORY','AT THE GYM (WHY)','THROUGH A WALL','TO HIS MOM','TO THE WRONG GREG','WHILE ASLEEP','TO HER MANAGER','WAITING SINCE 2009','DURING AN ARREST','IN THE GROUP CHAT'];
 // ---------- props
 const pizza=()=>{const g=G(box(2.1,.34,2.1,0xd9b37a,.05),at(box(1.5,.02,1.5,0xc4162a,.01),0,.18,0));const s=sign('PIZZA',1.6,.34,{bg:'#ffffff',fg:'#c4162a',border:'#c4162a',size:120});s.position.set(0,0,1.06);g.add(s);return g};
 const pzH=pizza();pzH.position.set(0,2.75,1.45);K.body.add(pzH);const pzS=add(G(pizza()));
 const stamp=G(at(cyl(.12,.12,.7,0x6b4423,10),0,.35,0),at(ball(.22,0x6b4423),0,.75,0),at(box(.75,.22,.5,0xc4162a,.05),0,-.1,0));stamp.position.set(0,-1.45,.1);stamp.rotation.x=PI;D.aR.add(stamp);
 const clip=G(at(box(1.15,1.5,.08,0x9a6a3c,.03),0,0,0),at(sign('HANGOUTS\nOWED BY\nKEVIN',1.0,1.2,{bg:'#ffffff',fg:'#15151c',border:'#ffffff',size:80}),0,-.05,.05));clip.position.set(0,-1.5,.35);D.aL.add(clip);
 const watch=G(at(ball(.38,0xf2f2f2),0,0,0),at(cyl(.04,.04,.2,0xb9c0cc,8),0,.45,0));watch.position.set(0,-1.45,.2);
 const D2=new W.Duck();D2.aR.add(watch);C.push(D2);
 const bench=add(G(at(box(5.2,.35,1.6,0x9a6a3c,.06),0,1.95,0),at(box(5.2,1.4,.3,0x9a6a3c,.06),0,3,-.7),...[-2.2,2.2].map(x=>at(box(.3,1.9,1.4,0x3b4252,.04),x,.95,0))));
 const shade=(c,k=.85)=>new T.Color(c).multiplyScalar(k).getHex();
 // ---------- Kevin's house, built from blocks so it can come apart
 const HC=0xf6dfc0,HP=[];const piece=(w,h,d,c,x,y,z,o={})=>{const g=add(G(studs(w,h,d,c)));for(let i=1;i<h/.78;i++)g.add(at(box(w+.02,.05,d+.02,shade(c),0),0,-h/2+i*.78,0));const p={g,s:[w,h,d],home:[x,y,z],q:o.q||[0,0,0,1]};HP.push(p);return p};
 for(const[x0,x1]of[[-10,-6.5],[-2.5,1.5],[1.5,5.5],[5.5,10]])for(const[y0,y1]of[[0,3.7],[3.7,7.4],[7.4,11]])piece(x1-x0,y1-y0,.8,HC,(x0+x1)/2,(y0+y1)/2,15.4);
 piece(4,2,.8,HC,-4.5,10,15.4);
 for(const s of[-1,1])for(const[z0,z1]of[[15.8,19.5],[19.5,23.2]])for(const[y0,y1]of[[0,3.7],[3.7,7.4],[7.4,11]])piece(.8,y1-y0,z1-z0,HC,s*9.6,(y0+y1)/2,(z0+z1)/2);
 for(const x of[-6,0,6])piece(6,11,.8,HC,x,5.5,23.6);
 const ra=Math.atan2(5.2,11.5),rq=a=>[0,0,Math.sin(a/2),Math.cos(a/2)];piece(12.6,.7,9,0xb5453c,-5.75,13.7,19.5,{q:rq(ra)});piece(12.6,.7,9,0xb5453c,5.75,13.7,19.5,{q:rq(-ra)});
 // windows and the name sign ride on their wall blocks
 for(const[i,x]of[[4,0],[7,0],[5,0],[8,0]]){const p=HP[i];p.g.add(at(box(2.4,2.2,.12,0xffffff,.04),0,0,-.42),at(box(2,1.8,.14,0x86d9f7,.02,{roughness:.2}),0,0,-.44))}
 {const s=sign("KEVIN'S\nHOUSE",2.6,1.3,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80});s.position.set(0,0,-.45);s.rotation.y=PI;HP[11].g.add(s)}
 const panel=(c=0x2f6f9f,w=4,h=9)=>{const g=G(at(box(w,h,.3,c,.06),0,0,0));for(const y of[h*.23,-h*.2])g.add(at(box(w*.7,h*.33,.06,shade(c,.82),.03),0,y,-.17));g.add(at(ball(.24,0xf2c84a,{metalness:.5,roughness:.3}),w/2-.45,-.3,-.3));return g};
 const doorP={g:add(G(panel())),s:[4,9,.3],home:[-6.3,4.5,17.2],q:[0,Math.sin(PI/4),0,Math.cos(PI/4)]};HP.push(doorP);
 const inside=add(G(at(box(4.4,9.4,.2,0x2a2230,.02),-4.5,4.5,19.6),at(box(19,.2,8,0x8a6a4a,.02),0,.05,19)));
 const mat_=add(sign('GO AWAY\n(BY LAW: COME IN)',3.6,1.5,{bg:'#c9a060',fg:'#5a3a1e',border:'#8a6a3a',size:80}));
 // signs
 const street=W.bigTown();
 const law=add(sign("SAID \"WE SHOULD HANG OUT\nSOMETIME\"? NOW YOU HAVE TO.\nIT IS THE LAW.",6.4,3,{bg:'#fff6d8',fg:'#d11f33',size:70,post:true}));
 const hs=add(sign('OFFICIAL HANGOUT\nSTAMP = HUSS!',5.4,2.6,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));
 const shh=add(sign('THE MOUNTAIN\n(PRETENDING TO SLEEP\nSINCE 1126)',6,3,{bg:'#2b1d3a',fg:'#ffc61a',border:'#ffc61a',size:70,post:true}));
 const stop=add(sign('BUS STOP\nNEXT BUS: NEVER',3.2,2,{bg:'#1457c4',fg:'#ffffff',border:'#ffffff',size:80,post:true}));
 for(const o of[street,...P,...C.map(c=>c.g)])st.s.add(o);
 // ---------- timing
 const tc=L.d1.end+.45,t1=L.c7.end+.25,t2=L.c7.end+1.15,tA3=L.d1.start-.05,tDrop=tc-.25,tGr0=L.c7.start+.15,tGr=L.c7.start+.75,tLift=L.c7.start+1.25;
 const KD=[-4.5,0,14.1],LD=[-6.2,0,10.4],LA=[-8.5,0,10.4],DK=[1.6,0,10.8],KE=[7,0,-116.5],MS=.8;
 // Kevin's sprint down the queue
 const r0=L.c3.start,r1=L.h2.end,zk=t=>lerp(8,-112,ss(cl((t-r0)/(r1-r0)))),xk=t=>{const z=zk(t);return z>-100?-1.8:lerp(-1.8,KE[0],cl((-100-z)/12))};
 const tCan=Q.map((c,i)=>{if(i==0)return L.c2.end;for(let t=r0;t<r1+.5;t+=1/60)if(zk(t)<QZ[i]+.5)return t;return r1});
 const where=(i,t)=>{// returns [x,z,ry,walking]
  const tq=tCan[i];if(t<tq)return i==0?[LA[0],LA[2],1.1,0]:[QX[i],QZ[i],0,0];const u=cl((t-tq)/.75),[sx,,sz]=SIDE[i],x0=i==0?LA[0]:QX[i],z0=i==0?LA[2]:QZ[i];
  return[lerp(x0,sx,ss(u)),lerp(z0,sz,ss(u)),u<1?Math.atan2(sx-x0,sz-z0):0,u<1]};
 // the mountain's trip to Kevin's house: two hops, then it hovers, turns round and sits down
 const mAt=t=>{let x=0,y=0,z=-122,ry=0,sq=0;const h1=t1-.55;
  if(t<h1);else if(t<t1){const u=(t-h1)/.55;z=lerp(-122,-78,u);y=14*4*u*(1-u)}else if(t<t1+.1)z=-78;
  else if(t<t2){const u=(t-t1-.1)/(t2-t1-.1);z=lerp(-78,-45,u);y=14*4*u*(1-u)}else if(t<t2+.1)z=-45;
  else if(t<tA3){const u=(t-t2-.1)/(tA3-t2-.1);z=lerp(-45,12,ss(u));x=lerp(0,-1,u);y=17.4*Math.sin(u*PI/2)+12*Math.sin(u*PI)}
  else if(t<tDrop){x=-1;z=12;y=17.4+.4*sin((t-tA3)*7)}else if(t<tc){const u=(t-tDrop)/(tc-tDrop);x=-1;z=12;y=17.4*(1-u*u)}else{x=-1;z=12}
  if(t>t2+.1)ry=PI*ss(cl((t-tA3+.25)/(tDrop-tA3+.25)));
  for(const l of[t1,t2,tc])if(t>=l&&t<l+.6)sq=Math.max(sq,.16*Math.exp(-(t-l)*7)*cos((t-l)*22));return{x,y,z,ry,sq}};
 const HOLD=V(-1,.1,1).normalize(),REACH=V(-4.85,-6.55,4.5).normalize(),REST=V(-.35,-1,-.25).normalize();
 const tmp=V();
 // pose the mountain and (when it has him) Kevin on its fist. Returns true when Kevin is on the fist.
 function mPose(t,f){const p=mAt(t);M.place(p.x,p.y,p.z,p.ry,MS);M.body.scale.set(1+p.sq*.5,1-p.sq,1+p.sq*.5);M.f(f);
  let d,has=t>=tGr;if(t<tGr0)d=REST;else if(t<tGr)d=REST.clone().lerp(REACH,ss((t-tGr0)/(tGr-tGr0)));else d=REACH.clone().lerp(HOLD,ss((t-tGr)/(tLift-tGr)));
  aim(M.aR,d.x,d.y,d.z);M.aL.rotation.set(-.25,0,.35);if(p.y>.5&&t<tc)aim(M.aL,.6,.2,.5);
  if(has){M.g.updateMatrixWorld(true);tmp.set(0,-9.4,0);M.aR.localToWorld(tmp);K.place(tmp.x,tmp.y+1.6,tmp.z,p.ry)}return has}
 // ---------- physics 1: every hop shakes the town and throws the queue in the air
 const R1=rng(9),A=new Sim(RAPIER,.7),tA0=t1-.1;
 const AD=Q.map((c,i)=>{const d=A.doll([SIDE[i][0],.05,SIDE[i][2]],[0,0,0]);d.forEach(b=>b.setGravityScale(0,true));return d});
 const onA=Q.map(()=>99);
 const kick=(tt,lz,rad,pow)=>AD.forEach((d,i)=>{const dz=SIDE[i][2]-lz,dd=Math.abs(dz);if(dd>rad)return;const k=1-dd/(rad+5);if(onA[i]>90)onA[i]=tt;const vy=8+pow*k*(.8+.4*R1()),vx=Math.sign(SIDE[i][0])*(2+4*k*R1()),vz=Math.sign(dz||1)*(3+6*k)*R1();d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:vx+(R1()-.5),y:vy+(R1()-.5)*2,z:vz},true);b.setAngvel({x:(R1()-.5)*8,y:(R1()-.5)*6,z:(R1()-.5)*8},true)})});
 const kt=[[t1,-78,48,16],[t2,-45,48,15],[tc,12,30,12]].map(([tt,z,r,p])=>({s:tt-tA0,z,r,p,done:0}));
 A.run(L.h3.end+1-tA0,s=>{for(const k of kt)if(!k.done&&s>=k.s){k.done=1;kick(k.s,k.z,k.r,k.p)}});
 // ---------- physics 2: the mountain sits on Kevin's house
 const R2=rng(4),B=new Sim(RAPIER,.7),tB0=tc-.3;
 const HB=HP.map(p=>{const b=B.add(['box',...p.s],p.home,{q:p.q,dens:.6,fr:.7,re:.15,ang:.4});b.setGravityScale(0,true);return b});
 // where the pizza is when it leaves Kevin's hands
 for(const c of C)c.reset();mPose(tc,{});K.g.updateMatrixWorld(true);const pz0=pzH.getWorldPosition(V());
 const PB=B.add(['box',2.1,.34,2.1],[pz0.x,pz0.y,pz0.z],{dens:.4,fr:.8,re:.3,ang:.3});PB.setGravityScale(0,true);
 const kin=B.add(['box',20,10,8],[-1,40,19.6],{kin:true});let bGo=0,pGo=0;
 B.run(L.h3.end+1-tB0,s=>{const t=tB0+s,p=mAt(t);kin.setNextKinematicTranslation({x:-1,y:p.y+5,z:19.6});
  if(!bGo&&p.y<16.4){bGo=1;HB.forEach(b=>{const r=b.translation(),dx=r.x+1,dz=r.z-20.5;const n=Math.hypot(dx,dz)||1;b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:dx/n*(10+9*R2()),y:6+9*R2(),z:dz/n*(10+8*R2())-4*R2()},true);b.setAngvel({x:(R2()-.5)*7,y:(R2()-.5)*5,z:(R2()-.5)*7},true)})}
  if(!pGo&&t>=tc){pGo=1;PB.setGravityScale(1,true);PB.wakeUp();PB.setLinvel({x:1.5,y:7,z:-7},true);PB.setAngvel({x:4,y:1,z:2},true)}});
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0)}pzH.visible=false;street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const bub=(s,p,k=1,col='#15151c')=>{const[X,Y_]=scr(p),c=st.x;c.save();c.translate(X,Y_);c.scale(k,k);c.font='900 64px Inter';const w=c.measureText(s).width+70;c.fillStyle='#0b0b12';c.beginPath();c.roundRect(-w/2-8,-62,w+16,124,40);c.fill();c.beginPath();c.moveTo(-20,58);c.lineTo(0,100);c.lineTo(20,58);c.fill();c.fillStyle='#ffffff';c.beginPath();c.roundRect(-w/2,-54,w,108,34);c.fill();c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,3);c.restore()};
 const stampAt=(s,p,k,col='#e8281c',rot=-.15,size=86)=>{const[X,Y_,z]=scr(p);if(z<1)st.text(s,Y_,size,col,{x:X,k,rot})};
 const big=(s,col,k,y=1060,rot=-.12)=>st.text(s,y,150,col,{k,rot});
 const ov=[];const sit=c=>{c.lL.rotation.x=-1.5;c.lR.rotation.x=-1.5};
 const kPiz=()=>{pzH.visible=true;aim(K.aL,.25,-.5,1);aim(K.aR,-.25,-.5,1)};
 const tagQ=(i,t,c='#ffffff')=>{const[x,z]=where(i,t);const n=i==1?'GRANDMA':Q[i].name;st.tag(n+': '+WHY[i],[x,6.4,z],{s:30,c})};
 // the whole town at time t
 const world=(t,o={})=>{
  // house: blocks at home until the mountain sits on it
  const q=t-tB0;HP.forEach((p,i)=>put(p.g,t<tB0?[...p.home,...p.q]:play(HB[i],q)));
  if(t<tc){inside.visible=true;mat_.visible=true;mat_.rotation.set(-PI/2,0,PI);mat_.position.set(-4.5,.06,12.6)}
  if(t>=tc){put(pzS,play(PB,q))}
  // the queue
  if(t>=L.b3.start&&!o.noQ)Q.forEach((c,i)=>{if(i==0&&t<L.c1.start)return;const qa=t-tA0;
   if(qa>=onA[i]-.001&&qa>=0){c.rag(AD[i].map(b=>play(b,qa)));c.f({open:1,wide:1,brow:-1,look:[0,.3]});return}
   const[x,z,ry,wk]=where(i,t);c.place(x,0,z,ry);if(wk)c.run(t,3,.8);else c.idle(t+i);
   const can=t>=tCan[i];c.f(can?{mood:'smile',brow:.6,look:[0,0]}:{mood:'flat',brow:.3,look:[0,.1]});if(!can&&i!=1)aim(c.aR,.25,-1,.3)});
  if(!o.noD&&t<L.c3.start){D.place(...DK,-2.17);D.idle(t);D.f(o.dF||{mood:'flat',brow:.2,look:[0,0]});aim(D.aL,.2,-.35,1)}
  if(!o.noM){const has=mPose(t,o.mF||(t<L.c4.end+.1?{blink:1}:{mood:'smile',brow:.6,look:[0,-.3]}));if(t<L.c4.end+.1)M.snore(t)}
  law.visible=true;law.position.set(-10.6,5.2,-24);law.rotation.y=.55;
  if(t<tc){hs.visible=true;hs.position.set(5.2,4.6,12.4);hs.rotation.y=PI+.35}
  shh.visible=true;shh.position.set(-12,5.5,-106);shh.rotation.y=.5;
  stop.visible=true;stop.position.set(-9.8,4.4,-58);stop.rotation.y=.9};
 // Kevin in his doorway with the pizza
 const kDoor=(t,f,ry=PI)=>{K.place(...KD,ry);K.idle(t);K.f(f);kPiz()};
 const cams={kev:(t,u,k=0)=>st.look([-.6,5.8,6.2-u*.25-1.6*k],[-4.5,5.4,13.6],40,.03*k,.03*k,t),
  lin:(t,u)=>st.look([-1.4,5.9,14.0-u*.2],[-6.2,5.0,10.4],42,0,0,t)};
 const shot={
 a1(t,u){world(t,{noM:0});bench.visible=true;bench.position.set(1.5,0,-30);
  S1.place(-.2,.05,-29.9,0);sit(S1);S1.idle(t);S2.place(3.2,.05,-29.9,0);sit(S2);S2.idle(t+1);
  const sp=t<1.5;S1.f({mood:'flat',brow:.4,open:sp?.5+.4*sin(t*18):0,look:[.6,0]});S2.f({mood:'flat',brow:-.2,open:!sp&&t<2.4?.5+.4*sin(t*18):0,look:[-.6,0]});
  D2.place(6.6,0,-29,-.55);D2.idle(t);D2.f({mood:'flat',brow:.3,look:[-.5,0]});aim(D2.aR,-.3,.4,1);
  ov.push(()=>{bub(sp?'SO... YOU LIKE AIR?':'I DO.',sp?[-.2,8.6,-29.9]:[3.2,8.6,-29.9],.72);st.tag('MET 1 MIN AGO',[-.2,7.0,-29.9],{s:38,c:'#ffd92e'});st.tag('MET 1 MIN AGO',[3.2,7.0,-29.9],{s:38,c:'#ffd92e'});st.tag('HANGOUT TIMER',[6.6,7.4,-29],{s:36,c:'#7fd3ff'})});
  st.look([2.6,6.2,-11.5-u*.4],[2.2,5.4,-30],50,0,0,t)},
 a2(t,u){world(t);const T4=TW[4];T4.place(3.4,0,-50,-PI/2+.75);T4.talk(t,.5);T4.f({open:.4+.4*sin(t*16),mood:'smile',brow:.5,look:[-.4,0]});
  const k=ss(cl(u/1.6));K.place(lerp(-.6,-3.8,k),0,-50,.55);K.run(t,2.4,.35);K.f({mood:'smile',brow:.4,wide:.2,look:[.5,0]});aim(K.aR,.9,.7,.2);K.aR.rotation.z+=.25*sin(t*14);
  ov.push(()=>{bub('...AND THEN MY COUSIN\'S DOG',[2.6,7.6,-50],.52);if(u>.5)bub('WE SHOULD HANG OUT SOMETIME!',[K.g.position.x+.3,6.9,-50],.52,'#c4162a');st.text('LAST TUESDAY',400,64,'#ffffff',{rot:-.04})});
  st.look([.5,5.8,-32.5-u*.3],[.3,5.2,-50],46,0,0,t)},
 a3(t,u){world(t);kDoor(t,{open:m('a3',t),mood:'smile',brow:.5,look:[0,0]});K.talk(t,m('a3',t)*.25);kPiz();st.look([-3.6,5.3,4.6+u*.4],[-4.5,4.6,13.6],40,0,0,t)},
 b1(t,u){world(t);const lw=cl((t-L.b1.start+.3)/.4);LI.place(lerp(-9,LD[0],ss(lw)),0,LD[2],.35);LI.idle(t);LI.f({open:m('b1',t),mood:'smile',brow:.7,wide:.3,look:[.3,0]});LI.talk(t,m('b1',t)*.3);aim(LI.aR,.3,1,.2);LI.aR.rotation.z+=.35*sin(t*12);
  kDoor(t,{wide:1,brow:-1});cams.lin(t,u)},
 b2(t,u){world(t);LI.place(...LD,.35);LI.idle(t);LI.f({mood:'smile',brow:.7,look:[.5,0]});
  kDoor(t,{open:m('b2',t),mood:'grit',brow:-1,wide:.5,look:[-.3,0]});K.talk(t,m('b2',t)*.3);kPiz();const k=t>word('b2',6)-.03?back((t-word('b2',6))/.12):0;cams.kev(t,u,k);if(k>0)ov.push(()=>stamp_('1 FLOOR','#ffd92e',k))},
 b3(t,u){if(t<L.b3.end+.05){world(t);const a=cl((t-L.b3.end+.4)/.4);LI.place(lerp(LD[0],LA[0],ss(a)),0,LD[2],.35+.7*a);LI.idle(t);LI.f({open:m('b3',t),mood:'smile',brow:.4,look:[.4,0]});LI.talk(t,m('b3',t)*.2);kDoor(t,{mood:'flat',brow:-.5,look:[-.3,0]});cams.lin(t,u);return}
  h1(t,u+0,true)},
 h1:(t,u,pre)=>h1(t,u,pre),
 b4(t,u){world(t);GM.f({open:m('b4',t),mood:'smile',brow:.6,look:[0,.1]});GM.talk(t,m('b4',t)*.25);aim(GM.aR,.3,.9,.4);LI.place(...LA,1.1);LI.idle(t);LI.f({mood:'smile',brow:.5,look:[.5,0]});kDoor(t,{wide:1});
  st.look([-1.8,5.5,9.4-u*.3],[-4.5,5.0,3],42,0,0,t);ov.push(()=>{for(let i=2;i<7;i++)tagQ(i,t)})},
 b5(t,u){world(t);LI.place(...LA,1.1);LI.idle(t);LI.f({mood:'smile',brow:.5,look:[.5,0]});kDoor(t,{open:m('b5',t),mood:'grit',brow:-1,wide:.6,look:[-.2,-.1]});K.talk(t,m('b5',t)*.5);pzH.visible=true;
  const k=t>word('b5',5)-.03?back((t-word('b5',5))/.12):0;cams.kev(t,u,k)},
 b6(t,u){world(t,{dF:{open:m('b6',t),mood:'flat',brow:.5,look:[0,0]}});aim(D.aR,.1,-.6,1);LI.place(...LA,1.1);LI.idle(t);kDoor(t,{mood:'flat',brow:-1,look:[.6,0]},PI+.4);
  st.look([-2.6,5.2,1.8+u*.3],[1.4,5.0,10.8],40,0,0,t);if(t>L.b6.end+.05)ov.push(()=>stamp_('PIZZA: WARM','#ffd92e',back((t-L.b6.end-.05)/.14),880))},
 c1(t,u){world(t);LI.place(...LA,1.95);LI.idle(t);LI.f({mood:'flat',brow:.2,look:[.5,0]});const k=t>word('c1',2)-.1;
  K.place(...KD,PI+(k?.75:0));K.idle(t);K.f({open:m('c1',t),mood:k?'smile':'flat',brow:k?.7:-.3,wide:k?.3:0,look:[k?-.5:0,0]});K.talk(t,m('c1',t)*.3);pzH.visible=true;aim(K.aL,.25,-.5,1);if(k)aim(K.aR,1,.15,.2);
  st.look([2.2,6.2,5.0-u*.3],[-5.6,4.9,12.4],50,0,0,t)},
 c2(t,u){world(t);const go=t>L.c2.end-.1;if(!go){LI.place(...LA,2.3);LI.idle(t)}LI.f({open:m('c2',t),mood:'flat',brow:-.6,wide:.4,look:[.2,0]});LI.talk(t,m('c2',t)*.2);
  st.look([-3.4,5.9,3.2],[-8.5,4.9,10.4],40,0,0,t);if(t>L.c2.end+.02)ov.push(()=>stampAt('EVEN',[-8.6,7,8],back((t-L.c2.end)/.14),'#1f9a55',-.15,120))},
 c3(t,u){montage(t,'c3')},
 h2(t,u){montage(t,'h2')},
 c4(t,u){world(t);K.place(...KE,0);K.idle(t);K.f({open:m('c4',t),mood:'flat',brow:0,look:[0,0]});K.talk(t,m('c4',t)*.2);pzH.visible=true;aim(K.aL,.25,-.5,1);aim(K.aR,.35,.35,-1);
  st.look([4.4,5.8,-104.5-u*.3],[6.3,5.6,-118],44,0,0,t)},
 c5(t,u){world(t,{mF:{open:m('c5',t),mood:'smile',brow:.7,wide:.3,look:[.2,-.5]}});K.place(...KE,0);K.f({wide:1});kPiz();
  const w=cl((t-L.c5.start)/.25);st.look([.5,14.2,-99-2*(1-w)],[1.2,15.2,-122],42,0,.05*(1-w),t)},
 c6(t,u){world(t,{mF:{mood:'smile',brow:.7,look:[.4,-.8]}});K.place(...KE,-.3);K.f({open:m('c6',t),mood:'flat',brow:-1,wide:.7,look:[0,1]});K.talk(t,m('c6',t)*.2);kPiz();K.head.rotation.x=-.35;
  st.look([9.2,2.7,-107.5],[6.0,7.2,-117],52,0,0,t)},
 c7(t,u){const f=t<L.c7.end+.05?{open:m('c7',t),mood:'smile',brow:.7,look:[.6,-.6]}:{open:.3,mood:'smile',brow:.6,look:[0,-.2]};world(t,{mF:f});
  if(t<tGr){K.place(...KE,-.3);K.idle(t);K.f({wide:1,brow:-1,look:[-.4,.6]});kPiz()}else{K.f({open:.7,wide:1,brow:-1,look:[0,.2]});kPiz();K.lL.rotation.x=.6*sin(t*20);K.lR.rotation.x=-.6*sin(t*20)}
  if(t<L.c7.end+.05){st.look([-5,9.5,-90],[3.5,10.5,-118],50,0,0,t);return}
  const sh=[t1,t2].some(l=>t>l&&t<l+.35)?.35:.03;st.look([8.5,11.5,8],[-1,9,-58],52,0,sh,t);
  ov.push(()=>{if(t>t1)st.tag('THE WHOLE TOWN (AIRBORNE)',[0,14,-40],{s:44,c:'#ffd92e'});st.tag('KEVIN',[K.g.position.x,K.g.position.y+6.5,K.g.position.z],{s:44,c:'#ff5a4d'})})},
 d1(t,u){const f=t<L.d1.end+.05?{open:m('d1',t),mood:'smile',brow:.6,look:[0,-.4]}:{open:.6,mood:'smile',brow:.8,wide:.3,look:[0,-.4]};world(t,{mF:f});K.f({open:.8,wide:1,brow:-1,look:[0,-.3]});if(t<tc)kPiz();else{aim(K.aL,-.6,.8,.2);aim(K.aR,.6,.8,.2)}
  const sh=t>tc-.02&&t<tc+.7?.55*(1-(t-tc)/.7):.03;st.look([-5,7,-40],[-1.5,17,12],58,0,sh,t);if(t>tc-.02&&t<tc+.12)st.flash(.55*(1-(t-tc+.02)/.14));
  if(t>tc+.3)ov.push(()=>big('HOUSE: GONE','#ff3b30',back((t-tc-.3)/.14),1180,-.08))},
 e1(t,u){world(t,{mF:{open:m('e1',t),mood:'smile',brow:.8,look:[0,-.3]}});K.f({mood:'flat',brow:-1,look:[0,0]});aim(K.aL,.2,-1,.1);aim(K.aR,-.2,-1,.1);st.look([-3.8,8,-27+u*.3],[-3.8,13.4,10],54,0,0,t)},
 h3(t,u){world(t,{mF:{mood:'smile',brow:.8,look:[0,-.3]}});K.f({mood:'flat',brow:-1,wide:.5,look:[0,0]});aim(K.aL,.2,-1,.1);aim(K.aR,-.2,-1,.1);
  const b=beat('h3',t);D.place(-4.4,0,-14,PI);D.f({mood:'flat',brow:.4,open:.2*b,look:[0,0]});aim(D.aL,-.2,-.35,1);aim(D.aR,-.1,.5-1.2*b,.8);
  st.look([-3.8,7,-29],[-3.8,12,10],56,0,.03*b,t);if(t>=L.h3.start)ov.push(()=>big('BINDING','#e8281c',back((t-L.h3.start)/.12),1180))}};
 function stamp_(s,col,k,y=1060){big(s,col,k,y)}
 function h1(t,u,pre){world(t,{noD:0});const b=beat('h1',t);LI.place(...LA,1.1);LI.idle(t);LI.f({mood:'smile',brow:.5,look:[0,0]});kDoor(t,{wide:1,brow:-1,look:[0,.2]});
  aim(D.aR,-.3,.9-1.6*b,.6);D.f({mood:'flat',brow:.4,open:.2*b,look:[0,0]});
  const z=ss(cl((t-L.b3.end)/1.2));st.look([lerp(-1,3,z),lerp(8,24,z),lerp(5,9,z)],[-3,lerp(5,3,z),lerp(-6,-50,z)],50,0,.03*b,t);
  ov.push(()=>{for(let i=1;i<9;i++)tagQ(i,t,i==1?'#ff9ad5':'#ffffff');if(t>=L.h1.start)stampAt('APPROVED',[1.6,9,10.8],back((t-L.h1.start)/.1),'#e8281c',-.18,100)})}
 function montage(t,id){world(t);const z=zk(t),x=xk(t);K.place(x,0,z,PI);K.run(t,3.4,1);pzH.visible=true;aim(K.aL,-.25,-.5,1);aim(K.aR,1,.25,-.15);K.f({open:id=='c3'?m('c3',t):.3,mood:'grit',brow:-.6,wide:.3,look:[.5,0]});
  const kk=ss(cl((-90-z)/18));st.look([lerp(x+7.5,x-11,kk),5.8+.6*kk,lerp(z-10.5,z-2,kk)],[x-1.5*(1-kk),4.6,lerp(z-1.5,z-1,kk)],50,0,id=='h2'?.03*beat('h2',t):.02,t);
  ov.push(()=>{Q.forEach((c,i)=>{const dt=t-tCan[i];if(i>0&&dt>0&&dt<.45){const[qx,qz]=where(i,t);stampAt('EVEN',[qx,7.2,qz],back(dt/.1),'#1f9a55',(i%2?.15:-.15),110)}})})}
 const ids=TM.lines.map(l=>l.id);
 const owed=t=>{if(t<L.b3.end)return[0,'#7ef0b0'];if(t<L.c2.end)return[Math.round(347*ss(cl((t-L.b3.end)/.9))),'#ff5a4d'];if(t<r0)return[346,'#ff5a4d'];
  if(t<word('c4',5)){const n=Math.max(0,Math.round(lerp(346,0,ss(cl((t-r0)/(r1-r0))))));return[n,n?'#ff9d1f':'#7ef0b0']}
  if(t<L.e1.end)return['1 MOUNTAIN','#ff3b30'];return['FOREVER','#ff3b30']};
 const piz=t=>t<L.b6.end?['HOT','#ff9d1f']:t<L.h2.start?['WARM','#ffd92e']:t<tc?['COLD','#7fd3ff']:['FLAT','#ff3b30'];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  if(t>=L.a2.start-.04){const[a,ca]=owed(t),[b,cb]=piz(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0;st.board(a,b,t,Math.max(pz(L.b6.end),pz(L.h2.start),pz(tc)),{la:'HANGOUTS OWED',lb:'PIZZA',ca,cb,pa:Math.max(pz(L.c2.end),pz(word('c4',5)),pz(L.e1.end))})}
  TM.capY={a1:1500,b6:1700,a2:1560,h1:1650,b3:t>L.b3.end?1650:1420,c5:1560,c7:1600,d1:1650,e1:1640,h3:1640,c6:1450}[id]||1420;st.captions(TM,t)}}
