import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put,studs}=W;
// town14: In this town, if someone tells a joke, you have to laugh in two seconds, or the floor eats you.
// Kevin (lives in a burning pile since town12, got the job in town13) asks his boss Mr. Fridge for a raise: "I live in a fire."
// The duck rules it a joke, the Fridge has to laugh. Kevin's real life is so bad the whole town laughs for free. The Fridge makes him the town's comedian.
// On stage Kevin does the chicken joke. Nobody can laugh. "Technically, that's a joke." The floor eats the whole audience. The Fridge, too wide, is stuck: "You're fired."
// Kevin fake-laughs ("Good one, sir!"). Duck: your chicken was a joke and YOU didn't laugh. Gulp. Underground, Linda: "Why don't eggs tell jokes?" Loop.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const LZ=40,FZ=-2.4,SZ=-80,SH=1.4,UZ=150,KS=[-3.7,0,.9],PX=-11,PZ=-6;
 const tGA=word('a1',18),tJ=word('a4',3),tSafe=word('a5',0)+.15,tGB=L.c3.end+.04,tGC=L.e1.end+.05,tU=tGC+.45;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=(i)=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const LI=mk(2),GR=mk(8);
 const BG=[mk(9),mk(4),mk(10)];// frame-1 onlookers
 // office street townies (laugh in h2)
 const TWI=[0,1,3,5,6,7,11,12,13,9];const TW=TWI.map(mk);
 const TWP=[[9.2,13],[-9.2,13],[9.2,6],[-9.2,7.5],[9.2,-2],[9.2,-9],[-6.6,-15],[9.2,-16],[-9.2,19],[9.2,19]];
 // audience: 4 rows of 5 seats. Fridge stands at the front-left seat, duck at the front-right.
 const SEAT=[];for(let r=0;r<4;r++)for(let i=0;i<5;i++)SEAT.push([-6+i*3,SZ+7+r*3.5]);
 const AI=[0,1,3,4,5,6,7,10,11,12,13,9,0,1,3,4];// 16 townies + Linda + Grandma
 const AUD=[];let ai=0;SEAT.forEach((p,i)=>{if(i==0||i==4)return;const c=i==6?LI:i==8?GM:mk(AI[ai++%AI.length]);AUD.push({c,p,i})});
 const BACK=[];for(let r=0;r<2;r++)for(let i=0;i<7;i++){const c=mk([1,4,6,10,12,0,5,11,13,3,7,9,1,4][(r*7+i)]);BACK.push({c,p:[-7.5+i*2.5+(r?1.25:0),SZ+21.5+r*3.5]})}
 const C=[K,GM,D,F,BF,LI,GR,...BG,...TW,...AUD.filter(a=>a.c!==LI&&a.c!==GM).map(a=>a.c),...BACK.map(b=>b.c)];
 // ---------- the Fridge: door blown off in town13, dark inside, soot, Baby Fridge inside
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});
 const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);inside.receiveShadow=false;F.body.add(inside);
 {const R=rng(9);for(let i=0;i<9;i++){const b=ball(.14+R()*.13,0x1a1a20,{roughness:1},10);b.scale.z=.25;b.position.set((R()-.5)*2.3,1.0+R()*2.4,.9);F.body.add(b)}}
 F.body.add(BF.g);BF.g.position.set(0,1.22,.5);BF.g.scale.setScalar(.42);
 // ---------- props
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('NEW GUY',.8,.36,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:110});badge.position.set(-.55,.55,.56);K.tor.add(badge);
 const paddle=G(at(cyl(.07,.07,1.6,0x9a6a3c,8),0,.8,0),at(cyl(.85,.85,.12,0x1fb36b,28),0,2.1,0,PI/2,0,0));const pT=sign('JOKE',1.3,.6,{bg:'#1fb36b',fg:'#ffffff',border:'#1fb36b',size:150});pT.position.set(0,2.1,.08);paddle.add(pT);
 paddle.position.set(0,-1.8,.2);paddle.rotation.x=PI;D.aR.add(paddle);
 const holdPad=(u)=>{aim(D.aR,lerp(.15,.06,u),lerp(-.3,1,u),lerp(1,.12,u));paddle.rotation.set(PI,0,0)};
 const mic=add(G(at(cyl(.05,.05,3.4,0x24262e,8),0,1.7,0),at(cyl(.5,.6,.1,0x24262e,16),0,.05,0),at(box(.32,.55,.32,0x15151c,.12),0,3.55,.1,.35,0,0)));
 const chairM=()=>G(at(box(1.8,.3,1.8,0x2f6fd0,.08),0,1.25,0),at(box(1.8,2,.3,0x2f6fd0,.08),0,2.3,.85),...[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]].map(([x,z])=>at(box(.18,1.1,.18,0x24262e,.02),x,.55,z)));
 const desk=add(G(at(box(5,.25,2.2,0x9a6a3c,.05),0,2.5,0),at(box(.25,2.4,2,0x7a4a2c,.04),-2.35,1.2,0),at(box(.25,2.4,2,0x7a4a2c,.04),2.35,1.2,0),at(box(4.5,1.6,.15,0x7a4a2c,.03),0,1.6,-1)));
 const plate=sign('MR. FRIDGE\nHEAD OF JOBS',1.9,.6,{bg:'#f2d48a',fg:'#4a2c18',border:'#4a2c18',size:90});plate.position.set(.6,2.95,.75);desk.add(plate);
 desk.add(at(box(1.2,.06,.9,0xffffff,.01),-1.2,2.66,0,0,.3,0));
 const jar=G(at(cyl(.4,.4,.8,0xbfe8ff,16,{transparent:true,opacity:.6}),0,.4,0),at(cyl(.25,.25,.05,0x2fa07a,10),0,.15,0));jar.position.set(-1.6,2.62,.3);desk.add(jar);
 const jarS=sign('RAISES',.7,.25,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:110});jarS.position.set(-1.6,3.2,.72);desk.add(jarS);
 const lawS=add(sign('LAUGH = HUSS!\n(2 SECONDS)',4.2,2.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));
 const floorS=add(sign('THE FLOOR\nIS HUNGRY',3.6,2,{bg:'#ffffff',fg:'#d11f33',border:'#1c2440',size:90,post:true}));
 const jokeS=add(sign('JOKES TOLD TODAY: 9\nPEOPLE EATEN: 9',4.4,1.6,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:70,post:true}));
 const officeS=add(sign('OFFICE\n(OUTSIDE)',3,1.6,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:90,post:true}));
 // trapdoors: grey square flaps over a black pit. open(k) swings the two flaps down.
 const PITM=new T.MeshBasicMaterial({color:0x020203}),TDM=W.mat(0x7a7f8c,{roughness:.8}),TDE=W.mat(0x4a4f5c,{roughness:.8});
 const trap=(w=2.6)=>{const g=G();const pit=at(box(w,.02,w,PITM,0),0,.04,0);pit.receiveShadow=false;g.add(pit);g.fl=[-1,1].map(s=>{const p=G();p.position.set(s*w/2,.07,0);const f=at(box(w/2-.02,.06,w-.04,TDM,.01),-s*w/4,0,0);const e=at(box(.08,.07,w-.2,TDE,0),-s*(w/2-.12),.01,0);p.add(f,e);g.add(p);return{p,s}});
  g.open=k=>{for(const{p,s}of g.fl)p.rotation.z=s*1.75*k;return g};g.open(0);return add(g)};
 const tA=trap(3.2);
 const streetTraps=[[-3.2,LZ-4],[4.6,LZ-7],[-4.6,LZ+4.5],[5,LZ+5.2]].map(p=>{const g=trap(2.4);g.p=p;return g});
 // the pile (since town12), Grandma, her pan and the burning sleeping bag
 const FM=[0xff3b1f,0xff7a1a,0xffc21a].map(c=>W.mat(c,{emissive:c,emissiveIntensity:1.1,roughness:1}));
 const fire=(pts,sz=1)=>{const g=G();g.f=pts.map(([x,y,z],i)=>{const c=new T.Mesh(new T.ConeGeometry(.55*sz,1.6*sz,7),FM[i%3]);c.position.set(x,y,z);c.castShadow=false;g.add(c);return{c,x,y,z,ph:i*1.7,fr:7+i%5}});
  g.run=(t,k=1)=>{for(const o of g.f){const h=k*(.75+.35*sin(t*o.fr+o.ph)+.15*sin(t*23+o.ph*3));o.c.scale.set(k*(.9+.2*sin(t*9+o.ph)),Math.max(.05,h),k*(.9+.2*sin(t*9+o.ph)));o.c.position.y=o.y+.8*sz*h;o.c.rotation.z=.15*sin(t*6+o.ph)}};return add(g)};
 const smoke=(x,z,y0,n=22)=>{const g=G();for(let i=0;i<n;i++){const b=ball(1,i%2?0x55555c:0x6a6a72,{roughness:1},10);b.castShadow=false;g.add(b)}g.run=(t,k=1)=>g.children.forEach((b,i)=>{const u=((t*.22+i/n)%1+1)%1;b.position.set(x+3*sin(i*2.1+t*.4)*u-4*u,y0+u*34,z-2*u);b.scale.setScalar(k*(1.2+u*4.5))});return add(g)};
 const pile=add(G());{const R=rng(41),PC=[0xd8352a,0x8e44ad,0x27b3c4,0xf2b92c,0x1fb36b,0x3a7bd5,0xff6fa8,0xe0602a];let n=0;
  for(const[r,y,c]of[[4.0,.8,10],[3.0,2.1,8],[1.9,3.3,6],[.9,4.2,3]])for(let i=0;i<c;i++){const a=i/c*2*PI+R(),col=PC[n%8],k=n%4;n++;const g=k==0?G(at(box(4,.9,1.8,col,.2),0,0,0),at(box(4,1.3,.5,col,.2),0,.6,-.65)):k==1?G(studs(1.5,1.3,1.5,0xc9975a)):k==2?G(at(box(2.2,4,1.2,0x9a6a3c,.08),0,0,0)):G(at(box(3,.3,2,col,.06),0,.5,0));g.position.set(PX+cos(a)*r,y,PZ+sin(a)*r*.8);g.rotation.set((R()-.5)*.5,R()*6,(R()-.5)*.5);pile.add(g)}}
 const pfire=fire((()=>{const R=rng(3),o=[];for(let i=0;i<26;i++){const a=R()*2*PI,r=R()*4.2;o.push([PX+cos(a)*r,Math.max(.4,5.4*(1-r/4.8))+R()*.6,PZ+sin(a)*r*.8])}return o})(),1.3);
 const psmoke=smoke(PX,PZ-2,7);
 const pileS=add(sign("KEVIN'S PILE\n(STILL ON FIRE)",3.8,1.8,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 const GMP=[-7.6,0,-1.0],BAGP=[-6.9,0,1.6];
 const bag=add(G(at(box(1.5,.55,3.4,0x3a7bd5,.25),0,.28,0),at(box(1.4,.5,.9,0xf4f4f6,.22),0,.45,-1.3)));
 const bagS=sign("KEVIN'S BED",1.8,.6,{bg:'#ffffff',fg:'#3a7bd5',border:'#3a7bd5',size:100});bagS.position.set(0,1.0,1.75);bagS.rotation.x=-.3;bag.add(bagS);
 const bfire=fire([[0,.4,.6],[.4,.4,-.2],[-.4,.4,.2],[.1,.4,-.8],[-.2,.4,1.1]],.8);bfire.removeFromParent();P.pop();bag.add(bfire);
 const pan=G(at(cyl(.75,.65,.3,0x2a2d36,20),0,0,0),at(box(.25,.12,1.6,0x2a2d36,.04),0,0,-1.1),at(cyl(.62,.62,.06,0xa8642c,16),0,.16,0));pan.position.set(0,-2.0,.9);pan.rotation.x=-PI/2;GM.aL.add(pan);
 const egg=G(at(cyl(.45,.45,.04,0xffffff,16),0,0,0),at(ball(.2,0xffc21a),0,.06,0));egg.position.set(0,.2,0);pan.add(egg);
 // stage
 const stage=add(G());{stage.add(at(box(16,SH,7.4,0x5a3a22,.06),0,SH/2,SZ),at(box(16.2,.12,7.6,0x7a4a2c,.03),0,SH+.02,SZ));
  const red=W.mat(0xb3122a,{roughness:.9});for(let i=0;i<14;i++)stage.add(at(box(1.3,11,.5,red,.3),-8.5+i*1.31,5.5,SZ-3.6+(i%2)*.2));
  for(const s of[-1,1])stage.add(at(box(2.4,11,.9,red,.3),s*8.6,5.5,SZ+3.2));stage.add(at(box(19.6,1.6,.9,red,.3),0,11,SZ+3.2),at(box(19.6,.3,1,0xf2b92c,.1),0,10.1,SZ+3.25))}
 const banner=sign('TONIGHT: KEVIN!\nLIVE! (IN A FIRE)',8.4,2.2,{bg:'#ffd92e',fg:'#b3122a',border:'#15151c',size:90});banner.position.set(0,8.4,SZ-3.1);stage.add(banner);
 const neon=sign('LAUGH\nOR ELSE',3.2,1.6,{bg:'#15151c',fg:'#ff3b5c',border:'#ff3b5c',size:110});neon.position.set(6,5.6,SZ-3.1);stage.add(neon);
 const drink=sign('2-DRINK\nMINIMUM\n(MILK)',2.4,1.6,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80});drink.position.set(-6,5.4,SZ-3.1);stage.add(drink);
 const spotM=new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.16,depthWrite:false});const spot=add(new T.Mesh(new T.CylinderGeometry(.6,2.6,13,24,1,true),spotM));
 const seatT=SEAT.map((p,i)=>{const g=trap(2.6);return g});const backT=BACK.map(()=>trap(2.2));const chairs=SEAT.map(()=>add(chairM()));
 const stT=trap(2.2),stT2=trap(2.2);// stage trapdoors (Kevin's, the duck's)
 // underground
 const UG=add(G(W.room({wall:'#3b3554',wall2:'#332e4a',tile:false,floor:'#4f4866',floor2:'#443e5a',w:24,h:14,d:18})));UG.position.set(0,0,UZ);
 const ugS=sign('DOWN HERE\n(PEOPLE WHO\nDID NOT LAUGH)',5,2.8,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80});ugS.position.set(-5.5,7,-8.8);UG.add(ugS);
 const ugS2=sign('POPULATION:\n2,418',3.4,1.6,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});ugS2.position.set(6,7.6,-8.8);UG.add(ugS2);
 const crate=at(studs(1.8,1.3,1.6,0xc9975a),-7.2,.65,-3);UG.add(crate);const gS=sign('DAY 1\n(EGG JOKE)',1.6,.9,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:90});gS.position.set(-7.2,.72,-2.15);UG.add(gS);
 const shaft=add(new T.Mesh(new T.CylinderGeometry(1.4,2.6,15,24,1,true),new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.14,depthWrite:false})));shaft.position.set(0,7.5,UZ);
 const ugLight=new T.PointLight(0xfff0d0,60,30,1.6);ugLight.position.set(0,10,UZ+2);
 // ---------- physics A (frame 1): Greg2 drops through the trapdoor
 const SA=new Sim(RAPIER,.7);SA.w.removeCollider(SA.ground,false);const RA=rng(5);const H1=[1.4,0,LZ];
 const gD=SA.doll([H1[0],.05,H1[2]],[0,0,0]);gD.forEach(b=>b.setGravityScale(0,true));
 SA.run(L.a2.start+.2,s=>{const t=s;if(!SA.go&&t>=tGA+.05){SA.go=1;gD.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:0,y:4.5,z:0},true);b.setAngvel({x:(RA()-.5)*3,y:4,z:(RA()-.5)*3},true)})}});
 // ---------- physics B (c3): the floor eats the whole audience (dolls start facing the stage, -z)
 const SB=new Sim(RAPIER,.7);SB.w.removeCollider(SB.ground,false);const RB=rng(21);
 const turn=(d,cx,cz)=>{d.forEach(b=>{const p=b.translation();b.setTranslation({x:2*cx-p.x,y:p.y,z:2*cz-p.z},true);b.setRotation({x:0,y:1,z:0,w:0},true);b.collider(0).setCollisionGroups(0x00020000);b.setGravityScale(0,true)});return d};
 AUD.forEach(a=>{a.d=turn(SB.doll([a.p[0],.05,a.p[1]],[0,0,0]),a.p[0],a.p[1]);a.dl=RB()*.12});
 const tB0=tGB-.1;
 SB.run(3,s=>{const t=tB0+s;AUD.forEach(a=>{if(!a.go&&t>=tGB+a.dl){a.go=1;a.d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:(RB()-.5)*2,y:5+RB()*3,z:(RB()-.5)*2},true);b.setAngvel({x:(RB()-.5)*7,y:(RB()-.5)*5,z:(RB()-.5)*7},true)})}})});
 // ---------- physics C: the heap in the underground, then Kevin lands on it
 const SC=new Sim(RAPIER,.8),RC=rng(13);const HEAP=AUD.filter(a=>a.c!==LI).slice(0,13);
 HEAP.forEach((a,i)=>{a.h=SC.doll([(RC()-.5)*5-1,6+i*5.8,UZ-2+(RC()-.5)*3],[0,-2,0],{w:[(RC()-.5)*3,(RC()-.5)*3,(RC()-.5)*3]})});
 const kU=SC.doll([60,-100,UZ],[0,0,0]);kU.forEach(b=>b.setGravityScale(0,true));
 // invisible walls keep the heap in the room
 for(const[x,z,w,d]of[[-12.5,UZ,.5,18],[12.5,UZ,.5,18],[0,UZ-9.3,24,.5],[0,UZ+7,24,.5]])SC.w.createCollider(RAPIER.ColliderDesc.cuboid(w/2,10,d/2).setTranslation(x,10,z));
 const tC0=tGB;
 SC.run(TM.dur-tC0+.2,s=>{const t=tC0+s;if(!SC.k1&&t>=tU-.15){SC.k1=1;kU.forEach((b,i)=>{const o=b.translation();b.setTranslation({x:o.x-60-.3,y:o.y+100+11.5,z:o.z+.6},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:0,y:-6,z:0},true);b.setAngvel({x:1.5,y:.5,z:-1},true)})}});
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0);c.g.scale.setScalar(1)}
  BF.g.visible=true;BF.g.scale.setScalar(.42);BF.reset();for(const x of[pan,kMark,badge,paddle])x.visible=false;street.visible=true;street.scroll(0);st.light('day');ugLight.visible=false;st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(470,Math.min(st.W-470,X)),max:900})};
 const ov=[];
 const bubble=(X,Y,txt,k=1,tail=-1)=>{const c=st.x;c.save();c.translate(X,Y);c.scale(k,k);c.font='900 54px Inter';c.textAlign='center';c.textBaseline='middle';const Ls=txt.split('\n'),w=Math.max(...Ls.map(l=>c.measureText(l).width))+70,h=Ls.length*64+40;
  c.fillStyle='#0b0b12';c.beginPath();c.roundRect(-w/2-8,-h/2-8,w+16,h+16,44);c.fill();c.beginPath();c.moveTo(tail*w*.25-30,h/2);c.lineTo(tail*w*.25+30,h/2);c.lineTo(tail*w*.42,h/2+70);c.fill();
  c.fillStyle='#ffffff';c.beginPath();c.roundRect(-w/2,-h/2,w,h,38);c.fill();c.beginPath();c.moveTo(tail*w*.25-20,h/2-4);c.lineTo(tail*w*.25+20,h/2-4);c.lineTo(tail*w*.41,h/2+54);c.fill();
  c.fillStyle='#15151c';Ls.forEach((l,i)=>c.fillText(l,0,(i-(Ls.length-1)/2)*64));c.restore()};
 const poster=(X,Y,k)=>{const c=st.x;c.save();c.translate(X,Y);c.rotate(-.06);c.scale(k,k);c.fillStyle='#0b0b12';c.fillRect(-300,-210,600,420);c.fillStyle='#ffd92e';c.fillRect(-286,-196,572,392);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#b3122a';c.font='900 52px Inter';c.fillText('TONIGHT ONLY',0,-140);c.font='900 120px Inter';c.fillText('KEVIN!',0,-40);c.font='900 56px Inter';c.fillStyle='#15151c';c.fillText('LIVE! (IN A FIRE)',0,60);c.font='700 34px Inter';c.fillText('laughing is mandatory',0,130);c.restore()};
 const pop=(t,t0,d=.16)=>lerp(.55,1,back((t-t0)/d));
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 const sit=c=>{c.lL.rotation.x=c.lR.rotation.x=-PI/2;return c};
 const laugh=(c,t,k=1,ph=0)=>{const b=Math.abs(sin(t*15+ph));c.body.rotation.x=-.12*k+.1*k*sin(t*15+ph);c.body.position.y=.12*k*b;aim(c.aL,.35,-.7,.9);aim(c.aR,-.35,-.7,.9);c.aL.rotation.x+=.25*k*sin(t*15+ph);c.aR.rotation.x+=.25*k*sin(t*15+ph);c.f({open:.35+.55*b*k,mood:'smile',brow:.7,wide:.2});return c};
 const shake=(c,t,k=1)=>{c.body.position.x=.05*k*sin(t*80);c.body.rotation.z=.02*k*sin(t*67)};
 const ids=TM.lines.map(l=>l.id);
 // ---------- the world
 const pileW=t=>{pile.visible=true;pfire.visible=true;pfire.run(t,1.1);psmoke.visible=true;psmoke.run(t,1.1);pileS.visible=true;pileS.position.set(PX-1.5,3.2,PZ+4.2);pileS.rotation.y=.4};
 const gmAt=(t,f,o={})=>{GM.place(GMP[0],0,GMP[2],.5);GM.idle(t);GM.f(f);pan.visible=true;aim(GM.aL,.55,.15,.8);bag.visible=true;bag.position.set(...BAGP);bag.rotation.y=.25;bfire.run(t,1);if(o.wave){aim(GM.aR,.9,.8,.1);GM.aR.rotation.z+=.25*sin(t*12)}};
 const town=(t,o={})=>{TW.forEach((c,j)=>{const[x,z]=TWP[j];c.place(x,0,z,Math.sign(x)*-.6);c.idle(t+j);if(o.laugh)laugh(c,t,1,j*1.3);else c.f({mood:'flat',brow:.2,look:[-Math.sign(x)*.4,0]})})};
 const fAt=(t,f,o={})=>{F.place(0,0,FZ,o.ry??-.35);F.idle(t);F.f(f);BF.f({mood:'smile',brow:.5,look:[0,-.5]})};
 const kAt=(t,f,ry=1.9)=>{K.place(KS[0],0,KS[2],ry);K.idle(t);K.f(f);kMark.visible=badge.visible=true};
 const dAt=(t,f,u=0)=>{D.place(3.5,0,1.6,-.9);D.idle(t);D.f(f);paddle.visible=true;holdPad(u)};
 const office=(t,o={})=>{desk.visible=true;desk.position.set(0,0,0);desk.rotation.set(0,0,0);officeS.visible=true;officeS.position.set(5.6,3.4,-3.4);officeS.rotation.y=-.4;
  pileW(t);gmAt(t,{mood:'smile',brow:.6,look:[0,-.6]},o);town(t,o.town||{})};
 const FC=(dx,dy,dz,fov=40,sh=0,t=0)=>st.look([dx,dy,FZ+dz],[0,5.0,FZ],fov,0,sh,t);
 const KCam=(fov=40,sh=0,t=0,d=1)=>st.look([KS[0]+6.1*d*1.35,5.6,KS[2]+5.6*d*1.35],[KS[0],4.3,KS[2]],fov,0,sh,t);// Kevin 3/4, his pile behind him
 // stage helpers
 const ST=[0,SH,SZ+.9];
 const stageW=(t,o={})=>{stage.visible=true;mic.visible=o.mic!==false;mic.position.set(ST[0],SH,ST[2]+1.5);mic.rotation.set(o.mr||0,0,o.mr||0);spot.visible=o.spot!==false;spot.position.set(ST[0],SH+6.5,ST[2]);
  st.light('dark');st.hemi.intensity=1.55;st.sun.intensity=1.6;st.sun.position.set(4,16,SZ+14);st.sun.target.position.set(0,0,SZ+6);st.s.fog=new T.Fog(0x2c3a78,120,300);
  stT.visible=true;stT.position.set(ST[0],SH-.02,ST[2]);stT.open(o.kopen||0);stT2.visible=true;stT2.position.set(ST[0]+3.4,SH-.02,ST[2]+.4);stT2.open(o.dopen||0)};
 const kStage=(t,f,o={})=>{K.place(ST[0],ST[1],ST[2],0);K.idle(t);K.f(f);kMark.visible=badge.visible=true;if(o.mic){aim(K.aR,.25,.3,1);}};
 const eaten=t=>t>=tGB;
 const audience=(t,o={})=>{SEAT.forEach((p,i)=>{const tr=seatT[i];tr.visible=true;tr.position.set(p[0],0,p[1]);const k=eaten(t)?cl((t-tGB)/.12):0;tr.open(i==0?0:k);
   const ch=chairs[i];if(i==0){ch.visible=false;return}ch.visible=true;const a=t-tGB-.04;if(a>0){const r=rng(i*7+3);const y=-.5*28*a*a;ch.position.set(p[0],y,p[1]);ch.rotation.set(a*3*(r()-.5),0,a*4*(r()-.5))}else{ch.position.set(p[0],0,p[1]);ch.rotation.set(0,0,0)}});
  AUD.forEach((a,j)=>{const c=a.c;if(t>=tGB+a.dl){c.rag(a.d.map(b=>play(b,t-tB0)));c.f({open:1,wide:1,brow:-1});return}
   c.place(a.p[0],-.55,a.p[1],PI);sit(c);c.idle(t+j);c.head.rotation.x=-.08;if(o.laugh)laugh(c,t,.9,j);else c.f({mood:o.mood||'flat',brow:o.brow??.2,wide:o.wide||0,look:[(ST[0]-a.p[0])*.05,.2]});if(o.sweat)shake(c,t,.6)});
  BACK.forEach((b,j)=>{const tr=backT[j];tr.visible=true;tr.position.set(b.p[0],0,b.p[1]);tr.open(eaten(t)?cl((t-tGB)/.12):0);const c=b.c,a=t-tGB-.05-j*.01;if(a>0){const y=Math.max(-12,-.5*28*a*a+4*a);c.place(b.p[0],y,b.p[1],PI);c.g.rotation.set(a*2,PI,a*(j%2?3:-3));armsUp(c,1);c.f({open:1,wide:1,brow:-1});if(y<-6)c.g.visible=false;return}
   c.place(b.p[0],0,b.p[1],PI);c.idle(t+j);c.f({mood:'flat',brow:.2,wide:o.wide||0});if(o.laugh)laugh(c,t,.8,j)});
  // the Fridge at the front-left seat, the duck at the front-right
  const fp=SEAT[0];if(t<tGB){F.place(fp[0],0,fp[1],PI+.25);F.idle(t)}else{const a=cl((t-tGB)/.22);F.place(fp[0],lerp(0,-3.15,back(a)),fp[1],PI+.25);if(a<1)shake(F,t,2)}
  const dp=SEAT[4];if(t<tGB){D.place(dp[0],0,dp[1],PI-.3);D.idle(t);paddle.visible=true;holdPad(0)}else{const a=t-tGB;D.place(dp[0],Math.max(-12,-.5*28*a*a+3*a),dp[1],PI-.3);D.g.rotation.z=a*3;armsUp(D,1);paddle.visible=true;D.f({open:1,wide:1,brow:-1});if(a>1)D.g.visible=false}};
 // reverse shot from the stage, looking at the audience
 const AudCam=(t,sh=0,fov=50)=>st.look([3.0,6.4,SZ+3.4],[-.4,2.6,SZ+13],fov,0,sh,t);
 const StageCam=(t,d=1,sh=0,fov=40)=>st.look([1.6*d,8.0,ST[2]+12.5*d],[ST[0],ST[1]+3.3,ST[2]],fov,0,sh,t);
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(ugLight);
 const street=W.bigTown();st.s.add(street);
 // ---------- shots
 const shot={
 a1(t,u){lawS.visible=true;lawS.position.set(-5.6,3.6,LZ-3.2);lawS.rotation.y=.4;floorS.visible=true;floorS.position.set(6.4,3.6,LZ-5.4);floorS.rotation.y=-.45;jokeS.visible=true;jokeS.position.set(-1,4.4,LZ-9);
  tA.visible=true;tA.position.set(...H1);tA.open(cl((t-tGA)/.1));for(const g of streetTraps){g.visible=true;g.position.set(g.p[0],0,g.p[1])}
  const tc=tGA-2;
  if(t<tGA+.05){GR.place(...H1,.25);GR.idle(t);GR.f({mood:'flat',brow:0,wide:t>tc+1.2?.5:0,look:[-.6,0]});if(t>tc+1.2)shake(GR,t,.6);GR.head.rotation.y=-.25}
  else{GR.rag(gD.map(b=>play(b,t)));GR.f({open:1,wide:1,brow:-1})}
  LI.place(-1.9,0,LZ+.8,.65);LI.idle(t);if(t<tGA){LI.f({open:t<.8?m('a1',t)*0:.0,mood:'smile',brow:.8,wide:.3,look:[.6,0]});aim(LI.aR,.6,.25,.6)}else{LI.f({open:.8,wide:1,brow:-.6});armsUp(LI,.5)}
  D.place(3.6,0,LZ+2.6,-.75);D.idle(t);D.f({mood:'flat',brow:.6,look:[-.6,-.1]});paddle.visible=true;holdPad(1);
  BG.forEach((c,i)=>{c.place([-4.6,4.4,-2.2][i],0,LZ+[-5,-4,-8.5][i],[.35,-.45,.1][i]);c.idle(t+i);if(t<tGA){laugh(c,t,.8,i*2)}else{laugh(c,t,1.2,i*2);c.f({open:.9,mood:'smile',brow:-.6,wide:.8})}});
  const sh=t>tGA?.12*(1-cl((t-tGA)/.5)):0,dn=ss(cl((t-tGA-.1)/.7));st.look([lerp(.6,1.6,dn),lerp(6.6,10.5,dn),LZ+lerp(22,20.5,ss(t/3.6))-dn*10],[lerp(.6,1.3,dn),lerp(3.3,.6,dn),LZ],lerp(44,46,dn),0,sh,t);
  ov.push(()=>{if(t<tGA+.3)bubble(330,560,"Why don't eggs\ntell jokes?\nTHEY'D CRACK UP!",pop(t,0,.2)*.82,-1);
   if(t>tGA-.03)big('EATS','#ff5a1f',back((t-tGA+.03)/.12),1110,-.1,170)})},
 h1(t,u){shot.a1(t,u)},
 a2(t,u){office(t);fAt(t,{mood:'flat',brow:.3,look:[-.6,0]});kAt(t,{open:m('a2',t),mood:'smile',brow:.6,look:[.6,0]});K.talk(t,m('a2',t)*.3);
  st.look([3.2,6.4,15.5-u*.8],[-2.4,3.9,-1.5],46,0,0,t);ov.push(()=>{lab('MR. FRIDGE (YOUR BOSS. NO DOOR.)',[0,7.2,FZ],32,'#7fd3ff');lab('KEVIN (FIRST DAY)',[KS[0],6.8,KS[2]],34,'#ffffff')})},
 a3(t,u){office(t);fAt(t,{mood:'flat',brow:.2,look:[-.6,0]});kAt(t,{open:m('a3',t),mood:'smile',brow:.8,wide:.2,look:[.4,0]},1.3);K.talk(t,m('a3',t)*.3);
  const fw=word('a3',9);if(t>word('a3',5))aim(K.aL,-.8,.3,-.6);const p=t>fw-.05?back((t-fw+.05)/.12):0;KCam(40,.03*p,t,lerp(1,.86,p));
  ov.push(()=>{if(p>0)big('A FIRE','#ff5a1f',p,1130,-.1,160);if(t>word('a3',5))lab('(HE DOES)',[PX,9.5,PZ],38,'#ffd92e')})},
 a4(t,u){office(t);fAt(t,{mood:'flat',brow:.2,look:[.6,0]});kAt(t,{mood:'flat',brow:.4,wide:.4,look:[.5,0]});const k=ss(cl(u/.35));dAt(t,{open:m('a4',t),mood:'flat',brow:.7,look:[-.4,0]},k);D.talk(t,m('a4',t)*.2);holdPad(k);
  st.look([.2,6.6,12.6],[3.4,5.6,1.6],46,0,0,t);if(t>tJ)ov.push(()=>lab('LAUGH IN 2 SECONDS: MR. FRIDGE',[0,8.2,FZ],30,'#ff5a4d'))},
 a5(t,u){office(t);fAt(t,{open:m('a5',t),mood:'flat',brow:-.2,look:[0,0]});F.talk(t,m('a5',t)*.15);const hb=m('a5',t);F.body.position.y+=.12*hb;kAt(t,{mood:'flat',brow:.2,wide:.6,look:[.5,0]});dAt(t,{mood:'flat',brow:.6},1);
  FC(1.9,5.8,9.4-u*.4,40,0,t);ov.push(()=>{if(t>word('a5',3))lab('(SAFE)',[0,8.3,FZ],46,'#7ef0b0')})},
 a6(t,u){const gc=word('a6',5)-.05;
  if(t<gc){office(t);fAt(t,{mood:'flat',brow:.2,look:[-.6,0]});kAt(t,{open:m('a6',t),mood:'grit',brow:-1,wide:.7,look:[.4,0]},1.3);K.talk(t,m('a6',t)*.7);armsUp(K,.45+.15*sin(t*12));shake(K,t,.6);KCam(38,.02,t,.92)}
  else{office(t,{wave:1});fAt(t,{mood:'flat',brow:.2});GM.f({mood:'smile',brow:.8,open:.35,look:[.3,0]});const p=t>word('a6',10)-.05?back((t-word('a6',10)+.05)/.12):0;
   st.look([GMP[0]+5.6,5.6,GMP[2]+13-u*.3],[GMP[0]+.8,3.0,GMP[2]+1.4],46,0,.03*p,t);ov.push(()=>{lab('GRANDMA (MAKING EGGS)',[GMP[0],7.2,GMP[2]],34,'#ff9ad5');if(p>0)big('ON MY BED','#ff5a1f',p,1180,-.1,140)})}},
 h2(t,u){office(t,{town:{laugh:1},wave:1});fAt(t,{mood:'smile'});laugh(F,t,1);kAt(t,{mood:'grit',brow:-.9,wide:.8,look:[0,0]});dAt(t,{},0);laugh(D,t,.8);laugh(GM,t,.8);pan.visible=true;
  st.look([2.5,13.5,23],[-2.2,2.2,-1],50,0,.05*beat('h2',t),t);ov.push(()=>lab('(NOBODY MADE THEM)',[0,8.5,4],44,'#ffd92e'))},
 b1(t,u){office(t);const tear=cl(u/.4);fAt(t,{open:m('b1',t),mood:'smile',brow:.5,look:[-.4,0]});F.talk(t,m('b1',t)*.35);aim(F.aR,-.5,.3,.8);kAt(t,{mood:'flat',brow:.4,wide:.3,look:[.5,0]});
  FC(1.9,5.8,9.6-u*.3,40,0,t);const ts=word('b1',9);ov.push(()=>{if(t>ts-.05)poster(540,640,pop(t,ts-.05,.18)*.85);else if(t>word('b1',3))lab('NO RAISE',[0,8.3,FZ],44,'#ff5a4d')})},
 b2(t,u){office(t);fAt(t,{mood:'smile',brow:.5});kAt(t,{open:m('b2',t),mood:'grit',brow:-1,wide:.8,look:[.4,0]},1.3);K.talk(t,m('b2',t)*.6);armsUp(K,.35);const pw=word('b2',5);const p=t>pw-.05?back((t-pw+.05)/.12):0;
  KCam(40,.03*p,t,lerp(1,.84,p));ov.push(()=>{if(p>0)big('POOR','#ffd92e',p,1130,-.1,180)})},
 b3(t,u){office(t);fAt(t,{open:m('b3',t),mood:'smile',brow:.8,look:[-.5,0]});F.talk(t,m('b3',t)*.2);kAt(t,{mood:'flat',brow:.2,wide:.5,look:[.5,0]});FC(1.2,5.6,7.6-u*.8,38,0,t)},
 c1(t,u){stageW(t);audience(t,{});kStage(t,{open:m('c1',t),mood:'smile',brow:.4,wide:.4,look:[0,.1]},{mic:1});K.talk(t,m('c1',t)*.2);shake(K,t,.3);
  st.look([2.2,12,SZ+28-u*1.2],[0,4.6,SZ+1],36,0,0,t);ov.push(()=>{lab('AUDIENCE: THE WHOLE TOWN',[0,7.8,SZ+14],36,'#ffd92e')})},
 c2(t,u){stageW(t);const dur=L.c2.end-L.c2.start;audience(t,{wide:u>dur?.4:0,sweat:u>dur+.3});
  if(u<dur+.15){kStage(t,{open:m('c2',t),mood:'smile',brow:.7,wide:.5,look:[0,.1]},{mic:1});K.talk(t,m('c2',t)*.2);StageCam(t,lerp(1,.9,u/dur))}
  else{kStage(t,{mood:'smile',brow:.7,wide:.8},{mic:1});AudCam(t);ov.push(()=>{lab('(SILENCE)',[0,7.2,SZ+10],46,'#ffffff')})}},
 c3(t,u){stageW(t);const g=t>=tGB;audience(t,{wide:.6,sweat:!g});kStage(t,{mood:g?'grit':'smile',brow:g?-.9:.7,wide:g?1:.8,look:[0,-.3]},{mic:!g});if(g)armsUp(K,.5);
  const dp=SEAT[4];if(!g){D.f({open:m('c3',t),mood:'flat',brow:.6,look:[-.5,.3]});D.talk(t,m('c3',t)*.1);const k=ss(cl(u/1.2));holdPad(k)}
  if(!g)st.look([dp[0]-3.0,5.4,dp[1]-8.4],[dp[0],4.9,dp[1]],44,0,0,t);
  else{const s=ss(cl((t-tGB)/1.6));st.look([lerp(1.5,0,s),lerp(15,17.5,s),lerp(SZ+4.6,SZ+3.9,s)],[0,lerp(1.2,0,s),SZ+13],56,0,.12*(1-cl((t-tGB)/.6)),t)}
  ov.push(()=>{if(!g)lab('THE JUDGE',[dp[0],7.7,dp[1]],40,'#ffd92e');if(g&&t<tGB+.9)big('GULP','#ff5a1f',back((t-tGB)/.12),900,-.1,190)})},
 d1(t,u){stageW(t,{mic:true});audience(t);const fp=SEAT[0];F.f({open:m('d1',t),mood:'flat',brow:-.7,look:[.3,.3]});F.talk(t,m('d1',t)*.1);
  const fw=word('d1',2);const p=t>fw-.05?back((t-fw+.05)/.12):0;st.look([fp[0]+1.2,3.8,fp[1]-6.2*lerp(1,.86,p)],[fp[0],2.1,fp[1]],40,0,.03*p,t);
  ov.push(()=>{lab('(TOO WIDE FOR THE HOLE)',[fp[0],4.3,fp[1]],34,'#7fd3ff');if(p>0)big('FIRED','#ff5a4d',p,1130,-.1,180)})},
 d2(t,u){stageW(t);audience(t);kStage(t,{open:m('d2',t),mood:'smile',brow:.9,wide:.4,look:[-.4,-.4]});K.talk(t,m('d2',t)*.4);aim(K.aR,.3,1,.3);StageCam(t,.85)},
 h3(t,u){stageW(t);audience(t);kStage(t,{});laugh(K,t,1.3);K.f({open:.9*beat('h3',t)+.2,mood:'smile',brow:.9,wide:.5,look:[-.4,-.4]});aim(K.aL,.2,-.7,.9);StageCam(t,.85);ov.push(()=>lab('(FAKE LAUGH)',[0,7.4,ST[2]],44,'#ffd92e'))},
 d3(t,u){stageW(t);audience(t);const fp=SEAT[0];F.f({open:m('d3',t),mood:'flat',brow:-.9,look:[.3,.3]});F.talk(t,m('d3',t)*.1);st.look([fp[0]+1.2,3.8,fp[1]-5.6],[fp[0],2.1,fp[1]],40,0,0,t)},
 d4(t,u){const k=ss(cl(u/.3));stageW(t,{dopen:1});audience(t);kStage(t,{mood:'grit',brow:-.6,wide:.8,look:[.6,-.3]});
  D.reset();D.place(ST[0]+3.4,lerp(SH-5,SH-2.1,back(k)),ST[2]+.4,-.45);D.f({open:m('d4',t),mood:'flat',brow:.7,look:[-.6,.1]});D.talk(t,m('d4',t)*.1);paddle.visible=true;holdPad(1);
  st.look([2.2,6.2,ST[2]+14],[1.7,ST[1]+2.4,ST[2]],44,0,0,t);ov.push(()=>{if(t>word('d4',6)-.05)lab("KEVIN DIDN'T LAUGH",[ST[0],7.6,ST[2]],38,'#ff5a4d')})},
 e1(t,u){const a=t-tGC;stageW(t,{kopen:cl(a/.1),mr:a>0?.1*sin(a*14)*Math.exp(-a*2):0});audience(t);
  if(a<0){kStage(t,{open:m('e1',t),mood:'grit',brow:-.9,wide:1,look:[0,-.6]});K.head.rotation.x=.25;StageCam(t,.7)}
  else if(t<tU){K.place(ST[0],ST[1]-.5*28*a*a+2*a,ST[2],0);armsUp(K,1);K.f({open:1,wide:1,brow:-1});kMark.visible=true;StageCam(t,.85,.05);ov.push(()=>big('GULP','#ff5a1f',back(a/.12),900,-.1,190))}
  else under(t)},
 e2(t,u){under(t)}};
 // the underground: the heap, Greg2 on his crate, Linda next to where Kevin lands
 function under(t){street.visible=false;UG.visible=true;shaft.visible=true;ugLight.visible=true;st.light('dark');st.hemi.intensity=1.6;st.sun.intensity=.9;st.sun.position.set(3,20,UZ+8);st.sun.target.position.set(0,0,UZ);st.s.fog=null;
  HEAP.forEach(a=>{a.c.rag(a.h.map(b=>play(b,t-tC0)));a.c.f({mood:'flat',brow:-.4,wide:.2,look:[0,.3]})});
  GR.place(-7.2,-.6,UZ-3.2,.5);sit(GR);GR.idle(t);GR.f({mood:'flat',brow:-.3,look:[.6,0]});
  K.rag(kU.map(b=>play(b,t-tC0)));K.f({open:t<L.e2.start?1:.0,wide:1,brow:-1,mood:'grit'});kMark.visible=true;
  LI.place(2.7,0,UZ+3.2,-.5);LI.idle(t);LI.f({open:m('e2',t),mood:'smile',brow:.8,wide:.3,look:[-.6,.2]});LI.talk(t,m('e2',t)*.3);aim(LI.aL,-.5,.3,.6);
  st.look([3.6,6.8,UZ+17.5],[.2,3.2,UZ],46,0,t>tU+.75&&t<tU+1.1?.06:0,t);ov.push(()=>{lab('GREG2',[-7.2,6.4,UZ-3.2],36,'#ffd92e');if(t>L.e2.end)bubble(700,560,"Why don't eggs\ntell jokes?",pop(t,L.e2.end,.2)*.8,1)})}
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',Gr='#cfd6e6';
 const left=t=>{
  if(t<tGA-2)return['LAUGH IN','2.0',Y];if(t<tGA)return['LAUGH IN',Math.max(0,tGA-t).toFixed(1),R_];if(t<L.a2.start)return['LAUGH IN','GULP',R_];
  if(t<tJ)return['LAUGH IN','-',Gr];if(t<tSafe)return['FRIDGE: LAUGH IN',Math.max(0,2-(t-tJ)).toFixed(1),R_];if(t<L.h2.start)return['FRIDGE: LAUGH IN','SAFE',G_];
  if(t<L.c1.start)return['FORCED TO LAUGH?','NO',G_];if(t<tGB-2)return['LAUGH IN',t<L.c2.end?'-':'2.0',t<L.c2.end?Gr:Y];if(t<tGB)return['LAUGH IN',Math.max(0,tGB-t).toFixed(1),R_];
  if(t<L.d2.start)return['LAUGH IN','GULP',R_];if(t<word('d4',6))return['KEVIN LAUGHED','FAKE',Y];if(t<tGC)return['KEVIN LAUGHED','NO',R_];if(t<tU)return['KEVIN','GULP',R_];
  if(t<L.e2.end)return['LAUGH IN','-',Gr];return['LAUGH IN',Math.max(0,2-(t-L.e2.end)).toFixed(1),R_]};
 const right=t=>{const RS="KEVIN'S RAISE";
  if(t<tGA)return['GREG2 IS','BORED',Y];if(t<L.a2.start)return['GREG2 IS','EATEN',R_];if(t<tJ)return[RS,'ASKING',Y];if(t<word('b1',5))return[RS,'A JOKE',R_];if(t<word('b1',9))return[RS,'NOPE',R_];
  if(t<L.c1.start)return[RS,'A SHOW?',Y];if(t<tGB+.15)return['AUDIENCE','2,417',Y];if(t<word('d1',2))return['AUDIENCE','0',R_];if(t<tGC)return['KEVIN IS','FIRED',R_];if(t<tU)return['KEVIN IS','EATEN',R_];
  return['KEVIN LIVES','DOWN HERE',Y]};
 const chg=[tGA-2,tGA,L.a2.start,tJ,tSafe,L.h2.start,word('b1',5),word('b1',9),L.c1.start,tGB-2,tGB,tGB+.15,word('d1',2),L.d2.start,word('d4',6),tGC,tU,L.e2.end];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={a1:1560,h1:1560,b1:1500,e2:1560}[id]||1420;st.captions(TM,t)}}
