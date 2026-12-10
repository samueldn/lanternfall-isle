// ============================================================ monsters: types, models, spawning, AI, projectiles
const ETYPES={
  thornling:{name:'Thornling',model:'thorn',col:0x6b3f8f,acc:0x2f5d3a,hp:3,dmg:2,speed:5.2,reach:1.9,windup:0.55,aggro:21,radius:0.55,scale:1,drops:{meat:0.6},coins:[1,3]},
  brute:{name:'Thorn Brute',model:'thorn',club:true,col:0x8c3b2e,acc:0x3a2a1e,hp:8,dmg:4,speed:3.7,reach:2.9,windup:0.85,aggro:18,radius:0.95,scale:1.75,heavy:true,drops:{meat:1,'meat ':1},coins:[4,8]},
  slime:{name:'Moss Slime',model:'slime',col:0x6fcf5a,hp:4,dmg:2,speed:4,reach:1.8,windup:0.5,aggro:16,radius:0.6,scale:1,ai:'hop',drops:{herb:0.2,berry:0.3},coins:[1,3]},
  boar:{name:'Bristleback Boar',model:'boar',col:0x7a5a44,hp:5,dmg:3,speed:7.5,reach:2,windup:0.4,aggro:0,radius:0.8,scale:1,passive:true,drops:{meat:1,'meat ':0.6},coins:[0,1]},
  spider:{name:'Gloom Spider',model:'spider',col:0x3a3040,hp:4,dmg:2,speed:6.5,reach:2,windup:0.45,aggro:22,radius:0.8,scale:1,coins:[2,4],drops:{mushroom:0.3}},
  bat:{name:'Dusk Bat',model:'bat',col:0x4a3a5a,hp:2,dmg:1,speed:7,reach:1.8,windup:0.35,aggro:24,radius:0.5,scale:1,fly:2.2,nocturnal:true,coins:[1,2]},
  skeleton:{name:'Bone Archer',model:'skeleton',col:0xe8e2d0,hp:4,dmg:2,speed:4.2,reach:1.8,windup:0.8,aggro:26,radius:0.5,scale:1,ai:'ranged',proj:'arrow',range:20,nocturnal:true,coins:[2,5]},
  scuttler:{name:'Sand Scuttler',model:'crab',col:0xd08a4a,hp:4,dmg:2,speed:6.8,reach:1.9,windup:0.45,aggro:20,radius:0.7,scale:1,coins:[2,4],drops:{meat:0.4}},
  golem:{name:'Dune Golem',model:'golem',col:0xc99a5c,acc:0xffd166,hp:14,dmg:5,speed:2.8,reach:2.9,windup:1.0,aggro:17,radius:1.1,scale:1.5,heavy:true,coins:[6,12],drops:{ore:1}},
  dustwraith:{name:'Dust Wraith',model:'wraith',col:0xd9c08e,hp:4,dmg:2,speed:4.5,reach:1.8,windup:0.8,aggro:26,radius:0.5,scale:1,fly:0.8,ai:'ranged',proj:'sand',range:18,coins:[3,6]},
  wolf:{name:'Frost Wolf',model:'wolf',col:0xcfd8e0,hp:5,dmg:3,speed:8.2,reach:2,windup:0.4,aggro:24,radius:0.7,scale:1,coins:[2,5],drops:{meat:0.7}},
  icewraith:{name:'Ice Wraith',model:'wraith',col:0x9fe6ff,hp:5,dmg:2,speed:4.5,reach:1.8,windup:0.8,aggro:26,radius:0.5,scale:1,fly:1,ai:'ranged',proj:'frost',range:20,coins:[3,6],drops:{crystal:0.5}},
  yeti:{name:'Snow Yeti',model:'golem',col:0xeef3f8,acc:0x9fe6ff,hp:16,dmg:5,speed:3.4,reach:2.9,windup:0.9,aggro:18,radius:1.1,scale:1.6,heavy:true,coins:[6,12],drops:{meat:1,crystal:0.5}},
  toad:{name:'Mire Toad',model:'toad',col:0x5a7a3a,hp:6,dmg:3,speed:4.5,reach:2.1,windup:0.55,aggro:18,radius:0.8,scale:1,ai:'hop',coins:[2,5],drops:{herb:0.5,meat:0.3}},
  bogling:{name:'Bogling',model:'thorn',col:0x4a6a3a,acc:0x2a3a1e,hp:4,dmg:2,speed:5,reach:1.9,windup:0.55,aggro:20,radius:0.55,scale:1,coins:[1,3],drops:{herb:0.3}},
  imp:{name:'Ember Imp',model:'imp',col:0xe04a2a,hp:4,dmg:2,speed:5,reach:1.8,windup:0.7,aggro:26,radius:0.5,scale:1,fly:1.2,ai:'ranged',proj:'fire',range:19,coins:[3,6],drops:{ember:0.4}},
  magmagolem:{name:'Magma Golem',model:'golem',col:0x2e2624,acc:0xff6a1a,hp:18,dmg:6,speed:3,reach:3,windup:1.0,aggro:18,radius:1.1,scale:1.6,heavy:true,coins:[8,14],drops:{ember:1}},
  // bosses
  brambleking:{name:'The Bramble King',model:'thorn',club:true,col:0x4a2a1a,acc:0x6fbf4a,hp:60,dmg:5,speed:4.2,reach:4.6,windup:1.0,aggro:26,radius:2,scale:3.4,boss:true,heavy:true,slam:true,coins:[60,60],weapon:{mage:'elderstaff',ranger:'thornreaver'}},
  colossus:{name:'The Dune Colossus',model:'golem',col:0xd9b47a,acc:0xffd166,hp:80,dmg:6,speed:3.2,reach:5,windup:1.1,aggro:26,radius:2.2,scale:3.2,boss:true,heavy:true,slam:true,coins:[80,80],weapon:{mage:'solarstaff',ranger:'stormbow'}},
  bogmother:{name:'The Bog Mother',model:'toad',col:0x3f5a2a,hp:70,dmg:5,speed:4.5,reach:4.5,windup:0.9,aggro:26,radius:2.2,scale:3.4,ai:'hop',boss:true,heavy:true,volley:'poison',coins:[70,70],weapon:{mage:'mirestaff',ranger:'mirefangs'}},
  alpha:{name:'The Frost Alpha',model:'wolf',col:0xf4f8fb,hp:70,dmg:5,speed:9,reach:3.8,windup:0.7,aggro:28,radius:1.6,scale:2.6,boss:true,heavy:true,slam:true,volley:'frost',coins:[80,80],weapon:{mage:'aurorastaff',ranger:'frostfang'}},
  titan:{name:'The Magma Titan',model:'golem',col:0x2a2220,acc:0xff5a1a,hp:100,dmg:7,speed:3,reach:5.2,windup:1.1,aggro:28,radius:2.3,scale:3.6,boss:true,heavy:true,slam:true,volley:'fire',coins:[120,120],weapon:{mage:'starstaff',ranger:'moonblade'}},
};

// ------------------------------------------------------------ models (articulated PBR rigs)
function buildMonster(T){
  const g=new THREE.Group(),inner=new THREE.Group();inner.rotation.order='YXZ';g.add(inner);
  const glossy=T.model==='slime'||T.model==='toad'||T.model==='spider'||T.model==='crab';
  const rocky=T.model==='golem'&&T.col!==0xeef3f8;
  const bodyMat=MSU(T.col,glossy?0.28:rocky?0.85:0.82,rocky?0.15:0.04,0x000000,1);
  if(rocky)bodyMat.flatShading=true;
  const acc=MS(T.acc||0x2a2230,0.75,0.08),dark=MS(0x261f24,0.86,0.06),boneM=MS(0xf0e9d8,0.68,0.04);
  const eyeCol=T.model==='spider'||T.model==='imp'?0xff3824:T.model==='wraith'?0xbff8ff:T.model==='wolf'?0x6ee6ff:0xffe262;
  const eyeM=MG(eyeCol),blackGloss=MS(0x141218,0.12,0.15),whiteDot=MG(0xffffff);
  const add=(geo,mat,x,y,z,par=inner,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);par.add(m);return m;};
  const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  let body=null,head=null,abdomen=null,core=null,throat=null,orb=null,matOut=bodyMat;
  const legs=[],arms=[],wings=[],tail=[],ears=[],shards=[],pincers=[],fangs=[],eyestalks=[];

  switch(T.model){
    case 'thorn':{
      // gnarled bark & bramble creature with 2-joint legs & arms
      body=new THREE.Group();body.position.set(0,0.62,0);body.rotation.order='YXZ';inner.add(body);
      const torso=add(new THREE.DodecahedronGeometry(0.46,1),bodyMat,0,0.22,0,body);torso.scale.set(1.05,1.02,0.92);
      add(new THREE.SphereGeometry(0.28,9,8),acc,0,0.44,-0.08,body).scale.set(1.3,0.75,1.05);
      // thorns on back & shoulders
      for(let i=0;i<6;i++){const a=i/6*TAU,c=add(new THREE.ConeGeometry(0.08,0.44,5),acc,Math.cos(a)*0.3,0.52,Math.sin(a)*0.28-0.06,body,Math.sin(a)*0.55,0,-Math.cos(a)*0.55);}
      // face / eyes / brow
      head=new THREE.Group();head.position.set(0,0.34,0.34);body.add(head);
      for(const sx of [-0.16,0.16]){
        add(new THREE.SphereGeometry(0.068,7,6),eyeM,sx,0.06,0.08,head).scale.set(1.1,0.85,0.6);
        add(box(0.14,0.045,0.06),dark,sx,0.14,0.09,head,0,0,-sx*0.28);
      }
      add(box(0.22,0.055,0.05),dark,0,-0.08,0.09,head);
      if(T.boss){
        const heart=add(new THREE.OctahedronGeometry(0.18,0),MSU(0x88ff66,0.2,0.2,0x44cc33,0.9),0,0.18,0.38,body);
        core=heart;
        for(const sx of [-1,1]){
          const ant=add(new THREE.CylinderGeometry(0.035,0.075,0.72,5),MS(0x3a2416,0.9,0),sx*0.26,0.88,-0.02,body,0.1,0,-sx*0.42);
          add(new THREE.ConeGeometry(0.04,0.36,4),acc,sx*0.46,1.12,0.04,body,0.2,0,-sx*0.9);
          add(new THREE.ConeGeometry(0.035,0.32,4),acc,sx*0.22,1.22,-0.02,body,-0.1,0,-sx*0.2);
        }
      }
      // 2-joint legs
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.22,0.56,0);inner.add(hip);
        add(new THREE.CapsuleGeometry(0.095,0.18,4,7),dark,0,-0.14,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.28,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.08,0.18,4,7),dark,0,-0.14,0,knee);
        add(box(0.16,0.09,0.24),dark,0,-0.25,0.05,knee);
        legs.push({hip,knee});
      }
      // 2-joint arms (+ warclub for brute / brambleking)
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.46,0.36,0);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.085,0.2,4,7),bodyMat,0,-0.15,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.28,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.075,0.18,4,7),dark,0,-0.14,0,el);
        if(sx===-1&&T.club){
          const cl=new THREE.Group();cl.position.set(0,-0.28,0.08);cl.rotation.x=1.2;el.add(cl);
          add(new THREE.CylinderGeometry(0.065,0.17,1.15,7),MS(0x52341e,0.88,0.04),0,-0.45,0,cl);
          for(let k=0;k<5;k++){const a=k/5*TAU;add(new THREE.ConeGeometry(0.045,0.2,4),acc,Math.cos(a)*0.16,-0.82,Math.sin(a)*0.16,cl,Math.sin(a)*1.3,0,-Math.cos(a)*1.3);}
        }
        arms.push({sh,el});
      }
      break;}

    case 'slime':{
      const m=new THREE.MeshStandardMaterial({color:T.col,roughness:0.14,metalness:0.04,transparent:true,opacity:0.82});
      bodyMat.dispose();matOut=m;
      body=new THREE.Group();body.position.set(0,0,0);inner.add(body);
      const dome=add(new THREE.SphereGeometry(0.62,16,12),m,0,0.46,0,body);dome.scale.set(1.08,0.82,1.08);
      core=new THREE.Group();core.position.set(0,0.44,0);body.add(core);
      add(new THREE.IcosahedronGeometry(0.24,1),MS(0x286e26,0.4,0.05),0,0,0,core);
      for(let i=0;i<4;i++){const a=i/4*TAU;add(new THREE.SphereGeometry(0.065,6,6),MS(0xc6ff9e,0.1,0,{transparent:true,opacity:0.6}),Math.cos(a)*0.26,(i%2)*0.16-0.06,Math.sin(a)*0.26,core);}
      for(const sx of [-0.2,0.2]){
        add(new THREE.SphereGeometry(0.075,8,7),blackGloss,sx,0.56,0.55,body).scale.set(0.95,1.2,0.65);
        add(new THREE.SphereGeometry(0.025,5,5),whiteDot,sx+0.025,0.6,0.59,body);
      }
      break;}

    case 'boar':{
      // muscular wild boar with articulated head, twitching ears, curly tail, and 4 2-joint legs
      body=new THREE.Group();body.position.set(0,0.72,0);body.rotation.order='YXZ';inner.add(body);
      const trunk=add(new THREE.CapsuleGeometry(0.39,0.58,6,12),bodyMat,0,0.06,0,body,Math.PI/2);trunk.scale.set(1,1,1.05);
      add(new THREE.SphereGeometry(0.36,10,8),bodyMat,0,0.04,-0.38,body).scale.set(0.95,0.95,1.1);
      // dorsal bristle mane
      for(let i=0;i<6;i++)add(new THREE.ConeGeometry(0.065,0.22-i*0.015,4),dark,0,0.46-i*0.015,0.34-i*0.14,body,-0.25);
      // articulated head + snout + tusks + ears
      head=new THREE.Group();head.position.set(0,0.1,0.54);head.rotation.order='YXZ';body.add(head);
      add(new THREE.SphereGeometry(0.29,10,9),bodyMat,0,0.04,0.12,head).scale.set(0.95,0.92,1.15);
      add(new THREE.CylinderGeometry(0.12,0.18,0.28,9),MS(0xd69b86,0.68,0.02),0,-0.04,0.42,head,Math.PI/2);
      for(const sx of [-0.045,0.045])add(new THREE.SphereGeometry(0.024,5,5),dark,sx,-0.03,0.55,head);
      for(const sx of [-1,1]){
        const tusk=add(new THREE.ConeGeometry(0.042,0.32,6),boneM,sx*0.17,-0.09,0.36,head,-0.95,0,-sx*0.35);
        add(new THREE.SphereGeometry(0.045,7,6),blackGloss,sx*0.17,0.11,0.32,head);
        add(new THREE.SphereGeometry(0.014,5,5),whiteDot,sx*0.18,0.13,0.36,head);
        const ear=new THREE.Group();ear.position.set(sx*0.2,0.24,0.06);head.add(ear);
        add(new THREE.ConeGeometry(0.075,0.2,5),bodyMat,0,0.08,0,ear,0.15,0,-sx*0.42).scale.set(0.7,1,0.5);
        ears.push(ear);
      }
      // tail
      const t0=new THREE.Group();t0.position.set(0,0.16,-0.68);body.add(t0);
      add(new THREE.CapsuleGeometry(0.035,0.2,4,6),dark,0,-0.1,-0.06,t0,0.55);
      tail.push(t0);
      // 4 2-joint legs: FL(0), FR(1), BL(2), BR(3)
      for(const [sx,sz] of [[1,0.36],[-1,0.36],[1,-0.42],[-1,-0.42]]){
        const hip=new THREE.Group();hip.position.set(sx*0.26,-0.16,sz);body.add(hip);
        add(new THREE.CapsuleGeometry(0.095,0.18,4,7),bodyMat,0,-0.13,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.26,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.065,0.18,4,7),dark,0,-0.13,0,knee);
        add(new THREE.CylinderGeometry(0.07,0.08,0.09,6),blackGloss,0,-0.25,0.02,knee);
        legs.push({hip,knee});
      }
      break;}

    case 'spider':{
      // detailed arachnid with 8 true 2-segment jointed legs + fangs
      body=new THREE.Group();body.position.set(0,0.56,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.SphereGeometry(0.36,10,9),bodyMat,0,0.04,0.22,body).scale.set(0.95,0.78,1.1);
      abdomen=new THREE.Group();abdomen.position.set(0,0.08,-0.14);body.add(abdomen);
      add(new THREE.SphereGeometry(0.56,12,10),bodyMat,0,0.14,-0.48,abdomen).scale.set(0.96,0.88,1.18);
      add(new THREE.OctahedronGeometry(0.16,0),MSU(0xd62424,0.3,0.1,0x660000,0.4),0,0.62,-0.46,abdomen).scale.set(0.8,0.2,1.4);
      // 6 glowing crimson eyes + moving fangs
      for(const [ex,ey,ez,es] of [[-0.1,0.1,0.58,0.055],[0.1,0.1,0.58,0.055],[-0.2,0.12,0.5,0.038],[0.2,0.12,0.5,0.038],[-0.05,0.18,0.55,0.03],[0.05,0.18,0.55,0.03]]){
        add(new THREE.SphereGeometry(es,6,6),eyeM,ex,ey,ez,body);
      }
      for(const sx of [-1,1]){
        const fg=new THREE.Group();fg.position.set(sx*0.12,-0.06,0.54);body.add(fg);
        add(new THREE.ConeGeometry(0.045,0.22,5),dark,0,-0.1,0.04,fg,Math.PI-0.25,0,sx*0.2);
        fangs.push(fg);
      }
      // 8 articulated 2-segment legs: 0..3 left (front->back), 4..7 right (front->back)
      for(let i=0;i<8;i++){
        const side=i<4?1:-1,k=i%4;
        const baseY=(1.5-k)*0.34*side;
        const hip=new THREE.Group();hip.position.set(side*0.26,0.06,0.3-k*0.2);hip.rotation.order='YXZ';hip.rotation.y=baseY;body.add(hip);
        // femur goes out and up
        const fem=add(new THREE.CapsuleGeometry(0.042,0.48,4,6),dark,side*0.28,0.2,0,hip,0,0,-side*1.02);
        const knee=new THREE.Group();knee.position.set(side*0.54,0.38,0);hip.add(knee);
        // tibia angles sharply down to ground
        add(new THREE.CapsuleGeometry(0.032,0.78,4,6),dark,side*0.2,-0.42,0,knee,0,0,side*0.42);
        legs.push({hip,knee,side,k,baseY});
      }
      break;}

    case 'bat':{
      body=new THREE.Group();body.position.set(0,0.45,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CapsuleGeometry(0.22,0.26,5,9),bodyMat,0,0,0,body,0.25);
      head=new THREE.Group();head.position.set(0,0.24,0.12);body.add(head);
      add(new THREE.SphereGeometry(0.18,9,8),bodyMat,0,0,0,head);
      add(new THREE.ConeGeometry(0.06,0.12,5),dark,0,-0.03,0.17,head,Math.PI/2);
      for(const sx of [-1,1]){
        add(new THREE.ConeGeometry(0.075,0.26,5),dark,sx*0.13,0.2,0,head,0.1,0,-sx*0.28);
        add(new THREE.SphereGeometry(0.038,6,6),MG(0xff524a),sx*0.08,0.03,0.15,head);
        // 2-segment articulated leathery wings
        const wIn=new THREE.Group();wIn.position.set(sx*0.18,0.06,0);body.add(wIn);
        const wMat=MS(0x2a203b,0.78,0.05,{side:THREE.DoubleSide});
        add(new THREE.CapsuleGeometry(0.03,0.52,4,6),dark,sx*0.28,0.06,0.06,wIn,0,0,Math.PI/2);
        add(box(0.56,0.024,0.42),wMat,sx*0.28,0,-0.08,wIn);
        const wOut=new THREE.Group();wOut.position.set(sx*0.56,0.02,0.02);wIn.add(wOut);
        add(new THREE.CapsuleGeometry(0.022,0.54,4,6),dark,sx*0.28,0,0.02,wOut,0,0,Math.PI/2);
        add(box(0.58,0.02,0.34),wMat,sx*0.28,-0.01,-0.1,wOut,0,sx*-0.22,0);
        wings.push({in:wIn,out:wOut,sx});
      }
      break;}

    case 'skeleton':{
      body=new THREE.Group();body.position.set(0,0.85,0);body.rotation.order='YXZ';inner.add(body);
      // pelvis + spine + ribcage + ragged cloak
      add(box(0.36,0.14,0.2),boneM,0,-0.02,0,body);
      add(new THREE.CylinderGeometry(0.05,0.05,0.54,6),boneM,0,0.28,0,body);
      for(let i=0;i<4;i++)add(new THREE.TorusGeometry(0.17-i*0.01,0.026,5,10),boneM,0,0.18+i*0.11,0.02,body,Math.PI/2);
      add(new THREE.ConeGeometry(0.34,0.46,8,1,true),MS(0x3a3242,0.92,0,{side:THREE.DoubleSide}),0,0.34,-0.04,body);
      // skull + jaw + glowing eyes
      head=new THREE.Group();head.position.set(0,0.62,0.02);body.add(head);
      add(new THREE.SphereGeometry(0.21,10,9),boneM,0,0.14,0,head).scale.set(0.92,1.02,1);
      add(box(0.16,0.1,0.16),boneM,0,-0.01,0.06,head);
      for(const sx of [-0.075,0.075]){
        add(new THREE.SphereGeometry(0.048,6,6),blackGloss,sx,0.14,0.17,head);
        add(new THREE.SphereGeometry(0.026,5,5),MG(0xff622a),sx,0.14,0.2,head);
      }
      // quiver on back
      add(new THREE.CylinderGeometry(0.07,0.055,0.46,6),MS(0x5a3c24,0.85,0),0.12,0.34,-0.22,body,0,0,-0.32);
      // 2-joint bone legs
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.12,0.82,0);inner.add(hip);
        add(new THREE.CapsuleGeometry(0.042,0.32,4,6),boneM,0,-0.2,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.4,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.036,0.32,4,6),boneM,0,-0.2,0,knee);
        add(box(0.1,0.06,0.18),boneM,0,-0.4,0.04,knee);
        legs.push({hip,knee});
      }
      // 2-joint bone arms + bow in left hand
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.28,0.52,0);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.036,0.24,4,6),boneM,0,-0.15,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.29,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.032,0.24,4,6),boneM,0,-0.14,0,el);
        if(sx===1){
          const bow=new THREE.Group();bow.position.set(0,-0.28,0.08);bow.rotation.x=Math.PI/2;el.add(bow);
          add(new THREE.TorusGeometry(0.48,0.03,5,14,Math.PI),MS(0x6b4428,0.84,0.04),0,0,0,bow,0,Math.PI/2,Math.PI/2);
          add(box(0.012,0.96,0.012),MG(0xeae6dc),0,0,0,bow);
        }
        arms.push({sh,el});
      }
      break;}

    case 'crab':{
      body=new THREE.Group();body.position.set(0,0.44,0);body.rotation.order='YXZ';inner.add(body);
      const shell=add(new THREE.SphereGeometry(0.56,12,9),bodyMat,0,0.08,-0.02,body);shell.scale.set(1.2,0.54,0.95);
      for(let i=-1;i<=1;i++)add(new THREE.ConeGeometry(0.08,0.22,5),acc,i*0.26,0.34,-0.08,body,-0.2);
      // bobbing eyestalks
      for(const sx of [-1,1]){
        const es=new THREE.Group();es.position.set(sx*0.22,0.24,0.38);body.add(es);
        add(new THREE.CylinderGeometry(0.03,0.035,0.26,6),bodyMat,0,0.12,0,es);
        add(new THREE.SphereGeometry(0.068,7,6),blackGloss,0,0.26,0.02,es);
        add(new THREE.SphereGeometry(0.022,5,5),whiteDot,sx*0.02,0.29,0.07,es);
        eyestalks.push(es);
        // large articulated snapping pincer arms
        const pa=new THREE.Group();pa.position.set(sx*0.52,0.04,0.34);pa.rotation.order='YXZ';body.add(pa);
        add(new THREE.CapsuleGeometry(0.075,0.24,4,7),bodyMat,sx*0.06,0,0.18,pa,Math.PI/2);
        const claw=new THREE.Group();claw.position.set(sx*0.08,0.02,0.36);pa.add(claw);
        const topJ=new THREE.Group();claw.add(topJ);
        add(new THREE.ConeGeometry(0.11,0.34,6),bodyMat,0,0.05,0.16,topJ,Math.PI/2-0.18).scale.set(0.9,1,0.55);
        const botJ=new THREE.Group();claw.add(botJ);
        add(new THREE.ConeGeometry(0.09,0.28,6),acc,0,-0.05,0.14,botJ,Math.PI/2+0.18).scale.set(0.85,1,0.5);
        pincers.push({arm:pa,top:topJ,bot:botJ,sx});
      }
      // 6 jointed 2-segment crab legs
      for(let i=0;i<6;i++){
        const side=i<3?1:-1,k=i%3,baseY=(1-k)*0.36*side;
        const hip=new THREE.Group();hip.position.set(side*0.54,-0.02,0.16-k*0.24);hip.rotation.order='YXZ';hip.rotation.y=baseY;body.add(hip);
        add(new THREE.CapsuleGeometry(0.045,0.34,4,6),dark,side*0.2,0.08,0,hip,0,0,-side*1.1);
        const knee=new THREE.Group();knee.position.set(side*0.38,0.16,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.036,0.52,4,6),dark,side*0.14,-0.28,0,knee,0,0,side*0.42);
        legs.push({hip,knee,side,k,baseY});
      }
      break;}

    case 'golem':{
      const isYeti=T.col===0xeef3f8,isMagma=T.col===0x2e2624||T.col===0x2a2220;
      const accE=MSU(T.acc||0xffd166,0.24,0.3,T.acc||0xffd166,0.9);
      body=new THREE.Group();body.position.set(0,0.92,0);body.rotation.order='YXZ';inner.add(body);
      // broad sculpted upper torso + waist + glowing core runes
      add(new THREE.CylinderGeometry(0.56,0.42,0.52,8),bodyMat,0,0.18,0,body);
      const chest=add(isYeti?new THREE.SphereGeometry(0.68,10,9):new THREE.DodecahedronGeometry(0.72,0),bodyMat,0,0.68,0.04,body);
      chest.scale.set(1.22,0.88,0.88);
      core=add(new THREE.OctahedronGeometry(0.24,0),accE,0,0.66,0.56,body);core.scale.set(1.1,1.3,0.45);
      add(box(0.55,0.1,0.06),accE,0,0.42,0.5,body);
      // armored shoulder pauldrons / yeti fur ruff / magma shards
      for(const sx of [-1,1]){
        add(isYeti?new THREE.SphereGeometry(0.32,8,7):new THREE.DodecahedronGeometry(0.34,0),isYeti?bodyMat:dark,sx*0.86,0.98,0,body);
        if(isMagma){
          const sh=add(new THREE.OctahedronGeometry(0.16,0),accE,sx*0.92,1.36,-0.1,body);shards.push(sh);
        }
      }
      // head
      head=new THREE.Group();head.position.set(0,1.22,0.14);body.add(head);
      add(isYeti?new THREE.SphereGeometry(0.34,10,8):new THREE.DodecahedronGeometry(0.34,0),bodyMat,0,0.16,0,head).scale.set(1.05,0.95,0.95);
      add(box(0.46,0.1,0.14),dark,0,0.26,0.28,head);
      for(const sx of [-0.12,0.12])add(box(0.11,0.07,0.05),accE,sx,0.18,0.32,head);
      if(isYeti)for(const sx of [-1,1])add(new THREE.ConeGeometry(0.07,0.36,5),MS(0x7c8a98,0.5,0.2),sx*0.32,0.38,0,head,0.2,0,-sx*0.7);
      // 2-joint pillar legs
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.36,0.88,0);inner.add(hip);
        add(new THREE.CapsuleGeometry(0.2,0.26,4,7),bodyMat,0,-0.22,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.44,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.19,0.26,4,7),dark,0,-0.22,0,knee);
        add(box(0.38,0.16,0.48),dark,0,-0.38,0.06,knee);
        legs.push({hip,knee});
      }
      // 2-joint massive arms
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.92,0.86,0);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.19,0.36,4,7),bodyMat,0,-0.28,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.56,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.22,0.42,4,7),bodyMat,0,-0.3,0,el);
        add(new THREE.DodecahedronGeometry(0.28,0),isMagma?accE:dark,0,-0.62,0.04,el);
        arms.push({sh,el});
      }
      break;}

    case 'wolf':{
      // sleek articulated canine with fur ruff, muzzle, ears, 2-seg bushy tail, 4 2-joint legs
      body=new THREE.Group();body.position.set(0,0.78,0);body.rotation.order='YXZ';inner.add(body);
      const chest=add(new THREE.CapsuleGeometry(0.28,0.42,5,10),bodyMat,0,0.06,0.2,body,Math.PI/2);chest.scale.set(1.04,1,1.08);
      add(new THREE.CapsuleGeometry(0.22,0.42,5,9),bodyMat,0,0.04,-0.28,body,Math.PI/2);
      // shoulder fur ruff
      add(new THREE.SphereGeometry(0.32,10,8),MS(T.boss?0xffffff:0xe4edf5,0.88,0),0,0.12,0.44,body).scale.set(0.95,1.05,0.85);
      if(T.boss){
        for(let i=0;i<5;i++)add(new THREE.ConeGeometry(0.075,0.34,5),MSU(0x9fe6ff,0.2,0.3,0x4ac8ff,0.6),0,0.38-i*0.03,0.46-i*0.18,body,-0.45);
      }
      // head + muzzle + ears + glowing eyes
      head=new THREE.Group();head.position.set(0,0.22,0.56);head.rotation.order='YXZ';body.add(head);
      add(new THREE.SphereGeometry(0.22,10,9),bodyMat,0,0.06,0.12,head).scale.set(0.92,0.88,1.1);
      add(new THREE.CapsuleGeometry(0.095,0.2,4,8),bodyMat,0,-0.01,0.34,head,Math.PI/2);
      add(new THREE.SphereGeometry(0.048,6,6),blackGloss,0,0.01,0.48,head);
      for(const sx of [-1,1]){
        add(new THREE.SphereGeometry(0.042,6,6),eyeM,sx*0.11,0.1,0.27,head);
        const ear=new THREE.Group();ear.position.set(sx*0.13,0.22,0.06);head.add(ear);
        add(new THREE.ConeGeometry(0.068,0.24,5),bodyMat,0,0.1,0,ear,-0.1,0,-sx*0.18);
        ears.push(ear);
      }
      // 2-segment bushy tail
      const t0=new THREE.Group();t0.position.set(0,0.12,-0.56);body.add(t0);
      add(new THREE.CapsuleGeometry(0.075,0.28,4,7),bodyMat,0,0,-0.18,t0,Math.PI/2-0.25);
      const t1=new THREE.Group();t1.position.set(0,-0.06,-0.34);t0.add(t1);
      add(new THREE.ConeGeometry(0.085,0.38,6),MS(0x9aaab8,0.88,0),0,-0.02,-0.18,t1,-Math.PI/2+0.15);
      tail.push(t0,t1);
      // 4 2-joint canine legs: FL(0), FR(1), BL(2), BR(3)
      const legM=MS(0x98a6b4,0.84,0.02);
      for(const [sx,sz] of [[1,0.38],[-1,0.38],[1,-0.4],[-1,-0.4]]){
        const hip=new THREE.Group();hip.position.set(sx*0.18,-0.12,sz);body.add(hip);
        add(new THREE.CapsuleGeometry(0.072,0.24,4,7),bodyMat,0,-0.16,0,hip);
        const knee=new THREE.Group();knee.position.set(0,-0.32,0);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.052,0.26,4,7),legM,0,-0.16,0,knee);
        add(new THREE.SphereGeometry(0.068,6,6),dark,0,-0.32,0.04,knee).scale.set(1,0.65,1.25);
        legs.push({hip,knee});
      }
      break;}

    case 'wraith':{
      const robe=new THREE.MeshStandardMaterial({color:T.col,roughness:0.45,metalness:0.12,transparent:true,opacity:0.84,emissive:T.col,emissiveIntensity:0.32,side:THREE.DoubleSide});
      bodyMat.dispose();matOut=robe;
      body=new THREE.Group();body.position.set(0,1.0,0);body.rotation.order='YXZ';inner.add(body);
      const cloak=add(new THREE.ConeGeometry(0.56,1.65,10,1,true),robe,0,-0.05,0,body,Math.PI);
      core=add(new THREE.OctahedronGeometry(0.24,0),MSU(eyeCol,0.2,0.2,eyeCol,1.1),0,0.25,0,body);
      // tattered shoulder mantle & cowl
      add(new THREE.TorusGeometry(0.32,0.11,6,12),robe,0,0.66,0,body,Math.PI/2);
      head=new THREE.Group();head.position.set(0,0.88,0.04);body.add(head);
      add(new THREE.ConeGeometry(0.32,0.52,8),robe,0,0.16,-0.04,head,-0.25);
      add(new THREE.SphereGeometry(0.18,8,7),blackGloss,0,0.04,0.06,head);
      for(const sx of [-0.08,0.08])add(new THREE.SphereGeometry(0.04,6,6),eyeM,sx,0.06,0.22,head);
      // floating clawed spectral arms
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.44,0.6,0.06);sh.rotation.order='YXZ';body.add(sh);
        add(new THREE.CapsuleGeometry(0.065,0.32,4,6),robe,0,-0.2,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.38,0);sh.add(el);
        add(new THREE.ConeGeometry(0.08,0.36,5),robe,0,-0.16,0.06,el,Math.PI+0.2);
        arms.push({sh,el});
      }
      // 4 orbiting elemental shards
      const shardM=MSU(T.col,0.2,0.3,T.col,0.8);
      for(let i=0;i<4;i++){const sh=add(new THREE.OctahedronGeometry(0.12,0),shardM,0,0.3,0,body);shards.push(sh);}
      break;}

    case 'toad':{
      // lumpy amphibian with inflatable pulsing throat sac & folding hind leaping legs
      body=new THREE.Group();body.position.set(0,0.48,0);body.rotation.order='YXZ';inner.add(body);
      const belly=add(new THREE.SphereGeometry(0.68,14,11),bodyMat,0,0.08,0,body);belly.scale.set(1.18,0.72,1.12);
      // warts on back
      for(let i=0;i<6;i++){const a=i/6*TAU;add(new THREE.SphereGeometry(0.11,6,6),dark,Math.cos(a)*0.36,0.44,Math.sin(a)*0.32-0.06,body).scale.y=0.55;}
      // inflatable vocal throat sac
      throat=add(new THREE.SphereGeometry(0.32,10,8),MS(0xc6d47a,0.42,0.02),0,-0.1,0.52,body);throat.scale.set(1.1,0.75,0.9);
      // bulbous eyes on upper ridges
      for(const sx of [-0.36,0.36]){
        add(new THREE.SphereGeometry(0.19,9,8),bodyMat,sx,0.46,0.38,body);
        add(new THREE.SphereGeometry(0.14,9,8),MS(0xf2db55,0.18,0.05),sx,0.48,0.46,body);
        add(box(0.055,0.14,0.05),blackGloss,sx,0.48,0.59,body);
      }
      add(box(0.72,0.05,0.08),dark,0,0.08,0.72,body);
      if(T.boss){
        // glowing swamp mushroom crown on Bog Mother
        for(let i=-2;i<=2;i++){
          const x=i*0.18,z=-0.15-Math.abs(i)*0.08;
          add(new THREE.CylinderGeometry(0.04,0.05,0.28,5),boneM,x,0.62,z,body);
          add(new THREE.ConeGeometry(0.16,0.14,7),MSU(0x9cff57,0.35,0.05,0x4aa822,0.6),x,0.78,z,body);
        }
      }
      // front forelegs
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.54,-0.08,0.38);body.add(sh);
        add(new THREE.CapsuleGeometry(0.085,0.22,4,7),bodyMat,0,-0.15,0.06,sh,-0.25);
        add(box(0.18,0.05,0.22),dark,0,-0.32,0.14,sh);
        arms.push({sh,el:sh});
      }
      // articulated leaping hind legs (thigh + folded calf + webbed foot)
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.58,-0.08,-0.28);body.add(hip);
        add(new THREE.CapsuleGeometry(0.13,0.26,4,7),bodyMat,sx*0.08,-0.04,-0.14,hip,1.15,0,sx*0.2);
        const knee=new THREE.Group();knee.position.set(sx*0.12,-0.16,-0.3);hip.add(knee);
        add(new THREE.CapsuleGeometry(0.095,0.28,4,7),bodyMat,0,-0.12,0.16,knee,-0.95);
        add(box(0.24,0.05,0.32),dark,0,-0.24,0.28,knee);
        legs.push({hip,knee});
      }
      break;}

    case 'imp':{
      body=new THREE.Group();body.position.set(0,0.68,0);body.rotation.order='YXZ';inner.add(body);
      add(new THREE.CapsuleGeometry(0.24,0.32,5,9),bodyMat,0,0.06,0,body);
      head=new THREE.Group();head.position.set(0,0.4,0.06);body.add(head);
      add(new THREE.SphereGeometry(0.21,10,9),bodyMat,0,0.08,0,head);
      for(const sx of [-1,1]){
        add(new THREE.ConeGeometry(0.055,0.28,5),dark,sx*0.14,0.28,-0.02,head,-0.25,0,-sx*0.55);
        add(new THREE.ConeGeometry(0.05,0.18,4),bodyMat,sx*0.23,0.12,-0.02,head,0,0,-sx*1.15);
        add(new THREE.SphereGeometry(0.044,6,6),eyeM,sx*0.08,0.1,0.18,head);
        // 2-segment bat wings
        const wIn=new THREE.Group();wIn.position.set(sx*0.22,0.18,-0.14);body.add(wIn);
        const wMat=MS(0x7c1810,0.72,0.06,{side:THREE.DoubleSide});
        add(box(0.46,0.025,0.34),wMat,sx*0.23,0,-0.06,wIn);
        const wOut=new THREE.Group();wOut.position.set(sx*0.46,0,-0.02);wIn.add(wOut);
        add(box(0.44,0.02,0.26),wMat,sx*0.22,0,-0.08,wOut,0,-sx*0.25,0);
        wings.push({in:wIn,out:wOut,sx});
      }
      // 2-segment whipping barbed tail
      const t0=new THREE.Group();t0.position.set(0,-0.12,-0.22);body.add(t0);
      add(new THREE.CapsuleGeometry(0.036,0.3,4,6),bodyMat,0,-0.05,-0.16,t0,Math.PI/2-0.3);
      const t1=new THREE.Group();t1.position.set(0,-0.1,-0.34);t0.add(t1);
      add(new THREE.CapsuleGeometry(0.028,0.26,4,6),bodyMat,0,0,-0.14,t1,Math.PI/2);
      add(new THREE.ConeGeometry(0.075,0.16,4),dark,0,0,-0.32,t1,-Math.PI/2);
      tail.push(t0,t1);
      // dangling legs
      for(const sx of [1,-1]){
        const hip=new THREE.Group();hip.position.set(sx*0.12,-0.18,0);body.add(hip);
        add(new THREE.CapsuleGeometry(0.055,0.22,4,6),bodyMat,0,-0.14,0,hip,0.35);
        legs.push({hip,knee:hip});
      }
      // clawed arms + swirling fire orb
      for(const sx of [1,-1]){
        const sh=new THREE.Group();sh.position.set(sx*0.28,0.22,0.04);body.add(sh);
        add(new THREE.CapsuleGeometry(0.05,0.22,4,6),bodyMat,0,-0.14,0,sh);
        const el=new THREE.Group();el.position.set(0,-0.25,0);sh.add(el);
        add(new THREE.CapsuleGeometry(0.044,0.18,4,6),dark,0,-0.1,0,el);
        if(sx===-1)orb=add(new THREE.OctahedronGeometry(0.14,1),MSU(0xffb83c,0.15,0.1,0xff5a12,1.1),0,-0.24,0.1,el);
        arms.push({sh,el});
      }
      break;}
  }

  inner.scale.setScalar(T.scale);
  const top=({golem:2.8,wraith:2.4,skeleton:2.05,bat:1.25,imp:1.85,wolf:1.65,boar:1.55,spider:1.5,toad:1.45,crab:1.25,slime:1.35,thorn:1.7})[T.model]*T.scale+(T.fly||0);
  const bg=new THREE.Sprite(new THREE.SpriteMaterial({color:0x220000,depthWrite:false}));bg.scale.set(1.0,0.1,1);bg.position.y=top;g.add(bg);
  const fg=new THREE.Sprite(new THREE.SpriteMaterial({color:T.boss?0xffb020:0xff5050,depthWrite:false}));fg.center.set(0,0.5);fg.scale.set(1.0,0.1,1);fg.position.set(-0.5,top,0.001);g.add(fg);
  bg.visible=fg.visible=false;

  // ground telegraph ring for boss slams
  let slamRing=null;
  if(T.boss&&T.slam){
    const rm=new THREE.MeshBasicMaterial({color:0xff5a22,transparent:true,opacity:0.55,side:THREE.DoubleSide,depthWrite:false});
    slamRing=new THREE.Mesh(ringGeo,rm);slamRing.visible=false;scene.add(slamRing);
  }
  const shadow=makeShadow(Math.max(0.55,T.radius*1.15));shadow.visible=false;
  g.visible=false;scene.add(g);
  return {g,inner,body,head,abdomen,core,throat,orb,bodyMat:matOut,legs,arms,wings,tail,ears,shards,pincers,fangs,eyestalks,bg,fg,shadow,slamRing};
}

// ------------------------------------------------------------ spawning
const enemies=[];
function spawnEnemy(type,x,z,home){
  const T=ETYPES[type],m=buildMonster(T);
  const e={type,T,...m,pos:new THREE.Vector3(x,heightAt(x,z),z),spawn:{x,z},home:home||{x,z},kb:new THREE.Vector3(),hp:T.hp,maxHp:T.hp,
    alive:true,dyingT:0,state:'idle',t:rr(0,2),wx:x,wz:z,facing:rand()*TAU,prevFacing:0,vx:0,vz:0,roll:0,slopePitch:0,recoil:0,
    hurtT:0,radius:T.radius,speed:T.speed,reach:T.reach,windup:T.windup,dmg:T.dmg,aggro:T.aggro,
    tgt:null,bobT:rand()*6,slowT:0,burnT:0,burnTick:0,markRole:null,markT:0,provoked:false,slamCd:4,volleyCd:3,hopT:rand(),wasHopAir:false,sq:1,sqVel:0,
    prevStep:0,grazeT:rand()*4,near:false,boss:!!T.boss,lastHitBy:null};
  e.prevFacing=e.facing;
  enemies.push(e);return e;
}
const CAMP_COMP={
  meadow:[['thornling','thornling','thornling'],['thornling','thornling','brute'],['slime','slime','slime','thornling']],
  forest:[['spider','spider','spider'],['thornling','thornling','brute'],['slime','spider','spider'],['brute','spider','spider']],
  desert:[['scuttler','scuttler','scuttler'],['scuttler','scuttler','golem'],['dustwraith','dustwraith','scuttler']],
  marsh:[['toad','toad','bogling'],['bogling','bogling','bogling','toad'],['slime','toad','bogling']],
  frost:[['wolf','wolf','wolf'],['wolf','wolf','yeti'],['icewraith','icewraith','wolf']],
  ember:[['imp','imp','imp'],['imp','imp','magmagolem'],['magmagolem','imp','imp']],
};
const WANDER={meadow:['boar','boar','slime','thornling'],forest:['boar','spider','spider','slime'],desert:['scuttler','scuttler','dustwraith'],
  marsh:['toad','bogling','slime'],frost:['wolf','wolf','icewraith'],ember:['imp','imp','magmagolem']};
for(const c of campDefs){
  makeCampfire(c.x,c.z,'Monster camp',{enemy:true});
  const comp=pick(CAMP_COMP[c.biome]);
  comp.forEach((t,i)=>{const a=i/comp.length*TAU+rand(),x=c.x+Math.cos(a)*3.5,z=c.z+Math.sin(a)*3.5;spawnEnemy(t,x,z,c);});
}
for(let k=0,t=0;k<240&&t<20000;t++){
  const x=rr(-HALF+20,HALF-20),z=rr(-HALF+20,HALF-20),h=heightAt(x,z);if(h<1.4||h>40||nearSite(x,z,8)||lavaAt(x,z))continue;
  const d=Math.hypot(x,z);if(d<70)continue;
  const b=biomeAt(x,z),type=pick(WANDER[b]);const n=type==='wolf'?2:1;
  for(let i=0;i<n;i++)spawnEnemy(type,x+rr(-2,2),z+rr(-2,2),{x,z});k++;
}
// night creatures
for(let k=0,t=0;k<150&&t<20000;t++){
  const x=rr(-HALF+20,HALF-20),z=rr(-HALF+20,HALF-20),h=heightAt(x,z);if(h<1.4||h>40||nearSite(x,z,4)||Math.hypot(x,z)<60)continue;
  spawnEnemy(rand()<0.62?'bat':'skeleton',x,z,{x,z});k++;
}
// lantern guards
for(const L of lanternDefs){
  const b=L.biome==='sea'?'desert':L.biome;const list=L.biome==='sea'?['scuttler','scuttler','scuttler']:CAMP_COMP[b][0];
  if(L.name==='Glade Lantern')continue;
  list.forEach(t=>spawnEnemy(t,L.x+rr(-8,8),L.z+rr(-8,8),{x:L.x,z:L.z}));
}
// bosses
const bosses=[];
for(const l of lairDefs){const e=spawnEnemy(l.boss,l.x,l.z,{x:l.x,z:l.z});e.lair=l;bosses.push(e);
  // ring of standing stones
  for(let i=0;i<8;i++){const a=i/8*TAU,x=l.x+Math.cos(a)*17,z=l.z+Math.sin(a)*17,y=heightAt(x,z),s=new THREE.Mesh(new THREE.BoxGeometry(1.2,rr(3,5),1),M(0x5a5650));s.position.set(x,y+1.5,z);s.rotation.y=a;scene.add(s);addCollider(x,z,0.9,y+4);}
  const sk=textSprite('☠','#ff6a5a',80);sk.scale.set(3,3,1);sk.position.set(l.x,heightAt(l.x,l.z)+14,l.z);scene.add(sk);e.skull=sk;
}

// ------------------------------------------------------------ projectiles
const projs=[];
const PROJ_LOOK={
  arrow:{geo:new THREE.BoxGeometry(0.06,0.06,0.85),col:0x8a5a33},
  firearrow:{geo:new THREE.BoxGeometry(0.07,0.07,0.9),col:0xff822e},
  arcane:{geo:new THREE.OctahedronGeometry(0.24,0),col:0x7ff6ff},
  nature:{geo:new THREE.OctahedronGeometry(0.28,0),col:0x78ee6e},
  solar:{geo:new THREE.OctahedronGeometry(0.27,0),col:0xffd85a},
  fire:{geo:new THREE.IcosahedronGeometry(0.3,0),col:0xff7a22},
  frost:{geo:new THREE.OctahedronGeometry(0.3,0),col:0x9fe6ff},
  poison:{geo:new THREE.IcosahedronGeometry(0.32,0),col:0x8fd14f},
  star:{geo:new THREE.OctahedronGeometry(0.32,0),col:0xd9c8ff},
  sand:{geo:new THREE.IcosahedronGeometry(0.28,0),col:0xe2c08a},
};
const isArrowType=t=>t==='arrow'||t==='firearrow';
function spawnProj(o){
  const L=PROJ_LOOK[o.type]||PROJ_LOOK.arcane,m=new THREE.Mesh(L.geo,MG(L.col));m.position.set(o.x,o.y,o.z);
  m.lookAt(o.x+o.dx,o.y+o.dy,o.z+o.dz);scene.add(m);
  projs.push({...o,m,vx:o.dx*o.spd,vy:o.dy*o.spd,vz:o.dz*o.spd,life:o.life||2.6,grav:isArrowType(o.type)?4:0});
}
function explodeProj(pr){
  const x=pr.m.position.x,y=pr.m.position.y,z=pr.m.position.z;burst(x,y,z,(PROJ_LOOK[pr.type]||PROJ_LOOK.arcane).col,pr.splash?16:5,pr.splash?6:3,0.45);
  if(pr.splash&&pr.owner!=='enemy'){for(const e of enemies){if(!e.alive||!e.near)continue;const d=Math.hypot(e.pos.x-x,e.pos.z-z);if(d<pr.splash+e.radius)damageEnemy(e,Math.ceil(pr.dmg*0.6),pr.owner,{elem:pr.elem,dx:e.pos.x-x,dz:e.pos.z-z,kb:5});}}
  scene.remove(pr.m);pr.dead=true;
}
function updateProjs(dt){
  for(const pr of projs){
    if(pr.dead)continue;pr.life-=dt;pr.vy-=pr.grav*dt;
    const p=pr.m.position;p.x+=pr.vx*dt;p.y+=pr.vy*dt;p.z+=pr.vz*dt;
    if(!isArrowType(pr.type)){pr.m.rotation.x+=dt*6;pr.m.rotation.y+=dt*5;}else pr.m.lookAt(p.x+pr.vx,p.y+pr.vy,p.z+pr.vz);
    if(pr.life<=0||p.y<heightAt(p.x,p.z)){explodeProj(pr);continue;}
    if(pr.owner==='enemy'){
      for(const pl of players){if(pl.downed)continue;const dx=pl.pos.x-p.x,dz=pl.pos.z-p.z,dy=pl.pos.y+1-p.y;
        if(dx*dx+dz*dz<0.8&&Math.abs(dy)<1.3){damagePlayer(pl,pr.dmg,p.x-pr.vx,p.z-pr.vz);if(pr.type==='frost')pl.chillT=2.5;explodeProj(pr);break;}}
    } else {
      for(const e of enemies){if(!e.alive||!e.near)continue;const dx=e.pos.x-p.x,dz=e.pos.z-p.z,r=e.radius+0.45;
        if(dx*dx+dz*dz<r*r&&p.y>e.pos.y-0.5&&p.y<e.pos.y+(e.T.fly||0)+2.4*e.T.scale){damageEnemy(e,pr.dmg,pr.owner,{elem:pr.elem,dx:pr.vx,dz:pr.vz,kb:4});explodeProj(pr);break;}}
    }
  }
  for(let i=projs.length-1;i>=0;i--)if(projs[i].dead)projs.splice(i,1);
}
function fireAt(e,tgt,type,spread=0){
  const fy=(e.T.fly||0)+1*e.T.scale,sx=e.pos.x,sy=e.pos.y+fy,sz=e.pos.z;
  const tx=tgt.pos.x+tgt.vel.x*0.25,ty=tgt.pos.y+1,tz=tgt.pos.z+tgt.vel.z*0.25;
  let dx=tx-sx,dy=ty-sy,dz=tz-sz;const d=Math.hypot(dx,dy,dz)||1;dx/=d;dy/=d;dz/=d;
  if(spread){const c=Math.cos(spread),s=Math.sin(spread),nx=dx*c-dz*s,nz=dx*s+dz*c;dx=nx;dz=nz;}
  spawnProj({x:sx,y:sy,z:sz,dx,dy:dy+(type==='arrow'?0.05:0),dz,spd:type==='arrow'?24:15,dmg:e.dmg,type,owner:'enemy'});
}

// ------------------------------------------------------------ damage & death
function damageEnemy(e,dmg,p,o={}){
  if(!e.alive)return;
  // Kindred Bond combo strike when siblings alternate hits on the same foe
  let bonus=0;
  if(p&&p.role){
    if(e.markT>0&&e.markRole&&e.markRole!==p.role){
      bonus=2;e.markT=0;e.markRole=null;
      burst(e.pos.x,e.pos.y+1.1*e.T.scale+(e.T.fly||0),e.pos.z,0xffe066,14,6,0.5);
    } else {e.markRole=p.role;e.markT=5;}
  }
  e.hp-=(dmg+bonus);e.hurtT=0.26;e.recoil=1.0;e.provoked=true;e.lastHitBy=p;
  if(e.T.model==='slime'){e.sqVel-=5.5;}
  const nd=Math.hypot(o.dx||0,o.dz||0)||1,kb=(o.kb||10)*(e.T.heavy?0.35:1)*(e.boss?0.3:1);
  e.kb.set((o.dx||0)/nd*kb,0,(o.dz||0)/nd*kb);
  if(o.elem==='frost'){e.slowT=2.8;burst(e.pos.x,e.pos.y+1,e.pos.z,0xbff2ff,6,3,0.4);}
  if(o.elem==='fire'){e.burnT=3;}
  if(!e.T.heavy&&e.state==='windup'){e.state='recover';e.t=0.45;}
  if(e.state==='idle'||e.state==='return'){e.state='chase';}
  burst(e.pos.x,e.pos.y+0.9*e.T.scale+(e.T.fly||0),e.pos.z,0xfff2c0,8,5,0.35);
  if(e.hp<=0)killEnemy(e,p);
}
function killEnemy(e,p){
  e.alive=false;e.dyingT=e.boss?1.1:0.6;e.bg.visible=e.fg.visible=false;
  if(e.slamRing)e.slamRing.visible=false;
  stats.defeated++;
  burst(e.pos.x,e.pos.y+1,e.pos.z,e.T.col,e.boss?60:18,e.boss?10:6,e.boss?1.6:0.9);
  for(const [k,ch] of Object.entries(e.T.drops||{})){if(rand()<ch)addPickup(k.trim(),e.pos.x+rr(-1,1),e.pos.z+rr(-1,1),false);}
  const [c0,c1]=e.T.coins;const c=ri(c0,c1);
  if(e.boss){
    e.defeated=true;if(e.skull)e.skull.visible=false;
    for(const pl of players){pl.coins+=c;giveWeapon(pl,e.T.weapon,true);}
    const mw=resolveWeapon(e.T.weapon,'mage'),rw=resolveWeapon(e.T.weapon,'ranger');
    toastAll(`☠ ${e.T.name} is defeated! ☠<br><span style="font-size:15px">+${c} 🪙 each · Wren got ${wName(mw)} · Ash got ${wName(rw)}</span>`,5.5);
    for(let i=0;i<2;i++)addPickup('goldapple',e.pos.x+rr(-2,2),e.pos.z+rr(-2,2),false);
  } else if(p&&c>0){p.coins+=c;}
  questEvent('kill',e.type);
}
function damageAoE(x,z,r,dmg){for(const p of players){if(p.downed)continue;if(Math.hypot(p.pos.x-x,p.pos.z-z)<r)damagePlayer(p,dmg,x,z);}}

// ------------------------------------------------------------ AI & creature-specific procedural animation
function isNight(){return tod<0.22||tod>0.78;}
function animMonster(e,dt,t,spdActual,hopY,hopPh){
  const T=e.T,m=T.model,k=1-Math.exp(-12*dt);
  const spN=clamp(spdActual/Math.max(1,T.speed),0,1.4);
  const moving=clamp(spdActual/0.9,0,1);
  const wind=e.state==='windup'||e.state==='slam'||e.state==='volley';
  const windProg=wind?clamp(1-e.t/Math.max(0.2,e.state==='slam'?1.2:e.state==='volley'?0.8:e.windup),0,1):0;
  const breath=Math.sin(t*2.4+e.bobT*0.1);
  const ph=e.bobT;

  // recoil spring & smooth turn banking
  e.recoil=Math.max(0,e.recoil-dt*4.5);
  const turnR=dt>1e-4?clamp(angleDiff(e.prevFacing,e.facing)/dt,-6,6):0;
  e.prevFacing=e.facing;
  e.roll=lerp(e.roll,clamp(-turnR*0.075*(T.fly?2.2:moving),-0.45,0.45),1-Math.exp(-8*dt));

  // terrain slope pitch for grounded quadrupeds / spiders / crabs
  let tgtSlope=0;
  if(m==='boar'||m==='wolf'||m==='spider'||m==='crab'){
    const fx=Math.sin(e.facing)*0.9,fz=Math.cos(e.facing)*0.9;
    tgtSlope=clamp(-Math.atan2(heightAt(e.pos.x+fx,e.pos.z+fz)-heightAt(e.pos.x-fx,e.pos.z-fz),1.8),-0.45,0.45);
  }
  e.slopePitch=lerp(e.slopePitch,tgtSlope,1-Math.exp(-7*dt));

  const flyOff=T.fly?T.fly+Math.sin(ph*0.45)*0.28:0;
  e.g.position.set(e.pos.x,e.pos.y+flyOff+hopY,e.pos.z);
  e.g.rotation.y=e.facing;
  e.inner.rotation.z=e.roll;
  e.inner.rotation.x=e.slopePitch-e.recoil*0.26;
  e.inner.scale.setScalar(T.scale);

  // archetype-specific kinematics
  if(m==='boar'||m==='wolf'){
    const gallop=spN>0.55?smoothstep(0.55,0.9,spN):0;
    const s=Math.sin(ph),c=Math.cos(ph);
    // blend diagonal trot -> bounding gallop
    const fl=lerp(s,s,gallop),fr=lerp(-s,Math.sin(ph+0.45),gallop);
    const bl=lerp(-s,-s,gallop),br=lerp(s,-Math.sin(ph+0.45),gallop);
    const amp=moving*(0.52+gallop*0.48);
    const phases=[fl,fr,bl,br];
    e.legs.forEach((lg,i)=>{
      const p0=phases[i],pC=Math.cos(ph+(i%2?0.45:0)+(i>=2?Math.PI:0));
      lg.hip.rotation.x=p0*amp;
      lg.knee.rotation.x=(i<2?-0.15:0.22)+Math.max(0,(i<2?-pC:pC))*moving*(0.55+gallop*0.5)*(i<2?-1:1);
    });
    // spinal pitch & bounce
    e.body.position.y=(m==='wolf'?0.78:0.72)+Math.abs(s)*0.07*moving*(1+gallop*1.3)+breath*0.015;
    e.body.rotation.x=s*0.18*gallop+(wind?0.24*windProg:0);
    e.body.rotation.z=s*0.05*moving*(1-gallop*0.5);
    // foraging/sniffing idle for boar, alert scanning for wolf
    if(e.head){
      if(m==='boar'&&moving<0.15&&!wind){
        const forage=Math.sin(t*0.7+e.grazeT)>0.15?1:0;
        const dip=forage*(0.52+Math.sin(t*6.5)*0.08);
        e.head.rotation.x=lerp(e.head.rotation.x,dip,k);
        e.head.rotation.y=lerp(e.head.rotation.y,Math.sin(t*1.4+e.grazeT)*0.32,k);
      } else {
        const lung=wind?(m==='wolf'?-0.22:0.35)*windProg:0;
        e.head.rotation.x=lerp(e.head.rotation.x,-e.body.rotation.x*0.6+lung+breath*0.04,k);
        e.head.rotation.y=lerp(e.head.rotation.y,moving<0.2?Math.sin(t*1.1+e.grazeT)*0.38:0,k);
      }
    }
    e.ears.forEach((er,i)=>{er.rotation.z=(i?-1:1)*(0.12+(wind?0.35:0)+Math.sin(t*7+i+e.grazeT)*0.06);});
    if(e.tail.length){
      e.tail[0].rotation.y=Math.sin(t*(4+spN*6)+e.grazeT)*(0.25+spN*0.2);
      e.tail[0].rotation.x=lerp(0.15,-0.32,gallop);
      if(e.tail[1])e.tail[1].rotation.y=Math.sin(t*(4+spN*6)-0.7+e.grazeT)*0.35;
    }
    if(gallop>0.4){
      if((e.prevStep<=0&&s>0)||(e.prevStep>=0&&s<0))stepDust(e.pos.x,e.pos.y,e.pos.z,biomeAt(e.pos.x,e.pos.z),2,2.2);
      e.prevStep=s;
    }
  } else if(m==='spider'){
    // alternating tetrapod gait: (0,2,5,7) vs (1,3,4,6)
    e.legs.forEach((lg,i)=>{
      const grp=((i<4?i:i-4)+(i<4?0:1))%2;
      const p=ph*1.35+grp*Math.PI+(lg.k*0.35);
      const sw=Math.sin(p)*moving,lift=Math.max(0,Math.cos(p))*moving;
      const flare=wind&&(lg.k===0)?windProg*0.95:0;
      lg.hip.rotation.y=lg.baseY+sw*0.36;
      lg.hip.rotation.z=lg.side*(lift*0.32+flare);
      lg.knee.rotation.z=-lg.side*(lift*0.35+flare*0.6);
    });
    e.body.position.y=0.56+Math.abs(Math.sin(ph*1.35))*0.05*moving+(wind?0.22*windProg:0);
    e.body.rotation.x=wind?-0.42*windProg:0.04*moving;
    if(e.abdomen)e.abdomen.rotation.x=Math.sin(t*3.5+e.grazeT)*0.07+Math.sin(ph*2)*0.05*moving;
    e.fangs.forEach((f,i)=>{f.rotation.z=(i?-1:1)*(0.12+Math.sin(t*12+i)*0.12+(wind?0.3:0));});
  } else if(m==='crab'){
    // wave-phase 6-leg scuttle + snapping pincers
    e.legs.forEach((lg,i)=>{
      const p=ph*1.5+lg.k*1.2+(lg.side>0?0:Math.PI);
      const sw=Math.sin(p)*moving,lift=Math.max(0,Math.cos(p))*moving;
      lg.hip.rotation.y=lg.baseY+sw*0.34;
      lg.hip.rotation.z=lg.side*lift*0.3;
      lg.knee.rotation.z=-lg.side*lift*0.25;
    });
    e.body.position.y=0.44+Math.abs(Math.sin(ph*1.5))*0.04*moving;
    e.body.rotation.z=Math.sin(ph*1.5)*0.07*moving;
    e.eyestalks.forEach((es,i)=>{es.rotation.x=Math.sin(t*4+i*1.7)*0.12;});
    e.pincers.forEach((pc,i)=>{
      const snap=Math.pow(Math.max(0,Math.sin(t*(wind?14:3.2)+i*1.5)),4);
      pc.arm.rotation.x=wind?lerp(-0.2,-0.85,windProg):-0.15-Math.sin(t*2.5+i)*0.1;
      pc.arm.rotation.y=pc.sx*(0.15+(wind?0.25*windProg:0));
      pc.top.rotation.x=-0.12-snap*0.42;pc.bot.rotation.x=0.12+snap*0.32;
    });
  } else if(m==='slime'){
    // damped harmonic squash & stretch spring
    const targetSq=hopY>0.06?(1+clamp(hopY*0.42,0,0.42)):(wind?0.72:1+breath*0.045);
    const accSq=(targetSq-e.sq)*58-e.sqVel*7.5;
    e.sqVel+=accSq*dt;e.sq=clamp(e.sq+e.sqVel*dt,0.52,1.55);
    const invW=1/Math.sqrt(e.sq);
    e.body.scale.set(invW,e.sq,invW);
    if(e.core){
      e.core.position.y=lerp(e.core.position.y,0.44+(e.sq-1)*0.18+Math.sin(t*3.2)*0.04,1-Math.exp(-6*dt));
      e.core.rotation.y+=dt*1.1;e.core.rotation.x+=dt*0.6;
    }
  } else if(m==='toad'){
    const inAir=hopY>0.06;
    const squat=!inAir&&moving>0.1&&hopPh>0.55?smoothstep(0.55,0.92,hopPh):0;
    const leapExt=inAir?Math.sin(clamp(hopPh/0.55,0,1)*Math.PI):0;
    e.body.position.y=0.48-squat*0.14;
    e.body.rotation.x=inAir?lerp(-0.48,0.42,clamp(hopPh/0.55,0,1)):(squat*0.16+(wind?-0.22*windProg:0));
    if(e.throat){
      const puff=1+Math.sin(t*(wind?14:3.2)+e.grazeT)*0.18+(wind?0.65*windProg:0);
      e.throat.scale.set(1.1*puff,0.75*puff,0.9*puff);
    }
    e.legs.forEach(lg=>{
      lg.hip.rotation.x=inAir?leapExt*1.35:-squat*0.35;
      lg.knee.rotation.x=inAir?-leapExt*1.1:squat*0.3;
    });
    e.arms.forEach(ar=>{ar.sh.rotation.x=inAir?-0.55:squat*0.25;});
  } else if(m==='bat'||m==='imp'){
    const wFreq=m==='bat'?11.5:13.5;
    const flap=Math.sin(t*wFreq+e.grazeT),flapLag=Math.sin(t*wFreq-0.6+e.grazeT);
    e.wings.forEach(w=>{
      w.in.rotation.z=w.sx*(flap*0.85+0.12);
      w.out.rotation.z=w.sx*(flapLag*0.62-0.18);
    });
    e.body.position.y=(m==='bat'?0.45:0.68)-flap*0.09;
    e.body.rotation.x=clamp(spN*0.38,0,0.45)+(wind?0.35*windProg:0);
    if(e.tail.length){
      e.tail[0].rotation.y=Math.sin(t*6+e.grazeT)*0.4;
      if(e.tail[1])e.tail[1].rotation.y=Math.sin(t*6-0.8+e.grazeT)*0.55;
    }
    if(e.arms.length){
      e.arms[0].sh.rotation.x=-0.35+Math.sin(t*5)*0.15;
      e.arms[1].sh.rotation.x=wind?lerp(-0.4,-2.3,windProg):-0.55+Math.sin(t*5+1)*0.15;
    }
    if(e.orb){e.orb.rotation.y+=dt*5;e.orb.scale.setScalar(wind?1+windProg*0.6:1);}
  } else if(m==='wraith'){
    e.body.position.y=1.0+Math.sin(t*2.6+e.grazeT)*0.16;
    e.body.rotation.x=lerp(e.body.rotation.x,clamp(spN*0.28,0,0.34),k);
    e.body.rotation.z=Math.sin(t*1.8+e.grazeT)*0.08+e.roll*0.6;
    if(e.core){e.core.rotation.y+=dt*2.5;e.core.scale.setScalar(1+Math.sin(t*5)*0.1+(wind?0.35*windProg:0));}
    e.arms.forEach((ar,i)=>{
      const sx=i?-1:1;
      ar.sh.rotation.x=wind?lerp(-0.4,-1.7,windProg):-0.4+Math.sin(t*2.8+i)*0.16;
      ar.sh.rotation.z=sx*(0.28+(wind?0.65*windProg:0));
    });
    const orbSpd=wind?6.5:2.1,orbR=wind?0.72+windProg*0.22:0.56;
    e.shards.forEach((sh,i)=>{
      const a=t*orbSpd+i*(TAU/e.shards.length)+e.grazeT;
      sh.position.set(Math.cos(a)*orbR,0.28+Math.sin(a*2)*0.18,Math.sin(a)*orbR);
      sh.rotation.y=a*2;sh.rotation.x=a;
    });
  } else if(m==='golem'){
    const s=Math.sin(ph*0.75),c=Math.cos(ph*0.75);
    const amp=moving*0.58;
    e.legs.forEach((lg,i)=>{
      const p0=i?-s:s,pC=i?c:-c;
      lg.hip.rotation.x=p0*amp;
      lg.knee.rotation.x=0.08+Math.max(0,pC)*moving*0.52;
    });
    // heavy side-to-side weight shift & boulder stride
    e.body.position.y=0.92+Math.abs(c)*0.08*moving+breath*0.02;
    e.body.rotation.z=s*0.11*moving;
    e.body.rotation.y=s*0.16*moving;
    e.body.rotation.x=0.08*moving+(wind?-0.22*windProg:0);
    if(e.state==='slam'){
      const u=windProg;
      e.arms.forEach((ar,i)=>{ar.sh.rotation.x=lerp(-0.4,-2.95,u);ar.sh.rotation.z=(i?-1:1)*0.28;ar.el.rotation.x=-0.35;});
    } else if(e.state==='windup'){
      e.arms[1].sh.rotation.x=lerp(-0.3,-2.65,windProg);e.arms[1].el.rotation.x=-0.45;
      e.arms[0].sh.rotation.x=-0.4;e.arms[0].el.rotation.x=-0.3;
    } else {
      e.arms[0].sh.rotation.x=-s*amp*0.85;e.arms[1].sh.rotation.x=s*amp*0.85;
      e.arms[0].el.rotation.x=-0.25-Math.max(0,-s)*0.3*moving;
      e.arms[1].el.rotation.x=-0.25-Math.max(0,s)*0.3*moving;
      e.arms[0].sh.rotation.z=0.12;e.arms[1].sh.rotation.z=-0.12;
    }
    if(e.core)e.core.scale.setScalar(1+Math.sin(t*4)*0.08+(wind?0.28*windProg:0));
    e.shards.forEach((sh,i)=>{sh.position.y=1.36+Math.sin(t*3.5+i*2)*0.12;sh.rotation.y+=dt*2;});
    if(moving>0.35){
      if((e.prevStep<=0&&s>0)||(e.prevStep>=0&&s<0))stepDust(e.pos.x,e.pos.y,e.pos.z,biomeAt(e.pos.x,e.pos.z),e.boss?5:3,e.boss?3.2:2.0);
      e.prevStep=s;
    }
  } else if(m==='skeleton'){
    const s=Math.sin(ph),c=Math.cos(ph),amp=moving*0.65;
    e.legs.forEach((lg,i)=>{const p0=i?-s:s,pC=i?c:-c;lg.hip.rotation.x=p0*amp;lg.knee.rotation.x=0.08+Math.max(0,pC)*moving*0.75;});
    e.body.position.y=0.85+Math.abs(c)*0.05*moving+breath*0.012;
    if(wind){
      e.body.rotation.y=lerp(e.body.rotation.y,-0.75,k);
      e.arms[0].sh.rotation.x=-1.52;e.arms[0].el.rotation.x=-0.12;
      e.arms[1].sh.rotation.x=-1.48;e.arms[1].el.rotation.x=-0.35-windProg*1.25;
      if(e.head)e.head.rotation.y=0.68;
    } else {
      e.body.rotation.y=lerp(e.body.rotation.y,s*0.18*moving,k);
      e.body.rotation.x=0.1*moving;
      e.arms[0].sh.rotation.x=-0.5-s*amp*0.5;e.arms[0].el.rotation.x=-0.5;
      e.arms[1].sh.rotation.x=s*amp*0.6;e.arms[1].el.rotation.x=-0.35;
      if(e.head)e.head.rotation.y=Math.sin(t*1.6+e.grazeT)*0.2;
    }
  } else if(m==='thorn'){
    const s=Math.sin(ph),c=Math.cos(ph),amp=moving*0.68;
    e.legs.forEach((lg,i)=>{const p0=i?-s:s,pC=i?c:-c;lg.hip.rotation.x=p0*amp;lg.knee.rotation.x=0.1+Math.max(0,pC)*moving*0.72;});
    e.body.position.y=0.62+Math.abs(c)*0.06*moving+breath*0.015;
    e.body.rotation.x=0.14*moving+(wind?-0.22*windProg:0);
    e.body.rotation.z=s*0.08*moving;
    e.body.rotation.y=s*0.18*moving;
    if(e.state==='slam'){
      e.arms[0].sh.rotation.x=lerp(-0.4,-2.8,windProg);e.arms[1].sh.rotation.x=lerp(-0.4,-2.8,windProg);
    } else if(wind){
      e.arms[1].sh.rotation.x=lerp(-0.3,-2.7,windProg);e.arms[1].el.rotation.x=-0.45;
      e.arms[0].sh.rotation.x=-0.5;
    } else {
      e.arms[0].sh.rotation.x=-s*amp*0.8;e.arms[1].sh.rotation.x=s*amp*0.75-(T.club?0.45:0);
      e.arms[0].el.rotation.x=-0.25-Math.max(0,-s)*0.3*moving;
      e.arms[1].el.rotation.x=-0.35-Math.max(0,s)*0.3*moving;
    }
    if(e.core)e.core.rotation.y+=dt*2;
  }

  // boss slam warning ring telegraph
  if(e.slamRing){
    if(e.state==='slam'){
      e.slamRing.visible=true;
      const gY=heightAt(e.pos.x,e.pos.z);
      e.slamRing.position.set(e.pos.x,gY+0.12,e.pos.z);
      const r=lerp(1.8,7.5,windProg);
      e.slamRing.scale.setScalar(r);
      e.slamRing.material.opacity=0.32+0.42*Math.abs(Math.sin(t*14));
    } else e.slamRing.visible=false;
  }

  // status emissive tinting
  if(e.bodyMat.emissive){
    if(e.hurtT>0){e.bodyMat.emissive.setHex(0xff2a2a);e.bodyMat.emissiveIntensity=0.9;}
    else if(wind){e.bodyMat.emissive.setHex(Math.floor(e.t*14)%2?0x663300:0x000000);e.bodyMat.emissiveIntensity=0.8;}
    else if(e.slowT>0){e.bodyMat.emissive.setHex(0x286888);e.bodyMat.emissiveIntensity=0.65;}
    else if(e.burnT>0){e.bodyMat.emissive.setHex(0x7a2600);e.bodyMat.emissiveIntensity=0.7;}
    else{e.bodyMat.emissive.setHex(T.model==='wraith'?T.col:0x000000);e.bodyMat.emissiveIntensity=T.model==='wraith'?0.32:0;}
  }

  const showBar=e.hp<e.maxHp&&!e.boss;e.bg.visible=e.fg.visible=showBar;if(showBar)e.fg.scale.x=Math.max(0,e.hp/e.maxHp);
  updateShadow(e.shadow,e.pos.x,e.pos.y+flyOff+hopY,e.pos.z,Math.max(0.55,T.radius*1.15),false);
}

function updateEnemy(e,dt,t=0){
  // smooth death collapse animation
  if(!e.alive){
    if(e.dyingT>0){
      e.dyingT-=dt;
      const dur=e.boss?1.1:0.6,k=clamp(1-e.dyingT/dur,0,1);
      e.g.visible=true;
      e.inner.rotation.x=lerp(0,-1.45,smoothstep(0,0.65,k));
      e.inner.rotation.z=lerp(0,0.55,k);
      const sc=e.T.scale*(1-smoothstep(0.45,1,k));
      e.inner.scale.setScalar(Math.max(0.01,sc));
      e.shadow.material.opacity=0.8*(1-k);
      if(e.dyingT<=0){e.g.visible=false;e.shadow.visible=false;}
    }
    return;
  }
  let tgt=null,td=1e9;for(const p of players){if(p.downed)continue;const d=Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z);if(d<td){td=d;tgt=p;}}
  let md=1e9;for(const p of players){md=Math.min(md,Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z));}
  const T=e.T,asleep=T.nocturnal&&!isNight()&&e.state==='idle';
  e.near=md<170&&!asleep;e.g.visible=e.near;
  if(!e.near){e.shadow.visible=false;if(e.slamRing)e.slamRing.visible=false;return;}
  if(md>130&&e.state==='idle'){updateShadow(e.shadow,e.pos.x,e.pos.y,e.pos.z,Math.max(0.55,T.radius*1.15),false);return;}
  e.hurtT=Math.max(0,e.hurtT-dt);e.t-=dt;e.slowT=Math.max(0,e.slowT-dt);e.markT=Math.max(0,e.markT-dt);e.slamCd-=dt;e.volleyCd-=dt;
  if(e.burnT>0){e.burnT-=dt;e.burnTick-=dt;if(e.burnTick<=0){e.burnTick=1;burst(e.pos.x,e.pos.y+1,e.pos.z,0xff8a2a,6,3,0.5);e.hp-=1;e.hurtT=0.15;if(e.hp<=0){killEnemy(e,e.lastHitBy);return;}}}
  const homeD=Math.hypot(e.pos.x-e.home.x,e.pos.z-e.home.z),leash=e.boss?40:65;
  const aggro=T.passive&&!e.provoked?0:e.aggro;
  if((e.state==='idle'||e.state==='return')&&tgt&&td<aggro&&homeD<leash-10)e.state='chase';
  let tx=null,tz=null,sp=0;const spd=e.speed*(e.slowT>0?0.45:1);
  switch(e.state){
    case 'idle':if(e.t<=0){e.t=rr(2.2,5.5);const a=rand()*TAU,r=rr(0,6);e.wx=e.home.x+Math.cos(a)*r;e.wz=e.home.z+Math.sin(a)*r;}tx=e.wx;tz=e.wz;sp=1.4;break;
    case 'return':tx=e.home.x;tz=e.home.z;sp=spd;if(homeD<2.5){e.state='idle';e.provoked=false;if(e.boss)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*0.5);}break;
    case 'chase':
      if(!tgt||td>Math.max(aggro,20)*1.8||homeD>leash){e.state='return';break;}
      tx=tgt.pos.x;tz=tgt.pos.z;sp=spd;
      if(e.boss&&T.slam&&e.slamCd<=0&&td<9){e.state='slam';e.t=1.2;e.slamCd=rr(6,9);break;}
      if(e.boss&&T.volley&&e.volleyCd<=0&&td>6&&td<32){e.state='volley';e.t=0.8;e.volleyCd=rr(4,6);e.tgt=tgt;break;}
      if(T.ai==='ranged'){
        if(td<T.range){sp=td<6?-spd*0.8:0;if(td>3.5&&e.t<=0){e.state='windup';e.t=e.windup;e.tgt=tgt;}else if(td<e.reach){e.state='windup';e.t=e.windup;e.tgt=tgt;e.melee=true;}}
      } else if(td<e.reach){e.state='windup';e.t=e.windup;e.tgt=tgt;}
      break;
    case 'windup':if(e.tgt){e.facing+=angleDiff(e.facing,Math.atan2(e.tgt.pos.x-e.pos.x,e.tgt.pos.z-e.pos.z))*Math.min(1,8*dt);}
      if(e.t<=0){const p=e.tgt;
        if(T.ai==='ranged'&&!e.melee){if(p&&!p.downed)fireAt(e,p,T.proj);e.state='recover';e.t=rr(1.0,1.8);}
        else{if(p&&!p.downed){const d=Math.hypot(p.pos.x-e.pos.x,p.pos.z-e.pos.z);if(d<e.reach+0.9&&Math.abs(p.pos.y-e.pos.y)<2.2+T.scale)damagePlayer(p,e.dmg,e.pos.x,e.pos.z);}
          burst(e.pos.x+Math.sin(e.facing)*1.2*T.scale,e.pos.y+0.5,e.pos.z+Math.cos(e.facing)*1.2*T.scale,0xd9c9a0,6,3,0.3);e.state='recover';e.t=0.7;}
        e.melee=false;}
      break;
    case 'slam':if(e.t<=0){const r=7.5;damageAoE(e.pos.x,e.pos.z,r,e.dmg+1);
        spawnGroundRing(e.pos.x,e.pos.y,e.pos.z,1.2,r,T.acc||0xff8a3a,0.5,0.75);
        for(let i=0;i<16;i++){const a=i/16*TAU;burst(e.pos.x+Math.cos(a)*r*0.7,e.pos.y+0.4,e.pos.z+Math.sin(a)*r*0.7,T.acc||0xd9c9a0,3,5,0.6);}
        e.state='recover';e.t=1.1;}break;
    case 'volley':if(e.tgt&&e.t<=0){for(let i=-2;i<=2;i++)fireAt(e,e.tgt,T.volley,i*0.22);e.state='recover';e.t=1.0;}break;
    case 'recover':if(e.t<=0)e.state=tgt?'chase':'return';break;
  }
  let mx=0,mz=0;
  if(tx!==null&&sp!==0){const dx=tx-e.pos.x,dz=tz-e.pos.z,d=Math.hypot(dx,dz);if(d>0.5){mx=dx/d*sp;mz=dz/d*sp;e.facing+=angleDiff(e.facing,Math.atan2(dx,dz))*Math.min(1,8*dt);}}
  let hopY=0,hopPh=0;
  if(T.ai==='hop'&&(mx||mz)){
    e.hopT+=dt/0.75;hopPh=e.hopT%1;
    if(hopPh<0.55){hopY=Math.sin(hopPh/0.55*Math.PI)*1.0*T.scale*0.65;mx*=1.6;mz*=1.6;e.wasHopAir=true;}
    else{if(e.wasHopAir){e.wasHopAir=false;if(T.model==='slime')e.sqVel-=6.5;stepDust(e.pos.x,e.pos.y,e.pos.z,biomeAt(e.pos.x,e.pos.z),3,1.8);}mx=0;mz=0;}
  }
  // smooth velocity acceleration for natural momentum
  const ak=1-Math.exp(-(T.ai==='hop'?16:8.5)*dt);
  e.vx=lerp(e.vx,mx,ak);e.vz=lerp(e.vz,mz,ak);
  e.kb.multiplyScalar(Math.exp(-7*dt));
  const nx=e.pos.x+(e.vx+e.kb.x)*dt,nz=e.pos.z+(e.vz+e.kb.z)*dt;
  if(heightAt(nx,nz)>WATER+0.2||T.fly){e.pos.x=nx;e.pos.z=nz;}
  for(const p of players){const dx=e.pos.x-p.pos.x,dz=e.pos.z-p.pos.z,d=Math.hypot(dx,dz),m=e.radius+0.45;if(d<m&&d>1e-3&&Math.abs(p.pos.y-e.pos.y)<2*T.scale){e.pos.x+=dx/d*(m-d);e.pos.z+=dz/d*(m-d);}}
  e.pos.y=Math.max(heightAt(e.pos.x,e.pos.z),T.fly?WATER:-99);if(!T.fly||!e.boss)pushOut(e.pos,e.radius);
  const spdActual=Math.hypot(e.vx,e.vz);
  e.bobT+=dt*(spdActual>0.4?clamp(spdActual*1.65,3.5,14):2.2);
  animMonster(e,dt,t,spdActual,hopY,hopPh);
}
function respawnEnemies(){
  for(const e of enemies){if(!e.alive&&!e.boss){e.alive=true;e.dyingT=0;e.hp=e.maxHp;e.pos.set(e.spawn.x,heightAt(e.spawn.x,e.spawn.z),e.spawn.z);e.vx=0;e.vz=0;e.inner.rotation.set(0,0,0);e.inner.scale.setScalar(e.T.scale);e.state='idle';e.provoked=false;e.burnT=0;e.slowT=0;}}
}
