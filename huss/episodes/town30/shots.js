import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town30: In this town, if you say Happy New Year too early, the clock goes back an hour.
// New Year's Eve, night, under the town clock. Greg2 says it two seconds early: the cuckoo shoots out on a spring and boots him across the
// street (physics A), the hands spin back an hour. Kevin needs 2026 to be OVER (his list: a hole, a fire, a milk carton). Duck: one minute to
// midnight, nobody say it. Grandma, in her nightcap: "way past my bedtime. Happy New..." Kevin's hand over her mouth: "NOPE!" (*MMF MMF MMF*).
// Duck: "That still counts, Kevin." HUSS: the cuckoo's spring stretches across the whole town and boots her into a snowbank. "Wheee! Do it
// AGAIN!" Kevin: "Another HOUR of this fucking year? No way." He rides the minute hand round. Linda: "That's CHEATING!" "It's daylight SAVING!"
// BONG, midnight. The town: "HAPPY NEW YEAR!" "Bye-bye, 2026!" Duck: "Kebab. My watch says eleven fifty-nine." HUSS: 2,418 cuckoos, the
// hands spin back 2,418 hours like a propeller, Kevin is flung over the town, the gust flattens the crowd (physics B), night turns to day and
// snow to autumn leaves. "Why are there LEAVES?" "It's September." "I made 2026 a hundred fucking days LONGER." Grandma: "Ooh, September!
// Happy New Year, sweetie!" Cuckoo. (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tC1=word('a1',10)-.14,tH1=tC1+.12;// the cuckoo boots Greg2 on "EARLY"
 const tBk1=word('a1',12);// the clock goes back an hour
 const tMM=L.b2.end+.12;// *MMF MMF MMF*
 const tC2=L.h2.start-.08,tH2=tC2+.12;// the cuckoo boots Grandma
 const tR0=L.c2.start-.05,tR1=L.c2.end+.02;// Kevin rides the minute hand round
 const tCheer=L.c3.start;
 const tBk3=L.h3.start-.05,TS=2.4;// the hands spin back 2,418 hours
 const tFl=tBk3+.32,TF=1.25,tLand=tFl+TF;// Kevin flung
 const tSep=tBk3+.95;// night -> September
 const tFwL=tBk3+1.15,tFwB=tFwL+.85;// the big firework goes up and bursts
 const tSit=L.c6.start-.05;
 const tC4=L.c9.end+.05;// the final cuckoo
 // ---------- layout
 const CC=V(0,17,-13.45);// clock centre (face at z=-13.9)
 const DOOR=V(0,10.7,-13.6);
 const KP=[-1.3,0,6.0],KPr=.25,KL=[.2,0,6.45];// Kevin, and where he lunges to
 const GP=[1.6,0,6.9],GPr=-.35;
 const SBK=[6.0,0,11.0];// Grandma's snowbank
 const LP=[-1.3,0,8.9];// Kevin's leaf pile
 const DA=[6.4,0,4.0],DAr=-.85;
 const LB=[-6.8,0,-.5];// Linda's bin
 const GRP=[0,0,2.0],GRL=[-5.0,0,8.2];
 const CRP=[[-5.4,-3.0],[-3.2,-2.2],[-1.0,-3.6],[1.2,-2.6],[3.4,-3.3],[5.5,-2.0],[-4.4,.3],[-2.2,-.2],[2.3,0],[4.6,.6]];
 const BO=[6.3,0,-9.8];// THE BIG ONE
 // ---------- the clock: board time (seconds since 00:00 on 31 Dec) and the hands
 const ff=x=>x*x*(3-2*x);
 const F=3600-55.5-L.a4.start;
 const clk0=t=>86400-4.5+t-3600*ff(cl((t-tBk1)/.7))+F*ff(cl((t-L.a2.start)/(L.a4.start-L.a2.start)))-3600*ff(cl((t-tH2-.05)/.7));
 const GR_=86400-clk0(tR1);
 const clk=t=>t<tR0?clk0(t):t<tR1?clk0(t)+GR_*ff(cl((t-tR0)/(tR1-tR0))):86400;
 const ang=t=>{const c=clk(Math.min(t,tBk3));let mA=(c%3600)/3600*2*PI,hA=(c%43200)/43200*2*PI;if(t>tBk3){const u=cl((t-tBk3)/TS),e=u<.5?2*u*u:1-2*(1-u)*(1-u);mA-=2*PI*30*e;hA-=2*PI*2.5*e}if(t>tC4){const e=ff(cl((t-tC4)/.6));mA-=2*PI*e;hA-=2*PI/12*e}return[mA,hA]};
 const tipAt=t=>{const[a]=ang(t);return V(CC.x+3.75*sin(a),CC.y+3.75*cos(a),CC.z+.55)};
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),LI=mk(2);
 const CI=[0,1,3,4,5,6,7,9,10,11],CR=CI.map(i=>mk(i));
 // party hats
 const HC=[0xff6fa8,0xffd92e,0x3a7bd5,0x1fb36b,0xff8a1f,0x8e44ad];
 [...CR,GR].forEach((c,i)=>{const h=G(at(cyl(.03,.48,1.1,HC[i%6],16),0,0,0),at(ball(.16,0xffffff),0,.6,0));h.position.set(.15,1.95,0);h.rotation.z=-.18;c.head.add(h)});
 // Kevin: LIVES HERE stamp, sweater of Grandma's face (town22-29)
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});K.tor.add(kMark);
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),new T.MeshStandardMaterial({map:swTex,roughness:.9}));f.position.z=.57;kSW.add(f)}K.tor.add(kSW);kMark.position.set(0,-.62,.62);kMark.scale.setScalar(.7);
 [K.aL,K.aR].forEach(a=>a.add(at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0)));
 // Grandma: nightcap and a mug of cocoa
 {const nc=G(at(cyl(.04,.78,1.5,0xff8fb3,18),0,0,0),at(ball(.24,0xffffff),0,.8,0),at(cyl(.8,.8,.22,0xffffff,18),0,-.72,0));nc.position.set(-.1,1.95,-.05);nc.rotation.z=.5;GM.head.add(nc)}
 const mug=G(at(cyl(.34,.3,.62,0x3a7bd5,18),0,0,0),at(cyl(.29,.29,.04,0x6b3a1e,18),0,.3,0),at(new T.Mesh(new T.TorusGeometry(.18,.06,8,14),W.mat(0x3a7bd5)),.36,0,0,0,0,0));mug.position.set(0,-1.95,.35);GM.aR.add(mug);
 // the duck: NEW YEAR POLICE, wristwatch
 {const s=sign('NEW YEAR\nPOLICE',1.5,.62,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,2.45,.68);D.body.add(s)}
 const watch=G(box(1.0,.3,1.0,0x15151c,.06),at(box(.56,.06,.56,0xffffff,.03),0,.0,.52,PI/2,0,0));watch.position.set(0,-1.15,0);D.aL.add(watch);
 // ---------- set: snowy street at night (town18-29), which turns into September
 const street=W.bigTown();const grassMat=street.children[1].material;
 const sn=W.studTex('#eef2fa','#cdd6e6','#ffffff');sn.repeat.set(110,170);const snowMat=new T.MeshStandardMaterial({map:sn,roughness:.9});
 const daySky=street.children[0].material;
 const nightSky=new T.MeshBasicMaterial({side:2,fog:false,map:canvasTex(1024,512,x=>{const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#05081c');g.addColorStop(.36,'#121a44');g.addColorStop(.52,'#283670');g.addColorStop(1,'#283670');x.fillStyle=g;x.fillRect(0,0,1024,512);const r=rng(41);for(let i=0;i<420;i++){x.fillStyle=`rgba(255,255,255,${.4+.6*r()})`;const s=r()<.1?2.4:1.2;x.fillRect(r()*1024,r()*240,s,s)}})});
 const CLOUDS=[];street.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissiveIntensity==.4)CLOUDS.push(o)});
 const ROOF=[];const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];const r=at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0);s.add(r);ROOF.push(r)}
 for(const q of street.houses?[]:[]){}
 const LEAF1=W.mat(0x2f9a48),LEAF2=W.mat(0x3aad55);
 const LAMPS=[];street.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-6.5)<.01)LAMPS.push(o)});street.traverse(o=>{if(o.isMesh&&o.geometry.parameters&&Math.abs((o.geometry.parameters.width||0)-2)<.01&&Math.abs((o.geometry.parameters.height||0)-.2)<.01)LAMPS.push(o)});
 const lampsOff=()=>LAMPS.forEach(o=>o.visible=false),lampsOn=()=>LAMPS.forEach(o=>o.visible=true);
 const moon=on(ball(5,0xfff6d8,{emissive:0xfff6d8,emissiveIntensity:1},24));moon.position.set(-38,62,-150);moon.castShadow=false;
 // ---------- the town clock tower
 const brick=W.studTex('#b8644a','#9a4e38','#cf7a5c');brick.repeat.set(3,8);
 const tower=on(G(at(new T.Mesh(new T.BoxGeometry(9.4,24,6.4),new T.MeshStandardMaterial({map:brick,roughness:.85})),0,12,-17.2)));
 tower.add(at(box(10.4,.6,7.4,0xe8dcc8,.05),0,24.2,-17.2),at(cyl(.2,7.0,6,0x2f3d6e,4),0,27.6,-17.2,0,PI/4,0),at(box(10.2,.8,7.2,0xe8dcc8,.05),0,.4,-17.2));
 const towerSnow=G(at(cyl(.2,4.6,3.6,0xf6f8fc,4,{roughness:.9}),0,28.9,-17.2,0,PI/4,0),at(box(10.5,.5,7.5,SNOW,.2),0,24.7,-17.2));tower.add(towerSnow);
 const faceTex=canvasTex(512,512,x=>{x.fillStyle='#fff8e6';x.beginPath();x.arc(256,256,256,0,7);x.fill();x.fillStyle='#15151c';x.font='900 66px Inter';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++){const a=i/12*2*PI;x.fillText(String(i),256+196*sin(a),256-196*cos(a))}for(let i=0;i<60;i++){const a=i/60*2*PI;x.fillRect(256+238*sin(a)-3,256-238*cos(a)-3,6,6)}});
 {const fc=new T.Mesh(new T.CircleGeometry(4.2,48),new T.MeshStandardMaterial({map:faceTex,roughness:.6,emissive:0xfff2c8,emissiveIntensity:.35,emissiveMap:faceTex}));fc.position.set(CC.x,CC.y,-13.94);tower.add(fc);const rim=new T.Mesh(new T.TorusGeometry(4.3,.28,12,48),W.mat(0xe2b04a,{metalness:.5,roughness:.3}));rim.position.set(CC.x,CC.y,-13.9);tower.add(rim,at(ball(.42,0x15151c),CC.x,CC.y,-13.6))}
 const mH=G(at(box(.48,4.3,.18,0x15151c,.06),0,1.75,0),at(box(.8,.8,.2,0x15151c,.06),0,3.7,0,0,0,PI/4));mH.position.copy(CC);mH.position.z=-13.75;tower.add(mH);
 const hH=G(at(box(.7,2.8,.2,0x2a2f3c,.08),0,1.1,0));hH.position.copy(CC);hH.position.z=-13.8;tower.add(hH);
 {const s=sign('TOWN CLOCK\n(ALWAYS RIGHT)',5.6,1.5,{bg:'#e8dcc8',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,22.3,-13.9);tower.add(s)}
 {const s=sign('HAPPY NEW YEAR (NOT YET)',8.6,1.25,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:100});s.position.set(0,5.6,-13.9);tower.add(s)}
 // cuckoo house and doors
 tower.add(at(box(3.2,3.0,.5,0x7a4a26,.06),0,10.7,-13.9));{const rf=G(at(box(2.3,.32,.7,0x5a3018,.05),-.9,12.55,-13.75,0,0,.6),at(box(2.3,.32,.7,0x5a3018,.05),.9,12.55,-13.75,0,0,-.6));tower.add(rf)}
 tower.add(at(box(2.1,2.1,.2,0x15151c,.03),0,10.6,-13.68));
 const dL=G(at(box(1.05,2.1,.14,0xc98a4e,.04),.52,0,0)),dR=G(at(box(1.05,2.1,.14,0xc98a4e,.04),-.52,0,0));dL.position.set(-1.05,10.6,-13.55);dR.position.set(1.05,10.6,-13.55);tower.add(dL,dR);
 const bird=add(G(at(ball(.85,0x3a7bd5,null,20),0,0,0),at(ball(.6,0x4f8ff0,null,20),0,.95,.2),at(box(.6,.22,.5,0xff8a1f,.08),0,.9,.85),at(box(.5,.12,.4,0xff7a0f,.05),0,.72,.8),at(box(.3,.9,.5,0xe23a4e,.08),0,1.45,-.1),at(box(1.3,.25,.7,0x2c5fb0,.08),-.75,0,-.1,0,0,.6),at(box(1.3,.25,.7,0x2c5fb0,.08),.75,0,-.1,0,0,-.6)));
 {const f=W.face(.55,{gap:.3});f.position.set(0,1.12,.66);bird.add(f);bird.f=f}
 const NR=60,ringG=new T.TorusGeometry(.42,.07,6,14),rings=new T.InstancedMesh(ringG,W.mat(0xc9d0da,{metalness:.6,roughness:.3}),NR);rings.frustumCulled=false;add(rings);
 // cuckoo events: [start, target, hold]
 const CK=[[tC1,[GRP[0],4.6,GRP[2]-.8],.12],[tC2,[GP[0],4.7,GP[2]-.6],.12]];
 for(let i=0;i<4;i++)CK.push([L.h3.hits[i]-.06,[(i%2?2.5:-2.5),5.2+i*.4,-5.5+i*.6],.03]);
 CK.push([tC4,[0,9.4,-2],.5]);
 const ckAt=t=>{let ext=0,tg=null;for(const[a,p,hold]of CK){const u=t-a;if(u<0||u>.12+hold+.4)continue;const e=u<.12?back(u/.12):u<.12+hold?1:1-ss((u-.12-hold)/.4);if(e>ext){ext=e;tg=p}}
  const dOpen=ext>0?1:0;dL.rotation.y=-1.7*cl(ext*3);dR.rotation.y=1.7*cl(ext*3);
  if(!tg||ext<.01){bird.visible=false;rings.visible=false;return}
  const A=DOOR.clone().add(V(0,0,.6)),B=V(...tg),p=A.clone().lerp(B,ext);bird.visible=true;bird.position.copy(p);const dir=B.clone().sub(A).normalize();bird.lookAt(p.clone().add(V(dir.x,0,Math.max(.3,dir.z))));bird.f.set({open:.8,wide:1,brow:-1,mood:'flat'});
  rings.visible=true;const q=new T.Quaternion().setFromUnitVectors(V(0,0,1),p.clone().sub(A).normalize()),Mx=new T.Matrix4();for(let i=0;i<NR;i++){const r=A.clone().lerp(p,(i+.5)/NR);Mx.compose(r,q,V(1,1,1));rings.setMatrixAt(i,Mx)}rings.instanceMatrix.needsUpdate=true};
 // signs
 {const s=on(sign('SAID IT EARLY?\n= HUSS! (CUCKOO)',3.0,1.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s.position.set(7.7,4.1,-6.5);s.rotation.y=-.45}
 {const s=on(sign('COUNTDOWN STARTS\nAT 10 (NOT 11) (STEVE)',3.0,1.3,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70,post:true}));s.position.set(-7.7,4.0,-8.5);s.rotation.y=.45}
 // THE BIG ONE
 const fw=on(G(at(cyl(.75,.75,3.6,0xd11f33,20),0,0,0),at(cyl(.02,.8,1.4,0xffd92e,20),0,2.5,0),at(cyl(.78,.78,.4,0xffffff,20),0,.9,0),at(cyl(.78,.78,.4,0xffffff,20),0,-.9,0)));
 const fwStand=on(G(at(box(2.4,.4,2.4,0x5a3a22,.05),0,.2,0)));fwStand.position.set(BO[0],0,BO[2]);
 {const s=on(sign('THE BIG ONE\n(MIDNIGHT ONLY)',2.6,1.2,{bg:'#15151c',fg:'#ffd92e',border:'#ffd92e',size:80,post:true}));s.position.set(BO[0]-1.8,3.9,BO[2]+1.6);s.rotation.y=-.35}
 const fwAt=t=>{let y=2.2,x=BO[0],z=BO[2];if(t>tFwL){const u=Math.min(1,(t-tFwL)/.85);y=2.2+46*u*u;x=BO[0]-3*u;z=BO[2]-4*u}fw.position.set(x,y,z);fw.visible=t<tFwB};
 const NFS=24,spark=new T.InstancedMesh(new T.SphereGeometry(.09,6,4),new T.MeshBasicMaterial({color:0xffe08a}),NFS);spark.frustumCulled=false;on(spark);const SPR=rng(5);
 const sparkAt=t=>{const live=t>tCheer+.3&&t<tFwL;for(let i=0;i<NFS;i++){const ph=(t*2.5+i/NFS)%1;const a=i*2.4;const b=live?V(BO[0]+.9+cos(a)*ph*.9,.4+ph*1.2,BO[2]+.9+sin(a)*ph*.9):V(0,-50,0);const Mx=new T.Matrix4().makeTranslation(b.x,b.y,b.z);spark.setMatrixAt(i,Mx)}spark.instanceMatrix.needsUpdate=true};
 const NB=160,burst=new T.InstancedMesh(new T.SphereGeometry(.5,8,6),new T.MeshBasicMaterial({color:0xffffff}),NB);burst.frustumCulled=false;on(burst);{const BC=[0xff5a8a,0xffd92e,0x7ef0b0,0x6fb4ff];const c=new T.Color();for(let i=0;i<NB;i++){c.setHex(BC[i%4]);burst.setColorAt(i,c)}}
 const BR=rng(9),BD=Array.from({length:NB},()=>{const u=BR()*2-1,a=BR()*2*PI,r=Math.sqrt(1-u*u);return[r*cos(a),u,r*sin(a),.8+.4*BR()]});
 const burstAt=t=>{const u=t-tFwB;const P0=V(BO[0]-3,48.2,BO[2]-4);const Mx=new T.Matrix4();for(let i=0;i<NB;i++){const[dx,dy,dz,s]=BD[i];let p=V(0,-80,0),k=0;if(u>0&&u<2.6){const r=16*s*(1-Math.exp(-u*3));p=P0.clone().add(V(dx*r,dy*r-3*u*u,dz*r));k=1-u/2.6}Mx.compose(p,new T.Quaternion(),V(k,k,k));burst.setMatrixAt(i,Mx)}burst.instanceMatrix.needsUpdate=true};
 // string lights across the street
 const NL=3,LPB=26,bulbs=new T.InstancedMesh(new T.SphereGeometry(.17,8,6),new T.MeshBasicMaterial({color:0xffffff}),NL*LPB);bulbs.frustumCulled=false;on(bulbs);
 {const c=new T.Color(),Mx=new T.Matrix4(),BC=[0xff5a5a,0xffd92e,0x7ef0b0,0x6fb4ff,0xff9ad5];let k=0;for(const z of[-6.5,1.5,9.5])for(let i=0;i<LPB;i++){const u=i/(LPB-1),x=-8.6+17.2*u,y=10.2-2.0*sin(PI*u);Mx.makeTranslation(x,y,z);bulbs.setMatrixAt(k,Mx);c.setHex(BC[k%5]);bulbs.setColorAt(k,c);k++}}
 for(const z of[-6.5,1.5,9.5])for(const s of[-1,1])on(at(cyl(.12,.12,10.4,0x2a2f3c,8),s*8.6,5.2,z));
 // Linda's bin
 const bin=on(G(cyl(1.25,1.1,2.6,0x8a94a6,24,{metalness:.3,roughness:.4}),at(cyl(1.32,1.32,.14,0x6a7488,24,{metalness:.3}),0,1.32,0),at(sign('TRASH',1.3,.42,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:120}),0,.2,1.22)));bin.position.set(LB[0],1.3,LB[2]);
 // Grandma's snowbank, leaf piles (September)
 const sbk=add(G(at(ball(2.2,0xf6f8fc,{roughness:.9},20),0,0,0),at(ball(1.3,0xffffff,{roughness:.9},16),1.4,.2,.6),at(ball(1.2,0xf2f5fa,{roughness:.9},16),-1.5,.1,.3)));sbk.scale.set(1,.55,1);sbk.position.set(SBK[0],0,SBK[2]);
 const LCOL=[0xe8742a,0xd9481c,0xf2b92c,0xb5451c];
 const pile=(x,z,r)=>{const g=add(G());const R_=rng(Math.round(x*7+z*13+50));const b=ball(r,0xd8642a,{roughness:1},18);b.scale.y=.42;g.add(b);for(let i=0;i<60;i++){const a=R_()*2*PI,rr=r*Math.sqrt(R_()),y=.42*Math.sqrt(Math.max(0,r*r-rr*rr));const l=box(.42,.05,.3,LCOL[i%4],.02,{roughness:1});l.position.set(cos(a)*rr,y+.02,sin(a)*rr);l.rotation.set(R_()*.6,R_()*6,R_()*.6);g.add(l)}g.position.set(x,0,z);return g};
 const PILES=[pile(LP[0],LP[2],2.6),pile(5.6,9.0,1.8),pile(-6.4,-3.0,1.6),pile(3.0,-9.0,1.7)];
 // Kevin's list (a3)
 const lT=(lines,h)=>canvasTex(256,h,x=>{x.fillStyle='#fffdf2';x.fillRect(0,0,256,h);x.fillStyle='#d9d2c0';for(let y=40;y<h;y+=46)x.fillRect(10,y,236,2);x.fillStyle='#15151c';x.textAlign='center';lines.forEach(([s,y,sz,c])=>{x.font=`900 ${sz}px Inter`;x.fillStyle=c||'#15151c';x.fillText(s,128,y)})});
 const topT=lT([['MY 2026',62,50,'#d11f33'],['1. MOUNTAIN',130,30],['SAT ON HOUSE',166,30],['2. HOUSE: GONE',230,30]],300);
 const gT=lT([['3. LIVED IN',60,34],['A FIRE',100,34,'#d11f33'],['4. FIRED',170,34],['5. LIVED IN',240,34],['A HOLE',280,34,'#d11f33'],['6. LIVED IN',350,34],['A MILK CARTON',390,30,'#d11f33'],['7. NAME:',460,34],['KEBAB',500,40,'#d11f33'],['8. ...',570,34]],620);
 const scrTop=add(new T.Mesh(new T.PlaneGeometry(1.5,1.75),new T.MeshStandardMaterial({map:topT,roughness:.9,side:2})));
 const gGeo=new T.PlaneGeometry(1.5,1);gGeo.translate(0,-.5,0);const scrG=add(new T.Mesh(gGeo,new T.MeshStandardMaterial({map:gT,roughness:.9,side:2})));
 const scrollAt=t=>{if(t<L.a3.start-.05||t>=L.a4.start-.05)return;const u=ss(cl((t-L.a3.start)/1.6));scrTop.visible=scrG.visible=true;scrTop.position.set(KP[0]+.15,1.55,KP[2]+1.15);scrTop.rotation.set(-.12,.2,0);
  const Lg=.2+4.6*u;scrG.position.set(KP[0]+.35,.05,KP[2]+1.45);scrG.rotation.set(-PI/2,0,-.12);scrG.scale.set(1,Lg/1,1);gT.repeat.set(1,cl(Lg/4.8,.05,1));gT.offset.set(0,1-cl(Lg/4.8,.05,1))};
 // snow / leaves
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const NLF=160,leaves=new T.InstancedMesh(new T.BoxGeometry(.34,.03,.24),W.mat(0xffffff,{roughness:1}),NLF);leaves.frustumCulled=false;on(leaves);{const c=new T.Color();for(let i=0;i<NLF;i++){c.setHex(LCOL[i%4]);leaves.setColorAt(i,c)}}
 const fallAt=(t,day)=>{snow.visible=!day;leaves.visible=day;const QQ=new T.Quaternion(),E=new T.Euler();
  if(!day){SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true}
  else{for(let i=0;i<NLF;i++){const[x,y,z,v,p]=SD[i];E.set(t*2+p,t*1.3+p,t*.7);QQ.setFromEuler(E);SM.compose(V(x+.8*sin(t*1.1+p),((y-t*v*.7)%18+18)%18,z*.6+4),QQ,V(1,1,1));leaves.setMatrixAt(i,SM)}leaves.instanceMatrix.needsUpdate=true}};
 // ---------- physics
 const S=new Sim(RAPIER,.55),R=rng(31);
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,90).setTranslation(s*11.4,6,-10));
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(4.7,12,3.2).setTranslation(0,12,-17.2));
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 let pk_=0;const park=(g=0x0002FFFD)=>{const x=40+12*(pk_++);const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(g);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w,ry=0)=>{const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),ry);Pp.forEach((b,i)=>{const o=V(...OFF[i]).applyQuaternion(q);b.setTranslation({x:f[0]+o.x,y:f[1]+o.y,z:f[2]+o.z},true);b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const crP=CR.map(()=>park()),grP=park(),kP=park(0x0008FFFD);
 const hit=new Map();const HIT=(k,t)=>{if(!hit.has(k))hit.set(k,t)};
 const tipF=tipAt(tFl);const k0=[tipF.x,tipF.y-6.0,tipF.z+.3];
 const tG=i=>L.h3.hits[0]+.1+.045*i;
 S.run(TM.dur+.3,t=>{
  if(t>=tH1&&!hit.has(GR)){HIT(GR,t);const T_=1.05;tele(grP,[GRP[0],.4,GRP[2]],{x:(GRL[0]-GRP[0])/T_,y:(.6-.4)/T_+14*T_,z:(GRL[2]-GRP[2])/T_},{x:4,y:1.5,z:3})}
  CR.forEach((c,i)=>{if(hit.has(c)||t<tG(i))return;HIT(c,t);const[x,z]=CRP[i];tele(crP[i],[x,.4,z],{x:(R()-.5)*4,y:5+3*R(),z:5+3*R()},{x:5+3*R(),y:(R()-.5)*3,z:(R()-.5)*3},PI)});
  if(t>=tFl&&!hit.has(K)){HIT(K,t);tele(kP,k0,{x:(LP[0]-k0[0])/TF,y:(1.4-k0[1])/TF+14*TF,z:(LP[2]-k0[2])/TF},{x:3,y:2,z:-4})}
  if(hit.has(K)&&!S.kk&&t>tFl+TF*.8){S.kk=1;kP.forEach(b=>{b.setLinearDamping(3.5);b.setAngularDamping(3)})}
  for(const[c,Pp]of[[GR,grP],...CR.map((c,i)=>[c,crP[i]])]){if(hit.has(c)&&!c.dmp&&t>hit.get(c)+.6){c.dmp=1;Pp.forEach(b=>{b.setLinearDamping(1.2);b.setAngularDamping(1.5)})}}});
 const isHit=(k,t)=>hit.has(k)&&t>=hit.get(k);
 // ---------- helpers
 const C=[K,GM,D,GR,LI,...CR];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;lampsOn()};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const bubble=(s,p,size=60)=>{const[X0,Y0,z]=scr(p);if(z>1)return;const x=st.x;x.save();x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+60,h=size+44;const X=Math.max(w/2+20,Math.min(st.W-w/2-20,X0)),Y=Math.max(380,Math.min(1250,Y0));x.fillStyle='#ffffff';x.strokeStyle='#15151c';x.lineWidth=7;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,30);x.fill();x.stroke();x.beginPath();x.moveTo(X-20,Y+h/2-3);x.lineTo(X+5,Y+h/2+34);x.lineTo(X+24,Y+h/2-3);x.fill();x.stroke();x.fillStyle='#15151c';x.textAlign='center';x.textBaseline='middle';x.fillText(s,X,Y+3);x.restore()};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const sitPose=c=>{c.lL.rotation.x=-1.45;c.lR.rotation.x=-1.45};
 // ---------- characters over time
 const gregAt=t=>{if(isHit(GR,t)){GR.rag(grP.map(b=>play(b,t)));return}GR.place(GRP[0],0,GRP[2],0);GR.idle(t);GR.f({open:.4+.3*sin(t*13),mood:'smile',brow:.5,wide:.4});aim(GR.aL,-.4,1,.3);aim(GR.aR,.5,1,.2)};
 const crowdAt=t=>{CR.forEach((c,i)=>{if(isHit(c,t)){c.rag(crP[i].map(b=>play(b,t)));return}const[x,z]=CRP[i];
   const look1=t>=tH1+.2&&t<L.a4.start,ryG=Math.atan2(GRL[0]-x,GRL[2]-z);c.place(x,0,z,look1?ryG:PI);c.idle(t+i*.7);
   const cheer=t>=tCheer-.05&&t<tBk3+.1;c.f({open:cheer?.8+.15*sin(t*12+i):0,wide:cheer||t>=L.c5.end?1:.2,brow:cheer?.8:.2,mood:i%3?'smile':'flat',blink:((t+i)%3.3)<.12?1:0});
   if(cheer){const j=sin(t*14+i)*.2;aim(c.aL,-.5,1,.2+j);aim(c.aR,.5,1,.2-j);c.body.position.y=.25*Math.abs(sin(t*9+i))}
   else if(look1&&t<L.a2.start+.3&&i%2==0){aim(c.aR,.2,.1,1)}})};
 const kevAt=t=>{if(t<L.a2.start-.05)return;
  if(t<L.c1.start-.05){const lu=t>=L.b2.start-.1?back(cl((t-L.b2.start+.1)/.25)):0;const p=[lerp(KP[0],KL[0],lu),0,lerp(KP[2],KL[2],lu)];K.place(p[0],0,p[2],lerp(KPr,.9,lu));K.idle(t);
   if(t>=L.a3.start-.05&&t<L.a4.start-.05){reach(K,K.aL,[KP[0]-.4,2.45,KP[2]+1.15],1);reach(K,K.aR,[KP[0]+.7,2.45,KP[2]+1.15],1)}
   if(lu>0&&t<tH2){reach(K,K.aR,[GP[0]-.1,4.15,GP[2]+.75],1);reach(K,K.aL,[GP[0]-.5,3.4,GP[2]+.6],.8);K.body.rotation.z=-.05}
   if(t>=tH2&&t<tH2+.6){const k=sin(PI*cl((t-tH2)/.6));K.body.rotation.x=-.3*k;aim(K.aL,-.6,.4,.6);aim(K.aR,.6,.4,.6)}
   if(t>=L.b5.start){aim(K.aL,-.6,.5,.7);aim(K.aR,.6,.5,.7);K.body.rotation.z=.04*sin(t*20)}return}
  if(t<tFl){const tip=tipAt(t);const sw=t<tR0?.06*sin(t*3):t<tR1?.0:.08*sin(t*4);K.place(tip.x,tip.y-6.0,tip.z+.3,0);K.g.rotation.z=sw;aim(K.aL,.1,1,0);aim(K.aR,-.1,1,0);
   if(t>=tR0&&t<tR1)K.run(t,2.6,.6);else{K.lL.rotation.x=.25*sin(t*6);K.lR.rotation.x=-.25*sin(t*6)}aim(K.aL,.12,1,-.05);aim(K.aR,-.12,1,-.05);if(t>=L.c4.start&&t<L.c5.start){aim(K.aL,-.8,.9,.3)}return}
  if(t<tSit){K.rag(kP.map(b=>play(b,t)));return}
  K.place(LP[0],-1.45,LP[2],.15);aim(K.aL,-.9,-.35,.4);aim(K.aR,.9,-.35,.4)};
 const grandmaAt=t=>{if(t<L.b1.start-.1)return;
  if(t<tH2){const u=ss(cl((t-L.b1.start+.1)/.45));GM.place(lerp(GP[0]+3,GP[0],u),0,GP[2],GPr);if(u<1)GM.run(t,2.2,.6);else GM.idle(t);aim(GM.aR,.3,-.6,.9);return}
  if(t<tH2+.75){const u=(t-tH2)/.75;GM.place(lerp(GP[0],SBK[0],u),6.5*sin(PI*u)+lerp(0,-.8,u),lerp(GP[2],SBK[2],u),GPr);GM.g.rotation.x=-2*PI*u;aim(GM.aL,-.6,1,.2);aim(GM.aR,.6,1,.2);GM.f({open:.8,wide:1,brow:1,mood:'smile'});return}
  if(t<tSep){GM.place(SBK[0],-.85,SBK[2],-.55);sitPose(GM);GM.lL.rotation.x=-1.9;GM.lR.rotation.x=-1.7;const w=sin(t*8);aim(GM.aL,-.6,1,.3+.2*w);aim(GM.aR,.6,1,.3-.2*w);return}
  if(t<L.c9.start-.15)return;const u=ss(cl((t-L.c9.start+.15)/.5));GM.place(lerp(LP[0]+6,LP[0]+2.6,u),0,LP[2]+.6,lerp(-1.2,-.5,u));if(u<1)GM.run(t,2.2,.6);else GM.idle(t);aim(GM.aR,.3,-.6,.9);if(t>=L.c9.words[2][1]){aim(GM.aL,-.5,1,.3)}};
 const duckAt=t=>{D.place(DA[0],0,DA[2],DAr);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});
  if(t>=L.c5.start-.1&&t<L.h3.start){aim(D.aL,-.75,.65,.55);D.head.rotation.x=.25;D.head.rotation.y=-.25}else aim(D.aL,.15,-1,.2)};
 const lindaAt=t=>{bin.visible=true;const up=t<L.c1.start-.15?0:t<tBk3?ss(cl((t-L.c1.start+.15)/.25)):1-ss(cl((t-tBk3)/.25));if(up<=0)return;LI.place(LB[0],-2.4+2.0*up,LB[2],.5);LI.idle(t);if(t<L.c3.start)reach(LI,LI.aR,[0,14,-13],1)};
 // ---------- the world in every shot
 const world=(t)=>{const day=t>=tSep;street.visible=true;street.children[0].material=day?daySky:nightSky;street.children[1].material=day?grassMat:snowMat;
  st.light('day',0,0);if(!day){st.hemi.color.set(0xc4cfff);st.hemi.groundColor.set(0x5a6390);st.hemi.intensity=1.95;st.sun.color.set(0xd8e0ff);st.sun.intensity=1.7;st.s.fog=new T.Fog(0x1a2350,90,260)}else st.s.fog=new T.Fog(0xe4f2ff,130,320);
  CLOUDS.forEach(o=>o.visible=day);ROOF.forEach(o=>o.visible=!day);towerSnow.visible=!day;LEAF1.color.set(day?0xe8742a:0x2f9a48);LEAF2.color.set(day?0xd9481c:0x3aad55);
  ON.forEach(o=>o.visible=true);moon.visible=!day;PILES.forEach(p=>p.visible=day);sbk.visible=!day&&t>=tH2;fallAt(t,day);
  const[mA,hA]=ang(t);mH.rotation.z=-mA;hH.rotation.z=-hA;ckAt(t);fwAt(t);sparkAt(t);burstAt(t);scrollAt(t);
  gregAt(t);crowdAt(t);kevAt(t);grandmaAt(t);duckAt(t);lindaAt(t)};
 const cpos=c=>{if(c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor)return c.tor.position.clone();return c.g.position.clone().add(V(0,c===D?3.4:2.8,0))};
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.4){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.5)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:id?m(id,t):0,mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:id?m(id,t):0,mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const cu=(c,t,d=7.6,a=.45,h=4.6,fov=38,keep=[c],sh=0)=>{const p=c.g.position,r=c.g.rotation.y;look([p.x+sin(r+a)*d,h+.35,p.z+cos(r+a)*d],[p.x,h-.25,p.z],fov,sh,t,keep)};
 const tags=(list,t)=>{for(const c of list){if(!c.g.visible||!c.name)continue;const p=c.g.position;if(p.y<-50)continue;st.tag(c.name,[p.x,p.y+6.6,p.z],{s:40})}};
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/3.3));look([lerp(.8,0,k),lerp(6.6,7.4,k),lerp(19,21,k)],[0,lerp(8.2,8.6,k),-6],50,t>tH1&&t<tH1+.3?.06:0,t,[GR,...CR]);
  ov.push(()=>{if(!isHit(GR,t)){tags([GR],t);bubble('HAPPY NEW YEAR!',[GRP[0],7.6,GRP[2]],56)}if(t>tH1-.02)big('CUCKOO!','#7ef0b0',back((t-tH1+.02)/.12),640,-.1,140);if(t<tH1)lab('(2 SECONDS EARLY)',[GRP[0],-.2,GRP[2]+.5],40,'#ffffff')})},
 h1(t){world(t);look([.8,6.6,19.5],[-4.0,2.0,5.5],46,0,t,[GR,...CR]);ov.push(()=>{if(t<L.h1.end+.2)lab('(GREG2)',[GRL[0],1.6,GRL[2]],38,'#ffffff')})},
 a2(t){world(t);kF(t,'a2',{wide:.4,brow:-.6,mood:'grit',look:[0,0]});bob(K,'a2',t,.04);cu(K,t,7.4,.35,4.6)},
 a3(t){world(t);kF(t,'a3',{wide:.2,brow:-.4,mood:'flat',look:[0,-.5]});bob(K,'a3',t,.03);const k=ss(cl((t-L.a3.start)/2));look([lerp(1.2,1.4,k),lerp(5.9,6.4,k),lerp(16.8,17.8,k)],[KP[0]+.3,lerp(3.0,2.7,k),KP[2]+2.6],46,0,t,[K])},
 a4(t){world(t);dF(t,'a4',{look:[-.5,0]});D.body.position.y=.05*m('a4',t);cu(D,t,7.6,.35,4.1);aim(D.aR,.15,1,.2);ov.push(()=>{if(t<L.a4.start+1.1)st.text('(59 MINUTES LATER)',380,44,'#ffffff')})},
 b1(t){world(t);gF(t,'b1',{brow:.6,wide:.1,look:[-.4,0],blink:t<word('b1',1)?1:0});bob(GM,'b1',t);kF(t,null,{wide:t>word('b1',6)?1:.2,brow:t>word('b1',6)?1:0,look:[.6,0]});look([.9,5.3,15.6],[.4,4.1,6.6],40,0,t,[K,GM])},
 b2(t){world(t);GM.f({open:0,wide:1,brow:1,mood:'flat',look:[-.5,0]});kF(t,'b2',{wide:1,brow:1,mood:'grit',look:[.8,0]});const k=ss(cl((t-L.b2.start)/.4));look([lerp(.9,1.1,k),5.2,lerp(15.6,13.4,k)],[1.0,4.1,6.7],40,0,t,[K,GM]);
  ov.push(()=>{if(t>tMM)st.text('*MMF-MMF MMF MMF!*',1190,54,'#ff9ad5');if(t>tMM+.35)st.text('(= HAPPY NEW YEAR)',1270,40,'#ffffff')})},
 b3(t){world(t);dF(t,'b3',{look:[-.5,0]});D.body.position.y=.05*m('b3',t);cu(D,t,7.6,.35,4.1);aim(D.aR,.5,.3,1)},
 h2(t){world(t);lampsOff();const k=ss(cl((t-tC2)/.9));look([lerp(9.2,9.4,k),lerp(10.5,10.0,k),lerp(23,24,k)],[lerp(1.5,2.5,k),7.2,lerp(-2,1,k)],54,t>tH2&&t<tH2+.3?.06:0,t,[K,GM]);
  ov.push(()=>{if(t>tH2-.02)big('CUCKOO!','#7ef0b0',back((t-tH2+.02)/.12),600,-.1,150)})},
 b4(t){world(t);gF(t,'b4',{brow:1,wide:.8,mood:'smile',look:[-.3,.2]});look([SBK[0]-3.0,4.8,SBK[2]+7.6],[SBK[0]+.1,3.4,SBK[2]],40,0,t,[GM])},
 b5(t){world(t);kF(t,'b5',{wide:1,brow:1,mood:'grit',look:[0,0]});bob(K,'b5',t,.05);cu(K,t,7.4,.1,4.6,38,[K],.02)},
 c1(t){world(t);LI.f({open:m('c1',t),mood:'flat',brow:-.8,wide:.6,look:[.5,.4]});lampsOff();[0,1,6,7].forEach(i=>CR[i].g.visible=false);look([-6.4,3.6,12.5],[-3.8,7.2,-6],54,0,t,[LI,K]);
  ov.push(()=>{const tp=tipAt(t);lab('(KEVIN)',[tp.x,tp.y-7.0,tp.z+.5],38,'#ffffff')})},
 c2(t){world(t);kF(t,'c2',{wide:1,brow:1,mood:'smile',look:[0,0]});lampsOff();look([0,15.6,7.5],[0,15.2,-13.4],48,0,t,[K]);
  ov.push(()=>{if(t>L.c2.end)big('BONG!','#ffd92e',back((t-L.c2.end)/.12),560,-.1,170);if(t>=tR0&&t<tR1)lab('*WHEEE*',[CC.x-5,CC.y-5,CC.z+1],40,'#ffffff')})},
 c3(t){world(t);lampsOff();look([0,12.8,-11.2],[0,2.8,1.4],50,0,t,[...CR]);ov.push(()=>{if(t>tCheer+.4)lab('*FUSE LIT*',[BO[0]+.4,4.4,BO[2]+1.2],38,'#ffd92e')})},
 c4(t){world(t);kF(t,'c4',{wide:.6,brow:.6,mood:'smile',look:[0,0]});lampsOff();look([2.6,17.8,-2.4],[0,17.2,-13.2],44,0,t,[K]);
  ov.push(()=>{if(t>L.c4.start+.2)lab('12:00',[CC.x+2.6,CC.y-4.6,CC.z],40,'#ffd92e')})},
 c5(t){world(t);dF(t,'c5',{look:[.4,-.7]});D.body.position.y=.05*m('c5',t);cu(D,t,7.2,.15,4.1);
  ov.push(()=>{if(t>word('c5',2))lab('11:59 PM',[DA[0]+.6,4.8,DA[2]+1.3],56,'#ff5a4d')})},
 h3(t){world(t);lampsOff();const k=ss(cl((t-tBk3)/2.2));st.look([lerp(1.0,1.6,k),lerp(9.4,8.6,k),lerp(26,28,k)],[0,lerp(10.5,11.5,k),lerp(-6,-4,k)],54,t>tBk3&&t<tBk3+1.6?.07:0,t);
  ov.push(()=>{if(t>L.h3.hits[0]-.04&&t<tSep+.7)big('CUCKOO x2,418!','#7ef0b0',back((t-L.h3.hits[0]+.04)/.12),600,-.1,130);st.flash(t>tSep&&t<tSep+.2?1-(t-tSep)/.2:0);if(t>tSep+.5)lab('(SEPTEMBER)',[0,4,4],44,'#ffffff')})},
 c6(t){world(t);kF(t,'c6',{wide:1,brow:1,mood:'flat',look:[.3,.4]});look([LP[0]+2.2,3.9,LP[2]+7.2],[LP[0]+.3,2.5,LP[2]],42,0,t,[K])},
 c7(t){world(t);dF(t,'c7',{look:[-.5,0]});D.body.position.y=.05*m('c7',t);cu(D,t,7.6,.35,4.1);ov.push(()=>{lab('(SEP 21)',[DA[0]+.4,1.2,DA[2]+1],40,'#ffffff')})},
 c8(t){world(t);kF(t,'c8',{wide:.2,brow:-1,mood:'grit',look:[0,-.3]});bob(K,'c8',t,.04);look([LP[0]+1.0,3.7,LP[2]+7.0],[LP[0]+.1,2.5,LP[2]],40,.0,t,[K])},
 c9(t){world(t);gF(t,'c9',{brow:1,wide:.4,look:[-.6,-.2]});bob(GM,'c9',t);kF(t,null,{wide:t>word('c9',2)?1:.2,brow:t>word('c9',2)?1:-.6,look:[.6,0]});look([LP[0]+2.0,4.4,LP[2]+10.4],[LP[0]+1.5,3.0,LP[2]],42,0,t,[K,GM]);
  ov.push(()=>{if(t>tC4+.05)big('CUCKOO!','#7ef0b0',back((t-tC4-.05)/.12),640,-.1,150)})}};
 // ---------- the board: time to midnight vs what's going on
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5',Wt='#ffffff';
 const hms=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss_=s%60;return`${h}:${String(mm).padStart(2,'0')}:${String(ss_).padStart(2,'0')}`};
 const left=t=>{if(t>=tC4)return['MIDNIGHT IN','2,419 HRS',R_];if(t>=L.h3.start)return['MIDNIGHT IN','2,418 HRS',R_];if(t>=L.c5.start+.6)return['REAL TIME','11:59 PM',R_];if(t>=tR1)return['IT\'S','MIDNIGHT!',G_];const r=86400-clk(t);return['MIDNIGHT IN',hms(r),r<60?R_:r<3600?Y:R_]};
 const a3w=L.a3.words;
 const right=t=>{if(t<tH1)return['GREG2 SAID IT','EARLY',Y];if(t<L.h1.start)return['GREG2 IS','BOOTED',R_];if(t<L.a2.start)return['THE CLOCK WENT','BACK 1 HR',R_];
  if(t<L.a3.start)return['KEVIN\'S 2026','THE WORST',R_];if(t<L.a4.start)return['KEVIN LIVED IN',t<a3w[8][1]?'A HOLE':t<a3w[11][1]?'A FIRE':'A CARTON',R_];if(t<L.b1.start)return['SAYING IT EARLY','ILLEGAL',R_];
  if(t<word('b1',6))return['GRANDMA\'S BEDTIME','9 PM',P_];if(t<L.b2.start)return['GRANDMA SAYS','HAPPY N...',R_];if(t<tMM)return['KEVIN SAYS','NOPE!',Y];if(t<L.b3.start)return['GRANDMA SAID','MMF MMF',P_];
  if(t<tH2)return['MUFFLED COUNTS?','YES',R_];if(t<L.b4.start)return['GRANDMA IS','BOOTED',R_];if(t<L.b5.start)return['GRANDMA','LOVED IT',G_];if(t<L.c1.start)return['KEVIN WAITS?','NO WAY',R_];
  if(t<L.c2.start)return['KEVIN IS','CHEATING',R_];if(t<tR1)return['KEVIN CALLS IT DAYLIGHT','SAVING',Y];if(t<L.c3.start)return['THE CLOCK SAYS','12:00',G_];if(t<L.c4.start)return['THE TOWN SAYS IT AT','12:00',Y];if(t<L.c5.start)return['KEVIN IS','SO HAPPY',G_];
  if(t<L.h3.start)return['DUCK\'S WATCH','11:59 PM',R_];if(t<tSep+.3)return['SAID IT EARLY','2,418',R_];if(t<L.c6.start)return['CUCKOOS','2,418',R_];if(t<L.c7.start)return['THE SEASON','AUTUMN?!',Y];if(t<L.c8.start)return['THE DATE','SEP 21',R_];
  if(t<L.c9.start)return['2026 IS NOW 100 DAYS','LONGER',R_];if(t<tC4)return['GRANDMA SAYS IT','EARLY',R_];return['CUCKOOS','2,419',R_]};
 const chg=[tH1,L.h1.start,L.a2.start,L.a3.start,a3w[8][1],a3w[11][1],L.a4.start,L.b1.start,word('b1',6),L.b2.start,tMM,L.b3.start,tH2,L.b4.start,L.b5.start,L.c1.start,L.c2.start,tR1,L.c3.start,L.c4.start,L.c5.start,L.c5.start+.6,L.h3.start,tSep+.3,L.c6.start,L.c7.start,L.c8.start,L.c9.start,tC4];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:0});
  TM.capY={h1:1500,h2:1500,h3:1500,c1:1580}[id]||1420;st.captions(TM,t)}}
