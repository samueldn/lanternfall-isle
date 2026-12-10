// ============================================================ players: models, input, movement, combat, interaction
const MAX_HP=30,MAX_STAM=260;
function makeHero(main,acc,hair){
  const root=new THREE.Group();root.rotation.order='YXZ';
  const mMain=M(main),mAcc=M(acc),mHair=M(hair),skin=M(0xf0c8a2),mDark=M(0x3b2f2a);
  const legL=new THREE.Group(),legR=new THREE.Group();
  [legL,legR].forEach((g,i)=>{g.position.set(i?-0.13:0.13,0.62,0);const b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.62,0.2),mDark);b.position.y=-0.31;g.add(b);root.add(g);});
  const body=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.36,0.72,7),mMain);body.position.y=0.96;root.add(body);
  const belt=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.35,0.08,7),mDark);belt.position.y=0.72;root.add(belt);
  const scarf=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.29,0.15,7),mAcc);scarf.position.y=1.33;root.add(scarf);
  const head=new THREE.Mesh(new THREE.IcosahedronGeometry(0.27,1),skin);head.position.y=1.6;root.add(head);
  const hairM=new THREE.Mesh(new THREE.IcosahedronGeometry(0.3,0),mHair);hairM.position.set(0,1.69,-0.06);hairM.scale.set(1,0.8,1.02);root.add(hairM);
  const eyeM=MG(0x1d1a22);
  for(const sx of [-0.09,0.09]){const e=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.07,0.02),eyeM);e.position.set(sx,1.6,0.255);root.add(e);}
  const cape=new THREE.Mesh(new THREE.BoxGeometry(0.52,0.78,0.05),mAcc);cape.position.set(0,0.98,-0.33);cape.rotation.x=-0.12;root.add(cape);
  const armL=new THREE.Group(),armR=new THREE.Group();armL.position.set(0.38,1.25,0);armR.position.set(-0.38,1.25,0);
  for(const a of [armL,armR]){const m=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.55,0.14),mMain);m.position.y=-0.27;a.add(m);const h=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.12,0.12),skin);h.position.y=-0.58;a.add(h);}
  const swing=new THREE.Group();root.add(swing);swing.add(armR);root.add(armL);
  const weapon=new THREE.Group();weapon.position.y=-0.6;armR.add(weapon);
  const glider=new THREE.Group();glider.position.y=2.35;glider.visible=false;
  const wg=new THREE.BufferGeometry();
  wg.setAttribute('position',new THREE.Float32BufferAttribute([-1.4,0,-0.35, 0,0.22,0.85, 1.4,0,-0.35, -1.4,0,-0.35, 1.4,0,-0.35, 0,0.22,0.85],3));
  wg.computeVertexNormals();
  glider.add(new THREE.Mesh(wg,new THREE.MeshLambertMaterial({color:acc,side:THREE.DoubleSide,flatShading:true})));
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.9,4),mDark);rod.rotation.z=Math.PI/2;rod.position.z=-0.3;glider.add(rod);
  root.add(glider);
  return {root,legL,legR,armL,armR,swing,glider,weapon};
}
function makeShadow(r){const m=new THREE.Mesh(new THREE.CircleGeometry(r,14),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.28,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;scene.add(m);return m;}

const KB=[
  {up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',camL:'KeyQ',camR:'KeyE',jump:'Space',sprint:'ShiftLeft',attack:'KeyF',interact:'KeyR',eat:'KeyC',swap:'KeyG',
   L:{jump:'Space',attack:'F',interact:'R',eat:'C',swap:'G'}},
  {up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',camL:'Semicolon',camR:'Quote',jump:'Enter',sprint:'ShiftRight',attack:'Slash',interact:'Period',eat:'Comma',swap:'KeyM',
   L:{jump:'Enter',attack:'/',interact:'.',eat:',',swap:'M'}}
];
const PADL={jump:'A',attack:'X',interact:'B',eat:'Y',swap:'RB'};
const spawnPt={x:villageDefs[0].x+2,z:villageDefs[0].z+9};
function makePlayer(idx,name,main,acc,hair,x,z,css){
  const m=makeHero(main,acc,hair);scene.add(m.root);
  const y=heightAt(x,z);
  const inv={meals:[]};for(const k of Object.keys(ITEM))inv[k]=0;
  const p={idx,name,m,css,shadow:makeShadow(0.5),pos:new THREE.Vector3(x,y,z),vel:new THREE.Vector3(),facing:0,camYaw:0,camPitch:0.34,
    onGround:true,state:'ground',glide:false,hp:6,maxHp:6,stamina:100,maxStamina:100,exhausted:false,regenDelay:0,
    inv,coins:5,weapons:[{id:'traveler',lvl:0}],wi:0,curW:null,attackT:0,attackDur:0.3,attackCd:0,hitDone:true,invuln:0,hurtFlash:0,downed:false,reviveProg:0,
    lastSafe:new THREE.Vector3(x,y,z),usingPad:false,walkPhase:0,hintT:0,toastT:0,chillT:0,tonicT:0,lavaT:0,travelIdx:0,swapUsed:false,biome:'meadow',biomeT:0};
  return p;
}
const players=[makePlayer(0,'Wren',0x2a9d8f,0xf1e3c6,0x3d2b1f,spawnPt.x-1.6,spawnPt.z,'var(--p1)'),makePlayer(1,'Ash',0xe07a2f,0x2b4c7e,0xd8d2c8,spawnPt.x+1.6,spawnPt.z,'var(--p2)')];
function equip(p){const w=p.weapons[p.wi];if(p.curW===w.id)return;p.curW=w.id;p.m.weapon.clear();p.m.weapon.add(makeWeaponMesh(w.id));}
players.forEach(equip);
{
  const t=lanterns.reduce((b,l)=>Math.hypot(l.x,l.z)<Math.hypot(b.x,b.z)?l:b,lanterns[0]);
  for(const p of players){p.camYaw=Math.atan2(-(t.x-p.pos.x),-(t.z-p.pos.z));p.facing=p.camYaw+Math.PI;}
}
const keyLabel=(p,a)=>p.usingPad?PADL[a]:KB[p.idx].L[a];

// ------------------------------------------------------------ input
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
const prevBtn=[{},{}];let padFor=[null,null],prevStart=false;
function pollPads(){
  const pads=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean);
  padFor=pads.length>=2?[pads[0],pads[1]]:pads.length===1?[null,pads[0]]:[null,null];
  const st=pads.some(p=>p.buttons[9]&&p.buttons[9].pressed),a=pads.some(p=>p.buttons[0]&&p.buttons[0].pressed);
  if(!started&&a)startGame();
  if(st&&!prevStart&&started&&!victoryShown)togglePause();
  prevStart=st;
}
function readInput(i){
  const k=KB[i],has=c=>keys.has(c);
  let mx=(has(k.right)?1:0)-(has(k.left)?1:0),my=(has(k.up)?1:0)-(has(k.down)?1:0),cam=(has(k.camL)?1:0)-(has(k.camR)?1:0),camV=0;
  let jump=has(k.jump),sprint=has(k.sprint),attack=has(k.attack),interact=has(k.interact),eat=has(k.eat),swap=has(k.swap);
  const kb=mx||my||cam||jump||sprint||attack||interact||eat||swap;let pu=false;
  const pad=padFor[i];
  if(pad){
    const ax=pad.axes,dz=v=>Math.abs(v||0)<0.18?0:v,b=n=>!!(pad.buttons[n]&&pad.buttons[n].pressed);
    const lx=dz(ax[0]),ly=dz(ax[1]),rx=dz(ax[2]),ry=dz(ax[3]);
    if(lx||ly){mx+=lx;my-=ly;pu=true;} if(rx){cam-=rx;pu=true;} if(ry){camV+=ry;pu=true;}
    if(b(0)){jump=true;pu=true;} if(b(2)){attack=true;pu=true;} if(b(1)){interact=true;pu=true;} if(b(3)){eat=true;pu=true;}
    if(b(5)){swap=true;pu=true;}
    if(b(4)||b(6)||b(7)||b(10)){sprint=true;pu=true;}
  }
  const pv=prevBtn[i];
  const inp={mx:clamp(mx,-1,1),my:clamp(my,-1,1),cam:clamp(cam,-1,1),camV,sprint,jumpHeld:jump,interactHeld:interact,attackHeld:attack,
    jumpPressed:jump&&!pv.j,attackPressed:attack&&!pv.a,interactPressed:interact&&!pv.i,eatPressed:eat&&!pv.e,swapPressed:swap&&!pv.s};
  pv.j=jump;pv.a=attack;pv.i=interact;pv.e=eat;pv.s=swap;
  if(pu)players[i].usingPad=true;else if(kb)players[i].usingPad=false;
  return inp;
}

// ------------------------------------------------------------ actions
const F=new THREE.Vector3(),R=new THREE.Vector3(),D=new THREE.Vector3();
function damagePlayer(p,dmg,sx,sz){
  if(p.invuln>0||p.downed)return;
  p.hp=Math.max(0,p.hp-dmg);p.invuln=1.0;p.hurtFlash=0.4;
  if(sx!==undefined){const dx=p.pos.x-sx,dz=p.pos.z-sz,d=Math.hypot(dx,dz)||1;if(p.state!=='swim'){p.vel.set(dx/d*8,5.5,dz/d*8);p.onGround=false;p.pos.y+=0.05;}}
  p.glide=false;
  burst(p.pos.x,p.pos.y+1.2,p.pos.z,0xff5a5a,8,4,0.5);
  if(p.hp<=0)downPlayer(p);
}
function downPlayer(p){
  p.downed=true;p.glide=false;p.vel.set(0,0,0);p.reviveProg=0;
  const o=players[1-p.idx];
  if(!o.downed){toast(o,`${p.name} is down! Get close and hold <b>${keyLabel(o,'interact')}</b> to revive them.`,4);toast(p,'You fell…',2);}
}
function revive(p,by){p.downed=false;p.hp=Math.min(p.maxHp,6);p.invuln=2;p.reviveProg=0;p.stamina=p.maxStamina;p.exhausted=false;
  burst(p.pos.x,p.pos.y+1,p.pos.z,0xffe08a,18,5,0.9);toast(p,`${by.name} revived you!`);toast(by,`You revived ${p.name}!`);}
function eat(p){
  if(p.hp>=p.maxHp){toast(p,'Already at full health');return;}
  const miss=p.maxHp-p.hp,opts=[];
  p.inv.meals.forEach((v,i)=>opts.push({heal:v,meal:i}));
  for(const t of [...FOODS,'potion'])if(p.inv[t]>0)opts.push({heal:ITEM[t].heal,type:t});
  if(!opts.length){toast(p,'Nothing to eat. Gather food, cook meals or buy potions.');return;}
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
  for(const p of players){p.maxHp=Math.min(MAX_HP,p.maxHp+2);p.hp=p.maxHp;p.maxStamina=Math.min(MAX_STAM,p.maxStamina+20);p.stamina=p.maxStamina;p.exhausted=false;}
  L.fire.found=true;
  const lit=lanterns.filter(l=>l.lit).length;
  toastAll(`✦ ${L.name} lit! ✦<br><span style="font-size:15px">+1 heart · more stamina · ${lit}/${lanterns.length} lanterns</span>`,4);
  if(lit===lanterns.length)setTimeout(showVictory,2500);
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
  group.forEach((q,i)=>{const x=dest.x+(i?1.8:-1.8)+(group.length===1?1.8:0),z=dest.z+1.8;q.pos.set(x,heightAt(x,z),z);q.vel.set(0,0,0);q.onGround=true;q.glide=false;q.lastSafe.copy(q.pos);q.invuln=1.5;
    if(q.downed){q.downed=false;q.hp=Math.max(q.hp,2);}});
  checkpoint={x:dest.x,z:dest.z,name:dest.name};
  group.forEach(q=>toast(q,`Travelled to ${dest.name}`,2));
}

// ------------------------------------------------------------ player update
let checkpoint={x:spawnPt.x,z:spawnPt.z,name:'where you woke up'};
function updatePlayer(p,inp,dt){
  const o=players[1-p.idx];
  p.invuln=Math.max(0,p.invuln-dt);p.attackCd=Math.max(0,p.attackCd-dt);p.hurtFlash=Math.max(0,p.hurtFlash-dt);p.hintT=Math.max(0,p.hintT-dt);
  p.chillT=Math.max(0,p.chillT-dt);p.tonicT=Math.max(0,p.tonicT-dt);p.lavaT=Math.max(0,p.lavaT-dt);p.swapUsed=false;
  p.camYaw+=inp.cam*2.4*dt;p.camPitch=clamp(p.camPitch+inp.camV*1.4*dt,0.05,1.1);
  if(p.downed){
    const g=heightAt(p.pos.x,p.pos.z);p.pos.y=Math.max(g,Math.min(p.pos.y,WATER-0.7>g?WATER-0.4:g));if(WATER-g>1.1)p.pos.y=WATER-0.4;
    p.state='downed';p.prompt='';return;
  }
  F.set(-Math.sin(p.camYaw),0,-Math.cos(p.camYaw));R.set(Math.cos(p.camYaw),0,-Math.sin(p.camYaw));
  D.set(0,0,0).addScaledVector(F,inp.my).addScaledVector(R,inp.mx);
  let mag=Math.min(1,D.length());if(mag>0.08)D.normalize();else{D.set(0,0,0);mag=0;}
  const canStam=!p.exhausted&&p.stamina>0,slow=p.chillT>0?0.6:1;
  let drain=0,state;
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
      let sp=(sprinting?12:(p.exhausted?4.2:7.5))*slow;if(g<WATER)sp*=0.7;if(sprinting)drain=16;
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
      state='glide';drain=7;
      const tx=mag>0.1?D.x:Math.sin(p.facing),tz=mag>0.1?D.z:Math.cos(p.facing),gs=10.5*Math.max(mag,0.55),k=1-Math.exp(-2.5*dt);
      p.vel.x=lerp(p.vel.x,tx*gs,k);p.vel.z=lerp(p.vel.z,tz*gs,k);
      if(p.vel.y<-2.4)p.vel.y=lerp(p.vel.y,-2.4,1-Math.exp(-7*dt));
    } else {
      state='air';const sp=7.5,k=1-Math.exp(-3*dt);
      if(mag>0.05){p.vel.x=lerp(p.vel.x,D.x*sp*mag,k);p.vel.z=lerp(p.vel.z,D.z*sp*mag,k);}
    }
    p.pos.x+=p.vel.x*dt;p.pos.z+=p.vel.z*dt;pushOut(p.pos,0.45);p.pos.y+=p.vel.y*dt;
    const ng=heightAt(p.pos.x,p.pos.z);
    if(WATER-ng>1.1&&p.pos.y<=WATER-0.65){p.pos.y=WATER-0.7;p.vel.y=0;p.glide=false;burst(p.pos.x,WATER+0.2,p.pos.z,0xcfefff,10,4,0.5);}
    else if(p.pos.y<=ng){
      if(!p.glide&&p.vel.y<-21){const dmg=Math.ceil((-p.vel.y-21)/4);damagePlayer(p,dmg);if(!p.downed)toast(p,'Ouch! Use your glider for big drops.',1.8);}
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
  } else if(state==='ground'){p.regenDelay-=dt;if(p.regenDelay<=0){p.stamina=Math.min(p.maxStamina,p.stamina+46*dt);if(p.stamina>=p.maxStamina)p.exhausted=false;}}
  // facing
  const hv=Math.hypot(p.vel.x,p.vel.z);
  if(state!=='climb'&&state!=='slide'&&hv>0.6)p.facing+=angleDiff(p.facing,Math.atan2(p.vel.x,p.vel.z))*Math.min(1,12*dt);
  if(Math.abs(inp.cam)<0.01&&mag>0.1&&inp.my>-0.3&&state!=='climb')p.camYaw+=angleDiff(p.camYaw,p.facing+Math.PI)*Math.min(1,0.9*dt*mag);
  // attack
  const W=WEAPONS[p.weapons[p.wi].id];
  if(inp.attackPressed&&p.attackCd<=0&&state!=='swim'&&state!=='climb'&&state!=='slide'){
    p.attackDur=W.kind==='hammer'||W.kind==='great'?0.45:W.kind==='dagger'?0.17:0.3;p.attackT=p.attackDur;p.attackCd=W.cd;p.hitDone=false;}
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
  let prompt='';
  const od=Math.hypot(o.pos.x-p.pos.x,o.pos.z-p.pos.z);
  if(o.downed&&od<2.8){
    if(inp.interactHeld){o.reviveProg+=dt;if(o.reviveProg>=1.6)revive(o,p);}
    else o.reviveProg=Math.max(0,o.reviveProg-dt);
    prompt=`Hold <b>${keyLabel(p,'interact')}</b> to revive ${o.name}<span class="bar"><i style="width:${Math.round(o.reviveProg/1.6*100)}%"></i></span>`;
  } else {
    const npc=npcs.find(n=>Math.hypot(n.x-p.pos.x,n.z-p.pos.z)<3);
    const chest=!npc&&chests.find(c=>!c.opened&&Math.abs(c.x-p.pos.x)<2.4&&Math.abs(c.z-p.pos.z)<2.4&&Math.hypot(c.x-p.pos.x,c.z-p.pos.z)<2.4);
    if(npc)prompt=npcPrompt(p,npc,inp);
    else if(chest){prompt=`<b>${keyLabel(p,'interact')}</b> Open chest`;if(inp.interactPressed)openChest(p,chest);}
    else for(const c of campfires){if(Math.abs(c.x-p.pos.x)>8||Math.abs(c.z-p.pos.z)>8)continue;const d=Math.hypot(c.x-p.pos.x,c.z-p.pos.z);
      if(d<7&&!c.found){c.found=true;if(!c.lit)toast(p,`An unlit campfire. Light it with ${FIRE_WOOD} 🪵 wood and ${FIRE_FLINT} 🪨 flint to make it your save point.`,3.4);}
      if(d<3){
        const key=keyLabel(p,'interact');
        if(!c.lit){
          const shared=od<6&&!o.downed,w=p.inv.wood+(shared?o.inv.wood:0),f=p.inv.flint+(shared?o.inv.flint:0),ok=w>=FIRE_WOOD&&f>=FIRE_FLINT;
          prompt=ok?`<b>${key}</b> Light campfire (${FIRE_WOOD} 🪵 + ${FIRE_FLINT} 🪨)`:`Unlit campfire · 🪵 ${Math.min(w,FIRE_WOOD)}/${FIRE_WOOD} · 🪨 ${Math.min(f,FIRE_FLINT)}/${FIRE_FLINT}`;
          if(inp.interactPressed){if(ok)lightFire(c,p,o,shared);else toast(p,'Not enough to light it. Chop trees for wood, and search near rocks for flint.',3.2);}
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
function doHit(p){
  const w=p.weapons[p.wi],W=WEAPONS[w.id],dmg=W.dmg+w.lvl;
  const fx=Math.sin(p.facing),fz=Math.cos(p.facing);
  if(W.ranged){
    // aim assist: nearest enemy in front
    let best=null,bs=1e9;for(const e of enemies){if(!e.alive||!e.near)continue;const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz);if(d>34)continue;
      const ad=Math.abs(angleDiff(p.facing,Math.atan2(dx,dz)));if(ad>0.5)continue;const s=d*(1+ad*3);if(s<bs){bs=s;best=e;}}
    const sx=p.pos.x+fx*0.6,sy=p.pos.y+1.3,sz=p.pos.z+fz*0.6;let dx=fx,dy=0.04,dz=fz;
    if(best){const ty=best.pos.y+(best.T.fly||0)+0.8*best.T.scale;dx=best.pos.x-sx;dy=ty-sy;dz=best.pos.z-sz;const d=Math.hypot(dx,dy,dz);dx/=d;dy/=d;dz/=d;}
    const n=W.multi||1;
    for(let i=0;i<n;i++){const a=(i-(n-1)/2)*0.12,c=Math.cos(a),s=Math.sin(a);
      spawnProj({x:sx,y:sy,z:sz,dx:dx*c-dz*s,dy,dz:dx*s+dz*c,spd:W.spd,dmg,type:W.ranged,owner:p,splash:W.splash,elem:W.elem});}
    return;
  }
  let hit=false;const reach=W.reach;
  for(const e of enemies){
    if(!e.alive||!e.near)continue;const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz);
    if(d>reach+e.radius||Math.abs(e.pos.y-p.pos.y)>2.5+(e.T.fly||0))continue;
    if(d>0.6+e.radius*0.5&&Math.abs(angleDiff(p.facing,Math.atan2(dx,dz)))>W.arc)continue;
    hit=true;damageEnemy(e,dmg,p,{dx,dz,kb:W.kb||10,elem:W.elem});
  }
  if(W.kind==='hammer'||W.kind==='great')burst(p.pos.x+fx*1.6,p.pos.y+0.3,p.pos.z+fz*1.6,0xd9c9a0,8,4,0.4);
  if(!hit){
    let best=null,bd=1e9;
    for(const t of treeList){const dx=t.x-p.pos.x,dz=t.z-p.pos.z;if(Math.abs(dx)>3||Math.abs(dz)>3||Math.abs(t.y-p.pos.y)>2.5)continue;
      const d=Math.hypot(dx,dz);if(d<1.4+0.45*t.s&&d<bd&&(d<0.8||Math.abs(angleDiff(p.facing,Math.atan2(dx,dz)))<1.3)){bd=d;best=t;}}
    if(best){hit=true;
      burst(best.x,best.y+1.1,best.z,best.kind==='cactus'?0x4f8a3e:0x9a6a3e,7,4,0.45);
      const cap=best.kind==='cactus'?2:4,res=best.kind==='cactus'?'cactus':'wood';
      if((best.chops||0)<cap){const n=Math.min(cap-(best.chops||0),best.kind==='cactus'?1:(W.chop||1));best.chops=(best.chops||0)+n;p.inv[res]+=n;toast(p,`+${n} ${ITEM[res].icon} ${ITEM[res].label}${best.chops>=cap?' · bare until dawn':''}`,1.3);}
      else toast(p,'This one has given all it can today.',1.4);
    }
  }
  if(!hit)burst(p.pos.x+fx*1.4,p.pos.y+1.1,p.pos.z+fz*1.4,0xe8f4ff,3,2,0.2);
}

// ------------------------------------------------------------ animation & cameras
function animPlayer(p,dt,t){
  const m=p.m,st=p.state,hv=Math.hypot(p.vel.x,p.vel.z);
  p.walkPhase+=dt*Math.max(hv,st==='climb'?6:0)*1.5;
  const sw=(st==='ground'&&hv>0.5)?Math.sin(p.walkPhase)*Math.min(1,hv/7)*0.85:0;
  m.root.position.copy(p.pos);m.root.rotation.y=p.facing;m.root.rotation.x=0;
  m.legL.rotation.x=sw;m.legR.rotation.x=-sw;m.armL.rotation.x=-sw*0.8;m.armR.rotation.x=sw*0.8;m.swing.rotation.y=0;
  m.glider.visible=st==='glide';
  if(st==='climb'||st==='slide'){m.root.rotation.x=0.35;const c=Math.sin(p.walkPhase)*0.45;m.armL.rotation.x=-2.7+c;m.armR.rotation.x=-2.7-c;m.legL.rotation.x=-0.4-c;m.legR.rotation.x=-0.4+c;}
  else if(st==='glide'){m.armL.rotation.x=m.armR.rotation.x=-3.0;m.legL.rotation.x=0.3;m.legR.rotation.x=0.15;m.root.rotation.x=0.15;}
  else if(st==='air'){m.armL.rotation.x=m.armR.rotation.x=-0.6;m.legL.rotation.x=-0.5;m.legR.rotation.x=0.3;}
  else if(st==='swim'){m.root.rotation.x=1.15;m.root.position.y+=0.35;const c=Math.sin(t*6);m.armL.rotation.x=-2.2+c;m.armR.rotation.x=-2.2-c;m.legL.rotation.x=c*0.4;m.legR.rotation.x=-c*0.4;}
  else if(st==='downed'){m.root.rotation.x=-Math.PI/2;m.root.position.y+=0.25;}
  m.weapon.visible=st!=='swim'&&st!=='climb'&&st!=='glide';
  if(p.attackT>0&&st!=='downed'){const k=1-p.attackT/p.attackDur,W=WEAPONS[p.weapons[p.wi].id];
    if(W.ranged){m.armR.rotation.x=-1.6;m.armL.rotation.x=-1.4;}
    else if(W.kind==='hammer'||W.kind==='great'){m.armR.rotation.x=lerp(-3.0,-0.6,k);}
    else if(W.kind==='spear'){m.armR.rotation.x=-1.5;m.swing.rotation.y=0;m.weapon.rotation.x=lerp(-0.2,-1.5,Math.sin(k*Math.PI));}
    else{m.swing.rotation.y=lerp(1.8,-1.6,k);m.armR.rotation.x=-1.5;}
  } else m.weapon.rotation.x=0;
  m.root.visible=!(p.invuln>0&&!p.downed&&Math.floor(p.invuln*16)%2===0&&p.invuln<0.95);
  const g=Math.max(heightAt(p.pos.x,p.pos.z),WATER);
  p.shadow.position.set(p.pos.x,g+0.06,p.pos.z);const hgt=p.pos.y-g;p.shadow.scale.setScalar(clamp(1-hgt*0.04,0.4,1));p.shadow.visible=st!=='swim';
}
function updateCam(p,cam,dt,snap){
  const tx=p.pos.x,ty=p.pos.y+1.5,tz=p.pos.z,dist=p.state==='glide'?11:8.5,pit=p.camPitch;
  let cx=tx+Math.sin(p.camYaw)*dist*Math.cos(pit),cz=tz+Math.cos(p.camYaw)*dist*Math.cos(pit),cy=ty+dist*Math.sin(pit);
  for(let s=0.2;s<=1.001;s+=0.1){const x=lerp(tx,cx,s),y=lerp(ty,cy,s),z=lerp(tz,cz,s);if(heightAt(x,z)+0.5>y){const b=Math.max(0.15,s-0.1);cx=lerp(tx,cx,b);cy=lerp(ty,cy,b);cz=lerp(tz,cz,b);break;}}
  cy=Math.max(cy,heightAt(cx,cz)+0.8,WATER+0.6);
  const k=snap?1:1-Math.exp(-10*dt);
  cam.position.set(lerp(cam.position.x,cx,k),lerp(cam.position.y,cy,k),lerp(cam.position.z,cz,k));
  cam.lookAt(tx,ty,tz);
}
