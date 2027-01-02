import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town34: In this town, when somebody yells "the floor is lava", the floor IS lava (touch it and it FWOOMPs you into the air, butt on fire).
// Frame 1: the whole town perched on cars, crates, a couch and a bin over a glowing street; Greg2 misses a hop, FWOOMP (physics A, he
// popcorns for the rest of the video). HUSS (the town's "toasted!" chant). Kevin: first day delivering pizza, thirty seconds or it's free.
// Grandma (the customer) waves from across the street, standing ON the lava in fluffy slippers (planted, steaming, nobody notices).
// Baby Fridge, standing on his dad's head (Mr. Fridge is still stuck in his hole, town14): "The floor is LAVA!" "It's been lava for six
// hours!" Mr. Fridge: "I'm a fridge. In a hole. In lava." Kevin hops: couch, Linda's bin (she pops up: "That's my fucking HOUSE!"), the
// duck's head ("You're standing on a police officer."). Bribe: "Say it's NOT lava and you get pizza!" "The floor is NOT lava!" The whole
// town jumps down, "It's OVER!" Kevin runs: "Finally! Who even yells 'the floor is lava'?" It counts. "You just said it, Kevin." Hot feet.
// "Oh, fuck." HUSS x4: FWOOMP, the whole town (physics B) and the pizza fly, Kevin lands in Linda's bin. Grandma catches the pizza on the
// lava: "Thank you, sweetie!" "How are you ON the floor?!" "Fluffy slippers, sweetie." Duck: "Thirty-one seconds. It's free." Kevin:
// "Seriously. Who even yells 'the floor is...'" (hands over his mouth) (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const wi=(id,re)=>{const i=L[id].words.findIndex(w=>re.test(w[0]));return i<0?L[id].words.length-1:i};
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- layout (street along z, the camera mostly on +z looking -z; Kevin crosses along x)
 const BENCH=[-6.6,1.0,3.0],COUCH=[-3.2,1.33,3.1],BIN=[.4,2.96,3.0];
 const HYD=[3.8,0,3.4],HY=1.2,DRY=-.3;// the duck on a fire hydrant
 const GP=[7.2,0,1.0],GRY=-PI/2+1.1;// Grandma, across the street, on the lava
 const FP=[-4.2,0,-4.4],FRY=.3;// Mr. Fridge's hole, Baby Fridge on his head
 const KG1=[5.0,0,4.1],KG2=[5.9,0,3.7];// Kevin jumps down, runs
 const GC1=[-5.6,1.4,-1.2],GC2=[-2.0,1.4,-2.0],GLAND=[-3.7,0,-1.6];// Greg2's crates and where he touches the floor
 const LG=[-1.5,0,4.6];// Linda jumps out of the bin
 // townies: perch [x,y,z], ground spot [x,z]
 const TP=[[[-7.0,2.1,-9.7],[-5.2,-6.0]],[[-7.0,1.4,-7.6],[-8.0,-5.2]],[[5.8,2.1,-11.7],[4.0,-7.8]],[[5.8,1.4,-9.6],[7.4,-7.0]],[[-2.4,1.4,-10.5],[-2.6,-8.2]],
  [[1.6,1.4,-8.2],[1.2,-5.8]],[[8.2,1.4,-4.5],[8.0,-2.4]],[[-.8,2.1,-16.2],[-3.6,-13.0]],[[-.8,1.4,-14.1],[.8,-11.6]],[[-9.0,1.4,-2.0],[-8.6,.3]]];
 // ---------- timeline
 const tA=word('a1',12)-.05;// Greg2 touches the floor
 const tCount=word('a2',wi('a2',/Thirty/)),tEnd=L.c9.start;// the 30 s countdown (scaled so it runs out when the duck checks)
 const tH1=word('b2',1),tH2=word('b2',2),tH3=word('b4',wi('b4',/DUCK/))-.05,HD=.42;// Kevin's hops
 const tLi=L.b3.start-.12;// Linda pops up under the lid
 const tOff=L.c1.end-.12;// the floor is not lava
 const tDown=L.c2.start-.05;// everybody jumps down
 const tRe=word('c3',wi('c3',/lava/i))+.05;// "...the floor is lava" again
 const tB=L.h2.hits[0]-.02,tKL=tB+1.25;// FWOOMP, Kevin lands in the bin
 const tCatch=L.c6.start+.08;// Grandma catches the pizza
 const tMouth=word('c10',L.c10.words.length-1)+.12;// hands over his mouth
 const lavaK=t=>t<tOff?1:t<tOff+.45?1-(t-tOff)/.45:t<tRe?0:t<tRe+.2?(t-tRe)/.2:1;
 const lavaOn=t=>lavaK(t)>.5;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 {const s=sign('PIZZA GUY\n(DAY 1)',1.5,.75,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:84});s.position.set(0,.42,.52);K.tor.add(s)}
 W.pillowFeet(GM,-1.8,0xffa8d8,1.18);for(const l of[GM.lL,GM.lR])l.add(at(ball(.3,0xffffff),0,-1.35,1.1));// fluffy slippers with pom-poms
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8),LI=mk(2);const TW=[0,1,3,4,5,6,7,9,10,11].map(mk);
 // Mr. Fridge: no door (town13), stuck in his hole (town14)
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});F.body.add(at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82));
 // the duck: LAVA POLICE, with a stopwatch
 {const s=sign('LAVA\nPOLICE',1.5,.7,{bg:'#ff7a1a',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,2.5,.67);D.body.add(s)}
 const watch=G(at(cyl(.38,.38,.18,0xd0d4dc,20,{metalness:.5,roughness:.3}),0,0,0,PI/2,0,0),at(cyl(.31,.31,.02,0xffffff,20),0,0,.1,PI/2,0,0),at(box(.05,.26,.02,0x15151c,.01),0,.1,.12),at(cyl(.07,.07,.15,0xd0d4dc,8),0,.45,0));watch.visible=false;D.aL.add(watch);watch.position.set(0,-1.85,.35);
 // butt flames for anyone who touches the lava
 const FLM=new T.MeshBasicMaterial({color:0xff7a1a}),FLM2=new T.MeshBasicMaterial({color:0xffe14d});
 const flame=c=>{const g=G();const a=new T.Mesh(new T.ConeGeometry(.55,1.5,10),FLM),b=new T.Mesh(new T.ConeGeometry(.3,.9,10),FLM2);a.position.y=.75;b.position.y=.5;g.add(a,b);g.position.set(0,-.75,-.55);g.rotation.x=-2.3;g.visible=false;c.tor.add(g);c.fl=g;return g};
 [K,GR,LI,...TW].forEach(flame);
 // ---------- props
 const bench=on(G(at(box(3.0,.2,1.1,0x9c6a3a,.05),0,.9,0),at(box(3.0,.8,.18,0x9c6a3a,.05),0,1.5,-.5),...[-1.3,1.3].map(x=>at(box(.18,.8,1.0,0x2a2f3c,.03),x,.4,0))));bench.position.set(BENCH[0],0,BENCH[2]);
 const couch=on(G(at(box(3.3,.8,1.5,0xb5453c,.2),0,.75,0),at(box(3.3,1.3,.45,0xa13a32,.2),0,1.45,-.55),at(box(.45,1.0,1.5,0xa13a32,.2),-1.5,1.1,0),at(box(.45,1.0,1.5,0xa13a32,.2),1.5,1.1,0),at(box(1.5,.25,1.2,0xc9524a,.1),-.75,1.2,.1),at(box(1.5,.25,1.2,0xc9524a,.1),.75,1.2,.1)));couch.position.set(COUCH[0],0,COUCH[2]);
 const bin=on(G(at(cyl(1.15,1.0,2.9,0x6a7180,20,{metalness:.2,roughness:.5}),0,1.45,0)));bin.position.set(BIN[0],0,BIN[2]);
 const lid=on(G(at(cyl(1.22,1.22,.14,0x4f5562,20),0,0,0),at(box(.5,.18,.2,0x3b4252,.05),0,.14,0)));
 {const s=on(sign('LINDA\'S\nHOUSE',1.2,.6,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:90}));s.position.set(BIN[0],1.5,BIN[2]+1.13)}
 const hyd=on(G(at(cyl(.45,.5,1.0,0xd8352a,16),0,.5,0),at(ball(.46,0xd8352a),0,1.0,0),at(cyl(.2,.2,.4,0xd8352a,10),.55,.6,0,0,0,PI/2),at(cyl(.2,.2,.4,0xd8352a,10),-.55,.6,0,0,0,PI/2)));hyd.position.set(HYD[0],0,HYD[2]);
 const crate=(x,z,h=1.4)=>{const c=on(G(at(box(1.9,h,1.9,0xb07a44,.05),0,h/2,0)));for(const s of[-1,1])c.add(at(box(1.92,.2,.2,0x8a5a2e,.02),0,h/2,s*.86),at(box(.2,.2,1.92,0x8a5a2e,.02),s*.86,h/2,0));c.position.set(x,0,z);return c};
 for(const[x,z]of[[GC1[0],GC1[2]],[GC2[0],GC2[2]],[-2.4,-10.5],[1.6,-8.2],[8.2,-4.5],[-9.0,-2.0]])crate(x,z);
 for(const[x,z,c]of[[-7.0,-9.5,0x3a7bd5],[5.8,-11.5,0xf2b92c],[-.8,-16.0,0x1fb36b]]){const k=on(W.car(c));k.position.set(x,0,z)}
 // the pizza box (lid hinged at the back)
 const pzTop=canvasTex(256,256,x=>{x.fillStyle='#e8c48a';x.fillRect(0,0,256,256);x.strokeStyle='#d11f33';x.lineWidth=14;x.strokeRect(14,14,228,228);x.fillStyle='#d11f33';x.font='900 64px Inter';x.textAlign='center';x.fillText('PIZZA',128,118);x.font='900 30px Inter';x.fillText('HOT! FAST!',128,166);x.fillText('(30 SEC)',128,204)});
 const pzSide=canvasTex(512,64,x=>{x.fillStyle='#e8c48a';x.fillRect(0,0,512,64);x.fillStyle='#15151c';x.font='900 40px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('FOR: GRANDMA',256,34)});
 const pz=add(G());{const base=at(box(1.8,.18,1.8,0xe8c48a,.03),0,.09,0);const sd=new T.Mesh(new T.PlaneGeometry(1.8,.22),new T.MeshStandardMaterial({map:pzSide}));sd.position.set(0,.12,.91);
  const pie=G(at(cyl(.8,.8,.07,0xf2b450,24),0,.2,0),at(cyl(.7,.7,.02,0xd8352a,24),0,.24,0),at(cyl(.66,.66,.02,0xffd86a,24),0,.255,0));for(const[a,r]of[[0,.35],[1.3,.45],[2.5,.3],[3.8,.5],[5.0,.4],[5.9,.15]])pie.add(at(cyl(.11,.11,.03,0xb0302a,12),cos(a)*r,.27,sin(a)*r));
  const lh=G();lh.position.set(0,.2,-.9);const lt=at(box(1.8,.05,1.8,0xe8c48a,.02),0,0,.9);const lp=new T.Mesh(new T.PlaneGeometry(1.76,1.76),new T.MeshStandardMaterial({map:pzTop}));lp.rotation.x=-PI/2;lp.position.set(0,.03,.9);lh.add(lt,lp);pz.add(base,sd,pie,lh);pz.lid=lh}
 // ---------- set: the street, the floor is lava
 const street=W.bigTown();
 const sn=W.studTex('#eef2fa','#cdd6e6','#ffffff');sn.repeat.set(110,170);const SNOWG=new T.MeshStandardMaterial({map:sn,roughness:.9});
 const gr=street.children[1],rd=street.children[2],pv=street.children.filter(c=>c.isMesh&&c.geometry.type=='BoxGeometry');
 const RDM=rd.material,PVM=pv.map(p=>p.material);gr.material=SNOWG;
 const lavaTex=(rx,ry)=>{const t=canvasTex(256,256,x=>{x.fillStyle='#8a1606';x.fillRect(0,0,256,256);const R=rng(3);for(let i=0;i<70;i++){const X=R()*256,Y=R()*256,r=8+R()*26;const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#ffe14d');g.addColorStop(.45,'#ff8a1a');g.addColorStop(1,'rgba(200,40,10,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}
  x.strokeStyle='#2a0602';x.lineWidth=5;for(let i=0;i<18;i++){x.beginPath();let X=R()*256,Y=R()*256;x.moveTo(X,Y);for(let k=0;k<4;k++){X+=(R()-.5)*70;Y+=(R()-.5)*70;x.lineTo(X,Y)}x.stroke()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t};
 const LT1=lavaTex(40,60),LT2=lavaTex(4,100),LT3=lavaTex(1,60);
 const LAVA=new T.MeshStandardMaterial({map:LT1,emissive:0xffffff,emissiveMap:LT1,emissiveIntensity:.85,roughness:.6});
 const LAVR=new T.MeshStandardMaterial({map:LT2,emissive:0xffffff,emissiveMap:LT2,emissiveIntensity:.9,roughness:.6});
 const LAVP=new T.MeshStandardMaterial({map:LT3,emissive:0xffffff,emissiveMap:LT3,emissiveIntensity:.8,roughness:.6});
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){q.children[0].add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 {const s=on(sign('THE FLOOR IS LAVA\n(SINCE 6 AM)',12,2.4,{bg:'#2a0a06',fg:'#ffb21a',border:'#ff7a1a',size:96}));s.position.set(0,12.6,-24)}
 for(const s of[-1,1])on(at(cyl(.14,.14,13.8,0x2a2f3c,8),s*6.1,6.9,-24.1));
 {const s=on(sign('TOUCHED THE FLOOR?\n= HUSS! (TOASTED)',3.2,1.4,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:66,post:true}));s.position.set(-8.6,3.6,-7.2);s.rotation.y=.8}
 {const s=on(sign('PIZZA IN 30 SEC\nOR IT\'S FREE\n(WE NEVER MAKE IT)',3.2,1.7,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:60,post:true}));s.position.set(8.5,3.6,-1.6);s.rotation.y=-.8}
 {const s=on(sign('NO FLOOR\nBEYOND THIS POINT',2.8,1.2,{bg:'#ffffff',fg:'#15151c',border:'#ff7a1a',size:66,post:true}));s.position.set(-8.6,3.4,-13.5);s.rotation.y=.5}
 {const s=on(sign('MR. FRIDGE\n(IN A HOLE)',2.0,.9,{bg:'#ffffff',fg:'#2f6fd0',border:'#2f6fd0',size:74}));s.position.set(FP[0]-2.6,.55,FP[2]+.4);s.rotation.set(-.5,FRY+.3,0)}
 const PITM=new T.MeshBasicMaterial({color:0x020203});const hole=on(G(at(box(3.3,.02,3.3,PITM,0),0,.03,0)));hole.position.set(FP[0],0,FP[2]);hole.rotation.y=FRY;
 // ---------- particles
 const mkI=(n,r,c,o,basic)=>{const q=new T.InstancedMesh(new T.SphereGeometry(r,10,8),basic?new T.MeshBasicMaterial({color:c,...o}):new T.MeshStandardMaterial({color:c,roughness:1,...o}),n);q.frustumCulled=false;q.castShadow=false;on(q);return q};
 const HIDE=new T.Matrix4().makeTranslation(0,-90,0),Mx=new T.Matrix4();
 // lava bubbles
 const NB=60,bub=mkI(NB,.4,0xffb21a,{},true),BR=rng(12),BD=Array.from({length:NB},()=>[BR()*19-9.5,BR()*26-18,.9+BR()*.9,BR()*5,.5+BR()*.8]);
 const bubAt=(t,cam)=>{const k=lavaK(t);BD.forEach(([x,z,per,ph,s],i)=>{const u=((t+ph)%per)/per;if(k<.5||u>.85||Math.hypot(x-cam.x,z-cam.z)<4){bub.setMatrixAt(i,HIDE);return}const r=s*ss(u/.85);Mx.makeScale(r,r*.75,r);Mx.setPosition(x,.0,z);bub.setMatrixAt(i,Mx)});bub.instanceMatrix.needsUpdate=true};
 // steam wisps
 const NS=200,stm=mkI(NS,.3,0xffffff,{transparent:true,opacity:.55}),SR=rng(44),SDD=Array.from({length:NS},()=>[SR()*7,SR()*7,.5+SR()*.5,SR()]);
 const steamAt=(t,src,cam)=>{for(let i=0;i<NS;i++){const s=src[i%Math.max(1,src.length)];if(!s||i>=src.length*10){stm.setMatrixAt(i,HIDE);continue}const[a,b,v,ph]=SDD[i];const u=((t*v+ph)%1);const p=V(s[0]+.5*sin(a)*(s[3]||1)+.3*sin(t*2+a)*u,s[1]+u*2.4,s[2]+.5*cos(b)*(s[3]||1));if(p.distanceTo(cam)<3){stm.setMatrixAt(i,HIDE);continue}const k=(.35+u*.6)*(1-u*.6)*(s[3]||1);Mx.makeScale(k,k,k);Mx.setPosition(p);stm.setMatrixAt(i,Mx)}stm.instanceMatrix.needsUpdate=true};
 // FWOOMP bursts
 const NF=12,BU=[];const fire=mkI(160,.5,0xff8a1a,{},true),fire2=mkI(160,.32,0xffe14d,{},true),FR_=rng(8),FD=Array.from({length:160},()=>[FR_()*7,FR_()*.8+.2,FR_()]);
 const burstAt=t=>{let n=0;for(const[t0,p,k]of BU){const u=t-t0;for(let j=0;j<NF;j++,n++){if(n>=160)break;if(u<0||u>.55){fire.setMatrixAt(n,HIDE);fire2.setMatrixAt(n,HIDE);continue}const[a,r,h]=FD[n];const R_=(1.2+4*u)*r*k,Y=.3+u*(4+4*h)*k;const s=k*(1.3-u*2)*(.7+h*.6);Mx.makeScale(s,s,s);Mx.setPosition(p[0]+cos(a)*R_,Y,p[2]+sin(a)*R_);fire.setMatrixAt(n,Mx);Mx.makeScale(s*.9,s*.9,s*.9);Mx.setPosition(p[0]+cos(a)*R_*.7,Y+.2,p[2]+sin(a)*R_*.7);fire2.setMatrixAt(n,Mx)}}for(;n<160;n++){fire.setMatrixAt(n,HIDE);fire2.setMatrixAt(n,HIDE)}fire.instanceMatrix.needsUpdate=fire2.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.7),R=rng(31);
 for(const s of[-1,1])S.w.createCollider(RAPIER.ColliderDesc.cuboid(.3,8,90).setTranslation(s*10.6,8,-10));
 S.w.createCollider(RAPIER.ColliderDesc.cuboid(30,8,.3).setTranslation(0,8,-22));S.w.createCollider(RAPIER.ColliderDesc.cuboid(30,8,.3).setTranslation(0,8,10.5));
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 let pk_=0;const park=(g=0x0002FFFD)=>{const x=40+12*(pk_++);const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(g);b.setGravityScale(0,true)});return p};
 const tele=(Pp,f,v,w,ry=0)=>{const q=new T.Quaternion().setFromEuler(new T.Euler(0,ry,0));Pp.forEach((b,i)=>{const o=V(...OFF[i]).applyQuaternion(q);b.setTranslation({x:f[0]+o.x,y:f[1]+o.y,z:f[2]+o.z},true);b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true);b.setLinearDamping(0);b.setAngularDamping(.6)})};
 const throwV=(f,tg,T_)=>({x:(tg[0]-f[0])/T_,y:(tg[1]-f[1])/T_+14*T_,z:(tg[2]-f[2])/T_});
 // popcorn: every doll that touches the lava is fired back up, pulled toward its home spot
 const PD=[];const pop=(c,home,t0)=>{const d={c,P:park(),home,t0,last:-9,pops:[]};PD.push(d);return d};
 const gD=pop(GR,[-6.0,-5.5],tA),lD=pop(LI,[-2.5,-2.0],tB),tD=TW.map((c,i)=>pop(c,TP[i][1],tB+.02*i)),kP=park();
 const done=new Set();const once=(k,t,t0,f)=>{if(t>=t0&&!done.has(k)){done.add(k);f()}};
 S.run(TM.dur+.3,t=>{
  once('A',t,tA,()=>{gD.last=t;gD.pops.push(t);tele(gD.P,[GLAND[0],.35,GLAND[2]],{x:-.8,y:15,z:-1.5},{x:3,y:2,z:5},.6)});
  once('B',t,tB,()=>{tD.forEach((d,i)=>{const[x,z]=TP[i][1];d.last=t;d.pops.push(t);tele(d.P,[x,.35,z],{x:(R()-.5)*3,y:14+R()*3,z:(R()-.5)*3},{x:(R()-.5)*8,y:(R()-.5)*8,z:(R()-.5)*8},R()*6)});
   lD.last=t;lD.pops.push(t);tele(lD.P,[LG[0],.35,LG[2]],{x:-1,y:15,z:-2},{x:4,y:-2,z:3},.4);
   const f=[KG2[0],.4,KG2[2]];tele(kP,f,throwV(f,[BIN[0],4.2,BIN[2]],tKL-tB),{x:-5,y:3,z:6},.2)});
  once('Bp',t,tKL,()=>kP.forEach(b=>{b.setTranslation({x:300,y:-200,z:0},true);b.setGravityScale(0,true);b.setLinvel({x:0,y:0,z:0},true)}));
  if(lavaOn(t))for(const d of PD){if(t<d.t0+.2||t-d.last<.35)continue;let y=99;for(const b of d.P)y=Math.min(y,b.translation().y);const vy=d.P[0].linvel().y;
   if(y<.75&&vy<2){d.last=t;d.pops.push(t);const p=d.P[0].translation();const v={x:(d.home[0]-p.x)*.55+(R()-.5)*2.5,y:10.5+R()*3,z:(d.home[1]-p.z)*.55+(R()-.5)*2.5};d.P.forEach(b=>{b.setLinvel(v,true);b.setAngvel({x:(R()-.5)*7,y:(R()-.5)*7,z:(R()-.5)*7},true)})}}
 });
 BU.push([tA,GLAND,1]);tD.forEach((d,i)=>BU.push([tB+.02*i,[TP[i][1][0],0,TP[i][1][1]],.8]));BU.push([tB,LG,.8],[tB,KG2,1]);
 const lastPop=(d,t)=>{let x=-9;for(const p of d.pops)if(p<=t)x=p;return x};
 // ---------- helpers
 const C=[K,GM,D,F,BF,GR,LI,...TW];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity();if(c.fl)c.fl.visible=false}street.visible=true};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(260,Math.min(st.W-260,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const QI=new T.Quaternion();
 const reach=(c,arm,p,k=1)=>{c.g.updateMatrixWorld(true);const s=arm.getWorldPosition(V());const d=V(...p).sub(s);c.body.getWorldQuaternion(QI);d.applyQuaternion(QI.invert());const r=V(0,-1,0).lerp(d.normalize(),k);aim(arm,r.x,r.y,r.z)};
 const headW=(c,o=[0,.55,.7])=>{c.g.updateMatrixWorld(true);return c.head.localToWorld(V(...o))};
 const hopP=(a,b,u,h=1.6)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)+h*4*u*(1-u),lerp(a[2],b[2],u)];
 const face2=(a,b)=>Math.atan2(b[0]-a[0],b[2]-a[2]);
 const hotFeet=(c,t,k=1,ph=0)=>{const a=sin(t*15+ph);c.lL.rotation.x=-.9*k*Math.max(0,a);c.lR.rotation.x=-.9*k*Math.max(0,-a);c.body.position.y=.25*k*Math.abs(a)};
 // the duck's head height, for standing on him
 D.reset();D.place(0,0,0);D.g.updateMatrixWorld(true);const dTop=new T.Box3().setFromObject(D.body).max.y-.15;const DTOP=[HYD[0],HY+dTop,HYD[2]];
 // ---------- Kevin
 let kState='street';
 const kevAt=t=>{
  if(t>=tB&&t<tKL){K.rag(kP.map(b=>play(b,t)));K.fl.visible=true;kState='fly';return}
  if(t>=tKL){const s=t<tKL+.15?.5*(1-(t-tKL)/.15):0;K.place(BIN[0],-.7+s,BIN[2],.2);K.idle(t);kState='bin';
   if(t<tMouth){aim(K.aL,-.9,-.35,.25);aim(K.aR,.9,-.35,.25);if(t>=L.c7.start-.05&&t<L.c7.end+.1){aim(K.aL,-.6,.6,.5);aim(K.aR,.6,.6,.5)}}
   else{const u=ss(cl((t-tMouth)/.12));aim(K.aL,-.9,-.35,.25);const tx=lerp(1.5,.1,u),ty=lerp(2.0,4.05,u),tz=lerp(.6,1.3,u);W.shush(K,1.47,3.9,tx,ty,tz)}return}
  let p,ry=.35,air=0;
  if(t<tH1)p=BENCH;else if(t<tH1+HD){const u=(t-tH1)/HD;p=hopP(BENCH,COUCH,u);air=1}else if(t<tH2)p=COUCH;else if(t<tH2+HD){const u=(t-tH2)/HD;p=hopP(COUCH,BIN,u,2.2);air=1}
  else if(t<tH3){p=[...BIN];if(t>=tLi)p[1]+=1.25*ss(cl((t-tLi)/.2))}else if(t<tH3+HD){const u=(t-tH3)/HD;p=hopP([BIN[0],BIN[1]+1.25,BIN[2]],DTOP,u,2.4);air=1}
  else if(t<tDown+.15)p=DTOP;else if(t<tDown+.6){const u=(t-tDown-.15)/.45;p=hopP(DTOP,KG1,u,1.2);air=1}
  else{const u=ss(cl((t-tDown-.6)/(tRe-tDown-.6)));p=[lerp(KG1[0],KG2[0],u),0,lerp(KG1[2],KG2[2],u)];ry=t<tRe?.7:.35}
  const lr=[[L.a5,-.5],[L.b6,-.35],[L.c5,.2]].find(([l])=>t>=l.start-.04&&t<l.end+.15);if(lr&&!air&&t<tDown)ry=lr[1];if(lr&&t>=tRe)ry=lr[1];
  K.place(p[0],p[1],p[2],ry);K.idle(t);
  if(air){K.lL.rotation.x=-.9;K.lR.rotation.x=-.4}
  if(t>=tDown+.6&&t<tRe)K.run(t,3,.9);
  if(t>=tRe&&t<tB)hotFeet(K,t,1);
  if(t>=L.b3.start&&t<tH3){K.g.rotation.z=.08*sin(t*13)}};
 // the pizza box
 const pzAt=t=>{if(t<tB){K.g.updateMatrixWorld(true);if(kState=='fly')return;const up=t>=L.b6.start-.1&&t<L.c1.end;
   if(up){aim(K.aL,-.35,1,.35);aim(K.aR,.35,1,.35);K.g.updateMatrixWorld(true);pz.position.copy(K.body.localToWorld(V(0,6.35,.6)))}
   else{aim(K.aL,-.2,-.1,1);aim(K.aR,.2,-.1,1);K.g.updateMatrixWorld(true);pz.position.copy(K.body.localToWorld(V(0,2.55,1.75)))}
   pz.visible=true;pz.rotation.set(0,K.g.rotation.y,0);pz.lid.rotation.x=0;return}
  const P0=V(KG2[0],3.0,KG2[2]+1.0);GM.g.updateMatrixWorld(true);const P1=GM.body.localToWorld(V(0,1.95,1.9));
  if(t<tCatch){const u=(t-tB)/(tCatch-tB);const p=P0.clone().lerp(P1,u);p.y+=16*u*(1-u);pz.visible=true;pz.position.copy(p);pz.rotation.set(u*9,u*4,u*5);pz.lid.rotation.x=-.3*sin(u*20)*.5;return}
  pz.visible=true;pz.position.copy(P1);pz.rotation.set(0,GM.g.rotation.y,0);const o=ss(cl((t-tCatch-.3)/.35));pz.lid.rotation.x=-1.9*o};
 // Grandma: on the lava the whole time, in fluffy slippers
 const gmAt=t=>{GM.place(GP[0],0,GP[2],GRY);GM.idle(t);
  if(t>=L.a3.start-.1&&t<L.a3.end+.3){aim(GM.aR,.3,1,.2);GM.aR.rotation.z+=.35*sin(t*14);aim(GM.aL,-.2,-1,.2)}
  else if(t>=tCatch-.5){const k=t<tCatch?ss(cl((t-tCatch+.5)/.4)):1;aim(GM.aL,-.2,lerp(1,-.45,t<tCatch?0:ss(cl((t-tCatch)/.2))),lerp(.3,1,k));aim(GM.aR,.2,lerp(1,-.45,t<tCatch?0:ss(cl((t-tCatch)/.2))),lerp(.3,1,k))}
  else{aim(GM.aL,-.25,-1,.35);aim(GM.aR,.25,-1,.35)}};
 // Linda: hides in her bin, pops up under the lid, jumps out, gets fired into the air
 const lidAt=t=>{lid.visible=true;if(t<tLi){lid.position.set(BIN[0],2.88,BIN[2]);lid.rotation.set(0,0,0);return}
  if(t<tH3+.1){lid.position.set(BIN[0],2.88+1.25*ss(cl((t-tLi)/.2)),BIN[2]);lid.rotation.set(0,0,.04*sin(t*13));return}
  if(t<tH3+.55){const u=(t-tH3-.1)/.45;lid.position.set(BIN[0]-1.6*u,lerp(4.13,.1,u)+1.2*4*u*(1-u),BIN[2]+1.2*u);lid.rotation.set(u*2,0,u*1.2);return}
  lid.position.set(BIN[0]-1.6,.1,BIN[2]+1.2);lid.rotation.set(0,0,.0)};
 const lindaAt=t=>{if(t>=tB){LI.rag(lD.P.map(b=>play(b,t)));LI.fl.visible=lavaOn(t)&&t-lastPop(lD,t)<1.0;return}
  if(t<tLi){LI.place(BIN[0],-2.3,BIN[2],.2);return}
  if(t<tDown){const k=ss(cl((t-tLi)/.2));LI.place(BIN[0],t<tH3+.1?lerp(-2.3,-1.1,k):lerp(-1.1,-.5,ss(cl((t-tH3-.1)/.2))),BIN[2],.2);LI.idle(t);if(t<tH3+.1){aim(LI.aL,-.3,1,.1);aim(LI.aR,.3,1,.1)}else{aim(LI.aL,-.9,-.2,.3);aim(LI.aR,.9,-.2,.3)}return}
  if(t<tDown+.5){const u=(t-tDown)/.5;const p=hopP([BIN[0],-.5,BIN[2]],LG,u,3.5);LI.place(p[0],p[1],p[2],.2);aim(LI.aL,-.3,1,.2);aim(LI.aR,.3,1,.2);return}
  LI.place(LG[0],0,LG[2],.3);LI.idle(t);if(t<tRe){aim(LI.aL,-.4,1,.2);aim(LI.aR,.4,1,.2);LI.body.position.y=.25*Math.abs(sin(t*9))}else hotFeet(LI,t,1,1.3)};
 // the town: perched, chant, jump down, hot feet, FWOOMP
 const townAt=t=>{TW.forEach((c,i)=>{const d=tD[i],[pp,gs]=TP[i];
  if(t>=tB+.02*i){c.rag(d.P.map(b=>play(b,t)));c.fl.visible=lavaOn(t)&&t-lastPop(d,t)<1.0;return}
  const td=tDown+.04*i;const gp=[gs[0],0,gs[1]];const f=face2(pp,[0,0,8]);
  if(t<td){c.place(pp[0],pp[1],pp[2],f);c.idle(t+i);const ch=t>=L.h1.start-.05&&t<L.h1.end+.3;if(ch){aim(c.aL,-.4,1,.2);aim(c.aR,.4,1,.2);c.body.position.y=.15*Math.abs(sin(t*10+i))}else{aim(c.aL,-.9,-.1,.2);aim(c.aR,.9,-.1,.2);c.body.rotation.z=.04*sin(t*3+i)}
   c.f({mood:ch?'grit':'flat',brow:ch?-1:.5,open:ch?.6:0,wide:ch?.8:.3});return}
  if(t<td+.5){const u=(t-td)/.5;const p=hopP(pp,gp,u,1.4);c.place(p[0],p[1],p[2],f);aim(c.aL,-.4,1,.2);aim(c.aR,.4,1,.2);c.f({mood:'smile',open:.6});return}
  c.place(gp[0],0,gp[2],face2(gp,[0,0,8]));c.idle(t+i);
  if(t<tRe){aim(c.aL,-.4,1,.2);aim(c.aR,.4,1,.2);c.body.position.y=.2*Math.abs(sin(t*9+i));c.f({mood:'smile',open:.5,brow:.6})}
  else{hotFeet(c,t,1,i);const look_=t>L.c4.start;c.f({mood:'flat',brow:1,wide:1,look:look_?[0,-.7]:[0,0],open:.3});c.head.rotation.x=look_?.35:0;aim(c.aL,-.5,-.6,.4);aim(c.aR,.5,-.6,.4)}})};
 // Greg2: hops between crates, misses, popcorns forever
 const gregAt=t=>{if(t>=tA){GR.rag(gD.P.map(b=>play(b,t)));GR.fl.visible=lavaOn(t)&&t-lastPop(gD,t)<1.0;return}
  const h0=tA-.55;if(t<h0){GR.place(...GC1,face2(GC1,GC2));GR.idle(t);aim(GR.aL,-.9,-.1,.3);aim(GR.aR,.9,-.1,.3);GR.g.rotation.z=.05*sin(t*4);GR.f({mood:'grit',brow:1,wide:.6});return}
  const u=(t-h0)/.55;const p=hopP(GC1,[GLAND[0],0,GLAND[2]],u,1.8);GR.place(p[0],p[1],p[2],face2(GC1,GC2));aim(GR.aL,-.6,.8,.3);aim(GR.aR,.6,.8,.3);GR.lL.rotation.x=-.6;GR.f({mood:'grit',brow:1,wide:1,open:.5})};
 // Mr. Fridge in his hole, Baby Fridge on his head
 const fridgeAt=t=>{F.place(FP[0],-2.9,FP[2],FRY);F.idle(t);F.f({mood:'flat',brow:.9,wide:lavaOn(t)?.5:.1,blink:(t%4.1)<.12?1:0});F.body.position.y=lavaOn(t)?.04*sin(t*30):0;
  BF.place(FP[0],-2.9+5.83,FP[2]+.05,FRY,.62);BF.idle(t);BF.f({mood:'smile',brow:.4,wide:.6,blink:(t%3.3)<.12?1:0});aim(BF.aL,-.3,-1,.2);aim(BF.aR,.3,-1,.2);
  const yell=(t>=L.a4.start-.08&&t<L.a4.end+.2)||(t>=L.c1.start-.08&&t<L.c1.end+.2);if(yell){aim(BF.aL,-.4,1,.15);aim(BF.aR,.4,1,.15);BF.body.position.y=.15*Math.abs(sin(t*12))}
  if(t>=L.b6.start&&t<L.c1.start){aim(BF.aL,-.2,.2,1);aim(BF.aR,.2,.2,1)}
  if(t>=tDown&&t<tRe){aim(BF.aL,-.4,1,.15);aim(BF.aR,.4,1,.15);BF.body.position.y=.2*Math.abs(sin(t*10))}};
 const duckAt=t=>{D.place(HYD[0],HY,HYD[2],DRY);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.15,-1,.2);aim(D.aR,-.1,-1,.3);
  if(t>=tH3+HD*.8&&t<tDown+.2){D.body.position.y=-.18;D.f({mood:'flat',brow:1,wide:.1,look:[0,.8]})}
  if(t>=L.c4.start&&t<L.c4.end+.1){aim(D.aR,.6,.9,.3)}
  if(t>=L.c9.start-.3){watch.visible=true;aim(D.aL,-.25,.5,1)}};
 // ---------- the world in every shot
 const world=t=>{street.visible=true;const k=lavaK(t);st.light('day',0,0);st.hemi.intensity=1.8;
  const lv=k>.5;gr.material=lv?LAVA:SNOWG;rd.material=lv?LAVR:RDM;pv.forEach((p,i)=>p.material=lv?LAVP:PVM[i]);
  const gl=.75+.15*sin(t*3.1);LAVA.emissiveIntensity=LAVR.emissiveIntensity=LAVP.emissiveIntensity=gl*(lv?k:0);for(const x of[LT1,LT2,LT3])x.offset.set(.02*sin(t*.5),t*.01);
  if(lv){st.hemi.groundColor.set(0xff7a3a);st.s.fog=new T.Fog(0xffc9a0,70,240)}else st.s.fog=new T.Fog(0xdfe9f7,90,260);
  ON.forEach(o=>o.visible=true);
  kevAt(t);gmAt(t);lidAt(t);lindaAt(t);townAt(t);gregAt(t);fridgeAt(t);duckAt(t);pzAt(t)};
 const cpos=c=>(c.g.position.lengthSq()<1e-6&&c.tor)?c.tor.position.clone():c.g.position.clone().add(V(0,(c===D?3.4:2.8)*c.g.scale.y,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const c of C){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<4.0){c.g.visible=false;continue}if(p.distanceTo(B)<1.6)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.2*Math.max(.7,c.g.scale.y))c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:id?m(id,t):0,mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:id?m(id,t):0,mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const lF=(t,id,f={})=>LI.f({open:id?m(id,t):0,mood:'flat',brow:.4,...f});const bF=(t,id,f={})=>BF.f({open:id?m(id,t):0,mood:'smile',brow:.5,wide:.8,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y+=k*m(id,t)};
 const cu=(c,t,d=7.6,a=.45,h=4.6,fov=38,keep=[c],sh=0)=>{const p=c.g.position,r=c.g.rotation.y;look([p.x+sin(r+a)*d,p.y+h+.35,p.z+cos(r+a)*d],[p.x,p.y+h-.25,p.z],fov,sh,t,keep)};
 const track=(t,d=13,h=5.6,fov=46,keep=[K])=>{const p=K.g.position;look([p.x+1.2,p.y*.5+h,p.z+d],[p.x,p.y*.6+2.6,p.z],fov,0,t,keep)};
 const babyCam=(t,d=9.2,y=5.0,fov=42)=>{const a=FRY+.15;look([FP[0]+sin(a)*d,y,FP[2]+cos(a)*d],[FP[0],4.3,FP[2]],fov,0,t,[F,BF])};
 const binCam=(t,d=7.6,y=4.5,fov=40,sh=0)=>{const a=.35;look([BIN[0]+sin(a)*d,y,BIN[2]+cos(a)*d],[BIN[0],3.6,BIN[2]],fov,sh,t,[K])};
 const ftag=(s,c,dy=6.0,col='#ffffff')=>{const p=cpos(c);lab(s,[p.x,p.y+dy-2.8,p.z],40,col)};
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/3));look([lerp(.5,-.5,k),lerp(8.6,7.6,k),lerp(20,18.5,k)],[lerp(-2.6,-3.2,k),lerp(2.0,2.6,k),-5],50,t>tA&&t<tA+.3?.1:0,t,[GR,K]);
  ov.push(()=>{if(t>tA-.02&&t<tA+.8)big('FWOOMP!','#ff8a1a',back((t-tA+.02)/.12),900,-.1,150)})},
 h1(t){world(t);look([-2.0,6.0,10.5],[-5.4,5.5,-5.5],50,0,t,[GR]);ov.push(()=>{lab('(GREG2. TOASTED.)',[cpos(GR).x,cpos(GR).y+3.2,cpos(GR).z],44,'#ffffff')})},
 a2(t){world(t);kF(t,'a2',{wide:.3,brow:.3,mood:'smile',look:[0,0]});bob(K,'a2',t,.04);cu(K,t,8.2,.35,4.6,40,[K])},
 a3(t){world(t);gF(t,'a3',{brow:.6,wide:.5,look:[-.3,.2]});bob(GM,'a3',t);const p=GM.g.position,r=GRY+.3;look([p.x+sin(r)*13,4.4,p.z+cos(r)*13],[p.x,2.9,p.z],44,0,t,[GM]);ov.push(()=>lab('(ON THE FLOOR?)',[p.x,.2,p.z],38,'#ff9ad5'))},
 a4(t){world(t);bF(t,'a4',{brow:-.6,wide:1,mood:'grit',look:[0,.2]});babyCam(t,9.4,5.2,42)},
 a5(t){world(t);kF(t,'a5',{wide:.8,brow:1,mood:'grit',look:[-.6,0]});bob(K,'a5',t,.05);cu(K,t,8.4,.2,4.6,42,[K]);ov.push(()=>{lab('(LAVA SINCE 6 AM)',[-3,7.5,-8],44,'#ffffff')})},
 b1(t){world(t);F.f({open:m('b1',t),mood:'flat',brow:1,wide:.2,look:[.2,0]});BF.f({mood:'smile',look:[.5,0]});const a=FRY+.2;look([FP[0]+sin(a)*7.4,3.4,FP[2]+cos(a)*7.4],[FP[0],2.6,FP[2]],42,0,t,[F,BF]);ov.push(()=>{if(t>word('b1',8)-.05)lab('(IN LAVA)',[FP[0],.6,FP[2]+1.6],44,'#ff8a1a')})},
 b2(t){world(t);kF(t,'b2',{wide:.6,brow:.6,mood:'grit',look:[.4,0]});track(t,13.5,5.2,46,[K]);ov.push(()=>{if(t>tH1&&t<tH1+.5)big('BOING!','#ffffff',back((t-tH1)/.1),820,-.1,110);if(t>tH2&&t<tH2+.5)big('BOING!','#ffffff',back((t-tH2)/.1),820,.1,110)})},
 b3(t){world(t);lF(t,'b3',{brow:-1,wide:1,mood:'grit',look:[0,.6]});bob(LI,'b3',t,.05);kF(t,null,{wide:1,brow:1,mood:'flat',look:[0,-.7]});{const a=.35;look([BIN[0]+sin(a)*12.5,6.6,BIN[2]+cos(a)*12.5],[BIN[0],6.3,BIN[2]],44,t>tLi&&t<tLi+.3?.06:0,t,[K,LI])}ov.push(()=>{if(t>tLi&&t<tLi+.6)big('BONK!','#ffd92e',back((t-tLi)/.1),1150,-.1,100)})},
 b4(t){world(t);kF(t,'b4',{wide:.8,brow:.8,mood:'grit',look:[.5,0]});track(t,14.5,6.2,48,[K,D])},
 b5(t){world(t);dF(t,'b5',{look:[0,.8],brow:1});kF(t,null,{wide:.2,brow:.3,mood:'smile',look:[0,-.6]});const a=DRY+.35;look([HYD[0]+sin(a)*9.4,6.4,HYD[2]+cos(a)*9.4],[HYD[0],5.9,HYD[2]],46,0,t,[D,K])},
 b6(t){world(t);kF(t,'b6',{wide:.5,brow:.8,mood:'smile',look:[-.4,.3]});bob(K,'b6',t,.05);cu(K,t,10.8,.15,5.2,42,[K]);ov.push(()=>{lab('(IT\'S GRANDMA\'S PIZZA)',[K.g.position.x,K.g.position.y-.2,K.g.position.z+1],40,'#ffffff')})},
 c1(t){world(t);bF(t,'c1',{brow:.2,wide:.8,mood:'smile',look:[.2,.2]});babyCam(t,9.4,5.2,42);ov.push(()=>{if(t>tOff&&t<tOff+.7)big('PSSSHHH...','#dfe9f7',back((t-tOff)/.12),1000,-.08,120)})},
 c2(t){world(t);lF(t,'c2',{mood:'smile',brow:-.2,wide:1});const k=ss(cl((t-L.c2.start)/1.0));look([lerp(1.0,.5,k),lerp(8.5,7.5,k),lerp(21,20,k)],[lerp(0,.5,k),2.6,-3.5],54,0,t,[LI]);ov.push(()=>{lab('(SIX HOURS. FINALLY.)',[0,7.2,-6],44,'#ffffff')})},
 c3(t){world(t);const re=t>=tRe;kF(t,'c3',{wide:re?1:.3,brow:re?1:.2,mood:re?'grit':'smile',look:[0,0]});bob(K,'c3',t,.04);const p=K.g.position;look([p.x+3.2,4.9,p.z+8.6],[p.x+.2,3.3,p.z],42,re&&t<tRe+.35?.1:0,t,[K]);
  ov.push(()=>{if(re&&t<tRe+.7)big('FWOOSH!','#ff8a1a',back((t-tRe)/.1),880,-.1,140)})},
 c4(t){world(t);dF(t,'c4',{look:[-.5,-.2],brow:.9});cu(D,t,8.4,.4,3.9+HY*0,40,[D]);},
 c5(t){world(t);kF(t,'c5',{wide:.2,brow:-.2,mood:'flat',look:[0,0]});bob(K,'c5',t,.03);cu(K,t,7.6,.15,4.4,40,[K]);ov.push(()=>lab('(HOT FEET)',[K.g.position.x,.9,K.g.position.z+1.4],40,'#ff8a1a'))},
 h2(t){world(t);const k=ss(cl((t-tB)/1.2));look([lerp(1.5,1.0,k),lerp(6.0,8.5,k),lerp(20,22,k)],[lerp(1.5,.5,k),lerp(3.0,8.0,k),lerp(-1,-4,k)],lerp(54,60,k),t>tB&&t<tB+.4?.15*(1-(t-tB)/.4):t>tKL&&t<tKL+.3?.08:0,t,[]);
  ov.push(()=>{if(t>tB-.02&&t<tB+.9)big('FWOOMP x2,417!','#ff8a1a',back((t-tB+.02)/.12),860,-.1,130);if(t>tKL&&t<tKL+.6)big('CLANG!','#ffffff',back((t-tKL)/.1),1120,.08,120)})},
 c6(t){world(t);gF(t,'c6',{brow:-.2,wide:.6,look:[0,.2]});bob(GM,'c6',t);const p=GM.g.position,r=GRY+.3;look([p.x+sin(r)*10.5,5.0,p.z+cos(r)*10.5],[p.x,3.6,p.z],42,0,t,[GM])},
 c7(t){world(t);kF(t,'c7',{wide:1,brow:1,mood:'grit',look:[.5,0]});bob(K,'c7',t,.04);binCam(t,7.4,4.4,40);ov.push(()=>{lab('(SAFE. IN A BIN.)',[BIN[0],1.0,BIN[2]+1.2],40,'#ffffff')})},
 c8(t){world(t);gF(t,'c8',{brow:-.4,wide:.2,mood:'smile',look:[0,.2]});bob(GM,'c8',t);const p=GM.g.position,r=GRY+.3;const w1=word('c8',1)-.05,pu=t>w1?ss(cl((t-w1)/.15)):0;
  look([p.x+sin(r)*lerp(10.5,6.4,pu),lerp(5.0,2.5,pu),p.z+cos(r)*lerp(10.5,6.4,pu)],[p.x,lerp(3.6,.75,pu),p.z],lerp(42,40,pu),t>w1&&t<w1+.2?.05:0,t,[GM]);
  ov.push(()=>{if(pu>.5)lab('LAVA-PROOF (SINCE 1974)',[p.x,1.6,p.z],54,'#ff9ad5')})},
 c9(t){world(t);dF(t,'c9',{look:[-.3,.1],brow:.9});cu(D,t,8.6,.3,3.6,42,[D]);ov.push(()=>{if(t>L.c9.end-.4)big('FREE.','#ff5a4d',back((t-L.c9.end+.4)/.12),820,-.1,130)})},
 c10(t){world(t);kF(t,'c10',{wide:t>=tMouth?1:.4,brow:t>=tMouth?1:-.4,mood:'flat',look:[0,0]});if(t>=tMouth)K.f({open:0,wide:1,brow:1});bob(K,'c10',t,.04);binCam(t,7.2,4.4,40,t>tMouth&&t<tMouth+.2?.04:0);ov.push(()=>{if(t>tMouth&&t<tMouth+.7)big('*MMF!*','#ffffff',back((t-tMouth)/.1),1230,-.1,110)})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0',P_='#ff9ad5';
 const fmt=s=>'0:'+String(Math.max(0,Math.ceil(s))).padStart(2,'0');
 const left=t=>{if(t<tCount)return['THE FLOOR','LAVA',R_];if(t<tEnd){const s=30-(t-tCount)*30/(tEnd-tCount);return['DELIVERY IN',fmt(s),s<8?R_:Y]}return['DELIVERY','LATE',R_]};
 const right=t=>{if(t<tA)return['GREG2 IS','HOPPING',Y];if(t<L.a2.start)return['GREG2 IS','TOASTED',R_];if(t<L.a3.start)return['KEVIN\'S JOB','PIZZA',G_];if(t<L.a4.start)return['CUSTOMER','GRANDMA',P_];
  if(t<L.a5.start)return['THE FLOOR IS','LAVA',R_];if(t<L.b1.start)return['LAVA FOR','6 HOURS',R_];if(t<L.b2.start)return['MR. FRIDGE IS','IN LAVA',R_];
  if(t<tH1)return['KEVIN IS ON','A BENCH',Y];if(t<tH2)return['KEVIN IS ON','A COUCH',Y];if(t<tLi)return['KEVIN IS ON','A BIN',Y];if(t<tH3)return['KEVIN IS ON','A HOUSE',R_];if(t<L.b6.start)return['KEVIN IS ON','A COP',R_];
  if(t<L.c1.start)return['THE BRIBE','PIZZA',P_];if(t<tOff)return['THE FLOOR IS','LAVA',R_];if(t<tDown)return['THE FLOOR IS','NOT LAVA',G_];if(t<tRe)return['TOWN IS ON','THE FLOOR',G_];
  if(t<L.c4.start)return['THE FLOOR IS','LAVA',R_];if(t<tB)return['WHO SAID IT','KEVIN',R_];if(t<L.c6.start)return['TOASTED',String(Math.round(2417*ss(cl((t-tB)/.8)))).replace(/\B(?=(\d{3})+(?!\d))/g,','),R_];
  if(t<L.c7.start)return['THE PIZZA IS','CAUGHT',P_];if(t<L.c8.start)return['KEVIN LIVES IN','A BIN',Y];if(t<L.c9.start)return['SLIPPERS ARE','FIREPROOF',P_];if(t<L.c10.start)return['PIZZA IS','FREE',R_];return['KEVIN NEARLY','SAID IT',R_]};
 const chg=[tA,L.a2.start,L.a3.start,L.a4.start,L.a5.start,L.b1.start,L.b2.start,tH1,tH2,tLi,tH3,L.b6.start,L.c1.start,tOff,tDown,tRe,L.c4.start,tB,L.c6.start,L.c7.start,L.c8.start,L.c9.start,L.c10.start];
 const chgL=[tCount,tEnd];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;kState='street';
  shot[id](t);const cam=st.cam.position;bubAt(t,cam);
  const src=[];if(lavaOn(t)){src.push([GP[0]-.6,.5,GP[2],.7],[GP[0]+.4,.5,GP[2]-.4,.7],[FP[0],.3,FP[2],1.3]);if(t>=tRe&&t<tB){src.push([KG2[0],.4,KG2[2],.7]);TW.forEach((c,i)=>{const g=TP[i][1];src.push([g[0],.4,g[1],.7])});src.push([LG[0],.4,LG[2],.7])}}
  if(t>=tOff&&t<tOff+1.2)for(const[x,z]of[[-4,0],[3,-4],[0,4],[6,1],[-7,-8],[2,-12],[-3,-15]])src.push([x,.2,z,2.5*(1-(t-tOff)/1.2)]);
  steamAt(t,src,cam);burstAt(t);
  st.begin();ov.forEach(f=>f());if(t>=tRe&&t<tRe+.25)st.flash(.35*(1-(t-tRe)/.25),'255,140,40');
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_)),pa=Math.max(...chgL.map(pz_),t>tCount&&t<tEnd&&(tEnd-t)<8?.3*Math.abs(sin(t*8)):0);st.board(a,b,t,pu,{la,lb,ca,cb,pa});
  TM.capY={a1:1700,h1:1500,h2:1600,c2:1600,b3:1720}[id]||1420;st.captions(TM,t)}}
