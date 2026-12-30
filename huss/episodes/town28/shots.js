import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town28: In this town, if you drop food, you have five seconds to eat it. Greg2 drops his hot dog and dives on it (frame 1, physics).
// HUSS = the town's "five second rule!" shout whenever food hits the floor. Kevin is starving and broke; the Toaster (baker): "No money,
// no doughnut." "Oops. Butterfingers." The duck (FIVE SECOND POLICE): "You have five seconds." He flips the whole stall (physics, doughnut rain).
// Grandma brings the town's New Year cake; Kevin "holds" it: "...Butterfingers." (physics). He eats 2,000 slices in five seconds and turns
// into a ball. Linda and the cake queue: "Where's the CAKE?!" Duck: "He's ninety percent cake." Linda pokes him: "Oops. Butterfingers."
// He rolls down the icy street into the charging queue: STRIKE (physics). "Five seconds are OVER!" Grandma hands him a doughnut, his stubby
// arm drops it: "Five seconds, Kevin." "I can't REACH it!" (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tGD=word('a1',5)+.05,tGL=tGD+.45;// Greg2's hot dog drops / lands
 const tG=L.h1.start+.05,tGE=L.h1.end+.25;// dive / eaten
 const tSlap=word('a4',1)+.1,tDL=tSlap+.45;// doughnut slapped / lands
 const tPick=L.a5.start+.5,tDE=L.a6.end-.15;// picked up / eaten
 const tFlip=L.a8.end+.08;
 const tH0=L.b3.start+.25,tH1=L.b3.end-.05;// cake handover
 const tCD=L.b4.end-.02,tCL=tCD+.65;// cake drops / lands
 const tE0=L.h2.start,tE1=L.h2.end+.3;// eating, ball full
 const tPoke=word('b10',1)+.3,tStop=L.c1.start-.12;// roll
 const tH3=L.h3.start;
 const tGive=word('c2',5),tDrop2=L.c2.end+.12,tD2L=tDrop2+.35;
 // ---------- layout
 const GX=4.2,GZ0=-3.2,GZ1=1.0;// Greg2 walks toward the camera
 const SX=-3.0,SZ=-1.2;// bakery stall
 const KA=[-.3,0,.7],KAr=-PI/2+.25;// Kevin at the stall
 const KB=[.3,0,1.1],KBr=.35;// Kevin with Grandma
 const GP=[4.6,0,-.8],GPr=-1.0;
 const DA=[1.9,0,-1.6],DB=[-.6,0,-2.4];
 const RB=2.3,BX=1.8,BZ0=1.0,BZ1=BZ0-4*PI*RB;// the ball: two full turns
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),TO=new W.Toaster();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 TO.toast.visible=false;TO.body.add(at(cyl(.62,.6,.55,0xffffff,20),0,3.2,0),at(ball(.72,0xffffff),0,3.65,0));// chef's hat (town07)
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),LI=mk(2);
 const QI_=[0,1,3,4,5,6,7,9,10,11,12,13],QU=QI_.map(i=>mk(i));
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});K.tor.add(kMark);
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const SWM=new T.MeshStandardMaterial({map:swTex,roughness:.9});
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),SWM);f.position.z=.57;kSW.add(f)}K.tor.add(kSW);kMark.position.set(0,-.62,.62);kMark.scale.setScalar(.7);
 const sleeves=[K.aL,K.aR].map(a=>{const s=at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0);a.add(s);return s});
 // Kevin the ball: the sweater stretched round 2,000 slices of cake
 const ballM=G();{const b=ball(1,new T.MeshStandardMaterial({color:0xc8202a,roughness:.85}),null,36);ballM.add(b);
  for(const[y,c]of[[.55,0xffffff],[.42,0x1fa35a],[-.42,0x1fa35a],[-.55,0xffffff]]){const r=Math.sqrt(1-y*y);const tr=new T.Mesh(new T.TorusGeometry(r+.005,.035,8,48),W.mat(c));tr.rotation.x=PI/2;tr.position.y=y;ballM.add(tr)}
  const f=new T.Mesh(new T.CircleGeometry(.46,32),SWM);f.position.set(0,0,1.005);ballM.add(f);// a bit of Grandma's face, very stretched
  const st_=sign('90% CAKE',.7,.22,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:120});st_.position.set(0,-.62,.79);st_.rotation.x=.66;st_.scale.setScalar(1);ballM.add(st_)}
 K.body.add(ballM);ballM.visible=false;
 // the duck: FIVE SECOND POLICE, with a stopwatch
 {const s=sign('FIVE SECOND\nPOLICE',1.6,.62,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80});s.position.set(0,2.45,.68);D.body.add(s)}
 const watch=G(at(cyl(.48,.48,.18,0xd8dce4,24,{metalness:.4,roughness:.3}),0,0,0,PI/2),at(cyl(.4,.4,.2,0xffffff,24),0,0,.02,PI/2),at(cyl(.08,.08,.3,0xb9c0cc,8),0,.6,0),at(box(.12,.3,.04,0xd11f33,.01),0,.15,.13));
 const wHand=at(box(.05,.34,.03,0x15151c,.01),0,.0,.13);watch.add(wHand);watch.position.set(0,-2.1,.25);watch.rotation.x=-PI/2;D.aR.add(watch);
 // ---------- food props
 const DG=new T.TorusGeometry(.3,.15,10,20),DI=new T.TorusGeometry(.3,.11,8,20);const DCOL=[0xff8fb3,0x6b3a1e,0xffffff,0xffd92e];
 const doughnut=(k=0)=>{const g=G();const a=new T.Mesh(DG,W.mat(0xd99a4e,{roughness:.6}));a.rotation.x=PI/2;const b=new T.Mesh(DI,W.mat(DCOL[k%4],{roughness:.4}));b.rotation.x=PI/2;b.position.y=.07;a.castShadow=b.castShadow=true;g.add(a,b);return g};
 const hotdog=G(at(box(1.15,.36,.46,0xe0a05a,.16),0,0,0),at(cyl(.15,.15,1.4,0xb8452a,10),0,.16,0,0,0,PI/2),at(box(1.0,.04,.1,0xffd92e,.02),0,.33,0));add(hotdog);
 // ---------- set: snowy street (town18-27)
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 const LAMPS=[];street.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-6.5)<.01)LAMPS.push(o)});street.traverse(o=>{if(o.isMesh&&o.geometry.parameters&&Math.abs((o.geometry.parameters.width||0)-2)<.01&&Math.abs((o.geometry.parameters.height||0)-.2)<.01)LAMPS.push(o)});
 const lampsOff=()=>LAMPS.forEach(o=>o.visible=false),lampsOn=()=>LAMPS.forEach(o=>o.visible=true);
 const MT=new W.Mountain();MT.name='';
 // signs
 {const s=on(sign('DROPPED IT? = HUSS!\n(5 SECONDS)',3.2,1.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(7.6,4.1,-4.5);s.rotation.y=-.35}
 {const s=on(sign('FLOOR FOOD\nIS STILL FOOD\n(LAW)',2.6,1.5,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80,post:true}));s.position.set(-7.4,4.1,-5.5);s.rotation.y=.4}
 {const s=on(sign('QUEUE FOR CAKE\n(SINCE 6 AM)',2.8,1.3,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(5.6,4.0,-8.5);s.rotation.y=-.3}
 {const s=on(sign('HAPPY NEW YEAR (NEARLY)',11,1.3,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:110}));s.position.set(0,9.2,-36);for(const x of[-5.6,5.6])on(at(cyl(.12,.12,9.2,0x2a2f3c,8),x,4.6,-36.1))}
 {const s=on(sign('ICY ROAD\n(WHEEE)',1.8,1.0,{bg:'#a9e2ff',fg:'#15151c',border:'#15151c',size:90,post:true}));s.position.set(-6.4,3.2,-17);s.rotation.y=.3}
 // the bus from town27, what's left of it
 {const b=on(G(at(box(2.8,.5,10,0x2a2f3c,.05),0,1.0,0),at(box(2.9,.3,10.2,0x1fa3a0,.05),0,1.35,0)));for(const[x,z]of[[-1.3,-3.6],[1.3,-3.6],[-1.3,3.6],[1.3,3.6]])b.add(at(cyl(.6,.6,.4,0x16181f,16),x,.6,z,0,0,PI/2));const s=sign('BUS 8\n(FORMER)',2.0,.9,{bg:'#ffffff',fg:'#1fa3a0',border:'#15151c',size:100});s.position.set(0,2.1,4.9);b.add(s);b.position.set(-5.4,0,-25)}
 // ---------- the bakery stall
 const awTex=canvasTex(512,128,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#ff6fa8';x.fillRect(i*64,0,64,128)}});
 const ST=[];// {sz,p,m,shape}
 const stB=(m,sz,p,shape='box')=>{add(m);ST.push({m,sz,p,shape});return m};
 {const c=G(box(4.4,1.9,1.4,0xfff3e4,.06));c.add(at(box(4.42,.3,1.42,0xff6fa8,.03),0,.55,0));const s=sign('NO MONEY,\nNO DOUGHNUT',1.7,.8,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80});s.position.set(-1.0,-.1,.72);c.add(s);const s2=sign('FREE SAMPLES: NO',1.6,.4,{bg:'#15151c',fg:'#ffffff',border:'#15151c',size:70});s2.position.set(1.15,-.25,.72);c.add(s2);stB(c,[4.4,1.9,1.4],[SX,.95,SZ])}
 {const a=G(new T.Mesh(new T.BoxGeometry(5.2,.18,2.2),new T.MeshStandardMaterial({map:awTex,roughness:.8})));const s=sign('BAKERY',3.2,.85,{bg:'#ff6fa8',fg:'#ffffff',border:'#15151c',size:150});s.position.set(0,.52,1.12);a.add(s);stB(a,[5.2,.18,2.2],[SX,5.3,SZ-.5])}
 for(const s of[-1,1])stB(cyl(.1,.1,5.2,0xb9c0cc,8),[.2,5.2,.2],[SX+s*2.3,2.6,SZ-1.4]);
 const TRAY=[];for(let i=0;i<3;i++){TRAY.push([SX-1.4+1.4*i,1.95,SZ+.05]);stB(box(1.25,.08,.95,0xd8dce4,.02,{metalness:.3}),[1.25,.08,.95],TRAY[i])}
 const DN=[];for(let i=0;i<3;i++)for(const[dx,dz]of[[-.36,-.24],[0,-.24],[.36,-.24],[-.18,.22],[.18,.22]]){const g=doughnut(DN.length);add(g);DN.push({m:g,p:[TRAY[i][0]+dx,2.12,TRAY[i][2]+dz]})}
 const D0=DN.pop();// the one Kevin slaps (front right)
 const crate=on(box(1.6,1.0,1.2,0x9a6a3c,.04));crate.position.set(SX,.5,SZ-1.6);
 // ---------- the New Year cake
 const TIER=[[1.35,0xfff6f0],[1.1,0xffd0e4],[.85,0xfff6f0],[.6,0xffd0e4]],TH=.62;
 const cake=TIER.map(([r,c],k)=>{const g=G(cyl(r,r,TH,c,28,{roughness:.5}));g.add(at(cyl(r+.03,r+.03,.12,0xff6fa8,28),0,TH/2-.06,0));for(let i=0;i<10;i++){const a=i/10*2*PI;g.add(at(ball(.09,0xff3b6a),cos(a)*r,TH/2,sin(a)*r))}add(g);return g});
 const board=add(G(cyl(1.6,1.6,.12,0xd8dce4,28,{metalness:.4,roughness:.3})));
 {const s=sign('TOWN CAKE\n(2,000 SLICES)',1.5,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:90});s.position.set(0,-.05,1.36);s.rotation.y=0;cake[0].add(s)}
 const topper=G();for(let i=0;i<4;i++){topper.add(at(cyl(.06,.06,.6,[0xffd92e,0x3a7bd5,0x25c07a,0xe23a4e][i],8),-.36+.24*i,.3,0),at(ball(.09,0xffd92e,{emissive:0xffb020,emissiveIntensity:1.4}),-.36+.24*i,.66,0))}
 const tsg=sign('2027',.9,.4,{bg:'#15151c',fg:'#ffd92e',border:'#ffd92e',size:150});tsg.position.set(0,1.05,0);topper.add(tsg);topper.position.y=TH/2;cake[3].add(topper);
 // crumbs flying while he eats
 const NCR=120,crumbs=new T.InstancedMesh(new T.BoxGeometry(.22,.16,.2),W.mat(0xfff0f4,{roughness:.6}),NCR);crumbs.frustumCulled=false;on(crumbs);const CRR=rng(41),CRD=Array.from({length:NCR},()=>[CRR()*2*PI,CRR(),CRR(),CRR()]);
 const M4=new T.Matrix4(),Q0=new T.Quaternion();
 // plates, forks, party hats for the queue
 const plate=()=>G(at(cyl(.55,.45,.08,0xffffff,18),0,0,0),at(box(.08,.08,1.1,0xb9c0cc,.02,{metalness:.5}),.3,.12,.1,0,.3,0));
 const QP=QU.map((c,i)=>{const h=at(cyl(.02,.42,1.0,[0xff6fa8,0xffd92e,0x3a7bd5,0x25c07a][i%4],10),0,1.85,0);c.head.add(h);const p=plate();add(p);return p});
 {const h=at(cyl(.02,.42,1.0,0x8e44ad,10),0,1.95,0);LI.head.add(h)}const LPl=add(plate());
 // snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,z0=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z+z0);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- poses that the physics needs to know
 const hTop=(c,arm)=>{c.g.updateMatrixWorld(true);return arm.localToWorld(V(0,-1.95,0))};
 const kevB=()=>{K.reset();K.place(KB[0],0,KB[2],KBr);aim(K.aR,.12,1,-.05)};
 kevB();const HK=hTop(K,K.aR);// where the cake sits on Kevin's hand
 // the ball path
 const bz=t=>t<tPoke?BZ0:t>=tStop?BZ1:lerp(BZ0,BZ1,(u=>u*u*(3-2*u)*.7+u*.3)(cl((t-tPoke)/(tStop-tPoke))));
 // the queue: two columns, everyone charges toward Kevin at HUSS
 const QX=i=>BX+(i%2?.95:-.95),QZ0=i=>-8.5-1.65*i,QV=7.5;
 const qz=(i,t)=>QZ0(i)+(t>tH3?QV*(t-tH3):0);
 // ---------- physics
 const S=new Sim(RAPIER,.5),R=rng(28);
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,60).setTranslation(s*11.4,6,-10));
 const park=x=>{const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const tele=(Pp,f,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1],z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const gP=park(40),qP=QU.map((c,i)=>park(60+i*12));
 const PG=0x0004FFFB;// stall pieces and doughnuts ignore each other
 const stBody=ST.map(o=>{const b=S.add(o.shape=='box'?['box',...o.sz]:['box',...o.sz],o.p,{dens:.4,fr:.6,groups:PG});b.setGravityScale(0,true);b.sleep();return b});
 const dnBody=DN.map(o=>{const b=S.add(['cyl',.45,.3],o.p,{dens:.3,fr:.7,re:.3,groups:PG});b.setGravityScale(0,true);b.sleep();return b});
 const CG=0x0008FFFF;
 const cakeP=k=>[HK.x,HK.y+.12+.06+TH/2+TH*k,HK.z];
 const cakeB=cake.map((c,k)=>{const b=S.add(['cyl',TIER[k][0],TH-.02],[30+k*6,-60,0],{dens:.5,fr:.8,re:.05,groups:CG});b.setGravityScale(0,true);return b});
 const boardB=S.add(['cyl',1.6,.12],[30,-70,0],{dens:.6,fr:.8,groups:CG});boardB.setGravityScale(0,true);
 const kBall=S.add(['ball',RB],[0,-80,0],{kin:true});
 const hitT=QU.map(()=>1e9);
 S.run(TM.dur+.3,t=>{
  if(!S.gd&&t>=tG){S.gd=1;tele(gP,[GX,.35,GZ1],{x:0,y:6.5,z:4.0},{x:4.2,y:0,z:.3})}
  if(!S.fl&&t>=tFlip){S.fl=1;stBody.forEach((b,i)=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:-6-3*R(),y:7+4*R(),z:-1+2*R()},true);b.setAngvel({x:(R()-.5)*3,y:(R()-.5)*2,z:4+3*R()},true)});
   dnBody.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:-2+5*R(),y:10+7*R(),z:-1.5+4*R()},true);b.setAngvel({x:(R()-.5)*16,y:(R()-.5)*16,z:(R()-.5)*16},true)})}
  if(!S.cd&&t>=tCD){S.cd=1;cakeB.forEach((b,k)=>{const p=cakeP(k);b.setTranslation({x:p[0],y:p[1],z:p[2]},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:1.6+.5*k,y:.5,z:.3},true);b.setAngvel({x:0,y:0,z:-1.6-.5*k},true)});boardB.setTranslation({x:HK.x,y:HK.y+.12,z:HK.z},true);boardB.setGravityScale(1,true);boardB.wakeUp();boardB.setLinvel({x:1.2,y:.8,z:.2},true);boardB.setAngvel({x:.4,y:0,z:-2.4},true)}
  if(!S.ce&&t>=tE1){S.ce=1;[...cakeB,boardB].forEach((b,k)=>{b.setTranslation({x:30+k*6,y:-60,z:20},true);b.setGravityScale(0,true);b.setLinvel({x:0,y:0,z:0},true)})}
  if(t>=tPoke-.02){if(!S.kb){S.kb=1;kBall.setTranslation({x:BX,y:RB,z:BZ0},true)}else kBall.setNextKinematicTranslation({x:BX,y:RB,z:bz(t)})}
  if(t>=tPoke)QU.forEach((c,i)=>{if(hitT[i]<1e8)return;const z=qz(i,t);if(Math.abs(z-bz(t))<RB+.9){hitT[i]=t;const s=i%2?1:-1;tele(qP[i],[QX(i),.35,z-.4],{x:s*(4+5*R()),y:11+6*R(),z:-(7+8*R())},{x:-(4+6*R()),y:(R()-.5)*6,z:s*(3+5*R())})}})});
 // ---------- helpers
 const C=[K,GM,D,TO,GR,LI,...QU];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}
  ballM.visible=false;K.tor.visible=true;for(const a of[K.aL,K.aR,K.lL,K.lR])a.scale.setScalar(1);K.head.scale.setScalar(1);street.visible=true;MT.g.visible=false;lampsOn()};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const kneel=c=>{c.lL.rotation.x=1.5;c.lR.rotation.x=1.5;c.body.position.y=-1.75};
 const holdW=()=>aim(D.aR,.25,.15,1);// stopwatch out in front
 // Kevin as a ball: R = radius, th = roll angle about x, at ground point (x,z)
 const ballK=(Rr,x,z,th=0,ry=0)=>{K.tor.visible=false;ballM.visible=true;ballM.position.set(0,Rr,0);ballM.scale.setScalar(Rr);
  K.head.position.set(0,2*Rr-.32,0);const ak=cl(1.25-.2*Rr,.6,1);K.aL.scale.setScalar(ak);K.aR.scale.setScalar(ak);K.aL.position.set(-Rr*.97,Rr*1.2,.15);K.aR.position.set(Rr*.97,Rr*1.2,.15);
  K.lL.scale.setScalar(ak);K.lR.scale.setScalar(ak);K.lL.position.set(-.75,Rr*.42,Rr*.78);K.lR.position.set(.75,Rr*.42,Rr*.78);K.lL.rotation.x=K.lR.rotation.x=-1.35;
  K.g.visible=true;K.g.scale.setScalar(1);K.g.rotation.set(th,ry,0,'YXZ');const q=K.g.quaternion,o=V(0,Rr,0).applyQuaternion(q);K.g.position.set(x-o.x,Rr-o.y,z-o.z)};
 const kevRad=t=>t<tE0+.15?0:lerp(1.15,RB,ss(cl((t-tE0-.15)/(tE1-tE0-.15))));
 // ---------- characters over time
 const D0p=V(KA[0]-1.1,.18,KA[2]+.4);// where the slapped doughnut lands
 const d0At=t=>{const m0=D0.m;m0.visible=true;m0.scale.setScalar(1);m0.rotation.set(0,0,0);const A=V(...D0.p);
  if(t<tSlap){m0.position.copy(A);return}if(t<tDL){const u=(t-tSlap)/(tDL-tSlap);m0.position.set(lerp(A.x,D0p.x,u),lerp(A.y,D0p.y,u)+1.4*sin(PI*u),lerp(A.z,D0p.z,u));m0.rotation.set(u*9,0,u*4);return}
  if(t<tPick){m0.position.copy(D0p);return}if(t>=tDE){m0.visible=false;return}
  K.g.updateMatrixWorld(true);const h=(t<tPick+.3?K.aR:K.aL).localToWorld(V(0,-1.85,.5));m0.position.copy(h);m0.rotation.set(PI/2,0,0);const e=cl((t-L.a6.start)/(tDE-L.a6.start));m0.scale.setScalar(1-.85*e)};
 const stallAt=t=>{const fl=t>=tFlip;ST.forEach((o,i)=>{if(fl)put(o.m,play(stBody[i],t));else{o.m.visible=true;o.m.position.set(...o.p);o.m.quaternion.identity()}});
  DN.forEach((o,i)=>{if(fl){put(o.m,play(dnBody[i],t))}else{o.m.visible=true;o.m.position.set(...o.p);o.m.quaternion.identity()}});
  // eaten doughnuts disappear one by one after the flip, while he is down there
  if(fl){const n=Math.floor(cl((t-tFlip-.9)/(L.b2.start-tFlip-.9))*DN.length);DN.forEach((o,i)=>{if(i<n)o.m.visible=false})}d0At(t)};
 const cakeAt=t=>{if(t<L.b1.start-.05)return;const e=t<tE0?1:1-ss(cl((t-tE0)/(tE1-tE0-.1)));
  if(t<tCD+.07){let H;if(t<tH0)H=hTop(GM,GM.aL);else if(t<tH1){const A=hTop(GM,GM.aL),B=hTop(K,K.aR);const u=ss((t-tH0)/(tH1-tH0));H=A.lerp(B,u);H.y+=1.2*sin(PI*u)}else H=hTop(K,K.aR);
   board.visible=true;board.position.set(H.x,H.y+.12,H.z);board.quaternion.identity();cake.forEach((c,k)=>{c.visible=true;c.position.set(H.x,H.y+.18+TH/2+TH*k,H.z);c.quaternion.identity();c.scale.setScalar(1)});return}
  if(e<=0.01)return;put(board,play(boardB,t));board.scale.setScalar(Math.max(.01,e));cake.forEach((c,k)=>{put(c,play(cakeB[k],t));c.scale.setScalar(Math.max(.01,e))})};
 const cakeC=()=>{const r=play(cakeB[0],tE0);return V(r[0],r[1],r[2])};let CK=null;
 const crumbAt=t=>{if(!CK)CK=cakeC();for(let i=0;i<NCR;i++){const[a,r1,r2,ph]=CRD[i];let s=0,x=0,y=-50,z=0;if(t>=tE0&&t<tE1+.6){const u=((t-tE0)*1.6+ph)%1;s=.5+r2*.9;x=CK.x+cos(a)*(.6+5*u*r1);z=CK.z+sin(a)*(.6+5*u*r1);y=Math.max(.05,1.5+9*u*r2-14*u*u)}
  M4.compose(V(x,y,z),Q0,V(s,s,s));crumbs.setMatrixAt(i,M4)}crumbs.instanceMatrix.needsUpdate=true};
 const hotdogAt=t=>{hotdog.visible=t<tGE;if(t<tGD){GR.g.updateMatrixWorld(true);hotdog.position.copy(GR.aR.localToWorld(V(0,-1.9,.3)));hotdog.rotation.set(0,PI/2,0);return}
  const A=V(GX+1.4,2.0,GZ1+.4),B=V(GX,.2,GZ1+2.3);if(t<tGL){const u=(t-tGD)/(tGL-tGD);hotdog.position.set(lerp(A.x,B.x,u),lerp(A.y,B.y,u)+.8*sin(PI*u),lerp(A.z,B.z,u));hotdog.rotation.set(u*6,PI/2,u*3);return}hotdog.position.copy(B);hotdog.rotation.set(0,PI/2+.3,0)};
 const gregAt=t=>{if(t>=tG){GR.rag(gP.map(b=>play(b,t)));return}const u=cl(t/tGD);GR.place(GX,0,lerp(GZ0,GZ1,u),0);if(t<tGD){GR.run(t,2.0,.45);GR.f({mood:'smile',brow:.3,look:[0,-.1]})}else{GR.idle(t);GR.f({wide:1,brow:1,open:.6,look:[.2,-.8]});GR.head.rotation.x=.35}aim(GR.aR,.4,-.3,1)};
 // floor eaters in frame 1 (two of the queue, before they queue)
 const burgers=[W.burger(.42),W.burger(.42)];burgers.forEach(b=>add(b));const FE=[[.2,-4.6,.5],[6.6,-6.0,-.4]];
 const queueAt=t=>{if(t<L.a2.start){FE.forEach(([x,z,r],j)=>{const c=QU[j];c.place(x,0,z,r);kneel(c);c.body.rotation.x=.75;aim(c.aL,-.2,-.6,1);aim(c.aR,.2,-.6,1);c.f({open:.5+.5*sin(t*14+j),mood:'flat',look:[0,-1]});const b=burgers[j];b.visible=true;b.position.set(x+sin(r)*1.9,.32,z+cos(r)*1.9);b.scale.setScalar(1)});return}
  if(t<L.b6.start)return;// the queue only shows up for the cake
  QU.forEach((c,i)=>{const p=QP[i];if(t>=hitT[i]){c.rag(qP[i].map(b=>play(b,t)));p.visible=false;return}
   const z=qz(i,t);c.place(QX(i),0,z,0);p.visible=true;
   if(t<tH3){c.idle(t+i*.7);aim(c.aL,-.1,-.2,1);aim(c.aR,.1,-.2,1);c.f({mood:i%3?'smile':'flat',brow:.3,look:[0,0],blink:((t+i)%3.1)<.12?1:0})}
   else{c.run(t+i*.3,2.6,1,1);c.f({open:.8,mood:'grit',brow:-.9,wide:.4})}
   c.g.updateMatrixWorld(true);const h=c.aL.localToWorld(V(0,-1.9,.2));p.position.copy(h);p.position.x+=.5;p.rotation.set(0,0,0)})};
 const duckAt=(t,o={})=>{const p=o.p||(t<L.a2.start?[6.6,0,1.4]:t<L.b1.start?DA:t<tStop?DB:[BX-3.4,0,BZ1+1.6]);const r=o.r??(t<L.a2.start?-.9:t<L.b1.start?-.35:t<tStop?.35:.75);
  D.place(p[0],0,p[2],r);D.idle(t);holdW();D.f({mood:'flat',brow:.8,wide:.2,look:[0,0],...(o.f||{})});
  const run=(t>=tGL&&t<tGE)||(t>=tDL&&t<tDE)||(t>=tCL&&t<tE1)||(t>=tPoke&&t<tStop)||t>=tD2L;wHand.rotation.z=run?-t*9:0};
 const grandmaAt=t=>{if(t<L.b1.start-.05)return;if(t<tStop){GM.place(GP[0],0,GP[2],GPr);GM.idle(t);GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0});if(t<tH1)aim(GM.aL,-.12,1,.05);return}
  GM.place(BX+3.1,0,BZ1+1.4,-1.15);GM.idle(t);GM.f({mood:'smile',brow:.6});const k=t<tGive?0:t<tDrop2?1:0;if(t<tDrop2)reach(GM,GM.aL,[BX+1.5,2.9,BZ1+.6],ss(cl((t-word('c2',4))/.5)))};
 const dn2=doughnut(0);add(dn2);
 const dn2At=t=>{if(t<L.c2.start){dn2.visible=false;return}dn2.visible=true;dn2.scale.setScalar(1.25);dn2.rotation.set(PI/2,0,0);
  if(t<tGive){GM.g.updateMatrixWorld(true);dn2.position.copy(GM.aL.localToWorld(V(0,-1.95,.3)));return}
  const Hk=K.aR.localToWorld(V(0,-1.8,.35));if(t<tDrop2){dn2.position.copy(Hk);return}const B=V(BX+2.7,.2,BZ1+1.0);
  if(t<tD2L){const u=(t-tDrop2)/(tD2L-tDrop2);dn2.position.set(lerp(Hk.x,B.x,u),lerp(Hk.y,B.y,u*u),lerp(Hk.z,B.z,u));dn2.rotation.set(PI/2+u*5,0,u*2);return}dn2.position.copy(B);dn2.rotation.set(0,0,0)};
 const kevAt=t=>{K.g.visible=true;
  if(t<L.a2.start-.05){K.g.visible=false;return}
  if(t<tFlip+.6){K.place(KA[0],0,KA[2],KAr);K.idle(t);aim(K.aL,.1,-1,.2);aim(K.aR,-.1,-1,.2);
   if(t>=tSlap-.25&&t<tSlap+.2)reach(K,K.aR,D0.p,sin(PI*cl((t-tSlap+.25)/.45)));
   if(t>=L.a5.start&&t<tPick+.3){const k=sin(PI*cl((t-L.a5.start)/(tPick+.3-L.a5.start)));K.body.rotation.x=.75*k;K.body.position.y=-.5*k;aim(K.aR,.2,-1,.9*k)}
   if(t>=tPick+.3&&t<tDE)aim(K.aL,-.05,-.3,1);
   if(t>=tFlip-.3){const k=sin(PI*cl((t-tFlip+.3)/.6));aim(K.aL,.2,-1+2*k,1);aim(K.aR,-.2,-1+2*k,1)}return}
  if(t<L.b2.start){K.place(KA[0]-.6,0,KA[2]+.4,KAr+.9);kneel(K);K.body.rotation.x=.25;aim(K.aR,.1,.1,1);aim(K.aL,-.1,.1,1);return}
  if(t<tE0){kevB();if(t<tH0+.3)aim(K.aR,.4,-1,.1);if(t>=tCD){const k=cl((t-tCD)/.25);aim(K.aR,.12+1.4*k,1-k*.8,-.05)}K.idle(t);return}
  if(!CK)CK=cakeC();
  if(t<tPoke){const r=kevRad(t);if(r<=0){K.place(CK.x,0,CK.z-1.5,0);K.body.rotation.x=.7;K.body.position.y=-.4;return}
   const sp=t<tE1?(t-tE0)*30:0;const x=lerp(CK.x,BX,cl((t-tE0)/(tE1-tE0))),z=lerp(CK.z-1.2,BZ0,cl((t-tE0)/(tE1-tE0)));ballK(r,x,z,0,sp);
   if(t>=tE1){ballK(RB,BX,BZ0,.04*sin(t*3))}return}
  const zb=bz(t),th=-(BZ0-zb)/RB;ballK(RB,BX,zb,th);if(t>=L.c4.start){ballK(RB,BX,BZ1,.06*sin((t-L.c4.start)*14))}};
 // ---------- the world in every shot
 const world=(t)=>{street.visible=true;st.light('day',0,0);st.s.fog=new T.Fog(0xe4f2ff,120,300);snowAt(t);
  ON.forEach(o=>o.visible=true);MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});
  gregAt(t);queueAt(t);duckAt(t);kevAt(t);grandmaAt(t);
  stallAt(t);cakeAt(t);crumbAt(t);hotdogAt(t);dn2At(t);
  // the Toaster behind the counter, then buried in the wreck
  if(t<tFlip+.15){TO.place(SX,1.0,SZ-1.6,0);TO.idle(t);TO.f({mood:'grit',brow:-.8,look:[.4,0]})}else{TO.place(SX-.4,0,SZ-1.2,.3);TO.idle(t);TO.f({mood:'flat',brow:1,wide:1,look:[.3,.2]})}
  // Linda: queue leader with her own plate
  if(t>=L.b6.start&&t<tStop){const pk=t>=L.b10.start;LI.place(pk?BX+RB+1.65:BX+1.5,0,pk?BZ0:BZ0+4.2,pk?-PI/2:-.45);LI.idle(t);LI.f({mood:'flat',brow:-.6,look:[0,0]});
   LPl.visible=!pk;if(!pk){aim(LI.aL,-.1,-.2,1);LI.g.updateMatrixWorld(true);LPl.position.copy(LI.aL.localToWorld(V(0,-1.9,.2)))}else{const k=ss(cl((t-word('b10',1))/.25))*(1-ss(cl((t-tPoke-.1)/.4)));aim(LI.aR,0,-1+1.05*k,1.2*k);aim(LI.aL,0,-1,0)}}};
 // camera occlusion: hide characters between the camera and the target (heads, and ragdoll torsos)
 const cpos=c=>{if(c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor)return c.tor.position.clone();return c.g.position.clone().add(V(0,c===D?3.4:2.8,0))};
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.4){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.5)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const lF=(t,id,f={})=>LI.f({open:m(id,t),mood:'flat',brow:-.6,...f});const tF=(t,id,f={})=>TO.f({open:m(id,t),mood:'grit',brow:-.9,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const pk=(t,w)=>t>w&&t<w+.22?.05:0;
 // close-up on a character: d = distance, a = angle off its facing, h = height of its eyes
 const cu=(c,t,d=7.6,a=.45,h=4.6,fov=38,keep=[c],sh=0)=>{const p=c.g.position,r=c.g.rotation.y;look([p.x+sin(r+a)*d,h+.35,p.z+cos(r+a)*d],[p.x+sin(r+a)*.0,h-.25,p.z],fov,sh,t,keep)};
 const ballCU=(t,d=8.6,a=.35,fov=38,z=null)=>{const zz=z??bz(t),h=2*RB+.3;look([BX+sin(a)*d,h+.6,zz+cos(a)*d],[BX,h-.2,zz],fov,0,t,[K])};
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/2.6));GR.head.rotation.y=0;look([lerp(1.2,2.0,k),lerp(5.4,4.8,k),lerp(15.5,13.0,k)],[3.6,2.8,lerp(-1,0,k)],46,0,t,[GR,D,QU[0],QU[1]]);
  ov.push(()=>{lab('GREG2',[GX,6.4,lerp(GZ0,GZ1,cl(t/tGD))],38,'#ffffff');if(t>=tGD&&t<tGL+.5)lab('*DROP*',[GX+.7,1.2,GZ1+1.9],50,'#ff5a4d');lab('5.0',[1.4,3.2,-4.2],34,'#ffd92e')})},
 h1(t){world(t);const sh=t>tG+.35&&t<tG+.8?.08:0;look([1.0,6.4,17.5],[3.8,1.8,2.4],44,sh,t,[GR]);
  ov.push(()=>{if(t>tG+.35)big('NOM!','#7ef0b0',back((t-tG-.35)/.12),720,-.1,140)})},
 a2(t){world(t);kF(t,'a2',{wide:.4,brow:1,mood:'grit',look:[-.6,-.2]});bob(K,'a2',t,.03);cu(K,t,7.4,.75,4.65);
  ov.push(()=>{if(t>word('a2',2)+.1)lab('*GRUMBLE*',[KA[0],2.5,KA[2]+.6],44,'#ff9ad5');if(t>word('a2',4))lab('$0',[KA[0]+.3,1.4,KA[2]+.9],56,'#ff5a4d')})},
 a3(t){world(t);tF(t,'a3',{look:[.3,0]});TO.talk(t,m('a3',t)*.4);aim(TO.aR,-.3,.4,1);look([SX+2.4,3.9,SZ+6.8],[SX+.2,3.1,SZ-1.2],40,0,t,[TO]);
  ov.push(()=>{if(t>word('a3',3))lab('$2',[SX+1.4,2.6,SZ+.2],50,'#ffd92e')})},
 a4(t){world(t);kF(t,'a4',{wide:.2,brow:-.5,mood:'flat',look:[-.4,-.4]});bob(K,'a4',t,.02);look([-4.4,4.7,6.6],[-1.0,2.9,-.2],42,0,t,[K,TO]);
  ov.push(()=>{if(t>=tSlap)lab('*OOPS*',[KA[0]-1,3.2,KA[2]],46,'#ff9ad5')})},
 a5(t){world(t);dF(t,'a5',{look:[-.4,-.2]});D.body.position.y=.05*m('a5',t);cu(D,t,7.6,-.35,4.1);
  ov.push(()=>{if(t>word('a5',2))lab('5.0',[DA[0],2.2,DA[2]+1.4],56,'#ffd92e')})},
 a6(t){world(t);kF(t,'a6',{wide:.6,brow:.6,mood:'grit',look:[.2,0]});bob(K,'a6',t,.03);cu(K,t,7.4,.55,4.6);
  ov.push(()=>{if(t>word('a6',1))lab('*NOM NOM*',[KA[0]-.4,2.7,KA[2]+.6],42,'#7ef0b0')})},
 a7(t){world(t);tF(t,'a7',{wide:.5,brow:-1});TO.talk(t,m('a7',t)*.7);aim(TO.aR,.6,.6,1);aim(TO.aL,-.6,.6,1);look([SX+1.8,4.2,SZ+6.0],[SX+.2,3.2,SZ-1.2],40,.02,t,[TO])},
 a8(t){world(t);if(t<L.a8.end+.02){kF(t,'a8',{wide:0,brow:-.7,mood:'smile',look:[-.3,0]});cu(K,t,7.4,.8,4.6);return}
  K.f({wide:1,brow:.6,open:.7,mood:'flat'});const u=ss(cl((t-tFlip)/.9));look([lerp(-1.4,-.6,u),lerp(6.0,7.6,u),lerp(11,15,u)],[-3.6,lerp(3.0,4.2,u),-2.2],46,t<tFlip+.5?.06:0,t,[]);
  ov.push(()=>{if(t>tFlip)big('FLIP!','#ff9ad5',back((t-tFlip)/.12),680,-.1,150);if(t>tFlip+.5)lab('KEVIN ATE '+Math.min(14,Math.floor((t-tFlip-.5)*14))+' MORE',[KA[0]-.6,1.0,KA[2]+1],40,'#7ef0b0')})},
 b1(t){world(t);gF(t,'b1',{brow:1,wide:.3,look:[-.4,0]});bob(GM,'b1',t);const k=ss(cl((t-word('b1',5))/1.2));
  if(t<word('b1',5))cu(GM,t,6.6,.2,4.6,38,[GM]);else look([lerp(GP[0]+1.6,GP[0]+.8,k),lerp(5.0,6.2,k),lerp(GP[2]+6.4,GP[2]+11.5,k)],[lerp(GP[0]-.6,GP[0]-1.3,k),lerp(4.4,5.4,k),GP[2]-.6],40,0,t,[GM]);
  ov.push(()=>{if(t>word('b1',10))lab('(FOR THE WHOLE TOWN)',[GP[0]-1.2,1.2,GP[2]+.5],40,'#ffffff')})},
 b2(t){world(t);kF(t,'b2',{wide:.1,brow:-.6,mood:'smile',look:[.5,.1]});bob(K,'b2',t,.02);cu(K,t,7.4,-.15,4.6)},
 b3(t){world(t);gF(t,'b3',{brow:1});bob(GM,'b3',t);K.f({mood:'smile',brow:-.5,look:[.5,.3]});look([2.45,6.2,14.5],[2.45,5.0,0],46,0,t,[K,GM])},
 b4(t){world(t);kF(t,'b4',{wide:.1,brow:-.6,mood:'flat',look:[.5,.3]});const k=t>tCD?ss(cl((t-tCD)/.5)):0;look([lerp(2.2,2.4,k),lerp(6.2,5.0,k),lerp(14.0,12.6,k)],[lerp(2.2,2.6,k),lerp(5.0,2.4,k),.4],46,t>tCL&&t<tCL+.4?.08:0,t,[K,GM]);
  ov.push(()=>{if(t>tCL)big('SPLAT!','#ff9ad5',back((t-tCL)/.12),700,-.1,150)})},
 b5(t){if(t<tCL+.4)return shot.b4(t);world(t);dF(t,'b5',{look:[.4,-.3]});D.body.position.y=.05*m('b5',t);cu(D,t,7.6,-.6,4.1);
  ov.push(()=>{if(t>word('b5',4))lab('5.0',[DB[0],2.2,DB[2]+1.4],56,'#ffd92e')})},
 h2(t){world(t);if(!CK)CK=cakeC();K.f({open:.5+.5*sin(t*30),wide:.6,brow:1,mood:'flat'});const r=kevRad(t);look([CK.x+2.4,4.4+r*.6,CK.z+9.2+r],[CK.x+.2,1.6+r*.6,CK.z+.4],44,.04,t,[K]);
  ov.push(()=>{big('*NOM x2,000*','#7ef0b0',1+.05*sin(t*40),700,-.08,110)})},
 b6(t){world(t);kF(t,'b6',{wide:.3,brow:.4,mood:'smile',look:[0,0]});ballCU(t,7.0,.25,38,BZ0)},
 b7(t){world(t);lF(t,'b7',{brow:-1,wide:.4,look:[.3,0]});bob(LI,'b7',t,.05);const p=LI.g.position;look([p.x+2.2,5.3,p.z+7.4],[p.x+.6,4.5,p.z-1.5],40,0,t,[LI]);
  ov.push(()=>{if(t>word('b7',1))lab('THE QUEUE (SINCE 6 AM)',[BX,7.2,-14],38,'#ffffff')})},
 b8(t){world(t);dF(t,'b8',{look:[.6,0]});D.body.position.y=.05*m('b8',t);D.head.rotation.y=.4;cu(D,t,7.8,-.5,4.1);
  ov.push(()=>{if(t>word('b8',2))lab('(90% CAKE)',[DB[0],2.0,DB[2]+1.4],46,'#ff9ad5')})},
 b9(t){world(t);kF(t,'b9',{wide:.9,brow:1,mood:'grit',look:[.5,0]});ballCU(t,6.8,.4,38,BZ0)},
 b10(t){world(t);lF(t,'b10',{brow:-.4,mood:'smile',look:[0,0]});K.f({wide:1,brow:1,open:.3});const z=bz(t);GM.g.visible=D.g.visible=false;const u=cl((t-tPoke)/.6);look([lerp(3.4,2.6,u),5.2,lerp(11.6,10.6,u)],[lerp(3.6,2.6,u),3.6,lerp(.8,-.6,u)],52,0,t,[K,LI]);
  ov.push(()=>{if(t>=word('b10',1)+.25)big('BOOP.','#ff9ad5',back((t-word('b10',1)-.25)/.12),700,-.1,130)})},
 h3(t){world(t);lampsOff();LI.g.visible=GM.g.visible=D.g.visible=false;const z=bz(t);K.f({wide:1,brow:1,open:.8});st.look([BX+1.8,8.2,z+10.5],[BX,1.6,z-10],46,.03,t);
  ov.push(()=>{const hits=hitT.filter(h=>t>=h).length;if(hits)big('STRIKE!','#ffd92e',back((t-Math.min(...hitT))/.12),640,-.1,170);lab('KEVIN (90% CAKE)',[BX,2*RB+2.0,z],38,'#ffffff')})},
 c1(t){world(t);lampsOff();kF(t,'c1',{wide:.6,brow:.8,mood:'smile',look:[0,0]});ballCU(t,7.4,-.3,38,BZ1)},
 c2(t){world(t);lampsOff();gF(t,'c2',{brow:1,look:[-.4,-.2]});bob(GM,'c2',t);K.f({wide:.8,brow:.5,look:[.6,0],mood:'smile'});const k=ss(cl((t-word('c2',5))/1.0));
  look([lerp(BX+2.4,BX+2.0,k),lerp(5.8,5.4,k),lerp(BZ1+11.5,BZ1+12.5,k)],[lerp(BX+1.8,BX+1.4,k),lerp(4.4,3.6,k),BZ1+.6],42,0,t,[GM,K])},
 c3(t){world(t);lampsOff();dF(t,'c3',{look:[.5,-.3]});D.body.position.y=.05*m('c3',t);cu(D,t,7.6,.25,4.1);
  ov.push(()=>{lab('5.0',[BX-3.4,2.2,BZ1+3.0],56,'#ffd92e')})},
 c4(t){world(t);lampsOff();kF(t,'c4',{wide:1,brow:1,mood:'grit',look:[.7,-.6]});const f=sin(t*22);aim(K.aR,.6+.3*f,-.2,.8);aim(K.aL,-.6,-.2+.3*f,.8);
  GM.g.visible=false;look([BX+3.0,5.4,BZ1+10.5],[BX+1.0,3.4,BZ1+.6],42,0,t,[K]);ov.push(()=>{lab('(SO CLOSE)',[BX+2.7,1.2,BZ1+1.0],42,'#ffd92e')})}};
 // ---------- the board: the five-second stopwatch vs what's going on
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5',Wt='#ffffff';
 const EV=[[tGL,tGE],[tDL,tDE],[tCL,tE1],[tPoke,null,5/(tStop-tPoke)],[tD2L,null]];
 const left=t=>{for(const[s,e,k]of EV){if(t<s)continue;if(e!=null&&t>=e){if(t<e+1.2)return['ATE IT IN',((e-s)*(k||1)).toFixed(1)+' S',G_];continue}
   if(e==null&&k&&t>=tStop){if(t<L.c2.start)return['TIME LEFT','0.0',G_];continue}const v=Math.max(0,5-(t-s)*(k||1));return['5 SECOND RULE',v.toFixed(1),v<2?R_:Y]}return['5 SECOND RULE','5.0',Wt]};
 const right=t=>{if(t<tGD)return['GREG2\'S HOT DOG','IN HAND',G_];if(t<tGE)return['GREG2\'S HOT DOG','DROPPED!',R_];if(t<L.a2.start)return['GREG2','ATE IT',G_];
  if(t<L.a3.start)return['KEVIN HAS','$0',R_];if(t<tSlap)return['DOUGHNUT','$2',Y];if(t<L.a6.start)return['DOUGHNUT','DROPPED',R_];if(t<L.a7.start)return['KEVIN PAID','$0',G_];if(t<tFlip)return['ON PURPOSE?','NO (LEGALLY)',Y];
  if(t<L.b1.start)return['DOUGHNUTS EATEN',String(1+Math.min(14,Math.max(0,Math.floor((t-tFlip-.5)*14)))),G_];if(t<tCD)return['TOWN CAKE','2,000 SLICES',P_];if(t<tE0)return['TOWN CAKE','DROPPED',R_];
  if(t<tE1)return['SLICES LEFT',Math.max(0,Math.round(2000*(1-cl((t-tE0)/(tE1-tE0-.1))))).toLocaleString('en-US'),R_];if(t<L.b7.start)return['KEVIN IS','ROUND',P_];if(t<L.b8.start)return['CAKE LEFT','0',R_];
  if(t<L.b10.start)return['KEVIN IS','90% CAKE',P_];if(t<tPoke)return['KEVIN IS','IN DANGER',R_];if(t<tH3)return['KEVIN','DROPPED',R_];if(t<Math.min(...hitT))return['THE QUEUE','CHARGING',R_];if(t<tStop)return['THE QUEUE','STRIKE!',Y];
  if(t<L.c2.start)return['KEVIN IS','SAFE!',G_];if(t<tDrop2)return['KEVIN HAS','A DOUGHNUT',G_];if(t<L.c4.start)return['DOUGHNUT','DROPPED',R_];return['KEVIN CAN REACH','NO',R_]};
 const chg=[tGD,tGE,L.a2.start,L.a3.start,tSlap,L.a6.start,L.a7.start,tFlip,L.b1.start,tCD,tE0,tE1,L.b7.start,L.b8.start,L.b10.start,tPoke,tH3,tStop,L.c2.start,tDrop2,L.c4.start];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
