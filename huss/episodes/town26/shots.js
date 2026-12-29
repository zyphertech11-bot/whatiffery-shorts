import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town26: In this town, if you pat your pockets and something's missing, you have to go BACK for it (you get yanked to it).
// Greg2 pats at the plane door, wallet missing, YANK: he flies across the street into his carton house, knocking two of the queue over
// (frame 1, physics). Kevin's plane to Cancun leaves in two minutes. Duck at the door: "Passport, please." Kevin doesn't know which pocket.
// He pats "really quietly": YANK all the way home, face first into Grandma's chili; his wallet falls out on the plane's steps.
// "Found it! It was in the CHILI." Grandma: "Have you got EVERYTHING?" He pats by reflex: the wallet is on the plane, so he is yanked
// straight back onto it (his passport drops in the chili). Twist: "It's a free TELEPORT!" Duck closes the doors. Linda tells the whole
// town to throw their wallets on the plane, HUSS: 2,417 wallets, then the whole town pats and lands on the roof and wings (physics), the
// gear collapses, the wings snap, the tail falls off. Duck: "We are too heavy to fly." Kevin at the window: "One pat from Cancun!"
// Grandma, holding his chili passport: "Have you got everything?" He pats. YANK, out through the window (loop).
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tGpat=[.4,.65],tGy=1.3;
 const tKpat=L.a6.end+.25,tKy0=L.h2.start+.01,tKy1=L.h2.end+.62;
 const tKpat2=[L.a9.end+.1,L.a9.end+.3],tKz0=L.a9.end+.45,tKz1=L.a9.end+1.2,tPP=tKz0+.04;
 const tIn0=L.b2.start+.55,tIn1=L.b2.start+1.05,tD0=L.b2.start+1.2,tD1=L.b2.start+1.7;
 const NW=40,tW=Array.from({length:NW},(_,i)=>L.h3.start+.02+i*(L.h3.end-L.h3.start-.05)/NW);
 const tPat3=L.h3.end+.02,ND=16,tLa=Array.from({length:ND},(_,i)=>L.h3.end+.28+i*.022);
 const tCol=L.h3.end+1.8;
 const tKo0=L.b7.end+.15,tKo1=L.b7.end+.55;
 // ---------- layout. The plane: group origin at the right wall (x=0), fuselage x[-5,0], y[0,6.4] above the gear, z[-24,4.4]
 const GEAR=2.2,FL=.4,PW=5,PH=6.4,PZ0=-24,PZ1=4.4,DZ0=-.4,DZ1=1.6,WB=FL+3.55,WT=FL+5.65,WIN=[-1.4,-3.4,-5.4,-7.4,-16.4,-18.4,-20.4];
 const PLAT=[1.3,2.62,1.0];// standing spot on the top of the stairs
 const DUCKDOOR=[-.75,2.62,.6];const COCK=[-2.5,FL,3.1];// duck in the doorway, duck in the cockpit (local)
 const KC=[3.2,0,41],POT=[1.2,0,36.2],KHOME=[1.4,0,34.0],GHOME=[4.6,0,35.6],GRH=[9.6,0,6.4];
 const GPL=[2.7,0,-3.7];// Grandma by the plane at the end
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
 // holiday kit: a swim ring round his waist and sunglasses on the beanie (it's December)
 {const ring=new T.Mesh(new T.TorusGeometry(1.32,.34,12,28),W.mat(0xff7a1a,{roughness:.35}));ring.rotation.x=PI/2;ring.position.y=-.72;ring.scale.set(1,.62,1);ring.castShadow=true;K.tor.add(ring);
  for(let i=0;i<6;i++){const a=i/6*2*PI+.5;K.tor.add(at(box(.36,.42,.36,0xffffff,.1),cos(a)*1.32*1,-.72,sin(a)*1.32*.62))}
  const sh=G();for(const s of[-1,1])sh.add(at(box(.5,.3,.1,0x111118,.08),s*.3,0,0));sh.add(at(box(.25,.06,.06,0x111118,.02),0,.06,0));sh.position.set(0,1.62,.68);sh.rotation.x=-.6;K.head.add(sh)}
 // chili on Kevin's face after the landing
 const kChili=G();for(const[x,y,s]of[[-.35,.95,.16],[.3,.35,.2],[-.1,.15,.13],[.42,.98,.12],[0,1.1,.1]])kChili.add(at(ball(s,0xc22a12,{roughness:.3}),x,y,.62));K.head.add(kChili);
 // the duck: GATE AGENT (AND PILOT) badge
 {const s=sign('GATE AGENT\n(AND PILOT)',1.6,.62,{bg:'#ffffff',fg:'#1c2a55',border:'#1c2a55',size:80});s.position.set(0,2.4,.68);D.body.add(s)}
 const pCap=G(at(box(1.95,.18,1.7,0xffffff,.05),0,1.62,.02),at(box(.9,.3,.06,0xf2c84a,.03),0,1.9,.82));D.head.add(pCap);
 // ---------- carton houses (town25)
 const cTex=(name,{house=false,door=false,win=false,drop=false,stampTxt=''}={})=>canvasTex(256,512,x=>{x.fillStyle='#ffffff';x.fillRect(0,0,256,512);x.fillStyle='#2f6fd0';x.fillRect(0,0,256,92);x.fillStyle='#ffffff';x.font='900 64px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('MILK',128,48);
  x.fillStyle='#e8f1ff';for(const[a,b,r]of[[60,170,26],[190,240,34],[80,320,22],[200,400,28]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
  x.fillStyle='#15151c';x.font='900 40px Inter';if(name)x.fillText(name,128,house?132:150,236);
  if(win){x.fillStyle='#15151c';x.fillRect(58,196,140,120);x.fillStyle='#ffe9a8';x.fillRect(68,206,120,100);x.fillStyle='#15151c';x.fillRect(124,206,8,100);x.fillRect(68,252,120,8)}
  if(door){x.fillStyle='#8a5a2e';x.fillRect(78,330,100,182);x.fillStyle='#ffd92e';x.beginPath();x.arc(160,425,8,0,7);x.fill()}
  if(stampTxt){x.save();x.translate(128,470);x.rotate(-.12);x.strokeStyle='#d11f33';x.lineWidth=7;x.strokeRect(-110,-28,220,56);x.fillStyle='#d11f33';x.font='900 34px Inter';x.fillText(stampTxt,0,2);x.restore()}});
 const gableG={};const gable=(w,g)=>{const k=w+'_'+g;if(!gableG[k]){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,g);s.lineTo(-w/2,0);const e=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});e.translate(0,0,-w/2);gableG[k]=e}return gableG[k]};
 const WHITE=W.mat(0xffffff,{roughness:.6}),BLUE=W.mat(0x2f6fd0,{roughness:.6});
 const carton=(w,hb,g,faces)=>{const Ht=hb+g,grp=G();const mats=[faces[0],faces[1],WHITE,WHITE,faces[2],faces[3]];const b=new T.Mesh(new T.BoxGeometry(w,hb,w),mats);b.castShadow=b.receiveShadow=true;b.position.y=-Ht/2+hb/2;grp.add(b);
  const gm=new T.Mesh(gable(w,g),WHITE);gm.castShadow=true;gm.position.y=-Ht/2+hb;grp.add(gm);const fin=box(.08*w/.8+.02,.14*w/.8+.04,w*1.0,BLUE,.01);fin.position.y=-Ht/2+hb+g+.04;grp.add(fin);grp.Ht=Ht;return grp};
 const TM_=n=>new T.MeshStandardMaterial({map:n,roughness:.65});const plainM=TM_(cTex(''));
 const houseM=(name,stampTxt)=>[TM_(cTex(name,{win:true,house:true,stampTxt})),TM_(cTex(name,{win:true,house:true})),TM_(cTex(name+'\'S HOUSE',{door:true,house:true,win:true})),plainM];
 // ---------- set: snowy street, extended so Kevin's carton at z=41 still has a town round it
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 {const ex=G();for(const c of street.items){const k=c.clone();k.position.z=c.position.z+64;ex.add(k)}street.add(ex)}
 const MT=new W.Mountain();MT.name='';
 // carton houses: Greg2's on the right pavement (frame 1), Kevin's at the end of the road, two more for the street
 const gH=on(carton(4.4,7.8,2.2,houseM('GREG2','')));gH.position.set(GRH[0],gH.Ht/2,GRH[2]);gH.rotation.y=-PI/2;
 const kH=on(carton(5.6,10.8,2.8,houseM('KEVIN','')));kH.position.set(KC[0],kH.Ht/2,KC[2]);kH.rotation.y=PI;
 for(const[n,x,z]of[['STEVE',-9.6,13],['KAREN',9.6,28],['DAVE',-9.6,30]]){const c=on(carton(4.4,7.8,2.2,houseM(n,'')));c.position.set(x,c.Ht/2,z);c.rotation.y=x>0?-PI/2:PI/2}
 // Grandma's chili pot (a cauldron) in front of Kevin's carton
 const pot=on(G(at(cyl(1.25,1.05,1.5,0x3a3f4a,22,{metalness:.5,roughness:.35}),0,.75,0),at(cyl(1.16,1.16,.06,0xc22a12,22,{roughness:.3}),0,1.42,0)));pot.position.set(...POT);
 for(const s of[-1,1])pot.add(at(box(.5,.14,.18,0x2a2f3c,.03),s*1.35,1.15,0));
 {const s=on(sign('CHILI (HOT)\n(11/10)',2.2,1.0,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:80,post:true}));s.position.set(-1.4,2.6,37.4);s.rotation.y=PI+.3}
 // ---------- the plane
 const PL=on(G());const PWm=W.mat(0xf6f7fb,{roughness:.4}),PBm=W.mat(0x2f6fd0,{roughness:.45}),PRm=W.mat(0xd8352a,{roughness:.45}),GLm=W.mat(0x9fdcf2,{transparent:true,opacity:.35,roughness:.05});
 const ns=o=>{o.traverse(c=>{if(c.isMesh)c.castShadow=false});return o};
 const pb=(w,h,d,c,x,y,z,r=.06)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);PL.add(b);return b};
 pb(PW,FL,PZ1-PZ0,PWm,-PW/2,FL/2,(PZ0+PZ1)/2,.08);// floor (casts the shadow)
 ns(pb(PW,.4,PZ1-PZ0,PWm,-PW/2,PH-.2,(PZ0+PZ1)/2,.1));// roof
 ns(pb(.2,PH,PZ1-PZ0,PWm,-PW+.1,PH/2,(PZ0+PZ1)/2,.04));// left wall
 ns(pb(PW,PH,.3,PWm,-PW/2,PH/2,PZ0+.15,.05));// back wall
 // right wall with the door and the windows
 const rw=(y0,y1,z0,z1,c=PWm)=>z1>z0&&y1>y0&&ns(pb(.2,y1-y0,z1-z0,c,-.1,(y0+y1)/2,(z0+z1)/2,.02));
 rw(FL,WB,PZ0,DZ0);rw(FL,WB,DZ1,PZ1);rw(WT,PH-.4,PZ0,PZ1);rw(0,FL,PZ0,PZ1);
 {const ws=[...WIN].sort((a,b)=>a-b);let z=PZ0;for(const w of ws){rw(WB,WT,z,w-.95);z=w+.95}rw(WB,WT,z,DZ0);rw(WB,WT,DZ1,PZ1)}
 for(const w of WIN){const g=new T.Mesh(new T.PlaneGeometry(1.9,2.1),GLm);g.rotation.y=PI/2;g.position.set(-.05,(WB+WT)/2,w);PL.add(g);const f=new T.Mesh(new T.TorusGeometry(1.35,.08,6,4),W.mat(0xb9c0cc));f.rotation.set(0,PI/2,PI/4);f.position.set(.02,(WB+WT)/2,w);PL.add(f)}
 // stripes and livery on the right side
 ns(pb(.24,.32,DZ0-PZ0,PBm,.0,WB-.5,(PZ0+DZ0)/2,.02));ns(pb(.24,.16,DZ0-PZ0,PRm,.0,WB-.85,(PZ0+DZ0)/2,.02));
 {const s=sign('AIR TOWN',6,1.2,{bg:'#ffffff',fg:'#2f6fd0',border:'#ffffff',size:150});s.rotation.y=PI/2;s.position.set(.14,2.0,-11);PL.add(s)}
 {const s=sign('FLIGHT 1: CANCUN\n(FLIGHTS THAT LEFT: 0)',4.2,1.3,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80});s.rotation.y=PI/2;s.position.set(.14,2.1,-4.1);PL.add(s)}
 // nose with the windscreen (duck in the cockpit)
 const nz=(y0,y1,x0,x1)=>ns(pb(x1-x0,y1-y0,.3,PWm,(x0+x1)/2,(y0+y1)/2,PZ1-.15,.03));nz(0,3.0,-PW,0);nz(5.4,PH,-PW,0);nz(3.0,5.4,-PW,-4.3);nz(3.0,5.4,-.7,0);
 {const g=new T.Mesh(new T.PlaneGeometry(3.6,2.4),GLm);g.position.set(-2.5,4.2,PZ1-.05);PL.add(g)}
 {const nc=box(PW-.2,2.6,1.4,PWm,.6);nc.position.set(-2.5,1.5,PZ1+.6);PL.add(nc);const st_=box(PW-.6,.3,.5,PBm,.05);st_.position.set(-2.5,2.6,PZ1+1.05);PL.add(st_)}
 // cockpit seat and the inside: seats in rows
 PL.add(at(box(1.8,1.4,.5,0x2a3347,.1),COCK[0],FL+1.4,COCK[2]-1.0),at(box(2.2,.3,1.4,0x2a3347,.08),COCK[0],FL+1.7,4.0,.25,0,0));
 for(const z of WIN)for(const x of[-1.2,-3.8]){PL.add(at(box(1.6,.5,1.2,0x2f6fd0,.12),x,FL+1.1,z),at(box(1.6,1.9,.35,0x2f6fd0,.12),x,FL+1.9,z-.65))}
 {const s=sign('PAT YOUR POCKETS?\nWE DARE YOU.',2.4,1.0,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70});s.rotation.y=PI/2;s.position.set(-4.85,4.2,.6);PL.add(s)}
 // sliding door: parked towards the nose (z 1.6..3.6), slides back over the opening
 const door=G(box(.16,WT-FL,DZ1-DZ0,PWm,.04),at(box(.2,.9,.5,PBm,.04),.02,0,0),at(ball(.1,0x9aa4b4,{metalness:.4}),.12,-.2,-.7));door.position.set(.14,(FL+WT)/2,(DZ0+DZ1)/2+2.0);PL.add(door);
 // wings (each in a pivot group at its root), engines, tail
 const WY=2.0,WZ=[-15,-9];const wing=s=>{const g=G();const len=5.6,wb=box(len,.5,WZ[1]-WZ[0],PWm,.12);wb.position.set(s*len/2,0,(WZ[0]+WZ[1])/2);g.add(wb);g.add(at(box(.6,.55,WZ[1]-WZ[0]-.3,PRm,.1),s*(len-.3),0,(WZ[0]+WZ[1])/2));const en=G(at(cyl(.8,.8,3.2,0xb9c0cc,18,{metalness:.3,roughness:.3}),0,0,0,PI/2),at(cyl(.62,.62,.1,0x22252e,18),0,0,1.62,PI/2));en.position.set(s*2.8,-.95,-10.6);g.add(en);g.position.set(s>0?0:-PW,WY,0);PL.add(g);return g};
 const wR=wing(1),wL=wing(-1);
 const tail=G(at(box(.4,4.6,4.0,PRm,.1),0,2.3,0),at(box(5.6,.35,2.6,PWm,.1),0,.3,.4));{const s=sign('AIR TOWN',2.6,.7,{bg:'#d8352a',fg:'#ffffff',border:'#d8352a',size:120});s.rotation.y=PI/2;s.position.set(.22,2.8,0);tail.add(s)}add(tail);
 const TAILL=V(-2.5,PH,-21.8);// tail base, plane-local
 // gear
 const gear=[];for(const[x,z]of[[-2.5,2.6],[-.8,-12],[-4.2,-12]]){const g=G(at(box(.3,GEAR,.3,0x5a5f6a,.04),0,-GEAR/2,0),at(cyl(.55,.55,.5,0x16181f,16),0,-GEAR+.55,0,0,0,PI/2));g.position.set(x,0,z);PL.add(g);gear.push(g)}
 // stairs truck
 const stairs=on(G());const SX0=0,SX1=2.6;stairs.add(at(box(SX1-SX0,.24,3,0xd4d6dc,.04),(SX0+SX1)/2,GEAR+FL-.12,PLAT[2]));
 for(let k=0;k<4;k++){const x0=SX1+.7*k,y=GEAR+FL-.52*(k+1);stairs.add(at(box(.7,.18,3,0xd4d6dc,.03),x0+.35,y,PLAT[2]),at(box(.7,y,.2,0xb0b4bd,.02),x0+.35,y/2,PLAT[2]-1.4),at(box(.7,y,.2,0xb0b4bd,.02),x0+.35,y/2,PLAT[2]+1.4))}
 stairs.add(at(box(.14,GEAR+FL,2.8,0xb0b4bd,.02),SX1-.1,(GEAR+FL)/2,PLAT[2]));
 for(const s of[-1,1]){const r=new T.Mesh(new T.CylinderGeometry(.07,.07,4.6,8),W.mat(0xffd21a));r.position.set(SX1+1.4,GEAR+FL+.2,PLAT[2]+s*1.45);r.rotation.z=1.0;stairs.add(r)}
 {const s=sign('GATE 1\n(THIS BIT OF ROAD)',2.6,1.0,{bg:'#2f6fd0',fg:'#ffffff',border:'#15151c',size:80,post:true});s.position.set(7.4,3.4,-1.4);s.rotation.y=-.6;on(s)}
 {const s=sign('PATTED? MISSING?\n= HUSS! (GO BACK)',3.0,1.3,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:80,post:true});s.position.set(8.6,3.6,11.4);s.rotation.y=-PI/2+.45;on(s)}
 {const s=sign('TOWN AIRPORT\n(IT\'S THE ROAD)',3.0,1.3,{bg:'#ffffff',fg:'#1c2a55',border:'#15151c',size:80,post:true});s.position.set(-8.4,3.6,8.0);s.rotation.y=PI/2-.5;on(s)}
 // props: wallet, passport, wallets for the town
 const wal=()=>G(at(box(.62,.12,.44,0x6b4423,.03),0,0,0),at(box(.5,.02,.2,0x3a2412,.01),0,.07,.05));
 const kWal=add(wal());const pass=add(G(at(box(.48,.08,.64,0x1c2a55,.03),0,0,0),at(box(.24,.02,.24,0xf2c84a,.01),0,.05,.06)));const passChili=add(G());for(const[x,z,s]of[[.1,.1,.09],[-.15,-.15,.08],[.12,-.22,.07]])passChili.add(at(ball(s,0xc22a12),x,.06,z));
 const NWI=NW,wIM=new T.InstancedMesh(new T.BoxGeometry(.62,.14,.44),W.mat(0x6b4423,{roughness:.6}),NWI);wIM.castShadow=true;wIM.frustumCulled=false;add(wIM);
 // Linda's flat bin (town25)
 const LP=[6.6,0,7.6];const bin=on(G(at(cyl(1.15,1.0,.32,0x6b7280,18),0,.16,0)));bin.position.set(LP[0]+1.6,0,LP[2]-.6);{const s=sign('LINDA\'S HOUSE (FLAT)',1.9,.42,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,.2,1.16);s.scale.setScalar(.8);bin.add(s)}
 // the crowd: who launches where
 const R=rng(26);
 const CROWD=[[4.6,5.0],[7.6,10.2],[5.6,13.4],[8.2,15.6],[3.4,16.4],[-1.0,15.0],[-4.4,13.6],[-6.8,11.4],[-6.2,16.6],[1.4,19.2],[6.2,19.6],[-3.6,19.8],[6.0,10.4],[4.4,12.6],[-0.8,10.4],[2.6,13.2]];
 const TGT=CROWD.map((c,i)=>{if(c[0]<-2.5)return[-PW-1.4-R()*3.4,WY+GEAR+.3,-13.6+R()*3.6];if(i%3==1)return[1.4+R()*3.4,WY+GEAR+.3,-13.6+R()*3.6];return[-PW/2+(R()-.2)*2.6,PH+GEAR+.2,-2-i*1.2]});
 const CR=CROWD.map((p,i)=>({c:mk(i==2?13:i),p:[p[0],0,p[1]],r:Math.atan2(-p[0]+(-2.5),-p[1]+(-8))+PI*0}));
 // snow puffs and chili splash, glass shards
 const M4=new T.Matrix4(),Q0=new T.Quaternion();
 const NPF=120,pf=new T.InstancedMesh(new T.SphereGeometry(.35,8,6),W.mat(0xffffff,{roughness:1}),NPF);pf.frustumCulled=false;add(pf);const PR=rng(9),PD=Array.from({length:NPF},()=>[PR()*2*PI,3+PR()*7,2+PR()*5,.5+PR()]);
 let PUFFS=[];const puffAt=t=>{for(let i=0;i<NPF;i++){const ev=PUFFS[i%Math.max(1,PUFFS.length)];let p=V(0,-50,0),s=0;if(ev){const[t0,x,z,r,y0=0]=ev;const u=t-t0;if(u>0&&u<1.4){const[a,v,vy,sc]=PD[i];p=V(x+cos(a)*(r+v*u*.7),y0+.3+vy*u-9*u*u,z+sin(a)*(r+v*u*.7));if(p.y<.15)p.y=.15;s=sc*(1-u/1.4)}}M4.compose(p,Q0,V(s,s,s));pf.setMatrixAt(i,M4)}pf.instanceMatrix.needsUpdate=true};
 const NCH=60,chS=new T.InstancedMesh(new T.SphereGeometry(.22,8,6),W.mat(0xc22a12,{roughness:.3}),NCH);chS.frustumCulled=false;add(chS);const CD=Array.from({length:NCH},()=>[PR()*2*PI,2+PR()*5,4+PR()*8,.4+PR()*.8]);
 const chiliAt=t=>{for(let i=0;i<NCH;i++){const ev=i<NCH/2?[tKy1,POT[0],POT[2]]:[tPP+.3,POT[0],POT[2]];const k=i<NCH/2?1:.5;let p=V(0,-50,0),s=0;const u=t-ev[0];if(u>0&&u<1.2){const[a,v,vy,sc]=CD[i];p=V(ev[1]+cos(a)*v*u*k,1.5+vy*k*u-14*u*u,ev[2]+sin(a)*v*u*k);if(p.y<.1)p.y=.1;s=sc*(u<1?1:(1.2-u)/.2)}M4.compose(p,Q0,V(s,s,s));chS.setMatrixAt(i,M4)}chS.instanceMatrix.needsUpdate=true};
 const NGL=24,gl=new T.InstancedMesh(new T.BoxGeometry(.3,.3,.04),W.mat(0xcfefff,{transparent:true,opacity:.7,roughness:.05}),NGL);gl.frustumCulled=false;add(gl);const GD=Array.from({length:NGL},()=>[PR()*4+3,(PR()-.3)*5,(PR()-.5)*6,PR()*12]);const EE=new T.Euler(),QQ=new T.Quaternion();
 // falling snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,z0=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z+z0);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- plane motion: the gear collapses at tCol (drop), the wings droop, the tail falls off
 const drop=t=>t<tCol?0:2.08*cl(((t-tCol)/.22)**2)-(t>tCol+.22?.18*Math.max(0,sin((t-tCol-.22)*14))*Math.exp(-(t-tCol-.22)*6):0);
 const droop=t=>t<tCol+.05?0:.42*ss((t-tCol-.05)/.35);
 const sag=t=>{// the roof bends under everybody before the collapse
  const n=tLa.filter(x=>t>=x+.55).length;return Math.min(.25,n*.016)};
 const planeY=t=>GEAR-drop(t)-(t<tCol?sag(t):0);
 // ---------- physics
 const S=new Sim(RAPIER,.75);
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,8,80).setTranslation(-11.4,8,0));S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,8,80).setTranslation(11.4,8,0));
 // static: stairs platform and steps, Greg2's house, Kevin's carton
 S.w.createCollider(RAPIER.ColliderDesc.cuboid((SX1-SX0)/2,.12,1.5).setTranslation((SX0+SX1)/2,GEAR+FL-.12,PLAT[2]));
 for(let k=0;k<4;k++)S.w.createCollider(RAPIER.ColliderDesc.cuboid(.35,(GEAR+FL-.52*(k+1))/2,1.5).setTranslation(SX1+.7*k+.35,(GEAR+FL-.52*(k+1))/2,PLAT[2]));
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(2.2,5,2.2).setTranslation(GRH[0],5,GRH[2]));
 // kinematic plane: fuselage and wings
 const fus=S.add(['box',PW,PH,PZ1-PZ0],[-PW/2,GEAR+PH/2,(PZ0+PZ1)/2],{kin:true,groups:0x0004FFFF,fr:.6});
 const wBR=S.add(['box',5.6,.5,6],[2.8,GEAR+WY,-12],{kin:true,groups:0x0004FFFF,fr:.5}),wBL=S.add(['box',5.6,.5,6],[-PW-2.8,GEAR+WY,-12],{kin:true,groups:0x0004FFFF,fr:.5});
 const qz=a=>({x:0,y:0,z:sin(a/2),w:cos(a/2)});
 const kinAt=t=>{const y=planeY(t);fus.setNextKinematicTranslation({x:-PW/2,y:y+PH/2,z:(PZ0+PZ1)/2});const a=droop(t);
  for(const[b,s,x0]of[[wBR,1,0],[wBL,-1,-PW]]){const ang=-s*a;b.setNextKinematicTranslation({x:x0+s*2.8*cos(a),y:y+WY-2.8*sin(a),z:-12});b.setNextKinematicRotation(qz(ang))}};
 const tailB=S.add(['box',4,4.6,4],[0,-120,-60],{dens:.3,groups:0x0008FFFB});tailB.setGravityScale(0,true);
 // dolls
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const park=(x,gr=0x0002FFFF)=>{const p=S.doll([x,-100,-60],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(gr);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1]+.35,z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const balV=(p0,p1,Tf)=>({x:(p1[0]-p0[0])/Tf,y:(p1[1]-p0[1])/Tf+14*Tf,z:(p1[2]-p0[2])/Tf});
 const gP=park(-60);const QU=[{c:mk(0),p:[4.0,0,3.9],r:-.4},{c:mk(5),p:[5.8,0,5.7],r:-.8}].map((g,i)=>({...g,P:park(-40+i*12,0x0020FFFD),t:99}));
 const CRP=CR.map((g,i)=>({...g,P:park(20+i*12),t:tLa[i]}));
 // wallets: small boxes thrown from the crowd at the plane
 const wB=tW.map((_,i)=>{const b=S.add(['box',.62,.14,.44],[-80-i*2,-80,-60],{dens:.5,fr:.7,re:.1,groups:0x0010FFFE});b.setGravityScale(0,true);return b});
 const WT_=tW.map((_,i)=>{const s=R();return s<.6?[-PW/2+(R()-.5)*4,PH+GEAR+.3,-1-R()*20]:[(R()<.5?2+R()*3:-PW-2-R()*3),WY+GEAR+.5,-12+(R()-.5)*4.5]});
 S.run(TM.dur+.3,t=>{kinAt(t);
  if(!S.gy&&t>=tGy){S.gy=1;tele(gP,[PLAT[0]+.3,GEAR+FL,PLAT[2]],{x:12.0,y:8.0,z:11.6},{x:-6,y:2,z:-3})}
  if(S.gy){const tp=gP[0].translation();if(!S.gd&&tp.x>5.9){S.gd=1;gP.forEach(b=>{b.setLinearDamping(5);b.setAngularDamping(3)})}for(const q of QU)if(q.t>98&&Math.hypot(tp.x-q.p[0],tp.z-q.p[2])<1.6){q.t=t;tele(q.P,q.p,{x:5,y:7,z:10},{x:-4+R()*2,y:R()*3,z:3*(R()-.5)})}}
  tW.forEach((tt,i)=>{const b=wB[i];if(!b.go&&t>=tt){b.go=1;const c=CROWD[i%CROWD.length],p0=[c[0],4.2,c[1]];b.setTranslation({x:p0[0],y:p0[1],z:p0[2]},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(balV(p0,WT_[i],.9+R()*.2),true);b.setAngvel({x:(R()-.5)*16,y:(R()-.5)*12,z:(R()-.5)*16},true)}});
  CRP.forEach((g,i)=>{if(!g.go&&t>=g.t){g.go=1;const tg=TGT[i],Tf=1.0+R()*.15;g.tl=t+Tf*.9;tele(g.P,g.p,balV([g.p[0],0,g.p[2]],[tg[0],tg[1]-.2,tg[2]],Tf),{x:(R()-.5)*4,y:(R()-.5)*3,z:(R()-.5)*4})}if(g.go&&!g.dm&&t>=g.tl){g.dm=1;g.P.forEach(b=>{b.setLinearDamping(2.2);b.setAngularDamping(2)})}});
  if(!S.tl&&t>=tCol+.12){S.tl=1;const y=planeY(t);tailB.setTranslation({x:TAILL.x,y:y+PH+2.3,z:TAILL.z},true);tailB.setGravityScale(1,true);tailB.wakeUp();tailB.setLinvel({x:4.5,y:3,z:-3},true);tailB.setAngvel({x:-2.6,y:.4,z:-1.2},true)}});
 const tGhit=(()=>{for(let f=Math.ceil(tGy*30);f<gP[0].rec.length;f++)if(gP[0].rec[f][0]>6.0)return f/30;return tGy+.55})();
 PUFFS=[[tGhit+.4,GRH[0]-2.8,GRH[2],1.6],[tKy1,POT[0],POT[2],2.0],[tCol+.2,-2.5,-1,4.0],[tCol+.2,-2.5,-14,5.0],[tCol+1.0,-1,-26,3.0],[tKo1,GPL[0]+.9,GPL[2]+2.7,1.6]];
window.DBG=()=>JSON.stringify({g:[1.5,1.8,2.1,2.5,3].map(t=>play(gP[0],t).slice(0,3).map(v=>+v.toFixed(2))),c:CRP.map(g=>play(g.P[0],tCol+1.5).slice(0,3).map(v=>+v.toFixed(1))),tail:play(tailB,TM.dur).slice(0,3)});
 // ---------- helpers
 const C=[K,GM,D,GR,LI,...QU.map(q=>q.c),...CRP.map(g=>g.c)];
 const LAMPS=[];street.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-6.5)<.01)LAMPS.push(o)});street.traverse(o=>{if(o.isMesh&&o.geometry.parameters&&Math.abs((o.geometry.parameters.width||0)-2)<.01&&Math.abs((o.geometry.parameters.height||0)-.2)<.01)LAMPS.push(o)});
 const lampsOff=()=>LAMPS.forEach(o=>o.visible=false),lampsOn=()=>LAMPS.forEach(o=>o.visible=true);
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();if(c.lL)c.lL.visible=c.lR.visible=true;c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;MT.g.visible=false};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const handW=(c,arm)=>{c.g.updateMatrixWorld(true);return arm.localToWorld(V(0,-1.75,0))};
 const headW=(c,y=.6,z=.9)=>{c.g.updateMatrixWorld(true);return c.head.localToWorld(V(0,y,z))};
 const arcPos=(a,b,u,hgt)=>V(lerp(a.x,b.x,u),lerp(a.y,b.y,u)+hgt*sin(PI*u),lerp(a.z,b.z,u));
 // pats: both hands slap the hips; k = 0..1 phase of a slap
 const patPose=(c,t,times)=>{let k=0;for(const x of times){const u=(t-x+.08)/.16;if(u>0&&u<1)k=Math.max(k,sin(PI*u))}aim(c.aL,.25+.35*k,-1,.35-.2*k);aim(c.aR,-.25-.35*k,-1,.35-.2*k);return k};
 const flail=(c,t)=>{aim(c.aL,-.6+.5*sin(t*31),.8,.3*cos(t*27));aim(c.aR,.6+.5*cos(t*29),.8,.3*sin(t*33));c.lL.rotation.x=.8*sin(t*25);c.lR.rotation.x=-.8*sin(t*25)};
 // ---------- the plane, every frame
 const planeAt=t=>{const y=planeY(t);PL.position.set(0,y,0);const a=droop(t);wR.rotation.z=-a;wL.rotation.z=a;
  gear.forEach((g,i)=>{const k=cl(drop(t)/2.08);g.scale.y=1-k*.9;g.rotation.z=k*(i?.9:-.9)});
  const dk=t<tD0?0:ss((t-tD0)/(tD1-tD0));door.position.z=(DZ0+DZ1)/2+2.0*(1-dk);
  stairs.visible=true;
  if(t<tCol+.12){tail.visible=true;PL.updateMatrixWorld(true);const p=PL.localToWorld(TAILL.clone());tail.position.copy(p);tail.quaternion.identity()}else{tail.visible=true;const r=play(tailB,t);tail.position.set(r[0],r[1]-2.3,r[2]);tail.quaternion.set(r[3],r[4],r[5],r[6]);tail.position.add(V(0,2.3,0).applyQuaternion(tail.quaternion).multiplyScalar(-1)).add(V(0,2.3,0))}};
 const toW=(x,y,z,t)=>V(x,y+planeY(t),z);// plane-local to world (the plane only moves in y)
 // wallets in the air
 const walletsAt=t=>{for(let i=0;i<NWI;i++){if(t<tW[i]){M4.makeTranslation(0,-60,0)}else{const r=play(wB[i],t);QQ.set(r[3],r[4],r[5],r[6]);M4.compose(V(r[0],r[1],r[2]),QQ,V(1,1,1))}wIM.setMatrixAt(i,M4)}wIM.instanceMatrix.needsUpdate=true};
 const glassAt=t=>{const u=t-tKo0;for(let i=0;i<NGL;i++){if(u<0||u>1.2){M4.makeTranslation(0,-60,0)}else{const[v,vy,vz,w]=GD[i];const p=toW(.1,(WB+WT)/2,WIN[0],t).add(V(v*u,vy*u-14*u*u,vz*u));if(p.y<.05)p.y=.05;EE.set(w*u,w*u*.6,0);QQ.setFromEuler(EE);M4.compose(p,QQ,V(1,1,1))}gl.setMatrixAt(i,M4)}gl.instanceMatrix.needsUpdate=true};
 // the crowd: standing (from b3 on, they look at the plane) until launched, then ragdolls
 const crowdAt=t=>{CRP.forEach((g,i)=>{if(t<g.t){if(t<L.b3.start-1){g.c.g.visible=false;return}g.c.place(g.p[0],0,g.p[2],g.r);g.c.idle(t+i);const ph=t>=tPat3&&t<tPat3+.4;if(ph)patPose(g.c,t,[tPat3+.08+i*.012,tPat3+.25+i*.012]);else if(t>=L.h3.start&&t<tPat3){const u=cl((t-tW[i%NW]+.25)/.3);aim(g.c.aR,-.3,-1+1.9*sin(PI*u),.6)}
    g.c.f({mood:t<L.h3.start?'smile':'grit',brow:.4,wide:.3,blink:((t+i*.37)%3.1)<.12?1:0})}else g.c.rag(g.P.map(b=>play(b,t)))})};
 const queueAt=t=>{QU.forEach((q,i)=>{if(t>L.a2.start){q.c.g.visible=false;return}if(t<q.t){q.c.place(q.p[0],0,q.p[2],q.r);q.c.idle(t+i);q.c.f({mood:'flat',brow:.3,look:[-.4,.2],blink:((t+i)%2.7)<.12?1:0})}else q.c.rag(q.P.map(b=>play(b,t)))})};
 const greg=t=>{if(t>L.a2.start){GR.g.visible=false;return}
  if(t<tGy){GR.place(PLAT[0]+.3,GEAR+FL,PLAT[2],-.9);GR.idle(t);const k=patPose(GR,t,tGpat);GR.f({mood:t<1?'smile':'grit',brow:t<1?.3:1,wide:t<1?0:1,look:[-.5,0],open:t>1?.5:0});GR.head.rotation.x=t>.9?.3:0}
  else GR.rag(gP.map(b=>play(b,t)))};
 // Kevin: where is he, frame by frame
 const PLK=[PLAT[0],GEAR+FL,PLAT[2]],KRY=-.4;
 const kevAt=t=>{K.reset();kChili.visible=t>=tKy1&&t<tKz0+.2;
  if(t<L.a2.start-.1){K.g.visible=false;return}
  if(t<tKy0){K.place(...PLK,KRY);K.idle(t);return}
  if(t<tKy1){const u=(t-tKy0)/(tKy1-tKy0);const p=arcPos(V(...PLK),V(POT[0],.4,POT[2]-.2),u,7);K.place(p.x,p.y,p.z,KRY+u*.4);K.g.rotation.x=-u*2*PI*1.25;flail(K,t);K.f({wide:1,brow:1,open:.8,mood:'grit'});return}
  if(t<tKz0){const u=cl((t-tKy1)/.35);K.place(KHOME[0],0,KHOME[2],PI-.35);K.body.position.y=-1.6*(1-ss(u));K.body.rotation.x=-.6*(1-ss(u));K.idle(t);return}
  if(t<tKz1){const u=(t-tKz0)/(tKz1-tKz0);const p=arcPos(V(KHOME[0],0,KHOME[2]),V(...PLK),u,6);K.place(p.x,p.y,p.z,PI-.35+u*2.4);K.g.rotation.x=u*2*PI;flail(K,t);K.f({wide:1,brow:1,open:.8,mood:'grit'});return}
  if(t<tIn0){const u=cl((t-tKz1)/.25);K.place(...PLK,KRY);K.body.position.y=.4*sin(PI*u);K.idle(t);return}
  if(t<tIn1){const u=ss((t-tIn0)/(tIn1-tIn0));K.place(lerp(PLK[0],-1.2,u),GEAR+FL,lerp(PLK[2],.4,u),lerp(KRY,-PI/2,u));K.run(t,2.6,.6);return}
  // inside, at the first window
  if(t<tKo0){K.place(-.85,planeY(t)+FL,WIN[0],PI/2);K.idle(t);return}
  {const u=cl((t-tKo0)/(tKo1-tKo0));const a=toW(-.85,FL,WIN[0],t),b=V(GPL[0]+.9,0,GPL[2]+1.1);if(u<1){const p=arcPos(a,b,u,1.5);K.place(p.x,p.y,p.z,PI/2);K.g.rotation.x=u*1.4;flail(K,t)}else{K.place(b.x,.6,b.z,PI+.35);K.g.rotation.x=PI/2-.1;aim(K.aL,-.5,.4,.6);aim(K.aR,.5,.4,.6);K.f({wide:1,brow:1,mood:'grit',look:[0,.5]})}}};
 const walletAt=t=>{// Kevin's wallet: in his pocket, falls out on the platform at the first yank, back in his hand when he lands
  if(t<tKy0+.03||t>=tIn0){kWal.visible=false;return}kWal.visible=true;if(t<tKz1){const u=cl((t-tKy0-.03)/.28);kWal.position.set(PLAT[0]+.9,lerp(GEAR+FL+2.2,GEAR+FL+.07,u*u),PLAT[2]+.6+.4*u);kWal.rotation.set(0,.4,u<1?u*5:0);return}
  kWal.visible=false};
 const passAt=t=>{// passport: in the chili after the first landing (Kevin holds it in a7-a9), dropped back in the pot as he is yanked, Grandma has it in b6/b7
  pass.visible=false;passChili.visible=false;if(t<tKy1+.2)return;
  if(t<tKz0){K.g.updateMatrixWorld(true);const h=handW(K,K.aR);pass.visible=t>=L.a7.start-.2;pass.position.copy(h);pass.rotation.set(-PI/2+.3,0,0);passChili.visible=pass.visible;passChili.position.copy(h);passChili.rotation.copy(pass.rotation);return}
  if(t<tPP+.3){const u=cl((t-tKz0)/.3);const h=V(KHOME[0],4.0,KHOME[2]).lerp(V(POT[0],1.45,POT[2]),u);pass.visible=true;pass.position.copy(h);pass.rotation.set(u*6,0,0);return}};
 const duckAt=t=>{D.reset();if(t<L.b1.start){D.place(...DUCKDOOR,PI/2+.1);D.idle(t);aim(D.aL,.2,-1,.3);aim(D.aR,-.1,-1,.1);D.f({mood:'flat',brow:.8,wide:.2,look:[.3,0],blink:(t%3.3)<.12?1:0});return}
  const c=toW(...COCK,t);D.place(c.x,c.y,c.z,0,.85);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2,look:[0,0],blink:(t%3.3)<.12?1:0})};
 const lindaAt=t=>{if(t<L.b3.start-1||t>L.b4.start){LI.g.visible=false;return}LI.place(...LP,-.3);LI.idle(t);LI.f({mood:'grit',brow:-.4,wide:.4})};
 const grandmaAt=t=>{if(t>=L.a8.start-.8&&t<L.b2.start){GM.place(...GHOME,PI+.55);GM.idle(t);GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0});return}
  if(t>=L.b5.start){GM.place(...GPL,.45);GM.idle(t);GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0});return}};
 // ---------- the world in every shot
 const world=(t,fz=0)=>{street.visible=true;lampsOn();st.light('day',0,fz);st.s.fog=new T.Fog(0xe4f2ff,120,300);snowAt(t,fz);
  ON.forEach(o=>o.visible=true);MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});
  planeAt(t);walletsAt(t);glassAt(t);puffAt(t);chiliAt(t);crowdAt(t);queueAt(t);greg(t);kevAt(t);walletAt(t);passAt(t);duckAt(t);lindaAt(t);grandmaAt(t);
  if(t>=L.b5.start){pass.visible=true;GM.g.updateMatrixWorld(true);const h=GM.g.localToWorld(V(-1.7,5.4,1.1));pass.position.copy(h);pass.rotation.set(-1.3,0,.2*sin(t*6));passChili.visible=true;passChili.position.copy(h);passChili.rotation.copy(pass.rotation);reach(GM,GM.aL,[h.x,h.y-.3,h.z],1)}};
 const cpos=c=>c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<6.5){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.4)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 const hideFront=()=>{for(const g of CRP)if(cpos(g.c).z>-6.5)g.c.g.visible=false};
 const hideNear=(cp,r,keep=[])=>{const A=V(...cp);for(const c of C)if(c.g.visible&&!keep.includes(c)&&cpos(c).distanceTo(A)<r)c.g.visible=false};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const pk=(t,w,d=.22)=>t>w&&t<w+d?.06:0;
 const KCU=(t,k=0)=>{const h=headW(K,.0,0);look([h.x+lerp(2.9,2.5,k),h.y+1.0,h.z+lerp(9.6,8.9,k)],[h.x+.1,h.y-.9,h.z],38,0,t,[K])};
 const DCU=(t,k=0)=>{K.g.visible=false;const h=headW(D,0,0);look([h.x+lerp(7.0,6.6,k),h.y+.6,h.z+lerp(-4.6,-4.2,k)],[h.x,h.y-.8,h.z],38,0,t,[D])};
 const HCU=(t,k=0)=>{const h=headW(K,0,0);look([h.x+lerp(-1.8,-1.4,k),h.y+1.0,h.z-lerp(9.4,8.8,k)],[h.x,h.y-.9,h.z],38,0,t,[K])};// Kevin at home, the camera on the plane side
 const GCU=(t,k=0)=>{const h=headW(GM,0,0);look([h.x+lerp(-2.0,-1.6,k),h.y+.9,h.z-lerp(9.2,8.6,k)],[h.x,h.y-.9,h.z],38,0,t,[GM])};
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl((t-1.1)/1.0));look([lerp(7.4,6.4,k),lerp(8.4,9.0,k),lerp(20,24,k)],[lerp(1.6,4.6,k),lerp(5.0,3.4,k),lerp(1.4,4.6,k)],lerp(42,46,k),t>tGhit&&t<tGhit+.35?.2:0,t,[GR]);
  ov.push(()=>{if(t<tGy)lab('GREG2',[PLAT[0]+.3,GEAR+FL+6.3,PLAT[2]],40,'#ffffff');tGpat.forEach(x=>{if(t>=x-.05&&t<x+.3)lab('*PAT*',[PLAT[0]+1.6,GEAR+FL+3,PLAT[2]+1],46,'#ffffff')});if(t>=.95&&t<tGy+.25)lab('WALLET?!',[PLAT[0],GEAR+FL+7.2,PLAT[2]],50,'#ff5a4d');if(t>=tGy&&t<tGy+.6)big('YOINK!','#ffd92e',back((t-tGy)/.1),640,-.1,150);if(t>=tGhit)lab('(WALLET WAS AT HOME)',[GRH[0]-2.6,1.2,GRH[2]],38,'#ffffff')})},
 h1(t){world(t);const gp=play(gP[0],t);look([gp[0]-5.6,gp[1]+5.0,gp[2]+13.5],[gp[0],gp[1]+.6,gp[2]],40,0,t,[]);ov.push(()=>{lab('GREG2\'S HOUSE',[GRH[0]-2.4,9.5,GRH[2]],40,'#ffffff')})},
 a2(t){world(t);kF(t,'a2',{wide:.4,brow:.6,mood:'smile',look:[.2,0]});bob(K,'a2',t,.04);aim(K.aL,.15,-1,.25);aim(K.aR,-.15,-1,.25);KCU(t,ss(cl((t-L.a2.start)/1.6)));
  ov.push(()=>{const h=headW(K,0,0);if(t>word('a2',3))lab('(SWIM RING) (IT\'S DECEMBER)',[h.x,h.y-3.4,h.z],38,'#ffffff')})},
 a3(t){world(t);dF(t,'a3',{look:[.4,0]});D.body.position.y=.05*m('a3',t);aim(D.aR,-.15,-.3,1);DCU(t,ss(cl((t-L.a3.start)/1.0)))},
 a4(t){world(t);kF(t,'a4',{wide:.7,brow:1,mood:'grit',look:[-.2,-.5]});bob(K,'a4',t,.03);const hv=.1*sin(t*18);aim(K.aL,.3,-1,.55+hv);aim(K.aR,-.3,-1,.55-hv);K.head.rotation.x=.25;KCU(t,1);
  ov.push(()=>{const h=headW(K,0,0);if(t>word('a4',3))lab('KEVIN\'S POCKETS: 9',[h.x,h.y-3.6,h.z],40,'#ffd92e')})},
 a5(t){world(t);dF(t,'a5',{look:[.4,0],brow:1});D.body.position.y=.05*m('a5',t);aim(D.aR,-.6,.3,.7);DCU(t,1);ov.push(()=>{const h=headW(D,0,0);if(t>word('a5',2))lab('(PAT = HUSS)',[h.x,h.y-3.2,h.z],38,'#ff5a4d')})},
 a6(t){world(t);kF(t,'a6',{wide:.5,brow:.8,mood:'grit',look:[-.3,-.4]});bob(K,'a6',t,.03);if(t<tKpat-.12){aim(K.aL,.3,-1,.5);const u=cl((t-L.a6.start)/1.2);aim(K.aR,-.5,-1+.4*u,.6)}else{patPose(K,t,[tKpat]);K.f({wide:1,brow:1,mood:'grit',look:[0,-.6]})}
  K.head.rotation.x=.2;KCU(t,1);ov.push(()=>{if(t>=tKpat-.05)lab('*pat*',[PLAT[0]+1.2,GEAR+FL+2.2,PLAT[2]+1.5],40,'#ffffff')})},
 h2(t){world(t);if(t<tKy0+.4){look([7.6,6.6,9.4],[1.8,4.6,1.6],42,.1,t,[K]);ov.push(()=>{big('YOINK!','#ffd92e',back((t-tKy0)/.1),640,-.1,150);if(t>tKy0+.12)lab('HIS WALLET',[PLAT[0]+.9,GEAR+FL+1.0,PLAT[2]+1.0],42,'#7ef0b0')});return}
  look([-6.4,4.6,45.0],[1.2,3.2,32.0],42,t>tKy1&&t<tKy1+.3?.25:0,t,[K]);ov.push(()=>{if(t>=tKy1)big('SPLAT!','#ff5a4d',back((t-tKy1)/.1),640,-.1,150);if(t<tKy1)lab('(HOME)',[KC[0],12,KC[2]],40,'#ffffff')})},
 a7(t){world(t);kF(t,'a7',{wide:.4,brow:.6,mood:'smile',look:[.2,.2]});bob(K,'a7',t,.03);const h=headW(K,-2.4,1.5);reach(K,K.aR,[h.x+.9,h.y,h.z],1);aim(K.aL,.2,-1,.2);HCU(t,ss(cl((t-L.a7.start)/1.2)));
  ov.push(()=>{if(t>word('a7',2))lab('PASSPORT (CHILI)',[h.x,h.y-1.2,h.z],40,'#ff5a4d')})},
 a8(t){world(t);gF(t,'a8',{brow:1,wide:.3,look:[-.3,0]});bob(GM,'a8',t);aim(GM.aL,.25,-.45,.85);aim(GM.aR,-.25,-.45,.85);GCU(t,ss(cl((t-L.a8.start)/1.4)));
  ov.push(()=>{const h=headW(GM,0,0);if(t>word('a8',2))lab('(THE QUESTION)',[h.x,h.y-3.3,h.z],38,'#ffffff')})},
 a9(t){world(t);if(t<L.a9.end){kF(t,'a9',{wide:1,brow:1,mood:'grit',look:[.4,0]});bob(K,'a9',t,.05);const h=headW(K,-2.4,1.5);reach(K,K.aR,[h.x+.9,h.y,h.z],1);aim(K.aL,-.8,.5,.3);HCU(t,1);return}
  if(t<tKz0){const k=patPose(K,t,tKpat2);K.f({wide:1,brow:1,mood:'grit',open:.3,look:[0,-.5]});const h=headW(K,0,0);look([h.x+3.4,h.y+.8,h.z-7.8],[h.x+1.2,h.y-1,h.z],42,0,t,[K,GM]);ov.push(()=>{if(k>.2)lab('*PAT PAT*',[h.x,h.y-2.2,h.z],46,'#ffffff');if(t>tKpat2[1])lab('WALLET?!',[h.x,h.y+1.4,h.z],50,'#ff5a4d')});return}
  if(t<tKz1-.28){look([9.5,6.0,37.0],[.5,4.0,28.0],44,.1,t,[K,GM]);ov.push(()=>{big('YOINK!','#ffd92e',back((t-tKz0)/.1),640,-.1,150);if(t>tPP)lab('(PASSPORT: BACK IN THE CHILI)',[POT[0],2.6,POT[2]],38,'#ff5a4d')});return}
  look([7.2,6.4,9.8],[1.4,4.2,1.0],42,t>tKz1&&t<tKz1+.3?.2:0,t,[K]);ov.push(()=>{if(t>=tKz1)big('THWUMP!','#ffd92e',back((t-tKz1)/.1),640,-.1,140)})},
 b1(t){world(t);kF(t,'b1',{wide:t<word('b1',6)?.3:1,brow:t<word('b1',6)?.3:1,mood:t<word('b1',6)?'flat':'smile',look:[.1,0]});bob(K,'b1',t,.05);const h=headW(K,-2.4,1.5);if(t<word('b1',6)){reach(K,K.aR,[h.x+.9,h.y,h.z],1);kWal.visible=true;kWal.position.copy(handW(K,K.aR));kWal.rotation.set(1.2,0,0)}else{aim(K.aL,-.6,.8,.3);aim(K.aR,.6,.8,.3)}KCU(t,1)},
 b2(t){world(t);if(t<tD0-.15){dF(t,'b2',{look:[0,0]});D.body.position.y+=.04*m('b2',t);const h=headW(D,0,0);look([h.x+1.0,h.y+.7,h.z+8.2],[h.x,h.y-.5,h.z],38,0,t,[D]);ov.push(()=>{if(t>L.b2.start+.2)lab('(COCKPIT)',[h.x,h.y-2.0,h.z+1.2],38,'#ffffff')});return}
  dF(t,'b2');hideNear([7.2,7.4,11.8],9.5);look([7.2,7.4,11.8],[.6,4.8,.0],42,pk(t,tD1),t,[]);ov.push(()=>{if(t>=tD1)big('DOORS CLOSED','#7ef0b0',back((t-tD1)/.1),640,-.1,120)})},
 b3(t){world(t);LI.f({open:m('b3',t),mood:'grit',brow:-.6,wide:.6,look:[-.4,0]});LI.talk(t,m('b3',t)*.4);aim(LI.aR,-.5,.8,-.2);const h=headW(LI,0,0);look([h.x-2.2,h.y+.8,h.z+8.6],[h.x-.3,h.y-.6,h.z],40,0,t,[LI]);
  ov.push(()=>{lab('LINDA',[h.x,h.y+1.6,h.z],38,'#ffffff')})},
 h3(t){world(t);const sh=(t>tCol&&t<tCol+.6)?.3:(t>tLa[0]+.6&&t<tLa[0]+1.0?.08:0);const k=ss(cl((t-L.h3.start)/2.2));st.look([lerp(13,15,k),lerp(13,17,k),lerp(27,31,k)],[-1.8,lerp(5.2,4.0,k),lerp(-4,-9,k)],50,sh,t);
  ov.push(()=>{if(t<tPat3)lab('*THROW*',[3,9,8],46,'#ffffff');if(t>=tPat3&&t<tPat3+.45)lab('*PAT PAT PAT PAT*',[3,8,10],46,'#ffffff');if(t>=tLa[0]&&t<tLa[0]+.7)big('YOINK x2,417!','#ffd92e',back((t-tLa[0])/.1),640,-.1,120);if(t>=tCol)big('KA-RUNCH!','#ff5a4d',back((t-tCol)/.1),640,-.1,150)})},
 b4(t){world(t);dF(t,'b4',{look:[0,.3],brow:-.4,wide:.6,blink:0});D.body.position.y+=.03*m('b4',t);const h=headW(D,0,0);look([h.x+.9,h.y+.8,h.z+7.6],[h.x,h.y-.2,h.z],38,0,t,[D]);
  ov.push(()=>{if(t>word('b4',3))lab('(THE PLANE: FLAT)',[h.x,h.y-2.4,h.z+1.4],40,'#ff5a4d')})},
 b5(t){world(t);stairs.visible=false;kF(t,'b5',{wide:1,brow:1,mood:'grit',look:[.3,0]});bob(K,'b5',t,.03);const h=headW(K,0,0);lampsOff();look([h.x+6.6,h.y+.7,h.z+3.0],[h.x,h.y-.3,h.z],38,0,t,[K]);
  ov.push(()=>{if(t>word('b5',3))lab('(SO CLOSE)',[h.x+.4,h.y-2.0,h.z],38,'#ffffff')})},
 b6(t){world(t);stairs.visible=false;gF(t,'b6',{brow:1,wide:.3,look:[.3,0]});bob(GM,'b6',t);K.f({wide:.8,brow:.9,mood:'flat',look:[.3,-.3]});patPose(K,t,[L.b6.end+.2,L.b6.end+.35]);lampsOff();
  const g=headW(GM,0,0),kh=headW(K,0,0);const mid=g.clone().lerp(kh,.45);hideFront();hideNear([6.6,6.4,6.2],10,[GM,K]);look([6.6,6.4,6.2],[mid.x,mid.y-.9,mid.z],46,0,t,[GM,K]);
  ov.push(()=>{if(t>word('b6',2))lab('(HIS PASSPORT)',[pass.position.x,pass.position.y+1.0,pass.position.z],38,'#ff5a4d')})},
 b7(t){world(t);lampsOff();stairs.visible=false;if(t<tKo0){kF(t,'b7',{wide:1,brow:1,mood:'grit',look:[.3,0]});patPose(K,t,[L.b6.end+.2,L.b6.end+.35,L.b7.start+.05]);const h=headW(K,0,0);look([h.x+6.6,h.y+.7,h.z+3.0],[h.x,h.y-.3,h.z],38,0,t,[K]);return}
  K.f({wide:1,brow:1,open:t<tKo1?.8:0,mood:'grit'});GM.f({mood:'smile',brow:.8,look:[.3,-.6]});const g=headW(GM,0,0);hideFront();hideNear([6.6,7.6,8.4],11,[GM,K]);look([6.6,7.6,8.4],[2.9,1.9,-1.4],44,t>tKo1&&t<tKo1+.3?.2:0,t,[GM,K]);
  ov.push(()=>{if(t<tKo0+.45)big('YOINK!','#ffd92e',back((t-tKo0)/.1),640,-.1,150);if(t>tKo1)lab('(FOUND IT)',[GPL[0]+.9,1.6,GPL[2]+2.7],40,'#ffffff')})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',B_='#7fd3ff';
 const fl=t=>{const s=Math.max(0,120-(t-L.a2.start)*6.2);return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')};
 const left=t=>{if(t<L.a2.start)return['GREG2\'S FLIGHT',t<tGy?'BOARDING':'MISSED',t<tGy?Y:R_];if(t<tD1)return['PLANE LEAVES IN',fl(t),Y];if(t<tCol)return['FLIGHT 1','CLOSED',G_];return['FLIGHT 1','CANCELLED',R_]};
 const right=t=>{if(t<tGpat[0])return['GREG2 PATTED','0',Y];if(t<tGy)return['GREG2 PATTED','WALLET?',R_];if(t<L.a2.start)return['GREG2 IS','HOME',R_];
  if(t<L.a3.start)return['KEVIN PACKED','SWIM RING',Y];if(t<L.a4.start)return['PASSPORT','???',Y];if(t<L.a6.start)return['KEVIN\'S POCKETS','9',Y];if(t<tKpat)return['KEVIN PATTED','0',Y];if(t<tKy0)return['KEVIN PATTED','1',R_];
  if(t<tKy1)return['KEVIN IS','FLYING',R_];if(t<L.a7.start)return['KEVIN IS','HOME',R_];if(t<L.a8.start)return['PASSPORT','IN CHILI',R_];if(t<tKpat2[0])return['HAS EVERYTHING?','...',Y];if(t<tKz0)return['WALLET','ON PLANE',R_];
  if(t<tKz1)return['KEVIN IS','FLYING',R_];if(t<L.b3.start)return['KEVIN IS','ON BOARD!',G_];if(t<L.h3.start)return['WALLETS ON PLANE','1',Y];
  if(t<tPat3)return['WALLETS ON PLANE',Math.round(cl((t-L.h3.start)/(tPat3-L.h3.start))*2417).toLocaleString('en-US'),Y];if(t<tCol)return['PASSENGERS',Math.round(1+cl((t-tLa[0])/(tLa[ND-1]+.6-tLa[0]))*2416).toLocaleString('en-US'),R_];
  if(t<L.b5.start)return['THE PLANE','FLAT',R_];if(t<L.b6.start)return['KEVIN IS','SO CLOSE',Y];if(t<tKo0)return['PASSPORT','GRANDMA',R_];return['KEVIN IS','YOINKED',R_]};
 const chg=[tGpat[0],tGy,L.a2.start,L.a3.start,L.a4.start,L.a6.start,tKpat,tKy0,tKy1,L.a7.start,L.a8.start,tKpat2[0],tKz0,tKz1,L.b3.start,L.h3.start,tPat3,tD1,tCol,L.b5.start,L.b6.start,tKo0];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
