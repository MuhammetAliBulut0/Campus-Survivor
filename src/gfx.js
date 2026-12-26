/* ===== GFX v2: toon shading, quality presets, post-processing ===== */
const GQL=['low','med','high','ultra'];
const GQD={low:{pr:1,post:0,msaa:0,bloom:0,dyn:0,sm:1024,grass:.5},med:{pr:1.5,post:1,msaa:0,bloom:1,dyn:0,sm:2048,grass:1},high:{pr:2,post:1,msaa:1,bloom:1,dyn:1,sm:2048,grass:1},ultra:{pr:2,post:1,msaa:1,bloom:2,dyn:1,sm:4096,grass:1.6}};
let GQK=null;
function gqk(){if(!GQK){let v=null;const mq=location.search.match(/gq=(\w+)/);if(mq&&GQL.includes(mq[1]))return GQK=mq[1];try{v=JSON.parse(localStorage.getItem('kzg3d-v2')||'{}').gq}catch(e){}GQK=GQL.includes(v)?v:(touch?'med':'high')}return GQK}
function gq(){return GQD[gqk()]}

/* toon shader upgrade: soft two-band ramp with coloured terminator, rim light, painterly breakup */
const TU={uTint:{value:new THREE.Color(.42,.38,.56)},uRim:{value:.32},uRimC:{value:new THREE.Color(0xfff0d8)},uPaint:{value:1},uWind:{value:0}};
const GLNOISE='float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\nfloat pn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
const GLGRAD='vec3 getGradientIrradiance(vec3 normal,vec3 lightDirection){float d=dot(normal,lightDirection);float a=smoothstep(-.04,.10,d);float b=smoothstep(.50,.62,d);return mix(uTint,vec3(.94),a)+vec3(.08)*b;}\n';
function toonify(m,key,o){o=o||{};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,TU);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;\n'+(o.vert||'')).replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n{vec4 w4=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nw4=instanceMatrix*w4;\n#endif\nvWP=(modelMatrix*w4).xyz;}');
    if(o.vbody)s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+o.vbody).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+(o.vnorm||''));
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;uniform vec3 uTint;uniform float uRim;uniform vec3 uRimC;uniform float uPaint;\n'+GLNOISE)
      .replace('#include <gradientmap_pars_fragment>',o.tint?GLGRAD.replace('mix(uTint,','mix('+o.tint+','):GLGRAD)
      .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=1.0+((pn(vWP*1.3)-.5)*.11+(pn(vWP*5.7)-.5)*.06)*uPaint;')
      .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','{vec3 vd=normalize(vViewPosition);float fr=1.0-max(dot(normal,vd),0.0);\n#if NUM_DIR_LIGHTS > 0\nfloat lf=.35+.65*max(dot(normal,directionalLights[0].direction)+.35,0.0);\n#else\nfloat lf=1.0;\n#endif\noutgoingLight+=uRimC*smoothstep(.58,.92,fr)*uRim*lf*'+(o.rimK||'1.0')+';}\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );')};
  m.customProgramCacheKey=()=>'tv2'+(key||'');return m}
function toonMat(o){const m=new THREE.MeshToonMaterial(Object.assign({vertexColors:true,gradientMap:gm},o||{}));return toonify(m,'')}
toonify(TOON,'');toonify(TOONV,'');toonify(TOONI,'');
const CHAR=toonify(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm}),'char',{tint:'vec3(.66,.6,.74)',rimK:'1.25'});
OUT.color.setHex(0x2a1c2e);OUTV.color.setHex(0x2a1c2e);OUTI.color.setHex(0x2a1c2e);

/* geometry helpers for SDF parts */
function sdGeo(P,b0,b1,h,o){const d=sdfMeshData(P,b0,b1,h,o),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(d.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(d.nor,3));g.setAttribute('color',new THREE.BufferAttribute(d.col,3));g.setIndex(d.idx);g.computeBoundingSphere();return g}
function hullGeo(g,t){const p=g.attributes.position.array,n=g.attributes.normal.array,q=new Float32Array(p.length);for(let i=0;i<p.length;i++)q[i]=p[i]+n[i]*t;const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.BufferAttribute(q,3));h.setAttribute('normal',new THREE.BufferAttribute(n,3));h.setIndex(g.index);h.computeBoundingSphere();return h}
function sdPart(P,b0,b1,h,t,o){const g=sdGeo(P,b0,b1,h,o);return {f:g,l:t>0?hullGeo(g,t):null}}
function partMesh(G,mat,omat){const m=new THREE.Mesh(G.f,mat||TOON);m.receiveShadow=true;if(G.l){const l=new THREE.Mesh(G.l,omat||OUT);m.add(l)}return m}

/* soft contact shadow texture */
const blobTex=canvasTex(128,128,(x,W)=>{const g=x.createRadialGradient(W/2,W/2,0,W/2,W/2,W/2);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.35,'rgba(0,0,0,.78)');g.addColorStop(.7,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,W)});

/* ===== post-processing ===== */
const PP={rt:null,b1:null,b2:null,b3:null,b4:null,w:0,h:0,scene:new THREE.Scene(),cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad:null,mats:{}};
const PPV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const GRADE={kampus:{lift:[0,0,.012],gain:[.98,.96,.94],sat:1.12,con:1.13,sh:[.02,0,.05],hi:[1.0,.97,.93],vig:.22,bloom:.18,th:.9}};
const PPU={tCol:{value:null},tBloom:{value:null},uPx:{value:new THREE.Vector2()},uFx:{value:1},uBloom:{value:.4},uLift:{value:new THREE.Vector3()},uGain:{value:new THREE.Vector3(1,1,1)},uSat:{value:1},uCon:{value:1},uSh:{value:new THREE.Vector3()},uHi:{value:new THREE.Vector3(1,1,1)},uVig:{value:.25},uNight:{value:0}};
function ppInit(){if(PP.quad)return;
  PP.mats.bright=new THREE.ShaderMaterial({uniforms:{tCol:{value:null},uPx:{value:new THREE.Vector2()},uTh:{value:.8}},vertexShader:PPV,depthTest:false,depthWrite:false,
    fragmentShader:'uniform sampler2D tCol;uniform vec2 uPx;uniform float uTh;varying vec2 vUv;void main(){vec3 c=texture2D(tCol,vUv+uPx*vec2(-1,-1)).rgb+texture2D(tCol,vUv+uPx*vec2(1,-1)).rgb+texture2D(tCol,vUv+uPx*vec2(-1,1)).rgb+texture2D(tCol,vUv+uPx*vec2(1,1)).rgb;c*=.25;float l=max(c.r,max(c.g,c.b));float k=smoothstep(uTh,uTh+.22,l);gl_FragColor=vec4(c*k,1.);}'});
  PP.mats.blur=new THREE.ShaderMaterial({uniforms:{tCol:{value:null},uDir:{value:new THREE.Vector2()}},vertexShader:PPV,depthTest:false,depthWrite:false,
    fragmentShader:'uniform sampler2D tCol;uniform vec2 uDir;varying vec2 vUv;void main(){vec3 c=texture2D(tCol,vUv).rgb*.227;c+=(texture2D(tCol,vUv+uDir*1.385).rgb+texture2D(tCol,vUv-uDir*1.385).rgb)*.316;c+=(texture2D(tCol,vUv+uDir*3.231).rgb+texture2D(tCol,vUv-uDir*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}'});
  PP.mats.comp=new THREE.ShaderMaterial({uniforms:PPU,vertexShader:PPV,depthTest:false,depthWrite:false,
    fragmentShader:`uniform sampler2D tCol,tBloom;uniform vec2 uPx;uniform float uFx,uBloom,uSat,uCon,uVig,uNight;uniform vec3 uLift,uGain,uSh,uHi;varying vec2 vUv;
float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 fxaa(vec2 uv){vec3 nw=texture2D(tCol,uv+vec2(-1.,-1.)*uPx).rgb,ne=texture2D(tCol,uv+vec2(1.,-1.)*uPx).rgb,sw=texture2D(tCol,uv+vec2(-1.,1.)*uPx).rgb,se=texture2D(tCol,uv+vec2(1.,1.)*uPx).rgb,m=texture2D(tCol,uv).rgb;
float lnw=lu(nw),lne=lu(ne),lsw=lu(sw),lse=lu(se),lm=lu(m),mn=min(lm,min(min(lnw,lne),min(lsw,lse))),mx=max(lm,max(max(lnw,lne),max(lsw,lse)));
vec2 d=vec2(-((lnw+lne)-(lsw+lse)),((lnw+lsw)-(lne+lse)));float r=max((lnw+lne+lsw+lse)*.03125,.0078125);float rc=1./(min(abs(d.x),abs(d.y))+r);d=clamp(d*rc,-8.,8.)*uPx;
vec3 a=.5*(texture2D(tCol,uv+d*(1./3.-.5)).rgb+texture2D(tCol,uv+d*(2./3.-.5)).rgb);vec3 b=a*.5+.25*(texture2D(tCol,uv-d*.5).rgb+texture2D(tCol,uv+d*.5).rgb);float lb=lu(b);return (lb<mn||lb>mx)?a:b;}
void main(){vec3 c=uFx>.5?fxaa(vUv):texture2D(tCol,vUv).rgb;
c+=texture2D(tBloom,vUv).rgb*uBloom;
c=c*uGain+uLift*(1.-c);
float l=lu(c);c=mix(vec3(l),c,uSat);
c=mix(c,c*uHi,smoothstep(.45,1.,l));c+=uSh*(1.-smoothstep(0.,.45,l))*.6;
c=(c-.5)*uCon+.5;
c=c/(1.+max(c-1.,0.)*.6);
vec2 q=vUv-.5;c*=1.-uVig*dot(q,q)*1.6;
gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
  PP.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),PP.mats.comp);PP.quad.frustumCulled=false;PP.scene.add(PP.quad)}
function ppResize(){const s=renderer.getDrawingBufferSize(new THREE.Vector2()),w=s.x|0,h=s.y|0;if(PP.rt&&PP.w===w&&PP.h===h&&PP.ms===!!gq().msaa)return;
  for(const k of ['rt','b1','b2','b3','b4'])if(PP[k]){PP[k].dispose();PP[k]=null}
  PP.w=w;PP.h=h;PP.ms=!!gq().msaa;const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false};
  if(PP.ms&&renderer.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget){PP.rt=new THREE.WebGLMultisampleRenderTarget(w,h,o);PP.rt.samples=4}else{PP.rt=new THREE.WebGLRenderTarget(w,h,o);PP.ms=false}
  if(renderer.capabilities.isWebGL2||renderer.extensions.get('WEBGL_depth_texture')){const dt=new THREE.DepthTexture(w,h);dt.type=THREE.UnsignedIntType;PP.rt.depthTexture=dt}
  const ob={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,depthBuffer:false};
  PP.b1=new THREE.WebGLRenderTarget(Math.max(1,w>>2),Math.max(1,h>>2),ob);PP.b2=PP.b1.clone();PP.b3=new THREE.WebGLRenderTarget(Math.max(1,w>>3),Math.max(1,h>>3),ob);PP.b4=PP.b3.clone()}
function ppPass(mat,dst){PP.quad.material=mat;renderer.setRenderTarget(dst);renderer.render(PP.scene,PP.cam)}
let gfxDt=.016;
function gfxGrade(){const G=GRADE.kampus,n=typeof night==='number'?night:0;
  PPU.uLift.value.fromArray(G.lift);PPU.uGain.value.fromArray(G.gain);PPU.uSat.value=G.sat-n*.12;PPU.uCon.value=G.con;PPU.uSh.value.fromArray(G.sh);PPU.uHi.value.fromArray(G.hi);PPU.uVig.value=G.vig+n*.12;PPU.uBloom.value=G.bloom*(1+n*.6);PP.mats.bright.uniforms.uTh.value=G.th-n*.18}
function gfxRender(){const Q=gq();renderer.info.autoReset=false;renderer.info.reset();
  if(!Q.post){renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,camera);if(vm&&vm.root.visible){renderer.clearDepth();renderer.render(vmScene,camera)}return}
  ppInit();ppResize();gfxGrade();
  renderer.setRenderTarget(PP.rt);renderer.clear();renderer.render(scene,camera);if(vm&&vm.root.visible){renderer.clearDepth();renderer.render(vmScene,camera)}
  let bl=PP.b1;
  if(Q.bloom){const br=PP.mats.bright,bu=PP.mats.blur;br.uniforms.tCol.value=PP.rt.texture;br.uniforms.uPx.value.set(1/PP.w,1/PP.h);ppPass(br,PP.b1);
    bu.uniforms.tCol.value=PP.b1.texture;bu.uniforms.uDir.value.set(1/PP.b1.width,0);ppPass(bu,PP.b2);bu.uniforms.tCol.value=PP.b2.texture;bu.uniforms.uDir.value.set(0,1/PP.b1.height);ppPass(bu,PP.b1);
    if(Q.bloom>1){bu.uniforms.tCol.value=PP.b1.texture;bu.uniforms.uDir.value.set(2/PP.b1.width,0);ppPass(bu,PP.b2);bu.uniforms.tCol.value=PP.b2.texture;bu.uniforms.uDir.value.set(0,2/PP.b1.height);ppPass(bu,PP.b1)}}
  else{renderer.setRenderTarget(PP.b1);renderer.clear()}
  PPU.tCol.value=PP.rt.texture;PPU.tBloom.value=bl.texture;PPU.uPx.value.set(1/PP.w,1/PP.h);PPU.uFx.value=PP.ms?0:1;
  ppPass(PP.mats.comp,null)}

/* quality application: pixel ratio, shadow map, dynamic shadows */
let gfxShadowSet='';
function gfxApply(){const Q=gq();renderer.setPixelRatio(Math.min(devicePixelRatio||1,touch?Math.min(Q.pr,1.75):Q.pr));resize();
  const key=Q.sm+'|'+Q.dyn;if(key!==gfxShadowSet){gfxShadowSet=key;sun.shadow.mapSize.set(Q.sm,Q.sm);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
    const s=sun.shadow.camera,R=Q.dyn?30:76;s.left=-R;s.right=R;s.top=R;s.bottom=-R;s.updateProjectionMatrix();sun.shadow.bias=Q.dyn?-.0004:-.0006;sun.shadow.normalBias=Q.dyn?.02:0;
    if(!Q.dyn){sun.target.position.set(0,0,0)}if(typeof shadowDirty!=='undefined')shadowDirty=true}}
const _sd=new THREE.Vector3();
function gfxShadowFrame(px,pz){const Q=gq();if(!Q.dyn)return;_sd.copy(sun.position).sub(sun.target.position);if(_sd.lengthSq()<1e-6)_sd.set(.5,1,.35);_sd.normalize();
  const tx=Math.round(px/.5)*.5,tz=Math.round(pz/.5)*.5;sun.target.position.set(tx,0,tz);sun.position.copy(_sd).multiplyScalar(95).add(sun.target.position);renderer.shadowMap.needsUpdate=true}
let GFXU=[];
let fpsEl=null,fpsA=0,fpsN=0;
function fpsTick(dt){if(!SV.fps){if(fpsEl)fpsEl.style.display='none';return}if(!fpsEl){fpsEl=document.createElement('div');fpsEl.style.cssText='position:absolute;left:8px;top:8px;z-index:30;font:700 12px/1.2 ui-monospace,monospace;background:rgba(20,14,28,.72);color:#b8f5a0;padding:4px 7px;border-radius:6px;pointer-events:none';wrap.appendChild(fpsEl)}
  fpsEl.style.display='block';fpsA+=dt;fpsN++;if(fpsA>.5){const i=renderer.info.render;fpsEl.textContent=Math.round(fpsN/fpsA)+' FPS · '+gqk()+' · '+i.calls+' dc · '+Math.round(i.triangles/1000)+'k tri';fpsA=0;fpsN=0}}
function gfxFrame(dt){gfxDt=dt;try{fpsTick(dt)}catch(e){}TU.uWind.value+=dt;if(P&&INGAME.includes(state))gfxShadowFrame(P.x,P.z);else gfxShadowFrame(0,4);for(const f of GFXU)f(dt)}
const ENVK=[
 {top:0x2a96d6,bot:0xffd09a,fog:0xf2d6b8,hs:0xcdeef2,hg:0x8c6a48,hi:.62,sc:0xffcf9c,si:.92,n:0,ox:.85,oy:.62,oz:.42,fn:75,ff:200},
 {top:0x2d5a9c,bot:0xff8e5e,fog:0xe9a07c,hs:0xffc8a6,hg:0x5b4636,hi:.52,sc:0xff9050,si:.8,n:.45,ox:1,oy:.34,oz:.2,fn:50,ff:150},
 {top:0x0b1533,bot:0x2c4580,fog:0x1b2a4e,hs:0x9fb0ff,hg:0x232f2c,hi:.46,sc:0xa8bcff,si:.42,n:1,ox:-.42,oy:1,oz:.25,fn:36,ff:120}];
function gfxApplyAll(){gfxApply();WG.traverse(o=>{if(o.userData.envOl)o.visible=gqk()!=='low'});if(rig)gfxCast(rig.root);if(clone)gfxCast(clone.r.root);if(typeof DOG!=='undefined'&&DOG)gfxCast(DOG.m);if(ZP)for(const k in ZP)for(const p of ZP[k])if(p.anim)p.m.castShadow=!!gq().dyn;shadowDirty=true}
