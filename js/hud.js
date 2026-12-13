// ============================================================ HUD, minimap, world map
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

// base map image of the whole island
const MAPPX=640,mapCanvas=document.createElement('canvas');mapCanvas.width=mapCanvas.height=MAPPX;
{
  const c=mapCanvas.getContext('2d'),img=c.createImageData(MAPPX,MAPPX);
  const BC={meadow:[92,160,70],forest:[56,118,52],desert:[222,190,120],marsh:[96,110,62],frost:[220,230,236],ember:[70,58,52]};
  for(let py=0;py<MAPPX;py++)for(let px=0;px<MAPPX;px++){
    const x=-HALF+(px+0.5)*S/MAPPX,z=-HALF+(py+0.5)*S/MAPPX,h=heightAt(x,z),hs=clamp(1+(heightAt(x-3,z-3)-h)*0.06,0.7,1.3);
    let col;
    if(h<-3)col=[34,86,132];else if(h<WATER)col=[56,128,178];else{const b=biomeAt(x,z);
      col=h<1.1&&b!=='marsh'?[220,203,145]:(b==='ember'&&lavaAt(x,z))?[255,110,30]:h>46&&b!=='desert'?[238,240,244]:BC[b].slice();col=col.map(v=>clamp(v*hs,0,255));}
    const i=(py*MAPPX+px)*4;img.data[i]=col[0];img.data[i+1]=col[1];img.data[i+2]=col[2];img.data[i+3]=255;
  }
  c.putImageData(img,0,0);
}
function mapMarkers(ctx,P,sc,big){
  const dot=(x,y,c,r)=>{ctx.fillStyle=c;ctx.fillRect(x-r,y-r,r*2,r*2);};
  for(const c of campfires){if(c.enemy||(!c.found&&!c.lit))continue;const [x,y]=P(c.x,c.z);dot(x,y,c.lit?'#ff9a3c':'#8d8d8d',big?3:1.5);}
  for(const v of villageDefs){const [x,y]=P(v.x,v.z);ctx.fillStyle='#fff3d6';ctx.strokeStyle='#3a2a1a';ctx.lineWidth=1;ctx.beginPath();const s=big?6:4;ctx.moveTo(x,y-s);ctx.lineTo(x+s,y);ctx.lineTo(x+s*0.7,y);ctx.lineTo(x+s*0.7,y+s*0.8);ctx.lineTo(x-s*0.7,y+s*0.8);ctx.lineTo(x-s*0.7,y);ctx.lineTo(x-s,y);ctx.closePath();ctx.fill();ctx.stroke();
    if(big){ctx.font='bold 12px Trebuchet MS';ctx.fillStyle='#fff3d6';ctx.strokeStyle='#000';ctx.lineWidth=3;ctx.strokeText(v.name,x+8,y+4);ctx.fillText(v.name,x+8,y+4);}}
  for(const b of bosses){if(b.defeated)continue;const [x,y]=P(b.lair.x,b.lair.z);ctx.font=`${big?16:10}px sans-serif`;ctx.fillStyle='#ff6a5a';ctx.textAlign='center';ctx.fillText('☠',x,y+4);ctx.textAlign='left';}
  for(const q of QUESTS){if(q.state!=='active')continue;const t=questTarget(q);if(!t)continue;let [x,y]=P(t.x,t.z);
    if(!big){const cx=62,cy=62,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy);if(d>56){x=cx+dx/d*56;y=cy+dy/d*56;}}
    ctx.fillStyle='#ffe14d';ctx.strokeStyle='#000';ctx.lineWidth=1.2;ctx.beginPath();const s=big?7:4.5;for(let k=0;k<10;k++){const a=k/10*TAU-Math.PI/2,r=k%2?s*0.45:s;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.stroke();}
  for(const l of lanterns){const [x,y]=P(l.x,l.z);ctx.fillStyle=l.lit?'#ffd166':'#9ff6ff';ctx.strokeStyle='#0b1020';ctx.lineWidth=1;const s=big?7:5;
    ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*0.8,y);ctx.lineTo(x,y+s);ctx.lineTo(x-s*0.8,y);ctx.closePath();ctx.fill();ctx.stroke();}
  for(const q of players){const [x,y]=P(q.pos.x,q.pos.z),f=q.facing,s=big?8:5.5;
    ctx.fillStyle=q.idx===0?'#4fd1c1':'#f5a65b';ctx.strokeStyle='#000';ctx.lineWidth=1.2;
    ctx.beginPath();ctx.moveTo(x+Math.sin(f)*s,y+Math.cos(f)*s);ctx.lineTo(x+Math.sin(f+2.5)*s*0.8,y+Math.cos(f+2.5)*s*0.8);ctx.lineTo(x+Math.sin(f-2.5)*s*0.8,y+Math.cos(f-2.5)*s*0.8);ctx.closePath();ctx.fill();ctx.stroke();}
}
const MINI_VIEW=180;
function drawMini(ctx,p){
  const W=124,mpp=S/MAPPX,span=MINI_VIEW*2/mpp,sx=(p.pos.x+HALF)/mpp-span/2,sy=(p.pos.z+HALF)/mpp-span/2;
  ctx.save();ctx.fillStyle='#1d5a86';ctx.fillRect(0,0,W,W);ctx.beginPath();ctx.arc(62,62,62,0,TAU);ctx.clip();
  ctx.drawImage(mapCanvas,sx,sy,span,span,0,0,W,W);
  const P=(x,z)=>[((x-p.pos.x)/(MINI_VIEW*2)+0.5)*W,((z-p.pos.z)/(MINI_VIEW*2)+0.5)*W];
  mapMarkers(ctx,P,W/(MINI_VIEW*2),false);ctx.restore();
}
function drawWorldMap(){
  const cv=document.getElementById('worldmap');if(!cv)return;const ctx=cv.getContext('2d'),W=cv.width;
  ctx.drawImage(mapCanvas,0,0,W,W);
  const P=(x,z)=>[(x+HALF)/S*W,(z+HALF)/S*W];mapMarkers(ctx,P,W/S,true);
  const ql=document.getElementById('questlog');
  const act=QUESTS.filter(q=>q.state==='active'),av=villageDefs.filter(v=>QUESTS.some(q=>q.v===v.id&&q.state==='avail'));
  const memHTML=unlockedMemories.length
    ? unlockedMemories.map(m=>`<div class="ql"><b>✦ ${m.name}</b><br><small>${m.text}</small></div>`).join('')
    : `<div class="ql"><small>${STORY_BACKSTORY}</small></div>`;
  ql.innerHTML=`<h3>📜 Quests · ${stats.quests}/${QUESTS.length} done</h3>`+(act.length?act.map(q=>`<div class="ql"><b>${q.title}</b> <span>${questProgress(q)}/${q.n}</span><br><small>${q.desc} · from ${GIVERS[q.v]}</small></div>`).join(''):'<div class="ql"><small>No active quests. Talk to people marked <b style="color:#ffd166">!</b> in villages.</small></div>')
    +(av.length?`<div class="ql"><small>New quests waiting in: ${av.map(v=>v.name).join(', ')}</small></div>`:'')
    +`<h3>💛 Sibling Memories (${unlockedMemories.length}/${lanterns.length})</h3>`+memHTML
    +`<h3>⚔ Gear</h3>`+players.map(p=>`<div class="ql"><b style="color:${p.css}">${p.name} (${p.title})</b> · ${p.coins} 🪙<br><small>${p.weapons.map((w,i)=>(i===p.wi?'▶ ':'')+wName(w.id,w.lvl)).join(' · ')}</small></div>`).join('');
}
function heartsHTML(hp,max){let s='';for(let i=0;i<max/2;i++){const v=hp-i*2;s+=`<span class="heart ${v>=2?'full':v===1?'half':'empty'}">♥</span>`;}return s;}
function invHTML(p){
  const iv=p.inv,w=p.weapons[p.wi],W=WEAPONS[w.id];
  const ic=p.role==='mage'?'🪄':W.kind==='bow'?'🏹':'⚔';
  let s=`<div>${ic} ${wName(w.id,w.lvl)} <span style="color:#b9b4a6;font-size:12px">${p.weapons.length>1?`(${p.wi+1}/${p.weapons.length})`:''}</span> · <b>🪙 ${p.coins}</b></div><div>`;
  const food=FOODS.filter(t=>iv[t]>0).map(t=>`${ITEM[t].icon}${iv[t]}`);if(iv.meals.length)food.push(`🍲${iv.meals.length}`);
  for(const t of ['potion','tonic'])if(iv[t]>0)food.push(`${ITEM[t].icon}${iv[t]}`);
  s+=(food.join(' ')||'<span style="color:#b9b4a6">no food</span>')+'</div><div>';
  s+=MATS.filter(t=>iv[t]>0||t==='wood'||t==='flint').map(t=>`${ITEM[t].icon}${iv[t]}`).join(' ')+(iv.relic?` 🏺${iv.relic}`:'')+'</div>';
  return s;
}
function questHTML(){
  const act=QUESTS.filter(q=>q.state==='active').slice(0,5);
  if(!act.length)return '';
  return act.map(q=>{const pr=questProgress(q),done=pr>=q.n;return `<div class="${done?'qd':''}">${done?'✔':'◆'} ${q.title} <span>${done?'return':pr+'/'+q.n}</span></div>`;}).join('');
}
function updateHUD(p,dt=0.016){
  const h=huds[p.idx];
  setText(h,'hearts',h.hearts,heartsHTML(p.hp,p.maxHp),true);
  h.stam.style.width=(p.maxStamina*1.2)+'px';h.fill.style.width=(p.stamina/p.maxStamina*100)+'%';h.stam.classList.toggle('ex',p.exhausted);h.stam.classList.toggle('tonic',p.tonicT>0);
  // signature ability bar & Kindred Bond badge
  const pct=clamp((1-p.abilityCd/p.abilityMaxCd)*100,0,100);
  h.afill.style.width=pct+'%';
  h.abil.classList.toggle('ready',p.abilityCd<=0);
  const abIcon=p.role==='mage'?'✦':'🌿';
  const abLbl=p.abilityCd<=0?`${abIcon} ${p.abilityName} [${keyLabel(p,'ability')}]`:`${abIcon} ${p.abilityName} · ${p.abilityCd.toFixed(1)}s`;
  setText(h,'ab',h.atxt,abLbl,false);
  h.bond.style.display=p.bonded?'inline-block':'none';

  setText(h,'inv',h.inv,invHTML(p),true);
  const qh=questHTML();setText(h,'q',h.quests,qh,true);h.quests.style.display=qh?'block':'none';
  let best=null,bd=1e9;for(const l of lanterns){if(l.lit)continue;const d=Math.hypot(l.x-p.pos.x,l.z-p.pos.z);if(d<bd){bd=d;best=l;}}
  if(best){const dx=best.x-p.pos.x,dz=best.z-p.pos.z,fx=dx*Math.cos(p.camYaw)-dz*Math.sin(p.camYaw),fy=-dx*Math.sin(p.camYaw)-dz*Math.cos(p.camYaw);
    h.arrow.style.transform=`rotate(${Math.atan2(fx,fy)}rad)`;setText(h,'ct',h.ctext,`${best.name} · ${Math.round(bd)} m`);}
  else{h.arrow.style.transform='';setText(h,'ct',h.ctext,'All lanterns lit ✦');}
  setText(h,'lit',h.lit,`✦ ${lanterns.filter(l=>l.lit).length} / ${lanterns.length} lanterns lit`);
  setText(h,'clock',h.clock,clockText()+' · '+BIOME_NAME[p.biome]);
  drawMini(h.mini,p);
  // boss bar
  let boss=null;for(const b of bosses){if(!b.alive)continue;if(Math.hypot(b.pos.x-p.pos.x,b.pos.z-p.pos.z)<48){boss=b;break;}}
  h.boss.style.display=boss?'block':'none';if(boss){setText(h,'bn',h.bname,boss.T.name);h.bbar.style.width=(boss.hp/boss.maxHp*100)+'%';}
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
