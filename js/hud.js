// ============================================================ HUD, minimap, world map, 5-stage compass & era picker
const huds=[0,1].map(i=>{
  const el=document.getElementById('hud'+i),pl=players[i];
  el.innerHTML=`<div class="vign"></div><div class="downed"></div>
    <div class="stats"><div class="hearts"></div><div class="stam"><div class="fill"></div></div><div class="abil ${pl.role}"><div class="afill"></div><span></span></div><div class="bond">💛 Kindred Bond</div><div class="inv"></div><div class="quests"></div></div>
    <div class="compass"><span class="arrow">▲</span><span class="ctext"></span></div><div class="bossbar"><div class="bname"></div><div class="bbar"><i></i></div></div>
    <canvas class="mini" width="124" height="124"></canvas><div class="lit"></div><div class="clock"></div>
    <div class="banner"></div><div class="prompt"></div><div class="toast"></div><div class="name">${pl.name} · ${pl.role==='mage'?'Mage':'Ranger'}</div><div class="keys"></div>`;
  const q=s=>el.querySelector(s);
  return {el,hearts:q('.hearts'),stam:q('.stam'),fill:q('.fill'),abil:q('.abil'),afill:q('.afill'),atxt:q('.abil span'),bond:q('.bond'),inv:q('.inv'),quests:q('.quests'),arrow:q('.arrow'),ctext:q('.ctext'),mini:q('.mini').getContext('2d'),
    lit:q('.lit'),clock:q('.clock'),prompt:q('.prompt'),toast:q('.toast'),vign:q('.vign'),downed:q('.downed'),keys:q('.keys'),banner:q('.banner'),
    boss:q('.bossbar'),bname:q('.bname'),bbar:q('.bbar i'),cache:{},bannerT:0};
});
function setText(h,key,el,val,html){if(h.cache[key]===val)return;h.cache[key]=val;if(html)el.innerHTML=val;else el.textContent=val;}
function toast(p,msg,dur=2.8){const h=huds[p.idx];h.toast.innerHTML=msg;h.toast.style.opacity=1;p.toastT=dur;}
function toastAll(msg,dur){players.forEach(p=>toast(p,msg,dur));}
function banner(p,msg){const h=huds[p.idx];h.banner.innerHTML=msg;h.banner.style.opacity=1;h.bannerT=3.2;}

// Base map canvas rebuilt cleanly for each of the 5 stages!
const MAPPX=256,mapCanvas=document.createElement('canvas');mapCanvas.width=mapCanvas.height=MAPPX;
function hexRGB(hex){return [(hex>>16)&255,(hex>>8)&255,hex&255];}
function rebuildMapCanvas(){
  const st=S_DEF(),c=mapCanvas.getContext('2d'),img=c.createImageData(MAPPX,MAPPX);
  const wCol=hexRGB(st.sky.water);
  const deepCol=wCol.map(v=>Math.round(v*0.58));
  const BC={};for(const k of Object.keys(st.bcol))BC[k]=hexRGB(st.bcol[k][0]);
  for(let py=0;py<MAPPX;py++)for(let px=0;px<MAPPX;px++){
    const x=-HALF+(px+0.5)*S/MAPPX,z=-HALF+(py+0.5)*S/MAPPX,h=heightAt(x,z),hs=clamp(1+(heightAt(x-3,z-3)-h)*0.055,0.7,1.3);
    let col;
    if(h<-3)col=deepCol;
    else if(h<WATER)col=wCol;
    else{
      const b=biomeAt(x,z);
      const rw=roadRingWeight(x,z);
      if(rw>0.35){col=st.layout==='singularity'?[52,195,235]:[68,72,82];}
      else{
        col=h<1.1&&b!=='marsh'&&st.id!=='future'?[218,200,144]:(b==='ember'&&lavaAt(x,z))?[255,110,30]:h>46&&b!=='desert'?[236,240,245]:(BC[b]||BC.meadow).slice();
        col=col.map(v=>clamp(v*hs,0,255));
      }
    }
    const i=(py*MAPPX+px)*4;img.data[i]=col[0];img.data[i+1]=col[1];img.data[i+2]=col[2];img.data[i+3]=255;
  }
  c.putImageData(img,0,0);
}
rebuildMapCanvas();

function mapMarkers(ctx,P,sc,big){
  const dot=(x,y,c,r)=>{ctx.fillStyle=c;ctx.fillRect(x-r,y-r,r*2,r*2);};
  // Medieval Enemy Territories (crimson fortification circles)
  for(const td of territoryDefs){
    const [x,y]=P(td.x,td.z);
    ctx.strokeStyle='#ff4838';ctx.fillStyle='rgba(200,32,24,0.25)';ctx.lineWidth=big?2:1.2;
    ctx.beginPath();ctx.arc(x,y,Math.max(big?10:5,td.rad*sc),0,TAU);ctx.fill();ctx.stroke();
    if(big){ctx.font='bold 10px Trebuchet MS';ctx.fillStyle='#ff8a7a';ctx.fillText('⚔ '+td.name,x+10,y-4);}
  }
  // Future Warp Portals (glowing cyan rings)
  for(const pt of portals){
    const [x,y]=P(pt.x,pt.z);
    ctx.strokeStyle='#4ff6ff';ctx.lineWidth=big?2:1.3;
    ctx.beginPath();ctx.arc(x,y,big?5.5:3.5,0,TAU);ctx.stroke();
  }
  // Grand Challenge / Boss Arena
  if(arenaDef){
    const [x,y]=P(arenaDef.x,arenaDef.z);
    const active=stageState.phase!=='beacons';
    ctx.strokeStyle=stageState.phase==='portal'?'#ffd166':active?'#ff5238':'rgba(255,215,120,0.55)';
    ctx.lineWidth=big?2.4:1.6;
    ctx.beginPath();ctx.arc(x,y,big?11:6.5,0,TAU);ctx.stroke();
    if(big){ctx.font='bold 11px Trebuchet MS';ctx.fillStyle='#ffd98a';ctx.strokeStyle='#000';ctx.lineWidth=3;ctx.strokeText('★ '+arenaDef.name,x+12,y+4);ctx.fillText('★ '+arenaDef.name,x+12,y+4);}
  }
  for(const c of campfires){if(c.enemy||(!c.found&&!c.lit))continue;const [x,y]=P(c.x,c.z);dot(x,y,c.lit?'#ff9a3c':'#8d8d8d',big?3:1.5);}
  for(const v of villageDefs){const [x,y]=P(v.x,v.z);ctx.fillStyle='#fff3d6';ctx.strokeStyle='#3a2a1a';ctx.lineWidth=1;ctx.beginPath();const s=big?6:4;ctx.moveTo(x,y-s);ctx.lineTo(x+s,y);ctx.lineTo(x+s*0.7,y);ctx.lineTo(x+s*0.7,y+s*0.8);ctx.lineTo(x-s*0.7,y+s*0.8);ctx.lineTo(x-s*0.7,y);ctx.lineTo(x-s,y);ctx.closePath();ctx.fill();ctx.stroke();
    if(big){ctx.font='bold 11.5px Trebuchet MS';ctx.fillStyle='#fff3d6';ctx.strokeStyle='#000';ctx.lineWidth=3;ctx.strokeText(v.name,x+8,y+4);ctx.fillText(v.name,x+8,y+4);}}
  for(const b of bosses){if(!b.alive)continue;const [x,y]=P(b.pos.x,b.pos.z);ctx.font=`${big?17:11}px sans-serif`;ctx.fillStyle='#ff5238';ctx.textAlign='center';ctx.fillText('☠',x,y+5);ctx.textAlign='left';}
  for(const l of lanterns){const [x,y]=P(l.x,l.z);ctx.fillStyle=l.lit?'#ffd166':'#9ff6ff';ctx.strokeStyle='#0b1020';ctx.lineWidth=1;const s=big?7:5;
    ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*0.8,y);ctx.lineTo(x,y+s);ctx.lineTo(x-s*0.8,y);ctx.closePath();ctx.fill();ctx.stroke();}
  for(const q of players){const [x,y]=P(q.pos.x,q.pos.z),f=q.facing,s=big?8:5.5;
    ctx.fillStyle=q.idx===0?'#4fd1c1':'#f5a65b';ctx.strokeStyle='#000';ctx.lineWidth=1.2;
    ctx.beginPath();ctx.moveTo(x+Math.sin(f)*s,y+Math.cos(f)*s);ctx.lineTo(x+Math.sin(f+2.5)*s*0.8,y+Math.cos(f+2.5)*s*0.8);ctx.lineTo(x+Math.sin(f-2.5)*s*0.8,y+Math.cos(f-2.5)*s*0.8);ctx.closePath();ctx.fill();ctx.stroke();}
}
const MINI_VIEW=185;
function drawMini(ctx,p){
  const W=124,mpp=S/MAPPX,span=MINI_VIEW*2/mpp,sx=(p.pos.x+HALF)/mpp-span/2,sy=(p.pos.z+HALF)/mpp-span/2;
  ctx.save();ctx.fillStyle='#143a5c';ctx.fillRect(0,0,W,W);ctx.beginPath();ctx.arc(62,62,62,0,TAU);ctx.clip();
  ctx.drawImage(mapCanvas,sx,sy,span,span,0,0,W,W);
  const P=(x,z)=>[((x-p.pos.x)/(MINI_VIEW*2)+0.5)*W,((z-p.pos.z)/(MINI_VIEW*2)+0.5)*W];
  mapMarkers(ctx,P,W/(MINI_VIEW*2),false);ctx.restore();
}
function renderStagePicker(){
  const wrap=document.getElementById('stageBar');if(!wrap)return;
  wrap.innerHTML=STAGES.map((s,i)=>`<button type="button" class="sbtn${i===curStage?' active':''}" data-stage="${i}">${s.icon} <b>${s.num}.</b> ${s.name.replace(' Era','')}</button>`).join('');
  wrap.querySelectorAll('.sbtn').forEach(btn=>{
    btn.onclick=()=>{
      const idx=Number(btn.dataset.stage);
      if(idx!==curStage)loadStage(idx);
    };
  });
}
function drawWorldMap(){
  renderStagePicker();
  const cv=document.getElementById('worldmap');if(!cv)return;const ctx=cv.getContext('2d'),W=cv.width;
  ctx.drawImage(mapCanvas,0,0,W,W);
  const P=(x,z)=>[(x+HALF)/S*W,(z+HALF)/S*W];mapMarkers(ctx,P,W/S,true);
  const ql=document.getElementById('questlog'),st=S_DEF();
  const act=QUESTS.filter(q=>q.state==='active'),av=villageDefs.filter(v=>QUESTS.some(q=>q.v===v.id&&q.state==='avail'));
  const phaseTxt=stageState.phase==='beacons'?`Light Beacons (${lanterns.filter(l=>l.lit).length}/${lanterns.length})`
    :stageState.phase==='challenge'?`⚡ ${st.challenge.title} (${challengeRemaining()} left)`
    :stageState.phase==='boss'?`☠ Defeat ${st.boss.name} at ${st.arena.name}`
    :`🌀 Step into the Time Portal at ${st.arena.name}!`;
  const memHTML=unlockedMemories.length
    ? unlockedMemories.slice(-4).map(m=>`<div class="ql"><b>✦ ${m.name}</b><br><small>${m.text}</small></div>`).join('')
    : `<div class="ql"><small>${st.lore}</small></div>`;
  ql.innerHTML=`<h3>${st.icon} Stage ${st.num}/5 · ${st.name}</h3><div class="ql"><b>Objective:</b> <span>${phaseTxt}</span><br><small>${st.lore}</small></div>`
    +`<h3>📜 Era Quests</h3>`+(act.length?act.map(q=>`<div class="ql"><b>${q.title}</b> <span>${questProgress(q)}/${q.n}</span><br><small>${q.desc}</small></div>`).join(''):`<div class="ql"><small>Talk to <b style="color:#ffd166">!</b> guides in ${av.slice(0,3).map(v=>v.name).join(', ')} or head straight for the 3 Beacons!</small></div>`)
    +`<h3>💛 Sibling Memories (${unlockedMemories.length})</h3>`+memHTML
    +`<h3>⚔ Era Arsenal</h3>`+players.map(p=>`<div class="ql"><b style="color:${p.css}">${p.name} (${p.title})</b> · ${p.coins} 🪙<br><small>${p.weapons.map((w,i)=>(i===p.wi?'▶ ':'')+wName(w.id,w.lvl)).join(' · ')}</small></div>`).join('');
}
function heartsHTML(hp,max){let s='';for(let i=0;i<max/2;i++){const v=hp-i*2;s+=`<span class="heart ${v>=2?'full':v===1?'half':'empty'}">♥</span>`;}return s;}
function invHTML(p){
  const iv=p.inv,w=p.weapons[p.wi],W=WEAPONS[w.id]||WEAPONS.club;
  const ic=p.role==='mage'?'🪄':W.kind==='gun'?'🔫':W.kind==='bow'||W.kind==='crossbow'?'🏹':W.kind==='sling'?'🪨':'⚔';
  let s=`<div>${ic} ${wName(w.id,w.lvl)} <span style="color:#b9b4a6;font-size:12px">${p.weapons.length>1?`(${p.wi+1}/${p.weapons.length})`:''}</span> · <b>🪙 ${p.coins}</b></div><div>`;
  const food=FOODS.filter(t=>iv[t]>0).map(t=>`${ITEM[t].icon}${iv[t]}`);if(iv.meals.length)food.push(`🍲${iv.meals.length}`);
  for(const t of ['potion','tonic'])if(iv[t]>0)food.push(`${ITEM[t].icon}${iv[t]}`);
  s+=(food.join(' ')||'<span style="color:#b9b4a6">no food</span>')+'</div><div>';
  s+=MATS.filter(t=>iv[t]>0||t==='wood'||t==='flint').map(t=>`${ITEM[t].icon}${iv[t]}`).join(' ')+'</div>';
  return s;
}
function questHTML(){
  const act=QUESTS.filter(q=>q.state==='active').slice(0,4);
  if(!act.length)return '';
  return act.map(q=>{const pr=questProgress(q),done=pr>=q.n;return `<div class="${done?'qd':''}">${done?'✔':'◆'} ${q.title} <span>${done?'return':pr+'/'+q.n}</span></div>`;}).join('');
}
function updateHUD(p,dt=0.016){
  const h=huds[p.idx],st=S_DEF();
  setText(h,'hearts',h.hearts,heartsHTML(p.hp,p.maxHp),true);
  h.stam.style.width=(p.maxStamina*1.2)+'px';h.fill.style.width=(p.stamina/p.maxStamina*100)+'%';h.stam.classList.toggle('ex',p.exhausted);h.stam.classList.toggle('tonic',p.tonicT>0);
  const pct=clamp((1-p.abilityCd/p.abilityMaxCd)*100,0,100);
  h.afill.style.width=pct+'%';
  h.abil.classList.toggle('ready',p.abilityCd<=0);
  const abIcon=p.role==='mage'?'✦':'🌿';
  const abLbl=p.abilityCd<=0?`${abIcon} ${p.abilityName} [${keyLabel(p,'ability')}]`:`${abIcon} ${p.abilityName} · ${p.abilityCd.toFixed(1)}s`;
  setText(h,'ab',h.atxt,abLbl,false);
  h.bond.style.display=p.bonded?'inline-block':'none';

  setText(h,'inv',h.inv,invHTML(p),true);
  const qh=questHTML();setText(h,'q',h.quests,qh,true);h.quests.style.display=qh?'block':'none';

  // Stage-aware compass objective: Beacons -> Challenge Arena -> Boss -> Exit Time Portal
  let tgt=null,label='';
  if(stageState.phase==='beacons'){
    let bd=1e9;for(const l of lanterns){if(l.lit)continue;const d=Math.hypot(l.x-p.pos.x,l.z-p.pos.z);if(d<bd){bd=d;tgt=l;}}
    if(tgt)label=`${tgt.name} · ${Math.round(bd)} m`;
  } else if(stageState.phase==='challenge'&&arenaDef){
    tgt=arenaDef;const d=Math.hypot(tgt.x-p.pos.x,tgt.z-p.pos.z);
    label=`⚡ ${st.challenge.title} (${challengeRemaining()} left) · ${Math.round(d)} m`;
  } else if(stageState.phase==='boss'&&stageState.bossEntity){
    tgt={x:stageState.bossEntity.pos.x,z:stageState.bossEntity.pos.z};const d=Math.hypot(tgt.x-p.pos.x,tgt.z-p.pos.z);
    label=`☠ ${st.boss.name} · ${Math.round(d)} m`;
  } else if(stageState.phase==='portal'&&exitPortal){
    tgt=exitPortal;const d=Math.hypot(tgt.x-p.pos.x,tgt.z-p.pos.z);
    const next=STAGES[curStage+1];
    label=`🌀 ${next?'Portal → '+next.name:'Victory Gate'} · ${Math.round(d)} m`;
  }
  if(tgt){
    const dx=tgt.x-p.pos.x,dz=tgt.z-p.pos.z,fx=dx*Math.cos(p.camYaw)-dz*Math.sin(p.camYaw),fy=-dx*Math.sin(p.camYaw)-dz*Math.cos(p.camYaw);
    h.arrow.style.transform=`rotate(${Math.atan2(fx,fy)}rad)`;setText(h,'ct',h.ctext,label);
  } else {h.arrow.style.transform='';setText(h,'ct',h.ctext,'Stage Clear ✦');}

  const litBadge=stageState.phase==='beacons'?`${st.icon} Stage ${st.num}/5 · ${lanterns.filter(l=>l.lit).length}/${lanterns.length} Beacons`
    :stageState.phase==='challenge'?`${st.icon} Stage ${st.num}/5 · ⚡ Challenge (${challengeRemaining()})`
    :stageState.phase==='boss'?`${st.icon} Stage ${st.num}/5 · ☠ Boss Fight`
    :`${st.icon} Stage ${st.num}/5 · 🌀 Time Portal`;
  setText(h,'lit',h.lit,litBadge);
  setText(h,'clock',h.clock,clockText()+' · '+(BIOME_NAME[p.biome]||st.name));
  drawMini(h.mini,p);

  let boss=null;for(const b of bosses){if(!b.alive)continue;if(Math.hypot(b.pos.x-p.pos.x,b.pos.z-p.pos.z)<68){boss=b;break;}}
  h.boss.style.display=boss?'block':'none';if(boss){setText(h,'bn',h.bname,`${boss.T.name} — ${st.boss.title}`);h.bbar.style.width=(boss.hp/boss.maxHp*100)+'%';}
  const pr=p.downed?'':p.prompt||'';setText(h,'pr',h.prompt,pr,true);h.prompt.style.display=pr?'block':'none';
  if(p.toastT>0){p.toastT-=dt;if(p.toastT<=0)h.toast.style.opacity=0;}
  if(h.bannerT>0){h.bannerT-=dt;if(h.bannerT<=0)h.banner.style.opacity=0;}
  h.vign.style.opacity=(p.hurtFlash/0.4*0.8).toFixed(2);
  const o=players[1-p.idx];
  h.downed.style.display=p.downed?'flex':'none';
  if(p.downed)setText(h,'dn',h.downed,o.downed?'You both fell…':`You're down!<br>${o.name} can revive you by standing close and holding interact.`,true);
  const L=KB[p.idx].L,abShort=p.role==='mage'?'Nova':'Heal';
  setText(h,'keys',h.keys,p.usingPad?`${keyLabel(p,'jump')} jump · ${keyLabel(p,'attack')} ${p.role==='mage'?'cast':'attack'} · ${keyLabel(p,'ability')} ${abShort} · ${keyLabel(p,'interact')} use · ${keyLabel(p,'eat')} eat · ${keyLabel(p,'swap')} swap`:`${L.jump} jump · ${L.attack} ${p.role==='mage'?'cast':'attack'} · ${L.ability} ${abShort} · ${L.interact} use · ${L.eat} eat · ${L.swap} swap · Esc map`);
}
