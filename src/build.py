import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import re
s=open('orig.html').read();F=lambda n:open(n).read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
i=s.index('<meta name="claude:search"');j=s.index('>',i)+1
s=s[:i]+'<meta name="claude:search" content="A 3D first-person and third-person open-world action game in Hebrew about a pan cook named Tzachi. The world is a life-size map of the real 10.5 km drive from Hadera to Caesarea, Israel, with about 15,000 real building footprints, highways 2 and 4, the coast and the real street network of Hadera, Caesarea and Or Akiva. Walk or hijack cars, follow checkpoints guarded by street gangs, fight with an arsenal from frying pans to rockets, knock buildings down piece by piece, and play a pan-cooking minigame. Touch joystick and buttons on phones; keyboard and mouse on desktop.">'+s[j:]
rep("<script>\n{\nconst $=","<script src=\"map.js\"></script>\n<script>\n{\nconst $=")
cut("/* ================= map (logic","/* ================= WebGL",F('a_map.js'))
# gl
rep("uniform mat4 uVP;uniform mat4 uM;varying","uniform mat4 uVP;uniform mat4 uM;uniform highp vec3 uEye;varying")
rep("const VS='attribute","const VS='precision highp float;attribute")
rep("gl_Position=uVP*w;","gl_Position=uVP*vec4(w.xyz-uEye,1.0);")
rep("uniform float uTx;uniform float uBl;","uniform float uTx;uniform float uBl;uniform float uSk;uniform vec3 uSO;")
rep("vec4 q=uLM*vec4(vW+n*.35,1.);","vec4 q=uLM*vec4(vW-uSO+n*.35,1.);")
rep("return mix(mix(step(z,dep(g))","float ed=smoothstep(.82,.98,max(abs(q.x),abs(q.y)));return mix(mix(mix(step(z,dep(g))")
rep("step(z,dep(g+vec2(uTx))),f.x),f.y);}","step(z,dep(g+vec2(uTx))),f.x),f.y),1.,ed);}")
rep("bool sx=abs(n.x)>.5;float u=sx?vP.z:vP.x,k=floor((sx?vP.x:vP.z)*.25+.5),v=vP.y;","vec2 hn=normalize(n.xz);float u=dot(vP.xz,vec2(-hn.y,hn.x)),k=floor(dot(vP.xz,hn)*.25+.37),v=vP.y;")
rep(" float df=max(dot(n,uL),0.);",""" if(uSk>1.5)b*=.84+.2*ns(vec2(vP.x*9.+vP.z*7.,vP.y*13.))+.12*ns(vP.xy*70.);else if(uSk>.5)b*=.95+.1*ns(vP.xy*40.+vP.z*31.);
 float df=max(dot(n,uL),0.);""")
rep("vec3 c=b*(am+df*sh*vec3(1.12,.93,.68));","""vec3 c=b*(am+df*sh*vec3(1.12,.93,.68));
 if(uSk>.5&&uSk<1.5){float wr=clamp((dot(n,uL)+.45)/1.45,0.,1.),ri=pow(1.-max(dot(-e,n),0.),3.);c=b*(am+vec3(.07,.03,.01)+wr*vec3(.98,.80,.62)*.9)+vec3(.20,.13,.09)*ri+vec3(.16,.14,.11)*pow(max(dot(normalize(uL-e),n),0.),28.);}""")
rep("'uTx','uBl']","'uTx','uBl','uSk','uSO']")
cut("/* ---- static world mesh ---- */"," const cv=[];const f=(a,b,c,d,n)",F('b_world.js').replace("/* the restaurant front",F('s_shops.js')+"/* the restaurant front",1))
cut("let shadowPass=null,shDirty=0;","let qBuf;","let shadowPass=null,shDirty=0,SHC=null;\n"+F('c_shadow.js'))
rep("let VP=ID;\nfunction project(x,y,z){const m=VP,","let VP=ID,EYE=[0,0,0];\nfunction project(x,y,z){x-=EYE[0];y-=EYE[1];z-=EYE[2];const m=VP,")
# traffic
cut("const DX=[1,0,-1,0]","function carBlocked(",F('e_traffic.js'))
rep("if(Math.abs(st)<.08&&c.sp>40&&road===ROAD){const d=adiff(na,Math.round(na/(Math.PI/2))*Math.PI/2);if(Math.abs(d)<.45)na+=d*Math.min(1,dt*2.6)}",
"if(Math.abs(st)<.08&&c.sp>40&&road===ROAD){const q=nearRoad(c.x,c.y,0,0);if(q){let d=adiff(na,q.a);const f=Math.abs(d)<1.57?1:-1,h=ptOn(q.e.p,q.e.c,q.s+f*c.sp*.22);d=adiff(na,h.a+(f<0?Math.PI:0));if(Math.abs(d)<.5)na+=d*Math.min(1,dt*3.2)}}")
rep("// lane assist: with the stick released on a street, settle parallel to it","// lane assist: with the stick released on a street, settle along its curve")
# destruction
rep("const g=mini.getContext('2d');g.fillStyle='#58595f';g.fillRect(i%MW,Math.floor(i/MW),1,1)","const g=mini.getContext('2d');g.fillStyle='#8b8a80';g.fillRect((i%MW)>>1,Math.floor(i/MW)>>1,1,1)")
cut("function voxelize(b){","function drawRuins()",F('d_break.js'))
# missions
cut("/* ================= missions"," else if(M.i===1&&M.ph==='def3'",F('f_miss.js'))
rep("near(HARBOR)","near(VILLA)")
rep("Math.hypot(e.x-HARBOR.x,e.y-HARBOR.y)<700","dist(e,VILLA)<700")
rep("המחסן בדרום. מחר.","המחסן בחדרה. מחר.")
rep("setRoute('קח את הכלבים הביתה למגדל',ROUTES.home,HOME)","setRoute('קח את הכלבים הביתה למגדל','home',HOME)")
i=s.index("setTimeout(()=>{P.hp=100;P.ar=50;P.safe=time+4;");j=s.index("},2400)}",i)
s=s[:i]+"setTimeout(()=>{P.hp=100;P.ar=50;P.safe=time+4;P.money=Math.floor(P.money*.9);if(P.car){P.car.ai=null;P.car=null}state='play';const go=()=>M.i<4?startMission(M.i,true):(clearHostiles(),placeAt(nearRoad(P.x,P.y)),state='play');showCard('חזרת לעניינים','צחי מתעורר עם תחבושת ומחבת ביד. \"עוד פעם?\"\\nממשיכים מהנקודה האחרונה שעברת.\\n(−10% מהכסף)','לנסות שוב',go)"+s[j:]
# init
cut("P.x=HOME.x;P.y=HOME.y;yaw=0;","/* ================= update","""placeAt(HOME,M0=DRIVE[0][0][1]&&{x:RT[2][0],y:RT[2][1]});
for(let k=0;k<38;k++)spawnTraffic(false);
const PK=['health','armor','cash','ammo'];
for(let k=0;k<900&&walkPts.length;k++){const p=walkPts[Math.floor(R()*walkPts.length)];if(!solid(tAt(p.x,p.y)))pickups.push({x:p.x,y:p.y,k:PK[k%4],w:4+Math.floor(R()*23),t:Infinity,home:1})}

""")
rep("placeAt(HOME,M0=DRIVE[0][0][1]&&{x:RT[2][0],y:RT[2][1]})","placeAt(HOME,{x:RT[3][0],y:RT[3][1]})")
# movement at human speed
rep("moveCircle(P,vx*175*dt,vy*175*dt,9);P.walk+=dt*m*11","{const v=(m<.62?m/.62*15:15+(m-.62)/.38*(FASTWALK-15))*(keys.ShiftLeft?.22:1);moveCircle(P,vx/m*v*dt,vy/m*v*dt,5);P.walk+=dt*(3+v*.09)}")
rep("let camA=0,inCar=false","const FASTWALK=68; // px/s: a full stick is a run, a half stick is a walk\nlet camA=0,inCar=false")
rep("const want=w.k==='melee'?20:(e.boss?220:170),sp=e.boss?32:38;","const want=w.k==='melee'?14:(e.boss?220:170),sp=w.k==='melee'?46:d>want+90?30:e.boss?12:14;")
rep("vx=-Math.sin(ta)*e.str*.7;vy=Math.cos(ta)*e.str*.7;","vx=-Math.sin(ta)*e.str*.8;vy=Math.cos(ta)*e.str*.8;")
rep("e.walk+=dt*3.5;","")
rep("moveCircle(p,Math.cos(p.a)*160*dt,Math.sin(p.a)*160*dt,8)}","moveCircle(p,Math.cos(p.a)*48*dt,Math.sin(p.a)*48*dt,5)}")
rep("p.x=nx","p.x=nx") if s.count("p.x=nx")==1 else None
rep("moveCircle(e,vx*sp*dt,vy*sp*dt,9)","moveCircle(e,vx*sp*dt,vy*sp*dt,5)")
rep(" shakeT=Math.max(0,shakeT-dt*2)}"," if(!P.car)animate(P,dt);for(const e of enemies)animate(e,dt);for(const p of peds)animate(p,dt);\n shakeT=Math.max(0,shakeT-dt*2)}")
rep("else if(c.ai==='gang'){","else if(c.ai==='gang'&&dist(c,P)>2400)c.sp=0;\n  else if(c.ai==='gang'){")
rep("if(cars.filter(c=>c.ai==='traffic').length<24&&Math.random()<dt)spawnTraffic(true);","if(cars.filter(c=>c.ai==='traffic').length<38&&Math.random()<dt*5)spawnTraffic(true);")
rep("const sp=Math.abs(a.sp);if(sp>70&&!a.dead)","const sp=Math.abs(a.sp);if(sp>70&&!a.dead&&dist(a,P)<2600)")
# people
cut("function person(x,y,a,o){const X=x*S","function carM(c){",F('g_people.js'))
rep("const y=tAt(c.x,c.y)===ROAD?0:.12;","const y=0;")
rep("const g=(tAt(x,y)===ROAD?.03:.16);","const g=.03;if(l<2){for(let k=0;k<5;k++)dbox(x*S,g+k*.003,y*S,k*.314,.62,.003,.62,[.02,.02,.03],1,.13);return}")
rep("function wipe(o){if(gl){gl.bindBuffer(gl.ARRAY_BUFFER,staticBuf);","function wipe(o){if(o.f)o.dead=1;if(gl&&o.ck&&o.ck.buf){gl.bindBuffer(gl.ARRAY_BUFFER,o.ck.buf);")
rep("if(shDirty&&shadowPass&&time>shDirty){shDirty=0;shadowPass()}","stream(P.x*S,P.y*S);if(shadowPass&&(!SHC||shDirty&&time>shDirty||Math.hypot(P.x*S-SHC[0],P.y*S-SHC[1])>45)){shDirty=0;const vy=viewYaw();shadowPass(P.x*S+Math.cos(vy)*40,P.y*S+Math.sin(vy)*40)}")
rep("Math.hypot(P.x*S-SHC[0],P.y*S-SHC[1])>45","Math.hypot(P.x*S-SHC[0],P.y*S-SHC[1])>85")
rep("const vw=lookAt(eye,tgt,[0,1,0]);VP=mul(pr,vw);","const vw=lookAt([0,0,0],[tgt[0]-eye[0],tgt[1]-eye[1],tgt[2]-eye[2]],[0,1,0]);VP=mul(pr,vw);EYE=eye;")
rep(" bindBuf(staticBuf);gl.uniformMatrix4fv(U.uM,false,ID);"," gl.uniformMatrix4fv(U.uM,false,ID);")
rep("gl.drawArrays(gl.TRIANGLES,0,staticN);drawRuins();","gl.uniform1f(U.uSk,0);drawGround(eye,fy,fz);drawWorld(eye,fy,fz,Math.tan(fov*(P.car&&camMode==='tp'?1.18:1)/2)*W/H);drawSigns(eye);drawRuins();")
rep("return d<230&&(d<12+r","return d<330&&(d<12+r")
rep("person(d.x,d.y,d.a,{body:d.boss?'#7a5a10':'#2b2b2b',lying:1,s:d.boss?1.3:1})}","bodies.push(d)}")
rep(" for(const d of decals){if(!vis(d.x,d.y))continue;"," const bodies=[];for(const d of decals){if(!vis(d.x,d.y))continue;")
rep(" for(const p of peds)if(vis(p.x,p.y))person(p.x,p.y,p.a,{body:p.col,walk:time*14,hat:'#333333'});"," person.b=0;for(const d of bodies)person(d.x,d.y,d.a,{body:d.c||(d.boss?'#7a5a10':'#2b2b2b'),lying:1,look:d.look,s:d.boss?1.25:1});for(const p of peds)if(vis(p.x,p.y))person(p.x,p.y,p.a,{body:p.col,an:p,look:p.look??=Math.floor(Math.random()*4),bare:1});")
rep(" for(const d of dogs)if(!(d.free&&P.car)&&vis(d.x,d.y))dogM(d);\n","")
rep("person(e.x,e.y,e.a,{body:e.boss?'#7a5a10':e.c||'#2b2b2b',w:e.w,walk:e.walk,hurt:e.hurt,swing:e.swing,s:e.boss?1.3:1});","person(e.x,e.y,e.a,{body:e.boss?'#7a5a10':e.c||'#2b2b2b',w:e.w,an:e,look:e.look??=Math.floor(Math.random()*4),bare:e.look%2,hat:e.look===0||e.look===2&&e.boss?'#8c1f1f':0,hurt:e.hurt,swing:e.swing,s:e.boss?1.25:1});")
rep("person(P.x,P.y,P.a,{body:'#f6f4ee',legs:'#333333',w:P.w,walk:P.walk,hurt:P.hurt,swing:P.swing,chef:1});","person(P.x,P.y,P.a,{body:'#f1efe8',legs:'#2f3440',w:P.w,an:P,look:0,hurt:P.hurt,swing:P.swing,chef:1});\n bindBuf(cubeBuf);gl.uniform1f(U.uVC,0);gl.uniform1f(U.uSk,0);for(const d of dogs)if(!(d.free&&P.car)&&vis(d.x,d.y))dogM(d);")
rep("decals.push({k:'body',x:e.x,y:e.y,a:ang,boss:e.boss,t:40})","decals.push({k:'body',x:e.x,y:e.y,a:ang,boss:e.boss,look:e.look,c:e.c,t:40})")
# fp arms
rep("basisBox(at(.5+sv,.3,-.32+bob),f,upv,r,.5,.12,.12,C('#f6f4ee'));basisBox(at(.78+sv,.3,-.3+bob),f,upv,r,.12,.1,.1,C('#d9a27a'));","armFP(at(.6+sv,.27,-.27+bob),f,upv,r,C('#f1efe8'));")
rep("basisBox(at(1.05+sv,.25,-.26+bob),f,upv,r,.42,.04,.42,C('#2a2a2a'))","basisBox(at(.76+sv,.26,-.24+bob),f,upv,r,.3,.022,.035,C('#3b3b3d'));bindBuf(peopleBuf);RO={o:[0,0,0],f:[1,0,0],u:[0,1,0],r:[0,0,1],s:1};bone('disc',at(1.05+sv,.27,-.25+bob),upv,f,C('#232325'),0,[.82,.82,.82]);bindBuf(cubeBuf)")
rep("basisBox(at(.6,.3,-.3+bob),f,upv,r,.5,.12,.12,C('#f6f4ee'));basisBox(at(.9,.3,-.28+bob),f,upv,r,.12,.12,.12,","armFP(at(.6,.27,-.27+bob),f,upv,r,C('#f1efe8'));basisBox(at(.68,.26,-.22+bob),f,upv,r,.09,.12,.09,")
rep("basisBox(at(.45-rc,.22,-.3+bob),f,upv,r,.45,.12,.12,C('#f6f4ee'));","armFP(at(.42-rc,.2,-.29+bob),f,upv,r,C('#f1efe8'));if(w.L>.5)armFP(at(.5-rc+w.L*.25,.17,-.28+bob),f,upv,r,C('#f1efe8'),-4);")
# nav, map, hud
cut("let route=[],wayp=null,routeT=0;","const MV={x:0","""let route=[],wayp=null,routeT=0;
function findRoute(){const g=wayp||M.marker;route=g?pathBetween(P,g):[]}
function navUpdate(dt){if(wayp&&Math.hypot(wayp.x-P.x,wayp.y-P.y)<150){wayp=null;routeT=0;toast('הגעת ליעד',1)}routeT-=dt;if(routeT<=0){routeT=.8;findRoute()}}
function drawRoute(g,ox,oy,k,w){if(route.length<2)return;g.save();g.lineJoin=g.lineCap='round';g.beginPath();route.forEach((p,n)=>{const x=ox+p[0]/T*k,y=oy+p[1]/T*k;n?g.lineTo(x,y):g.moveTo(x,y)});g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=w+2;g.stroke();g.strokeStyle=wayp?'#c77dff':'#ffc94a';g.lineWidth=w;g.stroke();g.restore()}
/* the big map is drawn from the real outlines */
const RP2={};for(const e of ED){const k=e.ref===2||e.cl===0?'2':e.cl===1?'1':e.cl<4?'3':e.w>=5?'5':'6',q=RP2[k]||(RP2[k]={p:new Path2D(),w:e.w,k});q.w=Math.max(q.w,e.w);e.p.forEach((v,i)=>i?q.p.lineTo(v[0]/T,v[1]/T):q.p.moveTo(v[0]/T,v[1]/T))}
const RLK=['6','5','3','1','2'].filter(k=>RP2[k]),RLC={2:'#5b9bea',1:'#ee7a5c',3:'#f0c869',5:'#f4f1e8',6:'#d6d1c4'},FP2=new Path2D();for(const[,f]of MD.foot)for(let i=0;i<f.length;i+=2)i?FP2.lineTo(f[i]/20,f[i+1]/20):FP2.moveTo(f[i]/20,f[i+1]/20);
const bPath=b=>{if(!b.path){b.path=new Path2D();for(let i=0;i<b.N;i++)i?b.path.lineTo(b.X[i]/2,b.Z[i]/2):b.path.moveTo(b.X[i]/2,b.Z[i]/2);b.path.closePath()}return b.path};
/* one name per street and one number every couple of kilometres for the big map */
const STN=[],SHD=[];{const seen={},rs={};for(const e of ED){const m=ptOn(e.p,e.c,e.len/2);if(e.nm&&e.len>320){const l=seen[e.nm]||(seen[e.nm]=[]);if(!l.some(o=>Math.hypot(o.x-m.x,o.y-m.y)<5000)){l.push(m);STN.push({t:e.nm,x:m.x/T,y:m.y/T,a:m.a})}}if(e.ref){const l=rs[e.ref]||(rs[e.ref]=[]);if(!l.some(o=>Math.hypot(o.x-m.x,o.y-m.y)<13000)){l.push(m);SHD.push({t:''+e.ref,x:m.x/T,y:m.y/T})}}}}
""")
rep("MV.z=Math.max(5,H/MH*.95)","MV.z=1.6")
rep("MV.x=W/k>MW?MW/2:clamp(MV.x,cx/k-4,MW-cx/k+4);MV.y=H/k>MH+16?MH/2:clamp(MV.y,cy/k-9,MH-cy/k+9);","MV.x=W/k>MW+80/k?MW/2:clamp(MV.x,(cx-40)/k,MW-(cx-40)/k);MV.y=H/k>MH+200/k?MH/2:clamp(MV.y,(cy-100)/k,MH-(cy-100)/k);")
rep("g.fillStyle='#2c4a59';","g.fillStyle='#4a543e';")
rep(" g.lineWidth=1;g.strokeStyle='rgba(0,0,0,.45)';for(const b of blds)if(!b.gone)g.strokeRect(ox+b.x*k+.5,oy+b.y*k+.5,b.w*k-1,b.h*k-1);",""" g.save();g.translate(ox,oy);g.scale(k,k);g.lineJoin=g.lineCap='round';if(k>1.2){g.lineWidth=.8;g.strokeStyle='#b8ae98';g.stroke(FP2)}
 for(const pass of[0,1])for(const c of RLK){if(c==='6'&&k<.8||c==='5'&&k<.3)continue;const q=RP2[c];g.lineWidth=Math.max(q.w/2,(c<4?2.4:.8)/k)+(pass?0:2/k);g.strokeStyle=pass?RLC[c]:'#4b4a48';if(pass||k>.7||c<4)g.stroke(q.p)}
 if(k>1){g.lineWidth=.8/k;g.strokeStyle='rgba(40,20,12,.8)';for(const b of blds){if(b.gone)continue;const X=ox+b.cx/2*k,Y=oy+b.cz/2*k,r=b.W*k;if(X<-r||Y<-r||X>W+r||Y>H+r)continue;g.fillStyle=b.kind==='kolina'?'#e0a72e':b.kind==='tower'?'#f3efe6':b.kind==='ware'?'#98a0a6':'#b98468';const h=bPath(b);g.fill(h);if(k>1.6)g.stroke(h)}}g.restore();
 if(k>2){g.save();g.font='600 11px Heebo, system-ui, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.85)';g.fillStyle='#22252a';for(const n of STN){const X=ox+n.x*k,Y=oy+n.y*k;if(X<-60||Y<-60||X>W+60||Y>H+60)continue;let a=n.a;if(Math.cos(a)<0)a+=Math.PI;g.save();g.translate(X,Y);g.rotate(a);g.strokeText(n.t,0,0);g.fillText(n.t,0,0);g.restore()}g.restore()}
 if(k>1.3){g.save();for(const[q,n]of BUSN){const X=ox+q.x/T*k,Y=oy+q.y/T*k;if(X<0||Y<0||X>W||Y>H)continue;g.fillStyle='#1b1b1b';g.fillRect(X-5.5,Y-5.5,11,11);g.fillStyle='#f4c81c';g.fillRect(X-4.5,Y-4.5,9,9);if(k>5){g.font='600 10px Heebo, system-ui, sans-serif';g.textAlign='center';g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=3;g.strokeText(n,X,Y+14);g.fillText(n,X,Y+14)}}if(k>4){g.font='700 10px Heebo, system-ui, sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(60,20,10,.9)';g.fillStyle='#ffe9b8';for(const s of SHB){const X=ox+s.x/2*k,Y=oy+s.z/2*k;if(X<0||Y<0||X>W||Y>H)continue;g.strokeText(s.n,X,Y);g.fillText(s.n,X,Y)}}g.restore()}
 for(const n of SHD){const X=ox+n.x*k,Y=oy+n.y*k,w=n.t.length>1?26:20;g.fillStyle='#fff';g.fillRect(X-w/2-1.5,Y-10.5,w+3,21);g.fillStyle=n.t==='2'?'#1d4f9a':'#b3372a';g.fillRect(X-w/2,Y-9,w,18);g.fillStyle='#fff';g.font='900 13px Heebo, system-ui, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n.t,X,Y+1)}""")
rep("drawMap(){const c=$('mapC')","drawMap(){const c=$('mapC')")
rep("for(const l of labels)tx(","for(const l of labels)if(l.tn?k<1.2:l.jn?k>.9:l.lo?k>2.2:k>.24||l.far>320)tx(")
rep("clamp(MV.z*f,2.2,22)","clamp(MV.z*f,Math.min(.16,H/MH*.9),14)")
rep("גררו כדי לזוז · הקישו על מקום כדי לנווט אליו","גררו כדי לזוז · הקישו על מקום כדי לנווט אליו<br><small>נתוני מפה: © OpenStreetMap contributors, ODbL · Overture Maps · Microsoft ML Buildings</small>")
rep("<span>מפת העיר</span>","<span>חדרה – קיסריה</span>")
rep("if(!p||p.d>150)continue;","if(!p||l.tn||p.d>(l.far||150))continue;")
i=s.index("mh=ms*MH/MW,");j=s.index(" // stats",i)
s=s[:i]+"""mh=ms*.747,mx=12+(parseInt(getComputedStyle(document.body).paddingLeft)||0),my=top,sc=ms/(P.car?5600:3200),ax=mx+ms/2,ay=my+mh/2,ox=ax-P.x*sc,oy=ay-P.y*sc;
 ctx.fillStyle='#000';ctx.fillRect(mx-3,my-3,ms+6,mh+6);ctx.save();ctx.beginPath();ctx.rect(mx,my,ms,mh);ctx.clip();ctx.fillStyle='#4a543e';ctx.fillRect(mx,my,ms,mh);ctx.drawImage(mini,ox,oy,MW*T*sc,MH*T*sc);
 const dot=(x,y,c,r=3,pin)=>{let X=ox+x*sc,Y=oy+y*sc;if(pin){const f=Math.max(Math.abs(X-ax)/(ms/2-5),Math.abs(Y-ay)/(mh/2-5),1);X=ax+(X-ax)/f;Y=ay+(Y-ay)/f}ctx.fillStyle=c;ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fill()};
 drawRoute(ctx,ox,oy,sc*T,2);
 enemies.forEach(e=>dot(e.x,e.y,'#ff3b30',1.8));for(let i=M.cp+1;i<M.cps.length;i++)dot(M.cps[i].x,M.cps[i].y,'#5fd0ff',2);if(M.marker)dot(M.marker.x,M.marker.y,'#ffc94a',4,1);if(wayp)dot(wayp.x,wayp.y,'#c77dff',4,1);
 {const q=nearRoad(P.x,P.y,0,1);if(q&&q.d<q.e.w*4+40){const e=q.e,t=e.ref?'כביש '+e.ref+(e.nm&&e.ref!==4?' · '+e.nm:''):e.nm;if(t){ctx.fillStyle=e.ref===2?'rgba(29,79,154,.92)':e.ref?'rgba(160,50,38,.92)':'rgba(0,0,0,.66)';ctx.fillRect(mx,my,ms,15);ctx.fillStyle='#fff';ctx.font='700 10px Heebo, system-ui, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,ax,my+8,ms-6)}}}
 ctx.translate(ax,ay);ctx.rotate(viewYaw());ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-4,-4);ctx.lineTo(-4,4);ctx.fill();ctx.restore();
"""+s[j:]
rep("*S*3.6*1.4)","*S*3.6)")
rep("const m=Math.round(Math.hypot(M.marker","const m=Math.round(Math.hypot(M.marker") if 0 else None
rep("צחי, טבח מחבתות בקולינה קיסריה. כל יום בדרך לעבודה – צרות.","צחי, טבח מחבתות בקולינה קיסריה. כל יום בדרך לעבודה, בכבישים האמיתיים מחדרה לקיסריה – צרות.")
rep("ג׳ויסטיק שמאלי: הליכה ונהיגה","ג׳ויסטיק שמאלי: הליכה, עד הסוף: ריצה, וגם נהיגה")
rep("window.__g={P,M,blds,PR,","window.__g={P,M,blds,PR,ED,DRIVE,stream,SHB,SGN,BUSN,mallWalls,STAT:()=>{let t=0,n=0,l=0;for(const c of CHK.values())if(c.buf){t+=c.n/3;n++}for(const c of LCL.values())if(c.buf)l+=c.o[4]/3;return{tris:t,chunks:n,ground:l,spots:SPOTS.length,labels:labels.length,props:PR.size}},KOL,HOME,VILLA,WARE,CAGE,tAt,solid,hitBld,razeBld,update,render,spawnEnemy,toggleCar,openMap,setPitch:v=>{pitch=v},nearRoad,pathBetween,plen,get routeN(){return route.length},set state(v){state=v},clr:()=>{enemies=[]},get dogs(){return dogs},")
rep("g.imageSmoothingEnabled=false;g.drawImage(mini,ox","g.imageSmoothingEnabled=true;g.drawImage(mini,ox")
rep("W/H,.2,1600)","W/H,.2,5200)")
rep("d=Math.hypot(dx,dy);if(d<34&&d>0){","d=Math.hypot(dx,dy);if(d<34&&d>0){if(a.ai==='traffic'&&b.ai==='traffic'||Math.abs(Math.cos(a.a-b.a))>.85&&Math.abs(dy*Math.cos(a.a)-dx*Math.sin(a.a))>17)continue;")
open('../index.html','w').write(s);print(len(s))
# name and logo
NM='בדרך למשמרת סרוויס מחבתות בקולינה קיסריה'
s=s.replace('<title>צחי: מחבתות וקליעים</title>','<title>'+NM+'</title>')
rep('<div class="panel"><h2 id="cardT">צחי: מחבתות וקליעים</h2>','<div class="panel">'+F('logo.svg').replace('\n','')+'<h2 id="cardT">'+NM+'</h2>')
rep("$('cardT').textContent=t;","$('cardT').textContent=t;{const L=t==='"+NM+"';$('logo').style.display=L?'block':'none';$('cardT').style.display=L?'none':''}")
rep("showCard('צחי: מחבתות וקליעים','צחי, טבח מחבתות בקולינה קיסריה. כל יום בדרך לעבודה, בכבישים האמיתיים מחדרה לקיסריה – צרות.","showCard('"+NM+"','צחי, טבח מחבתות, בדרך למשמרת סרוויס בקולינה קיסריה. הדרך האמיתית מחדרה – וכנופיה שלמה באמצע.")
rep("צחי יוצא מהמגדל למשמרת בקולינה קיסריה.","צחי יוצא מהמגדל למשמרת סרוויס בקולינה קיסריה.")
rep("showCard('הביתה','צחי והכלבים על המרפסת. השמש שוקעת לים, הטאבון חם.\\nמחר עוד משמרת.","showCard('הביתה','צחי והכלבים על המרפסת. השמש שוקעת לים, הטאבון חם.\\nמחר עוד משמרת.")
s=s.replace("</style>"," #logo{display:none;width:min(100%,30vh,400px);margin:0 auto 10px}\n</style>",1)
open('../index.html','w').write(s)
# three times the top speed for the player's car (330/270 -> 990/810 px/s); long moves are split so nothing is jumped over
rep("max=(c.mine||c.mine2?330:270)*","max=(c.mine||c.mine2?990:810)*")
rep("c.sp+=thr*(c.sp>5?600:210)*dt","c.sp+=thr*(c.sp>5?600+Math.max(0,c.sp-330)*.9:210)*dt")
rep("rate=v<60?v/60*2.3:2.3-1.25*Math.min(1,(v-60)/270)","rate=v<60?v/60*2.3:2.3-1.25*Math.min(1,(v-60)/270)-.4*Math.max(0,Math.min(1,(v-330)/660))")
rep("const go=a=>{const x=c.x+Math.cos(a)*c.sp*dt,y=c.y+Math.sin(a)*c.sp*dt;if(carBlocked(x,y,a))return false;c.x=x;c.y=y;c.a=a;return true}",
 "const go=a=>{const n=Math.max(1,Math.ceil(v*dt/12)),dx=Math.cos(a)*c.sp*dt/n,dy=Math.sin(a)*c.sp*dt/n;let i=0;while(i<n&&!carBlocked(c.x+dx,c.y+dy,a)){c.x+=dx;c.y+=dy;i++}if(!i)return false;c.a=a;return true}")
rep("c.hp-=v*.015;shake(v/500)","c.hp-=Math.min(v,500)*.015;shake(Math.min(v/500,1))")
rep("const rel=Math.abs(a.sp-b.sp);if(rel>120)","const rel=Math.min(500,Math.abs(a.sp-b.sp));if(rel>120)")
rep("v=P.car?Math.abs(P.car.sp):0,gr=","v0=P.car?Math.abs(P.car.sp):0,v=v0>330?330+(v0-330)*.3:v0,gr=")
open('../index.html','w').write(s)
# the player's car takes a fifth of the damage
rep("if(c.dead)return;c.hp-=d;if(c===P.car)","if(c.dead)return;c.hp-=c===P.car||c.mine||c.mine2?d*.2:d;if(c===P.car)")
rep("c.hp-=Math.min(v,500)*.015;","c.hp-=Math.min(v,500)*.003;")
open('../index.html','w').write(s)
# self driving while the gas is held
rep("function drivePlayer(c,thr,st,dt){",F('z_auto.js')+"function drivePlayer(c,thr,st,dt){AP.on=false;if(Math.abs(st)>=.08){c.apM=.35;c.apL=1;c.apO=undefined}else c.apM=Math.max(0,(c.apM||0)-dt);if(thr>0&&!c.apM&&c.sp>-60||thr>0&&c.apR>0){const o=autoDrive(c,dt);if(o){thr=o.thr;st=o.st;AP.on=true}}else{c.apS=c.apR=0;if(thr<=0)AP.stop=false}")
rep("if(Math.abs(st)<.08&&c.sp>40&&road===ROAD)","if(!AP.on&&Math.abs(st)<.08&&c.sp>40&&road===ROAD)")
rep("ctx.fillText(kmh+' קמ״ש',rx,top+102)}","ctx.fillText(kmh+' קמ״ש',rx,top+102);if(AP.on){const X=rx-ctx.measureText(kmh+' קמ״ש').width-10,t=AP.lead?'אוטומטי · שומר מרחק':'נהיגה אוטומטית';ctx.font='800 14px Heebo, system-ui, sans-serif';ctx.strokeText(t,X,top+100);ctx.fillStyle=AP.lead?'#ffc94a':'#7dffa0';ctx.fillText(t,X,top+100)}}")
rep('ויש כפתורי גז ובלם','וכשמחזיקים גז הוא נוהג לבד במסלול (הזזת ההגה מחזירה לך שליטה)')
rep('WASD: תנועה ונהיגה','WASD: תנועה ונהיגה (ברכב, W לבד = נהיגה אוטומטית)')
rep("window.__g={P,","window.__g={AP,apPlan,P,")
open('../index.html','w').write(s)
# first stop at Shauli
i=s.index("if(i===0){M.ph='drive';setRoute(");j=s.index("\n if(i===1){M.ph='cookA'",i)
s=s[:i]+"if(i===0){if(M.ate)driveWork(Math.max(from,SHU.from));else{M.ph='shauli';setObj('סע לשווארמה שאולי',SHU)}}"+s[j:]
rep("function startMission(i,skipCard){M.i=i;",F('y_shauli.js')+"function startMission(i,skipCard){M.i=i;if(!skipCard)M.ate=false;")
rep("if(skipCard){const D=DRIVE[i],c=D?[...along(...D),D[0]]:[];placeAt(","if(skipCard&&i===0&&(!M.ate||from<=SHU.from)){placeAt(M.ate?SHU.road:HOME,M.ate?along(...DRIVE[0])[SHU.from]:SHU);go()}else if(skipCard){const D=DRIVE[i],c=D?[...along(...D),D[0]]:[];placeAt(")
rep(" if(M.i===0&&M.ph==='drive'&&lastCp()"," if(M.i===0&&M.ph==='shauli')shauliUpdate();\n if(M.i===0&&M.ph==='drive'&&lastCp()")
rep("for(const p of peds)if(vis(p.x,p.y))person(","if(vis(SHU.man.x,SHU.man.y))person(SHU.man.x,SHU.man.y,SHU.man.a,{body:SHU.man.col,an:SHU.man,look:1,bare:1,chef:1});for(const p of peds)if(vis(p.x,p.y))person(")
rep("תעבור בכל הנקודות בדרך ותגיע לקולינה לפני שהמשמרת מתחילה.","אבל קודם כול אוכלים: תעצור אצל שאולי, תרד מהרכב ותקנה שווארמה.\\nאחר כך תעבור בכל הנקודות ותגיע לקולינה לפני שהמשמרת מתחילה.")
rep("window.__g={AP,","window.__g={SHU,driveWork,AP,")
open('../index.html','w').write(s)

rep("wayp=null;routeT=0;toast('הגעת ליעד',1)","wayp=null;routeT=0;if(P.car&&AP.on)AP.stop=true;toast('הגעת ליעד',1)")
rep("const t=AP.lead?'אוטומטי · שומר מרחק':'נהיגה אוטומטית'".replace("const t=","t="),"t=AP.arr||AP.stop?'הגעת · הרכב עוצר':AP.lead?'אוטומטי · שומר מרחק':'נהיגה אוטומטית'")
rep("return{AP" if "return{AP" in s else "window.__g={SHU,","return{AP" if "return{AP" in s else "window.__g={setWay:q=>{wayp=q;findRoute()},get way(){return wayp},SHU,")
open('../index.html','w').write(s)

# ---- night, balcony ----
rep("uniform float uSk;uniform vec3 uSO;","uniform float uSk;uniform vec3 uSO;uniform float uN;uniform sampler2D uLT;uniform vec2 uLO;uniform vec4 uHL;")
rep("vec3 skyc(vec3 r){return ","vec3 skyc(vec3 r){if(uN>.5)return mix(vec3(.17,.15,.15),vec3(.025,.032,.06),smoothstep(-.05,.5,r.y));return ")
rep("float lit=step(.8,rn);gs=mix(gs,vec3(.95,.72,.40)*(.7+.3*rn),lit*.75);","float lit=step(uN>.5?(m<1.5&&v<3.2?.35:.84):.8,rn);gs=mix(gs,uN>.5?mix(vec3(1.,.74,.40),vec3(.80,.90,1.),step(.5,fract(rn*37.)))*(.55+.45*fract(rn*91.)):vec3(.95,.72,.40)*(.7+.3*rn),lit*(uN>.5?.95:.75));")
rep("em=max(em,win*lit*.55);","em=max(em,win*lit*(uN>.5?.92:.55));")
rep("c=mix(c,b,em);float f=clamp(","""if(uN>.5){c=b*(vec3(.135,.145,.195)*(.75+.35*n.y)+df*sh*vec3(.09,.105,.15));vec2 lq=(vW.xz-uLO)/640.+.5;if(lq.x>0.&&lq.y>0.&&lq.x<1.&&lq.y<1.){vec3 L=texture2D(uLT,lq+n.xz*.004).rgb;c+=b*L*(1.45*exp(-max(vW.y-2.,0.)*.13))*(.62+.38*max(n.y,0.));}
  vec2 hd=vW.xz-uHL.xy;float hf=dot(hd,uHL.zw),hs2=abs(hd.x*uHL.w-hd.y*uHL.z);if(uHL.z!=0.||uHL.w!=0.)c+=b*vec3(1.5,1.38,1.12)*smoothstep(0.,4.,hf)*exp(-hf*.036)*(1.-smoothstep(1.+.12*hf,2.6+.42*hf,hs2))*exp(-max(vW.y-.9,0.)*.7);
  if(gl>0.){vec3 rf=reflect(e,n);c=mix(c,skyc(rf),clamp(gl*.35,0.,.5));}}
 c=mix(c,b,em);float f=clamp(""")
rep("c=mix(c,c*c*(3.-2.*c),.4)*vec3(1.03,1.,.94)","if(uN>.5)c=pow(c,vec3(.88));else c=mix(c,c*c*(3.-2.*c),.4)*vec3(1.03,1.,.94)")
rep("'uSk','uSO']","'uSk','uSO','uN','uLT','uLO','uHL']")
i=s.index("function drawSky(){");j=s.index("\n const g=sctx.createLinearGradient",i)
s=s[:j]+"\n if(NIGHT){nightSky(w,h,hy);return}"+s[j:]
rep("tgt=[px+fy*3,(P.car?1.2:1.5)+Math.sin(pitch)*6,pz+fz*3]}","tgt=[px+fy*3,(P.car?1.2:1.5)+Math.sin(pitch)*6,pz+fz*3]}\n if(BAL.on)[eye,tgt]=balCam();")
rep("(camMode==='fp'?1:.4))/H,-.5,1.5)*h;","(camMode==='fp'||BAL.on?1:.4))/H,-.5,1.5)*h;")
rep("gl.uniform1f(U.uSk,0);drawGround(eye","gl.uniform1f(U.uSk,0);nightFrame(eye);drawGround(eye")
rep("function update(dt){time+=dt;","function update(dt){time+=dt;balUpdate(dt);if(BAL.on)return;")
rep("ctx.clearRect(0,0,W,H);const top=12+safeTop;","ctx.clearRect(0,0,W,H);const top=12+safeTop;if(BAL.on){if($('card').hidden)balHud(top);return}")
rep("function render(){if(!gl)return;",F('n_night.js')+"function render(){if(!gl)return;")
rep('<button class="tb" id="armBtn" type="button">נשקים</button></div>','<button class="tb" id="armBtn" type="button">נשקים</button><button class="tb" id="nightB" type="button">יום</button></div><button id="balB" type="button">לרדת למטה לרכב</button>')
s=s.replace("</style>"," #balB{display:none;white-space:nowrap;position:fixed;z-index:9;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 26px);padding:14px 30px;border-radius:18px;border:3px solid #17181c;background:#ffc93c;color:#17181c;font:900 21px Heebo,system-ui,sans-serif}body.bal #balB{display:block}body.bal #lbtns,body.bal #tbtns,body.bal #fireB,body.bal #ls,body.bal #wBtns,body.bal #mapBtn,body.bal #gasB,body.bal #brkB{display:none!important} @media (max-height:480px){#lbtns{left:calc(min(140px,28vw) + 26px + env(safe-area-inset-left,0px))!important}}\n</style>",1)
rep("showCard(STORY[i].t,STORY[i].p,STORY[i].b,go)","showCard(STORY[i].t,STORY[i].p,STORY[i].b,i?go:()=>{state='bal';BAL.cb=go;$('card').hidden=true;if(!BAL.on)balcony(go)})")
rep("{t:'בוקר בחדרה',p:'צחי יוצא מהמגדל","{get t(){return NIGHT?'לילה בחדרה':'יום בחדרה'},p:'צחי יוצא מהמרפסת")
rep("else showCard('בדרך למשמרת סרוויס מחבתות בקולינה קיסריה','צחי, טבח","else balcony(null),showCard('בדרך למשמרת סרוויס מחבתות בקולינה קיסריה','צחי, טבח")
rep("window.__g={","window.__g={sunDown,BAL,balDown,skipBal:()=>{balDown();while(BAL.on)balUpdate(.1)},LPT,LMX,set night(v){NIGHT=v},")
open('../index.html','w').write(s)

i=s.index("\n  gl.clear(gl.DEPTH_BUFFER_BIT);");k=s.rindex("\n if(",0,i)
s=s[:k]+"\n drawLights(eye);bindBuf(cubeBuf);gl.uniformMatrix4fv(U.uM,false,ID);gl.uniform1f(U.uVC,0);balDraw();"+s[k:].replace("\n if(","\n if(!BAL.on&&",1)
import re
s,nn=re.subn(r'(function startMission\([^)]*\)\{)',r'\1AP.stop=AP.arr=false;',s);assert nn==1
open('../index.html','w').write(s)

# ---- music ----
rep("window.__g={",F('v_music.js')+"window.__g={TF,stream,render,ckOf,makeSong,MUS,MOODS,musBus,musStep,get AC(){return AC},get muted(){return muted},")
rep("body.bal #lbtns,","body.bal #lbtns .tb:not(#mute),")
open('../index.html','w').write(s)

# ---- the chosen way is kept while the player is still near it, so a fast exit does not flip the route to the road beside it ----
rep("function findRoute(){const g=wayp||M.marker;route=g?pathBetween(P,g):[]}","""let rGoal=null;
function findRoute(){const g=wayp||M.marker;if(!g){route=[];rGoal=null;return}
 if(rGoal===g&&route.length>3){let L=0,bd=1e9,k=0;for(let i=1;i+1<route.length&&L<2600;i++){const a=route[i],b=route[i+1],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);L+=l;if(l<.5)continue;const t=clamp(((P.x-a[0])*x+(P.y-a[1])*y)/l/l,0,1),d=Math.hypot(a[0]+x*t-P.x,a[1]+y*t-P.y);if(d<bd-1){bd=d;k=[i,a[0]+x*t,a[1]+y*t]}}
  if(bd<64){route=[[P.x,P.y],[k[1],k[2]],...route.slice(k[0]+1)];return}}
 rGoal=g;route=pathBetween(P,g)}""")
open('../index.html','w').write(s)

# ---- the kitchen: real dishes, and the kid's pasta that always goes first ----
i=s.index("const DISH=[");j=s.index("function cookUpdate(dt)",i);j=s.index(".join('')}\n",j)+len(".join('')}\n")
s=s[:i]+F('c_cook.js')+s[j:]
rep("\n#pans{display:grid;","\n#orders span.kid{background:#ffc93c;color:#1b1400;border-color:#fff;font-weight:900}\n.panel .pan.kid{border-color:#ffc93c}.panel .pan.kid .dn{color:#ffc93c}\n#pans{display:grid;")
rep("מחבת שרופה – הקישו לנקות</div>","מחבת שרופה – הקישו לנקות · <b>פסטה ילד תמיד יוצאת ראשונה!</b></div>")
rep("תגיש את המנות לפני שהן נשרפות.","תגיש את המנות לפני שהן נשרפות.\\nפסטה ילד יוצאת תמיד ראשונה: היא מוכנה מהר, והילד לא מחכה.")
rep("window.__g={","window.__g={CK,DISH,KID,cookUpdate,tapPan,openCook,")
open('../index.html','w').write(s)

# ---- TF times as fast: the car's drive runs in NS small steps a frame; by hand it steers as it used to at the same speed and picks up speed a little more gently ----
rep("function drivePlayer(c,thr,st,dt){AP.on=false;if(Math.abs(st)>=.08){c.apM=.35;","""function drivePlayer(c,thr,st,dt){for(let i=0;i<NS&&!c.dead;i++){c.sp/=TF;driveStep(c,thr,st,dt*TF/NS);c.sp*=TF;P.x=c.x;P.y=c.y}}
function driveStep(c,thr,st,dt){AP.on=false;if(Math.abs(st)>=.08){c.apM=.35*TF;""")
rep(" if(thr>0)c.sp+=(c.sp<0?800:70+250*Math.max(0,1-c.sp/max))*thr*dt;"," const by=AP.on?1:.16+.34*Math.min(1,Math.max(0,c.sp)/200);if(thr>0)c.sp+=(c.sp<0?800:70+250*Math.max(0,1-c.sp/max))*by*thr*dt;")
rep(":210)*dt;else c.sp*=Math.pow(.6,dt);",":210*(AP.on?1:.28))*dt;else c.sp*=Math.pow(.6,dt);")
rep("c.sp=Math.max(c.sp,-110);","c.sp=Math.max(c.sp,AP.on?-110:-45);")
rep("const v=Math.abs(c.sp),rate=v<60?v/60*2.3:2.3-1.25*Math.min(1,(v-60)/270)-.4*Math.max(0,Math.min(1,(v-330)/660));","const v=Math.abs(c.sp),rate=AP.on?apRate(v):apRate(v*TF)/TF;")
rep("camA+=adiff(camA,c.a)*(1-Math.exp(-dt*5.5))","camA+=adiff(camA,c.a)*(1-Math.exp(-dt*(5.5+Math.min(8,Math.abs(c.sp)/120))))")
# the others pull over to the right when the player comes up behind or towards them
rep("function trafficUpdate(c,dt){let e=ED[c.e];","""function trafficUpdate(c,dt){let e=ED[c.e];{const p=P.car;let y=0;if(p&&Math.abs(p.sp)>(dist(c,p)<420&&(c.yd>.2||AP.on)?15:200)){const X=c.x-p.x,Y=c.y-p.y,C=Math.cos(p.a),Z=Math.sin(p.a),f=X*C+Y*Z,d=Math.hypot(X,Y);if(d<700+Math.abs(p.sp)&&(f>-60||d<160))y=1}c.yd=(c.yd||0)+(y-(c.yd||0))*Math.min(1,dt*(y?6:1.5))}""")
rep("q=right(p,a,laneOff(c,e));","o0=laneOff(c,e),q=right(p,a,o0+(Math.max(o0,27)-o0)*(c.yd||0));")
# a car that has pulled over is passed closely without a knock
rep("d=Math.hypot(dx,dy);if(d<34&&d>0){","d=Math.hypot(dx,dy),nr=(a===P.car||b===P.car)&&Math.max(a.yd||0,b.yd||0)>.5?21:34;if(d<nr&&d>0){")
rep("const push=(34-d)/2,","const push=(nr-d)/2,")
# a new checkpoint redraws the way at once
rep("M.marker=M.cps[M.cp];toast('נקודה '","M.marker=M.cps[M.cp];routeT=0;toast('נקודה '")
# shots fly 7 times as fast, so that no car outruns them: 7 steps a frame keep their range, homing and hits
rep("for(const b of bullets){if(b.o==='p')home(","for(const b of bullets)for(let q=0;q<SHOT&&b.t>0;q++){if(b.o==='p')home(")
rep("for(const p of projs){p.t-=dt;","for(const p of projs)for(let q=p.k==='r'?SHOT:1;q>0&&p.t!==-1;q--){p.t-=dt;")
rep("function home(b,rate){","const SHOT=7;\nfunction home(b,rate){")
# fire, meteors, air strike and nuke stay ahead of a moving car: their target travels with it, further out the faster it goes
rep("function heavy(w,a,mx,my){","""function lead(){const c=P.car,v=c?Math.max(0,c.sp):0;return v>120?{a:c.a,v}:null}
function ahead(o,f,s){const l=lead();if(!l)return false;const ca=Math.cos(l.a),sa=Math.sin(l.a);f+=l.v*.6;o.x=P.x+ca*f-sa*s;o.y=P.y+sa*f+ca*s;return true}
function heavy(w,a,mx,my){const ld=lead();if(ld&&w.k==='flame'){if(Math.abs(adiff(ld.a,a))>.6)a=ld.a;mx=P.x+Math.cos(a)*16;my=P.y+Math.sin(a)*16}""")
rep("if(w.k==='flame'){for(","if(w.k==='flame'){const far=1+(ld?ld.v*.6/260:0);for(")
rep("const q=a+rr(-.13,.13),v=rr(330,480);addPart(mx+Math.cos(q)*i*8,my+Math.sin(q)*i*8,","const q=a+rr(-.13,.13)/far,v=rr(330,480)*far;addPart(mx+Math.cos(q)*i*8*far,my+Math.sin(q)*i*8*far,")
rep("rr(6,12),1.2,rr(0,1),1)}\n","rr(6,12)*Math.sqrt(far),1.2,rr(0,1),1);parts[parts.length-1].fol=1}\n")
rep("dist(e,P)<270&&Math.abs(adiff(a,Math.atan2(e.y-P.y,e.x-P.x)))<.24","dist(e,P)<270*far&&Math.abs(adiff(a,Math.atan2(e.y-P.y,e.x-P.x)))<.24/far")
rep("dist(c,P)<260&&Math.abs(adiff(a,Math.atan2(c.y-P.y,c.x-P.x)))<.24","dist(c,P)<260*far&&Math.abs(adiff(a,Math.atan2(c.y-P.y,c.x-P.x)))<.24/far")
rep("for(let d=45;d<260;d+=28)","for(let d=45;d<260*far;d+=28)")
rep("if(d>200&&Math.random()<.12)","if(d>260*far-60&&Math.random()<.12)")
rep("later(1+(i+4)*.13,()=>{const x=p.x+ca*i*75+rr(-20,20),y=p.y+sa*i*75+rr(-20,20);","later(1+(i+4)*.13,()=>{const q={x:p.x+ca*i*75,y:p.y+sa*i*75};ahead(q,520+i*75,0);const x=q.x+rr(-20,20),y=q.y+rr(-20,20);")
rep("if(w.jet){w.t+=dt;continue}","if(w.jet){w.t+=dt;if(ahead(w,520,0))w.a=P.car.a;continue}")
rep("later(.5+i*.17,()=>projs.push({k:'mt',x:x-220,y:y-120,tx:x,ty:y,h:60,t:.8,o:'p'}))","later(.5+i*.17,()=>{const q={x,y},f=rr(200,860),s=rr(-330,330),on=ahead(q,f,s);projs.push({k:'mt',x:q.x-220,y:q.y-120,tx:q.x,ty:q.y,h:60,t:.8,o:'p',f,s,on})})")
rep("tx:p.x,ty:p.y,h:80,t:1.5,o:'p'})","tx:p.x,ty:p.y,h:80,t:1.5,o:'p',f:620,s:0})")
rep("if(p.k==='mt'){const k=","if(p.k==='mt'){const g={};if(ahead(g,p.f,p.s)){if(p.on){p.x+=g.x-p.tx;p.y+=g.y-p.ty}p.on=true;p.tx=g.x;p.ty=g.y}else p.on=false;const k=")
rep(" for(const p of projs)for(","""{const X=P.x-(P.ox??P.x),Y=P.y-(P.oy??P.y),ok=P.car&&Math.hypot(X,Y)<300;P.mx=ok?X:0;P.my=ok?Y:0;P.ox=P.x;P.oy=P.y}
 for(const p of projs)for(""")
rep("for(const p of parts){p.t-=dt;","for(const p of parts){p.t-=dt;if(p.fol){p.x+=P.mx;p.y+=P.my}")
open('../index.html','w').write(s)
