/* ===== Hero v2: organic model, painted face atlas, layered rig ===== */
const V2C={ogrenci:1};
function faceAtlas(eyeHex){const k='e'+eyeHex;if(FACEA[k])return FACEA[k];
  const ec='#'+new THREE.Color(eyeHex).getHexString(),ed='#'+new THREE.Color(shade(eyeHex,-.16)).getHexString(),el='#'+new THREE.Color(shade(eyeHex,.2)).getHexString();
  const t=canvasTex(512,160,(x)=>{x.clearRect(0,0,512,160);x.lineCap='round';x.lineJoin='round';const ink='#241626';
    // cell 0: open eye
    x.save();x.translate(64,84);
    x.fillStyle='#fff';x.beginPath();x.ellipse(0,4,40,52,0,0,Math.PI*2);x.fill();
    let g=x.createLinearGradient(0,-36,0,48);g.addColorStop(0,ed);g.addColorStop(.55,ec);g.addColorStop(1,el);x.fillStyle=g;x.beginPath();x.ellipse(2,10,30,40,0,0,Math.PI*2);x.fill();
    x.fillStyle='#1a1020';x.beginPath();x.ellipse(2,10,16,22,0,0,Math.PI*2);x.fill();
    x.fillStyle=el;x.globalAlpha=.55;x.beginPath();x.ellipse(4,32,16,9,0,0,Math.PI*2);x.fill();x.globalAlpha=1;
    x.fillStyle='#fff';x.beginPath();x.ellipse(-10,-6,11,13,-.3,0,Math.PI*2);x.fill();x.beginPath();x.arc(14,28,5,0,Math.PI*2);x.fill();
    x.strokeStyle=ink;x.lineWidth=11;x.beginPath();x.ellipse(0,6,42,52,0,Math.PI*1.08,Math.PI*1.94);x.stroke();
    x.lineWidth=6;x.beginPath();x.moveTo(36,-26);x.lineTo(48,-36);x.stroke();x.lineWidth=3.5;x.globalAlpha=.6;x.beginPath();x.ellipse(0,6,40,52,0,Math.PI*.2,Math.PI*.8);x.stroke();x.globalAlpha=1;x.restore();
    // cell 1: blink
    x.save();x.translate(192,84);x.strokeStyle=ink;x.lineWidth=10;x.beginPath();x.ellipse(0,0,38,16,0,Math.PI*.05,Math.PI*.95);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(36,4);x.lineTo(46,-6);x.stroke();x.restore();
    // cell 2: happy ^
    x.save();x.translate(320,92);x.strokeStyle=ink;x.lineWidth=12;x.beginPath();x.ellipse(0,10,34,34,0,Math.PI*1.12,Math.PI*1.88);x.stroke();x.restore();
    // cell 3: hurt >
    x.save();x.translate(448,84);x.strokeStyle=ink;x.lineWidth=11;x.beginPath();x.moveTo(-30,-26);x.lineTo(22,0);x.lineTo(-30,26);x.stroke();x.restore()});
  t.wrapS=THREE.RepeatWrapping;return FACEA[k]=t}
const FACEA={};
const mouthTex=canvasTex(512,128,(x)=>{x.lineCap='round';x.lineJoin='round';const ink='#3a1622';
  x.save();x.translate(64,58);x.strokeStyle=ink;x.lineWidth=9;x.beginPath();x.arc(0,-14,24,Math.PI*.18,Math.PI*.82);x.stroke();x.restore();
  x.save();x.translate(192,64);x.fillStyle=ink;x.beginPath();x.ellipse(0,0,20,24,0,0,Math.PI*2);x.fill();x.fillStyle='#ff7d8f';x.beginPath();x.ellipse(0,12,12,9,0,0,Math.PI*2);x.fill();x.restore();
  x.save();x.translate(320,50);x.fillStyle=ink;x.beginPath();x.moveTo(-34,0);x.quadraticCurveTo(0,62,34,0);x.closePath();x.fill();x.fillStyle='#ff7d8f';x.beginPath();x.ellipse(0,30,15,9,0,0,Math.PI*2);x.fill();x.fillStyle='#fff';x.fillRect(-22,0,44,7);x.restore();
  x.save();x.translate(448,64);x.strokeStyle=ink;x.lineWidth=8;x.beginPath();x.moveTo(-28,4);x.quadraticCurveTo(-14,-12,0,4);x.quadraticCurveTo(14,20,28,4);x.stroke();x.restore()});
function decalMat(tex,mirror){const m=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.35,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  m.map=tex.clone();m.map.needsUpdate=true;m.map.wrapS=THREE.RepeatWrapping;m.map.repeat.set(mirror?-.25:.25,1);m.map.offset.set(mirror?.25:0,0);m.userData.mir=!!mirror;return m}
function setCell(m,i){m.map.offset.x=m.userData.mir?(i+1)*.25:i*.25}
// raymarch the head SDF from the front to find a surface point + normal
function sdHit(P,x,y){let z=1.2;for(let i=0;i<120;i++){const d=sdField(P,x,y,z);if(d<.0015)break;z-=Math.max(d*.8,.002)}
  const e=.004,gx=sdField(P,x+e,y,z)-sdField(P,x-e,y,z),gy=sdField(P,x,y+e,z)-sdField(P,x,y-e,z),gz=sdField(P,x,y,z+e)-sdField(P,x,y,z-e),l=Math.hypot(gx,gy,gz)||1;
  return {p:new THREE.Vector3(x,y,z),n:new THREE.Vector3(gx/l,gy/l,gz/l)}}
function patchGeo(w,h,R){const g=new THREE.SphereGeometry(R,8,8,Math.PI/2-w/(2*R),w/R,Math.PI/2-h/(2*R),h/R);g.translate(0,0,-R);return g}
const _zv=new THREE.Vector3(0,0,1);
function onFace(obj,hit,off){obj.quaternion.setFromUnitVectors(_zv,hit.n);obj.position.copy(hit.p).addScaledVector(hit.n,off||.004)}

/* ---- part definitions (local frames) ---- */
function heroCols(cd,pal){const pm=palMap(cd,pal),C=c=>pm&&pm[c]!==undefined?pm[c]:c,L=lookOf(),hood=C(0x3b7dd8);
  return {L,hood,hoodD:shade(hood,-.1),hoodL:shade(hood,.08),pants:C(0x2f4f8f),shoe:C(0xd32f2f),bag:C(0x8a5a2b),bagD:shade(C(0x8a5a2b),-.1),strap:C(0x6d4520),skin:L.skin,hair:L.hair,hairL:shade(L.hair,.12),eye:L.eye}}
function heroLeg(K,s){const W=0xffffff;return [
  Cp(K.pants,0,.02,0,0,-.33,.005,.13,.108,{k:.02}),Cp(shade(K.pants,-.1),0,-.3,.005,0,-.37,.01,.112,.104,{op:'paint'}),
  Cp(W,0,-.36,.01,0,-.44,.02,.082,.08,{k:.02}),
  Rb(K.shoe,0,-.485,.06,.112,.075,.185,.072,{k:.03}),Rb(W,0,-.545,.06,.124,.03,.198,.028,{k:.012}),
  E(W,0,-.5,.2,.1,.068,.07,{op:'paint'}),E(W,0,-.47,-.1,.06,.06,.04,{op:'paint'}),
  Rb(W,0,-.425,.03,.06,.012,.012,.006,{op:'paint'}),Rb(W,0,-.432,.075,.06,.012,.012,.006,{op:'paint'}),Rb(W,0,-.445,.118,.055,.012,.012,.006,{op:'paint'}),
  E(shade(K.shoe,-.15),s*.1,-.48,.04,.03,.045,.08,{op:'paint'})]}
function heroTorso(K){const W=0xffffff,P=[
  E(K.pants,0,.06,0,.27,.17,.22,{k:.04}),
  E(K.hood,0,.3,0,.32,.28,.255,{k:.06}),E(K.hood,0,.42,0,.34,.14,.24,{k:.08}),
  E(K.hoodD,0,.08,0,.305,.055,.245,{k:.015}),
  Rb(K.hoodL,0,.18,.2,.16,.08,.04,.035,{k:.035}),Rb(shade(K.hood,-.2),0,.215,.24,.17,.012,.03,0,{op:'paint'}),
  Cp(K.skin,0,.42,0,0,.58,.01,.085,.08,{k:.03}),
  Tr(K.hood,0,.5,-.03,.15,.06,{rot:[.45,0,0],k:.03}),E(K.hood,0,.46,-.16,.2,.12,.1,{k:.05}),E(K.hoodD,0,.44,-.2,.12,.07,.06,{op:'paint'}),
  Cp(0xe9eef4,-.06,.48,.21,-.07,.35,.25,.011,.011,{k:.01}),Cp(0xe9eef4,.06,.48,.21,.07,.35,.25,.011,.011,{k:.01})];
  for(const s of [-1,1])P.push(Cp(K.strap,s*.19,.5,.08,s*.2,.17,.21,.034,.034,{k:.015}),Cp(K.strap,s*.19,.5,.08,s*.18,.47,-.17,.034,.034,{k:.015}),
    Cp(K.hoodD,s*.09,.5,.17,s*.31,.36,.06,.011,.011,{op:'paint'}));
  return P}
function heroArmU(K,s){return [Cp(K.hood,0,.03,0,0,-.17,.01,.1,.092,{k:.03}),E(K.hood,0,-.17,.01,.09,.09,.09,{k:.03}),Cp(K.hoodD,0,-.04,-.085,0,-.16,-.075,.006,.006,{op:'paint'})]}
function heroArmL(K,s){return [Cp(K.hood,0,0,0,0,-.1,.01,.088,.084,{k:.03}),Cp(K.hoodD,0,-.095,.01,0,-.135,.015,.082,.079,{k:.012}),
  E(K.skin,0,-.205,.022,.074,.085,.066,{k:.03}),E(K.skin,0,-.26,.03,.06,.04,.055,{k:.03}),E(K.skin,-s*.05,-.18,.07,.03,.045,.03,{k:.025}),
  Cp(shade(K.skin,-.07),-.025,-.27,.07,-.025,-.24,.07,.004,.004,{op:'paint'}),Cp(shade(K.skin,-.07),.0,-.275,.072,.0,-.245,.072,.004,.004,{op:'paint'}),Cp(shade(K.skin,-.07),.025,-.27,.07,.025,-.24,.07,.004,.004,{op:'paint'})]}
function heroHead(K,style){const sk=K.skin,h=K.hair,P=[
  E(sk,0,.38,0,.46,.4,.42,{k:.04}),E(sk,-.19,.24,.2,.2,.17,.18,{k:.09}),E(sk,.19,.24,.2,.2,.17,.18,{k:.09}),E(sk,0,.18,.13,.24,.15,.22,{k:.09}),
  E(sk,-.45,.32,0,.065,.095,.07,{k:.03}),E(sk,.45,.32,0,.065,.095,.07,{k:.03}),E(sk,0,.25,.4,.03,.024,.03,{k:.03}),
  E(0xff9aa2,-.25,.21,.33,.085,.045,.06,{op:'paint'}),E(0xff9aa2,.25,.21,.33,.085,.045,.06,{op:'paint'}),
  E(0x000000,0,.38,0,.5,.44,.47,{op:'occ'})];
  const cap=E(h,0,.43,-.02,.5,.45,.47,{clip:[0,-.5,.87,.07],k:.012});
  if(style===1){P.push(Object.assign(cap,{rx:.49,ry:.44,rz:.46}));for(let i=0;i<22;i++){const a=i*2.39996,yy=.2+((i*.618)%1)*.6,r=.5*Math.sqrt(1-((yy-.43)/.5)**2)+.02;const z=Math.sin(a)*r-.04;if(z>.2&&yy<.62)continue;P.push(E(h,Math.cos(a)*r,yy,z,.12,.12,.12,{k:.07}))}
    for(let i=0;i<5;i++)P.push(E(h,-.3+i*.15,.62-Math.abs(i-2)*.03,.33-Math.abs(i-2)*.03,.1,.09,.09,{k:.06}))}
  else{P.push(cap);
    if(style===2){for(const s of [-1,1])P.push(Cp(h,s*.12,.72,.3,s*.36,.55,.3,.06,.04,{k:.03}))}
    else{const B=[[-.3,.04],[-.13,.0],[.05,-.02],[.22,.03]];for(const b of B)P.push(Cp(h,b[0]*.8,.7,.28,b[0]+b[1]*2,.5,.42,.075,.022,{k:.015}));
      for(const s of [-1,1])P.push(Cp(h,s*.42,.52,.12,s*.45,.27,.19,.075,.028,{k:.02}))}
    if(style===3){P.push(E(h,0,.16,-.24,.41,.36,.2,{k:.08}));for(const s of [-1,1])P.push(Cp(h,s*.4,.48,.16,s*.36,.02,.06,.09,.07,{k:.04}))}
    if(style!==3)for(let i=0;i<6;i++){const a=-2.1+i*.84,x=Math.sin(a)*.4,z=Math.cos(a)*-.38;P.push(Cp(K.hair,x*.7,.62,z*.7-.04,x*1.06,.32-Math.abs(i-2.5)*.02,z*1.07-.04,.09,.035,{k:.03}))}}
  return P}
function heroHairBit(K,style){if(style===0)return [Cp(K.hair,0,0,0,.05,.13,-.02,.035,.016,{k:.02}),Cp(K.hair,.05,.13,-.02,-.01,.2,.03,.016,.006,{k:.01})];
  if(style===2)return [E(K.hair,0,.12,0,.16,.15,.15,{k:.02}),Tr(0xe84a5f,0,0,0,.1,.035,{k:.01}),E(K.hairL,-.05,.18,.08,.06,.03,.04,{op:'paint'})];
  if(style===3)return [Cp(K.hair,0,0,0,0,-.22,-.04,.14,.05,{k:.04})];
  return null}
function heroBag(K){const P=[Rb(K.bag,0,-.22,-.1,.25,.24,.12,.095,{k:.03}),E(K.bag,0,-.03,-.1,.235,.08,.115,{k:.05}),
  Rb(K.bagD,0,-.29,-.215,.17,.1,.045,.045,{k:.02}),E(K.bagD,-.255,-.26,-.09,.04,.09,.075,{k:.02}),E(K.bagD,.255,-.26,-.09,.04,.09,.075,{k:.02}),
  Tr(0xd9dee3,0,-.14,-.1,.245,.011,{rot:[Math.PI/2,0,0],op:'paint'}),Rb(0xd9dee3,0,-.195,-.262,.15,.008,.03,0,{op:'paint'}),E(0xcfd8dc,.12,-.2,-.272,.018,.036,.012,{k:.006}),
  E(0xe84a5f,-.12,-.08,-.22,.05,.05,.04,{op:'paint'}),E(0xffffff,-.12,-.08,-.22,.025,.025,.05,{op:'paint'}),
  E(0xffd23c,.12,-.06,-.22,.055,.03,.05,{op:'paint',rot:[0,0,.6]}),E(0xffd23c,.12,-.06,-.22,.055,.03,.05,{op:'paint',rot:[0,0,-.6]}),E(0xffd23c,.12,-.06,-.22,.022,.06,.05,{op:'paint'}),
  E(0x3c7dff,.07,-.31,-.26,.025,.025,.04,{op:'paint'}),E(0x3c7dff,.105,-.31,-.26,.025,.025,.04,{op:'paint'}),E(0x3c7dff,.088,-.335,-.26,.026,.02,.04,{op:'paint'}),
  Rb(0x3c7dff,-.1,.05,-.1,.035,.11,.085,.012,{rot:[0,0,.16],k:.006}),Rb(0xe84a5f,-.02,.07,-.11,.03,.12,.08,.012,{k:.006}),Rb(0xffbf3c,.07,.04,-.1,.036,.1,.085,.012,{rot:[0,0,-.22],k:.006}),
  E(0xfff6e0,-.02,.07,-.03,.022,.11,.01,{op:'paint'}),
  Tr(K.strap,0,.03,-.13,.055,.013,{rot:[Math.PI/2,0,0],k:.01})];return P}
const HEROC={};let SPRAYG=null;
function heroGeo(id,pal){const cd=costumeDef(id),L=lookOf(),key=id+'|'+(pal||'')+'|'+lookKey();if(HEROC[key])return HEROC[key];
  const K=heroCols(cd,pal),st=L.style|0,T=.017;
  const hp=heroHead(K,st),G={key,K,style:st,headP:sdPrep(hp.map(p=>p)),
    legL:sdPart(heroLeg(K,-1),[-.17,-.6,-.17],[.17,.07,.3],.022,T),legR:sdPart(heroLeg(K,1),[-.17,-.6,-.17],[.17,.07,.3],.022,T),
    torso:sdPart(heroTorso(K),[-.42,-.13,-.34],[.42,.64,.34],.026,T,{ao:.6}),
    armL:sdPart(heroArmU(K,-1),[-.13,-.28,-.12],[.13,.15,.13],.021,T),armR:sdPart(heroArmU(K,1),[-.13,-.28,-.12],[.13,.15,.13],.021,T),foreL:sdPart(heroArmL(K,-1),[-.12,-.33,-.11],[.12,.06,.14],.017,T),foreR:sdPart(heroArmL(K,1),[-.12,-.33,-.11],[.12,.06,.14],.017,T),
    head:sdPart(hp,[-.56,-.12,-.56],[.56,.86,.56],.024,st===1?.011:T,{ao:.3}),bag:sdPart(heroBag(K),[-.33,-.5,-.34],[.33,.2,.06],.021,T)};
  const hb=heroHairBit(K,st);if(hb)G.bit=sdPart(hb,st===3?[-.22,-.32,-.25]:[-.2,-.06,-.2],st===3?[.22,.18,.18]:[.2,.3,.2],.016,T);
  G.brow=build([S(K.hair,0,0,0,.075,.022,.02,false)],0);G.book=build([B(0x3c7dff,0,0,0,.26,.07,.2),B(0xfff6e0,.012,0,0,.25,.05,.18,false)],.012);
  // face anchor points from the head SDF
  G.eyeL=sdHit(G.headP,-.19,.31);G.eyeR=sdHit(G.headP,.19,.31);G.mouth=sdHit(G.headP,0,.16);G.browL=sdHit(G.headP,-.19,.475);G.browR=sdHit(G.headP,.19,.475);
  return HEROC[key]=G}
function makeRigV2(id,pal){const G=heroGeo(id,pal),M=CHAR,root=new THREE.Group(),hips=new THREE.Group(),torso=new THREE.Group(),head=new THREE.Group();
  root.add(hips);hips.position.y=.6;hips.add(torso);
  const pv=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);par.add(g);return g};
  const legL=pv(hips,-.14,0,0),legR=pv(hips,.14,0,0);legL.add(partMesh(G.legL,M));legR.add(partMesh(G.legR,M));
  torso.add(partMesh(G.torso,M));
  const bag=pv(torso,0,.45,-.22);bag.add(partMesh(G.bag,M));
  const armL=pv(torso,-.31,.4,0),armR=pv(torso,.31,.4,0);armL.add(partMesh(G.armL,M));armR.add(partMesh(G.armR,M));const elL=pv(armL,0,-.17,.01),elR=pv(armR,0,-.17,.01);elL.add(partMesh(G.foreL,M));elR.add(partMesh(G.foreR,M));
  torso.add(head);head.position.set(0,.55,0);head.add(partMesh(G.head,M));
  let bit=null;if(G.bit){bit=pv(head,0,0,0);if(G.style===0)bit.position.set(.02,.79,.02);else if(G.style===2)bit.position.set(0,.7,-.2);else bit.position.set(0,.3,-.33);bit.add(partMesh(G.bit,M))}
  const eT=faceAtlas(G.K.eye),eL=decalMat(eT,false),eR=decalMat(eT,true),mo=decalMat(mouthTex,false);
  const eyeL=new THREE.Mesh(patchGeo(.235,.29,.5),eL),eyeR=new THREE.Mesh(patchGeo(.235,.29,.5),eR),mouth=new THREE.Mesh(patchGeo(.12,.07,.45),mo);
  onFace(eyeL,G.eyeL);onFace(eyeR,G.eyeR);onFace(mouth,G.mouth);head.add(eyeL,eyeR,mouth);
  const bm=new THREE.Mesh(G.brow.f,CHAR),bm2=new THREE.Mesh(G.brow.f,CHAR),browL=new THREE.Group(),browR=new THREE.Group();browL.add(bm);browR.add(bm2);onFace(browL,G.browL,.012);onFace(browR,G.browR,.012);head.add(browL,browR);
  if(!SPRAYG)SPRAYG=sdPart([Cp(0xe9f7ff,0,0,0,0,.2,0,.05,.05,{k:.01}),Rb(0x2ec4b6,0,.08,0,.055,.05,.055,.02,{op:'paint'}),Cp(0xffffff,0,.2,0,0,.26,0,.025,.025,{k:.01}),Rb(0xe84a5f,0,.28,.02,.025,.02,.035,.01,{k:.005})],[-.08,-.05,-.08],[.08,.33,.1],.01,.008);
  const spray=partMesh(SPRAYG,CHAR);spray.position.set(0,-.2,.08);spray.rotation.x=-1.4;spray.visible=false;elR.add(spray);
  const book=new THREE.Mesh(G.book.f,CHAR);if(G.book.l)book.add(new THREE.Mesh(G.book.l,OUT));book.position.set(0,-.2,.06);book.rotation.set(.3,0,1.2);elR.add(book);book.visible=false;
  scene.add(root);
  const rest=[[elL,elL.position.clone()],[elR,elR.position.clone()],[armL,armL.position.clone()],[armR,armR.position.clone()],[legL,legL.position.clone()],[legR,legR.position.clone()],[head,head.position.clone()],[bag,bag.position.clone()]];
  const r={v2:1,rest,spray,elL,elR,root,body:hips,hips,torso,head,legL,legR,armL,armR,bag,bit,eyeL,eyeR,mouth,browL,browR,book,eL,eR,mo,bq:{L:browL.quaternion.clone(),R:browR.quaternion.clone()},bp:{L:browL.position.clone(),R:browR.position.clone()},
    hL:armL,hR:armR,fL:legL,fR:legR,
    st:{t:-1,f:0,px:0,pz:0,sp:0,ph:0,lean:0,roll:0,bag:{x:0,v:0},bagR:{x:0,v:0},hair:{x:0,v:0},hairZ:{x:0,v:0},blink:2,blT:0,hurt:0,ult:0,dd:0,hp:-1,lastVy:0,init:0,pw:0}};
  gfxCast(root);return r}
function gfxCast(o){const on=!!gq().dyn;o.traverse(m=>{if(m.isMesh&&m.material!==OUT&&m.material!==OUTV&&!m.material.transparent)m.castShadow=on})}
function sprg(s,tg,k,d,dt){s.v+=(tg-s.x)*k*dt;s.v*=Math.exp(-d*dt);s.x+=s.v*dt;return s.x}
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
function poseRigV2(r,x,z,face,walk,mag,throwT,dead,opt){const S_=r.st;if(r.rest)for(const p of r.rest)p[0].position.copy(p[1]);opt=opt||{};let dt=S_.t<0?.016:Math.min(.05,Math.max(0,time-S_.t));S_.t=time;
  if(!S_.init){S_.init=1;S_.px=x;S_.pz=z;S_.f=face}
  const mx=x-S_.px,mz=z-S_.pz,dist=Math.hypot(mx,mz);S_.px=x;S_.pz=z;
  const v=dt>0?Math.min(dist/dt,12):0;S_.sp+=(Math.min(v/6.6,1.3)-S_.sp)*Math.min(1,dt*10);const m=S_.sp,rb=ease((m-.04)/.45);
  if(dist<1.5)S_.ph+=dist/.62*Math.PI;else S_.ph+=dt*8;
  // facing with smooth turn + bank
  const pf=S_.f;S_.f=lerpAngle(S_.f,face,1-Math.exp(-dt*16));const turn=dt>0?angDiff(S_.f,pf)/dt:0;S_.roll+=(Math.max(-.22,Math.min(.22,-turn*.05*(.3+m)))-S_.roll)*Math.min(1,dt*8);
  // events
  if(opt.hp!==undefined){if(S_.hp>=0&&opt.hp<S_.hp)S_.hurtEnd=time+.42;S_.hp=opt.hp}
  if(opt.ultEv){S_.ultEnd=time+.95}
  S_.hurt=Math.max(0,Math.min(.42,(S_.hurtEnd||0)-time));S_.ult=Math.max(0,Math.min(.95,(S_.ultEnd||0)-time));S_.dd=dead?Math.min(1,S_.dd+dt*1.8):Math.max(0,S_.dd-dt*4);
  const ph=S_.ph,sn=Math.sin(ph),cs=Math.cos(ph),br=Math.sin(time*2.3),hu=S_.hurt/.42,ul=S_.ult>0?1-S_.ult/.95:0,ulOn=S_.ult>0,win=!!opt.win,wave=!!opt.wave;
  if(throwT>(S_.lastTT===undefined?0:S_.lastTT)+.04&&throwT>.2){const iv=S_.th0!==undefined?time-S_.th0:9;S_.thL=Math.max(.16,Math.min(.28,iv*.9));S_.thA=iv<.4?.55:1;S_.th0=time}S_.lastTT=throwT;
  let th=S_.th0!==undefined?(time-S_.th0)/(S_.thL||.28):-1;if(th>1||th<0)th=-1;const tA=S_.thA||1;
  // root
  let ry=0;if(ulOn)ry=ease(ul/.7)*Math.PI*2;
  let jump=0;if(ulOn)jump=Math.sin(Math.min(1,ul/.6)*Math.PI)*.55;if(win)jump=Math.max(0,Math.sin(time*7))*.3;
  if(opt.ex==='happy'&&!rb)jump+=Math.max(0,Math.sin(time*6))*.06;if(opt.ex==='scared')ry+=Math.sin(time*40)*.02;
  r.root.position.set(x,jump,z);r.root.rotation.set(0,S_.f+ry,0);
  // lean: run forward, throw rock, hurt back
  let lean=.2*rb,sq=1;
  if(th>=0){const k=tA;if(th<.35){const a=ease(th/.35);lean+=-.14*a*k;sq=1-.06*a*k}else{const a=ease((th-.35)/.3),b=ease((th-.65)/.35);lean+=(-.14+.4*a-.12*b)*k;sq=1+(-.06+.1*a-.04*b)*k}}
  if(hu>0)lean-=.35*Math.sin(hu*Math.PI);
  S_.lean+=(lean-S_.lean)*Math.min(1,dt*(th>=0?30:12));
  const bob=Math.abs(cs)*.05*rb+br*.006*(1-rb);
  r.hips.position.y=.6+bob-(1-sq)*.3;r.hips.rotation.set(S_.lean,0,S_.roll+sn*.04*rb);r.hips.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
  // legs
  const la=sn*.78*rb;r.legL.rotation.set(la,0,-.03);r.legR.rotation.set(-la,0,.03);
  // torso twist + breathing
  let tw=sn*.12*rb;if(th>=0){tw+=(th<.35?.45*ease(th/.35):.45-.85*ease((th-.35)/.4)+.4*ease((th-.75)/.25))*tA}
  r.torso.rotation.set(0,tw,0);r.torso.scale.set(1,1+br*.012*(1-rb),1);
  // arms
  let aL=-sn*.75*rb+br*.03,aR=sn*.75*rb-br*.03,zL=-.16-.1*rb,zR=.16+.1*rb;
  r.book.visible=false;
  if(th>=0){const pk=.4+2.1*tA;if(th<.35){const a=ease(th/.35);aR=aR*(1-a)+pk*a;zR=.16+.1*a;aL=aL*(1-a)-1.1*tA*a}else{const a=ease((th-.35)/.28),b=ease((th-.63)/.37);aR=pk-(pk+1.1)*a+(.6+aR*.4)*b;aL=-1.1*tA+(1.1*tA+.2)*a;zR=.26-.1*a}r.book.visible=th<.42}
  if(hu>0){const k=Math.sin(hu*Math.PI);aL=aL*(1-k)-.9*k;aR=aR*(1-k)-.9*k;zL-=.5*k;zR+=.5*k}
  if(ulOn||win){const k=ulOn?Math.min(1,ul*4):1;aL=aL*(1-k)+2.9*k;zL=zL*(1-k)-.35*k;aR=aR*(1-k)+(win?3.0+Math.sin(time*14)*.15:2.9)*k;zR=zR*(1-k)+.35*k}
  let eL=-.3-.85*rb,eR=-.3-.85*rb;
  if(wave&&!ulOn&&th<0&&hu<=0){const g=Math.sin(time*5);aR=-.35+g*.08;zR=.22;eR=-1.35+g*.15}
  if(r.spray){r.spray.visible=!!opt.spray;if(opt.spray){aR=-1.45+Math.sin(time*30)*.05;zR=.05}}
  if(th>=0){eR=th<.35?-.3-1.2*ease(th/.35):-1.5+1.35*ease((th-.35)/.25)-.25*ease((th-.6)/.4)}
  if(hu>0){const k=Math.sin(hu*Math.PI);eL=eL*(1-k)-.6*k;eR=eR*(1-k)-.6*k}
  if(ulOn||win){eL=-.2;eR=-.2}
  r.armL.rotation.set(aL,0,zL);r.armR.rotation.set(aR,0,zR);if(r.elL){r.elL.rotation.set(eL,0,0);r.elR.rotation.set(opt.spray?-.2:eR,0,0)}
  // head: counter-lean, idle look-around
  const look=(1-rb)*(th<0?1:0)*Math.sin(time*.43)*Math.sin(time*.17)*.5;
  r.head.rotation.set(-S_.lean*.55+(hu>0?.2*Math.sin(hu*Math.PI):0)+br*.02,look-tw*.6,-S_.roll*.5+(hu>0?Math.sin(time*40)*.06*hu:0));
  // secondary: bag & hair springs
  const vy=(r.hips.position.y-S_.lastVy)/Math.max(dt,1e-3);S_.lastVy=r.hips.position.y;
  sprg(S_.bag,-S_.lean*.7+Math.max(-.4,Math.min(.4,-vy*.06))-m*.12,120,9,dt);sprg(S_.bagR,-S_.roll*.8+sn*.05*rb,90,8,dt);
  r.bag.rotation.set(S_.bag.x,0,S_.bagR.x);
  if(r.bit){sprg(S_.hair,-S_.lean*.9-m*.35+Math.max(-.6,Math.min(.6,-vy*.12)),70,6,dt);sprg(S_.hairZ,-S_.roll*1.5,60,6,dt);r.bit.rotation.set(S_.hair.x,0,S_.hairZ.x)}
  // face
  S_.blink-=dt;if(S_.blink<0){S_.blT=.13;S_.blink=2+Math.random()*3.5}S_.blT-=dt;
  let ec=S_.blT>0?1:0,mc=0,bA=0,bY=0;
  if(th>=0&&th<.75){mc=1;bA=.35}
  if(hu>0){ec=3;mc=3;bA=-.4;bY=.01}
  if(ulOn||win){ec=2;mc=2;bY=.02}
  if(wave&&!ulOn&&!hu)mc=2;
  const ex=opt.ex;if(ex==='happy'){ec=S_.blT>0?1:2;mc=2;bY=.02}else if(ex==='surprised'){ec=0;mc=1;bY=.03;bA=-.15}else if(ex==='scared'){ec=0;mc=3;bA=-.45;bY=.015}else if(ex==='sad'){ec=1;mc=3;bA=-.5}else if(ex==='angry'){bA=.45;bY=-.01}
  if(opt.talk){const o=Math.sin(time*17)>0;mc=o?(mc===2?2:1):(mc===2?0:0)}
  if(S_.dd>.3){ec=3;mc=3}
  setCell(r.eL,ec);setCell(r.eR,ec);setCell(r.mo,mc);
  for(const s of ['L','R']){const b=s==='L'?r.browL:r.browR;b.position.copy(r.bp[s]);b.position.y+=bY;b.quaternion.copy(r.bq[s]);b.rotateZ((s==='L'?-1:1)*bA)}
  // defeat: flop backwards
  if(S_.dd>0){const d=ease(S_.dd);r.hips.rotation.x-=d*1.45;r.hips.position.y-=d*.18;r.root.position.y+=Math.sin(d*Math.PI)*.15;r.armL.rotation.set(1.2*d+aL*(1-d),0,-1.1*d+zL*(1-d));r.armR.rotation.set(1.2*d+aR*(1-d),0,1.1*d+zR*(1-d));r.legL.rotation.x=-.5*d;r.legR.rotation.x=-.2*d}
}
