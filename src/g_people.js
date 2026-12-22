/* ---- people: smooth jointed bodies, 1.8 m tall. Local axes: x forward, y up, z right ---- */
const HM=[{},{}];let peopleBuf=null;const SKIN=['#c98f6b','#b27850','#dcab88','#8f5c3c'],HAIR=['#1c1613','#3a2618','#5b4a3c','#141414'];
if(gl){const out=[];
 // skin of a body part: rings [y, forward offset, half depth, half width] joined smoothly, both ends rounded off
 const tube=(R,n,cf)=>{const g=[],N=[];for(const r of R){const q=[];for(let j=0;j<=n;j++){const a=j/n*6.28318,c=Math.cos(a),s=Math.sin(a),e=r[4]||1;q.push([r[1]+Math.sign(c)*Math.abs(c)**e*r[2],r[0],(r[5]||0)+Math.sign(s)*Math.abs(s)**e*r[3]])}g.push(q);N.push(q.map(()=>[0,0,0]))}
  const F=[];for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++)F.push([[i,j],[i+1,j],[i+1,j+1]],[[i,j],[i+1,j+1],[i,j+1]]);
  for(const t of F){const[p,q,o]=t.map(([a,b])=>g[a][b]),u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],v=[o[0]-p[0],o[1]-p[1],o[2]-p[2]],m=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(const[a,b]of t)for(let k=0;k<3;k++)N[a][b][k]+=m[k]}
  N.forEach(r=>{for(let k=0;k<3;k++)r[0][k]=r[n][k]=r[0][k]+r[n][k]});let sg=0;N.forEach((r,i)=>r.forEach((m,j)=>sg+=m[0]*(g[i][j][0]-R[i][1])+m[2]*(g[i][j][2]-(R[i][5]||0))));sg=sg<0?-1:1;
  for(const t of F)for(const[a,b]of t){const p=g[a][b],m=N[a][b],l=(Math.hypot(...m)||1)*sg,c=cf?cf(p):[1,1,1];out.push(p[0],p[1],p[2],m[0]/l,m[1]/l,m[2]/l,c[0],c[1],c[2])}};
 const caps=(R)=>{const a=R[0],b=R[R.length-1],o=[];const cap=(r,s)=>[[1,0],[.92,.4],[.7,.72],[.38,.93],[.02,1]].map(([k,h])=>[r[0]+s*h*Math.min(r[2],r[3])*.9,r[1],r[2]*k,r[3]*k,r[4],r[5]]);o.push(...cap(a,a[0]>b[0]?1:-1).reverse(),...R.slice(1,-1),...cap(b,a[0]>b[0]?-1:1));return o};
 const ball=(x,y,z,rx,ry,rz,n,cf)=>{const R=[];const m=Math.max(4,n>>1);for(let i=0;i<=m;i++){const a=i/m*Math.PI;R.push([y+Math.cos(a)*ry,x,Math.max(.0005,Math.sin(a)*rx),Math.max(.0005,Math.sin(a)*rz),1,z])}tube(R,n,cf)};
 [14,7].forEach((n,L)=>{const M=HM[L],mk=(k,f)=>{const s=out.length/9;f();M[k]={s,n:out.length/9-s}};
  mk('thigh',()=>tube(caps([[0,0,.092,.09],[-.12,.004,.092,.086],[-.3,.004,.072,.07],[-.44,0,.06,.06]]),n));
  mk('shin',()=>tube(caps([[0,0,.061,.06],[-.1,-.014,.066,.06],[-.2,-.012,.06,.055],[-.34,0,.05,.048],[-.42,0,.05,.048]]),n));
  mk('foot',()=>{const s=out.length;tube(caps([[-.085,0,.045,.045],[.0,0,.052,.05],[.1,-.002,.044,.056],[.19,-.012,.03,.05]]),n);for(let i=s;i<out.length;i+=9){for(const o of[i,i+3]){const x=out[o],y=out[o+1];out[o]=y;out[o+1]=x}if(out[i+1]<-.045)out[i+1]=-.045}});
  mk('torso',()=>tube(caps([[-.09,0,.105,.15,.85],[0,0,.112,.16,.85],[.12,.004,.1,.142,.85],[.24,.008,.108,.156,.82],[.38,.008,.122,.186,.8],[.46,0,.114,.19,.85],[.51,-.003,.094,.165,.9],[.548,-.006,.072,.105,1],[.575,-.006,.055,.066]]),n+4));
  mk('pelvis',()=>tube(caps([[-.125,0,.098,.14,.85],[-.08,0,.116,.16,.85],[-.05,0,.118,.163,.85]]),n+4));
  mk('arm',()=>tube(caps([[.012,0,.05,.046],[-.03,0,.057,.053],[-.09,0,.056,.052],[-.2,0,.049,.047],[-.3,0,.044,.043]]),n));
  mk('fore',()=>tube(caps([[0,0,.044,.043],[-.07,0,.046,.043],[-.18,0,.036,.034],[-.255,0,.027,.03]]),n));
  mk('hand',()=>{ball(0,-.055,0,.024,.06,.042,n);ball(.026,-.04,-.026,.014,.036,.014,Math.max(6,n-6));if(!L)for(let k=0;k<4;k++)ball(.008,-.108,-.028+k*.019,.012,.036,.0105,6)});
  mk('fist',()=>{ball(.008,-.05,0,.036,.044,.043,n);ball(.03,-.034,-.026,.015,.03,.015,Math.max(6,n-6))});
  SKIN.forEach((s,i)=>{const c=col(s),h=col(HAIR[i]),lip=[c[0]*.82,c[1]*.6,c[2]*.58];mk('head'+i,()=>{
    tube([[-.16,-.012,.058,.06],[-.06,-.01,.055,.056],[0,-.004,.054,.054]],n,()=>mix3(c,.93));
    tube([[-.035,.03,.004,.004],[-.03,.03,.034,.03],[-.01,.026,.054,.05],[.03,.012,.078,.064],[.08,.004,.09,.073],[.13,0,.096,.077],[.17,-.004,.093,.074],[.205,-.008,.074,.06],[.23,-.01,.043,.036],[.24,-.01,.003,.003]],n+4,p=>{if(i===1||i===3){if(p[1]<.03&&p[0]>.0)return mix3(h,1.25)}if(p[0]>.075&&p[1]>.045&&p[1]<.075)return mix3(c,.94);return c});
    if(L)return;ball(.099,.082,0,.012,.03,.0125,8,()=>c);ball(.108,.062,0,.0125,.012,.0175,8,()=>mix3(c,.97));
    for(const z of[-1,1]){ball(.078,.106,z*.033,.0115,.0095,.0165,8,()=>[.93,.92,.9]);ball(.0875,.106,z*.033,.0045,.007,.007,8,()=>[.16,.1,.07]);tube([[.121,.083,.006,.018,1,z*.034],[.128,.081,.006,.02,1,z*.035],[.132,.078,.003,.016,1,z*.035]],6,()=>mix3(h,1.1));ball(-.004,.092,z*.079,.02,.032,.009,8,()=>mix3(c,.95));ball(.07,.114,z*.034,.013,.009,.02,8,()=>mix3(c,.96))}
    ball(.088,.034,0,.009,.0055,.024,8,()=>lip);ball(.086,.0255,0,.009,.006,.02,8,()=>mix3(lip,1.08))});
   mk('hair'+i,()=>tube([[.06,-.05,.052,.075],[.11,-.03,.077,.0815],[.15,-.018,.088,.083],[.185,-.012,.09,.076],[.215,-.012,.073,.06],[.243,-.012,.042,.036],[.251,-.012,.003,.003]],n+2,()=>h))});
  mk('cap',()=>{tube([[.135,-.004,.103,.085],[.18,-.008,.103,.084],[.225,-.012,.082,.066],[.25,-.012,.045,.038],[.256,-.012,.003,.003]],n+2);tube([[.13,.06,.1,.06],[.137,.065,.105,.066],[.143,.06,.1,.06]],n)});
  mk('toque',()=>tube([[.15,-.006,.1,.082],[.24,-.008,.1,.084],[.25,-.008,.105,.09],[.3,-.012,.135,.125],[.36,-.014,.14,.13],[.4,-.014,.11,.1],[.415,-.014,.003,.003]],n+2));
  mk('box',()=>{const f=(a,b,c,d,m)=>{for(const p of[a,b,c,a,c,d])out.push(...p,...m,1,1,1)},h=.5;f([-h,h,-h],[-h,h,h],[h,h,h],[h,h,-h],[0,1,0]);f([-h,-h,-h],[h,-h,-h],[h,-h,h],[-h,-h,h],[0,-1,0]);f([-h,-h,-h],[-h,h,-h],[h,h,-h],[h,-h,-h],[0,0,-1]);f([-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h],[0,0,1]);f([-h,-h,-h],[-h,-h,h],[-h,h,h],[-h,h,-h],[-1,0,0]);f([h,-h,-h],[h,h,-h],[h,h,h],[h,-h,h],[1,0,0])});
  mk('disc',()=>tube([[-.02,0,.004,.004],[-.02,0,.2,.2],[.02,0,.235,.235],[.026,0,.225,.225],[-.008,0,.19,.19],[-.008,0,.003,.003]],n+6));
 });
 peopleBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,peopleBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(out),gl.STATIC_DRAW)}
/* phase and speed of every walker come from the ground he really covers, so feet do not slide */
function animate(o,dt){if(o.lx0===undefined){o.lx0=o.x;o.ly0=o.y;o.ph=Math.random()*6;o.av=0;o.hip=0}const dx=(o.x-o.lx0)*S,dy=(o.y-o.ly0)*S;o.lx0=o.x;o.ly0=o.y;if(dt<=0)return;const v=Math.hypot(dx,dy)/dt;if(v>30)return;o.av+=(v-o.av)*Math.min(1,dt*9);
 let rel=0,back=1;if(v>.25){rel=adiff(o.a,Math.atan2(dy,dx));if(Math.abs(rel)>1.8){rel=adiff(Math.PI,rel);back=-1}}o.hip+=(clamp(rel,-1.1,1.1)-o.hip)*Math.min(1,dt*8);o.ph+=back*6.28318*v*dt/clamp(.72+.42*v,.9,3.6)}
const v3=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
let RO=null,RL=HM[0]; // root frame of the body being drawn
const toRoot=p=>[RO.o[0]+(RO.f[0]*p[0]+RO.u[0]*p[1]+RO.r[0]*p[2])*RO.s,RO.o[1]+(RO.f[1]*p[0]+RO.u[1]*p[1]+RO.r[1]*p[2])*RO.s,RO.o[2]+(RO.f[2]*p[0]+RO.u[2]*p[1]+RO.r[2]*p[2])*RO.s],dirRoot=p=>[RO.f[0]*p[0]+RO.u[0]*p[1]+RO.r[0]*p[2],RO.f[1]*p[0]+RO.u[1]*p[1]+RO.r[1]*p[2],RO.f[2]*p[0]+RO.u[2]*p[1]+RO.r[2]*p[2]];
function bone(k,at,up,fw,c,sk=2,sc){const u=unit(up),r=unit(cross(fw,u)),f=cross(u,r),F=dirRoot(f),Y=dirRoot(u),Z=dirRoot(r),o=toRoot(at),s=RO.s,a=sc?sc[0]:1,b=sc?sc[1]:1,d=sc?sc[2]:1,m=RL[k];MM.set([F[0]*s*a,F[1]*s*a,F[2]*s*a,0,Y[0]*s*b,Y[1]*s*b,Y[2]*s*b,0,Z[0]*s*d,Z[1]*s*d,Z[2]*s*d,0,o[0],o[1],o[2],1]);
 gl.uniformMatrix4fv(U.uM,false,MM);gl.uniform1f(U.uVC,c?0:1);gl.uniform1f(U.uSk,sk);if(c)gl.uniform4f(U.uCol,c[0],c[1],c[2],1);gl.drawArrays(gl.TRIANGLES,m.s,m.n)}
/* elbow of an arm reaching from the shoulder s to the hand h */
function elbow(s,h,out){const a=.3,b=.265;let d=v3(h,s,-1),l=Math.hypot(...d);const m=Math.min(l,a+b-.004);d=unit(d);h=v3(s,d,m);const x=(a*a-b*b+m*m)/(2*m),y=Math.sqrt(Math.max(0,a*a-x*x));let p=[-.25,-1,out*.55];const k=p[0]*d[0]+p[1]*d[1]+p[2]*d[2];p=unit(v3(p,d,-k));return[v3(v3(s,d,x),p,y),h]}
function person(x,y,a,o){const s=(o.s||1),far=Math.hypot(x-P.x,y-P.y)>420;RL=HM[far?1:0];if(person.b!==1){bindBuf(peopleBuf);person.b=1}gl.uniform1f(U.uEm,0);
 const id=o.look||0,shirt=o.hurt>0?C('#c8403a'):C(o.body),legs=C(o.legs||'#2b2f38'),shoe=C('#201d1b'),skin=col(SKIN[id%4]),slv=o.bare?skin:shirt,ca=Math.cos(a),sa=Math.sin(a);
 if(o.lying){RO={o:[x*S-ca*.5*s,.14*s,y*S-sa*.5*s],f:[0,1,0],u:[ca,0,sa],r:[-sa,0,ca],s};RO.r=cross(RO.f,RO.u);
  for(const q of[-1,1]){const h=[0,.9,q*.09],k=[.03,.47,q*(.13+.04*q)],f=[0,.05,q*.2];bone('thigh',h,v3(h,k,-1),[1,0,0],legs);bone('shin',k,v3(k,f,-1),[1,0,0],legs);bone('foot',f,[.35,1,0],[1,0,q*.8],shoe,0);const S0=[0,1.44,q*.2],E=[-.02,1.2+q*.08,q*.4],W0=[-.02,1.1+q*.28,q*.55];bone('arm',S0,v3(S0,E,-1),[1,0,0],shirt);bone('fore',E,v3(E,W0,-1),[1,0,0],slv,o.bare?1:2);bone('hand',W0,v3(E,W0,-1),[1,0,0],skin,1)}
  bone('torso',[0,.97,0],[0,1,0],[1,0,0],shirt);bone('pelvis',[0,.97,0],[0,1,0],[1,0,0],legs);bone('head'+id%4,[0,1.62,0],[0,1,0],[1,0,.5],null,1);bone('hair'+id%4,[0,1.62,0],[0,1,0],[1,0,.5],null,0);gl.uniform1f(U.uSk,0);return}
 const A=o.an||o,v=(A.av||0)/s,ph=A.ph||0,run=clamp((v-2.2)/2.6,0,1),amp=clamp(v/1.5,0,1),hp=A.hip||0,w=o.w!=null?WP[o.w]:null,gun=w&&w.k!=='melee'&&w.k!=='throw',t=time*1.7+id;
 // legs: thigh swings, the knee bends while the leg travels forward, the lower foot carries the body
 const chp=Math.cos(hp),shp=Math.sin(hp),LG=[-1,1].map(q=>{const p=ph+(q>0?Math.PI:0),sw=Math.sin(p),fo=Math.max(0,Math.cos(p+.35)),th=amp*((.40+.34*run)*sw+.05+.16*run),kn=.07+amp*((.95+.75*run)*Math.pow(fo,1.4)+.10*run+.12*Math.max(0,Math.sin(p+.9))),sh2=th-kn,x1=Math.sin(th)*.44,y1=-Math.cos(th)*.44,x2=x1+Math.sin(sh2)*.42,y2=y1-Math.cos(sh2)*.42,toe=amp*(.22*Math.max(0,Math.sin(p-.2))-(.55+.35*run)*Math.max(0,-Math.sin(p+.15))*.9);return{q,x1,y1,x2,y2,toe,low:y2-.05-Math.max(0,-toe)*.1}});
 const py=-Math.min(LG[0].low,LG[1].low)+run*amp*.05*Math.abs(Math.cos(ph)),lean=.03+.13*run*amp,roll=Math.cos(ph)*.02*amp,tw=Math.sin(ph)*.10*amp*(gun?.3:1);
 RO={o:[x*S,0,y*S],f:[ca,0,sa],u:[0,1,0],r:[-sa,0,ca],s};
 for(const g of LG){const R=(x,z)=>[x*chp-z*shp,x*shp+z*chp],h0=R(0,g.q*.085),a1=R(g.x1,g.q*.08),a2=R(g.x2,g.q*.075),H0=[h0[0],py,h0[1]],K=[a1[0],py+g.y1,a1[1]],F=[a2[0],py+g.y2,a2[1]],fd=[chp,0,shp];bone('thigh',H0,v3(H0,K,-1),fd,legs);bone('shin',K,v3(K,F,-1),fd,legs);bone('foot',F,[-Math.sin(g.toe)*chp,Math.cos(g.toe),-Math.sin(g.toe)*shp],fd,shoe,0)}
 // trunk leans into the walk and turns against the hips
 const up=unit([lean,1,roll]),fw=[Math.cos(tw),0,Math.sin(tw)],T0=[0,py+.06,0],br=1+.012*Math.sin(t);bone('torso',T0,up,fw,shirt,2,[br,1,1]);bone('pelvis',T0,up,fw,legs);if(!far)bone('box',v3(T0,up,-.06),up,fw,C('#1a1614'),0,[.232,.045,.325]);
 const at=(u,z,f=0)=>v3(v3(v3(T0,up,u),[-Math.sin(tw),0,Math.cos(tw)],z),fw,f),nk=at(.6,0,.01);
 bone('head'+id%4,nk,unit([lean*.3,1,0]),[1,0,0],null,1);if(o.chef)bone('toque',nk,[0,1,0],[1,0,0],C('#f7f6f2'));else if(o.hat)bone('cap',nk,[0,1,0],[1,0,0],C(o.hat));else bone('hair'+id%4,nk,[0,1,0],[1,0,0],null,0);
 const sv=o.swing>0?Math.sin((1-o.swing/.22)*Math.PI):0,wb=(p,sx,sy,sz,c)=>bone('box',p,[0,1,0],[1,0,0],C(c),0,[sx,sy,sz]);
 for(const q of[-1,1]){const S0=at(.468,q*.178);let H,E;
  if(gun){const L=w.L,ax=.14,gy=py+.47;if(L<.5)H=[.47,gy,q*.022+.02];else H=q>0?[.24,gy-.05,.12]:[.27+Math.min(.27,L*.3),gy-.02,.06]}
  else if(q>0&&w&&(w.pan||w.n!=='אגרופים')||q>0&&o.swing>0)H=o.swing>0?[.3+.24*sv,py+.42+.2*(1-sv),.2-.22*sv]:null;
  if(H)[E,H]=elbow(S0,H,q);else{const sw=-(q>0?Math.sin(ph+Math.PI):Math.sin(ph))*amp*(.42+.35*run)+.03,bd=.18+.12*Math.max(0,sw)+run*amp*1.25+(q>0&&w&&w.k!=='gun'&&!run?.5:0),ot=q*(.10-.03*run);E=v3(S0,unit([Math.sin(sw),-Math.cos(sw),ot]),.3);H=v3(E,unit([Math.sin(sw+bd),-Math.cos(sw+bd),ot*.2-q*run*.25]),.265)}
  const d=v3(E,H,-1);bone('arm',S0,v3(S0,E,-1),[1,0,0],shirt);bone('fore',E,d,[1,0,.001],slv,o.bare?1:2);bone(w&&(gun||q>0)||run>.5?'fist':'hand',H,d,[1,0,.001],skin,1);
  if(q>0&&w&&!gun){const f=unit(v3(H,E,-1)),hx=unit([f[0]+.5,f[1]*.4+(o.swing>0?.2:.05),f[2]]),tip=k=>v3(H,hx,k);if(w.pan){bone('box',tip(.2),cross(hx,[0,0,1]),hx,C('#3b3b3d'),0,[.3,.025,.035]);const m=tip(.52);bone('disc',m,unit(o.swing>0?[.3,.2,-1]:[-hx[1],Math.abs(hx[0])+.01,0]),[1,0,0],C('#232325'),0)}else if(w.n.includes('מחבט'))bone('thigh',tip(-.05),v3([0,0,0],hx,-1),[0,1,.01],C('#b08a5a'),0,[.42,1.7,.42]);else if(w.n==='סכין')bone('box',tip(.16),cross(hx,[0,0,1]),hx,C('#cfd2d4'),0,[.2,.035,.012]);else if(w.k==='throw')bone('fist',tip(.02),[0,1,0],[1,0,0],C(w.t==='g'?'#3a5a2a':'#7a3a1a'),0,[1.3,1.5,1.3])}}
 if(gun){const L=w.L,gy=py+.5,c=w.c||(w.k==='rocket'?'#4a5a3a':'#1c1d1f'),x0=L<.5?.44:.12;wb([x0+L*.42,gy,.05],L*.7,w.hv?.13:.055,w.hv?.12:.045,c);wb([x0+L*.86,gy+.012,.05],L*.3,.024,.024,'#111214');if(L<.5)wb([.47,gy-.06,.05],.045,.12,.035,c);else{wb([x0+.02,gy-.02,.06],.2,.09,.04,w.hv||w.k==='rocket'?c:/AK|שוטגן|צלפים/.test(w.n)?'#6b452a':c);wb([x0+L*.36,gy-.1,.05],.05,.17,.03,'#17181a')}}
 gl.uniform1f(U.uSk,0);gl.uniform1f(U.uVC,0)}
/* rounded arm for the first-person view, reaching to a hand position */
function armFP(h,f,u,r,sleeve,side=1){bindBuf(peopleBuf);RL=HM[0];const e=[0,1,2].map(i=>h[i]-f[i]*.245-u[i]*.09+r[i]*.05*side),d=e.map((v,i)=>v-h[i]);RO={o:[0,0,0],f:[1,0,0],u:[0,1,0],r:[0,0,1],s:1};bone('fore',e,d,u,sleeve,2,[1.25,1,1.25]);bone('fist',h,d,u,col(SKIN[0]),1,[1.05,1.05,1.05]);gl.uniform1f(U.uSk,0);gl.uniform1f(U.uVC,0);bindBuf(cubeBuf)}
