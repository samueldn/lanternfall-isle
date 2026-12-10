// ============================================================ items, weapons, pickups, chests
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
  // --- Wren (Sister · Mage): arcane & elemental staves
  wand:{name:'Starlight Staff',role:'mage',kind:'staff',dmg:1,cd:0.36,ranged:'arcane',spd:34,tier:0,col:0x7ff6ff},
  emberwand:{name:'Kindling Staff',role:'mage',kind:'staff',dmg:2,cd:0.42,ranged:'fire',spd:30,elem:'fire',tier:1,col:0xff8b3d},
  frostwand:{name:'Rime Staff',role:'mage',kind:'staff',dmg:2,cd:0.44,ranged:'frost',spd:30,elem:'frost',tier:1,col:0x9fe6ff},
  thornstaff:{name:'Briarwood Staff',role:'mage',kind:'staff',dmg:3,cd:0.54,ranged:'nature',spd:28,splash:2.4,tier:2,col:0x7ee068},
  sunorb:{name:'Sunscar Staff',role:'mage',kind:'staff',style:'orb',dmg:2,cd:0.48,ranged:'solar',spd:34,multi:2,elem:'fire',tier:2,col:0xffd564},
  glacierstaff:{name:'Glacier Spire',role:'mage',kind:'staff',dmg:4,cd:0.58,ranged:'frost',spd:30,splash:3.0,elem:'frost',tier:3,col:0x9eeeff},
  cinderstaff:{name:'Cinderheart Staff',role:'mage',kind:'staff',dmg:4,cd:0.58,ranged:'fire',spd:28,splash:3.2,elem:'fire',tier:3,col:0xff6a2a},
  elderstaff:{name:'Elderwood Staff',role:'mage',kind:'staff',dmg:5,cd:0.52,ranged:'nature',spd:32,multi:2,splash:2.8,tier:4,col:0x66e676},
  solarstaff:{name:'Sunflare Staff',role:'mage',kind:'staff',style:'orb',dmg:5,cd:0.54,ranged:'solar',spd:36,multi:3,elem:'fire',tier:4,col:0xffd859},
  mirestaff:{name:'Mire Staff',role:'mage',kind:'staff',dmg:5,cd:0.56,ranged:'poison',spd:27,splash:3.6,tier:4,col:0x8fd14f},
  aurorastaff:{name:'Aurora Conduit',role:'mage',kind:'staff',dmg:5,cd:0.54,ranged:'frost',spd:34,multi:2,splash:2.8,elem:'frost',tier:4,col:0x9ff6ff},
  starstaff:{name:'Starfall Staff',role:'mage',kind:'staff',dmg:5,cd:0.58,ranged:'star',spd:33,multi:3,splash:3.4,tier:4,col:0xc9b8ff},
  // --- Ash (Brother · Ranger): swords, bows, blades, axes & spears
  sword:{name:"Ranger's Sword",role:'ranger',kind:'sword',dmg:2,cd:0.34,reach:2.5,arc:1.55,chop:2,tier:0,col:0xd6dee6},
  bow:{name:'Woodland Bow',role:'ranger',kind:'bow',dmg:2,cd:0.5,ranged:'arrow',spd:38,tier:0,col:0x8a5a33},
  dirk:{name:"Ranger's Knife",role:'ranger',kind:'dagger',dmg:1,cd:0.24,reach:2.2,arc:1.35,chop:2,tier:0,col:0xd6dee6},
  axe:{name:'Woodsman Axe',role:'ranger',kind:'axe',dmg:3,cd:0.48,reach:2.4,arc:1.35,chop:3,tier:1,col:0xaab3bd},
  spear:{name:"Hunter's Spear",role:'ranger',kind:'spear',dmg:3,cd:0.48,reach:3.8,arc:0.8,tier:1,col:0xc9d1da},
  daggers:{name:'Twin Daggers',role:'ranger',kind:'dagger',dmg:2,cd:0.2,reach:2.1,arc:1.35,chop:2,tier:1,col:0xe2e8ef},
  longbow:{name:'Pinewatch Longbow',role:'ranger',kind:'bow',dmg:4,cd:0.54,ranged:'arrow',spd:46,tier:2,col:0x734b29},
  cutlass:{name:'Sunreach Scimitar',role:'ranger',kind:'sword',dmg:4,cd:0.35,reach:2.6,arc:1.6,chop:2,tier:2,col:0xf2d27a},
  crystalfangs:{name:'Crystal Fangs',role:'ranger',kind:'dagger',dmg:3,cd:0.2,reach:2.2,arc:1.35,elem:'frost',tier:3,col:0xbff2ff},
  emberbow:{name:'Cinder Recurve',role:'ranger',kind:'bow',dmg:4,cd:0.52,ranged:'firearrow',spd:44,elem:'fire',tier:3,col:0xff7a2a},
  thornreaver:{name:'Thornreaver',role:'ranger',kind:'axe',dmg:6,cd:0.48,reach:2.7,arc:1.5,chop:4,tier:4,col:0x6fbf4a},
  mirefangs:{name:'Viper Twinblades',role:'ranger',kind:'dagger',dmg:4,cd:0.19,reach:2.4,arc:1.5,tier:4,col:0x8fd14f},
  frostfang:{name:'Frostfang',role:'ranger',kind:'spear',dmg:6,cd:0.46,reach:4.1,arc:0.85,elem:'frost',tier:4,col:0xbff2ff},
  stormbow:{name:'Stormcaller Bow',role:'ranger',kind:'bow',dmg:4,cd:0.56,ranged:'arrow',spd:48,multi:3,tier:4,col:0x9ff6ff},
  moonblade:{name:'Moonlit Greatsword',role:'ranger',kind:'great',dmg:7,cd:0.66,reach:3.2,arc:1.8,kb:15,chop:3,tier:4,col:0xdfe8ff},
  // NPC prop
  maul:{name:'Stone Maul',role:'ranger',kind:'hammer',dmg:4,cd:0.85,reach:2.7,arc:1.9,kb:18,tier:2,col:0x8a857c},
};
const TIER_COL=['#e6e6e6','#7ee07e','#6fb6ff','#c48cff','#ffc94a'];
const TIER_NAME=['Common','Uncommon','Rare','Epic','Legendary'];
const resolveWeapon=(spec,role)=>typeof spec==='string'?spec:(spec[role]||spec.ranger||spec.mage);
const wName=(id,lvl=0)=>`<span style="color:${TIER_COL[WEAPONS[id].tier]}">${WEAPONS[id].name}${lvl?' +'+lvl:''}</span>`;
const UPGRADE_COST=[{mat:'ore',n:3,coins:15},{mat:'crystal',n:3,coins:35},{mat:'ember',n:3,coins:60}];

function makeWeaponMesh(id){
  const W=WEAPONS[id],g=new THREE.Group();
  const isMetal=W.kind!=='bow'&&W.kind!=='staff'&&W.kind!=='wand'&&W.kind!=='orb';
  const blade=W.elem?MSU(W.col,0.24,0.68,W.elem==='fire'?0xff4a00:0x4ac8ff,0.42):MS(W.col,isMetal?0.26:0.65,isMetal?0.78:0.1);
  const dark=MS(0x2f2520,0.82,0.12),leather=MS(0x523421,0.88,0.05),gold=MS(0xd8ae3a,0.28,0.82),wood=MS(0x7a5236,0.84,0.04);
  const add=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m;};
  switch(W.kind){
    case 'sword':{
      add(new THREE.CylinderGeometry(0.028,0.032,0.22,6),leather,0,0.01,0);
      add(new THREE.OctahedronGeometry(0.055,0),gold,0,0.14,0);
      add(new THREE.BoxGeometry(0.3,0.05,0.075),gold,0,-0.1,0);
      if(id==='cutlass'){
        add(new THREE.BoxGeometry(0.085,0.52,0.024),blade,0,-0.38,0.02,0.06);
        add(new THREE.BoxGeometry(0.075,0.44,0.022),blade,0,-0.78,0.08,0.22);
        add(new THREE.ConeGeometry(0.045,0.18,4),blade,0,-1.05,0.14,Math.PI+0.28);
      } else {
        add(new THREE.BoxGeometry(0.08,0.82,0.024),blade,0,-0.53,0);
        add(new THREE.BoxGeometry(0.03,0.72,0.032),gold,0,-0.5,0);
        add(new THREE.ConeGeometry(0.056,0.22,4),blade,0,-1.04,0,Math.PI,Math.PI/4);
      }
      break;}
    case 'great':{
      add(new THREE.CylinderGeometry(0.032,0.036,0.34,6),leather,0,0.04,0);
      add(new THREE.OctahedronGeometry(0.07,0),gold,0,0.24,0);
      add(new THREE.BoxGeometry(0.46,0.07,0.1),gold,0,-0.12,0);
      add(new THREE.BoxGeometry(0.15,1.25,0.032),blade,0,-0.78,0);
      add(new THREE.BoxGeometry(0.05,1.05,0.04),MSU(0x9ff6ff,0.2,0.4,0x7fc8ff,0.5),0,-0.72,0);
      add(new THREE.ConeGeometry(0.1,0.34,4),blade,0,-1.56,0,Math.PI,Math.PI/4);
      break;}
    case 'dagger':{
      add(new THREE.CylinderGeometry(0.024,0.026,0.18,6),leather,0,0.01,0);
      add(new THREE.OctahedronGeometry(0.042,0),dark,0,0.11,0);
      add(new THREE.BoxGeometry(0.2,0.04,0.06),gold,0,-0.08,0);
      add(new THREE.BoxGeometry(0.06,0.38,0.02),blade,0,-0.28,0);
      add(new THREE.ConeGeometry(0.042,0.18,4),blade,0,-0.55,0,Math.PI,Math.PI/4);
      break;}
    case 'axe':{
      add(new THREE.CylinderGeometry(0.036,0.042,1.12,7),wood,0,-0.4,0);
      add(new THREE.CylinderGeometry(0.046,0.046,0.14,7),gold,0,-0.82,0);
      add(new THREE.BoxGeometry(0.045,0.38,0.38),blade,0,-0.84,0.18);
      add(new THREE.BoxGeometry(0.03,0.46,0.14),blade,0,-0.84,0.36);
      if(id==='thornreaver'){add(new THREE.BoxGeometry(0.04,0.3,0.22),blade,0,-0.84,-0.14);add(new THREE.ConeGeometry(0.06,0.24,4),blade,0,-1.08,0,Math.PI);}
      break;}
    case 'spear':{
      add(new THREE.CylinderGeometry(0.032,0.036,2.05,7),wood,0,-0.52,0);
      add(new THREE.CylinderGeometry(0.042,0.042,0.22,6),leather,0,0.02,0);
      add(new THREE.CylinderGeometry(0.052,0.04,0.12,6),gold,0,-1.5,0);
      add(new THREE.ConeGeometry(0.095,0.44,4),blade,0,-1.76,0,Math.PI,Math.PI/4);
      if(W.elem){add(new THREE.BoxGeometry(0.03,0.18,0.24),blade,0,-1.55,0);}
      break;}
    case 'hammer':{
      add(new THREE.CylinderGeometry(0.04,0.046,1.18,7),wood,0,-0.45,0);
      add(new THREE.CylinderGeometry(0.05,0.05,0.24,6),leather,0,0.0,0);
      add(new THREE.BoxGeometry(0.32,0.34,0.58),blade,0,-0.98,0);
      add(new THREE.BoxGeometry(0.35,0.1,0.4),gold,0,-0.98,0);
      break;}
    case 'bow':{
      const tipY=id==='longbow'?0.72:0.64,tipZ=-0.26;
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
      // leather grip wrap right at origin (0,0,0) where the bow hand holds the wood
      add(new THREE.CylinderGeometry(0.037,0.037,0.18,7),leather,0,0,0);
      add(new THREE.CylinderGeometry(0.04,0.04,0.025,7),gold,0,0.095,0.005);
      add(new THREE.CylinderGeometry(0.04,0.04,0.025,7),gold,0,-0.095,0.005);
      add(new THREE.ConeGeometry(0.026,0.08,5),dark,0,tipY+0.02,tipZ-0.01,-0.45);
      add(new THREE.ConeGeometry(0.026,0.08,5),dark,0,-tipY-0.02,tipZ-0.01,Math.PI+0.45);
      // 2-segment bowstring so the string pulls back naturally to the draw hand
      const strMat=MG(0xf2efe8),strGeo=new THREE.BoxGeometry(0.011,1,0.011);
      const strTop=new THREE.Mesh(strGeo,strMat),strBot=new THREE.Mesh(strGeo,strMat);
      g.add(strTop,strBot);
      // nocked arrow (nock at arrow local z=0, shaft extending forward along +Z)
      const arrow=new THREE.Group();
      const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.013,0.013,0.78,5),wood);
      shaft.rotation.x=Math.PI/2;shaft.position.set(0,0,0.39);arrow.add(shaft);
      const headMat=id==='emberbow'?MSU(0xff8a30,0.2,0.4,0xff4a00,0.95):id==='stormbow'?MSU(0x9ff6ff,0.2,0.4,0x55d8ff,0.95):MS(0xd6dee6,0.22,0.85);
      const head=new THREE.Mesh(new THREE.ConeGeometry(0.036,0.14,4),headMat);
      head.rotation.x=Math.PI/2;head.position.set(0,0,0.81);arrow.add(head);
      const fletchMat=MS(id==='emberbow'?0xffa04a:id==='stormbow'?0x9ff6ff:0xf2eee4,0.8,0.02);
      for(let i=0;i<3;i++){const fl=new THREE.Mesh(new THREE.BoxGeometry(0.008,0.055,0.12),fletchMat);fl.position.set(0,0,0.07);fl.rotation.z=i*TAU/3;arrow.add(fl);}
      g.add(arrow);
      if(id==='stormbow'||id==='emberbow'){
        const gc=id==='emberbow'?0xff7a2a:0x9ff6ff,ge=id==='emberbow'?0xff4a00:0x55d8ff;
        const glow=MSU(gc,0.2,0.4,ge,0.9);
        add(new THREE.OctahedronGeometry(0.065,0),glow,0,tipY,tipZ);add(new THREE.OctahedronGeometry(0.065,0),glow,0,-tipY,tipZ);
      }
      g.userData.bow={tipY,tipZ,strTop,strBot,arrow};
      poseBowString(g,tipZ,true);
      break;}
    case 'wand':{
      add(new THREE.CylinderGeometry(0.022,0.034,0.88,7),wood,0,-0.32,0);
      add(new THREE.CylinderGeometry(0.04,0.036,0.16,6),gold,0,0.02,0);
      add(new THREE.CylinderGeometry(0.046,0.03,0.09,6),gold,0,-0.72,0);
      add(new THREE.OctahedronGeometry(0.115,0),MSU(W.col,0.15,0.2,W.col,0.95),0,-0.86,0);
      const halo=add(new THREE.TorusGeometry(0.15,0.014,6,14),MG(W.col),0,-0.86,0,Math.PI/3,0,0.4);
      halo.name='halo';
      break;}
    case 'orb':{
      add(new THREE.CylinderGeometry(0.026,0.034,0.46,7),gold,0,-0.14,0);
      add(new THREE.TorusGeometry(0.22,0.024,6,16),gold,0,-0.54,0,0,0,0);
      add(new THREE.OctahedronGeometry(0.16,1),MSU(W.col,0.12,0.25,W.col,1.0),0,-0.54,0);
      const halo=add(new THREE.TorusGeometry(0.26,0.016,6,16),MG(W.col),0,-0.54,0,Math.PI/2.4,0.3,0);
      halo.name='halo';
      break;}
    case 'staff':{
      // Built upright along +Y (grip at y=0, bottom ferrule near ground at -0.94, glowing finial above head at +0.94)
      add(new THREE.CylinderGeometry(0.038,0.028,1.72,7),wood,0,-0.08,0);
      add(new THREE.CylinderGeometry(0.044,0.044,0.22,7),leather,0,0,0);
      add(new THREE.CylinderGeometry(0.032,0.022,0.12,6),gold,0,-0.92,0);
      add(new THREE.CylinderGeometry(0.056,0.038,0.13,6),gold,0,0.74,0);
      if(W.style==='orb'){
        add(new THREE.TorusGeometry(0.2,0.022,6,16),gold,0,0.98,0,0,0,0);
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
  if(W.elem&&W.kind!=='wand'&&W.kind!=='orb'&&W.kind!=='staff'&&W.kind!=='bow'){const e=new THREE.Mesh(new THREE.OctahedronGeometry(0.065,0),MG(W.elem==='fire'?0xffa834:0xbff4ff));e.position.set(0,-0.12,0.045);g.add(e);}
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
  m.position.set(x,y+0.3,z);m.visible=false;scene.add(m);
  const p={type,x,z,y,m,taken:false,respawn,bob:rand()*6,near:false,...(extra||{})};pickups.push(p);return p;
}
function removePickup(it){scene.remove(it.m);const i=pickups.indexOf(it);if(i>=0)pickups.splice(i,1);}
{
  const okGround=(x,z)=>heightAt(x,z)>1.1&&!nearSite(x,z,0)&&!lavaAt(x,z);
  const around=(o,r0,r1)=>{const a=rand()*TAU,r=rr(r0,r1);return [o.x+Math.cos(a)*r,o.z+Math.sin(a)*r];};
  for(const t of appleTrees){for(let k=0;k<2;k++){const [x,z]=around(t,1.2,2.2);if(okGround(x,z))addPickup('apple',x,z);}}
  const leafy=treeList.filter(t=>t.kind==='round'||t.kind==='pine'||t.kind==='willow'||t.kind==='snowpine');
  for(let k=0;k<520;k++){const t=pick(leafy);const [x,z]=around(t,1.2,3);if(okGround(x,z))addPickup('mushroom',x,z);}
  for(let k=0;k<650;k++){const t=pick(treeList);if(t.kind==='cactus')continue;const [x,z]=around(t,1.3,3.2);if(okGround(x,z))addPickup('wood',x,z);}
  for(let k=0;k<380;k++){const rk=pick(rockList);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.5,Math.max(rk.sx,rk.sz)+1.5);if(okGround(x,z))addPickup('flint',x,z);}
  for(const b of bushList){if(rand()<0.75){const [x,z]=around(b,0.9,1.4);if(okGround(x,z))addPickup('berry',x,z);}}
  const cacti=treeList.filter(t=>t.kind==='cactus');
  for(let k=0;k<Math.min(260,cacti.length);k++){const t=pick(cacti);const [x,z]=around(t,0.9,1.6);if(okGround(x,z))addPickup('cactus',x,z);}
  const rockBy=b=>rockList.filter(r=>r.biome===b);
  const highRocks=rockList.filter(r=>r.y>20||r.biome==='frost'||r.biome==='forest');
  for(let k=0;k<240&&highRocks.length;k++){const rk=pick(highRocks);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.4,Math.max(rk.sx,rk.sz)+1.4);if(okGround(x,z))addPickup('ore',x,z);}
  const fr=rockBy('frost');for(let k=0;k<160&&fr.length;k++){const rk=pick(fr);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.4,Math.max(rk.sx,rk.sz)+1.4);if(okGround(x,z))addPickup('crystal',x,z);}
  const er=rockBy('ember');for(let k=0;k<160&&er.length;k++){const rk=pick(er);const [x,z]=around(rk,Math.max(rk.sx,rk.sz)+0.4,Math.max(rk.sx,rk.sz)+1.4);if(okGround(x,z))addPickup('ember',x,z);}
  for(let k=0,t=0;k<240&&t<20000;t++){const x=rr(-HALF,HALF),z=rr(-HALF,HALF);if(biomeAt(x,z)!=='marsh')continue;const h=heightAt(x,z);if(h<0.3||h>8||nearSite(x,z,0))continue;addPickup('herb',x,z);k++;}
  // a few close to the start so the first fire is reachable
  let w=0,f=0;for(let k=0;k<600&&(w<5||f<2);k++){const a=rand()*TAU,r=rr(34,60),x=Math.cos(a)*r,z=Math.sin(a)*r;if(!okGround(x,z))continue;if(w<5){addPickup('wood',x,z);w++;}else{addPickup('flint',x,z);f++;}}
}

// ------------------------------------------------------------ chests
const chests=[];
const CHEST_POOL={
  mage:[['emberwand','frostwand'],['emberwand','frostwand','thornstaff','sunorb'],['thornstaff','sunorb','glacierstaff','cinderstaff']],
  ranger:[['axe','spear','daggers'],['axe','spear','daggers','longbow','cutlass'],['longbow','cutlass','crystalfangs','emberbow']],
};
function makeChest(x,z,tier){
  const y=heightAt(x,z),g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rand()*TAU;
  const wood=M(tier>=2?0x5a3b6a:0x7a4e2a),trim=M(tier>=2?0xc9b8ff:0xd9a83a);
  const base=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.6,0.8),wood);base.position.y=0.3;g.add(base);
  const band=new THREE.Mesh(new THREE.BoxGeometry(1.24,0.1,0.84),trim);band.position.y=0.45;g.add(band);
  const lid=new THREE.Group();lid.position.set(0,0.6,-0.4);g.add(lid);
  const lm=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.3,0.8),wood);lm.position.set(0,0.15,0.4);lid.add(lm);
  const lock=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.2,0.06),trim);lock.position.set(0,0.05,0.82);lid.add(lock);
  g.visible=false;scene.add(g);addCollider(x,z,0.7,y+0.9);
  const c={x,z,y,g,lid,tier,opened:false,near:false,biome:biomeAt(x,z)};chests.push(c);return c;
}
for(const L of landmarkDefs){const a=rand()*TAU;makeChest(L.x+Math.cos(a)*7,L.z+Math.sin(a)*7,2);}
for(const c of campDefs){if(rand()<0.6){const a=rand()*TAU;makeChest(c.x+Math.cos(a)*5,c.z+Math.sin(a)*5,c.r>380?1:0);}}
for(let k=0,t=0;k<55&&t<9000;t++){const x=rr(-HALF+40,HALF-40),z=rr(-HALF+40,HALF-40),h=heightAt(x,z);if(h<1.5||h>45||nearSite(x,z,6)||lavaAt(x,z)||slopeAt(x,z)>0.7)continue;
  if(chests.some(c=>Math.hypot(c.x-x,c.z-z)<60))continue;makeChest(x,z,Math.hypot(x,z)>450?1:0);k++;}
const BIOME_MAT={meadow:'flint',forest:'ore',desert:'ore',marsh:'herb',frost:'crystal',ember:'ember'};
function giveWeapon(p,spec,quiet){
  const id=resolveWeapon(spec,p.role);
  if(p.weapons.some(w=>w.id===id)){p.coins+=20;if(!quiet)toast(p,`You already have ${wName(id)} · +20 🪙 instead`);return false;}
  p.weapons.push({id,lvl:0});if(typeof updateBackWeapon==='function')updateBackWeapon(p);if(!quiet)toast(p,`New ${p.role==='mage'?'arcane':'ranger'} gear: ${wName(id)}!<br><span style="font-size:14px">${TIER_NAME[WEAPONS[id].tier]} · switch with <b>${keyLabel(p,'swap')}</b></span>`,3.6);
  return true;
}
function openChest(p,c){
  c.opened=true;c.lid.rotation.x=-1.9;
  burst(c.x,c.y+1,c.z,c.tier>=2?0xc9b8ff:0xffd166,22,5,0.9);
  const coins=ri(8,20)*(c.tier+1);p.coins+=coins;const got=[`${coins} 🪙`];
  const give=(t,n)=>{p.inv[t]=(p.inv[t]||0)+n;got.push(`${n} ${ITEM[t].icon}`);};
  if(rand()<0.55+c.tier*0.15)give('potion',1);
  if(rand()<0.3)give('tonic',1);
  if(rand()<0.6)give(BIOME_MAT[c.biome],ri(1,3));
  if(rand()<0.35)give(pick(['honey','meat','apple','berry']),ri(1,2));
  if(c.tier>=2&&rand()<0.25)give('goldapple',1);
  stats.chests++;
  toast(p,`Chest opened! ${got.join(' · ')}`,3);
  if(rand()<0.32+c.tier*0.25){const pool=CHEST_POOL[p.role]||CHEST_POOL.ranger;const id=pick(pool[Math.min(2,c.tier)]);setTimeout(()=>giveWeapon(p,id),1200);}
}
