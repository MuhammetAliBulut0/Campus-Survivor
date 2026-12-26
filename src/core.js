{
const $=id=>document.getElementById(id);
const wrap=$('game');
if(!window.THREE){$('start').textContent='3D motoru yüklenemedi';}
else init();

function init(){
const touch=matchMedia('(pointer: coarse)').matches;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,touch?1.5:2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
renderer.autoClear=false;
renderer.domElement.className='gl';wrap.insertBefore(renderer.domElement,wrap.firstChild);
const scene=new THREE.Scene(),vmScene=new THREE.Scene();
scene.fog=new THREE.Fog(0xcfe8ff,60,170);
const camera=new THREE.PerspectiveCamera(55,1,.05,900);camera.position.set(0,4,18);
function resize(){const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

/* ===== materials ===== */
const gm=new THREE.DataTexture(new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),3,1,THREE.RGBAFormat);
gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.generateMipmaps=false;gm.needsUpdate=true;
const TOON=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm});
const TOONV=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm});
const OUT=new THREE.MeshBasicMaterial({color:0x22182e,side:THREE.BackSide});
const OUTV=new THREE.MeshBasicMaterial({color:0x22182e,side:THREE.BackSide});
const TOONI=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm}),OUTI=new THREE.MeshBasicMaterial({color:0x22182e,side:THREE.BackSide});
const BASICVC=new THREE.MeshBasicMaterial({vertexColors:true});
const WHITE=new THREE.Color(1,1,1),FLASH=new THREE.Color(3,3,3),tc=new THREE.Color(),tc2=new THREE.Color();
const _p=new THREE.Vector3(),_s=new THREE.Vector3(),_v=new THREE.Vector3(),_v2=new THREE.Vector3(),_q=new THREE.Quaternion(),_qi=new THREE.Quaternion(),_e=new THREE.Euler(),_m=new THREE.Matrix4(),_n3=new THREE.Matrix3(),_c=new THREE.Color();
function qE(x,y,z){return _q.setFromEuler(_e.set(x,y,z,'YXZ'))}

/* ===== geometry library + merge with outlines ===== */
const GEO={sph:new THREE.SphereGeometry(1,16,12),sphS:new THREE.SphereGeometry(1,8,6),box:new THREE.BoxGeometry(1,1,1),cyl:new THREE.CylinderGeometry(1,1,1,14),cylH:new THREE.CylinderGeometry(1,1,1,44),cylT:new THREE.CylinderGeometry(.75,1,1,16),cone:new THREE.ConeGeometry(1,1,12),coneS:new THREE.ConeGeometry(1,1,4),tor:new THREE.TorusGeometry(1,.3,6,18),arc:new THREE.TorusGeometry(1,.16,5,12,Math.PI*1.1),ico:new THREE.IcosahedronGeometry(1,0),ico1:new THREE.IcosahedronGeometry(1,1),
  tulip:new THREE.LatheGeometry([[0,0],[.2,0],[.24,.08],[.2,.2],[.15,.32],[.2,.5],[.27,.68],[0,.68]].map(p=>new THREE.Vector2(p[0],p[1])),14)};
const HE={};
for(const k in GEO){let g=GEO[k];if(g.index)g=g.toNonIndexed();GEO[k]=g;g.computeBoundingBox();HE[k]=new THREE.Vector3().subVectors(g.boundingBox.max,g.boundingBox.min).multiplyScalar(.5)}
function build(parts,t){
  const fp=[],fn=[],fc=[],lp=[];
  for(const pt of parts){
    const g=GEO[pt.g],he=HE[pt.g],s=pt.s,r=pt.r,pa=g.attributes.position,na=g.attributes.normal;
    qE(r[0],r[1],r[2]);_p.set(pt.p[0],pt.p[1],pt.p[2]);
    _m.compose(_p,_q,_s.set(s[0],s[1],s[2]));_n3.getNormalMatrix(_m);_c.setHex(pt.c);
    for(let i=0;i<pa.count;i++){_v.fromBufferAttribute(pa,i).applyMatrix4(_m);fp.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(na,i).applyMatrix3(_n3).normalize();fn.push(_v.x,_v.y,_v.z);fc.push(_c.r,_c.g,_c.b)}
    if(pt.o&&t>0){_m.compose(_p,_q,_s.set(s[0]+t/he.x,s[1]+t/he.y,s[2]+t/he.z));for(let i=0;i<pa.count;i++){_v.fromBufferAttribute(pa,i).applyMatrix4(_m);lp.push(_v.x,_v.y,_v.z)}}
  }
  const f=new THREE.BufferGeometry();f.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));f.setAttribute('normal',new THREE.Float32BufferAttribute(fn,3));f.setAttribute('color',new THREE.Float32BufferAttribute(fc,3));f.computeBoundingSphere();
  let l=null;if(lp.length){l=new THREE.BufferGeometry();l.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));l.computeBoundingSphere()}
  return {f,l};
}
const S=(c,x,y,z,sx,sy,sz,o,rx,ry,rz,g)=>({g:g||'sph',c,p:[x,y,z],s:[sx,sy,sz],r:[rx||0,ry||0,rz||0],o:o!==false});
const B=(c,x,y,z,sx,sy,sz,o,rx,ry,rz)=>S(c,x,y,z,sx,sy,sz,o,rx,ry,rz,'box');
const Cy=(c,x,y,z,r,h,o,rx,ry,rz)=>S(c,x,y,z,r,h,r,o,rx,ry,rz,'cyl');
const CyH=(c,x,y,z,r,h,o,rx,ry,rz)=>S(c,x,y,z,r,h,r,o,rx,ry,rz,'cylH');
const Ct=(c,x,y,z,r,h,o,rx,ry,rz)=>S(c,x,y,z,r,h,r,o,rx,ry,rz,'cylT');
const Co=(c,x,y,z,r,h,o,rx,ry,rz)=>S(c,x,y,z,r,h,r,o,rx,ry,rz,'cone');
const To=(c,x,y,z,R,o,rx,ry,rz)=>S(c,x,y,z,R,R,R,o,rx,ry,rz,'tor');
const Ss=(c,x,y,z,sx,sy,sz,rx,ry,rz)=>S(c,x,y,z,sx,sy,sz,false,rx,ry,rz,'sphS');
function zf(H,x,y){return H.z+H.rz*Math.sqrt(Math.max(0,1-((x-H.x)/H.rx)**2-((y-H.y)/H.ry)**2))}
function eyes(P,H,cy,dx,es,o){o=o||{};const pc=o.c===undefined?0x1d1b2e:o.c,wc=o.w===undefined?0xffffff:o.w;
  for(const s of [-1,1]){const x=H.x+s*dx,z=zf(H,x,cy),ry=Math.asin(Math.max(-1,Math.min(1,(x-H.x)/H.rx)))*.8;
    const k=(o.big===s)?1.25:(o.small===s)?.72:1,e=es*k;
    P.push(S(wc,x,cy,z-e*.22,e*.78,e,e*.42,true,0,ry,0));
    P.push(Ss(pc,x,cy-e*.08,z+e*.08,e*.52,e*.7,e*.3,0,ry,0));
    if(o.hl!==false){P.push(Ss(0xffffff,x-e*.16,cy+e*.2,z+e*.32,e*.2,e*.2,e*.1,0,ry,0));P.push(Ss(0xffffff,x+e*.14,cy-e*.24,z+e*.32,e*.11,e*.11,e*.08,0,ry,0))}}}
function blush(P,H,y,dx){for(const s of [-1,1]){const x=H.x+s*dx;P.push(Ss(0xff8f9a,x,y,zf(H,x,y)-.015,.09,.05,.04,0,s*.6,0))}}
function mouth(P,H,y,w,c){P.push(Ss(c,H.x,y,zf(H,H.x,y)-.005,w,w*.55,.05))}
function rubikParts(sz,ox,oy,oz){ox=ox||0;oy=oy||0;oz=oz||0;const b=[B(0x161616,ox,oy,oz,sz,sz,sz)],hs=sz/2,o=sz*.32,w=sz*.27,t=sz*.03,e=hs+t*.4;
  const F=[[0,0,1,0x009e60],[0,0,-1,0x0051ba],[1,0,0,0xc41e3a],[-1,0,0,0xff5800],[0,1,0,0xffffff],[0,-1,0,0xffd500]];
  for(const f of F)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    if(f[2])b.push(B(f[3],ox+i*o,oy+j*o,oz+f[2]*e,w,w,t,false));
    else if(f[0])b.push(B(f[3],ox+f[0]*e,oy+j*o,oz+i*o,t,w,w,false));
    else b.push(B(f[3],ox+i*o,oy+f[1]*e,oz+j*o,w,t,w,false));}
  return b}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return t}
function labelTex(txt,bg,fg,w,h){return canvasTex(w,h,(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.strokeStyle='#22182e';x.lineWidth=Math.max(4,H*.08);x.strokeRect(0,0,W,H);let fs=Math.floor(H*.6);const f=()=>{x.font='800 '+fs+'px Rubik, sans-serif'};f();while(x.measureText(txt).width>W*.86&&fs>10){fs-=2;f()}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,W/2,H/2+fs*.06)})}
function shade(c,l){return new THREE.Color(c).offsetHSL(0,0,l).getHex()}
function lerpAngle(a,b,t){const d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*t}
function angDiff(a,b){return ((a-b+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}
const rnd=a=>a[(Math.random()*a.length)|0];
const glowTex=canvasTex(128,128,(x,W)=>{const g=x.createRadialGradient(W/2,W/2,0,W/2,W/2,W/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,W)});

/* ===== instanced pools ===== */
class Pool{
  constructor(geo,lgeo,cap,mat,o){o=o||{};this.cap=cap;this.sk=o.sk||'slot';this.mk=o.mk||'mat';this.color=o.color||(mat===TOONI?()=>WHITE:null);this.items=[];
    this.m=new THREE.InstancedMesh(geo,mat,cap);this.m.frustumCulled=false;this.m.receiveShadow=!!o.rs;
    if(this.color)for(let i=0;i<cap;i++)this.m.setColorAt(i,WHITE);this.m.count=0;
    scene.add(this.m);this.l=null;
    if(lgeo){this.l=new THREE.InstancedMesh(lgeo,OUTI,cap);this.l.frustumCulled=false;this.l.count=0;scene.add(this.l)}}
  add(it){if(this.items.length>=this.cap)return false;it[this.sk]=this.items.length;this.items.push(it);return true}
  remove(it){const i=it[this.sk];if(i===undefined||i<0||this.items[i]!==it)return;const last=this.items.pop();if(last!==it){this.items[i]=last;last[this.sk]=i}it[this.sk]=-1}
  sync(list){const L=list||this.items,n=L.length,m=this.m,l=this.l,mk=this.mk;
    for(let i=0;i<n;i++){const mt=L[i][mk];m.setMatrixAt(i,mt);if(l)l.setMatrixAt(i,mt);if(this.color)m.setColorAt(i,this.color(L[i]))}
    if(this.anim){const a=this.aA.array;for(let i=0;i<n;i++)this.anim(L[i],a,i);this.aA.needsUpdate=true}
    m.count=n;m.instanceMatrix.needsUpdate=true;if(l){l.count=n;l.instanceMatrix.needsUpdate=true}if(this.color&&m.instanceColor)m.instanceColor.needsUpdate=true}
}

/* ===== sky & light ===== */
const skyU={top:{value:new THREE.Color(0x5cb8ff)},bot:{value:new THREE.Color(0xfff1c9)}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(500,24,14),new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,
  vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'uniform vec3 top;uniform vec3 bot;varying vec3 vP;void main(){float h=clamp(vP.y,0.0,1.0);gl_FragColor=vec4(mix(bot,top,pow(h,0.55)),1.0);}'}));
sky.renderOrder=-1;scene.add(sky);
const hemi=new THREE.HemisphereLight(0xe3f2ff,0x6a9a46,.68);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d0,.85);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
{const s=sun.shadow.camera;s.left=-76;s.right=76;s.top=76;s.bottom=-76;s.near=1;s.far=230}
sun.shadow.bias=-.0006;scene.add(sun);scene.add(sun.target);
const hemiV=new THREE.HemisphereLight(0xe3f2ff,0x6a9a46,.75);vmScene.add(hemiV);
const sunV=new THREE.DirectionalLight(0xfff0d0,.7);sunV.position.set(.4,1,.6);vmScene.add(sunV);
const ENV=[
 {top:0x5cb8ff,bot:0xfff1c9,fog:0xcfe8ff,hs:0xe3f2ff,hg:0x6a9a46,hi:.68,sc:0xfff0d0,si:.85,n:0,ox:.5,oy:1,oz:.35,fn:60,ff:170},
 {top:0x3d63c9,bot:0xffa36b,fog:0xf2a882,hs:0xffd6b8,hg:0x4d6a35,hi:.56,sc:0xffa45e,si:.75,n:.45,ox:1,oy:.42,oz:.18,fn:50,ff:150},
 {top:0x0a1430,bot:0x2a477f,fog:0x1b2b50,hs:0x9fb4ff,hg:0x22352a,hi:.46,sc:0xa8bcff,si:.42,n:1,ox:-.42,oy:1,oz:.25,fn:36,ff:120}];
let phase=.75,night=0;

/* ===== world ===== */
const A=44,EYE=1.45;const COL=[];
const winM=new THREE.MeshLambertMaterial({color:0xbfe6ff,emissive:0xffc966,emissiveIntensity:0});
const lampM=new THREE.MeshLambertMaterial({color:0xfff3d0,emissive:0xffd27a,emissiveIntensity:.2});
const glowM=new THREE.PointsMaterial({map:glowTex,color:0xffd27a,size:7,sizeAttenuation:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const poolM=new THREE.MeshBasicMaterial({map:glowTex,color:0xffc870,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0});
const cloudM=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x8899aa,emissiveIntensity:.45,fog:false});
const starM=new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true,opacity:0,fog:false});
let drops,clouds,CL=[],stars;
