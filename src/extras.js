/* ===== extra content: costumes, ultis, winter, modes, Karabaş, badges, daily ===== */
const LATER=[];function later(t,fn){LATER.push({t,fn})}
let snowPool=null,snowFx=null;
function bookRm(b){if(b.snow)snowPool.remove(b);else{coverPool.remove(b);pagePool.remove(b)}}
function buildExtraModels(){const g=build([S(0xffffff,0,0,0,.26,.26,.26,true,0,0,0,'ico')],.04);snowPool=new Pool(g.f,g.l,110,TOONI,{sk:'sn'});
  const N=700,pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*90;pos[i*3+1]=Math.random()*30;pos[i*3+2]=(Math.random()-.5)*90}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos,3));snowFx=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.28,transparent:true,opacity:.9,depthWrite:false}));snowFx.frustumCulled=false;snowFx.visible=false;scene.add(snowFx)}
function snowUpdate(dt){if(!snowFx)return;snowFx.visible=curMap===6;if(!snowFx.visible)return;const a=snowFx.geometry.attributes.position,p=a.array,cx=P?P.x:0,cz=P?P.z:0;
  for(let i=0;i<p.length;i+=3){p[i+1]-=dt*(2+(i%7)*.25);p[i]+=Math.sin(time+i)*dt*.4;if(p[i+1]<0){p[i+1]=28;p[i]=cx+(Math.random()-.5)*90;p[i+2]=cz+(Math.random()-.5)*90}}a.needsUpdate=true}

/* ---------- costumes ---------- */
const kidHair=b=>b.push(S(0x5a3a24,0,1.5,-.08,.63,.5,.56));
const NEWC=[
 {id:'bekci',face:1,noStyle:1,price:0,req:2,col:'#283593',col2:'#ffd23c',sleeve:0x283593,u:['fener','duduk','anahtar'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14),Cy(0x424242,0,0,.16,.06,.3,true,Math.PI/2,0,0),Cy(0xfff59d,0,0,.32,.065,.03,false,Math.PI/2,0,0)],foot:()=>[S(0x111111,0,.1,.04,.18,.12,.25)],
  body:()=>{const b=[S(0x283593,0,.6,0,.47,.5,.42),Co(0x1a237e,0,.3,0,.5,.6,true),To(0x111111,0,.44,0,.45,false,Math.PI/2,0,0),Ss(0xffd23c,-.18,.8,.4,.07,.08,.03)];for(let i=0;i<4;i++)b.push(To(0xffd23c,.22+i*.05,.38,.36,.05,false,Math.PI/2,0,i));
   kidFace(b,HC);kidHair(b);b.push(Cy(0x1a237e,0,1.86,0,.6,.22,true),B(0x111111,0,1.78,.46,.56,.05,.3,true),Ss(0xffd23c,0,1.9,.58,.08,.08,.03));return b}},
 {id:'sofor',face:1,noStyle:1,price:0,req:3,col:'#90caf9',col2:'#c62828',sleeve:0x90caf9,u:['korna','otobus','sondurak'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14)],foot:()=>[S(0x212121,0,.1,.04,.18,.12,.25)],
  body:()=>{const b=[S(0x90caf9,0,.6,0,.47,.5,.42),Co(0x37474f,0,.3,0,.5,.6,true),B(0xc62828,0,.72,.42,.08,.32,.04,false),B(0x1565c0,-.2,.8,.38,.14,.05,.03,false)];
   kidFace(b,HC);kidHair(b);b.push(Cy(0x37474f,0,1.86,0,.58,.2,true),B(0xffffff,0,1.8,0,1.18,.06,1.18,false),B(0x111111,0,1.78,.46,.56,.05,.3,true),Ss(0xffd23c,0,1.9,.57,.1,.06,.03));
   b.push(To(0x212121,0,.8,-.45,.28,true,0,0,0),B(0x212121,0,.8,-.45,.5,.04,.04,false));return b}},
 {id:'pazarci',face:1,noStyle:1,price:0,req:4,col:'#8d6e63',col2:'#2e7d32',sleeve:0x8d6e63,u:['karpuz','indirim','bereket'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14)],foot:()=>[S(0x3e2723,0,.1,.04,.18,.12,.25)],
  body:()=>{const b=[S(0x8d6e63,0,.6,0,.47,.5,.42),Co(0x5d4037,0,.3,0,.5,.6,true),S(0xfafafa,0,.55,.26,.34,.42,.2,false)];
   kidFace(b,HC);kidHair(b);b.push(B(0x3e2723,0,1.25,zf(HC,0,1.25)+.03,.36,.07,.05,false),S(0x5d4037,0,1.84,0,.62,.2,.6),B(0x4e342e,0,1.8,.5,.5,.05,.25,true));
   b.push(S(0x2e7d32,.32,.36,-.38,.22,.2,.22),B(0xaed581,.32,.36,-.17,.02,.16,.02,false));return b}},
 {id:'teyzek',face:1,noStyle:1,price:0,req:5,col:'#ab47bc',col2:'#ff7eb6',sleeve:0xab47bc,u:['terlikk','dedikodu','hirka'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14),B(0xff7eb6,0,-.02,.14,.14,.04,.32,true)],foot:()=>[S(0xff7eb6,0,.08,.05,.2,.1,.26)],
  body:()=>{const b=[S(0xab47bc,0,.6,0,.48,.5,.43),Co(0xab47bc,0,.3,0,.55,.62,true)];for(const p of [[.2,.75],[-.24,.55],[.1,.38],[-.05,.9],[.3,.45],[-.3,.3]])b.push(Ss(0xffffff,p[0],p[1],.44,.05,.05,.03));
   kidFace(b,HC);b.push(S(0x9e9e9e,0,1.55,-.06,.64,.5,.57));for(const p of [[-.32,1.86],[0,1.98],[.32,1.86]])b.push(Cy(0xff7eb6,p[0],p[1],0,.1,.44,true,0,0,Math.PI/2));
   for(const s of [-1,1])b.push(To(0x7b1fa2,s*.21,1.36,zf(HC,s*.21,1.36)+.05,.13,false));b.push(B(0x7b1fa2,0,1.37,zf(HC,0,1.37)+.06,.1,.02,.02,false),S(0xffccbc,0,.98,.36,.18,.06,.06,false));return b}},
 {id:'kopyaci',price:0,req:6,col:'#cfd8dc',col2:'#76ff03',sleeve:0x90a4ae,u:['cogalt','kagit','toner'],
  hand:()=>[S(0x90a4ae,0,0,0,.15,.15,.15)],foot:()=>[S(0x455a64,0,.08,.05,.2,.1,.28)],
  body:()=>{const b=[B(0xcfd8dc,0,.82,0,1.0,1.1,.8),B(0x607d8b,0,1.42,0,1.04,.12,.84,true),B(0x78909c,0,.24,0,1.04,.12,.84,true),B(0x263238,0,.98,.41,.76,.44,.03,false)];
   for(const s of [-1,1])b.push(S(0x5ee7ff,s*.18,1.0,.43,.1,.12,.03,false),Ss(0xffffff,s*.18+.03,1.04,.45,.03,.03,.02));
   b.push(B(0x76ff03,0,.72,.41,.8,.04,.02,false),B(0x111111,0,.56,.41,.6,.06,.03,false),B(0xffffff,0,.5,.52,.46,.02,.28,true,.35,0,0));
   for(let i=0;i<3;i++)b.push(Cy([0x52d273,0xffd23c,0xe53935][i],.3+i*.1,1.48,.32,.04,.04,false));return b}},
 {id:'marti',price:45,col:'#fafafa',col2:'#ffc107',sleeve:0xfafafa,u:['simit','dalis','ciglik'],
  hand:()=>[S(0xb0bec5,0,0,0,.18,.08,.26),S(0x455a64,0,0,-.18,.12,.05,.1)],foot:()=>[S(0xff9800,0,.07,.08,.2,.07,.28)],
  body:()=>{const W=0xfafafa,b=[S(W,0,.62,0,.47,.52,.42),S(0xb0bec5,0,.78,-.22,.42,.36,.28)],H={x:0,y:1.42,z:.02,rx:.56,ry:.52,rz:.53};
   b.push(S(W,H.x,H.y,H.z,H.rx,H.ry,H.rz));eyes(b,H,1.5,.22,.13,{c:0x3b2416});b.push(Co(0xffc107,0,1.32,zf(H,0,1.32)+.12,.1,.32,false,Math.PI/2,0,0),Ss(0xe53935,0,1.27,zf(H,0,1.32)+.2,.04,.03,.03));
   b.push(To(0xc68642,0,1.0,0,.34,true,Math.PI/2,0,0));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;b.push(Ss(0x3e2723,Math.cos(a)*.34,1.06,Math.sin(a)*.34,.02,.02,.02))}
   b.push(Co(0x37474f,0,.5,-.5,.2,.3,true,-1.3,0,0));return b}},
 {id:'abla',face:1,noStyle:1,price:50,col:'#ff8fb1',col2:'#ffffff',sleeve:0xff8fb1,u:['kepce','corba','pilav'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14)],foot:()=>[S(0x6d4c41,0,.08,.06,.17,.1,.24)],
  body:()=>npcParts('abla').slice(0,-4)},
 {id:'dino',price:55,col:'#66bb6a',col2:'#ffa726',sleeve:0x66bb6a,u:['rawr','kuyruk','meteor'],
  hand:()=>[S(0x66bb6a,0,0,0,.15,.14,.15),Co(0xffffff,0,0,.15,.03,.08,false,Math.PI/2,0,0)],foot:()=>[S(0x66bb6a,0,.09,.06,.2,.12,.28),Co(0xffffff,0,.08,.3,.03,.07,false,Math.PI/2,0,0)],
  body:()=>{const G=0x66bb6a,b=[S(G,0,.6,0,.48,.52,.44),S(0xdce775,0,.56,.26,.3,.36,.2,false)],H={x:0,y:1.42,z:.06,rx:.6,ry:.52,rz:.58};
   b.push(S(G,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(G,0,1.28,.48,.4,.26,.3));eyes(b,H,1.56,.24,.15,{c:0x3b2416});b.push(Ss(0x2e7d32,-.1,1.34,.77,.03,.03,.02),Ss(0x2e7d32,.1,1.34,.77,.03,.03,.02),S(0x8d3b2a,0,1.17,.7,.2,.05,.06,false));
   for(const x of [-.14,-.05,.05,.14])b.push(Co(0xffffff,x,1.2,.72,.025,.07,false,Math.PI,0,0));
   for(let i=0;i<5;i++)b.push(Co(0xffa726,0,1.9-i*.3,-.42+(i>1?-.02*i:0)-(i===0?.05:0),.1,.2,true,-.5,0,0));b.push(Co(G,0,.45,-.6,.24,.75,true,-1.25,0,0));return b}}];
{const k=COSTUMES.findIndex(c=>c.id==='mezun');COSTUMES.splice(k,0,...NEWC)}

/* ---------- ultimates ---------- */
Object.assign(ULTS,{fener:{cd:12},duduk:{cd:14},anahtar:{cd:13},korna:{cd:10},otobus:{cd:9},sondurak:{cd:15},karpuz:{cd:12},indirim:{cd:16},bereket:{cd:18},terlikk:{cd:9},dedikodu:{cd:15},hirka:{cd:18},
  cogalt:{cd:16},kagit:{cd:14},toner:{cd:13},simit:{cd:15},dalis:{cd:7},ciglik:{cd:12},kepce:{cd:8},corba:{cd:20},pilav:{cd:15},rawr:{cd:11},kuyruk:{cd:9},meteor:{cd:14}});
const aimY=()=>cam==='fps'?P.cy:aimRef();
function nearestN(n,r){return Z.filter(q=>!q.dead&&q.rise>=1&&Math.hypot(q.x-P.x,q.z-P.z)<(r||30)).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,n)}
function healOne(){if(RD.hearts>1&&P.hp<P.max){P.hp++;showDmg(P.x,2.3,P.z,t('flHp',1),'hp')}}
const XULT={
 fener(){const y=aimY();for(const q of aliveNear(P.x,P.z,17)){if(Math.abs(angDiff(Math.atan2(q.x-P.x,q.z-P.z),y))<.6){q.stun=q.type==='boss'?1:3;damage(q,1,0,0)}}for(let i=1;i<8;i++)puff(P.x+Math.sin(y)*i*2,1.2,P.z+Math.cos(y)*i*2,0xfff59d,3,2);flashEl('flash',.3)},
 duduk(){P.fearT=4;sfx('bell');for(const q of aliveNear(P.x,P.z,14))if(q.type==='boss')q.stun=.6;ringFx(P.x,P.z,0x3c7dff,14)},
 anahtar(){P.multiT=8;showDmg(P.x,2.4,P.z,'×3','cr');puff(P.x,1.5,P.z,0xffd23c,12,4)},
 korna(){areaHit(P.x,P.z,10,1,22);for(const q of aliveNear(P.x,P.z,10))q.stun=Math.max(q.stun||0,q.type==='boss'?.3:.8);ringFx(P.x,P.z,0xffd23c,10);shake=.4;showDmg(P.x,2.6,P.z,t('zHonk'),'cr')},
 otobus(){startDash(28,12,P.dmg+4,6);sfx('boss')},
 sondurak(){const y=aimY(),px=clampA(P.x+Math.sin(y)*4),pz=clampA(P.z+Math.cos(y)*4);for(const q of aliveNear(P.x,P.z,14))if(q.type!=='boss'){q.x+=(px-q.x)*.7;q.z+=(pz-q.z)*.7}
   showDmg(px,2.5,pz,t('uSon'),'cr');later(.35,()=>{areaHit(px,pz,4.5,P.dmg+3,10);ringFx(px,pz,0xc62828,4.5);puff(px,1,pz,0xffffff,16,6);crunch(300,.3)})},
 karpuz(){const tg=nearestN(5,22);for(const q of tg)addBook(q.x,11,q.z,0,-20,0,0,P.dmg+3,2,{drop:true,col:0x2e7d32,k:[1.6,1.6,1.6],ar:2.6,ad:P.dmg+4});if(!tg.length)ringBooks(10,18,1,P.dmg+1,.8);showDmg(P.x,2.6,P.z,t('zMelon'),'cr')},
 indirim(){for(const q of aliveNear(P.x,P.z,14))damage(q,Math.max(1,Math.ceil(q.type==='boss'?q.max*.07:q.hp*.5)),q.x-P.x,q.z-P.z);showDmg(P.x,2.6,P.z,t('uIndirim'),'cr');ringFx(P.x,P.z,0x2e7d32,14)},
 bereket(){for(let i=0;i<4;i++)dropPick('jet',P.x,P.z);for(let i=0;i<3;i++)dropPick('ammo',P.x,P.z,1,4);healOne();puff(P.x,1.4,P.z,0x52d273,16,5)},
 terlikk(){const y=aimY();for(let i=0;i<9;i++){const a=y+(i-4)*.13;addBook(P.x+Math.sin(a)*.6,1.1,P.z+Math.cos(a)*.6,Math.sin(a)*24,0,Math.cos(a)*24,3,P.dmg+1,.9,{col:0xff7eb6,k:[1.1,.45,1.7]})}},
 dedikodu(){P.confT=5;showDmg(P.x,2.6,P.z,rnd(t('uGossip').split('|')),'cr');ringFx(P.x,P.z,0xab47bc,16)},
 hirka(){P.shield=4;healOne();P.ammo=P.cap;puff(P.x,1.2,P.z,0xab47bc,16,5)},
 cogalt(){P.cloneT=8;if(!clone)clone={r:makeRig(costume),x:P.x,z:P.z,face:P.face,walk:0,cd:0,throwT:0};else{clone.x=P.x;clone.z=P.z}P.multiT=5;puff(P.x,1,P.z,0xffffff,14,4);showDmg(P.x,2.6,P.z,t('zCopy'),'cr')},
 kagit(){for(let i=0;i<20;i++)later(i*.22,()=>{const tg=nearestN(8,16);const q=tg.length?rnd(tg):null;const x=q?q.x:P.x+(Math.random()-.5)*10,z=q?q.z:P.z+(Math.random()-.5)*10;addBook(x,9,z,0,-18,0,0,P.dmg+1,2,{drop:true,col:0xffffff,k:[1.4,.15,1.8],ar:1.8,ad:P.dmg+1})})},
 toner(){P.slowT=6;areaHit(P.x,P.z,9,2,8);for(let i=0;i<4;i++)puff(P.x+(Math.random()-.5)*6,.8,P.z+(Math.random()-.5)*6,0x212121,10,4);ringFx(P.x,P.z,0x212121,9)},
 simit(){healOne();P.magT=5;P.ammo=Math.min(P.cap,P.ammo+8);puff(P.x,1.4,P.z,0xc68642,14,4)},
 dalis(){startDash(40,9,P.dmg+5,5);P.inv=Math.max(P.inv,.6)},
 ciglik(){for(const q of aliveNear(P.x,P.z,10)){q.stun=q.type==='boss'?.6:2.2;damage(q,1,0,0)}ringFx(P.x,P.z,0xffc107,10);sfx('roar');shake=.3},
 kepce(){areaHit(P.x,P.z,5.5,P.dmg+3,14);ringFx(P.x,P.z,0xb0bec5,5.5);crunch(500,.3)},
 corba(){if(RD.hearts>1){P.hp=P.max;showDmg(P.x,2.3,P.z,t('flHp',P.max),'hp')}else P.shield=4;P.ammo=P.cap;puff(P.x,1.4,P.z,0xffb74d,18,5)},
 pilav(){P.slowT=8;showDmg(P.x,2.6,P.z,t('uPilav'),'cr');sfx('slow')},
 rawr(){areaHit(P.x,P.z,12,2,24);for(const q of aliveNear(P.x,P.z,6))q.stun=Math.max(q.stun||0,q.type==='boss'?.3:1);sfx('roar');shake=.5;ringFx(P.x,P.z,0x66bb6a,12)},
 kuyruk(){for(let i=0;i<3;i++)later(i*.3,()=>{areaHit(P.x,P.z,4.3,P.dmg+2,10);ringFx(P.x,P.z,0x66bb6a,4.3);P.face+=2.1})},
 meteor(){const tg=nearestN(8,24);for(let i=0;i<3;i++){const q=tg.length?tg[(Math.random()*tg.length)|0]:null,x=q?q.x:P.x+(Math.random()-.5)*12,z=q?q.z:P.z+(Math.random()-.5)*12;
   later(i*.35,()=>{addBook(x,16,z,0,-26,0,0,P.dmg+6,2,{drop:true,col:0xff7043,k:[2.2,2.2,2.2],ar:3.2,ad:P.dmg+6})})}}};

/* ---------- timers + extra update (called from update) ---------- */
function extraUpdate(dt){for(let i=LATER.length-1;i>=0;i--){const l=LATER[i];l.t-=dt;if(l.t<=0){LATER.splice(i,1);l.fn()}}
  dogUpdate(dt);modeUpdate(dt)}
