/* ===== procedural music (day / night / boss / menu) ===== */
const MUS={
  day:{bpm:116,root:60,prog:[[0,0],[7,0],[9,1],[5,0]],lead:'x.x.xx.x.x.xx.x.',bass:[0,6,8,14],kick:[0,8],snare:[4,12],hat:2,lw:'square',lv:.05,bv:.11},
  night:{bpm:96,root:57,prog:[[0,1],[-4,0],[3,0],[-2,0]],lead:'x.....x.....x...',bass:[0,8],kick:[0],snare:[],hat:4,lw:'triangle',lv:.09,bv:.1,vib:1},
  boss:{bpm:150,root:50,prog:[[0,1],[0,1],[-4,0],[-2,0]],lead:'xxxxxxxxxxxxxxxx',bass:[0,2,4,6,8,10,12,14],kick:[0,4,8,12],snare:[4,12],hat:1,lw:'square',lv:.035,bv:.09,bw:'sawtooth'},
  menu:{bpm:88,root:60,prog:[[0,0],[9,1],[5,0],[7,0]],lead:'x..x..x.x..x..x.',bass:[0,8],kick:[],snare:[],hat:0,lw:'triangle',lv:.07,bv:.07}};
let musG=null,musCur='',musStep=0,musNext=0,musNoise=null;
const mf=m=>440*Math.pow(2,(m-69)/12);
function musVoice(t,f,d,type,v,vib){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.value=f*.012;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.05)}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(musG);o.start(t);o.stop(t+d+.05)}
function musDrum(t,k){if(!musNoise){musNoise=ac.createBuffer(1,(ac.sampleRate*.3)|0,ac.sampleRate);const d=musNoise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(k==='kick'){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(.32,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(musG);o.start(t);o.stop(t+.18);return}
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=musNoise;f.type=k==='hat'?'highpass':'bandpass';f.frequency.value=k==='hat'?7000:1800;
  const v=k==='hat'?.04:.13,d=k==='hat'?.04:.12;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(musG);s.start(t);s.stop(t+d+.02)}
function musPlay(th,st,t){const M=MUS[th],bar=(st>>4)%M.prog.length,s=st&15,ch=M.prog[bar],root=M.root+ch[0],tri=ch[1]?[0,3,7,12]:[0,4,7,12],sp=60/M.bpm/4;
  if(M.bass.includes(s))musVoice(t,mf(root-24),sp*(th==='boss'?1.6:3.2),M.bw||'triangle',M.bv);
  if(M.lead[s]==='x'){const i=th==='boss'?(s%4):((s*3+bar)%4);const up=th==='night'&&s===12?14:0;musVoice(t,mf(root+tri[i]+(th==='boss'&&s>7?12:0)+up),th==='night'?sp*5:sp*1.6,M.lw,M.lv,M.vib)}
  if(M.kick.includes(s))musDrum(t,'kick');if(M.snare.includes(s))musDrum(t,'snare');if(M.hat&&s%M.hat===0)musDrum(t,'hat')}
function musWant(){if(state==='cut'||state==='loading')return CUT&&CUT.id==='e5'?'day':'menu';
  if(['menu','shop','look','name','diff','mset','chs','mis'].includes(state))return 'menu';
  if(bossRef||bossPending>=0)return 'boss';return phase>1.3?'night':'day'}
function musTick(){if(!ac)return;busInit();if(!musG){musG=ac.createGain();musG.gain.value=0;musG.connect(masterG)}
  const lv=Math.pow(vol().mu/100,1.6)*.55,on=SV.snd&&lv>0&&!document.hidden,w=musWant(),now=ac.currentTime;
  musG.gain.setTargetAtTime(on?lv*(state==='pause'||state==='over'?.45:1):0,now,.3);if(!on)return;
  if(w!==musCur){musCur=w;musStep=0;musNext=Math.max(musNext,now+.06)}if(musNext<now-.5)musNext=now+.05;
  const sp=60/MUS[musCur].bpm/4;while(musNext<now+.2){musPlay(musCur,musStep,musNext);musNext+=sp;musStep++}}

function musLevel(){const m=SV.mus;return m===true||m===undefined?2:m===false?0:Math.max(0,Math.min(3,m|0))}
