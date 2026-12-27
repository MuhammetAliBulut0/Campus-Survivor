/* ===== regional zombies & bosses ===== */
function zBase(b,o){const K=o.k||ZK,c=o.body,H=o.H||{x:0,y:1.42,z:.04,rx:.6,ry:.56,rz:.55},BD=o.BD||{x:0,y:.68,z:0,rx:.45,ry:.45,rz:.4};
  if(!o.noLegs)for(const s of [-1,1])b.push(S(o.shoe||0x4e342e,s*.2,.1,.05,.17,.11,.24),S(o.leg||0x3f5f8f,s*.19,.3,0,.15,.2,.15));
  b.push(S(c,BD.x,BD.y,BD.z,BD.rx,BD.ry,BD.rz));
  if(!o.noArms)b.push(S(c,.4,.88,.26,.13,.13,.3),S(K,.4,.88,.58,.14,.14,.14),S(c,-.4,.88,.26,.13,.13,.3),S(K,-.4,.88,.58,.14,.14,.14));
  b.push(S(K,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(K,-H.rx-.0,H.y,0,.08,.13,.08),S(K,H.rx,H.y,0,.08,.13,.08));
  zFace(b,H,{big:o.big===undefined?-1:o.big,small:o.small===undefined?1:o.small,pc:o.pc,w:o.w});
  const my=H.y-.22;b.push(S(0x3b1a1a,.02,my,zf(H,.02,my)-.01,.15,.07,.05,false),B(0xffffff,-.05,my+.035,zf(H,-.05,my+.035)+.01,.05,.04,.02,false));
  for(const s of [-1,1])b.push(Ss(0x6d8a45,s*.21,H.y-.09,zf(H,s*.21,H.y-.09)-.005,.12,.035,.03));return H}
function zDilenci(){const b=[],H=zBase(b,{body:0x6d4c41,leg:0x5d4037,shoe:0x3e2723,k:0x9ab35a});
  b.push(S(0x8d6e63,0,.5,0,.5,.35,.44),B(0x4e342e,.18,.74,.4,.14,.14,.03,false),B(0xa1887f,-.2,.5,.42,.16,.12,.03,false));
  b.push(Cy(0x8e1c1c,0,1.86,0,.5,.3,true),S(0x8e1c1c,0,2.04,0,.2,.12,.2),Cy(0xb0bec5,.42,1.0,.62,.12,.22,true),Cy(0x37474f,.42,1.12,.62,.11,.02,false));return b}
function zSimitci(){const b=[],H=zBase(b,{body:0xfafafa,leg:0x37474f,shoe:0x212121,k:0x8bc34a});
  b.push(S(0xc62828,0,.7,.02,.46,.3,.41,false),B(0x5d4037,0,2.0,0,1.2,.08,.8),B(0x4e342e,0,1.86,0,.12,.25,.12));
  for(let i=0;i<5;i++)b.push(To(0xc68642,-.44+i*.22,2.09,(i%2)*.2-.1,.13,true,Math.PI/2,0,0));
  b.push(S(0x3b2416,0,1.33,zf(H,0,1.33)+.02,.22,.05,.04,false));return b}
function zTeyze(c){const b=[],H=zBase(b,{body:c,leg:c,shoe:0xff7eb6,k:0xa5d6a7,big:1,small:-1,BD:{x:0,y:.62,z:0,rx:.5,ry:.5,rz:.44}});
  b.push(Co(c,0,.32,0,.56,.62,true));for(const p of [[.2,.75],[-.24,.55],[.1,.38],[-.05,.9],[.3,.45]])b.push(Ss(0xffffff,p[0],p[1],zf({x:0,y:.62,z:0,rx:.5,ry:.5,rz:.44},p[0],p[1])+.01,.05,.05,.03));
  b.push(S(0x9e9e9e,0,1.62,-.05,.62,.42,.56));for(const p of [[-.3,1.86],[0,1.98],[.3,1.86]])b.push(Cy(0xff7eb6,p[0],p[1],0,.1,.42,true,0,0,Math.PI/2));
  for(const s of [-1,1])b.push(To(0x7b1fa2,s*.21,1.46,zf(H,s*.21,1.46)+.06,.14,false));b.push(B(0x7b1fa2,0,1.47,zf(H,0,1.47)+.07,.1,.02,.02,false));
  b.push(B(0xff7eb6,.42,.9,.75,.16,.05,.4,true,.3,0,0));return b}
function zBisiklet(c){const b=[],K=0xaed581,H={x:0,y:1.55,z:.1,rx:.52,ry:.5,rz:.48};
  b.push(Cy(0x212121,0,.32,.78,.32,.1,true,0,0,Math.PI/2),Cy(0xbdbdbd,0,.32,.78,.08,.12,false,0,0,Math.PI/2));for(const s of [-1,1])b.push(Cy(0x212121,s*.5,.24,-.45,.24,.1,true,0,0,Math.PI/2));
  b.push(B(c,0,.55,.15,.12,.12,1.2,true,-.15,0,0),B(c,0,.45,-.45,1.1,.1,.12,true),B(0x5d4037,0,.72,-.2,.4,.1,.36),Cy(c,0,.85,.7,.05,.7,true,.3,0,0),B(0xffffff,0,1.18,.62,.7,.06,.06,true),Ss(0xffd23c,0,1.0,.84,.08,.08,.04));
  b.push(S(0x3c7dff,0,1.0,-.15,.36,.32,.32),S(0x3c7dff,.3,1.05,.25,.1,.1,.26),S(K,.3,1.12,.55,.11,.11,.11),S(0x3c7dff,-.3,1.05,.25,.1,.1,.26),S(K,-.3,1.12,.55,.11,.11,.11),S(0x1565c0,.15,.72,.2,.1,.1,.24),S(0x1565c0,-.15,.72,.2,.1,.1,.24));
  b.push(S(K,H.x,H.y,H.z,H.rx,H.ry,H.rz));zFace(b,H,{ey:1.58,es:.18,big:1,small:-1});b.push(S(0x3b1a1a,0,1.36,zf(H,0,1.36),.1,.06,.04,false));
  b.push(S(0xffeb3b,0,1.82,0,.5,.3,.46),Co(0xe53935,0,2.12,0,.06,.22,true));return b}
/* bosses */
function bBekci(){const b=[],H=zBase(b,{body:0x283593,leg:0x1a237e,shoe:0x111111,k:0x86b04f,pc:0xc62828,w:0xfff3a0,BD:{x:0,y:.74,z:0,rx:.5,ry:.48,rz:.44}});
  b.push(B(0x111111,0,.5,0,.98,.1,.9,false),Ss(0xffd23c,0,.5,.45,.08,.06,.03),Cy(0x1a237e,0,1.9,0,.5,.18,true),B(0x111111,0,1.84,.36,.6,.05,.3,true),Ss(0xffd23c,0,1.96,.47,.08,.08,.03));
  for(let i=0;i<5;i++)b.push(To(0xffd23c,-.32+i*.07,.42,.36,.07,false,Math.PI/2,0,i*.4));
  b.push(Cy(0x424242,-.42,.95,.78,.07,.4,true,Math.PI/2,0,0),Cy(0xfff59d,-.42,.95,1.0,.08,.04,false,Math.PI/2,0,0),B(0xffffff,.3,.9,.43,.2,.08,.02,false));return b}
function bSofor(){const b=[],H=zBase(b,{body:0x1565c0,leg:0x263238,shoe:0x111111,k:0x9ccc65,pc:0xc62828,w:0xfff3a0,BD:{x:0,y:.68,z:.05,rx:.58,ry:.52,rz:.55}});
  b.push(B(0xffffff,0,.9,.4,.16,.4,.06,false),B(0xc62828,0,.75,.47,.08,.34,.04,false),Cy(0x37474f,0,1.88,0,.46,.12,true),B(0x37474f,0,1.84,.34,.5,.05,.25),Ss(0xffffff,0,1.9,.46,.14,.06,.03));
  b.push(To(0x212121,0,.95,.85,.32,true,.2,0,0),B(0x212121,0,.95,.85,.5,.05,.05,false,.2,0,0));
  b.push(B(0x3e2723,0,1.3,zf(H,0,1.3)+.03,.4,.08,.05,false));return b}
function bPazarci(){const b=[],H=zBase(b,{body:0x8d6e63,leg:0x3e2723,shoe:0x212121,k:0x8bc34a,pc:0xc62828,w:0xfff3a0,BD:{x:0,y:.7,z:0,rx:.52,ry:.5,rz:.46}});
  b.push(S(0xfafafa,0,.62,.2,.42,.45,.3,false),B(0x5d4037,0,1.32,zf(H,0,1.32)+.04,.5,.12,.06,false),S(0x5d4037,0,1.78,-.05,.55,.25,.5));
  b.push(B(0xa1887f,0,.92,.7,.9,.42,.55,true),B(0x8d6e63,0,1.1,.7,.94,.06,.59,false),S(0x2e7d32,-.22,1.3,.7,.24,.21,.24),S(0x388e3c,.2,1.28,.62,.22,.19,.22),S(0x1b5e20,0,1.32,.86,.2,.18,.2));
  for(const x of [-.26,-.18,.16,.24])b.push(B(0xaed581,x,1.3,.7+(x<0?.2:.18),.02,.16,.02,false));return b}
function bTeyzeB(){const b=zTeyze(0xab47bc);b.push(B(0xff7eb6,-.42,.9,.75,.16,.05,.4,true,.3,0,0),S(0xffffff,0,1.1,.5,.2,.06,.05,false),Cy(0x6d4c41,-.6,.7,.2,.18,.36,true),B(0x6d4c41,-.6,.95,.2,.3,.04,.04,false));return b}
function bFinal(){const b=[],P=0xfafafa;b.push(B(P,0,1.1,0,1.3,1.8,.3));
  for(let i=0;i<6;i++)b.push(B(0x90caf9,0,.5+i*.22,.16,1.0,.03,.02,false));b.push(B(0xe53935,.38,1.75,.17,.12,.5,.02,false,0,0,.6),B(0xe53935,.38,1.75,.17,.12,.5,.02,false,0,0,-.6));
  b.push(B(0x1d1b2e,-.25,1.72,.17,.4,.06,.02,false));for(const s of [-1,1])b.push(S(0xffffff,s*.25,1.95,.2,.16,.2,.08),Ss(0xc62828,s*.25,1.93,.27,.09,.12,.04));
  b.push(S(0x3b1a1a,0,1.45,.17,.25,.08,.04,false));for(const s of [-1,1])b.push(Cy(0xffd23c,s*.85,1.1,.3,.09,1.4,true,.9,0,-s*.3),Co(0xffccbc,s*.85+s*.03,.72,.9,.09,.22,false,2.2,0,-s*.3),Cy(0xff8a80,s*.85,1.58,-.25,.1,.15,true,.9,0,-s*.3));
  for(const s of [-1,1])b.push(S(0x1d1b2e,s*.32,.12,.05,.2,.12,.28),Cy(0x1d1b2e,s*.32,.25,0,.06,.4,true));b.push(S(0xff8a80,0,2.15,0,.3,.18,.18));return b}
function bFotokopi(){const b=[],G=0xcfd8dc,D=0x78909c;
  b.push(B(G,0,1.05,0,1.5,1.3,1.1),B(D,0,.42,0,1.56,.12,1.16),B(0x607d8b,0,1.76,0,1.56,.16,1.16,true,-.12,0,0),B(0x263238,0,1.68,.2,1.3,.04,.6,false));
  b.push(B(0x37474f,0,1.25,.56,1.1,.5,.04,false));for(const s of [-1,1])b.push(S(0xffffff,s*.27,1.28,.6,.17,.15,.05,false),Ss(0xc62828,s*.27,1.27,.64,.09,.08,.03),B(0x263238,s*.27,1.45,.6,.26,.05,.03,false,0,0,s*.45));
  b.push(B(0x76ff03,0,.98,.58,1.1,.06,.03,false),B(0x263238,0,.78,.57,.9,.12,.04,false),B(0xffffff,0,.72,.85,.7,.03,.6,true,-.25,0,0),B(0xe53935,0,.73,1.1,.18,.012,.12,false,-.25,0,0));
  for(let i=0;i<4;i++)b.push(Cy([0x52d273,0xffd23c,0xe53935,0x3c7dff][i],.48+i*.0,1.62,.42-i*.0,.05,.05,false,Math.PI/2,0,0));
  b.push(B(0x90a4ae,.88,1.05,0,.26,.08,.8),B(0xffffff,.92,1.13,0,.22,.04,.7,false));for(const s of [-1,1])b.push(Cy(0x455a64,s*.55,.2,.3,.11,.4,true),S(0x263238,s*.55,.04,.38,.2,.08,.28),Cy(0x455a64,s*.55,.2,-.3,.11,.4,true),S(0x263238,s*.55,.04,-.22,.2,.08,.28));
  b.push(Cy(0x455a64,-.85,1.1,.2,.09,.5,true,.9,0,.3),S(0x90a4ae,-.98,1.0,.55,.16,.16,.16));return b}
function zKardan(){const b=[],W=0xf5f9ff;b.push(S(W,0,.45,0,.55,.48,.55),S(W,0,1.05,0,.42,.38,.42),S(W,0,1.58,.02,.34,.32,.34));
  for(const y of [.55,.85,1.1])b.push(Ss(0x263238,0,y,zf({x:0,y:.75,z:0,rx:.52,ry:.6,rz:.5},0,y)+.0,.04,.04,.03));
  b.push(Co(0xff7043,0,1.56,.42,.06,.26,false,Math.PI/2,0,0),Ss(0x111111,-.12,1.66,.3,.05,.05,.03),Ss(0x111111,.12,1.66,.3,.05,.05,.03),To(0xc62828,0,1.3,0,.34,true,Math.PI/2,0,0),B(0xc62828,.2,1.15,.3,.1,.3,.06,true,0,0,.2));
  b.push(Cy(0x6d4c41,.5,1.05,0,.03,.6,true,0,0,-1),Cy(0x6d4c41,-.5,1.05,0,.03,.6,true,0,0,1),Cy(0x212121,0,1.92,0,.28,.34,true),Cy(0x212121,0,1.76,0,.42,.04,true));return b}
function zBuz(c){const b=[],H=zBase(b,{body:c,leg:0x37474f,shoe:0xeceff1,k:0x9ccc65});b.push(S(0xe53935,0,1.88,0,.5,.28,.46),S(0xffffff,0,2.12,0,.12,.12,.12),To(0x42a5f5,0,1.18,0,.32,true,Math.PI/2,0,0));
  for(const s of [-1,1])b.push(B(0xb0bec5,s*.2,.02,.1,.04,.04,.5,false));return b}
function bKardanDev(){const b=zKardan();b.push(B(0x8d6e63,-.7,1.3,.2,.2,.2,1.4,true,.6,0,0),S(0xe3f2fd,-.7,1.9,.6,.22,.22,.22));return b}
const BOSSMK=[bBekci,bSofor,bPazarci,bTeyzeB,bFotokopi,bKardanDev];
Object.assign(ZDEF,{
  dilenci:{s:.95,hp:2,sp:2.9,pts:20,xp:2,cols:[0x6d4c41],mk:()=>zDilenci(),cap:12},
  simitci:{s:1.05,hp:3,sp:1.8,pts:25,xp:2,cols:[0xffffff],mk:()=>zSimitci(),cap:10},
  teyze:{s:1,hp:2,sp:2,pts:25,xp:2,cols:[0xe57373,0x7986cb],mk:c=>zTeyze(c),cap:14},
  bisiklet:{s:.85,hp:1,sp:4.2,pts:20,xp:1,cols:[0xe53935,0x3c7dff],mk:c=>zBisiklet(c),cap:14}});
ZDEF.boss.cols.push(0xf5f9ff);ZDEF.boss.mk=(c,i)=>BOSSMK[i||0]();
Object.assign(ZDEF,{kardan:{s:1.05,hp:4,sp:1.4,pts:30,xp:3,cols:[0xf5f9ff],mk:()=>zKardan(),cap:12},buz:{s:.95,hp:2,sp:3.4,pts:20,xp:2,cols:[0x42a5f5,0xab47bc],mk:c=>zBuz(c),cap:14}});
/* enemy projectiles & ground warnings */
let EP=[],TL=[],epPools={},teleC,teleL,ICE=[];
function iceTick(dt){let on=false;for(let i=ICE.length-1;i>=0;i--){const c=ICE[i];c.t-=dt;if(c.t<=0){ICE.splice(i,1);continue}if(Math.hypot(P.x-c.x,P.z-c.z)<c.r)on=true}return on}
function buildEnemyFx(){const mk=(parts,cap,t0)=>{const g=build(parts,t0===undefined?.03:t0);return new Pool(g.f,g.l,cap,TOONI,{sk:'se'})};
  epPools.snow=mk([S(0xffffff,0,0,0,.32,.32,.32,true,0,0,0,'ico')],30,.04);epPools.chalk=mk([B(0xffffff,0,0,0,.12,.12,.5)],40);epPools.terlik=mk([S(0xff7eb6,0,0,0,.2,.06,.42),B(0xffffff,0,.05,.1,.3,.04,.08,false)],40);
  epPools.melon=mk([S(0x2e7d32,0,0,0,.55,.5,.55),B(0xaed581,0,0,.0,.06,1.02,1.12,false),B(0xaed581,0,0,0,1.12,1.02,.06,false)],16,.04);epPools.paper=mk([B(0xffffff,0,0,0,.8,.04,1.05),B(0x90caf9,0,.03,0,.6,.01,.04,false),B(0xe53935,.2,.03,-.3,.2,.01,.2,false)],30);
  const tm=new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.32,depthWrite:false});
  teleC=new Pool(new THREE.CircleGeometry(1,32).rotateX(-Math.PI/2),null,40,tm,{sk:'st'});teleL=new Pool(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(0,0,.5),null,8,tm,{sk:'st'})}
function tele(kind,x,z,r,t,yaw,len){const o={kind,x,z,r,t,max:t,yaw:yaw||0,len:len||0,mat:new THREE.Matrix4()};(kind==='c'?teleC:teleL).add(o);TL.push(o);return o}
function shoot(type,x,y,z,vx,vy,vz,o){o=o||{};const p={type,x,y,z,vx,vy,vz,g:o.g||0,life:o.life||3,r:o.r||.55,ar:o.ar||0,mk:o.mk||null,rot:0,mat:new THREE.Matrix4()};if(!epPools[type].add(p))return null;EP.push(p);return p}
function lob(type,x,z,tx,tz,T,ar){const g=18,vy=g*T/2+(.2-1.6)/T;const m=tele('c',tx,tz,ar,T);shoot(type,x,1.6,z,(tx-x)/T,vy,(tz-z)/T,{g,life:T+.5,ar,mk:m})}
function clearEnemyFx(){ICE.length=0;for(const p of EP)epPools[p.type].remove(p);EP=[];for(const o of TL)(o.kind==='c'?teleC:teleL).remove(o);TL=[]}
function epUpdate(dt){
  for(let i=EP.length-1;i>=0;i--){const p=EP[i];p.life-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=dt*(p.type==='terlik'?14:p.type==='paper'?3:6);let dead=p.life<=0;
    if(p.ar){if(p.y<=.3){dead=true;ringFx(p.x,p.z,p.type==='melon'?0xff5252:0xffffff,p.ar*.9);puff(p.x,.4,p.z,p.type==='melon'?0xe53935:0xffffff,14,6);if(p.type==='melon'){puff(p.x,.4,p.z,0x2e7d32,6,5);crunch(500,.3)}if(p.type==='snow')puff(p.x,.4,p.z,0xffffff,10,5);
        if(Math.hypot(P.x-p.x,P.z-p.z)<p.ar+.3)hurt();if(p.mk){(teleC).remove(p.mk);TL.splice(TL.indexOf(p.mk),1);p.mk=null}}}
    else{if(Math.hypot(P.x-p.x,P.z-p.z)<p.r&&p.y<2.2){hurt();dead=true;puff(p.x,p.y,p.z,0xffffff,6,3)}
      if(!dead&&(Math.abs(p.x)>A+2||Math.abs(p.z)>A+2))dead=true;
      if(!dead)for(const c of COL){const dx=c.x-p.x,dz=c.z-p.z;if(dx*dx+dz*dz<c.r*c.r&&p.y<c.h){dead=true;puff(p.x,p.y,p.z,0xffffff,4,3);break}}}
    if(dead){if(p.mk){teleC.remove(p.mk);const k=TL.indexOf(p.mk);if(k>=0)TL.splice(k,1)}epPools[p.type].remove(p);EP.splice(i,1);if(state!=='play')return;continue}
    const yaw=Math.atan2(p.vx,p.vz);p.mat.compose(_p.set(p.x,p.y,p.z),p.type==='terlik'?qE(0,p.rot,0):p.type==='paper'?qE(Math.sin(p.rot)*.5,p.rot,Math.cos(p.rot)*.4):qE(p.rot,yaw,0),_s.set(1,1,1))}
  for(let i=TL.length-1;i>=0;i--){const o=TL[i];o.t-=dt;if(o.t<=-.05&&!EP.some(p=>p.mk===o)){(o.kind==='c'?teleC:teleL).remove(o);TL.splice(i,1);continue}
    const k=1-Math.max(0,o.t)/o.max,pul=1+Math.sin(time*18)*.03;
    if(o.kind==='c')o.mat.compose(_p.set(o.x,.08+i*.001,o.z),_qi,_s.set(o.r*(.35+.65*k)*pul,1,o.r*(.35+.65*k)*pul));else o.mat.compose(_p.set(o.x,.08,o.z),qE(0,o.yaw,0),_s.set(o.r,1,o.len*(.3+.7*k)))}}
function syncEnemyFx(){for(const k in epPools)epPools[k].sync();teleC.sync();teleL.sync();teleC.m.material.opacity=.22+Math.abs(Math.sin(time*10))*.18}
/* behaviour: returns movement dir & speed multiplier */
function nearestJet(q){let best=null,bd=26;for(const u of U){if(u.type!=='jet')continue;const d=Math.hypot(u.x-q.x,u.z-q.z);if(d<bd){bd=d;best=u}}return best}
function zGoalB(q){if(q.type==='dilenci'&&!q.aggro){const pd=Math.hypot(P.x-q.x,P.z-q.z);if(pd<2.6){q.aggro=1;showDmg(q.x,2.3,q.z,t('zAngry'),'cr')}else{const j=nearestJet(q);if(j)return j;if(!q.wx||Math.hypot(q.wx-q.x,q.wz-q.z)<1.5){q.wx=clampA(q.x+(Math.random()-.5)*20);q.wz=clampA(q.z+(Math.random()-.5)*20)}return {x:q.wx,z:q.wz}}}
  if(q.type==='simitci'&&!q.aggro){const pd=Math.hypot(P.x-q.x,P.z-q.z);if(pd<8){q.aggro=1;showDmg(q.x,2.6,q.z,t('zSimit'),'cr')}else{if(!q.wx||Math.hypot(q.wx-q.x,q.wz-q.z)<1.5){q.wx=clampA(q.x+(Math.random()-.5)*16);q.wz=clampA(q.z+(Math.random()-.5)*16)}return {x:q.wx,z:q.wz}}}
  return zGoal(q)}
function zBehave(q,dt,ax,az,d,G){q.bt=(q.bt||0)-dt;const ty=q.type;let m=1,px=-az,pz=ax;
  if(P.confT>0&&ty!=='boss'){if(q.cfa===undefined||Math.random()<.03)q.cfa=Math.random()*6.28;return [Math.sin(q.cfa),Math.cos(q.cfa),.7]}
  if(ty==='kardan'&&G===P){if(d<5){ax=-ax*.5;az=-az*.5;m=.6}else if(d<9){ax=px*.4;az=pz*.4;m=.5}if(q.bt<=0&&d<13&&q.rise>=1){q.bt=2.8+Math.random();lob('snow',q.x,q.z,clampA(P.x+P.mvx*.8),clampA(P.z+P.mvz*.8),1,1.5)}return [ax,az,m]}
  if(ty==='buz'){if(q.vxs===undefined){q.vxs=ax;q.vzs=az}const k=Math.min(1,dt*1.3);q.vxs+=(ax-q.vxs)*k;q.vzs+=(az-q.vzs)*k;return [q.vxs,q.vzs,1.25]}
  if(ty==='ogr'){const w=Math.sin(time*2.3+q.ph*3)*.55;ax+=px*w;az+=pz*w;if(q.nap>0){q.nap-=dt;m=0}else if(q.bt<=0){q.bt=4+Math.random()*5;if(Math.random()<.25&&d>5)q.nap=.8}}
  else if(ty==='spor'){if(q.bt<=0){q.run=!q.run;q.bt=q.run?1.1:.7}m=q.run?1.45:.45}
  else if(ty==='prof'&&G===P){if(d<6.5){ax=-ax*.6;az=-az*.6;m=.7}else if(d<11){ax=px*.5;az=pz*.5;m=.5}
    if(q.bt<=0&&d<13&&q.rise>=1){q.bt=3+Math.random();const T=d/12;q.flash=.12;shoot('chalk',q.x,1.3*q.s,q.z,(P.x+P.mvx*T*2-q.x)/d*12,0,(P.z+P.mvz*T*2-q.z)/d*12,{life:1.6,r:.55})}}
  else if(ty==='hdm'&&G===P){if(q.lunge>0){q.lunge-=dt;m=3.4}else if(q.bt<=0&&d<3.2){q.lunge=.32;q.bt=2.8;q.flash=.1}}
  else if(ty==='kurt'&&G===P){if(q.lunge>0){q.lunge-=dt;m=2.8}else{if(d>4){const k=.7;ax=ax*(1-k)+px*k*(q.ph>3?1:-1);az=az*(1-k)+pz*k*(q.ph>3?1:-1)}if(q.bt<=0&&d<8){q.lunge=.45;q.bt=2.4}}}
  else if(ty==='teyze'&&G===P){if(d<6){ax=-ax;az=-az;m=.8}else if(d<9){ax=px*.6;az=pz*.6;m=.5}
    if(q.bt<=0&&d<12&&q.rise>=1){q.bt=2.4+Math.random()*.8;shoot('terlik',q.x,1.2,q.z,(P.x-q.x)/d*12.5,0,(P.z-q.z)/d*12.5,{life:1.6,r:.6});if(Math.random()<.35)showDmg(q.x,2.4,q.z,rnd(t('zTeyzeL').split('|')),'')}}
  else if(ty==='bisiklet'&&G===P){if(q.lunge>0){q.lunge-=dt;ax=q.lx;az=q.lz;m=1.7}else{const want=6;const k=d>want+1?.35:d<want-1?-.2:0;const s=q.ph>3?1:-1;ax=ax*k+px*s;az=az*k+pz*s;m=1;if(q.bt<=0&&d<11){q.bt=3+Math.random();q.lunge=.7;const l=Math.hypot(P.x-q.x,P.z-q.z)||1;q.lx=(P.x-q.x)/l;q.lz=(P.z-q.z)/l;sfx('bell')}}}
  else if(ty==='simitci'&&q.aggro)m=1.5;
  else if(ty==='dilenci'){if(q.aggro)m=1.15;else if(G!==P){m=.8;if(G.type==='jet'&&Math.hypot(G.x-q.x,G.z-q.z)<.9){const k=U.indexOf(G);if(k>=0){killPick(G);U.splice(k,1);q.loot=(q.loot||0)+1;showDmg(q.x,2.3,q.z,t('zSteal'),'hp')}}}}
  else if(ty==='boss')m=bossAI(q,dt,d);
  return [ax,az,m]}
function bossSmash(q){for(let i=COL.length-1;i>=0;i--){const c=COL[i];if(!c.soft)continue;const d=Math.hypot(c.x-q.x,c.z-q.z);if(d<c.r+q.r*1.05){if(c.tree)toppleTree(c,q.x,q.z);else if(time-(c.hitT||-9)>.6){c.hitT=time;puff(c.x,1,c.z,0xbcaaa4,8,4);crunch(260,.12)}}}
  for(const b of BR.slice())if(!b.dead&&b.pop>=1&&Math.hypot(b.x-q.x,b.z-q.z)<b.r+q.r)hitBreakable(b,99,b.x-q.x,b.z-q.z)}
function bossRage(q){q.enr=1;q.flash=.6;ringFx(q.x,q.z,0xff3d3d,7);shake=.8;sfx('roar');flashEl('flash',.25);showDmg(q.x,4.4,q.z,t('bRage'+(q.bk||1)),'cr');for(let i=0;i<3;i++)puff(q.x,2.2,q.z,0x1f2447,10,5)}
function bossAI(q,dt,d){bossSmash(q);const k=q.bk||1,hpf=q.hp/q.max,rage=hpf<.5?1.45:1;if(hpf<.5&&!q.enr&&q.rise>=1)bossRage(q);if(q.enr&&Math.random()<dt*3)puff(q.x+(Math.random()-.5)*1.4,2.6*q.s*.6,q.z+(Math.random()-.5)*1.4,0x1f2447,1,1.2);q.at=(q.at===undefined?2.5:q.at)-dt*rage;
  if(q.cast>0){q.cast-=dt;if(q.cast<=0)bossFire(q);return q.dash?0:0}
  if(q.dash>0){q.dash-=dt;q.x+=q.dx*24*dt;q.z+=q.dz*24*dt;if(Math.hypot(P.x-q.x,P.z-q.z)<1.6)hurt();
    if(COL.some(c=>!c.soft&&Math.hypot(c.x-q.x-q.dx*1.6,c.z-q.z-q.dz*1.6)<c.r+.8)||Math.abs(q.x)>A-1||Math.abs(q.z)>A-1){q.dash=0;q.stun=1.8;shake=.5;crunch(300,.4);showDmg(q.x,3.5,q.z,t('zDizzy'),'cr')}return 0}
  if(q.at<=0){const abil=bossPick(q,k,d);q.ab=abil;q.at=bossCd(k,abil);
    if(abil==='slam'){q.cast=1.1;q.tm=tele('c',q.x,q.z,k===5?6.5:5.2,1.1)}
    else if(abil==='charge'){const l=d||1;q.dx=(P.x-q.x)/l;q.dz=(P.z-q.z)/l;q.cast=.9;tele('l',q.x,q.z,2.4,.9,Math.atan2(q.dx,q.dz),22);sfx('boss')}
    else if(abil==='melon'||abil==='snowball'){q.cast=.35}
    else if(abil==='fan'){q.cast=.4;q.flash=.2}
    else if(abil==='papers'){q.cast=.3}
    else if(abil==='call'){q.cast=.3}
    else if(abil==='whistle'){q.cast=.25;sfx('bell')}
    else if(abil==='shout'){q.cast=.9;q.tm=tele('c',q.x,q.z,6.2,.9);q.flash=.3}
    else if(abil==='tomato'||abil==='blizzard'||abil==='clone'||abil==='ice'){q.cast=.45;q.flash=.2}}
  return 1}
function bossPick(q,k,d){if(q.ab==='charge2'){q.ab='';return 'charge'}q.n=(q.n||0)+1;const n=q.n;if(q.enr){if(k===1&&n%4===2)return 'charge';if(k===2&&n%4===2){q.at2=1;return 'charge'}if(k===3&&n%3===1)return 'tomato';if(k===4&&n%3===1)return 'shout';if(k===5&&n%5===2)return 'clone';if(k===6&&n%4===1)return n%8===1?'blizzard':'ice'}else if(k===4&&n%5===4)return 'shout';
  if(k===1)return n%3===0?'whistle':'slam';if(k===2)return n%3===0?'call':'charge';if(k===3)return n%4===0?'call':'melon';
  if(k===4)return n%3===0?'call':'fan';if(k===6)return ['snowball','slam','snowball','call'][n%4];return ['papers','fan','slam','papers','charge','call'][n%6]}
function bossCd(k,a){return {shout:3.2,tomato:3.4,clone:4.5,ice:3.2,blizzard:5,slam:3.6,charge:3.8,melon:3,fan:2.4,papers:3.4,call:4,whistle:4,snowball:2.8}[a]*(k===5?.85:1)}
function bossFire(q){const a=q.ab,k=q.bk||1;
  if(a==='slam'){ringFx(q.x,q.z,0xff5252,k===5?6.5:5.2);shake=.6;crunch(260,.5);sfx('roar');if(Math.hypot(P.x-q.x,P.z-q.z)<(k===5?6.5:5.2))hurt();for(const b of BR.slice())if(Math.hypot(b.x-q.x,b.z-q.z)<5)hitBreakable(b,99,b.x-q.x,b.z-q.z)}
  else if(a==='charge'){q.dash=.95;sfx('boss');if(k===2){showDmg(q.x,3.6,q.z,t('zHonk'),'cr');if(q.at2){q.at2=0;q.ab='charge2';q.at=Math.min(q.at,1.4)}}}
  else if(a==='shout'){ringFx(q.x,q.z,0xd96ad0,6.2);shake=.5;sfx('roar');showDmg(q.x,4.2,q.z,rnd(t('zShout').split('|')),'cr');const d=Math.hypot(P.x-q.x,P.z-q.z);if(d<6.2){hurt();const l=d||1;P.x=clampA(P.x+(P.x-q.x)/l*2.4);P.z=clampA(P.z+(P.z-q.z)/l*2.4)}}
  else if(a==='tomato'){const n=8;for(let i=0;i<n;i++){const tx=clampA(P.x+(i?(Math.random()-.5)*11:0)),tz=clampA(P.z+(i?(Math.random()-.5)*11:0));lob('melon',q.x,q.z,tx,tz,1+Math.random()*.5,1.2)}showDmg(q.x,4,q.z,t('zTomato'),'cr')}
  else if(a==='clone'){showDmg(q.x,4.4,q.z,t('zClone'),'cr');sfx('boss');for(let i=0;i<3;i++){const z=spawnZombie('prof',clampA(q.x+(Math.random()-.5)*6),clampA(q.z+(Math.random()-.5)*6));if(z){z.rise=1;puff(z.x,1.4,z.z,0xfbf8ef,10,4)}}}
  else if(a==='ice'){for(let i=0;i<3;i++){const tx=clampA(P.x+(i?(Math.random()-.5)*8:0)),tz=clampA(P.z+(i?(Math.random()-.5)*8:0));ICE.push({x:tx,z:tz,r:2.4,t:7});tele('c',tx,tz,2.4,7);puff(tx,.4,tz,0xcff4ff,8,3)}showDmg(q.x,4,q.z,t('zIce'),'cr')}
  else if(a==='blizzard'){P.chillT=6;showDmg(q.x,4.4,q.z,t('zBliz'),'cr');sfx('roar');shake=.4;const z=spawnZombie('kardan',clampA(q.x+3),clampA(q.z));if(z)z.rise=1}
  else if(a==='melon'){const n=q.hp/q.max<.5?5:3;for(let i=0;i<n;i++){const ox=i?(Math.random()-.5)*7:0,oz=i?(Math.random()-.5)*7:0;lob('melon',q.x,q.z,clampA(P.x+P.mvx*1.2+ox),clampA(P.z+P.mvz*1.2+oz),1.1+i*.12,1.9)}showDmg(q.x,4,q.z,t('zMelon'),'cr')}
  else if(a==='snowball'){const n=q.hp/q.max<.5?7:5;for(let i=0;i<n;i++){const ox=i?(Math.random()-.5)*9:0,oz=i?(Math.random()-.5)*9:0;lob('snow',q.x,q.z,clampA(P.x+ox),clampA(P.z+oz),1+i*.1,1.7)}showDmg(q.x,4,q.z,t('zSnow'),'cr')}
  else if(a==='fan'){const base=Math.atan2(P.x-q.x,P.z-q.z),n=q.hp/q.max<.5?7:5;for(let i=0;i<n;i++){const ang=base+(i-(n-1)/2)*.2;shoot(k===5?'paper':'terlik',q.x,1.6,q.z,Math.sin(ang)*13,0,Math.cos(ang)*13,{life:2,r:.65})}if(k===5)showDmg(q.x,4,q.z,t('zCopy'),'cr');else if(Math.random()<.5)showDmg(q.x,4,q.z,rnd(t('zTeyzeL').split('|')),'cr')}
  else if(a==='papers'){const n=q.hp/q.max<.5?9:6;for(let i=0;i<n;i++){const tx=clampA(P.x+(i?(Math.random()-.5)*10:0)),tz=clampA(P.z+(i?(Math.random()-.5)*10:0));const T=1.2+Math.random()*.4,m=tele('c',tx,tz,1.6,T);shoot('paper',tx,12,tz,0,-11.7/T,0,{g:0,life:T+.4,ar:1.6,mk:m})}}
  else if(a==='call'||a==='whistle'){const ty=k===1?'spor':k===2?'dilenci':k===3?'simitci':k===4?'teyze':k===6?rnd(['kardan','buz']):rnd(['bisiklet','teyze','spor']);for(let i=0;i<(k===5?3:2);i++){const z=spawnZombie(ty,clampA(q.x+(Math.random()-.5)*5),clampA(q.z+(Math.random()-.5)*5));if(z&&ty==='dilenci')z.aggro=1;if(z&&ty==='simitci')z.aggro=1}}}
