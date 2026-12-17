// ============================================================ monsters: 5-era roster, models, spawning, AI, projectiles, stage challenge & boss flow
const ETYPES={
  // --- Shared / Natural Creatures ---
  boar:{name:'Bristleback Boar',model:'boar',col:0x7a5a44,hp:5,dmg:2,speed:7.2,reach:2,windup:0.45,aggro:0,radius:0.8,scale:1,passive:true,drops:{meat:1,'meat ':0.5},coins:[1,2]},
  slime:{name:'Tar Slime',model:'slime',col:0x59a84a,hp:4,dmg:2,speed:4,reach:1.8,windup:0.5,aggro:16,radius:0.6,scale:1,ai:'hop',drops:{herb:0.2,berry:0.3},coins:[1,3]},
  toad:{name:'Bog Toad',model:'toad',col:0x5a7a3a,hp:6,dmg:3,speed:4.4,reach:2.1,windup:0.55,aggro:18,radius:0.8,scale:1,ai:'hop',coins:[2,5],drops:{herb:0.4,meat:0.3}},
  wolf:{name:'Timber Wolf',model:'wolf',col:0xcfd8e0,hp:5,dmg:3,speed:8.0,reach:2,windup:0.4,aggro:24,radius:0.7,scale:1,coins:[2,5],drops:{meat:0.7}},
  bat:{name:'Cave Bat',model:'bat',col:0x4a3a5a,hp:3,dmg:1,speed:7,reach:1.8,windup:0.35,aggro:24,radius:0.5,scale:1,fly:2.2,nocturnal:true,coins:[1,3]},
  imp:{name:'Ember Imp',model:'imp',col:0xe04a2a,hp:5,dmg:2,speed:5,reach:1.8,windup:0.7,aggro:26,radius:0.5,scale:1,fly:1.2,ai:'ranged',proj:'fire',range:19,coins:[3,6],drops:{ember:0.4}},
  magmagolem:{name:'Magma Golem',model:'golem',col:0x2e2624,acc:0xff6a1a,hp:18,dmg:5,speed:3,reach:3,windup:1.0,aggro:18,radius:1.1,scale:1.55,heavy:true,coins:[8,14],drops:{ember:1}},
  scuttler:{name:'Dune Scuttler',model:'crab',col:0xd08a4a,hp:5,dmg:2,speed:6.6,reach:1.9,windup:0.45,aggro:20,radius:0.7,scale:1,coins:[2,5],drops:{meat:0.4}},
  skeleton:{name:'Bone Archer',model:'skeleton',col:0xe8e2d0,hp:5,dmg:2,speed:4.2,reach:1.8,windup:0.8,aggro:26,radius:0.5,scale:1,ai:'ranged',proj:'arrow',range:20,nocturnal:true,coins:[3,6]},

  // --- STAGE 1: CAVEMAN ERA ---
  caveman_club:{name:'Club Raider',model:'caveman',col:0xb67d54,acc:0x6e472a,hp:4,dmg:2,speed:5.4,reach:2.1,windup:0.55,aggro:22,radius:0.6,scale:1.02,club:true,drops:{meat:0.5,wood:0.3},coins:[2,4]},
  caveman_stone:{name:'Stone Thrower',model:'caveman',col:0xc48b62,acc:0x8a5c38,hp:4,dmg:2,speed:4.8,reach:1.8,windup:0.78,aggro:25,radius:0.55,scale:0.98,ai:'ranged',proj:'stone',range:20,drops:{flint:0.5},coins:[2,5]},
  caveman_brute:{name:'Bonecrusher Chief',model:'caveman',col:0x9e6742,acc:0x4a2f1d,hp:11,dmg:4,speed:4.0,reach:2.9,windup:0.82,aggro:20,radius:0.95,scale:1.55,club:true,heavy:true,drops:{meat:1,flint:0.6},coins:[5,10]},
  sabertooth:{name:'Sabertooth Tiger',model:'sabertooth',col:0xd89c4a,acc:0x4a2d18,hp:6,dmg:3,speed:8.2,reach:2.1,windup:0.42,aggro:24,radius:0.75,scale:1.08,drops:{meat:0.8},coins:[3,6]},
  mammothrex:{name:'Mammoth Rex',model:'mammoth',col:0x6b4a34,acc:0xf2e8d4,hp:68,dmg:5,speed:4.4,reach:4.8,windup:0.95,aggro:36,radius:2.3,scale:2.25,boss:true,heavy:true,slam:true,volley:'boulder',coins:[70,70],weapon:{mage:'bonestaff',ranger:'mammothclub'}},

  // --- STAGE 2: ANCIENT ERA ---
  hoplite:{name:'Bronze Hoplite',model:'soldier',era:'ancient',col:0xc9964a,acc:0x9c2c24,hp:7,dmg:3,speed:5.0,reach:2.5,windup:0.58,aggro:23,radius:0.62,scale:1.08,shield:true,drops:{ore:0.4},coins:[4,7]},
  temple_archer:{name:'Temple Archer',model:'soldier',era:'ancient',col:0xe0c48a,acc:0x2d6b7a,hp:5,dmg:2,speed:4.6,reach:1.8,windup:0.76,aggro:27,radius:0.55,scale:1.0,ai:'ranged',proj:'arrow',range:22,drops:{ore:0.25},coins:[4,7]},
  mummy:{name:'Tomb Guardian',model:'soldier',era:'ancient',mummy:true,col:0xd9ceb2,acc:0x55e6a8,hp:8,dmg:3,speed:4.2,reach:2.2,windup:0.65,aggro:22,radius:0.62,scale:1.08,drops:{herb:0.4},coins:[4,8]},
  sphinx_golem:{name:'Sphinx Sentinel',model:'golem',col:0xd4b072,acc:0xffd85a,hp:16,dmg:5,speed:3.3,reach:3.0,windup:0.95,aggro:20,radius:1.15,scale:1.5,heavy:true,drops:{ore:0.8},coins:[8,14]},
  obelisk:{name:'Cursed Obelisk',model:'obelisk',col:0xc8a462,acc:0xffd85a,hp:18,dmg:3,speed:0,reach:2,windup:1.4,aggro:34,radius:1.3,scale:1.35,stationary:true,heavy:true,ai:'ranged',proj:'solar',range:28,coins:[10,14]},
  pharaohcolossus:{name:'Pharaoh Colossus',model:'golem',col:0xdcb66a,acc:0x4ef0e0,hp:90,dmg:6,speed:3.8,reach:5.0,windup:1.0,aggro:38,radius:2.2,scale:3.1,boss:true,heavy:true,slam:true,volley:'solar',coins:[95,95],weapon:{mage:'pharaohstaff',ranger:'khopesh'}},

  // --- STAGE 3: MEDIEVAL ERA ---
  knight:{name:'Iron Knight',model:'soldier',era:'medieval',col:0x9aa4b0,acc:0x9e2a28,hp:10,dmg:4,speed:5.2,reach:2.5,windup:0.58,aggro:24,radius:0.68,scale:1.12,shield:true,drops:{ore:0.5},coins:[5,9]},
  crossbowman:{name:'Siege Crossbowman',model:'soldier',era:'medieval',col:0x66707c,acc:0xc43c2c,hp:7,dmg:3,speed:4.6,reach:1.8,windup:0.8,aggro:28,radius:0.58,scale:1.04,ai:'ranged',proj:'bolt',range:25,drops:{ore:0.35},coins:[5,9]},
  dark_paladin:{name:'Dread Paladin',model:'soldier',era:'medieval',col:0x363a44,acc:0xd94a2a,hp:16,dmg:5,speed:4.4,reach:2.9,windup:0.78,aggro:22,radius:0.9,scale:1.42,shield:true,heavy:true,drops:{ore:0.8,ember:0.3},coins:[9,15]},
  gargoyle:{name:'Keep Gargoyle',model:'imp',col:0x767c86,hp:8,dmg:3,speed:6.2,reach:2.0,windup:0.65,aggro:26,radius:0.65,scale:1.25,fly:1.5,ai:'ranged',proj:'stone',range:21,drops:{crystal:0.35},coins:[6,10]},
  siege_cannon:{name:'Siege Cannon',model:'cannon',col:0x2e323a,acc:0x7a4e2c,hp:22,dmg:5,speed:0,reach:2,windup:1.65,aggro:42,radius:1.35,scale:1.25,stationary:true,heavy:true,ai:'ranged',proj:'cannonball',range:38,coins:[12,18]},
  ironwarlord:{name:'The Iron Warlord',model:'soldier',era:'medieval',col:0x2c303a,acc:0xff5a22,hp:115,dmg:6,speed:4.8,reach:4.5,windup:0.9,aggro:40,radius:1.95,scale:2.6,boss:true,heavy:true,slam:true,volley:'cannonball',coins:[120,120],weapon:{mage:'royalstaff',ranger:'excalibur'}},

  // --- STAGE 4: MODERN ERA ---
  trooper:{name:'Rogue Trooper',model:'soldier',era:'modern',col:0x4a5846,acc:0x38d8ff,hp:10,dmg:3,speed:5.8,reach:2.0,windup:0.62,aggro:29,radius:0.62,scale:1.08,ai:'ranged',proj:'bullet',range:28,drops:{ore:0.4},coins:[6,11]},
  tac_drone:{name:'Tactical Drone',model:'drone',era:'modern',col:0x444c58,acc:0xff4438,hp:8,dmg:3,speed:7.2,reach:2.0,windup:0.58,aggro:30,radius:0.75,scale:1.05,fly:2.6,ai:'ranged',proj:'bullet',range:26,drops:{crystal:0.35},coins:[6,11]},
  riot_jugg:{name:'Riot Juggernaut',model:'soldier',era:'modern',col:0x2e343e,acc:0xf2b838,hp:20,dmg:5,speed:4.2,reach:2.8,windup:0.75,aggro:24,radius:0.95,scale:1.45,shield:true,heavy:true,drops:{ore:0.8},coins:[10,16]},
  flametrooper:{name:'Pyro Trooper',model:'soldier',era:'modern',col:0x6e3a2e,acc:0xff822e,hp:13,dmg:4,speed:5.0,reach:2.2,windup:0.72,aggro:26,radius:0.68,scale:1.12,ai:'ranged',proj:'fire',range:22,drops:{ember:0.5},coins:[8,13]},
  radar_turret:{name:'Radar Turret',model:'turret',col:0x525c68,acc:0xff4838,hp:26,dmg:4,speed:0,reach:2,windup:1.15,aggro:42,radius:1.35,scale:1.2,stationary:true,heavy:true,ai:'ranged',proj:'bullet',range:38,coins:[14,20]},
  aegismech:{name:'Aegis Gunship Mech',model:'mech',era:'modern',col:0x4a5662,acc:0xff5a22,hp:145,dmg:6,speed:4.4,reach:5.0,windup:0.95,aggro:44,radius:2.25,scale:2.4,boss:true,heavy:true,slam:true,volley:'rocket',coins:[150,150],weapon:{mage:'empstaff',ranger:'sniperrifle'}},

  // --- STAGE 5: FUTURE ERA ---
  cyberbot:{name:'Cyber-Trooper',model:'soldier',era:'future',col:0x263248,acc:0x4ff6ff,hp:13,dmg:4,speed:6.2,reach:2.2,windup:0.56,aggro:32,radius:0.64,scale:1.1,ai:'ranged',proj:'laser',range:30,drops:{crystal:0.5},coins:[8,14]},
  holodrone:{name:'Holo-UFO Drone',model:'drone',era:'future',col:0x2c3c5c,acc:0xff55dd,hp:11,dmg:4,speed:8.0,reach:2.0,windup:0.55,aggro:32,radius:0.8,scale:1.15,fly:2.8,ai:'ranged',proj:'plasma',range:28,drops:{crystal:0.5},coins:[8,14]},
  voidstalker:{name:'Void Stalker',model:'soldier',era:'future',col:0x2a1e3e,acc:0xc864ff,hp:15,dmg:5,speed:7.6,reach:2.6,windup:0.48,aggro:28,radius:0.72,scale:1.18,drops:{ember:0.5},coins:[9,16]},
  exotitan:{name:'Exo-Titan Walker',model:'mech',era:'future',col:0x2a3852,acc:0x4ff6ff,hp:26,dmg:6,speed:4.2,reach:3.2,windup:0.85,aggro:28,radius:1.25,scale:1.42,heavy:true,ai:'ranged',proj:'plasma',range:26,drops:{crystal:0.8,ember:0.5},coins:[14,22]},
  rift_conduit:{name:'Rift Conduit',model:'obelisk',col:0x263452,acc:0xff55dd,hp:32,dmg:5,speed:0,reach:2,windup:1.2,aggro:42,radius:1.35,scale:1.45,stationary:true,heavy:true,ai:'ranged',proj:'antimatter',range:34,coins:[18,24]},
  chronooverlord:{name:'Chrono-Overlord',model:'overlord',col:0x1f2848,acc:0x4ff6ff,hp:185,dmg:7,speed:5.4,reach:5.2,windup:0.88,aggro:48,radius:2.3,scale:2.35,fly:1.6,boss:true,heavy:true,slam:true,volley:'antimatter',coins:[250,250],weapon:{mage:'cosmicstaff',ranger:'hypernova'}},
};

// ------------------------------------------------------------ models (articulated PBR rigs)
function buildMonster(T){
  const g=new THREE.Group(),inner=new THREE.Group();inner.rotation.order='YXZ';g.add(inner);
  const glossy=T.model==='slime'||T.model==='toad'||T.model==='crab';
  const metallic=T.model==='drone'||T.model==='cannon'||T.model==='turret'||T.model==='mech'||T.model==='overlord'||(T.model==='soldier'&&!T.mummy);
  const rocky=T.model==='golem'||T.model==='obelisk';
  const bodyMat=MSU(T.col,glossy?0.26:metallic?0.36:rocky?0.84:0.82,metallic?0.68:rocky?0.15:0.04,0x000000,1);
  if(rocky)bodyMat.flatShading=true;
  const acc=MS(T.acc||0x2a2230,metallic?0.35:0.75,metallic?0.55:0.08),accGlow=MSU(T.acc||0x4ff6ff,0.2,0.3,T.acc||0x4ff6ff,0.95);
  const dark=MS(0x262126,0.78,0.18),boneM=MS(0xf0e9d8,0.68,0.04),woodM=MS(0x6e472a,0.86,0.04);
  const eyeCol=T.model==='imp'?0xff3824:T.model==='wolf'||T.model==='sabertooth'?0xffe262:T.acc||0xffe262;
  const eyeM=MG(eyeCol),blackGloss=MS(0x141218,0.12,0.15),whiteDot=MG(0xffffff);
  const add=(geo,mat,x,y,z,par=inner,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m;};
  const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  let body=null,head=null,core=null,throat=null,orb=null,barrel=null,matOut=bodyMat;
  const legs=[],arms=[],wings=[],tail=[],ears=[],shards=[],pincers=[],eyestalks=[],rotors=[];

  switch(T.model){
    case 'caveman':{
      body=new THREE.Group();body.position.set(0,0.82,0);body.rotation.order='YXZ';inner.add(body);
      const furM=MS(T.acc||0x6e472a,0.9,0.02),hairM=MS(0x2a1d15,0.92,0);
      add(new THREE.CapsuleGeometry(0.28,0.44,5,9),bodyMat,0,0.28,0,body);
      // spotted prehistoric pelt sash & loincloth
      add(new THREE.CylinderGeometry(0.32,0.38,0.34,8),furM,0,0.02,0,body);
      add(box(0.46,0.36,0.34),furM,-0.06,0.32,0,body,0,0,0.24);
      head=new THREE.Group();head.position.set(0,0.66,0.02);body.add(head);
      add(new THREE.SphereGeometry(0.23,10,8),bodyMat,0,0.14,0,head);
      add(new THREE.DodecahedronGeometry(0.25,0),hairM,0,0.24,-0.04,head).scale.set(1.08,0.82,1.1);
      add(box(0.24,0.13,0.16),hairM,0,0.02,0.14,head); // beard
      for(const sx of [-0.08,0.08])add(new THREE.SphereGeometry(0.036,6,6),blackGloss,sx,0.16,0.21,head);
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.14,0.8,0);inner.add(hip);
        add(new THREE.CapsuleGeometry(0.085,0.28,4,6),bodyMat,0,-0.2,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.38,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.075,0.28,4,6),furM,0,-0.2,0,knee);
        add(box(0.14,0.08,0.22),dark,0,-0.38,0.04,knee);
        legs.push({hip,knee});
      }
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.36,0.48,0);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.08,0.24,4,6),bodyMat,0,-0.16,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.3,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.07,0.22,4,6),bodyMat,0,-0.14,0,el);
        if(sx===-1&&T.club){
          const cl=new THREE.Group();cl.position.set(0,-0.26,0.08);cl.rotation.x=1.2;el.add(cl);
          add(new THREE.CylinderGeometry(0.055,0.15,1.05,7),woodM,0,-0.45,0,cl);
          add(new THREE.DodecahedronGeometry(0.16,0),boneM,0,-0.92,0,cl);
        } else if(sx===-1&&T.ai==='ranged'){
          orb=add(new THREE.DodecahedronGeometry(0.14,0),MS(0x888a90,0.85,0.05),0,-0.26,0.1,el);
        }
        arms.push({sh,el});
      }
      break;}

    case 'sabertooth':
    case 'wolf':{
      const isCat=T.model==='sabertooth';
      body=new THREE.Group();body.position.set(0,0.78,0);body.rotation.order='YXZ';inner.add(body);
      const chest=add(new THREE.CapsuleGeometry(0.29,0.44,5,10),bodyMat,0,0.06,0.2,body,Math.PI/2);chest.scale.set(1.06,1,1.08);
      add(new THREE.CapsuleGeometry(0.23,0.42,5,9),bodyMat,0,0.04,-0.28,body,Math.PI/2);
      if(isCat){
        for(let i=0;i<4;i++)add(box(0.56,0.12,0.08),acc,0,0.22,0.26-i*0.2,body);
      } else {
        add(new THREE.SphereGeometry(0.32,10,8),MS(0xe4edf5,0.88,0),0,0.12,0.44,body).scale.set(0.95,1.05,0.85);
      }
      head=new THREE.Group();head.position.set(0,0.22,0.56);head.rotation.order='YXZ';body.add(head);
      add(new THREE.SphereGeometry(0.23,10,9),bodyMat,0,0.06,0.12,head).scale.set(0.98,0.9,1.1);
      add(new THREE.CapsuleGeometry(0.1,0.2,4,8),bodyMat,0,-0.01,0.34,head,Math.PI/2);
      add(new THREE.SphereGeometry(0.048,6,6),blackGloss,0,0.01,0.48,head);
      if(isCat){
        // curved ivory saber fangs!
        for(const sx of [-0.09,0.09])add(new THREE.ConeGeometry(0.036,0.34,5),boneM,sx,-0.16,0.38,head,Math.PI+0.12);
      }
      for(const sx of [-1,1]){
        add(new THREE.SphereGeometry(0.042,6,6),eyeM,sx*0.11,0.1,0.27,head);
        const ear=new THREE.Group();ear.position.set(sx*0.14,0.22,0.06);head.add(ear);
        add(new THREE.ConeGeometry(0.068,isCat?0.16:0.24,5),bodyMat,0,0.08,0,ear,-0.1,0,-sx*0.22);
        ears.push(ear);
      }
      const t0=new THREE.Group();t0.position.set(0,0.12,-0.56);body.add(t0);
      add(new THREE.CapsuleGeometry(0.065,0.3,4,7),bodyMat,0,0,-0.18,t0,Math.PI/2-0.25);
      const t1=new THREE.Group();t1.position.set(0,-0.06,-0.34);t0.add(t1);
      add(new THREE.ConeGeometry(0.075,0.34,6),acc,0,-0.02,-0.18,t1,-Math.PI/2+0.15);
      tail.push(t0,t1);
      const legM=isCat?bodyMat:MS(0x98a6b4,0.84,0.02);
      for(const [sx,sz] of [[1,0.38],[-1,0.38],[1,-0.4],[-1,-0.4]]){
        const hip=new THREE.Group();hip.position.set(sx*0.18,-0.12,sz);body.add(hip);
        add(new THREE.CapsuleGeometry(0.072,0.24,4,7),bodyMat,0,-0.16,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.32,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.055,0.26,4,7),legM,0,-0.16,0,knee);
        add(new THREE.SphereGeometry(0.068,6,6),dark,0,-0.32,0.04,knee).scale.set(1,0.65,1.25);
        legs.push({hip,knee});
      }
      break;}

    case 'mammoth':{
      body=new THREE.Group();body.position.set(0,1.25,0);body.rotation.order='YXZ';inner.add(body);
      const shag=add(new THREE.SphereGeometry(0.86,12,10),bodyMat,0,0.22,0,body);shag.scale.set(0.95,0.98,1.35);
      add(new THREE.SphereGeometry(0.66,10,8),bodyMat,0,0.62,0.52,body); // woolly hump
      head=new THREE.Group();head.position.set(0,0.48,0.96);head.rotation.order='YXZ';body.add(head);
      add(new THREE.SphereGeometry(0.48,10,9),bodyMat,0,0.1,0.18,head);
      for(const sx of [-1,1]){
        add(new THREE.SphereGeometry(0.065,7,6),eyeM,sx*0.28,0.22,0.46,head);
        const ear=new THREE.Group();ear.position.set(sx*0.44,0.16,0.06);head.add(ear);
        add(box(0.36,0.48,0.08),bodyMat,sx*0.16,-0.08,0,ear,0,sx*-0.35);ears.push(ear);
        // huge curved ivory tusks!
        const tk=new THREE.Group();tk.position.set(sx*0.28,-0.12,0.42);head.add(tk);
        add(new THREE.CylinderGeometry(0.07,0.11,0.75,7),boneM,sx*0.08,-0.16,0.34,tk,1.15,0,-sx*0.25);
        add(new THREE.ConeGeometry(0.07,0.75,7),boneM,sx*0.2,-0.18,0.92,tk,0.38,0,-sx*0.35);
      }
      // swinging trunk stored in tail[0]
      const tr=new THREE.Group();tr.position.set(0,-0.08,0.56);head.add(tr);
      add(new THREE.CylinderGeometry(0.14,0.08,1.15,7),bodyMat,0,-0.52,0.14,tr,-0.25);
      tail.push(tr);
      for(const [sx,sz] of [[1,0.56],[-1,0.56],[1,-0.62],[-1,-0.62]]){
        const hip=new THREE.Group();hip.position.set(sx*0.46,-0.22,sz);body.add(hip);
        add(new THREE.CylinderGeometry(0.22,0.19,0.55,8),bodyMat,0,-0.28,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.55,0);hip.add(knee);
        add(new THREE.CylinderGeometry(0.18,0.21,0.52,8),dark,0,-0.24,0,knee);
        legs.push({hip,knee});
      }
      break;}

    case 'soldier':{
      const era=T.era||'medieval',isFuture=era==='future',isModern=era==='modern',isAncient=era==='ancient';
      const trimM=isFuture?accGlow:acc;
      body=new THREE.Group();body.position.set(0,0.85,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CapsuleGeometry(0.25,0.42,5,9),bodyMat,0,0.28,0,body);
      add(box(0.48,0.32,0.3),trimM,0,0.34,0.02,body); // chestplate / vest
      if(T.mummy){
        for(let i=0;i<4;i++)add(new THREE.TorusGeometry(0.24,0.035,5,10),boneM,0,0.12+i*0.13,0,body,Math.PI/2);
      }
      // shoulder pads
      for(const sx of [-1,1])add(new THREE.SphereGeometry(0.14,7,6),isFuture?dark:bodyMat,sx*0.36,0.48,0,body);
      head=new THREE.Group();head.position.set(0,0.64,0);body.add(head);
      add(new THREE.SphereGeometry(0.21,10,8),bodyMat,0,0.14,0,head);
      if(isAncient&&!T.mummy){
        add(box(0.08,0.22,0.44),acc,0,0.36,-0.02,head); // Corinthian plume
        add(box(0.22,0.07,0.06),blackGloss,0,0.14,0.19,head);
      } else if(era==='medieval'){
        add(box(0.28,0.08,0.1),dark,0,0.14,0.18,head); // visor slit
        if(T.boss){
          for(const sx of [-1,1])add(new THREE.ConeGeometry(0.06,0.38,5),accGlow,sx*0.2,0.38,0,head,0,0,-sx*0.45);
          add(box(0.56,0.75,0.04),acc,0,0.2,-0.26,body); // boss cape
        }
      } else if(isModern){
        add(new THREE.SphereGeometry(0.23,10,8),dark,0,0.2,0,head).scale.set(1.02,0.75,1.08); // Kevlar helmet
        add(box(0.28,0.08,0.08),accGlow,0,0.15,0.19,head); // tactical visor
      } else if(isFuture){
        add(box(0.32,0.09,0.09),accGlow,0,0.15,0.2,head); // cyber visor
        add(new THREE.OctahedronGeometry(0.1,0),accGlow,0,0.34,0.18,body); // core
      } else {
        for(const sx of [-0.07,0.07])add(new THREE.SphereGeometry(0.04,6,6),accGlow,sx,0.15,0.19,head);
      }
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.13,0.82,0);inner.add(hip);
        add(new THREE.CapsuleGeometry(0.08,0.28,4,6),bodyMat,0,-0.2,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.4,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.072,0.28,4,6),dark,0,-0.2,0,knee);
        add(box(0.14,0.08,0.22),dark,0,-0.38,0.04,knee);
        legs.push({hip,knee});
      }
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.36,0.48,0);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.072,0.24,4,6),bodyMat,0,-0.16,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.29,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.065,0.22,4,6),dark,0,-0.14,0,el);
        if(sx===1&&T.shield){
          add(isAncient?new THREE.CylinderGeometry(0.36,0.36,0.06,12):box(0.5,0.72,0.08),isModern?dark:acc,0.1,-0.18,0.18,el,isAncient?Math.PI/2:0);
        }
        if(sx===-1){
          if(T.ai==='ranged'){
            if(isModern||isFuture){
              add(box(0.09,0.13,0.78),isFuture?bodyMat:dark,0,-0.24,0.36,el);
              if(isFuture)add(box(0.11,0.04,0.6),accGlow,0,-0.22,0.42,el);
            } else {
              add(new THREE.TorusGeometry(0.42,0.03,5,12,Math.PI),woodM,0,-0.24,0.18,el,Math.PI/2,Math.PI/2,Math.PI/2);
            }
          } else {
            // melee sword / spear / plasma blade
            const bm=isFuture?accGlow:MS(isAncient?0xd89d4c:0xd8e0e8,0.24,0.82);
            add(box(0.08,0.95,0.03),bm,0,-0.62,0.1,el,0.35);
          }
        }
        arms.push({sh,el});
      }
      break;}

    case 'drone':{
      const isFuture=T.era==='future';
      body=new THREE.Group();body.position.set(0,0.4,0);body.rotation.order='YXZ';inner.add(body);
      if(isFuture){
        add(new THREE.CylinderGeometry(0.75,0.42,0.28,12),bodyMat,0,0,0,body);
        add(new THREE.TorusGeometry(0.78,0.06,6,18),accGlow,0,0,0,body,Math.PI/2);
        core=add(new THREE.SphereGeometry(0.28,10,8),accGlow,0,0.14,0,body);
      } else {
        add(box(0.72,0.22,0.72),bodyMat,0,0,0,body);
        core=add(new THREE.SphereGeometry(0.14,8,7),accGlow,0,-0.14,0.24,body);
        for(const [rx,rz] of [[0.62,0.62],[-0.62,0.62],[0.62,-0.62],[-0.62,-0.62]]){
          add(box(0.1,0.06,0.6),dark,rx*0.5,0.05,rz*0.5,body,0,Math.atan2(rx,rz));
          const rt=new THREE.Group();rt.position.set(rx,0.16,rz);body.add(rt);
          add(box(0.56,0.02,0.07),MS(0x22262e,0.5,0.5),0,0,0,rt);
          add(box(0.07,0.02,0.56),MS(0x22262e,0.5,0.5),0,0,0,rt);
          rotors.push(rt);
        }
      }
      break;}

    case 'cannon':{
      body=new THREE.Group();body.position.set(0,0.6,0);body.rotation.order='YXZ';inner.add(body);
      // heavy wooden gun carriage + wheels
      add(box(0.95,0.32,1.5),woodM,0,0.04,-0.1,body);
      for(const sx of [-0.62,0.62]){
        add(new THREE.CylinderGeometry(0.52,0.52,0.14,12),woodM,sx,-0.08,0.22,body,0,0,Math.PI/2);
        add(new THREE.CylinderGeometry(0.14,0.14,0.18,8),dark,sx,-0.08,0.22,body,0,0,Math.PI/2);
      }
      barrel=new THREE.Group();barrel.position.set(0,0.38,0.1);body.add(barrel);
      add(new THREE.CylinderGeometry(0.24,0.34,1.85,12),bodyMat,0,0.08,0.45,barrel,Math.PI/2-0.12);
      add(new THREE.TorusGeometry(0.28,0.05,6,12),MS(0xd8ae3a,0.3,0.8),0,0.18,1.25,barrel);
      break;}

    case 'turret':{
      body=new THREE.Group();body.position.set(0,0.1,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CylinderGeometry(0.85,1.1,0.8,8),dark,0,0.4,0,body);
      head=new THREE.Group();head.position.set(0,0.95,0);body.add(head);
      add(box(1.15,0.68,1.25),bodyMat,0,0.2,0,head);
      add(box(0.45,0.22,0.12),accGlow,0,0.26,0.64,head);
      for(const sx of [-0.34,0.34])add(new THREE.CylinderGeometry(0.08,0.09,1.25,8),dark,sx,0.14,0.95,head,Math.PI/2);
      const dish=new THREE.Group();dish.position.set(0,0.74,-0.1);head.add(dish);
      add(new THREE.CylinderGeometry(0.5,0.06,0.25,10),acc,0,0.12,0,dish,0.5);
      rotors.push(dish);
      break;}

    case 'obelisk':{
      body=new THREE.Group();body.position.set(0,0,0);inner.add(body);
      add(new THREE.CylinderGeometry(0.85,1.15,0.6,6),dark,0,0.3,0,body);
      add(new THREE.CylinderGeometry(0.46,0.72,3.4,4),bodyMat,0,2.2,0,body);
      core=add(new THREE.OctahedronGeometry(0.52,0),accGlow,0,4.3,0,body);
      for(let i=0;i<2;i++){
        const ring=add(new THREE.TorusGeometry(1.05+i*0.25,0.06,6,18),accGlow,0,2.8+i*0.8,0,body,Math.PI/2+i*0.5);
        shards.push(ring);
      }
      break;}

    case 'mech':{
      const isFuture=T.era==='future';
      body=new THREE.Group();body.position.set(0,1.25,0);body.rotation.order='YXZ';inner.add(body);
      add(box(1.25,1.05,0.95),bodyMat,0,0.55,0,body);
      add(box(0.75,0.28,0.16),accGlow,0,0.72,0.48,body); // cockpit visor
      for(const sx of [-1,1]){
        // shoulder rocket/plasma pods
        add(box(0.42,0.38,0.58),dark,sx*0.78,1.16,-0.08,body);
        add(new THREE.CylinderGeometry(0.08,0.08,0.2,6),accGlow,sx*0.78,1.22,0.24,body,Math.PI/2);
      }
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.44,1.2,0);inner.add(hip);
        add(box(0.32,0.58,0.36),bodyMat,0,-0.28,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.58,0);hip.add(knee);
        add(box(0.28,0.6,0.32),dark,0,-0.3,0,knee);
        add(box(0.44,0.18,0.62),dark,0,-0.58,0.1,knee);
        legs.push({hip,knee});
      }
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.85,0.65,0);sh.rotation.order='YXZ';body.add(sh);
        add(box(0.3,0.48,0.32),bodyMat,0,-0.22,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.48,0);sh.add(el);
        add(new THREE.CylinderGeometry(0.12,0.16,0.95,8),isFuture?accGlow:dark,0,-0.1,0.48,el,Math.PI/2);
        arms.push({sh,el});
      }
      break;}

    case 'overlord':{
      body=new THREE.Group();body.position.set(0,1.2,0);body.rotation.order='YXZ';inner.add(body);
      core=add(new THREE.OctahedronGeometry(0.72,1),accGlow,0,0.4,0,body);
      add(new THREE.ConeGeometry(0.88,1.45,6),bodyMat,0,-0.55,0,body,Math.PI);
      head=new THREE.Group();head.position.set(0,1.18,0);body.add(head);
      add(new THREE.OctahedronGeometry(0.38,0),bodyMat,0,0,0,head);
      add(box(0.44,0.12,0.14),MG(0xff55dd),0,0.02,0.32,head);
      for(let i=0;i<3;i++){
        const rg=add(new THREE.TorusGeometry(1.25+i*0.32,0.07,6,22),i===1?MG(0xff55dd):accGlow,0,0.4,0,body,i*0.9,i*0.7,0);
        shards.push(rg);
      }
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*1.15,0.5,0.15);body.add(sh);
        add(new THREE.OctahedronGeometry(0.32,0),bodyMat,0,0,0,sh);
        add(new THREE.CylinderGeometry(0.1,0.16,0.9,6),accGlow,0,-0.1,0.45,sh,Math.PI/2);
        arms.push({sh,el:sh});
      }
      break;}

    case 'slime':{
      const m=new THREE.MeshStandardMaterial({color:T.col,roughness:0.14,metalness:0.04,transparent:true,opacity:0.84});
      bodyMat.dispose();matOut=m;
      body=new THREE.Group();inner.add(body);
      const dome=add(new THREE.SphereGeometry(0.62,14,10),m,0,0.46,0,body);dome.scale.set(1.08,0.82,1.08);
      core=new THREE.Group();core.position.set(0,0.44,0);body.add(core);
      add(new THREE.IcosahedronGeometry(0.24,1),MS(0x286e26,0.4,0.05),0,0,0,core);
      for(const sx of [-0.2,0.2]){add(new THREE.SphereGeometry(0.075,7,6),blackGloss,sx,0.56,0.55,body);add(new THREE.SphereGeometry(0.025,5,5),whiteDot,sx+0.025,0.6,0.59,body);}
      break;}

    case 'boar':{
      body=new THREE.Group();body.position.set(0,0.72,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CapsuleGeometry(0.39,0.58,6,10),bodyMat,0,0.06,0,body,Math.PI/2);
      head=new THREE.Group();head.position.set(0,0.1,0.54);head.rotation.order='YXZ';body.add(head);
      add(new THREE.SphereGeometry(0.29,9,8),bodyMat,0,0.04,0.12,head).scale.set(0.95,0.92,1.15);
      add(new THREE.CylinderGeometry(0.12,0.18,0.28,8),MS(0xd69b86,0.68,0.02),0,-0.04,0.42,head,Math.PI/2);
      for(const sx of [-1,1]){
        add(new THREE.ConeGeometry(0.042,0.32,5),boneM,sx*0.17,-0.09,0.36,head,-0.95,0,-sx*0.35);
        add(new THREE.SphereGeometry(0.045,6,6),blackGloss,sx*0.17,0.11,0.32,head);
        const ear=new THREE.Group();ear.position.set(sx*0.2,0.24,0.06);head.add(ear);
        add(new THREE.ConeGeometry(0.075,0.2,5),bodyMat,0,0.08,0,ear,0.15,0,-sx*0.42);ears.push(ear);
      }
      const t0=new THREE.Group();t0.position.set(0,0.16,-0.68);body.add(t0);add(new THREE.CapsuleGeometry(0.035,0.2,4,6),dark,0,-0.1,-0.06,t0,0.55);tail.push(t0);
      for(const [sx,sz] of [[1,0.36],[-1,0.36],[1,-0.42],[-1,-0.42]]){
        const hip=new THREE.Group();hip.position.set(sx*0.26,-0.16,sz);body.add(hip);
        add(new THREE.CapsuleGeometry(0.095,0.18,4,6),bodyMat,0,-0.13,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.26,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.065,0.18,4,6),dark,0,-0.13,0,knee);
        legs.push({hip,knee});
      }
      break;}

    case 'bat':{
      body=new THREE.Group();body.position.set(0,0.45,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CapsuleGeometry(0.22,0.26,5,8),bodyMat,0,0,0,body,0.25);
      head=new THREE.Group();head.position.set(0,0.24,0.12);body.add(head);
      add(new THREE.SphereGeometry(0.18,8,7),bodyMat,0,0,0,head);
      for(const sx of [-1,1]){
        add(new THREE.ConeGeometry(0.075,0.26,5),dark,sx*0.13,0.2,0,head,0.1,0,-sx*0.28);
        add(new THREE.SphereGeometry(0.038,5,5),MG(0xff524a),sx*0.08,0.03,0.15,head);
        const wIn=new THREE.Group();wIn.position.set(sx*0.18,0.06,0);body.add(wIn);
        const wMat=MS(0x2a203b,0.78,0.05,{side:THREE.DoubleSide});
        add(box(0.56,0.024,0.42),wMat,sx*0.28,0,-0.08,wIn);
        const wOut=new THREE.Group();wOut.position.set(sx*0.56,0.02,0.02);wIn.add(wOut);
        add(box(0.58,0.02,0.34),wMat,sx*0.28,-0.01,-0.1,wOut,0,sx*-0.22,0);
        wings.push({in:wIn,out:wOut,sx});
      }
      break;}

    case 'skeleton':{
      body=new THREE.Group();body.position.set(0,0.85,0);body.rotation.order='YXZ';inner.add(body);
      add(box(0.36,0.14,0.2),boneM,0,-0.02,0,body);
      add(new THREE.CylinderGeometry(0.05,0.05,0.54,6),boneM,0,0.28,0,body);
      for(let i=0;i<4;i++)add(new THREE.TorusGeometry(0.17-i*0.01,0.026,5,9),boneM,0,0.18+i*0.11,0.02,body,Math.PI/2);
      head=new THREE.Group();head.position.set(0,0.62,0.02);body.add(head);
      add(new THREE.SphereGeometry(0.21,9,8),boneM,0,0.14,0,head);
      for(const sx of [-0.075,0.075])add(new THREE.SphereGeometry(0.032,5,5),MG(0xff622a),sx,0.14,0.19,head);
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.12,0.82,0);inner.add(hip);
        add(new THREE.CapsuleGeometry(0.042,0.32,4,6),boneM,0,-0.2,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.4,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.036,0.32,4,6),boneM,0,-0.2,0,knee);
        legs.push({hip,knee});
      }
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.28,0.52,0);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.036,0.24,4,6),boneM,0,-0.15,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.29,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.032,0.24,4,6),boneM,0,-0.14,0,el);
        if(sx===1)add(new THREE.TorusGeometry(0.45,0.03,5,12,Math.PI),woodM,0,-0.26,0.1,el,Math.PI/2,Math.PI/2,Math.PI/2);
        arms.push({sh,el});
      }
      break;}

    case 'crab':{
      body=new THREE.Group();body.position.set(0,0.44,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.SphereGeometry(0.56,10,8),bodyMat,0,0.08,-0.02,body).scale.set(1.2,0.54,0.95);
      for(const sx of [-1,1]){
        const es=new THREE.Group();es.position.set(sx*0.22,0.24,0.38);body.add(es);
        add(new THREE.CylinderGeometry(0.03,0.035,0.26,6),bodyMat,0,0.12,0,es);
        add(new THREE.SphereGeometry(0.068,6,6),blackGloss,0,0.26,0.02,es);eyestalks.push(es);
        const pa=new THREE.Group();pa.position.set(sx*0.52,0.04,0.34);pa.rotation.order='YXZ';body.add(pa);
        add(new THREE.CapsuleGeometry(0.075,0.24,4,6),bodyMat,sx*0.06,0,0.18,pa,Math.PI/2);
        const topJ=new THREE.Group();topJ.position.set(sx*0.08,0.02,0.36);pa.add(topJ);
        add(new THREE.ConeGeometry(0.11,0.34,6),bodyMat,0,0.05,0.16,topJ,Math.PI/2-0.18);
        const botJ=new THREE.Group();botJ.position.set(sx*0.08,0.02,0.36);pa.add(botJ);
        add(new THREE.ConeGeometry(0.09,0.28,6),acc,0,-0.05,0.14,botJ,Math.PI/2+0.18);
        pincers.push({arm:pa,top:topJ,bot:botJ,sx});
      }
      for(let i=0;i<6;i++){
        const side=i<3?1:-1,k=i%3,baseY=(1-k)*0.36*side;
        const hip=new THREE.Group();hip.position.set(side*0.54,-0.02,0.16-k*0.24);hip.rotation.order='YXZ';hip.rotation.y=baseY;body.add(hip);
        add(new THREE.CapsuleGeometry(0.045,0.34,4,6),dark,side*0.2,0.08,0,hip,0,0,-side*1.1);
        const knee=new THREE.Group();knee.position.set(side*0.38,0.16,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.036,0.52,4,6),dark,side*0.14,-0.28,0,knee,0,0,side*0.42);
        legs.push({hip,knee,side,k,baseY});
      }
      break;}

    case 'golem':{
      const accE=MSU(T.acc||0xffd166,0.24,0.3,T.acc||0xffd166,0.9);
      body=new THREE.Group();body.position.set(0,0.92,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CylinderGeometry(0.56,0.42,0.52,8),bodyMat,0,0.18,0,body);
      add(new THREE.DodecahedronGeometry(0.72,0),bodyMat,0,0.68,0.04,body).scale.set(1.22,0.88,0.88);
      core=add(new THREE.OctahedronGeometry(0.24,0),accE,0,0.66,0.56,body);core.scale.set(1.1,1.3,0.45);
      for(const sx of [-1,1])add(new THREE.DodecahedronGeometry(0.34,0),dark,sx*0.86,0.98,0,body);
      head=new THREE.Group();head.position.set(0,1.22,0.14);body.add(head);
      add(new THREE.DodecahedronGeometry(0.34,0),bodyMat,0,0.16,0,head);
      if(T.boss){
        // Pharaoh crown / headdress fins
        add(box(0.95,0.55,0.16),MS(0x285488,0.4,0.4),0,0.22,-0.08,head);
        add(new THREE.OctahedronGeometry(0.18,0),accE,0,0.58,0.12,head);
      }
      for(const sx of [-0.12,0.12])add(box(0.11,0.07,0.05),accE,sx,0.18,0.32,head);
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.36,0.88,0);inner.add(hip);
        add(new THREE.CapsuleGeometry(0.2,0.26,4,7),bodyMat,0,-0.22,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.44,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.19,0.26,4,7),dark,0,-0.22,0,knee);
        legs.push({hip,knee});
      }
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.92,0.86,0);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.19,0.36,4,7),bodyMat,0,-0.28,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.56,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.22,0.42,4,7),bodyMat,0,-0.3,0,el);
        add(new THREE.DodecahedronGeometry(0.28,0),accE,0,-0.62,0.04,el);
        arms.push({sh,el});
      }
      break;}

    case 'toad':{
      body=new THREE.Group();body.position.set(0,0.48,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.SphereGeometry(0.68,12,10),bodyMat,0,0.08,0,body).scale.set(1.18,0.72,1.12);
      throat=add(new THREE.SphereGeometry(0.32,9,7),MS(0xc6d47a,0.42,0.02),0,-0.1,0.52,body);
      for(const sx of [-0.36,0.36]){add(new THREE.SphereGeometry(0.18,8,7),bodyMat,sx,0.46,0.38,body);add(new THREE.SphereGeometry(0.13,8,7),MS(0xf2db55,0.2,0.05),sx,0.48,0.46,body);}
      for(const sx of [1,-1]){const sh=new THREE.Group();sh.position.set(sx*0.54,-0.08,0.38);body.add(sh);add(new THREE.CapsuleGeometry(0.085,0.22,4,6),bodyMat,0,-0.15,0.06,sh,-0.25);arms.push({sh,el:sh});}
      for(const sx of [1,-1]){const hip=new THREE.Group();hip.position.set(sx*0.58,-0.08,-0.28);body.add(hip);add(new THREE.CapsuleGeometry(0.13,0.26,4,6),bodyMat,sx*0.08,-0.04,-0.14,hip,1.15);const knee=new THREE.Group();knee.position.set(sx*0.12,-0.16,-0.3);hip.add(knee);add(new THREE.CapsuleGeometry(0.095,0.28,4,6),bodyMat,0,-0.12,0.16,knee,-0.95);legs.push({hip,knee});}
      break;}

    case 'imp':{
      body=new THREE.Group();body.position.set(0,0.68,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CapsuleGeometry(0.24,0.32,5,8),bodyMat,0,0.06,0,body);
      head=new THREE.Group();head.position.set(0,0.4,0.06);body.add(head);
      add(new THREE.SphereGeometry(0.21,9,8),bodyMat,0,0.08,0,head);
      for(const sx of [-1,1]){
        add(new THREE.ConeGeometry(0.055,0.28,5),dark,sx*0.14,0.28,-0.02,head,-0.25,0,-sx*0.55);
        add(new THREE.SphereGeometry(0.044,5,5),eyeM,sx*0.08,0.1,0.18,head);
        const wIn=new THREE.Group();wIn.position.set(sx*0.22,0.18,-0.14);body.add(wIn);
        const wMat=MS(T.col===0x767c86?0x565c66:0x7c1810,0.72,0.06,{side:THREE.DoubleSide});
        add(box(0.46,0.025,0.34),wMat,sx*0.23,0,-0.06,wIn);
        const wOut=new THREE.Group();wOut.position.set(sx*0.46,0,-0.02);wIn.add(wOut);
        add(box(0.44,0.02,0.26),wMat,sx*0.22,0,-0.08,wOut,0,-sx*0.25,0);
        wings.push({in:wIn,out:wOut,sx});
      }
      const t0=new THREE.Group();t0.position.set(0,-0.12,-0.22);body.add(t0);add(new THREE.CapsuleGeometry(0.036,0.3,4,6),bodyMat,0,-0.05,-0.16,t0,Math.PI/2-0.3);tail.push(t0);
      for(const sx of [1,-1]){const sh=new THREE.Group();sh.position.set(sx*0.28,0.22,0.04);body.add(sh);add(new THREE.CapsuleGeometry(0.05,0.22,4,6),bodyMat,0,-0.14,0,sh);const el=new THREE.Group();el.position.set(0,-0.25,0);sh.add(el);if(sx===-1)orb=add(new THREE.OctahedronGeometry(0.14,1),MSU(0xffb83c,0.15,0.1,0xff5a12,1.1),0,-0.2,0.1,el);arms.push({sh,el});}
      break;}
  }

  inner.scale.setScalar(T.scale);
  const top=({golem:2.8,mammoth:2.6,mech:2.7,overlord:2.8,obelisk:4.8,cannon:1.9,turret:2.2,drone:1.4,caveman:2.0,soldier:2.1,sabertooth:1.65,skeleton:2.05,bat:1.25,imp:1.85,wolf:1.65,boar:1.55,toad:1.45,crab:1.25,slime:1.35}[T.model]||2.0)*T.scale+(T.fly||0);
  const bg=new THREE.Sprite(new THREE.SpriteMaterial({color:0x220000,depthWrite:false}));bg.scale.set(1.15,0.11,1);bg.position.y=top;g.add(bg);
  const fg=new THREE.Sprite(new THREE.SpriteMaterial({color:T.boss?0xffb020:T.stationary?0x55f6ff:0xff5050,depthWrite:false}));fg.center.set(0,0.5);fg.scale.set(1.15,0.11,1);fg.position.set(-0.575,top,0.001);g.add(fg);
  bg.visible=fg.visible=false;

  let slamRing=null;
  if(T.boss&&T.slam){
    const rm=new THREE.MeshBasicMaterial({color:0xff5a22,transparent:true,opacity:0.55,side:THREE.DoubleSide,depthWrite:false});
    slamRing=new THREE.Mesh(ringGeo,rm);slamRing.visible=false;worldGroup.add(slamRing);
  }
  const shadow=makeShadow(Math.max(0.55,T.radius*1.15));shadow.visible=false;
  g.visible=false;worldGroup.add(g);
  return {g,inner,body,head,core,throat,orb,barrel,bodyMat:matOut,legs,arms,wings,tail,ears,shards,pincers,eyestalks,rotors,bg,fg,shadow,slamRing};
}

// ------------------------------------------------------------ spawning & stage progression state
const enemies=[];
const bosses=[];
const stageState={
  phase:'beacons', // 'beacons' | 'challenge' | 'boss' | 'portal'
  waveIdx:0,
  challengeEntities:[],
  bossEntity:null,
  bossDefeated:false,
};

function spawnEnemy(type,x,z,home){
  const T=ETYPES[type]||ETYPES.caveman_club,m=buildMonster(T);
  const e={type,T,...m,pos:new THREE.Vector3(x,heightAt(x,z),z),spawn:{x,z},home:home||{x,z},kb:new THREE.Vector3(),hp:T.hp,maxHp:T.hp,
    alive:true,dyingT:0,state:'idle',t:rr(0,1.5),wx:x,wz:z,facing:rand()*TAU,prevFacing:0,vx:0,vz:0,roll:0,slopePitch:0,recoil:0,
    hurtT:0,radius:T.radius,speed:T.speed,reach:T.reach,windup:T.windup,dmg:T.dmg,aggro:T.aggro,
    tgt:null,bobT:rand()*6,slowT:0,burnT:0,burnTick:0,markRole:null,markT:0,provoked:false,slamCd:4,volleyCd:3,hopT:rand(),wasHopAir:false,sq:1,sqVel:0,
    prevStep:0,grazeT:rand()*4,near:false,boss:!!T.boss,lastHitBy:null};
  e.prevFacing=e.facing;
  enemies.push(e);return e;
}

function buildMonstersStage(st){
  enemies.length=0;bosses.length=0;projs.length=0;
  stageState.phase='beacons';stageState.waveIdx=0;stageState.challengeEntities=[];stageState.bossEntity=null;stageState.bossDefeated=false;
  const camps=st.campComp,wand=st.wander;
  for(const c of campDefs){
    makeCampfire(c.x,c.z,'Enemy Camp',{enemy:true});
    const comp=pick(camps[c.biome]||camps.meadow);
    comp.forEach((t,i)=>{const a=i/comp.length*TAU+rand(),x=c.x+Math.cos(a)*3.8,z=c.z+Math.sin(a)*3.8;spawnEnemy(t,x,z,c);});
  }
  // Medieval Enemy Territories: fortified garrison + live Siege Cannons!
  for(const td of territoryDefs){
    spawnEnemy('siege_cannon',td.x+Math.cos(0.4)*8,td.z+Math.sin(0.4)*8,{x:td.x,z:td.z});
    spawnEnemy('siege_cannon',td.x+Math.cos(3.5)*8,td.z+Math.sin(3.5)*8,{x:td.x,z:td.z});
    spawnEnemy('dark_paladin',td.x,td.z,{x:td.x,z:td.z});
    spawnEnemy('knight',td.x+5,td.z-4,{x:td.x,z:td.z});
    spawnEnemy('crossbowman',td.x-5,td.z+4,{x:td.x,z:td.z});
  }
  // Wandering era monsters
  for(let k=0,t=0;k<185&&t<16000;t++){
    const x=rr(-HALF+25,HALF-25),z=rr(-HALF+25,HALF-25),h=heightAt(x,z);
    if(h<1.4||h>40||nearSite(x,z,8)||lavaAt(x,z))continue;
    if(Math.hypot(x-villageDefs[0].x,z-villageDefs[0].z)<62)continue;
    const b=biomeAt(x,z),pool=wand[b]||wand.meadow,type=pick(pool);
    const n=type==='wolf'||type==='sabertooth'?2:1;
    for(let i=0;i<n;i++)spawnEnemy(type,x+rr(-2,2),z+rr(-2,2),{x,z});
    k++;
  }
  // Night patrol monsters
  for(let k=0,t=0;k<95&&t<12000;t++){
    const x=rr(-HALF+25,HALF-25),z=rr(-HALF+25,HALF-25),h=heightAt(x,z);
    if(h<1.4||h>40||nearSite(x,z,6))continue;
    spawnEnemy(pick(st.nightPool),x,z,{x,z});k++;
  }
  // Beacon guards (skip first beacon if very close so first lighting is welcoming)
  lanternDefs.forEach((L,i)=>{
    if(i===0)return;
    const list=(camps[L.biome]||camps.meadow)[0];
    list.forEach(t=>spawnEnemy(t,L.x+rr(-9,9),L.z+rr(-9,9),{x:L.x,z:L.z}));
  });
}

function spawnChallengeWave(waveList){
  const a=arenaDef;if(!a)return;
  waveList.forEach((t,i)=>{
    const ang=i/waveList.length*TAU+rand()*0.4,r=rr(11,17);
    const e=spawnEnemy(t,a.x+Math.cos(ang)*r,a.z+Math.sin(ang)*r,{x:a.x,z:a.z});
    e.challenge=true;e.aggro=55;e.provoked=true;
    stageState.challengeEntities.push(e);
    burst(e.pos.x,e.pos.y+1.2,e.pos.z,0xffa23a,12,5,0.6);
  });
}

function startStageChallenge(){
  if(stageState.phase!=='beacons'||!arenaDef)return;
  const st=S_DEF(),ch=st.challenge;
  stageState.phase='challenge';
  stageState.waveIdx=0;
  stageState.challengeEntities=[];
  if(arenaBeam)arenaBeam.visible=true;
  if(ch.type==='waves'){
    spawnChallengeWave(ch.waves[0]);
  } else {
    // Spawn destructible challenge structures + guards in the arena
    for(let i=0;i<ch.targetCount;i++){
      const ang=i/ch.targetCount*TAU+0.35,r=13.5;
      const e=spawnEnemy(ch.targetType,arenaDef.x+Math.cos(ang)*r,arenaDef.z+Math.sin(ang)*r,{x:arenaDef.x,z:arenaDef.z});
      e.challengeTarget=true;e.challenge=true;
      stageState.challengeEntities.push(e);
      burst(e.pos.x,e.pos.y+2,e.pos.z,0x55f6ff,18,6,0.8);
    }
    spawnChallengeWave(ch.guards);
  }
  toastAll(`⚡ STAGE CHALLENGE UNLOCKED: <b>${ch.title}</b>!<br><span style="font-size:15px">${ch.desc} Follow the compass to <b>${arenaDef.name}</b>!</span>`,7.5);
}

function spawnStageBoss(){
  if(stageState.phase==='boss'||stageState.phase==='portal'||!arenaDef)return;
  const st=S_DEF(),bDef=st.boss;
  stageState.phase='boss';
  // Clean up any leftover challenge minions so the boss duel is clear
  for(const ce of stageState.challengeEntities){if(ce.alive){ce.alive=false;ce.g.visible=false;ce.shadow.visible=false;}}
  const e=spawnEnemy(bDef.type,arenaDef.x,arenaDef.z,{x:arenaDef.x,z:arenaDef.z});
  e.lair=arenaDef;e.isStageBoss=true;
  const sk=textSprite('☠','#ff6a5a',80);sk.scale.set(3.2,3.2,1);sk.position.set(arenaDef.x,arenaDef.h+15,arenaDef.z);worldGroup.add(sk);e.skull=sk;
  bosses.push(e);stageState.bossEntity=e;
  if(arenaBeam){arenaBeam.visible=true;arenaBeam.material.color.setHex(0xff5238);}
  burst(arenaDef.x,arenaDef.h+3,arenaDef.z,0xff5238,50,12,1.2,4);
  toastAll(`☠ STAGE BOSS AWAKENS: <b>${bDef.name}</b> — ${bDef.title}! ☠<br><span style="font-size:15px">Defeat the boss in <b>${arenaDef.name}</b> to open the Time Portal!</span>`,7);
}

function challengeRemaining(){
  const ch=S_DEF().challenge;
  if(ch.type==='waves')return stageState.challengeEntities.filter(e=>e.alive).length;
  return stageState.challengeEntities.filter(e=>e.challengeTarget&&e.alive).length;
}

function checkStageProgression(){
  if(stageState.phase==='challenge'){
    const ch=S_DEF().challenge;
    if(challengeRemaining()<=0){
      if(ch.type==='waves'&&stageState.waveIdx+1<ch.waves.length){
        stageState.waveIdx++;
        stageState.challengeEntities=[];
        spawnChallengeWave(ch.waves[stageState.waveIdx]);
        toastAll(`⚡ <b>${ch.title}</b> — Wave ${stageState.waveIdx+1}/${ch.waves.length} incoming!`,4.5);
      } else {
        spawnStageBoss();
      }
    }
  } else if(stageState.phase==='boss'){
    if(stageState.bossEntity&&!stageState.bossEntity.alive){
      stageState.phase='portal';stageState.bossDefeated=true;
      if(arenaBeam)arenaBeam.visible=false;
      spawnExitPortal();
      const next=STAGES[curStage+1];
      toastAll(next
        ?`🌀 TIME PORTAL OPENED! Step into the golden portal in <b>${arenaDef.name}</b> to travel to the <b>${next.name}</b>!`
        :`✦ THE SINGULARITY IS FREED! Step into the golden Victory Gate in <b>${arenaDef.name}</b>!`,8);
    }
  }
}

// ------------------------------------------------------------ projectiles
const projs=[];
const PROJ_LOOK={
  arrow:{geo:new THREE.BoxGeometry(0.06,0.06,0.85),col:0x8a5a33},
  firearrow:{geo:new THREE.BoxGeometry(0.07,0.07,0.9),col:0xff822e},
  bolt:{geo:new THREE.BoxGeometry(0.07,0.07,0.75),col:0xd6dee6},
  javelin:{geo:new THREE.BoxGeometry(0.07,0.07,1.45),col:0xd89d4c},
  throwaxe:{geo:new THREE.BoxGeometry(0.32,0.32,0.08),col:0x9aa0a8},
  pebble:{geo:new THREE.DodecahedronGeometry(0.16,0),col:0x969aa0},
  stone:{geo:new THREE.DodecahedronGeometry(0.24,0),col:0x7e8288},
  boulder:{geo:new THREE.DodecahedronGeometry(0.46,0),col:0x7c6f60},
  cannonball:{geo:new THREE.SphereGeometry(0.32,8,7),col:0x2b2d34},
  bullet:{geo:new THREE.BoxGeometry(0.06,0.06,0.95),col:0xffe478},
  rocket:{geo:new THREE.CylinderGeometry(0.11,0.14,0.85,7),col:0xff6a2a},
  electric:{geo:new THREE.OctahedronGeometry(0.28,0),col:0x66f2ff},
  laser:{geo:new THREE.BoxGeometry(0.08,0.08,1.55),col:0x4ff6ff},
  plasma:{geo:new THREE.IcosahedronGeometry(0.3,0),col:0xff55dd},
  antimatter:{geo:new THREE.OctahedronGeometry(0.38,0),col:0xc864ff},
  arcane:{geo:new THREE.OctahedronGeometry(0.24,0),col:0x7ff6ff},
  nature:{geo:new THREE.OctahedronGeometry(0.28,0),col:0x78ee6e},
  solar:{geo:new THREE.OctahedronGeometry(0.27,0),col:0xffd85a},
  fire:{geo:new THREE.IcosahedronGeometry(0.3,0),col:0xff7a22},
  frost:{geo:new THREE.OctahedronGeometry(0.3,0),col:0x9fe6ff},
  poison:{geo:new THREE.IcosahedronGeometry(0.32,0),col:0x8fd14f},
  star:{geo:new THREE.OctahedronGeometry(0.32,0),col:0xd9c8ff},
  sand:{geo:new THREE.IcosahedronGeometry(0.28,0),col:0xe2c08a},
};
const isStraightProj=t=>t==='arrow'||t==='firearrow'||t==='bolt'||t==='javelin'||t==='bullet'||t==='laser'||t==='rocket';
const projGrav=t=>(t==='arrow'||t==='firearrow'||t==='bolt'||t==='javelin'||t==='pebble'||t==='stone'||t==='throwaxe')?4:(t==='cannonball'||t==='boulder')?6.5:0;
function spawnProj(o){
  const L=PROJ_LOOK[o.type]||PROJ_LOOK.arcane,m=new THREE.Mesh(L.geo,MG(L.col));m.position.set(o.x,o.y,o.z);
  m.lookAt(o.x+o.dx,o.y+o.dy,o.z+o.dz);worldGroup.add(m);
  const autoSplash=(o.type==='cannonball'||o.type==='rocket'||o.type==='boulder'||o.type==='antimatter')?3.4:0;
  projs.push({...o,m,vx:o.dx*o.spd,vy:o.dy*o.spd,vz:o.dz*o.spd,life:o.life||2.6,grav:projGrav(o.type),splash:o.splash||autoSplash});
}
function explodeProj(pr){
  const x=pr.m.position.x,y=pr.m.position.y,z=pr.m.position.z;
  const col=(PROJ_LOOK[pr.type]||PROJ_LOOK.arcane).col;
  burst(x,y,z,pr.type==='cannonball'||pr.type==='rocket'?0xff7a22:col,pr.splash?18:6,pr.splash?7:3,0.5);
  if(pr.splash){
    if(pr.owner!=='enemy'){
      for(const e of enemies){if(!e.alive||!e.near)continue;const d=Math.hypot(e.pos.x-x,e.pos.z-z);if(d<pr.splash+e.radius)damageEnemy(e,Math.ceil(pr.dmg*0.65),pr.owner,{elem:pr.elem,dx:e.pos.x-x,dz:e.pos.z-z,kb:5});}
    } else {
      spawnGroundRing(x,heightAt(x,z),z,0.5,pr.splash,0xff6a22,0.35,0.65);
      for(const pl of players){if(pl.downed)continue;if(Math.hypot(pl.pos.x-x,pl.pos.z-z)<pr.splash)damagePlayer(pl,Math.max(1,pr.dmg-1),x,z);}
    }
  }
  worldGroup.remove(pr.m);pr.dead=true;
}
function updateProjs(dt){
  for(const pr of projs){
    if(pr.dead)continue;pr.life-=dt;pr.vy-=pr.grav*dt;
    const p=pr.m.position;p.x+=pr.vx*dt;p.y+=pr.vy*dt;p.z+=pr.vz*dt;
    if(!isStraightProj(pr.type)){pr.m.rotation.x+=dt*7;pr.m.rotation.y+=dt*6;}else pr.m.lookAt(p.x+pr.vx,p.y+pr.vy,p.z+pr.vz);
    if(pr.life<=0||p.y<heightAt(p.x,p.z)){explodeProj(pr);continue;}
    if(pr.owner==='enemy'){
      for(const pl of players){if(pl.downed)continue;const dx=pl.pos.x-p.x,dz=pl.pos.z-p.z,dy=pl.pos.y+1-p.y;
        if(dx*dx+dz*dz<0.95&&Math.abs(dy)<1.4){damagePlayer(pl,pr.dmg,p.x-pr.vx,p.z-pr.vz);if(pr.type==='frost')pl.chillT=2.5;explodeProj(pr);break;}}
    } else {
      for(const e of enemies){if(!e.alive||!e.near)continue;const dx=e.pos.x-p.x,dz=e.pos.z-p.z,r=e.radius+0.5;
        if(dx*dx+dz*dz<r*r&&p.y>e.pos.y-0.5&&p.y<e.pos.y+(e.T.fly||0)+2.6*e.T.scale){damageEnemy(e,pr.dmg,pr.owner,{elem:pr.elem,dx:pr.vx,dz:pr.vz,kb:4});explodeProj(pr);break;}}
    }
  }
  for(let i=projs.length-1;i>=0;i--)if(projs[i].dead)projs.splice(i,1);
}
function fireAt(e,tgt,type,spread=0){
  const fy=(e.T.fly||0)+1.1*e.T.scale,sx=e.pos.x,sy=e.pos.y+fy,sz=e.pos.z;
  const tx=tgt.pos.x+tgt.vel.x*0.22,ty=tgt.pos.y+1.0,tz=tgt.pos.z+tgt.vel.z*0.22;
  let dx=tx-sx,dy=ty-sy,dz=tz-sz;const d=Math.hypot(dx,dy,dz)||1;dx/=d;dy/=d;dz/=d;
  if(spread){const c=Math.cos(spread),s=Math.sin(spread),nx=dx*c-dz*s,nz=dx*s+dz*c;dx=nx;dz=nz;}
  const spd=type==='bullet'||type==='laser'?38:type==='bolt'||type==='arrow'?25:type==='cannonball'||type==='boulder'?22:type==='rocket'?26:17;
  const lift=projGrav(type)>0?Math.min(0.22,d*projGrav(type)/(2*spd*spd)):0;
  if(type==='cannonball')burst(sx+dx*1.4,sy+0.3,sz+dz*1.4,0xffaa44,12,5,0.45);
  spawnProj({x:sx,y:sy,z:sz,dx,dy:dy+lift,dz,spd,dmg:e.dmg,type,owner:'enemy'});
}

// ------------------------------------------------------------ damage & death
function damageEnemy(e,dmg,p,o={}){
  if(!e.alive)return;
  let bonus=0;
  if(p&&p.role){
    if(e.markT>0&&e.markRole&&e.markRole!==p.role){
      bonus=2;e.markT=0;e.markRole=null;
      burst(e.pos.x,e.pos.y+1.1*e.T.scale+(e.T.fly||0),e.pos.z,0xffe066,14,6,0.5);
    } else {e.markRole=p.role;e.markT=5;}
  }
  e.hp-=(dmg+bonus);e.hurtT=0.26;e.recoil=1.0;e.provoked=true;e.lastHitBy=p;
  if(e.T.model==='slime'){e.sqVel-=5.5;}
  if(!e.T.stationary){
    const nd=Math.hypot(o.dx||0,o.dz||0)||1,kb=(o.kb||10)*(e.T.heavy?0.35:1)*(e.boss?0.25:1);
    e.kb.set((o.dx||0)/nd*kb,0,(o.dz||0)/nd*kb);
  }
  if(o.elem==='frost'){e.slowT=2.8;burst(e.pos.x,e.pos.y+1,e.pos.z,0xbff2ff,6,3,0.4);}
  if(o.elem==='fire'){e.burnT=3;}
  if(!e.T.heavy&&!e.T.stationary&&e.state==='windup'){e.state='recover';e.t=0.45;}
  if(e.state==='idle'||e.state==='return'){e.state='chase';}
  burst(e.pos.x,e.pos.y+0.9*e.T.scale+(e.T.fly||0),e.pos.z,0xfff2c0,8,5,0.35);
  if(e.hp<=0)killEnemy(e,p);
}
function killEnemy(e,p){
  e.alive=false;e.dyingT=e.boss?1.1:0.6;e.bg.visible=e.fg.visible=false;
  if(e.slamRing)e.slamRing.visible=false;
  stats.defeated++;
  burst(e.pos.x,e.pos.y+1,e.pos.z,e.T.col,e.boss?60:18,e.boss?10:6,e.boss?1.6:0.9);
  for(const [k,ch] of Object.entries(e.T.drops||{})){if(rand()<ch)addPickup(k.trim(),e.pos.x+rr(-1,1),e.pos.z+rr(-1,1),false);}
  const [c0,c1]=e.T.coins;const c=ri(c0,c1);
  if(e.boss){
    e.defeated=true;if(e.skull)e.skull.visible=false;
    for(const pl of players){pl.coins+=c;if(e.T.weapon)giveWeapon(pl,e.T.weapon,true);}
    const mw=e.T.weapon?resolveWeapon(e.T.weapon,'mage'):null,rw=e.T.weapon?resolveWeapon(e.T.weapon,'ranger'):null;
    toastAll(`☠ ${e.T.name} is defeated! ☠<br><span style="font-size:15px">+${c} 🪙 each${mw?` · Wren got ${wName(mw)} · Ash got ${wName(rw)}`:''}</span>`,5.5);
    for(let i=0;i<2;i++)addPickup('goldapple',e.pos.x+rr(-2,2),e.pos.z+rr(-2,2),false);
  } else if(p&&c>0){p.coins+=c;}
  questEvent('kill',e.type);
  checkStageProgression();
}
function damageAoE(x,z,r,dmg){for(const p of players){if(p.downed)continue;if(Math.hypot(p.pos.x-x,p.pos.z-z)<r)damagePlayer(p,dmg,x,z);}}

// ------------------------------------------------------------ AI & animation
function isNight(){return tod<0.22||tod>0.78;}
function animMonster(e,dt,t,spdActual,hopY,hopPh){
  const T=e.T,m=T.model,k=1-Math.exp(-12*dt);
  const spN=clamp(spdActual/Math.max(1,T.speed||1),0,1.4);
  const moving=clamp(spdActual/0.9,0,1);
  const wind=e.state==='windup'||e.state==='slam'||e.state==='volley';
  const windProg=wind?clamp(1-e.t/Math.max(0.2,e.state==='slam'?1.2:e.state==='volley'?0.8:e.windup),0,1):0;
  const breath=Math.sin(t*2.4+e.bobT*0.1);
  const ph=e.bobT;

  e.recoil=Math.max(0,e.recoil-dt*4.5);
  const turnR=dt>1e-4?clamp(angleDiff(e.prevFacing,e.facing)/dt,-6,6):0;
  e.prevFacing=e.facing;
  e.roll=lerp(e.roll,clamp(-turnR*0.075*(T.fly?2.2:moving),-0.45,0.45),1-Math.exp(-8*dt));

  let tgtSlope=0;
  if(m==='boar'||m==='wolf'||m==='sabertooth'||m==='mammoth'||m==='crab'){
    const fx=Math.sin(e.facing)*0.9,fz=Math.cos(e.facing)*0.9;
    tgtSlope=clamp(-Math.atan2(heightAt(e.pos.x+fx,e.pos.z+fz)-heightAt(e.pos.x-fx,e.pos.z-fz),1.8),-0.45,0.45);
  }
  e.slopePitch=lerp(e.slopePitch,tgtSlope,1-Math.exp(-7*dt));

  const flyOff=T.fly?T.fly+Math.sin(ph*0.45)*0.28:0;
  e.g.position.set(e.pos.x,e.pos.y+flyOff+hopY,e.pos.z);
  e.g.rotation.y=e.facing;
  e.inner.rotation.z=e.roll;
  e.inner.rotation.x=e.slopePitch-e.recoil*(T.stationary?0.1:0.26);
  e.inner.scale.setScalar(T.scale);

  if(m==='boar'||m==='wolf'||m==='sabertooth'||m==='mammoth'){
    const gallop=m==='mammoth'?0:(spN>0.55?smoothstep(0.55,0.9,spN):0);
    const s=Math.sin(ph*(m==='mammoth'?0.65:1));
    const amp=moving*(m==='mammoth'?0.42:0.52+gallop*0.48);
    const phases=[s,lerp(-s,Math.sin(ph+0.45),gallop),lerp(-s,-s,gallop),lerp(s,-Math.sin(ph+0.45),gallop)];
    e.legs.forEach((lg,i)=>{lg.hip.rotation.x=phases[i]*amp;lg.knee.rotation.x=(i<2?-0.12:0.18)+Math.max(0,-phases[i])*moving*0.4*(i<2?-1:1);});
    e.body.position.y=(m==='mammoth'?1.25:m==='boar'?0.72:0.78)+Math.abs(s)*0.07*moving+breath*0.015;
    e.body.rotation.x=s*0.14*gallop+(wind?(m==='mammoth'?-0.2:0.24)*windProg:0);
    if(e.head)e.head.rotation.x=wind?(m==='mammoth'?-0.35:0.2)*windProg:breath*0.04;
    e.ears.forEach((er,i)=>{er.rotation.z=(i?-1:1)*(0.12+Math.sin(t*5+i)*0.08);});
    if(e.tail.length)e.tail[0].rotation.x=m==='mammoth'?(wind?-0.65*windProg:Math.sin(t*2.6)*0.25):0.15;
  } else if(m==='caveman'||m==='soldier'||m==='skeleton'||m==='mech'){
    const s=Math.sin(ph*(m==='mech'?0.7:1)),c=Math.cos(ph*(m==='mech'?0.7:1)),amp=moving*0.65;
    e.legs.forEach((lg,i)=>{const p0=i?-s:s,pC=i?c:-c;lg.hip.rotation.x=p0*amp;lg.knee.rotation.x=0.08+Math.max(0,pC)*moving*0.65;});
    e.body.position.y=(m==='mech'?1.25:0.84)+Math.abs(c)*0.05*moving+breath*0.012;
    e.body.rotation.x=0.08*moving+(wind&&!T.ai?-0.18*windProg:0);
    if(e.arms.length>=2){
      if(e.state==='slam'){e.arms[0].sh.rotation.x=lerp(-0.4,-2.8,windProg);e.arms[1].sh.rotation.x=lerp(-0.4,-2.8,windProg);}
      else if(wind){
        if(T.ai==='ranged'){e.arms[0].sh.rotation.x=-1.35;e.arms[1].sh.rotation.x=-1.45;e.arms[1].el.rotation.x=-0.2-windProg*0.35;}
        else{e.arms[1].sh.rotation.x=lerp(-0.3,-2.55,windProg);e.arms[1].el.rotation.x=-0.35;e.arms[0].sh.rotation.x=-0.5;}
      } else {
        e.arms[0].sh.rotation.x=-s*amp*0.65-(T.shield?0.45:0);
        e.arms[1].sh.rotation.x=s*amp*0.65-(T.ai==='ranged'?0.75:0.35);
        e.arms[0].el.rotation.x=-0.35;e.arms[1].el.rotation.x=-0.35;
      }
    }
  } else if(m==='drone'){
    e.rotors.forEach(rt=>rt.rotation.y+=dt*22);
    e.body.rotation.x=clamp(spN*0.25,0,0.3);
    if(e.core)e.core.rotation.y+=dt*3;
  } else if(m==='cannon'){
    if(e.barrel)e.barrel.position.z=0.1-e.recoil*0.28;
  } else if(m==='turret'){
    e.rotors.forEach(rt=>rt.rotation.y+=dt*2.4);
  } else if(m==='obelisk'){
    if(e.core){e.core.rotation.y+=dt*2.4;e.core.position.y=4.3+Math.sin(t*3)*0.22;}
    e.shards.forEach((rg,i)=>{rg.rotation.z+=dt*(i?-2.2:1.8);rg.rotation.x+=dt*0.8;});
  } else if(m==='overlord'){
    if(e.core){e.core.rotation.y+=dt*2.2;e.core.scale.setScalar(1+Math.sin(t*5)*0.12+(wind?0.3*windProg:0));}
    e.shards.forEach((rg,i)=>{rg.rotation.x+=dt*(1.4+i*0.5);rg.rotation.y+=dt*(i%2?-1.8:1.6);});
    e.arms.forEach((ar,i)=>{ar.sh.position.y=0.5+Math.sin(t*3+i*Math.PI)*0.22;ar.sh.rotation.x=wind?-0.45*windProg:0;});
  } else if(m==='golem'){
    const s=Math.sin(ph*0.75),c=Math.cos(ph*0.75),amp=moving*0.58;
    e.legs.forEach((lg,i)=>{const p0=i?-s:s,pC=i?c:-c;lg.hip.rotation.x=p0*amp;lg.knee.rotation.x=0.08+Math.max(0,pC)*moving*0.52;});
    e.body.position.y=0.92+Math.abs(c)*0.08*moving+breath*0.02;
    e.body.rotation.z=s*0.1*moving;
    if(e.state==='slam'){e.arms.forEach(ar=>ar.sh.rotation.x=lerp(-0.4,-2.9,windProg));}
    else if(wind){e.arms[1].sh.rotation.x=lerp(-0.3,-2.6,windProg);e.arms[0].sh.rotation.x=-0.4;}
    else{e.arms[0].sh.rotation.x=-s*amp*0.8;e.arms[1].sh.rotation.x=s*amp*0.8;}
  } else if(m==='crab'){
    e.legs.forEach(lg=>{const p=ph*1.5+lg.k*1.2+(lg.side>0?0:Math.PI);lg.hip.rotation.y=lg.baseY+Math.sin(p)*moving*0.34;lg.hip.rotation.z=lg.side*Math.max(0,Math.cos(p))*moving*0.3;});
    e.pincers.forEach((pc,i)=>{const snap=Math.pow(Math.max(0,Math.sin(t*(wind?14:3.2)+i*1.5)),4);pc.top.rotation.x=-0.12-snap*0.42;pc.bot.rotation.x=0.12+snap*0.32;});
  } else if(m==='slime'){
    const targetSq=hopY>0.06?(1+clamp(hopY*0.42,0,0.42)):(wind?0.72:1+breath*0.045);
    e.sqVel+=((targetSq-e.sq)*58-e.sqVel*7.5)*dt;e.sq=clamp(e.sq+e.sqVel*dt,0.52,1.55);
    const invW=1/Math.sqrt(e.sq);e.body.scale.set(invW,e.sq,invW);
  } else if(m==='toad'){
    const inAir=hopY>0.06;
    e.body.rotation.x=inAir?lerp(-0.48,0.42,clamp(hopPh/0.55,0,1)):(wind?-0.22*windProg:0);
    if(e.throat){const puff=1+Math.sin(t*(wind?14:3.2)+e.grazeT)*0.18;e.throat.scale.setScalar(puff);}
  } else if(m==='bat'||m==='imp'){
    const flap=Math.sin(t*12+e.grazeT),flapLag=Math.sin(t*12-0.6+e.grazeT);
    e.wings.forEach(w=>{w.in.rotation.z=w.sx*(flap*0.85+0.12);w.out.rotation.z=w.sx*(flapLag*0.62-0.18);});
    if(e.orb)e.orb.rotation.y+=dt*5;
  }

  if(e.slamRing){
    if(e.state==='slam'){
      e.slamRing.visible=true;
      e.slamRing.position.set(e.pos.x,heightAt(e.pos.x,e.pos.z)+0.12,e.pos.z);
      e.slamRing.scale.setScalar(lerp(1.8,7.5,windProg));
      e.slamRing.material.opacity=0.32+0.42*Math.abs(Math.sin(t*14));
    } else e.slamRing.visible=false;
  }
  if(e.bodyMat.emissive){
    if(e.hurtT>0){e.bodyMat.emissive.setHex(0xff2a2a);e.bodyMat.emissiveIntensity=0.9;}
    else if(wind){e.bodyMat.emissive.setHex(Math.floor(e.t*14)%2?0x663300:0x000000);e.bodyMat.emissiveIntensity=0.8;}
    else if(e.slowT>0){e.bodyMat.emissive.setHex(0x286888);e.bodyMat.emissiveIntensity=0.65;}
    else if(e.burnT>0){e.bodyMat.emissive.setHex(0x7a2600);e.bodyMat.emissiveIntensity=0.7;}
    else{e.bodyMat.emissive.setHex(0x000000);e.bodyMat.emissiveIntensity=0;}
  }

  const showBar=(e.hp<e.maxHp||e.challengeTarget)&&!e.boss;e.bg.visible=e.fg.visible=showBar;if(showBar)e.fg.scale.x=Math.max(0,e.hp/e.maxHp)*1.15;
  updateShadow(e.shadow,e.pos.x,e.pos.y+flyOff+hopY,e.pos.z,Math.max(0.55,T.radius*1.15),false);
}

function updateEnemy(e,dt,t=0){
  if(!e.alive){
    if(e.dyingT>0){
      e.dyingT-=dt;
      const dur=e.boss?1.1:0.6,k=clamp(1-e.dyingT/dur,0,1);
      e.g.visible=true;e.inner.rotation.x=lerp(0,-1.45,smoothstep(0,0.65,k));
      e.inner.scale.setScalar(Math.max(0.01,e.T.scale*(1-smoothstep(0.45,1,k))));
      e.shadow.material.opacity=0.8*(1-k);
      if(e.dyingT<=0){e.g.visible=false;e.shadow.visible=false;}
    }
    return;
  }
  let tgt=null,td=1e9;for(const p of players){if(p.downed)continue;const d=Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z);if(d<td){td=d;tgt=p;}}
  let md=1e9;for(const p of players){md=Math.min(md,Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z));}
  const T=e.T,asleep=T.nocturnal&&!isNight()&&e.state==='idle';
  e.near=md<175&&!asleep;e.g.visible=e.near;
  if(!e.near){e.shadow.visible=false;if(e.slamRing)e.slamRing.visible=false;return;}
  if(md>135&&e.state==='idle'&&!T.stationary){updateShadow(e.shadow,e.pos.x,e.pos.y,e.pos.z,Math.max(0.55,T.radius*1.15),false);return;}
  e.hurtT=Math.max(0,e.hurtT-dt);e.t-=dt;e.slowT=Math.max(0,e.slowT-dt);e.markT=Math.max(0,e.markT-dt);e.slamCd-=dt;e.volleyCd-=dt;
  if(e.burnT>0){e.burnT-=dt;e.burnTick-=dt;if(e.burnTick<=0){e.burnTick=1;burst(e.pos.x,e.pos.y+1,e.pos.z,0xff8a2a,6,3,0.5);e.hp-=1;e.hurtT=0.15;if(e.hp<=0){killEnemy(e,e.lastHitBy);return;}}}

  // Stationary Cannons / Turrets / Obelisks rotate & fire at players in range
  if(T.stationary){
    if(tgt&&td<(T.range||34)){
      e.facing+=angleDiff(e.facing,Math.atan2(tgt.pos.x-e.pos.x,tgt.pos.z-e.pos.z))*Math.min(1,4.5*dt);
      if(e.state==='windup'){
        if(e.t<=0){fireAt(e,tgt,T.proj);e.recoil=1.0;e.state='recover';e.t=rr(1.6,2.5);}
      } else if(e.t<=0){e.state='windup';e.t=e.windup;e.tgt=tgt;}
    } else {e.state='idle';}
    e.bobT+=dt*2.2;
    animMonster(e,dt,t,0,0,0);
    return;
  }

  const homeD=Math.hypot(e.pos.x-e.home.x,e.pos.z-e.home.z),leash=e.boss||e.challenge?55:65;
  const aggro=T.passive&&!e.provoked?0:e.aggro;
  if((e.state==='idle'||e.state==='return')&&tgt&&td<aggro&&homeD<leash-10)e.state='chase';
  let tx=null,tz=null,sp=0;const spd=e.speed*(e.slowT>0?0.45:1);
  switch(e.state){
    case 'idle':if(e.t<=0){e.t=rr(2.2,5.5);const a=rand()*TAU,r=rr(0,6);e.wx=e.home.x+Math.cos(a)*r;e.wz=e.home.z+Math.sin(a)*r;}tx=e.wx;tz=e.wz;sp=1.4;break;
    case 'return':tx=e.home.x;tz=e.home.z;sp=spd;if(homeD<2.5){e.state='idle';e.provoked=false;if(e.boss)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*0.35);}break;
    case 'chase':
      if(!tgt||td>Math.max(aggro,24)*1.9||homeD>leash){e.state='return';break;}
      tx=tgt.pos.x;tz=tgt.pos.z;sp=spd;
      if(e.boss&&T.slam&&e.slamCd<=0&&td<9.5){e.state='slam';e.t=1.2;e.slamCd=rr(5.5,8.5);break;}
      if(e.boss&&T.volley&&e.volleyCd<=0&&td>6&&td<36){e.state='volley';e.t=0.8;e.volleyCd=rr(3.8,5.8);e.tgt=tgt;break;}
      if(T.ai==='ranged'){
        if(td<T.range){sp=td<6?-spd*0.8:0;if(td>3.5&&e.t<=0){e.state='windup';e.t=e.windup;e.tgt=tgt;}else if(td<e.reach){e.state='windup';e.t=e.windup;e.tgt=tgt;e.melee=true;}}
      } else if(td<e.reach){e.state='windup';e.t=e.windup;e.tgt=tgt;}
      break;
    case 'windup':if(e.tgt){e.facing+=angleDiff(e.facing,Math.atan2(e.tgt.pos.x-e.pos.x,e.tgt.pos.z-e.pos.z))*Math.min(1,8*dt);}
      if(e.t<=0){const p=e.tgt;
        if(T.ai==='ranged'&&!e.melee){if(p&&!p.downed)fireAt(e,p,T.proj);e.state='recover';e.t=rr(1.0,1.7);}
        else{if(p&&!p.downed){const d=Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z);if(d<e.reach+0.9&&Math.abs(p.pos.y-e.pos.y)<2.2+T.scale)damagePlayer(p,e.dmg,e.pos.x,e.pos.z);}
          burst(e.pos.x+Math.sin(e.facing)*1.2*T.scale,e.pos.y+0.5,e.pos.z+Math.cos(e.facing)*1.2*T.scale,0xd9c9a0,6,3,0.3);e.state='recover';e.t=0.7;}
        e.melee=false;}
      break;
    case 'slam':if(e.t<=0){const r=7.5;damageAoE(e.pos.x,e.pos.z,r,e.dmg+1);
        spawnGroundRing(e.pos.x,e.pos.y,e.pos.z,1.2,r,T.acc||0xff8a3a,0.5,0.75);
        for(let i=0;i<16;i++){const a=i/16*TAU;burst(e.pos.x+Math.cos(a)*r*0.7,e.pos.y+0.4,e.pos.z+Math.sin(a)*r*0.7,T.acc||0xd9c9a0,3,5,0.6);}
        e.state='recover';e.t=1.1;}break;
    case 'volley':if(e.tgt&&e.t<=0){for(let i=-2;i<=2;i++)fireAt(e,e.tgt,T.volley,i*0.2);e.state='recover';e.t=1.0;}break;
    case 'recover':if(e.t<=0)e.state=tgt?'chase':'return';break;
  }
  let mx=0,mz=0;
  if(tx!==null&&sp!==0){const dx=tx-e.pos.x,dz=tz-e.pos.z,d=Math.hypot(dx,dz);if(d>0.5){mx=dx/d*sp;mz=dz/d*sp;e.facing+=angleDiff(e.facing,Math.atan2(dx,dz))*Math.min(1,8*dt);}}
  let hopY=0,hopPh=0;
  if(T.ai==='hop'&&(mx||mz)){
    e.hopT+=dt/0.75;hopPh=e.hopT%1;
    if(hopPh<0.55){hopY=Math.sin(hopPh/0.55*Math.PI)*1.0*T.scale*0.65;mx*=1.6;mz*=1.6;e.wasHopAir=true;}
    else{if(e.wasHopAir){e.wasHopAir=false;if(T.model==='slime')e.sqVel-=6.5;}mx=0;mz=0;}
  }
  const ak=1-Math.exp(-(T.ai==='hop'?16:8.5)*dt);
  e.vx=lerp(e.vx,mx,ak);e.vz=lerp(e.vz,mz,ak);
  e.kb.multiplyScalar(Math.exp(-7*dt));
  const nx=e.pos.x+(e.vx+e.kb.x)*dt,nz=e.pos.z+(e.vz+e.kb.z)*dt;
  if(heightAt(nx,nz)>WATER+0.2||T.fly){e.pos.x=nx;e.pos.z=nz;}
  for(const p of players){const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz),m=e.radius+0.45;if(d<m&&d>1e-3&&Math.abs(p.pos.y-e.pos.y)<2*T.scale){e.pos.x+=dx/d*(m-d);e.pos.z+=dz/d*(m-d);}}
  e.pos.y=Math.max(heightAt(e.pos.x,e.pos.z),T.fly?WATER:-99);if(!T.fly||!e.boss)pushOut(e.pos,e.radius);
  const spdActual=Math.hypot(e.vx,e.vz);
  e.bobT+=dt*(spdActual>0.4?clamp(spdActual*1.65,3.5,14):2.2);
  animMonster(e,dt,t,spdActual,hopY,hopPh);
}
function respawnEnemies(){
  for(const e of enemies){if(!e.alive&&!e.boss&&!e.challenge&&!e.T.stationary){e.alive=true;e.dyingT=0;e.hp=e.maxHp;e.pos.set(e.spawn.x,heightAt(e.spawn.x,e.spawn.z),e.spawn.z);e.vx=0;e.vz=0;e.inner.rotation.set(0,0,0);e.inner.scale.setScalar(e.T.scale);e.state='idle';e.provoked=false;e.burnT=0;e.slowT=0;}}
}

buildMonstersStage(STAGES[0]);
