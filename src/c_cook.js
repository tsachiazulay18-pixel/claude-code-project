const KID='פסטה ילד',DISH=['ניוקי ריקוטה','ניוקי עננים','פסטה א לימונה','פסטה ארביאטה','ביף בורגיניון','שיפוד שרימפס'];
/* each dish: seconds on each side and the green part of the bar. The kid's pasta cooks faster, jumps the queue and has its own clock */
const SPEED={dish:{t1:4.6,t2:4.2,a:[45,72],b:[58,92]},kid:{t1:2.8,t2:2.5,a:[40,82],b:[50,96]}},KIDT=14;
const CK={pans:[],orders:[],need:3,served:0,t:0,done:null,kidIn:0};
const spOf=o=>o&&o.kid?SPEED.kid:SPEED.dish;
function addOrder(o){if(o.kid){let i=0;while(i<CK.orders.length&&CK.orders[i].kid)i++;CK.orders.splice(i,0,o)}else CK.orders.push(o)}
/* a kid's order comes every 3-4 dishes, never two waiting at once */
function newOrder(){const busy=CK.orders.some(o=>o.kid)||CK.pans.some(p=>p.s!=='empty'&&p.o&&p.o.kid);if(--CK.kidIn<=0&&!busy){CK.kidIn=3+Math.floor(Math.random()*2);addOrder({d:KID,kid:true,left:KIDT,late:false});return}addOrder({d:DISH[Math.floor(Math.random()*DISH.length)]})}
function openCook(need,done){state='cook';CK.need=need;CK.served=0;CK.t=80;CK.done=done;CK.orders=[];CK.kidIn=2;
 CK.pans=[0,1,2,3,4,5].map(()=>({s:'empty',p:0,o:null}));while(CK.orders.length<6)newOrder();$('cook').hidden=false;
 $('pans').innerHTML=CK.pans.map((_,i)=>`<button type="button" class="pan" id="pan${i}"><span class="dn"></span><span class="st"></span><span class="bar"><i></i><b></b></span></button>`).join('');
 CK.pans.forEach((pn,i)=>$('pan'+i).onclick=()=>tapPan(i))}
const inZ=(p,z)=>p.p>=z[0]&&p.p<=z[1];
function tapPan(i){const p=CK.pans[i],k=spOf(p.o);initAudio();
 if(p.s==='empty'){if(!CK.orders.length)return;p.o=CK.orders.shift();p.s='c1';p.p=0;snd('clang')}
 else if(p.s==='c1'){if(inZ(p,k.a)){p.s='c2';p.p=0;snd('pan')}else{p.p+=18;toast('מוקדם מדי!',.7)}}
 else if(p.s==='c2'){if(inZ(p,k.b)){const o=p.o,fast=o.kid&&!o.late;p.s='empty';p.o=null;CK.served++;P.money+=fast?50:30;if(fast)CK.t+=4;snd('pan');toast(fast?'הילד מרוצה! +₪50':'הוגש! '+o.d,.9);if(CK.orders.length<6)newOrder();
   if(CK.served>=CK.need){$('cook').hidden=true;const d=CK.done;CK.done=null;state='card';d&&d()}}else{p.p+=15;toast('עוד לא מוכן',.7)}}
 else if(p.s==='burnt'){const o=p.o;p.s='empty';p.o=null;p.p=0;if(o.kid)addOrder(o);else CK.orders.splice(CK.orders.findIndex(q=>!q.kid)<0?CK.orders.length:CK.orders.findIndex(q=>!q.kid),0,o)}}
function cookUpdate(dt){CK.t-=dt;for(const o of[...CK.orders,...CK.pans.map(p=>p.o)])if(o&&o.kid&&!o.late&&(o.left-=dt)<=0){o.late=true;CK.t-=6;snd('hit');toast('הילד בוכה! −6 שניות',1.2)}
 if(CK.t<=0){$('cook').hidden=true;fail('השף זרק אותך מהמטבח – יותר מדי מנות התעכבו.');return}
 const kt=o=>o.kid?o.late?' · דחוף!':' · '+Math.ceil(o.left):'';
 CK.pans.forEach((p,i)=>{const k=spOf(p.o);if(p.s==='c1')p.p+=dt*100/k.t1;if(p.s==='c2')p.p+=dt*100/k.t2;if((p.s==='c1'||p.s==='c2')&&p.p>100){p.s='burnt';snd('hit')}
  const el=$('pan'+i);if(!el)return;const f=p.s==='c1'&&inZ(p,k.a),r=p.s==='c2'&&inZ(p,k.b);el.className='pan'+(p.o&&p.o.kid?' kid':'')+(f?' flip':r?' ready':p.s==='burnt'?' burnt':'');
  el.querySelector('.dn').textContent=p.s==='empty'?'מחבת פנויה':p.o.d+kt(p.o);
  el.querySelector('.st').textContent={empty:CK.orders.length?'הקש להניח מנה':'אין הזמנות',c1:f?'הפוך עכשיו!':'מטגן…',c2:r?'הגש עכשיו!':'מבשל…',burnt:'נשרף! הקש לנקות'}[p.s];
  const z=el.querySelector('.bar i'),n=el.querySelector('.bar b'),g=p.s==='c1'?k.a:p.s==='c2'?k.b:null;if(g){z.style.left=g[0]+'%';z.style.width=g[1]-g[0]+'%'}else z.style.width='0';n.style.left=clamp(p.p,0,100)+'%';n.style.display=g?'':'none'});
 $('served').textContent=CK.served;$('need').textContent=CK.need;$('ctime').textContent='זמן: '+Math.ceil(CK.t);$('orders').innerHTML=CK.orders.map(o=>`<span${o.kid?' class="kid"':''}>${o.d+kt(o)}</span>`).join('')}
