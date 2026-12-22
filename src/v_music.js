/* ================= music =================
   No sound files: every note is synthesised and scheduled a little ahead. MOODS holds the tunes (semitones from D, 16 steps to a bar);
   musMood() looks at the game and picks one, the change lands on the next beat. */
const MUS={mood:'',step:0,next:0,bus:null,ctx:null,fightT:0,lv:0,hurry:0};
const mel=(...b)=>b.join(' ').split(' ').map(x=>x==='.'?null:+x),HJ=[[0,4,7],[1,5,8],[-2,1,5],[0,4,7]],DR=[[0,4,7],[0,4,7],[1,5,8],[-2,1,5]],MJ=[[0,4,7],[5,9,12],[7,11,14],[0,4,7]];
const MOODS={
 calm:{bpm:76,ch:HJ,ins:'oud',v:.5,pad:.5,m:mel('7 . . . 8 . 7 . 5 . 4 . . . . .','5 . . . 4 . 1 . 0 . . . . . . .','-2 . 0 . 1 . 4 . 5 . 4 . 1 . . .','0 . . . . . . . 7 . 4 . 1 . 0 .'),dr:['D...............','................'],bs:'0...............'},
 walk:{bpm:94,ch:HJ,ins:'oud',v:.42,pad:.28,m:mel('0 . . . 4 . 5 . 7 . . . . . 5 .','8 . 7 . 5 . 4 . 5 . . . . . . .','1 . . . 4 . 1 . -2 . . . 1 . . .','0 . . . . . . . . . . . . . . .'),dr:['D.t...t.D...t...','D.t...t.D...t.tt'],bs:'0.....0.0.......'},
 drive:{bpm:118,ch:DR,ins:'lead',v:.3,pad:.2,m:mel('0 . . 4 . . 5 . 7 . . 8 . . 7 .','5 . . 4 . . 1 . 0 . . . . . . .','1 . . 5 . . 8 . 10 . . 8 . . 5 .','-2 . . 1 . . 5 . 4 . 1 . 0 . . .'),dr:['K.h.C.h.K.h.C.h.','K.h.C.h.K.hKC.hh'],bs:'0.0.c.0.0.0.c.c.'},
 shawarma:{bpm:104,ch:[[0,4,7],[5,8,12],[-2,1,5],[0,4,7]],ins:'oud',v:.55,pad:.12,m:mel('0 . 1 . 4 . 4 . 5 . 4 . 1 . 4 .','7 . 7 . 8 . 7 . 5 . 4 . 5 . . .','10 . 8 . 7 . 5 . 7 . 5 . 4 . 1 .','4 . 1 . 0 . . . 0 . 0 . . . . .'),dr:['D.T.t.T.D.t.T.tt','D.T.t.T.D.D.T.TT'],bs:'0...0...0.0.0...'},
 cook:{bpm:136,ch:MJ,ins:'pluck',v:.42,pad:0,m:mel('0 . 4 . 7 . 4 . 12 . 7 . 4 . 7 .','5 . 9 . 12 . 9 . 17 . 12 . 9 . 12 .','7 . 11 . 14 . 11 . 9 . 7 . 4 . 1 .','0 . . . 7 . . . 12 . . . . . . .'),dr:['K.h.C.h.K.h.C.h.','K.h.C.h.K.hhC.CC'],bs:'0...5...0...5...'},
 fight:{bpm:142,ch:DR,ins:'fuzz',v:.3,pad:0,m:mel('0 . . 0 . . 1 . 0 . . . 4 . 1 .','0 . . 0 . . 1 . 0 . . . -2 . . .','5 . . 5 . . 8 . 5 . . . 4 . 1 .','1 . . 1 . . 5 . 4 . 1 . 0 . . .'),dr:['K.hKC.h.KKh.C.hK','K.hKC.h.KKh.CCDD'],bs:'0.000.000.000.cc'},
 win:{bpm:112,ch:MJ,ins:'lead',v:.34,pad:.4,m:mel('0 . 0 0 4 . . . 7 . . . 12 . . .','9 . . . 7 . 5 . 9 . . . . . . .','7 . 7 7 11 . . . 14 . . . 11 . . .','12 . . . . . . . 7 . . . 12 . . .'),dr:['K...C...K.K.C...','K...C...K.K.C.CC'],bs:'0...0...0...5...'},
 lose:{bpm:62,ch:[[0,3,7],[-4,0,3],[-5,-2,2],[0,3,7]],ins:'oud',v:.45,pad:.6,m:mel('7 . . . 5 . . . 3 . . . 2 . . .','0 . . . . . . . . . . . . . . .','2 . . . . . . . -2 . . . . . . .','0 . . . . . . . . . . . . . . .'),dr:['D...............','................'],bs:'0...............'}};
const hz=n=>293.66*Math.pow(2,n/12);
function musBus(c,out){const g=c.createGain(),k=c.createDynamicsCompressor(),f=c.createBiquadFilter(),d=c.createDelay(1),fb=c.createGain(),w=c.createGain();f.type='lowpass';f.frequency.value=16000;d.delayTime.value=.29;fb.gain.value=.32;w.gain.value=1;k.threshold.value=-26;k.ratio.value=6;k.attack.value=.002;k.release.value=.16;w.connect(d);d.connect(fb);fb.connect(d);d.connect(f);g.connect(f);f.connect(k);const o=c.createGain();k.connect(o);o.connect(out);
 const n=c.createBuffer(1,c.sampleRate*.5,c.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;return{g,f,w,o,n}}
function mTone(c,b,ty,fr,t,len,v,cut,echo,det=0){const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type=ty;o.frequency.value=fr;o.detune.value=det;f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(Math.max(180,cut*.25),t+len);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(f);f.connect(g);g.connect(b.g);if(echo){const e=c.createGain();e.gain.value=echo;g.connect(e);e.connect(b.w)}o.start(t);o.stop(t+len+.02)}
function mPad(c,b,fr,t,len,v){for(const d of[-7,6]){const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=fr;o.detune.value=d;f.type='lowpass';f.frequency.value=720;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+len*.3);g.gain.setValueAtTime(v,t+len*.7);g.gain.linearRampToValueAtTime(.0001,t+len*1.15);o.connect(f);f.connect(g);g.connect(b.g);o.start(t);o.stop(t+len*1.15+.02)}}
function mHit(c,b,ty,fr,q,t,len,v){const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b.n;f.type=ty;f.frequency.value=fr;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(f);f.connect(g);g.connect(b.g);s.start(t,0,len+.02)}
function mDrop(c,b,f0,f1,t,len,v){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len*.45);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g);g.connect(b.g);o.start(t);o.stop(t+len+.02)}
/* K kick, C clap, h hat; darbuka: D dum, T tek, t soft tek */
function mDrum(c,b,k,t){if(k==='K')mDrop(c,b,150,46,t,.24,.62);else if(k==='D'){mDrop(c,b,190,78,t,.32,.55);mHit(c,b,'lowpass',500,1,t,.05,.2)}else if(k==='T'||k==='t'){mHit(c,b,'bandpass',2300,2.5,t,.09,k==='T'?.55:.24);mDrop(c,b,900,520,t,.05,k==='T'?.13:.05)}else if(k==='C')mHit(c,b,'bandpass',1500,.9,t,.15,.42);else if(k==='h')mHit(c,b,'highpass',7500,.7,t,.045,.13)}
/* one sixteenth of a mood; lv 0..1 = how hard it is pushing (speed), hurry = the clock is running out */
function musStep(c,b,name,i,t,sd,lv=1,hurry=0){const m=MOODS[name],bar=i>>4&3,s=i&15,ch=m.ch[bar],drv=name==='drive';
 if(s===0&&m.pad)for(const n of ch)mPad(c,b,hz(n-12),t,sd*16,m.pad*.055);
 const k=m.dr[bar===3?1:0][s];if(k!=='.'&&!(drv&&lv<.18&&k!=='K'&&k!=='h'))mDrum(c,b,k,t);
 const q=m.bs[s];if(q!=='.'){const n=ch[0]-24+(q==='c'?12:q==='5'?7:0);mTone(c,b,name==='fight'?'sawtooth':'triangle',hz(n),t,sd*(name==='calm'||name==='lose'?12:2.2),name==='fight'?.24:.42,name==='fight'?900:700,0)}
 const n=m.m[i&63];if(n!==null&&!(drv&&lv<.3)){const v=m.v;if(m.ins==='oud'){mTone(c,b,'sawtooth',hz(n),t,.55,v*.3,2600,.35);mTone(c,b,'triangle',hz(n-12),t,.7,v*.3,1500,.2)}else if(m.ins==='pluck'){mTone(c,b,'square',hz(n),t,.16,v*.26,3200,.18);mTone(c,b,'triangle',hz(n+12),t,.12,v*.22,5000,0)}else if(m.ins==='lead'){mTone(c,b,'sawtooth',hz(n),t,sd*3.2,v*.36,3000,.35,-6);mTone(c,b,'square',hz(n),t,sd*3.2,v*.2,2400,0,7)}else for(const[x,d]of[[-12,-8],[-5,0],[-12,9]])mTone(c,b,'sawtooth',hz(n+x),t,sd*2.4,v*.34,1900,.1,d)}
 if(drv&&lv>.6&&s%2)mTone(c,b,'square',hz(ch[(i>>1)%3]+12),t,.09,.05+.04*lv,3600,.25);
 if(hurry&&s%4===0)mHit(c,b,'bandpass',s%8?3200:4200,9,t,.05,.75)}
function musMood(){if(state==='dead')return'lose';if(state==='menu')return'calm';
 if(state==='card')return BAL.on||!M.ph?'calm':M.ph==='done'?'win':$('cardT').textContent==='המשימה נכשלה'?'lose':MUS.mood||'calm';
 if(state==='cook')return'cook';if(BAL.on)return'calm';if(state==='map')return MUS.mood||'walk';
 if(enemies.some(e=>!e.spot&&e.hp>0&&e.alert&&dist(e,P)<620))MUS.fightT=time+4;if(MUS.fightT>time)return'fight';
 if(M.i===0&&M.ph==='shauli'&&dist(P,SHU)<480)return'shawarma';return P.car?'drive':'walk'}
function musTick(){if(!AC||AC.state!=='running')return;const t0=AC.currentTime;if(MUS.ctx!==AC){MUS.ctx=AC;MUS.bus=musBus(AC,AC.destination);MUS.next=t0+.06}
 const b=MUS.bus;b.o.gain.setTargetAtTime(muted?0:.9,t0,.05);b.f.frequency.setTargetAtTime(state==='map'||state==='card'&&!BAL.on&&MUS.mood!=='win'?900:16000,t0,.15);
 let want=musMood();if(MUS.next<t0-.3)MUS.next=t0+.05;
 while(MUS.next<t0+.22){if(want!==MUS.mood&&(MUS.step%4===0||!MUS.mood)){const first=!MUS.mood;MUS.mood=want;MUS.step=0;if(!first&&!muted)mHit(AC,b,'highpass',4200,.6,MUS.next,.5,want==='fight'?.34:.14)}
  const tm=M.timer>0&&M.timer<30&&state==='play'||state==='cook'&&CK.t<20;MUS.hurry=tm?1:0;const sp=P.car?clamp(Math.abs(P.car.sp)/620,0,1):0;MUS.lv+=(sp-MUS.lv)*.12;
  const bpm=MOODS[MUS.mood].bpm*(tm?1.12:1)*(MUS.mood==='drive'?1+.1*MUS.lv:1),sd=15/bpm;if(!muted)musStep(AC,b,MUS.mood,MUS.step,MUS.next,sd,MUS.mood==='drive'?MUS.lv:1,MUS.hurry);MUS.next+=sd;MUS.step=(MUS.step+1)%64}}
/* sound is asked for as the page opens; browsers that hold it back get it with the first touch or key, wherever it lands */
try{muted=localStorage.getItem('kolina_mute')==='1'}catch(_){}
{const lbl=()=>{$('mute').textContent=muted?'מושתק':'צליל'};lbl();$('mute').onclick=()=>{muted=!muted;lbl();try{localStorage.setItem('kolina_mute',muted?'1':'0')}catch(_){}}}
const wake=()=>{if(document.hidden)return;initAudio();if(AC&&AC.state!=='running')AC.resume().then(musTick,()=>{})};
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(_){}
wake();for(const e of['pointerdown','pointerup','touchstart','touchend','mousedown','click','keydown'])addEventListener(e,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend().catch(()=>{});else wake()});setInterval(()=>{try{musTick()}catch(e){console.error(e)}},45);
