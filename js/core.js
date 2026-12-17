// ============================================================ core: utils, noise, biomes, terrain, scene, stage builder
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const smoothstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const TAU=Math.PI*2;
function angleDiff(a,b){let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d;}
let seed=20261202;
function rand(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
const rr=(a,b)=>a+rand()*(b-a);
const ri=(a,b)=>Math.floor(rr(a,b+1));
const pick=arr=>arr[Math.floor(rand()*arr.length)];

function makeNoise(s0){
  let s=s0;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const perm=[...Array(256).keys()];
  for(let i=255;i>0;i--){const j=Math.floor(r()*(i+1));[perm[i],perm[j]]=[perm[j],perm[i]];}
  const p=new Uint8Array(512);for(let i=0;i<512;i++)p[i]=perm[i&255];
  const G=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
  const F2=0.5*(Math.sqrt(3)-1),G2=(3-Math.sqrt(3))/6;
  return (xin,yin)=>{
    const sk=(xin+yin)*F2,i=Math.floor(xin+sk),j=Math.floor(yin+sk),t=(i+j)*G2;
    const x0=xin-(i-t),y0=yin-(j-t);const i1=x0>y0?1:0,j1=x0>y0?0:1;
    const x1=x0-i1+G2,y1=y0-j1+G2,x2=x0-1+2*G2,y2=y0-1+2*G2,ii=i&255,jj=j&255;
    let n=0,tt;
    tt=0.5-x0*x0-y0*y0;if(tt>0){tt*=tt;const g=G[p[ii+p[jj]]&7];n+=tt*tt*(g[0]*x0+g[1]*y0);}
    tt=0.5-x1*x1-y1*y1;if(tt>0){tt*=tt;const g=G[p[ii+i1+p[jj+j1]]&7];n+=tt*tt*(g[0]*x1+g[1]*y1);}
    tt=0.5-x2*x2-y2*y2;if(tt>0){tt*=tt;const g=G[p[ii+1+p[jj+1]]&7];n+=tt*tt*(g[0]*x2+g[1]*y2);}
    return 70*n;
  };
}
let n1=makeNoise(1337),n2=makeNoise(4242),n3=makeNoise(777);
function fbm(x,z,o){let a=1,f=1,s=0,t=0;for(let i=0;i<o;i++){s+=n1(x*f,z*f)*a;t+=a;a*=0.5;f*=2.03;}return s/t;}

// ------------------------------------------------------------ world size & stage-dynamic biomes
const S=1600,HALF=S/2,N=256,STEP=S/N,WATER=0,GRAV=28;
let BIOMES=['ember','desert','marsh','forest','frost'];
let BIOME_ANG=BIOMES.map((_,i)=>i*TAU/5);
let BIOME_NAME={meadow:'Mammoth Valley',forest:'Fernwood Wilds',desert:'Redbone Badlands',marsh:'Tar Bog',frost:'Glacier Ridge',ember:'Firemouth Caldera'};
let BCOL={...STAGES[0].bcol};
const MEADOW_R=220;
const polar=(ang,r)=>({x:Math.cos(ang)*r,z:Math.sin(ang)*r});
let PEAK=polar(0,460),VOLC=polar(2,470),ISLET=polar(4,730);
let curLayout='caldera';

function warpAng(x,z){return Math.atan2(z,x)-S_DEF().rotOff+n2(x*0.0018,z*0.0018)*0.55;}
function meadowW(x,z){const r=Math.hypot(x,z)+n3(x*0.004,z*0.004)*42;return 1-smoothstep(MEADOW_R-45,MEADOW_R+45,r);}
const BW={i:0,j:1,wi:1,wj:0};
function sectorW(x,z){
  let a=warpAng(x,z);a=((a%TAU)+TAU)%TAU;
  const sec=TAU/5,f=a/sec,i=Math.floor(f)%5,j=(i+1)%5,t=f-Math.floor(f);
  const tt=smoothstep(0.3,0.7,t);
  BW.i=i;BW.j=j;BW.wi=1-tt;BW.wj=tt;return BW;
}
function biomeAt(x,z){
  if(meadowW(x,z)>0.5)return 'meadow';
  const w=sectorW(x,z);return BIOMES[w.wi>=w.wj?w.i:w.j];
}
function terrace(h,step){const q=h/step,f=q-Math.floor(q);return (Math.floor(q)+smoothstep(0.72,1,f))*step;}
function ridgeN(x,z){return 1-Math.abs(n1(x*0.013+7,z*0.013+3));}
function mtnMask(x,z){return smoothstep(0.5,0.76,n2(x*0.0035+30,z*0.0035-70)*0.5+0.5);}
function hBiome(b,x,z){
  const f=fbm(x*0.006,z*0.006,4);
  switch(b){
    case 'meadow':return 4.5+f*7+n1(x*0.012,z*0.012)*2.2;
    case 'forest':{const r=ridgeN(x,z);let h=5+f*13+r*r*15*mtnMask(x,z);return lerp(h,terrace(h,8),smoothstep(10,18,h)*0.55);}
    case 'desert':{const d=1-Math.abs(n1(x*0.011,z*0.02));let h=3.8+d*d*7+f*4;
      const mesa=smoothstep(0.42,0.5,n3(x*0.0065+11,z*0.0065-4));h+=mesa*22;return lerp(h,terrace(h,7),0.5);}
    case 'marsh':return 1.0+fbm(x*0.012,z*0.012,3)*2.6+smoothstep(0.55,0.8,n3(x*0.01,z*0.01))*4.5;
    case 'frost':{const r=ridgeN(x,z);let h=9+f*14+r*r*38*mtnMask(x,z);const pd=Math.hypot(x-PEAK.x,z-PEAK.z);
      h+=70*Math.exp(-(pd*pd)/(2*42*42))*(0.78+0.22*r);return lerp(h,terrace(h,8),smoothstep(10,18,h)*0.55);}
    case 'ember':{const r=ridgeN(x,z);let h=6+f*11+r*r*22*mtnMask(x,z);const vd=Math.hypot(x-VOLC.x,z-VOLC.z);
      h+=66*Math.exp(-(vd*vd)/(2*40*40))-26*Math.exp(-(vd*vd)/(2*11*11));return h;}
  }
  return 4;
}
function roadRingWeight(x,z){
  if(curLayout!=='coastal_city'&&curLayout!=='singularity')return 0;
  const r=Math.hypot(x,z);
  const ring=Math.max(1-smoothstep(9,16,Math.abs(r-265)),1-smoothstep(8,14,Math.abs(r-475)));
  const spoke=Math.min(Math.abs(x),Math.abs(z));
  const spW=(r>24&&r<510)?(1-smoothstep(7,13,spoke)):0;
  return Math.max(ring,spW);
}
function baseHeight(x,z){
  const r=Math.hypot(x,z),d=r/(HALF*0.92),ang=Math.atan2(z,x);
  let coast=d+n2(x*0.0026,z*0.0026)*0.13;
  // Distinct macro-geography shape per era
  if(curLayout==='caldera'){
    coast+=Math.cos(ang*3+0.5)*0.05;
  } else if(curLayout==='archipelago'){
    // Sunlit archipelago with twin bays & outer coves
    coast+=Math.sin(ang*4+0.8)*0.09+Math.cos(ang*2-0.4)*0.05;
  } else if(curLayout==='highlands'){
    // Elongated castle highland ridges with wide river channel
    coast+=Math.cos(ang*2+0.6)*0.07;
  } else if(curLayout==='coastal_city'){
    // Broad metropolitan island with harbor bay to the south
    const bay=Math.exp(-Math.pow((x-80)/120,2)-Math.pow((z-520)/120,2));
    coast+=bay*0.26;
  } else if(curLayout==='singularity'){
    // Geometric hexagonal sci-fi megastructure isle
    coast=Math.max(d*0.92,d*(0.94+0.07*Math.cos(ang*6)))+n2(x*0.002,z*0.002)*0.06;
  }
  const island=1-smoothstep(0.84,0.99,coast);
  const m=meadowW(x,z);let h=0;
  if(m>0)h+=m*hBiome('meadow',x,z);
  if(m<1){const w=sectorW(x,z),i=w.i,j=w.j,wi=w.wi,wj=w.wj;let o=0;
    if(wi>0.001)o+=wi*hBiome(BIOMES[i],x,z);if(wj>0.001)o+=wj*hBiome(BIOMES[j],x,z);h+=(1-m)*o;}

  if(curLayout==='caldera'){
    // Dramatic prehistoric crater rim ring around r~430
    const rim=Math.exp(-Math.pow((r-430)/55,2))*16;
    h+=rim;
  } else if(curLayout==='archipelago'){
    // Gentle lagoon channels between sectors
    const chan=Math.exp(-Math.pow((r-305)/28,2))*(0.5+0.5*Math.sin(ang*3))*9;
    h-=chan;
  } else if(curLayout==='highlands'){
    // Elevated castle plateaus in outer regions
    h=lerp(h,terrace(h,6),0.32);
  } else if(curLayout==='coastal_city'){
    // Flatter urban plains & paved highway ring at h~6.5
    h=lerp(h,6.5,0.42);
    const rw=roadRingWeight(x,z);
    if(rw>0)h=lerp(h,6.5,rw*0.85);
  } else if(curLayout==='singularity'){
    // Futuristic stepped energy terraces + clean sky-road rings
    h=terrace(h*0.85+3,5.5);
    const rw=roadRingWeight(x,z);
    if(rw>0)h=lerp(h,7.5,rw*0.88);
  }

  h=h*island-(1-island)*10;
  const idd=Math.hypot(x-ISLET.x,z-ISLET.z);
  h=Math.max(h,14*Math.exp(-(idd*idd)/(2*16*16))-3);
  return h;
}
function lavaAt(x,z){
  if(biomeAt(x,z)!=='ember')return false;
  if(curLayout==='coastal_city')return false;
  const vd=Math.hypot(x-VOLC.x,z-VOLC.z);if(vd<13)return true;
  return n3(x*0.022+9,z*0.022-3)>0.54&&!nearSite(x,z,4);
}

// ------------------------------------------------------------ sites & per-stage definitions
const sites=[],villageDefs=[],lanternDefs=[],lairDefs=[],landmarkDefs=[],campDefs=[],wildFireDefs=[],territoryDefs=[];
let arenaDef=null;
function addSite(x,z,r,h){sites.push({x,z,r,h});}
function nearSite(x,z,pad){for(const s of sites){if(Math.abs(x-s.x)>s.r+pad||Math.abs(z-s.z)>s.r+pad)continue;if(Math.hypot(x-s.x,z-s.z)<s.r+pad)return true;}return false;}
function heightAt0(x,z){
  let h=baseHeight(x,z);
  for(const s of sites){if(Math.abs(x-s.x)>s.r||Math.abs(z-s.z)>s.r)continue;const d=Math.hypot(x-s.x,z-s.z);if(d<s.r)h=lerp(h,s.h,smoothstep(s.r,s.r*0.55,d));}
  return h;
}
function flatish(x,z,rad,maxDiff){const h=baseHeight(x,z);for(let k=0;k<8;k++){const a=k*Math.PI/4;if(Math.abs(baseHeight(x+Math.cos(a)*rad,z+Math.sin(a)*rad)-h)>maxDiff)return false;}return true;}
function findSpot(cx,cz,rMax,opt={}){
  const minH=opt.minH??2,maxH=opt.maxH??34,rad=opt.rad??8,diff=opt.diff??7,pad=opt.pad??18,biome=opt.biome;
  for(let t=0;t<420;t++){
    const rmax=rMax*Math.min(1,0.15+t/220),a=rand()*TAU,r=Math.sqrt(rand())*rmax,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;
    if(Math.abs(x)>HALF-36||Math.abs(z)>HALF-36)continue;
    const h=baseHeight(x,z);if(h<minH||h>maxH)continue;
    if(biome&&biomeAt(x,z)!==biome)continue;
    if(nearSite(x,z,pad))continue;
    if(!flatish(x,z,rad,diff))continue;
    return {x,z,h};
  }
  const h=baseHeight(cx,cz);return {x:cx,z:cz,h:Math.max(2.4,h)};
}

// ------------------------------------------------------------ height grid
const H=new Float32Array((N+1)*(N+1));
function heightAt(x,z){
  const gx=clamp((x+HALF)/STEP,0,N-1e-4),gz=clamp((z+HALF)/STEP,0,N-1e-4);
  const i=Math.floor(gx),j=Math.floor(gz),fx=gx-i,fz=gz-j,W=N+1;
  const h00=H[j*W+i],h10=H[j*W+i+1],h01=H[(j+1)*W+i],h11=H[(j+1)*W+i+1];
  if(fx+fz<=1)return h00+(h10-h00)*fx+(h01-h00)*fz;
  return h11+(h01-h11)*(1-fx)+(h10-h11)*(1-fz);
}
const GR={x:0,z:0};
function gradAt(x,z){const e=0.8;GR.x=(heightAt(x+e,z)-heightAt(x-e,z))/(2*e);GR.z=(heightAt(x,z+e)-heightAt(x,z-e))/(2*e);return GR;}
function slopeAt(x,z){const g=gradAt(x,z);return Math.hypot(g.x,g.z);}

// ------------------------------------------------------------ renderer / scene (persistent across stages)
const canvas=document.getElementById('game');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.setScissorTest(true);
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.06;
renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x87c8f0);
scene.fog=new THREE.Fog(0x87c8f0,100,360);
const worldGroup=new THREE.Group();scene.add(worldGroup);
const hemi=new THREE.HemisphereLight(0xd8ecff,0x55663f,1.45);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff0d6,2.6);scene.add(sun);
const moon=new THREE.DirectionalLight(0x8fa8ff,0);scene.add(moon);
const rim=new THREE.DirectionalLight(0xb6dcff,0.65);rim.position.set(-60,55,-45);scene.add(rim);
const sunDir=new THREE.Vector3(0.4,0.8,0.3);
const cams=[0,1].map(()=>new THREE.PerspectiveCamera(60,1,0.1,1000));
addEventListener('resize',()=>renderer.setSize(innerWidth,innerHeight));
const matCache=new Map(),stdCache=new Map();
const M=c=>{let m=matCache.get(c);if(!m){m=new THREE.MeshLambertMaterial({color:c,flatShading:true});matCache.set(c,m);}return m;};
const MU=(c,e)=>new THREE.MeshLambertMaterial({color:c,flatShading:true,emissive:e||0x000000});
const MG=(c)=>new THREE.MeshBasicMaterial({color:c});
const MS=(c,rough=0.72,metal=0.05,opts=null)=>{
  if(!opts){const k=c+'_'+rough+'_'+metal;let m=stdCache.get(k);if(!m){m=new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});stdCache.set(k,m);}return m;}
  return new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,...opts});
};
const MSU=(c,rough=0.72,metal=0.05,em=0x000000,emI=1)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,emissive:em,emissiveIntensity:emI});

const shadowTex=(()=>{
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(32,32,2,32,32,31);
  g.addColorStop(0,'rgba(8,10,18,0.52)');g.addColorStop(0.55,'rgba(8,10,18,0.28)');g.addColorStop(1,'rgba(8,10,18,0)');
  x.fillStyle=g;x.fillRect(0,0,64,64);
  return new THREE.CanvasTexture(c);
})();
const shadowGeo=new THREE.PlaneGeometry(2,2);shadowGeo.rotateX(-Math.PI/2);
function makeShadow(r,parent=worldGroup){
  const m=new THREE.Mesh(shadowGeo,new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:0.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  m.scale.setScalar(r);m.userData.baseR=r;parent.add(m);return m;
}
function updateShadow(sh,x,y,z,baseR,hidden=false){
  if(hidden){sh.visible=false;return;}
  const g=Math.max(heightAt(x,z),WATER),hgt=Math.max(0,y-g);
  const fade=clamp(1-hgt*0.08,0.18,1),sc=baseR*clamp(1-hgt*0.035,0.45,1.05);
  const ox=-sunDir.x*Math.min(0.6,hgt*0.18+0.12),oz=-sunDir.z*Math.min(0.6,hgt*0.18+0.12);
  sh.visible=true;sh.position.set(x+ox,g+0.05,z+oz);
  sh.scale.set(sc*1.08,1,sc*1.08);
  sh.material.opacity=0.88*fade;
}

const CHUNK=160,chunkMeshes=[];
function regChunk(m,cx,cz){chunkMeshes.push({m,cx,cz});}
const chunkOf=(x,z)=>[Math.floor((x+HALF)/CHUNK),Math.floor((z+HALF)/CHUNK)];
const terrainMat=new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
const _W=new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true});
function instChunked(geo,items,xz,place,mat=_W){
  const by=new Map();
  for(const it of items){const [x,z]=xz(it),[cx,cz]=chunkOf(x,z),k=cx+','+cz;let l=by.get(k);if(!l){l=[];by.set(k,l);}l.push(it);}
  for(const [k,l] of by){const m=new THREE.InstancedMesh(geo,mat,l.length);
    l.forEach((it,i)=>{place(it,i,m);m.setMatrixAt(i,dummy.matrix);});
    m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.computeBoundingSphere();worldGroup.add(m);
    const [cx,cz]=k.split(',').map(Number);regChunk(m,-HALF+(cx+0.5)*CHUNK,-HALF+(cz+0.5)*CHUNK);}
}
const waterMat=new THREE.MeshLambertMaterial({color:0x2b86c5,transparent:true,opacity:0.78});
const water=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000),waterMat);
water.rotation.x=-Math.PI/2;water.position.y=WATER;scene.add(water);

// ------------------------------------------------------------ colliders
const CG=8,colGrid=new Map();
function addCollider(x,z,r,top){const key=Math.floor(x/CG)+','+Math.floor(z/CG);let l=colGrid.get(key);if(!l){l=[];colGrid.set(key,l);}const c={x,z,r,top};l.push(c);return c;}
function pushOut(pos,rad){
  const cx=Math.floor(pos.x/CG),cz=Math.floor(pos.z/CG);
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    const l=colGrid.get((cx+a)+','+(cz+b));if(!l)continue;
    for(const c of l){if(pos.y>c.top||c.off)continue;const dx=pos.x-c.x,dz=pos.z-c.z,d2=dx*dx+dz*dz,m=rad+c.r;
      if(d2<m*m&&d2>1e-6){const d=Math.sqrt(d2),p=(m-d)/d;pos.x+=dx*p;pos.z+=dz*p;}}
  }
  pos.x=clamp(pos.x,-HALF+4,HALF-4);pos.z=clamp(pos.z,-HALF+4,HALF-4);
}

// ------------------------------------------------------------ particles & 3D VFX
const parts=[];
{const g=new THREE.IcosahedronGeometry(0.11,0);for(let i=0;i<380;i++){const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff}));m.visible=false;scene.add(m);parts.push({m,v:new THREE.Vector3(),life:0,max:1,grav:12});}}
let partIdx=0;
function burst(x,y,z,color,n=12,sp=5,life=0.7,grav=12){
  for(let i=0;i<n;i++){const p=parts[partIdx++%parts.length];p.m.visible=true;p.m.position.set(x,y,z);p.m.material.color.setHex(color);
    p.v.set(rr(-1,1),rr(0.2,1.4),rr(-1,1)).normalize().multiplyScalar(sp*rr(0.4,1));p.life=p.max=life*rr(0.6,1.2);p.grav=grav;}
}
const DUST_COL={meadow:0x9fc46c,forest:0x6e854d,desert:0xe5c583,marsh:0x6b7748,frost:0xeef6fc,ember:0x6b564a};
function stepDust(x,y,z,biome,n=3,sp=1.9){
  const col=y<WATER+0.15?0xcfefff:(curStage===4?0x78e8ff:(DUST_COL[biome]||0xc4ba9a));
  burst(x+rr(-0.2,0.2),y+0.12,z+rr(-0.2,0.2),col,n,sp,0.34,5);
}
function updateParts(dt){for(const p of parts){if(p.life<=0)continue;p.life-=dt;if(p.life<=0){p.m.visible=false;continue;}p.v.y-=p.grav*dt;p.m.position.addScaledVector(p.v,dt);p.m.scale.setScalar(Math.max(0.05,p.life/p.max));}}

const vfxList=[];
const ringGeo=new THREE.RingGeometry(0.75,1.0,24);ringGeo.rotateX(-Math.PI/2);
const slashGeo=new THREE.RingGeometry(0.55,1.0,18,1,-Math.PI*0.58,Math.PI*1.16);slashGeo.rotateX(-Math.PI/2);
function spawnSlashArc(x,y,z,yaw,radius,color=0xe8f4ff,tilt=0.18,flip=1){
  const mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.78,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
  const m=new THREE.Mesh(slashGeo,mat);m.position.set(x,y,z);m.rotation.order='YXZ';
  m.rotation.y=yaw+Math.PI/2;m.rotation.z=tilt*flip;m.scale.set(radius*0.65,1,radius*0.65);
  scene.add(m);
  vfxList.push({m,mat,life:0.2,max:0.2,type:'slash',r0:radius*0.7,r1:radius*1.18,spin:flip*3.2});
}
function spawnGroundRing(x,y,z,r0,r1,color=0xd9c9a0,dur=0.45,opacity=0.65){
  const mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity,side:THREE.DoubleSide,depthWrite:false});
  const m=new THREE.Mesh(ringGeo,mat);m.position.set(x,y+0.08,z);m.scale.setScalar(r0);
  scene.add(m);
  vfxList.push({m,mat,life:dur,max:dur,type:'ring',r0,r1,op0:opacity});
}
function updateVFX(dt){
  for(let i=vfxList.length-1;i>=0;i--){
    const v=vfxList[i];v.life-=dt;
    if(v.life<=0){scene.remove(v.m);v.mat.dispose();vfxList.splice(i,1);continue;}
    const k=1-v.life/v.max;
    if(v.type==='slash'){const r=lerp(v.r0,v.r1,k);v.m.scale.set(r,1,r);v.m.rotation.y+=v.spin*dt;v.mat.opacity=(1-k)*(1-k)*0.8;}
    else if(v.type==='ring'){const r=lerp(v.r0,v.r1,Math.pow(k,0.65));v.m.scale.setScalar(r);v.mat.opacity=(1-k)*v.op0;}
  }
}

const dummy=new THREE.Object3D(),tmpC=new THREE.Color();
function textSprite(txt,color='#ffd166',size=64){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  x.font=`bold ${size}px Trebuchet MS, sans-serif`;x.textAlign='center';x.textBaseline='middle';
  x.lineWidth=10;x.strokeStyle='#1a1206';x.strokeText(txt,64,68);x.fillStyle=color;x.fillText(txt,64,68);
  const t=new THREE.CanvasTexture(c);return new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,transparent:true}));
}

// ------------------------------------------------------------ stage cleanup & terrain builder
function clearWorldGroup(){
  worldGroup.traverse(o=>{
    if(o.geometry&&o.geometry!==shadowGeo&&o.geometry!==ringGeo&&o.geometry!==slashGeo)o.geometry.dispose();
  });
  worldGroup.clear();
  chunkMeshes.length=0;colGrid.clear();
  sites.length=0;villageDefs.length=0;lanternDefs.length=0;lairDefs.length=0;
  landmarkDefs.length=0;campDefs.length=0;wildFireDefs.length=0;territoryDefs.length=0;
  for(const p of parts){p.life=0;p.m.visible=false;}
}

function buildCoreStage(st){
  clearWorldGroup();
  seed=st.seed;
  n1=makeNoise(st.seed%99991+137);n2=makeNoise((st.seed*3)%99991+421);n3=makeNoise((st.seed*7)%99991+773);
  curLayout=st.layout;
  BIOMES=st.biomes.slice();
  BIOME_ANG=BIOMES.map((_,i)=>i*TAU/5+st.rotOff);
  BIOME_NAME={...st.biomeNames};
  BCOL={...st.bcol};
  const frostIdx=Math.max(0,BIOMES.indexOf('frost')),emberIdx=Math.max(0,BIOMES.indexOf('ember'));
  PEAK=polar(BIOME_ANG[frostIdx],470);
  VOLC=polar(BIOME_ANG[emberIdx],480);
  ISLET=polar(st.rotOff+2.1,745);
  waterMat.color.setHex(st.sky.water);
  scene.fog.near=st.sky.fogNear;scene.fog.far=st.sky.fogFar;

  // --- 6 villages (central hub + 5 outer)
  st.villages.forEach((vd,idx)=>{
    let s;
    if(idx===0){
      s={x:6,z:-8,h:Math.max(5,baseHeight(6,-8))};
    } else {
      const ang=BIOME_ANG[(idx-1)%5]+0.08,p=polar(ang,345);
      s=findSpot(p.x,p.z,95,{rad:16,diff:9,pad:28,minH:1.8,maxH:30});
    }
    const h=Math.max(2.6,s.h);
    villageDefs.push({...vd,x:s.x,z:s.z,h});addSite(s.x,s.z,30,h);
  });

  // --- 3 Era Beacons (standing on both plates lights each beacon!)
  for(const b of st.beacons){
    const c=polar(b.ang+st.rotOff*0.35,b.r);
    const s=findSpot(c.x,c.z,80,{rad:12,diff:8,pad:36,minH:2.5,maxH:34});
    const h=Math.max(3,s.h);
    lanternDefs.push({name:b.name,biome:biomeAt(s.x,s.z),x:s.x,z:s.z,h,r:14,plate:6.0});
    addSite(s.x,s.z,14,h);
  }

  // --- Grand Challenge & Stage Boss Arena
  {
    const ac=polar(st.arena.ang+st.rotOff*0.25,st.arena.r);
    const s=findSpot(ac.x,ac.z,75,{rad:22,diff:9,pad:34,minH:2.5,maxH:30});
    const h=Math.max(3.5,s.h);
    arenaDef={name:st.arena.name,x:s.x,z:s.z,h,r:28};
    addSite(s.x,s.z,28,h);
  }

  // --- Medieval Hostile Enemy Territories (3 fortified red-banner compounds)
  if(st.features.territories){
    const tNames=['Ironfang Garrison','Redwall Bastion','Dreadmoor Citadel'];
    for(let i=0;i<3;i++){
      const c=polar(st.rotOff+i*TAU/3+0.55,445);
      const s=findSpot(c.x,c.z,85,{rad:20,diff:9,pad:36,minH:2.2,maxH:30});
      const h=Math.max(3,s.h);
      territoryDefs.push({name:tNames[i],x:s.x,z:s.z,h,r:26});
      addSite(s.x,s.z,26,h);
    }
  }

  // --- 6 Era Landmarks
  const lmIds=['lm0','lm1','lm2','lm3','lm4','lm5'];
  for(let i=0;i<6;i++){
    const ang=st.rotOff+i*TAU/6+0.3,rad=i===0?125:420;
    const c=polar(ang,rad),s=findSpot(c.x,c.z,80,{rad:10,diff:7,pad:28,minH:2,maxH:35});
    const h=Math.max(2,s.h);
    landmarkDefs.push({id:lmIds[i],idx:i,biome:biomeAt(s.x,s.z),x:s.x,z:s.z,h});
    addSite(s.x,s.z,13,h);
  }

  // --- 38 enemy camps
  for(let i=0,tries=0;i<38&&tries<6000;tries++){
    const a=rand()*TAU,r=rr(75,670),x=Math.cos(a)*r,z=Math.sin(a)*r,h=baseHeight(x,z);
    if(h<1.8||h>34||!flatish(x,z,6,4.5)||nearSite(x,z,30))continue;
    campDefs.push({x,z,biome:biomeAt(x,z),r});addSite(x,z,9,h);i++;
  }

  // --- 18 wild campfires (save & fast-travel points)
  for(let i=0,tries=0;i<18&&tries<4000;tries++){
    const a=rand()*TAU,r=rr(65,650),x=Math.cos(a)*r,z=Math.sin(a)*r,h=baseHeight(x,z);
    if(h<1.8||h>34||!flatish(x,z,4,3.5)||nearSite(x,z,42))continue;
    wildFireDefs.push({x,z,name:'Campfire · '+BIOME_NAME[biomeAt(x,z)]});addSite(x,z,5,h);i++;
  }

  // --- bake height grid H
  for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)H[j*(N+1)+i]=heightAt0(-HALF+i*STEP,-HALF+j*STEP);

  // --- build chunked terrain geometry into worldGroup
  const CN=Math.round(CHUNK/STEP);
  const c=new THREE.Color(),c2=new THREE.Color(),W=N+1;
  const V=(i,j)=>[-HALF+i*STEP,H[j*W+i],-HALF+j*STEP];
  for(let cj=0;cj*CN<N;cj++)for(let ci=0;ci*CN<N;ci++){
    const i0=ci*CN,j0=cj*CN,i1=Math.min(N,i0+CN),j1=Math.min(N,j0+CN);
    const tri=(i1-i0)*(j1-j0)*2,pos=new Float32Array(tri*9),col=new Float32Array(tri*9);
    let k=0;
    const push=(a,b,d)=>{
      const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2];
      const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,ln=Math.hypot(nx,ny,nz)||1,up=ny/ln;
      const h=(a[1]+b[1]+d[1])/3,cx=(a[0]+b[0]+d[0])/3,cz=(a[2]+b[2]+d[2])/3;
      const bio=biomeAt(cx,cz),P=BCOL[bio];
      const rw=roadRingWeight(cx,cz);
      if(h<-2.5)c.setHex(st.id==='future'?0x112b4a:0x3d7486);
      else if(rw>0.55&&h>1.5){
        if(st.id==='future')c.setHex(rw>0.82?0x28d8ff:0x1b2740);
        else c.setHex(rw>0.85?0xd8c86a:0x383b42);
      }
      else if(h<1.1&&bio!=='marsh')c.setHex(st.id==='future'?0x263a5a:bio==='ember'?0x2a2522:bio==='frost'?0xcfd9dc:0xdcc78e);
      else if(h<0.2)c.setHex(0x4a4230);
      else if(bio==='ember'&&lavaAt(cx,cz))c.setHex(st.id==='future'?(rand()<0.5?0xc838ff:0xff44aa):(rand()<0.5?0xff6a1a:0xff9a2e));
      else if(up<0.7)c.setHex(bio==='frost'&&h>38?0xc9d3da:P[3]);
      else if(h>44&&bio!=='desert'&&st.id!=='future')c.setHex(0xf2f5f8);
      else if(h>28)c.setHex(P[2]);
      else{const v=n3(cx*0.02,cz*0.02)*0.5+0.5;c.setHex(P[0]);c2.setHex(P[1]);c.lerp(c2,smoothstep(0.55,0.85,v));}
      c.offsetHSL(0,0,(rand()-0.5)*0.032);
      for(const p of [a,b,d]){pos[k]=p[0];pos[k+1]=p[1];pos[k+2]=p[2];col[k]=c.r;col[k+1]=c.g;col[k+2]=c.b;k+=3;}
    };
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const a=V(i,j),b=V(i,j+1),d=V(i+1,j),e=V(i+1,j+1);push(a,b,d);push(d,b,e);}
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    g.setAttribute('color',new THREE.BufferAttribute(col,3));
    g.computeVertexNormals();g.computeBoundingSphere();
    const mesh=new THREE.Mesh(g,terrainMat);worldGroup.add(mesh);
    regChunk(mesh,-HALF+(i0+i1)/2*STEP,-HALF+(j0+j1)/2*STEP);
  }
}
buildCoreStage(STAGES[0]);
