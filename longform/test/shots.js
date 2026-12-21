import * as D from 'doc';const {T,V}=D;
export async function build(st,TM){const env=await st.env('/engine/assets/blouberg_sunrise_2_1k.hdr');st.s.environment=env;st.s.environmentIntensity=.9;st.r.toneMappingExposure=.82;
 const W=D.saltWorld(st);st.s.add(W);st.s.fog=new T.Fog(0xe9c9a8,300,5200);const car=D.makeCar();st.s.add(car);
 const C=[[[5.2,1.0,4.6],[0,.75,0],30],[[-6,1.6,-3],[0,.8,0],28],[[0,.5,7.5],[0,.7,0],24],[[14,6,10],[0,.5,0],28]];
 return async t=>{const c=C[Math.round(t)%4];car.roll(t*5);st.look(...c);st.begin(t);st.finish(t)}}
