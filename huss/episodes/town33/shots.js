import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town33: In this town, your New Year's resolution follows you around and MAKES you keep it (resolutions are little people in sashes).
// Greg2 is on his couch; his resolution (GYM EVERY DAY) throws the couch and him into the gym wall (physics A). HUSS (the resolutions'
// "keep it!" chant). Kevin's resolution: no more swearing. His resolution (a tiny stickler in glasses) carries a giant bar of SOAP: "One
// swear, and you get the soap." "Easy. I'm a gentleman now." (tea, pinky up) He burns his mouth: "SHH... SUGAR! That's HOT!" "Close one."
// Linda in her bin (town16): "Nobody keeps them. Mine lasted four minutes." (her BE NICE resolution sits beside the bin: WILL ENFORCE FOR
// FOOD). "Ha! Because I'm BETTER than you people." Duck: "Congratulations. You're the LAST one still keeping his." Linda: "Uh-oh. So the
// rest are out of WORK." (twelve unemployed resolutions turn their heads) "...Oh. Mother of PEARL." HUSS x4: they all charge and dogpile
// him, he's launched into a snowbank with dumbbells, books, a guitar, a bucket, an alarm clock raining down (physics B). In the snowbank
// every resolution enforces at once: water hose, alarm bell, books on his head, dumbbell reps, guitar. "I only made ONE!" Grandma: "Sweetie!
// You're keeping ALL of them! I'm so PROUD!" "Oh, FUCK this." "Open WIDE." HUSS: the soap goes in, bubbles, and every resolution walks
// off (he broke it). "Totally... worth it." (bubbles) Grandma: "Language, sweetie! Make a resolution: no more swearing!" *ding* his
// resolution pops back up with a new soap: "One swear, and you get the SOAP." (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- layout
 const KP=[2.4,0,2.6],KR=-.35;// Kevin
 const RZ=[4.1,0,3.35],RZr=-.75;// his resolution
 const CP=[-4.2,0,1.0];// Greg2's couch
 const GY=[-2.1,0,1.7],GYr=-1.75;// Greg2's resolution (GYM EVERY DAY)
 const GRL=[-10.2,0,-.6];// Greg2 lands by the gym wall
 const DP=[6.0,0,-.6],DPr=-1.0;// the duck
 const LB=[8.8,0,-4.8];// Linda's bin
 const LRZ=[8.2,0,-2.2];// Linda's resolution, sitting by the bin
 const KL=[-.6,0,8.6];// the snowbank Kevin lands in
 const MR=2.6,MY=-1.0;// snowbank radius and centre height
 const GP=[2.9,0,11.6],GPr=Math.atan2(KL[0]-2.9,KL[2]-11.6);// Grandma
 const mY=(x,z)=>{const r=Math.hypot(x-KL[0],z-KL[2]);return Math.max(0,Math.sqrt(Math.max(0,MR*MR-r*r))+MY)};
 // ---------- timeline
 const tA=L.a1.start+1.62,tAI=tA+.5;// Greg2 thrown, hits the wall
 const tSip=word('a4',4)+.08,tSpit=L.b1.start+.04;
 const tTurn=L.c1.end-.05;// the unemployed turn their heads
 const tC0=L.h2.start-.05,tB=L.h2.hits[3]+.07,tKL=tB+1.0;// charge, dogpile + launch, Kevin lands
 const tF=word('c5',1);// the swear
 const tS=L.h3.start+.02,tGo=L.h3.start+.45;// soap in, everybody leaves
 const tNew=L.c9.start-.18;// new resolution pops up
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),LI=mk(2);
 // resolutions: little people in sashes
 const sashTex=(s,bg,fg)=>canvasTex(640,110,x=>{x.fillStyle=bg;x.fillRect(0,0,640,110);x.fillStyle=fg;let k=74;x.font=`900 ${k}px Inter`;while(x.measureText(s).width>600){k-=4;x.font=`900 ${k}px Inter`}x.textAlign='center';x.textBaseline='middle';x.fillText(s,320,60)});
 const sash=(c,s,bg='#ffffff',fg='#d11f33')=>{const q=new T.Mesh(new T.PlaneGeometry(2.3,.52),new T.MeshStandardMaterial({map:sashTex(s,bg,fg),roughness:.7}));q.position.set(0,.05,.52);q.rotation.z=.55;c.tor.add(q);return q};
 const mkR=(label,top,hair='flat',pants=0x24262e,skin=0xf5c94c,hairC=0x2a1712)=>{const c=new W.Blocky({top,pants,skin,hair,hairC});c.label=label;sash(c,label);return c};
 const REZ=mkR('NO SWEARING',0x3a7bd5,'flat',0x1c2440,0xf5c94c,0x15151c);
 for(const sd of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.27,.045,8,24),W.mat(0x15151c));r.position.set(sd*.3,0,.14);REZ.face.add(r)}REZ.face.add(at(box(.2,.05,.05,0x15151c,.02),0,0,.14));
 const GYR=mkR('GYM EVERY DAY',0xe23a4e,'spike',0x24262e,0xc98a5c,0x14100e);
 const LIR=mkR('BE NICE (LINDA\'S)',0xff6fa8,'long',0x3a7bd5,0xf3c6a0,0xffd92e);
 const UN=[['DRY JANUARY',0x27b3c4,'flat'],['LEARN GUITAR',0xf2842b,'spike'],['WAKE UP AT 5',0x8e44ad,'cone'],['READ 50 BOOKS',0x1fb36b,'bucket'],['NO PHONE',0x44485a,'afro'],['SAVE MONEY',0x2c7a3f,'flat'],
  ['NO CHILI (GRANDMA\'S)',0xd8352a,'long'],['LEARN FRENCH',0x2f6fd0,'spike'],['RUN A MARATHON',0xff8fb3,'afro'],['DRINK MORE WATER',0x5ad0f0,'flat'],['GET FIT',0xf2b92c,'spike'],['CALL MUM MORE',0xb07ad8,'long']];
 const UR=UN.map(([s,c,h],i)=>mkR(s,c,h,[0x24262e,0x2c3550,0x6b4423][i%3],[0xf5c94c,0xe9b48a,0xc98a5c,0x8a5636,0xf3c6a0][i%5],[0x2a1712,0x4a2c18,0xc7452b,0x14100e][i%4]));
 const UQ=[[-7.6,-7.5],[-5.6,-9.5],[-3.2,-8.2],[-1.0,-10.6],[1.4,-8.6],[3.6,-10.2],[5.8,-8.0],[7.8,-9.8],[-6.6,-13.0],[-2.2,-13.4],[2.6,-13.0],[6.8,-13.4]];
 const RS=.56;// resolution size
 // enforcers at the snowbank: [index, dx, dz, face toward Kevin]
 const EN={9:[-2.5,1.5],2:[2.55,.9],3:[-.9,-1.9],10:[-2.2,-.2],1:[2.7,-.9]};
 const RM=[KL[0]+1.35,0,KL[2]+2.05];// Kevin's resolution at the snowbank
 // props held
 const soapTex=canvasTex(400,160,x=>{x.fillStyle='#ffb3d6';x.fillRect(0,0,400,160);x.fillStyle='#d1457f';x.font='900 110px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('SOAP',200,88)});
 const mkSoap=()=>{const g=G(box(1.5,.62,.9,0xffb3d6,.26,{roughness:.35}));const f=new T.Mesh(new T.PlaneGeometry(1.2,.48),new T.MeshStandardMaterial({map:soapTex,roughness:.4}));f.position.z=.46;g.add(f);const b=new T.Mesh(new T.PlaneGeometry(1.2,.48),f.material);b.position.z=-.46;b.rotation.y=PI;g.add(b);return add(g)};
 const soap=mkSoap(),soap2=mkSoap();
 const cup=add(G(at(cyl(.32,.26,.55,0xffffff,16),0,0,0),at(cyl(.27,.27,.02,0x8a5a2e,16),0,.24,0)));{const h=new T.Mesh(new T.TorusGeometry(.16,.05,8,16),W.mat(0xffffff));h.position.set(.36,0,0);cup.add(h)}
 const couch=add(G(at(box(3.3,.8,1.5,0xb5453c,.2),0,.75,0),at(box(3.3,1.3,.45,0xa13a32,.2),0,1.45,-.55),at(box(.45,1.0,1.5,0xa13a32,.2),-1.5,1.1,0),at(box(.45,1.0,1.5,0xa13a32,.2),1.5,1.1,0),at(box(1.5,.25,1.2,0xc9524a,.1),-.75,1.2,.1),at(box(1.5,.25,1.2,0xc9524a,.1),.75,1.2,.1)));
 const remote=add(at(box(.18,.08,.5,0x15151c,.03),0,0,0));
 // things that fly in the dogpile (physics B) and the held copies
 const dumb=(s=1)=>{const g=G(at(cyl(.09,.09,1.5,0x3b4252,8),0,0,0,0,0,PI/2));for(const x of[-.62,.62])g.add(at(cyl(.36,.36,.24,0x15151c,16),x,0,0,0,0,PI/2));g.scale.setScalar(s);return g};
 const BOOKC=[0x2f6fd0,0xd8352a,0x1fb36b,0xf2b92c,0x8e44ad];
 const book=i=>G(box(1.0,.26,.76,BOOKC[i%5],.04),at(box(.96,.2,.05,0xfffdf4,.01),0,0,.37));
 const guitar=()=>{const g=G(at(box(1.15,1.35,.32,0xf2842b,.3),0,-.35,0),at(box(.9,.9,.3,0xf2842b,.28),0,.55,0),at(cyl(.2,.2,.04,0x15151c,16),0,.15,.17,PI/2,0,0),at(box(.2,1.7,.16,0x6b4423,.04),0,1.75,0),at(box(.3,.34,.18,0x3b2414,.04),0,2.7,0));return g};
 const bucket=()=>G(at(cyl(.5,.38,.8,0x3a7bd5,16),0,0,0),at(cyl(.44,.44,.04,0x86d9f7,16),0,.36,0));
 const clock=()=>{const g=G(at(cyl(.45,.45,.28,0xd8352a,20),0,0,0,PI/2,0,0),at(cyl(.38,.38,.02,0xffffff,20),0,0,.15,PI/2,0,0));for(const s of[-1,1])g.add(at(ball(.18,0xf2c84a),s*.3,.45,0));return g};
 const cone=()=>G(at(cyl(.05,.42,1.0,0xff7a1a,16),0,0,0),at(cyl(.3,.34,.14,0xffffff,16),0,.05,0));
 const FLY=[[dumb(),['box',1.5,.72,.72]],[dumb(),['box',1.5,.72,.72]],[book(0),['box',1.0,.26,.76]],[book(1),['box',1.0,.26,.76]],[book(2),['box',1.0,.26,.76]],[book(3),['box',1.0,.26,.76]],[book(4),['box',1.0,.26,.76]],
  [guitar(),['box',1.15,3.0,.32]],[bucket(),['cyl',.46,.8]],[clock(),['ball',.46]],[cone(),['cyl',.36,1.0]],[book(1),['box',1.0,.26,.76]]].map(([g,s])=>({g:add(g),s}));
 const FLT=[[-3.4,7.2],[2.6,8.6],[-2.6,10.8],[1.8,10.6],[-3.6,9.8],[3.2,7.4],[.9,11.6],[-4.2,8.4],[2.9,9.9],[-1.9,11.8],[3.8,11.0],[-2.8,6.4]];
 // held at the snowbank
 const hBooks=[0,1,2].map(i=>{const b=book(i+2);b.position.set((i-1)*.06,2.25+i*.27,0);b.rotation.y=(i-1)*.3;b.visible=false;K.head.add(b);return b});
 const hDumb=dumb(.9);hDumb.position.set(0,-1.95,0);hDumb.rotation.y=PI/2;hDumb.visible=false;K.aL.add(hDumb);
 const hGuit=guitar();hGuit.scale.setScalar(.8);hGuit.position.set(.1,-.35,.72);hGuit.rotation.z=.75;hGuit.visible=false;K.tor.add(hGuit);
 const hose=add(G(at(cyl(.12,.12,1.2,0x2c7a3f,10),0,0,0,PI/2,0,0),at(cyl(.08,.16,.4,0xf2b92c,10),0,0,.75,PI/2,0,0)));
 const bell=add(G(at(cyl(.08,.08,.9,0x6b4423,8),0,.45,0),at(cyl(.12,.6,.75,0xf2c84a,16,{metalness:.4,roughness:.3}),0,-.3,0)));
 // the duck: RESOLUTION POLICE
 {const s=sign('RESOLUTION\nPOLICE',1.5,.7,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,2.5,.67);D.body.add(s)}
 // Linda's bin
 const bin=on(G(at(cyl(1.15,1.0,2.9,0x6a7180,20,{metalness:.2,roughness:.5}),0,1.45,0),at(cyl(1.22,1.22,.14,0x4f5562,20),0,2.88,0)));bin.position.set(...LB);
 {const s=on(sign('I LIVE IN\nA BIN NOW',1.6,.8,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:90}));s.position.set(LB[0]-1.17,1.5,LB[2]);s.rotation.y=-PI/2}
 // cardboard signs
 const card=(s,w=1.6,h=1.0)=>sign(s,w,h,{bg:'#d9b98a',fg:'#3b2414',border:'#a9834f',size:80});
 const lCard=on(card('WILL ENFORCE\nFOR FOOD'));
 const uCards=[0,3,5,8,11].map(i=>({i,c:on(card(['WILL ENFORCE\nFOR FOOD','QUIT AT\n12:04 AM','ANY HUMAN\nWILL DO','FIRED BY\nMY GUY','WILL NAG\nFOR FREE'][[0,3,5,8,11].indexOf(i)],1.5,.95))}));
 // ---------- set: snowy street, New Year's Day
 const street=W.bigTown();
 const sn=W.studTex('#eef2fa','#cdd6e6','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9});
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){q.children[0].add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 {const s=on(sign('NEW YEAR\'S DAY\n(RESOLUTIONS NOW IN FORCE)',14,2.5,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:92}));s.position.set(0,12.6,-24)}
 for(const s of[-1,1])on(at(cyl(.14,.14,13.8,0x2a2f3c,8),s*7.1,6.9,-24.1));
 {const s=on(sign('TOWN GYM\n(FREE IN JANUARY)\n(EMPTY BY FEBRUARY)',3.2,1.8,{bg:'#ffffff',fg:'#8e44ad',border:'#8e44ad',size:64,post:true}));s.position.set(-8.4,3.3,-8.8);s.rotation.y=.9}
 {const s=on(sign('RESOLUTIONS:\nKEEP IT = HUSS!',3.0,1.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:70,post:true}));s.position.set(8.4,3.5,1.6);s.rotation.y=-.75}
 {const s=on(sign('UNEMPLOYED RESOLUTIONS\n(SINCE 12:04 AM)',4.2,1.3,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:60,post:true}));s.position.set(-8.3,3.6,-11.5);s.rotation.y=.5}
 {const s=on(sign('BEARD TRIMS\n(BACK FROM 2026? 50% OFF)',3.4,1.3,{bg:'#ffffff',fg:'#2f6fd0',border:'#2f6fd0',size:64,post:true}));s.position.set(8.3,3.9,-15);s.rotation.y=-.6}
 const bankSign=(()=>{const s=on(sign('SNOWBANK\n(SOFT-ISH)',2.0,1.0,{bg:'#ffffff',fg:'#2f6fd0',border:'#2f6fd0',size:80,post:true}));s.position.set(KL[0]+3.9,2.5,KL[2]-2.2);s.rotation.y=-.5;return s})();
 const bank=on(G(at(ball(MR,SNOW,null,28),0,MY,0)));for(const[x,y,z,r]of[[1.6,.2,1.2,.9],[-1.7,.1,.9,1.0],[.4,.3,-1.9,.9],[-1.2,.5,-1.5,.8]])bank.add(at(ball(r,SNOW,null,14),x,y,z));bank.position.set(KL[0],0,KL[2]);
 // snow
 const NS=300,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD_=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-34,.6+SR()*.6,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,cam)=>{SD_.forEach(([x,y,z,v,p],i)=>{const X=x+.4*sin(t*.8+p),Y=((y-t*v)%18+18)%18;if(cam&&Math.hypot(X-cam.x,Y-cam.y,z-cam.z)<5)SM.makeTranslation(0,-90,0);else SM.makeTranslation(X,Y,z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // particles: tea spray, hose water, snow puff, soap bubbles
 const mkI=(n,r,c,o)=>{const q=new T.InstancedMesh(new T.SphereGeometry(r,10,8),o?new T.MeshStandardMaterial({color:c,...o}):W.mat(c,{roughness:1}),n);q.frustumCulled=false;q.castShadow=false;on(q);return q};
 const HIDE=new T.Matrix4().makeTranslation(0,-90,0),Mx=new T.Matrix4();
 const tea=mkI(40,.09,0x9a5f2e,{roughness:.3}),TR=rng(9),TD=Array.from({length:40},()=>[(TR()-.5)*3,1+TR()*3,4+TR()*5,.5+TR()*.8]);
 const teaAt=(t,mp,fw)=>{const u=t-tSpit;TD.forEach(([sx,vy,vz,k],i)=>{if(u<0||u>.9||!mp){tea.setMatrixAt(i,HIDE);return}const p=mp.clone().addScaledVector(fw,vz*u).add(V(0,vy*u-9*u*u,0));p.x+=sx*u*cos(KR);Mx.makeScale(k,k,k);Mx.setPosition(p);tea.setMatrixAt(i,Mx)});tea.instanceMatrix.needsUpdate=true};
 const wat=mkI(36,.13,0x7fd3ff,{roughness:.1,transparent:true,opacity:.75});
 const watAt=(t,a,b)=>{for(let i=0;i<36;i++){if(!a){wat.setMatrixAt(i,HIDE);continue}const u=((t*2.6+i/36)%1);const p=a.clone().lerp(b,u);p.y+=1.1*sin(PI*u);if(u>.92)p.y-=(u-.92)*12;Mx.makeScale(1,1,1);Mx.setPosition(p.x+.15*sin(i*7),p.y,p.z+.15*cos(i*5));wat.setMatrixAt(i,Mx)}wat.instanceMatrix.needsUpdate=true};
 const NP=50,puff=mkI(NP,.45,0xffffff),PR=rng(5),PD=Array.from({length:NP},()=>{const a=PR()*7;return[cos(a),sin(a),3+PR()*6,2+PR()*5,.5+PR()*.9]});
 const PF=[[tKL,KL,1.6],[-99,KL,0]];
 const puffAt=t=>{PD.forEach(([c,s,v,vy,k],i)=>{const [t0,c0,w0]=PF[i<36?0:1];const u=t-t0;if(u<0||u>1.0){puff.setMatrixAt(i,HIDE);return}const r=(1-Math.exp(-u*3))/3*v;const K_=k*w0*(1+u);Mx.makeScale(K_,K_,K_);Mx.setPosition(c0[0]+c*(1.2*w0+r),Math.max(.3,.6+vy*u-5*u*u),c0[2]+s*(1.2*w0+r));puff.setMatrixAt(i,Mx)});puff.instanceMatrix.needsUpdate=true};
 const NB=90,bub=mkI(NB,.3,0xeaf7ff,{roughness:.05,metalness:.1,transparent:true,opacity:.5,emissive:0x9fd8ff,emissiveIntensity:.25}),BR=rng(21);
 const BB=Array.from({length:NB},(_,i)=>{const w=[word('c7',0),word('c7',1),word('c7',2)];const big=i<9;return{t0:big?w[i%3]+.02*Math.floor(i/3):tS+.12+i*.075,vx:(i%2?1:-1)*(big?1.4+BR()*.8:.2+BR()*.9),vz:.6+BR()*1.2,vy:1.2+BR()*1.4,k:big?1.3+BR()*.8:.4+BR()*.9,p:BR()*6}});
 const bubAt=(t,mp)=>{BB.forEach((b,i)=>{const u=t-b.t0;if(u<0||u>3.2||!mp){bub.setMatrixAt(i,HIDE);return}const g=ss(cl(u/.25));const p=mp.clone().add(V(b.vx*u+.25*sin(u*3+b.p),b.vy*u,b.vz*u));const k=b.k*g;Mx.makeScale(k,k,k);Mx.setPosition(p);bub.setMatrixAt(i,Mx)});bub.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.6),R=rng(31);
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,6,90).setTranslation(s*11.4,6,-10));
 S.w.createCollider(RAPIER.ColliderDesc.ball(MR).setTranslation(KL[0],MY,KL[2]).setFriction(.9));
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 let pk_=0;const park=(g=0x0002FFFD)=>{const x=40+12*(pk_++);const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(g);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w,ry=0,rz=0,rx=0)=>{const q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz));Pp.forEach((b,i)=>{const o=V(...OFF[i]).applyQuaternion(q);b.setTranslation({x:f[0]+o.x,y:f[1]+o.y,z:f[2]+o.z},true);b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true);b.setLinearDamping(0);b.setAngularDamping(.6)})};
 const throwV=(f,tg,T_)=>({x:(tg[0]-f[0])/T_,y:(tg[1]-f[1])/T_+14*T_,z:(tg[2]-f[2])/T_});
 const damp=(Pp,l=3,a=2.5)=>Pp.forEach(b=>{b.setLinearDamping(l);b.setAngularDamping(a)});
 const grP=park(),kP=park();
 const rb=(shape,dens=1,groups=0x0004FFFD)=>{const b=S.add(shape,[60+12*(pk_++),-100,30],{dens,fr:.7,re:.15,groups});b.setGravityScale(0,true);return b};
 const coB=rb(['box',3.3,1.6,1.5],.5);
 FLY.forEach(f=>f.b=rb(f.s,.8));
 const one=(b,f,v,w)=>{b.setTranslation({x:f[0],y:f[1],z:f[2]},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)};
 const done=new Set();const once=(k,t,t0,f)=>{if(t>=t0&&!done.has(k)){done.add(k);f()}};
 S.run(TM.dur+.3,t=>{
  // A: Greg2 and his couch into the gym wall
  once('A',t,tA,()=>{const f=[CP[0],1.0,CP[2]];tele(grP,f,throwV(f,[GRL[0]+.2,4.6,GRL[2]],.5),{x:2,y:-3,z:6},.3,.5);one(coB,[CP[0],.9,CP[2]],throwV([CP[0],.9,CP[2]],[GRL[0]+1.8,1.6,GRL[2]+2.6],.6),{x:1,y:4,z:5})});
  once('Ad',t,tAI,()=>damp(grP,2.5,2));
  // B: Kevin launched out of the dogpile into the snowbank, the resolutions' stuff rains down
  once('B',t,tB,()=>{const f=[KP[0],1.2,KP[2]];tele(kP,f,throwV(f,[KL[0],2.6,KL[2]],tKL-tB),{x:7,y:2,z:-3},KR);
   FLY.forEach((q,i)=>{const f=[KP[0]+(R()-.5)*2,3+R()*1.5,KP[2]+(R()-.5)*2];one(q.b,f,throwV(f,[FLT[i][0],.6,FLT[i][1]],.85+.45*R()),{x:(R()-.5)*12,y:(R()-.5)*12,z:(R()-.5)*12})})});
  once('Bp',t,tKL,()=>kP.forEach(b=>{b.setTranslation({x:300,y:-200,z:0},true);b.setGravityScale(0,true);b.setLinvel({x:0,y:0,z:0},true)}));
 });
 // ---------- helpers
 const C=[K,GM,D,GR,LI,REZ,GYR,LIR,...UR];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(260,Math.min(st.W-260,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const hand=(c,arm)=>{c.g.updateMatrixWorld(true);return arm.localToWorld(V(0,-1.6,0))};
 const headW=(c,o=[0,.55,.7])=>{c.g.updateMatrixWorld(true);return c.head.localToWorld(V(...o))};
 const fwd=c=>V(sin(c.g.rotation.y),0,cos(c.g.rotation.y));
 const face2=(a,b)=>Math.atan2(b[0]-a[0],b[2]-a[2]);
 // ---------- characters over time
 const buried=t=>t>=tKL;
 const kevAt=t=>{
  if(t>=tB&&t<tKL){K.rag(kP.map(b=>play(b,t)));return}
  if(buried(t)){const sink=t<tKL+.15?.6*(1-(t-tKL)/.15):0;K.place(KL[0],-.35+sink,KL[2],.12);K.idle(t);const enf=t<tGo;
   hBooks.forEach(b=>b.visible=enf||t<tGo+.3);hDumb.visible=enf;hGuit.visible=enf;
   if(enf){const rep=.5+.5*sin(t*7);aim(K.aL,-.55,lerp(.2,1,rep),.35)}else aim(K.aL,-.7,-.3,.5);
   aim(K.aR,.75,-.2,.55);return}
  K.place(KP[0],0,KP[2],KR);K.idle(t);
  // the tea
  if(t<tSpit+.05){const sip=ss(cl((t-tSip)/.25));const hp=headW(K,[0,.1,.9]);const chest=V(KP[0],2.5,KP[2]).addScaledVector(fwd(K),1.0).add(V(cos(KR)*1.3,0,-sin(KR)*1.3));reach(K,K.aR,chest.clone().lerp(hp,sip).toArray(),1);
   const hp2=hand(K,K.aR);cup.visible=true;cup.position.copy(hp2).addScaledVector(fwd(K),.55).add(V(0,.35,0));cup.rotation.set(sip*.8,KR,0);cup.scale.setScalar(1.5)}
  else if(t<tSpit+.7){const u=(t-tSpit)/.7;cup.visible=true;cup.position.set(KP[0]+2.5*u,4.2+4*u-7*u*u,KP[2]+1.5*u);cup.rotation.set(u*9,0,u*6);aim(K.aR,.9,.6,.4)}
  if(t>=L.b4.start-.1&&t<L.b5.start+.3){aim(K.aL,-.45,-1,-.15);aim(K.aR,.45,-1,-.15);K.aL.rotation.z-=.0;}
  if(t>=L.c2.start&&t<tB){const k=ss(cl((t-L.c2.start)/.3));aim(K.aL,-.6,lerp(-1,.5,k),.6);aim(K.aR,.6,lerp(-1,.5,k),.6);K.g.rotation.z=.03*sin(t*30)}};
 // Kevin's resolution
 const soapHold=(c,mode)=>{c.g.updateMatrixWorld(true);const up=mode=='up';aim(c.aL,up?-.25:-.2,up?1:.1,up?.15:1);aim(c.aR,up?.25:.2,up?1:.1,up?.15:1);c.g.updateMatrixWorld(true);return c.body.localToWorld(up?V(0,6.15,.25):V(0,3.0,1.95))};
 const rezAt=t=>{if(t>=tGo&&t<tNew){if(t<tGo+2){const u=t-tGo;const a=-PI*.35;REZ.place(RM[0]+sin(a)*u*0-u*6.5*0+u*5.5,mY(RM[0],RM[2]),RM[2]-u*1.5,1.9,RS);REZ.run(t,3,1);return 'gone'}REZ.g.visible=false;return 'gone'}
  if(buried(t)){let s=RS;if(t>=tNew)s=RS*back(cl((t-tNew)/.22));const f=(t>=L.c6.start-.1&&t<tS-.2)||t>=tNew?face2(RM,[KL[0]+2.8,0,KL[2]+8.6])-.4:face2(RM,KL);REZ.place(RM[0],mY(RM[0],RM[2]),RM[2],f,s);REZ.idle(t);return t>=tNew?'new':'bank'}
  REZ.place(RZ[0],0,RZ[2],RZr,RS);REZ.idle(t);return 'street'};
 const soapAt=(t,state)=>{
  if(state=='street'){const up=(t>=L.a3.start-.1&&t<L.a4.start+.1)||(t>=L.b2.start-.1&&t<L.b3.start+.1);const p=soapHold(REZ,up?'up':'front');soap.visible=true;soap.position.copy(p);soap.rotation.set(0,REZ.g.rotation.y,up?.15*sin(t*10):0);soap.scale.setScalar(RS*1.6);if(up){REZ.body.position.y=.12*Math.abs(sin(t*9))}return}
  if(state=='bank'){if(t<tS){const up=t>=L.c6.start-.15;const p=soapHold(REZ,up?'up':'front');soap.visible=true;soap.position.copy(p);soap.rotation.set(0,REZ.g.rotation.y,up?.12*sin(t*10):0);soap.scale.setScalar(RS*1.6);if(up&&t>tS-.25){const u=(t-tS+.25)/.25;REZ.g.position.y+=1.2*sin(PI*u)}return}}
  if(buried(t)&&t>=tS){const k=ss(cl((t-tS)/.12));const mp=headW(K,[0,.02,.78]);const from=REZ.g.visible?REZ.body.localToWorld(V(0,6.15,.25)):mp;soap.visible=true;soap.position.copy(from.clone().lerp(mp,k));soap.rotation.set(0,K.g.rotation.y,0);soap.scale.setScalar(lerp(RS*1.6,.5,k))}
  if(state=='new'){const p=soapHold(REZ,'up');soap2.visible=true;soap2.position.copy(p);soap2.rotation.set(0,REZ.g.rotation.y,.12*sin(t*10));soap2.scale.setScalar(RS*1.6*REZ.g.scale.x/RS)}};
 // Greg2 and his resolution
 const gregAt=t=>{if(t<tA){GR.place(CP[0],-.35,CP[2]+.15,0);GR.lL.rotation.x=GR.lR.rotation.x=-1.45;GR.idle(t);aim(GR.aR,.3,-.2,1);GR.f({mood:'smile',look:[0,-.4]});
   const tilt=t>tA-.45?ss(cl((t-tA+.45)/.4))*.35:0;GR.g.rotation.z=-tilt;GR.g.position.y+=tilt*1.2;remote.visible=true;const hp=hand(GR,GR.aR);remote.position.copy(hp);return}
  GR.rag(grP.map(b=>play(b,t)))};
 const couchAt=t=>{if(t<tA){couch.visible=true;const tilt=t>tA-.45?ss(cl((t-tA+.45)/.4))*.35:0;couch.position.set(CP[0],tilt*1.2,CP[2]);couch.rotation.set(0,0,-tilt);return}const r=play(coB,t);put(couch,r);couch.translateY(-.8)};
 const gyrAt=t=>{const P_=[GY[0],0,GY[2]];GYR.place(...P_,GYr,RS*1.15);GYR.idle(t);
  if(t<tA){const k=ss(cl((t-tA+.6)/.5));aim(GYR.aL,-.2,lerp(-1,.3,k),1);aim(GYR.aR,.2,lerp(-1,.3,k),1);GYR.body.rotation.x=.25*k;GYR.f({mood:'grit',brow:-1})}
  else if(t<tA+.5){aim(GYR.aL,-.3,1,.3);aim(GYR.aR,.3,1,.3);GYR.f({mood:'grit',brow:-1,open:.6})}
  else{const fl=[L.h1].some(l=>t>=l.start-.1&&t<l.end+.4);aim(GYR.aL,-1,fl?.8:.2,0);aim(GYR.aR,1,fl?.8:.2,0);if(fl){GYR.aL.rotation.x-=.6;GYR.aR.rotation.x-=.6;GYR.body.position.y=.2*Math.abs(sin(t*10))}GYR.f({mood:'grit',brow:-1,open:fl?.7:0})}};
 // Linda in her bin, her resolution on the kerb
 const lindaAt=t=>{LI.place(LB[0],-.95,LB[2],-PI/2+.35);LI.idle(t);aim(LI.aL,-.35,-.2,.9);aim(LI.aR,.35,-.2,.9);
  LIR.place(LRZ[0],-.95*RS,LRZ[2],-PI/2+.2,RS);LIR.lL.rotation.x=LIR.lR.rotation.x=-1.45;if(t<tTurn){aim(LIR.aL,-.2,.3,1);aim(LIR.aR,.2,.3,1);LIR.f({mood:'flat',brow:.6,look:[0,-.5]})}
  LIR.g.updateMatrixWorld(true);const cp=LIR.body.localToWorld(V(0,3.2,1.8));lCard.visible=t<tC0;lCard.position.copy(cp);lCard.rotation.set(0,LIR.g.rotation.y,0);lCard.scale.setScalar(.9)};
 // the unemployed: sit on the kerb, turn their heads, charge, dogpile, fly off; five come back to enforce
 const ALL=[...UR,LIR];const AQ=[...UQ,[LRZ[0],LRZ[2]]];
 const pileP=i=>{const a=i/ALL.length*PI*2;return[KP[0]+cos(a)*1.1,KP[2]+sin(a)*1.1]};
 const crowdAt=t=>{ALL.forEach((c,i)=>{const[x,z]=AQ[i];const isL=c===LIR;
  if(t<tC0){if(isL)return;const f=face2([x,0,z],KP);const stand=t>=tTurn;c.place(x,stand?0:-.95*RS,z,stand?f:f+(i%2?.9:-.9),RS);if(!stand)c.lL.rotation.x=c.lR.rotation.x=-1.45;c.idle(t+i);
   const ch=[L.h1].some(l=>t>=l.start-.05&&t<l.end+.3);if(ch){aim(c.aL,-.4,1,.2);aim(c.aR,.4,1,.2)}else if(!stand){aim(c.aL,-.2,.3,1);aim(c.aR,.2,.3,1)}
   const sad=!stand;c.f({mood:sad?'flat':'grit',brow:sad?.8:-1,wide:stand?1:0,look:sad?[0,-.6]:[0,0],open:ch?.6:0});if(stand&&t<tTurn+.15){c.g.rotation.y=f+(i%2?.9:-.9)*(1-ss((t-tTurn)/.15))}return}
  if(t<tB){const[px,pz]=pileP(i);const u=cl((t-tC0)/(tB-tC0)),e=u*u*(3-2*u);const lp=ss(cl((u-.6)/.4));c.place(lerp(x,px,e),lerp(0,2.2,lp)*sin(PI*Math.min(1,lp*1.4))+lp*1.2,lerp(z,pz,e),face2([x,0,z],KP),RS);c.run(t,3.2,1,lp>.1?2:0);c.body.rotation.x=lp*1.0;c.f({mood:'grit',brow:-1,open:.7,wide:1});return}
  if(t<tKL+.6){const[px,pz]=pileP(i);const a=i/ALL.length*PI*2,u=t-tB;const d=7*u;const y=Math.max(0,1.5+9*u-14*u*u);c.place(px+cos(a)*d,y,pz+sin(a)*d,a+u*8,RS);c.g.rotation.x=y>0?u*6:PI/2;c.f({wide:1,brow:1,open:.6});return}
  if(t<tGo+2.2&&EN[i]){const[dx,dz]=EN[i];let X=KL[0]+dx,Z=KL[2]+dz;let run=0;if(t>=tGo){const u=t-tGo;const a=Math.atan2(dx,dz);X+=sin(a)*u*5.5;Z+=cos(a)*u*5.5;run=1}
   c.place(X,mY(X,Z),Z,run?Math.atan2(dx,dz):face2([X,0,Z],KL),RS);if(run){c.run(t,3,1);c.f({mood:'flat',brow:.6});return}c.idle(t+i);c.f({mood:'grit',brow:-1,open:.35+.3*sin(t*8+i)});return}})};
 // the enforcers' props at the snowbank
 const enfAt=t=>{if(!buried(t)||t>=tGo){hose.visible=bell.visible=false;watAt(t,null);return}
  const W9=UR[9],W2=UR[2],W3=UR[3],W10=UR[10],W1=UR[1];
  // hose: water in Kevin's face
  const hf=headW(K,[0,.5,.6]);reach(W9,W9.aR,hf.toArray(),1);reach(W9,W9.aL,hf.toArray(),1);const hp=hand(W9,W9.aR);hose.visible=true;hose.position.copy(hp);hose.lookAt(hf);watAt(t,hp.clone().add(hf.clone().sub(hp).normalize().multiplyScalar(.6)),hf.clone().add(V(0,-.2,0)));
  // alarm bell at his ear
  const ear=headW(K,[.9,.6,0]);reach(W2,W2.aR,ear.toArray(),1);const bp=hand(W2,W2.aR);bell.visible=true;bell.position.copy(bp).add(V(0,-.2,0));bell.rotation.set(0,0,.6*sin(t*22));aim(W2.aL,-.4,.9,.2);
  // books: stacking on his head from behind
  reach(W3,W3.aL,headW(K,[-.2,2.6,0]).toArray(),1);reach(W3,W3.aR,headW(K,[.2,2.6,0]).toArray(),1);
  // get fit: lifting his arm with the dumbbell
  const dh=hDumb.getWorldPosition(V());reach(W10,W10.aR,dh.toArray(),1);reach(W10,W10.aL,dh.toArray(),1);
  // guitar: strums it
  K.g.updateMatrixWorld(true);const gp=hGuit.localToWorld(V(0,-.3,.2));reach(W1,W1.aL,[gp.x,gp.y+.25*sin(t*16),gp.z],1);aim(W1.aR,.3,.6,.6)};
 const flyAt=t=>{FLY.forEach(q=>{if(t<tB){q.g.visible=false;return}put(q.g,play(q.b,t));const s=q.s;if(s[0]=='box')q.g.translateY(0)})};
 const grandmaAt=t=>{if(t<L.c4.start-.3)return;const k=ss(cl((t-L.c4.start+.3)/.3));GM.place(lerp(GP[0]+2.5,GP[0],k),0,lerp(GP[2]+1.5,GP[2],k),GPr+.95);if(k<1)GM.run(t,2.6,.7);else GM.idle(t);
  if(t<L.c5.start){const cl_=Math.abs(sin(t*14));aim(GM.aL,-.55+.35*cl_,-.6,.55);aim(GM.aR,.55-.35*cl_,-.6,.55)}
  if(t>=L.c8.start-.05&&t<L.c9.start){aim(GM.aR,.15,1,.5);GM.aR.rotation.z+=.15*sin(t*16);aim(GM.aL,-.5,-.6,.6)}};
 const duckAt=t=>{D.place(DP[0],0,DP[2],DPr);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.15,-1,.2);aim(D.aR,-.1,-1,.3);if(t>=L.b5.start&&t<L.c1.start){aim(D.aR,.6,1,.25);D.aR.rotation.z+=.1*sin(t*6)}};
 // ---------- the world in every shot
 let mp=null;
 const world=t=>{street.visible=true;st.light('day',0,0);st.hemi.intensity=1.9;st.s.fog=new T.Fog(0xdfe9f7,90,260);
  ON.forEach(o=>o.visible=true);bankSign.visible=t>=L.h2.start-.05;puffAt(t);uCards.forEach(({i,c})=>{const[x,z]=UQ[i];c.visible=t<tTurn;c.position.set(x+.9,.55,z+.9);c.rotation.set(-.35,face2([x,0,z],KP),0);c.scale.setScalar(.75)});
  kevAt(t);gregAt(t);couchAt(t);gyrAt(t);lindaAt(t);crowdAt(t);duckAt(t);grandmaAt(t);const rs=rezAt(t);soapAt(t,rs);enfAt(t);flyAt(t);
  mp=buried(t)||t<tB?headW(K,[0,.05,.75]):null;teaAt(t,t<tB?headW(K,[0,.05,.75]):null,fwd(K));bubAt(t,buried(t)?mp:null)};
 const cpos=c=>c.g.position.clone().add(V(0,(c===D?3.4:2.8)*c.g.scale.y,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<3.0){c.g.visible=false;continue}if(p.distanceTo(B)<1.6)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.0*Math.max(.7,c.g.scale.y))c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:id?m(id,t):0,mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:id?m(id,t):0,mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const rF=(t,id,f={})=>REZ.f({open:id?m(id,t):0,mood:'flat',brow:-.6,...f});const lF=(t,id,f={})=>LI.f({open:id?m(id,t):0,mood:'flat',brow:.4,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const cu=(c,t,d=7.6,a=.45,h=4.6,fov=38,keep=[c],sh=0)=>{const p=c.g.position,r=c.g.rotation.y;look([p.x+sin(r+a)*d,p.y+h+.35,p.z+cos(r+a)*d],[p.x,p.y+h-.25,p.z],fov,sh,t,keep)};
 const rtag=(c,s=38)=>{if(!c.g.visible)return;const p=c.g.position,k=c.g.scale.y;st.tag(c.label,[p.x,p.y+6.0*k,p.z],{s,c:'#b6ff6a'})};
 const bankCam=(t,d=8.2,h=4.0,x=.9,fov=42,sh=0)=>look([KL[0]+x,h+1.0,KL[2]+d],[KL[0]+x*.15,h-.2,KL[2]],fov,sh,t,[K,REZ,...Object.keys(EN).map(i=>UR[i])]);
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/3));look([lerp(-1.2,-1.8,k),lerp(6.2,6.6,k),lerp(16.5,17.5,k)],[lerp(-5.6,-6.6,k),3.0,lerp(.2,-.6,k)],52,t>tAI&&t<tAI+.3?.08:0,t,[GR,GYR]);
  ov.push(()=>{rtag(GYR,40);if(t>tAI-.02&&t<tAI+.7)big('GYM TIME!','#ffd92e',back((t-tAI+.02)/.12),980,-.1,130)})},
 h1(t){world(t);look([-4.6,5.0,9.6],[-8.6,2.6,-.4],48,0,t,[GR,GYR]);ov.push(()=>{rtag(GYR,40);lab('(DAY 1 OF 365)',[GRL[0]+1.4,6.2,GRL[2]],44,'#ffffff')})},
 a2(t){world(t);kF(t,'a2',{wide:.3,brow:.3,mood:'smile',look:[0,0]});bob(K,'a2',t,.04);rF(t,null,{look:[-.6,.6]});look([4.3,5.0,13.2],[3.3,3.4,2.9],40,0,t,[K,REZ]);ov.push(()=>rtag(REZ,40))},
 a3(t){world(t);rF(t,'a3',{wide:.4,brow:-1,look:[0,0]});kF(t,null,{look:[.6,-.4]});const p=REZ.g.position,r=REZ.g.rotation.y+.55;K.g.visible=false;cup.visible=false;look([p.x+sin(r)*6.0,3.6,p.z+cos(r)*6.0],[p.x,2.7,p.z],40,0,t,[REZ]);ov.push(()=>rtag(REZ,44))},
 a4(t){world(t);kF(t,'a4',{wide:.2,brow:.5,mood:'smile',look:[0,0]});bob(K,'a4',t,.04);cu(K,t,7.6,.35,4.9,40,[K])},
 b1(t){world(t);const hot=t>tSpit;kF(t,'b1',{wide:1,brow:1,mood:'grit',look:[0,0]});bob(K,'b1',t,.06);K.body.position.y+=hot?.3*Math.abs(sin(t*18)):0;cu(K,t,7.8,.35,4.9,40,[K],hot&&t<tSpit+.4?.07:0);
  ov.push(()=>{if(t>tSpit&&t<tSpit+.6)big('PFFT!','#c58a52',back((t-tSpit)/.1),900,-.12,130)})},
 b2(t){world(t);rF(t,'b2',{wide:0,brow:-1,mood:'flat',look:[-.5,.4]});const p=REZ.g.position,r=REZ.g.rotation.y+.35;K.g.visible=false;look([p.x+sin(r)*6.0,3.4,p.z+cos(r)*6.0],[p.x-.2,2.7,p.z],40,0,t,[REZ]);ov.push(()=>rtag(REZ,44))},
 b3(t){world(t);lF(t,'b3',{look:[-.3,0]});bob(LI,'b3',t,.05);LIR.f({mood:'flat',brow:.8,look:[0,-.6]});const p=LI.g.position,r=LI.g.rotation.y+.15;look([p.x+sin(r)*8.4,5.2,p.z+cos(r)*8.4],[p.x-.2,3.3,p.z+.9],42,0,t,[LI,LIR]);ov.push(()=>{rtag(LIR,36);lab('(QUIT AT 12:04 AM)',[LRZ[0],-.3,LRZ[2]],40,'#ffffff')})},
 b4(t){world(t);kF(t,'b4',{wide:.2,brow:.7,mood:'smile',look:[.3,0]});bob(K,'b4',t,.05);cu(K,t,7.8,.3,4.9,40,[K])},
 b5(t){world(t);dF(t,'b5',{look:[-.5,0]});D.body.position.y=.05*m('b5',t);cu(D,t,8.2,.35,3.9,40,[D]);},
 c1(t){world(t);lF(t,'c1',{});const k=ss(cl((t-L.c1.start)/1.4));look([lerp(2.0,1.6,k),lerp(4.9,4.5,k),lerp(4.6,3.2,k)],[lerp(.2,0,k),lerp(1.5,1.8,k),-11],lerp(34,30,k),0,t,[...UR]);
  ov.push(()=>{UR.forEach(c=>rtag(c,34))})},
 c2(t){world(t);kF(t,'c2',{wide:1,brow:1,mood:'flat',look:[0,0]});bob(K,'c2',t,.04);rF(t,null,{mood:'smile',brow:.5,look:[-.5,.6]});look([3.7,5.2,11.6],[3.1,3.8,2.7],42,0,t,[K,REZ])},
 h2(t){world(t);const k=ss(cl((t-tB)/.9));look([lerp(1.8,1.0,k),lerp(6.6,5.6,k),lerp(22.5,21,k)],[lerp(1.6,-.2,k),lerp(3.2,3.2,k),lerp(-1,4,k)],lerp(54,56,k),t>tKL&&t<tKL+.4?.12*(1-(t-tKL)/.4):t>tB&&t<tB+.25?.07:0,t,C);
  ov.push(()=>{if(t<tB)lab('(DOGPILE)',[KP[0],6.5,KP[2]],46,'#ffffff');if(t>tB-.02&&t<tB+.6)big('YOINK!','#ffd92e',back((t-tB+.02)/.12),820,-.1,140);if(t>tKL-.02&&t<tKL+.8)big('SPLOOF!','#ffffff',back((t-tKL+.02)/.12),1120,.08,140)})},
 c3(t){world(t);kF(t,'c3',{wide:1,brow:1,mood:'grit',look:[0,.2],blink:0});bob(K,'c3',t,.04);bankCam(t,11.2,3.9,.5,48);ov.push(()=>{for(const i of Object.keys(EN))rtag(UR[i],30);rtag(REZ,30)})},
 c4(t){world(t);gF(t,'c4',{brow:-.3,wide:.8,mood:'smile',look:[0,.2]});bob(GM,'c4',t);cu(GM,t,10.2,-.3,4.5,42,[GM])},
 c5(t){world(t);kF(t,'c5',{wide:0,brow:-1,mood:'flat',look:[0,0]});bob(K,'c5',t,.03);const pi=t>tF?ss(cl((t-tF)/.12)):0;bankCam(t,lerp(7.4,5.8,pi),4.1,.35,40,t>tF&&t<tF+.3?.05:0)},
 c6(t){world(t);rF(t,'c6',{wide:.5,brow:-1,mood:'flat',look:[-.4,.5]});K.f({wide:1,brow:1,look:[.5,-.3]});look([KL[0]+2.8,4.6,KL[2]+8.6],[KL[0]+.8,3.2,KL[2]+1.0],42,0,t,[REZ,K]);ov.push(()=>rtag(REZ,44))},
 h3(t){world(t);const inn=t>tS;K.f({open:inn?1:0,wide:1,brow:1,mood:'grit',look:[0,0]});const k=ss(cl((t-tGo)/.8));bankCam(t,lerp(7.6,10.5,k),4.0,lerp(.7,.4,k),lerp(42,48,k),t>tS&&t<tS+.25?.08:0);
  ov.push(()=>{if(t>tS-.02&&t<tS+.6)big('SOAP!','#ff9ad5',back((t-tS+.02)/.12),820,-.1,150);if(t>tGo)lab('(HE BROKE IT. THEY\'RE OFF.)',[KL[0],7.2,KL[2]],44,'#ffffff')})},
 c7(t){world(t);K.f({open:.9,wide:.1,brow:-.3,mood:'smile',look:[0,0]});K.body.position.y+=.03*m('c7',t);bankCam(t,7.6,4.1,.5,40);ov.push(()=>{if(t>word('c7',1))lab('(RESOLUTION LASTED: 17 HOURS)',[KL[0],1.3,KL[2]+1.6],40,'#ffffff')})},
 c8(t){world(t);gF(t,'c8',{brow:-.4,wide:.3,mood:'flat',look:[0,.2]});bob(GM,'c8',t);bub.visible=false;wat.visible=false;cu(GM,t,10.2,-.3,4.5,42,[GM])},
 c9(t){world(t);rF(t,'c9',{wide:.3,brow:-1,look:[-.4,.5]});K.f({open:.9,wide:1,brow:1,look:[.6,-.3]});bankCam(t,9.0,3.7,.9,46);ov.push(()=>{rtag(REZ,40);if(t>tNew&&t<tNew+.6)big('DING!','#b6ff6a',back((t-tNew)/.12),820,-.1,130)})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5';
 const rOn=t=>t<tC0?1:t<tB?1+Math.floor(12*ss(cl((t-tC0)/(tB-tC0)))):t<tGo?14:t<tNew?0:1;
 const left=t=>t<L.a2.start?['GREG2\'S RESOLUTION','GYM',R_]:['KEVIN\'S SWEARS',t>=tF?'1':'0',t>=tF?R_:G_];
 const right=t=>{if(t<tA)return['GREG2 IS ON','THE COUCH',Y];if(t<L.a2.start)return['GREG2 IS AT','THE GYM',R_];if(t<L.a3.start)return['KEVIN\'S RESOLUTION','NO SWEARS',G_];if(t<L.a4.start)return['THE PUNISHMENT','SOAP',P_];
  if(t<tSpit)return['KEVIN IS','POLITE',G_];if(t<L.b2.start)return['THE TEA IS','HOT',R_];if(t<L.b3.start)return['CLOSE CALLS','1',Y];if(t<L.b4.start)return['LINDA\'S LASTED','4 MIN',R_];if(t<L.b5.start)return['KEVIN IS','SMUG',Y];
  if(t<L.c1.start)return['KEPT IN TOWN','1',G_];if(t<L.c2.start)return['OUT OF WORK','12',R_];if(t<tC0)return['CLOSE CALLS','2',Y];if(t<tGo)return['RESOLUTIONS ON KEVIN',String(rOn(t)),R_];
  if(t<L.c8.start)return['KEVIN LASTED','17 HOURS',R_];if(t<tNew)return['GRANDMA SAYS','NEW ONE',P_];return['KEVIN\'S RESOLUTION','NO SWEARS',G_]};
 const chg=[tA,L.a2.start,L.a3.start,L.a4.start,tSpit,L.b2.start,L.b3.start,L.b4.start,L.b5.start,L.c1.start,L.c2.start,tB,tGo,L.c8.start,tNew];
 const chgL=[L.a2.start,tF];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);snowAt(t,st.cam.position);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_),t>=tC0&&t<tB?.5:0),pa=Math.max(...chgL.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa});
  TM.capY={a1:1700,h1:1500,h2:1600,h3:1550,c1:1550}[id]||1420;st.captions(TM,t)}}
