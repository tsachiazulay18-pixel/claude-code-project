// flames, meteors, air strike and nuke must land ahead of the car at every speed, also while it speeds up, brakes or turns
const {chromium}=require("playwright"),fs=require('fs'),path=require('path');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:500}});p.on("pageerror",e=>{console.log("PE",e.stack.slice(0,400));process.exitCode=1});
let h=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
h=h.replace('function skyBoom(x,y,r,dm){','function skyBoom(x,y,r,dm){__hit(x,y);').replace('function nukeGo(x,y){','function nukeGo(x,y){__hit(x,y);').replace('window.__g={','window.__s={WP,fire,solidOff(){bsolid=()=>false},get fires(){return fires},get parts(){return parts}};window.__g={');
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:h}));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction("window.__g&&window.__s",{timeout:60000});await p.click("#cardB");await p.waitForTimeout(300);await p.click("#cardB");await p.evaluate(()=>__g.skipBal());
const r=await p.evaluate(()=>{const g=__g,s=__s,dt=1/60,o=[];window.requestAnimationFrame=()=>0;g.P.safe=1e9;const c=g.cars.find(c=>c.mine);g.P.x=c.x;g.P.y=c.y+8;g.toggleCar();let bad=0,hits=[];
 const fw=(x,y)=>(x-g.P.x)*Math.cos(c.a)+(y-g.P.y)*Math.sin(c.a);window.__hit=(x,y)=>hits.push(fw(x,y));
 const q0=(()=>{const q=g.nearRoad((-1996+3400)*8,(-1362+9700)*8,6);return{x:q.x,y:q.y,a:q.a}})();
 const runs={'standing':t=>0,'600':t=>600,'max 2475':t=>2475,'speeding up':t=>Math.min(2475,t*1250),'braking':t=>Math.max(200,2475-t*1200),'turning':t=>1200};
 for(const k of['flame','meteor','air','nuke'])for(const n in runs){g.enemies.length=0;g.cars.splice(0,g.cars.length,c);hits=[];s.fires.length=0;s.parts.length=0;const i=s.WP.findIndex(w=>w.k===k);g.P.ammo[i]=999;let far=0,seen=new Set(),moved=0;
  let x=q0.x,y=q0.y,a=q0.a;c.x=x;c.y=y;c.a=a;c.sp=0;g.update(dt);g.update(dt);hits=[];
  for(let f=0;f<330;f++){const t=f*dt,v=runs[n](t);if(n==='turning')a+=dt*.8;c.x=x;c.y=y;c.a=a;c.sp=v;c.hp=1e9;c.dead=c.gone=false;
   g.enemies.length=0;if(k==='flame'?f%4===0:f===0)s.fire(g.P,a,i,'p');const px=g.P.x,py=g.P.y;g.update(dt);moved=Math.max(moved,Math.hypot(g.P.x-px,g.P.y-py)/dt);x=c.x;y=c.y;a=n==='turning'?a:c.a;
   for(const z of s.fires)if(!seen.has(z)){seen.add(z);hits.push(fw(z.x,z.y))}
   if(k==='flame')for(const z of s.parts)if(z.fol)far=Math.min(far,fw(z.x,z.y))}
  hits.sort((a,b)=>a-b);const ok=n==='standing'&&k!=='flame'?hits.length>0:hits.length>0&&hits[0]>0&&far>-60;if(!ok)bad++;
  o.push((ok?'ok   ':'BAD  ')+k+' '+n+': '+hits.length+' landings, '+Math.round(hits[0]/8)+' to '+Math.round(hits[hits.length-1]/8)+' m ahead; car really moved up to '+Math.round(moved)+(k==='flame'?'; rearmost flame '+Math.round(far/8)+' m':''))}
 return{o,bad}});
console.log(r.o.join('\n'));console.log(r.bad?'FAILED '+r.bad:'all land ahead');if(r.bad)process.exitCode=1;await b.close()})()
