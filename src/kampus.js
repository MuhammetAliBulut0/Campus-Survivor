/* ===== Kampüs v2: painted ground, rounded props, living details ===== */
const PROPC={};
function propT(k,fn){if(!PROPC[k]){PROPC[k]=fn();if(window.__PT)window.__PT[k]=PROPC[k].f.index.count/3}return PROPC[k]}
function propAt(k,fn,x,y,z,ry,s){const G=propT(k,fn),m=partMesh(G,TOON);m.userData.st=1;m.position.set(x,y,z);m.rotation.y=ry||0;if(s)m.scale.setScalar(s);m.castShadow=true;WG.add(m);return m}
const rr=(a,b)=>a+Math.random()*(b-a);
/* ---- painted ground (canvas) ---- */
function paintGround(R,draw,size){const N=size||2048,t=canvasTex(N,N,(x)=>{const s=N/(2*R);x.save();x.translate(N/2,N/2);x.scale(s,s);draw(x,s);x.restore()});t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const g=new THREE.PlaneGeometry(2*R,2*R,1,1);g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,toonify(new THREE.MeshToonMaterial({map:t,gradientMap:gm}),'gnd'));m.receiveShadow=true;m.userData.disp=true;m.position.y=.005;WG.add(m);
  const o=new THREE.PlaneGeometry(600,600,1,1);o.rotateX(-Math.PI/2);const om=new THREE.Mesh(o,toonify(new THREE.MeshToonMaterial({color:0x6aa646,gradientMap:gm}),''));om.position.y=-.02;om.receiveShadow=true;om.userData.disp=true;WG.add(om);return m}
function strokes(x,n,R,cols,len,w,ok){for(let i=0;i<n;i++){const px=rr(-R,R),pz=rr(-R,R);if(ok&&!ok(px,pz))continue;const a=rr(0,Math.PI*2),l=len*rr(.5,1.2);x.strokeStyle=cols[(Math.random()*cols.length)|0];x.lineWidth=w*rr(.6,1.4);x.beginPath();x.moveTo(px,pz);x.quadraticCurveTo(px+Math.cos(a)*l*.5+rr(-.1,.1),pz+Math.sin(a)*l*.5,px+Math.cos(a)*l,pz+Math.sin(a)*l);x.stroke()}}
function kampusGround(TP){paintGround(68,(x,s)=>{x.lineCap='round';
  // grass base with soft colour fields
  x.fillStyle='#6fae47';x.fillRect(-68,-68,136,136);
  for(let i=0;i<70;i++){const g=x.createRadialGradient(0,0,0,0,0,1);const c=['rgba(140,196,82,.35)','rgba(78,148,62,.35)','rgba(170,190,90,.25)','rgba(96,160,70,.3)'][i%4];g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.translate(rr(-66,66),rr(-66,66));const r=rr(4,13);x.scale(r,r*rr(.6,1));x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,Math.PI*2);x.fill();x.restore()}
  for(let i=-68;i<68;i+=4){x.fillStyle=i/4%2?'rgba(255,255,220,.035)':'rgba(0,40,0,.03)';x.fillRect(i,-68,4,136)}
  strokes(x,26000,66,['#5f9e3e','#7dbb52','#8fc95c','#4e8c36','#a5cf63','#689f43'],.55,.07);
  // tree shade + fallen petals/leaves
  for(const t of TP){const g=x.createRadialGradient(t.x,t.z,0,t.x,t.z,3.4);g.addColorStop(0,'rgba(40,60,20,.28)');g.addColorStop(1,'rgba(40,60,20,0)');x.fillStyle=g;x.fillRect(t.x-4,t.z-4,8,8);
    const lc='#'+new THREE.Color(t.c).getHexString();for(let i=0;i<40;i++){x.fillStyle=lc;x.globalAlpha=rr(.5,.9);x.beginPath();x.ellipse(t.x+rr(-3,3),t.z+rr(-3,3),.09,.05,rr(0,3),0,Math.PI*2);x.fill()}x.globalAlpha=1}
  // flower-bed soil strips
  x.fillStyle='#7a5a3c';for(const d of [1,-1]){x.fillRect(3.2,d>0?3.2:-4.4,40,1.2);x.fillRect(-43.2,d>0?3.2:-4.4,40,1.2);x.fillRect(d>0?3.2:-4.4,3.2,1.2,40);x.fillRect(d>0?3.2:-4.4,-43.2,1.2,40)}
  strokes(x,3000,44,['#8c6a48','#6a4c32','#9b7a55'],.25,.06,(a,b)=>(Math.abs(Math.abs(a)-3.8)<.6&&Math.abs(b)>12)||(Math.abs(Math.abs(b)-3.8)<.6&&Math.abs(a)>12));
  // paths: paving stones
  const pave=(x0,z0,w,h,hor)=>{x.fillStyle='#d9c4a0';x.fillRect(x0,z0,w,h);const L=hor?w:h,W=hor?h:w,tl=.9,tw=.6;
    for(let a=0;a<L;a+=tl)for(let b=0,r=0;b<W;b+=tw,r++){const o=(r%2)*tl/2,u=a+o;const v=rr(-.06,.06),c=Math.round(205+v*255),cc=`rgb(${c+12},${c-6},${c-40})`;x.fillStyle=cc;
      if(hor)x.fillRect(x0+u+.04,z0+b+.04,tl-.08,tw-.08);else x.fillRect(x0+b+.04,z0+u+.04,tw-.08,tl-.08)}
    x.strokeStyle='#b79c74';x.lineWidth=.22;x.strokeRect(x0,z0,w,h)};
  pave(-3,-68,6,57,false);pave(-3,11,6,57,false);pave(-68,-3,57,6,true);pave(11,-3,57,6,true);
  // plaza rings
  const ring=(r0,r1,n,c0,c1)=>{for(let i=0;i<n;i++){const a0=i/n*Math.PI*2,a1=(i+1)/n*Math.PI*2-.012;x.fillStyle=i%2?c0:c1;x.beginPath();x.arc(0,0,r1,a0,a1);x.arc(0,0,r0,a1,a0,true);x.closePath();x.fill()}};
  x.fillStyle='#b79c74';x.beginPath();x.arc(0,0,11.2,0,Math.PI*2);x.fill();
  ring(10.3,11,96,'#e8d3ab','#dcc497');ring(9.1,10.2,84,'#cfb68c','#d9c29a');
  ring(8.55,9.05,72,'#c97a55','#d98c63');ring(7.4,8.5,48,'#e9dcc0','#dfcfae');ring(7.9,8.0,1,'#58b1a4','#58b1a4');for(let i=0;i<48;i++){const a=i/48*Math.PI*2;x.fillStyle=i%2?'#58b1a4':'#c97a55';x.beginPath();x.arc(Math.cos(a)*7.95,Math.sin(a)*7.95,.16,0,Math.PI*2);x.fill()}
  for(let i=0;i<8;i++){x.save();x.rotate(i/8*Math.PI*2+Math.PI/8);x.fillStyle='#c97a55';x.beginPath();x.moveTo(7.45,0);x.lineTo(8.5,-.32);x.lineTo(9.6,0);x.lineTo(8.5,.32);x.closePath();x.fill();x.restore()}
  ring(4.8,7.3,60,'#e6d2ab','#dac59c');ring(5.2,5.4,1,'#bfa47c','#bfa47c');
  // wear: grass creeping on path edges, cracks, puddles of coffee
  strokes(x,2500,44,['#6fa847','#86b957','#5c963c'],.4,.08,(a,b)=>(Math.abs(Math.abs(a)-3)<.35&&Math.abs(b)>11)||(Math.abs(Math.abs(b)-3)<.35&&Math.abs(a)>11));
  x.strokeStyle='rgba(90,70,50,.55)';x.lineWidth=.05;for(let i=0;i<40;i++){let px=rr(-2.6,2.6),pz=rr(-42,42);if(i%2){const t=px;px=pz;pz=t}if(Math.hypot(px,pz)<11)continue;x.beginPath();x.moveTo(px,pz);for(let k=0;k<4;k++){px+=rr(-.4,.4);pz+=rr(-.4,.4);x.lineTo(px,pz)}x.stroke()}
  for(const p of KAMP.spill){const g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],.7);g.addColorStop(0,'rgba(92,52,24,.8)');g.addColorStop(.7,'rgba(110,64,30,.55)');g.addColorStop(1,'rgba(110,64,30,0)');x.fillStyle=g;x.beginPath();x.ellipse(p[0],p[1],.75,.5,p[2],0,Math.PI*2);x.fill()}
  // soft AO under props
  for(const c of KAMP.ao){const g=x.createRadialGradient(c[0],c[1],0,c[0],c[1],c[2]);g.addColorStop(0,'rgba(30,25,40,.38)');g.addColorStop(1,'rgba(30,25,40,0)');x.fillStyle=g;x.beginPath();x.arc(c[0],c[1],c[2],0,Math.PI*2);x.fill()}
},gq().dyn?4096:2048)}
const KAMP={spill:[],ao:[]};
/* ---- prop templates ---- */
function tFountain(){const S0=0xd9ccb2,S1=0xece2cf,P=[E(S0,0,.28,0,4.62,.34,4.62,{k:.1}),E(0,0,.86,0,4.22,.42,4.22,{op:'sub',k:.12}),Tr(S1,0,.6,0,4.42,.2,{k:.12}),
  Cp(S0,0,.3,0,0,2.5,0,.75,.42,{k:.2}),E(S1,0,1.45,0,.62,.28,.62,{k:.2}),E(S0,0,2.72,0,1.82,.3,1.82,{k:.18}),E(0,0,2.98,0,1.6,.3,1.6,{op:'sub',k:.1}),Tr(S1,0,2.84,0,1.68,.1,{k:.08}),
  Cp(S1,0,2.8,0,0,3.55,0,.24,.16,{k:.1}),E(0xffd23c,0,3.7,0,.19,.19,.19,{k:.04})];
  for(let i=0;i<32;i++){const a=i/32*Math.PI*2;P.push(Rb(i%2?0x3fb6aa:0xf4e9d4,Math.cos(a)*4.6,.32,Math.sin(a)*4.6,.16,.14,.5,.02,{op:'paint',rot:[0,-a,0]}))}
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;P.push(E(0x3fb6aa,Math.cos(a)*1.8,2.66,Math.sin(a)*1.8,.14,.1,.14,{op:'paint'}))}
  return sdPart(P,[-5,-.05,-5],[5,3.95,5],.14,.03)}
const WOOD=0xc0804a,WOODD=0x9a6236,IRON=0x34303d,WHT=0xf5f1e8;
function tBench(){return sdPart([Rb(WOOD,0,.62,0,1.3,.05,.33,.04,{k:.02}),Rb(WOODD,0,.64,.12,1.3,.012,.01,0,{op:'paint'}),Rb(WOODD,0,.64,-.12,1.3,.012,.01,0,{op:'paint'}),Rb(WOOD,0,1.0,-.36,1.3,.17,.04,.035,{rot:[-.18,0,0],k:.02}),Rb(WOODD,0,1.0,-.33,1.3,.012,.05,0,{op:'paint'}),
  Cp(IRON,-1.05,0,.25,-1.05,.6,.22,.05,.05,{k:.04}),Cp(IRON,-1.05,0,-.25,-1.05,1.15,-.42,.05,.045,{k:.04}),Cp(IRON,1.05,0,.25,1.05,.6,.22,.05,.05,{k:.04}),Cp(IRON,1.05,0,-.25,1.05,1.15,-.42,.05,.045,{k:.04}),
  Cp(IRON,-1.05,.42,.25,-1.05,.42,-.3,.035,.035,{k:.03}),Cp(IRON,1.05,.42,.25,1.05,.42,-.3,.035,.035,{k:.03}),Tr(IRON,-1.05,.8,.18,.14,.035,{rot:[0,0,Math.PI/2],k:.02}),Tr(IRON,1.05,.8,.18,.14,.035,{rot:[0,0,Math.PI/2],k:.02})],[-1.45,-.05,-.55],[1.45,1.4,.45],.06,.02)}
function tPicnic(){const P=[Rb(WOOD,0,.8,0,.95,.05,.42,.04,{k:.02}),Rb(WOODD,0,.82,0,.95,.012,.006,0,{op:'paint'})];for(const s of [-1,1])P.push(Rb(WOOD,0,.47,s*.72,.95,.045,.16,.035,{k:.02}),Cp(WOODD,-.7,0,s*.95,-.7,.8,s*.05,.05,.05,{k:.03}),Cp(WOODD,.7,0,s*.95,.7,.8,s*.05,.05,.05,{k:.03}));
  P.push(Cp(WHT,0,.8,0,0,2.4,0,.035,.03,{k:.02}),E(0xe84a5f,0,2.35,0,1.25,.26,1.25,{k:.06}),E(0xe84a5f,0,2.2,0,1.2,.2,1.2,{op:'sub',k:.02}));
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;P.push(Cp(WHT,0,2.42,0,Math.cos(a)*1.25,2.2,Math.sin(a)*1.25,.06,.06,{op:'paint'}))}
  P.push(E(0xffd23c,0,2.6,0,.06,.05,.06,{k:.02}));return sdPart(P,[-1.4,-.05,-1.4],[1.4,2.7,1.4],.075,.02)}
function tKiosk(){const W2=0xfff3df,T=0x2ec4b6,P=[Rb(W2,0,1.2,0,1.6,1.2,1.25,.12,{k:.03}),Rb(0xe0cfb4,0,.12,0,1.66,.12,1.31,.05,{k:.02}),Rb(0x5a4a6e,0,1.15,1.24,1.3,.62,.05,.04,{op:'sub',k:.02}),Rb(0x3c3247,0,1.15,1.1,1.28,.6,.05,.02,{k:.01}),
  Rb(WOOD,0,.92,1.34,1.4,.06,.2,.03,{k:.02}),Rb(0xc68642,0,.98,1.36,1.3,.02,.15,0,{op:'paint'}),Rb(T,0,2.5,0,1.7,.1,1.35,.06,{k:.03})];
  for(let i=0;i<8;i++)P.push(Rb(i%2?0xffffff:0xe84a5f,-1.4+i*.4,2.05,1.65,.2,.05,.45,.03,{rot:[.42,0,0],k:.015}));
  P.push(E(0xc0e8ff,-1.0,1.2,-1.25,.4,.45,.03,{op:'paint'}),Rb(0x5d4037,1.0,1.55,1.31,.35,.25,.03,.02,{k:.01}),Rb(0xf5f1e8,1.0,1.55,1.34,.3,.2,.02,0,{op:'paint'}));
  for(let i=0;i<3;i++)P.push(Cp(0xffffff,-.7+i*.5,1.02,1.4,-.7+i*.5,1.2,1.4,.06,.07,{k:.01}),Rb(0x8d6e63,-.7+i*.5,1.1,1.4,.075,.03,.075,.03,{op:'paint'}));
  return sdPart(P,[-1.85,-.05,-1.45],[1.85,2.7,2.05],.08,.02)}
function tVend(){const R=0xd63a3a,P=[Rb(R,0,1.15,0,.65,1.15,.48,.08,{k:.02}),Rb(0x2b2633,-.1,1.35,.46,.42,.65,.04,.03,{k:.01}),Rb(0x98d8ff,-.1,1.35,.5,.38,.6,.01,0,{op:'paint'}),
  Cp(0xffffff,-.35,1.6,.51,.1,1.1,.51,.012,.012,{op:'paint'}),Cp(0xffffff,-.05,1.85,.51,.12,1.3,.51,.012,.012,{op:'paint'}),Cp(0xffffff,-.3,1.2,.51,-.1,1.0,.51,.01,.01,{op:'paint'}),
  Rb(0x37474f,.47,1.35,.47,.12,.42,.03,.02,{k:.01}),Rb(0x1d1b22,-.1,.42,.47,.4,.12,.04,.03,{k:.01}),Rb(0xffffff,0,2.12,.47,.55,.1,.02,0,{op:'paint'}),Rb(0xb71c1c,0,2.3,0,.68,.03,.5,.02,{k:.02})];
  for(let r=0;r<3;r++)for(let i=0;i<3;i++)P.push(Cp([0xffbf3c,0x3c7dff,0x52d273,0xff7eb6][(r+i)%4],-.32+i*.22,1.0+r*.35,.44,-.32+i*.22,1.18+r*.35,.44,.055,.055,{k:.005}));
  return sdPart(P,[-.75,-.05,-.6],[.75,2.42,.62],.058,.02)}
function tCan(){return sdPart([Cp(0xd63a3a,0,0,0,0,.24,0,.065,.065,{k:.01}),Rb(0xdfe3e8,0,.235,0,.06,.01,.06,.01,{op:'paint'}),Rb(0xffffff,0,.12,0,.07,.03,.07,0,{op:'paint'})],[-.1,-.05,-.1],[.1,.3,.1],.03,.01)}
function tCup(){return sdPart([Cp(WHT,0,0,0,0,.26,0,.07,.09,{k:.01}),Rb(0x8d6e63,0,.12,0,.1,.05,.1,.04,{op:'paint'}),E(WHT,0,.27,0,.1,.025,.1,{k:.01}),E(0x6d4c41,0,.29,0,.05,.012,.05,{op:'paint'})],[-.13,-.05,-.13],[.13,.32,.13],.028,.01)}
function tBike(c){return sdPart([Tr(0x26232b,-.52,.36,0,.32,.035,{rot:[0,0,Math.PI/2],k:.01}),Tr(0x26232b,.52,.36,0,.32,.035,{rot:[0,0,Math.PI/2],k:.01}),Tr(0xb0bec5,-.52,.36,0,.12,.02,{rot:[0,0,Math.PI/2],k:.01}),Tr(0xb0bec5,.52,.36,0,.12,.02,{rot:[0,0,Math.PI/2],k:.01}),
  Cp(c,-.52,.36,0,-.05,.4,0,.03,.03,{k:.01}),Cp(c,-.05,.4,0,.35,.78,0,.03,.03,{k:.01}),Cp(c,-.18,.82,0,.35,.78,0,.03,.03,{k:.01}),Cp(c,-.52,.36,0,-.18,.82,0,.028,.028,{k:.01}),Cp(c,-.05,.4,0,-.18,.82,0,.03,.03,{k:.01}),Cp(c,.52,.36,0,.4,.95,0,.028,.028,{k:.01}),
  Rb(0x26232b,-.22,.9,0,.12,.03,.06,.03,{k:.01}),Cp(0x26232b,.34,1.0,-.24,.42,.98,.24,.022,.022,{k:.01}),E(c,-.05,.4,0,.07,.07,.04,{k:.01}),Rb(c,-.52,.66,0,.18,.02,.07,.02,{k:.01})],[-.9,-.02,-.3],[.9,1.08,.3],.034,.012)}
function tRack(){const P=[];for(let i=0;i<5;i++)P.push(Tr(0x8a9aa8,-1.6+i*.8,.3,0,.28,.035,{rot:[Math.PI/2,0,0],clip:[0,-1,0,-.3],k:.01}));P.push(Rb(0x7d8a96,0,.02,0,1.95,.03,.1,.02,{k:.01}));return sdPart(P,[-2.05,-.05,-.12],[2.05,.65,.12],.05,.012)}
function tBoard(){return sdPart([Rb(WOODD,0,1.45,0,1.15,.72,.07,.05,{k:.02}),Rb(0xc8915a,0,1.45,.07,1.02,.6,.02,.01,{k:.005}),Cp(WOODD,-1.0,0,0,-1.0,1.4,0,.07,.06,{k:.03}),Cp(WOODD,1.0,0,0,1.0,1.4,0,.07,.06,{k:.03}),Rb(0xa0522d,0,2.24,0,1.28,.08,.16,.04,{k:.02})],[-1.4,-.05,-.25],[1.4,2.4,.25],.065,.015)}
function tGate(){const P=[Cp(0x9aa3ad,0,0,0,0,1.0,0,.13,.13,{k:.02}),Rb(0x37474f,0,1.02,0,.16,.04,.16,.03,{k:.01}),Rb(0x52d273,0,1.04,.1,.05,.01,.04,0,{op:'paint'})];for(let i=0;i<3;i++){const a=i/3*Math.PI*2;P.push(Cp(0xc0c8d0,0,.85,0,Math.sin(a)*.5,.85,Math.cos(a)*.5,.025,.025,{k:.01}))}return sdPart(P,[-.6,-.05,-.6],[.6,1.12,.6],.035,.012)}
function tPillar(){return sdPart([Rb(0xe7dccb,0,1.7,0,.32,1.7,.32,.06,{k:.02}),Rb(0xcbbca6,0,.15,0,.4,.15,.4,.04,{k:.02}),Rb(0xcbbca6,0,3.35,0,.38,.1,.38,.04,{k:.02})],[-.45,-.05,-.45],[.45,3.5,.45],.08,.02)}
function tPaper(){const t=canvasTex(128,160,(x,w,h)=>{x.fillStyle='#fbf8ef';x.fillRect(0,0,w,h);x.strokeStyle='#9fc3e6';x.lineWidth=2;for(let y=30;y<h;y+=12){x.beginPath();x.moveTo(8,y);x.lineTo(w-8,y);x.stroke()}x.strokeStyle='#f19a9a';x.beginPath();x.moveTo(20,0);x.lineTo(20,h);x.stroke();
  x.fillStyle='#55526a';for(let y=36;y<h-14;y+=12){x.fillRect(26,y-6,rr(40,90),3)}x.strokeStyle='#e53935';x.lineWidth=5;x.beginPath();x.arc(98,22,14,0,Math.PI*2);x.stroke();x.fillStyle='#e53935';x.font='900 18px Rubik, sans-serif';x.textAlign='center';x.fillText('45',98,28)});return t}
function posterTex(i){const P=[['ROBOTİK','KULÜBÜ','#2ec4b6','#fff'],['TİYATRO','SEÇMELERİ','#e84a5f','#fff6e0'],['BAHAR','ŞENLİĞİ','#ffd23c','#3b2a4a'],['KAYIP','KEDİ!','#fff6e0','#e84a5f'],['KODLAMA','GECESİ','#3b2a4a','#52d273'],['FİNAL','HAFTASI','#ff8a3c','#fff']][i%6];
  return canvasTex(160,220,(x,w,h)=>{x.fillStyle=P[2];x.fillRect(0,0,w,h);x.fillStyle=P[3];x.textAlign='center';x.font='900 28px Rubik, sans-serif';x.fillText(P[0],w/2,52);x.font='800 22px Rubik, sans-serif';x.fillText(P[1],w/2,82);
    x.strokeStyle=P[3];x.lineWidth=5;x.lineCap='round';x.beginPath();if(i%6===3){x.arc(w/2,150,30,0,Math.PI*2);x.moveTo(w/2-24,128);x.lineTo(w/2-30,104);x.lineTo(w/2-8,122);x.moveTo(w/2+24,128);x.lineTo(w/2+30,104);x.lineTo(w/2+8,122)}else if(i%6===0){x.rect(w/2-30,120,60,50);x.moveTo(w/2,120);x.lineTo(w/2,104)}else{for(let k=0;k<5;k++){const a=k/5*Math.PI*2-Math.PI/2;x.lineTo(w/2+Math.cos(a)*34,150+Math.sin(a)*34);x.lineTo(w/2+Math.cos(a+.63)*14,150+Math.sin(a+.63)*14)}x.closePath()}x.stroke();
    x.fillStyle='rgba(0,0,0,.12)';x.fillRect(0,h-26,w,26);x.fillStyle=P[3];x.font='700 13px Rubik, sans-serif';x.fillText('Salı 18:00 · Amfi B',w/2,h-9)})}
function decal(tex,w,h,x,y,z,ry,rx,rz){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),toonify(new THREE.MeshToonMaterial({map:tex,gradientMap:gm,transparent:true,alphaTest:.3}),'dec'));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0,'YXZ');m.userData.disp=true;m.receiveShadow=true;WG.add(m);return m}
/* ---- stylised SDF trees with wind ---- */
const TREET={};
function treeTemplates(){if(TREET.c)return TREET;const C=0xff00fe,T=0x7a4e2d,canopy=[],trunk=[];
  const lumpsets=[[[0,3.3,0,1.6],[.95,2.85,.4,1.15],[-.9,2.9,-.3,1.2],[.2,3.0,-.95,1.1],[-.3,4.1,.1,1.05],[.5,2.6,.9,.95]],[[0,3.0,0,1.45],[0,4.05,0,1.05],[.85,3.3,.3,.9],[-.8,3.2,.25,.95],[0,3.4,-.85,.95]],[[0,3.5,0,1.25],[1.1,3.2,.2,1.0],[-1.05,3.25,-.1,1.05],[0,3.3,1.0,.9],[0,3.2,-1.05,.95],[0,4.3,0,.8]]];
  for(const L of lumpsets){const P=L.map(l=>E(C,l[0],l[1],l[2],l[3],l[3]*.88,l[3],{k:.45}));for(let i=0;i<14;i++){const a=i*2.4,y=rr(2.4,4.2),r=1.55;P.push(E(0xff00fd,Math.cos(a)*r*.8,y,Math.sin(a)*r*.8,.22,.12,.22,{op:'paint'}))}
    canopy.push(sdfMeshData(P,[-2.7,1.2,-2.7],[2.7,5.4,2.7],.15,{aoS:.3}))}
  trunk.push(sdfMeshData([Cp(T,0,0,0,0,3.0,0,.3,.17,{k:.05}),E(T,.22,.1,0,.2,.16,.14,{k:.2}),E(T,-.18,.1,.12,.18,.14,.16,{k:.2}),E(T,0,.1,-.2,.16,.14,.18,{k:.2}),Cp(T,0,1.9,0,.75,2.8,.25,.1,.06,{k:.1}),Cp(T,0,2.2,0,-.6,3.0,-.3,.09,.05,{k:.1}),
    Cp(shade(T,-.12),.05,.6,.28,.08,1.4,.27,.02,.02,{op:'paint'}),Cp(shade(T,-.12),-.2,1.0,.2,-.18,1.9,.16,.02,.02,{op:'paint'})],[-1,-.1,-.6],[1,3.3,.6],.07,{}));
  TREET.c=canopy;TREET.t=trunk;return TREET}
const TREEG={};
function treeGeo(i,col){const k=i+'|'+col;if(TREEG[k])return TREEG[k];const T=treeTemplates(),d=T.c[i],lc=shade(col,.1),dc=shade(col,-.08),g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(d.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(d.nor,3));g.setAttribute('color',new THREE.BufferAttribute(sdRecolor(d,{0xff00fe:col,0xff00fd:lc}),3));g.setIndex(d.idx);g.computeBoundingSphere();
  return TREEG[k]={f:g,l:hullGeo(g,.04)}}
function trunkGeo(){if(TREEG.t)return TREEG.t;const d=treeTemplates().t[0],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(d.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(d.nor,3));g.setAttribute('color',new THREE.BufferAttribute(d.col,3));g.setIndex(d.idx);g.computeBoundingSphere();return TREEG.t={f:g,l:hullGeo(g,.03)}}
function treesV2(n,TC,ok){const T=[];
  for(let k=0;k<900&&T.length<n;k++){const x=(Math.random()*2-1)*41,z=(Math.random()*2-1)*41;if(!ok(x,z))continue;if(T.some(p=>Math.hypot(p.x-x,p.z-z)<7.5))continue;if(COL.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+2.5))continue;T.push({x,z,s:.85+Math.random()*.45,c:rnd(TC),v:(Math.random()*3)|0})}
  for(const t of T){const g=new THREE.Group(),sw=new THREE.Group();g.add(sw);sw.add(partMesh(trunkGeo(),TOON));const cm=partMesh(treeGeo(t.v,t.c),TOON);sw.add(cm);g.traverse(o=>{if(o.isMesh&&o.material===TOON){o.castShadow=true}if(o.isMesh&&o.material===OUT){o.userData.envOl=1;o.visible=gqk()!=='low'}});
    g.position.set(t.x,0,t.z);g.scale.setScalar(t.s);g.rotation.y=Math.random()*6;WG.add(g);const tr={m:g,sw,x:t.x,z:t.z,c:t.c,fall:0,gone:0,dx:0,dz:1,ph:Math.random()*6};TREES.push(tr);COL.push({x:t.x,z:t.z,r:.85*t.s,h:7,soft:1,tree:tr})}
  GFXU.push(dt=>{const w=TU.uWind.value;for(const tr of TREES)if(tr.sw&&!tr.fall)tr.sw.rotation.set(Math.sin(w*1.3+tr.ph)*.012,0,Math.sin(w*.9+tr.ph*1.7)*.018)});return T}
/* ---- instanced grass + flowers with wind ---- */
const GRASS_V='uniform float uWind;';
const GRASS_B='{vec3 ip=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);float k=max(position.y,0.)*max(position.y,0.);transformed.x+=sin(uWind*2.1+ip.x*.35+ip.z*.2)*.22*k;transformed.z+=sin(uWind*1.7+ip.z*.3)*.12*k;}';
function grassGeo(){if(PROPC.grass)return PROPC.grass;const pos=[],col=[],nor=[];const blades=7;
  for(let b=0;b<blades;b++){const a=b/blades*Math.PI*2+rr(-.3,.3),r=rr(.02,.12),h=rr(.32,.58),w=.055,lx=Math.cos(a)*r,lz=Math.sin(a)*r,tx=lx+Math.cos(a)*h*.35,tz=lz+Math.sin(a)*h*.35,px=-Math.sin(a)*w,pz=Math.cos(a)*w;
    pos.push(lx-px,0,lz-pz,lx+px,0,lz+pz,tx,h,tz);col.push(.62,.66,.5,.62,.66,.5,1.18,1.1,.85);for(let i=0;i<3;i++)nor.push(Math.cos(a)*.3,.95,Math.sin(a)*.3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return PROPC.grass=g}
function flowerGeo(){if(PROPC.flower)return PROPC.flower;const P=[Cp(0x4e8c36,0,0,0,0,.28,0,.018,.015,{k:.01}),E(0xff00fe,0,.32,0,.11,.035,.11,{k:.01}),E(0xffd23c,0,.35,0,.04,.025,.04,{k:.01}),E(0x6fae47,.07,.12,0,.07,.015,.035,{rot:[0,0,.5],k:.01})];
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;P.push(E(0xff00fd,Math.cos(a)*.085,.32,Math.sin(a)*.085,.06,.02,.06,{op:'paint'}))}
  const d=sdfMeshData(P,[-.16,-.03,-.16],[.16,.4,.16],.042,{ao:0});return PROPC.flower=d}
function grassField(n,ok,tint){const Q=gq(),cnt=Math.round(n*Q.grass),g=grassGeo(),m=new THREE.InstancedMesh(g,toonify(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm,side:THREE.DoubleSide}),'grass',{vert:GRASS_V,vbody:GRASS_B,rimK:'.3'}),cnt);
  let i=0;for(let k=0;k<cnt*6&&i<cnt;k++){const x=rr(-A,A),z=rr(-A,A);if(!ok(x,z))continue;const s=rr(.7,1.35);_m.compose(_p.set(x,0,z),qE(0,rr(0,6),0),_s.set(s,s*rr(.8,1.2),s));m.setMatrixAt(i,_m);tc.setHSL(.24+rr(-.03,.04),.55,.42+rr(-.06,.06));if(tint)tc.lerp(_c.setHex(tint),.3);m.setColorAt(i,tc);i++}
  m.count=i;m.receiveShadow=true;m.frustumCulled=false;m.userData.disp=true;WG.add(m);return m}
function flowerField(pts){const d=flowerGeo(),F=[0xff4d6d,0xffd23c,0xff8fd8,0xffffff,0x9b7bff,0xff8a3c],byC={};for(const p of pts){const c=rnd(F);(byC[c]=byC[c]||[]).push(p)}
  for(const c in byC){const col=sdRecolor(d,{0xff00fe:+c,0xff00fd:shade(+c,.12)}),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(d.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(d.nor,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(d.idx);
    const L=byC[c],m=new THREE.InstancedMesh(g,toonify(new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gm}),'grass',{vert:GRASS_V,vbody:GRASS_B,rimK:'.3'}),L.length);
    L.forEach((p,i)=>{const s=rr(.85,1.3);_m.compose(_p.set(p[0],0,p[1]),qE(rr(-.15,.15),rr(0,6),rr(-.15,.15)),_s.set(s,s,s));m.setMatrixAt(i,_m)});m.frustumCulled=false;m.userData.disp=true;WG.add(m)}}
/* ---- drifting leaves ---- */
function leafDrift(n,cols){const g=new THREE.PlaneGeometry(.16,.1),m=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),n);m.userData.disp=true;m.frustumCulled=false;const L=[];
  for(let i=0;i<n;i++){L.push({x:rr(-30,30),y:rr(.2,6),z:rr(-30,30),r:rr(0,6),s:rr(.5,1.3),ph:rr(0,6)});m.setColorAt(i,_c.setHex(rnd(cols)))}WG.add(m);
  GFXU.push(dt=>{const cx=P?P.x:0,cz=P?P.z:0,w=TU.uWind.value;L.forEach((l,i)=>{l.x+=(1.6+Math.sin(w*.7+l.ph))*dt;l.z+=(.6+Math.sin(w*1.1+l.ph*2))*dt*.8;l.y-=dt*(.35+Math.sin(w*2+l.ph)*.3);l.r+=dt*(2+l.s);
    if(l.y<.03||Math.abs(l.x-cx)>26||Math.abs(l.z-cz)>26){l.x=cx+rr(-26,-6);l.z=cz+rr(-22,22);l.y=rr(3,7)}
    _m.compose(_p.set(l.x,l.y,l.z),qE(l.r,l.r*.7,Math.sin(l.r)*.8),_s.set(l.s,l.s,l.s));m.setMatrixAt(i,_m)});m.instanceMatrix.needsUpdate=true})}
/* ---- distant skyline (İstanbul silhouette) ---- */
function skyline(){const W=[],R0=150;
  for(let i=0;i<70;i++){const a=i/70*Math.PI*2+rr(-.03,.03),r=R0+rr(0,40),h=rr(8,34),w=rr(6,14);W.push(B(rnd([0x8f8fb8,0x9a93bd,0x8486ae,0xa19ac0]),Math.cos(a)*r,h/2,Math.sin(a)*r,w,h,w,false,0,-a,0))}
  const mosque=(a,r,s)=>{const x=Math.cos(a)*r,z=Math.sin(a)*r;W.push(S(0x8c86b0,x,14*s,z,13*s,11*s,13*s,false),B(0x8c86b0,x,6*s,z,30*s,12*s,24*s,false),S(0x8c86b0,x+12*s,9*s,z,6*s,5*s,6*s,false),S(0x8c86b0,x-12*s,9*s,z,6*s,5*s,6*s,false));
    for(const o of [-1,1]){W.push(Cy(0x8c86b0,x+o*20*s,20*s,z+o*6*s,1.1*s,40*s,false),Co(0x8c86b0,x+o*20*s,43*s,z+o*6*s,1.4*s,6*s,false))}};
  mosque(-.9,215,1.1);mosque(2.3,225,.9);
  {const a=-2.2,r=205,x=Math.cos(a)*r,z=Math.sin(a)*r;W.push(Cy(0x8c86b0,x,22,z,5,44,false),Co(0x8c86b0,x,50,z,6.5,12,false))}
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2+.3,r=255;W.push(S(0x9fa6bf,Math.cos(a)*r,0,Math.sin(a)*r,rr(50,80),rr(18,30),rr(40,60),false))}
  const g=build(W,0),m=new THREE.Mesh(g.f,new THREE.MeshBasicMaterial({vertexColors:true,fog:true}));m.userData.disp=true;WG.add(m);
  const fogNear=m.material;fogNear.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>','#ifdef USE_FOG\nfloat fd=smoothstep(fogNear*.4,fogFar*1.15,fogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,min(fd,.86));\n#endif')}}
/* ---- the map ---- */
function mapKampusV2(W,WIN){KAMP.spill=[];KAMP.ao=[];
  const R=Math.PI;
  // fountain (detailed)
  propAt('fountain',tFountain,0,0,0,0);KAMP.ao.push([0,0,6.2]);
  COL.push({x:0,z:0,r:4.65,h:1.05},{x:0,z:0,r:.85,h:3.8});
  const wtr=new THREE.Mesh(new THREE.CircleGeometry(4.2,48).rotateX(-Math.PI/2),new THREE.ShaderMaterial({uniforms:{uT:TU.uWind,fogColor:{value:scene.fog.color},fogNear:{value:60},fogFar:{value:170}},transparent:true,
    vertexShader:'varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float uT;varying vec2 vP;float h(vec2 p){return sin(p.x*3.1+uT*1.7)*sin(p.y*2.7-uT*1.3)+sin(length(p)*5.-uT*3.)*.6;}void main(){float r=length(vP);float c=h(vP);vec3 base=mix(vec3(.12,.62,.72),vec3(.3,.82,.86),smoothstep(-.8,1.2,c));float caus=smoothstep(.72,.95,abs(sin(c*3.)));base+=caus*.18;float foam=smoothstep(3.6,4.15,r)+smoothstep(1.05,.7,r)*.8;base=mix(base,vec3(.95,.98,1.),foam*.7);gl_FragColor=vec4(base,.92);}'}));
  wtr.position.y=.62;wtr.userData.disp=true;WG.add(wtr);
  const wt2=new THREE.Mesh(new THREE.CircleGeometry(1.5,32).rotateX(-Math.PI/2),wtr.material);wt2.position.y=2.86;WG.add(wt2);
  hedge(W);
  // buildings (outside the arena) + posters / ivy
  buildingsV2(W,WIN,[{x:-19,z:-62,w:26,h:13,d:12,c:0x2bb3a3,a:0xffd23c,r:0,t:'KÜTÜPHANE'},{x:16,z:-62,w:24,h:16,d:12,c:0xff7059,a:0x3c7dff,r:0,t:'MÜHENDİSLİK FAKÜLTESİ'},{x:-18,z:62,w:24,h:10,d:12,c:0xffc93c,a:0xe84a5f,r:R,t:'YEMEKHANE'},{x:18,z:62,w:22,h:14,d:12,c:0x9b7bd8,a:0xffd23c,r:R,t:'REKTÖRLÜK'},{x:62,z:0,w:32,h:11,d:12,c:0x3c8dff,a:0xff7a3c,r:-R/2,t:'SPOR SALONU'},{x:-62,z:0,w:32,h:15,d:12,c:0xff8fb1,a:0x2ec4b6,r:R/2,t:'ÖĞRENCİ YURDU'}]);
  // benches around the plaza
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,x=Math.cos(a)*12.2,z=Math.sin(a)*12.2;propAt('bench',tBench,x,0,z,-a-Math.PI/2+Math.PI);COL.push({x,z,r:1.25,h:1.1,soft:1});KAMP.ao.push([x,z,1.9])}
  const LP=[];for(const d of [15,27,39])for(const dir of [[1,0],[-1,0],[0,1],[0,-1]])LP.push([dir[0]*d+(dir[1]?4.6:0),dir[1]*d+(dir[0]?-4.6:0)]);lampsAt(W,LP);
  // café kiosk + picnic tables (corner, out of the main fighting space)
  {const x=36.5,z=-36.5,r=Math.atan2(-x,-z);propAt('kiosk',tKiosk,x,0,z,r);COL.push({x,z,r:2.0,h:2.6,soft:1},{x:x+1.2,z:z-1.2,r:1.6,h:2.6,soft:1},{x:x-1.2,z:z+1.2,r:1.6,h:2.6,soft:1});KAMP.ao.push([x,z,3.2]);
    sign('KAMPÜS KAFE','#2ec4b6','#ffffff',3.2,x+Math.sin(r)*1.42,2.82,z+Math.cos(r)*1.42,r);
    for(const p of [[30.5,-38.5],[38.5,-30.5],[31.5,-31.5]]){propAt('picnic',tPicnic,p[0],0,p[1],rr(0,3));COL.push({x:p[0],z:p[1],r:1.3,h:1,soft:1});KAMP.ao.push([p[0],p[1],1.9])}
    for(let i=0;i<4;i++)propAt('cup',tCup,31.5+rr(-.5,.5),.81,-31.5+rr(-.3,.3),0)}
  // bike rack with bikes along the west hedge
  {const x=-42.2;propAt('rack',tRack,x,0,-12,Math.PI/2);const BC=[0xe84a5f,0x3c7dff,0xffbf3c,0x52d273];for(let i=0;i<4;i++){const z=-13.6+i*.8+(i===2?.1:0);if(i===3)propAt('bike'+i,()=>tBike(BC[i]),-40.6,0,-8.6,1.9,1).rotation.z=1.45;else propAt('bike'+i,()=>tBike(BC[i]),x,0,z,rr(-.06,.06))}
    COL.push({x,z:-12,r:1.3,h:1,soft:1},{x,z:-13.8,r:1,h:1,soft:1},{x,z:-10.2,r:1,h:1,soft:1});KAMP.ao.push([x,-12,2.6])}
  // notice boards against the hedge, with posters
  let pi=0;for(const b of [[12,-42.9,0],[-42.9,22,Math.PI/2],[42.9,14,-Math.PI/2]]){propAt('board',tBoard,b[0],0,b[1],b[2]);COL.push({x:b[0],z:b[1],r:.9,h:2.3,soft:1});KAMP.ao.push([b[0],b[1],1.6]);
    for(let k=0;k<3;k++){const ox=-.62+k*.62,tx=b[0]+Math.cos(b[2])*ox+Math.sin(b[2])*.1,tz=b[1]-Math.sin(b[2])*ox+Math.cos(b[2])*.1;decal(posterTex(pi++),.5,.66,tx,1.45+rr(-.05,.05),tz,b[2],0,rr(-.08,.08))}}
  // entrance gate on the south edge; turnstiles are decorative (no collision)
  {const z=43.4;for(const s of [-1,1]){propAt('pillar',tPillar,s*3.9,0,z,0);COL.push({x:s*3.9,z,r:.5,h:3.4})}W.push(B(0x3b2a4a,0,3.75,z,8.6,.7,.5));sign('KAMPÜS GİRİŞİ','#3b2a4a','#ffd23c',6.2,0,3.75,z-.27,Math.PI);sign('KAMPÜS GİRİŞİ','#3b2a4a','#ffd23c',6.2,0,3.75,z+.27,0);
    for(const x of [-2.1,0,2.1])propAt('gate',tGate,x,0,z,0)}
  // broken vending machines in the corners + scattered cans
  {const v1=propAt('vend',tVend,-38.5,0,38.5,.6);v1.rotation.set(-1.45,.6,0,'YXZ');v1.position.y=.48;COL.push({x:-38.5,z:38.5,r:1.2,h:1,soft:1},{x:-39.4,z:37.2,r:1,h:1,soft:1});KAMP.ao.push([-39,38,2.4]);
    const v2=propAt('vend',tVend,40.5,0,32,-1.7);v2.rotation.z=.06;COL.push({x:40.5,z:32,r:.85,h:2.3,soft:1});KAMP.ao.push([40.5,32,1.7]);
    for(let i=0;i<9;i++){const c=propAt('can',tCan,-37+rr(-2.5,2.5),.065,39.5+rr(-2,1.5),rr(0,6));c.rotation.z=Math.PI/2}for(let i=0;i<3;i++){const c=propAt('can',tCan,39+rr(-1,.5),.065,32+rr(-1,1),rr(0,6));c.rotation.z=Math.PI/2}}
  // dropped exam papers, books, coffee cups
  const pt=tPaper(),pm=new THREE.InstancedMesh(new THREE.PlaneGeometry(.3,.38).rotateX(-Math.PI/2),toonify(new THREE.MeshToonMaterial({map:pt,gradientMap:gm,side:THREE.DoubleSide}),'dec'),70);let np=0;
  for(let k=0;k<400&&np<70;k++){const x=rr(-42,42),z=rr(-42,42),r=Math.hypot(x,z);if(r<5.2||COL.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+.3))continue;if(Math.random()<.6&&!(Math.abs(x)<4||Math.abs(z)<4||r<11.5))continue;
    _m.compose(_p.set(x,.025+np*.0003,z),qE(rr(-.08,.08),rr(0,6),rr(-.08,.08)),_s.set(1,1,1));pm.setMatrixAt(np++,_m)}pm.count=np;pm.receiveShadow=true;pm.userData.disp=true;WG.add(pm);
  for(let i=0;i<14;i++){const x=rr(-40,40),z=rr(-40,40);if(Math.hypot(x,z)<5.5)continue;const c=rnd(BOOKC);W.push(B(c,x,.07,z,.42,.12,.3,true,0,rr(0,6),0),B(0xfff6e0,x,.07,z,.4,.09,.28,false,0,0,0))}
  for(let i=0;i<10;i++){let x=rr(-3,3),z=rr(14,42)*(Math.random()<.5?-1:1);if(i%2){const t=x;x=z;z=t}const c=propAt('cup',tCup,x,.09,z,rr(0,6));c.rotation.z=Math.PI/2;c.position.y=.09;KAMP.spill.push([x+rr(-.3,.3),z+rr(-.3,.3),rr(0,3)])}
  // trees, grass, flowers
  const TP=treesV2(26,[0x52b043,0x6cc24a,0x3f9a44,0x86d06a,0xff9ccf,0xffb3d9,0xff9f43,0xffd23c,0xe85d75],(x,z)=>!(Math.abs(x)<6.5||Math.abs(z)<6.5||Math.hypot(x,z)<14));
  kampusGround(TP);
  grassField(1500,(x,z)=>!(Math.abs(x)<3.6||Math.abs(z)<3.6||Math.hypot(x,z)<11.5)&&!COL.some(c=>!c.tree&&Math.hypot(c.x-x,c.z-z)<c.r+.2));
  const fp=[];for(const dir of [[1,0],[-1,0],[0,1],[0,-1]])for(let t=12.5;t<43;t+=1.05)for(const side of [-1,1]){const j=rr(-.35,.35);fp.push([dir[0]*t+(dir[1]?side*(3.8+j):0),dir[1]*t+(dir[0]?side*(3.8+j):0)])}
  for(let i=0;i<80;i++){const a=i/80*Math.PI*2+.03;if(Math.abs(Math.sin(a*2))<.2)continue;fp.push([Math.cos(a)*11.6,Math.sin(a)*11.6])}flowerField(fp);
  leafDrift(Math.round(40*gq().grass),[0xff9f43,0xffd23c,0xe85d75,0xffb3d9,0x86d06a]);
  skyline();mergeStatic()}
/* buildings with frames, cornices, columns, posters */
function buildingsV2(W,WIN,BLD){buildings(W,WIN,BLD);
  for(const b of BLD){const cr=Math.cos(b.r),sr=Math.sin(b.r),tw=(x,z)=>[b.x+x*cr+z*sr,b.z-x*sr+z*cr],L=[];
    L.push(B(0xe9e0cf,0,.7,0,b.w+.5,1.4,b.d+.5),B(shade(b.c,.16),0,b.h-.3,0,b.w+.35,.35,b.d+.35),B(0xf4efe4,0,b.h-.02,0,b.w+.55,.18,b.d+.55));
    for(let y=6.6-1.5;y<b.h-1.7;y+=3)L.push(B(shade(b.c,-.06),0,y,b.d/2+.1,b.w+.02,.16,.12,false));
    for(const s of [-1,1])L.push(Cy(0xf4efe4,s*2.1,2.2,b.d/2+1.25,.24,4.1,true),Cy(0xe2d8c6,s*2.1,.18,b.d/2+1.25,.36,.36,true));L.push(B(0xf4efe4,0,4.35,b.d/2+1.0,5.2,.35,1.9));
    for(let i=0;i<3;i++)L.push(B(0xd9cfbd,0,.08+i*.16,b.d/2+2.2-i*.45,6-i*.6,.16,.6));
    for(const p of L){const w=tw(p.p[0],p.p[2]);p.p=[w[0],p.p[1],w[1]];p.r=[p.r[0],p.r[1]+b.r,p.r[2]];W.push(p)}
    // posters beside the doors
    for(const s of [-1,1]){const w=tw(s*3.4,b.d/2+.2);decal(posterTex(Math.abs((b.x*7+b.z*3+s*5)|0)+6),1.0,1.35,w[0],2.3,w[1],b.r,0,rr(-.05,.05))}
    // ivy patches
    for(let k=0;k<3;k++){const lx=rr(-b.w/2+1,b.w/2-1),w=tw(lx,b.d/2+.12),y=rr(1,b.h*.6);for(let j=0;j<9;j++){const q=tw(lx+rr(-1,1),b.d/2+.15);W.push(S(rnd([0x3f9442,0x4caf50,0x66bb6a]),q[0],y+rr(-1.2,1.2),q[1],rr(.3,.5),rr(.3,.5),.18,false,0,b.r,0,'ico'))}}}}
MAPS[1]=mapKampusV2;
/* merge static prop meshes into one draw call per material */
function mergeStatic(){const by=new Map(),rm=[];WG.updateMatrixWorld(true);
  WG.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const top=o.userData.st?o:(o.parent&&o.parent.userData.st?o.parent:null);if(!top)return;const k=o.material.uuid;if(!by.has(k))by.set(k,{mat:o.material,L:[]});by.get(k).L.push(o);if(o===top)rm.push(o)});
  for(const {mat,L} of by.values()){let nv=0,ni=0;for(const o of L){nv+=o.geometry.attributes.position.count;ni+=o.geometry.index.count}
    const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=L[0].geometry.attributes.color?new Float32Array(nv*3):null,idx=new Uint32Array(ni);let vo=0,io=0;const nm=new THREE.Matrix3();
    for(const o of L){const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color,I=g.index.array,M=o.matrixWorld;nm.getNormalMatrix(M);
      for(let i=0;i<p.count;i++){_v.fromBufferAttribute(p,i).applyMatrix4(M);pos.set([_v.x,_v.y,_v.z],(vo+i)*3);_v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();nor.set([_v.x,_v.y,_v.z],(vo+i)*3);if(col&&c)col.set([c.getX(i),c.getY(i),c.getZ(i)],(vo+i)*3)}
      for(let i=0;i<I.length;i++)idx[io+i]=I[i]+vo;vo+=p.count;io+=I.length}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));if(col)g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(new THREE.BufferAttribute(idx,1));g.computeBoundingSphere();
    const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.castShadow=mat===TOON;if(mat===OUT){m.userData.envOl=1;m.visible=gqk()!=='low'}WG.add(m)}
  for(const o of rm)WG.remove(o)}
