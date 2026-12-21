import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put,studs}=W;
// town11: In this town, if you say you're five minutes away, you have to get there in EXACTLY five minutes (or the duck tows your house).
// Kevin says it to Grandma from the bath. The Toilet kicks the bath down the street, he arrives EARLY (also illegal), waits outside like everybody,
// knocks at exactly 0:00... and Grandma isn't home: she said "five minutes away" two hours ago, from HER bath. Her house gets towed. Loop.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),TO=new W.Toilet();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06 (the sneeze)
 const ST=new W.Blocky({name:'BigSteve42',hair:'flat',top:0xeab080,pants:0xffffff,skin:0xeab080,hairC:0xe3b23c});ST.tor.add(at(box(2.15,.9,1.2,0xffffff,.12),0,-.7,0));
 const TW=W.townies(25);const WA=TW.slice(0,4),RM=TW.slice(4,10),OB=TW.slice(10,13),CH=TW.slice(13,19),CS=TW.slice(19,25);
 const C=[K,GM,D,TO,ST,...TW];
 // ---------- props
 const shade=(c,k=.85)=>new T.Color(c).multiplyScalar(k).getHex();
 const furn=(kind,c,label)=>{const g=G();let s;
  if(kind=='bed'){s=[4.4,1.5,2.4];g.add(at(box(4.4,.8,2.4,0x8a5a32,.08),0,-.35,0),at(box(4.2,.5,2.2,0xffffff,.15),0,.3,0),at(box(1.9,.52,2.22,c,.12),.9,.32,0),at(box(.9,.35,1.6,0xffffff,.15),-1.6,.62,0),at(box(.3,1.6,2.4,0x8a5a32,.06),-2.1,.2,0))}
  else if(kind=='couch'){s=[4,1.8,1.8];g.add(at(box(4,.9,1.8,c,.2),0,-.45,0),at(box(4,1.3,.5,c,.2),0,.25,-.65),at(box(.5,1.1,1.8,shade(c),.2),-1.75,-.1,0),at(box(.5,1.1,1.8,shade(c),.2),1.75,-.1,0))}
  else if(kind=='tv'){s=[2.8,1.7,.4];g.add(at(box(2.8,1.7,.4,0x15151c,.08),0,0,0));const sc=sign(label||'NEWS:\nSTILL 5 MIN\nAWAY',2.4,1.3,{bg:'#2f6fd0',fg:'#ffffff',border:'#2f6fd0',size:70});sc.position.z=.18;g.add(sc)}
  else if(kind=='box'){s=[1.5,1.3,1.5];g.add(studs(1.5,1.3,1.5,0xc9975a));const l=sign(label||'STUFF',1.2,.5,{bg:'#c9975a',fg:'#4a2c18',border:'#c9975a',size:120});l.position.set(0,0,.77);g.add(l)}
  else if(kind=='ward'){s=[2.2,4,1.2];g.add(at(box(2.2,4,1.2,0x9a6a3c,.08),0,0,0),at(box(.04,3.6,.05,0x5a3a22,0),0,0,.61),at(ball(.12,0xf2c84a),-.25,0,.64),at(ball(.12,0xf2c84a),.25,0,.64))}
  else if(kind=='chair'){s=[1.8,1.9,1.6];g.add(at(box(1.8,1,1.6,c,.25),0,-.45,0),at(box(1.8,1.6,.45,c,.2),0,.15,-.58))}
  else if(kind=='fridge'){s=[1.8,3.6,1.5];g.add(at(box(1.8,3.6,1.5,0xf4f6fb,.12),0,0,0),at(box(.1,1,.12,0xaab2c0,.03),-.65,.8,.78),at(box(1.7,.05,1.4,0xb9c0cc,0),0,.6,.04))}
  else if(kind=='clock'){s=[1.6,1.6,.4];g.add(at(cyl(.8,.8,.4,0xffffff,24),0,0,0,PI/2),at(box(.08,.6,.05,0x15151c,.01),0,.25,.22),at(box(.45,.08,.05,0x15151c,.01),.2,0,.22))}
  else {s=[3,1.3,2];g.add(at(box(3,.3,2,c,.06),0,.5,0),...[[-1.3,-.8],[1.3,-.8],[-1.3,.8],[1.3,.8]].map(([x,z])=>at(box(.25,1.1,.25,shade(c,.8),.04),x,-.15,z)))}
  return{g:add(g),s}};
 // bathtubs: origin at the bottom centre, long side along z. Each has a seat group for its owner.
 const tub=(c,foam=0xffffff)=>{const g=G(at(box(2.2,1.5,3.9,c,.45,{roughness:.25}),0,.85,0),at(box(1.7,.08,3.3,0x86d9f7,.03,{roughness:.1}),0,1.45,0));for(const[x,z]of[[-.9,-1.6],[.9,-1.6],[-.9,1.6],[.9,1.6]])g.add(at(ball(.22,0xf2c84a,{metalness:.4,roughness:.3}),x,.12,z));
  const R=rng(c%997+3);for(let i=0;i<14;i++){const b=ball(.28+R()*.3,foam,{roughness:.9},10);b.position.set((R()-.5)*1.6,1.55+R()*.25,(R()-.5)*3.2);g.add(b)}
  const rd=G(at(ball(.32,0xffd21a),0,0,0),at(ball(.22,0xffd21a),0,.32,.12),at(box(.2,.08,.2,0xff8a1f,.03),0,.3,.32));rd.position.set(.55,1.75,1.3);g.add(rd);g.rd=rd;const seat=G();g.add(seat);g.seat=seat;return add(g)};
 const KT=tub(0xffffff),GT=tub(0xff9ad5,0xffe6f4);
 const duckHat=G(at(ball(.32,0xffd21a),0,0,0),at(ball(.22,0xffd21a),0,.32,.12),at(box(.2,.08,.2,0xff8a1f,.03),0,.3,.32));duckHat.position.set(.25,1.85,.1);duckHat.scale.setScalar(1.3);K.head.add(duckHat);
 const foamHat=G();{const R=rng(9);for(let i=0;i<7;i++){const b=ball(.25+R()*.2,0xffffff,{roughness:.9},10);b.position.set((R()-.5)*1.4,1.55+R()*.3,(R()-.5)*1.2);foamHat.add(b)}}K.head.add(foamHat);
 const cap=G(at(ball(.85,0xff9ad5,{roughness:.8},20),0,0,0));cap.children[0].scale.set(1,.55,1);cap.position.set(0,1.5,0);GM.head.add(cap);
 // phones in hands
 const phone=()=>G(at(box(.55,.95,.12,0x15151c,.06),0,0,0),at(box(.45,.8,.02,0x7fd3ff,.01,{emissive:0x3a9fd8,emissiveIntensity:.6}),0,0,.07));
 const kPh=phone(),gPh=phone();kPh.position.set(0,-1.95,.35);K.aR.add(kPh);gPh.position.set(0,-1.95,.35);GM.aR.add(gPh);
 const clip=G(at(box(.9,1.2,.08,0x9a6a3c,.03),0,0,0),at(box(.75,.95,.02,0xffffff,0),0,-.05,.05));clip.position.set(0,-1.9,.35);D.aL.add(clip);
 const remote=G(at(box(.5,.9,.3,0x24262e,.06),0,0,0),at(cyl(.14,.14,.1,0xe8281c,12),0,.15,.17,PI/2));remote.position.set(0,-1.9,.3);D.aR.add(remote);
 // a straight bar from a to b (crane boom, chain)
 const UP=V(0,1,0);const link=(o,a,b)=>{const A=V(...a),B=V(...b),d=B.clone().sub(A);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(UP,d.clone().normalize());o.scale.set(1,d.length(),1);o.visible=true};
 // tow truck, facing -z, origin at road level. Crane base at local (0,3.6,3).
 const truck=()=>{const g=G(),Y=0xf7c815;g.add(at(box(4,1,10,0x2a2f3c,.08),0,1.3,0),at(box(4,3.4,3.4,Y,.2),0,3.4,-3.2),at(box(3.6,1.4,.1,0x2a3347,.05),0,4.3,-4.92),at(box(4.02,1.3,2.4,0x2a3347,.05),0,4.3,-3.3),at(box(4,1.2,6,Y,.1),0,2.3,1.8));
  for(const s of[-1,1])for(const z of[-3.2,1,3.6])g.add(at(cyl(.95,.95,.6,0x16181f,16),s*2,.95,z,0,0,PI/2));g.add(at(ball(.3,0xe8281c,{emissive:0xe8281c,emissiveIntensity:.8}),-.7,5.25,-3.2),at(ball(.3,0x2f6fd0,{emissive:0x2f6fd0,emissiveIntensity:.8}),.7,5.25,-3.2),at(cyl(.7,.9,1,0x9aa4b4,12),0,3.3,3));
  for(const s of[-1,1]){const n=sign("DUCK TOWING\n(5 MIN AWAY)",3,1.3,{bg:'#ffffff',fg:'#1c2a55',border:'#1c2a55',size:80});n.position.set(s*2.03,3.4,-3.2);n.rotation.y=s*PI/2;g.add(n)}
  g.boom=box(1.5,1,1.5,Y,.08);g.chain=cyl(.22,.22,1,0x3a3d44,8);g.hook=G(at(new T.Mesh(new T.TorusGeometry(.8,.22,8,16,PI*1.4),W.mat(0x3a3d44)),0,0,0,0,0,PI*.8));return g};
 const TR1=add(truck()),TR2=add(truck());for(const tr of[TR1,TR2])add(tr.boom),add(tr.chain),add(tr.hook);
 // houses on a rig: pivot at the back-bottom edge, so a pull on the chimney tips the front up
 const rig=(c,roof,S)=>{const h=new W.House(c,roof);h.body.add(at(box(1.5,2.5,.1,0x1a1420,.02),0,1.3,2.99));const r=G(h.g);h.place(0,0,3*S,0,S);r.S=S;r.h=h;return add(r)};
 const SH=rig(0xa9d4f2,0x4b6ea8,1.4),GH=rig(0xf2a9c4,0x7a4b8a,1.8);
 const GZ=-96,GB=GZ-3*1.8,GF=GZ+3*1.8;// Grandma's house centre, back, front
 const chim=(r)=>r.localToWorld(V(2.8*r.S,10.4*r.S,3*r.S));
 const door=(S=1.8)=>{const g=G(at(box(1.7*S,2.7*S,.2,0xffffff,.04),0,0,0),at(box(1.4*S,2.45*S,.26,0x2f6f9f,.05),0,-.05,0),at(ball(.16,0xf2c84a,{metalness:.5,roughness:.3}),.5*S,-.05,.2));return add(g)};
 const KD=door();
 const slab=add(at(studs(16.4,.3,10.9,0xb9bcc6),0,.15,GZ));
 // signs
 const lateS=add(sign('LATE?\n= HUSS!\n(TOWED)',3.6,3,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:90,post:true}));
 const lawS=add(sign("SAID 5 MIN?\nBE THERE IN 5.\nNOT 4. NOT 6.",5.6,3,{bg:'#fff6d8',fg:'#d11f33',size:70,post:true}));
 const pileS=add(sign("KEVIN'S PILE\nPOP. 2,417",4.2,2,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 const gmS=add(sign("GRANDMA'S\n(KNOCK EXACTLY)",3.8,2,{bg:'#ffe6f4',fg:'#7a4b8a',border:'#7a4b8a',size:80,post:true}));
 const mat_=add(sign("WIPE YOUR FEET\nON TIME",3.2,1.2,{bg:'#c9a060',fg:'#5a3a1e',border:'#8a6a3a',size:80}));mat_.rotation.x=-PI/2;
 const street=W.bigTown();
 // ---------- the pile (Kevin has lived under the whole town's furniture since town10)
 const PZ=4,PY=4.9,pile=add(G());{const R=rng(41),K_=['bed','couch','fridge','box','ward','chair','table','tv','box','couch','chair','box'],PC=[0xd8352a,0x8e44ad,0x27b3c4,0xf2b92c,0x1fb36b,0x3a7bd5,0xff6fa8,0xe0602a];let n=0;
  for(const[r,y,c]of[[4.4,.8,10],[3.3,2.1,8],[2.1,3.3,6],[1.0,4.2,3]])for(let i=0;i<c;i++){const a=i/c*2*PI+R(),f=furn(K_[n%K_.length],PC[n%8]);P.pop();n++;f.g.position.set(cos(a)*r,y,PZ+sin(a)*r*.8);f.g.rotation.set((R()-.5)*.5,R()*6,(R()-.5)*.5);pile.add(f.g)}}
 const RMP=[[-5.6,-2.2,6.4,.5],[5.4,-1.9,6.6,-.6],[-3.4,-2.4,8.4,.2],[3.6,-2.2,8.2,-.3],[-6.4,-2.6,2.2,.9],[6.6,-2.4,1.6,-1]];
 // ---------- waiting cars (convertibles) outside Grandma's, everybody killing time so they're not early
 const WCP=[[-5.6,-50,0],[5.6,-54,PI],[-5.6,-60,0],[5.6,-64,PI],[-5.6,-70,0],[5.6,-74,PI]];
 const cars=WCP.map(([x,z,ry],i)=>{const c=W.car([0x3a7bd5,0xe2a52e,0x2fa07a,0xcf4a4a,0x8e44ad,0x27b3c4][i]);c.children[1].visible=c.children[2].visible=false;c.scale.setScalar(2.1);c.position.set(x,0,z);c.rotation.y=ry;return add(c)});
 // ---------- physics helpers
 const ballis=(p0,pt,Tf)=>({x:(pt[0]-p0[0])/Tf,y:(pt[1]-p0[1])/Tf+14*Tf,z:(pt[2]-p0[2])/Tf});
 const tmp=G();st.s.add(tmp);
 // house motion. Steve's (frame 1) is already being dragged at 9/s. Grandma's goes at "Was.".
 const sBack=t=>-17-9*(t+.6);
 const tT=L.d5.end-.02,gDz=t=>{const u=t-tT;return u<0?0:u<1?-15*u*u:-15-30*(u-1)},gTilt=t=>t<tT?0:.2*ss(cl((t-tT)/.3)),gV=t=>{const u=t-tT;return u<0?0:u<1?-30*u:-30};
 const poseRig=(r,back,tilt,x=0)=>{r.position.set(x,0,back);r.rotation.set(-tilt,0,0);r.updateMatrixWorld(true)};
 const doorW=(r,dx=0)=>r.localToWorld(V(dx,.6*r.S,6*r.S+.4));
 // ---------- physics A (frame 1): Steve's furniture falls out of his towed house
 const tA0=-.6,SA=new Sim(RAPIER,.7),RA=rng(5);
 const AK=[['couch',0x27b3c4],['tv',0],['box',0],['chair',0xe0602a],['bed',0x3a7bd5],['box',0],['table',0xd8a040],['fridge',0],['clock',0],['box',0]];
 const AF=AK.map(([k,c],i)=>{const f=furn(k,c,k=='box'?(i==2?"STEVE'S\nSTUFF":'SHAMPOO'):k=='tv'?'NEWS:\nSTEVE\nWAS IN\nTHE SHOWER':undefined);const b=SA.add(['box',...f.s],[i*12,-100,0],{dens:.5,fr:.7,re:.2,ang:.3});b.setGravityScale(0,true);return{...f,b,tl:i*.42}});
 SA.run(L.a2.start+.5-tA0,s=>{const t=tA0+s;for(const f of AF)if(!f.go&&t>=f.tl){f.go=1;poseRig(tmp,sBack(t),.16);tmp.S=1.4;const p=doorW(tmp,(RA()-.5)*2);f.b.setTranslation({x:p.x,y:p.y+.8,z:p.z},true);f.b.setGravityScale(1,true);f.b.wakeUp();f.b.setLinvel({x:(RA()-.5)*6,y:3+RA()*3,z:-9+6+RA()*4},true);f.b.setAngvel({x:(RA()-.5)*6,y:(RA()-.5)*6,z:(RA()-.5)*6},true)}});
 // ---------- the bath sled
 const tK=L.b3.end-.05,tD=tK+.45,tHit=L.c1.end+.3,zH=GF+2.62+1.95;// tub centre when it hits the step
 const tubP=t=>{if(t<tK)return{p:[0,PY,PZ],r:[0,0,0]};if(t<tD){const u=(t-tK)/.45;return{p:[0,PY*(1-u**1.6),PZ-7.5*ss(u)],r:[-.55*sin(PI*u),.2*u,0]}}
  if(t<tHit){const u=(t-tD)/(tHit-tD);return{p:[.5*sin(u*9),0,lerp(PZ-7.5,zH,u)],r:[0,.15*sin(t*7),.06*sin(t*11)]}}
  const u=cl((t-tHit)/.55);return{p:[lerp(0,7.2,ss(u)),2.6*4*u*(1-u),lerp(zH,zH+5,u)],r:[0,.4*u,PI*ss(u)]}};
 const SB=new Sim(RAPIER,.75),RB=rng(77);
 const tubB=SB.add(['box',2.2,1.5,3.9],[0,PY+.75,PZ],{kin:true});
 for(const[x,z,ry]of WCP)SB.add(['box',5,3,9.6],[x,1.5,z],{kin:true});
 SB.add(['box',16.4,13,1],[0,6.5,GF],{kin:true});SB.add(['box',3,1.2,2.6],[0,.6,GF+1.3],{kin:true});
 const OBP=[[-.7,-14],[.9,-30],[-.4,-45]];
 const OD=OB.map((c,i)=>{const[x,z]=OBP[i];const d=SB.doll([x,.05,z],[0,0,0]);d.forEach(b=>b.setGravityScale(0,true));return{c,d,z,on:0}});
 const BINP=[[.8,-7],[-.9,-20]];
 const BIN=BINP.map(([x,z])=>{const g=add(G(at(cyl(.62,.55,1.5,0x2f8f46,14),0,0,0),at(cyl(.68,.68,.16,0x1f6f36,14),0,.8,0)));const b=SB.add(['cyl',.6,1.6],[x,.8,z],{dens:.3,fr:.6,re:.3});return{g,b}});
 const tB0=tK-.05;
 SB.run(L.e4.end+.5-tB0,s=>{const t=tB0+s;const q=tubP(Math.min(t,tHit));if(t>tHit+.3)tubB.setNextKinematicTranslation({x:7.2,y:.75,z:zH+5});else tubB.setNextKinematicTranslation({x:q.p[0],y:q.p[1]+.75,z:q.p[2]});for(const o of OD)if(!o.on&&q.p[2]<o.z+4){o.on=1;const sx=o.z<-20&&o.z>-40?1:-1;o.d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:sx*(13+RB()*3),y:13+RB()*3,z:-8},true);b.setAngvel({x:(RB()-.5)*8,y:(RB()-.5)*6,z:sx*-6},true)})}});
 // ---------- physics C: Grandma's house is towed, her stuff falls out of the front door, Kevin is left holding the door
 const KG=[-1.2,0,GF+3.2],DG=[4.6,0,GF+6.2],GTP=[2.2,0,GF+4.2];
 const SC=new Sim(RAPIER,.7),RC=rng(13);SC.add(['box',2.6,5.6,1.8],[KG[0],2.8,KG[2]],{kin:true});SC.add(['box',2.6,1.6,4],[7.2,.8,zH+5],{kin:true});
 const CK=[['chair',0xff6fa8],['box',0,'KNITTING'],['tv',0,'GAME SHOW\n(EXACT\nPRICE)'],['table',0xd8a040],['box',0,'MORE\nKNITTING'],['couch',0xa86fd8],['clock',0],['box',0,'BATH\nSALTS'],['fridge',0],['chair',0xff9ad5]];
 const CF=CK.map(([k,c,lb],i)=>{const f=furn(k,c,lb);const b=SC.add(['box',...f.s],[i*12,-100,0],{dens:.5,fr:.75,re:.15,ang:.4});b.setGravityScale(0,true);return{...f,b,tl:tT+.12+i*.11}});
 const tC0=tT-.05;
 SC.run(L.e4.end+.5-tC0,s=>{const t=tC0+s;for(const f of CF)if(!f.go&&t>=f.tl){f.go=1;poseRig(tmp,GB+gDz(t),gTilt(t));tmp.S=1.8;const p=doorW(tmp,(RC()-.5)*2.4);f.b.setTranslation({x:p.x,y:p.y+1,z:p.z},true);f.b.setGravityScale(1,true);f.b.wakeUp();f.b.setLinvel({x:(RC()-.5)*7,y:4+RC()*4,z:gV(t)+14+RC()*8},true);f.b.setAngvel({x:(RC()-.5)*7,y:(RC()-.5)*6,z:(RC()-.5)*7},true)}});
 for(const o of[street,...P,...C.map(c=>c.g)])st.s.add(o);
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){st.s.add(c.g);c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0)}
  for(const x of[kPh,gPh,clip,remote,duckHat,foamHat,cap])x.visible=false;KT.rd.visible=GT.rd.visible=true;street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const stampAt=(s,p,k,col='#e8281c',rot=-.15,size=86)=>{const[X,Y_,z]=scr(p);if(z<1)st.text(s,Y_,size,col,{x:X,k,rot})};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const ov=[];
 // a phone screen drawn big next to the speaker
 const phoneUI=(X,Y,k,head,msg,sub,col='#2f6fd0')=>{const c=st.x;c.save();c.translate(X,Y);c.scale(k,k);c.rotate(.05);c.fillStyle='#0b0b12';c.beginPath();c.roundRect(-210,-300,420,600,56);c.fill();c.fillStyle='#eef3fb';c.beginPath();c.roundRect(-188,-262,376,524,36);c.fill();
  c.fillStyle='#15151c';c.font='900 34px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText(head,0,-215);c.fillStyle='#cfd6e6';c.fillRect(-170,-188,340,4);
  c.font='900 46px Inter';const L_=msg.split('\n'),w=Math.max(...L_.map(l=>c.measureText(l).width))+56,h=L_.length*56+34;c.fillStyle=col;c.beginPath();c.roundRect(-w/2,-100,w,h,30);c.fill();c.fillStyle='#ffffff';L_.forEach((l,i)=>c.fillText(l,0,-100+45+i*56));
  c.fillStyle='#7a8296';c.font='700 30px Inter';c.fillText(sub,0,-100+h+40);c.restore()};
 const sit=(c,ry=0)=>{c.lL.rotation.x=c.lR.rotation.x=-PI/2;c.body.rotation.y=0;return c};
 const inTub=(tb,c,ry,z)=>{tb.seat.add(c.g);c.place(0,-1.45,z,ry);sit(c)};
 const putTub=(tb,q)=>{tb.visible=true;tb.position.set(...q.p);tb.rotation.set(...q.r)};
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 const crane=(tr,r,on,t)=>{const base=tr.localToWorld(V(0,3.6,3)),ch=chim(r);const tip=[ch.x,ch.y+3.2,ch.z];link(tr.boom,[base.x,base.y,base.z],tip);tr.boom.scale.x=tr.boom.scale.z=1;
  const hk=on?[ch.x,ch.y+.3,ch.z]:[ch.x,ch.y+2.1+.15*sin(t*3),ch.z+.2];link(tr.chain,tip,hk);tr.hook.visible=true;tr.hook.position.set(...hk)};
 // ---------- the world at time t
 const pileOn=(t)=>{pile.visible=true;pileS.visible=true;pileS.position.set(-5.6,3.2,10.5);pileS.rotation.y=.35;
  RM.forEach((c,i)=>{const[x,y,z,ry]=RMP[i];c.place(x,y,z,ry);c.idle(t+i);c.f({mood:i%2?'flat':'grit',brow:-.4,look:[i%2?-.5:.5,.2]});if(i==2||i==3){aim(c.aR,.3,1,.3)}})};
 const grandmaHouse=(t)=>{const dz=gDz(t);poseRig(GH,GB+dz,gTilt(t));GH.visible=true;GH.h.door.visible=t<tT;slab.visible=true;gmS.visible=true;gmS.position.set(-7.4,3.4,GF+2.5);gmS.rotation.y=.3;mat_.visible=t<tT;mat_.position.set(0,.2,GF+3.4);
  TR2.visible=true;TR2.position.set(0,0,GB+dz-7.5);TR2.rotation.set(0,0,0);TR2.updateMatrixWorld(true);crane(TR2,GH,t>=L.d4.start-.1,t);
  lawS.visible=true;lawS.position.set(-10.2,4.4,GF+26);lawS.rotation.y=.62};
 const waitingCars=(t,ph=1)=>{cars.forEach(c=>c.visible=true);CS.forEach((c,i)=>{const[x,z,ry]=WCP[i];c.place(x+(ry?.0:0),-.45,z+(ry?-.6:.6),ry?PI:0);sit(c);c.f({mood:'flat',brow:.2,look:[0,-.6]});c.head.rotation.x=.35;aim(c.aR,0,-.2,1);aim(c.aL,.1,-.3,1)})};
 const sled=t=>{OD.forEach(o=>{o.c.rag(o.d.map(b=>play(b,t-tB0)));o.c.f(o.on?{open:1,wide:1,brow:-1}:{open:.6,wide:.8,brow:-.6,look:[0,.2]})});BIN.forEach(o=>put(o.g,play(o.b,t-tB0)))};
 const cheer=(t)=>CH.forEach((c,i)=>{const s=i%2?1:-1;c.place(s*9.2,0,-6-i*7.5,s*-.9);c.idle(t+i);const b=Math.max(beat('h2',t),t>L.h2.start&&t<tHit?.6:0);armsUp(c,b);c.f({open:.5*b,mood:'smile',brow:.6})});
 const spill=t=>{CF.forEach(f=>{if(t>=f.tl)put(f.g,play(f.b,t-tC0))})};
 const kTub=(t,f)=>{const q=tubP(t);putTub(KT,q);inTub(KT,K,0,-.55);K.f(f);foamHat.visible=true;aim(K.aL,-.5,-.25,.6);aim(K.aR,.5,-.25,.6);return q};
 const world=(t,o={})=>{street.visible=true;
  if(o.pile)pileOn(t);
  if(o.gh){grandmaHouse(t);sled(t);if(t>=tT)spill(t)}
  if(o.cars)waitingCars(t);
  if(o.cheer)cheer(t);
  lateS.visible=true;if(o.pile||o.gh){lateS.position.set(9.6,3.6,o.gh?GF+20:-2);lateS.rotation.y=-.7}else{lateS.position.set(-10,3.6,-4);lateS.rotation.y=.7}};
 // Kevin knocked over: the tub ends upside down on the pavement
 const kTubDown=t=>{putTub(KT,tubP(Math.max(t,tHit+.6)))};
 const kStand=(t,f,ry=0,o={})=>{K.place(...KG,ry);K.idle(t);K.f(f);duckHat.visible=true;foamHat.visible=true;if(o.ph)kPh.visible=true};
 const dStand=(t,f,ry=-.5)=>{D.place(...DG,ry);D.idle(t);D.f(f);clip.visible=true};
 // Kevin holding the door after the tow (he spins once with it)
 const kDoor=(t,f,ry=PI)=>{const u=cl((t-tT)/.55),spin=t<tT+.6?ss(u)*2*PI:0;K.place(KG[0],0,KG[2],ry+spin);K.idle(t);K.f(f);duckHat.visible=foamHat.visible=true;
  KD.visible=true;K.g.updateMatrixWorld(true);const p=K.g.localToWorld(V(2.5,2.55,.2));KD.position.copy(p);KD.rotation.set(0,ry+spin,(t<tT+.6?.25*sin(u*PI):0)-.05);aim(K.aR,1,.15,.1)};
 const gArrive=t=>{const t0=L.h3.end+.65,t1=L.e1.start-.05,u=cl((t-t0)/(t1-t0)),k=1-(1-u)**2.4;return{p:[GTP[0],0,lerp(GF+40,GTP[2],k)],r:[0,PI+.05*sin(t*6)*(1-u),0],u}};
 const gTub=(t,f)=>{const q=gArrive(t);putTub(GT,q);inTub(GT,GM,0,-.55);GM.f(f);cap.visible=true;aim(GM.aL,-.5,-.25,.6);aim(GM.aR,.5,-.25,.6);return q};
 const ids=TM.lines.map(l=>l.id);
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(470,Math.min(st.W-470,X)),max:900})};
 const KC=(dx,dy,dz,ty=4.4,fov=40,sh=0,t=0)=>st.look([KG[0]+dx,dy,KG[2]+dz],[KG[0],ty,KG[2]],fov,0,sh,t);
 const DC=(dx,dy,dz,ty=4.6,fov=40,sh=0,t=0)=>st.look([DG[0]+dx,dy,DG[2]+dz],[DG[0],ty,DG[2]],fov,0,sh,t);
 const two=(t,sh=0)=>st.look([10.5,5.8,KG[2]+13],[1.6,4.3,KG[2]+1.2],40,0,sh,t);
 const shot={
 a1(t,u){world(t);SH.visible=true;poseRig(SH,sBack(t),.16);TR1.visible=true;TR1.position.set(6,0,sBack(t)-7.5);TR1.rotation.set(0,0,0);TR1.updateMatrixWorld(true);crane(TR1,SH,1,t);
  AF.forEach(f=>{if(t>=f.tl)put(f.g,play(f.b,t-tA0))});
  const sz=-6-7.8*t;ST.place(2.6,0,sz,PI-.1);ST.run(t,2.6,1,2);ST.f({open:.8,wide:1,brow:-1,mood:'grit'});
  WA.forEach((c,i)=>{c.place(-9.2,0,-6-i*7-5*t*0,.9);c.idle(t+i);const b=beat('h1',t);if(t>L.h1.start-.05)armsUp(c,Math.max(b,.5));c.f({open:t>L.h1.start?.6:0,mood:'smile',brow:.5,look:[.6,0]})});
  const cz=sBack(t)+8.4+24+1.2*(t+.6);st.look([8.6,8.6,cz],[1.2,6.2,cz-40],50,0,.02*beat('h1',t),t);
  ov.push(()=>{lab('BIGSTEVE42',[2.6,8,sz],44,'#ffd92e');lab('(SAID 5 MIN. WAS IN THE SHOWER)',[2.6,7,sz],32,'#ffffff');const hp=chim(SH);lab("STEVE'S HOUSE (BEING TOWED)",[hp.x,hp.y+2.5,hp.z],40,'#7fd3ff');
   if(t>2.2)big('LATE = TOWED','#e8281c',back((t-2.2)/.14),1250,-.1,120)})},
 h1(t,u){shot.a1(t,u+L.h1.start-L.a1.start)},
 a2(t,u){world(t,{pile:1});kTub(t,{open:m('a2',t),mood:'smile',brow:.6,look:[.4,.1]});K.talk(t,m('a2',t)*.15);kPh.visible=true;aim(K.aR,.25,1.1,.9);foamHat.visible=false;KT.rd.visible=false;
  st.look([1.2,PY+4.6,PZ+7.2],[.5,PY+3.6,PZ],40,0,0,t);
  if(t>word('a2',5)-.1)ov.push(()=>phoneUI(800,820,lerp(.6,.85,back((t-word('a2',5)+.1)/.16)),'TO: GRANDMA','5 min away!!',t>L.a2.end-.3?'SENT. FROM THE BATH.':'sending...'))},
 a3(t,u){world(t,{pile:1});kTub(t,{open:m('a3',t),mood:'flat',brow:.4,wide:.2,look:[0,0]});K.talk(t,m('a3',t)*.15);
  TO.place(2.7,3.7,PZ+.8,-.8);TO.idle(t);TO.f({mood:'flat',brow:-.7,look:[-.6,0]});
  const p=ss(cl(u/.5));st.look([lerp(1.2,3.6,p),lerp(PY+4.6,PY+5.2,p),lerp(PZ+7.2,PZ+14.5,p)],[lerp(.5,.4,p),lerp(PY+3.6,PY+2,p),PZ],lerp(40,46,p),0,0,t);
  if(t>word('a3',3)+.05)ov.push(()=>{big('IN THE BATH','#7fd3ff',back((t-word('a3',3)-.05)/.14),1180);lab('RUBBER DUCK (NOT A COP)',[.55,PY+2.4,PZ+1.3],34,'#ffd92e')})},
 b1(t,u){world(t,{pile:1});kTub(t,{mood:'flat',brow:-.4,wide:.3,look:[.6,0]});TO.place(2.7,3.7,PZ+.8,-.8);TO.idle(t);TO.f({open:m('b1',t),mood:'grit',brow:-.8,look:[-.4,0]});TO.talk(t,m('b1',t)*.3);if(t>word('b1',3)-.1)aim(TO.aR,-1,.1,.2);
  st.look([6.4,PY+4.4,PZ+10.5],[1.8,PY+3,PZ+.4],40,0,0,t);ov.push(()=>lab('TOILET (CALLED THE BATHROOM)',[2.7,3.7+6.6,PZ+.8],36,'#cdb8ff'))},
 b2(t,u){world(t,{pile:1,gh:1});kTub(t,{open:m('b2',t),mood:'grit',brow:-.9,wide:.4,look:[0,0]});K.talk(t,m('b2',t)*.4);aim(K.aR,.4,.5,-1);K.head.rotation.y=.25*sin(t*3);
  TO.place(2.7,3.7,PZ+.8,-.8);TO.idle(t);TO.f({mood:'flat',brow:-.6,look:[-.5,0]});
  st.look([-2.2,PY+4.8,PZ+9.5],[.4,PY+2.6,PZ-10],42,0,0,t);ov.push(()=>{lab("GRANDMA'S",[0,15,GF],44,'#ff9ad5');lab('(OTHER SIDE OF TOWN)',[0,12.5,GF],32,'#ffffff')})},
 b3(t,u){world(t,{pile:1,gh:1});kTub(t,{open:t>tK?1:0,mood:'flat',brow:t>tK?-1:.2,wide:t>tK?1:.3,look:[.6,0]});
  const k=t>word('b3',3)-.15;TO.place(2.7,3.7,PZ+.8,-.8);TO.idle(t);TO.f({open:m('b3',t),mood:'smile',brow:.4,look:[-.5,-.2]});TO.talk(t,m('b3',t)*.2);if(k){TO.lR.rotation.x=-1.1;TO.body.rotation.z=-.15}
  st.look([-6.5,PY+4.2,PZ+10.5-u],[.8,PY+2.2,PZ-.5],42,0,0,t)},
 h2(t,u){world(t,{pile:1,gh:1,cars:1,cheer:1});const q=kTub(t,{open:1,mood:'grit',brow:-1,wide:1,look:[0,.2]});armsUp(K,.9);sled(t);
  const b=beat('h2',t);st.look([q.p[0]+2.2,q.p[1]+7.4,q.p[2]+10.5],[q.p[0],q.p[1]+2.8,q.p[2]-3],46,0,.04+.03*b,t);
  ov.push(()=>lab('KEVIN (BACKWARDS)',[q.p[0],q.p[1]+6.6,q.p[2]],40,'#ff5a4d'))},
 c1(t,u){world(t,{gh:1,cars:1,cheer:1});sled(t);
  if(t<tHit-.18){const q=kTub(t,{open:m('c1',t)*.6+.4,mood:'smile',brow:.9,wide:.6,look:[0,0]});aim(K.aR,.8,.6,.3);aim(K.aL,-.8,.6,.3);
   st.look([q.p[0]+1.4,q.p[1]+5.6,q.p[2]+7.5],[q.p[0],q.p[1]+3.2,q.p[2]-1],44,0,.05,t);ov.push(()=>{lab("GRANDMA'S (AHEAD)",[0,22,GZ],36,'#ff9ad5')})}
  else{kTubDown(t);const f=(t-tHit)/.35;
   if(t<tHit)kTub(t,{open:1,wide:1,brow:-1});
   else if(f<1){K.place(0,lerp(1.2,2.4,f)+1.2*4*f*(1-f),lerp(zH,GF+.6,f),0);K.f({open:1,wide:1,brow:-1});armsUp(K,1);K.g.rotation.x=-.5*f;foamHat.visible=duckHat.visible=true}
   else{const s=cl((t-tHit-.35)/.4);K.place(0,lerp(2.4,.6,ss(s)),GF+.75,0);K.body.scale.z=.45;K.f({blink:1,mood:'flat'});aim(K.aL,-.7,.4,.1);aim(K.aR,.7,.4,.1);foamHat.visible=duckHat.visible=true}
   dStand(t,{mood:'flat',brow:.2,look:[-.5,0]},-.4);
   st.look([-2,7.5,GF+22],[2.5,3.2,GF+3],46,0,t<tHit+.6?.18*(1-(t-tHit)/.6):0,t);if(t>tHit+.15)ov.push(()=>big('2:13 EARLY','#ffd92e',back((t-tHit-.15)/.14),1250,-.1,120))}},
 c2(t,u){world(t,{gh:1,cars:1});kTubDown(t);K.place(0,.6,GF+.75,0);K.body.scale.z=.45;K.f({blink:1});aim(K.aL,-.7,.4,.1);aim(K.aR,.7,.4,.1);foamHat.visible=duckHat.visible=true;
  dStand(t,{open:m('c2',t),mood:'flat',brow:.5,look:[-.3,0]},-.25);D.talk(t,m('c2',t)*.2);
  const p=back((t-L.c2.start-.05)/.12);DC(-1.2-.3*p,5.4,9.5-1.2*p,4.8,40,.03*p,t);ov.push(()=>big('EARLY.','#ffd92e',p,1230))},
 c3(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{open:m('c3',t),mood:'smile',brow:.8,wide:.3,look:[.2,0]},.15);K.talk(t,m('c3',t)*.4);armsUp(K,.55);
  dStand(t,{mood:'flat',brow:.6,look:[-.6,0]},-.6);KC(.6,5.2,11.5,4.2,40,0,t)},
 c4(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{mood:'flat',brow:-.3,wide:.3,look:[.6,0]},.5);
  dStand(t,{open:m('c4',t),mood:'flat',brow:.7,look:[-.5,0]},-.6);D.talk(t,m('c4',t)*.2);if(t>word('c4',3)-.1&&t<word('c4',8)-.1)aim(D.aR,.5,.15,1);
  two(t);ov.push(()=>{const c=chim(GH);lab('DUCK TOWING (ALWAYS READY)',[c.x,c.y+5,c.z],34,'#ffd92e')})},
 c5(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{open:m('c5',t),mood:'grit',brow:-.8,wide:.4,look:[0,0]},.15);K.talk(t,m('c5',t)*.4);aim(K.aL,-.8,-.2,.6);aim(K.aR,.8,-.2,.6);
  dStand(t,{mood:'flat',brow:.6,look:[-.5,0]},-.6);KC(.4,5.1,10.5-u*.3,4.4,40,0,t)},
 c6(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{mood:'flat',brow:-.4,wide:.5,look:[0,.1]},.3);dStand(t,{open:m('c6',t),mood:'flat',brow:.6,look:[0,0]},-.5);D.talk(t,m('c6',t)*.2);
  const w=ss(cl((t-word('c6',1)+.1)/.4));if(w<=0)DC(-.8,5.2,8.5,4.6,40,0,t);else st.look([lerp(DG[0]-.8,0,w),lerp(5.2,8.5,w),lerp(DG[2]+8.5,KG[2]+1,w)],[lerp(DG[0],0,w),lerp(4.6,2.4,w),lerp(DG[2],-60,w)],lerp(40,50,w),0,0,t);
  if(w>.5)ov.push(()=>{const T_=['WAITING SO HE ISN\'T EARLY','"ON A CALL"','WILL WALK IN AT :00','HERE SINCE TUESDAY','"LEAVING NOW" FACE','40 MIN EARLY. HIDING.'];WCP.forEach(([x,z],i)=>lab(T_[i],[x,6.6,z],30,'#ffd92e'))})},
 d1(t,u){world(t,{gh:1,cars:1});kTubDown(t);const r=t>word('d1',3)-.05;kStand(t,{open:m('d1',t),mood:r?'smile':'grit',brow:r?.9:-.5,look:[0,0]},r?.3:PI);K.talk(t,m('d1',t)*.3);
  if(!r){const kn=[0,1,2].some(i=>Math.abs(t-word('d1',i)-.05)<.07);aim(K.aR,.1,.3,kn?1:.4)}else armsUp(K,.9);
  dStand(t,{mood:'flat',brow:.4,look:[-.5,0]},-.6);st.look([6.5,5.6,KG[2]+10],[-.4,4.2,KG[2]-1.2],42,0,0,t);
  if(r)ov.push(()=>big('ON TIME!','#7ef0b0',back((t-word('d1',3))/.14),1240))},
 d2(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{open:m('d2',t),mood:'flat',brow:.4,wide:.3,look:[.3,-.3]},.2,{ph:1});aim(K.aR,.25,1.1,.9);
  dStand(t,{mood:'flat',brow:.4,look:[-.5,0]},-.6);KC(-.6,5.1,9,4.4,40,0,t);
  if(t>L.d2.end-.02)ov.push(()=>phoneUI(290,780,lerp(.5,.8,back((t-L.d2.end+.02)/.16)),'FROM: GRANDMA','5 min away\nsweetie!! xx','sent 2 hours ago','#d65fb8'))},
 d3(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{mood:'flat',brow:-.3,wide:.5,look:[.6,-.2]},.2,{ph:1});aim(K.aR,.25,1.1,.9);
  dStand(t,{open:m('d3',t),mood:'flat',brow:.7,look:[-.6,-.2]},-.7);D.talk(t,m('d3',t)*.15);D.body.rotation.x=.12;
  two(t);ov.push(()=>phoneUI(800,540,.55,'FROM: GRANDMA','5 min away\nsweetie!! xx','sent 2 HOURS ago','#d65fb8'))},
 d4(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{open:m('d4',t),mood:'grit',brow:-1,wide:.8,look:[0,0]},.15);K.talk(t,m('d4',t)*.4);aim(K.aR,.3,.05,-1);
  dStand(t,{mood:'flat',brow:.6,look:[-.4,.2]},-.6);remote.visible=true;clip.visible=false;
  st.look([6,25,KG[2]+19],[.5,8.5,GF-2],48,0,0,t);ov.push(()=>{const c=chim(GH);lab('HOOKED',[c.x,c.y+1.2,c.z+2],52,'#ff5a4d')})},
 d5(t,u){world(t,{gh:1,cars:1});kTubDown(t);kStand(t,{mood:'grit',brow:-1,wide:.8,look:[.6,0]},.15);aim(K.aR,.3,.05,-1);
  dStand(t,{open:m('d5',t),mood:'flat',brow:.8,look:[-.3,0]},-.3);D.talk(t,m('d5',t)*.1);remote.visible=true;clip.visible=false;aim(D.aR,.7,-.3,.5);
  const p=back((t-word('d5',0)-.1)/.12);DC(-.8,5.3,8.6-1.2*p,4.7,40,.02*p,t);if(t>word('d5',0)+.1)ov.push(()=>big('WAS.','#ff5a4d',p,700))},
 h3(t,u){world(t,{gh:1,cars:1});kTubDown(t);kDoor(t,{open:1,wide:1,brow:-1,mood:'grit'},.15);dStand(t,{mood:'flat',brow:.6,look:[-.4,0]},-.6);remote.visible=true;
  CS.forEach(c=>{const b=beat('h3',t);if(b>0)armsUp(c,b)});
  if(gArrive(t).u>0)gTub(t,{open:.5,mood:'smile',brow:.6});
  const b=beat('h3',t);st.look([3,9,GF+22],[0,5,GF-7],52,0,t<tT+1.2?.12:.03*b,t);
  ov.push(()=>{lab("GRANDMA'S HOUSE (LEAVING)",[0,23,GB+gDz(t)],40,'#ff9ad5');if(t>tT+.5)lab('KEVIN (HAS A DOOR)',[KG[0],8,KG[2]],36,'#ff5a4d')})},
 e1(t,u){world(t,{gh:1,cars:1});kTubDown(t);gTub(t,{open:m('e1',t),mood:'smile',brow:.6,look:[.3,0]});GM.talk(t,m('e1',t)*.2);if(t<word('e1',2))aim(GM.aR,.6+.3*sin(t*14),1,.1);
  kDoor(t,{mood:'flat',brow:-.6,wide:.5,look:[-.5,0]},PI+.3);
  st.look([GTP[0]-1.2,4.9,GTP[2]-13+u*.2],[GTP[0]-1.4,3.6,GTP[2]],40,0,0,t);ov.push(()=>lab('GRANDMA ("5 MIN AWAY" SINCE 6PM)',[GTP[0],6.4,GTP[2]],32,'#ff9ad5'))},
 e2(t,u){world(t,{gh:1,cars:1});kTubDown(t);gTub(t,{mood:'smile',brow:.5,look:[-.5,0]});kDoor(t,{open:m('e2',t),mood:'flat',brow:-1,wide:.3,look:[0,0]},PI);K.talk(t,m('e2',t)*.2);
  st.look([KG[0]-.4,5.1,KG[2]-10+u*.3],[KG[0]+.2,4.3,KG[2]],40,0,0,t)},
 e3(t,u){world(t,{gh:1,cars:1});kTubDown(t);gTub(t,{open:m('e3',t),mood:'smile',brow:.7,look:[-.4,0]});GM.talk(t,m('e3',t)*.2);if(t>word('e3',3)-.1)aim(GM.aR,.3,.5,-1);
  kDoor(t,{mood:'flat',brow:-.8,wide:.6,look:[.5,0]},PI+.2);
  st.look([.5,5,KG[2]-16.5],[.5,3.7,KG[2]],40,0,0,t)},
 e4(t,u){world(t,{gh:1,cars:1});kTubDown(t);gTub(t,{open:m('e4',t),mood:'smile',brow:.8,look:[.3,-.3]});GM.talk(t,m('e4',t)*.15);gPh.visible=true;aim(GM.aR,.7,.25,.8);
  kDoor(t,{open:t>word('e4',4)?.8:0,mood:'grit',brow:-1,wide:t>word('e4',2)?1:.4,look:[.6,0]},PI+.2);
  st.look([.5,5,KG[2]-16.5+u*.5],[.5,3.7,KG[2]],40,0,0,t);
  if(t>word('e4',2)-.1)ov.push(()=>phoneUI(540,560,lerp(.4,.58,back((t-word('e4',2)+.1)/.16)),'TO: EVERYONE (2,417)','5 min away!!',t>word('e4',6)?'SENT. FROM THE BATH.':'typing...','#d65fb8'))}};
 // ---------- the board
 const etaK=t=>{const a=L.a2.start,e1=300-(tK-a)*3;if(t<tK)return 300-(t-a)*3;if(t<tHit)return lerp(e1,133,(t-tK)/(tHit-tK));const w=[0,1,2,3].map(i=>word('d1',i));if(t<w[0])return lerp(133,4,cl((t-tHit)/(w[0]-tHit)));if(t<w[1])return 3;if(t<w[2])return 2;if(t<w[3])return 1;return 0};
 const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 const left=t=>{if(t<L.d2.end)return["KEVIN'S ETA",fmt(etaK(t)),t>=word('d1',3)?'#7ef0b0':etaK(t)<30?'#ff5a4d':'#ffd92e'];if(t<L.e1.start)return["GRANDMA'S ETA",'2 HRS LATE','#ff5a4d'];if(t<word('e4',4))return["GRANDMA'S ETA",'HERE','#ff9d1f'];return["EVERYONE'S ETA",'5:00','#ffd92e']};
 const right=t=>t<L.a3.start?['TEXTING','#7fd3ff']:t<tK?['IN THE BATH','#7fd3ff']:t<tHit?['IN A BATH','#ff9d1f']:t<L.c5.start?['EARLY','#ff5a4d']:t<word('d1',3)?['WAITING','#ffd92e']:t<tT?['ON TIME','#7ef0b0']:['HAS A DOOR','#ff5a4d'];
 const chg=[L.a3.start,tK,tHit,L.c5.start,word('d1',3),tT,L.d2.end,L.e1.start,word('e4',4)];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  if(t>=L.a2.start-.04){const[la,a,ca]=left(t),[b,cb]=right(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz));st.board(a,b,t,pu,{la,lb:'KEVIN IS',ca,cb,pa:pu})}
  TM.capY={a1:1580,h1:1580,a2:1460,h2:1560,c1:1560,c6:1600,h3:1640,d2:1500,e4:1520}[id]||1420;st.captions(TM,t)}}
