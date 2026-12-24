import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,studs}=W;
// town16: In this town, we retake the town photo until everybody's eyes are open. Take 41,000.
// Camera flashes make Kevin sneeze, and you can't sneeze with your eyes open. Grandma: hold your breath. He swells up, purple.
// Smile in three, two, HUSS, FLASH: the sneeze blows the whole town off the bleachers. Mid-air, the camera goes off: everybody's eyes are open.
// All except one: Kevin, mid-sneeze. Again. Everybody say HUSS. FLASH. Aaah... (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const F0=.12,tHook=1.0,tYank=1.5,F1=L.h1.end-.04,F2=L.h2.end-.03,tS=L.b3.start+.08,tP=tS+.42,F3=L.h3.end-.04;
 const FL=[F0,F1,F2,tP,F3];
 const flashK=t=>Math.max(0,...FL.map(f=>t>=f?Math.exp(-(t-f)*7):0));
 const NOSE=[0,4.55,.9];
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const KSKIN=W.mat(0xf2bd8d),SK0=new T.Color(0xf2bd8d),PURP=new T.Color(0xa05fd8);
 const cheeks=[-1,1].map(s=>{const b=ball(.34,0xff8fb3,{roughness:.6});b.position.set(s*.62,.35,.32);b.castShadow=false;K.head.add(b);return b});
 const mk=(i,top)=>{const[name,hair,t0,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top:top??t0,pants,skin,hairC})};
 const LI=mk(2),GR=mk(8);
 // Linda has not blinked since Tuesday: pink eyes, dark bags
 {const red=new T.MeshStandardMaterial({color:0xffb3b3,roughness:.3});LI.face.children.forEach(c=>{if(c.U)c.U.w.material=red});for(const s of[-1,1]){const b=box(.42,.1,.06,0x7a4a8a,.03);b.position.set(s*.3,-.3,.08);b.castShadow=false;LI.face.add(b)}}
 // rows on the bleachers: [x, tier, townie]
 const ROWS=[];const X6=[-5.75,-3.45,-1.15,1.15,3.45,5.75],X5=[-4.6,-2.3,0,2.3,4.6];
 const T1=[0,1,3,4,5,6],T2=[7,9,10,11,12],T3=[13,0,1,3,4];const ALT=[0xff6fa8,0xf2b92c,0x1fb36b,0x8e44ad,0x27b3c4];
 X6.forEach((x,i)=>ROWS.push({x,k:1,c:mk(T1[i])}));X5.forEach((x,i)=>ROWS.push({x,k:2,c:mk(T2[i])}));X6.slice(0,5).forEach((x,i)=>ROWS.push({x,k:3,c:mk(T3[i],i?ALT[i]:undefined)}));
 const GX=5.75,TZ=k=>-2.4*k,TH=k=>k*1.0;
 const C=[K,GM,LI,GR,D,F,BF,...ROWS.map(r=>r.c)];
 // the Fridge: door blown off in town13, dark inside, soot, Baby Fridge inside; stuck in a hole since town14 (front row, far left)
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});
 const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);inside.receiveShadow=false;F.body.add(inside);
 {const R=rng(9);for(let i=0;i<9;i++){const b=ball(.14+R()*.13,0x1a1a20,{roughness:1},10);b.scale.z=.25;b.position.set((R()-.5)*2.3,1.0+R()*2.4,.9);F.body.add(b)}}
 F.body.add(BF.g);BF.g.position.set(0,1.22,.5);BF.g.scale.setScalar(.42);const FP=[-5.4,.6];
 // ---------- props
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 // bleachers: three studded tiers, each in 3 loose segments (they fly in the sneeze)
 const SEG=[];for(let k=1;k<=3;k++)for(const sx of[-4.4,0,4.4]){const g=add(G(studs(4.36,TH(k),2.36,[0x2f6fd0,0x3a7bd5,0x1c4fa8][k-1])));g.home=[sx,TH(k)/2,TZ(k)];g.dim=[4.36,TH(k),2.36];SEG.push(g)}
 const banner=add(sign('TOWN PHOTO 2026\n(STARTED IN 2019)',9,2.2,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:90}));
 const bPosts=add(G(at(cyl(.12,.12,11,0x2a2f3c,8),-4.7,5.5,0),at(cyl(.12,.12,11,0x2a2f3c,8),4.7,5.5,0)));
 const hookS=add(sign('BLINK =\nTHE HOOK',2.8,1.9,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90,post:true}));
 const sayS=add(sign('SAY HUSS!\n(NOT CHEESE)',2.8,1.7,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:90,post:true}));
 const bestS=add(sign('BEST TAKE SO FAR:\nNONE',3.4,1.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 // the duck's camera: box camera, bellows, lens, tripod; the duck holds the flash bar
 const camB=add(G(at(box(1.8,1.5,1.4,0x24262e,.12),0,0,0),at(box(1.4,1.2,.5,0x4a3a2a,.08),0,0,-.9),at(cyl(.42,.48,.6,0x15151c,20),0,0,-1.35,PI/2),at(cyl(.3,.3,.06,0x6fb4e8,20,{roughness:.1,metalness:.3}),0,0,-1.66,PI/2),at(box(.5,.3,.3,0xd11f33,.05),.55,.85,0)));
 const legs=add(G(...[0,2.1,4.2].map(a=>{const l=cyl(.07,.09,3.9,0x6b4423,8);l.position.set(.55*cos(a),1.8,.55*sin(a));l.rotation.set(sin(a)*.25,0,-cos(a)*.25);return l})));
 const legsDown=add(G(...[0,1,2].map(i=>at(cyl(.07,.09,3.9,0x6b4423,8),(i-1)*.7,.1,(i-1)*.3,0,0,PI/2+(i-1)*.4))));
 const bulb=W.mat(0xfff6c0,{emissive:0xfff6c0,emissiveIntensity:.2,roughness:.3});
 const flashBar=G(at(cyl(.06,.06,1.4,0x9aa4b4,8),0,-1.6,0),at(box(1.1,.12,.55,0x9aa4b4,.03),0,-2.35,0),at(box(1.0,.3,.08,bulb,.02),0,-2.5,.2));D.aL.add(flashBar);
 const CAMP=[0,3.7,14.6],DP=[1.9,15.6];
 // the blink hook: a long pole from stage right with a crook at the end
 const hook=add(G(at(cyl(.17,.17,18,0x9a6a3c,10),9,0,0,0,0,PI/2)));{const cr=new T.Mesh(new T.TorusGeometry(.95,.17,8,24,PI*1.35),W.mat(0x9a6a3c));cr.position.set(0,-.95,0);cr.rotation.z=PI/2;cr.castShadow=true;hook.add(cr)}
 // Linda's bin
 const bin=add(G(at(cyl(1.15,1.0,2.3,0x6b7280,18),0,1.15,0),at(cyl(1.2,1.2,.12,0x4b5260,18),0,2.3,0)));const binS=sign('TRASH',1.4,.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:110});binS.position.set(0,1.4,1.12);bin.add(binS);const BINP=[6.9,1.6];
 // shockwave ring
 const ring=add(new T.Mesh(new T.TorusGeometry(1,.12,8,40),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7})));
 const puffs=add(G());for(let i=0;i<14;i++){const b=ball(.5,0xffffff,{transparent:true,opacity:.55,roughness:1},10);b.castShadow=false;puffs.add(b)}
 const feathers=add(G());for(let i=0;i<10;i++){const f=box(.35,.03,.16,i%2?0xffffff:0xffd21a,.01);f.castShadow=false;feathers.add(f)}
 // trapdoor hole for the Fridge (town14)
 const PITM=new T.MeshBasicMaterial({color:0x020203}),TDM=W.mat(0x7a7f8c,{roughness:.8}),TDE=W.mat(0x4a4f5c,{roughness:.8});
 const trap=(w=2.6)=>{const g=G();const pit=at(box(w,.02,w,PITM,0),0,.04,0);pit.receiveShadow=false;g.add(pit);g.fl=[-1,1].map(s=>{const p=G();p.position.set(s*w/2,.07,0);const f=at(box(w/2-.02,.06,w-.04,TDM,.01),-s*w/4,0,0);const e=at(box(.08,.07,w-.2,TDE,0),-s*(w/2-.12),.01,0);p.add(f,e);g.add(p);return{p,s}});
  g.open=k=>{for(const{p,s}of g.fl)p.rotation.z=s*1.75*k;return g};g.open(0);return add(g)};
 const fT=trap(3.2);
 // the pile (since town12), still burning, far behind the bleachers
 const PX=-13,PZ=-22;
 const FM=[0xff3b1f,0xff7a1a,0xffc21a].map(c=>W.mat(c,{emissive:c,emissiveIntensity:1.1,roughness:1}));
 const fire=(pts,sz=1)=>{const g=G();g.f=pts.map(([x,y,z],i)=>{const c=new T.Mesh(new T.ConeGeometry(.55*sz,1.6*sz,7),FM[i%3]);c.position.set(x,y,z);c.castShadow=false;g.add(c);return{c,x,y,z,ph:i*1.7,fr:7+i%5}});
  g.run=(t,k=1)=>{for(const o of g.f){const h=k*(.75+.35*sin(t*o.fr+o.ph)+.15*sin(t*23+o.ph*3));o.c.scale.set(k*(.9+.2*sin(t*9+o.ph)),Math.max(.05,h),k*(.9+.2*sin(t*9+o.ph)));o.c.position.y=o.y+.8*sz*h;o.c.rotation.z=.15*sin(t*6+o.ph)}};return add(g)};
 const smoke=(x,z,y0,n=22)=>{const g=G();for(let i=0;i<n;i++){const b=ball(1,i%2?0x55555c:0x6a6a72,{roughness:1},10);b.castShadow=false;g.add(b)}g.run=(t,k=1)=>g.children.forEach((b,i)=>{const u=((t*.22+i/n)%1+1)%1;b.position.set(x+3*sin(i*2.1+t*.4)*u-4*u,y0+u*34,z-2*u);b.scale.setScalar(k*(1.2+u*4.5))});return add(g)};
 const pile=add(G());{const R=rng(41),PC=[0xd8352a,0x8e44ad,0x27b3c4,0xf2b92c,0x1fb36b,0x3a7bd5,0xff6fa8,0xe0602a];let n=0;
  for(const[r,y,c]of[[4.0,.8,10],[3.0,2.1,8],[1.9,3.3,6],[.9,4.2,3]])for(let i=0;i<c;i++){const a=i/c*2*PI+R(),col=PC[n%8],k=n%4;n++;const g=k==0?G(at(box(4,.9,1.8,col,.2),0,0,0),at(box(4,1.3,.5,col,.2),0,.6,-.65)):k==1?G(studs(1.5,1.3,1.5,0xc9975a)):k==2?G(at(box(2.2,4,1.2,0x9a6a3c,.08),0,0,0)):G(at(box(3,.3,2,col,.06),0,.5,0));g.position.set(PX+cos(a)*r,y,PZ+sin(a)*r*.8);g.rotation.set((R()-.5)*.5,R()*6,(R()-.5)*.5);pile.add(g)}}
 const pfire=fire((()=>{const R=rng(3),o=[];for(let i=0;i<26;i++){const a=R()*2*PI,r=R()*4.2;o.push([PX+cos(a)*r,Math.max(.4,5.4*(1-r/4.8))+R()*.6,PZ+sin(a)*r*.8])}return o})(),1.3);
 const psmoke=smoke(PX,PZ-2,7);
 const pileS=add(sign("KEVIN'S PILE\n(STILL ON FIRE)",3.8,1.8,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 // ---------- physics A (frame 1): the hook yanks Greg2 off the top row
 const SA=new Sim(RAPIER,.7);SA.w.createCollider(RAPIER.ColliderDesc.cuboid(6.6,1.5,1.18).setTranslation(0,1.5,TZ(3)).setFriction(.7));
 const gD=SA.doll([GX,TH(3)+.03,TZ(3)],[0,0,0]);gD.forEach(b=>b.setGravityScale(0,true));
 SA.run(L.a2.start+.3,t=>{if(!SA.go&&t>=tYank){SA.go=1;gD.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:24,y:8,z:.4},true);b.setAngvel({x:0,y:2,z:-6},true)})}});
 // ---------- physics B (b3): the sneeze blows the whole town off the bleachers
 const SB=new Sim(RAPIER,.8),RB=rng(23),tB0=tS-.1;
 SEG.forEach(g=>{g.b=SB.add(['box',...g.dim],g.home,{dens:.4,fr:.7});g.b.setGravityScale(0,true)});
 ROWS.forEach(r=>{r.d=SB.doll([r.x,TH(r.k)+.03,TZ(r.k)],[0,0,0]);r.d.forEach(b=>b.setGravityScale(0,true))});
 const cBody=SB.add(['box',1.8,1.5,1.4],CAMP,{dens:.5});cBody.setGravityScale(0,true);
 const dl=p=>Math.hypot(p[0]-NOSE[0],p[1]-NOSE[1],p[2]-NOSE[2])/45;
 ROWS.forEach(r=>{const p=[r.x,TH(r.k)+3,TZ(r.k)];const dx=r.x-NOSE[0],dz=p[2]-NOSE[2],n=Math.hypot(dx,dz),s=15+RB()*7;r.v=[dx/n*s,9+RB()*6,dz/n*s];r.w=[(RB()-.5)*10,(RB()-.5)*6,(RB()-.5)*10];r.t=tS+dl(p)});
 SEG.forEach(g=>{const p=g.home,dx=p[0],dz=p[2]-NOSE[2],n=Math.hypot(dx,dz),s=9+RB()*4;g.v=[dx/n*s,5+RB()*4,dz/n*s];g.w=[(RB()-.5)*5,(RB()-.5)*3,(RB()-.5)*5];g.t=tS+dl(p)});
 const cT=tS+dl(CAMP);
 SB.run(TM.dur-tB0+.2,s=>{const t=tB0+s;for(const r of ROWS)if(!r.go&&t>=r.t){r.go=1;r.d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:r.v[0],y:r.v[1],z:r.v[2]},true);b.setAngvel({x:r.w[0],y:r.w[1],z:r.w[2]},true)})}
  for(const g of SEG)if(!g.go&&t>=g.t){g.go=1;g.b.setGravityScale(1,true);g.b.wakeUp();g.b.setLinvel({x:g.v[0],y:g.v[1],z:g.v[2]},true);g.b.setAngvel({x:g.w[0],y:g.w[1],z:g.w[2]},true)}
  if(!SB.cg&&t>=cT){SB.cg=1;cBody.setGravityScale(1,true);cBody.wakeUp();cBody.setLinvel({x:1.5,y:7,z:11},true);cBody.setAngvel({x:5,y:1.5,z:2.5},true)}});
 // ---------- helpers
 const street=W.bigTown();
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0);c.g.scale.setScalar(1);c.g.rotation.set(0,0,0)}
  BF.g.visible=true;BF.g.scale.setScalar(.42);BF.reset();for(const x of[kMark,badge])x.visible=false;cheeks.forEach(c=>c.visible=false);KSKIN.color.copy(SK0);bulb.emissiveIntensity=.2;street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(470,Math.min(st.W-470,X)),max:900})};
 const ov=[];
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 const sit=c=>{c.lL.rotation.x=c.lR.rotation.x=-PI/2;return c};
 const shake=(c,t,k=1)=>{c.body.position.x=.05*k*sin(t*80);c.body.rotation.z=.02*k*sin(t*67)};
 const ids=TM.lines.map(l=>l.id);
 const blown=t=>t>=tS;
 // puff: Kevin holds his breath (a7 "breath") until the sneeze
 const puff=t=>{const a=ss(cl((t-word('a7',2))/1.0)),b=1+.5*ss(cl((t-L.b1.start)/1.8));return t<tS?a*b:a*b*(1-ss(cl((t-tS)/.3)))};
 const sayHuss=(t,id)=>beat(id,t)*.9+(L[id]&&t>=L[id].start-.02&&t<=L[id].end+.05?.25:0);
 // everybody posing: eyes held wide open; 'huss' opens every mouth
 const pose=(t,o={})=>{const h=o.h?sayHuss(t,o.h):0;
  ROWS.forEach((r,i)=>{const c=r.c;if(blown(t)&&t>=r.t){c.rag(r.d.map(b=>play(b,t-tB0)));c.f({open:1,wide:1,brow:-1,mood:'grit'});return}
   c.place(r.x,TH(r.k),TZ(r.k),0);c.idle(t+i*.7,.6);c.f({open:h,mood:h>.1?'flat':'smile',wide:.7,brow:.5,look:[0,0]});if(o.shake)shake(c,t+i,.25);
   aim(c.aL,-.05,-1,0);aim(c.aR,.05,-1,0)});
  // Greg2: top row, far right; blinks at the first flash, then the hook
  if(t<tYank){GR.place(GX,TH(3),TZ(3),0);GR.idle(t,.6);GR.f({blink:t>=F0&&t<F0+1.1?1:0,mood:'smile',brow:.4,wide:.6});if(t>tHook+.2){GR.f({wide:1,open:.6,brow:-1,look:[.8,0]})}}
  else if(t<L.a2.start+.3){GR.rag(gD.map(b=>play(b,t)));GR.f({open:1,wide:1,brow:-1})}};
 // stage: bleachers, banner, signs, the Fridge in his hole, the pile
 const world=(t)=>{street.visible=true;pile.visible=pfire.visible=psmoke.visible=pileS.visible=true;pfire.run(t,1.1);psmoke.run(t,1.1);pileS.position.set(PX+5,3.2,PZ+3);pileS.rotation.y=.3;
  SEG.forEach(g=>{g.visible=true;if(blown(t)&&t>=g.t){const r=play(g.b,t-tB0);g.position.set(r[0],r[1],r[2]);g.quaternion.set(r[3],r[4],r[5],r[6])}else{g.position.set(...g.home);g.rotation.set(0,0,0)}});
  const bb=blown(t)?cl((t-tS-.1)/.9):0;banner.visible=bPosts.visible=true;banner.position.set(0,lerp(10.6,8,bb),lerp(-8.8,-8.8-14*bb,bb));banner.rotation.set(-bb*2.5,0,bb*.6);bPosts.position.set(0,0,-8.9);bPosts.rotation.set(-PI/2*ss(bb),0,0);
  hookS.visible=true;hookS.position.set(9.2,3.4,-1.5);hookS.rotation.y=-.5;sayS.visible=true;sayS.position.set(-4.2,3.4,15.2);sayS.rotation.y=.4;bestS.visible=true;bestS.position.set(-9.4,3.4,-2.5);bestS.rotation.y=.5;
  if(blown(t)){const a=t-tS;for(const s of[hookS,bestS]){const k=cl((a-.08)/.6);s.rotation.x=-k*1.4}}
  fT.visible=true;fT.position.set(FP[0],0,FP[1]);fT.open(1);F.place(FP[0],-3.15,FP[1],.15);F.idle(t);F.f({mood:'smile',wide:.6,brow:.4,look:[0,0]});BF.f({mood:'smile',brow:.5,look:[0,-.5]});
  bin.visible=true;bin.position.set(BINP[0],0,BINP[1]);
  // the camera on its tripod
  camB.visible=true;if(blown(t)&&t>=cT){const r=play(cBody,t-tB0);camB.position.set(r[0],r[1],r[2]);camB.quaternion.set(r[3],r[4],r[5],r[6]);legsDown.visible=true;legsDown.position.set(CAMP[0],0,CAMP[2])}else{camB.position.set(...CAMP);camB.rotation.set(0,0,0);legs.visible=true;legs.position.set(CAMP[0],0,CAMP[2])}
  bulb.emissiveIntensity=.2+4*flashK(t);
  if(blown(t)){const a=t-tS;ring.visible=a<.7;ring.position.set(NOSE[0],NOSE[1]-.4,NOSE[2]);ring.rotation.x=PI/2;ring.scale.setScalar(1+a*42);ring.material.opacity=.75*(1-a/.7);
   puffs.visible=a<1.4;puffs.children.forEach((b,i)=>{const an=i/14*2*PI,r=1+a*14;b.position.set(NOSE[0]+cos(an)*r,.6+a*2+(i%3)*.4,NOSE[2]+sin(an)*r*.6);b.scale.setScalar(.6+a*2.4);b.material.opacity=.55*(1-a/1.4)})}};
 // Kevin, front row centre. o.sn: 0 rest, >0 'aaah' (head back), -1 'choo'
 const kAt=(t,f,o={})=>{K.place(o.x??0,0,o.z??0,o.ry??0);K.idle(t);const p=puff(t);K.f(f);kMark.visible=badge.visible=true;
  KSKIN.color.copy(SK0).lerp(PURP,cl(p*1.1));if(p>.02){K.body.scale.set(1+.22*p,1+.06*p,1+.3*p);K.head.scale.setScalar(1+.18*p);cheeks.forEach(c=>{c.visible=true;c.scale.setScalar(.4+.9*Math.min(p,.9))})}else K.head.scale.setScalar(1);
  if(o.sn>0){K.head.rotation.x=-.4*o.sn;K.body.rotation.x=-.12*o.sn}if(o.sn<0){K.head.rotation.x=.45;K.body.rotation.x=.35}
  if(p>.3&&t<tS)shake(K,t,p*.6);aim(K.aL,-.05,-1,0);aim(K.aR,.05,-1,0)};
 const gmAt=(t,f)=>{GM.place(-2.3,0,0,.12);GM.idle(t);GM.f(f);aim(GM.aL,-.05,-1,0);aim(GM.aR,.05,-1,0)};
 const liAt=(t,f)=>{LI.place(2.3,0,0,-.12);LI.idle(t);LI.f(f);aim(LI.aL,-.05,-1,0);aim(LI.aR,.05,-1,0)};
 const dAt=(t,f,o={})=>{D.place(o.x??DP[0],0,o.z??DP[1],o.ry??PI);D.idle(t);D.f(f);const up=o.up??1;aim(D.aL,lerp(-.1,-.25,up),lerp(-1,1,up),lerp(0,-.1,up));aim(D.aR,.1,-1,-.3)};
 // front row after the sneeze: Linda flies into the bin, Grandma lands on the Fridge, the duck flies back
 const LIARC=u=>[lerp(2.3,BINP[0],u),Math.max(lerp(0,-.95,u),lerp(0,-.95,u)+7*sin(PI*u)),lerp(0,BINP[1],u)];
 const GMTOP=[FP[0],2.15,FP[1]+.1];
 const frontBlown=(t,o={})=>{const a=t-tS-.04;
  {const u=ss(cl(a/.75));if(u<1){LI.place(...LIARC(u),-.12);LI.g.rotation.set(0,0,-u*2*PI);armsUp(LI,1);LI.f({open:1,wide:1,brow:-1})}else{LI.place(BINP[0],-.95,BINP[1],-.4);armsUp(LI,.6);LI.f(o.li||{mood:'flat',wide:.8,brow:-.3})}}
  {const u=ss(cl(a/.7));if(u<1){GM.place(lerp(-2.3,GMTOP[0],u),lerp(0,GMTOP[1],u)+5*sin(PI*u),lerp(0,GMTOP[2],u),.12+u*.4);GM.g.rotation.z=u*2*PI;armsUp(GM,1);GM.f({open:.6,mood:'smile',wide:.8,brow:.6})}else{GM.place(...GMTOP,.5);sit(GM);armsUp(GM,.5+.2*sin(t*3));GM.f({mood:'smile',brow:.8,look:[.3,0]})}}
  {const b=cl(a,0,.66);if(o.duckUp){}else{D.place(DP[0]+.6*b,Math.max(0,9*b-14*b*b),DP[1]+13*b,PI);D.g.rotation.x=-cl(b/.66)*PI/2;armsUp(D,1);D.f({open:1,wide:1,brow:-1})}
   feathers.visible=a<3;feathers.children.forEach((f,i)=>{const an=i*2.3,r=.5+a*1.4;f.position.set(DP[0]+cos(an)*r,Math.max(.05,5-a*1.6+sin(a*3+i)*.4),DP[1]+6*cl(a/.66)+sin(an)*r);f.rotation.set(a*3+i,a*2,a*4+i)})}};
 const kHook=t=>{const a=t-L.c5.start+.3;if(a<0)return;hook.visible=true;const k=ss(cl(a/.6));const n=K.head.localToWorld(V(0,-.1,0));hook.position.set(lerp(n.x+9,n.x+.05,k),n.y+.6,n.z-.1)};
 const WIDE=(t,sh=0,u=0)=>st.look([0,9,31-u],[0,4.2,-3],50,0,sh,t);
 const KC=(t,d=1,sh=0,dy=0)=>st.look([.55*d,4.85+dy,7.4*d],[0,3.95+dy*.6,0],38,0,sh,t);
 const PHOTO=(zoom=0)=>st.look([0,lerp(5.6,4.7,zoom),24],[0,lerp(5.4,4.25,zoom),lerp(-4,0,zoom)],lerp(48,11,zoom),.17*(1-zoom*.6),0,0);
 const DC=(t,sh=0)=>st.look([.4,4.85,9.4],[1.9,3.65,15.6],38,0,sh,t);
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 // the photo: everything frozen at tP, seen through the flying camera, inside a white polaroid frame
 const photoScene=()=>{world(tP);pose(tP);kAt(tP,{open:1,blink:1,mood:'grit',brow:-1},{sn:-1});K.head.rotation.x=.12;K.body.rotation.x=.12;frontBlown(tP);D.g.visible=false;camB.visible=false;feathers.visible=false;ring.visible=false;puffs.visible=false};
 const polaroid=(lbl,rot=.03)=>{const x=st.x;x.save();x.fillStyle='#fbfaf4';x.fillRect(0,0,st.W,70);x.fillRect(0,0,70,st.H);x.fillRect(st.W-70,0,70,st.H);x.fillRect(0,st.H-300,st.W,300);x.strokeStyle='#d9d4c4';x.lineWidth=6;x.strokeRect(70,70,st.W-140,st.H-370);x.restore();st.text(lbl,st.H-170,72,'#1c2440',{stroke:'#fbfaf4',rot:-rot})};
 // ---------- shots
 const shot={
 a1(t,u){world(t);pose(t);kAt(t,{mood:'smile',brow:.3,wide:.7,look:[0,0]});gmAt(t,{mood:'smile',brow:.8,wide:.4});liAt(t,{mood:'smile',wide:1,brow:.3});dAt(t,{mood:'flat',brow:.6,look:[0,-.2]},{up:1});
  // the hook
  if(t>=tHook-.05&&t<L.a2.start){hook.visible=true;let n;if(t<tYank){const k=ss(cl((t-tHook)/.42));n=V(lerp(GX+11,GX+.05,k),TH(3)+4.1,TZ(3)+.75)}else{const r=play(gD[1],t);n=V(r[0]+.05,r[1]-.55,r[2]+.75)}hook.position.set(n.x,n.y+.95,n.z)}
  const pn=ss(cl((t-tHook+.3)/.6))*(1-ss(cl((t-tYank-.5)/.8)));const sh=t>tYank&&t<tYank+.3?.05:0;
  st.look([lerp(0,2.6,pn),lerp(9,9.4,pn),lerp(31,22,pn)-u*.4],[lerp(0,4.2,pn),lerp(4.2,6.4,pn),lerp(-3,-6,pn)],lerp(50,42,pn),0,sh,t);
  ov.push(()=>{if(t>F0+.05&&t<tYank+.2)lab('BLINKED',[GX,9.6,TZ(3)],40,'#ff5a4d');if(t>tYank-.05&&t<tYank+.6)big('YOINK!','#ffd92e',back((t-tYank+.05)/.12),760,-.1,150);if(t>tYank+.7)lab('THE DUCK (PHOTOGRAPHER)',[DP[0],6.4,DP[1]],30,'#ffe14d')})},
 a2(t,u){world(t);pose(t);kAt(t,{open:m('a2',t),mood:'grit',brow:-.3,wide:.5,look:[0,0]});K.talk(t,m('a2',t)*.3);gmAt(t,{mood:'smile',brow:.8,wide:.4});liAt(t,{mood:'flat',wide:1,brow:-.4,look:[-.4,0]});
  KC(t,1.18-u*.03,0,.4);ov.push(()=>{if(t>word('a2',9)-.05)lab('(REAL THING. 1 IN 4 PEOPLE.)',[0,7.6,0],34,'#ffffff')})},
 a3(t,u){world(t);pose(t);kAt(t,{mood:'flat',wide:.8,brow:-.4});dAt(t,{open:m('a3',t),mood:'flat',brow:.4,look:[0,-.1]},{up:1});D.talk(t,m('a3',t)*.2);aim(D.aL,-.25,1,-.1);DC(t);
  ov.push(()=>lab('FLASH',[DP[0]-1.3,8.3,DP[1]-.4],30,'#ffffff'))},
 h1(t,u){world(t);pose(t,{h:'h1'});kAt(t,{open:sayHuss(t,'h1'),wide:.8,brow:-.4});gmAt(t,{open:sayHuss(t,'h1'),mood:'smile',brow:.8});liAt(t,{open:sayHuss(t,'h1'),wide:1});dAt(t,{mood:'flat',brow:.4},{up:1});WIDE(t,.03*beat('h1',t),u*2);
  ov.push(()=>{if(t>F1-.02)big('TEST FLASH','#ffffff',back((t-F1)/.1),760,-.08,120)})},
 a4(t,u){world(t);pose(t);const sn=m('a4',t)>.05?.6+.4*m('a4',t):.3;kAt(t,{open:.35+m('a4',t)*.6,blink:u>.08&&sin(t*40)>.3?1:0,mood:'flat',brow:-.6,wide:.2,look:[0,.5]},{sn});gmAt(t,{mood:'smile',brow:.8});liAt(t,{mood:'flat',wide:1,brow:-1,look:[-.8,0]});
  KC(t,.92,.02,.25);ov.push(()=>{lab('(OH NO)',[0,7.3,0],44,'#ffd92e')})},
 a5(t,u){world(t);pose(t);kAt(t,{mood:'flat',wide:.4,brow:-.4,look:[.6,0]},{sn:.25});gmAt(t,{mood:'smile',brow:.8});liAt(t,{open:m('a5',t),mood:'grit',wide:1,brow:-1,look:[-.7,0]});LI.talk(t,m('a5',t)*.15);LI.head.rotation.y=-.35;
  st.look([2.95,4.75,7.0],[2.25,3.95,0],38,0,0,t);ov.push(()=>{if(t>word('a5',5))lab('BLINKS SINCE TUESDAY: 0',[2.3,7.0,0],34,'#ff8f7a');const tw=word('a5',3);if(t>tw-.05&&t<tw+.7)big('DARE','#ff5a4d',back((t-tw+.05)/.12),1130,-.1,170)})},
 a6(t,u){world(t);pose(t);kAt(t,{open:m('a6',t),mood:'grit',brow:-.8,wide:.8,look:[.7,0]},{sn:.2});K.talk(t,m('a6',t)*.35);K.head.rotation.y=.3;gmAt(t,{mood:'smile',brow:.8});liAt(t,{mood:'grit',wide:1,brow:-1,look:[-.7,0]});LI.head.rotation.y=-.35;
  st.look([-1.0,4.9,8.4],[.6,3.95,0],38,0,0,t);ov.push(()=>{if(t>word('a6',8)-.05)lab('(IT IS)',[1.5,7.2,0],40,'#ffd92e')})},
 a7(t,u){world(t);pose(t);kAt(t,{mood:'flat',wide:.5,brow:-.4,look:[-.6,0]},{sn:.2});K.head.rotation.y=-.3;gmAt(t,{open:m('a7',t),mood:'smile',brow:.9,look:[.6,0]});GM.talk(t,m('a7',t)*.2);GM.head.rotation.y=.35;
  st.look([-2.95,4.7,7.0],[-2.25,3.85,0],38,0,0,t)},
 a8(t,u){world(t);pose(t);kAt(t,{open:m('a8',t)*.6,mood:'grit',brow:-1,wide:1,look:[-.5,0]});K.head.rotation.y=-.2;gmAt(t,{mood:'smile',brow:.9,look:[.6,0]});
  KC(t,1.1,0,.35);const tw=word('a8',4);const p=t>tw-.05?back((t-tw+.05)/.12):0;ov.push(()=>{if(p>0)big('PURPLE','#c58bff',p,1130,-.1,170)})},
 a9(t,u){world(t);pose(t);kAt(t,{mood:'grit',brow:-1,wide:1,look:[-.3,0]});gmAt(t,{open:m('a9',t),mood:'smile',brow:.9,look:[.7,0]});GM.talk(t,m('a9',t)*.2);GM.head.rotation.y=.35;aim(GM.aR,.45,-.75,.35);
  st.look([-1.2,5.0,11.2],[-1.2,3.85,0],38,0,0,t)},
 b1(t,u){world(t);pose(t);kAt(t,{mood:'grit',brow:-1,wide:1});dAt(t,{open:m('b1',t),mood:'smile',brow:.4,look:[0,-.1]},{up:1});D.talk(t,m('b1',t)*.2);aim(D.aL,-.25,1,-.1);D.aR.rotation.x=-1.2;DC(t);
  ov.push(()=>{const n=t<word('b1',3)?'3':'2';if(t>word('b1',2))big(n,'#ffd92e',back((t-(n=='3'?word('b1',2):word('b1',3)))/.1),560,0,220)})},
 h2(t,u){world(t);pose(t,{h:'h2',shake:1});kAt(t,{mood:'grit',brow:-1,wide:1});gmAt(t,{open:sayHuss(t,'h2'),mood:'smile',brow:.8});liAt(t,{open:sayHuss(t,'h2'),wide:1});dAt(t,{mood:'flat',brow:.4},{up:1});WIDE(t,.03*beat('h2',t),8+u*3);
  ov.push(()=>{if(t>F2-.02)big('FLASH','#ffffff',back((t-F2)/.1),760,-.08,140);lab('KEVIN (HOLDING IT)',[0,7.6,0],30,'#ffffff')})},
 b2(t,u){world(t);pose(t,{shake:1});const k=m('b2',t);kAt(t,{open:.3+k*.7,blink:sin(t*30)>.4?1:0,mood:'flat',brow:-1,wide:.3,look:[0,.6]},{sn:.5+.5*k});gmAt(t,{mood:'smile',brow:.8});liAt(t,{mood:'grit',wide:1,brow:-1,look:[-.8,0]});
  KC(t,1.35-u*.12,.03+.04*u,.7)},
 b3(t,u){world(t);pose(t);const a=t-tS;kAt(t,a<0?{open:.6,blink:1,mood:'flat',brow:-1}:{open:a<.5?1:.4,blink:a<.6?1:0,mood:'grit',brow:-1,wide:a<.6?0:1},{sn:a<0?1:-1});
  if(a<0){gmAt(t,{mood:'smile',brow:.8});liAt(t,{mood:'grit',wide:1,brow:-1});dAt(t,{mood:'flat',brow:.4},{up:1})}else frontBlown(t);
  const sh=a>0?.25*Math.exp(-a*2.5):.03;if(a<0)KC(t,1.25,sh,.7);else st.look([0,lerp(8,10,ss(cl(a/1.4))),lerp(30,36,ss(cl(a/1.4)))],[0,lerp(4.5,5.5,ss(cl(a/1.4))),lerp(-3,-8,ss(cl(a/1.4)))],52,0,sh,t);
  ov.push(()=>{if(a>-.02&&a<1.0)big('ACHOO!','#ffffff',back((a+.02)/.12)*1.15,1000,-.08,190);if(t>tP-.02&&t<tP+.5)lab('(THE CAMERA WENT OFF)',[0,12,-4],38,'#ffd92e')})},
 c1(t,u){photoScene();PHOTO(ss(cl((u-.2)/3))*.08);ov.push(()=>{polaroid('TAKE 41,228');if(t>word('c1',2))lab('EYES: OPEN',[0,13,-7],46,'#7ef0b0')})},
 c2(t,u){world(t);pose(t);frontBlown(t);kAt(t,{open:m('c2',t),mood:'smile',brow:1,wide:1,look:[0,.2]},{});K.talk(t,m('c2',t)*.4);armsUp(K,.8+.15*sin(t*14));
  KC(t,1.2,0,.6);ov.push(()=>lab('(THE TOWN IS BEHIND HIM. FAR BEHIND.)',[0,7.2,0],30,'#ffffff'))},
 c3(t,u){world(t);pose(t);const tb=word('c3',3);const bl=t>tb&&t<tb+.55;frontBlown(t,{li:{open:m('c3',t),mood:'smile',brow:1,blink:bl?1:0,wide:bl?0:.8}});LI.talk(t,m('c3',t)*.15);kAt(t,{mood:'smile',brow:.6});
  st.look([BINP[0]-1.4,4.5,BINP[1]+7.2],[BINP[0]-.1,3.05,BINP[1]],38,0,0,t);ov.push(()=>{if(bl)lab('(BLINK)',[BINP[0],6.6,BINP[1]],50,'#ff8f7a')})},
 c4(t,u){photoScene();const z=ss(cl((t-word('c4',1))/.7));PHOTO(z);ov.push(()=>{polaroid('TAKE 41,228');if(z>.8){const[X,Y_]=scr([0,4.55,.6]);const x=st.x;x.save();x.strokeStyle='#ff2a2a';x.lineWidth=16;x.beginPath();x.ellipse(X,Y_,330,380,.1,0,2*PI);x.stroke();x.restore();lab('(MID-SNEEZE)',[0,1.6,0],60,'#ff5a4d')}})},
 c5(t,u){world(t);pose(t);frontBlown(t);kAt(t,{open:m('c5',t)*.5,mood:'flat',brow:-.2,wide:.3,look:[0,0]});K.g.updateMatrixWorld(true);kHook(t);KC(t,1.0,0,.4)},
 d1(t,u){world(t);pose(t);frontBlown(t,{duckUp:1});kAt(t,{mood:'flat',wide:.3});dAt(t,{open:m('d1',t),mood:'flat',brow:.7,look:[0,-.1]},{x:1.4,z:DP[1]+1,up:1});D.talk(t,m('d1',t)*.2);aim(D.aL,-.25,1,-.1);feathers.visible=false;
  st.look([0,4.85,DP[1]-5.6],[1.4,3.65,DP[1]+1],38,0,0,t);ov.push(()=>{lab('(NEW CAMERA)',[2.2,7.0,DP[1]+1],30,'#ffffff')})},
 h3(t,u){world(t);pose(t);frontBlown(t,{duckUp:1});kAt(t,{mood:'flat',wide:.3,brow:-.2});K.g.updateMatrixWorld(true);kHook(t);dAt(t,{mood:'flat',brow:.4},{x:1.4,z:DP[1]+1,up:1});feathers.visible=false;WIDE(t,.02*beat('h3',t),4);
  ov.push(()=>{lab('(WEAKLY)',[0,3,-14],40,'#ffffff');if(t>F3-.02)big('FLASH','#ffffff',back((t-F3)/.1),760,-.08,140)})},
 d2(t,u){world(t);pose(t);frontBlown(t,{duckUp:1});const k=m('d2',t);kAt(t,{open:.3+k*.7,blink:sin(t*30)>.4?1:0,mood:'flat',brow:-1,wide:.3,look:[0,.6]},{sn:.5+.5*k});K.g.updateMatrixWorld(true);kHook(t);KC(t,.95-u*.1,.03,.3)}};
 shot.h3a=shot.h3;
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const left=t=>{if(t<tYank)return['TAKE','41,226',Y];if(t<tS)return['TAKE','41,227',Y];if(t<L.c1.start)return['TAKE','41,228',Y];if(t<word('c4',1))return['EYES OPEN','ALL!',G_];if(t<L.d1.start)return['EYES OPEN','ALL - 1',R_];return['TAKE','41,229',Y]};
 const right=t=>{const S='SNEEZE';
  if(t<tYank)return['GREG2','BLINKED',R_];if(t<word('a2',9))return['GREG2','HOOKED',R_];if(t<F1)return[S,'5%',G_];if(t<L.a5.start)return[S,'60%',Y];if(t<L.a7.start)return[S,'80%',Y];if(t<word('a7',2))return[S,'90%',R_];
  if(t<L.a8.start)return[S,'200%',R_];if(t<L.b1.start)return[S,'400%',R_];if(t<F2)return[S,'500%',R_];if(t<tS)return[S,'999%',R_];if(t<L.c1.start)return[S,'ACHOO',R_];if(t<word('c4',1))return['KEVIN','A HERO?',G_];if(t<L.c5.start)return['KEVIN','BLINKED',R_];if(t<F3)return['KEVIN','HOOKED',R_];return[S,'60%',Y]};
 const chg=[tYank,word('a2',9),F1,L.a5.start,L.a7.start,word('a7',2),L.a8.start,L.b1.start,F2,tS,L.c1.start,word('c4',1),L.c5.start,L.d1.start,F3];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  const fk=flashK(t);if(id!='c1'&&id!='c4')st.flash(Math.min(.92,fk*1.05));
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={c1:1560,c4:1560,a1:1500,h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
