import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,canvasTex,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put}=W;
// town08: In this town, you have to hold the door for anyone you can see. Kevin's bus leaves in thirty seconds.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6),TL=new W.Toilet();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06 (the sneeze)
 const TW=W.townies(10);const C=[K,GM,D,F,BF,TL,...TW];
 const SN=add(W.snail());
 // ---------- props
 const shade=(c,k=.82)=>new T.Color(c).multiplyScalar(k).getHex();
 // a door: origin at the bottom of the hinge edge, extends along +x
 const panel=(c=0x8a5a32,w=4.2,h=10.6)=>{const g=G(at(box(w,h,.3,c,.06),w/2,h/2,0));for(const y of[h*.73,h*.3])for(const s of[-1,1])g.add(at(box(w*.7,h*.33,.06,shade(c),.03),w/2,y,s*.17));for(const s of[-1,1])g.add(at(ball(.24,0xf2c84a,{metalness:.5,roughness:.3}),w-.45,h*.47,s*.3));return g};
 const centred=(p,w,h)=>{p.position.set(-w/2,-h/2,0);return G(p)};
 // free-standing door frames in the bus lane, each held open by a townie. Four of them, and one on the pavement for frame 1.
 const FZ=[-18,-28,-38,-48],FX=3.6,FC=[0x8a5a32,0x2f8f6a,0xc0503a,0x4a5fb0];
 const FR=FZ.map((z,i)=>({z,pl:add(G(box(.6,11.2,.7,0xf4f4f6,.05))),pr:add(G(box(.6,11.2,.7,0xf4f4f6,.05))),li:add(G(box(5.4,.7,.7,0xf4f4f6,.05))),dp:add(centred(panel(FC[i]),4.2,10.6))}));
 const frame1=add(G(at(box(.6,11.2,.7,0xf4f4f6,.05),-2.4,5.6,0),at(box(.6,11.2,.7,0xf4f4f6,.05),2.4,5.6,0),at(box(5.4,.7,.7,0xf4f4f6,.05),0,11.55,0)));{const h=G(panel(0x6b4a8a));h.position.set(-2.1,0,0);h.rotation.y=-PI/2;frame1.add(h)}
 // Kevin's house, with his front door. The bricks above the door come down when he rips it off.
 const HC=0xf6dfc0,house=add(G());house.add(at(box(3.5,11,8,HC,.05),-8.25,5.5,19),at(box(12.5,11,8,HC,.05),3.75,5.5,19),at(box(4,2,7.2,HC,.03),-4.5,10,19.4),at(box(4,9,.2,0x2a2230,.02),-4.5,4.5,17));
 for(let i=1;i<14;i++)house.add(at(box(3.52,.05,8.02,shade(HC,.88),0),-8.25,i*.78,19),at(box(12.52,.05,8.02,shade(HC,.88),0),3.75,i*.78,19));
 {const s=new T.Shape();s.moveTo(-11.5,0);s.lineTo(0,5.2);s.lineTo(11.5,0);s.closePath();const rf=new T.Mesh(new T.ExtrudeGeometry(s,{depth:9,bevelEnabled:false}),W.mat(0xb5453c,{roughness:.7}));rf.position.set(0,11,14.5);rf.castShadow=true;house.add(rf)}
 for(const x of[1.2,6.6])for(const y of[3.8,8.2])house.add(at(box(2.6,2.4,.12,0xffffff,.04),x,y,14.98),at(box(2.2,2.0,.14,0x86d9f7,.02,{roughness:.2}),x,y,14.96),at(box(.12,2.0,.16,0xffffff,0),x,y,14.94),at(box(2.2,.12,.16,0xffffff,0),x,y,14.94));
 {const s=sign('WELCOME\n(HOLD IT)',3.6,1.5,{bg:'#c9a060',fg:'#5a3a1e',border:'#8a6a3a',size:90});s.rotation.set(-PI/2,0,PI);s.position.set(-4.5,.06,13.6);house.add(s)}
 {const s=sign("KEVIN'S\nHOUSE",2.4,1.3,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80});s.position.set(-1.2,7.6,14.9);s.rotation.y=PI;house.add(s)}
 const hDoor=add(G(panel(0x2f6f9f,4,9)));// hinge at (-6.5,0,15)
 const BR=[];for(let r=0;r<2;r++)for(let i=0;i<4;i++){const b=add(G(box(.98,.98,.8,[0xead2ad,0xe3c9a0,0xf0dab8][(i+r)%3],.05)));b.home=[-6+i,9.5+r,15.4];BR.push(b)}
 const SC=[0,1,2].map(()=>add(G(ball(.16,0x9aa4b4,{metalness:.6,roughness:.3}))));
 // the door Kevin carries around (centred)
 const kDoor=add(G()),kIn=centred(panel(0x2f6f9f,4,9),4,9);const kMid=G(kIn);kDoor.add(kMid);
 // the bus. Origin = centre of the floor plan at road level, front at local z=-11, facing -z.
 const Y=0xf7c815,DK=0x1c1c24,bus=add(G());const glass=new T.MeshStandardMaterial({color:0x9fdcf2,transparent:true,opacity:.26,roughness:.1,metalness:.2,depthWrite:false});
 const gl=(w,h,x,y,z,ry=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),glass);m.position.set(x,y,z);m.rotation.y=ry;return m};
 bus.add(at(box(7,3.4,3.4,Y,.1),0,2.6,-9.3),at(box(7,3.4,16,Y,.1),0,2.6,3),at(box(3.5,3.4,2.6,Y,.05),1.75,2.6,-6.3),at(box(6.8,.2,21.8,0x3a3f4c,.02),0,1.5,0));
 for(const z of[-10.85,-7.6,-5,-1.5,2,5.5,9])for(const s of[-1,1])bus.add(at(box(.3,3.3,.3,DK,.04),s*3.45,5.95,z));
 bus.add(gl(16,3.3,-3.5,5.95,3,-PI/2),gl(3.25,3.3,-3.5,5.95,-9.3,-PI/2),gl(22,3.3,3.5,5.95,0,PI/2),gl(7,3.3,0,5.95,-11.02,PI),at(box(7,3.3,.3,Y,.05),0,5.95,10.85));
 bus.add(at(box(7.1,1,22.1,Y,.15),0,8.1,0),at(box(7.12,.4,22.12,DK,.03),0,4.35,0),at(box(7.15,.5,.5,0x9aa4b4,.1),0,1.2,-11.1),at(box(7.15,.5,.5,0x9aa4b4,.1),0,1.2,11.1));
 for(const x of[-1,1])for(const z of[-7.5,7.5])bus.add(at(cyl(1.3,1.3,.7,0x16181f,20),x*3.45,1.3,z,0,0,PI/2),at(cyl(.6,.6,.74,0xb9c0cc,12),x*3.45,1.3,z,0,0,PI/2));
 for(const x of[-2.6,2.6])bus.add(at(ball(.42,0xfff6c0,{emissive:0xfff0a0,emissiveIntensity:.8}),x,2.4,-11.05));
 {const s=sign('TO: WHERE LE FANCY WAS',6.4,.9,{bg:'#15151c',fg:'#ffb21a',border:'#333',size:70});s.position.set(0,8.15,-11.1);s.rotation.y=PI;bus.add(s)}
 {const s=sign('KING FLUSH IV SAYS:\nHOLD IT.',9,2.5,{bg:'#2b1d3a',fg:'#ffc61a',border:'#ffc61a',size:80});s.position.set(-3.54,2.65,3);s.rotation.y=-PI/2;bus.add(s)}
 {const s=sign('BUS 8',2.2,.8,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:90});s.position.set(3.54,2.6,-8);s.rotation.y=PI/2;bus.add(s)}
 const wheel=new T.Mesh(new T.TorusGeometry(.75,.12,8,24),W.mat(0x15151c));wheel.position.set(-2.0,4.5,-9.7);wheel.rotation.x=-1.0;bus.add(wheel);
 const bd1=G(at(box(.12,6.2,1.3,DK,.03),0,4.4,.65),gl(1.1,4,0,5,.65,-PI/2)),bd2=G(at(box(.12,6.2,1.3,DK,.03),0,4.4,-.65),gl(1.1,4,0,5,-.65,-PI/2));bd1.position.set(-3.5,0,-7.6);bd2.position.set(-3.5,0,-5);bus.add(bd1,bd2);
 // signs and the rest of the town
 const street=W.bigTown();
 const law=add(sign('HOLD THE DOOR FOR\nANYONE YOU CAN SEE.\nIT IS THE LAW.',5.6,3,{bg:'#fff6d8',fg:'#d11f33',size:78,post:true}));
 const jog=add(sign('SOMEONE IS DOING\nTHE LITTLE JOG\n= HUSS!',6.4,3.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));
 const stop=add(sign('BUS STOP\nNEXT BUS: NEVER',3.2,2,{bg:'#1457c4',fg:'#ffffff',border:'#ffffff',size:80,post:true}));
 const fDoor=G(at(box(2.6,2.9,.25,0xf4f6fb,.1),-1.3,0,0),at(box(.1,.9,.12,0xaab2c0,.04),-2.2,0,.18));fDoor.position.set(1.35,2.72,.9);F.body.add(fDoor);F.body.add(at(box(2.4,2.7,.1,0x2a3040,.02),0,2.72,.86));
 for(const o of[street,...P,...C.map(c=>c.g)])st.s.add(o);
 // ---------- positions
 const KH=[-5.2,0,11.2],GP=[-2.8,0,-73],KG=[3.4,0,-73],DOORG=[.4,5.3,-73],BX=3.6;
 const tR=word('b6',3),tB=L.h3.start,tCls=L.d1.end+.08,tOpen=L.c2.end-.12,tHit=1.65;
 const zf=q=>{if(q<=0)return-10;if(q<tHit)return-10-63*Math.pow(q/tHit,1.4);const u=q-tHit;return-73-53.5*.6*(1-Math.exp(-u/.6))-6*u};
 // ---------- physics 1: Kevin rips his front door off, the bricks over it come down
 const R1=rng(8),A=new Sim(RAPIER,.7);A.add(['cap',1,2.6],[-5.2,3.4,10.4],{kin:true});
 A.br=BR.map(b=>A.add(['box',.98,.98,.8],b.home,{dens:.8,fr:.7,re:.2,ang:.3}));A.sc=SC.map((_,i)=>A.add(['ball',.16],[-6.5,2+3*i,15],{dens:2,re:.5}));
 A.br.forEach(b=>b.setGravityScale(0,true));A.sc.forEach(b=>b.setGravityScale(0,true));
 A.run(4,t=>{if(t>.02&&!A.go){A.go=1;A.br.forEach(b=>{b.setGravityScale(1,true);b.setLinvel({x:(R1()-.5)*2,y:1+R1()*2,z:-1.5-R1()*2.5},true);b.setAngvel({x:(R1()-.5)*6,y:(R1()-.5)*4,z:(R1()-.5)*6},true)});A.sc.forEach(b=>{b.setGravityScale(1,true);b.setLinvel({x:-2-2*R1(),y:3+2*R1(),z:-3-3*R1()},true)})}});
 // ---------- physics 2: the bus drives blind through every door in town
 const R2=rng(3),B=new Sim(RAPIER,.7);const qy=a=>[0,Math.sin(a/2),0,Math.cos(a/2)];
 const busB=B.add(['box',7,7.7,22],[BX,4.75,1],{kin:true});B.add(['cap',1,2.6],[GP[0],3.4,GP[2]],{kin:true});
 const grp=[];
 B.fr=FR.map((f,i)=>{const z=f.z;const b={pl:B.add(['box',.6,11.2,.7],[FX-2.4,5.6,z],{dens:.5,fr:.6,ang:.3}),pr:B.add(['box',.6,11.2,.7],[FX+2.4,5.6,z],{dens:.5,fr:.6,ang:.3}),li:B.add(['box',5.4,.7,.7],[FX,11.55,z],{dens:.5,fr:.6,ang:.3}),dp:B.add(['box',4.2,10.6,.3],[FX-2.1,5.3,z-2.1],{q:qy(PI/2),dens:.4,fr:.6,ang:.3})};
  const d=B.doll([.4,.05,z-4.4],[0,0,0]);b.doll=d;grp.push({z:z-4.4,bs:[...Object.values(b).filter(x=>!Array.isArray(x)),...d],on:-1,i});return b});
 B.kd=B.add(['box',4,9,.3],DOORG,{dens:.4,fr:.6,ang:.3});grp.push({z:DOORG[2],bs:[B.kd],on:-1,i:9});
 for(const g of grp)g.bs.forEach(b=>b.setGravityScale(0,true));
 B.run(6.8,t=>{const z=zf(t);busB.setNextKinematicTranslation({x:BX,y:4.75,z:z+11});for(const g of grp)if(g.on<0&&z<g.z+3.5){g.on=t;g.bs.forEach(b=>{b.setGravityScale(1,true);b.wakeUp()})}});
 const actQ=grp.map(g=>g.on<0?99:g.on);
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0)}street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,130,280);fDoor.rotation.y=0};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const bub=(s,p,k=1,col='#15151c')=>{const v=new T.Vector3(...p).project(st.cam),X=(v.x+1)/2*st.W,Y_=(1-v.y)/2*st.H,c=st.x;c.save();c.translate(X,Y_);c.scale(k,k);c.font='900 64px Inter';const w=c.measureText(s).width+70;c.fillStyle='#0b0b12';c.beginPath();c.roundRect(-w/2-8,-62,w+16,124,40);c.fill();c.beginPath();c.moveTo(-20,58);c.lineTo(0,100);c.lineTo(20,58);c.fill();c.fillStyle='#ffffff';c.beginPath();c.roundRect(-w/2,-54,w,108,34);c.fill();c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,3);c.restore()};
 const stamp=(s,col,k,y=1060,rot=-.12)=>st.text(s,y,150,col,{k,rot});
 const ov=[];
 const shut=t=>t>=tCls;// everybody has their eyes closed
 const face=(c,o,t)=>c.f(shut(t)&&!o.awake?{...o,blink:1,look:[0,0]}:o);
 const sit=c=>{c.lL.rotation.x=-1.5;c.lR.rotation.x=-1.5};
 // the whole town at time t; shots override faces and poses after this
 const world=(t,o={})=>{const q=Math.max(0,t-tB);
  house.visible=true;
  // the front door: closed, then held open by Kevin, then gone
  if(t<tR){hDoor.visible=true;hDoor.position.set(-6.5,0,15);hDoor.rotation.y=t<L.a2.start+.15?PI/2*ss(cl((t-L.a2.start+.15)/.3)):PI/2}
  BR.forEach((b,i)=>put(b,t<tR?[...b.home,0,0,0,1]:play(A.br[i],t-tR)));if(t>=tR)SC.forEach((s,i)=>put(s,play(A.sc[i],t-tR)));
  // bus + the duck driving it
  const z=zf(q);bus.visible=true;bus.position.set(BX,0,z+11);const op=t<tOpen?0:ss(cl((t-tOpen)/.25));bd1.rotation.y=PI/2*op;bd2.rotation.y=-PI/2*op;
  if(!o.noD){D.place(BX-2,1.45,z+11-8.6,o.dRy??PI);sit(D);face(D,o.dF||{mood:'flat',brow:.2,look:[0,0]},t);aim(D.aL,.25,.1,1);aim(D.aR,-.25,.1,1)}
  // the door frames and the townies holding them
  FR.forEach((f,i)=>{const b=B.fr[i];put(f.pl,play(b.pl,q));put(f.pr,play(b.pr,q));put(f.li,play(b.li,q));put(f.dp,play(b.dp,q));const c=TW[i];
   if(q>=actQ[i]){c.rag(b.doll.map(x=>play(x,q)));c.f({open:1,wide:1,brow:-1})}else{c.place(.4,0,f.z-4.4,o.hRy??0);c.idle(t+i);aim(c.aR,.15,-1,.35);face(c,{mood:'smile',brow:.3,look:o.hLook||[.3,0]},t);if(o.cheer){const k=o.cheer;aim(c.aL,-.4,k,.2)}}});
  // Grandma, waiting at the far end of town, and the two people cheering her jog
  if(!o.noG){GM.place(GP[0],0,GP[2],o.gRy??0);GM.idle(t+3);face(GM,o.gF||{mood:'smile',brow:.4,look:[0,.1]},t)}
  if(!o.noCh)[4,5].forEach((n,i)=>{const c=TW[n];c.place(-6.6-.8*i,0,-77.5-4*i,.5);c.idle(t+n);face(c,{mood:'smile',brow:.4,look:[.6,0]},t)});
  // Kevin's door, planted between him and Grandma
  if(t>=L.b7.start-.05){kDoor.visible=true;kDoor.rotation.set(0,0,0);kMid.rotation.set(0,0,0);if(q<=0)kDoor.position.set(...DOORG);else put(kDoor,play(B.kd,q))}
  // the fridge holds his own door for his son, the toilet holds his lid, a man holds a door for a snail
  F.place(-10,0,-8,PI/2);fDoor.rotation.y=-1.9;face(F,{mood:'smile',brow:.4,look:[.5,-.4]},t);aim(F.aL,.2,-.2,1);
  BF.place(-9.2,0,-3.6+.08*sin(t*3),PI);BF.g.scale.setScalar(.42);BF.run(t,3,.5);face(BF,{mood:'smile',open:.4,look:[0,0]},t);
  TL.place(-10.5,0,-30,PI/2);TL.setLid(1);face(TL,{mood:'flat',brow:-.3,look:[.6,0]},t);
  frame1.visible=true;frame1.position.set(-7.5,0,-52);frame1.rotation.y=0;const g=TW[6];g.place(-8.4,0,-47.2,.35);g.idle(t);aim(g.aL,-.15,-1,.25);face(g,{mood:'smile',brow:.6,look:[.4,0]},t);
  SN.visible=true;SN.position.set(-6.7,0,-40.5-.15*Math.min(t,3));SN.rotation.y=PI/2;
  law.visible=true;law.position.set(-12.2,5.4,-45);law.rotation.y=.7;
  jog.visible=true;jog.position.set(-9.8,9,-90);jog.rotation.y=.15;
  stop.visible=true;stop.position.set(8.8,4.4,-2);stop.rotation.y=-PI/2+.5};
 // Kevin poses
 const kHold=(t,f)=>{K.place(...KH,PI);K.idle(t);face(K,f,t);aim(K.aR,-.15,-1,.45)};
 const kOver=(x,z,ry)=>{kDoor.visible=true;kDoor.position.set(x,8.85,z);kDoor.rotation.set(0,ry,0);kMid.rotation.set(-PI/2,0,0);aim(K.aL,-.12,1,.05);aim(K.aR,.12,1,.05)};
 const kAtG=(t,f)=>{K.place(...KG,-.37);K.idle(t);face(K,f,t);aim(K.aL,-.93,-.25,.36)};
 const gAtK=(t,f)=>{GM.place(GP[0],0,GP[2],.37);face(GM,f,t);aim(GM.aR,.93,-.25,.36)};
 const cams={
  kevin:(t,u,k=0)=>st.look([-4.3,5.7,3.6-u*.25-1.6*k],[-5.2,5.1,11.2],40,.03*k,.03*k,t),
  duckW:(t,u,k=0)=>st.look([2.2,5.3,-22.5+u*.3+1.8*k],[1.4,6.4,-8.6],34,0,.03*k,t),
  pair:(t,u)=>st.look([.4,5.8,-58.2-u*.3],[.4,4.3,-73],48,0,0,t)};
 const shot={
 a1(t,u){world(t);const g=TW[6];g.f({mood:'smile',brow:.8,look:[.6,-.2],wide:.2});
  ov.push(()=>{bub('NO RUSH, BUDDY!',[-8.4,9.6,-47.2],.75);bub('ALMOST THERE!',[-6.5,3.6,-40.5-.15*t],.62,'#1f9a55');st.tag('HOLDING IT SINCE MONDAY',[-7.0,12.6,-52],{s:46,c:'#ffd92e'})});
  st.look([-2.5,5.6,-30.5-u*.4],[-7.3,5.0,-47],44,0,0,t)},
 a2(t,u){world(t);const k=cl((t-L.a2.start)/.3);K.place(KH[0],0,lerp(14,KH[2],ss(k)),PI);if(k<1)K.run(t,2.6,.8);else K.idle(t);face(K,{open:m('a2',t),mood:'grit',brow:-.6,wide:.3,look:[.6,0]},t);aim(K.aR,-.15,-1,.45);
  st.look([-1.6,6.4,-4.5-u*.3],[-3.6,4.6,10],46,0,0,t)},
 b1(t,u){world(t,{gF:{open:m('b1',t),mood:'smile',brow:.6,look:[0,.1]}});GM.talk(t,m('b1',t)*.4);aim(GM.aR,-.3,1,.2);GM.aR.rotation.z+=.3*sin(t*12);kHold(t,{wide:1});
  const z=ss(cl(u/.45));st.look([-5.6,6.6,7],[-2.8,4.6,-73],lerp(36,6.5,z),0,0,t);if(z>.6)ov.push(()=>st.tag('↓ GRANDMA',[-2.8,9.6,-73],{s:44,c:'#ff9ad5'}))},
 b2(t,u){world(t);kHold(t,{open:m('b2',t),mood:'grit',brow:-1,wide:.5,look:[0,.1]});K.talk(t,m('b2',t)*.4);aim(K.aL,-.8,.35,.45);const k=t>word('b2',5)-.03?back((t-word('b2',5))/.12):0;cams.kevin(t,u,k)},
 b3(t,u){world(t,{gF:{open:m('b3',t),mood:'smile',brow:.6,look:[0,0],wide:.2}});GM.talk(t,m('b3',t)*.3);st.look([-2.6,5.4,-64.6-u*.3],[-2.8,4.8,-73],40,0,0,t)},
 h1(t,u){const b=beat('h1',t);world(t,{gF:{open:.3,mood:'grit',brow:.5,look:[0,.2],wide:.4}});GM.run(t,7,.18);GM.g.position.z=GP[2]+.01*u;
  [4,5].forEach(n=>{const c=TW[n];c.f({open:.4+.6*b,mood:'smile',brow:.8,wide:.5,look:[.6,0]});aim(c.aL,-.5,.6+.6*b,.2);aim(c.aR,.5,.6+.6*b,.2)});
  st.look([-4.6,4.9,-61.8],[-3.9,4.0,-75],46,0,.04*b,t);if(t>L.h1.end+.1)ov.push(()=>stamp('+1 INCH','#7ef0b0',back((t-L.h1.end-.1)/.14),1150))},
 b4(t,u){world(t);kHold(t,{open:m('b4',t),mood:'grit',brow:-1,wide:.6,look:[0,.1]});K.talk(t,m('b4',t)*.5);aim(K.aL,-.9,.45,.4);const k=t>word('b4',6)-.03?back((t-word('b4',6))/.12):0;cams.kevin(t,u,k)},
 b5(t,u){world(t,{dRy:-PI/2,dF:{open:m('b5',t),mood:'grit',brow:-.6,look:[0,0]}});D.talk(t,m('b5',t)*.2);aim(D.aL,.25,.1,1);aim(D.aR,-1,.5,.3);kHold(t,{wide:1,brow:-1});st.look([-6.4,6.4,-10.6+u*.3],[1.4,5.5,-7.6],38,0,0,t)},
 b6(t,u){world(t);if(t<tR){K.place(-5.3,0,10.2,PI+.7);face(K,{open:m('b6',t),mood:'grit',brow:-1,wide:.3,look:[.3,0]},t);aim(K.aL,.7,.1,.5);aim(K.aR,.97,.05,.22);K.body.rotation.x=-.18;K.body.rotation.z=.04*sin(t*40);hDoor.rotation.y=PI/2+.06*sin(t*35)}
  else{K.place(-5.0,0,10.4,PI-.3);face(K,{open:m('b6',t),mood:'grit',brow:-1,wide:.6,look:[.3,.2]},t);const k=ss(cl((t-tR)/.18));kOver(-5.0,10.4-1.5*(1-k),PI-.3);kDoor.position.y=lerp(5,8.85,k)}
  const k=t>word('b6',5)-.03?back((t-word('b6',5))/.12):0;st.look([-1.5,6.4,1.2-1.2*k],[-5.2,5.6,10.4],50,.03*k,t>tR&&t<tR+.3?.12:0,t)},
 h2(t,u){const b=beat('h2',t),p=cl((t-L.h2.start)/1.3),z=lerp(6,-70.4,p);world(t,{cheer:.7+.5*b,hLook:[.5,.2]});
  K.place(BX,0,z,PI);K.run(t,3.4,1);kOver(BX,z,PI);face(K,{open:.3+.6*b,mood:'grit',brow:-1,wide:.5,look:[0,0]},t);
  st.look([10.6,7.2,z-12.5],[3.4,6.2,z],50,0,.03*b,t)},
 b7(t,u){world(t,{noG:1});gAtK(t,{open:m('b7',t),mood:'smile',brow:.6,look:[.6,.2]});GM.talk(t,m('b7',t)*.3);aim(GM.aR,.93,-.25,.36);aim(GM.aL,-.6,.3,.7);kAtG(t,{mood:'flat',brow:-.3,wide:.3,look:[-.6,0]});st.look([-1.4,5.4,-64.4-u*.3],[-2.5,4.8,-73],40,0,0,t)},
 b8(t,u){world(t,{noG:1});gAtK(t,{mood:'smile',brow:.6,look:[.6,.1]});kAtG(t,{open:m('b8',t),mood:'grit',brow:-1,wide:.5,look:[-.5,0]});K.talk(t,m('b8',t)*.4);aim(K.aL,-.93,-.25,.36);aim(K.aR,.7,.4,.5);const k=t>word('b8',4)-.03?back((t-word('b8',4))/.12):0;st.look([2.4,5.4,-64.4-u*.3-1.2*k],[3.3,4.9,-73],40,0,.03*k,t)},
 b9(t,u){world(t,{noG:1});gAtK(t,{open:m('b9',t),mood:'smile',brow:.7,look:[.6,.1]});GM.talk(t,m('b9',t)*.2);aim(GM.aR,.93,-.25,.36);aim(GM.aL,-.6,.4,.6);kAtG(t,{mood:'flat',brow:-1,look:[-.6,0]});cams.pair(t,u);if(t>L.b9.end+.05)ov.push(()=>stamp('DAY 1','#ffd92e',back((t-L.b9.end-.05)/.14),900,.1))},
 c1(t,u){world(t,{dF:{open:m('c1',t),mood:'flat',brow:-.4,look:[0,0]}});D.talk(t,m('c1',t)*.2);aim(D.aR,-.2,.6,1);cams.duckW(t,u)},
 c2(t,u){world(t,{dF:{open:m('c2',t),mood:'flat',brow:.5,look:[-.6,0]}});D.talk(t,m('c2',t)*.2);const o=t>tOpen-.25;aim(D.aR,o?-.8:-.25,o?-.2:.1,o?.5:1);st.look([-7.0,5.4,-14.5+u*.3],[-1.2,4.8,-6.4],44,0,0,t);if(t>tOpen+.25)ov.push(()=>stamp('PAUSED','#ffd92e',back((t-tOpen-.25)/.14),1180))},
 c3(t,u){world(t,{noG:1});gAtK(t,{mood:'smile',brow:.5,look:[.6,.1]});kAtG(t,{open:m('c3',t),mood:'smile',brow:.6,wide:.4,look:[-.2,0]});K.talk(t,m('c3',t)*.4);aim(K.aL,-.93,-.25,.36);aim(K.aR,.3,1,.3);const k=t>word('c3',5)-.03?back((t-word('c3',5))/.12):0;st.look([2.4,5.5,-64.4-u*.3-1.4*k],[3.3,5.0,-73],40,.03*k,.03*k,t)},
 c4(t,u){if(t<L.c4.end+.05){world(t,{dF:{open:m('c4',t),mood:'flat',brow:.4,look:[0,0]}});D.talk(t,m('c4',t)*.2);cams.duckW(t,u);return}
  const q=t-L.c4.end-.05;world(t,{noG:1});gAtK(t,{mood:'smile',brow:.5,look:[.6,.1]});kAtG(t,{mood:'flat',brow:-1,wide:.5,look:[0,.5]});
  st.look([-9,25-1.5*q,-99],[2,0,-42],50,0,0,t);
  ov.push(()=>{const tg=(s,p,c='#ffffff')=>st.tag(s,p,{s:40,c});tg('BUS (HOLDING HIS DOOR)',[BX,11,-2],'#ffd92e');tg('KEVIN + GRANDMA',[.4,8.6,-73],'#ff9ad5');tg('FRIDGE (HOLDING HIS OWN DOOR)',[-10,8.5,-8],'#7fd3ff');tg('TOILET (HOLDING THE LID)',[-10.5,8.5,-30],'#cdb8ff');FZ.forEach((z,i)=>tg(TW[i].name,[.4,7.4,z-4.4]))})},
 d1(t,u){world(t,{noG:1});gAtK(t,{mood:'smile',brow:.5,look:[.6,0]});kAtG(t,{open:m('d1',t),mood:'grit',brow:-1,wide:.4,look:[0,0]});K.talk(t,m('d1',t)*.3);aim(K.aL,.25,.05,1);aim(K.aR,-.25,.05,1);st.look([2.4,5.3,-64.4-u*.3],[3.3,5.0,-73],40,0,0,t);if(shut(t))ov.push(()=>stamp('EYES CLOSED','#7ef0b0',back((t-tCls)/.14),880))},
 d2(t,u){world(t,{dF:{open:m('d2',t),mood:'smile',brow:.6,look:[0,0]}});D.talk(t,m('d2',t)*.2);aim(D.aL,.3,.4,1);aim(D.aR,-.3,.4,1);cams.duckW(t,u)},
 h3(t,u){const q=t-tB;world(t,{noG:1});gAtK(t,{mood:'smile',brow:.4,look:[0,0]});if(q<tHit-.02){kAtG(t,{mood:'flat',brow:-1,look:[0,0]});aim(K.aL,.15,.5,1);aim(K.aR,-.15,.5,1)}
  else kWin(t,q);
  const sh=q>tHit-.05&&q<tHit+.5?.35*(1-(q-tHit)/.5):(grp.some(g=>g.on>0&&q>g.on&&q<g.on+.15)?.12:.03);
  if(q<1.15)st.look([-6,12.5,-68],[3.2,3.2,-30],50,0,sh,t);else st.look([-3.2,9.5,-93],[3,3.8,-45],52,0,sh,t);if(q>tHit-.03&&q<tHit+.12)st.flash(.5*(1-(q-tHit+.03)/.15))},
 e1(t,u){const q=t-tB;world(t,{noG:1,dF:{mood:'smile',brow:.6,look:[0,0]}});gAtK(t,{mood:'smile',brow:.4,look:[0,0]});kWin(t,q,{open:m('e1',t),mood:'flat',brow:-1,wide:.3,look:[0,0],awake:1});const z=zf(q);st.look([BX-2.4,5.0,z-13],[BX,5.6,z],40,0,0,t)},
 e2(t,u){const q=t-tB;world(t,{noG:1,noCh:1});GM.place(GP[0],0,GP[2],.6);GM.talk(t,m('e2',t)*.3);GM.f({open:m('e2',t),mood:'smile',brow:.6,look:[0,.1]});aim(GM.aL,.3,1,.2);GM.aL.rotation.z-=.3*sin(t*12);kWin(t,q);st.look([.5,5.2,-62.5],[-2.0,4.8,-80],50,0,0,t)}};
 // Kevin flattened on the windscreen of the bus
 function kWin(t,q,f={open:.6,wide:1,brow:-1,look:[0,0],awake:1}){const z=zf(q);K.place(BX+.4,1.5,z-.45,PI);K.body.scale.z=.55;face(K,f,t);aim(K.aL,1,.7,0);aim(K.aR,-1,.7,0);K.lL.rotation.z=-.45;K.lR.rotation.z=.45;K.head.rotation.z=.15}
 const ids=TM.lines.map(l=>l.id);
 const busTxt=t=>{const q=t-tB;if(q>=tHit)return['CAUGHT','#7ef0b0','BUS'];if(t>=L.d2.end)return['LEAVING','#ff3b30','BUS'];if(t>=L.c2.end)return['PAUSED','#ffd92e','BUS'];
  let s;if(t<L.b5.start)s=lerp(30,5,(t-L.a2.start)/(L.b5.start-L.a2.start));else s=lerp(5,2,cl((t-L.b5.start)/(L.c2.end-L.b5.start)));s=Math.max(0,Math.ceil(s));return['0:'+String(s).padStart(2,'0'),s<10?'#ff3b30':'#ffd92e','BUS LEAVES IN']};
 const grTxt=t=>{const q=t-tB;if(q>=tHit)return['FLAT','#ff3b30','KEVIN IS'];if(t>=L.c4.end+.05)return[shut(t)?'NOBODY':'2,417',shut(t)?'#7ef0b0':'#ff3b30',shut(t)?'WHO CAN SEE':'DOORS HELD'];
  if(t>=L.h2.start){const k=cl((t-L.h2.start)/1.3);return k>=1?['0 FT','#7ef0b0','GRANDMA IS']:[(2.09*(1-k)).toFixed(2)+' MILES','#ff9d1f','GRANDMA IS']}
  return[t>=L.h1.end+.1?'2.09 MILES':'2.1 MILES','#ff5a4d','GRANDMA IS']};
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  if(t>=L.a2.start-.04){const[a,ca,la]=busTxt(t),[b,cb,lb]=grTxt(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0;st.board(a,b,t,Math.max(pz(L.h1.end+.1),pz(L.c4.end+.05),pz(tCls),pz(tB+tHit)),{la,lb,ca,cb,pa:Math.max(pz(L.c2.end),pz(L.d2.end),pz(tB+tHit))})}
  TM.capY={a1:1500,h2:1720,c1:1600,c2:1600,d2:1600,c4:t>L.c4.end?1720:1600,h3:1720,b1:1580}[id]||1420;st.captions(TM,t)}}
