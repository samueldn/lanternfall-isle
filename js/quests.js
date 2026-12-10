// ============================================================ quests, story lore, NPCs, traders
const STORY_BACKSTORY=`Ten winters ago, the eight great lanterns of the isle went dark in a single storm — and the last Lanternkeepers vanished trying to hold the flame. They left their two children only a split Kindred Charm and a promise: “Never let the other walk in the dark.” Now grown, Wren carries her mother's starlight magic as a Mage, while her brother Ash walks the wilds as a Ranger with gentle mending magic to watch over her.`;
const LANTERN_LORE={
  'Glade Lantern':'Wren: “Mom taught me my first spark right here.” · Ash: “And I had to patch your singed sleeve after. Still got your back, sis.”',
  'Heartstone Lantern':'Ash: “Remember how Dad said these plates only answer two hearts beating in rhythm?” · Wren: “Guess they were always meant for us.”',
  'Grove Lantern':'Wren: “Even the Gloomwood feels warmer now.” · Ash: “Stay close — my arrows will clear the shadows while your spells light the way.”',
  'Dune Lantern':'Ash: “The heat out here is brutal — drink up, Wren.” · Wren: “Stop fussing, little brother… okay, maybe keep that healing breeze ready.”',
  'Hollow Lantern':'Wren: “This lantern hummed the night our parents left.” · Ash: “Their footprints went north from the fen. We’re getting closer.”',
  'Tidewatch Lantern':'Ash: “We actually made it across the open sea!” · Wren: “Told you my glider and your stubbornness could cross anything.”',
  'Summit Lantern':'Wren: “Look at the whole isle from up here… Mom’s cloak clasp was wedged in the stone.” · Ash: “They held the peak until dawn. Now we finish it.”',
  'Ember Lantern':'Ash: “Through ash and lava, side by side.” · Wren: “Just like we promised — neither of us walks in the dark again.”',
};
const BIOME_BANTER={
  forest:'Ash: “Gloomwood ahead — stay behind my bow if the spiders drop.” · Wren: “Please, my starlight hits twice as far!”',
  desert:'Wren: “Sunscar Desert… my staff feels warmer already.” · Ash: “Save your stamina for the mesas — I’ll keep us patched up.”',
  marsh:'Ash: “Bogroot grows thick in Mirewater Fen — good for potions.” · Wren: “Just don’t let a Mire Toad swallow your boots.”',
  frost:'Wren: “Brrr… Rimefang Peaks! Our parents came up here on Lanternfall Night.” · Ash: “Stay near my campfire, sis. We climb together.”',
  ember:'Ash: “Watch the lava cracks in the Cinder Wastes!” · Wren: “Stay close so our Kindred Bond holds — we’ve got this.”',
};
const unlockedMemories=[],seenBiomes=new Set(['meadow']);

const GIVERS={hearth:'Elder Maren',forest:'Ranger Odo',desert:'Sefa the Caravan Queen',marsh:'Ysolde the Bog Witch',frost:'Jarl Hilde',ember:'Brannoc the Smith'};
const TRADERS={hearth:'Pip the Peddler',forest:'Fern',desert:'Old Kadir',marsh:'Mossbeard',frost:'Sigrun',ember:'Ashka'};
const LM=id=>landmarkDefs.find(l=>l.id===id);
const QUESTS=[
  {id:'h1',v:'hearth',title:'Kindling',desc:'Light 2 campfires out in the wilds — just as your parents taught you.',type:'fires',n:2,reward:{coins:20,items:{potion:2}}},
  {id:'h2',v:'hearth',title:'Thorns in the Meadow',desc:'Defeat 6 Thornlings creeping toward Hearthmoor.',type:'kill',target:'thornling',n:6,reward:{coins:15,weapon:{mage:'emberwand',ranger:'axe'}}},
  {id:'h3',v:'hearth',title:'Boar Hunt',desc:'Bring Maren 4 🍖 meat. Ash’s bow and Wren’s bolts make quick work of boars.',type:'gather',target:'meat',n:4,reward:{coins:20,weapon:{mage:'frostwand',ranger:'spear'}}},
  {id:'h4',v:'hearth',title:'First Light',desc:'Stand on both plates of the Glade Lantern together, brother and sister.',type:'lantern',target:'Glade Lantern',n:1,reward:{coins:30,items:{honey:2}}},
  {id:'h5',v:'hearth',title:'The Old Watchtower',desc:'Reach the Old Watchtower where your parents kept watch.',type:'visit',target:'tower',n:1,reward:{coins:25,items:{tonic:2}}},
  {id:'h6',v:'hearth',title:'Night Watch',desc:'Defeat 5 Bone Archers. They only walk after dusk.',type:'kill',target:'skeleton',n:5,reward:{coins:50,hearts:1}},
  {id:'h7',v:'hearth',title:'Lanternfall',desc:'Relight all eight lanterns of the isle and fulfill your parents’ vow.',type:'lanterns',n:8,reward:{coins:250,items:{goldapple:3}}},
  {id:'f1',v:'forest',title:'Webbed Woods',desc:'Defeat 5 Gloom Spiders in the Gloomwood.',type:'kill',target:'spider',n:5,reward:{coins:20,weapon:{mage:'thornstaff',ranger:'longbow'}}},
  {id:'f2',v:'forest',title:'Berry Basket',desc:'Bring Odo 8 🫐 berries.',type:'gather',target:'berry',n:8,reward:{coins:15,items:{honey:3}}},
  {id:'f3',v:'forest',title:'The Hollow Oak',desc:'Find the Hollow Oak, oldest tree in the Gloomwood.',type:'visit',target:'hollowoak',n:1,reward:{coins:30,weapon:{mage:'frostwand',ranger:'daggers'}}},
  {id:'f4',v:'forest',title:'King of Brambles',desc:'Defeat the Bramble King in his thorny lair.',type:'boss',target:'brambleking',n:1,reward:{coins:60,hearts:1}},
  {id:'d1',v:'desert',title:'Scuttle Season',desc:'Defeat 6 Sand Scuttlers.',type:'kill',target:'scuttler',n:6,reward:{coins:30,items:{tonic:2}}},
  {id:'d2',v:'desert',title:'The Caravan Idol',desc:'Recover the golden idol lost at the Oasis Ruins.',type:'fetch',target:'oasis',n:1,reward:{coins:30,weapon:{mage:'sunorb',ranger:'cutlass'}}},
  {id:'d3',v:'desert',title:'Water of Life',desc:'Bring Sefa 5 🌵 cactus fruit.',type:'gather',target:'cactus',n:5,reward:{coins:25,items:{potion:2}}},
  {id:'d4',v:'desert',title:'The Walking Mountain',desc:'Topple the Dune Colossus together.',type:'boss',target:'colossus',n:1,reward:{coins:80,weapon:{mage:'solarstaff',ranger:'stormbow'}}},
  {id:'m1',v:'marsh',title:'Root Remedy',desc:'Bring Ysolde 6 🌿 bogroot.',type:'gather',target:'herb',n:6,reward:{coins:10,items:{potion:3}}},
  {id:'m2',v:'marsh',title:'Toad Trouble',desc:'Defeat 5 Mire Toads.',type:'kill',target:'toad',n:5,reward:{coins:35}},
  {id:'m3',v:'marsh',title:'The Sunken Bell',desc:'Fetch the bell-clapper from the Drowned Chapel.',type:'fetch',target:'chapel',n:1,reward:{coins:30,weapon:{mage:'thornstaff',ranger:'cutlass'}}},
  {id:'m4',v:'marsh',title:'Mother of the Mire',desc:'Defeat the Bog Mother.',type:'boss',target:'bogmother',n:1,reward:{coins:80,weapon:{mage:'starstaff',ranger:'mirefangs'}}},
  {id:'r1',v:'frost',title:'Wolves at the Gate',desc:'Defeat 6 Frost Wolves.',type:'kill',target:'wolf',n:6,reward:{coins:30,items:{potion:2}}},
  {id:'r2',v:'frost',title:'Crystal Song',desc:'Bring Hilde 4 💎 frost crystals.',type:'gather',target:'crystal',n:4,reward:{coins:20,weapon:{mage:'glacierstaff',ranger:'crystalfangs'}}},
  {id:'r3',v:'frost',title:'The Frozen Spire',desc:'Reach the Frozen Spire.',type:'visit',target:'spire',n:1,reward:{coins:40,items:{tonic:2}}},
  {id:'r4',v:'frost',title:'Howl of the Alpha',desc:'Defeat the Frost Alpha.',type:'boss',target:'alpha',n:1,reward:{coins:80,hearts:1}},
  {id:'e1',v:'ember',title:'Imps!',desc:'Defeat 6 Ember Imps.',type:'kill',target:'imp',n:6,reward:{coins:40}},
  {id:'e2',v:'ember',title:'Heart of the Mountain',desc:'Bring Brannoc 4 🔶 emberstone.',type:'gather',target:'ember',n:4,reward:{coins:20,weapon:{mage:'cinderstaff',ranger:'emberbow'}}},
  {id:'e3',v:'ember',title:'The Obsidian Gate',desc:'Reach the Obsidian Gate.',type:'visit',target:'gate',n:1,reward:{coins:50,items:{goldapple:1}}},
  {id:'e4',v:'ember',title:"Titan's Fall",desc:'Defeat the Magma Titan.',type:'boss',target:'titan',n:1,reward:{coins:120,hearts:1}},
];
for(const q of QUESTS){q.state='locked';q.prog=0;}
for(const v of villageDefs){const f=QUESTS.find(q=>q.v===v.id);if(f)f.state='avail';}
const SHOPS={
  hearth:[{item:'potion',price:12},{item:'tonic',price:10},{item:'wood',n:3,price:4},{item:'flint',n:2,price:4},{weapon:{mage:'emberwand',ranger:'axe'},price:25},{weapon:{mage:'frostwand',ranger:'spear'},price:35},{upgrade:true},{brew:true}],
  forest:[{item:'potion',price:12},{item:'honey',price:8},{weapon:{mage:'thornstaff',ranger:'longbow'},price:45},{weapon:{mage:'frostwand',ranger:'daggers'},price:30},{upgrade:true}],
  desert:[{item:'tonic',price:10},{item:'cactus',n:2,price:6},{weapon:{mage:'sunorb',ranger:'cutlass'},price:65},{weapon:{mage:'emberwand',ranger:'daggers'},price:30},{upgrade:true}],
  marsh:[{item:'potion',price:10},{brew:true},{item:'herb',n:2,price:6},{weapon:{mage:'thornstaff',ranger:'spear'},price:50},{upgrade:true}],
  frost:[{item:'potion',price:14},{item:'crystal',price:12},{weapon:{mage:'glacierstaff',ranger:'crystalfangs'},price:95},{weapon:{mage:'frostwand',ranger:'longbow'},price:70},{upgrade:true}],
  ember:[{item:'potion',price:14},{item:'ember',price:14},{weapon:{mage:'cinderstaff',ranger:'emberbow'},price:110},{weapon:{mage:'sunorb',ranger:'cutlass'},price:75},{upgrade:true}],
};
const npcs=[];
const NPC_STYLES={
  hearth:{main:0x5f4688,acc:0xf2e3c2,hair:0xd9d9d9,opts:{style:'elder',robe:true,eyeCol:0x3c4b6e},prop:'staff'},
  forest:{main:0x366435,acc:0x7d5a3b,hair:0x52341e,opts:{style:'ranger',eyeCol:0x2d5e3a},prop:'bow'},
  desert:{main:0xd89f3c,acc:0x8a2c24,hair:0x1c171e,opts:{style:'desert',robe:true,skin:0xd8a378,eyeCol:0x3b2416},prop:null},
  marsh:{main:0x3f4f38,acc:0x8d5ea3,hair:0x2a252d,opts:{style:'witch',robe:true,eyeCol:0x4b7d3a},prop:'mirestaff'},
  frost:{main:0x2d4e7d,acc:0xeef3f8,hair:0xdcc26c,opts:{style:'jarl',eyeCol:0x3c7aa8},prop:'spear'},
  ember:{main:0x7a3022,acc:0x4a3b34,hair:0x221a18,opts:{style:'smith',skin:0xdeb18c,eyeCol:0x663118},prop:'maul'},
};
function initNPCs(){
  const shopCol=[0x8c6438,0x4c6b42,0xc48b44,0x5a6e4c,0x4c6a88,0x7a4234];
  villageDefs.forEach((v,i)=>{
    for(const role of ['quest','shop']){
      let m,styleName;
      if(role==='quest'){
        const st=NPC_STYLES[v.id]||NPC_STYLES.hearth;
        styleName=st.opts.style;
        m=makeHero(st.main,st.acc,st.hair,st.opts);
        if(st.prop){
          if(st.prop==='staff'){
            const sg=new THREE.Group();sg.rotation.x=0.92;
            const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.034,0.044,1.85,6),MS(0x6d4a2d,0.85,0.04));pole.position.y=0.05;sg.add(pole);
            const orb=new THREE.Mesh(new THREE.OctahedronGeometry(0.13,0),MSU(0xffe08a,0.2,0.2,0xffb84a,0.75));orb.position.y=1.02;sg.add(orb);
            m.weapon.add(sg);m.weapon.visible=true;m.offhand.visible=false;
          } else if(st.prop==='bow'){
            m.offhand.add(makeWeaponMesh('bow'));m.offhand.visible=true;m.weapon.visible=false;
          } else {
            const wm=makeWeaponMesh(st.prop);
            if(WEAPONS[st.prop]&&WEAPONS[st.prop].kind==='staff')m.weapon.rotation.x=1.0;
            m.weapon.add(wm);m.weapon.visible=true;m.offhand.visible=false;
          }
        } else {m.weapon.visible=false;m.offhand.visible=false;}
      } else {
        styleName='trader';
        m=makeHero(shopCol[i%shopCol.length],0xd9b36c,0x4a3525,{style:'trader',eyeCol:0x3b2c20});
        m.weapon.visible=false;m.offhand.visible=false;
      }
      const ox=role==='quest'?-5:5,oz=role==='quest'?4:-4,x=v.x+ox,z=v.z+oz,y=heightAt(x,z);
      const baseYaw=Math.atan2(v.x-x,v.z-z);
      m.root.position.set(x,y,z);m.root.rotation.y=baseYaw;scene.add(m.root);addCollider(x,z,0.5,y+2);
      const shadow=makeShadow(0.6);updateShadow(shadow,x,y,z,0.6,false);
      const mark=textSprite(role==='quest'?'!':'🪙',role==='quest'?'#ffd166':'#ffe9a8',role==='quest'?90:60);mark.scale.set(1.3,1.3,1);mark.position.set(x,y+2.7,z);scene.add(mark);
      npcs.push({role,v,name:role==='quest'?GIVERS[v.id]:TRADERS[v.id],style:styleName,x,z,y,baseYaw,yaw:baseYaw,headYaw:0,headPitch:0,waveT:0,talkT:0,phase:rand()*TAU,m,shadow,mark,shopIdx:[0,0],markTxt:''});
    }
  });
}
function updateNPCs(dt,t){
  for(const n of npcs){
    let nearP=null,bestD=1e9;
    for(const p of players){const d=Math.hypot(p.pos.x-n.x,p.pos.z-n.z);if(d<bestD){bestD=d;nearP=p;}}
    const vis=bestD<140;
    n.m.root.visible=vis;n.mark.visible=vis;n.shadow.visible=vis;
    if(!vis)continue;
    n.talkT=Math.max(0,n.talkT-dt);
    const m=n.m,k=1-Math.exp(-7*dt),breath=Math.sin(t*2.1+n.phase);
    const sway=Math.sin(t*0.9+n.phase*1.7);

    // smoothly face approaching players
    let tgtYaw=n.baseYaw,tgtHeadYaw=Math.sin(t*0.55+n.phase)*0.22,tgtHeadPitch=0;
    if(nearP&&bestD<13){
      const toP=Math.atan2(nearP.pos.x-n.x,nearP.pos.z-n.z);
      if(bestD<7.5)tgtYaw=toP;
      tgtHeadYaw=clamp(angleDiff(n.yaw,toP),-0.72,0.72);
      tgtHeadPitch=clamp(-((nearP.pos.y+1.55)-(n.y+1.6))/Math.max(2,bestD),-0.3,0.3);
    }
    n.yaw+=angleDiff(n.yaw,tgtYaw)*Math.min(1,4.5*dt);
    n.headYaw=lerp(n.headYaw,tgtHeadYaw,k);
    n.headPitch=lerp(n.headPitch,tgtHeadPitch,k);

    m.root.rotation.y=n.yaw;
    m.pelvis.position.y=0.74+breath*0.012;
    m.pelvis.rotation.z=sway*0.025;
    m.torso.rotation.x=0.02+breath*0.02;
    m.torso.rotation.y=n.headYaw*0.32;
    m.torso.rotation.z=-sway*0.02;
    m.head.rotation.y=n.headYaw*0.68;
    m.head.rotation.x=n.headPitch+Math.sin(t*5.5+n.phase)*0.06*(n.talkT>0?1:0);

    // waving when player approaches with active/ready quest, or gesturing while talking
    const wantsWave=nearP&&bestD<9.5&&bestD>2.6&&(n.markTxt==='!'||n.markTxt==='?');
    let armLX=-0.08,armRX=-0.08,armLY=0,armRY=0,armLZ=0.1,armRZ=-0.1,elL=-0.22,elR=-0.22,bowTwoHand=false;
    if(n.style==='elder'||n.style==='witch'||n.style==='jarl'){
      armRX=-0.45;elR=-0.55;
    } else if(n.style==='ranger'){
      armLX=-1.14;armLY=-0.34;armLZ=0;elL=-0.24;
      armRX=-0.56;armRY=0.92;armRZ=0;elR=-1.24;bowTwoHand=true;
    } else if(n.style==='smith'){
      const tap=Math.sin(t*3.2+n.phase);
      armRX=-0.55+Math.max(0,tap)*0.32;elR=-0.75-Math.max(0,tap)*0.35;
    }
    if(n.talkT>0){
      const g=Math.sin(t*9+n.phase);
      if(n.style==='ranger'){bowTwoHand=false;armRX=-0.85+g*0.35;armRY=0;elR=-0.8+g*0.2;armRZ=-0.22;}
      else{armLX=-0.85+g*0.35;elL=-0.85+g*0.2;armLZ=0.22+g*0.1;if(!m.weapon.visible){armRX=-0.75-g*0.3;elR=-0.8-g*0.2;armRZ=-0.2;}}
    } else if(wantsWave){
      const wv=Math.sin(t*8.5+n.phase);
      if(n.style==='ranger'){bowTwoHand=false;armRX=-2.55;armRY=0;armRZ=-0.32-wv*0.28;elR=-0.42+wv*0.22;}
      else{armLX=-2.55;armLZ=0.32+wv*0.28;elL=-0.42+wv*0.22;}
    }
    m.armL.rotation.x=lerp(m.armL.rotation.x,armLX,k);
    m.armR.rotation.x=lerp(m.armR.rotation.x,armRX,k);
    m.armL.rotation.y=lerp(m.armL.rotation.y,armLY,k);
    m.armR.rotation.y=lerp(m.armR.rotation.y,armRY,k);
    m.armL.rotation.z=lerp(m.armL.rotation.z,armLZ,k);
    m.armR.rotation.z=lerp(m.armR.rotation.z,armRZ,k);
    m.elbowL.rotation.x=lerp(m.elbowL.rotation.x,elL,k);
    m.elbowR.rotation.x=lerp(m.elbowR.rotation.x,elR,k);
    m.kneeL.rotation.x=0.05;m.kneeR.rotation.x=0.05;
    if(n.style==='ranger'&&m.offhand.visible)alignBow(m,0.58,false,bowTwoHand);

    // gentle breeze on NPC capes & scarves
    const breeze=0.1+Math.sin(t*2.1+n.phase)*0.06;
    if(m.capeSegs.length){
      m.capeSegs[0].rotation.x=breeze;
      m.capeSegs[1].rotation.x=breeze*0.7+Math.sin(t*3.2+n.phase)*0.06;
      m.capeSegs[2].rotation.x=breeze*0.5+Math.sin(t*3.2-0.8+n.phase)*0.08;
    }
    if(m.scarfSegs.length){
      m.scarfSegs[0].rotation.x=breeze+0.08;
      m.scarfSegs[1].rotation.x=breeze+Math.sin(t*3.5+n.phase)*0.09;
    }
    updateShadow(n.shadow,n.x,n.y,n.z,0.6,false);
  }
}
function setMark(n,txt,col){if(n.markTxt===txt)return;n.markTxt=txt;scene.remove(n.mark);n.mark=textSprite(txt,col,txt==='🪙'?60:90);n.mark.scale.set(1.3,1.3,1);n.mark.position.set(n.x,n.y+2.7,n.z);scene.add(n.mark);}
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
function rewardText(r){const a=[];if(r.coins)a.push(`${r.coins} 🪙`);if(r.items)for(const [k,n] of Object.entries(r.items))a.push(`${n} ${ITEM[k].icon}`);if(r.weapon){if(typeof r.weapon==='string')a.push(wName(r.weapon));else a.push(`Wren: ${wName(r.weapon.mage)} · Ash: ${wName(r.weapon.ranger)}`);}if(r.hearts)a.push(`+${r.hearts} ♥ max`);return a.join(' · ');}
function completeQuest(q){
  q.state='done';const r=q.reward;
  if(q.type==='gather'){let need=q.n;for(const p of players){const t=Math.min(need,p.inv[q.target]||0);p.inv[q.target]-=t;need-=t;}}
  if(q.type==='fetch')for(const p of players)p.inv.relic=Math.max(0,(p.inv.relic||0)-1);
  for(const p of players){p.coins+=r.coins||0;if(r.items)for(const [k,n] of Object.entries(r.items))p.inv[k]=(p.inv[k]||0)+n;
    if(r.weapon)giveWeapon(p,r.weapon,true);if(r.hearts){p.maxHp=Math.min(MAX_HP,p.maxHp+2*r.hearts);p.hp=p.maxHp;}}
  stats.quests++;
  toastAll(`✔ Quest complete: <b>${q.title}</b><br><span style="font-size:15px">${rewardText(r)}</span>`,4.8);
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
    n.mark.position.y=n.y+2.7+Math.sin(performance.now()/300)*0.12;
  }
}
// interaction with an NPC: returns the prompt html
function npcPrompt(p,n,inp){
  const key=keyLabel(p,'interact'),sw=keyLabel(p,'swap');
  if(inp.interactPressed)n.talkT=1.8;
  if(n.role==='quest'){
    const list=questsOf(n.v.id),ready=list.find(q=>q.state==='active'&&questDone(q)),av=list.find(q=>q.state==='avail'),act=list.find(q=>q.state==='active');
    if(ready){if(inp.interactPressed)completeQuest(ready);return `<b>${key}</b> Hand in “${ready.title}” to ${n.name}`;}
    if(av){if(inp.interactPressed)acceptQuest(av);return `<b>${key}</b> Talk to ${n.name} · new quest`;}
    if(act){if(inp.interactPressed)toast(p,`${n.name}: “${act.desc}” (${questProgress(act)}/${act.n})`,3.5);return `${n.name} · “${act.title}” ${questProgress(act)}/${act.n}`;}
    if(inp.interactPressed)toast(p,`${n.name}: “Your parents would be so proud of you two. Keep watching out for each other.”`,3.5);return `${n.name} · nothing more to ask`;
  }
  const offers=SHOPS[n.v.id],o=players[1-p.idx];let idx=n.shopIdx[p.idx]%offers.length;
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
