// ============================================================ quests, NPCs, traders
const GIVERS={hearth:'Elder Maren',forest:'Ranger Odo',desert:'Sefa the Caravan Queen',marsh:'Ysolde the Bog Witch',frost:'Jarl Hilde',ember:'Brannoc the Smith'};
const TRADERS={hearth:'Pip the Peddler',forest:'Fern',desert:'Old Kadir',marsh:'Mossbeard',frost:'Sigrun',ember:'Ashka'};
const LM=id=>landmarkDefs.find(l=>l.id===id);
const QUESTS=[
  {id:'h1',v:'hearth',title:'Kindling',desc:'Light 2 campfires out in the wilds.',type:'fires',n:2,reward:{coins:20,items:{potion:2}}},
  {id:'h2',v:'hearth',title:'Thorns in the Meadow',desc:'Defeat 6 Thornlings.',type:'kill',target:'thornling',n:6,reward:{coins:15,weapon:'iron'}},
  {id:'h3',v:'hearth',title:'Boar Hunt',desc:'Bring Maren 4 🍖 meat. Bristleback boars roam the meadows.',type:'gather',target:'meat',n:4,reward:{coins:20,weapon:'bow'}},
  {id:'h4',v:'hearth',title:'First Light',desc:'Light the Glade Lantern together.',type:'lantern',target:'Glade Lantern',n:1,reward:{coins:30,items:{honey:2}}},
  {id:'h5',v:'hearth',title:'The Old Watchtower',desc:'Reach the Old Watchtower.',type:'visit',target:'tower',n:1,reward:{coins:25,items:{tonic:2}}},
  {id:'h6',v:'hearth',title:'Night Watch',desc:'Defeat 5 Bone Archers. They only walk at night.',type:'kill',target:'skeleton',n:5,reward:{coins:50,hearts:1}},
  {id:'h7',v:'hearth',title:'Lanternfall',desc:'Light all eight lanterns of the isle.',type:'lanterns',n:8,reward:{coins:250,items:{goldapple:3}}},
  {id:'f1',v:'forest',title:'Webbed Woods',desc:'Defeat 5 Gloom Spiders in the Gloomwood.',type:'kill',target:'spider',n:5,reward:{coins:20,weapon:'axe'}},
  {id:'f2',v:'forest',title:'Berry Basket',desc:'Bring Odo 8 🫐 berries.',type:'gather',target:'berry',n:8,reward:{coins:15,items:{honey:3}}},
  {id:'f3',v:'forest',title:'The Hollow Oak',desc:'Find the Hollow Oak, oldest tree in the Gloomwood.',type:'visit',target:'hollowoak',n:1,reward:{coins:30,weapon:'spear'}},
  {id:'f4',v:'forest',title:'King of Brambles',desc:'Defeat the Bramble King in his thorny lair.',type:'boss',target:'brambleking',n:1,reward:{coins:60,hearts:1}},
  {id:'d1',v:'desert',title:'Scuttle Season',desc:'Defeat 6 Sand Scuttlers.',type:'kill',target:'scuttler',n:6,reward:{coins:30,items:{tonic:2}}},
  {id:'d2',v:'desert',title:'The Caravan Idol',desc:'Recover the golden idol lost at the Oasis Ruins.',type:'fetch',target:'oasis',n:1,reward:{coins:30,weapon:'daggers'}},
  {id:'d3',v:'desert',title:'Water of Life',desc:'Bring Sefa 5 🌵 cactus fruit.',type:'gather',target:'cactus',n:5,reward:{coins:25,items:{potion:2}}},
  {id:'d4',v:'desert',title:'The Walking Mountain',desc:'Topple the Dune Colossus.',type:'boss',target:'colossus',n:1,reward:{coins:80,weapon:'stormbow'}},
  {id:'m1',v:'marsh',title:'Root Remedy',desc:'Bring Ysolde 6 🌿 bogroot.',type:'gather',target:'herb',n:6,reward:{coins:10,items:{potion:3}}},
  {id:'m2',v:'marsh',title:'Toad Trouble',desc:'Defeat 5 Mire Toads.',type:'kill',target:'toad',n:5,reward:{coins:35}},
  {id:'m3',v:'marsh',title:'The Sunken Bell',desc:'Fetch the bell-clapper from the Drowned Chapel.',type:'fetch',target:'chapel',n:1,reward:{coins:30,weapon:'maul'}},
  {id:'m4',v:'marsh',title:'Mother of the Mire',desc:'Defeat the Bog Mother.',type:'boss',target:'bogmother',n:1,reward:{coins:80,weapon:'starstaff'}},
  {id:'r1',v:'frost',title:'Wolves at the Gate',desc:'Defeat 6 Frost Wolves.',type:'kill',target:'wolf',n:6,reward:{coins:30,items:{potion:2}}},
  {id:'r2',v:'frost',title:'Crystal Song',desc:'Bring Hilde 4 💎 frost crystals.',type:'gather',target:'crystal',n:4,reward:{coins:20,weapon:'frostbrand'}},
  {id:'r3',v:'frost',title:'The Frozen Spire',desc:'Reach the Frozen Spire.',type:'visit',target:'spire',n:1,reward:{coins:40,items:{tonic:2}}},
  {id:'r4',v:'frost',title:'Howl of the Alpha',desc:'Defeat the Frost Alpha.',type:'boss',target:'alpha',n:1,reward:{coins:80,hearts:1}},
  {id:'e1',v:'ember',title:'Imps!',desc:'Defeat 6 Ember Imps.',type:'kill',target:'imp',n:6,reward:{coins:40}},
  {id:'e2',v:'ember',title:'Heart of the Mountain',desc:'Bring Brannoc 4 🔶 emberstone.',type:'gather',target:'ember',n:4,reward:{coins:20,weapon:'emberblade'}},
  {id:'e3',v:'ember',title:'The Obsidian Gate',desc:'Reach the Obsidian Gate.',type:'visit',target:'gate',n:1,reward:{coins:50,items:{goldapple:1}}},
  {id:'e4',v:'ember',title:"Titan's Fall",desc:'Defeat the Magma Titan.',type:'boss',target:'titan',n:1,reward:{coins:120,hearts:1}},
];
for(const q of QUESTS){q.state='locked';q.prog=0;}
for(const v of villageDefs){const f=QUESTS.find(q=>q.v===v.id);if(f)f.state='avail';}
const SHOPS={
  hearth:[{item:'potion',price:12},{item:'tonic',price:10},{item:'wood',n:3,price:4},{item:'flint',n:2,price:4},{weapon:'iron',price:25},{weapon:'bow',price:35},{upgrade:true},{brew:true}],
  forest:[{item:'potion',price:12},{item:'honey',price:8},{weapon:'axe',price:30},{weapon:'spear',price:30},{upgrade:true}],
  desert:[{item:'tonic',price:10},{item:'cactus',n:2,price:6},{weapon:'daggers',price:30},{weapon:'cutlass',price:70},{upgrade:true}],
  marsh:[{item:'potion',price:10},{brew:true},{item:'herb',n:2,price:6},{weapon:'maul',price:60},{upgrade:true}],
  frost:[{item:'potion',price:14},{item:'crystal',price:12},{weapon:'crystalfangs',price:90},{weapon:'frostbrand',price:120},{upgrade:true}],
  ember:[{item:'potion',price:14},{item:'ember',price:14},{weapon:'maul',price:60},{weapon:'emberblade',price:120},{upgrade:true}],
};
const npcs=[];
function initNPCs(){
  const pal=[[0x6a4c93,0xf2e6cf,0xbdbdbd],[0x3f6a3a,0x8a6440,0x5a3b22],[0xd9a441,0x7a2e22,0x1d1a22],[0x4a5a3a,0x9a6aa8,0x2a2a2a],[0x2b4c7e,0xeef3f8,0xd8c870],[0x7a2e22,0x3a3330,0x1d1a22]];
  villageDefs.forEach((v,i)=>{
    for(const role of ['quest','shop']){
      const c=pal[i%pal.length],m=makeHero(role==='quest'?c[0]:0x8a6a3a,role==='quest'?c[1]:0x3a5a3a,c[2]);m.weapon.visible=false;
      const ox=role==='quest'?-5:5,oz=role==='quest'?4:-4,x=v.x+ox,z=v.z+oz,y=heightAt(x,z);
      m.root.position.set(x,y,z);m.root.rotation.y=Math.atan2(v.x-x,v.z-z);scene.add(m.root);addCollider(x,z,0.5,y+2);
      const mark=textSprite(role==='quest'?'!':'🪙',role==='quest'?'#ffd166':'#ffe9a8',role==='quest'?90:60);mark.scale.set(1.3,1.3,1);mark.position.set(x,y+2.6,z);scene.add(mark);
      npcs.push({role,v,name:role==='quest'?GIVERS[v.id]:TRADERS[v.id],x,z,y,m,mark,shopIdx:[0,0],markTxt:''});
    }
  });
}
function setMark(n,txt,col){if(n.markTxt===txt)return;n.markTxt=txt;scene.remove(n.mark);n.mark=textSprite(txt,col,txt==='🪙'?60:90);n.mark.scale.set(1.3,1.3,1);n.mark.position.set(n.x,n.y+2.6,n.z);scene.add(n.mark);}
function questsOf(vid){return QUESTS.filter(q=>q.v===vid);}
function countBoth(type){return players.reduce((s,p)=>s+(p.inv[type]||0),0);}
function questProgress(q){
  if(q.type==='gather')return Math.min(q.n,countBoth(q.target));
  if(q.type==='fires')return Math.min(q.n,campfires.filter(c=>c.lit&&!c.village&&!lanterns.some(l=>l.fire===c)).length);
  if(q.type==='lanterns')return lanterns.filter(l=>l.lit).length;
  if(q.type==='lantern')return lanterns.some(l=>l.name===q.target&&l.lit)?1:0;
  if(q.type==='boss')return bosses.some(b=>b.type===q.target&&b.defeated)?1:0;
  return q.prog;
}
function questDone(q){return questProgress(q)>=q.n;}
function questEvent(kind,arg){
  for(const q of QUESTS){if(q.state!=='active')continue;
    if(kind==='kill'&&q.type==='kill'&&q.target===arg)q.prog=Math.min(q.n,q.prog+1);
    if(kind==='visit'&&q.type==='visit'&&q.target===arg)q.prog=1;
    if(kind==='fetch'&&q.type==='fetch'&&q.id===arg)q.prog=1;
  }
}
function questTarget(q){
  if(q.type==='visit'){const l=LM(q.target);return l&&{x:l.x,z:l.z,label:l.name};}
  if(q.type==='fetch'){if(q.prog)return null;const l=LM(q.target);return l&&{x:l.x,z:l.z,label:l.name};}
  if(q.type==='boss'){const b=bosses.find(b=>b.type===q.target);return b&&!b.defeated&&{x:b.lair.x,z:b.lair.z,label:b.T.name};}
  if(q.type==='lantern'){const l=lanterns.find(l=>l.name===q.target);return l&&{x:l.x,z:l.z,label:l.name};}
  return null;
}
function acceptQuest(q){
  q.state='active';q.prog=0;
  if(q.type==='fetch'){const l=LM(q.target),a=rand()*TAU;q.relic=addPickup('relic',l.x+Math.cos(a)*3,l.z+Math.sin(a)*3,false,{quest:q.id});}
  toastAll(`📜 New quest: <b>${q.title}</b><br><span style="font-size:15px">${q.desc}</span>`,4.5);
}
function rewardText(r){const a=[];if(r.coins)a.push(`${r.coins} 🪙`);if(r.items)for(const [k,n] of Object.entries(r.items))a.push(`${n} ${ITEM[k].icon}`);if(r.weapon)a.push(wName(r.weapon));if(r.hearts)a.push(`+${r.hearts} ♥ max`);return a.join(' · ');}
function completeQuest(q){
  q.state='done';const r=q.reward;
  if(q.type==='gather'){let need=q.n;for(const p of players){const t=Math.min(need,p.inv[q.target]||0);p.inv[q.target]-=t;need-=t;}}
  if(q.type==='fetch')for(const p of players)p.inv.relic=Math.max(0,(p.inv.relic||0)-1);
  for(const p of players){p.coins+=r.coins||0;if(r.items)for(const [k,n] of Object.entries(r.items))p.inv[k]=(p.inv[k]||0)+n;
    if(r.weapon)giveWeapon(p,r.weapon,true);if(r.hearts){p.maxHp=Math.min(MAX_HP,p.maxHp+2*r.hearts);p.hp=p.maxHp;}}
  stats.quests++;
  toastAll(`✔ Quest complete: <b>${q.title}</b><br><span style="font-size:15px">Each of you got ${rewardText(r)}</span>`,4.5);
  const list=questsOf(q.v),i=list.indexOf(q);if(list[i+1]&&list[i+1].state==='locked')list[i+1].state='avail';
}
function updateQuests(){
  for(const q of QUESTS){
    if(q.state==='active'&&q.type==='visit'){const l=LM(q.target);if(l&&players.some(p=>Math.hypot(p.pos.x-l.x,p.pos.z-l.z)<16)){q.prog=1;}}
    if(q.state==='active'&&q.type!=='gather'&&questDone(q)&&!q.toldReady){q.toldReady=true;toastAll(`📜 <b>${q.title}</b> done!<br><span style="font-size:15px">Return to ${GIVERS[q.v]} in ${villageDefs.find(v=>v.id===q.v).name}.</span>`,4);}
  }
  for(const n of npcs){
    if(n.role==='shop'){setMark(n,'🪙','#ffe9a8');continue;}
    const list=questsOf(n.v.id),ready=list.find(q=>q.state==='active'&&questDone(q)),av=list.find(q=>q.state==='avail');
    if(ready)setMark(n,'?','#7dffb0');else if(av)setMark(n,'!','#ffd166');else setMark(n,'…','#b9b4a6');
    n.mark.position.y=n.y+2.6+Math.sin(performance.now()/300)*0.12;
  }
}
// interaction with an NPC: returns the prompt html
function npcPrompt(p,n,inp){
  const key=keyLabel(p,'interact'),sw=keyLabel(p,'swap');
  if(n.role==='quest'){
    const list=questsOf(n.v.id),ready=list.find(q=>q.state==='active'&&questDone(q)),av=list.find(q=>q.state==='avail'),act=list.find(q=>q.state==='active');
    if(ready){if(inp.interactPressed)completeQuest(ready);return `<b>${key}</b> Hand in “${ready.title}” to ${n.name}`;}
    if(av){if(inp.interactPressed)acceptQuest(av);return `<b>${key}</b> Talk to ${n.name} · new quest`;}
    if(act){if(inp.interactPressed)toast(p,`${n.name}: “${act.desc}” (${questProgress(act)}/${act.n})`,3.5);return `${n.name} · “${act.title}” ${questProgress(act)}/${act.n}`;}
    if(inp.interactPressed)toast(p,`${n.name}: “Thank you, friends. The isle owes you.”`);return `${n.name} · nothing more to ask`;
  }
  const offers=SHOPS[n.v.id],o=players[1-p.idx];let idx=n.shopIdx[p.idx]%offers.length;
  if(inp.swapPressed){idx=(idx+1)%offers.length;n.shopIdx[p.idx]=idx;p.swapUsed=true;}
  const of=offers[idx],shared=Math.hypot(o.pos.x-p.pos.x,o.pos.z-p.pos.z)<8&&!o.downed;
  let label,can=false,act=null;
  if(of.item){const nn=of.n||1;label=`Buy ${nn} ${ITEM[of.item].icon} ${ITEM[of.item].label} · ${of.price} 🪙`;can=p.coins>=of.price;act=()=>{p.coins-=of.price;p.inv[of.item]=(p.inv[of.item]||0)+nn;toast(p,`Bought ${nn} ${ITEM[of.item].icon} ${ITEM[of.item].label}`,1.6);};}
  else if(of.weapon){const has=p.weapons.some(w=>w.id===of.weapon);label=`${has?'(owned) ':''}Buy ${wName(of.weapon)} · ${of.price} 🪙`;can=!has&&p.coins>=of.price;act=()=>{p.coins-=of.price;giveWeapon(p,of.weapon);};}
  else if(of.brew){label=`Brew 🧪 Health potion · 3 🌿`;const have=(p.inv.herb||0)+(shared?(o.inv.herb||0):0);can=have>=3;act=()=>{takeItems('herb',3,p,shared?o:null);p.inv.potion=(p.inv.potion||0)+1;toast(p,'Brewed a 🧪 health potion',1.6);};}
  else if(of.upgrade){const w=p.weapons[p.wi];
    if(w.lvl>=3){label=`${wName(w.id,w.lvl)} is fully upgraded`;}
    else{const c=UPGRADE_COST[w.lvl],have=(p.inv[c.mat]||0)+(shared?(o.inv[c.mat]||0):0);label=`Upgrade ${wName(w.id,w.lvl)} → +${w.lvl+1} · ${c.n} ${ITEM[c.mat].icon} + ${c.coins} 🪙`;can=have>=c.n&&p.coins>=c.coins;
      act=()=>{takeItems(c.mat,c.n,p,shared?o:null);p.coins-=c.coins;w.lvl++;burst(p.pos.x,p.pos.y+1.4,p.pos.z,0xffd166,20,4,0.8);toast(p,`Upgraded to ${wName(w.id,w.lvl)}!`,2.2);};}}
  if(inp.interactPressed){if(can&&act)act();else toast(p,'You can’t afford that yet.',1.4);}
  return `🛒 ${n.name} · you have ${p.coins} 🪙<br><b>${key}</b> ${label}<br><span style="font-size:12px;color:#b9b4a6"><b>${sw}</b> next offer (${idx+1}/${offers.length})</span>`;
}
