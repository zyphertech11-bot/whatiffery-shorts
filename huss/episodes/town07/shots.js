import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,canvasTex,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put}=W;
// town07: In this town, whatever anyone says to you, you have to say "you too".
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),F=new W.Fridge(),TO=new W.Toaster(),D=new W.Duck();
 const kBrows=K.face.children.filter(c=>c.isMesh);kBrows.forEach(b=>b.visible=false);// no eyebrows since town06 (the sneeze)
 const bow=()=>G(at(box(.36,.32,.12,0xd11f33,.05),-.2,0,0,0,0,.35),at(box(.36,.32,.12,0xd11f33,.05),.2,0,0,0,0,-.35),at(box(.15,.17,.15,0x9a0f1d,.04),0,0,.03));
 const towel=()=>at(box(.62,1.2,.14,0xffffff,.05),0,-.75,.52);
 const kBow=bow();kBow.position.set(0,.76,.56);K.tor.add(kBow);const kTowel=towel();K.aL.add(kTowel);
 // the waiter: black jacket, white shirt, bow tie, slicked hair, towel on the arm
 const WT=new W.Blocky({top:0x16161e,pants:0x16161e,skin:0xf0c8a0,hair:'flat',hairC:0x0e0e12});WT.tor.add(at(box(.72,1.5,.06,0xffffff,.03),0,.2,.51));{const b=bow();b.position.set(0,.76,.6);WT.tor.add(b)}WT.aL.add(towel());WT.head.add(at(box(.5,.07,.06,0x0e0e12,.02),0,.36,.64));
 const wNap=at(box(1.3,1.1,.05,0xffffff,.02),0,-.2,.54);WT.tor.add(wNap);
 // the barber from town06 (big moustache)
 const BB=new W.Blocky({top:0xffffff,pants:0x2a2a33,skin:0xe9b48a,hair:'flat',hairC:0x1c1c1c});BB.head.add(at(box(.95,.2,.16,0x1c1c1c,.06),0,.44,.66),at(box(.3,.32,.16,0x1c1c1c,.06),-.42,.34,.66),at(box(.3,.32,.16,0x1c1c1c,.06),.42,.34,.66));
 // toaster = the chef
 TO.toast.visible=false;const hat=G(at(cyl(.75,.7,.8,0xffffff,20),0,0,0),at(ball(.95,0xffffff),0,.75,0));hat.position.set(0,3.3,0);TO.body.add(hat);
 // the duck, already in handcuffs
 const anchor=a=>{const o=new T.Object3D();o.position.set(0,-1.25,0);a.add(o);return o};const dhL=anchor(D.aL),dhR=anchor(D.aR);
 const steel=W.mat(0xc9cfd8,{metalness:.8,roughness:.25});const ringM=()=>{const r=new T.Mesh(new T.TorusGeometry(.3,.08,8,20),steel);r.castShadow=true;return r};const cL=add(ringM()),cR=add(ringM()),chain=add(cyl(.05,.05,1,steel,8));
 const v1=new T.Vector3(),v2=new T.Vector3(),UP=new T.Vector3(0,1,0);
 const cuffs=()=>{D.g.updateMatrixWorld(true);dhL.getWorldPosition(v1);dhR.getWorldPosition(v2);cL.visible=cR.visible=chain.visible=true;cL.position.copy(v1);cR.position.copy(v2);cL.lookAt(v2);cR.lookAt(v1);chain.position.copy(v1).lerp(v2,.5);const d=v2.clone().sub(v1);chain.scale.set(1,Math.max(.05,d.length()-.5),1);chain.quaternion.setFromUnitVectors(UP,d.normalize())};
 const TW=W.townies(14);const C=[K,GM,F,TO,D,WT,BB,...TW];
 // ---------- props
 const lob=(s=1)=>{const r=0xe2372a,d=0xb8261c;const g=G(at(box(.55,.38,.8,r,.15),0,.19,0),at(box(.45,.3,.3,d,.1),0,.16,-.5),at(box(.36,.24,.25,r,.08),0,.13,-.74),at(box(.55,.1,.24,d,.04),0,.07,-.92));for(const k of[-1,1]){g.add(at(box(.1,.1,.45,r,.04),k*.22,.25,.5,0,k*.5,0),at(box(.3,.2,.42,r,.08),k*.4,.28,.82,0,k*.3,0),at(cyl(.03,.03,.32,0x15151c,6),k*.13,.45,.32,-.3,0,0),at(ball(.075,0x15151c),k*.13,.62,.37))}g.scale.setScalar(s);return g};
 const plated=()=>{const p=at(cyl(.85,.68,.1,0xffffff,24),0,.05,0),l=lob(.64);l.position.y=.09;const g=G(p,l);g.lob=l;return g};
 const N30=30,tower=add(G()),TP=[];for(let i=0;i<N30;i++){const p=plated();p.rotation.y=(i%2?.4:-.3)+i*.7;tower.add(p);TP.push(p)}
 const floorPl=add(G());const FP=[];for(let i=0;i<N30;i++){const p=plated();floorPl.add(p);FP.push(p)}
 const headL=[0,1,2].map(()=>add(lob(1.15)));
 const waiterLob=add(plated());
 // the restaurant: LE FANCY
 const rest=add(G());const rm=W.room({wall:'#7a1f2b',wall2:'#8a2834',tile:false,floor:'#f2e6cf',floor2:'#c9b99a',w:24,h:18,d:16});rm.children[0].visible=false;rest.add(rm);{const fw=new T.Mesh(new T.PlaneGeometry(24,18),new T.MeshStandardMaterial({color:0x7a1f2b,roughness:.8}));fw.rotation.y=PI;fw.position.set(0,9,8);rest.add(fw)}
 const wallM=new T.MeshStandardMaterial({roughness:.8,map:canvasTex(256,512,x=>{x.fillStyle='#7a1f2b';x.fillRect(0,0,256,512);x.fillStyle='#8f2c38';for(let i=0;i<4;i++)x.fillRect(16+i*64,0,24,512);x.fillStyle='#d9a93a';x.fillRect(0,0,256,10);x.fillRect(0,502,256,10)})});
 const PCOL=[-10,-6,-2,2,6,10],PN=[];for(const x of PCOL)for(const r of[0,1]){const m=box(4,9,.6,wallM,.03);const g=G(m);PN.push({g,x,y:4.5+9*r});rest.add(g)}
 const pan=(x,r)=>PN.find(p=>p.x==x&&p.y==4.5+9*r).g;
 const winTex=f=>canvasTex(320,400,x=>{const g=x.createLinearGradient(0,0,0,400);g.addColorStop(0,'#5fb0f5');g.addColorStop(.6,'#bfe6ff');g.addColorStop(.61,'#6fc46a');g.addColorStop(1,'#5fae5a');x.fillStyle=g;x.fillRect(0,0,320,400);x.fillStyle='#e9c46a';x.fillRect(30,150,90,95);x.fillStyle='#b5453c';x.fillRect(20,130,110,22);x.fillStyle='#a9d4f2';x.fillRect(190,120,100,125);x.fillStyle='#4b6ea8';x.fillRect(180,100,120,22);f?.(x);x.strokeStyle='#ffffff';x.lineWidth=22;x.strokeRect(0,0,320,400);x.lineWidth=12;x.beginPath();x.moveTo(160,0);x.lineTo(160,400);x.moveTo(0,200);x.lineTo(320,200);x.stroke()});
 const squish=(x,X,Y,s,c,h)=>{x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=c;x.beginPath();x.roundRect(-70,-60,140,130,24);x.fill();if(h){x.fillStyle=h;x.fillRect(-72,-68,144,34)}x.fillStyle='#fff';x.beginPath();x.ellipse(-28,-5,22,28,0,0,7);x.ellipse(28,-5,22,28,0,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(-24,0,11,0,7);x.arc(32,0,11,0,7);x.fill();x.fillStyle='#4a0f1c';x.beginPath();x.ellipse(0,42,26,20,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-60,-50,26,90);x.restore()};
 const WT0=winTex(),WT1=winTex(x=>{squish(x,80,95,1,'#f5c94c','#1c1c1c');squish(x,240,90,.95,'#e9b48a','#c7452b');squish(x,85,300,1.05,'#c98a5c','#2f6fd0');squish(x,245,305,1,'#f3c6a0','#e3b23c');x.fillStyle='#ffd92e';x.strokeStyle='#111';x.lineWidth=8;x.font='900 64px Inter';x.textAlign='center';x.strokeText('FREE??',160,215);x.fillText('FREE??',160,215)});
 const wins=[-6,-2].map(x=>{const m=new T.Mesh(new T.PlaneGeometry(2.8,3.4),new T.MeshStandardMaterial({map:WT0,roughness:.3}));m.position.set(0,.9,.31);pan(x,0).add(m);return m});
 const kingTex=canvasTex(300,380,x=>{x.fillStyle='#2b1d3a';x.fillRect(0,0,300,380);x.fillStyle='#f7f6f2';x.fillRect(100,60,100,90);x.beginPath();x.ellipse(150,215,85,55,0,0,7);x.fill();x.fillRect(110,215,80,95);x.fillStyle='#ffc61a';x.beginPath();x.moveTo(95,62);x.lineTo(110,18);x.lineTo(130,50);x.lineTo(150,8);x.lineTo(170,50);x.lineTo(190,18);x.lineTo(205,62);x.fill();x.fillStyle='#111';x.beginPath();x.arc(130,100,9,0,7);x.arc(170,100,9,0,7);x.fill();x.fillStyle='#ffc61a';x.font='900 30px Inter';x.textAlign='center';x.fillText('KING FLUSH IV',150,358)});
 {const fr=G(box(2.5,3.1,.14,0xc9a13a,.05),at(new T.Mesh(new T.PlaneGeometry(2.2,2.8),new T.MeshStandardMaterial({map:kingTex,roughness:.6})),0,0,.08));fr.position.set(0,1.6,.36);pan(2,0).add(fr)}
 {const s=sign("SAY 'YOU TOO'.\nIT'S THE LAW.",3.4,1.9,{bg:'#fff6d8',fg:'#d11f33',border:'#d9a93a',size:80});s.position.set(0,1.4,.36);pan(-10,0).add(s)}
 {const s=sign('MENU\nLOBSTER $82\nWATER $14\nLOOKING AT\nTHE MENU $5',3.2,3.8,{bg:'#15151c',fg:'#ffffff',border:'#d9a93a',size:70});s.position.set(0,2.2,.36);pan(10,0).add(s)}
 {const s=sign('LE FANCY ★★★★★\n(WE RATED IT)',3.8,1.6,{bg:'#15151c',fg:'#ffd92e',border:'#d9a93a',size:76});s.position.set(0,-1.4,.36);pan(-2,1).add(s)}
 {const s=sign('ORDER UP = HUSS!',3.8,.9,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:70});s.position.set(1,2.6,.36);pan(6,0).add(s)}
 // the kitchen pass
 const pass=G(at(box(5.2,2.6,1.2,0x3a2a22,.06),0,1.3,0),at(box(5.4,.16,1.4,0xb9c0cc,.03,{metalness:.5}),0,2.66,0),at(box(4.6,3.6,.1,0x1b1b22,.02),0,4.6,-1.0));const bell=G(at(cyl(.28,.32,.06,0x9aa4b4,16,{metalness:.6}),0,0,0),at(ball(.26,0xffc61a,{metalness:.6,roughness:.25}),0,.06,0));bell.children[1].scale.y=.75;bell.position.set(-1.6,2.76,.2);pass.add(bell);pass.position.set(7,0,-6.6);rest.add(pass);
 // chandelier
 const chand=G(at(cyl(.06,.06,3.6,0xc9a13a,6),0,1.8,0),at(new T.Mesh(new T.TorusGeometry(1.5,.12,8,32),W.mat(0xd9a93a,{metalness:.6,roughness:.3})),0,0,0,PI/2,0,0));for(let i=0;i<8;i++){const a=i/8*2*PI;chand.add(at(cyl(.08,.08,.4,0xffffff,8),cos(a)*1.5,.3,sin(a)*1.5),at(ball(.13,0xffe39a,{emissive:0xffc040,emissiveIntensity:1.2}),cos(a)*1.5,.6,sin(a)*1.5))}chand.position.set(-3,14.4,-3.2);rest.add(chand);
 // tables (draped, so they reach the floor)
 const table=(r,h,x,z)=>{const g=G(at(cyl(r,r*1.04,h,0xffffff,28,{roughness:.6}),0,h/2,0),at(cyl(r*1.02,r*1.02,.06,0xf2f2f2,28),0,h,0));g.position.set(x,0,z);rest.add(g);return g};
 const T0=table(1.9,2.6,-3,-3.2),TD=table(1.05,3.0,0,4.3),TF=table(1.5,2.6,-8,1.8),TB=table(1.4,2.6,6.8,3.1),TX=table(1.5,2.6,-8.6,-5.4);
 T0.add(at(cyl(.12,.12,.7,0xffffff,10),0,2.95,0),at(ball(.12,0xffd060,{emissive:0xffa020,emissiveIntensity:1.5}),0,3.4,0));for(const[a,b]of[[-1.1,.4],[1.1,.4],[0,-1.15]])T0.add(at(cyl(.62,.5,.07,0xffffff,20),a,2.66,b));
 const paper=sign('LOCAL DUCK\nARRESTS SELF',1.5,1.1,{bg:'#f4f4ee',fg:'#15151c',border:'#bdbdb5',size:70});paper.rotation.x=-PI/2+.25;paper.position.set(.3,3.08,.1);TD.add(paper);
 const chair=(x,z,ry)=>{const g=G(at(box(1.9,.3,1.8,0x9a1424,.1),0,1.45,0),at(box(1.9,2.6,.3,0x9a1424,.1),0,2.6,-.9),at(box(.2,1.3,.2,0xc9a13a,.03),-.8,.65,-.7),at(box(.2,1.3,.2,0xc9a13a,.03),.8,.65,-.7),at(box(.2,1.3,.2,0xc9a13a,.03),-.8,.65,.7),at(box(.2,1.3,.2,0xc9a13a,.03),.8,.65,.7));g.position.set(x,0,z);g.rotation.y=ry;rest.add(g);return g};
 const chK=chair(-3,-5.3,0),chG=chair(-5.6,-2.3,1.1),chW=chair(-.4,-2.3,-1.1);
 // money, purse, moth
 const cash=add(G(at(box(1.1,.5,.04,0x5fb36a,.02),0,0,0),at(new T.Mesh(new T.PlaneGeometry(1,.42),new T.MeshBasicMaterial({map:canvasTex(256,108,x=>{x.fillStyle='#8fd39a';x.fillRect(0,0,256,108);x.fillStyle='#1f5a2a';x.font='900 70px Inter';x.textAlign='center';x.fillText('$10',128,80)})})),0,0,.03),at(cyl(.2,.2,.05,0xd9b23a,16,{metalness:.5}),.85,-.1,.05,PI/2,0,0)));
 const purse=add(G(at(box(.9,.7,.4,0xff8fb3,.15),0,0,0),at(new T.Mesh(new T.TorusGeometry(.3,.05,6,16,PI),W.mat(0xc9a13a,{metalness:.6})),0,.35,0)));
 const moth=add(G(at(box(.12,.12,.3,0x8a7a6a,.04),0,0,0),at(box(.45,.04,.3,0xcbbfa8,.02),-.25,0,0),at(box(.45,.04,.3,0xcbbfa8,.02),.25,0,0)));
 const crate=add(G(box(2.4,1.2,2.2,0x8a5a32,.05),at(sign('LOBSTERS',2.2,.6,{bg:'#e2372a',fg:'#ffffff',border:'#5a3a22',size:90}),0,0,1.12)));
 const sweat=Array.from({length:6},()=>{const b=ball(.13,0x66d0ff,{roughness:.1},10);b.castShadow=false;b.scale.y=1.5;return add(b)});
 const street=W.bigTown();const sLaw=add(sign("SAY 'YOU TOO'.\nIT'S THE LAW.",4,2.3,{bg:'#fff6d8',fg:'#d11f33',size:84,post:true}));
 const hats=[0,1].map(()=>add(G(at(cyl(.02,.5,1.1,0x37c4ff,12),0,0,0),at(ball(.13,0xffd92e),0,.58,0))));
 for(const o of[street,...P,...C.map(c=>c.g)])st.s.add(o);
 // ---------- positions
 const KS=[2.4,0,.4];// where Kevin trips
 const DP=[0,0,3.1],FPp=[-8,0,.4],BP=[6.8,0,1.7],GP=[-5.4,-.4,-2.3],WP=[-.6,-.4,-2.3],KP=[-3,-.4,-5.0],TOP=[7,1.2,-7.1];
 // ---------- physics 1: thirty lobsters, one shoelace
 const R1=rng(21),A=new Sim(RAPIER,.7);const stat=(s,p)=>A.add(s,p,{kin:true});stat(['cyl',1.9,2.6],[-3,1.3,-3.2]);stat(['cyl',1.05,3.0],[0,1.5,4.3]);stat(['cyl',1.5,2.6],[-8,1.3,1.8]);stat(['cyl',1.4,2.6],[6.8,1.3,3.1]);stat(['cyl',1.5,2.6],[-8.6,1.3,-5.4]);stat(['cap',.9,2.6],[DP[0],2.4,DP[2]]);stat(['box',2.7,6,1.7],[FPp[0],3,FPp[2]]);stat(['cap',.9,2.6],[BP[0],2.4,BP[2]]);
 A.k=A.doll([KS[0],.02,KS[2]],[0,0,0]);A.p=TP.map((_,i)=>A.add(['cyl',.84,.28],[KS[0],6.05+i*.3,KS[2]+.25],{dens:.4,fr:.5,re:.25,ang:.3}));
 A.run(4.2,t=>{if(t>.05&&!A.go){A.go=1;A.k.forEach(b=>{b.setLinvel({x:-.3,y:3,z:-1.2},true);b.setAngvel({x:-6,y:0,z:.5},true)});A.p.forEach((b,i)=>{const h=i/29;b.setLinvel({x:-(1+4*h)*(.5+R1()),y:.5+1.5*h*R1(),z:3+6*h*(.5+R1())},true);b.setAngvel({x:(R1()-.5)*8,y:(R1()-.5)*4,z:(R1()-.5)*8},true)})}});
 const tA=L.c2.end;
 // ---------- physics 2: the whole town comes in for free dinner
 const R2=rng(5),B=new Sim(RAPIER,.7);const sB=(s,p)=>B.add(s,p,{kin:true});sB(['cyl',1.9,2.6],[-3,1.3,-3.2]);sB(['cyl',1.05,3.0],[0,1.5,4.3]);sB(['cyl',1.5,2.6],[-8,1.3,1.8]);sB(['cyl',1.4,2.6],[6.8,1.3,3.1]);sB(['cyl',1.5,2.6],[-8.6,1.3,-5.4]);sB(['box',5.2,2.6,1.2],[7,1.3,-6.6]);sB(['box',.5,18,16],[-12.25,9,0]);sB(['box',.5,18,16],[12.25,9,0]);
 for(const p of[DP,BP,[2.6,0,.6],[GP[0],0,GP[2]],[WP[0],0,WP[2]]])sB(['cap',.95,2.4],[p[0],2.4,p[2]]);sB(['box',2.7,6,1.7],[FPp[0],3,FPp[2]]);
 B.w_=PN.map(p=>B.add(['box',4,9,.6],[p.x,p.y,-8],{dens:.25,fr:.7,re:.05,ang:.4}));
 B.d=TW.map((_,i)=>B.doll([-10.5+21*(i/13)+(R2()-.5),.05+(i%3)*1.6,-10.6-2.4*R2()],[0,0,0]));
 B.run(7,t=>{if(t>.12&&!B.go){B.go=1;B.d.forEach((d,i)=>{const vz=21+9*R2(),vy=4+5*R2(),vx=(R2()-.5)*5;d.forEach(b=>{b.setLinvel({x:vx,y:vy,z:vz},true);b.setAngvel({x:4+(R2()-.5)*6,y:(R2()-.5)*6,z:(R2()-.5)*6},true)})})}});
 const tB=L.h3.start;
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0)}rest.visible=false;street.visible=false;street.position.z=0;street.scroll(0);kBow.visible=kTowel.visible=false;wNap.visible=false;TP.forEach(p=>{p.visible=true;p.lob.visible=true});FP.forEach(p=>p.lob.visible=true);wins.forEach(w=>w.material.map=WT0);bell.position.y=2.76;for(const p of PN){p.g.position.set(p.x,p.y,-8);p.g.quaternion.identity()}st.light('in');st.s.fog=new T.Fog(0xd3f0ff,90,220)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const sit=(c,p,ry)=>{c.place(p[0],p[1],p[2],ry);c.lL.rotation.x=-1.5;c.lR.rotation.x=-1.5};
 const staff=t=>t>=L.b5.end+.08;
 const bub=(s,p,k=1,col='#15151c')=>{const v=new T.Vector3(...p).project(st.cam),X=(v.x+1)/2*st.W,Y=(1-v.y)/2*st.H,c=st.x;c.save();c.translate(X,Y);c.scale(k,k);c.font='900 64px Inter';const w=c.measureText(s).width+70;c.fillStyle='#0b0b12';c.beginPath();c.roundRect(-w/2-8,-62,w+16,124,40);c.fill();c.beginPath();c.moveTo(-20,58);c.lineTo(0,100);c.lineTo(20,58);c.fill();c.fillStyle='#ffffff';c.beginPath();c.roundRect(-w/2,-54,w,108,34);c.fill();c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,3);c.restore()};
 const stamp=(s,col,k,y=1060,rot=-.12)=>st.text(s,y,150,col,{k,rot});
 const ov=[];
 // headlobsters: 0 duck, 1 fridge, 2 barber. They fly off the tower when Kevin trips.
 const HOST=[[D.head,[0,2.05,0],0],[F.body,[0,5.9,0],.4],[BB.head,[0,1.68,0],-.3]];
 const headLobs=t=>{const q=t-tA;if(q<0)return;HOST.forEach(([h,o,ry],i)=>{const L_=headL[i];L_.visible=true;h.updateMatrixWorld(true);const end=h.localToWorld(new T.Vector3(...o)),u=cl((q-.12-.1*i)/.75);if(u>=1){L_.position.copy(end);L_.rotation.set(0,ry,0);return}const s=new T.Vector3(KS[0],6.05+(29-i)*.3,KS[2]+.25),p=s.clone().lerp(end,u);p.y+=5*sin(PI*u);L_.position.copy(p);L_.rotation.set(u*9,u*4,0)})};
 // the room in its normal state, with the diners in it
 const room=(t,o={})=>{rest.visible=true;street.visible=true;street.position.z=-34;if(t>=L.d3.start)wins.forEach(w=>w.material.map=WT1);
  const q=t-tB;if(q>0)PN.forEach((p,i)=>{const r=play(B.w_[i],q);p.g.position.set(r[0],r[1],r[2]);p.g.quaternion.set(r[3],r[4],r[5],r[6])});
  if(!o.noD){D.place(DP[0],0,DP[2],.15);D.idle(t);D.f(o.dF||{mood:'flat',brow:.3,look:[.3,0]});aim(D.aL,1.1,.35,1.3);aim(D.aR,-1.1,.35,1.3);cuffs()}
  if(!o.noF){F.place(FPp[0],0,FPp[2],.35);F.f(o.fF||{mood:'flat',brow:-.2,look:[.5,0]});aim(F.aL,.6,-.1,1);aim(F.aR,-.2,-.1,1)}
  if(!o.noB){BB.place(BP[0],0,BP[2],-.3);BB.idle(t+1);BB.f(o.bF||{mood:'smile',brow:.2,look:[-.5,0]})}
  if(!o.noT){TO.place(TOP[0],TOP[1],TOP[2],0);TO.idle(t);TO.f(o.tF||{mood:'grit',brow:-.8,look:[-.4,0]})}
  if(!o.noX&&q<0){[0,1].forEach(i=>{const c=TW[i+3];sit(c,[-8.6+(i?1.6:-1.6),-.4,-6.6+(i?0:.3)],i?-.4:.4);c.f({mood:'smile',brow:.3,look:[.6,0]})})}
  if(!o.noG){sit(GM,GP,1.1);GM.f(o.gF||{mood:'smile',brow:.3,look:[.6,0]});aim(GM.aL,.4,-.3,1);aim(GM.aR,-.2,-.3,1)}
  if(!o.noW){if(t>=L.b3.start-.05){sit(WT,WP,-1.1);wNap.visible=true;WT.f(o.wF||{mood:'smile',brow:.4,look:[-.6,0]});aim(WT.aL,.3,-.2,1);aim(WT.aR,-.3,-.2,1)}}
  if(t>=L.h1.end-.05&&q<.0){waiterLob.visible=true;waiterLob.position.set(-1.6,2.63,-2.75);waiterLob.rotation.y=-1}
  if(t>=tA){floorPl.visible=true;FP.forEach((p,i)=>{if(i>=27)p.lob.visible=false;put(p,play(A.p[i],t-tA))});headLobs(t)}
  if(q>0)TW.forEach((c,i)=>c.rag(B.d[i].map(x=>play(x,q))))};
 const kSeat=(t,f)=>{sit(K,KP,0);K.f(f);aim(K.aL,.3,-.25,1);aim(K.aR,-.3,-.25,1)};
 const kStand=(x,z,ry,f)=>{K.place(x,0,z,ry);kBow.visible=kTowel.visible=true;K.f(f)};
 const stackOn=(t,n,wob=0)=>{K.g.updateMatrixWorld(true);const base=K.g.localToWorld(new T.Vector3(0,6.05,.25));TP.forEach((p,i)=>{p.visible=i<n;const h=i/29;p.position.set(base.x+wob*1.6*h*h*sin(t*3.1)+.04*sin(i*2.3),base.y+i*.3,base.z+wob*.9*h*h*cos(t*2.3))});tower.visible=true;aim(K.aL,.45,1,.25);aim(K.aR,-.45,1,.25)};
 const sweatK=(t,x,y,z,n=3)=>sweat.slice(0,n).forEach((b,i)=>{b.visible=true;const v=(t*1.1+i/n)%1,s=i%2?1:-1;b.position.set(x+s*(.8+v*.5),y-v*1.2,z+.7);b.scale.setScalar(.65*(1-v*.5))});
 const shot={
 a1(t,u){street.visible=true;st.light('day');sLaw.visible=true;sLaw.position.set(.6,5.4,-10);sLaw.rotation.y=0;
  D.place(-1.9,0,1.2,.45);D.f({mood:'flat',brow:-.2,look:[0,-.9],wide:.3});D.head.rotation.x=.35;aim(D.aL,1.15,-.6,1.2);aim(D.aR,-1.15,-.6,1.2);cuffs();
  const g=TW[8];g.place(1.7,0,1.0,-.45);g.idle(t);g.f({mood:'smile',brow:.5,look:[-.5,0]});
  const a=TW[2],b=TW[5];a.place(-4.2,0,-6,.5);b.place(-1.4,0,-6.4,-.5);a.idle(t);b.idle(t+2);a.f({mood:'smile',look:[.6,0]});b.f({open:.5,look:[-.6,0],wide:.6});hats.forEach((h,i)=>{h.visible=true;const c=[a,b][i];c.g.updateMatrixWorld(true);h.position.copy(c.head.localToWorld(new T.Vector3(0,1.9,0)))});
  ov.push(()=>{bub("YOU'RE UNDER ARREST!",[-.9,8.2,1.2],.78);bub('YOU TOO!',[1.9,6.9,1.0],1,'#d11f33');bub('HAPPY BIRTHDAY!',[-4.4,7.1,-6],.5);bub('YOU TOO!',[-1.2,6.4,-6.4],.5,'#d11f33')});
  st.look([0,6.2,16.5-u*.7],[0,4.4,-1],46,0,0,t)},
 a2(t,u){room(t,{noW:1});kSeat(t,{open:m('a2',t),mood:'flat',brow:.2,look:[.2,-.6]});K.head.rotation.x=.15;cash.visible=true;cash.position.set(-3,2.85,-3.7);cash.rotation.set(-1.1,0,0);GM.f({mood:'smile',brow:.4,look:[.6,.1]});st.look([-3.0,6.6,7.8-u*.6],[-3.6,3.9,-3.6],44,0,0,t)},
 b1(t,u){room(t,{noW:1});kSeat(t,{mood:'flat',brow:.2,look:[.8,.2]});WT.place(-.4,0,-1.2,-.55);WT.idle(t).talk(t,m('b1',t)*.25);WT.f({open:m('b1',t),mood:'smile',brow:.6,look:[-.6,-.1]});WT.body.rotation.x=.1;st.look([-2.2,5.4,7.0-u*.4],[-1.8,4.4,-3],40,0,0,t)},
 b2(t,u){room(t,{noW:1});kSeat(t,{open:m('b2',t),mood:'grit',brow:-.6,wide:.6,look:[.7,0]});WT.place(-.4,0,-1.2,-.55);WT.f({mood:'smile',brow:.6,look:[-.6,0]});sweatK(t,-3,5,-4.6,2);st.look([-3,4.7,2.4-u*.3],[-3,4.3,-5],40,0,0,t);if(t>L.b2.end)ov.push(()=>{})},
 b3(t,u){room(t,{wF:{open:m('b3',t),mood:'smile',brow:.6,look:[-.4,.2]}});WT.talk(t,m('b3',t)*.2);kSeat(t,{mood:'flat',brow:-.4,wide:.8,look:[.8,0]});st.look([-1.6,4.8,5.6-u*.4],[-1.6,4,-3],40,0,0,t)},
 h1(t,u){const b=beat('h1',t);room(t,{tF:{open:b>.3?1:.3,mood:'grit',brow:-1,wide:.6,look:[-.6,0]}});aim(TO.aL,.2,-1+1.6*b,.6);bell.position.y=2.76-.05*b;kSeat(t,{wide:1,look:[.7,0]});
  const q=cl((t-L.h1.start)/.55);waiterLob.visible=true;const s=new T.Vector3(5.4,2.9,-6.3),e=new T.Vector3(-1.6,2.63,-2.75),p=s.clone().lerp(e,ss(q));p.y+=3*sin(PI*q);waiterLob.position.copy(p);waiterLob.rotation.y=q*6;st.look([2.6,6.4,8.4],[3.4,3.6,-4.2],50,0,.05*b,t)},
 b4(t,u){room(t,{wF:{mood:'smile',brow:.3,look:[-.8,0]}});aim(WT.aR,-.3,.2,1);K.place(KP[0],-.1,KP[2],0);K.lL.rotation.x=-1;K.lR.rotation.x=-1;K.f({open:m('b4',t),mood:'grit',brow:-1,wide:.6,look:[.8,0]});aim(K.aR,1,.15,.5);aim(K.aL,.3,-.3,1);const k=t>word('b4',1)-.03?back((t-word('b4',1))/.12):0;st.look([-2.6,5.1,3.2-1.4*k],[-2.6,4.5,-5],40,.04*k,.03+.05*k,t)},
 b5(t,u){room(t,{wF:{open:m('b5',t),mood:'smile',brow:.6,look:[-.8,.1]}});WT.talk(t,m('b5',t)*.2);const on=staff(t);K.place(KP[0],-.1,KP[2],0);K.lL.rotation.x=-1;K.lR.rotation.x=-1;kBow.visible=kTowel.visible=on;K.f({mood:'flat',brow:-.6,wide:on?1:.3,look:on?[0,-.9]:[.8,0]});if(on)K.head.rotation.x=.3;st.look([-1.6,5,5.2-u*.3],[-1.9,4.3,-4],42,0,0,t);if(on){const q=t-L.b5.end-.08;ov.push(()=>stamp('HIRED','#ffd92e',back(q/.14),880))}},
 b6(t,u){room(t,{gF:{open:m('b6',t),mood:'smile',brow:.6,look:[.7,.4],wide:.3}});GM.talk(t,m('b6',t)*.3);aim(GM.aR,-.3,1,.3);kStand(-2.4,-.3,-.6,{mood:'flat',brow:-.4,look:[-.7,0]});K.idle(t);GM.g.rotation.y=.6;st.look([-3.8,5.4,6.4-u*.4],[-3.9,4.3,-1.6],44,0,0,t)},
 b7(t,u){room(t);kStand(-2.4,-.3,-.6,{open:m('b7',t),mood:'grit',brow:-1,wide:.5,look:[-.6,0]});K.talk(t,m('b7',t)*.5);aim(K.aR,-1,.3,-.2);GM.g.rotation.y=.6;GM.f({mood:'smile',brow:.6,look:[.6,.3]});sweatK(t,-2.4,5.2,-.3,3);st.look([-2.3,5.3,6.0-u*.3],[-2.6,4.6,-.4],40,0,0,t)},
 b8(t,u){room(t,{gF:{open:m('b8',t),mood:'smile',brow:.6,look:[.7,.3]}});GM.talk(t,m('b8',t)*.2);kStand(-2.4,-.3,-.6,{mood:'flat',brow:-1,look:[-.6,-.2]});GM.g.rotation.y=.6;purse.visible=true;purse.position.set(-4.9,3.0,-1.5);purse.rotation.y=1;const q=t-L.b8.end;if(q>0){moth.visible=true;moth.position.set(-4.9+.6*q,3.3+1.6*q+.15*sin(t*20),-1.5+.8*q);moth.children[1].rotation.z=.6*sin(t*40);moth.children[2].rotation.z=-.6*sin(t*40)}st.look([-4.4,5.1,4.4-u*.3],[-5.2,4.2,-2.2],40,0,0,t)},
 h2(t,u){const b=beat('h2',t);room(t,{tF:{open:b>.3?1:.3,mood:'grit',brow:-1,wide:.6,look:[-.6,.4]}});aim(TO.aL,.2,-1+1.6*b,.6);bell.position.y=2.76-.05*b;kStand(4.2,-3.2,0,{open:.2+.5*b,wide:1,brow:-1,look:[0,.9]});K.head.rotation.x=-.35;
  const n=Math.min(30,Math.floor(cl((t-L.h2.start)/(L.h2.end-L.h2.start+.1))*31));stackOn(t,n,.3);const tip=TP[Math.max(0,n-1)];
  if(n<30){const p=TP[n];p.visible=true;const f=((t-L.h2.start)/(L.h2.end-L.h2.start+.1)*31)%1,s=new T.Vector3(5.4,2.9,-6.3),e=new T.Vector3(tip.position.x,tip.position.y+.3,tip.position.z),x=s.lerp(e,f);x.y+=2*sin(PI*f);p.position.copy(x)}
  sweatK(t,4.2,5.4,-3.2,3);st.look([2.2,8.4,19.5],[3.6,8.4,-4],52,0,.04*b,t)},
 c1(t,u){room(t,{dF:{open:m('c1',t),mood:'flat',brow:.4,look:[.9,-.2]}});D.talk(t,m('c1',t)*.2);const p=cl(u/.95);kStand(KS[0],lerp(-3,KS[2],p),0,{mood:'grit',brow:-1,wide:.6,look:[0,.8]});K.run(t,1.6,.45);stackOn(t,30,1);st.look([.6,8.6,17.8],[.4,7.4,-.5],56,0,0,t)},
 c2(t,u){if(t<tA){room(t);kStand(KS[0],KS[2],0,{open:m('c2',t),mood:'flat',brow:-1,wide:.4,look:[0,-.9]});K.head.rotation.x=.45;stackOn(t,30,1);st.look([.6,8.6,17.8],[.4,7.4,-.5],56,0,0,t);return}
  const q=t-tA;room(t,{dF:{open:q>.9?.6:0,wide:1,brow:-1,look:[.6,.5]},fF:{open:.6,wide:1,brow:-1,look:[0,.9]},bF:{open:.6,wide:1,brow:-1,look:[-.3,.9]},gF:{open:.5,wide:1,brow:-1,look:[.6,.3]},wF:{mood:'smile',brow:.4,look:[-.6,0]}});kBow.visible=kTowel.visible=true;K.rag(A.k.map(x=>play(x,q)));K.f({open:1,wide:1});tower.visible=false;st.look([1.2,10.6,21.5],[-.4,5.2,.5],60,0,q<.6?.25*(1-q/.6)*(q>.35?1:0):0,t)},
 c3(t,u){room(t,{dF:{open:m('c3',t),mood:'grit',brow:-1,look:[.8,-.5]}});D.talk(t,m('c3',t)*.2);aim(D.aL,1.1,.35,1.3);aim(D.aR,-1.1,.35,1.3);cuffs();kBow.visible=kTowel.visible=true;K.rag(A.k.map(x=>play(x,9)));st.look([.4,5.4,10.2-u*.4],[0,4.6,3.1],40,0,0,t)},
 c4(t,u){room(t,{dF:{mood:'grit',brow:-1,look:[.8,-.5]}});kBow.visible=kTowel.visible=true;K.rag(A.k.map(x=>play(x,9)));K.f({open:m('c4',t),mood:'flat',brow:-1,look:[0,.4]});K.g.updateMatrixWorld(true);const h=K.head.getWorldPosition(new T.Vector3()),tr=K.tor.getWorldPosition(new T.Vector3()),dv=h.clone().sub(tr).setY(0).normalize();st.look([h.x-dv.x*2.6,h.y+6.2,h.z-dv.z*2.6],[h.x+dv.x*.4,h.y+.3,h.z+dv.z*.4],40,0,0,t)},
 c5(t,u){room(t,{dF:{open:m('c5',t),mood:'grit',brow:-1,wide:.4,look:[.4,-.2]}});aim(D.aL,.5,1,.15);aim(D.aR,-.5,1,.15);cuffs();kBow.visible=kTowel.visible=true;K.rag(A.k.map(x=>play(x,9)));const k=t>word('c5',1)-.03?back((t-word('c5',1))/.12):0;st.look([.2,6.0,10.6-u*.3-1.6*k],[0,5.2,3.1],42,.04*k,.04*k,t)},
 d1(t,u){room(t,{tF:{mood:'grit',brow:-1,look:[-.6,-.2]}});kStand(2.6,.6,2.5,{open:m('d1',t),mood:'grit',brow:-1,wide:.4,look:[.2,.1]});K.talk(t,m('d1',t)*.4);aim(K.aR,-1,.5,-.3);aim(K.aL,.4,-.4,.3);st.look([5.6,5.2,-4.2],[2.6,4.7,.6],44,0,0,t)},
 d2(t,u){room(t,{tF:{open:m('d2',t),mood:'grit',brow:-1,wide:.2,look:[-.3,-.2]}});TO.talk(t,m('d2',t)*.3);kStand(2.6,.6,2.5,{mood:'smile',wide:.6,look:[.2,.1]});const k=t>L.d2.end?back((t-L.d2.end)/.14):0;st.look([5.8,5.2,-.8-u*.3],[6.8,4,-7],40,0,0,t);if(t>L.d2.end)ov.push(()=>stamp('FREE!','#7ef0b0',k,800))},
 d3(t,u){room(t,{noG:1,wF:{mood:'smile',brow:.4,look:[-.6,0]}});GM.place(-5.6,1.6,-2.3,.3);GM.talk(t,m('d3',t)*.6);GM.f({open:m('d3',t),mood:'smile',brow:.8,look:[.3,.3],wide:.4});aim(GM.aR,-.4,1,.2);aim(GM.aL,.6,1,.2);kStand(2.6,.6,0,{wide:1,brow:-1,open:.5,look:[-.8,0]});const k=t>word('d3',3)-.03?back((t-word('d3',3))/.12):0;st.look([-4.4,6.6,6.6-u*.4-1.2*k],[-5.0,5.8,-4.0],46,.03*k,.04*k,t)},
 h3(t,u){const q=t-tB,b=beat('h3',t);room(t,{noG:1,dF:{open:1,wide:1,brow:-1,look:[0,0]},fF:{open:1,wide:1,brow:-1},bF:{open:1,wide:1,brow:-1}});GM.place(-5.6,1.6,-2.3,.3);GM.f({open:b,mood:'smile',wide:1,brow:.8});aim(GM.aR,-.4,1,.2);aim(GM.aL,.6,1,.2);kStand(2.6,.6,0,{open:1,wide:1,brow:-1});aim(K.aL,-.8,.6,.4);aim(K.aR,.8,.6,.4);
  st.look([0,8.4,21],[0,5.2,-3],58,0,q>.25&&q<1.2?.22:.04,t);if(q>.28&&q<.4)st.flash(.4*(1-(q-.28)/.12))},
 e1(t,u){room(t,{noG:1,noT:1,wF:{mood:'smile',brow:.4,look:[-.6,-.3]}});GM.place(-5.6,1.6,-2.3,.3);GM.f({mood:'smile',brow:.6,look:[.4,-.4]});kStand(2.6,.6,0,{open:m('e1',t),mood:'flat',brow:-1,look:[-.3,0]});aim(WT.aR,-.2,.3,1);st.look([-1.2,9.6,19.5-u*.6],[0,3.6,-1.5],54,0,0,t)},
 e2(t,u){room(t,{noT:1,noG:1});crate.visible=true;crate.position.set(4.3,.6,1.6);crate.rotation.y=-.6;TO.place(4.3,1.2,1.6,-.9);TO.idle(t).talk(t,m('e2',t)*.6);TO.f({open:m('e2',t),mood:'grit',brow:-1,wide:.3,look:[-.6,.4]});aim(TO.aR,-1,.4,.4);kStand(1.7,.4,.8,{mood:'flat',brow:-1,wide:.5,look:[.8,-.4]});const k=t>word('e2',6)-.03?back((t-word('e2',6))/.12):0;st.look([3.0,4.8,9.6-u*.3-1.2*k],[3.0,4.0,1],40,.03*k,.03+.05*k,t)},
 e3(t,u){room(t,{noT:1,noG:1});crate.visible=true;crate.position.set(4.3,.6,1.6);crate.rotation.y=-.6;TO.place(4.3,1.2,1.6,-.9);TO.f({mood:'flat',brow:t>L.e3.end+.1?.8:-1,wide:t>L.e3.end+.1?1:.2,look:t>L.e3.end+.1?[0,-.9]:[-.6,.4]});if(t>L.e3.end+.1)TO.body.rotation.x=.25;kStand(1.7,.4,.8,{open:m('e3',t),mood:'flat',brow:-1,look:[.8,-.4]});st.look([3.0,4.6,9.2-u*.4],[2.9,3.8,.8],40,0,0,t)}};
 const ids=TM.lines.map(l=>l.id);
 const fmt=n=>'$'+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
 const bill=t=>{if(t>=word('e2',6))return['1 RESTAURANT','#ff3b30'];if(t>=L.d2.end+.05)return['$0','#7ef0b0'];if(t>=L.h2.start){const k=cl((t-L.h2.start)/(L.h2.end-L.h2.start+.1));return[fmt(96+2460*k),k>.4?'#ff3b30':'#ff9d1f']}if(t>=L.h1.end-.1)return[fmt(96*cl((t-L.h1.end+.1)/.3)),'#ffd92e'];return['$0','#ffd92e']};
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  if(t>=L.a2.start-.04){const[a,c]=bill(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0;st.board(a,'$11',t,pz(L.b8.end),{la:'THE BILL',lb:'KEVIN HAS',ca:c,cb:'#ffd92e',pa:Math.max(pz(L.h1.end),pz(L.d2.end+.05),pz(word('e2',6)))})}
  TM.capY={a1:1500,c4:1700,h2:1720,c1:1720,c2:1720,h3:1720,e1:1720}[id]||1420;st.captions(TM,t)}}
