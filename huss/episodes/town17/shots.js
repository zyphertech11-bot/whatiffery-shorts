import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,studs}=W;
// town17: In this town, every argument is settled with rock, paper, scissors. Even in court. (Rock wins = a rock falls on the loser.)
// The whole town sues Kevin for the sneeze (town16). Grandma, his lawyer: "He only knows rock." She is suing him too. Linda: everybody throw paper.
// Kevin stalls: "Do we go ON huss or AFTER huss?" The town splits: that's an argument, settle it. Rock wins: rocks rain on the town. Best of three: rocks flatten everything.
// No town = Kevin owes no town, he won. Duck: you started that argument. "No I didn't!" "That's an argument." The duck's wing is paper. Kevin is rock. (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tThrow=L.h1.start+.02,tRel=L.h1.start+.05,tDive=L.b3.start-.05,tW2=L.h3.end+.08,tEnd=L.c5.end+.32;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck({cop:false}),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=(i,top)=>{const[name,hair,t0,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top:top??t0,pants,skin,hairC})};
 const LI=mk(2),GR=mk(8),SV=mk(9);
 // gallery (the whole town) on bleachers behind the defence table, facing the judge (-z)
 const ROWS=[];const X6=[-5.75,-3.45,-1.15,1.15,3.45,5.75],X5=[-4.6,-2.3,0,2.3,4.6];
 const T1=[0,1,3,4,5,6],T2=[7,10,11,12,13],T3=[1,3,4,0,6];const ALT=[0xff6fa8,0xf2b92c,0x1fb36b,0x8e44ad,0x27b3c4];
 X6.forEach((x,i)=>ROWS.push({x,k:1,c:mk(T1[i])}));X5.forEach((x,i)=>ROWS.push({x,k:2,c:mk(T2[i])}));X5.forEach((x,i)=>ROWS.push({x,k:3,c:mk(T3[i],ALT[i])}));
 const TZ=k=>.6+2.4*k,TH=k=>k*1.0;ROWS.forEach((r,i)=>{r.seg=(r.k-1)*3+(r.x<-2.2?0:r.x>2.2?2:1);r.i=i;r.side=r.x<0?-1:1});
 const C=[K,GM,LI,GR,SV,D,F,BF,...ROWS.map(r=>r.c)];
 // bandages from the sneeze
 const WHITE=0xf8f8f4;ROWS.forEach((r,i)=>{if(i%3==0)r.c.head.add(at(box(1.36,.32,1.3,WHITE,.08),0,.95,0));if(i%4==1)r.c.aL.add(at(box(1.06,1.3,1.06,WHITE,.1),0,-.6,0));if(i%5==2)r.c.head.add(at(box(.5,.5,.1,WHITE,.04),.3,.45,.62))});
 // the Fridge: door gone (town13), stuck in his hole (town14), Baby Fridge inside
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});
 const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);inside.receiveShadow=false;F.body.add(inside);
 {const R=rng(9);for(let i=0;i<9;i++){const b=ball(.14+R()*.13,0x1a1a20,{roughness:1},10);b.scale.z=.25;b.position.set((R()-.5)*2.3,1.0+R()*2.4,.9);F.body.add(b)}}
 F.body.add(BF.g);BF.g.position.set(0,1.22,.5);BF.g.scale.setScalar(.42);const FP=[-9.6,-3.4];
 // the duck judge: white curly wig and a gavel
 {const R=rng(4);for(const sx of[-1,1])for(let j=0;j<4;j++)for(let i=0;i<2;i++){const b=ball(.3,WHITE,{roughness:.9},12);b.position.set(sx*(.86+.05*i),.0+j*.42,-.35+.5*i-.1*j);D.head.add(b)}
  for(let i=0;i<7;i++){const b=ball(.34,WHITE,{roughness:.9},12);b.position.set(-.75+i*.25,1.62+.08*sin(i*2),-.1+.2*(i%2));D.head.add(b)}D.head.add(at(box(1.7,.3,1.5,WHITE,.12),0,1.5,0))}
 const gavel=G(at(cyl(.07,.07,1.2,0x7a4a26,8),0,-.6,0),at(cyl(.24,.24,.75,0x5a3418,14),0,-1.2,0,0,0,PI/2));gavel.position.set(0,-1.15,.1);gavel.rotation.x=-PI/2;D.aR.add(gavel);
 // ---------- hands: rock / paper / scissors (Blocky hand = arm.children[1]; duck hand = limb child 1)
 const HAND=[];const handOf=(c,arm)=>{let h=HAND.find(q=>q.arm===arm);if(!h){const hb=arm.children[1];const fz=G();for(const s of[-1,1]){const f=box(.26,1.0,.26,c.kind=='duck'?0xff8a1f:hb.material.color.getHex(),.06);f.position.set(s*.2,-.4,0);f.rotation.z=s*.32;fz.add(f)}fz.position.copy(hb.position);fz.position.y-=.25;fz.visible=false;arm.add(fz);h={arm,hb,fz,p:hb.position.clone()};HAND.push(h)}return h};
 const setHand=(c,arm,kind)=>{const h=handOf(c,arm);h.fz.visible=kind=='scissors';if(kind=='rock')h.hb.scale.set(1.14,1.05,1.14);if(kind=='paper'){h.hb.scale.set(1.3,1.5,.3);h.hb.position.y=h.p.y-.18}if(kind=='scissors')h.hb.scale.set(.8,.75,.8)};
 const resetHands=()=>{for(const h of HAND){h.hb.scale.set(1,1,1);h.hb.position.copy(h.p);h.fz.visible=false}};
 // pump the fist three times, then throw (kind) at tt
 const rps=(c,t,tt,kind,o={})=>{const arm=o.left?c.aL:c.aR,per=o.per??.3;if(t<tt){const p=(tt-t)/per;const k=t>tt-per*3?.5-.5*cos(2*PI*p):.0;aim(arm,0,lerp(-.1,.95,k),.9);setHand(c,arm,'rock')}else{const a=cl((t-tt)/.08);aim(arm,0,lerp(.6,-.05,a),1);setHand(c,arm,kind)}};
 // ---------- props
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 const WOOD=0x8a5a30,WOOD2=0x6b4423;
 // judge's bench
 const BZ=-8.6;const bench=add(G(at(box(6.6,3.0,1.6,WOOD,.06),0,1.5,0),at(box(7.0,.24,2.0,WOOD2,.05),0,3.08,-.1),at(box(6.0,2.2,.08,0x9a6a3c,.04),0,1.4,.82)));bench.position.set(0,0,BZ);
 {const s=sign('THE HONOURABLE\nJUDGE DUCK',4.4,1.3,{bg:'#f4e6c8',fg:'#3a2412',border:'#3a2412',size:90});s.position.set(0,1.9,.9);bench.add(s)}
 const step=add(at(box(3,1.4,2,WOOD2,.04),0,.7,BZ-1.3));
 const banner=add(G(sign('COURT\n(ROCK PAPER SCISSORS DIVISION)',10,2.4,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80}),at(cyl(.12,.12,13,0x2a2f3c,8),-5.0,-5.3,-.1),at(cyl(.12,.12,13,0x2a2f3c,8),5.0,-5.3,-.1)));banner.position.set(0,11.6,BZ-2.4);
 const sayS=add(sign('SAY HUSS!\n(NOT SHOOT)',2.8,1.7,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90,post:true}));
 const appS=add(sign('NO APPEALS\n(STOP SAYING\nBEST OF THREE)',3.0,2.1,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70,post:true}));
 const caseS=add(sign('CASES TODAY:\n1 (KEVIN)',3.0,1.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 // defence table
 const TBZ=-1.9;const table=add(G(at(box(6.0,.26,1.8,WOOD,.05),0,2.85,0),at(box(5.8,2.6,.12,WOOD2,.03),0,1.4,-.84),at(box(.3,2.7,.3,WOOD2,.03),-2.7,1.35,.7),at(box(.3,2.7,.3,WOOD2,.03),2.7,1.35,.7)));table.position.set(0,0,TBZ);
 {const s=sign('DEFENDANT\n(KEVIN)',2.4,1.0,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:90});s.position.set(1.4,1.85,-.92);s.rotation.y=PI;table.add(s)}
 // Grandma's sign: KEVIN'S LAWYER, flips to SUING KEVIN
 const gSign=add(G());{const a=sign("KEVIN'S\nLAWYER",1.9,1.2,{bg:'#7ef0b0',fg:'#15151c',border:'#15151c',size:90}),b=sign('SUING\nKEVIN',1.9,1.2,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:100});a.rotation.y=PI;a.position.z=-.06;b.position.z=.06;gSign.add(a,b,at(box(.12,.5,.12,0x2a2f3c,.02),0,-.85,0))}
 // gallery bleachers (three studded tiers, three loose segments each)
 const SEG=[];for(let k=1;k<=3;k++)for(const sx of[-4.4,0,4.4]){const g=add(G(studs(4.36,TH(k),2.36,[0x2f6fd0,0x3a7bd5,0x1c4fa8][k-1])));g.home=[sx,TH(k)/2,TZ(k)];g.dim=[4.36,TH(k),2.36];SEG.push(g)}
 // the town's protest signs
 const pick=(s,c='#d11f33')=>add(sign(s,2.6,1.3,{bg:'#ffffff',fg:c,border:'#15151c',size:80,post:true}));
 const PICK=[[pick('SUE KEVIN'),-6.9,TZ(1)-.9,-.25],[pick('HE SNEEZED ON\n2,417 PEOPLE','#1c2440'),6.95,TZ(2)-.3,.25],[pick('I LIVE IN\nA BIN NOW','#1c2440'),9.7,1.6,.35]];
 // Linda's bin (town16)
 const bin=add(G(at(cyl(1.15,1.0,2.3,0x6b7280,18),0,1.15,0)));const lid=add(at(cyl(1.2,1.2,.12,0x4b5260,18),0,0,0));const BINP=[8.6,.9];
 {const s=sign('TRASH',1.4,.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:110});s.position.set(0,1.3,-1.12);s.rotation.y=PI;bin.add(s)}
 // trapdoor hole for the Fridge
 const PITM=new T.MeshBasicMaterial({color:0x020203}),TDM=W.mat(0x7a7f8c,{roughness:.8});
 const fT=add(G(at(box(3.2,.02,3.2,PITM,0),0,.04,0)));fT.children[0].receiveShadow=false;
 // rocks
 const ROCKM=new T.MeshStandardMaterial({color:0x8d909a,roughness:.95,flatShading:true}),ROCKM2=new T.MeshStandardMaterial({color:0x767983,roughness:.95,flatShading:true});
 const RG=new T.IcosahedronGeometry(1,1);const rock=(r,i=0)=>{const g=G();const m=new T.Mesh(RG,i%2?ROCKM2:ROCKM);m.castShadow=m.receiveShadow=true;m.scale.set(r*1.06,r*1.0,r*1.04);m.rotation.set(i*.7,i*1.3,i*.4);g.add(m);return add(g)};
 // Steve's car (physics A)
 const CX=-.9,CZ=-6.25,CC=0xd8352a;
 const chas=add(G(at(box(4.6,.9,2.3,CC,.2),0,0,0)));const cab=add(G(at(box(2.4,.8,2.0,CC,.25),0,0,0),at(box(1.9,.5,2.04,0x2a3347,.1),0,.02,0)));
 const wheels=[0,1,2,3].map(()=>add(G(at(cyl(.45,.45,.34,0x16181f,16),0,0,0,PI/2,0,0))));const WP=[[-1.45,-1.35],[1.45,-1.35],[-1.45,1.35],[1.45,1.35]];
 const carS=add(sign("STEVE'S CAR",2.0,.6,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:100}));
 // ---------- physics A: Greg2 (rock) beats Steve (scissors): a rock falls on Steve's car
 const SA=new Sim(RAPIER,.7);SA.w.createCollider(RAPIER.ColliderDesc.cuboid(3.3,1.5,.8).setTranslation(0,1.5,BZ));
 const QZ=[sin(PI/4),0,0,cos(PI/4)];
 const bCh=SA.add(['box',4.6,.9,2.3],[CX,.95,CZ],{dens:.6,fr:.7}),bCab=SA.add(['box',2.4,.8,2.0],[CX+.2,1.82,CZ],{dens:.4,fr:.7}),bW=WP.map(([x,z])=>SA.add(['cyl',.45,.34],[CX+x,.45,CZ+z*1.0],{q:QZ,dens:.5,fr:.8}));
 const carB=[bCh,bCab,...bW];carB.forEach(b=>b.setGravityScale(0,true));
 const rA=SA.add(['ball',2.0],[CX+.3,34,CZ],{dens:3,fr:.8,re:.2});rA.setGravityScale(0,true);
 const SVP=[-1.7,-4.4],GRP=[1.7,-4.4];
 const sD=SA.doll([SVP[0],.03,SVP[1]],[0,0,0]);sD.forEach(b=>b.setGravityScale(0,true));
 {const c=cos(PI/2),s_=sin(PI/2),th=PI/2;sD.forEach(b=>{const p=b.translation(),dx=p.x-SVP[0],dz=p.z-SVP[1];b.setTranslation({x:SVP[0]+dx*c+dz*s_,y:p.y,z:SVP[1]-dx*s_+dz*c},true);b.setRotation({x:0,y:sin(th/2),z:0,w:cos(th/2)},true)})}
 let tImpA=99;
 SA.run(L.a3.start,t=>{if(!SA.rel&&t>=tRel){SA.rel=1;rA.setGravityScale(1,true);rA.wakeUp();rA.setLinvel({x:0,y:-22,z:0},true);rA.setAngvel({x:2,y:1,z:-3},true)}
  if(SA.rel&&!SA.hit&&rA.translation().y<4.6){SA.hit=1;tImpA=t;carB.forEach(b=>{b.setGravityScale(1,true);b.wakeUp()})}
  if(SA.hit&&!SA.sv&&t>tImpA+.05){SA.sv=1;sD.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:-8,y:9,z:1.5},true);b.setAngvel({x:4,y:2,z:7},true)})}});
 // ---------- physics B: rocks rain on the gallery (wave 1 after "Rock wins", wave 2 after "best of three")
 const SB=new Sim(RAPIER,.8),RB=rng(31),tB0=L.b2.start;
 SB.w.createCollider(RAPIER.ColliderDesc.cuboid(9,1.6,.15).setTranslation(0,1.6,.75));// keeps rocks off the defence table
  SEG.forEach(g=>{g.b=SB.add(['box',...g.dim],g.home,{dens:.4,fr:.7});g.b.setGravityScale(0,true)});
 ROWS.forEach(r=>{const x=r.x,z=TZ(r.k),th=r.side<0?PI/2:-PI/2;r.d=SB.doll([x,TH(r.k)+.03,z],[0,0,0]);r.d.forEach(b=>b.collider(0).setCollisionGroups(0x0002FFFD));r.tGo=99;const c=cos(th),s_=sin(th);r.d.forEach(b=>{b.setGravityScale(0,true);const p=b.translation(),dx=p.x-x,dz=p.z-z;b.setTranslation({x:x+dx*c+dz*s_,y:p.y,z:z-dx*s_+dz*c},true);b.setRotation({x:0,y:sin(th/2),z:0,w:cos(th/2)},true)})});
 // rock plan: [target index (gallery doll), impact time, radius]
 const W1=[[7,.25],[2,.45],[12,.6],[4,.78],[9,.95],[0,1.1],[14,1.25],[5,1.45],[11,1.6],[1,1.8]].map(([i,dt])=>[i,word('b3',0)+dt,1.45+RB()*.45]);
 const W2=[[3,0],[8,.12],[13,.22],[6,.34],[10,.45],[15,.55],[2,.7],[11,.85]].map(([i,dt])=>[i,tW2+dt,2.2+RB()*.6]);
 const RK=[...W1,...W2].map(([i,ti,r],j)=>{const tr=ROWS[i],x=tr.x+(RB()-.5)*.8,z=TZ(tr.k)+(RB()-.5)*.6,y0=46+RB()*6,v0=24,Dd=y0-(TH(tr.k)+5.5);const tf=(-v0+Math.sqrt(v0*v0+4*14*Dd))/28;
  const b=SB.add(['ball',r],[x,y0,z],{dens:2.5,fr:.8,re:.18});b.setGravityScale(0,true);return{b,r,x,z,rel:ti-tf,m:rock(r,j)}});
 const goB=(b,v=[0,0,0])=>{b.setGravityScale(1,true);b.wakeUp();if(v)b.setLinvel({x:v[0],y:v[1],z:v[2]},true)};
 SB.run(TM.dur-tB0+.3,s=>{const t=tB0+s;for(const q of RK)if(!q.go&&t>=q.rel){q.go=1;goB(q.b,[0,-24,0]);q.b.setAngvel({x:RB()*4-2,y:RB()*2,z:RB()*4-2},true)}
  for(const q of RK){if(!q.go)continue;const p=q.b.translation();for(const r of ROWS)if(!r.go){const dz=Math.hypot(p.x-r.x,p.z-TZ(r.k));if(dz<q.r+1.3&&p.y<TH(r.k)+5.3+q.r){r.go=1;r.tGo=t;r.d.forEach(b=>goB(b,[(RB()-.5)*4,2,(RB()-.2)*4]))}}
   for(const g of SEG)if(!g.go){const h=g.home;if(Math.abs(p.x-h[0])<2.2+q.r*.7&&Math.abs(p.z-h[2])<1.2+q.r*.7&&p.y<g.dim[1]+q.r+.4){g.go=1;goB(g.b,[(RB()-.5)*3,1,(RB()-.3)*3])}}}
  for(const r of ROWS)if(!r.go&&SEG[r.seg].go&&t>r.sg){r.go=1;r.tGo=t;r.d.forEach(b=>goB(b,[0,1,0]))}for(const r of ROWS)if(!r.sg&&SEG[r.seg].go)r.sg=t+.05});
 // ---------- scripted rocks: Linda's bin, the bench (and the duck), the shops
 const fallY=(t,t0,y0,y1,v0=22)=>{const a=t-t0;return Math.max(y1,y0-v0*a-14*a*a)};
 const binRock=rock(1.6,3),tBin=word('b3',0)+1.0;
 const benchRock=rock(2.7,4),tBench=tW2+.08;
 const street=W.bigTown();const SHOPS=street.items.filter(c=>c.children.length>2&&Math.abs(c.position.z-(-2))<17);
 const shopRocks=SHOPS.map((s,i)=>({s,m:rock(4.6,i+5),t0:tW2+.15+i*.13}));
 // ---------- helpers
 const clear=()=>{gavel.visible=true;for(const o of P)o.visible=false;resetHands();for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0);c.g.scale.setScalar(1);c.g.rotation.set(0,0,0)}
  BF.g.visible=true;BF.g.scale.setScalar(.42);BF.reset();for(const x of[kMark,badge])x.visible=false;street.visible=true;street.scroll(0);for(const s of SHOPS)s.scale.y=1;st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(470,Math.min(st.W-470,X)),max:900})};
 const ov=[];
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 const down=c=>{aim(c.aL,-.05,-1,0);aim(c.aR,.05,-1,0)};
 const shake=(c,t,k=1)=>{c.body.position.x=.05*k*sin(t*80);c.body.rotation.z=.02*k*sin(t*67)};
 const ids=TM.lines.map(l=>l.id);
 // what the gallery throws in h2 / h3
 const KIND=['rock','paper','scissors'];const thr=(r,w)=>KIND[(r.i*7+w*3+(r.i>>1))%3];
 const hussOpen=(t,id)=>beat(id,t)*.9+(L[id]&&t>=L[id].start-.02&&t<=L[id].end+.05?.25:0);
 // the gallery: o.mode: 'angry' | 'paper' | 'argue' | 'throw'
 const gallery=(t,o={})=>{const mode=o.mode||'angry';
  ROWS.forEach(r=>{const c=r.c;if(t>=r.tGo){c.rag(r.d.map(b=>play(b,t-tB0)));c.f({open:1,wide:1,brow:-1,mood:'grit'});return}
   let ry=PI;if(mode=='argue'||mode=='throw')ry=r.side<0?PI/2+.25:-PI/2-.25;c.place(r.x,TH(r.k),TZ(r.k),ry);c.idle(t+r.i*.7,.6);down(c);
   const ph=t*4+r.i;
   if(mode=='angry'){c.f({mood:'grit',brow:-1,wide:.5,look:[0,0]});if(r.i%3==1){aim(c.aR,.1,.9+.1*sin(ph*2),.3)}}
   if(mode=='paper'){const u=ss(cl((t-o.t0-r.i*.025)/.25));aim(c.aR,lerp(.05,.15,u),lerp(-1,1,u),lerp(0,.3,u));if(u>.4)setHand(c,c.aR,'paper');c.f({mood:'smile',brow:-.6,wide:.6})}
   if(mode=='argue'){c.f({open:.4+.5*Math.abs(sin(ph*2.3)),mood:'grit',brow:-1,wide:.6});aim(c.aR,.2*r.side*-1,.3+.4*sin(ph*3),1);shake(c,t+r.i,.4)}
   if(mode=='throw'){rps(c,t,o.tt,thr(r,o.w||0),{per:.21});c.f({open:hussOpen(t,o.h),mood:'grit',brow:-1,wide:.7})}});
  if(t<tB0+.1)PICK.forEach(([s,x,z,ry])=>{s.visible=true;s.position.set(x,3.6,z);s.rotation.set(0,PI+ry,0)});else PICK.forEach(([s,x,z,ry],i)=>{const a=cl((t-tB0-.9-i*.4)/.4);s.visible=a<1;s.position.set(x,3.6-a*3,z);s.rotation.set(-a*1.5,PI+ry,0)})};
 // the court
 const world=(t)=>{street.visible=true;
  bench.visible=step.visible=banner.visible=true;const bk=t>=tBench+.9?1:0;const bu=ss(cl((t-tBench-.72)/.12));bench.scale.y=lerp(1,.28,bu);bench.position.y=0;
  sayS.visible=true;sayS.position.set(-6.4,3.4,BZ+1.6);sayS.rotation.y=.45;appS.visible=true;appS.position.set(6.4,3.6,BZ+1.4);appS.rotation.y=-.45;caseS.visible=true;caseS.position.set(-9.6,3.4,-6.5);caseS.rotation.y=.6;
  if(t>tBench+.7){banner.rotation.x=-ss(cl((t-tBench-.7)/.5))*1.2;banner.position.y=lerp(11.6,6,ss(cl((t-tBench-.7)/.5)))}else{banner.rotation.x=0;banner.position.y=11.6}
  table.visible=true;if(t<tBench+.84)dAt(t,{mood:'flat',brow:.7,wide:.2,look:[0,-.2]});else dFlat(t,{blink:1,mood:'grit'});
  SEG.forEach(g=>{g.visible=true;if(t>=tB0&&g.b){const r=play(g.b,t-tB0);g.position.set(r[0],r[1],r[2]);g.quaternion.set(r[3],r[4],r[5],r[6])}else{g.position.set(...g.home);g.rotation.set(0,0,0)}});
  // Steve's car
  for(const[m,b]of[[chas,bCh],[cab,bCab],...wheels.map((w,i)=>[w,bW[i]])]){const r=play(b,Math.min(t,L.a3.start-.05));m.visible=true;m.position.set(r[0],r[1],r[2]);m.quaternion.set(r[3],r[4],r[5],r[6])}
  if(t>=tRel){const r=play(rA,Math.min(t,L.a3.start-.05));const m=RAk;m.visible=true;m.position.set(r[0],r[1],r[2]);m.quaternion.set(r[3],r[4],r[5],r[6])}
  carS.visible=t<tImpA;carS.position.set(CX,3.1,CZ+1.3);
  // rocks
  for(const q of RK)if(t>=tB0&&t>=q.rel-.05){const r=play(q.b,t-tB0);q.m.visible=r[1]<70;q.m.position.set(r[0],r[1],r[2]);q.m.quaternion.set(r[3],r[4],r[5],r[6])}
  // Linda's bin and the rock that hits it
  bin.visible=true;const bh=t>tBin?.78:1;bin.position.set(BINP[0],0,BINP[1]);bin.scale.y=bh;lid.visible=t<tBin;lid.position.set(BINP[0],2.36,BINP[1]);
  if(t>=tBin-1.2){const a=t-tBin;binRock.visible=true;if(a<0)binRock.position.set(BINP[0],fallY(t,tBin-1.2,2.3*1+1.6+46,2.3+1.6),BINP[1]);else{const u=ss(cl(a/.6));binRock.position.set(BINP[0]+2.4*u,1.6+2.3*(1-u)+1.2*sin(PI*u),BINP[1]-1.2*u);binRock.rotation.z=-u*2.5}}
  // the bench rock
  if(t>=tBench-.4){benchRock.visible=true;benchRock.position.set(0,lerp(fallY(t,tBench-.4,58,5.7,30),3.54,bu),BZ-1.0);benchRock.rotation.set(.3,.5,.2)}
  // shops
  for(const q of shopRocks){const a=t-q.t0;if(a>-1.6){const s=q.s;const wp=V();s.updateMatrixWorld(true);const sh=s.children[0];sh.getWorldPosition(wp);const top=lerp(9,9*.25,ss(cl((a)/.12)))+4.6;q.m.visible=true;q.m.position.set(wp.x,a<0?top+(-a)*60:top,wp.z);q.m.rotation.set(.4*q.t0,q.t0,.2);if(a>0)s.scale.y=lerp(1,.25,ss(cl(a/.12)))}}};
 const RAk=rock(2.0,9),KR=rock(2.8,11);
 // Kevin and Grandma at the defence table, facing the judge (-z)
 const KP=[1.35,-.45],GP=[-1.35,-.45];
 const kAt=(t,f,o={})=>{K.place(KP[0],0,KP[1],PI+(o.ry??0));K.idle(t);K.f(f);kMark.visible=badge.visible=true;down(K);
  if(o.duck){const a=ss(cl((t-tDive)/.25));K.body.position.y=-2.05*a;K.body.position.z=-.6*a;K.lL.rotation.x=K.lR.rotation.x=PI/2*a;armsUp(K,.75*a);K.f({open:.6,wide:1,brow:-1,mood:'grit'})}};
 const gmAt=(t,f,o={})=>{GM.place(GP[0],0,GP[1],PI+(o.ry??0));GM.idle(t);GM.f(f);down(GM);
  const fl=ss(cl((t-word('a6',1)+.05)/.3));gSign.visible=true;gSign.position.set(GP[0]-1.0,3.45,TBZ-.2);gSign.rotation.y=PI*fl};
 const dAt=(t,f,o={})=>{D.place(0,1.4,BZ-1.25,0);D.idle(t);D.f(f);aim(D.aL,-.1,-1,.15);const sl=o.slam??-1;if(sl>=0){const k=sl<.12?ss(sl/.12):1-ss(cl((sl-.25)/.3));aim(D.aR,.15,lerp(.9,-.2,k),lerp(.2,1,k))}else aim(D.aR,.2,-.6,.8)};
 const slamAt=(t,tw)=>t>=tw-.12?t-tw+.12:-1;
 // squashed duck under the bench rock
 const dFlat=(t,f,o={})=>{D.place(0,0,BZ+1.4,0);D.g.scale.set(1.3,.42,1.3);gavel.visible=false;D.f(f);aim(D.aL,-.6,-.2,.7);aim(D.aR,.6,-.2,.7);if(o.wing){const u=ss(cl((t-o.wing)/.2));aim(D.aL,lerp(-.6,-.35,u),lerp(-.2,1.3,u),lerp(.7,.6,u));if(u>.3)setHand(D,D.aL,'paper')}};
 const liAt=(t,f,o={})=>{LI.place(BINP[0],t>tBin?-1.45:-.95,BINP[1],PI);LI.idle(t);LI.f(f);down(LI);if(o.arm)aim(LI.aR,.25,1,.2)};
 // litigants (frame 1)
 const litig=(t,o={})=>{if(t<L.a3.start&&!o.noGR){GR.place(GRP[0],0,GRP[1],-PI/2);GR.idle(t);down(GR);rps(GR,t,tThrow,'rock',{per:.4});GR.f(t<tThrow?{mood:'grit',brow:-1,wide:.4}:{mood:'smile',brow:.6,wide:.6,look:[-.5,0]});
   if(!SA.sv||t<tImpA+.05){SV.place(SVP[0],0,SVP[1],PI/2);SV.idle(t);down(SV);rps(SV,t,tThrow,'scissors',{per:.4});SV.f(t<tThrow?{mood:'grit',brow:-1,wide:.4}:{open:.7,wide:1,brow:-1,look:[0,.6]})}}
  if(t>=tImpA+.05){SV.rag(sD.map(b=>play(b,Math.min(t,L.a3.start-.05))));SV.f({open:.6,wide:1,brow:-1})}};
 const WIDE=(t,sh=0)=>st.look([-.3,8.0,6.0],[-.5,5.3,-6.0],46,0,sh,t);
 const JP=(t,tx,ty,tz,d=5.2,sh=0,dx=-.3,dy=.6)=>st.look([tx+dx,ty+dy,tz-d],[tx,ty,tz],38,0,sh,t);
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 // ---------- shots
 const shot={
 a1(t,u){world(t);litig(t);WIDE(t);
  ov.push(()=>{if(t<tThrow){const n=Math.floor((t-(tThrow-1.2))/.4);if(n>=0&&n<3)big(['ROCK...','PAPER...','SCISSORS...'][n],'#ffffff',back(((t-(tThrow-1.2))%.4)/.1),700,-.06,120)}st.text("CASE: WHO ATE STEVE'S YOGURT",1230,50,'#ffd92e');lab('THE JUDGE',[0,7.9,BZ-1.2],34,'#ffe14d')})},
 h1(t,u){world(t);litig(t);dAt(t,{mood:'flat',brow:.9,wide:.2,look:[0,-.3]},{slam:slamAt(t,tThrow+.3)});const a=t-tImpA;WIDE(t,a>0&&a<.4?.12*(1-a/.4):0);
  ov.push(()=>{st.text('SCISSORS',1000,54,'#ff5a4d',{x:230,rot:-.08});st.text('ROCK',1000,60,'#7ef0b0',{x:880,rot:.08});if(t>tThrow+.25)big('ROCK WINS','#ffd92e',back((t-tThrow-.25)/.12),620,-.08,130)})},
 a2(t,u){world(t);litig(t,{noGR:1});gallery(t);const k=ss(cl((t-word('a2',3))/1.2));kAt(t,{open:m('a2',t),mood:'grit',brow:-.4,wide:.6,look:[0,0]},{ry:-.35*k});K.talk(t,m('a2',t)*.3);K.head.rotation.y=-.6*k;gmAt(t,{mood:'smile',brow:.6,look:[.5,0]});
  st.look([lerp(1.75,3.0,k),lerp(5.0,8.0,k),lerp(-4.6,-10.4,k)],[lerp(1.35,.6,k),lerp(4.4,4.6,k),lerp(-.45,4.2,k)],lerp(38,44,k),0,0,t);
  ov.push(()=>{if(k>.6)lab('THE WHOLE TOWN',[0,8.9,TZ(2)],44,'#ff5a4d')})},
 a3(t,u){world(t);gallery(t);kAt(t,{mood:'flat',wide:.5,brow:-.4});gmAt(t,{mood:'smile'});dAt(t,{open:m('a3',t),mood:'flat',brow:.8,wide:.3,look:[0,-.1]},{slam:slamAt(t,word('a3',4))});D.talk(t,m('a3',t)*.15);
  st.look([1.3,5.9,BZ+6.2],[0,5.3,BZ-1.25],38,0,t>word('a3',4)&&t<word('a3',4)+.25?.06:0,t);
  ov.push(()=>{const tw=word('a3',4);if(t>tw-.02&&t<tw+.4)big('BANG','#ffd92e',back((t-tw+.02)/.1),760,-.1,130)})},
 a4(t,u){world(t);gallery(t);kAt(t,{mood:'smile',brow:.3,wide:.5,look:[-.6,0]});K.head.rotation.y=.35;gmAt(t,{open:m('a4',t),mood:'smile',brow:.8,wide:.3,look:[0,0]});GM.talk(t,m('a4',t)*.2);aim(GM.aR,.1,1,.3);
  st.look([-.1,5.0,-6.2],[-.6,4.4,-.45],38,0,0,t);
  ov.push(()=>{const tw=word('a4',5);if(t>tw-.05&&t<tw+.7)big('ROCK','#ff5a4d',back((t-tw+.05)/.12),1130,-.1,170)})},
 a5(t,u){world(t);gallery(t);kAt(t,{open:m('a5',t),mood:'grit',brow:-1,wide:1,look:[-.7,0]},{ry:.5});K.talk(t,m('a5',t)*.4);K.head.rotation.y=.3;gmAt(t,{mood:'smile',brow:.8,look:[.6,0]},{ry:-.3});
  JP(t,.9,4.4,-.45,6.2,0,.5,.5);const tw=word('a5',4);ov.push(()=>{if(t>tw-.05)big('LAWYER','#ffd92e',back((t-tw+.05)/.12),1130,-.1,170)})},
 a6(t,u){world(t);gallery(t);kAt(t,{mood:'flat',wide:1,brow:-1,look:[-.6,0]},{ry:.5});K.head.rotation.y=.3;gmAt(t,{open:m('a6',t),mood:'smile',brow:.9,look:[0,0]},{ry:-.15});GM.talk(t,m('a6',t)*.2);
  st.look([-2.5,5.7,-7.4],[-1.1,4.6,-.45],38,0,0,t);ov.push(()=>{if(t>word('a6',7))lab('(SHE DID)',[GP[0],7.0,GP[1]],34,'#ffffff')})},
 a7(t,u){world(t);const tp=word('a7',2);gallery(t,t>tp?{mode:'paper',t0:tp}:{});kAt(t,{mood:'flat',wide:.8,brow:-.6});gmAt(t,{mood:'smile'});liAt(t,{open:m('a7',t),mood:'grit',brow:-1,wide:.8,look:[0,0]},{arm:t>tp});LI.talk(t,m('a7',t)*.15);
  const k=ss(cl((t-tp)/.5));st.look([lerp(7.6,4.6,k),lerp(4.6,7.6,k),lerp(-3.6,-9.5,k)],[lerp(8.5,3.0,k),lerp(3.6,4.6,k),lerp(.9,3.8,k)],lerp(38,44,k),0,0,t);
  ov.push(()=>{if(k>.5)lab('PAPER x 2,417',[0,10.4,TZ(2)],46,'#ffffff')})},
 a8(t,u){world(t);gallery(t,{mode:'paper',t0:-9});kAt(t,{open:m('a8',t),mood:'grit',brow:-.2,wide:.9,look:[0,0]});K.talk(t,m('a8',t)*.4);aim(K.aR,.2,1,-.15);setHand(K,K.aR,'rock');gmAt(t,{mood:'smile'});
  JP(t,1.35,4.45,-.45,5.6,0,-.2,.5);ov.push(()=>{lab('(STALLING)',[KP[0],6.9,KP[1]],36,'#ffffff')})},
 a9(t,u){world(t);gallery(t,{mode:'argue'});kAt(t,{mood:'smile',brow:.4,wide:.5});gmAt(t,{mood:'smile'});liAt(t,{open:m('a9',t),mood:'grit',brow:-1,wide:.8,look:[-.6,0]},{arm:1});LI.talk(t,m('a9',t)*.15);
  st.look([4.2,8.0,-9.6],[2.0,4.4,3.0],44,0,0,t);ov.push(()=>{st.text('ON!',560,90,'#7ef0b0',{x:260,rot:-.1});st.text('AFTER!',600,90,'#ff8f7a',{x:800,rot:.1})})},
 b1(t,u){world(t);gallery(t,{mode:'argue'});kAt(t,{mood:'smile',brow:.4,wide:.5,look:[-.5,0]},{ry:.3});gmAt(t,{open:m('b1',t),mood:'smile',brow:.9,look:[.3,0]},{ry:.35});GM.talk(t,m('b1',t)*.2);aim(GM.aR,.1,.8,.4);
  st.look([-2.2,5.0,-6.0],[-1.0,4.4,-.45],38,0,0,t)},
 b2(t,u){world(t);gallery(t,{mode:'argue'});kAt(t,{mood:'flat',wide:.5});gmAt(t,{mood:'smile'});dAt(t,{open:m('b2',t),mood:'flat',brow:.8,wide:.3,look:[0,-.1]},{slam:slamAt(t,word('b2',3))});D.talk(t,m('b2',t)*.15);
  st.look([-1.3,5.9,BZ+6.4],[0,5.3,BZ-1.25],38,0,t>word('b2',3)&&t<word('b2',3)+.25?.06:0,t);
  ov.push(()=>{const tw=word('b2',3);if(t>tw-.02&&t<tw+.4)big('BANG','#ffd92e',back((t-tw+.02)/.1),760,-.1,130)})},
 h2(t,u){world(t);gallery(t,{mode:'throw',tt:L.h2.hits[2],h:'h2'});kAt(t,{mood:'flat',wide:1,brow:-.6});gmAt(t,{mood:'smile'});
  st.look([0,8.6,-12.5],[0,4.6,4.2],46,0,.03*beat('h2',t),t)},
 b3(t,u){world(t);gallery(t,{mode:'throw',tt:L.h2.hits[2],h:'h2'});kAt(t,{mood:'flat',wide:1,brow:-1},{duck:1});gmAt(t,{mood:'smile',brow:.6,look:[.2,.3]});liAt(t,{mood:'grit',wide:1,brow:-1,look:[0,.6]});
  const a=t-word('b3',0);const sh=a>.25?.06:0;st.look([0,8.8,lerp(-12.5,-13.5,ss(cl(a/1.5)))],[0,lerp(5.2,8.0,ss(cl(a/1.5))),4.4],50,0,sh,t);
  ov.push(()=>{if(t<word('b3',0)+.9)lab('(ROCK WINS = A ROCK)',[0,13.6,4.4],40,'#ffd92e')})},
 b4(t,u){world(t);gallery(t);liAt(t,{open:m('b4',t),mood:'grit',brow:-1,wide:.9,look:[0,0]},{arm:1});LI.talk(t,m('b4',t)*.15);kAt(t,{mood:'flat',wide:1,brow:-1},{duck:1});gmAt(t,{mood:'smile'});
  st.look([6.6,5.0,-6.4],[8.8,2.9,BINP[1]],38,0,0,t);ov.push(()=>{const tw=word('b4',2);if(t>tw-.05)big('3','#ffd92e',back((t-tw+.05)/.1),560,0,230)})},
 h3(t,u){world(t);gallery(t);liAt(t,{mood:'grit',brow:-1,wide:.9},{arm:1});kAt(t,{mood:'flat',wide:1,brow:-1},{duck:1});gmAt(t,{mood:'smile'});const a=t-tW2;
  if(t<tW2-.1)dAt(t,{mood:'flat',brow:.6});else if(t<tBench+.84){dAt(t,{open:1,wide:1,brow:-1,mood:'grit',look:[0,1]})}else dFlat(t,{blink:1,mood:'grit'});
  const k=ss(cl((t-L.h3.start)/.5));st.look([lerp(0,4,k),lerp(8.6,36,k),lerp(-12.5,30,k)],[0,lerp(4.6,0,k),lerp(4.2,-4,k)],lerp(46,52,k),0,a>.2&&a<1.4?.25:0,t);
  ov.push(()=>{if(a>.1&&a<1.3)big('BEST OF THREE','#ffffff',back((a-.1)/.12),900,-.08,130)})},
 c1(t,u){world(t);gallery(t);dFlat(t,{blink:1,mood:'grit'});liAt(t,{mood:'flat',wide:.4,brow:-.4},{arm:1});gmAt(t,{mood:'smile',brow:.8});
  const pu=ss(cl((t-L.c1.start+.1)/.35));kAt(t,{open:m('c1',t),mood:'smile',brow:1,wide:1,look:[0,.1]});K.body.position.y=lerp(-2.05,0,pu);K.talk(t,m('c1',t)*.4);if(t>word('c1',10)-.1)armsUp(K,.85+.15*sin(t*14));
  JP(t,1.35,4.4,-.45,6.0,0,.2,.6);ov.push(()=>{if(t>word('c1',11)-.05)big('I WON!','#7ef0b0',back((t-word('c1',11)+.05)/.12),1130,-.1,170);else lab('(NO TOWN)',[0,9.4,TZ(2)],40,'#ffffff')})},
 c2(t,u){world(t);for(const q of[chas,cab,...wheels,RAk])q.visible=false;gallery(t);dFlat(t,{open:m('c2',t),mood:'flat',brow:.9,wide:.2,look:[.3,0]});kAt(t,{mood:'smile',brow:.6,wide:.6},{});
  st.look([3.6,2.8,-2.3],[0,1.4,BZ+2.2],38,0,0,t);ov.push(()=>{lab('(UNDER A ROCK)',[0,4.2,BZ+1.4],34,'#ffffff')})},
 c3(t,u){world(t);gallery(t);kAt(t,{open:m('c3',t),mood:'grit',brow:-1,wide:1,look:[0,-.2]});K.talk(t,m('c3',t)*.4);gmAt(t,{mood:'smile'});JP(t,1.35,4.4,-.45,5.0,0,-.3,.4)},
 c4(t,u){world(t);for(const q of[chas,cab,...wheels,RAk])q.visible=false;gallery(t);dFlat(t,{open:m('c4',t),mood:'flat',brow:.9,wide:.2,look:[.3,0]},{wing:word('c4',2)});kAt(t,{mood:'flat',wide:.6});
  st.look([3.6,2.8,-2.3],[0,1.6,BZ+2.2],38,0,0,t);ov.push(()=>{if(t>word('c4',2)+.15)st.text('PAPER',560,110,'#ffd92e',{x:360,rot:-.08});st.text('(HE IS A DUCK)',670,52,'#ffffff',{x:360,rot:-.08})})},
 c5(t,u){world(t);gallery(t);gmAt(t,{mood:'smile'});const a=t-L.c5.start;kAt(t,{open:m('c5',t)*.5,mood:'flat',brow:-.2,wide:.6,look:[.4,-.6]});aim(K.aR,-.2,.35,.9);setHand(K,K.aR,'rock');K.head.rotation.x=.25;
  const tf=TM.dur-.1,kr=fallY(t,tf-.6,23.6,5.4,22);KR.visible=true;KR.position.set(KP[0],kr,KP[1]-.4);
  JP(t,1.2,4.6,-.45,7.2,t>tf?.3:0,-.3,.6);ov.push(()=>{st.text('ROCK',700,70,'#ff5a4d',{x:760,rot:.08});if(t>tf)st.flash(.5)})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const nRocks=t=>{if(t<word('b3',0)+.2)return 0;return Math.round(2417*ss(cl((t-word('b3',0)-.2)/1.5)))};
 const left=t=>{if(t<tThrow+.25)return['CASE','YOGURT',Y];if(t<L.a2.start)return['WINNER','ROCK',G_];if(t<word('a7',2))return['KEVIN OWES','1 TOWN',R_];
  if(t<L.a8.start){const n=Math.round(2417*ss(cl((t-word('a7',2))/.6)));return['PAPER',n.toLocaleString('en-US'),R_]}if(t<word('a8',4))return['PAPER','2,417',R_];if(t<word('b2',3))return['ARGUMENTS','2',Y];if(t<L.b3.start)return['ARGUMENTS','1,209',R_];
  if(t<L.b4.start)return['ROCKS',nRocks(t).toLocaleString('en-US'),R_];if(t<tW2)return['BEST OF','3',Y];if(t<L.c1.start)return['ROCKS','9,999+',R_];if(t<L.c2.start)return['TOWN','0',G_];if(t<word('c4',2))return['ARGUMENTS','1',Y];return['DUCK','PAPER',R_]};
 const right=t=>{if(t<tThrow)return['STEVE','???',Y];if(t<tImpA)return['STEVE','LOST',R_];if(t<L.a2.start)return["STEVE'S CAR",'FLAT',R_];if(t<L.a4.start)return['LAWYER','GRANDMA',G_];if(t<word('a6',1))return['LAWYER','TRAITOR',R_];if(t<L.a7.start)return['LAWYER','SUING TOO',R_];
  if(t<L.a8.start)return['KEVIN','ROCK',R_];if(t<L.h2.start)return['KEVIN','STALLING',Y];if(t<L.c1.start)return['KEVIN','HIDING',Y];if(t<L.c2.start)return['KEVIN OWES','0 TOWNS',G_];if(t<L.c4.start)return['KEVIN','GUILTY',R_];return['KEVIN','ROCK',R_]};
 const chg=[tThrow+.25,tImpA,L.a2.start,L.a4.start,word('a6',1),word('a7',2),L.a7.start,L.a8.start,word('a8',4),word('b2',3),L.h2.start,L.b3.start,L.b4.start,tW2,L.c1.start,L.c2.start,word('c4',2)];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={a1:1500,h1:1500,h2:1500,h3:1500,b3:1500,a9:1500}[id]||1420;st.captions(TM,t)}}
