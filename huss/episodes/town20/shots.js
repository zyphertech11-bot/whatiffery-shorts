import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,studs,canvasTex}=W;
// town20: In this town, every time you hit snooze, your alarm clock doubles in size. The whole town sleeps in beds in the snowy street.
// Kevin finally falls asleep after the nine-day phone call (town19). Snooze: mug > toaster. Grandma: "That's how Steve ended up under there."
// He set fourteen alarms, five minutes apart = fourteen snoozes: the clock grows to a building behind his bed. "The bigger the clock, the bigger the snooze button."
// He lies down on the button: held snooze = the clock keeps growing, past the Mountain, all day. The town begs him to get off; "Nine more minutes."
// Grandma: "Breakfast!" He sits up, the button pops, the biggest alarm in history rings, hops, flings the town's beds and topples. Kevin lands in his bed: awake.
// Duck: "Good. It's bedtime." (9 pm). Grandma: "There was no breakfast." Morning: a new tiny clock rings. "Nine more minutes." (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tGs=word('a1',7)-.03,tGd=word('a1',11),tGr=tGd+.13,tGl=tGd+.43,TG=.95;
 const tK1=L.a2.end+.05,tS1=L.a3.end+.05,HITS=L.h2.hits,tSit=L.b1.start,tLie=L.b2.start,tG0=L.b2.end+.1,tG1=L.c4.start,tUp=L.c4.start,tRing=L.c4.end+.05;
 const tJ1=L.h3.end,tH1=tJ1+.35,tJ2=tJ1+.52,tH2=tJ1+.92,tTop0=tJ1+1.15,tTop1=tJ1+1.72,TK=2.05,tNight=L.d2.start,tDay=L.d3.end+.1,tS2=L.d4.end+.03;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const LI=mk(2),GR=mk(8),STV=mk(9);
 const beard=(c,col,len=1.3)=>{const g=G(at(box(1.1,len,.32,col,.12),0,-.05-len/2,.62));for(let i=0;i<3;i++)g.add(at(box(.3,.35,.3,col,.1),-.35+.35*i,-.05-len-.1+(i%2)*.12,.62));c.head.add(g);return g};
 beard(K,0xc9702e,1.0);
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 {const s=sign('SNOOZE POLICE',1.7,.42,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:90});s.position.set(0,2.5,.68);D.body.add(s)}
 const clip=G(at(box(.95,1.25,.07,0x8a5a30,.03),0,0,0));{const s=sign('SNOOZE\nLOG',.8,.9,{bg:'#ffffff',fg:'#1c2440',border:'#ffffff',size:110});s.position.z=.05;s.scale.setScalar(.9);clip.add(s)}clip.position.set(0,-1.55,.35);clip.rotation.set(-1.1,0,0);D.aL.add(clip);
 // Grandma's props: tea, frying pan, the new tiny clock
 const mug=G(at(cyl(.28,.25,.5,0xffffff,14),0,0,0),at(cyl(.24,.24,.04,0x8a5a30,14),0,.24,0));mug.position.set(0,-1.95,.25);GM.aR.add(mug);
 const pan=G(at(cyl(.75,.65,.12,0x22252e,20),0,0,.9),at(box(.16,.1,.9,0x22252e,.03),0,0,.05),at(cyl(.4,.4,.05,0xffffff,16),.1,.08,1.0),at(cyl(.17,.17,.07,0xffc727,12),.1,.11,1.0));pan.position.set(0,-1.9,.2);pan.rotation.x=-.4;GM.aL.add(pan);
 // ---------- alarm clocks (unit height ~1, origin at the base)
 const FT=canvasTex(256,256,x=>{x.fillStyle='#fffdf4';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.fillStyle='#15151c';for(let i=0;i<12;i++){const a=i/12*6.283;x.save();x.translate(128+cos(a)*108,128+sin(a)*108);x.rotate(a);x.fillRect(-9,-3,18,6);x.restore()}x.font='900 46px Inter';x.textAlign='center';x.textBaseline='middle';[['12',128,44],['3',214,130],['6',128,214],['9',42,130]].forEach(([s,a,b])=>x.fillText(s,a,b))});
 const BT=canvasTex(512,60,x=>{x.fillStyle='#d11f33';x.fillRect(0,0,512,60);x.fillStyle='#fff';x.font='900 46px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText('SNOOZE',256,32)});
 const GOLD=W.mat(0xffc61a,{metalness:.45,roughness:.25});
 const clock=(col)=>{const g=G(),sh=G();g.add(sh);
  for(const s of[-1,1])sh.add(at(cyl(.035,.055,.16,0x22252e,8),s*.24,.07,0,0,0,s*.35));
  const b=cyl(.4,.4,.34,col,32);b.rotation.x=PI/2;b.position.y=.5;sh.add(b);
  const rim=new T.Mesh(new T.TorusGeometry(.36,.035,8,32),W.mat(0xd0d4dc,{metalness:.4,roughness:.3}));rim.position.set(0,.5,.172);sh.add(rim);
  const fc=new T.Mesh(new T.CircleGeometry(.34,32),new T.MeshStandardMaterial({map:FT,roughness:.5}));fc.position.set(0,.5,.171);sh.add(fc);
  const hr=G(at(box(.04,.17,.014,0x15151c,.005),0,.075,0)),mn=G(at(box(.028,.25,.014,0x15151c,.005),0,.115,0));hr.position.set(0,.5,.182);mn.position.set(0,.5,.19);sh.add(hr,mn,at(ball(.03,0xd11f33),0,.5,.195));
  for(const s of[-1,1]){const d=new T.Mesh(new T.SphereGeometry(.15,18,10,0,2*PI,0,PI/2),GOLD);d.castShadow=true;d.position.set(s*.26,.9,-.07);d.rotation.z=-s*.45;sh.add(d,at(box(.03,.09,.03,0x9a9aa4,.01),s*.2,.86,-.07))}
  const hm=G(at(box(.025,.16,.025,0x9a9aa4,.01),0,.08,0),at(ball(.04,0x9a9aa4),0,.17,0));hm.position.set(0,.88,-.11);sh.add(hm);
  const bt=G(at(box(.5,.05,.13,0xffffff,.012),0,0,0));const bl=new T.Mesh(new T.PlaneGeometry(.48,.046),new T.MeshBasicMaterial({map:BT}));bl.position.set(0,0,.066);bt.add(bl);bt.position.set(0,.91,.105);sh.add(bt);
  g.sh=sh;g.setTime=mins=>{mn.rotation.z=-mins/60*2*PI;hr.rotation.z=-(mins/60)/12*2*PI};g.ring=(t,k)=>{hm.rotation.z=k*.55*sin(t*2*PI*14);sh.position.x=k*.012*sin(t*93);sh.rotation.z=k*.025*sin(t*71);sh.position.y=k*.02*Math.abs(sin(t*40))};g.press=k=>{bt.position.y=.91-.03*k};g.setTime(360);return g};
 // ---------- beds (origin = body centre, 3.0 x 1.3 x 6.2; mattress top at local y .65)
 const WOOD=W.mat(0x8a5a30,{roughness:.7});
 const bed=(sheet=0x7fa8e8)=>{const g=G(at(box(3.2,.5,6.4,WOOD,.06),0,-.4,0),at(box(3.0,.8,6.1,0xf4f4f6,.18),0,.25,0),at(box(2.0,.32,1.1,0xffffff,.16),0,.8,-2.35),at(box(3.12,1.05,3.1,sheet,.2),0,.92,1.5),at(box(3.2,2.3,.3,WOOD,.08),0,.8,-3.15));
  for(const x of[-1.45,1.45])for(const z of[-3.0,3.0])g.add(at(box(.3,.4,.3,WOOD,.04),x,-.8,z));return g};
 const KB=[0,.65,-1.5],HIP=V(0,1.8,-.9);
 const kBed=add(bed(0xd8352a));kBed.position.set(...KB);
 const kHead=kBed.children[4];
 const CRP=[1.95,.65,-3.85];const crate=add(G(at(box(.9,1.3,.9,0x9a6a3c,.05),0,0,0)));
 const bedPose=(c,k,H)=>{const a=-PI/2*(1-k);c.g.rotation.set(a,0,0);c.g.position.set(H.x,H.y-2*cos(a),H.z-2*sin(a));c.lL.rotation.x=c.lR.rotation.x=-PI/2-a};
 // the clocks: Kevin's (M), Greg2's (Gc), Steve's, townies'
 const M=clock(0xe23a3a),MP=add(G());const Mh=G(M);MP.add(Mh);
 {const n=sign('ALARMS:\n6:00 6:05 6:10\n... 7:05 (14)',.5,.36,{bg:'#fffbe0',fg:'#15151c',border:'#e0c040',size:80});n.position.set(-.37,.32,.16);n.rotation.set(0,-.35,.1);M.sh.add(n)}
 const Gc=add(clock(0x2f6fd0));const GCP=[8.4,0,5.6];
 const NC=add(clock(0xff6fa8));const NCP=[1.05,1.36,-3.75];const tNC=word('d3',3)-.05;
 const SC=add(clock(0x2f9a48));SC.position.set(-5.6,0,28.6);SC.scale.setScalar(8);SC.setTime(10*60+40);
 // ---------- the town in bed
 const TBD=[{x:-5.0,z:9.5,ti:1,sheet:0x8e44ad,cs:1.2,cc:0xf2b92c,cx:-7.7,cz:7.2},{x:-5.2,z:19,ti:5,sheet:0x1fb36b,cs:3.0,cc:0x8e44ad,cx:-8.6,cz:16.4},{x:5.0,z:19.5,ti:6,sheet:0xf2842b,cs:.7,cc:0xff6fa8,cx:7.4,cz:17.3},{x:4.8,z:8.4,ti:-1,sheet:0x27b3c4,cs:0}];
 TBD.forEach((b,i)=>{b.g=add(bed(b.sheet));if(b.ti>=0){b.c=mk(b.ti);b.g.add(b.c.g);b.c.g.visible=true}if(b.cs){b.ck=clock(b.cc);b.ck.scale.setScalar(b.cs);b.ck.setTime(360+i*40);b.hold=add(G(b.ck));b.ck.position.y=-.52*b.cs}});
 const GRB=TBD[3];
 const occPose=(b,k)=>{if(!b.c)return;b.c.reset();bedPose(b.c,k,V(0,1.15,.5))};
 // Steve under his clock (legs sticking out)
 const st1=add(sign('STEVE\n(41 SNOOZES)',2.0,1.1,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:90,post:true}));st1.position.set(-2.6,2.9,31.5);st1.rotation.y=-.35;
 // Linda (bin, town16)
 const BINP=[5.4,2.2],DP=[-3.9,5.6],GP=[-2.9,-.3];
 const bin=add(G(at(cyl(1.15,1.0,2.3,0x6b7280,18),0,1.15,0)));{const s=sign('TRASH',1.4,.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:110});s.position.set(0,1.3,1.12);bin.add(s)}bin.position.set(BINP[0],0,BINP[1]);
 // ---------- set: snowy street (town18/19), signs, the Mountain asleep, night sky
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of[...street.items,...street.children[street.children.length-1].children])if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0));q.add(at(box(3.2,.6,3.2,SNOW,.25),q.children[3]?.position.x??0,5.7,7.9))}
 const SHOPS=street.items.filter(q=>q.isGroup&&q.children.length>2);
 const CLOUDS=street.children.filter(c=>c.isMesh&&c.material.emissiveIntensity>.3);
 const daySky=street.children[0].material;
 const nightSky=new T.MeshBasicMaterial({side:2,fog:false,map:canvasTex(8,256,x=>{const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#060a24');g.addColorStop(.4,'#14205a');g.addColorStop(.55,'#24346e');g.addColorStop(1,'#24346e');x.fillStyle=g;x.fillRect(0,0,8,256)})});
 const moon=add(new T.Mesh(new T.SphereGeometry(7,24,16),new T.MeshBasicMaterial({color:0xfff6d0,fog:false})));moon.position.set(38,78,-150);
 const NST=260,stars=new T.InstancedMesh(new T.SphereGeometry(.35,6,4),new T.MeshBasicMaterial({color:0xffffff,fog:false}),NST);{const r=rng(5),m4=new T.Matrix4();for(let i=0;i<NST;i++){const a=r()*PI*1.2-PI*.6-PI/2,e=.15+r()*.9;m4.makeTranslation(160*cos(e)*cos(a),160*sin(e),160*cos(e)*sin(a));stars.setMatrixAt(i,m4)}}stars.frustumCulled=false;add(stars);
 const MT=new W.Mountain();MT.name='';
 const s1=add(sign('ALARM? = HUSS!\n(WE ARE SLEEPING)',2.8,1.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));s1.position.set(-7.4,3.6,4.6);s1.rotation.y=.45;
 const s2=add(sign('WAKE-UP TIME: 6 AM\n(EVERYBODY. FOREVER.)',3.0,1.5,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:72,post:true}));s2.position.set(7.6,3.6,12.5);s2.rotation.y=-.45;
 const s3=add(sign('DAYS SINCE ANYONE GOT UP\nON THE FIRST ALARM: 14,235',3.6,1.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:60,post:true}));s3.position.set(-7.5,3.7,22.5);s3.rotation.y=.45;
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*40-12,.8+SR()*.8,SR()*6]);add(snow);const SM=new T.Matrix4();
 const snowAt=(t,cx=0,cy=0,cz=0)=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(cx+x+.4*sin(t*.8+p),cy+((y-t*v)%18+18)%18,cz+z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- Kevin's clock: size, place, time
 const pop=(t,t0,a,b,d=.22)=>t<t0?a:lerp(a,b,back((t-t0)/d));
 const hM=t=>{let h=t<tS1?.5:pop(t,tS1,.5,1);for(let i=0;i<4;i++)if(t>=HITS[i]+.03)h=pop(t,HITS[i]+.03,2**i,2**(i+1));if(t>=tG0)h=16*Math.pow(44/16,ss(cl((t-tG0)/(tG1-tG0))*.85+cl((t-tG0)/(tG1-tG0))*.15));return h};
 const snoozes=t=>{if(t<tS1)return 0;let n=1;for(let i=0;i<4;i++)if(t>=HITS[i])n=[5,9,12,15][i];if(t>=tLie)n=15+Math.floor(85*cl((t-tLie)/(tG1-tLie))**1.3);return n};
 const base=h=>{const u=ss(cl((h-1)/3));return[lerp(CRP[0],0,u),lerp(1.3,0,u),lerp(CRP[2],-5.3-.17*h,u)]};
 const big0=t=>t>=L.d1.start&&t<tDay;// the fallen giant (after the topple) is shown lying behind the bed
 const Mstate=t=>{if(t>=L.d1.start)return{h:44,b:base(44),hop:0,rot:-PI/2};const h=hM(t),b=base(h);let hop=0,rot=0;
  if(t>=tJ1){const j=(a,d,H)=>a>0&&a<d?H*4*(a/d)*(1-a/d):0;hop=j(t-tJ1,tH1-tJ1,3.2)+j(t-tJ2,tH2-tJ2,2.0);if(t>=tTop0){const u=cl((t-tTop0)/(tTop1-tTop0));rot=-PI/2*u*u;if(t>tTop1)rot=-PI/2+.05*Math.exp(-(t-tTop1)*6)*sin((t-tTop1)*30)}}return{h,b,hop,rot}};
 const placeM=t=>{const s=Mstate(t),h=s.h;MP.visible=true;MP.position.set(s.b[0],s.b[1]+s.hop,s.b[2]-.17*h);MP.rotation.set(s.rot,0,0);Mh.position.set(0,0,.17*h);Mh.scale.setScalar(h);
  const ringing=t>=tK1&&t<tS1?1:HITS.some(x=>t>=x-.3&&t<x)?1:t>=tRing&&t<tRing+2.4?1:0;M.ring(t,ringing);M.press(t>=tLie&&t<tUp+.1?1:0);
  M.setTime(t<tLie?360+9*snoozes(t):t<L.d1.start?360+9*snoozes(t):21*60);MP.updateMatrixWorld(true);return s};
 const btnTop=()=>M.localToWorld(V(0,.935,.105));
 // ---------- physics
 const S=new Sim(RAPIER,.75),R=rng(20);
 const fixed=(hx,hy,hz,x,y,z)=>S.w.createCollider(RAPIER.ColliderDesc.cuboid(hx,hy,hz).setTranslation(x,y,z).setCollisionGroups(0x0008FFFF));
 fixed(1.5,.65,3.1,KB[0],KB[1],KB[2]);fixed(1.0,2.6,.6,GP[0],2.6,GP[1]);fixed(1.0,2.6,.7,DP[0],2.6,DP[1]);fixed(1.2,1.15,1.2,BINP[0],1.15,BINP[1]);fixed(2.1,2.6,.9,GCP[0],2.6,GCP[2]);fixed(3.2,4.2,1.4,-5.6,4.2,28.6);
 TBD.forEach(b=>{b.B=S.add(['box',3.0,1.3,6.2],[b.x,.65,b.z],{dens:.5,fr:.6,re:.1,groups:0x0004FFFF});if(b.ck){const h=b.cs;b.C=S.add(['box',.8*h,1.0*h,.36*h],[b.cx,.52*h,b.cz],{dens:.4,fr:.6,re:.2,groups:0x0004FFFF})}});
 const crB=S.add(['box',.9,1.3,.9],CRP,{dens:.4,groups:0x0004FFFF});
 const park=(x)=>{const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const gP=park(70),kP=park(95);
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const QL=new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2);
 const tele=(Pp,f,lying,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i],p=lying?[f[0]+o[0],f[1],f[2]-o[1]]:[f[0]+o[0],f[1]+o[1],f[2]];b.setTranslation({x:p[0],y:p[1],z:p[2]},true);const q=lying?QL:new T.Quaternion();b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const ball_=(p,tg,Tf)=>({x:(tg[0]-p[0])/Tf,y:(tg[1]-p[1])/Tf-.5*W.GRAV*Tf,z:(tg[2]-p[2])/Tf});
 // where Kevin stands on the button when the clock jumps (from the animated rig)
 placeM(tJ1-.001);const KF=btnTop();
 const GF=[GRB.x,1.8+.4,GRB.z+2.5];
 const kick=(t)=>{const s=Mstate(t),c=[s.b[0],0,s.b[2]];const bodies=[...TBD.flatMap(b=>[b.B,b.C].filter(Boolean)),crB,...gP];for(const b of bodies){const p=b.translation(),dx=p.x-c[0],dz=p.z-c[2],r=Math.hypot(dx,dz)+.01,k=cl(1.35-r/42,.3,1);b.wakeUp();b.setLinvel({x:(dx/r*9+(R()-.5)*6)*k,y:(16+R()*8)*k,z:(dz/r*9+4+(R()-.5)*4)*k},true);b.setAngvel({x:(R()-.5)*9*k,y:(R()-.5)*6,z:(R()-.5)*9*k},true)}};
 S.run(TM.dur+.3,t=>{
  if(!S.g&&t>=tGl){S.g=1;tele(gP,GF,true,ball_([GF[0],GF[1],GF[2]-2.98],[-4.6,1.3,14.2],TG),{x:2,y:5,z:-6})}
  if(!S.kk&&t>=tJ1){S.kk=1;const f=[KF.x,KF.y+.35,KF.z];tele(kP,f,false,ball_([f[0],f[1]+2.98,f[2]],[KB[0]-.1,2.4+.6,-1.2],TK),{x:3,y:2,z:-5})}
  if(!S.h1&&t>=tH1){S.h1=1;kick(t)}if(!S.h2&&t>=tH2){S.h2=1;kick(t)}});
 // ---------- helpers
 const C=[K,GM,D,LI,GR,STV];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;MT.g.visible=false};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const aimW=(c,arm,d)=>{const q=c.g.quaternion.clone().multiply(new T.Quaternion().setFromEuler(c.body.rotation)).invert();const v=V(...d).applyQuaternion(q);aim(arm,v.x,v.y,v.z)};
 const night=t=>t>=tNight&&t<tDay;
 // Kevin on the button: lying on his back across it, head to +x, face up
 const QB=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,0,1),V(1,0,0),V(0,1,0)));
 const kTop=(t)=>{const p=btnTop();const u=t<tUp?0:ss(cl((t-tUp)/.22));K.g.visible=true;K.g.scale.setScalar(1);K.g.quaternion.copy(QB).slerp(new T.Quaternion(),u);K.g.position.set(p.x-2.6*(1-u),p.y+.5*(1-u)+.02,p.z);
  if(u<1){aim(K.aL,0,-1,.05);aim(K.aR,0,-1,.05)}else{aim(K.aL,-.6,.6,.3);aim(K.aR,.6,.6,.3)}return p};
 // ---------- the world in every shot
 const world=t=>{const n=night(t);street.visible=true;street.children[0].material=n?nightSky:daySky;CLOUDS.forEach(c=>c.visible=!n);moon.visible=stars.visible=n;
  st.light(n?'dark':'day');st.s.fog=new T.Fog(n?0x1a2450:0xe4f2ff,n?90:120,n?260:300);snowAt(t);
  s1.visible=s2.visible=s3.visible=st1.visible=true;
  MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});MT.snore(t);
  const s=placeM(t);
  // shops crushed by the giant
  const hz=s.b[2]-.17*s.h,hz2=s.b[2]+.17*s.h;SHOPS.forEach(q=>{const z=q.position.z;let k=0;if(s.h>28&&z+5.5>hz&&z-5.5<hz2)k=ss((s.h-28)/8);if(t>=tTop1-.1&&z<hz+2&&z>hz-46)k=1;q.scale.y=lerp(1,.14,k)});
  // beds and their sleepers
  for(const b of TBD){put(b.g,play(b.B,t));if(b.c){occPose(b,t>=L.h1.start-.15&&t<L.a2.start+.1?ss(cl((t-L.h1.start+.15)/.2)):0);const sh=t>=L.h1.start-.15&&t<L.a2.start+.1;b.c.f({blink:sh?0:1,mood:'flat',wide:sh?.6:0,brow:sh?-.5:0});if(sh){b.c.g.updateMatrixWorld(true);W.shush(b.c)}}
   if(b.C){put(b.hold,play(b.C,t));b.ck.ring(t,(t>=HITS[0]-.3&&t<HITS[3]+.2)||t>=tRing&&t<tRing+2.4?.6:0)}}
  crate.visible=true;put(crate,play(crB,t));SC.visible=true;
  NC.visible=t>=tNC;NC.position.set(...NCP);NC.rotation.set(0,-.3,.06);NC.scale.setScalar(t<tS2?.5:pop(t,tS2,.5,1));NC.ring(t,t>=tDay&&t<tS2?1:0);
  // Greg2's clock and Greg2
  Gc.visible=true;Gc.position.set(...GCP);Gc.scale.setScalar(t<tGd?2.6:pop(t,tGd,2.6,5.2));Gc.setTime(7*60+20);Gc.ring(t,t>=tGr&&t<tGr+1.6?1:0);Gc.position.y=t>=tGr&&t<tGr+1.6?.25*Math.abs(sin((t-tGr)*14)):0;
  if(t<tGl){GR.g.visible=true;bedPose(GR,0,V(GRB.x,1.8,GRB.z+.5));GR.f({blink:t<tGs-.25?1:0,mood:'flat',wide:t>tGd?1:0,brow:t>tGd?-1:0});
   GR.g.updateMatrixWorld(true);if(t>=tGs-.25){const a=t-(tGs-.25),u=a<.25?ss(a/.25):1;const sp=GR.aR.getWorldPosition(V()),tg=V(GCP[0],2.6*1.0,GCP[2]);aimW(GR,GR.aR,[lerp(.2,tg.x-sp.x,u),lerp(.0,tg.y-sp.y,u),lerp(1,tg.z-sp.z,u)])}}
  else{GR.rag(gP.map(b=>play(b,t)))}
  // Steve, legs out
  STV.g.visible=true;STV.reset();STV.place(-5.6,.5,33.0);STV.g.rotation.set(-PI/2,0,0);
  // Linda, the duck, Grandma
  bin.visible=true;LI.place(BINP[0],-.95,BINP[1],-.45);LI.idle(t);LI.f({blink:t<L.c1.start-1?1:0,mood:'flat'});
  D.place(DP[0],0,DP[1],-.45);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.15,-.2,1);aim(D.aR,.1,-1,.1);
  GM.place(GP[0],0,GP[1],.35);GM.idle(t);GM.f({mood:'smile',brow:.6,look:[.4,-.2],blink:(t%3.7)<.12?1:0});mug.visible=t<L.c3.start||t>=L.d1.start&&t<L.d2.start;pan.visible=t>=L.c3.start&&t<L.d1.start;aim(GM.aR,.15,-.6,.8);aim(GM.aL,-.05,-1,0);
  if(pan.visible)aim(GM.aL,-.3,-.25,1);
  // Kevin's bed (broken after he lands in it)
  kBed.visible=true;kBed.position.set(...KB);kBed.rotation.set(0,0,t>=L.d1.start?.06:0);kHead.rotation.x=t>=L.d1.start?.45:0;kHead.position.y=t>=L.d1.start?.4:.8;
  // Kevin
  K.g.visible=true;kMark.visible=badge.visible=true;
  if(t<tLie||t>=L.d1.start){const sit=t>=tSit&&t<tLie?ss(cl((t-tSit)/.3)):t>=L.d1.start&&t<tNight?1:0;bedPose(K,sit,HIP);K.f({blink:1,mood:'flat'});aim(K.aL,0,-1,.08);aim(K.aR,0,-1,.08)}
  else if(t<tJ1)kTop(t);
  else K.rag(kP.map(b=>play(b,t)));
  return s};
 const slap=(c,t,t0,tg)=>{c.g.updateMatrixWorld(true);const a=t-(t0-.22);if(a<0)return;const u=a<.22?ss(a/.22):a<.5?1:1-ss((a-.5)/.2);const sp=c.aR.getWorldPosition(V());aimW(c,c.aR,[lerp(.15,tg.x-sp.x,u),lerp(-.2,tg.y-sp.y,u),lerp(1,tg.z-sp.z,u)])};
 const Mtop=()=>M.localToWorld(V(0,1.0,.05)),NCtop=()=>NC.localToWorld(V(0,1.0,.05));
 // camera occlusion: hide characters between the camera and the target
 const OCC=()=>[[K],[GM],[D],[LI,bin],[STV],[GR]];
 const cpos=c=>c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const[c,...x]of OCC()){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<4.5){c.g.visible=false;for(const o of x)o.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.5){c.g.visible=false;for(const o of x)o.visible=false}}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y=k*m(id,t)};
 // Kevin in bed, seen from above his face (head is at -z, image up = -z)
 const bedCam=(t,k=0,dz=0)=>look([.85,lerp(10.2,9.6,k),lerp(-.3,-.7,k)+dz],[.85,2.3,-3.3],38,0,t,[K]);
 const grCam=(t,k=0)=>look([GP[0]+.7,4.95,GP[1]+lerp(8.4,7.6,k)],[GP[0]+.05,4.4,GP[1]],38,0,t,[GM]);
 const topCam=(t,d=6.8,sh=0)=>{const p=btnTop();look([p.x+1.9,p.y+d,p.z+.8],[p.x+1.6,p.y+.4,p.z],40,sh,t,[K],PI/2)};
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/3.3)),pn=t<tGl?0:ss(cl((t-tGl)/.8));look([lerp(1.0,1.6,k)-3*pn,lerp(10.5,9.6,k),lerp(16.5,14.8,k)+3*pn],[lerp(6.1,6.0,k)-6*pn,lerp(2.2,2.6,k),lerp(6.6,7.0,k)+4*pn],46,t>tGr&&t<tGr+.25?.06:0,t,[GR]);
  ov.push(()=>{if(t<tGs)lab('GREG2 (SNOOZE #38)',[GRB.x,4.2,GRB.z],40,'#ffffff');if(t>=tGd&&t<tGl+.5)lab('*BRRRRRING*',[GCP[0]-1,7.2,GCP[2]],50,'#ff5a4d')})},
 h1(t){world(t);look([0,9,36],[0,2.2,12],50,0,t);ov.push(()=>{lab('THE WHOLE TOWN (ASLEEP. IN THE STREET.)',[0,7.2,8],38,'#ffd92e')})},
 a2(t){world(t);kF(t,'a2',{blink:1,mood:'smile'});bedCam(t,ss(cl((t-L.a2.start)/2.4)));
  ov.push(()=>{if(t>word('a2',10))lab('ZZZ (FIRST IN 9 DAYS)',[-.6,3.4,-4.6],40,'#7ef0b0');if(t>=tK1-.1)lab('*BRRRING*',[CRP[0],2.8,CRP[2]-.6],48,'#ff5a4d')})},
 a3(t){world(t);kF(t,'a3',{blink:1,mood:'grit',brow:-.4});slap(K,t,tS1,Mtop());bedCam(t,1);
  ov.push(()=>{if(t>=tS1){lab('SNOOZE #1',[CRP[0],3.4,CRP[2]-.6],46,'#ffd92e')}})},
 a4(t){world(t);const cut=word('a4',2)-.04;
  if(t<cut){gF(t,'a4',{brow:-.4,wide:.6,look:[.5,-.1]});bob(GM,'a4',t);aim(GM.aL,.4,.2,1);grCam(t,ss(cl((t-L.a4.start)/1)))}
  else{const k=ss(cl((t-cut)/1.6));look([lerp(.2,-1.0,k),lerp(4.4,5.6,k),lerp(44,40.5,k)],[-5.4,3.4,29.6],40,0,t,[STV]);ov.push(()=>{lab('STEVE (41 SNOOZES)',[-5.6,9.4,28.6],44,'#ffffff');if(t>word('a4',8))lab('"MORNING!"',[-5.6,1.9,33.2],40,'#7ef0b0')})}},
 a5(t){world(t);kF(t,'a5',{blink:1,mood:'smile',brow:.4});bob(K,'a5',t,.03);aim(K.aL,.3,-.2,1);bedCam(t,0,.3);
  ov.push(()=>{if(t>word('a5',3))lab('14 ALARMS',[CRP[0]+.2,3.4,CRP[2]-.6],48,'#ffd92e')})},
 a6(t){world(t);gF(t,'a6',{brow:.9,look:[.6,-.2]});bob(GM,'a6',t);aim(GM.aR,.05,.5,1);grCam(t,1);ov.push(()=>{if(t>word('a6',3))lab('= 14 SNOOZES',[GP[0]+.1,6.8,GP[1]],44,'#ff5a4d')})},
 h2(t){world(t);D.g.visible=false;LI.g.visible=false;bin.visible=false;const i=HITS.filter(x=>t>=x-.25).length-1;K.f({blink:1,mood:'grit',brow:-.6});if(i>=0)slap(K,t,HITS[i],Mtop());
  const k=ss(cl((t-L.h2.start+.1)/1.2));look([lerp(5.5,9,k),lerp(5.5,10,k),lerp(10,27,k)],[lerp(.6,0,k),lerp(2.6,8,k),lerp(-3.6,-6,k)],40,i>=0&&t-HITS[i]<.12?.06:0,t,[K]);
  const j=HITS.filter(x=>t>=x+.03).length-1;ov.push(()=>{if(j>=0)lab(['SNOOZE! (DOG)','SNOOZE! (CAR)','SNOOZE! (BUS)','SNOOZE! (BUILDING)'][j],[0,hM(t)+3.2,-6],46,'#ffd92e')})},
 b1(t){world(t);kF(t,'b1',{blink:0,wide:.7,brow:.4,look:[0,.8],mood:'flat'});bob(K,'b1',t,.03);aim(K.aR,.2,.9,-.2);
  look([1.2,3.0,10.5],[.2,6.2,-4],46,0,t,[K]);ov.push(()=>{if(t>word('b1',8)){const p=btnTop();lab('SNOOZE BUTTON (KING SIZE)',[p.x,p.y+2.0,p.z],42,'#ffd92e')}})},
 b2(t){world(t);if(t<L.b2.end+.12){kF(t,'b2',{blink:1,mood:'smile',brow:.5});topCam(t,8.6)}
  else{const a=t-L.b2.end-.12;K.f({blink:1,mood:'smile'});look([lerp(1,3,ss(a/1.2)),lerp(3.5,3.0,ss(a/1.2)),lerp(30,40,ss(a/1.2))],[0,lerp(12,24,ss(a/1.2)),-12],50,.02,t);
   ov.push(()=>{const p=btnTop();lab('KEVIN (HOLDING SNOOZE)',[p.x,p.y+2.5,p.z],38,'#ffffff');if(a>.7)lab('THE MOUNTAIN (SECOND BIGGEST NOW)',[-34,40,-112],34,'#c9f0ff')})}},
 c1(t){world(t);LI.f({open:m('c1',t),mood:'flat',wide:1,brow:-1,look:[0,.9]});LI.body.position.y=.06*m('c1',t);aim(LI.aR,.7,.75,-.1);aim(LI.aL,-.7,.75,-.1);
  look([BINP[0]-2.2,2.4,BINP[1]+8.6],[BINP[0]-.4,5.2,BINP[1]-2],44,0,t,[LI]);ov.push(()=>{lab('IT IS BLOCKING THE SUN',[0,30,-14],40,'#ffffff')})},
 c2(t){world(t);kF(t,'c2',{blink:1,mood:'smile',brow:.6});bob(K,'c2',t,.03);topCam(t,7.4);ov.push(()=>{lab('ZZZ',[btnTop().x+3.4,btnTop().y+2,btnTop().z],60,'#7ef0b0');lab('(9 HOURS LATER)',[btnTop().x-1.5,btnTop().y+1.5,btnTop().z+1.4],38,'#ffffff')})},
 c3(t){world(t);gF(t,'c3',{look:[0,.9],brow:.9});bob(GM,'c3',t);aim(GM.aR,.3,1,.3);look([GP[0]+1.2,2.6,GP[1]+8.2],[GP[0]+.1,5.0,GP[1]],42,0,t,[GM]);
  ov.push(()=>{if(t>word('c3',2))lab('(THERE IS NO BREAKFAST)',[GP[0]+.3,1.3,GP[1]+1],36,'#ffffff')})},
 c4(t){world(t);const u=ss(cl((t-tUp)/.22));K.f({open:m('c4',t),mood:'flat',wide:1,brow:1,blink:u<.3?1:0});const p=btnTop();
  look([p.x+lerp(1.9,.4,u),p.y+lerp(6.8,4.3,u),p.z+lerp(.8,9.5,u)],[p.x+lerp(1.6,0,u),p.y+lerp(.4,3.5,u),p.z],40,0,t,[K],lerp(PI/2,0,u));ov.push(()=>{if(t>tUp+.15)lab('*CLICK*',[p.x,p.y-.3,p.z+1],44,'#ff5a4d')})},
 h3(t){world(t);const a=t-tRing;
  if(t<tJ1){const p=btnTop();K.f({open:.9,wide:1,brow:1});look([p.x+7,p.y+3,p.z+22],[p.x,p.y-1,p.z],44,.12,t,[K]);ov.push(()=>{big('BRRRRRRING','#ff5a4d',1+.05*sin(t*60),620,-.08,130)})}
  else{const b=t-tJ1;look([2,lerp(9,7,ss(b/2)),48],[0,lerp(20,9,ss(b/2.2)),lerp(-10,-2,ss(b/2))],52,b<.4||(t>tH2-.05&&t<tH2+.3)||(t>tTop1-.05&&t<tTop1+.35)?.25:0,t);
   ov.push(()=>{const r=play(kP[0],t);lab('KEVIN',[r[0],r[1]+2.2,r[2]],40,'#ffffff');if(t>tTop0+.2)big('TIMBER!','#ffd92e',back((t-tTop0-.2)/.12),560,-.1,150)})}},
 d1(t){world(t);kF(t,'d1',{wide:1,brow:1,look:[0,.2],mood:'flat'});bob(K,'d1',t,.04);aim(K.aL,-.6,.5,.6);aim(K.aR,.6,.5,.6);K.body.position.x=.04*sin(t*70);
  look([.5,4.5,7.4],[.1,4.0,-1.2],38,0,t,[K]);ov.push(()=>{lab('(WIDE AWAKE)',[-.1,1.8,1.2],40,'#ffffff')})},
 d2(t){world(t);D.place(DP[0],0,DP[1],-.15);D.f({open:m('d2',t),mood:'flat',brow:.8,wide:.2,look:[-.4,0]});D.body.position.y=.06*m('d2',t);aim(D.aL,.15,.1,1);
  look([DP[0]-1.2,4.9,DP[1]+8.6],[DP[0]-.1,4.4,DP[1]],38,0,t,[D]);ov.push(()=>{lab('9:00 PM',[DP[0]-1.8,6.8,DP[1]],60,'#ffd92e')})},
 d3(t){world(t);const cut=word('d3',3)-.05;
  if(t>=tDay){K.f({blink:1,mood:'grit'});bedCam(t,1);ov.push(()=>{lab('6:00 AM',[-.8,3.4,-4.8],50,'#ffd92e');lab('*BRRRING*',[NCP[0]+.3,2.8,NCP[2]-.4],48,'#ff5a4d')})}
  else if(t<cut){gF(t,'d3',{look:[.6,-.4],brow:.7});bob(GM,'d3',t);aim(GM.aR,.6,-.2,.8);mug.visible=false;grCam(t,.5);ov.push(()=>{lab('NEW CLOCK (FROM GRANDMA)',[GP[0]+1.2,3.2,GP[1]+1],36,'#ffffff')})}
  else{K.f({wide:1,mood:'flat',look:[0,.3]});bedCam(t,0);ov.push(()=>{lab('KEVIN (STILL WIDE AWAKE)',[-.6,3.4,-4.8],38,'#ffffff')})}},
 d4(t){world(t);kF(t,'d4',{blink:1,mood:'grit',brow:-.4});slap(K,t,tS2,NCtop());bedCam(t,1);ov.push(()=>{if(t>=tS2)lab('SNOOZE #1',[NCP[0]+.3,3.4,NCP[2]-.4],46,'#ffd92e')})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const size=h=>h<.75?'A MUG':h<1.5?'TOASTER':h<3?'A DOG':h<6?'A CAR':h<12?'A BUS':h<23?'BUILDING':h<33?'A HILL':h<40?'MOUNTAIN':'MOUNTAIN+';
 const left=t=>{if(t<tGs)return["GREG2'S SNOOZES",'37',Y];if(t<L.a2.start)return["GREG2'S SNOOZES",'38',R_];if(t<tRing)return["KEVIN'S SNOOZES",String(snoozes(t)),snoozes(t)?(t>=tLie?R_:Y):G_];
  if(t<L.d1.start)return['ALARM','RINGING!',R_];if(t<tNight)return['KEVIN IS','AWAKE',G_];if(t<L.d3.start)return['TIME','9:00 PM',R_];if(t<tDay)return['NEXT ALARM','6:00 AM',Y];if(t<tS2)return['TIME','6:00 AM',Y];return["KEVIN'S SNOOZES",'1',Y]};
 const right=t=>{if(t<tGd)return["GREG2'S CLOCK",'FRIDGE',Y];if(t<L.a2.start)return["GREG2'S CLOCK",'GARAGE',R_];if(t<tRing)return["KEVIN'S CLOCK",size(hM(t)),hM(t)>1.5?R_:Y];if(t<tTop0)return["KEVIN'S CLOCK",'HOPPING',R_];
  if(t<L.d1.start)return["KEVIN'S CLOCK",'TIMBER!',R_];if(t<tNight)return["KEVIN'S BED",'BROKEN',R_];if(t<L.d3.start)return['KEVIN SLEPT','15 HOURS',Y];if(t<tS2)return['NEW CLOCK','A MUG',Y];return["KEVIN'S CLOCK",'TOASTER',R_]};
 const chg=[tGs,tGd,L.a2.start,tS1,...HITS,tLie,tRing,tTop0,L.d1.start,tNight,L.d3.start,tDay,tS2];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
