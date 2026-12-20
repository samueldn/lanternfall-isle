// ============================================================ players: models, input, movement, combat, interaction
const MAX_HP=30,MAX_STAM=260;
function makeHero(main,acc,hair,opts={}){
  const root=new THREE.Group();root.rotation.order='YXZ';
  const mMain=MS(main,0.82,0.04),mAcc=MS(acc,0.78,0.05),mHair=MS(hair,0.86,0.02);
  const skin=MS(opts.skin||0xf0c6a0,0.74,0.02),mDark=MS(0x362a24,0.85,0.06),mBoot=MS(0x463022,0.8,0.08);
  const mGold=MS(0xd8ae3a,0.28,0.82),mMetal=MS(0xb8c2cc,0.3,0.78),mWhite=MS(0xf7f5ef,0.2,0.0);
  const mEye=MS(opts.eyeCol||0x22384a,0.12,0.1),mPupil=MG(0x111318),mShine=MG(0xffffff);
  const add=(geo,mat,x,y,z,par,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m;};

  const pelvis=new THREE.Group();pelvis.position.y=0.74;pelvis.rotation.order='YXZ';root.add(pelvis);
  // legs (2-joint: hip -> thigh -> knee -> shin + boot)
  const makeLeg=(sx)=>{
    const hip=new THREE.Group();hip.position.set(sx*0.125,-0.02,0);hip.rotation.order='YXZ';pelvis.add(hip);
    add(new THREE.CapsuleGeometry(0.086,0.2,4,8),mDark,0,-0.17,0,hip);
    const knee=new THREE.Group();knee.position.set(0,-0.35,0);hip.add(knee);
    add(new THREE.SphereGeometry(0.075,7,6),mDark,0,0,0,knee);
    add(new THREE.CapsuleGeometry(0.07,0.18,4,8),mBoot,0,-0.15,0,knee);
    add(new THREE.CylinderGeometry(0.086,0.078,0.085,8),mAcc,0,-0.11,0,knee);
    const foot=add(new THREE.BoxGeometry(0.14,0.1,0.24),mBoot,0,-0.31,0.048,knee);
    add(new THREE.SphereGeometry(0.068,7,6),mBoot,0,-0.315,0.145,knee).scale.set(1,0.72,0.85);
    add(new THREE.BoxGeometry(0.148,0.028,0.26),mDark,0,-0.355,0.05,knee);
    return {hip,knee,foot};
  };
  const lL=makeLeg(1),lR=makeLeg(-1);

  // hips, tunic skirt / robe, belt & lantern
  if(opts.robe){
    add(new THREE.CylinderGeometry(0.24,0.4,0.68,12),mMain,0,-0.24,0,pelvis);
    add(new THREE.CylinderGeometry(0.39,0.41,0.06,12),mAcc,0,-0.56,0,pelvis);
  } else {
    add(new THREE.CylinderGeometry(0.23,0.29,0.24,10),mMain,0,-0.01,0,pelvis);
    add(new THREE.CylinderGeometry(0.285,0.295,0.04,10),mAcc,0,-0.12,0,pelvis);
  }
  add(new THREE.CylinderGeometry(0.252,0.262,0.09,10),mBoot,0,0.06,0,pelvis);
  add(new THREE.BoxGeometry(0.1,0.085,0.05),mGold,0,0.06,0.25,pelvis);
  add(new THREE.BoxGeometry(0.11,0.13,0.08),mBoot,0.23,0.01,0.08,pelvis,0,0.3,0);
  let lanternMat=null;
  if(opts.hero){
    const lg=new THREE.Group();lg.position.set(-0.24,-0.04,0.09);pelvis.add(lg);
    add(new THREE.CylinderGeometry(0.055,0.06,0.025,6),mGold,0,0.06,0,lg);
    add(new THREE.CylinderGeometry(0.055,0.05,0.025,6),mGold,0,-0.06,0,lg);
    lanternMat=MSU(0xffe6a3,0.2,0.1,0xffb84a,0.45);
    add(new THREE.CylinderGeometry(0.044,0.044,0.1,6),lanternMat,0,0,0,lg);
  }

  // torso
  const torso=new THREE.Group();torso.position.y=0.08;torso.rotation.order='YXZ';pelvis.add(torso);
  add(new THREE.CylinderGeometry(0.24,0.215,0.48,10),mMain,0,0.25,0,torso);
  const chest=add(new THREE.SphereGeometry(0.24,10,8),mMain,0,0.42,0.02,torso);chest.scale.set(1.06,0.62,0.88);
  // shoulder strap / smith apron
  if(opts.style==='smith'){
    add(new THREE.BoxGeometry(0.42,0.56,0.06),mDark,0,0.14,0.22,torso);
  } else if(opts.hero||opts.style==='ranger'){
    const st=add(new THREE.BoxGeometry(0.075,0.6,0.46),mBoot,0,0.28,0,torso,0,0,-0.55);st.scale.z=1.02;
  }
  // scarf / fur mantle
  if(opts.style==='jarl'){
    const fur=add(new THREE.TorusGeometry(0.24,0.1,7,14),MS(0xeaecef,0.95,0),0,0.49,0,torso,Math.PI/2);fur.scale.set(1.15,1,0.9);
  } else {
    const sc=add(new THREE.TorusGeometry(0.185,0.068,7,14),mAcc,0,0.51,0.01,torso,Math.PI/2+0.08);sc.scale.set(1.06,1,0.9);
  }

  // scarf tail (2 segments)
  const scarfSegs=[];
  if(opts.hero||opts.style==='desert'){
    const s0=new THREE.Group();s0.position.set(opts.style==='ash'?0.17:0.14,0.48,-0.22);torso.add(s0);
    add(new THREE.BoxGeometry(0.11,0.24,0.035),mAcc,0,-0.12,0,s0);
    const s1=new THREE.Group();s1.position.set(0,-0.23,0);s0.add(s1);
    add(new THREE.BoxGeometry(0.095,0.22,0.03),mAcc,0,-0.11,0,s1);
    scarfSegs.push(s0,s1);
  }

  // multi-segment flowing cape (Wren & quest givers; Ash skips wide cape so his back-slung sword/bow & quiver stay clearly visible)
  const capeSegs=[];
  if(opts.cape!==false&&opts.style!=='trader'&&opts.style!=='smith'&&opts.style!=='ash'){
    const cMat=MS(acc,0.86,0.02,{side:THREE.DoubleSide});
    const c0=new THREE.Group();c0.position.set(0,0.49,-0.245);torso.add(c0);
    add(new THREE.BoxGeometry(0.46,0.28,0.035),cMat,0,-0.14,0,c0);
    const c1=new THREE.Group();c1.position.set(0,-0.27,0);c0.add(c1);
    add(new THREE.BoxGeometry(0.52,0.28,0.03),cMat,0,-0.14,0,c1);
    const c2=new THREE.Group();c2.position.set(0,-0.27,0);c1.add(c2);
    add(new THREE.BoxGeometry(0.56,0.26,0.025),cMat,0,-0.13,0,c2);
    capeSegs.push(c0,c1,c2);
  }
  // trader backpack / ranger quiver (for Ranger Odo & Ash; Ash's quiver sits on left-back opposite his right-shoulder sword/bow)
  if(opts.style==='trader'){
    const pk=add(new THREE.BoxGeometry(0.46,0.52,0.28),mBoot,0,0.3,-0.32,torso);
    add(new THREE.CylinderGeometry(0.11,0.11,0.54,8),mAcc,0,0.58,-0.3,torso,0,0,Math.PI/2);
    add(new THREE.CylinderGeometry(0.06,0.06,0.14,6),MSU(0xffe08a,0.2,0.1,0xffb347,0.7),0.26,0.12,-0.34,torso);
  } else if(opts.style==='ranger'||opts.style==='ash'){
    const qv=new THREE.Group();
    if(opts.style==='ash'){qv.position.set(0.18,0.32,-0.265);qv.rotation.z=-0.36;}
    else{qv.position.set(-0.14,0.34,-0.28);qv.rotation.z=0.38;}
    torso.add(qv);
    add(new THREE.CylinderGeometry(0.072,0.056,0.48,7),mBoot,0,0,0,qv);
    for(let i=-1;i<=1;i++)add(new THREE.ConeGeometry(0.028,0.14,4),mWhite,i*0.032,0.28,0,qv);
  }
  const backWeapon=new THREE.Group();torso.add(backWeapon);

  // neck & head
  add(new THREE.CylinderGeometry(0.08,0.095,0.13,8),skin,0,0.56,0,torso);
  const head=new THREE.Group();head.position.set(0,0.62,0);head.rotation.order='YXZ';torso.add(head);
  const skull=add(new THREE.SphereGeometry(0.23,14,12),skin,0,0.14,0,head);skull.scale.set(0.96,1.04,0.98);
  add(new THREE.SphereGeometry(0.034,7,6),skin,0,0.11,0.22,head).scale.set(0.85,0.85,1.1);
  for(const sx of [-1,1]){
    add(new THREE.SphereGeometry(0.044,7,6),skin,sx*0.215,0.13,-0.01,head).scale.set(0.6,1.1,0.8);
    // layered eye
    const eg=new THREE.Group();eg.position.set(sx*0.084,0.155,0.205);eg.rotation.y=sx*0.24;head.add(eg);
    add(new THREE.SphereGeometry(0.04,8,7),mWhite,0,0,0,eg).scale.set(1,1.15,0.45);
    add(new THREE.SphereGeometry(0.027,8,7),mEye,0,-0.002,0.014,eg).scale.set(1,1.15,0.45);
    add(new THREE.SphereGeometry(0.015,6,6),mPupil,0,-0.002,0.022,eg).scale.set(1,1.1,0.4);
    add(new THREE.SphereGeometry(0.008,5,5),mShine,sx*0.01,0.012,0.026,eg);
    // eyebrow
    add(new THREE.BoxGeometry(0.072,0.02,0.022),mHair,sx*0.084,0.215,0.21,head,0,sx*0.22,-sx*0.08);
  }

  // hair & headwear
  const hairSegs=[];
  const cap=add(new THREE.SphereGeometry(0.248,12,10),mHair,0,0.185,-0.025,head);cap.scale.set(1.01,0.92,1.03);
  if(opts.style==='wren'){
    // Mage starlight circlet + bangs + articulated ponytail
    add(new THREE.TorusGeometry(0.236,0.016,6,16),mGold,0,0.225,-0.01,head,Math.PI/2-0.12);
    add(new THREE.OctahedronGeometry(0.045,0),MSU(0x8ff6ff,0.15,0.2,0x55e2ff,0.9),0,0.245,0.228,head);
    add(new THREE.SphereGeometry(0.11,8,7),mHair,0.11,0.25,0.16,head).scale.set(1.2,0.7,0.8);
    add(new THREE.SphereGeometry(0.095,8,7),mHair,-0.1,0.25,0.16,head).scale.set(1.1,0.65,0.75);
    add(new THREE.TorusGeometry(0.068,0.026,6,10),mGold,0,0.21,-0.25,head);
    const h0=new THREE.Group();h0.position.set(0,0.21,-0.26);head.add(h0);
    add(new THREE.CapsuleGeometry(0.074,0.16,4,8),mHair,0,-0.12,-0.05,h0,0.38);
    const h1=new THREE.Group();h1.position.set(0,-0.24,-0.09);h0.add(h1);
    add(new THREE.ConeGeometry(0.068,0.26,7),mHair,0,-0.13,0,h1,Math.PI);
    hairSegs.push(h0,h1);
  } else if(opts.style==='ash'){
    add(new THREE.TorusGeometry(0.232,0.032,6,14),mAcc,0,0.215,-0.01,head,Math.PI/2-0.12);
    for(let i=-2;i<=2;i++){
      const sp=add(new THREE.ConeGeometry(0.065,0.18,5),mHair,i*0.08,0.34,-0.04+Math.abs(i)*0.02,head,-0.35,0,-i*0.22);
      sp.scale.z=1.3;
    }
  } else if(opts.style==='elder'){
    add(new THREE.ConeGeometry(0.14,0.32,7),mHair,0,-0.06,0.16,head,Math.PI+0.15);
    add(new THREE.BoxGeometry(0.18,0.05,0.06),mHair,0,0.06,0.21,head);
    const hood=add(new THREE.ConeGeometry(0.3,0.38,9),mAcc,0,0.32,-0.06,head,-0.32);hood.scale.set(1,1,1.15);
  } else if(opts.style==='ranger'){
    const hood=add(new THREE.ConeGeometry(0.3,0.44,8),mMain,0,0.32,-0.08,head,-0.45);hood.scale.set(1.02,1,1.2);
  } else if(opts.style==='desert'){
    add(new THREE.TorusGeometry(0.21,0.085,7,14),mMain,0,0.26,-0.01,head,Math.PI/2);
    add(new THREE.SphereGeometry(0.21,10,8),mMain,0,0.31,-0.02,head).scale.set(1,0.65,1);
    add(new THREE.OctahedronGeometry(0.055,0),mGold,0,0.28,0.24,head);
  } else if(opts.style==='witch'){
    add(new THREE.CylinderGeometry(0.42,0.44,0.04,12),mDark,0,0.29,0,head);
    add(new THREE.ConeGeometry(0.23,0.48,9),mDark,0,0.52,-0.03,head,-0.14);
    add(new THREE.CylinderGeometry(0.24,0.24,0.06,10),mAcc,0,0.32,0,head);
  } else if(opts.style==='jarl'){
    add(new THREE.SphereGeometry(0.255,10,8,0,TAU,0,Math.PI*0.58),mMetal,0,0.18,0,head);
    add(new THREE.BoxGeometry(0.04,0.18,0.04),mMetal,0,0.18,0.24,head);
    for(const sx of [-1,1]){const hn=add(new THREE.ConeGeometry(0.045,0.26,6),mWhite,sx*0.26,0.32,0,head,0,0,-sx*0.75);hn.rotation.x=-0.15;}
  } else if(opts.style==='smith'){
    add(new THREE.BoxGeometry(0.22,0.2,0.12),mHair,0,0.0,0.16,head);
    add(new THREE.TorusGeometry(0.23,0.028,6,12),mBoot,0,0.22,0,head,Math.PI/2);
  } else if(opts.style==='trader'){
    add(new THREE.CylinderGeometry(0.39,0.41,0.04,12),mBoot,0,0.28,0,head);
    add(new THREE.CylinderGeometry(0.2,0.24,0.18,10),mBoot,0,0.38,0,head);
    add(new THREE.CylinderGeometry(0.235,0.235,0.045,10),mGold,0,0.32,0,head);
  }

  // 2-joint articulated arms (shoulder -> upperArm -> elbow -> forearm + hand)
  const makeArm=(sx)=>{
    const sh=new THREE.Group();sh.position.set(sx*0.305,0.46,0);sh.rotation.order='YXZ';
    add(new THREE.SphereGeometry(0.092,8,7),opts.hero?mAcc:mMain,0,0,0,sh);
    add(new THREE.CapsuleGeometry(0.066,0.17,4,8),mMain,0,-0.14,0,sh);
    const el=new THREE.Group();el.position.set(0,-0.26,0);sh.add(el);
    add(new THREE.SphereGeometry(0.06,7,6),mMain,0,0,0,el);
    add(new THREE.CapsuleGeometry(0.056,0.16,4,8),mMain,0,-0.12,0,el);
    add(new THREE.CylinderGeometry(0.068,0.062,0.09,8),mBoot,0,-0.18,0,el);
    add(new THREE.SphereGeometry(0.066,8,7),skin,0,-0.26,0,el).scale.set(0.85,1.05,0.95);
    return {sh,el};
  };
  const aL=makeArm(1),aR=makeArm(-1);
  const swing=new THREE.Group();torso.add(swing);swing.add(aR.sh);torso.add(aL.sh);
  const weapon=new THREE.Group();weapon.position.set(0,-0.28,0.03);weapon.rotation.order='YXZ';aR.el.add(weapon);
  const offhand=new THREE.Group();offhand.position.set(0,-0.28,0.03);offhand.rotation.order='YXZ';aL.el.add(offhand);

  // crafted curved wooden & sailcloth glider
  const glider=new THREE.Group();glider.position.set(0,1.42,0.05);glider.visible=false;
  const gWood=MS(0x6c482c,0.82,0.05),gCloth=MS(acc,0.85,0.02,{side:THREE.DoubleSide}),gTrim=MS(main,0.8,0.04,{side:THREE.DoubleSide});
  const wg=new THREE.BufferGeometry();
  wg.setAttribute('position',new THREE.Float32BufferAttribute([
    -1.65,-0.08,-0.45,  0,0.28,0.82,  -0.75,0.14,-0.32,
    -0.75,0.14,-0.32,   0,0.28,0.82,   0,0.22,-0.24,
     0,0.22,-0.24,      0,0.28,0.82,   0.75,0.14,-0.32,
     0.75,0.14,-0.32,   0,0.28,0.82,   1.65,-0.08,-0.45
  ],3));
  wg.computeVertexNormals();
  glider.add(new THREE.Mesh(wg,gCloth));
  const stripe=new THREE.BufferGeometry();
  stripe.setAttribute('position',new THREE.Float32BufferAttribute([-0.42,0.24,0.22, 0,0.29,0.84, 0.42,0.24,0.22],3));
  stripe.computeVertexNormals();
  glider.add(new THREE.Mesh(stripe,gTrim));
  // frame spars & grip bar
  const sparL=add(new THREE.CylinderGeometry(0.026,0.026,2.05,5),gWood,-0.82,0.1,0.18,glider,0,0.62,Math.PI/2-0.16);
  const sparR=add(new THREE.CylinderGeometry(0.026,0.026,2.05,5),gWood,0.82,0.1,0.18,glider,0,-0.62,Math.PI/2+0.16);
  add(new THREE.CylinderGeometry(0.028,0.028,1.15,5),gWood,0,0.24,0.28,glider,Math.PI/2);
  add(new THREE.CylinderGeometry(0.025,0.025,0.92,6),gWood,0,-0.28,0.0,glider,0,0,Math.PI/2);
  for(const sx of [-0.36,0.36])add(new THREE.CylinderGeometry(0.02,0.02,0.52,5),gWood,sx,-0.03,0.0,glider,0,0,sx*0.2);
  torso.add(glider);

  return {root,pelvis,torso,head,legL:lL.hip,legR:lR.hip,kneeL:lL.knee,kneeR:lR.knee,armL:aL.sh,armR:aR.sh,elbowL:aL.el,elbowR:aR.el,
    swing,glider,weapon,offhand,backWeapon,capeSegs,hairSegs,scarfSegs,lanternMat};
}

const KB=[
  {up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',camL:'KeyQ',camR:'KeyE',jump:'Space',sprint:'ShiftLeft',attack:'KeyF',interact:'KeyR',eat:'KeyC',swap:'KeyG',ability:'KeyV',
   L:{jump:'Space',attack:'F',interact:'R',eat:'C',swap:'G',ability:'V'}},
  {up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',camL:'Semicolon',camR:'Quote',jump:'Enter',sprint:'ShiftRight',attack:'Slash',interact:'Period',eat:'Comma',swap:'KeyM',ability:'KeyN',
   L:{jump:'Enter',attack:'/',interact:'.',eat:',',swap:'M',ability:'N'}}
];
const PADL={jump:'A',attack:'X',interact:'B',eat:'Y',swap:'RB',ability:'RT'};
const spawnPt={x:villageDefs[0].x+2,z:villageDefs[0].z+9};
function makePlayer(idx,name,main,acc,hair,x,z,css,opts){
  const m=makeHero(main,acc,hair,opts);scene.add(m.root);
  const y=heightAt(x,z);
  const inv={meals:[]};for(const k of Object.keys(ITEM))inv[k]=0;
  const role=opts.role||'ranger';
  const stW=S_DEF().startWeapons;
  const startWeapons=role==='mage'?[{id:stW.mage,lvl:0}]:stW.ranger.map(id=>({id,lvl:0}));
  const p={idx,name,role,title:opts.title||'',abilityName:opts.abilityName||'',abilityMaxCd:opts.abilityMaxCd||7,abilityCd:0,castT:0,hasteT:0,bonded:false,bondCallT:0,
    m,css,shadow:makeShadow(0.62,scene),pos:new THREE.Vector3(x,y,z),vel:new THREE.Vector3(),facing:0,camYaw:0,camPitch:0.34,
    onGround:true,state:'ground',glide:false,mount:null,portalCd:0,hp:6,maxHp:6,stamina:100,maxStamina:100,exhausted:false,regenDelay:0,
    inv,coins:5,weapons:startWeapons,wi:0,curW:null,attackT:0,attackDur:0.3,attackCd:0,hitDone:true,attackCombo:0,invuln:0,hurtFlash:0,downed:false,reviveProg:0,reviving:false,
    lastSafe:new THREE.Vector3(x,y,z),usingPad:false,walkPhase:0,hintT:0,toastT:0,chillT:0,tonicT:0,lavaT:0,travelIdx:0,swapUsed:false,biome:'meadow',biomeT:0,
    animSpeed:0,turnRate:0,prevFacing:0,landSquash:0,capeAng:0.15,capeVel:0,hairAng:0.15,hairVel:0,prevStepSin:0,swimRippleT:0,headYaw:0,headPitch:0};
  return p;
}
const players=[
  makePlayer(0,'Wren',0x2a9d8f,0xf1e3c6,0x3d2b1f,spawnPt.x-1.6,spawnPt.z,'var(--p1)',{hero:true,style:'wren',eyeCol:0x2a7f78,role:'mage',title:'Sister · Mage',abilityName:'Arcane Nova',abilityMaxCd:6}),
  makePlayer(1,'Ash',0xe07a2f,0x2b4c7e,0xd8d2c8,spawnPt.x+1.6,spawnPt.z,'var(--p2)',{hero:true,style:'ash',eyeCol:0x9c5522,role:'ranger',title:'Brother · Ranger',abilityName:'Mending Breeze',abilityMaxCd:8})
];
const isRangerRanged=W=>!!W.ranged;
function updateBackWeapon(p){
  const bwRoot=p.m.backWeapon;if(!bwRoot)return;
  bwRoot.clear();
  if(p.role!=='ranger')return;
  const curW=WEAPONS[p.weapons[p.wi].id];if(!curW)return;
  const holdingRanged=isRangerRanged(curW);
  let pickId=null,bestScore=-1;
  for(const item of p.weapons){
    const W=WEAPONS[item.id];if(!W)continue;
    if(holdingRanged){
      if(isRangerRanged(W))continue;
      const sc=W.tier*10+(W.kind==='sword'||W.kind==='great'||W.kind==='club'?3:0)+item.lvl;
      if(sc>bestScore){bestScore=sc;pickId=item.id;}
    } else {
      if(!isRangerRanged(W))continue;
      const sc=W.tier*10+item.lvl;
      if(sc>bestScore){bestScore=sc;pickId=item.id;}
    }
  }
  if(!pickId)return;
  const mesh=makeWeaponMesh(pickId),kind=WEAPONS[pickId].kind;
  if(kind==='bow'){
    poseBowString(mesh,mesh.userData.bow.tipZ,false);
    const holder=new THREE.Group();
    holder.position.set(-0.02,0.31,-0.275);
    holder.rotation.set(0.05,0,0.52);
    mesh.rotation.y=Math.PI/2;
    holder.add(mesh);bwRoot.add(holder);
  } else if(kind==='gun'||kind==='crossbow'){
    mesh.position.set(-0.06,0.28,-0.28);
    mesh.rotation.set(Math.PI/2+0.06,0,-0.55);
    bwRoot.add(mesh);
  } else {
    const yOff=kind==='great'?0.72:kind==='spear'?0.46:0.62;
    const xOff=kind==='great'?-0.22:-0.18;
    mesh.position.set(xOff,yOff,-0.28);
    mesh.rotation.set(0.06,0,kind==='great'?0.52:0.58);
    bwRoot.add(mesh);
  }
}
function equip(p){
  const w=p.weapons[p.wi];if(!w||p.curW===w.id)return;
  p.curW=w.id;p.m.weapon.clear();p.m.offhand.clear();
  p.m.weapon.rotation.set(0,0,0);p.m.offhand.rotation.set(0,0,0);
  const W=WEAPONS[w.id],mesh=makeWeaponMesh(w.id);
  if(W.kind==='bow')p.m.offhand.add(mesh);
  else p.m.weapon.add(mesh);
  updateBackWeapon(p);
}
function resetPlayersForStage(st){
  const v0=villageDefs[0]||{x:0,z:0};
  const spx=v0.x+2,spz=v0.z+9;
  checkpoint={x:spx,z:spz,name:v0.name||'Base Camp'};
  const t=lanterns[0]||{x:0,z:-80};
  players.forEach((p,i)=>{
    if(p.mount){p.mount.rider=null;p.mount=null;}
    const px=spx+(i?1.8:-1.8),pz=spz,py=heightAt(px,pz);
    p.pos.set(px,py,pz);p.vel.set(0,0,0);p.lastSafe.copy(p.pos);
    p.onGround=true;p.glide=false;p.downed=false;p.hp=p.maxHp;p.stamina=p.maxStamina;p.exhausted=false;
    p.invuln=2;p.portalCd=1.5;p.attackT=0;p.castT=0;p.abilityCd=0;p.chillT=0;p.lavaT=0;p.biome='meadow';
    // Equip this era's fresh signature starter arsenal!
    p.weapons=p.role==='mage'?[{id:st.startWeapons.mage,lvl:0}]:st.startWeapons.ranger.map(id=>({id,lvl:0}));
    p.wi=0;p.curW=null;equip(p);
    p.camYaw=Math.atan2(-(t.x-px),-(t.z-pz));p.facing=p.camYaw+Math.PI;p.prevFacing=p.facing;
    if(cams&&cams[i])updateCam(p,cams[i],0,true);
  });
}
players.forEach(equip);
{
  const t=lanterns.reduce((b,l)=>Math.hypot(l.x,l.z)<Math.hypot(b.x,b.z)?l:b,lanterns[0]);
  for(const p of players){p.camYaw=Math.atan2(-(t.x-p.pos.x),-(t.z-p.pos.z));p.facing=p.camYaw+Math.PI;}
}
const PADL_NIN={jump:'B',attack:'Y',interact:'A',eat:'X',swap:'R',ability:'ZR'};
const keyLabel=(p,a)=>p.usingPad?(p.padNintendo?PADL_NIN[a]:PADL[a]):KB[p.idx].L[a];

// ------------------------------------------------------------ input & WebHID Switch Pro driver
const keys=new Set();
const gameCodes=new Set(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Slash','Quote','Semicolon','Period','Comma','Enter','Tab']);
let started=false,paused=false,victoryShown=false;
addEventListener('keydown',e=>{
  if(gameCodes.has(e.code))e.preventDefault();
  if(e.repeat)return;
  if(!started&&(e.code==='Enter'||e.code==='Space')){startGame();return;}
  if(e.code==='Escape'&&started&&!victoryShown)togglePause();
  keys.add(e.code);
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>keys.clear());

// Native WebHID driver for Nintendo Switch Pro Controllers (wakes 0x30 60Hz dual analog sticks on Windows Chrome/Edge)
const hidPads=[];
const HAT_DIRS=[[0,1],[0.707,0.707],[1,0],[0.707,-0.707],[0,-1],[-0.707,-0.707],[-1,0],[-0.707,0.707]];
function hidOutLen(dev,reportId,fallback){
  for(const col of (dev.collections||[])){
    for(const r of (col.outputReports||[])){
      if(r.reportId===reportId){
        const bits=(r.items||[]).reduce((s,it)=>s+(it.reportSize||0)*(it.reportCount||0),0);
        if(bits>0)return Math.ceil(bits/8);
      }
    }
  }
  return fallback;
}
function hasOutReport(dev,reportId){
  return (dev.collections||[]).some(c=>(c.outputReports||[]).some(r=>r.reportId===reportId));
}
async function sendSwitchSubcmd(hp,subcmd,args=[]){
  const len=Math.max(12,hidOutLen(hp.dev,0x01,48));
  const buf=new Uint8Array(len);
  buf[0]=(hp.pkt++)&0x0f;
  // neutral HD rumble data
  buf[1]=0x00;buf[2]=0x01;buf[3]=0x40;buf[4]=0x40;
  buf[5]=0x00;buf[6]=0x01;buf[7]=0x40;buf[8]=0x40;
  buf[9]=subcmd;
  for(let i=0;i<args.length&&10+i<len;i++)buf[10+i]=args[i];
  try{await hp.dev.sendReport(0x01,buf);}catch(e){}
}
function parseSwitchProReport(hp,reportId,d){
  const bt=hp.buttons;
  const setB=(i,v)=>{bt[i].pressed=!!v;bt[i].value=v?1:0;};
  hp.lastRid=reportId;
  if((reportId===0x30||reportId===0x21||reportId===0x31)&&d.byteLength>=11){
    hp.gotFull=true;
    const bR=d.getUint8(2),bS=d.getUint8(3),bL=d.getUint8(4);
    setB(0,bR&0x04); // B (South -> jump)
    setB(1,bR&0x08); // A (East -> interact)
    setB(2,bR&0x01); // Y (West -> attack)
    setB(3,bR&0x02); // X (North -> eat)
    setB(4,bL&0x40); // L (sprint)
    setB(5,bR&0x40); // R (swap)
    setB(6,bL&0x80); // ZL (sprint)
    setB(7,bR&0x80); // ZR (ability)
    setB(8,bS&0x01); // Minus
    setB(9,bS&0x02); // Plus (pause/map)
    setB(10,bS&0x08); // L3 (sprint)
    setB(11,bS&0x04); // R3
    setB(12,bL&0x02); // D-Up
    setB(13,bL&0x01); // D-Down
    setB(14,bL&0x08); // D-Left
    setB(15,bL&0x04); // D-Right
    const lx=d.getUint8(5)|((d.getUint8(6)&0x0f)<<8);
    const ly=(d.getUint8(6)>>4)|(d.getUint8(7)<<4);
    const rx=d.getUint8(8)|((d.getUint8(9)&0x0f)<<8);
    const ry=(d.getUint8(9)>>4)|(d.getUint8(10)<<4);
    // Ignore bogus all-zero / all-max frames
    const validL=lx>100&&lx<3995&&ly>100&&ly<3995;
    const validR=rx>100&&rx<3995&&ry>100&&ry<3995;
    if(hp.calN<6){
      if(validL&&validR){
        hp.calSum[0]+=lx;hp.calSum[1]+=ly;hp.calSum[2]+=rx;hp.calSum[3]+=ry;hp.calN++;
        hp.cal[0]=hp.calSum[0]/hp.calN;hp.cal[1]=hp.calSum[1]/hp.calN;hp.cal[2]=hp.calSum[2]/hp.calN;hp.cal[3]=hp.calSum[3]/hp.calN;
      }
      hp.axes[0]=0;hp.axes[1]=0;hp.axes[2]=0;hp.axes[3]=0;
      return;
    }
    if(validL){
      const dx=lx-hp.cal[0],dy=ly-hp.cal[1];
      if(Math.abs(dx)>hp.span[0]&&Math.abs(dx)<2050)hp.span[0]=Math.abs(dx);
      if(Math.abs(dy)>hp.span[1]&&Math.abs(dy)<2050)hp.span[1]=Math.abs(dy);
      hp.axes[0]=clamp(dx/hp.span[0],-1,1);
      hp.axes[1]=clamp(-dy/hp.span[1],-1,1); // invert Y to match W3C Gamepad API (-1 = up)
    } else {hp.axes[0]=0;hp.axes[1]=0;}
    if(validR){
      const dx=rx-hp.cal[2],dy=ry-hp.cal[3];
      if(Math.abs(dx)>hp.span[2]&&Math.abs(dx)<2050)hp.span[2]=Math.abs(dx);
      if(Math.abs(dy)>hp.span[3]&&Math.abs(dy)<2050)hp.span[3]=Math.abs(dy);
      hp.axes[2]=clamp(dx/hp.span[2],-1,1);
      hp.axes[3]=clamp(-dy/hp.span[3],-1,1);
    } else {hp.axes[2]=0;hp.axes[3]=0;}
  } else if(reportId===0x3f&&d.byteLength>=11){
    const b0=d.getUint8(0),b1=d.getUint8(1),hat=d.getUint8(2);
    setB(0,b0&0x01);setB(1,b0&0x02);setB(2,b0&0x04);setB(3,b0&0x08);
    setB(4,b0&0x10);setB(5,b0&0x20);setB(6,b0&0x40);setB(7,b0&0x80);
    setB(8,b1&0x01);setB(9,b1&0x02);setB(10,b1&0x04);setB(11,b1&0x08);
    const hd=hat<8?HAT_DIRS[hat]:[0,0];
    setB(12,hd[1]>0.3);setB(13,hd[1]<-0.3);setB(14,hd[0]<-0.3);setB(15,hd[0]>0.3);
    // Only trust 0x3f sticks if populated (not 0 / 65535) and auto-calibrated
    const lxRaw=d.getUint16(3,true),lyRaw=d.getUint16(5,true),rxRaw=d.getUint16(7,true),ryRaw=d.getUint16(9,true);
    if(lxRaw>1000&&lxRaw<64500&&lyRaw>1000&&lyRaw<64500){
      if(!hp.cal3f){hp.cal3f=[lxRaw,lyRaw,rxRaw,ryRaw];hp.axes[0]=0;hp.axes[1]=0;hp.axes[2]=0;hp.axes[3]=0;}
      else{
        hp.axes[0]=clamp((lxRaw-hp.cal3f[0])/22000,-1,1);
        hp.axes[1]=clamp((lyRaw-hp.cal3f[1])/22000,-1,1);
        hp.axes[2]=rxRaw>1000&&rxRaw<64500?clamp((rxRaw-hp.cal3f[2])/22000,-1,1):0;
        hp.axes[3]=ryRaw>1000&&ryRaw<64500?clamp((ryRaw-hp.cal3f[3])/22000,-1,1):0;
      }
    } else {hp.axes[0]=0;hp.axes[1]=0;hp.axes[2]=0;hp.axes[3]=0;}
  }
}
async function attachSwitchPro(dev){
  if(hidPads.some(h=>h.dev===dev))return;
  if(!dev.opened){try{await dev.open();}catch(e){return;}}
  const hp={dev,id:(dev.productName||'Switch Pro Controller')+' (WebHID)',mapping:'standard',connected:true,nintendo:true,
    axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false,value:0})),
    pkt:0,gotFull:false,lastRid:0,calN:0,calSum:[0,0,0,0],cal:[2048,2048,2048,2048],span:[1250,1250,1250,1250]};
  hidPads.push(hp);
  dev.addEventListener('inputreport',ev=>parseSwitchProReport(hp,ev.reportId,ev.data));
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  // USB-C handshake if report 0x80 is present
  if(hasOutReport(dev,0x80)){
    const ulen=hidOutLen(dev,0x80,1);
    const sendU=async cmd=>{const b=new Uint8Array(ulen);b[0]=cmd;try{await dev.sendReport(0x80,b);}catch(e){}};
    await sendU(0x02);await wait(50);await sendU(0x04);await wait(50);
  }
  // Switch to 0x30 Standard Full Mode (wakes both 12-bit analog sticks @ 60Hz) and light Player LED
  await sendSwitchSubcmd(hp,0x03,[0x30]);await wait(60);
  const led=hidPads.length===1?0x01:hidPads.length===2?0x03:0x07;
  await sendSwitchSubcmd(hp,0x30,[led]);
  setTimeout(()=>{if(!hp.gotFull&&hp.dev.opened)sendSwitchSubcmd(hp,0x03,[0x30]);updatePadStatus();},450);
  updatePadStatus();
}
async function connectSwitchPro(){
  if(!navigator.hid){updatePadStatus('WebHID needs Chrome or Edge on desktop.');return;}
  try{
    const devs=await navigator.hid.requestDevice({filters:[{vendorId:0x057e,productId:0x2009},{vendorId:0x057e},{usagePage:0x01,usage:0x05}]});
    for(const d of devs)await attachSwitchPro(d);
    updatePadStatus();
  }catch(e){updatePadStatus();}
}
if(navigator.hid){
  navigator.hid.getDevices().then(devs=>{for(const d of devs)if(d.vendorId===0x057e)attachSwitchPro(d);}).catch(()=>{});
  navigator.hid.addEventListener('disconnect',ev=>{
    const idx=hidPads.findIndex(h=>h.dev===ev.device);
    if(idx>=0){hidPads.splice(idx,1);updatePadStatus();}
  });
}

const prevBtn=[{},{}],hatSeen=new Map();
let padFor=[null,null],prevStart=false,lastPadSig='';
function isNintendoPad(p){return !!(p&&(p.nintendo||/057e|nintendo|pro controller/i.test(p.id||'')));}
function padTag(p){
  if(!p)return '';
  if(p.dev)return p.gotFull?'Switch Pro ✓':'Switch Pro (waking…)';
  if(p.mapping!=='standard'&&isNintendoPad(p))return 'Switch Pro (click Connect Switch Pro!)';
  return isNintendoPad(p)?'Switch Pro':'Gamepad';
}
function updatePadStatus(note){
  const el=document.getElementById('padStatus');if(!el)return;
  if(note){el.textContent=note;return;}
  const n0=padFor[0],n1=padFor[1];
  if(n0&&n1)el.textContent=`P1 Wren: ${padTag(n0)} · P2 Ash: ${padTag(n1)}`;
  else if(n1)el.textContent=`P2 Ash: ${padTag(n1)} · P1 Wren on keyboard`;
  else if(n0)el.textContent=`P1 Wren: ${padTag(n0)}`;
  else el.textContent='';
}
function pollPads(){
  const raw=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(p=>p&&p.connected&&(p.buttons&&p.buttons.length>=4)&&!/imu|motion|sensor/i.test(p.id||''));
  // Skip raw Gamepad API Nintendo entries when WebHID Switch Pro is already active (prevents duplicate slots)
  const gp=hidPads.length?raw.filter(p=>!/057e|nintendo|pro controller|wireless gamepad/i.test(p.id||'')):raw;
  const pads=[...hidPads,...gp];
  padFor=pads.length>=2?[pads[0],pads[1]]:pads.length===1?[null,pads[0]]:[null,null];
  const sig=`${padFor[0]?padFor[0].id+!!padFor[0].gotFull:''}|${padFor[1]?padFor[1].id+!!padFor[1].gotFull:''}`;
  if(sig!==lastPadSig){lastPadSig=sig;updatePadStatus();}
  const st=pads.some(p=>p.buttons[9]&&p.buttons[9].pressed),a=pads.some(p=>p.buttons[0]&&p.buttons[0].pressed);
  if(!started&&a)startGame();
  if(st&&!prevStart&&started&&!victoryShown)togglePause();
  prevStart=st;
}
// Strictly decode Windows Chrome DirectInput POV hat axis: ONLY on an axis observed resting at neutral (>1.2, typically +3.2857),
// and ONLY when matching one of the 8 exact odd-seventh values (-1, -5/7, -3/7, -1/7, +1/7, +3/7, +5/7, +1) — never 0.0!
function decodeHatAxis(padKey,axisIdx,v){
  if(typeof v!=='number'||isNaN(v))return null;
  const k=padKey+':'+axisIdx;
  if(v>1.2){hatSeen.set(k,true);return null;}
  if(!hatSeen.get(k))return null;
  if(Math.abs(v)<0.05||v<-1.05||v>1.05)return null;
  const idx=Math.round((v+1)*3.5);
  if(idx<0||idx>=8)return null;
  const expected=(-7+2*idx)/7;
  return Math.abs(v-expected)<0.035?HAT_DIRS[idx]:null;
}
function readInput(i){
  const k=KB[i],has=c=>keys.has(c);
  let mx=(has(k.right)?1:0)-(has(k.left)?1:0),my=(has(k.up)?1:0)-(has(k.down)?1:0),cam=(has(k.camL)?1:0)-(has(k.camR)?1:0),camV=0;
  let jump=has(k.jump),sprint=has(k.sprint),attack=has(k.attack),interact=has(k.interact),eat=has(k.eat),swap=has(k.swap),ability=has(k.ability);
  const kb=mx||my||cam||jump||sprint||attack||interact||eat||swap||ability;let pu=false;
  const pad=padFor[i];
  if(pad){
    const ax=pad.axes||[],b=n=>!!(pad.buttons[n]&&pad.buttons[n].pressed);
    const dz=(x,y,d=0.16)=>{const m=Math.hypot(x||0,y||0);if(m<d)return [0,0];const s=Math.min(1,(m-d)/(1-d))/m;return [(x||0)*s,(y||0)*s];};
    const [lx,ly]=dz(ax[0],ax[1],0.16);
    const [rx,ry]=dz(ax[2],ax[3],0.16);
    if(lx||ly){mx+=lx;my-=ly;pu=true;}
    if(rx){cam-=rx;pu=true;} if(ry){camV+=ry;pu=true;}
    // D-pad movement (standard buttons 12..15)
    const dpx=(b(15)?1:0)-(b(14)?1:0),dpy=(b(12)?1:0)-(b(13)?1:0);
    if(dpx||dpy){mx+=dpx;my+=dpy;pu=true;}
    // Non-standard DirectInput hat-switch fallback (only activates on axes verified resting >1.2 like +3.2857)
    if(pad.mapping!=='standard'&&!lx&&!ly&&!dpx&&!dpy){
      const pk=(pad.id||'')+'#'+(pad.index??i);
      const hat=decodeHatAxis(pk,4,ax[4])||decodeHatAxis(pk,9,ax[9]);
      if(hat){mx+=hat[0];my+=hat[1];pu=true;}
    }
    if(b(0)){jump=true;pu=true;} if(b(2)){attack=true;pu=true;} if(b(1)){interact=true;pu=true;} if(b(3)){eat=true;pu=true;}
    if(b(5)){swap=true;pu=true;} if(b(7)){ability=true;pu=true;}
    if(b(4)||b(6)||b(10)){sprint=true;pu=true;}
    if(pu)players[i].padNintendo=isNintendoPad(pad);
  }
  const pv=prevBtn[i];
  const inp={mx:clamp(mx,-1,1),my:clamp(my,-1,1),cam:clamp(cam,-1,1),camV,sprint,jumpHeld:jump,interactHeld:interact,attackHeld:attack,
    jumpPressed:jump&&!pv.j,attackPressed:attack&&!pv.a,interactPressed:interact&&!pv.i,eatPressed:eat&&!pv.e,swapPressed:swap&&!pv.s,abilityPressed:ability&&!pv.ab};
  pv.j=jump;pv.a=attack;pv.i=interact;pv.e=eat;pv.s=swap;pv.ab=ability;
  if(pu)players[i].usingPad=true;else if(kb)players[i].usingPad=false;
  return inp;
}

// ------------------------------------------------------------ healing wisps & sibling abilities
const healWisps=[];
function spawnHealWisp(from,to,healAmt){
  const m=new THREE.Mesh(new THREE.OctahedronGeometry(0.24,1),MG(0x88ffb8));
  m.position.set(from.pos.x,from.pos.y+1.4,from.pos.z);
  scene.add(m);
  healWisps.push({m,to,healAmt,t:0,dur:0.85,sx:from.pos.x,sy:from.pos.y+1.4,sz:from.pos.z});
}
function updateWisps(dt){
  for(let i=healWisps.length-1;i>=0;i--){
    const w=healWisps[i];w.t+=dt;const k=clamp(w.t/w.dur,0,1);
    const tx=w.to.pos.x,ty=w.to.pos.y+1.2,tz=w.to.pos.z;
    w.m.position.set(lerp(w.sx,tx,k),lerp(w.sy,ty,k)+Math.sin(k*Math.PI)*2.4,lerp(w.sz,tz,k));
    w.m.rotation.y+=dt*8;
    if(rand()<dt*22)burst(w.m.position.x,w.m.position.y,w.m.position.z,0x9effc8,1,1.4,0.35,1);
    if(k>=1){
      if(!w.to.downed){
        const before=w.to.hp;w.to.hp=Math.min(w.to.maxHp,w.to.hp+w.healAmt);
        w.to.stamina=Math.min(w.to.maxStamina,w.to.stamina+35);w.to.exhausted=false;w.to.chillT=0;
        burst(tx,ty,tz,0x88ffb8,16,4.5,0.7,2);
        toast(w.to,`🌿 Ash's Mending Wisp reached you! +${(w.to.hp-before)/2} ♥`,2.2);
      }
      scene.remove(w.m);healWisps.splice(i,1);
    }
  }
}
function castAbility(p){
  const o=players[1-p.idx];
  p.abilityCd=p.abilityMaxCd;p.castT=0.55;
  if(p.role==='mage'){
    // Wren: Arcane Nova — radiant starlight shockwave that damages, slows & marks foes for Ash
    const w=p.weapons[p.wi],W=WEAPONS[w.id],dmg=4+W.tier+w.lvl;
    const rad=7.8;
    p.invuln=Math.max(p.invuln,1.1);
    spawnGroundRing(p.pos.x,p.pos.y,p.pos.z,0.6,rad,0x7ff6ff,0.55,0.8);
    spawnGroundRing(p.pos.x,p.pos.y+0.3,p.pos.z,0.4,rad*0.75,0xffe08a,0.42,0.65);
    burst(p.pos.x,p.pos.y+1.2,p.pos.z,0x8ff6ff,26,8.5,0.75,4);
    burst(p.pos.x,p.pos.y+1.2,p.pos.z,0xffe08a,12,6.5,0.6,3);
    let hits=0;
    for(const e of enemies){
      if(!e.alive||!e.near)continue;
      const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz);
      if(d<rad+e.radius&&Math.abs(e.pos.y-p.pos.y)<4){
        hits++;e.slowT=Math.max(e.slowT,3.5);
        damageEnemy(e,dmg,p,{dx,dz,kb:18,elem:'frost'});
      }
    }
    toast(p,hits?`✦ Arcane Nova struck ${hits} foe${hits>1?'s':''}!`:'✦ Arcane Nova!',1.6);
  } else {
    // Ash: Mending Breeze — ranger's woodland healing magic for himself & his sister Wren
    p.hasteT=3.5;
    const before=p.hp;p.hp=Math.min(p.maxHp,p.hp+2);
    p.stamina=Math.min(p.maxStamina,p.stamina+40);p.exhausted=false;p.chillT=0;
    spawnGroundRing(p.pos.x,p.pos.y,p.pos.z,0.5,5.8,0x7dffb0,0.6,0.75);
    burst(p.pos.x,p.pos.y+1.1,p.pos.z,0x88ffb8,20,4.5,0.8,2);
    burst(p.pos.x,p.pos.y+1.2,p.pos.z,0xffe08a,10,3.5,0.7,1);
    const od=Math.hypot(o.pos.x-p.pos.x,o.pos.z-p.pos.z);
    if(o.downed&&od<12){
      o.reviveProg+=0.85;
      burst(o.pos.x,o.pos.y+0.8,o.pos.z,0x88ffb8,14,4,0.7,2);
      if(o.reviveProg>=1.35)revive(o,p);
      else toastAll(`🌿 Ash's Mending Breeze steadied ${o.name}!`,2.2);
    } else if(!o.downed&&od<12){
      const ob=o.hp;o.hp=Math.min(o.maxHp,o.hp+3);
      o.stamina=Math.min(o.maxStamina,o.stamina+45);o.exhausted=false;o.chillT=0;
      burst(o.pos.x,o.pos.y+1.2,o.pos.z,0x88ffb8,18,4.5,0.75,2);
      const ph=p.hp-before,oh=o.hp-ob;
      toast(p,`🌿 Mending Breeze!${ph?` +${ph/2} ♥`:''}${oh?` · Wren +${oh/2} ♥`:' · refreshed Wren'}`,2.2);
      toast(o,oh?`🌿 Ash's Mending Breeze healed you! +${oh/2} ♥`:`🌿 Ash's Mending Breeze refreshed your stamina!`,2.2);
    } else if(!o.downed&&od<30){
      spawnHealWisp(p,o,2);
      const ph=p.hp-before;
      toast(p,`🌿 Mending Breeze!${ph?` +${ph/2} ♥`:''} · sent healing wisp to Wren`,2.2);
    } else {
      const ph=p.hp-before;
      toast(p,`🌿 Mending Breeze!${ph?` +${ph/2} ♥`:''} · +stamina`,1.8);
    }
  }
}

// ------------------------------------------------------------ actions
const F=new THREE.Vector3(),R=new THREE.Vector3(),D=new THREE.Vector3();
function damagePlayer(p,dmg,sx,sz){
  if(p.invuln>0||p.downed)return;
  p.hp=Math.max(0,p.hp-dmg);p.invuln=1.0;p.hurtFlash=0.4;
  if(sx!==undefined){const dx=p.pos.x-sx,dz=p.pos.z-sz,d=Math.hypot(dx,dz)||1;if(p.state!=='swim'){p.vel.set(dx/d*8,5.5,dz/d*8);p.onGround=false;p.pos.y+=0.05;}}
  p.glide=false;
  burst(p.pos.x,p.pos.y+1.2,p.pos.z,0xff5a5a,8,4,0.5);
  const o=players[1-p.idx];
  if(p.hp>0&&p.hp<=2&&!o.downed&&o.bondCallT<=0){
    o.bondCallT=14;
    if(p.idx===0)toast(o,`Ash: “Wren’s hurt! Get close and press <b>${keyLabel(o,'ability')}</b> for Mending Breeze!”`,3.4);
    else toast(o,`Wren: “Ash, watch out! Fall back behind my Arcane Nova (<b>${keyLabel(o,'ability')}</b>)!”`,3.4);
  }
  if(p.hp<=0)downPlayer(p);
}
function downPlayer(p){
  if(p.mount){p.mount.rider=null;p.mount=null;}
  p.downed=true;p.glide=false;p.vel.set(0,0,0);p.reviveProg=0;
  const o=players[1-p.idx];
  if(!o.downed){
    const call=p.idx===0?`Wren is down! “Hold on, sis — I’m coming!”`:`Ash is down! “Don’t you dare fall on me, brother!”`;
    toast(o,`${call}<br><span style="font-size:14px">Stand close and hold <b>${keyLabel(o,'interact')}</b> to revive them.</span>`,4.5);
    toast(p,`${o.name} is coming for you…`,2.5);
  }
}
function revive(p,by){p.downed=false;p.hp=Math.min(p.maxHp,6);p.invuln=2.2;p.reviveProg=0;p.stamina=p.maxStamina;p.exhausted=false;
  burst(p.pos.x,p.pos.y+1,p.pos.z,0xffe08a,20,5,0.9);burst(p.pos.x,p.pos.y+1.1,p.pos.z,0x8ff6ff,10,4,0.8);
  toast(p,p.idx===0?`Ash pulled you up! “Got you, sis.”`:`Wren pulled you up! “I’ve got you, Ash.”`,2.6);
  toast(by,`You revived ${p.name}! “Never walk in the dark alone.”`,2.6);}
function eat(p){
  if(p.hp>=p.maxHp){toast(p,'Already at full health');return;}
  const miss=p.maxHp-p.hp,opts=[];
  p.inv.meals.forEach((v,i)=>opts.push({heal:v,meal:i}));
  for(const t of [...FOODS,'potion'])if(p.inv[t]>0)opts.push({heal:ITEM[t].heal,type:t});
  if(!opts.length){toast(p,p.role==='ranger'?`Nothing to eat. Use <b>${keyLabel(p,'ability')}</b> Mending Breeze or gather food.`:'Nothing to eat. Gather food, cook meals, or ask Ash for Mending Breeze!');return;}
  const fit=opts.filter(o=>o.heal<=miss);
  const pk=fit.length?fit.reduce((a,b)=>b.heal>a.heal?b:a):opts.reduce((a,b)=>b.heal<a.heal?b:a);
  if(pk.meal!==undefined)p.inv.meals.splice(pk.meal,1);else p.inv[pk.type]--;
  const before=p.hp;p.hp=Math.min(p.maxHp,p.hp+pk.heal);
  burst(p.pos.x,p.pos.y+1.4,p.pos.z,0x7dff9a,10,3,0.7);
  toast(p,`${pk.meal!==undefined?'🍲 Meal':ITEM[pk.type].icon+' '+ITEM[pk.type].label} · +${(p.hp-before)/2} ♥`,1.6);
}
const COOKABLE=['meat','apple','mushroom','berry','cactus','honey'];
function cook(p,fire){
  const list=[];for(const t of COOKABLE)for(let i=0;i<p.inv[t];i++)list.push(ITEM[t].heal);
  if(!list.length){toast(p,'Nothing to cook. Gather food first.');return;}
  list.sort((a,b)=>b-a);
  let n=0;for(let i=0;i<list.length;i+=3){const sum=list.slice(i,i+3).reduce((a,b)=>a+b,0);p.inv.meals.push(Math.min(24,Math.ceil(sum*1.5)));n++;}
  for(const t of COOKABLE)p.inv[t]=0;stats.meals+=n;
  burst(fire.x,fire.y+1,fire.z,0xffc46b,20,4,1);
  toast(p,`Cooked ${n} meal${n>1?'s':''}! Eat with <b>${keyLabel(p,'eat')}</b>`);
}
function lightLantern(L){
  L.lit=true;L.crystalMat.color.setHex(0xffe08a);L.crystalMat.emissive.setHex(0xb07a10);
  L.beamMat.color.setHex(COL_GOLD);L.beamMat.opacity=0.32;
  for(const pl of L.plates)pl.glowMat.color.setHex(COL_GOLD);
  burst(L.x,L.y+5.4,L.z,COL_GOLD,40,9,1.4);
  for(const p of players){p.maxHp=Math.min(MAX_HP,p.maxHp+2);p.hp=p.maxHp;p.maxStamina=Math.min(MAX_STAM,p.maxStamina+20);p.stamina=p.maxStamina;p.exhausted=false;p.abilityCd=0;}
  L.fire.found=true;
  const lit=lanterns.filter(l=>l.lit).length;
  const mem=(S_DEF().mem&&S_DEF().mem[lit-1])||'';
  if(mem&&!unlockedMemories.some(m=>m.name===L.name))unlockedMemories.push({name:`${S_DEF().icon} ${L.name}`,text:mem});
  toastAll(`✦ ${L.name} lit! ✦<br><span style="font-size:15px">+1 heart · more stamina · ${lit}/${lanterns.length} ${S_DEF().name} Beacons</span>${mem?`<br><span style="font-size:13.5px;color:#ffe9b8;font-weight:400">${mem}</span>`:''}`,6.5);
  if(lit===lanterns.length)setTimeout(startStageChallenge,1800);
}
function takeItems(type,n,a,b){const fa=Math.min(n,a.inv[type]);a.inv[type]-=fa;n-=fa;if(n>0&&b)b.inv[type]-=Math.min(n,b.inv[type]);}
function lightFire(c,p,o,shared){
  takeItems('wood',FIRE_WOOD,p,shared?o:null);takeItems('flint',FIRE_FLINT,p,shared?o:null);
  c.lit=true;c.found=true;c.f1.visible=c.f2.visible=true;checkpoint={x:c.x,z:c.z,name:c.name};
  burst(c.x,c.y+0.6,c.z,0xffb347,24,5,1);burst(c.x,c.y+0.6,c.z,0xfff1a8,10,3,0.6);
  toastAll(`🔥 ${p.name} lit a campfire!<br><span style="font-size:15px">New save point · cook here · travel between lit fires</span>`,3.5);
}
function travelTargets(c){return campfires.filter(f=>f.lit&&f!==c);}
function travel(p,dest){
  const o=players[1-p.idx],bring=Math.hypot(o.pos.x-p.pos.x,o.pos.z-p.pos.z)<12||o.downed;
  const group=bring?players:[p];
  fadeEl.textContent='';fadeEl.style.opacity=0.85;setTimeout(()=>fadeEl.style.opacity=0,350);
  group.forEach((q,i)=>{if(q.mount){q.mount.rider=null;q.mount=null;}
    const x=dest.x+(i?1.8:-1.8)+(group.length===1?1.8:0),z=dest.z+1.8;q.pos.set(x,heightAt(x,z),z);q.vel.set(0,0,0);q.onGround=true;q.glide=false;q.lastSafe.copy(q.pos);q.invuln=1.5;
    if(q.downed){q.downed=false;q.hp=Math.max(q.hp,2);}});
  checkpoint={x:dest.x,z:dest.z,name:dest.name};
  group.forEach(q=>toast(q,`Travelled to ${dest.name}`,2));
}

// ------------------------------------------------------------ player update
let checkpoint={x:spawnPt.x,z:spawnPt.z,name:'Base Camp'};
function updatePlayer(p,inp,dt){
  const o=players[1-p.idx];
  const od=Math.hypot(o.pos.x-p.pos.x,o.pos.z-p.pos.z);
  p.bonded=!p.downed&&!o.downed&&od<18;
  p.invuln=Math.max(0,p.invuln-dt);p.attackCd=Math.max(0,p.attackCd-dt);p.hurtFlash=Math.max(0,p.hurtFlash-dt);p.hintT=Math.max(0,p.hintT-dt);
  p.chillT=Math.max(0,p.chillT-dt);p.tonicT=Math.max(0,p.tonicT-dt);p.lavaT=Math.max(0,p.lavaT-dt);p.castT=Math.max(0,p.castT-dt);
  p.hasteT=Math.max(0,p.hasteT-dt);p.bondCallT=Math.max(0,p.bondCallT-dt);p.portalCd=Math.max(0,p.portalCd-dt);
  p.abilityCd=Math.max(0,p.abilityCd-dt*(p.bonded?1.4:1));
  p.swapUsed=false;
  p.camYaw+=inp.cam*2.4*dt;p.camPitch=clamp(p.camPitch+inp.camV*1.4*dt,0.05,1.1);
  if(p.downed){
    const g=heightAt(p.pos.x,p.pos.z);p.pos.y=Math.max(g,Math.min(p.pos.y,WATER-0.7>g?WATER-0.4:g));if(WATER-g>1.1)p.pos.y=WATER-0.4;
    p.state='downed';p.prompt='';return;
  }
  F.set(-Math.sin(p.camYaw),0,-Math.cos(p.camYaw));R.set(Math.cos(p.camYaw),0,-Math.sin(p.camYaw));
  D.set(0,0,0).addScaledVector(F,inp.my).addScaledVector(R,inp.mx);
  let mag=Math.min(1,D.length());if(mag>0.08)D.normalize();else{D.set(0,0,0);mag=0;}
  const canStam=!p.exhausted&&p.stamina>0,slow=(p.chillT>0?0.6:1)*(p.hasteT>0?1.18:1);
  let drain=0,state;

  // --- Mounted vehicle / horse / hovercar movement! ---
  if(p.mount){
    const mt=p.mount;
    state='mount';p.glide=false;p.onGround=true;
    const boost=inp.sprint?1.32:1.0,sp=mt.speed*boost*slow;
    const k=1-Math.exp(-7*dt);
    mt.vel.x=lerp(mt.vel.x,D.x*sp*mag,k);mt.vel.z=lerp(mt.vel.z,D.z*sp*mag,k);
    const nx=clamp(mt.pos.x+mt.vel.x*dt,-HALF+18,HALF-18),nz=clamp(mt.pos.z+mt.vel.z*dt,-HALF+18,HALF-18);
    const ng=heightAt(nx,nz);
    if(mt.hover||ng>WATER+0.1){mt.pos.x=nx;mt.pos.z=nz;}
    else{mt.vel.x*=-0.3;mt.vel.z*=-0.3;}
    if(!mt.hover)pushOut(mt.pos,mt.kind==='horse'?0.9:1.5);
    const curG=heightAt(mt.pos.x,mt.pos.z);
    if(mt.hover){
      mt.hoverAlt=mt.hoverAlt||1.2;
      if(inp.jumpHeld)mt.hoverAlt=Math.min(16,mt.hoverAlt+14*dt);
      else mt.hoverAlt=Math.max(1.2,mt.hoverAlt-7*dt);
      const tgtY=Math.max(curG,WATER+0.4)+mt.hoverAlt;
      mt.pos.y=lerp(mt.pos.y,tgtY,1-Math.exp(-8*dt));
      if(mag>0.2&&rand()<dt*16)burst(mt.pos.x-Math.sin(mt.facing)*2,mt.pos.y+0.3,mt.pos.z-Math.cos(mt.facing)*2,0x4ff6ff,1,2,0.35,0);
    } else if(mt.kind==='horse'){
      if(mt.vel.y>0||mt.pos.y>curG+0.05){mt.vel.y-=GRAV*dt;mt.pos.y+=mt.vel.y*dt;if(mt.pos.y<=curG){mt.pos.y=curG;mt.vel.y=0;}}
      else{mt.pos.y=curG;if(inp.jumpPressed)mt.vel.y=11.5;}
    } else {
      mt.pos.y=curG;
    }
    const hv=Math.hypot(mt.vel.x,mt.vel.z);
    if(hv>0.8)mt.facing+=angleDiff(mt.facing,Math.atan2(mt.vel.x,mt.vel.z))*Math.min(1,9*dt);
    mt.g.visible=true;mt.sh.visible=true;
    mt.g.position.copy(mt.pos);mt.g.rotation.y=mt.facing;
    if(mt.kind==='horse'){
      mt.stepPh=(mt.stepPh||0)+dt*hv*0.95;
      const s=Math.sin(mt.stepPh),mv=clamp(hv/6,0,1);
      mt.legs.forEach((lg,i)=>{const ph=i<2?s:-s;lg.hip.rotation.x=ph*0.65*mv;lg.knee.rotation.x=Math.max(0,-ph)*0.6*mv;});
      mt.neck.rotation.x=Math.sin(mt.stepPh)*0.12*mv;
    } else if(mt.wheels){for(const w of mt.wheels)w.rotation.x+=dt*hv*1.4;}
    updateShadow(mt.sh,mt.pos.x,mt.pos.y,mt.pos.z,mt.kind==='horse'?0.95:1.65,false);
    const seatY=Number.isFinite(mt.seatY)?mt.seatY:(mt.kind==='horse'?1.5:1.02);
    const mLabel=mt.label||mt.name||'Vehicle';
    p.pos.set(mt.pos.x,mt.pos.y+seatY-0.68,mt.pos.z);
    p.vel.set(mt.vel.x,0,mt.vel.z);
    p.facing=mt.facing;
    if(Math.abs(inp.cam)<0.01&&mag>0.1&&inp.my>-0.3)p.camYaw+=angleDiff(p.camYaw,p.facing+Math.PI)*Math.min(1,1.3*dt*mag);
    p.state=state;
    p.stamina=Math.min(p.maxStamina,p.stamina+45*dt);
    // Allow attacking, abilities, swapping, eating, and dismounting while mounted!
    const W=WEAPONS[p.weapons[p.wi].id];
    if(inp.abilityPressed){if(p.abilityCd<=0)castAbility(p);else toast(p,`${p.abilityName} recharging (${p.abilityCd.toFixed(1)}s)`,1.0);}
    if(inp.attackPressed&&p.attackCd<=0){p.attackDur=0.3;p.attackT=p.attackDur;p.attackCd=W.cd;p.hitDone=false;p.attackCombo=(p.attackCombo+1)%2;}
    if(p.attackT>0){p.attackT-=dt;if(!p.hitDone&&p.attackT<p.attackDur*0.55){p.hitDone=true;doHit(p);}}
    if(inp.swapPressed&&p.weapons.length>1){p.wi=(p.wi+1)%p.weapons.length;equip(p);const w=p.weapons[p.wi];toast(p,`Equipped ${wName(w.id,w.lvl)}`,1.4);}
    if(inp.eatPressed)eat(p);
    p.prompt=`<b>${keyLabel(p,'interact')}</b> Dismount ${mLabel}${mt.hover?` · hold <b>${keyLabel(p,'jump')}</b> to fly higher`:''}`;
    if(inp.interactPressed){
      const sx=mt.pos.x+Math.cos(mt.facing)*2.4,sz=mt.pos.z-Math.sin(mt.facing)*2.4;
      p.pos.set(sx,Math.max(heightAt(sx,sz),WATER),sz);p.vel.set(0,0,0);p.onGround=true;
      if(mt.hover){mt.hoverAlt=1.2;mt.pos.y=Math.max(heightAt(mt.pos.x,mt.pos.z),WATER+0.4)+1.2;}
      mt.vel.set(0,0,0);mt.rider=null;p.mount=null;toast(p,`Dismounted ${mLabel}`,1.2);
    }
    return;
  }

  const g=heightAt(p.pos.x,p.pos.z);
  const ox=p.pos.x,oz=p.pos.z;
  if(WATER-g>1.1&&p.pos.y<=WATER-0.65){
    state='swim';p.glide=false;p.onGround=false;p.pos.y=WATER-0.7;p.vel.y=0;
    const fast=inp.sprint&&canStam&&mag>0.1,sp=(fast?5.6:3.2)*slow;drain=fast?16:4;
    p.vel.x=D.x*sp*mag;p.vel.z=D.z*sp*mag;
    p.pos.x+=p.vel.x*dt;p.pos.z+=p.vel.z*dt;pushOut(p.pos,0.45);
    const ng=heightAt(p.pos.x,p.pos.z);if(WATER-ng<=1.1){p.pos.y=Math.max(ng,p.pos.y);p.onGround=true;}
  } else if(p.onGround){
    const gr=gradAt(p.pos.x,p.pos.z),sl=Math.hypot(gr.x,gr.z);
    if(sl>1.0){
      const ux=gr.x/sl,uz=gr.z/sl;
      if(canStam){
        state='climb';const hs=3.3*mag/Math.sqrt(1+sl*sl)*slow;
        p.vel.x=D.x*hs;p.vel.z=D.z*hs;drain=mag>0.1?13:4;
        p.facing+=angleDiff(p.facing,Math.atan2(ux,uz))*Math.min(1,12*dt);
        if(inp.jumpPressed&&p.stamina>12){p.stamina-=18;p.vel.set(ux*2,9,uz*2);p.onGround=false;}
      } else {state='slide';p.vel.x=-ux*7;p.vel.z=-uz*7;}
    } else {
      state='ground';
      const sprinting=inp.sprint&&canStam&&mag>0.1;
      const sprintSpd=p.role==='ranger'?13.2:11.8;
      let sp=(sprinting?sprintSpd:(p.exhausted?4.2:7.6))*slow;if(g<WATER)sp*=0.7;if(sprinting)drain=16;
      const k=1-Math.exp(-14*dt);p.vel.x=lerp(p.vel.x,D.x*sp*mag,k);p.vel.z=lerp(p.vel.z,D.z*sp*mag,k);
      if(inp.jumpPressed){p.vel.y=10.5;p.onGround=false;}
      if(g>WATER+0.3&&!lavaAt(p.pos.x,p.pos.z))p.lastSafe.copy(p.pos);
    }
    p.pos.x+=p.vel.x*dt;p.pos.z+=p.vel.z*dt;pushOut(p.pos,0.45);
    if(p.onGround){
      const ng=heightAt(p.pos.x,p.pos.z),moved=Math.hypot(p.pos.x-ox,p.pos.z-oz);
      if(state==='ground'&&p.pos.y-ng>0.5+moved*1.6){p.onGround=false;p.vel.y=0;}
      else p.pos.y=ng;
    } else p.pos.y+=p.vel.y*dt;
  } else {
    p.vel.y-=GRAV*dt;
    if(inp.jumpPressed){if(p.glide)p.glide=false;else if(canStam&&p.vel.y<5)p.glide=true;}
    if(p.glide&&!canStam)p.glide=false;
    if(p.glide){
      state='glide';drain=p.role==='mage'?5.2:7;
      const tx=mag>0.1?D.x:Math.sin(p.facing),tz=mag>0.1?D.z:Math.cos(p.facing),gs=(p.role==='mage'?17.5:16.0)*Math.max(mag,0.68),k=1-Math.exp(-4.2*dt);
      p.vel.x=lerp(p.vel.x,tx*gs,k);p.vel.z=lerp(p.vel.z,tz*gs,k);
      if(p.vel.y<-2.2)p.vel.y=lerp(p.vel.y,-2.2,1-Math.exp(-7*dt));
    } else {
      state='air';const sp=7.5,k=1-Math.exp(-3*dt);
      if(mag>0.05){p.vel.x=lerp(p.vel.x,D.x*sp*mag,k);p.vel.z=lerp(p.vel.z,D.z*sp*mag,k);}
    }
    p.pos.x+=p.vel.x*dt;p.pos.z+=p.vel.z*dt;pushOut(p.pos,0.45);p.pos.y+=p.vel.y*dt;
    const ng=heightAt(p.pos.x,p.pos.z);
    if(WATER-ng>1.1&&p.pos.y<=WATER-0.65){p.pos.y=WATER-0.7;p.vel.y=0;p.glide=false;burst(p.pos.x,WATER+0.2,p.pos.z,0xcfefff,10,4,0.5);spawnGroundRing(p.pos.x,WATER+0.02,p.pos.z,0.3,1.8,0xdff6ff,0.55,0.55);}
    else if(p.pos.y<=ng){
      const imp=Math.abs(p.vel.y);
      if(!p.glide&&p.vel.y<-21){const dmg=Math.ceil((-p.vel.y-21)/4);damagePlayer(p,dmg);if(!p.downed)toast(p,'Ouch! Use your glider for big drops.',1.8);}
      if(imp>5){p.landSquash=clamp((imp-4)/18,0.18,0.85);stepDust(p.pos.x,ng,p.pos.z,p.biome,Math.min(8,Math.ceil(imp/3)),2.8);}
      p.pos.y=ng;p.vel.y=0;p.onGround=true;p.glide=false;
    }
  }
  p.state=state;
  // lava
  if(p.onGround&&state!=='swim'&&p.lavaT<=0&&lavaAt(p.pos.x,p.pos.z)){p.lavaT=0.9;p.invuln=0;damagePlayer(p,2);burst(p.pos.x,p.pos.y+0.3,p.pos.z,0xff7a22,10,4,0.5);if(!p.downed&&p.hintT<=0){p.hintT=5;toast(p,'🔥 Lava! Get off it!',1.6);}}
  // stamina
  if(p.tonicT>0)drain*=0.35;
  if(drain>0){p.stamina-=drain*dt;p.regenDelay=0.6;
    if(p.stamina<=0){
      if(p.inv.tonic>0){p.inv.tonic--;p.stamina=p.maxStamina;p.tonicT=25;toast(p,'⚡ You drank a stamina tonic!',2);burst(p.pos.x,p.pos.y+1.2,p.pos.z,0xffe14d,12,3,0.6);}
      else{p.stamina=0;p.exhausted=true;p.glide=false;
      if(state==='swim'){p.hp=Math.max(0,p.hp-2);p.pos.copy(p.lastSafe);p.vel.set(0,0,0);p.onGround=true;p.stamina=p.maxStamina;p.exhausted=false;
        toast(p,'You ran out of stamina and washed ashore. −1 ♥');if(p.hp<=0)downPlayer(p);}}
    }
  } else if(state==='ground'){p.regenDelay-=dt;if(p.regenDelay<=0){p.stamina=Math.min(p.maxStamina,p.stamina+(p.bonded?58:46)*dt);if(p.stamina>=p.maxStamina)p.exhausted=false;}}
  // facing
  const hv=Math.hypot(p.vel.x,p.vel.z);
  if(state!=='climb'&&state!=='slide'&&hv>0.6)p.facing+=angleDiff(p.facing,Math.atan2(p.vel.x,p.vel.z))*Math.min(1,12*dt);
  if(Math.abs(inp.cam)<0.01&&mag>0.1&&inp.my>-0.3&&state!=='climb')p.camYaw+=angleDiff(p.camYaw,p.facing+Math.PI)*Math.min(1,0.9*dt*mag);
  // signature class ability
  if(inp.abilityPressed&&state!=='swim'&&state!=='climb'&&state!=='slide'){
    if(p.abilityCd<=0)castAbility(p);
    else toast(p,`${p.abilityName} recharging (${p.abilityCd.toFixed(1)}s)`,1.0);
  }
  // attack
  const W=WEAPONS[p.weapons[p.wi].id];
  if(inp.attackPressed&&p.attackCd<=0&&state!=='swim'&&state!=='climb'&&state!=='slide'){
    p.attackDur=W.kind==='hammer'||W.kind==='great'?0.46:W.kind==='dagger'||W.kind==='gun'?0.2:0.32;
    p.attackT=p.attackDur;p.attackCd=W.cd;p.hitDone=false;p.attackCombo=(p.attackCombo+1)%2;}
  if(p.attackT>0){p.attackT-=dt;if(!p.hitDone&&p.attackT<p.attackDur*0.55){p.hitDone=true;doHit(p);}}
  // pickups
  for(const it of pickups){if(it.taken||!it.near)continue;const dx=it.x-p.pos.x,dz=it.z-p.pos.z;
    if(dx*dx+dz*dz<2.6&&Math.abs(it.y-p.pos.y)<2){it.taken=true;it.m.visible=false;
      p.inv[it.type]=(p.inv[it.type]||0)+1;
      if(it.quest){questEvent('fetch',it.quest);toast(p,`🏺 You found the relic! Bring it back.`,2.6);}
      else toast(p,`+1 ${ITEM[it.type].icon} ${ITEM[it.type].label}`,1.2);
      burst(it.x,it.y+0.5,it.z,0xfff2a8,6,3,0.4);
      if(!it.respawn)removePickup(it);
      break;}}
  // interaction prompts
  let prompt='';p.reviving=false;
  if(o.downed&&od<2.8){
    if(inp.interactHeld){p.reviving=true;o.reviveProg+=dt;if(rand()<dt*8)burst(o.pos.x,o.pos.y+0.7,o.pos.z,0xffe08a,2,2.5,0.45,2);if(o.reviveProg>=1.35)revive(o,p);}
    else o.reviveProg=Math.max(0,o.reviveProg-dt);
    prompt=`Hold <b>${keyLabel(p,'interact')}</b> to revive ${o.name}<span class="bar"><i style="width:${Math.round(o.reviveProg/1.35*100)}%"></i></span>`;
  } else {
    const npc=npcs.find(n=>Math.hypot(n.x-p.pos.x,n.z-p.pos.z)<3);
    const chest=!npc&&chests.find(c=>!c.opened&&Math.abs(c.x-p.pos.x)<2.4&&Math.abs(c.z-p.pos.z)<2.4&&Math.hypot(c.x-p.pos.x,c.z-p.pos.z)<2.4);
    const mt=!npc&&!chest&&mounts.find(m=>!m.rider&&Math.hypot(m.pos.x-p.pos.x,m.pos.z-p.pos.z)<3.8);
    if(npc)prompt=npcPrompt(p,npc,inp);
    else if(chest){prompt=`<b>${keyLabel(p,'interact')}</b> Open chest`;if(inp.interactPressed)openChest(p,chest);}
    else if(mt){
      const verb=mt.kind==='horse'?'🐎 Ride':mt.kind==='hovercar'?'🛸 Pilot':'🚗 Drive';
      const mLabel=mt.label||mt.name||'Vehicle';
      prompt=`<b>${keyLabel(p,'interact')}</b> ${verb} ${mLabel}`;
      if(inp.interactPressed){p.mount=mt;mt.rider=p;p.glide=false;toast(p,`${verb} ${mLabel}!`,1.8);}
    }
    else for(const c of campfires){if(Math.abs(c.x-p.pos.x)>8||Math.abs(c.z-p.pos.z)>8)continue;const d=Math.hypot(c.x-p.pos.x,c.z-p.pos.z);
      if(d<7&&!c.found){c.found=true;if(!c.lit)toast(p,`An unlit campfire. Light it with ${FIRE_WOOD} 🪵 wood and ${FIRE_FLINT} 🪨 flint to make it your save point.`,3.4);}
      if(d<3){
        const key=keyLabel(p,'interact');
        if(!c.lit){
          const shared=od<6&&!o.downed,w=p.inv.wood+(shared?o.inv.wood:0),f=p.inv.flint+(shared?o.inv.flint:0),ok=w>=FIRE_WOOD&&f>=FIRE_FLINT;
          prompt=ok?`<b>${key}</b> Light campfire (${FIRE_WOOD} 🪵 + ${FIRE_FLINT} 🪨)`:`Unlit campfire · 🪵 ${Math.min(w,FIRE_WOOD)}/${FIRE_WOOD} · 🪨 ${Math.min(f,FIRE_FLINT)}/${FIRE_FLINT}`;
          if(inp.interactPressed){if(ok)lightFire(c,p,o,shared);else toast(p,'Not enough to light it. Gather wood from trees and flint near rocks.',3.2);}
        } else {
          const n=COOKABLE.reduce((s,t)=>s+p.inv[t],0),dests=travelTargets(c);
          prompt=n?`<b>${key}</b> Cook ${n} ingredient${n>1?'s':''}`:`🔥 ${c.name} · save point`;
          if(dests.length){const dest=dests[p.travelIdx%dests.length];prompt+=`<br><span style="font-size:13px"><b>${keyLabel(p,'swap')}</b> Travel → ${dest.name} (${p.travelIdx%dests.length+1}/${dests.length}) · hold <b>${keyLabel(p,'interact')}</b>+<b>${keyLabel(p,'swap')}</b> to go</span>`;
            if(inp.swapPressed){p.swapUsed=true;if(inp.interactHeld)travel(p,dest);else p.travelIdx++;}}
          if(inp.interactPressed){if(n)cook(p,c);checkpoint={x:c.x,z:c.z,name:c.name};if(!n)toast(p,'Save point set.',1.2);}
        }
        break;}}
  }
  if(inp.swapPressed&&!p.swapUsed&&p.weapons.length>1){p.wi=(p.wi+1)%p.weapons.length;equip(p);const w=p.weapons[p.wi];toast(p,`Equipped ${wName(w.id,w.lvl)}`,1.4);}
  if(inp.eatPressed)eat(p);
  p.prompt=prompt;
}
function tryChopTree(p,W){
  let best=null,bd=1e9;
  for(const t of treeList){const dx=t.x-p.pos.x,dz=t.z-p.pos.z;if(Math.abs(dx)>3||Math.abs(dz)>3||Math.abs(t.y-p.pos.y)>2.5)continue;
    const d=Math.hypot(dx,dz);if(d<1.4+0.45*t.s&&d<bd&&(d<0.8||Math.abs(angleDiff(p.facing,Math.atan2(dx,dz)))<1.3)){bd=d;best=t;}}
  if(!best)return false;
  burst(best.x,best.y+1.1,best.z,best.kind==='cactus'?0x4f8a3e:0x9a6a3e,7,4,0.45);
  const cap=best.kind==='cactus'?2:4,res=best.kind==='cactus'?'cactus':'wood';
  const yieldN=best.kind==='cactus'?1:((W.chop||1)+(p.role==='ranger'&&!W.ranged?1:0));
  if((best.chops||0)<cap){const n=Math.min(cap-(best.chops||0),yieldN);best.chops=(best.chops||0)+n;p.inv[res]+=n;toast(p,`+${n} ${ITEM[res].icon} ${ITEM[res].label}${best.chops>=cap?' · bare until dawn':''}`,1.3);}
  else toast(p,'This one has given all it can today.',1.4);
  return true;
}
function doHit(p){
  const w=p.weapons[p.wi],W=WEAPONS[w.id],dmg=W.dmg+w.lvl;
  const fx=Math.sin(p.facing),fz=Math.cos(p.facing);
  if(W.ranged){
    let best=null,bs=1e9;for(const e of enemies){if(!e.alive||!e.near)continue;const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz);if(d>42)continue;
      const ad=Math.abs(angleDiff(p.facing,Math.atan2(dx,dz)));if(ad>0.55)continue;const s=d*(1+ad*3);if(s<bs){bs=s;best=e;}}
    if(!p.mount&&(!best||Math.hypot(best.pos.x-p.pos.x,best.pos.z-p.pos.z)>4)&&tryChopTree(p,W)){
      if(W.kind==='staff')burst(p.pos.x+fx*1.1,p.pos.y+1.2,p.pos.z+fz*1.1,W.col,6,3,0.3,2);
      return;
    }
    const isStaff=W.kind==='staff',isGun=W.kind==='gun'||W.kind==='crossbow';
    const sx=p.pos.x+fx*(isStaff?0.55:0.85),sy=p.pos.y+(isStaff?1.55:1.3),sz=p.pos.z+fz*(isStaff?0.55:0.85);let dx=fx,dy=0.02,dz=fz;
    if(best){const ty=best.pos.y+(best.T.fly||0)+0.8*best.T.scale;dx=best.pos.x-sx;dy=ty-sy;dz=best.pos.z-sz;const d=Math.hypot(dx,dy,dz);dx/=d;dy/=d;dz/=d;}
    const n=W.multi||1;
    for(let i=0;i<n;i++){const a=(i-(n-1)/2)*(W.gunStyle==='shotgun'?0.08:0.12),c=Math.cos(a),s=Math.sin(a);
      spawnProj({x:sx,y:sy,z:sz,dx:dx*c-dz*s,dy,dz:dx*s+dz*c,spd:W.spd,dmg,type:W.ranged,owner:p,splash:W.splash,elem:W.elem});}
    if(isStaff)burst(sx+fx*0.25,sy+0.15,sz+fz*0.25,W.col,8,3.5,0.35,2);
    if(isGun)burst(sx+fx*0.35,sy+0.02,sz+fz*0.35,W.neon?W.col:0xffd86b,7,4,0.2,1);
    return;
  }
  const slashCol=W.elem==='fire'?0xff9638:W.elem==='frost'?0x9ef0ff:W.tier>=4?0xffe08a:0xe8f4ff;
  if(W.kind!=='spear'){
    spawnSlashArc(p.pos.x+fx*0.45,p.pos.y+1.15,p.pos.z+fz*0.45,p.facing,W.reach*0.92,slashCol,W.kind==='hammer'||W.kind==='great'?0.42:0.2,p.attackCombo?-1:1);
  } else {
    burst(p.pos.x+fx*W.reach*0.75,p.pos.y+1.1,p.pos.z+fz*W.reach*0.75,slashCol,6,4,0.28,3);
  }
  let hit=false;const reach=W.reach;
  for(const e of enemies){
    if(!e.alive||!e.near)continue;const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz);
    if(d>reach+e.radius||Math.abs(e.pos.y-p.pos.y)>2.5+(e.T.fly||0))continue;
    if(d>0.6+e.radius*0.5&&Math.abs(angleDiff(p.facing,Math.atan2(dx,dz)))>W.arc)continue;
    hit=true;damageEnemy(e,dmg,p,{dx,dz,kb:W.kb||10,elem:W.elem});
  }
  if(W.kind==='hammer'||W.kind==='great'){
    const ix=p.pos.x+fx*1.7,iz=p.pos.z+fz*1.7,iy=heightAt(ix,iz);
    burst(ix,iy+0.3,iz,0xd9c9a0,10,4.5,0.45);
    spawnGroundRing(ix,iy,iz,0.4,2.4,slashCol,0.35,0.6);
  }
  if(!hit)hit=tryChopTree(p,W);
  if(!hit)burst(p.pos.x+fx*1.4,p.pos.y+1.1,p.pos.z+fz*1.4,slashCol,3,2,0.2,4);
}

// ------------------------------------------------------------ two-handed bow alignment & animation
const _bL=new THREE.Vector3(),_bR=new THREE.Vector3(),_bDir=new THREE.Vector3();
const _bUp=new THREE.Vector3(),_bX=new THREE.Vector3(),_bY=new THREE.Vector3();
const _bQEl=new THREE.Quaternion(),_bQBow=new THREE.Quaternion(),_bM4=new THREE.Matrix4();
function alignBow(m,cant=0.58,released=false,twoHand=true){
  const bowMesh=m.offhand.children[0];
  if(!bowMesh||!bowMesh.userData.bow)return;
  // Left hand (wooden grip) position in torso space
  _bL.copy(m.offhand.position).applyQuaternion(m.elbowL.quaternion).add(m.elbowL.position)
     .applyQuaternion(m.armL.quaternion).add(m.armL.position);
  let dist=Math.abs(bowMesh.userData.bow.tipZ);
  if(twoHand){
    // Right hand (string & arrow nock) position in torso space
    _bR.copy(m.weapon.position).applyQuaternion(m.elbowR.quaternion).add(m.elbowR.position)
       .applyQuaternion(m.armR.quaternion).add(m.armR.position).applyQuaternion(m.swing.quaternion);
    _bDir.subVectors(_bL,_bR);
    dist=clamp(_bDir.length(),0.22,0.62);
    if(_bDir.lengthSq()>1e-5)_bDir.normalize();else _bDir.set(0,0,1);
  } else {
    _bDir.set(0.15,0.05,0.98).normalize();
  }
  // Diagonal bow cant: upper limb tilts toward right-up (-X, +Y), lower limb toward left-down (+X, -Y)
  _bUp.set(-Math.sin(cant),Math.cos(cant),0);
  _bX.crossVectors(_bUp,_bDir);
  if(_bX.lengthSq()<1e-5)_bX.set(1,0,0);else _bX.normalize();
  _bY.crossVectors(_bDir,_bX).normalize();
  _bM4.makeBasis(_bX,_bY,_bDir);
  _bQBow.setFromRotationMatrix(_bM4);
  _bQEl.copy(m.armL.quaternion).multiply(m.elbowL.quaternion);
  m.offhand.quaternion.copy(_bQEl).invert().multiply(_bQBow);
  poseBowString(bowMesh,-dist,!released&&twoHand);
}

function animPlayer(p,dt,t){
  const m=p.m,st=p.state,hv=Math.hypot(p.vel.x,p.vel.z);
  const kS=1-Math.exp(-12*dt),kF=1-Math.exp(-18*dt);
  p.animSpeed=lerp(p.animSpeed,hv,kS);
  const rawTurn=dt>1e-4?angleDiff(p.prevFacing,p.facing)/dt:0;
  p.turnRate=lerp(p.turnRate,clamp(rawTurn,-5,5),1-Math.exp(-10*dt));
  p.prevFacing=p.facing;
  p.landSquash=Math.max(0,p.landSquash-dt*3.4);

  const speedN=clamp(p.animSpeed/7.5,0,1.65),sprintN=clamp((p.animSpeed-7.5)/4.5,0,1);
  const strideRate=st==='climb'?7.5:(p.animSpeed>0.35?(1.28+sprintN*0.18)*Math.max(p.animSpeed,2.6):0);
  p.walkPhase+=dt*strideRate;
  const breath=Math.sin(t*(p.exhausted?5.2:2.3)+p.idx*1.7);

  // footstep dust synced to ground stride zero-crossings
  if(st==='ground'&&p.animSpeed>2.4){
    const sNow=Math.sin(p.walkPhase);
    if((p.prevStepSin<=0&&sNow>0)||(p.prevStepSin>=0&&sNow<0)){
      stepDust(p.pos.x,p.pos.y,p.pos.z,p.biome,sprintN>0.3?4:2,sprintN>0.3?2.4:1.4);
    }
    p.prevStepSin=sNow;
  } else p.prevStepSin=0;

  const W=WEAPONS[p.weapons[p.wi].id];
  // target joint pose (blended smoothly)
  let rootX=0,rootZ=0,pelvisY=0.74,pelvisX=0,pelvisZ=0,pelvisYaw=0;
  let torsoX=0,torsoY=0,torsoZ=0;
  let legLX=0,legRX=0,kneeLX=0.06,kneeRX=0.06,legLZ=0.02,legRZ=-0.02;
  let armLX=0,armRX=0,armLY=0,armRY=0,armLZ=0.09,armRZ=-0.09,elbowLX=-0.16,elbowRX=-0.16,swingY=0;
  let weapX=W.kind==='sword'?-0.56:-0.42,weapZ=0;
  let bowCant=0.60,bowReleased=false,bowTwoHand=true;

  if(st==='ground'){
    const moving=clamp(p.animSpeed/2.2,0,1);
    const s=Math.sin(p.walkPhase),c=Math.cos(p.walkPhase);
    const amp=clamp(p.animSpeed/7.2,0,1.25)*0.72*(1+sprintN*0.26);
    // pelvis bounce, lateral shift, and landing compression
    const bounce=Math.abs(Math.cos(p.walkPhase))*0.075*moving*(1+sprintN*0.55);
    const squash=Math.sin(p.landSquash*Math.PI)*0.16;
    pelvisY=0.74-0.02*moving+bounce-squash+breath*0.008*(1-moving*0.6);
    pelvisZ=s*0.045*moving;
    pelvisYaw=-s*0.14*moving*(1+sprintN*0.25);

    // 2-joint leg gait: thigh swings + realistic knee bend during swing recovery & stance
    legLX=s*amp-squash*0.8;
    legRX=-s*amp-squash*0.8;
    const liftL=Math.max(0,-c),liftR=Math.max(0,c);
    kneeLX=0.08+squash*1.5+(liftL*(0.92+sprintN*0.42)+Math.max(0,s)*0.22)*moving;
    kneeRX=0.08+squash*1.5+(liftR*(0.92+sprintN*0.42)+Math.max(0,-s)*0.22)*moving;

    // counter-rotating torso, sprint forward lean, turn banking, exhausted slump
    torsoX=(0.06+sprintN*0.22)*moving+(p.exhausted?0.24:0)+squash*0.45+breath*0.018;
    torsoY=s*0.2*moving*(1+sprintN*0.35);
    torsoZ=-p.turnRate*0.065*moving-s*0.03*moving;
    rootZ=-p.turnRate*0.045*moving;

    // arms swing opposite legs with natural elbow flexion
    const armAmp=amp*(0.88+sprintN*0.3);
    armLX=-s*armAmp+(p.exhausted?0.15:0);
    armRX=s*armAmp+(p.exhausted?0.15:0);
    elbowLX=-0.18-moving*(0.42+sprintN*0.65+Math.max(0,-s)*0.32);
    elbowRX=-0.18-moving*(0.42+sprintN*0.65+Math.max(0,s)*0.32);
    armLZ=0.09+moving*0.06;armRZ=-0.09-moving*0.06;

    // idle subtle breathing & weight shift
    if(moving<0.2){
      const idle=1-moving*5,sway=Math.sin(t*1.1+p.idx*2.3)*idle;
      pelvisZ+=sway*0.035;torsoZ-=sway*0.025;
      armLZ+=breath*0.025*idle;armRZ-=breath*0.025*idle;
      elbowLX-=0.08*idle;elbowRX-=0.12*idle;
    }

    // weapon-specific natural carry stances
    if(!p.reviving){
      if(W.kind==='staff'){
        // Mage walking-stick carry: right hand grips upper-middle, staff stands upright & plants with stride
        armRX=-0.34+s*0.24*moving;
        armRZ=-0.16-moving*0.03;
        elbowRX=-0.82-Math.max(0,-s)*0.18*moving;
        weapX=-(torsoX+armRX+elbowRX)+0.07+s*0.11*moving;
        weapZ=-armRZ+0.03;
      } else if(W.kind==='bow'){
        // Ranger two-handed diagonal bow carry: left hand on wood middle, right hand on string & arrow
        const bowBob=Math.sin(p.walkPhase*2)*0.035*moving+breath*0.015;
        torsoY=-0.24+s*0.07*moving;
        armLX=-1.14+bowBob;armLY=-0.34;armLZ=0.0;elbowLX=-0.24;
        armRX=-0.56+bowBob;armRY=0.92;armRZ=0.0;elbowRX=-1.24;
      } else if(W.kind==='gun'||W.kind==='crossbow'){
        const gBob=Math.sin(p.walkPhase*2)*0.03*moving;
        torsoY=-0.16;
        armRX=-1.26+gBob;elbowRX=-0.28;armRZ=-0.08;
        weapX=-(torsoX+armRX+elbowRX)-Math.PI/2;weapZ=0;
        armLX=-1.12+gBob;armLY=-0.42;elbowLX=-0.5;
      } else if((W.kind==='sword'||W.kind==='club')&&moving<0.25){
        armRX=-0.12;elbowRX=-0.26;
      }
    }
    if(p.reviving){
      pelvisY-=0.18;torsoX+=0.38;kneeLX=0.55;kneeRX=0.55;legLX=-0.35;legRX=-0.35;
      armLX=-1.15;armRX=-1.15;elbowLX=-0.55;elbowRX=-0.55;armLZ=-0.18;armRZ=0.18;
      bowTwoHand=false;
    }
  } else if(st==='mount'){
    const mt=p.mount,isHorse=mt&&mt.kind==='horse';
    pelvisY=0.68+(isHorse?Math.abs(Math.sin(mt.stepPh||0))*0.06*clamp(hv/6,0,1):0);
    torsoX=0.14;torsoZ=-p.turnRate*0.08;
    legLX=-1.15;legRX=-1.15;kneeLX=1.18;kneeRX=1.18;
    legLZ=isHorse?0.36:0.12;legRZ=isHorse?-0.36:-0.12;
    armLX=-0.95;armRX=-0.95;elbowLX=-0.55;elbowRX=-0.55;
    if(W.kind==='staff'){weapX=-(torsoX+armRX+elbowRX)+0.1;weapZ=0.05;}
    else if(W.kind==='gun'||W.kind==='crossbow'){armRX=-1.32;elbowRX=-0.24;weapX=-(torsoX+armRX+elbowRX)-Math.PI/2;}
    else if(W.kind==='bow'){torsoY=-0.2;armLX=-1.14;armLY=-0.34;elbowLX=-0.24;armRX=-0.56;armRY=0.92;elbowRX=-1.24;}
  } else if(st==='climb'||st==='slide'){
    const cl=st==='climb';
    rootX=cl?0.28:0.18;
    const c=cl?Math.sin(p.walkPhase):Math.sin(t*14)*0.12;
    const c2=cl?Math.cos(p.walkPhase):0;
    pelvisY=0.72+Math.abs(c)*0.04;torsoX=0.15;torsoY=c*0.22;
    armLX=-2.45+c*0.55;armRX=-2.45-c*0.55;
    elbowLX=-0.55-Math.max(0,-c)*0.55;elbowRX=-0.55-Math.max(0,c)*0.55;
    armLZ=0.22;armRZ=-0.22;
    legLX=-0.55-c*0.45;legRX=-0.55+c*0.45;
    kneeLX=0.85+Math.max(0,c2)*0.5;kneeRX=0.85+Math.max(0,-c2)*0.5;
    if(!cl&&rand()<dt*12)stepDust(p.pos.x,p.pos.y,p.pos.z,p.biome,1,1.8);
  } else if(st==='glide'){
    const bank=clamp(-p.turnRate*0.16,-0.45,0.45);
    rootX=0.22;rootZ=bank;
    pelvisY=0.76+Math.sin(t*3.2)*0.03;
    torsoX=0.12;torsoZ=bank*0.35;
    armLX=-2.85;armRX=-2.85;armLZ=0.18;armRZ=-0.18;elbowLX=-0.15;elbowRX=-0.15;
    const sway=Math.sin(t*4.5+p.idx)*0.14;
    legLX=0.28+sway;legRX=0.16-sway;kneeLX=0.35+Math.max(0,sway);kneeRX=0.45+Math.max(0,-sway);
  } else if(st==='air'){
    const up=p.vel.y>0;
    rootX=up?-0.08:0.12;pelvisY=0.74;
    armLX=up?-1.2:-1.75;armRX=up?-0.95:-1.65;
    armLZ=up?0.25:0.42;armRZ=up?-0.25:-0.42;
    elbowLX=up?-0.7:-0.35;elbowRX=up?-0.7:-0.35;
    legLX=up?-0.65:-0.3;legRX=up?0.28:0.15;
    kneeLX=up?1.15:0.55;kneeRX=up?0.5:0.45;
    if(W.kind==='staff'){
      armRX=-0.65;elbowRX=-0.65;armRZ=-0.22;
      weapX=-(torsoX+armRX+elbowRX)+0.22;weapZ=-armRZ+0.04;
    } else if(W.kind==='bow'){
      torsoY=-0.24;
      armLX=-1.24;armLY=-0.34;armLZ=0.0;elbowLX=-0.24;
      armRX=-0.66;armRY=0.92;armRZ=0.0;elbowRX=-1.24;
    } else if(W.kind==='gun'||W.kind==='crossbow'){
      armRX=-1.26;elbowRX=-0.28;weapX=-(torsoX+armRX+elbowRX)-Math.PI/2;
    }
  } else if(st==='swim'){
    const sc=t*5.4+p.idx,stroke=Math.sin(sc),cosS=Math.cos(sc);
    rootX=1.22;pelvisY=1.08;
    torsoY=stroke*0.24;torsoZ=stroke*0.14;
    armLX=-2.15+stroke*0.85;armRX=-2.15-stroke*0.85;
    elbowLX=-0.45-Math.max(0,cosS)*0.65;elbowRX=-0.45-Math.max(0,-cosS)*0.65;
    armLZ=0.28+Math.max(0,cosS)*0.25;armRZ=-0.28-Math.max(0,-cosS)*0.25;
    const kick=Math.sin(t*11+p.idx);
    legLX=0.25+kick*0.32;legRX=0.25-kick*0.32;
    kneeLX=0.2+Math.max(0,-kick)*0.45;kneeRX=0.2+Math.max(0,kick)*0.45;
    p.swimRippleT-=dt;
    if(p.swimRippleT<=0){p.swimRippleT=hv>1?0.36:0.75;spawnGroundRing(p.pos.x,WATER+0.02,p.pos.z,0.28,1.5,0xdff6ff,0.65,0.48);}
  } else if(st==='downed'){
    rootX=-Math.PI/2+0.06;pelvisY=0.3;
    torsoX=0.1+breath*0.04;legLX=0.2;legRX=-0.15;kneeLX=0.55;kneeRX=0.3;
    armLX=-0.4;armRX=-0.6;armLZ=0.45;armRZ=-0.55;elbowLX=-0.6;elbowRX=-0.5;
    bowTwoHand=false;
  }

  // multi-phase combat & special ability animation override
  if(p.castT>0&&st!=='downed'&&st!=='swim'&&st!=='climb'&&st!=='glide'){
    const k=1-p.castT/0.55,s=Math.sin(k*Math.PI);
    if(p.role==='mage'){
      pelvisY+=s*0.14;torsoX-=s*0.14;
      armLX=-2.25;armLZ=0.45+s*0.4;elbowLX=-0.25;
      armRX=-2.05;armRZ=-0.22-s*0.12;elbowRX=-0.3;
      weapX=-(torsoX+armRX+elbowRX)+0.06;weapZ=-armRZ;
    } else if(W.kind==='bow'){
      torsoX-=s*0.1;torsoY=-0.12;bowTwoHand=false;
      armLX=-0.85;armLY=-0.15;armLZ=0.12;elbowLX=-0.42;
      armRX=-1.95-s*0.4;armRY=0;armRZ=-0.3-s*0.25;elbowRX=-0.4;
    } else {
      torsoX-=s*0.1;
      armLX=-1.85-s*0.45;armLZ=0.32+s*0.25;elbowLX=-0.45;
      armRX=-1.15;armRZ=-0.2;elbowRX=-0.75;
    }
  } else if(p.attackT>0&&st!=='downed'&&st!=='swim'&&st!=='climb'&&st!=='glide'){
    const k=1-p.attackT/p.attackDur;
    if(W.kind==='bow'){
      const draw=k<0.55?smoothstep(0,0.55,k):1-smoothstep(0.55,0.88,k);
      torsoY=lerp(-0.24,-0.76,draw);
      armLX=lerp(-1.14,-1.42,draw);armLY=lerp(-0.34,0.34,draw);armLZ=0;elbowLX=lerp(-0.24,-0.10,draw);
      armRX=lerp(-0.56,-0.72,draw);armRY=lerp(0.92,1.18,draw);armRZ=lerp(0,-0.22,draw);elbowRX=lerp(-1.24,-1.54,draw);
      bowCant=lerp(0.60,0.46,draw);
      bowReleased=k>=0.52&&k<0.86;
    } else if(W.kind==='gun'||W.kind==='crossbow'){
      const kick=Math.sin(k*Math.PI);
      torsoX-=kick*0.12;torsoY=-0.18;
      armRX=-1.36-kick*0.24;elbowRX=-0.26;
      weapX=-(torsoX+armRX+elbowRX)-Math.PI/2-kick*0.18;
      armLX=-1.18-kick*0.18;armLY=-0.42;elbowLX=-0.48;
    } else if(W.kind==='staff'||W.kind==='wand'||W.kind==='orb'){
      const cast=Math.sin(k*Math.PI);
      torsoX-=cast*0.10;torsoY=lerp(-0.22,0.32,k);
      armRX=lerp(-0.34,-1.28,cast);elbowRX=lerp(-0.82,-0.32,cast);armRZ=-0.16;
      weapX=lerp(-(torsoX+armRX+elbowRX)+0.07,0.48,cast);weapZ=-armRZ+0.02;
      armLX=-0.65-cast*0.45;elbowLX=-0.55;
    } else if(W.kind==='hammer'||W.kind==='great'){
      if(k<0.36){
        const u=smoothstep(0,0.36,k);
        torsoX-=0.24*u;torsoY-=0.25*u;
        armRX=lerp(-0.4,-3.05,u);armLX=lerp(-0.2,-2.95,u);
        armLZ=-0.32*u;armRZ=0.32*u;elbowRX=-0.35*u;elbowLX=-0.35*u;
      } else {
        const u=smoothstep(0.36,0.74,k);
        torsoX+=lerp(-0.24,0.42,u);torsoY+=lerp(-0.25,0.3,u);pelvisY-=0.08*Math.sin(u*Math.PI);
        armRX=lerp(-3.05,-0.55,u);armLX=lerp(-2.95,-0.65,u);
        armLZ=-0.3*(1-u*0.4);armRZ=0.3*(1-u*0.4);elbowRX=-0.2;elbowLX=-0.2;
      }
    } else if(W.kind==='spear'){
      const thrust=k<0.3?-smoothstep(0,0.3,k)*0.55:Math.sin(smoothstep(0.3,1,k)*Math.PI);
      torsoX+=thrust*0.32;torsoY=lerp(-0.55,0.45,smoothstep(0.25,0.65,k));
      armRX=-1.52;elbowRX=k<0.3?-1.15:lerp(-1.15,-0.08,smoothstep(0.3,0.58,k));
      weapX=lerp(-0.15,-1.45,Math.max(0,thrust));
      armLX=-0.85;elbowLX=-0.8;
    } else {
      const dir=p.attackCombo?-1:1;
      const u=smoothstep(0.08,0.68,k);
      const swY=lerp(1.55*dir,-1.45*dir,u);
      torsoY+=swY*0.45;torsoX+=0.14*Math.sin(k*Math.PI);
      swingY=swY*0.85;armRX=-1.48;elbowRX=lerp(-0.85,-0.12,u);
      armLX=-0.45-0.3*Math.sin(k*Math.PI);elbowLX=-0.75;
    }
  }

  // smooth blend onto rig
  m.root.position.copy(p.pos);
  m.root.rotation.y=p.facing;
  m.root.rotation.x=lerp(m.root.rotation.x,rootX,kF);
  m.root.rotation.z=lerp(m.root.rotation.z,rootZ,kS);
  m.pelvis.position.y=lerp(m.pelvis.position.y,pelvisY,kF);
  m.pelvis.rotation.x=lerp(m.pelvis.rotation.x,pelvisX,kF);
  m.pelvis.rotation.y=lerp(m.pelvis.rotation.y,pelvisYaw,kF);
  m.pelvis.rotation.z=lerp(m.pelvis.rotation.z,pelvisZ,kF);
  m.torso.rotation.x=lerp(m.torso.rotation.x,torsoX,kF);
  m.torso.rotation.y=lerp(m.torso.rotation.y,torsoY,kF);
  m.torso.rotation.z=lerp(m.torso.rotation.z,torsoZ,kF);
  m.legL.rotation.x=lerp(m.legL.rotation.x,legLX,kF);m.legR.rotation.x=lerp(m.legR.rotation.x,legRX,kF);
  m.legL.rotation.z=lerp(m.legL.rotation.z,legLZ,kF);m.legR.rotation.z=lerp(m.legR.rotation.z,legRZ,kF);
  m.kneeL.rotation.x=lerp(m.kneeL.rotation.x,kneeLX,kF);m.kneeR.rotation.x=lerp(m.kneeR.rotation.x,kneeRX,kF);
  m.armL.rotation.x=lerp(m.armL.rotation.x,armLX,kF);m.armR.rotation.x=lerp(m.armR.rotation.x,armRX,kF);
  m.armL.rotation.y=lerp(m.armL.rotation.y,armLY,kF);m.armR.rotation.y=lerp(m.armR.rotation.y,armRY,kF);
  m.armL.rotation.z=lerp(m.armL.rotation.z,armLZ,kF);m.armR.rotation.z=lerp(m.armR.rotation.z,armRZ,kF);
  m.elbowL.rotation.x=lerp(m.elbowL.rotation.x,elbowLX,kF);m.elbowR.rotation.x=lerp(m.elbowR.rotation.x,elbowRX,kF);
  m.swing.rotation.y=lerp(m.swing.rotation.y,swingY,kF);
  m.weapon.rotation.x=lerp(m.weapon.rotation.x,weapX,kF);
  m.weapon.rotation.z=lerp(m.weapon.rotation.z,weapZ,kF);

  // align two-handed diagonal bow between left hand (wood grip) & right hand (string + arrow)
  const showHeld=st!=='swim'&&st!=='climb'&&st!=='glide';
  if(W.kind==='bow'&&showHeld)alignBow(m,bowCant,bowReleased,bowTwoHand);

  // head look-at nearest enemy, NPC, or partner
  let tgtYaw=0,tgtPitch=0;
  if(st==='ground'&&p.attackT<=0){
    let bestD=11,bx=0,by=0,bz=0,found=false;
    for(const e of enemies){if(!e.alive||!e.near)continue;const d=Math.hypot(e.pos.x-p.pos.x,e.pos.z-p.pos.z);if(d<bestD){bestD=d;bx=e.pos.x;by=e.pos.y+(e.T.fly||0)+e.T.scale;bz=e.pos.z;found=true;}}
    if(!found)for(const n of npcs){const d=Math.hypot(n.x-p.pos.x,n.z-p.pos.z);if(d<bestD){bestD=d;bx=n.x;by=n.y+1.6;bz=n.z;found=true;}}
    if(!found){const o=players[1-p.idx],d=Math.hypot(o.pos.x-p.pos.x,o.pos.z-p.pos.z);if(d<8&&d>0.8){bestD=d;bx=o.pos.x;by=o.pos.y+1.5;bz=o.pos.z;found=true;}}
    if(found){
      const ad=angleDiff(p.facing,Math.atan2(bx-p.pos.x,bz-p.pos.z));
      if(Math.abs(ad)<1.35){tgtYaw=clamp(ad,-0.65,0.65);tgtPitch=clamp(-(by-(p.pos.y+1.6))/Math.max(2,bestD),-0.35,0.35);}
    } else if(p.animSpeed<0.4){
      tgtYaw=Math.sin(t*0.65+p.idx*2.1)*0.22;
    }
  } else if(st==='climb'){tgtPitch=-0.42;}
  p.headYaw=lerp(p.headYaw,tgtYaw,1-Math.exp(-7*dt));
  p.headPitch=lerp(p.headPitch,tgtPitch,1-Math.exp(-7*dt));
  m.head.rotation.y=p.headYaw-m.torso.rotation.y*0.45;
  m.head.rotation.x=p.headPitch-m.torso.rotation.x*0.35;

  // secondary cloth & hair spring physics
  const wind=0.14+Math.sin(t*2.4+p.idx)*0.06+speedN*0.58+(st==='glide'?0.55:0)+(st==='air'?Math.max(0,-p.vel.y)*0.03:0);
  const cAcc=(wind-p.capeAng)*32-p.capeVel*7;
  p.capeVel+=cAcc*dt;p.capeAng=clamp(p.capeAng+p.capeVel*dt,-0.1,1.35);
  const wave=Math.sin(t*(4.5+speedN*5.5)+p.idx*1.3);
  if(m.capeSegs.length){
    m.capeSegs[0].rotation.x=p.capeAng*0.55+0.08;
    m.capeSegs[1].rotation.x=p.capeAng*0.35+wave*(0.08+speedN*0.14);
    m.capeSegs[2].rotation.x=p.capeAng*0.25+Math.sin(t*(4.5+speedN*5.5)-0.9+p.idx*1.3)*(0.1+speedN*0.18);
    m.capeSegs[0].rotation.z=clamp(p.turnRate*0.09,-0.35,0.35);
  }
  if(m.scarfSegs.length){
    m.scarfSegs[0].rotation.x=p.capeAng*0.65+0.12;
    m.scarfSegs[1].rotation.x=p.capeAng*0.3+wave*(0.12+speedN*0.18);
    m.scarfSegs[0].rotation.z=clamp(p.turnRate*0.1,-0.35,0.35)+0.1;
  }
  if(m.hairSegs.length){
    const hTgt=0.12+speedN*0.48+(st==='air'?Math.max(0,-p.vel.y)*0.025:0);
    const hAcc=(hTgt-p.hairAng)*38-p.hairVel*6.5;
    p.hairVel+=hAcc*dt;p.hairAng=clamp(p.hairAng+p.hairVel*dt,-0.15,1.1);
    m.hairSegs[0].rotation.x=p.hairAng*0.65+Math.abs(Math.sin(p.walkPhase))*0.12*clamp(speedN,0,1);
    m.hairSegs[1].rotation.x=p.hairAng*0.35+wave*(0.06+speedN*0.12);
    m.hairSegs[0].rotation.z=clamp(p.turnRate*0.08,-0.3,0.3);
  }

  // spin arcane halo & warm Kindred Charm glow at night or when bonded
  const halo=m.weapon.getObjectByName('halo');if(halo)halo.rotation.z+=dt*2.6;
  if(m.lanternMat){const glow=(isNight()?1.8:0.35)+(p.bonded?0.95+Math.sin(t*4)*0.25:0);m.lanternMat.emissiveIntensity=lerp(m.lanternMat.emissiveIntensity,glow,1-Math.exp(-4*dt));}

  m.glider.visible=st==='glide';
  m.weapon.visible=showHeld&&W.kind!=='bow';
  m.offhand.visible=showHeld&&W.kind==='bow';
  if(m.backWeapon)m.backWeapon.visible=m.backWeapon.children.length>0;
  m.root.visible=!(p.invuln>0&&!p.downed&&Math.floor(p.invuln*16)%2===0&&p.invuln<0.95);
  updateShadow(p.shadow,p.pos.x,p.pos.y,p.pos.z,0.62,st==='swim'||st==='mount');
}
function updateCam(p,cam,dt,snap){
  const tx=p.pos.x,ty=p.pos.y+1.5,tz=p.pos.z,dist=p.state==='mount'?11.5:p.state==='glide'?11:8.5,pit=p.camPitch;
  if(!Number.isFinite(tx)||!Number.isFinite(ty)||!Number.isFinite(tz))return;
  let cx=tx+Math.sin(p.camYaw)*dist*Math.cos(pit),cz=tz+Math.cos(p.camYaw)*dist*Math.cos(pit),cy=ty+dist*Math.sin(pit);
  for(let s=0.2;s<=1.001;s+=0.1){const x=lerp(tx,cx,s),y=lerp(ty,cy,s),z=lerp(tz,cz,s);if(heightAt(x,z)+0.5>y){const b=Math.max(0.15,s-0.1);cx=lerp(tx,cx,b);cy=lerp(ty,cy,b);cz=lerp(tz,cz,b);break;}}
  cy=Math.max(cy,heightAt(cx,cz)+0.8,WATER+0.6);
  const badCam=!Number.isFinite(cam.position.x)||!Number.isFinite(cam.position.y)||!Number.isFinite(cam.position.z);
  const k=(snap||badCam)?1:1-Math.exp(-10*dt);
  cam.position.set(badCam?cx:lerp(cam.position.x,cx,k),badCam?cy:lerp(cam.position.y,cy,k),badCam?cz:lerp(cam.position.z,cz,k));
  cam.lookAt(tx,ty,tz);
}
