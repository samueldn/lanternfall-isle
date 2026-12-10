// ============================================================ world: vegetation, rocks, villages, landmarks, campfires, lanterns
const appleTrees=[],treeList=[],rockList=[],bushList=[];
const TREE_DENS={meadow:0.3,forest:1,desert:0.1,marsh:0.45,frost:0.42,ember:0.1};
const TREE_KINDS={
  meadow:[['round',0.8],['pine',0.2]],forest:[['round',0.45],['pine',0.55]],desert:[['cactus',0.75],['dead',0.25]],
  marsh:[['willow',0.75],['dead',0.25]],frost:[['snowpine',1]],ember:[['dead',1]],
};
function pickKind(b){const l=TREE_KINDS[b];let r=rand();for(const [k,w] of l){if((r-=w)<=0)return k;}return l[0][0];}
{
  const trees=[];
  for(let t=0;t<90000&&trees.length<9500;t++){
    const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);
    if(h<1.2||h>44)continue;
    if(slopeAt(x,z)>0.75)continue;
    const b=biomeAt(x,z);if(rand()>TREE_DENS[b])continue;
    if(b==='ember'&&lavaAt(x,z))continue;
    if(n3(x*0.012+50,z*0.012)<-0.2&&rand()>0.1&&b!=='forest')continue;
    if(nearSite(x,z,2))continue;
    let kind=pickKind(b);if(b==='meadow'&&h>18)kind='pine';
    trees.push({x,z,y:h,kind,biome:b,s:rr(0.8,1.35)*(b==='forest'?1.15:1),rot:rand()*TAU});
  }
  treeList.push(...trees);
  const trunkG=new THREE.CylinderGeometry(0.2,0.32,1.7,5);trunkG.translate(0,0.85,0);
  const roundG=new THREE.IcosahedronGeometry(1.5,0);roundG.translate(0,2.9,0);
  const pineG=new THREE.ConeGeometry(1.35,3.8,6);pineG.translate(0,3.2,0);
  const capG=new THREE.ConeGeometry(0.75,1.5,6);capG.translate(0,4.45,0);
  const willowG=new THREE.IcosahedronGeometry(1.7,0);willowG.scale(1.15,0.7,1.15);willowG.translate(0,2.6,0);
  const cactG=new THREE.CylinderGeometry(0.32,0.36,2.8,7);cactG.translate(0,1.4,0);
  const armG=new THREE.CylinderGeometry(0.18,0.2,1.0,6);armG.translate(0.55,1.7,0);
  const deadG=new THREE.CylinderGeometry(0.12,0.3,3.2,5);deadG.translate(0,1.6,0);
  const branchG=new THREE.BoxGeometry(1.3,0.12,0.12);branchG.translate(0.5,2.3,0);
  const W=new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true});
  const group=(k)=>trees.filter(t=>t.kind===k);
  const inst=(geo,list,colFn,scaleFn)=>{if(!list.length)return;
    instChunked(geo,list,t=>[t.x,t.z],(t,i,m)=>{dummy.position.set(t.x,t.y-0.1,t.z);dummy.rotation.set(0,t.rot,0);if(scaleFn)scaleFn(t);else dummy.scale.setScalar(t.s);dummy.updateMatrix();tmpC.setHex(colFn(t));m.setColorAt(i,tmpC);});};
  const v=(hex,a=0.05)=>{tmpC.setHex(hex).offsetHSL(rr(-0.02,0.02),0,rr(-a,a));return tmpC.getHex();};
  inst(trunkG,trees.filter(t=>t.kind!=='cactus'&&t.kind!=='dead'),t=>t.kind==='willow'?0x4f3d2a:0x7a5236);
  inst(roundG,group('round'),t=>v(t.biome==='forest'?0x3f8a34:0x4f9a3a));
  inst(pineG,group('pine'),t=>v(0x2f6f45),t=>dummy.scale.set(t.s,t.s*rr(0.9,1.25),t.s));
  inst(pineG,group('snowpine'),t=>v(0x2d5a48),t=>dummy.scale.set(t.s,t.s*1.1,t.s));
  inst(capG,group('snowpine'),t=>v(0xf4f8fb,0.02),t=>dummy.scale.set(t.s,t.s*1.1,t.s));
  inst(willowG,group('willow'),t=>v(0x4d6132));
  inst(cactG,group('cactus'),t=>v(0x4f8a3e));
  inst(armG,group('cactus'),t=>v(0x4f8a3e));
  inst(deadG,group('dead'),t=>t.biome==='ember'?0x2a2220:0x6b5a48);
  inst(branchG,group('dead'),t=>t.biome==='ember'?0x2a2220:0x6b5a48);
  for(const t of trees){const r=t.kind==='cactus'?0.4:0.45;addCollider(t.x,t.z,r*t.s,t.y+5);}
  // apples
  const appleSpots=[];
  for(const t of group('round')){if(rand()<0.18){appleTrees.push(t);for(let k=0;k<3;k++){const a=rand()*TAU;appleSpots.push([t.x+Math.cos(a)*1.1*t.s,t.y+2.6*t.s+rr(-0.4,0.5),t.z+Math.sin(a)*1.1*t.s]);}}}
  instChunked(new THREE.IcosahedronGeometry(0.2,0),appleSpots,p=>[p[0],p[2]],(p)=>{dummy.position.set(...p);dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();},M(0xd8352a));
  // berry bushes
  for(let t=0;t<20000&&bushList.length<700;t++){const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);if(h<1.3||h>26)continue;const b=biomeAt(x,z);
    if(b!=='forest'&&b!=='meadow'&&!(b==='marsh'&&rand()<0.4))continue;if(b==='meadow'&&rand()<0.6)continue;if(nearSite(x,z,1)||slopeAt(x,z)>0.6)continue;bushList.push({x,z,y:h,s:rr(0.8,1.2)});}
  instChunked(new THREE.IcosahedronGeometry(0.7,0),bushList,b=>[b.x,b.z],(b,i,m)=>{dummy.position.set(b.x,b.y+0.35,b.z);dummy.rotation.set(0,rand()*TAU,0);dummy.scale.set(b.s,b.s*0.75,b.s);dummy.updateMatrix();tmpC.setHex(0x3d7a35).offsetHSL(0,0,rr(-0.05,0.05));m.setColorAt(i,tmpC);});

  // rocks
  const rocks=[];
  for(let t=0;t<30000&&rocks.length<2600;t++){
    const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);
    if(h<0.4||nearSite(x,z,1))continue;
    const b=biomeAt(x,z);if(b==='meadow'&&rand()<0.4)continue;
    rocks.push({x,z,y:h,biome:b,sx:rr(0.5,2.2),sy:rr(0.4,1.4),sz:rr(0.5,2.2),r:rand()*TAU});
  }
  rockList.push(...rocks);
  const RC={meadow:0x8c877d,forest:0x77746a,desert:0xc08a56,marsh:0x6a6656,frost:0x9aa6b0,ember:0x2e2a28};
  instChunked(new THREE.DodecahedronGeometry(1,0),rocks,r=>[r.x,r.z],(r,i,m)=>{dummy.position.set(r.x,r.y-0.25*r.sy,r.z);dummy.rotation.set(rand(),r.r,rand()*0.3);dummy.scale.set(r.sx,r.sy,r.sz);dummy.updateMatrix();
    tmpC.setHex(RC[r.biome]).offsetHSL(0,0,rr(-0.08,0.06));m.setColorAt(i,tmpC);addCollider(r.x,r.z,Math.max(r.sx,r.sz)*0.85,r.y+r.sy*0.75);});

  // grass tufts / reeds
  const TC={meadow:0x6fb64a,forest:0x4f8f3c,desert:0xb59a55,marsh:0x6b7a3a,frost:0x9fb8a8,ember:0x5a3a2a};
  const tufts=[];
  for(let t=0;t<60000&&tufts.length<15000;t++){const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);if(h<0.4||h>30)continue;const b=biomeAt(x,z);
    if((b==='desert'||b==='ember')&&rand()<0.85)continue;if(b==='frost'&&rand()<0.5)continue;if(h<1.2&&b!=='marsh')continue;if(slopeAt(x,z)>0.6)continue;tufts.push([x,h,z,b]);}
  const tuftG=new THREE.ConeGeometry(0.13,0.6,3);tuftG.translate(0,0.28,0);
  instChunked(tuftG,tufts,p=>[p[0],p[2]],(p,i,m)=>{dummy.position.set(p[0],p[1],p[2]);dummy.rotation.set(rr(-0.2,0.2),rand()*TAU,rr(-0.2,0.2));const tall=p[3]==='marsh'?2.6:1;dummy.scale.set(1,rr(0.7,1.5)*tall,1);dummy.updateMatrix();
    tmpC.setHex(TC[p[3]]).offsetHSL(rr(-0.03,0.03),0,rr(-0.08,0.08));m.setColorAt(i,tmpC);});
  const fl=[];for(let t=0;t<30000&&fl.length<3500;t++){const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);if(h<1.5||h>22)continue;const b=biomeAt(x,z);if(b!=='meadow'&&b!=='forest'&&!(b==='frost'&&rand()<0.3))continue;fl.push([x,h,z,b]);}
  const fc=[0xfff06a,0xffffff,0xff8fb8,0xb8a6ff];
  instChunked(new THREE.IcosahedronGeometry(0.11,0),fl,p=>[p[0],p[2]],(p,i,m)=>{dummy.position.set(p[0],p[1]+0.2,p[2]);dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();tmpC.setHex(p[3]==='frost'?0x9fe6ff:fc[i%4]);m.setColorAt(i,tmpC);},new THREE.MeshBasicMaterial({color:0xffffff}));
}

// clouds
const clouds=[];
{
  const cm=new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true,fog:false,emissive:0x777777});
  for(let i=0;i<80;i++){const g=new THREE.Group();for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(rr(5,9),0),cm);m.position.set(k*rr(5,8)-10,rr(-1,2),rr(-3,3));m.scale.y=0.55;g.add(m);}
    g.position.set(rr(-HALF,HALF),rr(115,145),rr(-HALF,HALF));scene.add(g);clouds.push(g);}
}

// ------------------------------------------------------------ campfires
const campfires=[];
function makeCampfire(x,z,name,opt={}){
  const y=heightAt(x,z),g=new THREE.Group();g.position.set(x,y,z);
  const logM=M(0x6b4428),stoneM=M(0x8a857c);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,1.2,5),logM);l.rotation.set(Math.PI/2,i*Math.PI/3,0);l.rotation.order='YXZ';l.position.y=0.15;g.add(l);}
  for(let i=0;i<7;i++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(0.2,0),stoneM);const a=i/7*TAU;s.position.set(Math.cos(a)*0.75,0.08,Math.sin(a)*0.75);g.add(s);}
  const f1=new THREE.Mesh(new THREE.ConeGeometry(0.38,1.0,5),MG(0xff7a22));f1.position.y=0.6;g.add(f1);
  const f2=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.6,5),MG(0xffe08a));f2.position.y=0.5;g.add(f2);
  f1.visible=f2.visible=!!opt.lit;
  scene.add(g);addCollider(x,z,0.6,y+1);
  const c={x,z,y,g,f1,f2,found:!!opt.lit,lit:!!opt.lit,name,village:!!opt.village,enemy:!!opt.enemy};campfires.push(c);return c;
}

// ------------------------------------------------------------ villages
const VSTYLE={
  hearth:{wall:0xe8d9b8,roof:0xb0543a,flat:false},forest:{wall:0x8a6440,roof:0x3f6a3a,flat:false},desert:{wall:0xe2c08a,roof:0xc99a5c,flat:true},
  marsh:{wall:0x7a6a4a,roof:0x5e6b3a,flat:false},frost:{wall:0x7a5a3e,roof:0xeef3f8,flat:false},ember:{wall:0x4a3a36,roof:0x9a2e22,flat:false},
};
const houseList=[];
for(const v of villageDefs){
  const st=VSTYLE[v.id];
  v.fire=makeCampfire(v.x,v.z,v.name,{lit:true,village:true});
  const n=v.id==='hearth'?7:6,a0=rand()*TAU;
  for(let i=0;i<n;i++){
    const a=a0+i/n*TAU+rr(-0.15,0.15),r=rr(15,21),x=v.x+Math.cos(a)*r,z=v.z+Math.sin(a)*r,y=heightAt(x,z);
    const w=rr(4.2,6),d=rr(4.2,5.5),hh=rr(3,4),g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=-a+Math.PI/2;
    const body=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),M(st.wall));body.position.y=hh/2-0.3;g.add(body);
    if(st.flat){const top=new THREE.Mesh(new THREE.BoxGeometry(w+0.4,0.4,d+0.4),M(st.roof));top.position.y=hh;g.add(top);}
    else{const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*0.8,2.4,4),M(st.roof));roof.rotation.y=Math.PI/4;roof.position.y=hh+0.9;roof.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));g.add(roof);}
    const door=new THREE.Mesh(new THREE.BoxGeometry(1,1.8,0.1),M(0x3b2a1e));door.position.set(0,0.6,d/2+0.02);g.add(door);
    const win=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.7,0.1),MG(0xffd98a));win.position.set(w*0.28,hh*0.55,d/2+0.03);g.add(win);
    g.lookAt(v.x,y,v.z);
    scene.add(g);addCollider(x,z,Math.max(w,d)*0.58,y+hh+1);houseList.push({g,win});
  }
  // banner pole
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,6,5),M(0x5a4030));pole.position.set(v.x+3,heightAt(v.x+3,v.z+3)+3,v.z+3);scene.add(pole);
  const flag=new THREE.Mesh(new THREE.BoxGeometry(1.6,1,0.05),M(st.roof));flag.position.set(v.x+3.8,heightAt(v.x+3,v.z+3)+5.3,v.z+3);scene.add(flag);
}

// ------------------------------------------------------------ landmarks
for(const L of landmarkDefs){
  const y=heightAt(L.x,L.z),g=new THREE.Group();g.position.set(L.x,y,L.z);
  if(L.id==='hollowoak'){
    const tr=new THREE.Mesh(new THREE.CylinderGeometry(2.2,3.4,14,8),M(0x5a3f28));tr.position.y=7;g.add(tr);
    const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(9,0),M(0x2f6e2c));cr.position.y=17;cr.scale.y=0.7;g.add(cr);
    const hole=new THREE.Mesh(new THREE.BoxGeometry(1.6,2.6,0.6),MG(0x120a06));hole.position.set(0,1.3,2.9);g.add(hole);
    addCollider(L.x,L.z,3.3,y+14);
  } else if(L.id==='spire'){
    const sp=new THREE.Mesh(new THREE.OctahedronGeometry(3,0),MU(0x9fe6ff,0x2a6f8a));sp.scale.set(1,7,1);sp.position.y=18;g.add(sp);
    for(let i=0;i<7;i++){const a=i/7*TAU,s=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),MU(0xbff2ff,0x1f5f7a));s.scale.set(1,rr(2,4),1);s.position.set(Math.cos(a)*6,2,Math.sin(a)*6);s.rotation.z=rr(-0.3,0.3);g.add(s);addCollider(L.x+Math.cos(a)*6,L.z+Math.sin(a)*6,1,y+5);}
    addCollider(L.x,L.z,2.6,y+30);
  } else if(L.id==='gate'){
    const ob=M(0x1c1620),gl=MU(0xff6a1a,0x992200);
    for(const sx of [-4.5,4.5]){const p=new THREE.Mesh(new THREE.BoxGeometry(2,11,2),ob);p.position.set(sx,5.5,0);g.add(p);addCollider(L.x+sx,L.z,1.4,y+11);}
    const li=new THREE.Mesh(new THREE.BoxGeometry(12,1.6,2.4),ob);li.position.y=11.5;g.add(li);
    const rune=new THREE.Mesh(new THREE.BoxGeometry(6.5,9,0.2),new THREE.MeshBasicMaterial({color:0xff7a2a,transparent:true,opacity:0.35,side:THREE.DoubleSide}));rune.position.y=5.2;g.add(rune);
    const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(0.8,0),gl);orb.position.y=12.9;g.add(orb);
  } else if(L.id==='oasis'){
    const pool=new THREE.Mesh(new THREE.CircleGeometry(5,16),new THREE.MeshLambertMaterial({color:0x3fb0d0}));pool.rotation.x=-Math.PI/2;pool.position.y=0.12;g.add(pool);
    for(let i=0;i<8;i++){const a=i/8*TAU,hh=rr(1.5,5),c=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.65,hh,7),M(0xd9c08e));c.position.set(Math.cos(a)*8,hh/2,Math.sin(a)*8);g.add(c);addCollider(L.x+Math.cos(a)*8,L.z+Math.sin(a)*8,0.7,y+hh);}
  } else if(L.id==='chapel'){
    const st=M(0x7d7a6e);
    [[0,-4,9,0.8],[-4.2,0,0.8,8],[4.2,0,0.8,8]].forEach(([px,pz,w,d])=>{const hh=rr(2.5,4.5);const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),st);m.position.set(px,hh/2,pz);g.add(m);});
    addCollider(L.x,L.z-4,1.5,y+4);addCollider(L.x-3,L.z-4,1.5,y+4);addCollider(L.x+3,L.z-4,1.5,y+4);
    for(const pz of [-3,0,3]){addCollider(L.x-4.2,L.z+pz,1,y+4);addCollider(L.x+4.2,L.z+pz,1,y+4);}
    const tw=new THREE.Mesh(new THREE.BoxGeometry(2.4,9,2.4),st);tw.position.set(0,4.5,-5.5);g.add(tw);
    const bell=new THREE.Mesh(new THREE.ConeGeometry(0.7,1,8),M(0xb8902a));bell.position.set(0,8,-5.5);g.add(bell);
  } else if(L.id==='tower'){
    const st=M(0x9a958a);const t=new THREE.Mesh(new THREE.CylinderGeometry(3,3.4,16,10),st);t.position.y=8;g.add(t);
    for(let i=0;i<8;i++){const a=i/8*TAU,c=new THREE.Mesh(new THREE.BoxGeometry(1,1.2,1),st);c.position.set(Math.cos(a)*2.8,16.6,Math.sin(a)*2.8);g.add(c);}
    addCollider(L.x,L.z,3.4,y+17);
  }
  scene.add(g);
}

// ------------------------------------------------------------ lanterns
const lanterns=[];
const COL_CYAN=0x8ff0ff,COL_GOLD=0xffc94a;
for(const d of lanternDefs){
  const y=heightAt(d.x,d.z),g=new THREE.Group();g.position.set(d.x,y,d.z);
  const stone=M(0x9d978a),dark=M(0x6c675e);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.7,0.9,8),stone);base.position.y=0.3;g.add(base);
  const pil=new THREE.Mesh(new THREE.CylinderGeometry(0.65,0.9,3.2,6),dark);pil.position.y=2.3;g.add(pil);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(1.25,0.75,0.45,6),stone);cap.position.y=4.0;g.add(cap);
  const crystalMat=new THREE.MeshLambertMaterial({color:0x7fe9ff,emissive:0x2a8fa8,flatShading:true});
  const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(0.85,0),crystalMat);crystal.position.y=5.4;crystal.scale.y=1.4;g.add(crystal);
  const beamMat=new THREE.MeshBasicMaterial({color:COL_CYAN,transparent:true,opacity:0.26,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide});
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,400,12,1,true),beamMat);beam.position.y=205;g.add(beam);
  scene.add(g);addCollider(d.x,d.z,2.3,y+4.3);
  const plates=[];
  const a0=rand()*TAU;
  for(let k=0;k<2;k++){
    const a=a0+k*Math.PI,px=d.x+Math.cos(a)*d.plate,pz=d.z+Math.sin(a)*d.plate,py=heightAt(px,pz);
    const pg=new THREE.Group();pg.position.set(px,py,pz);
    const rim=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.5,0.3,8),stone);rim.position.y=0.05;pg.add(rim);
    const glowMat=new THREE.MeshBasicMaterial({color:0x2e6f7a});
    const glow=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.0,0.32,8),glowMat);glow.position.y=0.07;pg.add(glow);
    scene.add(pg);plates.push({x:px,z:pz,y:py,glowMat,pressed:false});
  }
  const fire=makeCampfire(d.x+Math.cos(a0+Math.PI/2)*4.5,d.z+Math.sin(a0+Math.PI/2)*4.5,d.name);
  lanterns.push({...d,y,g,crystal,crystalMat,beamMat,plates,lit:false,fire,hintT:0});
}
for(const f of wildFireDefs)makeCampfire(f.x,f.z,f.name);
