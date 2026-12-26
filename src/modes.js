/* ===== modes, quiz, Karabaş, badges, daily ===== */
function dayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
const DMODS=['hizli','dev','cam','kitapsiz','ulti','kalabalik'];
function dailyMod(){const d=new Date();return DMODS[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%DMODS.length]}
let EFE=null,flash=null,quizBusy=false;
function modeStart(){efeClean();efeLost=false;quizRight=0;bossNoHit=true;
  if(mode==='daily'){const m=dailyMod();if(m==='hizli')RD.sp*=1.35;if(m==='dev'){RD.hp*=2;RD.cnt*=.6}if(m==='cam'){P.hp=P.max=1;P.dmg*=2}if(m==='kitapsiz'){RD.regen=99;RD.trickle=99;P.cap=P.ammo=45}if(m==='ulti')P.pcdMul*=.34;if(m==='kalabalik'){RD.cnt*=2;RD.hp*=.5}
    banner(t('mode_daily'),t('dm_'+m))}
  if(mode==='efe'){const m=npcMesh('efe');delete NPCG.efe;m.scale.setScalar(.82);scene.add(m);EFE={m,x:6,z:12,hp:5,inv:0,wp:0,wait:1,x0:0};}
  if(mode==='quiz')quizBusy=false}
function efeClean(){if(EFE){scene.remove(EFE.m);EFE=null}}
const EFEWP=[[12,12],[-12,12],[-12,-12],[12,-12]];
function modePreWave(){if((mode==='efe'||mode==='daily')&&wave>=8){modeWin();return true}
  if(mode==='quiz'&&wave>=1&&!quizBusy){quizBusy=true;showQuiz();return true}if(mode==='quiz')quizBusy=false;return false}
function modeUpdate(dt){if(mode==='efe'&&EFE){const e=EFE;e.inv-=dt;
    if(e.wait>0)e.wait-=dt;else{const w=EFEWP[e.wp],dx=w[0]-e.x,dz=w[1]-e.z,d=Math.hypot(dx,dz);if(d<.4){e.wp=(e.wp+1)%EFEWP.length;e.wait=2.5}else{const v=Math.min(d,1.7*dt);e.x+=dx/d*v;e.z+=dz/d*v;e.m.rotation.y=Math.atan2(dx,dz)}}
    e.m.position.set(e.x,e.wait>0?0:Math.abs(Math.sin(time*9))*.08,e.z);
    for(const q of Z){if(q.dead||q.rise<1)continue;if(q.efe===undefined)q.efe=q.type!=='boss'&&Math.random()<.5;if(e.inv<=0&&Math.hypot(q.x-e.x,q.z-e.z)<q.r+.55){e.hp--;e.inv=1.6;sfx('hurt');puff(e.x,1.2,e.z,0xff7eb6,12,4);showDmg(e.x,2.2,e.z,fmtN(t('efeOuch')),'cr');flashEl('hurt',.5);if(e.hp<=0){efeLost=true;gameOver();return}}}}}
function modeWin(){state='clear';clrMode=true;joyEnd();lookEnd();clearUltFx();let rew=25;
  if(mode==='efe'){badge('efe');SV.be=Math.max(SV.be||0,wave);rew=35}
  if(mode==='daily'){if(SV.dailyDone!==dayKey()){SV.dailyDone=dayKey();SV.dailyN=(SV.dailyN||0)+1;rew=40;if(SV.dailyN>=3)badge('daily')}else rew=5}
  addBank(rew);save();efeClean();const st=(v,l)=>'<div><b>'+nf(v,0)+'</b><span>'+l+'</span></div>';
  $('clrT').textContent=t('winT');$('clrP').textContent=t('win_'+mode);$('clrS').innerHTML=st(score,t('stScore'))+st(kills,t('stKills'))+st(P.jetRun,t('stJet'));$('clrE').textContent=t('clrE',rew);
  $('clrNext').textContent=t('clrMenu');$('clrStay').style.display='none';sfx('bell');banner(t('winT'),'');setTimeout(()=>{if(state==='clear')show('clrOv')},1000)}
function modeOver(){efeClean();if(mode==='yurt'&&wave>=5)badge('dark')}
/* dorm night: darkness + flashlight */
let flashL=null;
function yurtLights(){const on=mode==='yurt'&&(INGAME.includes(state)||state==='over');if(!flashL){flashL=new THREE.SpotLight(0xfff3c4,2.2,26,.55,.45,1.2);scene.add(flashL);scene.add(flashL.target)}flashL.visible=on;if(!on)return;
  phase=2;hemi.intensity*=.18;sun.intensity*=.05;scene.fog.near=3;scene.fog.far=24;const y=cam==='fps'?P.cy:(P.tgt?Math.atan2(P.tgt.x-P.x,P.tgt.z-P.z):P.face);
  flashL.position.set(P.x,2.4,P.z);flashL.target.position.set(P.x+Math.sin(y)*10,0,P.z+Math.cos(y)*10);flashL.target.updateMatrixWorld()}
/* quiz */
const QB=[
 [['Türkiye’nin başkenti neresidir?','What is the capital of Türkiye?','Quelle est la capitale de la Turquie ?'],['Ankara','İstanbul','İzmir'],['Ankara','Istanbul','Izmir'],['Ankara','Istanbul','Izmir']],
 [['Bir haftada kaç gün vardır?','How many days are in a week?','Combien de jours dans une semaine ?'],['7','5','10'],['7','5','10'],['7','5','10']],
 [['Dünya’nın uydusu hangisidir?','What is Earth’s moon called?','Quel est le satellite de la Terre ?'],['Ay','Güneş','Mars'],['The Moon','The Sun','Mars'],['La Lune','Le Soleil','Mars']],
 [['Hangisi bir memelidir?','Which one is a mammal?','Lequel est un mammifère ?'],['Yunus','Köpekbalığı','Ahtapot'],['Dolphin','Shark','Octopus'],['Dauphin','Requin','Pieuvre']],
 [['Güneş sistemindeki en büyük gezegen hangisi?','Which is the largest planet in the Solar System?','Quelle est la plus grande planète du Système solaire ?'],['Jüpiter','Dünya','Mars'],['Jupiter','Earth','Mars'],['Jupiter','La Terre','Mars']],
 [['Örümceklerin kaç bacağı vardır?','How many legs does a spider have?','Combien de pattes a une araignée ?'],['8','6','10'],['8','6','10'],['8','6','10']],
 [['Mona Lisa’yı kim yaptı?','Who painted the Mona Lisa?','Qui a peint la Joconde ?'],['Leonardo da Vinci','Picasso','Van Gogh'],['Leonardo da Vinci','Picasso','Van Gogh'],['Léonard de Vinci','Picasso','Van Gogh']],
 [['İstanbul hangi iki kıtadadır?','Istanbul lies on which two continents?','Istanbul est sur quels deux continents ?'],['Avrupa ve Asya','Asya ve Afrika','Avrupa ve Afrika'],['Europe and Asia','Asia and Africa','Europe and Africa'],['Europe et Asie','Asie et Afrique','Europe et Afrique']],
 [['Bitkiler fotosentezde hangi gazı alır?','Which gas do plants take in for photosynthesis?','Quel gaz les plantes absorbent-elles pour la photosynthèse ?'],['Karbondioksit','Oksijen','Azot'],['Carbon dioxide','Oxygen','Nitrogen'],['Dioxyde de carbone','Oxygène','Azote']],
 [['Hangisi daha hızlıdır?','Which one is faster?','Lequel est le plus rapide ?'],['Işık','Ses','İkisi aynı'],['Light','Sound','They are equal'],['La lumière','Le son','Pareil']],
 [['Fransa’nın başkenti neresidir?','What is the capital of France?','Quelle est la capitale de la France ?'],['Paris','Lyon','Marsilya'],['Paris','Lyon','Marseille'],['Paris','Lyon','Marseille']],
 [['Fransızcada “Bonjour” ne demektir?','What does “Bonjour” mean in French?','Comment dit-on « merhaba » en français ?'],['Merhaba','Teşekkürler','Hoşça kal'],['Hello','Thank you','Goodbye'],['Bonjour','Merci','Au revoir']],
 [['Üçgenin kaç kenarı vardır?','How many sides does a triangle have?','Combien de côtés a un triangle ?'],['3','4','5'],['3','4','5'],['3','4','5']],
 [['Suyun kimyasal formülü nedir?','What is the chemical formula of water?','Quelle est la formule chimique de l’eau ?'],['H₂O','CO₂','O₂'],['H₂O','CO₂','O₂'],['H₂O','CO₂','O₂']],
 [['Gökkuşağında kaç renk vardır?','How many colours are in a rainbow?','Combien de couleurs dans un arc-en-ciel ?'],['7','5','9'],['7','5','9'],['7','5','9']],
 [['Su deniz seviyesinde kaç derecede kaynar?','At what temperature does water boil at sea level?','À quelle température l’eau bout-elle au niveau de la mer ?'],['100 °C','50 °C','200 °C'],['100 °C','50 °C','200 °C'],['100 °C','50 °C','200 °C']],
 [['Kutup ayıları nerede yaşar?','Where do polar bears live?','Où vivent les ours polaires ?'],['Kuzey Kutbu','Güney Kutbu','Sahra Çölü'],['The Arctic','Antarctica','The Sahara'],['L’Arctique','L’Antarctique','Le Sahara']],
 [['Hangisi bir programlama dilidir?','Which one is a programming language?','Lequel est un langage de programmation ?'],['Python','Excel','Photoshop'],['Python','Excel','Photoshop'],['Python','Excel','Photoshop']],
 [['Bir yılda kaç ay vardır?','How many months are in a year?','Combien de mois dans une année ?'],['12','10','13'],['12','10','13'],['12','10','13']],
 [['İnsan vücudundaki en büyük organ hangisidir?','What is the largest organ of the human body?','Quel est le plus grand organe du corps humain ?'],['Deri','Kalp','Karaciğer'],['Skin','Heart','Liver'],['La peau','Le cœur','Le foie']]];
let QCUR=null;
function makeQ(){if(Math.random()<.45){const op=rnd(['+','−','×']);let a,b,r;if(op==='×'){a=2+(Math.random()*8|0);b=2+(Math.random()*8|0);r=a*b}else if(op==='+'){a=5+(Math.random()*40|0);b=5+(Math.random()*40|0);r=a+b}else{a=20+(Math.random()*60|0);b=3+(Math.random()*19|0);r=a-b}
    const w=new Set();while(w.size<2){const d=r+(Math.random()<.5?-1:1)*(1+(Math.random()*(op==='×'?8:9)|0));if(d!==r&&d>=0)w.add(d)}return {q:a+' '+op+' '+b+' = ?',o:[String(r),...[...w].map(String)]}}
  const e=rnd(QB),L=LANGS.indexOf(SV.lang||'tr');const li=L<0?0:L;return {q:e[0][li],o:e[1+li].slice()}}
function showQuiz(){state='quiz';joyEnd();lookEnd();fireHeld=false;QCUR=makeQ();const right=QCUR.o[0],opts=QCUR.o.slice().sort(()=>Math.random()-.5);QCUR.right=right;
  $('qQ').textContent=QCUR.q;$('qR').textContent='';$('qA').innerHTML=opts.map(o=>'<button class="big qa" type="button"></button>').join('');[...$('qA').children].forEach((b,i)=>{b.textContent=opts[i];b.dataset.v=opts[i]});show('quizOv')}
$('qA').addEventListener('click',e=>{const b=e.target.closest('.qa');if(!b||!QCUR||QCUR.done)return;QCUR.done=1;const ok=b.dataset.v===QCUR.right;
  for(const c of $('qA').children){if(c.dataset.v===QCUR.right)c.classList.add('ok');else if(c===b)c.classList.add('no');c.disabled=true}
  if(ok){quizRight++;P.pw=1;addBank(3);sfx('lvl');$('qR').textContent=t('qOk');SV.qr=(SV.qr||0)+1;if(SV.qr>=10)badge('quiz')}else{sfx('empty');$('qR').textContent=t('qNo',QCUR.right)}
  save();setTimeout(()=>{hide('quizOv');state='play';startWave()},ok?900:1600)});
/* Karabaş companion */
let DOG=null;
function dogOn(){return SV.dog!==false}
function dogVis(){const on=dogOn()&&(INGAME.includes(state)||state==='over'||state==='clear')&&P&&!P.dead;if(on&&!DOG){const m=npcMesh('dog');m.scale.setScalar(.72);scene.add(m);DOG={m,x:P.x-1.5,z:P.z-1,tgt:null,bite:0,face:0}}if(DOG)DOG.m.visible=on}
function dogUpdate(dt){if(!dogOn()||!DOG)return;const d=DOG;d.bite-=dt;let gx=P.x-Math.sin(P.face)*1.6+Math.cos(P.face)*1.2,gz=P.z-Math.cos(P.face)*1.6-Math.sin(P.face)*1.2,sp=7.5;
  if(d.tgt&&(U.indexOf(d.tgt)<0))d.tgt=null;d.carryT=Math.max(0,(d.carryT||0)-dt);
  if(!d.tgt){let best=null,bd=11;for(const u of U){if(u.type==='xp')continue;const dd=Math.hypot(u.x-d.x,u.z-d.z);if(dd<bd&&Math.hypot(u.x-P.x,u.z-P.z)>2.5){bd=dd;best=u}}d.tgt=best}
  if(d.tgt){gx=d.tgt.x;gz=d.tgt.z;sp=9;if(Math.hypot(gx-d.x,gz-d.z)<.8){d.tgt.x=P.x;d.tgt.z=P.z;d.tgt.y=1;d.carryT=1.1;SV.dogF=(SV.dogF||0)+1;if(SV.dogF>=100)badge('dog');d.tgt=null}}
  const z=d.bite<=0?Z.find(q=>!q.dead&&q.rise>=1&&q.type!=='boss'&&Math.hypot(q.x-d.x,q.z-d.z)<3.5):null;if(z){gx=z.x;gz=z.z;sp=10;if(Math.hypot(z.x-d.x,z.z-d.z)<1){damage(z,1,z.x-d.x,z.z-d.z);d.bite=2.5;puff(z.x,.8,z.z,0x2b2b2b,4,3);if(Math.random()<.4)showDmg(d.x,1.6,d.z,t('dogBark'),'')}}
  const dx=gx-d.x,dz=gz-d.z,dd=Math.hypot(dx,dz);if(dd>.15){const v=Math.min(dd,sp*dt*(dd>8?1.6:1));d.x+=dx/dd*v;d.z+=dz/dd*v;d.face=Math.atan2(dx,dz)}
  if(Math.hypot(d.x-P.x,d.z-P.z)>18){d.x=P.x-1;d.z=P.z-1}d.m.position.set(d.x,0,d.z);d.rf=lerpAngle(d.rf===undefined?d.face:d.rf,d.face,1-Math.exp(-dt*12));d.m.rotation.y=d.rf;const DD=d.m.userData.dog;if(DD)dogAnim(DD,{biteEv:d.bite>2.4,carry:d.carryT>0,near:Math.max(0,1-Math.hypot(P.x-d.x,P.z-d.z)/6),happy:d.carryT>0})}
/* badges */
const BADGES=[['kis','❄'],['efe','🧒'],['dark','🔦'],['daily','📅'],['quiz','❓'],['dog','🐶'],['nohit','🛡'],['allboss','👑'],['combo','🔥'],['rich','🪙'],['closet','👕'],['wave15','🌊']];
function badge(id){SV.bd=SV.bd||{};if(SV.bd[id])return;SV.bd[id]=1;SV.c+=20;save();toast(t('badgeNew'),BADGES.find(b=>b[0]===id)[1]+' '+t('bd_'+id))}
function checkBossBadge(){const k=SV.bk||{};if([1,2,3,4,5].every(i=>k[i]))badge('allboss')}
function checkBadges(){if((SV.st.cm||0)>=30)badge('combo');if((SV.st.j||0)>=1000)badge('rich');if(SV.o.length>=10)badge('closet');if((SV.st.w||0)>=15)badge('wave15')}
function renderBadges(){const b=SV.bd||{};return '<h3 class="mh">'+t('badgesT')+'</h3><div class="bgrid">'+BADGES.map(x=>'<div class="bdg'+(b[x[0]]?' on':'')+'"><i>'+(b[x[0]]?x[1]:'🔒')+'</i><strong>'+t('bd_'+x[0])+'</strong><small>'+t('bdd_'+x[0])+'</small></div>').join('')+'</div>'}
/* daily login */
function dailyLogin(){checkBadges();const k=dayKey();if(SV.lastDay===k)return;const y=new Date(Date.now()-864e5),yk=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();SV.streak=SV.lastDay===yk?(SV.streak||0)+1:1;SV.lastDay=k;const r=Math.min(25,5+SV.streak*3);SV.c+=r;save();
  setTimeout(()=>toast(t('loginT',SV.streak),t('loginR',r)),600);checkBadges()}
