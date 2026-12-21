// Documentary engine: cinematic 16:9 three.js stage, image-based lighting, bloom, film grade, and 2D graphics on top.
import * as T from 'three';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T};
export const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=x=>{x=cl(x);return x*x*(3-2*x)},ease=x=>{x=cl(x);return x<.5?4*x*x*x:1-(-2*x+2)**3/2},back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
export function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const G=(...c)=>{const g=new T.Group();if(c.length)g.add(...c);return g};
export const at=(m,x,y,z,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m};
export const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,metalness:0,...o});
export const phys=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.35,metalness:0,...o});
export function mesh(geo,m,shadow=true){const x=new T.Mesh(geo,m);x.castShadow=shadow;x.receiveShadow=true;return x}
export function canvasTex(w,h,f,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}

// ---------------- stage
export class Stage{constructor(W=1920,H=1080){this.W=W;this.H=H;const c=document.createElement('canvas');
  const r=this.r=new T.WebGLRenderer({canvas:c,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});r.setPixelRatio(1);r.setSize(W,H,false);
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;r.outputColorSpace=T.SRGBColorSpace;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  this.s=new T.Scene();this.cam=new T.PerspectiveCamera(35,W/H,.1,20000);
  this.comp=new EffectComposer(r);this.comp.setPixelRatio(1);this.comp.setSize(W,H);this.comp.addPass(new RenderPass(this.s,this.cam));
  this.bloom=new UnrealBloomPass(new T.Vector2(W/2,H/2),.3,.5,.96);this.comp.addPass(this.bloom);this.comp.addPass(new OutputPass());
  this.o=document.createElement('canvas');this.o.width=W;this.o.height=H;this.x=this.o.getContext('2d');
  // film grain tiles and a vignette, drawn in 2D after the 3D frame
  this.grain=[0,1,2,3].map(k=>{const g=document.createElement('canvas');g.width=g.height=256;const x=g.getContext('2d'),d=x.createImageData(256,256),R=rng(17+k*31);for(let i=0;i<d.data.length;i+=4){const v=128+(R()-.5)*90;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return g});
  this.vig=document.createElement('canvas');this.vig.width=W;this.vig.height=H;{const x=this.vig.getContext('2d'),g=x.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*1.05);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,0,W,H)}
  this.grade={vig:1,grain:.05,fade:0};}
 async env(url,{bg=false,intensity=1}={}){const tex=await new RGBELoader().loadAsync(url);tex.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(this.r);const e=pm.fromEquirectangular(tex).texture;tex.dispose();pm.dispose();return e}
 look(p,t,fov=35,roll=0){this.cam.fov=fov;this.cam.updateProjectionMatrix();this.cam.position.set(...p);this.cam.up.set(sin(roll),cos(roll),0);this.cam.lookAt(...t)}
 shake(a,t){if(a<=0)return;this.cam.position.x+=a*(sin(t*67)+.5*sin(t*131));this.cam.position.y+=a*(sin(t*73+1)+.5*sin(t*119))}
 begin(t=0){this.comp.render();const x=this.x;x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(this.r.domElement,0,0)}
 finish(t=0){const x=this.x,g=this.grade;if(g.vig>0){x.globalAlpha=g.vig;x.drawImage(this.vig,0,0);x.globalAlpha=1}
  if(g.grain>0){x.globalCompositeOperation='overlay';x.globalAlpha=g.grain*3;const p=x.createPattern(this.grain[Math.floor(t*24)%4],'repeat');x.fillStyle=p;x.save();x.translate((t*997)%256,(t*613)%256);x.fillRect(-256,-256,this.W+512,this.H+512);x.restore();x.globalCompositeOperation='source-over';x.globalAlpha=1}
  if(g.fade>0){x.fillStyle=`rgba(0,0,0,${g.fade})`;x.fillRect(0,0,this.W,this.H)}}
 flash(a,c='255,255,255'){if(a>0){this.x.fillStyle=`rgba(${c},${cl(a)})`;this.x.fillRect(0,0,this.W,this.H)}}
 proj(p){const v=(p.isVector3?p.clone():V(...p)).project(this.cam);return[(v.x+1)/2*this.W,(1-v.y)/2*this.H,v.z]}}

// ---------------- 2D graphics (titles, labels, HUD)
export const FONT='Inter, "Helvetica Neue", Arial, sans-serif';
export function txt(x,s,X,Y,{size=48,w=700,color='#fff',align='center',a=1,ls=0,shadow=true,base='middle'}={}){x.save();x.globalAlpha=cl(a);x.font=`${w} ${size}px ${FONT}`;x.textAlign=align;x.textBaseline=base;if(ls)x.letterSpacing=ls+'px';if(shadow){x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=size*.35}x.fillStyle=color;x.fillText(s,X,Y);x.restore()}
// a labelled callout with a thin leader line to a point in 3D
export function callout(st,p3,label,{a=1,dx=160,dy=-120,sub=null,color='#ffffff',accent='#ffb547'}={}){const[X,Y,z]=st.proj(p3);if(z>1||a<=0)return;const x=st.x,k=ease(a);x.save();x.globalAlpha=cl(a);x.strokeStyle=accent;x.lineWidth=2.5;x.beginPath();x.arc(X,Y,7,0,7);x.stroke();const ex=X+dx*k,ey=Y+dy*k;x.beginPath();x.moveTo(X,Y);x.lineTo(ex,ey);x.lineTo(ex+(dx>0?40:-40)*k,ey);x.stroke();x.restore();
 txt(x,label,ex+(dx>0?52:-52),ey-2,{size:34,w:700,color,align:dx>0?'left':'right',a});if(sub)txt(x,sub,ex+(dx>0?52:-52),ey+34,{size:24,w:500,color:'#cfd8e6',align:dx>0?'left':'right',a})}
export function chapter(st,n,title,a){if(a<=0)return;const x=st.x,W=st.W,H=st.H,k=ease(a);x.save();x.globalAlpha=cl(a)*.55;x.fillStyle='#000';x.fillRect(0,0,W,H);x.restore();x.save();x.globalAlpha=cl(a);x.fillStyle='#ffb547';x.fillRect(W/2-60*k,H*.49,120*k,3);x.restore();
 txt(x,`CHAPTER ${n}`,W/2,H*.455,{size:30,w:600,color:'#ffb547',a,ls:8});txt(x,title.toUpperCase(),W/2,H*.53,{size:76,w:800,a,ls:3*k})}
export function lowerThird(st,s,a,sub=''){if(a<=0)return;const x=st.x,H=st.H;x.save();x.globalAlpha=cl(a);x.fillStyle='#ffb547';x.fillRect(120,H-210,6,sub?92:60);x.restore();txt(x,s,146,H-180,{size:44,w:800,align:'left',a});if(sub)txt(x,sub,146,H-132,{size:28,w:500,color:'#d9e2ef',align:'left',a})}
// big speed readout, bottom right
export function speedo(st,kmh,a=1,{label='KM/H',mach=true}={}){if(a<=0)return;const x=st.x,W=st.W,H=st.H;const n=Math.round(kmh).toLocaleString('en-US');x.save();x.globalAlpha=cl(a)*.85;const g=x.createLinearGradient(W-700,0,W,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(W-700,H-240,700,200);x.restore();
 txt(x,n,W-120,H-150,{size:110,w:800,align:'right',a,color:'#ffffff'});txt(x,label,W-120,H-80,{size:30,w:600,align:'right',color:'#ffb547',a,ls:6});if(mach)txt(x,`MACH ${(kmh/1235).toFixed(kmh<12350?2:0)}`,W-120-x.measureText?0:0,H-80,{size:30,w:600,align:'right',color:'#9fc6ff',a:0})}
export function machTag(st,kmh,a=1){if(a<=0)return;txt(st.x,`MACH ${(kmh/1235).toFixed(kmh<12350?2:0)}`,st.W-120,st.H-262,{size:30,w:700,align:'right',color:'#9fc6ff',a,ls:4})}
export function bigNumber(st,s,sub,a,{y=.5,color='#ffffff',size=150}={}){if(a<=0)return;const k=back(a);txt(st.x,s,st.W/2,st.H*y,{size:size*(.85+.15*k),w:800,color,a});if(sub)txt(st.x,sub,st.W/2,st.H*y+size*.75,{size:40,w:600,color:'#ffb547',a,ls:6})}
export function subtitle(st,TM,t){/* off: YouTube captions are uploaded as a file */}

// ---------------- the car: one smooth lofted body (superellipse sections), glass cut from the same surface, real wheel arches. Faces +x. Length 4.2.
const smoothstep=(a,b,x)=>ss((x-a)/(b-a));
export const CAR={L:2.1,
 top:x=>{if(x>.92)return lerp(.98,.76,smoothstep(.92,2.1,x))+.03*sin(PI*cl((x-.92)/1.18));if(x>-.02)return lerp(1.47,.98,smoothstep(-.02,.92,x)*.85+(x-(-.02))/.94*.15);if(x>-1.42)return 1.47+.012*sin(PI*(x+1.42)/1.4);return lerp(1.47,1.0,smoothstep(-1.42,-2.1,x)**.8)},
 belt:x=>lerp(.97,1.04,cl((.9-x)/3)),
 half:x=>.89*(1-.12*smoothstep(1.2,2.1,x)-.08*smoothstep(-1.4,-2.1,x)),
 bot:x=>{let y=.27+.05*smoothstep(1.85,2.1,x)+.05*smoothstep(-1.85,-2.1,x);for(const c of[1.3,-1.3]){const d=Math.abs(x-c);if(d<.42)y=Math.max(y,.27+.42*Math.sqrt(1-(d/.42)**2))}return y}};
export function makeCar({paint=0xa3121b,glassTint=0x0b1118}={}){const g=G(),body=G();g.add(body);
 const P=phys(paint,{metalness:.55,roughness:.28,clearcoat:1,clearcoatRoughness:.05});const glass=phys(glassTint,{metalness:.2,roughness:.03,clearcoat:1});
 const dark=std(0x111216,{roughness:.55}),chrome=phys(0xe6e9ef,{metalness:1,roughness:.14}),rub=std(0x0b0b0d,{roughness:.8}),trim=std(0x1a1b20,{roughness:.4,metalness:.3});
 const NX=220,NA=96,pos=[],idx=[],grp=[];const L=CAR.L;
 for(let i=0;i<=NX;i++){const u=i/NX,x=lerp(L,-L,u);const e=Math.abs(x)>L-.09?Math.sqrt(Math.max(0,1-((Math.abs(x)-(L-.09))/.09)**2)):1;const yt=CAR.top(x),yb=CAR.bot(x),bl=CAR.belt(x),hw=CAR.half(x)*(.25+.75*e),yc=(yt+yb)/2,hh=(yt-yb)/2;
  for(let j=0;j<NA;j++){const a=j/NA*2*PI,ca=cos(a),sa=sin(a),n=3.2;let y=yc+hh*Math.sign(sa)*Math.abs(sa)**(2/n);y=lerp(yc,y,.35+.65*e);const tumble=y>bl?1-.2*((y-bl)/Math.max(.01,yt-bl)):1;const z=hw*tumble*Math.sign(ca)*Math.abs(ca)**(2/(n+1));pos.push(x,y,z)}}
 const isGlass=(x,y)=>x<.9&&x>-1.98&&y>CAR.belt(x)+.035&&y<CAR.top(x)-(x<-.02&&x>-1.42?.05:.035)&&!(x<-.55&&x>-.68)&&!(x<.02&&x>-.1&&false);
 const gl=[],pl=[];for(let i=0;i<NX;i++)for(let j=0;j<NA;j++){const a=i*NA+j,b=i*NA+(j+1)%NA,c=(i+1)*NA+j,d=(i+1)*NA+(j+1)%NA;const cx=(pos[a*3]+pos[d*3])/2,cy=(pos[a*3+1]+pos[d*3+1])/2;(isGlass(cx,cy)?gl:pl).push(a,b,c,b,d,c)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex([...pl,...gl]);geo.addGroup(0,pl.length,0);geo.addGroup(pl.length,gl.length,1);geo.computeVertexNormals();
 body.add(mesh(geo,[P,glass]));
 // window seals along the belt and the roof edge (hide the stepped glass border)
 const sealM=std(0x0c0d10,{roughness:.35,metalness:.2});const zAt=(i,yy,side)=>{let best=1e9,bz=0;for(let j=0;j<NA;j++){const k=(i*NA+j)*3,z=pos[k+2];if(z*side<=0)continue;const d=Math.abs(pos[k+1]-yy);if(d<best){best=d;bz=z}}return bz};
 for(const side of[-1,1])for(const f of[x=>CAR.belt(x)+.035,x=>CAR.top(x)-(x<-.02&&x>-1.42?.05:.035)]){const pts=[];for(let i=0;i<=NX;i+=3){const x=pos[i*NA*3];if(x>.92||x<-1.98)continue;const y=f(x);pts.push(V(x,y,zAt(i,y,side)+side*.012))}if(pts.length>3)body.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),120,.022,6,false),sealM))}
 {const rw=mesh(new RoundedBoxGeometry(.03,.36,1.12,2,.012),glass);rw.position.set(-1.80,1.21,0);rw.rotation.z=-.96;body.add(rw)}
 // lights, grille, plates, mirrors, wipers, sills
 const rb=(w,h,d,m,x,y,z,r=.03)=>{const q=mesh(new RoundedBoxGeometry(w,h,d,2,r),m);q.position.set(x,y,z);body.add(q);return q};
 const hl=std(0xffffff,{emissive:0xfff0d6,emissiveIntensity:2.2,roughness:.15}),tl=std(0x6a0606,{emissive:0xff1508,emissiveIntensity:1.4,roughness:.2});
 for(const s of[-1,1]){const h=rb(.12,.1,.34,hl,2.0,.74,s*.55,.04);h.rotation.y=-s*.25;const t=rb(.1,.12,.3,tl,-2.04,.9,s*.6,.04);t.rotation.y=s*.25}
 rb(.08,.16,.86,trim,2.06,.5,0,.04);rb(.02,.12,.5,std(0xf0f0f0,{roughness:.4}),2.11,.4,0,.01);rb(.02,.12,.5,std(0xf0f0f0,{roughness:.4}),-2.08,.6,0,.01);
 
 g.mirrors=[-1,1].map(s=>{const m=G(mesh(new RoundedBoxGeometry(.2,.15,.24,2,.05),P));m.position.set(.72,1.02,s*.93);body.add(m);return m});
 g.wipers=[-1,1].map(s=>{const m=mesh(new T.BoxGeometry(.03,.02,.6),dark);m.position.set(.86,.99,s*.3);m.rotation.z=.6;body.add(m);return m});
 // wheels
 g.wheels=[[1.3,.78],[1.3,-.78],[-1.3,.78],[-1.3,-.78]].map(([x,z])=>{const w=G();const tyre=mesh(new T.CylinderGeometry(.34,.34,.23,48),rub);tyre.rotation.x=PI/2;const sw=mesh(new T.TorusGeometry(.3,.05,14,48),rub);sw.position.z=z>0?.1:-.1;
  const disc=mesh(new T.CylinderGeometry(.22,.22,.04,40),chrome);disc.rotation.x=PI/2;const rim=G(disc,at(mesh(new T.CylinderGeometry(.07,.07,.06,20),trim),0,0,0,PI/2,0,0));for(let i=0;i<5;i++){const q=G(at(mesh(new T.BoxGeometry(.055,.17,.03),trim),0,.12,.025));q.rotation.z=i*2*PI/5;rim.add(q)}
  const hub=G(rim);hub.position.z=z>0?.1:-.1;hub.rotation.y=z>0?0:PI;const spin=G(tyre,sw,hub);w.add(spin);w.spin=spin;w.position.set(x,.34,z);g.add(w);return w});
 g.body=body;g.paint=P;g.glass=glass;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 g.roll=(d)=>{for(const w of g.wheels)w.spin.rotation.z=-d/.34};
 return g}

// ---------------- salt flat: endless cracked white plain, distant mountains, painted sky
export function saltTex(){const draw=(x,W,H,bump)=>{x.fillStyle=bump?'#808080':'#e9e5dd';x.fillRect(0,0,W,H);const R=rng(5);
  for(let i=0;i<14000;i++){const v=bump?110+R()*40:215+R()*35;x.fillStyle=`rgba(${v},${v-(bump?0:3)},${v-(bump?0:9)},.3)`;x.fillRect(R()*W,R()*H,1+R()*5,1+R()*5)}
  const s=40,h=s*Math.sqrt(3)/2;const R2=rng(9);x.lineCap='round';for(let r=-1;r<W/h+2;r++)for(let c=-1;c<W/(s*1.5)+2;c++){const cx=c*s*1.5+(R2()-.5)*12,cy=r*h*2+(c%2?h:0)+(R2()-.5)*12;const pts=[];for(let k=0;k<6;k++){const a=k*PI/3+(R2()-.5)*.25,rr=s*(.85+R2()*.3);pts.push([cx+cos(a)*rr,cy+sin(a)*rr])}
   const path=()=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()};
   if(bump){path();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=5;x.stroke();path();x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=9;x.stroke()}else{path();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=4;x.stroke();path();x.strokeStyle='rgba(170,160,148,.35)';x.lineWidth=1.2;x.stroke()}}};
 const t=canvasTex(1024,1024,(x,W,H)=>draw(x,W,H,0)),b=canvasTex(1024,1024,(x,W,H)=>draw(x,W,H,1),false);for(const q of[t,b])q.wrapS=q.wrapT=T.RepeatWrapping;t.bump=b;return t}
export function skyDome({top='#123a78',mid='#5f93cf',hor='#ffc89a',sunDir=V(-.3,.08,-1),sunCol='#fff1d6',sunSize=.9995,glow=.35}={}){
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T.Color(top)},mid:{value:new T.Color(mid)},hor:{value:new T.Color(hor)},sd:{value:sunDir.clone().normalize()},sc:{value:new T.Color(sunCol)},ss:{value:sunSize},gl:{value:glow},br:{value:1}},
  vertexShader:'varying vec3 vd;void main(){vd=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top,mid,hor,sc,sd;uniform float ss,gl,br;varying vec3 vd;void main(){float y=vd.y;vec3 c=y>0.?mix(mix(hor,mid,smoothstep(0.,.18,y)),top,smoothstep(.18,.75,y)):mix(hor,hor*.8,smoothstep(0.,-.1,y));float d=dot(normalize(vd),normalize(sd));c+=sc*pow(max(d,0.),60.)*gl+sc*pow(max(d,0.),6.)*gl*.25;if(d>ss)c=sc*6.;gl_FragColor=vec4(c*br,1.);}'});
 const s=new T.Mesh(new T.SphereGeometry(9000,48,24),m);s.renderOrder=-10;s.frustumCulled=false;return s}
export function mountains(R=2400,col=0x8d8aa6,seed=3){const g=G(),r=rng(seed);const ph=Array.from({length:12},()=>r()*7);
 const f=(a,o)=>{let h=0,amp=1,fr=2;for(let k=0;k<7;k++){h+=amp*Math.abs(sin(a*fr+ph[(k+o)%12]));amp*=.5;fr*=2.1}return h};
 for(let ring=0;ring<3;ring++){const n=900,pos=[],idx=[];const rr=R*(1+ring*.45),hh=[70,150,260][ring];for(let i=0;i<=n;i++){const a=i/n*2*PI;const h=Math.max(4,(f(a,ring*3)-.6)*hh);pos.push(cos(a)*rr,-3,sin(a)*rr,cos(a)*rr,h,sin(a)*rr)}
  for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar([.82,.95,1.08][ring]),side:2,fog:true}));m.renderOrder=-5+ring;g.add(m)}return g}
export function saltWorld(st,{sun=V(-.35,.12,-1),hdr=null}={}){const g=G();const tex=saltTex();tex.repeat.set(1600,1600);
 tex.bump.repeat.copy(tex.repeat);const ground=new T.Mesh(new T.PlaneGeometry(20000,20000),std(0xffffff,{map:tex,bumpMap:tex.bump,bumpScale:2.5,roughness:.88}));ground.rotation.x=-PI/2;ground.receiveShadow=true;g.add(ground);g.ground=ground;g.tex=tex;
 const sky=skyDome({sunDir:sun});g.add(sky);g.sky=sky;const mt=mountains();g.add(mt);g.mt=mt;
 const sl=new T.DirectionalLight(0xffd7a8,4.2);sl.castShadow=true;sl.shadow.mapSize.set(2048,2048);Object.assign(sl.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:160});sl.shadow.bias=-.0004;sl.shadow.normalBias=.03;g.add(sl,sl.target);g.sun=sl;g.sunDir=sun.clone().normalize();
 const hemi=new T.HemisphereLight(0x9fc0ff,0xd8c4ac,.35);g.add(hemi);g.hemi=hemi;
 g.place=(cx=0,cz=0)=>{sl.position.set(cx+g.sunDir.x*60,Math.max(6,g.sunDir.y*60),cz+g.sunDir.z*60);sl.target.position.set(cx,0,cz)};g.place();
 g.scroll=(d)=>{tex.offset.x=d/12.5;tex.bump.offset.x=d/12.5};// ground moves under a parked car: world units / (20000/1600)
 return g}

// ---------------- space: stars, Earth (Natural Earth land, public domain), Moon, Sun
export function starField(n=9000,R=9000,seed=2){const r=rng(seed),pos=[],col=[];for(let i=0;i<n;i++){let x=r()*2-1,y=r()*2-1,z=r()*2-1;const l=Math.hypot(x,y,z)||1;// a third of the stars crowd into a Milky Way band
  if(i%3==0){y*=.12}const L=Math.hypot(x,y,z)||1;pos.push(x/L*R,y/L*R,z/L*R);const k=.35+r()**3*1.6,t=r();col.push(k*(t<.2?.75:1),k*(t<.2?.85:t>.85?.85:1),k*(t>.85?.7:1))}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const p=new T.Points(g,new T.PointsMaterial({size:2.2,sizeAttenuation:false,vertexColors:true,depthWrite:false,fog:false}));p.frustumCulled=false;p.renderOrder=-20;return p}
export function glowSprite(color='#ffffff',size=64){return canvasTex(size*2,size*2,(x,W,H)=>{const g=x.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);g.addColorStop(0,color);g.addColorStop(.25,color+'aa');g.addColorStop(1,color+'00');x.fillStyle=g;x.fillRect(0,0,W,H)})}
export async function makeEarth(R=50){const L=new T.TextureLoader();const ld=u=>L.loadAsync(u);const[col,rough,cl]=await Promise.all([ld('/engine/assets/earth_color.jpg'),ld('/engine/assets/earth_rough.jpg'),ld('/engine/assets/earth_clouds.png')]);col.colorSpace=T.SRGBColorSpace;col.anisotropy=8;
 const g=G();const e=new T.Mesh(new T.SphereGeometry(R,128,64),new T.MeshStandardMaterial({map:col,roughnessMap:rough,roughness:1,metalness:0,envMapIntensity:0}));g.add(e);
 const c=new T.Mesh(new T.SphereGeometry(R*1.008,128,64),new T.MeshStandardMaterial({color:0xffffff,alphaMap:cl,transparent:true,opacity:.7,depthWrite:false,roughness:1,envMapIntensity:0}));g.add(c);
 const atm=new T.Mesh(new T.SphereGeometry(R*1.06,96,48),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,uniforms:{sd:{value:V(1,0,0)}},
  vertexShader:'varying vec3 vn;varying vec3 vw;void main(){vn=normalize(mat3(modelMatrix)*normal);vw=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vw,1.);}',
  fragmentShader:'uniform vec3 sd;varying vec3 vn;varying vec3 vw;void main(){vec3 v=normalize(cameraPosition-vw);float f=pow(1.-abs(dot(v,vn)),2.2);float lit=clamp(dot(-vn,sd)*1.5+.35,0.,1.);gl_FragColor=vec4(vec3(.35,.62,1.)*f*1.8*lit,f*lit);}'}));g.add(atm);
 g.earth=e;g.clouds=c;g.atm=atm;g.R=R;return g}
export function moonTex(){return canvasTex(2048,1024,(x,W,H)=>{const r=rng(8);x.fillStyle='#8d8a86';x.fillRect(0,0,W,H);for(let i=0;i<60;i++){x.fillStyle=`rgba(${60+r()*30},${60+r()*30},${62+r()*30},${.25+r()*.3})`;x.beginPath();x.ellipse(r()*W,H*.2+r()*H*.6,40+r()*260,30+r()*160,r()*3,0,7);x.fill()}
 for(let i=0;i<2600;i++){const cx=r()*W,cy=r()*H,rr=(r()**3)*38+2;const g=x.createRadialGradient(cx-rr*.2,cy-rr*.2,rr*.2,cx,cy,rr);g.addColorStop(0,'rgba(80,78,76,.35)');g.addColorStop(.8,'rgba(120,118,114,.15)');g.addColorStop(.95,'rgba(175,172,166,.25)');g.addColorStop(1,'rgba(175,172,166,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,rr,0,7);x.fill()}})}
export function makeMoon(R=13.6){const m=new T.Mesh(new T.SphereGeometry(R,96,48),new T.MeshStandardMaterial({map:moonTex(),roughness:1,metalness:0,envMapIntensity:0}));return m}
export function makeSun(R=60){const g=G();const m=new T.Mesh(new T.SphereGeometry(R,64,32),new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 vp;varying vec3 vn;varying vec3 vw;void main(){vp=position;vn=normalize(mat3(modelMatrix)*normal);vw=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vw,1.);}',
  fragmentShader:'uniform float t;varying vec3 vp;varying vec3 vn;varying vec3 vw;float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){vec3 p=normalize(vp)*6.;float g=n(p*3.+t*.2)*.5+n(p*7.-t*.3)*.3+n(p*15.)*.2;vec3 v=normalize(cameraPosition-vw);float limb=pow(max(dot(v,vn),0.),.45);vec3 c=mix(vec3(1.,.38,.05),vec3(1.,.86,.5),g)*limb*2.6;gl_FragColor=vec4(c,1.);}'}));g.add(m);
 const gl=new T.Sprite(new T.SpriteMaterial({map:glowSprite('#ffb060'),blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.9}));gl.scale.set(R*3.2,R*3.2,1);g.add(gl);g.mat=m.material;return g}
// a 2D motion-graphics background (dark, with a faint moving grid)
export function gfxBg(st,t,{tint='#0b1220'}={}){const x=st.x,W=st.W,H=st.H;const g=x.createRadialGradient(W*.5,H*.45,50,W*.5,H*.5,W*.75);g.addColorStop(0,'#16233b');g.addColorStop(1,'#04060b');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();for(let i=0;i<90;i++){const r=Math.sin(i*91.7)*43758.5453,f=r-Math.floor(r),g2=Math.sin(i*12.9)*9341.3,h=g2-Math.floor(g2);const px=(f*W+t*(8+20*h))%W,py=(h*H-t*(5+12*f)+H*4)%H;x.fillStyle=`rgba(150,190,255,${.08+.25*f*(.5+.5*Math.sin(t*1.5+i))})`;x.beginPath();x.arc(px,py,1+3*h,0,7);x.fill()}x.restore();x.save();x.strokeStyle='rgba(120,160,220,.07)';x.lineWidth=1;const s=80,o=(t*12)%s;for(let X=-s+o;X<W;X+=s){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke()}for(let Y=-s+o*.5;Y<H;Y+=s){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke()}x.restore()}
