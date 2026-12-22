const {chromium}=require("playwright");(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:500}});p.on("pageerror",e=>console.log("PE",e.stack.slice(0,500)));p.on("console",m=>{if(m.type()=="error")console.log(m.text().slice(0,300))});await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForFunction("window.__g",{timeout:60000});await p.click("#cardB");await p.waitForTimeout(300);await p.click("#cardB");await p.evaluate(()=>__g.skipBal());await p.evaluate(()=>{__g.P.safe=1e9});
const shot=async(n,f)=>{if(f)console.log(await p.evaluate(f));await p.waitForTimeout(700);await p.screenshot({path:'tests/out/d'+n+'.png'})};
await p.evaluate(()=>{const g=__g;g.setCam('fp');g.M.timer=9999;const b=g.blds.filter(b=>b.kind==='flats').sort((a,c)=>Math.hypot(a.px-g.P.x,a.py-g.P.y)-Math.hypot(c.px-g.P.x,c.py-g.P.y))[1];window.B=b;const f=g.nearRoad(b.px,b.py);g.P.x=f.x;g.P.y=f.y;g.setYaw(Math.atan2(b.py-f.y,b.px-f.x));g.setPitch(.2);g.setW(14)});
await shot(0,()=>B.ht+' '+B.W+'x'+B.D+' rot '+B.an);
await shot(1,()=>{const g=__g;const a=Math.atan2(B.py-g.P.y,B.px-g.P.x);for(const h of[4,9,14])g.hitBld(B.id,200,g.P.x+Math.cos(a)*40,g.P.y+Math.sin(a)*40,h);return 'hit'});
await shot(2,()=>{const g=__g;const a=Math.atan2(B.py-g.P.y,B.px-g.P.x);for(let k=0;k<14;k++)g.hitBld(B.id,200,B.px+Math.cos(k)*400,B.py+Math.sin(k)*400,2);return 'base '+B.base});
await p.evaluate(()=>{for(let i=0;i<300;i++)__g.update(1/30)});
await shot(3,()=>'after: gone='+B.gone+' solid='+B.tl.filter(k=>__g.solid(__g.tAt((k%2900+.5)*16,(Math.floor(k/2900)+.5)*16))).length);
await b.close()})()
