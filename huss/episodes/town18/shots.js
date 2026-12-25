import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,studs,canvasTex}=W;
// town18: In this town, whatever face you make when you open a present, you're stuck with for a year (a padlock clamps on).
// Greg2 gets a sock: sad for a year. Grandma knitted Kevin's present: a sweater of HER FACE. Kevin forces "I LOVE it!": his fake grin locks.
// Grandma: he loves it, 364 more. "This is my SCARED face!" Duck: looks happy to me. The town: he loves everything? take my crap.
// Everyone dumps their unwanted gifts on him, Grandma's tower topples, he is buried to the neck, still grinning. Grandma: you missed one. (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tLid=1.75,tDis=2.35,tLockG=L.h1.start,tRip=L.a4.end+.12,tLockK=L.h2.start,tSheet=word('a8',3)-.05,tB0=L.h3.start-.15,tTop=L.h3.start+.55,tSink=L.h3.start+.35;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck({cop:false}),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=(i)=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const LI=mk(2),GR=mk(8);
 // the crowd: two lines down the street, facing inward
 const GRP2=[6.3,2.4],KP=[.9,0],GP=[-1.55,.5],DP=[2.75,-1.1],GRP=[3.05,2.7],BINP=[4.3,-4.5],FP=[-4.4,-4.6],TWP=[-1.55,-3.3];
 const SLOT=[[-4.4,1.6],[-4.4,-1.5],[-4.4,-7.6],[-4.4,-10.7],[4.4,1.0],[4.4,-1.6],[4.4,-7.6],[4.4,-10.7]];
 const FACES=[{mood:'grit',wide:1,brow:-1},{open:.85,wide:1,brow:1},{mood:'smile',wide:.2,brow:.9},{blink:1,mood:'grit'},{open:.6,wide:.6,brow:-1},{mood:'flat',wide:.8,brow:1,look:[.6,.4]},{mood:'smile',wide:1,brow:1},{open:1,wide:.2,brow:-.6}];
 const CROWD=SLOT.map(([x,z],i)=>({x,z,c:mk([0,1,3,4,5,6,9,11][i]),f:FACES[i],i,ry:x<0?PI/2-.45:-PI/2+.45}));
 const C=[K,GM,LI,GR,D,F,BF,...CROWD.map(r=>r.c)];
 // ---------- padlocks
 const GOLD=W.mat(0xffc61a,{metalness:.45,roughness:.28});
 const padlock=(s=1)=>{const g=G(at(box(.56,.48,.22,GOLD,.06),0,0,0),at(box(.1,.18,.05,0x15151c,.02),0,-.03,.12));const sh=new T.Mesh(new T.TorusGeometry(.17,.05,8,18,PI),W.mat(0xc9ccd6,{metalness:.6,roughness:.25}));sh.position.y=.24;g.add(sh);g.scale.setScalar(s);return g};
 const LOCK=new Map();const lockOn=(c,s=1)=>{const p=padlock(s);p.position.set(.82,.5,.3);p.rotation.set(0,.5,-.25);c.head.add(p);LOCK.set(c,p);return p};
 F.head=F.body;CROWD.forEach(r=>lockOn(r.c,1.05));lockOn(GR,1.1);lockOn(K,1.15);lockOn(F,1.6);LOCK.get(F).position.set(1.25,5.6,.6);
 // ---------- the Fridge: door gone (town13), stuck in a hole (town14), Baby Fridge
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});
 {const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);F.body.add(inside)}
 // ---------- props
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 const DECO=[];const PAPER=[0xd8352a,0x1fa35a,0x2f6fd0,0xf2b92c,0x8e44ad,0xff6fa8,0x27b3c4,0xf4f4f6],RIB=[0xffd92e,0xffffff,0xd8352a,0x1fa35a];
 const gift=(w,h,d,c,r)=>G(box(w,h,d,c,.05),at(box(w+.03,h+.03,.16,r,.02),0,0,0),at(box(.16,h+.03,d+.03,r,.02),0,0,0),at(ball(.17,r),-.14,h/2+.1,0),at(ball(.17,r),.14,h/2+.1,0));
 // Greg2's present (frame 1): box + flying lid + a sad sock
 const gBox=add(gift(1.5,1.1,1.2,0x2f6fd0,0xffd92e));const gLid=add(G(at(box(1.62,.26,1.32,0x2f6fd0,.05),0,0,0),at(ball(.2,0xffd92e),0,.22,0)));
 const sock=add(G(at(box(.36,.8,.36,0xf4f4f6,.12),0,.4,0),at(box(.36,.32,.62,0xf4f4f6,.12),0,0,.13),at(box(.38,.14,.38,0xd8352a,.03),0,.75,0)));
 // Grandma's lumpy present for Kevin (physics A: five panels burst)
 const PW=2.0,PH=1.55,PD=1.35,PC=0xd8352a,PR=0x1fa35a;const PX=KP[0],PY=2.5,PZ=KP[1]+1.3;
 const pan=(w,h,d,rib)=>add(G(box(w,h,d,PC,.03),...(rib?[at(box(rib[0],rib[1],rib[2],PR,.02),0,0,0)]:[])));
 const lidP=pan(PW+.06,.14,PD+.06,[.26,.18,PD+.1]);for(let i=0;i<4;i++)lidP.add(at(ball(.34+.08*(i%2),PC),-.6+.4*i,.18,(i%2-.5)*.4));lidP.add(at(ball(.26,PR),-.18,.42,0),at(ball(.26,PR),.18,.42,0));
 const PAN=[[lidP,[0,PH/2+.07,0],[PW+.06,.14,PD+.06],[-3.5,10,-2.5],[3,1,2]],[pan(PW,PH,.1,[.26,PH+.02,.14]),[0,0,PD/2],[PW,PH,.1],[2.5,7,3.2],[5,0,1]],[pan(PW,PH,.1,[.26,PH+.02,.14]),[0,0,-PD/2],[PW,PH,.1],[0,5,-4],[-3,1,0]],[pan(.1,PH,PD-.2,[.14,PH+.02,.26]),[-PW/2,0,0],[.1,PH,PD-.2],[-7,4,1.5],[0,2,4]],[pan(.1,PH,PD-.2,[.14,PH+.02,.26]),[PW/2,0,0],[.1,PH,PD-.2],[7,4,1.5],[0,-2,-4]]];
 // the sweater of Grandma's face
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('LOVE, GRANDMA',256,382)});
 const SW=G(box(2.6,2.35,.22,0xc8202a,.08));{const f=new T.Mesh(new T.PlaneGeometry(2.5,2.25),new T.MeshStandardMaterial({map:swTex,roughness:.9}));f.position.z=.12;SW.add(f)}
 const SL=[-1,1].map(s=>{const p=G(at(box(.66,1.95,.24,0xc8202a,.08),0,-.95,0),at(box(.7,.32,.27,0xffffff,.05),0,-1.85,0));p.position.set(s*1.25,1.05,0);SW.add(p);return p});
 SW.position.set(0,-.2,.66);K.tor.add(SW);
 // the tower of 364 more (physics B) and its sheet
 const TS=1.12,TL=7;const TB=[];for(let k=0;k<TL;k++)for(let i=0;i<3;i++)for(let j=0;j<3;j++){const n=TB.length;TB.push({m:add(gift(TS-.04,TS-.04,TS-.04,[0xc8202a,0x1fa35a,0xffffff][(i+j+k)%3],[0xffd92e,0xffffff,0xd8352a][(i+j+k+1)%3])),p:[TWP[0]+(i-1)*TS,TS/2+k*TS,TWP[1]+(j-1)*TS],k})}
 const sheet=add(box(3.6,TL*TS+.25,3.6,0xf4f4f6,.25,{roughness:1}));
 const towS=add(sign('364 MORE\n(ALL SWEATERS)',3.0,1.5,{bg:'#ffffff',fg:'#d11f33',border:'#15151c',size:90}));
 // Linda's bin (town16) + fruitcake; Baby Fridge's drum kit
 const bin=add(G(at(cyl(1.15,1.0,2.3,0x6b7280,18),0,1.15,0)));{const s=sign('TRASH',1.4,.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:110});s.position.set(0,1.3,1.12);bin.add(s)}
 const cake=add(G(at(box(1.3,.7,.8,0x6b3a1e,.12),0,0,0),at(box(1.32,.16,.82,0xf4f4f6,.06),0,.36,0),at(ball(.1,0xd8352a),-.3,.48,0),at(ball(.1,0x1fa35a),.25,.48,.1)));
 const drum=add(G(at(cyl(.75,.75,.8,0xd8352a,20),0,0,0),at(cyl(.77,.77,.08,0xf4f4f6,20),0,.42,0),at(cyl(.05,.05,1.0,0xd9d9de,6),.5,.85,0,0,0,.5),at(cyl(.05,.05,1.0,0xd9d9de,6),-.5,.85,0,0,0,-.5)));
 const PITM=new T.MeshBasicMaterial({color:0x020203});const fHole=add(at(box(3.3,.02,2.4,PITM,0),FP[0],.04,FP[1]));fHole.receiveShadow=false;
 // duck: FACE INSPECTOR clipboard
 const clip=G(at(box(.95,1.25,.07,0x8a5a30,.03),0,0,0));{const s=sign('FACE\nCHECK',.8,.9,{bg:'#ffffff',fg:'#1c2440',border:'#ffffff',size:110});s.position.z=.05;s.scale.setScalar(.9);clip.add(s)}clip.position.set(0,-1.55,.35);clip.rotation.set(-1.1,0,0);D.aL.add(clip);
 {const s=sign('FACE INSPECTOR',1.7,.42,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:90});s.position.set(0,2.5,.7);D.body.add(s)}
 // the little last present (c3)
 const tiny=add(gift(.62,.5,.5,0x1fa35a,0xffd92e));
 // ---------- set: snowy street, the tree, lights, signs, the court rocks in sweaters (town17)
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of[...street.items,...street.children[street.children.length-1].children])if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0));q.add(at(box(3.2,.6,3.2,SNOW,.25),q.children[3]?.position.x??0,5.7,7.9))}
 const tree=add(G(at(box(1.2,2.2,1.2,0x6b4423,.05),0,1.1,0)));[[7.6,3.0],[6.2,2.6],[4.8,2.4],[3.4,2.2],[2.0,2.0]].forEach(([w,h],i)=>{const y=2.2+[0,2.6,5.0,7.2,9.2][i];tree.add(at(studs(w,h,w,i%2?0x2f9a48:0x23803c),0,y+h/2,0));const R=rng(i+3);for(let k=0;k<7;k++){const a=R()*6.28;tree.add(at(ball(.32,[0xd8352a,0xffd92e,0x2f6fd0,0xf4f4f6][k%4],{roughness:.2,metalness:.2}),cos(a)*w/2,y+.4+R()*h*.6,sin(a)*w/2))}});
 tree.add(at(box(1.2,1.0,.4,0xd8352a,.1),-.62,12.2,0,0,0,.4),at(box(1.2,1.0,.4,0xd8352a,.1),.62,12.2,0,0,0,-.4),at(ball(.4,0xd8352a),0,12.2,0));tree.position.set(0,0,-15.5);
 for(let i=0;i<9;i++){const g=add(gift(1.2+(i%3)*.3,.9+(i%2)*.4,1.2,PAPER[i%8],RIB[i%4]));g.position.set(-3.6+i*.9,.5+(i%2)*.2,-12.0+(i%3)*.5);g.rotation.y=i*.7;DECO.push(g)}
 const lights=add(G());for(const z of[-6.5,-13])for(let i=0;i<=20;i++){const x=-8+i*.8,y=8.6-1.6*Math.sin(PI*i/20);lights.add(at(ball(.16,[0xff3b30,0xffd92e,0x2fe07a,0x3aa0ff][i%4],{emissive:[0xff3b30,0xffd92e,0x2fe07a,0x3aa0ff][i%4],emissiveIntensity:.9}),x,y,z))}
 for(const z of[-6.5,-13])for(const s of[-1,1])lights.add(at(cyl(.1,.12,9,0x2a2f3c,8),s*8.1,4.5,z));
 const banner=add(G(sign('TOWN PRESENT OPENING\n(EVERYBODY WATCHES)',9,2.0,{bg:'#ffffff',fg:'#c8202a',border:'#1fa35a',size:80})));banner.position.set(0,10.6,-9.5);
 const lockS=add(sign('FACE LOCKED\n= HUSS!',2.6,1.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90,post:true}));lockS.position.set(-2.4,3.6,-7.2);lockS.rotation.y=.25;
 const refS=add(sign('NO RECEIPTS\nNO REFUNDS\nNO NEW FACES',2.8,1.8,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70,post:true}));refS.position.set(2.3,3.7,-8.4);refS.rotation.y=-.25;
 const ROCKM=new T.MeshStandardMaterial({color:0x8d909a,roughness:.95,flatShading:true}),RG=new T.IcosahedronGeometry(1,1);
 for(const[x,z,r]of[[6.6,-4.0,1.3],[-6.8,-8.8,1.5],[6.9,-12.5,1.2]]){const g=add(G(at(new T.Mesh(RG,ROCKM),0,r*.9,0)));g.children[0].scale.setScalar(r);g.children[0].castShadow=true;g.add(at(cyl(r*1.02,r*1.0,r*.8,0x1fa35a,14),0,r*.75,0),at(cyl(r*1.03,r*1.03,.18,0xffffff,14),0,r*1.12,0));g.position.set(x,0,z);DECO.push(g)}
 const rockS=add(sign('ROCKS FROM COURT\n(GRANDMA KNITTED\nTHEM SWEATERS)',2.9,1.6,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:70,post:true}));rockS.position.set(6.6,3.5,-6.2);rockS.rotation.y=-.5;
 // falling snow
 const NS=420,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*24-12,SR()*16,SR()*30-22,.8+SR()*.8,SR()*6]);add(snow);DECO.push(snow);const SM=new T.Matrix4();
 const snowAt=t=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%16+16)%16,z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- physics A: the present bursts open
 const SA=new Sim(RAPIER,.7);SA.w.createCollider(RAPIER.ColliderDesc.cuboid(1.0,2.4,.55).setTranslation(KP[0],2.4,KP[1]));
 PAN.forEach(p=>{p.b=SA.add(['box',...p[2]],[PX+p[1][0],PY+p[1][1],PZ+p[1][2]],{dens:.3,fr:.7,re:.25});p.b.setGravityScale(0,true)});
 const tA0=L.a4.start;SA.run(L.a8.start-tA0,s=>{const t=tA0+s;if(!SA.go&&t>=tRip){SA.go=1;const R=rng(3);PAN.forEach(p=>{p.b.setGravityScale(1,true);p.b.wakeUp();p.b.setLinvel({x:p[3][0]+(R()-.5),y:p[3][1],z:p[3][2]},true);p.b.setAngvel({x:p[4][0],y:p[4][1],z:p[4][2]},true)})}});
 // ---------- physics B: the town dumps its unwanted gifts on Kevin; the tower topples
 const SB=new Sim(RAPIER,.8),RB=rng(41);
 const kB=SB.add(['box',2.0,4.8,1.2],[KP[0],2.4,KP[1]],{kin:true});
 for(const[x,z]of[GP,DP])SB.w.createCollider(RAPIER.ColliderDesc.cuboid(1.0,2.5,.55).setTranslation(x,2.5,z));
 SB.w.createCollider(RAPIER.ColliderDesc.cuboid(1.2,1.15,1.2).setTranslation(BINP[0],1.15,BINP[1]));
 TB.forEach(q=>{q.b=SB.add(['box',TS-.04,TS-.04,TS-.04],q.p,{dens:.35,fr:.6,re:.1});q.b.setGravityScale(0,true)});
 const HITS=L.h3.hits;const TH=[];
 const thrower=(x,z,k,o={})=>{const tr=HITS[k%3]+(o.dt??0)+RB()*.08,tf=o.tf??(.55+RB()*.25);const p0=o.p0??[x+(x<0?.9:-.9),4.9,z+.3],tg=[KP[0]+(RB()-.5)*1.8,2.0+RB()*2.2,KP[1]+(RB()-.4)*1.6];
  const v=[(tg[0]-p0[0])/tf,(tg[1]-p0[1]+14*tf*tf)/tf,(tg[2]-p0[2])/tf];const s=o.s??[.8+RB()*.6,.6+RB()*.6,.8+RB()*.5];
  const b=SB.add(o.shape??['box',...s],[p0[0],-60-TH.length*4,p0[2]],{dens:.4,fr:.6,re:.2});b.setGravityScale(0,true);const n=TH.length;
  const m=o.m??add(gift(s[0],s[1],s[2],PAPER[n%8],RIB[n%4]));TH.push({b,m,tr,p0,v,x,z});return TH[TH.length-1]};
 CROWD.forEach(r=>{for(let k=0;k<3;k++)thrower(r.x,r.z,k+r.i)});for(let k=0;k<2;k++)thrower(GRP2[0],GRP2[1],k,{dt:.05});
 const thCake=thrower(BINP[0],BINP[1],0,{dt:-.05,m:cake,s:[1.3,.86,.8],tf:.6,p0:[BINP[0]-.3,6.1,BINP[1]+.4]}),thDrum=thrower(FP[0]+.8,FP[1],1,{dt:.0,m:drum,shape:['cyl',.75,.8],tf:.7,p0:[FP[0]+1.3,3.4,FP[1]+.9]});
 // the rest of the town (2,417 people) from off-screen
 for(let k=0;k<26;k++){const a=RB()*PI*2;thrower(KP[0]+cos(a)*14,KP[1]-6+sin(a)*10,k,{dt:.25+RB()*.8,tf:.8+RB()*.3})}
 const sinkY=t=>-2.75*ss(cl((t-tSink)/1.1));
 SB.run(TM.dur-tB0+.3,s=>{const t=tB0+s;kB.setNextKinematicTranslation({x:KP[0],y:2.4+sinkY(t),z:KP[1]});
  for(const q of TH)if(!q.go&&t>=q.tr){q.go=1;q.b.setTranslation({x:q.p0[0],y:q.p0[1],z:q.p0[2]},true);q.b.setGravityScale(1,true);q.b.wakeUp();q.b.setLinvel({x:q.v[0],y:q.v[1],z:q.v[2]},true);q.b.setAngvel({x:RB()*6-3,y:RB()*4-2,z:RB()*6-3},true)}
  if(!SB.top&&t>=tTop){SB.top=1;TB.forEach(q=>{q.b.setGravityScale(1,true);q.b.wakeUp();const h=.3+q.k*.32;q.b.setLinvel({x:3.0*h+(RB()-.5)*.4,y:.5,z:3.8*h+(RB()-.5)*.4},true);q.b.setAngvel({x:2*h,y:0,z:-1.6*h},true)})}});
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0)}for(const p of LOCK.values())p.visible=false;
  BF.g.visible=false;SW.visible=false;for(const s of SL)s.rotation.set(0,0,0);for(const x of[kMark,badge])x.visible=false;street.visible=true;st.light('day');st.s.fog=new T.Fog(0xe4f2ff,120,300)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const down=c=>{aim(c.aL,-.05,-1,0);aim(c.aR,.05,-1,0)};const shake=(c,t,k=1)=>{c.body.position.x=.05*k*sin(t*80);c.body.rotation.z=.02*k*sin(t*67)};
 const ids=TM.lines.map(l=>l.id);
 const pop=(p,t,t0,s=1)=>{p.visible=t>=t0;p.scale.setScalar(s*back(cl((t-t0)/.12)))};
 const lockAt=(c,t,t0,s)=>{if(t>=t0)pop(LOCK.get(c),t,t0,s)};
 // camera occlusion: hide gift meshes between the camera and a point
 const occl=(cp,tp,r=1.4)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();for(const q of[...TH,...TB]){if(!q.m.visible)continue;const p=q.m.position,u=cl(p.clone().sub(A).dot(AB)/l2,0,.97),d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<r&&u>.05)q.m.visible=false}};
 const headClear=()=>{const H=V(KP[0],1.85,KP[1]);for(const q of[...TH,...TB])if(q.m.visible&&q.m.position.distanceTo(H)<1.25&&q.m.position.y>1.2)q.m.visible=false};
 // ---------- the world in every shot
 const world=(t)=>{street.visible=true;snowAt(t);tree.visible=lights.visible=banner.visible=lockS.visible=refS.visible=rockS.visible=true;for(const o of DECO)o.visible=true;
  // the crowd (locked faces) + throwing on the HUSS
  CROWD.forEach(r=>{const c=r.c;c.place(r.x,0,r.z,r.ry);c.idle(t+r.i*.7,.6);down(c);c.f(r.f);LOCK.get(c).visible=true;LOCK.get(c).scale.setScalar(1.05);
   for(const q of TH)if(q.x===r.x&&q.z===r.z){const a=t-q.tr;if(a>-.35&&a<.3){const u=a<0?ss((a+.35)/.35):1-ss(a/.3);aim(c.aR,0,lerp(-1,1,u),lerp(0,-.4,u)+(a>0?.9:0))}}});
  // Greg2 (frame 1), then sad for a year
  {const lift=ss(cl((t-tLid)/.15));const gone=t>=L.a2.start;GR.place(gone?GRP2[0]:GRP[0],0,gone?GRP2[1]:GRP[1],gone?-PI/2+.6:.2);GR.idle(t);aim(GR.aL,-.25,-.25,1);aim(GR.aR,.25,-.25,1);
   const disg=t>=tDis;GR.f(t<tLid?{mood:'smile',brow:.6,wide:.5,look:[-.3,-.5]}:t<tDis?{open:.3,wide:.8,brow:.3,look:[-.3,-.8]}:{mood:'grit',brow:-1,wide:.2,look:[-.2,-.8]});
   if(t>tLockG&&t<L.a2.start+.3){const k=ss(cl((t-tLockG-.3)/.2));aim(GR.aL,lerp(-.25,.5,k),lerp(-.25,.9,k),lerp(1,.6,k));aim(GR.aR,lerp(.25,-.5,k),lerp(-.25,.9,k),lerp(1,.6,k));shake(GR,t,k*.6)}
   lockAt(GR,t,tLockG,1.1);
   const hx=GRP[0]+sin(.2)*1.5,hz=GRP[1]+cos(.2)*1.5;const held=t<tLockG+.3;if(gone){aim(GR.aL,-.05,-1,0);aim(GR.aR,.05,-1,0);for(const q of TH)if(q.x===GRP2[0]){const a=t-q.tr;if(a>-.35&&a<.3){const u=a<0?ss((a+.35)/.35):1-ss(a/.3);aim(GR.aR,0,lerp(-1,1,u),lerp(0,-.4,u)+(a>0?.9:0))}}}if(held){gBox.visible=true;gBox.position.set(hx,3.0+(t<tLid?.06*sin(t*30)*cl(1.2-t):0),hz);gBox.rotation.set(0,.2,0)}else{const a=t-tLockG-.3;gBox.visible=a<3;const u=cl(a/.5);gBox.position.set(hx+2.4*u,lerp(3.0,.55,u)+1.2*sin(PI*u),hz+1.0*u);gBox.rotation.set(u*2,.2+u,u*1.5)}
   gLid.visible=true;if(t<tLid){gLid.position.set(hx,3.0+.68,hz);gLid.rotation.set(0,.2,0)}else{const a=t-tLid;gLid.position.set(hx+.8*a,Math.max(.15,3.68+7*a-14*a*a),hz+1.6*a);gLid.rotation.set(a*6,.2,a*3)}
   sock.visible=t>=tLid&&t<tLockG+3.3;const su=back(cl((t-tLid)/.2));if(held){sock.position.set(hx,3.2+.5*su,hz);sock.rotation.set(0,.2,0)}else{sock.position.set(gBox.position.x,gBox.position.y+.3,gBox.position.z);sock.rotation.copy(gBox.rotation)}}
  // the Fridge in his hole
  F.place(FP[0],-2.7,FP[1],.6);F.f({mood:'flat',wide:.3,brow:.8});LOCK.get(F).visible=true;LOCK.get(F).scale.setScalar(1.6);fHole.visible=true;
  // Linda in her bin
  bin.visible=true;bin.position.set(BINP[0],0,BINP[1]);LI.place(BINP[0],-.95,BINP[1],-.5);LI.idle(t);down(LI);LI.f({mood:'flat',wide:.4,brow:-.3});
  // the duck, inspector
  D.place(DP[0],0,DP[1],-.75);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.15,-.2,1);aim(D.aR,.1,-1,.1);
  // Grandma
  GM.place(GP[0],0,GP[1],.45);GM.idle(t);GM.f({mood:'smile',brow:.6,look:[.4,0]});down(GM);
  // Kevin
  K.place(KP[0],t>=tB0?sinkY(t):0,KP[1],0);K.idle(t);kMark.visible=badge.visible=true;
  if(t<tRip){aim(K.aL,-.15,-.6,1);aim(K.aR,.15,-.6,1)}else{aim(K.aL,-.35,-.75,.6);aim(K.aR,.35,-.75,.6)}
  SW.visible=t>=tRip;lockAt(K,t,tLockK,1.15);
  // Kevin's present
  for(const p of PAN){p[0].visible=t<L.a8.start;if(t<tRip){p[0].position.set(PX+p[1][0],PY+p[1][1],PZ+p[1][2]);p[0].quaternion.identity()}else{const r=play(p.b,t-tA0);p[0].position.set(r[0],r[1],r[2]);p[0].quaternion.set(r[3],r[4],r[5],r[6])}}
  // tower + sheet
  for(const q of TB){q.m.visible=true;if(t<tB0){q.m.position.set(...q.p);q.m.rotation.set(0,0,0)}else{const r=play(q.b,t-tB0);q.m.position.set(r[0],r[1],r[2]);q.m.quaternion.set(r[3],r[4],r[5],r[6])}}
  {const a=t-tSheet;sheet.visible=a<1.2;const u=ss(cl(a/.6));sheet.position.set(TWP[0]-3*u,TL*TS/2+.06+u*9,TWP[1]-2*u);sheet.rotation.set(-u*.8,0,u*.6);sheet.scale.set(1+u*.3,1-u*.6,1)}
  towS.visible=t>=tSheet+.2&&t<tTop;towS.position.set(TWP[0],6.4,TWP[1]+1.78);towS.rotation.y=0;
  // thrown gifts
  for(const q of TH){if(q.m===cake||q.m===drum)continue;q.m.visible=t>=q.tr;if(q.m.visible){const r=play(q.b,t-tB0);q.m.position.set(r[0],r[1],r[2]);q.m.quaternion.set(r[3],r[4],r[5],r[6])}}
  // the fruitcake (Linda holds it up, then throws) and the drum kit (the Fridge)
  cake.visible=true;if(t<thCake.tr){cake.position.set(thCake.p0[0],t>=L.b2.start?thCake.p0[1]:-50,thCake.p0[2]);cake.rotation.set(0,0,0)}else{const r=play(thCake.b,t-tB0);cake.position.set(r[0],r[1],r[2]);cake.quaternion.set(r[3],r[4],r[5],r[6])}
  drum.visible=true;if(t<thDrum.tr){drum.position.set(thDrum.p0[0],t>=L.b3.start?thDrum.p0[1]:-50,thDrum.p0[2]);drum.rotation.set(0,0,0)}else{const r=play(thDrum.b,t-tB0);drum.position.set(r[0],r[1],r[2]);drum.quaternion.set(r[3],r[4],r[5],r[6])}
  if(t>=L.b2.start&&t<thCake.tr){aim(LI.aL,-.15,1,.1);aim(LI.aR,.15,1,.1)}
  if(t>=L.b3.start&&t<thDrum.tr){aim(F.aL,.2,1,.25);aim(F.aR,.4,1,.25)}};
 // Kevin's locked grin (the mouth never moves after the lock)
 const GRIN={mood:'grit',wide:1,brow:1,look:[0,0]};
 const kFace=(t,f)=>t>=tLockK?{...GRIN,look:f.look??[0,0],wide:f.wide??1}:f;
 const OCC=()=>[...CROWD.map(r=>[r.c]),[GR],[D],[GM],[LI,bin],[F,fHole],[K]];
 const look=(cp,tp,fov=38,sh=0,t=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const [c,...x] of OCC()){if(!c.g.visible)continue;const p=c.g.position.clone();p.y+=c===F?1.5:c===D?3.4:2.8;if(p.distanceTo(B)<2.6)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.98)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.3){c.g.visible=false;for(const o of x)o.visible=false}}
  st.look(cp,tp,fov,0,sh,t)};
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 const KH=y=>[KP[0],y,KP[1]];
 // ---------- shots
 const shot={
 a1(t){world(t);K.f({mood:'smile',brow:.3});GM.f({mood:'smile',brow:.6,look:[.5,0]});const k=ss(cl((t-.2)/3.2));
  look([lerp(5.6,6.4,k),lerp(5.4,6.6,k),lerp(10.8,13.4,k)],[lerp(2.6,1.6,k),lerp(3.9,3.6,k),lerp(1.6,-2.5,k)],40,0,t);
  ov.push(()=>{if(t>=tLid)lab('A SOCK',[GRP[0]+.3,5.4,GRP[1]+1.5],46,'#ffffff');if(t>.4)st.text('(THE WHOLE TOWN IS LOCKED)',340,46,'#ffd92e')})},
 h1(t){world(t);K.f({mood:'flat',wide:.6,brow:-.2});const a=t-tLockG;look([5.6,5.2,9.4],[GRP[0]-.2,4.4,GRP[1]],38,a>0&&a<.3?.08*(1-a/.3):0,t);
  ov.push(()=>{big('FACE LOCKED','#ff5a4d',back(a/.12),600,-.08,130);if(a>.35)st.text('(TILL NEXT CHRISTMAS)',730,54,'#ffffff',{rot:-.08})})},
 a2(t){world(t);K.f({open:m('a2',t),mood:'smile',brow:.2,wide:.5,look:[-.3,0]});K.talk(t,m('a2',t)*.3);aim(K.aL,-.15,-.6,1);aim(K.aR,.15,-.6,1);
  GM.f({mood:'smile',brow:.9,look:[.6,.1]});aim(GM.aR,.7,.25,.4);
  look([1.6,5.1,10.8],[-.2,3.9,.3],38,0,t);ov.push(()=>{lab("(IT'S LUMPY)",[PX,PY+1.7,PZ],40,'#ffffff')})},
 a3(t){world(t);GM.f({open:m('a3',t),mood:'smile',brow:.9,look:[.3,.1]});GM.talk(t,m('a3',t)*.25);aim(GM.aR,.5,.7,.6);K.f({mood:'flat',wide:.7,brow:-.4,look:[-.4,0]});
  const k=ss(cl((t-word('a3',3)+.1)/.9));look([lerp(-.6,1.0,k),lerp(4.8,9.6,k),lerp(5.6,13.8,k)],[lerp(-1.4,.4,k),lerp(4.4,3.4,k),lerp(.5,-3.5,k)],lerp(38,48,k),0,t);
  ov.push(()=>{if(k>.6){lab('EVERYBODY',[0,8.6,-4.5],50,'#ff5a4d');lab('(LOCKED)',[-4.4,7.0,-1.5],34,'#ffffff')}})},
 a4(t){world(t);const ph=Math.floor((t-L.a4.start)*3.2)%2;const f=ph?{mood:'grit',wide:1,brow:1}:{mood:'smile',wide:.3,brow:.4};K.f(m('a4',t)>.15?{...f,open:m('a4',t)*.8}:f);K.talk(t,m('a4',t)*.25);
  const tw=word('a4',6);if(t>tw-.1){shake(K,t,.5)}if(t>=tRip-.12){aim(K.aL,-.8,.3,.6);aim(K.aR,.8,.3,.6)}else{aim(K.aL,-.15,-.6,1);aim(K.aR,.15,-.6,1)}
  look([1.3,5.0,7.6],[KP[0],4.1,KP[1]],38,t>tRip&&t<tRip+.3?.1:0,t);ov.push(()=>{if(t>=tRip)big('RIP!','#ffd92e',back((t-tRip)/.1),760,-.1,150)})},
 a5(t){world(t);const tw=word('a5',4);K.f(t<tw-.1?{open:m('a5',t),wide:1,brow:-1,look:[0,-.6]}:{open:m('a5',t)*.8+.2,wide:1,brow:-1,look:[0,0]});K.talk(t,m('a5',t)*.3);shake(K,t,.3);
  look([KP[0]+.3,4.6,8.6],[KP[0],3.7,KP[1]],38,0,t);ov.push(()=>{lab('(HAND KNITTED)',[KP[0]-1.3,1.5,KP[1]+1],36,'#ffffff')})},
 a6(t){world(t);GM.f({open:m('a6',t),mood:'smile',brow:1,look:[.6,0]});GM.talk(t,m('a6',t)*.25);aim(GM.aL,-.8,.05,.5);aim(GM.aR,.8,.05,.5);
  const hu=ss(cl((t-word('a6',2))/.4));for(const[i,s]of[[0,-1],[1,1]].map(([i,s])=>[SL[i],s]))i.rotation.set(-.4*hu,0,-s*1.45*hu);K.f({mood:'flat',wide:1,brow:-.8,look:[0,-.4]});K.body.position.y=.1*hu*sin(t*20);
  look([-.3,5.2,11.4],[-.35,3.9,.3],38,0,t);ov.push(()=>{if(hu>.5)lab('*HUG*',[KP[0],2.0,KP[1]+1.2],44,'#ff8fb3')})},
 a7(t){world(t);for(const[i,s]of[[0,-1],[1,1]])SL[i].rotation.set(-.4,0,-s*1.45);const k=ss(cl((t-L.a7.start)/.5));K.f({mood:'grit',wide:1,brow:1,look:[0,0]});shake(K,t,.25);aim(K.aL,-.9,.6,.4);aim(K.aR,.9,.6,.4);
  look([KP[0],lerp(4.9,4.8,k),lerp(7.0,5.6,k)],[KP[0],4.6,KP[1]],38,0,t)},
 h2(t){world(t);for(const[i,s]of[[0,-1],[1,1]])SL[i].rotation.set(-.4,0,-s*1.45);K.f(GRIN);aim(K.aL,-.9,.6,.4);aim(K.aR,.9,.6,.4);const a=t-tLockK;
  look([KP[0]+.2,4.75,5.2],[KP[0]+.2,4.6,KP[1]],38,a>0&&a<.3?.08*(1-a/.3):0,t);
  ov.push(()=>{big('FACE LOCKED','#ff5a4d',back(a/.12),620,-.08,130);if(a>.25)st.text('(HAPPY. FAKE.)',750,60,'#ffffff',{rot:-.08})})},
 a8(t){world(t);for(const[i,s]of[[0,-1],[1,1]])SL[i].rotation.set(-.4,0,-s*1.45);K.f(GRIN);GM.f({open:m('a8',t),mood:'smile',brow:1,look:[0,0]});GM.talk(t,m('a8',t)*.25);
  const u=ss(cl((t-tSheet+.25)/.25));aim(GM.aR,lerp(.3,-.5,u),lerp(.9,.6,u),lerp(.2,-.6,u));
  const k=ss(cl((t-tSheet)/.8));look([lerp(-2.2,2.6,k),lerp(4.8,7.0,k),lerp(6.8,14.0,k)],[lerp(-1.3,-.6,k),lerp(4.2,4.5,k),lerp(.5,-2.4,k)],lerp(38,46,k),0,t)},
 a9(t){world(t);for(const[i,s]of[[0,-1],[1,1]])SL[i].rotation.set(-.4,0,-s*1.45);K.f({...GRIN,look:[.35*sin(t*9),.1]});shake(K,t,.9);K.talk(t,m('a9',t)*.4);
  look([KP[0]+.1,4.75,5.6],[KP[0],4.55,KP[1]],38,0,t);ov.push(()=>{if(t>word('a9',4))lab('(THIS IS HIS SCARED FACE)',[KP[0],2.4,KP[1]+.8],40,'#ffffff')})},
 b1(t){world(t);for(const[i,s]of[[0,-1],[1,1]])SL[i].rotation.set(-.4,0,-s*1.45);K.f(GRIN);D.place(DP[0],0,DP[1],.05);D.f({open:m('b1',t),mood:'flat',brow:.8,wide:.2,look:[-.6,0]});D.talk(t,m('b1',t)*.15);D.head.rotation.y=-.4;
  aim(K.aL,-.1,-1,.1);aim(K.aR,.1,-1,.1);look([1.6,5.2,8.2],[2.4,4.5,-.8],38,0,t);ov.push(()=>{if(t>word('b1',1))lab('HAPPY: YES',[DP[0]+.5,2.4,DP[1]+1.3],40,'#7ef0b0')})},
 b2(t){world(t);for(const[i,s]of[[0,-1],[1,1]])SL[i].rotation.set(-.4,0,-s*1.45);K.f(GRIN);LI.f({open:m('b2',t),mood:'grit',brow:-1,wide:.7,look:[-.4,0]});LI.talk(t,m('b2',t)*.1);
  K.g.visible=false;D.g.visible=false;look([1.6,5.6,3.4],[BINP[0],4.0,BINP[1]],40,0,t);ov.push(()=>{if(t>L.b2.start+.3)lab('FRUITCAKE (2009)',[BINP[0]-.3,7.3,BINP[1]+.4],40,'#ffd92e')})},
 b3(t){world(t);F.f({open:m('b3',t),mood:'flat',brow:.6,wide:.3,look:[.5,0]});look([-3.4,5.0,4.2],[FP[0]+.6,3.0,FP[1]+.4],40,0,t);
  ov.push(()=>{lab('DRUM KIT',[FP[0]+1.3,4.6,FP[1]+.9],42,'#ffd92e');lab('(STILL IN A HOLE)',[FP[0],.9,FP[1]+1.4],32,'#ffffff')})},
 h3(t){world(t);K.f(GRIN);armsUp(K,.5+.3*sin(t*18));const a=t-L.h3.start;const k=ss(cl(a/1.4));
  look([lerp(2.4,3.6,k),lerp(9.5,12.5,k),lerp(10.5,13.5,k)],[KP[0],lerp(3,2,k),-.8],48,a>.4&&a<1.6?.14:0,t);
  ov.push(()=>{if(a>.15&&a<1.5)lab('UNWANTED GIFTS x 2,417',[0,10.2,-2],46,'#ffd92e')})},
 c1(t){world(t);headClear();K.f({...GRIN,look:[.25*sin(t*7),-.1]});const cp=[KP[0]+.35,2.35,5.4],tp=[KP[0],1.95,KP[1]];occl(cp,[KP[0],1.9,KP[1]+.3],1.5);look(cp,tp,38,0,t);
  ov.push(()=>{if(t>word('c1',9)-.05)big('THRILLED','#7ef0b0',back((t-word('c1',9)+.05)/.12),620,-.1,150)})},
 c2(t){world(t);headClear();K.f({...GRIN,look:[.6,.2]});D.place(2.6,0,-1.2,-.5);D.f({open:m('c2',t),mood:'flat',brow:.8,wide:.2,look:[-.5,-.4]});D.talk(t,m('c2',t)*.15);aim(D.aL,-.1,.1,1);D.body.rotation.x=.3;
  const cp=[1.6,4.2,9.4],tp=[1.7,3.0,-.5];occl(cp,[KP[0],1.9,KP[1]],1.5);occl(cp,[2.6,4.2,-1.2],1.6);look(cp,tp,38,0,t);
  ov.push(()=>{if(t>word('c2',2))lab('STILL HAPPY: YES',[2.6,6.0,-1.2],40,'#7ef0b0')})},
 c3(t){world(t);K.f({...GRIN,look:[-.5,.2]});GM.place(-.6,0,-1.6,.2);aim(GM.aR,-.2,-.5,1);GM.f({open:m('c3',t),mood:'smile',brow:1,look:[.6,-.3]});GM.talk(t,m('c3',t)*.2);GM.body.rotation.x=.2;
  tiny.visible=true;tiny.position.set(-.35,2.1,1.0);tiny.rotation.set(0,.3,0);const cp=[.7,3.4,8.6],tp=[.4,2.9,-.3];headClear();occl(cp,[KP[0],1.9,KP[1]],1.4);occl(cp,[-.6,4.3,-1.2],1.6);occl(cp,[-.35,2.1,1.0],1.0);look(cp,tp,38,0,t);
  ov.push(()=>{lab('ONE MORE',[-.35,2.9,1.0],40,'#ffd92e')})},
 c4(t){world(t);headClear();const e=TM.dur-.25;K.f({...GRIN,look:[0,-.6]});tiny.visible=true;tiny.position.set(KP[0]+.6,1.0,1.4);tiny.rotation.set(0,0,0);
  if(t>e-.15){tiny.children[1].position.y=(t-e+.15)*3}const cp=[KP[0]+.2,2.25,5.0],tp=[KP[0],1.85,KP[1]];occl(cp,[KP[0],1.9,KP[1]+.3],1.5);occl(cp,[KP[0],1.7,1.5],.8);look(cp,tp,38,0,t);
  ov.push(()=>{if(t>e)st.flash(cl((t-e)/.2))})}};
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const nGifts=t=>Math.round(9999*ss(cl((t-L.h3.start-.2)/1.4)));
 const left=t=>{if(t<tLockG)return['FACES LOCKED','2,416',Y];if(t<L.a2.start)return['FACES LOCKED','2,417',R_];if(t<L.a5.start)return["GRANDMA'S GIFT",'LUMPY',Y];if(t<tLockK)return["GRANDMA'S GIFT",'HER FACE',R_];
  if(t<tSheet+.2)return['FACES LOCKED','2,418',R_];if(t<L.h3.start)return['SWEATERS LEFT','364',R_];if(t<L.c3.start){const n=nGifts(t);return['GIFTS ON KEVIN',n>=9999?'9,999+':n.toLocaleString('en-US'),R_]}return['GIFTS LEFT','1',Y]};
 const right=t=>{if(t<tLid)return['GREG2','OPENING',Y];if(t<tLockG)return['GREG2','A SOCK',R_];if(t<L.a2.start)return['GREG2','SAD (1 YR)',R_];if(t<L.a4.start)return["KEVIN'S FACE",'FREE',G_];if(t<L.a5.start)return["KEVIN'S FACE",'FAKING',Y];
  if(t<L.a7.start)return["KEVIN'S FACE",'HORROR',R_];if(t<tLockK)return["KEVIN'S FACE",'FAKING',Y];if(t<L.a9.start)return["KEVIN'S FACE",'LOCKED',R_];if(t<L.b1.start)return['KEVIN FEELS','SCARED',R_];if(t<L.c1.start)return['KEVIN LOOKS','HAPPY',G_];
  if(t<L.c2.start)return["KEVIN'S LEGS",'???',R_];if(t<L.c3.start)return['KEVIN LOOKS','THRILLED',G_];return["KEVIN'S FACE",'LOCKED',R_]};
 const chg=[tLid,tLockG,L.a2.start,L.a4.start,L.a5.start,L.a7.start,tLockK,tSheet+.2,L.a9.start,L.b1.start,L.h3.start,L.c1.start,L.c2.start,L.c3.start];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500,c1:1480,c4:1480}[id]||1420;st.captions(TM,t)}}
