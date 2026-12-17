// usage: node render.mjs <episode_dir> full out.mp4 | still out_dir t1,t2,...   (needs: npm i three@0.170.0 in huss/engine)
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import {spawn,execSync} from 'child_process';import {fileURLToPath} from 'url';
const {chromium}=createRequire(import.meta.url)(execSync('npm root -g').toString().trim()+'/playwright');
const H=path.dirname(fileURLToPath(import.meta.url)),R=path.dirname(H),[ep,mode,out,ts]=process.argv.slice(2),E=path.relative(R,path.resolve(ep));
const html=`<!doctype html><meta charset=utf8><script type="importmap">{"imports":{"three":"/engine/node_modules/three/build/three.module.js","three/addons/":"/engine/node_modules/three/examples/jsm/","world":"/engine/world.js"}}</script><body style="font-family:Inter"><script type=module>
import {Stage} from 'world';import {build} from '/${E}/shots.js';await document.fonts.ready;const TM=await(await fetch('/${E}/build/timing.json')).json();const st=new Stage();const draw=build(st,TM);window.TMD=TM.dur;window.go=(f,q)=>{draw(f/30);return st.o.toDataURL('image/jpeg',q)};window.ready=1</script>`;
const sv=http.createServer((q,s)=>{const u=q.url.split('?')[0];if(u=='/'){s.setHeader('content-type','text/html');return s.end(html)}const p=path.join(R,u);s.setHeader('content-type',/js$/.test(p)?'text/javascript':'application/json');if(!fs.existsSync(p)){s.statusCode=404;return s.end()}s.end(fs.readFileSync(p))}).listen(0);await new Promise(r=>sv.on('listening',r));
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const mk=async()=>{const p=await b.newPage();p.on('console',m=>{const t=m.text();if(!/GPU stall|GL Driver/.test(t))console.log(t)});p.on('pageerror',e=>{console.log('PAGEERROR',e.message,e.stack?.slice(0,400))});await p.goto(`http://localhost:${sv.address().port}/`);await p.waitForFunction('window.ready',null,{timeout:60000});return p};
const get=async(p,f,q=.95)=>Buffer.from((await p.evaluate(([f,q])=>window.go(f,q),[f,q])).split(',')[1],'base64');
if(mode=='still'){const p=await mk();fs.mkdirSync(out,{recursive:true});let i=0;for(const t of ts.split(','))fs.writeFileSync(`${out}/${String(i++).padStart(3,'0')}.jpg`,await get(p,Math.round(+t*30)));}
else{const P=[await mk(),await mk()],N=Math.round(await P[0].evaluate('TMD')*30),ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});const T0=Date.now();
 for(let f=0;f<N;f+=2){const x=await Promise.all([get(P[0],f),f+1<N?get(P[1],f+1):null]);for(const y of x)if(y&&!ff.stdin.write(y))await new Promise(r=>ff.stdin.once('drain',r));if(f%200==0)console.log(f,'/',N,((Date.now()-T0)/1000).toFixed(0)+'s')}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done',N)}
await b.close();sv.close();
