// ============================================================ monsters: types, models, spawning, AI, projectiles
const ETYPES={
  thornling:{name:'Thornling',model:'thorn',col:0x6b3f8f,acc:0x2f5d3a,hp:3,dmg:2,speed:5.2,reach:1.9,windup:0.55,aggro:21,radius:0.55,scale:1,drops:{meat:0.6},coins:[1,3]},
  brute:{name:'Thorn Brute',model:'thorn',club:true,col:0x8c3b2e,acc:0x3a2a1e,hp:8,dmg:4,speed:3.7,reach:2.9,windup:0.85,aggro:18,radius:0.95,scale:1.75,heavy:true,drops:{meat:1,'meat ':1},coins:[4,8]},
  slime:{name:'Moss Slime',model:'slime',col:0x6fcf5a,hp:4,dmg:2,speed:4,reach:1.8,windup:0.5,aggro:16,radius:0.6,scale:1,ai:'hop',drops:{herb:0.2,berry:0.3},coins:[1,3]},
  boar:{name:'Bristleback Boar',model:'boar',col:0x7a5a44,hp:5,dmg:3,speed:7.5,reach:2,windup:0.4,aggro:0,radius:0.8,scale:1,passive:true,drops:{meat:1,'meat ':0.6},coins:[0,1]},
  spider:{name:'Gloom Spider',model:'spider',col:0x3a3040,hp:4,dmg:2,speed:6.5,reach:2,windup:0.45,aggro:22,radius:0.8,scale:1,coins:[2,4],drops:{mushroom:0.3}},
  bat:{name:'Dusk Bat',model:'bat',col:0x4a3a5a,hp:2,dmg:1,speed:7,reach:1.8,windup:0.35,aggro:24,radius:0.5,scale:1,fly:2.2,nocturnal:true,coins:[1,2]},
  skeleton:{name:'Bone Archer',model:'skeleton',col:0xe8e2d0,hp:4,dmg:2,speed:4.2,reach:1.8,windup:0.8,aggro:26,radius:0.5,scale:1,ai:'ranged',proj:'arrow',range:20,nocturnal:true,coins:[2,5]},
  scuttler:{name:'Sand Scuttler',model:'crab',col:0xd08a4a,hp:4,dmg:2,speed:6.8,reach:1.9,windup:0.45,aggro:20,radius:0.7,scale:1,coins:[2,4],drops:{meat:0.4}},
  golem:{name:'Dune Golem',model:'golem',col:0xc99a5c,acc:0xffd166,hp:14,dmg:5,speed:2.8,reach:2.9,windup:1.0,aggro:17,radius:1.1,scale:1.5,heavy:true,coins:[6,12],drops:{ore:1}},
  dustwraith:{name:'Dust Wraith',model:'wraith',col:0xd9c08e,hp:4,dmg:2,speed:4.5,reach:1.8,windup:0.8,aggro:26,radius:0.5,scale:1,fly:0.8,ai:'ranged',proj:'sand',range:18,coins:[3,6]},
  wolf:{name:'Frost Wolf',model:'wolf',col:0xcfd8e0,hp:5,dmg:3,speed:8.2,reach:2,windup:0.4,aggro:24,radius:0.7,scale:1,coins:[2,5],drops:{meat:0.7}},
  icewraith:{name:'Ice Wraith',model:'wraith',col:0x9fe6ff,hp:5,dmg:2,speed:4.5,reach:1.8,windup:0.8,aggro:26,radius:0.5,scale:1,fly:1,ai:'ranged',proj:'frost',range:20,coins:[3,6],drops:{crystal:0.5}},
  yeti:{name:'Snow Yeti',model:'golem',col:0xeef3f8,acc:0x9fe6ff,hp:16,dmg:5,speed:3.4,reach:2.9,windup:0.9,aggro:18,radius:1.1,scale:1.6,heavy:true,coins:[6,12],drops:{meat:1,crystal:0.5}},
  toad:{name:'Mire Toad',model:'toad',col:0x5a7a3a,hp:6,dmg:3,speed:4.5,reach:2.1,windup:0.55,aggro:18,radius:0.8,scale:1,ai:'hop',coins:[2,5],drops:{herb:0.5,meat:0.3}},
  bogling:{name:'Bogling',model:'thorn',col:0x4a6a3a,acc:0x2a3a1e,hp:4,dmg:2,speed:5,reach:1.9,windup:0.55,aggro:20,radius:0.55,scale:1,coins:[1,3],drops:{herb:0.3}},
  imp:{name:'Ember Imp',model:'imp',col:0xe04a2a,hp:4,dmg:2,speed:5,reach:1.8,windup:0.7,aggro:26,radius:0.5,scale:1,fly:1.2,ai:'ranged',proj:'fire',range:19,coins:[3,6],drops:{ember:0.4}},
  magmagolem:{name:'Magma Golem',model:'golem',col:0x2e2624,acc:0xff6a1a,hp:18,dmg:6,speed:3,reach:3,windup:1.0,aggro:18,radius:1.1,scale:1.6,heavy:true,coins:[8,14],drops:{ember:1}},
  // bosses
  brambleking:{name:'The Bramble King',model:'thorn',club:true,col:0x4a2a1a,acc:0x6fbf4a,hp:60,dmg:5,speed:4.2,reach:4.6,windup:1.0,aggro:26,radius:2,scale:3.4,boss:true,heavy:true,slam:true,coins:[60,60],weapon:'thornreaver'},
  colossus:{name:'The Dune Colossus',model:'golem',col:0xd9b47a,acc:0xffd166,hp:80,dmg:6,speed:3.2,reach:5,windup:1.1,aggro:26,radius:2.2,scale:3.2,boss:true,heavy:true,slam:true,coins:[80,80],weapon:'sunsplitter'},
  bogmother:{name:'The Bog Mother',model:'toad',col:0x3f5a2a,hp:70,dmg:5,speed:4.5,reach:4.5,windup:0.9,aggro:26,radius:2.2,scale:3.4,ai:'hop',boss:true,heavy:true,volley:'poison',coins:[70,70],weapon:'mirestaff'},
  alpha:{name:'The Frost Alpha',model:'wolf',col:0xf4f8fb,hp:70,dmg:5,speed:9,reach:3.8,windup:0.7,aggro:28,radius:1.6,scale:2.6,boss:true,heavy:true,slam:true,volley:'frost',coins:[80,80],weapon:'frostfang'},
  titan:{name:'The Magma Titan',model:'golem',col:0x2a2220,acc:0xff5a1a,hp:100,dmg:7,speed:3,reach:5.2,windup:1.1,aggro:28,radius:2.3,scale:3.6,boss:true,heavy:true,slam:true,volley:'fire',coins:[120,120],weapon:'moonblade'},
};

// ------------------------------------------------------------ models
function buildMonster(T){
  const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);
  const bodyMat=MU(T.col),acc=M(T.acc||0x2a2230),dark=M(0x2a2230),eyeM=MG(T.model==='spider'||T.model==='imp'?0xff3a2a:T.model==='wraith'?0xbff8ff:0xffe066);
  const add=(geo,mat,x,y,z,par=inner)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;};
  const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  let body,legs=[],wings=[];
  switch(T.model){
    case 'thorn':{body=add(new THREE.IcosahedronGeometry(0.55,0),bodyMat,0,0.75,0);body.scale.set(1,0.9,1);
      for(let i=0;i<5;i++){const c=add(new THREE.ConeGeometry(0.1,0.45,4),acc,0,0,0,body);const a=i/5*TAU;c.position.set(Math.cos(a)*0.28,0.37,Math.sin(a)*0.28-0.08);c.rotation.set(Math.sin(a)*0.6,0,-Math.cos(a)*0.6);}
      for(const sx of [-0.17,0.17])add(box(0.1,0.12,0.05),eyeM,sx,0.88,0.47);
      for(const sx of [-0.2,0.2])legs.push(add(box(0.16,0.35,0.18),dark,sx,0.17,0));
      if(T.club){const c=add(new THREE.CylinderGeometry(0.09,0.2,1.1,5),M(0x5a3b22),0.62,0.75,0.25);c.rotation.x=0.9;}
      if(T.boss){for(let i=0;i<5;i++){const c=add(new THREE.ConeGeometry(0.07,0.35,4),M(0xffd166),Math.cos(i/5*TAU)*0.22,1.32,Math.sin(i/5*TAU)*0.22);}}
      break;}
    case 'slime':{const m=new THREE.MeshLambertMaterial({color:T.col,flatShading:true,transparent:true,opacity:0.85});body=add(new THREE.IcosahedronGeometry(0.6,1),m,0,0.5,0);body.scale.set(1,0.8,1);
      bodyMat.dispose();g.userData.mat=m;add(new THREE.IcosahedronGeometry(0.25,0),M(0x2f7a2a),0,0.45,0);
      for(const sx of [-0.18,0.18])add(box(0.1,0.14,0.05),MG(0x1d1a22),sx,0.62,0.52);break;}
    case 'boar':{body=add(box(0.8,0.75,1.3),bodyMat,0,0.75,0);add(box(0.55,0.5,0.5),bodyMat,0,0.85,0.85);add(box(0.3,0.25,0.2),M(0xd8a08a),0,0.75,1.15);
      for(const sx of [-0.18,0.18]){const t=add(new THREE.ConeGeometry(0.05,0.3,4),M(0xf5efe0),sx,0.7,1.15);t.rotation.x=-1.1;add(box(0.07,0.07,0.04),MG(0x111111),sx,0.95,1.1);}
      add(box(0.12,0.3,0.4),M(0x3a2a1e),0,1.2,0.1);
      for(const [sx,sz] of [[-0.28,0.4],[0.28,0.4],[-0.28,-0.4],[0.28,-0.4]])legs.push(add(box(0.18,0.45,0.18),dark,sx,0.22,sz));break;}
    case 'spider':{body=add(new THREE.IcosahedronGeometry(0.4,0),bodyMat,0,0.6,0.25);add(new THREE.IcosahedronGeometry(0.58,0),bodyMat,0,0.75,-0.55);
      add(box(0.2,0.04,0.3),M(0xb02a2a),0,1.28,-0.55);
      for(const sx of [-0.12,0.12])add(box(0.08,0.08,0.05),eyeM,sx,0.7,0.62);
      for(let i=0;i<8;i++){const side=i<4?-1:1,k=i%4,l=add(box(1.1,0.07,0.07),dark,side*0.55,0.55,0.4-k*0.3);l.rotation.z=side*0.5;l.rotation.y=(k-1.5)*0.35*side;legs.push(l);}break;}
    case 'bat':{body=add(new THREE.IcosahedronGeometry(0.28,0),bodyMat,0,0.4,0);
      for(const sx of [-1,1]){const w=new THREE.Group();w.position.set(sx*0.2,0.45,0);inner.add(w);const m=new THREE.Mesh(box(0.9,0.04,0.5),M(0x2e2440));m.position.x=sx*0.45;w.add(m);wings.push(w);}
      for(const sx of [-0.1,0.1])add(box(0.06,0.06,0.04),MG(0xff5a5a),sx,0.48,0.26);
      for(const sx of [-0.12,0.12])add(new THREE.ConeGeometry(0.06,0.2,4),M(0x2e2440),sx,0.7,0);break;}
    case 'skeleton':{const bone=bodyMat;body=add(box(0.4,0.55,0.22),bone,0,1.1,0);add(new THREE.IcosahedronGeometry(0.22,0),bone,0,1.6,0);
      for(const sx of [-0.08,0.08])add(box(0.06,0.06,0.04),MG(0xff5a2a),sx,1.62,0.2);
      for(const sx of [-0.12,0.12])legs.push(add(box(0.08,0.75,0.08),bone,sx,0.42,0));
      for(const sx of [-0.28,0.28])add(box(0.07,0.6,0.07),bone,sx,1.05,0.05);
      const b=add(new THREE.TorusGeometry(0.45,0.03,4,10,Math.PI),M(0x6b4428),0.32,1.05,0.25);b.rotation.set(0,Math.PI/2,Math.PI/2);break;}
    case 'crab':{body=add(box(1,0.4,0.8),bodyMat,0,0.45,0);
      for(const sx of [-0.45,0.45]){add(box(0.3,0.25,0.4),bodyMat,sx,0.5,0.6);add(box(0.06,0.25,0.06),dark,sx*0.4,0.75,0.3);add(box(0.08,0.08,0.06),MG(0x111111),sx*0.4,0.9,0.3);}
      for(let i=0;i<6;i++){const side=i<3?-1:1,k=i%3,l=add(box(0.6,0.07,0.07),dark,side*0.6,0.3,0.2-k*0.25);l.rotation.z=side*0.6;legs.push(l);}break;}
    case 'golem':{const accE=MU(T.acc,T.acc);body=add(box(1.2,1.2,0.8),bodyMat,0,1.45,0);add(box(0.55,0.5,0.5),bodyMat,0,2.3,0.1);
      for(const sx of [-0.12,0.12])add(box(0.1,0.08,0.04),accE,sx,2.35,0.36);
      add(box(0.5,0.12,0.05),accE,0,1.5,0.41);add(box(0.12,0.6,0.05),accE,0.2,1.35,0.41);
      for(const sx of [-0.85,0.85]){const a=add(box(0.42,1.3,0.42),bodyMat,sx,1.25,0);legs.push(a);}
      for(const sx of [-0.3,0.3])legs.push(add(box(0.4,0.85,0.45),dark,sx,0.43,0));break;}
    case 'wolf':{body=add(box(0.55,0.55,1.25),bodyMat,0,0.8,0);add(box(0.42,0.4,0.45),bodyMat,0,1.05,0.75);add(box(0.22,0.18,0.3),bodyMat,0,0.95,1.05);
      for(const sx of [-0.12,0.12]){add(new THREE.ConeGeometry(0.07,0.2,4),bodyMat,sx,1.32,0.7);add(box(0.06,0.06,0.04),MG(0x6fdcff),sx,1.1,0.98);}
      const t=add(box(0.12,0.12,0.6),bodyMat,0,0.95,-0.85);t.rotation.x=0.5;
      for(const [sx,sz] of [[-0.18,0.45],[0.18,0.45],[-0.18,-0.45],[0.18,-0.45]])legs.push(add(box(0.14,0.55,0.14),M(0x8a96a0),sx,0.27,sz));break;}
    case 'wraith':{const robe=new THREE.MeshLambertMaterial({color:T.col,flatShading:true,transparent:true,opacity:0.8,emissive:T.col,emissiveIntensity:0.25});
      body=add(new THREE.ConeGeometry(0.6,1.7,7),robe,0,0.9,0);body.rotation.x=Math.PI;g.userData.mat=robe;
      add(new THREE.IcosahedronGeometry(0.32,0),robe,0,1.9,0);for(const sx of [-0.1,0.1])add(box(0.07,0.05,0.04),eyeM,sx,1.92,0.28);
      for(const sx of [-0.45,0.45]){const a=add(box(0.12,0.7,0.12),robe,sx,1.3,0.1);a.rotation.x=-0.6;}break;}
    case 'toad':{body=add(new THREE.IcosahedronGeometry(0.75,1),bodyMat,0,0.55,0);body.scale.set(1.2,0.7,1.1);
      for(const sx of [-0.35,0.35]){add(new THREE.IcosahedronGeometry(0.18,0),M(0xd8d06a),sx,1.0,0.45);add(box(0.08,0.12,0.04),MG(0x111111),sx,1.0,0.62);}
      add(box(0.7,0.05,0.05),M(0x2a3a1e),0,0.5,0.82);
      for(const [sx,sz] of [[-0.6,0.4],[0.6,0.4],[-0.7,-0.3],[0.7,-0.3]])legs.push(add(box(0.25,0.3,0.4),bodyMat,sx,0.15,sz));break;}
    case 'imp':{body=add(new THREE.IcosahedronGeometry(0.38,0),bodyMat,0,0.7,0);add(new THREE.IcosahedronGeometry(0.24,0),bodyMat,0,1.15,0.05);
      for(const sx of [-0.12,0.12]){const h=add(new THREE.ConeGeometry(0.05,0.25,4),M(0x2a1a14),sx,1.4,0);h.rotation.z=-sx*2;add(box(0.06,0.05,0.04),MG(0xffe066),sx*0.8,1.18,0.24);}
      for(const sx of [-1,1]){const w=new THREE.Group();w.position.set(sx*0.25,0.85,-0.15);inner.add(w);const m=new THREE.Mesh(box(0.7,0.04,0.4),M(0x7a1a10));m.position.x=sx*0.35;w.add(m);wings.push(w);}
      add(new THREE.IcosahedronGeometry(0.12,0),MU(0xffb347,0xff6a1a),0.35,0.75,0.3);break;}
  }
  inner.scale.setScalar(T.scale);
  const top=({golem:2.8,wraith:2.4,skeleton:2,bat:1.2,imp:1.8,wolf:1.6,boar:1.5,spider:1.5,toad:1.4,crab:1.2,slime:1.3,thorn:1.65})[T.model]*T.scale+(T.fly||0);
  const bg=new THREE.Sprite(new THREE.SpriteMaterial({color:0x220000,depthWrite:false}));bg.scale.set(1.0,0.1,1);bg.position.y=top;g.add(bg);
  const fg=new THREE.Sprite(new THREE.SpriteMaterial({color:T.boss?0xffb020:0xff5050,depthWrite:false}));fg.center.set(0,0.5);fg.scale.set(1.0,0.1,1);fg.position.set(-0.5,top,0.001);g.add(fg);
  bg.visible=fg.visible=false;
  g.visible=false;scene.add(g);
  return {g,inner,body,bodyMat:g.userData.mat||bodyMat,legs,wings,bg,fg};
}

// ------------------------------------------------------------ spawning
const enemies=[];
function spawnEnemy(type,x,z,home){
  const T=ETYPES[type],m=buildMonster(T);
  const e={type,T,...m,pos:new THREE.Vector3(x,heightAt(x,z),z),spawn:{x,z},home:home||{x,z},kb:new THREE.Vector3(),hp:T.hp,maxHp:T.hp,
    alive:true,state:'idle',t:rr(0,2),wx:x,wz:z,facing:rand()*TAU,hurtT:0,radius:T.radius,speed:T.speed,reach:T.reach,windup:T.windup,dmg:T.dmg,aggro:T.aggro,
    tgt:null,bobT:rand()*6,slowT:0,burnT:0,burnTick:0,provoked:false,slamCd:4,volleyCd:3,hopT:rand(),near:false,boss:!!T.boss,lastHitBy:null};
  enemies.push(e);return e;
}
const CAMP_COMP={
  meadow:[['thornling','thornling','thornling'],['thornling','thornling','brute'],['slime','slime','slime','thornling']],
  forest:[['spider','spider','spider'],['thornling','thornling','brute'],['slime','spider','spider'],['brute','spider','spider']],
  desert:[['scuttler','scuttler','scuttler'],['scuttler','scuttler','golem'],['dustwraith','dustwraith','scuttler']],
  marsh:[['toad','toad','bogling'],['bogling','bogling','bogling','toad'],['slime','toad','bogling']],
  frost:[['wolf','wolf','wolf'],['wolf','wolf','yeti'],['icewraith','icewraith','wolf']],
  ember:[['imp','imp','imp'],['imp','imp','magmagolem'],['magmagolem','imp','imp']],
};
const WANDER={meadow:['boar','boar','slime','thornling'],forest:['boar','spider','spider','slime'],desert:['scuttler','scuttler','dustwraith'],
  marsh:['toad','bogling','slime'],frost:['wolf','wolf','icewraith'],ember:['imp','imp','magmagolem']};
for(const c of campDefs){
  makeCampfire(c.x,c.z,'Monster camp',{enemy:true});
  const comp=pick(CAMP_COMP[c.biome]);
  comp.forEach((t,i)=>{const a=i/comp.length*TAU+rand(),x=c.x+Math.cos(a)*3.5,z=c.z+Math.sin(a)*3.5;spawnEnemy(t,x,z,c);});
}
for(let k=0,t=0;k<240&&t<20000;t++){
  const x=rr(-HALF+20,HALF-20),z=rr(-HALF+20,HALF-20),h=heightAt(x,z);if(h<1.4||h>40||nearSite(x,z,8)||lavaAt(x,z))continue;
  const d=Math.hypot(x,z);if(d<70)continue;
  const b=biomeAt(x,z),type=pick(WANDER[b]);const n=type==='wolf'?2:1;
  for(let i=0;i<n;i++)spawnEnemy(type,x+rr(-2,2),z+rr(-2,2),{x,z});k++;
}
// night creatures
for(let k=0,t=0;k<150&&t<20000;t++){
  const x=rr(-HALF+20,HALF-20),z=rr(-HALF+20,HALF-20),h=heightAt(x,z);if(h<1.4||h>40||nearSite(x,z,4)||Math.hypot(x,z)<60)continue;
  spawnEnemy(rand()<0.62?'bat':'skeleton',x,z,{x,z});k++;
}
// lantern guards
for(const L of lanternDefs){
  const b=L.biome==='sea'?'desert':L.biome;const list=L.biome==='sea'?['scuttler','scuttler','scuttler']:CAMP_COMP[b][0];
  if(L.name==='Glade Lantern')continue;
  list.forEach(t=>spawnEnemy(t,L.x+rr(-8,8),L.z+rr(-8,8),{x:L.x,z:L.z}));
}
// bosses
const bosses=[];
for(const l of lairDefs){const e=spawnEnemy(l.boss,l.x,l.z,{x:l.x,z:l.z});e.lair=l;bosses.push(e);
  // ring of standing stones
  for(let i=0;i<8;i++){const a=i/8*TAU,x=l.x+Math.cos(a)*17,z=l.z+Math.sin(a)*17,y=heightAt(x,z),s=new THREE.Mesh(new THREE.BoxGeometry(1.2,rr(3,5),1),M(0x5a5650));s.position.set(x,y+1.5,z);s.rotation.y=a;scene.add(s);addCollider(x,z,0.9,y+4);}
  const sk=textSprite('☠','#ff6a5a',80);sk.scale.set(3,3,1);sk.position.set(l.x,heightAt(l.x,l.z)+14,l.z);scene.add(sk);e.skull=sk;
}

// ------------------------------------------------------------ projectiles
const projs=[];
const PROJ_LOOK={arrow:{geo:new THREE.BoxGeometry(0.06,0.06,0.8),col:0x8a5a33},fire:{geo:new THREE.IcosahedronGeometry(0.3,0),col:0xff7a22},frost:{geo:new THREE.OctahedronGeometry(0.3,0),col:0x9fe6ff},
  poison:{geo:new THREE.IcosahedronGeometry(0.32,0),col:0x8fd14f},star:{geo:new THREE.OctahedronGeometry(0.32,0),col:0xd9c8ff},sand:{geo:new THREE.IcosahedronGeometry(0.28,0),col:0xe2c08a}};
function spawnProj(o){
  // o: {x,y,z,dx,dy,dz,spd,dmg,type,owner:'enemy'|player,splash,elem,src}
  const L=PROJ_LOOK[o.type],m=new THREE.Mesh(L.geo,MG(L.col));m.position.set(o.x,o.y,o.z);
  m.lookAt(o.x+o.dx,o.y+o.dy,o.z+o.dz);scene.add(m);
  projs.push({...o,m,vx:o.dx*o.spd,vy:o.dy*o.spd,vz:o.dz*o.spd,life:o.life||2.6,grav:o.type==='arrow'?4:0});
}
function explodeProj(pr){
  const x=pr.m.position.x,y=pr.m.position.y,z=pr.m.position.z;burst(x,y,z,PROJ_LOOK[pr.type].col,pr.splash?16:5,pr.splash?6:3,0.45);
  if(pr.splash&&pr.owner!=='enemy'){for(const e of enemies){if(!e.alive||!e.near)continue;const d=Math.hypot(e.pos.x-x,e.pos.z-z);if(d<pr.splash+e.radius)damageEnemy(e,Math.ceil(pr.dmg*0.6),pr.owner,{elem:pr.elem,dx:e.pos.x-x,dz:e.pos.z-z,kb:5});}}
  scene.remove(pr.m);pr.dead=true;
}
function updateProjs(dt){
  for(const pr of projs){
    if(pr.dead)continue;pr.life-=dt;pr.vy-=pr.grav*dt;
    const p=pr.m.position;p.x+=pr.vx*dt;p.y+=pr.vy*dt;p.z+=pr.vz*dt;
    if(pr.type!=='arrow'){pr.m.rotation.x+=dt*6;pr.m.rotation.y+=dt*5;}else pr.m.lookAt(p.x+pr.vx,p.y+pr.vy,p.z+pr.vz);
    if(pr.life<=0||p.y<heightAt(p.x,p.z)){explodeProj(pr);continue;}
    if(pr.owner==='enemy'){
      for(const pl of players){if(pl.downed)continue;const dx=pl.pos.x-p.x,dz=pl.pos.z-p.z,dy=pl.pos.y+1-p.y;
        if(dx*dx+dz*dz<0.8&&Math.abs(dy)<1.3){damagePlayer(pl,pr.dmg,p.x-pr.vx,p.z-pr.vz);if(pr.type==='frost')pl.chillT=2.5;explodeProj(pr);break;}}
    } else {
      for(const e of enemies){if(!e.alive||!e.near)continue;const dx=e.pos.x-p.x,dz=e.pos.z-p.z,r=e.radius+0.45;
        if(dx*dx+dz*dz<r*r&&p.y>e.pos.y-0.5&&p.y<e.pos.y+(e.T.fly||0)+2.4*e.T.scale){damageEnemy(e,pr.dmg,pr.owner,{elem:pr.elem,dx:pr.vx,dz:pr.vz,kb:4});explodeProj(pr);break;}}
    }
  }
  for(let i=projs.length-1;i>=0;i--)if(projs[i].dead)projs.splice(i,1);
}
function fireAt(e,tgt,type,spread=0){
  const fy=(e.T.fly||0)+1*e.T.scale,sx=e.pos.x,sy=e.pos.y+fy,sz=e.pos.z;
  const tx=tgt.pos.x+tgt.vel.x*0.25,ty=tgt.pos.y+1,tz=tgt.pos.z+tgt.vel.z*0.25;
  let dx=tx-sx,dy=ty-sy,dz=tz-sz;const d=Math.hypot(dx,dy,dz)||1;dx/=d;dy/=d;dz/=d;
  if(spread){const c=Math.cos(spread),s=Math.sin(spread),nx=dx*c-dz*s,nz=dx*s+dz*c;dx=nx;dz=nz;}
  spawnProj({x:sx,y:sy,z:sz,dx,dy:dy+(type==='arrow'?0.05:0),dz,spd:type==='arrow'?24:15,dmg:e.dmg,type,owner:'enemy'});
}

// ------------------------------------------------------------ damage & death
function damageEnemy(e,dmg,p,o={}){
  if(!e.alive)return;
  e.hp-=dmg;e.hurtT=0.25;e.provoked=true;e.lastHitBy=p;
  const nd=Math.hypot(o.dx||0,o.dz||0)||1,kb=(o.kb||10)*(e.T.heavy?0.35:1)*(e.boss?0.3:1);
  e.kb.set((o.dx||0)/nd*kb,0,(o.dz||0)/nd*kb);
  if(o.elem==='frost'){e.slowT=2.5;burst(e.pos.x,e.pos.y+1,e.pos.z,0xbff2ff,6,3,0.4);}
  if(o.elem==='fire'){e.burnT=3;}
  if(!e.T.heavy&&e.state==='windup'){e.state='recover';e.t=0.45;}
  if(e.state==='idle'||e.state==='return'){e.state='chase';}
  burst(e.pos.x,e.pos.y+0.9*e.T.scale+(e.T.fly||0),e.pos.z,0xfff2c0,8,5,0.35);
  if(e.hp<=0)killEnemy(e,p);
}
function killEnemy(e,p){
  e.alive=false;e.g.visible=false;stats.defeated++;
  burst(e.pos.x,e.pos.y+1,e.pos.z,e.T.col,e.boss?60:18,e.boss?10:6,e.boss?1.6:0.9);
  for(const [k,ch] of Object.entries(e.T.drops||{})){if(rand()<ch)addPickup(k.trim(),e.pos.x+rr(-1,1),e.pos.z+rr(-1,1),false);}
  const [c0,c1]=e.T.coins;const c=ri(c0,c1);
  if(e.boss){
    e.defeated=true;if(e.skull)e.skull.visible=false;
    for(const pl of players){pl.coins+=c;giveWeapon(pl,e.T.weapon,true);}
    toastAll(`☠ ${e.T.name} is defeated! ☠<br><span style="font-size:15px">+${c} 🪙 each · you both got ${wName(e.T.weapon)}</span>`,5);
    for(let i=0;i<2;i++)addPickup('goldapple',e.pos.x+rr(-2,2),e.pos.z+rr(-2,2),false);
  } else if(p&&c>0){p.coins+=c;}
  questEvent('kill',e.type);
}
function damageAoE(x,z,r,dmg){for(const p of players){if(p.downed)continue;if(Math.hypot(p.pos.x-x,p.pos.z-z)<r)damagePlayer(p,dmg,x,z);}}

// ------------------------------------------------------------ AI
function isNight(){return tod<0.22||tod>0.78;}
function updateEnemy(e,dt){
  if(!e.alive)return;
  let tgt=null,td=1e9;for(const p of players){if(p.downed)continue;const d=Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z);if(d<td){td=d;tgt=p;}}
  let md=1e9;for(const p of players){md=Math.min(md,Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z));}
  const T=e.T,asleep=T.nocturnal&&!isNight()&&e.state==='idle';
  e.near=md<170&&!asleep;e.g.visible=e.near;
  if(!e.near||(md>130&&e.state==='idle'))return;
  e.hurtT=Math.max(0,e.hurtT-dt);e.t-=dt;e.slowT=Math.max(0,e.slowT-dt);e.slamCd-=dt;e.volleyCd-=dt;
  if(e.burnT>0){e.burnT-=dt;e.burnTick-=dt;if(e.burnTick<=0){e.burnTick=1;burst(e.pos.x,e.pos.y+1,e.pos.z,0xff8a2a,6,3,0.5);e.hp-=1;e.hurtT=0.15;if(e.hp<=0){killEnemy(e,e.lastHitBy);return;}}}
  const homeD=Math.hypot(e.pos.x-e.home.x,e.pos.z-e.home.z),leash=e.boss?40:65;
  const aggro=T.passive&&!e.provoked?0:e.aggro;
  if((e.state==='idle'||e.state==='return')&&tgt&&td<aggro&&homeD<leash-10)e.state='chase';
  let tx=null,tz=null,sp=0;const spd=e.speed*(e.slowT>0?0.45:1);
  switch(e.state){
    case 'idle':if(e.t<=0){e.t=rr(2,5);const a=rand()*TAU,r=rr(0,6);e.wx=e.home.x+Math.cos(a)*r;e.wz=e.home.z+Math.sin(a)*r;}tx=e.wx;tz=e.wz;sp=1.4;break;
    case 'return':tx=e.home.x;tz=e.home.z;sp=spd;if(homeD<2.5){e.state='idle';e.provoked=false;if(e.boss)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*0.5);}break;
    case 'chase':
      if(!tgt||td>Math.max(aggro,20)*1.8||homeD>leash){e.state='return';break;}
      tx=tgt.pos.x;tz=tgt.pos.z;sp=spd;
      if(e.boss&&T.slam&&e.slamCd<=0&&td<9){e.state='slam';e.t=1.2;e.slamCd=rr(6,9);break;}
      if(e.boss&&T.volley&&e.volleyCd<=0&&td>6&&td<32){e.state='volley';e.t=0.8;e.volleyCd=rr(4,6);e.tgt=tgt;break;}
      if(T.ai==='ranged'){
        if(td<T.range){sp=td<6?-spd*0.8:0;if(td>3.5&&e.t<=0){e.state='windup';e.t=e.windup;e.tgt=tgt;}else if(td<e.reach){e.state='windup';e.t=e.windup;e.tgt=tgt;e.melee=true;}}
      } else if(td<e.reach){e.state='windup';e.t=e.windup;e.tgt=tgt;}
      break;
    case 'windup':if(e.tgt){e.facing+=angleDiff(e.facing,Math.atan2(e.tgt.pos.x-e.pos.x,e.tgt.pos.z-e.pos.z))*Math.min(1,8*dt);}
      if(e.t<=0){const p=e.tgt;
        if(T.ai==='ranged'&&!e.melee){if(p&&!p.downed)fireAt(e,p,T.proj);e.state='recover';e.t=rr(1.0,1.8);}
        else{if(p&&!p.downed){const d=Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z);if(d<e.reach+0.9&&Math.abs(p.pos.y-e.pos.y)<2.2+T.scale)damagePlayer(p,e.dmg,e.pos.x,e.pos.z);}
          burst(e.pos.x+Math.sin(e.facing)*1.2*T.scale,e.pos.y+0.5,e.pos.z+Math.cos(e.facing)*1.2*T.scale,0xd9c9a0,6,3,0.3);e.state='recover';e.t=0.7;}
        e.melee=false;}
      break;
    case 'slam':if(e.t<=0){const r=7.5;damageAoE(e.pos.x,e.pos.z,r,e.dmg+1);
        for(let i=0;i<16;i++){const a=i/16*TAU;burst(e.pos.x+Math.cos(a)*r*0.7,e.pos.y+0.4,e.pos.z+Math.sin(a)*r*0.7,T.acc||0xd9c9a0,3,5,0.6);}
        e.state='recover';e.t=1.1;}break;
    case 'volley':if(e.tgt&&e.t<=0){for(let i=-2;i<=2;i++)fireAt(e,e.tgt,T.volley,i*0.22);e.state='recover';e.t=1.0;}break;
    case 'recover':if(e.t<=0)e.state=tgt?'chase':'return';break;
  }
  let mx=0,mz=0;
  if(tx!==null&&sp!==0){const dx=tx-e.pos.x,dz=tz-e.pos.z,d=Math.hypot(dx,dz);if(d>0.5){mx=dx/d*sp;mz=dz/d*sp;e.facing+=angleDiff(e.facing,Math.atan2(dx,dz))*Math.min(1,8*dt);}}
  let hopY=0;
  if(T.ai==='hop'&&(mx||mz)){e.hopT+=dt/0.75;const ph=e.hopT%1;if(ph<0.55){hopY=Math.sin(ph/0.55*Math.PI)*0.9*T.scale*0.6;mx*=1.6;mz*=1.6;}else{mx=0;mz=0;}}
  e.kb.multiplyScalar(Math.exp(-7*dt));
  const nx=e.pos.x+(mx+e.kb.x)*dt,nz=e.pos.z+(mz+e.kb.z)*dt;
  if(heightAt(nx,nz)>WATER+0.2||T.fly){e.pos.x=nx;e.pos.z=nz;}
  for(const p of players){const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz),m=e.radius+0.45;if(d<m&&d>1e-3&&Math.abs(p.pos.y-e.pos.y)<2*T.scale){e.pos.x+=dx/d*(m-d);e.pos.z+=dz/d*(m-d);}}
  e.pos.y=Math.max(heightAt(e.pos.x,e.pos.z),T.fly?WATER:-99);if(!T.fly||!e.boss)pushOut(e.pos,e.radius);
  // visuals
  e.bobT+=dt*(Math.abs(sp)>2?10:4);
  const fly=T.fly?T.fly+Math.sin(e.bobT*0.4)*0.25:0;
  e.g.position.set(e.pos.x,e.pos.y+fly+hopY+(T.ai==='hop'?0:Math.abs(Math.sin(e.bobT))*0.06),e.pos.z);e.g.rotation.y=e.facing;
  const wind=e.state==='windup'||e.state==='slam'||e.state==='volley';
  e.body.scale.y=(T.model==='thorn'?0.9:T.model==='slime'?0.8:T.model==='toad'?0.7:1)*(wind?0.85:1);
  const sw=Math.sin(e.bobT)*0.5*(Math.abs(sp)>0.5?1:0);e.legs.forEach((l,i)=>{l.rotation.x=(i%2?sw:-sw);});
  e.wings.forEach((w,i)=>{w.rotation.z=Math.sin(e.bobT*2.2)*0.7*(i?1:-1);});
  e.bodyMat.emissive&&e.bodyMat.emissive.setHex(e.hurtT>0?0xff2a2a:wind?(Math.floor(e.t*14)%2?0x663300:0x000000):e.slowT>0?0x1f4f6a:e.burnT>0?0x5a1a00:0x000000);
  const showBar=e.hp<e.maxHp&&!e.boss;e.bg.visible=e.fg.visible=showBar;if(showBar)e.fg.scale.x=Math.max(0,e.hp/e.maxHp);
}
function respawnEnemies(){
  for(const e of enemies){if(!e.alive&&!e.boss){e.alive=true;e.hp=e.maxHp;e.pos.set(e.spawn.x,heightAt(e.spawn.x,e.spawn.z),e.spawn.z);e.state='idle';e.provoked=false;e.burnT=0;e.slowT=0;}}
}
