import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town23: In this town, you only get two "whats". The third time, you have to say yes.
// Frame 1: Steve asks Greg2 (bubbles) if he can test his cannon on him. Greg2 can't hear over the drums: "What?" "What?" ... "Yeah!" BOOM (physics A).
// Baby Fridge got a drum kit for Christmas (town18) and has drummed for 60 hours; Mr. Fridge is still stuck in his hole (town14).
// Kevin's plan: Baby can't hear, so after two whats he HAS to say yes. "Can you stop?" "What?" "Stop!" "What?!" "Say yes!" "...Fine. Yes." Silence.
// Twist: Kevin is the deaf one now. Baby: "Can I have a bigger drum?" "What?" Duck: "That's one what." "Can I play the whole street?" "WHAT?"
// "...Haha. Yeah! Totally!" HUSS (binding). Fridge: "He's my son. Run." Baby pulls two lampposts out, "One, two, three, FOUR!" and drums the street:
// the road ripples like a drum skin and bounces the whole town into the air (physics B). The Fridge pops out of his hole ("I'm free!")... and lands
// back in it ("Nope."). Grandma: "Sweetie! Are you okay?" Kevin, deaf: "What?" (loop to "you only get two whats")
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tW1=word('a1',5),tW2=word('a1',7),tQ3=word('a1',9),tYes=word('a1',15),tFire=L.h1.hits[0]+.02,TG=1.1;
 const tStop=L.b1.start-.05,tDrop=L.b1.start+.5;
 const tPull1=word('c1',3)+.05,tPull2=word('c1',4)+.1,tRun=word('c1',4),tHit=L.c2.end+.1;
 const VR=30;// speed of the street ripple
 // ---------- layout
 const BK=[-1.0,0,-5.0],BRY=.5;// Baby Fridge behind his kit, turned toward Kevin
 const rot=(x,z,a=BRY)=>[x*cos(a)+z*sin(a),-x*sin(a)+z*cos(a)];
 const wk=(x,y,z)=>{const[a,b]=rot(x,z);return[BK[0]+a,y,BK[2]+b]};
 const FP=[-5.8,-7.0],FRY=.35;// the Fridge's hole
 const KA=[3.6,0,1.4],KB=[2.6,0,-2.2],KBRY=-1.2;
 const DP=[5.8,0,-1.0],DRY=-1.1;
 const GP=[-1.6,0,3.6],SP=[3.9,0,3.6],CN=[2.1,0,3.6];// Greg2, Steve, Steve's cannon
 const GMP=[-1.2,0,6.0];const RC=(()=>{const p=wk(0,0,7.0);return[p[0],0,p[2]]})();
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),SV=mk(9);
 {const s=sign('WHAT POLICE',1.5,.42,{bg:'#1c2a55',fg:'#ffd92e',border:'#ffd92e',size:100});s.position.set(0,2.5,.68);D.body.add(s)}
 // Kevin still wears the sweater of Grandma's face (town22)
 const swTex=canvasTex(512,470,x=>{x.fillStyle='#c8202a';x.fillRect(0,0,512,470);for(const[y,c]of[[18,'#ffffff'],[52,'#1fa35a'],[408,'#1fa35a'],[440,'#ffffff']]){x.fillStyle=c;for(let i=0;i<32;i++){x.beginPath();x.moveTo(i*16,y);x.lineTo(i*16+8,y+14);x.lineTo(i*16+16,y);x.fill()}}
  x.fillStyle='#f2bd8c';x.fillRect(146,104,220,232);x.fillStyle='#f4f4f6';x.fillRect(132,86,248,56);x.beginPath();x.arc(256,82,44,0,7);x.fill();x.fillRect(132,104,30,90);x.fillRect(350,104,30,90);
  x.strokeStyle='#15151c';x.lineWidth=9;for(const cx of[206,306]){x.beginPath();x.arc(cx,200,34,0,7);x.stroke();x.fillStyle='#15151c';x.beginPath();x.arc(cx,204,13,0,7);x.fill()}x.beginPath();x.moveTo(240,200);x.lineTo(272,200);x.stroke();
  x.fillStyle='#ff8fb3';x.beginPath();x.arc(178,262,20,0,7);x.arc(334,262,20,0,7);x.fill();x.strokeStyle='#5a1424';x.lineWidth=11;x.beginPath();x.arc(256,250,52,.25,PI-.25);x.stroke();
  x.fillStyle='#ffffff';x.font='900 40px Inter';x.textAlign='center';x.fillText('PULLOVER (MY FACE)',256,382)});
 const SWM=new T.MeshStandardMaterial({map:swTex,roughness:.9});
 {const s=G(box(2.08,2.08,1.12,0xc8202a,.08));const f=new T.Mesh(new T.PlaneGeometry(1.95,1.8),SWM);f.position.z=.57;s.add(f);K.tor.add(s);for(const a of[K.aL,K.aR])a.add(at(box(1.02,1.2,1.02,0xc8202a,.08),0,-.5,0))}
 // the Fridge: door gone (town13), stuck in a hole (town14)
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});
 {const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);F.body.add(inside);}
 // Baby Fridge's drumsticks
 const sticks=[BF.aL,BF.aR].map(a=>{const s=at(cyl(.08,.06,1.7,0xe8c48a,8),0,-1.95,0);a.add(s);return s});
 const looseSticks=on(G(at(cyl(.05,.04,1.05,0xe8c48a,8),0,.05,0,PI/2,0,.3),at(cyl(.05,.04,1.05,0xe8c48a,8),.5,.05,.3,PI/2,0,-.5)));{const p=wk(.4,0,1.4);looseSticks.position.set(p[0],0,p[2])}
 // ---------- set: snowy street (town18-22)
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 const SHOPS=[];for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0));SHOPS.push(s)}
 const MT=new W.Mountain();MT.name='';
 // ---------- the drum kit
 const kit=on(G());kit.position.set(BK[0],0,BK[2]);kit.rotation.y=BRY;
 const CHR=W.mat(0xd0d4dc,{metalness:.55,roughness:.3});
 const drumM=(r,h,c)=>G(at(cyl(r,r,h,c,24),0,0,0),at(cyl(r*1.03,r*1.03,.06,0xf4f4f6,24),0,h/2,0),at(cyl(r*1.03,r*1.03,.06,CHR,24),0,-h/2,0));
 const bass=drumM(1.0,.9,0xd8352a);bass.rotation.x=PI/2;bass.position.set(0,1.05,1.3);kit.add(bass);
 {const s=sign("BABY'S\nFIRST DRUMS",1.35,1.0,{bg:'#ffffff',fg:'#d8352a',border:'#ffd92e',size:110});s.position.set(0,1.05,1.78);kit.add(s)}
 const snare=drumM(.55,.32,0xf4f4f6);snare.position.set(1.15,2.05,.75);snare.rotation.x=.3;kit.add(snare);kit.add(at(cyl(.05,.05,1.9,CHR,6),1.15,.95,.75));
 const tom1=drumM(.42,.38,0xd8352a),tom2=drumM(.42,.38,0xd8352a);tom1.position.set(-.55,2.3,1.05);tom1.rotation.x=.45;tom2.position.set(.5,2.3,1.05);tom2.rotation.x=.45;kit.add(tom1,tom2);
 const cym=cyl(.85,.85,.04,W.mat(0xf2c84a,{metalness:.6,roughness:.25}),28);const cymG=G(cym);cymG.position.set(1.75,3.15,0);cymG.rotation.z=.3;kit.add(cymG,at(cyl(.05,.05,3.1,CHR,6),1.75,1.55,0));
 const hat=G(at(cyl(.5,.5,.04,W.mat(0xf2c84a,{metalness:.6,roughness:.25}),24),0,0,0),at(cyl(.5,.5,.04,W.mat(0xf2c84a,{metalness:.6,roughness:.25}),24),0,.12,0));hat.position.set(-1.6,2.45,.4);kit.add(hat,at(cyl(.05,.05,2.4,CHR,6),-1.6,1.2,.4));
 kit.add(at(cyl(.6,.6,.5,0x2a2f3c,16),0,.25,-.2));// stool
 // ---------- the lampposts he drums with
 const post=()=>{const g=G(at(cyl(.13,.17,6.4,0x2a2f3c,10),0,3.2,0),at(box(1.5,.12,.22,0x2a2f3c,.03),.6,6.3,0),at(cyl(.12,.45,.32,0x2a2f3c,10),1.25,6.15,0),at(ball(.22,0xfff2b0,{emissive:0xfff2b0,emissiveIntensity:.6}),1.25,5.95,0),at(box(.6,.16,.6,0x2a2f3c,.04),0,.08,0));g.rotation.order='YXZ';return on(g)};
 const LP=[post(),post()];const LPH=[wk(-2.4,0,.4),wk(2.6,0,-.6)];
 // ---------- Steve's cannon (frame 1)
 const cannon=on(G());{const br=cyl(.5,.72,3.2,0x2a2f3c,20);br.rotation.z=PI/2;br.position.set(-.1,1.55,0);cannon.add(br,at(cyl(.62,.62,.2,0x15151c,20),-1.7,1.55,0,0,0,PI/2));
  for(const s of[-1,1])cannon.add(at(cyl(.85,.85,.24,0x8a5a2e,16),.35,.85,s*.72,PI/2,0,0),at(cyl(.2,.2,.3,0x15151c,10),.35,.85,s*.85,PI/2,0,0));cannon.add(at(box(2.4,.5,1.1,0x6b4423,.06),.6,.9,0));
  const s=sign("STEVE'S CANNON\n(ASK FIRST)",2.3,.9,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90});s.position.set(.6,.95,.6);cannon.add(s)}
 const cball=add(ball(.45,0x15151c,{metalness:.3,roughness:.4}));
 const smoke=add(G());for(let i=0;i<14;i++){const b=ball(.6,0xd8d8de,{roughness:1,transparent:true,opacity:.85},10);b.castShadow=false;smoke.add(b)}
 // ---------- signs
 const s1=on(sign('3RD WHAT?\n= YES! (HUSS)',3.0,1.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s1.position.set(-7.6,3.6,-1.5);s1.rotation.y=.6;
 const s2=on(sign('PARDON? = A WHAT\nHUH? = A WHAT',3.0,1.4,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70,post:true}));s2.position.set(7.6,3.6,-6.5);s2.rotation.y=-.6;
 const s3=on(sign('QUIET STREET\n(SINCE 61 HRS: NO)',2.8,1.2,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:70,post:true}));s3.position.set(-7.6,3.6,-11);s3.rotation.y=.5;
 for(const[x,z]of[[-7.6,-1.5],[7.6,-6.5],[-7.6,-11]])on(at(box(.18,3,.18,0x9a6a3c,.03),x,1.5,z-.2));
 // the duck's paddle: WHATS LEFT
 const pad=G(at(box(.12,2.2,.12,0x9a6a3c,.02),0,-1.1,0));const padN=['2','1','0','BINDING'].map((n,i)=>{const s=sign(i<3?'WHATS\nLEFT: '+n:n,1.8,1.3,{bg:i==2?'#ff5a4d':i==3?'#ffffff':'#ffffff',fg:i==2?'#ffffff':'#d11f33',border:'#15151c',size:120});s.position.y=.55;pad.add(s);return s});
 pad.position.set(1.95,5.7,.35);D.g.add(pad);
 // the trapdoor hole the Fridge lives in
 const PITM=new T.MeshBasicMaterial({color:0x020203}),TDM=W.mat(0x7a7f8c,{roughness:.8});
 const hole=on(G(at(box(3.3,.02,3.3,PITM,0),0,.04,0)));for(const s of[-1,1])hole.add(at(box(1.6,.06,3.2,TDM,.01),s*2.35,.07,0,0,0,s*.25));hole.position.set(FP[0],0,FP[1]);hole.rotation.y=FRY;
 // snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*60-30,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=(t,y0=0,z0=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18+y0,z+z0);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // snow puffs where things land
 const NP=200,puff=new T.InstancedMesh(new T.SphereGeometry(.3,8,6),new T.MeshStandardMaterial({color:0xffffff,roughness:1}),NP);puff.frustumCulled=false;on(puff);const PR=rng(9),PD=Array.from({length:NP},()=>[PR()*2*PI,PR(),PR(),.6+PR()*.8]);
 const PEV=[];const M4=new T.Matrix4(),Q0=new T.Quaternion(),S3=V();
 const puffAt=t=>{for(let i=0;i<NP;i++){const e=PEV[i%PEV.length],[a,r1,r2,sc]=PD[i];let s=0,x=0,y=-50,z=0;if(e){const u=t-e.t;if(u>0&&u<1.1){const R=.4+.6*r1,hv=(2+3*r2)*(e.k||1),vv=e.v*(.4+.6*r2);x=e.p[0]+cos(a)*(R+hv*u);z=e.p[2]+sin(a)*(R+hv*u);y=.1+vv*u+.5*W.GRAV*u*u;s=y>.05?sc*(1-u/1.1)*(e.k||1):0}}M4.compose(S3.set(x,y,z),Q0,V(s,s,s));puff.setMatrixAt(i,M4)}puff.instanceMatrix.needsUpdate=true};
 // the street ripple: a snow disc whose vertices rise as a ring that runs outward
 const RG=new T.RingGeometry(.3,36,140,56),RP=RG.attributes.position,R0=Float32Array.from(RP.array);
 const ripTex=canvasTex(1024,1024,x=>{for(const[a,b,c]of[[-36,-10.5,'#f2f5fa'],[-10.5,-7.5,'#c9cbd2'],[-7.5,7.5,'#5b606e'],[7.5,10.5,'#c9cbd2'],[10.5,36,'#f2f5fa']]){const u0=((a-RC[0])/36+1)/2*1024,u1=((b-RC[0])/36+1)/2*1024;x.fillStyle=c;x.fillRect(u0,0,u1-u0,1024)}});
 const ripple=add(new T.Mesh(RG,new T.MeshStandardMaterial({map:ripTex,roughness:.95,side:2})));ripple.rotation.x=-PI/2;ripple.position.set(RC[0],.07,RC[2]);ripple.receiveShadow=true;ripple.castShadow=false;
 const rippleAt=t=>{const u=t-tHit;ripple.visible=u>-.02&&u<2.4;if(!ripple.visible)return;const f=VR*Math.max(0,u),A=2.6*Math.exp(-Math.max(0,u)*1.2);
  for(let i=0;i<RP.count;i++){const x=R0[i*3],y=R0[i*3+1],r=Math.hypot(x,y);const d=r-f;let h=A*(Math.exp(-1*(d/2.2)**2)-.5*Math.exp(-1*((d+5.5)/2.4)**2)+.25*Math.exp(-1*((d+11)/2.6)**2));if(u<.12)h-=1.2*(1-u/.12)*Math.exp(-1*(r/2.5)**2);h*=cl((36-r)/5);RP.array[i*3+2]=h}RP.needsUpdate=true;RG.computeVertexNormals()};
 const ripY=(x,z,t)=>{const u=t-tHit;if(u<0||u>2.4)return 0;const r=Math.hypot(x-RC[0],z-RC[2]),d=r-VR*u,A=2.6*Math.exp(-u*1.2);return Math.max(0,A*Math.exp(-1*(d/2.2)**2))};
 // ---------- townies along both pavements
 const TWI=[0,1,3,4,5,6,7,10,11,12];
 const TWP=TWI.map((_,i)=>{const s=i%2?1:-1,k=i>>1;return[s*6.4,[-10,-6.5,-3,1.5,8.5][k]+(s>0?1.2:0)]});
 const TW=TWI.map((ti,i)=>({c:mk(ti),p:TWP[i],ph:i*.7,ry:(TWP[i][0]>0?-1:1)*(PI/2-.55)}));
 // ---------- physics
 const S=new Sim(RAPIER,.75),R=rng(20);
 const park=x=>{const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const gP=park(60),kP=park(75),sP=park(90),dP=park(105),cP=TW.map((_,i)=>park(120+i*12));
 const BALL=S.add(['ball',.45],[0,-50,40],{dens:3,fr:.5,re:.3,groups:0x0004FFFD});BALL.setGravityScale(0,true);
 const CANB=S.add(['box',3.4,1.9,1.7],[0,-60,70],{dens:1.2,fr:.6,groups:0x0004FFFD});CANB.setGravityScale(0,true);
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const tele=(Pp,f,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1],z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const ball_=(p,tg,Tf)=>({x:(tg[0]-p[0])/Tf,y:(tg[1]-p[1])/Tf-.5*W.GRAV*Tf,z:(tg[2]-p[2])/Tf});
 const MZ=[CN[0]-1.8,1.55,CN[2]];const tGh=tFire+(MZ[0]-GP[0]-.9)/34;
 const LK=[-3.4,1.0,8.4];
 // Kevin's path: KA, walks to KB at a5, runs away at "Run"
 const kRunP=t=>{const u=cl((t-tRun)/(tHit+.3-tRun));return[lerp(KB[0],4.8,u),0,lerp(KB[2],4.6,u)]};
 const dist=p=>Math.hypot(p[0]-RC[0],p[2]-RC[2]);
 const kL=(()=>{let t=tHit;for(let i=0;i<20;i++)t=tHit+dist(kRunP(t))/VR;return t})();
 const rv=(p,up)=>{const dx=p[0]-RC[0],dz=p[2]-RC[2],l=Math.hypot(dx,dz)||1,s=3+R()*2.5;return{x:dx/l*s,y:up,z:dz/l*s}};
 const LAUNCH=[...TW.map((w,i)=>({tl:tHit+dist([w.p[0],0,w.p[1]])/VR,go(){const f=[w.p[0],.35,w.p[1]];tele(cP[i],f,rv(f,21+R()*6),{x:(R()-.5)*8,y:(R()-.5)*6,z:(R()-.5)*8})}})),
  {tl:tHit+dist(SP)/VR,go(){const f=[SP[0],.35,SP[2]];tele(sP,f,rv(f,19),{x:5,y:2,z:-3})}},
  {tl:tHit+dist(DP)/VR,go(){const f=[DP[0],.35,DP[2]];tele(dP,f,rv(f,20),{x:-4,y:3,z:5})}},
  {tl:tHit+dist(CN)/VR,go(){CANB.setTranslation({x:CN[0]+.6,y:1.0,z:CN[2]},true);CANB.setGravityScale(1,true);CANB.wakeUp();CANB.setLinvel(rv(CN,16),true);CANB.setAngvel({x:3,y:1,z:-4},true)}},
  {tl:kL,go(){const p=kRunP(kL),f=[p[0],.35,p[2]];tele(kP,f,ball_([f[0],f[1]+2.98,f[2]],LK,1.7),{x:-3,y:2,z:4})}}];
 S.run(TM.dur+.3,t=>{
  if(!S.g1&&t>=tFire){S.g1=1;BALL.setTranslation({x:MZ[0],y:MZ[1],z:MZ[2]},true);BALL.setGravityScale(1,true);BALL.wakeUp();BALL.setLinvel({x:-34,y:3,z:0},true)}
  if(!S.g2&&t>=tGh){S.g2=1;const f=[GP[0],.35,GP[2]];tele(gP,f,ball_([f[0],f[1]+2.98,f[2]],[-7.8,1.0,8.6],TG),{x:2,y:3,z:6})}
  for(const q of LAUNCH)if(!q.done&&t>=q.tl){q.done=1;q.go()}});
 const firstLand=(b,t0)=>{for(let f=Math.ceil(t0*30)+6;f<b.rec.length;f++)if(b.rec[f][1]<1.4)return{t:f/30,p:[b.rec[f][0],0,b.rec[f][2]]};return null};
 for(const[b,t0,v]of[[gP[0],tGh,7],[kP[0],kL,8],[sP[0],tHit,6],[dP[0],tHit,6],...cP.map(c=>[c[0],tHit,6])]){const e=firstLand(b,t0);if(e)PEV.push({...e,v})}
 PEV.push({t:tHit,p:RC,v:9,k:1.8},{t:tHit+.03,p:[RC[0]+1,0,RC[2]-1],v:8,k:1.6});
 // ---------- the Fridge pops out of his hole and lands back in it
 const tF0=tHit+dist([FP[0],0,FP[1]])/VR,tFL=L.c4.start-.25,TF=tFL-tF0;
 const fridgeY=t=>{if(t<tF0||t>=tFL)return 0;const u=t-tF0;return 14*TF*u-14*u*u};
 const fridgeRX=t=>{if(t<tF0||t>=tFL)return 0;const a=L.c3.start-.15,b=L.c3.end+.1;if(t<a)return 2*PI*ss((t-tF0)/(a-tF0));if(t<b)return 0;return -2*PI*ss((t-b)/(tFL-.1-b))};
 PEV.push({t:tF0,p:[FP[0],0,FP[1]],v:7,k:1.2},{t:tFL,p:[FP[0],0,FP[1]],v:6,k:1.1});
 // ---------- helpers
 const C=[K,GM,D,F,BF,GR,SV,...TW.map(w=>w.c)];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;MT.g.visible=false};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 // comic speech bubble over a head
 const bubble=(s,p,k=1,col='#15151c',size=54,dy=-150)=>{if(k<=0)return;const[X0,Y0,z]=scr(p);if(z>1)return;const x=st.x;const X=Math.max(260,Math.min(st.W-260,X0)),Y=Math.max(420,Y0+dy);x.save();x.translate(X,Y);x.scale(k,k);x.font=`900 ${size}px Inter`;const ls=s.split('\n'),w=Math.max(...ls.map(l=>x.measureText(l).width))+60,h=ls.length*size*1.1+40;
  x.beginPath();x.roundRect(-w/2,-h/2,w,h,30);x.moveTo(-26,h/2-2);x.lineTo((X0-X)/k*.25,h/2+58);x.lineTo(26,h/2-2);x.fillStyle='#ffffff';x.strokeStyle='#15151c';x.lineWidth=8;x.fill();x.stroke();x.beginPath();x.roundRect(-w/2+4,-h/2+4,w-8,h-8,26);x.fill();
  x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';ls.forEach((l,i)=>x.fillText(l,0,(i-(ls.length-1)/2)*size*1.1+3));x.restore()};
 const stamp=(s,k,y=1120)=>{if(k<=0)return;const x=st.x;x.save();x.translate(st.W/2,y);x.rotate(-.18);x.scale(k,k);x.font='900 170px Inter';const w=x.measureText(s).width+80;x.lineWidth=18;x.strokeStyle='#e01e2b';x.strokeRect(-w/2,-115,w,230);x.fillStyle='#e01e2b';x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,8);x.restore()};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 // the drum beat: 8 hits a second, alternating hands
 const beat=t=>t<tStop?Math.exp(-1*((t/.125)%1)*6):0;
 // ---------- characters every frame
 const townAt=t=>{TW.forEach((w,i)=>{const c=w.c;c.g.visible=true;const q=LAUNCH[i];
  if(t>=q.tl){c.rag(cP[i].map(b=>play(b,t)));return}
  c.place(w.p[0],ripY(w.p[0],w.p[1],t),w.p[1],w.ry);c.idle(t+w.ph);
  const ears=t<tStop+.2,bk=((t+w.ph)%3.3)<.12?1:0;
  if(ears){aim(c.aL,.55,.85,.05);aim(c.aR,-.55,.85,.05);c.f({blink:bk,mood:'grit',brow:-.6,wide:.2});c.head.rotation.z=.05*sin(t*16+w.ph)}
  else if(t<L.b3.start){c.f({blink:bk,mood:'smile',brow:.3})}
  else if(t<L.c1.start)c.f({blink:bk,look:[.6*Math.sign(-w.p[0]),0],wide:t>=L.b6.start?.8:.2,brow:t>=L.b6.start?1:0});
  else{c.f({wide:1,brow:1,open:.5,look:[.6*Math.sign(-w.p[0]),0]});aim(c.aL,-.3,.9,.3);aim(c.aR,.3,.9,.3)}})};
 const duckAt=t=>{if(t>=LAUNCH[11].tl){const r=play(dP[0],t),q=new T.Quaternion(r[3],r[4],r[5],r[6]),o=V(0,-2.4,0).applyQuaternion(q);D.g.visible=true;D.g.position.set(r[0]+o.x,r[1]+o.y,r[2]+o.z);D.g.quaternion.copy(q);pad.visible=false;return}
  D.place(DP[0],ripY(DP[0],DP[2],t),DP[2],DRY);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2,look:[.2,0]});
  const n=t<tW1?0:t<tW2?1:t<L.h1.start?2:t<L.b3.start?0:t<L.b4.end?0:t<L.b7.end?1:t<L.b8.start?2:3;// greg2 count, then kevin's
  const show=t<L.h1.end+.3||t>=L.b4.end-.05&&t<L.c1.start;pad.visible=show;padN.forEach((s,i)=>s.visible=i==(t>=L.b8.end?3:n));
  if(show){aim(D.aR,.42,1,.12);const fl=[tW1,tW2,L.b4.end,L.b7.end,L.b8.end].some(x=>t>x&&t<x+.18);if(fl)pad.rotation.y=PI*2*cl((t-[tW1,tW2,L.b4.end,L.b7.end,L.b8.end].find(x=>t>x&&t<x+.18))/.18);else pad.rotation.y=0}};
 const babyAt=t=>{BF.place(BK[0],0,BK[2],BRY,.62);BF.g.visible=true;
  const b=t/.125,ph=b%1,hand=Math.floor(b)%2,hit=Math.exp(-ph*7);
  sticks.forEach(s=>s.visible=t<tDrop);looseSticks.visible=t>=tDrop;
  if(t<tStop){// drumming like crazy
   const up=V(0,.9,.45),dnR=[V(.35,-.35,1),V(.75,-.05,.6)][Math.floor(b/4)%2],dnL=[V(-.2,-.4,1),V(.15,-.35,1),V(-.7,-.1,.7)][Math.floor(b/2)%3];
   const kr=hand?1-ph:ph*.3,kl=hand?ph*.3:1-ph;const dr=up.clone().lerp(dnR,ss(kr*1.2)),dl=up.clone().lerp(dnL,ss(kl*1.2));aim(BF.aR,dr.x,dr.y,dr.z);aim(BF.aL,dl.x,dl.y,dl.z);
   BF.body.position.y=.12*Math.abs(sin(t*PI*4));BF.body.rotation.z=.06*sin(t*PI*4);BF.f({mood:'smile',open:.55+.3*hit,wide:.8,brow:.6,blink:0,look:[.3*sin(t*3),0]});
   bass.scale.setScalar(1+.06*(Math.floor(b)%4==0?hit:0));snare.scale.setScalar(1+.08*(hand?hit:0));tom1.scale.setScalar(1+.07*(!hand?hit:0));cymG.rotation.z=.3+.25*sin(t*14)*hit;return}
  bass.scale.setScalar(1);snare.scale.setScalar(1);tom1.scale.setScalar(1);cymG.rotation.z=.3+.3*Math.exp(-1*(t-tStop)*3)*sin((t-tStop)*14);
  if(t<L.b3.start){aim(BF.aR,.1,-1,.05);aim(BF.aL,-.1,-1,.05);BF.f({mood:'flat',brow:-.8,look:[.5,-.3],open:m('b1',t)});return}// sulking
  if(t<L.c1.start){aim(BF.aR,.15,-1,.25);aim(BF.aL,-.15,-1,.25);BF.f({mood:'smile',brow:-.5,look:[.8,0],open:m('b3',t)+m('b6',t),wide:t>=L.b8.start?.6:0});BF.body.rotation.x=.08;return}
  // c1 onwards: the lampposts
  BF.f({mood:'smile',brow:-.9,open:.5+.4*m('c2',t),wide:.9,look:[0,.2]});
  if(t<tPull1){aim(BF.aL,-.5,.4,.8);aim(BF.aR,.5,.4,.8);return}
  const a=t>=tHit-.18?(t<tHit?ss((t-tHit+.18)/.18):1):0;
  const wind=t>=L.c2.end-.2&&t<tHit-.18?ss((t-L.c2.end+.2)/(tHit-.18-L.c2.end+.2)):0;
  const dUp=V(0,1,.12+.0).lerp(V(0,.8,-.6),wind),dDn=V(0,-.35,1);const d=dUp.clone().lerp(dDn,a);aim(BF.aL,d.x-.12,d.y,d.z);aim(BF.aR,d.x+.12,d.y,d.z);if(t<tPull2)aim(BF.aR,.5,.4,.8)};
 const postAt=t=>{BF.g.updateMatrixWorld(true);const hands=[BF.aL,BF.aR].map(a=>a.localToWorld(V(0,-1.25,0)));
  LP.forEach((p,i)=>{p.visible=true;const tp=[tPull1,tPull2][i],h=LPH[i];
   if(t<tp){p.position.set(h[0],ripY(h[0],h[2],t),h[2]);p.rotation.set(0,BRY,0);return}
   const u=cl((t-tp)/.35);const lift=Math.sin(PI*Math.min(1,u))*1.4;
   const hp=hands[i].clone().add(V(0,-.6,0));
   if(u<1){p.position.set(lerp(h[0],hp.x,ss(u)),lerp(0,hp.y,ss(u))+lift,lerp(h[2],hp.z,ss(u)));p.rotation.set(-.4*sin(PI*u),BRY,(i?-1:1)*.3*sin(PI*u));return}
   p.position.copy(hp);let th=0,rz=0;
   for(let n=0;n<4;n++){const w=word('c2',n);if(t>w-.12&&t<w+.15)rz=(i?1:-1)*.22*sin(PI*cl((t-w+.12)/.27))}
   if(t>=L.c2.end-.2&&t<tHit-.18)th=-.45*ss((t-L.c2.end+.2)/(tHit-.18-L.c2.end+.2));
   if(t>=tHit-.18)th=t<tHit?lerp(-.45,1.86,((t-tHit+.18)/.18)**2):1.86+.06*Math.exp(-1*(t-tHit)*5)*sin((t-tHit)*30);
   p.rotation.set(th,BRY,rz)})};
 const kevAt=t=>{K.g.visible=true;
  if(t<L.a2.start-.2){K.g.visible=false;return}
  if(t<L.a5.start){K.place(KA[0],0,KA[2],-.35);K.idle(t);if(t<L.a4.start){aim(K.aL,.55,.85,.05);aim(K.aR,-.55,.85,.05)}return}
  if(t<L.a5.start+.45){const u=ss((t-L.a5.start)/.45);K.place(lerp(KA[0],KB[0],u),0,lerp(KA[2],KB[2],u),lerp(-.35,KBRY,u));K.run(t,3,.8);return}
  if(t<tRun){K.place(KB[0],ripY(KB[0],KB[2],t),KB[2],KBRY);K.idle(t);return}
  if(t<kL){const p=kRunP(t);K.place(p[0],ripY(p[0],p[2],t),p[2],.7);K.run(t,3.2,1,1);K.f({wide:1,brow:1,open:.7});return}
  if(t<L.c6.start-.02){K.rag(kP.map(b=>play(b,t)));return}
  const r=play(kP[0],L.c6.start);K.place(r[0],-1.55,r[2],.55);K.lL.rotation.x=-1.45;K.lR.rotation.x=-1.45;K.lL.rotation.z=-.15;K.lR.rotation.z=.15};
 const greg=t=>{GR.g.visible=true;if(t>=tGh){GR.rag(gP.map(b=>play(b,t)));return}GR.place(GP[0],0,GP[2],PI/2-.75);GR.idle(t);
  const cup=(t>tW1-.1&&t<tW1+.7)||(t>tW2-.1&&t<tW2+.8);if(cup){aim(GR.aR,.1,.75,-.6);GR.head.rotation.z=-.15}
  if(t>tYes-.05){GR.head.rotation.x=.25*Math.abs(sin((t-tYes)*12));GR.f({mood:'smile',brow:.4})}else GR.f({mood:'flat',brow:cup?1:0,look:[.6,0],wide:cup?.5:0})};
 const steve=t=>{SV.g.visible=true;if(t>=LAUNCH[10].tl){SV.rag(sP.map(b=>play(b,t)));return}SV.place(SP[0],ripY(SP[0],SP[2],t),SP[2],-(PI/2-.75));SV.idle(t);
  if(t<L.h1.end+.3){const q=[0,tW1+.2,tW2+.2,tQ3].some(x=>t>x&&t<x+.9);if(q)SV.talk(t,.6);aim(SV.aR,-.6,.2,.6);SV.f({mood:'smile',open:q?.5+.3*sin(t*20):0,look:[-.6,0]})}else SV.f({mood:'flat',look:[-.6,0]})};
 const cannonAt=t=>{cannon.visible=true;if(t>=LAUNCH[12].tl){const r=play(CANB,t);put(cannon,r);cannon.translateY(-.95);cannon.translateX(-.6);return}const rc=t>=tFire?.7*Math.exp(-1*(t-tFire)*2)*(1-Math.exp(-1*(t-tFire)*40)):0;cannon.position.set(CN[0]+rc+(t>=tFire+1?.6*0:0),ripY(CN[0],CN[2],t),CN[2]);cannon.rotation.set(0,0,0);
  cball.visible=t>=tFire;if(cball.visible)put(cball,play(BALL,t));
  smoke.visible=t>=tFire&&t<tFire+2.2;if(smoke.visible){const u=t-tFire;smoke.children.forEach((b,i)=>{const a=i/14*PI*2,s=1+u*3;b.position.set(MZ[0]-u*2.2*(1+.4*sin(i))+cos(a)*.6*s*.4,MZ[1]+sin(a)*.5*s*.4+u*.8,MZ[2]+sin(i*1.7)*.8*s*.3);b.scale.setScalar((.5+.5*sin(i*2.3)**2)*(1+u*1.4)*(1-u/2.2))})}};
 // ---------- the world in every shot
 const world=(t,sy=0)=>{street.visible=true;st.light('day',0,0);st.s.fog=new T.Fog(0xe4f2ff,120,300);snowAt(t,sy);
  ON.forEach(o=>o.visible=true);
  MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});MT.snore?.(t);
  for(const s of SHOPS){s.updateMatrixWorld();const p=s.getWorldPosition(V());const u=t-tHit-Math.hypot(p.x-RC[0],p.z-RC[2])/VR;s.scale.y=u>0&&u<.8?1+.18*Math.exp(-u*4)*sin(u*18):1}
  puffAt(t);rippleAt(t);
  townAt(t);duckAt(t);babyAt(t);postAt(t);greg(t);steve(t);cannonAt(t);
  // the Fridge in his hole: bounces with every drum hit, then pops out
  const fy=fridgeY(t);F.place(FP[0],-2.9+fy+.18*beat(t)+(fy>0?2.9:0),FP[1],FRY);if(fy>0)F.body.position.y=-2.9;F.g.rotation.x=fridgeRX(t);F.idle(t);F.f({mood:'flat',brow:.8,wide:.2,blink:(t%4.1)<.12?1:0});
  if(fy>0){aim(F.aL,-.4,1,.2);aim(F.aR,.4,1,.2)}
  // Grandma watches, unbothered
  if(t>=L.a2.start)GM.place(GMP[0],0,GMP[2],-.74);GM.idle(t);GM.f({mood:'smile',brow:-.3,blink:(t%3.7)<.12?1:0});if(t<tStop){aim(GM.aL,.2,-.3,1);aim(GM.aR,-.2,-.3,1)}
  kevAt(t)};
 // camera occlusion: hide characters between the camera and the target
 const cpos=c=>c!==D&&c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c)||c===F||c===BF)continue;const p=cpos(c);if(p.distanceTo(A)<3.2){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.4)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const hideNear=(p,r)=>{for(const c of C)if(c.g.visible&&cpos(c).distanceTo(V(...p))<r)c.g.visible=false};
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const pk=(t,w)=>t>w&&t<w+.22?.05:0;
 // standard cameras
 const KCU=(t,d=0)=>look([-3.9+d*.6,4.75,.3-d*.25],[KB[0],4.4,KB[2]],36,0,t,[K]);
 const BCU=(t,d=0,sh=0)=>{const b=V(BK[0],3.1,BK[2]);look([1.0-d*.2,3.9,1.6-d*.7],[b.x,b.y,b.z],36,sh,t,[BF])};
 const DCU=t=>look([0,4.7,1.9],[DP[0],4.3,DP[2]],36,0,t,[D]);
 const FCU=(t,d=0,sh=0)=>{for(const c of[GR,...TW.map(w=>w.c)]){const p=cpos(c);if(p.x<-2.5)c.g.visible=false}look([FP[0]+3.1-d*.4,3.7,FP[1]+8.6-d*1.1],[FP[0],2.0+.18*beat(t),FP[1]],36,sh,t,[F])};
 const TWO=(t,k=0)=>look([lerp(-.4,0,k),5.6,lerp(10.5,9.5,k)],[1.0,3.3,-2.6],44,0,t,[K,BF,D]);
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/3.6));look([lerp(1.3,1.1,k),lerp(6.0,5.7,k),lerp(23,21.5,k)],[1.1,3.3,1.5],44,0,t,[GR,SV]);
  ov.push(()=>{const gh=[GP[0],6.2,GP[2]],sh=[SP[0],6.2,SP[2]],pz=x=>back(cl((t-x)/.14));
   if(t<tW1)bubble('CAN I TEST MY\nCANNON ON YOU?',sh,pz(.12),'#15151c',46);
   else if(t<tW2)bubble('CANNON!\nON YOU?!',sh,pz(tW1+.25),'#15151c',52);
   else if(t>tQ3-.1)bubble('...OKAY?',sh,pz(tQ3),'#15151c',56);
   if(t>tW1-.05&&t<tW1+.9)bubble('WHAT?',gh,pz(tW1-.05),'#d11f33',60);
   if(t>tW2-.05&&t<tQ3-.1)bubble('WHAT?!',gh,pz(tW2-.05),'#d11f33',64);
   if(t>tYes-.05)bubble('...YEAH!',gh,pz(tYes-.05),'#1f9a55',62);
   lab('(DRUMS)',[-1,5.6,-5],34,'#ffffff')})},
 h1(t){world(t);const r=play(gP[0],t),a=t-L.h1.start;const k=ss(cl(a/1.0));look([lerp(1.1,-1.5,k),lerp(5.7,5.3,k),lerp(21.5,20,k)],[lerp(0,r[0]*.8,k),3.0,lerp(1.5,r[2]*.6,k)],46,a<.35?.12:0,t,[GR]);
  ov.push(()=>{if(t>=tFire)lab('GREG2 (SAID YES)',[r[0],r[1]+2.6,r[2]],38,'#ffffff');if(t>=tFire&&t<tFire+.6)big('BOOM!','#ffd92e',back((t-tFire)/.12),620,-.1,160)})},
 a2(t){world(t);const cut=word('a2',7)-.05;
  if(t<cut){BCU(t,ss(cl((t-L.a2.start)/1.5)));ov.push(()=>{lab('BABY FRIDGE',[BK[0],5.0,BK[2]],40,'#7ef0b0')})}
  else{kF(t,'a2',{wide:.8,brow:1,mood:'grit'});look([7.6,5.4,10.5],[1.2,3.2,-2.6],44,0,t,[K,BF]);ov.push(()=>lab('(FOR 60 HOURS)',[BK[0],5.2,BK[2]],40,'#ff5a4d'))}},
 a3(t){world(t);F.f({open:m('a3',t),mood:'flat',brow:1,wide:.3,look:[.3,0],blink:0});const k=ss(cl((t-L.a3.start)/3));FCU(t,k);
  ov.push(()=>{if(t>word('a3',7))lab('(STILL)',[FP[0],.6,FP[1]+1.5],40,'#ffffff')})},
 a4(t){world(t);kF(t,'a4',{wide:.2,brow:.3,mood:'smile',look:[0,0]});bob(K,'a4',t,.04);if(t>word('a4',5)){aim(K.aR,-.15,1,.2);K.aR.rotation.z+=0}const k=ss(cl((t-L.a4.start)/2.6));look([lerp(1.3,1.6,k),4.75,lerp(8.2,7.4,k)],[KA[0],4.35,KA[2]],36,0,t,[K]);
  ov.push(()=>{if(t>word('a4',7))lab('THE PLAN',[KA[0]+1.6,6.5,KA[2]],44,'#7ef0b0')})},
 a5(t){world(t);if(t<L.a5.start+.45){TWO(t);return}kF(t,'a5',{wide:.4,brow:.6,look:[-.5,0]});aim(K.aL,.25,.75,1);aim(K.aR,-.25,.75,1);bob(K,'a5',t,.05);KCU(t)},
 a6(t){world(t);BF.f({open:m('a6',t),mood:'flat',brow:1,wide:.4,look:[.7,0]});BCU(t,.5)},
 a7(t){world(t);kF(t,'a7',{wide:.8,brow:1,look:[-.5,0]});aim(K.aL,.25,.75,1);aim(K.aR,-.25,.75,1);bob(K,'a7',t,.08);KCU(t,.4)},
 a8(t){world(t);BF.f({open:m('a8',t),mood:'flat',brow:1,wide:.8,look:[.7,0]});BCU(t,.8)},
 a9(t){world(t);kF(t,'a9',{wide:.2,brow:-.6,mood:'smile',look:[-.5,0]});bob(K,'a9',t,.04);aim(K.aR,.25,.2,1);KCU(t,.6);ov.push(()=>{lab('BABY: 0 WHATS LEFT',[KB[0]-2.4,2.2,KB[2]],40,'#ffd92e')})},
 b1(t){world(t);BCU(t,.6);ov.push(()=>{if(t>=tStop&&t<tStop+.5)big('...','#ffffff',1,1080,0,120)})},
 b2(t){world(t);kF(t,'b2',{mood:'smile',blink:1,brow:.4});aim(K.aL,-.9,.3,.2);aim(K.aR,.9,.3,.2);bob(K,'b2',t,.03);K.head.rotation.x=-.12;
  const k=ss(cl((t-L.b2.start)/1.4));look([lerp(-3.6,-3.0,k),4.8,lerp(.6,-.1,k)],[KB[0],4.4,KB[2]],38,0,t,[K]);ov.push(()=>{lab('SILENCE',[KB[0]+.6,6.9,KB[2]],44,'#7ef0b0');lab('(EEEEEEEEEE)',[KB[0]-1.6,5.3,KB[2]+.4],34,'#cfd6e6')})},
 b3(t){world(t);BCU(t,.3);ov.push(()=>{if(t>word('b3',5))lab('(SAID CLEARLY)',[BK[0]+.4,1.3,BK[2]+1.6],36,'#ffffff')})},
 b4(t){world(t);kF(t,'b4',{wide:.5,brow:1,look:[-.5,0]});aim(K.aR,-.2,.95,-.25);K.head.rotation.z=.15;bob(K,'b4',t,.03);KCU(t,.3);ov.push(()=>lab('(EEEEEEEEEE)',[KB[0]-1.6,5.4,KB[2]+.4],34,'#cfd6e6'))},
 b5(t){world(t);dF(t,'b5',{look:[.3,0]});D.body.position.y=.05*m('b5',t);DCU(t);ov.push(()=>{if(t>word('b5',3))lab('KEVIN: 1 WHAT LEFT',[DP[0]-.6,1.6,DP[2]+1],40,'#ffd92e')})},
 b6(t){world(t);const k=ss(cl((t-L.b6.start)/.8));BCU(t,.3+k*.9);ov.push(()=>{if(t>word('b6',4))lab('THE WHOLE STREET',[BK[0]+.4,1.2,BK[2]+1.8],48,'#ff5a4d')})},
 b7(t){world(t);kF(t,'b7',{wide:1,brow:1,look:[-.5,0]});aim(K.aL,.3,.95,.2);aim(K.aR,-.3,.95,.2);bob(K,'b7',t,.05);KCU(t,.8);ov.push(()=>lab('(EEEEEEEEEE)',[KB[0]-1.6,5.6,KB[2]+.4],34,'#cfd6e6'))},
 b8(t){world(t);kF(t,'b8',{mood:'smile',wide:.3,brow:.2,look:[-.4,0]});const n=t-L.b8.start;K.head.rotation.x=.22*Math.abs(sin(n*9));aim(K.aR,.25,-.9,.3);bob(K,'b8',t,.05);
  const k=ss(cl(n/1.1));look([lerp(-3.6,-2.8,k),4.8,lerp(.4,-.4,k)],[KB[0],4.45,KB[2]],38,0,t,[K]);ov.push(()=>{if(t>word('b8',1))lab('(HEARD NOTHING)',[KB[0]-1.4,1.8,KB[2]+.6],40,'#ffffff')})},
 h2(t){world(t);K.f({mood:'smile',wide:.3,look:[-.4,0]});aim(K.aR,.25,-.9,.3);const a=t-L.h2.start;look([-1.6,5.6,4.6],[3.6,4.0,-1.8],46,a<.3?.06:0,t,[K,D]);
  ov.push(()=>{stamp('BINDING',back(cl(a/.12)))})},
 c1(t){world(t);const cut=word('c1',3)-.08;
  if(t<cut){F.f({open:m('c1',t),mood:'flat',brow:1.2,wide:.2,look:[.4,0]});FCU(t,.6)}
  else{F.f({open:m('c1',t),mood:'flat',brow:1.2,wide:.6});const k=ss(cl((t-cut)/1.6));look([lerp(-5.6,-6.2,k),lerp(5.8,6.4,k),lerp(7.0,8.6,k)],[BK[0]+.6,3.2,BK[2]+1],44,0,t,[BF]);
   ov.push(()=>{if(t>tPull1)lab('DRUMSTICKS:\n2 LAMPPOSTS',[BK[0]-2,7.4,BK[2]],40,'#ffd92e');if(t>=tRun)lab('KEVIN (RUNNING)',[K.g.position.x,6.4,K.g.position.z],36,'#ffffff')})}},
 c2(t){world(t);
  if(t<tHit-.3){BCU(t,-.6);ov.push(()=>{const n=L.c2.words.filter(w=>t>=w[1]).length;if(n>0)big(['ONE','TWO','THREE','FOUR!'][n-1],'#ffd92e',back((t-word('c2',n-1))/.12),640,-.1,140)})}
  else{const a=t-tHit,k=ss(cl(a/1.4));st.look([lerp(10,13,k),lerp(11,15,k),lerp(23,27,k)],[lerp(0,0,k),lerp(2,3.2,k),lerp(-1,-1,k)],50,0,a>0&&a<1?.25*Math.exp(-a*3):0,t);
   ov.push(()=>{if(a>0&&a<.7)big('BOOM!','#ffd92e',back(a/.12),620,-.1,170);if(a>.3)lab('THE STREET (A DRUM)',[RC[0],1.0,RC[2]+6],44,'#ff5a4d');if(a>.4)lab('GRANDMA (UNBOTHERED)',[GMP[0],6.0,GMP[2]],34,'#ff9ad5')})}},
 c3(t){world(t,fridgeY(t));const fy=fridgeY(t)-2.9;F.f({open:m('c3',t),mood:'smile',wide:1,brow:1});const k=ss(cl((t-L.c3.start)/1.4));
  st.look([FP[0]+5.2,fy+3.2,FP[1]+10.5],[FP[0],fy+4.6,FP[1]],lerp(40,44,k),0,0,t);ov.push(()=>{lab('MR. FRIDGE',[FP[0],fy+7.6,FP[1]],40,'#7fd3ff');lab('(OUT OF THE HOLE)',[FP[0],fy+.6,FP[1]],34,'#ffffff')})},
 c4(t){world(t);F.f({open:m('c4',t),mood:'flat',brow:.4,wide:0,look:[0,-.3]});FCU(t,.2,t<L.c4.start+.15?.06:0);ov.push(()=>{lab('(STUCK AGAIN)',[FP[0],.6,FP[1]+1.5],40,'#ffffff')})},
 c5(t){world(t);GM.f({open:m('c5',t),mood:'smile',brow:-.4,wide:.3,look:[-.3,-.4]});bob(GM,'c5',t);GM.body.rotation.x=.12;const k=ss(cl((t-L.c5.start)/1.3));
  look([lerp(-5.2,-4.8,k),4.7,lerp(10.6,10.0,k)],[GMP[0],4.3,GMP[2]],38,0,t,[GM])},
 c6(t){world(t);kF(t,'c6',{wide:.6,brow:1,look:[.3,.1]});aim(K.aR,-.2,.95,-.25);K.head.rotation.z=.15;const p=K.g.position;
  look([p.x+3.2,3.1,p.z+5.0],[p.x,2.5,p.z],38,0,t,[K]);ov.push(()=>{lab('(EEEEEEEEEE)',[p.x-1.4,4.4,p.z],34,'#cfd6e6');const s=t*6;for(let i=0;i<3;i++){const a=s+i*2.1;lab('★',[p.x+1.0*cos(a),3.9+.15*sin(a*2),p.z+1.0*sin(a)],46,'#ffd92e')}})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const left=t=>{if(t<tYes)return['GREG2\'S WHATS',t<tW1?'2':t<tW2?'1':'0',t<tW2?Y:R_];if(t<tFire)return['GREG2 SAID','YES',G_];if(t<L.a2.start)return['GREG2 IS','AIRBORNE',R_];
  if(t<L.a6.end)return['BABY\'S WHATS','2',Y];if(t<L.a8.end)return['BABY\'S WHATS','1',Y];if(t<L.b1.start)return['BABY\'S WHATS','0',R_];if(t<L.b3.start)return['BABY SAID','YES',G_];
  if(t<L.b4.end)return['KEVIN\'S WHATS','2',Y];if(t<L.b7.end)return['KEVIN\'S WHATS','1',Y];if(t<L.b8.start)return['KEVIN\'S WHATS','0',R_];if(t<L.c1.start)return['KEVIN SAID','YES',R_];
  if(t<kL)return['KEVIN IS','DOOMED',R_];if(t<L.c5.start)return['KEVIN IS','AIRBORNE',R_];if(t<L.c6.end)return['KEVIN\'S WHATS','2',Y];return['KEVIN\'S WHATS','1',Y]};
 const right=t=>{if(t<tFire)return['STEVE ASKED','CANNON?',Y];if(t<L.a2.start)return['STEVE ASKED','CANNON!',R_];if(t<L.a5.start)return['DRUMMING FOR',(60+Math.floor((t-L.a2.start)*2)/10).toFixed(1)+' HRS',R_];
  if(t<L.b1.start)return['KEVIN\'S PLAN','WORKING',G_];if(t<L.b2.start)return['DRUMS','OFF',G_];if(t<L.b3.start)return['KEVIN HEARS','3%',R_];if(t<L.b6.start)return['BABY ASKED','BIGGER?',Y];if(t<L.b8.start)return['BABY ASKED','STREET?',R_];
  if(t<L.c1.start)return['KEVIN HEARD','NOTHING',R_];if(t<L.c2.start)return['HIS DAD SAYS','RUN',R_];if(t<tHit){const n=L.c2.words.filter(w=>t>=w[1]).length;return['COUNT-IN',n?String(n):'...',Y]}
  if(t<L.c3.start)return['THE STREET IS','A DRUM',R_];if(t<L.c4.start-.25)return['MR. FRIDGE IS','FREE!',G_];if(t<L.c5.start)return['MR. FRIDGE IS','STUCK',R_];return['KEVIN HEARS','0%',R_]};
 const chg=[tW1,tW2,tYes,tFire,L.a2.start,L.a5.start,L.a6.end,L.a8.end,L.b1.start,L.b3.start,L.b4.end,L.b7.end,L.b8.start,L.c1.start,tHit,L.c3.start,L.c4.start-.25,L.c5.start,L.c6.end];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500}[id]||1420;st.captions(TM,t)}}
