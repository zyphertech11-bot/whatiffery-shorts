import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim,put,studs}=W;
// town13: In this town, if you don't answer a text in three seconds, your phone explodes.
// Kevin (homeless since town12) has his first job interview, with the Fridge: "No phones." Grandma keeps texting, Kevin "love you, bye"s the boss,
// then ends the chat with a thumbs up. Grandma asks the family chat (the whole town) what the thumb means. Every reply is a new text, phones pop all over town.
// The Fridge saves everyone: "Phones in the fridge, no signal in here!" Baby Fridge finds the wifi. Boom. "We'll text you." Buzz: "quick question". Loop.
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[Math.min(i,L[id].words.length-1)][1],m=(id,t)=>mouth(TM,id,t);
 const P=[];const add=o=>{P.push(o);return o};const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const LZ=40,PZ=-42,FZ=-2.4,KC=[0,0,2.7],KS=[3.05,0,2.3];
 // ---------- cast
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),D=new W.Duck(),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6);
 K.face.children.filter(c=>c.isMesh).forEach(b=>b.visible=false);// no eyebrows since town06
 const mk=(i)=>{const[name,hair,top,pants,skin,hairC]=W.TOWNIES[i];return new W.Blocky({name,hair,top,pants,skin,hairC})};
 const GR=mk(8);// Greg2, frame 1
 const TWI=[0,1,3,4,5,6,7,10,11,12,13,2];const TW=TWI.map(mk);// pavement townies, Linda last
 const TWP=[[-9.2,13],[9.2,11],[-9.2,7],[9.2,5],[-9.2,-1],[9.2,-3],[-9.2,-8],[9.2,-10],[-9.2,-15],[9.2,-17],[-9.2,19],[9.2,18]];
 const POP=[0,1,2,3,10,11];// these six get launched in h2
 const BG=[mk(9),mk(4),mk(10)].map((c,i)=>c);// frame-1 onlookers (BigSteve42 in a towel is not here; these are different)
 const C=[K,GM,D,F,BF,GR,...TW,...BG];
 // ---------- fridge door (hinged on his right), dark inside, soot for later
 F.body.children.forEach(c=>{if(c.position.z>.85&&c.position.y<4.1)c.visible=false});
 const inside=at(box(2.45,2.75,.06,0x26324a,.02,{emissive:0x6f9fd0,emissiveIntensity:.35}),0,2.72,.82);inside.receiveShadow=false;F.body.add(inside);
 const door=G(at(box(2.74,3.02,.16,0xf4f6fb,.1),-1.37,0,0),at(box(.12,1,.16,0xaab2c0,.04),-2.45,.4,.12));door.position.set(1.37,2.72,.86);F.body.add(door);
 const note=sign('EMPLOYEE\nOF THE MONTH:\nME',1.1,.95,{bg:'#fff8c4',fg:'#15151c',border:'#f2b92c',size:80});note.position.set(-1.2,-.35,.09);door.add(note);
 const soot=G();{const R=rng(9);for(let i=0;i<9;i++){const b=ball(.22+R()*.2,0x1a1a20,{roughness:1},10);b.scale.z=.25;b.position.set((R()-.5)*2.3,1.4+R()*2.6,.9);soot.add(b)}}F.body.add(soot);
 // ---------- props
 const phoneM=(s=1)=>{const g=G(at(box(.62*s,1.05*s,.12*s,0x15151c,.05),0,0,0));const sc=at(box(.52*s,.92*s,.02,0x8fd0ff,.01,{emissive:0x8fd0ff,emissiveIntensity:.9}),0,0,.07*s);g.add(sc);g.sc=sc;return g};
 const hold=(c,s=1)=>{const p=phoneM(s);p.position.set(0,-1.95,.25);p.rotation.set(-1.2,0,0);c.aR.add(p);return p};
 const kPh=hold(K),gPh=hold(GM),grPh=hold(GR),twPh=TW.map(c=>hold(c));
 const watch=G(at(cyl(.38,.38,.14,0xe8e8ee,18),0,0,0,PI/2,0,0),at(cyl(.3,.3,.02,0xffffff,18),0,0,.08,PI/2,0,0),at(box(.04,.26,.02,0xd11f33,0),0,.08,.1));watch.position.set(0,-1.95,.3);D.aR.add(watch);
 // the desk, chair, nameplate, signs
 const desk=add(G(at(box(5,.25,2.2,0x9a6a3c,.05),0,2.5,0),at(box(.25,2.4,2,0x7a4a2c,.04),-2.35,1.2,0),at(box(.25,2.4,2,0x7a4a2c,.04),2.35,1.2,0),at(box(4.5,1.6,.15,0x7a4a2c,.03),0,1.6,-1)));
 const plate=sign('MR. FRIDGE\nHEAD OF JOBS',1.9,.6,{bg:'#f2d48a',fg:'#4a2c18',border:'#4a2c18',size:90});plate.position.set(-1.2,2.95,.7);plate.rotation.y=PI;
 
 const papers=at(box(1.2,.06,.9,0xffffff,.01),1.1,2.66,0,0,.3,0);desk.add(papers);
 const chair=add(G(at(box(1.8,.3,1.8,0x2f6fd0,.08),0,1.25,0),at(box(1.8,2,.3,0x2f6fd0,.08),0,2.3,.85),...[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]].map(([x,z])=>at(box(.18,1.1,.18,0x24262e,.02),x,.55,z))));
 const jobS=add(sign('JOB INTERVIEWS\n(ONE JOB.\nTHIS ONE.)',3.4,2.2,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 const noS=add(sign('NO PHONES\n(I MEAN IT)',3,1.6,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:90,post:true}));
 const lawS=add(sign('LEFT ON READ\n= HUSS!\n(3 SECONDS)',4.2,2.8,{bg:'#ffd92e',fg:'#15151c',border:'#15151c',size:80,post:true}));
 const cntS=add(sign('PHONES EXPLODED\nTODAY: 311',4,1.8,{bg:'#ffffff',fg:'#d11f33',border:'#1c2440',size:80,post:true}));
 const wifiS=add(sign('FREE WIFI\n(EVERYWHERE)\n(FOREVER)',3.2,2,{bg:'#2f6fd0',fg:'#ffffff',border:'#ffffff',size:80,post:true}));
 const car1=add(W.car(0x27b3c4));car1.position.set(3.6,0,LZ-8);
 // fire + smoke + the burning pile (since town12) + Grandma's stove and flaming pan
 const FM=[0xff3b1f,0xff7a1a,0xffc21a].map(c=>W.mat(c,{emissive:c,emissiveIntensity:1.1,roughness:1}));
 const fire=(pts,sz=1)=>{const g=G();g.f=pts.map(([x,y,z],i)=>{const c=new T.Mesh(new T.ConeGeometry(.55*sz,1.6*sz,7),FM[i%3]);c.position.set(x,y,z);c.castShadow=false;g.add(c);return{c,x,y,z,ph:i*1.7,fr:7+i%5}});
  g.run=(t,k=1)=>{for(const o of g.f){const h=k*(.75+.35*sin(t*o.fr+o.ph)+.15*sin(t*23+o.ph*3));o.c.scale.set(k*(.9+.2*sin(t*9+o.ph)),Math.max(.05,h),k*(.9+.2*sin(t*9+o.ph)));o.c.position.y=o.y+.8*sz*h;o.c.rotation.z=.15*sin(t*6+o.ph)}};return add(g)};
 const smoke=(x,z,y0,n=22)=>{const g=G();for(let i=0;i<n;i++){const b=ball(1,i%2?0x55555c:0x6a6a72,{roughness:1},10);b.castShadow=false;g.add(b)}g.run=(t,k=1)=>g.children.forEach((b,i)=>{const u=((t*.22+i/n)%1+1)%1;b.position.set(x+3*sin(i*2.1+t*.4)*u+4*u,y0+u*34,z-2*u);b.scale.setScalar(k*(1.2+u*4.5))});return add(g)};
 const shade=(c,k=.85)=>new T.Color(c).multiplyScalar(k).getHex();
 const pile=add(G());{const R=rng(41),PC=[0xd8352a,0x8e44ad,0x27b3c4,0xf2b92c,0x1fb36b,0x3a7bd5,0xff6fa8,0xe0602a];let n=0;
  for(const[r,y,c]of[[4.4,.8,10],[3.3,2.1,8],[2.1,3.3,6],[1.0,4.2,3]])for(let i=0;i<c;i++){const a=i/c*2*PI+R(),col=PC[n%8],k=n%4;n++;const g=k==0?G(at(box(4,.9,1.8,col,.2),0,0,0),at(box(4,1.3,.5,col,.2),0,.6,-.65)):k==1?G(studs(1.5,1.3,1.5,0xc9975a)):k==2?G(at(box(2.2,4,1.2,0x9a6a3c,.08),0,0,0)):G(at(box(3,.3,2,col,.06),0,.5,0));g.position.set(cos(a)*r,y,PZ+sin(a)*r*.8);g.rotation.set((R()-.5)*.5,R()*6,(R()-.5)*.5);pile.add(g)}}
 const pfire=fire((()=>{const R=rng(3),o=[];for(let i=0;i<30;i++){const a=R()*2*PI,r=R()*4.6;o.push([cos(a)*r,Math.max(.4,5.6*(1-r/5.2))+R()*.6,PZ+sin(a)*r*.8])}return o})(),1.4);
 const psmoke=smoke(0,PZ,7);
 const pileS=add(sign("KEVIN'S PILE\n(STILL ON FIRE)",4.2,2,{bg:'#ffffff',fg:'#1c2440',border:'#1c2440',size:80,post:true}));
 const stove=add(G(at(box(2.6,2.6,2,0xf4f6fb,.12),0,1.3,0),at(box(2.6,.12,2,0x24262e,.02),0,2.66,0),at(cyl(.45,.45,.06,0x111118,16),-.6,2.73,0),at(cyl(.45,.45,.06,0x111118,16),.6,2.73,0),at(box(1.9,1.2,.08,0x24262e,.05),0,1.2,1.02)));
 const pan=G(at(cyl(.75,.65,.3,0x2a2d36,20),0,0,0),at(box(.25,.12,1.6,0x2a2d36,.04),0,0,-1.1),at(cyl(.62,.62,.06,0xa8642c,16),0,.16,0));pan.position.set(0,-2.0,.9);pan.rotation.x=-PI/2;GM.aL.add(pan);
 const panF=fire([[0,.2,0],[.35,.2,.2],[-.35,.2,-.15],[.15,.2,-.35],[-.2,.2,.35]],.9);panF.removeFromParent();P.pop();pan.add(panF);panF.rotation.x=PI/2;
 // the LIVES HERE stamp on Kevin's hoodie (since town12)
 const kMark=sign('LIVES HERE',1.6,.55,{bg:'#ffffff',fg:'#d11f33',border:'#d11f33',size:110});kMark.position.set(0,.3,.54);K.tor.add(kMark);
 // explosions: an orange ball that swells and fades + grey puffs
 const BM=[new T.MeshBasicMaterial({color:0xffb21a,transparent:true}),new T.MeshBasicMaterial({color:0xfff2a0,transparent:true})];
 const blast=()=>{const g=G(new T.Mesh(new T.SphereGeometry(1,20,14),BM[0].clone()),new T.Mesh(new T.SphereGeometry(.6,16,12),BM[1].clone()));for(let i=0;i<8;i++){const b=ball(.6,0x5a5a62,{roughness:1,transparent:true,opacity:.85},10);b.castShadow=false;g.add(b)}
  g.run=(p,t0,t,s=1)=>{const a=t-t0;if(a<0||a>1.6){g.visible=false;return}g.visible=true;g.position.set(...p);const k=s*(.25+1.6*(1-(1-cl(a/.22))**3));g.children[0].scale.setScalar(k);g.children[1].scale.setScalar(k);const o=1-cl((a-.12)/.3);g.children[0].material.opacity=o;g.children[1].material.opacity=o;g.children[0].visible=g.children[1].visible=o>0;
   for(let i=2;i<g.children.length;i++){const b=g.children[i],an=i*.8;b.position.set(cos(an)*s*(.4+a*1.2),s*(.2+a*1.8)+sin(i)*.3,sin(an)*s*(.4+a*1.2));b.scale.setScalar(s*(.4+a*.9)*(a<.08?a/.08:1));b.material.opacity=.85*(1-cl((a-.6)/1))}};return add(g)};
 const BX=Array.from({length:8},blast);
 // ---------- physics A (frame 1): Greg2's phone goes off, he lands on a car
 const SA=new Sim(RAPIER,.7),RA=rng(5);const G0=[-1.2,0,LZ];
 SA.add(['box',2.3,1.8,4.6],[3.6,.9,LZ-8],{kin:true});
 const tBoom=word('a1',14)+.05;
 const gD=SA.doll([G0[0],.05,G0[2]],[0,0,0]);gD.forEach(b=>b.setGravityScale(0,true));
 const deb=Array.from({length:8},(_,i)=>{const g=add(G(at(box(.3,.4,.08,i%2?0x15151c:0x8fd0ff,.02),0,0,0)));const b=SA.add(['box',.3,.4,.08],[i*3,-100,LZ+30],{dens:.3,re:.3});b.setGravityScale(0,true);return{g,b}});
 const tA0=0;
 SA.run(L.a2.start+.2,s=>{const t=tA0+s;if(!SA.go&&t>=tBoom){SA.go=1;gD.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:3.4,y:14.5,z:-7.6},true);b.setAngvel({x:-5,y:2,z:-3},true)});
  deb.forEach((o,i)=>{o.b.setTranslation({x:G0[0]+.8,y:3.5,z:G0[2]+.6},true);o.b.setGravityScale(1,true);o.b.wakeUp();o.b.setLinvel({x:(RA()-.5)*14,y:6+RA()*8,z:(RA()-.2)*10},true);o.b.setAngvel({x:RA()*20,y:RA()*20,z:RA()*20},true)})}});
 // ---------- physics B (h2): six townies' phones go off on the pavements
 const SB=new Sim(RAPIER,.7),RB=rng(21);
 const tP=POP.map((j,i)=>L.h2.start+.02+i*.13);
 const PD=POP.map((j,i)=>{const[x,z]=TWP[j];const d=SB.doll([x,.05,z],[0,0,0]);d.forEach(b=>b.setGravityScale(0,true));return{j,d,x,z}});
 const tB0=L.h2.start-.1;
 SB.run(st.W?TM.dur-tB0+.2:1,s=>{const t=tB0+s;PD.forEach((o,i)=>{if(!o.go&&t>=tP[i]){o.go=1;const sx=-Math.sign(o.x);o.d.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:sx*(3+RB()*3),y:12+RB()*4,z:(RB()-.5)*7},true);b.setAngvel({x:(RB()-.5)*8,y:(RB()-.5)*6,z:(RB()-.5)*8},true)})}})});
 // ---------- physics C (h3): the fridge full of phones goes off
 const SC=new Sim(RAPIER,.75),RC=rng(13);const tB=L.h3.start;
 const fPath=t=>{const u=cl((t-tB)/1.35);if(t<tB)return{p:[0,0,FZ],r:0};const y=Math.max(0,18.9*(u*1.35)-14*(u*1.35)**2);return{p:[2*u,y,FZ-4.5*u],r:-2*PI*ss(u)}};
 const fk=SC.add(['box',2.7,5.8,1.7],[0,2.9,FZ],{kin:true});
 const dk=SC.add(['box',5,2.6,2.2],[0,1.3,0],{dens:.6,fr:.7,re:.1});
 const ch=SC.add(['box',1.8,1.4,1.8],[0,.7,KC[2]],{dens:.4,fr:.7,re:.15});
 const kD=SC.doll([KS[0],.05,KS[2]],[0,0,0]);kD.forEach(b=>b.setGravityScale(0,true));
 const dr=SC.add(['box',2.74,3.02,.16],[60,-100,0],{dens:.5,fr:.6,re:.2});dr.setGravityScale(0,true);
 const NPH=70;const PH=Array.from({length:NPH},(_,i)=>{const g=add(phoneM(1.25));const b=SC.add(['box',.78,1.3,.15],[-60+i*1.8,-100,20],{dens:.4,fr:.6,re:.3,ang:.3});b.setGravityScale(0,true);return{g,b}});
 const tC0=tB-.2;
 SC.run(st.W?TM.dur-tC0+.2:1,s=>{const t=tC0+s;const f=fPath(t);const q=new T.Quaternion().setFromAxisAngle(V(1,0,0),f.r),c=V(0,2.9,0).applyQuaternion(q);fk.setNextKinematicTranslation({x:f.p[0]+c.x,y:f.p[1]+c.y,z:f.p[2]+c.z});fk.setNextKinematicRotation({x:q.x,y:q.y,z:q.z,w:q.w});
  if(!SC.l1&&t>=tB){SC.l1=1;dr.setTranslation({x:0,y:4.6,z:FZ+1.1},true);dr.setGravityScale(1,true);dr.wakeUp();dr.setLinvel({x:-3,y:14,z:17},true);dr.setAngvel({x:9,y:3,z:2},true);
   dk.wakeUp();dk.setLinvel({x:(RC()-.5)*3,y:9,z:11},true);dk.setAngvel({x:5,y:1,z:.5},true);ch.wakeUp();ch.setLinvel({x:2,y:8,z:13},true);ch.setAngvel({x:4,y:3,z:2},true);
   kD.forEach(b=>{b.setGravityScale(1,true);b.wakeUp();b.setLinvel({x:1.6,y:13,z:13},true);b.setAngvel({x:6,y:2,z:-3},true)})}
  if(!SC.l2&&t>=tB+.04){SC.l2=1;PH.forEach((o,i)=>{o.b.setTranslation({x:(RC()-.5)*2.2,y:2.9+RC()*1.3+(i%3)*.05,z:FZ+1.05+(i%2)*.06},true);o.b.setGravityScale(1,true);o.b.wakeUp();o.b.setLinvel({x:(RC()-.5)*16,y:6+RC()*11,z:6+RC()*15},true);o.b.setAngvel({x:(RC()-.5)*20,y:(RC()-.5)*20,z:(RC()-.5)*20},true)})}});
 // where Kevin landed
 const kLand=(()=>{const r=kD[0].rec,p=r[r.length-1];return[cl(p[0],-4,4),0,p[2]]})();
 // the heap he sits in at the end
 const heap=add(G());{const R=rng(77);for(let i=0;i<26;i++){const p=phoneM(1.25);const a=R()*2*PI,r=.6+R()*2.2;p.position.set(cos(a)*r,.1+R()*.4,sin(a)*r);p.rotation.set(-PI/2+(R()-.5)*1.2,R()*6,(R()-.5)*1.2);heap.add(p)}}
 // ---------- helpers
 const clear=()=>{for(const o of P)o.visible=false;for(const c of C){c.reset();c.g.visible=false;c.f({});c.head?.rotation.set(0,0,0);c.g.scale.setScalar(1)}
  for(const x of[kPh,gPh,grPh,...twPh,watch,pan,soot,kMark])x.visible=false;door.rotation.y=0;door.visible=true;inside.visible=true;F.body.position.set(0,0,0);street.visible=true;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,170,330)};
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const scr=p=>{const v=V(...p).project(st.cam);return[(v.x+1)/2*st.W,(1-v.y)/2*st.H,v.z]};
 const big=(s,col,k,y=1060,rot=-.12,size=150)=>st.text(s,y,size,col,{k,rot});
 const lab=(s,p,size=40,col='#ffd92e')=>{const[X,Y_,z]=scr(p);if(z<1&&X>-200&&X<st.W+200)st.text(s,Y_,size,col,{x:Math.max(470,Math.min(st.W-470,X)),max:900})};
 const ov=[];
 const phoneUI=(X,Y,k,head,msg,sub,col='#2f6fd0')=>{const c=st.x;c.save();c.translate(X,Y);c.scale(k,k);c.rotate(.05);c.fillStyle='#0b0b12';c.beginPath();c.roundRect(-210,-300,420,600,56);c.fill();c.fillStyle='#eef3fb';c.beginPath();c.roundRect(-188,-262,376,524,36);c.fill();
  c.fillStyle='#15151c';c.font='900 34px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText(head,0,-215);c.fillStyle='#cfd6e6';c.fillRect(-170,-188,340,4);
  c.font='900 46px Inter, Noto Color Emoji';const L_=msg.split('\n'),w=Math.max(...L_.map(l=>c.measureText(l).width))+56,h=L_.length*56+34;c.fillStyle=col;c.beginPath();c.roundRect(-w/2,-100,w,h,30);c.fill();c.fillStyle='#ffffff';L_.forEach((l,i)=>c.fillText(l,0,-100+45+i*56));
  c.fillStyle='#7a8296';c.font='700 30px Inter';c.fillText(sub,0,-100+h+40);c.restore()};
 const pop=(t,t0,d=.16)=>lerp(.55,.8,back((t-t0)/d));
 const armsUp=(c,u)=>{aim(c.aL,lerp(.25,-.22,u),lerp(-1,1,u),.1);aim(c.aR,lerp(-.25,.22,u),lerp(-1,1,u),.1)};
 const sit=c=>{c.lL.rotation.x=c.lR.rotation.x=-PI/2;return c};
 const look=c=>{c.head.rotation.x=.38;aim(c.aR,.05,-.35,1);aim(c.aL,.25,-.6,.6)};
 const buzz=(c,t,k=1)=>{c.body.position.x=.06*k*sin(t*90);c.body.rotation.z=.02*k*sin(t*77)};
 const ids=TM.lines.map(l=>l.id);
 // ---------- the world
 const pileW=t=>{pile.visible=true;pfire.visible=true;pfire.run(t,1.1);psmoke.visible=true;psmoke.run(t,1.1);pileS.visible=true;pileS.position.set(-6.6,3.2,PZ+6.5);pileS.rotation.y=.35};
 const gmAt=(t,f)=>{GM.place(-1.8,0,PZ+7.2,.15);GM.idle(t);GM.f(f);pan.visible=true;panF.run(t,1.1);aim(GM.aL,-.95,.3,.45);gPh.visible=true;GM.head.rotation.x=.25;aim(GM.aR,.15,-.2,1);stove.visible=true;stove.position.set(-1.6,0,PZ+9.8);stove.rotation.y=.2};
 const popped=(t,j)=>{const i=POP.indexOf(j);return i>=0&&t>=tP[i]};
 const town=(t,o={})=>{TW.forEach((c,j)=>{const[x,z]=TWP[j];if(popped(t,j)){const d=PD[POP.indexOf(j)].d;c.rag(d.map(b=>play(b,t-tB0)));c.f({open:.6,wide:1,brow:-1});return}
   c.place(x,0,z,Math.sign(x)*-.35);c.idle(t+j);twPh[j].visible=true;
   if(o.throw&&t>o.throw[0]+j*.03){const u=cl((t-o.throw[0]-j*.03)/.25);aim(c.aR,-Math.sign(x)*.4,lerp(-.3,1,u),lerp(1,.2,u));twPh[j].visible=u<.9;c.f({mood:'grit',brow:-.4,wide:.4});c.head.rotation.x=0}
   else if(o.up){armsUp(c,o.up);c.f({mood:'smile',brow:.6,open:o.up*.6})}
   else{look(c);const tp=o.type?1:0;c.aR.rotation.x+=tp*.12*sin(t*40+j);c.aL.rotation.x+=tp*.12*sin(t*37+j*2);c.f({mood:o.panic?'grit':'flat',brow:o.panic?-.8:.2,wide:o.panic?.6:0,look:[0,-.7]});if(o.buzz)buzz(c,t,o.buzz)}})};
 const set=(t,o={})=>{desk.visible=true;desk.position.set(0,0,0);desk.rotation.set(0,0,0);chair.visible=true;chair.position.set(...KC);chair.rotation.set(0,PI,0);
  jobS.visible=true;jobS.position.set(-5.6,3.4,-.5);jobS.rotation.y=.35;noS.visible=true;noS.position.set(5.2,3.4,-1.6);noS.rotation.y=-.35;wifiS.visible=true;wifiS.position.set(6.8,3.6,14);wifiS.rotation.y=-.5;
  pileW(t);town(t,o.town||{})};
 const fAt=(t,f,o={})=>{F.place(0,0,FZ,0);F.idle(t);F.f(f);door.rotation.y=o.open??0;if(o.buzz)buzz(F,t,o.buzz)};
 const kSit=(t,f,o={})=>{K.place(KC[0],-.55,KC[2]-.4,PI);sit(K);K.idle(t);K.f(f);kMark.visible=true;if(o.ph){kPh.visible=true;look(K);K.head.rotation.x=o.hx??.38}if(o.buzz)buzz(K,t,o.buzz)};
 const kStand=(t,f)=>{K.place(...KS,PI-.5);K.idle(t);K.f(f);kMark.visible=true};
 const FC=(dx,dy,dz,fov=40,sh=0,t=0)=>st.look([dx,dy,FZ+dz],[0,5.0,FZ],fov,0,sh,t);// on the fridge's face
 const KCam=(fov=40,sh=0,t=0,ty=4.2,d=1)=>st.look([-4.6*d,5.5,KC[2]-.4-7.4*d],[0,ty,KC[2]-.4],fov,0,sh,t);// on Kevin, past the fridge
 for(const o of[...P,...C.map(c=>c.g)])st.s.add(o);
 const street=W.bigTown();st.s.add(street);
 // ---------- shots
 const tK1=L.a4.end+.02,tK2=L.b3.start-.08;// buzzes for Kevin
 const shot={
 a1(t,u){lawS.visible=true;lawS.position.set(-5.4,3.6,LZ-2.5);lawS.rotation.y=.4;cntS.visible=true;cntS.position.set(6.2,3.8,LZ-5);cntS.rotation.y=-.45;car1.visible=true;
  if(t<tBoom){GR.place(...G0,.2);GR.idle(t);look(GR);grPh.visible=true;GR.f({mood:'flat',brow:.3,wide:.2+.5*cl((t-1.5)/1.2),look:[0,-.7]});if(t>tBoom-.7)buzz(GR,t,1)}
  else{GR.rag(gD.map(b=>play(b,t-tA0)));GR.f({open:1,wide:1,brow:-1})}
  deb.forEach(o=>{if(t>=tBoom)put(o.g,play(o.b,t-tA0))});BX[0].run([G0[0]+.9,3.4,G0[2]+.6],tBoom,t,1.6);
  D.place(2.5,0,LZ+1.6,-1.1);D.idle(t);D.f({mood:'flat',brow:.6,look:[-.5,-.2]});watch.visible=true;aim(D.aR,-.6,.35,.7);
  BG.forEach((c,i)=>{c.place([-4.4,4.6,-2.6][i],0,LZ+[-6,-5,-9][i],[.3,-.4,.1][i]);c.idle(t+i);const hb=beat('h1',t);if(t>tBoom+.1)armsUp(c,Math.max(hb,.45));c.f({mood:'smile',brow:.5,open:hb*.7})});
  const sh=t>tBoom?.12*(1-cl((t-tBoom)/.5)):0,up=ss(cl((t-tBoom)/.9));st.look([lerp(.7,1.8,up),lerp(5.4,7.4,up),LZ+lerp(16,14,ss(t/2.8))+up*3],[lerp(.6,2.6,up),lerp(4.2,5.2,up),lerp(LZ,LZ-5,up)],lerp(44,56,up),0,sh,t);
  ov.push(()=>{if(t<tBoom){lab('GREG2',[G0[0],7.4,G0[2]],44,'#ffd92e');phoneUI(780,780,.62,'FROM: BOSS','quick question',t<.6?'just now':'Read '+(t-.6).toFixed(1)+'s ago','#2f6fd0')}
   if(t>word('a1',14)-.03)big('EXPLODES','#ff5a1f',back((t-word('a1',14)+.03)/.12),1110,-.1,150)})},
 h1(t,u){shot.a1(t,u)},
 a2(t,u){set(t);fAt(t,{mood:'flat',brow:.4,look:[0,-.2]});const s=cl(u/1.3);if(s<1){const a=ss(cl(s/.8)),b=ss(cl((s-.8)/.2));K.place(lerp(3.6,lerp(3.6,KC[0],b),1),0,lerp(-10,4.2,a)-1.9*b,lerp(0,PI,b));K.run(t,2.6,1-b,0);K.f({open:m('a2',t),mood:'smile',brow:.6});kMark.visible=true}else{kSit(t,{open:m('a2',t),mood:'smile',brow:.6})}K.talk(t,m('a2',t)*.3);
  st.look([5.2,6.6,15.5-u*.6],[1.2,4.2,-3],46,0,0,t);ov.push(()=>{lab('MR. FRIDGE (HATES PHONES)',[0,7.4,FZ],32,'#7fd3ff');lab("KEVIN'S PILE (STILL ON FIRE)",[0,13,PZ],30,'#ff5a4d')})},
 a3(t,u){set(t);fAt(t,{open:m('a3',t),mood:'flat',brow:-.4,look:[0,-.2]});F.talk(t,m('a3',t)*.3);aim(F.aR,-.2,.3,1);kSit(t,{mood:'smile',brow:.6});
  FC(1.9,5.8,9.6-u*.4,40,0,t);ov.push(()=>lab('NO PHONES',[0,8.4,FZ],46,'#ff5a4d'))},
 a4(t,u){set(t);fAt(t,{mood:'flat',brow:-.3});const bz=t>tK1?1:0;kSit(t,{open:m('a4',t),mood:bz?'grit':'smile',brow:bz?-.8:.7,wide:bz},{buzz:bz});K.talk(t,m('a4',t)*.4);if(!bz)aim(K.aR,.6,.2,.6);
  K.tor.children.forEach(()=>0);KCam(38,bz*.03,t);if(bz)ov.push(()=>{lab('BZZZT',[KC[0]+.6,3.2,KC[2]-.4],60,'#ffd92e');phoneUI(820,800,pop(t,tK1),'FROM: GRANDMA','hi','REPLY IN 3 SEC','#d65fb8')})},
 b1(t,u){set(t);fAt(t,{open:m('b1',t),mood:'flat',brow:-.6,look:[0,-.9]});F.talk(t,m('b1',t)*.2);aim(F.aR,-.35,-.3,1);kSit(t,{mood:'grit',brow:-.8,wide:.5,look:[0,.3]},{buzz:1});
  FC(1.9,5.8,9.2,40,0,t);ov.push(()=>{lab('BZZZT',[KC[0],3.6,KC[2]-.4],50,'#ffd92e');lab('(HOODIE)',[KC[0],2.8,KC[2]-.4],34,'#ffffff')})},
 b2(t,u){set(t);fAt(t,{mood:'flat',brow:-.6,look:[0,-.6]});kSit(t,{open:m('b2',t),mood:'smile',brow:.8,wide:.3,look:[.8,0]},{ph:1,hx:.15});K.talk(t,m('b2',t)*.15);K.aR.rotation.x+=.1*sin(t*40);
  st.look([7.4,4.6,-1.8],[0,3.6,KC[2]-.4],46,0,0,t);const sent=t>word('b2',2);ov.push(()=>{phoneUI(290,600,.55,'TO: GRANDMA',sent?'hi':'h',sent?'SENT. 0.1 SEC LEFT':'typing under the desk...','#2f6fd0');lab('(TYPING UNDER THE DESK)',[0,1.5,KC[2]],32,'#ffd92e')})},
 b3(t,u){set(t);fAt(t,{open:m('b3',t),mood:'smile',brow:.3,look:[0,-.2]});F.talk(t,m('b3',t)*.3);kSit(t,{mood:'grit',brow:-.7,wide:.6,look:[0,-.8]},{ph:1,buzz:t<tK2+.5?1:0});
  FC(1.9,5.8,9.2-u*.3,40,0,t);ov.push(()=>phoneUI(860,1000,pop(t,tK2)*.85,'FROM: GRANDMA','love you\nsweetie xx','REPLY IN 3 SEC','#d65fb8'))},
 b4(t,u){set(t);fAt(t,{mood:'smile',brow:.3});kSit(t,{open:m('b4',t),mood:'smile',brow:.6,look:[0,-.5]},{ph:1,hx:.08});K.talk(t,m('b4',t)*.3);K.aR.rotation.x+=.1*sin(t*40);
  const p=t>word('b4',2)-.05?back((t-word('b4',2)+.05)/.12):0;KCam(38,.03*p,t,4.3,lerp(1,.84,p));if(t>word('b4',0)-.03)ov.push(()=>{big('LOVE YOU, BYE','#ff9ad5',back((t-word('b4',0)+.03)/.14),560,-.1,130);phoneUI(880,980,.45,'TO: GRANDMA','love you bye','SENT','#2f6fd0')})},
 b5(t,u){set(t);fAt(t,{open:m('b5',t),mood:'flat',brow:-.9,wide:.6,look:[0,-.3]});F.talk(t,m('b5',t)*.1);kSit(t,{mood:'grit',brow:.6,wide:.8,look:[0,.6]});K.head.rotation.x=-.1;
  FC(2.4,6.0,lerp(11.5,10,ss(u/1.8)),42,0,t);ov.push(()=>{if(t>L.b5.end-.5)lab('(HIS FUTURE BOSS. MAYBE.)',[0,8.2,FZ],32,'#ffffff')})},
 c1(t,u){set(t);fAt(t,{mood:'flat',brow:-.8,look:[0,-.6]});kSit(t,{open:m('c1',t),mood:'smile',brow:.9,wide:.2,look:[0,0]},{ph:1,hx:.05});K.talk(t,m('c1',t)*.3);const tu=word('c1',1);if(t>tu&&t<word('c1',3)){aim(K.aL,.3,.9,.6)}
  KCam(38,0,t,4.3);ov.push(()=>{if(t>tu)phoneUI(830,700,pop(t,tu),'TO: GRANDMA','👍',t>word('c1',2)+.2?'SENT. CHAT OVER.':'sending...','#2f6fd0')})},
 c2(t,u){pileW(t);gmAt(t,{open:m('c2',t),mood:'smile',brow:.7,look:[0,-.5]});GM.talk(t,m('c2',t)*.1);GM.aR.rotation.x+=.18*Math.max(0,sin(t*6));
  st.look([1.6,5.6,PZ+16-u*.5],[-1.6,4.6,PZ+7.2],40,0,0,t);const fc=word('c2',7)-.05;
  ov.push(()=>{phoneUI(800,700,t>fc?pop(t,fc):.6,t>fc?'TO: FAMILY 2 (REAL)':'FROM: KEVIN',t>fc?'what does\nthe thumb\nmean??':'👍',t>fc?'2,417 members':'',t>fc?'#d65fb8':'#2f6fd0');lab('GRANDMA (ONE FINGER)',[-1.8,8.2,PZ+7.2],34,'#ff9ad5')})},
 c3(t,u){set(t,{town:{buzz:1,panic:1}});fAt(t,{mood:'flat',brow:-.6,wide:.3,look:[0,-.6]});const s=cl(u/.3);K.place(KC[0],lerp(0,0,s),KC[2]-.4,PI);if(s<1)sit(K);K.idle(t);K.f({open:m('c3',t),mood:'grit',brow:-1,wide:1});K.talk(t,m('c3',t)*.6);armsUp(K,.6*s);kMark.visible=true;
  const p=t>word('c3',5)-.05?back((t-word('c3',5)+.05)/.12):0;st.look([-4.8*lerp(1,.75,p),5.8,KC[2]-.4-7.6*lerp(1,.75,p)],[0,4.6,KC[2]-.4],lerp(44,40,p),0,.04*p,t);
  ov.push(()=>{if(p>0)big('THE WHOLE TOWN','#ff5a4d',p,1150,-.1,120);lab('2,417 PHONES',[0,8.5,14],40,'#ffd92e')})},
 c4(t,u){set(t,{town:{buzz:1,panic:1,type:1}});const o=back(cl(u/.3));fAt(t,{mood:'flat',brow:-.8,wide:.8,look:[0,-.9]},{open:o*1.9,buzz:1});
  BF.place(0,1.22,FZ+.72,0,.42);BF.idle(t);BF.f({open:m('c4',t),mood:'smile',brow:.6,wide:.5});aim(BF.aR,.2,1,.3);BF.aR.rotation.z+=.3*sin(t*14);
  st.look([1.4,4.6,FZ+9.5],[0,3.8,FZ],40,0,0,t);ov.push(()=>{lab('BABY FRIDGE',[0,4.3,FZ+.5],34,'#7ef0b0');if(t>word('c4',1))phoneUI(860,1000,pop(t,word('c4',1))*.8,'FAMILY 2 (REAL)','Grandma added\nMR. FRIDGE','2,418 members','#d65fb8')})},
 h2(t,u){set(t,{town:{type:1,panic:1}});fAt(t,{mood:'grit',brow:-1,wide:.8},{open:1.9,buzz:1});BF.place(0,1.22,FZ+.72,0,.42);BF.f({mood:'smile',brow:.5});kStand(t,{mood:'grit',brow:-1,wide:1});armsUp(K,.4);
  POP.forEach((j,i)=>{const[x,z]=TWP[j];BX[1+i%6].run([x+(x<0?.6:-.6),3.6,z+.3],tP[i],t,1.3)});
  st.look([0,15,30],[0,2,2],56,0,.06*Math.max(beat('h2',t),0),t);ov.push(()=>{lab('EVERY REPLY = A NEW TEXT',[0,9,-6],40,'#ffd92e')})},
 d1(t,u){const t0=L.d1.end+.05;set(t,{town:{throw:[t0-.1],panic:1}});const sl=L.d1.end+.75,o=t<sl?1.9:lerp(1.9,0,cl((t-sl)/.0001));fAt(t,{open:m('d1',t),mood:'grit',brow:-.6,wide:.3},{open:t<sl-.12?1.9:lerp(0,1.9,cl((sl-t)/.12))});F.talk(t,m('d1',t)*.4);armsUp(F,.8);
  if(t<sl-.12){BF.place(0,1.22,FZ+.72,0,.42);BF.f({mood:'smile',brow:.5})}
  kStand(t,{mood:'flat',brow:.2,wide:.6,look:[-.4,0]});
  // phones flying in from the street
  const fl=t>t0;fly.forEach((p,i)=>{const a=t-t0-i*.012;if(!fl||a<0||a>.42){p.visible=false;return}const[x,z]=TWP[i%TWP.length],u2=a/.42;p.visible=true;p.position.set(lerp(x*.92,(i%5-2)*.25,u2),lerp(3.8,3,u2)+5*sin(PI*u2),lerp(z,FZ+.7,u2));p.rotation.set(a*20,a*14,0)});
  if(t<t0)st.look([1.2,5.8,FZ+11],[0,4.8,FZ],40,0,0,t);else st.look([4.5,8.5,FZ+19],[0,3.6,FZ+3],50,0,t>sl&&t<sl+.2?.08:0,t);
  ov.push(()=>{if(t>word('d1',4)-.05)big('NO SIGNAL','#7fd3ff',back((t-word('d1',4)+.05)/.14),1180,-.1,130);if(t>sl)lab('SLAM',[0,8,FZ],70,'#ffffff')})},
 d2(t,u){set(t,{town:{up:.4}});fAt(t,{mood:'smile',brow:.2,look:[.4,0]});soot.visible=false;kStand(t,{open:m('d2',t),mood:'smile',brow:.9,wide:.3,look:[-.4,0]});K.talk(t,m('d2',t)*.5);armsUp(K,.9);
  st.look([8.6,5.9,-5.2],[2.2,4.5,1.2],46,0,0,t);ov.push(()=>lab('PHONES IN THE FRIDGE: 2,417',[0,7.6,FZ],34,'#7fd3ff'))},
 d3(t,u){set(t,{town:{}});const k=cl(u/.9);fAt(t,{mood:'grit',brow:-1,wide:1,look:[0,-.6]},{buzz:.6+2*k});inside.material.emissiveIntensity=.35;kStand(t,{mood:'flat',brow:.3,wide:.8,look:[-.6,0]});
  glow.visible=true;glow.position.set(0,2.72,FZ+.95);glow.scale.set(1,1,1);glow.material.opacity=.3+.5*k*(.6+.4*sin(t*40));
  st.look([1.6,5.4,FZ+10-k*1.5],[0,4.2,FZ],40,0,.02+.04*k,t);ov.push(()=>{lab('BABY FRIDGE (INSIDE)',[0,1.2,FZ+1],32,'#7ef0b0');if(t>word('d3',4)-.05){big('WIFI','#7ef0b0',back((t-word('d3',4)+.05)/.12),1160,-.1,170)}})},
 h3(t,u){set(t,{town:{up:t>tB+.2?Math.max(beat('h3',t),.5):0}});
  if(t<tB)fAt(t,{mood:'grit',brow:-1,wide:1},{buzz:3});else{const f=fPath(t);F.place(f.p[0],f.p[1],f.p[2],0);F.g.rotation.x=f.r;F.f({open:1,wide:1,brow:-1});door.visible=false;soot.visible=true;armsUp(F,1);
   BF.place(0,1.22,.72,0,.42);F.g.add(BF.g);BF.g.position.set(0,1.22,.72);BF.g.rotation.set(0,0,0);BF.f({open:1,mood:'smile',brow:.6,wide:.8});armsUp(BF,1)}
  if(t>=tC0){desk.visible=true;put(desk,play(dk,t-tC0));desk.translateY(-1.3);chair.visible=true;put(chair,play(ch,t-tC0));chair.translateY(-.7);chair.rotateY(PI)}
  if(t>=tB){K.rag(kD.map(b=>play(b,t-tC0)));K.f({open:1,wide:1,brow:-1});kMark.visible=true;doorFly(t);PH.forEach(o=>put(o.g,play(o.b,t-tC0)))}else kStand(t,{mood:'grit',brow:-1,wide:1});
  BX[7].run([0,3.4,FZ+1],tB,t,3.2);
  const s=cl((t-tB)/2.2);st.look([lerp(7,9,s),lerp(8,11,s),lerp(18,26,s)],[lerp(0,2,s),lerp(4,6,s),lerp(0,2,s)],54,0,.14*(1-cl((t-tB)/.8))*(t>tB?1:0),t);
  ov.push(()=>{if(t>tB+.2&&t<tB+1.4){const f=fPath(t);lab('MR. FRIDGE (FULL OF PHONES)',[f.p[0],f.p[1]+8,f.p[2]],34,'#7fd3ff')}})},
 e1(t,u){set(t,{town:{}});endScene(t);const f=fPath(t);F.place(f.p[0],0,f.p[2],0);F.f({open:m('e1',t),mood:'flat',brow:-.4,look:[0,0]});F.talk(t,m('e1',t)*.1);door.visible=false;soot.visible=true;
  F.g.add(BF.g);BF.g.position.set(0,1.22,.72);BF.g.rotation.set(0,0,0);BF.g.scale.setScalar(.42);BF.g.visible=true;BF.f({mood:'smile',brow:.6});aim(BF.aR,.3,1,.3);BF.aR.rotation.z+=.4*sin(t*14);
  st.look([f.p[0]+1.4,5.8,f.p[2]+10],[f.p[0],4.6,f.p[2]],40,0,0,t);ov.push(()=>{if(t>word('e1',1)-.05)big("WE'LL TEXT YOU",'#7fd3ff',back((t-word('e1',1)+.05)/.14),1180,-.1,120)})},
 e2(t,u){set(t,{town:{}});endScene(t);const f=fPath(t);F.place(f.p[0],0,f.p[2],0);F.f({mood:'flat',brow:-.4});door.visible=false;soot.visible=true;
  heap.visible=true;heap.position.set(...kLand);K.reset();K.place(kLand[0],-.9,kLand[2],-.25);sit(K);K.idle(t);K.f({open:m('e2',t),mood:'grit',brow:-.9,wide:1,look:[0,-.6]});kMark.visible=true;kPh.visible=true;look(K);K.head.rotation.x=.3;buzz(K,t,1);
  st.look([kLand[0]-2.2,4.4,kLand[2]+7.6],[kLand[0]-.3,3.1,kLand[2]],42,0,.02,t);ov.push(()=>{phoneUI(780,640,pop(t,L.e2.start-.5),'FROM: BOSS (MR. FRIDGE)','quick question','REPLY IN 3 SEC','#2f6fd0')})}};
 // after the blast: everything where it landed
 function endScene(t){desk.visible=true;put(desk,play(dk,t-tC0));desk.translateY(-1.3);chair.visible=true;put(chair,play(ch,t-tC0));chair.translateY(-.7);chair.rotateY(PI);PH.forEach(o=>put(o.g,play(o.b,t-tC0)));doorFly(t);
  K.rag(kD.map(b=>play(b,t-tC0)));K.f({mood:'flat',brow:-.4,wide:.4,look:[0,.3]});kMark.visible=true}
 const doorG=add(G(at(box(2.74,3.02,.16,0xf4f6fb,.1),0,0,0),at(box(.12,1,.16,0xaab2c0,.04),-1.08,.4,.12)));const n2=note.clone();n2.position.set(.17,-.35,.09);doorG.add(n2);
 function doorFly(t){put(doorG,play(dr,t-tC0))}
 const fly=Array.from({length:40},()=>add(phoneM(1.2)));
 const glow=add(new T.Mesh(new T.PlaneGeometry(2.8,3.1),new T.MeshBasicMaterial({color:0x9fe0ff,transparent:true,opacity:.5})));
 for(const o of[doorG,...fly,glow])st.s.add(o);
 // ---------- the board
 const cd=(t,t0,t1)=>{const r=Math.max(0,3-(t-t0));return t>=t1?null:r.toFixed(1)};
 const fmt=n=>n<10000?Math.round(n).toLocaleString('en-US'):n<1e6?Math.round(n/1000)+'K':(n/1e6).toFixed(1)+'M';
 const left=t=>{const R='#ff5a4d',Y='#ffd92e',G_='#7ef0b0',Gr='#cfd6e6';
  if(t<tBoom)return['REPLY IN',(3-t*3/tBoom).toFixed(1),Y];if(t<L.a2.start)return['REPLY IN','BOOM',R];
  if(t<tK1)return['REPLY IN','-',Gr];if(t<word('b2',2))return['REPLY IN',Math.max(0,3-(t-tK1)).toFixed(1),R];if(t<tK2)return['REPLY IN','SENT',G_];
  if(t<word('b4',2))return['REPLY IN',Math.max(0,3-(t-tK2)).toFixed(1),R];if(t<word('c1',2))return['REPLY IN','SENT',G_];if(t<word('c2',7))return['GRANDMA CHAT','OVER',G_];
  const ex=(a,b,u)=>fmt(a*Math.pow(b/a,cl(u)));
  if(t<L.c4.start)return['UNREAD',ex(2417,48000,(t-word('c2',7))/1.6),R];if(t<L.h2.start)return['UNREAD',ex(48000,610000,(t-L.c4.start)/1.3),R];
  if(t<L.d1.end+.75)return['UNREAD',t<L.d1.start?ex(610000,5843889,(t-L.h2.start)/.9):'9.9M+',R];if(t<word('d3',4))return['UNREAD (NO SIGNAL)','0',G_];if(t<tB)return['UNREAD (WIFI)','9.9M+',R];
  if(t<L.e2.start-.5)return['PHONES LEFT','0',G_];return['REPLY IN',Math.max(0,3-(t-L.e2.start+.5)).toFixed(1),R]};
 const right=t=>{const R='#ff5a4d',Y='#ffd92e',G_='#7ef0b0',I="KEVIN'S INTERVIEW";
  if(t<L.a2.start)return['GREG2 IS',t<tBoom?'READING':'AIRBORNE',t<tBoom?Y:R];if(t<tK1)return[I,'GREAT',G_];if(t<word('b2',2))return[I,'HE LIED',R];
  if(t<word('b4',0))return[I,'"HEART"',Y];if(t<word('c1',1))return[I,'AWKWARD',R];if(t<word('c2',7))return[I,'FIXED',G_];
  if(t<word('c4',1))return[I,'OH NO',R];if(t<L.d1.end+.75)return[I,'FAMILY?!',R];if(t<L.d2.start)return[I,'SAVED!',G_];
  if(t<word('d3',4))return[I,'HIRED??',Y];if(t<tB)return[I,'OH NO',R];if(t<L.e1.start)return[I,'BLEW UP',R];return[I,'"TEXT YOU"',Y]};
 const chg=[tBoom,L.a2.start,tK1,word('b2',2),tK2,word('b4',0),word('b4',2),word('c1',1),word('c1',2),word('c2',7),word('c4',1),L.d1.end+.75,L.d2.start,word('d3',4),tB,L.e1.start,L.e2.start-.5];
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;BF.g.parent!==st.s&&st.s.add(BF.g);BF.g.scale.setScalar(1);glow.visible=false;
  const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  const[la,a,ca]=left(t),[lb,b,cb]=right(t),pz=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,pu=Math.max(...chg.map(pz));st.board(a,b,t,pu,{la,lb,ca,cb,pa:pu*.5});
  TM.capY={a1:1560,h1:1560,e1:1640}[id]||1420;st.captions(TM,t)}}
