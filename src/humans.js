/* ===== Cured bosses: human NPCs (same rig as the hero) ===== */
const HUMS={
  bekci:{skin:0xf0c49a,hair:0xb8b8b8,eye:0x3b2416,shirt:0x2f3e5c,pants:0x26324a,shoe:0x1f1b24,hat:'guard',hatC:0x26324a,must:0xc9c9c9,belly:1,belt:0x1d1b22,keys:1},
  sofor:{skin:0xe8b98f,hair:0x2b2220,eye:0x3b2416,shirt:0x9cc4e4,pants:0x3d4452,shoe:0x1f1b24,hat:'driver',hatC:0xf4f1ea,must:0x2b2220,tie:0x283a6b,belly:.6},
  pazarci:{skin:0xd9a074,hair:0x3a2a20,eye:0x3b2416,shirt:0xc0392b,pants:0x5d4a3a,shoe:0x4e342e,hat:'kasket',hatC:0x6d5440,must:0x3a2a20,apron:0x3f9a54,belly:.8,check:1},
  nazmiye:{skin:0xf2c9a8,hair:0x8a7a70,eye:0x4a3426,shirt:0x8e3b46,pants:0x6a4a3a,shoe:0xe86a8a,hat:'scarf',hatC:0x8e5cc4,glasses:1,skirt:1,belly:.9}};
const HUMG={},HUMP={};
function humGeo(k){if(HUMG[k])return HUMG[k];const H=HUMS[k],T=.017,sk=H.skin,sd=shade(H.shirt,-.12),W=0xffffff;
  const leg=s=>{const L=[Cp(H.pants,0,.02,0,0,-.37,.005,.125,.105,{k:.02}),Rb(H.shoe,0,-.49,.05,.11,.07,.17,.06,{k:.03}),Rb(shade(H.shoe,-.15),0,-.545,.05,.12,.025,.18,.02,{k:.01})];
    if(k==='nazmiye')L.splice(1,2,Rb(H.shoe,0,-.5,.06,.12,.04,.18,.03,{k:.02}),Cp(sk,0,-.4,.02,0,-.46,.04,.075,.07,{k:.03}),Rb(W,0,-.47,.11,.1,.02,.05,.01,{op:'paint'}));return L};
  const tor=[E(H.pants,0,.06,0,.28,.17,.23,{k:.04}),E(H.shirt,0,.32,0,.34,.31,.27,{k:.07}),E(H.shirt,0,.46,0,.37,.15,.26,{k:.09}),Cp(sk,0,.46,0,0,.62,.01,.09,.085,{k:.03})];
  if(H.belly)tor.push(E(H.shirt,0,.24,.1,.29*H.belly+.05,.22,.22,{k:.1}));
  if(H.belt)tor.push(Tr(H.belt,0,.1,.02,.28,.035,{k:.015}),Rb(0xffc93c,0,.1,.29,.04,.03,.012,.005,{k:.004}));
  if(H.keys)tor.push(Tr(0xffc93c,.24,.04,.18,.04,.008,{rot:[Math.PI/2,0,0],k:.005}),Rb(0xd7a62a,.25,-.02,.2,.012,.035,.004,.003,{k:.003}),Rb(0xd7a62a,.22,-.01,.21,.012,.03,.004,.003,{k:.003}));
  if(k==='bekci')tor.push(Rb(0xffc93c,-.15,.42,.27,.045,.05,.01,.01,{k:.006}),Rb(sd,.15,.36,.265,.07,.05,.01,.01,{op:'paint'}),Rb(sd,-.15,.36,.265,.07,.05,.01,.01,{op:'paint'}),Cp(0xd9e2ef,-.25,.5,.18,-.12,.5,.24,.012,.012,{op:'paint'}));
  if(H.tie)tor.push(Cp(H.tie,0,.52,.24,0,.24,.3,.035,.05,{k:.01}),Rb(W,-.06,.53,.22,.05,.03,.02,.01,{rot:[0,0,.6],k:.01}),Rb(W,.06,.53,.22,.05,.03,.02,.01,{rot:[0,0,-.6],k:.01}),Rb(0xffffff,.15,.36,.265,.06,.02,.01,0,{op:'paint'}));
  if(H.apron)tor.push(Rb(H.apron,0,.18,.17,.25,.3,.08,.07,{k:.03}),Rb(shade(H.apron,-.15),0,.12,.25,.12,.06,.02,.02,{op:'paint'}),Cp(H.apron,-.18,.48,.1,-.1,.35,.24,.02,.02,{k:.01}),Cp(H.apron,.18,.48,.1,.1,.35,.24,.02,.02,{k:.01}));
  if(H.check)for(let i=-3;i<=3;i++)tor.push(Rb(shade(H.shirt,-.18),i*.1,.35,0,.015,.3,.3,0,{op:'paint'}),Rb(shade(H.shirt,-.18),0,.2+i*.07,0,.4,.012,.3,0,{op:'paint'}));
  if(H.skirt)tor.push(Cp(0x6a4a3a,0,.1,0,0,-.3,0,.3,.36,{k:.06}),Rb(shade(H.shirt,.1),0,.3,.24,.03,.2,.04,.01,{op:'paint'}),E(shade(H.shirt,.18),-.1,.15,.25,.03,.03,.03,{op:'paint'}),E(shade(H.shirt,.18),.1,.15,.25,.03,.03,.03,{op:'paint'}));
  const arm=s=>[Cp(H.shirt,0,.03,0,0,-.17,.01,.105,.095,{k:.03}),E(H.shirt,0,-.17,.01,.093,.093,.093,{k:.03})];
  const fore=s=>(k==='sofor'?[Cp(sk,0,0,0,0,-.12,.01,.088,.084,{k:.03})]:[Cp(H.shirt,0,0,0,0,-.09,.01,.092,.088,{k:.03}),Cp(sd,0,-.09,.01,0,-.13,.015,.086,.082,{k:.012})]).concat([E(sk,0,-.205,.022,.078,.088,.07,{k:.03}),E(sk,0,-.26,.03,.064,.042,.058,{k:.03}),E(sk,-s*.052,-.18,.072,.032,.046,.032,{k:.025})]);
  const hd=[E(sk,0,.36,0,.42,.37,.39,{k:.04}),E(sk,-.17,.22,.18,.18,.15,.16,{k:.09}),E(sk,.17,.22,.18,.18,.15,.16,{k:.09}),E(sk,0,.16,.12,.23,.15,.21,{k:.09}),E(sk,-.41,.3,0,.065,.09,.07,{k:.03}),E(sk,.41,.3,0,.065,.09,.07,{k:.03}),E(sk,0,.25,.38,.05,.042,.045,{k:.03}),
    E(0xff9aa2,-.23,.2,.31,.08,.04,.05,{op:'paint'}),E(0xff9aa2,.23,.2,.31,.08,.04,.05,{op:'paint'}),E(0,0,.36,0,.46,.41,.44,{op:'occ'})];
  if(H.hat!=='scarf')hd.push(E(H.hair,0,.38,-.06,.43,.36,.4,{clip:[0,-.3,.95,-.12],k:.02}),Cp(H.hair,-.38,.42,.05,-.41,.26,.12,.06,.03,{k:.02}),Cp(H.hair,.38,.42,.05,.41,.26,.12,.06,.03,{k:.02}));
  if(H.must)hd.push(Cp(H.must,-.13,.15,.36,0,.19,.4,.05,.035,{k:.02}),Cp(H.must,.13,.15,.36,0,.19,.4,.05,.035,{k:.02}));
  if(H.hat==='guard')hd.push(Cp(H.hatC,0,.6,-.02,0,.78,-.04,.4,.38,{k:.02}),Rb(0x161420,0,.6,.3,.3,.025,.16,.02,{rot:[-.25,0,0],k:.01}),Rb(0xffc93c,0,.69,.38,.06,.05,.012,.01,{k:.004}),Tr(0x161420,0,.6,-.02,.39,.025,{k:.01}));
  if(H.hat==='driver')hd.push(Cp(H.hatC,0,.62,-.02,0,.76,-.03,.41,.42,{k:.02}),Tr(0x1b1e2a,0,.6,-.02,.4,.035,{k:.01}),Rb(0x1b1e2a,0,.6,.32,.28,.022,.14,.02,{rot:[-.2,0,0],k:.01}),Rb(0xffc93c,0,.66,.4,.07,.035,.012,.01,{k:.004}));
  if(H.hat==='kasket')hd.push(E(H.hatC,0,.62,0,.44,.2,.44,{k:.03}),Rb(shade(H.hatC,-.1),0,.58,.38,.26,.025,.12,.02,{rot:[-.15,0,0],k:.02}),E(0x3a2a20,0,.79,.02,.035,.02,.035,{k:.01}));
  if(H.hat==='scarf'){hd.push(E(H.hatC,0,.42,-.06,.49,.45,.47,{clip:[0,-.2,.98,.08],k:.03}),E(H.hatC,0,.1,-.12,.4,.3,.3,{k:.1}),Cp(H.hatC,.15,.05,.3,.25,-.15,.25,.06,.04,{k:.04}));
    for(let i=0;i<30;i++){const a=i*2.39996,y=.15+((i*.618)%1)*.7,x=Math.cos(a)*.5,z=Math.sin(a)*.5-.06;if(-.2*y+.98*z>-.02)continue;hd.push(E(i%2?0xffd23c:0xffffff,x,y,z,.04,.04,.04,{op:'paint'}))}}
  HUMP[k]={H,leg,tor,arm,fore,hd:hd.slice()};
  const hp=sdPrep(hd.map(p=>p));
  const G={k,H,legL:sdPart(leg(-1),[-.17,-.6,-.17],[.17,.07,.28],.022,T),legR:sdPart(leg(1),[-.17,-.6,-.17],[.17,.07,.28],.022,T),
    torso:sdPart(tor,[-.45,-.45,-.36],[.45,.68,.4],.026,T,{ao:.6}),armL:sdPart(arm(-1),[-.14,-.28,-.13],[.14,.15,.14],.022,T),armR:sdPart(arm(1),[-.14,-.28,-.13],[.14,.15,.14],.022,T),foreL:sdPart(fore(-1),[-.12,-.33,-.12],[.12,.06,.15],.018,T),foreR:sdPart(fore(1),[-.12,-.33,-.12],[.12,.06,.15],.018,T),
    head:sdPart(hd,[-.58,-.15,-.58],[.58,.9,.58],.024,T,{ao:.3}),brow:build([S(H.must||H.hair,0,0,0,.075,.025,.02,false)],0)};
  G.eyeL=sdHit(hp,-.16,.31);G.eyeR=sdHit(hp,.16,.31);G.mouth=sdHit(hp,0,.1);G.browL=sdHit(hp,-.17,.44);G.browR=sdHit(hp,.17,.44);
  if(H.glasses){G.eyeL.p.z+=.02;G.eyeR.p.z+=.02}
  return HUMG[k]=G}
function makeHuman(k){const G=humGeo(k),M=CHAR,root=new THREE.Group(),hips=new THREE.Group(),torso=new THREE.Group(),head=new THREE.Group();root.add(hips);hips.position.y=.6;hips.add(torso);
  const pv=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);par.add(g);return g};
  const legL=pv(hips,-.14,0,0),legR=pv(hips,.14,0,0);legL.add(partMesh(G.legL,M));legR.add(partMesh(G.legR,M));torso.add(partMesh(G.torso,M));
  const armL=pv(torso,-.33,.42,0),armR=pv(torso,.33,.42,0);armL.add(partMesh(G.armL,M));armR.add(partMesh(G.armR,M));const elL=pv(armL,0,-.17,.01),elR=pv(armR,0,-.17,.01);elL.add(partMesh(G.foreL,M));elR.add(partMesh(G.foreR,M));
  torso.add(head);head.position.set(0,.58,0);head.add(partMesh(G.head,M));
  const eT=faceAtlas(G.H.eye),eL=decalMat(eT,false),eR=decalMat(eT,true),mo=decalMat(mouthTex,false);
  const eyeL=new THREE.Mesh(patchGeo(.18,.22,.45),eL),eyeR=new THREE.Mesh(patchGeo(.18,.22,.45),eR),mouth=new THREE.Mesh(patchGeo(.11,.065,.42),mo);onFace(eyeL,G.eyeL);onFace(eyeR,G.eyeR);onFace(mouth,G.mouth,.006);head.add(eyeL,eyeR,mouth);
  if(G.H.glasses){const gm2=new THREE.MeshBasicMaterial({color:0x4a2a3a}),tg=new THREE.TorusGeometry(.095,.013,8,28);for(const e of [G.eyeL,G.eyeR]){const g=new THREE.Mesh(tg,gm2);onFace(g,e,.03);head.add(g)}
    const br=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.13,6),gm2);br.rotation.z=Math.PI/2;br.position.set(0,(G.eyeL.p.y+G.eyeR.p.y)/2+.02,(G.eyeL.p.z+G.eyeR.p.z)/2+.045);head.add(br)}
  const browL=new THREE.Group(),browR=new THREE.Group();browL.add(new THREE.Mesh(G.brow.f,M));browR.add(new THREE.Mesh(G.brow.f,M));onFace(browL,G.browL,.012);onFace(browR,G.browR,.012);head.add(browL,browR);
  const bag=new THREE.Group(),book=new THREE.Group();torso.add(bag);
  root.scale.setScalar(1.12);
  const rest=[[elL,elL.position.clone()],[elR,elR.position.clone()],[armL,armL.position.clone()],[armR,armR.position.clone()],[legL,legL.position.clone()],[legR,legR.position.clone()],[head,head.position.clone()]];
  const r={v2:1,rest,elL,elR,root,body:hips,hips,torso,head,legL,legR,armL,armR,bag,bit:null,eyeL,eyeR,mouth,browL,browR,book,eL,eR,mo,bq:{L:browL.quaternion.clone(),R:browR.quaternion.clone()},bp:{L:browL.position.clone(),R:browR.position.clone()},hL:armL,hR:armR,fL:legL,fR:legR,
    st:{t:-1,f:0,px:0,pz:0,sp:0,ph:0,lean:0,roll:0,bag:{x:0,v:0},bagR:{x:0,v:0},hair:{x:0,v:0},hairZ:{x:0,v:0},blink:1+Math.random()*2,blT:0,hurt:0,ult:0,dd:0,hp:-1,lastVy:0,init:0}};
  gfxCast(root);return r}
/* the serum: spray + sparkle transformation */
function serumFx(x0,z0,x1,z1){for(let i=0;i<14;i++){const t=i/13;puff(x0+(x1-x0)*t,1.2+Math.sin(t*Math.PI)*.8,z0+(z1-z0)*t,i%2?0x9ef0ff:0xffffff,2,1.5)}
  for(let i=0;i<4;i++)puff(x1+(Math.random()-.5)*1.4,.6+i*.5,z1+(Math.random()-.5)*1.4,rnd([0x9ef0ff,0xffffff,0xffd23c,0xff9ad5]),14,5);sfx('lvl');flashEl('flash',.25)}
