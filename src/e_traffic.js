let trafN=0;
const CARC=['#6e2620','#2c4257','#b9b9b4','#1c1d20','#6d7276','#8f8468','#2f463a','#474a52','#7a4a2a','#4d5c68'];
/* traffic follows the real centre lines and keeps to the right */
const laneOff=(c,e)=>(e.one?(e.w>=7?(c.ln?.25:-.25):0):.25)*e.w*8;
function lanePos(c){const e=ED[c.e],p=ptOn(e.p,e.c,c.dir>0?c.s:e.len-c.s),a=p.a+(c.dir>0?0:Math.PI),q=right(p,a,laneOff(c,e));return{x:q.x,y:q.y,a}}
function spawnTraffic(far){for(let tries=0;tries<20;tries++){const a=Math.random()*6.28,d=far?rr(1700,4200):rr(300,4000),q=nearRoad(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,tries<9&&Math.random()<.6?7:5,2);if(!q||q.e.len<60)continue;const c={e:q.e.i,dir:q.e.one||(Math.random()<.5?1:-1),ln:Math.random()<.5?1:0};c.s=c.dir>0?q.s:q.e.len-q.s;const p=lanePos(c);
 if(Math.hypot(p.x-P.x,p.y-P.y)<(far?1500:220)||cars.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<90))continue;
 const car=mkCar(p.x,p.y,p.a,CARC[Math.floor(Math.random()*CARC.length)],'traffic');Object.assign(car,c,{jx:0,jy:0,sp:90,no:trafN++});if(car.vt===0&&Math.random()<.4){car.taxi=true;car.col='#e9e9e4'}return car}}
function trafficUpdate(c,dt){let e=ED[c.e];const fx=Math.cos(c.a),fy=Math.sin(c.a),reach=55+c.sp*.55;let want=e.cl===0?250:e.maj?205:e.w>=7?140:100;
 {const n=ptOn(e.p,e.c,c.dir>0?c.s+110:e.len-c.s-110),b=Math.abs(adiff(c.a,n.a+(c.dir>0?0:Math.PI)));if(b>.35||e.len-c.s<140&&!e.maj)want*=.6}
 for(const o of[P.car?null:P,...cars,...enemies]){if(!o||o===c||c.pass>0&&o.ai!==undefined&&o!==P.car)continue;if(o.ai==='traffic'&&c.pass>0)continue;if(o.ai==='traffic'&&o.e!==c.e){const q=ED[o.e];if(Math.abs(Math.sin(o.a-c.a))>.5&&c.no<o.no)continue;if(q.a!==e.a&&q.a!==e.b&&q.b!==e.a&&q.b!==e.b&&Math.abs(Math.sin(o.a-c.a))>.5)continue}const dx=o.x-c.x,dy=o.y-c.y;if(Math.abs(dx)>reach||Math.abs(dy)>reach)continue;const ah=dx*fx+dy*fy,lat=Math.abs(dx*fy-dy*fx);if(ah>0&&ah<reach&&lat<17){want=0;break}}
 // two cars that wait for each other: after a moment one of them goes first
 c.pass=Math.max(0,(c.pass||0)-dt);if(want===0&&c.sp<8){c.wt=(c.wt||0)+dt;if(c.wt>2+c.no%5*.5){c.pass=2.5;c.wt=0}}else if(c.sp>30)c.wt=0;
 c.sp+=(want-c.sp)*Math.min(1,dt*(want<c.sp?4:1.2));c.s+=c.sp*dt;
 if(c.s>=e.len){const n=c.dir>0?e.b:e.a,old=lanePos({...c,s:e.len}),op=ND[n].e.filter(i=>i!==c.e&&ED[i].w>=4&&ED[i].len>20).map(i=>{const q=ED[i],dir=q.a===n?1:-1,s=ptOn(q.p,q.c,dir>0?6:q.len-6),a=s.a+(dir>0?0:Math.PI);return{i,dir,k:Math.max(.05,Math.cos(adiff(old.a,a))+.45)*(q.maj?2:1),bad:q.one&&q.one!==dir||Math.abs(adiff(old.a,a))>2.5}}).filter(o=>!o.bad);
  if(op.length){let r=Math.random()*op.reduce((s,o)=>s+o.k,0),o=op[0];for(const q of op){o=q;if((r-=q.k)<=0)break}c.s-=e.len;c.e=o.i;c.dir=o.dir}else if(!e.one){c.dir=-c.dir;c.s=0}else{c.gone=true;return}
  const nw=lanePos(c);c.jx+=old.x-nw.x;c.jy+=old.y-nw.y}
 const k=Math.pow(.12,dt),p=lanePos(c);c.jx*=k;c.jy*=k;c.x=p.x+c.jx;c.y=p.y+c.jy;c.a+=adiff(c.a,p.a)*Math.min(1,dt*7);if(dist(c,P)>5600)c.gone=true}
