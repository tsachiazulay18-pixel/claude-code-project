/* ---- static world, built around the player in 128 m chunks and dropped again far behind him ---- */
const SV=[],PR=new Map(),CHK=new Map(),CS=128,VIEW=touchUI?640:800;const mt=(c,m)=>[Math.min(c[0],1)+2*m,c[1],c[2]];
const ckOf=(x,z)=>{const k=Math.floor(z/CS)*64+Math.floor(x/CS);let c=CHK.get(k);if(!c)CHK.set(k,c={x:(Math.floor(x/CS)+.5)*CS,z:(Math.floor(z/CS)+.5)*CS,r:91,n:0,nf:0,b:[],p:null,buf:null});return c};
const hr=(a,b)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263);h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function quad(a,b,c,d,n,cl){for(const p of[a,b,c,a,c,d])SV.push(p[0],p[1],p[2],n[0],n[1],n[2],cl[0],cl[1],cl[2])}
function tri(a,b,c,n,cl){for(const p of[a,b,c])SV.push(p[0],p[1],p[2],n[0],n[1],n[2],cl[0],cl[1],cl[2])}
function boxS(x1,y1,z1,x2,y2,z2,top,side){quad([x1,y2,z1],[x1,y2,z2],[x2,y2,z2],[x2,y2,z1],[0,1,0],top||side);quad([x1,y1,z1],[x1,y2,z1],[x2,y2,z1],[x2,y1,z1],[0,0,-1],side);quad([x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2],[0,0,1],side);quad([x1,y1,z1],[x1,y1,z2],[x1,y2,z2],[x1,y2,z1],[-1,0,0],side);quad([x2,y1,z1],[x2,y2,z1],[x2,y2,z2],[x2,y1,z2],[1,0,0],side)}
function boxR(cx,cy,cz,sx,sy,sz,ry,cl){const c=Math.cos(ry),s=Math.sin(ry),P=(x,y,z)=>[cx+x*c-z*s,cy+y,cz+x*s+z*c],hx=sx/2,hy=sy/2,hz=sz/2,v=[P(-hx,-hy,-hz),P(hx,-hy,-hz),P(hx,-hy,hz),P(-hx,-hy,hz),P(-hx,hy,-hz),P(hx,hy,-hz),P(hx,hy,hz),P(-hx,hy,hz)];
 quad(v[4],v[5],v[6],v[7],[0,1,0],cl);quad(v[0],v[1],v[5],v[4],[s,0,-c],cl);quad(v[3],v[2],v[6],v[7],[-s,0,c],cl);quad(v[0],v[3],v[7],v[4],[-c,0,-s],cl);quad(v[1],v[2],v[6],v[5],[c,0,s],cl)}
function mix3(a,f){return[a[0]*f,a[1]*f,a[2]*f]}
const right=(p,a,o)=>({x:p.x-Math.sin(a)*o,y:p.y+Math.cos(a)*o}); // o px to the right of travel
const clearAt=(x,y,r=0)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const t=tAt(x+i*T,y+j*T);if(t===ROAD||solid(t))return false}return true};
/* flat ground in 512 m cells; the layers are painted in order over one ground plane */
const LCL=new Map(),lcOf=(x,z)=>{const i=Math.floor(x/LCS),j=Math.floor(z/LCS),k=j*64+i;let c=LCL.get(k);if(!c)LCL.set(k,c={x:(i+.5)*LCS,z:(j+.5)*LCS,i,j,e:[],f:[],l:null,buf:null,o:null});return c};
for(const[i,j,l]of MD.land)lcOf(i*LCS+1,j*LCS+1).l=l;
for(const e of ED){const n=Math.max(1,Math.ceil(e.len/1600));for(let k=0;k<n;k++){const p=ptOn(e.p,e.c,e.len*(k+.5)/n);lcOf(p.x*S,p.y*S).e.push([e,e.len*k/n,e.len*(k+1)/n])}}
{const add=(w,f,c)=>{if(f.length<4)return;const p=pairs(f),q=cumul(p),e={p,c:q,len:q[q.length-1]},n=Math.max(1,Math.ceil(e.len/1600));for(let k=0;k<n;k++){const m=ptOn(p,q,e.len*(k+.5)/n);lcOf(m.x*S,m.y*S).f.push([e,e.len*k/n,e.len*(k+1)/n,w,c])}};
 for(const f of MD.streams)add(4,f,0);for(const[w,f]of MD.foot)add(w,f,1);for(const f of MD.rail)add(3.4,f,2)}
/* a ribbon along a centre line from s0 to s1, `o` px to the right of it, `w` metres wide */
function ribbon(e,s0,s1,o,w,c){const P=[ptOn(e.p,e.c,s0)];for(let k=0;k<e.p.length;k++)if(e.c[k]>s0+.5&&e.c[k]<s1-.5)P.push({x:e.p[k][0],y:e.p[k][1]});P.push(ptOn(e.p,e.c,s1));let l=null;
 for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[i],d=P[Math.min(P.length-1,i+1)],l1=Math.hypot(b.x-a.x,b.y-a.y),l2=Math.hypot(d.x-b.x,d.y-b.y);let ux=(l1?(b.x-a.x)/l1:0)+(l2?(d.x-b.x)/l2:0),uy=(l1?(b.y-a.y)/l1:0)+(l2?(d.y-b.y)/l2:0),u=Math.hypot(ux,uy)||1;ux/=u;uy/=u;const m=l1&&l2?Math.min(1.6,1/Math.max(.4,((b.x-a.x)*ux+(b.y-a.y)*uy)/l1)):1,h=w*4*m,R1=(o*m+h),R2=(o*m-h),q=[[(b.x-uy*R1)*S,0,(b.y+ux*R1)*S],[(b.x-uy*R2)*S,0,(b.y+ux*R2)*S]];
  if(l)quad(l[0],l[1],q[1],q[0],[0,1,0],c);l=q}}
const disc=(x,z,r,c)=>{for(let k=0;k<8;k++){const a=k*.7854,b=a+.7854;tri([x,0,z],[x+Math.cos(a)*r,0,z+Math.sin(a)*r],[x+Math.cos(b)*r,0,z+Math.sin(b)*r],[0,1,0],c)}};
const LCO=[['#958c78',5],['#8f8a56',5],['#71804a',5],['#6f7a44',5],['#99958c',4],['#55663a',5],['#66803f',5],['#cdb888',5],['#5f8a3e',5],['#5a5a5c',3],['#2f6076',6],['#2f93ad',6],['#8f897c',4]].map(([c,m])=>[c,m]);
let baseB=null,baseN=0;
function buildCell(c){SV.length=0;c.o=[0];const mark=()=>c.o.push(SV.length/9),X=c.i*LCS,Z=c.j*LCS;
 if(c.l)for(const[t,p,ix]of c.l){const k=mt(col(LCO[t][0]),LCO[t][1]);for(const i of ix)SV.push(X+p[i*2]/10,0,Z+p[i*2+1]/10,0,1,0,k[0],k[1],k[2])}
 mark();const wk=mt(col('#a39d92'),4),ends=(e,s0,s1,f)=>{if(!s0)f(ND[e.a]);if(s1>e.len-1)f(ND[e.b])};
 for(const[e,s0,s1,w,t]of c.f)if(t===0)ribbon(e,s0,s1,0,w,mt(col('#38606c'),6));
 for(const[e,s0,s1]of c.e)if(e.urb){ribbon(e,s0,s1,0,e.w+SIDE*2,wk);ends(e,s0,s1,n=>disc(n.x*S,n.y*S,e.w/2+SIDE,wk))}else ribbon(e,s0,s1,0,e.w+(e.maj?4:1.6),mt(col('#877d68'),5));
 for(const[e,s0,s1,w,t]of c.f)if(t===1)ribbon(e,s0,s1,0,w,mt(col(w>2.5?'#94876a':'#a59c89'),4));else if(t===2){ribbon(e,s0,s1,0,w,mt(col('#6d665c'),5));for(const o of[-6,6])ribbon(e,s0,s1,o,.16,col('#a09a92'))}
 mark();const rc=[mt(col('#48484b'),3),mt(col('#505052'),3),mt(col('#68645c'),3)];
 for(const[e,s0,s1]of[...c.e].sort((a,b)=>b[0].cl-a[0].cl)){const k=rc[e.maj?0:e.cl>7?2:1];ribbon(e,s0,s1,0,e.w,k);ends(e,s0,s1,n=>disc(n.x*S,n.y*S,e.w/2,k))}
 mark();const wt=col('#d9d6ca'),ye=col('#d8b54a'),jn=n=>ND[n].e.length>2;
 for(const[e,s0,s1]of c.e){if(e.w<5||e.cl>6)continue;const a=Math.max(s0,jn(e.a)?64:0),b=Math.min(s1,e.len-(jn(e.b)?64:0)),dash=(o,d,g)=>{for(let s=Math.ceil(a/(d+g))*(d+g);s+d<=b;s+=d+g)ribbon(e,s,s+d,o,.15,wt)};
  if(b>a+8){if(e.maj||e.one&&e.w>=6){const n=Math.max(1,Math.round(e.w/3.6)),h=e.w*4;for(let k=1;k<n;k++)dash(-h+k*e.w*8/n,24,40);ribbon(e,a,b,h-4,.15,wt);ribbon(e,a,b,4-h,.15,e.one?ye:wt)}else if(!e.one)dash(0,24,32)}
  // zebra crossings where a pavement meets the junction
  if(e.urb&&e.len>200&&(e.maj||e.w>=6))for(const[n,s,d]of[[e.a,46,1],[e.b,e.len-46,-1]]){if(!jn(n)||s<s0||s>=s1)continue;const h=e.w*4;for(let o=-h+5;o<h-3;o+=8.5)ribbon(e,Math.min(s,s+20*d),Math.max(s,s+20*d),o,.55,wt)}}
 mark();const f=new Float32Array(SV);SV.length=0;c.r=0;for(let i=0;i<f.length;i+=9)c.r=Math.max(c.r,Math.hypot(f[i]-c.x,f[i+2]-c.z));c.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW)}
function drawGround(eye,fy,fz){if(!baseB){SV.length=0;const w=MD.w,h=MD.h,g=mt(col('#8c8264'),5),s=mt(col('#2f6076'),6),q=(a,b,c,d,k)=>quad([a,0,b],[a,0,d],[c,0,d],[c,0,b],[0,1,0],k);q(-4000,-4000,w+4000,h+4000,g);q(-4000,-4000,0,h+4000,s);q(-4000,-4000,1880,0,s);baseN=SV.length/9;baseB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,baseB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(SV),gl.STATIC_DRAW);SV.length=0}
 bindBuf(baseB);gl.drawArrays(gl.TRIANGLES,0,6);gl.depthMask(false);gl.depthFunc(gl.ALWAYS);gl.drawArrays(gl.TRIANGLES,6,baseN-6);
 const L=[];for(const c of LCL.values()){if(!c.buf)continue;const dx=c.x-eye[0],dz=c.z-eye[2],d=Math.hypot(dx,dz);if(d-c.r<VIEW&&dx*fy+dz*fz>-c.r)L.push([c,d-c.r])}
 for(let p=0;p<4;p++)for(const[c,d]of L){const n=c.o[p+1]-c.o[p];if(!n||p===3&&d>260)continue;bindBuf(c.buf);gl.drawArrays(gl.TRIANGLES,c.o[p],n)}
 gl.depthFunc(gl.LESS);gl.depthMask(true)}
function bldGeo(b){const h=b.ht,north=b.cz<4200&&b.cx<3450,wc=col(b.wall),flr=Math.max(3.2,Math.floor(h/3.2+.06)*3.2),n0=b.id;
 const big=nearRoad(b.px,b.py,6,1),shops=b.kind==='flats'&&big&&big.d<b.D*4+260,red=b.kind==='house'&&b.ar/(b.W*b.D)>.9&&b.W<30&&b.ar>70&&(n0*7919%100)<(north?78:34);
 const b0=SV.length/9,m=b.kind==='ware'||b.kind==='stack'?0:b.kind==='kolina'||b.kind==='mall'?2:shops?1:7,rc=red?col(['#8a4a38','#94553d','#9a6248'][n0%3]):col(b.kind==='ware'?'#a7a8a6':b.kind==='kolina'?'#6e4426':'#b3aca0');
 b.wallC=mt(wc,m);b.roofC=red?rc:mt(rc,4);const plain=mix3(wc,.93),top=red?h:h+.6,cut=m?Math.min(flr,h):b.kind==='stack'?h*.86:h*.72,up=b.kind==='stack'?col('#a8382c'):b.kind==='ware'?mt(mix3(col(['#6f8796','#9a5a44','#7c8a6a','#8f9396'][n0%4]),1),0):plain;
 for(let i=0;i<b.N;i++){const j=(i+1)%b.N,x1=b.X[i],z1=b.Z[i],x2=b.X[j],z2=b.Z[j],l=Math.hypot(x2-x1,z2-z1)||1,n=[(z2-z1)/l,0,-(x2-x1)/l];quad([x1,0,z1],[x2,0,z2],[x2,cut,z2],[x1,cut,z1],n,b.wallC);if(top>cut+.05)quad([x1,cut,z1],[x2,cut,z2],[x2,top,z2],[x1,top,z1],n,up)}
 const tr=roofTri(b);for(let i=0;i<tr.length;i+=3){const p=k=>[b.X[tr[i+k]],h,b.Z[tr[i+k]]];tri(p(0),p(1),p(2),[0,1,0],b.roofC)}
 b.core=SV.length/9-b0;
 const L=(u,y,v)=>[b.cx+u*b.ca-v*b.sa,y,b.cz+u*b.sa+v*b.ca],bx=(u,y,v,su,sy,sv,c)=>{const p=L(u,y,v);boxR(p[0],y,p[2],su,sy,sv,b.an,c)},N=(u,y,v)=>[u*b.ca-v*b.sa,y,u*b.sa+v*b.ca];
 if(red){const r=Math.min(2.2,b.D*.22),u=b.W/2+.35,v=b.D/2+.35,k=Math.max(0,u-v);quad(L(-u,h,-v),L(u,h,-v),L(k,h+r,0),L(-k,h+r,0),N(0,.86,-.5),rc);quad(L(-u,h,v),L(-k,h+r,0),L(k,h+r,0),L(u,h,v),N(0,.86,.5),mix3(rc,.88));tri(L(-u,h,-v),L(-u,h,v),L(-k,h+r,0),N(-.5,.86,0),rc);tri(L(u,h,-v),L(k,h+r,0),L(u,h,v),N(.5,.86,0),mix3(rc,.92))}
 else if(b.kind==='house'||b.kind==='flats'){const wh=col('#e8e8e6'),pn=col('#2b3b4d');for(let k=0;k<(b.kind==='flats'?4:1);k++){const u=(k-1.5)*2.6*(b.kind==='flats'?1:.2),q=L(u,0,0);if(!inPoly(b,q[0],q[2]))continue;bx(u,h+1.5,0,1.5,.55,.55,wh);bx(u,h+.75,1.1,1.6,.12,1.5,pn);bx(u,h+.7,0,.1,1.2,.1,wh)}if(b.kind==='flats'){const q=L(b.W*.25,0,0);if(inPoly(b,q[0],q[2]))bx(b.W*.25,h+1.4,0,3.2,2.8,3.2,wc)}}
 if(b.kind==='tower'){const c=col('#d9d6cf');for(let y=4.15;y<h-2;y+=3.15)bx(0,y,0,b.W+.9,.27,b.D+.9,c);bx(0,h+1.6,0,b.W*.45,3.2,b.D*.45,c)}
 if(b.kind==='ware'){const q=col('#565b60');for(let i=0,k=0;i<b.N&&k<4;i++){const j=(i+1)%b.N,x1=b.X[i],z1=b.Z[i],dx=b.X[j]-x1,dz=b.Z[j]-z1,l=Math.hypot(dx,dz);if(l<14)continue;for(let s=8;s<l-6&&s<90;s+=16)boxR(x1+dx*s/l,1.9,z1+dz*s/l,4.4,3.8,.16,Math.atan2(dz,dx),q);k++}}
 if(b.kind==='kolina')kolinaFront(b);if(b.kind==='mall')mallGeo(b);if(b.shops)shopGeo(b)}
/* the restaurant front faces the end of the drive */
const KEND={x:RT[RT.length-1][0],y:RT[RT.length-1][1]};
function kolinaFront(b){let best=null,bd=1e9;const X=KEND.x*S,Z=KEND.y*S;for(let i=0;i<b.N;i++){const j=(i+1)%b.N,mx=(b.X[i]+b.X[j])/2,mz=(b.Z[i]+b.Z[j])/2,l=Math.hypot(b.X[j]-b.X[i],b.Z[j]-b.Z[i]),d=Math.hypot(mx-X,mz-Z);if(l>7&&d<bd){bd=d;best={mx,mz,l,a:Math.atan2(b.Z[j]-b.Z[i],b.X[j]-b.X[i])}}}
 if(!best)return;const{mx,mz,a}=best,l=Math.min(best.l,26),nx=Math.sin(a),nz=-Math.cos(a);b.front={x:mx+nx*5,z:mz+nz*5};labels.find(q=>q.t==='קולינה קיסריה').x=(mx+nx)/2;labels.find(q=>q.t==='קולינה קיסריה').y=(mz+nz)/2;labels.find(q=>q.t==='קולינה קיסריה').h=6.6;
 boxR(mx+nx*1.2,3.2,mz+nz*1.2,l,.25,2.4,a,col('#8a2a24'));boxR(mx+nx*.15,4.6,mz+nz*.15,l*.6,1.4,.3,a,col('#2a1a10'));
 for(let k=-2;k<=2;k++){const x=mx+nx*4.6+Math.cos(a)*k*l/5,z=mz+nz*4.6+Math.sin(a)*k*l/5;if(!clearAt(x/S,z/S))continue;boxS(x-.6,.75,z-.6,x+.6,.85,z+.6,0,col('#e8e0d0'));boxS(x-.06,0,z-.06,x+.06,2.5,z+.06,0,col('#dddddd'));boxS(x-1.4,2.4,z-1.4,x+1.4,2.6,z+1.4,0,col('#f0e6d0'))}}
/* a smooth lump of leaves: 6 sides, rounded normals */
function puff(x,y,z,rx,ry,c,t){const P=(a,h,k)=>[x+Math.cos(a)*rx*k,y+h*ry,z+Math.sin(a)*rx*k],N=p=>{const m=[(p[0]-x)/rx,(p[1]-y)/ry,(p[2]-z)/rx],l=Math.hypot(...m)||1;return m.map(v=>v/l)},v=(p,k)=>{const n=N(p);SV.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0]*k,c[1]*k,c[2]*k)};
 const top=[x,y+ry,z],bot=[x,y-ry*.75,z];for(let i=0;i<6;i++){const a=t+i*1.0472,b=a+1.0472,A=P(a,-.28,.96),B=P(b,-.28,.96),C1=P(a+.52,.55,.8),D=P(a-.52,.55,.8);v(bot,.6);v(A,.8);v(B,.8);v(A,.8);v(B,.8);v(C1,1.05);v(A,.8);v(C1,1.05);v(D,1.05);v(D,1.05);v(C1,1.05);v(top,1.15)}}
function tree(x,z,q){const y=q*97%1,tr=col('#7a5a3a');const post=(w,h)=>{quad([x-w,0,z-w],[x+w,0,z+w],[x+w*.7,h,z+w*.7],[x-w*.7,h,z-w*.7],[.7,0,-.7],tr);quad([x-w,0,z+w],[x+w,0,z-w],[x+w*.7,h,z-w*.7],[x-w*.7,h,z+w*.7],[-.7,0,-.7],tr)};
 if(q<.2){const h=5+y*3;boxS(x-.17,0,z-.17,x+.17,h,z+.17,0,col('#8a6a48'));for(let k=0;k<7;k++){const a=k*.8976+y,c=Math.cos(a),s=Math.sin(a),g=col(k%2?'#4f6633':'#61763f'),w=.42,p=(r,yy,o)=>[x+c*r-s*o,h+yy,z+s*r+c*o];quad(p(0,.1,-.12),p(0,.1,.12),p(1.3,.35,w),p(1.3,.35,-w),[c*-.2,.95,s*-.2],g);tri(p(1.3,.35,-w),p(1.3,.35,w),p(2.7,-.75,0),[c*.5,.8,s*.5],g)}}
 else if(q<.36){post(.2,1.6);puff(x,4.6,z,.85,3.9,col('#40542f'),y*3)}
 else{const h=1.7+y*1.6,w=1.5+y*1.1;post(.24,h+.6);puff(x,h+w*.75,z,w,w*.82,col(y<.5?'#50662f':'#5b6f3d'),y*3);if(y>.35)puff(x+w*.5,h+w*1.15,z-w*.3,w*.62,w*.55,col('#66794a'),y*7)}}
/* small things: each kind is drawn by one function of its record */
const IR=col('#2f3232'),bxp=(x,y,z,w,h,d,c)=>boxS(x-w/2,y,z-d/2,x+w/2,y+h,z+d/2,0,c);
const PF={tree:(x,z,o)=>tree(x,z,o.q),
 euc:(x,z,o)=>{const h=13+o.q*7,t=o.q*6;for(let i=0;i<3;i++)boxR(x+Math.cos(t+i*2)*i*.35,h*(.2+i*.22),z+Math.sin(t+i*2)*i*.35,.42-i*.09,h*.44,.42-i*.09,t+i,col(['#b9ad97','#a89a84','#8f8371'][i]));for(let i=0;i<7;i++){const a=t+i*2.4,r=i?1.3+i%3*.7:0,s=2.6-i%3*.5;boxR(x+Math.cos(a)*r,h*(.62+i%4*.12),z+Math.sin(a)*r,s,s*1.15,s,a,col(['#3f4f33','#4b5b3a','#37462e'][i%3]))}},
 lamp:(x,z,o)=>{const g=col('#4b4d50'),c=o.a;bxp(x,0,z,.18,o.q,.18,g);boxR(x+Math.cos(c)*.9,o.q,z+Math.sin(c)*.9,1.9,.12,.12,c,g);boxR(x+Math.cos(c)*1.7,o.q-.05,z+Math.sin(c)*1.7,.7,.14,.3,c,col('#ffe9b0'))},
 hyd:(x,z)=>{bxp(x,0,z,.34,.75,.34,col('#a3352a'));bxp(x,.42,z,.6,.18,.18,col('#a3352a'))},
 bin:(x,z,o)=>{boxR(x,.65,z,1.3,1.2,.9,o.a,col('#3f5a45'));boxR(x,1.3,z,1.36,.14,.96,o.a,IR)},
 bench:(x,z,o)=>{boxR(x,.45,z,1.8,.1,.5,o.a,col('#8a6a48'));boxR(x,.22,z,1.4,.4,.1,o.a,IR)},
 cab:(x,z)=>bxp(x,0,z,.4,1,.4,col('#4d5a64')),
 bush:(x,z,o)=>puff(x,.45,z,.7+o.q*.7,.6+o.q*.4,col(o.q<.5?'#6b7440':'#7d7f4c'),o.q*6),
 bus:(x,z,o)=>{const a=o.a,c=Math.cos(a),s=Math.sin(a),g=col('#3b4147'),q=o.q,B=(u,v,y,su,sy,sv,k)=>boxR(x+c*u-s*v*q,y,z+s*u+c*v*q,su,sy,sv,a,k);for(const k of[-2.1,2.1]){B(k,.6,1.25,.1,2.5,.1,g);B(k,-.7,1.25,.1,2.5,.1,g)}B(0,0,2.62,4.7,.5,1.7,col('#123f7c'));B(0,0,2.9,4.9,.08,1.9,col('#d9dcdf'));B(0,.62,1.35,4.1,1.8,.05,col('#9fc0cc'));B(-2.1,-.05,1.35,.08,1.9,1.2,col('#c8342a'));B(-2.15,-.05,1.35,.03,1.7,1,col('#f0e2b0'));B(.3,.25,.5,3,.09,.5,col('#8a5a34'));for(const k of[-.9,1.5])B(k,.25,.24,.1,.48,.4,g);B(2.9,0,1.5,.09,3,.09,g);B(2.9,0,2.75,.1,.66,.9,col('#f4c81c'));for(let k=-4;k<4;k++)B(k*1.5+.75,-1.35,.05,1.5,.12,.2,col(k&1?'#f0ede4':'#c22a24'))},
 sig:(x,z,o)=>{bxp(x,0,z,.14,3.4,.14,IR);bxp(x,3,z,.36,1.05,.36,col('#1d1f21'));for(const[k,c]of[[3.78,'#e0382c'],[3.46,'#5a4a18'],[3.14,'#1c4a2a']])bxp(x,k,z,.42,.2,.42,col(c))},
 pyl:(x,z)=>{const c=col('#8d9296'),h=30;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const a=[x+i*3,0,z+j*3],b=[x+i*.5,h,z+j*.5];quad([a[0]-.14,0,a[2]],[a[0]+.14,0,a[2]],[b[0]+.1,h,b[2]],[b[0]-.1,h,b[2]],[0,0,j],c);quad([a[0],0,a[2]-.14],[a[0],0,a[2]+.14],[b[0],h,b[2]+.1],[b[0],h,b[2]-.1],[i,0,0],c)}for(const[y,w]of[[7,4.8],[14,3.6],[20,2.6]])for(const k of[-1,1]){bxp(x,y,z+k*w/2,w,.14,.1,c);bxp(x+k*w/2,y,z,.1,.14,w,c)}for(const[y,w]of[[21,12],[25,9],[29,6]])bxp(x,y,z,w,.3,.3,c)},
 gan:(x,z,o)=>{const a=o.a+Math.PI/2,c=Math.cos(a),s=Math.sin(a),h=o.w/2+1.6;for(const k of[-h,h])boxR(x+c*k,3.6,z+s*k,.32,7.2,.32,a,col('#8b9094'));boxR(x,7.1,z,h*2,.28,.28,a,col('#8b9094'));boxR(x,6.6,z,o.w+.2,2.3,.16,a,col('#e8e8e4'))},
 sign:(x,z,o)=>{const a=o.a,c=Math.cos(a),s=Math.sin(a);for(const k of[-1.5,1.5])boxR(x+c*k,1.9,z+s*k,.14,3.8,.14,a,col('#7d8286'));boxR(x,4.4,z,4.2,2.2,.12,a,col(o.q===2?'#1d4f9a':'#1f6a3c'));boxR(x,4.4,z,4,2,.16,a,col('#e8e8e4'));boxR(x,4.4,z,3.8,1.8,.2,a,col(o.q===2?'#1d4f9a':'#1f6a3c'))},
 gas:(x,z,o)=>{const a=o.a,c=Math.cos(a),s=Math.sin(a),B=(u,v,y,su,sy,sv,k)=>boxR(x+c*u-s*v,y,z+s*u+c*v,su,sy,sv,a,k);const w=o.q==='#f2c51c'?25:15;B(0,0,5.2,w,.9,9,col('#e8e8e4'));B(0,0,5.2,w+.1,.35,9.1,col(o.q));for(const u of w>20?[-10,-3.4,3.4,10]:[-5,5])B(u,0,2.4,.4,4.8,.4,col('#c8ccd0'));for(const u of w>20?[-7,0,7]:[-3,3]){B(u,0,.1,3,.2,1.2,col('#b8b4aa'));for(const k of[-.7,.7]){B(u+k,0,.95,.6,1.6,.5,col(o.q));B(u+k,.26,1.35,.4,.3,.04,col('#1b2228'))}}},
 aq:(x,z,o)=>{const a=o.a,c=Math.cos(a),s=Math.sin(a),st=col('#b59a6c'),L=o.q;boxR(x-c*L/2,2.3,z-s*L/2,1.5,4.6,2.6,a,st);for(const[k,h]of[[.38,.7],[.27,1.25],[.13,1.6]])for(const e of[-1,1])boxR(x+c*e*L*k,4.6+h/2+.3,z+s*e*L*k,L*.13,1.9-h*.55,2.6,a,st);boxR(x,6.9,z,L+.1,1.5,2.8,a,mix3(st,1.06));boxR(x,7.9,z,L+.1,.6,.4,a,st)},
 amph:(x,z)=>{const st=col('#c8b48a');for(let r=0;r<11;r++)for(let k=0;k<15;k++){const t=-1.5708+(k-7)*.2,R0=17+r*2.3;boxR(x-Math.sin(t+1.5708)*0+Math.cos(t+1.5708)*R0,(r+1)*.42,z+Math.sin(t+1.5708)*R0,2.4,(r+1)*.84,R0*.204,t+1.5708,mix3(st,.86+.14*((r*3+k)%4)/3))}boxR(x-6,.6,z,9,1.2,26,0,col('#8f8068'))}};
const BUSN=new Map(),FIX=new Map(); // things with a fixed place in the data
{const put=(x,y,f,k,q,a)=>{const key=Math.floor(y*S/CS)*64+Math.floor(x*S/CS);if(!FIX.has(key))FIX.set(key,[]);FIX.get(key).push({x,y,f,k,q,a})},P2=k=>{const o=[];for(let i=0;i<MD.pts[k].length;i+=2)o.push({x:PX(MD.pts[k][i]),y:PX(MD.pts[k][i+1])});return o};
 const side=(p,g)=>{const q=nearRoad(p.x,p.y,4,1);if(!q||q.d>200)return null;const o=q.e.w*4+g,sd=(p.x-q.x)*-Math.sin(q.a)+(p.y-q.y)*Math.cos(q.a)<0?-1:1;return{...right(q,q.a,sd*o),a:q.a,sd}};
 for(const p of P2('pyl'))put(p.x,p.y,'pyl','solid',0,0);for(const p of P2('sig')){const q=side(p,8);if(q)put(q.x,q.y,'sig',0,0,0)}BUSN.clear();for(const[x,y,n]of MD.bus){const p={x:PX(x),y:PX(y)};let q=null;for(const g of[16,20,12,26]){const t=side(p,g);if(t&&!solid(tAt(t.x,t.y))&&tAt(t.x,t.y)!==ROAD){q=t;break}}if(!q)continue;put(q.x,q.y,'bus',0,q.sd,q.a);FIX.get(Math.floor(q.y*S/CS)*64+Math.floor(q.x*S/CS)).at(-1).nm=MD.names[n];BUSN.set(q,MD.names[n])}
 for(const[x,y,n]of MD.gas){let px=PX(x),py=PX(y);const t=MD.names[n],q=nearRoad(px,py,5,2);if(!q)continue;let ok=null;for(const o of[0,70,-70,110,-110]){const X=px-Math.sin(q.a)*o,Y=py+Math.cos(q.a)*o;if(clearAt(X,Y,2)){ok={x:X,y:Y};break}}labels.push({t,x:(ok||{x:px}).x/T,y:(ok||{y:py}).y/T,h:7.5,far:170,lo:1});if(ok)put(ok.x,ok.y,'gas',0,/פז|yellow|paz/i.test(t)?'#f2c51c':/סונול|sonol/i.test(t)?'#e8641c':/דלק|delek/i.test(t)?'#1c4fa0':'#d8262c',q.a);if(ok){const F=FIX.get(Math.floor(ok.y*S/CS)*64+Math.floor(ok.x*S/CS)).at(-1);F.nm=t}}
 {const r=hr(7,99);for(let i=0;i<150;i++){const p=twr(-206+r()*74,-138+r()*122),t=r();if(clearAt(p.x,p.y,1))put(p.x,p.y,'euc','solid',t,0)}}
 for(const f of MD.aq){const p=pairs(f),c=cumul(p),L=c[c.length-1],n=Math.round(L/44);for(let i=0;i<n;i++){const q=ptOn(p,c,L*(i+.5)/n);put(q.x,q.y,'aq',0,L/n*S,q.a);const l=ptOn(p,c,L*i/n);const key=Math.floor(l.y/T)*MW+Math.floor(l.x/T);if(!solid(map[key]))map[key]=COL}}
 {const p=twr(-2183,-6603);put(p.x,p.y,'amph',0,0,0)}
 // blue and green road-number signs beside the big roads
 // boards over the way to work: board text, width in metres
 for(const[x,z,t,w]of[[-1930,-1090,'↑ כביש 2 · חיפה',9,0],[331,-6130,'↗ אור עקיבא · קיסריה   500 מ׳',15,0],[262,-6770,'↗ יציאה: אור עקיבא · קיסריה',15,0],[118,-7240,'קיסריה ←   → אור עקיבא',12,0],[-130,-7582,'↑ קיסריה · קולינה',9,0]]){const g=twr(x,z),q=nearRoad(g.x,g.y,5,2);put(q.x,q.y,'gan',0,t,q.a+(q.e.one<0?Math.PI:0));FIX.get(Math.floor(q.y*S/CS)*64+Math.floor(q.x*S/CS)).at(-1).w=w}
 let run={};for(const e of ED)if(e.ref&&e.cl<2&&e.len>300){const k=e.ref+'|'+e.one;run[k]=(run[k]??5e3)+e.len;if(run[k]<5600)continue;run[k]=0;const p=ptOn(e.p,e.c,e.len*.5),a=p.a+(e.one<0?Math.PI:0),q=right(p,a,e.w*4+22);if(solid(tAt(q.x,q.y))||tAt(q.x,q.y)===ROAD)continue;put(q.x,q.y,'sign',0,e.ref,a+Math.PI/2);}}
/* the things of one chunk are placed once, always the same way, and stay for the rest of the game */
function propsOf(c){if(c.p)return;c.p=[];const x0=c.x-CS/2,z0=c.z-CS/2,key=Math.floor(z0/CS)*64+Math.floor(x0/CS);
 const put=(x,y,f,k,q,a)=>{const i=Math.floor(y/T)*MW+Math.floor(x/T);if(x<0||y<0||x>=MW*T||y>=MH*T)return;const o={x,y,k,f,q,a,ck:c,s:0,n:0};c.p.push(o);if(!PR.has(i))PR.set(i,[]);PR.get(i).push(o);if(k==='solid')map[i]=TREE};
 for(const o of FIX.get(key)||[]){const n=c.p.length;put(o.x,o.y,o.f,o.k,o.q,o.a);if(c.p[n]){c.p[n].nm=o.nm;c.p[n].w=o.w}}
 const es=new Set();for(let j=0;j<2;j++)for(let i=0;i<2;i++)for(const[e]of SG.get((Math.floor(z0*8/GC+.5)+j)*1000+Math.floor(x0*8/GC+.5)+i)||[])es.add(e);
 const mine=p=>p.x*S>=x0&&p.x*S<x0+CS&&p.y*S>=z0&&p.y*S<z0+CS;
 for(const i of es){const e=ED[i];if(e.cl>7)continue;
  if(e.urb||e.maj)for(let s=100,k=0;s<e.len-60;s+=290,k++){const p=ptOn(e.p,e.c,s);if(!mine(p))continue;const sd=e.one||k%2?1:-1,a=p.a+(e.one<0?Math.PI:0),q=right(p,a,sd*(e.w*4+8));if(clearAt(q.x,q.y))put(q.x,q.y,'lamp',0,e.maj?8:5.6,Math.atan2(p.y-q.y,p.x-q.x))}
  if(e.urb)for(let s=60,k=0;s<e.len-50;s+=120,k++){const r=hr(i,k);for(const sd of[-1,1]){const p=ptOn(e.p,e.c,s+r()*80),v=r(),t=r();if(!mine(p))continue;const q=right(p,p.a,sd*(e.w*4+10));if(v>.5||tAt(q.x,q.y)!==WALK||!clearAt(q.x,q.y))continue;put(q.x,q.y,v<.03?'hyd':v<.09?'bin':v<.14?'bench':v<.17?'cab':'tree',v<.17?0:'solid',t,p.a)}}}
 const DN={[FOREST]:.5,[ORCH]:.75,[PARK]:.2,[GR]:.05,[TOWN]:.11,[FIELD]:.008,[SAND]:.03,[LAWN]:.03,[DIRT]:.05};
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){const r=hr(key*256+j*16+i,77),jx=r(),jz=r(),v=r(),t=r();const X=x0*8+i*64+(8+jx*48),Y=z0*8+j*64+(8+jz*48),l=tAt(X,Y),d=DN[l];if(!d||v>d)continue;const or=l===ORCH,x=or?x0*8+i*64+24:X,y=or?z0*8+j*64+24:Y;if(!clearAt(x,y,1))continue;
  if(l===SAND||l===GR&&t<.6||l===DIRT&&t<.6)put(x,y,'bush',0,t,0);else put(x,y,'tree','solid',or?.5+t*.12:l===FOREST?(t<.25?.2+t*.6:.4+t*.6):t,0)}}
function propsNear(x,y,m){x*=S;y*=S;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const a=x+i*m,b=y+j*m;if(a>=0&&b>=0&&a<MD.w&&b<MD.h)propsOf(ckOf(a,b))}}
for(const b of blds)ckOf(clamp(b.cx,0,MD.w-1),clamp(b.cz,0,MD.h-1)).b.push(b);
function buildChunk(c){propsOf(c);SV.length=0;const add=(o,f)=>{o.ck=c;o.s=SV.length/9;f();o.n=SV.length/9-o.s};
 for(const b of c.b)if(!b.gone&&!b.cell)add(b,()=>bldGeo(b));const L=c.p.filter(o=>!o.dead),far=o=>o.f==='gas'||o.f==='aq'||o.f==='pyl'||o.f==='amph'||o.f==='sign'||o.f==='gan',one=o=>add(o,()=>PF[o.f](o.x*S,o.y*S,o));
 const R1=[],R2=[];let k=0;for(const o of L)(far(o)||o.f==='tree'&&k++%3===0?R1:R2).push(o);R1.forEach(one);c.nf=SV.length/9;R2.forEach(one);c.n=SV.length/9;
 const f=new Float32Array(SV);SV.length=0;c.r=91;for(let i=0;i<f.length;i+=9)c.r=Math.max(c.r,Math.hypot(f[i]-c.x,f[i+2]-c.z));c.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW)}
/* what stands out over the fog from far away: the towers and the chimneys of the power station */
const BIG=blds.filter(b=>b.ht>60);let bigB=null,bigN=0;
function stream(x,z){if(!gl)return;if(!bigB){SV.length=0;for(const b of BIG){b.fs=SV.length/9;bldGeo(b);b.fn=SV.length/9-b.fs}bigN=SV.length/9;bigB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bigB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(SV),gl.STATIC_DRAW);SV.length=0}
 for(const c of LCL.values()){const d=Math.max(Math.abs(c.x-x),Math.abs(c.z-z));if(c.buf){if(d>VIEW+1000){gl.deleteBuffer(c.buf);c.buf=null}}else if(d<VIEW+330){buildCell(c);if(d>600)break}}
 const n=Math.ceil(VIEW/CS)+1,W=[];for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const X=(Math.floor(x/CS)+i+.5)*CS,Z=(Math.floor(z/CS)+j+.5)*CS;if(X<0||Z<0||X>MD.w||Z>MD.h)continue;const c=ckOf(X,Z),d=Math.hypot(X-x,Z-z);if(!c.buf&&d<VIEW+60)W.push([d,c])}
 W.sort((a,b)=>a[0]-b[0]);for(let i=0;i<W.length&&(i<2||W[i][0]<300);i++)buildChunk(W[i][1]);
 if(!W.length||Math.random()<.02)for(const c of CHK.values())if(c.buf&&Math.hypot(c.x-x,c.z-z)>VIEW+360){gl.deleteBuffer(c.buf);c.buf=null}}
function drawWorld(eye,fy,fz,th){const sq=Math.hypot(1,th),near=touchUI?300:380;for(const c of CHK.values()){if(!c.buf||!c.n)continue;const dx=c.x-eye[0],dz=c.z-eye[2],d=Math.hypot(dx,dz);if(d-c.r>VIEW)continue;const f=dx*fy+dz*fz;if(f<-c.r)continue;if(Math.abs(pitch)<.45&&Math.abs(-dx*fz+dz*fy)>Math.max(0,f)*th+c.r*sq+6)continue;bindBuf(c.buf);gl.drawArrays(gl.TRIANGLES,0,d-c.r<near?c.n:c.nf)}
 gl.uniform2f(U.uFogR,500,7000);bindBuf(bigB);for(const b of BIG)if(!b.gone&&!b.cell&&Math.hypot(b.cx-eye[0],b.cz-eye[2])>VIEW-60&&Math.hypot(b.cx-eye[0],b.cz-eye[2])<4500)gl.drawArrays(gl.TRIANGLES,b.fs,b.fn);gl.uniform2f(U.uFogR,70,VIEW+20)}
if(gl){gl.uniform2f(U.uFogR,70,VIEW+20);