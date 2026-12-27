/* ===== SDF modelling: organic blended meshes (surface nets) ===== */
function sdRot(r){if(!r)return null;const[a,b,c]=r,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cc=Math.cos(c),sc=Math.sin(c);
  // R = Ry(b)*Rx(a)*Rz(c) (YXZ like the rest of the game); store transpose for world->local
  const m=[cb*cc+sb*sa*sc,-cb*sc+sb*sa*cc,sb*ca, ca*sc,ca*cc,-sa, -sb*cc+cb*sa*sc,sb*sc+cb*sa*cc,cb*ca];
  return [m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]]}
// primitives: c=color, k=blend radius, op: add|sub|paint|occ, rot=[x,y,z] euler, clip=[nx,ny,nz,o] keeps side where n.p<o
function sdMk(t,c,o){const p={t,c,op:0,k:.04,x:0,y:0,z:0,rx:1,ry:1,rz:1,ax:0,ay:0,az:0,bx:0,by:0,bz:0,ra:0,rb:0,hx:0,hy:0,hz:0,r:0,R:0,dx:0,dy:0,dz:0,ll:1,cx:0,cy:0,cz:0,br:0,m:null,clip:null,rot:null};
  if(o){if(o.k!==undefined)p.k=o.k;if(o.rot)p.rot=o.rot;if(o.clip)p.clip=o.clip;if(o.op)p.op=o.op==='sub'?1:o.op==='paint'?2:o.op==='occ'?3:0}return p}
function E(c,x,y,z,rx,ry,rz,o){const p=sdMk(0,c,o);p.x=x;p.y=y;p.z=z;p.rx=rx;p.ry=ry;p.rz=rz;return p}
function Cp(c,ax,ay,az,bx,by,bz,ra,rb,o){const p=sdMk(1,c,o);p.ax=ax;p.ay=ay;p.az=az;p.bx=bx;p.by=by;p.bz=bz;p.ra=ra;p.rb=rb===undefined?ra:rb;return p}
function Rb(c,x,y,z,hx,hy,hz,r,o){const p=sdMk(2,c,Object.assign({k:.03},o));p.x=x;p.y=y;p.z=z;p.hx=hx;p.hy=hy;p.hz=hz;p.r=r||0;return p}
function Tr(c,x,y,z,R,r,o){const p=sdMk(3,c,Object.assign({k:.02},o));p.x=x;p.y=y;p.z=z;p.R=R;p.r=r;return p}
function sdPrep(P){for(const p of P){p.m=sdRot(p.rot);if(p.t===1){p.dx=p.bx-p.ax;p.dy=p.by-p.ay;p.dz=p.bz-p.az;p.ll=p.dx*p.dx+p.dy*p.dy+p.dz*p.dz||1e-9}
    let R;if(p.t===0)R=Math.max(p.rx,p.ry,p.rz);else if(p.t===1)R=Math.sqrt(p.ll)/2+Math.max(p.ra,p.rb);else if(p.t===2)R=Math.hypot(p.hx,p.hy,p.hz)+p.r;else R=p.R+p.r;
    p.cx=p.t===1?(p.ax+p.bx)/2:p.x;p.cy=p.t===1?(p.ay+p.by)/2:p.y;p.cz=p.t===1?(p.az+p.bz)/2:p.z;p.br=R+p.k+.02}return P}
function sdOne(p,x,y,z){let lx,ly,lz;
  if(p.t===1){const px=x-p.ax,py=y-p.ay,pz=z-p.az;let h=(px*p.dx+py*p.dy+pz*p.dz)/p.ll;h=h<0?0:h>1?1:h;const qx=px-p.dx*h,qy=py-p.dy*h,qz=pz-p.dz*h;
    let d=Math.sqrt(qx*qx+qy*qy+qz*qz)-(p.ra+(p.rb-p.ra)*h);if(p.clip){const c=p.clip,cd=x*c[0]+y*c[1]+z*c[2]-c[3];if(cd>d)d=cd}return d}
  lx=x-p.x;ly=y-p.y;lz=z-p.z;const m=p.m;if(m){const a=lx,b=ly,c=lz;lx=m[0]*a+m[1]*b+m[2]*c;ly=m[3]*a+m[4]*b+m[5]*c;lz=m[6]*a+m[7]*b+m[8]*c}
  let d;
  if(p.t===0){const ax=lx/p.rx,ay=ly/p.ry,az=lz/p.rz,k0=Math.sqrt(ax*ax+ay*ay+az*az);if(k0<1e-6)return -Math.min(p.rx,p.ry,p.rz);
    const bx=ax/p.rx,by=ay/p.ry,bz=az/p.rz,k1=Math.sqrt(bx*bx+by*by+bz*bz);d=k0*(k0-1)/k1}
  else if(p.t===2){const qx=Math.abs(lx)-p.hx+p.r,qy=Math.abs(ly)-p.hy+p.r,qz=Math.abs(lz)-p.hz+p.r,mx=qx>0?qx:0,my=qy>0?qy:0,mz=qz>0?qz:0;d=Math.sqrt(mx*mx+my*my+mz*mz)+Math.min(Math.max(qx,qy,qz),0)-p.r}
  else{const q=Math.sqrt(lx*lx+lz*lz)-p.R;d=Math.sqrt(q*q+ly*ly)-p.r}
  if(p.clip){const c=p.clip,cd=x*c[0]+y*c[1]+z*c[2]-c[3];if(cd>d)d=cd}return d}
function smin(a,b,k){if(k<=0)return a<b?a:b;const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25}
function smax(a,b,k){return -smin(-a,-b,k)}
// evaluate: returns distance; sets SDC (color index) for add prims
let SDC=-1;
function sdField(P,x,y,z,occ){let d=1e9,best=1e9;SDC=-1;
  for(let i=0;i<P.length;i++){const p=P[i];const op=p.op;if(op===2||(op===3&&!occ))continue;
    const ex=x-p.cx,ey=y-p.cy,ez=z-p.cz,far=Math.sqrt(ex*ex+ey*ey+ez*ez)-p.br;
    if(op===1){if(far>0)continue;const s=sdOne(p,x,y,z);d=smax(d,-s,p.k);continue}
    if(far>d&&far>best)continue;
    const s=sdOne(p,x,y,z);if(op!==3&&s<best){best=s;SDC=i}d=smin(d,s,p.k)}
  return d}
// surface nets over box b0..b1 with cell h. returns {pos,nor,col,idx}
function sdfMeshData(P,b0,b1,h,o){o=o||{};sdPrep(P);
  const nx=Math.ceil((b1[0]-b0[0])/h)+2,ny=Math.ceil((b1[1]-b0[1])/h)+2,nz=Math.ceil((b1[2]-b0[2])/h)+2,ox=b0[0]-h*.5,oy=b0[1]-h*.5,oz=b0[2]-h*.5;
  const V=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
  const BS=4,rad=BS*h*.87+h;
  for(let bk=0;bk<nz;bk+=BS)for(let bj=0;bj<ny;bj+=BS)for(let bi=0;bi<nx;bi+=BS){const ei=Math.min(nx,bi+BS+1),ej=Math.min(ny,bj+BS+1),ek=Math.min(nz,bk+BS+1);
    const dc=sdField(P,ox+(bi+BS/2)*h,oy+(bj+BS/2)*h,oz+(bk+BS/2)*h);
    if(Math.abs(dc)>rad){for(let k=bk;k<ek;k++)for(let j=bj;j<ej;j++)for(let i=bi;i<ei;i++)V[id(i,j,k)]=dc;continue}
    for(let k=bk;k<ek;k++)for(let j=bj;j<ej;j++)for(let i=bi;i<ei;i++)V[id(i,j,k)]=sdField(P,ox+i*h,oy+j*h,oz+k*h)}
  const CI=new Int32Array(nx*ny*nz).fill(-1),pos=[];
  const E12=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],CO=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],cv=new Float32Array(8);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;
    for(let c=0;c<8;c++){const v=V[id(i+CO[c][0],j+CO[c][1],k+CO[c][2])];cv[c]=v;if(v<0)m|=1<<c}
    if(m===0||m===255)continue;let sx=0,sy=0,sz=0,n=0;
    for(const e of E12){const a=cv[e[0]],b=cv[e[1]];if((a<0)===(b<0))continue;const t=a/(a-b),A=CO[e[0]],B_=CO[e[1]];sx+=A[0]+(B_[0]-A[0])*t;sy+=A[1]+(B_[1]-A[1])*t;sz+=A[2]+(B_[2]-A[2])*t;n++}
    CI[id(i,j,k)]=pos.length/3;pos.push(ox+(i+sx/n)*h,oy+(j+sy/n)*h,oz+(k+sz/n)*h)}
  const idx=[];
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v0=V[id(i,j,k)],in0=v0<0;
    // edge along x: (i,j,k)-(i+1,j,k) shared by cells (i,j-1,k-1),(i,j,k-1),(i,j,k),(i,j-1,k)
    if(i<nx-1&&(V[id(i+1,j,k)]<0)!==in0)quad(CI[id(i,j-1,k-1)],CI[id(i,j,k-1)],CI[id(i,j,k)],CI[id(i,j-1,k)],in0);
    if(j<ny-1&&(V[id(i,j+1,k)]<0)!==in0)quad(CI[id(i-1,j,k-1)],CI[id(i,j,k-1)],CI[id(i,j,k)],CI[id(i-1,j,k)],!in0);
    if(k<nz-1&&(V[id(i,j,k+1)]<0)!==in0)quad(CI[id(i-1,j-1,k)],CI[id(i,j-1,k)],CI[id(i,j,k)],CI[id(i-1,j,k)],in0)}
  function quad(a,b,c,d,f){if(a<0||b<0||c<0||d<0)return;if(f)idx.push(a,b,c,a,c,d);else idx.push(a,c,b,a,d,c)}
  // normals, colors, AO
  const nv=pos.length/3,nor=new Float32Array(nv*3),col=new Float32Array(nv*3),hexA=new Uint32Array(nv),aoA=new Float32Array(nv),e=h*.5,aoK=o.ao===undefined?1:o.ao,aoS=o.aoS||h*1.6;
  const pc=P.map(p=>{const c=sdHex(p.c);return c}),paints=P.filter(p=>p.op===2);
  for(let v=0;v<nv;v++){const x=pos[v*3],y=pos[v*3+1],z=pos[v*3+2];
    let gx=sdField(P,x+e,y,z)-sdField(P,x-e,y,z),gy=sdField(P,x,y+e,z)-sdField(P,x,y-e,z),gz=sdField(P,x,y,z+e)-sdField(P,x,y,z-e),gl=Math.hypot(gx,gy,gz)||1;gx/=gl;gy/=gl;gz/=gl;
    nor[v*3]=gx;nor[v*3+1]=gy;nor[v*3+2]=gz;
    sdField(P,x-gx*h*.3,y-gy*h*.3,z-gz*h*.3);let hx=SDC>=0?P[SDC].c:0xff00ff;
    for(let q=paints.length-1;q>=0;q--){const p=paints[q];if(sdOne(p,x,y,z)<0){hx=p.c;break}}const c=sdHex(hx);hexA[v]=hx;
    let ao=1;if(aoK>0){let occ=0,w=1;for(let s=1;s<=4;s++){const dd=aoS*s;occ+=w*Math.max(0,dd-sdField(P,x+gx*dd,y+gy*dd,z+gz*dd,true))/dd;w*=.55}ao=Math.max(.52,1-occ*.42*aoK)}
    aoA[v]=ao;const tint=o.tint;col[v*3]=c[0]*ao*(tint?tint[0]:1);col[v*3+1]=c[1]*ao*(tint?tint[1]:1);col[v*3+2]=c[2]*ao*(tint?tint[2]:1)}
  // fix winding against normals
  for(let t=0;t<idx.length;t+=3){const a=idx[t]*3,b=idx[t+1]*3,c=idx[t+2]*3;
    const ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2],wx=pos[c]-pos[a],wy=pos[c+1]-pos[a+1],wz=pos[c+2]-pos[a+2];
    const cx=uy*wz-uz*wy,cy=uz*wx-ux*wz,cz=ux*wy-uy*wx,s=cx*(nor[a]+nor[b]+nor[c])+cy*(nor[a+1]+nor[b+1]+nor[c+1])+cz*(nor[a+2]+nor[b+2]+nor[c+2]);
    if(s<0){const tmp=idx[t+1];idx[t+1]=idx[t+2];idx[t+2]=tmp}}
  return {pos:new Float32Array(pos),nor,col,idx,hexA,aoA}}
const SDHC={};
function sdHex(h){let c=SDHC[h];if(!c){c=SDHC[h]=[((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255]}return c}
function sdRecolor(d,map){const col=new Float32Array(d.hexA.length*3);for(let v=0;v<d.hexA.length;v++){let hx=d.hexA[v];if(map[hx]!==undefined)hx=map[hx];const c=sdHex(hx),a=d.aoA[v];col[v*3]=c[0]*a;col[v*3+1]=c[1]*a;col[v*3+2]=c[2]*a}return col}
function sdBox(P,m){sdPrep(P);let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const p of P){if(p.op===2||p.op===3||p.op===1)continue;const r=p.br;a[0]=Math.min(a[0],p.cx-r);a[1]=Math.min(a[1],p.cy-r);a[2]=Math.min(a[2],p.cz-r);b[0]=Math.max(b[0],p.cx+r);b[1]=Math.max(b[1],p.cy+r);b[2]=Math.max(b[2],p.cz+r)}m=m||.04;return [[a[0]-m,a[1]-m,a[2]-m],[b[0]+m,b[1]+m,b[2]+m]]}
