import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put,studs}=W;
// town15: In this town, nobody takes the last slice. That one's been there since 1987.
// Kevin (lives in a hole since town14) is starving. Grandma: "you have it, sweetie" (shame: you can't TAKE it). He cuts it in half: two last slices.
// Half of that, and that: 4,096 last slices. The Fridge (still stuck in his hole): order a NEW pizza, then it's not the last slice.
// The duck delivers instantly. The whole town lunges at the 4,096 crumbs and the new pizza, over Kevin. One slice left: on Kevin's chest, under the dome. Loop.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const TY=2.5,SX=3.3,PL=[0,TY+.13,13.2],KZ=15.4,KH=16.8,DP=[3.4,15.9],FP=[-6.6,15.6],PX=-10,PZ=34;
 const tSlap=3.45,tRise=L.a2.start-.1,tLift=word('a4',1),tBox=L.h3.start,tLid=L.c5.end+.12;
 const CH=[word('b1',4),word('b3',3),word('b3',5),word('b3',7)];for(let i=0;i<8;i++)CH.push(L.b3.start+1.1+i*.08);// 12 chops: 2^12 = 4,096
 const nCut=t=>CH.filter(c=>t>=c).length;
 const BXP=[0,.17,KZ+7.0];
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=(i)=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 // seats: left side faces +x, right side faces -x. z from the head (near Kevin) to the far end.
 const SZS=[11,7,3,-1,-5,-9,-13];
 const LEFT=[null,3,1,6,11,7,5],RIGHT=[9,2,4,8,10,0,13];
 const SEATS=[];SZS.forEach((z,i)=>{SEATS.push({x:-SX,z,ry:PI/2,c:i==0?GM:mk(LEFT[i]),side:-1});SEATS.push({x:SX,z,ry:-PI/2,c:mk(RIGHT[i]),side:1})});
 const STEVE=SEATS[1].c,LI=SEATS[3].c;
 const C=[K,D,F,BF,...SEATS.map(s=>s.c).filter(c=>c!==GM),GM];
 // the Fridge: door blown off in town13, dark inside, soot, Baby Fridge inside; stuck in a hole since town14
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});
 const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);inside.receiveShadow=false;F.body.add(inside);
 {const R=rng(9);for(let i=0;i<9;i++){const b=ball(.14+R()*.13,0x1a1a20,{roughness:1},10);b.scale.z=.25;b.position.set((R()-.5)*2.3,1.0+R()*2.4,.9);F.body.add(b)}}
 F.body.add(BF.g);BF.g.position.set(0,1.22,.5);BF.g.scale.setScalar(.42);
 // ---------- props
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 const knife=G(at(box(.16,.5,.16,0x24262e,.05),0,0,0),at(box(.06,.22,1.5,0xdfe3ea,.03,{metalness:.5,roughness:.2}),0,.05,.85));knife.position.set(0,-1.75,.15);K.aR.add(knife);
 // the table: one long table down the middle of the street
 const WOOD=0x9a6a3c;const table=add(G(at(box(4.4,.25,28.6,WOOD,.05),0,TY,0)));for(const x of[-1.9,1.9])for(const z of[-13.8,0,13.8])table.add(at(box(.3,TY-.1,.3,0x7a4a2c,.03),x,(TY-.1)/2,z));
 table.add(at(box(4.5,.05,28.7,0xf4f4f6,.01),0,TY+.13,0));// tablecloth
 {const R=rng(17);for(const s of SEATS){const pz=s.z,px=s.side*1.35;table.add(at(cyl(.62,.55,.08,0xffffff,18),px,TY+.19,pz));table.add(at(cyl(.2,.17,.5,[0x86d9f7,0xff8fb3,0xffd92e][Math.floor(R()*3)],12,{transparent:true,opacity:.8}),px,TY+.4,pz+1.1))}}
 const chairM=()=>G(at(box(1.8,.3,1.8,0x2f6fd0,.08),0,1.25,0),at(box(1.8,2,.3,0x2f6fd0,.08),0,2.3,.85),...[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]].map(([x,z])=>at(box(.18,1.1,.18,0x24262e,.02),x,.55,z)));
 const chairs=SEATS.map(()=>add(chairM()));
 // the 1987 slice: a wedge with mould, under a glass dome, with a plaque
 const tri=(a,b,c)=>{const s=new T.Shape();s.moveTo(...a);s.lineTo(...b);s.lineTo(...c);s.closePath();return new T.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2})};
 const CHEESE=W.mat(0xd8cf6a,{roughness:.8}),OLD=W.mat(0xa8a35a,{roughness:.9}),FRESH=W.mat(0xffc93c,{roughness:.6});
 const wedge=(geo,mt,top=true,fresh=false)=>{const g=G();const m=new T.Mesh(geo,mt);m.rotation.x=-PI/2;m.castShadow=true;g.add(m);return g};
 const SL={tip:[0,1.15],l:[-.85,-1.0],r:[.85,-1.0],mid:[0,-1.0]};// shape coords: x right, y = -z (towards Kevin is +z)
 const slice=G();{slice.add(wedge(tri(SL.tip,SL.l,SL.r),CHEESE));slice.add(at(box(1.9,.3,.34,0xb07a3a,.12),0,.17,1.05));const R=rng(4);
  for(let i=0;i<6;i++){const p=at(cyl(.16,.16,.05,0x7a1c1c,12),(R()-.5)*.8,.29,(R()-.2)*1.1);slice.add(p)}for(let i=0;i<7;i++){const p=at(cyl(.07+R()*.1,.07,.04,0x5aa04a,10),(R()-.5)*.9,.3,(R()-.3)*1.3);slice.add(p)}}
 const halves=[tri(SL.tip,SL.l,SL.mid),tri(SL.tip,SL.mid,SL.r)].map(g=>{const h=G(wedge(g,CHEESE));h.add(at(box(.9,.3,.34,0xb07a3a,.12),0,.17,1.05));return h});
 halves[0].children[1].position.x=-.44;halves[1].children[1].position.x=.44;
 const plate=add(G(at(cyl(1.55,1.35,.12,0xffffff,28),0,0,0),slice,...halves));
 const NC=4096,crumb=new T.InstancedMesh(new T.BoxGeometry(1,1,1),W.mat(0xd8cf6a,{roughness:.8}),NC);crumb.castShadow=true;crumb.frustumCulled=false;plate.add(crumb);
 const CR=[];{const R=rng(77);for(let i=0;i<NC;i++){let x,y;do{x=(R()-.5)*1.7;y=R()*2.15-1.0}while(Math.abs(x)>.85*(1.15-y)/2.15);CR.push([x,-y,R(),R(),R()])}}
 const cM=new T.Matrix4(),cQ=new T.Quaternion(),cE=new T.Euler(),CC=[new T.Color(0xd8cf6a),new T.Color(0x7a1c1c),new T.Color(0xb07a3a),new T.Color(0x5aa04a)];
 for(let i=0;i<NC;i++)crumb.setColorAt(i,CC[i%9==0?1:i%5==0?2:i%11==0?3:0]);
 const setCrumbs=(N,spread,eaten=0)=>{const s=Math.max(.06,Math.sqrt(1.75/N)*.82),h=Math.max(.06,.26*Math.pow(N,-.12));for(let i=0;i<NC;i++){const[x,z,a,b,c]=CR[i];if(i>=N||c<eaten){cM.makeScale(0,0,0);crumb.setMatrixAt(i,cM);continue}
   const k=1+spread*(.4+.6*a);cE.set(0,a*6,0);cQ.setFromEuler(cE);cM.compose(V(x*k,.12+h/2+spread*.03*b,z*k),cQ,V(s,h,s));crumb.setMatrixAt(i,cM)}crumb.instanceMatrix.needsUpdate=true};
 const dmat=new T.MeshStandardMaterial({color:0xdff4ff,transparent:true,opacity:.22,roughness:.05,metalness:.1,depthWrite:false,side:2});
 const dome=add(G(new T.Mesh(new T.SphereGeometry(1.5,28,14,0,2*PI,0,PI/2),dmat),at(ball(.2,0xc9d6e0,{metalness:.4}),0,1.55,0)));
 const plaque=add(sign('LAST SLICE\n(SINCE 1987)',1.6,.62,{bg:'#f2d48a',fg:'#4a2c18',border:'#4a2c18',size:100}));
 const fly=add(G(at(ball(.12,0x15151c),0,0,0),at(box(.22,.02,.12,0xffffff,0,{transparent:true,opacity:.7}),-.15,.06,0,0,0,.4),at(box(.22,.02,.12,0xffffff,0,{transparent:true,opacity:.7}),.15,.06,0,0,0,-.4)));
 // the new pizza and its box
 const pbox=add(G(at(box(2.6,.3,2.6,0xd9b27a,.04),0,0,0)));const lid=G(at(box(2.6,.08,2.6,0xe2bf88,.03),0,0,1.3));lid.position.set(0,.17,-1.3);pbox.add(lid);
 const lidS=sign('PIZZA\n(NOT 1987)',2.1,1.2,{bg:'#e2bf88',fg:'#b3122a',border:'#b3122a',size:110});lidS.rotation.x=-PI/2;lidS.position.set(0,.06,1.3);lid.add(lidS);
 const pz=G(at(cyl(1.15,1.15,.12,0xe0a254,28),0,.2,0),at(cyl(1.02,1.02,.06,0xffc93c,28),0,.27,0));{const R=rng(8);for(let i=0;i<9;i++)pz.add(at(cyl(.15,.15,.04,0xb3122a,12),(R()-.5)*1.4,.31,(R()-.5)*1.4))}pbox.add(pz);
 const one=G(wedge(tri([0,.95],[-.5,-.6],[.5,-.6]),FRESH),at(box(1.1,.26,.3,0xe0a254,.1),0,.15,.62),at(cyl(.13,.13,.04,0xb3122a,12),.05,.3,0),at(cyl(.13,.13,.04,0xb3122a,12),-.12,.3,-.4));one.position.set(0,.18,0);pbox.add(one);
 // trapdoors (town14): Kevin's hole at the head of the table, the Fridge's hole
 const PITM=new T.MeshBasicMaterial({color:0x020203}),TDM=W.mat(0x7a7f8c,{roughness:.8}),TDE=W.mat(0x4a4f5c,{roughness:.8});
 const trap=(w=2.6)=>{const g=G();const pit=at(box(w,.02,w,PITM,0),0,.04,0);pit.receiveShadow=false;g.add(pit);g.fl=[-1,1].map(s=>{const p=G();p.position.set(s*w/2,.07,0);const f=at(box(w/2-.02,.06,w-.04,TDM,.01),-s*w/4,0,0);const e=at(box(.08,.07,w-.2,TDE,0),-s*(w/2-.12),.01,0);p.add(f,e);g.add(p);return{p,s}});
  g.open=k=>{for(const{p,s}of g.fl)p.rotation.z=s*1.75*k;return g};g.open(0);return add(g)};
 const kT=trap(3.0),fT=trap(3.2);
 // the pile (since town12), still burning
 const FM=[0xff3b1f,0xff7a1a,0xffc21a].map(c=>W.mat(c,{emissive:c,emissiveIntensity:1.1,roughness:1}));
 const fire=(pts,sz=1)=>{const g=G();g.f=pts.map(([x,y,z],i)=>{const c=new T.Mesh(new T.ConeGeometry(.55*sz,1.6*sz,7),FM[i%3]);c.position.set(x,y,z);c.castShadow=false;g.add(c);return{c,x,y,z,ph:i*1.7,fr:7+i%5}});
  g.run=(t,k=1)=>{for(const o of g.f){const h=k*(.75+.35*sin(t*o.fr+o.ph)+.15*sin(t*23+o.ph*3));o.c.scale.set(k*(.9+.2*sin(t*9+o.ph)),Math.max(.05,h),k*(.9+.2*sin(t*9+o.ph)));o.c.position.y=o.y+.8*sz*h;o.c.rotation.z=.15*sin(t*6+o.ph)}};return add(g)};
 const smoke=(x,z,y0,n=22)=>{const g=G();for(let i=0;i<n;i++){const b=ball(1,i%2?0x55555c:0x6a6a72,{roughness:1},10);b.castShadow=false;g.add(b)}g.run=(t,k=1)=>g.children.forEach((b,i)=>{const u=((t*.22+i/n)%1+1)%1;b.position.set(x+3*sin(i*2.1+t*.4)*u-4*u,y0+u*34,z-2*u);b.scale.setScalar(k*(1.2+u*4.5))});return add(g)};
 const pile=add(G());{const R=rng(41),PC=[0xd8352a,0x8e44ad,0x27b3c4,0xf2b92c,0x1fb36b,0x3a7bd5,0xff6fa8,0xe0602a];let n=0;
  for(const[r,y,c]of[[4.0,.8,10],[3.0,2.1,8],[1.9,3.3,6],[.9,4.2,3]])for(let i=0;i<c;i++){const a=i/c*2*PI+R(),col=PC[n%8],k=n%4;n++;const g=k==0?G(at(box(4,.9,1.8,col,.2),0,0,0),at(box(4,1.3,.5,col,.2),0,.6,-.65)):k==1?G(studs(1.5,1.3,1.5,0xc9975a)):k==2?G(at(box(2.2,4,1.2,0x9a6a3c,.08),0,0,0)):G(at(box(3,.3,2,col,.06),0,.5,0));g.position.set(PX+cos(a)*r,y,PZ+sin(a)*r*.8);g.rotation.set((R()-.5)*.5,R()*6,(R()-.5)*.5);pile.add(g)}}
 const pfire=fire((()=>{const R=rng(3),o=[];for(let i=0;i<26;i++){const a=R()*2*PI,r=R()*4.2;o.push([PX+cos(a)*r,Math.max(.4,5.4*(1-r/4.8))+R()*.6,PZ+sin(a)*r*.8])}return o})(),1.3);
 const psmoke=smoke(PX,PZ-2,7);
 const pileS=add(sign("KEVIN'S PILE\n(STILL ON FIRE)",3.8,1.8,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 // signs
 const shameS=add(sign('TOUCH IT = HUSS!\n(SHAME)',4,2.2,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));
 const dinS=add(sign('TOWN DINNER\nEVERY NIGHT\n(SAME PIZZA)',3.6,2.4,{bg:'#ffffff',fg:'#b3122a',border:'#1c2440',size:80,post:true}));
 const daysS=add(sign('DAYS SINCE ANYONE ATE: 14,235',8,1.3,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:70,post:true}));
 const holeS=add(sign("KEVIN'S\nHOUSE",1.6,1.1,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:100,post:true}));
 // ---------- physics A (frame 1): the duck slaps Steve's hand, Steve flies off backwards
 const turn=(d,cx,cz,th)=>{const c=cos(th),s_=sin(th);d.forEach(b=>{const p=b.translation(),dx=p.x-cx,dz=p.z-cz;b.setTranslation({x:cx+dx*c+dz*s_,y:p.y,z:cz-dx*s_+dz*c},true);b.setRotation({x:0,y:sin(th/2),z:0,w:cos(th/2)},true)});return d};
 const SA=new Sim(RAPIER,.7);const RA=rng(5);const sD=turn(SA.doll([SX,.05,11],[0,0,0]),SX,11,-PI/2);sD.forEach(b=>b.setGravityScale(0,true));
 SA.run(L.a2.start+.2,t=>{if(!SA.go&&t>=tSlap){SA.go=1;sD.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:7.5,y:8,z:-.6},true);b.setAngvel({x:(RA()-.5)*2,y:1.5,z:-7},true)})}});
 const steveEnd=sD.map(b=>b.rec[b.rec.length-1]);
 // ---------- physics B (h3): the whole town lunges at the crumbs and the new pizza, over Kevin
 const SB=new Sim(RAPIER,.8),RB=rng(23);SB.w.createCollider(RAPIER.ColliderDesc.cuboid(2.2,(TY+.12)/2,14.3).setTranslation(0,(TY+.12)/2,0).setFriction(.6));
 SB.w.createCollider(RAPIER.ColliderDesc.cuboid(.95,.5,1.9).setTranslation(0,.5,KZ+2.0).setFriction(.8));// Kevin, lying on his back after the first hit
 const LUNGE=SEATS.filter(s=>s.c!==GM&&s.c!==STEVE);const tB0=tBox-.05;
 LUNGE.forEach((s,i)=>{s.d=turn(SB.doll([s.x,.9,s.z],[0,0,0]),s.x,s.z,s.ry);s.d.forEach(b=>b.setGravityScale(0,true));s.dl=RB()*.12;const tx=(RB()-.5)*2.6,tz=KZ-.2+RB()*3.4,ty=2.4+RB()*1.2,tf=.5+.028*Math.abs(tz-s.z);s.v=[(tx-s.x)/tf,(ty-.9-2.98+.5*28*tf*tf)/tf,(tz-s.z)/tf];s.w=[(RB()-.5)*6,(RB()-.5)*4,(RB()-.5)*6];s.arr=tBox+s.dl+tf});
 SB.run(TM.dur-tB0+.2,s=>{const t=tB0+s;for(const q of LUNGE)if(!q.go&&t>=tBox+q.dl){q.go=1;q.d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:q.v[0],y:q.v[1],z:q.v[2]},true);b.setAngvel({x:q.w[0],y:q.w[1],z:q.w[2]},true)})}});
 const tHit=Math.min(...LUNGE.map(s=>s.arr))-.08;
 // ---------- helpers
 const street=W.bigTown();
 const clear=()=>{for(const o of P)o.visible=false;dome.scale.setScalar(1);lid.visible=true;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0);c.g.scale.setScalar(1);c.g.rotation.set(0,0,0)}
  BF.g.visible=true;BF.g.scale.setScalar(.42);BF.reset();for(const x of[kMark,badge,knife])x.visible=false;street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(470,Math.min(st.W-470,X)),max:900})};
 const ov=[];const pop=(t,t0,d=.16)=>lerp(.55,1,back((t-t0)/d));
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 const sit=c=>{c.lL.rotation.x=c.lR.rotation.x=-PI/2;return c};
 const shake=(c,t,k=1)=>{c.body.position.x=.05*k*sin(t*80);c.body.rotation.z=.02*k*sin(t*67)};
 const ids=TM.lines.map(l=>l.id);
 const lunged=t=>t>=tBox;
 // the dinner: everyone seated; o.stare turns every head to Kevin; o.lean leans them in
 const dinner=(t,o={})=>{table.visible=true;
  SEATS.forEach((s,i)=>{const c=s.c,ch=chairs[i];ch.visible=true;ch.position.set(s.x+s.side*.15,0,s.z);ch.rotation.set(0,s.ry+PI,0);
   if(c===STEVE&&t>=tSlap){c.rag(sD.map(b=>play(b,Math.min(t,L.a2.start+.15))));c.f({open:t<L.a2.start?1:.2,wide:1,brow:-1});const a=t-tSlap;if(a>0){const r=Math.min(a,.6);ch.position.set(s.x+s.side*(.15+r*3),0,s.z);ch.rotation.set(0,s.ry+PI,-s.side*cl(a/.4)*1.5)}return}
   if(c===GM&&o.gm)return;
   if(lunged(t)&&s.d){const a=t-tBox-s.dl;if(a>=0){c.rag(s.d.map(b=>play(b,t-tB0)));c.f({open:1,mood:'grit',brow:-.6,wide:.6});const r=cl(a/.5);ch.position.set(s.x+s.side*(.15+r*2.2),0,s.z);ch.rotation.set(0,s.ry+PI,-s.side*cl(a/.3)*1.6);return}}
   if(c===STEVE&&t>=tSlap-1.6){const u=ss(cl((t-tSlap+1.6)/.7));c.place(s.x,lerp(-.55,0,u),s.z,s.ry);c.idle(t);if(u<1)sit(c),c.lL.rotation.x=c.lR.rotation.x=lerp(-PI/2,0,u);c.body.rotation.x=.42*u;aim(c.aR,-.05,lerp(-1,-.15,u),1);c.f({mood:'smile',brow:.4,wide:.3,look:[0,-.6]});c.head.rotation.x=.3;return}
   c.place(s.x,-.55,s.z,s.ry);sit(c);c.idle(t+i);
   if(o.stare){const k=ss(cl((t-o.stare)/.15));c.head.rotation.y=-s.side*lerp(0,1.25,k)*(i<2?.7:1);c.head.rotation.x=lerp(0,-.12,k);c.body.rotation.x=.1*k;c.f({mood:'flat',brow:lerp(0,-.8,k),wide:.5*k,look:[-s.side*.3,0]})}
   else c.f({mood:'flat',brow:.15,look:[0,-.4]});
   if(o.hungry){c.head.rotation.x=.25;c.f({mood:'flat',brow:.6,wide:.3,look:[0,-.8]})}})};
 const world=t=>{street.visible=true;pile.visible=pfire.visible=psmoke.visible=pileS.visible=true;pfire.run(t,1.1);psmoke.run(t,1.1);pileS.position.set(PX+4,3.2,PZ-4);pileS.rotation.y=.5;
  shameS.visible=true;shameS.position.set(-6.2,3.6,KH+8.5);shameS.rotation.y=.6;dinS.visible=true;dinS.position.set(6.6,3.6,KH+6.5);dinS.rotation.y=-.5;daysS.visible=true;daysS.position.set(0,5.4,-17);
  fT.visible=true;fT.position.set(FP[0],0,FP[1]);fT.open(1);F.place(FP[0],-3.15,FP[1],.9);F.idle(t);F.f({mood:'flat',brow:.3,look:[.4,0]});BF.f({mood:'smile',brow:.5,look:[0,-.5]});
  kT.visible=true;kT.position.set(0,0,KH);holeS.visible=true;holeS.position.set(1.9,1.4,KH+1.1);holeS.rotation.y=-.3;
  fly.visible=t<tBox;const fa=t*5.5;fly.position.set(PL[0]+1.1*cos(fa),PL[1]+1.9+.25*sin(t*13),PL[2]+.8*sin(fa));
  kT.open(t>=tRise-.1&&t<L.a3.start+.65?1:0)};
 // plate: 0 = under the dome, 1 = dome lifted, slices by chop count, crumbs eaten after the lunge
 const plateW=(t)=>{plate.visible=true;plate.position.set(...PL);const n=nCut(t);slice.visible=n==0;halves.forEach(h=>h.visible=n==1);const sp=n==1?.1:0;halves[0].position.x=-sp;halves[1].position.x=sp;
  crumb.visible=n>=2&&t<tHit+.25;if(crumb.visible){const N=Math.pow(2,Math.min(12,n));setCrumbs(N,cl((n-2)/10)*.6,lunged(t)?cl((t-tHit)/.25):0)}
  if(t<tLift){dome.visible=true;dome.position.set(...PL);dome.rotation.set(0,0,0)}else if(t<L.a5.start){dome.visible=true;const k=ss(cl((t-tLift)/.35));dome.position.set(lerp(PL[0],-1.3,k),lerp(PL[1],PL[1]+1.6,k),lerp(PL[2],11.6,k));dome.rotation.z=.5*k}else if(t<L.d3.start){dome.visible=true;dome.position.set(-1.25,TY+.13,9.6);dome.rotation.set(0,0,0)}
  plaque.visible=t<tBox;plaque.position.set(0,TY+.5,PL[2]+1.6);plaque.rotation.x=-.25};
 const kAt=(t,f,o={})=>{const z=o.z??KZ;K.place(o.x??0,o.y??0,z,o.ry??PI);K.idle(t);K.f(f);kMark.visible=badge.visible=true};
 const dAt=(t,f,o={})=>{D.place(o.x??DP[0],0,o.z??DP[1],o.ry??(PI+.5));D.idle(t);D.f(f)};
 const holdBox=(c,t,open=0,yo=0)=>{pbox.visible=true;pz.visible=true;one.visible=false;aim(c.aL,.3,-.25,1);aim(c.aR,-.3,-.25,1);c.g.updateMatrixWorld(true);const p=c.body.localToWorld(V(0,2.55+yo,1.9));pbox.position.copy(p);pbox.rotation.set(0,c.g.rotation.y,0);lid.rotation.x=-open*1.9};
 const KC=(t,d=1,sh=0,fov=40)=>st.look([lerp(0,1.3,d),lerp(5,7.0,d),KZ-lerp(5,9.2,d)],[0,3.55,KZ],fov,0,sh,t);// over the table, at Kevin's face
 const WIDE=(t,u=0,sh=0)=>st.look([.6,9.8,27.5-u],[0,2.4,6],46,0,sh,t);
 const DC=(t,sh=0,d=1)=>st.look([DP[0]-4.4*d,5.4,DP[1]-6.4*d],[DP[0],4.5,DP[1]],40,0,sh,t);
 const FCm=(t,d=1,sh=0)=>st.look([FP[0]+3.3*d,2.8+.6*d,FP[1]+4.8*d],[FP[0],1.9,FP[1]],40,0,sh,t);
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 // Kevin flattened after the lunge: on his back, head towards +z, face up
 const KLIE=()=>{K.place(0,.5,KZ+.1,0);K.g.rotation.set(PI/2,PI,0);K.f({open:0,wide:1,brow:-1,mood:'grit'});kMark.visible=badge.visible=true};
 const occl=(cp,tp,r=1.9)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();for(const s of LUNGE){const c=s.c;if(!c.g.visible)continue;for(const part of[c.tor,c.head]){const p=part.position.clone(),u=cl(p.clone().sub(A).dot(AB)/l2,0,.97),q=A.clone().add(AB.clone().multiplyScalar(u));if(q.distanceTo(p)<r)c.g.visible=false}}};
 const HEADP=[0,.7,KZ+4.7];
 const hideNear=(cp,tp)=>{occl(cp,tp,2.2);occl(cp,HEADP,2.4);occl(cp,BXP,1.6);for(const q of LUNGE){const c=q.c;for(const part of[c.tor,c.head,c.aL,c.aR])if(part.position.distanceTo(V(...HEADP))<3.0||part.position.distanceTo(V(...BXP))<2.2)c.g.visible=false}};
 // ---------- shots
 const shot={
 a1(t,u){world(t);dinner(t);plateW(t);const tc=tSlap;dAt(t,{mood:'flat',brow:.7,look:[.6,0]},{x:-2.2,z:14.9,ry:PI-.55});
  if(t>tc-.25&&t<tc+.3){const k=ss(cl((t-tc+.25)/.25));aim(D.aR,lerp(.8,-.6,k),lerp(.6,.1,k),lerp(.2,1,k))}else aim(D.aR,.1,-.8,.6);
  const sh=t>tc?.1*(1-cl((t-tc)/.5)):0,pn=ss(cl((t-tc-.05)/.5)),sp=play(sD[0],Math.min(t,L.a2.start));st.look([lerp(1.4,3.6,pn),lerp(9.8,9.0,pn),lerp(27,25,pn)-u*.3],[lerp(.4,sp[0]*.55,pn),lerp(2.4,2.2,pn),lerp(6,sp[2]-1,pn)],46,0,sh,t);
  ov.push(()=>{if(t<tc)lab('FLY (LIVES HERE)',[fly.position.x,fly.position.y+.6,fly.position.z],28,'#ffffff');if(t>tc-.05&&t<tc+.6)big('SLAP!','#ff5a1f',back((t-tc+.05)/.12),760,-.1,150);if(t<tc-.1&&t>tc-1.2)lab('STEVE',[SX,7.3,11],34,'#ffffff');if(t>tc+.3)lab('SLICE SECURITY',[-2.2,7.2,14.9],32,'#ffe14d')})},
 h1(t,u){shot.a1(t,u)},
 a2(t,u){world(t);dinner(t,{hungry:1});plateW(t);dAt(t,{mood:'flat',brow:.6,look:[-.4,0]});const k=back(cl((t-tRise)/.45));kT.open(cl((t-tRise+.1)/.12));
  kAt(t,{open:m('a2',t),mood:'grit',brow:-.4,wide:.4,look:[0,-.1]},{z:KH,y:lerp(-5,0,k)});K.talk(t,m('a2',t)*.4);if(k<1)armsUp(K,1);
  KC(t,1.05);ov.push(()=>{if(t>word('a2',12)-.05)lab("(HE DOES)",[1.9,3.2,KH+1.1],40,'#ffd92e')})},
 a3(t,u){world(t);dinner(t,{hungry:1});plateW(t);dAt(t,{mood:'flat',brow:.6,look:[-.4,0]});const w=ss(cl(u/.4));kT.open(1-cl((u-.45)/.2));
  kAt(t,{open:m('a3',t),mood:'smile',brow:.6,wide:.2,look:[0,-.4]},{z:lerp(KH,KZ,w)});K.talk(t,m('a3',t)*.25);if(w<1)K.run(t,2.4,.5);aim(K.aR,-.1,-.6,.9);K.head.rotation.x=.15;KC(t,1)},
 a4(t,u){world(t);dinner(t,{gm:1});plateW(t);const s=SEATS[0];GM.place(s.x,-.55,s.z,s.ry);sit(GM);GM.idle(t);GM.f({open:m('a4',t),mood:'smile',brow:.8,look:[.2,0]});GM.talk(t,m('a4',t)*.2);
  const k=ss(cl((t-tLift)/.35));aim(GM.aL,lerp(.1,-.75,k),lerp(-.4,.7,k),lerp(1,.25,k));aim(GM.aR,-.2,-.2,1);GM.g.updateMatrixWorld(true);if(t>=tLift){const h=GM.aL.localToWorld(V(0,-2.0,0));dome.position.lerpVectors(V(...PL),h.sub(V(0,1.75,0)),k)}kAt(t,{mood:'smile',brow:.8,wide:.4,look:[0,-.4]});dAt(t,{mood:'flat',brow:.6});
  st.look([3.8,6.4,15.6],[-2.6,3.9,11.2],42,0,0,t);ov.push(()=>lab('GRANDMA',[s.x,7.4,s.z],36,'#ff9ad5'))},
 a5(t,u){world(t);dinner(t);plateW(t);const k=ss(cl(u/.25));kAt(t,{open:m('a5',t),mood:'smile',brow:1,wide:.5,look:[0,-.6]});K.body.rotation.x=.3*k;aim(K.aR,.05,lerp(-.5,-.35,k),1);aim(K.aL,.3,-.6,.5);dAt(t,{mood:'flat',brow:.6});KC(t,1.0)},
 h2(t,u){world(t);dinner(t,{stare:L.h2.start-.12});plateW(t);kAt(t,{mood:'flat',brow:.3,wide:1,look:[0,0]});K.body.rotation.x=.12;aim(K.aR,.05,-.35,1);aim(K.aL,.3,-.6,.5);shake(K,t,.5);dAt(t,{mood:'flat',brow:.8,look:[-.5,0]});
  st.look([.4,6.4,4.0],[0,4.3,14.6],42,0,.04*beat('h2',t),t);ov.push(()=>lab('(EVERYBODY STARES)',[0,6.9,KZ],40,'#ffd92e'))},
 a6(t,u){world(t);dinner(t,{stare:-1});plateW(t);kAt(t,{mood:'flat',brow:.2,wide:.8,look:[.5,0]});K.body.rotation.x=.15;aim(K.aR,.05,-.5,.7);dAt(t,{open:m('a6',t),mood:'flat',brow:.7,look:[-.5,-.1]});D.talk(t,m('a6',t)*.25);
  const tw=word('a6',8);const p=t>tw-.05?back((t-tw+.05)/.12):0;DC(t,.02*p,lerp(1,.88,p));ov.push(()=>{if(p>0)big('TAKE','#ff5a4d',p,1130,-.1,170)})},
 b1(t,u){world(t);dinner(t);plateW(t);const c0=CH[0];knife.visible=true;const up=t<c0-.18?ss(cl(u/.3)):t<c0?1:0;kAt(t,{open:m('b1',t),mood:'grit',brow:-.8,wide:.3,look:[0,-.5]});K.talk(t,m('b1',t)*.2);K.body.rotation.x=.25;
  aim(K.aR,.65,lerp(-.5,.9,up),lerp(1,.4,up));dAt(t,{mood:'flat',brow:.6});const p=t>c0?back((t-c0)/.12):0;KC(t,1,.05*p*(1-cl((t-c0)/.4)));ov.push(()=>{if(p>0&&t<c0+.5)big('CHOP','#ffd92e',p,1120,-.1,160)})},
 b2(t,u){world(t);dinner(t,{stare:-1});plateW(t);const s=SEATS[3];LI.head.rotation.set(0,0,0);LI.f({open:m('b2',t),mood:'flat',brow:.4,look:[-.2,-.2]});LI.talk(t,m('b2',t)*.2);LI.head.rotation.y=0;aim(LI.aL,.5,-.4,1);
  kAt(t,{mood:'grit',brow:-.6,look:[0,-.5]});knife.visible=true;aim(K.aR,.05,-.5,1);st.look([-1.6,5.5,11.8],[3.0,3.7,7.2],40,0,0,t);ov.push(()=>lab('LINDA',[s.x,7.4,s.z],36,'#ff8f7a'))},
 b3(t,u){world(t);dinner(t,{stare:-1});plateW(t);knife.visible=true;kAt(t,{open:m('b3',t),mood:'grit',brow:-1,wide:.5,look:[0,-.7]});K.talk(t,m('b3',t)*.2);K.body.rotation.x=.1;
  let ph=1;for(const c of CH.slice(1))if(t>=c-.16&&t<c+.08)ph=t<c?1-(c-t)/.16:0;if(t>CH[CH.length-1]+.1)ph=.6;aim(K.aR,.05,lerp(-.55,.7,ph),1);
  const lc=CH.filter(c=>c<=t).pop()||0;const sh=t-lc<.12?.04:0;st.look([1.0,7.8,7.2],[0,3.5,14.0],40,0,sh,t);
  ov.push(()=>{const n=nCut(t);if(n>=2)big(Math.pow(2,Math.min(12,n)).toLocaleString('en-US'),'#ffd92e',back((t-lc)/.08)*(n>=12?1.1:.9),1130,-.08,150)})},
 b4(t,u){world(t);dinner(t,{stare:-1});plateW(t);knife.visible=true;kAt(t,{mood:'flat',brow:.2,wide:.6,look:[.5,0]});K.body.rotation.x=.15;aim(K.aR,.05,-.5,.8);dAt(t,{open:m('b4',t),mood:'flat',brow:.4,look:[-.5,-.4]});D.talk(t,m('b4',t)*.2);
  D.aL.rotation.x=-.6*Math.abs(sin(t*4));DC(t,0,1-u*.04);ov.push(()=>{if(t>word('b4',1))lab('(EVERY ONE IS THE LAST ONE)',[DP[0],7.7,DP[1]],32,'#ffffff')})},
 c1(t,u){world(t);dinner(t);plateW(t);kAt(t,{mood:'flat',brow:.2,look:[-.6,0]},{ry:-PI/2});F.f({open:m('c1',t),mood:'flat',brow:.5,look:[.3,.2]});F.talk(t,m('c1',t)*.06);F.body.position.y=0;F.body.rotation.z=0;
  FCm(t,1-u*.03);ov.push(()=>{lab('MR. FRIDGE (STILL STUCK)',[FP[0],4.2,FP[1]],32,'#7fd3ff');const tn=word('c1',3);if(t>tn-.05&&t<tn+.9)big('NEW','#7ef0b0',back((t-tn+.05)/.12),1130,-.1,170)})},
 c2(t,u){world(t);dinner(t);plateW(t);kAt(t,{open:m('c2',t),mood:'smile',brow:1,wide:.7,look:[-.3,0]},{ry:-PI/2+.15});K.talk(t,m('c2',t)*.5);armsUp(K,.6+.2*sin(t*14));
  st.look([-3.6,5.4,KZ+5.2],[0,4.2,KZ],40,0,0,t)},
 c3(t,u){world(t);dinner(t);plateW(t);kAt(t,{mood:'smile',brow:.6,look:[-.4,0]},{ry:-PI/2+.15});F.f({open:m('c3',t),mood:'flat',brow:-.3,look:[.35,.25]});F.talk(t,m('c3',t)*.06);F.body.position.y=0;F.body.rotation.z=0;
  FCm(t,1.05);ov.push(()=>{if(t>word('c3',6))lab('(HE HAS)',[FP[0],4.3,FP[1]],40,'#ffd92e')})},
 c4(t,u){world(t);dinner(t,{hungry:1});plateW(t);kAt(t,{open:m('c4',t),mood:'grit',brow:-.5,wide:.6,look:[0,.6]});K.head.rotation.x=-.3;armsUp(K,.75+.1*sin(t*16));K.body.position.y=.1*m('c4',t);
  KC(t,1.05);ov.push(()=>{if(t>word('c4',3)-.05)big('FAST','#ffd92e',back((t-word('c4',3)+.05)/.12),1130,-.1,160)})},
 c5(t,u){world(t);dinner(t,{stare:L.c5.end-.2});plateW(t);const k=back(cl(u/.18));kAt(t,{mood:'flat',brow:.2,wide:.9,look:[.6,0]},{ry:PI-.3});D.place(DP[0],0,DP[1]-.5,PI+.55);D.g.scale.setScalar(Math.max(.01,k));D.idle(t);D.f({open:m('c5',t),mood:'flat',brow:.5,look:[-.5,-.1]});
  holdBox(D,t,ss(cl((t-tLid)/.3)));st.look([1.4,6.6,KZ-10.8],[1.5,3.6,KZ+.2],48,0,0,t);ov.push(()=>{lab('ALSO THE PIZZA GUY',[DP[0],6.1,DP[1]-.5],32,'#ffe14d');if(t>tLid)lab('(SO THE OLD ONE IS NOT THE LAST)',[0,1.2,PL[2]-1],32,'#ffffff')})},
 h3(t,u){world(t);dinner(t,{stare:-1});plateW(t);const a=t-tHit;
  if(a<0){kAt(t,{mood:'grit',brow:-1,wide:1,look:[0,0]},{ry:PI-.3});armsUp(K,.4)}else{const r=cl(a/.3);K.place(0,lerp(0,.5,r),KZ+.1*r,0);K.g.rotation.set(lerp(0,PI/2,r)*1,PI,0);K.f({open:1,wide:1,brow:-1});kMark.visible=badge.visible=true}
  // the duck: box flies out of his hands
  if(a<0){D.place(DP[0],0,DP[1]-.5,PI+.55);D.idle(t);D.f({mood:'flat',brow:.8,wide:.6});holdBox(D,t,1)}else{const b=a;D.place(DP[0]+3.5*b,Math.max(0,6*b-14*b*b),DP[1]+2*b,PI+.55);D.g.rotation.z=-b*2.5;armsUp(D,1);D.f({open:1,wide:1,brow:-1});
   pbox.visible=true;pz.visible=b<.35;one.visible=b>=.35;pbox.position.set(DP[0]-1-1.5*b,Math.max(.2,3.4+8*b-14*b*b),DP[1]-1.2+2.2*b);pbox.rotation.set(b*5,0,b*3)}
  const sh=a>0?.16*Math.exp(-a*2.2):.02;st.look([1.8,lerp(12,16,ss(cl(u/1))),lerp(36,38,ss(cl(u/1)))],[0,2.2,lerp(7,11,ss(cl(u/1.2)))],48,0,sh,t);
  ov.push(()=>{if(a>-.05&&a<.8)big('CHARGE','#ff5a1f',back((a+.05)/.12),900,-.08,150)})},
 d1(t,u){world(t);dinner(t,{stare:-1,gm:1});KLIE();K.f({open:m('d1',t),mood:'grit',brow:-1,wide:.8,look:[0,0]});const cp=[6.0,6.6,KZ+5.4],tp=[0,1.2,KZ+4.9];hideNear(cp,tp);st.look(cp,tp,40,0,0,t);
  const tw=word('d1',5);const p=t>tw-.05?back((t-tw+.05)/.12):0;ov.push(()=>{if(p>0)big('CRUMB','#ffd92e',p,1130,-.1,170);lab('KEVIN (UNDER EVERYBODY)',[0,2.6,KZ+4.8],32,'#ffffff')})},
 d2(t,u){world(t);dinner(t,{stare:-1,gm:1});KLIE();K.f({mood:'flat',brow:.3,wide:.6,look:[0,-.6]});
  GM.place(-2.5,0,BXP[2]+.2,PI/2);GM.idle(t);GM.f({open:m('d2',t),mood:'smile',brow:.8,look:[.3,-.4]});GM.talk(t,m('d2',t)*.15);
  const put_=ss(cl((t-word('d2',3))/.4));pbox.visible=true;pz.visible=false;one.visible=true;lid.rotation.x=-1.9;aim(GM.aL,0,-.25+.15*put_,1);aim(GM.aR,0,-.25+.15*put_,1);
  GM.g.updateMatrixWorld(true);const hp=GM.body.localToWorld(V(0,2.5,1.9));pbox.position.copy(hp.lerp(V(...BXP),put_));pbox.rotation.set(0,PI,0);
  lid.visible=false;const cp=[8.4,7.6,BXP[2]-1.0],tp=[-1.0,1.8,BXP[2]-1.0];hideNear(cp,tp);st.look(cp,tp,50,0,0,t);ov.push(()=>{if(t>word('d2',1))lab('ONE LEFT',[BXP[0],2.2,BXP[2]],40,'#ffd92e')})},
 d3(t,u){world(t);dinner(t,{stare:-1,gm:1});KLIE();K.f({mood:'flat',brow:-.2,wide:.9,look:[0,-.6]});GM.place(-2.5,0,BXP[2]+.2,PI/2);GM.idle(t);GM.f({mood:'smile',brow:.8,look:[.3,-.4]});
  pbox.visible=true;pz.visible=false;one.visible=true;lid.rotation.x=-1.9;pbox.position.set(...BXP);pbox.rotation.set(0,PI,0);
  D.place(-1.0,0,BXP[2]+1.9,PI/2+.35);D.idle(t);D.f({open:m('d3',t),mood:'flat',brow:.6,look:[.4,-.4]});D.talk(t,m('d3',t)*.1);
  const dd=ss(cl((t-word('d3',2))/.5));dome.visible=true;dome.scale.setScalar(1.3);dome.position.set(lerp(.3,0,dd),lerp(3.6,BXP[1]+.16,dd),lerp(BXP[2]+.9,BXP[2],dd));dome.rotation.set(0,0,0);aim(D.aL,0,lerp(.5,-.1,dd),1);aim(D.aR,0,lerp(.5,-.1,dd),1);
  lid.visible=false;const cp=[8.4,7.6,BXP[2]-.6],tp=[-1.0,1.8,BXP[2]-.6];hideNear(cp,tp);st.look(cp,tp,50,0,0,t);ov.push(()=>{if(dd>.95)lab('LAST SLICE (SINCE TODAY)',[0,3.2,BXP[2]],38,'#ffd92e')})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',Gr='#cfd6e6';
 const left=t=>{const n=nCut(t);
  if(t<L.a4.start)return['LAST SLICE','FROM 1987',Y];if(t<L.a5.start)return['LAST SLICE','OFFERED',G_];if(n==0)return['LAST SLICE','UNTAKEN',R_];
  if(t<tHit)return['LAST SLICES',Math.pow(2,Math.min(12,n)).toLocaleString('en-US'),n>=12?R_:Y];if(t<L.d2.start+.25)return['LAST SLICES','0',G_];return['LAST SLICES','1',R_]};
 const right=t=>{const KA='KEVIN ATE';
  if(t<tSlap)return['STEVE IS','REACHING',Y];if(t<L.a2.start)return['STEVE IS','SHAMED',R_];if(t<L.a5.start)return[KA,'NOTHING',R_];if(t<L.h2.start)return[KA,'ALMOST!',G_];
  if(t<L.c4.start)return[KA,'NOTHING',R_];if(t<L.c5.start-.1)return['PIZZA IN','30 MIN',Y];if(t<tBox)return['PIZZA IN','0.4 SEC',G_];if(t<tHit)return[KA,'...',Y];if(t<L.d1.start)return[KA,'A FOOT',R_];if(t<L.d2.start)return[KA,'0 CRUMBS',R_];return[KA,'NOTHING',R_]};
 const chg=[tSlap,L.a2.start,L.a4.start,L.a5.start,L.h2.start,...CH,L.c4.start,L.c5.start-.1,tBox,tHit,L.d1.start,L.d2.start,L.d2.start+.25];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={a1:1560,h1:1560,b3:1560,d1:1560,d2:1560,d3:1560}[id]||1420;st.captions(TM,t)}}
