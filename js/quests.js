// ============================================================ quests, story lore, era NPCs, era traders
const STORY_BACKSTORY=`Ten winters ago, a temporal rift shattered Lanternfall Isle across five ages of history — from the Caveman Dawn of Flame to the Neon Singularity — leaving Wren (Sister · Mage) and Ash (Brother · Ranger) with only a split Kindred Charm and their parents' vow: “Never let the other walk in the dark.” Light all 3 Beacons in each era, conquer its Grand Challenge, defeat its Stage Boss, and step through the Time Portal together!`;
const BIOME_BANTER={
  forest:'Ash: “Watch the treeline — stay close behind my sightlines.” · Wren: “My staff reaches twice as far, little brother!”',
  desert:'Wren: “Heat’s rising across the dunes… my staff is humming.” · Ash: “Keep your stamina up — I’ve got Mending Breeze ready.”',
  marsh:'Ash: “Bogroot grows thick out here — good for brewing potions.” · Wren: “Just don’t sink up to your boots!”',
  frost:'Wren: “Brrr… freezing winds on the high peaks!” · Ash: “Stay near my campfire, sis. We climb together.”',
  ember:'Ash: “Watch the lava cracks ahead!” · Wren: “Stay close so our Kindred Bond holds — we’ve got this.”',
};
const unlockedMemories=[],seenBiomes=new Set(['meadow']);

const ERA_GIVERS={
  caveman:{hearth:'Shaman Ogg',forest:'Hunter Kora',desert:'Flint-Elder Zuk',marsh:'Bog-Seer Miri',frost:'Tusk-Chief Brakk',ember:'Ash-Keeper Tala'},
  ancient:{hearth:'Oracle Lyra',forest:'Ranger Leonidas',desert:'Queen Nefertis',marsh:'Scribe Herodotus',frost:'Strategos Ajax',ember:'Smith Hephaen'},
  medieval:{hearth:'Elder Maren',forest:'Warden Odo',desert:'Marshal Cedric',marsh:'Witch Ysolde',frost:'Jarl Hilde',ember:'Forgemaster Brannoc'},
  modern:{hearth:'Commander Vance',forest:'Chief Ramirez',desert:'Captain Brooks',marsh:'Dr. Patel',frost:'Colonel Frost',ember:'Engineer Novak'},
  future:{hearth:'Archivist Nova-9',forest:'Synth-Sage Kael',desert:'Pilot Vex',marsh:'Bio-Core Aura',frost:'Commander Cryo',ember:'Forge-AI Solis'},
};
const ERA_TRADERS={
  caveman:{hearth:'Pebble',forest:'Twig',desert:'Redclay',marsh:'Mudfoot',frost:'Fur-Trader',ember:'Coal'},
  ancient:{hearth:'Ptolemy',forest:'Daphne',desert:'Kadir',marsh:'Nilos',frost:'Thales',ember:'Aurelia'},
  medieval:{hearth:'Pip the Peddler',forest:'Fern',desert:'Garrick',marsh:'Mossbeard',frost:'Sigrun',ember:'Ashka'},
  modern:{hearth:'Sgt. Quartermaster',forest:'Mechanic Lou',desert:'Surplus Ray',marsh:'Medic Lin',frost:'Tech Maya',ember:'Welder Max'},
  future:{hearth:'Nano-Vendor X1',forest:'Holo-Merchant',desert:'Star-Broker',marsh:'Bio-Synth',frost:'Cryo-Unit',ember:'Plasma-Smith'},
};
const LM=id=>landmarkDefs.find(l=>l.id===id);
const QUESTS=[];
const npcs=[];

const NPC_STYLES={
  hearth:{main:0x5f4688,acc:0xf2e3c2,hair:0xd9d9d9,opts:{style:'elder',robe:true,eyeCol:0x3c4b6e}},
  forest:{main:0x366435,acc:0x7d5a3b,hair:0x52341e,opts:{style:'ranger',eyeCol:0x2d5e3a}},
  desert:{main:0xd89f3c,acc:0x8a2c24,hair:0x1c171e,opts:{style:'desert',robe:true,skin:0xd8a378,eyeCol:0x3b2416}},
  marsh:{main:0x3f4f38,acc:0x8d5ea3,hair:0x2a252d,opts:{style:'witch',robe:true,eyeCol:0x4b7d3a}},
  frost:{main:0x2d4e7d,acc:0xeef3f8,hair:0xdcc26c,opts:{style:'jarl',eyeCol:0x3c7aa8}},
  ember:{main:0x7a3022,acc:0x4a3b34,hair:0x221a18,opts:{style:'smith',skin:0xdeb18c,eyeCol:0x663118}},
};

function buildQuestsForStage(st){
  QUESTS.length=0;
  const sw=st.shopWeapons;
  const camp0=st.campComp.meadow[0][0],camp1=st.campComp.forest[0][0],camp2=st.campComp.desert[0][0];
  const mName=id=>(ETYPES[id]&&ETYPES[id].name)||id;
  const list=[
    {id:'q1',v:'hearth',title:`Light the ${st.name}`,desc:`Light all 3 Era Beacons together to unlock the ${st.challenge.title}!`,type:'lanterns',n:3,reward:{coins:45,items:{potion:2,tonic:1}}},
    {id:'q2',v:'hearth',title:`Defeat ${st.boss.name}`,desc:`Complete the ${st.challenge.title} and defeat ${st.boss.name} in ${st.arena.name}.`,type:'boss',target:st.boss.type,n:1,reward:{coins:90,hearts:1,items:{goldapple:1}}},
    {id:'q3',v:'forest',title:`Clear ${mName(camp1)}s`,desc:`Defeat 5 ${mName(camp1)}s roaming the wilds.`,type:'kill',target:camp1,n:5,reward:{coins:35,weapon:{mage:sw[0].mage,ranger:sw[0].ranger}}},
    {id:'q4',v:'desert',title:`Hunt ${mName(camp2)}s`,desc:`Defeat 5 ${mName(camp2)}s across this era.`,type:'kill',target:camp2,n:5,reward:{coins:45,weapon:{mage:sw[1].mage,ranger:sw[1].ranger}}},
    {id:'q5',v:'marsh',title:'Campfire Trail',desc:'Light 2 wild campfires to secure checkpoints across the map.',type:'fires',n:2,reward:{coins:30,items:{potion:2}}},
    {id:'q6',v:'frost',title:`Raider Bounty`,desc:`Defeat 6 ${mName(camp0)}s guarding the era.`,type:'kill',target:camp0,n:6,reward:{coins:55,items:{tonic:2,potion:2}}},
    {id:'q7',v:'ember',title:'Supplies for the Forge',desc:'Gather 4 🍖 meat or rations to keep your strength up.',type:'gather',target:'meat',n:4,reward:{coins:40,items:{honey:2}}},
  ];
  for(const q of list){q.state='avail';q.prog=0;QUESTS.push(q);}
}

function buildNPCsStage(st){
  npcs.length=0;
  buildQuestsForStage(st);
  const givers=ERA_GIVERS[st.id]||ERA_GIVERS.medieval;
  const traders=ERA_TRADERS[st.id]||ERA_TRADERS.medieval;
  const shopCol=[0x8c6438,0x4c6b42,0xc48b44,0x5a6e4c,0x4c6a88,0x7a4234];
  const eraTint=st.id==='future'?0x243452:st.id==='modern'?0x3d4854:null;
  villageDefs.forEach((v,i)=>{
    for(const role of ['quest','shop']){
      let m,styleName;
      if(role==='quest'){
        const base=NPC_STYLES[v.id]||NPC_STYLES.hearth;
        styleName=base.opts.style;
        m=makeHero(eraTint||base.main,st.id==='future'?0x4ff6ff:base.acc,base.hair,base.opts);
        const propW=i===0?st.startWeapons.mage:st.startWeapons.ranger[0];
        if(propW&&WEAPONS[propW]){
          const wm=makeWeaponMesh(propW);
          if(WEAPONS[propW].kind==='staff')m.weapon.rotation.x=1.0;
          m.weapon.add(wm);m.weapon.visible=true;m.offhand.visible=false;
        } else {m.weapon.visible=false;m.offhand.visible=false;}
      } else {
        styleName='trader';
        m=makeHero(eraTint||shopCol[i%shopCol.length],st.id==='future'?0xff55dd:0xd9b36c,0x4a3525,{style:'trader',eyeCol:0x3b2c20});
        m.weapon.visible=false;m.offhand.visible=false;
      }
      const ox=role==='quest'?-5:5,oz=role==='quest'?4:-4,x=v.x+ox,z=v.z+oz,y=heightAt(x,z);
      const baseYaw=Math.atan2(v.x-x,v.z-z);
      m.root.position.set(x,y,z);m.root.rotation.y=baseYaw;worldGroup.add(m.root);addCollider(x,z,0.5,y+2);
      const shadow=makeShadow(0.6);updateShadow(shadow,x,y,z,0.6,false);
      const mark=textSprite(role==='quest'?'!':'🪙',role==='quest'?'#ffd166':'#ffe9a8',role==='quest'?90:60);mark.scale.set(1.3,1.3,1);mark.position.set(x,y+2.7,z);worldGroup.add(mark);
      npcs.push({role,v,name:role==='quest'?(givers[v.id]||'Guide'):(traders[v.id]||'Trader'),style:styleName,x,z,y,baseYaw,yaw:baseYaw,headYaw:0,headPitch:0,waveT:0,talkT:0,phase:rand()*TAU,m,shadow,mark,shopIdx:[0,0],markTxt:''});
    }
  });
}
function initNPCs(){buildNPCsStage(S_DEF());}

function updateNPCs(dt,t){
  for(const n of npcs){
    let nearP=null,bestD=1e9;
    for(const p of players){const d=Math.hypot(p.pos.x-n.x,p.pos.z-n.z);if(d<bestD){bestD=d;nearP=p;}}
    const vis=bestD<140;
    n.m.root.visible=vis;n.mark.visible=vis;n.shadow.visible=vis;
    if(!vis)continue;
    n.talkT=Math.max(0,n.talkT-dt);
    const m=n.m,k=1-Math.exp(-7*dt),breath=Math.sin(t*2.1+n.phase),sway=Math.sin(t*0.9+n.phase*1.7);
    let tgtYaw=n.baseYaw,tgtHeadYaw=Math.sin(t*0.55+n.phase)*0.22,tgtHeadPitch=0;
    if(nearP&&bestD<13){
      const toP=Math.atan2(nearP.pos.x-n.x,nearP.pos.z-n.z);
      if(bestD<7.5)tgtYaw=toP;
      tgtHeadYaw=clamp(angleDiff(n.yaw,toP),-0.72,0.72);
      tgtHeadPitch=clamp(-((nearP.pos.y+1.55)-(n.y+1.6))/Math.max(2,bestD),-0.3,0.3);
    }
    n.yaw+=angleDiff(n.yaw,tgtYaw)*Math.min(1,4.5*dt);
    n.headYaw=lerp(n.headYaw,tgtHeadYaw,k);n.headPitch=lerp(n.headPitch,tgtHeadPitch,k);
    m.root.rotation.y=n.yaw;
    m.pelvis.position.y=0.74+breath*0.012;m.pelvis.rotation.z=sway*0.025;
    m.torso.rotation.x=0.02+breath*0.02;m.torso.rotation.y=n.headYaw*0.32;m.torso.rotation.z=-sway*0.02;
    m.head.rotation.y=n.headYaw*0.68;m.head.rotation.x=n.headPitch+Math.sin(t*5.5+n.phase)*0.06*(n.talkT>0?1:0);
    const wantsWave=nearP&&bestD<9.5&&bestD>2.6&&(n.markTxt==='!'||n.markTxt==='?');
    let armLX=-0.08,armRX=-0.08,armLZ=0.1,armRZ=-0.1,elL=-0.22,elR=-0.22;
    if(m.weapon.visible){armRX=-0.45;elR=-0.55;}
    if(n.talkT>0){const g=Math.sin(t*9+n.phase);armLX=-0.85+g*0.35;elL=-0.85+g*0.2;armLZ=0.22+g*0.1;}
    else if(wantsWave){const wv=Math.sin(t*8.5+n.phase);armLX=-2.55;armLZ=0.32+wv*0.28;elL=-0.42+wv*0.22;}
    m.armL.rotation.x=lerp(m.armL.rotation.x,armLX,k);m.armR.rotation.x=lerp(m.armR.rotation.x,armRX,k);
    m.armL.rotation.z=lerp(m.armL.rotation.z,armLZ,k);m.armR.rotation.z=lerp(m.armR.rotation.z,armRZ,k);
    m.elbowL.rotation.x=lerp(m.elbowL.rotation.x,elL,k);m.elbowR.rotation.x=lerp(m.elbowR.rotation.x,elR,k);
    m.kneeL.rotation.x=0.05;m.kneeR.rotation.x=0.05;
    const breeze=0.1+Math.sin(t*2.1+n.phase)*0.06;
    if(m.capeSegs.length){m.capeSegs[0].rotation.x=breeze;m.capeSegs[1].rotation.x=breeze*0.7;m.capeSegs[2].rotation.x=breeze*0.5;}
    if(m.scarfSegs.length){m.scarfSegs[0].rotation.x=breeze+0.08;m.scarfSegs[1].rotation.x=breeze;}
    updateShadow(n.shadow,n.x,n.y,n.z,0.6,false);
  }
}
function setMark(n,txt,col){if(n.markTxt===txt)return;n.markTxt=txt;worldGroup.remove(n.mark);n.mark=textSprite(txt,col,txt==='🪙'?60:90);n.mark.scale.set(1.3,1.3,1);n.mark.position.set(n.x,n.y+2.7,n.z);worldGroup.add(n.mark);}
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
  if(q.type==='boss'){return arenaDef&&{x:arenaDef.x,z:arenaDef.z,label:S_DEF().boss.name};}
  if(q.type==='lantern'){const l=lanterns.find(l=>l.name===q.target);return l&&{x:l.x,z:l.z,label:l.name};}
  return null;
}
function acceptQuest(q){
  q.state='active';q.prog=0;
  toastAll(`📜 New quest: <b>${q.title}</b><br><span style="font-size:15px">${q.desc}</span>`,4.5);
}
function rewardText(r){const a=[];if(r.coins)a.push(`${r.coins} 🪙`);if(r.items)for(const [k,n] of Object.entries(r.items))a.push(`${n} ${ITEM[k].icon}`);if(r.weapon){if(typeof r.weapon==='string')a.push(wName(r.weapon));else a.push(`Wren: ${wName(r.weapon.mage)} · Ash: ${wName(r.weapon.ranger)}`);}if(r.hearts)a.push(`+${r.hearts} ♥ max`);return a.join(' · ');}
function completeQuest(q){
  q.state='done';const r=q.reward;
  if(q.type==='gather'){let need=q.n;for(const p of players){const t=Math.min(need,p.inv[q.target]||0);p.inv[q.target]-=t;need-=t;}}
  for(const p of players){p.coins+=r.coins||0;if(r.items)for(const [k,n] of Object.entries(r.items))p.inv[k]=(p.inv[k]||0)+n;
    if(r.weapon)giveWeapon(p,r.weapon,true);if(r.hearts){p.maxHp=Math.min(MAX_HP,p.maxHp+2*r.hearts);p.hp=p.maxHp;}}
  stats.quests++;
  toastAll(`✔ Quest complete: <b>${q.title}</b><br><span style="font-size:15px">${rewardText(r)}</span>`,4.8);
}
function updateQuests(){
  for(const q of QUESTS){
    if(q.state==='active'&&q.type==='visit'){const l=LM(q.target);if(l&&players.some(p=>Math.hypot(p.pos.x-l.x,p.pos.z-l.z)<16)){q.prog=1;}}
    if(q.state==='active'&&q.type!=='gather'&&questDone(q)&&!q.toldReady){
      q.toldReady=true;
      const gName=(ERA_GIVERS[S_DEF().id]||ERA_GIVERS.medieval)[q.v]||'Guide';
      const vObj=villageDefs.find(v=>v.id===q.v);
      toastAll(`📜 <b>${q.title}</b> done!<br><span style="font-size:15px">Return to ${gName} in ${vObj?vObj.name:'town'}.</span>`,4);
    }
  }
  for(const n of npcs){
    if(n.role==='shop'){setMark(n,'🪙','#ffe9a8');continue;}
    const list=questsOf(n.v.id),ready=list.find(q=>q.state==='active'&&questDone(q)),av=list.find(q=>q.state==='avail');
    if(ready)setMark(n,'?','#7dffb0');else if(av)setMark(n,'!','#ffd166');else setMark(n,'…','#b9b4a6');
    n.mark.position.y=n.y+2.7+Math.sin(performance.now()/300)*0.12;
  }
}

function getEraShopOffers(){
  const sw=S_DEF().shopWeapons;
  const offers=[
    {item:'potion',price:12},
    {item:'tonic',price:10},
    {item:'wood',n:3,price:4},
    {item:'flint',n:2,price:4},
  ];
  for(const w of sw)offers.push({weapon:{mage:w.mage,ranger:w.ranger},price:w.price});
  offers.push({upgrade:true},{brew:true});
  return offers;
}

function npcPrompt(p,n,inp){
  const key=keyLabel(p,'interact'),sw=keyLabel(p,'swap');
  if(inp.interactPressed)n.talkT=1.8;
  if(n.role==='quest'){
    const list=questsOf(n.v.id),ready=list.find(q=>q.state==='active'&&questDone(q)),av=list.find(q=>q.state==='avail'),act=list.find(q=>q.state==='active');
    if(ready){if(inp.interactPressed)completeQuest(ready);return `<b>${key}</b> Hand in “${ready.title}” to ${n.name}`;}
    if(av){if(inp.interactPressed)acceptQuest(av);return `<b>${key}</b> Talk to ${n.name} · new quest`;}
    if(act){if(inp.interactPressed)toast(p,`${n.name}: “${act.desc}” (${questProgress(act)}/${act.n})`,3.5);return `${n.name} · “${act.title}” ${questProgress(act)}/${act.n}`;}
    if(inp.interactPressed)toast(p,`${n.name}: “Light all 3 Beacons of the ${S_DEF().name} to face the trial and boss!”`,3.8);return `${n.name} · ${S_DEF().name} guide`;
  }
  const offers=getEraShopOffers(),o=players[1-p.idx];let idx=n.shopIdx[p.idx]%offers.length;
  if(inp.swapPressed){idx=(idx+1)%offers.length;n.shopIdx[p.idx]=idx;p.swapUsed=true;}
  const of=offers[idx],shared=Math.hypot(o.pos.x-p.pos.x,o.pos.z-p.pos.z)<8&&!o.downed;
  let label,can=false,act=null;
  if(of.item){const nn=of.n||1;label=`Buy ${nn} ${ITEM[of.item].icon} ${ITEM[of.item].label} · ${of.price} 🪙`;can=p.coins>=of.price;act=()=>{p.coins-=of.price;p.inv[of.item]=(p.inv[of.item]||0)+nn;toast(p,`Bought ${nn} ${ITEM[of.item].icon} ${ITEM[of.item].label}`,1.6);};}
  else if(of.weapon){const wid=resolveWeapon(of.weapon,p.role);const has=p.weapons.some(w=>w.id===wid);label=`${has?'(owned) ':''}Buy ${wName(wid)} · ${of.price} 🪙`;can=!has&&p.coins>=of.price;act=()=>{p.coins-=of.price;giveWeapon(p,wid);};}
  else if(of.brew){label=`Brew 🧪 Health potion · 3 🌿`;const have=(p.inv.herb||0)+(shared?(o.inv.herb||0):0);can=have>=3;act=()=>{takeItems('herb',3,p,shared?o:null);p.inv.potion=(p.inv.potion||0)+1;toast(p,'Brewed a 🧪 health potion',1.6);};}
  else if(of.upgrade){const w=p.weapons[p.wi];
    if(w.lvl>=3){label=`${wName(w.id,w.lvl)} is fully upgraded`;}
    else{const c=UPGRADE_COST[w.lvl],have=(p.inv[c.mat]||0)+(shared?(o.inv[c.mat]||0):0);label=`Upgrade ${wName(w.id,w.lvl)} → +${w.lvl+1} · ${c.n} ${ITEM[c.mat].icon} + ${c.coins} 🪙`;can=have>=c.n&&p.coins>=c.coins;
      act=()=>{takeItems(c.mat,c.n,p,shared?o:null);p.coins-=c.coins;w.lvl++;burst(p.pos.x,p.pos.y+1.4,p.pos.z,0xffd166,20,4,0.8);toast(p,`Upgraded to ${wName(w.id,w.lvl)}!`,2.2);};}}
  if(inp.interactPressed){if(can&&act)act();else toast(p,'You can’t afford that yet.',1.4);}
  return `🛒 ${n.name} · you have ${p.coins} 🪙<br><b>${key}</b> ${label}<br><span style="font-size:12px;color:#b9b4a6"><b>${sw}</b> next offer (${idx+1}/${offers.length})</span>`;
}
