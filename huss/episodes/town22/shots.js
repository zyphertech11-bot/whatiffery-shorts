import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town22: In this town, if you push a door that says PULL, the door pushes back. Greg2 pushes the shoe shop's PULL door and is flung across the
// snowy street (frame 1, physics); faces peek out of the shop window (the whole town is hiding inside, planted in plain sight).
// Grandma is coming down the street with another sweater of her face (town18, 362 more on her sled). Kevin has to hide: the shoe shop.
// He reads "Pull. Pull. PULL." out loud and pushes: flung into the snow by Linda's bin (town16). Eyes shut, he pulls: he's IN.
// Twist: the whole town is already hiding in there from Grandma; the duck: "Nobody can open the door." Kevin: "...I just did."
// Grandma at the window: "Ooh, it's a PULL door!" The whole town pushes the door shut (inside sign: PULL, THIS SIDE TOO) and the door
// pushes back: they all fly out through the back wall (physics). Kevin is alone. "Don't push it, sweetie. It's a PULLover!"
// He pushes it. The pullover pushes back: he is flung out the back, wearing her face, onto a free-standing PULL door. "Pull... pull..." (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tGh=word('a1',5),tGp=word('a1',13)+.05,TG=1.05;
 const tKp=L.a5.end+.1,TK=.85;
 const tOpen=word('a9',4),tIn=tOpen+.55;
 const tRun=L.h2.start-.05,tC=L.h2.start+.5,TC=.9;
 const tGin=L.c1.start-.45,tPush=word('c3',5),tP=L.h3.start+.02,TP=1.35;
 const tE=L.d1.end+.08,TE=.7;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),LI=mk(2);
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 {const s=sign('DOOR POLICE',1.5,.42,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:100});s.position.set(0,2.5,.68);D.body.add(s)}
 // the whole town, hiding in the shoe shop
 const TWI=[0,1,3,4,5,6,7,9,10,11];
 const TWP=[[-3.6,-14.0],[-1.2,-14.0],[1.2,-14.0],[3.6,-14.0],[-3.6,-11.6],[-1.2,-11.6],[1.2,-11.6],[3.6,-11.6],[1.4,-9.2],[3.7,-9.2]];
 const PEEK=[[2.55,-5.0],[3.85,-5.1]];// two of them peek out of the window early on
 const TW=TWI.map((ti,i)=>({c:mk(ti),p:TWP[i],ph:i*.7}));
 const DP=[-3.3,0,-9.0];
 // ---------- the sweater of Grandma's face (town18)
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const SWM=new T.MeshStandardMaterial({map:swTex,roughness:.9});
 const SW=add(G(box(2.6,2.35,.22,0xc8202a,.08)));for(const s of[1,-1]){const f=new T.Mesh(new T.PlaneGeometry(2.5,2.25),SWM);f.position.z=.12*s;if(s<0)f.rotation.y=PI;SW.add(f)}
 for(const s of[-1,1])SW.add(at(box(.6,1.9,.2,0xc8202a,.08),s*1.55,.05,0,0,0,s*.35));
 // the sweater Kevin ends up wearing
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),SWM);f.position.z=.57;kSW.add(f)}K.tor.add(kSW);
 const kSWarm=[K.aL,K.aR].map(a=>{const s=at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0);a.add(s);return s});
 // Grandma's measuring tape
 const tape=G(at(box(2.3,.12,.04,0xffd21a,.01),0,0,0),at(box(.5,.5,.4,0xffd21a,.08),-1.25,0,0));tape.position.set(0,3.0,1.6);GM.g.add(tape);
 // ---------- set: snowy street (town18-21)
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 const MT=new W.Mountain();MT.name='';
 // ---------- the shoe shop in the middle of the street: x -5..5, z -16..-4, 7.2 tall
 const SX=5,SZ0=-16,SZ1=-4,SH=7.2,WTk=.4,DW=2.4,DH=6.0,WIN=[2.0,4.4,1.6,5.6];
 const WALL=W.studTex('#7fd3c8','#62b8ad','#9ae6dc');WALL.repeat.set(5,3);const WM=new T.MeshStandardMaterial({map:WALL,roughness:.7});
 const shop=on(G());const sb=(w,h,d,x,y,z,mm=WM)=>{const b=box(w,h,d,mm,.03);b.position.set(x,y,z);b.castShadow=false;shop.add(b);return b};
 // front wall around the door and the window
 sb(SX-DW/2,SH-0,WTk,-(SX+DW/2)/2,SH/2,SZ1);// left of door
 sb(WIN[0]-DW/2,SH,WTk,(DW/2+WIN[0])/2,SH/2,SZ1);// between door and window
 sb(SX-WIN[1],SH,WTk,(WIN[1]+SX)/2,SH/2,SZ1);// right of window
 sb(DW,SH-DH,WTk,0,(SH+DH)/2,SZ1);// over the door
 sb(WIN[1]-WIN[0],WIN[2],WTk,(WIN[0]+WIN[1])/2,WIN[2]/2,SZ1);sb(WIN[1]-WIN[0],SH-WIN[3],WTk,(WIN[0]+WIN[1])/2,(SH+WIN[3])/2,SZ1);
 const GLASS=new T.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.22,roughness:.05,metalness:.1});
 {const g=new T.Mesh(new T.PlaneGeometry(WIN[1]-WIN[0],WIN[3]-WIN[2]),GLASS);g.position.set((WIN[0]+WIN[1])/2,(WIN[2]+WIN[3])/2,SZ1);shop.add(g)}
 
 // side walls (no back wall: the back wall is loose blocks, see physics)
 for(const s of[-1,1])sb(WTk,SH,SZ1-SZ0,s*SX,SH/2,(SZ0+SZ1)/2);
 {const r=box(2*SX+.6,.4,SZ1-SZ0+.6,0xb5453c,.05);r.position.set(0,SH+.2,(SZ0+SZ1)/2);r.castShadow=false;shop.add(r);const sr=box(2*SX+.8,.6,SZ1-SZ0+.8,SNOW,.2);sr.position.set(0,SH+.6,(SZ0+SZ1)/2);sr.castShadow=false;shop.add(sr)}
 // chimney + the rope they all climbed down
 {const c=box(1.4,2.6,1.4,0x9a4a3a,.05);c.position.set(-2.8,SH+1.5,-12);shop.add(c);shop.add(at(box(1.5,.4,1.5,SNOW,.15),-2.8,SH+2.9,-12));const rope=cyl(.08,.08,SH-.4,0xc9a35a,6);rope.position.set(-2.8,SH/2+.2,-12);shop.add(rope)}
 // inside floor, shelves of shoes, signs
 {const f=box(2*SX,.1,SZ1-SZ0,0xe8d9bf,.02);f.position.set(0,.06,(SZ0+SZ1)/2);f.castShadow=false;shop.add(f);
  const R=rng(3),SC=[0xd8352a,0x2f6fd0,0xf2b92c,0x1fb36b,0xffffff,0x15151c,0xff8fb3];
  for(const s of[-1,1])for(let k=0;k<3;k++){const sh=box(.9,.12,8.4,0x9a6a3c,.02);sh.position.set(s*(SX-.65),1.3+k*1.7,-10);shop.add(sh);for(let j=0;j<9;j++){const sz=-14+j*.95;shop.add(at(box(.55,.42,.75,SC[Math.floor(R()*SC.length)],.08),s*(SX-.7),1.6+k*1.7,sz))}}
  const a=sign('HOW WE GOT IN:\nTHE CHIMNEY',2.6,1.3,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:90});a.position.set(-SX+.25,5.9,-8.2);a.rotation.y=PI/2;shop.add(a);
  const b=sign('HIDING FROM\nGRANDMA: 2,417',2.6,1.3,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});b.position.set(SX-.25,5.9,-8.2);b.rotation.y=-PI/2;shop.add(b);
  const c=sign('NO TRYING ON\n(NO ROOM)',2.4,1.0,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:90});c.position.set(-SX+.25,5.9,-13.4);c.rotation.y=PI/2;shop.add(c);
  const d=sign('PULL\n(THIS SIDE TOO) (SORRY)',2.2,.9,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});d.position.set(-2.4,4.3,SZ1-WTk/2-.02);d.rotation.y=PI;shop.add(d)}
 // outside: shop sign, notices
 {const s=sign('SHOE SHOP',7,1.4,{bg:'#2f6fd0',fg:'#ffffff',border:'#15151c',size:130});s.position.set(0,SH+1.6,SZ1+.2);shop.add(s);shop.add(at(box(.2,1.2,.2,0x2a2f3c,.03),-2.5,SH+.6,SZ1+.2),at(box(.2,1.2,.2,0x2a2f3c,.03),2.5,SH+.6,SZ1+.2));
  const s2=sign('CUSTOMERS SINCE 1991: 0\n(IT\'S THE DOOR)',3.3,1.0,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:70});s2.position.set(-3.2,3.6,SZ1+WTk/2+.03);shop.add(s2);
  const s3=sign('OPEN\n(GOOD LUCK)',1.6,.9,{bg:'#7ef0b0',fg:'#15151c',border:'#15151c',size:90});s3.position.set(3.2,1.0,SZ1+WTk/2+.03);shop.add(s3)}
 // the door: hinge at x=+1.2, free edge at -1.2; positive angle swings it OUT (toward +z), negative swings it IN
 const mkDoor=(col,txt)=>{const h=G(),p=G();h.add(p);p.position.x=-DW/2;
  p.add(at(box(DW-.06,1.9,.16,col,.04),0,.95,0),at(box(DW-.06,.6,.16,col,.04),0,DH-.3,0),at(box(.36,DH-2.5,.16,col,.04),-DW/2+.18,1.9+(DH-2.5)/2,0),at(box(.36,DH-2.5,.16,col,.04),DW/2-.18,1.9+(DH-2.5)/2,0));
  const g=new T.Mesh(new T.PlaneGeometry(DW-.7,DH-2.5),GLASS);g.position.set(0,1.9+(DH-2.5)/2,0);p.add(g);
  for(const s of[1,-1]){const sg=sign(txt,1.9,.8,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:150});sg.position.set(0,1.0,.1*s);if(s<0)sg.rotation.y=PI;p.add(sg);p.add(at(box(.14,.7,.2,0xd0d4dc,.05,{metalness:.5}),-DW/2+.35,2.4,.18*s))}
  return h};
 const door=on(mkDoor(0x5a3a22,'PULL'));door.position.set(DW/2,0,SZ1);
 // the free-standing door behind the shop
 const FZ=-27.5;const fdoor=on(mkDoor(0x8e44ad,'PULL'));fdoor.position.set(DW/2,0,FZ);
 {const f=on(G());for(const s of[-1,1])f.add(at(box(.4,DH+.4,.5,0xf4f4f6,.04),s*(DW/2+.2),(DH+.4)/2,0));f.add(at(box(DW+.8,.4,.5,0xf4f4f6,.04),0,DH+.2,0));f.position.set(0,0,FZ);
  const s=sign('A DOOR\n(FREE-STANDING)',2.6,1.1,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,DH+1.1,.3);f.add(s);const s_=s.clone();s_.rotation.y=PI;s_.position.z=-.3;f.add(s_)}
 // signs on the street
 const s1=on(sign('PUSHED A PULL DOOR?\n= HUSS!',3.0,1.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s1.position.set(-7.6,3.6,1.6);s1.rotation.y=.5;
 const s2=on(sign('DOORS: PULL\nBRAINS: PUSH',3.0,1.4,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80,post:true}));s2.position.set(7.6,3.6,-.8);s2.rotation.y=-.5;
 for(const[x,z]of[[-7.6,1.6],[7.6,-.8]])on(at(box(.18,3,.18,0x9a6a3c,.03),x,1.5,z-.2));
 // Linda's bin (town16)
 const BIN=[5.6,0,5.6];const bin=on(G(at(cyl(1.15,1.0,2.3,0x6b7280,18),0,1.15,0),at(cyl(1.2,1.2,.12,0x4b5260,18),0,2.3,0)));bin.position.set(...BIN);
 {const s=sign('TRASH',1.4,.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:110});s.position.set(0,1.4,1.12);bin.add(s);const s_=sign('LINDA\'S HOUSE',1.7,.42,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:100});s_.position.set(0,.6,1.08);bin.add(s_)}
 const lid=add(cyl(1.25,1.25,.14,0x4b5260,18));
 // Grandma's sled of sweaters
 const sled=on(G());{sled.add(at(box(2.4,.3,4.2,0xb5453c,.08),0,.6,0));for(const s of[-1,1])sled.add(at(box(.16,.16,4.6,0xd0d4dc,.05,{metalness:.5}),s*1.0,.15,-.1),at(box(.12,.5,.12,0xd0d4dc,.04),s*1.0,.38,-1.4),at(box(.12,.5,.12,0xd0d4dc,.04),s*1.0,.38,1.4));
  for(let i=0;i<9;i++){const b=box(2.1,.4,1.7,i%2?0xc8202a:0x1fa35a,.08);b.position.set((i%3-1)*.06,.95+i*.42,-.8);sled.add(b);const b2=box(2.1,.4,1.7,i%2?0x1fa35a:0xc8202a,.08);b2.position.set((i%3-1)*.06,.95+i*.42,1.0);sled.add(b2)}
  const s=sign('362 MORE\n(ALL ME)',2.2,1.0,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:90});s.position.set(0,5.0,.1);sled.add(s)}
 const rope=W.cable(0xc9a35a,.06);rope.children[1].visible=false;add(rope);
 // snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,z0=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z+z0);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // snow puffs where bodies land
 const NP=160,puff=new T.InstancedMesh(new T.SphereGeometry(.3,8,6),new T.MeshStandardMaterial({color:0xffffff,roughness:1}),NP);puff.frustumCulled=false;on(puff);const PR=rng(9),PD=Array.from({length:NP},()=>[PR()*2*PI,PR(),PR(),.6+PR()*.8]);
 const PEV=[];const M4=new T.Matrix4(),Q0=new T.Quaternion(),S3=V();
 const puffAt=t=>{for(let i=0;i<NP;i++){const e=PEV[i%PEV.length],[a,r1,r2,sc]=PD[i];let s=0,x=0,y=-50,z=0;if(e){const u=t-e.t;if(u>0&&u<1){const R=.4+.6*r1,hv=2+3*r2,vv=e.v*(.4+.6*r2);x=e.p[0]+cos(a)*(R+hv*u);z=e.p[2]+sin(a)*(R+hv*u);y=.1+vv*u+.5*W.GRAV*u*u;s=y>.05?sc*(1-u):0}}M4.compose(S3.set(x,y,z),Q0,V(s,s,s));puff.setMatrixAt(i,M4)}puff.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.75),R=rng(20);
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(1.1,1.15,1.1).setTranslation(BIN[0],1.15,BIN[2]));
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(WTk/2,SH/2,(SZ1-SZ0)/2).setTranslation(s*SX,SH/2,(SZ0+SZ1)/2));
 const park=x=>{const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const gP=park(60),kP=park(75),kP2=park(90),kP3=park(105),cP=TW.map((_,i)=>park(120+i*12)),dP=park(250);
 // the back wall: 8 x 6 loose blocks, weightless until the crowd hits it
 const BW=[],BWM=[],BC=[0x7fd3c8,0x62b8ad,0x9ae6dc];for(let i=0;i<8;i++)for(let j=0;j<6;j++){const w=2*SX/8,h=SH/6;const b=S.add(['box',w-.04,h-.04,WTk],[-SX+w*(i+.5),h*(j+.5),SZ0],{dens:.35,fr:.6});b.setGravityScale(0,true);b.sleep();BW.push(b);const mm=box(w-.04,h-.04,WTk,BC[(i+j)%3],.04);BWM.push(add(mm))}
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const tele=(Pp,f,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1],z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const ball_=(p,tg,Tf)=>({x:(tg[0]-p[0])/Tf,y:(tg[1]-p[1])/Tf-.5*W.GRAV*Tf,z:(tg[2]-p[2])/Tf});
 const DOORP=[-.4,0,-2.55],KIN=[-.4,0,-6.2],KW=[3.4,0,-5.6],KC=[.3,0,-10.5],GC=[-.3,0,-6.0],FK=[0,0,FZ+1.6];
 const CL=TW.map((_,i)=>[-2.6+5.2*((i*.37)%1),0,-5.6-1.2*((i*.61)%1)]);// where each townie hits the door from inside
 const land={};
 S.run(TM.dur+.3,t=>{
  if(!S.g1&&t>=tGp){S.g1=1;const f=[DOORP[0],.35,DOORP[2]];tele(gP,f,ball_([f[0],f[1]+2.98,f[2]],[-1.2,1.0,9.5],TG),{x:-5,y:2,z:2})}
  if(!S.k1&&t>=tKp){S.k1=1;const f=[DOORP[0],.35,DOORP[2]];tele(kP,f,ball_([f[0],f[1]+2.98,f[2]],[3.7,1.0,6.6],TK),{x:-4,y:-2,z:3})}
  if(!S.cc&&t>=tC){S.cc=1;BW.forEach(b=>{b.setGravityScale(1,true);b.wakeUp()});TW.forEach((w,i)=>{const f=[CL[i][0],.6,CL[i][2]];tele(cP[i],f,{x:(R()-.5)*4,y:7+R()*4,z:-24-R()*7},{x:-(4+R()*6),y:(R()-.5)*4,z:(R()-.5)*4})});
   const f=[DP[0]+.8,.6,-5.4];tele(dP,f,{x:-1,y:9,z:-26},{x:-6,y:2,z:1})}
  if(!S.k2&&t>=tP){S.k2=1;const f=[KC[0],.4,KC[2]];tele(kP2,f,ball_([f[0],f[1]+2.98,f[2]],[-.3,1.0,-23.6],TP),{x:-3,y:1,z:-2})}
  if(!S.k3&&t>=tE){S.k3=1;const f=[FK[0],.35,FK[2]];tele(kP3,f,ball_([f[0],f[1]+2.98,f[2]],[.6,1.0,-19.5],TE),{x:5,y:1,z:-2})}});
 // landing puffs: find when each launched doll's torso first comes down near the ground
 const firstLand=(b,t0)=>{for(let f=Math.ceil(t0*30)+6;f<b.rec.length;f++)if(b.rec[f][1]<1.4)return{t:f/30,p:[b.rec[f][0],0,b.rec[f][2]]};return null};
 for(const[b,t0,v]of[[gP[0],tGp,7],[kP[0],tKp,7],[kP2[0],tP,8],...cP.map(c=>[c[0],tC,6])]){const e=firstLand(b,t0);if(e)PEV.push({...e,v})}
 PEV.push({t:tC+.12,p:[0,3,SZ0],v:4});
 // ---------- door angles
 const slam=(u,a)=>u<0?0:u<.09?a*ss(u/.09):a*Math.exp(-(u-.09)*4.5)*cos((u-.09)*10);
 const doorA=t=>{let a=slam(t-tGp+.06,1.75)+slam(t-tKp+.06,1.75)+slam(t-tC+.05,-1.6);
  if(t>tGh&&t<tGp-.06)a-=.025*Math.abs(sin(t*38));if(t>word('a5',2)&&t<tKp-.06)a-=.025*Math.abs(sin(t*38));
  if(t>tOpen-.05&&t<tOpen+1.0)a+=1.35*sin(PI*cl((t-tOpen+.05)/1.05));
  if(t>tC-.25&&t<tC-.05)a-=.04*Math.abs(sin(t*40));
  if(t>tGin)a+=1.9*ss(cl((t-tGin)/.35));return a};
 const fdoorA=t=>slam(t-tE+.06,1.75)+(t>L.d1.start+.2&&t<tE-.06?-.025*Math.abs(sin(t*38)):0);
 // ---------- helpers
 const C=[K,GM,D,GR,LI,...TW.map(w=>w.c)];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;MT.g.visible=false};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 // Grandma's path: far down the street, then close, then the window, then inside
 const gmPos=t=>{if(t<L.a8.start-.1){const u=cl((t-L.a2.start)/(L.a4.end-L.a2.start));return[-2.0,0,lerp(50,45,u),PI,1]}
  if(t<L.b6.start-.1){const u=cl((t-L.a8.start)/(L.a9.end-L.a8.start));return[-1.6,0,lerp(23,19,u),PI,1]}
  if(t<tGin+.3)return[WIN[0]+1.15,0,SZ1+1.15,PI,0];return[GC[0],0,GC[2],PI,0]};
 const sledAt=t=>{const[x,,z,,w]=gmPos(t);if(w){sled.position.set(x-.2,0,z+3.6);return}sled.position.set(-3.6,0,-.6);sled.rotation.y=.3};
 const holdSW=(c,on_=true)=>{if(!on_)return;aim(c.aL,.3,.15,1);aim(c.aR,-.3,.15,1)};
 const townAt=t=>{TW.forEach((w,i)=>{const c=w.c;c.g.visible=true;
  if(t>=tC){c.rag(cP[i].map(b=>play(b,t)));return}
  let x=w.p[0],z=w.p[1],ry=0;const pk=(i==6||i==7)&&t<L.a9.start;if(pk){x=PEEK[i-6][0];z=PEEK[i-6][1]}
  if(t>=tRun){const u=ss(cl((t-tRun)/(tC-tRun)));x=lerp(x,CL[i][0],u);z=lerp(z,CL[i][2]+.6,u);c.place(x,0,z,0);c.run(t+w.ph,3,1,2);c.f({wide:1,brow:1,open:.6,mood:'grit'});return}
  c.place(x,0,z,ry);c.idle(t+w.ph);
  const tw=t>=L.b5.start&&t<L.b6.start+.2?[.7,0]:t>=L.b6.start+.2?[.8,.1]:t>=tIn-.1?[.2,-.1]:[0,0];
  c.f({blink:((t+w.ph)%3.3)<.12?1:0,mood:pk?'smile':'flat',look:tw,wide:t>=L.b6.start?1:t>=tIn?.6:0,brow:t>=L.b6.start?1:0,open:pk&&t>=L.h1.start&&t<L.h1.end+.1?.8:0});
  if(pk&&t>=L.h1.start&&t<L.h1.end+.2){aim(c.aL,-.4,1,.2);aim(c.aR,.4,1,.2)}
  if(t>=L.b6.start+.1){c.head.rotation.y=-.5}})};
 const duckAt=t=>{if(t>=tC){const r=play(dP[0],t),q=new T.Quaternion(r[3],r[4],r[5],r[6]),o=V(0,-2.4,0).applyQuaternion(q);D.g.visible=true;D.g.position.set(r[0]+o.x,r[1]+o.y,r[2]+o.z);D.g.quaternion.copy(q);return}
  if(t>=tRun){const u=ss(cl((t-tRun)/(tC-tRun)));D.place(lerp(DP[0],DP[0]+.8,u),0,lerp(DP[2],-6.0,u),0);D.run(t,3,1,2);return}
  D.place(DP[0],0,DP[2],.35);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2,look:[.4,0]})};
 const kevAt=t=>{K.g.visible=true;kSW.visible=kSWarm[0].visible=kSWarm[1].visible=t>=tP;
  if(t<L.a2.start-.2){K.g.visible=false;return}
  if(t<L.a5.start-.05){K.place(-2.6,0,3.2,0);K.idle(t);return}
  if(t<tKp){K.place(DOORP[0],0,DOORP[2],PI);K.idle(t);aim(K.aL,-.2,.35,1);aim(K.aR,.2,.35,1);return}
  if(t<L.a7.start-.05){K.rag(kP.map(b=>play(b,t)));return}
  if(t<L.a9.start-.05){K.place(3.6,0,7.6,-.15);K.idle(t);return}
  if(t<tOpen+.1){K.place(-.9,0,-2.5,PI);K.idle(t);aim(K.aL,.0,.3,1);aim(K.aR,.3,.3,1);return}
  if(t<tIn){const u=ss(cl((t-tOpen-.1)/(tIn-tOpen-.1)));K.place(lerp(-1.7,KIN[0],u),0,lerp(-2.5,KIN[2],u),PI);K.run(t,3,1,3);return}
  if(t<tRun-.05){K.place(KIN[0],0,KIN[2],PI);K.idle(t);return}
  if(t<L.c1.start-.05){K.place(KW[0],0,KW[2],PI-.3);K.idle(t);return}
  if(t<tP){K.place(KC[0],0,KC[2],0);K.idle(t);return}
  if(t<L.d1.start-.05){K.rag(kP2.map(b=>play(b,t)));return}
  if(t<tE){K.place(FK[0],0,FK[2],PI);K.idle(t);aim(K.aL,-.2,.35,1);aim(K.aR,.2,.35,1);return}
  K.rag(kP3.map(b=>play(b,t)))};
 // ---------- the world in every shot
 const world=(t,fz=0)=>{street.visible=true;st.light('day',0,fz);st.s.fog=new T.Fog(0xe4f2ff,120,300);snowAt(t,fz);
  ON.forEach(o=>o.visible=true);
  MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});MT.snore?.(t);
  door.rotation.y=doorA(t);fdoor.rotation.y=fdoorA(t);puffAt(t);
  BW.forEach((b,i)=>put(BWM[i],play(b,t)));
  townAt(t);duckAt(t);
  // Greg2
  if(t<tGp){GR.place(DOORP[0],0,DOORP[2],PI);GR.idle(t);const ph=t>tGh;aim(GR.aL,-.2,ph?.35:-1,ph?1:.1);aim(GR.aR,.2,ph?.35:-1,ph?1:.1);GR.body.rotation.x=ph?.12:0;GR.f({mood:'flat',wide:t>tGp-.25?1:0})}
  else GR.rag(gP.map(b=>play(b,t)));
  // Linda in her bin
  const lup=t>=L.a6.start-.25&&t<L.a7.end+.3?ss(cl((t-L.a6.start+.25)/.25)):0;LI.place(BIN[0],lerp(-3.6,-.9,lup),BIN[2],-.35);LI.idle(t);LI.g.visible=lup>0;
  lid.position.set(BIN[0]+lup*1.3,2.38+lup*.6,BIN[2]-lup*.2);lid.rotation.set(0,0,lup*.9);
  // Grandma
  const[gx,gy,gz,gry,walk]=gmPos(t);GM.place(gx,gy,gz,gry);GM.idle(t);if(walk&&!(t>=L.a3.start&&t<L.a3.end+.1))GM.run(t,1.1,.3);
  GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0});sledAt(t);
  if(walk){GM.g.updateMatrixWorld(true);const h=GM.aL.localToWorld(V(0,-1.7,0));rope.hang([h.x,h.y,h.z],[sled.position.x,.8,sled.position.z-2.1],.6)}else rope.visible=false;
  tape.visible=t>=L.a8.start-.1&&t<L.a9.end;if(tape.visible)holdSW(GM);
  // the sweater in her hands
  const sOn=(t>=L.a2.start&&t<L.a8.start-.1)||(t>=L.b6.start-.1&&t<tP);SW.visible=sOn;
  if(sOn){holdSW(GM);GM.g.updateMatrixWorld(true);const p=GM.g.localToWorld(V(0,2.75,1.9));SW.position.copy(p);SW.quaternion.copy(GM.g.quaternion);
   if(t>=word('a3',7)-.1&&t<L.a3.end+.4)SW.rotateY(2*PI*ss(cl((t-word('a3',7)+.1)/.7)));
   if(t>=tPush){const u=ss(cl((t-tPush)/.15));SW.translateZ(-.5*u)}}
  kevAt(t)};
 // camera occlusion: hide characters between the camera and the target
 const OCC=()=>[[K],[GM],[D],[GR],[LI],...TW.map(w=>[w.c])];
 const cpos=c=>c!==D&&c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const[c]of OCC()){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.2){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.4)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const hideNear=(p,r)=>{for(const c of C)if(c.g.visible&&cpos(c).distanceTo(V(...p))<r)c.g.visible=false};
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y=k*m(id,t)};
 const pk=(t,w)=>t>w&&t<w+.22?.05:0;
 // the shot through the door glass, from inside the shop
 const doorCam=(t,k=0)=>look([.8,4.45,lerp(-10.6,-10.0,k)],[-.5,4.5,-2.6],34,0,t,[K,GR]);
 const kFar=(t,id)=>look([-1.8,4.9,10.8],[-2.6,4.25,3.2],38,0,t,[K]);
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/2.6)),f=ss(cl((t-tGp)/.9));look([lerp(6.4,5.2,k)+f*1.5,lerp(6.2,5.4,k)+f*.6,lerp(9.5,8.0,k)+f*4],[lerp(-.6,-.6,k)+f*-2.2,lerp(3.6,3.6,k),lerp(-2.8,-2.8,k)+f*8],44,t>tGp&&t<tGp+.25?.08:0,t,[GR]);
  ov.push(()=>{if(t<tGp){lab('GREG2',[DOORP[0],6.2,DOORP[2]],40,'#ffffff');lab('PULL',[-.4,2.0,SZ1+.5],44,'#ff5a4d')}if(t>=tGp)big('BONK!','#ffd92e',back((t-tGp)/.12),620,-.1,150)})},
 h1(t){world(t);const a=t-L.h1.start;look([2.4,5.6,20.5],[.2,3.0,1.0],42,a<.3?.05:0,t,[GR,...TW.map(w=>w.c)]);
  ov.push(()=>{const r=play(gP[0],t);lab('GREG2 (PUSHED)',[r[0],r[1]+2.6,r[2]],38,'#ffffff');lab('???',[3.2,6.2,-4.8],40,'#ffd92e')})},
 a2(t){world(t);kF(t,'a2',{wide:.6,brow:1,look:[.2,.1]});bob(K,'a2',t,.03);const w=word('a2',4);
  if(t<w+.5)kFar(t,'a2');else{{const z=gmPos(t)[2];look([-1.2,5.0,z-8.4],[-2.0,4.3,z],36,0,t,[GM])};ov.push(()=>lab('GRANDMA (300 FT)',[-2,6.6,48],40,'#ff9ad5'))}},
 a3(t){world(t,45);gF(t,'a3',{brow:1,wide:.4});bob(GM,'a3',t);const k=ss(cl((t-L.a3.start)/2)),z=gmPos(t)[2];look([-1.3,lerp(5.0,4.9,k),z-lerp(8.4,7.4,k)],[-2.0,4.3,z],36,0,t,[GM]);
  ov.push(()=>{if(t>word('a3',7))lab('(BOTH SIDES)',[-2,1.3,47],40,'#ffffff')})},
 a4(t){world(t);kF(t,'a4',{wide:1,brow:1,look:[sin(t*9)*.8,.1]});K.head.rotation.y=.5*sin(t*7);bob(K,'a4',t,.04);kFar(t,'a4');
  ov.push(()=>{if(t>word('a4',4))lab('SHOE SHOP →',[0,7.5,-4],46,'#ffd92e')})},
 a5(t){world(t);if(t<tKp){K.f({open:m('a5',t),mood:'flat',look:[0,.55],brow:.4});K.head.rotation.x=-.12;bob(K,'a5',t,.03);doorCam(t,ss(cl((t-L.a5.start)/1)));
   ov.push(()=>{lab(['PULL.','PULL.','PULL.'][Math.min(2,L.a5.words.filter(w=>t>=w[1]).length-1)]||'',[-1.6,6.4,-3.4],44,'#ffffff');if(t>word('a5',2)+.15)lab('*PUSH*',[-.4,2.6,-3.3],50,'#ff5a4d')})}
  else{const u=ss(cl((t-tKp)/.9));st.look([lerp(8.5,8.0,u),6.4,lerp(15.5,15,u)],[lerp(1.2,2.8,u),2.8,lerp(-1.5,3.5,u)],44,0,t<tKp+.25?.08:0,t);
   ov.push(()=>{big('BONK!','#ffd92e',back((t-tKp)/.12),620,-.1,150)})}},
 a6(t){world(t);LI.f({open:m('a6',t),mood:'flat',brow:-.6,wide:.3,look:[-.6,-.3]});bob(LI,'a6',t);look([3.2,4.6,13.6],[4.9,3.4,5.6],40,0,t,[LI,K]);
  ov.push(()=>{const r=play(kP[0],t);lab('KEVIN (IN SNOW)',[r[0],r[1]+1.8,r[2]],36,'#ffffff')})},
 a7(t){world(t);kF(t,'a7',{wide:.8,brow:1,look:[-.3,0]});bob(K,'a7',t,.04);aim(K.aL,-.6,.6,.6);aim(K.aR,.6,.6,.6);look([4.1,4.9,14.6],[3.5,4.25,7.6],38,0,t,[K]);
  ov.push(()=>{if(t>word('a7',6))lab('HANDS: PUSH. EYES: PULL.',[3.6,1.4,8.4],40,'#ffd92e')})},
 a8(t){world(t,20);gF(t,'a8',{brow:1,wide:.4,look:[0,.2]});bob(GM,'a8',t);const k=ss(cl((t-L.a8.start)/2));{const z=gmPos(t)[2];look([-.9,5.0,z-lerp(8,7.2,k)],[-1.6,4.3,z],38,0,t,[GM])}
  ov.push(()=>{lab('GRANDMA (60 FT)',[-1.6,6.6,20],38,'#ff9ad5')})},
 a9(t){world(t);K.f({open:m('a9',t),mood:'grit',blink:t>word('a9',1)?1:0,brow:-.8});bob(K,'a9',t,.03);if(t<tOpen+.1){aim(K.aL,-.1,.3,1);aim(K.aR,.25,.3,1)}doorCam(t,1);
  ov.push(()=>{if(t>tOpen)lab('*PULL*',[-1.2,2.4,-3.3],50,'#7ef0b0')})},
 b1(t){world(t);const cut=word('b1',2)+.25;
  if(t<cut){kF(t,'b1',{wide:.4,brow:.6,mood:'smile',look:[0,.3]});aim(K.aL,-.6,.9,.3);aim(K.aR,.6,.9,.3);bob(K,'b1',t,.05);look([.4,5.0,-12.8],[KIN[0],4.25,KIN[2]],38,0,t,[K])}
  else{K.f({wide:1,brow:1,look:[0,0]});const k=ss(cl((t-cut)/1.2));look([2.6,lerp(6.3,6.6,k),-4.6],[-.4,3.6,lerp(-12,-12.8,k)],54,0,t);hideNear([2.6,6.4,-4.6],4.2);ov.push(()=>lab('THE WHOLE TOWN (HIDING)',[0,6.4,-12.8],40,'#ffd92e'))}},
 b2(t){world(t);dF(t,'b2',{look:[.3,0]});D.body.position.y=.05*m('b2',t);aim(D.aR,.3,.8,.6);look([-2.2,5.0,-4.6],[DP[0],4.2,DP[2]],38,0,t,[D])},
 b3(t){world(t);kF(t,'b3',{wide:.5,brow:-.6,look:[-.6,0]});bob(K,'b3',t,.04);aim(K.aR,.6,.4,.7);look([.6,5.0,-12.8],[KIN[0],4.25,KIN[2]],38,0,t,[K])},
 b4(t){world(t);dF(t,'b4',{brow:.9,look:[.3,0]});D.body.position.y=.05*m('b4',t);aim(D.aR,.3,.2,1);const k=ss(cl((t-L.b4.start)/2));look([-2.2,5.0,lerp(-4.6,-5.0,k)],[DP[0],4.2,DP[2]],38,0,t,[D]);
  ov.push(()=>{if(t>word('b4',4))lab('NOBODY (EVER)',[DP[0]+.4,2.2,DP[2]+1],40,'#ffffff')})},
 b5(t){world(t);kF(t,'b5',{wide:.8,brow:1,look:[0,0]});const k=ss(cl((t-L.b5.start)/1));look([.6,5.0,lerp(-12.8,-11.6,k)],[KIN[0],4.3,KIN[2]],38,pk(t,L.b5.end),t,[K]);
  ov.push(()=>{if(t>L.b5.end-.1)lab('(THE DOOR GUY)',[KIN[0],2.0,KIN[2]],40,'#ffd92e')})},
 b6(t){world(t);gF(t,'b6',{brow:1,wide:.6});bob(GM,'b6',t);look([2.2,4.8,-11.4],[WIN[0]+1.1,4.5,SZ1+1.1],34,0,t,[GM]);
  ov.push(()=>{if(t>word('b6',3))lab('SHE KNOWS',[WIN[0]+1.1,6.4,SZ1],44,'#ff5a4d')})},
 h2(t){world(t);const a=t-L.h2.start,cut=tC+1.15;
  if(t<tC){look([3.9,6.9,-15.5],[0,3.2,-5],50,0,t);hideNear([3.9,6.9,-15.5],5.4);ov.push(()=>lab('EVERYBODY: PUSH!',[0,6.6,-6],46,'#ff5a4d'))}else if(t<cut){st.look([-8.5,9.5,-40],[.3,2.6,-20],44,0,t<tC+.45?.18:0,t);ov.push(()=>{if(t<tC)lab('EVERYBODY: PUSH!',[0,6.6,-8],46,'#ff5a4d');if(t>=tC)big('BOOM!','#ffd92e',back((t-tC)/.12),620,-.1,160)})}
  else{K.f({wide:1,brow:1,look:[.3,.2]});look([.6,5.4,-19.5],[KW[0]-.6,3.8,KW[2]],40,0,t,[K]);ov.push(()=>{lab('KEVIN (ALONE)',[KW[0],6.6,KW[2]],40,'#ffffff')})}},
 c1(t){world(t);gF(t,'c1',{brow:1,wide:.4});bob(GM,'c1',t);look([1.8,4.9,-14.2],[GC[0],4.4,GC[2]],38,0,t,[GM])},
 c2(t){world(t);gF(t,'c2',{brow:.8,look:[0,0]});bob(GM,'c2',t);const k=ss(cl((t-L.c2.start)/2));look([1.8,4.9,lerp(-14.2,-13.4,k)],[GC[0],4.4,GC[2]],38,pk(t,word('c2',6)),t,[GM]);
  ov.push(()=>{if(t>word('c2',6))lab('PULL-OVER',[GC[0]-1.2,2.3,GC[2]],48,'#7ef0b0')})},
 c3(t){world(t);kF(t,'c3',{wide:.5,brow:-1,mood:'grit',look:[.6,0]});bob(K,'c3',t,.04);
  if(t>=tPush-.1){aim(K.aL,-.15,.3,1);aim(K.aR,.15,.3,1)}else{aim(K.aL,-.6,-.4,.6);aim(K.aR,.6,-.4,.6)}look([2.6,5.0,-5.2],[KC[0],4.3,KC[2]],38,pk(t,tPush),t,[K,GM]);
  ov.push(()=>{if(t>tPush)lab('*PUSH*',[KC[0]+1.4,3.0,KC[2]],50,'#ff5a4d')})},
 h3(t){world(t,-15);const a=t-L.h3.start;look([3.6,6.0,-31.5],[lerp(-1.2,-.4,ss(a/1.2)),lerp(4.6,3.2,ss(a/1.2)),lerp(-11,-21,ss(a/1.2))],48,a<.35?.12:0,t,[K]);
  ov.push(()=>{const r=play(kP2[0],t);lab('KEVIN (PULLED OVER)',[r[0],r[1]+2.2,r[2]],38,'#ffffff');if(a<.5)big('BOING!','#ffd92e',back(a/.12),620,-.1,150)})},
 d1(t){world(t,-25);kF(t,'d1',{wide:.3,brow:.4,look:[0,.5],blink:0});bob(K,'d1',t,.03);K.head.rotation.x=-.1;look([.25,4.45,FZ-8],[FK[0],4.5,FK[2]],34,0,t,[K]);
  ov.push(()=>{if(t<tE)lab('PULL',[FK[0]-.6,2.2,FZ+.3],46,'#ff5a4d');if(t>=tE)big('BONK!','#ffd92e',back((t-tE)/.12),620,-.1,150)})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const ft=t=>{if(t<L.a8.start)return Math.round(lerp(300,240,cl((t-L.a2.start)/(L.a7.end-L.a2.start)))/10)*10;if(t<L.b1.start)return Math.round(lerp(70,30,cl((t-L.a8.start)/(L.a9.end-L.a8.start)))/5)*5;return Math.round(lerp(20,8,cl((t-L.b1.start)/(L.b6.start-L.b1.start))))};
 const left=t=>{if(t<L.a2.start)return['SIGN SAYS','PULL',R_];if(t<L.b6.start)return['GRANDMA IS',ft(t)+' FT',ft(t)>100?Y:R_];if(t<tC)return['GRANDMA IS','OUTSIDE',R_];if(t<tGin+.3)return['THE TOWN IS','GONE',R_];if(t<L.d1.start)return['GRANDMA IS','INSIDE',R_];return['SIGN SAYS','PULL',R_]};
 const right=t=>{if(t<tGp)return['GREG2 DID','PUSH',R_];if(t<L.a2.start)return['GREG2 IS','IN SNOW',R_];if(t<L.a5.start)return['KEVIN IS','EXPOSED',Y];if(t<tKp)return['KEVIN READ','PULL x3',G_];if(t<L.a7.end)return['KEVIN DID','PUSH',R_];
  if(t<tOpen)return['KEVIN IS','EXPOSED',Y];if(t<L.b5.start)return['KEVIN IS','HIDDEN!',G_];if(t<L.b6.start)return['KEVIN IS','A DOOR',R_];if(t<tC)return['KEVIN IS','DOOMED',R_];if(t<L.c1.start)return['KEVIN IS','ALONE',R_];
  if(t<tPush)return['KEVIN IS','CORNERED',R_];if(t<tP)return['KEVIN DID','PUSH',R_];if(t<L.d1.start)return['KEVIN WEARS','HER FACE',R_];if(t<tE)return['KEVIN READ','PULL x2',G_];return['KEVIN DID','PUSH',R_]};
 const chg=[tGp,L.a2.start,L.a5.start,tKp,L.a7.end,tOpen,L.b5.start,L.b6.start,tC,L.c1.start,tPush,tP,L.d1.start,tE];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
