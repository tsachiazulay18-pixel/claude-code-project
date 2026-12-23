// every gun and rocket, the player's and the enemies', must fly faster than the fastest car (2475)
const {chromium}=require("playwright");(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:500}});p.on("pageerror",e=>{console.log("PE",e.stack.slice(0,400));process.exitCode=1});
const fs=require('fs'),path=require('path');await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8').replace('window.__g={','window.__s={WP,fire,get bullets(){return bullets},get projs(){return projs}};window.__g={')}));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction("window.__g&&window.__s",{timeout:60000});await p.click("#cardB");await p.waitForTimeout(300);await p.click("#cardB");
await p.evaluate(()=>__g.skipBal());
const r=await p.evaluate(()=>{const g=__g,s=__s,dt=1/60,o=[];window.requestAnimationFrame=()=>0;g.P.safe=1e9;const c=g.cars.find(c=>c.mine);let bad=0;
 for(const own of['p','e'])s.WP.forEach((w,i)=>{if(!['gun','rocket','launch','salvo'].includes(w.k)||own==='e'&&w.hv)return;
  // open ground: look for a direction in which the shot survives
  let best=0,range=0;for(let k=0;k<24;k++){g.enemies.length=0;g.cars.length=0;s.bullets.length=0;s.projs.length=0;g.P.ammo[i]=99;const sh={x:g.P.x,y:g.P.y};s.fire(sh,k*.2618,i,own);if(w.k==='salvo')g.update(dt);const q=s.bullets[0]||s.projs[0];if(!q)continue;const x=q.x,y=q.y;g.update(dt);best=Math.max(best,Math.hypot(q.x-x,q.y-y)/dt);for(let n=0;n<60&&q.t>0;n++)g.update(dt);range=Math.max(range,Math.hypot(q.x-x,q.y-y))}
  if(best<=2475)bad++;o.push((best>2475?'ok   ':'SLOW ')+own+' '+w.n+' '+Math.round(best)+' units/s, range '+Math.round(range/8)+' m')});return{o,bad}});
console.log(r.o.join('\n'));console.log(r.bad?'FAILED '+r.bad:'all faster than the car');if(r.bad)process.exitCode=1;await b.close()})()
