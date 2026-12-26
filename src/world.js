/* ===== world: 5 chapter maps ===== */
const WG=new THREE.Group();scene.add(WG);
let curMap=0;
function texRep(draw,rep){const t=canvasTex(256,256,draw);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t}
function buildSky(){
  drops=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,6,4),new THREE.MeshBasicMaterial({color:0xaeeaff}),60);
  drops.frustumCulled=false;drops.userData.d=[];for(let i=0;i<60;i++)drops.userData.d.push({a:Math.random()*Math.PI*2,p:Math.random()});scene.add(drops);
  for(let i=0;i<10;i++){const a=Math.random()*Math.PI*2,r=110+Math.random()*80;CL.push({x:Math.cos(a)*r,z:Math.sin(a)*r,y:40+Math.random()*25,s:1+Math.random()*.8,sp:1+Math.random()*2})}
  clouds=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),cloudM,CL.length*4);clouds.frustumCulled=false;scene.add(clouds);
  const sv=[];for(let i=0;i<600;i++){const u=Math.random()*Math.PI*2,v=Math.random()*.9+.08;sv.push(Math.cos(u)*Math.cos(v)*420,Math.sin(v)*420,Math.sin(u)*Math.cos(v)*420)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sv,3));stars=new THREE.Points(sg,starM);scene.add(stars)}
function clearWorld(){TREES=[];GFXU.length=0;WG.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.userData.disp){if(o.material.map)o.material.map.dispose();o.material.dispose()}});
  while(WG.children.length)WG.remove(WG.children[0]);COL.length=0}
/* helpers */
function ground(fn,map){const gg=new THREE.PlaneGeometry(260,260,70,70);gg.rotateX(-Math.PI/2);const pos=gg.attributes.position,cols=[];
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);fn(x,z,Math.sin(x*.23)*Math.cos(z*.19)*.5+Math.random()*.5);cols.push(tc.r,tc.g,tc.b)}
  gg.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
  const m=new THREE.Mesh(gg,new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm,map:map||null}));m.userData.disp=true;m.receiveShadow=true;WG.add(m)}
function xf(W,list,x,z,r){const c=Math.cos(r),s=Math.sin(r);for(const p of list){const lx=p.p[0],lz=p.p[2];p.p=[x+lx*c+lz*s,p.p[1],z-lx*s+lz*c];p.r=[p.r[0],p.r[1]+r,p.r[2]];W.push(p)}}
function colBox(x,z,w,d,r,h){const c=Math.cos(r),s=Math.sin(r),long=w>=d,L=long?w:d,R=(long?d:w)/2,n=Math.max(1,Math.ceil(L/(R*1.6)));
  for(let i=0;i<n;i++){const o=-L/2+R+(n>1?i*(L-2*R)/(n-1):L/2-R);const lx=long?o:0,lz=long?0:o;COL.push({x:x+lx*c+lz*s,z:z-lx*s+lz*c,r:R+.05,h})}}
function sign(txt,bg,fg,w,x,y,z,r){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshLambertMaterial({map:labelTex(txt,bg,fg,1024,128)}));m.userData.disp=true;m.scale.set(w,w/8,1);m.position.set(x,y,z);m.rotation.y=r;WG.add(m)}
function buildings(W,WIN,BLD){for(const b of BLD){
    const cr=Math.cos(b.r),sr=Math.sin(b.r),loc=[],tw=(x,z)=>[b.x+x*cr+z*sr,b.z-x*sr+z*cr];
    loc.push(B(b.c,0,b.h/2,0,b.w,b.h,b.d),B(shade(b.c,-.18),0,.45,0,b.w+.3,.9,b.d+.3));
    if(b.roof==='pitch'){const hd=b.d/2+.5,rise=b.d*.36,L=Math.hypot(hd,rise),a=Math.atan2(rise,hd),rc=b.rc||0xc0453a;
      for(const sd of [-1,1])loc.push(B(rc,0,b.h+rise/2,sd*hd/2,b.w+.9,.32,L+.1,true,sd*a,0,0));
      for(let k=0;k<3;k++)loc.push(B(shade(b.c,.06),0,b.h+rise*(k+.5)/3-.05,0,b.w-.05,rise/3+.02,(b.d+.2)*(1-(k+.5)/3),false));
      loc.push(B(0x8d6e63,b.w*.28,b.h+rise*.7,0,.9,rise*1.2,.9))}
    else{loc.push(B(shade(b.c,.12),0,b.h-1.1,0,b.w+.14,.7,b.d+.14,false),B(shade(b.c,-.22),0,b.h+.2,0,b.w+.6,.45,b.d+.6),B(0xb0bec5,-b.w/4,b.h+.95,0,2.2,1.1,1.8),B(0xcfd8dc,b.w/4,b.h+.85,-1,1.6,.9,1.6))}
    loc.push(B(0xffffff,0,1.9,b.d/2+.06,3.6,3.8,.2,false),B(b.door||0x4a3426,0,1.7,b.d/2+.08,3,3.4,.26,false),B(0xcfc6b8,0,.15,b.d/2+.8,5.4,.3,1.6));
    if(b.awn){const n=Math.max(3,Math.floor(b.w/1.6));for(let i=0;i<n;i++)loc.push(B(i%2?0xffffff:b.awn,-b.w/2+.3+(i+.5)*(b.w-.6)/n,3.9,b.d/2+.9,(b.w-.6)/n,.16,2,false,.28,0,0))}
    else loc.push(B(b.a,0,4.0,b.d/2+.7,4.6,.16,1.4));
    for(const p of loc){const w=tw(p.p[0],p.p[2]);p.p=[w[0],p.p[1],w[1]];p.r=[p.r[0],p.r[1]+b.r,p.r[2]];W.push(p)}
    const sw=Math.min(b.w*.6,14),addWin=(lx,y,lz,side)=>{const w=tw(lx,lz),rot=b.r+(side?Math.PI/2:0);WIN.push([w[0],y,w[1],rot]);W.push(B(0xffffff,w[0],y,w[1],1.8,2,.1,false,0,rot,0))};
    const cols=Math.floor((b.w-3)/2.9);
    for(let i=0;i<cols;i++){const lx=-((cols-1)*2.9)/2+i*2.9;
      for(let y=6.6;y<b.h-1.7;y+=3)addWin(lx,y,b.d/2+.08,0);
      if(Math.abs(lx)>sw/2+.6)addWin(lx,3.1,b.d/2+.08,0);
      for(let y=3.1;y<b.h-1.7;y+=3)addWin(lx,y,-b.d/2-.08,0)}
    const sc=Math.floor((b.d-2)/2.9);
    for(let i=0;i<sc;i++){const lz=-((sc-1)*2.9)/2+i*2.9;for(let y=3.1;y<b.h-1.7;y+=3){addWin(b.w/2+.08,y,lz,1);addWin(-b.w/2-.08,y,lz,1)}}
    if(b.t){const sp=tw(0,b.d/2+.14);sign(b.t,'#fffaf0','#'+new THREE.Color(shade(b.c,-.3)).getHexString(),sw,sp[0],b.awn?5.1:4.75,sp[1],b.r)}}}
function trees(W,n,TC,ok,opt){opt=opt||{};const T=[];
  for(let k=0;k<900&&T.length<n;k++){const x=(Math.random()*2-1)*41,z=(Math.random()*2-1)*41;if(!ok(x,z))continue;if(T.some(p=>Math.hypot(p.x-x,p.z-z)<7.5))continue;if(COL.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+2.5))continue;
    T.push({x,z,s:.85+Math.random()*.5,c:rnd(TC)})}
  for(const t of T){const s=t.s,L=[];if(opt.pot)L.push(Ct(0xb5653a,0,.45,0,.85*s,.9,true),Cy(0x5a3a24,0,.92,0,.7*s,.06,false));
    L.push(Ct(0x7a4e2d,0,1.25*s,0,.32*s,2.5*s,true));
    for(const bl of [[0,3.2,0,1.75],[.85,2.7,.35,1.25],[-.75,2.8,-.4,1.3]]){tc.setHex(t.c).offsetHSL((Math.random()-.5)*.02,0,(Math.random()-.5)*.08);L.push(S(tc.getHex(),bl[0]*s,bl[1]*s,bl[2]*s,bl[3]*s,bl[3]*s,bl[3]*s,true,Math.random()*3,Math.random()*3,Math.random()*3,'ico'));if(opt.snow)L.push(S(0xffffff,bl[0]*s,(bl[1]+bl[3]*.55)*s,bl[2]*s,bl[3]*.78*s,bl[3]*.36*s,bl[3]*.78*s,false))}
    if(opt.fruit)for(let i=0;i<6;i++){const a=i*1.1,y=2.6+(i%3)*.5;L.push(Ss(opt.fruit,Math.cos(a)*1.45*s,y*s,Math.sin(a)*1.45*s,.17,.17,.17))}
    const g=build(L,.08),m=new THREE.Mesh(g.f,TOON);m.castShadow=true;m.receiveShadow=true;if(g.l)m.add(new THREE.Mesh(g.l,OUT));m.position.set(t.x,0,t.z);WG.add(m);
    const tr={m,x:t.x,z:t.z,c:t.c,fall:0,gone:0,dx:0,dz:1};TREES.push(tr);COL.push({x:t.x,z:t.z,r:(opt.pot?1:.85)*s,h:7,soft:1,tree:tr})}}
let TREES=[];
function toppleTree(c,fx,fz){const tr=c.tree;if(tr.fall)return;const k=COL.indexOf(c);if(k>=0)COL.splice(k,1);const l=Math.hypot(tr.x-fx,tr.z-fz)||1;tr.dx=(tr.x-fx)/l;tr.dz=(tr.z-fz)/l;tr.fall=.001;
  puff(tr.x,2.5,tr.z,tr.c,14,6);crunch(160,.25);sfx('hit');if(shake<.35)shake=.35}
const _tq=new THREE.Quaternion(),_ta=new THREE.Vector3();
function treeUpdate(dt){for(let i=TREES.length-1;i>=0;i--){const tr=TREES[i];if(!tr.fall)continue;tr.fall+=dt;const k=Math.min(1,tr.fall/.75),a=k*k*Math.PI/2*.98;
  _ta.set(tr.dz,0,-tr.dx).normalize();tr.m.quaternion.setFromAxisAngle(_ta,a);
  if(k>=1&&!tr.landed){tr.landed=1;puff(tr.x+tr.dx*3,.5,tr.z+tr.dz*3,tr.c,18,7);puff(tr.x+tr.dx*3,.3,tr.z+tr.dz*3,0x8d6e63,8,4);crunch(120,.3);if(shake<.3)shake=.3;shadowDirty=true}
  if(tr.fall>4.5){tr.m.position.y=-(tr.fall-4.5)*2.5;if(tr.fall>6){WG.remove(tr.m);if(tr.m.geometry){tr.m.geometry.dispose();tr.m.children.forEach(c=>c.geometry&&c.geometry.dispose())}TREES.splice(i,1);shadowDirty=true}}}}
function grassTufts(W,n,ok){let gi=0;for(let k=0;k<n*5&&gi<n;k++){const x=(Math.random()*2-1)*A,z=(Math.random()*2-1)*A;if(!ok(x,z))continue;const s=.7+Math.random()*.7;tc.setHSL(.26+Math.random()*.06,.6,.32+Math.random()*.15);W.push(S(tc.getHex(),x,.25*s,z,.09*s,.55*s,.09*s,false,(Math.random()-.5)*.4,Math.random()*3,(Math.random()-.5)*.4,'coneS'));gi++}}
const FC=[0xff4d6d,0xffd23c,0xff8fd8,0xffffff,0x9b7bff,0xff8a3c];
function hedge(W){for(const s of [-1,1])W.push(B(0x3f9442,0,.7,s*(A+1.7),A*2+4,1.4,1.3,true),B(0x3f9442,s*(A+1.7),.7,0,1.3,1.4,A*2+4,true));
  for(let i=-5;i<=5;i++){if(Math.abs(i)<1)continue;for(const s of [-1,1]){W.push(S(i%2?0x4caf50:0x66bb6a,i*8,.55,s*(A+.6),1.1,.8,.9,true,0,i,0,'ico1'));W.push(S(i%2?0x66bb6a:0x4caf50,s*(A+.6),.55,i*8,.9,.8,1.1,true,0,i,0,'ico1'))}}}
function barrier(W){for(const s of [-1,1])for(let i=-A;i<A;i+=3){const c=((i/3)|0)%2?0xffffff:0xe53935;W.push(B(c,i+1.5,.55,s*(A+1.4),2.9,1.1,.9),B(c,s*(A+1.4),.55,i+1.5,.9,1.1,2.9))}}
function stoneWall(W){for(const s of [-1,1]){W.push(B(0xc2ab84,0,.6,s*(A+1.5),A*2+4,1.2,1.2),B(0xd9c7a2,0,1.25,s*(A+1.5),A*2+4.4,.18,1.5),B(0xc2ab84,s*(A+1.5),.6,0,1.2,1.2,A*2+4),B(0xd9c7a2,s*(A+1.5),1.25,0,1.5,.18,A*2+4.4))}}
function picket(W){for(const s of [-1,1]){for(let i=-A;i<=A;i+=1.25){W.push(B(0xffffff,i,.6,s*(A+1.3),.32,1.2,.12),B(0xffffff,s*(A+1.3),.6,i,.12,1.2,.32))}
  for(const y of [.35,.9])W.push(B(0xf3efe6,0,y,s*(A+1.22),A*2+2.6,.14,.08,false),B(0xf3efe6,s*(A+1.22),y,0,.08,.14,A*2+2.6,false))}}
function lampsAt(W,LP,c){c=c||0x2d3340;for(const p of LP){W.push(Cy(c,p[0],2.2,p[1],.12,4.4,true),Cy(c,p[0],.15,p[1],.26,.3,true));COL.push({x:p[0],z:p[1],r:.32,h:4.6,soft:1})}
  const head=new THREE.InstancedMesh(new THREE.SphereGeometry(.42,14,10),lampM,LP.length),pools=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),poolM,LP.length),gp=[];
  LP.forEach((p,i)=>{_m.compose(_p.set(p[0],4.6,p[1]),_qi,_s.set(1,1,1));head.setMatrixAt(i,_m);_m.compose(_p.set(p[0],.13,p[1]),_qi,_s.set(10,1,10));pools.setMatrixAt(i,_m);gp.push(p[0],4.6,p[1])});
  head.frustumCulled=pools.frustumCulled=false;WG.add(head,pools);const gpg=new THREE.BufferGeometry();gpg.setAttribute('position',new THREE.Float32BufferAttribute(gp,3));WG.add(new THREE.Points(gpg,glowM))}
function bench(W,x,z,r){xf(W,[B(0xc07a43,0,.6,0,2.6,.14,.75),B(0xc07a43,0,1.05,-.34,2.6,.55,.12),B(0x2d3340,-1.1,.3,0,.12,.6,.7),B(0x2d3340,1.1,.3,0,.12,.6,.7)],x,z,r);COL.push({x,z,r:1.25,h:1.1,soft:1})}
function car(W,x,z,r,c){xf(W,[B(c,0,.75,0,2.1,.8,4.2),B(c,0,1.45,-.2,1.9,.7,2.3),B(0x263a5a,0,1.45,-.2,1.94,.5,2.0,false),B(0x263a5a,0,1.45,-.2,1.7,.5,2.34,false),B(0xfff3b0,-.7,.8,2.11,.4,.22,.04,false),B(0xfff3b0,.7,.8,2.11,.4,.22,.04,false),B(0xd32f2f,-.75,.85,-2.11,.35,.2,.04,false),B(0xd32f2f,.75,.85,-2.11,.35,.2,.04,false),
  Cy(0x1d1d1d,-1.02,.42,1.35,.42,.3,true,0,0,Math.PI/2),Cy(0x1d1d1d,1.02,.42,1.35,.42,.3,true,0,0,Math.PI/2),Cy(0x1d1d1d,-1.02,.42,-1.35,.42,.3,true,0,0,Math.PI/2),Cy(0x1d1d1d,1.02,.42,-1.35,.42,.3,true,0,0,Math.PI/2)],x,z,r);const n0=COL.length;colBox(x,z,2.1,4.2,r,1.9);for(let i=n0;i<COL.length;i++)COL[i].soft=1}
function stall(W,x,z,r,c,goods){const L=[B(0x9b6b3f,0,.9,0,2.8,.18,1.4),B(0x8a5a2b,0,.45,0,2.6,.9,1.2)];
  for(const a of [-1.3,1.3])for(const b of [-.62,.62])L.push(Cy(0x6d4c2f,a,1.35,b,.07,2.7,true));
  for(let i=0;i<4;i++)L.push(B(i%2?0xffffff:c,-1.05+i*.7,2.75,0,.7,.14,1.9,true,.18,0,0));
  if(goods==='simit')for(let i=0;i<5;i++)L.push(To(0xc68642,-1+i*.5,1.05,(i%2)*.3-.15,.2,true,Math.PI/2,0,0));
  else if(goods==='book')for(let i=0;i<6;i++)L.push(B(rnd(BOOKC),-1.1+i*.44,1.08,0,.36,.16,.5,true,0,i*.3,0));
  else for(let i=0;i<10;i++)L.push(S(goods,-1.05+(i%5)*.52,1.12+((i/5)|0)*.14,(i<5?-.25:.22),.2,.2,.2,true,0,0,0,'ico'));
  L.push(B(0xc9a26b,1.9,.35,.2,.7,.7,.7),B(0xc9a26b,-1.9,.3,-.1,.6,.6,.6));xf(W,L,x,z,r);COL.push({x,z,r:1.7,h:2.9,soft:1})}
function gnome(W,x,z,c){W.push(S(0x3b7dd8,x,.35,z,.28,.35,.26),S(SKIN,x,.78,z,.2,.19,.2),S(0xffffff,x,.66,z+.14,.15,.14,.08),Co(c,x,1.15,z,.21,.55,true),Ss(0x1d1b2e,x-.07,.82,z+.18,.03,.03,.02),Ss(0x1d1b2e,x+.07,.82,z+.18,.03,.03,.02),Ss(0xff8f9a,x,.75,z+.2,.04,.04,.03));COL.push({x,z,r:.35,h:1.3,soft:1})}

/* ===== maps ===== */
function mapKampus(W,WIN){
  ground((x,z,n)=>tc.setHSL(.27+n*.02,.58,.42+n*.05));
  W.push(B(0xead7a8,0,.025,0,6,.05,A*2+6,false),B(0xead7a8,0,.026,0,A*2+6,.05,6,false));
  for(const s of [-1,1])W.push(B(0xd9cfbd,0,.025,s*50.5,A*2+30,.05,4,false),B(0xd9cfbd,s*50.5,.024,0,4,.05,A*2+30,false));
  W.push(CyH(0xb9a98c,0,.03,0,10.6,.06,false),CyH(0xddd1bb,0,.04,0,10,.08,false),CyH(0xc9b99c,0,.045,0,7.4,.09,false),CyH(0xe3d8c3,0,.05,0,7,.1,false));
  W.push(CyH(0xd9d2c5,0,.45,0,4.4,.9,true),CyH(0xbdb4a4,0,.95,0,4.5,.18,true),CyH(0x3fc1f0,0,.86,0,3.95,.1,false));
  W.push(Ct(0xd9d2c5,0,1.6,0,.7,2.5,true),Ct(0xd9d2c5,0,2.95,0,1.8,.45,true,Math.PI,0,0),Cy(0x3fc1f0,0,3.16,0,1.6,.08,false),Ct(0xd9d2c5,0,3.45,0,.2,.7,true));
  COL.push({x:0,z:0,r:4.65,h:1.05},{x:0,z:0,r:.85,h:3.8});hedge(W);
  buildings(W,WIN,[{x:-19,z:-62,w:26,h:13,d:12,c:0x2bb3a3,a:0xffd23c,r:0,t:'KÜTÜPHANE'},{x:16,z:-62,w:24,h:16,d:12,c:0xff7059,a:0x3c7dff,r:0,t:'MÜHENDİSLİK'},{x:-18,z:62,w:24,h:10,d:12,c:0xffc93c,a:0xe84a5f,r:Math.PI,t:'YEMEKHANE'},{x:18,z:62,w:22,h:14,d:12,c:0x9b7bd8,a:0xffd23c,r:Math.PI,t:'REKTÖRLÜK'},{x:62,z:0,w:32,h:11,d:12,c:0x3c8dff,a:0xff7a3c,r:-Math.PI/2,t:'SPOR SALONU'},{x:-62,z:0,w:32,h:15,d:12,c:0xff8fb1,a:0x2ec4b6,r:Math.PI/2,t:'YURT'}]);
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;bench(W,Math.cos(a)*12.2,Math.sin(a)*12.2,-a-Math.PI/2)}
  const LP=[];for(const d of [15,27,39])for(const dir of [[1,0],[-1,0],[0,1],[0,-1]])LP.push([dir[0]*d+(dir[1]?4.6:0),dir[1]*d+(dir[0]?-4.6:0)]);lampsAt(W,LP);
  trees(W,26,[0x3fae49,0x58c24a,0x2e9444,0x6dd06a,0xff9ccf,0xffb3d9,0xff9f43,0xffd23c,0xe85d75],(x,z)=>!(Math.abs(x)<6.5||Math.abs(z)<6.5||Math.hypot(x,z)<14));
  grassTufts(W,800,(x,z)=>!(Math.abs(x)<3.6||Math.abs(z)<3.6||Math.hypot(x,z)<11));
  for(const dir of [[1,0],[-1,0],[0,1],[0,-1]])for(let t=12;t<43;t+=.9)for(const side of [-1,1]){const j=(Math.random()-.5)*.5;const px=dir[0]*t+(dir[1]?side*(3.7+j):0),pz=dir[1]*t+(dir[0]?side*(3.7+j):0);const k=.8+Math.random()*.6;W.push(S(rnd(FC),px,.22,pz,.16*k,.16*k,.16*k,false,0,Math.random()*3,0,'ico'))}
  for(let i=0;i<70;i++){const a=i/70*Math.PI*2+.03;if(Math.abs(Math.sin(a*2))<.18)continue;W.push(S(rnd(FC),Math.cos(a)*11.3,.22,Math.sin(a)*11.3,.17,.17,.17,false,0,a,0,'ico'))}}
function mapMetro(W,WIN){
  const asp=texRep((x,w)=>{x.fillStyle='#8a8a8a';x.fillRect(0,0,w,w);for(let i=0;i<900;i++){const v=110+Math.random()*90|0;x.fillStyle='rgb('+v+','+v+','+(v+4)+')';x.fillRect(Math.random()*w,Math.random()*w,2,2)}},36);
  ground((x,z,n)=>{const out=Math.abs(x)>A+4||Math.abs(z)>A+4;tc.setHSL(.6,.06,out?.62+n*.03:.46+n*.04)},asp);
  W.push(B(0x4a4d55,0,.02,0,14,.04,A*2+60,false));for(let z=-70;z<=70;z+=6)for(const x of [-3.5,3.5])W.push(B(0xffffff,x,.045,z,.25,.02,2.8,false));
  for(const x of [-6.8,6.8])W.push(B(0xffd23c,x,.045,0,.2,.02,A*2+60,false));
  W.push(B(0x4a4d55,0,.019,0,A*2+60,.04,10,false));for(let x=-70;x<=70;x+=6)if(Math.abs(x)>8)W.push(B(0xffffff,x,.044,0,2.8,.02,.25,false));
  W.push(B(0xbfb6a6,0,.12,0,7,.24,20),B(0xffd23c,-3.3,.25,0,.3,.03,20,false),B(0xffd23c,3.3,.25,0,.3,.03,20,false));
  W.push(B(0x8fd3ff,0,3.35,0,4.4,.16,9),B(0x37474f,0,3.48,0,4.6,.1,9.2),B(0x1e88e5,0,1.7,0,.25,2.6,4.2),B(0x37474f,0,.6,2.6,.5,.12,2.4),B(0xc07a43,0,.62,2.6,.9,.12,2.4));
  for(const a of [-1.9,1.9])for(const b of [-4.2,4.2])W.push(Cy(0x37474f,a,1.7,b,.1,3.4,true));
  sign('METROBÜS','#1e88e5','#ffffff',3.6,.14,2.4,0,Math.PI/2);sign('METROBÜS','#1e88e5','#ffffff',3.6,-.14,2.4,0,-Math.PI/2);
  COL.push({x:0,z:0,r:1.3,h:3.4},{x:0,z:2.6,r:.7,h:1});for(const a of [-1.9,1.9])for(const b of [-4.2,4.2])COL.push({x:a,z:b,r:.22,h:3.4});
  for(const z of [-10.4,10.4])for(const x of [-2,0,2]){W.push(B(0x90a4ae,x,.6,z,.35,1.2,.9),B(0xe53935,x,1.25,z,.37,.1,.92,false));COL.push({x,z,r:.45,h:1.2})}
  {const x=-21,z=-6,L=[B(0xe53935,0,1.75,0,3,2.9,17),B(0xffffff,0,1.0,0,3.04,.55,17.02,false),B(0x263a5a,0,2.35,0,3.06,1,15.4,false),B(0x263a5a,0,2.25,8.52,2.6,1.5,.1,false),B(0x454545,0,1.75,0,3.08,2.7,.7,false),B(0xfff3b0,-1.05,1.1,8.52,.5,.3,.06,false),B(0xfff3b0,1.05,1.1,8.52,.5,.3,.06,false),B(0xffffff,0,3.25,0,2.4,.3,5)];
    for(const o of [-6,-1.5,5.5])for(const s of [-1,1])L.push(Cy(0x1d1d1d,s*1.45,.55,o,.55,.4,true,0,0,Math.PI/2));xf(W,L,x,z,0);sign('ÇARŞI','#222','#ffd23c',2.4,x,2.95,z+8.6,0);for(let o=-7.5;o<=7.6;o+=2.5)COL.push({x,z:z+o,r:1.65,h:3.3})}
  car(W,22,22,.4,0xffc107);car(W,27,-20,-.3,0x3c7dff);car(W,-28,24,Math.PI/2,0xffffff);
  {const x=19,z=-5;W.push(B(0xffb300,x,1.3,z,3,2.6,2.4),B(0xe53935,x,2.75,z,3.6,.3,3),B(0xfff6e0,x,1.6,z+1.22,2.2,.9,.05,false));sign('BÜFE','#e53935','#fff',2.2,x,2.2,z+1.26,0);COL.push({x,z,r:2,h:3})}
  barrier(W);
  buildings(W,WIN,[{x:-19,z:-63,w:28,h:22,d:12,c:0x5c6bc0,a:0xffd23c,r:0,t:'AVM'},{x:17,z:-62,w:22,h:16,d:12,c:0x26a69a,a:0xffffff,r:0,t:'ECZANE'},{x:-18,z:62,w:24,h:18,d:12,c:0xef6c57,a:0xffd23c,r:Math.PI,t:'SİNEMA'},{x:18,z:62,w:22,h:24,d:12,c:0x78909c,a:0x3c7dff,r:Math.PI,t:'OTEL'},{x:62,z:0,w:32,h:14,d:12,c:0xffb74d,a:0x5c6bc0,r:-Math.PI/2,t:'OTOPARK'},{x:-62,z:0,w:32,h:20,d:12,c:0x8d6e63,a:0x26a69a,r:Math.PI/2,t:'BANKA'}]);
  const LP=[];for(const z of [-36,-24,-12,12,24,36])for(const x of [-8.2,8.2])LP.push([x,z]);for(const x of [-30,-18,18,30])LP.push([x,6.2]);lampsAt(W,LP,0x546e7a);
  trees(W,12,[0x3fae49,0x58c24a,0x2e9444],(x,z)=>Math.abs(x)>10&&Math.abs(z)>8,{pot:true})}
function mapCarsi(W,WIN){
  const cob=texRep((x,w)=>{x.fillStyle='#7d6a52';x.fillRect(0,0,w,w);const n=8,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=Math.random()*26|0;x.fillStyle='rgb('+(196+v)+','+(172+v)+','+(132+v)+')';const o=(j%2)*s/2;x.beginPath();x.ellipse(i*s+o+s/2,j*s+s/2,s*.44,s*.4,Math.random(),0,7);x.fill();x.beginPath();x.ellipse(i*s+o+s/2-w,j*s+s/2,s*.44,s*.4,0,0,7);x.fill()}},72);
  ground((x,z,n)=>{tc.setHSL(.08,.18,.78+n*.06)},cob);
  W.push(B(0xc9b38a,0,.6,0,4,1.2,4),B(0xd8c39a,0,5,0,2.6,8,2.6),B(0xa8926a,0,9.1,0,3,.4,3),Co(0xc0392b,0,10.6,0,2.1,2.6,true),Ss(0xffd23c,0,12,0,.25,.25,.25));
  for(let i=0;i<4;i++){const a=i*Math.PI/2,c=Math.cos(a),s=Math.sin(a);W.push(Cy(0xffffff,s*1.32,7.4,c*1.32,.85,.1,true,Math.PI/2,a,0),B(0x222222,s*1.4,7.6,c*1.4,.08,.6,.04,false,0,a,0),B(0x222222,s*1.4,7.4,c*1.4,.45,.07,.04,false,0,a,0))}
  COL.push({x:0,z:0,r:2.3,h:12});
  const G=[0xff9800,0xe53935,'simit',0xffeb3b,'book',0x7cb342];const SP=[[-15,-8,Math.PI/2],[-15,5,Math.PI/2],[15,-8,-Math.PI/2],[15,5,-Math.PI/2],[-8,-18,0],[8,-18,0],[-28,-26,.4],[28,-26,-.4],[-30,12,Math.PI/2],[30,12,-Math.PI/2],[-22,32,Math.PI],[22,32,Math.PI]];
  const AC=[0xe84a5f,0x3c7dff,0x2ec4b6,0xff9f43,0x9b7bd8,0x52d273];SP.forEach((p,i)=>stall(W,p[0],p[1],p[2],AC[i%6],G[i%6]));
  for(const zz of [-13,24]){for(let x=-18;x<=18;x+=1.2){const y=6.6-Math.cos(x/18*Math.PI/2)*.9;W.push(S(rnd(FC),x,y,zz,.28,.42,.05,false,Math.PI,0,0,'coneS'))}W.push(B(0x5d4037,0,6.95,zz,36.5,.05,.05,false))}
  for(const p of [[-18,-13],[18,-13],[-18,24],[18,24]]){W.push(Cy(0x5d4037,p[0],3.5,p[1],.12,7,true));COL.push({x:p[0],z:p[1],r:.3,h:7})}
  stoneWall(W);
  buildings(W,WIN,[{x:-19,z:-62,w:24,h:10,d:12,c:0xffb74d,a:0xe84a5f,r:0,t:'SİMİTÇİ',awn:0xe84a5f},{x:16,z:-62,w:24,h:12,d:12,c:0x81c784,a:0x3c7dff,r:0,t:'BAKKAL',awn:0x3c7dff},{x:-18,z:62,w:24,h:11,d:12,c:0x9575cd,a:0xffd23c,r:Math.PI,t:'KİTAPÇI',awn:0xffd23c},{x:18,z:62,w:22,h:9,d:12,c:0xe57373,a:0x2ec4b6,r:Math.PI,t:'ÇAYCI',awn:0x2ec4b6},{x:62,z:0,w:30,h:12,d:12,c:0x4fc3f7,a:0xff7a3c,r:-Math.PI/2,t:'KUAFÖR',awn:0xff7eb6},{x:-62,z:0,w:30,h:10,d:12,c:0xffd54f,a:0xe84a5f,r:Math.PI/2,t:'DÖNERCİ',awn:0xe84a5f}]);
  const LP=[[-9,-30],[9,-30],[-9,30],[9,30],[-34,-4],[34,-4],[-36,-36],[36,-36],[-36,36],[36,36]];lampsAt(W,LP,0x3e2723);
  trees(W,8,[0x3fae49,0x58c24a,0xff9ccf],(x,z)=>Math.hypot(x,z)>10&&!(Math.abs(x)<6&&z>4),{pot:true})}
function mapSokak(W,WIN){
  ground((x,z,n)=>tc.setHSL(.27+n*.02,.55,.42+n*.05));
  W.push(B(0x3d4048,0,.02,0,10,.04,A*2+60,false),B(0x3d4048,0,.021,0,A*2+60,.04,10,false));
  for(const s of [-1,1])W.push(B(0xd6d0c4,s*6,.07,0,2,.14,A*2+60,true),B(0xd6d0c4,0,.071,s*6,A*2+60,.14,2,true));
  for(let z=-70;z<=70;z+=5)if(Math.abs(z)>7)W.push(B(0xffd23c,0,.045,z,.22,.02,2.4,false),B(0xffd23c,z,.046,0,2.4,.02,.22,false));
  for(let x=-4;x<=4;x+=1.3){W.push(B(0xffffff,x,.05,-12,.65,.02,2.6,false),B(0xffffff,-12,.05,x,2.6,.02,.65,false))}
  W.push(CyH(0xd6d0c4,0,.1,0,4.9,.2,true),CyH(0x6dbb4a,0,.14,0,4.5,.22,false),Ct(0x7a4e2d,0,1.8,0,.55,3.6,true));
  for(const bl of [[0,4.6,0,2.6],[1.6,3.8,.6,1.8],[-1.5,3.9,-.7,1.9],[.3,4,-1.7,1.7],[-.4,3.7,1.7,1.7]])W.push(S(rnd([0x3fae49,0x58c24a,0x2e9444]),bl[0],bl[1],bl[2],bl[3],bl[3]*.9,bl[3],true,bl[0],bl[1],0,'ico'));
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2;W.push(S(rnd(FC),Math.cos(a)*3.8,.32,Math.sin(a)*3.8,.18,.18,.18,false,0,a,0,'ico'))}
  COL.push({x:0,z:0,r:4.9,h:.35},{x:0,z:0,r:.7,h:8});
  const HS=[[-24,-24,0,0xffcc80,0xc0453a],[24,-24,0,0x90caf9,0x5d4037],[-24,24,Math.PI,0xf48fb1,0x6d4c41],[24,24,Math.PI,0xc5e1a5,0xc0453a]];
  for(const h of HS){buildings(W,WIN,[{x:h[0],z:h[1],w:10,h:5.2,d:8,c:h[3],rc:h[4],a:0xffffff,r:h[2],roof:'pitch',door:0x6d4c41}]);colBox(h[0],h[1],10.4,8.4,h[2],9);
    const fz=h[1]+(h[2]?-1:1)*6.2;for(let x=-5;x<=5;x+=1.1)if(Math.abs(x)>1.2)W.push(B(0xffffff,h[0]+x,.45,fz,.22,.9,.1));W.push(B(0xf3efe6,h[0]-3.15,.6,fz,3.9,.1,.06,false),B(0xf3efe6,h[0]+3.15,.6,fz,3.9,.1,.06,false));
    W.push(Cy(0x5d4037,h[0]+3.6,.6,fz+(h[2]?-1:1)*.9,.06,1.2,true),B(0x3c7dff,h[0]+3.6,1.3,fz+(h[2]?-1:1)*.9,.45,.35,.6))}
  car(W,3.2,-27,0,0xe53935);car(W,-3.2,30,Math.PI,0x26a69a);car(W,27,3.2,Math.PI/2,0xffffff);car(W,-31,-3.2,-Math.PI/2,0xffc107);
  hedge(W);
  buildings(W,WIN,[{x:-19,z:-62,w:24,h:18,d:12,c:0xbcaaa4,a:0xffd23c,r:0,t:'APARTMAN'},{x:16,z:-62,w:22,h:9,d:12,c:0x81c784,a:0xe84a5f,r:0,t:'MANAV',awn:0x52d273},{x:-18,z:62,w:24,h:10,d:12,c:0xffcc80,a:0xe84a5f,r:Math.PI,t:'FIRIN',awn:0xe84a5f},{x:18,z:62,w:22,h:16,d:12,c:0x90a4ae,a:0x3c7dff,r:Math.PI,t:'APARTMAN'},{x:62,z:0,w:30,h:10,d:12,c:0xce93d8,a:0xffd23c,r:-Math.PI/2,t:'KIRTASİYE',awn:0x9b7bd8},{x:-62,z:0,w:30,h:9,d:12,c:0xfff59d,a:0x3c7dff,r:Math.PI/2,t:'POSTANE',awn:0x3c7dff}]);
  const LP=[];for(const d of [16,30,42])for(const s of [-1,1]){LP.push([7.4,s*d]);LP.push([s*d,-7.4])}lampsAt(W,LP);
  trees(W,14,[0x3fae49,0x58c24a,0x2e9444,0xff9f43,0xffd23c],(x,z)=>Math.abs(x)>8.5&&Math.abs(z)>8.5);
  grassTufts(W,500,(x,z)=>Math.abs(x)>7.5&&Math.abs(z)>7.5)}
function mapEv(W,WIN){
  ground((x,z,n)=>tc.setHSL(.28+n*.03,.62,.45+n*.05));
  for(let z=44;z>-44;z-=2.4){const x=Math.sin(z*.12)*1.2;if(Math.hypot(x,z)<6)continue;W.push(CyH(0xd7ccc8,x+(Math.random()-.5)*.3,.05,z,.8,.1,true))}
  W.push(Ct(0x6d4c41,0,2.2,0,.9,4.4,true));for(const bl of [[0,5.6,0,3],[2,4.6,.8,2.1],[-1.9,4.7,-.6,2.2],[.4,5,-2,2],[-.6,4.4,2,2]])W.push(S(rnd([0x3fae49,0x4caf50,0x2e9444]),bl[0],bl[1],bl[2],bl[3],bl[3]*.85,bl[3],true,bl[0],bl[2],0,'ico'));
  W.push(B(0x8d6e63,2.6,3.6,0,2.6,.18,.18,true),Cy(0x5d4037,3.6,2.6,0,.03,2,false),Cy(0x5d4037,1.6,2.6,0,.03,2,false),B(0xe84a5f,2.6,1.55,0,2.2,.14,.55,true));
  COL.push({x:0,z:0,r:1.1,h:9});
  {const x=-14,z=-10;W.push(B(0xe84a5f,x,1.1,z,2.6,2.2,2.6),B(0x8d6e63,x-.7,2.6,z,1.6,.2,3,true,0,0,.62),B(0x8d6e63,x+.7,2.6,z,1.6,.2,3,true,0,0,-.62),B(0x3b2416,x,.8,z+1.31,1,1.3,.05,false),S(0x8d6e63,x+1.8,.4,z+1.6,.3,.12,.3));sign('KARABAŞ','#fff6e0','#6d4c41',1.8,x,2.05,z+1.34,0);COL.push({x,z,r:1.7,h:3})}
  W.push(CyH(0xffffff,14,.25,-8,3.2,.5,true),CyH(0x4fc3f7,14,.48,-8,2.9,.1,false),S(0xffd23c,13.2,.6,-8.6,.35,.25,.35),To(0xff7eb6,15,.62,-7.2,.45,true,Math.PI/2,0,0));COL.push({x:14,z:-8,r:3.3,h:.55});
  {const x=16,z=14;W.push(B(0xa1887f,x,.75,z,3.2,.14,1.6),B(0xa1887f,x,.45,z+1.3,3.2,.1,.5),B(0xa1887f,x,.45,z-1.3,3.2,.1,.5));for(const a of [-1.3,1.3])W.push(B(0x6d4c41,x+a,.37,z,.14,.75,1.4));W.push(Cy(0xffffff,x-.6,.86,z,.3,.06,false),Cy(0xe84a5f,x+.7,.95,z+.2,.12,.22,true));COL.push({x,z,r:2,h:1})}
  {const x=-16,z=16;W.push(Cy(0x37474f,x,.9,z,.6,.5,true),Cy(0x263238,x,1.2,z,.62,.08,false),Cy(0x37474f,x,.45,z,.06,.9,true));COL.push({x,z,r:.8,h:1.3})}
  for(const r of [-2,0,2]){W.push(B(0x6d4c41,-28+r*2.2,.18,-26,1.4,.36,9));for(let i=0;i<6;i++)W.push(S(i%2?0x7cb342:0xe53935,-28+r*2.2,.5,-29.5+i*1.4,.32,.3,.32,true,0,0,0,'ico'))}COL.push({x:-28,z:-26,r:4.5,h:.4});
  for(let x=-34;x<=-20;x+=2)W.push(B(rnd([0xff7eb6,0x3c7dff,0xffd23c,0xffffff]),x,1.8,30,1.1,1,.05,false));W.push(B(0x8d6e63,-27,2.4,30,15,.04,.04,false),Cy(0x8d6e63,-35,1.2,30,.08,2.4,true),Cy(0x8d6e63,-19,1.2,30,.08,2.4,true));COL.push({x:-35,z:30,r:.3,h:2.4},{x:-19,z:30,r:.3,h:2.4});
  gnome(W,-8,-20,0xe53935);gnome(W,9,22,0x3c7dff);gnome(W,-22,8,0x52d273);gnome(W,26,-24,0xffd23c);
  for(let i=0;i<120;i++){const x=(Math.random()*2-1)*42,z=(Math.random()*2-1)*42;if(Math.abs(x-Math.sin(z*.12)*1.2)<2.5||Math.hypot(x,z)<7)continue;W.push(S(rnd(FC),x,.22,z,.17,.17,.17,false,0,Math.random()*3,0,'ico'))}
  picket(W);
  buildings(W,WIN,[{x:0,z:-60,w:30,h:11,d:13,c:0xffccbc,rc:0xc0453a,a:0xffd23c,r:0,t:'EV',roof:'pitch',door:0x8e24aa},{x:-40,z:-62,w:18,h:8,d:11,c:0xb3e5fc,rc:0x5d4037,a:0xffffff,r:0,roof:'pitch'},{x:38,z:-62,w:18,h:8,d:11,c:0xdcedc8,rc:0x6d4c41,a:0xffffff,r:0,roof:'pitch'},{x:-18,z:62,w:20,h:8,d:11,c:0xfff9c4,rc:0xc0453a,a:0xffffff,r:Math.PI,roof:'pitch'},{x:18,z:62,w:20,h:8,d:11,c:0xf8bbd0,rc:0x5d4037,a:0xffffff,r:Math.PI,roof:'pitch'},{x:62,z:0,w:26,h:8,d:11,c:0xd1c4e9,rc:0x6d4c41,a:0xffffff,r:-Math.PI/2,roof:'pitch'},{x:-62,z:0,w:26,h:8,d:11,c:0xffe0b2,rc:0xc0453a,a:0xffffff,r:Math.PI/2,roof:'pitch'}]);
  lampsAt(W,[[-6,-30],[6,-30],[-6,32],[6,32],[-34,0],[34,0]],0x3e2723);
  trees(W,14,[0x3fae49,0x58c24a,0x2e9444],(x,z)=>Math.hypot(x,z)>9&&Math.abs(x)>4,{fruit:0xff5722});
  grassTufts(W,700,(x,z)=>Math.abs(x-Math.sin(z*.12)*1.2)>1.6&&Math.hypot(x,z)>5)}
function mapKis(W,WIN){
  ground((x,z,n)=>tc.setHSL(.58,.3,.9+n*.05));
  W.push(B(0xdfe9f0,0,.025,0,6,.05,A*2+6,false),B(0xdfe9f0,0,.026,0,A*2+6,.05,6,false));
  W.push(CyH(0xffffff,0,.1,0,9.6,.2,true),CyH(0xb3e5fc,0,.13,0,9,.16,false));for(let i=0;i<10;i++){const a=i/10*Math.PI*2;W.push(Cy(0xe53935,Math.cos(a)*9.3,.6,Math.sin(a)*9.3,.06,1,true))}
  for(const x of [-4,4]){W.push(Cy(0x8d6e63,x,2.6,-16,.25,5.2,true));COL.push({x,z:-16,r:.4,h:6})}W.push(B(0xc62828,0,5.3,-16,8.6,.9,.3));sign('KIŞ FESTİVALİ','#c62828','#ffffff',7.6,0,5.3,-15.82,0);
  const SP=[[-16,-6,Math.PI/2],[-16,8,Math.PI/2],[16,-6,-Math.PI/2],[16,8,-Math.PI/2],[-26,-26,.6],[26,-26,-.6],[-28,24,2.4],[28,24,-2.4]],G=['simit',0x6d4c41,0xffffff,0xff7043];
  SP.forEach((p,i)=>stall(W,p[0],p[1],p[2],[0xc62828,0x1565c0,0x2e7d32,0xffb300][i%4],G[i%4]));
  for(const p of [[-8,-24],[9,22],[-30,4],[31,-4],[-12,30],[14,-32]]){const x=p[0],z=p[1];W.push(S(0xffffff,x,.5,z,.6,.55,.6),S(0xffffff,x,1.25,z,.45,.42,.45),S(0xffffff,x,1.85,z,.32,.3,.32),Co(0xff7043,x,1.85,z+.4,.05,.25,false,Math.PI/2,0,0),Cy(0x212121,x,2.2,z,.22,.3,true),To(0x1565c0,x,1.55,z,.3,true,Math.PI/2,0,0));COL.push({x,z,r:.7,h:2.3,soft:1})}
  for(const zz of [-30,30]){for(let x=-26;x<=26;x+=1.3){const y=7-Math.cos(x/26*Math.PI/2)*1.2;W.push(Ss(rnd([0xffd23c,0xff4d6d,0x5ee7ff,0x52d273]),x,y,zz,.13,.13,.13))}W.push(B(0x37474f,0,7.2,zz,52.5,.04,.04,false))}
  for(const p of [[-26,-30],[26,-30],[-26,30],[26,30]]){W.push(Cy(0x5d4037,p[0],3.6,p[1],.12,7.2,true));COL.push({x:p[0],z:p[1],r:.3,h:7.2})}
  for(const s of [-1,1])W.push(B(0xffffff,0,.7,s*(A+1.7),A*2+4,1.4,1.4,true),B(0xffffff,s*(A+1.7),.7,0,1.4,1.4,A*2+4,true));
  const BL=[{x:-19,z:-62,w:26,h:13,d:12,c:0x2bb3a3,a:0xffd23c,r:0,t:'KÜTÜPHANE'},{x:16,z:-62,w:24,h:16,d:12,c:0xff7059,a:0x3c7dff,r:0,t:'MÜHENDİSLİK'},{x:-18,z:62,w:24,h:10,d:12,c:0xffc93c,a:0xe84a5f,r:Math.PI,t:'YEMEKHANE'},{x:18,z:62,w:22,h:14,d:12,c:0x9b7bd8,a:0xffd23c,r:Math.PI,t:'REKTÖRLÜK'},{x:62,z:0,w:32,h:11,d:12,c:0x3c8dff,a:0xff7a3c,r:-Math.PI/2,t:'SPOR SALONU'},{x:-62,z:0,w:32,h:15,d:12,c:0xff8fb1,a:0x2ec4b6,r:Math.PI/2,t:'YURT'}];
  buildings(W,WIN,BL);for(const b of BL)xf(W,[B(0xffffff,0,b.h+.75,0,b.w+.9,.5,b.d+.9,false)],b.x,b.z,b.r);
  const LP=[];for(const d of [15,27,39])for(const dir of [[1,0],[-1,0],[0,1],[0,-1]])LP.push([dir[0]*d+(dir[1]?4.6:0),dir[1]*d+(dir[0]?-4.6:0)]);lampsAt(W,LP);
  trees(W,18,[0x2e7d32,0x1b5e20,0x388e3c],(x,z)=>!(Math.abs(x)<6.5||Math.abs(z)<6.5||Math.hypot(x,z)<14),{snow:1})}
const MAPS=[null,mapKampus,mapMetro,mapCarsi,mapSokak,mapEv,mapKis];
function buildWorld(ch){ch=Math.max(1,Math.min(6,ch||1));if(!drops)buildSky();clearWorld();curMap=ch;const W=[],WIN=[];MAPS[ch](W,WIN);
  if(WIN.length){const wi=new THREE.InstancedMesh(new THREE.BoxGeometry(1.45,1.65,.16),winM,WIN.length);WIN.forEach((w,i)=>{_m.compose(_p.set(w[0],w[1],w[2]),qE(0,w[3],0),_s.set(1,1,1));wi.setMatrixAt(i,_m)});wi.frustumCulled=false;WG.add(wi)}
  const st=build(W,.08);const sm=new THREE.Mesh(st.f,TOON);sm.castShadow=true;sm.receiveShadow=true;WG.add(sm);if(st.l)WG.add(new THREE.Mesh(st.l,OUT));
  drops.visible=ch===1;if(typeof shadowDirty!=='undefined')shadowDirty=true}
