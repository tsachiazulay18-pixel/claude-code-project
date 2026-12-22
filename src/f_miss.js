/* ================= missions ================= */
const M={i:0,ph:'',timer:0,marker:null,text:''};
const onRoad=(x,z,w=0)=>{const q=nearRoad((x+MD.ox)*8,(z+MD.oz)*8,w,8);return{x:q.x,y:q.y}}; // metres from the tower -> street
/* the drive to work: Shauli, highway 2 north, off at Or Akiva / Caesarea, left at the roundabout, over the bridge to Kolina */
{const via=[{x:RT[0][0],y:RT[0][1]},...[[-399,-245],[-1816,-2514],[-80,-5407],[136,-7182],[-534,-7490]].map(p=>onRoad(...p,5)),KEND];for(const e of ED)e.rt=0;const o=[];via.slice(1).forEach((q,i)=>{const p=pathBetween(via[i],q);o.push(...(i?p.slice(2):p).slice(0,i<via.length-2?-1:undefined))});RT.splice(0,RT.length,...o);
 const c=cumul(RT);for(const e of ED){const m=ptOn(e.p,e.c,e.len/2);for(let i=1;i<RT.length;i++){const a=RT[i-1],b=RT[i],l=c[i]-c[i-1];if(l<1)continue;const t=((m.x-a[0])*(b[0]-a[0])+(m.y-a[1])*(b[1]-a[1]))/l/l;if(t>=0&&t<=1&&Math.hypot(a[0]+(b[0]-a[0])*t-m.x,a[1]+(b[1]-a[1])*t-m.y)<3){e.rt=1;break}}}}
/* spoken-style directions on that drive: metres from the tower, how near, what to say */
const TURNS=[[-1350,-481,170,'ישר לכביש 2'],[-1912,-1088,170,'עולים לכביש 2 צפונה'],[335,-6200,170,'עוד מעט יציאה ימינה: אור עקיבא · קיסריה'],[250,-6810,130,'צא ימינה: אור עקיבא · קיסריה'],[60,-7490,90,'בכיכר שמאלה, לכיוון קיסריה'],[-190,-7558,80,'ישר לקיסריה'],[-830,-7419,90,'בכיכר ימינה, לקולינה']];
function tellTurns(){if(M.i!==0||M.ph!=='drive'||!P.car)return;TURNS.forEach(([x,z,r,t],i)=>{if(!(M.nav>>i&1)&&Math.hypot(P.x/8-MD.ox-x,P.y/8-MD.oz-z)<r){M.nav|=1<<i;toast(t,3)}})}
const HOME={x:RT[0][0],y:RT[0][1]},KOL=KEND,VILLA=onRoad(-2070,-7210),WARE=onRoad(-333,-1590,5),CAGE=findFree(WARE.x+70,WARE.y+50),STARTS=[HOME,KOL,KOL,VILLA];
function clearHostiles(){enemies=[];for(const s of[...guards,...SPOTS]){s.on=s.away=false;s.cool=0}cars=cars.filter(c=>!(c.gang&&c!==P.car))}
function setObj(text,marker,timer=0){M.text=text;M.marker=marker;M.cps=[];M.cp=0;guards=[];routeT=0;M.timer=timer}
/* checkpoints: a mission is a chain of points on the real streets that ends at its real target */
M.cps=[];M.cp=0;M.keep={i:-1,n:0};
let guards=[],spotT=0;
const lastCp=()=>M.cp>=M.cps.length-1,cpTxt=()=>M.cps.length>1?' · נקודה '+(M.cp+1)+'/'+M.cps.length:'';
const DRIVE={0:[RT,620],2:[pathBetween(KOL,VILLA),330],3:[pathBetween(VILLA,WARE),560],home:[pathBetween(WARE,HOME),420]};
/* pace = metres per second the clock allows; 0 = no clock */
function setRoute(text,key,end,pace=0,from=0){const[p,step]=DRIVE[key],c=along(p,step),L=plen(p);setObj(text,null,0);M.cps=[...c,end];M.cp=clamp(from,0,M.cps.length-1);if(pace)M.timer=80+L/pace*(1-M.cp/M.cps.length);begin()}
function begin(){M.marker=M.cps[M.cp];guards=M.cps.slice(0,-1).map((c,i)=>({x:c.x,y:c.y,n:3+i%3,i,on:false,cool:0}))}
/* street gangs wait on the pavements of the built-up streets */
const SPOTS=[],walkPts=[];{let run=0;for(const e of ED){if(e.w<5)continue;for(let s=60;s<e.len-40;s+=80){run+=80;const p=ptOn(e.p,e.c,s),q=right(p,p.a,(run%160?1:-1)*(e.w*4+9));if(tAt(q.x,q.y)!==WALK)continue;walkPts.push(q);if(run>=2400){run=0;if([HOME,KOL].every(h=>dist(q,h)>640))SPOTS.push({x:q.x,y:q.y,n:2+SPOTS.length%3,on:false,cool:0})}}}}
const STW=['pistol','uzi','bat','pistol','shot','ak','uzi','m4'];
function streetUpdate(dt){spotT-=dt;if(spotT>0)return;spotT=.3;if(M.i===1)return;
 for(const e of enemies)if(e.spot&&dist(e,P)>1300){e.hp=0;e.spot.away=true}enemies=enemies.filter(e=>e.hp>0);
 for(const s of[...guards,...SPOTS]){const g=s.i!=null;if(s.on){if(!enemies.some(e=>e.spot===s)){s.on=false;s.cool=s.away?0:time+(g?1e9:75);s.away=false}continue}
  if(g&&(s.i<M.cp||s.i>M.cp+1)||time<s.cool||enemies.length>=(g?75:60))continue;const d=dist(s,P);if(d<430||d>1050)continue;s.on=true;
  for(let k=0;k<s.n;k++){const q=g?80:0,x=s.x+(k&1?q:-q)+rr(-26,26),y=s.y+(k&2?q:-q)+rr(-26,26);spawnEnemy(x,y,STW[Math.floor(Math.random()*STW.length)],{spot:s,c:['#2b2b2b','#4a1f24','#25344a','#3d3a22'][k%4]})}}}
function cpUpdate(){if(!M.cps.length||!M.marker||Math.hypot(P.x-M.marker.x,P.y-M.marker.y)>130)return;const free=M.i===4;if(lastCp()&&!free)return;
 M.cp++;P.money+=25;P.ar=Math.min(100,P.ar+10);if(M.timer>0)M.timer+=10;snd('clang');routeT=0;
 if(M.cp>=M.cps.length){P.money+=300;P.hp=100;toast('סיבוב הושלם! +₪300',1.8);newTour();return}
 if(M.ph!=='home')M.keep={i:M.i,n:M.cp};M.marker=M.cps[M.cp];toast('נקודה '+M.cp+'/'+M.cps.length+'  +₪25',.9)}
/* free play: endless tours, each one longer than the last */
function newTour(){M.tour=(M.tour||0)+1;const out=[],N=Math.min(24,6+M.tour*2);let c=P;for(let t=0;t<900&&out.length<N;t++){const a=Math.random()*6.28,d=rr(2200,6400),x=c.x+Math.cos(a)*d,y=c.y+Math.sin(a)*d,q=nearRoad(x,y,5,2);if(!q||q.d>700||dist(q,c)<1800||t<600&&out.some(o=>dist(o,q)<1300))continue;c={x:q.x,y:q.y};out.push(c)}
 setObj('משחק חופשי · סיבוב '+M.tour,null);M.cps=out;begin()}
/* put Tzachi and his car on the street, facing along the way */
function placeAt(p,to,white){if(P.car){P.car.ai=null;P.car=null}cars=cars.filter(c=>!c.mine&&!c.mine2&&dist(c,p)>110);const q=nearRoad(p.x,p.y);let a=q?q.a:0;if(to&&q){const w=pathBetween(p,to),c=cumul(w),v=ptOn(w,c,Math.min(90,c[c.length-1]*.3));a=Math.atan2(v.y-p.y,v.x-p.x);if(Math.abs(adiff(a,q.a))>1.57)a=q.a+Math.PI;else a=q.a}
 const c=mkCar(p.x,p.y,a,white?'#e0e0e0':'#a81e1c',null);c[white?'mine2':'mine']=true;const s=right(p,a,-26),f=findFree(s.x,s.y);P.x=f.x;P.y=f.y;yaw=a;return c}
const ring=(c,n,r,W,o)=>{for(let k=0;k<n;k++){const a=k/n*6.283+rr(-.2,.2),d=r*rr(.8,1.2);spawnEnemy(c.x+Math.cos(a)*d,c.y+Math.sin(a)*d,W[k%W.length],{...o})}};
const STORY=[
 {t:'בוקר בחדרה',p:'צחי יוצא מהמגדל למשמרת בקולינה קיסריה. זו הדרך האמיתית: שנים עשר קילומטר, בכביש 2 צפונה, ביציאה של אור עקיבא וקיסריה ומשם שמאלה בכיכר.\nאבל כנופיית "המחבת השרופה" רוצה להשתלט על האזור – והם לא אוהבים טבחים טובים.\n\nתעבור בכל הנקודות בדרך ותגיע לקולינה לפני שהמשמרת מתחילה. כל נקודה מוסיפה זמן וכסף.',b:'יאללה לעבודה'},
 {t:'משמרת מחבתות',p:'השף: "צחי! ארבע מחבתות, תור של הזמנות, ואין לי זמן לשטויות!"\n\nתגיש את המנות לפני שהן נשרפות.',b:'למחבתות'},
 {t:'משלוח לנמל העתיק',p:'לקוח VIP הזמין פרגיות במחבת לנמל העתיק של קיסריה – ומשלם בגדול.\nקח את הרכב הלבן ליד קולינה ותסע מהר. מכוניות של הכנופיה כבר בדרך.',b:'נוסעים'},
 {t:'הכלבים נחטפו',p:'הטלפון מצלצל. "צחי… יש לנו את הכלבים שלך. בוא למחסן בחדרה, לבד."\n\nאף אחד לא נוגע בכלבים של צחי. קח את כל הנשק.',b:'לחלץ את הכלבים'}];
function startMission(i,skipCard){M.i=i;clearHostiles();
 const from=skipCard&&M.keep.i===i?M.keep.n:0;const go=()=>{state='play';
 if(i===0){M.ph='drive';setRoute('סע לקולינה קיסריה דרך כל הנקודות',0,KOL,24,from);
   ring(M.cps[4],12,170,['uzi','pistol','pistol']);const n=nearRoad(M.cps[4].x,M.cps[4].y),u=right(n,n.a,n.e.w*4+14),v=mkCar(u.x,u.y,n.a,'#111111',null);v.gang=true;ring(KOL,8,190,['shot','pistol','pistol','pistol'])}
 if(i===1){M.ph='cookA';setObj('הגש מנות במשמרת',KOL);openCook(3,()=>{showCard('פריצה!','הכנופיה פורצת לחניה של קולינה!\nצא מהמטבח ותגן על המסעדה.','לצאת עם המחבת',()=>{state='play';M.ph='def1';if(P.car){P.car.ai=null;P.car=null}const f=findFree(KOL.x,KOL.y);P.x=f.x;P.y=f.y;setObj('הדוף את הכנופיה מהחניה של קולינה',null);ring(KOL,16,260,['pistol','uzi','bat','shot'],{alert:true})})})}
 if(i===2){M.ph='go';setRoute('הבא את המשלוח לנמל דרך כל הנקודות',2,VILLA,22,from);if(!from)placeAt(KOL,M.cps[0],1);
   along(DRIVE[2][0],380).slice(0,6).forEach((p,k)=>{if(dist(p,P)<900)return;const g=mkCar(p.x,p.y,p.a+Math.PI,'#151515','gang');g.gang=true;g.crew=2});ring(VILLA,16,200,['ak','pistol','uzi','shot'])}
 if(i===3){M.ph='go';setRoute('הגע למחסן הכנופיה וחלץ את הכלבים',3,WARE,0,from);dogs=[{x:CAGE.x-8,y:CAGE.y,col:'#a8622f',a:0,free:false},{x:CAGE.x+8,y:CAGE.y+4,col:'#b9773f',a:1,free:false}];
   ring(WARE,13,130,['ak','m4','uzi','shot','pistol','rpg','bat']);ring(WARE,13,300,['uzi','ak','pistol','m4','shot','bat']);spawnEnemy(WARE.x,WARE.y,'m4',{boss:true});spawnEnemy(WARE.x+60,WARE.y-40,'shot',{boss:true})}
 };
 if(skipCard){const D=DRIVE[i],c=D?[...along(...D),D[0]]:[];placeAt(from?c[from-1]:STARTS[i],D&&(from<c.length-1?c[from]:null),i===2);go()}else showCard(STORY[i].t,STORY[i].p,STORY[i].b,go)}
function missionUpdate(dt){tellTurns();
 if(M.timer>0){M.timer-=dt;if(M.timer<=0){M.timer=0;fail(M.i===0?'איחרת למשמרת! השף צועק.':'המשלוח התקרר. הלקוח ביטל.');return}}
 const near=m=>m&&Math.hypot(P.x-m.x,P.y-m.y)<90;
 if(M.i===0&&M.ph==='drive'&&lastCp()&&near(KOL)){M.ph='done';P.money+=100;showCard('הגעת בזמן!','השף מסתכל על השעון ומהנהן. "יאללה, לבש סינר."','המשך',()=>startMission(1))}
 if(M.i===1&&M.ph==='def1'&&enemies.every(e=>e.hp<=0)){M.ph='def2';toast('גל שני!');ring(KOL,12,280,['ak','uzi','shot','rpg','pistol','bat'],{alert:true})}
 else if(M.i===1&&M.ph==='def2'&&enemies.every(e=>e.hp<=0)){M.ph='def3';toast('גל אחרון!');ring(KOL,14,290,['m4','uzi','shot','ak','pistol','bat','rpg'],{alert:true});spawnEnemy(KOL.x+220,KOL.y+60,'m4',{boss:true,alert:true})}
