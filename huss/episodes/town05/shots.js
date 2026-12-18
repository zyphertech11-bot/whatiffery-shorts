import * as W from 'world';import RAPIER from 'rapier';
const {T,G,at,box,ball,cyl,sign,canvasTex,sin,cos,PI,cl,lerp,ss,back,mouth,rng,Sim,play,aim}=W;
export async function build(st,TM){await RAPIER.init();
 const L=Object.fromEntries(TM.lines.map(l=>[l.id,l])),word=(id,i)=>L[id].words[i][1],m=(id,t)=>mouth(TM,id,t);
 const K=new W.Blocky({kind:'kevin',skin:0xf2bd8c,top:0xe8281c,pants:0x1c2440}),GM=new W.Blocky({kind:'grandma',skin:0xf2bd8c,top:0xd65fb8,pants:0x6a4a86}),F=new W.Fridge(),BF=new W.Fridge(0xd8f6e6),TO=new W.Toaster(),WA=new W.Washer(),PH=new W.Phone(),HO=new W.House();
 const LV=new W.Blocky({top:0x4a5a6a,pants:0x2a2a33,skin:0xe9b48a,hair:'flat',hairC:0x9a9a9a});LV.head.add(at(box(1.1,2.6,.5,0xf2f2f2,.2),0,-.9,.55));// the guy who has been leaving since Tuesday: long beard
 const N=16,TW=W.townies(N),C=[K,GM,F,BF,TO,WA,PH,HO,LV,...TW];const street=W.bigTown();
 // ---------- party props
 const P=[];const add=(...o)=>{P.push(...o);return o[0]};
 const fl=[0xff4d6d,0xffd92e,0x37c4ff,0x7ef07a,0xc77dff];
 const bunt=(z,y=7.2)=>{const g=G(at(cyl(.15,.18,y+.4,0xffffff,8),-7.2,(y+.4)/2,z),at(cyl(.15,.18,y+.4,0xffffff,8),7.2,(y+.4)/2,z),at(cyl(.04,.04,14.4,0x333333,6),0,y,z,0,0,PI/2));for(let i=0;i<12;i++){const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,-1);s.closePath();const f=new T.Mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({color:fl[i%5],side:2}));f.position.set(-6.6+i*1.2,y-.1-.35*sin(PI*(i+.5)/12),z);g.add(f)}return g};
 const buntings=add(G(bunt(-2),bunt(-9),bunt(-16)));
 const balloon=(x,y,z,c)=>G(at(ball(.7,c,{roughness:.25}),x,y,z),at(cyl(.02,.02,y,0xffffff,4),x,y/2,z));
 const balloons=add(G(...[[-5.6,7.5,4],[-6.2,6.6,3.2],[5.8,7.2,4.4],[6.4,6.3,3.6],[-5.9,8,-18],[5.9,7.8,-18.5]].map(([x,y,z],i)=>balloon(x,y,z,fl[i%5]))));
 const arch=add(G(at(box(1,8,1,0xff4d6d,.1),-4.4,4,-21),at(box(1,8,1,0xff4d6d,.1),4.4,4,-21),at(box(10,1.2,1.2,0xffd92e,.1),0,8.4,-21)));{const s=sign('EXIT (EVENTUALLY)',8.6,1.3,{bg:'#ffd92e',fg:'#d11f33',size:70,border:'#d11f33'});s.position.set(0,8.4,-20.35);arch.add(s)}
 const gift=add(G(box(2.2,1.7,2,0x37c4ff,.08),at(box(.4,1.74,2.04,0xffd92e,.02),0,0,0),at(box(2.24,1.74,.4,0xffd92e,.02),0,0,0)));
 const sTue=add(sign('PARTY STARTED:\nTUESDAY',4.2,2.4,{bg:'#fff6d8',fg:'#d11f33',size:78,post:true}));
 const sNo=add(sign('NO SNEAKING\nOUT. EVER.',3.8,2.2,{bg:'#1c2a55',fg:'#ffffff',border:'#ffffff',size:78,post:true}));
 const cake=add(G(at(box(4,.25,2.4,0xffffff,.05),0,2.4,0),at(box(.3,2.4,.3,0x8a5a32,.05),-1.6,1.2,-.9),at(box(.3,2.4,.3,0x8a5a32,.05),1.6,1.2,-.9),at(box(.3,2.4,.3,0x8a5a32,.05),-1.6,1.2,.9),at(box(.3,2.4,.3,0x8a5a32,.05),1.6,1.2,.9),at(cyl(.9,.9,.9,0xff9ad5,24),0,3,0),at(cyl(.6,.6,.6,0xffffff,24),0,3.7,0)));
 // ---------- the burning house and the empty lot
 const fire=(n,seed,wx=8,wz=5,sz=1)=>{const g=G(),r=rng(seed);for(let i=0;i<n;i++){const c=[0xff3b1f,0xff8a1f,0xffd92e][i%3];const f=new T.Mesh(new T.ConeGeometry((.5+.6*r())*sz,(1.8+2.4*r())*sz,6),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.95}));f.userData={x:(r()-.5)*wx,z:(r()-.5)*wz,y:r()*1.2*sz,p:r()*6};g.add(f)}g.tick=t=>g.children.forEach(f=>{const u=f.userData;f.position.set(u.x,u.y+.35*sin(t*9+u.p),u.z);f.scale.set(1,1+.4*sin(t*13+u.p),1)});return g};
 const smoke=(n,seed,h=16,s0=1.4)=>{const g=G(),r=rng(seed);for(let i=0;i<n;i++){const b=ball(1,i%2?0x55555f:0x6c6c76,{roughness:1,transparent:true,opacity:.85},10);b.castShadow=false;b.userData={x:(r()-.5)*3,p:i/n,s:s0*(.7+.6*r())};g.add(b)}g.tick=t=>g.children.forEach(b=>{const u=b.userData,v=(t*.35+u.p)%1;b.position.set(u.x+v*3,v*h,0);b.scale.setScalar(u.s*(.5+1.5*v))});return g};
 const hFire=fire(16,3,8,5.5);hFire.position.set(0,9.2,0);const hSmoke=smoke(12,4);hSmoke.position.set(0,11,0);HO.body.add(hFire,hSmoke);
 const burnt=add(new T.Mesh(new T.PlaneGeometry(9.6,6.6),new T.MeshStandardMaterial({color:0x1b1b1f,roughness:1})));burnt.rotation.x=-PI/2;
 const lotSmoke=add(G(...[-3,0,3].map((x,i)=>{const s=smoke(5,9+i,5,.5);s.position.set(x,.2,(i-1)*1.4);return s})));
 const mat_=add(G(at(box(2.2,.12,1.2,0x8a5a32,.04),0,.06,0)));{const s=sign('WELCOME',1.9,.7,{bg:'#8a5a32',fg:'#fff6d8',border:'#8a5a32',size:80});s.rotation.x=-PI/2;s.position.set(0,.14,0);mat_.add(s)}
 const sBack=add(sign("HOUSE:\nBACK IN 5 MIN",4.2,2.4,{bg:'#ffffff',fg:'#15151c',size:76,post:true}));
 const sMal=add(sign('MARSHMALLOWS\nFREE',3.8,2.2,{bg:'#fff6d8',fg:'#e0359a',size:78,post:true}));
 const sticks=TW.map(()=>add(G(at(cyl(.05,.05,3.4,0x8a5a32,6),0,0,1.7,PI/2,0,0),at(box(.36,.36,.36,0xfffaf0,.12),0,0,3.45))));
 const hot=TW.map(()=>{const s=smoke(3,7,2.4,.35);add(s);return s});// smoking hair
 const sweat=Array.from({length:6},()=>{const b=ball(.13,0x66d0ff,{roughness:.1},10);b.castShadow=false;b.scale.y=1.5;return add(b)});
 // phone screens: texts from the house
 const scr=(head,body)=>canvasTex(500,960,x=>{const g=x.createLinearGradient(0,0,0,960);g.addColorStop(0,'#31407e');g.addColorStop(1,'#1a2148');x.fillStyle=g;x.fillRect(0,0,500,960);x.fillStyle='#ffffff';x.beginPath();x.roundRect(22,122,456,276,34);x.fill();x.textAlign='left';x.fillStyle='#e0359a';x.font='900 42px Inter';x.fillText(head,50,182);x.fillStyle='#15151c';x.font='900 52px Inter';body.split('\n').forEach((l,i)=>x.fillText(l,50,248+i*60))});
 PH.tx.h1=scr('HOUSE',"i'm on fire\nlol");PH.tx.h2=scr('HOUSE','i went to the\nparty lol');
 for(const o of[street,...P,...C.map(c=>c.g)])st.s.add(o);
 // ---------- layout: two columns of goodbyes, everyone faces the camera
 const col=i=>{const s=i%2?1:-1,k=i>>1;return[s*2.4,1.0-2.6*k,s]};
 const ZT=-19.3;// toaster, at the very end, on a gift box
 // ---------- physics 1: Kevin's speed goodbyes fling the whole line
 const tA=L.h1.start-.05,dA=1.35,kzA=q=>4-23*ss(cl(q/dA))*.98-0*q,A=new Sim(RAPIER,.7);{const r=rng(31);A.d=TW.map((_,i)=>{const[x,z]=col(i);return A.doll([x,.06,z],[0,0,0])});A.run(L.c3.end-tA+.3,t=>{const kz=kzA(t);A.d.forEach((d,i)=>{const[x,z,s]=col(i);if(!d.hit&&kz<z+.6){d.hit=1;d.forEach(b=>{b.setLinvel({x:s*(10+6*r()),y:9+7*r(),z:-2-4*r()},true);b.setAngvel({x:(r()-.5)*8,y:(r()-.5)*10,z:-s*(5+6*r())},true)})}})})}
 // ---------- physics 2: the group hug, then Kevin pops out of the top like a cork
 const tB=L.h2.start-.05,CZ=-3,B=new Sim(RAPIER,.8);{const r=rng(41);B.d=TW.map((_,i)=>{const a=i/N*2*PI+.2,R=8.5;return B.doll([sin(a)*R,.06,CZ+cos(a)*R],[-sin(a)*(12+3*r()),3+2*r(),-cos(a)*(12+3*r())])});B.k=B.doll([0,.06,CZ],[0,0,0]);B.run(3.6,t=>{if(t>.5&&!B.go){B.go=1;B.k.forEach(b=>{b.setLinvel({x:1.5,y:46,z:2.5},true);b.setAngvel({x:9,y:3,z:6},true)})}})}
 // ---------- physics 3: Kevin lands where his house used to be
 const tL=L.d2.end-.05,tC0=tL-.48,Cs=new Sim(RAPIER,.7);Cs.k=Cs.doll([6.5,9,-3],[-9,-14,1],{w:[4,2,7]});Cs.run(3,null);
 // ---------- helpers
 const clear=()=>{for(const o of P){o.visible=false}for(const c of C){c.reset();c.g.visible=false;c.f({})}K.g.scale.setScalar(1);HO.wake(0);HO.body.position.y=0;hFire.visible=hSmoke.visible=false;PH.setScreen('ok');street.position.z=0;street.scroll(0);st.light('day');st.s.fog=new T.Fog(0xd3f0ff,90,220)};
 const goog=(t,i)=>[.55*sin(t*13+i*2.1),.45*sin(t*17+i*1.3)];
 const beat=(id,t)=>{const l=L[id];if(!l||t<l.start-.02||t>l.end+.05)return 0;const p=((t-l.start)/.21)%1;return Math.max(0,1-p*1.35)};
 const party=(o={})=>{buntings.visible=balloons.visible=arch.visible=sTue.visible=sNo.visible=true;sTue.position.set(-7.4,4.2,-5);sNo.position.set(7.4,4.0,-11);if(!o.ng){gift.visible=true;gift.position.set(0,.85,ZT)}if(o.cake){cake.visible=true;cake.position.set(-8.4,0,2)}};
 const hugArms=(c,k=1)=>{aim(c.aL,.5*k,.12,1);aim(c.aR,-.5*k,.12,1)};
 // the goodbye line. skip: indexes not drawn. hug: [index, partner side] for the bearded leaver
 const line=(t,o={})=>{TW.forEach((c,i)=>{if(o.skip?.includes(i))return;const[x,z,s]=col(i);c.place(x,0,z,o.turn?.[i]??0);c.idle(t+i);c.f({brow:[.5,-.2,.1,-.5][i%4],look:o.look||[-.25*s,-.3],blink:(i%5==3)||((t*.6+i*.37)%1)<.04?1:0,mood:i%3?'flat':'grit'})});
  GM.place(-2.4,0,3.9,.05);GM.idle(t).f({mood:'smile',brow:.3,look:[.3,-.2]});F.place(2.6,0,3.9,-.05);F.idle(t).f({brow:-.3,look:[-.3,-.2]});TO.place(0,1.7,ZT,0);TO.f({brow:.6,look:[0,-.4]});WA.place(3.4,0,ZT-.6,-.2);WA.f({look:[-.6,-.3],brow:.4})};
 const kp=(t,o={},po={},x=-1.1,z=5.2)=>{K.place(x,0,z,.15);K.f(o);aim(K.aR,.62,.12,.8);PH.place(x+2.35,4.5+.05*sin(t*4),z+1.5,-.1,.62);PH.f(po)};
 const burning=(t,x,z,ry=0,s=1,awake=1)=>{HO.place(x,0,z,ry,s);HO.wake(awake);HO.body.position.y=HO.lift||0;hFire.visible=hSmoke.visible=true;hFire.tick(t);hSmoke.tick(t)};
 const ov=[];
 const shot={
 a1(t,u){party({cake:1});line(t);GM.g.visible=F.g.visible=false;
  TW.forEach((c,i)=>{const[x,z,s]=col(i),k=i>>1,ph=(u*1.3+k*.37)%1,h=ss(ph/.2)*(1-ss((ph-.8)/.2));if(k%3==2&&ph>.85)return;c.place(lerp(x,s*.92,h),0,z,-s*PI/2*h);hugArms(c,h);c.f(h>.5?{mood:'smile',blink:1,brow:.4}:{mood:'flat',brow:-.5,look:[-.6*s,0]})});
  LV.place(-1.2,0,5.4,.5);LV.idle(t);aim(LV.aR,.6,.1,.8);LV.f({mood:'flat',brow:-.7,look:[.6,-.2],blink:((t*.6)%1)<.05?1:0});
  const q=ss(u/2.5);st.look([0,lerp(13.5,11.5,q),lerp(19.5,17,q)],[0,lerp(1.6,2.2,q),-7],50,0,0,t)},
 a2(t,u){const w=word('a2',5)-.04;if(t<w){party({cake:1});line(t);K.place(.9,0,6.2,-.12);K.f({open:m('a2',t),brow:-.8,wide:.6,look:[-.4,0],mood:'grit'});aim(K.aL,-.2,.2,1);sweat.slice(0,2).forEach((b,i)=>{b.visible=true;const v=(t*.9+i*.5)%1;b.position.set(1.7-i*1.6,5.6-v*1.2,6.9);b.scale.setScalar(.7*(1-v*.6))});st.look([.5,4.9,13.4-u*.6],[.4,4.55,5],40,.02,0,t)}
  else{const q=t-w;burning(t,0,-95,.15);HO.aL.rotation.z=-2.2+.6*sin(t*22);HO.aR.rotation.z=2.2-.6*sin(t*22+1);HO.f({open:.9,wide:1,brow:-1,look:[0,.2]});const k=back(q/.14);st.look([0,9,-40+8*k],[0,8.2,-95],34,.02,.12*Math.exp(-q*4),t)}},
 p1(t,u){party();line(t);PH.setScreen('h1');kp(t,{mood:'grit',brow:-1,wide:.7,look:[.8,-.1]},{open:m('p1',t),brow:-.5,look:[0,.6],wide:t>word('p1',5)?1:0,mood:'smile'},-1.5,5.4);PH.body.rotation.z=.08*sin(t*2);PH.aL.rotation.z=-.5;PH.aR.rotation.z=.5;st.look([1.0,4.75,12.8-u*.8],[.75,4.5,5.2],40,-.03,0,t)},
 b1(t,u){party({cake:1});line(t);const k=ss(u/.3);K.place(-.2-3.4*Math.max(0,u-.25),0,5.6,lerp(0,-PI/2+.75,k));K.run(t,3.4,k,0);K.f({open:m('b1',t),mood:'smile',brow:.3,look:[-.6,0]});aim(K.aR,.3,1,-.3);st.look([-.6,4.8,19],[-1.0,4.2,4],42,0,0,t)},
 b2(t,u){party({cake:1});line(t,{skip:[0,1]});GM.place(.9,0,5.2,-.35);GM.idle(t).talk(t,m('b2',t)*.4);aim(GM.aL,-1,.45,.1);GM.f({open:m('b2',t),brow:t>word('b2',7)-.05?1:.4,mood:'grit',look:[-.15,0]});K.place(-2.7,0,5.0,-PI/2);K.run(t,4.2,1,0);K.body.rotation.z=.18;K.f({open:.5,brow:-1,wide:1,look:[.9,.1]});F.place(4.8,0,2.8,-.3);
  const k=t>word('b2',8)-.03?back((t-word('b2',8))/.13):0;st.look([-.9,4.9,16.5-u*.3-1.3*k],[-.9,4.5,5],42,.03*k,.02+.05*k,t)},
 b3(t,u){party({cake:1});line(t);K.place(0,0,6.6,0);aim(K.aR,.35,.9,-.6);aim(K.aL,-.6,.1,.5);K.f({open:m('b3',t),brow:-.3,wide:1,look:[0,-.4]});const k=t>word('b3',1)-.03?back((t-word('b3',1))/.12):0;st.look([.3,5.3,15.4-1.4*k],[0,4.3,4],44,.04*k,.03+.04*k,t)},
 b4(t,u){party({cake:1});line(t,{look:[-.4,-.1]});F.place(2.6,0,3.9,-.05);F.idle(t).talk(t,m('b4',t)*.6);F.f({open:m('b4',t),brow:.6,look:[-.4,-.3],mood:'flat'});GM.g.visible=false;st.look([2.6,4.5,13.2-u*.3],[2.6,3.9,3.9],40,0,0,t)},
 b5(t,u){party({cake:1});line(t,{look:[-.4,-.1]});GM.g.visible=false;F.place(2.6,0,3.9,-.05);F.f({mood:'smile',brow:-.5,look:[0,-.9]});const j=back(u/.22),hop=Math.abs(sin(Math.min(u,.5)*2*PI))*.6;BF.place(lerp(2.6,1.0,cl(u/.22)),.0+hop*(u<.5?1:0),lerp(3.2,6.6,j),.1,.42);BF.f({open:m('b5',t),mood:'smile',brow:-.2,wide:.5,look:[0,0]});aim(BF.aR,.6,1,.3);BF.aR.rotation.z+=.4*sin(t*14);BF.aL.rotation.z=-.3;st.look([1.7,4.0,12.2],[1.9,3.6,4.6],40,0,0,t)},
 c1(t,u){party();line(t,{look:[0,-.3]});K.place(0,0,6.2,0);const s=t<word('c1',4)?1:0;aim(K.aL,-.2,1,0);aim(K.aR,.2,1,0);if(!s){aim(K.aL,-.35,-.2,1);aim(K.aR,.35,-.2,1);K.body.rotation.x=.18;K.lL.rotation.x=-.5;K.lR.rotation.x=.4}K.f({open:m('c1',t),mood:'grit',brow:-1,look:[0,-.3],wide:s?0:.5});K.body.position.y=s?.15*Math.abs(sin(t*9)):0;st.look([.2,4.5,14.4-u*.9],[0,4.1,4],42,0,0,t)},
 h1(t,u){const q=t-tA,b=beat('h1',t);party();const kz=kzA(q);TW.forEach((c,i)=>{c.rag(A.d[i].map(x=>play(x,q)));c.f(A.d[i].hit?{open:1,wide:1,brow:-1,look:goog(t*1.4,i)}:{mood:'flat',brow:-.4,look:[0,-.3]})});GM.place(-2.4,0,3.9,.05);GM.f({open:1,mood:'smile'});F.place(2.6,0,3.9,-.05);F.f({open:1,wide:1});TO.place(0,1.7,ZT,0);TO.f({open:.4,wide:1,brow:-1});WA.place(3.4,0,ZT-.6,-.2);WA.f({wide:1});
  K.place(0,0,kz,PI);K.run(t,4.4,1,0);aim(K.aL,-.9,.2,-.3);aim(K.aR,.9,.2,-.3);K.f({open:1,mood:'grit',brow:-1});if(q>dA){K.place(0,0,kzA(dA),PI);K.run(0,1,0)}
  st.look([3.5*sin(u*1.1),10.5,kz+13.5],[0,3,kz-5],50,.04*sin(u*9),.08+.1*b,t)},
 c2(t,u){const q=t-tA;party();TW.forEach((c,i)=>{c.rag(A.d[i].map(x=>play(x,q)));c.f({mood:'flat',look:goog(t*.6,i),wide:.3})});TO.place(0,1.7,ZT,0);TO.idle(t).talk(t,m('c2',t)*.5);TO.f({open:m('c2',t),mood:'smile',brow:.6,look:[-.3,.2],wide:.3});K.place(-1.7,0,ZT+.35,PI/2-.45);hugArms(K,1);K.f({mood:'grit',brow:-1,wide:.4,look:[.9,0]});aim(TO.aL,-.8,.4,.4);WA.place(3.4,0,ZT-.6,-.2);WA.f({look:[-.6,-.1]});
  st.look([-.4,4.3,ZT+11.4-u*.4],[-.7,3.9,ZT],40,0,0,t)},
 c3(t,u){const e=L.c3.end+.04;if(t<e){const q=t-tA;party();TW.forEach((c,i)=>{c.rag(A.d[i].map(x=>play(x,q)))});TO.place(0,1.7,ZT,0);TO.f({mood:'smile',brow:.6,look:[.8,0]});K.place(-1.7,0,ZT+.35,PI/2-.45);K.f({open:.6,brow:-1,wide:1,look:[.9,0]});hugArms(K,1);WA.place(2.9,0,ZT+.2,-.35);WA.idle(t).talk(t,m('c3',t)*.6);WA.f({open:m('c3',t),mood:'smile',brow:.4,look:[-.5,0]});aim(WA.aR,.4,1,0);st.look([.7,4.3,ZT+11.4],[.5,3.9,ZT],40,0,0,t)}
  else{const q=t-e;crowd(t,q);st.look([0,9,19-q*1.2],[0,4,-4],50,0,q<.3?.1:0,t)}},
 c4(t,u){crowd(t,2,1);K.place(0,0,6.2,0);aim(K.aL,-.75,.8,.3);aim(K.aR,.75,.8,.3);K.f({open:m('c4',t),brow:-1,wide:1,look:[0,0]});sweat.forEach((b,i)=>{b.visible=true;const v=(t*1.2+i/6)%1,s=i%2?1:-1;b.position.set(s*(1.0+v*.8),5.8-v*1.3,6.9);b.scale.setScalar(.8*(1-v*.5))});const k=t>word('c4',1)-.03?back((t-word('c4',1))/.12):0;st.look([0,4.75,13.2-u*.5-2.2*k],[0,4.6,5],40,.05*k,.04+.07*k,t)},
 d1(t,u){crowd(t,2,1,1);GM.place(0,0,6.0,0);GM.idle(t).talk(t,m('d1',t)*.3);const o=t>word('d1',2)-.1?ss((t-word('d1',2)+.1)/.3):0;aim(GM.aL,-1,.3*o-.9*(1-o),.3);aim(GM.aR,1,.3*o-.9*(1-o),.3);GM.f({open:m('d1',t),mood:'smile',brow:.5,look:[0,-.1]});st.look([0,5.0,14.4-u*.8],[0,4.7,4],42,0,0,t)},
 h2(t,u){const q=t-tB,b=beat('h2',t);party({ng:1});TW.forEach((c,i)=>{c.rag(B.d[i].map(x=>play(x,q)));c.f(q<.45?{mood:'smile',brow:.5,look:[0,0]}:{open:1,wide:1,brow:-1,look:goog(t*1.3,i)})});K.rag(B.k.map(x=>play(x,q)));K.f(q<.5?{open:1,brow:-1,wide:1}:{open:1,wide:1,brow:1});GM.place(-6.5,0,6,.6);hugArms(GM,1);GM.f({mood:'smile',brow:.5});
  const ky=play(B.k[0],q)[1];const up=cl((ky-6)/20);st.look([0,lerp(11,6,up),17],[0,lerp(2.5,ky,up),CZ],lerp(50,58,up),0,.06+.1*b,t);if(q>.5&&q<.62)st.flash(.5*(1-(q-.5)/.12))},
 d2(t,u){if(t<tC0){const g=t-L.h2.end;sky(t,g);const kp_=K.g.position;st.look([0,6,24],[kp_.x*.6,kp_.y-2.5,6],52,0,0,t)}
  else{const q=t-tC0;lot(t);K.rag(Cs.k.map(x=>play(x,q)));K.f({open:1,wide:1,brow:-1});st.look([0,6.5,17],[.5,2.4,-3],46,0,q>.48&&q<.9?.4*Math.exp(-(q-.48)*7):0,t)}},
 d3(t,u){const w=word('d3',2)-.04;if(t<w){const q=t-tC0;lot(t);K.rag(Cs.k.map(x=>play(x,q)));K.f({mood:'flat',wide:.2,look:goog(t*.5,1)});st.look([0,6.5,17],[.5,2.4,-3],46,0,0,t)}
  else{lot(t);sit(t,{open:m('d3',t),brow:-1,wide:t>word('d3',5)?1:.4,look:[-.6,-.2],mood:'grit'});const k=t>word('d3',5)-.03?back((t-word('d3',5))/.13):0;st.look([-.6,6.8,15.6-1.6*k-u*.4],[-.4,2.5,-2.5],46,.03*k,.05*k,t)}},
 p2(t,u){const w=word('p2',8)-.04;if(t<w){lot(t);PH.setScreen('h2');sit(t,{mood:'grit',brow:-1,wide:.7,look:[.8,.1]});aim(K.aR,.5,.75,.5);PH.place(2.0,4.15,4.6,-.1,.55);PH.body.rotation.z=.06*sin(t*2);PH.f({open:m('p2',t),mood:'smile',brow:-.3,look:[-.3,.6],wide:.3});st.look([1.2,4.2,12.6-u*.5],[1.2,3.9,3],40,0,0,t)}
  else{const q=t-w;bonfire(t);st.look([0,8.5,22-q*1.2],[0,5,-4],50,0,q<.3?.1*(1-q/.3):0,t)}},
 e1(t,u){bonfire(t,1);const q=u,step=Math.min(1,q/1.4);HO.g.position.x=1.6+2.2*step;HO.lL.rotation.x=.25*sin(t*6);HO.lR.rotation.x=-.25*sin(t*6);HO.f({mood:'grit',brow:-.6,look:[.8,-.4],wide:.6});GM.place(.2,0,6.0,.15);GM.idle(t).talk(t,m('e1',t)*.3);aim(GM.aR,.35,.45,1);GM.f({open:m('e1',t),mood:'smile',brow:.8,look:[.3,.2]});
  const k=t>word('e1',5)-.03?back((t-word('e1',5))/.14):0;st.look([.6,5.4,16.5-u*.6-1.1*k],[1.4,7.4,-2],48,0,.03*k,t)},
 h3(t,u){const b=beat('h3',t),n=Math.min(5.99,u/.21);bonfire(t,2,n);const p=ss(u/1.6);st.look([0,lerp(8,11,p),lerp(17,20,p)],[0,lerp(6,4.5,p),-4],52,0,.06*b,t)}};
 // ---------- scenes reused by several shots
 const crowd=(t,q,calm=0,arms=0)=>{party({cake:1});TW.forEach((c,i)=>{const r=i>>2,k=i%4;const x=(k-1.5)*2.9+(r%2)*1.2,z=-1-r*3;c.place(x,0,z,-x*.03);const up=back(cl((q-.03*i)/.18));if(arms){hugArms(c,.4);aim(c.aL,-1,.1,.5);aim(c.aR,1,.1,.5)}else{aim(c.aR,.15,1,.1);c.aR.rotation.z+=(1-up)*2.4}c.f(calm?{mood:'smile',brow:.4,look:[0,-.2]}:{mood:'smile',brow:.5,look:[0,0],open:up>.5&&q<.6?.6:0})});
  F.place(-7,0,2.5,.4);F.f({mood:'smile'});aim(F.aR,.2,1,.1);TO.place(6.5,0,2.8,-.4);TO.f({mood:'smile'});aim(TO.aR,.2,1,.1);WA.place(7.6,0,-1,-.4);WA.f({mood:'smile'});aim(WA.aR,.2,1,.1);if(!arms){GM.place(-4.6,0,3.6,.3);GM.f({mood:'smile',brow:.4});aim(GM.aR,.2,1,.1)}};
 const sky=(t,g)=>{const p=cl(g/(tC0-L.h2.end));street.position.z=-60*p;K.place(lerp(-6,6,p),lerp(13,19,sin(p*PI*.9))-4*p,6,0);K.body.rotation.set(t*7,t*3,t*5);K.body.position.y=0;aim(K.aL,-1,.4,0);aim(K.aR,1,.4,0);K.lL.rotation.x=.8*sin(t*20);K.lR.rotation.x=-.8*sin(t*20);K.f({open:1,wide:1,brow:-1})};
 const lot=t=>{burnt.visible=lotSmoke.visible=mat_.visible=sBack.visible=true;burnt.position.set(0,.03,-4.5);lotSmoke.position.set(0,0,-4.5);lotSmoke.children.forEach(s=>s.tick(t));mat_.position.set(0,0,-.2);sBack.position.set(-3.4,4,-1.2)};
 const sit=(t,f)=>{K.place(.6,-.2,1.6,-.15);K.body.position.y=-1.85;K.lL.rotation.x=-1.45;K.lR.rotation.x=-1.35;K.lL.rotation.z=-.15;K.lR.rotation.z=.15;aim(K.aL,-.6,-.5,.4);K.f(f);K.head.rotation.z=.08*sin(t*1.3)};
 // the house came to the party: everyone roasts marshmallows on it. stage: 0 roasting, 1 the house sneaks off, 2 everybody lines up to hug it goodbye
 const bonfire=(t,stage=0,n=0)=>{party({ng:1});buntings.visible=false;burning(t,stage?1.6:0,-6,0,1,1);sMal.visible=true;sMal.position.set(-7.6,4,1);if(!stage){HO.f({mood:'smile',brow:.3,look:[0,-.5]});HO.aL.rotation.z=-.4;HO.aR.rotation.z=.4}
  TW.forEach((c,i)=>{if(stage<2){const s=i%2?1:-1,k=i>>1;const x=s*(5.5+(k%2)*1.5),z=-1-k*1.6+(k>3?-2:0);c.place(x,0,z+2,-s*(PI/2-.5));c.f({mood:'smile',brow:.3,look:[-s*.6,.1],blink:(t*.6+i*.37)%1<.04?1:0});aim(c.aR,-s*.35,.15,1);const g=sticks[i];g.visible=true;const v=new T.Vector3(-.15,-1.9,.2).applyQuaternion(c.aR.quaternion).add(c.aR.position);v.y+=c.body.position.y;v.applyEuler(c.g.rotation).add(c.g.position);g.position.copy(v);g.rotation.set(-.35,c.g.rotation.y,0)}
   else{// the goodbye line to the house: one HUSS per hug, hair starts smoking
    const k=i,j=Math.floor(n);const x=-1.2+(k-j)*2.3,z=2.6;const front=k==j;c.place(front?1.4:x+1.4+(k<j?99:0),0,z,front?PI:0);if(k<j){c.g.visible=false;return}if(front){c.place(1.6,0,.2,PI);hugArms(c,1);c.f({blink:1,mood:'smile'})}else{c.place(-2.2-(k-j)*2.4,0,3.2+((k-j)%2)*.5,.35);c.f({mood:'flat',brow:-.4,look:[.6,0],blink:(t*.6+i*.37)%1<.04?1:0})}}
   if(stage==2&&i<n+1){const h=hot[i];h.visible=true;h.tick(t+i)}});
  if(stage==2)TW.forEach((c,i)=>{if(i<Math.floor(n)){c.g.visible=true;const s=i%2?1:-1,r=Math.floor(i/2);c.place(s*(6.6+r*.4),0,3.5-r*1.6,-s*.6);c.f({mood:'flat',brow:-.8,wide:.4,look:[-s*.4,0],blink:0});const h=hot[i];h.visible=true;h.position.set(c.g.position.x,5.4,c.g.position.z);h.tick(t+i)}else hot[i].visible=false});
  if(stage<2)hot.forEach(h=>h.visible=false);
  GM.place(-2.6,0,4.6,.3);GM.f({mood:'smile',brow:.4,look:[.4,.4]});F.place(-6.8,0,4.2,.5);F.f({mood:'smile',look:[.5,.3]});TO.place(6.6,0,4.6,-.5);TO.f({mood:'smile',look:[-.5,.3]});if(stage==2){GM.place(-1.2,0,6.2,.2);GM.f({mood:'smile',brow:.6,look:[.5,.4]})}};
 const ids=TM.lines.map(l=>l.id);
 return t=>{let id=ids[0];for(const l of TM.lines)if(t>=l.start-.04)id=l.id;clear();ov.length=0;const l=L[id];shot[id](t,Math.max(0,t-l.start+.04));st.begin();ov.forEach(f=>f());
  // the counter: goodbyes left, and where Kevin's house is
  const t41=word('b4',0)+.1,tH=L.h1.start,tJ=L.c3.end+.04,tG=L.h2.start+.6,tE=L.e1.start-.04,tGone=word('d3',5),tParty=word('p2',8)-.04;
  let a=40;if(t>=t41)a=41;if(t>=tH)a=Math.max(1,Math.round(41-40*cl((t-tH)/1.35)));if(t>=tJ)a='1,681';if(t>=tG)a=0;if(t>=tE)a=41;
  const pulse=x=>t>=x&&t<x+.4?1-(t-x)/.4:0,hs=t>=tParty?'AT THE PARTY':t>=tGone?'MISSING':'ON FIRE';
  st.board(a,hs,t,Math.max(pulse(tGone),pulse(tParty)),{la:t>=tE?'GOODBYES LEFT (HOUSE)':'GOODBYES LEFT',lb:"KEVIN'S HOUSE",ca:a=='1,681'?'#ff5a4d':'#ffd92e',cb:t>=tParty?'#7ef0b0':t>=tGone?'#cfd6e6':'#ff8a1f',pa:Math.max(pulse(t41),pulse(tJ),pulse(tG),pulse(tE))});
  TM.capY={p2:1640,e1:1660,h3:1660}[id]||1420;st.captions(TM,t)}}
