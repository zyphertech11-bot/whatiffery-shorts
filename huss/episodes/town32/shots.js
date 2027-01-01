import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town32: In this town, if you write the wrong year, you go BACK to it (a purple 2026 portal opens in the sky and sucks you up; one second
// later it spits you out, a whole year older, with a beard). New Year's Day. Greg2 writes 1 JAN 2026 on the YEAR POLICE register: up he
// goes (physics A), HUSS, back with a beard. Kevin is buying his first house from the Toaster: "Sign here. Write the DATE." He is NOT
// doing 2026 again (he lived in a carton). "Two... zero... two..." Grandma hugs him, the pen skids, the duck: "Looks like a six to me."
// "That's a SEVEN! With a wobble!" Up he goes. Back: "Same year. Same fucking CARTON." Twist: Grandma: "Ooh, lucky you! I LOVED 2026!"
// She takes the pen and turns the 7 on the town's WELCOME TO 2027 sign into a 6. Duck: "That counts for the whole town." HUSS: a giant
// portal sucks up the whole town, the house, the table, the Toaster, the snowman (physics B), and rains it all back down a year later,
// beards everywhere. Kevin rides the house down: "Finders keepers. It's MY house now." The Toaster (beard three times his size): "You never
// wrote the DATE!" Grandma (white beard): "Ooh, I'll write the date, sweetie! 2026!" The portal opens over her. (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- layout
 const HS=[0,0,-12];// the house for sale
 const TB=[0,0,.6];// the contract table (top at y 2.35)
 const KP=[-.8,0,-.9];// Kevin behind the table, facing +z
 const TOP=[1.45,2.42,.5],TOr=-.5;// the Toaster standing on the table
 const DA=[3.5,0,-.3],DAr=-1.05;// the duck, YEAR POLICE
 const GP=[-3.5,0,-1.2],GPr=.55;// Grandma
 const GHG=[-2.22,0,-1.05],GHr=1.25;// Grandma hugging Kevin
 const WS=[6.9,0,-6.6],WSr=-.35;// WELCOME TO 2027 sign
 const GSP=[10.2,0,-4.32],GSr=-1.99;// Grandma at the sign
 const EP=[-4.6,0,6.4],EPr=.55;// Greg2's register (whiteboard)
 const GRP=[-6.4,0,5.6];// Greg2
 const GRL=[-4.0,.6,8.0];// where Greg2 lands
 const TT=[3.9,0,-5.0],TTr=-.35;// the Toaster after the rain
 const GE=[-3.6,0,-4.2],GEr=.45;// Grandma after the rain
 const SNP=[-7.0,0,-3.2];// snowman
 const CRP=[[-8.6,-5.5],[-9.0,-1.0],[-8.4,2.8],[8.7,1.2],[9.0,4.8],[8.6,-9.5],[-8.2,-9.0],[-9.2,9.5],[8.8,9.0],[-2.6,-6.0]];
 const PG=[-5.6,12.5,4.4],PK=[-.8,14.5,-1.6],PT=[0,24,-7],PM=[GE[0],13.5,GE[2]];
 // ---------- timeline
 const tG1=L.h1.start+.6;// Greg2 vanishes into the portal
 const tGR=word('a2',3)-.38;// the portal spits him out ("he's back")
 const tKU=L.h2.start,tK1=L.h2.end+.02;// Kevin sucked up
 const tKR=L.h2.end+.38;// Kevin spat out
 const tSk=word('b2',2);// the pen skids ("Year")
 const t6=word('c3',2);// Grandma's 6 on the sign
 const h3=L.h3.start,tT1=h3+1.15,tRain=h3+1.55,tH2=h3+1.75,tHL=h3+2.55;
 const PO=[{p:PG,R:3.2,o:-1,c:tG1+.1},{p:PG,R:3.2,o:tGR-.45,c:tGR+.25},{p:PK,R:3.4,o:L.b4.start+.35,c:tK1+.05},{p:PK,R:3.4,o:tKR-.4,c:tKR+.3},
  {p:PT,R:11,o:L.c4.start+.45,c:tT1+.1},{p:PT,R:11,o:tRain-.35,c:tHL+.15},{p:PM,R:3.2,o:word('c7',6)-.1,c:1e9}];
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),TO=new W.Toaster();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8);const CI=[0,1,2,3,4,5,6,7,9,10],CR=CI.map(i=>mk(i));
 // beards: hang from under the mouth; length grows with every year lived again
 const BC={k:0x8a4a22,g:0x2a1712,w:0xf4f4f6,d:0xf6f2ea,t:0x9a9aa6};
 const beard=(c,len,col,my=.1,z=.66,wd=1.24)=>{const b=G();const m_=W.mat(col,{roughness:1});
  b.add(at(box(wd,.5,.34,m_,.12),0,my-.3,z),at(box(wd*.92,len*.55,.32,m_,.12),0,my-.5-len*.27,z+.02),at(box(wd*.62,len*.45,.3,m_,.12),0,my-.5-len*.55-len*.2,z+.03),at(box(wd*.3,.3,.28,m_,.1),0,my-.5-len-.1,z+.03));
  for(const s of[-1,1])b.add(at(box(.2,.7,.8,m_,.08),s*.68,my+.32,.2));for(let i=0;i<7;i++){const y=my-.4-len*(i/6)*.92,w_=wd*(.5-.32*i/6);for(const sd of[-1,1])b.add(at(ball(.17,m_,null,8),sd*w_,y,z+.08))}b.add(at(box(.72,.13,.14,m_,.05),0,my+.2,z+.02));b.visible=false;c.head.add(b);return b};
 const bG1=beard(GR,1.6,BC.g,.225),bG2=beard(GR,3.2,BC.g,.225);
 const bK1=beard(K,1.5,BC.k,.105),bK2=beard(K,3.0,BC.k,.105);
 const bGM=beard(GM,1.8,BC.w,.225);
 const bCR=CR.map((c,i)=>beard(c,1.4+.5*(i%3),[0x4a2c18,0x8a5a2e,0x2a1712,0xc7452b,0x14100e][i%5],.225));
 const bD=beard(D,1.6,BC.d,.38,.78,1.5);
 // the Toaster's beard is three times his size
 const bT=G();{const m_=W.mat(BC.t,{roughness:1});bT.add(at(box(2.4,1.5,.34,m_,.12),0,1.02,.95),at(box(2.6,.4,4.8,m_,.15),0,.2,3.2),at(box(1.6,.5,1.6,m_,.2),.9,.55,5.2,0,.4,0),at(box(1.3,.9,.3,m_,.1),0,1.62,.94));bT.visible=false;TO.body.add(bT)}
 // Kevin's carton hat (he lived in a milk carton, town25)
 const carton=G(at(box(1.4,1.5,1.4,0xffffff,.05),0,0,0),at(box(1.0,.12,1.44,0x3a7bd5,.03),0,.9,0,0,0,.6),at(box(1.0,.12,1.44,0x3a7bd5,.03),0,.9,0,0,0,-.6),at(sign('MILK\n(HOME)',1.2,.8,{bg:'#ffffff',fg:'#3a7bd5',border:'#3a7bd5',size:120}),0,-.1,.72));carton.position.set(0,2.55,0);carton.rotation.z=.12;carton.visible=false;K.head.add(carton);
 // pens and the duck's magnifying glass
 const pen=()=>{const p=G(at(cyl(.07,.07,.95,0x3a7bd5,8),0,0,0),at(cyl(.005,.07,.22,0x15151c,8),0,-.58,0));p.rotation.x=PI/2+.4;return p};
 const kPen=pen(),gPen=pen();kPen.position.set(0,-1.95,.35);gPen.position.set(0,-1.95,.35);K.aR.add(kPen);GM.aR.add(gPen);
 const mag=G(at(cyl(.08,.08,1.0,0x5a3a22,8),0,-.5,0));{const r=new T.Mesh(new T.TorusGeometry(.62,.09,10,28),W.mat(0x2a2f3c,{metalness:.4}));r.position.set(0,-1.62,0);r.rotation.y=PI/2;const l=new T.Mesh(new T.CircleGeometry(.6,28),new T.MeshStandardMaterial({color:0xcfefff,transparent:true,opacity:.28,roughness:.05,side:2}));l.position.copy(r.position);l.rotation.y=PI/2;mag.add(r,l)}
 mag.position.set(0,-1.2,.1);D.aR.add(mag);
 // the duck: YEAR POLICE
 {const s=sign('YEAR POLICE',1.5,.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:110});s.position.set(0,2.5,.67);D.body.add(s)}
 // party hats left over from last night
 const HC=[0xff6fa8,0xffd92e,0x3a7bd5,0x1fb36b,0xff8a1f,0x8e44ad];
 CR.forEach((c,i)=>{if(i%2)return;const h=G(at(cyl(.03,.48,1.1,HC[i%6],16),0,0,0),at(ball(.16,0xffffff),0,.6,0));h.position.set(.15,1.95,0);h.rotation.z=-.18;c.head.add(h)});
 // ---------- set: snowy street, New Year's Day morning
 const street=W.bigTown();
 const sn=W.studTex('#eef2fa','#cdd6e6','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9});
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){q.children[0].add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 // the house for sale
 const HO=new W.House(0xbfe8d0,0xe0407a);HO.body.add(at(box(9.4,.5,7.2,SNOW,.2),0,9.2,0,0,0,0));
 const hSign=on(sign('FOR SALE\n(1 HOUSE, USED)\n(DATE IT RIGHT)',3.0,1.9,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70,post:true}));hSign.position.set(5.8,2.6,-8.0);hSign.rotation.y=-.2;
 {const s=on(sign('NEW YEAR\'S DAY\n(PLEASE WRITE 2027)',14,2.5,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:96}));s.position.set(0,12.6,-22)}
 for(const s of[-1,1])on(at(cyl(.14,.14,13.8,0x2a2f3c,8),s*7.1,6.9,-22.1));
 {const s=on(sign('WROTE THE WRONG YEAR?\n= HUSS! (BACK YOU GO)',3.3,1.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:70,post:true}));s.position.set(-8.0,4.1,-6.0);s.rotation.y=.5}
 {const s=on(sign('PORTAL\nNO PARKING',2.0,1.1,{bg:'#8e44ad',fg:'#ffffff',border:'#15151c',size:90,post:true}));s.position.set(-8.4,3.6,1.5);s.rotation.y=.9}
 {const s=on(sign('BEARD TRIMS\n(BACK FROM 2026? 50% OFF)',3.4,1.3,{bg:'#ffffff',fg:'#2f6fd0',border:'#2f6fd0',size:64,post:true}));s.position.set(8.2,3.9,3.4);s.rotation.y=-.8}
 // WELCOME TO 2027 sign (Grandma turns the 7 into a 6)
 const wTex=six=>canvasTex(900,420,x=>{x.fillStyle='#15151c';x.fillRect(0,0,900,420);x.fillStyle='#ffffff';x.fillRect(14,14,872,392);x.fillStyle='#1c2a55';x.textAlign='center';x.font='900 70px Inter';x.fillText('WELCOME TO',450,96);x.font='900 230px Inter';x.fillStyle='#d11f33';x.fillText(six?'202':'2027',six?390:450,318);
  if(six){x.fillStyle='rgba(209,31,51,.35)';x.fillText('7',690,318);x.strokeStyle='#ff4fa8';x.lineWidth=36;x.lineCap='round';x.beginPath();x.moveTo(770,150);x.quadraticCurveTo(640,200,640,270);x.arc(700,270,62,PI,PI*3);x.stroke();x.fillStyle='#ff4fa8';x.font='900 44px Inter';x.fillText('♥',820,120)}
  x.fillStyle='#15151c';x.font='900 40px Inter';x.fillText('(POP. 2,419) (ALL DATES FINAL)',450,380)});
 const WT=[wTex(0),wTex(1)];const wsM=new T.MeshStandardMaterial({map:WT[0],roughness:.7});
 const wSign=on(G(at(box(6.5,3.1,.2,0xffffff,.04),0,0,0)));{const f=new T.Mesh(new T.PlaneGeometry(6.3,2.94),wsM);f.position.z=.11;wSign.add(f);for(const s of[-1,1])wSign.add(at(box(.24,4.6,.2,0x9a6a3c,.03),s*2.6,-3.2,-.12))}wSign.position.set(WS[0],4.8,WS[2]);wSign.rotation.y=WSr;
 // Greg2's register (whiteboard on an easel)
 const rTex=canvasTex(700,500,x=>{x.fillStyle='#ffffff';x.fillRect(0,0,700,500);x.fillStyle='#1c2a55';x.textAlign='center';x.font='900 52px Inter';x.fillText('NEW YEAR REGISTER',350,70);x.font='900 34px Inter';x.fillText('(WRITE TODAY\'S DATE)',350,116);x.textAlign='left';x.font='italic 800 46px Inter';x.fillStyle='#3a7bd5';
  x.fillText('Linda ... 1 Jan 2027',60,200);x.fillText('Steve ... 1 Jan 2027',60,270);x.fillText('Greg2 ... 1 Jan',60,350);x.fillStyle='#d11f33';x.font='italic 900 74px Inter';x.fillText('2026',400,360);x.strokeStyle='#d11f33';x.lineWidth=8;x.beginPath();x.ellipse(482,336,118,58,-.1,0,7);x.stroke();
  x.fillStyle='#15151c';x.font='900 30px Inter';x.textAlign='center';x.fillText('(NO CROSSING OUT)',350,460)});
 const easel=on(G(at(box(3.4,2.5,.14,0xdfe3ea,.03),0,3.5,0)));{const f=new T.Mesh(new T.PlaneGeometry(3.24,2.34),new T.MeshStandardMaterial({map:rTex,roughness:.5}));f.position.set(0,3.5,.08);easel.add(f);easel.add(at(box(.14,4.6,.14,0x7a4a26,.03),-1.3,2.1,.2,-.12,0,.1),at(box(.14,4.6,.14,0x7a4a26,.03),1.3,2.1,.2,-.12,0,-.1),at(box(.14,4.6,.14,0x7a4a26,.03),0,2.1,-.7,.3,0,0))}easel.position.set(EP[0],0,EP[2]);easel.rotation.y=EPr;
 // the contract table
 const tbl=add(G(at(box(3.9,.24,1.9,0x9a6a3c,.05),0,2.23,0)));for(const[x,z]of[[-1.7,-.75],[1.7,-.75],[-1.7,.75],[1.7,.75]])tbl.add(at(cyl(.1,.1,2.15,0x5a3a22,8),x,1.07,z));
 {const s=sign('HOUSE OFFICE (OUTDOOR)',2.8,.5,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,1.8,.97);tbl.add(s)}
 // the contract: redrawn as Kevin writes
 const cc=document.createElement('canvas');cc.width=800;cc.height=560;const cx=cc.getContext('2d');const cT=new T.CanvasTexture(cc);cT.colorSpace=T.SRGBColorSpace;cT.anisotropy=8;
 let cS=null;const setC=s=>{if(s===cS)return;cS=s;const x=cx;x.fillStyle='#fffdf4';x.fillRect(0,0,800,560);x.strokeStyle='#c9b98a';x.lineWidth=8;x.strokeRect(10,10,780,540);x.fillStyle='#15151c';x.textAlign='center';x.font='900 64px Inter';x.fillText('HOUSE CONTRACT',400,86);x.font='800 30px Inter';x.fillText('1 HOUSE (USED, MINT) FOR: KEVIN',400,134);
  x.textAlign='left';x.font='900 44px Inter';x.fillText('SIGNED:',50,236);x.fillText('DATE:',50,400);x.font='italic 800 64px Inter';x.fillStyle='#3a7bd5';x.fillText('Kevin',250,240);x.strokeStyle='#15151c';x.lineWidth=4;x.beginPath();x.moveTo(240,258);x.lineTo(740,258);x.moveTo(200,420);x.lineTo(740,420);x.stroke();
  const d={blank:'',d1:'2',d2:'20',d3:'202',sq:'202',gm:'2026'}[s];const col=s=='gm'?'#ff4fa8':'#3a7bd5';x.fillStyle=col;x.font='900 120px Inter';x.fillText(d,230,405);
  if(s=='sq'){const w=x.measureText('202').width+236;x.strokeStyle=col;x.lineWidth=22;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w,320);x.lineTo(w+78,320);x.bezierCurveTo(w+40,360,w-10,400,w+20,408);x.bezierCurveTo(w+80,420,w+90,350,w+30,352);x.bezierCurveTo(w,355,w+4,390,w+24,395);x.stroke()}
  if(s=='gm'){x.font='900 60px Inter';x.fillText('♥',620,400)}
  x.fillStyle='#d11f33';x.font='900 24px Inter';x.textAlign='center';x.fillText('WRONG YEAR = YOU GO BACK TO IT (NO REFUNDS)',400,520);cT.needsUpdate=true};
 setC('blank');
 const ctM=add(new T.Mesh(new T.PlaneGeometry(2.2,1.54),new T.MeshStandardMaterial({map:cT,roughness:.8,side:2})));
 // snowman
 const snow3=[[1.3,1.3],[.95,3.35],[.68,4.85]].map(([r,y])=>add(at(ball(r,0xffffff,{roughness:.9}),SNP[0],y,SNP[2])));
 snow3[2].add(at(cyl(.02,.16,.8,0xff7a1a,8),0,0,.95,PI/2,0,0),at(cyl(.5,.5,.6,0x15151c,16),0,.75,0),at(cyl(.75,.75,.08,0x15151c,16),0,.45,0),at(ball(.08,0x15151c),-.25,.2,.6),at(ball(.08,0x15151c),.25,.2,.6));
 // the portal (billboard): spiral, ring, 2026
 const spT=canvasTex(512,512,x=>{const g=x.createRadialGradient(256,256,10,256,256,256);g.addColorStop(0,'#ffffff');g.addColorStop(.18,'#ff6fe0');g.addColorStop(.5,'#6a1fd0');g.addColorStop(.92,'#1a0838');g.addColorStop(1,'rgba(26,8,56,0)');x.fillStyle=g;x.beginPath();x.arc(256,256,256,0,7);x.fill();
  x.strokeStyle='rgba(255,220,255,.75)';x.lineWidth=10;for(let k=0;k<5;k++){x.beginPath();for(let i=0;i<=80;i++){const u=i/80,a=k*PI*2/5+u*PI*3.2,r=20+u*226;x.lineTo(256+cos(a)*r,256+sin(a)*r)}x.stroke()}});
 const yT=canvasTex(512,220,x=>{x.textAlign='center';x.textBaseline='middle';x.font='900 190px Inter';x.lineWidth=22;x.strokeStyle='#2a0a5a';x.strokeText('2026',256,118);x.fillStyle='#ffffff';x.fillText('2026',256,118)});
 const mkPortal=()=>{const g=G();const d=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({map:spT,transparent:true,depthWrite:false,fog:false}));const r=new T.Mesh(new T.TorusGeometry(1,.07,10,64),new T.MeshBasicMaterial({color:0xff7ae6,fog:false}));const y=new T.Mesh(new T.PlaneGeometry(.7,.3),new T.MeshBasicMaterial({map:yT,transparent:true,depthWrite:false,fog:false}));y.position.z=.02;r.position.z=.01;g.add(d,r,y);g.d=d;return add(g)};
 PO.forEach(o=>o.M=mkPortal());
 const pScale=(o,t)=>ss(cl((t-o.o)/.28))*(1-ss(cl((t-o.c)/.25)));
 const portalAt=(t,cam)=>{for(const o of PO){const s=pScale(o,t);if(s<=.001){o.M.visible=false;continue}o.M.visible=true;o.M.position.set(...o.p);o.M.quaternion.copy(cam.quaternion);o.M.scale.setScalar(o.R*s*(1+.04*sin(t*9)));o.M.d.rotation.z=-t*4.5}};
 // snow
 const NS=320,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD_=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-34,.6+SR()*.6,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,cam)=>{const up=t>L.c4.start+.5&&t<tT1?ss(cl((t-L.c4.start-.5)/.6)):0;SD_.forEach(([x,y,z,v,p],i)=>{const X=x+.4*sin(t*.8+p),Y=up>0?((y+t*v*9*up)%18+18)%18:((y-t*v)%18+18)%18;if(cam&&Math.hypot(X-cam.x,Y-cam.y,z-cam.z)<5)SM.makeTranslation(0,-90,0);else SM.makeTranslation(X,Y,z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // snow puff when the house lands
 const NP=60,puff=new T.InstancedMesh(new T.SphereGeometry(.45,8,6),W.mat(0xffffff,{roughness:1}),NP);puff.frustumCulled=false;on(puff);const PR=rng(5),PD=Array.from({length:NP},()=>{const a=PR()*7;return[cos(a),sin(a),4+PR()*8,2+PR()*5,.5+PR()*.9]});
 const puffAt=t=>{const u=t-tHL,Mx=new T.Matrix4();PD.forEach(([c,s,v,vy,k],i)=>{if(u<0||u>1.6)Mx.makeTranslation(0,-90,0);else{const r=(1-Math.exp(-u*3))/3*v;Mx.makeScale(k*(1+u),k*(1+u),k*(1+u));Mx.setPosition(HS[0]+c*(4.8+r),Math.max(.3,.5+vy*u-5*u*u),HS[2]+s*(3.4+r))}puff.setMatrixAt(i,Mx)});puff.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.55),R=rng(31);
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,90).setTranslation(s*11.4,6,-10));
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 let pk_=0;const park=(g=0x0002FFFD)=>{const x=40+12*(pk_++);const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(g);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w,ry=0,rz=0,rx=0)=>{const q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz));Pp.forEach((b,i)=>{const o=V(...OFF[i]).applyQuaternion(q);b.setTranslation({x:f[0]+o.x,y:f[1]+o.y,z:f[2]+o.z},true);b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true);b.setLinearDamping(0);b.setAngularDamping(.6)})};
 const throwV=(f,tg,T_)=>({x:(tg[0]-f[0])/T_,y:(tg[1]-f[1])/T_+14*T_,z:(tg[2]-f[2])/T_});
 const damp=(Pp,l=3,a=2.5)=>Pp.forEach(b=>{b.setLinearDamping(l);b.setAngularDamping(a)});
 const grP=park(),kP=park(),gmP=park(),crP=CR.map(()=>park());
 // single rigid bodies: the Toaster, the duck, the table, the snowman
 const rb=(shape,dens=1)=>{const b=S.add(shape,[60+12*(pk_++),-100,30],{dens,fr:.7,re:.12,groups:0x00040005});b.setGravityScale(0,true);return b};
 const toB=rb(['box',3.0,2.6,1.6]),dB=rb(['box',2.0,4.6,1.5]),tbB=rb(['box',3.9,2.4,1.9],.6),snB=[rb(['ball',1.3]),rb(['ball',.95]),rb(['ball',.68])];
 const one=(b,f,v,w,q=null)=>{b.setTranslation({x:f[0],y:f[1],z:f[2]},true);if(q)b.setRotation(q,true);b.setGravityScale(0,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)};
 // the suction: every step, pull each body toward the portal, with a swirl; gone at the centre
 const SU=[];const suck=(parts,pt,t0,ta)=>SU.push({parts,pt,t0,ta,done:false});
 const parkAll=parts=>parts.forEach(b=>{b.setTranslation({x:300+R()*50,y:-200,z:R()*50},true);b.setLinvel({x:0,y:0,z:0},true);b.setAngvel({x:0,y:0,z:0},true);b.setGravityScale(0,true)});
 const hit=new Map();const HIT=(k,t)=>{if(!hit.has(k))hit.set(k,t)};const isHit=(k,t)=>hit.has(k)&&t>=hit.get(k);
 const done=new Set();const once=(k,t,t0,f)=>{if(t>=t0&&!done.has(k)){done.add(k);f()}};
 const gone=new Map();const GONE=(k,t)=>{if(!gone.has(k))gone.set(k,[]);gone.get(k).push(t)};
 // landing spots after the rain (clear of the house, the Toaster, Grandma and the cameras)
 const RAINT=[[-6.5,1.5],[-3.2,4.5],[6.6,2.8],[2.6,5.2],[-7.6,-6.2],[7.4,-1.2],[-.6,7.4],[5.2,7.8],[-5.8,8.2],[.8,1.0]];
 const gmT=[GE[0]+.6,.6,GE[2]+1.6],grT=[-1.8,.6,3.0],toT=[TT[0],1.3,TT[2]],dT=[7.6,2.3,5.6],tbT=[-1.6,1.2,-4.6],snT=[[-7.2,1.3,-1.2],[-6.2,1.0,1.6],[-5.0,.7,-1.8]];
 HIT(GR,0);tele(grP,[GRP[0],1.4,GRP[2]],{x:0,y:3.5,z:0},{x:1.5,y:2,z:-1},.6);suck(grP,PG,0,tG1);
 S.run(TM.dur+.3,t=>{
  // A: Greg2 writes 2026 and goes up
  once('g1',t,tGR,()=>{const f=[PG[0],PG[1]-1.5,PG[2]];tele(grP,f,throwV(f,GRL,.62),{x:5,y:1,z:-2},.4,0,PI*.9)});
  once('g1d',t,tGR+.62,()=>damp(grP,4,3));
  // Kevin goes up out of Grandma's hug, and comes back
  once('k0',t,tKU,()=>{HIT(K,t);tele(kP,[KP[0],.45,KP[2]],{x:0,y:4,z:0},{x:-2,y:3,z:1});suck(kP,PK,tKU+.02,tK1)});
  once('k1',t,tKR,()=>{const f=[PK[0],PK[1]-1.2,PK[2]];tele(kP,f,throwV(f,[KP[0],.6,KP[2]],.5),{x:-3,y:2,z:1},0,0,PI)});
  once('k1d',t,tKR+.5,()=>damp(kP,5,4));
  // B: the whole town goes up
  const up=(k,parts,f,rot,dly,extra=0)=>once(k,t,h3+dly,()=>{HIT(k,t);if(!f){parts.forEach(b=>{b.setGravityScale(0,true);b.wakeUp();b.setLinearDamping(0)})}else if(parts.length==6)tele(parts,f,{x:0,y:3,z:0},{x:(R()-.5)*4,y:(R()-.5)*6,z:(R()-.5)*4},rot);else one(parts[0],f,{x:0,y:2,z:0},{x:(R()-.5)*3,y:(R()-.5)*5,z:(R()-.5)*3},extra);suck(parts,PT,h3+dly+.01,Math.min(tT1,h3+dly+.55+.28*R()))});
  up('K3',kP,[KP[0],.45,KP[2]],0,.2);up('GM3',gmP,[GSP[0],.45,GSP[2]],GSr,.15);up('GR3',grP,[GRL[0],.45,GRL[2]],.35,.3);
  CR.forEach((c,i)=>{const[x,z]=CRP[i];up('C'+i,crP[i],[x,.45,z],Math.atan2(-x,6-z),.05+Math.hypot(x,z)/40)});
  up('TO3',[toB],[TOP[0],TOP[1]+1.3,TOP[2]],0,.1);up('D3',[dB],[DA[0],2.3,DA[2]],0,.25);up('TB3',[tbB],[TB[0],1.2,TB[2]],0,.08);snB.forEach((b,i)=>up('S'+i,[b],[SNP[0],[1.3,3.35,4.85][i],SNP[2]],0,.35+.08*i));
  // Greg2 is already lying on the ground: his doll just keeps playing, pulled from where it lies
  // and it all rains back down, a year older
  const rain=(k,parts,tg,dly,T_=.85)=>once(k,t,tRain+dly,()=>{const f=[PT[0]+(R()-.5)*3,PT[1]-2,PT[2]+(R()-.5)*2];if(parts.length==6){tele(parts,f,throwV(f,tg,T_),{x:(R()-.5)*8,y:(R()-.5)*6,z:(R()-.5)*8},R()*6)}else{const b=parts[0];b.setTranslation({x:f[0],y:f[1],z:f[2]},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(throwV(f,tg,T_),true);b.setAngvel({x:(R()-.5)*5,y:(R()-.5)*5,z:(R()-.5)*5},true)}});
  CR.forEach((c,i)=>{rain('r'+i,crP[i],[RAINT[i][0],.6,RAINT[i][1]],.03*i,.8+.15*R());once('rd'+i,t,tRain+.03*i+1.0,()=>damp(crP[i],1.5,1.6))});
  rain('rGR',grP,grT,.05);once('rGRd',t,tRain+1.0,()=>damp(grP,1.5,1.6));rain('rGM',gmP,gmT,.12,.8);once('rGMd',t,tRain+1.0,()=>damp(gmP,2,2));
  rain('rTO',[toB],toT,.16,.8);rain('rD',[dB],dT,.2,.85);rain('rTB',[tbB],tbT,.08,.8);snB.forEach((b,i)=>rain('rS'+i,[b],snT[i],.22+.05*i,.85));
  // the house lands: from now on it is solid
  once('HL',t,tHL,()=>{S.w.createCollider(RAPIER.ColliderDesc.cuboid(4.5,3.5,3).setTranslation(HS[0],3.5,HS[2]));S.w.createCollider(RAPIER.ColliderDesc.cuboid(4,1.4,3.4).setTranslation(HS[0],8.3,HS[2]))});
  // suction
  for(const s of SU){if(s.done||t<s.t0)continue;const b0=s.parts[0].translation(),d=V(s.pt[0]-b0.x,s.pt[1]-b0.y,s.pt[2]-b0.z),dist=d.length();
   if(dist<1.1||t>=s.ta){s.done=true;parkAll(s.parts);continue}
   d.normalize();const tg=V().crossVectors(d,V(0,0,1)).normalize().multiplyScalar(Math.min(7,dist*.8));const sp=dist/Math.max(.1,s.ta-t);
   for(const b of s.parts){b.setGravityScale(0,true);b.setLinvel({x:d.x*sp+tg.x,y:d.y*sp+tg.y,z:d.z*sp+tg.z},true)}}
 });
 // who is in a portal right now (ragdoll parked): hide
 const hidden=(parts,t)=>{const r=play(parts[0],t);return r[1]<-50};
 // ---------- helpers
 const C=[K,GM,D,TO,GR,...CR];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}HO.g.visible=false;street.visible=true};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(260,Math.min(st.W-260,X)),max:900})};
 const bubble=(s,p,size=60)=>{const[X0,Y0,z]=scr(p);if(z>1)return;const x=st.x;x.save();x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+60,h=size+44;const X=Math.max(w/2+20,Math.min(st.W-w/2-20,X0)),Y=Math.max(380,Math.min(1250,Y0));x.fillStyle='#ffffff';x.strokeStyle='#15151c';x.lineWidth=7;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,30);x.fill();x.stroke();x.beginPath();x.moveTo(X-20,Y+h/2-3);x.lineTo(X+5,Y+h/2+34);x.lineTo(X+24,Y+h/2-3);x.fill();x.stroke();x.fillStyle='#15151c';x.textAlign='center';x.textBaseline='middle';x.fillText(s,X,Y+3);x.restore()};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 // ---------- characters over time
 const afterRain=t=>t>=tRain+.2;
 const beards=t=>{bG1.visible=t>=tGR&&t<tRain;bG2.visible=t>=tRain;bK1.visible=t>=tKR&&t<tRain;bK2.visible=t>=tRain;carton.visible=t>=tKR;bGM.visible=t>=tRain;bCR.forEach(b=>b.visible=t>=tRain);bD.visible=t>=tRain;bT.visible=t>=tRain+.6;
  kPen.visible=t>=L.a3.start&&t<tKU;gPen.visible=t>=L.c1.start&&t<h3+.2||t>=L.c7.start};
 const gregAt=t=>{if(t>=tGR+.62&&t<h3+.3){GR.place(GRL[0],0,GRL[2],.35);GR.idle(t);GR.f({wide:1,brow:-.8,mood:'flat',look:[.4*sin(t*7),.2]});aim(GR.aL,-.3,-1,.3);aim(GR.aR,.3,-1,.3);GR.body.rotation.z=.08*sin(t*5);return}if(!hidden(grP,t))GR.rag(grP.map(b=>play(b,t)))};
 const crowdAt=t=>{CR.forEach((c,i)=>{if(isHit('C'+i,t)){if(!hidden(crP[i],t))c.rag(crP[i].map(b=>play(b,t)));return}const[x,z]=CRP[i];c.place(x,0,z,Math.atan2(-x*.7,4-z));c.idle(t+i*.7);
   const cheer=[L.h1,L.h2].some(l=>t>=l.start-.05&&t<l.end+.3);const scared=t>L.c4.start+.3;c.f({open:cheer?.8+.15*sin(t*12+i):scared?.6:0,wide:cheer||scared?1:.2,brow:cheer?.8:scared?1:.2,mood:i%3?'smile':'flat',blink:((t+i)%3.3)<.12?1:0,look:scared?[0,1]:[0,0]});
   if(cheer){const j=sin(t*14+i)*.2;aim(c.aL,-.5,1,.2+j);aim(c.aR,.5,1,.2-j);c.body.position.y=.25*Math.abs(sin(t*9+i))}else if(scared){aim(c.aL,-.9,.2,.5);aim(c.aR,.9,.2,.5);c.g.rotation.z=.04*sin(t*30+i)}})};
 // the house: scripted (it's too big for the ragdoll world), Kevin rides it down
 const tH0=h3+.15;
 const houseT=t=>{if(t<tH0)return{p:[...HS],r:0,s:1,tilt:0};if(t<tT1){const u=cl((t-tH0)/(tT1-tH0)),e=u*u;return{p:[lerp(HS[0],PT[0],e),lerp(0,PT[1]-3,e),lerp(HS[2],PT[2],e)],r:e*5,s:lerp(1,.12,e*e),tilt:.5*sin(u*PI)}}
  if(t<tH2)return null;if(t<tHL){const u=cl((t-tH2)/(tHL-tH2));return{p:[lerp(PT[0],HS[0],u),lerp(PT[1]-4,0,u*u),lerp(PT[2],HS[2],u)],r:(1-u)*3.2,s:Math.min(1,.3+u*3),tilt:.25*(1-u)*sin(u*12)}}
  const sq=t<tHL+.14?1-.14*sin(PI*(t-tHL)/.14):1;return{p:[...HS],r:0,s:1,sq,tilt:0}};
 const houseAt=t=>{const h=houseT(t);if(!h)return null;HO.g.visible=true;HO.reset();HO.g.position.set(...h.p);HO.g.rotation.set(h.tilt,h.r,h.tilt*.5);HO.g.scale.set(h.s,h.s*(h.sq||1),h.s);hSign.visible=t<tH0+.2||t>=tHL;if(t>=tH0&&t<tHL){hSign.visible=false}return h};
 const onRoof=t=>t>=tH2;
 const kevAt=t=>{
  if(onRoof(t)){HO.g.updateMatrixWorld(true);const p=HO.g.localToWorld(V(0,10.5,1.6));K.place(p.x,p.y,p.z,HO.g.rotation.y);K.g.scale.setScalar(HO.g.scale.x);K.g.rotation.x=HO.g.rotation.x;K.idle(t);
   if(t<tHL+.3){aim(K.aL,-.8,1,.1);aim(K.aR,.8,1,.1);K.f({open:.8,wide:1,brow:1,mood:'grit'})}return}
  if(isHit('K3',t)){if(!hidden(kP,t))K.rag(kP.map(b=>play(b,t)));return}
  if(t>=tKU&&t<tKR+.55){if(!hidden(kP,t))K.rag(kP.map(b=>play(b,t)));return}
  K.place(KP[0],0,KP[2],0);K.idle(t)};
 const writing=t=>t>=L.b1.start-.1&&t<tSk+.3;
 const kevArms=t=>{if(!kPen.visible)return;const w=writing(t);const sk=t>=tSk&&t<tSk+.3?ss(cl((t-tSk)/.15)):0;const x=lerp(-.5,.3,cl((t-L.b1.start)/(tSk-L.b1.start)))+.6*sk+.08*sin(t*26)*(w?1:0);reach(K,K.aR,[KP[0]+x,w?2.45:3.0,TB[2]-.05+.5*sk],1);aim(K.aL,-.2,-1,.25)};
 const grandmaAt=t=>{
  if(t>=h3+.15){if(t>=L.c7.start-.05){const rise=t>word('c7',6)+.3?ss(cl((t-word('c7',6)-.3)/1.2))*1.6:0;GM.place(GE[0],rise,GE[2],GEr);GM.idle(t);return}if(isHit('GM3',t)&&!hidden(gmP,t))GM.rag(gmP.map(b=>play(b,t)));return}
  if(t>=L.b2.start-.12&&t<L.b5.start){const k=ss(cl((t-L.b2.start+.12)/.12));GM.place(lerp(GP[0],GHG[0],k),0,lerp(GP[2],GHG[2],k),lerp(GPr,GHr,k));GM.idle(t);
   const sq=t<tKU?.12*sin(t*20):0;reach(GM,GM.aL,[KP[0]+.9,3.2+sq,KP[2]+.9],k);reach(GM,GM.aR,[KP[0]-.2,3.5-sq,KP[2]-.9],k);return}
  if(t>=L.c2.start-.1){const k=ss(cl((t-L.c2.start+.1)/(L.c3.start-L.c2.start)));const x=lerp(GP[0],GSP[0],k),z=lerp(GP[2],GSP[2],k);GM.place(x,0,z,k<1?Math.atan2(GSP[0]-GP[0],GSP[2]-GP[2]):GSr);if(k<1)GM.run(t,2.6,.7);else GM.idle(t);return}
  GM.place(GP[0],0,GP[2],GPr);GM.idle(t)};
 const duckAt=t=>{if(t>=h3+.25){if(!hidden([dB],t)){const r=play(dB,t);D.place(r[0],r[1],r[2]);D.body.position.y=-2.3;D.g.quaternion.set(r[3],r[4],r[5],r[6])}return}
  if(t<L.a3.start){D.place(EP[0]+2.6,0,EP[2]+.6,-.5);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});return}D.place(DA[0],0,DA[2],DAr);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.15,-1,.2);aim(D.aR,-.1,-1,.3)};
 const toastAt=t=>{if(t>=L.c6.start-.05){TO.place(TT[0],0,TT[2],TTr);TO.idle(t);return}
  if(t>=h3+.1){if(!hidden([toB],t)){const r=play(toB,t);TO.place(r[0],r[1],r[2]);TO.body.position.y=-1.3;TO.g.quaternion.set(r[3],r[4],r[5],r[6])}return}
  TO.place(TOP[0],TOP[1],TOP[2],TOr);TO.idle(t);TO.f({mood:'grit',brow:-.8})};
 const tableAt=t=>{if(t>=h3+.08){if(!hidden([tbB],t)){const r=play(tbB,t);put(tbl,r);tbl.position.y-=1.2}return}tbl.visible=true;tbl.position.set(...TB);tbl.quaternion.identity()};
 const contractAt=t=>{if(t>=h3+.08)return;ctM.visible=true;ctM.scale.setScalar(1);ctM.position.set(KP[0]-.1,2.37,TB[2]+.15);ctM.rotation.set(-PI/2,0,0);
  setC(t<L.b1.start+.15?'blank':t<L.b1b.start+.15?'d1':t<L.b1c.start+.15?'d2':t<tSk?'d3':'sq')};
 const snowmanAt=t=>{snow3.forEach((m,i)=>{if(t>=h3+.35+.08*i){if(!hidden([snB[i]],t))put(m,play(snB[i],t));return}m.visible=true;m.position.set(SNP[0],[1.3,3.35,4.85][i],SNP[2]);m.quaternion.identity()})};
 // ---------- the world in every shot
 const world=t=>{street.visible=true;st.light('day',0,0);st.hemi.intensity=1.9;st.s.fog=new T.Fog(0xdfe9f7,90,260);
  ON.forEach(o=>o.visible=true);snowAt(t);puffAt(t);wsM.map=WT[t>=t6?1:0];beards(t);
  houseAt(t);tableAt(t);contractAt(t);snowmanAt(t);gregAt(t);crowdAt(t);kevAt(t);kevArms(t);grandmaAt(t);duckAt(t);toastAt(t);
  // Grandma takes the pen to the sign and draws
  if(t>=L.c3.start-.1&&t<h3+.15){const k=cl((t-L.c3.start)/(t6-L.c3.start));reach(GM,GM.aR,[8.45+.3*sin(k*9),4.5+.3*cos(k*9),-5.6],1)}};
 const cpos=c=>c.g.position.clone().add(V(0,c===D?3.4:c===TO?2.2:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.4){c.g.visible=false;continue}if(p.distanceTo(B)<2.0)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.3)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),HO.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:id?m(id,t):0,mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:id?m(id,t):0,mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});const tF=(t,id,f={})=>TO.f({open:id?m(id,t):0,mood:'grit',brow:-.8,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const cu=(c,t,d=7.6,a=.45,h=4.6,fov=38,keep=[c],sh=0)=>{const p=c.g.position,r=c.g.rotation.y;look([p.x+sin(r+a)*d,p.y+h+.35,p.z+cos(r+a)*d],[p.x,p.y+h-.25,p.z],fov,sh,t,keep)};
 const tags=(list)=>{for(const c of list){if(!c.g.visible||!c.name)continue;const p=c.g.position;if(p.y<-50)continue;st.tag(c.name,[p.x,p.y+6.6,p.z],{s:40})}};
 const grTop=t=>{const r=play(grP[1],t);return[r[0],r[1]+1.6,r[2]]};
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/2.2));look([lerp(2.6,2.2,k),lerp(4.6,5.6,k),lerp(19.5,20.5,k)],[lerp(-4.8,-5.2,k),lerp(7.4,8.6,k),lerp(4.6,4.4,k)],58,0,t,[GR,D]);
  ov.push(()=>{if(!hidden(grP,t)){bubble('WAIT! IT\'S 2027!',grTop(t),50)}})},
 h1(t){world(t);look([1.6,5.6,20.4],[-5.2,9.8,4.4],56,0,t,[GR]);ov.push(()=>{if(t>tG1-.02&&t<tG1+.4)big('GONE!','#ff9ad5',back((t-tG1+.02)/.12),1100,-.1,140)})},
 a2(t){world(t);if(t<tGR+.62){const k=ss(cl((t-tGR)/.5));look([lerp(1.5,.8,k),lerp(7.5,6.2,k),lerp(25,23,k)],[lerp(-5.0,-4.4,k),lerp(7.5,3.2,k),lerp(5.0,7.0,k)],52,0,t,[GR])}else look([GRL[0]+sin(.6)*8.2,5.2,GRL[2]+cos(.6)*8.2],[GRL[0],4.0,GRL[2]],40,t<tGR+.85?.06:0,t,[GR]);
  ov.push(()=>{if(t>tGR+.6)lab('(A WHOLE YEAR LATER)',[GRL[0],7.4,GRL[2]],44,'#ffffff')})},
 a3(t){world(t);kF(t,'a3',{wide:.3,brow:.4,mood:'smile',look:[0,0]});bob(K,'a3',t,.04);gF(t,null,{look:[.6,0]});look([-1.8,6.6,13.8],[-.4,4.6,-4],46,0,t,[K,TO,GM,D])},
 a4(t){world(t);tF(t,'a4',{look:[-.3,0]});TO.body.position.y+=.05*m('a4',t);kF(t,null,{look:[.5,0]});cu(TO,t,7.6,.25,2.0,38,[TO])},
 a5(t){world(t);kF(t,'a5',{wide:.5,brow:-.6,mood:'grit',look:[0,0]});bob(K,'a5',t,.04);cu(K,t,7.4,.3,4.6);ov.push(()=>{if(t>word('a5',9))lab('(TOWN25)',[KP[0]-1.6,6.4,KP[2]+1.2],40,'#ffffff')})},
 b1(t){world(t);kF(t,null,{wide:.2,brow:-.4,mood:'grit',look:[0,-.9]});look([KP[0]+.15,6.4,6.4],[KP[0]-.05,3.55,.0],44,0,t,[K])},
 b1b(t){shot.b1(t)},b1c(t){shot.b1(t)},
 b2(t){world(t);gF(t,'b2',{brow:1,wide:.3,look:[.5,0],mood:'smile'});bob(GM,'b2',t);kF(t,null,{wide:t>tSk?1:.2,brow:t>tSk?1:-.4,mood:t>tSk?'grit':'flat',look:[0,-.6]});K.body.scale.x=1-.05*sin(t*20);
  look([-1.7,6.0,9.6],[-1.4,3.7,-.9],42,t>tSk&&t<tSk+.25?.05:0,t,[K,GM]);ov.push(()=>{if(t>tSk&&t<tSk+.6)big('SKRRRT!','#ffffff',back((t-tSk)/.1),1120,-.12,120)})},
 b3(t){world(t);dF(t,'b3',{look:[-.6,-.8]});D.place(1.3,0,-1.0,-.45);D.body.rotation.x=.06;TO.g.visible=false;reach(D,D.aR,[KP[0]+.2,2.95,TB[2]+.5],1);kF(t,null,{wide:.6,brow:.6,look:[.6,-.3]});
  look([.6,6.5,8.8],[.3,3.9,0],42,0,t,[D,K])},
 b4(t){world(t);kF(t,'b4',{wide:1,brow:1,mood:'grit',look:[.3,0]});bob(K,'b4',t,.05);aim(K.aL,-.6,.6,.6);cu(K,t,7.6,.35,4.5,40,[K])},
 h2(t){world(t);gF(t,null,{wide:1,brow:1,look:[0,.9],open:t>tKU+.2?.7:0});const k=ss(cl((t-tKR)/.5));look([-2.4,lerp(6.2,5.4,k),15.5],[-1.0,lerp(9.8,3.6,k),-1.0],56,t>tKR+.45&&t<tKR+.7?.06:0,t,[K,GM]);
  ov.push(()=>{if(!hidden(kP,t)&&t<tK1)lab('(KEVIN)',[play(kP[1],t)[0],play(kP[1],t)[1]+1.6,play(kP[1],t)[2]],40,'#ffffff');if(t>tKR+.5)lab('(A WHOLE YEAR LATER)',[KP[0],6.6,KP[2]],44,'#ffffff')})},
 b5(t){world(t);kF(t,'b5',{wide:.2,brow:-1,mood:'flat',look:[0,0]});bob(K,'b5',t,.03);aim(K.aL,-.2,-1,.2);cu(K,t,8.4,.35,5.0,40,[K])},
 c1(t){world(t);gF(t,'c1',{brow:1,wide:.8,mood:'smile',look:[0,.2]});bob(GM,'c1',t);aim(GM.aR,.5,.9,.6);aim(GM.aL,-.5,.9,.4);cu(GM,t,8.2,.2,4.5)},
 c2(t){world(t);kF(t,'c2',{wide:1,brow:1,mood:'grit',look:[.7,0]});bob(K,'c2',t,.04);D.g.visible=false;aim(K.aR,.35,-1,.35);look([-2.9,5.6,8.8],[2.5,4.2,-3.4],50,0,t,[K,GM])},
 c3(t){world(t);gF(t,'c3',{brow:1,wide:.8,mood:'smile',look:[-.5,0]});bob(GM,'c3',t);if(t>word('c3',3)){GM.g.rotation.y=GSr+1.6*ss(cl((t-word('c3',3))/.25));aim(GM.aR,.6,1,.3);aim(GM.aL,-.6,1,.3)}
  look([3.0,5.2,5.0],[8.0,4.6,-5.2],48,0,t,[GM]);ov.push(()=>{if(t>t6&&t<t6+.7)big('2026!','#ff4fa8',back((t-t6)/.12),1120,-.1,150)})},
 c4(t){world(t);dF(t,'c4',{look:[0,.8],wide:.6});D.body.position.y=.05*m('c4',t);cu(D,t,8.4,.35,3.9,40)},
 h3(t){world(t);const k=ss(cl((t-tRain-.3)/.9));const sh=t>tHL&&t<tHL+.5?.14*(1-(t-tHL)/.5):t<tT1?.03:0;
  look([lerp(1.2,1.8,k),lerp(4.0,6.5,k),lerp(25,23,k)],[lerp(0,.2,k),lerp(13,6.5,k),lerp(-6,-8,k)],lerp(64,56,k),sh,t,C);
  ov.push(()=>{if(t<tT1)lab('(EVERYBODY)',[0,11,-4],50,'#ffffff');if(t>tHL-.02&&t<tHL+.8)big('BONK!','#ffd92e',back((t-tHL+.02)/.12),900,-.1,150);if(t>tRain+.1&&t<tHL)lab('(A WHOLE YEAR LATER)',[0,17,-6],44,'#ffffff')})},
 c5(t){world(t);kF(t,'c5',{wide:.3,brow:.6,mood:'smile',look:[0,0]});bob(K,'c5',t,.04);aim(K.aL,-.9,.3,.4);aim(K.aR,.9,.3,.4);const p=K.g.position;look([p.x+2.4,p.y+5.6,p.z+9.2],[p.x,p.y+4.0,p.z],44,0,t,[K])},
 c6(t){world(t);tF(t,'c6',{look:[0,.6],wide:.4});TO.body.position.y+=.05*m('c6',t);aim(TO.aR,.8,.8,.4);aim(TO.aL,-.8,.8,.4);ov.push(()=>lab('(BEARD: 3X HIS SIZE)',[TT[0],-.2,TT[2]+3.5],44,'#ffffff'));const q=TO.g.position,r=TTr+.15;look([q.x+sin(r)*10.5,6.2,q.z+cos(r)*10.5],[q.x,1.9,q.z+1.6],42,0,t,[TO])},
 c7(t){world(t);gF(t,'c7',{brow:1,wide:.6,mood:'smile',look:[0,-.3]});bob(GM,'c7',t);
  // the contract in her hand, 2026 on it
  GM.g.updateMatrixWorld(true);reach(GM,GM.aL,[GE[0]+sin(GEr)*1.7-cos(GEr)*1.5,GM.g.position.y+2.3,GE[2]+cos(GEr)*1.7+sin(GEr)*1.5],1);const wr=t>word('c7',4);reach(GM,GM.aR,[GE[0]+sin(GEr)*2.0-cos(GEr)*.6+(wr?.15*sin(t*24):0),GM.g.position.y+2.6,GE[2]+cos(GEr)*2.0+sin(GEr)*.6],1);
  ctM.visible=true;ctM.position.set(GE[0]+sin(GEr)*2.05-cos(GEr)*1.25,GM.g.position.y+2.35,GE[2]+cos(GEr)*2.05+sin(GEr)*1.25);ctM.rotation.set(-.35,GEr,0);ctM.scale.setScalar(.95);setC(t>word('c7',6)?'gm':'blank');
  const k=ss(cl((t-word('c7',6))/1.4));const p=GM.g.position;look([p.x+sin(GEr+.1)*lerp(9.4,15,k),lerp(5.0,5.6,k),p.z+cos(GEr+.1)*lerp(9.4,15,k)],[p.x-.5,lerp(3.8,9.4,k),p.z],lerp(42,58,k),0,t,[GM])}};
 // ---------- the board: how many times Kevin has done 2026 vs what's going on
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5';
 const left=t=>{const n=t>=tRain?3:t>=tKR?2:1;return['KEVIN HAS DONE 2026',n+'X',n>1?R_:Y]};
 const right=t=>{if(t<L.a2.start)return['GREG2 WROTE','2026',R_];if(t<L.a3.start)return['GREG2 DID 2026','TWICE',R_];if(t<L.a4.start)return['KEVIN IS BUYING','A HOUSE',G_];if(t<L.a5.start)return['THE HOUSE NEEDS','THE DATE',Y];
  if(t<L.b1.start)return['KEVIN LIVED IN','A CARTON',R_];if(t<tSk)return['KEVIN WROTE',{blank:'',d1:'2',d2:'20',d3:'202',sq:'202'}[cS]||'...',Y];if(t<L.b3.start)return['GRANDMA','HUGGED',P_];if(t<L.b4.start)return['THE DUCK SEES','A 6',R_];
  if(t<tKU)return['KEVIN SAYS','7',Y];if(t<tKR)return['KEVIN WENT TO','2026',R_];if(t<L.c1.start)return['KEVIN\'S HOUSE','A CARTON',R_];if(t<L.c2.start)return['GRANDMA LOVED','2026',P_];if(t<L.c3.start)return['GRANDMA HAS','THE PEN',R_];
  if(t<t6)return['THE TOWN SIGN','2027',G_];if(t<L.c4.start)return['THE TOWN SIGN','2026',R_];if(t<h3)return['GOING BACK','EVERYBODY',R_];if(t<tRain)return['IN 2026','2,419',R_];if(t<L.c5.start)return['BACK IN 2027','BEARDS',Y];
  if(t<L.c6.start)return['KEVIN HAS','A HOUSE?',G_];if(t<L.c7.start)return['HOUSE DATED','NO',R_];if(t<word('c7',6))return['GRANDMA WRITES','THE DATE',Y];return['GRANDMA WROTE','2026',R_]};
 const chg=[L.a2.start,L.a3.start,L.a4.start,L.a5.start,L.b1.start,L.b1b.start,L.b1c.start,tSk,L.b3.start,L.b4.start,tKU,tKR,L.c1.start,L.c2.start,L.c3.start,t6,L.c4.start,h3,tRain,L.c5.start,L.c6.start,L.c7.start,word('c7',6)];
 const chgL=[tKR,tRain];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);portalAt(t,st.cam);snowAt(t,st.cam.position);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_)),pa=Math.max(...chgL.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa});
  TM.capY={a1:1700,h1:1500,h2:1500,h3:1550,a2:1620}[id]||1420;st.captions(TM,t)}}
