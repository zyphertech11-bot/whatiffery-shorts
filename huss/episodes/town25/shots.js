import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town25: In this town, if you put an empty carton back in the fridge, you have to live in it. Greg2 drinks the last sip, puts the carton
// back in the TOWN FRIDGE, runs; the fridge spits it out, it grows to house size and slams down over him (frame 1, physics). HUSS = RESIDENT.
// Kevin ate Grandma's chili (ten out of ten) and needs milk. Every carton in the fridge has ONE drop. Linda (in her bin): nobody finishes the
// milk, everybody leaves one drop. Duck (CARTON POLICE): one drop is not empty, that's the law. Kevin drinks EVERYBODY'S drop (HUSS, he
// tosses the cartons over his shoulder, physics pile): two thousand drops is one sip. Grandma bought more milk; he chugs the whole thing and,
// by reflex, puts the empty back. "It's a REFLEX!" HUSS: the fridge spits it out, it grows bigger than any house, slams down over Kevin and
// topples onto Linda's bin and the row of carton houses like dominoes (physics). Linda: "You flattened my HOUSE!" Kevin, at the window of his
// lying carton: "Honestly? Best house I ever had." Grandma: "Housewarming chili!" "Is there any milk?" "Just ONE drop!" (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tGput=.9,tGshut=1.1,tGrun=1.0,tGspit=2.2,tGland=2.95;// Greg2
 const tStamp=L.h1.end+.02;
 const tKopen=word('a2',10)+.18;// Kevin yanks the door after "I need MILK"
 const tDrip=[.15,.95,1.75].map(d=>L.a3.start+d);
 const tDuckDrip=L.a5.start+1.0;
 const tC0=L.h2.start-.05,tC1=L.a7.start-.12;// chugging drops
 const NT=34;const tToss=Array.from({length:NT},(_,i)=>tC0+(tC1-tC0)*(i+.5)/NT);
 const tThrow=L.a8.end+.04,tCatch=L.a8.end+.36,tChug0=L.a8.end+.36,tChug1=L.a9.start-.02;
 const tPut0=L.a9.end+.02,tSlam=L.a9.end+.42;
 const H3=L.h3.hits,tSpit=L.h3.end,tKland=L.h3.end+.42;
 // ---------- layout
 const FW=6.4,FH=8,FD=3.2,FZ=-1.2;// the town fridge, front at z=FZ+FD/2=.4
 const KP=[1.0,0,3.0],KR=-.35,GP=[6.8,0,5.4],DP=[7.0,0,-1.0],BIN=[3.6,0,9.0],LPOS=[5.9,0,10.6];
 const GW=4.4,GH=10,GZ=13.5,GX=1.0,KW=5.6,KH=13.6,KC=[1.0,0,3.9],DOM=[[1.0,19.5],[1.0,25.5]];
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const KHm=K.head.children[0].material.clone();K.head.children[0].material=KHm;const SKIN=new T.Color(0xf2bd8d),HOT=new T.Color(0xff3a2a);
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),LI=mk(2),R1=mk(0),R2=mk(5),R3=mk(9),R4=mk(10);
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});K.tor.add(kMark);
 // the sweater of Grandma's face (town22), still worn
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),new T.MeshStandardMaterial({map:swTex,roughness:.9}));f.position.z=.57;kSW.add(f)}K.tor.add(kSW);kMark.position.set(0,-.62,.62);kMark.scale.setScalar(.7);
 for(const a of[K.aL,K.aR])a.add(at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0));
 // the duck: CARTON POLICE, with a magnifying glass
 {const s=sign('CARTON POLICE',1.6,.42,{bg:'#ffffff',fg:'#1c2a55',border:'#1c2a55',size:90});s.position.set(0,2.45,.68);D.body.add(s)}
 const mag=G(new T.Mesh(new T.TorusGeometry(.62,.09,10,28),W.mat(0x2a2f3c,{metalness:.4})),at(cyl(.58,.58,.04,0xbfe6ff,24,{transparent:true,opacity:.45,roughness:.1}),0,0,0,PI/2),at(box(.16,1.1,.16,0x6b4423,.05),0,-1.15,0));add(mag);
 // ---------- carton builder: box body + gable top + fin; faces get canvas textures
 const cTex=(name,{house=false,door=false,win=false,drop=false,stampTxt=''}={})=>canvasTex(256,512,x=>{x.fillStyle='#ffffff';x.fillRect(0,0,256,512);x.fillStyle='#2f6fd0';x.fillRect(0,0,256,92);x.fillStyle='#ffffff';x.font='900 64px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('MILK',128,48);
  x.fillStyle='#e8f1ff';for(const[a,b,r]of[[60,170,26],[190,240,34],[80,320,22],[200,400,28]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
  x.fillStyle='#15151c';x.font='900 40px Inter';if(name)x.fillText(name,128,house?132:150,236);
  if(drop){x.fillStyle='#2f6fd0';x.font='900 36px Inter';x.fillText('1 DROP',128,250);x.fillText('LEFT',128,290)}
  if(win){x.fillStyle='#15151c';x.fillRect(58,196,140,120);x.fillStyle='#ffe9a8';x.fillRect(68,206,120,100);x.fillStyle='#15151c';x.fillRect(124,206,8,100);x.fillRect(68,252,120,8)}
  if(door){x.fillStyle='#8a5a2e';x.fillRect(78,330,100,182);x.fillStyle='#ffd92e';x.beginPath();x.arc(160,425,8,0,7);x.fill()}
  if(stampTxt){x.save();x.translate(128,470);x.rotate(-.12);x.strokeStyle='#d11f33';x.lineWidth=7;x.strokeRect(-110,-28,220,56);x.fillStyle='#d11f33';x.font='900 34px Inter';x.fillText(stampTxt,0,2);x.restore()}});
 const gableG={};const gable=(w,g)=>{const k=w+'_'+g;if(!gableG[k]){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,g);s.lineTo(-w/2,0);const e=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});e.translate(0,0,-w/2);gableG[k]=e}return gableG[k]};
 const WHITE=W.mat(0xffffff,{roughness:.6}),BLUE=W.mat(0x2f6fd0,{roughness:.6});
 const carton=(w,hb,g,faces)=>{// faces: [px,nx,pz,nz] materials; origin = centre of the whole carton (hb+g)
  const Ht=hb+g,grp=G();const mats=[faces[0],faces[1],WHITE,WHITE,faces[2],faces[3]];const b=new T.Mesh(new T.BoxGeometry(w,hb,w),mats);b.castShadow=b.receiveShadow=true;b.position.y=-Ht/2+hb/2;grp.add(b);
  const gm=new T.Mesh(gable(w,g),WHITE);gm.castShadow=true;gm.position.y=-Ht/2+hb;grp.add(gm);const fin=box(.08*w/.8+.02,.14*w/.8+.04,w*1.0,BLUE,.01);fin.position.y=-Ht/2+hb+g+.04;grp.add(fin);grp.Ht=Ht;return grp};
 const TM_=n=>new T.MeshStandardMaterial({map:n,roughness:.65});
 const plainM=TM_(cTex('')),dropM=TM_(cTex('',{drop:true}));
 // small cartons in the fridge: everybody's name, one drop each
 const NAMES=['LINDA','STEVE','GREG2','DAVE','KAREN','THE DUCK','GRANDMA','TAXEVADER9','LEGDAY','MAYOR?','BREAD COP','SOCK THIEF','TOE GUY','DRYWALL','MOM SAID NO','DAD MILK','BABY FRIDGE','THE MOUNTAIN','BIGSTEVE42','KAREN 2','LINDA (2)','STEVE (OLD)','GREG1','NOBODY'];
 const small=(name)=>carton(.8,1.2,.42,[plainM,plainM,TM_(cTex(name,{drop:true})),plainM]);
 // ---------- set: snowy street
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 const MT=new W.Mountain();MT.name='';
 // the TOWN FRIDGE
 const FR=on(G());FR.position.set(0,0,FZ);const FWm=W.mat(0xf2f4f8,{roughness:.35});
 FR.add(at(box(FW,FH,.3,FWm,.06),0,FH/2,-FD/2+.15),at(box(.3,FH,FD,FWm,.06),-FW/2+.15,FH/2,0),at(box(.3,FH,FD,FWm,.06),FW/2-.15,FH/2,0),at(box(FW,.35,FD,FWm,.06),0,FH-.17,0),at(box(FW,.6,FD,FWm,.06),0,.3,0));
 {const bk=new T.Mesh(new T.PlaneGeometry(FW-.6,FH-1),new T.MeshBasicMaterial({color:0xe4f4ff}));bk.position.set(0,FH/2,-FD/2+.32);FR.add(bk)}
 const SHY=[.6,2.4,4.2,6.0];for(const y of SHY.slice(1))FR.add(at(box(FW-.6,.08,FD-.5,W.mat(0xcfe8f6,{transparent:true,opacity:.7,roughness:.1}),.01),0,y,0));
 const FC=[];SHY.forEach((y,r)=>{for(let i=0;i<6;i++){for(const zz of[.55,-.55]){const c=small(zz>0?NAMES[(r*6+i)%NAMES.length]:'');c.position.set(-2.45+i*.98,y+.04+c.Ht/2,zz);FR.add(c);if(zz>0)FC.push(c)}}});
 {const s=sign('TOWN FRIDGE',4.6,1.1,{bg:'#2f6fd0',fg:'#ffffff',border:'#15151c',size:150});s.position.set(0,FH+.75,FD/2-.4);FR.add(s)}
 const DG=G(),DG2=G();DG.position.set(-FW/2,0,FD/2);DG2.position.set(FW/2,0,FD/2);FR.add(DG,DG2);const HW=FW/2;
 DG.add(at(box(HW-.04,FH-.2,.35,FWm,.08),HW/2,FH/2+.05,.18),at(box(.22,2.6,.22,0x9aa4b4,.05,{metalness:.4}),HW-.35,FH/2,.45));
 DG2.add(at(box(HW-.04,FH-.2,.35,FWm,.08),-HW/2,FH/2+.05,.18),at(box(.22,2.6,.22,0x9aa4b4,.05,{metalness:.4}),-HW+.35,FH/2,.45));
 {const s=sign('PUT IT BACK EMPTY?\nYOU LIVE IN IT.',2.8,1.3,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80});s.position.set(HW/2,FH-2.1,.4);DG.add(s)}
 {const s=sign('(NOT MR. FRIDGE)\n(HE IS IN A HOLE)',2.6,.9,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:70});s.position.set(-HW/2,2.4,.4);s.rotation.z=.06;DG2.add(s)}
 {const s=sign('NO SNACKING\n(ONE DROP ONLY)',2.4,1.0,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70});s.position.set(-HW/2,FH-2.3,.4);DG2.add(s)}
 // inside of the doors (seen when open)
 {const s=sign('EMPTY? = HUSS!\n(MOVE IN)',2.6,1.2,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:80});s.position.set(-HW/2,FH-2.3,-.05);s.rotation.y=PI;DG2.add(s)}
 const doorA=t=>{// 0 closed .. 1 wide open
  const sp=(t0,t1)=>t>=t0&&t<t1?1:0;let a=0;
  if(t<tGput)a=1;else if(t<tGshut)a=1-ss((t-tGput)/(tGshut-tGput));else if(t<tGspit)a=0;else if(t<tGspit+.8)a=Math.max(0,sin(PI*cl((t-tGspit)/.8)))*1.05;
  else if(t<tKopen)a=0;else if(t<tSlam-.12)a=ss((t-tKopen)/.25);else if(t<tSlam)a=1-ss((t-tSlam+.12)/.12);
  else if(t<H3[0])a=0;else if(t<tSpit)a=.12*Math.max(...H3.map(h=>t>=h&&t<h+.15?1:0));else a=Math.min(.8,ss((t-tSpit)/.12)*.8);
  return a};
 // carton houses along the pavements (the whole town lives in cartons)
 const HN=[['STEVE',9.6,-6,0x2f6fd0],['KAREN',-9.6,-9,0x2f6fd0],['DAVE',9.6,-14,0x2f6fd0],['LEGDAY',-9.6,-17,0x2f6fd0],['TAXEVADER9',9.6,-22,0x2f6fd0],['MAYOR?',-9.6,-25,0x2f6fd0]];
 const houseM=(name,stampTxt)=>[TM_(cTex(name,{win:true,house:true,stampTxt})),TM_(cTex(name,{win:true,house:true})),TM_(cTex(name+'\'S HOUSE',{door:true,house:true,win:true})),plainM];
 HN.forEach(([n,x,z],i)=>{const c=on(carton(4.4,8,2.2,houseM(n,i%2?'EMPTY SINCE 20'+(14+i):'')));c.position.set(x,c.Ht/2,z);c.rotation.y=x>0?-PI/2:PI/2;
  c.add(at(cyl(.13,.13,2.4,0xe23a4e,8),.8,c.Ht/2-1.0,.6,0,0,.25))});// straw chimney
 {const s=on(sign('CARTON STREET',3.4,.8,{bg:'#ffffff',fg:'#2f6fd0',border:'#15151c',size:110,post:true}));s.position.set(-8.3,3.4,4.8);s.rotation.y=PI/2-.3}
 {const s=on(sign('EMPTY? = HUSS!\n(MOVE IN)',2.8,1.3,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:80,post:true}));s.position.set(9.4,3.6,4.6);s.rotation.y=-PI/2+.35}
 {const s=on(sign('MILK BOUGHT\nTHIS YEAR: 0',2.6,1.2,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(-8.4,3.6,-3.2);s.rotation.y=PI/2-.2}
 // Linda's bin (town16)
 const bin=on(G(at(cyl(1.15,1.0,2.3,0x6b7280,18),0,1.15,0)));bin.position.set(...BIN);
 {const s=sign('TRASH',1.4,.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:110});s.position.set(0,1.4,1.12);bin.add(s);const s_=sign('LINDA\'S HOUSE',1.7,.42,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:100});s_.position.set(0,.6,1.08);bin.add(s_)}
 const lid=on(at(cyl(1.2,1.2,.12,0x4b5260,18),0,0,0));
 // Greg2's and Kevin's house cartons, and the two in the road
 const gC=add(carton(GW,GH-2.2,2.2,houseM('GREG2','')));const gStamp=sign('RESIDENT',2.6,.8,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:120});gStamp.position.set(-GW/2-.06,.6,0);gStamp.rotation.y=-PI/2;gStamp.rotation.x=.1;gC.add(gStamp);
 const kC=add(carton(KW,KH-2.8,2.8,houseM('KEVIN','')));const kWin=V(KW/2,-1.4,0);// window on the +x face, local
 const domC=DOM.map(([x,z],i)=>{const c=add(carton(GW,GH-2.2,2.2,houseM(['BIGSTEVE42','SOCK THIEF'][i],'')));return c});
 // hand-held cartons
 const hC=add(small('LINDA'));const nC=add(carton(.95,1.45,.5,[plainM,plainM,TM_(cTex('FULL!',{})),plainM]));
 const glass=add(G(at(cyl(.36,.3,.9,0xd8ecff,16,{transparent:true,opacity:.45,roughness:.05}),0,0,0),at(cyl(.29,.29,.04,0xffffff,16),0,-.4,0)));
 const drop=add(ball(.13,0xffffff,{roughness:.2}));drop.scale.set(1,1.35,1);
 // Grandma's chili pot
 const chili=add(G(at(cyl(.75,.65,.8,0x8a8f9a,18,{metalness:.5,roughness:.3}),0,0,0),at(cyl(.7,.7,.06,0xc22a12,18),0,.38,0)));for(const s of[-1,1])chili.add(at(box(.36,.1,.14,0x2a2f3c,.03),s*.86,.25,0));
 // steam puffs (Kevin's ears, the chili)
 const NST=10,steam=new T.InstancedMesh(new T.SphereGeometry(.18,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}),NST*3);steam.frustumCulled=false;add(steam);const M4=new T.Matrix4(),Q0=new T.Quaternion();
 const steamAt=(t,pts,k)=>{let n=0;for(const p of pts)for(let i=0;i<NST;i++){const u=((t*.9+i/NST)%1);const s=k*(.4+u*1.1)*(u<.85?1:(1-u)/.15);M4.compose(V(p.x+.25*sin(i*2.3+t*3)*u+(p.dx||0)*u,p.y+u*1.8,p.z+.2*cos(i*1.7)*u),Q0,V(s,s,s));steam.setMatrixAt(n++,M4)}
  for(;n<NST*3;n++){M4.makeTranslation(0,-50,0);steam.setMatrixAt(n,M4)}steam.instanceMatrix.needsUpdate=true};
 // spill: little cartons pouring out of the fridge when it spits Kevin's carton
 const NSP=70,spill=new T.InstancedMesh(new T.BoxGeometry(.7,1.1,.7),[plainM,plainM,WHITE,WHITE,dropM,plainM],NSP);spill.castShadow=true;spill.frustumCulled=false;add(spill);const SR_=rng(41),SPD=Array.from({length:NSP},()=>[(SR_()-.5)*16,4+SR_()*10,4+SR_()*12,SR_()*9,SR_()*.25]);const QQ=new T.Quaternion(),EE=new T.Euler();
 const spillAt=t=>{for(let i=0;i<NSP;i++){const[vx,vy,vz,w,d]=SPD[i];const u=t-tSpit-d;let p=V(0,-50,0),r=0;if(u>0){const y0=3.5+(i%4)*1.5;const tg=(vy+Math.sqrt(vy*vy+2*28*(y0-.35)))/28;const tt=Math.min(u,tg);p=V(-2.4+(i%6)*.95+vx*tt,Math.max(.35,y0+vy*tt-14*tt*tt),FZ+FD/2+vz*tt);r=w*tt;if(u>tg)p.y=.35}
  EE.set(r,r*.7,u>0&&p.y<=.36?PI/2:r*.3);QQ.setFromEuler(EE);M4.compose(p,QQ,V(1,1,1));spill.setMatrixAt(i,M4)}spill.instanceMatrix.needsUpdate=true};
 // snow puffs where big things land
 const NPF=120,pf=new T.InstancedMesh(new T.SphereGeometry(.35,8,6),W.mat(0xffffff,{roughness:1}),NPF);pf.frustumCulled=false;add(pf);const PR=rng(9),PD=Array.from({length:NPF},()=>[PR()*2*PI,3+PR()*7,2+PR()*5,.5+PR()]);
 let PUFFS=[];const puffAt=t=>{for(let i=0;i<NPF;i++){const ev=PUFFS[i%Math.max(1,PUFFS.length)];let p=V(0,-50,0),s=0;if(ev){const[t0,x,z,r]=ev;const u=t-t0;if(u>0&&u<1.4){const[a,v,vy,sc]=PD[i];p=V(x+cos(a)*(r+v*u*.7),.3+vy*u-9*u*u,z+sin(a)*(r+v*u*.7));if(p.y<.15)p.y=.15;s=sc*(1-u/1.4)}}M4.compose(p,Q0,V(s,s,s));pf.setMatrixAt(i,M4)}pf.instanceMatrix.needsUpdate=true};
 // falling snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,z0=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z+z0);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.75),R=rng(20);
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,8,60).setTranslation(-11.4,8,0));S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,8,60).setTranslation(11.4,8,0));
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(FW/2,FH/2,FD/2).setTranslation(0,FH/2,FZ));// the fridge
 const BIG=0x0001FFFF;
 const gB=S.add(['box',GW,GH,GW],[GX,-60,40],{dens:.12,fr:.5,re:.05,groups:BIG});gB.setGravityScale(0,true);
 const kB=S.add(['box',KW,KH,KW],[30,-60,40],{dens:.6,fr:.7,re:.05,groups:BIG});kB.setGravityScale(0,true);
 const dB=DOM.map(([x,z])=>S.add(['box',GW,GH,GW],[x,GH/2+.01,z],{dens:.12,fr:.5,re:.05,groups:BIG}));
 const park=x=>{const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const RG=[[R1,[4.8,0,11.4],-.6],[R2,[5.2,0,15.6],-.9],[R3,[4.4,0,19.2],-.5],[R4,[-2.2,0,25.0],.4]].map(([c,p,r],i)=>({c,p,r,P:park(60+i*12),t:99}));
 // small cartons Kevin tosses over his shoulder
 const tB=tToss.map((_,i)=>{const b=S.add(['box',.8,1.62,.8],[-40-i*3,-80,0],{dens:.4,fr:.6,re:.2,groups:0x0010FFFE});b.setGravityScale(0,true);return b});
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const tele=(Pp,f,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1]+.35,z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const handOff=V(1.25,3.6,.6);// Kevin's right hand, roughly, in his frame
 const kHandW=()=>V(KP[0],0,KP[2]).add(handOff.clone().applyAxisAngle(V(0,1,0),KR));
 const tilt=b=>{const q=b.rotation();const up=V(0,1,0).applyQuaternion(new T.Quaternion(q.x,q.y,q.z,q.w));return Math.acos(cl(up.y,-1,1))};
 let tTop=99;const tDom=[99,99];
 S.run(TM.dur+.3,t=>{
  if(!S.gl&&t>=tGland){S.gl=1;gB.setTranslation({x:GX,y:GH/2+.6,z:GZ},true);gB.setRotation({x:0,y:0,z:0,w:1},true);gB.setGravityScale(1,true);gB.setLinvel({x:0,y:-9,z:0},true);gB.setAngvel({x:.3,y:0,z:-.2},true);
   for(const g of RG.slice(0,2)){g.t=t;const d=V(g.p[0]-GX,0,g.p[2]-GZ).normalize();tele(g.P,g.p,{x:d.x*11,y:9,z:d.z*11},{x:(R()-.5)*6,y:(R()-.5)*4,z:(R()-.5)*6})}}
  tToss.forEach((tt,i)=>{const b=tB[i];if(!b.tl&&t>=tt){b.tl=1;b.setTranslation({x:KP[0]+.6,y:5.4,z:KP[2]-.2},true);b.setGravityScale(1,true);b.wakeUp();
   b.setLinvel({x:4+R()*3.5,y:7+R()*3,z:-1-R()*2.5},true);b.setAngvel({x:(R()-.5)*14,y:(R()-.5)*10,z:(R()-.5)*14},true)}});
  if(!S.kl&&t>=tKland){S.kl=1;const th=.22,w=2.4,ry=KH/2,rz=-KW/2,py=.02,pz=KC[2]+KW/2;const cy=ry*cos(th)-rz*sin(th),cz=ry*sin(th)+rz*cos(th);kB.setTranslation({x:KC[0],y:py+cy,z:pz+cz},true);kB.setRotation({x:sin(th/2),y:0,z:0,w:cos(th/2)},true);kB.setGravityScale(1,true);kB.wakeUp();kB.setLinvel({x:0,y:-w*cz,z:w*cy},true);kB.setAngvel({x:w,y:0,z:0},true)}
  if(S.kl&&tTop>98&&tilt(kB)>.25)tTop=t;
  dB.forEach((b,i)=>{if(tDom[i]>98&&tilt(b)>.12){tDom[i]=t;const g=RG[2+i];g.t=t;const d=V(g.p[0]-DOM[i][0],0,1).normalize();tele(g.P,g.p,{x:d.x*9,y:10,z:8+d.z*4},{x:(R()-.5)*6,y:(R()-.5)*4,z:(R()-.5)*6})}})});
 window.DBG=()=>{const o={};for(const[n,b]of[['k',kB],['g',gB],['d0',dB[0]],['d1',dB[1]]])o[n]=[26,26.5,27,27.5,28,30,34].map(t=>play(b,t).map(v=>+v.toFixed(2)));return JSON.stringify(o)};
 const tG2hit=(()=>{for(let f=Math.ceil(tKland*30);f<gB.rec.length;f++){const r=gB.rec[f],q=new T.Quaternion(r[3],r[4],r[5],r[6]);if(Math.acos(cl(V(0,1,0).applyQuaternion(q).y,-1,1))>.12)return f/30}return 99})();
 const tFlat=(()=>{for(let f=Math.ceil(tKland*30);f<kB.rec.length;f++){const r=kB.rec[f],q=new T.Quaternion(r[3],r[4],r[5],r[6]);if(Math.acos(cl(V(0,1,0).applyQuaternion(q).y,-1,1))>1.15)return f/30}return tKland+.9})();
 PUFFS=[[tGland,GX,GZ,2.4],[tKland,KC[0],KC[2],3.0],[tFlat,BIN[0],BIN[2],2.0],[tG2hit+.7,GX,GZ+6,3]];
 // ---------- helpers
 const C=[K,GM,D,GR,LI,R1,R2,R3,R4];
 const LAMPS=[];street.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-6.5)<.01)LAMPS.push(o)});street.traverse(o=>{if(o.isMesh&&o.geometry.parameters&&Math.abs((o.geometry.parameters.width||0)-2)<.01&&Math.abs((o.geometry.parameters.height||0)-.2)<.01)LAMPS.push(o)});
 const lampsOff=()=>LAMPS.forEach(o=>o.visible=false),lampsOn=()=>LAMPS.forEach(o=>o.visible=true);
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();if(c.lL)c.lL.visible=c.lR.visible=true;c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;MT.g.visible=false};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const handW=(c,arm)=>{c.g.updateMatrixWorld(true);return arm.localToWorld(V(0,-1.75,0))};
 const headW=(c,y=.6,z=.9)=>{c.g.updateMatrixWorld(true);return c.head.localToWorld(V(0,y,z))};
 // spice: 10 from a2, 9.9 after the drops, 0 after the chug, 10 again at the chili
 const spice=t=>t<L.a2.start?0:t<L.a7.start?10:t<tChug0?9.9:t<tChug1?lerp(9.9,0,ss((t-tChug0)/(tChug1-tChug0))):t<word('b5',1)?0:10;
 const kevHot=t=>{const k=cl(spice(t)/10);KHm.color.copy(SKIN).lerp(HOT,.55*k);return k};
 // the fridge door and its cartons
 const fridgeAt=t=>{const da=doorA(t);DG.rotation.y=-da*1.75;DG2.rotation.y=da*1.75;const sh=H3.some(h=>t>=h&&t<h+.12)?.12:0;FR.position.set(sh*sin(t*90),0,FZ);
  FC.forEach((c,i)=>{c.visible=true;c.position.y=SHY[Math.floor(i/6)]+.04+c.Ht/2+(sh?.15*sin(i+t*60):0)})};
 // Greg2's carton: flies out of the fridge, grows, lands over him; then physics
 const arcPos=(a,b,u,hgt)=>V(lerp(a.x,b.x,u),lerp(a.y,b.y,u)+hgt*sin(PI*u),lerp(a.z,b.z,u));
 const gCartonAt=t=>{if(t<tGspit){gC.visible=false;return}gC.visible=true;gStamp.visible=t>=tStamp;
  if(t<tGland){const u=(t-tGspit)/(tGland-tGspit),p=arcPos(V(0,4.5,FZ+FD/2+.5),V(GX,GH/2+.6,GZ),ss(u)*.6+u*.4,6);gC.position.copy(p);gC.scale.setScalar(lerp(.12,1,ss(u)));gC.rotation.set(-u*2*PI*.75*(1-u),0,0);return}
  gC.scale.setScalar(1);put(gC,play(gB,t))};
 const kCartonAt=t=>{if(t<tSpit){kC.visible=false;return}kC.visible=true;
  if(t<tKland){const u=(t-tSpit)/(tKland-tSpit),p=arcPos(V(0,4.5,FZ+FD/2+.5),V(KC[0],KH/2+.05,KC[2]),u,5);kC.position.copy(p);kC.scale.setScalar(lerp(.1,1,u*u*(2-u)));kC.rotation.set(-(1-u)*1.5,0,0);return}
  kC.scale.setScalar(1);put(kC,play(kB,t))};
 const domAt=t=>{domC.forEach((c,i)=>put(c,play(dB[i],t)))};
 const tossAt=t=>{tB.forEach((b,i)=>{const c=TC[i];if(t<tToss[i]){c.visible=false;return}put(c,play(b,t))})};
 const TC=tToss.map((_,i)=>add(small(NAMES[(i*5)%NAMES.length])));
 // townies: standing until the blast, then ragdolls
 const townAt=t=>{RG.forEach(g=>{if(t<g.t){g.c.place(g.p[0],0,g.p[2],g.r);g.c.idle(t+g.p[2]);g.c.f({mood:'flat',blink:((t+g.p[0])%3.1)<.12?1:0})}else g.c.rag(g.P.map(b=>play(b,t)))})};
 // Kevin
 const kevAt=t=>{if(t<L.a2.start-.05||t>=tKland){K.g.visible=false;return}K.place(KP[0],0,KP[2],KR);K.idle(t);const k=kevHot(t);K.body.rotation.z=.02*sin(t*31)*k;
  const hp=headW(K,.2,0);steamAt(t,k>0?[{x:hp.x-.75,y:hp.y,z:hp.z,dx:-.4},{x:hp.x+.75,y:hp.y,z:hp.z,dx:.4}]:[],k)};
 // Linda pops out of her bin (a4) and stands next to it after it's flattened (b3)
 const lindaAt=t=>{const flat=t>=tFlat;bin.scale.set(1,flat?.14:1,1);bin.children.forEach(c=>c.visible=!flat);bin.children[0].visible=true;
  if(!flat){const up=t>=L.a4.start-.3&&t<L.a5.start+.5?ss(cl((t-L.a4.start+.3)/.25))*(1-ss(cl((t-L.a5.start-.2)/.3))):0;LI.place(BIN[0],lerp(-3.6,-.9,up),BIN[2],1.17);LI.idle(t);LI.g.visible=up>0;
   lid.position.set(BIN[0]+up*1.3,2.38+up*.6,BIN[2]-up*.2);lid.rotation.set(0,0,up*.9)}
  else{lid.position.set(LPOS[0]+.9,.1,LPOS[2]+.6);lid.rotation.set(1.3,0,.2);if(t>=L.b3.start-.3&&t<L.b4.start){LI.place(LPOS[0],0,LPOS[2],1.0);LI.idle(t)}}};
 const duckAt=(t,o={})=>{D.place(DP[0],0,DP[2],-.95);D.idle(t);aim(D.aR,.3,-1,.15);D.f({mood:'flat',brow:.8,wide:.2,look:[.2,0],...(o.f||{})})};
 const gHands=()=>{GM.g.updateMatrixWorld(true);return GM.g.localToWorld(V(0,2.75,1.55))};
 // the window of Kevin's lying carton, in world space, and the way it faces
 const kWinW=t=>{kC.updateMatrixWorld(true);const p=kC.localToWorld(kWin.clone());const n=V(1,0,0).applyQuaternion(kC.quaternion);n.y=0;n.normalize();return{p,n}};
 // ---------- the world in every shot
 const world=(t,fz=0)=>{street.visible=true;lampsOn();st.light('day',0,fz);st.s.fog=new T.Fog(0xe4f2ff,120,300);snowAt(t,fz);
  ON.forEach(o=>o.visible=true);steamAt(t,[],0);
  MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});
  fridgeAt(t);gCartonAt(t);kCartonAt(t);domAt(t);tossAt(t);spillAt(t);puffAt(t);townAt(t);lindaAt(t);duckAt(t);kevAt(t);
  // Greg2: drinks, puts the empty back, runs; then lives in his carton (head out of the window)
  if(t<tGland){if(t<tGrun){GR.place(KP[0],0,KP[2],KR);GR.idle(t);const tip=cl(t/.7);hC.visible=t<tGput;const mo=headW(GR,.1,1.0);if(t<tGput){hC.position.copy(mo);hC.rotation.set(-1.9*ss(tip),0,0);reach(GR,GR.aR,[mo.x,mo.y,mo.z],1)}
    else{const p=V(.6,3.0,FZ+.6);reach(GR,GR.aR,[p.x,p.y,p.z],1)}GR.f({mood:'flat',brow:.2,look:[0,.4],blink:t<.7?1:0})}
   else{const u=t-tGrun;GR.place(KP[0],0,KP[2]+5.8*u,0);GR.run(t,2.6,.9);GR.f({mood:'smile',brow:.4,look:[0,0]})}}
  else if(t<L.a2.start+.5){gC.updateMatrixWorld(true);const w=gC.localToWorld(V(-GW/2,-1.1,0));GR.place(w.x+.4,w.y-4.4,w.z,-PI/2);GR.idle(t);GR.f({mood:'flat',brow:-.6,wide:.5,look:[0,0],blink:((t)%2.9)<.12?1:0});GR.lL.visible=GR.lR.visible=false}
  // Grandma
  const gIn=t>=L.a8.start-.6&&t<L.b3.start;if(gIn){GM.place(GP[0],0,GP[2],-.55);GM.idle(t);GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0})}};
 // camera occlusion: hide characters between the camera and the target
 const cpos=c=>c!==D&&c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.2){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.4)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y=k*m(id,t)};
 const pk=(t,w)=>t>w&&t<w+.22?.05:0;
 const KCU=(t,k=0,dz=0)=>look([lerp(-3.0,-2.5,k),5.0,lerp(10.0,9.5,k)+dz],[KP[0]-.2,4.2,KP[2]],38,0,t,[K]);
 const DCU=(t,k=0)=>look([lerp(4.8,4.5,k),5.2,lerp(6.4,6.0,k)],[DP[0],4.2,DP[2]],38,0,t,[D]);
 const GCU=(t,k=0,y=4.3)=>look([lerp(2.0,2.5,k),5.0,lerp(9.2,8.8,k)],[GP[0],y,GP[2]],38,0,t,[GM]);
 const dripAt=(t,t0,p)=>{const u=t-t0;if(u<0||u>.5){return}drop.visible=true;drop.position.set(p.x,p.y-.5-14*u*u,p.z)};
 // ---------- shots
 const shot={
 a1(t){world(t);let cp,tp;{const k=ss(cl((t-.6)/1.8));cp=[lerp(-3.6,-7.8,k),lerp(5.6,7.6,k),lerp(11.5,22.5,k)];tp=[lerp(1.0,.6,k),lerp(4.1,3.6,k),lerp(2.6,8.0,k)]}
  look(cp,tp,lerp(40,44,ss(cl((t-.6)/1.8))),t>tGland&&t<tGland+.4?.18:0,t,[GR]);
  ov.push(()=>{if(t<tGput)lab('GREG2',[KP[0],6.4,KP[2]],40,'#ffffff');if(t<tGput&&t>.3)lab('*LAST SIP*',[KP[0]-.6,5.6,KP[2]+.6],44,'#ffd92e');if(t>=tGput&&t<tGput+.6)lab('*PUTS IT BACK*',[0,3.4,FZ],46,'#ff5a4d');if(t>=tGland&&t<tGland+.7)big('KA-THUNK!','#ffd92e',back((t-tGland)/.12),620,-.1,140)})},
 h1(t){world(t);look([-8.6,6.0,18.0],[0,4.6,GZ-.4],40,0,t,[GR]);GR.f({mood:'flat',brow:-.8,wide:.7,look:[-.4,0],blink:0});
  ov.push(()=>{if(t>=tStamp)big('RESIDENT','#ff5a4d',back((t-tStamp)/.1),640,-.12,130);lab('(GREG2\'S HOUSE NOW)',[2.0,1.4,GZ-1],38,'#ffffff')})},
 a2(t){world(t);const w=tKopen-.05;GR.g.visible=false;if(t<w){kF(t,'a2',{wide:.6,brow:1,mood:'grit',look:[.3,0]});bob(K,'a2',t,.03);aim(K.aL,.3,-.85,.35);aim(K.aR,-.2,.6,.8);KCU(t,ss(cl((t-L.a2.start)/1.5)));
   ov.push(()=>{if(t>word('a2',5))lab('(TEN OUT OF TEN)',[KP[0],2.0,KP[2]],42,'#ff5a4d')})}
  else{const k=ss(cl((t-w)/.8));K.f({open:0,wide:1,brow:1,mood:'grit'});reach(K,K.aR,[2.85,4.0,FZ+FD/2+.5],1);look([lerp(6.6,6.2,k),5.6,lerp(10.6,9.8,k)],[.4,4.0,-.4],40,0,t,[K])}},
 a3(t){world(t);const i=tDrip.filter(x=>t>=x-.12).length;const sh=Math.max(...tDrip.map(x=>t>=x-.3&&t<x+.1?1:0));kF(t,'a3',{wide:.4+.2*i,brow:.6+.15*i,mood:'grit',look:[.5,.2]});bob(K,'a3',t,.03);
  const hp=headW(K,.0,1.6).add(V(.7,-.4,0));hC.visible=true;hC.position.copy(hp).add(V(.12*sin(t*50)*sh,0,0));hC.rotation.set(PI*.85,0,.2*sin(t*40)*sh);reach(K,K.aR,[hp.x,hp.y-.3,hp.z],1);
  tDrip.forEach(x=>dripAt(t,x,hC.position));KCU(t,1,-1.2);
  ov.push(()=>{tDrip.forEach((x,j)=>{if(t>=x&&t<x+.6)lab('PLIP.',[hp.x,hp.y-1.2,hp.z],48,'#ffffff')});lab('(1 DROP)',[hp.x,hp.y+1.0,hp.z],38,'#7fd3ff')})},
 a4(t){world(t);const cut=word('a4',5)-.04;if(t<cut){LI.f({open:m('a4',t),mood:'grit',brow:-.6,wide:.2,look:[-.4,0]});LI.talk(t,m('a4',t)*.4);const k=ss(cl((t-L.a4.start)/1.6));look([lerp(10.4,10.0,k),4.6,lerp(12.4,12.0,k)],[BIN[0]+.2,3.4,BIN[2]],38,0,t,[LI]);
   ov.push(()=>lab('LINDA (LIVES IN A BIN)',[BIN[0],5.9,BIN[2]],36,'#ffffff'))}
  else{LI.f({open:m('a4',t),mood:'grit'});const k=ss(cl((t-cut)/1.4));look([lerp(.8,.4,k),lerp(4.4,4.6,k),lerp(5.4,6.8,k)],[0,3.7,FZ],lerp(36,44,k),0,t,[]);K.g.visible=false;
   ov.push(()=>{lab('EVERYBODY\'S MILK',[0,8.2,FZ+1],44,'#ffd92e');if(t>cut+.6)lab('(1 DROP EACH)',[0,.9,FZ+1.6],40,'#7fd3ff')})}},
 a5(t){world(t);dF(t,'a5',{look:[-.4,.2]});D.body.position.y=.05*m('a5',t);D.talk?.(t,0);
  const hp=headW(D,.3,.2).add(V(-1.4,.1,1.1));hC.visible=true;hC.position.copy(hp);hC.rotation.set(PI*.9,0,0);reach(D,D.aL,[hp.x,hp.y-.3,hp.z],1);
  const mp=V(hp.x,hp.y-1.9,hp.z);mag.visible=true;mag.position.copy(mp);mag.rotation.set(0,-.95,0);dripAt(t,tDuckDrip,V(hp.x,hp.y-.1,hp.z));if(t>=tDuckDrip+.12){drop.visible=true;drop.position.set(mp.x,mp.y+.12,mp.z);drop.scale.set(1.6,.9,1.6)}else drop.scale.set(1,1.35,1);
  DCU(t,ss(cl((t-L.a5.start)/1.6)));ov.push(()=>{if(t>=tDuckDrip+.1)lab('(1 DROP = NOT EMPTY)',[mp.x,mp.y-1.0,mp.z],38,'#7fd3ff')})},
 a6(t){world(t);kF(t,'a6',{wide:1,brow:1,mood:'grit',look:[.3,0]});bob(K,'a6',t,.05);aim(K.aL,-.6,.75,.3);aim(K.aR,.6,.75,.3);KCU(t,1)},
 h2(t){world(t);const n=tToss.filter(x=>t>=x).length;K.f({open:.8,wide:1,brow:1,mood:'grit'});const ph=(t*12)%1;const hp=headW(K,-.3,1.0);hC.visible=true;hC.position.copy(hp);hC.rotation.set(-2.2,0,0);reach(K,K.aR,[hp.x,hp.y,hp.z],1);aim(K.aL,.1,-.2+.9*ph,.9);K.head.rotation.x=-.35;
  look([-3.8,5.8,11.2],[2.6,3.4,2.0],44,.04,t,[K]);ov.push(()=>lab('*GLUG x'+Math.round(n/NT*2417).toLocaleString('en-US')+'*',[KP[0]+.2,7.1,KP[2]],46,'#ffffff'))},
 a7(t){world(t);kF(t,'a7',{wide:.2,brow:-.5,mood:'flat',look:[.6,.3]});bob(K,'a7',t,.02);const hp=headW(K,-.8,1.9).add(V(.8,0,0));glass.visible=true;glass.position.copy(hp);reach(K,K.aR,[hp.x,hp.y-.4,hp.z],1);KCU(t,1,-1.3);
  ov.push(()=>{if(t>word('a7',3))lab('(2,417 DROPS)',[hp.x,hp.y+1.0,hp.z],40,'#7fd3ff')})},
 a8(t){world(t);gF(t,'a8',{brow:1,wide:.3,look:[-.2,0]});bob(GM,'a8',t);aim(GM.aL,.25,-.45,.85);aim(GM.aR,-.25,-.45,.85);
  if(t<tThrow){const gh=gHands().add(V(0,-.2,.2));nC.visible=true;nC.position.copy(gh);nC.rotation.set(0,-1.1,0);GCU(t,ss(cl((t-L.a8.start)/1.5)),4.8);ov.push(()=>{if(t>word('a8',3))lab('MILK! (FULL!)',[gh.x,gh.y+1.4,gh.z],46,'#7ef0b0')});return}
  // the throw and the chug, two-shot
  K.f({wide:1,brow:1,mood:t<tChug0?'grit':'flat',open:t>=tChug0?.4:0,blink:t>=tChug0?1:0});const hp=headW(K,-.3,1.0);
  if(t<tCatch){const u=(t-tThrow)/(tCatch-tThrow);nC.visible=true;nC.position.copy(arcPos(gHands().add(V(0,-.2,.2)),hp,u,2.2));nC.rotation.set(u*6,0,0)}else{nC.visible=true;nC.position.copy(hp);nC.rotation.set(-2.3,0,0);reach(K,K.aR,[hp.x,hp.y,hp.z],1);reach(K,K.aL,[hp.x,hp.y,hp.z],1);K.head.rotation.x=-.4}
  if(t>=tCatch){aim(GM.aL,.1,-1,.1);aim(GM.aR,-.1,-1,.1)}K.g.rotation.y=.64;look([9.6,6.0,17.0],[4.0,3.9,4.2],40,0,t,[K,GM]);ov.push(()=>{if(t>=tChug0)lab('*GLUG GLUG GLUG*',[KP[0],7.0,KP[2]],46,'#ffffff')})},
 a9(t){world(t);kF(t,'a9',{wide:0,brow:.6,mood:'smile',look:[0,.2],blink:t<word('a9',1)?1:0});bob(K,'a9',t,.03);const hp=headW(K,-1.3,1.4).add(V(.7,0,0));nC.visible=true;nC.position.copy(hp);nC.rotation.set(PI*.95,0,0);reach(K,K.aR,[hp.x,hp.y-.3,hp.z],1);KCU(t,1,-.8);
  ov.push(()=>{if(t>word('a9',1))lab('(EMPTY)',[hp.x,hp.y-1.1,hp.z],40,'#ff5a4d')})},
 b0(t){world(t);// after a9: the reflex. Kevin puts the empty back and slams the door
  K.f({wide:0,brow:.4,mood:'smile',look:[-.5,0]});const u=ss(cl((t-tPut0)/.3));const a=V(KP[0]+.6,3.6,KP[2]+.6),b=V(.6,4.3,FZ+.7);const p=a.clone().lerp(b,u);nC.visible=t<tSlam;nC.position.copy(p);nC.rotation.set(0,0,0);reach(K,K.aR,[p.x,p.y,p.z],1);K.head.rotation.y=.5;
  look([5.4,5.4,9.4],[.8,4.0,.4],40,pk(t,tSlam),t,[K]);ov.push(()=>{lab('*PUTS IT BACK*',[.6,6.6,FZ+.6],46,'#ff5a4d');if(t>=tSlam)big('SLAM!','#ffffff',back((t-tSlam)/.1),620,-.1,140)})},
 b1(t){world(t);GM.g.visible=false;dF(t,'b1',{look:[-.5,0],brow:1});D.body.position.y=.05*m('b1',t);aim(D.aL,-.2,.2,1);DCU(t,ss(cl((t-L.b1.start)/1.2)))},
 b2(t){world(t);kF(t,'b2',{wide:1,brow:1,mood:'grit',look:[.4,0]});bob(K,'b2',t,.05);aim(K.aL,-.5,.6,.6);aim(K.aR,.5,.6,.6);K.head.rotation.y=0;KCU(t,1,0)},
 h3(t){world(t);K.f({wide:1,brow:1,open:.6,look:[-.5,.4]});K.head.rotation.y=.6;
  const sh=H3.some(h=>t>=h&&t<h+.15)?.08:t>tKland&&t<tKland+.5?.25:0;
  if(t<tSpit){K.f({wide:1,brow:1,open:.3,mood:'grit',look:[-.6,0]});K.head.rotation.y=-.3;KCU(t,1,0);look([-3.0,5.0,9.5],[KP[0]-.2,4.2,KP[2]],38,sh,t,[K]);return}
  const k=ss(cl((t-tSpit)/1.8));st.look([lerp(-7.5,-7.0,k),lerp(15,21,k),lerp(-12,-17,k)],[1.0,lerp(4,1.5,k),lerp(6,17,k)],48,sh,t);
  ov.push(()=>{if(t>=tKland&&t<tKland+.8)big('KA-THOOOM!','#ffd92e',back((t-tKland)/.12),620,-.1,150);if(t>=tKland+.6)lab('KEVIN\'S HOUSE',[KC[0],2,KC[2]+5],40,'#ffffff')})},
 b3(t){world(t);LI.f({open:m('b3',t),mood:'grit',brow:-1,wide:.6,look:[-.3,0]});LI.talk(t,m('b3',t)*.3);
  look([10.9,5.2,17.6],[LPOS[0]-.4,3.4,LPOS[2]],38,0,t,[LI]);ov.push(()=>{if(t>word('b3',2))lab('(LINDA\'S HOUSE, FLAT)',[BIN[0],.6,BIN[2]],38,'#ffffff')})},
 b4(t){world(t);const{p,n}=kWinW(t);const kp=p.clone().addScaledVector(n,-.3);K.place(kp.x,kp.y-4.5,kp.z,Math.atan2(n.x,n.z));K.idle(t);kF(t,'b4',{wide:.1,brow:.5,mood:'smile',look:[.1,0]});bob(K,'b4',t,.03);K.lL.visible=K.lR.visible=false;
  lampsOff();const cam=p.clone().addScaledVector(n,6.4).add(V(0,.9,0)).add(V(-n.z,0,n.x).multiplyScalar(1.8));look([cam.x,cam.y,cam.z],[p.x,p.y-.3,p.z],38,0,t,[K]);
  ov.push(()=>{if(t>word('b4',2))lab('(LIVES IN A CARTON)',[p.x,p.y-2.6,p.z],38,'#ffffff')})},
 b5(t){world(t);shot._win(t,'b5')},
 b6(t){world(t);shot._win(t,'b6')},
 b7(t){world(t);shot._win(t,'b7')},
 _win(t,id){lampsOff();const{p,n}=kWinW(t);const kp=p.clone().addScaledVector(n,-.3);K.place(kp.x,kp.y-4.5,kp.z,Math.atan2(n.x,n.z));K.idle(t);K.lL.visible=K.lR.visible=false;
  const side=V(-n.z,0,n.x);const gp=p.clone().addScaledVector(n,2.6).addScaledVector(side,2.4);const cam=p.clone().addScaledVector(n,5.0).addScaledVector(side,9.5);cam.y=Math.max(5.6,p.y);const fk=V(p.x-gp.x,0,p.z-gp.z).normalize(),fc=V(cam.x-gp.x,0,cam.z-gp.z).normalize(),fd=fk.multiplyScalar(.4).add(fc);GM.place(gp.x,0,gp.z,Math.atan2(fd.x,fd.z));GM.idle(t);
  const hot=kevHot(t);const kh=headW(K,.2,0);steamAt(t,hot>0?[{x:kh.x+side.x*.75,y:kh.y,z:kh.z+side.z*.75,dx:.4}]:[],hot);
  if(id=='b5'||id=='b6'){aim(GM.aL,.25,-.45,.85);aim(GM.aR,-.25,-.45,.85);const ch=gHands().add(V(0,-.3,.3));chili.visible=true;chili.position.copy(ch);}
  if(id=='b7'){GM.g.updateMatrixWorld(true);const hp=GM.g.localToWorld(V(-2.1,4.9,.7));hC.visible=true;hC.position.copy(hp);hC.rotation.set(PI*.85,0,.25*sin(t*40)*(t<L.b7.end+.3?1:0));reach(GM,GM.aL,[hp.x,hp.y-.4,hp.z],1);aim(GM.aR,-.1,-1,.1);dripAt(t,L.b7.end+.5,hp)}
  if(id=='b5')gF(t,'b5',{brow:1,wide:.3,look:[.3,0]}),bob(GM,'b5',t),K.f({wide:.6,brow:.8,mood:'flat',look:[-.4,0]});
  if(id=='b6')kF(t,'b6',{wide:.6,brow:.8,mood:'flat',look:[-.4,0]}),bob(K,'b6',t,.03),GM.f({mood:'smile',brow:.6});
  if(id=='b7')gF(t,'b7',{brow:1,wide:.2,look:[.3,0]}),bob(GM,'b7',t),K.f({wide:.9,brow:1,mood:'flat',look:[-.4,0]});
  const gh=headW(GM,.4,0);const mid=kh.clone().add(gh).multiplyScalar(.5);mid.y-=.5;look([cam.x,cam.y,cam.z],[mid.x,mid.y,mid.z],40,0,t,[K,GM]);
  ov.push(()=>{if(id!='b7'){const ch=chili.position;lab('CHILI (11/10)',[ch.x,ch.y-1.0,ch.z],40,'#ff5a4d')}if(id=='b7'&&t>L.b7.end+.5)lab('PLIP.',[gp.x,1.8,gp.z],48,'#ffffff')})}};
 // the chili steams too
 const chiliSteam=t=>{};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',B_='#7fd3ff';
 const left=t=>{if(t<L.a2.start)return['MILK LEFT',t<tGput?'1 SIP':'0',t<tGput?Y:R_];const s=spice(t);return['KEVIN\'S SPICE',(s%1?s.toFixed(1):String(Math.round(s)))+'/10',s>5?R_:s>0?Y:G_]};
 const right=t=>{if(t<tGland)return t<tGput?['GREG2 IS','DRINKING',Y]:['GREG2 IS','RUNNING',R_];if(t<L.a2.start)return['GREG2 LIVES','IN IT',R_];
  if(t<L.a3.start)return['KEVIN NEEDS','MILK',R_];if(t<L.a4.start)return['MILK FOUND',['NONE','1 DROP','2 DROPS','3 DROPS'][tDrip.filter(x=>t>=x).length],B_];
  if(t<word('a4',5))return['MILK FOUND','3 DROPS',B_];if(t<L.a5.start)return['DROPS IN TOWN','2,417',B_];if(t<L.h2.start)return['EMPTY?','NO (LAW)',Y];
  if(t<L.a7.start)return['DROPS DRUNK',Math.round(tToss.filter(x=>t>=x).length/NT*2417).toLocaleString('en-US'),B_];if(t<L.a8.start)return['KEVIN DRANK','1 SIP',R_];
  if(t<tChug1)return['NEW MILK','FULL!',G_];if(t<tPut0)return['NEW MILK','EMPTY',R_];if(t<L.b2.start)return['EMPTY CARTON','PUT BACK',R_];if(t<L.h3.start)return['KEVIN SAYS','REFLEX',Y];
  if(t<tKland)return['KEVIN LIVES','IN IT',R_];if(t<L.b3.start){const n=1+[tG2hit,...tDom].filter(x=>t>=x).length;return['HOUSES DOWN',String(n),R_]}if(t<L.b4.start)return['LINDA\'S BIN','FLAT',R_];
  if(t<L.b6.start)return['KEVIN\'S HOUSE','BEST EVER',G_];return['MILK LEFT','1 DROP',B_]};
 const chg=[tGput,tGland,L.a2.start,L.a3.start,...tDrip,word('a4',5),L.a5.start,L.h2.start,L.a7.start,L.a8.start,tChug1,tPut0,L.b2.start,L.h3.start,tKland,tG2hit,...tDom,L.b3.start,L.b4.start,L.b6.start,word('b5',1)];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;if(id=='a9'&&t>=tPut0)id='b0';if(id=='b1'&&t<L.b1.start)id='b0';clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
