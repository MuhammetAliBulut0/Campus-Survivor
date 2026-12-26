/* ===== Karabaş v2 ===== */
const DOGK={D:0x26232b,D2:0x3a3640,T:0xc98a4b,W:0xf6f1e8,N:0x15121a,R:0xe53935,G:0xffc93c};
let DOGG=null;
function dogGeo(){if(DOGG)return DOGG;const{D,D2,T,W,N,R,G}=DOGK,t=.016;
  const body=[E(D,0,.62,0,.36,.33,.52,{k:.1}),E(D,0,.68,.34,.3,.3,.26,{k:.1}),E(D,0,.62,-.36,.31,.3,.26,{k:.1}),Cp(D,0,.74,.38,0,.98,.56,.2,.17,{k:.08}),
    E(W,0,.6,.56,.2,.24,.12,{op:'paint'}),E(W,0,.36,.15,.18,.06,.3,{op:'paint'})];
  const collar=[Tr(R,0,0,0,.19,.05,{k:.01}),E(0xb71c1c,0,0,0,.25,.012,.25,{op:'paint'})];
  const head=[E(D,0,.16,.1,.34,.3,.3,{k:.05}),E(D,0,.05,.36,.18,.135,.17,{k:.07}),E(T,0,.0,.42,.16,.1,.14,{op:'paint'}),E(T,-.13,.28,.32,.045,.03,.03,{op:'paint'}),E(T,.13,.28,.32,.045,.03,.03,{op:'paint'}),
    E(N,0,.1,.51,.065,.048,.045,{k:.02}),E(0xffffff,-.02,.125,.55,.018,.012,.01,{op:'paint'}),Cp(N,-.08,-.04,.47,.08,-.04,.47,.012,.012,{op:'paint'}),E(D2,0,.31,.02,.24,.08,.22,{op:'paint'})];
  const ear=s=>[E(D2,0,-.15,0,.065,.2,.13,{rot:[0,0,s*.25],k:.02}),E(0x5a4650,s*.02,-.16,.04,.02,.14,.08,{op:'paint'})];
  const leg=f=>[Cp(D,0,0,0,0,-.38,.02,f?.1:.13,.08,{k:.05}),E(f?D:D,0,-.04,-.02,f?.11:.15,f?.13:.2,f?.12:.17,{k:.06}),E(T,0,-.43,.06,.095,.065,.125,{k:.03}),E(W,0,-.45,.13,.06,.03,.05,{op:'paint'})];
  const tail=[Cp(D,0,0,0,0,.18,-.12,.075,.045,{k:.03}),Cp(D,0,.18,-.12,0,.28,-.08,.045,.03,{k:.02}),E(W,0,.28,-.08,.05,.05,.05,{op:'paint'})];
  const tag=[E(G,0,0,0,.07,.075,.022,{k:.01}),Tr(0xd7a62a,0,.09,0,.02,.007,{rot:[Math.PI/2,0,0]})];
  const tongue=[E(0xff7d96,0,-.02,.06,.055,.02,.09,{k:.01}),Cp(0xe0607a,0,-.01,.0,0,-.01,.12,.006,.006,{op:'paint'})];
  DOGG={body:sdPart(body,[-.42,.2,-.86],[.42,1.18,.76],.019,t),head:sdPart(head,[-.4,-.2,-.25],[.4,.5,.62],.018,t),earL:sdPart(ear(-1),[-.12,-.38,-.17],[.12,.06,.17],.014,t),earR:sdPart(ear(1),[-.12,-.38,-.17],[.12,.06,.17],.014,t),
    legF:sdPart(leg(1),[-.16,-.54,-.16],[.16,.12,.22],.018,t),legB:sdPart(leg(0),[-.19,-.54,-.21],[.19,.18,.22],.018,t),tail:sdPart(tail,[-.1,-.1,-.24],[.1,.36,.1],.014,t),collar:sdPart(collar,[-.27,-.09,-.27],[.27,.09,.27],.012,.012),tag:sdPart(tag,[-.1,-.1,-.05],[.1,.12,.05],.008,.01),tongue:sdPart(tongue,[-.08,-.06,-.06],[.08,.04,.18],.01,0),
    headP:sdPrep(head.map(p=>p)),book:build([B(0xe84a5f,0,0,0,.34,.08,.24),B(0xfff6e0,.015,0,0,.33,.06,.22,false)],.015)};
  DOGG.eyeL=sdHit(DOGG.headP,-.13,.19);DOGG.eyeR=sdHit(DOGG.headP,.13,.19);
  DOGG.nameT=canvasTex(256,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#5b3d12';x.font='900 30px Rubik, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('KARABAŞ',w/2,h/2+2)});
  return DOGG}
function makeDog(){const G=dogGeo(),root=new THREE.Group(),rig=new THREE.Group(),M=CHAR;root.add(rig);
  const pv=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);par.add(g);return g};
  const body=pv(rig,0,0,0);body.add(partMesh(G.body,M));
  const head=pv(body,0,.98,.55);head.add(partMesh(G.head,M));
  const eT=faceAtlas(0x4a2a14),eL=decalMat(eT,false),eR=decalMat(eT,true),eyeL=new THREE.Mesh(patchGeo(.16,.19,.4),eL),eyeR=new THREE.Mesh(patchGeo(.16,.19,.4),eR);onFace(eyeL,G.eyeL);onFace(eyeR,G.eyeR);head.add(eyeL,eyeR);
  const earL=pv(head,-.25,.36,.1),earR=pv(head,.25,.36,.1);earL.add(partMesh(G.earL,M));earR.add(partMesh(G.earR,M));
  const tongue=pv(head,0,-.03,.4);tongue.add(new THREE.Mesh(G.tongue.f,M));
  const legs=[pv(body,-.18,.5,.4),pv(body,.18,.5,.4),pv(body,-.2,.5,-.4),pv(body,.2,.5,-.4)];legs.forEach((l,i)=>l.add(partMesh(i<2?G.legF:G.legB,M)));
  const tail=pv(body,0,.8,-.82);tail.add(partMesh(G.tail,M));
  const col=pv(body,0,.87,.5);col.rotation.x=.6;col.add(partMesh(G.collar,M));
  const tag=pv(body,0,.72,.72);tag.rotation.x=-.25;tag.add(partMesh(G.tag,M));const nm=new THREE.Mesh(new THREE.PlaneGeometry(.13,.033),new THREE.MeshBasicMaterial({map:G.nameT,transparent:true,depthWrite:false}));nm.position.set(0,0,.024);tag.add(nm);
  const book=new THREE.Mesh(G.book.f,M);if(G.book.l)book.add(new THREE.Mesh(G.book.l,OUT));book.position.set(0,-.06,.5);book.visible=false;head.add(book);
  const D={root,rig,body,head,earL,earR,legs,tail,tongue,eL,eR,book,st:{t:-1,px:null,pz:0,sp:0,ph:0,idle:0,sit:0,wag:0,earL:{x:0,v:0},earR:{x:0,v:0},bite:0,blink:2,blT:0,look:0,lastBite:0}};
  root.userData.dog=D;gfxCast(root);return root}
function dogAnim(D,o){const S_=D.st;let dt=S_.t<0?.016:Math.min(.05,Math.max(0,time-S_.t));S_.t=time;o=o||{};
  const x=D.root.position.x,z=D.root.position.z;if(S_.px===null){S_.px=x;S_.pz=z}
  const dist=Math.hypot(x-S_.px,z-S_.pz);S_.px=x;S_.pz=z;const v=dt>0?Math.min(dist/dt,14):0;S_.sp+=(Math.min(1,v/7.5)-S_.sp)*Math.min(1,dt*8);const m=S_.sp,rb=ease((m-.04)/.4);
  if(dist<2)S_.ph+=dist/(.55*.72)*Math.PI;S_.idle=m<.06?S_.idle+dt:0;const sitT=o.sit?1:(S_.idle>1.2?1:0);S_.sit+=(sitT-S_.sit)*Math.min(1,dt*(sitT?4:10));
  if(o.biteEv&&S_.bite<=0)S_.bite=.3;S_.bite=Math.max(0,S_.bite-dt);
  const ph=S_.ph,sn=Math.sin(ph),cs=Math.cos(ph),si=ease(S_.sit),bt=S_.bite>0?Math.sin((1-S_.bite/.3)*Math.PI):0;
  // gallop: body pitch rocking, bound
  D.rig.position.y=Math.abs(cs)*.1*rb;D.body.rotation.set(sn*.12*rb-si*.55,0,0);D.body.position.set(0,-si*.12,-si*.1);
  const f=sn*.85*rb,b=-Math.sin(ph+.9)*.85*rb;
  D.legs[0].rotation.x=f+si*.55;D.legs[1].rotation.x=Math.sin(ph+.35)*.85*rb+si*.55;D.legs[2].rotation.x=b-si*.9;D.legs[3].rotation.x=-Math.sin(ph+1.25)*.85*rb-si*.9;
  D.legs[2].position.y=.5+si*.05;D.legs[3].position.y=.5+si*.05;
  // head: look around when idle/sitting, lunge on bite
  S_.look+=dt;const lk=(1-rb)*Math.sin(S_.look*.7)*Math.sin(S_.look*.23)*.7;
  D.head.rotation.set(-sn*.1*rb+si*.45-bt*.5+Math.sin(time*2)*.03,lk,Math.sin(S_.look*.5)*.12*(1-rb));D.head.position.z=.55+bt*.22;
  // ears & tail
  const vy=Math.abs(cs)*rb;sprg(S_.earL,-.25*rb-vy*.5+lk*.4,60,5,dt);sprg(S_.earR,-.25*rb-vy*.5-lk*.4,60,5,dt);D.earL.rotation.set(S_.earL.x,0,-.1+S_.earL.x*.3);D.earR.rotation.set(S_.earR.x,0,.1-S_.earR.x*.3);
  const near=o.near!==undefined?o.near:1;S_.wag+=dt*(6+near*10+rb*4);D.tail.rotation.set(.5+si*.4-rb*.4,Math.sin(S_.wag)*(.35+near*.35),0);
  D.tongue.visible=rb>.3||o.pant;D.book.visible=!!o.carry;
  S_.blink-=dt;if(S_.blink<0){S_.blT=.12;S_.blink=2.5+Math.random()*3}S_.blT-=dt;const ec=S_.blT>0?1:(o.happy?2:0);setCell(D.eL,ec);setCell(D.eR,ec)}
