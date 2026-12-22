const {chromium,devices}=require("playwright");(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1.5});const p=await c.newPage();p.on("pageerror",e=>console.log("PE",e.stack.slice(0,500)));p.on("console",m=>{if(m.type()=="error")console.log(m.text().slice(0,300))});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForFunction("window.__g",{timeout:60000});await p.tap("#cardB");await p.waitForTimeout(300);await p.tap("#cardB");await p.evaluate(()=>__g.skipBal());
const shot=async(n,f)=>{if(f)console.log(await p.evaluate(f));await p.waitForTimeout(600);await p.screenshot({path:'tests/out/f'+n+'.png'})};
await p.evaluate(()=>{const g=__g;g.P.safe=1e9;g.M.ate=true;g.driveWork(0);g.setCam('tp');const q=g.M.cps[15];g.P.x=q.x;g.P.y=q.y;const r=g.nearRoad(q.x,q.y);g.setYaw(r.a)});
await p.evaluate(()=>dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'})));await p.waitForTimeout(900);
await shot(0,()=>{const e=__g.spawnEnemy(__g.P.x+Math.cos(__g.yaw)*90,__g.P.y+Math.sin(__g.yaw)*90,'ak');return 'speed m/s '+__g.P.av});
await p.evaluate(()=>dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'})));
await shot(1,()=>{const g=__g;g.M.keep={i:0,n:9};const e=g.spawnEnemy(g.P.x+30,g.P.y,'ak');g.P.safe=0;g.P.ar=0;g.P.hp=.5;return g.state});
for(let i=0;i<40&&await p.evaluate(()=>document.getElementById('card').hidden);i++)await p.waitForTimeout(400);
console.log(await p.evaluate(()=>document.getElementById('cardT').textContent));await p.tap('#cardB');
await shot(2,()=>{const g=__g,c=g.M.cps;return 'cp '+g.M.cp+' dist prev cp '+Math.hypot(g.P.x-c[g.M.cp-1].x,g.P.y-c[g.M.cp-1].y).toFixed(0)+' timer '+g.M.timer});
await p.tap('#mapBtn');await shot(3);
await b.close()})()
