/* ===== FAZ 2 bosses: ink-zombie forms of the four humans, the Photocopier and the Giant Snowman ===== */
const BV2_PIV=[[0,.62,0],[0,1.18,.02],[-.33,1.02,0],[.33,1.02,0],[-.14,.6,0],[.14,.6,0],[0,0,0]];
function sdOff(p,dx,dy,dz,col){const q=Object.assign({},p);q.m=null;if(q.t===1){q.ax+=dx;q.ay+=dy;q.az+=dz;q.bx+=dx;q.by+=dy;q.bz+=dz}else{q.x+=dx;q.y+=dy;q.z+=dz}
  if(q.clip){const c=q.clip;q.clip=[c[0],c[1],c[2],c[3]+c[0]*dx+c[1]*dy+c[2]*dz]}if(col&&col[q.c]!==undefined)q.c=col[q.c];return q}
const INK=0x1f2447,ZSK=0x9db88f;
function bossHumParts(k){humGeo(k);const R=HUMP[k],H=R.H,G=HUMG[k],cm={};cm[H.skin]=ZSK;cm[shade(H.skin,-.07)]=shade(ZSK,-.07);cm[0xff9aa2]=0x8e6fa8;
  const off=(L,dx,dy,dz)=>L.map(p=>sdOff(p,dx,dy,dz,cm));
  const torso=off(R.tor,0,.6,0),head=off(R.hd,0,1.18,0),legL=off(R.leg(-1),-.14,.6,0),legR=off(R.leg(1),.14,.6,0);
  const armL=off(R.arm(-1),-.33,1.02,0).concat(off(R.fore(-1),-.33,.85,.01)),armR=off(R.arm(1),.33,1.02,0).concat(off(R.fore(1),.33,.85,.01));
  // ink: drips over head and clothes, stained shirt hem, droopy cartoon eyes
  for(let i=0;i<7;i++){const a=-1.3+i*.43,x=Math.sin(a)*.36,z=Math.cos(a)*.34;head.push(Cp(INK,x,1.78,z,x*1.08,1.42-(i%3)*.08,z*1.1,.035,.02,{op:'paint'}))}
  for(let i=0;i<6;i++){const x=-.28+i*.11;torso.push(Cp(INK,x,1.1,.27-Math.abs(x)*.2,x,.86-(i%2)*.1,.29-Math.abs(x)*.2,.025,.018,{op:'paint'}))}
  torso.push(E(INK,0,.7,0,.33,.06,.28,{op:'paint'}));
  const eL=G.eyeL.p,eR=G.eyeR.p;
  head.push(E(0xfffdf5,eL.x,eL.y+1.18,eL.z+.02,.085,.1,.05,{k:.01}),E(0x15121a,eL.x+.015,eL.y+1.16,eL.z+.065,.032,.036,.02,{k:.004}),E(0xffffff,eL.x+.0,eL.y+1.2,eL.z+.075,.012,.012,.01,{k:.002}),
    E(0xfffdf5,eR.x,eR.y+1.17,eR.z+.02,.075,.085,.045,{k:.01}),E(ZSK,eR.x,eR.y+1.23,eR.z+.03,.09,.055,.06,{k:.008,rot:[0,0,-.3]}),E(0x15121a,eR.x-.01,eR.y+1.15,eR.z+.06,.028,.028,.02,{k:.004}),
    Cp(INK,eL.x,eL.y+1.09,eL.z+.04,eL.x+.01,eL.y+.98,eL.z+.02,.012,.008,{op:'paint'}),Cp(0x3a1622,-.08,1.27,.4,.08,1.3,.39,.022,.018,{op:'paint'}));
  return {torso,head,armL,armR,legL,legR}}
function bossAcc(k,B){
  if(k==='bekci'){B.armR.push(Cp(0x37474f,.36,.66,.05,.36,.62,.3,.05,.045,{k:.01}),E(0xfff59d,.36,.62,.32,.05,.05,.02,{k:.005}),Rb(0x2b2b2b,.33,.64,.12,.055,.035,.02,.01,{k:.004}));
    B.torso.push(Rb(0x212121,-.17,1.0,.27,.06,.09,.03,.02,{k:.01}),Cp(0x212121,-.21,1.08,.27,-.21,1.25,.27,.008,.006,{k:.004}),E(0x76ff03,-.15,1.05,.3,.012,.012,.01,{k:.002}),
      Cp(0xd0d0d0,.02,1.18,.2,.06,1.02,.27,.006,.006,{k:.003}),Rb(0xc0c0c0,.07,.99,.29,.03,.018,.02,.01,{k:.004}))}
  if(k==='sofor'){B.torso.push(Tr(0x263238,0,.92,.5,.27,.04,{rot:[Math.PI/2,0,0],k:.01}),Cp(0x263238,0,.92,.5,0,.7,.5,.03,.03,{k:.01}),Cp(0x263238,-.24,.92,.5,.24,.92,.5,.022,.022,{k:.01}),E(0xffc93c,0,.92,.5,.045,.045,.02,{k:.005}))}
  if(k==='pazarci'){B.armR.push(E(0x2e7d32,.38,.58,.2,.22,.2,.22,{k:.02}),Cp(0x1b5e20,.38,.78,.2,.38,.38,.2,.012,.012,{op:'paint'}),Cp(0x1b5e20,.28,.75,.25,.28,.42,.25,.012,.012,{op:'paint'}),Cp(0x1b5e20,.48,.75,.25,.48,.42,.25,.012,.012,{op:'paint'}));
    B.armL.push(Rb(0xa1887f,-.38,.55,.18,.2,.13,.16,.02,{k:.01}),E(0xe53935,-.45,.7,.18,.06,.06,.06,{k:.01}),E(0xe53935,-.33,.7,.22,.06,.06,.06,{k:.01}),E(0xff9800,-.4,.7,.1,.06,.06,.06,{k:.01}))}
  if(k==='nazmiye'){B.armL.push(Rb(0xf4f1ea,-.4,.48,.06,.12,.16,.07,.03,{k:.01}),Tr(0xf4f1ea,-.4,.66,.06,.06,.012,{rot:[Math.PI/2,Math.PI/2,0],k:.005}),Rb(0xe84a5f,-.4,.48,.135,.08,.08,.004,.004,{op:'paint'}),Rb(0x81c784,-.3,.5,.06,.1,.12,.06,.03,{k:.01}));
    B.armR.push(Rb(0xe86a8a,.36,.6,.22,.06,.03,.14,.03,{k:.01}),Rb(0xffffff,.36,.63,.18,.05,.01,.04,.01,{op:'paint'}));
    const G=HUMG.nazmiye;for(const e of [G.eyeL.p,G.eyeR.p])B.head.push(Tr(0x4a2a3a,e.x,e.y+1.18,e.z+.06,.09,.014,{rot:[Math.PI/2,0,0],k:.004}))}}
const BV2={};
function bossV2Geo(i){if(BV2[i])return BV2[i];let parts,piv=BV2_PIV,arm=[0,0,0,0],style=0;const hk=['bekci','sofor','pazarci','nazmiye'][i];
  if(hk){const B=bossHumParts(hk);bossAcc(hk,B);parts=[B.torso,B.head,B.armL,B.armR,B.legL,B.legR];
    arm=hk==='sofor'?[-1.05,-1.05,.25,-.25]:hk==='bekci'?[-.1,-.9,0,0]:hk==='pazarci'?[-.55,-.6,0,0]:[-.1,-1.6,0,.1]}
  else if(i===4)({parts,piv,arm,style}=copierParts());else({parts,piv,arm,style}=snowParts());
  const D=[];
  parts.forEach((P,b)=>{if(!P||!P.length)return;const bx=sdBox(P);const d=sdfMeshData(P,bx[0],bx[1],b===1?.03:.036,{});d.b=b;D.push(d)});
  return BV2[i]={Z:zMerge(D),piv,arm,style}}
function copierParts(){const G0=0xe6e6ea,G1=0xbfc3cc,D=0x2b2b33,RD=0xff1744;
  const body=[Rb(G0,0,.95,0,.62,.55,.48,.08,{k:.03}),Rb(G1,0,.42,0,.6,.06,.46,.03,{op:'paint'}),Rb(G1,0,.62,0,.6,.06,.46,.03,{op:'paint'}),Rb(D,.0,.52,.47,.2,.03,.02,.01,{op:'paint'}),Rb(D,0,.72,.47,.2,.03,.02,.01,{op:'paint'}),
    Rb(0x0f3b46,.26,1.25,.47,.2,.1,.02,.02,{k:.01}),Rb(0x4ef0ff,.21,1.27,.5,.06,.035,.01,.005,{op:'paint'}),Rb(0x4ef0ff,.33,1.27,.5,.06,.035,.01,.005,{op:'paint'}),Rb(RD,.27,1.2,.5,.12,.01,.01,0,{op:'paint'}),
    Rb(D,-.66,1.05,0,.05,.18,.32,.03,{k:.02}),Rb(0xfbf8ef,-.72,1.12,0,.06,.04,.26,.015,{k:.01}),
    Rb(0x5a5a66,-.4,.2,.3,.08,.1,.08,.03,{k:.02}),Rb(0x5a5a66,.4,.2,.3,.08,.1,.08,.03,{k:.02}),Rb(0x5a5a66,-.4,.2,-.3,.08,.1,.08,.03,{k:.02}),Rb(0x5a5a66,.4,.2,-.3,.08,.1,.08,.03,{k:.02}),
    Rb(0x1d1f2a,0,1.08,.47,.42,.24,.03,.03,{k:.01}),Rb(RD,-.18,1.13,.5,.11,.035,.01,.01,{op:'paint',rot:[0,0,-.35]}),Rb(RD,.18,1.13,.5,.11,.035,.01,.01,{op:'paint',rot:[0,0,.35]}),
    Rb(0x4ef0ff,-.24,.98,.5,.04,.02,.01,0,{op:'paint'}),Rb(0x4ef0ff,-.12,.96,.5,.04,.02,.01,0,{op:'paint'}),Rb(0x4ef0ff,0,.98,.5,.04,.02,.01,0,{op:'paint'}),Rb(0x4ef0ff,.12,.96,.5,.04,.02,.01,0,{op:'paint'}),Rb(0x4ef0ff,.24,.98,.5,.04,.02,.01,0,{op:'paint'}),
    Rb(RD,0,1.42,.48,.6,.025,.02,.01,{k:.004}),Rb(INK,-.35,.82,.49,.03,.22,.01,.01,{op:'paint'}),Rb(INK,.4,.78,.49,.025,.18,.01,.01,{op:'paint'})];
  const lid=[Rb(G1,0,1.56,-.02,.64,.07,.5,.04,{k:.02}),Rb(RD,0,1.5,.0,.6,.012,.44,0,{op:'paint'}),Rb(D,0,1.6,.48,.3,.02,.03,.01,{k:.01}),E(0xffffff,-.2,1.63,-.1,.25,.01,.18,{op:'paint'})];
  const glass=[Rb(RD,0,1.49,0,.6,.015,.44,.01,{k:.004})];
  const armL=[Cp(G1,-.62,1.2,0,-.9,.9,.2,.07,.06,{k:.02}),Rb(0xfbf8ef,-.95,.85,.3,.18,.035,.24,.015,{rot:[.4,0,.3],k:.01}),Rb(0x9fc3e6,-.95,.88,.3,.12,.01,.18,0,{op:'paint',rot:[.4,0,.3]})],armR=[Cp(G1,.62,1.2,0,.9,.9,.2,.07,.06,{k:.02}),Rb(0xfbf8ef,.95,.85,.3,.18,.035,.24,.015,{rot:[.4,0,-.3],k:.01}),Rb(0x9fc3e6,.95,.88,.3,.12,.01,.18,0,{op:'paint',rot:[.4,0,-.3]})];
  return {parts:[body,lid.concat(glass),armL,armR,[],[]],piv:[[0,.9,0],[0,1.5,-.48],[-.62,1.2,0],[.62,1.2,0],[-.4,.3,0],[.4,.3,0],[0,0,0]],arm:[0,0,0,0],style:1}}
function snowParts(){const W=0xf8fbff,W2=0xdfe9f5,C=0x22202a;
  const body=[E(W,0,.5,0,.62,.55,.6,{k:.1}),E(W,0,1.25,0,.47,.42,.45,{k:.12}),E(W2,0,.2,0,.58,.12,.56,{op:'paint'}),Tr(0xe53935,0,1.6,0,.3,.08,{k:.03}),Cp(0xe53935,.18,1.58,.26,.26,1.15,.34,.07,.06,{k:.02}),Rb(0xffffff,.27,1.2,.36,.07,.03,.02,.01,{op:'paint'}),
    E(C,0,1.3,.44,.04,.04,.02,{k:.01}),E(C,0,1.12,.46,.04,.04,.02,{k:.01}),E(C,0,.7,.6,.05,.05,.02,{k:.01})];
  const head=[E(W,0,1.95,0,.36,.34,.35,{k:.06}),Cp(0xff8f00,0,1.94,.32,0,1.9,.62,.06,.015,{k:.01}),E(C,-.13,2.05,.3,.04,.05,.03,{k:.005}),E(C,.13,2.05,.3,.04,.05,.03,{k:.005}),
    Cp(0x1d1b22,0,2.24,0,0,2.6,0,.25,.24,{k:.01}),Tr(0x1d1b22,0,2.25,0,.32,.04,{k:.01}),Tr(0xe53935,0,2.33,0,.255,.03,{k:.005}),E(0x6ec6ff,-.13,2.05,.33,.01,.012,.01,{op:'paint'})];
  for(let i=0;i<5;i++){const a=-.8+i*.4;head.push(E(C,Math.sin(a)*.2,1.8-Math.cos(a)*.04,.3,.025,.025,.02,{k:.005}))}
  const armL=[Cp(0x6d4c41,-.42,1.35,0,-.95,1.55,.1,.04,.03,{k:.01}),Cp(0x6d4c41,-.8,1.5,.07,-.92,1.75,.1,.025,.02,{k:.01}),E(0xe53935,-.98,1.6,.12,.1,.1,.09,{k:.02})],armR=[Cp(0x6d4c41,.42,1.35,0,.95,1.55,.1,.04,.03,{k:.01}),Cp(0x6d4c41,.8,1.5,.07,.92,1.75,.1,.025,.02,{k:.01}),E(0xe53935,.98,1.6,.12,.1,.1,.09,{k:.02})];
  return {parts:[body,head,armL,armR,[],[]],piv:[[0,.5,0],[0,1.72,0],[-.42,1.35,0],[.42,1.35,0],[0,0,0],[0,0,0],[0,0,0]],arm:[0,0,0,0],style:0}}
