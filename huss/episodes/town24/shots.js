import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town24: In this town, the more times you press a button, the faster it works. Greg2 mashes the crossing button, the WALK light comes on
// instantly and two cars stop so hard they flip over the crossing (frame 1, physics). HUSS = the town's press chant.
// Kevin lives in the snow and is freezing; the soup van across the road closes in one minute. One press = a forty-minute wait (the duck,
// crossing guard). He presses a hundred times: WALK lasts a millisecond. Everybody presses a hundred times: nobody has crossed since 2019
// (the whole kerb is camping at their own buttons). Grandma: "You don't need a button. You are my little BUTTON!" Boop: Kevin jolts forward.
// "Holy shit. I'm a button." Grandma presses him 2,417 times (HUSS): he rockets across the road and straight through the soup van (physics),
// into the shop wall. Toaster (the chef): "You went THROUGH my van!" "But I'm ACROSS!" Grandma, on the side he left, catches a bowl that
// flew out of the blast: "The soup landed over HERE!" "...Oh, fuck." He presses the button on this side: "One press." Duck: "Forty minutes." (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const H1=L.h1.hits,tW=L.h1.end+.05;// Greg2's WALK
 const tK1=word('a3',2)+.05;// Kevin's one press
 const tM0=word('a5',2),tM1=L.a5.end+.2,tKW=L.a5.end+.22;// Kevin mashes; WALK for one frame
 const tBoop=word('b1',4)+.06;
 const H2=L.h2.hits,tL=L.h2.end+.02,tImp=L.b4.end+.1;
 const tBowl=tImp+1.15;// the bowl lands in Grandma's hands
 const tK2=word('b9',1)+.05;
 // ---------- layout: the crossing at z=CZ, Kevin's side x>0, the soup van parked on the crossing at the far kerb
 const CZ=1.3,KP=[9.3,0,2.5],GP=[10.1,0,3.9],DP=[8.9,0,-1.4],RP=[7.6,CZ],LP=[-8.4,-1.6];
 const VX0=-7.4,VX1=-3.8,VZ0=-1.6,VZ1=4.2,VC=[(VX0+VX1)/2,0,(VZ0+VZ1)/2];
 const KL=[-9.5,0,-.1],KB=[-9.8,0,-.6],DL=[-9.3,0,-3.4],TOP=[-5.4,0,2.0];
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),TO=new W.Toaster();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 TO.toast.visible=false;
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8);
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 // the sweater of Grandma's face (town22), worn since then
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const SWM=new T.MeshStandardMaterial({map:swTex,roughness:.9});
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),SWM);f.position.z=.57;kSW.add(f)}K.tor.add(kSW);kMark.position.z=.62;kMark.position.y=-.62;kMark.scale.setScalar(.7);
 for(const a of[K.aL,K.aR])a.add(at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0));
 // soup pot Kevin wears after the crash
 const pot=G(at(cyl(.78,.7,.9,0x9aa4b4,20,{metalness:.5,roughness:.3}),0,0,0),at(cyl(.7,.7,.06,0xe8962c,20),0,-.5,0));for(const s of[-1,1])pot.add(at(box(.4,.12,.16,0x2a2f3c,.04),s*.92,.2,0));pot.position.set(0,1.75,0);pot.rotation.set(PI,0,.15);K.head.add(pot);
 // the duck: crossing guard with a lollipop STOP sign
 {const s=sign('CROSSING GUARD',1.6,.42,{bg:'#c8ff2e',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,2.45,.68);D.body.add(s)}
 const lolly=G(at(cyl(.08,.08,3.6,0xf4f4f6,8),0,1.8,0));{const s=sign('STOP',1.4,1.4,{bg:'#d11f33',fg:'#ffffff',border:'#ffffff',size:200});s.position.set(0,4.2,0);lolly.add(s)}lolly.position.set(1.75,0,.35);D.body.add(lolly);
 // Toaster: the soup chef (town07 chef), a bit smaller so he fits in the van
 const soot=W.mat(0x7a2420,{roughness:1});
 // ---------- set: snowy street (town18-23)
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 const MT=new W.Mountain();MT.name='';
 // zebra crossing
 for(let i=0;i<8;i++){const s=box(.95,.04,4.6,0xfafafa,.01);s.position.set(-6.3+i*1.8,.03,CZ);s.castShadow=false;on(s)}
 for(const z of[CZ-3.0,CZ+3.0]){const s=box(13,.04,.3,0xfafafa,.01);s.position.set(0,.03,z);s.castShadow=false;on(s)}
 // pedestrian signals: canvas faces
 const pedTex=(walk)=>canvasTex(256,320,x=>{x.fillStyle='#15151c';x.fillRect(0,0,256,320);const c=walk?'#5dff8a':'#ff3b30';x.fillStyle=c;
  if(walk){x.fillRect(110,40,40,40);x.save();x.translate(128,150);x.rotate(.25);x.fillRect(-18,-60,36,90);x.restore();x.fillRect(80,190,26,80);x.fillRect(150,175,26,85);x.fillRect(70,110,26,60);x.fillRect(160,100,26,60)}
  else{x.fillRect(100,60,56,110);for(let i=0;i<4;i++)x.fillRect(100+i*14,30,10,40);x.fillRect(70,110,34,50)}
  x.font='900 60px Inter';x.textAlign='center';x.fillText(walk?'WALK':'WAIT',128,300)});
 const WALKm=new T.MeshBasicMaterial({map:pedTex(1)}),WAITm=new T.MeshBasicMaterial({map:pedTex(0)});
 const pole=(x,z,face)=>{const g=on(G(at(cyl(.13,.15,6.2,0x2a2f3c,10),0,3.1,0)));g.position.set(x,0,z);
  const head=G(box(1.0,1.25,.5,0x2a2f3c,.06));const scr=new T.Mesh(new T.PlaneGeometry(.86,1.07),WAITm);scr.position.z=.26;head.add(scr);head.position.set(0,5.4,0);head.rotation.y=face;g.add(head);
  // the button box on the pavement side
  const bx=G(box(.5,.8,.6,0xf2c21a,.06));bx.add(at(box(.08,.3,.3,0xd11f33,.04),.26,-.12,0));const pl=sign('PRESS',.55,.22,{bg:'#15151c',fg:'#ffffff',border:'#15151c',size:150});pl.position.set(.27,.2,0);pl.rotation.y=PI/2;bx.add(pl);
  const lamp=new T.Mesh(new T.PlaneGeometry(.3,.14),WAITm);lamp.position.set(.27,.22,0);lamp.rotation.y=PI/2;lamp.visible=false;bx.add(lamp);
  bx.position.set(0,3.3,0);bx.rotation.y=face+PI/2;g.add(bx);g.scr=scr;g.btn=bx.children[1];g.bx=bx;return g};
 const RPole=pole(RP[0],RP[1],-PI/2),LPole=pole(LP[0],LP[1],PI/2);// heads face across the road
 RPole.children[1].rotation.y=PI/2;LPole.children[1].rotation.y=-PI/2;// signal heads face the far side
 const btnW=(pl)=>{pl.updateMatrixWorld(true);return pl.btn.getWorldPosition(V())};
 // the camping kerb: townies at their own buttons, tents, beards
 const TWI=[0,1,2,3,4,5,9,10],TWZ=[-5.2,-8.6,-12,-15.4,8.4,11.8,15.2,18.6];
 const TW=TWI.map((ti,i)=>{const c=mk(ti);const p=pole(7.9,TWZ[i]-.9,-PI/2);p.children[1].visible=false;if(i%2==0)c.head.add(at(box(1.18,.62,.3,[0x6b4423,0x2a1712,0xc7452b,0x8a6a3c][i%4],.12),0,.08,.62));return{c,p,z:TWZ[i],ph:i*.83}});
 const tentC=[0xff7a1a,0x1fb36b,0x2f6fd0,0xe23a4e];
 TWZ.forEach((z,i)=>{if(i%2)return;const tn=on(G(at(cyl(.02,1.6,2.2,tentC[i%4],4,{roughness:.8}),0,1.1,0,0,PI/4,0)));tn.position.set(10.2,0,z+1.8)});
 {const s=on(sign('WAITING TO CROSS\nSINCE 2019',3.0,1.3,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(10.4,3.9,6.6);s.rotation.y=-PI/2+.35}
 {const s=on(sign('PRESS = HUSS!\n(MORE = FASTER)',3.0,1.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(10.3,3.9,-2.9);s.rotation.y=-PI/2+.3}
 {const s=on(sign('DAY 2,417',1.8,.7,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:110}));s.position.set(10.25,1.5,9.2);s.rotation.y=-PI/2+.2}
 {const s=on(sign('BUTTON\n(DOES WORK)\n(TOO WELL)',1.5,1.1,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70}));s.position.set(7.6,1.9,CZ-.45);s.rotation.y=PI/2}
 // ---------- the soup van (loose blocks, weightless until Kevin goes through it)
 const VW=W.mat(0xfff0c8,{roughness:.6}),VR=W.mat(0xd8352a,{roughness:.6});
 const chassis=on(G(at(box(VX1-VX0,.35,VZ1-VZ0,0x2a2f3c,.05),0,1.0,0)));chassis.position.set(VC[0],0,VC[2]);
 for(const[x,z]of[[VX0+.5,VZ0+1],[VX1-.5,VZ0+1],[VX0+.5,VZ1-1],[VX1-.5,VZ1-1]])on(at(cyl(.55,.55,.4,0x16181f,16),x,.55,z,0,0,PI/2));
 const VB=[];// {sz:[w,h,d],p:[x,y,z],m:mesh}
 const vb=(w,h,d,x,y,z,mm)=>{const b=box(w,h,d,mm,.04);add(b);VB.push({sz:[w,h,d],p:[x,y,z],m:b});return b};
 const ROW=[[1.2,2.6],[2.6,3.9],[3.9,4.4]],ZC=4,ZW=(VZ1-VZ0)/ZC,Tk=.26;
 ROW.forEach(([y0,y1],r)=>{for(let j=0;j<ZC;j++){const z=VZ0+ZW*(j+.5);
  if(!(r==1&&(j==1||j==2)))vb(Tk,y1-y0-.02,ZW-.02,VX1-Tk/2,(y0+y1)/2,z,r==0?VR:VW);// +x side, hatch in the middle row
  vb(Tk,y1-y0-.02,ZW-.02,VX0+Tk/2,(y0+y1)/2,z,r==0?VR:VW)}
  for(const zz of[VZ0+Tk/2,VZ1-Tk/2])for(let i=0;i<2;i++){const xw=(VX1-VX0-2*Tk)/2;vb(xw-.02,y1-y0-.02,Tk,VX0+Tk+xw*(i+.5),(y0+y1)/2,zz,r==0?VR:VW)}});
 for(let i=0;i<2;i++)for(let j=0;j<ZC;j++){const xw=(VX1-VX0)/2;vb(xw-.02,.3,ZW-.02,VX0+xw*(i+.5),4.55,VZ0+ZW*(j+.5),VW)}
 {const s=sign('HOT SOUP',4.4,1.3,{bg:'#d8352a',fg:'#ffffff',border:'#15151c',size:140});const b=G(s);s.rotation.y=PI/2;add(b);VB.push({sz:[.2,1.3,4.4],p:[VX1-.6,5.4,VC[2]],m:b})}
 {const s=sign('CLOSING IN\n1 MIN',1.1,.9,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});const b=G(s);s.rotation.y=PI/2;add(b);VB.push({sz:[.1,.9,1.1],p:[VX1+.02,1.9,VZ0+.8],m:b})}
 {const s=sign('SOUP OF THE DAY:\nSOUP',1.1,.9,{bg:'#15151c',fg:'#ffffff',border:'#15151c',size:80});const b=G(s);s.rotation.y=PI/2;add(b);VB.push({sz:[.1,.9,1.1],p:[VX1+.02,1.9,VZ1-.8],m:b})}
 // counter shelf, pots and bowls inside
 VB.push({sz:[.7,.12,ZW*2],p:[VX1-.2,2.6,VC[2]],m:add(box(.7,.12,ZW*2,0xb9c0cc,.03))});
 const POTS=[],BOWLS=[];
 for(let i=0;i<3;i++){const g=G(at(cyl(.55,.5,.8,0x9aa4b4,16,{metalness:.5,roughness:.3}),0,0,0),at(cyl(.5,.5,.05,0xe8962c,16),0,.38,0));add(g);POTS.push({p:[VX0+1.1,1.6,VZ0+1.2+i*1.7],m:g})}
 const bowlM=()=>G(at(cyl(.5,.3,.36,0xffffff,16),0,0,0),at(cyl(.45,.45,.04,0xe8962c,16),0,.16,0));
 for(let i=0;i<5;i++){const g=bowlM();add(g);BOWLS.push({p:[VX1-.25,2.86,VZ0+1.8+i*.55],m:g})}
 // Grandma's bowl, flying back over the road
 const gBowl=add(bowlM());const spoon=G(at(box(.1,.9,.1,0xd0d4dc,.03,{metalness:.5}),0,.45,0),at(ball(.16,0xd0d4dc),0,-.02,0));spoon.position.set(.1,.2,0);spoon.rotation.z=-.3;gBowl.add(spoon);
 // soup splash particles
 const NSP=150,sp=new T.InstancedMesh(new T.SphereGeometry(.22,8,6),W.mat(0xe8962c,{roughness:.4}),NSP);sp.frustumCulled=false;on(sp);const SPR=rng(31),SPD=Array.from({length:NSP},()=>[SPR()*2*PI,SPR(),SPR(),.5+SPR()*.9]);
 const M4=new T.Matrix4(),Q0=new T.Quaternion();
 const splashAt=t=>{const u=t-tImp;for(let i=0;i<NSP;i++){const[a,r1,r2,sc]=SPD[i];let x=0,y=-50,z=0,s=0,f=1;if(u>0){const vx=-6-14*r1+cos(a)*5,vz=sin(a)*9*r2,vy=5+10*r2;let tt=u;const tg=(vy+Math.sqrt(vy*vy+2*28*3.2))/28;if(tt>tg){tt=tg;f=0}x=-4.2+vx*tt;z=VC[2]+vz*tt;y=Math.max(.05,3.2+vy*tt-14*tt*tt);s=sc;if(!f){x+=(i%2?1:-1)*.01}}
  M4.compose(V(x,y,z),Q0,f?V(s,s,s):V(s*2.2,s*.18,s*2.2));sp.setMatrixAt(i,M4)}sp.instanceMatrix.needsUpdate=true};
 // cars
 const mkCar=c=>{const v=W.car(c);v.position.y=-1.1;const g=G(v);add(g);return g};
 const carA=mkCar(0x2f6fd0),carB=mkCar(0xf2b92c);
 // snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,z0=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z+z0);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.75),R=rng(20);
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,9).setTranslation(-11.4,6,1.3));// the shop fronts on the far side
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,9).setTranslation(11.4,6,1.3));
 const park=x=>{const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const kP=park(60);
 const VG=0x0004FFF9;// van pieces: not with each other, not with Kevin
 const vbB=VB.map(o=>{const b=S.add(['box',...o.sz],o.p,{dens:.3,fr:.6,groups:VG});b.setGravityScale(0,true);b.sleep();return b});
 const potB=POTS.map(o=>{const b=S.add(['cyl',.55,.8],o.p,{dens:.4,groups:VG});b.setGravityScale(0,true);b.sleep();return b});
 const bowlB=BOWLS.map(o=>{const b=S.add(['cyl',.5,.36],o.p,{dens:.3,groups:VG});b.setGravityScale(0,true);b.sleep();return b});
 const chB=S.add(['box',VX1-VX0,.35,VZ1-VZ0],[VC[0],1.0,VC[2]],{dens:2,groups:VG});chB.setGravityScale(0,true);chB.sleep();
 const CG=0x0008FFF7;
 const cA=S.add(['box',2.3,2.2,4.6],[3.4,1.2,-60],{dens:.5,fr:.5,groups:CG}),cB=S.add(['box',2.3,2.2,4.6],[-1.2,1.2,60],{dens:.5,fr:.5,groups:CG});
 for(const c of[cA,cB])c.setGravityScale(0,true);
 const VCAR=26,zA=t=>-5.2-VCAR*(tW-t),zB=t=>7.8+VCAR*(tW-t);
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const tele=(Pp,f,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1],z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const ball_=(p,tg,Tf)=>({x:(tg[0]-p[0])/Tf,y:(tg[1]-p[1])/Tf-.5*W.GRAV*Tf,z:(tg[2]-p[2])/Tf});
 let tHit=tImp;
 S.run(TM.dur+.3,t=>{
  if(t<tW){cA.setTranslation({x:3.4,y:1.15,z:zA(t)},true);cA.setLinvel({x:0,y:0,z:VCAR},true);cB.setTranslation({x:-1.2,y:1.15,z:zB(t)},true);cB.setLinvel({x:0,y:0,z:-VCAR},true)}
  else if(!S.cf){S.cf=1;for(const[c,s]of[[cA,1],[cB,-1]]){c.setGravityScale(1,true);c.setLinvel({x:0,y:9,z:s*15},true);c.setAngvel({x:s*7.5,y:s*.6,z:s*.8},true)}}
  if(!S.kl&&t>=tL){S.kl=1;const f=[KP[0],.4,KP[2]];tele(kP,f,ball_([f[0],f[1]+2.98,f[2]],[VC[0],3.4,CZ],tImp-tL),{x:0,y:0,z:0})}
  if(S.kl&&!S.vh&&kP[0].translation().x<VX1+.4){S.vh=1;tHit=t;const O=V(VX1,2.9,CZ);
   const blast=(b,k=1)=>{const p=b.translation(),d=V(p.x,p.y,p.z).sub(O);const r=d.length()+.3;d.normalize();b.setGravityScale(1,true);b.wakeUp();const s=(9+R()*9)*k;b.setLinvel({x:d.x*s-7*k-4*R(),y:d.y*s*.6+5+5*R(),z:d.z*s},true);b.setAngvel({x:(R()-.5)*14,y:(R()-.5)*14,z:(R()-.5)*14},true)};
   vbB.forEach(b=>blast(b));potB.forEach(b=>blast(b,1.1));bowlB.forEach(b=>blast(b,1.2));chB.setGravityScale(1,true);chB.wakeUp();chB.setLinvel({x:-5,y:3,z:0},true);chB.setAngvel({x:0,y:0,z:2},true)}});
 // ---------- helpers
 const C=[K,GM,D,TO,GR,...TW.map(w=>w.c)];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;MT.g.visible=false};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 // point an arm at a world point
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const press=(t,t0,dur=.16)=>t>=t0&&t<t0+dur?1:0;
 const mash=(t,a,b,hz)=>t>=a&&t<b?(.5+.5*sin((t-a)*hz*2*PI)):0;
 // the walk light
 const walkOn=t=>(t>=tW&&t<L.a2.start+.2)||(t>=tKW&&t<tKW+1/30+.001);
 const lights=t=>{const w=walkOn(t);RPole.scr.material=LPole.scr.material=w?WALKm:WAITm;RPole.btn.position.x=.26-.08*Math.max(press(t,tK1),mash(t,tM0,tM1,9),(t>=L.a1.start+.25&&t<tW)?mash(t,0,9,6):0);LPole.btn.position.x=.26-.08*press(t,tK2)};
 // the van: everything stays put until Kevin hits it
 const vanAt=t=>{const hit=t>=tHit;VB.forEach((o,i)=>{if(hit)put(o.m,play(vbB[i],t));else{o.m.visible=true;o.m.position.set(...o.p);o.m.quaternion.identity()}});
  POTS.forEach((o,i)=>{if(hit)put(o.m,play(potB[i],t));else{o.m.visible=true;o.m.position.set(...o.p);o.m.quaternion.identity()}});
  BOWLS.forEach((o,i)=>{if(hit)put(o.m,play(bowlB[i],t));else{o.m.visible=true;o.m.position.set(...o.p);o.m.quaternion.identity()}});
  if(hit){const r=play(chB,t);chassis.position.set(r[0],r[1]-1.0,r[2]);chassis.quaternion.set(r[3],r[4],r[5],r[6])}else{chassis.position.set(VC[0],0,VC[2]);chassis.quaternion.identity()}};
 // Grandma's hands and the bowl that flies back to them
 const gHands=()=>{GM.g.updateMatrixWorld(true);return GM.g.localToWorld(V(0,2.75,1.55))};
 const bowlAt=t=>{if(t<tHit+.05){gBowl.visible=false;return}gBowl.visible=true;const A=V(VX1,3.4,CZ+.6),B=gHands();
  if(t<tBowl){const u=(t-tHit-.05)/(tBowl-tHit-.05);gBowl.position.set(lerp(A.x,B.x,u),lerp(A.y,B.y,u)+9*sin(PI*u),lerp(A.z,B.z,u));gBowl.rotation.set(u*9,0,u*5)}else{gBowl.position.copy(B);gBowl.rotation.set(0,0,0)}};
 const holdBowl=()=>{aim(GM.aL,.35,.1,1);aim(GM.aR,-.35,.1,1)};
 const townAt=t=>{TW.forEach((w,i)=>{const c=w.c;c.place(9.5,0,w.z,-PI/2);c.idle(t+w.ph);
  const bp=btnW(w.p);const mm=t>=L.a7.start-.1&&t<L.a9.start?mash(t+w.ph,0,99,7):0;reach(c,c.aL,[bp.x+.25,bp.y+.05-.15*mm,bp.z],1);w.p.btn.position.x=.26-.08*mm;
  c.f({blink:((t+w.ph)%3.3)<.12?1:0,mood:i%3==0?'grit':'flat',look:[0,-.2],wide:mm>0?.5:0,brow:i%2?.6:-.4})})};
 const duckAt=(t,o={})=>{if(o.left){D.place(DL[0],0,DL[2],PI/2-.5)}else D.place(DP[0],0,DP[2],-PI/2+.55);D.idle(t);aim(D.aR,.3,-1,.15);D.f({mood:'flat',brow:.8,wide:.2,look:[.2,0],...(o.f||{})})};
 const kevAt=t=>{K.g.visible=true;pot.visible=t>=L.b5.start;
  if(t<L.a2.start-.05){K.g.visible=false;return}
  if(t<tL){let x=KP[0];if(t>=tBoop&&t<tBoop+.5)x-=.9*sin(PI*cl((t-tBoop)/.5));const vib=t>=L.h2.start?.12*(t-L.h2.start+.2)/(tL-L.h2.start):0;
   K.place(x+vib*sin(t*90),0,KP[2]+vib*cos(t*77),-PI/2);K.idle(t);K.body.rotation.z=.03*sin(t*31);// shivering
   const bp=btnW(RPole);if(t>=L.a3.start&&t<L.a6.start){const pr=Math.max(press(t,tK1,.3),mash(t,tM0,tM1,9));reach(K,K.aL,[bp.x+.25+.2*(1-pr),bp.y,bp.z],1)}else{aim(K.aL,.3,-.85,.35);aim(K.aR,-.3,-.85,.35)}// arms hugging himself
   return}
  if(t<L.b5.start-.05){K.rag(kP.map(b=>play(b,t)));return}
  if(t<L.b9.start-.05){K.place(KL[0],0,KL[2],PI/2-.25);K.idle(t);return}
  K.place(KB[0],0,KB[2],PI/2);K.idle(t);const bp=btnW(LPole);reach(K,K.aR,[bp.x-.25-.25*(1-press(t,tK2,.3)),bp.y,bp.z],1)};
 // ---------- the world in every shot
 const world=(t,fz=0)=>{street.visible=true;st.light('day',0,fz);st.s.fog=new T.Fog(0xe4f2ff,120,300);snowAt(t,fz);
  ON.forEach(o=>o.visible=true);
  MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});
  lights(t);vanAt(t);splashAt(t);put(carA,play(cA,t));put(carB,play(cB,t));
  townAt(t);duckAt(t);kevAt(t);
  // Greg2: mashes, then strolls across with a coffee
  if(t<L.a2.start){if(t<tW){GR.place(KP[0],0,KP[2],-PI/2);GR.idle(t);const bp=btnW(RPole);reach(GR,GR.aL,[bp.x+.25+.2*mash(t,0,99,6),bp.y,bp.z],1);GR.f({mood:'grit',brow:-.8,wide:.3,look:[-.3,-.2]})}
   else{const u=t-tW;GR.place(KP[0]-5.2*u,0,KP[2],-PI/2);GR.run(t,2.2,.6);GR.f({mood:'smile',brow:.3})}}
  // Grandma
  GM.place(GP[0],0,GP[2],-PI/2+.35);GM.idle(t);GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0});bowlAt(t);if(t>=tBowl)holdBowl();
  // the Toaster: in the van's hatch, then standing in the wreck
  if(t<tHit){TO.place(VX1-1.25,1.55,CZ,PI/2,.8);TO.idle(t);TO.f({mood:'grit',brow:-.8,look:[0,-.2]})}else{TO.place(TOP[0],0,TOP[2],PI/2-.35,.8);TO.idle(t);TO.f({mood:'grit',brow:-1,wide:.6});TO.body.children[0].material=soot}};
 // camera occlusion: hide characters between the camera and the target
 const cpos=c=>c!==D&&c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.2){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.4)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 const TOb=TO.body.children[0],TOm=TOb.material;
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y=k*m(id,t)};
 const pk=(t,w)=>t>w&&t<w+.22?.05:0;
 const KCU=(t,k=0,dz=0)=>look([lerp(2.2,2.8,k),4.9,KP[2]+.5+dz],[KP[0],4.3,KP[2]],38,0,t,[K]);
 const GCU=(t,k=0,y=4.3)=>look([lerp(3.0,3.6,k),4.9,GP[2]+.8],[GP[0],y,GP[2]],38,0,t,[GM]);
 const DCU=(t,k=0)=>look([lerp(2.2,2.8,k),5.1,DP[2]+3.2],[DP[0],4.2,DP[2]],38,0,t,[D]);
 const TWO=(t,k=0,sh=0)=>look([lerp(.6,1.4,k),5.2,lerp(5.8,5.4,k)],[9.6,4.0,3.2],38,sh,t,[K,GM]);
 const pressN=t=>{if(t<L.a1.start+.25)return 0;if(t<H1[0])return Math.floor((t-L.a1.start-.25)/.18)+1;if(t<tW)return 14+H1.filter(h=>t>=h).length*9;return 41};
 // ---------- shots
 const shot={
 a1(t){world(t);TOb.material=TOm;const k=ss(cl(t/3));GR.f({open:0,mood:'grit',brow:-.9,wide:.4,look:[-.3,-.3]});look([lerp(1.6,2.6,k),lerp(5.6,5.1,k),lerp(10.0,8.6,k)],[8.7,3.6,2.1],44,0,t,[GR,D]);
  ov.push(()=>{lab('GREG2',[KP[0],6.2,KP[2]],40,'#ffffff');lab('*PRESS x'+pressN(t)+'*',[RP[0],2.5,RP[1]],46,'#ffd92e')})},
 h1(t){world(t);TOb.material=TOm;const a=t-L.h1.start;
  if(t<tW-.02){GR.f({mood:'grit',brow:-1,wide:.6});look([2.6,5.1,8.6],[8.7,3.6,2.1],44,.04,t,[GR,D]);ov.push(()=>lab('*PRESS x'+pressN(t)+'*',[RP[0],2.5,RP[1]],50,'#ffd92e'))}
  else{const u=ss(cl((t-tW)/1.4));st.look([lerp(-5.5,-6.5,u),lerp(6.5,7.4,u),lerp(17,19,u)],[1.6,2.2,lerp(1,0,u)],46,t<tW+.9&&t>tW+.4?.1:0,t);
   ov.push(()=>{lab('WALK',[LP[0],6.6,LP[1]],46,'#5dff8a');if(t>tW+.55)big('SCREEEECH!','#ffd92e',back((t-tW-.55)/.12),620,-.1,130);lab('GREG2 (CROSSING)',[KP[0]-5.2*(t-tW),5.6,KP[2]],36,'#ffffff')})}},
 a2(t){world(t);TOb.material=TOm;const w=word('a2',4);if(t<w){kF(t,'a2',{wide:.4,brow:1,mood:'grit',look:[-.4,0]});bob(K,'a2',t,.03);KCU(t,ss(cl((t-L.a2.start)/1.2)))}
  else{const k=ss(cl((t-w)/1.4));look([10.4,5.6,lerp(3.4,3.0,k)],[VC[0],3.4,CZ],lerp(38,33,k),0,t,[]);K.g.visible=false;GM.g.visible=false;ov.push(()=>{lab('SOUP VAN',[VC[0],6.9,CZ],44,'#ffd92e');lab('(CLOSING)',[VC[0],1.0,CZ],40,'#ff5a4d')})}},
 a3(t){world(t);kF(t,'a3',{wide:.2,brow:-.4,look:[-.3,-.3]});bob(K,'a3',t,.03);look([2.8,4.8,3.9],[8.6,3.7,1.9],42,0,t,[K]);
  ov.push(()=>{if(t>=tK1)lab('*PRESS*',[RP[0],2.6,RP[1]],48,'#ffd92e')})},
 a4(t){world(t);dF(t,'a4',{look:[.5,0]});D.body.position.y=.05*m('a4',t);DCU(t,ss(cl((t-L.a4.start)/1.5)));
  ov.push(()=>{if(t>word('a4',4))lab('40 MIN',[DP[0]+.2,2.3,DP[2]+.5],50,'#ff5a4d')})},
 a5(t){world(t);kF(t,'a5',{wide:1,brow:1,mood:'grit',look:[-.4,-.3]});bob(K,'a5',t,.04);const sh=t>tM0?.03:0;look([3.2,4.7,4.4],[8.7,3.8,2.0],42,sh,t,[K]);
  ov.push(()=>{if(t>tM0)lab('*PRESS x'+Math.min(100,Math.floor((t-tM0)/(tM1-tM0)*100))+'*',[RP[0],2.5,RP[1]],50,'#ffd92e');if(walkOn(t))st.flash(.35,'93,255,138')})},
 a6(t){world(t);kF(t,'a6',{wide:1,brow:1,look:[-.6,.1]});bob(K,'a6',t,.05);aim(K.aL,-.7,.7,.4);aim(K.aR,.7,.7,.4);KCU(t,0,.4);
  ov.push(()=>{if(t>word('a6',3))lab('WALK: 0.001 SEC',[KP[0],2.0,KP[2]],46,'#5dff8a')})},
 a7(t){world(t);const cut=word('a7',1)-.05;if(t<cut){dF(t,'a7',{look:[.5,0]});D.body.position.y=.05*m('a7',t);DCU(t,1)}
  else{const k=ss(cl((t-cut)/1.6));st.look([lerp(3.8,3.2,k),lerp(5.4,6.2,k),lerp(-22,-25,k)],[9.2,3.3,lerp(-6,-4,k)],40,0,t);ov.push(()=>lab('EVERYBODY',[9.4,6.8,-10],46,'#ffd92e'))}},
 a8(t){world(t);dF(t,'a8',{look:[.3,0]});const k=ss(cl((t-L.a8.start)/1.7));st.look([lerp(3.4,3.0,k),5.0,lerp(19.5,21,k)],[9.6,3.4,lerp(9.5,10.5,k)],40,0,t);
  ov.push(()=>{if(t>word('a8',3))lab('(THEY HAVE BEARDS NOW)',[9.6,1.6,11.8],40,'#ffffff')})},
 a9(t){world(t);gF(t,'a9',{brow:.8,look:[0,0]});bob(GM,'a9',t);GCU(t,ss(cl((t-L.a9.start)/1.6)))},
 b1(t){world(t);gF(t,'b1',{brow:1,wide:.3});bob(GM,'b1',t);const k=(t>=tBoop-.25&&t<tBoop+.3)?sin(PI*cl((t-tBoop+.25)/.55)):0;
  reach(GM,GM.aL,[KP[0],4.55,KP[2]+.65],k);K.f({wide:t>tBoop?1:0,brow:t>tBoop?1:-.3,look:[.4,0],mood:'flat'});aim(K.aR,.05,-1,0);aim(K.aL,-.05,-1,0);TWO(t,ss(cl((t-L.b1.start)/1.5)),pk(t,tBoop));
  ov.push(()=>{if(t>tBoop)big('BOOP!','#ff9ad5',back((t-tBoop)/.12),620,-.1,140)})},
 b2(t){world(t);kF(t,'b2',{wide:.9,brow:.6,look:[0,0]});bob(K,'b2',t,.03);KCU(t,ss(cl((t-L.b2.start)/1.8)));
  ov.push(()=>{if(t>word('b2',2))lab('(A BUTTON)',[KP[0],2.1,KP[2]],46,'#ff9ad5')})},
 b3(t){world(t);kF(t,'b3',{wide:1,brow:1,mood:'grit',look:[.7,0]});bob(K,'b3',t,.05);K.head.rotation.y=.5;aim(K.aR,.05,-1,0);aim(K.aL,.3,.9,.4);TWO(t,1)},
 h2(t){world(t);const a=t-L.h2.start,n=H2.filter(h=>t>=h).length;GM.f({mood:'smile',brow:1,wide:.5});const jab=H2.some(h=>t>=h&&t<h+.16)?1:.55;
  reach(GM,GM.aL,[KP[0],4.55,KP[2]+.65],jab);K.f({wide:1,brow:1,open:.7,look:[sin(t*40)*.6,0]});aim(K.aR,.1,-1,.1);aim(K.aL,-.1,-1,.1);TWO(t,1,.03+.02*n);
  ov.push(()=>{lab('*BOOP x'+[0,9,99,999,2417][n].toLocaleString('en-US')+'*',[GP[0],2.3,GP[2]],48,'#ff9ad5')})},
 b4(t){world(t);if(t<tL){TWO(t,1,.1);return}const r=play(kP[0],t);K.f({open:m('b4',t),wide:1,brow:1,mood:'grit',look:[0,0]});
  if(t<tHit+.05){st.look([r[0]+1.5,5.2,15.5],[r[0]-1.5,3.3,1.5],44,.03,t)}else{st.look([-.5,6.8,19.5],[-6.4,3.2,0],46,t<tHit+.5?.2:0,t)}
  ov.push(()=>{if(t<tHit)lab('KEVIN (MACH 2)',[r[0],r[1]+2.4,r[2]],40,'#ffffff');if(t>=tHit)big('KABOOM!','#ffd92e',back((t-tHit)/.12),620,-.1,160)})},
 b5(t){world(t);TO.f({open:m('b5',t),mood:'grit',brow:-1,wide:.4,look:[-.3,0]});TO.talk(t,m('b5',t)*.5);aim(TO.aR,-.2,.5,1);K.f({wide:.3,brow:.4,look:[.5,0],blink:1});look([.8,3.9,7.4],[TOP[0],2.2,TOP[2]-.3],40,0,t,[TO,K]);
  ov.push(()=>{if(t>word('b5',2))lab('(SOUP VAN, FORMER)',[TOP[0]+.5,.8,TOP[2]],38,'#ffffff')})},
 b6(t){world(t);kF(t,'b6',{wide:.6,brow:1,mood:'smile',look:[.2,0]});bob(K,'b6',t,.05);aim(K.aL,-.5,1,.2);aim(K.aR,.5,1,.2);look([-2.5,4.9,2.3],[KL[0],4.3,KL[2]],38,0,t,[K]);
  ov.push(()=>{if(t>word('b6',2))lab('ACROSS!',[KL[0],2.0,KL[2]],50,'#7ef0b0')})},
 b7(t){world(t);gF(t,'b7',{brow:1,wide:.4,look:[-.2,0]});bob(GM,'b7',t);holdBowl();GCU(t,ss(cl((t-L.b7.start)/1.8)),3.9);
  ov.push(()=>{if(t>word('b7',4))lab('(STILL HOT)',[GP[0],1.7,GP[2]],42,'#ffd92e')})},
 b8(t){world(t);kF(t,'b8',{wide:.2,brow:-.4,look:[.6,0],mood:'flat'});bob(K,'b8',t,.02);const k=ss(cl((t-L.b8.start)/1.2));look([-2.9+k*.5,4.7,1.5],[KL[0],4.3,KL[2]],38,0,t,[K])},
 b9(t){world(t);kF(t,'b9',{wide:.1,brow:-.5,look:[.4,-.3],mood:'flat'});bob(K,'b9',t,.02);duckAt(t,{left:1});look([-2.2,4.8,2.6],[KB[0]+.6,3.9,KB[2]-.6],42,0,t,[K,D]);
  ov.push(()=>{if(t>=tK2)lab('*PRESS*',[LP[0],2.6,LP[1]],48,'#ffd92e')})},
 c1(t){world(t);duckAt(t,{left:1,f:{open:m('c1',t),look:[-.4,0]}});D.body.position.y=.05*m('c1',t);K.f({wide:.8,brow:.8,look:[-.4,0]});const k=ss(cl((t-L.c1.start)/1));look([-2.0+k*.4,5.0,-.6],[-9.4,4.0,-2.6],40,0,t,[K,D]);
  ov.push(()=>{if(t>word('c1',1))lab('40 MIN',[DL[0],2.3,DL[2]+.6],50,'#ff5a4d')})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5';
 const T0=L.a2.start,T1=tImp,clock=t=>{const s=Math.max(1,Math.round(lerp(60,1,cl((t-T0)/(T1-T0)))));return'0:'+String(s).padStart(2,'0')};
 const left=t=>{if(t<T0)return walkOn(t)?['WALK SIGN','WALK!',G_]:['WALK SIGN','WAIT',R_];if(t<tHit)return['VAN CLOSES IN',clock(t),clock(t)>'0:20'?Y:R_];if(t<L.b7.start)return['SOUP VAN','GONE',R_];return['KEVIN\'S SOUP','OVER THERE',R_]};
 const right=t=>{if(t<tW)return['GREG2 PRESSED',String(pressN(t)),Y];if(t<T0)return['GREG2 IS','ACROSS',G_];if(t<L.a3.start)return['KEVIN IS','FREEZING',R_];if(t<L.a4.start)return['KEVIN PRESSED','1',Y];if(t<tM0)return['KEVIN WAITS','40 MIN',R_];
  if(t<L.a6.start)return['KEVIN PRESSED',String(Math.min(100,Math.max(1,Math.floor((t-tM0)/(tM1-tM0)*100)))),Y];if(t<L.a7.start)return['WALK LASTED','0.001 S',R_];if(t<L.a9.start)return['TOWN WAITING','SINCE 2019',R_];
  if(t<tBoop)return['KEVIN IS','FREEZING',R_];if(t<L.h2.start)return['KEVIN IS','A BUTTON',P_];if(t<tL)return['KEVIN PRESSED',[1,9,99,999,2417][H2.filter(h=>t>=h).length].toLocaleString('en-US'),P_];if(t<tHit)return['KEVIN\'S SPEED','MACH 2',R_];
  if(t<L.b7.start)return['KEVIN IS','ACROSS!',G_];if(t<L.b9.start)return['KEVIN IS','FREEZING',R_];if(t<L.c1.start)return['KEVIN PRESSED','1',Y];return['KEVIN WAITS','40 MIN',R_]};
 const chg=[tW,T0,L.a3.start,L.a4.start,tM0,L.a6.start,L.a7.start,tBoop,L.h2.start,...H2,tL,tHit,L.b7.start,L.b9.start,L.c1.start];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;TOb.material=TOm;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500}[id]||1420;st.captions(TM,t)}}
