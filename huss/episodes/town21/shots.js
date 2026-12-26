import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,put,aim,canvasTex}=W;
// town21: In this town, you have to wait thirty minutes after eating before you go in the water. A heated town pool in the snowy street;
// the whole town ate lunch at twelve and stands round the pool staring at its watches. Greg2 eats one grape, jumps in, the water spits him out.
// Grandma's barbecue (Kevin's old burning pile, town12) sets Kevin's pants on fire. "It was ONE tiny pea!" Duck lifeguard: "Wait thirty minutes."
// Grandma keeps feeding him (burger, hot dog): every bite resets the clock and the fire spreads. Twist: the whole town ate at twelve, and it's 12:30:
// "Everybody IN!" The whole town cannonballs at once, the pool's water leaps out in one blob and lands on Kevin. Fire out, he never went in the water.
// Duck: "You're standing in it. And you ate a hot dog two minutes ago." The puddle spits him onto the barbecue. On fire again; "Have a sausage." "Wait thirty minutes." (loop)
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[],ON=[];const add=o=>{P.push(o);return o},on=o=>{add(o);ON.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tGg=.85,tGj=1.5,tGw=2.1,tGsp=3.5,TG=1.1;
 const tB1=L.a8.end+.02,tB1e=tB1+.3,tB2=L.a10.end+.02,tB2e=tB2+.3,tWait=L.a6.end,tThirty=word('b2',4),tIn=word('b2',5);
 const tJ=L.h2.start+.02,TJ=.85,tW=tJ+TJ+.1,tWl=tW+1.25,tGz=L.h3.start+.02,TK=1.5,tKl=tGz+TK,tSaus=L.d1.end+.02;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8);
 const beard=(c,col,len=1.3)=>{const g=G(at(box(1.1,len,.32,col,.12),0,-.05-len/2,.62));for(let i=0;i<3;i++)g.add(at(box(.3,.35,.3,col,.1),-.35+.35*i,-.05-len-.1+(i%2)*.12,.62));c.head.add(g);return g};
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 {const s=sign('LIFEGUARD',1.5,.42,{bg:'#ff3b30',fg:'#ffffff',border:'#ffffff',size:100});s.position.set(0,2.5,.68);D.body.add(s)}
 const whistle=G(at(cyl(.12,.12,.4,0xd0d4dc,10,{metalness:.5,roughness:.3}),0,0,0,PI/2,0,0));whistle.position.set(.25,.6,1.15);D.head.add(whistle);
 const swatch=G(at(cyl(.42,.42,.16,0xd0d4dc,20,{metalness:.4,roughness:.3}),0,0,0,PI/2,0,0),at(cyl(.36,.36,.02,0xffffff,20),0,0,.09,PI/2,0,0),at(box(.04,.28,.02,0xd11f33,.005),0,.1,.11),at(cyl(.08,.08,.16,0xd0d4dc,8),0,.5,0));swatch.position.set(0,-1.75,.35);D.aL.add(swatch);
 // the town (ate at twelve), with watches
 const WT=canvasTex(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,30,0,7);x.fill();x.fillStyle='#15151c';x.fillRect(30,10,4,24);x.fillRect(30,30,16,4)});
 const watch=c=>{const w=G(at(box(.98,.3,.98,0x15151c,.05),0,0,0));const f=new T.Mesh(new T.CircleGeometry(.24,16),new T.MeshBasicMaterial({map:WT}));f.position.set(0,0,.5);w.add(f);w.position.set(0,-1.25,0);c.aL.add(w);return w};
 const TWI=[0,1,2,3,4,5,6,7,9,10];
 const TWP=[[-3.6,-2.6],[-1.2,-2.7],[1.2,-2.6],[3.6,-2.7],[-6.3,.4],[-6.3,3.6],[6.3,.4],[6.3,3.6],[6.3,6.8],[-6.4,6.6]];
 const TW=TWI.map((ti,i)=>{const c=mk(ti);watch(c);return{c,p:TWP[i],ph:i*.7}});
 watch(GR);
 // ---------- props: food
 const grape=ball(.16,0x7b2f9e);GR.aR.add(grape);grape.position.set(0,-2.0,.25);
 const burger=W.burger(.34),hotdog=G(at(box(1.15,.34,.46,0xdb8d36,.16),0,0,0),at(cyl(.15,.15,1.4,0xb5452c,10),0,.14,0,0,0,PI/2),at(box(1.0,.05,.08,0xffd21a,.02),0,.3,0)),saus=G(at(cyl(.15,.15,1.2,0xb5452c,10),0,0,0,0,0,PI/2));
 const pea=ball(.14,0x5cc14a);K.aR.add(pea);pea.position.set(0,-2.05,.2);
 const spat=G(at(box(.1,1.0,.1,0x22252e,.03),0,-.4,0),at(box(.55,.06,.6,0x9aa4b4,.02,{metalness:.4}),0,-.95,.25));spat.position.set(0,-1.75,.2);GM.aR.add(spat);
 for(const f of[burger,hotdog,saus])add(f);
 // ---------- fire
 const FM=[0xff4a1a,0xff8a1f,0xffd21a].map(c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.92}));
 const CONE=new T.ConeGeometry(.28,1,7);CONE.translate(0,.5,0);
 const flame=(n,rx,rz,h=1,seed=1)=>{const g=G(),r=rng(seed),F=[];for(let i=0;i<n;i++){const k=new T.Mesh(CONE,FM[i%3]);const a=r()*2*PI;k.position.set(cos(a)*rx*r(),0,sin(a)*rz*r());k.userData={p:r()*6,s:.6+.6*r(),f:7+r()*6};g.add(k);F.push(k)}
  g.tick=(t,k)=>{g.visible=k>.01;for(const c of F){const u=c.userData;const s=k*h*u.s*(.75+.35*sin(t*u.f+u.p));c.scale.set(.8+.5*k,Math.max(.01,s),.8+.5*k)}};return g};
 const kfL=[K.lL,K.lR].map((l,i)=>{const f=flame(6,.5,.5,1.5,3+i);f.position.set(0,-1.5,.1);l.add(f);return f});
 const kfT=flame(9,.9,.45,1.05,9);kfT.position.set(0,-.2,.1);K.tor.add(kfT);
 const kfA=[K.aL,K.aR].map((a,i)=>{const f=flame(5,.42,.42,1.0,13+i);f.position.set(0,-.9,0);a.add(f);return f});
 const kfH=flame(7,.75,.7,1.5,21);kfH.position.set(0,1.55,0);K.head.add(kfH);
 const tFire=word('a2',8)-.05;const fireLv=t=>t<tFire?0:t<tWl?(t<tB1e?1:t<tB2e?2:3):t<tKl?0:3;
 const fireK=t=>{const lv=fireLv(t),g=t<tWl?ss(cl((t-tFire)/.25))*(.75+.4*cl((t-tFire)/5)):1;kfL.forEach(f=>f.tick(t,lv>=1?g:0));kfT.tick(t,lv>=2?ss(cl((t-(t<tWl?tB1:tKl))/.3)):0);kfA.forEach(f=>f.tick(t,lv>=3?ss(cl((t-(t<tWl?tB2:tKl))/.3)):0));kfH.tick(t,lv>=3?ss(cl((t-(t<tWl?tB2:tKl))/.3)):0)};
 // ---------- set: snowy street (town18-20), heated pool, lifeguard chair, barbecue, town clock
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of street.items)if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0))}
 const MT=new W.Mountain();MT.name='';
 const PC=[0,4],PX=4.5,PZ=5,WH=3,WY=2.6,WT_=.6;
 const TILE=W.studTex('#bfeeff','#9fdcf2','#dff7ff');TILE.repeat.set(6,2);
 const pool=on(G());{const rim=0xf4f4f6;
  for(const[x,z,w,d]of[[0,PC[1]-PZ-WT_/2,2*PX+2*WT_,WT_],[0,PC[1]+PZ+WT_/2,2*PX+2*WT_,WT_],[-PX-WT_/2,PC[1],WT_,2*PZ],[PX+WT_/2,PC[1],WT_,2*PZ]]){pool.add(at(box(w,WH,d,new T.MeshStandardMaterial({map:TILE,roughness:.5}),.04),x,WH/2,z));pool.add(at(W.studs(w+.1,.3,d+.1,rim),x,WH+.15,z))}
  pool.add(at(box(2*PX,.1,2*PZ,0x6fd0f5,.02),0,.06,PC[1]));for(let i=0;i<4;i++)pool.add(at(box(.12,.12,2*PZ-.4,0x2f6fd0,.02),-PX+1.8*(i+.5)+.0,.14,PC[1]));
  const lad=G(at(cyl(.07,.07,3.6,0xd0d4dc,8,{metalness:.5}),-.5,1.8,0),at(cyl(.07,.07,3.6,0xd0d4dc,8,{metalness:.5}),.5,1.8,0));for(let i=0;i<3;i++)lad.add(at(cyl(.05,.05,1,0xd0d4dc,8,{metalness:.5}),0,.8+i*.9,0,0,0,PI/2));lad.position.set(PX-1.2,0,PC[1]+PZ+WT_+.15);pool.add(lad)}
 const WMAT=new T.MeshStandardMaterial({color:0x2fa8ea,transparent:true,opacity:.86,roughness:.08,metalness:.1,emissive:0x0a4a7a,emissiveIntensity:.35});
 const water=add(new T.Mesh(new T.PlaneGeometry(2*PX,2*PZ,24,24),WMAT));water.rotation.x=-PI/2;water.position.set(0,WY,PC[1]);
 const wpos=water.geometry.attributes.position,w0=Float32Array.from(wpos.array);
 const wave=t=>{for(let i=0;i<wpos.count;i++){const x=w0[i*3],y=w0[i*3+1];wpos.array[i*3+2]=.06*sin(x*1.3+t*2.2)+.05*sin(y*1.7-t*1.8)}wpos.needsUpdate=true};
 const ps=on(sign('TOWN POOL\n(HEATED) (IT\'S DECEMBER)',6.2,2.0,{bg:'#2fa8ea',fg:'#ffffff',border:'#15151c',size:90}));ps.position.set(0,7.6,-5.2);
 for(const x of[-2.9,2.9])on(at(box(.18,7,.18,0x9a6a3c,.03),x,3.5,-5.3));
 const s1=on(sign('POOL RULE #1:\nWAIT 30 MIN AFTER EATING\n(THE WATER KNOWS)',3.2,1.7,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70,post:true}));s1.position.set(-7.7,3.7,1.8);s1.rotation.y=.5;
 const s2=on(sign('TOWN LUNCH: 12:00\n(EVERYBODY. ONE SITTING.)',3.2,1.5,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:70,post:true}));s2.position.set(7.7,3.7,-1.2);s2.rotation.y=-.5;
 const s3=on(sign('SPLASH = HUSS!',2.6,.9,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90,post:true}));s3.position.set(7.6,3.4,10.5);s3.rotation.y=-.6;
 // lifeguard chair
 const CH=[-7.0,0,10.6];const chair=on(G());{const wh=0xffffff;for(const x of[-.8,.8])for(const z of[-.7,.7])chair.add(at(box(.2,3.3,.2,wh,.04),x,1.65,z));chair.add(at(box(1.9,.25,1.7,0xff3b30,.06),0,3.35,0),at(box(1.9,1.6,.2,wh,.05),0,4.2,-.85));for(let i=0;i<3;i++)chair.add(at(box(1.6,.12,.12,wh,.03),0,.8+i*.85,.75));
  const ring=new T.Mesh(new T.TorusGeometry(.6,.2,10,24),W.mat(0xff3b30));ring.position.set(0,2.0,.92);chair.add(ring);for(let i=0;i<4;i++){const b=box(.22,.42,.42,0xffffff,.04);b.position.set(.6*cos(i*PI/2),2.0+.6*sin(i*PI/2),.92);chair.add(b)}
  const s=sign('(CAN\'T SWIM)',1.6,.5,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:100});s.position.set(0,2.9,.86);chair.add(s)}chair.position.set(...CH);chair.rotation.y=.55;
 // barbecue = Kevin's old pile, still burning since town12
 const BBQ=[4.6,0,16.2];const grill=on(G());{grill.add(at(box(3.2,.9,2.0,0x22252e,.12),0,2.1,0));for(const x of[-1.3,1.3])for(const z of[-.8,.8])grill.add(at(box(.18,1.7,.18,0x22252e,.03),x,.85,z));
  for(let i=0;i<7;i++)grill.add(at(box(.06,.06,1.9,0x9aa4b4,.01,{metalness:.5}),-1.35+i*.45,2.6,0));const pile=G();const r=rng(4);for(let i=0;i<9;i++)pile.add(at(box(.5+r()*.6,.25,.3+r()*.4,[0x6b4423,0x3b2a1a,0xd8352a][i%3],.04),(r()-.5)*2.4,2.5,(r()-.5)*1.5,0,r()*3,0));grill.add(pile)}
 grill.position.set(...BBQ);
 const gfire=flame(14,1.3,.75,1.1,31);gfire.position.set(0,2.55,0);grill.add(gfire);
 const bs=on(sign('GRANDMA\'S BARBECUE\n(KEVIN\'S OLD HOUSE)',2.6,1.2,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80,post:true}));bs.position.set(BBQ[0]+2.3,3.3,BBQ[2]-1.2);bs.rotation.y=-.4;
 // the town clock (clock from town20)
 const FT=canvasTex(256,256,x=>{x.fillStyle='#fffdf4';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.fillStyle='#15151c';for(let i=0;i<12;i++){const a=i/12*6.283;x.save();x.translate(128+cos(a)*108,128+sin(a)*108);x.rotate(a);x.fillRect(-9,-3,18,6);x.restore()}x.font='900 46px Inter';x.textAlign='center';x.textBaseline='middle';[['12',128,44],['3',214,130],['6',128,214],['9',42,130]].forEach(([s,a,b])=>x.fillText(s,a,b))});
 const tclock=on(G());let hrH,mnH;{const b=cyl(.9,.9,.4,0x2f6fd0,32);b.rotation.x=PI/2;tclock.add(b);const fc=new T.Mesh(new T.CircleGeometry(.8,32),new T.MeshStandardMaterial({map:FT,roughness:.5}));fc.position.z=.21;tclock.add(fc);hrH=G(at(box(.09,.4,.03,0x15151c,.01),0,.18,0));mnH=G(at(box(.06,.62,.03,0x15151c,.01),0,.28,0));hrH.position.z=.24;mnH.position.z=.27;tclock.add(hrH,mnH,at(ball(.07,0xd11f33),0,0,.29));
  const s=sign('TOWN CLOCK',1.8,.45,{bg:'#ffffff',fg:'#15151c',border:'#15151c',size:90});s.position.set(0,1.25,0);tclock.add(s);on(at(box(.25,6.3,.25,0x2a2f3c,.04),6.6,3.15,-4.6))}
 tclock.position.set(6.6,7.2,-4.4);tclock.rotation.y=-.35;
 const setClock=t=>{const mm=t<tThirty?Math.min(29.9,29+cl((t-(tThirty-25))/25)*.9):30+(t-tThirty)/60;mnH.rotation.z=-mm/60*2*PI;hrH.rotation.z=-(12+mm/60)/12*2*PI};
 // ---------- particles: spray, steam, the water blob, puddle, geysers
 const NSP=240,spray=new T.InstancedMesh(new T.SphereGeometry(.22,8,6),new T.MeshStandardMaterial({color:0xbfeeff,roughness:.2,emissive:0x2a6a9a,emissiveIntensity:.3}),NSP);spray.frustumCulled=false;on(spray);
 const SPR=rng(9),SPD=Array.from({length:NSP},()=>[SPR()*2*PI,SPR(),SPR(),.6+SPR()*.8]);
 const EV=[{t:tGw,p:[-2.2,WY,6.2],r:1.0,v:9},{t:tJ+TJ-.05,p:[0,WY,PC[1]],r:3.8,v:13},{t:tWl,p:[-.6,1.2,11.3],r:2.2,v:10},{t:tGz,p:[-.6,.2,11.3],r:1.4,v:15}];
 const M4=new T.Matrix4(),Q0=new T.Quaternion(),S3=V();
 const sprayAt=t=>{for(let i=0;i<NSP;i++){const e=EV[i%EV.length],[a,r1,r2,sc]=SPD[i],u=t-e.t;let s=0,x=0,y=-50,z=0;if(u>0&&u<1.3){const R=e.r*(.3+.7*r1),hv=3+5*r2,vv=e.v*(.5+.6*r2);x=e.p[0]+cos(a)*(R+hv*u);z=e.p[2]+sin(a)*(R+hv*u);y=e.p[1]+vv*u+.5*W.GRAV*u*u;s=y>.05?sc*(1-u/1.3):0}M4.compose(S3.set(x,y,z),Q0,V(s,s,s));spray.setMatrixAt(i,M4)}spray.instanceMatrix.needsUpdate=true};
 const NST=60,steam=new T.InstancedMesh(new T.SphereGeometry(.5,8,6),new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.45,roughness:1}),NST);steam.frustumCulled=false;on(steam);const STR=rng(15),STD=Array.from({length:NST},()=>[STR(),STR(),STR()]);
 const steamAt=t=>{for(let i=0;i<NST;i++){const[a,b,c]=STD[i];let x,y,z,s;if(i<40){const u=((t*.35+c)%1);x=(a-.5)*2*PX*.9;z=PC[1]+(b-.5)*2*PZ*.9;y=WY+u*4;s=t<tW?(.5+a)*sin(PI*u):0}else{const u=((t*.6+c)%1);x=-.6+(a-.5)*1.6;z=11.3+(b-.5)*1.2;y=1+u*6;s=t>tWl&&t<tGz?(.6+a)*sin(PI*u)*cl(1-(t-tWl-3)/1):0}M4.compose(S3.set(x,y,z),Q0,V(s,s,s));steam.setMatrixAt(i,M4)}steam.instanceMatrix.needsUpdate=true};
 const NB=150,blob=new T.InstancedMesh(new T.SphereGeometry(1,12,8),WMAT,NB);blob.frustumCulled=false;add(blob);const BR=rng(33),BD=Array.from({length:NB},()=>{const v=V(BR()-.5,BR()-.5,BR()-.5).normalize();return[v,.35+.65*Math.cbrt(BR()),.5+.6*BR()]});
 const KP=[-.6,0,11.3],B0=V(0,WY,PC[1]),B1=V(KP[0],3.6,KP[2]),BH=17;
 const blobAt=t=>{const u=(t-tW)/(tWl-tW);blob.visible=u>0&&u<1.5;if(!blob.visible)return;for(let i=0;i<NB;i++){const[d,r,s]=BD[i];let p,sc;
  if(u<=1){const c=B0.clone().lerp(B1,u);c.y+=BH*4*u*(1-u);const R=lerp(4.2,2.6,ss(cl(u*2))),k=lerp(.18,1,ss(cl(u*3)));p=c.add(V(d.x*R*r,d.y*R*r*k+.4*(1-k),d.z*R*r));sc=s*lerp(1.2,1.0,u)}
  else{const a=(u-1)*(tWl-tW),R=2.6*r;p=V(B1.x+d.x*(R+10*a),Math.max(.2,B1.y+d.y*R+6*a*(.5+r)+.5*W.GRAV*a*a),B1.z+d.z*(R+10*a));sc=s*cl(1-a/.6)}
  M4.compose(p,Q0,V(sc,sc,sc));blob.setMatrixAt(i,M4)}blob.instanceMatrix.needsUpdate=true};
 const puddle=add(new T.Mesh(new T.CircleGeometry(1,40),WMAT));puddle.rotation.x=-PI/2;
 const puddleR=t=>t<tWl?0:t<L.h3.start?5.2*ss(cl((t-tWl)/.35)):5.2*(1-ss(cl((t-L.h3.start)/.45)));
 const bub=add(G());for(let i=0;i<12;i++){const b=ball(.25,0xbfeeff);b.userData.a=i*2.4;bub.add(b)}
 const GCOL=new T.CylinderGeometry(.85,1.05,1,16);GCOL.translate(0,.5,0);const GEY=()=>{const g=G(new T.Mesh(GCOL,WMAT));for(let i=0;i<8;i++)g.add(at(ball(.7,0xe6f8ff),cos(i*.8)*.7,1,sin(i*.8)*.7));return g};
 const gyA=add(GEY()),gyC=add(GEY());
 const geyser=(g,t,t0,x,y,z,H)=>{const a=t-t0;g.visible=a>-.3&&a<1.4;if(!g.visible)return;const h=a<0?.3*(1+a/.3):a<.25?lerp(.3,H,back(a/.25)):a<.75?H*(1+.03*sin(a*40)):H*(1-ss((a-.75)/.6));g.position.set(x,y,z);g.children[0].scale.set(1,Math.max(.05,h),1);g.children.slice(1).forEach((b,i)=>{b.position.y=h+.2*sin(t*20+i);b.scale.setScalar(.8+.3*sin(t*17+i*2))})};
 // snow
 const NS=380,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*26-13,SR()*18,SR()*40-12,.8+SR()*.8,SR()*6]);on(snow);const SM=new T.Matrix4();
 const snowAt=t=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%18+18)%18,z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- physics
 const S=new Sim(RAPIER,.75),R=rng(20);
 const fixed=(hx,hy,hz,x,y,z)=>S.w.createCollider(RAPIER.ColliderDesc.cuboid(hx,hy,hz).setTranslation(x,y,z).setCollisionGroups(0x0008FFFF));
 fixed(PX+WT_,WH/2,WT_/2,0,WH/2,PC[1]-PZ-WT_/2);fixed(PX+WT_,WH/2,WT_/2,0,WH/2,PC[1]+PZ+WT_/2);fixed(WT_/2,WH/2,PZ,-PX-WT_/2,WH/2,PC[1]);fixed(WT_/2,WH/2,PZ,PX+WT_/2,WH/2,PC[1]);
 fixed(1.6,1.3,1.0,BBQ[0],1.3,BBQ[2]);
 const park=x=>{const p=S.doll([x,-100,0],[0,0,0]);p.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});return p};
 const gP=park(60),kP=park(75),tP=TW.map((_,i)=>park(90+i*12));
 // grill bits that fly when Kevin lands on it
 const GB=[];for(let i=0;i<6;i++){const sh=i<4?['box',1.2,.3,.3]:['box',.8,.5,.8];const b=S.add(sh,[BBQ[0]-1.0+i*.4,2.95,BBQ[2]-.5+(i%2)*.8],{dens:.3,groups:0x0004FFFF});b.setGravityScale(0,true);GB.push(b)}
 const GBM=GB.map((b,i)=>add(i<4?G(at(cyl(.15,.15,1.2,0xb5452c,10),0,0,0,0,0,PI/2)):W.burger(.33)));
 const OFF=[[0,2.98,0],[0,4.62,0],[-1.47,2.96,0],[1.47,2.96,0],[-.49,1.0,0],[.49,1.0,0]];
 const tele=(Pp,f,v,w)=>{Pp.forEach((b,i)=>{const o=OFF[i];b.setTranslation({x:f[0]+o[0],y:f[1]+o[1],z:f[2]+o[2]},true);b.setRotation({x:0,y:0,z:0,w:1},true);b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)})};
 const ball_=(p,tg,Tf)=>({x:(tg[0]-p[0])/Tf,y:(tg[1]-p[1])/Tf-.5*W.GRAV*Tf,z:(tg[2]-p[2])/Tf});
 const GW=[-2.2,0,6.2],TGT=TW.map((_,i)=>[-3.2+6.4*((i*.37)%1),1.0,PC[1]-3.6+7.2*((i*.61+.2)%1)]);
 S.run(TM.dur+.3,t=>{
  if(!S.g&&t>=tGsp){S.g=1;const f=[GW[0],GW[1]+.6,GW[2]];tele(gP,f,ball_([f[0],f[1]+2.98,f[2]],[-5.8,1.0,15.4],TG),{x:4,y:2,z:-3})}
  if(!S.tj&&t>=tJ){S.tj=1;TW.forEach((w,i)=>{const f=[w.p[0],.35,w.p[1]];tele(tP[i],f,ball_([f[0],f[1]+2.98,f[2]],TGT[i],TJ*(.92+.16*R())),{x:(R()-.5)*6,y:(R()-.5)*4,z:(R()-.5)*6})})}
  if(!S.kk&&t>=tGz){S.kk=1;const f=[KP[0],.35,KP[2]];tele(kP,f,ball_([f[0],f[1]+2.98,f[2]],[BBQ[0],3.6,BBQ[2]+.2],TK),{x:1,y:3,z:-4})}
  if(!S.gb&&t>=tKl-.05){S.gb=1;GB.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:(R()-.5)*10,y:12+R()*8,z:(R()-.2)*9},true);b.setAngvel({x:(R()-.5)*12,y:(R()-.5)*8,z:(R()-.5)*12},true)})}});
 // ---------- helpers
 const C=[K,GM,D,GR,...TW.map(w=>w.c)];
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0);c.g.quaternion.identity()}street.visible=true;MT.g.visible=false};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Math.min(1300,Y_)),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const ids=TM.lines.map(l=>l.id);
 const mouthW=()=>K.head.localToWorld(V(0,.12,.8));
 const handW=(c,arm)=>{c.g.updateMatrixWorld(true);return arm.localToWorld(V(0,-1.7,.3))};
 const GP=[2.4,0,14.2],DPOS=[CH[0],2.25,CH[2]];
 // food flying from Grandma's left hand into Kevin's mouth, then eaten
 const FOOD=[[burger,tB1,L.a8.start],[hotdog,tB2,L.a10.start],[saus,tSaus,L.d1.start]];
 const foodAt=t=>{for(const[f,t1,t0]of FOOD){f.visible=false;if(t<t0-.05)continue;K.g.updateMatrixWorld(true);GM.g.updateMatrixWorld(true);
  const hp=GM.aL.localToWorld(V(0,-1.75,.35)),mp=mouthW();let p,s=1;
  if(t<t1)p=hp;else if(t<t1+.28){const u=(t-t1)/.28;p=hp.clone().lerp(mp,u);p.y+=2.2*4*u*(1-u)}else{const a=t-t1-.28;s=.5*(1-ss(cl((a-.5)/1.0)));if(s<=0)continue;p=K.head.localToWorld(V(0,-.05,.85))}
  f.visible=true;f.position.copy(p);f.scale.setScalar(s*(f===burger?1:.85));f.rotation.set(0,t<t1?0:.4+3*cl(t-t1),0)}};
 // townies at the pool, staring at their watches
 const townAt=t=>{TW.forEach((w,i)=>{const c=w.c;if(t<tJ){c.g.visible=true;c.place(w.p[0],0,w.p[1],0);c.idle(t+w.ph);const up=t>=tIn-.05;c.head.rotation.x=up?-.1:.42;c.head.rotation.y=up?0:.3;aim(c.aL,up?-.7:.55,up?.9:.25,up?.1:1);if(up)aim(c.aR,.7,.9,.1);c.f({blink:up?0:((t+w.ph)%3.3)<.12?1:0,mood:up?'smile':'flat',look:up?[0,.3]:[-.3,-.9],wide:up?.5:0})}else c.rag(tP[i].map(b=>play(b,t)))})};
 const aimW=(c,arm,d)=>{const q=c.g.quaternion.clone().multiply(new T.Quaternion().setFromEuler(c.body.rotation)).invert();const v=V(...d).applyQuaternion(q);aim(arm,v.x,v.y,v.z)};
 // Kevin: standing at the pool, or running in, or ragdoll, or lying on the grill
 const QG=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(1,0,0),V(0,0,-1),V(0,1,0)));const KG=[BBQ[0]-1.9,0,BBQ[2]+.7];
 const kevAt=t=>{K.g.visible=true;
  if(t<L.a2.start-.2){K.g.visible=false;return}
  if(t<L.a3.start-.05){K.place(KG[0],0,KG[2],.15);K.idle(t);return}
  if(t<tGz){K.place(KP[0],0,KP[2],.3);K.idle(t);return}
  if(t<L.d1.start-.05){K.rag(kP.map(b=>play(b,t)));return}
  K.place(BBQ[0],.75,BBQ[2]+.1,0);K.lL.rotation.x=K.lR.rotation.x=-1.45;aim(K.aL,-.3,1,.1+.25*sin(t*13));aim(K.aR,.3,1,.1+.25*cos(t*12));K.body.position.x=.04*sin(t*40)};
 // ---------- the world in every shot
 const world=t=>{street.visible=true;st.light('day');st.s.fog=new T.Fog(0xe4f2ff,120,300);snowAt(t);
  ON.forEach(o=>o.visible=true);
  MT.g.visible=true;MT.place(-34,0,-112,.25);MT.reset();MT.f({blink:1,mood:'smile'});MT.snore(t);
  water.visible=t<tW+.05;wave(t);water.position.y=WY;sprayAt(t);steamAt(t);blobAt(t);setClock(t);
  const pr=puddleR(t);puddle.visible=pr>.05;puddle.scale.setScalar(Math.max(.01,pr));puddle.position.set(KP[0],.07,KP[2]);
  bub.visible=t>L.c4.start-.1&&t<L.h3.start+.1;bub.children.forEach((b,i)=>{const u=((t*1.6+i/12)%1);b.position.set(KP[0]+2.4*cos(b.userData.a)*(.3+.7*((i*.37)%1)),.1+u*.5,KP[2]+2.4*sin(b.userData.a)*(.3+.7*((i*.61)%1)));b.scale.setScalar(sin(PI*u))});
  geyser(gyA,t,tGsp-.05,GW[0],WY-.2,GW[2],9);geyser(gyC,t,tGz-.05,KP[0],0,KP[2],10);
  gfire.tick(t,t>=tKl?1.9*(1+.6*Math.exp(-(t-tKl)*2)):1);
  GB.forEach((b,i)=>put(GBM[i],play(b,t)));
  townAt(t);
  // Greg2
  if(t<tGsp){GR.g.visible=true;let x=-3.0,y=0,z=11.4;if(t>=tGj){const u=cl((t-tGj)/(tGw-tGj));x=lerp(-3.0,GW[0],u);z=lerp(11.4,GW[2],u);y=t<tGw?lerp(0,0,u)+7.5*4*u*(1-u):-.2+.12*sin(t*6)}
   GR.place(x,y,z,t<tGj?0:PI);GR.idle(t);grape.visible=t<tGg+.1;
   if(t<tGg+.1){const u=ss(cl((t-.35)/(tGg-.35)));aim(GR.aR,lerp(.3,-.25,u),lerp(-.6,.95,u),lerp(1,.35,u));aim(GR.aL,.5,.25,1);GR.head.rotation.x=.1}
   else if(t<tGj){aim(GR.aL,.5,.25,1);GR.head.rotation.x=.3}else if(t<tGw){aim(GR.aL,-.5,1,0);aim(GR.aR,.5,1,0);GR.lL.rotation.x=GR.lR.rotation.x=-1.2}
   else{aim(GR.aL,-.9,.4,0);aim(GR.aR,.9,.4,0)}GR.f({blink:0,mood:t<tGw?'smile':'flat',wide:t>tGsp-.6?1:0,brow:t>tGsp-.6?-1:0,open:t>tGj&&t<tGw?.6:0})}
  else GR.rag(gP.map(b=>play(b,t)));
  // the duck in his chair
  D.place(DPOS[0],DPOS[1],DPOS[2],.55);D.idle(t);D.lL.rotation.x=D.lR.rotation.x=-1.45;D.f({mood:'flat',brow:.8,wide:.2});aim(D.aR,.2,-.6,.8);aim(D.aL,.2,-.6,.8);
  // Grandma
  if(t<L.a4.start-.05){GM.place(BBQ[0]-.2,0,BBQ[2]-1.9,0);aim(GM.aR,.2,.1+.35*sin(t*7),1)}else if(t<L.d1.start-.05){GM.place(GP[0],0,GP[2],-.55);aim(GM.aR,.3,-.8,.5)}else{GM.place(BBQ[0]-2.6,0,BBQ[2]+.7,.35);aim(GM.aR,.3,-.8,.5)}
  GM.idle(t);GM.f({mood:'smile',brow:.6,blink:(t%3.7)<.12?1:0});
  if(t>=L.a8.start-.05&&t<tB1+.05||t>=L.a10.start-.05&&t<tB2+.05||t>=L.d1.start-.05&&t<tSaus+.05)aim(GM.aL,-.55,.35,1);
  // Kevin
  kevAt(t);fireK(t);pea.visible=t>=L.a5.start-.1&&t<L.a6.start;kMark.visible=badge.visible=true;foodAt(t)};
 // camera occlusion: hide characters between the camera and the target
 const OCC=()=>[[K],[GM],[D],[GR],...TW.map(w=>[w.c])];
 const cpos=c=>c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[],roll=0)=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const[c,...x]of OCC()){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<4.5){c.g.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<2.3)c.g.visible=false}
  st.look(cp,tp,fov,roll,sh,t)};
 for(const o of[...P,...C.map(c=>c.g),MT.g])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});const dF=(t,id,f={})=>D.f({open:m(id,t),mood:'flat',brow:.8,wide:.2,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y=k*m(id,t)};
 const kCam=(t,k=0,dx=0)=>look([KP[0]+.9+dx,lerp(4.9,4.7,k),KP[2]+lerp(7.6,6.6,k)],[KP[0]+.15,4.3,KP[2]],38,0,t,[K]);
 const gCam=(t,k=0)=>look([GP[0]-.4,lerp(4.9,4.7,k),GP[2]+lerp(7.6,6.8,k)],[GP[0]-.05,4.35,GP[2]],38,0,t,[GM]);
 const dCam=(t,k=0)=>look([DPOS[0]+2.6,lerp(7.3,7.1,k),DPOS[2]+lerp(7.4,6.6,k)],[DPOS[0]+.35,6.55,DPOS[2]],38,0,t,[D]);
 const twoCam=t=>look([1.4,5.4,23.5],[.9,3.8,12.6],44,0,t,[K,GM]);
 const pk=(t,w)=>t>w&&t<w+.22?.05:0;
 // ---------- shots
 const shot={
 a1(t){world(t);const k=ss(cl(t/3.4));look([lerp(4.2,2.6,k),lerp(12.8,11.2,k),lerp(28,25,k)],[lerp(-.6,-1.6,k),lerp(2.8,3.4,k),lerp(5.5,7.5,k)],46,t>tGsp&&t<tGsp+.3?.08:0,t,[GR]);
  ov.push(()=>{if(t<tGj)lab('GREG2 (ATE 1 GRAPE)',[-3.0,6.6,11.4],40,'#ffffff');if(t<tGj+.3)lab('THE WHOLE TOWN (WAITING)',[0,7.4,-2.6],36,'#ffd92e');if(t>=tGsp-.05)big('SPLOOSH!','#7fd3ff',back((t-tGsp+.05)/.12),620,-.1,140)})},
 h1(t){world(t);const a=t-L.h1.start;look([lerp(0,-2,ss(a/1)),lerp(8,6.5,ss(a/1)),29],[lerp(-4,-5.6,ss(a/.9)),lerp(4.5,1.6,ss(a/.9)),lerp(11,15,ss(a/.9))],44,a>.7&&a<1?.08:0,t,[GR]);
  ov.push(()=>{const r=play(gP[0],t);lab('GREG2 (WAITED 2 SECONDS)',[r[0],r[1]+2.6,r[2]],38,'#ffffff')})},
 a2(t){world(t);const f=t>tFire;kF(t,'a2',{wide:f?1:0,brow:f?1:.3,look:f?[0,-.8]:[.3,0],mood:f?'flat':'smile'});bob(K,'a2',t,.03);
  look([KG[0]+.9,4.7,KG[2]+10.8],[KG[0]+.9,3.0,KG[2]-1],44,f&&t<tFire+.25?.05:0,t,[K,GM]);
  ov.push(()=>{if(f)lab('*FWOOSH*',[KG[0],1.6,KG[2]+1.4],50,'#ff8a1f')})},
 a3(t){world(t);kF(t,'a3',{wide:1,brow:1,look:[0,.3]});K.body.position.y=.35*Math.abs(sin(t*9));aim(K.aL,-.6,.8,.3);aim(K.aR,.6,.8,.3);K.aL.rotation.z-=.3*sin(t*14);
  look([KP[0]+2.2,5.0,KP[2]+9.6],[KP[0]+.3,3.4,KP[2]],40,.02,t,[K]);ov.push(()=>{lab('THE WATER (RIGHT THERE)',[0,4.2,6],40,'#7fd3ff')})},
 a4(t){world(t);gF(t,'a4',{brow:-.5,wide:.6,look:[-.6,0]});bob(GM,'a4',t);aim(GM.aR,.95,.55,.25);gCam(t,ss(cl((t-L.a4.start)/1.2)))},
 a5(t){world(t);kF(t,'a5',{wide:.5,brow:1,look:[.5,.2]});bob(K,'a5',t,.03);aim(K.aR,.3,.95,.25);K.idle(t);kCam(t,0,.2);ov.push(()=>{K.g.updateMatrixWorld(true);const p=pea.getWorldPosition(V());lab('1 PEA',[p.x+.2,p.y+.8,p.z],46,'#7ef0b0')})},
 a6(t){world(t);dF(t,'a6');D.body.position.y=.05*m('a6',t);aim(D.aL,.6,.1,1);dCam(t,ss(cl((t-L.a6.start)/1)));ov.push(()=>{lab('STOPWATCH: 30:00',[DPOS[0]-.6,4.6,DPOS[2]+1.4],40,'#ffd92e')})},
 a7(t){world(t);kF(t,'a7',{wide:1,brow:-.8,mood:'grit'});bob(K,'a7',t,.04);aim(K.aL,-.7,.7,.4);aim(K.aR,.7,.7,.4);const w=word('a7',7)-.03;if(t<w)kCam(t,0);else look([KP[0]+.7,4.7,KP[2]+5.6],[KP[0]+.15,4.25,KP[2]],38,pk(t,w),t,[K])},
 a8(t){world(t);if(t<L.a8.end){gF(t,'a8',{brow:1,wide:.5,look:[-.4,.2]});bob(GM,'a8',t);gCam(t,ss(cl((t-L.a8.start)/1.4)))}
  else{K.f({wide:1,brow:1,open:t<tB1+.25?.8:0});twoCam(t);ov.push(()=>{if(t>tB1+.25)lab('*CHOMP*',[KP[0]+.2,6.0,KP[2]],46,'#ffd92e')})}},
 a9(t){world(t);K.f({open:.15+.3*m('a9',t),wide:.8,brow:-1,look:[.6,0]});bob(K,'a9',t,.04);aim(K.aR,.6,.5,.7);kCam(t,ss(cl((t-L.a9.start)/1.2)));
  ov.push(()=>{if(t>word('a9',3))lab('RESET: 30:00',[KP[0]-.9,6.5,KP[2]],44,'#ff5a4d')})},
 a10(t){world(t);if(t<L.a10.end){gF(t,'a10',{brow:.9,look:[-.6,.1]});bob(GM,'a10',t);gCam(t,ss(cl((t-L.a10.start)/2)));ov.push(()=>{if(t>word('a10',4))lab('(HE IS ON FIRE)',[GP[0]-.4,2.2,GP[2]+1],38,'#ffffff')})}
  else{K.f({wide:1,brow:1,open:t<tB2+.25?.8:0});twoCam(t);ov.push(()=>{if(t>tB2+.25)lab('*CHOMP*',[KP[0]+.2,6.4,KP[2]],46,'#ffd92e')})}},
 b1(t){world(t);const cut=word('b1',2)-.05;
  if(t<cut){kF(t,'b1',{wide:1,brow:1,look:[-.6,.6]});kCam(t,1)}
  else{const k=ss(cl((t-cut)/1.2));look([lerp(3,1.5,k),lerp(7.5,8.5,k),lerp(22,20,k)],[0,3.2,lerp(1,0,k)],46,0,t);ov.push(()=>{lab('THE WHOLE TOWN (ATE AT 12:00)',[0,6.6,-2.6],38,'#ffd92e')})}},
 b2(t){world(t);const cut=tIn-.12;
  if(t<cut){look([5.0,7.4,1.4],[6.6,7.2,-4.4],34,t>tThirty&&t<tThirty+.2?.04:0,t);ov.push(()=>{lab(t<tThirty?'12:29':'12:30',[6.4,5.7,-4.0],70,t<tThirty?'#ffffff':'#7ef0b0')})}
  else{kF(t,'b2',{wide:1,brow:1,look:[0,.4]});aim(K.aL,-.7,.9,.2);aim(K.aR,.7,.9,.2);bob(K,'b2',t,.06);look([KP[0]+1.6,6.0,KP[2]+11.5],[KP[0]-.2,4.2,KP[2]-3],44,0,t,[K])}},
 h2(t){world(t);const a=t-L.h2.start;const fl=t>tW?cl((t-tW)/(tWl-tW)):0,ex=ss(cl((t-tWl-.3)/1));
  look([lerp(6,3,ex),lerp(10.5,7,ex),lerp(33,24,ex)],[lerp(-.3,KP[0],ex),lerp(8,4,ex),lerp(6,KP[2],ex)],lerp(54,44,ex),(t>tJ+TJ-.1&&t<tJ+TJ+.25)||(t>tWl-.05&&t<tWl+.35)?.2:0,t);
  ov.push(()=>{if(t>tW&&t<tWl+.5)lab('THE WHOLE POOL',[B0.x+(B1.x-B0.x)*fl,WY+BH*4*fl*(1-fl)+4.5,B0.z+(B1.z-B0.z)*fl],46,'#7fd3ff');if(t>tWl)big('SPLOOOSH!','#7fd3ff',back((t-tWl)/.12),620,-.1,140)})},
 c1(t){world(t);kF(t,'c1',{wide:.3,brow:.8,mood:'smile',look:[.2,.3]});bob(K,'c1',t,.05);aim(K.aL,-.6,.9,.2);aim(K.aR,.6,.9,.2);kCam(t,ss(cl((t-L.c1.start)/1.6)));
  ov.push(()=>{if(t>word('c1',4))lab('FIRE: OUT',[KP[0]-.3,2.0,KP[2]+1.2],44,'#7ef0b0')})},
 c2(t){world(t);const cut=word('c2',2)-.06;
  if(t<cut){dF(t,'c2');D.body.position.y=.05*m('c2',t);aim(D.aR,.6,-.4,.8);dCam(t,0)}
  else{K.f({wide:1,mood:'flat',look:[0,-.3]});look([KP[0]+.6,10.5,KP[2]+9.5],[KP[0],1.2,KP[2]-.4],46,0,t,[K]);ov.push(()=>{lab('THE WHOLE POOL (ALL OF IT)',[KP[0]+.5,.5,KP[2]+3.6],44,'#7fd3ff');lab('KEVIN (IN IT)',[KP[0],6.2,KP[2]],38,'#ffffff')})}},
 c3(t){world(t);dF(t,'c3',{brow:1});D.body.position.y=.05*m('c3',t);aim(D.aL,.6,.1,1);dCam(t,1);ov.push(()=>{if(t>word('c3',4))lab('HOT DOG: 2 MIN AGO',[DPOS[0]-.6,4.6,DPOS[2]+1.4],40,'#ff5a4d')})},
 c4(t){world(t);kF(t,'c4',{wide:1,brow:1,look:[0,-.6]});look([KP[0]+.8,5.6,KP[2]+7.8],[KP[0]+.1,3.4,KP[2]],40,.015,t,[K]);ov.push(()=>{if(t>word('c4',1))lab('*BLUB BLUB*',[KP[0]+1.4,1.3,KP[2]+2.2],42,'#7fd3ff')})},
 h3(t){world(t);const a=t-L.h3.start;const r=play(kP[0],t);look([lerp(-3.5,-2,ss(a/1.6)),lerp(6.5,7.5,ss(a/1.6)),lerp(28,29,ss(a/1.6))],[lerp(KP[0],BBQ[0]-.5,ss(cl((a-.1)/1.6))),lerp(4,8,sin(PI*cl((a-.1)/1.6)))+2.5,lerp(KP[2],BBQ[2],ss(cl((a-.1)/1.6)))],48,(a<.3)||(t>tKl-.05&&t<tKl+.35)?.18:0,t);
  ov.push(()=>{lab('KEVIN',[r[0],r[1]+2.4,r[2]],40,'#ffffff');if(t>tKl)big('FWOOMP!','#ff8a1f',back((t-tKl)/.12),600,-.1,150)})},
 d1(t){world(t);gF(t,'d1',{brow:1,look:[0,-.8]});bob(GM,'d1',t);K.f({wide:1,brow:-1,mood:'grit',look:[-.5,0]});look([BBQ[0]-1.3,6.4,BBQ[2]+13.2],[BBQ[0]-1.2,4.4,BBQ[2]],40,0,t,[K,GM]);
  ov.push(()=>{if(t<word('d1',6))lab('KEVIN (ON FIRE AGAIN)',[BBQ[0]+.3,8.2,BBQ[2]],40,'#ff8a1f')})},
 d2(t){world(t);dF(t,'d2');D.body.position.y=.05*m('d2',t);aim(D.aL,.6,.1,1);dCam(t,.5);ov.push(()=>{if(t>word('d2',2))lab('STOPWATCH: 30:00',[DPOS[0]-.6,4.6,DPOS[2]+1.4],40,'#ffd92e')})}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 const kWait=t=>{const last=t>=tB2+.28?tB2+.28:t>=tB1+.28?tB1+.28:tWait;return 1800-(t-last)};
 const left=t=>{if(t<tGg)return['GREG2 ATE','NOTHING',G_];if(t<tGj)return['GREG2 ATE','1 GRAPE',Y];if(t<tGsp)return['GREG2 WAITED','2 SEC',R_];if(t<L.a2.start)return['GREG2 IS','SPAT OUT',R_];
  if(t<L.a5.start)return['KEVIN ATE','1 PEA',Y];if(t<tWait)return['KEVIN ATE','1 PEA',Y];if(t<L.b1.start)return['KEVIN MUST WAIT',mmss(kWait(t)),Y];
  if(t<tThirty)return['TOWN WAITED',mmss(1800-Math.ceil(tThirty-t)),Y];if(t<tJ)return['TOWN WAITED','30:00!',G_];if(t<tW)return['TOWN IS','IN!',G_];if(t<L.c3.start)return['THE POOL','EMPTY',R_];
  if(t<L.h3.start)return['KEVIN ATE','2 MIN AGO',R_];if(t<tKl)return['KEVIN IS','AIRBORNE',R_];if(t<L.d2.end-.2)return['KEVIN ATE','SAUSAGE',R_];return['KEVIN MUST WAIT','30:00',Y]};
 const right=t=>{if(t<L.a2.start)return['POOL RULE','30 MIN',Y];if(t<tB1e)return['KEVIN ON FIRE','PANTS',R_];if(t<tB2e)return['KEVIN ON FIRE','HALF',R_];if(t<tWl)return['KEVIN ON FIRE','ALL',R_];if(t<L.c2.start)return['KEVIN ON FIRE','OUT!',G_];
  if(t<L.h3.start)return['KEVIN IS','IN WATER',R_];if(t<tKl)return['KEVIN IS','SPAT OUT',R_];return['KEVIN ON FIRE','AGAIN',R_]};
 const chg=[tGg,tGj,tGsp,L.a2.start,tWait,tB1+.28,tB2+.28,L.b1.start,tThirty,tJ,tW,tWl,L.c2.start,L.c3.start,L.h3.start,tKl,L.d1.start,L.d2.end-.2];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500}[id]||1420;st.captions(TM,t)}}
