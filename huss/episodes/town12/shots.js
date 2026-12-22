import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put,studs}=W;
// town12: In this town, if you walk into a room and forget why, you have to live there. Forever.
// Grandma's flambe sets Kevin's pile on fire. He runs to Linda's kitchen for the fire extinguisher, Linda's gossip distracts him, he forgets.
// The duck stamps him: he lives in the kitchen now. Everyone living in the cupboards came in for the same extinguisher. They all remember at once,
// it goes off like a rocket and blows them out through the wall... and outside, nobody remembers why they came outside. Loop.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const KZ=150,PZ=100,PY=4.9,LZ=40;
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),TO=new W.Toilet();
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const LI=new W.Blocky({name:'Linda',hair:'long',top:0xff6fa8,pants:0x3a7bd5,skin:0xf3c6a0,hairC:0xc7452b});
 const ST=new W.Blocky({name:'BigSteve42',hair:'flat',top:0xeab080,pants:0xffffff,skin:0xeab080,hairC:0xe3b23c});ST.tor.add(at(box(2.15,.9,1.2,0xffffff,.12),0,-.7,0));
 const mk=(i)=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const R1=mk(4),R2=mk(10),R3=mk(8),R4=mk(7),R5=mk(11),R6=mk(1),R7=mk(6);// TaxEvader9, Karen_Prime, Greg2 (full size); mom_said_no, dad_milk, toe_enjoyer, sock_thief (small)
 const WT=W.townies(4).slice(0,4);
 const C=[K,GM,D,TO,LI,ST,R1,R2,R3,R4,R5,R6,R7,...WT];
 TO.suitcase(true);
 // ---------- props
 const shade=(c,k=.85)=>new T.Color(c).multiplyScalar(k).getHex();
 const furn=(kind,c,label)=>{const g=G();let s;
  if(kind=='bed'){s=[4.4,1.5,2.4];g.add(at(box(4.4,.8,2.4,0x8a5a32,.08),0,-.35,0),at(box(4.2,.5,2.2,0xffffff,.15),0,.3,0),at(box(1.9,.52,2.22,c,.12),.9,.32,0),at(box(.9,.35,1.6,0xffffff,.15),-1.6,.62,0),at(box(.3,1.6,2.4,0x8a5a32,.06),-2.1,.2,0))}
  else if(kind=='couch'){s=[4,1.8,1.8];g.add(at(box(4,.9,1.8,c,.2),0,-.45,0),at(box(4,1.3,.5,c,.2),0,.25,-.65),at(box(.5,1.1,1.8,shade(c),.2),-1.75,-.1,0),at(box(.5,1.1,1.8,shade(c),.2),1.75,-.1,0))}
  else if(kind=='tv'){s=[2.8,1.7,.4];g.add(at(box(2.8,1.7,.4,0x15151c,.08),0,0,0));const sc=sign(label||'NEWS:\nPILE\nON FIRE',2.4,1.3,{bg:'#2f6fd0',fg:'#ffffff',border:'#2f6fd0',size:70});sc.position.z=.18;g.add(sc)}
  else if(kind=='box'){s=[1.5,1.3,1.5];g.add(studs(1.5,1.3,1.5,0xc9975a));const l=sign(label||'STUFF',1.2,.5,{bg:'#c9975a',fg:'#4a2c18',border:'#c9975a',size:120});l.position.set(0,0,.77);g.add(l)}
  else if(kind=='ward'){s=[2.2,4,1.2];g.add(at(box(2.2,4,1.2,0x9a6a3c,.08),0,0,0),at(box(.04,3.6,.05,0x5a3a22,0),0,0,.61))}
  else if(kind=='chair'){s=[1.8,1.9,1.6];g.add(at(box(1.8,1,1.6,c,.25),0,-.45,0),at(box(1.8,1.6,.45,c,.2),0,.15,-.58))}
  else if(kind=='fridge'){s=[1.8,3.6,1.5];g.add(at(box(1.8,3.6,1.5,0xf4f6fb,.12),0,0,0),at(box(.1,1,.12,0xaab2c0,.03),-.65,.8,.78))}
  else {s=[3,1.3,2];g.add(at(box(3,.3,2,c,.06),0,.5,0),...[[-1.3,-.8],[1.3,-.8],[-1.3,.8],[1.3,.8]].map(([x,z])=>at(box(.25,1.1,.25,shade(c,.8),.04),x,-.15,z)))}
  return{g:add(g),s}};
 // fire: flickering emissive cones on a list of base points; smoke balls rise in a column
 const FM=[0xff3b1f,0xff7a1a,0xffc21a].map(c=>W.mat(c,{emissive:c,emissiveIntensity:1.1,roughness:1}));
 const fire=(pts,sz=1)=>{const g=G();g.f=pts.map(([x,y,z],i)=>{const c=new T.Mesh(new T.ConeGeometry(.55*sz,1.6*sz,7),FM[i%3]);c.position.set(x,y,z);c.castShadow=false;g.add(c);return{c,x,y,z,ph:i*1.7,fr:7+i%5}});
  g.run=(t,k=1)=>{for(const o of g.f){const h=k*(.75+.35*sin(t*o.fr+o.ph)+.15*sin(t*23+o.ph*3));o.c.scale.set(k*(.9+.2*sin(t*9+o.ph)),Math.max(.05,h),k*(.9+.2*sin(t*9+o.ph)));o.c.position.y=o.y+.8*sz*h;o.c.rotation.z=.15*sin(t*6+o.ph)}};return add(g)};
 const smoke=(x,z,y0,n=22)=>{const g=G();for(let i=0;i<n;i++){const b=ball(1,i%2?0x55555c:0x6a6a72,{roughness:1},10);b.castShadow=false;g.add(b)}g.run=(t,k=1)=>g.children.forEach((b,i)=>{const u=((t*.22+i/n)%1+1)%1;b.position.set(x+3*sin(i*2.1+t*.4)*u+4*u,y0+u*34,z-2*u);b.scale.setScalar(k*(1.2+u*4.5))});return add(g)};
 // the pile (Kevin has lived under the town's furniture since town10), now on fire
 const pile=add(G());{const R=rng(41),K_=['bed','couch','fridge','box','ward','chair','table','tv','box','couch','chair','box'],PC=[0xd8352a,0x8e44ad,0x27b3c4,0xf2b92c,0x1fb36b,0x3a7bd5,0xff6fa8,0xe0602a];let n=0;
  for(const[r,y,c]of[[4.4,.8,10],[3.3,2.1,8],[2.1,3.3,6],[1.0,4.2,3]])for(let i=0;i<c;i++){const a=i/c*2*PI+R(),f=furn(K_[n%K_.length],PC[n%8]);P.pop();n++;f.g.position.set(cos(a)*r,y,PZ+sin(a)*r*.8);f.g.rotation.set((R()-.5)*.5,R()*6,(R()-.5)*.5);pile.add(f.g)}}
 const pfire=fire((()=>{const R=rng(3),o=[];for(let i=0;i<34;i++){const a=R()*2*PI,r=R()*4.6;o.push([cos(a)*r,Math.max(.4,5.6*(1-r/5.2))+R()*.6,PZ+sin(a)*r*.8])}return o})(),1.5);
 const psmoke=smoke(0,PZ,7);
 const pileS=add(sign("KEVIN'S PILE\n(HOME)",4.2,2,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 // Grandma's stove and flaming pan
 const stove=add(G(at(box(2.6,2.6,2,0xf4f6fb,.12),0,1.3,0),at(box(2.6,.12,2,0x24262e,.02),0,2.66,0),at(cyl(.45,.45,.06,0x111118,16),-.6,2.73,0),at(cyl(.45,.45,.06,0x111118,16),.6,2.73,0),at(box(1.9,1.2,.08,0x24262e,.05),0,1.2,1.02)));
 const pan=G(at(cyl(.75,.65,.3,0x2a2d36,20),0,0,0),at(box(.25,.12,1.6,0x2a2d36,.04),0,0,-1.1),at(cyl(.62,.62,.06,0xa8642c,16),0,.16,0));pan.position.set(0,-2.0,.9);pan.rotation.x=-PI/2;GM.aR.add(pan);
 const panF=fire([[0,.2,0],[.35,.2,.2],[-.35,.2,-.15],[.15,.2,-.35],[-.2,.2,.35]],.9);panF.removeFromParent();P.pop();pan.add(panF);panF.rotation.x=PI/2;
 // ---------- frame 1: the last thing left on BigSteve42's lot is his closet
 const closet=add(G(at(box(3.6,.3,2.6,0xb88a5c,.04),0,.15,0),at(box(3.6,7.4,.25,0xa87a4c,.04),0,3.7,-1.2),at(box(.25,7.4,2.6,0xa87a4c,.04),-1.8,3.7,0),at(box(.25,7.4,2.6,0xa87a4c,.04),1.8,3.7,0),at(box(3.9,.35,2.9,0x8a5a32,.04),0,7.5,0),at(box(3.4,.15,1.4,0x8a5a32,.03),0,6.2,-.5)));closet.position.set(0,0,LZ);
 const cDoor=G(at(box(3.4,7,.2,0xc99a6a,.05),-1.7,0,0),at(ball(.18,0xf2c84a,{metalness:.5}),-3,0,.15));cDoor.position.set(1.8,3.7,1.3);cDoor.rotation.y=-2.1;closet.add(cDoor);
 const mop=G(at(cyl(.08,.08,5.5,0xc9a060,8),0,2.75,0),at(cyl(.4,.3,.6,0xeeeeee,10),0,.3,0));mop.position.set(-1.2,0,LZ-.6);mop.rotation.z=.12;add(mop);
 const lotS=add(sign('LOT FOR SALE\n(HOUSE TOWED)',4,2.2,{bg:'#ffffff',fg:'#1c2a55',border:'#1c2a55',size:80,post:true}));
 const lawS=add(sign('FORGOT WHY?\n= HUSS!\n(YOU LIVE THERE NOW)',5,3,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));
 const lotSlab=add(at(studs(12,.3,9,0xb9bcc6),0,.15,LZ-1));
 // duck props
 const stamp=G(at(cyl(.12,.12,.7,0x6b4423,10),0,.35,0),at(ball(.22,0x6b4423),0,.75,0),at(box(.75,.22,.5,0xc4162a,.05),0,-.1,0));stamp.position.set(0,-1.45,.1);stamp.rotation.x=PI;D.aR.add(stamp);
 const clip=G(at(box(.9,1.2,.08,0x9a6a3c,.03),0,0,0),at(box(.75,.95,.02,0xffffff,0),0,-.05,.05));clip.position.set(0,-1.9,.35);D.aL.add(clip);
 const suds=G();{const R=rng(17);for(let i=0;i<9;i++){const b=ball(.22+R()*.2,0xffffff,{roughness:.9},10);b.position.set((R()-.5)*1.3,1.6+R()*.4,(R()-.5)*1.1);suds.add(b)}}D.head.add(suds);
 // the red forehead stamp
 const mark=()=>{const s=sign('LIVES\nHERE',.95,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:150});s.position.set(0,1.02,.62);s.rotation.x=-.05;return s};
 const sMark=mark(),kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);ST.head.add(sMark);K.tor.add(kMark);
 // ---------- Linda's house: front wall built from blocks (it is also the kitchen's back wall), side walls, back, roof
 const LH=0xf2a9c4,BW=2.5,BH=2.2,NX=8,NY=7,FZ=KZ-7;
 const blocks=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){if(i==1&&j<3)continue;const x=-10+BW*(i+.5),y=BH*(j+.5);const g=G(box(BW-.04,BH-.04,.8,(i+j)%2?LH:shade(LH,.94),.05));
  if(j==2&&(i==4||i==6)){g.add(at(box(1.9,1.6,.9,0x86d9f7,.04,{roughness:.2}),0,0,0),at(box(.12,1.6,.95,0xffffff,0),0,0,0),at(box(1.9,.12,.95,0xffffff,0),0,0,0))}
  if(j==2&&i==2)g.add(at(sign('EXTINGUISHER\nINSIDE\n(SOMEWHERE)',2.2,1.4,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:70}),0,0,-.42,0,PI,0));
  add(g);blocks.push({g,p:[x,y,FZ]})}
 const doorFrame=add(G(at(box(.3,6.9,1,0xffffff,.04),-7.6,3.45,FZ),at(box(.3,6.9,1,0xffffff,.04),-4.9,3.45,FZ),at(box(3,.3,1,0xffffff,.04),-6.25,6.75,FZ)));
 const lDoor=G(at(box(2.4,6.4,.2,0x2f6f9f,.05),1.2,0,0),at(ball(.16,0xf2c84a,{metalness:.5}),2.1,0,-.15));lDoor.position.set(-7.45,3.25,FZ-.4);lDoor.rotation.y=1.9;add(lDoor);
 const shell=add(G(at(box(.5,15.4,14.2,LH,.05),-9.95,7.7,KZ),at(box(.5,15.4,14.2,LH,.05),9.95,7.7,KZ),at(box(20.4,15.4,.5,LH,.05),0,7.7,KZ+7.1)));
 {const s=new T.Shape();s.moveTo(-11.4,0);s.lineTo(0,6);s.lineTo(11.4,0);s.closePath();const rf=new T.Mesh(new T.ExtrudeGeometry(s,{depth:15.6,bevelEnabled:false}),W.mat(0x7a4b8a,{roughness:.7}));rf.position.set(0,15.4,KZ-7.8);rf.castShadow=true;shell.add(rf)}
 const nameS=add(sign("LINDA'S\n(KNOCK. DON'T\nFORGET WHY.)",3.6,2.2,{bg:'#ffe6f4',fg:'#7a4b8a',border:'#7a4b8a',size:80,post:true}));
 // ---------- the kitchen inside
 const kit=add(G());const KW=0xfff1b8;
 kit.add(at(box(19.4,.2,13.4,0xe8eef2,.02),0,.0,KZ-.3));
 {const fl=W.room({wall:'#fff1b8',wall2:'#f6df8c',tile:true,floor:'#f4f4f4',floor2:'#d6475a',w:19.2,h:11.2,d:13});fl.children[0].visible=false;fl.position.set(0,.11,KZ-.1);kit.add(fl)}
 // inside face of the block wall, tiled yellow (on the blocks, so it flies with them)
 for(const b of blocks)b.g.add(at(box(BW-.06,BH-.06,.05,b.g.children.length>1&&b.p[1]>4&&b.p[1]<6&&Math.abs(b.p[0]-1.25)<3?0xfff1b8:0xfff1b8,.01),0,0,.42));
 // counter + sink + under-sink doors
 const CX=1.7;kit.add(at(box(5,3.2,2.4,0x4a8fd0,.06),CX,1.6,KZ-5.4),at(box(5.2,.25,2.6,0xf4f4f6,.05),CX,3.3,KZ-5.4),at(box(1.9,.1,1.4,0x3a4458,.02),CX,3.43,KZ-5.3),at(cyl(.1,.1,1.2,0xc9ced8,8),CX,4,KZ-6.2),at(box(.12,.12,.8,0xc9ced8,.02),CX,4.55,KZ-5.85));
 const usL=G(at(box(1.15,2.3,.12,0x5aa0e0,.04),.57,0,0),at(ball(.1,0xf2c84a),1,0,.1));usL.position.set(CX-1.2,1.45,KZ-4.15);const usR=G(at(box(1.15,2.3,.12,0x5aa0e0,.04),-.57,0,0),at(ball(.1,0xf2c84a),-1,0,.1));usR.position.set(CX+1.2,1.45,KZ-4.15);kit.add(usL,usR);
 // upper cabinets
 kit.add(at(box(5,2.4,1.4,0x4a8fd0,.05),CX,8.2,KZ-5.9));const ucL=G(at(box(2.4,2.3,.12,0x5aa0e0,.04),1.2,0,0)),ucR=G(at(box(2.4,2.3,.12,0x5aa0e0,.04),-1.2,0,0));ucL.position.set(CX-2.45,8.2,KZ-5.15);ucR.position.set(CX+2.45,8.2,KZ-5.15);kit.add(ucL,ucR);
 kit.add(at(box(4.6,2.1,.3,0x2a2f3c,.02),CX,8.2,KZ-6.5));
 // oven
 const OX=5.6;kit.add(at(box(2.6,3.2,2.4,0xe9edf2,.06),OX,1.6,KZ-5.4),at(box(2.7,.2,2.5,0x24262e,.03),OX,3.3,KZ-5.4));const ovD=G(at(box(2.3,2.2,.14,0x24262e,.05),0,1.1,0),at(box(1.6,1.1,.16,0xff9d4a,.02,{emissive:0xff7a1a,emissiveIntensity:.5}),0,1.25,0),at(box(1.6,.14,.2,0xc9ced8,.03),0,2.0,.12));ovD.position.set(OX,.45,KZ-4.15);kit.add(ovD);
 // fridge
 const FX=8.3;kit.add(at(box(2.6,7.4,2.2,0xf4f6fb,.12),FX,3.7,KZ-5.5));const frD=G(at(box(2.6,7.2,.16,0xeef1f6,.08),-1.3,0,0),at(box(.12,1.6,.2,0xaab2c0,.03),-2.3,.4,.15));frD.position.set(FX+1.3,3.7,KZ-4.35);kit.add(frD);
 // pantries on the side walls
 const pantry=(x,z,s)=>{const g=G(at(box(2,7.4,2.8,0x9a6a3c,.06),0,3.7,0));g.position.set(x,0,z);const d=G(at(box(.14,7.2,2.7,0xb88a5c,.05),0,0,-1.35*s),at(ball(.12,0xf2c84a),s*.1,0,-2.4*s));d.position.set(-s*1.02,3.7,1.35*s);g.add(d);g.d=d;kit.add(g);return g};
 const pL=pantry(-8.7,KZ-1.5,1),pR=pantry(8.7,KZ+.5,-1);pR.rotation.y=PI;
 // fire extinguisher (in plain sight), sign, calendar
 const EXM=[-3.0,5.0,KZ-6.05];
 const ext=add(G(at(cyl(.48,.48,1.9,0xd81f1c,18,{roughness:.3}),0,0,0),at(ball(.48,0xd81f1c,{roughness:.3}),0,.95,0),at(cyl(.2,.2,.4,0x24262e,10),0,1.35,0),at(box(.8,.12,.2,0x24262e,.03),.2,1.6,0),at(cyl(.08,.08,.9,0x24262e,8),.42,1.2,.2,0,0,-.6),at(cyl(.18,.05,.35,0x24262e,8),.75,.85,.2,0,0,-2.6),at(sign('FIRE',.7,.5,{bg:'#ffffff',fg:'#d11f33',border:'#ffffff',size:150}),0,.1,.49)));
 const bracket=add(at(box(1.3,.25,.4,0x9aa4b4,.03),EXM[0],EXM[1]-.95,KZ-6.4));
 const extS=add(sign('FIRE\nEXTINGUISHER\n\u2193',2.6,1.8,{bg:'#d81f1c',fg:'#ffffff',border:'#ffffff',size:80}));extS.position.set(EXM[0],EXM[1]+2.6,KZ-6.5);
 const calS=add(sign('DAYS SINCE\nANYONE\nREMEMBERED\n1,204',2.2,2.6,{bg:'#ffffff',fg:'#15151c',border:'#d6475a',size:70}));calS.position.set(-1.6,8.4,KZ-6.5);
 const popS=add(sign("LINDA'S KITCHEN\nPOP. 1?",3.8,1.2,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80}));popS.position.set(-9.35,8.6,KZ-3);popS.rotation.y=PI/2;
 // pots and cans on the counter (knocked flying by the rocket)
 const CAN=[[CX-1.9,'cyl',0xc4162a],[CX-1.2,'box',0xf2b92c],[CX+1.3,'cyl',0x1fb36b],[CX+2,'box',0x8e44ad],[OX-.5,'cyl',0x2a2d36],[OX+.5,'cyl',0x9aa4b4]];
 // ---------- physics A (frame 1): the closet shelf gives way on Steve
 const SA=new Sim(RAPIER,.7),RA=rng(5);
 for(const[w,h,d,x,y,z]of[[3.6,7.4,.25,0,3.7,-1.2],[.25,7.4,2.6,-1.8,3.7,0],[.25,7.4,2.6,1.8,3.7,0],[3.9,.35,2.9,0,7.5,0]])SA.add(['box',w,h,d],[x,y,LZ+z],{kin:true});
 SA.add(['box',2,5.6,1.1],[0,2.8,LZ-.1],{kin:true});
 const AIt=[['box',.75,'TOWELS'],['box',.7,'MORE\nTOWELS'],['vac'],['bucket'],['box',.7,'XMAS'],['box',.75,'TAX\nSTUFF'],['ball'],['box',.65,'?']];
 const AF=AIt.map(([k,s,lb],i)=>{let g,sh;if(k=='box'){g=G(studs(s,s*.8,s,[0xc9975a,0xb88a5c][i%2]));const l=sign(lb,s*.85,s*.45,{bg:'#c9975a',fg:'#4a2c18',border:'#c9975a',size:110});l.position.set(0,0,s/2+.02);g.add(l);sh=['box',s,s*.8,s]}
  else if(k=='vac'){g=G(at(box(.7,.7,.7,0x8e44ad,.15),0,0,0),at(cyl(.05,.05,1,0x24262e,8),0,.8,0));sh=['box',.7,.7,.7]}else if(k=='bucket'){g=G(at(cyl(.36,.3,.7,0x2f6fd0,14),0,0,0));sh=['box',.7,.7,.7]}else{g=G(at(ball(.35,0xff6fa8),0,0,0));sh=['ball',.35]}
  add(g);const x=-1.2+(i%4)*.8,y=6.75;const b=SA.add(sh,[x,y,LZ-.75+Math.floor(i/4)*.95],{dens:.4,fr:.6,re:.3,ang:.3});b.setGravityScale(0,true);return{g,b}});
 const tA0=-.2,tFall=.15;
 SA.run(L.h1.end+.5-tA0,s=>{const t=tA0+s;if(t>=tFall&&!SA.go){SA.go=1;AF.forEach((o,i)=>{o.b.setGravityScale(1,true);o.b.wakeUp();o.b.setLinvel({x:(RA()-.5)*2,y:0,z:2+RA()*2.5},true)})}});
 // ---------- physics C: the charge, the extinguisher rocket, the wall blows out
 const SC=new Sim(RAPIER,.75),RC=rng(13);
 const KP=[-4.4,0,KZ-1.4];
 const tC0=L.h3.start-.05,tGo=tC0+.42,tWall=tGo+1.05;
 for(const[w,h,d,x,y,z]of[[5,3.4,2.4,CX,1.7,KZ-5.4],[2.6,3.4,2.4,OX,1.7,KZ-5.4],[2.6,7.4,2.2,FX,3.7,KZ-5.5],[2,7.4,2.8,-8.7,3.7,KZ-1.5],[2,7.4,2.8,8.7,3.7,KZ+.5],[.6,12,14,-10,6,KZ],[.6,12,14,10,6,KZ]])SC.add(['box',w,h,d],[x,y,z],{kin:true});
 SC.add(['box',20,1,14],[0,11.5,KZ],{kin:true});
 const WB=blocks.map(b=>{const o=SC.add(['box',BW-.04,BH-.04,.8],b.p,{dens:2.5,fr:.7,re:.1,ang:.4});o.setGravityScale(0,true);o.setLinearDamping(0);return o});
 const CB=CAN.map(([x,k,c],i)=>{const g=add(k=='cyl'?G(at(cyl(.35,.35,.8,c,12),0,0,0)):G(at(box(.6,.8,.6,c,.05),0,0,0)));const b=SC.add(k=='cyl'?['cyl',.35,.8]:['box',.6,.8,.6],[x,i>3?3.85:3.85,KZ-5.6+(i%2)*.4],{dens:.3,fr:.5,re:.3});return{g,b}});
 const RUN=[[K,KP],[R1,[-6.6,0,KZ-1.5]],[R2,[6.4,0,KZ+.4]],[R3,[8.2,0,KZ-3.1]]];
 const DL=RUN.map(([c,p],i)=>{const d=SC.doll([p[0],.05,p[2]],[0,0,0]);d.forEach(b=>b.setGravityScale(0,true));return{c,d,p}});
 const rk=SC.add(['ball',.65],EXM,{kin:true});
 const path=new T.CatmullRomCurve3([[EXM[0],EXM[1],EXM[2]+.3],[-1,3.5,KZ-2],[5.5,5,KZ+1],[-6.5,4,KZ+2.5],[-2,6,KZ-3],[0,5.5,KZ-8],[1,7,KZ-40],[3,14,KZ-120]].map(p=>V(...p)),false,'catmullrom',.4);
 const rT=[0,.22,.45,.7,.95,1.08,1.7,2.6];// times of the path points after tGo
 const rU=t=>{const s=t-tGo;if(s<=0)return 0;for(let i=1;i<rT.length;i++)if(s<rT[i])return(i-1+(s-rT[i-1])/(rT[i]-rT[i-1]))/(rT.length-1);return 1};
 const rPos=t=>{if(t<tGo)return V(...EXM);return path.getPointAt(Math.min(1,path.getUtoTmapping?path.getUtoTmapping(0,0)*0+rU(t):rU(t)))};
 // use curve parameter directly (points are spaced by time, not distance)
 const rP=t=>t<tGo?V(...EXM):path.getPoint(rU(t));
 const tgt=[EXM[0]+.2,EXM[1]-.6,EXM[2]+1.2];
 SC.run(st.W?TM.dur-tC0+.2:1,s=>{const t=tC0+s;
  if(!SC.l1&&t>=tC0+.05){SC.l1=1;DL.forEach((o,i)=>{const T_=.42+i*.03;const p0=[o.p[0],2.9,o.p[2]];const v={x:(tgt[0]+(i-1.5)*.5-p0[0])/T_,y:(tgt[1]-p0[1])/T_+14*T_,z:(tgt[2]-p0[2])/T_};o.d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel(v,true);b.setAngvel({x:(RC()-.5)*4,y:(RC()-.5)*4,z:(RC()-.5)*4},true)})})}
  const q=rP(t);rk.setNextKinematicTranslation({x:q.x,y:q.y,z:q.z});
  if(!SC.l2&&t>=tWall){SC.l2=1;WB.forEach((b,i)=>{const p=b.translation(),dx=p.x-q.x,dy=p.y-q.y,r=Math.hypot(dx,dy);b.setGravityScale(1,true);b.wakeUp();const k=Math.max(0,1-r/9);b.setLinvel({x:dx*1.4*k+(RC()-.5)*2,y:4*k+RC()*2,z:-8-18*k-RC()*3},true);b.setAngvel({x:(RC()-.5)*5,y:(RC()-.5)*5,z:(RC()-.5)*5},true)});
}
  if(!SC.l3&&t>=tWall+.1){SC.l3=1;DL.forEach((o,i)=>{const c=o.d[0].translation(),lift=Math.max(0,4.6-c.y);o.d.forEach(b=>{const p=b.translation();b.setTranslation({x:p.x,y:p.y+lift,z:Math.min(p.z,KZ-4.5)},true);b.wakeUp();b.setLinvel({x:(i-1.5)*2.6+(RC()-.5),y:9+RC()*2,z:-24-RC()*4},true);b.setAngvel({x:-6+(RC()-.5)*3,y:(RC()-.5)*4,z:(RC()-.5)*4},true)})})}});
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0);c.g.scale.setScalar(1)}
  for(const x of[stamp,clip,suds,sMark,kMark,pan])x.visible=false;street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(470,Math.min(st.W-470,X)),max:900})};
 const ov=[];
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 const ids=TM.lines.map(l=>l.id);
 // ---------- worlds
 const fireK=t=>lerp(.55,1.25,cl((t-L.a2.start)/(L.e3.end-L.a2.start)));
 const pileW=t=>{pile.visible=true;pfire.visible=true;pfire.run(t,fireK(t));psmoke.visible=true;psmoke.run(t,fireK(t));pileS.visible=true;pileS.position.set(-6.4,3.2,PZ+6.5);pileS.rotation.y=.35;
  TO.place(.4,4.4,PZ-.2,.1);TO.idle(t);TO.f({mood:'flat',brow:-.6,look:[.2,-.2]})};
 const gmCook=(t,f)=>{GM.place(-1.8,0,PZ+6.6,.25);GM.idle(t);GM.f(f);pan.visible=true;panF.run(t,1.1);aim(GM.aR,.95,.35,.45);stove.visible=true;stove.position.set(-1.4,0,PZ+9.1);stove.rotation.y=.2};
 const houseOut=(t)=>{shell.visible=true;doorFrame.visible=true;lDoor.visible=true;nameS.visible=true;nameS.position.set(-11.6,3.4,FZ-3);nameS.rotation.y=-.5;facade(t);kit.visible=true};
 const facade=t=>{blocks.forEach((b,i)=>{if(t>=tC0)put(b.g,play(WB[i],t-tC0));else{b.g.visible=true;b.g.position.set(...b.p);b.g.quaternion.identity()}})};
 const kitchen=(t,o={})=>{kit.visible=true;facade(t);doorFrame.visible=true;lDoor.visible=true;st.light('in',0,KZ);st.s.fog=null;street.visible=true;
  for(const x of[bracket,extS,calS,popS])x.visible=true;
  CB.forEach(c=>{if(t>=tC0)put(c.g,play(c.b,t-tC0));else{c.g.visible=true;c.g.position.set(...(()=>{const p=c.b.rec[0];return[p[0],p[1],p[2]]})());c.g.quaternion.identity()}});
  if(t<tGo){ext.visible=true;ext.position.set(...EXM);ext.rotation.set(0,0,0)}else{const q=rP(t),q2=rP(t+.02);ext.visible=true;ext.position.copy(q);ext.lookAt(q2);ext.rotateX(PI/2);ext.rotateY(t*14)}
  const op=o.open??0;// cupboard doors
  pL.d.rotation.y=-op*1.9;pR.d.rotation.y=-op*1.9;ucL.rotation.y=-op*1.7;ucR.rotation.y=op*1.7;usL.rotation.y=-op*1.6;usR.rotation.y=op*1.6;ovD.rotation.x=op*1.45;frD.rotation.y=op*1.8;
  popS.visible=true};
 const fNew=(t)=>({open:0});
 // residents. k = how far they lean out (0 inside, 1 out)
 const resid=(t,k,f={})=>{const F=(c,i)=>c.f({mood:i%2?'smile':'flat',brow:.4,look:[0,0],...f});
  if(t<tC0){R1.place(lerp(-8.7,-7,k),0,KZ-1.5,PI/2);R1.idle(t);F(R1,0);R2.place(lerp(8.7,7,k),0,KZ+.5,-PI/2);R2.idle(t+1);F(R2,1);R3.place(FX,0,lerp(KZ-5.5,KZ-3.6,k),0);R3.idle(t+2);F(R3,2)}
  R4.place(CX-1.3,7.05,lerp(KZ-6.1,KZ-5.3,k),.2,.42);R4.idle(t);F(R4,3);R5.place(CX+1.3,7.05,lerp(KZ-6.1,KZ-5.3,k),-.2,.42);R5.idle(t+1);F(R5,4);
  R6.place(OX,lerp(.9,.55,k),lerp(KZ-5.6,KZ-3.9,k),0,.5);R6.idle(t);F(R6,5);R7.place(CX,lerp(.45,.2,k),lerp(KZ-5.4,KZ-3.4,k),0,.45);R7.idle(t);F(R7,6)};
 const dolls=t=>DL.forEach(o=>{o.c.rag(o.d.map(b=>play(b,t-tC0)));o.c.f({open:1,wide:1,brow:-1})});
 const dSink=(t,y,f,ry=0)=>{D.place(CX,y,KZ-5.3,ry);D.idle(t);D.f(f);suds.visible=true};
 const kAt=(t,f,ry=0)=>{K.place(...KP,ry);K.idle(t);K.f(f);if(t>L.h2.start+.05)kMark.visible=true};
 // the foam: blobs fired out of the nozzle along the rocket path
 const foam=add(G());const FN=140;for(let i=0;i<FN;i++){const b=ball(.4,0xffffff,{roughness:.9},8);b.castShadow=false;foam.add(b)}
 const foamRun=t=>{foam.visible=true;const R=rng(99);foam.children.forEach((b,i)=>{const tb=tGo+i*.016,R1_=R(),R2_=R(),R3_=R();if(t<tb){b.visible=false;return}const q=rP(tb),q2=rP(tb+.02),v=q.clone().sub(q2).multiplyScalar(30*.5);const a=t-tb;const y=Math.max(.3,q.y+(v.y+(R1_-.5)*6)*a-9*a*a);b.visible=true;b.position.set(q.x+(v.x+(R2_-.5)*8)*a,y,q.z+(v.z+(R3_-.5)*8)*a);b.scale.setScalar(Math.min(1,a*4)*(1+R1_)*(y<=.31?1.4:1))})};
 // foam heaps on the road after the blast
 const heaps=add(G());{const R=rng(31);for(let i=0;i<60;i++){const b=ball(.6+R()*.9,0xffffff,{roughness:.9},10);b.position.set((R()-.5)*18,.2+R()*.6,KZ-11-R()*20);b.castShadow=false;heaps.add(b)}}
 // where Kevin landed
 const land=(()=>{const r=DL[0].d[0].rec,p=r[Math.min(r.length-1,Math.round((L.e1.start-tC0)*30))];return[p[0],0,p[2]]})();
 const KE=[-1.5,0,FZ-14];
 for(const o of[...P,...C.map(c=>c.g)])st.s.add(o);
 const street=W.bigTown();st.s.add(street);
 // ---------- shots
 const shot={
 a1(t,u){closet.visible=true;mop.visible=true;lotS.visible=true;lotS.position.set(-5.6,3.4,LZ+2);lotS.rotation.y=.4;lawS.visible=true;lawS.position.set(5.8,4,LZ-3);lawS.rotation.y=-.45;lotSlab.visible=true;
  ST.place(0,0,LZ-.1,0);ST.idle(t);ST.f({mood:'flat',brow:.2,look:[0,0],wide:.2});
  AF.forEach(o=>put(o.g,play(o.b,t-tA0)));
  const hb=Math.max(beat('h1',t));D.place(2.55,0,LZ+1.6,-1.15);D.idle(t);D.f({mood:'flat',brow:.6,look:[-.4,.1]});stamp.visible=true;
  if(t<L.h1.start-.12)aim(D.aR,.2,1,.25);else aim(D.aR,-.2,lerp(.9,.25,hb),1);
  if(t>=L.h1.start)sMark.visible=true;
  WT.forEach((c,i)=>{c.place([-4.5,4.8,-3.4,6][i],0,LZ+[6,5,8,7.5][i],[.5,-.5,.3,-.4][i]);c.idle(t+i);c.f({mood:'smile',brow:.5,look:[0,.1],open:beat('h1',t)*.7});if(t>L.h1.start-.05)armsUp(c,Math.max(beat('h1',t),.35))});
  const z0=lerp(15,11.8,ss(t/3.5));st.look([1.6,5.3,LZ+z0],[.6,4.4,LZ],42,0,.05*beat('h1',t),t);
  ov.push(()=>{lab('BIGSTEVE42',[0,7.6,LZ],44,'#ffd92e');lab('(WENT IN FOR A TOWEL. FORGOT.)',[0,6.85,LZ],32,'#ffffff');
   if(t>2.1)big('FORGOT WHY = LIVES THERE','#e8281c',back((t-2.1)/.14),1250,-.08,92);if(t>=L.h1.start)big('LIVES HERE NOW','#e8281c',back((t-L.h1.start)/.1),640,.1,120)})},
 h1(t,u){shot.a1(t,u)},
 a2(t,u){pileW(t);gmCook(t,{mood:'smile',brow:.6,look:[.3,0]});K.place(3.3,0,PZ+8.6,-1.1);K.idle(t);K.f({open:m('a2',t),mood:'flat',brow:-.2,look:[-.3,0]});K.talk(t,m('a2',t)*.3);
  st.look([lerp(2.2,1.4,u/1.5),6.4,PZ+23-u],[.7,5.4,PZ+4],46,0,0,t);ov.push(()=>{lab('GRANDMA (COOKING)',[-1.8,7.4,PZ+6.6],36,'#ff9ad5');lab('TOILET (PACKED)',[.4,12,PZ],30,'#cdb8ff')})},
 a3(t,u){pileW(t);gmCook(t,{open:m('a3',t),mood:'smile',brow:.8,look:[.1,0]});GM.talk(t,m('a3',t)*.2);aim(GM.aR,1,.55,.35);
  st.look([-2.8,5.8,PZ+15.6-u*.4],[-1.2,5.0,PZ+6.6],40,0,0,t);if(t>word('a3',1))ov.push(()=>big('FLAMBÉ','#ff9d1f',back((t-word('a3',1))/.14),1260,-.1,130))},
 a4(t,u){pileW(t);gmCook(t,{mood:'smile',brow:.6,look:[.5,0]});K.place(2.6,0,PZ+10.5,-.4);K.idle(t);K.f({open:m('a4',t),mood:'grit',brow:-1,wide:.8,look:[0,0]});K.talk(t,m('a4',t)*.5);aim(K.aL,-.4,.2,-1);
  const p=t>word('a4',4)-.05?back((t-word('a4',4)+.05)/.12):0;st.look([2.2+1.6,5.4,PZ+10.5+lerp(8.5,6.6,p)],[2.4,4.6,PZ+10.5],40,0,.04*p,t);if(p>0)ov.push(()=>big('HIS HOUSE','#ff5a4d',p,1180))},
 b1(t,u){pileW(t);gmCook(t,{mood:'smile',brow:.5,look:[0,0]});const z=lerp(PZ+12,KZ-11,ss(cl(u/2.25)));K.place(-1.5,0,z,0);K.run(t,2.6,1,0);K.f({open:m('b1',t),mood:'grit',brow:-.9,wide:.5,look:[0,0]});
  houseOut(t);st.look([-.6,5.4,z+9.5],[-1.4,4.2,z-4],44,0,.02,t);ov.push(()=>{lab("LINDA'S (HAS AN EXTINGUISHER)",[0,17.5,KZ],34,'#ff9ad5')})},
 b2(t,u){pileW(t);houseOut(t);const s=cl(u/.5);K.place(lerp(-1,-2.2,ss(s)),0,lerp(FZ-7,FZ-4.4,ss(s)),lerp(0,2.4,ss(s)));if(s<1)K.run(t,2.6,1-s,0);else K.idle(t);
  K.f({mood:'flat',brow:-.4,look:[-.5,0]});K.head.rotation.y=-.55*ss(s);if(t>word('b2',4)){K.f({mood:'smile',brow:.8,wide:.5,look:[-.5,0]})}
  LI.place(-6.25,0,FZ-1.4,PI*.72);LI.idle(t);LI.f({open:m('b2',t),mood:'smile',brow:.8,look:[.4,0]});LI.talk(t,m('b2',t)*.4);if(t<word('b2',1))aim(LI.aR,.5,1,.3);
  st.look([2.6,5.3,FZ-14.5],[-4.4,4.4,FZ-2.6],40,0,0,t);ov.push(()=>{lab('LINDA (KNOWS EVERYTHING)',[-6.25,7.4,FZ-1.4],34,'#ff8f7a')})},
 b3(t,u){if(t<L.b3.end-.05){pileW(t);houseOut(t);const s=cl((t-L.b3.start)/(L.b3.end-L.b3.start));K.place(lerp(-2.2,-5.8,ss(s)),0,lerp(FZ-4.4,FZ-.6,ss(s)),lerp(2.4,2.8,s));K.run(t,1.8,.3,0);K.f({open:m('b3',t),mood:'smile',brow:.9,wide:.3,look:[-.3,0]});K.talk(t,m('b3',t)*.5);K.head.rotation.y=-.3;
   LI.place(-6.25-2.1*ss(s),0,FZ-1.4,PI*.72);LI.idle(t);LI.f({mood:'smile',brow:.5,look:[.4,0]});
   st.look([2.6,5.3,FZ-14.5],[-4.6,4.4,FZ-2.4],40,0,0,t)}
  else{kitchen(t);resid(t,0);dSink(t,-4,{});const s=cl((t-L.b3.end+.05)/.55);K.place(lerp(-6.25,KP[0],ss(s)),0,lerp(FZ+.2,KP[2],ss(s)),0);if(s<1)K.run(t,1.6,.6*(1-s),0);else K.idle(t);
   K.f(s<1?{mood:'smile',brow:.8,look:[0,0]}:{mood:'flat',brow:.2,wide:.4,look:[.3,.2],open:0});if(s>=1)K.head.rotation.y=.2*sin((t-L.b3.end)*5);
   st.look([KP[0]+.6,5.2,KP[2]+9.5],[KP[0]+.4,4.3,KP[2]-2],40,0,0,t);ov.push(()=>{lab('THE EXTINGUISHER (RIGHT THERE)',[EXM[0],EXM[1]+4.6,EXM[2]],32,'#ff5a4d')})}},
 c1(t,u){kitchen(t);resid(t,0);dSink(t,-4,{});kAt(t,{open:m('c1',t),mood:'flat',brow:.4,wide:.5,look:[0,0]});K.talk(t,m('c1',t)*.2);aim(K.aR,.4,.9,.6);
  st.look([KP[0]+.6,5.2,KP[2]+9.5-u*.6],[KP[0]+.4,4.4,KP[2]-2],40,0,0,t);ov.push(()=>lab('BEHIND YOU',[EXM[0],EXM[1]+4.6,EXM[2]],40,'#ff5a4d'))},
 c2(t,u){kitchen(t);resid(t,0);const y=lerp(-4,0,back(cl(u/.28)));dSink(t,y,{open:m('c2',t),mood:'flat',brow:.6,look:[-.3,0]},-.35);D.talk(t,m('c2',t)*.15);
  kAt(t,{mood:'flat',brow:-.5,wide:1,look:[.6,0]},.35);st.look([3.4,5.6,KZ+7],[.3,4.6,KZ-3.6],42,0,.03*(1-cl(u/.3)),t);ov.push(()=>lab('DUCK (WAS IN THE SINK)',[CX,7.1,KZ-5.3],32,'#ffe14d'))},
 c3(t,u){kitchen(t);resid(t,0);dSink(t,0,{mood:'flat',brow:.6,look:[-.4,0]},-.35);kAt(t,{open:m('c3',t),mood:'grit',brow:-.6,wide:.5,look:[.2,0]},.3);K.talk(t,m('c3',t)*.4);aim(K.aR,.6,.6,.7);
  st.look([KP[0]-1.4,5.2,KP[2]+8.6],[KP[0]+.6,4.4,KP[2]-1.5],40,0,0,t);if(t>word('c3',3))ov.push(()=>big('F...','#ffd92e',back((t-word('c3',3))/.14),1180))},
 c4(t,u){kitchen(t);resid(t,0);dSink(t,0,{open:m('c4',t),mood:'flat',brow:.4,look:[-.3,0]},-.35);D.talk(t,m('c4',t)*.15);clip.visible=true;
  kAt(t,{mood:'flat',brow:.4,wide:.3,look:[.5,0]},.35);st.look([CX+1.4,5.6,KZ+2.4],[CX-.4,4.6,KZ-5.3],40,0,0,t);
  const w=[1,3,5].map(i=>word('c4',i)),lb=['FORK?','FRIDGE?','FISH?'];ov.push(()=>{w.forEach((x,i)=>{if(t>x-.05)st.text(lb[i],430+i*120,90,'#ffe14d',{k:back((t-x+.05)/.12),rot:-.1+i*.08,x:780})})})},
 c5(t,u){kitchen(t);resid(t,0);dSink(t,0,{mood:'flat',brow:.6,look:[-.4,0]},-.35);kAt(t,{open:m('c5',t),mood:'flat',brow:.6,wide:.2,look:[0,0]},0);
  const p=back(cl((t-L.c5.start)/.14));st.look([KP[0]+.3,5.1,KP[2]+lerp(9,6.4,p)],[KP[0]+.3,4.5,KP[2]],40,0,.03*p,t)},
 c6(t,u){kitchen(t);resid(t,0);dSink(t,0,{open:m('c6',t),mood:'flat',brow:.7,look:[-.4,0]},-.35);D.talk(t,m('c6',t)*.15);stamp.visible=true;aim(D.aR,.3,1,.3);
  kAt(t,{mood:'flat',brow:-.3,wide:.4,look:[.6,0]},.35);st.look([2.6,5.6,KZ+6.2],[1.4,4.7,KZ-4.2],40,0,0,t);
  if(t>word('c6',5)-.05)ov.push(()=>big('A MOOD','#ffe14d',back((t-word('c6',5)+.05)/.14),1260))},
 h2(t,u){kitchen(t);resid(t,0);const b=beat('h2',t);D.place(KP[0]+2.4,0,KP[2]-1.2,-1);D.idle(t);D.f({mood:'flat',brow:.6,look:[-.5,0]});stamp.visible=true;aim(D.aR,-.3,lerp(.9,.3,b),1);
  kAt(t,{blink:b>.3?1:0,mood:'flat',brow:-.4,wide:.6},.3);K.body.rotation.x=-.12*b;st.look([KP[0]+.4,5.3,KP[2]+8.6],[KP[0]+.9,4.6,KP[2]-1],40,0,.05*b,t);
  ov.push(()=>big('LIVES HERE NOW','#e8281c',back((t-L.h2.start)/.1),1080,.1,120))},
 d1(t,u){const bo=t>word('d1',1)-.05?back(cl((t-word('d1',1)+.05)/.18)):0;kitchen(t,{open:bo});resid(t,ss(bo)*.6,{mood:'flat',brow:.2,look:[0,0]});dSink(t,0,{mood:'flat',brow:.5,look:[-.4,0]},-.2);clip.visible=true;
  kAt(t,{open:m('d1',t),mood:'grit',brow:-.8,wide:.5,look:[0,0]},0);K.talk(t,m('d1',t)*.4);armsUp(K,.5);
  const s=ss(cl((t-word('d1',1))/1.2));st.look([lerp(KP[0]+.4,1.5,s),lerp(5.3,6.2,s),lerp(KP[2]+9,KZ+15,s)],[lerp(KP[0]+.4,1.2,s),lerp(4.6,5.2,s),KZ-3.5],lerp(40,58,s),0,.06*(1-cl((t-word('d1',1))/.5))*(bo>0?1:0),t);
  if(bo>0)ov.push(()=>{const T_=[['HERE SINCE 2019',[-7.2,7.7,KZ-1.5]],['BORN IN HERE',[7.1,7.7,KZ+.5]],['CAME FOR: ???',[FX,8,KZ-3.6]],['MARRIED IN HERE',[CX-1.3,10.1,KZ-5.3]],['ON A DIET',[CX+1.3,9.4,KZ-5.3]]];T_.forEach(([s,p],i)=>{if(t>word('d1',1)+.15+i*.12)lab(s,p,30,i%2?'#ffffff':'#ffd92e')})})},
 d2(t,u){kitchen(t,{open:1});resid(t,.6+.4*ss(cl(u/.6)),{mood:'flat',brow:.2,look:[0,.1]});dSink(t,0,{open:m('d2',t),mood:'flat',brow:.5,look:[.2,-.3]},-.1);D.talk(t,m('d2',t)*.1);clip.visible=true;aim(D.aL,.3,.3,1);
  kAt(t,{mood:'flat',brow:.2,wide:.4,look:[.5,0]},.2);
  const w=[0,2,4,6].map(i=>word('d2',i)),who=[R1,R3,R2],WP=[[-7,6.7,KZ-1.5],[FX,6.9,KZ-3.6],[7,6.7,KZ+.5]];let k=0;for(let i=0;i<3;i++)if(t>w[i])k=i;
  const cams=[[[-2.6,6,KZ+6.5],[-7,4.6,KZ-1.5]],[[3.2,6,KZ+1.5],[FX,4.8,KZ-3.6]],[[3.4,6,KZ+8],[7,4.6,KZ+.5]],[[1.5,6.2,KZ+15],[1.2,5.2,KZ-3.5]]];const ci=t>w[3]?3:k;st.look(cams[ci][0],cams[ci][1],ci==3?58:42,0,0,t);
  ov.push(()=>{for(let i=0;i<3;i++)if(t>w[i]&&(ci==3||i==ci))lab('CAME FOR: FIRE EXTINGUISHER',WP[i],32,'#ff5a4d');if(t>w[3])big('ALL OF THEM','#ffd92e',back((t-w[3])/.14),1180)})},
 d3(t,u){kitchen(t,{open:1});resid(t,1,{mood:'grit',brow:-.4,wide:.4,look:[0,0]});dSink(t,0,{mood:'flat',brow:.5,look:[-.4,0]},-.2);
  kAt(t,{open:m('d3',t),mood:'smile',brow:.9,wide:.6,look:[0,0]},0);K.talk(t,m('d3',t)*.4);armsUp(K,.9);
  st.look([KP[0]+.3,5.3,KP[2]+8.4],[KP[0]+.5,4.6,KP[2]-1],40,0,.03,t);if(t>word('d3',2))ov.push(()=>big('I REMEMBER!','#7ef0b0',back((t-word('d3',2))/.14),1180))},
 d4(t,u){kitchen(t,{open:1});resid(t,1,{mood:'grit',brow:-1,wide:.8,look:[-.5,0]});dSink(t,0,{open:m('d4',t),mood:'flat',brow:.6,look:[0,0]},0);D.talk(t,m('d4',t)*.1);
  kAt(t,{mood:'grit',brow:-1,wide:.8,look:[.5,0]},-.3);for(const c of[R1,R2,R3])c.g.rotation.y+=0;R1.g.rotation.y=PI*.7;R2.g.rotation.y=-PI*.75;R3.g.rotation.y=PI*.9;
  st.look([1.5,6.4,KZ+15],[0,5,KZ-3.5],58,0,0,t);ov.push(()=>{lab('THE EXTINGUISHER',[EXM[0],EXM[1]+3,EXM[2]],40,'#ff5a4d');lab('EVERYBODY',[0,9.6,KZ-1],44,'#ffd92e')})},
 h3(t,u){kitchen(t,{open:1});resid(t,1,{mood:'grit',brow:-1,wide:1,look:[0,0]});const sk=cl((t-tGo)/.3);dSink(t,lerp(0,-4,ss(sk)),{mood:'flat',brow:.6,wide:.6,look:[0,.2]},0);
  if(t>=tC0)dolls(t);else kAt(t,{mood:'grit',brow:-1},0);if(t>=tGo)foamRun(t);
  [R4,R5,R6,R7].forEach((c,i)=>{armsUp(c,beat('h3',t)*.8);c.f({open:1,wide:1,brow:.8,mood:'smile'})});
  if(t<tWall+.55){const sh=t>tGo?.06:.03*beat('h3',t);st.look([1.5,6.4,KZ+16],[0,5,KZ-3.5],60,0,sh,t)}
  else{st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330);houseOut(t);pileW(t);gmCook(t,{mood:'smile',brow:.6,look:[0,0]});const s=cl((t-tWall-.55)/1.2);st.look([5-1*s,9,FZ-31+2*s],[-1,4,FZ-8-4*s],52,0,.06*(1-s),t)}
  ov.push(()=>{if(t>tGo&&t<tWall+.55){const q=rP(t);lab('FIRE EXTINGUISHER (REMEMBERED)',[q.x,q.y+1.6,q.z],32,'#ff5a4d')}})},
 e1(t,u){exterior(t);K.place(KE[0],0,KE[2],0);K.idle(t);K.f({open:m('e1',t),mood:'smile',brow:.9,wide:.4,look:[0,0]});K.talk(t,m('e1',t)*.5);armsUp(K,.85);kMark.visible=true;
  st.look([KE[0]+1,7.2,KE[2]+9.5],[KE[0],4,KE[2]-3],44,0,0,t);ov.push(()=>{lab('THE PILE (STILL ON FIRE)',[0,13,PZ],36,'#ff5a4d')})},
 e2(t,u){exterior(t);K.place(KE[0],0,KE[2],0);K.idle(t);K.f({open:m('e2',t),mood:'flat',brow:.3,wide:.3,look:[.3,.2]});K.talk(t,m('e2',t)*.2);kMark.visible=true;aim(K.aR,.4,.9,.6);
  const p=ss(cl(u/1.1));st.look([KE[0]+.3,lerp(9.2,9.6,p),KE[2]+lerp(9,8.2,p)],[KE[0],3.4,KE[2]-5],46,0,0,t);
  ov.push(()=>{lab('THE REASON (BEHIND YOU)',[0,11,PZ+4],40,'#ff5a4d')})},
 e3(t,u){exterior(t);K.place(KE[0],0,KE[2],0);K.idle(t);K.f({mood:'flat',brow:-.5,wide:.9,look:[.5,0]});kMark.visible=true;
  D.place(KE[0]+2.2,0,KE[2]-2.4,-.7);D.idle(t);D.f({open:m('e3',t),mood:'smile',brow:.5,look:[-.4,0]});D.talk(t,m('e3',t)*.1);stamp.visible=true;const r=cl((t-L.e3.end+.25)/.25);aim(D.aR,lerp(.2,-.3,r),lerp(1,.4,r),lerp(.3,1,r));
  st.look([KE[0]+2.4,5.8,KE[2]+12],[KE[0]+1.3,4.6,KE[2]-1],42,0,0,t);if(t>word('e3',1))ov.push(()=>big('WELCOME HOME','#ffd92e',back((t-word('e3',1))/.14),1180))}};
 function exterior(t){houseOut(t);pileW(t);gmCook(t,{mood:'smile',brow:.6,look:[0,0]});heaps.visible=true;
  DL.slice(1).forEach(o=>{o.c.rag(o.d.map(b=>play(b,t-tC0)));o.c.f({mood:'flat',brow:.2,wide:.3,look:[0,.2]})});
  CB.forEach(c=>put(c.g,play(c.b,t-tC0)));
  LI.place(KE[0]-3.6,0,KE[2]-3,.4);LI.idle(t);LI.f({mood:'flat',brow:.2,wide:.3,look:[.3,.2]})}
 // ---------- the board
 const pct=t=>t>=L.e3.start?100:Math.round(lerp(12,99,cl((t-L.a4.start)/(L.e2.end-L.a4.start))));
 const right=t=>{const G_='#7ef0b0',Y='#ffd92e',Rr='#ff5a4d';
  if(t<word('b2',5))return['KEVIN CAME FOR','EXTINGUISHER',Y];if(t<L.b3.start)return['KEVIN CAME FOR','EXTINGUI...',Y];if(t<word('b3',3))return['KEVIN CAME FOR','EXTIN...',Y];if(t<L.b3.end+.4)return['KEVIN CAME FOR','F...',Rr];
  if(t<word('c3',3))return['KEVIN CAME FOR','???',Rr];if(t<L.c5.start)return['KEVIN CAME FOR','F???',Rr];if(t<L.h2.start)return['KEVIN CAME FOR','FUCK?',Rr];
  if(t<L.d3.start)return['KEVIN LIVES IN','THE KITCHEN',Rr];if(t<L.e1.start)return['KEVIN CAME FOR','EXTINGUISHER!',G_];if(t<L.e2.start)return['KEVIN IS','FREE!',G_];
  if(t<word('e3',1))return['KEVIN CAME FOR','???',Rr];return['KEVIN LIVES IN','THE STREET',Rr]};
 const chg=[word('b2',5),L.b3.start,word('b3',3),L.b3.end+.4,word('c3',3),L.c5.start,L.h2.start,L.d3.start,L.e1.start,L.e2.start,word('e3',1)];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  if(t>=L.a4.start-.04){const[lb,b,cb]=right(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz));st.board(pct(t)+'%',b,t,pu,{la:'PILE ON FIRE',lb,ca:'#ff5a4d',cb,pa:0})}
  TM.capY={a1:1560,h1:1560}[id]||1420;st.captions(TM,t)}}
