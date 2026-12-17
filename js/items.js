// ============================================================ items, era weapons, pickups, chests
const ITEM={
  apple:{heal:2,label:'Apple',icon:'🍎',food:1},
  mushroom:{heal:1,label:'Mushroom',icon:'🍄',food:1},
  meat:{heal:3,label:'Meat',icon:'🍖',food:1},
  berry:{heal:1,label:'Berries',icon:'🫐',food:1},
  cactus:{heal:2,label:'Cactus fruit',icon:'🌵',food:1},
  honey:{heal:4,label:'Honeycomb',icon:'🍯',food:1},
  goldapple:{heal:30,label:'Golden apple',icon:'🌟',food:1},
  potion:{heal:8,label:'Health potion',icon:'🧪'},
  tonic:{label:'Stamina tonic',icon:'⚡'},
  wood:{label:'Wood',icon:'🪵'},flint:{label:'Flint',icon:'🪨'},
  ore:{label:'Iron ore',icon:'⛓️'},crystal:{label:'Frost crystal',icon:'💎'},
  ember:{label:'Emberstone',icon:'🔶'},herb:{label:'Bogroot',icon:'🌿'},
  relic:{label:'Relic',icon:'🏺'},
};
const FOODS=['apple','mushroom','meat','berry','cactus','honey','goldapple'];
const MATS=['wood','flint','ore','crystal','ember','herb'];
const FIRE_WOOD=3,FIRE_FLINT=1;

const WEAPONS={
  // ========== STAGE 1: CAVEMAN ERA ==========
  // Mage staves
  totemstick:{name:'Shaman Totem',role:'mage',kind:'staff',style:'totem',dmg:1,cd:0.38,ranged:'fire',spd:30,elem:'fire',tier:0,col:0xff8b3d},
  flintstaff:{name:'Flint-Spark Staff',role:'mage',kind:'staff',style:'totem',dmg:2,cd:0.42,ranged:'fire',spd:32,elem:'fire',tier:1,col:0xffa23a},
  amberrod:{name:'Amber Spirit Staff',role:'mage',kind:'staff',style:'totem',dmg:3,cd:0.46,ranged:'nature',spd:30,splash:2.4,tier:2,col:0xf2b838},
  bonestaff:{name:'Mammoth Bone Staff',role:'mage',kind:'staff',style:'totem',dmg:4,cd:0.5,ranged:'boulder',spd:28,splash:3.0,multi:2,tier:3,col:0xffe29a},
  // Ranger clubs, stones, flint & bone
  club:{name:'Wooden Club',role:'ranger',kind:'club',dmg:2,cd:0.38,reach:2.5,arc:1.55,chop:2,tier:0,col:0x8a5a33},
  sling:{name:'Throwing Stones',role:'ranger',kind:'sling',dmg:2,cd:0.44,ranged:'pebble',spd:36,tier:0,col:0x9aa0a6},
  boneclub:{name:'Spiked Bone Club',role:'ranger',kind:'club',dmg:3,cd:0.42,reach:2.6,arc:1.6,kb:12,chop:2,tier:1,col:0xeae2ce},
  flintaxe:{name:'Flint Hand-Axe',role:'ranger',kind:'axe',dmg:3,cd:0.44,reach:2.5,arc:1.45,chop:3,tier:1,col:0x6d747e},
  obsidianspear:{name:'Obsidian Spear',role:'ranger',kind:'spear',dmg:4,cd:0.46,reach:3.8,arc:0.85,tier:2,col:0x363244},
  throwaxes:{name:'Flint Throwing Axes',role:'ranger',kind:'axe',dmg:3,cd:0.46,ranged:'throwaxe',spd:34,tier:2,col:0x8d8882},
  mammothclub:{name:'Mammoth Crusher',role:'ranger',kind:'club',dmg:5,cd:0.56,reach:3.0,arc:1.75,kb:16,chop:3,tier:3,col:0xf0e4c8},

  // ========== STAGE 2: ANCIENT ERA ==========
  // Mage staves
  ankhstaff:{name:'Bronze Ankh Staff',role:'mage',kind:'staff',style:'ankh',dmg:2,cd:0.38,ranged:'solar',spd:34,elem:'fire',tier:1,col:0xffd564},
  lotusstaff:{name:'Nile Lotus Staff',role:'mage',kind:'staff',style:'orb',dmg:3,cd:0.44,ranged:'nature',spd:32,splash:2.6,tier:2,col:0x6ee6b0},
  serpentstaff:{name:'Cobra Scepter',role:'mage',kind:'staff',style:'ankh',dmg:4,cd:0.48,ranged:'poison',spd:32,splash:3.0,tier:3,col:0x8fd14f},
  pharaohstaff:{name:'Pharaoh Sun-Staff',role:'mage',kind:'staff',style:'ankh',dmg:5,cd:0.5,ranged:'solar',spd:36,multi:3,splash:2.8,elem:'fire',tier:4,col:0xffe066},
  // Ranger bronze weapons & bows
  kopis:{name:'Bronze Kopis',role:'ranger',kind:'sword',dmg:3,cd:0.34,reach:2.6,arc:1.6,chop:2,tier:1,col:0xd89d4c},
  warbow:{name:'Recurve War Bow',role:'ranger',kind:'bow',dmg:3,cd:0.48,ranged:'arrow',spd:42,tier:1,col:0x9e6a38},
  bronzespear:{name:'Hoplite Dory',role:'ranger',kind:'spear',dmg:4,cd:0.44,reach:4.0,arc:0.85,tier:2,col:0xe0a852},
  javelins:{name:'Bronze Javelins',role:'ranger',kind:'spear',dmg:4,cd:0.46,ranged:'javelin',spd:40,tier:2,col:0xd89d4c},
  chariotbow:{name:'Chariot Sun-Bow',role:'ranger',kind:'bow',dmg:4,cd:0.48,ranged:'firearrow',spd:46,multi:2,elem:'fire',tier:3,col:0xffb24a},
  khopesh:{name:'Golden Khopesh',role:'ranger',kind:'sword',dmg:6,cd:0.34,reach:2.8,arc:1.7,chop:3,elem:'fire',tier:4,col:0xffd85a},

  // ========== STAGE 3: MEDIEVAL ERA ==========
  // Mage staves
  archstaff:{name:'Archmage Staff',role:'mage',kind:'staff',dmg:3,cd:0.38,ranged:'arcane',spd:36,tier:2,col:0x7ff6ff},
  frostspire:{name:'Winterkeep Spire',role:'mage',kind:'staff',dmg:4,cd:0.48,ranged:'frost',spd:34,splash:3.0,elem:'frost',tier:3,col:0x9fe6ff},
  dragonstaff:{name:'Dragonfire Staff',role:'mage',kind:'staff',style:'orb',dmg:5,cd:0.5,ranged:'fire',spd:32,splash:3.4,multi:2,elem:'fire',tier:3,col:0xff6a2a},
  royalstaff:{name:'Crown Star-Staff',role:'mage',kind:'staff',style:'orb',dmg:6,cd:0.5,ranged:'star',spd:36,multi:3,splash:3.4,tier:4,col:0xd2beff},
  // Ranger steel & siege arms
  longsword:{name:'Knight Longsword',role:'ranger',kind:'sword',dmg:4,cd:0.34,reach:2.7,arc:1.6,chop:2,tier:2,col:0xd6dee6},
  crossbow:{name:'Steel Crossbow',role:'ranger',kind:'crossbow',dmg:4,cd:0.5,ranged:'bolt',spd:48,tier:2,col:0x7c8490},
  halberd:{name:'Royal Halberd',role:'ranger',kind:'spear',dmg:5,cd:0.48,reach:4.1,arc:1.05,chop:3,tier:3,col:0xc9d4e0},
  warhammer:{name:'Siege Warhammer',role:'ranger',kind:'hammer',dmg:6,cd:0.62,reach:2.9,arc:1.8,kb:18,chop:3,tier:3,col:0x9aa4b2},
  flamelongbow:{name:'Dragonflame Longbow',role:'ranger',kind:'bow',dmg:5,cd:0.48,ranged:'firearrow',spd:48,multi:3,elem:'fire',tier:3,col:0xff8234},
  excalibur:{name:'Excalibur',role:'ranger',kind:'great',dmg:7,cd:0.48,reach:3.3,arc:1.85,kb:16,chop:4,elem:'frost',tier:4,col:0xeef6ff},

  // ========== STAGE 4: MODERN ERA ==========
  // Mage tech-conduit staves
  teslastaff:{name:'Tesla Arc Staff',role:'mage',kind:'staff',style:'tech',dmg:4,cd:0.36,ranged:'electric',spd:44,tier:2,col:0x5ce8ff},
  cryoconduit:{name:'Cryo-Nitrogen Rod',role:'mage',kind:'staff',style:'tech',dmg:5,cd:0.44,ranged:'frost',spd:40,splash:3.2,elem:'frost',tier:3,col:0x9ff6ff},
  flarelauncher:{name:'Thermite Conduit',role:'mage',kind:'staff',style:'tech',dmg:6,cd:0.5,ranged:'rocket',spd:36,splash:4.0,elem:'fire',tier:3,col:0xff7430},
  empstaff:{name:'Storm-Grid EMP Staff',role:'mage',kind:'staff',style:'tech',dmg:7,cd:0.48,ranged:'electric',spd:46,multi:3,splash:3.4,tier:4,col:0x70f8ff},
  // Ranger modern firearms & tactical blades
  tacblade:{name:'Tactical Combat Blade',role:'ranger',kind:'sword',dmg:5,cd:0.3,reach:2.6,arc:1.6,chop:3,tier:2,col:0x4a525e},
  scoutrifle:{name:'Scout Rifle',role:'ranger',kind:'gun',gunStyle:'rifle',dmg:4,cd:0.34,ranged:'bullet',spd:68,tier:2,col:0x424a54},
  shotgun:{name:'Combat Shotgun',role:'ranger',kind:'gun',gunStyle:'shotgun',dmg:3,cd:0.54,ranged:'bullet',spd:58,multi:4,tier:3,col:0x3a4048},
  carbine:{name:'Pulse Carbine',role:'ranger',kind:'gun',gunStyle:'rifle',dmg:4,cd:0.22,ranged:'bullet',spd:72,tier:3,col:0x56606e},
  rocketlauncher:{name:'RPG Launcher',role:'ranger',kind:'gun',gunStyle:'rocket',dmg:8,cd:0.82,ranged:'rocket',spd:40,splash:4.8,elem:'fire',tier:4,col:0x4a5c44},
  sniperrifle:{name:'Heavy Rail-Sniper',role:'ranger',kind:'gun',gunStyle:'sniper',dmg:9,cd:0.62,ranged:'bullet',spd:92,tier:4,col:0x363d48},

  // ========== STAGE 5: FUTURE ERA ==========
  // Mage quantum staves
  plasmastaff:{name:'Plasma Core Staff',role:'mage',kind:'staff',style:'tech',dmg:5,cd:0.34,ranged:'plasma',spd:48,tier:3,col:0x4ff6ff},
  riftstaff:{name:'Quantum Rift Staff',role:'mage',kind:'staff',style:'tech',dmg:6,cd:0.42,ranged:'laser',spd:58,multi:2,splash:3.0,tier:3,col:0xff55dd},
  antimatterstaff:{name:'Antimatter Conduit',role:'mage',kind:'staff',style:'tech',dmg:8,cd:0.5,ranged:'antimatter',spd:44,splash:4.6,tier:4,col:0xc864ff},
  cosmicstaff:{name:'Singularity Scepter',role:'mage',kind:'staff',style:'tech',dmg:9,cd:0.46,ranged:'antimatter',spd:54,multi:3,splash:4.2,tier:4,col:0x68ffff},
  // Ranger plasma blades & sci-fi guns
  plasmasword:{name:'Plasma Energy Blade',role:'ranger',kind:'sword',neon:true,dmg:6,cd:0.3,reach:2.9,arc:1.7,chop:4,elem:'frost',tier:3,col:0x55f6ff},
  laserrifle:{name:'Pulse Laser Rifle',role:'ranger',kind:'gun',gunStyle:'laser',neon:true,dmg:5,cd:0.26,ranged:'laser',spd:82,tier:3,col:0x38d8ff},
  holoblades:{name:'Holo Twinblades',role:'ranger',kind:'dagger',neon:true,dmg:5,cd:0.18,reach:2.6,arc:1.6,chop:3,elem:'frost',tier:3,col:0xff55dd},
  railgun:{name:'Hyper Railgun',role:'ranger',kind:'gun',gunStyle:'sniper',neon:true,dmg:9,cd:0.54,ranged:'laser',spd:105,tier:4,col:0x55f6ff},
  gravcannon:{name:'Graviton Cannon',role:'ranger',kind:'gun',gunStyle:'rocket',neon:true,dmg:9,cd:0.68,ranged:'antimatter',spd:52,splash:5.2,tier:4,col:0xc864ff},
  hypernova:{name:'Hypernova Greatsword',role:'ranger',kind:'great',neon:true,dmg:10,cd:0.46,reach:3.6,arc:1.9,kb:18,chop:4,elem:'fire',tier:4,col:0xff68e8},

  // Legacy & NPC props
  wand:{name:'Starlight Staff',role:'mage',kind:'staff',dmg:1,cd:0.36,ranged:'arcane',spd:34,tier:0,col:0x7ff6ff},
  sword:{name:"Ranger's Sword",role:'ranger',kind:'sword',dmg:2,cd:0.34,reach:2.5,arc:1.55,chop:2,tier:0,col:0xd6dee6},
  bow:{name:'Woodland Bow',role:'ranger',kind:'bow',dmg:2,cd:0.5,ranged:'arrow',spd:38,tier:0,col:0x8a5a33},
  spear:{name:"Hunter's Spear",role:'ranger',kind:'spear',dmg:3,cd:0.48,reach:3.8,arc:0.8,tier:1,col:0xc9d1da},
  mirestaff:{name:'Mire Staff',role:'mage',kind:'staff',dmg:5,cd:0.56,ranged:'poison',spd:27,splash:3.6,tier:4,col:0x8fd14f},
  maul:{name:'Stone Maul',role:'ranger',kind:'hammer',dmg:4,cd:0.85,reach:2.7,arc:1.9,kb:18,tier:2,col:0x8a857c},
};
const TIER_COL=['#e6e6e6','#7ee07e','#6fb6ff','#c48cff','#ffc94a'];
const TIER_NAME=['Common','Uncommon','Rare','Epic','Legendary'];
const resolveWeapon=(spec,role)=>typeof spec==='string'?spec:(spec[role]||spec.ranger||spec.mage);
const wName=(id,lvl=0)=>{const W=WEAPONS[id]||WEAPONS.club;return `<span style="color:${TIER_COL[W.tier]}">${W.name}${lvl?' +'+lvl:''}</span>`;};
const UPGRADE_COST=[{mat:'ore',n:3,coins:15},{mat:'crystal',n:3,coins:35},{mat:'ember',n:3,coins:60}];

function makeWeaponMesh(id){
  const W=WEAPONS[id]||WEAPONS.club,g=new THREE.Group();
  const isMetal=W.kind!=='bow'&&W.kind!=='staff'&&W.kind!=='wand'&&W.kind!=='orb'&&W.kind!=='club'&&W.kind!=='sling';
  const blade=W.neon?MSU(W.col,0.18,0.4,W.col,0.95):W.elem?MSU(W.col,0.24,0.68,W.elem==='fire'?0xff4a00:0x4ac8ff,0.42):MS(W.col,isMetal?0.26:0.75,isMetal?0.78:0.08);
  const dark=MS(0x282428,0.72,0.25),leather=MS(0x523421,0.88,0.05),gold=MS(0xd8ae3a,0.28,0.82),wood=MS(0x7a5236,0.84,0.04),chrome=MS(0x8a98a8,0.25,0.85);
  const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m;};
  switch(W.kind){
    case 'club':{
      add(new THREE.CylinderGeometry(0.036,0.044,0.34,6),leather,0,0.02,0);
      add(new THREE.CylinderGeometry(0.045,0.14,0.98,7),blade,0,-0.52,0);
      add(new THREE.DodecahedronGeometry(0.16,0),blade,0,-0.98,0).scale.set(1,1.15,1);
      if(id==='boneclub'||id==='mammothclub'){
        const spk=id==='mammothclub'?gold:MS(0xf4efe0,0.6,0.05);
        for(let i=0;i<5;i++){const a=i/5*TAU;add(new THREE.ConeGeometry(0.042,0.18,4),spk,Math.cos(a)*0.14,-0.88,Math.sin(a)*0.14,Math.sin(a)*1.3,0,-Math.cos(a)*1.3);}
      }
      break;}
    case 'sling':{
      add(new THREE.CylinderGeometry(0.025,0.025,0.22,6),leather,0,0,0);
      add(new THREE.TorusGeometry(0.18,0.018,5,12,Math.PI*1.3),leather,0,-0.22,0.08,0,Math.PI/2,0);
      add(new THREE.DodecahedronGeometry(0.11,0),MS(0x8a8c92,0.85,0.06),0,-0.34,0.14);
      break;}
    case 'sword':{
      add(new THREE.CylinderGeometry(0.028,0.032,0.22,6),W.neon?dark:leather,0,0.01,0);
      add(new THREE.OctahedronGeometry(0.055,0),W.neon?chrome:gold,0,0.14,0);
      add(new THREE.BoxGeometry(0.3,0.05,0.075),W.neon?chrome:gold,0,-0.1,0);
      if(id==='kopis'||id==='khopesh'){
        add(new THREE.BoxGeometry(0.085,0.52,0.024),blade,0,-0.38,0.02,0.06);
        add(new THREE.BoxGeometry(0.075,0.44,0.022),blade,0,-0.78,0.08,0.24);
        add(new THREE.ConeGeometry(0.045,0.18,4),blade,0,-1.05,0.14,Math.PI+0.28);
      } else {
        add(new THREE.BoxGeometry(0.08,0.84,0.024),blade,0,-0.54,0);
        add(new THREE.BoxGeometry(0.03,0.72,0.032),W.neon?MG(0xffffff):gold,0,-0.5,0);
        add(new THREE.ConeGeometry(0.056,0.22,4),blade,0,-1.06,0,Math.PI,Math.PI/4);
      }
      break;}
    case 'great':{
      add(new THREE.CylinderGeometry(0.032,0.036,0.34,6),W.neon?dark:leather,0,0.04,0);
      add(new THREE.OctahedronGeometry(0.07,0),W.neon?chrome:gold,0,0.24,0);
      add(new THREE.BoxGeometry(0.46,0.07,0.1),W.neon?chrome:gold,0,-0.12,0);
      add(new THREE.BoxGeometry(0.15,1.25,0.032),blade,0,-0.78,0);
      add(new THREE.BoxGeometry(0.05,1.05,0.04),MSU(W.neon?0xffffff:0x9ff6ff,0.2,0.4,W.neon?W.col:0x7fc8ff,0.7),0,-0.72,0);
      add(new THREE.ConeGeometry(0.1,0.34,4),blade,0,-1.56,0,Math.PI,Math.PI/4);
      break;}
    case 'dagger':{
      add(new THREE.CylinderGeometry(0.024,0.026,0.18,6),W.neon?dark:leather,0,0.01,0);
      add(new THREE.OctahedronGeometry(0.042,0),dark,0,0.11,0);
      add(new THREE.BoxGeometry(0.2,0.04,0.06),W.neon?chrome:gold,0,-0.08,0);
      add(new THREE.BoxGeometry(0.06,0.42,0.02),blade,0,-0.3,0);
      add(new THREE.ConeGeometry(0.042,0.18,4),blade,0,-0.58,0,Math.PI,Math.PI/4);
      break;}
    case 'axe':{
      add(new THREE.CylinderGeometry(0.036,0.042,1.08,7),wood,0,-0.38,0);
      add(new THREE.CylinderGeometry(0.046,0.046,0.14,7),leather,0,-0.8,0);
      add(new THREE.BoxGeometry(0.045,0.36,0.36),blade,0,-0.82,0.18);
      add(new THREE.BoxGeometry(0.03,0.44,0.14),blade,0,-0.82,0.34);
      break;}
    case 'spear':{
      add(new THREE.CylinderGeometry(0.032,0.036,2.05,7),wood,0,-0.52,0);
      add(new THREE.CylinderGeometry(0.042,0.042,0.22,6),leather,0,0.02,0);
      add(new THREE.CylinderGeometry(0.052,0.04,0.12,6),gold,0,-1.5,0);
      add(new THREE.ConeGeometry(0.095,0.44,4),blade,0,-1.76,0,Math.PI,Math.PI/4);
      if(id==='halberd'){add(new THREE.BoxGeometry(0.03,0.34,0.32),blade,0,-1.45,0.18);}
      break;}
    case 'hammer':{
      add(new THREE.CylinderGeometry(0.04,0.046,1.18,7),wood,0,-0.45,0);
      add(new THREE.CylinderGeometry(0.05,0.05,0.24,6),leather,0,0.0,0);
      add(new THREE.BoxGeometry(0.32,0.34,0.58),blade,0,-0.98,0);
      add(new THREE.BoxGeometry(0.35,0.1,0.4),gold,0,-0.98,0);
      break;}
    case 'crossbow':{
      // Built pointing along +Z so it aims forward cleanly
      add(new THREE.BoxGeometry(0.1,0.12,0.78),wood,0,0,0.18);
      add(new THREE.BoxGeometry(0.76,0.05,0.08),blade,0,0.02,0.48);
      add(new THREE.BoxGeometry(0.72,0.015,0.015),MG(0xeae6dc),0,0.02,0.22);
      add(new THREE.BoxGeometry(0.03,0.03,0.46),gold,0,0.06,0.36);
      break;}
    case 'gun':{
      // Built pointing along +Z (grip near 0,0,0; barrel forward along +Z)
      const bodyM=W.neon?MS(0x283448,0.25,0.82):MS(W.col,0.45,0.68);
      const trimM=W.neon?MG(W.col):dark;
      if(W.gunStyle==='rocket'){
        add(new THREE.CylinderGeometry(0.1,0.1,1.15,8),bodyM,0,0.06,0.28,Math.PI/2);
        add(new THREE.CylinderGeometry(0.13,0.1,0.16,8),trimM,0,0.06,0.86,Math.PI/2);
        add(new THREE.BoxGeometry(0.07,0.2,0.09),dark,0,-0.08,0.02);
        add(new THREE.BoxGeometry(0.07,0.18,0.08),dark,0,-0.08,0.46);
      } else if(W.gunStyle==='shotgun'){
        add(new THREE.BoxGeometry(0.09,0.13,0.38),wood,0,0,-0.16);
        add(new THREE.BoxGeometry(0.095,0.13,0.34),bodyM,0,0.02,0.18);
        add(new THREE.CylinderGeometry(0.034,0.034,0.58,7),chrome,0,0.05,0.56,Math.PI/2);
        add(new THREE.CylinderGeometry(0.028,0.028,0.46,7),dark,0,-0.01,0.52,Math.PI/2);
      } else {
        const longB=W.gunStyle==='sniper'?0.98:0.72;
        add(new THREE.BoxGeometry(0.085,0.14,0.32),dark,0,0,-0.16);
        add(new THREE.BoxGeometry(0.09,0.14,0.42),bodyM,0,0.02,0.18);
        add(new THREE.BoxGeometry(0.065,0.18,0.09),dark,0,-0.1,0.24,0.18);
        add(new THREE.CylinderGeometry(0.026,0.03,longB,7),W.neon?chrome:dark,0,0.04,0.35+longB*0.5,Math.PI/2);
        if(W.gunStyle==='sniper'||W.gunStyle==='laser'){
          add(new THREE.CylinderGeometry(0.036,0.036,0.34,7),dark,0,0.14,0.24,Math.PI/2);
        }
        if(W.neon){
          add(new THREE.BoxGeometry(0.1,0.035,longB*0.85),trimM,0,0.04,0.38+longB*0.4);
          add(new THREE.OctahedronGeometry(0.055,0),trimM,0,0.04,0.36+longB);
        }
      }
      break;}
    case 'bow':{
      const tipY=id==='flamelongbow'?0.72:0.64,tipZ=-0.26;
      const curve=new THREE.CatmullRomCurve3([
        new THREE.Vector3(0,tipY,tipZ),
        new THREE.Vector3(0,tipY*0.78,-0.10),
        new THREE.Vector3(0,tipY*0.36,0.025),
        new THREE.Vector3(0,0,0),
        new THREE.Vector3(0,-tipY*0.36,0.025),
        new THREE.Vector3(0,-tipY*0.78,-0.10),
        new THREE.Vector3(0,-tipY,tipZ),
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,22,0.028,7,false),blade));
      add(new THREE.CylinderGeometry(0.037,0.037,0.18,7),leather,0,0,0);
      add(new THREE.CylinderGeometry(0.04,0.04,0.025,7),gold,0,0.095,0.005);
      add(new THREE.CylinderGeometry(0.04,0.04,0.025,7),gold,0,-0.095,0.005);
      add(new THREE.ConeGeometry(0.026,0.08,5),dark,0,tipY+0.02,tipZ-0.01,-0.45);
      add(new THREE.ConeGeometry(0.026,0.08,5),dark,0,-tipY-0.02,tipZ-0.01,Math.PI+0.45);
      const strMat=MG(0xf2efe8),strGeo=new THREE.BoxGeometry(0.011,1,0.011);
      const strTop=new THREE.Mesh(strGeo,strMat),strBot=new THREE.Mesh(strGeo,strMat);
      g.add(strTop,strBot);
      const arrow=new THREE.Group();
      const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.013,0.013,0.78,5),wood);
      shaft.rotation.x=Math.PI/2;shaft.position.set(0,0,0.39);arrow.add(shaft);
      const headMat=W.elem==='fire'?MSU(0xff8a30,0.2,0.4,0xff4a00,0.95):MS(0xd6dee6,0.22,0.85);
      const head=new THREE.Mesh(new THREE.ConeGeometry(0.036,0.14,4),headMat);
      head.rotation.x=Math.PI/2;head.position.set(0,0,0.81);arrow.add(head);
      const fletchMat=MS(W.elem==='fire'?0xffa04a:0xf2eee4,0.8,0.02);
      for(let i=0;i<3;i++){const fl=new THREE.Mesh(new THREE.BoxGeometry(0.008,0.055,0.12),fletchMat);fl.position.set(0,0,0.07);fl.rotation.z=i*TAU/3;arrow.add(fl);}
      g.add(arrow);
      if(W.elem){
        const glow=MSU(W.col,0.2,0.4,W.col,0.9);
        add(new THREE.OctahedronGeometry(0.065,0),glow,0,tipY,tipZ);add(new THREE.OctahedronGeometry(0.065,0),glow,0,-tipY,tipZ);
      }
      g.userData.bow={tipY,tipZ,strTop,strBot,arrow};
      poseBowString(g,tipZ,true);
      break;}
    case 'staff':{
      // Upright walking-stick staff along +Y (grip at y=0, ferrule at -0.94, glowing finial at +0.96)
      const poleM=W.style==='tech'?chrome:W.style==='ankh'?gold:wood;
      const trimM=W.style==='tech'?dark:gold;
      add(new THREE.CylinderGeometry(0.038,0.028,1.72,7),poleM,0,-0.08,0);
      add(new THREE.CylinderGeometry(0.044,0.044,0.22,7),W.style==='tech'?dark:leather,0,0,0);
      add(new THREE.CylinderGeometry(0.032,0.022,0.12,6),trimM,0,-0.92,0);
      add(new THREE.CylinderGeometry(0.056,0.038,0.13,6),trimM,0,0.74,0);
      if(W.style==='totem'){
        add(new THREE.BoxGeometry(0.32,0.06,0.06),wood,0,0.76,0);
        add(new THREE.OctahedronGeometry(0.15,0),MSU(W.col,0.2,0.2,W.col,0.95),0,0.95,0);
        const halo=add(new THREE.TorusGeometry(0.22,0.016,6,14),MG(W.col),0,0.95,0,Math.PI/3,0,0.4);
        halo.name='halo';
      } else if(W.style==='ankh'){
        add(new THREE.BoxGeometry(0.34,0.05,0.05),gold,0,0.78,0);
        add(new THREE.TorusGeometry(0.16,0.028,6,14),gold,0,0.98,0);
        add(new THREE.OctahedronGeometry(0.11,0),MSU(W.col,0.15,0.2,W.col,1.0),0,0.98,0);
        const halo=add(new THREE.TorusGeometry(0.24,0.015,6,16),MG(W.col),0,0.98,0,Math.PI/2.6,0.2,0);
        halo.name='halo';
      } else if(W.style==='tech'){
        for(let i=0;i<3;i++)add(new THREE.TorusGeometry(0.11,0.016,5,12),MG(W.col),0,0.62+i*0.14,0,Math.PI/2);
        add(new THREE.OctahedronGeometry(0.16,1),MSU(W.col,0.1,0.3,W.col,1.2),0,1.02,0);
        const halo=add(new THREE.TorusGeometry(0.26,0.018,6,18),MG(W.col),0,1.02,0,Math.PI/3,0.4,0);
        halo.name='halo';
      } else if(W.style==='orb'){
        add(new THREE.TorusGeometry(0.2,0.022,6,16),gold,0,0.98,0);
        add(new THREE.OctahedronGeometry(0.14,1),MSU(W.col,0.12,0.25,W.col,1.0),0,0.98,0);
        const halo=add(new THREE.TorusGeometry(0.26,0.016,6,16),MG(W.col),0,0.98,0,Math.PI/2.4,0.3,0);
        halo.name='halo';
      } else {
        for(let i=0;i<3;i++){const a=i/3*TAU;add(new THREE.BoxGeometry(0.028,0.22,0.028),gold,Math.cos(a)*0.1,0.88,Math.sin(a)*0.1,0,0,Math.cos(a)*0.24);}
        add(new THREE.OctahedronGeometry(0.16,1),MSU(W.col,0.18,0.2,W.col,0.95),0,0.96,0);
        const halo=add(new THREE.TorusGeometry(0.23,0.017,6,16),MG(W.col),0,0.96,0,Math.PI/3,0,0.4);
        halo.name='halo';
      }
      break;}
  }
  if(W.elem&&W.kind!=='staff'&&W.kind!=='bow'&&W.kind!=='gun'&&!W.neon){const e=new THREE.Mesh(new THREE.OctahedronGeometry(0.065,0),MG(W.elem==='fire'?0xffa834:0xbff4ff));e.position.set(0,-0.12,0.045);g.add(e);}
  return g;
}
function poseBowString(bowMesh,nockZ,showArrow=true){
  const b=bowMesh&&bowMesh.userData&&bowMesh.userData.bow;
  if(!b)return;
  const dz=nockZ-b.tipZ,len=Math.hypot(b.tipY,dz),ang=Math.atan2(dz,b.tipY);
  b.strTop.scale.y=len;b.strTop.position.set(0,b.tipY*0.5,(b.tipZ+nockZ)*0.5);b.strTop.rotation.x=-ang;
  b.strBot.scale.y=len;b.strBot.position.set(0,-b.tipY*0.5,(b.tipZ+nockZ)*0.5);b.strBot.rotation.x=ang;
  b.arrow.visible=showArrow;
  b.arrow.position.set(-0.028,0.02,nockZ);
}

// ------------------------------------------------------------ pickups
const pickGeo={apple:new THREE.IcosahedronGeometry(0.24,1),cap:new THREE.ConeGeometry(0.28,0.22,6),stem:new THREE.CylinderGeometry(0.07,0.09,0.25,5),meat:new THREE.DodecahedronGeometry(0.25,0),
  stick:new THREE.CylinderGeometry(0.06,0.07,0.9,5),flint:new THREE.DodecahedronGeometry(0.18,0),berry:new THREE.IcosahedronGeometry(0.1,0),oct:new THREE.OctahedronGeometry(0.22,0),
  leaf:new THREE.ConeGeometry(0.07,0.45,4),bottle:new THREE.CylinderGeometry(0.12,0.16,0.32,6),cork:new THREE.CylinderGeometry(0.06,0.06,0.1,5)};
const pickMat={apple:M(0xe0342a),cap:M(0xd94a3a),stem:M(0xf2e6cf),meat:M(0xa0522d),bone:M(0xf5efe0),wood:M(0x8a5a33),flint:M(0x3d424c),flint2:M(0x9aa3ad),
  berry:M(0x4a5ad8),cactus:M(0xff6fa8),honey:MU(0xffb627,0x553300),gold:MU(0xffd34d,0x8a6a00),ore:M(0x6d6a66),ore2:M(0xd98a4a),crystal:MU(0x9fe6ff,0x2a7f9a),
  ember:MU(0xff6a1a,0x992200),herb:M(0x5cae4a),potion:MU(0xff4d6d,0x661020),tonic:MU(0xffe14d,0x665500),relic:MU(0xe8c25a,0x6a4a00)};
function pickupModel(type){
  const g=new THREE.Group(),add=(geo,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m;};
  switch(type){
    case 'apple':add(pickGeo.apple,pickMat.apple);break;
    case 'goldapple':add(pickGeo.apple,pickMat.gold).scale.setScalar(1.2);break;
    case 'mushroom':add(pickGeo.stem,pickMat.stem,0,-0.05);add(pickGeo.cap,pickMat.cap,0,0.12);break;
    case 'wood':{const a=add(pickGeo.stick,pickMat.wood);a.rotation.z=Math.PI/2;const b=add(pickGeo.stick,pickMat.wood,0,0.08);b.rotation.set(0,1.1,Math.PI/2);break;}
    case 'flint':add(pickGeo.flint,pickMat.flint).scale.set(1.2,0.7,1);add(pickGeo.flint,pickMat.flint2,0.2,0,0.1).scale.setScalar(0.45);break;
    case 'meat':add(pickGeo.meat,pickMat.meat);add(pickGeo.stem,pickMat.bone,0.28).rotation.z=Math.PI/2;break;
    case 'berry':for(let i=0;i<5;i++)add(pickGeo.berry,pickMat.berry,Math.cos(i*1.3)*0.12,(i%2)*0.08,Math.sin(i*1.3)*0.12);break;
    case 'cactus':add(pickGeo.apple,pickMat.cactus).scale.set(0.8,1.1,0.8);break;
    case 'honey':add(pickGeo.flint,pickMat.honey).scale.set(1.4,0.9,1.4);break;
    case 'ore':add(pickGeo.flint,pickMat.ore).scale.set(1.5,1,1.3);add(pickGeo.berry,pickMat.ore2,0.15,0.1,0.1);add(pickGeo.berry,pickMat.ore2,-0.1,0.12,-0.05);break;
    case 'crystal':add(pickGeo.oct,pickMat.crystal).scale.set(0.8,1.6,0.8);add(pickGeo.oct,pickMat.crystal,0.18,-0.05,0).scale.set(0.4,0.9,0.4);break;
    case 'ember':add(pickGeo.flint,pickMat.ember).scale.setScalar(1.3);break;
    case 'herb':for(let i=0;i<3;i++){const l=add(pickGeo.leaf,pickMat.herb,Math.cos(i*2.1)*0.08,0,Math.sin(i*2.1)*0.08);l.rotation.set(Math.sin(i*2.1)*0.4,0,-Math.cos(i*2.1)*0.4);}break;
    case 'potion':add(pickGeo.bottle,pickMat.potion);add(pickGeo.cork,pickMat.wood,0,0.2);break;
    case 'tonic':add(pickGeo.bottle,pickMat.tonic);add(pickGeo.cork,pickMat.wood,0,0.2);break;
    case 'relic':add(pickGeo.oct,pickMat.relic).scale.set(1.3,1.8,1.3);break;
  }
  return g;
}
const pickups=[];
function addPickup(type,x,z,respawn=true,extra){
  const y=heightAt(x,z),m=pickupModel(type);
  m.position.set(x,y+0.3,z);m.visible=false;worldGroup.add(m);
  const p={type,x,z,y,m,taken:false,respawn,bob:rand()*6,near:false,...(extra||{})};pickups.push(p);return p;
}
function removePickup(it){worldGroup.remove(it.m);const i=pickups.indexOf(it);if(i>=0)pickups.splice(i,1);}

// ------------------------------------------------------------ chests
const chests=[];
function makeChest(x,z,tier){
  const y=heightAt(x,z),g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rand()*TAU;
  const st=S_DEF();
  const baseCol=st.id==='future'?0x24344e:st.id==='modern'?0x485844:tier>=2?0x5a3b6a:0x7a4e2a;
  const trimCol=st.id==='future'?0x4ff6ff:st.id==='modern'?0xd4b24c:tier>=2?0xc9b8ff:0xd9a83a;
  const wood=M(baseCol),trim=st.id==='future'?MG(trimCol):M(trimCol);
  const base=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.6,0.8),wood);base.position.y=0.3;g.add(base);
  const band=new THREE.Mesh(new THREE.BoxGeometry(1.24,0.1,0.84),trim);band.position.y=0.45;g.add(band);
  const lid=new THREE.Group();lid.position.set(0,0.6,-0.4);g.add(lid);
  const lm=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.3,0.8),wood);lm.position.set(0,0.15,0.4);lid.add(lm);
  const lock=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.2,0.06),trim);lock.position.set(0,0.05,0.82);lid.add(lock);
  g.visible=false;worldGroup.add(g);addCollider(x,z,0.7,y+0.9);
  const c={x,z,y,g,lid,tier,opened:false,near:false,biome:biomeAt(x,z)};chests.push(c);return c;
}

function buildItemsStage(st){
  pickups.length=0;chests.length=0;
  const okGround=(x,z)=>heightAt(x,z)>1.1&&!nearSite(x,z,0)&&!lavaAt(x,z);
  const around=(o,r0,r1)=>{const a=rand()*TAU,r=rr(r0,r1);return [o.x+Math.cos(a)*r,o.z+Math.sin(a)*r];};
  for(const t of appleTrees){for(let k=0;k<2;k++){const [x,z]=around(t,1.2,2.2);if(okGround(x,z))addPickup('apple',x,z);}}
  const leafy=treeList.filter(t=>t.kind==='round'||t.kind==='pine'||t.kind==='willow'||t.kind==='snowpine');
  for(let k=0;k<380&&leafy.length;k++){const t=pick(leafy);const [x,z]=around(t,1.2,3);if(okGround(x,z))addPickup('mushroom',x,z);}
  for(let k=0;k<480&&treeList.length;k++){const t=pick(treeList);if(t.kind==='cactus')continue;const [x,z]=around(t,1.3,3.2);if(okGround(x,z))addPickup('wood',x,z);}
  for(let k=0;k<320&&rockList.length;k++){const rk=pick(rockList);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.5,Math.max(rk.sx,rk.sz)+1.5);if(okGround(x,z))addPickup('flint',x,z);}
  for(const b of bushList){if(rand()<0.7){const [x,z]=around(b,0.9,1.4);if(okGround(x,z))addPickup('berry',x,z);}}
  const cacti=treeList.filter(t=>t.kind==='cactus');
  for(let k=0;k<Math.min(200,cacti.length);k++){const t=pick(cacti);const [x,z]=around(t,0.9,1.6);if(okGround(x,z))addPickup('cactus',x,z);}
  const rockBy=b=>rockList.filter(r=>r.biome===b);
  const highRocks=rockList.filter(r=>r.y>18||r.biome==='frost'||r.biome==='forest');
  for(let k=0;k<200&&highRocks.length;k++){const rk=pick(highRocks);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.4,Math.max(rk.sx,rk.sz)+1.4);if(okGround(x,z))addPickup('ore',x,z);}
  const fr=rockBy('frost');for(let k=0;k<130&&fr.length;k++){const rk=pick(fr);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.4,Math.max(rk.sx,rk.sz)+1.4);if(okGround(x,z))addPickup('crystal',x,z);}
  const er=rockBy('ember');for(let k=0;k<130&&er.length;k++){const rk=pick(er);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.4,Math.max(rk.sx,rk.sz)+1.4);if(okGround(x,z))addPickup('ember',x,z);}
  for(let k=0,t=0;k<180&&t<14000;t++){const x=rr(-HALF,HALF),z=rr(-HALF,HALF);if(biomeAt(x,z)!=='marsh')continue;const h=heightAt(x,z);if(h<0.3||h>8||nearSite(x,z,0))continue;addPickup('herb',x,z);k++;}
  // starter pickups near village 0
  const v0=villageDefs[0]||{x:0,z:0};
  let w=0,f=0;for(let k=0;k<600&&(w<5||f<2);k++){const a=rand()*TAU,r=rr(24,52),x=v0.x+Math.cos(a)*r,z=v0.z+Math.sin(a)*r;if(!okGround(x,z))continue;if(w<5){addPickup('wood',x,z);w++;}else{addPickup('flint',x,z);f++;}}

  // Chests near landmarks, camps, territories, and wilds
  for(const L of landmarkDefs){const a=rand()*TAU;makeChest(L.x+Math.cos(a)*8,L.z+Math.sin(a)*8,2);}
  for(const td of territoryDefs){makeChest(td.x+3,td.z-3,2);}
  for(const c of campDefs){if(rand()<0.62){const a=rand()*TAU;makeChest(c.x+Math.cos(a)*5,c.z+Math.sin(a)*5,c.r>360?1:0);}}
  for(let k=0,t=0;k<48&&t<8000;t++){const x=rr(-HALF+40,HALF-40),z=rr(-HALF+40,HALF-40),h=heightAt(x,z);if(h<1.5||h>45||nearSite(x,z,6)||lavaAt(x,z)||slopeAt(x,z)>0.7)continue;
    if(chests.some(c=>Math.hypot(c.x-x,c.z-z)<60))continue;makeChest(x,z,Math.hypot(x,z)>420?1:0);k++;}
}

const BIOME_MAT={meadow:'flint',forest:'ore',desert:'ore',marsh:'herb',frost:'crystal',ember:'ember'};
function giveWeapon(p,spec,quiet){
  const id=resolveWeapon(spec,p.role);
  if(!WEAPONS[id])return false;
  if(p.weapons.some(w=>w.id===id)){p.coins+=20;if(!quiet)toast(p,`You already have ${wName(id)} · +20 🪙 instead`);return false;}
  p.weapons.push({id,lvl:0});if(typeof updateBackWeapon==='function')updateBackWeapon(p);if(!quiet)toast(p,`New ${p.role==='mage'?'arcane':'ranger'} gear: ${wName(id)}!<br><span style="font-size:14px">${TIER_NAME[WEAPONS[id].tier]} · switch with <b>${keyLabel(p,'swap')}</b></span>`,3.6);
  return true;
}
function openChest(p,c){
  c.opened=true;c.lid.rotation.x=-1.9;
  burst(c.x,c.y+1,c.z,c.tier>=2?0xc9b8ff:0xffd166,22,5,0.9);
  const coins=ri(10,22)*(c.tier+1);p.coins+=coins;const got=[`${coins} 🪙`];
  const give=(t,n)=>{p.inv[t]=(p.inv[t]||0)+n;got.push(`${n} ${ITEM[t].icon}`);};
  if(rand()<0.55+c.tier*0.15)give('potion',1);
  if(rand()<0.3)give('tonic',1);
  if(rand()<0.6)give(BIOME_MAT[c.biome]||'ore',ri(1,3));
  if(rand()<0.35)give(pick(['honey','meat','apple','berry']),ri(1,2));
  if(c.tier>=2&&rand()<0.25)give('goldapple',1);
  stats.chests++;
  toast(p,`Supply chest opened! ${got.join(' · ')}`,3);
  if(rand()<0.42+c.tier*0.24){const pool=S_DEF().chestPool[p.role]||S_DEF().chestPool.ranger;const id=pick(pool[Math.min(2,c.tier)]);setTimeout(()=>giveWeapon(p,id),1000);}
}

buildItemsStage(STAGES[0]);
