/* ===== Zombie v2: organic student zombie with GPU limb animation ===== */
const ZB_PIV=[[0,.58,0],[0,1.1,.22],[-.33,1.02,.16],[.33,1.02,.16],[-.13,.56,0],[.13,.56,0],[-.24,1.06,-.1]];
const ZV_VERT=`attribute float aBone;attribute vec4 aAnim;uniform float uWind;uniform vec3 uPiv[7];uniform vec4 uArmB;uniform float uStyle;
vec3 zr(vec3 p,vec3 a){float c=cos(a.x),s=sin(a.x);p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);c=cos(a.z);s=sin(a.z);p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);c=cos(a.y);s=sin(a.y);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
vec3 zPiv(float b){if(b<.5)return uPiv[0];if(b<1.5)return uPiv[1];if(b<2.5)return uPiv[2];if(b<3.5)return uPiv[3];if(b<4.5)return uPiv[4];if(b<5.5)return uPiv[5];return uPiv[6];}
vec3 zAng(float b,vec4 A){float ph=A.x,mv=A.y,at=A.z,ht=A.w;
 if(b<.5)return vec3(at*.32-ht*.35+sin(ph*2.)*.03,sin(ph)*.1*mv,sin(ph)*.12*mv+sin(ph*.5)*.04);
 if(b<1.5)return uStyle>.5?vec3(-abs(sin(ph*.9))*.5*(.4+at)-ht*.3,0.,0.):vec3(sin(ph*.5+1.)*.16-ht*.5+at*.2,sin(ph*.31)*.3,.22*(1.-uStyle)+sin(ph)*.14*mv+sin(ph*.7)*.06);
 if(b<2.5)return vec3(uArmB.x+sin(ph+.6)*.3*mv+sin(ph*.9)*.08-at*.9+ht*.5,0.,uArmB.z-.08+sin(ph*.8)*.06);
 if(b<3.5)return vec3(uArmB.y+sin(ph+2.2)*.16*mv-at*.5+ht*.4,0.,uArmB.w+.06);
 if(b<4.5)return vec3(sin(ph)*.62*mv,0.,-.04);
 if(b<5.5)return vec3(-sin(ph)*.38*mv,0.,.05);
 return vec3(-sin(ph)*.25*mv+at*.3,0.,cos(ph)*.2*mv);}
vec3 zDeform(vec3 p,bool isN){vec4 A=aAnim;float b=aBone;vec3 pv=zPiv(b);vec3 q=isN?zr(p,zAng(b,A)):zr(p-pv,zAng(b,A))+pv;
 if(b<3.5||b>5.5){if(b>.5){vec3 p0=zPiv(0.);q=isN?zr(q,zAng(0.,A)):zr(q-p0,zAng(0.,A))+p0;}}
 if(!isN)q.y+=abs(cos(A.x))*.07*A.y;return q;}
`;
function zUni(piv,arm,style){return {uPiv:{value:(piv||ZB_PIV).map(p=>new THREE.Vector3(p[0],p[1],p[2]))},uArmB:{value:new THREE.Vector4(...(arm||[0,0,0,0]))},uStyle:{value:style||0}}}
const ZNF={value:1};const ZNF_GL='uniform float uNF;\n';const ZNF_MAIN='{float vd=1.0/gl_FragCoord.w;float lim=uNF*4.2;if(vd<lim){float h=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(h>max(0.,(vd-lim*.45)/(lim*.55)))discard;}}';
function zFadeFS(s){s.uniforms.uNF=ZNF;s.fragmentShader=ZNF_GL+s.fragmentShader.replace('void main() {','void main() {\n'+ZNF_MAIN)}
function zToon(piv,arm,style){const m=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm}),U=zUni(piv,arm,style);
  toonify(m,'zv2',{vert:ZV_VERT,vbody:'transformed=zDeform(transformed,false);',vnorm:'objectNormal=zDeform(objectNormal,true);'});const ob=m.onBeforeCompile;m.onBeforeCompile=s=>{ob(s);Object.assign(s.uniforms,U);zFadeFS(s)};m.userData.U=U;return m}
function zOutMat(U){const m=new THREE.MeshBasicMaterial({color:0x2a1c2e,side:THREE.BackSide});U=U||zUni();
  m.onBeforeCompile=s=>{s.uniforms.uWind=TU.uWind;Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+ZV_VERT).replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=zDeform(transformed,false);');zFadeFS(s)};
  m.customProgramCacheKey=()=>'zout2';return m}
function zOgrParts(){const HD=0xff00fe,SK=0xb4d69c,SK2=0x9cbf84,BR=0x9a78b8,J=0x55657d,HR=0x3a2a33,W=0xf4efe6,D=0x231a24,PH=0xe53935;
  const legs=s=>[Cp(J,s*.13,.56,0,s*.14,.17,.02,.125,.1,{k:.02}),E(SK,s*.14,.37,.1,.06,.05,.03,{op:'paint'}),Rb(s<0?0x6d4c41:W,s*.14,.085,.06,.11,.07,.17,.06,{k:.02}),Rb(0xd7ccc8,s*.14,.03,.06,.12,.025,.18,.02,{k:.01})].concat(s>0?[Cp(W,s*.16,.14,.16,s*.23,.02,.24,.012,.012,{k:.005})]:[]);
  const torso=[E(J,0,.63,0,.25,.15,.2,{k:.04}),E(HD,0,.85,.05,.3,.26,.24,{rot:[.32,0,0],k:.07}),E(HD,0,1.0,.12,.34,.15,.22,{rot:[.45,0,0],k:.08}),E(HD,0,1.02,-.07,.2,.12,.12,{k:.05}),
    E(0,0,.66,.2,.05,.05,.05,{op:'sub',k:.02}),E(0,-.18,.68,.14,.045,.05,.05,{op:'sub',k:.02}),E(0,.2,.7,-.12,.05,.05,.05,{op:'sub',k:.02}),
    E(shade(0x7b4a3a,-.2),.12,.92,.26,.07,.05,.04,{op:'paint'}),E(0x7a5230,-.1,.86,.27,.06,.07,.04,{op:'paint'}),E(SK2,.18,.78,.22,.05,.04,.04,{op:'paint'}),
    Cp(SK,0,1.0,.16,0,1.16,.22,.08,.075,{k:.03})];
  const head=[E(SK,0,1.34,.3,.38,.34,.34,{rot:[0,0,.12],k:.04}),E(SK,-.15,1.22,.46,.15,.12,.12,{k:.07}),E(SK,.16,1.2,.45,.16,.13,.12,{k:.07}),E(SK,.37,1.34,.3,.06,.08,.06,{k:.03}),E(SK,-.37,1.36,.3,.06,.08,.06,{k:.03}),
    E(HR,0,1.42,.26,.4,.33,.37,{clip:[0,-.55,.84,-.5],k:.01})];
  const HT=[[-.28,.1,.13,-.2,.1],[-.12,.18,.16,-.05,.14],[.05,.2,.15,.1,.17],[.2,.15,.12,.28,.08],[.3,.02,.1,.42,-.02],[-.33,-.05,.1,-.45,-.08],[0,.08,-.05,.03,-.12],[-.18,0,-.12,-.3,-.18],[.18,-.02,-.14,.28,-.2]];
  for(const t of HT){const x=t[0],z0=.24+t[1]*.4;head.push(Cp(HR,x,1.6-Math.abs(x)*.25,z0,t[3],1.62+t[2]-Math.abs(x)*.3,z0+t[4],.075,.02,{k:.025}))}
  head.push(Tr(PH,0,1.36,.28,.41,.034,{rot:[Math.PI/2,0,0],clip:[0,-1,0,-1.36],k:.01}),Rb(0x2b2b33,-.41,1.33,.28,.05,.1,.1,.05,{k:.015}),Rb(0x2b2b33,.41,1.33,.28,.05,.1,.1,.05,{k:.015}),E(PH,.46,1.33,.28,.02,.07,.07,{op:'paint'}),E(PH,-.46,1.33,.28,.02,.07,.07,{op:'paint'}),
    E(SK,0,1.27,.64,.03,.03,.03,{k:.03}),E(0x6fae5a,-.2,1.5,.52,.05,.05,.05,{op:'paint'}));
  const face=[E(W,-.14,1.39,.6,.105,.125,.07,{k:.01}),E(D,-.17,1.365,.662,.04,.046,.022,{k:.004}),E(0xffffff,-.185,1.395,.678,.013,.013,.01,{k:.002}),
    E(W,.15,1.35,.59,.085,.09,.06,{k:.01}),E(SK2,.15,1.405,.605,.1,.062,.07,{k:.006,rot:[0,0,-.25]}),E(D,.14,1.33,.645,.032,.03,.02,{k:.004}),
    E(BR,-.14,1.265,.605,.085,.026,.035,{k:.004}),E(BR,.16,1.265,.6,.075,.024,.03,{k:.004}),
    Cp(0x3a1a22,-.1,1.16,.6,.08,1.195,.585,.03,.024,{k:.006}),Rb(W,.025,1.18,.612,.024,.02,.02,.006,{k:.003})];
  const arm=s=>{const x=s*.36;return [Cp(HD,s*.33,1.02,.16,x,.94,.42,.1,.09,{k:.03}),Cp(SK,x,.94,.42,x,.88,.62,.07,.06,{k:.02}),E(SK,x,.86,.7,.08,.065,.09,{k:.03}),
    Cp(SK,x-.03,.84,.76,x-.04,.79,.84,.022,.018,{k:.01}),Cp(SK,x+.02,.84,.77,x+.02,.78,.85,.022,.018,{k:.01}),E(HD,x,.94,.43,.1,.04,.1,{op:'paint'}),E(shade(0x5b6470,-.25),x,.93,.44,.1,.02,.1,{op:'paint'})]};
  const armR=[Cp(HD,.33,1.02,.16,.36,.9,.38,.1,.09,{k:.03}),Cp(SK,.36,.9,.38,.36,.82,.55,.07,.06,{k:.02}),E(SK,.36,.8,.6,.08,.07,.075,{k:.03}),
    Cp(W,.36,.76,.66,.36,.98,.68,.058,.074,{k:.008}),Rb(0x8d6e63,.36,.86,.67,.071,.04,.071,.03,{op:'paint'}),E(W,.36,.99,.68,.08,.025,.08,{k:.01}),E(0x6d4c41,.36,1.01,.68,.05,.02,.05,{op:'paint'})];
  const bag=[Cp(0x4e5d3a,-.24,1.06,-.1,-.3,.86,-.22,.03,.03,{k:.01}),Rb(0x6b7b4f,-.3,.8,-.27,.17,.2,.09,.06,{k:.03,rot:[.1,0,.12]}),Rb(0x5a6a42,-.3,.74,-.35,.11,.07,.03,.03,{k:.02}),E(0xd9a441,-.25,.86,-.36,.04,.04,.03,{op:'paint'})];
  return [torso,head,arm(-1),armR,legs(-1),legs(1),bag,face]}
const ZB_BOX=[[[-.45,.42,-.35],[.45,1.24,.45]],[[-.55,.9,-.18],[.55,1.98,.82]],[[-.52,.7,-.1],[-.18,1.16,.95]],[[.18,.68,0],[.52,1.12,.86]],[[-.32,-.04,-.22],[.06,.72,.32]],[[-.06,-.04,-.22],[.32,.72,.32]],[[-.56,.56,-.5],[-.1,1.12,0]],[[-.28,1.1,.48],[.3,1.55,.72]]];
let ZOGR=null;
function zOgrBase(){if(ZOGR)return ZOGR;const parts=zOgrParts(),D=[];
  parts.forEach((P,b)=>{const d=sdfMeshData(P,ZB_BOX[b][0],ZB_BOX[b][1],b===7?.02:b===1?.044:.05,{ao:b===7?0:1});d.b=b===7?1:b;D.push(d)});
  let nv=0,ni=0;for(const d of D){nv+=d.pos.length/3;ni+=d.idx.length}
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),bone=new Float32Array(nv),hexA=new Uint32Array(nv),aoA=new Float32Array(nv),idx=new Uint32Array(ni);let vo=0,io=0;
  for(const d of D){pos.set(d.pos,vo*3);nor.set(d.nor,vo*3);hexA.set(d.hexA,vo);aoA.set(d.aoA,vo);bone.fill(d.b,vo,vo+d.pos.length/3);for(let i=0;i<d.idx.length;i++)idx[io+i]=d.idx[i]+vo;vo+=d.pos.length/3;io+=d.idx.length}
  return ZOGR={pos,nor,bone,hexA,aoA,idx,col:new Float32Array(nv*3)}}
function zOgrGeo(hood){const Z_=zOgrBase(),col=sdRecolor(Z_,{0xff00fe:hood}),g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(Z_.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(Z_.nor,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('aBone',new THREE.BufferAttribute(Z_.bone,1));g.setIndex(new THREE.BufferAttribute(Z_.idx,1));g.computeBoundingSphere();
  const q=new Float32Array(Z_.pos.length);for(let i=0;i<q.length;i++)q[i]=Z_.pos[i]+Z_.nor[i]*.02;const l=new THREE.BufferGeometry();l.setAttribute('position',new THREE.BufferAttribute(q,3));l.setAttribute('normal',new THREE.BufferAttribute(Z_.nor,3));l.setAttribute('aBone',g.attributes.aBone);l.setIndex(g.index);l.computeBoundingSphere();
  return {f:g,l}}
let ZMAT=null,ZOUT=null;
function zV2Pool(hood,cap,colorFn){if(!ZMAT){ZMAT=zToon();ZOUT=zOutMat()}const G=zOgrGeo(hood),pool=new Pool(G.f,null,cap,ZMAT,{rs:true,color:colorFn});
  pool.l=new THREE.InstancedMesh(G.l,ZOUT,cap);pool.l.frustumCulled=false;pool.l.count=0;scene.add(pool.l);
  const A=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4);A.setUsage(THREE.DynamicDrawUsage);G.f.setAttribute('aAnim',A);G.l.setAttribute('aAnim',A);pool.aA=A;pool.anim=zAnimV2;pool.m.castShadow=!!gq().dyn;return pool}
function zAnimV2(q,a,i){const dt=gfxDt||.016;if(q._lx===undefined){q._lx=q.x;q._lz=q.z;q.wph=Math.random()*6;q.mvs=0}
  const d=Math.hypot(q.x-q._lx,q.z-q._lz);q._lx=q.x;q._lz=q.z;const v=d/Math.max(dt,1e-3)/Math.max(.5,q.s);q.mvs+=(Math.min(1,v/2.2)-q.mvs)*Math.min(1,dt*8);
  q.wph+=d<1.5?d/(.42*q.s)*Math.PI:0;if(!(q.stun>50))q.wph+=dt*1.6;
  const pd=P?Math.hypot(P.x-q.x,P.z-q.z):99,atk=!q.dead&&pd<2.2*q.s?.5+.5*Math.sin(time*7+q.ph):0;
  a[i*4]=q.wph;a[i*4+1]=q.dead?0:q.mvs;a[i*4+2]=atk;a[i*4+3]=Math.max(0,Math.min(1,q.flash*6))+(q.dead?Math.min(1,q.dt*3):0)}
function zMerge(D){let nv=0,ni=0;for(const d of D){nv+=d.pos.length/3;ni+=d.idx.length}
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),bone=new Float32Array(nv),hexA=new Uint32Array(nv),aoA=new Float32Array(nv),idx=new Uint32Array(ni);let vo=0,io=0;
  for(const d of D){pos.set(d.pos,vo*3);nor.set(d.nor,vo*3);hexA.set(d.hexA,vo);aoA.set(d.aoA,vo);bone.fill(d.b,vo,vo+d.pos.length/3);for(let i=0;i<d.idx.length;i++)idx[io+i]=d.idx[i]+vo;vo+=d.pos.length/3;io+=d.idx.length}
  return {pos,nor,bone,hexA,aoA,idx}}
function zGeoFrom(Z_,map,t){const col=sdRecolor(Z_,map||{}),g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(Z_.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(Z_.nor,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('aBone',new THREE.BufferAttribute(Z_.bone,1));g.setIndex(new THREE.BufferAttribute(Z_.idx,1));g.computeBoundingSphere();
  const q=new Float32Array(Z_.pos.length);for(let i=0;i<q.length;i++)q[i]=Z_.pos[i]+Z_.nor[i]*(t||.02);const l=new THREE.BufferGeometry();l.setAttribute('position',new THREE.BufferAttribute(q,3));l.setAttribute('normal',new THREE.BufferAttribute(Z_.nor,3));l.setAttribute('aBone',g.attributes.aBone);l.setIndex(g.index);l.computeBoundingSphere();return {f:g,l}}
function zPoolFrom(G,cap,colorFn,piv,arm,style){const mat=zToon(piv,arm,style),om=zOutMat(mat.userData.U),pool=new Pool(G.f,null,cap,mat,{rs:true,color:colorFn});
  pool.l=new THREE.InstancedMesh(G.l,om,cap);pool.l.frustumCulled=false;pool.l.count=0;scene.add(pool.l);
  const A=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4);A.setUsage(THREE.DynamicDrawUsage);G.f.setAttribute('aAnim',A);G.l.setAttribute('aAnim',A);pool.aA=A;pool.anim=zAnimV2;pool.m.castShadow=!!gq().dyn;return pool}
