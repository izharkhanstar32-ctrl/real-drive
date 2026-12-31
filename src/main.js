import * as THREE from 'three';
import './style.css';

const root = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fc4d5);
scene.fog = new THREE.Fog(0x9fc4d5, 110, 700);
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, .1, 1400);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xd9efff, 0x536044, 2));
const sun = new THREE.DirectionalLight(0xfff0d6, 3);
sun.position.set(-80,130,60); sun.castShadow = true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-100; sun.shadow.camera.right=100;
sun.shadow.camera.top=100; sun.shadow.camera.bottom=-100;
scene.add(sun);

const material=(color,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const groundMat=material(0x667d4b), asphalt=material(0x292d31,.95), lineMat=material(0xe5dfc6);
const rockMat=material(0x68716c), treeMat=material(0x31533b), trunkMat=material(0x59432d);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1800,1800),groundMat);
ground.rotation.x=-Math.PI/2; ground.position.y=-.15; ground.receiveShadow=true; scene.add(ground);

// Road ribbon made from long, joined segments.
const road=new THREE.Group(); scene.add(road);
for(let i=0;i<240;i++){
  const z=-i*7, x=Math.sin(i*.027)*18;
  const slab=new THREE.Mesh(new THREE.BoxGeometry(13,.16,7.12),asphalt);
  slab.position.set(x,0,z); slab.receiveShadow=true; road.add(slab);
  for(const side of [-1,1]){
    const edge=new THREE.Mesh(new THREE.BoxGeometry(.9,.17,7.12),material(0x9b927a));
    edge.position.set(x+side*6.95,0,z); road.add(edge);
  }
  if(i%2===0){
    const dash=new THREE.Mesh(new THREE.BoxGeometry(.16,.025,2.3),lineMat);
    dash.position.set(x,.095,z); road.add(dash);
  }
}

// Mountain layers in the distance.
for(let layer=0;layer<3;layer++){
  for(let i=0;i<38;i++){
    const x=(i-19)*34+(Math.random()-.5)*12;
    const z=-120-layer*100-Math.random()*120;
    const h=55+Math.random()*95-layer*8;
    const peak=new THREE.Mesh(new THREE.ConeGeometry(18+Math.random()*18,h,5),
      material(layer===0?0x667b82:layer===1?0x82979b:0xa2b2ae));
    peak.position.set(x,h/2-5,z); peak.rotation.y=Math.random()*1.5; scene.add(peak);
  }
}

// Roadside vegetation, boulders and village houses.
for(let i=0;i<190;i++){
  const z=-25-Math.random()*1550, side=Math.random()<.5?-1:1;
  const roadX=Math.sin((-z/7)*.027)*18, x=roadX+side*(12+Math.random()*42);
  if(Math.random()<.7){
    const h=3+Math.random()*4;
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,h,7),trunkMat);
    trunk.position.set(x,h/2,z); trunk.castShadow=true; scene.add(trunk);
    const crown=new THREE.Mesh(new THREE.ConeGeometry(1.8+Math.random(),4+Math.random()*2,7),treeMat);
    crown.position.set(x,h+1.3,z); crown.castShadow=true; scene.add(crown);
  } else {
    const boulder=new THREE.Mesh(new THREE.DodecahedronGeometry(1+Math.random()*2,0),rockMat);
    boulder.position.set(x,.4,z); boulder.scale.y=.7; scene.add(boulder);
  }
}
for(let i=0;i<30;i++){
  const z=-110-i*47, side=i%2?1:-1, x=Math.sin((-z/7)*.027)*18+side*(29+Math.random()*9);
  const house=new THREE.Mesh(new THREE.BoxGeometry(9,4.5,8),material(i%2?0xb99d78:0x9c8c76));
  house.position.set(x,2.25,z); house.castShadow=true; scene.add(house);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(7,3,4),material(0x62574b));
  roof.position.set(x,5.7,z); roof.rotation.y=Math.PI/4; scene.add(roof);
}

// Original procedural sports coupe placeholder with metallic paint, glass and alloy wheels.
const car=new THREE.Group(); scene.add(car);
const paint=new THREE.MeshPhysicalMaterial({color:0xb51220,metalness:.72,roughness:.24,clearcoat:1,clearcoatRoughness:.12});
const dark=material(0x10151b,.28,.35);
const glass=new THREE.MeshPhysicalMaterial({color:0x142b38,metalness:.35,roughness:.12,transparent:true,opacity:.82});
const rubber=material(0x111214,1), alloy=new THREE.MeshStandardMaterial({color:0xb9c2c8,metalness:.9,roughness:.22});
function box(parent,w,h,d,mat,x,y,z){
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
  mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
}
box(car,2.05,.52,4.35,paint,0,.82,0);
box(car,1.72,.62,2.05,paint,0,1.28,-.45);
box(car,1.58,.56,1.78,glass,0,1.62,-.48);
box(car,1.9,.12,1.45,paint,0,1.12,1.25);
box(car,1.92,.12,.3,dark,0,.55,-2.12);
for(const x of [-.72,.72]){
  box(car,.22,.12,.35,material(0xf7f2df,.25),x,.91,2.08);
  box(car,.25,.13,.22,material(0xe02020,.25),x,.9,-2.2);
}
car.userData.wheels=[];
for(const x of [-1.16,1.16]){
  for(const z of [-1.45,1.4]){
    const wheel=new THREE.Group(); wheel.position.set(x,.55,z); car.add(wheel);
    const tire=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.28,24),rubber);
    tire.rotation.z=Math.PI/2; tire.castShadow=true; wheel.add(tire);
    const rim=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,.3,16),alloy);
    rim.rotation.z=Math.PI/2; wheel.add(rim);
    wheel.userData.steerable=z>0; car.userData.wheels.push(wheel);
  }
}
box(car,1.75,.09,.22,dark,0,1.32,-2.02);
car.position.set(0,0,8);

const state={throttle:0,brake:0,left:0,right:0,speed:0,heading:0,cameraMode:0};
function hold(id,key){
  const el=document.getElementById(id);
  const down=e=>{e.preventDefault();state[key]=1;};
  const up=e=>{e.preventDefault();state[key]=0;};
  el.addEventListener('pointerdown',down);
  ['pointerup','pointercancel','pointerleave'].forEach(type=>el.addEventListener(type,up));
}
hold('gas','throttle'); hold('brake','brake'); hold('left','left'); hold('right','right');
document.getElementById('camera').addEventListener('click',()=>state.cameraMode=(state.cameraMode+1)%3);

const clock=new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt=Math.min(clock.getDelta(),.04);
  state.speed+=((state.throttle?20:0)-(state.brake?34:0)-state.speed*.48)*dt;
  state.speed=THREE.MathUtils.clamp(state.speed,0,58);
  const steering=state.right-state.left;
  state.heading+=steering*dt*(.45+state.speed*.018)*(state.speed>1?1:0);
  const forward=new THREE.Vector3(Math.sin(state.heading),0,-Math.cos(state.heading));
  car.position.addScaledVector(forward,state.speed*dt*.55);
  car.position.x=THREE.MathUtils.clamp(car.position.x,-70,70);
  car.rotation.y=state.heading;
  for(const wheel of car.userData.wheels){
    wheel.rotation.x-=state.speed*dt*1.4;
    if(wheel.userData.steerable) wheel.rotation.y=steering*.32;
  }
  const kmh=Math.round(state.speed*3.6);
  document.getElementById('speed').innerHTML=`${kmh} <small>KM/H</small>`;
  document.getElementById('gear').textContent=kmh<2?'N':kmh<35?'1':'2';

  let desired;
  if(state.cameraMode===0) desired=new THREE.Vector3(car.position.x+Math.sin(state.heading)*8,4.2,car.position.z+Math.cos(state.heading)*9);
  else if(state.cameraMode===1) desired=new THREE.Vector3(car.position.x,2.1,car.position.z+1);
  else desired=new THREE.Vector3(car.position.x+Math.sin(state.heading)*13,7,car.position.z+Math.cos(state.heading)*15);
  camera.position.lerp(desired,1-Math.pow(.001,dt));
  const target=car.position.clone().add(new THREE.Vector3(0,1,-8).applyAxisAngle(new THREE.Vector3(0,1,0),state.heading));
  camera.lookAt(target);
  renderer.render(scene,camera);
}
frame();

addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
});