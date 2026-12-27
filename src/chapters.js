/* ===== chapters, story, missions, modes ===== */
const CHC=['#52d273','#3c7dff','#ff9f43','#9b7bd8','#e84a5f','#5ee7ff'];
function chMax(){return Math.min(5,SV.diff==='ekstra'?SV.xp||1:SV.ch||1)}
function storyDone(){return (SV.ch||1)>=6}
function chName(n){return t('ch'+n)}
function chAvail(n){return n===6?(SV.diff==='ekstra'?SV.xp||1:SV.ch||1)>=2:n>=1&&n<=chMax()}
function selectChapter(n){SV.cs=chAvail(n)?n:Math.max(1,Math.min(chMax(),n));save();if(curMap!==SV.cs)buildWorld(SV.cs)}
function stat(k,n){SV.st[k]=(SV.st[k]||0)+(n===undefined?1:n);checkMis()}
function statMax(k,v){if(v>(SV.st[k]||0)){SV.st[k]=v;checkMis()}}
const MIS=[['k',100,15],['b',50,15],['boss',1,20],['w',8,20],['cm',15,20],['u',25,20],['j',200,30],['ch',2,40],['k',500,40],['boss',5,40],['xw',5,50],['ch',5,100]];
function misVal(m){return m[0]==='ch'?(SV.ch||1)-1:m[0]==='xw'?SV.xw||0:SV.st[m[0]]||0}
function misId(m){return m[0]+m[1]}
function misReady(m){return misVal(m)>=m[1]&&!SV.mc.includes(misId(m))}
function checkMis(){for(const m of MIS){const id=misId(m);if(misVal(m)>=m[1]&&!SV.mn.includes(id)){SV.mn.push(id);if(state==='play'||state==='clear')toast(t('misDone'),t('m_'+m[0],m[1]))}}}
let toastT=0;
function toast(a,b){const el=$('toast');el.innerHTML='<b></b><span></span>';el.firstChild.textContent=a;el.lastChild.textContent=b;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');sfx('coin');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}
function renderMis(){$('misL').innerHTML=MIS.map(m=>{const id=misId(m),v=Math.min(m[1],misVal(m)),cl=SV.mc.includes(id),rd=v>=m[1]&&!cl;
  return '<div class="mrow'+(cl?' cl':'')+'"><div class="mt"><strong>'+t('m_'+m[0],m[1])+'</strong><div class="mb"><i style="width:'+(100*v/m[1])+'%"></i></div><small>'+nf(v,0)+' / '+nf(m[1],0)+'</small></div>'+
  (cl?'<span class="mdone">✓</span>':'<button class="sb'+(rd?' buy':'')+'" type="button" data-id="'+id+'"'+(rd?'':' disabled')+'><i class="coin"></i>'+m[2]+'</button>')+'</div>'}).join('')+renderBadges()}
function openMis(){state='mis';hideAll();renderMis();show('misOv')}
$('misL').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b||b.disabled)return;const m=MIS.find(x=>misId(x)===b.dataset.id);if(!m||!misReady(m))return;SV.mc.push(misId(m));SV.c+=m[2];save();audioInit();sfx('coin');flashEl('flash',.2);renderMis()});
$('misB').addEventListener('click',openMis);$('misX').addEventListener('click',()=>{hide('misOv');enterMenu()});
/* chapter select */
function openCh(){state='chs';hideAll();const mx=chMax(),ex=SV.diff==='ekstra';
  $('chP').textContent=ex?t('chPx'):t('chP');
  $('chs').innerHTML=[1,2,3,4,5,6].map(n=>{const lk=!chAvail(n),dn=n===6?!!SV.kis:ex?(SV.xp||1)>n:(SV.ch||1)>n;
    return upCard('c'+n,lk?'🔒':n===6?'❄':String(n),lk?'#3a4a3e':CHC[n-1],chName(n),lk?t(n===6?'chLock6':'chLock',n-1):t('chd'+n),dn?t('chDone')+(SV.bw[n]?' · '+t('bestW',SV.bw[n]):''):(SV.bw[n]?t('bestW',SV.bw[n]):''),(SV.cs===n?' cur':'')+(lk?' lk':''))}).join('');
  const sd=storyDone();$('modeH').style.display='block';
  const c2=(SV.ch||1)>=2,dm=dailyMod(),dd=SV.dailyDone===dayKey();
  $('modes').innerHTML=[['daily','📅','#ffd23c',dd?t('dailyDone'):t('dm_'+dm),true,t('moded_daily')],['efe','🧒','#ff7eb6',SV.be?t('bestW',SV.be):'',c2],['yurt','🔦','#5c6bc0',SV.by?t('bestW',SV.by):'',c2],['quiz','❓','#52d273',SV.bq?t('bestQ',SV.bq):'',true],['time','⏱','#2ec4b6',SV.bt?t('bestK',SV.bt):'',sd],['boss','👑','#c86bff',SV.bb?t('bestB',SV.bb):'',sd]]
    .map(m=>upCard('m'+m[0],m[4]?m[1]:'🔒',m[4]?m[2]:'#3a4a3e',t('mode_'+m[0]),m[4]?(m[5]||t('moded_'+m[0])):(m[0]==='efe'||m[0]==='yurt'?t('modeLock2'):t('modeLock')),m[3],m[4]?'':' lk')).join('');
  show('chOv')}
$('chs').addEventListener('click',e=>{const b=e.target.closest('.up');if(!b||b.classList.contains('lk'))return;sfx('pick');selectChapter(+b.dataset.id.slice(1));openCh()});
$('modes').addEventListener('click',e=>{const b=e.target.closest('.up');if(!b||b.classList.contains('lk'))return;pendingMode=b.dataset.id.slice(1);hide('chOv');begin()});
$('chB').addEventListener('click',openCh);$('chX').addEventListener('click',()=>{hide('chOv');enterMenu()});
/* chapter clear */
function chapterClear(){if(mode!=='story'){modeWin();return}state='clear';joyEnd();lookEnd();clearUltFx();const ch=curMap,ex=SV.diff==='ekstra',first=ex?(SV.xp||1)<=ch:(SV.ch||1)<=ch,rew=10+ch*8+(first?ch*6:0);
  if(ch===6){SV.kis=1;badge('kis')}else{if(ex)SV.xp=Math.max(SV.xp||1,ch+1);else SV.ch=Math.max(SV.ch||1,ch+1);stat('chc')}addBank(rew);if(bossNoHit)badge('nohit');checkBossBadge();
  if(wave>(SV.bw[ch]||0))SV.bw[ch]=wave;if(score>SV.b)SV.b=score;save();checkMis();menuA=Math.atan2(camera.position.x-P.x,camera.position.z-P.z);
  const st=(v,l)=>'<div><b>'+nf(v,0)+'</b><span>'+l+'</span></div>';
  $('clrT').textContent=t('clrT');$('clrP').textContent=t('clrP',chName(ch));$('clrS').innerHTML=st(score,t('stScore'))+st(kills,t('stKills'))+st(P.jetRun,t('stJet'));
  $('clrE').textContent=t('clrE',rew)+(ch===5?' '+t('clrFin'):'');
  $('clrNext').textContent=t(ch===6?'clrMenu':SV.seen['e'+ch]?(ch<5?'clrGo':'clrMenu'):'clrStory');$('clrStay').style.display='';clrMode=false;sfx('bell');banner(t('clrT'),'');setTimeout(()=>{if(state==='clear')show('clrOv')},1200)}
$('clrNext').addEventListener('click',()=>{if(state!=='clear')return;const ch=curMap;hide('clrOv');if(clrMode||ch===6){clrMode=false;$('clrStay').style.display='';enterMenu();return}
  const after=()=>{selectChapter(Math.min(5,ch+1));enterMenu();if(ch===5)setTimeout(()=>toast(t('modesOpen'),t('mode_time')+' · '+t('mode_boss')),400)};
  if(SV.seen['e'+ch])after();else playScene('e'+ch,after)});
$('clrStay').addEventListener('click',()=>{if(state!=='clear')return;hide('clrOv');endless=true;state='play';breatherT=1.5;banner(t('endless'),t('endlessS'))});

/* ===== story cutscenes ===== */
function npcParts(k){if(k==='efe'){const L=lookOf(),b=[S(0xffc107,0,.58,0,.42,.44,.38),S(0x1565c0,0,.36,0,.4,.22,.36),Ss(0xe53935,0,.7,.36,.1,.1,.04)];
    b.push(S(L.skin,HC.x,HC.y,HC.z,HC.rx,HC.ry,HC.rz),S(L.skin,-.58,1.33,0,.08,.12,.08),S(L.skin,.58,1.33,0,.08,.12,.08));eyes(b,HC,1.33,.2,.19,{c:L.eye});blush(b,HC,1.2,.33);mouth(b,HC,1.14,.07,0x7a2e1e);
    b.push(S(L.hair,0,1.52,-.08,.63,.48,.56),S(L.hair,-.22,1.72,.34,.22,.14,.14),S(L.hair,.24,1.7,.34,.22,.14,.14),Cy(0xe53935,0,1.92,0,.5,.14,true),B(0xe53935,0,1.86,.42,.5,.05,.32,true));
    for(const s of [-1,1])b.push(S(L.skin,s*.52,.6,.1,.13,.13,.13),S(0xffffff,s*.2,.08,.06,.16,.1,.22));return b}
  if(k==='dog'){const D=0x2b2b2b,b=[S(D,0,.62,0,.42,.38,.62),S(0xffffff,0,.58,.42,.22,.24,.16,false),S(D,0,1.05,.55,.36,.34,.34),S(0x3b3b3b,0,.95,.86,.17,.13,.16),Ss(0x111111,0,1.0,1.0,.07,.05,.05)];
    eyes(b,{x:0,y:1.08,z:.55,rx:.36,ry:.34,rz:.34},1.12,.14,.1,{c:0x3b2416});for(const s of [-1,1])b.push(S(D,s*.3,1.22,.5,.1,.2,.08,true,0,0,s*.5),Cy(D,s*.22,.22,.32,.09,.44,true),Cy(D,s*.22,.22,-.32,.09,.44,true));
    b.push(Cy(D,0,.85,-.62,.06,.4,true,-.8,0,0),Cy(0xe53935,0,.88,.5,.26,.06,false),Ss(0xffd23c,0,.8,.72,.05,.05,.03));return b}const dr=k==='abla'?0xff8fb1:0x9b7bd8,b=[S(dr,0,.62,0,.47,.5,.42),Co(dr,0,.32,0,.54,.64,true)];
  if(k==='abla')b.push(S(0xffffff,0,.55,.27,.32,.4,.18,false),B(0xffffff,0,.95,.3,.3,.14,.04,false));
  kidFace(b,HC);b.push(S(0x5a3a24,0,1.5,-.08,.63,.5,.56),S(0x5a3a24,-.26,1.72,.34,.24,.15,.14),S(0x5a3a24,.26,1.72,.34,.24,.15,.14));
  if(k==='abla')b.push(Cy(0xffffff,0,1.95,0,.44,.34,true),S(0xffffff,0,2.22,0,.5,.3,.5),S(0xffffff,-.28,2.16,.05,.3,.24,.3),S(0xffffff,.28,2.16,.05,.3,.24,.3),Cy(0xb0bec5,.6,1.0,.2,.035,.7,true),S(0xb0bec5,.6,1.38,.27,.13,.08,.13));
  else b.push(S(0x5a3a24,0,2.02,-.22,.26,.26,.26),Ss(0xffd23c,-.6,1.2,0,.05,.05,.05),Ss(0xffd23c,.6,1.2,0,.05,.05,.05),S(0xff7eb6,0,.98,.34,.12,.08,.06,false));
  for(const s of [-1,1])b.push(S(SKIN,s*.56,.64,.1,.14,.14,.14),S(0x6d4c41,s*.2,.08,.06,.17,.1,.24));
  return b}
const NPCG={};
function npcMesh(k){if(k==='dog')return makeDog();if(!NPCG[k])NPCG[k]=build(npcParts(k),.045);const g=NPCG[k],m=new THREE.Mesh(g.f,TOON);m.castShadow=true;if(g.l)m.add(new THREE.Mesh(g.l,OUT));return m}
const CAMS_CUT={W:[0,5.6,27,0,1.2,13],F:[0,2.1,20.8,0,1.35,15.6],PC:[1.5,1.85,19.4,0,1.5,16],OS:[1.5,2.5,19.8,0,1.2,10.5],ZC:[.8,2.1,14.6,0,1.7,10.8],N2:[-.6,2.6,25.2,1.3,1.3,16.8],NC:[.6,1.95,21.4,2.6,1.5,17.4],BOSS:[1.8,1.1,18.6,0,3.4,9.5],BZ:[3.4,3.6,24,0,2.3,11],GR:[0,3.2,25.5,0,1.6,13]};
const HUMK=['bekci','sofor','pazarci','nazmiye'];
function addHum(i,x,z,lying){const h=makeHuman(HUMK[i]);scene.add(h.root);h.x=x;h.z=z;h.root.position.set(x,0,z);if(lying){h.st.dd=1;h.up=time+.8}CUT.hums[i]=h;return h}
function cureBoss(){const q=Z.find(q=>q.type==='boss'&&q.bk>=1&&q.bk<=4);if(!q)return;P._sprayT=1.4;serumFx(P.x,P.z,q.x,q.z);const x=q.x,z=q.z;addHum(q.bk-1,x,z,true);removeZ(q);q.dead=true;Z.splice(Z.indexOf(q),1)}
const SCENES={
 s0:{map:1,ph:2,z:[['ogr',-2.6,11.6],['spor',2.5,11.2],['prof',0,9.4]],rise:true,panels:[
  {c:'W',cap:'s0a',w:'p',x:'s0b',ex:'happy',pf:0},{c:'OS',pf:Math.PI,cap:'s0c',w:'z',x:'s0d',ev:'rise'},{c:'PC',pf:0,w:'p',x:'s0e',ex:'scared'},{c:'PC',cap:'s0k',ev:'dog',w:'d',x:'s0l'},{c:'PC',w:'p',x:'s0m',ex:'happy'},
  {c:'F',w:'m',nm:'spEfe',x:'s0f',ev:'ring'},{c:'PC',w:'p',x:'s0g',ex:'angry'},{c:'N2',ev:'abla',w:'n',x:'s0h'},{route:1,x:'obj1'}]},
 e1:{map:1,ph:1.4,z:[['boss',-.5,10.5,'down']],panels:[{c:'W',cap:'e1a',w:'p',x:'e1b',ex:'angry',pf:Math.PI},{c:'BZ',ev:'cure',w:'b',nm:'hum1',x:'e1c',ex:'surprised'},{c:'BZ',w:'b',nm:'hum1',x:'e1d',ex:'happy'},{c:'F',pf:0,w:'m',nm:'spEfe',x:'e1e',ev:'ring'},{c:'PC',w:'p',x:'e1f',ex:'angry'},{route:2,x:'obj2'}]},
 e2:{map:2,ph:2,z:[['boss',0,11,'down']],panels:[{c:'BZ',cap:'e2a',ev:'cure',w:'b',nm:'hum2',x:'e2b',ex:'surprised',pf:Math.PI},{c:'BZ',w:'b',nm:'hum2',x:'e2c',ex:'happy'},{c:'W',cap:'e2d',ev:'crash',w:'p',x:'e2e',ex:'surprised',pf:0},{c:'BZ',w:'b',nm:'hum2',x:'e2f',pf:Math.PI},{route:3,x:'obj3'}]},
 e3:{map:3,ph:1.3,z:[['boss',0,11,'down']],panels:[{c:'BZ',cap:'e3a',ev:'cure',w:'b',nm:'hum3',x:'e3b',ex:'surprised',pf:Math.PI},{c:'BZ',w:'b',nm:'hum3',x:'e3c',ex:'happy'},{c:'F',pf:0,w:'m',nm:'spEfe',x:'e3d',ev:'ring'},{c:'PC',w:'p',x:'e3e',ex:'scared'},{route:4,x:'obj4'}]},
 e4:{map:4,ph:2,z:[['boss',0,11,'down']],panels:[{c:'BZ',cap:'e4a',ev:'cure',w:'b',nm:'hum4',x:'e4b',ex:'surprised',pf:Math.PI},{c:'BZ',w:'b',nm:'hum4',x:'e4c',ex:'happy'},{c:'OS',pf:Math.PI,cap:'e4d',ev:'roar'},{c:'PC',pf:0,w:'p',x:'e4e',ex:'angry'},{route:5,x:'obj5'}]},
 e5:{map:5,ph:1.2,z:[['boss',0,9.5,'down']],panels:[{c:'W',cap:'e5a',pf:0,ev:'cureAll'},{c:'N2',ev:'efe',w:'n',nm:'spEfe',x:'e5b'},{c:'N2',w:'n',nm:'spEfe',x:'e5b2'},{c:'PC',pf:0,w:'p',x:'e5c',ex:'happy'},{c:'N2',w:'d',x:'e5c2'},{c:'N2',w:'n',nm:'spEfe',x:'e5c3'},{c:'PC',w:'p',x:'e5c4',ex:'happy'},{c:'NC',w:'n',nm:'spEfe',x:'e5d',ev:'friends'},{c:'GR',w:'b',wi:3,nm:'hum4',x:'e5e',ex:'happy'},{c:'GR',w:'b',wi:0,nm:'hum1',x:'e5f',ex:'happy'},{c:'GR',w:'b',wi:2,nm:'hum3',x:'e5g',ex:'happy'},{c:'W',cap:'e5h',ev:'confetti'}]}};
let CUT=null,cutPhase=.75,pendingMode='';
const cutCam=new THREE.Vector3(),cutLook=new THREE.Vector3(),cutCam2=new THREE.Vector3();
function playScene(id,done){const sc=SCENES[id];audioInit();hideAll();if(CUT){for(const h of CUT.hums)if(h)scene.remove(h.root);if(CUT.npc)scene.remove(CUT.npc);if(CUT.dog)scene.remove(CUT.dog)}clearEntities();if(curMap!==sc.map)buildWorld(sc.map);
  setPlayer(newPlayer());P.x=0;P.z=16;P.face=0;P.dead=false;state='cut';phase=cutPhase=sc.ph;
  CUT={id,sc,i:-1,done,npc:null,nk:'',typ:0,full:'',bub:null,t:0,hums:[]};
  for(const d of sc.z){const q=spawnZombie(d[0],d[1],d[2],d[4]);if(!q)continue;q.yaw=Math.atan2(P.x-q.x,P.z-q.z);q.down=d[3]==='down';q.rise=sc.rise?0:1;if(q.type==='boss'){q.hp=q.max}}
  if(id!=='s0')cutDog(-1.5,16.9);
  $('hint').style.display='none';$('bossbar').style.display='none';$('cutOv').classList.add('on');nextPanel()}
function cutDog(x,z){if(CUT.dog)return;CUT.dog=npcMesh('dog');CUT.dog.scale.setScalar(.72);CUT.dog.position.set(x,0,z);CUT.dog.rotation.y=Math.atan2(P.x-x,P.z-z);scene.add(CUT.dog)}
function cutNpc(k){if(CUT.npc){scene.remove(CUT.npc)}if(k==='efe')delete NPCG.efe;CUT.npc=npcMesh(k);CUT.nk=k;CUT.npc.position.set(2.6,0,17.6);CUT.npc.rotation.y=-2.1;if(k==='efe'){CUT.npc.scale.setScalar(.82);cutDog(-1.3,16.9)}scene.add(CUT.npc);puff(2.6,.5,17.6,0xffffff,14,5)}
function nextPanel(){if(!CUT)return;CUT.i++;const ps=CUT.sc.panels;if(CUT.i>=ps.length){endScene();return}
  const p=ps[CUT.i];const ro=$('routeOv');if(p.route){showRoute(p.route,t(p.x));$('cutCap').style.display='none';$('cutB').style.display='none';CUT.bub=null;CUT.full='';pageTurn();return}ro.classList.remove('on');const c=CAMS_CUT[p.c];cutCam.set(c[0],c[1],c[2]);cutLook.set(c[3],c[4],c[5]);cutCam2.copy(cutCam).lerp(cutLook,.07);
  camera.position.copy(cutCam);curLook.copy(cutLook);if(p.pf!==undefined)P.face=p.pf;
  if(p.ev==='rise'){for(const q of Z)q.rise=Math.min(q.rise,.01);sfx('roar');shake=.4}
  if(p.ev==='dog'){cutDog(-6,8);CUT.walkDog=[-1.5,15.2];puff(-2.4,.5,13.6,0xffffff,10,4);sfx('pick')}if(p.ev==='abla')cutNpc('abla');if(p.ev==='efe')cutNpc('efe');if(p.ev==='wake'){for(const q of Z)if(q.down){q.down=false;q.yaw=Math.atan2(P.x-q.x,P.z-q.z);puff(q.x,2.5,q.z,0xff7eb6,12,4)}sfx('pick')}if(p.ev==='cure')cureBoss();if(p.ev==='cureAll'){P._sprayT=1.2;const q=Z.find(q=>q.type==='boss');if(q)serumFx(P.x,P.z,q.x,q.z);for(let i=0;i<5;i++)puff((Math.random()-.5)*6,3,14+Math.random()*4,rnd([0x9ef0ff,0xffffff,0xffd23c]),16,7)}
  if(p.ev==='friends'){[[0,-3.6,12.6],[1,-1.3,11.2],[2,1.3,11.2],[3,3.6,12.6]].forEach(f=>{const h=addHum(f[0],f[1],f[2]);puff(f[1],1.5,f[2],0x9ef0ff,10,4)});for(const q of Z)if(q.down&&q.bk===5)q.s=1.6;sfx('lvl')}if(p.ev==='crash'){shake=1;crunch(200,.6);sfx('boss');flashEl('flash',.4)}if(p.ev==='roar'){sfx('roar');shake=.6}if(p.ev==='ring')sfx('bell');
if(p.ev==='day')cutPhase=.2;if(p.ev==='confetti'){for(let i=0;i<5;i++)puff((Math.random()-.5)*6,3,14+Math.random()*4,rnd(FC),16,7);sfx('lvl')}
  CUT.ex=p.ex||null;cutFocus(p);
  const cap=$('cutCap');if(p.cap){cap.textContent=fmtN(t(p.cap));cap.style.display='block'}else cap.style.display='none';
  const bb=$('cutB');if(p.w){CUT.full=fmtN(t(p.x));CUT.typ=0;$('cutTx').textContent='';const nm=p.nm?t(p.nm):p.w==='d'?t('spKarabas'):p.w==='p'?SV.name:p.w==='z'?t('spZ'):p.w==='b'?t('boss4'):p.w==='m'?t('spAnne'):CUT.nk==='abla'?t('spAbla'):t('spAnne');
    $('cutW').textContent=(p.w==='m'?'📱 ':'')+nm;bb.className=p.w==='m'?'phone':p.w==='p'?'me':'';bb.style.display='block';CUT.bub=p.w;CUT.wi=p.wi}else{bb.style.display='none';CUT.bub=null;CUT.full=''}
  pageTurn()}
function cutSpeaker(w,wi){if(w==='p')return {x:P.x,z:P.z,y:1.42,s:1};if(w==='d'&&CUT.dog)return {x:CUT.dog.position.x,z:CUT.dog.position.z,y:.72,s:.62};
  if(w==='n'&&CUT.npc)return {x:2.6,z:17.6,y:CUT.nk==='efe'?1.1:1.45,s:CUT.nk==='efe'?.85:1};
  if(w==='b'){const h=wi!==undefined?CUT.hums[wi]:CUT.hums.find(h=>h);if(h)return {x:h.x,z:h.z,y:1.72,s:1.12}}return null}
function cutFocus(p){CUT.close=false;if(!p.w||p.w==='m'||p.c==='W'||p.c==='GR'&&p.wi===undefined)return;const s=cutSpeaker(p.w,p.wi);if(!s)return;
  let l=null;if(p.w!=='p')l={x:P.x,z:P.z};else{const o=CUT.hums.find(h=>h)||(CUT.npc?{x:2.6,z:17.6}:null)||(CUT.dog?{x:CUT.dog.position.x,z:CUT.dog.position.z}:null)||Z.find(q=>!q.dead);if(o)l={x:o.x,z:o.z}}
  let f=null;if(p.w==='p')f=P.face;else if(p.w==='n'&&CUT.npc)f=CUT.npc.rotation.y;else if(p.w==='d'&&CUT.dog)f=CUT.dog.rotation.y;
  let dx,dz;if(f!==null){dx=Math.sin(f);dz=Math.cos(f)}else if(l&&Math.hypot(l.x-s.x,l.z-s.z)>.3){dx=l.x-s.x;dz=l.z-s.z}else{dx=cutCam.x-s.x;dz=cutCam.z-s.z}const dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;
  const side=(CUT.i%2?1:-1),sx=-dz*side,sz=dx*side,k=(p.cu?1.55:p.w==='n'&&CUT.nk!=='efe'?3.1:2.25)*s.s;
  cutCam2.set(s.x+dx*k+sx*k*.42,s.y+.22*s.s,s.z+dz*k+sz*k*.42);cutLook.set(s.x-sx*.32*s.s,s.y-.05*s.s,s.z-sz*.32*s.s);CUT.close=true;CUT.side=side}
function pageTurn(){const f=$('cutPage');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');sfx('tick')}
function fmtN(s){return s.replace(/\{n\}/g,SV.name||t('defName'))}
function cutTap(){if(!CUT)return;if(CUT.bub&&CUT.typ<CUT.full.length){CUT.typ=CUT.full.length;$('cutTx').textContent=CUT.full;return}nextPanel()}
function endScene(){if(!CUT)return;const d=CUT.done,id=CUT.id;for(const h of CUT.hums)if(h)scene.remove(h.root);if(CUT.npc)scene.remove(CUT.npc);if(CUT.dog)scene.remove(CUT.dog);$('routeOv').classList.remove('on');SV.seen[id]=1;save();CUT=null;$('cutOv').classList.remove('on');clearEntities();d()}
$('cutOv').addEventListener('click',e=>{if(e.target.id==='cutSkip'){endScene();return}cutTap()});
addEventListener('keydown',e=>{if(state==='cut'&&(e.code==='Space'||e.code==='Enter')){e.preventDefault();cutTap()}});
function cutUpdate(dt){if(!CUT)return;camera.position.lerp(cutCam2,1-Math.exp(-dt*(CUT.close?3.2:.5)));curLook.lerp(cutLook,1-Math.exp(-dt*(CUT.close?4:20)));
  if(CUT.bub&&CUT.typ<CUT.full.length){CUT.typ=Math.min(CUT.full.length,CUT.typ+dt*38);$('cutTx').textContent=CUT.full.slice(0,Math.floor(CUT.typ))}
  for(const q of Z){if(q.down){zMat(q,.1,-Math.PI/2,.3,1);continue}if(q.rise<1&&CUT.i>=1){q.rise=Math.min(1,q.rise+dt/.9);zMat(q,(q.rise-1)*2.2*q.s,0,Math.sin(time*20)*.05,1);if(Math.random()<.3)puff(q.x,.1,q.z,0x6b4f33,1,2.5);continue}
    if(q.rise<1){zMat(q,-2.2*q.s,0,0,1);continue}q.ph+=dt*2.2;q.yaw=Math.atan2(P.x-q.x,P.z-q.z);zMat(q,Math.abs(Math.sin(q.ph))*.08*q.s,.12,Math.sin(q.ph)*.1,1)}
  if(P._sprayT>0)P._sprayT-=dt;
  CUT.hums.forEach((h,i)=>{if(!h)return;const talk=CUT.bub==='b'&&(CUT.wi===undefined?true:CUT.wi===i);poseRigV2(h,h.x,h.z,Math.atan2(P.x-h.x,P.z-h.z),0,0,0,!!h.up&&time<h.up,{wave:talk&&(time%3)<1.2,talk:talk&&CUT.typ<CUT.full.length,ex:talk?CUT.ex:null});});
  if(CUT.npc){CUT.npc.position.y=Math.abs(Math.sin(time*3))*.06;CUT.npc.rotation.z=Math.sin(time*2)*.04}if(CUT.dog){const dd=CUT.dog,tg=Math.atan2(P.x-dd.position.x,P.z-dd.position.z);if(CUT.walkDog){dd.position.x+=(CUT.walkDog[0]-dd.position.x)*Math.min(1,dt*2.2);dd.position.z+=(CUT.walkDog[1]-dd.position.z)*Math.min(1,dt*2.2)}dd.rotation.y=lerpAngle(dd.rotation.y,CUT.bub==='p'||CUT.bub==='n'?Math.atan2((CUT.bub==='n'?2.6:P.x)-dd.position.x,(CUT.bub==='n'?17.6:P.z)-dd.position.z):tg,Math.min(1,dt*4));if(dd.userData.dog)dogAnim(dd.userData.dog,{sit:CUT.bub!=='d',happy:CUT.bub==='d'||CUT.id==='e5',near:1,pant:true})}
  const bb=$('cutB');if(CUT.bub&&CUT.bub!=='m'){let wx,wy,wz;if(CUT.bub==='p'){wx=P.x;wy=2.3;wz=P.z}else if(CUT.bub==='d'&&CUT.dog){wx=CUT.dog.position.x;wy=1.25;wz=CUT.dog.position.z}else if(CUT.bub==='n'&&CUT.npc){wx=2.6;wy=2.7;wz=17.6}else{const hm=CUT.bub==='b'?(CUT.wi!==undefined?CUT.hums[CUT.wi]:CUT.hums.find(h=>h)):null;if(hm){wx=hm.x;wy=2.55;wz=hm.z}else{const q=Z.find(q=>!q.dead&&(CUT.bub==='b'?q.type==='boss'&&(CUT.wi===undefined||q.bk===CUT.wi+1):q.type!=='boss'))||Z[0];if(q){wx=q.x;wy=2.4*q.s;wz=q.z}else{wx=0;wy=2;wz=12}}}
    _v2.set(wx,wy,wz).project(camera);const W=wrap.clientWidth,H=wrap.clientHeight,bw=bb.offsetWidth,bh=bb.offsetHeight;
    let x=(_v2.x*.5+.5)*W-bw/2,y=(-_v2.y*.5+.5)*H-bh-18;if(CUT.close){const fx=(_v2.x*.5+.5)*W,fy=(-_v2.y*.5+.5)*H;x=fx<W/2?fx+W*.12:fx-W*.12-bw;y=fy-bh*.5-H*.08}x=Math.max(10,Math.min(W-bw-10,x));y=Math.max(70,Math.min(H-bh-90,y));bb.style.left=x+'px';bb.style.top=y+'px';bb.style.bottom='auto'}
  else if(CUT.bub==='m'){bb.style.left='14px';bb.style.top='auto';bb.style.bottom='90px'}}
/* ===== admin panel ===== */
let admFrom='menu',admReset=false;
function openAdm(){admFrom=setReturn;hideAll();state=admFrom==='pause'?'set':'mset';admReset=false;renderAdm();show('admOv')}
function renderAdm(){const inRun=admFrom==='pause',c=(a,l,on)=>'<button class="chip'+(on?' on':'')+'" type="button" data-a="'+a+'">'+l+'</button>';
  let h='<h4>'+t('admG')+'</h4><div class="row">'+c('allch',t('admAllCh'))+c('allc',t('admAllC'))+c('jet','+1000 '+t('admJet'))+c('god',t('admGod')+(SV.god?' ✓':''),SV.god)+c('fps',t('admFps')+(SV.fps?' ✓':''),SV.fps)+'</div>';
  if(inRun)h+='<h4>'+t('admRun')+'</h4><div class="row">'+c('skip',t('admSkip'))+c('w10',t('admW10'))+c('bossnow',t('admBoss'))+c('killall',t('admKill'))+c('lvl',t('admLvl'))+c('ult',t('admUlt'))+c('ammo',t('admAmmo'))+c('clear',t('admClear'))+'</div>';
  else{h+='<h4>'+t('admMap')+'</h4><div class="row">'+[1,2,3,4,5].map(n=>c('map'+n,n+' · '+chName(n),SV.cs===n)).join('')+'</div>';
    h+='<h4>'+t('admStartW')+'</h4><div class="row">'+[1,4,5,9,10].map(n=>c('sw'+n,t('wave',n),admWave===n)).join('')+'</div>';
    h+='<h4>'+t('admScenes')+'</h4><div class="row">'+['s0','e1','e2','e3','e4','e5'].map((id,i)=>c('sc'+id,i?t('admEnd',i):t('admIntro'))).join('')+'</div>';
    h+='<h4>'+t('modesT')+'</h4><div class="row">'+c('mtime',t('mode_time'))+c('mboss',t('mode_boss'))+'</div>';
    h+='<h4>'+t('admDanger')+'</h4><div class="row">'+c('reset',admReset?t('admSure'):t('admReset'),admReset)+'</div>'}
  $('admL').innerHTML=h}
$('admL').addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;audioInit();sfx('tick');if(a==='fps'){SV.fps=!SV.fps;save();renderAdm();return}
  if(a!=='reset')admReset=false;
  if(a==='allch'){SV.ch=6;SV.xp=6;for(const k of ['s0','e1','e2','e3','e4','e5'])SV.seen[k]=1;toast(t('admOk'),t('admAllCh'))}
  else if(a==='allc'){SV.o=COSTUMES.map(c=>c.id);SV.xw=Math.max(SV.xw,10);toast(t('admOk'),t('admAllC'))}
  else if(a==='jet'){SV.c+=1000;sfx('coin')}
  else if(a==='god')SV.god=!SV.god;
  else if(a==='skip'){wave=Math.max(0,wave);toSpawn=0;for(const q of Z)if(!q.dead&&q.type!=='boss')killZ(q);waveT=.01;bossPending=-1;if(bossRef){killZ(bossRef)}}
  else if(a==='w10'){wave=9;toSpawn=0;bossPending=-1;for(const q of Z)if(!q.dead)killZ(q);swapPending=false;breatherT=.5}
  else if(a==='bossnow'){if(!bossRef&&bossPending<0)bossPending=.5}
  else if(a==='killall'){for(const q of Z)if(!q.dead)killZ(q)}
  else if(a==='lvl')addXP(P.need-P.xp);
  else if(a==='ult')P.pw=1;
  else if(a==='ammo'){P.cap+=20;P.ammo=P.cap}
  else if(a==='clear'){mode='story';endless=false;wave=Math.max(wave,10);clearT=.3}
  else if(a.startsWith('map')){const n=+a.slice(3);SV.ch=Math.max(SV.ch,n);if(SV.diff==='ekstra')SV.xp=Math.max(SV.xp,n);selectChapter(n)}
  else if(a.startsWith('sw'))admWave=+a.slice(2);
  else if(a.startsWith('sc')){save();hide('admOv');playScene(a.slice(2),()=>enterMenu());return}
  else if(a==='mtime'||a==='mboss'){SV.ch=Math.max(SV.ch,6);save();pendingMode=a.slice(1);hide('admOv');begin();return}
  else if(a==='reset'){if(!admReset){admReset=true;renderAdm();return}const keep={name:SV.name,lang:SV.lang,diff:SV.diff,snd:SV.snd,fire:SV.fire,cam:SV.cam};SV=Object.assign({c:0,o:['ogrenci'],s:'ogrenci',b:0,u:{},v:4,xw:0,xp:1,ch:1,cs:1,st:{},mc:[],mn:[],seen:{},bt:0,bb:0,bw:{}},keep);if(costume!=='ogrenci')setCostume('ogrenci');selectChapter(1);toast(t('admOk'),t('admReset'))}
  save();hudKey='';renderAdm()});
$('admX').addEventListener('click',()=>{hide('admOv');if(admFrom==='pause'){state='pause';pause2()}else enterMenu()});
/* ===== character look editor ===== */
function openLook(){state='look';hideAll();renderLook();lookPreview();show('lookOv')}
function lookPreview(){const id=costumeDef(SV.s).face?SV.s:'ogrenci';setCostume(id,SV.pal[id]||'')}
function renderLook(){const l=SV.look,row=(k,arr,fn)=>'<div class="lrow"><span>'+t('lk_'+k)+'</span><div class="lsw">'+arr.map((v,i)=>fn(v,i,(l[k]|0)===i)).join('')+'</div></div>';
  const sw=k=>(v,i,on)=>'<button type="button" class="pl'+(on?' on':'')+'" data-k="'+k+'" data-v="'+i+'" style="background:#'+new THREE.Color(v).getHexString()+'" aria-label="'+t('lk_'+k)+' '+(i+1)+'"></button>';
  $('lookL').innerHTML=row('skin',LK.skin,sw('skin'))+row('hair',LK.hair,sw('hair'))+row('style',LK.style,(v,i,on)=>'<button type="button" class="chip'+(on?' on':'')+'" data-k="style" data-v="'+i+'">'+t('st_'+v)+'</button>')+row('eye',LK.eye,sw('eye'))}
$('lookL').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;SV.look[b.dataset.k]=+b.dataset.v;save();sfx('tick');renderLook();lookPreview()});
$('lookOk').addEventListener('click',()=>{SV.look.done=1;save();hide('lookOv');syncCostume();enterMenu()});
$('lookB').addEventListener('click',openLook);
$('lookR').addEventListener('click',()=>{const r=a=>(Math.random()*a.length)|0;SV.look={skin:r(LK.skin),hair:r(LK.hair),style:r(LK.style),eye:r(LK.eye),done:SV.look.done};save();sfx('pick');renderLook();lookPreview()});

/* route map (notebook doodle) */
const RIC=['🏫','🚏','🧺','🏘️','🏠'];
function showRoute(n,obj){const W=340,H=240,pts=[[40,200],[112,118],[190,185],[255,100],[305,38]];
  let path='M'+pts.map(p=>p.join(' ')).join(' L ');
  let svg='<svg viewBox="0 0 '+W+' '+H+'" class="rmap"><path d="'+path+'" class="rp"/>';
  pts.forEach((p,i)=>{const k=i+1,st=k<n?'d':k===n?'c':'f';svg+='<g class="rn '+st+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="22"/><text x="'+p[0]+'" y="'+(p[1]+8)+'" text-anchor="middle" font-size="22">'+RIC[i]+'</text>'+(k<n?'<text x="'+(p[0]+16)+'" y="'+(p[1]-14)+'" class="ck">✓</text>':'')+'<text x="'+p[0]+'" y="'+(p[1]+40)+'" text-anchor="middle" class="rl">'+chName(k)+'</text></g>'});
  const c=pts[n-1];svg+='<g class="pin"><path d="M'+c[0]+' '+(c[1]-26)+' l-9 -16 a10 10 0 1 1 18 0 z"/><circle cx="'+c[0]+'" cy="'+(c[1]-46)+'" r="4" fill="#fff"/></g>';
  svg+='<g class="mon" transform="rotate(-8 280 22)"><rect x="262" y="8" width="38" height="26" rx="3"/><rect x="266" y="2" width="30" height="7" rx="2"/><rect x="270" y="33" width="22" height="9" style="fill:#fff"/><circle cx="273" cy="19" r="3" fill="#c62828"/><circle cx="289" cy="19" r="3" fill="#c62828"/></g></svg>';
  $('routeOv').innerHTML='<div class="rpaper"><h3>'+t('routeT')+'</h3>'+svg+'<p class="robj"><b>'+t('chN',n)+' · '+chName(n)+'</b>'+obj+'</p></div>';$('routeOv').classList.add('on');sfx('lvl')}
/* ===== playtest bots (debug only) ===== */
function runSim(o){o=o||{};const kind=o.bot||'pro',dt=1/30,maxT=o.maxT||480,R={bot:kind,ch:curMap,diff:SV.diff,waves:[],hits:0,emptyT:0,firingT:0,kills0:0,ults:0,lvls:[],boss:[],boxes:0,picks:0,result:'timeout',t:0,minHp:99,stuckT:0};
  let gT=0,wv=wave,lastHp=P.hp,bossT0=-1,wander=Math.random()*6.28,wanderT=0,lastX=P.x,lastZ=P.z,ammoPrev=P.ammo;
  const pri=['multi','rate','dmg','bag','pierce','speed','hp','crit','range','mag','ult'];
  const setMove=(wx,wz)=>{const l=Math.hypot(wx,wz);if(l<.01){joy.x=0;joy.y=0;return}wx/=l;wz/=l;const fx=Math.sin(P.cy),fz=Math.cos(P.cy),rx=-Math.cos(P.cy),rz=Math.sin(P.cy);joy.x=wx*rx+wz*rz;joy.y=-(wx*fx+wz*fz)};
  const near=()=>Z.filter(q=>!q.dead&&q.rise>=.6).map(q=>({q,d:Math.hypot(q.x-P.x,q.z-P.z)})).sort((a,b)=>a.d-b.d);
  while(gT<maxT){
    if(state==='level'){const cards=[...$('ups').querySelectorAll('.up')].map(b=>b.dataset.id);let pick=kind==='pro'?pri.find(p=>cards.includes(p))||cards[0]:cards[(Math.random()*cards.length)|0];R.lvls.push(pick);$('ups').querySelector('[data-id="'+pick+'"]').click();continue}
    if(state==='ult'){$('ults').querySelector('.up').click();continue}
    if(state==='quiz'){if(!QCUR.done){const ok=Math.random()<(kind==='pro'?.8:.4);const b=[...$('qA').children].find(c=>(c.dataset.v===QCUR.right)===ok);b.click()}state='play';hide('quizOv');startWave();continue}
    if(state==='clear'){R.result='clear';break}if(state==='over'){R.result='dead';break}if(state!=='play')break;
    const N=near(),th=N.filter(n=>n.d<(kind==='pro'?7:3));
    if(kind==='pro'){let vx=0,vz=0;for(const n of th){const w=(7-n.d)/7*(n.q.type==='boss'?3:1);vx-=(n.q.x-P.x)/n.d*w;vz-=(n.q.z-P.z)/n.d*w}
      for(const p of EP){const d=Math.hypot(p.x-P.x,p.z-P.z);if(p.ar){const md=Math.hypot(p.vx*0,0);const td=p.mk?Math.hypot(p.mk.x-P.x,p.mk.z-P.z):9;if(td<p.ar+.8){vx+=(P.x-p.mk.x)*3;vz+=(P.z-p.mk.z)*3}}else if(d<5){const sp=Math.hypot(p.vx,p.vz)||1;vx+=-p.vz/sp*2;vz+=p.vx/sp*2}}
      for(const t of TL){const d=Math.hypot(t.x-P.x,t.z-P.z);if(t.kind==='c'&&d<t.r+1){vx+=(P.x-t.x)/(d||1)*4;vz+=(P.z-t.z)/(d||1)*4}if(t.kind==='l'){const ax=Math.sin(t.yaw),az=Math.cos(t.yaw),px=P.x-t.x,pz=P.z-t.z,al=px*ax+pz*az,perp=px*az-pz*ax;if(al>-1&&al<t.len+1&&Math.abs(perp)<t.r+1.2){vx+=az*Math.sign(perp||1)*4;vz+=-ax*Math.sign(perp||1)*4}}}
      const cd=Math.hypot(P.x,P.z);if(cd>28){vx-=P.x/cd*.8;vz-=P.z/cd*.8}
      let aimQ=N.find(n=>n.d<4)||N.find(n=>n.q.type==='boss')||N[0];
      if(P.ammo<4&&!(N[0]&&N[0].d<3.5)){const b=BR.filter(b=>!b.dead&&b.pop>=1).sort((a,c)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(c.x-P.x,c.z-P.z))[0];if(b){vx+=(b.x-P.x)*.5;vz+=(b.z-P.z)*.5;aimQ={q:b,d:Math.hypot(b.x-P.x,b.z-P.z)}}}
      else if(!th.length){const u=U.find(u=>Math.hypot(u.x-P.x,u.z-P.z)<10);if(u){vx+=(u.x-P.x);vz+=(u.z-P.z)}else if(N[0]&&N[0].d>9){vx+=(N[0].q.x-P.x)*.15;vz+=(N[0].q.z-P.z)*.15}}
      if(Math.hypot(vx,vz)<.2){vx+=Math.cos(gT*.7);vz+=Math.sin(gT*.7)}
      if(aimQ){P.cy=Math.atan2(aimQ.q.x-P.x,aimQ.q.z-P.z);lastLook=time}setMove(vx,vz);
      fireHeld=!!aimQ&&P.ammo>0&&aimQ.d<P.range+1;
      if(P.pw>=1&&(N.filter(n=>n.d<8).length>=5||(bossRef&&N.find(n=>n.q===bossRef&&n.d<10))))usePower()}
    else{wanderT-=dt;if(wanderT<=0){wanderT=1+Math.random()*2;wander=Math.random()<.35&&N[0]?Math.atan2(N[0].q.x-P.x,N[0].q.z-P.z):Math.random()*6.28}
      const cd=Math.hypot(P.x,P.z);if(cd>36)wander=Math.atan2(-P.x,-P.z);setMove(Math.sin(wander),Math.cos(wander));fireHeld=true;
      if(P.pw>=1&&Math.random()<.002)usePower()}
    const hp0=P.hp;time+=dt;gT+=dt;update(dt);
    if(state==='play'||state==='level'||state==='over'||state==='clear'||state==='ult'){
      if(P.hp<hp0)R.hits++;R.minHp=Math.min(R.minHp,P.hp);if(P.ammo<=0)R.emptyT+=dt;if(fireHeld&&P.ammo>0)R.firingT+=dt;
      if(wave!==wv){R.waves.push({w:wv,t:+gT.toFixed(1)});wv=wave}
      if(bossRef&&bossT0<0)bossT0=gT;if(!bossRef&&bossT0>=0){R.boss.push({w:wave,sec:+(gT-bossT0).toFixed(1)});bossT0=-1}
      if(Math.hypot(P.x-lastX,P.z-lastZ)<.02&&Math.hypot(joy.x,joy.y)>.5)R.stuckT+=dt;lastX=P.x;lastZ=P.z}}
  fireHeld=false;joy.x=joy.y=0;R.t=+gT.toFixed(1);R.wave=wave;R.kills=kills;R.score=score;R.lvl=P.lvl;R.jet=P.jetRun;R.brk=brk;R.emptyT=+R.emptyT.toFixed(1);R.firingT=+R.firingT.toFixed(1);R.stuckT=+R.stuckT.toFixed(1);R.ult=P.ult;R.state=state;R.hearts=RD.hearts;return R}
