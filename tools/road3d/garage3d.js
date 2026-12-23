/* The showroom of the garage page: one car on a turntable that the player can turn. Also used to draw the small pictures. */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Mesh,Group,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,DirectionalLight,SpotLight,CylinderGeometry,RingGeometry,PlaneGeometry,CanvasTexture,PMREMGenerator,NeutralToneMapping} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {buildCar} from './cars.js';
import {styleOf,pose,MOVES} from './style.js';
window.Garage3D=(canvas,{calm=false,photo=false}={})=>{
  const r=new WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:photo}),sc=new Scene(),cam=new PerspectiveCamera(30,1,.1,60);
  r.toneMapping=NeutralToneMapping;r.toneMappingExposure=1;
  const pm=new PMREMGenerator(r);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.55;
  const key=new DirectionalLight('#fff6e6',2.4);key.position.set(5,8,6);sc.add(key);const rim=new DirectionalLight('#8fb4ff',1.6);rim.position.set(-6,4,-6);sc.add(rim);
  const paint=new MeshPhysicalMaterial({vertexColors:true,roughness:.45,metalness:.05,clearcoat:.7,clearcoatRoughness:.12}),light=new MeshBasicMaterial({vertexColors:true,toneMapped:false});
  const soft=(a,b)=>{const e=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d'),q=g.createRadialGradient(64,64,6,64,64,64);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,128,128);return new MeshBasicMaterial({map:new CanvasTexture(e),transparent:true,depthWrite:false})};
  const turn=new Group(),floor=new Group(),stage=new Group();sc.add(turn);turn.add(stage);let move=null;
  const shade=new Mesh(new PlaneGeometry(4.4,6.6),soft('#000d','#0000'));shade.rotation.x=-Math.PI/2;shade.position.y=.012;turn.add(shade);
  const ringMat=new MeshBasicMaterial({color:'#ffd23f',toneMapped:false});
  if(!photo){
    const top=new Mesh(new CylinderGeometry(3.3,3.42,.22,72),new MeshStandardMaterial({color:'#222c40',roughness:.42,metalness:.55}));top.position.y=-.11;floor.add(top);
    const ring=new Mesh(new RingGeometry(3.12,3.2,80),ringMat);ring.rotation.x=-Math.PI/2;ring.position.y=.008;floor.add(ring);
    sc.add(floor);
  }
  let car=null,y=0,a=-.72,va=0,drop=0,t0=0,on=true,drag=null,W=0,H=0,auto=true,idle=0;const cache=new Map();
  function size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||w===W&&h===H)return;W=w;H=h;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(w,h,false);cam.aspect=w/h;
    /* far enough away for the turntable to fit on every screen */
    const d=photo?11.4:Math.max(12.2,3.75/Math.tan(cam.fov*Math.PI/360)/Math.min(1,cam.aspect));cam.position.set(0,d*(photo?.32:.33),d*.95);cam.lookAt(0,photo?.95:.75,0);cam.updateProjectionMatrix()}
  function frame(t){
    if(photo)return;requestAnimationFrame(frame);if(!on||document.hidden){t0=0;return}
    const dt=t0?Math.min(.05,(t-t0)/1000):.016;t0=t;size();if(!W)return;
    if(!drag){a+=va*dt;va*=Math.exp(-dt*2.5);idle+=dt;if(!calm&&idle>1.2)a+=dt*.42}
    drop=Math.max(0,drop-dt*2.6);turn.rotation.y=a;turn.position.y=calm?0:drop*drop*1.6;if(car)car.position.y=y+(y?Math.sin(t*.002)*.06:0);
    if(move){move.t+=dt;const u=move.t/MOVES[move.k].d;pose(stage,u<1?move.k:null,u);if(u>=1)move=null}
    r.render(sc,cam)}
  canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,a};va=0;idle=0;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;const n=drag.a+(e.clientX-drag.x)*.011;va=(n-a)*40;a=n});
  const up=()=>{if(drag){drag=null;va=Math.max(-5,Math.min(5,va));idle=0}};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  const api={
    on(x){on=x},
    /* the car shows its move on the turntable */
    act(id){if(!calm)move={k:styleOf(id).move,t:0}},spin(x){a+=x;idle=0},
    show(id,{colour,ring,locked}={}){
      const key=id+(colour||'');let c=cache.get(key);
      if(!c){const b=buildCar(id,colour);c=new Group();const m=b.shine?new MeshPhysicalMaterial({vertexColors:true,roughness:.34,metalness:.18*b.shine,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5}):b.metal?new MeshPhysicalMaterial({vertexColors:true,roughness:.28,metalness:.55,clearcoat:.6,clearcoatRoughness:.1}):paint;c.add(new Mesh(b.paint,m));if(b.glow)c.add(new Mesh(b.glow,light));c.lift=b.y;if(b.shine&&!photo)c.scale.setScalar(1.18); /* the road cars are smaller than the others */cache.set(key,c)}
      if(car!==c){move=null;pose(stage,null);if(car)stage.remove(car);car=c;stage.add(c);drop=1;y=c.lift;c.position.y=y}
      if(ring)ringMat.color.set(ring)},
    /* one still picture, for tools/road3d/pictures.mjs */
    shoot(id,colour,angle,w,h,fov){W=0;canvas.style.width=w+'px';canvas.style.height=h+'px';cam.fov=fov||cam.fov;api.show(id,{colour});size();turn.rotation.y=angle;turn.position.y=0;r.render(sc,cam);return canvas.toDataURL('image/png')}
  };
  requestAnimationFrame(frame);return api};
