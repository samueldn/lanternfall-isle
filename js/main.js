// ============================================================ main: 5-stage orchestration, sky, flow, loop
let tod=0.32,day=1,wipeT=0,playTime=0,stageClearShown=false;
const stats={defeated:0,meals:0,chests:0,quests:0};
const DAY_LEN=480;
initNPCs();

function newDay(){
  day++;
  for(const t of treeList)t.chops=0;
  respawnEnemies();
  for(const p of pickups){if(p.taken&&p.respawn){p.taken=false;}}
  toastAll(`Day ${day} dawns in the ${S_DEF().name}.`,3.5);
}
function respawnTeam(){
  players.forEach((p,i)=>{
    if(p.mount){p.mount.rider=null;p.mount=null;}
    const x=checkpoint.x+(i?1.8:-1.8),z=checkpoint.z+1.8;p.pos.set(x,heightAt(x,z),z);p.vel.set(0,0,0);p.downed=false;p.hp=p.maxHp;
    p.stamina=p.maxStamina;p.exhausted=false;p.invuln=2;p.onGround=true;p.glide=false;p.lastSafe.copy(p.pos);
  });
  for(const e of enemies){if(e.alive&&e.state!=='idle'&&!e.T.stationary){e.state='return';}}
}

// ------------------------------------------------------------ sky
const cNight=new THREE.Color(0x0e1326),cDay=new THREE.Color(0x8dc9e8),cDusk=new THREE.Color(0xf08c4a),sky=new THREE.Color();
const tintCol={meadow:null,forest:new THREE.Color(0x6fa88a),desert:new THREE.Color(0xf0d49a),marsh:new THREE.Color(0x8a9a78),frost:new THREE.Color(0xdbe8f2),ember:new THREE.Color(0x8a5a4a)};
let tintBiome='meadow';
function syncStageSky(){
  const sk=S_DEF().sky;
  cDay.setHex(sk.day);cDusk.setHex(sk.dusk);cNight.setHex(sk.night);
}
syncStageSky();
function applySky(){
  const a=(tod-0.25)*TAU,e=Math.sin(a),dl=smoothstep(-0.2,0.3,e);
  sky.lerpColors(cNight,cDay,dl);const dusk=Math.max(0,1-Math.abs(e)/0.28)*0.55;sky.lerp(cDusk,dusk);
  const tc=tintCol[tintBiome];if(tc&&S_DEF().id!=='future')sky.lerp(tc,0.3*dl);
  scene.background.copy(sky);scene.fog.color.copy(sky);
  sun.position.set(Math.cos(a)*100,Math.sin(a)*100,35);sun.intensity=2.7*dl;
  sunDir.copy(sun.position).normalize();
  moon.position.set(-Math.cos(a)*100,-Math.sin(a)*100,-30);moon.intensity=0.95*(1-dl);
  rim.position.set(-Math.cos(a)*70,48,-35);rim.intensity=0.48+0.4*dl;
  hemi.intensity=0.62+0.95*dl;
}
function clockText(){const h=Math.floor(tod*24),m=Math.floor((tod*24-h)*60);const ic=(tod>0.23&&tod<0.77)?'☀':'☾';return `${ic} Day ${day} · ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;}

// ------------------------------------------------------------ stage transitions
const titleEl=document.getElementById('title'),victoryEl=document.getElementById('victory'),stageClearEl=document.getElementById('stageclear'),fadeEl=document.getElementById('fade');

function loadStage(idx,fromPortal=false){
  const nextIdx=clamp(idx,0,STAGES.length-1);
  curStage=nextIdx;
  const st=STAGES[curStage];
  stageClearShown=false;
  if(stageClearEl)stageClearEl.classList.add('hidden');
  if(victoryEl)victoryEl.classList.add('hidden');
  fadeEl.textContent=`${st.icon} Stage ${st.num}/5 · ${st.name} — ${st.subtitle}`;
  fadeEl.style.opacity=1;

  // Rebuild entire 1600x1600 era map cleanly
  buildCoreStage(st);
  buildWorldStage(st);
  buildItemsStage(st);
  buildMonstersStage(st);
  buildNPCsStage(st);
  resetPlayersForStage(st);
  syncStageSky();
  rebuildMapCanvas();
  renderStagePicker();
  if(paused)drawWorldMap();
  tod=st.id==='future'?0.38:0.32;
  cull();

  setTimeout(()=>{fadeEl.style.opacity=0;},420);
  if(started){
    if(fromPortal){paused=false;titleEl.classList.add('hidden');}
    players.forEach(p=>banner(p,`${st.icon} Stage ${st.num}: ${st.name}`));
    const extra=st.id==='medieval'?' · 🐎 Ride warhorses & watch out for enemy territories & siege cannons!'
      :st.id==='modern'?' · 🚗 Drive cars, watch the jets overhead, and wield modern firearms!'
      :st.id==='future'?' · 🛸 Pilot flying hovercars, warp through cyan portals, and wield plasma/laser tech!'
      :st.id==='ancient'?' · 🏛️ Explore bronze temples & pyramids!'
      :' · 🦴 Wield clubs, throwing stones & shaman totems!';
    toastAll(`<b>${st.icon} ${st.name} — ${st.subtitle}</b><br><span style="font-size:14.5px">Light all 3 Beacons to unlock <b>${st.challenge.title}</b> & face <b>${st.boss.name}</b>${extra}</span>`,7.5);
  }
}

function showStageClear(){
  if(curStage>=STAGES.length-1){showVictory();return;}
  stageClearShown=true;paused=true;
  const cur=S_DEF(),next=STAGES[curStage+1];
  document.getElementById('scTitle').textContent=`${cur.icon} ${cur.name} Cleared!`;
  document.getElementById('scSub').textContent=`${cur.boss.name} has fallen and the Time Portal is stable. Ahead lies Stage ${next.num}/5: ${next.icon} ${next.name} — ${next.subtitle}!`;
  document.getElementById('scLore').textContent=next.lore;
  document.getElementById('nextStageBtn').textContent=`Enter ${next.icon} Stage ${next.num}: ${next.name} →`;
  stageClearEl.classList.remove('hidden');
}

function startGame(){
  if(!started){started=true;titleEl.classList.add('hidden');
    document.querySelectorAll('.hud').forEach(h=>h.style.display='block');document.getElementById('divider').style.display='block';
    document.getElementById('startBtn').textContent='Resume';document.getElementById('startHint').textContent='or press Esc';
    document.getElementById('mapwrap').style.display='flex';
    players.forEach((p,i)=>updateCam(p,cams[i],0,true));
    const st=S_DEF();
    players.forEach(p=>banner(p,`${st.icon} Stage ${st.num}: ${st.name}`));
    toastAll(`<b>${st.icon} Stage ${st.num}/5 · ${st.name} — ${st.subtitle}</b><br><span style="font-size:14.5px">Light all 3 Beacons together → Beat <b>${st.challenge.title}</b> → Defeat <b>${st.boss.name}</b>!</span>`,8);
  } else if(paused)togglePause();
}
function togglePause(){paused=!paused;titleEl.classList.toggle('hidden',!paused);if(paused)drawWorldMap();}
function showVictory(){victoryShown=true;paused=true;const mins=Math.round(playTime/60);
  document.getElementById('vstats').textContent=`All 5 Eras Conquered · ${mins} minute${mins===1?'':'s'} · ${day} day${day>1?'s':''} · ${stats.defeated} foes defeated · ${stats.quests} quests · ${stats.chests} chests`;
  victoryEl.classList.remove('hidden');}

document.getElementById('startBtn').onclick=()=>{if(!started)startGame();else togglePause();};
document.getElementById('keepBtn').onclick=()=>{victoryEl.classList.add('hidden');paused=false;victoryShown=false;};
document.getElementById('nextStageBtn').onclick=()=>{loadStage(curStage+1,true);};
document.getElementById('stayStageBtn').onclick=()=>{stageClearEl.classList.add('hidden');paused=false;setTimeout(()=>{stageClearShown=false;},4000);};
{const sb=document.getElementById('switchBtn');if(sb){if(!navigator.hid)sb.style.display='none';sb.onclick=()=>connectSwitchPro();}}
renderStagePicker();

// ------------------------------------------------------------ culling of small props
let cullT=0;
function cull(){
  const near=(x,z,r)=>players.some(p=>Math.abs(p.pos.x-x)<r&&Math.abs(p.pos.z-z)<r);
  for(const it of pickups){it.near=near(it.x,it.z,120);it.m.visible=it.near&&!it.taken;}
  for(const c of chests){c.near=near(c.x,c.z,150);c.g.visible=c.near;}
  const VR=CHUNK*0.71+390;
  for(const ch of chunkMeshes)ch.m.visible=players.some(p=>Math.hypot(p.pos.x-ch.cx,p.pos.z-ch.cz)<VR);
}

let biomeT=0;
function update(dt,t){
  playTime+=dt;
  const prev=tod;tod=(tod+dt/DAY_LEN)%1;if(prev<0.25&&tod>=0.25)newDay();
  cullT-=dt;if(cullT<=0){cullT=0.25;cull();}
  const inputs=[readInput(0),readInput(1)];
  players.forEach((p,i)=>updatePlayer(p,inputs[i],dt));
  {const a=players[0].pos,b=players[1].pos,dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz);if(!players[0].mount&&!players[1].mount&&d<0.9&&d>1e-3&&Math.abs(a.y-b.y)<1.5){const s=(0.9-d)/2/d;a.x+=dx*s;a.z+=dz*s;b.x-=dx*s;b.z-=dz*s;}}
  for(const e of enemies)updateEnemy(e,dt,t);
  updateProjs(dt);
  updateWisps(dt);
  updateQuests();
  updateNPCs(dt,t);
  updateWildlife(dt,t);
  checkStageProgression();
  if(arenaBeam&&arenaBeam.visible)arenaBeam.material.opacity=0.16+Math.sin(t*5)*0.07;

  biomeT-=dt;if(biomeT<=0){biomeT=1;for(const p of players){const b=WATER-heightAt(p.pos.x,p.pos.z)>3?p.biome:biomeAt(p.pos.x,p.pos.z);if(b!==p.biome){p.biome=b;banner(p,BIOME_NAME[b]||S_DEF().name);
      if(!seenBiomes.has(b)&&BIOME_BANTER[b]){seenBiomes.add(b);toastAll(`<span style="font-size:15px;color:#ffe9b8">${BIOME_BANTER[b]}</span>`,6);}}}
    tintBiome=biomeAt((players[0].pos.x+players[1].pos.x)/2,(players[0].pos.z+players[1].pos.z)/2);}
  for(const L of lanterns){
    L.crystal.rotation.y+=dt*(L.lit?2:0.8);L.crystal.position.y=5.4+Math.sin(t*2+L.x)*0.25;
    if(L.lit)continue;
    let n=0;
    for(const pl of L.plates){
      pl.pressed=players.some(p=>!p.downed&&Math.hypot(p.pos.x-pl.x,p.pos.z-pl.z)<1.9&&Math.abs(p.pos.y-pl.y)<2.4);
      pl.glowMat.color.setHex(pl.pressed?COL_CYAN:0x2e6f7a);if(pl.pressed)n++;
    }
    if(n===2)lightLantern(L);
    else if(n===1){for(const p of players){const on=L.plates.some(pl=>Math.hypot(p.pos.x-pl.x,p.pos.z-pl.z)<1.9);
      if(on&&p.hintT<=0){p.hintT=8;toast(p,`The plate hums… ${players[1-p.idx].name} needs to stand on the other one.`,3);}}}
  }
  for(const c of campfires){if(!c.lit)continue;const s=1+Math.sin(t*13+c.x)*0.12;c.f1.scale.set(s,1+Math.sin(t*9+c.z)*0.18,s);c.f2.scale.setScalar(1+Math.sin(t*17)*0.15);}
  for(const it of pickups){if(it.taken||!it.near)continue;it.m.position.y=it.y+0.3+Math.sin(t*2.5+it.bob)*0.08;it.m.rotation.y+=dt;}
  for(const c of clouds){c.position.x+=dt*2.2;if(c.position.x>HALF+60)c.position.x=-HALF-60;}
  updateParts(dt);
  updateVFX(dt);
  if(players.every(p=>p.downed)){wipeT+=dt;
    if(wipeT>1.0&&wipeT-dt<=1.0){fadeEl.textContent='You both fell… returning to your save point';fadeEl.style.opacity=1;}
    if(wipeT>2.2){respawnTeam();wipeT=0;setTimeout(()=>{fadeEl.style.opacity=0;},200);toastAll(`Back at ${checkpoint.name}. Regroup and try again!`,3.5);}
  } else wipeT=0;
}

let last=performance.now(),orbit=0;
function frame(now){
  requestAnimationFrame(frame);
  const dt=Math.min(0.05,(now-last)/1000);last=now;const t=now/1000;
  pollPads();
  if(started&&!paused)update(dt,t);
  applySky();
  const w=innerWidth,h=innerHeight;
  if(!started){
    orbit+=dt*0.05;const cam=cams[0];cam.position.set(Math.cos(orbit)*230,110,Math.sin(orbit)*230);cam.lookAt(0,10,0);
    cam.aspect=w/h;cam.updateProjectionMatrix();renderer.setViewport(0,0,w,h);renderer.setScissor(0,0,w,h);renderer.render(scene,cam);
    players.forEach(p=>animPlayer(p,dt,t));
    updateNPCs(dt,t);
    updateWildlife(dt,t);
    return;
  }
  players.forEach((p,i)=>{animPlayer(p,dt,t);if(!paused)updateCam(p,cams[i],dt,false);});
  const hw=Math.floor(w/2);
  for(let i=0;i<2;i++){const cam=cams[i];cam.aspect=hw/h;cam.updateProjectionMatrix();
    const x=i===0?0:w-hw;renderer.setViewport(x,0,hw,h);renderer.setScissor(x,0,hw,h);renderer.render(scene,cam);}
  players.forEach(p=>updateHUD(p,dt));
}
cull();
requestAnimationFrame(frame);
window.__game={STAGES,S_DEF,get curStage(){return curStage},loadStage,stageState,startStageChallenge,spawnStageBoss,
  players,lanterns,enemies,bosses,campfires,mounts,trafficCars,skyCraft,portals,territories,
  heightAt,treeList,pickups,chests,npcs,birds,critters,QUESTS,villageDefs,landmarkDefs,arenaDef:()=>arenaDef,biomeAt,
  get checkpoint(){return checkpoint},renderer,scene,cams,update,updateHUD,cull,
  get tod(){return tod},set tod(v){tod=v},startGame};
document.getElementById('loading')?.remove();
