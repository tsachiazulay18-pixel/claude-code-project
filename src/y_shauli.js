/* ================= first stop: shawarma at Shauli ================= */
const SHU=(()=>{const s=SHB.find(o=>/שווארמה שאולי/.test(o.n)),c=Math.cos(s.a),n=Math.sin(s.a),at=(u,o)=>({x:(s.x-n*u+c*o)*8,y:(s.z+c*u+n*o)*8}),d=at(0,1.9),q=nearRoad(d.x,d.y,5,2),v=at(s.w/2-.3,.95);
 // the drive goes on from the first checkpoint that lies after the shop
 const C=cumul(RT),pr=p=>{let b=1e12,k=0;for(let i=0;i<RT.length;i++){const e=Math.hypot(RT[i][0]-p.x,RT[i][1]-p.y);if(e<b){b=e;k=i}}return C[k]},cs=along(...DRIVE[0]),sd=pr(d);let from=cs.findIndex(p=>pr(p)>sd+500);if(from<0)from=0;
 return{x:d.x,y:d.y,road:{x:q.x,y:q.y},from,man:{x:v.x,y:v.y,a:s.a,look:1,col:'#b3201a',walk:0},price:45}})();
function driveWork(from){M.nav=0;M.ph='drive';setRoute('סע לקולינה קיסריה דרך כל הנקודות',0,KOL,24,from);
 ring(M.cps[4],12,170,['uzi','pistol','pistol']);const n=nearRoad(M.cps[4].x,M.cps[4].y),u=right(n,n.a,n.e.w*4+14),v=mkCar(u.x,u.y,n.a,'#111111',null);v.gang=true;ring(KOL,8,190,['shot','pistol','pistol','pistol'])}
function shauliUpdate(){const d=Math.hypot(P.x-SHU.x,P.y-SHU.y),c=P.car;
 if(c){const here=d<260;M.text=here?Math.abs(c.sp)<30?'הגעת לשאולי – צא מהרכב ('+(touchUI?'כפתור "יציאה"':'F')+')':'עצור כאן – שווארמה שאולי':'סע לשווארמה שאולי';return}
 M.text=d<330?'גש לדלפק של שאולי':'סע לשווארמה שאולי';if(d>30)return;
 const free=P.money<SHU.price;M.ph='buy';snd('pan');showCard('שווארמה שאולי','ריח של שווארמה על הגחלים. "אהלן צחי! לאפה או פיתה?"\n\nלאפה עם הכול: חומוס, חריף, עמבה, צ׳יפס בפנים.\n'+(free?'אין לך מספיק? "היום עליי, אח שלי."':'מחיר: ₪'+SHU.price+' · יש לך ₪'+P.money),free?'לקחת שווארמה':'לקנות ב־₪'+SHU.price,()=>{if(!free)P.money-=SHU.price;P.hp=100;P.ar=100;M.ate=true;M.keep={i:0,n:SHU.from};state='play';driveWork(SHU.from);toast('בתיאבון!',1.8)})}
