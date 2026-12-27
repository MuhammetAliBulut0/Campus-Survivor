/* ===== chibi characters ===== */
const SKIN=0xffd7b5,ZK=0x9ccc65;
const HC={x:0,y:1.36,z:.02,rx:.6,ry:.56,rz:.55};
const hairBrown=b=>{b.push(S(0x5a3a24,0,1.5,-.08,.63,.5,.56),S(0x5a3a24,-.24,1.7,.36,.2,.15,.14),S(0x5a3a24,0,1.74,.41,.22,.15,.14),S(0x5a3a24,.25,1.68,.36,.19,.15,.13),Co(0x5a3a24,.06,2.04,0,.06,.32,true,0,0,-.45))};
const kidFace=(b,H)=>{b.push(S(SKIN,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(SKIN,-.58,1.33,0,.08,.12,.08),S(SKIN,.58,1.33,0,.08,.12,.08));eyes(b,H,1.33,.2,.17,{c:0x3b2416});blush(b,H,1.2,.33);mouth(b,H,1.14,.06,0x7a2e1e)};
const ULTS={baskin:{cd:10},zil:{cd:16},kahve:{cd:15},fotokopi:{cd:16},yagmur:{cd:14},isin:{cd:13},kukre:{cd:13},tribun:{cd:16},atak:{cd:8},bal:{cd:18},tuzak:{cd:14},saril:{cd:13},zirh:{cd:16},diken:{cd:11},kasirga:{cd:15},adim:{cd:6},perde:{cd:15},kukla:{cd:15},kep:{cd:11},diploma:{cd:17},onur:{cd:15},sessiz:{cd:13},gece:{cd:14},kanat:{cd:9},miknatis:{cd:12},roket:{cd:12},tamir:{cd:20},miyav:{cd:12},yumak:{cd:8},dokuz:{cd:18}};
const COSTUMES=[
 {id:'ogrenci',face:1,pal:[['p1',{0x3b7dd8:0xe53935,0x2f4f8f:0x37474f}],['p2',{0x3b7dd8:0xfbc02d}],['p3',{0x3b7dd8:0x43a047,0x2f4f8f:0x5d4037}]],price:0,col:'#3b7dd8',col2:'#d32f2f',sleeve:0x3b7dd8,u:['baskin','zil','kahve'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14)],foot:()=>[S(0xd32f2f,0,.1,.04,.18,.12,.25),S(0xffffff,0,.04,.06,.185,.04,.26,false)],
  body:()=>{const b=[S(0x3b7dd8,0,.66,0,.46,.42,.41),S(0x2f4f8f,0,.4,0,.43,.24,.39),S(0xffffff,0,.78,.36,.13,.1,.05,false)];
   b.push(S(0x8a5a2b,0,.74,-.4,.36,.4,.22),S(0x6d4520,0,.88,-.56,.26,.14,.07,false),B(0x6d4520,-.24,.78,.3,.06,.42,.04,false,.35,0,0),B(0x6d4520,.24,.78,.3,.06,.42,.04,false,.35,0,0));
   kidFace(b,HC);hairBrown(b);return b}},
 {id:'kapusonlu',face:1,pal:[['p1',{0x2e8b57:0xc62828,0x237047:0x8e1c1c}],['p2',{0x2e8b57:0x7b1fa2,0x237047:0x4a148c}],['p3',{0x2e8b57:0x37474f,0x237047:0x263238}]],price:15,col:'#2e8b57',col2:'#8a5a2b',sleeve:0x2e8b57,u:['fotokopi','yagmur','isin'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14)],foot:()=>[S(0x8a8a8a,0,.1,.04,.18,.12,.25)],
  body:()=>{const b=[S(0x2e8b57,0,.6,0,.46,.47,.41),To(0x237047,0,.98,0,.3,true,Math.PI/2,0,0),S(0x237047,0,.47,.35,.22,.13,.07,false),Ss(0xffffff,-.08,.88,.37,.025,.1,.025),Ss(0xffffff,.08,.88,.37,.025,.1,.025)];
   b.push(B(0x8a5a2b,0,.62,.37,.07,.75,.04,false,0,0,.75),S(0x8a5a2b,.4,.38,.15,.18,.15,.1));kidFace(b,HC);hairBrown(b);
   for(const s of [-1,1]){const x=s*.2;b.push(To(0x222222,x,1.33,zf(HC,x,1.33)+.06,.13,false,0,s*.35,0))}b.push(B(0x222222,0,1.35,zf(HC,0,1.35)+.07,.12,.025,.02,false));return b}},
 {id:'ayi',pal:[['p1',{0xc9783f:0xf5f5f5,0xf2c18a:0xffffff,0x8a4f26:0xbdbdbd,0xffd66b:0xfff8e1}],['p2',{0xc9783f:0xf48fb1,0xf2c18a:0xfce4ec,0x8a4f26:0xc2185b}]],price:30,col:'#c9783f',col2:'#ff7f3f',sleeve:0xc9783f,u:['bal','tuzak','saril'],
  hand:()=>[S(0xc9783f,0,0,0,.15,.15,.15),Ss(0xf2c18a,0,-.02,.1,.08,.07,.05)],foot:()=>[S(0x8a4f26,0,.1,.04,.19,.12,.25)],
  body:()=>{const b=[S(0xc9783f,0,.6,0,.47,.48,.42),S(0xf2c18a,0,.55,.24,.3,.33,.2,false)],H={x:0,y:1.4,z:0,rx:.62,ry:.58,rz:.56};
   b.push(S(0xc9783f,H.x,H.y,H.z,H.rx,H.ry,H.rz));for(const s of [-1,1])b.push(S(0xc9783f,s*.42,1.9,-.02,.17,.17,.11),Ss(0xf2c18a,s*.42,1.9,.06,.1,.1,.05));
   const F={x:0,y:1.3,z:.27,rx:.4,ry:.34,rz:.32};b.push(S(0xffd66b,F.x,F.y,F.z,F.rx,F.ry,F.rz));eyes(b,F,1.31,.15,.14,{c:0x3b2416});blush(b,F,1.2,.26);mouth(b,F,1.16,.05,0x7a3b1e);
   for(const s of [-1,1]){const x=s*.17,z=zf(H,x,1.78);b.push(Ss(0xffffff,x,1.78,z,.07,.07,.04),Ss(0x1d1b2e,x,1.77,z+.03,.045,.045,.03))}
   b.push(Ss(0x5a3a24,0,1.71,zf(H,0,1.71)+.01,.06,.04,.03),To(0xff7f3f,0,1.0,0,.33,true,Math.PI/2,0,0),B(0xff7f3f,.2,.76,.36,.14,.36,.06,true,0,0,.2),B(0xffffff,.2,.66,.395,.14,.04,.02,false,0,0,.2),S(0xc9783f,0,.42,-.42,.12,.12,.12));return b}},
 {id:'aslan',price:35,req:3,col:'#f6c445',col2:'#e0701a',sleeve:0xf6c445,u:['kukre','tribun','atak'],
  hand:()=>[S(0xf6c445,0,0,0,.15,.15,.15),Ss(0xff9aa8,0,-.02,.11,.07,.06,.04)],foot:()=>[S(0xf0a830,0,.1,.04,.19,.12,.25)],
  body:()=>{const b=[S(0xf6c445,0,.6,0,.46,.47,.41),S(0xffe8a3,0,.55,.24,.3,.33,.2,false)];
   for(let i=0;i<12;i++){const a=i/12*Math.PI*2;b.push(S(i%2?0xf08a24:0xe0701a,Math.cos(a)*.56,1.38+Math.sin(a)*.56,-.12,.27,.27,.22))}
   b.push(S(0xe0701a,0,1.38,-.25,.6,.6,.35));const H={x:0,y:1.36,z:.04,rx:.52,ry:.5,rz:.5};b.push(S(0xf6c445,H.x,H.y,H.z,H.rx,H.ry,H.rz));
   for(const s of [-1,1])b.push(S(0xf6c445,s*.36,1.8,0,.14,.14,.09),Ss(0xff9a9a,s*.36,1.8,.06,.08,.08,.04));
   const mz=zf(H,0,1.2)-.06;b.push(S(0xfff1c9,0,1.2,mz,.22,.15,.15),Ss(0x5a2a1a,0,1.28,mz+.13,.08,.05,.05),Ss(0x7a3b1e,0,1.11,mz+.1,.05,.03,.03));eyes(b,H,1.43,.18,.15,{c:0x3b2416});
   b.push(Ct(0xffd23c,0,1.93,0,.17,.13,true));for(let i=0;i<3;i++){const a=(i-1)*.7;b.push(Co(0xffd23c,Math.sin(a)*.15,2.05,Math.cos(a)*.15,.05,.12,false))}
   b.push(Ss(0xe84a5f,0,1.93,.17,.04,.04,.03),Cy(0xf6c445,0,.5,-.55,.05,.45,true,-.9,0,0),S(0xe0701a,0,.72,-.78,.12,.12,.12));return b}},
 {id:'kaktus',pal:[['p1',{0x5fc27e:0x4fc3f7,0x3f8f58:0x0288d1}],['p2',{0x5fc27e:0xffb74d,0x3f8f58:0xf57c00}]],price:35,col:'#5fc27e',col2:'#9b6bd6',sleeve:0x5fc27e,u:['zirh','diken','kasirga'],
  hand:()=>[S(0x5fc27e,0,0,0,.14,.14,.14),Ss(0xf4ffe8,.05,.06,.11,.025,.025,.025)],foot:()=>[S(0x3f8f58,0,.1,.04,.18,.12,.25)],
  body:()=>{const G=0x5fc27e,b=[S(G,0,.62,0,.45,.5,.42)],H={x:0,y:1.36,z:.02,rx:.56,ry:.56,rz:.52},BD={x:0,y:.62,z:0,rx:.45,ry:.5,rz:.42};b.push(S(G,H.x,H.y,H.z,H.rx,H.ry,H.rz));
   for(const p of [[.3,1.62],[-.35,1.55],[.42,1.25],[-.44,1.2],[.2,.8],[-.25,.55],[.33,.42],[-.1,.98],[.05,1.68]]){const R=p[1]>1?H:BD;b.push(Ss(0xf4ffe8,p[0],p[1],zf(R,p[0],p[1])+.005,.035,.035,.035))}
   eyes(b,H,1.35,.2,.17);blush(b,H,1.22,.32);mouth(b,H,1.15,.06,0x2f5a3a);
   b.push(Co(0xff7eb6,0,.82,.3,.26,.34,true,Math.PI,0,0),S(0xff7eb6,0,1.0,.22,.12,.08,.08),Cy(0x9b6bd6,0,1.84,0,.8,.05,true,-.08,0,0),S(0x9b6bd6,-.74,1.88,0,.12,.07,.32,false),S(0x9b6bd6,.74,1.88,0,.12,.07,.32,false),Ct(0x8a5ac8,0,2.05,0,.38,.42,true),To(0xff7eb6,0,1.9,0,.38,false,Math.PI/2,0,0));return b}},
 {id:'golge',price:50,req:6,col:'#434a66',col2:'#ffd23c',sleeve:0x3a3f58,u:['adim','perde','kukla'],
  hand:()=>[S(0x2a2e40,0,0,0,.14,.14,.14),Cy(0x6b4423,0,.22,.06,.035,.5,true),{g:'arc',c:0xd0d6e0,p:[0,.5,-.1],s:[.32,.32,.5],r:[0,Math.PI/2,0],o:false}],foot:()=>[S(0x1f2233,0,.1,.04,.18,.12,.25)],
  body:()=>{const C=0x3a3f58,C2=0x434a66,b=[Co(C,0,.62,0,.55,1.24,true),S(C,-.36,1.02,0,.16,.12,.16),S(C,.36,1.02,0,.16,.12,.16)],H={x:0,y:1.42,z:-.02,rx:.62,ry:.6,rz:.58};
   b.push(S(C2,H.x,H.y,H.z,H.rx,H.ry,H.rz),Co(C2,0,2.02,-.22,.24,.5,true,-.55,0,0));const V={x:0,y:1.36,z:.2,rx:.44,ry:.42,rz:.38};b.push(S(0x0d0d16,V.x,V.y,V.z,V.rx,V.ry,V.rz,false));
   for(const s of [-1,1])b.push(Ss(0xffd23c,s*.16,1.4,zf(V,s*.16,1.4)+.01,.1,.055,.04,0,0,s*.25));
   b.push(Ss(0xf0f0f0,0,.88,.17,.08,.08,.04),Ss(0x111111,-.03,.89,.2,.018,.018,.01),Ss(0x111111,.03,.89,.2,.018,.018,.01),To(0xb8862b,0,.45,0,.4,false,Math.PI/2,0,0),Ss(0xffd23c,0,.45,.44,.07,.07,.03));return b}},
 {id:'baykus',pal:[['p1',{0x8d6e63:0xeeeeee,0x6d4c41:0xbdbdbd,0xefe3d0:0xffffff}]],price:40,col:'#8d6e63',col2:'#ffd23c',sleeve:0x8d6e63,u:['sessiz','gece','kanat'],
  hand:()=>[S(0x8d6e63,0,0,0,.16,.12,.17),Ss(0x6d4c41,0,-.05,.1,.12,.05,.06)],foot:()=>[S(0xff9800,0,.08,.06,.2,.08,.24)],
  body:()=>{const BR=0x8d6e63,b=[S(BR,0,.6,0,.47,.5,.42),S(0xefe3d0,0,.55,.25,.3,.35,.19,false)],H={x:0,y:1.4,z:0,rx:.64,ry:.6,rz:.56};
   for(let i=0;i<3;i++)for(const s of [-1,1])b.push(Co(0xc8b49a,s*.09,.72-i*.14,.43,.05,.08,false,Math.PI,0,0));
   b.push(S(BR,H.x,H.y,H.z,H.rx,H.ry,H.rz));for(const s of [-1,1])b.push(Co(BR,s*.38,1.98,-.02,.13,.32,true,0,0,-s*.35));
   const F={x:0,y:1.36,z:.24,rx:.5,ry:.42,rz:.34};b.push(S(0xefe3d0,F.x,F.y,F.z,F.rx,F.ry,F.rz));
   for(const s of [-1,1]){const x=s*.21,z=zf(F,x,1.42);b.push(S(0xffd23c,x,1.42,z,.17,.17,.06,false),Ss(0x1d1b2e,x,1.42,z+.04,.1,.1,.04),Ss(0xffffff,x+.04,1.46,z+.07,.03,.03,.02))}
   b.push(Co(0xff9800,0,1.27,zf(F,0,1.27)+.02,.07,.16,false,Math.PI/2+.25,0,0),B(0x1d1b2e,0,1.43,zf(F,0,1.43)+.03,.12,.025,.02,false));
   for(const s of [-1,1])b.push(To(0x1d1b2e,s*.21,1.42,zf(F,s*.21,1.42)+.07,.19,false,0,0,0));
   b.push(B(0x3c7dff,.36,.66,.3,.22,.28,.07,true,0,-.4,0));return b}},
 {id:'robot',pal:[['p1',{0x90a4ae:0xffc107,0x78909c:0xffa000,0x546e7a:0xff8f00,0x607d8b:0xffb300}],['p2',{0x90a4ae:0xe53935,0x78909c:0xc62828,0x546e7a:0x8e1c1c,0x607d8b:0xb71c1c}]],price:45,col:'#90a4ae',col2:'#5ee7ff',sleeve:0x90a4ae,u:['miknatis','roket','tamir'],
  hand:()=>[S(0x78909c,0,0,0,.15,.15,.15),B(0x546e7a,0,-.05,.08,.12,.06,.1)],foot:()=>[B(0x546e7a,0,.1,.05,.32,.2,.42)],
  body:()=>{const G=0x90a4ae,b=[B(G,0,.62,0,.82,.74,.7),B(0x37474f,0,.68,.36,.5,.36,.04,false),Ss(0xe84a5f,-.14,.74,.39,.05,.05,.03),Ss(0x52d273,0,.74,.39,.05,.05,.03),Ss(0xffd23c,.14,.74,.39,.05,.05,.03),B(0x5ee7ff,0,.58,.39,.32,.05,.02,false)];
   b.push(Cy(0x607d8b,0,1.04,0,.18,.12,true),B(G,0,1.42,0,1.06,.82,.9),B(0x1d2a33,0,1.42,.44,.86,.6,.04,false));
   for(const s of [-1,1])b.push(S(0x5ee7ff,s*.2,1.47,.47,.11,.13,.03,false),Cy(0x607d8b,s*.56,1.42,0,.13,.12,true,0,0,Math.PI/2));
   b.push(B(0x5ee7ff,0,1.27,.47,.24,.04,.02,false),Cy(0x607d8b,0,1.96,0,.035,.3,true),S(0xe84a5f,0,2.14,0,.08,.08,.08),B(0x607d8b,0,.62,-.4,.5,.5,.14));return b}},
 {id:'kedi',pal:[['p1',{0xffa04d:0x9e9e9e,0xd9772b:0x616161}],['p2',{0xffa04d:0x3a3a3a,0xd9772b:0x161616}]],price:40,col:'#ffa04d',col2:'#ffffff',sleeve:0xffa04d,u:['miyav','yumak','dokuz'],
  hand:()=>[S(0xffffff,0,0,0,.14,.13,.15),Ss(0xff9aa8,0,-.04,.1,.05,.04,.03)],foot:()=>[S(0xffffff,0,.09,.05,.18,.11,.24)],
  body:()=>{const O=0xffa04d,b=[S(O,0,.6,0,.46,.48,.41),S(0xffffff,0,.56,.24,.28,.32,.19,false)],H={x:0,y:1.38,z:0,rx:.63,ry:.56,rz:.55};
   for(const y of [.82,.62,.42])b.push(B(0xd9772b,0,y,-.38,.5,.06,.08,false,0,0,0));b.push(S(O,H.x,H.y,H.z,H.rx,H.ry,H.rz));
   for(const s of [-1,1])b.push(Co(O,s*.36,1.92,0,.17,.3,true,0,0,-s*.28),Co(0xff9aa8,s*.36,1.9,.06,.09,.18,false,0,0,-s*.28));
   for(const x of [-.16,0,.16])b.push(B(0xd9772b,x,1.86,zf(H,x,1.86)-.04,.06,.16,.04,false));
   const M={x:0,y:1.2,z:.42,rx:.24,ry:.15,rz:.14};b.push(S(0xffffff,M.x,M.y,M.z,M.rx,M.ry,M.rz),Ss(0xff7eb6,0,1.28,zf(M,0,1.28)+.01,.06,.04,.03));
   eyes(b,H,1.42,.22,.17,{c:0x2e7d32});for(const s of [-1,1])for(const a of [-.12,.12])b.push(B(0x1d1b2e,s*.36,1.2+a*.3,.5,.26,.012,.01,false,0,0,a*s));
   b.push(Cy(O,0,.55,-.55,.07,.6,true,-1.1,0,0),S(0xd9772b,0,.86,-.78,.09,.09,.09),To(0xe84a5f,0,1.02,0,.32,false,Math.PI/2,0,0),Ss(0xffd23c,0,.96,.33,.06,.06,.04));return b}},
 {id:'mezun',face:1,price:0,locked:true,col:'#1a1a1a',col2:'#ffd23c',sleeve:0x1a1a1a,u:['kep','diploma','onur'],
  hand:()=>[S(SKIN,0,0,0,.14,.14,.14),Cy(0xf3efe6,0,.02,.12,.05,.34,true,0,0,Math.PI/2),Cy(0xc62828,0,.02,.12,.055,.05,false,0,0,Math.PI/2)],foot:()=>[S(0x1a1a1a,0,.1,.04,.18,.12,.25)],
  body:()=>{const b=[S(0x1a1a1a,0,.6,0,.47,.5,.42),Co(0x1a1a1a,0,.3,0,.5,.6,true),B(0xffd23c,0,.7,.31,.12,.9,.05,false,0,0,.7),B(0xffd23c,0,.7,-.31,.12,.9,.05,false,0,0,-.7),S(0xffd23c,0,.98,.18,.24,.08,.18,false)];
   kidFace(b,HC);b.push(S(0x5a3a24,0,1.5,-.08,.63,.5,.56),S(0x5a3a24,-.24,1.7,.36,.2,.15,.14),S(0x5a3a24,.25,1.68,.36,.19,.15,.13));
   b.push(Cy(0x1a1a1a,0,1.86,0,.42,.16,true),B(0x1a1a1a,0,1.96,0,1.15,.06,1.15,true,0,Math.PI/4,0),Ss(0xffd23c,0,2.0,0,.06,.03,.06),Cy(0xffd23c,.5,1.84,.5,.02,.28,false),Ss(0xffd23c,.5,1.68,.5,.05,.08,.05));return b}}];
function costumeDef(id){return COSTUMES.find(c=>c.id===id)||COSTUMES[0]}
function ownedOrFree(c){return SV.o.includes(c.id)||(c.locked?SV.xw>=10:c.price===0)}
function isLocked(c){return !SV.o.includes(c.id)&&(c.locked?SV.xw<10:c.req?(SV.ch||1)<c.req:false)}

/* ===== chibi zombies ===== */
function zFace(b,H,o){o=o||{};eyes(b,H,o.ey||1.46,.21,o.es||.17,{c:o.pc||0xd32f2f,w:o.w,big:o.big,small:o.small,hl:o.hl})}
function zOgr(c){const b=[],K=ZK,H={x:0,y:1.42,z:.04,rx:.6,ry:.56,rz:.55},BD={x:0,y:.68,z:0,rx:.45,ry:.45,rz:.4};
  for(const s of [-1,1])b.push(S(0xc62828,s*.2,.1,.05,.17,.11,.24),S(0x3f5f8f,s*.19,.3,0,.15,.2,.15));
  b.push(S(c,BD.x,BD.y,BD.z,BD.rx,BD.ry,BD.rz),S(c,0,1.02,-.28,.3,.18,.18),S(0x5f6b4e,0,.76,-.4,.3,.34,.2),Ss(K,.22,.52,zf(BD,.22,.52)-.01,.1,.07,.05),Ss(0xf3efe6,-.07,.95,zf(BD,-.07,.95),.022,.09,.022),Ss(0xf3efe6,.07,.95,zf(BD,.07,.95),.022,.09,.022));
  b.push(S(c,.4,.88,.26,.13,.13,.3),S(K,.4,.88,.58,.14,.14,.14),S(c,-.42,.7,.16,.13,.13,.22),S(K,-.42,.68,.38,.14,.14,.14),Ct(0xf3efe6,-.42,.86,.42,.09,.2,true),Cy(0x5a3a24,-.42,.97,.42,.095,.03,false));
  b.push(S(K,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(K,-.58,1.4,0,.08,.13,.08),S(K,.58,1.4,0,.08,.13,.08));
  for(const p of [[-.25,1.88,.12],[0,1.96,.02],[.24,1.86,.1],[.1,1.92,-.2],[-.18,1.84,-.25]])b.push(Co(0x5a3a24,p[0],p[1],p[2],.13,.25,true,p[2]*1.5,0,-p[0]*1.5));
  zFace(b,H,{big:-1,small:1});
  const my=1.2;b.push(S(0x3b1a1a,.02,my,zf(H,.02,my)-.01,.15,.07,.05,false),Ss(0xff7a9a,.07,my-.045,zf(H,.07,my-.045)+.015,.06,.05,.04),B(0xffffff,-.05,my+.035,zf(H,-.05,my+.035)+.01,.05,.04,.02,false));
  for(const s of [-1,1])b.push(Ss(0x6d8a45,s*.21,1.33,zf(H,s*.21,1.33)-.005,.12,.035,.03));
  return b}
function zSpor(c){const b=[],K=0x8fd1a6,W=0xf2efe6,H={x:0,y:1.38,z:.04,rx:.58,ry:.55,rz:.53},BD={x:0,y:.66,z:0,rx:.43,ry:.43,rz:.39};
  for(const s of [-1,1])b.push(S(0xc62828,s*.19,.1,.06,.16,.11,.24),Cy(W,s*.19,.22,0,.1,.08,false),S(K,s*.18,.3,0,.12,.14,.12));
  b.push(S(0x2f4a8a,0,.44,0,.4,.2,.36),S(c,BD.x,BD.y+.06,BD.z,BD.rx,BD.ry-.04,BD.rz),B(0xffd23c,-.16,.82,zf(BD,-.16,.76)+.02,.14,.16,.03,false,0,-.35,0),To(W,0,1.04,0,.26,true,Math.PI/2,0,0));
  for(const s of [-1,1])b.push(S(W,s*.39,.86,.26,.12,.12,.28),Cy(c,s*.39,.86,.5,.12,.06,false,Math.PI/2,0,0),S(K,s*.39,.86,.58,.13,.13,.13));
  b.push(S(K,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(0x2f4a8a,0,1.68,-.06,.58,.34,.54),S(0x2f4a8a,0,1.64,-.58,.26,.05,.24),Ss(0xffffff,0,2.02,-.06,.06,.04,.06));
  zFace(b,H,{ey:1.4,es:.18,w:0xfff3a0,pc:0x1d1b2e});
  const my=1.17;b.push(B(0x3b1a1a,0,my,zf(H,0,my)-.01,.3,.08,.04,false));for(let i=-1;i<=1;i++)b.push(B(0xffffff,i*.08,my+.025,zf(H,i*.08,my+.025)+.01,.05,.03,.02,false));
  return b}
function zProf(tie){const b=[],K=0x8bb35a,J=0x8a6a3a,H={x:0,y:1.44,z:.04,rx:.62,ry:.58,rz:.56},BD={x:0,y:.68,z:0,rx:.47,ry:.46,rz:.41};
  for(const s of [-1,1])b.push(S(0x4e342e,s*.21,.1,.06,.18,.11,.26),S(0x5a4632,s*.2,.3,0,.16,.2,.16));
  b.push(S(J,BD.x,BD.y,BD.z,BD.rx,BD.ry,BD.rz),B(0xf3efe6,0,.78,zf(BD,0,.78)-.04,.24,.5,.06,false),Co(tie,0,.7,zf(BD,0,.7)+.0,.08,.4,false,Math.PI,0,0),Ss(tie,0,.95,zf(BD,0,.95)-.005,.065,.055,.045),Ss(0x6d5230,-.36,.55,zf(BD,-.36,.55)-.03,.08,.1,.04));
  b.push(S(J,.43,.88,.26,.14,.14,.3),S(K,.43,.88,.58,.14,.14,.14),Cy(0x6b4423,.43,1.02,.86,.014,.7,false,1.1,0,0),S(J,-.43,.88,.26,.14,.14,.3),S(K,-.43,.88,.58,.14,.14,.14));
  b.push(S(K,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(0xeeeeee,-.5,1.62,-.08,.2,.24,.28),S(0xeeeeee,.5,1.62,-.08,.2,.24,.28),S(0xeeeeee,0,1.55,-.42,.4,.26,.18),S(0xeeeeee,.1,2.0,-.05,.12,.08,.12));
  zFace(b,H,{es:.15,pc:0x1d1b2e});
  for(const s of [-1,1]){const x=s*.22;b.push(To(0x222222,x,1.46,zf(H,x,1.46)+.07,.16,false,0,s*.3,0),B(0x2d2d2d,x,1.66,zf(H,x,1.66)+.02,.2,.05,.04,false,0,0,s*.35))}
  b.push(B(0x222222,0,1.48,zf(H,0,1.48)+.08,.1,.025,.02,false),B(0x3b1a1a,0,1.2,zf(H,0,1.2),.18,.04,.03,false));
  return b}
function zHdm(){const b=[],K=0x9ccc65,C=0x3e5f9e,H={x:0,y:1.44,z:.04,rx:.62,ry:.58,rz:.56},BD={x:0,y:.68,z:0,rx:.48,ry:.47,rz:.42};
  for(const s of [-1,1])b.push(S(0x3b2f2a,s*.21,.1,.06,.19,.11,.27),S(C,s*.2,.3,0,.16,.2,.16));
  b.push(S(C,BD.x,BD.y,BD.z,BD.rx,BD.ry,BD.rz),B(0x35528a,0,.72,zf(BD,0,.72)-.05,.38,.4,.08,false),B(0xf3efe6,-.15,.86,zf(BD,-.15,.86)+.01,.12,.06,.02,false),Ss(0xffd23c,.3,.5,zf(BD,.3,.5)+.01,.04,.06,.03),Ss(0xffd23c,.34,.46,zf(BD,.34,.46),.035,.055,.03));
  b.push(S(C,.44,.8,.24,.14,.14,.28),S(K,.44,.78,.52,.14,.14,.14),S(C,-.44,.88,.26,.14,.14,.3),S(K,-.44,.88,.58,.14,.14,.14));
  b.push(Cy(0x8a5a2b,.46,.72,.62,.025,1.5,false,-.45,0,.08),S(0xd9cfb8,.4,.1,.98,.24,.08,.2),S(0xcfc4a8,.32,.06,1.1,.12,.05,.12,false));
  b.push(S(K,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(K,-.6,1.42,0,.09,.14,.09),S(K,.6,1.42,0,.09,.14,.09),Cy(0x333333,-.05,2.04,0,.008,.1,false,0,0,.3),Cy(0x333333,.05,2.04,.02,.008,.1,false,0,0,-.3));
  zFace(b,H,{es:.16});for(const s of [-1,1]){const x=s*.22;b.push(B(0x2d2d2d,x,1.66,zf(H,x,1.66)+.02,.2,.05,.04,false,0,0,s*.35))}
  b.push(B(0x3b1a1a,0,1.2,zf(H,0,1.2),.22,.05,.03,false));return b}
function zKurt(){const b=[],F=0x8d5a3b,L=0xd9a46a,H={x:0,y:1.42,z:.04,rx:.58,ry:.54,rz:.52},BD={x:0,y:.72,z:0,rx:.45,ry:.42,rz:.4};
  for(const s of [-1,1]){b.push(S(F,s*.2,.1,.08,.18,.11,.27),S(F,s*.19,.32,0,.15,.22,.15));for(let i=-1;i<=1;i++)b.push(Co(0xffffff,s*.2+i*.07,.1,.36,.025,.08,false,Math.PI/2,0,0))}
  b.push(S(0x4d96ff,0,.44,0,.42,.2,.37),S(F,BD.x,BD.y,BD.z,BD.rx,BD.ry,BD.rz),S(L,0,.7,.22,.28,.3,.2,false));
  for(const s of [-1,1]){b.push(S(F,s*.42,.88,.28,.14,.14,.3),S(F,s*.42,.88,.6,.15,.15,.15));for(let i=-1;i<=1;i++)b.push(Co(0xffffff,s*.42+i*.06,.88,.76,.022,.09,false,Math.PI/2,0,0))}
  b.push(S(F,H.x,H.y,H.z,H.rx,H.ry,H.rz));
  for(const s of [-1,1])b.push(Co(F,s*.33,1.92,-.02,.15,.34,true,0,0,-s*.3),Co(0xff9aa8,s*.33,1.9,.06,.08,.2,false,0,0,-s*.3),Co(F,s*.56,1.28,.04,.1,.24,true,0,0,-s*1.9));
  const sz=zf(H,0,1.26)-.05;b.push(S(L,0,1.26,sz,.26,.17,.2),Ss(0x2a1a14,0,1.34,sz+.17,.08,.06,.05));for(const s of [-1,1])b.push(Co(0xffffff,s*.08,1.12,sz+.14,.03,.08,false,Math.PI,0,0));
  zFace(b,H,{ey:1.5,es:.14,w:0xffd23c,pc:0x1d1b2e,hl:false});for(const s of [-1,1])b.push(B(0x3a2416,s*.2,1.66,zf(H,s*.2,1.66)+.02,.2,.05,.04,false,0,0,s*.35));
  b.push(S(F,0,.62,-.48,.12,.12,.26,true,.5,0,0),S(L,0,.74,-.7,.1,.1,.14));return b}
function zBoss(G){G=G||0x2f2540;const b=[],K=0x86b04f,H={x:0,y:1.46,z:.04,rx:.62,ry:.58,rz:.56},BD={x:0,y:.78,z:0,rx:.46,ry:.42,rz:.4};
  for(const s of [-1,1])b.push(S(0x222222,s*.2,.1,.06,.18,.11,.26));
  b.push(Co(G,0,.5,0,.55,.95,true),S(G,BD.x,BD.y,BD.z,BD.rx,BD.ry,BD.rz));
  for(const s of [-1,1])b.push(B(0xc62828,s*.33,.74,zf(BD,s*.33,.74)-.03,.12,.6,.05,false,0,s*.5,0),S(G,s*.44,.94,.26,.15,.15,.32),S(K,s*.44,.94,.6,.15,.15,.15));
  b.push(S(K,H.x,H.y,H.z,H.rx,H.ry,H.rz),S(0xeeeeee,-.5,1.64,-.08,.2,.24,.28),S(0xeeeeee,.5,1.64,-.08,.2,.24,.28));zFace(b,H,{ey:1.5,es:.16,pc:0xc62828,w:0xfff3a0});
  for(const s of [-1,1])b.push(B(0x1d1b2e,s*.22,1.7,zf(H,s*.22,1.7)+.02,.24,.06,.04,false,0,0,s*.4));
  const my=1.22;b.push(S(0x3b1a1a,0,my,zf(H,0,my)-.02,.26,.1,.06,false));for(let i=-2;i<=2;i++)b.push(B(0xffffff,i*.08,my+.045,zf(H,i*.08,my+.045)+.01,.05,.035,.02,false));
  b.push(B(0x1a1a1a,0,2.02,0,.98,.07,.98,true,0,Math.PI/4,0),Cy(0x1a1a1a,0,1.92,0,.4,.18,true),Ss(0xffd23c,0,2.07,0,.06,.03,.06),Cy(0xffd23c,.45,1.88,.45,.02,.3,false),Ss(0xffd23c,.45,1.7,.45,.05,.08,.05));
  return b}
const ZDEF={
  ogr:{s:1,hp:1,sp:2.2,pts:10,xp:1,cols:[0x7b4a3a,0x9b3b52,0x5b6470],mk:zOgr,cap:22},
  spor:{s:.85,hp:1,sp:4.0,pts:15,xp:1,cols:[0xc62828,0x1e5aa8],mk:zSpor,cap:20},
  prof:{s:1.25,hp:3,sp:1.7,pts:40,xp:3,cols:[0xc62828,0x3949ab],mk:zProf,cap:10},
  hdm:{s:1.3,hp:6,sp:1.45,pts:50,xp:4,cols:[0x3e5f9e],mk:()=>zHdm(),cap:10},
  kurt:{s:1.1,hp:2,sp:3.6,pts:30,xp:2,cols:[0x8d5a3b],mk:()=>zKurt(),cap:16},
  boss:{s:2.6,hp:150,sp:1.5,pts:600,xp:15,cols:[0x2f2540,0xc62828,0x6d4c41,0x37474f,0x1a1a1a],mk:c=>zBoss(c),cap:2}};

/* ===== breakables ===== */
const BRT={
  koli:{hp:1,r:.62,h:.86,pts:5,snd:500,rew:{jet:.6,xp:[1,2],ammo:[5,7]},deb:{n:8,c:[0xc9a26b,0xb8915b,0xe8d5a8],sz:[.36,.03,.3]},
    parts:()=>[B(0xc9a26b,0,.43,0,.86,.86,.86),B(0xe8d5a8,0,.87,0,.2,.015,.88,false),B(0xe8d5a8,0,.62,.435,.2,.5,.015,false),Ss(0xe53935,-.24,.6,.44,.08,.08,.01)]},
  sandik:{hp:3,r:.78,h:1.1,pts:12,snd:700,rew:{jets:[2,3],xp:[1,1],ammo:[8,10]},deb:{n:12,c:[0xc08447,0x9a6634,0x7a4a22],sz:[.9,.08,.16]},
    parts:()=>{const b=[B(0xc08447,0,.55,0,1.1,1.1,1.1)],e=0x7a4a22;
      for(const a of [-1,1])for(const c of [-1,1])b.push(B(e,a*.52,.55,c*.52,.12,1.12,.12,false));
      for(const a of [-1,1])b.push(B(e,a*.52,1.06,0,.12,.12,1.12,false),B(e,0,1.06,a*.52,1.12,.12,.12,false),B(e,a*.52,.05,0,.12,.1,1.12,false),B(e,0,.05,a*.52,1.12,.1,.12,false));
      b.push(B(0x9a6634,0,.55,.56,1.35,.14,.04,false,0,0,.785),B(0x9a6634,0,.55,.56,1.35,.14,.04,false,0,0,-.785),B(0x9a6634,.56,.55,0,.04,.14,1.35,false,.785,0,0));return b}},
  kitap:{hp:2,r:.68,h:1.15,pts:8,snd:400,rew:{xp:[3,4],ammo:[12,15]},deb:{n:16,c:[0xe84a5f,0x3c7dff,0xffbf3c,0x2ec4b6,0xfff6e0,0xffffff],sz:[.46,.05,.34],paper:.45},
    parts:()=>{const b=[],C=[0xe84a5f,0x3c7dff,0xffbf3c,0x2ec4b6,0x8e7dff];for(let i=0;i<5;i++){const w=1.0-i*.06,ry=(i%2?.2:-.15)+i*.05,y=.11+i*.22;b.push(B(C[i],0,y,0,w,.2,.72,true,0,ry,0),B(0xfff6e0,.03,y,0,w-.02,.16,.66,false,0,ry,0))}return b}},
  otomat:{hp:6,r:.85,h:2.35,pts:30,snd:2600,rew:{energy:1,tea:.5,xp:[2,2]},deb:{n:18,c:[0xe53935,0xb71c1c,0xb3e5fc,0xb3e5fc,0xffbf3c,0x3c7dff,0x52d273],sz:[.34,.28,.08]},
    parts:()=>{const b=[B(0xe53935,0,1.15,0,1.3,2.3,.95),B(0xb3e5fc,-.15,1.38,.48,.8,1.36,.03,false)];const cc=[0xffbf3c,0x3c7dff,0x52d273,0xff7eb6];
      for(let r=0;r<3;r++)for(let i=0;i<3;i++)b.push(Cy(cc[(r+i)%4],-.42+i*.27,.92+r*.42,.5,.07,.2,false));
      b.push(B(0x37474f,.47,1.35,.48,.24,.9,.03,false));for(let i=0;i<4;i++)b.push(Ss(i%2?0xffd23c:0x52d273,.47,1.65-i*.18,.5,.04,.04,.02));
      b.push(B(0x212121,-.15,.42,.48,.8,.22,.03,false),B(0xffffff,0,2.12,.48,1.1,.2,.03,false),B(0xb71c1c,0,2.33,0,1.36,.06,1.0));return b}},
  koni:{hp:1,r:.42,h:.95,pts:4,snd:900,rew:{xp:[1,1],jet:.25,ammo:[3,4]},deb:{n:7,c:[0xff7a1a,0xff7a1a,0xffffff],sz:[.22,.18,.06]},
    parts:()=>[B(0xff7a1a,0,.04,0,.72,.08,.72),Co(0xff7a1a,0,.5,0,.3,.86),Cy(0xffffff,0,.48,0,.165,.13,false)]},
  cop:{hp:2,r:.46,h:1.15,pts:6,snd:600,rew:{tea:.3,xp:[2,2],jet:.3,ammo:[5,6]},deb:{n:10,c:[0x2e7d32,0x1b5e20,0xffffff,0xffffff,0xffe066],sz:[.3,.22,.06]},
    parts:()=>[Cy(0x2e7d32,0,.5,0,.38,1.0),Cy(0x1b5e20,0,1.04,0,.42,.09),Cy(0x1b5e20,0,1.12,0,.08,.08),B(0x1b5e20,0,.62,.385,.3,.05,.02,false)]},
  raf:{hp:10,r:1.15,h:2.25,pts:70,snd:350,rew:{jets:[6,8],xp:[5,6],ammo:[20,24]},deb:{n:30,c:[0x8a5a2b,0x7a4a22,0xe84a5f,0x3c7dff,0xffbf3c,0x2ec4b6,0x8e7dff,0xfff6e0],sz:[.5,.08,.3],paper:.3},
    parts:()=>{const W=0x8a5a2b,b=[B(0x7a4a22,0,1.1,-.25,2.0,2.2,.08),B(W,-.98,1.1,0,.08,2.2,.56),B(W,.98,1.1,0,.08,2.2,.56)];const C=[0xe84a5f,0x3c7dff,0xffbf3c,0x2ec4b6,0x8e7dff,0x52d273];
      for(const y of [.05,.78,1.5,2.18])b.push(B(W,0,y,0,2,.08,.56));
      for(let r=0;r<3;r++){let x=-.88;while(x<.85){const w=.07+Math.random()*.06,h=.42+Math.random()*.2;b.push(B(C[(Math.random()*6)|0],x+w/2,.09+r*.72+h/2,.02,w,h,.4,false,0,0,Math.random()<.15?.25:0));x+=w+.012}}return b}},
  altin:{hp:5,r:.8,h:1.25,pts:60,snd:1200,rew:{jets:[12,15],energy:1,ammo:[15,15]},deb:{n:14,c:[0xffc107,0xffb300,0x8d6e63,0xfff176],sz:[.4,.08,.3]},
    parts:()=>[B(0xffc107,0,.4,0,1.2,.8,.85),Cy(0xffb300,0,.8,0,.42,1.2,true,0,0,Math.PI/2),B(0x8d6e63,-.38,.62,0,.12,.9,.9,false),B(0x8d6e63,.38,.62,0,.12,.9,.9,false),B(0x6d4c41,0,.7,.44,.18,.24,.05,false)]}};
const BRW=[['koli',28],['sandik',20],['kitap',22],['koni',12],['cop',12],['otomat',6]];
function randBrType(){let r=Math.random()*100;for(const w of BRW){if((r-=w[1])<0)return w[0]}return 'koli'}

/* ===== shared models & pools ===== */
let ZP,blobPool,jetPool,xpPool,ammoPool,coverPool,pagePool,debPool,prtPool,BRG={},TEAG,CANG,orbs=[],bubble,spikes,ring,beam,puddle;
const BOOKC=[0x3c7dff,0xe84a5f,0xffbf3c,0x2ec4b6,0x8e7dff,0xff7eb6];
function buildModels(){
  ZP={};const fl=it=>it.flash>0?FLASH:WHITE;
  for(const k in ZDEF){const D=ZDEF[k];ZP[k]=D.cols.map((c,i)=>{if(k==='ogr')return zV2Pool(c,D.cap,fl);if(k==='boss'){const B=bossV2Geo(i);return zPoolFrom(zGeoFrom(B.Z,{},.02),D.cap,fl,B.piv,B.arm,B.style)}const g=build(D.mk(c,i),.045);return new Pool(g.f,g.l,D.cap,TOONI,{rs:true,color:fl})})}
  const bg=new THREE.CircleGeometry(1,18).rotateX(-Math.PI/2);
  blobPool=new Pool(new THREE.PlaneGeometry(2.3,2.3).rotateX(-Math.PI/2),null,160,new THREE.MeshBasicMaterial({color:0x1a1024,map:blobTex,transparent:true,opacity:.5,depthWrite:false}),{sk:'sb',mk:'bmat'});
  const jg=build([Cy(0xd4a537,0,0,0,.24,.05,true,Math.PI/2,0,0),To(0xf1cf6a,0,0,0,.17,false),Cy(0x5a4310,0,0,0,.055,.06,false,Math.PI/2,0,0)],.025);jetPool=new Pool(jg.f,jg.l,90,TOONI,{sk:'su'});
  const xg=build([S(0x5ee7ff,0,0,0,.17,.17,.17,true,0,0,0,'ico')],.03);xpPool=new Pool(xg.f,xg.l,160,BASICVC,{sk:'su'});
  const ag=build([B(0xe84a5f,0,-.1,0,.42,.1,.3,true,0,.2,0),B(0x3c7dff,.02,.01,0,.4,.1,.3,true,0,-.15,0),B(0xffbf3c,0,.12,0,.36,.1,.28,true,0,.35,0),B(0xfff6e0,.03,-.1,0,.4,.07,.27,false,0,.2,0),B(0xfff6e0,.05,.01,0,.38,.07,.27,false,0,-.15,0)],.025);ammoPool=new Pool(ag.f,ag.l,60,TOONI,{sk:'su'});
  const cv=build([B(0xffffff,0,0,0,.6,.16,.44,true)],.025),pg=build([B(0xfff6e0,.025,0,0,.58,.12,.4,false)],0);
  coverPool=new Pool(cv.f,cv.l,110,TOONI,{sk:'sc',color:it=>tc.setHex(it.col)});pagePool=new Pool(pg.f,null,110,TOONI,{sk:'sp'});
  const dg=build([B(0xffffff,0,0,0,1,1,1,true)],.05);debPool=new Pool(dg.f,dg.l,430,TOONI,{sk:'sd',color:it=>tc.setHex(it.c)});
  const pt=build([S(0xffffff,0,0,0,1,1,1,false,0,0,0,'ico')],0);prtPool=new Pool(pt.f,null,320,TOONI,{sk:'sq',color:it=>tc.setHex(it.c)});
  for(const k in BRT)BRG[k]=build(BRT[k].parts(),k==='raf'?.06:.05);
  TEAG=build([Cy(0xd32f2f,0,0,0,.5,.06,true),Cy(0xffffff,0,.04,0,.45,.05,false),{g:'tulip',c:0xb8431a,p:[0,.06,0],s:[1,1,1],r:[0,0,0],o:false},Cy(0xf3f3f3,0,.74,0,.275,.03,false)],.03);
  CANG=build([Cy(0x1e88e5,0,0,0,.17,.46,true),Cy(0xcfd8dc,0,.245,0,.15,.03,false),B(0xffd23c,0,0,.17,.08,.24,.02,false,0,0,.45)],.03);
  const og=build([S(0xd9b46a,0,0,0,.35,.3,.35,true,0,0,0,'ico'),S(0xc49a52,.15,.12,.1,.18,.15,.18,true,0,0,0,'ico')],.04);
  for(let i=0;i<4;i++){const m=new THREE.Mesh(og.f,TOON);m.add(new THREE.Mesh(og.l,OUT));m.visible=false;scene.add(m);orbs.push(m)}
  bubble=new THREE.Mesh(new THREE.SphereGeometry(1.45,22,16),new THREE.MeshBasicMaterial({color:0xffd23c,transparent:true,opacity:.18,depthWrite:false}));bubble.visible=false;scene.add(bubble);
  const sp=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2;sp.push(Co(0x3f8f58,Math.cos(a)*1.25,.95,Math.sin(a)*1.25,.12,.45,true,0,-a,-Math.PI/2))}
  const sg=build(sp,.03);spikes=new THREE.Mesh(sg.f,TOON);spikes.add(new THREE.Mesh(sg.l,OUT));spikes.visible=false;scene.add(spikes);
  ring=new THREE.Mesh(new THREE.RingGeometry(.85,1,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd23c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));ring.visible=false;scene.add(ring);
  beam=new THREE.Mesh(new THREE.BoxGeometry(.35,.35,1).translate(0,0,.5),new THREE.MeshBasicMaterial({color:0x8ff0ff,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));beam.visible=false;scene.add(beam);
  buildEnemyFx();buildExtraModels();
  puddle=new THREE.Mesh(new THREE.CircleGeometry(4.5,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xf2a51a,transparent:true,opacity:.55,depthWrite:false}));puddle.visible=false;scene.add(puddle);
}

/* ===== audio ===== */
let ac=null,noiseBuf=null;
const SFX={shoot:[620,300,.07,'square',.04],hit:[220,110,.08,'sawtooth',.035],pick:[660,1320,.18,'triangle',.09],coin:[1320,1980,.1,'triangle',.06],xp:[1300,1700,.05,'sine',.03],hurt:[200,55,.3,'sawtooth',.09],wave:[392,784,.35,'triangle',.08],die:[320,70,.2,'square',.04],boss:[90,45,1,'sawtooth',.08],power:[300,1200,.45,'triangle',.08],roar:[130,55,.8,'sawtooth',.09],tick:[900,520,.04,'square',.025],lvl:[523,1046,.45,'triangle',.09],bell:[1568,1560,1.1,'sine',.06],slow:[400,120,.8,'sine',.1],empty:[180,140,.08,'square',.05],ammo:[500,900,.12,'triangle',.06]};
function sfx(k){if(!ac||!SV.snd)return;try{const s=SFX[k],t0=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=s[3];o.frequency.setValueAtTime(s[0],t0);o.frequency.exponentialRampToValueAtTime(s[1],t0+s[2]);g.gain.setValueAtTime(s[4],t0);g.gain.exponentialRampToValueAtTime(.0001,t0+s[2]);o.connect(g);g.connect(fxBus());o.start(t0);o.stop(t0+s[2]+.03)}catch(e){}}
function crunch(freq,vol){if(!ac||!SV.snd)return;try{if(!noiseBuf){noiseBuf=ac.createBuffer(1,(ac.sampleRate*.45)|0,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2)}
  const s=ac.createBufferSource();s.buffer=noiseBuf;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=1.1;const g=ac.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(fxBus());s.start()}catch(e){}}
let masterG=null,fxG=null;
function vol(){const v=SV.vol||{};return {m:v.m===undefined?80:v.m,mu:v.mu===undefined?45:v.mu,fx:v.fx===undefined?80:v.fx}}
function busInit(){if(!ac||masterG)return;masterG=ac.createGain();masterG.connect(ac.destination);fxG=ac.createGain();fxG.connect(masterG);applyVol()}
function fxBus(){busInit();return fxG}
function applyVol(){if(!masterG)return;const v=vol(),t0=ac.currentTime;masterG.gain.setTargetAtTime(SV.snd?Math.pow(v.m/100,1.6)*1.4:0,t0,.03);fxG.gain.setTargetAtTime(Math.pow(v.fx/100,1.6)*1.5,t0,.03)}
function audioInit(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){ac=null}}

/* ===== save ===== */
let SV={c:0,o:['ogrenci'],s:'ogrenci',b:0,cam:'tps',u:{},name:'',v:4,diff:'',fire:'hold',lang:'',snd:true,xw:0,xp:1,ch:1,cs:1,st:{},mc:[],mn:[],seen:{},bt:0,bb:0,bw:{},look:{},pal:{},po:[]};
try{const d=JSON.parse(localStorage.getItem('kzg3d-v2')||'null');if(d){const old=!d.v||d.v<3;SV=Object.assign(SV,d);if(old)SV.cam='tps';if(SV.v<4){SV.fire='hold';SV.snd=true}SV.v=4}}catch(e){}
try{const ob=+localStorage.getItem('kzg3d-best')||0;if(ob>SV.b)SV.b=ob}catch(e){}
if(!Array.isArray(SV.o))SV.o=['ogrenci'];SV.o=SV.o.filter(id=>COSTUMES.some(c=>c.id===id));if(!SV.o.includes('ogrenci'))SV.o.unshift('ogrenci');if(!SV.u||typeof SV.u!=='object')SV.u={};
if(!LANGS.includes(SV.lang)){const n=(navigator.language||'').toLowerCase();SV.lang=n.startsWith('tr')?'tr':n.startsWith('fr')?'fr':'en'}lang=SV.lang;
for(const k of ['st','seen','bw','look','pal'])if(!SV[k]||typeof SV[k]!=='object')SV[k]={};for(const k of ['mc','mn','po'])if(!Array.isArray(SV[k]))SV[k]=[];SV.ch=Math.max(1,SV.ch|0);SV.xp=Math.max(1,SV.xp|0);SV.cs=Math.max(1,Math.min(5,SV.cs|0));
if(!ownedOrFree(costumeDef(SV.s)))SV.s='ogrenci';
function save(){try{localStorage.setItem('kzg3d-v2',JSON.stringify(SV))}catch(e){}}
const DIFFS={kolay:{cnt:.7,hp:.8,sp:.88,hearts:4,regen:.3,trickle:.6,cap:26,tea:.05,inv:2},orta:{cnt:1,hp:1,sp:1,hearts:3,regen:.4,trickle:.9,cap:20,tea:.015,inv:1.8},zor:{cnt:1.3,hp:1.2,sp:1.1,hearts:3,regen:.45,trickle:1.1,cap:20,tea:0,inv:1.5},ekstra:{cnt:1.45,hp:1.3,sp:1.15,hearts:1,regen:.5,trickle:1.2,cap:20,tea:0,inv:1.5}};
let RD=DIFFS.orta;

/* ===== state ===== */
const CAMS=['tps','fps','top'];
let cam=CAMS.includes(SV.cam)?SV.cam:'tps';
let state='loading',P=null,rig=null,vm=null,costume=SV.s,Z=[],BOOKS=[],BR=[],U=[],DEB=[],PRT=[],DECOYS=[],clone=null;
let wave=0,toSpawn=0,spawnT=0,score=0,kills=0,brk=0,bossRef=null,bossPending=-1,shake=0,time=0,breatherT=-1,waveT=0,waveDur=30,brT=4,combo=0,lastKill=-9,lvPending=0,swapPending=false,swapT=0,menuA=0,shadowDirty=true,ringT=-1,lastLook=-9,fireHeld=false,emptyT=0,emptyHint=0,tapQ=0,clrMode=false,efeLost=false,quizRight=0,bossNoHit=true,newUnlock=false,hitStop=0,admWave=0,clearT=-1,mode='story',endless=false,modeT=0,bossKills=0,timeUp=false;
const K={l:0,r:0,u:0,d:0,tl:0,tr:0,fire:0},joy={id:null,ox:0,oy:0,x:0,y:0},look={id:null,lx:0,ly:0,t:0,mv:0};
function newPlayer(){const h=RD.hearts;return {x:0,z:9,cy:Math.PI,face:Math.PI,pitch:-.08,hp:h,max:h,inv:0,speed:6.6,rate:.22,cd:.3,mcd:0,multi:1,pierce:0,dmg:1,range:16,mag:2.8,crit:.05,pcdMul:1,walk:0,mag2:0,throwT:0,ups:{},xp:0,lvl:1,need:6,aimY:Math.PI,pw:1,ult:'baskin',
  ammo:RD.cap,cap:RD.cap,regT:0,regAcc:0,shield:0,thorns:0,orbT:0,dashT:0,dashX:0,dashZ:0,dashV:36,dashD:4,dashK:3.5,dashHit:null,slowT:0,buffT:0,cloneT:0,rainT:0,rainCD:0,beamT:0,beamCD:0,invisT:0,hugT:-1,pudT:0,pudX:0,pudZ:0,kuklaT:0,onurT:0,onurCD:0,critT:0,magT:0,fearT:0,lives:0,multiT:0,confT:0,
  mvx:0,mvz:0,tgt:null,jetRun:0,dead:false,bmat:new THREE.Matrix4()}}
function setPlayer(np){if(P&&blobPool)blobPool.remove(P);P=np;if(blobPool)blobPool.add(P)}

/* ===== rigs ===== */
const RIGC={};const LK={skin:[0xffd7b5,0xf1c27d,0xe0ac69,0xc68642,0x8d5524],hair:[0x5a3a24,0x1d1b1b,0xd9a441,0xb5452e,0x9e9e9e,0x7b4fd0],eye:[0x3b2416,0x2e7d32,0x1565c0,0x8d6e3f],style:['kisa','kivircik','topuz','uzun']};
let costumePal='';
function lookOf(){const l=SV.look||{};return {skin:LK.skin[l.skin|0]||LK.skin[0],hair:LK.hair[l.hair|0]||LK.hair[0],eye:LK.eye[l.eye|0]||LK.eye[0],style:l.style|0}}
function palMap(cd,pal){const p=(cd.pal||[]).find(x=>x[0]===pal);return p?p[1]:null}
function recolor(parts,cd,pal,face){const m=palMap(cd,pal),L=lookOf();for(const p of parts){if(m&&m[p.c]!==undefined)p.c=m[p.c];if(face){if(p.c===SKIN)p.c=L.skin;else if(p.c===0x5a3a24)p.c=L.hair;else if(p.c===0x3b2416)p.c=L.eye}}return parts}
function hairStyle(L){const h=L.hair,b=[];if(L.style===1)for(let i=0;i<9;i++){const a=i/9*Math.PI*2;b.push(S(h,Math.cos(a)*.5,1.62+Math.sin(a*2)*.06,Math.sin(a)*.42-.06,.2,.2,.2,true,0,0,0,'ico'))}
  else if(L.style===2)b.push(S(h,0,1.98,-.28,.24,.24,.24),To(0xe84a5f,0,1.86,-.22,.1,false,.5,0,0));
  else if(L.style===3)b.push(S(h,0,1.25,-.32,.58,.6,.3),S(h,-.5,1.15,-.1,.16,.4,.22),S(h,.5,1.15,-.1,.16,.4,.22));return b}
function lookKey(){const l=SV.look||{};return [l.skin|0,l.hair|0,l.eye|0,l.style|0].join('')}
function rigGeo(id,pal){const cd=costumeDef(id),face=!!cd.face,noStyle=!!cd.noStyle,key=id+'|'+(pal||'')+'|'+(face?lookKey():'');
  if(!RIGC[key]){let body=recolor(cd.body(),cd,pal,face);if(face&&!noStyle){const L=lookOf();if(!(id==='mezun'&&L.style===2))body=body.concat(hairStyle(L))}RIGC[key]={body:build(body,.045),hand:build(recolor(cd.hand(),cd,pal,face),.035),foot:build(recolor(cd.foot(),cd,pal,face),.035)}}return RIGC[key]}
function wornKey(){return SV.s+'|'+(SV.pal[SV.s]||'')+'|'+lookKey()}
let rigKey='';
function syncCostume(){if(rigKey!==wornKey())setCostume(SV.s)}
function makeRig(id,pal){if(V2C[id])return makeRigV2(id,pal===undefined?(id===costume?costumePal:SV.pal[id]||''):pal);const G=rigGeo(id,pal===undefined?(id===costume?costumePal:SV.pal[id]||''):pal),mk=g=>{const m=new THREE.Mesh(g.f,TOON);m.receiveShadow=true;if(g.l)m.add(new THREE.Mesh(g.l,OUT));return m};
  const root=new THREE.Group(),r={root,body:mk(G.body),hL:mk(G.hand),hR:mk(G.hand),fL:mk(G.foot),fR:mk(G.foot)};root.add(r.body,r.hL,r.hR,r.fL,r.fR);scene.add(root);return r}
function poseRig(r,x,z,face,walk,mag,throwT,dead){if(r.v2)return poseRigV2(r,x,z,face,walk,mag,throwT,dead);r.root.position.set(x,dead?.45:0,z);r.root.rotation.set(0,face,dead?Math.PI/2:0);
  const bob=Math.abs(Math.sin(walk))*.1*mag,br=Math.sin(time*2.2);
  r.body.position.y=bob;r.body.rotation.z=Math.sin(walk)*.08*mag;r.body.scale.y=1+br*.015;
  r.fL.position.set(-.22,Math.max(0,Math.sin(walk))*.14*mag,Math.cos(walk)*.2*mag);r.fR.position.set(.22,Math.max(0,-Math.sin(walk))*.14*mag,-Math.cos(walk)*.2*mag);
  r.hL.position.set(-.55,.6+bob+br*.02,.08-Math.sin(walk)*.16*mag);
  if(throwT>0){const th=1-throwT/.28,up=th<.35?th/.35:1-(th-.35)/.65,fz=th<.35?-.25*th/.35:-.25+.9*(th-.35)/.65;r.hR.position.set(.5,.72+bob+up*.5,fz)}
  else r.hR.position.set(.55,.6+bob,.08+Math.sin(walk)*.16*mag)}
function setCostume(id,pal){costume=id;costumePal=pal===undefined?SV.pal[id]||'':pal;rigKey=id+'|'+costumePal+'|'+lookKey();const cd=costumeDef(id),pm=palMap(cd,costumePal);if(rig)scene.remove(rig.root);rig=makeRig(id,costumePal);
  if(vm)vmScene.remove(vm.root);const g=new THREE.Group(),arm=new THREE.Group();g.add(arm);
  const mv=(parts,t0)=>{const b=build(parts,t0);const m=new THREE.Mesh(b.f,TOONV);if(b.l)m.add(new THREE.Mesh(b.l,OUTV));return m};
  arm.add(mv([Cy(pm&&pm[cd.sleeve]!==undefined?pm[cd.sleeve]:cd.sleeve,0,0,.05,.1,.5,true,Math.PI/2,0,0)],.012));const hd=mv(recolor(cd.hand(),cd,costumePal,!!cd.face),.012);hd.position.set(0,.02,-.25);hd.scale.setScalar(id==='golge'?.8:1);arm.add(hd);
  const bk=mv([B(0x3c7dff,0,0,0,.3,.08,.22),B(0xfff6e0,.015,0,0,.29,.06,.2,false)],.01);bk.position.set(0,.13,-.27);bk.rotation.set(.3,.4,0);arm.add(bk);
  vmScene.add(g);vm={root:g,arm,book:bk};g.visible=false;$('power').style.setProperty('--pc',cd.col)}

/* ===== spawning ===== */
const clampA=v=>Math.max(-A,Math.min(A,v));
function pushOut(o,r,ign){for(const c of COL){if(ign&&c.soft)continue;const dx=o.x-c.x,dz=o.z-c.z,rr=c.r+r,d2=dx*dx+dz*dz;if(d2<rr*rr){const d=Math.sqrt(d2)||.001;o.x=c.x+dx/d*rr;o.z=c.z+dz/d*rr}}
  for(const c of BR){const dx=o.x-c.x,dz=o.z-c.z,rr=c.r+r,d2=dx*dx+dz*dz;if(d2<rr*rr){const d=Math.sqrt(d2)||.001;o.x=c.x+dx/d*rr;o.z=c.z+dz/d*rr}}
  o.x=clampA(o.x);o.z=clampA(o.z)}
function blocked(x,z,r){return COL.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)||BR.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+r)}
function spawnPos(minD){for(let i=0;i<30;i++){const x=(Math.random()*2-1)*41,z=(Math.random()*2-1)*41;if(Math.hypot(x-P.x,z-P.z)<minD||blocked(x,z,1.4))continue;return [x,z]}return [P.x>0?-38:38,P.z>0?-38:38]}
function brPos(r){for(let i=0;i<40;i++){const x=(Math.random()*2-1)*40,z=(Math.random()*2-1)*40;if(Math.hypot(x,z)<7.8+r||Math.hypot(x-P.x,z-P.z)<7)continue;if(blocked(x,z,r+1.3))continue;return [x,z]}return null}
function zMat(q,y,rx,rz,sq){const s=q.s;q.mat.compose(_p.set(q.x,y,q.z),qE(rx,q.yaw,rz),_s.set(s*sq,s/sq,s*sq));
  let br=q.r*1.6;if(q.dead)br*=Math.max(0,1-q.dt/1.5);if(q.rise<1)br*=q.rise;q.bmat.compose(_p.set(q.x,.12,q.z),_qi,_s.set(br+.001,1,br+.001))}
function spawnZombie(type,x,z,fv){const D=ZDEF[type];let vi=fv!==undefined?fv:type==='boss'?Math.min(D.cols.length-1,curMap-1):(Math.random()*D.cols.length)|0,pool=ZP[type][vi];
  if(pool.items.length>=pool.cap){vi=ZP[type].findIndex(p=>p.items.length<p.cap);if(vi<0)return null;pool=ZP[type][vi]}
  if(x===undefined){const p=spawnPos(type==='boss'?20:11.5);x=p[0];z=p[1]}
  let hp=Math.ceil(D.hp*RD.hp*(1+Math.max(0,wave-4)*.08));if(type==='boss')hp=Math.ceil(hp*(1+Math.max(0,Math.floor(wave/5)-1)*.6));
  const q={bk:type==='boss'?vi+1:0,type,D,pool,x,z,yaw:Math.atan2(P.x-x,P.z-z),hp,max:hp,s:D.s,r:.5*D.s,sp:D.sp*RD.sp*(1+wave*.03)*(mode==='story'&&wave<=2&&type!=='boss'?.85:1),pts:D.pts,ph:Math.random()*6,rise:0,dead:false,dt:0,flash:0,kx:0,kz:0,stun:0,tc:0,pc:0,sumT:5,bc:0,oc:0,wx:0,wz:0,sc:D.cols[vi],mat:new THREE.Matrix4(),bmat:new THREE.Matrix4()};
  pool.add(q);blobPool.add(q);Z.push(q);zMat(q,-2.2*q.s,0,0,1);puff(x,.2,z,0x7a5a3a,10,5);return q}
function removeZ(q){q.pool.remove(q);blobPool.remove(q)}
function pickType(){if(phase>1.45&&Math.random()<.2)return 'kurt';const r=Math.random(),c=curMap;
  if(c===2){if(r<.14)return 'dilenci';if(r<.34)return 'spor'}if(c===3){if(r<.08)return 'dilenci';if(r<.2)return 'simitci';if(wave>=2&&r<.32)return 'prof'}if(c===4){if(r<.16)return 'teyze';if(r<.28)return 'kurt'}if(c===6){if(r<.16)return 'kardan';if(r<.38)return 'buz'}if(c===5){if(r<.17)return 'bisiklet';if(r<.23)return 'teyze';if(wave>=2&&r<.33)return 'hdm'}if(wave>=4&&r<Math.min(.12,.02*wave))return 'hdm';if(wave>=3&&r<Math.min(.28,.05*wave))return 'prof';if(wave>=2&&r<Math.min(.55,.18+.04*wave))return 'spor';return 'ogr'}
function spawnBreakable(type,x,z){const def=BRT[type];if(x===undefined){const p=brPos(def.r);if(!p)return null;x=p[0];z=p[1]}
  const g=BRG[type],m=new THREE.Mesh(g.f,TOON);m.castShadow=true;m.receiveShadow=true;if(g.l)m.add(new THREE.Mesh(g.l,OUT));
  const ry=Math.random()*Math.PI*2;m.position.set(x,0,z);m.rotation.y=ry;scene.add(m);
  const b={type,def,m,x,z,hp:def.hp,r:def.r,h:def.h,wob:0,ry,oc:0,pop:state==='play'?0:1,dead:false};if(b.pop<1)m.scale.setScalar(.01);BR.push(b);shadowDirty=true;return b}
function brTarget(){return 24+Math.min(6,wave)}
function refillBreakables(){const target=brTarget();let n=BR.filter(b=>b.type!=='raf'&&b.type!=='altin').length,g=0;while(n<target&&g++<40){if(spawnBreakable(randBrType()))n++}}
let banTimer=0;
function banner(ti,s){const el=$('banner');$('banT').textContent=ti;$('banS').textContent=s||'';
  if(calm){el.style.opacity=1;clearTimeout(banTimer);banTimer=setTimeout(()=>{el.style.opacity=0},2200);return}
  el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function bossName(){return t('boss'+curMap)}
function bossIntro(q){const k=q.bk||curMap;q.stun=Math.max(q.stun||0,1.4);ringFx(q.x,q.z,0xffd23c,6);puff(q.x,2,q.z,0x1f2447,18,6);const c=$('bossCard');if(!c)return;$('bcN').textContent=bossName();$('bcT').textContent=t('bossT'+k);c.classList.remove('on');void c.offsetWidth;c.classList.add('on');clearTimeout(c._t);c._t=setTimeout(()=>c.classList.remove('on'),2800)}
function startWave(){if(modePreWave())return;wave++;const boss=mode==='boss'||((mode==='story'||mode==='yurt'||mode==='daily'||mode==='quiz')&&wave%5===0);toSpawn+=Math.max(4,Math.round((mode==='boss'?3+wave:boss?4+wave*2:9+wave*3)*RD.cnt*(mode==='time'?1.25:1)*(mode==='story'&&wave<=2?.7:1)));spawnT=wave===1?.2:.6;bossPending=boss?(mode==='boss'?1.6:3):-1;waveDur=mode==='time'?14:Math.min(40,24+wave*1.2);waveT=waveDur;statMax('w',wave);
  if(wave%3===1&&!BR.some(b=>b.type==='raf'))spawnBreakable('raf');
  let s=rnd(t('tips').split('|'));if(wave===4)s=t('tipSun');if(wave===7)s=t('tipNight');if(boss)s=t('tipBossN',bossName());if(wave===1&&mode==='story')s=t('chd'+curMap);if(wave===1&&mode!=='story')s=t('mode_'+mode);if(mode==='story'&&!endless&&wave===10)s=t('tipFinal',bossName());
  banner(mode==='time'?t('mode_time'):t('wave',wave),s);sfx(boss?'boss':'wave');
  if(SV.diff==='ekstra'&&mode==='story'&&wave>SV.xw){SV.xw=wave;if(wave===10){newUnlock=true;setTimeout(()=>banner(t('unlockMez'),''),2700)}save()}}

/* ===== effects ===== */
function puff(x,y,z,c,n,sp){for(let i=0;i<n;i++){if(PRT.length>=300){const o=PRT.shift();prtPool.remove(o)}const p={x,y,z,vx:(Math.random()-.5)*sp,vy:Math.random()*sp*.9+1,vz:(Math.random()-.5)*sp,l:.5+Math.random()*.45,s:.1+Math.random()*.14,c,mat:new THREE.Matrix4()};PRT.push(p);prtPool.add(p)}}
function addDeb(x,y,z,vx,vy,vz,sx,sy,sz,c,paper){if(DEB.length>=420){const o=DEB.shift();debPool.remove(o)}
  const p={x,y,z,vx,vy,vz,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,ax:(Math.random()-.5)*14,ay:(Math.random()-.5)*14,az:(Math.random()-.5)*14,sx,sy,sz,c,paper,l:paper?4.5:3.2+Math.random(),hy:Math.min(sx,sy,sz)/2,ph:Math.random()*6,mat:new THREE.Matrix4()};
  if(paper)p.vy*=.6;DEB.push(p);debPool.add(p)}
function debrisBurst(b,hx,hz){const d=b.def.deb;
  for(let i=0;i<d.n;i++){const x=b.x+(Math.random()-.5)*b.r*1.3,y=.15+Math.random()*b.h*.9,z=b.z+(Math.random()-.5)*b.r*1.3,k=.6+Math.random()*.7,ox=x-b.x,oz=z-b.z,ol=Math.hypot(ox,oz)||1;
    addDeb(x,y,z,ox/ol*4*(.5+Math.random())+hx*2,3+Math.random()*4.5,oz/ol*4*(.5+Math.random())+hz*2,d.sz[0]*k,d.sz[1]*(.7+Math.random()*.6),d.sz[2]*k,rnd(d.c),!!(d.paper&&Math.random()<d.paper))}}
function ringFx(x,z,c,sz){ring.material.color.setHex(c);ring.position.set(x,.2,z);ring.visible=true;ringT=0;ring.userData.sz=sz||12}
const DN=[],dnL=$('dmgL');
function showDmg(x,y,z,txt,cls){if(DN.length>20){const o=DN.shift();o.el.remove()}const el=document.createElement('span');el.className='dn '+(cls||'');el.textContent=txt;dnL.appendChild(el);DN.push({el,x,y,z,t:0})}
function flashEl(id,o){const el=$(id);el.style.transition='none';el.style.opacity=o;void el.offsetWidth;el.style.transition='';el.style.opacity=0}

/* ===== combat ===== */
function comboMult(){return 1+Math.min(3,Math.floor(combo/5)*.5)}
function aimRef(){if(cam!=='top')return P.cy;return P.aimY}
function findTarget(){let best=null,bs=1e9;const fps=cam==='fps',ref=aimRef(),auto=SV.fire==='auto';
  for(const q of Z){if(q.dead||q.rise<.6)continue;const dx=q.x-P.x,dz=q.z-P.z,d=Math.hypot(dx,dz);if(d>P.range+q.r)continue;const ang=Math.abs(angDiff(Math.atan2(dx,dz),ref));
    const lim=fps?(d<3?1.1:.45):auto?(d<3.5?3.2:1.6):(d<2.2?1.25:.95);let sc;
    if(ang<=lim)sc=ang*7+d*.22;else if(!fps&&d<4.2)sc=30+d;else continue;if(sc<bs){bs=sc;best=q}}
  const mv=P.mag2>.15?Math.atan2(P.mvx,P.mvz):P.face;
  for(const b of BR){if(b.pop<1||b.dead)continue;const dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz)-b.r;if(d>(fps?11:9))continue;const a0=Math.atan2(dx,dz),ang=Math.min(Math.abs(angDiff(a0,ref)),fps?9:Math.abs(angDiff(a0,mv)));
    if(ang>(d<1.4?(best?1.2:3.2):fps?.35:.6))continue;const sc=ang*7+d*.22+(best&&best.D?1.2:0);if(sc<bs){bs=sc;best=b}}
  return best}
function handOrigin(x,z,face,me){const fx=Math.sin(face),fz=Math.cos(face),rx=-Math.cos(face),rz=Math.sin(face);
  if(cam==='fps'&&me)return _v2.set(x+fx*.5+rx*.25,EYE-.25,z+fz*.5+rz*.25);return _v2.set(x+fx*.6+rx*.3,1.05,z+fz*.6+rz*.3)}
const _d=new THREE.Vector3();
function aimPoint(t){return t.D?Math.min(1.3,t.s*.95):t.h*.5}
function throwAt(t,x,z,face,me){const o=handOrigin(x,z,face,me);_d.set(t.x-o.x,aimPoint(t)-o.y,t.z-o.z).normalize();launch(o,_d)}
function throwForward(){const o=handOrigin(P.x,P.z,P.face,true);if(cam==='fps'){const cp=Math.cos(P.pitch);_d.set(Math.sin(P.cy)*cp,Math.sin(P.pitch),Math.cos(P.cy)*cp).normalize()}else{const y=aimRef();P.face=y;_d.set(Math.sin(y),0,Math.cos(y))}launch(o,_d)}
function tryShoot(){if(P.ammo<=0&&P.buffT<=0){if(emptyT<=0){emptyT=1.2;sfx('empty');if(!emptyHint){emptyHint=1;banner(t('hintEmptyT'),t('hintEmpty'))}const el=$('fire');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');showDmg(P.x,2.4,P.z,t('empty'),'hp')}return false}
  const tg=P.tgt;if(tg){if(cam!=='fps')P.face=Math.atan2(tg.x-P.x,tg.z-P.z);if(!tg.D&&Math.hypot(tg.x-P.x,tg.z-P.z)-tg.r<1.6){P.throwT=.28;sfx('shoot');hitBreakable(tg,Math.ceil(P.dmg),tg.x-P.x,tg.z-P.z)}else throwAt(tg,P.x,P.z,P.face,true)}else throwForward();
  if(P.buffT<=0)P.ammo--;P.regT=.5;return true}
function launch(o,d){sfx('shoot');const n=P.multi+(P.multiT>0?2:0),sp=.15,dm=Math.ceil(P.dmg*(P.invisT>0?1.5:1));P.throwT=.28;
  for(let i=0;i<n;i++){const a=(i-(n-1)/2)*sp,ca=Math.cos(a),sa=Math.sin(a);addBook(o.x,o.y,o.z,(d.x*ca+d.z*sa)*32,d.y*32,(-d.x*sa+d.z*ca)*32,P.pierce,dm,P.range/32+.25)}}
function addBook(x,y,z,vx,vy,vz,pierce,dmg,l,opt){if(BOOKS.length>=coverPool.cap)return null;opt=opt||{};const b={x,y,z,vx,vy,vz,pierce,dmg,l,hits:new Set(),col:opt.col||rnd(BOOKC),sp:Math.random()*6.28,k:opt.k||[1,1,1],spike:!!opt.spike,drop:!!opt.drop,ar:opt.ar,ad:opt.ad,mat:new THREE.Matrix4()};BOOKS.push(b);if(curMap===6&&!opt.col&&snowPool){b.snow=1;snowPool.add(b)}else{coverPool.add(b);pagePool.add(b)}return b}
function damage(q,dmg,dx,dz,crit){if(q.dead)return;if(q.type==='boss'&&q.stun>0&&q.dash===0)dmg*=2;q.aggro=1;q.hp-=dmg;q.flash=.14;sfx('hit');puff(q.x,1.1*q.s,q.z,q.sc,4,3);
  if(dx||dz){const l=Math.hypot(dx,dz)||1,k=q.type==='boss'?.4:(q.type==='prof'||q.type==='hdm')?1.5:3.5;q.kx+=dx/l*k;q.kz+=dz/l*k}
  showDmg(q.x,2.1*q.s,q.z,crit?t('crit',dmg):String(dmg),crit?'cr':'');if(q.hp<=0)killZ(q)}
function killZ(q){if(q.dead)return;q.dead=true;q.dt=0;kills++;combo=time-lastKill<2.5?combo+1:1;lastKill=time;if(state==='play'){stat('k');if(combo>=5)statMax('cm',combo);hitStop=Math.max(hitStop,q.type==='boss'?.35:.03);if(shake<.12)shake=.12;crunch(q.type==='boss'?220:700+Math.random()*300,q.type==='boss'?.35:.06);if(q.type==='dilenci')for(let i=0;i<=(q.loot||0);i++)dropPick('jet',q.x,q.z);if(q.type==='simitci')dropPick('tea',q.x,q.z)}
  const pts=Math.round(q.pts*(1+(wave-1)*.1)*comboMult());score+=pts;sfx('die');
  puff(q.x,1.1*q.s,q.z,q.sc,q.type==='boss'?36:10,q.type==='boss'?10:6);puff(q.x,1.6*q.s,q.z,ZK,q.type==='boss'?26:6,q.type==='boss'?9:5);
  for(let i=0;i<q.D.xp;i++)dropPick('xp',q.x,q.z,1.2*q.s);
  if(q.type==='boss'){for(let i=0;i<4;i++)puff(q.x,1+i*.6,q.z,0x1f2447,14,5+i);puff(q.x,1.6,q.z,0x9ef0ff,16,6);ringFx(q.x,q.z,0x9ef0ff,8);showDmg(q.x,4.2,q.z,t('bInk'),'hp');for(let i=0;i<6;i++)dropPick('jet',q.x,q.z,2);dropPick('tea',q.x,q.z,2);dropPick('energy',q.x,q.z,2);dropPick('ammo',q.x,q.z,2,10);shake=.7;banner(t('bBoss'),t('bBossS',pts));spawnBreakable('altin',clampA(q.x+2),clampA(q.z));stat('boss');bossKills++;if(bossNoHit)badge('nohit');SV.bk=SV.bk||{};SV.bk[q.bk]=1;checkBossBadge();if(mode==='story'&&!endless&&wave>=10){clearT=2.4}else if(mode!=='boss'){swapPending=true;swapT=2.2}}
  else{const r=Math.random();if(r<.08)dropPick('jet',q.x,q.z);else if(r<.08+(P.hp<P.max?.06:.02))dropPick('tea',q.x,q.z);else if(r<.13)dropPick('energy',q.x,q.z);else if(r<.47)dropPick('ammo',q.x,q.z,1,3);if(Math.random()<RD.tea)dropPick('tea',q.x,q.z)}
  if(q===bossRef)bossRef=null}
function hitBreakable(b,dmg,dx,dz){if(b.dead)return;b.hp-=dmg;b.wob=.28;sfx('tick');const l=Math.hypot(dx,dz)||1,nx=dx/l,nz=dz/l;
  for(let i=0;i<2;i++)addDeb(b.x-nx*b.r*.8,b.h*(.3+Math.random()*.5),b.z-nz*b.r*.8,-nx*2+(Math.random()-.5)*2,2+Math.random()*2,-nz*2+(Math.random()-.5)*2,.13,.05,.1,b.def.deb.c[0],false);
  if(b.hp<=0)breakObj(b,nx,nz)}
function breakObj(b,hx,hz){if(b.dead)return;b.dead=true;if(state==='play')stat('b');BR.splice(BR.indexOf(b),1);scene.remove(b.m);shadowDirty=true;brk++;
  debrisBurst(b,hx||0,hz||0);puff(b.x,.6,b.z,0xd8cfbf,10,4);crunch(b.def.snd,.42);
  const dist=Math.hypot(b.x-P.x,b.z-P.z);shake=Math.max(shake,(b.type==='raf'?.5:.28)*Math.max(0,1-dist/18));
  const R=b.def.rew;score+=b.def.pts;const pop=(ty,n)=>{for(let i=0;i<n;i++)dropPick(ty,b.x,b.z,b.h*.7)};const rr=a=>a[0]+((Math.random()*(a[1]-a[0]+1))|0);
  if(R.jets)pop('jet',rr(R.jets));if(R.jet&&Math.random()<R.jet)pop('jet',1);if(R.xp)pop('xp',rr(R.xp));
  if(R.ammo){const n=rr(R.ammo);dropPick('ammo',b.x,b.z,b.h*.7,n)}
  if(R.tea&&Math.random()<R.tea)pop('tea',1);if(R.energy&&Math.random()<R.energy)pop('energy',1);
  showDmg(b.x,b.h+.7,b.z,t('br_'+b.type)+' +'+b.def.pts,'br')}
function dropPick(type,x,z,y,n){const a=Math.random()*Math.PI*2,v=1+Math.random()*2.2;
  const u={type,n:n||1,x,z,y:y||1,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:3.5+Math.random()*2.5,t:type==='xp'?18:24,ph:Math.random()*6,land:false,mat:new THREE.Matrix4()};
  if(type==='jet'){if(!jetPool.add(u))return}else if(type==='xp'){if(!xpPool.add(u))return}else if(type==='ammo'){if(!ammoPool.add(u))return}else{const g=type==='tea'?TEAG:CANG;u.m=new THREE.Mesh(g.f,TOON);u.m.add(new THREE.Mesh(g.l,OUT));scene.add(u.m)}
  U.push(u)}
function killPick(u){if(u.m)scene.remove(u.m);else if(u.type==='jet')jetPool.remove(u);else if(u.type==='ammo')ammoPool.remove(u);else xpPool.remove(u)}
function addBank(n){SV.c+=n;if(P)P.jetRun+=n;SV.st.j=(SV.st.j||0)+n;checkMis();save()}
function collect(u){killPick(u);
  if(u.type==='jet'){addBank(1);sfx('coin');puff(u.x,u.y,u.z,0xf1cf6a,6,4);showDmg(u.x,u.y+.5,u.z,t('flJet'),'cb')}
  else if(u.type==='xp'){addXP(1);sfx('xp')}
  else if(u.type==='ammo'){const g=Math.min(u.n,P.cap-P.ammo);P.ammo+=g;sfx('ammo');puff(u.x,u.y,u.z,0x3c7dff,6,4);showDmg(u.x,u.y+.5,u.z,t('flAmmo',g),'am')}
  else if(u.type==='tea'){if(RD.hearts===1){P.pw=Math.min(1,P.pw+.35);showDmg(u.x,u.y+.5,u.z,'+35% ulti','cb')}else{P.hp=Math.min(P.max,P.hp+1);showDmg(u.x,u.y+.5,u.z,t('flHp',1),'hp')}sfx('pick');puff(u.x,u.y,u.z,0xff5d5d,10,5)}
  else{P.pw=1;sfx('power');puff(u.x,u.y,u.z,0x1e88e5,10,5);showDmg(u.x,u.y+.5,u.z,t('flUlt'),'cb')}}
function addXP(n){P.xp+=n;while(P.xp>=P.need){P.xp-=P.need;P.lvl++;P.need=Math.round(4+P.lvl*2.4);lvPending++}if(lvPending>0&&state==='play')showLevelUp()}
function hurt(){if(P.inv>0||P.shield>0||P.thorns>0||P.dashT>0||P.onurT>0||SV.god)return;if(P.lives>0){P.lives--;P.inv=1.4;sfx('pick');puff(P.x,1.2,P.z,0xffa04d,16,5);showDmg(P.x,2.3,P.z,t('flLife',P.lives),'hp');return}if(bossRef)bossNoHit=false;P.hp--;P.inv=RD.inv||1.5;shake=.5;sfx('hurt');flashEl('hurt',1);combo=0;try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
  for(const o of Z){if(o.dead||o.type==='boss')continue;const ex=o.x-P.x,ez=o.z-P.z,e=Math.hypot(ex,ez)||1;if(e<4){o.kx+=ex/e*7;o.kz+=ez/e*7}}
  if(P.hp<=0)gameOver()}

/* ===== ultis ===== */
function aliveNear(x,z,r){return Z.filter(q=>!q.dead&&q.rise>=1&&Math.hypot(q.x-x,q.z-z)<r)}
function areaHit(x,z,r,dmg,kn,breakDmg){for(const q of aliveNear(x,z,r)){damage(q,dmg,q.x-x,q.z-z);if(kn&&!q.dead){const d=Math.hypot(q.x-x,q.z-z)||1,k=q.type==='boss'?kn*.15:kn;q.kx+=(q.x-x)/d*k;q.kz+=(q.z-z)/d*k}}
  if(breakDmg)for(const b of BR.slice()){if(Math.hypot(b.x-x,b.z-z)<r+b.r*.5)hitBreakable(b,breakDmg,b.x-x,b.z-z)}}
function startDash(v,dist,dmg,kn){let dx=P.mvx,dz=P.mvz;if(Math.hypot(dx,dz)<.2){dx=Math.sin(P.face);dz=Math.cos(P.face)}const l=Math.hypot(dx,dz);P.dashX=dx/l;P.dashZ=dz/l;P.dashV=v;P.dashT=dist/v;P.dashD=dmg;P.dashK=kn;P.inv=Math.max(P.inv,P.dashT+.4);P.dashHit=new Set();P.face=Math.atan2(P.dashX,P.dashZ)}
function ringBooks(n,spd,pierce,dmg,l,opt){for(let i=0;i<n;i++){const a=i/n*Math.PI*2;addBook(P.x+Math.sin(a)*.6,1.1,P.z+Math.cos(a)*.6,Math.sin(a)*spd,0,Math.cos(a)*spd,pierce,dmg,l,opt)}}
function usePower(){if(state!=='play'||P.pw<1)return;P.pw=0;P._ultEv=1;stat('u');sfx('power');const id=P.ult;banner(tu(id,0),'');if(XULT[id]){XULT[id]();return}
  if(id==='baskin'){ringBooks(20,20,2,P.dmg+1,.85);flashEl('flash',.3)}
  else if(id==='zil'){sfx('bell');ringFx(P.x,P.z,0xffd23c,30);for(const q of Z)if(!q.dead)q.stun=q.type==='boss'?2:4}
  else if(id==='kahve'){P.slowT=6;sfx('slow')}
  else if(id==='fotokopi'){P.cloneT=8;if(!clone)clone={r:makeRig(costume),x:P.x,z:P.z,face:P.face,walk:0,cd:0,throwT:0};else{clone.x=P.x;clone.z=P.z}puff(P.x,1,P.z,0xffffff,14,4)}
  else if(id==='yagmur'){P.rainT=3.2;P.rainCD=0}
  else if(id==='isin'){P.beamT=3;P.beamCD=0}
  else if(id==='kukre'){ringFx(P.x,P.z,0xffb020,10);shake=.55;sfx('roar');areaHit(P.x,P.z,10,3,12,99);for(const q of aliveNear(P.x,P.z,10))q.stun=2.5}
  else if(id==='tribun'){P.buffT=8;for(const c of [0xe84a5f,0x3c7dff,0xffd23c,0x52d273])puff(P.x,2,P.z,c,8,6)}
  else if(id==='atak')startDash(40,12,5,10);
  else if(id==='bal'){if(RD.hearts>1)P.hp=Math.min(P.max,P.hp+2);P.shield=4;puff(P.x,1.2,P.z,0xffc107,16,5);if(RD.hearts>1)showDmg(P.x,2.3,P.z,t('flHp',2),'hp')}
  else if(id==='tuzak'){P.pudT=7;P.pudX=P.x;P.pudZ=P.z;puff(P.x,.3,P.z,0xf2a51a,16,5)}
  else if(id==='saril'){P.hugT=.55;for(const q of aliveNear(P.x,P.z,11)){const d=Math.hypot(q.x-P.x,q.z-P.z)||1,k=q.type==='boss'?3:Math.min(16,d*2.2);q.kx-=(q.x-P.x)/d*k;q.kz-=(q.z-P.z)/d*k}}
  else if(id==='zirh')P.thorns=7;
  else if(id==='diken')ringBooks(28,22,3,P.dmg+1,.9,{col:0x3f8f58,k:[.18,.18,1.5],spike:true});
  else if(id==='kasirga')P.orbT=7;
  else if(id==='adim'){startDash(36,9,4,3.5);flashEl('flash',.2)}
  else if(id==='perde'){P.invisT=5;puff(P.x,1,P.z,0x2a2236,20,4)}
  else if(id==='kukla'){P.kuklaT=6;for(const d of DECOYS)scene.remove(d.r.root);DECOYS=[];for(let i=0;i<3;i++){const a=i/3*Math.PI*2+P.face,x=clampA(P.x+Math.sin(a)*5),z=clampA(P.z+Math.cos(a)*5);DECOYS.push({r:makeRig('golge'),x,z,ph:Math.random()*6});puff(x,1,z,0x2a2236,10,4)}}
  else if(id==='kep')ringBooks(12,16,4,P.dmg+2,1.2,{col:0x1a1a1a,k:[1.3,.3,1.3]});
  else if(id==='diploma'){flashEl('flash',.5);for(const q of aliveNear(P.x,P.z,26)){damage(q,5,q.x-P.x,q.z-P.z);for(const c of [0xffd23c,0xe84a5f,0x3c7dff])puff(q.x,2.2*q.s,q.z,c,3,4)}}
  else if(id==='onur'){P.onurT=6;P.onurCD=0}
  else if(id==='sessiz'){ringFx(P.x,P.z,0x9b7bd8,20);for(const q of aliveNear(P.x,P.z,20)){q.stun=q.type==='boss'?1.5:3.5;damage(q,1,0,0)}sfx('slow')}
  else if(id==='gece'){P.critT=7;flashEl('flash',.25);puff(P.x,2,P.z,0xffd23c,14,4)}
  else if(id==='kanat'){ringFx(P.x,P.z,0xd7ccc8,9);areaHit(P.x,P.z,9,2,20,2);for(let i=0;i<16;i++)puff(P.x,1.2,P.z,0xd7ccc8,1,9)}
  else if(id==='miknatis'){P.magT=8;ringFx(P.x,P.z,0x5ee7ff,40)}
  else if(id==='roket'){const tg=Z.filter(q=>!q.dead&&q.rise>=1).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,8);for(const q of tg)addBook(q.x,10+Math.random()*3,q.z,0,-20,0,0,P.dmg+2,2,{drop:true,col:0x90a4ae,k:[.6,.6,1.5]});if(!tg.length)ringBooks(8,18,1,P.dmg+1,.8)}
  else if(id==='tamir'){P.ammo=P.cap;if(RD.hearts>1&&P.hp<P.max){P.hp++;showDmg(P.x,2.3,P.z,t('flHp',1),'hp')}P.shield=2;puff(P.x,1.2,P.z,0x5ee7ff,18,5)}
  else if(id==='miyav'){P.fearT=4.5;sfx('roar');ringFx(P.x,P.z,0xffa04d,14);for(const q of aliveNear(P.x,P.z,5))q.stun=1}
  else if(id==='yumak'){const y=cam==='fps'?P.cy:aimRef();P.face=y;addBook(P.x+Math.sin(y),.9,P.z+Math.cos(y),Math.sin(y)*15,0,Math.cos(y)*15,99,P.dmg+3,2.4,{col:0xe84a5f,k:[2.6,2.6,2.6]})}
  else if(id==='dokuz'){P.lives=2;puff(P.x,1.4,P.z,0xffa04d,20,5);showDmg(P.x,2.3,P.z,t('flLife',2),'hp')}}
function clearUltFx(){P.critT=P.magT=P.fearT=P.lives=P.multiT=P.confT=P.chillT=0;LATER.length=0;P.orbT=P.thorns=P.shield=P.slowT=P.buffT=P.cloneT=P.rainT=P.beamT=P.invisT=P.pudT=P.kuklaT=P.onurT=0;P.hugT=-1;for(const o of orbs)o.visible=false;bubble.visible=spikes.visible=beam.visible=puddle.visible=false;
  if(clone){scene.remove(clone.r.root);clone=null}for(const d of DECOYS)scene.remove(d.r.root);DECOYS=[];$('tint').className=''}
function updUlt(dt){
  if(P.orbT>0){for(let i=0;i<4;i++){const a=time*5+i*Math.PI/2,x=P.x+Math.sin(a)*3,z=P.z+Math.cos(a)*3,o=orbs[i];o.position.set(x,.9+Math.sin(time*8+i)*.3,z);o.rotation.set(time*6,time*4+i,0);o.visible=true;
      if(Math.random()<.4)puff(x,.5,z,0xd9b46a,1,2);
      for(const q of Z){if(q.dead||q.rise<1)continue;if(Math.hypot(q.x-x,q.z-z)<q.r+.6&&q.oc<=time){q.oc=time+.35;damage(q,2,q.x-P.x,q.z-P.z)}}
      for(const b of BR.slice()){if(Math.hypot(b.x-x,b.z-z)<b.r+.5&&b.oc<=time){b.oc=time+.4;hitBreakable(b,1,b.x-P.x,b.z-P.z)}}}}
  else if(orbs[0].visible)for(const o of orbs)o.visible=false;
  const sh=P.shield>0||P.thorns>0||P.onurT>0;bubble.visible=sh&&cam!=='fps';spikes.visible=P.thorns>0&&cam!=='fps';
  if(sh){bubble.position.set(P.x,1,P.z);bubble.material.color.setHex(P.thorns>0?0x6fe08d:P.onurT>0?0xffe680:0xffd23c);spikes.position.set(P.x,0,P.z);spikes.rotation.y=time*1.5}
  if(P.onurT>0){P.onurCD-=dt;if(Math.random()<.5)puff(P.x,.5,P.z,rnd([0xffd23c,0xfff3a0]),1,3);if(P.onurCD<=0){P.onurCD=.4;areaHit(P.x,P.z,2.4,2,3,1)}}
  if(P.dashT>0){for(const q of Z){if(q.dead||P.dashHit.has(q))continue;if(Math.hypot(q.x-P.x,q.z-P.z)<q.r+1.1){P.dashHit.add(q);damage(q,P.dashD,P.dashX,P.dashZ);q.kx+=P.dashX*P.dashK;q.kz+=P.dashZ*P.dashK}}
    for(const b of BR.slice()){if(Math.hypot(b.x-P.x,b.z-P.z)<b.r+1)hitBreakable(b,3,P.dashX,P.dashZ)}puff(P.x,.8,P.z,P.ult==='atak'?0xf6c445:0x6a4c93,2,1.5)}
  if(P.cloneT>0&&clone){const fx=Math.sin(P.face),fz=Math.cos(P.face),tx=P.x-fx*1.2+Math.cos(P.face)*1.4,tz=P.z-fz*1.2-Math.sin(P.face)*1.4,dx=tx-clone.x,dz=tz-clone.z,d=Math.hypot(dx,dz);
    const mv=Math.min(d,9*dt);if(d>.05){clone.x+=dx/d*mv;clone.z+=dz/d*mv}clone.walk+=dt*Math.min(1,d)*10;clone.cd-=dt;clone.throwT-=dt;
    let tg=null,bd=P.range;for(const q of Z){if(q.dead||q.rise<.6)continue;const dd=Math.hypot(q.x-clone.x,q.z-clone.z);if(dd<bd){bd=dd;tg=q}}
    if(tg){clone.face=lerpAngle(clone.face,Math.atan2(tg.x-clone.x,tg.z-clone.z),.3);if(clone.cd<=0){clone.cd=.45;clone.throwT=.28;throwAt(tg,clone.x,clone.z,clone.face,false)}}else clone.face=lerpAngle(clone.face,P.face,.1);
    poseRig(clone.r,clone.x,clone.z,clone.face,clone.walk,Math.min(1,d),clone.throwT,false)}
  else if(clone){puff(clone.x,1,clone.z,0xffffff,12,4);scene.remove(clone.r.root);clone=null}
  if(P.rainT>0){P.rainCD-=dt;if(P.rainCD<=0){P.rainCD=.16;const near=aliveNear(P.x,P.z,15);let x,z;if(near.length){const q=rnd(near);x=q.x+(Math.random()-.5);z=q.z+(Math.random()-.5)}else{x=P.x+(Math.random()-.5)*14;z=P.z+(Math.random()-.5)*14}
    addBook(x,13,z,0,-26,0,0,3,1.2,{k:[2.4,2.4,2.4],drop:true})}}
  if(P.beamT>0){const tg=P.tgt;if(tg)P.face=lerpAngle(P.face,Math.atan2(tg.x-P.x,tg.z-P.z),.2);const L=14,ox=P.x+Math.sin(P.face)*.5,oz=P.z+Math.cos(P.face)*.5;
    beam.visible=true;beam.position.set(ox,1.1,oz);beam.rotation.set(0,P.face,0);const w=1+Math.sin(time*40)*.15;beam.scale.set(w,w,L);
    P.beamCD-=dt;if(P.beamCD<=0){P.beamCD=.2;const fx=Math.sin(P.face),fz=Math.cos(P.face);
      for(const q of Z){if(q.dead||q.rise<.6)continue;const rx=q.x-ox,rz=q.z-oz,al=rx*fx+rz*fz,pp=Math.abs(rx*fz-rz*fx);if(al>0&&al<L&&pp<q.r+.5)damage(q,1,fx,fz)}
      for(const b of BR.slice()){const rx=b.x-ox,rz=b.z-oz,al=rx*fx+rz*fz,pp=Math.abs(rx*fz-rz*fx);if(al>0&&al<L&&pp<b.r+.3&&b.oc<=time){b.oc=time+.4;hitBreakable(b,1,fx,fz)}}}}
  else beam.visible=false;
  if(P.pudT>0){puddle.visible=true;puddle.position.set(P.pudX,.14,P.pudZ);puddle.material.opacity=.55*Math.min(1,P.pudT);for(const q of aliveNear(P.pudX,P.pudZ,4.5)){if(q.pc<=time){q.pc=time+.6;damage(q,1,0,0)}}}else puddle.visible=false;
  if(P.hugT>=0){P.hugT-=dt;if(P.hugT<0){ringFx(P.x,P.z,0xa86a3d,5);shake=.5;crunch(300,.4);areaHit(P.x,P.z,4.5,4,8,3)}}
  if(P.kuklaT>0){for(const d of DECOYS){d.ph+=dt*3;poseRig(d.r,d.x,d.z,Math.atan2(P.x-d.x,P.z-d.z)+Math.sin(d.ph)*.5,d.ph,.3,0,false)}}
  else if(DECOYS.length){for(const d of DECOYS){scene.remove(d.r.root);ringFx(d.x,d.z,0x7b4fd0,3.5);areaHit(d.x,d.z,3.2,3,6,2);puff(d.x,1,d.z,0x2a2236,16,6)}crunch(500,.4);DECOYS=[]}
  if(P.buffT>0&&Math.random()<.3)puff(P.x,2.2,P.z,rnd([0xe84a5f,0x3c7dff,0xffd23c,0x52d273]),1,4);
  const tn=P.chillT>0?'chill':P.thorns>0?'thorns':(P.shield>0||P.onurT>0)?'shield':P.dashT>0?'dash':P.invisT>0?'invis':P.slowT>0?'slow':P.buffT>0?'buff':'',tint=$('tint');if(tint.className!==tn)tint.className=tn}
function zGoal(q){if(DECOYS.length){let best=null,bd=1e9;for(const d of DECOYS){const dd=Math.hypot(d.x-q.x,d.z-q.z);if(dd<bd){bd=dd;best=d}}if(best&&bd<20)return best}
  if(P.invisT>0){if(Math.hypot(q.wx-q.x,q.wz-q.z)<1.5||!q.wx){q.wx=clampA(q.x+(Math.random()-.5)*16);q.wz=clampA(q.z+(Math.random()-.5)*16)}return {x:q.wx,z:q.wz}}
  return P}

/* ===== update ===== */
function update(dt){
  const alive=Z.reduce((n,q)=>n+(q.dead?0:1),0);
  if(toSpawn>0){spawnT-=dt;if(spawnT<=0&&alive<34){if(spawnZombie(pickType()))toSpawn--;spawnT=Math.max(.18,waveDur*.6/Math.max(1,toSpawn+1))*(.6+Math.random()*.8)}}
  if(mode==='time'){modeT-=dt;if(modeT<=0){modeT=0;timeUp=true;gameOver();return}}
  if(breatherT<0&&!bossRef&&bossPending<0&&!(mode==='story'&&!endless&&wave>=10)){waveT-=dt;if(waveT<=0){addBank(1);startWave()}}
  brT-=dt;if(brT<=0){brT=2.5;if(BR.filter(b=>b.type!=='raf'&&b.type!=='altin').length<brTarget())spawnBreakable(randBrType())}
  if(bossPending>0){bossPending-=dt;if(bossPending<=0){bossRef=spawnZombie('boss');bossNoHit=true;if(bossRef&&mode==='boss'){bossRef.hp=bossRef.max=Math.ceil(150*RD.hp*(1+(wave-1)*.35))}$('bossN').textContent=bossName();bossPending=-1;shake=.6;if(bossRef)bossIntro(bossRef)}}
  if(toSpawn===0&&bossPending<0&&alive===0&&breatherT<0&&!(mode==='story'&&!endless&&wave>=10)){breatherT=1.5;const bonus=1+Math.floor(wave/3);addBank(bonus);banner(t('bCleared'),t('bClearS',bonus));sfx('lvl');refillBreakables()}
  if(breatherT>=0){breatherT-=dt;if(breatherT<0)startWave()}
  if(swapPending){swapT-=dt;if(swapT<=0){showUltPick(true);return}}
  if(clearT>=0){clearT-=dt;if(clearT<0){chapterClear();return}}
  let ix=joy.x,iz=joy.y;if(K.l)ix-=1;if(K.r)ix+=1;if(K.u)iz-=1;if(K.d)iz+=1;
  if(cam==='top'){if(K.tl)ix-=1;if(K.tr)ix+=1}else if(K.tl||K.tr){P.cy+=((K.tl?1:0)-(K.tr?1:0))*2.4*dt;lastLook=time}
  const m=Math.hypot(ix,iz);if(m>1){ix/=m;iz/=m}const mag=Math.min(1,m);let mx,mz;
  if(cam==='top'){mx=ix;mz=iz}else{const fx=Math.sin(P.cy),fz=Math.cos(P.cy);mx=fx*-iz-Math.cos(P.cy)*ix;mz=fz*-iz+Math.sin(P.cy)*ix}
  const onIce=iceTick(dt);const spd=P.speed*(P.buffT>0?1.3:1)*(P.slowT>0?1.2:1)*(P.onurT>0?1.5:1)*(onIce?.62:1)*(P.chillT>0?.78:1);
  if(P.dashT>0){P.dashT-=dt;P.x+=P.dashX*P.dashV*dt;P.z+=P.dashZ*P.dashV*dt}else{P.x+=mx*spd*dt;P.z+=mz*spd*dt}
  pushOut(P,.5);P.mvx=mx;P.mvz=mz;if(mag>.2)P.aimY=Math.atan2(mx,mz);P.mag2=P.dashT>0?1:mag;
  if(cam==='tps'&&mag>.15&&iz<.3&&time-lastLook>1.2)P.cy=lerpAngle(P.cy,Math.atan2(mx,mz),1-Math.exp(-dt*2.2*Math.max(0,-iz)));
  const tgt=findTarget();P.tgt=tgt;
  const auto=SV.fire==='auto',firing=auto?!!tgt:(fireHeld||K.fire>0||tapQ>0);if(tapQ>0)tapQ-=dt;
  if(cam==='fps')P.face=P.cy;
  else if(P.dashT<=0){let f=P.face;if(tgt&&(firing||auto))f=Math.atan2(tgt.x-P.x,tgt.z-P.z);else if(firing)f=aimRef();else if(mag>.1)f=Math.atan2(mx,mz);P.face=lerpAngle(P.face,f,1-Math.exp(-14*dt))}
  P.cd-=dt;P.mcd-=dt;emptyT-=dt;
  if(firing&&P.cd<=0&&P.beamT<=0){tapQ=0;if(tryShoot())P.cd=P.rate*(P.buffT>0?.45:1);else P.cd=.15}
  P.regT-=dt;if(P.ammo<P.cap){P.regAcc+=dt;const need=P.regT<=0?RD.regen:RD.trickle;if(P.regAcc>=need){P.regAcc=0;P.ammo++;if(emptyHint===1)emptyHint=2}}
  P.chillT=(P.chillT||0)-dt;P.inv-=dt;P.shield-=dt;P.multiT-=dt;P.confT-=dt;P.critT-=dt;P.magT-=dt;P.fearT-=dt;P.thorns-=dt;P.orbT-=dt;P.throwT-=dt;P.slowT-=dt;P.buffT-=dt;P.cloneT-=dt;P.rainT-=dt;P.beamT-=dt;P.invisT-=dt;P.pudT-=dt;P.kuklaT-=dt;P.onurT-=dt;
  if(P.pw<1)P.pw=Math.min(1,P.pw+dt/(ULTS[P.ult].cd*P.pcdMul));
  P.walk+=dt*P.mag2*10;
  updUlt(dt);
  const zs=P.slowT>0?.35:1;
  for(const q of Z){
    if(q.dead){q.dt+=dt;if(q.type==='boss')zMat(q,-Math.max(0,q.dt-.7)*1.4*q.s,-Math.min(1,q.dt/.35)*Math.PI/2,0,1);else{const k=Math.min(1,q.dt/.3);zMat(q,0,-.2,0,1+k*1.6);q.mat.scale(_s.set(1-k*.6,1-k*.9,1-k*.6))}continue}
    if(q.rise<1){q.rise=Math.min(1,q.rise+dt/.85);q.yaw=Math.atan2(P.x-q.x,P.z-q.z);zMat(q,(q.rise-1)*2.2*q.s,0,Math.sin(time*20)*.05,1);if(Math.random()<.35)puff(q.x+(Math.random()-.5)*q.s,.1,q.z+(Math.random()-.5)*q.s,0x6b4f33,1,2.5);continue}
    q.flash-=dt;q.tc-=dt;
    const G=zGoalB(q),dx=G.x-q.x,dz=G.z-q.z,d=Math.hypot(dx,dz)||1;
    if(q.stun>0)q.stun-=dt;
    else{let ax=dx/d,az=dz/d;const bm=zBehave(q,dt,ax,az,d,G);ax=bm[0];az=bm[1];if(P.fearT>0&&G===P&&q.type!=='boss'){ax=-ax;az=-az}
      for(const o of Z){if(o===q||o.dead)continue;const ex=q.x-o.x,ez=q.z-o.z,e2=ex*ex+ez*ez,rr=q.r+o.r;if(e2<rr*rr&&e2>1e-4){const e=Math.sqrt(e2),f=(rr-e)/rr;ax+=ex/e*f*1.8;az+=ez/e*f*1.8}}
      const inPud=P.pudT>0&&Math.hypot(q.x-P.pudX,q.z-P.pudZ)<4.5,mm=Math.hypot(ax,az)||1,sp=q.sp*(q.type==='kurt'?1+night*.3:1)*zs*(inPud?.25:1)*(P.invisT>0&&G!==P?.5:1)*bm[2];
      if(d>q.r+.35||G===P){q.x+=ax/mm*sp*dt;q.z+=az/mm*sp*dt}q.ph+=dt*sp*2.4}
    q.x+=q.kx*dt;q.z+=q.kz*dt;const kd=Math.exp(-6*dt);q.kx*=kd;q.kz*=kd;
    pushOut(q,q.r,q.type==='boss');
    if((q.type==='boss'||q.type==='prof'||q.type==='hdm')&&q.bc<=time){for(const b of BR){if(Math.hypot(b.x-q.x,b.z-q.z)<b.r+q.r+.15){q.bc=time+.5;hitBreakable(b,q.type==='boss'?99:1,b.x-q.x,b.z-q.z);break}}}
    q.yaw=lerpAngle(q.yaw,Math.atan2(dx,dz),1-Math.exp(-10*dt));
    const st=q.stun>0;zMat(q,Math.abs(Math.sin(q.ph))*.12*q.s,st?-.15:.12,Math.sin(q.ph)*.13+(st?Math.sin(time*30)*.15:0),1+Math.max(0,q.flash)*1.6);
    if(G===P){const pd=Math.hypot(P.x-q.x,P.z-q.z)||1;if(pd<q.r+.45){if(P.thorns>0){if(q.tc<=0){q.tc=.4;damage(q,3,q.x-P.x,q.z-P.z);q.kx+=(q.x-P.x)/pd*8;q.kz+=(q.z-P.z)/pd*8}}else if(P.shield>0||P.dashT>0||P.inv>0||P.onurT>0){q.kx+=(q.x-P.x)/pd*2;q.kz+=(q.z-P.z)/pd*2}else hurt();if(state!=='play')return}}
    if(q.type==='boss'&&Math.sin(q.ph)>.97&&shake<.08)shake=.12;
  }
  for(let i=Z.length-1;i>=0;i--){const q=Z[i];if(q.dead&&q.dt>(q.type==='boss'?1.6:.3)){removeZ(q);Z.splice(i,1)}}
  epUpdate(dt);if(state!=='play')return;extraUpdate(dt);if(state!=='play')return;
  for(let i=BOOKS.length-1;i>=0;i--){const b=BOOKS[i];b.l-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(!b.spike)b.sp+=dt*15;let stop=false;
    if(b.drop){if(b.y<.5){stop=true;ringFx(b.x,b.z,0xfff6e0,2.2);puff(b.x,.4,b.z,0xfff6e0,8,5);crunch(700,.25);areaHit(b.x,b.z,b.ar||2,b.ad||3,4,2)}}
    else{stop=b.l<=0||b.y<.05||Math.abs(b.x)>A+3||Math.abs(b.z)>A+3;
      if(!stop)for(const c of COL){const dx=c.x-b.x,dz=c.z-b.z;if(dx*dx+dz*dz<c.r*c.r&&b.y<c.h){stop=true;puff(b.x,b.y,b.z,0xfff6e0,4,3);break}}
      if(!stop)for(const q of Z){if(q.dead||q.rise<.5||b.hits.has(q))continue;const dx=q.x-b.x,dz=q.z-b.z,rr=q.r+.32;
        if(dx*dx+dz*dz<rr*rr&&b.y<2.1*q.s+.2){b.hits.add(q);const cr=P.critT>0||Math.random()<P.crit;damage(q,b.dmg*(cr?2:1),b.vx,b.vz,cr);if(b.pierce--<=0){stop=true;break}}}
      if(!stop)for(const br of BR){if(b.hits.has(br)||br.pop<1)continue;const dx=br.x-b.x,dz=br.z-b.z,rr=br.r+.25;if(dx*dx+dz*dz<rr*rr&&b.y<br.h+.25){b.hits.add(br);hitBreakable(br,b.dmg,b.vx,b.vz);stop=true;break}}}
    if(stop){bookRm(b);BOOKS.splice(i,1);continue}
    const yaw=b.spike?Math.atan2(b.vx,b.vz):b.sp;b.mat.compose(_p.set(b.x,b.y,b.z),qE(b.drop?b.sp*.2:.25,yaw,0),_s.set(b.k[0],b.k[1],b.k[2]))}
  for(let i=U.length-1;i>=0;i--){const u=U[i];u.t-=dt;const dx=P.x-u.x,dz=P.z-u.z,d=Math.hypot(dx,dz)||1,full=u.type==='ammo'&&P.ammo>=P.cap;
    if(!u.land){u.vy-=16*dt;u.x+=u.vx*dt;u.z+=u.vz*dt;u.y+=u.vy*dt;if(u.y<=.55){u.y=.55;if(u.vy<-3){u.vy*=-.35;u.vx*=.6;u.vz*=.6}else u.land=true}u.x=clampA(u.x);u.z=clampA(u.z)}
    else{u.y=.62+Math.sin(time*3+u.ph)*.12;const mg=P.magT>0?45:P.mag;if(d<mg&&!full){const v=Math.min(d,(9+mg*2)*dt);u.x+=dx/d*v;u.z+=dz/d*v}}
    if(d<1.05&&(u.land||u.vy<0)&&!full){collect(u);U.splice(i,1);continue}
    if(u.t<=0){killPick(u);U.splice(i,1);continue}
    const vis=!(u.t<3&&Math.floor(u.t*8)%2),rot=time*3+u.ph;
    if(u.m){u.m.position.set(u.x,u.y-.25,u.z);u.m.rotation.set(0,rot,0);u.m.scale.setScalar(vis?1.5:.0001)}
    else{const sc=vis?(u.type==='xp'?1+Math.sin(time*8+u.ph)*.12:u.type==='ammo'?1.3:1.4):.0001;u.mat.compose(_p.set(u.x,u.y,u.z),qE(0,rot,0),_s.set(sc,sc,sc))}}
}
function ambient(dt){
  const target=state==='cut'?cutPhase:state==='play'||state==='level'||state==='pause'||state==='over'||state==='ult'||state==='set'||state==='clear'?Math.min(2,Math.max(0,(wave-1)/3)):.75;
  phase+=(target-phase)*(1-Math.exp(-dt*(state==='play'?.6:state==='cut'?1.2:3)));applyEnv(phase);
  if(drops.visible)drops.userData.d.forEach((p,i)=>{const tt=(time*.9+p.p)%1,r=.25+tt*2.7,k=1-tt*.4;_m.compose(_p.set(Math.cos(p.a)*r,3.6+2.2*tt-4.9*tt*tt,Math.sin(p.a)*r),_qi,_s.set(k,k,k));drops.setMatrixAt(i,_m)});if(drops.visible)drops.instanceMatrix.needsUpdate=true;
  CL.forEach((c,i)=>{c.x+=c.sp*dt;if(c.x>200)c.x=-200;[[0,0,0,5],[4,-.6,1,3.6],[-4,-.7,-.5,3.8],[1.5,1.3,-1,3.2]].forEach((b,j)=>{_m.compose(_p.set(c.x+b[0]*c.s,c.y+b[1]*c.s,c.z+b[2]*c.s),qE(j,j*2,0),_s.set(b[3]*c.s,b[3]*c.s*.7,b[3]*c.s));clouds.setMatrixAt(i*4+j,_m)})});clouds.instanceMatrix.needsUpdate=true;
  if(state==='menu'||state==='shop'||state==='look'||state==='loading'||state==='name'||state==='diff'||state==='mset')for(const q of Z){if(q.dead)continue;q.ph+=dt*2;zMat(q,Math.abs(Math.sin(q.ph))*.05,.05,Math.sin(q.ph)*.08,1)}
  for(const b of BR){if(b.pop<1){b.pop=Math.min(1,b.pop+dt*2.5);const tt=b.pop-1,s=1+2.70158*tt*tt*tt+1.70158*tt*tt;b.m.scale.setScalar(Math.max(.01,s));if(b.pop>=1){b.m.scale.setScalar(1);shadowDirty=true}}
    if(b.wob>0){b.wob=Math.max(0,b.wob-dt);const w=b.wob;b.m.rotation.set(Math.sin(time*40)*w*.15,b.ry,Math.cos(time*37)*w*.2);b.m.scale.set(1+w*.35,1-w*.35,1+w*.35);if(w===0){b.m.rotation.set(0,b.ry,0);b.m.scale.setScalar(1)}}}
  for(let i=DEB.length-1;i>=0;i--){const p=DEB[i];p.l-=dt;if(p.l<=0){debPool.remove(p);DEB.splice(i,1);continue}
    if(p.paper){p.vy=Math.max(p.vy-4*dt,-1.1);const dr=Math.exp(-1.8*dt);p.vx*=dr;p.vz*=dr;p.x+=Math.sin(time*2.5+p.ph)*1.2*dt;p.rz=Math.sin(time*3+p.ph)*.8;p.rx=Math.cos(time*2.2+p.ph)*.6;p.ry+=dt}
    else{p.vy-=22*dt;p.rx+=p.ax*dt;p.ry+=p.ay*dt;p.rz+=p.az*dt}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
    if(p.y<p.hy){p.y=p.hy;if(p.vy<-2)p.vy*=-.3;else p.vy=0;const f=Math.exp(-8*dt);p.vx*=f;p.vz*=f;p.ax*=f;p.ay*=f;p.az*=f;
      if(!p.paper&&p.vy===0){const h=Math.PI/2;p.rx+=(Math.round(p.rx/h)*h-p.rx)*Math.min(1,dt*10);p.rz+=(Math.round(p.rz/h)*h-p.rz)*Math.min(1,dt*10)}}
    const k=Math.min(1,p.l*2.5);p.mat.compose(_p.set(p.x,p.y,p.z),qE(p.rx,p.ry,p.rz),_s.set(p.sx*k,p.sy*k,p.sz*k))}
  for(let i=PRT.length-1;i>=0;i--){const p=PRT[i];p.l-=dt;if(p.l<=0){prtPool.remove(p);PRT.splice(i,1);continue}p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.06){p.y=.06;p.vy*=-.3;p.vx*=.7;p.vz*=.7}const k=p.s*Math.min(1,p.l*2.5);p.mat.compose(_p.set(p.x,p.y,p.z),qE(p.l*7,p.l*5,0),_s.set(k,k,k))}
  if(ringT>=0){ringT+=dt;const k=ringT/.75;ring.scale.setScalar(1+k*(ring.userData.sz||12));ring.material.opacity=Math.max(0,1-k);if(k>=1){ringT=-1;ring.visible=false}}
}
function lerpHex(o,a,b,f){return o.setHex(a).lerp(tc2.setHex(b),f)}
function applyEnv(p){const EV=curMap===1?ENVK:ENV,i=Math.min(1,Math.floor(p)),f=p-i,a=EV[i],b=EV[i+1],l=k=>a[k]+(b[k]-a[k])*f;
  lerpHex(skyU.top.value,a.top,b.top,f);lerpHex(skyU.bot.value,a.bot,b.bot,f);lerpHex(scene.fog.color,a.fog,b.fog,f);
  lerpHex(hemi.color,a.hs,b.hs,f);lerpHex(hemi.groundColor,a.hg,b.hg,f);hemi.intensity=l('hi');hemiV.color.copy(hemi.color);hemiV.groundColor.copy(hemi.groundColor);hemiV.intensity=l('hi')+.1;
  lerpHex(sun.color,a.sc,b.sc,f);sun.intensity=l('si');sunV.color.copy(sun.color);sunV.intensity=l('si')*.85;
  sun.position.set(l('ox'),l('oy'),l('oz')).normalize().multiplyScalar(95).add(sun.target.position);scene.fog.near=l('fn');scene.fog.far=l('ff');
  night=l('n');winM.emissiveIntensity=night*1.05;lerpHex(winM.color,0xbfe6ff,0x26314a,night);
  lampM.emissiveIntensity=.15+night*1.3;glowM.opacity=night*.85;poolM.opacity=night*.6;starM.opacity=Math.max(0,night-.35)*1.5;
  lerpHex(cloudM.color,0xffffff,0x4a5680,night);cloudM.emissiveIntensity=.45-night*.3}
const INGAME=['play','level','pause','ult','set'];
const _hv=new THREE.Vector3(),_sv=new THREE.Vector3(),_hd=new THREE.Vector3();
function armReport(){if(!rig)return null;rig.root.updateMatrixWorld(true);const o={st:state,v2:!!rig.v2,arms:[]};
  if(rig.v2){rig.head.localToWorld(_hd.set(0,.38,0));for(const s of ['L','R']){const a=rig['arm'+s],e=rig['el'+s];a.getWorldPosition(_sv);e.localToWorld(_hv.set(0,-.21,.02));o.arms.push({hy:_hv.y-rig.root.position.y,sy:_sv.y-rig.root.position.y,dHead:_hv.distanceTo(_hd),pivOff:a.position.distanceTo(rig.rest.find(p=>p[0]===a)[1]),spray:!!(rig.spray&&rig.spray.visible),book:!!rig.book.visible})}}
  else{for(const h of [rig.hL,rig.hR]){h.getWorldPosition(_hv);rig.body.getWorldPosition(_sv);o.arms.push({hy:_hv.y-rig.root.position.y,sy:1.0,dHead:_hv.distanceTo(_sv.set(rig.root.position.x,1.4,rig.root.position.z)),pivOff:0})}}
  return o}
function animPlayer(){if(!rig||!P)return;const inPlay=INGAME.includes(state);
  const wv=state==='shop'||state==='look'||state==='menu'||state==='name'||state==='diff';
  if(rig.v2){poseRigV2(rig,P.x,P.z,(state==='look'||state==='shop')?Math.atan2(camera.position.x-P.x,camera.position.z-P.z)-.35:P.face,P.walk,state==='play'?P.mag2:0,P.throwT,P.dead,{hp:P.hp,ultEv:P._ultEv,win:state==='clear',wave:false,spray:state==='cut'&&P._sprayT>0,talk:state==='cut'&&CUT&&CUT.bub==='p'&&CUT.typ<CUT.full.length,ex:state==='cut'&&CUT&&CUT.bub==='p'?CUT.ex:null});P._ultEv=0}else poseRig(rig,P.x,P.z,P.face,P.walk,state==='play'?P.mag2:0,P.throwT,P.dead);
  rig.root.visible=!(cam==='fps'&&inPlay)&&!(state==='play'&&((P.inv>0&&P.dashT<=0&&Math.floor(P.inv*14)%2)||(P.invisT>0&&Math.floor(time*10)%3===0)));
  P.bmat.compose(_p.set(P.x,.12,P.z),_qi,_s.set(.62,1,.62))}
const camPos=new THREE.Vector3(),camLook=new THREE.Vector3(),curLook=new THREE.Vector3(0,1,9);
function camUpdate(dt){const portrait=camera.aspect<.85;let fov;ZNF.value=(state==='play'||state==='pause')&&cam!=='fps'?1:0;
  const show=!INGAME.includes(state);
  if(state==='cut'){fov=portrait?64:50}
  else if(show){menuA+=dt*(state==='shop'||state==='look'?.45:.15);const sh=state==='shop'||state==='look',R=sh?(portrait?7.6:5.2):state==='over'?6:8,Hh=sh?2.4:3.4;
    camPos.set(P.x+Math.sin(menuA)*R,Hh,P.z+Math.cos(menuA)*R);camLook.set(P.x,sh?(portrait?-1:(state==='look'?-.2:.9)):1.1,P.z);if(state==='look'){camPos.y=1.9}fov=portrait?62:(sh?42:48);
    const k=1-Math.exp(-dt*3);camera.position.lerp(camPos,k);curLook.lerp(camLook,k)}
  else if(cam==='fps'){fov=portrait?80:70;const bob=Math.sin(P.walk*2)*.05*P.mag2,cp=Math.cos(P.pitch);camera.position.set(P.x,EYE+bob,P.z);curLook.set(P.x+Math.sin(P.cy)*cp*10,EYE+bob+Math.sin(P.pitch)*10,P.z+Math.cos(P.cy)*cp*10)}
  else if(cam==='tps'){fov=portrait?72:60;const fx=Math.sin(P.cy),fz=Math.cos(P.cy),D=portrait?6.2:5.4,pc=Math.cos(P.pitch*.6);
    camPos.set(P.x-fx*D*pc,Math.max(.8,2.8-Math.sin(P.pitch)*2.6),P.z-fz*D*pc);camLook.set(P.x+fx*3,1.3+Math.sin(P.pitch)*3.5,P.z+fz*3);
    const k=1-Math.exp(-dt*10);camera.position.lerp(camPos,k);curLook.lerp(camLook,k)}
  else{fov=portrait?60:50;camPos.set(P.x,portrait?30:20,P.z+(portrait?17:15));camLook.set(P.x,.6,P.z-1);const k=1-Math.exp(-dt*5);camera.position.lerp(camPos,k);curLook.lerp(camLook,k)}
  if(Math.abs(camera.fov-fov)>.05){camera.fov+=(fov-camera.fov)*Math.min(1,dt*6);camera.updateProjectionMatrix()}
  if(shake>0&&!calm){const k=cam==='fps'&&!show?.35:.6;camera.position.x+=(Math.random()-.5)*shake*k;camera.position.y+=(Math.random()-.5)*shake*k*.7}
  shake=Math.max(0,shake-dt*1.6);camera.lookAt(curLook);sky.position.copy(camera.position);stars.position.copy(camera.position)}
function vmUpdate(){if(!vm)return;const sh=cam==='fps'&&INGAME.includes(state);vm.root.visible=sh;if(!sh)return;
  vm.root.position.copy(camera.position);vm.root.quaternion.copy(camera.quaternion);
  const bob=Math.sin(P.walk*2)*.02*P.mag2,sw=Math.cos(P.walk)*.025*P.mag2,th=Math.max(0,P.throwT)/.28;
  vm.arm.position.set(.33+sw,-.34+bob,-.42-th*.18);vm.arm.rotation.set(-.08+th*.55,.12,0);vm.book.visible=th<.35&&P.ammo>0}
function syncPools(){syncEnemyFx();for(const k in ZP)for(const p of ZP[k])p.sync();blobPool.sync();jetPool.sync();xpPool.sync();ammoPool.sync();coverPool.sync();pagePool.sync(coverPool.items);if(snowPool)snowPool.sync();debPool.sync();prtPool.sync()}

/* ===== HUD ===== */
let hudKey='',bankShown=-1,hudOn=null;const rc=$('radar'),rx=rc.getContext('2d');let radarF=0;
function hud(){if(SV.c!==bankShown){bankShown=SV.c;$('jet').textContent=SV.c;$('bankM').textContent=t('jetons',SV.c);$('shopBank').textContent=t('jetons',SV.c)}
  const inPlay=INGAME.includes(state);
  if(hudOn!==inPlay){hudOn=inPlay;$('hud').style.display=inPlay?'grid':'none';$('xpbar').style.display=$('jidle').style.display=inPlay?'block':'none';$('power').style.display=inPlay?'grid':'none';$('fire').style.display=inPlay&&SV.fire!=='auto'?'grid':'none';wrap.classList.toggle('autofire',SV.fire==='auto')}
  $('cross').style.display=inPlay&&cam==='fps'?'block':'none';$('jidle').style.opacity=joy.id===null&&cam!=='fps'?1:0;
  if(!inPlay)return;$('cross').classList.toggle('lock',!!(P.tgt&&P.tgt.D));
  const alive=Z.reduce((n,q)=>n+(q.dead?0:1),0),cShow=combo>=3&&time-lastKill<2.5;
  const key=[Math.ceil(waveT*2),Math.ceil(modeT),bossKills,P.hp,P.max,wave,alive+toSpawn,P.lvl,Math.round(P.xp/P.need*60),bossRef?Math.ceil(bossRef.hp):-1,Math.round(P.pw*40),cShow?combo:0,P.ult,P.ammo,P.cap,P.buffT>0,lang].join('|');if(key===hudKey)return;hudKey=key;
  $('hearts').textContent='♥'.repeat(Math.max(0,P.hp))+'♡'.repeat(Math.max(0,P.max-Math.max(0,P.hp)));
  $('wave').textContent=mode==='efe'&&EFE?t('efeHud',wave,EFE.hp):mode==='daily'||mode==='quiz'||mode==='yurt'?t('wave',wave)+(mode==='daily'?' / 8':''):mode==='time'?'⏱ '+Math.floor(modeT/60)+':'+String(Math.floor(modeT%60)).padStart(2,'0'):mode==='boss'?t('bossCnt',bossKills):t('wave',wave)+(mode==='story'&&!endless?' / 10':'');$('wfill').style.width=(mode==='time'?100*modeT/180:bossRef||bossPending>=0||breatherT>=0?100:Math.max(0,100*waveT/waveDur))+'%';$('lvl').textContent=t('lvl',P.lvl);$('xpf').style.width=(100*P.xp/P.need)+'%';
  const pw=$('power');pw.style.setProperty('--p',Math.round(P.pw*100));pw.classList.toggle('ready',P.pw>=1);$('pwL').textContent=tu(P.ult,1);
  $('ammoN').textContent=P.buffT>0?'∞':P.ammo;$('ammoC').textContent='/'+P.cap+' '+t('books');$('fire').classList.toggle('low',P.ammo<=3&&P.buffT<=0);
  const cb=$('combo');if(cShow){cb.style.display='block';cb.textContent=t('combo',combo,nf(comboMult()))}else cb.style.display='none';
  const bb=$('bossbar');if(bossRef&&!bossRef.dead){bb.style.display='block';$('bossfill').style.width=(100*Math.max(0,bossRef.hp)/bossRef.max)+'%'}else bb.style.display='none'}
function drawRadar(){const W=rc.width,R=W/2,sc=R/24;rx.clearRect(0,0,W,W);rx.save();rx.translate(R,R);
  rx.beginPath();rx.arc(0,0,R-3,0,7);rx.fillStyle='rgba(14,23,18,.7)';rx.fill();rx.lineWidth=4;rx.strokeStyle='rgba(255,255,255,.4)';rx.stroke();rx.clip();
  rx.strokeStyle='rgba(255,255,255,.12)';rx.lineWidth=2;rx.beginPath();rx.arc(0,0,R*.5,0,7);rx.stroke();
  const top=cam==='top',fx=Math.sin(P.cy),fz=Math.cos(P.cy),rxv=-Math.cos(P.cy),rzv=Math.sin(P.cy);
  const pr=(x,z)=>{const dx=x-P.x,dz=z-P.z;return top?[dx*sc,dz*sc]:[(dx*rxv+dz*rzv)*sc,-(dx*fx+dz*fz)*sc]};
  for(const b of BR){const p=pr(b.x,b.z);const s=b.type==='raf'||b.type==='altin'?10:5;rx.fillStyle=b.type==='kitap'?'#5ea8ff':'#ffd23c';rx.fillRect(p[0]-s/2,p[1]-s/2,s,s)}
  for(const q of Z){if(q.dead)continue;const p=pr(q.x,q.z);rx.fillStyle=q.type==='boss'?'#c86bff':q.type==='kurt'?'#ff9a3c':'#ff4d4d';rx.beginPath();rx.arc(p[0],p[1],q.type==='boss'?10:5,0,7);rx.fill()}
  rx.restore();rx.save();rx.translate(R,R);if(top)rx.rotate(Math.atan2(Math.sin(P.face),-Math.cos(P.face))+Math.PI);else rx.rotate(-angDiff(P.face,P.cy));
  rx.fillStyle='#fff';rx.beginPath();rx.moveTo(0,-12);rx.lineTo(8,8);rx.lineTo(-8,8);rx.closePath();rx.fill();rx.restore()}
function updDmg(dt){const W=wrap.clientWidth,H=wrap.clientHeight;for(let i=DN.length-1;i>=0;i--){const d=DN[i];d.t+=dt;if(d.t>.9){d.el.remove();DN.splice(i,1);continue}
  _v2.set(d.x,d.y+d.t*1.2,d.z).project(camera);if(_v2.z>1){d.el.style.opacity=0;continue}
  d.el.style.transform='translate('+((_v2.x*.5+.5)*W).toFixed(1)+'px,'+((-_v2.y*.5+.5)*H).toFixed(1)+'px) translate(-50%,-50%) scale('+(d.t<.12?.6+d.t*3.3:1)+')';d.el.style.opacity=d.t>.6?(.9-d.t)/.3:1}}

/* ===== upgrades ===== */
const UPS=[
 {id:'rate',b:'HIZ',c:'#ffd23c',max:6,d:()=>tup('rate',1,nf(1/P.rate),nf(1/(P.rate*.82))),f:()=>{P.rate*=.82}},
 {id:'multi',b:'+1',c:'#ff7a3c',max:4,d:()=>tup('multi',1,P.multi,P.multi+1),f:()=>{P.multi++}},
 {id:'bag',b:'ÇNT',c:'#8a5a2b',max:5,d:()=>tup('bag',1,P.cap,P.cap+6),f:()=>{P.cap+=6;P.ammo+=6}},
 {id:'pierce',b:'DEL',c:'#4d96ff',max:4,d:()=>tup('pierce',1,P.pierce+1,P.pierce+2),f:()=>{P.pierce++}},
 {id:'dmg',b:'GÜÇ',c:'#e84a5f',max:5,d:()=>tup('dmg',1,P.dmg,P.dmg+1),f:()=>{P.dmg++}},
 {id:'speed',b:'KOŞ',c:'#52d273',max:5,d:()=>tup('speed',1,Math.round(P.speed/6.2*100),Math.round(P.speed*1.12/6.2*100)),f:()=>{P.speed*=1.12}},
 {id:'hp',b:'CAN',c:'#ff8fb1',max:4,no:()=>RD.hearts===1,d:()=>tup('hp',1,P.max,P.max+1),f:()=>{P.max++;P.hp=P.max}},
 {id:'range',b:'MNZ',c:'#b9a7ff',max:4,d:()=>tup('range',1,P.range,P.range+3),f:()=>{P.range+=3}},
 {id:'mag',b:'MIK',c:'#5ee7ff',max:4,d:()=>tup('mag',1,nf(P.mag),nf(P.mag+1.4)),f:()=>{P.mag+=1.4}},
 {id:'crit',b:'×2',c:'#ff5d8f',max:4,d:()=>tup('crit',1,Math.round(P.crit*100),Math.round(P.crit*100+10)),f:()=>{P.crit+=.1}},
 {id:'ult',b:'ULT',c:'#2ec4b6',max:4,d:()=>{const c=ULTS[P.ult].cd*P.pcdMul;return tup('ult',1,nf(c),nf(c*.85))},f:()=>{P.pcdMul*=.85}}];

/* ===== flow & menus ===== */
function inputReset(){for(const k in K)K[k]=0;fireHeld=false;tapQ=0;if(joy.id!==null||joy.x||joy.y)joyEnd();if(look.id!==null)lookEnd()}
function show(id){inputReset();$(id).classList.add('on')}
function hide(id){$(id).classList.remove('on')}
const OVS=['quizOv','lookOv','menu','shopOv','lvOv','pauseOv','overOv','ultOv','nameOv','diffOv','setOv','chOv','misOv','clrOv','admOv'];
function hideAll(){inputReset();OVS.forEach(hide)}
function joyEnd(){joy.id=null;joy.x=joy.y=0;$('jb').style.display='none'}
function lookEnd(){look.id=null;fireHeld=false;$('fire').classList.remove('on')}
function upCard(id,badge,col,title,desc,foot,cls){return '<button class="up'+(cls||'')+'" type="button" data-id="'+id+'"><b class="ic" style="background:'+col+'">'+badge+'</b><strong>'+title+'</strong><small>'+desc+'</small>'+(foot?'<span class="lv">'+foot+'</span>':'')+'</button>'}
function showLevelUp(){state='level';joyEnd();lookEnd();sfx('lvl');
  const pool=UPS.filter(u=>(P.ups[u.id]||0)<u.max&&!(u.no&&u.no())).sort(()=>Math.random()-.5).slice(0,3);
  $('lvT').textContent=t('lvT',P.lvl-lvPending+1);$('ups').innerHTML=pool.map(u=>upCard(u.id,u.b,u.c,tup(u.id,0),u.d(),t('lvN',(P.ups[u.id]||0)+1))).join('');show('lvOv')}
function resumeOrNext(){if(lvPending>0)showLevelUp();else if(swapPending&&swapT<=0)showUltPick(true);else{hideAll();state='play'}}
$('ups').addEventListener('click',e=>{const b=e.target.closest('.up');if(!b||state!=='level')return;const u=UPS.find(x=>x.id===b.dataset.id);u.f();P.ups[u.id]=(P.ups[u.id]||0)+1;lvPending--;sfx('pick');hudKey='';hide('lvOv');resumeOrNext()});
let ultSwap=false;
function showUltPick(swap){ultSwap=swap;state='ult';joyEnd();lookEnd();const cd=costumeDef(costume),cur=swap?P.ult:(SV.u[costume]||cd.u[0]);
  $('ultT').textContent=t(swap?'ultSwap':'ultPick');$('ultP').textContent=swap?t('ultSwapP'):t('ultPickP',t('c_'+cd.id));
  $('ults').innerHTML=cd.u.map(id=>upCard(id,tu(id,1).slice(0,3).toLocaleUpperCase(LOC[lang]),cd.col,tu(id,0),tu(id,2),t('ultCd',ULTS[id].cd),id===cur?' cur':'')).join('');
  $('ultKeep').style.display=swap?'inline-flex':'none';show('ultOv')}
function pickUlt(id){SV.u[costume]=id;save();if(ultSwap){if(id!==P.ult){P.ult=id;P.pw=1;clearUltFx()}swapPending=false;hide('ultOv');resumeOrNext()}else{hide('ultOv');if(ultMenu){ultMenu=false;enterMenu()}else startRun(id)}}
$('ults').addEventListener('click',e=>{const b=e.target.closest('.up');if(b&&state==='ult')pickUlt(b.dataset.id)});
$('ultKeep').addEventListener('click',()=>{swapPending=false;hide('ultOv');resumeOrNext()});
function clearEntities(){for(const q of Z)removeZ(q);Z=[];for(const b of BOOKS)bookRm(b);BOOKS=[];for(const b of BR)scene.remove(b.m);BR=[];for(const u of U)killPick(u);U=[];
  for(const p of DEB)debPool.remove(p);DEB=[];for(const p of PRT)prtPool.remove(p);PRT=[];clearEnemyFx();bossRef=null;bossPending=-1;shadowDirty=true;if(P)clearUltFx()}
let hintT=0;
function setHint(){const h=$('hint'),auto=SV.fire==='auto';let s;
  if(touch)s=[t('hMoveT'),auto?t('hAuto'):t('hFireT'),cam==='tps'?t('hLookT'):cam==='fps'?t('hFps'):''].filter(Boolean).join(' · ');
  else s=[t('hMoveK'),auto?t('hAuto'):t('hFireK'),cam==='fps'?t('hFpsK'):t('hLookK')].join(' · ');
  h.textContent=s;h.style.display='block';h.style.opacity=1;clearTimeout(hintT);hintT=setTimeout(()=>{h.style.opacity=0},7000)}
function enterMenu(){efeClean();clearEntities();RD=DIFFS[SV.diff]||DIFFS.orta;setPlayer(newPlayer());wave=1;
  for(const d of [['ogr',-3.2,13.6],['prof',3.4,14.6],['spor',.4,16.6]]){const q=spawnZombie(d[0],d[1],d[2]);if(q){q.rise=1;zMat(q,0,0,0,1)}}
  for(let i=0;i<10;i++)spawnBreakable(randBrType());spawnBreakable('raf');
  for(const p of PRT)prtPool.remove(p);PRT=[];wave=0;hideAll();
  if(!SV.name){state='name';$('nameI').value='';show('nameOv');return}
  if(!SV.diff){showDiff();return}
  state='menu';show('menu');$('hint').style.display='none';$('combo').style.display='none';$('bossbar').style.display='none';
  $('hello').textContent=t('hello',SV.name);$('ultM').textContent=t('ultChip',tu(curUlt(),0));$('nameB').textContent=t('nameB',SV.name);$('diffM').textContent=t('d'+SV.diff);
  $('bestM').textContent=SV.b?t('best',nf(SV.b,0)):'';
  if(!chAvail(SV.cs)){SV.cs=chMax();save()}dailyLogin();if(curMap!==SV.cs){buildWorld(SV.cs);enterMenu();return}
  $('chBs').textContent=t('chN',SV.cs);$('chBn').textContent=chName(SV.cs);$('chBd').textContent=(SV.diff==='ekstra'?t('chProgX',chMax()):t('chProg',Math.min(5,(SV.ch||1)-1)))+' ▸';$('chB').style.setProperty('--cc',CHC[SV.cs-1]);
  checkMis();const rdy=MIS.some(misReady);$('misB').textContent=t('misT')+(rdy?' •':'');$('misB').classList.toggle('hot',rdy)}
let diffReturn='menu';
function showDiff(ret){diffReturn=ret||'menu';state='diff';hideAll();
  $('diffs').innerHTML=['kolay','orta','zor','ekstra'].map(k=>upCard(k,['♥♥♥♥','♥♥♥','♥♥♥','♥'][['kolay','orta','zor','ekstra'].indexOf(k)],{kolay:'#52d273',orta:'#ffd23c',zor:'#ff7a3c',ekstra:'#e84a5f'}[k],t('d'+k),t('dd'+k),'',SV.diff===k?' cur':'')).join('');show('diffOv')}
$('diffs').addEventListener('click',e=>{const b=e.target.closest('.up');if(!b)return;SV.diff=b.dataset.id;save();sfx('pick');enterMenu()});
function begin(){audioInit();hideAll();syncCostume();if(!chAvail(SV.cs))SV.cs=chMax();if(curMap!==SV.cs)buildWorld(SV.cs);
  if(!pendingMode&&SV.cs===1&&!SV.seen.s0){playScene('s0',()=>{setPlayer(newPlayer());startRun(curUlt())});return}startRun(curUlt())}
function curUlt(){const cd=costumeDef(costume);return cd.u.includes(SV.u[costume])?SV.u[costume]:cd.u[0]}
let ultMenu=false;
function startRun(ult){clearEntities();mode=pendingMode||'story';pendingMode='';endless=false;clearT=-1;bossKills=0;timeUp=false;modeT=180;const cm=mode==='story'?(curMap===6?1.15:1+(curMap-1)*.1):1;RD=Object.assign({},DIFFS[SV.diff]||DIFFS.orta);RD.cnt*=cm;RD.hp*=cm;setPlayer(newPlayer());P.ult=ult;wave=Math.max(0,(admWave|0)-1);emptyHint=0;admWave=0;score=0;kills=0;brk=0;combo=0;lvPending=0;swapPending=false;breatherT=-1;toSpawn=0;brT=4;hudKey='';hudOn=null;newUnlock=false;state='play';modeStart();
  refillBreakables();startWave();setHint()}
function gameOver(){state='over';P.dead=!timeUp;clearUltFx();joyEnd();lookEnd();if(score>SV.b)SV.b=score;const ex=SV.diff==='ekstra'&&mode==='story';if(ex){SV.xp=1;SV.cs=1}
  if(mode==='story'&&wave>(SV.bw[curMap]||0))SV.bw[curMap]=wave;if(mode==='yurt'&&wave>(SV.by||0))SV.by=wave;if(mode==='quiz'&&quizRight>(SV.bq||0))SV.bq=quizRight;let rec=false;if(mode==='time'&&kills>SV.bt){SV.bt=kills;rec=true}if(mode==='boss'&&bossKills>SV.bb){SV.bb=bossKills;rec=true}save();menuA=Math.atan2(camera.position.x-P.x,camera.position.z-P.z);
  const st=(v,l)=>'<div><b>'+nf(v,0)+'</b><span>'+l+'</span></div>';
  $('overT').textContent=efeLost?t('efeLost'):timeUp?t('timeUp'):t('overT',SV.name);modeOver();$('stats').innerHTML=mode==='time'?st(kills,t('stKills'))+st(SV.bt,t('stBest'))+st(score,t('stScore')):mode==='boss'?st(bossKills,t('stBoss'))+st(SV.bb,t('stBest'))+st(wave,t('stWave')):st(score,t('stScore'))+st(wave,t('stWave'))+st(kills,t('stKills'))+st(brk,t('stBrk'));
  $('earn').textContent=t('overEarn',P.jetRun,SV.c)+((mode==='story'?score>=SV.b&&score>0:rec)?t('rec'):'');
  $('overX').textContent=ex?t('overX'):newUnlock?t('unlockMez'):'';$('overX').style.display=ex||newUnlock?'block':'none';$('chDiff').style.display=ex?'inline-flex':'none';
  $('combo').style.display='none';$('tint').className='';setTimeout(()=>{if(state==='over')show('overOv')},900)}
function pause(){if(state!=='play')return;state='pause';joyEnd();lookEnd();
  const st=(v,l)=>'<div><b>'+nf(v,0)+'</b><span>'+l+'</span></div>';
  $('pStats').innerHTML=st(score,t('stScore'))+st(P.jetRun,t('stJet'))+st(P.lvl,t('stLvl'));$('pUlt').textContent=t('pUlt',tu(P.ult,0));
  const ups=UPS.filter(u=>P.ups[u.id]);$('pUps').innerHTML=ups.length?ups.map(u=>'<span>'+tup(u.id,0)+' '+P.ups[u.id]+'</span>').join(''):'<span>'+t('pNone')+'</span>';show('pauseOv')}
/* settings */
let setReturn='menu';
function openSettings(from){setReturn=from;state=from==='pause'?'set':'mset';hideAll();renderSettings();show('setOv')}
function seg(k,opts,cur,dis){return opts.map(o=>'<button type="button" data-k="'+k+'" data-v="'+o[0]+'" aria-pressed="'+(o[0]===cur)+'"'+(dis?' disabled':'')+'>'+o[1]+'</button>').join('')}
function renderSettings(){applyLang();const inRun=setReturn==='pause';
  $('sLang').innerHTML=seg('lang',[['tr','Türkçe'],['en','English'],['fr','Français']],lang);
  $('sDiff').innerHTML=seg('diff',['kolay','orta','zor','ekstra'].map(k=>[k,t('d'+k)]),SV.diff,inRun);$('sDiffN').textContent=inRun?t('lockDiff'):t('dd'+SV.diff);
  $('sFire').innerHTML=seg('fire',[['hold',t('fireHold')],['auto',t('fireAuto')]],SV.fire);
  $('sCam').innerHTML=seg('cam',CAMS.map(c=>[c,t('cam'+c)]),cam);
  $('sSnd').innerHTML=seg('snd',[['1',t('on')],['0',t('off')]],SV.snd?'1':'0');$('sDog').innerHTML=seg('dog',[['1',t('on')],['0',t('off')]],SV.dog!==false?'1':'0');$('sGq').innerHTML=seg('gq',GQL.map(k=>[k,t('gq_'+k)]),gqk());const v=vol();for(const k of ['m','mu','fx']){$('vol_'+k).value=v[k];$('volv_'+k).textContent=v[k]+'%'}}
let volTickT=0;$('setOv').addEventListener('input',e=>{const el=e.target;if(!el.id||!el.id.startsWith('vol_'))return;const k=el.id.slice(4);SV.vol=Object.assign(vol(),{[k]:+el.value});$('volv_'+k).textContent=el.value+'%';audioInit();applyVol();const n=performance.now();if(k!=='mu'&&n-volTickT>120){volTickT=n;sfx('shoot')}});
$('setOv').addEventListener('change',e=>{if(e.target.id&&e.target.id.startsWith('vol_'))save()});
$('setOv').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b||b.disabled)return;const k=b.dataset.k,v=b.dataset.v;
  if(k==='gq'){GQK=SV.gq=v;gfxApplyAll()}else if(k==='dog'){SV.dog=v==='1'}else if(k==='lang'){lang=SV.lang=v}else if(k==='diff'){SV.diff=v}else if(k==='fire'){SV.fire=v;hudOn=null}else if(k==='cam'){cam=SV.cam=v;if(P)P.cy=P.face;hudOn=null}else if(k==='snd'){SV.snd=v==='1';audioInit();applyVol()}
  save();hudKey='';renderSettings();sfx('tick')});
$('admB').addEventListener('click',()=>openAdm());
$('setBack').addEventListener('click',()=>{hide('setOv');if(setReturn==='pause'){state='pause';pause2()}else enterMenu()});
function pause2(){state='play';pause()}
/* shop */
let preview=SV.s;
let prevPal='';const PALP=12;
function palOwned(id,p){return !p||SV.po.includes(id+':'+p)}
function renderShop(){$('cards').innerHTML=COSTUMES.map(c=>{const own=ownedOrFree(c),lock=isLocked(c),pp=preview===c.id?prevPal:(SV.pal[c.id]||''),eq=SV.s===c.id&&(SV.pal[c.id]||'')===pp,needPal=own&&!palOwned(c.id,pp);
  const pals=c.pal?'<div class="pals">'+[['',null]].concat(c.pal).map(p=>{const m=p[1],col=m?'#'+new THREE.Color(m[Object.keys(m)[0]]).getHexString():c.col;return '<button type="button" class="pl'+(pp===p[0]?' on':'')+(palOwned(c.id,p[0])?'':' lk')+'" data-pal="'+p[0]+'" style="background:'+col+'" aria-label="'+t('color')+'"></button>'}).join('')+'</div>':'';
  const act=needPal?'<button class="sb buy" type="button" data-act="pal"'+(SV.c<PALP?' disabled':'')+'><i class="coin"></i>'+PALP+' · '+t('buyColor')+'</button>':eq?'<span class="worn">'+t('worn')+'</span>':lock?'<span class="lockt">'+(c.locked?t('locked'):c.req>=6?t('lockStory'):t('lockCh',c.req-1))+'</span>':own?'<button class="sb" type="button" data-act="wear">'+t('wear')+'</button>':'<button class="sb buy" type="button" data-act="buy"'+(SV.c<c.price?' disabled':'')+'><i class="coin"></i>'+c.price+'</button>';
  return '<div class="cc'+(preview===c.id?' sel':'')+(lock?' lk':'')+'" role="button" tabindex="0" data-id="'+c.id+'"><div class="sw" style="background:'+c.col+';box-shadow:inset -12px -12px 0 '+c.col2+'"></div><strong>'+t('c_'+c.id)+'</strong><span class="pw">'+t('ults')+'</span><ul>'+c.u.map(id=>'<li>'+tu(id,0)+'</li>').join('')+'</ul>'+pals+act+'</div>'}).join('')}
function openShop(){if(state==='over')enterMenu();state='shop';hideAll();preview=SV.s;prevPal=SV.pal[SV.s]||'';syncCostume();renderShop();show('shopOv');
  const i=COSTUMES.findIndex(c=>c.id===preview);const el=$('cards').children[i];if(el)el.scrollIntoView({inline:'center',block:'nearest'})}
function closeShop(){hide('shopOv');syncCostume();preview=SV.s;prevPal=SV.pal[SV.s]||'';enterMenu()}
$('cards').addEventListener('click',e=>{const btn=e.target.closest('button[data-act]'),card=e.target.closest('.cc');if(!card)return;const id=card.dataset.id,c=costumeDef(id);
  const pl=e.target.closest('[data-pal]');if(pl){preview=id;prevPal=pl.dataset.pal;setCostume(id,prevPal);sfx('tick');renderShop();return}
  if(btn){const a=btn.dataset.act;if(a==='buy'){if(SV.c<c.price||isLocked(c))return;SV.c-=c.price;SV.o.push(id);SV.s=id;if(palOwned(id,prevPal))SV.pal[id]=prevPal;save();audioInit();sfx('coin');flashEl('flash',.25)}
    else if(a==='pal'){if(SV.c<PALP)return;SV.c-=PALP;SV.po.push(id+':'+prevPal);SV.pal[id]=prevPal;SV.s=id;save();audioInit();sfx('coin');flashEl('flash',.25)}
    else{SV.s=id;SV.pal[id]=prevPal;save();sfx('pick')}renderShop();return}
  if(preview!==id){preview=id;prevPal=SV.pal[id]||'';setCostume(id,prevPal)}renderShop()});
$('cards').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('cc'))e.target.click()});
$('cards').addEventListener('wheel',e=>{const c=$('cards');if(c.scrollWidth<=c.clientWidth)return;if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){c.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$('cPrev').addEventListener('click',()=>$('cards').scrollBy({left:-260,behavior:calm?'auto':'smooth'}));$('cNext').addEventListener('click',()=>$('cards').scrollBy({left:260,behavior:calm?'auto':'smooth'}));
$('nameF').addEventListener('submit',e=>{e.preventDefault();const v=$('nameI').value.replace(/\s+/g,' ').trim().slice(0,14);const first=!SV.look||SV.look.done===undefined;SV.name=v||t('defName');save();audioInit();if(first)openLook();else enterMenu()});
$('nameB').addEventListener('click',()=>{state='name';hideAll();$('nameI').value=SV.name;show('nameOv')});
$('start').addEventListener('click',begin);$('ultM').addEventListener('click',()=>{syncCostume();ultMenu=true;hideAll();showUltPick(false)});$('again').addEventListener('click',()=>{pendingMode=mode==='story'?'':mode;begin()});
$('shopB').addEventListener('click',openShop);$('shop2').addEventListener('click',openShop);$('shopX').addEventListener('click',closeShop);
$('setB').addEventListener('click',()=>openSettings('menu'));$('diffM').addEventListener('click',()=>showDiff());$('setP').addEventListener('click',()=>openSettings('pause'));$('chDiff').addEventListener('click',()=>{enterMenu();showDiff()});
$('resume').addEventListener('click',()=>{hide('pauseOv');state='play'});$('quit').addEventListener('click',()=>{if(score>SV.b){SV.b=score;save()}enterMenu()});
$('pauseB').addEventListener('click',pause);$('power').addEventListener('click',usePower);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function cycleCam(){cam=CAMS[(CAMS.indexOf(cam)+1)%3];SV.cam=cam;save();joyEnd();lookEnd();P.cy=P.face;hudOn=null;setHint()}

/* ===== input ===== */
const KM={KeyA:'l',KeyD:'r',KeyW:'u',KeyS:'d',ArrowUp:'u',ArrowDown:'d',ArrowLeft:'tl',ArrowRight:'tr',KeyQ:'tl',KeyE:'tr'};
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;const k=KM[e.code];if(k&&state==='play'){K[k]=1;if(state==='play')e.preventDefault()}
  if(e.code==='KeyJ'||e.code==='KeyF')K.fire=1;
  if(state!=='play')return;if(e.code==='Space'){e.preventDefault();usePower()}if(e.code==='KeyC')cycleCam();if(e.code==='KeyP'||e.code==='Escape')pause()});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)K[k]=0;if(e.code==='KeyJ'||e.code==='KeyF')K.fire=0});
addEventListener('blur',inputReset);wrap.addEventListener('contextmenu',e=>{if(INGAME.includes(state))e.preventDefault()});addEventListener('contextmenu',e=>{if(!wrap.contains(e.target)||state!=='play')inputReset()});document.addEventListener('visibilitychange',()=>{if(document.hidden)inputReset()});addEventListener('pointerup',e=>{if(e.pointerId===joy.id)joyEnd();if(e.pointerId===look.id)lookEnd();if(e.pointerId===mouseFire){mouseFire=null;fireHeld=false}});
const fireB=$('fire');let fireId=null;
fireB.addEventListener('pointerdown',e=>{e.preventDefault();if(state!=='play')return;fireId=e.pointerId;fireHeld=true;tapQ=.35;fireB.classList.add('on');audioInit();try{fireB.setPointerCapture(e.pointerId)}catch(err){}});
const fireEnd=e=>{if(e.pointerId!==fireId)return;fireId=null;fireHeld=false;fireB.classList.remove('on')};
fireB.addEventListener('pointerup',fireEnd);fireB.addEventListener('pointercancel',fireEnd);fireB.addEventListener('contextmenu',e=>e.preventDefault());
const pad=$('pad'),jb=$('jb'),jk=$('jk');let mouseFire=null;
pad.addEventListener('contextmenu',e=>e.preventDefault());
pad.addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();const r=wrap.getBoundingClientRect(),lx=e.clientX-r.left,mouse=e.pointerType==='mouse';
  if(mouse){const lookOnly=e.button===2||e.button===1;if(!lookOnly){mouseFire=e.pointerId;if(SV.fire!=='auto'){fireHeld=true;tapQ=.35}}if(cam!=='top'){look.id=e.pointerId;look.lx=e.clientX;look.ly=e.clientY;look.t=performance.now();look.mv=0}try{pad.setPointerCapture(e.pointerId)}catch(err){}return}
  const lookSide=cam==='fps'?lx>r.width*.45:cam==='tps'?lx>r.width*.5:false;
  if(lookSide){if(look.id!==null)return;look.id=e.pointerId;look.lx=e.clientX;look.ly=e.clientY;look.t=performance.now();look.mv=0}
  else{if(joy.id!==null)return;joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;joy.x=joy.y=0;jb.style.left=lx+'px';jb.style.top=(e.clientY-r.top)+'px';jb.style.display='block';jk.style.transform='translate(-50%,-50%)'}
  try{pad.setPointerCapture(e.pointerId)}catch(err){}});
pad.addEventListener('pointermove',e=>{
  if(e.pointerId===look.id){const dx=e.clientX-look.lx,dy=e.clientY-look.ly;look.lx=e.clientX;look.ly=e.clientY;look.mv+=Math.abs(dx)+Math.abs(dy);if(look.mv>6)lastLook=time;const k=e.pointerType==='mouse'?.0042:.0068;P.cy-=dx*k;P.pitch=Math.max(-.7,Math.min(.55,P.pitch-dy*k*(cam==='tps'?.6:1)));return}
  if(e.pointerId!==joy.id)return;let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;const d=Math.hypot(dx,dy),m=56;if(d>m){dx*=m/d;dy*=m/d}
  joy.x=dx/m;joy.y=dy/m;jk.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))'});
function ptrEnd(e){if(e.pointerId===mouseFire){mouseFire=null;fireHeld=false}if(e.pointerId===look.id){if(e.type==='pointerup'&&e.pointerType!=='mouse'&&look.mv<12&&performance.now()-look.t<320&&state==='play'&&P.mcd<=0&&SV.fire!=='auto'){P.mcd=.22;tryShoot()}look.id=null}if(e.pointerId===joy.id)joyEnd()}
pad.addEventListener('pointerup',ptrEnd);pad.addEventListener('pointercancel',ptrEnd);

/* ===== loop ===== */
let lastT=performance.now(),shadowPhase=-9,shadowTimer=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,Math.max(0,(now-lastT)/1000));lastT=now;time+=dt;
  try{musTick()}catch(e){}
  try{treeUpdate(state==='play'&&hitStop>0?dt*.12:dt)}catch(e){}
  try{snowUpdate(dt);dogVis()}catch(e){}
  if(state==='play'){let gd=dt;if(hitStop>0){hitStop-=dt;if(!calm)gd*=.12}update(gd)}if(state==='cut')cutUpdate(dt);
  ambient(dt);try{yurtLights()}catch(e){}animPlayer();camUpdate(dt);vmUpdate();syncPools();hud();updDmg(dt);
  if(state==='play'&&++radarF%3===0)drawRadar();
  shadowTimer-=dt;if((shadowDirty||Math.abs(phase-shadowPhase)>.03)&&shadowTimer<=0){renderer.shadowMap.needsUpdate=true;shadowDirty=false;shadowPhase=phase;shadowTimer=.25}
  try{gfxFrame(dt)}catch(e){}
  gfxRender()}

/* ===== boot ===== */
applyLang();
const fontWait=document.fonts&&document.fonts.load?document.fonts.load('800 40px Rubik').catch(()=>{}):Promise.resolve();
Promise.race([fontWait,new Promise(r=>setTimeout(r,1800))]).then(()=>{
  gfxApply();buildWorld(SV.cs);buildModels();RD=DIFFS[SV.diff]||DIFFS.orta;setPlayer(newPlayer());setCostume(SV.s);enterMenu();
  $('start').disabled=false;$('start').textContent=t('start');
  if(location.hash==='#debug')window.KZG={spawnB:(i,x,z)=>{const q=spawnZombie('boss',x,z,i);if(q){q.bk=i+1;q.rise=1}return !!q},pose:()=>armReport(),get K(){return K},get joy(){return joy},get R(){return renderer},get DOG(){return DOG},get rig(){return rig},gq:k=>{GQK=k;SV.gq=k;gfxApplyAll()},get P(){return P},get st(){return state},get Z(){return Z},get BR(){return BR},wave:w=>{wave=w-1;toSpawn=0;for(const q of Z)if(!q.dead)killZ(q)},ult:id=>{P.ult=id;P.pw=1;usePower()},cam:c=>{cam=c},lv:()=>addXP(P.need),brk:()=>{for(const b of BR.slice())breakObj(b,0,0)},cost:id=>{if(!SV.o.includes(id))SV.o.push(id);SV.s=id;setCostume(id)},kill:()=>{for(const q of Z)if(!q.dead)killZ(q)},jet:n=>{SV.c=n},ph:p=>{phase=p},spawn:(ty,x,z)=>{const q=spawnZombie(ty,x,z);if(q)q.rise=1;return !!q},freeze:()=>{for(const q of Z)q.stun=99},fire:v=>{fireHeld=v},xw:n=>{SV.xw=n},wt:v=>{waveT=v},get wv(){return [wave,waveT,toSpawn]},get tg(){return P.tgt?(P.tgt.D?'z':'b'):null},scene:id=>playScene(id,()=>enterMenu()),get cut(){return CUT?CUT.i:-1},tap:()=>cutTap(),ch:n=>{SV.ch=Math.max(SV.ch,n);selectChapter(n);enterMenu()},clear:()=>{clearT=.01},setMode:m=>{pendingMode=m},sim:o=>runSim(o),get efe(){return EFE?[EFE.hp,EFE.x,EFE.z]:null},get dog(){return DOG?[DOG.x,DOG.z]:null},get bd(){return SV.bd||{}},quizAns:ok=>{const b=[...$('qA').children].find(c=>(c.dataset.v===QCUR.right)===ok);b&&b.click()},step:n=>{for(let i=0;i<n&&state==='play';i++){time+=1/30;update(1/30);treeUpdate(1/30)}},get trees(){return [TREES.length,TREES.filter(t=>t.fall).length,COL.filter(c=>c.tree).length]},treeAt:()=>{const c=COL.find(c=>c.tree);return c?[c.x,c.z]:null},musRender:async(th,oc)=>{const sac=ac,sg=musG;ac=oc;musG=oc.createGain();musG.connect(oc.destination);const sp=60/MUS[th].bpm/4;for(let i=0,t=.05;t<7.5;i++,t+=sp)musPlay(th,i,t);const buf=await oc.startRendering();ac=sac;musG=sg;const d=buf.getChannelData(0);let s=0,pk=0;for(let i=0;i<d.length;i++){s+=d[i]*d[i];pk=Math.max(pk,Math.abs(d[i]))}return {rms:+Math.sqrt(s/d.length).toFixed(3),peak:+pk.toFixed(3)}},diffSet:d=>{SV.diff=d},boss:()=>{bossPending=.01},get sv(){return SV},mt:v=>{modeT=v},get mode(){return mode}};
  requestAnimationFrame(tt=>{lastT=tt;loop(tt)});
});
}
}
