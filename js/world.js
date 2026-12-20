// ============================================================ world: era vegetation, settlements, landmarks, beacons, vehicles, planes, spaceships, portals
const appleTrees=[],treeList=[],rockList=[],bushList=[],clouds=[],campfires=[],houseList=[],lanterns=[];
const birds=[],critters=[],mounts=[],trafficCars=[],skyCraft=[],portals=[],territories=[];
let exitPortal=null,arenaGroup=null,arenaBeam=null;

const TREE_DENS={meadow:0.26,forest:0.9,desert:0.1,marsh:0.4,frost:0.38,ember:0.1};
const TREE_KINDS={
  meadow:[['round',0.8],['pine',0.2]],forest:[['round',0.45],['pine',0.55]],desert:[['cactus',0.75],['dead',0.25]],
  marsh:[['willow',0.75],['dead',0.25]],frost:[['snowpine',1]],ember:[['dead',1]],
};
function pickKind(b){const l=TREE_KINDS[b]||TREE_KINDS.meadow;let r=rand();for(const [k,w] of l){if((r-=w)<=0)return k;}return l[0][0];}

function makeCampfire(x,z,name,opt={}){
  const y=heightAt(x,z),g=new THREE.Group();g.position.set(x,y,z);
  const st=S_DEF();
  if(st.id==='future'){
    const pad=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.3,0.22,8),MS(0x28344c,0.3,0.75));pad.position.y=0.11;g.add(pad);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.06,6,16),MG(0x4ff6ff));ring.rotation.x=Math.PI/2;ring.position.y=0.22;g.add(ring);
    const f1=new THREE.Mesh(new THREE.OctahedronGeometry(0.42,0),MG(0x55f6ff));f1.position.y=0.85;g.add(f1);
    const f2=new THREE.Mesh(new THREE.OctahedronGeometry(0.24,0),MG(0xe08cff));f2.position.y=0.85;g.add(f2);
    f1.visible=f2.visible=!!opt.lit;
    worldGroup.add(g);addCollider(x,z,0.7,y+1);
    const c={x,z,y,g,f1,f2,found:!!opt.lit,lit:!!opt.lit,name,village:!!opt.village,enemy:!!opt.enemy};campfires.push(c);return c;
  }
  const logM=M(st.id==='modern'?0x484d56:0x6b4428),stoneM=M(st.id==='modern'?0x757b84:0x8a857c);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,1.2,5),logM);l.rotation.set(Math.PI/2,i*Math.PI/3,0);l.rotation.order='YXZ';l.position.y=0.15;g.add(l);}
  for(let i=0;i<7;i++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(0.2,0),stoneM);const a=i/7*TAU;s.position.set(Math.cos(a)*0.75,0.08,Math.sin(a)*0.75);g.add(s);}
  const f1=new THREE.Mesh(new THREE.ConeGeometry(0.38,1.0,5),MG(0xff7a22));f1.position.y=0.6;g.add(f1);
  const f2=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.6,5),MG(0xffe08a));f2.position.y=0.5;g.add(f2);
  f1.visible=f2.visible=!!opt.lit;
  worldGroup.add(g);addCollider(x,z,0.6,y+1);
  const c={x,z,y,g,f1,f2,found:!!opt.lit,lit:!!opt.lit,name,village:!!opt.village,enemy:!!opt.enemy};campfires.push(c);return c;
}

// ------------------------------------------------------------ vehicle / mount 3D builders
function makeHorseModel(coatCol){
  const g=new THREE.Group();g.rotation.order='YXZ';
  const coat=MS(coatCol,0.78,0.04),mane=MS(0x231a14,0.88,0),saddle=MS(0x6e2b20,0.75,0.08),gold=MS(0xd8ae3a,0.3,0.8),hoof=MS(0x28201c,0.8,0.1);
  const add=(geo,mat,x,y,z,par=g,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m;};
  const body=new THREE.Group();body.position.y=1.18;g.add(body);
  add(new THREE.CapsuleGeometry(0.36,0.92,6,10),coat,0,0,0,body,Math.PI/2);
  add(new THREE.BoxGeometry(0.62,0.16,0.58),saddle,0,0.32,-0.02,body);
  add(new THREE.BoxGeometry(0.66,0.08,0.12),gold,0,0.4,0.22,body);
  const neck=new THREE.Group();neck.position.set(0,0.18,0.56);body.add(neck);
  add(new THREE.CapsuleGeometry(0.16,0.52,5,8),coat,0,0.26,0.14,neck,0.42);
  add(new THREE.BoxGeometry(0.08,0.54,0.14),mane,0,0.3,0.02,neck,0.42);
  const head=new THREE.Group();head.position.set(0,0.56,0.28);neck.add(head);
  add(new THREE.BoxGeometry(0.24,0.26,0.52),coat,0,-0.02,0.14,head,0.22);
  for(const sx of [-0.09,0.09])add(new THREE.ConeGeometry(0.045,0.16,4),coat,sx,0.16,-0.02,head);
  const tail=new THREE.Group();tail.position.set(0,0.14,-0.68);body.add(tail);
  add(new THREE.CylinderGeometry(0.05,0.11,0.68,6),mane,0,-0.32,-0.1,tail,-0.35);
  const legs=[];
  for(const [sx,sz] of [[1,0.46],[-1,0.46],[1,-0.48],[-1,-0.48]]){
    const hip=new THREE.Group();hip.position.set(sx*0.22,-0.14,sz);body.add(hip);
    add(new THREE.CapsuleGeometry(0.09,0.44,4,7),coat,0,-0.25,0,hip);
    const knee=new THREE.Group();knee.position.set(0,-0.48,0);hip.add(knee);
    add(new THREE.CapsuleGeometry(0.068,0.42,4,7),coat,0,-0.24,0,knee);
    add(new THREE.CylinderGeometry(0.072,0.08,0.12,6),hoof,0,-0.48,0.01,knee);
    legs.push({hip,knee});
  }
  return {g,body,neck,head,tail,legs,wheels:[]};
}

function makeCarModel(col,isHover=false){
  const g=new THREE.Group();g.rotation.order='YXZ';
  const paint=MS(col,0.24,0.68),glass=MS(isHover?0x4ff6ff:0x9bd4f0,0.12,0.4,{transparent:true,opacity:0.35,depthWrite:false});
  const dark=MS(0x1f232c,0.75,0.25),chrome=MS(0xd8e0ea,0.2,0.88);
  const add=(geo,mat,x,y,z,par=g,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m;};
  const body=new THREE.Group();body.position.y=isHover?0.82:0.56;g.add(body);
  if(isHover){
    // Sleek neon hovercar / flying car with translucent canopy
    add(new THREE.BoxGeometry(1.72,0.46,3.45),paint,0,0,0,body);
    add(new THREE.BoxGeometry(1.42,0.28,1.25),paint,0,0.12,1.15,body,0.14);
    add(new THREE.BoxGeometry(1.46,0.46,1.65),glass,0,0.44,-0.12,body);
    // Neon trim rails & glowing hover thrusters
    const neon=MG(0x4ff6ff),mag=MG(0xff44cc);
    for(const sx of [-0.9,0.9]){
      add(new THREE.BoxGeometry(0.1,0.12,3.1),neon,sx,0,0,body);
      for(const sz of [1.05,-1.05]){
        add(new THREE.CylinderGeometry(0.28,0.34,0.18,10),dark,sx*0.86,-0.24,sz,body);
        add(new THREE.CylinderGeometry(0.22,0.22,0.08,10),neon,sx*0.86,-0.34,sz,body);
      }
    }
    add(new THREE.BoxGeometry(1.3,0.12,0.1),neon,0,0.08,1.76,body);
    add(new THREE.BoxGeometry(1.3,0.14,0.1),mag,0,0.06,-1.76,body);
    return {g,body,wheels:[],legs:[]};
  }
  // Modern open-top cruiser car so the seated driver is clearly visible
  add(new THREE.BoxGeometry(1.78,0.58,3.42),paint,0,0.12,0,body);
  add(new THREE.BoxGeometry(1.48,0.16,1.35),dark,0,0.34,-0.1,body); // seat interior
  add(new THREE.BoxGeometry(1.56,0.48,0.12),glass,0,0.62,0.62,body,-0.32); // angled windshield
  add(new THREE.BoxGeometry(1.62,0.08,0.12),chrome,0,0.86,0.54,body); // windshield frame
  for(const sx of [-0.76,0.76])add(new THREE.BoxGeometry(0.08,0.48,0.1),chrome,sx,0.62,0.58,body,-0.32);
  add(new THREE.BoxGeometry(1.62,0.08,0.1),chrome,0,0.84,-0.92,body); // rear rollbar
  for(const sx of [-0.76,0.76])add(new THREE.BoxGeometry(0.08,0.46,0.1),chrome,sx,0.62,-0.92,body);
  add(new THREE.BoxGeometry(1.84,0.18,0.22),chrome,0,-0.06,1.72,body);
  add(new THREE.BoxGeometry(1.84,0.18,0.22),chrome,0,-0.06,-1.72,body);
  for(const sx of [-0.56,0.56]){
    add(new THREE.BoxGeometry(0.32,0.16,0.08),MG(0xfff4c2),sx,0.2,1.72,body);
    add(new THREE.BoxGeometry(0.32,0.14,0.08),MG(0xff3838),sx,0.2,-1.72,body);
  }
  const wheels=[];
  for(const [sx,sz] of [[0.92,1.08],[-0.92,1.08],[0.92,-1.08],[-0.92,-1.08]]){
    const wg=new THREE.Group();wg.position.set(sx,-0.16,sz);body.add(wg);
    add(new THREE.CylinderGeometry(0.38,0.38,0.24,10),dark,0,0,0,wg,0,0,Math.PI/2);
    add(new THREE.CylinderGeometry(0.18,0.18,0.26,8),chrome,0,0,0,wg,0,0,Math.PI/2);
    wheels.push(wg);
  }
  return {g,body,wheels,legs:[]};
}

function makePlaneModel(col){
  const g=new THREE.Group();g.rotation.order='YXZ';
  const bodyM=MS(col,0.3,0.65),wingM=MS(0xe8eef6,0.35,0.5),glass=MS(0x284a6e,0.15,0.4);
  const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m;};
  add(new THREE.CylinderGeometry(0.45,0.62,6.2,10),bodyM,0,0,0,Math.PI/2);
  add(new THREE.ConeGeometry(0.45,1.6,10),bodyM,0,0,3.9,Math.PI/2);
  add(new THREE.BoxGeometry(8.4,0.16,1.6),wingM,0,-0.08,0.4);
  add(new THREE.BoxGeometry(2.8,0.12,0.85),wingM,0,0.18,-2.7);
  add(new THREE.BoxGeometry(0.16,1.5,1.1),bodyM,0,0.85,-2.7);
  add(new THREE.SphereGeometry(0.46,8,7),glass,0,0.35,1.8).scale.set(0.9,0.65,1.9);
  for(const sx of [-2.1,2.1]){
    add(new THREE.CylinderGeometry(0.28,0.24,1.2,8),MS(0x3a404c,0.4,0.7),sx,-0.32,0.75,Math.PI/2);
    add(new THREE.SphereGeometry(0.16,6,6),MG(sx>0?0x44ff77:0xff4444),sx*2.0,-0.08,0.4);
  }
  return g;
}

function makeSpaceshipModel(kind){
  const g=new THREE.Group();g.rotation.order='YXZ';
  const hull=MS(kind===0?0xd8e4f6:0x364468,0.22,0.84),trim=MS(0x1f2842,0.3,0.75);
  const glowC=MG(kind===0?0x4ff6ff:0xff55dd),glowE=MG(0x88ffaa);
  const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m;};
  if(kind===0){
    // Sleek starcruiser
    add(new THREE.ConeGeometry(1.5,6.8,6),hull,0,0,0.6,Math.PI/2);
    add(new THREE.BoxGeometry(7.2,0.22,2.2),trim,0,-0.1,-1.1);
    add(new THREE.BoxGeometry(1.1,0.42,2.6),glowC,0,0.48,0.4);
    for(const sx of [-1.2,0,1.2])add(new THREE.CylinderGeometry(0.32,0.4,0.8,8),glowC,sx,-0.05,-3.1,Math.PI/2);
    for(const sx of [-3.4,3.4])add(new THREE.BoxGeometry(0.24,0.18,2.2),glowE,sx,-0.05,-1.1);
  } else {
    // Glowing UFO / saucer starship
    const disc=add(new THREE.CylinderGeometry(3.4,4.0,0.75,16),hull,0,0,0);
    add(new THREE.SphereGeometry(1.7,12,8),MSU(0x4ff6ff,0.15,0.3,0x22d8ff,0.8),0,0.45,0).scale.set(1,0.55,1);
    add(new THREE.TorusGeometry(3.75,0.16,6,20),glowC,0,0,0,Math.PI/2);
    add(new THREE.CylinderGeometry(1.5,0.6,0.45,12),MG(0xff66ee),0,-0.5,0);
  }
  return g;
}

function makePortalMesh(x,z,color=0x55f6ff,scale=1){
  const y=heightAt(x,z),g=new THREE.Group();g.position.set(x,y,z);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(2.6*scale,3.1*scale,0.45,12),MS(0x28324a,0.3,0.8));base.position.y=0.22;g.add(base);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.3*scale,0.26*scale,10,24),MSU(color,0.2,0.5,color,0.9));ring.position.y=2.6*scale;g.add(ring);
  const inner=new THREE.Mesh(new THREE.CircleGeometry(2.05*scale,20),new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.42,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  inner.position.y=2.6*scale;g.add(inner);
  const spin=new THREE.Mesh(new THREE.TorusGeometry(1.55*scale,0.08*scale,6,18),MG(0xffffff));spin.position.y=2.6*scale;g.add(spin);
  worldGroup.add(g);
  return {g,ring,inner,spin,x,y,z};
}

// ------------------------------------------------------------ build full stage world
function buildWorldStage(st){
  appleTrees.length=0;treeList.length=0;rockList.length=0;bushList.length=0;
  clouds.length=0;campfires.length=0;houseList.length=0;lanterns.length=0;
  birds.length=0;critters.length=0;mounts.length=0;trafficCars.length=0;
  skyCraft.length=0;portals.length=0;territories.length=0;
  exitPortal=null;arenaGroup=null;arenaBeam=null;

  // --- vegetation & rocks (era-themed!)
  {
    const isFut=st.id==='future',isMod=st.id==='modern',isCave=st.id==='caveman';
    const trees=[];
    const maxTrees=isFut?3600:isMod?4400:6800;
    for(let t=0;t<65000&&trees.length<maxTrees;t++){
      const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);
      if(h<1.2||h>44)continue;
      if(slopeAt(x,z)>0.75)continue;
      if(roadRingWeight(x,z)>0.35)continue;
      const b=biomeAt(x,z);if(rand()>TREE_DENS[b])continue;
      if(b==='ember'&&lavaAt(x,z))continue;
      if(n3(x*0.012+50,z*0.012)<-0.2&&rand()>0.12&&b!=='forest')continue;
      if(nearSite(x,z,3))continue;
      let kind=pickKind(b);if(b==='meadow'&&h>18)kind='pine';
      trees.push({x,z,y:h,kind,biome:b,s:rr(0.8,1.38)*(isCave?1.25:b==='forest'?1.12:1),rot:rand()*TAU});
    }
    treeList.push(...trees);
    const trunkG=new THREE.CylinderGeometry(0.2,0.32,1.7,5);trunkG.translate(0,0.85,0);
    const roundG=isFut?new THREE.OctahedronGeometry(1.45,0):new THREE.IcosahedronGeometry(1.5,0);roundG.translate(0,2.9,0);
    const pineG=new THREE.ConeGeometry(1.35,3.8,6);pineG.translate(0,3.2,0);
    const capG=new THREE.ConeGeometry(0.75,1.5,6);capG.translate(0,4.45,0);
    const willowG=new THREE.IcosahedronGeometry(1.7,0);willowG.scale(1.15,0.7,1.15);willowG.translate(0,2.6,0);
    const cactG=new THREE.CylinderGeometry(0.32,0.36,2.8,7);cactG.translate(0,1.4,0);
    const armG=new THREE.CylinderGeometry(0.18,0.2,1.0,6);armG.translate(0.55,1.7,0);
    const deadG=new THREE.CylinderGeometry(0.12,0.3,3.2,5);deadG.translate(0,1.6,0);
    const branchG=new THREE.BoxGeometry(1.3,0.12,0.12);branchG.translate(0.5,2.3,0);
    const group=k=>trees.filter(t=>t.kind===k);
    const inst=(geo,list,colFn,scaleFn)=>{if(!list.length)return;
      instChunked(geo,list,t=>[t.x,t.z],(t,i,m)=>{dummy.position.set(t.x,t.y-0.1,t.z);dummy.rotation.set(0,t.rot,0);if(scaleFn)scaleFn(t);else dummy.scale.setScalar(t.s);dummy.updateMatrix();tmpC.setHex(colFn(t));m.setColorAt(i,tmpC);});};
    const v=(hex,a=0.05)=>{tmpC.setHex(hex).offsetHSL(rr(-0.02,0.02),0,rr(-a,a));return tmpC.getHex();};
    inst(trunkG,trees.filter(t=>t.kind!=='cactus'&&t.kind!=='dead'),t=>isFut?0x3a4d70:t.kind==='willow'?0x4f3d2a:0x7a5236);
    inst(roundG,group('round'),t=>isFut?v(t.biome==='desert'?0xc866ff:0x36e6d8):v(t.biome==='forest'?0x3f8a34:0x4f9a3a));
    inst(pineG,group('pine'),t=>isFut?v(0x2898c8):v(0x2f6f45),t=>dummy.scale.set(t.s,t.s*rr(0.9,1.25),t.s));
    inst(pineG,group('snowpine'),t=>isFut?v(0x4a78a8):v(0x2d5a48),t=>dummy.scale.set(t.s,t.s*1.1,t.s));
    inst(capG,group('snowpine'),t=>isFut?v(0x9ff6ff,0.02):v(0xf4f8fb,0.02),t=>dummy.scale.set(t.s,t.s*1.1,t.s));
    inst(willowG,group('willow'),t=>isFut?v(0x42c4a8):v(0x4d6132));
    inst(cactG,group('cactus'),t=>isFut?v(0x8a52e0):v(0x4f8a3e));
    inst(armG,group('cactus'),t=>isFut?v(0x8a52e0):v(0x4f8a3e));
    inst(deadG,group('dead'),t=>isFut?0x364060:t.biome==='ember'?0x2a2220:0x6b5a48);
    inst(branchG,group('dead'),t=>isFut?0x48e6ff:t.biome==='ember'?0x2a2220:0x6b5a48);
    for(const t of trees){const r=t.kind==='cactus'?0.4:0.45;addCollider(t.x,t.z,r*t.s,t.y+5);}

    const appleSpots=[];
    for(const t of group('round')){if(rand()<0.18){appleTrees.push(t);for(let k=0;k<3;k++){const a=rand()*TAU;appleSpots.push([t.x+Math.cos(a)*1.1*t.s,t.y+2.6*t.s+rr(-0.4,0.5),t.z+Math.sin(a)*1.1*t.s]);}}}
    instChunked(new THREE.IcosahedronGeometry(0.2,0),appleSpots,p=>[p[0],p[2]],p=>{dummy.position.set(...p);dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();},M(isFut?0x55f6ff:0xd8352a));

    for(let t=0;t<16000&&bushList.length<550;t++){const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);if(h<1.3||h>26||roadRingWeight(x,z)>0.3)continue;const b=biomeAt(x,z);
      if(b!=='forest'&&b!=='meadow'&&!(b==='marsh'&&rand()<0.4))continue;if(b==='meadow'&&rand()<0.6)continue;if(nearSite(x,z,1)||slopeAt(x,z)>0.6)continue;bushList.push({x,z,y:h,s:rr(0.8,1.2)});}
    instChunked(new THREE.IcosahedronGeometry(0.7,0),bushList,b=>[b.x,b.z],(b,i,m)=>{dummy.position.set(b.x,b.y+0.35,b.z);dummy.rotation.set(0,rand()*TAU,0);dummy.scale.set(b.s,b.s*0.75,b.s);dummy.updateMatrix();tmpC.setHex(isFut?0x2a8898:0x3d7a35).offsetHSL(0,0,rr(-0.05,0.05));m.setColorAt(i,tmpC);});

    // rocks
    const rocks=[];
    for(let t=0;t<24000&&rocks.length<2000;t++){
      const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);
      if(h<0.4||nearSite(x,z,2)||roadRingWeight(x,z)>0.35)continue;
      const b=biomeAt(x,z);if(b==='meadow'&&rand()<0.45)continue;
      rocks.push({x,z,y:h,biome:b,sx:rr(0.5,2.2),sy:rr(0.4,1.4),sz:rr(0.5,2.2),r:rand()*TAU});
    }
    rockList.push(...rocks);
    const RC=isFut?{meadow:0x3c4c6a,forest:0x344a5e,desert:0x584a78,marsh:0x2e4a52,frost:0x7aa4c8,ember:0x42244a}:{meadow:0x8c877d,forest:0x77746a,desert:0xc08a56,marsh:0x6a6656,frost:0x9aa6b0,ember:0x2e2a28};
    instChunked(new THREE.DodecahedronGeometry(1,0),rocks,r=>[r.x,r.z],(r,i,m)=>{dummy.position.set(r.x,r.y-0.25*r.sy,r.z);dummy.rotation.set(rand(),r.r,rand()*0.3);dummy.scale.set(r.sx,r.sy,r.sz);dummy.updateMatrix();
      tmpC.setHex(RC[r.biome]).offsetHSL(0,0,rr(-0.08,0.06));m.setColorAt(i,tmpC);addCollider(r.x,r.z,Math.max(r.sx,r.sz)*0.85,r.y+r.sy*0.75);});

    // grass tufts / flowers
    const TC=isFut?{meadow:0x38d4d8,forest:0x48e6aa,desert:0xb870ff,marsh:0x38c4a0,frost:0x88d8ff,ember:0xff44aa}:{meadow:0x6fb64a,forest:0x4f8f3c,desert:0xb59a55,marsh:0x6b7a3a,frost:0x9fb8a8,ember:0x5a3a2a};
    const tufts=[];
    for(let t=0;t<42000&&tufts.length<10000;t++){const x=rr(-HALF,HALF),z=rr(-HALF,HALF),h=heightAt(x,z);if(h<0.4||h>30||roadRingWeight(x,z)>0.35)continue;const b=biomeAt(x,z);
      if((b==='desert'||b==='ember')&&rand()<0.85)continue;if(b==='frost'&&rand()<0.5)continue;if(h<1.2&&b!=='marsh')continue;if(slopeAt(x,z)>0.6)continue;tufts.push([x,h,z,b]);}
    const tuftG=new THREE.ConeGeometry(0.13,0.6,3);tuftG.translate(0,0.28,0);
    instChunked(tuftG,tufts,p=>[p[0],p[2]],(p,i,m)=>{dummy.position.set(p[0],p[1],p[2]);dummy.rotation.set(rr(-0.2,0.2),rand()*TAU,rr(-0.2,0.2));const tall=p[3]==='marsh'?2.6:1;dummy.scale.set(1,rr(0.7,1.5)*tall,1);dummy.updateMatrix();
      tmpC.setHex(TC[p[3]]).offsetHSL(rr(-0.03,0.03),0,rr(-0.08,0.08));m.setColorAt(i,tmpC);});
  }

  // --- clouds
  {
    const cm=new THREE.MeshLambertMaterial({color:st.id==='future'?0x6888cc:0xffffff,flatShading:true,fog:false,emissive:st.id==='future'?0x2a366a:0x777777});
    for(let i=0;i<60;i++){const g=new THREE.Group();for(let k=0;k<4;k++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(rr(5,9),0),cm);m.position.set(k*rr(5,8)-10,rr(-1,2),rr(-3,3));m.scale.y=0.55;g.add(m);}
      g.position.set(rr(-HALF,HALF),rr(118,148),rr(-HALF,HALF));worldGroup.add(g);clouds.push(g);}
  }

  // --- villages (5 completely different architectural styles!)
  for(const v of villageDefs){
    v.fire=makeCampfire(v.x,v.z,v.name,{lit:true,village:true});
    const n=v.id==='hearth'?7:5,a0=rand()*TAU;
    for(let i=0;i<n;i++){
      const a=a0+i/n*TAU+rr(-0.15,0.15),r=rr(15,22),x=v.x+Math.cos(a)*r,z=v.z+Math.sin(a)*r,y=heightAt(x,z);
      const g=new THREE.Group();g.position.set(x,y,z);
      let colR=3.2,topY=y+5;
      if(v.style==='caveman'){
        // Hide-draped prehistoric tipi tent & bone stakes
        const cone=new THREE.Mesh(new THREE.ConeGeometry(3.0,4.8,7),M(0xa87a4e));cone.position.y=2.3;g.add(cone);
        const rim=new THREE.Mesh(new THREE.CylinderGeometry(2.9,3.1,0.5,7),M(0x6e4a2e));rim.position.y=0.25;g.add(rim);
        for(let p=0;p<3;p++){const stP=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.12,5.6,5),M(0xe8dec8));stP.position.y=2.8;stP.rotation.set(0.28,p*TAU/3,0);g.add(stP);}
        const door=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.8,0.2),MG(0x1e140c));door.position.set(0,0.9,2.4);g.add(door);
        colR=3.0;topY=y+5;
      } else if(v.style==='ancient'){
        // Classical sandstone & white-marble temple villa
        const w=rr(4.8,6.4),d=rr(4.6,5.8),hh=rr(3.4,4.4);
        const body=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),M(0xe8d9b8));body.position.y=hh/2;g.add(body);
        const roof=new THREE.Mesh(new THREE.BoxGeometry(w+0.6,0.55,d+0.6),M(0xc98a4a));roof.position.y=hh+0.25;g.add(roof);
        for(const sx of [-w*0.36,w*0.36]){const col=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.28,hh,7),M(0xf6f0e2));col.position.set(sx,hh/2,d/2+0.35);g.add(col);}
        const door=new THREE.Mesh(new THREE.BoxGeometry(1.2,2.1,0.12),M(0x4a2f1a));door.position.set(0,1.05,d/2+0.04);g.add(door);
        colR=Math.max(w,d)*0.58;topY=y+hh+1;
      } else if(v.style==='medieval'){
        // Stone & timber medieval house / turret keep
        const w=rr(4.5,6.0),d=rr(4.5,5.5),hh=rr(3.6,4.8);
        const body=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),M(i%2===0?0x9c968c:0xd8ccb4));body.position.y=hh/2;g.add(body);
        const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*0.82,2.8,4),M(i%2===0?0x7a2e28:0x365278));roof.rotation.y=Math.PI/4;roof.position.y=hh+1.3;g.add(roof);
        const door=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.0,0.12),M(0x3b2618));door.position.set(0,1.0,d/2+0.04);g.add(door);
        const win=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.85,0.1),MG(0xffd87a));win.position.set(w*0.26,hh*0.58,d/2+0.05);g.add(win);
        colR=Math.max(w,d)*0.58;topY=y+hh+2.5;
      } else if(v.style==='modern'){
        // Modern skyscrapers, glass office blocks & steel hangars
        const w=rr(5.2,7.4),d=rr(5.2,7.0),hh=v.id==='hearth'?rr(10,19):rr(6.5,13);
        const bCol=pick([0x6b7a8c,0x8c96a2,0x526072,0xa2988c]);
        const body=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),MS(bCol,0.45,0.35));body.position.y=hh/2;g.add(body);
        const cap=new THREE.Mesh(new THREE.BoxGeometry(w+0.3,0.45,d+0.3),MS(0x3a404c,0.5,0.5));cap.position.y=hh+0.2;g.add(cap);
        for(let fl=1;fl<Math.floor(hh/2.4);fl++){
          const band=new THREE.Mesh(new THREE.BoxGeometry(w+0.08,0.85,d+0.08),MG(fl%2?0x9fe4ff:0xffe49c));
          band.position.y=fl*2.4+0.5;g.add(band);
        }
        const door=new THREE.Mesh(new THREE.BoxGeometry(1.6,2.2,0.14),MS(0x1f2836,0.2,0.6));door.position.set(0,1.1,d/2+0.04);g.add(door);
        colR=Math.max(w,d)*0.6;topY=y+hh+1;
      } else {
        // Future neon chrome megacity spires & holo-towers
        const rad=rr(2.6,3.8),hh=v.id==='hearth'?rr(14,25):rr(9,17);
        const body=new THREE.Mesh(new THREE.CylinderGeometry(rad*0.72,rad,hh,8),MS(0x283654,0.22,0.84));body.position.y=hh/2;g.add(body);
        const neonC=i%2===0?0x4ff6ff:0xff55dd;
        for(let rY=3;rY<hh-1;rY+=3.8){
          const ring=new THREE.Mesh(new THREE.TorusGeometry(rad*0.92,0.12,6,14),MG(neonC));
          ring.rotation.x=Math.PI/2;ring.position.y=rY;g.add(ring);
        }
        const spire=new THREE.Mesh(new THREE.ConeGeometry(rad*0.5,4.2,6),MSU(neonC,0.2,0.4,neonC,0.9));spire.position.y=hh+2.0;g.add(spire);
        colR=rad*1.05;topY=y+hh+4;
      }
      g.lookAt(v.x,y,v.z);
      worldGroup.add(g);addCollider(x,z,colR,topY);houseList.push({g});
    }
    // Village banner / antenna / holo-sign
    const bx=v.x+3.5,bz=v.z+3.5,by=heightAt(bx,bz);
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.1,7,6),M(st.id==='future'?0x4ff6ff:0x5a4030));pole.position.set(bx,by+3.5,bz);worldGroup.add(pole);
    const flag=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.1,0.06),st.id==='future'?MG(0x4ff6ff):M(st.id==='modern'?0x3a82d8:0xd45a3a));flag.position.set(bx+0.9,by+6.2,bz);worldGroup.add(flag);
  }

  // --- Medieval Hostile Enemy Territories (stone walls, corner watchtowers, red banners)
  for(const T of territoryDefs){
    const g=new THREE.Group();g.position.set(T.x,T.h,T.z);
    const stM=M(0x6e6a64),darkSt=M(0x4a4642),redB=M(0xc92a2a);
    const R=22;
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2+Math.PI/4;
      const tx=Math.cos(a)*R,tz=Math.sin(a)*R;
      const tw=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.8,11,8),stM);tw.position.set(tx,5.5,tz);g.add(tw);
      const top=new THREE.Mesh(new THREE.ConeGeometry(2.8,3.2,8),M(0x7a2424));top.position.set(tx,12.4,tz);g.add(top);
      const ban=new THREE.Mesh(new THREE.BoxGeometry(1.4,2.8,0.08),redB);ban.position.set(tx*0.86,8.2,tz*0.86);g.add(ban);
      addCollider(T.x+tx,T.z+tz,2.8,T.h+12);
    }
    // Perimeter walls with open front & back gates
    for(let s=0;s<4;s++){
      const a=s*Math.PI/2;
      for(const off of [-8.5,8.5]){
        const wx=Math.cos(a)*16.5-Math.sin(a)*off,wz=Math.sin(a)*16.5+Math.cos(a)*off;
        const w=new THREE.Mesh(new THREE.BoxGeometry(s%2?1.6:10,5.2,s%2?10:1.6),darkSt);
        w.position.set(wx,2.6,wz);g.add(w);
        addCollider(T.x+wx,T.z+wz,3.2,T.h+5.5);
      }
    }
    const sign=textSprite('⚔ Territory','#ff6a5a',42);sign.scale.set(5,2.5,1);sign.position.set(0,15,0);g.add(sign);
    worldGroup.add(g);
    territories.push({...T,g});
  }

  // --- Era Landmarks
  for(const L of landmarkDefs){
    const y=heightAt(L.x,L.z),g=new THREE.Group();g.position.set(L.x,y,L.z);
    if(st.id==='caveman'){
      // Giant prehistoric mammoth ribcage arch & monoliths
      for(let i=-2;i<=2;i++){
        const rib=new THREE.Mesh(new THREE.TorusGeometry(4.5,0.42,6,14,Math.PI),M(0xeae2ce));
        rib.position.set(0,0.4,i*2.4);g.add(rib);
      }
      addCollider(L.x-4.2,L.z,1.2,y+5);addCollider(L.x+4.2,L.z,1.2,y+5);
    } else if(st.id==='ancient'){
      // Stepped sandstone pyramid / obelisk
      if(L.idx%2===0){
        for(let step=0;step<5;step++){
          const sz=12-step*2.1;
          const b=new THREE.Mesh(new THREE.BoxGeometry(sz,2.2,sz),M(0xdec082));b.position.y=step*2.1+1.1;g.add(b);
        }
        addCollider(L.x,L.z,5.8,y+11);
      } else {
        const ob=new THREE.Mesh(new THREE.CylinderGeometry(0.6,1.5,16,4),M(0xe6cfa0));ob.position.y=8;g.add(ob);
        const tip=new THREE.Mesh(new THREE.ConeGeometry(0.6,1.6,4),MS(0xffd166,0.25,0.85));tip.position.y=16.8;g.add(tip);
        addCollider(L.x,L.z,1.8,y+18);
      }
    } else if(st.id==='medieval'){
      // Tall stone castle watchtower
      const tw=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.7,16,10),M(0x88847c));tw.position.y=8;g.add(tw);
      for(let i=0;i<8;i++){const a=i/8*TAU,c=new THREE.Mesh(new THREE.BoxGeometry(1,1.4,1),M(0x6e6a62));c.position.set(Math.cos(a)*3.0,16.6,Math.sin(a)*3.0);g.add(c);}
      addCollider(L.x,L.z,3.8,y+17);
    } else if(st.id==='modern'){
      // Tall steel radio/radar tower
      const tw=new THREE.Mesh(new THREE.CylinderGeometry(0.35,1.8,22,6),MS(0xc93a32,0.5,0.6));tw.position.y=11;g.add(tw);
      const dish=new THREE.Mesh(new THREE.CylinderGeometry(2.8,0.6,1.2,12),MS(0xe8eef4,0.3,0.5));dish.position.set(0,18,1.2);dish.rotation.x=Math.PI/3;g.add(dish);
      const blink=new THREE.Mesh(new THREE.SphereGeometry(0.45,8,8),MG(0xff3838));blink.position.y=22.4;g.add(blink);
      addCollider(L.x,L.z,2.0,y+22);
    } else {
      // Future floating quantum reactor spire
      const base=new THREE.Mesh(new THREE.CylinderGeometry(2.6,3.4,1.2,8),MS(0x26324c,0.3,0.8));base.position.y=0.6;g.add(base);
      const core=new THREE.Mesh(new THREE.OctahedronGeometry(2.6,0),MSU(0x55f6ff,0.15,0.3,0x33ddff,1.0));core.position.y=9;g.add(core);
      const r1=new THREE.Mesh(new THREE.TorusGeometry(4.4,0.22,8,20),MG(0xff55dd));r1.position.y=9;r1.rotation.x=0.7;g.add(r1);
      addCollider(L.x,L.z,3.2,y+6);
    }
    worldGroup.add(g);
  }

  // --- Grand Challenge & Boss Arena
  if(arenaDef){
    const A=arenaDef,y=heightAt(A.x,A.z);
    arenaGroup=new THREE.Group();arenaGroup.position.set(A.x,y,A.z);
    const pCol=st.id==='future'?0x2a3a5c:st.id==='modern'?0x58606e:st.id==='ancient'?0xe6d4ae:0x767066;
    const gCol=st.id==='future'?0xff55dd:st.id==='modern'?0xffaa33:0xffd166;
    for(let i=0;i<10;i++){
      const a=i/10*TAU,px=Math.cos(a)*23,pz=Math.sin(a)*23;
      const pil=new THREE.Mesh(new THREE.CylinderGeometry(0.9,1.15,7.5,7),MS(pCol,0.65,0.2));pil.position.set(px,3.75,pz);arenaGroup.add(pil);
      const cap=new THREE.Mesh(new THREE.OctahedronGeometry(0.75,0),MG(gCol));cap.position.set(px,8.2,pz);arenaGroup.add(cap);
      addCollider(A.x+px,A.z+pz,1.2,y+8);
    }
    const floorRing=new THREE.Mesh(new THREE.RingGeometry(19,21.5,32),new THREE.MeshBasicMaterial({color:gCol,transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false}));
    floorRing.rotation.x=-Math.PI/2;floorRing.position.y=0.14;arenaGroup.add(floorRing);
    const beamMat=new THREE.MeshBasicMaterial({color:0xffaa33,transparent:true,opacity:0.3,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide});
    arenaBeam=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,420,14,1,true),beamMat);arenaBeam.position.y=210;arenaBeam.visible=false;arenaGroup.add(arenaBeam);
    worldGroup.add(arenaGroup);
    makeCampfire(A.x+27,A.z,'Arena · '+A.name,{lit:true});
  }

  // --- 3 Era Beacons (dual co-op plates)
  const COL_CYAN=0x8ff0ff,COL_GOLD=0xffc94a;
  for(const d of lanternDefs){
    const y=heightAt(d.x,d.z),g=new THREE.Group();g.position.set(d.x,y,d.z);
    const stone=M(st.id==='future'?0x2a3a58:st.id==='modern'?0x687280:0x9d978a);
    const dark=M(st.id==='future'?0x1b2640:0x6c675e);
    const base=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.7,0.9,8),stone);base.position.y=0.3;g.add(base);
    const pil=new THREE.Mesh(new THREE.CylinderGeometry(0.65,0.9,3.4,6),dark);pil.position.y=2.3;g.add(pil);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(1.25,0.75,0.45,6),stone);cap.position.y=4.1;g.add(cap);
    const crystalMat=new THREE.MeshLambertMaterial({color:0x7fe9ff,emissive:0x2a8fa8,flatShading:true});
    const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(0.9,0),crystalMat);crystal.position.y=5.5;crystal.scale.y=1.4;g.add(crystal);
    const beamMat=new THREE.MeshBasicMaterial({color:COL_CYAN,transparent:true,opacity:0.28,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide});
    const beam=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,400,12,1,true),beamMat);beam.position.y=205;g.add(beam);
    worldGroup.add(g);addCollider(d.x,d.z,2.3,y+4.4);
    const plates=[];
    const a0=rand()*TAU;
    for(let k=0;k<2;k++){
      const a=a0+k*Math.PI,px=d.x+Math.cos(a)*d.plate,pz=d.z+Math.sin(a)*d.plate,py=heightAt(px,pz);
      const pg=new THREE.Group();pg.position.set(px,py,pz);
      const rim=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.5,0.3,8),stone);rim.position.y=0.05;pg.add(rim);
      const glowMat=new THREE.MeshBasicMaterial({color:0x2e6f7a});
      const glow=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.0,0.32,8),glowMat);glow.position.y=0.07;pg.add(glow);
      worldGroup.add(pg);plates.push({x:px,z:pz,y:py,glowMat,pressed:false});
    }
    const fire=makeCampfire(d.x+Math.cos(a0+Math.PI/2)*4.5,d.z+Math.sin(a0+Math.PI/2)*4.5,d.name);
    lanterns.push({...d,y,g,crystal,crystalMat,beamMat,plates,lit:false,fire,hintT:0});
  }
  for(const f of wildFireDefs)makeCampfire(f.x,f.z,f.name);

  // --- Stage 3: Rideable Medieval Horses
  if(st.features.horses){
    const hCols=[0x7a4b2a,0x362a24,0xd8cbb8,0x8f5630,0x5a3a22];
    const spots=[{x:villageDefs[0].x-7,z:villageDefs[0].z+8},{x:villageDefs[0].x+8,z:villageDefs[0].z+8}];
    for(let i=1;i<villageDefs.length;i++)spots.push({x:villageDefs[i].x+6,z:villageDefs[i].z+7});
    spots.forEach((sp,idx)=>{
      const y=heightAt(sp.x,sp.z),hm=makeHorseModel(hCols[idx%hCols.length]);
      hm.g.position.set(sp.x,y,sp.z);worldGroup.add(hm.g);
      const sh=makeShadow(0.95);updateShadow(sh,sp.x,y,sp.z,0.95,false);
      mounts.push({kind:'horse',name:'Warhorse',label:'Warhorse',seatY:1.5,speed:19.5,jumpV:12.5,rider:null,pos:new THREE.Vector3(sp.x,y,sp.z),vel:new THREE.Vector3(),facing:rand()*TAU,walkP:0,sh,...hm});
    });
  }

  // --- Stage 4: Drivable Modern Cars & Cruising Highway Traffic
  if(st.features.cars){
    const cCols=[0xd93a32,0x2a78d8,0xf0b832,0x3aa86b,0xe8eef4];
    const spots=[{x:villageDefs[0].x-8,z:villageDefs[0].z+10},{x:villageDefs[0].x+9,z:villageDefs[0].z+10}];
    for(let i=1;i<villageDefs.length;i++)spots.push({x:villageDefs[i].x+8,z:villageDefs[i].z+8});
    spots.forEach((sp,idx)=>{
      const y=heightAt(sp.x,sp.z),cm=makeCarModel(cCols[idx%cCols.length],false);
      cm.g.position.set(sp.x,y,sp.z);worldGroup.add(cm.g);
      const sh=makeShadow(1.65);updateShadow(sh,sp.x,y,sp.z,1.65,false);
      mounts.push({kind:'car',name:'Cruiser Car',label:'Cruiser Car',seatY:0.98,speed:24.5,jumpV:7.5,rider:null,pos:new THREE.Vector3(sp.x,y,sp.z),vel:new THREE.Vector3(),facing:rand()*TAU,walkP:0,sh,...cm});
    });
    // Cruising traffic cars on paved highway ring r=265
    for(let i=0;i<14;i++){
      const ang=i/14*TAU,dir=i%2?1:-1,r=265+(dir>0?4:-4);
      const cm=makeCarModel(cCols[i%cCols.length],false);
      worldGroup.add(cm.g);
      trafficCars.push({r,ang,dir,spd:0.068*dir,alt:0,hover:false,...cm});
    }
  }

  // --- Stage 5: Drivable Flying Cars, Sky-Lane Traffic & Teleportation Warp Portals
  if(st.features.flyingCars){
    const fCols=[0x2c4278,0x682c8a,0x1f6e86,0x8a2c68,0x3050a8];
    const spots=[{x:villageDefs[0].x-8,z:villageDefs[0].z+10},{x:villageDefs[0].x+9,z:villageDefs[0].z+10}];
    for(let i=1;i<villageDefs.length;i++)spots.push({x:villageDefs[i].x+8,z:villageDefs[i].z+8});
    spots.forEach((sp,idx)=>{
      const y=heightAt(sp.x,sp.z),cm=makeCarModel(fCols[idx%fCols.length],true);
      cm.g.position.set(sp.x,y,sp.z);worldGroup.add(cm.g);
      const sh=makeShadow(1.65);updateShadow(sh,sp.x,y,sp.z,1.65,false);
      mounts.push({kind:'hovercar',name:'Flying Hovercar',label:'Flying Hovercar',seatY:1.05,speed:28.5,jumpV:14,hover:true,rider:null,pos:new THREE.Vector3(sp.x,y,sp.z),vel:new THREE.Vector3(),facing:rand()*TAU,walkP:0,sh,...cm});
    });
    // Flying cars zipping along elevated sky-lanes
    for(let i=0;i<18;i++){
      const ang=i/18*TAU,dir=i%2?1:-1,r=(i%3===0?475:265)+(dir>0?6:-6),alt=14+(i%4)*8;
      const cm=makeCarModel(fCols[i%fCols.length],true);
      worldGroup.add(cm.g);
      trafficCars.push({r,ang,dir,spd:(0.085+(i%3)*0.02)*dir,alt,hover:true,...cm});
    }
  }
  if(st.features.portals){
    // 3 linked Warp Portal pairs connecting Neo-Hearth Prime hub to the 3 outer sectors!
    const pCols=[0x4ff6ff,0xff55dd,0x88ff66];
    for(let i=0;i<3;i++){
      const hubA=i*TAU/3+0.4,hx=villageDefs[0].x+Math.cos(hubA)*12,hz=villageDefs[0].z+Math.sin(hubA)*12;
      const dest=lanterns[i]||villageDefs[i+1];
      const ox=dest.x+10,oz=dest.z+10;
      const pA=makePortalMesh(hx,hz,pCols[i],0.95);
      const pB=makePortalMesh(ox,oz,pCols[i],0.95);
      pA.target=pB;pB.target=pA;pA.label='Warp → '+dest.name;pB.label='Warp → '+villageDefs[0].name;
      portals.push(pA,pB);
    }
  }

  // --- Sky craft (Pterosaurs / Birds / Modern Planes / Future Spaceships)
  {
    let wSeed=918273+st.seed%997;
    const wr=()=>((wSeed=(wSeed*16807)%2147483647)-1)/2147483646;
    const wrr=(a,b)=>a+wr()*(b-a);
    const add=(geo,mat,x,y,z,par,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m;};

    if(st.features.sky==='planes'){
      const pCols=[0xd8e2ec,0xc93b32,0x346eb8,0xe8a838];
      for(let i=0;i<10;i++){
        const g=makePlaneModel(pCols[i%pCols.length]);g.scale.setScalar(1.35);worldGroup.add(g);
        skyCraft.push({kind:'plane',g,cx:wrr(-260,260),cz:wrr(-260,260),rad:wrr(160,440),ang:wr()*TAU,alt:wrr(48,88),spd:wrr(0.11,0.18)*(i%2?1:-1),phase:wr()*TAU});
      }
    } else if(st.features.sky==='spaceships'){
      for(let i=0;i<12;i++){
        const g=makeSpaceshipModel(i%2);g.scale.setScalar(i%2?1.6:1.9);worldGroup.add(g);
        skyCraft.push({kind:'spaceship',g,cx:wrr(-280,280),cz:wrr(-280,280),rad:wrr(140,460),ang:wr()*TAU,alt:wrr(44,96),spd:wrr(0.12,0.22)*(i%2?1:-1),phase:wr()*TAU});
      }
    } else {
      const isPtero=st.features.sky==='ptero';
      const gullM=MS(isPtero?0x7a5c44:0xf4f6f8,0.75,0.02),hawkM=MS(isPtero?0x8a4a32:0x6e4e35,0.82,0.02),tipM=MS(0x2e2a2c,0.8,0.02),beakM=MS(0xe6a632,0.5,0.05);
      for(let i=0;i<14;i++){
        const coastal=i<6,mat=coastal?gullM:hawkM,g=new THREE.Group();g.rotation.order='YXZ';
        add(new THREE.CapsuleGeometry(0.11,0.36,4,7),mat,0,0,0,g,Math.PI/2);
        add(new THREE.SphereGeometry(0.1,7,6),mat,0,0.04,0.24,g);
        add(new THREE.ConeGeometry(0.04,isPtero?0.26:0.12,4),beakM,0,0.02,0.38,g,Math.PI/2);
        if(isPtero)add(new THREE.ConeGeometry(0.05,0.22,4),hawkM,0,0.12,0.14,g,-0.9);
        const wgs=[];
        for(const sx of [-1,1]){
          const wIn=new THREE.Group();wIn.position.set(sx*0.08,0.04,0.04);g.add(wIn);
          add(new THREE.BoxGeometry(isPtero?0.68:0.46,0.026,0.24),mat,sx*(isPtero?0.34:0.23),0,-0.02,wIn);
          const wOut=new THREE.Group();wOut.position.set(sx*(isPtero?0.68:0.46),0,-0.02);wIn.add(wOut);
          add(new THREE.BoxGeometry(isPtero?0.62:0.44,0.02,0.16),tipM,sx*(isPtero?0.31:0.22),0,-0.04,wOut,0,-sx*0.18,0);
          wgs.push({in:wIn,out:wOut,sx});
        }
        const v=villageDefs[i%villageDefs.length];
        const cx=coastal?Math.cos(i*0.8)*500:v.x+wrr(-60,60),cz=coastal?Math.sin(i*0.8)*500:v.z+wrr(-60,60);
        const rad=wrr(35,85),ang=wr()*TAU,alt=wrr(22,42),spd=wrr(0.18,0.3)*(wr()<0.5?1:-1);
        g.scale.setScalar(isPtero?1.85:(coastal?1.0:1.25));worldGroup.add(g);
        birds.push({g,wgs,cx,cz,rad,ang,alt,spd,phase:wr()*TAU,flapT:wr()*6});
      }
    }

    // Ground wildlife (rabbits & deer in natural eras)
    if(st.id!=='future'){
      const rCols=[0xcbb59d,0x9a7d65,0xe6dfd5,0x7d6552];
      const rWhite=MS(0xf7f5f0,0.9,0),rEye=MS(0x181418,0.12,0.1),rPink=MS(0xe8a8a8,0.75,0);
      for(let k=0,tries=0;k<16&&tries<1400;tries++){
        const a=wr()*TAU,r=wrr(22,250),x=Math.cos(a)*r,z=Math.sin(a)*r,h=heightAt(x,z);
        const b=biomeAt(x,z);if(h<1.6||h>26||(b!=='meadow'&&b!=='forest')||slopeAt(x,z)>0.55||roadRingWeight(x,z)>0.3)continue;
        const fur=MS(rCols[k%rCols.length],0.9,0),g=new THREE.Group();g.rotation.order='YXZ';
        const body=new THREE.Group();body.position.y=0.22;g.add(body);
        add(new THREE.SphereGeometry(0.18,9,8),fur,0,0,0,body).scale.set(0.95,0.88,1.25);
        add(new THREE.SphereGeometry(0.085,7,6),rWhite,0,0.03,-0.22,body);
        const head=new THREE.Group();head.position.set(0,0.12,0.18);body.add(head);
        add(new THREE.SphereGeometry(0.125,9,8),fur,0,0,0,head);
        add(new THREE.SphereGeometry(0.025,5,5),rPink,0,-0.01,0.12,head);
        const ears=[];
        for(const sx of [-1,1]){add(new THREE.SphereGeometry(0.024,6,6),rEye,sx*0.075,0.03,0.09,head);const er=new THREE.Group();er.position.set(sx*0.055,0.1,-0.02);head.add(er);add(new THREE.CapsuleGeometry(0.028,0.15,4,6),fur,0,0.1,0,er,-0.12,0,-sx*0.18).scale.z=0.6;ears.push(er);}
        const hind=[];
        for(const sx of [-1,1]){const lg=new THREE.Group();lg.position.set(sx*0.12,-0.08,-0.08);body.add(lg);add(new THREE.CapsuleGeometry(0.055,0.1,4,6),fur,0,-0.06,0.04,lg,0.8);hind.push(lg);}
        g.position.set(x,h,z);g.visible=false;worldGroup.add(g);
        const sh=makeShadow(0.28);sh.visible=false;
        critters.push({kind:'rabbit',g,body,head,ears,legs:hind,sh,x,z,y:h,hx:x,hz:z,wx:x,wz:z,facing:wr()*TAU,vx:0,vz:0,hopT:wr(),pauseT:wrr(1,4),phase:wr()*TAU});k++;
      }
      const dFur=MS(0xa87a52,0.88,0),dBelly=MS(0xe8dcc8,0.88,0),dDark=MS(0x3a2a20,0.82,0.04),dAnt=MS(0xd8ccb4,0.72,0.04);
      for(let k=0,tries=0;k<8&&tries<1200;tries++){
        const a=wr()*TAU,r=wrr(36,280),x=Math.cos(a)*r,z=Math.sin(a)*r,h=heightAt(x,z);
        const b=biomeAt(x,z);if(h<1.8||h>26||(b!=='meadow'&&b!=='forest')||nearSite(x,z,14)||slopeAt(x,z)>0.5||roadRingWeight(x,z)>0.3)continue;
        const g=new THREE.Group();g.rotation.order='YXZ';
        const body=new THREE.Group();body.position.y=0.96;body.rotation.order='YXZ';g.add(body);
        add(new THREE.CapsuleGeometry(0.26,0.68,5,10),dFur,0,0,0,body,Math.PI/2);
        add(new THREE.CapsuleGeometry(0.2,0.58,4,8),dBelly,0,-0.08,0,body,Math.PI/2);
        const tail=new THREE.Group();tail.position.set(0,0.12,-0.52);body.add(tail);add(new THREE.ConeGeometry(0.075,0.22,5),dBelly,0,-0.04,-0.08,tail,-0.8);
        const neck=new THREE.Group();neck.position.set(0,0.14,0.44);body.add(neck);add(new THREE.CapsuleGeometry(0.11,0.38,4,8),dFur,0,0.22,0.1,neck,0.35);
        const head=new THREE.Group();head.position.set(0,0.46,0.18);neck.add(head);
        add(new THREE.SphereGeometry(0.14,9,8),dFur,0,0.02,0.04,head).scale.set(0.85,0.9,1.15);
        add(new THREE.CapsuleGeometry(0.068,0.16,4,7),dFur,0,-0.02,0.22,head,Math.PI/2);add(new THREE.SphereGeometry(0.036,6,6),dDark,0,-0.01,0.32,head);
        const ears=[];
        for(const sx of [-1,1]){add(new THREE.SphereGeometry(0.03,6,6),rEye,sx*0.095,0.05,0.14,head);const er=new THREE.Group();er.position.set(sx*0.1,0.12,-0.02);head.add(er);add(new THREE.ConeGeometry(0.05,0.18,5),dFur,0,0.08,0,er,-0.1,0,-sx*0.5);ears.push(er);
          if(k%2===0){add(new THREE.CylinderGeometry(0.018,0.028,0.38,5),dAnt,sx*0.08,0.28,0.02,head,-0.15,0,-sx*0.42);add(new THREE.ConeGeometry(0.018,0.18,4),dAnt,sx*0.18,0.4,0.08,head,0.35,0,-sx*0.75);}}
        const legs=[];
        for(const [sx,sz] of [[1,0.34],[-1,0.34],[1,-0.38],[-1,-0.38]]){const hip=new THREE.Group();hip.position.set(sx*0.16,-0.12,sz);body.add(hip);add(new THREE.CapsuleGeometry(0.06,0.34,4,7),dFur,0,-0.2,0,hip);const knee=new THREE.Group();knee.position.set(0,-0.4,0);hip.add(knee);add(new THREE.CapsuleGeometry(0.042,0.36,4,7),dFur,0,-0.2,0,knee);add(new THREE.CylinderGeometry(0.042,0.048,0.08,6),dDark,0,-0.41,0.01,knee);legs.push({hip,knee});}
        g.position.set(x,h,z);g.visible=false;worldGroup.add(g);const sh=makeShadow(0.75);sh.visible=false;
        critters.push({kind:'deer',g,body,neck,head,tail,ears,legs,sh,x,z,y:h,hx:x,hz:z,wx:x,wz:z,facing:wr()*TAU,vx:0,vz:0,walkP:wr()*TAU,pauseT:wrr(2,6),fleeT:0,phase:wr()*TAU});k++;
      }
    }
  }
}

function spawnExitPortal(){
  if(exitPortal||!arenaDef)return;
  exitPortal=makePortalMesh(arenaDef.x,arenaDef.z,0xffd166,1.45);
  const next=STAGES[curStage+1];
  const lbl=textSprite(next?`→ ${next.name}`:'✦ Victory Gate','#ffe49c',44);
  lbl.scale.set(7.5,3.2,1);lbl.position.y=7.2;exitPortal.g.add(lbl);
  burst(arenaDef.x,arenaDef.h+3,arenaDef.z,0xffd166,45,10,1.4,4);
}

function updateWildlife(dt,t){
  // Soaring birds / pterosaurs
  for(const b of birds){
    b.ang+=b.spd*dt;
    const x=b.cx+Math.cos(b.ang)*b.rad,z=b.cz+Math.sin(b.ang)*b.rad;
    const near=players.some(p=>Math.abs(p.pos.x-x)<240&&Math.abs(p.pos.z-z)<240)||!started;
    b.g.visible=near;if(!near)continue;
    const yaw=Math.atan2(-Math.sin(b.ang)*b.spd,Math.cos(b.ang)*b.spd);
    const glideCycle=Math.sin(t*0.55+b.phase),flapping=glideCycle>0.25;
    if(flapping)b.flapT+=dt*10;
    const fl=flapping?Math.sin(b.flapT)*0.75:Math.sin(t*1.2+b.phase)*0.08,flOut=flapping?Math.sin(b.flapT-0.55)*0.55:-0.1;
    b.wgs.forEach(w=>{w.in.rotation.z=w.sx*fl;w.out.rotation.z=w.sx*flOut;});
    const baseY=Math.max(heightAt(x,z),WATER)+b.alt+Math.sin(t*0.7+b.phase)*3.5-(flapping?fl*0.25:0);
    b.g.position.set(x,baseY,z);b.g.rotation.y=yaw;b.g.rotation.z=b.spd>0?-0.22:0.22;b.g.rotation.x=flapping?-0.06:0.04;
  }

  // Planes (Modern) & Spaceships (Future)
  for(const sc of skyCraft){
    sc.ang+=sc.spd*dt;
    const x=sc.cx+Math.cos(sc.ang)*sc.rad,z=sc.cz+Math.sin(sc.ang)*sc.rad;
    const yaw=Math.atan2(-Math.sin(sc.ang)*sc.spd,Math.cos(sc.ang)*sc.spd);
    const y=Math.max(heightAt(x,z),WATER)+sc.alt+Math.sin(t*0.8+sc.phase)*3.2;
    sc.g.position.set(x,y,z);sc.g.rotation.y=yaw;sc.g.rotation.z=sc.spd>0?-0.24:0.24;
    if(sc.kind==='spaceship'&&rand()<dt*4)burst(x,y,z,0x55f6ff,1,1.5,0.4,0);
  }

  // Cruising Modern highway traffic cars & Future neon flying cars
  for(const tc of trafficCars){
    tc.ang+=tc.spd*dt;
    const x=Math.cos(tc.ang)*tc.r,z=Math.sin(tc.ang)*tc.r;
    const near=players.some(p=>Math.abs(p.pos.x-x)<230&&Math.abs(p.pos.z-z)<230)||!started;
    tc.g.visible=near;if(!near)continue;
    const y=(tc.hover?Math.max(heightAt(x,z),6)+tc.alt+Math.sin(t*2.4+tc.ang*3)*0.8:heightAt(x,z));
    const yaw=Math.atan2(-Math.sin(tc.ang)*tc.spd,Math.cos(tc.ang)*tc.spd);
    tc.g.position.set(x,y,z);tc.g.rotation.y=yaw;
    for(const w of tc.wheels)w.rotation.x+=dt*14;
  }

  // Spinning Future Warp Portals & Stage Exit Portal
  for(const pt of portals){
    pt.spin.rotation.z+=dt*2.4;pt.ring.rotation.z-=dt*0.8;
    for(const p of players){
      if(p.downed||p.portalCd>0)continue;
      if(Math.hypot(p.pos.x-pt.x,p.pos.z-pt.z)<2.3&&Math.abs(p.pos.y-pt.y)<3.5){
        const dst=pt.target;
        p.portalCd=2.5;
        const tx=dst.x+2.8,tz=dst.z+2.8,ty=heightAt(tx,tz);
        burst(p.pos.x,p.pos.y+1.4,p.pos.z,0x55f6ff,22,7,0.7,2);
        p.pos.set(tx,ty,tz);p.vel.set(0,0,0);
        if(p.mount){p.mount.pos.copy(p.pos);p.mount.vel.set(0,0,0);}
        burst(tx,ty+1.4,tz,0xff55dd,22,7,0.7,2);
        toast(p,`🌀 Warped! ${pt.label}`,2.2);
      }
    }
  }
  if(exitPortal){
    exitPortal.spin.rotation.z+=dt*3.2;exitPortal.ring.rotation.z-=dt*1.2;
    if(started&&!paused&&!stageClearShown){
      for(const p of players){
        if(!p.downed&&Math.hypot(p.pos.x-exitPortal.x,p.pos.z-exitPortal.z)<3.6){
          showStageClear();break;
        }
      }
    }
  }

  // Idle parked mounts (gentle breathing / hover bob)
  for(const mt of mounts){
    if(mt.rider)continue;
    const near=players.some(p=>Math.abs(p.pos.x-mt.pos.x)<180&&Math.abs(p.pos.z-mt.pos.z)<180);
    mt.g.visible=near;mt.sh.visible=near;if(!near)continue;
    const by=mt.hover?Math.sin(t*3+mt.pos.x)*0.18:0;
    mt.g.position.set(mt.pos.x,mt.pos.y+by,mt.pos.z);mt.g.rotation.y=mt.facing;
    if(mt.kind==='horse'){mt.neck.rotation.x=Math.sin(t*1.6+mt.pos.x)*0.08;mt.tail.rotation.z=Math.sin(t*2.8+mt.pos.z)*0.15;}
    updateShadow(mt.sh,mt.pos.x,mt.pos.y+by,mt.pos.z,mt.kind==='horse'?0.95:1.65,false);
  }

  // Ground critters
  for(const c of critters){
    let nearP=null,bestD=1e9;
    for(const p of players){const d=Math.hypot(p.pos.x-c.x,p.pos.z-c.z);if(d<bestD){bestD=d;nearP=p;}}
    const vis=bestD<115;c.g.visible=vis;c.sh.visible=vis;if(!vis)continue;
    const k=1-Math.exp(-9*dt);
    let tx=c.wx,tz=c.wz,sp=0,fleeing=false;
    const fleeR=c.kind==='rabbit'?7.5:11;
    if(nearP&&bestD<fleeR){fleeing=true;const dx=c.x-nearP.pos.x,dz=c.z-nearP.pos.z,d=Math.hypot(dx,dz)||1;tx=c.x+dx/d*12;tz=c.z+dz/d*12;sp=c.kind==='rabbit'?6.8:8.6;c.pauseT=0;}
    else{c.pauseT-=dt;const wd=Math.hypot(c.wx-c.x,c.wz-c.z);if(wd>0.6)sp=c.kind==='rabbit'?2.0:2.2;
      else if(c.pauseT<=0){c.pauseT=rr(2.5,6.5);const a=rand()*TAU,r=rr(3,14),nx=c.hx+Math.cos(a)*r,nz=c.hz+Math.sin(a)*r;if(heightAt(nx,nz)>1.5&&!lavaAt(nx,nz)){c.wx=nx;c.wz=nz;}}}
    let mx=0,mz=0;
    if(sp>0){const dx=tx-c.x,dz=tz-c.z,d=Math.hypot(dx,dz);if(d>0.4){mx=dx/d*sp;mz=dz/d*sp;c.facing+=angleDiff(c.facing,Math.atan2(dx,dz))*Math.min(1,9*dt);}}
    c.vx=lerp(c.vx,mx,1-Math.exp(-8*dt));c.vz=lerp(c.vz,mz,1-Math.exp(-8*dt));
    const nx=c.x+c.vx*dt,nz=c.z+c.vz*dt;
    if(heightAt(nx,nz)>1.2&&!lavaAt(nx,nz)){c.x=nx;c.z=nz;}
    c.y=heightAt(c.x,c.z);
    const spd=Math.hypot(c.vx,c.vz);
    if(c.kind==='rabbit'){
      let hopY=0;
      if(spd>0.35){c.hopT+=dt*(fleeing?3.4:2.2);const ph=c.hopT%1;hopY=Math.sin(ph*Math.PI)*(fleeing?0.52:0.26);c.body.rotation.x=lerp(-0.42,0.36,ph);c.legs.forEach(l=>l.rotation.x=Math.sin(ph*Math.PI)*1.1);}
      else{c.body.rotation.x=lerp(c.body.rotation.x,0,k);c.legs.forEach(l=>l.rotation.x=lerp(l.rotation.x,0,k));c.head.rotation.x=0.18+Math.sin(t*7+c.phase)*0.1;}
      c.ears.forEach((er,i)=>er.rotation.x=(fleeing?-0.45:0.1)+Math.sin(t*5+i+c.phase)*0.12);
      c.g.position.set(c.x,c.y+hopY,c.z);c.g.rotation.y=c.facing;updateShadow(c.sh,c.x,c.y+hopY,c.z,0.28,false);
    } else {
      const moving=clamp(spd/1.2,0,1),bound=smoothstep(3.5,7.5,spd);c.walkP+=dt*(spd>0.3?spd*1.7:0);
      const s=Math.sin(c.walkP),p0=[s,lerp(-s,Math.sin(c.walkP+0.4),bound),lerp(-s,-s,bound),lerp(s,-Math.sin(c.walkP+0.4),bound)];
      c.legs.forEach((lg,i)=>{lg.hip.rotation.x=p0[i]*moving*(0.5+bound*0.45);lg.knee.rotation.x=(i<2?-0.1:0.15)+Math.max(0,(i<2?-Math.cos(c.walkP):Math.cos(c.walkP)))*moving*(0.5+bound*0.4)*(i<2?-1:1);});
      c.body.position.y=0.96+Math.abs(s)*0.08*moving*(1+bound);c.body.rotation.x=s*0.16*bound;
      const grazing=moving<0.15&&Math.sin(t*0.5+c.phase)>-0.1;
      c.neck.rotation.x=lerp(c.neck.rotation.x,grazing?1.22:(fleeing?-0.15:0.08),1-Math.exp(-5*dt));
      c.head.rotation.x=lerp(c.head.rotation.x,grazing?0.25+Math.sin(t*6+c.phase)*0.08:0,k);
      c.head.rotation.y=lerp(c.head.rotation.y,grazing?Math.sin(t*1.2+c.phase)*0.25:Math.sin(t*0.9+c.phase)*0.3,k);
      c.tail.rotation.x=lerp(c.tail.rotation.x,fleeing?1.15:0,k);
      c.g.position.set(c.x,c.y,c.z);c.g.rotation.y=c.facing;updateShadow(c.sh,c.x,c.y,c.z,0.75,false);
    }
  }
}

buildWorldStage(STAGES[0]);
