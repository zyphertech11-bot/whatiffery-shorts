import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town27: In this town, whoever smelt it, dealt it (and the bus throws you out of the window).
// Frame 1: a green cloud on the town bus, Greg2 says "EW! WHO FARTED?", the whole bus points at him and throws him out of the window
// into a snowman (physics). Kevin: Grandma just fed him her chili, on a packed bus. Grandma: "Have another spoon!" (long spoon across the
// aisle). Kevin: "I let it go and I just don't smell it." pfft: the cloud rolls down the bus, everybody holds their breath, green.
// Linda: "Nobody. Smell. Anything." Duck (driver, in the windscreen): "Somebody dealt it." Kevin: "Well, it wasn't ME!" Duck: "Whoever
// denied it supplied it." Kevin: "Whoever said the rhyme did the crime!" Duck: "Fair enough." HUSS: the bus throws the DRIVER out of the
// window. "Then who's driving the fucking bus?!" Grandma: "Nobody, sweetie! Hold on tight!" A speed bump: the bus flies. Kevin, in the
// air: "Here comes the rest." The landing squeezes out the mega fart: the blast throws the whole town, the roof and the walls off the
// bus (physics). Kevin, alone with Grandma: "Nobody smells their OWN!" Linda in the snow: "Is that even the law?" The duck runs up:
// "Yes. Not guilty." ...sniffs: "Ew. Who farted?" (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tSniff=.15,tBub=.35,tPoint=.95,tThrow=L.h1.start+.02;
 const tSpoon=L.a3.end+.05,tF=L.a4.end+.12;
 const tDuck=L.h2.start+.06,tAcc=L.h2.end;
 const tB=L.b3.end+.12,tLand=L.b4.end+.03,tBlast=L.h3.start-.04,tStop=tBlast+2.3;
 const tRun0=L.c2.end-.2,tRun1=L.c3.start+.1;
 // ---------- bus speed and ground position G(t) (the bus stays at the origin; the town moves past it)
 const vel=t=>{if(t<tAcc)return 4;if(t<tBlast)return 4+13*ss((t-tAcc)/3.2);const u=cl((t-tBlast)/(tStop-tBlast));return 17*(1-u)*(1-u)};
 const GT=[0];for(let i=1;i<=Math.ceil((TM.dur+1)*240);i++)GT.push(GT[i-1]+vel((i-.5)/240)/240);
 const Gz=t=>{const i=cl(t*240,0,GT.length-1.001),a=Math.floor(i);return lerp(GT[a],GT[a+1],i-a)};
 // bus hop over the speed bump: y and pitch (nose up, then down), landing bounce
 const busY=t=>{if(t>=tB&&t<tLand){const u=(t-tB)/(tLand-tB);return 6.5*4*u*(1-u)}if(t>=tLand&&t<tLand+.8){const u=t-tLand;return -.45*sin(u*16)*Math.exp(-u*6)}return .04*sin(t*17)};
 const busP=t=>{if(t>=tB&&t<tLand){const u=(t-tB)/(tLand-tB);return -.16*sin(2*PI*u)}return 0};
 // ---------- layout (bus-local). Floor top FL, window sill SILL, roof underside TOP. Front at +z.
 const FL=1.6,SILL=4.0,TOP=7.6,BX=4.5,BZ=14;
 const ROWS=[8.4,4.8,1.2,-2.4,-6.0,-9.6],SX=2.6,DRV=[-2.6,11.6];
 const KS=[-SX,1.2],GS=[SX,1.2];
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i%W.TOWNIES.length];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),LI=mk(2);
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});K.tor.add(kMark);
 // the sweater of Grandma's face (town22), still worn
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),new T.MeshStandardMaterial({map:swTex,roughness:.9}));f.position.z=.57;kSW.add(f)}K.tor.add(kSW);kMark.position.set(0,-.62,.62);kMark.scale.setScalar(.7);
 for(const a of[K.aL,K.aR])a.add(at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0));
 // the duck: BUS DRIVER (AND SMELL JUDGE)
 {const s=sign('BUS DRIVER\n(AND SMELL JUDGE)',1.6,.62,{bg:'#ffffff',fg:'#1c2a55',border:'#1c2a55',size:80});s.position.set(0,2.45,.68);D.body.add(s)}
 // passengers: seat [x,z], or standing in the aisle
 const PASS=[[9,-SX,8.4],[0,-SX,4.8],[1,-SX,-2.4],[4,SX,-2.4],[5,-SX,-6.0],[6,SX,-6.0],[7,-SX,-9.6],[10,SX,-9.6],[11,0,-4.2,1],[12,.2,-8.2,1]].map(([i,x,z,stand])=>({c:mk(i),x,z,stand:!!stand}));
 const LIP={c:LI,x:SX,z:4.8};const ALLP=[...PASS,LIP];
 // every character gets its own skin material, so faces can go green
 const skinOf=c=>c.head.children[0];for(const c of[K,GM,GR,LI,...PASS.map(p=>p.c)]){const s=skinOf(c);s.material=s.material.clone();c.skin0=s.material.color.clone()}
 const tint=(c,col,k)=>{skinOf(c).material.color.copy(c.skin0).lerp(new T.Color(col),cl(k))};
 // ---------- set: snowy street (town26) that scrolls past the bus
 const street=W.bigTown();const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9});
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 // snowbanks along both kerbs (scroll with the town)
 const banks=[];for(let i=0;i<16;i++)for(const s of[-1,1]){const b=on(G(at(ball(1.4,SNOW,{},14),0,0,0),at(ball(1.0,SNOW,{},12),.6*s,.2,1.4),at(ball(1.1,SNOW,{},12),-.3*s,.1,-1.3)));b.children.forEach(c=>c.scale.y=.55);b.userData={x:s*7.2,z:i*8-60+(s>0?4:0)};banks.push(b)}
 // ---------- the bus
 const BUS=on(G());const TEAL=W.mat(0x22a6a0,{roughness:.45}),WHT=W.mat(0xf6f7fb,{roughness:.4}),DK=0x1c1c24,GLm=new T.MeshStandardMaterial({color:0x9fdcf2,transparent:true,opacity:.22,roughness:.05,depthWrite:false});
 const ns=o=>{o.traverse(c=>{if(c.isMesh)c.castShadow=false});return o};
 const bb=(w,h,d,c,x,y,z,r=.06)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);BUS.add(b);return b};
 bb(BX*2,.4,BZ*2,0x4a4f5c,0,FL-.2,0,.04);bb(BX*2-.4,1.0,BZ*2-.6,0x2a2d36,0,.95,0,.08);
 for(const x of[-1,1])for(const z of[-9.5,9.5])BUS.add(at(cyl(.95,.95,.7,0x16181f,20),x*(BX-.25),.95,z,0,0,PI/2),at(cyl(.45,.45,.74,0xb9c0cc,12),x*(BX-.25),.95,z,0,0,PI/2));
 // front wall with the windscreen, back wall
 ns(bb(BX*2,SILL-.4-FL,.3,TEAL,0,(FL+SILL-.4)/2,BZ-.15,.04));ns(bb(BX*2,.6,.3,TEAL,0,TOP+.1,BZ-.15,.04));for(const x of[-1,1])ns(bb(.6,TOP+.4-SILL+.4,.3,TEAL,x*(BX-.3),(SILL-.4+TOP+.4)/2,BZ-.15,.04));
 {const g=new T.Mesh(new T.PlaneGeometry(BX*2-1.2,TOP-SILL+.4),GLm);g.position.set(0,(SILL-.4+TOP)/2,BZ-.05);BUS.add(g)}
 for(const x of[-2.8,2.8])BUS.add(at(ball(.42,0xfff6c0,{emissive:0xfff0a0,emissiveIntensity:.8}),x,2.6,BZ+.05));
 bb(BX*2+.1,.5,.5,0x9aa4b4,0,1.3,BZ+.1,.1);bb(BX*2+.1,.5,.5,0x9aa4b4,0,1.3,-BZ-.1,.1);
 ns(bb(BX*2,TOP+.4-FL,.3,TEAL,0,(FL+TOP+.4)/2,-BZ+.15,.04));
 {const s=sign('TO: ANYWHERE\n(NO SMELLING)',5.6,1.0,{bg:'#15151c',fg:'#ffb21a',border:'#333',size:80});s.position.set(0,TOP+.1,BZ+.02);BUS.add(s)}
 {const s=sign('SMELT IT? = HUSS!\n(OUT THE WINDOW)',3.8,1.5,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:80});s.position.set(-2.2,TOP-1.4,-BZ+.32);BUS.add(s)}
 {const s=sign('PRIORITY SEATS:\nPEOPLE WHO\nDIDN\'T SMELL IT',3.4,1.9,{bg:'#ffffff',fg:'#1c2a55',border:'#1c2a55',size:70});s.position.set(2.3,TOP-1.6,-BZ+.32);BUS.add(s)}
 // seats (one each side per row), the driver's seat, the steering wheel, an aisle pole
 const seat=(x,z,c=0x2f6fd0)=>{BUS.add(at(box(2.6,.5,2.2,c,.12),x,FL+1.25,z),at(box(2.6,2.5,.4,c,.12),x,FL+2.7,z-1.15),at(box(.3,1.1,.3,0x6b7080,.04),x,FL+.55,z))};
 for(const z of ROWS)for(const x of[-SX,SX])seat(x,z);seat(DRV[0],DRV[1],0x2a3347);
 const wheel=new T.Mesh(new T.TorusGeometry(.8,.13,8,24),W.mat(0x15151c));wheel.position.set(DRV[0],FL+2.75,DRV[1]+1.75);wheel.rotation.x=-1.25;wheel.scale.setScalar(.85);BUS.add(wheel);BUS.add(at(cyl(.12,.12,1.2,0x15151c,8),DRV[0],FL+2.2,DRV[1]+2.1,-.3));
 BUS.add(at(box(BX*2-.6,1.4,1.1,0x3a3f4c,.1),0,SILL-.9,BZ-.9));// dashboard
 for(const z of[-4.2,-8.2])BUS.add(at(cyl(.09,.09,TOP-FL,0xd4d6dc,8),1.05,(FL+TOP)/2,z));
 // air freshener hanging in the windscreen (dies after Kevin's fart)
 const fresh=G(at(cyl(.02,.02,.7,0xffffff,4),0,-.35,0));const fTree=G();for(let i=0;i<3;i++)fTree.add(at(cyl(.02,.42-i*.11,.36,0x2fb04f,6),0,-.95+i*.24,0));fresh.add(fTree);fresh.position.set(1.2,TOP-.1,BZ-.7);BUS.add(fresh);
 // breakable pieces: skirts (lower walls), window pillars, roof panels. Bus-local pose; drawn from the bus until the blast, then from physics.
 const PCS=[];const piece=(w,h,d,c,x,y,z,shadow=false)=>{const b=box(w,h,d,c,.05);if(!shadow)b.castShadow=false;add(b);PCS.push({m:b,s:[w,h,d],p:[x,y,z]});return b};
 for(const s of[-1,1])for(let k=0;k<4;k++){const z0=-BZ+.3+k*(BZ*2-.6)/4,z1=z0+(BZ*2-.6)/4;const pc=piece(.22,SILL-FL+.4,z1-z0-.05,TEAL,s*(BX-.11),(FL-.4+SILL)/2+.2,(z0+z1)/2);
  if(s>0&&k==2){const ad=sign('GRANDMA\'S CHILI\n11/10 (NOW ON THE BUS)',5.6,1.8,{bg:'#ff5a4d',fg:'#ffffff',border:'#ffffff',size:80});ad.rotation.y=PI/2;ad.position.set(.13,0,0);pc.add(ad)}
  if(s<0&&k==2){const ad=sign('BUS 8',2.2,.9,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:90});ad.rotation.y=-PI/2;ad.position.set(-.13,.2,0);pc.add(ad)}
  const st_=box(.06,.32,z1-z0-.05,0xffffff,.02);st_.position.set(s*.12,(SILL-FL)/2-.1,0);st_.castShadow=false;pc.add(st_)}
 const lSnow=G(at(ball(.7,SNOW,{},12),0,1.4,0),at(ball(.45,SNOW,{},10),.3,1.85,.1));lSnow.visible=false;
 const PIL=[10.2,6.6,3.0,-.6,-4.2,-7.8,-11.4];for(const s of[-1,1])for(const z of PIL)piece(.26,TOP-SILL,.5,TEAL,s*(BX-.13),(SILL+TOP)/2,z);
 for(const s of[-1,1])for(const z of[13.4,-13.4])piece(.3,TOP-SILL,.85,TEAL,s*(BX-.15),(SILL+TOP)/2,z);
 for(const z of[-10.5,-3.5,3.5,10.5])piece(BX*2+.2,.8,7,WHT,0,TOP+.4,z);
 // ---------- props on the street (ground frame: z is a ground coordinate)
 const tGhitZ=(()=>0)();
 const SMZ=0;// set after G is known
 const snowman=[ball(1.15,SNOW,{},16),ball(.85,SNOW,{},16),ball(.6,SNOW,{},16)];snowman.forEach(add);const nose=add(at(cyl(.02,.14,.7,0xff7a1a,8),0,0,0,PI/2));const hat=add(G(at(cyl(.5,.5,.6,0x15151c,14),0,.3,0),at(cyl(.75,.75,.08,0x15151c,16),0,0,0)));
 const SMG=[9.0,0,0];// x and ground z (filled in below)
 const BUMPZ=Gz(tB)+10.3;
 const bump=on(G());{const h=new T.Mesh(new T.CylinderGeometry(1.5,1.5,14.6,28),new T.MeshStandardMaterial({map:canvasTex(32,256,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#15151c':'#ffd21a';x.fillRect(0,i*32,32,32)}}),roughness:.6}));h.rotation.z=PI/2;h.position.y=-.45;h.receiveShadow=true;bump.add(h)}
 const bumpSign=on(sign('SPEED BUMP\n(HUGE) (SORRY)',2.6,1.2,{bg:'#ffd21a',fg:'#15151c',border:'#15151c',size:80,post:true}));
 // ---------- green cloud (bus-local, child of the bus)
 const NC=240,CR=rng(27),CD=Array.from({length:NC},(_,i)=>({x:(CR()*2-1)*(BX-.5),y:FL+.6+CR()*(TOP-FL-1.2),z:(CR()*2-1)*(BZ-.8),s:.7+CR()*1.3,p:CR()*6.28,d:CR()}));
 const cloud=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshBasicMaterial({color:0x8fd14f,transparent:true,opacity:.14,depthWrite:false}),NC);cloud.frustumCulled=false;cloud.renderOrder=5;BUS.add(cloud);
 const M4=new T.Matrix4(),Q0=new T.Quaternion();const KSRC=V(KS[0],FL+2.2,KS[1]),GSRC=V(SX,FL+3.8,8.4);
 const CP=Array.from({length:NC},()=>V()),CS=new Float32Array(NC);const cloudAt=t=>{for(let i=0;i<NC;i++){const c=CD[i];let p=V(0,-60,0),s=0;
   if(t<3.2&&i<36){const k=t<2.4?1:1-(t-2.4)/.8;const a=c.p+t*.8,r=1.3+c.d*.9;p=V(GSRC.x+cos(a)*r,GSRC.y+1.2+(c.d-.5)*1.6,GSRC.z+sin(a)*r*.8);s=(.35+c.s*.25)*k}
   else if(t>=tF&&t<tBlast+1){const g=ss((t-tF-.05-c.d*.9)/.7);const tg=V(c.x,c.y,c.z);p=KSRC.clone().lerp(tg,g);p.x+=.3*sin(t*1.3+c.p);p.y+=.25*sin(t*1.1+c.p*2);s=c.s*.8*cl(g*3)*(t>tBlast?0:1);
    if(t>=tBlast){const u=t-tBlast;const dir=tg.clone().sub(KSRC).normalize();p=tg.clone().addScaledVector(dir,u*30);s=c.s*1.4*Math.max(0,1-u/.9)}}
   else if(t>=tBlast+1&&i<90){const r=1.2+c.d*2.6;p=V(KS[0]+cos(c.p+t*.3)*r*.8,FL+2.5+c.d*3.5+.2*sin(t+c.p),KS[1]+sin(c.p+t*.3)*r);s=c.s*.45*cl((t-tBlast-1)/1)}
   CP[i].copy(p);CS[i]=s}};
 const BMI=new T.Matrix4();const cloudCam=()=>{BMI.copy(BM).invert();const cl_=st.cam.position.clone().applyMatrix4(BMI);for(let i=0;i<NC;i++){const s=CS[i]*cl((CP[i].distanceTo(cl_)-2)/4);M4.compose(CP[i],Q0,V(s,s,s));cloud.setMatrixAt(i,M4)}cloud.instanceMatrix.needsUpdate=true};
 const blastS=add(ball(1,new T.MeshBasicMaterial({color:0x9fe05a,transparent:true,opacity:.5,depthWrite:false}),24));blastS.castShadow=false;blastS.renderOrder=6;
 // stink lines (2D) and tear drops: drawn as overlays
 // falling snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=t=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,((z-Gz(t)*.3)%60+90)%60-30);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // snow puffs where bodies land
 const NPF=120,pf=new T.InstancedMesh(new T.SphereGeometry(.35,8,6),W.mat(0xffffff,{roughness:1}),NPF);pf.frustumCulled=false;add(pf);const PR=rng(9),PD=Array.from({length:NPF},()=>[PR()*2*PI,3+PR()*7,2+PR()*5,.5+PR()]);
 let PUFFS=[];const puffAt=t=>{const g=Gz(t);for(let i=0;i<NPF;i++){const ev=PUFFS[i%Math.max(1,PUFFS.length)];let p=V(0,-50,0),s=0;if(ev){const[t0,x,z,r]=ev;const u=t-t0;if(u>0&&u<1.4){const[a,v,vy,sc]=PD[i];p=V(x+cos(a)*(r+v*u*.7),.3+vy*u-9*u*u,z-g+sin(a)*(r+v*u*.7));if(p.y<.15)p.y=.15;s=sc*(1-u/1.4)}}M4.compose(p,Q0,V(s,s,s));pf.setMatrixAt(i,M4)}pf.instanceMatrix.needsUpdate=true};
 // ---------- physics (ground frame: the bus is at z = Gz(t))
 const S=new Sim(RAPIER,.75);
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,8,600).setTranslation(-11.4,8,0));S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,8,600).setTranslation(11.4,8,0));
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const park=(x,gr=0x0002FFFD)=>{const p=S.doll([x,-100,-60],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(gr);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w,lift=0)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1]+lift,z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 // Greg2 out of the right window into the snowman
 const gP=park(-60);const gFrom=[SX+1.6,FL+.6,8.4];
 SMG[2]=Gz(tThrow)+8.4+5.2;
 const smB=snowman.map((s,i)=>{const r=[1.15,.85,.6][i],y=[1.15,2.75,3.95][i];const b=S.add(['ball',r],[SMG[0],y,SMG[2]],{dens:.4,fr:.8,re:.1});b.setGravityScale(0,true);return b});
 // the duck: one rigid body, out of the left window
 const dB=S.add(['box',1.9,3.6,1.4],[-60,-100,-80],{dens:.6,fr:.7,re:.1,groups:0x0002FFFD});dB.setGravityScale(0,true);
 // the blast: passengers and bus pieces
 const PP=ALLP.map((p,i)=>({...p,P:park(-200+i*12)}));
 const pcB=PCS.map((q,i)=>{const b=S.add(['box',...q.s],[300+i*12,-80,-60],{dens:.35,fr:.6,re:.15,groups:0x0004FFFB});b.setGravityScale(0,true);return b});
 const R=rng(31);
 S.run(TM.dur+.3,t=>{const g=Gz(t);
  if(!S.gg&&t>=tThrow){S.gg=1;tele(gP,[gFrom[0],gFrom[1],gFrom[2]+g],{x:11.5,y:4.5,z:4+5.5},{x:-3,y:2,z:-5})}
  if(S.gg&&!S.sm){const p=gP[0].translation();if(Math.hypot(p.x-SMG[0],p.z-SMG[2])<2.6){S.sm=t;smB.forEach(b=>{b.setGravityScale(1,true);b.wakeUp()});gP.forEach(b=>{b.setLinearDamping(1.5);b.setAngularDamping(1)})}}
  if(!S.dd&&t>=tDuck){S.dd=1;dB.setTranslation({x:-BX-1.2,y:FL+3.2,z:DRV[1]+g},true);dB.setGravityScale(1,true);dB.wakeUp();dB.setLinvel({x:-10,y:8,z:4-3},true);dB.setAngvel({x:2,y:1,z:5},true)}
  if(!S.bl&&t>=tBlast){S.bl=1;const v=vel(t);
   PP.forEach((q,i)=>{const dx=q.x-KS[0],dz=q.z-KS[1],d=Math.hypot(dx,dz)+.5,ux=(q.x>=0?1:-1)*(.6+.4*R()),sp=13+6*R();q.tl=t+.9;
    tele(q.P,[q.x+(q.x>=0?.3:-.3),FL-.05,q.z+g],{x:ux*sp*.85+dx/d*3,y:11+R()*6,z:v*.65+dz/d*8},{x:(R()-.5)*8,y:(R()-.5)*6,z:(R()-.5)*8},.6)});
   pcB.forEach((b,i)=>{const q=PCS[i],[x,y,z]=q.p;b.setTranslation({x,y,z:z+g},true);b.setGravityScale(1,true);b.wakeUp();const dx=x-KS[0],dz=z-KS[1],d=Math.hypot(dx,dz)+1;const up=y>TOP?16+R()*8:6+R()*5;
    b.setLinvel({x:(x>=0?1:-1)*(8+R()*6)+dx/d*4,y:up,z:v*.7+dz/d*7},true);b.setAngvel({x:(R()-.5)*7,y:(R()-.5)*7,z:(R()-.5)*7},true)})}
  if(S.bl)PP.forEach(q=>{if(!q.dm&&t>=q.tl){q.dm=1;q.P.forEach(b=>{b.setLinearDamping(.5);b.setAngularDamping(1.2)})}})});
 const tGhit=S.sm||tThrow+.6;
 // landing spots for snow puffs
 const landT=(Pp,t0)=>{for(let f=Math.ceil(t0*30)+6;f<Pp[0].rec.length;f++)if(Pp[0].rec[f][1]<1.4)return[f/30,Pp[0].rec[f][0],Pp[0].rec[f][2]];return null};
 PUFFS=[[tGhit,SMG[0],SMG[2],1.6]];{const d=landT([dB],tDuck);if(d)PUFFS.push([d[0],d[1],d[2],1.4])}for(const q of PP){const d=landT(q.P,tBlast);if(d)PUFFS.push([d[0],d[1],d[2],1.0])}
 window.DBG=()=>JSON.stringify({g:[0,5,10,20,25,30].map(t=>+Gz(t).toFixed(1)),greg:[2,2.5,3].map(t=>play(gP[0],t).slice(0,3).map(v=>+(v).toFixed(1))),sm:S.sm,pp:PP.map(q=>{const r=play(q.P[0],28.6);return[+r[0].toFixed(1),+r[1].toFixed(1),+(r[2]-Gz(28.6)).toFixed(1)]})});
 // ---------- helpers
 const C=[K,GM,D,GR,LI,...PASS.map(p=>p.c)];
 const LAMPS=[];street.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-6.5)<.01)LAMPS.push(o)});street.traverse(o=>{if(o.isMesh&&o.geometry.parameters&&Math.abs((o.geometry.parameters.width||0)-2)<.01&&Math.abs((o.geometry.parameters.height||0)-.2)<.01)LAMPS.push(o)});
 const lampsOff=()=>LAMPS.forEach(o=>o.visible=false),lampsOn=()=>LAMPS.forEach(o=>o.visible=true);
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();if(c.lL)c.lL.visible=c.lR.visible=true;c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity();c.head.scale.set(1,1,1);if(c.skin0)tint(c,0,0)}street.visible=true};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const bubble=(s,p,size=54)=>{const[X0,Y0,z]=scr(p);if(z>1)return;const x=st.x;x.save();x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+60,h=size+44;const X=Math.max(w/2+20,Math.min(st.W-w/2-20,X0)),Y=Math.max(380,Math.min(1250,Y0));x.fillStyle='#ffffff';x.strokeStyle='#15151c';x.lineWidth=7;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,30);x.fill();x.stroke();x.beginPath();x.moveTo(X-20,Y+h/2-3);x.lineTo(X+5,Y+h/2+34);x.lineTo(X+24,Y+h/2-3);x.fill();x.stroke();x.fillStyle='#15151c';x.textAlign='center';x.textBaseline='middle';x.fillText(s,X,Y+3);x.restore()};
 const ov=[];const ids=TM.lines.map(l=>l.id);const QI=new T.Quaternion();
 const handW=(c,arm)=>{c.g.updateMatrixWorld(true);return arm.localToWorld(V(0,-1.75,0))};
 const headW=(c,y=.6,z=.9)=>{c.g.updateMatrixWorld(true);return c.head.localToWorld(V(0,y,z))};
 const arcPos=(a,b,u,hgt)=>V(lerp(a.x,b.x,u),lerp(a.y,b.y,u)+hgt*sin(PI*u),lerp(a.z,b.z,u));
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 // the bus transform this frame
 const BM=new T.Matrix4(),BQ=new T.Quaternion(),E_=new T.Euler();let bT=0;
 const busAt=t=>{bT=t;E_.set(busP(t),0,0);BQ.setFromEuler(E_);BM.compose(V(0,busY(t),0),BQ,V(1,1,1));BUS.position.set(0,busY(t),0);BUS.quaternion.copy(BQ);BUS.updateMatrixWorld(true)};
 const bw=(x,y,z)=>V(x,y,z).applyMatrix4(BM);
 const inBus=(c,x,y,z,ry=0,s=1)=>{c.place(x,y,z,ry,s);c.g.position.applyMatrix4(BM);c.g.quaternion.premultiply(BQ)};
 const sitPose=c=>{c.lL.rotation.x=c.lR.rotation.x=-PI/2+.05;return c};
 const SEATY=FL-.05;
 // head turn towards a bus-local point (yaw only, clamped)
 const turnTo=(c,x,z,cx,cz,k=1)=>{c.head.rotation.y=cl(Math.atan2(x-cx,z-cz),-1.3,1.3)*k};
 // ---------- the town scrolling past
 const streetAt=t=>{const g=Gz(t);street.scroll(-g);sn.offset.y=g/(400/170);street.st.offset.y=-g/(400/290);
  banks.forEach(b=>{const P_=128;b.position.set(b.userData.x,.15,((b.userData.z-g)%P_+P_*1.5)%P_-P_/2);b.visible=true});
  bump.position.set(0,0,BUMPZ-g);bumpSign.position.set(7.6,3.2,BUMPZ-g+2.2);bumpSign.rotation.y=-.5;bump.visible=bumpSign.visible=Math.abs(BUMPZ-g)<70};
 // ---------- props from physics
 const snowmanAt=t=>{const g=Gz(t);if(SMG[2]-g<-60)return;smB.forEach((b,i)=>{const r=play(b,t);put(snowman[i],r);snowman[i].position.z-=g});const h=snowman[2];h.updateMatrixWorld(true);nose.visible=hat.visible=true;nose.position.copy(h.localToWorld(V(0,0,.85)));nose.quaternion.copy(h.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(PI/2,0,0)));hat.position.copy(h.localToWorld(V(0,.5,0)));hat.quaternion.copy(h.quaternion)};
 const piecesAt=t=>{if(t<tBlast){for(const q of PCS){q.m.visible=true;q.m.position.copy(bw(...q.p));q.m.quaternion.copy(BQ)}return}const g=Gz(t);PCS.forEach((q,i)=>{const r=play(pcB[i],t);put(q.m,r);q.m.position.z-=g})};
 const ragAt=(c,Pp,t)=>{const g=Gz(t);c.rag(Pp.map(b=>{const r=play(b,t);r[2]-=g;return r}))};
 const blastAt=t=>{const u=t-tBlast;if(u<0||u>1.1){blastS.visible=false;return}blastS.visible=true;blastS.position.copy(bw(KS[0],FL+3,KS[1]));blastS.scale.setScalar(2+40*ss(u/.55));blastS.material.opacity=.55*(1-u/1.1)};
 // ---------- characters, frame by frame
 const passAt=t=>{PP.forEach((q,i)=>{const c=q.c;if(t<tBlast){if(q.stand){inBus(c,q.x,FL,q.z,0);c.idle(t+i);aim(c.aR,.25,1,0)}else{inBus(c,q.x,SEATY,q.z,0);sitPose(c);c.idle(t+i,.5)}
     const g=t>=tF?cl((t-tF-.3-Math.hypot(q.x-KS[0],q.z-KS[1])*.05)/.6):0,held=t>=tF+.4&&t<L.a7.start;tint(c,0x86c94a,g*.65);if(held)c.head.scale.set(1.14,1,1.06);
     let mood='smile',brow=.2,wide=0,look=[0,0];if(t<tThrow+.3){look=[.4,0];mood='grit';brow=.6}if(g>.1){mood='grit';brow=.9;wide=.1}
     if(t>=L.a8.start+.3&&t<L.a9.start+.8){turnTo(c,KS[0],KS[1],q.x,q.z);mood='grit';brow=-.6;wide=.3}else if(t>=L.a9.start+.8&&t<tDuck+.4){turnTo(c,DRV[0],DRV[1],q.x,q.z);wide=.5;brow=.2;mood='flat'}
     if(t>=L.a1.start&&t<tThrow+.3&&q.z>3){aim(c.aL,.4,-.2,.9);if(t>tPoint){reach(c,c.aR,bw(SX,FL+4.5,8.4).toArray(),1)}if(t>=tThrow-.15&&t<tThrow+.3){aim(c.aR,.3,1,.3);aim(c.aL,.6,1,.3)}}
     if(t>=L.h2.start-.2&&t<tDuck+.35&&q.z>3){aim(c.aR,-.3,1,.3);aim(c.aL,-.6,1,.3);mood='grit';brow=-.8}
     if(t>=L.b2.start&&t<tBlast){mood='grit';wide=.8;brow=1;aim(c.aL,-.8,.7,.2);aim(c.aR,.8,.7,.2)}
     c.f({mood,brow,wide,look,blink:((t+i*.37)%3.1)<.12?1:0})}
   else ragAt(c,q.P,t)})};
 const gregAt=t=>{if(t>L.a2.start+.4){GR.g.visible=false;return}if(t<tThrow){inBus(GR,SX,SEATY,8.4,0);sitPose(GR);GR.idle(t);const sn_=t>tSniff&&t<tBub;GR.f({mood:sn_?'flat':'grit',open:t>tBub&&t<tPoint?.6:0,brow:t>tBub?1:.3,wide:t>tBub?.8:0,look:[.2,.2]});tint(GR,0x86c94a,.5);if(t>tBub){aim(GR.aL,-.2,1,.25);aim(GR.aR,.15,-1,.2)}GR.head.rotation.y=.55;return}ragAt(GR,gP,t)};
 const kevAt=t=>{if(t<L.a2.start-.2){K.g.visible=false;return}if(t>=tBlast+.05&&t<tBlast+1.6){inBus(K,KS[0],SEATY,KS[1],0);sitPose(K);aim(K.aL,-.8,.8,.2);aim(K.aR,.8,.8,.2);K.body.rotation.x=-.2;K.f({wide:1,brow:1,open:.7,mood:'grit'});return}
  inBus(K,KS[0],SEATY,KS[1],0);sitPose(K);K.idle(t,.5);
  const red=t<tF?ss(cl((t-L.a2.start)/1)) *(t>tSpoon?1:.6):t<tB?.35:t<tBlast?.6:0;tint(K,t>=tB&&t<tBlast?0xb04ad0:0xff5a3c,red*.6);if(t>=tSpoon&&t<tF||(t>=tB&&t<tBlast))K.head.scale.set(1.12,1,1.05)};
 const grandmaAt=t=>{if(t<L.a2.start-.2){GM.g.visible=false;return}inBus(GM,GS[0],SEATY,GS[1],0);sitPose(GM);GM.idle(t,.5);GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0});
  if(t>=tBlast&&t<tBlast+1.4){GM.f({mood:'smile',blink:1,brow:.4});GM.body.rotation.x=-.25}};
 // Grandma's chili pot on her lap and the long spoon
 const pot=add(G(at(cyl(.8,.65,.9,0x3a3f4a,18,{metalness:.5,roughness:.35}),0,.45,0),at(cyl(.74,.74,.05,0xc22a12,18,{roughness:.3}),0,.86,0)));
 const spoon=add(G(at(cyl(.07,.07,4.2,0x9aa4b4,8,{metalness:.5}),0,-2.1,0),at(ball(.3,0x9aa4b4,{metalness:.5}),0,-4.25,0),at(ball(.22,0xc22a12),0,-4.15,.08)));
 const potAt=t=>{if(t<L.a2.start-.2)return;pot.visible=true;pot.position.copy(bw(GS[0],FL+2.0,GS[1]+1.1));pot.quaternion.copy(BQ)};
 const spoonAt=(t,k)=>{// k: 0 in the pot, 1 in Kevin's mouth
  spoon.visible=true;GM.g.updateMatrixWorld(true);const h=handW(GM,GM.aL);const mouthP=headW(K,.1,.7),potP=bw(GS[0],FL+2.6,GS[1]+1.1);const tgt=potP.clone().lerp(mouthP,k);reach(GM,GM.aL,tgt.toArray(),1);GM.g.updateMatrixWorld(true);const h2=handW(GM,GM.aL);
  spoon.position.copy(h2);const dir=tgt.clone().sub(h2).normalize();spoon.quaternion.setFromUnitVectors(V(0,-1,0),dir);spoon.scale.set(1,cl(tgt.distanceTo(h2)/4.3,.3,1.6),1)};
 const duckAt=t=>{D.reset();if(t<tDuck){inBus(D,DRV[0],FL+.35,DRV[1],0);D.lL.rotation.x=D.lR.rotation.x=-PI/2+.1;D.idle(t,.5);const w=wheel.getWorldPosition(V());reach(D,D.aL,[w.x-.6,w.y,w.z],1);reach(D,D.aR,[w.x+.6,w.y,w.z],1);D.f({mood:'flat',brow:.8,wide:.2,look:[0,0],blink:(t%3.3)<.12?1:0});return}
  if(t<tRun0){const r=play(dB,t);D.g.position.set(r[0],r[1],r[2]-Gz(t));D.g.quaternion.set(r[3],r[4],r[5],r[6]);D.g.position.add(V(0,-2.2,0).applyQuaternion(D.g.quaternion));D.g.visible=true;aim(D.aL,-.6,.8,.3);aim(D.aR,.6,.8,.3);D.f({wide:1,brow:1,open:.6});return}
  const u=ss(cl((t-tRun0)/(tRun1-tRun0)));const DP=[-5.4,0,2.4];D.place(DP[0],0,lerp(-16,DP[2],u),u<1?0:.55);if(u<1)D.run(t,3,1);else D.idle(t);D.f({mood:'flat',brow:.8,wide:.2,blink:(t%3.3)<.12?1:0})};
 const lindaAt=t=>{if(t<tBlast)return;if(t>=L.c2.start-.3&&t<L.c3.start){LI.reset();LI.place(-7.0,-1.45,5.6,.39);sitPose(LI);aim(LI.aL,.3,-1,.3);aim(LI.aR,-.3,-1,.3);LI.head.add(lSnow);lSnow.visible=true;tint(LI,0x86c94a,.5);return}};
 // ---------- the world in every shot
 const world=t=>{street.visible=true;lampsOn();st.light('day',0,0);st.s.fog=new T.Fog(0xe4f2ff,120,300);busAt(t);streetAt(t);snowAt(t);
  ON.forEach(o=>o.visible=true);piecesAt(t);snowmanAt(t);cloudAt(t);blastAt(t);puffAt(t);
  const fk=t<tF+.5?0:ss((t-tF-.5)/.6);fTree.children.forEach(c=>c.material=W.mat(fk>.5?0x7a5a2a:0x2fb04f));fresh.rotation.z=fk*.5;fTree.scale.y=1-.4*fk;fresh.visible=t<tBlast;
  passAt(t);gregAt(t);kevAt(t);grandmaAt(t);potAt(t);duckAt(t);lindaAt(t);spoon.visible=false;
  if(t>=L.a3.start&&t<tF){const k=t<L.a3.start+.6?0:t<tSpoon-.15?ss((t-L.a3.start-.6)/(tSpoon-.15-L.a3.start-.6)):t<tSpoon+.35?1:1-ss((t-tSpoon-.35)/.4);spoonAt(t,k)}};
 const cpos=c=>{if(c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor)return c.tor.position.clone();c.g.updateMatrixWorld(true);return c.head.getWorldPosition(V()).add(V(0,.5,0))};
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.2){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<1.9)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 const lookB=(cp,tp,fov,sh,t,keep)=>look(bw(...cp).toArray(),bw(...tp).toArray(),fov,sh,t,keep);
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const pk=(t,w,d=.22)=>t>w&&t<w+d?.06:0;
 // close-ups (bus-local cameras)
 const KCU=(t,k=0,sh=0)=>lookB([KS[0]+lerp(1.5,1.3,k),FL+5.4,KS[1]+lerp(7.4,6.6,k)],[KS[0]+.15,FL+4.1,KS[1]],38,sh,t,[K]);
 const GCU=(t,k=0)=>lookB([GS[0]-lerp(1.5,1.3,k),FL+5.4,GS[1]+lerp(7.4,6.6,k)],[GS[0]-.15,FL+4.1,GS[1]],38,0,t,[GM]);
 const DCU=(t,k=0)=>lookB([DRV[0]+lerp(1.4,1.1,k),FL+5.4,DRV[1]+lerp(8.2,7.6,k)],[DRV[0],FL+4.0,DRV[1]],38,0,t,[D]);
 const WIDE=(t,k=0,sh=0)=>lookB([lerp(.4,0,k),FL+5.6,BZ-.9],[0,FL+3.3,lerp(-5,-6,k)],52,sh,t,[]);
 // ---------- shots
 const shot={
 a1(t){world(t);lampsOff();const k=ss(cl(t/1.6));look([8.2,lerp(6.4,6.7,k),lerp(12.6,12.3,k)],[lerp(2.8,3.2,k),lerp(5.9,5.6,k),lerp(8.0,7.8,k)],42,0,t,[GR]);
  ov.push(()=>{const h=headW(GR,0,0);if(t>=tBub&&t<tThrow)bubble('EW! WHO FARTED?',[h.x,h.y+2.6,h.z],56);if(t<tBub)lab('GREG2',[h.x,h.y+1.8,h.z],40,'#ffffff');if(t>=tPoint&&t<tThrow)lab('(HE SMELT IT)',[h.x,h.y-3.6,h.z],40,'#ff5a4d')})},
 h1(t){world(t);lampsOff();const gp=play(gP[0],t);const z=gp[2]-Gz(t);look([8.6,6.4,z+12.5],[lerp(SX+2,gp[0],.7),Math.max(2,gp[1]),z],44,t>tGhit&&t<tGhit+.3?.2:0,t,[GR]);
  ov.push(()=>{if(t<tThrow+.5)big('OUT!','#ffd92e',back((t-tThrow)/.1),640,-.1,160);if(t>=tGhit)big('SPLOOF!','#ffffff',back((t-tGhit)/.1),720,.1,130);if(t>tGhit+.3)lab('GREG2 (DEALT IT)',[SMG[0],5.2,SMG[2]-Gz(t)],40,'#ff5a4d')})},
 a2(t){world(t);kF(t,'a2',{wide:.4,brow:.6,mood:'grit',look:[.2,0]});bob(K,'a2',t,.04);aim(K.aL,.2,-.6,.8);aim(K.aR,-.2,-.6,.8);KCU(t,ss(cl((t-L.a2.start)/1.8)));
  ov.push(()=>{const h=headW(K,0,0);if(t>word('a2',5))lab('(3 BOWLS)',[h.x,h.y-3.4,h.z],40,'#ff5a4d')})},
 a3(t){world(t);gF(t,'a3',{brow:1,wide:.2,look:[-.6,0]});bob(GM,'a3',t);GCU(t,ss(cl((t-L.a3.start)/1.6)));
  ov.push(()=>{const h=headW(GM,0,0);if(t>word('a3',5))lab('(LONG SPOON)',[h.x-1.4,h.y-2.6,h.z+1],40,'#ffffff')})},
 a4(t){world(t);const smug=t<L.a4.end;kF(t,'a4',{wide:smug?.2:.9,brow:smug?-.3:.6,mood:smug?'smile':'flat',look:[.2,0]});bob(K,'a4',t,.03);aim(K.aL,.3,-.7,.7);aim(K.aR,-.3,-.7,.7);
  if(t<tF+.15)KCU(t,1);else WIDE(t,ss(cl((t-tF-.15)/1.2)));
  ov.push(()=>{if(t>=tF&&t<tF+.5)lab('*pfft*',bw(KS[0],FL+2.4,KS[1]+1.2).toArray(),50,'#9fe05a');if(t>tF+.5)lab('(THE CLOUD)',bw(0,TOP-1,-1).toArray(),44,'#9fe05a')})},
 a5(t){world(t);const q=LIP;LI.f({open:m('a5',t),mood:'grit',brow:1,wide:.4,look:[-.3,0]});LI.head.scale.set(1.16,1,1.08);tint(LI,0x86c94a,.6);lookB([SX-1.3,FL+5.2,q.z+7.2],[SX-.1,FL+4.2,q.z],38,0,t,[LI]);
  ov.push(()=>{const h=headW(LI,0,0);lab('LINDA (NOT BREATHING)',[h.x,h.y+1.8,h.z],38,'#ffffff')})},
 a6(t){world(t);dF(t,'a6',{look:[0,.4],brow:1});D.body.position.y+=.04*m('a6',t);D.head.rotation.x=-.15;DCU(t,ss(cl((t-L.a6.start)/1.0)));
  ov.push(()=>{const h=headW(D,0,0);if(t>L.a6.start+.3)lab('*sniff sniff*',[h.x,h.y+1.6,h.z],40,'#ffffff');lab('(AIR FRESHENER: DEAD)',bw(1.2,TOP-1.6,BZ-.7).toArray(),36,'#9fe05a')})},
 a7(t){world(t);kF(t,'a7',{wide:.6,brow:-.2,mood:'smile',look:[.3,0]});bob(K,'a7',t,.05);aim(K.aL,-.3,.5,.8);aim(K.aR,.3,.5,.8);KCU(t,1)},
 a8(t){world(t);dF(t,'a8',{look:[0,.4],brow:-.6,wide:.4});D.body.position.y+=.04*m('a8',t);if(t<L.a8.start+.9)DCU(t,1);else WIDE(t,0);
  ov.push(()=>{if(t>=L.a8.start+.9){lab('(THE WHOLE BUS)',bw(0,TOP-.8,-4).toArray(),42,'#ff5a4d')}})},
 a9(t){world(t);kF(t,'a9',{wide:1,brow:1,mood:'grit',look:[.3,0]});bob(K,'a9',t,.05);aim(K.aR,.15,1,.6);aim(K.aL,.5,-.4,.8);if(t<L.a9.end+.08)KCU(t,1);else WIDE(t,0);
  ov.push(()=>{if(t>=L.a9.end+.08)lab('*crickets*',bw(0,TOP-.8,-4).toArray(),42,'#ffffff')})},
 b1(t){world(t);dF(t,'b1',{look:[0,.4],brow:.4,wide:.6});DCU(t,1);ov.push(()=>{const h=headW(D,0,0);lab('(HE SAID THE RHYME)',[h.x,h.y-2.6,h.z],38,'#ff5a4d')})},
 h2(t){world(t);lampsOff();look([-8.6,7.6,23],[-4.6,5.2,10.6],44,t>tDuck&&t<tDuck+.3?.15:0,t,[D]);ov.push(()=>{if(t>=tDuck-.1)big('OUT!','#ffd92e',back((t-tDuck)/.1),640,-.1,160);if(t>tDuck+.3)lab('(THE DRIVER)',[-8,5,7],40,'#ffffff')})},
 b2(t){world(t);kF(t,'b2',{wide:1,brow:1,mood:'grit',look:[.2,.2]});bob(K,'b2',t,.05);aim(K.aL,-.7,.8,.2);aim(K.aR,.7,.8,.2);const sh=.04+.06*cl((t-L.b2.start)/1.5);
  if(t<L.b2.start+.75)lookB([DRV[0]+1.2,FL+5.6,DRV[1]+7.6],[DRV[0],FL+2.9,DRV[1]],40,sh,t,[]);else KCU(t,1,sh);ov.push(()=>{if(t<L.b2.start+.75)lab('(NOBODY)',bw(DRV[0],FL+5.6,DRV[1]).toArray(),46,'#ff5a4d')})},
 b3(t){world(t);gF(t,'b3',{brow:1,wide:.4,look:[-.3,0]});bob(GM,'b3',t);GM.body.rotation.z=.04*sin(t*20);const sh=.1;if(t<L.b3.end-.25)GCU(t,1);else{lampsOff();st.look([7.4,2.4,BZ+24],[0,3.2,BZ-2],44,t>tB&&t<tB+.3?.25:.05,t)}
  ov.push(()=>{if(t>=L.b3.end-.25&&t<tB+.1)lab('(SPEED BUMP)',[0,3.2,BUMPZ-Gz(t)],46,'#ffd92e');if(t>=tB)big('BOING!','#ffd92e',back((t-tB)/.1),640,-.1,150)})},
 b4(t){world(t);kF(t,'b4',{wide:1,brow:1,mood:'grit',look:[0,-.4]});bob(K,'b4',t,.04);aim(K.aL,-.8,.8,.3);aim(K.aR,.8,.8,.3);K.body.position.y+=.6*sin(PI*cl((t-tB)/(tLand-tB)));KCU(t,1,.05);
  ov.push(()=>{const h=headW(K,0,0);lab('(AIRBORNE)',[h.x,h.y-3.4,h.z],40,'#ffffff')})},
 h3(t){world(t);lampsOff();const k=ss(cl((t-tBlast)/2.2));st.look([lerp(9.6,9.0,k),lerp(13,17,k),lerp(30,36,k)],[0,lerp(4,5,k),lerp(2,6,k)],lerp(50,56,k),t>tBlast&&t<tBlast+.7?.35:0,t);
  ov.push(()=>{if(t>=tBlast)big('PFFFRRRRT!','#9fe05a',back((t-tBlast)/.1),640,-.1,150);if(t>tBlast+.5)big('OUT x2,417!','#ffd92e',back((t-tBlast-.5)/.1),800,.08,110)})},
 c1(t){world(t);lampsOff();kF(t,'c1',{wide:.3,brow:-.2,mood:'smile',look:[.3,0]});bob(K,'c1',t,.05);aim(K.aL,-.6,1,.25);aim(K.aR,.6,1,.25);lookB([KS[0]+2.4,FL+6.2,KS[1]+7.6],[KS[0]+.6,FL+3.9,KS[1]],40,0,t,[K,GM]);
  ov.push(()=>{if(t>word('c1',2))lab('(KEVIN: INNOCENT?)',bw(KS[0],FL+1.2,KS[1]+1).toArray(),40,'#7ef0b0')})},
 c2(t){world(t);lampsOff();LI.f({open:m('c2',t),mood:'grit',brow:1,wide:.6,look:[0,0]});const h=headW(LI,0,0);look([-4.4,h.y+1.4,h.z+6.6],[h.x,h.y-.9,h.z],40,0,t,[LI]);
  ov.push(()=>{lab('LINDA (IN THE SNOW)',[h.x,h.y+1.2,h.z+1.4],38,'#ffffff')})},
 c3(t){world(t);lampsOff();dF(t,'c3',{look:[.3,0],brow:.6});const h=headW(D,0,0);if(t<tRun1+.1){const dp=D.g.position;look([-9.2,5.8,13],[dp.x,3.4,dp.z],44,0,t,[D,K])}else look([-1.6,9.0,10.4],[-4.0,4.4,2.0],46,0,t,[D,K]);
  ov.push(()=>{if(t<tRun1+.1)lab('(RAN 2 MILES)',[-5.6,7,-4],40,'#ffffff');else if(t>word('c3',1))lab('(JUDGE)',[h.x,h.y-3,h.z],38,'#ffffff')})},
 c4(t){world(t);lampsOff();dF(t,'c4',{look:[.3,0],brow:1,wide:.5});D.head.rotation.x=-.15;tint(K,0,0);K.f({wide:.6,brow:.6,mood:'flat',look:[-.6,0]});K.head.rotation.y=-.6;const h=headW(D,0,0);look([-1.6,9.0,10.4],[-4.0,4.4,2.0],46,0,t,[D,K]);
  ov.push(()=>{if(t<L.c4.start+.6)lab('*sniff*',[h.x,h.y+1.6,h.z],40,'#ffffff');if(t>L.c4.end-.2)lab('(HE SMELT IT)',[h.x,h.y-3,h.z],40,'#ff5a4d')})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',GN='#9fe05a';
 const pct=t=>{if(t<tSpoon)return 90;if(t<tF)return 99;if(t<tB)return 70;if(t<tLand)return Math.round(lerp(70,100,cl((t-tB)/.4)));return 100};
 const left=t=>{if(t<tThrow)return['SMELL ALARM','ON',R_];if(t<L.a2.start)return['SMELLERS OUT','1',Y];if(t<tLand)return['KEVIN\'S PRESSURE',pct(t)+'%',pct(t)>95?R_:Y];if(t<tBlast)return['KEVIN\'S PRESSURE','999%',R_];return['KEVIN\'S PRESSURE','0%',G_]};
 const mph=t=>Math.round(5+65*cl((t-tAcc)/4));
 const right=t=>{if(t<tBub)return['WHO SMELT IT','???',Y];if(t<tThrow)return['WHO SMELT IT','GREG2',R_];if(t<L.a2.start)return['GREG2 IS','OUT',R_];
  if(t<L.a3.start)return['CHILI EATEN','3 BOWLS',Y];if(t<tF)return['CHILI EATEN',t<tSpoon?'3 BOWLS':'4 BOWLS',R_];if(t<L.a5.start)return['SMELL LEVEL',Math.round(cl((t-tF)/1)*9999).toLocaleString('en-US'),GN];
  if(t<L.a6.start)return['BREATHING','NOBODY',R_];if(t<L.a7.start)return['WHO DEALT IT','???',Y];if(t<L.a8.start)return['DENIED IT','KEVIN',Y];if(t<L.a9.start)return['SUPPLIED IT','KEVIN',R_];
  if(t<L.b1.start)return['SAID A RHYME','DUCK',Y];if(t<tDuck)return['GUILTY','DUCK',R_];if(t<L.b2.start)return['DRIVER','NONE',R_];if(t<tB)return['SPEED',mph(t)+' MPH',R_];if(t<tLand)return['BUS IS','FLYING',R_];
  if(t<tBlast)return['BUS IS','LANDING',R_];if(t<L.c1.start)return['SMELT IT','2,417',GN];if(t<L.c4.start)return['KEVIN IS','INNOCENT',G_];return['WHO SMELT IT','DUCK',R_]};
 const chg=[tBub,tThrow,L.a2.start,L.a3.start,tSpoon,tF,L.a5.start,L.a6.start,L.a7.start,L.a8.start,L.a9.start,L.b1.start,tDuck,L.b2.start,tB,tLand,tBlast,L.c1.start,L.c4.start];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);cloudCam();st.begin();ov.forEach(f=>f());if(t>=tBlast&&t<tBlast+.5)st.flash(.55*(1-(t-tBlast)/.5),'170,235,110');
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
