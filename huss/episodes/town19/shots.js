import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,studs,canvasTex}=W;
// town19: In this town, nobody's allowed to hang up first. Whoever does gets HUNG UP: a spring pad fires them onto the washing line over the street, pegged by the hood.
// Kevin has been on the phone with Grandma for nine days (she is standing right next to him), on 3%. "No, YOU hang up." "On three, we both hang up."
// The whole town (also stuck on calls) hangs up on three, Kevin and Grandma don't. Duck: everybody hung up at once, so everybody was first. Mass peg.
// The lines sag, the posts bend, TWANG: everybody is flung across the street, Greg2 knocks Kevin's phone out of his hand: call ended. Kevin is hung up. Grandma calls Linda (loop).
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- timeline
 const tTap=1.28,tG=1.6,tPin=L.h1.start,tThree=word('b2',2),tPeg=L.h2.start,tSag0=L.h2.start+1.0,tTw=L.c2.end+.15,tKnock=tTw+.8,tK=L.h3.start,TK=.62,tHung=tK+TK;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8d,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=i=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const LI=mk(2),GR=mk(8);
 const KP=[1.35,1.2],GP=[-1.45,1.6],DP=[4.0,-1.5],BINP=[5.5,-5.8],FP=[-5.4,-5.8],GRP=[4.2,5.4];
 const LZ=[-3.5,-10,-16.5],SX=[-5.7,-1.9,1.9,5.7],PX=8.6,H0=10.8;
 const ST=[[-6.0,-.6,4],[6.4,-2.4,6],[-6.0,-8.8,8],[-2.6,-13.0,9],[6.3,-9.6,11]];// street townies: x,z, line spot they get pegged to
 const PRE=[[0,0],[1,1],[3,3],[5,4],[7,5],[10,6]];// [spot, townie index]
 // ---------- props
 const PH=W.mat(0x1b1d2a,{roughness:.3});
 const scrTex=(f)=>{const c=document.createElement('canvas');c.width=240;c.height=440;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.draw=s=>{if(t.s===s)return;t.s=s;const x=c.getContext('2d');f(x,s);t.needsUpdate=true};return t};
 const callScr=(x,s)=>{const[a,b,c,bat,ended]=s.split('|');const g=x.createLinearGradient(0,0,0,440);g.addColorStop(0,ended?'#5a1018':'#1b8f5a');g.addColorStop(1,ended?'#2a070c':'#0f5d4e');x.fillStyle=g;x.fillRect(0,0,240,440);
  x.textAlign='center';x.fillStyle='#fff';x.font='900 40px Inter';x.fillText(a,120,120);x.font='900 30px Inter';x.fillText(b,120,175);x.font='800 30px Inter';x.fillText(c,120,215);
  x.lineWidth=5;x.strokeStyle='#fff';x.strokeRect(70,280,86,40);x.fillRect(158,290,7,20);const p=+bat;x.fillStyle=p<2?'#ff3b30':'#ffd92e';x.fillRect(75,285,Math.max(4,76*p/10),30);x.fillStyle='#fff';x.font='900 30px Inter';x.fillText(bat+'%',120,370);
  if(!ended){x.fillStyle='#ff3b30';x.beginPath();x.arc(120,412,22,0,7);x.fill()}};
 const kTex=scrTex(callScr),dTex=kTex,gTex=scrTex(callScr),tTex=scrTex(callScr);gTex.draw('KEVIN|9 DAYS|ON A CALL|40|');tTex.draw('ON A CALL|3 YEARS|NO, YOU|30|');
 const phone=tex=>{const g=G(box(.62,1.16,.14,PH,.06));const s=new T.Mesh(new T.PlaneGeometry(.52,1.0),new T.MeshBasicMaterial({map:tex}));s.position.z=.075;g.add(s);return g};
 const inHand=(arm,tex,s=1)=>{const p=phone(tex);p.position.set(0,-1.5,.5);p.rotation.z=PI;p.scale.setScalar(s);arm.add(p);return p};
 const upR=(c,k=1)=>{c.aR.quaternion.setFromEuler(new T.Euler(.25*k,0,-(PI-.25)*k))};const upL=(c,k=1)=>{c.aL.quaternion.setFromEuler(new T.Euler(.25*k,0,(PI-.25)*k))};
 const down=c=>{aim(c.aL,-.05,-1,0);aim(c.aR,.05,-1,0)};
 const beard=(c,col,len=1.3)=>{const g=G(at(box(1.1,len,.32,col,.12),0,-.05-len/2,.62));for(let i=0;i<3;i++)g.add(at(box(.3,.35,.3,col,.1),-.35+.35*i,-.05-len-.1+(i%2)*.12,.62));c.head.add(g);return g};
 const kPh=inHand(K.aR,kTex),gPh=inHand(GM.aL,gTex);gPh.rotation.z=PI;
 beard(K,0xc9702e,1.35);
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 const badge=sign('FIRED',.8,.36,{bg:'#ff5a4d',fg:'#ffffff',border:'#15151c',size:120});badge.position.set(-.55,.62,.56);K.tor.add(badge);
 // duck: HANG-UP POLICE, clipboard
 {const s=sign('HANG-UP POLICE',1.7,.42,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:90});s.position.set(0,2.5,.68);D.body.add(s)}
 const clip=G(at(box(.95,1.25,.07,0x8a5a30,.03),0,0,0));{const s=sign('WHO HUNG\nUP FIRST',.8,.9,{bg:'#ffffff',fg:'#1c2440',border:'#ffffff',size:100});s.position.z=.05;s.scale.setScalar(.9);clip.add(s)}clip.position.set(0,-1.55,.35);clip.rotation.set(-1.1,0,0);D.aL.add(clip);
 const dPh=inHand(D.aR,kTex,1.15);dPh.visible=false;
 // launch pads (callback: town06's LIAR LAUNCHER)
 const pad=()=>{const g=G(at(cyl(1.25,1.35,.18,0xd8352a,24),0,.09,0));const coil=G();for(let i=0;i<6;i++)coil.add(at(new T.Mesh(new T.TorusGeometry(.55,.07,6,20),W.mat(0xc9ccd6,{metalness:.5,roughness:.3})),0,i*.25,0,PI/2));const pl=at(cyl(1.15,1.15,.12,0xffd92e,24),0,.24,0);g.add(coil,pl);g.coil=coil;g.pl=pl;
  g.fire=(t,t0)=>{const a=t-t0;const h=a<0?0:a<.08?a/.08*1.5:1.5*Math.max(0,Math.exp(-(a-.08)*2.5)*cos((a-.08)*14));const H=Math.max(0,h);pl.position.y=.24+H;coil.scale.y=Math.max(.04,H/1.25);coil.visible=H>.05};g.fire(0,1);return g};
 const PADS=new Map();const padOn=(c,x,z)=>{const p=add(pad());p.position.set(x,0,z);PADS.set(c,p);return p};
 padOn(K,KP[0],KP[1]);padOn(GM,GP[0],GP[1]);padOn(GR,GRP[0],GRP[1]);
 // pegs
 const peg=()=>G(at(box(.2,1.0,.16,0xd9a866,.04),-.09,0,0,0,0,.1),at(box(.2,1.0,.16,0xc8954f,.04),.09,0,0,0,0,-.1),at(new T.Mesh(new T.TorusGeometry(.13,.04,6,14),W.mat(0xc9ccd6,{metalness:.5})),0,.05,0,0,PI/2,0));
 // posts and lines
 const POST=[];for(const z of LZ)for(const s of[-1,1]){const g=add(G(at(cyl(.16,.2,H0+.4,0x8a5a30,10),0,(H0+.4)/2,0),at(box(1.0,.2,.2,0x8a5a30,.03),0,H0,0)));g.position.set(s*PX,0,z);g.s=s;POST.push(g)}
 const LINE=LZ.map(()=>{const mm=new T.Mesh(new T.BufferGeometry(),W.mat(0xf4f4f6,{roughness:.6}));mm.castShadow=true;mm.frustumCulled=false;return add(mm)});
 const LINE2=LZ.map(()=>{const mm=new T.Mesh(new T.BufferGeometry(),W.mat(0xf4f4f6,{roughness:.6}));mm.castShadow=true;mm.frustumCulled=false;return add(mm)});
 const tube=(mm,pts,r=.07)=>{mm.geometry.dispose();mm.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),40,r,6);mm.visible=true};
 // ---------- dolls: pre-hung, Greg2, street townies
 const DOLLS=[];
 PRE.forEach(([s,ti])=>DOLLS.push({c:mk(ti),spot:s,pre:true}));
 DOLLS.push({c:GR,spot:2,tl:tG,T:tPin-tG,x:GRP[0],z:GRP[1],ry:-.25,greg:true});
 ST.forEach(([x,z,s],i)=>{const c=mk([9,10,11,12,13][i]);DOLLS.push({c,spot:s,tl:L.h2.hits[i%3]+.03*i,T:.72,x,z,ry:x<0?.42:-.42,street:true});padOn(c,x,z)});
 const BEARD=[0x4a2c18,0xe3e3e3,0x1c1c1c,0x8a5a2e,0xc7452b,0xf2d43c];DOLLS.filter(d=>d.street).forEach((d,i)=>{beard(d.c,BEARD[i%6],1.0+.25*(i%3));inHand(d.c.aR,tTex)});beard(GR,0x2a1712,1.1);inHand(GR.aR,tTex);
 // Linda (bin, town16) and the Fridge (hole, town14)
 const bin=add(G(at(cyl(1.15,1.0,2.3,0x6b7280,18),0,1.15,0)));{const s=sign('TRASH',1.4,.5,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:110});s.position.set(0,1.3,1.12);bin.add(s)}
 inHand(LI.aR,tTex);beard(LI,0xc7452b,.5).visible=false;
 F.head=F.body;F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});{const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);F.body.add(inside)}
 const fPh=phone(tTex);fPh.scale.setScalar(1.2);F.aR.add(fPh);fPh.position.set(0,-1.45,.4);fPh.rotation.z=PI;
 const PITM=new T.MeshBasicMaterial({color:0x020203});const fHole=add(at(box(3.3,.02,2.4,PITM,0),FP[0],.04,FP[1]));fHole.receiveShadow=false;
 // the flying phone
 const flyPh=add(phone(kTex));flyPh.scale.setScalar(1.15);
 const C=[K,GM,D,LI,F,...DOLLS.filter(d=>!d.greg).map(d=>d.c),GR];
 // ---------- set: snowy street from town18, the tree, signs
 const street=W.bigTown();{const sn=W.studTex('#f2f5fa','#d4dce8','#ffffff');sn.repeat.set(110,170);street.children[1].material=new T.MeshStandardMaterial({map:sn,roughness:.9})}
 const SNOW=W.mat(0xf6f8fc,{roughness:.9});
 for(const q of[...street.items,...street.children[street.children.length-1].children])if(q.isGroup&&q.children.length>2){const s=q.children[0];s.add(at(box(11.6,.7,8.6,SNOW,.2),0,9.85,0));q.add(at(box(3.2,.6,3.2,SNOW,.25),q.children[3]?.position.x??0,5.7,7.9))}
 const tree=add(G(at(box(1.2,2.2,1.2,0x6b4423,.05),0,1.1,0)));[[7.6,3.0],[6.2,2.6],[4.8,2.4],[3.4,2.2],[2.0,2.0]].forEach(([w,h],i)=>{const y=2.2+[0,2.6,5.0,7.2,9.2][i];tree.add(at(studs(w,h,w,i%2?0x2f9a48:0x23803c),0,y+h/2,0));const R=rng(i+3);for(let k=0;k<7;k++){const a=R()*6.28;tree.add(at(ball(.32,[0xd8352a,0xffd92e,0x2f6fd0,0xf4f4f6][k%4],{roughness:.2,metalness:.2}),cos(a)*w/2,y+.4+R()*h*.6,sin(a)*w/2))}});tree.position.set(0,0,-24);
 const s1=add(sign('HANG UP FIRST?\nGET HUNG UP.',2.8,1.5,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:80,post:true}));s1.position.set(-7.2,3.6,.6);s1.rotation.y=.45;
 const s2=add(sign('HUNG UP\n= HUSS!',2.3,1.3,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:95,post:true}));s2.position.set(7.4,3.5,-6.6);s2.rotation.y=-.45;
 const s3=add(sign('CALLS IN PROGRESS: 2,417\nLONGEST: LINDA & STEVE\n(3 YEARS)',3.4,1.8,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:62,post:true}));s3.position.set(-7.4,3.7,-12.5);s3.rotation.y=.45;
 const crate=add(G(at(box(1.6,1.0,1.1,0x9a6a3c,.05),0,.5,0)));{const s=sign('PEGS\n(EXTRA STRONG)',1.5,.8,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80});s.position.set(0,.55,.58);crate.add(s);for(let i=0;i<4;i++){const p=peg();p.scale.setScalar(.7);p.position.set(-.5+.33*i,1.2,0);p.rotation.z=.4*(i%2?1:-1);crate.add(p)}}crate.position.set(6.4,0,1.6);crate.rotation.y=-.5;
 const NS=420,snow=new T.InstancedMesh(new T.SphereGeometry(.07,6,4),new T.MeshBasicMaterial({color:0xffffff}),NS);snow.frustumCulled=false;const SR=rng(77),SD=Array.from({length:NS},()=>[SR()*24-12,SR()*16,SR()*34-24,.8+SR()*.8,SR()*6]);add(snow);const SM=new T.Matrix4();
 const snowAt=t=>{SD.forEach(([x,y,z,v,p],i)=>{SM.makeTranslation(x+.4*sin(t*.8+p),((y-t*v)%16+16)%16,z);snow.setMatrixAt(i,SM)});snow.instanceMatrix.needsUpdate=true};
 // ---------- line geometry (sag + posts bending under the weight)
 const nPin=(li,t)=>DOLLS.filter(d=>Math.floor(d.spot/4)===li).reduce((n,d)=>n+(d.pre?1:ss(cl((t-d.tl-d.T)/.6))),0);
 const E=t=>ss(cl((t-tSag0)/(tTw-tSag0)));
 const lean=t=>t<tTw?1.6*E(t):-1.2*Math.exp(-(t-tTw)*3.5)*sin((t-tTw)*16);
 const sag=(li,t)=>.3+.28*nPin(li,t)+3.0*(t<tTw?E(t):0);
 const top=(li,s,t)=>{const l=lean(t),a=Math.asin(cl(l/H0,-.9,.9));return[s*(PX-l),.1+H0*cos(a),LZ[li]]};
 const anchor=(sp,t)=>{const li=Math.floor(sp/4),x=SX[sp%4],f=1-lean(t)/PX;return[x*f,H0-.1-sag(li,t)*(1-(x/PX)**2),LZ[li]]};
 // ---------- physics: one world for the whole episode
 const S=new Sim(RAPIER,.75),R=rng(19);const J=RAPIER.JointData;
 const fixed=(hx,hy,hz,x,y,z)=>S.w.createCollider(RAPIER.ColliderDesc.cuboid(hx,hy,hz).setTranslation(x,y,z).setCollisionGroups(0x0008FFFF));
 fixed(1.0,2.7,.6,KP[0],2.7,KP[1]);fixed(1.0,2.5,.6,GP[0],2.5,GP[1]);fixed(1.0,2.6,.7,DP[0],2.6,DP[1]);fixed(1.2,1.15,1.2,BINP[0],1.15,BINP[1]);fixed(1.4,1.3,.9,FP[0],1.3,FP[1]);
 const ANC=[];for(let sp=0;sp<12;sp++){const a=anchor(sp,0);ANC.push(S.add(['ball',.05],a,{kin:true,groups:0x00080000}))}
 const turn=(Pp,cx,cz,a)=>{const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),a);for(const b of Pp){const p=b.translation(),v=V(p.x-cx,p.y,p.z-cz).applyQuaternion(q);b.setTranslation({x:cx+v.x,y:v.y,z:cz+v.z},true);const r=b.rotation(),q2=q.clone().multiply(new T.Quaternion(r.x,r.y,r.z,r.w));b.setRotation({x:q2.x,y:q2.y,z:q2.z,w:q2.w},true)}};
 const pin=d=>{if(d.rest){const a=anchor(d.spot,S.t),c={x:a[0],y:a[1]-.98,z:a[2]+.25};d.P.forEach((b,i)=>{const[o,q]=d.rest[i];b.setTranslation({x:c.x+o.x,y:c.y+o.y,z:c.z+o.z},true);b.setRotation(q,true)})}d.P.forEach(b=>{b.setLinvel({x:0,y:0,z:0},true);b.setAngvel({x:0,y:0,z:0},true)});d.j=S.w.createImpulseJoint(J.spherical({x:0,y:.98,z:-.25},{x:0,y:0,z:0}),d.P[0],ANC[d.spot],true);d.j.setContactsEnabled(false)};
 for(const d of DOLLS){if(d.pre){const a=anchor(d.spot,0);d.P=S.doll([a[0],a[1]-3.96,a[2]+.25],[0,0,0]);d.P.forEach(b=>b.collider(0).setCollisionGroups(0x0002FFFD));pin(d)}
  else{d.P=S.doll([d.x,0,d.z],[0,0,0]);d.P.forEach(b=>{b.collider(0).setCollisionGroups(0x0002FFFD);b.setGravityScale(0,true)});turn(d.P,d.x,d.z,d.ry);const t0=d.P[0].translation();d.rest=d.P.map(b=>{const p=b.translation(),r=b.rotation();return[{x:p.x-t0.x,y:p.y-t0.y,z:p.z-t0.z},{x:r.x,y:r.y,z:r.z,w:r.w}]})}}
 // Kevin's phone in his hand at the moment Greg2 hits it
 const kPose=()=>{K.reset();K.place(KP[0],0,KP[1],-.12);upR(K);aim(K.aL,-.05,-1,0)};kPose();K.g.updateMatrixWorld(true);const PH0=kPh.getWorldPosition(V());
 const phB=S.add(['box',.62*1.15,1.16*1.15,.16],[0,-80,40],{dens:.6,fr:.6,re:.35,groups:0x0004FFF5});phB.setGravityScale(0,true);
 const PHL=[DP[0]-1.1,.12,DP[1]+1.6];
 S.run(TM.dur+.3,t=>{S.t=t;for(let sp=0;sp<12;sp++){const a=anchor(sp,t);ANC[sp].setNextKinematicTranslation({x:a[0],y:a[1],z:a[2]})}
  for(const d of DOLLS){if(d.pre)continue;
   if(!d.go&&t>=d.tl){d.go=1;d.P.forEach(b=>{const q=b.translation();b.setTranslation({x:q.x,y:q.y+.35,z:q.z},true)});const p=d.P[0].translation(),a=anchor(d.spot,d.tl+d.T),Tt=d.T,tg=[a[0],a[1]-.98,a[2]+.25];const v={x:(tg[0]-p.x)/Tt,y:(tg[1]-p.y)/Tt-.5*W.GRAV*Tt,z:(tg[2]-p.z)/Tt};
    d.P.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel({x:0,y:0,z:0},true)})}
   if(d.go&&!d.j&&!S.tw&&t>=d.tl+d.T)pin(d)}
  if(!S.tw&&t>=tTw){S.tw=1;let n=0;for(const d of DOLLS){if(d.j){S.w.removeImpulseJoint(d.j,true);d.j=null}let tg,Tf;
    if(d.greg){tg=[PH0.x+.2,PH0.y-.3,PH0.z+.2];Tf=tKnock-tTw}else{let x,z,ok;do{x=-6.5+R()*13;z=-3.5+R()*11;ok=[KP,GP,DP,BINP,FP].every(q=>Math.hypot(x-q[0],z-q[1])>2.6)}while(!ok);tg=[x,1.3,z];Tf=.95+R()*.4}
    const p=d.P[0].translation();const v={x:(tg[0]-p.x)/Tf,y:(tg[1]-p.y)/Tf-.5*W.GRAV*Tf,z:(tg[2]-p.z)/Tf};const w={x:(R()-.5)*8,y:(R()-.5)*4,z:(R()-.5)*8};
    d.P.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel(w,true)});n++}}
  if(!S.kn&&t>=tKnock){S.kn=1;const Tf=.85;phB.setTranslation({x:PH0.x,y:PH0.y,z:PH0.z},true);phB.setGravityScale(1,true);phB.wakeUp();phB.setLinvel({x:(PHL[0]-PH0.x)/Tf,y:(PHL[1]+.4-PH0.y)/Tf-.5*W.GRAV*Tf,z:(PHL[2]-PH0.z)/Tf},true);phB.setAngvel({x:9,y:3,z:6},true)}});
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.g.scale.setScalar(1);c.g.rotation.set(0,0,0)}street.visible=true;st.light('day');st.s.fog=new T.Fog(0xe4f2ff,120,300)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Math.max(370,Y_),size,col,{x:Math.max(300,Math.min(st.W-300,X)),max:900})};
 const ov=[];const shake=(c,t,k=1)=>{c.body.position.x=.05*k*sin(t*80);c.body.rotation.z=.02*k*sin(t*67)};
 const ids=TM.lines.map(l=>l.id);
 const ragAt=(d,t)=>{d.c.rag(d.P.map(b=>play(b,t)))};
 const isRag=(d,t)=>d.pre||t>=d.tl;
 const timer=t=>{const s=Math.floor(t+12*60+33);return`04:${String(Math.floor(s/60)%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
 const bat=t=>t<word('a4',6)?3:t<L.b4.end?2:1;
 // ---------- the world in every shot
 const world=t=>{street.visible=true;snowAt(t);tree.visible=s1.visible=s2.visible=s3.visible=crate.visible=true;
  for(const p of PADS.values())p.visible=true;
  // posts + lines
  POST.forEach((g,i)=>{const li=Math.floor(i/2),l=lean(t),a=Math.asin(cl(l/H0,-.9,.9));g.visible=true;g.rotation.z=-g.s*a});
  LZ.forEach((z,li)=>{const A=top(li,-1,t),B=top(li,1,t);if(t<tTw){tube(LINE[li],[A,...[0,1,2,3].map(k=>anchor(li*4+k,t)),B]);LINE2[li].visible=false}
   else{const a=t-tTw,sw=.6*Math.exp(-a*1.5)*sin(a*7);tube(LINE[li],[A,[A[0]+1.4+sw,A[1]-2.4,z],[A[0]+.9+sw*1.5,A[1]-4.6,z]]);
    if(li===0&&t>=tHung){const kp=kHang(t);tube(LINE2[li],[B,[B[0]-.4,B[1]-1.6,z],[kp[0],kp[1]+3.96,kp[2]-.25]])}else tube(LINE2[li],[B,[B[0]-1.4-sw,B[1]-2.4,z],[B[0]-.9-sw*1.5,B[1]-4.6,z]])}});
  // dolls
  for(const d of DOLLS){const c=d.c;if(isRag(d,t)){ragAt(d,t);if(d.j!==undefined||d.pre){}const pinned=t<tTw&&(d.pre||t>=d.tl+d.T);if(pinned){if(!d.pg){d.pg=add(peg());st.s.add(d.pg)}d.pg.visible=true;d.pg.position.set(...anchor(d.spot,t));d.pg.position.y+=.05;d.pg.position.z+=.05}}
   else{c.place(d.x,0,d.z,d.ry);c.idle(t+d.spot);c.f({mood:'flat',wide:.3,brow:.3,blink:(t+d.spot*.37)%3.1<.12?1:0});
    if(d.greg){const a=t-tTap;if(a<0){upR(c);c.f({open:.25+.25*sin(t*14),mood:'flat',brow:.4,look:[-.3,0]})}else{const k=ss(cl(a/.15));aim(c.aR,lerp(-.1,-.25,k),lerp(.9,.15,k),lerp(.2,1,k));c.f({mood:'smile',brow:.8,look:[-.4,-.6]})}aim(c.aL,-.05,-1,0)}
    else if(t<tThree+.05){upR(c);aim(c.aL,-.05,-1,0)}else{const k=ss(cl((t-tThree-.05)/.15));aim(c.aR,-.2,lerp(.9,.1,k),lerp(.2,1,k));aim(c.aL,-.05,-1,0);c.f({mood:'smile',wide:.5,brow:.8,look:[0,-.5]})}}
   const pd=PADS.get(c);if(pd)pd.fire(t,d.tl??99)}
  // Linda in her bin, the Fridge in his hole (both on calls)
  bin.visible=true;bin.position.set(BINP[0],0,BINP[1]);LI.place(BINP[0],-.95,BINP[1],-.5);LI.idle(t);upR(LI);aim(LI.aL,-.05,-1,0);LI.f({mood:'flat',wide:.4,brow:-.3,look:[-.3,0]});
  if(t>=tThree+.05&&t<L.c5.start){aim(LI.aR,-.2,.1,1)}
  F.place(FP[0],-2.7,FP[1],.55);F.f({mood:'flat',wide:.3,brow:.8});fHole.visible=true;aim(F.aR,-.35,.25,1);aim(F.aL,.05,-1,0);
  // the duck
  D.place(DP[0],0,DP[1],-.6);D.idle(t);D.f({mood:'flat',brow:.8,wide:.2});aim(D.aL,.15,-.2,1);aim(D.aR,.1,-1,.1);dPh.visible=false;
  // Grandma: on the phone, always
  GM.place(GP[0],0,GP[1],.15);GM.idle(t);upL(GM);aim(GM.aR,.05,-1,0);GM.f({mood:'smile',brow:.6,look:[.4,0],blink:(t%3.7)<.12?1:0});
  // Kevin
  kPh.visible=t<tKnock;kTex.draw(`GRANDMA|9 DAYS|${timer(t)}|${bat(t)}|`);
  if(t<tK){K.place(KP[0],0,KP[1],-.12);K.idle(t);upR(K);aim(K.aL,-.05,-1,0);if(t>=tKnock){aim(K.aR,.6,.6,.3);shake(K,t,cl(1-(t-tKnock)*2))}}
  else{const p=kHang(t);K.place(p[0],p[1],p[2],0);if(t<tHung){K.body.rotation.x=-2*PI*ss((t-tK)/TK)}else{K.body.rotation.z=.12*sin((t-tHung)*4)*Math.exp(-(t-tHung)*.8);aim(K.aL,-.2,-1,.1);aim(K.aR,.2,-1,.1)}}
  kMark.visible=badge.visible=true;PADS.get(K).fire(t,tK);
  // the flying phone
  flyPh.visible=t>=tKnock&&t<L.c3.start;if(flyPh.visible){const r=play(phB,t);flyPh.position.set(r[0],r[1],r[2]);flyPh.quaternion.set(r[3],r[4],r[5],r[6])}
  if(t>=tKnock)kTex.draw(`GRANDMA|CALL ENDED|9 DAYS|1|1`)};
 const KH=[6.9,10.8-1.3-3.96,LZ[0]+.25];
 const kHang=t=>{const u=cl((t-tK)/TK);return[lerp(KP[0],KH[0],u),lerp(0,KH[1],u)+5.5*sin(PI*u)*(1-u*.4),lerp(KP[1],KH[2],u)]};
 // camera occlusion: hide characters and ragdolls between the camera and the target
 const OCC=t=>[[K],[GM],[D],[LI,bin],[F,fHole],...DOLLS.map(d=>[d.c])];
 const cpos=c=>c.g.position.x===0&&c.g.position.z===0&&c.g.position.y===0&&c.tor?c.tor.position.clone():c.g.position.clone().add(V(0,c===F?1.5:c===D?3.4:2.8,0));
 const look=(cp,tp,fov=38,sh=0,t=0,keep=[])=>{const A=V(...cp),B=V(...tp),AB=B.clone().sub(A),l2=AB.lengthSq();
  for(const[c,...x]of OCC(t)){if(!c.g.visible||keep.includes(c))continue;const p=cpos(c);if(p.distanceTo(A)<(c.g.position.lengthSq()===0?6.5:4.5)){c.g.visible=false;for(const o of x)o.visible=false;continue}if(p.distanceTo(B)<2.4)continue;const u=cl(p.clone().sub(A).dot(AB)/l2,0,1);if(u<=0||u>=.97)continue;const d=A.clone().addScaledVector(AB,u).distanceTo(p);if(d<(c.tor&&c.g.position.lengthSq()===0?3.4:2.5)){c.g.visible=false;for(const o of x)o.visible=false}}
  st.look(cp,tp,fov,0,sh,t)};
 for(const o of[...P,...C.map(c=>c.g)])if(!o.parent)st.s.add(o);st.s.add(street);
 const kF=(t,id,f={})=>K.f({open:m(id,t),mood:'flat',brow:0,...f});const gF=(t,id,f={})=>GM.f({open:m(id,t),mood:'smile',brow:.8,...f});
 const bob=(c,id,t,k=.06)=>{c.body.position.y=k*m(id,t)};
 // ---------- shots
 const shot={
 a1(t){world(t);K.f({mood:'flat',wide:.2,brow:0,look:[.3,0]});const k=ss(cl((t-.1)/1.4)),u=ss(cl((t-tG)/.7));
  look([lerp(6.4,5.4,k),lerp(5.8,6.6,k)+u*1.6,lerp(25,22.5,k)],[lerp(2.6,2.0,k),lerp(6.2,6.6,k)+u*1.8,lerp(1.0,-1.5,k)],40,0,t,[GR]);
  ov.push(()=>{if(t<tTap)lab('"OK BYE. BYE. BYE-BYE."',[GRP[0]-.5,6.4,GRP[1]],40,'#ffffff');if(t>=tTap&&t<tG+.3)lab('*CLICK*',[GRP[0]-.6,6.2,GRP[1]],48,'#ff5a4d');if(t>.3)lab('HUNG UP FIRST',[-3.8,12.3,LZ[0]],40,'#ff5a4d')})},
 h1(t){world(t);const a=t-tPin;look([3.8,8.2,10.6],[1.9,7.9,LZ[0]],38,a>0&&a<.3?.08*(1-a/.3):0,t);
  ov.push(()=>{big('HUNG UP','#ff5a4d',back(a/.12),1040,-.08,140);if(a>.3)st.text('(BY THE HOOD)',1170,56,'#ffffff',{rot:-.08})})},
 a2(t){world(t);kF(t,'a2',{wide:.4,brow:-.2,look:[.2,0]});bob(K,'a2',t);const k=ss(cl((t-L.a2.start)/2.5));
  look([KP[0]+.3,lerp(4.95,4.85,k),KP[1]+lerp(9.0,8.0,k)],[KP[0]+.2,4.35,KP[1]],38,0,t);
  ov.push(()=>{if(t>word('a2',8))lab('9 DAYS OF BEARD',[KP[0]-1.1,2.6,KP[1]+.8],38,'#ffffff');if(t>word('a2',11))lab('3%',[KP[0]+1.45,6.4,KP[1]+.5],60,'#ff5a4d')})},
 a3(t){world(t);gF(t,'a3',{look:[.5,.1]});bob(GM,'a3',t);aim(GM.aR,.6,.35,.6);K.f({mood:'flat',wide:.2,brow:-.3,blink:1});
  const k=ss(cl((t-L.a3.start)/2.4));look([GP[0]-.4,4.95,GP[1]+lerp(8.6,7.8,k)],[GP[0]-.1,4.4,GP[1]],38,0,t);
  ov.push(()=>{lab('PIGEON STORY: DAY 9',[GP[0]-.2,6.5,GP[1]],40,'#ffd92e')})},
 a4(t){world(t);kF(t,'a4',{wide:.9,brow:-.9,look:[-.6,0]});bob(K,'a4',t);K.g.rotation.y=-.5;aim(K.aL,-.7,.1,.6);GM.f({mood:'smile',brow:.6,look:[.5,0]});
  look([-.1,5.0,14.6],[-.05,4.2,1.3],38,0,t);
  ov.push(()=>{if(t>word('a4',1))lab('<- 1 METRE ->',[-.05,2.4,1.6],44,'#ffffff');if(t>word('a4',6))big('2%','#ff5a4d',back((t-word('a4',6))/.12),640,-.1,170)})},
 a5(t){world(t);gF(t,'a5',{look:[.6,0]});bob(GM,'a5',t);aim(GM.aR,.7,.2,.5);look([GP[0]+.4,4.9,GP[1]+8.4],[GP[0]+.1,4.4,GP[1]],38,0,t)},
 a6(t){world(t);kF(t,'a6',{wide:.8,brow:-1,look:[-.4,0]});bob(K,'a6',t);const u=t<word('a6',3)?ss(cl((t-L.a6.start)/.2)):1-ss(cl((t-word('a6',4))/.25));aim(K.aL,lerp(-.05,-.3,u),lerp(-1,1,u),.15);shake(K,t,.4);
  look([KP[0]-.2,4.95,KP[1]+8.2],[KP[0]+.1,4.6,KP[1]],38,0,t);ov.push(()=>{if(u>.5)lab('HUNG UP = THAT',[KP[0]-1.4,7.0,KP[1]],40,'#ffffff')})},
 a7(t){world(t);gF(t,'a7',{look:[.6,0],brow:1});bob(GM,'a7',t);aim(GM.aR,.6,.6,.5);look([GP[0]+.3,4.85,GP[1]+7.6],[GP[0]+.1,4.45,GP[1]],38,0,t)},
 a8(t){world(t);kF(t,'a8',{wide:.5,brow:.3,look:[-.3,0]});bob(K,'a8',t);aim(K.aL,-.2,.2,1);const k=ss(cl((t-word('a8',3))/1.1));
  for(const d of DOLLS)if(d.street&&!isRag(d,t))d.c.f({mood:'flat',wide:1,brow:1,look:[0,0]});
  look([lerp(KP[0]+.1,.6,k),lerp(4.9,8.2,k),lerp(KP[1]+8.2,20.5,k)],[lerp(KP[0],0,k),lerp(4.5,4.2,k),lerp(KP[1],-5,k)],lerp(38,44,k),0,t);
  ov.push(()=>{if(k>.6)lab('EVERYBODY (ALSO STUCK ON A CALL)',[0,9.0,-6],40,'#ffd92e')})},
 b1(t){world(t);LI.f({open:m('b1',t),mood:'smile',wide:1,brow:1,look:[-.4,0]});LI.body.position.y=.06*m('b1',t);DOLLS.find(d=>d.spot===6).c.g.visible=false;look([BINP[0]-2.8,5.0,BINP[1]+8.0],[BINP[0]-.2,3.9,BINP[1]],38,0,t);
  ov.push(()=>{lab('LINDA & STEVE: 3 YEARS',[BINP[0]-.3,6.3,BINP[1]],40,'#ffd92e')})},
 b2(t){world(t);const th=t>=tThree;kF(t,'b2',th?{blink:1,mood:'grit'}:{wide:.6,brow:.4});bob(K,'b2',t);GM.f({mood:'smile',brow:.6,blink:th?1:0});
  look([.4,6.6,18.5],[.2,4.6,-4.5],44,0,t);ov.push(()=>{if(th){big('THREE!','#ffd92e',back((t-tThree)/.1),560,-.1,150);if(t>tThree+.15)lab('*CLICK* x 2,415',[0,8.4,-6],46,'#ff5a4d')}})},
 b3(t){world(t);gF(t,'b3',{look:[.7,0],brow:.4});GM.g.rotation.y=.5;K.f({mood:'flat',wide:.3,brow:0,look:[-.5,0]});K.g.rotation.y=-.45;
  look([-.1,5.0,14.2],[-.05,4.2,1.3],38,0,t);ov.push(()=>{lab('(STILL ON THE CALL)',[-.05,6.9,1.6],40,'#ffffff')})},
 b4(t){world(t);kF(t,'b4',{wide:.2,brow:0,look:[-.6,0]});K.g.rotation.y=-.3;look([KP[0]-.1,4.9,KP[1]+7.8],[KP[0],4.5,KP[1]],38,0,t)},
 c1(t){world(t);K.g.visible=false;D.place(DP[0],0,DP[1],-.15);D.f({open:m('c1',t),mood:'flat',brow:.8,wide:.2,look:[-.5,0]});D.body.position.y=.06*m('c1',t);aim(D.aL,.15,.1,1);
  look([DP[0]-1.6,5.3,DP[1]+9.4],[DP[0]-.1,4.4,DP[1]],38,0,t,[D]);ov.push(()=>{if(t>word('c1',6))lab('RULING: EVERYBODY',[DP[0],7.2,DP[1]],40,'#ff5a4d')})},
 h2(t){world(t);const a=t-L.h2.start;look([0,8.4,22.5],[0,7.0,-8],46,a>0&&a<.9?.1:0,t);ov.push(()=>{if(a>.6)lab('2,415 HUNG UP',[0,13.4,-8],50,'#ff5a4d')})},
 c2(t){world(t);if(t<tTw){kF(t,'c2',{mood:'smile',wide:.2,brow:.9,look:[-.3,.2]});bob(K,'c2',t);aim(K.aL,-.6,.2,.8);
   look([KP[0]+1.0,4.9,KP[1]+11.5],[KP[0]-.8,6.1,KP[1]-3],40,0,t);ov.push(()=>{if(t>L.c2.start+.4)lab('*CREAK*',[-6.5,9.5,LZ[0]],44,'#ffffff');if(t>L.c2.start+1.2)lab('*CREAK*',[6.5,8.5,LZ[1]],44,'#ffffff')})}
  else{const a=t-tTw;K.f(t<tKnock?{mood:'smile',brow:.9}:{open:.8,wide:1,brow:-1});look([lerp(.5,1.4,ss(a/1.4)),lerp(7.5,6.2,ss(a/1.4)),lerp(21,17,ss(a/1.4))],[lerp(0,1.5,ss(a/1.4)),lerp(6.5,3.4,ss(a/1.4)),-1],46,a<.5?.14*(1-a/.5):0,t);
   ov.push(()=>{if(a<.8)big('TWANG!','#ffd92e',back(a/.1),560,-.1,160);if(t>=tKnock&&t<L.c3.start){const r=play(phB,t);lab("KEVIN'S PHONE",[r[0],r[1]+1.2,r[2]],42,'#7ef0b0')}})}},
 c3(t){world(t);K.g.visible=false;D.place(DP[0],0,DP[1],-.25);D.f({open:m('c3',t),mood:'flat',brow:.8,wide:.2,look:[-.3,0]});D.body.position.y=.06*m('c3',t);dPh.visible=true;dPh.rotation.set(PI/2,0,0);aim(D.aR,-.25,.5,1);aim(D.aL,.1,-1,.1);
  look([DP[0]-1.2,4.9,DP[1]+9.0],[DP[0]-.3,4.4,DP[1]],38,0,t,[D]);ov.push(()=>{lab('CALL ENDED',[DP[0]-.6,6.6,DP[1]+1],46,'#ff5a4d')})},
 c4(t){world(t);kF(t,'c4',{wide:1,brow:-1,look:[0,-.7]});aim(K.aR,.1,-1,.1);look([KP[0]-.1,4.8,KP[1]+7.6],[KP[0],4.4,KP[1]],38,0,t)},
 h3(t){world(t);const a=t-tK;K.f({open:.9,wide:1,brow:-1});look([2.4,6.6,19],[lerp(2.4,5.0,ss(a/.6)),lerp(4,7.5,ss(a/.6)),-1.5],42,a>0&&a<.3?.1:0,t);
  ov.push(()=>{if(a<.25)lab('HANG-UP LAUNCHER',[KP[0],1.5,KP[1]+1],40,'#ffd92e');if(a>.6)big('HUNG UP','#ff5a4d',back((a-.6)/.12),560,-.08,140)})},
 c5(t){world(t);const cut=word('c5',1)-.05;
  if(t<cut){gF(t,'c5',{look:[.4,0]});bob(GM,'c5',t);gTex.draw('LINDA|CALLING...|00:00:00|40|');look([GP[0]+.3,4.9,GP[1]+8.0],[GP[0],4.45,GP[1]],38,0,t)}
  else{gTex.draw('LINDA|0:00:01|ON A CALL|40|');LI.f({mood:'flat',wide:1,brow:-1,look:[-.3,0]});const a=t-cut;LI.body.position.x=a<.5?.04*sin(t*80):0;
   look([BINP[0]-2.6,5.1,BINP[1]+8.0],[BINP[0]-.5,4.2,BINP[1]],38,0,t);ov.push(()=>{lab('GRANDMA',[BINP[0]-.6,6.3,BINP[1]],44,'#ff9ad5');lab('(PIGEON STORY: DAY 1)',[BINP[0]-.6,1.6,BINP[1]+1.2],34,'#ffffff')})}}};
 // ---------- the board
 const Y='#ffd92e',R_='#ff5a4d',G_='#7ef0b0';
 const left=t=>{if(t<tTap)return["GREG2'S CALL",'3 YEARS',Y];if(t<L.a2.start)return['GREG2','HUNG UP',R_];if(t<word('b2',0)-.05)return['CALL TIME','9 DAYS',Y];
  if(t<L.b3.start)return['ON THREE',t<word('b2',1)?'ONE':t<tThree?'TWO':'THREE!',Y];if(t<L.c1.start)return['CALL TIME','9 DAYS',R_];if(t<tPeg)return['HUNG UP FIRST','2,415',R_];if(t<tTw)return['WASHING LINE',t<tSag0?'FULL':'CREAKING',R_];
  if(t<tKnock)return['WASHING LINE','SNAPPED',R_];if(t<tHung)return['THE CALL','ENDED',R_];if(t<word('c5',1)-.05)return['KEVIN','HUNG UP',R_];return['NEW CALL','0:00:0'+Math.min(9,1+Math.floor(t-word('c5',1))),Y]};
 const right=t=>{if(t<tPin)return['PEGGED','6',Y];if(t<L.a2.start)return['PEGGED','7',R_];if(t<tKnock)return["KEVIN'S PHONE",bat(t)+'%',bat(t)<2?R_:Y];if(t<tK)return["KEVIN'S PHONE",'SMASHED',R_];if(t<L.c5.start)return['KEVIN IS','PEGGED',R_];return["LINDA'S PHONE",t<word('c5',1)-.05?'RINGING':'ON A CALL',R_]};
 const chg=[tTap,tPin,L.a2.start,word('a4',6),word('b2',0),word('b2',1),tThree,L.b3.start,L.c1.start,tPeg,tSag0,tTw,tKnock,tK,tHung,L.c5.start,word('c5',1)];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;
  shot[id](t);st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz_=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz_));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={h1:1500,h2:1500,h3:1500,b2:1480}[id]||1420;st.captions(TM,t)}}
