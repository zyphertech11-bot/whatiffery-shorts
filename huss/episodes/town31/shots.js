import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town31: In this town, if you say "new year, new me", you GET a new you (a gift box drops on you from the sky, the new you steps out,
// the old you is thrown in the OLD YOUS skip). New Year's Eve night (again: 2026 ran a hundred days long, town30). Greg2 says it: box,
// burst, New Greg2 in sunglasses, old Greg2 flies into the skip (physics A). Linda: "Greg says it EVERY year." (nine old Greg2s in the skip,
// 2017-2025). Kevin needs a new him; Grandma loves the old one; "His name is KEBAB." He says it: box, New Kevin (eyebrows!) with a salad,
// old Kevin in the skip. "I wanted to BE the new me! Not WATCH him!" Linda: "Everybody gets that wrong." Twist: New Kevin sees the skip:
// "So next year I'm the OLD me?" Old Kevin: "See you in the bin, buddy." "Nope! New year, NEW ME!" and every new Kevin panics the same
// way: eight boxes in two seconds, eight Kevins into the skip, it bursts and sprays Kevins and Greg2s over the party (physics B). Duck:
// "The bin is full. Of Kevin." Kevin, buried in Kevins: "I'm SO fucking annoying." Grandma: "Which one is mine?" Every Kevin: "ME!"
// Grandma: "Oh, well. New year, NEW ME!" A box drops on her. (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- layout
 const SK=[4.6,0,-4.5],SW=6.0,SH=2.8,SD=4.0;// the OLD YOUS skip
 const SKF=[4.6,.45,-3.3],SKr=-.35;// where old Kevin stands in the skip
 const LB=[8.6,0,-1.0];// Linda's bin
 const GRP=[-2.4,0,-1.2];// Greg2
 const KP=[-1.0,0,5.6],KPr=.22;// Kevin (and every new Kevin)
 const GP=[1.9,0,6.8],GPr=-.6;// Grandma
 const DA=[7.3,0,3.8],DAr=-.95;// the duck, BIN MAN
 const HK=[3.3,0,1.0];// where old Kevin ends up, buried in Kevins
 const GH=[HK[0]+2.7,.55,HK[2]-1.3];// Grandma on top of the heap
 const CRP=[[-5.6,-8.6],[-3.2,-9.4],[-.8,-8.4],[1.6,-9.6],[-6.0,-4.6],[-5.2,-1.6],[-6.2,1.6],[.6,-6.2],[-2.0,-5.4],[3.4,-8.9]];
 // ---------- timeline
 const BW=3.4,BH=6.0,BD=3.4;
 const tL0=word('a1',11);// Greg2's box lands on "GET"
 const tL1=L.h2.start;// Kevin's box
 const hh=L.h3.hits,tC=[hh[0],hh[1],hh[2],hh[3],hh[3]+.16,hh[3]+.3,hh[3]+.42,hh[3]+.52];// the cascade
 const tBu=L.h3.start+1.22;// the skip bursts
 const tLG=L.c8.end+.35;// Grandma's box (the end)
 const GE=[{tl:tL0,p:GRP,f0:-.6,y0:11.5},{tl:tL1,p:KP,f0:tL1-.55,y0:26},...tC.map((tl,j)=>({tl,p:KP,f0:j?Math.max(tC[j-1]+.02,tl-.4):tl-.5,y0:j?18:26}))];
 const GF={tl:tLG,p:GH,f0:tLG-.6,y0:24};
 const nkR=i=>i==0?tL1:tC[i-1];// new Kevin i appears
 const nkL=i=>i<8?tC[i]+.03:1e9;// and is thrown out
 const TG=.85,TK=.85;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),GN=mk(8),LI=mk(2);GN.name='NEW GREG2';
 const G9=Array.from({length:9},()=>mk(8));
 const CI=[0,1,3,4,5,6,7,9,10,11],CR=CI.map(i=>mk(i));
 const NK=Array.from({length:9},()=>new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xf0302a,pants:0x1c2440}));
 // party hats
 const HC=[0xff6fa8,0xffd92e,0x3a7bd5,0x1fb36b,0xff8a1f,0x8e44ad];
 const hat=(c,i)=>{const h=G(at(cyl(.03,.48,1.1,HC[i%6],16),0,0,0),at(ball(.16,0xffffff),0,.6,0));h.position.set(.15,1.95,0);h.rotation.z=-.18;c.head.add(h)};
 CR.forEach(hat);hat(GR,1);G9.forEach((c,i)=>hat(c,i+2));
 // new ones: price tag on the head, thick fresh eyebrows (Kevins), sunglasses (Greg2), a sparkle
 const tagM=(s='NEW!')=>{const g=G(at(box(.62,.4,.06,0xffffff,.03),0,0,0));const t=sign(s,.56,.3,{bg:'#ffffff',fg:'#d11f33',border:'#ffffff',size:150});t.position.z=.04;g.add(t,at(cyl(.015,.015,.5,0x15151c,4),-.2,.28,0,0,0,.6));return g};
 for(const c of[...NK,GN]){const tg=tagM();tg.position.set(.95,1.25,.35);tg.rotation.set(0,.5,-.25);c.head.add(tg)}
 for(const c of NK)c.face.children.filter(o=>o.isMesh).forEach(b=>{b.scale.set(1.35,2.1,1.4)});
 {const sg=G(at(box(1.36,.32,.1,0x15151c,.05),0,0,0));sg.position.set(0,.76,.66);GN.head.add(sg);GN.f({});}
 GN.tor.add(at(box(2.0,.5,.05,0xffd92e,.03),0,.5,.52));// gold chain-ish stripe (new top)
 // old Kevin: LIVES HERE stamp, sweater of Grandma's face (town22-30), leaves from his leaf pile (town30)
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});K.tor.add(kMark);
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const kSW=G(box(2.08,2.08,1.12,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),new T.MeshStandardMaterial({map:swTex,roughness:.9}));f.position.z=.57;kSW.add(f)}K.tor.add(kSW);kMark.position.set(0,-.62,.62);kMark.scale.setScalar(.7);
 [K.aL,K.aR].forEach(a=>a.add(at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0)));
 const LCOL=[0xe8742a,0xd9481c,0xf2b92c,0xb5451c];
 [[.5,1.75,.3,.4],[-.6,1.6,.5,-.6],[.1,1.85,-.4,1.2]].forEach(([x,y,z,r],i)=>K.head.add(at(box(.5,.05,.34,LCOL[i],.02,{roughness:1}),x,y,z,.3,r,.2)));
 K.tor.add(at(box(.5,.05,.34,LCOL[3],.02,{roughness:1}),.7,1.02,.2,.2,.5,.1),at(box(.5,.05,.34,LCOL[0],.02,{roughness:1}),-.8,.3,.58,1.4,.2,.3));
 // Grandma's hat for the party
 {const h=G(at(cyl(.03,.48,1.1,0xffd92e,16),0,0,0),at(ball(.16,0xff6fa8),0,.6,0));h.position.set(-.15,2.05,0);h.rotation.z=.2;GM.head.add(h)}
 // New Kevin's salad
 const salad=G(at(cyl(.62,.42,.42,0xffffff,20),0,0,0));{const R_=rng(3);for(let i=0;i<14;i++){const a=R_()*7,r=.45*Math.sqrt(R_());salad.add(at(ball(.16,[0x3aad55,0x5cc14a,0xe23a4e,0xf2b92c][i%4],{roughness:.8},8),cos(a)*r,.25+.1*R_(),sin(a)*r))}}
 add(salad);
 // the duck: BIN MAN (OUT WITH THE OLD)
 D.body.add(at(box(2.02,1.35,1.42,0xff7a1a,.2),0,2.3,0),at(box(2.04,.16,1.44,0xf6f2ea,.04),0,2.55,0),at(box(2.04,.16,1.44,0xf6f2ea,.04),0,2.05,0));
 {const s=sign('BIN MAN\n(OUT WITH THE OLD)',1.6,.7,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80});s.position.set(0,3.15,.73);s.scale.setScalar(.85);D.body.add(s)}
 // ---------- set: snowy street at night (town18-30)
 const street=W.bigTown();
 const sn=W.studTex('#eef2fa','#cdd6e6','#ffffff');sn.repeat.set(110,170);const snowMat=new T.MeshStandardMaterial({map:sn,roughness:.9});
 const nightSky=new T.MeshBasicMaterial({side:2,fog:false,map:canvasTex(1024,512,x=>{const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#05081c');g.addColorStop(.36,'#121a44');g.addColorStop(.52,'#283670');g.addColorStop(1,'#283670');x.fillStyle=g;x.fillRect(0,0,1024,512);const r=rng(41);for(let i=0;i<420;i++){x.fillStyle=`rgba(255,255,255,${.4+.6*r()})`;const s=r()<.1?2.4:1.2;x.fillRect(r()*1024,r()*240,s,s)}})});
 street.children[0].material=nightSky;street.children[1].material=snowMat;
 street.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissiveIntensity==.4)o.visible=false});
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){q.children[0].add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 const LAMPS=[];street.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry'&&Math.abs(o.geometry.parameters.height-6.5)<.01)LAMPS.push(o)});street.traverse(o=>{if(o.isMesh&&o.geometry.parameters&&Math.abs((o.geometry.parameters.width||0)-2)<.01&&Math.abs((o.geometry.parameters.height||0)-.2)<.01)LAMPS.push(o)});
 const lampsOff=()=>LAMPS.forEach(o=>o.visible=false),lampsOn=()=>LAMPS.forEach(o=>o.visible=true);
 const moon=on(ball(5,0xfff6d8,{emissive:0xfff6d8,emissiveIntensity:1},24));moon.position.set(-38,62,-150);moon.castShadow=false;
 // banner and signs
 {const s=on(sign('NEW YEAR\'S EVE (AGAIN)\n(2026 RAN 100 DAYS LONG)',15,2.6,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:96}));s.position.set(0,9.4,-13)}
 for(const s of[-1,1])on(at(cyl(.14,.14,10.6,0x2a2f3c,8),s*7.6,5.3,-13.1));
 {const s=on(sign('SAID "NEW YEAR, NEW ME"?\n= HUSS! (THE BIN)',3.2,1.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:70,post:true}));s.position.set(-7.7,4.1,-6.5);s.rotation.y=.45}
 {const s=on(sign('NEW YOU DELIVERY\n(FROM THE SKY) (NO REFUNDS)',3.0,1.3,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:66,post:true}));s.position.set(-7.7,4.0,4.5);s.rotation.y=.7}
 // string lights across the street
 const LPB=26,LZ=[-7.5,.5,10.5],bulbs=new T.InstancedMesh(new T.SphereGeometry(.17,8,6),new T.MeshBasicMaterial({color:0xffffff}),LZ.length*LPB);bulbs.frustumCulled=false;on(bulbs);
 {const c=new T.Color(),Mx=new T.Matrix4(),BC=[0xff5a5a,0xffd92e,0x7ef0b0,0x6fb4ff,0xff9ad5];let k=0;for(const z of LZ)for(let i=0;i<LPB;i++){const u=i/(LPB-1),x=-8.6+17.2*u,y=10.4-2.0*sin(PI*u);Mx.makeTranslation(x,y,z);bulbs.setMatrixAt(k,Mx);c.setHex(BC[k%5]);bulbs.setColorAt(k,c);k++}}
 for(const z of LZ)for(const s of[-1,1])on(at(cyl(.12,.12,10.6,0x2a2f3c,8),s*8.6,5.3,z));
 // Linda's bin
 const bin=on(G(cyl(1.25,1.1,2.6,0x8a94a6,24,{metalness:.3,roughness:.4}),at(cyl(1.32,1.32,.14,0x6a7488,24,{metalness:.3}),0,1.32,0),at(sign('TRASH',1.3,.42,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:120}),0,.2,1.22)));bin.position.set(LB[0],1.3,LB[2]);
 // the skip: floor and pile (static), four walls (physics, they burst)
 const yel=0xf2b90c;
 const skFloor=add(at(box(SW,.3,SD,0xc98f0a,.04),SK[0],.15,SK[2]));
 const skPile=add(at(box(SW-.6,.2,SD-.6,0x3a3020,.02),SK[0],2.0,SK[2]));
 const frontTex=canvasTex(640,300,x=>{x.fillStyle='#f2b90c';x.fillRect(0,0,640,300);x.fillStyle='#15151c';for(let i=0;i<16;i++)x.fillRect(i*40,0,20,22);for(let i=0;i<16;i++)x.fillRect(i*40+20,278,20,22);x.textAlign='center';x.font='900 112px Inter';x.fillText('OLD YOUS',320,140);x.font='900 52px Inter';x.fillStyle='#d11f33';x.fillText('(NO RETURNS)',320,222)});
 const wallM=[];
 {const f=G(box(SW,SH,.3,yel,.05));const pl=new T.Mesh(new T.PlaneGeometry(SW-.3,SH-.25),new T.MeshStandardMaterial({map:frontTex,roughness:.6}));pl.position.z=.16;f.add(pl);wallM.push(add(f))}
 wallM.push(add(G(box(SW,SH,.3,yel,.05))));
 for(let i=0;i<2;i++)wallM.push(add(G(box(.3,SH,SD-.6,yel,.05))));
 const wallSpec=[[[SW,SH,.3],[SK[0],SH/2,SK[2]+SD/2-.15],[0,6,5],[5,0,0]],[[SW,SH,.3],[SK[0],SH/2,SK[2]-SD/2+.15],[0,7,-8],[-4,0,0]],[[.3,SH,SD-.6],[SK[0]-SW/2+.15,SH/2,SK[2]],[-8,7,0],[0,0,4]],[[.3,SH,SD-.6],[SK[0]+SW/2-.15,SH/2,SK[2]],[8,7,0],[0,0,-4]]];
 // the nine old Greg2s already in the skip (2017-2025)
 const G9P=[];{const R_=rng(12);for(const[dx,dz]of[[-2.0,-1.2],[-.65,-1.25],[.65,-1.2],[2.0,-1.15],[-2.1,-.1],[2.1,-.15],[-2.15,.85],[2.15,.85],[0,-.45]])G9P.push([SK[0]+dx+(R_()-.5)*.2,-1.25+(1.0-dz)*.22+(R_()-.5)*.25-(dx==0&&dz>-1?.5:0),SK[2]+dz,(R_()-.5)*1.0,(R_()-.5)*.3])}
 // ---------- gift boxes: NEW YOU (FRAGILE)
 const gTex=(big)=>canvasTex(320,560,x=>{x.fillStyle='#e23a4e';x.fillRect(0,0,320,560);x.fillStyle='#ffd92e';x.fillRect(132,0,56,560);x.fillStyle='#ffffff';x.textAlign='center';x.font='900 70px Inter';x.strokeStyle='#15151c';x.lineWidth=12;x.strokeText('NEW',160,170);x.fillText('NEW',160,170);x.strokeText('YOU',160,250);x.fillText('YOU',160,250);if(big){x.font='900 34px Inter';x.lineWidth=8;x.strokeText('(FRAGILE)',160,320);x.fillText('(FRAGILE)',160,320);x.strokeText('(NO REFUNDS)',160,470);x.fillText('(NO REFUNDS)',160,470)}});
 const GT=[gTex(1),gTex(0)];
 const panel=(w,h,d,face,ax)=>{const g=G(box(w,h,d,0xe23a4e,.05));if(face!=null){const pl=new T.Mesh(new T.PlaneGeometry(ax?d-.1:w-.1,h-.1),new T.MeshStandardMaterial({map:GT[face],roughness:.6}));if(ax){pl.rotation.y=PI/2*ax;pl.position.x=ax*(w/2+.01)}else pl.position.z=d/2+.01;g.add(pl)}return g};
 const lidM=()=>{const g=G(box(BW+.3,.5,BD+.3,0xe23a4e,.08),at(box(.7,.54,BD+.34,0xffd92e,.04),0,0,0),at(box(BW+.34,.54,.7,0xffd92e,.04),0,0,0));for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.5,.18,8,16),W.mat(0xffd92e));t.position.set(s*.5,.55,0);t.rotation.set(0,PI/2,s*.5);g.add(t)}g.add(at(ball(.25,0xffd92e),0,.45,0));return g};
 const PART=[[[BW,BH,.2],[0,BH/2,BD/2-.1],0,[0,2,5],[4,0,0]],[[BW,BH,.2],[0,BH/2,-BD/2+.1],null,[0,2,-5],[-4,0,0]],[[.2,BH,BD-.4],[-BW/2+.1,BH/2,0],-1,[-5,2,0],[0,0,4]],[[.2,BH,BD-.4],[BW/2-.1,BH/2,0],1,[5,2,0],[0,0,-4]],[[BW+.3,.5,BD+.3],[0,BH+.25,0],'lid',[4,10,-3],[3,2,5]]];
 const mkGift=()=>PART.map(([s,,f],i)=>add(f=='lid'?lidM():panel(s[0],s[1],s[2],i==0?0:f==null?null:1,i==2?-1:i==3?1:0)));
 for(const e of[...GE,GF])e.M=mkGift();
 const gY=(e,t)=>{if(t<e.f0)return e.y0;const u=cl((t-e.f0)/(e.tl-e.f0));return e.y0*(1-u*u)};
 const giftAt=(e,t)=>{if(t>=e.tl+.04&&e.B){e.M.forEach((m,i)=>put(m,play(e.B[i],t)));return}if(t<e.f0-.0001&&e!==GE[0])return;const y=Math.max(0,gY(e,t));const sq=t>=e.tl?1-.18*sin(PI*cl((t-e.tl)/.04)):1;
  e.M.forEach((m,i)=>{m.visible=true;const o=PART[i][1];m.position.set(e.p[0]+o[0]*(1+.1*(1-sq)),y+o[1]*sq,e.p[2]+o[2]*(1+.1*(1-sq)));m.quaternion.identity()})};
 // confetti from each burst
 const NCF=36,CFE=GE.length,cf=new T.InstancedMesh(new T.PlaneGeometry(.22,.14),new T.MeshBasicMaterial({color:0xffffff,side:2}),NCF*CFE);cf.frustumCulled=false;on(cf);
 {const c=new T.Color(),BC=[0xff5a8a,0xffd92e,0x7ef0b0,0x6fb4ff,0xffffff];for(let i=0;i<NCF*CFE;i++){c.setHex(BC[i%5]);cf.setColorAt(i,c)}}
 const CFR=rng(19),CFD=Array.from({length:NCF},()=>{const a=CFR()*7,u=.3+.7*CFR();return[cos(a)*Math.sqrt(1-u*u)*7,u*10,sin(a)*Math.sqrt(1-u*u)*7,CFR()*6]});
 const cfAt=t=>{const Mx=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler();GE.forEach((e,j)=>{const u=t-e.tl;for(let i=0;i<NCF;i++){const[vx,vy,vz,ph]=CFD[i];let p=V(0,-80,0);if(u>0&&u<1.8){const k=(1-Math.exp(-u*2.2))/2.2;p=V(e.p[0]+vx*k,Math.max(.05,4+vy*k-4.5*u*u),e.p[2]+vz*k)}E.set(t*7+ph,t*5+ph,0);Q.setFromEuler(E);Mx.compose(p,Q,V(1,1,1));cf.setMatrixAt(j*NCF+i,Mx)}});cf.instanceMatrix.needsUpdate=true};
 // snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD_=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,cam)=>{SD_.forEach(([x,y,z,v,p],i)=>{const X=x+.4*sin(t*.8+p),Y=((y-t*v)%18+18)%18;if(cam&&Math.hypot(X-cam.x,Y-cam.y,z-cam.z)<5)SM.makeTranslation(0,-90,0);else SM.makeTranslation(X,Y,z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.55),R=rng(31);
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,90).setTranslation(s*11.4,6,-10));
 const pileC=S.w.createCollider(RAPIER.ColliderDesc.cuboid(SW/2-.35,1.05,SD/2-.35).setTranslation(SK[0],1.05,SK[2]).setCollisionGroups(0x00100002));
 const WB=wallSpec.map(([s,p])=>{const b=S.add(['box',...s],p,{dens:80,groups:0x00080002,fr:.6});b.setGravityScale(0,true);b.setLinearDamping(60);b.setAngularDamping(60);return b});
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 let pk_=0;const park=(g=0x0002FFFD)=>{const x=40+12*(pk_++);const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(g);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w,ry=0,rz=0)=>{const q=new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz));Pp.forEach((b,i)=>{const o=V(...OFF[i]).applyQuaternion(q);b.setTranslation({x:f[0]+o.x,y:f[1]+o.y,z:f[2]+o.z},true);b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true);b.setLinearDamping(0);b.setAngularDamping(.6)})};
 const throwV=(f,tg,T_)=>({x:(tg[0]-f[0])/T_,y:(tg[1]-f[1])/T_+14*T_,z:(tg[2]-f[2])/T_});
 // gift panel bodies
 for(const e of GE){e.B=PART.map(([s])=>{const b=S.add(['box',...s],[60+12*(pk_++),-100,30],{dens:.4,groups:0x00040005,fr:.7,re:.1});b.setGravityScale(0,true);return b})}
 const grP=park(),kP=park(),gnP=park(),nkP=NK.map(()=>park()),g9P=G9.map(()=>park()),crP=CR.map(()=>park());
 const hit=new Map();const HIT=(k,t)=>{if(!hit.has(k))hit.set(k,t)};
 const done=new Set();const once=(k,t,t0,f)=>{if(t>=t0&&!done.has(k)){done.add(k);f()}};
 const damp=(Pp,l=3,a=2.5)=>Pp.forEach(b=>{b.setLinearDamping(l);b.setAngularDamping(a)});
 // skip landing spots
 const inSk=i=>[SK[0]+[-1.7,1.6,-.4,1.9,-1.9,.6,-1.1,1.2][i%8],2.3,SK[2]+[.6,-.7,-.9,.7,-.5,.9,-.2,.2][i%8]];
 // burst targets
 const BR=rng(57);const ring=(i,n,r0,r1)=>{const a=PI*.42+PI*1.16*(i+.5)/n;const r=r0+(r1-r0)*BR();return[HK[0]+r*sin(a),.6,HK[2]+r*cos(a)]};
 const spill=[...nkP.slice(0,8),grP,...g9P];
 const spillT=spill.map((_,i)=>i<7?ring(i,7,1.7,2.6):[lerp(-6.2,6.2,BR()),.6,lerp(-3.5,6.5,BR())]).map(p=>{if(Math.hypot(p[0]-GP[0],p[2]-GP[2])<2.6)p[2]-=3.2;if(Math.hypot(p[0]-DA[0],p[2]-DA[2])<2.4)p[0]-=3;return p});
 const SKN=(t)=>t;void SKN;
 S.run(TM.dur+.3,t=>{
  once('g',t,tL0+.04,()=>{HIT(GR,t);const f=[GRP[0],2.2,GRP[2]];tele(grP,f,throwV(f,inSk(0),TG),{x:-3,y:2,z:5},0)});
  once('gd',t,tL0+.04+TG*.85,()=>damp(grP));
  once('k',t,tL1+.04,()=>{HIT(K,t);const f=[KP[0],2.2,KP[2]];tele(kP,f,throwV(f,[SK[0],2.3,SK[2]+.4],TK),{x:-4,y:2,z:-3},KPr)});
  once('kd',t,tL1+.04+TK*.85,()=>damp(kP));
  once('kpark',t,L.b4.start-.1,()=>{kP.forEach((b,i)=>{b.setTranslation({x:200,y:-100+i*3,z:0},true);b.setLinvel({x:0,y:0,z:0},true);b.setGravityScale(0,true)})});
  // the panels of every gift fly apart when it lands
  GE.forEach((e,j)=>once('e'+j,t,e.tl,()=>{e.B.forEach((b,i)=>{const[,o,,v,w]=PART[i];b.setTranslation({x:e.p[0]+o[0],y:o[1]+.02,z:e.p[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();
   b.setLinvel({x:v[0]*(1+.3*R()),y:v[1]*(1+.3*R()),z:v[2]*(1+.3*R())},true);b.setAngvel({x:w[0]+(R()-.5)*2,y:w[1]+(R()-.5)*2,z:w[2]+(R()-.5)*2},true)})}));
  // the cascade: every new Kevin is thrown in the skip
  for(let i=0;i<8;i++){once('n'+i,t,nkL(i),()=>{HIT(NK[i],t);const f=[KP[0],2.2,KP[2]];const T_=.62+.06*(i%3);tele(nkP[i],f,throwV(f,inSk(i+1),T_),{x:-4+R()*2,y:(R()-.5)*4,z:3*(R()-.5)},KPr)});once('nd'+i,t,nkL(i)+.55,()=>damp(nkP[i],2.2,2))}
  // the skip bursts
  once('B',t,tBu,()=>{S.w.removeCollider(pileC,false);
   WB.forEach((b,i)=>{const[,,v,w]=wallSpec[i];b.setGravityScale(1,true);b.setLinearDamping(.2);b.setAngularDamping(.3);b.wakeUp();b.setLinvel({x:v[0],y:v[1],z:v[2]},true);b.setAngvel({x:w[0],y:w[1],z:w[2]},true)});
   spill.forEach((Pp,i)=>{let f;if(i>=9){const g=G9P[i-9];f=[g[0],g[1]+1.2,g[2]]}else{const s=inSk(i);f=[s[0],2.9,s[2]]}const T_=1.0+.3*BR();tele(Pp,f,throwV(f,spillT[i],T_),{x:(BR()-.5)*8,y:(BR()-.5)*6,z:(BR()-.5)*8},BR()*6);HIT(Pp,t)});
   const f=[SKF[0],SKF[1]+1.0,SKF[2]];tele(kP,f,throwV(f,[HK[0],.6,HK[2]],1.15),{x:3,y:1,z:-2},SKr);HIT('kb',t)});
  once('Bd',t,tBu+.95,()=>{spill.forEach(Pp=>damp(Pp,1.6,1.8));damp(kP,3.5,3)});
  // the crowd and New Greg2 get knocked over by flying Kevins
  CR.forEach((c,i)=>{const[x,z]=CRP[i];const d=Math.hypot(x-SK[0],z-SK[2]);if(d>10.5)return;once('c'+i,t,tBu+.12+d/22,()=>{HIT(c,t);const dx=(x-SK[0])/d,dz=(z-SK[2])/d;tele(crP[i],[x,.35,z],{x:dx*7,y:6,z:dz*7},{x:dz*6,y:(R()-.5)*2,z:-dx*6},PI)});once('cd'+i,t,tBu+.9+d/22,()=>damp(crP[i],1.2,1.5))});
  once('gn',t,tBu+.42,()=>{HIT(GN,t);tele(gnP,[GRP[0],.35,GRP[2]],{x:-5,y:6,z:3},{x:4,y:1,z:5},.4)});once('gnd',t,tBu+1.1,()=>damp(gnP,1.2,1.5));
  once('n8',t,tBu+.55,()=>{HIT(NK[8],t);tele(nkP[8],[KP[0],.35,KP[2]],{x:-2,y:6.5,z:-4},{x:-5,y:2,z:2},KPr)});once('n8d',t,tBu+1.2,()=>damp(nkP[8],1.4,1.5));
 });
 const isHit=(k,t)=>hit.has(k)&&t>=hit.get(k);
 // resting positions for the end ("ME!")
 const rest=Pp=>{const r=Pp[0].rec[Math.min(Pp[0].rec.length-1,Math.round(L.c6.start*30))];return[r[0],r[2]]};
 // ---------- helpers
 const C=[K,GM,D,GR,GN,LI,...G9,...CR,...NK];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;lampsOn()};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(260,Math.min(st.W-260,X)),max:900})};
 const bubble=(s,p,size=60)=>{const[X0,Y0,z]=scr(p);if(z>1)return;const x=st.x;x.save();x.font=`900 ${size}px Inter`;const w=x.measureText(s).width+60,h=size+44;const X=Math.max(w/2+20,Math.min(st.W-w/2-20,X0)),Y=Math.max(380,Math.min(1250,Y0));x.fillStyle='#ffffff';x.strokeStyle='#15151c';x.lineWidth=7;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,30);x.fill();x.stroke();x.beginPath();x.moveTo(X-20,Y+h/2-3);x.lineTo(X+5,Y+h/2+34);x.lineTo(X+24,Y+h/2-3);x.fill();x.stroke();x.fillStyle='#15151c';x.textAlign='center';x.textBaseline='middle';x.fillText(s,X,Y+3);x.restore()};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 // ---------- characters over time
 const gregAt=t=>{if(isHit(GR,t)){GR.rag(grP.map(b=>play(b,t)));return}if(t>=tL0)return;GR.place(GRP[0],0,GRP[2],.25);GR.idle(t);GR.f({open:.4+.3*sin(t*13),mood:'smile',brow:.5,wide:.4});aim(GR.aL,-.4,1,.3);aim(GR.aR,.5,1,.2);GR.body.position.y=.2*Math.abs(sin(t*8))};
 const gnAt=t=>{if(isHit(GN,t)){GN.rag(gnP.map(b=>play(b,t)));return}if(t<tL0)return;GN.place(GRP[0],0,GRP[2],.25);GN.idle(t);GN.f({mood:'smile',brow:.6});aim(GN.aR,.55,.9,.25);aim(GN.aL,-.3,-1,.3)};
 const g9At=t=>{G9.forEach((c,i)=>{if(t>=tBu){c.rag(g9P[i].map(b=>play(b,t)));return}const[x,y,z,ry,rz]=G9P[i];c.place(x,y,z,ry);c.g.rotation.z=rz;c.f({mood:i%2?'flat':'grit',brow:-.4,wide:.3,look:[.4*sin(t*3+i),.3*cos(t*4+i)]});aim(c.aL,-.35,-1,.25+.1*sin(t*2+i));aim(c.aR,.35,-1,.25)})};
 const crowdAt=t=>{CR.forEach((c,i)=>{if(isHit(c,t)){c.rag(crP[i].map(b=>play(b,t)));return}const[x,z]=CRP[i];c.place(x,0,z,Math.atan2(GRP[0]-x,GRP[2]-z)*.5+PI*0+.0);c.g.rotation.y=Math.atan2(2-x,6-z);c.idle(t+i*.7);
   const cheer=[L.h1,L.h2,L.h3].some(l=>t>=l.start-.05&&t<l.end+.3);c.f({open:cheer?.8+.15*sin(t*12+i):0,wide:cheer?1:.2,brow:cheer?.8:.2,mood:i%3?'smile':'flat',blink:((t+i)%3.3)<.12?1:0});
   if(cheer){const j=sin(t*14+i)*.2;aim(c.aL,-.5,1,.2+j);aim(c.aR,.5,1,.2-j);c.body.position.y=.25*Math.abs(sin(t*9+i))}})};
 const kevAt=t=>{
  if(t<tL1){K.place(KP[0],0,KP[2],KPr);K.idle(t);if(t>=L.b1.start-.05){aim(K.aL,-.55,1,.25);aim(K.aR,.55,1,.25);K.body.position.y=.12*Math.abs(sin(t*10))}return}
  if(t<L.b4.start-.05){if(isHit(K,t))K.rag(kP.map(b=>play(b,t)));return}
  if(t<tBu){K.place(SKF[0],SKF[1],SKF[2],SKr);K.idle(t);return}
  if(t<L.c5.start-.05){K.rag(kP.map(b=>play(b,t)));return}
  K.place(HK[0],-1.5,HK[2],.08);aim(K.aL,-.9,-.3,.45);aim(K.aR,.9,-.3,.45)};
 const nkAt=t=>{NK.forEach((c,i)=>{if(isHit(c,t)){c.rag(nkP[i].map(b=>play(b,t)));return}if(t<nkR(i))return;c.place(KP[0],0,KP[2],KPr);c.idle(t);
   if(i>0){c.f({open:.6+.3*sin(t*24),wide:1,brow:1,mood:'grit'});aim(c.aL,-.55,1,.2);aim(c.aR,.55,1,.2);c.body.position.y=.15*Math.abs(sin(t*14+i))}else c.f({mood:'smile',brow:.4})})};
 const grandmaAt=t=>{if(t<L.c6.start-.05){GM.place(GP[0],0,GP[2],GPr);GM.idle(t);return}if(t>=tLG)return;GM.place(GH[0],GH[1],GH[2],-.55);GM.idle(t)};
 const duckAt=t=>{D.place(DA[0],0,DA[2],DAr);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.15,-1,.2)};
 const lindaAt=t=>{bin.visible=true;const up=Math.max(...[L.a2,L.b5].map(l=>t<l.start-.2?0:t<l.end+.4?ss(cl((t-l.start+.2)/.25)):1-ss(cl((t-l.end-.4)/.25))));if(up<=0)return;LI.place(LB[0],-2.4+2.0*up,LB[2],-.9);LI.idle(t);LI.f({mood:'flat',brow:-.5,wide:.3})};
 // ---------- the world in every shot
 const world=t=>{street.visible=true;st.light('day',0,0);st.hemi.color.set(0xc4cfff);st.hemi.groundColor.set(0x5a6390);st.hemi.intensity=1.95;st.sun.color.set(0xd8e0ff);st.sun.intensity=1.7;st.s.fog=new T.Fog(0x1a2350,90,260);
  ON.forEach(o=>o.visible=true);snowAt(t);cfAt(t);
  skFloor.visible=true;skPile.visible=t<tBu;wallM.forEach((w,i)=>put(w,play(WB[i],t)));
  for(const e of GE)giftAt(e,t);if(t>=GF.f0)giftAt(GF,t);
  gregAt(t);gnAt(t);g9At(t);crowdAt(t);kevAt(t);nkAt(t);grandmaAt(t);duckAt(t);lindaAt(t)};
 const cpos=c=>{if(c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor)return c.tor.position.clone();return c.g.position.clone().add(V(0,c===D?3.4:2.8,0))};
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.4){c.g.visible=false;continue}if(p.distanceTo(B)<2.0)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.3)c.g.visible=false}
  for(const e of GE)for(const mm of e.M){if(!mm.visible)continue;const p=mm.position;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.95)continue;if(A.clone().addScaledVector(AB,u).distanceTo(p)<2.2||p.distanceTo(A)<4)mm.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:id?m(id,t):0,mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:id?m(id,t):0,mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const nF=(t,id,f={})=>NK[0].f({open:id?m(id,t):0,mood:'smile',brow:.4,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const cu=(c,t,d=7.6,a=.45,h=4.6,fov=38,keep=[c],sh=0)=>{const p=c.g.position,r=c.g.rotation.y;look([p.x+sin(r+a)*d,p.y+h+.35,p.z+cos(r+a)*d],[p.x,p.y+h-.25,p.z],fov,sh,t,keep)};
 const tags=(list)=>{for(const c of list){if(!c.g.visible||!c.name)continue;const p=c.g.position;if(p.y<-50)continue;st.tag(c.name,[p.x,p.y+6.6,p.z],{s:40})}};
 const holdSalad=(c,t)=>{c.g.updateMatrixWorld(true);reach(c,c.aR,[c.g.position.x+sin(c.g.rotation.y)*2.2+cos(c.g.rotation.y)*.4,2.6,c.g.position.z+cos(c.g.rotation.y)*2.2-sin(c.g.rotation.y)*.4],1);reach(c,c.aL,[c.g.position.x+sin(c.g.rotation.y)*2.2-cos(c.g.rotation.y)*.4,2.6,c.g.position.z+cos(c.g.rotation.y)*2.2+sin(c.g.rotation.y)*.4],1);c.g.updateMatrixWorld(true);
  const a=c.aR.localToWorld(V(0,-1.9,0)),b=c.aL.localToWorld(V(0,-1.9,0));salad.visible=true;salad.position.copy(a.lerp(b,.5));salad.position.y+=.35;salad.rotation.set(0,0,0)};
 const sw=(c,ry)=>{c.g.rotation.y=ry};
 // ---------- shots
 const shot={
 a1(t){world(t);K.g.visible=GM.g.visible=false;const k=ss(cl(t/2.3));look([lerp(.6,.2,k),lerp(5.8,6.4,k),lerp(10.0,12.0,k)],[lerp(-2.2,-1.6,k),lerp(8.6,5.4,k),-1.4],50,t>tL0&&t<tL0+.3?.07:0,t,[GR,GN,...CR]);
  ov.push(()=>{if(t<tL0){tags([GR]);bubble('NEW YEAR, NEW ME!',[GRP[0],7.4,GRP[2]],56)}if(t>tL0-.02)big('NEW GREG2!','#7ef0b0',back((t-tL0+.02)/.12),640,-.1,140)})},
 h1(t){world(t);K.g.visible=GM.g.visible=false;look([-.4,7.6,13.6],[2.6,3.2,-3.0],52,0,t,[GR,GN]);ov.push(()=>{if(isHit(GR,t)){const p=play(grP[0],t);lab('(OLD GREG2)',[p[0],p[1]+2.6,p[2]],38,'#ffffff')}lab('(NEW GREG2)',[GRP[0],6.9,GRP[2]],36,'#7ef0b0')})},
 a2(t){world(t);LI.f({open:m('a2',t),mood:'flat',brow:-.6,wide:.3,look:[-.6,0]});D.g.visible=false;look([4.2,6.8,8.4],[6.8,3.6,-2.6],44,0,t,[LI,...G9,GR]);
  ov.push(()=>{G9.forEach((c,i)=>{const[x,y,z]=G9P[i];lab(String(2017+i),[x,y+5.8,z],34,'#ffffff')});const p=play(grP[1],t);lab('2026',[p[0],p[1]+1.3,p[2]],36,'#7ef0b0')})},
 a3(t){world(t);kF(t,'a3',{wide:.3,brow:-.6,mood:'grit',look:[0,0]});bob(K,'a3',t,.04);cu(K,t,7.4,.3,4.6);ov.push(()=>{if(t>word('a3',3))lab('(2026 LASTED 465 DAYS)',[KP[0],1.2,KP[2]+1.5],40,'#ffffff')})},
 a4(t){world(t);gF(t,'a4',{brow:.7,wide:.2,look:[-.5,0]});bob(GM,'a4',t);kF(t,null,{look:[.6,0],brow:-.3});look([1.0,5.4,15.4],[1.0,4.2,6.4],40,0,t,[K,GM])},
 a5(t){world(t);kF(t,'a5',{wide:.5,brow:-.8,mood:'grit',look:[.3,0]});bob(K,'a5',t,.04);cu(K,t,7.4,.5,4.6);aim(K.aR,.7,.3,.7);ov.push(()=>{if(t>word('a5',6)&&t<word('a5',8))lab('(LEAF PILE)',[KP[0],2.2,KP[2]+1.2],40,'#ffffff');if(t>word('a5',11))lab('(OFFICIAL NAME, TOWN29)',[KP[0],1.6,KP[2]+1.3],36,'#ffffff')})},
 b1(t){world(t);kF(t,'b1',{wide:1,brow:1,mood:'grit',look:[0,.4]});const k=ss(cl((t-L.b1.start)/.6));GM.g.visible=false;look([lerp(.2,.4,k),lerp(3.9,3.6,k),lerp(12.4,13.2,k)],[KP[0],lerp(5.0,6.8,k),KP[2]],46,0,t,[K])},
 h2(t){world(t);lampsOff();look([-5.4,8.6,15.2],[1.4,3.4,-.4],56,t>tL1&&t<tL1+.3?.07:0,t,[K,NK[0]]);
  ov.push(()=>{if(t>tL1-.02)big('NEW KEVIN!','#7ef0b0',back((t-tL1+.02)/.12),640,-.1,150);if(isHit(K,t)&&t>tL1+.15){const p=play(kP[0],t);lab('(OLD KEVIN)',[p[0],p[1]+2.6,p[2]],38,'#ffffff')}})},
 b2(t){world(t);sw(NK[0],.75);sw(GM,-.75);nF(t,'b2',{look:[.4,0]});bob(NK[0],'b2',t);holdSalad(NK[0],t);gF(t,null,{wide:.8,brow:1,look:[-.4,0]});look([.4,5.3,15.4],[-.1,4.1,6.2],40,0,t,[NK[0],GM]);
  ov.push(()=>{if(t>word('b2',6))lab('(A SALAD)',[KP[0]+1.6,2.2,KP[2]+1.6],40,'#7ef0b0')})},
 b3(t){world(t);sw(NK[0],.75);sw(GM,-.75);holdSalad(NK[0],t);gF(t,'b3',{brow:1,wide:1,mood:'smile',look:[-.5,.2]});bob(GM,'b3',t);aim(GM.aL,-.6,1,.3);aim(GM.aR,.6,1,.3);NK[0].f({mood:'smile',brow:.8});
  const pk=t>word('b3',3)-.05?ss(cl((t-word('b3',3)+.05)/.15)):0;const q=NK[0].g.position,r=.75;if(pk<.5)look([.4,5.3,15.4],[-.1,4.1,6.2],40,0,t,[NK[0],GM]);else look([q.x+sin(r)*6.4,5.0,q.z+cos(r)*6.4],[q.x,5.0,q.z],38,0,t,[NK[0]]);
  ov.push(()=>{if(t>word('b3',3))big('EYEBROWS!','#ff9ad5',back((t-word('b3',3))/.12),640,-.1,140)})},
 b4(t){world(t);kF(t,'b4',{wide:1,brow:1,mood:'grit',look:[0,0]});bob(K,'b4',t,.05);aim(K.aL,-.6,.6,.6);aim(K.aR,.6,.6,.6);look([3.4,5.0,3.6],[4.6,3.9,-3.4],40,.01,t,[K,...G9])},
 b5(t){world(t);LI.f({open:m('b5',t),mood:'flat',brow:.2,wide:0,look:[-.6,0],blink:t<L.b5.start+.3?1:0});look([4.6,5.2,7.8],[8.4,4.0,-1.0],40,0,t,[LI,K])},
 c1(t){world(t);const turn=ss(cl((t-L.c1.start)/.3));sw(NK[0],lerp(.75,2.45,turn));sw(GM,-.75);holdSalad(NK[0],t);nF(t,'c1',{wide:1,brow:1,mood:'flat',look:[0,.2]});bob(NK[0],'c1',t);
  const p=NK[0].g.position;look([3.0,5.4,-.4],[p.x,4.4,p.z],40,0,t,[NK[0]])},
 c2(t){world(t);kF(t,'c2',{wide:.2,brow:-.6,mood:'smile',look:[-.3,0]});bob(K,'c2',t,.04);const w=sin(t*12);aim(K.aR,.5,.9+.1*w,.4);aim(K.aL,-.4,-1,.3);look([2.6,5.4,2.8],[4.6,4.0,-3.5],40,0,t,[K,...G9])},
 c3(t){world(t);sw(NK[0],.2);nF(t,'c3',{wide:1,brow:1,mood:'grit',look:[0,0]});aim(NK[0].aL,-.55,1,.2);aim(NK[0].aR,.55,1,.2);NK[0].body.position.y=.12*Math.abs(sin(t*12));
  const k=ss(cl((t-word('c3',2))/.4));const p=NK[0].g.position;look([p.x+1.6,lerp(4.9,3.6,k),p.z+lerp(7.4,9.6,k)],[p.x,lerp(4.4,6.6,k),p.z],lerp(38,48,k),0,t,[NK[0]])},
 h3(t){world(t);lampsOff();bulbs.visible=false;const k=ss(cl((t-tBu+.3)/1.0));st.look([lerp(5.0,6.0,k),lerp(15.0,17.0,k),lerp(16.0,18.0,k)],[lerp(1.4,1.8,k),lerp(2.4,1.6,k),lerp(-.6,-.2,k)],56,0,t>tBu&&t<tBu+.6?.09:t<tBu?.02:0,t);
  ov.push(()=>{for(let i=1;i<=8;i++){if(t>=nkR(i)&&t<Math.min(nkL(i),tBu+.4))bubble('NEW YEAR, NEW ME!',[KP[0],7.4,KP[2]],44)}if(t>tBu-.02&&t<tBu+1.0)big('KA-BIN!','#ffd92e',back((t-tBu+.02)/.12),620,-.1,160)})},
 c4(t){world(t);dF(t,'c4',{look:[-.5,0]});D.body.position.y=.05*m('c4',t);cu(D,t,8.6,.4,4.0)},
 c5(t){world(t);kF(t,'c5',{wide:.3,brow:-1,mood:'grit',look:[0,-.2]});bob(K,'c5',t,.04);look([HK[0]+.9,2.4,HK[2]+7.6],[HK[0],1.9,HK[2]],42,0,t,[K])},
 c6(t){world(t);gF(t,'c6',{brow:1,wide:.6,look:[-.6,-.3]});bob(GM,'c6',t);kF(t,null,{wide:.6,brow:.6,look:[.6,.3]});aim(GM.aR,-.3,-.2,1);look([HK[0]+2.2,5.0,HK[2]+10.4],[HK[0]+1.6,2.8,HK[2]-.4],44,0,t,[K,GM])},
 c7(t){world(t);bulbs.visible=false;[0,1,2,3,4,5,6,7,8].forEach(i=>{const c=NK[i];const[x,z]=rest(nkP[i]);c.reset();c.place(x,-1.6,z,Math.atan2(1-x,17-z));aim(c.aR,.25,1,.1);aim(c.aL,-.6,-.3,.5);c.f({open:m('c7',t)*1.1,wide:1,brow:1,mood:'grit'})});
  kF(t,'c7',{wide:1,brow:1,look:[0,.3]});aim(K.aR,.25,1,.1);look([3.4,11.5,13.5],[2.4,1.2,-.2],54,0,t,[K,GM,...NK])},
 c8(t){world(t);gF(t,'c8',{brow:1,wide:.8,mood:'smile',look:[-.3,.4]});bob(GM,'c8',t);aim(GM.aL,-.5,1,.25);aim(GM.aR,.5,1,.25);kF(t,null,{wide:1,brow:1,look:[.6,.4]});
  const k=ss(cl((t-word('c8',2))/1.2));look([GH[0]-1.6+lerp(0,-1.5,k),lerp(5.4,6.6,k),GH[2]+lerp(8.2,13.5,k)],[GH[0]-.4,lerp(4.4,6.6,k),GH[2]],lerp(40,50,k),t>tLG&&t<tLG+.3?.07:0,t,[GM,K]);
  ov.push(()=>{if(t>tLG-.02)big('NEW GRANDMA?','#ff9ad5',back((t-tLG+.02)/.12),640,-.1,130)})}};
 // ---------- the board: old yous in the bin vs what's going on
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5';
 const landG=tL0+.04+TG,landK=tL1+.04+TK,landN=i=>nkL(i)+.66;
 const left=t=>{if(t>=L.c4.start)return['KEVINS IN TOWN','10',R_];if(t>=tBu)return['THE BIN','BURST!',R_];let n=9;if(t>=landG)n++;if(t>=landK)n++;for(let i=0;i<8;i++)if(t>=landN(i))n++;return['OLD YOUS IN THE BIN',String(n),n>15?R_:Y]};
 const right=t=>{if(t<tL0)return['GREG2 SAYS','"NEW ME!"',Y];if(t<L.a2.start)return['NEW GREG2','ARRIVED',G_];if(t<L.a3.start)return['GREG2 SAID IT','10 YEARS',R_];
  if(t<L.a4.start)return['KEVIN NEEDS','A NEW ME',Y];if(t<L.a5.start)return['GRANDMA LOVES','OLD KEVIN',P_];if(t<word('a5',8))return['OLD KEVIN LIVES IN','LEAVES',R_];if(t<L.b1.start)return['OLD KEVIN\'S NAME','KEBAB',R_];
  if(t<tL1)return['KEVIN SAYS','"NEW ME!"',Y];if(t<L.b2.start)return['OLD KEVIN IS','BINNED',R_];if(t<L.b3.start)return['NEW KEVIN HAS','A SALAD',G_];if(t<L.b4.start)return['NEW KEVIN HAS','EYEBROWS',G_];
  if(t<L.b5.start)return['OLD KEVIN IS','WATCHING',R_];if(t<L.c1.start)return['EVERYBODY GETS IT','WRONG',Y];if(t<L.c2.start)return['NEXT YEAR NEW KEVIN IS','OLD',R_];if(t<L.c3.start)return['OLD KEVIN IS','SMUG',Y];
  if(t<tC[0])return['NEW KEVIN SAYS','"NEW ME!"',R_];if(t<tBu){let n=1;for(let i=0;i<8;i++)if(t>=tC[i])n++;return['NEW KEVINS',String(n),R_]}if(t<L.c4.start)return['KEVINS','EVERYWHERE',R_];
  if(t<L.c5.start)return['THE BIN IS FULL OF','KEVIN',R_];if(t<L.c6.start)return['KEVIN IS','ANNOYING',R_];if(t<L.c7.start)return['GRANDMA\'S KEVIN','???',Y];if(t<L.c8.start)return['KEVINS SAYING "ME!"','10',R_];if(t<tLG)return['GRANDMA SAYS','"NEW ME!"',R_];return['NEW GRANDMA','INCOMING',R_]};
 const chg=[tL0,L.a2.start,L.a3.start,L.a4.start,L.a5.start,word('a5',8),L.b1.start,tL1,L.b2.start,L.b3.start,L.b4.start,L.b5.start,L.c1.start,L.c2.start,L.c3.start,...tC,tBu,L.c4.start,L.c5.start,L.c6.start,L.c7.start,L.c8.start,tLG];
 const chgL=[landG,landK,...[0,1,2,3,4,5,6,7].map(landN),tBu,L.c4.start];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);snowAt(t,st.cam.position);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_)),pa=Math.max(...chgL.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa});
  TM.capY={a1:1700,h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
