import * as THREE from 'three';
const $=id=>document.getElementById(id),canvas=$('game');
let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'low-power'});}catch(e){$('message').textContent='WebGL is unavailable in this browser.';throw e;}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,.72));renderer.setSize(innerWidth,innerHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x8bbbd3);scene.fog=new THREE.Fog(0x9bbec8,100,300);
const camera=new THREE.PerspectiveCamera(68,innerWidth/innerHeight,.1,400);
scene.add(new THREE.HemisphereLight(0xcceaff,0x354b31,1.55));const sun=new THREE.DirectionalLight(0xffe4bc,2);sun.position.set(-40,90,30);scene.add(sun);
const mat=(c,r=.85,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const mats={ground:mat(0x526d4d),rock:mat(0x5e6761),tree:mat(0x20553a),trunk:mat(0x57412c),water:mat(0x176d89,.25,.2),deck:mat(0x687177,.75),jet:mat(0x78858b,.55),enemy:mat(0x8e544a,.6),glow:new THREE.MeshBasicMaterial({color:0xff9b4b})};
const ground=new THREE.Mesh(new THREE.PlaneGeometry(360,360),mats.ground);ground.rotation.x=-Math.PI/2;ground.position.y=-2;scene.add(ground);
function rand(n){let v=Math.sin(n*127.1+19.19)*43758.5453;return v-Math.floor(v)}
function ridge(side){let p=[],ix=[];for(let i=0;i<=34;i++){let z=110-i*7,x=side*(17+rand(i+side*91)*9),h=12+rand(i+31)*24;p.push(x,-1,z,x+side*(8+rand(i+8)*7),h,z-3,x+side*(18+rand(i+17)*9),-1,z-7);let b=i*3;if(i<34)ix.push(b,b+1,b+3,b+1,b+4,b+3,b+1,b+2,b+4,b+2,b+5,b+4)}let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();scene.add(new THREE.Mesh(g,mats.rock))}
ridge(-1);ridge(1);
const river=new THREE.Mesh(new THREE.PlaneGeometry(8,270),mats.water);river.rotation.x=-Math.PI/2;river.position.set(0,-.7,-45);scene.add(river);
const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.12,.2,2.2,5),mats.trunk,190),leaves=new THREE.InstancedMesh(new THREE.ConeGeometry(1.1,3.2,5),mats.tree,190),d=new THREE.Object3D();let n=0;
for(let s of [-1,1])for(let i=0;i<95;i++){let z=100-rand(i+s*200)*190,x=s*(12+rand(i*3+s*8)*39);d.position.set(x,1,z);d.scale.setScalar(.65+rand(i+3)*.8);d.updateMatrix();trunks.setMatrixAt(n,d.matrix);d.position.y+=2;d.updateMatrix();leaves.setMatrixAt(n,d.matrix);n++}scene.add(trunks,leaves);
const ocean=new THREE.Mesh(new THREE.PlaneGeometry(350,220),mats.water);ocean.rotation.x=-Math.PI/2;ocean.position.set(0,-1.5,-230);scene.add(ocean);
const carrier=new THREE.Group();let hull=new THREE.Mesh(new THREE.BoxGeometry(14,2,48),mat(0x303b43));hull.position.y=1;carrier.add(hull);let deck=new THREE.Mesh(new THREE.BoxGeometry(13,1,46),mats.deck);deck.position.y=2.4;carrier.add(deck);let island=new THREE.Mesh(new THREE.BoxGeometry(2.5,4,5),mat(0x65767a));island.position.set(4,4.8,5);carrier.add(island);carrier.position.set(30,0,-150);scene.add(carrier);
const aircraftSpecs={
 'F/A-18 HORNET':{label:'F/A-18E SUPER HORNET',max:560,thrust:155,weight:1.08,wing:1.18,stall:105,roll:1.05,pitch:0.78,yaw:0.62,afterburner:1.45,shape:'hornet',fuel:100},
 'F-22 RAPTOR':{label:'F-22 RAPTOR',max:680,thrust:205,weight:1.02,wing:1.02,stall:112,roll:1.18,pitch:0.92,yaw:0.68,afterburner:1.62,shape:'raptor',fuel:100},
 'F-16 FIGHTING FALCON':{label:'F-16 FIGHTING FALCON',max:610,thrust:175,weight:.91,wing:.88,stall:98,roll:1.28,pitch:1.0,yaw:.72,afterburner:1.58,shape:'falcon',fuel:100},
 'SU-27 FLANKER':{label:'SU-27 FLANKER',max:630,thrust:190,weight:1.18,wing:1.25,stall:110,roll:.92,pitch:.95,yaw:.7,afterburner:1.55,shape:'flanker',fuel:100}
};
let activeSpec=aircraftSpecs[$('aircraft').value]||aircraftSpecs['F/A-18 HORNET'];
function makeJet(material=mats.jet,spec=activeSpec){
 const g=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(.48,.34,8.8,10),material);body.rotation.x=Math.PI/2;g.add(body);
 const nose=new THREE.Mesh(new THREE.ConeGeometry(.34,3.1,10),material);nose.rotation.x=-Math.PI/2;nose.position.z=-5.7;g.add(nose);
 const wingShape=new THREE.Shape();if(spec.shape==='raptor'){wingShape.moveTo(-6.4,1.2);wingShape.lineTo(-2.1,-1.5);wingShape.lineTo(2.1,-1.5);wingShape.lineTo(6.4,1.2);wingShape.lineTo(1.1,1.7);wingShape.lineTo(-1.1,1.7);wingShape.closePath()}
 else if(spec.shape==='falcon'){wingShape.moveTo(-5.9,.8);wingShape.lineTo(-1.3,-1.6);wingShape.lineTo(1.3,-1.6);wingShape.lineTo(5.9,.8);wingShape.lineTo(1.5,1.4);wingShape.lineTo(-1.5,1.4);wingShape.closePath()}
 else if(spec.shape==='flanker'){wingShape.moveTo(-6.7,1.7);wingShape.lineTo(-2.0,-1.6);wingShape.lineTo(2.0,-1.6);wingShape.lineTo(6.7,1.7);wingShape.lineTo(2.0,2.0);wingShape.lineTo(-2.0,2.0);wingShape.closePath()}
 else{wingShape.moveTo(-6.2,1.5);wingShape.lineTo(-2.1,-1.2);wingShape.lineTo(2.1,-1.2);wingShape.lineTo(6.2,1.5);wingShape.lineTo(1.4,1.8);wingShape.lineTo(-1.4,1.8);wingShape.closePath()}
 const wing=new THREE.Mesh(new THREE.ExtrudeGeometry(wingShape,{depth:.16,bevelEnabled:false}),material);wing.rotation.x=Math.PI/2;wing.position.y=-.1;g.add(wing);
 const tailMat=material;for(const side of [-1,1]){const fin=new THREE.Mesh(new THREE.BoxGeometry(.16,1.9,1.8),tailMat);fin.position.set(side*(spec.shape==='flanker'?1.05:.72),.78,3.05);fin.rotation.z=side*.2;g.add(fin);const tailplane=new THREE.Mesh(new THREE.BoxGeometry(3.8,.13,1.2),tailMat);tailplane.position.set(side*.0,.12,3.45);tailplane.rotation.y=side*.04;g.add(tailplane)}
 const canopy=new THREE.Mesh(new THREE.SphereGeometry(.62,10,7),mat(0x15384b,.18,.55));canopy.scale.set(.82,.55,1.8);canopy.position.set(0,.48,-1.1);g.add(canopy);
 const intake=new THREE.Mesh(new THREE.BoxGeometry(1.5,.55,.8),mat(0x202c32,.8));intake.position.set(0,-.35,.7);g.add(intake);
 for(let side of [-1,1]){const nozzle=new THREE.Mesh(new THREE.CylinderGeometry(.24,.32,.65,8),mat(0x343b40,.45,.65));nozzle.rotation.x=Math.PI/2;nozzle.position.set(side*.32,0,4.45);g.add(nozzle)}
 // Hinged control surfaces, detailed intakes and retractable tricycle landing gear.
 const controlMat=mat(0x56636a,.62,.18);g.userData.controlSurfaces=[];
 for(const side of [-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(2.0,.09,.52),controlMat);a.position.set(side*3.9,-.02,1.15);a.name='aileron';g.add(a);g.userData.controlSurfaces.push({mesh:a,type:'aileron',side});}
 const elevator=new THREE.Mesh(new THREE.BoxGeometry(2.0,.09,.55),controlMat);elevator.position.set(0,.1,3.65);elevator.name='elevator';g.add(elevator);g.userData.controlSurfaces.push({mesh:elevator,type:'elevator',side:1});
 const rudder=new THREE.Mesh(new THREE.BoxGeometry(.12,1.15,.5),controlMat);rudder.position.set(0,1.05,3.25);rudder.name='rudder';g.add(rudder);g.userData.controlSurfaces.push({mesh:rudder,type:'rudder',side:1});
 const gearGroup=new THREE.Group();gearGroup.name='landingGear';g.add(gearGroup);g.userData.gearGroup=gearGroup;
 function wheel(x,y,z,r=.28){const strut=new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,.85,7),mat(0x9ba5a8,.4,.7));strut.position.set(x,y+.42,z);gearGroup.add(strut);const tire=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.19,10),mat(0x15191c,.95));tire.rotation.z=Math.PI/2;tire.position.set(x,y,z);gearGroup.add(tire);const hub=new THREE.Mesh(new THREE.CylinderGeometry(r*.42,r*.42,.2,8),mat(0x9aa5aa,.35,.75));hub.rotation.z=Math.PI/2;hub.position.set(x,y,z);gearGroup.add(hub)}
 wheel(0,-1.05,-1.55,.24);wheel(-2.65,-1.05,1.65,.32);wheel(2.65,-1.05,1.65,.32);
 const glow=new THREE.Mesh(new THREE.ConeGeometry(.28,1.7,8),mats.glow);glow.rotation.x=Math.PI/2;glow.position.z=5.1;g.add(glow);g.userData.spec=spec;return g
}
const player=makeJet(mats.jet,activeSpec);scene.add(player);
const cloudGroup=new THREE.Group();for(let i=0;i<15;i++){let c=new THREE.Group();for(let j=0;j<3;j++){let m=new THREE.Mesh(new THREE.SphereGeometry(3+rand(i*5+j)*2,7,5),mat(0xe8f0f1));m.position.set(j*3-3,rand(j+i)*1.4,0);m.scale.y=.45;c.add(m)}c.position.set((rand(i+30)-.5)*120,28+rand(i+40)*22,-180+i*22);cloudGroup.add(c)}scene.add(cloudGroup);
const state={x:0,y:13,z:15,yaw:0,pitch:0,roll:0,speed:activeSpec.stall*1.45,throttle:.58,fuel:100,verticalSpeed:0,angleOfAttack:0,gear:true,flaps:0,airBrake:false,gLoad:1,ammo:6,flares:3,started:false,paused:false,cockpit:false,kills:0,mission:'patrol',gunCooldown:0,missileCooldown:0};
const input={x:0,y:0,throttle:false};let enemies=[],shots=[],missiles=[],effects=[];
function spawnEnemies(){for(let i=0;i<3;i++){let e=makeJet(mats.enemy);e.position.set((i-1)*25,18+i*5,-70-i*28);scene.add(e);enemies.push({mesh:e,hp:2,phase:i*2,alive:true})}}
function projectile(pos,dir,kind){let mesh=new THREE.Mesh(new THREE.SphereGeometry(kind==='missile'?.22:.09,6,5),kind==='missile'?mats.glow:mat(0xfff1a2));mesh.position.copy(pos);scene.add(mesh);let item={mesh,dir:dir.clone().normalize(),life:kind==='missile'?4:1.4,kind};(kind==='missile'?missiles:shots).push(item)}
function burst(pos){let m=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:0xff9b43,transparent:true,opacity:.9}));m.position.copy(pos);scene.add(m);effects.push({mesh:m,life:.55})}
function clearCombat(){for(let a of [...enemies,...shots,...missiles,...effects])scene.remove(a.mesh);enemies=[];shots=[];missiles=[];effects=[]}
function start(){clearCombat();state.started=true;state.paused=false;state.x=0;state.y=13;state.z=15;state.yaw=state.pitch=state.roll=0;state.speed=activeSpec.stall*1.45;state.throttle=.58;state.fuel=100;state.verticalSpeed=0;state.angleOfAttack=0;state.gear=true;state.flaps=0;state.airBrake=false;state.gLoad=1;state.ammo=6;state.flares=3;state.kills=0;state.mission=$('mission').value;if(state.mission==='patrol')spawnEnemies();$('menu').classList.add('hidden');$('controls').classList.remove('hidden');$('objective').textContent=state.mission==='patrol'?'OBJECTIVE: INTERCEPT HOSTILE AIRCRAFT 0/3':state.mission==='carrier'?'OBJECTIVE: APPROACH THE CARRIER':'OBJECTIVE: FOLLOW THE CANYON';$('message').textContent='FLIGHT ACTIVE';$('ammo').textContent=state.ammo;$('kills').textContent='0/3'}
function endMission(title,desc){state.paused=true;$('resultTitle').textContent=title;$('resultText').textContent=desc;$('resultPanel').classList.remove('hidden')}
function update(dt){if(!state.started||state.paused)return;
state.gunCooldown=Math.max(0,state.gunCooldown-dt);state.missileCooldown=Math.max(0,state.missileCooldown-dt);
const speedFactor=THREE.MathUtils.clamp(state.speed/activeSpec.max,.15,1.35);
state.roll+=(input.x*activeSpec.roll-state.roll)*Math.min(1,dt*2.1);
state.pitch+=(-input.y*activeSpec.pitch-state.pitch)*Math.min(1,dt*1.35);
// Simplified force-based flight model: thrust, parasitic/induced drag, lift, gravity and stall buffet.
if(input.throttle)state.throttle=Math.min(1,state.throttle+dt*.16);
const rho=Math.exp(-Math.max(0,state.y)/9000),q=.5*rho*state.speed*state.speed;
const aoa=THREE.MathUtils.clamp(.035+state.pitch*.52+state.flaps*.035,-.30,.48);state.angleOfAttack=aoa;
const stallSpeed=activeSpec.stall*(state.flaps?0.88:1)*(state.gear?1.025:1);
const clMax=state.flaps?1.58:1.28,cl=THREE.MathUtils.clamp(aoa*4.2,-.45,clMax);
const lift=q*.004*activeSpec.wing*cl;
const weight=activeSpec.weight*9.81;
const inducedDrag=(lift*lift)/(Math.max(1,q)*activeSpec.wing*24000);
const parasiteDrag=.000018*rho*state.speed*state.speed;
const thrust=activeSpec.thrust*(state.throttle*(state.throttle>.96?activeSpec.afterburner:1));
const totalDrag=parasiteDrag+inducedDrag+(state.gear?Math.max(3,state.speed*.075):0)+(state.flaps*state.speed*.045)+(state.airBrake?state.speed*.28:0);
const accel=(thrust-totalDrag)*.035;
state.speed=THREE.MathUtils.clamp(state.speed+accel*dt,0,activeSpec.max*1.08);
const stallRatio=THREE.MathUtils.clamp((state.speed-stallSpeed*.62)/(stallSpeed*.38),0,1);
const liftFactor=state.speed<stallSpeed?Math.max(.22,state.speed/stallSpeed):1;
const verticalAccel=(lift/activeSpec.weight-weight)*.20*liftFactor;
state.verticalSpeed+=verticalAccel*dt;state.verticalSpeed-=Math.sin(state.roll)*Math.min(12,state.speed*.022)*dt;
if(state.speed<stallSpeed){state.verticalSpeed-=((stallSpeed-state.speed)/stallSpeed)*5.5*dt;$('message').textContent='STALL WARNING · REDUCE AOA / ADD POWER'}
state.gLoad=THREE.MathUtils.clamp(1+Math.abs(state.roll)*state.speed/220,-2,9);
state.verticalSpeed=THREE.MathUtils.clamp(state.verticalSpeed,-45,45);
state.y+=state.verticalSpeed*dt;state.y=THREE.MathUtils.clamp(state.y,0.5,160);
const turnRate=Math.sin(state.roll)*9.81/Math.max(35,state.speed)*activeSpec.yaw;
state.yaw+=turnRate*dt;
state.x+=Math.sin(state.yaw)*state.speed*.018*dt;state.z-=Math.cos(state.yaw)*state.speed*.018*dt;
state.fuel=Math.max(0,state.fuel-dt*(.08+state.throttle*.34+(state.throttle>.96?.42:0)));
// Landing envelope: gear down, low sink rate, acceptable speed and aligned with carrier deck.
const onDeck=Math.abs(state.x-30)<6.0&&state.z>-174&&state.z<-126;
if(onDeck&&state.y<=4.1){if(state.gear&&state.speed>activeSpec.stall*.72&&state.speed<activeSpec.stall*1.42&&Math.abs(state.verticalSpeed)<5&&Math.abs(state.roll)<.22){state.y=3.8;state.verticalSpeed=0;state.speed=Math.max(0,state.speed-dt*18);$('message').textContent='CARRIER LANDING · ARRESTED';if(state.speed<8)endMission('CARRIER LANDING SUCCESS','Controlled touchdown: gear down, acceptable sink rate and aligned approach.');}else if(state.y<=2.8)endMission('BOLTER / DECK STRIKE','Landing envelope missed. Check gear, speed, alignment and descent rate.');}
else if(state.y<=1.0&&state.speed>activeSpec.stall*.7)endMission('GROUND IMPACT','Terrain contact. Maintain a safe approach path and descent rate.');
player.position.set(state.x,state.y,state.z);player.rotation.set(state.pitch,Math.PI+state.yaw,-state.roll);
if(player.userData.controlSurfaces){for(const c of player.userData.controlSurfaces){if(c.type==='aileron')c.mesh.rotation.z=input.x*.28*c.side;if(c.type==='elevator')c.mesh.rotation.x=-input.y*.25;if(c.type==='rudder')c.mesh.rotation.y=state.yaw*.05}}
if(player.userData.gearGroup)player.userData.gearGroup.visible=state.gear;
if(state.cockpit){camera.position.set(state.x,state.y+.62,state.z-1.4);camera.rotation.set(state.pitch,Math.PI+state.yaw,0);$('cockpitPanel').classList.remove('hidden')}else{$('cockpitPanel').classList.add('hidden');camera.position.lerp(new THREE.Vector3(state.x-Math.sin(state.yaw)*10,state.y+4-state.pitch*2,state.z+14),Math.min(1,dt*3));camera.lookAt(state.x,state.y,state.z-18)}
for(let e of enemies){if(!e.alive)continue;e.phase+=dt;e.mesh.position.x+=Math.sin(e.phase*.7)*dt*2;e.mesh.position.z+=dt*3;e.mesh.position.y=20+Math.sin(e.phase)*4;e.mesh.lookAt(state.x,state.y,state.z);if(e.mesh.position.distanceTo(player.position)<5){$('message').textContent='WARNING · HOSTILE NEARBY'}}
function moveProjectiles(arr){for(let i=arr.length-1;i>=0;i--){let p=arr[i];p.mesh.position.addScaledVector(p.dir,(p.kind==='missile'?115:230)*dt);p.life-=dt;if(p.kind==='missile'){let target=enemies.find(e=>e.alive);if(target){let aim=target.mesh.position.clone().sub(p.mesh.position).normalize();p.dir.lerp(aim,Math.min(1,dt*2)).normalize()}}if(p.kind==='missile'||p.kind==='gun'){for(let e of enemies){if(e.alive&&p.mesh.position.distanceTo(e.mesh.position)<3){e.hp--;p.life=0;if(e.hp<=0){e.alive=false;burst(e.mesh.position);scene.remove(e.mesh);state.kills++;$('kills').textContent=state.kills+'/3';$('objective').textContent='OBJECTIVE: INTERCEPT HOSTILE AIRCRAFT '+state.kills+'/3';if(state.kills>=3)endMission('MISSION COMPLETE','All hostile aircraft intercepted. Return to base or fly again.')}}}}if(p.life<=0){scene.remove(p.mesh);arr.splice(i,1)}}}
moveProjectiles(shots);moveProjectiles(missiles);
for(let i=effects.length-1;i>=0;i--){let e=effects[i];e.life-=dt;e.mesh.scale.multiplyScalar(1+dt*3);e.mesh.material.opacity=Math.max(0,e.life*1.7);if(e.life<=0){scene.remove(e.mesh);effects.splice(i,1)}}
if(state.mission==='carrier'&&player.position.distanceTo(new THREE.Vector3(30,3,-150))<18&&state.speed<190)endMission('CARRIER APPROACH COMPLETE','You reached the carrier at a controlled approach speed.');
if(state.fuel<=0)endMission('FUEL EXHAUSTED','Your sortie has ended. Restart to fly again.');
$('speed').textContent=Math.round(state.speed*1.85);$('alt').textContent=Math.round(state.y*100);$('heading').textContent=String(Math.round((state.yaw*57.3+360)%360)).padStart(3,'0');$('fuel').textContent=Math.round(state.fuel)+'%';$('ammo').textContent=state.ammo;$('flares').textContent=state.flares;$('ias').textContent=Math.round(state.speed*1.85);$('instAlt').textContent=Math.round(state.y*100);$('vs').textContent=Math.round(state.verticalSpeed*196.85);$('aoa').textContent=(state.angleOfAttack*57.3).toFixed(1);$('gload').textContent=state.gLoad.toFixed(1);$('trim').textContent=Math.round(state.pitch*100);$('stickValues').textContent='P '+Math.round(input.y*100)+' · R '+Math.round(input.x*100);$('gear').innerHTML='GEAR <b>'+(state.gear?'DOWN':'UP')+'</b>';$('flaps').innerHTML='FLAPS <b>'+state.flaps*10+'°</b>';$('computerLine').textContent=state.speed<activeSpec.stall?'FLIGHT COMPUTER · STALL RECOVERY':(state.gear?'GEAR DOWN · LANDING CONFIG':'NAV · '+activeSpec.label);
}
function radar(){let c=$('radarCanvas').getContext('2d');c.clearRect(0,0,120,120);c.strokeStyle='#58cdb0';c.lineWidth=1;c.beginPath();c.arc(60,60,52,0,Math.PI*2);c.moveTo(8,60);c.lineTo(112,60);c.moveTo(60,8);c.lineTo(60,112);c.stroke();c.fillStyle='#caffef';c.beginPath();c.moveTo(60,48);c.lineTo(54,68);c.lineTo(66,68);c.fill();for(let e of enemies)if(e.alive){let dx=THREE.MathUtils.clamp((e.mesh.position.x-state.x)*1.2,-45,45),dz=THREE.MathUtils.clamp((e.mesh.position.z-state.z)*1.2,-45,45);c.fillStyle='#ff705e';c.fillRect(60+dx-2,60+dz-2,4,4)}const tc=$('tacticalCanvas');if(tc){let tctx=tc.getContext('2d');tctx.fillStyle='#03141b';tctx.fillRect(0,0,220,150);tctx.strokeStyle='#1d8b78';tctx.beginPath();tctx.arc(110,75,63,0,Math.PI*2);tctx.moveTo(47,75);tctx.lineTo(173,75);tctx.moveTo(110,12);tctx.lineTo(110,138);tctx.stroke();tctx.fillStyle='#8affd8';tctx.fillText('N',106,10);let target=enemies.find(e=>e.alive);if(target){let dx=THREE.MathUtils.clamp((target.mesh.position.x-state.x)*1.2,-55,55),dz=THREE.MathUtils.clamp((target.mesh.position.z-state.z)*1.2,-55,55);tctx.fillStyle='#ff805e';tctx.fillRect(110+dx-3,75+dz-3,6,6);$('targetReadout').textContent='TRACK · RANGE '+Math.round(target.mesh.position.distanceTo(player.position))+' M'}else $('targetReadout').textContent='NO ACTIVE TRACK'}requestAnimationFrame(radar)}radar();
function resize(){let q=$('quality').value,cap=q==='low'?.68:q==='balanced'?.95:1.25;renderer.setPixelRatio(Math.min(devicePixelRatio||1,cap));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}addEventListener('resize',resize);$('quality').onchange=resize;
let last=0;function frame(t){let dt=Math.min(.04,(t-last)/1000||0);last=t;update(dt);renderer.render(scene,camera);requestAnimationFrame(frame)}requestAnimationFrame(frame);
const area=$('stickArea'),stick=$('stick');let active=false;function steer(e){let r=area.getBoundingClientRect();input.x=THREE.MathUtils.clamp((e.clientX-r.left-r.width/2)/(r.width*.38),-1,1);input.y=THREE.MathUtils.clamp((e.clientY-r.top-r.height/2)/(r.height*.38),-1,1);stick.style.transform=`translate(${input.x*20}px,${input.y*20}px)`}area.onpointerdown=e=>{active=true;area.setPointerCapture(e.pointerId);steer(e)};area.onpointermove=e=>{if(active)steer(e)};function release(){active=false;input.x=input.y=0;stick.style.transform=''}area.onpointerup=release;area.onpointercancel=release;
$('throttle').onpointerdown=()=>input.throttle=true;['pointerup','pointercancel','pointerleave'].forEach(ev=>$('throttle').addEventListener(ev,()=>input.throttle=false));
$('fire').onclick=()=>{if(state.gunCooldown<=0){let dir=new THREE.Vector3(Math.sin(state.yaw),Math.sin(state.pitch),-Math.cos(state.yaw));projectile(new THREE.Vector3(state.x,state.y,state.z-4),dir,'gun');state.gunCooldown=.12;$('message').textContent='GUN BURST'}};
$('missile').onclick=()=>{if(state.ammo>0&&state.missileCooldown<=0){let dir=new THREE.Vector3(Math.sin(state.yaw),Math.sin(state.pitch),-Math.cos(state.yaw));projectile(new THREE.Vector3(state.x,state.y,state.z-5),dir,'missile');state.ammo--;state.missileCooldown=.8;$('ammo').textContent=state.ammo;$('message').textContent='MISSILE AWAY'}else $('message').textContent='MISSILES UNAVAILABLE'};
$('flare').onclick=()=>{if(state.flares>0){state.flares--;$('flares').textContent=state.flares;$('message').textContent='COUNTERMEASURE RELEASED'}};
$('camera').onclick=()=>{state.cockpit=!state.cockpit;$('message').textContent=state.cockpit?'COCKPIT VIEW':'CHASE VIEW'};
$('gear').onclick=()=>{state.gear=!state.gear;$('message').textContent=state.gear?'LANDING GEAR DOWN':'LANDING GEAR RETRACTED'};
$('flaps').onclick=()=>{state.flaps=(state.flaps+1)%3;$('message').textContent='FLAPS '+(state.flaps*10)+' DEGREES'};
$('brake').onclick=()=>{state.airBrake=!state.airBrake;$('message').textContent=state.airBrake?'AIR BRAKE DEPLOYED':'AIR BRAKE RETRACTED'};
$('aircraft').onchange=()=>{activeSpec=aircraftSpecs[$('aircraft').value]||aircraftSpecs['F/A-18 HORNET'];$('message').textContent='SELECTED · '+activeSpec.label};
$('start').onclick=start;$('pause').onclick=()=>{state.paused=true;$('pausePanel').classList.remove('hidden')};$('resume').onclick=()=>{state.paused=false;$('pausePanel').classList.add('hidden')};$('back').onclick=()=>{state.started=false;$('pausePanel').classList.add('hidden');$('controls').classList.add('hidden');$('menu').classList.remove('hidden')};
$('again').onclick=()=>{$('resultPanel').classList.add('hidden');start()};$('resultMenu').onclick=()=>{$('resultPanel').classList.add('hidden');state.started=false;$('controls').classList.add('hidden');$('menu').classList.remove('hidden')};
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
