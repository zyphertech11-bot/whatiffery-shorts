import * as D from 'doc';
const {T,V,G,at,PI,sin,cos,cl,lerp,ss,ease,back,rng,txt}=D;
// Episode 1: What if a car went 1,000,000 km/h?
export async function build(st,TM){
 const S=TM.shots,byId=Object.fromEntries(S.map(s=>[s.id,s]));const dur=s=>s.end-s.start;
 const env=await st.env('/engine/assets/blouberg_sunrise_2_1k.hdr');st.s.environment=env;st.s.environmentIntensity=.9;
 const spr=D.canvasTex(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
 // =============== worlds
 const salt=D.saltWorld(st);st.s.add(salt);
 const car=D.makeCar();st.s.add(car);const bodyMesh=car.body.children[0];
 const tunnel=G(),fx=G(),space=G(),blastG=G(),sled=G(),town=G();st.s.add(tunnel,fx,space,blastG,sled,town);
 // ---------- particles: a generic deterministic system (positions are a pure function of time)
 function particles(n,{size=1,blend=T.NormalBlending,att=true,seed=1}={}){const geo=new T.BufferGeometry(),P=new Float32Array(n*3),C=new Float32Array(n*4);geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('color',new T.BufferAttribute(C,4));
  const pts=new T.Points(geo,new T.PointsMaterial({size,map:spr,transparent:true,depthWrite:false,vertexColors:true,blending:blend,sizeAttenuation:att}));pts.frustumCulled=false;pts.R=Array.from({length:n},(_,i)=>{const r=rng(i*7+seed*1013);return[r(),r(),r(),r(),r(),r()]});
  pts.set=(f)=>{for(let i=0;i<n;i++){const o=f(i,pts.R[i]);if(!o){P.set([0,-9999,0],i*3);C.set([0,0,0,0],i*4);continue}P.set(o[0],i*3);C.set(o[1],i*4)}geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true;pts.visible=true};pts.off=()=>{pts.visible=false};return pts}
 const dust=particles(900,{size:1.1});fx.add(dust);
 function dustAt(t,amt,vx,spread=1){if(amt<=0)return dust.off();dust.material.size=1.1;dust.set((i,[a,b,c,d,e])=>{const life=1.6+a*1.4,age=((t*.9+b*life)%life);const k=age/life;const src=i%2?1:-1;
  return[[-1.4-age*vx*(.35+.35*c),.1+age*(.3+.9*d)*spread*(1-k*.3),src*.75+(e-.5)*age*2.4*spread],[.96,.92,.86,(1-k)*amt*(k<.08?k/.08:1)]]})}
 const sparks=particles(700,{size:.18,blend:T.AdditiveBlending,seed:3});fx.add(sparks);
 function sparksAt(t,amt,{from=[1.9,.7],len=14,hot=1}={}){if(amt<=0)return sparks.off();sparks.set((i,[a,b,c,d,e])=>{const life=.5+a*.7,age=(t+b*life)%life,k=age/life;const x0=lerp(from[0],from[0]-3.9,c),y0=lerp(from[1],1.35,d)*(c<.5?1:.7);
  return[[x0-age*len*(.6+e),y0-age*age*6+(e-.5)*age*2,(d-.5)*1.8+(b-.5)*age*3],[1,lerp(.75,.35,k)*hot,lerp(.4,.05,k),(1-k)*amt]]})}
 // speed streaks near the ground
 const NS=160,sGeo=new T.BufferGeometry(),sPos=new Float32Array(NS*6);sGeo.setAttribute('position',new T.BufferAttribute(sPos,3));const streaks=new T.LineSegments(sGeo,new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));streaks.frustumCulled=false;fx.add(streaks);
 const RS=Array.from({length:NS},(_,i)=>{const r=rng(i*13+5);return[r(),r(),r()]});
 function streak(t,amt,len){streaks.material.opacity=.35*amt;for(let i=0;i<NS;i++){const[a,b,c]=RS[i];const x=40-((t*80*(1+a)+b*120)%120),z=(c-.5)*30,y=.03+a*.6;sPos.set([x,y,z,x+len*(.5+a),y,z],i*6)}sGeo.attributes.position.needsUpdate=true}
 // ---------- shaders on the car: heat glow (front hottest), plasma sheath, vapour cone
 const heatMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{heat:{value:0},t:{value:0}},
  vertexShader:'varying vec3 vp;void main(){vp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float heat,t;varying vec3 vp;vec3 bb(float k){return k<.33?mix(vec3(.25,0.,0.),vec3(.9,.12,.02),k*3.):k<.66?mix(vec3(.9,.12,.02),vec3(1.,.55,.1),(k-.33)*3.):mix(vec3(1.,.55,.1),vec3(1.,.95,.8),(k-.66)*3.);}void main(){float f=smoothstep(-2.4,2.2,vp.x);f=pow(f,1.6);float k=clamp(f*heat,0.,1.);float flick=.9+.1*sin(t*40.+vp.y*20.);gl_FragColor=vec4(bb(k)*k*2.2*flick,k);}'});
 const heatShell=new T.Mesh(bodyMesh.geometry,heatMat);heatShell.scale.setScalar(1.004);car.body.add(heatShell);
 st.r.localClippingEnabled=true;const clipP=new T.Plane(V(1,0,0),0);const shieldMat=D.phys(0xeeebe4,{roughness:.6,metalness:0,clearcoat:.2,clippingPlanes:[clipP]});const shield=new T.Mesh(bodyMesh.geometry,shieldMat);shield.scale.set(1.03,1.04,1.05);car.body.add(shield);
 const sheathMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{a:{value:0},t:{value:0},hue:{value:0}},
  vertexShader:'varying vec3 vp;varying vec3 vn;varying vec3 vv;void main(){vp=position;vn=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vv=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float a,t,hue;varying vec3 vp;varying vec3 vn;varying vec3 vv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float fr=pow(1.-abs(dot(vn,vv)),1.4);float front=smoothstep(-1.,1.,vp.x);float nz=n(vec2(vp.x*6.+t*30.,atan(vp.y,vp.z)*4.))*.6+.4;vec3 c=mix(vec3(1.,.5,.15),vec3(.75,.45,1.),hue);c=mix(c,vec3(1.),front*.6);gl_FragColor=vec4(c*(fr*1.4+front*.8)*nz*a*2.,1.);}'});
 const sheath=new T.Mesh(bodyMesh.geometry,sheathMat);sheath.scale.set(1.06,1.08,1.1);sheath.position.set(0,-.04,0);car.body.add(sheath);
 const vcMat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},a:{value:0}},
  vertexShader:'varying vec2 vu;varying vec3 vn;varying vec3 vv;void main(){vu=uv;vn=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vv=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float t,a;varying vec2 vu;varying vec3 vn;varying vec3 vv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float fr=pow(1.-abs(dot(vn,vv)),1.5);float edge=smoothstep(0.,.15,vu.y)*smoothstep(1.,.35,vu.y);float nz=n(vec2(vu.x*24.,vu.y*6.-t*14.))*.6+n(vec2(vu.x*60.,vu.y*18.-t*30.))*.4;gl_FragColor=vec4(vec3(1.),a*edge*(.25+.75*fr)*(.35+.9*nz));}'});
 const vcone=new T.Mesh(new T.CylinderGeometry(.98,1.22,1.0,64,8,true),vcMat);vcone.rotation.z=PI/2;vcone.position.set(-.2,.78,0);car.add(vcone);
 // bow shock / air wall in front of the car (the million-km/h moment)
 const bowMat=sheathMat.clone();bowMat.uniforms={a:{value:0},t:{value:0},hue:{value:0}};const bow=new T.Mesh(new T.SphereGeometry(1,64,40,0,2*PI,0,PI/2),bowMat);bow.rotation.z=-PI/2;bow.position.set(2.3,.8,0);bow.scale.set(1.6,2.2,1.6);car.add(bow);
 const flare=new T.Sprite(new T.SpriteMaterial({map:D.glowSprite('#ffffff'),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));flare.position.set(2.6,.8,0);car.add(flare);
 // debris: mirrors, wipers and some trim tear off
 const trimP=car.paint;const extra=[[0x1a1b20,[.6,.05,.4],[1.9,.42,0]],[0xf0f0f0,[.02,.12,.5],[2.11,.4,0]],[trimP,[.9,.03,.5],[1.4,.92,.35]],[0x1a1b20,[.4,.08,.1],[-.6,1.38,.7]]].map(([c,s,p])=>{const m=D.mesh(new T.BoxGeometry(...s),typeof c=='number'?D.std(c):c);m.position.set(...p);car.body.add(m);m.visible=false;return m});
 const DEB=[...car.mirrors,...car.wipers,...extra].map((m,i)=>({m,p0:m.position.clone(),r0:m.rotation.clone(),R:rng(i*31+7)}));DEB.forEach(d=>{d.r=[d.R(),d.R(),d.R(),d.R()]});
 // ---------- wind tunnel
 const flowMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},a:{value:1}},
  vertexShader:'varying float vu;varying float vs;void main(){vu=uv.x;vs=smoothstep(.95,1.75,position.y)*step(abs(position.x),2.3);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float t,a;varying float vu;varying float vs;void main(){float p=fract(vu*3.-t*.9);float pulse=smoothstep(.0,.08,p)*smoothstep(.35,.08,p);vec3 slow=vec3(.15,.45,1.),fast=vec3(1.,.55,.2);vec3 c=mix(slow,fast,clamp(vs,0.,1.));float fade=smoothstep(0.,.08,vu)*smoothstep(1.,.85,vu);gl_FragColor=vec4(c*(.25+1.6*pulse),a*fade);}'});
 {const R=rng(11);for(let k=0;k<110;k++){const z=(R()-.5)*1.9,y0=.15+R()*2.2;const vv=[];const N=160;for(let i=0;i<=N;i++){const x=lerp(7,-9,i/N);const zf=Math.abs(z)<.85?(1-.25*(Math.abs(z)/.85)**4):0;const top=zf*(x>2.1?D.CAR.top(2.1)*(1-ss((x-2.1)/1.1))+.25*(1-ss((x-2.1)/1.1)):x<-2.1?D.CAR.top(-2.1)*(1-ss((-2.1-x)/1.6)):D.CAR.top(x));const lift=Math.max(0,top+.06-y0);
   const wake=x<-2.1?Math.exp(-(-2.1-x)*.35)*.5*sin(x*2.2+k):0;const y=y0+lift+(x<-2.1?-.15*ss((-2.1-x)/3):0)+wake*.2;vv.push(V(x,Math.max(.05,y),z+(x<-2.1?wake*.3:0)))}
  tunnel.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(vv),220,.012,5,false),flowMat))}}
 const tunnelFloor=new T.Mesh(new T.PlaneGeometry(400,400),D.std(0x030304,{roughness:.35,metalness:0,envMapIntensity:0}));tunnelFloor.rotation.x=-PI/2;tunnelFloor.receiveShadow=true;tunnel.add(tunnelFloor);
 const rim1=new T.SpotLight(0x88b8ff,40,40,.6,.5);rim1.position.set(-6,6,-6);rim1.target.position.set(0,.8,0);const rim2=new T.SpotLight(0xffc890,30,40,.6,.5);rim2.position.set(6,5,6);rim2.target.position.set(0,.6,0);tunnel.add(rim1,rim1.target,rim2,rim2.target);
 // mannequin for the cockpit shot
 const manM=D.std(0x9aa1ab,{roughness:.6});const man=G(at(D.mesh(new T.SphereGeometry(.13,24,16),manM),-.25,1.12,.36),at(D.mesh(new T.CapsuleGeometry(.15,.38,6,12),manM),-.38,.78,.36,0,0,-.35),at(D.mesh(new T.CapsuleGeometry(.07,.38,4,8),manM),-.05,.66,.36,0,0,1.25),at(D.mesh(new T.CapsuleGeometry(.07,.32,4,8),manM),.05,.88,.36,0,0,1.0),at(D.mesh(new T.BoxGeometry(.5,.1,.5),D.std(0x22252b)),-.35,.5,.36),at(D.mesh(new T.BoxGeometry(.12,.7,.5),D.std(0x22252b)),-.62,.82,.36,0,0,-.3),at(D.mesh(new T.TorusGeometry(.17,.025,8,24),D.std(0x22252b)),.22,.95,.36,0,PI/2,0));car.add(man);man.visible=false;
 // ---------- space (1 unit = 127.4 km; Earth radius 50)
 const stars=D.starField();space.add(stars);const earth=await D.makeEarth(50);space.add(earth);const moon=D.makeMoon(13.6);space.add(moon);const sun=D.makeSun(40);space.add(sun);
 const sunL=new T.DirectionalLight(0xfff4e0,3.4);space.add(sunL,sunL.target);const amb=new T.AmbientLight(0x2a3a58,.6);space.add(amb);
 const spaceCar=D.makeCar();space.add(spaceCar);
 const lineTube=(pts,r,mat)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),Math.max(32,pts.length*2),r,8,false),mat);
 const orbitLines=G();space.add(orbitLines);const ringMat=new T.MeshBasicMaterial({color:0x8fb8ff,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false});
 // trajectories for the orbit diagram: thrown sideways from a mountain top at rising speeds
 const throwPath=(v)=>{const p=[];let x=0,y=52,vx=v,vy=0;for(let i=0;i<4000;i++){const r=Math.hypot(x,y);if(r<50.2&&i>2)break;const g=2500/(r*r);vx+=-g*x/r*.01;vy+=-g*y/r*.01;x+=vx*.01;y+=vy*.01;if(i%4==0)p.push(V(x,y,0));if(i>50&&Math.hypot(x,y-52)<1.2)break}return p};
 const paths=[3.5,5.2,6.4,6.94].map((v,i)=>{const m=new T.MeshBasicMaterial({color:[0xffb547,0xffd27a,0x9fd0ff,0x7ef0b0][i],transparent:true,opacity:1,blending:T.AdditiveBlending,depthWrite:false});const tb=lineTube(throwPath(v),.28,m);tb.geometry.setDrawRange(0,0);orbitLines.add(tb);return tb});
 const probe=G(at(D.mesh(new T.CylinderGeometry(1.2,1.2,.15,32),D.std(0xf4f4f4,{roughness:.6})),0,0,0,0,0,PI/2),at(D.mesh(new T.BoxGeometry(.9,.9,.9),D.phys(0xc8a040,{metalness:.8,roughness:.3})),-.7,0,0),at(D.mesh(new T.BoxGeometry(.05,1.8,.6),D.std(0x1a2a5a)),-.7,1.2,0),at(D.mesh(new T.BoxGeometry(.05,1.8,.6),D.std(0x1a2a5a)),-.7,-1.2,0));probe.scale.setScalar(3);space.add(probe);
 const planets=G();space.add(planets);[[7,0xc9b9a0,.5],[11,0xe8c890,.9],[15,0x6aa0ff,1],[22,0xe0704a,.7],[60,0xd8b890,3],[100,0xe8d8a0,2.6],[160,0x9fd8e8,1.8],[220,0x5a7ae8,1.8]].forEach(([r,c,s],i)=>{const ring=new T.Mesh(new T.TorusGeometry(r,.06+r*.002,6,180),ringMat);ring.rotation.x=PI/2;planets.add(ring);const p=new T.Mesh(new T.SphereGeometry(s,24,16),new T.MeshBasicMaterial({color:c}));p.position.set(cos(i*1.7)*r,0,sin(i*1.7)*r);planets.add(p)});
 const sunDot=new T.Sprite(new T.SpriteMaterial({map:D.glowSprite('#ffd27a'),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));sunDot.scale.set(16,16,1);planets.add(sunDot);
 const dot=new T.Sprite(new T.SpriteMaterial({map:D.glowSprite('#ffd9a0'),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));space.add(dot);
 const trail=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:D.canvasTex(256,16,(x)=>{const g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,'rgba(255,190,110,0)');g.addColorStop(1,'rgba(255,220,170,1)');x.fillStyle=g;x.fillRect(0,0,256,16)}),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));space.add(trail);
 function dotAt(a,b,p){const x=lerp(a[0],b[0],p),y=lerp(a[1],b[1],p),z=lerp(a[2],b[2],p);dot.visible=true;dot.position.set(x,y,z);dot.scale.setScalar(5);const L=Math.hypot(x-a[0],y-a[1]);trail.visible=L>.1;trail.scale.set(L,1.1,1);trail.position.set((a[0]+x)/2,(a[1]+y)/2,z);trail.rotation.set(0,0,Math.atan2(b[1]-a[1],b[0]-a[0]))}
 // ---------- the blast (units: metres; the car stood at the origin)
 const fbMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},heat:{value:1},a:{value:1}},
  vertexShader:'varying vec3 vp;varying vec3 vn;varying vec3 vv;uniform float t;float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){vp=position;vec3 q=position*(1.+.18*(n(position*2.5+t*.8)-.5));vn=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(q,1.);vv=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float t,heat,a;varying vec3 vp;varying vec3 vn;varying vec3 vv;float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){float g=n(vp*3.+vec3(0.,-t*.6,0.))*.55+n(vp*7.-t)*.3+n(vp*15.)*.15;float core=pow(max(dot(vn,vv),0.),1.2);float k=clamp(heat*(.45+.75*core)*(.6+.6*g),0.,1.6);vec3 hot=mix(vec3(.9,.25,.03),vec3(1.,.8,.4),clamp(k-.3,0.,1.));hot=mix(hot,vec3(1.,1.,.95),clamp(k-1.,0.,1.));vec3 smoke=vec3(.16,.13,.12)*(.6+.6*g);vec3 c=mix(smoke,hot*2.4,clamp(k*1.3-.2,0.,1.));gl_FragColor=vec4(c,a);}'});
 const fireball=new T.Mesh(new T.SphereGeometry(1,96,64),fbMat);blastG.add(fireball);const stem=new T.Mesh(new T.CylinderGeometry(.35,.6,1,48,8,true),fbMat);blastG.add(stem);const cap=new T.Mesh(new T.SphereGeometry(1,64,40),fbMat);blastG.add(cap);
 const ringMat2=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:0}},vertexShader:'varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float a;varying vec2 vu;void main(){float r=length(vu-.5)*2.;float band=smoothstep(.82,.97,r)*smoothstep(1.,.97,r);gl_FragColor=vec4(vec3(1.,.97,.92),band*a);}'});
 const shockRing=new T.Mesh(new T.PlaneGeometry(2,2),ringMat2);shockRing.rotation.x=-PI/2;shockRing.position.y=3;blastG.add(shockRing);
 const scorch=new T.Mesh(new T.CircleGeometry(1,96),new T.MeshBasicMaterial({map:D.canvasTex(512,512,(x)=>{const g=x.createRadialGradient(256,256,0,256,256,256);g.addColorStop(0,'rgba(20,14,10,.95)');g.addColorStop(.5,'rgba(60,40,28,.75)');g.addColorStop(.8,'rgba(150,120,95,.35)');g.addColorStop(1,'rgba(200,180,160,0)');x.fillStyle=g;x.fillRect(0,0,512,512)}),transparent:true,depthWrite:false}));scorch.rotation.x=-PI/2;scorch.position.y=4;scorch.material.polygonOffset=true;scorch.material.polygonOffsetFactor=-4;blastG.add(scorch);
 const bdust=particles(1400,{size:90,seed:9});blastG.add(bdust);const blight=new T.PointLight(0xffb070,0,0,1.4);blastG.add(blight);
 // ---------- rocket sled on rails
 {const railM=D.phys(0xb8bec8,{metalness:.9,roughness:.25});for(const z of[-.8,.8])sled.add(at(D.mesh(new T.BoxGeometry(4000,.18,.14),railM),0,.35,z));const sl=new T.InstancedMesh(new T.BoxGeometry(.3,.12,2.4),D.std(0x4a3a2c),500);const m=new T.Matrix4();for(let i=0;i<500;i++){m.makeTranslation(-2000+i*8,.12,0);sl.setMatrixAt(i,m)}sled.add(sl)}
 const sledBody=G(at(D.mesh(new T.ConeGeometry(.45,2.6,32),D.phys(0xe8e8ec,{metalness:.5,roughness:.3})),2.1,1.0,0,0,0,-PI/2),at(D.mesh(new T.CylinderGeometry(.45,.5,3.4,32),D.phys(0xd8dce4,{metalness:.5,roughness:.3})),-.6,1.0,0,0,0,PI/2),at(D.mesh(new T.BoxGeometry(4,.25,1.9),D.std(0x2a2d34)),-.4,.55,0),...[-1,1].map(s=>at(D.mesh(new T.BoxGeometry(.6,1.0,.06),D.std(0xc4162a)),-2.0,1.6,s*.2,0,0,0)));sled.add(sledBody);
 const flameMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0}},vertexShader:'varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t;varying vec2 vu;void main(){float k=vu.y;float fl=.8+.2*sin(t*60.+vu.x*20.);gl_FragColor=vec4(mix(vec3(1.,.4,.1),vec3(.9,.95,1.),k)*k*fl*1.8,k);}'});
 const flame=new T.Mesh(new T.ConeGeometry(.45,6,32,1,true),flameMat);flame.rotation.z=PI/2;flame.position.set(-5.3,1.0,0);sledBody.add(flame);
 // ---------- a small desert town beside the road (for the sonic boom)
 const glassM=D.phys(0x9fc8e0,{roughness:.05,metalness:.2,transparent:true,opacity:.75});const panes=[];
 {const R=rng(4);for(let i=0;i<14;i++){const s=i%2?1:-1,x=-60+i*9+R()*3,z=s*(12+R()*6),w=6+R()*3,h=3.2+R()*1.5,d=6+R()*2;const c=[0xe9d6b8,0xd8c0a0,0xf0e0c8,0xc9b08a][i%4];const hz=G(at(D.mesh(new T.BoxGeometry(w,h,d),D.std(c,{roughness:.9})),0,h/2,0),at(D.mesh(new T.BoxGeometry(w+.6,.4,d+.6),D.std(0x8a5a3a)),0,h+.2,0));
  for(const px of[-w/4,w/4]){const p=D.mesh(new T.BoxGeometry(1.4,1.1,.06),glassM);p.position.set(px,h*.55,-s*(d/2+.04));hz.add(p);panes.push({p,hz,base:p.position.clone()})}hz.position.set(x,0,z);town.add(hz)}}
 const shards=particles(800,{size:.25,seed:12,blend:T.AdditiveBlending});town.add(shards);
 const bcMat=vcMat.clone();bcMat.uniforms={t:{value:0},a:{value:0}};const bcone=new T.Mesh(new T.CylinderGeometry(.3,16,28,64,4,true),bcMat);bcone.rotation.z=PI/2;town.add(bcone);
 // ---------- ambient life: floating dust motes near the camera and clouds drifting across the sky
 const motes=particles(500,{size:.06,seed:21,blend:T.AdditiveBlending});salt.add(motes);
 function motesAt(t){const c=st.cam.position;motes.set((i,[a,b,c_,d,e])=>{const R=2+a*14;const x=c.x+((b*60+t*(.3+.4*d))%60)-30,y=Math.max(.05,c.y-2+c_*6+.3*sin(t*.7+i)),z=c.z+(e-.5)*40;return[[x,y,z],[1,.95,.85,.35+.4*sin(t*2+i)**2]]});motes.material.size=.05}
 const cloudTex=D.canvasTex(512,256,(x)=>{const r=rng(3);for(let i=0;i<40;i++){const cx=80+r()*350,cy=110+r()*60,rr=30+r()*60;const g=x.createRadialGradient(cx,cy,0,cx,cy,rr);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,512,256)}});
 const clouds=G();salt.add(clouds);for(let i=0;i<14;i++){const r=rng(i*5+2);const m=new T.Sprite(new T.SpriteMaterial({map:cloudTex,transparent:true,depthWrite:false,fog:false,opacity:.55+.3*r(),color:new T.Color(1,.93,.88)}));const a=r()*2*PI,d=2600+r()*1400;m.position.set(cos(a)*d,500+r()*700,sin(a)*d);m.scale.set(1400+r()*1000,500+r()*300,1);m.userData.a=a;m.userData.d=d;m.userData.s=(r()-.5)*.004;clouds.add(m)}
 function cloudsAt(t){for(const m of clouds.children){const a=m.userData.a+t*m.userData.s;m.position.x=cos(a)*m.userData.d;m.position.z=sin(a)*m.userData.d}}
 // ---------- camera rigs: every few seconds a new moving angle, plus a handheld drift on everything
 const R3=(p,q,f)=>[p,q,f];
 const HOT=[l=>R3([4.8,.9,4.4+l*.05],[.6,.7,0],30),l=>R3([6.8,.45,-1.6+l*.18],[0,.8,0],32),l=>R3([-5.5,1.0,3.2-l*.1],[-.5,.8,0],32),l=>R3([lerp(-3,3,l/6),3.0,5.6],[0,.7,0],32)];
 const CAMS={
  salt_dawn:[l=>R3([lerp(-16,-10.5,l/6),lerp(1.2,1.8,l/6),lerp(9,6.8,l/6)],[0,.8,0],26),l=>R3([lerp(6.5,4,l/6),lerp(5,1.3,l/6),lerp(-9,-6,l/6)],[0,.7,0],30),l=>R3([lerp(-3.5,3,l/6),.65,3.3],[lerp(-1.2,1.2,l/6),.7,0],34)],
  salt_dawn_wide:[l=>R3([lerp(-34,-27,l/6),lerp(3,3.8,l/6),lerp(18,14.5,l/6)],[0,1.2,0],28),l=>R3([lerp(10,14,l/6),lerp(8,4,l/6),lerp(-20,-16,l/6)],[0,1,0],32)],
  salt_orbit:[l=>{const a=-.9+l*.14;return R3([cos(a)*7.2,1.25+.2*sin(l*.3),sin(a)*7.2],[0,.75,0],30)},l=>{const a=2+l*.12;return R3([cos(a)*5,.45,sin(a)*5],[0,.6,0],32)}],
  salt_side:[l=>R3([lerp(-2.5,2.5,l/6),1.1,9.5-l*.2],[0,.85,0],28),l=>R3([lerp(8.5,5.8,l/6),1.0,lerp(5.2,3.7,l/6)],[0,.75,0],30),l=>{const a=.6+l*.1;return R3([cos(a)*5,6.5-l*.2,sin(a)*5],[0,.5,0],34)}],
  salt_aerial:[l=>R3([lerp(-24,-14,l/6),lerp(16,11,l/6),14],[4,0,0],40),l=>R3([lerp(-10,4,l/6),5,-12],[2,.5,0],38)],
  salt_track:[l=>R3([1.5+sin(l*.4)*.6,.85,5.6],[.2,.7,0],30),l=>R3([6.5,.55,1.6+l*.12],[0,.7,0],30),l=>R3([-6.5,1.2,2.2-l*.15],[0,.7,0],32),l=>R3([2.6,.32,2.3],[1.3,.36,.8],32)],
  salt_low:[l=>R3([5.5,.35,2.4-l*.1],[0,.6,0],32),l=>R3([lerp(-2,1.5,l/6),.4,4.2],[0,.6,0],30),l=>R3([-5,.3,-2.6+l*.1],[0,.7,0],32)],
  tyre_close:[l=>R3([2.6,.45,2.5],[1.3,.36,.8],30),l=>R3([3.4,.28,1.0+l*.05],[1.3,.36,.8],30)],
  vapor_cone:[l=>{const a=.55+l*.06;return R3([cos(a)*7.5,1.0,sin(a)*7.5],[-1,.8,0],32)},l=>R3([lerp(-2.5,1,l/6),.9,5.5],[-.5,.8,0],30),l=>R3([7,.5,1.8+l*.1],[-.5,.8,0],30)],
  boom_town:[l=>null,l=>{const cx=car.position.x;return R3([cx+13,1.3,3-l*.2],[cx-6,2.2,0],38)},l=>{const cx=car.position.x;return R3([cx-16,1.4,1.5],[cx+4,1.6,0],40)}],
  salt_aerial_boom:[l=>R3([-30,34,26],[-18,0,0],38),l=>R3([-14,1.2,7+l*.3],[-6,.6,0],34)],
  debris:[l=>R3([-6.5,1.4,4.2],[-1.5,.8,0],34),l=>R3([-3,.5,-4.5],[-6,1,0],36)],
  salt_track_hot:HOT,heat_gauge:HOT,melt:[l=>{const a=.4+l*.05;return R3([cos(a)*7,1.1,sin(a)*7],[-.6,.8,0],32)},...HOT.slice(1)],shield:[l=>{const a=.9+l*.05;return R3([cos(a)*8,1.4,sin(a)*8],[0,.8,0],30)},HOT[1],HOT[3]],plasma_sheath:[l=>R3([6,1.2,5-l*.1],[0,.8,0],30),HOT[2],HOT[1]],
  cockpit:[l=>R3([0,1.0,4.6-l*.12],[-.1,.85,0],34),l=>R3([1.7,1.05,2.4],[-.25,1.0,.36],38)],
  airflow:[l=>{const a=-.55+l*.06;return R3([cos(a)*8.5,2.0,sin(a)*8.5+.5],[-.4,.8,0],32)},l=>R3([lerp(9,6,l/6),.6,1.2],[0,.8,0],32),l=>R3([-5,3.5,4-l*.2],[1,.6,0],34)],
  blast:[l=>R3([-1500+l*12,35,850-l*6],[0,170,0],34),l=>R3([-700,6,1500-l*10],[0,230,0],46),l=>R3([-2600,500+l*10,1200],[0,150,0],34)],
 };
 const SEG=5.6;let shk=0;
 function rig(sh,u,t){const L=CAMS[sh.scene];if(!L)return;const k=Math.floor(u/SEG);const c=L[k%L.length](u-k*SEG);if(c)st.look(c[0],c[1],c[2])}
 function hand(t){const c=st.cam,d=c.position.length()>1e4?0:1;const amp=.005*Math.min(60,c.position.distanceTo(st._tg||V()));c.position.x+=amp*(sin(t*.9)+.5*sin(t*2.3+1));c.position.y+=amp*(sin(t*.7+2)+.5*sin(t*1.9));c.rotation.z+=.003*sin(t*.5)}
 // =============== speed of the car in each shot (km/h)
 const SP={s100:[100,100],lift1:[300,330],tyre1:[280,330],mach1:[800,1235],mach3:[1300,1500],mach4:[1235,1260],mach5:[1300,1700],mach6:[1300,1300],heat1:[2000,3000],heat2:[1235,6000],heat3:[6000,6500],heat4:[6500,8000],heat5:[9000,12000],ground2:[1e6,1e6],ground3:[1e6,1e6],ground4:[1e6,1e6]};
 const kmh=(sh,t)=>{const r=SP[sh.id]||[0,0];return lerp(r[0],r[1],ss((t-sh.start)/dur(sh)))};
 // =============== per-frame reset
 const setWorld=(w)=>{salt.visible=w=='salt'||w=='blast';car.visible=w=='salt'||w=='tunnel';tunnel.visible=w=='tunnel';fx.visible=w=='salt';space.visible=w=='space';blastG.visible=w=='blast';sled.visible=false;town.visible=false;
  st.s.background=w=='tunnel'?new T.Color(0x020305):w=='space'?new T.Color(0x000000):w=='none'?new T.Color(0):null;st.s.fog=w=='salt'?new T.Fog(0xe7c8a8,350,5200):w=='blast'?new T.Fog(0xe7c8a8,2500,45000):w=='tunnel'?new T.Fog(0x020305,10,30):null;
  st.r.toneMappingExposure=w=='tunnel'?1.0:w=='space'?1.0:.8;st.s.environmentIntensity=w=='tunnel'?.25:w=='space'?.15:.9;st.grade.vig=1;st.bloom.strength=.3;st.bloom.threshold=.96;
  vcMat.uniforms.a.value=0;heatMat.uniforms.heat.value=0;sheathMat.uniforms.a.value=0;bowMat.uniforms.a.value=0;flare.visible=false;shield.visible=false;sheath.visible=true;bow.visible=true;man.visible=false;
  streak(0,0,0);dust.off();sparks.off();shards.off();sparks.position.set(0,0,0);car.position.set(0,0,0);car.rotation.set(0,0,0);car.scale.setScalar(1);car.body.rotation.set(0,0,0);car.body.position.set(0,0,0);car.body.scale.set(1,1,1);car.body.visible=true;
  for(const w of car.wheels){w.visible=true;w.scale.setScalar(1)}for(const d of DEB){d.m.position.copy(d.p0);d.m.rotation.copy(d.r0);d.m.visible=!extra.includes(d.m)}car.paint.color.set(0xa3121b);car.glass.opacity=1;car.glass.transparent=false;
  for(const p of panes){p.p.visible=true}salt.sun.intensity=4.2;salt.hemi.intensity=.35;salt.sky.material.uniforms.br.value=1;salt.place(0,0);salt.scroll(0);salt.mt.visible=true;if(road)road.visible=false;dot.visible=false;trail.visible=false};
 let road=null;
 const drive=(sh,t,cap=90)=>{const v=kmh(sh,t)/3.6;const u=t-sh.start;salt.scroll(u*Math.min(v,cap));car.roll(u*Math.min(v,cap*3));return v};
 const debrisAt=(t0,t)=>{for(const d of DEB){const[a,b,c,e]=d.r;const td=t0+a*1.8;if(t<td){if(extra.includes(d.m))d.m.visible=true;continue}const q=t-td;d.m.visible=true;d.m.position.set(d.p0.x-.5*90*q*q,d.p0.y+q*(2+3*b)-4*q*q,d.p0.z+(d.p0.z>=0?1:-1)*q*(1+2*c));d.m.rotation.set(q*(9+10*a),q*(6+9*b),q*(12+8*c));if(d.m.position.x<-60)d.m.visible=false}};
 const look=(...a)=>{st._tg=V(...a[1]);st.look(...a)};
 st.look0=st.look.bind(st);st.look=(p,q,f,r)=>{st._tg=V(...q);st.look0(p,q,f,r)};st.shake0=st.shake.bind(st);st.shake=(a,t)=>{shk=Math.max(shk,a)};
 function spaceSet({sun:sd=V(1,.25,.6),earthOn=true}={}){earth.visible=earthOn;moon.visible=false;sun.visible=false;probe.visible=false;spaceCar.visible=false;planets.visible=false;orbitLines.visible=true;paths.forEach(p=>p.visible=false);const d=sd.clone().normalize();sunL.position.copy(d).multiplyScalar(500);sunL.target.position.set(0,0,0);earth.atm.material.uniforms.sd.value.copy(d);stars.rotation.set(0,0,0);earth.position.set(0,0,0);earth.rotation.x=0;orbitLines.position.z=0}
 // =============== scenes: (sh, t, u) -> sets the camera and everything in view
 const scenes={
  salt_dawn(sh,t,u){setWorld('salt');const a=ss(u/dur(sh));look([lerp(-16,-12,a),lerp(1.2,1.6,a),lerp(9,7.5,a)],[0,.8,0],26)},
  salt_dawn_wide(sh,t,u){setWorld('salt');const a=ss(u/dur(sh));look([lerp(-34,-28,a),lerp(3,3.6,a),lerp(18,15,a)],[0,1.2,0],28)},
  salt_orbit(sh,t,u){setWorld('salt');const a=-.9+u*.07;look([cos(a)*7.2,1.25+.2*sin(u*.2),sin(a)*7.2],[0,.75,0],30)},
  title(sh,t,u){setWorld('salt');const a=1.1+u*.07;look([cos(a)*13,2.2,sin(a)*13],[0,1.3,0],30);st.grade.fade=.2},
  salt_side(sh,t,u){setWorld('salt');look([0,1.1,9.5-u*.08],[0,.85,0],28)},
  salt_aerial(sh,t,u){setWorld('salt');const a=ss(u/dur(sh));if(!road){road=new T.Mesh(new T.PlaneGeometry(6000,.3),new T.MeshBasicMaterial({color:0x5a4a3a,transparent:true,opacity:.55}));road.rotation.x=-PI/2;road.position.y=.02;salt.add(road)}road.visible=true;look([lerp(-24,-14,a),lerp(16,11,a),14],[4,0,0],40)},
  salt_track(sh,t,u){setWorld('salt');const v=drive(sh,t);const kv=cl(v/300);dustAt(t,.35+.5*kv,v*.15+8,.6+kv);streak(t,cl((v-80)/600),2+v*.02);look([1.5+sin(u*.4)*.6,.85,5.6],[.2,.7,0],30);st.shake(.004+.02*cl(v/400),t)},
  salt_low(sh,t,u){setWorld('salt');const v=drive(sh,t);dustAt(t,.8,v*.15+8,1.3);streak(t,.5,6);car.body.rotation.z=.03*ss(u/3);car.body.position.y=.04*ss(u/3);look([5.5,.35,2.4],[0,.6,0],32);st.shake(.02,t)},
  tyre_close(sh,t,u){setWorld('salt');const v=drive(sh,t);dustAt(t,.8,v*.15+8,1);const k=ss((u-dur(sh)*.55)/(dur(sh)*.3));const w=car.wheels[0];const b=1+.12*k+.02*k*sin(t*90);w.scale.set(b,b,1-.15*k);look([2.6,.45,2.5],[1.3,.36,.8],30);st.shake(.006+.01*k,t)},
  airflow(sh,t,u){setWorld('tunnel');flowMat.uniforms.t.value=t;car.roll(0);const a=-.55+u*.035;look([cos(a)*8.5,2.0,sin(a)*8.5+.5],[-.4,.8,0],32)},
  vapor_cone(sh,t,u){setWorld('salt');drive(sh,t);dustAt(t,1,60,2.2);streak(t,1,12);vcMat.uniforms.t.value=t;vcMat.uniforms.a.value=.55*ss(u/.6)*(.8+.2*sin(t*23));const a=.55+u*.03;look([cos(a)*7.5,1.0,sin(a)*7.5],[-1,.8,0],32);st.shake(.03,t)},
  salt_aerial_boom(sh,t,u){setWorld('salt');drive(sh,t);streak(t,1,12);dust.material.size=3;dust.set((i,[a,b,c,d,e])=>{const life=3,age=(t*.6+b*life)%life,k=age/life;const s=i%2?1:-1;const bk=age*40+a*4;return[[-3-bk,.2+age*(.5+d*1.2),s*(bk*.42+(c-.5)*2)],[.96,.92,.86,(1-k)*.8]]});look([-30,34,26],[-18,0,0],38)},
  debris(sh,t,u){setWorld('salt');drive(sh,t);dustAt(t,1,60,2);streak(t,1,12);debrisAt(sh.start+.6,t);look([-6.5,1.4,4.2],[-1.5,.8,0],34);st.shake(.03,t)},
  boom_town(sh,t,u){setWorld('salt');town.visible=true;fx.visible=true;const cx=-66+u*5.2;car.position.x=cx;car.roll(u*40);streak(t,1,10);
   bcone.visible=true;bcone.position.set(cx-14,.6,0);bcMat.uniforms.t.value=t;bcMat.uniforms.a.value=.22;
   const tb=[];for(const p of panes){const wx=p.hz.position.x+p.base.x;const reach=cx-wx-Math.abs(p.hz.position.z)*1.2;p.p.visible=reach<0;if(reach>=0)tb.push([wx,p.base.y,p.hz.position.z+p.base.z,reach/5.2,p.hz.position.z])}
   if(tb.length)shards.set((i,[a,b,c,d,e])=>{const w=tb[i%tb.length];const q=w[3];if(q>3)return null;const s=w[2]>0?-1:1;const roof=i%3==0;
    if(roof)return[[w[0]+(a-.5)*6,4.6+q*(1+d*2),w[4]+(b-.5)*5],[.9,.85,.75,.5*(1-q/3)]];return[[w[0]+(a-.5)*1.4+(c-.5)*q*5,w[1]+(b-.5)*1+q*(2+d*3)-9*q*q,w[2]+s*q*(3+6*e)],[.85,.95,1,1-q/3]]});
   shards.material.size=.35;st.look([cx-10,14,36],[cx-3,2,0],34)},
  salt_track_hot(sh,t,u){setWorld('salt');drive(sh,t);dustAt(t,1,60,2);streak(t,1,12);heatMat.uniforms.heat.value=.25+.35*ss(u/dur(sh));heatMat.uniforms.t.value=t;look([4.8,.9,4.4],[.6,.7,0],30);st.shake(.03,t)},
  heat_gauge(sh,t,u){setWorld('salt');drive(sh,t);dustAt(t,1,60,2);streak(t,1,12);const p=u/dur(sh);heatMat.uniforms.heat.value=p<.3?.2:p<.6?.5:.85;heatMat.uniforms.t.value=t;look([3.8,.9,5.6],[-.4,.8,0],30);st.shake(.02,t)},
  melt(sh,t,u){setWorld('salt');drive(sh,t);dustAt(t,1,60,2);streak(t,1,12);const k=ss(u/4);heatMat.uniforms.heat.value=.6+.35*k;heatMat.uniforms.t.value=t;sparksAt(t,k,{len:18});car.body.scale.set(1,1-.06*k,1);car.paint.color.lerp(new T.Color(0x3a0a06),k*.7);debrisAt(sh.start+2,t);const a=.4+u*.02;look([cos(a)*7,1.1,sin(a)*7],[-.6,.8,0],32);st.bloom.strength=.45;st.bloom.threshold=.88;st.shake(.03,t)},
  shield(sh,t,u){setWorld('salt');drive(sh,t);dustAt(t,1,60,2);streak(t,1,12);shield.visible=true;const k=ss(u/1.5);clipP.constant=-lerp(2.3,-.2,k);const a=.9+u*.03;look([cos(a)*8,1.4,sin(a)*8],[0,.8,0],30);st.shake(.02,t)},
  plasma_sheath(sh,t,u){setWorld('salt');drive(sh,t);streak(t,1,14);shield.visible=true;clipP.constant=.2;sheathMat.uniforms.a.value=.35+.08*sin(t*9);sheathMat.uniforms.t.value=t;sheathMat.uniforms.hue.value=.8;salt.sun.intensity=2.5;look([6,1.2,5],[0,.8,0],30);st.bloom.strength=.45;st.bloom.threshold=.85;st.shake(.03,t)},
  cockpit(sh,t,u){setWorld('salt');car.glass.transparent=true;car.glass.opacity=.18;man.visible=true;const p=ss(u/dur(sh));man.position.x=-.08*p;man.scale.set(1-.08*p,1,1);look([0,1.0,4.6],[-.1,.85,0],34);st.shake(.01*p,t)},
  rocket_sled(sh,t,u){setWorld('salt');car.visible=false;sled.visible=true;const x=-120+u*200;sledBody.position.set(x,0,0);flameMat.uniforms.t.value=t;sparks.position.set(x,0,0);sparksAt(t,1,{from:[-2,.4],len:30});look([x+12,2.2,10],[x,1,0],34);st.shake(.04,t);st.bloom.strength=.6;st.bloom.threshold=.8},
  rocket_sled_close(sh,t,u){setWorld('salt');car.visible=false;sled.visible=true;sledBody.position.set(0,0,0);flameMat.uniforms.t.value=t;sparksAt(t,1,{from:[1.2,.35],len:40});look([5.5,1.3,2.6],[1.2,1.0,0],30);st.shake(.03,t);st.bloom.strength=.6;st.bloom.threshold=.8},
  slowmo_approach(sh,t,u){setWorld('salt');const p=ss(u/dur(sh));car.position.x=lerp(-8,4,p);car.roll(p*3);bow.visible=false;bowMat.uniforms.t.value=t*.05;flare.visible=true;flare.material.opacity=.15+.4*p;flare.scale.setScalar(1+2.5*p);salt.sun.intensity=4.2*(1-.4*p);look([6,.7,6.5],[car.position.x,.8,0],30);st.bloom.strength=.4+.3*p;st.bloom.threshold=.88},
  air_wall(sh,t,u){setWorld('salt');const p=ss(u/dur(sh));car.position.x=4+p*1.5;bowMat.uniforms.a.value=.3+.15*p;bowMat.uniforms.t.value=t*.05;flare.visible=true;flare.material.opacity=.7;flare.scale.setScalar(3+2*p);salt.sun.intensity=1.5;salt.sky.material.uniforms.br.value=.45;heatMat.uniforms.heat.value=.5+.5*p;heatMat.uniforms.t.value=t;look([7.5,1.1,5.5],[car.position.x+.5,.8,0],30);st.bloom.strength=.6;st.bloom.threshold=.85;st.shake(.01,t)},
  breakup(sh,t,u){setWorld('salt');const p=ss(u/(dur(sh)*.6));car.position.x=5.5;car.body.scale.set(1-.75*p,1-.2*p,1+.3*p);for(const w of car.wheels)w.visible=p<.5;heatMat.uniforms.heat.value=1.2;heatMat.uniforms.t.value=t;bowMat.uniforms.a.value=.45;const ue=dur(sh)*.6,fo=cl(1-(u-ue)/2.5);flare.visible=true;flare.material.opacity=.8*fo;flare.scale.setScalar(4+20*p*p);car.body.visible=p<.95;
   sparks.position.set(5.5,0,0);sparksAt(t,1,{from:[2,.8],len:30*(1+p*3)});salt.sky.material.uniforms.br.value=.45;look([7.5,1.1,5.5],[6,.8,0],30);st.bloom.strength=.7;st.bloom.threshold=.8;const uf=dur(sh)*.42;if(u>uf)st._fl=Math.exp(-(u-uf)*1.6);if(u>ue){sparks.off();st.bloom.strength=.3+.4*fo;salt.sky.material.uniforms.br.value=lerp(1,.45,fo)}},
  flash(sh,t,u){blast(sh,t,u+.15,'near')},blast(sh,t,u){blast(sh,t,u,'near')},blast_far(sh,t,u){blast(sh,t,u,'far')},aftermath(sh,t,u){blast(sh,t,u+30,'aerial')},
  earth_road(sh,t,u){const p=u/dur(sh);if(p<.45){setWorld('salt');const k=ss(p/.45);look([0,lerp(3,2500,k**2.2),lerp(10,800,k)],[0,0,0],lerp(30,60,k));st._fl=ss((p-.38)/.07)}else{setWorld('space');spaceSet();const k=ss((p-.45)/.55);earth.rotation.y=-1.75+u*.01;look([0,lerp(52,95,k),lerp(30,160,k)],[0,lerp(48,30,k),0],40);st._fl=1-ss((p-.45)/.07)}},
  orbit_diagram(sh,t,u){setWorld('space');spaceSet();orbitLines.position.z=50.5;earth.rotation.y=u*.01;look([0,6,205],[0,2,0],40);const p=u/dur(sh);paths.forEach((tb,i)=>{const s=ss((p-i*.2)/.28);tb.geometry.setDrawRange(0,Math.floor(tb.geometry.index.count*s/6)*6);tb.visible=true})},
  orbit_car(sh,t,u){setWorld('space');spaceSet({sun:V(-.6,.5,.8)});earth.rotation.set(PI/2,1.2+u*.004,0);earth.clouds.rotation.y=u*.002;spaceCar.visible=true;const s=.03;spaceCar.scale.setScalar(s);spaceCar.position.set(0,53,0);spaceCar.rotation.set(0,u*.01,0);const L=4.2*s;look([-2.2*L,53+1.1*L,3.2*L],[2*L,52.2,-3],40)},
  escape(sh,t,u){setWorld('space');spaceSet();const p=ss(u/dur(sh));earth.rotation.y=.4+u*.01;spaceCar.visible=true;spaceCar.scale.setScalar(.1);const d=lerp(56,300,p**1.6);const a=.5+p*.4;const P=V(cos(a)*d,6+p*30,sin(a)*d);spaceCar.position.copy(P);spaceCar.lookAt(0,0,0);spaceCar.rotateY(PI/2);const c=P.clone().multiplyScalar(1+1.6/d).add(V(0,.45,0)).add(V(-sin(a),0,cos(a)).multiplyScalar(.7));look([c.x,c.y,c.z],[0,0,0],45)},
  space_sun(sh,t,u){setWorld('space');spaceSet({earthOn:false});sun.visible=true;sun.position.set(0,0,0);sun.mat.uniforms.t.value=t;probe.visible=true;const p=u/dur(sh);probe.scale.setScalar(5);probe.position.set(lerp(-60,20,p),lerp(40,24,p),110);probe.rotation.set(.3,-.6+p*.4,0);sunL.position.set(0,0,0);sunL.target.position.copy(probe.position);st.r.toneMappingExposure=.7;look([-10,30,200],[-10,18,0],42);st.bloom.strength=.45;st.bloom.threshold=.9},
  space_cruise(sh,t,u){setWorld('space');spaceSet({earthOn:false});spaceCar.visible=true;spaceCar.position.set(0,0,0);spaceCar.scale.setScalar(1);spaceCar.rotation.set(0,0,0);sunL.position.set(300,200,400);const a=u*.05;look([cos(a+2.4)*7,1.4,sin(a+2.4)*7],[0,.7,0],32);stars.rotation.y=u*.002},
  earth_cross(sh,t,u){setWorld('space');spaceSet({sun:V(.4,.3,1)});earth.rotation.y=-1.6+u*.004;look([0,0,175],[0,0,0],40);dotAt([-62,8,52],[62,8,52],cl(u/(dur(sh)*.75)))},
  moon(sh,t,u){setWorld('space');spaceSet({earthOn:false,sun:V(-1,.2,.6)});moon.visible=true;moon.position.set(0,0,0);moon.rotation.y=u*.01;look([0,4,40],[0,0,0],40);dotAt([-30,-8,16],[30,10,16],cl(u/(dur(sh)*.8)))},
  stars(sh,t,u){setWorld('space');spaceSet({earthOn:false});planets.visible=true;const p=ss(u/dur(sh));look([0,lerp(60,700,p**1.5),lerp(120,950,p**1.5)],[0,0,0],45);stars.rotation.y=p*.3},
 };
 function blast(sh,t,u,view){setWorld('blast');car.visible=false;const q=Math.max(0,u-.3);// seconds since detonation
  const R=Math.min(180,190*(1-Math.exp(-q*3.2))+q*4),rise=Math.max(0,q-1.2)*22;const heat=Math.max(.05,1.5*Math.exp(-q*.35));fbMat.uniforms.t.value=t;fbMat.uniforms.heat.value=heat;
  fireball.scale.setScalar(Math.max(.01,R));fireball.position.set(0,Math.max(R*.75,rise+R*.6),0);cap.visible=q>2;cap.scale.set(R*1.3,R*.7,R*1.3);cap.position.set(0,fireball.position.y+R*.2,0);stem.visible=q>1.6;const sh_=Math.max(1,fireball.position.y-R*.4);stem.scale.set(R*.5,sh_,R*.5);stem.position.y=sh_/2;fireball.visible=true;
  const rr=Math.max(1,q*900);shockRing.scale.setScalar(rr);ringMat2.uniforms.a.value=q>0?Math.exp(-q*.25)*.85:0;scorch.scale.setScalar(Math.min(700,40+q*300));blight.intensity=q>0?3e6*Math.exp(-q*.9):0;blight.position.set(0,R,0);
  bdust.set((i,[a,b,c,d,e,f])=>{const ang=a*2*PI;const kind=i%3;if(kind<2){const r=Math.min(q*(260+140*b),2200+400*b)*(.6+.4*c);if(r<5)return null;return[[cos(ang)*r,10+d*90*(1-Math.exp(-q*.4))+e*40,sin(ang)*r],[.82,.74,.64,.55*cl(q/.5)*cl(1-(q-20)/40)]]}
   const y=Math.min(fireball.position.y,q*30+b*60);const r=(.2+.8*c)*R*.6;return[[cos(ang)*r,y*(.3+.7*d),sin(ang)*r],[.45,.36,.3,.6*cl((q-1)/2)]]});bdust.material.size=view=='far'?160:110;
  st.bloom.strength=.6;st.bloom.threshold=.85;
  if(view=='near'){look([-1500,35,850],[0,170,0],34);st._fl=q<.4?1-q/.4:0;st.shake(q>2.4&&q<3.6?8*(1-(q-2.4)/1.2):0,t)}
  else if(view=='far'){look([-9000,25,3000],[0,600,0],30);st._fl=q<.25?.7-q*2.8:0;if(q>27&&q<29)st.shake(6*(1-(q-27)/2),t)}
  else{const a=-.9+(u-30)*.02;salt.mt.visible=false;look([cos(a)*1900,700,sin(a)*1900],[0,320,0],50);fireball.visible=false;ringMat2.uniforms.a.value=0;blight.intensity=0;scorch.scale.setScalar(750);fbMat.uniforms.heat.value=.02;cap.visible=true;stem.visible=true;cap.position.x=stem.position.x=(u-30)*6;bdust.material.size=160}}
 // =============== 2D motion graphics
 const W=st.W,H=st.H;const X=()=>st.x;
 const axis=(x0,y0,w,h,xl,yl)=>{const x=X();x.save();x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.moveTo(x0,y0-h);x.lineTo(x0,y0);x.lineTo(x0+w,y0);x.stroke();x.restore();txt(x,xl,x0+w,y0+60,{size:28,w:600,align:'right',color:'#cfd8e6'});txt(x,yl,x0,y0-h-36,{size:28,w:600,align:'left',color:'#cfd8e6'})};
 const gfx={
  graph_power(sh,t,u){const p=u/dur(sh);const x0=260,y0=880,w=1400,h=640;axis(x0,y0,w,h,'SPEED (KM/H)','POWER NEEDED JUST TO PUSH THROUGH THE AIR (HP)');const x=X();const P=v=>11.6*(v/100)**3;const sx=v=>x0+v/500*w,sy=hp=>y0-hp/1500*h;
   for(const v of[100,200,300,400,500])txt(x,String(v),sx(v),y0+28,{size:24,w:500,color:'#9aa7ba'});for(const hp of[500,1000,1500])txt(x,String(hp),x0-20,sy(hp),{size:24,w:500,align:'right',color:'#9aa7ba'});
   const vmax=500*ss(p/.7);x.save();x.strokeStyle='#ffb547';x.lineWidth=7;x.shadowColor='#ffb547';x.shadowBlur=20;x.beginPath();for(let v=0;v<=vmax;v+=2)x.lineTo(sx(v),Math.max(y0-h-40,sy(P(v))));x.stroke();x.restore();
   [[100,'12 HP'],[300,'314 HP'],[400,'744 HP']].forEach(([v,l])=>{if(vmax<v)return;const a=ss((vmax-v)/40);const X_=sx(v),Y=sy(P(v));x.save();x.globalAlpha=a;x.fillStyle='#fff';x.beginPath();x.arc(X_,Y,10,0,7);x.fill();x.restore();txt(x,l,X_-20,Y-40,{size:40,w:800,a,align:'right'})});
   const k=ss((p-.75)/.1);txt(x,'FASTEST CARS TODAY',sx(480),y0-h-60,{size:26,w:700,color:'#9fc6ff',a:k});x.save();x.globalAlpha=k;x.setLineDash([10,10]);x.strokeStyle='#9fc6ff';x.lineWidth=2;x.beginPath();x.moveTo(sx(480),y0);x.lineTo(sx(480),y0-h-30);x.stroke();x.restore()},
  soundwaves(sh,t,u){const x=X(),D_=dur(sh);const c=230;const Mof=tk=>{const pk=tk/D_;return pk<.75?lerp(.3,1.0,ss(pk/.75)):lerp(1,1.6,ss((pk-.75)/.25))};
   const n=Math.floor(u/.12);let pos=0;const P=[];for(let k=0;k<=n;k++){P.push(pos);pos+=Mof(k*.12)*c*.12}pos+=Mof(u)*c*(u-n*.12);const cx=W*.62,shift=pos-cx;
   x.save();for(let k=Math.max(0,n-70);k<=n;k++){const age=u-k*.12;const r=age*c;x.strokeStyle=`rgba(140,190,255,${cl(.9-age*.22)})`;x.lineWidth=3;x.beginPath();x.arc(P[k]-shift,H/2,r,0,7);x.stroke()}x.restore();
   x.save();x.fillStyle='#e8281c';x.shadowColor='#ff6a40';x.shadowBlur=30;x.beginPath();x.roundRect(cx-60,H/2-26,120,52,18);x.fill();x.restore();const M=Mof(u);
   txt(x,`MACH ${M.toFixed(2)}`,W-160,140,{size:64,w:800,align:'right',color:M>=1?'#ffb547':'#ffffff'});txt(x,M<1?'THE CAR IS SLOWER THAN ITS OWN SOUND':'THE WAVES PILE UP INTO A SHOCK WAVE',W-160,200,{size:28,w:600,align:'right',color:'#cfd8e6'})},
  gforce(sh,t,u){const x=X(),p=u/dur(sh);const rows=[['1 G','Standing still. Gravity.','#7ef0b0'],['3 G','A big roller coaster','#ffd27a'],['9 G','Fighter pilot, a few seconds','#ffb547'],['50+ G','Fatal if it lasts','#ff5a4d']];rows.forEach(([a,b,c],i)=>{const k=ss((p-i*.18)/.15);const y=280+i*160;x.save();x.globalAlpha=k;x.fillStyle=c;x.fillRect(360,y-50,(200+i*360)*ease(k),100);x.restore();txt(x,a,330,y,{size:62,w:800,align:'right',a:k,color:c});txt(x,b,380+(200+i*360)*ease(k)+30,y,{size:36,w:600,align:'left',a:k})})},
  gforce_calc(sh,t,u){const x=X(),p=u/dur(sh);txt(x,'REACHING 1,000,000 KM/H',W/2,170,{size:44,w:800,color:'#ffb547',ls:4});
   const k1=ss((p-.05)/.12),k2=ss((p-.4)/.12),k3=ss((p-.72)/.12);txt(x,'IN 10 SECONDS',W*.28,360,{size:40,w:700,a:k1});txt(x,'2,832 G',W*.28,480,{size:130,w:900,a:k1,color:'#ff5a4d'});txt(x,'Flattened instantly',W*.28,580,{size:32,w:500,a:k1,color:'#cfd8e6'});
   txt(x,'AT A COMFORTABLE 1 G',W*.72,360,{size:40,w:700,a:k2});txt(x,'7.9 HOURS',W*.72,480,{size:130,w:900,a:k2,color:'#7ef0b0'});txt(x,'and 3.9 million km of road',W*.72,580,{size:32,w:500,a:k2,color:'#cfd8e6'});
   txt(x,'= 10 × THE DISTANCE TO THE MOON',W/2,800,{size:54,w:800,a:k3,color:'#9fc6ff'})},
  speed_ladder(sh,t,u){const x=X(),p=u/dur(sh);const L=[['RIFLE BULLET',3600,'#cfd8e6'],['ORBIT',28000,'#9fc6ff'],['ESCAPE VELOCITY',40000,'#7ef0b0'],['FASTEST PROBE',692000,'#ffd27a'],['OUR CAR',1000000,'#ff5a4d']];const lg=v=>Math.log10(v)-3;
   L.forEach(([n,v,c],i)=>{const k=ss((p-i*.17)/.14);const y=230+i*150,w=lg(v)/3.05*1050*ease(k);x.save();x.globalAlpha=k;x.fillStyle=c;x.fillRect(420,y-38,w,76);x.restore();txt(x,n,390,y,{size:36,w:700,align:'right',a:k});txt(x,v.toLocaleString('en-US')+' KM/H',430+w+20,y,{size:40,w:800,align:'left',a:k,color:c})});txt(x,'(LOG SCALE)',W-140,H-90,{size:22,w:600,align:'right',color:'#7c889a'})},
  clock(sh,t,u){const x=X(),p=u/dur(sh);const dial=(cx,cy,lbl)=>{x.save();x.translate(cx,cy);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=6;x.beginPath();x.arc(0,0,230,0,7);x.stroke();for(let i=0;i<60;i++){const a=i/60*2*PI;x.lineWidth=i%5?2:5;x.beginPath();x.moveTo(sin(a)*(i%5?212:198),-cos(a)*(i%5?212:198));x.lineTo(sin(a)*226,-cos(a)*226);x.stroke()}
    const a=p*2*PI;x.strokeStyle='#ffb547';x.lineWidth=8;x.beginPath();x.moveTo(0,0);x.lineTo(sin(a)*180,-cos(a)*180);x.stroke();x.restore();txt(x,lbl,cx,cy+290,{size:36,w:700})};
   dial(W*.3,H*.45,'EARTH');dial(W*.7,H*.45,'IN THE CAR');const k=ss((p-.7)/.12);txt(x,'AFTER 1 HOUR: 0.0015 SECONDS BEHIND',W/2,H*.9,{size:50,w:800,a:k,color:'#ffb547'})},
  energy_curve(sh,t,u){const p=u/dur(sh);const x=X(),x0=260,y0=880,w=1400,h=640;axis(x0,y0,w,h,'SPEED','ENERGY');const sx=v=>x0+v*w,sy=e=>y0-e*h;const vm=ss(p/.6);x.save();x.strokeStyle='#ff8a3c';x.lineWidth=7;x.shadowColor='#ff8a3c';x.shadowBlur=20;x.beginPath();for(let v=0;v<=vm;v+=.005)x.lineTo(sx(v),sy(v*v));x.stroke();x.restore();
   [[.25,'2× SPEED','4× ENERGY'],[.5,'4× SPEED','16× ENERGY'],[1,'8× SPEED','64× ENERGY']].forEach(([v,a,b])=>{if(vm<v-.001)return;const k=v==1?ss((p-.6)/.08):ss((vm-v)/.05);txt(x,a,sx(v)-14,sy(v*v)-70+(v==1?110:0),{size:30,w:700,align:'right',a:k,color:'#cfd8e6'});txt(x,b,sx(v)-14,sy(v*v)-30+(v==1?110:0),{size:40,w:800,align:'right',a:k})})},
  endcard(sh,t,u){const x=X();const a=ss(u/1.2);txt(x,'WHAT SHOULD WE PUSH',W/2,H*.4,{size:80,w:900,a});txt(x,'TO THE LIMIT NEXT?',W/2,H*.4+100,{size:80,w:900,a,color:'#ffb547'});txt(x,'Tell us in the comments',W/2,H*.4+200,{size:40,w:500,a:ss((u-1)/1),color:'#cfd8e6'})},
 };
 // =============== overlays per shot (labels, counters, readouts)
 const sp=(sh,t,u,a=1)=>{const v=kmh(sh,t);D.speedo(st,v,a);if(v>=600)D.machTag(st,v,a)};
 const OV={
  open1(sh,t,u){D.bigNumber(st,'13.8 KILOTONS',null,ss((u-1.2)/.5),{y:.82,size:96})},
  open4(sh,t,u){const a=ss((u-.4)/1.2)*(1-ss((t-(sh.end-1.0))/1));txt(st.x,'WHAT IF A CAR WENT',W/2,H*.36,{size:54,w:600,a,ls:10,color:'#ffd9a8'});txt(st.x,'1,000,000 KM/H',W/2,H*.47,{size:170,w:900,a,ls:4})},
  rules1(sh,t,u){D.callout(st,[0,1.5,0],'1,500 KG',{a:ss((u-.8)/.6),dx:-260,dy:-170,sub:'A normal family car'});D.callout(st,[1.3,.34,.8],'ORDINARY TYRES',{a:ss((u-1.6)/.6),dx:230,dy:120});D.callout(st,[-2.1,.9,0],'4.2 M',{a:ss((u-2.4)/.6),dx:-200,dy:110})},
  rules2(sh,t,u){D.lowerThird(st,'AN ENDLESS, PERFECTLY STRAIGHT ROAD',ss((u-.5)/.6),'Unlimited power. Everything else is real.')},
  s100:sp,lift1:sp,tyre1(sh,t,u){sp(sh,t,u);D.callout(st,[1.3,.68,.8],'MOST TYRES: RATED UNDER 300 KM/H',{a:ss((u-1)/.6),dx:160,dy:-170})},mach1:sp,mach4:sp,mach5:sp,heat1:sp,heat3:sp,heat4:sp,heat5:sp,
  drag1(sh,t,u){D.lowerThird(st,'DRAG',ss((u-1)/.6),'Double the speed: 4× the drag, 8× the power')},
  mach3(sh,t,u){sp(sh,t,u);D.callout(st,[-.2,1.75,0],'VAPOUR CONE',{a:ss((u-2)/.6),dx:-240,dy:-150,sub:'Water vapour condensing in the low-pressure air'})},
  mach6(sh,t,u){D.lowerThird(st,'SONIC BOOM AT GROUND LEVEL',ss((u-.6)/.6),'A few metres away, not ten kilometres up')},
  heat2(sh,t,u){const p=u/dur(sh);sp(sh,t,u);const i=p<.3?0:p<.6?1:2;const T_=['75°C','530°C','1,375°C'][i],L=['MACH 1','MACH 3','MACH 5'][i];const k=back((p-[0,.3,.6][i])/.06);D.bigNumber(st,T_,`NOSE TEMPERATURE AT ${L}`,cl(k),{y:.2,size:120,color:['#ffd27a','#ff9d3c','#ff5a4d'][i]})},
  melt(sh,t,u){D.callout(st,[1.8,.9,.7],'ALUMINIUM MELTS: 660°C',{a:ss((u-2.5)/.6),dx:200,dy:-150});D.callout(st,[.6,1.1,.4],'GLASS SOFTENS: ~700°C',{a:ss((u-4.5)/.6),dx:-240,dy:-170})},
  shield(sh,t,u){D.lowerThird(st,'+ AN INDESTRUCTIBLE HEAT SHIELD',ss((u-1)/.6),'Our second piece of magic')},
  plasma_sheath(sh,t,u){const a=ss((u-1.5)/.5),blink=(sin(t*14)>0||u<4)?1:.2;txt(st.x,'NO SIGNAL',W-170,150,{size:40,w:800,align:'right',a:a*blink,color:'#ff5a4d'})},
  cockpit(sh,t,u){const p=ss(u/dur(sh));D.bigNumber(st,`${(1+p*2).toFixed(1)} G`,'FELT BY THE DRIVER',ss(u/.6),{y:.2,size:110})},
  earth_road(sh,t,u){const p=u/dur(sh);if(p<.4)D.lowerThird(st,'THE GROUND DROPS 8 CM EVERY KILOMETRE',ss((u-1)/.6)*(1-ss((p-.33)/.05)))},
  orbit_diagram(sh,t,u){const p=u/dur(sh);[['SLOW',0,'#ffb547'],['FASTER',.2,'#ffd27a'],['FASTER STILL',.4,'#9fd0ff'],['28,000 KM/H: ORBIT',.6,'#7ef0b0']].forEach(([s,d,c],i)=>txt(st.x,s,160,240+i*60,{size:36,w:800,align:'left',a:ss((p-d)/.1),color:c}))},
  orbit_car(sh,t,u){D.lowerThird(st,'ONE LAP OF THE EARTH: ~85 MINUTES',ss((u-1)/.6),'28,000 km/h at ground level')},
  escape(sh,t,u){D.bigNumber(st,'40,270 KM/H','ESCAPE VELOCITY',ss((u-1.5)/.6),{y:.18,size:110})},
  space_sun(sh,t,u){D.callout(st,probe.position,'SOLAR PROBE',{a:ss((u-1)/.6),dx:200,dy:-140,sub:'692,000 km/h near the Sun'})},
  space_cruise(sh,t,u){D.speedo(st,1e6,ss(u/.6))},
  earth_cross(sh,t,u){const p=cl(u/(dur(sh)*.75));D.bigNumber(st,`${(p*45.9).toFixed(1)} S`,'ACROSS THE WHOLE EARTH',1,{y:.15,size:100})},
  moon(sh,t,u){D.bigNumber(st,'23 MINUTES','TO THE MOON',ss((u-1)/.6),{y:.15,size:100})},
  stars(sh,t,u){const p=u/dur(sh);D.bigNumber(st,'4,583 YEARS','TO THE NEAREST STAR',ss((p-.55)/.1),{y:.15,size:110})},
  rocket_sled(sh,t,u){D.speedo(st,10325,ss(u/.6));D.machTag(st,10325,ss(u/.6))},
  slowmo_approach(sh,t,u){const p=u/dur(sh);txt(st.x,`${(p*.00036).toFixed(5)} S`,W-140,140,{size:60,w:800,align:'right'});txt(st.x,'ULTRA SLOW MOTION',W-140,200,{size:26,w:600,align:'right',color:'#ffb547',ls:4});D.speedo(st,1e6,1)},
  air_wall(sh,t,u){D.callout(st,[6.8,1.3,0],'750 TONNES OF AIR PER SECOND',{a:ss((u-1)/.5),dx:-300,dy:-200});D.callout(st,[6.6,.5,0],'MACH 810',{a:ss((u-3)/.5),dx:-260,dy:160,sub:'Plasma hotter than the surface of the Sun'})},
  breakup(sh,t,u){D.bigNumber(st,'~0.002 S','UNTIL NOTHING IS LEFT',ss((u-1)/.5),{y:.17,size:100})},
  blast(sh,t,u){D.bigNumber(st,'58 TRILLION JOULES','≈ 14 KILOTONS OF TNT',ss((u-3)/.6),{y:.82,size:84})},
  blast_far(sh,t,u){const q=u-.3;txt(st.x,'10 KM AWAY',160,140,{size:40,w:800,align:'left'});if(q>0&&q<30)txt(st.x,`SOUND ARRIVES IN ${Math.max(0,29.2-q).toFixed(1)} S`,160,196,{size:30,w:600,align:'left',color:'#ffb547'})},
  aftermath(sh,t,u){D.lowerThird(st,'1 GW POWER PLANT × 16 HOURS',ss((u-1)/.6),'or 1.7 million litres of petrol, perfectly burned')},
 };
 // =============== thumbnails (no text; text is added afterwards)
 const TH=[
  ()=>{setWorld('salt');heatMat.uniforms.heat.value=.62;heatMat.uniforms.t.value=1;sparksAt(1.3,.8,{len:16});dustAt(1.3,1,60,2);streak(1.3,1,12);salt.sun.intensity=3.2;st.r.toneMappingExposure=.72;look([4.9,.5,3.3],[-.2,.85,0],34);st.bloom.strength=.4;st.bloom.threshold=.9},
  ()=>{blast(byId.ground5,0,4.2,'near');st._fl=0;car.visible=true;car.position.set(-1392,0,795);car.rotation.y=Math.atan2(-795,1392)+.5;look([-1400.5,1.1,802.5],[0,160,0],40)},
  ()=>{setWorld('space');spaceSet({sun:V(.6,.4,.9)});earth.rotation.y=-1.7;spaceCar.visible=true;spaceCar.scale.setScalar(.12);spaceCar.position.set(30,20,90);spaceCar.rotation.set(.1,.5,0);look([33.5,21,94],[10,10,0],40)},
 ];
 if(TM.thumb)return async t=>{setWorld('none');TH[Math.round(t)]();st.begin(t);st.grade.grain=0;st.grade.fade=0;st.finish(t)};
 // =============== frame
 return async t=>{let sh=S[0];for(const s of S)if(t>=s.start)sh=s;const u=t-sh.start;
  st.grade.fade=0;st._fl=0;const g=gfx[sh.scene];
  if(g){setWorld('none');D.gfxBg(st,t);const z=1+.05*ss(u/dur(sh)),x=st.x;x.save();x.translate(W/2,H/2);x.scale(z,z);x.rotate(.004*sin(t*.4));x.translate(-W/2,-H/2);g(sh,t,u);x.restore()}
  else if(TM.ovOnly){shk=0;const f=scenes[sh.scene];if(f)f(sh,t,u);rig(sh,u,t);st.x.clearRect(0,0,W,H)}
  else{shk=0;const f=scenes[sh.scene];if(f)f(sh,t,u);else setWorld('none');rig(sh,u,t);if(salt.visible){cloudsAt(t);if(!blastG.visible)motesAt(t);else motes.off()}hand(t);st.shake0(shk,t);st.begin(t)}
  if(st._fl>0&&!TM.ovOnly)st.flash(st._fl);
  if(!TM.ovOnly)OV[sh.id]?.(sh,t,u);if(sh.scene!=sh.id&&OV[sh.scene]&&OV[sh.scene]!==OV[sh.id])OV[sh.scene](sh,t,u);
  if(sh.newchap&&!TM.ovOnly){const a=ss(u/.5)*(1-ss((u-(sh.vstart-sh.start-.6))/.6));D.chapter(st,sh.ci-1,sh.chapter,a)}
  const i=S.indexOf(sh),nx=S[i+1];const fin=nx&&nx.scene!=sh.scene?ss((t-(sh.end-.22))/.22):0,fout=i>0&&S[i-1].scene!=sh.scene?1-ss(u/.22):0;
  if(TM.ovOnly)return;st.grade.fade=Math.max(st.grade.fade,fin*.9,fout*.9,1-ss(t/1.2));st.finish(t)}}
