/* ================= self driving while the gas is held =================
   follows the yellow route (or the street, when there is no target), brakes for bends, keeps its distance and overtakes; touching the wheel hands control back */
/* the player's car is TF times as fast as the drive was tuned for: it is worked out in NS small steps a frame, at a TF-th of the speed, so every bend and gap is judged as finely as before */
const TF=2.5,NS=Math.ceil(TF),YAW=2;
const AP={stop:false,arr:false,Q:[],src:null,t:0,on:false,lead:false,leg:null,legI:-1};
const apRate=v=>v<60?v/60*2.3:2.3-1.25*Math.min(1,(v-60)/270)-.4*clamp((v-330)/660,0,1);
/* no target: straight on along the street, through roundabouts */
function streetAhead(c,A=c.a){const q=nearRoad(c.x,c.y,0,12);AP.dead=false;if(!q)return[];let e=q.e,dir=Math.cos(adiff(q.a,A))>=0?1:-1,ref=A,o=[[q.x,q.y]],L=0,s=dir>0?q.s:e.len-q.s;
 for(let n=0;n<40&&L<3200;n++){const P2=dir>0?e.p:[...e.p].reverse(),C2=cumul(P2);for(let i=0;i<P2.length;i++)if(C2[i]>s)o.push(P2[i]);L+=e.len-s;s=0;const z=ptOn(P2,C2,e.len-4).a;if(!e.rt)ref=z;const nd=dir>0?e.b:e.a;let b=null,bk=1e9;
  for(const i of ND[nd].e){const g=ED[i];if(g===e)continue;const d=g.a===nd?1:-1;if(g.one&&g.one!==d)continue;const h=ptOn(g.p,g.c,d>0?Math.min(12,g.len):Math.max(0,g.len-12)).a+(d>0?0:Math.PI),t=Math.abs(adiff(e.rt?ref:z,h));const k=e.rt?(g.rt?.75:t):t+(g.w<4?.5:0);if(k<bk&&t<2.6){bk=k;b=[g,d]}}
  if(!b){AP.dead=true;break}[e,dir]=b}return o}
function apPlan(c){let g=[],end=false;AP.arr=false;if(route.length>2&&(wayp||M.marker)){g=route.slice(1,-1);end=true;if(!wayp&&M.cps&&M.cps[M.cp]===M.marker&&M.cp+1<M.cps.length){if(AP.legI!==M.cp||AP.legC!==M.cps){AP.legI=M.cp;AP.legC=M.cps;AP.leg=pathBetween(M.marker,M.cps[M.cp+1]).slice(1,-1)}g=g.concat(AP.leg);end=false}}
 if(end){const z=g[g.length-1];if(Math.hypot(z[0]-c.x,z[1]-c.y)<115){AP.arr=true;AP.Q=[];return}}
 if(g.length<2){g=streetAhead(c,c.apU>0?c.apA:c.a);if(AP.dead&&!(c.apU>0)&&plen(g)<110){c.apU=4;c.apA=c.a+Math.PI;g=streetAhead(c,c.apA)}end=AP.dead}
 const Q=AP.Q=[];AP.end=1e9;if(g.length<2)return;let acc=0,nx=0;for(let i=1;i<g.length&&nx<3200;i++){const x0=g[i-1][0],y0=g[i-1][1],dx=g[i][0]-x0,dy=g[i][1]-y0,l=Math.hypot(dx,dy);if(l<.5)continue;const a=Math.atan2(dy,dx);while(nx<=acc+l&&nx<3200){const t=(nx-acc)/l;Q.push({x:x0+dx*t,y:y0+dy*t,a,h:0,cap:330,v:990});nx+=12}acc+=l}
 if(end&&nx<3200)AP.end=Q.length*12;let r=null;
 for(let i=0;i<Q.length;i++){const p=Q[i];if(i%5===0)r=nearRoad(p.x,p.y,0,1);if(r){const e=r.e;p.h=e.one&&e.w<7?0:e.w*2;p.two=!e.one;p.cap=e.cl===0||e.maj?990:e.w>=7?560:330}
  const t=(k)=>{const A=Q[Math.max(0,i-k)],B=Q[Math.min(Q.length-1,i+k)];return Math.abs(adiff(A.a,B.a))},k1=t(3),k2=t(10);
  let v=p.cap;if(k1>.04)v=Math.min(v,Math.max(62,(40/k1-40)/.28));if(k2>.04){const R=240/k2;for(let j=0,u=v;j<4;j++){u=Math.min(v,apRate(u)*.8*R);if(j===3)v=Math.max(62,u)}v=Math.min(v,Math.max(32,YAW*R/TF))}p.v=v}}
function autoDrive(c,dt){AP.t-=dt;c.apU=Math.max(0,(c.apU||0)-dt);if(AP.t<=0||AP.src!==route||AP.car!==c){if(AP.t<=0&&route.length>2)findRoute();AP.t=.8;AP.src=route;AP.car=c;apPlan(c)}
 if(AP.arr||AP.stop){AP.lead=false;return{thr:c.sp>8?-1:0,st:0}}
 const Q=AP.Q;if(Q.length<3)return null;let i0=0,bd=1e9;for(let i=0;i<Math.min(Q.length,130);i++){const d=Math.hypot(Q[i].x-c.x,Q[i].y-c.y)+i*.02;if(d<bd){bd=d;i0=i}}
 const v=Math.max(0,c.sp),N=Q.length,reach=Math.min(N-1,i0+Math.ceil((90+v*v/900)/12));let want=bd>90?200:Q[i0].cap;
 for(let i=i0;i<=reach;i++)want=Math.min(want,Math.sqrt(Q[i].v*Q[i].v+2*420*Math.max(0,(i-i0)*12-20)));
 if(AP.end<1e9)want=Math.min(want,Math.sqrt(2*420*Math.max(0,AP.end-i0*12-(AP.dead?70:30))));if(AP.dead&&want<20&&!(c.apU>0)){AP.t=0;want=20}
 // the cars around, placed along the way ahead
 const lane=c.apL??1,R=[];for(const o of cars){if(o===c||o.gone||Math.abs(o.x-c.x)+Math.abs(o.y-c.y)>1900)continue;let b=1e9,k=0;for(let i=Math.max(0,i0-8);i<N;i++){const d=Math.abs(Q[i].x-o.x)+Math.abs(Q[i].y-o.y);if(d<b){b=d;k=i}}if(b>75)continue;const q=Q[k],dx=o.x-q.x,dy=o.y-q.y;R.push({s:(k-i0)*12,l:-dx*Math.sin(q.a)+dy*Math.cos(q.a),v:o.sp/TF*Math.cos(adiff(o.a,q.a)),h:q.h})}
 const free=L=>{let w=990;for(const o of R){if(Math.abs(o.l-o.h*L)>19)continue;if(L!==lane&&o.s>-80-Math.max(0,o.v-v)&&o.s<75)return 0;if(o.s<20)continue;if(o.v<-5){if(o.s<(v-o.v)*1.8+160)return L===1?Math.sqrt(840*Math.max(0,o.s/2-50)):0;continue}w=Math.min(w,Math.sqrt(Math.max(0,o.v)**2+840*Math.max(0,o.s-56-v*.12)))}return w};
 const ml=-(c.x-Q[i0].x)*Math.sin(Q[i0].a)+(c.y-Q[i0].y)*Math.cos(Q[i0].a);
 c.apP=Math.max(0,(c.apP||0)-dt);let f=free(lane);const h=Q[i0].h,back=free(1);
 if(lane!==1&&(h===0||back>=Math.min(want,f)*.92)){c.apL=1;f=back}
 else if(lane===1&&h&&want>150&&f<want-50){const m=free(0),g=m>f+60?0:free(-1);if(m>f+60){c.apL=0;f=m}else if(g>f+60){c.apL=-1;f=g}}
 for(const o of R)if(o.s>15&&o.v>-5&&Math.abs(o.l-ml)<23)f=Math.min(f,Math.sqrt(Math.max(0,o.v)**2+1100*Math.max(0,o.s-46)));
 if(c.apP>0)f=Math.max(f,95);AP.lead=f<want-25;want=Math.min(want,f);
 // standing still for a moment: squeeze past, then back off
 if(Math.abs(c.sp)<14&&!(AP.end<1e9&&AP.end-i0*12<60)){c.apS=(c.apS||0)+dt;if(c.apS>1.2&&c.apP<=0&&c.apS<2.4)c.apP=2;if(c.apS>3){c.apR=.9;c.apS=0;c.apP=3.5}}else if(v>40)c.apS=0;
 const J=Math.min(N-1,i0+Math.max(3,Math.round((38+v*.28)/12))),q=Q[J];const e0=(c.apL===-1?-q.h-5:c.apL===0?0:q.h)+(c.apP>0?20:0);if(c.apU>0)want=Math.min(want,120);c.apO=c.apO===undefined?e0:c.apO+(e0-c.apO)*Math.min(1,dt*3.5);const tx=q.x-Math.sin(q.a)*c.apO,ty=q.y+Math.cos(q.a)*c.apO,e=adiff(c.a,Math.atan2(ty-c.y,tx-c.x)),D=Math.max(30,Math.hypot(tx-c.x,ty-c.y));
 if(c.apR>0){c.apR-=dt;return{thr:-1,st:-Math.sign(e)}}
 if(Math.abs(e)>1)want=Math.min(want,75);
 const st=Math.abs(e)>1.4?Math.sign(e):clamp(2*Math.max(v,30)*Math.sin(e)/D/Math.max(.3,apRate(Math.max(v,30))),-1,1);
 return{thr:c.sp>want+18?(c.sp>8?-1:0):clamp((want-c.sp)/30,0,1),st}}
