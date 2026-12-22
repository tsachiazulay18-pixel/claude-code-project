const {chromium}=require("playwright");(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:500}});p.on("pageerror",e=>console.log("PE",e.stack.slice(0,500)));p.on("console",m=>{if(m.type()=="error")console.log(m.text().slice(0,300))});await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForFunction("window.__g",{timeout:60000});await p.click("#cardB");await p.waitForTimeout(300);await p.click("#cardB");await p.evaluate(()=>__g.skipBal());await p.evaluate(()=>{__g.P.safe=1e9});
console.log(await p.evaluate(()=>{const g=__g,o=[],dt=1/30;const step=n=>{for(let i=0;i<n;i++)g.update(dt)};const card=()=>{for(let k=0;k<3&&!document.getElementById('card').hidden;k++)document.getElementById('cardB').click()};
 const real=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;g.P.safe=1e9;
 g.startMission(1);
 card();step(5);o.push('state '+g.state+' M'+g.M.i);
 for(let n=0;n<4000&&g.state==='cook';n++){for(let i=0;i<6;i++){const e=document.getElementById('pan'+i),x=e.className,q=e.querySelector('.dn').textContent;if(/flip|ready|burnt/.test(x)||q==='מחבת פנויה')e.click()}g.update(dt)}
 card();for(const ph of['def1','def2','def3']){step(3);o.push(g.M.ph+' enemies '+g.enemies.length);step(90);g.clr();step(2)}card();o.push(g.state+' '+g.M.ph);
 for(let n=0;n<4000&&g.state==='cook';n++){for(let i=0;i<6;i++){const e=document.getElementById('pan'+i),x=e.className,q=e.querySelector('.dn').textContent;if(/flip|ready|burnt/.test(x)||q==='מחבת פנויה')e.click()}g.update(dt)}
 card();step(3);const tour=()=>{for(let k=0;k<40&&g.M.marker&&g.M.cp<g.M.cps.length-1;k++){if(g.P.car)g.toggleCar();g.P.x=g.M.marker.x;g.P.y=g.M.marker.y;step(6)}};
 o.push('M'+g.M.i+' '+g.M.ph+' cps '+g.M.cps.length+' timer '+g.M.timer.toFixed(0));tour();g.P.x=g.VILLA.x;g.P.y=g.VILLA.y;step(3);o.push(g.M.ph+' '+g.enemies.length);g.clr();step(3);card();step(3);
 o.push('M'+g.M.i+' '+g.M.ph+' cps '+g.M.cps.length);tour();g.P.x=g.WARE.x;g.P.y=g.WARE.y;step(10);o.push('ware '+g.enemies.length);g.clr();step(3);o.push(g.M.ph+' cps '+g.M.cps.length+' dogs '+g.dogs.map(d=>d.free));tour();g.P.x=g.HOME.x;g.P.y=g.HOME.y;step(3);card();step(3);o.push('M'+g.M.i+' '+g.M.ph+' '+g.M.text+' cps '+g.M.cps.length);
 g.startMission(0,true);step(3);o.push('restart car '+!!g.cars.find(c=>c.mine)+' d '+Math.hypot(g.P.x-g.HOME.x,g.P.y-g.HOME.y).toFixed(0));
 g.P.safe=0;g.P.hp=1;return o.join('\n')}));
await b.close()})()
