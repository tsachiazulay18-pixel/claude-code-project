/* ================= map: real streets, buildings and land, 1:1 (map.js) =================
   logic is in pixels, 8 px = 1 m; the collision grid has 2 m tiles; x grows east, y (z in 3D) grows south */
const MD=window.MAPD,T=16,MW=MD.w/2,MH=MD.h/2;
const GR=0,ROAD=1,WALK=2,BLD=3,WATER=4,DIRT=5,LOT=6,COL=7,TREE=9,POOL=10,PARK=11,TOWN=12,FIELD=13,ORCH=14,FOREST=15,SAND=16,LAWN=17,PAVE=18;
const LTY=[TOWN,FIELD,GR,ORCH,PAVE,FOREST,PARK,SAND,LAWN,LOT,WATER,POOL,WALK]; // order of MD.types
const map=new Uint8Array(MW*MH).fill(DIRT),BI=new Int16Array(MW*MH);
const solid=t=>t===BLD||t===WATER||t===COL||t===TREE||t===POOL;
const bsolid=t=>t===BLD||t===COL||t===TREE;
const tAt=(x,y)=>{const tx=Math.floor(x/T),ty=Math.floor(y/T);return(tx<0||ty<0||tx>=MW||ty>=MH)?BLD:map[ty*MW+tx]};
const PX=v=>v*.8,twr=(x,z)=>({x:(x+MD.ox)*8,y:(z+MD.oz)*8}); // file units (0.1 m) -> pixels; metres from the tower -> pixels
/* fill every tile whose centre lies inside a ring of points (metres) */
function fillRing(X,Z,n,f){let lo=1e9,hi=-1e9;for(let i=0;i<n;i++){lo=Math.min(lo,Z[i]);hi=Math.max(hi,Z[i])}for(let ty=Math.max(0,Math.ceil(lo/2-.5));ty<=Math.min(MH-1,Math.floor(hi/2-.5));ty++){const z=ty*2+1,q=[];
  for(let i=0,j=n-1;i<n;j=i++)if((Z[i]>z)!==(Z[j]>z))q.push(X[i]+(z-Z[i])/(Z[j]-Z[i])*(X[j]-X[i]));if(q.length>2)q.sort((a,b)=>a-b);else if(q[0]>q[1])q.reverse();
  for(let k=0;k+1<q.length;k+=2)for(let tx=Math.max(0,Math.ceil(q[k]/2-.5));tx<=Math.min(MW-1,Math.floor(q[k+1]/2-.5));tx++)f(ty*MW+tx)}}
const LCS=512;for(let t=0;t<LTY.length;t++)for(const[ci,cj,l]of MD.land)for(const[ty,p,ix]of l){if(ty!==t)continue;const X=[0,0,0],Z=[0,0,0],v=LTY[t];for(let i=0;i<ix.length;i+=3){for(let j=0;j<3;j++){X[j]=ci*LCS+p[ix[i+j]*2]/10;Z[j]=cj*LCS+p[ix[i+j]*2+1]/10}fillRing(X,Z,3,q=>{map[q]=v})}}
/* street graph: ED = edges with their real centre line, ND = junctions. cl: 0 motorway .. 9 lane; ref = road number */
const ND=[];for(let i=0;i<MD.nodes.length;i+=2)ND.push({x:PX(MD.nodes[i]),y:PX(MD.nodes[i+1]),e:[]});
const pairs=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([PX(a[i]),PX(a[i+1])]);return o};
const cumul=p=>{const c=[0];for(let i=1;i<p.length;i++)c.push(c[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return c};
const GC=512,SG=new Map();
const ED=MD.edges.map(([a,b,w,cl,one,rt,nm,ref,urb,f],i)=>{const p=pairs(f),c=cumul(p);ND[a].e.push(i);ND[b].e.push(i);
 for(let k=0;k+1<p.length;k++){const x0=Math.floor(Math.min(p[k][0],p[k+1][0])/GC),x1=Math.floor(Math.max(p[k][0],p[k+1][0])/GC),y0=Math.floor(Math.min(p[k][1],p[k+1][1])/GC),y1=Math.floor(Math.max(p[k][1],p[k+1][1])/GC);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const q=y*1000+x;if(!SG.has(q))SG.set(q,[]);SG.get(q).push([i,k])}}
 return{i,a,b,w,cl,maj:cl<3?1:0,one,rt,nm:MD.names[nm],ref,urb,p,c,len:c[c.length-1]}});
const stroke=(e,w,t)=>{const h=w/2;for(let k=0;k+1<e.p.length;k++){const l=(e.c[k+1]-e.c[k])||1,ux=(e.p[k+1][0]-e.p[k][0])/l,uz=(e.p[k+1][1]-e.p[k][1])/l,g=w*.2,x1=e.p[k][0]/8-ux*g,z1=e.p[k][1]/8-uz*g,x2=e.p[k+1][0]/8+ux*g,z2=e.p[k+1][1]/8+uz*g;fillRing([x1-uz*h,x2-uz*h,x2+uz*h,x1+uz*h],[z1+ux*h,z2+ux*h,z2-ux*h,z1-ux*h],4,q=>{map[q]=t})}};
const SIDE=2.6;for(const e of ED)if(e.urb)stroke(e,e.w+SIDE*2,WALK);for(const e of ED)stroke(e,e.w,ROAD);
function nearRoad(x,y,mw=0,far=4){const cx=Math.floor(x/GC),cy=Math.floor(y/GC);let best=null,bd=1e9;for(let r=0;r<=far;r++){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!==r||cx+i<0)continue;
   const L=SG.get((cy+j)*1000+cx+i);if(L)for(const[ei,k]of L){const e=ED[ei];if(e.w<mw)continue;const a=e.p[k],b=e.p[k+1],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1,t=clamp(((x-a[0])*dx+(y-a[1])*dy)/l2,0,1),X=a[0]+dx*t,Y=a[1]+dy*t,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;best={e,s:e.c[k]+t*Math.sqrt(l2),x:X,y:Y,a:Math.atan2(dy,dx),d}}}}
  if(best&&bd<=r*GC)break}return best}
function ptOn(p,c,s){s=clamp(s,0,c[c.length-1]);let k=1;while(k<c.length-1&&c[k]<s)k++;const a=p[k-1],b=p[k],l=c[k]-c[k-1]||1,t=(s-c[k-1])/l;return{x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,a:Math.atan2(b[1]-a[1],b[0]-a[0])}}
/* best drive between two places; driving against a one-way street is possible but expensive */
const SPD=[.62,.68,.75,.82,.9,1,1.1,1.25,1.4,1.5];
// the roundabouts on the way to work are driven the right way round, never cut
for(const e of ED){const m=ptOn(e.p,e.c,e.len/2);e.rb=e.one&&e.len<900&&[[38,-7605],[-113,-7580],[-903,-7397]].some(([x,z])=>Math.hypot(m.x/8-MD.ox-x,m.y/8-MD.oz-z)<48)}
function pathBetween(A,B){const p=nearRoad(A.x,A.y,0,12),q=nearRoad(B.x,B.y,0,12);if(!p||!q)return[[A.x,A.y],[B.x,B.y]];
 const cost=(e,l,dir)=>l*(e.one&&e.one!==dir?4:1)*(e.rt?.6:SPD[e.cl])+(e.rb&&e.one!==dir&&l>1?2000:0),n=ND.length,D=new Float64Array(n).fill(1e12),V=new Array(n),done=new Uint8Array(n);
 const H=[],push=(d,u)=>{let i=H.length;H.push([d,u]);while(i){const j=(i-1)>>1;if(H[j][0]<=H[i][0])break;[H[i],H[j]]=[H[j],H[i]];i=j}},pop=()=>{const r=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let j=i*2+1;if(j>=H.length)break;if(j+1<H.length&&H[j+1][0]<H[j][0])j++;if(H[i][0]<=H[j][0])break;[H[i],H[j]]=[H[j],H[i]];i=j}}return r};
 const cut=(e,s0,s1)=>{const o=[ptOn(e.p,e.c,s0)].map(v=>[v.x,v.y]),k=[];for(let i=0;i<e.p.length;i++)if(e.c[i]>Math.min(s0,s1)&&e.c[i]<Math.max(s0,s1))k.push(e.p[i]);if(s1<s0)k.reverse();const z=ptOn(e.p,e.c,s1);return[...o,...k,[z.x,z.y]]};
 let bestC=1e12,bestN=-1;if(p.e===q.e)bestC=cost(p.e,Math.abs(q.s-p.s),q.s>p.s?1:-1);
 D[p.e.a]=cost(p.e,p.s,-1);push(D[p.e.a],p.e.a);{const d=cost(p.e,p.e.len-p.s,1);if(d<D[p.e.b]){D[p.e.b]=d;push(d,p.e.b)}}
 while(H.length){const[d,u]=pop();if(done[u])continue;if(d>=bestC)break;done[u]=1;
  if(u===q.e.a){const c=d+cost(q.e,q.s,1);if(c<bestC){bestC=c;bestN=u}}if(u===q.e.b){const c=d+cost(q.e,q.e.len-q.s,-1);if(c<bestC){bestC=c;bestN=u}}
  for(const i of ND[u].e){const e=ED[i],f=e.a===u,v=f?e.b:e.a,c=d+cost(e,e.len,f?1:-1);if(c<D[v]){D[v]=c;V[v]=[u,e,f];push(c,v)}}}
 let o;if(bestN<0)o=p.e===q.e?cut(p.e,p.s,q.s):[[p.x,p.y],[q.x,q.y]];
 else{const l=[];let u=bestN;while(V[u]){l.push(V[u]);u=V[u][0]}l.reverse();o=cut(p.e,p.s,u===p.e.a&&(u!==p.e.b||p.s<p.e.len/2)?0:p.e.len);for(const[,e,f]of l)o.push(...(f?e.p:[...e.p].reverse()));o.push(...cut(q.e,bestN===q.e.a&&(bestN!==q.e.b||q.s<q.e.len/2)?0:q.e.len,q.s))}
 return[[A.x,A.y],...o,[B.x,B.y]]}
/* points every `m` metres along a drive, without the start and without the end */
function along(p,m){const c=cumul(p),L=c[c.length-1],n=Math.max(1,Math.round(L/8/m)),o=[];for(let i=1;i<n;i++)o.push(ptOn(p,c,L*i/n));return o}
const plen=p=>{const c=cumul(p);return c[c.length-1]/8};
const RT=pairs(MD.route); // the recorded drive home -> Kolina
/* buildings: real footprints, heights in metres */
const labels=[],BRK=['#cbbfa8','#d6cbb6','#c2b59c','#ddd5c5','#bfb3a0','#d2c3a8'];
const VHT=[[-39,-111,92],[-104,-90,31],[-119,-57,13],[-120,-12,31],[-137,-32,28],[-89,-129,19],[-129,-133,16]];
const blds=MD.blds.map(([k,ht,f,nm],n)=>{const N=f.length/2,X=new Array(N),Z=new Array(N);for(let i=0;i<N;i++){X[i]=f[i*2]/10;Z[i]=f[i*2+1]/10}
 let a=0,ll=0,an=0;for(let i=0,j=N-1;i<N;j=i++){a+=X[j]*Z[i]-X[i]*Z[j];const l=Math.hypot(X[i]-X[j],Z[i]-Z[j]);if(l>ll){ll=l;an=Math.atan2(Z[i]-Z[j],X[i]-X[j])}}
 const ca=Math.cos(an),sa=Math.sin(an);let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let i=0;i<N;i++){const u=X[i]*ca+Z[i]*sa,v=Z[i]*ca-X[i]*sa;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
 const um=(u0+u1)/2,vm=(v0+v1)/2,b={id:n+1,ht,X,Z,N,tri:null,cx:um*ca-vm*sa,cz:um*sa+vm*ca,an,ca,sa,W:Math.max(2,u1-u0),D:Math.max(2,v1-v0),tl:[],ar:Math.abs(a)/2,nm:nm?MD.names[nm]:''};if(b.D>b.W){[b.W,b.D]=[b.D,b.W];b.an+=Math.PI/2;b.ca=-sa;b.sa=ca}b.px=b.cx*8;b.py=b.cz*8;
 { // most houses came without a height; in town, bigger footprints are blocks of flats. The ones in the balcony video are set by eye
  const x=b.cx-MD.ox,z=b.cz-MD.oz,own=VHT.find(o=>Math.abs(o[0]-x)<4&&Math.abs(o[1]-z)<4);if(own&&k!==2){b.ht=ht=own[2];b.pale=1}
  else if(!k&&!b.nm&&ht>7&&ht<8.7&&b.ar>=230&&b.ar<1000&&z>-1500&&z<900&&x>-1100&&x<1500){const r=(b.id*7919+13)%100,f=b.ar<330?(r<45?3:r<80?4:5):r<30?3:r<58?4:r<74?5:r<86?6:r<95?8:9;b.ht=ht=f*3.1+.4}}
 b.kind=k===1?'tower':k===2?'kolina':ht>110?'stack':b.nm&&/קניון|מול החוף|סנטר/.test(b.nm)&&b.ar>700?'mall':b.ar>1000&&ht<11?'ware':ht>9?'flats':'house';b.wall=k===1?'#e9e6df':k===2?'#d9c3a0':b.kind==='mall'?'#d6d0c4':b.kind==='stack'?'#c9c6bf':b.kind==='ware'?['#b8bcc0','#c9c5ba','#a9b1b8'][n%3]:b.pale?'#efe9dc':BRK[n%6];
 const put=q=>{if(!BI[q]){BI[q]=n+1;map[q]=BLD;b.tl.push(q)}};fillRing(X,Z,N,put);if(!b.tl.length)put(clamp(Math.floor(b.cz/2),0,MH-1)*MW+clamp(Math.floor(b.cx/2),0,MW-1));return b});
// a mapped street always stays passable, even where a footprint overlaps it
for(const e of ED)for(let k=0;k+1<e.p.length;k++){const l=e.c[k+1]-e.c[k];for(let s=0;s<=l;s+=10){const q=Math.floor((e.p[k][1]+(e.p[k+1][1]-e.p[k][1])*s/(l||1))/T)*MW+Math.floor((e.p[k][0]+(e.p[k+1][0]-e.p[k][0])*s/(l||1))/T);if(map[q]===BLD){map[q]=ROAD;const t=blds[BI[q]-1].tl;t.splice(t.indexOf(q),1);BI[q]=0}}}
/* roof triangles, cut only when a building is first drawn */
function roofTri(b){if(b.tri)return b.tri;const o=[],I=[...Array(b.N).keys()],A=(i,j,k)=>(b.X[j]-b.X[i])*(b.Z[k]-b.Z[i])-(b.X[k]-b.X[i])*(b.Z[j]-b.Z[i]);let g=0;while(I.length>3&&g++<2000){let ok=false;for(let n=0;n<I.length;n++){const L=I.length,i=I[(n+L-1)%L],j=I[n],k=I[(n+1)%L],s=A(i,j,k);if(s<=1e-6){if(s>-1e-6){I.splice(n,1);ok=true;break}continue}
   if(I.some(m=>m!==i&&m!==j&&m!==k&&A(i,j,m)>=0&&A(j,k,m)>=0&&A(k,i,m)>=0))continue;o.push(i,j,k);I.splice(n,1);ok=true;break}if(!ok)break}for(let n=1;n+1<I.length;n++)o.push(I[0],I[n],I[n+1]);return b.tri=o}
const inPoly=(b,x,z)=>{let r=false;for(let i=0,j=b.N-1;i<b.N;j=i++)if((b.Z[i]>z)!==(b.Z[j]>z)&&x<b.X[i]+(z-b.Z[i])/(b.Z[j]-b.Z[i])*(b.X[j]-b.X[i]))r=!r;return r};
/* names: lo = shown on the map only when zoomed in, tn = town, shown on the map only */
const lab=(t,x,z,h,o)=>{const p=twr(x,z);labels.push({t,x:p.x/T,y:p.y/T,h,...o})};
{const tw=blds.filter(b=>b.kind==='tower'),me=tw.reduce((a,b)=>b.cz>a.cz?b:a),k=blds.find(b=>b.kind==='kolina');labels.push({t:'המגדל של צחי',x:me.px/T,y:me.py/T,h:me.ht+4,far:900},{t:'אאורה סיטי',x:tw[1].px/T,y:tw[1].py/T,h:tw[1].ht+12,far:900,lo:1},{t:'קולינה קיסריה',x:k.px/T,y:k.py/T,h:k.ht+4,far:500})
 lab('הנמל העתיק',-2160,-7250,9,{far:260});lab('האמפיתיאטרון',-2183,-6603,13,{far:260});lab('אמת המים',-1650,-8560,10,{far:260});lab('מועדון הגולף',-687,-7241,9,{far:200});lab('בית חולים הלל יפה',-1747,-1685,24,{far:320});lab('תחנת הכוח אורות רבין',-2500,-3850,70,{far:700});lab('תחנת רכבת חדרה מערב',-1424,-212,9,{far:200});
 for(const[t,x,z]of[['חדרה',700,-350],['גבעת אולגה',-2750,-250],['קיסריה',-500,-6150],['אור עקיבא',560,-7600],['שדות ים',-2150,-6150]])lab(t,x,z,0,{tn:1});
 for(const[t,x,z]of[['צומת חדרה',-364,-230],['צומת נווה חיים',-535,-1569],['צומת חרושת',-694,-2080],['צומת חפציבה',-665,-2385],['צומת נחל חדרה',-106,-3170],['צומת פל ים',510,-4880],['צומת אור עקיבא',1292,-7143],['צומת בנימינה',1480,-8980],['מחלף אולגה',-2180,-190],['מחלף קיסריה',-1290,-3920],['מחלף אור עקיבא',-60,-7590]])lab(t,x,z,8,{far:230,jn:1});
 lab('שאולי',-395,-264,9.6,{far:150,jn:1});
 for(const b of blds)if(b.nm&&/קניון|מול |סנטר|עיריית|מוזיאון|אצטדיון|שוק|כבאות|מגדל מים|היכל|בית משפט|ביג |רמי לוי|אושר עד|בורג|תחנת תדלוק|תחנת דלק|דן קיסריה|אבן קיסר|בית ספר/.test(b.nm))labels.push({t:b.nm,x:b.px/T,y:b.py/T,h:b.ht+3,far:110,lo:1})}
/* minimap picture, 4 m per pixel */
const mini=document.createElement('canvas');mini.width=MW/2;mini.height=MH/2;{const g=mini.getContext('2d'),w=MW/2,h=MH/2,im=g.createImageData(w,h),d=im.data,C={0:[98,120,72],1:[58,60,66],2:[176,168,154],3:[158,112,86],4:[58,112,140],5:[134,126,98],6:[120,120,122],10:[70,170,200],11:[104,142,84],12:[142,136,122],13:[138,134,86],14:[96,122,58],15:[70,98,56],16:[196,178,132],17:[104,150,74],18:[150,146,138]};
 for(let y=0,o=0;y<h;y++)for(let x=0;x<w;x++,o+=4){const q=y*2*MW+x*2,a=map[q],b=map[q+1],c=map[q+MW],e=map[q+MW+1],v=a===1||b===1||c===1||e===1?1:a===3||b===3||c===3||e===3?3:a,k=C[v]||C[5];d[o]=k[0];d[o+1]=k[1];d[o+2]=k[2];d[o+3]=255}g.putImageData(im,0,0)}
function findFree(x,y){propsNear(x,y,90);const tx=Math.floor(x/T),ty=Math.floor(y/T);for(let r=0;r<70;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx+=Math.abs(dy)===r||!r?1:2*r){const X=tx+dx,Y=ty+dy;if(X<1||Y<1||X>=MW-1||Y>=MH-1)continue;if(!solid(map[Y*MW+X]))return{x:(X+.5)*T,y:(Y+.5)*T}}return{x,y}}
