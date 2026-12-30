import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town29: In this town, if two people say the same thing at the same time, it's a jinx: your mouth zips shut till somebody says your name.
// Greg2 and Steve both say "SORRY!", HUSS, zipped (frame 1). Kevin built the biggest snowball in history, on a hill: "Good girl. Stay." It rolls.
// He and Linda both yell "LOOK OUT!": both jinxed. "No problem. Everybody knows my name." Grandma: "Sweetie? Honey-bun? Sugar-plum?
// PUMPKIN?" She has never once said his name. Duck: "Does anybody know his name?" Fridge: "Keith?" Toaster: "Gavin?" (the snowball flattens
// his bakery, physics A). Duck: "His name's Kebab." Kevin writes KEVIN in the snow. Grandma: "Oh, I know your name's Kevin, sweetie. I just like
// you quiet." (unzip) "You fucking KNEW?!" "Everybody! LOOK!" The whole town: "SNOWBALL!" HUSS: everybody jinxed. Duck: "Say their names."
// "Easy! Uh... you. Hat guy. ...Trash lady?" (their names float above their heads). The snowball rolls up the whole town (physics B).
// Kevin and Grandma, stuck in it: "...Brr." / "...Brr." Zip. Duck: "Jinx. Kebab." (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tZ1=L.h1.start;// Greg2 and Steve zipped
 const tRoll=L.a4.end+.2;// the snowball starts to roll
 const tZ2=L.h2.start;// Kevin and Linda zipped
 const tA=L.b6.end+.22;// the snowball reaches the bakery
 const tW0=L.b7.end+.12,tW1=L.c1.start-.1;// Kevin writes his name
 const tUz=word('c1',5);// Grandma says "Kevin": unzip
 const tTurn=word('c3',1);// the town turns round
 const tZ3=L.h3.start;// the whole town zipped
 const tB0=L.c6.end+.1,tB1=tB0+1.45,tStop=tB0+2.1;// the snowball rolls through the town and stops
 const tZ4=L.c7.end+.08;// Kevin and Grandma jinxed again
 // ---------- layout
 const KA=[-2.2,0,-1.0],KAr=-.35;// Kevin at Linda's bin
 const KB=[-.8,0,1.2],KBr=.4;// Kevin with Grandma
 const GP=[2.4,0,2.0],GPr=-1.0;
 const DA=[7.2,0,-2.4],DAr=-1.05;// the duck on the pavement
 const LB=[-4.1,0,-2.4];// Linda's bin
 const FX=7.0,FZ=-9.6;// the Fridge, still stuck in his hole
 const SX=-2.6,SZ=-21.5;// the bakery (town28)
 const CAR=[3.5,-17.0];
 const GS=[[1.45,3.2,-.55],[-1.45,3.2,.55]],GS2=[[-6.0,-.6,.5],[5.4,-.4,-.6]];// Greg2 and Steve: frame 1, then aside
 const CRP=[[-5.0,-6.8],[-2.5,-7.6],[.2,-7.0],[2.8,-7.6],[5.1,-6.6],[-3.8,-4.4],[-1.2,-4.9],[1.4,-4.3],[3.9,-4.9],[-5.8,-3.6]];
 const PRE=[0,3,6];// already jinxed when the video starts
 const BZ1=12;// where the snowball stops
 // ---------- the snowball path
 const hz=z=>z<=-50?4:z>=-38?0:4*(-38-z)/12;
 const KF=[[tRoll,-55],[L.a6.start,-41],[tA,-27.6],[L.c3.start,-26],[tB0,-20],[tB1,9],[tStop,BZ1]];
 const zb=t=>{if(t<=KF[0][0])return KF[0][1];if(t>=tStop)return BZ1;for(let i=0;i<KF.length-1;i++){const[a,za]=KF[i],[b,zb_]=KF[i+1];if(t<b){let u=(t-a)/(b-a);if(i==0)u=u*u;if(i==KF.length-2)u=1-(1-u)*(1-u);return lerp(za,zb_,u)}}return BZ1};
 const Rz=z=>3.2+1.6*cl((z+55)/41.8);
 const TH=[];{let th=0,zp=zb(0);for(let f=0;f<=Math.ceil(TM.dur*30)+4;f++){const z=zb(f/30);th+=(z-zp)/Rz(z);zp=z;TH.push(th)}}
 const thAt=t=>{const i=cl(t*30,0,TH.length-1.001),a=Math.floor(i);return lerp(TH[a],TH[a+1],i-a)};
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),TO=new W.Toaster(),FR=new W.Fridge();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 TO.toast.visible=false;TO.body.add(at(cyl(.62,.6,.55,0xffffff,20),0,3.2,0),at(ball(.72,0xffffff),0,3.65,0));// chef's hat (town07)
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),SV=mk(9),LI=mk(2);
 const CI=[0,1,3,4,5,6,7,10,11,12],CR=CI.map(i=>mk(i));
 const STK=[mk(13),mk(4),mk(11)];// legs sticking out of the snowball at the end
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});K.tor.add(kMark);
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),new T.MeshStandardMaterial({map:swTex,roughness:.9}));f.position.z=.57;kSW.add(f)}K.tor.add(kSW);kMark.position.set(0,-.62,.62);kMark.scale.setScalar(.7);
 [K.aL,K.aR].forEach(a=>a.add(at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0)));
 // the duck: JINX POLICE, with a clipboard
 {const s=sign('JINX\nPOLICE',1.5,.62,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,2.45,.68);D.body.add(s)}
 const cbT=s=>canvasTex(256,320,x=>{x.fillStyle='#fffdf2';x.fillRect(0,0,256,320);x.fillStyle='#15151c';x.font='900 46px Inter';x.textAlign='center';s.split('\n').forEach((l,i)=>x.fillText(l,128,90+i*62))});
 const CBT=[cbT('WHO IS\nTHIS?\n???'),cbT('NAME:\nKEBAB\n(OFFICIAL)')];
 const cbM=new T.MeshStandardMaterial({map:CBT[0],roughness:.8});
 const clip=G(box(1.15,1.45,.08,0x9a6a3c,.03),at(new T.Mesh(new T.PlaneGeometry(1.0,1.25),cbM),0,-.03,.05),at(box(.5,.14,.12,0xb9c0cc,.03,{metalness:.5}),0,.68,.05));
 clip.position.set(0,-2.05,.45);clip.rotation.set(-1.25,0,0);D.aL.add(clip);
 // ---------- zippers on mouths
 const zipTex=canvasTex(256,64,x=>{x.fillStyle='#2a2d38';x.fillRect(0,0,256,64);x.fillStyle='#e8ecf2';for(let i=0;i<16;i++){x.fillRect(i*16+2,6,8,24);x.fillRect(i*16+10,34,8,24)}});
 const ZM=new T.MeshStandardMaterial({map:zipTex,roughness:.35,metalness:.35});
 const zipper=c=>{const g=G(),s=G();const pl=new T.Mesh(new T.PlaneGeometry(1,.3),ZM);pl.geometry.translate(.5,0,0);s.add(pl);s.position.x=-.5;g.add(s);
  const tab=G(at(box(.18,.16,.1,0xe8ecf2,.03,{metalness:.6,roughness:.25}),0,0,0),at(box(.12,.3,.05,0xc9d0da,.02,{metalness:.6,roughness:.3}),0,-.22,.05));g.add(tab);
  g.position.set(0,-.56,.16);c.face.add(g);g.setK=k=>{g.visible=k>.002;s.scale.x=Math.max(.002,k);tab.position.x=-.5+k};g.setK(0);c.zip=g;return g};
 const ZC=[K,GM,LI,GR,SV,FR,...CR];ZC.forEach(zipper);
 // when each mouth zips shut [close, open]
 const ZT=new Map();const zset=(c,a,b=1e9)=>{ZT.set(c,[...(ZT.get(c)||[]),[a,b]])};
 zset(GR,tZ1+.02);zset(SV,tZ1+.14);PRE.forEach(i=>zset(CR[i],-9));
 zset(K,tZ2+.02,tUz);zset(LI,tZ2+.12);zset(K,tZ4);zset(GM,tZ4+.1);
 CR.forEach((c,i)=>{if(!PRE.includes(i))zset(c,tZ3+.02+.07*(i%9))});zset(FR,tZ3+.5);
 const zk=(c,t)=>{let k=0;for(const[a,b]of ZT.get(c)||[]){if(t<a)continue;if(t<b)k=Math.max(k,ss(cl((t-a)/.22)));else k=Math.max(k,1-ss(cl((t-b)/.25)))}return k};
 const zipped=(c,t)=>zk(c,t)>.5;
 // ---------- set: snowy street (town18-28)
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 const LAMPS=[];street.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-6.5)<.01)LAMPS.push(o)});street.traverse(o=>{if(o.isMesh&&o.geometry.parameters&&Math.abs((o.geometry.parameters.width||0)-2)<.01&&Math.abs((o.geometry.parameters.height||0)-.2)<.01)LAMPS.push(o)});
 const lampsOff=()=>LAMPS.forEach(o=>o.visible=false),lampsOn=()=>LAMPS.forEach(o=>o.visible=true);
 const MT=new W.Mountain();MT.name='';
 // the hill at the top of the street
 {const pl=on(box(16,4,22,SNOW,.3));pl.position.set(0,2,-61);const a=Math.atan2(4,12),sl=on(box(16,1,Math.hypot(12,4)+.6,SNOW,.3));sl.rotation.x=a;sl.position.set(0,2-.5*cos(a),-44-.5*sin(a))}
 // signs
 {const s=on(sign('SAME WORDS?\n= HUSS! (JINX)',3.0,1.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(7.7,4.1,-5.5);s.rotation.y=-.45}
 {const s=on(sign('UNJINX: SAY\nTHEIR NAME',2.6,1.3,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80,post:true}));s.position.set(-7.6,4.0,-7.5);s.rotation.y=.45}
 {const s=on(sign('NAME TAGS:\nPLEASE READ THEM',2.8,1.2,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:70,post:true}));s.position.set(-7.4,3.8,4.5);s.rotation.y=.5}
 {const s=on(sign('HILL (STEEP)\n(DON\'T)',2.4,1.2,{bg:'#a9e2ff',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(-6.4,7.4,-50.5);s.rotation.y=.3}
 {const s=on(sign('KEVIN\'S SNOWBALL\n(DO NOT ROLL)',2.6,1.1,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80,post:true}));s.position.set(5.9,7.3,-57);s.rotation.y=-.35}
 {const s=on(sign('HAPPY NEW YEAR (NEARLY)',11,1.3,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:110}));s.position.set(0,9.6,-34);for(const x of[-5.6,5.6])on(at(cyl(.12,.12,9.6,0x2a2f3c,8),x,4.8,-34.1))}
 // ---------- the snowball
 const sbT=W.studTex('#eef3fa','#cfd9e8','#ffffff');sbT.repeat.set(10,6);
 const SB=add(G(ball(1,new T.MeshStandardMaterial({map:sbT,roughness:.9}),null,40)));
 {const R_=rng(3);for(let i=0;i<14;i++){const u=R_()*2-1,a=R_()*2*PI,r=Math.sqrt(1-u*u);const l=ball(.16+.1*R_(),0xf6f9fd,{roughness:.9},12);l.position.set(r*cos(a),u,r*sin(a));SB.children[0].add(l)}
  for(let i=0;i<5;i++){const a=i*1.3,l=box(.18,.06,.12,[0x6b3a1e,0x1fa35a,0xd11f33,0x3a7bd5,0xffd92e][i],.02);l.position.set(cos(a)*.99,sin(a)*.99,(i-2)*.25);l.lookAt(0,0,0);SB.children[0].add(l)}}
 const sbAt=t=>{const z=zb(t),R=Rz(z);SB.visible=true;SB.position.set(0,hz(z)+R,z);SB.scale.setScalar(R);SB.rotation.set(thAt(t),0,0)};
 // ---------- the bakery (town28), the bus wreck (town27) and a car
 const awTex=canvasTex(512,128,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#ff6fa8';x.fillRect(i*64,0,64,128)}});
 const PCS=[];const pc=(m,sz,p,o={})=>{add(m);PCS.push({m,sz,p,...o});return m};
 {const c=G(box(4.4,1.9,1.4,0xfff3e4,.06));c.add(at(box(4.42,.3,1.42,0xff6fa8,.03),0,.55,0));const s=sign('NO MONEY,\nNO DOUGHNUT',1.7,.8,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80});s.position.set(-1.0,-.1,.72);c.add(s);const s2=sign('RE-OPENED (AGAIN)',1.7,.4,{bg:'#15151c',fg:'#ffffff',border:'#15151c',size:70});s2.position.set(1.15,-.25,.72);c.add(s2);pc(c,[4.4,1.9,1.4],[SX,.95,SZ])}
 {const a=G(new T.Mesh(new T.BoxGeometry(5.2,.18,2.2),new T.MeshStandardMaterial({map:awTex,roughness:.8})));const s=sign('BAKERY',3.2,.85,{bg:'#ff6fa8',fg:'#ffffff',border:'#15151c',size:150});s.position.set(0,.52,1.12);a.add(s);pc(a,[5.2,.18,2.2],[SX,5.3,SZ-.5])}
 for(const s of[-1,1])pc(cyl(.1,.1,5.2,0xb9c0cc,8),[.2,5.2,.2],[SX+s*2.3,2.6,SZ-1.4]);
 const DGo=new T.TorusGeometry(.3,.15,10,20),DIo=new T.TorusGeometry(.3,.11,8,20);const DCOL=[0xff8fb3,0x6b3a1e,0xffffff,0xffd92e];
 const doughnut=(k=0)=>{const g=G();const a=new T.Mesh(DGo,W.mat(0xd99a4e,{roughness:.6}));a.rotation.x=PI/2;const b=new T.Mesh(DIo,W.mat(DCOL[k%4],{roughness:.4}));b.rotation.x=PI/2;b.position.y=.07;a.castShadow=b.castShadow=true;g.add(a,b);return g};
 for(let i=0;i<3;i++){const tp=[SX-1.4+1.4*i,1.95,SZ+.05];pc(box(1.25,.08,.95,0xd8dce4,.02,{metalness:.3}),[1.25,.08,.95],tp);for(const[dx,dz]of[[-.36,-.2],[.36,-.2],[0,.22]])pc(doughnut(i*3+(dx>0)),[.9,.3,.9],[tp[0]+dx,2.12,tp[2]+dz],{cyl:1})}
 pc(box(1.6,1.0,1.2,0x9a6a3c,.04),[1.6,1.0,1.2],[SX,.5,SZ-1.6]);// the Toaster's crate
 {const b=G(at(box(2.8,.5,10,0x2a2f3c,.05),0,-.15,0),at(box(2.9,.3,10.2,0x1fa3a0,.05),0,.2,0));for(const[x,z]of[[-1.3,-3.6],[1.3,-3.6],[-1.3,3.6],[1.3,3.6]])b.add(at(cyl(.6,.6,.4,0x16181f,16),x,-.55,z,0,0,PI/2));const s=sign('BUS 8\n(FORMER)',2.0,.9,{bg:'#ffffff',fg:'#1fa3a0',border:'#15151c',size:100});s.position.set(0,.95,4.9);b.add(s);pc(b,[2.9,.9,10.2],[-5.0,1.15,-28],{dens:.15})}
 {const c=W.car(0xcf4a4a);const g=G();c.position.y=-.95;g.add(c);pc(g,[2.3,1.9,4.6],[CAR[0],.95,CAR[1]],{dens:.25})}
 // Linda's bin (town16)
 const bin=add(G(cyl(1.25,1.1,2.6,0x8a94a6,24,{metalness:.3,roughness:.4}),at(cyl(1.32,1.32,.14,0x6a7488,24,{metalness:.3}),0,1.32,0),at(sign('TRASH',1.3,.42,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:120}),0,.2,1.22)));
 // KEVIN written in the snow
 const letters=[...'KEVIN'].map(ch=>{const t=canvasTex(128,160,x=>{x.clearRect(0,0,128,160);x.fillStyle='#6f8fbf';x.font='900 150px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,64,86)});const p=new T.Mesh(new T.PlaneGeometry(.95,1.2),new T.MeshBasicMaterial({map:t,transparent:true}));p.rotation.x=-PI/2;return add(p)});
 const LZ=KB[2]+2.3,LX=i=>KB[0]-1.7+.85*i;
 const lettersAt=t=>{const n=t<tW0?0:Math.min(5,1+Math.floor((t-tW0)/((tW1-tW0)/5.3)));letters.forEach((p,i)=>{p.visible=i<n&&t<tB0+.2;p.position.set(LX(i),.04,LZ)})};
 // snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,z0=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z+z0);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // snow spray where the snowball hits things
 const NP=90,spray=new T.InstancedMesh(new T.SphereGeometry(.28,8,6),W.mat(0xffffff,{roughness:1}),NP);spray.frustumCulled=false;on(spray);const PR=rng(19),PD=Array.from({length:NP},()=>[PR()*2*PI,PR(),PR(),PR()]);const M4=new T.Matrix4(),Q0=new T.Quaternion();
 const sprayAt=t=>{const ev=[[tA,-23],[tB0+.35,-5]];for(let i=0;i<NP;i++){const[a,r1,r2,ph]=PD[i];const[e0]=ev[i%2];const u=(t-e0-ph*.25)/1.1;let y=-50,x=0,z=0,s=0;if(u>0&&u<1){const z0=zb(e0+ph*.25)+Rz(zb(e0))*.9;x=cos(a)*(1+5*u*r1);z=z0+sin(a)*2+6*u*r2;y=Math.max(.1,1+10*u*r2-14*u*u);s=.6+r2}M4.compose(V(x,y,z),Q0,V(s,s,s));spray.setMatrixAt(i,M4)}spray.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.55),R=rng(29);
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,90).setTranslation(s*11.4,6,-10));
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 let pk_=0;const park=()=>{const x=40+12*(pk_++);const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w,ry=0)=>{const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),ry);Pp.forEach((b,i)=>{const o=V(...OFF[i]).applyQuaternion(q);b.setTranslation({x:f[0]+o.x,y:f[1]+o.y,z:f[2]+o.z},true);b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const PG=0x0004FFFB;
 const pcB=PCS.map(o=>{const b=S.add(o.cyl?['cyl',.42,.3]:['box',...o.sz],o.p,{dens:o.dens||.4,fr:.6,re:.2,groups:PG});b.setGravityScale(0,true);b.sleep();return b});
 const toB=S.add(['box',3.0,2.5,1.6],[SX,1.0+2.0,SZ-1.6],{dens:.4,fr:.6,groups:PG});toB.setGravityScale(0,true);toB.sleep();
 const binB=S.add(['cyl',1.25,2.6],[LB[0],1.3,LB[2]],{dens:.3,fr:.6,groups:PG});binB.setGravityScale(0,true);binB.sleep();
 const crP=CR.map(()=>park()),grP=park(),svP=park(),liP=park();
 const RA=4.25,RB=4.8;const kA=S.add(['ball',RA],[0,-80,100],{kin:true}),kB=S.add(['ball',RB],[0,-80,-100],{kin:true});
 let tSw=null;for(let t=0;t<TM.dur;t+=1/120)if(zb(t)>=-17){tSw=t;break}
 const hit=new Map();const HIT=(k,t)=>{if(!hit.has(k))hit.set(k,t)};
 const front=t=>zb(t)+Rz(zb(t));
 const DOLLS=[...CR.map((c,i)=>[c,crP[i]]),[GR,grP],[SV,svP]];
 const dpos=(c,t)=>{if(c===GR||c===SV){const j=c===GR?0:1;return t<L.a3.start?GS[j]:GS2[j]}const i=CR.indexOf(c);return[CRP[i][0],CRP[i][1]]};
 S.run(TM.dur+.3,t=>{
  const z=zb(t),Rr=Rz(z);
  if(t>=tRoll){const useB=t>=tSw,a=useB?kB:kA,b=useB?kA:kB;if(!a.on){a.on=1;a.setTranslation({x:0,y:hz(z)+(useB?RB:RA),z},true)}else a.setNextKinematicTranslation({x:0,y:hz(z)+(useB?RB:RA),z});if(b.on){b.on=0;b.setTranslation({x:0,y:-80,z:b===kA?100:-100},true)}}
  if(t<tRoll)return;const fz=z+Rr;
  PCS.forEach((o,i)=>{if(hit.has(o))return;if(fz>o.p[2]-o.sz[2]/2-.2&&Math.abs(o.p[0])<Rr+o.sz[0]/2){HIT(o,t);const b=pcB[i];b.setGravityScale(1,true);b.wakeUp();const s=o.p[0]<0?-1:1;b.setLinvel({x:s*(1.5+3*R()),y:6+6*R(),z:7+6*R()},true);b.setAngvel({x:4+6*R(),y:(R()-.5)*4,z:s*(2+4*R())},true)}});
  if(!hit.has(TO)&&fz>SZ-1.6-.9){HIT(TO,t);toB.setGravityScale(1,true);toB.wakeUp();toB.setLinvel({x:-2,y:11,z:9},true);toB.setAngvel({x:6,y:1,z:-2},true)}
  for(const[c,Pp]of DOLLS){if(hit.has(c))continue;const[x,dz]=dpos(c,t);if(fz>dz-.5&&Math.abs(x)<Rr+1.2){HIT(c,t);const s=x<0?-1:1;tele(Pp,[x,.35,dz],{x:s*(2+4*R()),y:10+6*R(),z:12+7*R()},{x:4+5*R(),y:(R()-.5)*6,z:s*(2+5*R())},PI)}}
  if(!hit.has(LI)&&fz>LB[2]-1.3){HIT(LI,t);binB.setGravityScale(1,true);binB.wakeUp();binB.setLinvel({x:-4,y:9,z:13},true);binB.setAngvel({x:7,y:0,z:3},true);tele(liP,[LB[0],1.4,LB[2]],{x:-6,y:13,z:14},{x:5,y:2,z:4},PI)}
  for(const c of[K,GM]){if(hit.has(c))continue;const p=c===K?KB:GP;if(fz>p[2]+.3)HIT(c,t)}});
 const isHit=(k,t)=>hit.has(k)&&t>=hit.get(k);
 // ---------- helpers
 const C=[K,GM,D,TO,FR,GR,SV,LI,...CR,...STK];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity();if(c.zip){c.zip.rotation.z=0;c.zip.setK(0)}}
  K.tor.visible=K.lL.visible=K.lR.visible=true;GM.tor.visible=GM.lL.visible=GM.lR.visible=true;street.visible=true;MT.g.visible=false;lampsOn()};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const bubble=(s,p,size=60)=>{const[X0,Y0,z]=scr(p);if(z>1)return;const x=st.x;x.save();x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+60,h=size+44;const X=Math.max(w/2+20,Math.min(st.W-w/2-20,X0)),Y=Math.max(380,Math.min(1250,Y0));x.fillStyle='#ffffff';x.strokeStyle='#15151c';x.lineWidth=7;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,30);x.fill();x.stroke();x.beginPath();x.moveTo(X-20,Y+h/2-3);x.lineTo(X+5,Y+h/2+34);x.lineTo(X+24,Y+h/2-3);x.fill();x.stroke();x.fillStyle='#15151c';x.textAlign='center';x.textBaseline='middle';x.fillText(s,X,Y+3);x.restore()};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const kneel=c=>{c.lL.rotation.x=1.5;c.lR.rotation.x=1.5;c.body.position.y=-1.75};
 // a zipped face: mouth shut, zipper on, it wiggles when they try to talk
 const zf=(c,t,o={},mm=0)=>{const k=zk(c,t);if(k>.002){c.f({...o,open:k>.5?0:(o.open||0)*(1-k),mood:'flat'});c.zip.setK(k);c.zip.rotation.z=mm*.12*sin(t*31);c.zip.position.y=-.56+mm*.03*sin(t*23)}else c.f(o)};
 // ---------- characters over time
 const gsAt=t=>{[GR,SV].forEach((c,j)=>{if(isHit(c,t)){c.rag((j?svP:grP).map(b=>play(b,t)));return}
  if(t<L.a3.start){const[x,z,r]=GS[j];c.place(x,0,z,r);c.idle(t+j);const tk=t<tZ1+.1;
   zf(c,t,{open:t>L.a1.start+.4&&t<tZ1?.35+.3*sin(t*13+j):0,mood:'smile',brow:.4,wide:t>tZ1?1:0,look:[j?.5:-.5,0]},t>tZ1+.3?1:0);
   if(tk)aim(c.aR,0,-.4,1);return}
  const[x,z,r]=GS2[j];if(t>=tTurn){c.place(x,0,z,PI+(j?.4:-.4));c.idle(t);zf(c,t,{wide:1,brow:1,look:[0,.2]},t>tZ3?1:0);return}
  c.place(x,0,z,r);c.idle(t+j);zf(c,t,{brow:-.4,look:[j?-.4:.4,0]},(t*.7+j)%2<.6?1:0)})};
 const crowdAt=t=>{CR.forEach((c,i)=>{if(isHit(c,t)){c.rag(crP[i].map(b=>play(b,t)));return}const[x,z]=CRP[i];const tn=ss(cl((t-tTurn-.04*i)/.3));c.place(x,0,z,lerp(-x*.05,PI-x*.04,tn));c.idle(t+i*.7);
  const sh=t>=L.c4.start-.05&&t<tZ3+.1;zf(c,t,{open:sh&&!zipped(c,t)?.85:0,wide:t>tTurn?1:0,brow:t>tTurn?1:.2,mood:i%3?'smile':'flat',look:[0,t>tTurn?.3:0],blink:((t+i)%3.3)<.12?1:0},zipped(c,t)&&((t*.8+i*.37)%2.5<.7)?1:0);
  })};
 const kevAt=t=>{K.g.visible=true;if(t<L.a3.start||isHit(K,t)){K.g.visible=false;return}
  if(t<L.a6.start-.05){K.place(4.0,4,-52.4,-.45);K.idle(t);const pr=t<L.a4.start;
   if(pr){aim(K.aL,-.6,1,.3);aim(K.aR,.6,1,.3)}else if(t<tRoll){const k=sin(PI*cl((t-L.a4.start)/(tRoll-L.a4.start)));reach(K,K.aL,[1.4,7.2,-54.2],.8+.2*k);aim(K.aR,.3,-1,.1);K.body.rotation.z=.08*k}else{const k=ss(cl((t-tRoll)/.4));aim(K.aL,-.3-.5*k,.3+.7*k,1);aim(K.aR,.3+.5*k,.3+.7*k,1)}return}
  if(t<L.b1.start-.05){const u=ss(cl((t-L.a6.start+.1)/.55));K.place(KA[0],0,lerp(KA[2]-6,KA[2],u),KAr);if(u<1)K.run(t,2.6,1,0);else{K.idle(t);aim(K.aL,-.3,1,.5);aim(K.aR,.3,1,.5)}
   if(t>=tZ2+.3){aim(K.aR,.35,.25,1);aim(K.aL,-.1,-.6,.3);if(t>=L.a7.start){aim(K.aR,.25,.95,.9)}}return}
  // with Grandma
  if(t<tW0){K.place(KB[0],0,KB[2],KBr);K.idle(t);if(t>=L.b2.start&&t<L.b3.start){const f=sin(t*16);reach(K,K.aR,[KB[0]-.1,4.4+.2*f,KB[2]+.8],.95);reach(K,K.aL,[KB[0],2.4,KB[2]+.9],.6)}
   if(t>=L.b3.start&&t<L.b4.start){K.head.rotation.x=.25;aim(K.aL,-.05,-1,.05);aim(K.aR,.05,-1,.05)}return}
  if(t<tW1){K.place(KB[0],0,KB[2],0);kneel(K);K.body.rotation.x=.35;const n=cl((t-tW0)/(tW1-tW0))*5,i=Math.min(4,Math.floor(n)),f=n-i;reach(K,K.aR,[LX(i)-.3+.6*f,.1,LZ-.3+.5*sin(f*PI*2)],1);aim(K.aL,-.2,-1,.4);return}
  if(t<L.c3.start){K.place(KB[0],0,KB[2],KBr);K.idle(t);if(t>=L.c2.start){aim(K.aL,-.7,.6,.9);aim(K.aR,.7,.6,.9)}return}
  const tn=ss(cl((t-L.c4.start)/.3));K.place(KB[0],0,KB[2],lerp(KBr,PI-.5,tn));K.idle(t);
  if(t<L.c5.start){reach(K,K.aR,[0,6,-20],ss(cl((t-word('c3',1))/.2)))}
  else if(t>=L.c6.start){const ws=L.c6.words,tg=[[-1.2,4,-4.9],[1.4,4,-4.3],[LB[0],3.6,LB[2]]];let j=-1;if(t>=ws[2][1])j=0;if(t>=ws[3][1])j=1;if(t>=ws[5][1])j=2;if(j>=0)reach(K,K.aR,tg[j],1)}};
 const kFinal=t=>{// Kevin and Grandma stuck in the stopped snowball, faces out
  const c0=V(0,RB,BZ1);for(const[c,x]of[[K,-1.25],[GM,1.3]]){const y=4.35,zs=Math.sqrt(RB*RB-x*x-(y-RB)**2);c.place(x,y-4.59,BZ1+zs+.15,x<0?.12:-.12);c.tor.visible=c.lL.visible=c.lR.visible=false;
   const w=sin(t*9+x);aim(c.aL,-.1,-.2,-1);aim(c.aR,.1,-.2,-1)}
  STK.forEach((c,j)=>{const d=V([-.55,.35,.7][j],[.75,.9,.5][j],[.2,-.1,.3][j]).normalize();c.g.visible=true;c.g.quaternion.setFromUnitVectors(V(0,1,0),d.clone().negate());c.g.position.copy(c0).addScaledVector(d,RB+2);c.lL.rotation.x=.4*sin(t*8+j);c.lR.rotation.x=-.4*sin(t*8+j)});
  for(const n of SNC)n.visible=true};
 const SNC=[];for(const x of[-1.25,1.3])for(let i=0;i<7;i++){const a=i/7*2*PI;const s=add(ball(.42,0xf6f9fd,{roughness:.9},12));const y=4.35,zs=Math.sqrt(RB*RB-x*x-(y-RB)**2);s.position.set(x+cos(a)*.95,y-.55+sin(a)*.35,BZ1+zs-.1);SNC.push(s)}
 const grandmaAt=t=>{if(t<L.b1.start-.05||isHit(GM,t))return;const u=ss(cl((t-L.b1.start+.05)/.5));GM.place(lerp(GP[0]+3,GP[0],u),0,GP[2],GPr);if(u<1)GM.run(t,2.2,.6);else GM.idle(t);
  if(t>=tW0&&t<L.c1.start){GM.g.rotation.y=GPr-.25;GM.head.rotation.x=.3}if(t>=L.c3.start){GM.g.rotation.y=lerp(GPr,PI+.4,ss(cl((t-L.c3.start)/.4)))}};
 const lindaAt=t=>{if(isHit(LI,t)){LI.rag(liP.map(b=>play(b,t)));put(bin,play(binB,t));return}bin.visible=true;bin.position.set(LB[0],1.3,LB[2]);bin.quaternion.identity();
  const up=t<L.a5.end+.1?0:ss(cl((t-L.a5.end-.1)/.25));LI.place(LB[0],-2.4+1.5*up,LB[2],t>=tTurn?PI:.35);LI.idle(t);if(up>.5&&t<tZ2+.4){aim(LI.aL,-.5,1,.6);aim(LI.aR,.5,1,.6)}};
 const fridgeAt=t=>{FR.place(FX,-3.5,FZ,t>=tTurn?PI+.5:-.75);FR.reset()};
 const toastAt=t=>{if(isHit(TO,t)){const r=play(toB,t);TO.g.visible=true;TO.g.position.set(r[0],r[1],r[2]);TO.g.quaternion.set(r[3],r[4],r[5],r[6]);TO.g.translateY(-2.0);TO.f({wide:1,brow:1,open:.7});return}
  TO.place(SX,1.0,SZ-1.6,0);TO.idle(t);TO.f({mood:'grit',brow:-.8,look:[.4,0]})};
 const pcsAt=t=>{PCS.forEach((o,i)=>{if(hit.has(o)&&t>=hit.get(o))put(o.m,play(pcB[i],t));else{o.m.visible=true;o.m.position.set(...o.p);o.m.quaternion.identity()}})};
 const duckAt=t=>{const fin=t>=tStop-.2;const p=fin?[5.4,0,BZ1+6.2]:DA,r=fin?-.75:DAr;D.place(p[0],0,p[2],r);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.25,.05,1);aim(D.aR,.3,-1,.2);
  cbM.map=t>=word('b7',2)?CBT[1]:CBT[0];if(t>=L.b7.end-.3&&t<tW0){const w=sin(t*22);aim(D.aR,-.2+.15*w,.1,1)}};
 // ---------- the world in every shot
 const world=(t)=>{street.visible=true;st.light('day',0,0);st.s.fog=new T.Fog(0xe4f2ff,130,320);snowAt(t);
  ON.forEach(o=>o.visible=true);MT.g.visible=true;MT.place(-34,0,-118,.25);MT.reset();MT.f({blink:1,mood:'smile'});
  sbAt(t);pcsAt(t);toastAt(t);lindaAt(t);fridgeAt(t);gsAt(t);crowdAt(t);duckAt(t);lettersAt(t);sprayAt(t);
  if(t>=tStop-.2){kFinal(t)}else{kevAt(t);grandmaAt(t)}};
 // camera occlusion: hide characters between the camera and the target (heads, and ragdoll torsos)
 const cpos=c=>{if(c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor)return c.tor.position.clone();return c.g.position.clone().add(V(0,c===D?3.4:c===FR?4.8:2.8,0))};
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.4){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.5)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={},mm=0)=>zf(K,t,{open:id?m(id,t):0,mood:'flat',brow:0,...f},mm);const gF=(t,id,f={})=>zf(GM,t,{open:id?m(id,t):0,mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const lF=(t,id,f={},mm=0)=>zf(LI,t,{open:id?m(id,t):0,mood:'flat',brow:-.6,...f},mm);
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const cu=(c,t,d=7.6,a=.45,h=4.6,fov=38,keep=[c],sh=0)=>{const p=c.g.position,r=c.g.rotation.y;look([p.x+sin(r+a)*d,h+.35,p.z+cos(r+a)*d],[p.x,h-.25,p.z],fov,sh,t,keep)};
 const tags=(list,t)=>{for(const c of list){if(!c.g.visible||!c.name)continue;const p=c.g.position;if(c.g.position.y<-50)continue;st.tag(c.name,[p.x,p.y+6.6,p.z],{s:40})}};
 const kTag=(s,c='#ff9ad5')=>{const p=K.g.position;st.tag(s,[p.x,6.3,p.z],{s:44,c})};
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/3.2));look([lerp(.4,0,k),lerp(5.6,5.0,k),lerp(20,16.4,k)],[0,lerp(3.6,4.0,k),lerp(-.5,.6,k)],44,0,t,[GR,SV]);
  ov.push(()=>{tags([GR,SV],t);if(t>L.a1.start+.5){bubble('SORRY!',[1.45,7.3,3.2]);bubble('SORRY!',[-1.45,7.3,3.2])}})},
 h1(t){world(t);const k=ss(cl((t-tZ1)/.5));look([0,lerp(5.0,4.8,k),lerp(17.6,15.4,k)],[0,lerp(4.0,4.2,k),3.2],42,0,t,[GR,SV]);
  ov.push(()=>{tags([GR,SV],t);if(t>tZ1+.1)big('ZZZIP!','#e8ecf2',back((t-tZ1-.1)/.12),720,-.1,150)})},
 a2(t){world(t);const k=ss(cl((t-L.a2.start)/1.8));look([lerp(-.6,-.2,k),4.8,lerp(15.6,14.4,k)],[0,4.2,3.2],40,0,t,[GR,SV]);
  ov.push(()=>{tags([GR,SV],t);if(t>word('a2',0)+.3)lab('*MMMF*',[1.7,2.4,-.4],46,'#ff9ad5');if(t>word('a2',5))lab('*MMMF!*',[-1.7,2.4,1.4],46,'#ff9ad5')})},
 a3(t){world(t);kF(t,'a3',{wide:.3,brow:.6,mood:'smile',look:[0,0]});bob(K,'a3',t,.03);const k=ss(cl((t-L.a3.start)/1.8));lampsOff();look([lerp(7.4,6.6,k),lerp(9.2,8.8,k),lerp(-39,-41.5,k)],[lerp(2.2,2.0,k),7.0,-54.4],42,0,t,[K]);
  ov.push(()=>{if(t>word('a3',6))lab('(HUGE)',[0,12.2,-55],46,'#ffffff')})},
 a4(t){world(t);kF(t,'a4',{wide:0,brow:.3,mood:'smile',look:[-.6,.1]});bob(K,'a4',t,.02);lampsOff();look([7.4,8.9,-42.6],[2.4,7.2,-53.8],40,0,t,[K]);
  ov.push(()=>{if(t>L.a4.end&&t<tRoll+.4)lab('*PAT*',[1.6,8.6,-53.6],46,'#ffd92e')})},
 a5(t){world(t);kF(t,'a5',{wide:1,brow:1,mood:'flat',look:[-.6,-.4]});lampsOff();const k=ss(cl((t-L.a5.start)/.6));look([lerp(5.6,5.9,k),8.9,lerp(-45,-44.2,k)],[lerp(3.0,2.2,k),7.6,-52.8],44,0,t,[K]);
  ov.push(()=>{if(t>tRoll)lab('*ROLLING*',[0,hz(zb(t))+2*Rz(zb(t))+1.2,zb(t)],44,'#ff5a4d')})},
 a6(t){world(t);kF(t,'a6',{wide:1,brow:1,mood:'flat',look:[.3,0]});lF(t,'a6',{wide:1,brow:1});look([-2.6,4.9,10.8],[-3.1,3.8,-1.7],42,0,t,[K,LI]);
  ov.push(()=>{if(t>=L.a6.start)lab('(SNOWBALL)',[0,hz(zb(t))+2*Rz(zb(t))+1,zb(t)],38,'#ffffff')})},
 h2(t){world(t);kF(t,null,{wide:1,brow:1,look:[.3,0]},t>tZ2+.3?1:0);lF(t,null,{wide:1,brow:1},t>tZ2+.3?1:0);const k=ss(cl((t-tZ2)/.4));look([lerp(-2.6,-2.9,k),4.8,lerp(10.8,9.2,k)],[-3.1,3.9,-1.7],42,0,t,[K,LI]);
  ov.push(()=>{if(t>tZ2+.1)big('ZZZIP!','#e8ecf2',back((t-tZ2-.1)/.12),720,-.1,150)})},
 a7(t){world(t);kF(t,null,{wide:0,brow:.3,mood:'flat',look:[0,0]},.6);cu(K,t,7.4,.35,4.6);
  ov.push(()=>{if(t>word('a7',2))lab('(THUMBS UP)',[KA[0]+1.0,6.4,KA[2]+.8],38,'#ffffff')})},
 b1(t){world(t);gF(t,'b1',{brow:1,wide:.3,look:[-.4,0]});bob(GM,'b1',t);kF(t,null,{wide:.6,brow:1,look:[.5,0]},1);look([.8,5.4,13.4],[.8,4.1,1.4],40,0,t,[K,GM])},
 b2(t){world(t);gF(t,'b2',{brow:1,wide:.2,look:[-.5,0],mood:'smile'});bob(GM,'b2',t);kF(t,null,{wide:1,brow:1,look:[.5,0]},1);look([1.0,5.2,10.8],[1.4,4.2,1.6],40,0,t,[K,GM]);
  ov.push(()=>{const w=L.b2.words;for(let i=0;i<3;i++)if(t>=w[i][1])lab('NOT HIS NAME',[GP[0]-.6,2.6-i*.6,GP[2]+.8],38,'#ff5a4d')})},
 b3(t){world(t);kF(t,null,{wide:0,brow:-1,mood:'flat',look:[0,-.5]},.3);cu(K,t,7.4,.2,4.4);
  ov.push(()=>{kTag('sweetie');if(t>word('b3',2))lab('(28 YEARS)',[KB[0],1.4,KB[2]+.8],40,'#ffffff')})},
 b4(t){world(t);dF(t,'b4',{look:[-.5,0]});D.body.position.y=.05*m('b4',t);cu(D,t,7.6,.35,4.1)},
 b5(t){world(t);FR.f({open:m('b5',t),mood:'flat',brow:.6,look:[-.6,0]});look([FX-3.2,2.6,FZ+5.8],[FX,1.5,FZ],40,0,t,[FR]);
  ov.push(()=>{lab('(STILL IN A HOLE)',[FX,-.2,FZ+1.6],38,'#ffffff')})},
 b6(t){world(t);if(!isHit(TO,t))TO.f({open:m('b6',t),mood:'flat',brow:.6,look:[.3,0]});const k=ss(cl((t-tA+.15)/.8));lampsOff();look([lerp(SX+2.0,SX+5.0,k),lerp(4.0,8.0,k),lerp(SZ+6.6,SZ+17,k)],[lerp(SX,SX+1.0,k),lerp(3.2,3.4,k),lerp(SZ-1.6,SZ-1,k)],lerp(40,50,k),t>tA&&t<tA+.45?.08:0,t,[TO]);
  ov.push(()=>{if(t>tA+.05)big('FWUMP!','#ffffff',back((t-tA-.05)/.12),700,-.1,150)})},
 b7(t){world(t);if(t<L.b7.end+.05){dF(t,'b7',{look:[-.5,0]});D.body.position.y=.05*m('b7',t);cu(D,t,7.6,.35,4.1);ov.push(()=>{if(t>word('b7',2))lab('(WRITES IT DOWN)',[DA[0],1.6,DA[2]+1.2],36,'#ffffff')});return}
  // Kevin writes his name in the snow
  kF(t,null,{wide:.2,brow:-.8,look:[0,-1]},0);look([KB[0]-.4,4.6,KB[2]+9.2],[KB[0]-.4,1.9,KB[2]+1.2],44,0,t,[K])},
 c1(t){world(t);gF(t,'c1',{brow:.6,look:[-.6,-.1],mood:'smile'});bob(GM,'c1',t);const uz=t>=tUz;kF(t,null,{wide:uz?1:.4,brow:uz?1:-.6,look:[.5,0],open:uz?.4:0},0);
  const k=ss(cl((t-tUz+.2)/.5));look([lerp(.6,.4,k),lerp(5.6,5.1,k),lerp(13.2,10.8,k)],[lerp(.8,.6,k),lerp(3.6,4.2,k),1.4],40,0,t,[K,GM]);
  ov.push(()=>{if(t>=tUz&&t<tUz+1.2)big('UNZIP!','#7ef0b0',back((t-tUz)/.12),660,-.1,140)})},
 c2(t){world(t);kF(t,'c2',{wide:1,brow:1,mood:'grit',look:[.5,0]});bob(K,'c2',t,.04);cu(K,t,7.4,.5,4.6,38,[K],.03)},
 c3(t){world(t);kF(t,'c3',{wide:1,brow:1,mood:'flat',look:[0,.3]});bob(K,'c3',t,.04);const k=ss(cl((t-L.c3.start)/.5));lampsOff();look([lerp(KB[0]+2.0,KB[0]+3.6,k),5.2,lerp(KB[2]+7.4,KB[2]+6.4,k)],[KB[0]-.2,4.3,KB[2]],42,0,t,[K])},
 c4(t){world(t);lampsOff();GM.g.visible=false;CR[2].g.visible=false;look([0,12.6,-17.6],[0,2.8,-4.4],44,.02,t,[...CR,GR,SV,LI]);
  ov.push(()=>{if(t>L.c4.start+.1)tags(CR.slice(0,5),t)})},
 h3(t){world(t);lampsOff();GM.g.visible=false;const k=ss(cl((t-tZ3)/.6));look([0,lerp(12.6,11.6,k),lerp(-17.6,-16.6,k)],[0,lerp(2.8,3.0,k),-4.4],lerp(44,40,k),0,t,[...CR,GR,SV,LI]);CR[2].g.visible=false;
  ov.push(()=>{if(t>tZ3+.05)big('ZZZIP x2,418!','#e8ecf2',back((t-tZ3-.05)/.12),640,-.1,130)})},
 c5(t){world(t);dF(t,'c5',{look:[-.5,0]});D.body.position.y=.05*m('c5',t);cu(D,t,7.6,.35,4.1)},
 c6(t){world(t);lampsOff();if(t<L.c6.end+.05){kF(t,'c6',{wide:.5,brow:.5,mood:'smile',look:[0,0]});bob(K,'c6',t,.03);look([3.0,8.6,-10.6],[-.6,3.6,-1.0],46,0,t,[K]);{const A=V(3.0,8.6,-10.6);for(const c of C)if(c!==K&&cpos(c).distanceTo(A)<6)c.g.visible=false}ov.push(()=>{tags([...CR,LI,GR,SV].filter(c=>!isHit(c,t)),t)});return}
  // the snowball rolls up the whole town
  const u=ss(cl((t-tB0)/1.9));GM.g.visible=true;st.look([lerp(8.6,8.8,u),lerp(6.2,9.6,u),lerp(6.5,25,u)],[lerp(0,0,u),lerp(2.6,3.6,u),lerp(-4,BZ1-1,u)],48,t>tB0+.3&&t<tB0+1.2?.07:0,t);
  ov.push(()=>{if(t>tB0+.3)big('SPLOOF!','#ffffff',back((t-tB0-.3)/.12),640,-.1,170)})},
 c7(t){world(t);lampsOff();K.f({open:zipped(K,t)?0:m('c7',t)*.6,wide:.6,brow:.4,mood:'flat'});zf(K,t,{wide:.6,brow:.4,open:m('c7',t)*.6},t>tZ4+.2?1:0);zf(GM,t,{wide:.3,brow:.6,open:m('c7',t)*.6,mood:'smile'},t>tZ4+.3?1:0);
  look([0,4.9,BZ1+RB+8.4],[0,4.3,BZ1+RB-.2],44,0,t,[K,GM]);ov.push(()=>{if(t>tZ4+.1)big('ZZZIP!','#e8ecf2',back((t-tZ4-.1)/.12),720,-.1,150);lab('*SHIVER*',[0,2.4,BZ1+RB+.6],38,'#a9e2ff')})},
 c8(t){world(t);lampsOff();dF(t,'c8',{look:[-.6,0]});zf(K,t,{wide:.6},.8);zf(GM,t,{mood:'smile'},.5);D.body.position.y=.05*m('c8',t);cu(D,t,7.8,.55,4.1,38,[D])}};
 shot.c6b=shot.c6;
 // ---------- the board: the snowball vs what's going on
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5',Wt='#ffffff';
 const left=t=>{if(t<tRoll)return['SNOWBALL','PARKED',Wt];if(t>=tStop)return['SNOWBALL','IT\'S US NOW',P_];const d=(-7.6-front(t))*3.2;if(d<=0)return['SNOWBALL','HERE!',R_];return['SNOWBALL IS',Math.round(d)+' FT AWAY',d<40?R_:Y]};
 const right=t=>{if(t<tZ1)return['GREG2 & STEVE SAID','"SORRY!"',Y];if(t<L.a2.start)return['GREG2 & STEVE','ZIPPED',R_];if(t<L.a3.start)return['UNZIP THEM BY','THEIR NAME',Y];
  if(t<L.a4.start)return['KEVIN BUILT','BIGGEST EVER',G_];if(t<tRoll)return['SNOWBALL IS','A GOOD GIRL',G_];if(t<L.a6.start)return['SNOWBALL IS','NOT STAYING',R_];if(t<tZ2)return['KEVIN & LINDA SAID','"LOOK OUT!"',Y];
  if(t<L.a7.start)return['KEVIN IS','JINXED',R_];if(t<L.b1.start)return['KEVIN\'S NAME','EVERYBODY KNOWS',G_];
  if(t<L.b3.start){const w=L.b2.words;const n=[L.b1.words[0][1],L.b1.words[3][1],w[0][1],w[1][1],w[2][1]].filter(x=>t>=x).length;return['GRANDMA SAID',['...','SWEETIE','SWEETIE','HONEY-BUN','SUGAR-PLUM','PUMPKIN'][n],P_]}
  if(t<L.b4.start)return['KEVIN\'S NAME SAID','0 (EVER)',R_];if(t<L.b5.start)return['WHO IS HE?','???',Y];if(t<L.b6.start)return['NAME GUESS','KEITH? NOPE',R_];if(t<tA)return['NAME GUESS','GAVIN? NOPE',R_];if(t<L.b7.start)return['THE BAKERY','FLAT',R_];
  if(t<tW0)return['OFFICIAL NAME','KEBAB',Y];if(t<L.c1.start)return['KEVIN WROTE',['K','KE','KEV','KEVI','KEVIN'][Math.min(4,Math.floor(cl((t-tW0)/(tW1-tW0))*5.3))],Wt];if(t<tUz)return['GRANDMA READS','KEVIN',Y];
  if(t<word('c1',7))return['KEVIN IS','UNZIPPED!',G_];if(t<L.c3.start)return['GRANDMA KNEW','ALL ALONG',P_];if(t<L.c4.start)return['KEVIN SAYS','"LOOK!"',Y];if(t<tZ3)return['THE TOWN SAYS','"SNOWBALL!"',Y];
  if(t<L.c5.start)return['JINXED','2,418',R_];if(t<L.c6.start)return['NAMES NEEDED','2,418',Y];if(t<tB0)return['NAMES KEVIN KNOWS','0',R_];if(t<L.c7.start)return['THE TOWN','ROLLED UP',R_];if(t<tZ4)return['KEVIN & GRANDMA','"BRR."',Y];
  if(t<L.c8.start)return['KEVIN & GRANDMA','JINXED',R_];return['KEVIN\'S NAME','KEBAB',P_]};
 const chg=[tZ1,L.a2.start,L.a3.start,L.a4.start,tRoll,L.a6.start,tZ2,L.a7.start,L.b1.start,L.b3.start,L.b4.start,L.b5.start,L.b6.start,tA,L.b7.start,tW0,L.c1.start,tUz,word('c1',7),L.c3.start,L.c4.start,tZ3,L.c5.start,L.c6.start,tB0,L.c7.start,tZ4,L.c8.start];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:0});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
