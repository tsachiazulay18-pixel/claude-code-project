const toL=(b,x,z)=>[(x-b.cx)*b.ca+(z-b.cz)*b.sa+b.W/2,-(x-b.cx)*b.sa+(z-b.cz)*b.ca+b.D/2],toW=(b,u,v)=>{u-=b.W/2;v-=b.D/2;return[b.cx+u*b.ca-v*b.sa,b.cz+u*b.sa+v*b.ca]};
const trimOf=b=>{SV.length=0;bldGeo(b);const g=SV.slice(b.core*9);SV.length=0;return g};
/* the grid of blocks is turned with the building and masked by its real footprint */
function voxelize(b){const cs=clamp(Math.sqrt(b.W*b.D/1800),2,6),nx=b.nx=Math.max(2,Math.round(b.W/cs)),nz=b.nz=Math.max(2,Math.round(b.D/cs)),ny=b.ny=2*Math.max(1,Math.round(b.ht/3.2)),g=trimOf(b),L=nx*nz;b.ch=b.ht/ny;b.du=b.W/nx;b.dv=b.D/nz;b.tx=b.tz=0;
 b.mask=new Uint8Array(L);let any=0;for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){const w=toW(b,(x+.5)*b.du,(z+.5)*b.dv);if(inPoly(b,w[0],w[1])){b.mask[z*nx+x]=1;any++}}if(!any)b.mask.fill(1);
 b.cell=new Uint8Array(L*ny);for(let y=0;y<ny;y++)b.cell.set(b.mask,y*L);b.rim=[];for(let i=0;i<L;i++)if(b.mask[i]&&edgeOf(b,i))b.rim.push(i,i+L);b.trim=[];
 for(let v=0;v+2<g.length/9;v+=3){const o=v*9,p=k=>[g[o+k*9],g[o+k*9+1],g[o+k*9+2]],out=[];splitTri(out,p(0),p(1),p(2),0);
  for(const t of out){const q=k=>(t[0][k]+t[1][k]+t[2][k])/3;b.trim.push({t,v:[g[o+3],g[o+4],g[o+5],g[o+6],g[o+7],g[o+8]],i:cellAt(b,q(0),q(1),q(2))})}}
 ruins.push(b)}
const edgeOf=(b,i)=>{const x=i%b.nx,z=Math.floor(i/b.nx);return!x||!z||x===b.nx-1||z===b.nz-1||!b.mask[i-1]||!b.mask[i+1]||!b.mask[i-b.nx]||!b.mask[i+b.nx]};
const cellAt=(b,x,y,z)=>{const q=toL(b,x,z);return clamp(Math.floor(y/b.ch),0,b.ny-1)*b.nx*b.nz+clamp(Math.floor(q[1]/b.dv),0,b.nz-1)*b.nx+clamp(Math.floor(q[0]/b.du),0,b.nx-1)};
function rebuild(b){const{nx,ny,nz,ch,cell,mask}=b,L=nx*nz;
 // blocks that lost every connection to the ground fall
 const ok=new Uint8Array(cell.length),q=[];for(let i=0;i<L;i++)if(cell[i]){ok[i]=1;q.push(i)}
 while(q.length){const i=q.pop(),x=i%nx,z=Math.floor(i/nx)%nz,go=j=>{if(cell[j]&&!ok[j]){ok[j]=1;q.push(j)}};if(x)go(i-1);if(x<nx-1)go(i+1);if(z)go(i-nx);if(z<nz-1)go(i+nx);if(i>=L)go(i-L);if(i+L<cell.length)go(i+L)}
 let fell=0;for(let i=0;i<cell.length;i++)if(cell[i]&&!ok[i]){cell[i]=0;if(fell++%5===0)chunk(b,i)}
 const o=[],f=(a,c,d,e,n,k)=>{const nx=n[0]*b.ca-n[2]*b.sa,nz=n[0]*b.sa+n[2]*b.ca;for(const p of[a,c,d,a,d,e]){const w=toW(b,p[0],p[2]);o.push(w[0],p[1],w[1],nx,n[1],nz,k[0],k[1],k[2])}};
 for(let i=0;i<cell.length;i++){if(!cell[i])continue;const g=i%L,x=i%nx,z=Math.floor(g/nx),y=Math.floor(i/L),x1=x*b.du,x2=x1+b.du,z1=z*b.dv,z2=z1+b.dv,y1=y*ch,y2=y1+ch,v=(y&1?.34:.56)*(.8+.4*((x*7+z*13+y*5)%8)/8),ins=[v,v*.95,v*.88],W2=b.wallC;
  if(x===0||!cell[i-1])f([x1,y1,z1],[x1,y1,z2],[x1,y2,z2],[x1,y2,z1],[-1,0,0],x&&mask[g-1]?ins:W2);if(x===nx-1||!cell[i+1])f([x2,y1,z1],[x2,y2,z1],[x2,y2,z2],[x2,y1,z2],[1,0,0],x<nx-1&&mask[g+1]?ins:W2);
  if(z===0||!cell[i-nx])f([x1,y1,z1],[x1,y2,z1],[x2,y2,z1],[x2,y1,z1],[0,0,-1],z&&mask[g-nx]?ins:W2);if(z===nz-1||!cell[i+nx])f([x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2],[0,0,1],z<nz-1&&mask[g+nx]?ins:W2);
  if(y===ny-1||!cell[i+L])f([x1,y2,z1],[x1,y2,z2],[x2,y2,z2],[x2,y2,z1],[0,1,0],y<ny-1?ins:b.roofC);if(y&&!cell[i-L])f([x1,y1,z1],[x2,y1,z1],[x2,y1,z2],[x1,y1,z2],[0,-1,0],ins)}
 for(const t of b.trim)if(cell[t.i])for(const p of t.t)o.push(p[0],p[1],p[2],...t.v);
 if(gl){if(!b.buf){b.buf=gl.createBuffer();wipe(b)}gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(o),gl.DYNAMIC_DRAW)}b.vn=o.length/9;b.dirty=false;shDirty=time+.12;
 // the outer walls of the ground floor carry the building
 let left=0,mx=0,mz=0;for(const i of b.rim){if(cell[i])left++;else{const w=toW(b,(i%nx+.5)*b.du,(Math.floor(i%L/nx)+.5)*b.dv);mx+=(w[0]-b.cx)/b.W;mz+=(w[1]-b.cz)/b.W}}
 b.base=left/b.rim.length;const l=Math.hypot(mx,mz)||1,k=(1-b.base)*.1;b.tx=mx/l*k;b.tz=mz/l*k;
 for(const key of b.tl){if(!BI[key])continue;const p=toL(b,(key%MW)*2+1,Math.floor(key/MW)*2+1),x=clamp(Math.floor(p[0]/b.du),0,nx-1),z=clamp(Math.floor(p[1]/b.dv),0,nz-1),c=z*nx+x;let any=cell[c]|cell[c+L];
  if(!mask[c])for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=x+i,Z=z+j;if(X>=0&&Z>=0&&X<nx&&Z<nz)any|=cell[Z*nx+X]|cell[Z*nx+X+L]}if(!any){BI[key]=0;freeTile(key)}}
 if(b.base<.55&&!b.fall){b.fall=.001;snd('boom');shake(.5);toast('הבניין קורס!',1.2)}}
function chunk(b,i){const L=b.nx*b.nz,w=toW(b,(i%b.nx+.5)*b.du,(Math.floor(i/b.nx)%b.nz+.5)*b.dv);addPart(w[0]/S,w[1]/S,rr(-50,50),rr(-50,50),rr(.9,1.6),Math.random()<.6?b.wall:'#6a655c',rr(4,8),(Math.floor(i/L)+.5)*b.ch,rr(-1,3))}
function razeBld(b){b.gone=true;if(b.buf){gl.deleteBuffer(b.buf);b.buf=null}else wipe(b);const k=ruins.indexOf(b);if(k>=0)ruins.splice(k,1);b.cell=b.trim=null;shDirty=time+.12;for(const key of b.tl)if(BI[key]){BI[key]=0;freeTile(key)}}
function hitBld(i,d,x,y,h=1.5){const b=blds[i-1];if(!b||b.gone||b.fall)return;if(b.kind==='kolina'||b.kind==='tower')return;
 const cx=b.px,cy=b.py;
 if(d>=BIGHIT){const k=Math.min(3,1.3+b.ht/18);razeBld(b);boom(cx,cy,k,2,[b.wall,b.wall,'#555555']);for(let q=0;q<5;q++){const w=toW(b,rr(.1,.9)*b.W,rr(.1,.9)*b.D);boom(w[0]/S,w[1]/S,k*.7,rr(1,Math.min(b.ht,16)),[b.wall,'#6a655c'])}toast('בום!',.8);return}
 if(!b.cell)voxelize(b);const{nx,nz,ch,cell}=b,L=nx*nz,lp=toL(b,x*S,y*S),px=clamp(lp[0],0,b.W),pz=clamp(lp[1],0,b.D),py=clamp(h,.4,b.ht-.4);
 const D=(i,a,c,e)=>((i%nx+.5)*b.du-a)**2+((Math.floor(i/L)+.5)*ch-c)**2+((Math.floor(i/nx)%nz+.5)*b.dv-e)**2;
 let n=-1,bd=1e9;for(let i=0;i<cell.length;i++)if(cell[i]){const q=D(i,px,py,pz);if(q<bd){bd=q;n=i}}if(n<0)return;
 const ax=(n%nx+.5)*b.du,ay=(Math.floor(n/L)+.5)*ch,az=(Math.floor(n/nx)%nz+.5)*b.dv,rad=Math.min(9,.42*Math.sqrt(d))*Math.max(1,b.du/2.6);let c=0;
 for(let i=0;i<cell.length;i++)if(cell[i]&&(i===n||Math.sqrt(D(i,ax,ay,az))<rad*rr(.75,1.2))){cell[i]=0;if(c++%4===0&&c<40)chunk(b,i)}
 const w=toW(b,ax,az),wx=w[0]/S,wy=w[1]/S;b.dirty=true;addPart(wx,wy,0,0,.14,'#ffb347',9,ay,0,1);addPart(wx,wy,rr(-12,12),rr(-12,12),rr(.7,1.3),'#999999',4+rad*2,ay,.6)}
function ruinsUpdate(dt){let n=0;for(const b of[...ruins]){if(b.dirty&&n<3){n++;rebuild(b)}
 const e=Math.min(1,dt*3);b.lx=(b.lx||0)+(b.tx-(b.lx||0))*e;b.lz=(b.lz||0)+(b.tz-(b.lz||0))*e;if(!b.fall)continue;
 b.fall+=dt/(1.6+b.ht/20);b.tx*=1+dt*1.6;b.tz*=1+dt*1.6;
 for(let k=0;k<2;k++){const s=Math.random()<.5,w=toW(b,(s?Math.random():Math.random()<.5?0:1)*b.W,(s?(Math.random()<.5?0:1):Math.random())*b.D),x=w[0]/S,y=w[1]/S;addPart(x,y,rr(-70,70),rr(-70,70),rr(1,1.8),'#999999',rr(14,24),1,rr(.5,2));addPart(x,y,rr(-120,120),rr(-120,120),1,b.wall,rr(4,8),rr(1,4),rr(2,7))}
 if(Math.hypot(b.px-P.x,b.py-P.y)<700)shake(.25);
 if(b.fall>=1){razeBld(b);boom(b.px,b.py,2,1,[b.wall,'#6a655c'])}}}
