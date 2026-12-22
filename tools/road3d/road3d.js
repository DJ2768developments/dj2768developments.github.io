/* A moving 3D road for trial look B. Built with esbuild from this file and three.js. */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,HemisphereLight,DirectionalLight,Mesh,Group,BufferGeometry,Float32BufferAttribute,BoxGeometry,PlaneGeometry,CylinderGeometry,ConeGeometry,IcosahedronGeometry,ExtrudeGeometry,Shape,MeshLambertMaterial,MeshPhongMaterial,MeshBasicMaterial,CanvasTexture,Vector2,Vector3,Matrix4,DoubleSide,SRGBColorSpace} from 'three';
const U={value:new Vector2(0,-.0011)};
/* the world bends away from the camera, so a straight road becomes a winding one */
const bend=m=>{m.onBeforeCompile=s=>{s.uniforms.uB=U;s.vertexShader='uniform vec2 uB;\n'+s.vertexShader.replace('#include <project_vertex>',`vec4 wp=modelMatrix*vec4(transformed,1.);float dz=max(0.,-wp.z);wp.x+=uB.x*dz*dz;wp.y+=uB.y*dz*dz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;`)};return m};
/* joins many coloured parts into one mesh, so that slow phones draw few things */
class Kit{
  constructor(){this.p=[];this.n=[];this.c=[]}
  add(g,col,x=0,y=0,z=0,{rx=0,ry=0,rz=0,s=1}={}){
    g=g.index?g.toNonIndexed():g;const e=new Group();e.rotation.set(rx,ry,rz);const m=new Matrix4().makeRotationFromEuler(e.rotation);
    m.scale(new Vector3(s,s,s));m.setPosition(x,y,z);g.applyMatrix4(m);
    const a=g.attributes.position,b=g.attributes.normal,k=new Color(col);
    for(let i=0;i<a.count;i++){this.p.push(a.getX(i),a.getY(i),a.getZ(i));this.n.push(b.getX(i),b.getY(i),b.getZ(i));this.c.push(k.r,k.g,k.b)}return this}
  box(w,h,d,c,x,y,z,o){return this.add(new BoxGeometry(w,h,d),c,x,y,z,o)}
  geo(){const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(this.p,3));g.setAttribute('normal',new Float32BufferAttribute(this.n,3));g.setAttribute('color',new Float32BufferAttribute(this.c,3));return g}
}
let sd=7;const rnd=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(b-a)*(sd/2147483647)},pick=a=>a[Math.floor(rnd(0,a.length))];
const COL=['#f0222e','#2476f5','#1fb35f','#ff9500','#8f45ff','#00b5b0','#ff4f9a','#9aa1b4'];
function carGeo(col){
  const k=new Kit(),ex=(pts,w,c,b)=>{const s=new Shape();pts(s);const g=new ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:7});g.translate(0,0,-(w-2*b)/2);k.add(g,c,0,0,0,{ry:Math.PI/2})};
  const dark='#1a1c26';
  ex(s=>{s.moveTo(-2.05,.42);s.lineTo(-2.1,.86);s.quadraticCurveTo(-2.05,1.06,-1.75,1.08);s.lineTo(-1.1,1.1);s.lineTo(.75,1.04);s.quadraticCurveTo(1.7,.96,2.05,.72);s.lineTo(2.12,.38);s.lineTo(-2.05,.42)},2,col,.09);
  ex(s=>{s.moveTo(-1.55,1.05);s.quadraticCurveTo(-1.1,1.55,-.62,1.6);s.lineTo(.02,1.58);s.quadraticCurveTo(.5,1.5,1.02,1.02);s.lineTo(-1.55,1.05)},1.6,'#22384f',.1);
  /* from here +z is the back of the car */
  k.box(1.42,.12,1.1,col,0,1.68,.3).box(.26,.03,1.1,'#fff',-.22,1.75,.3).box(.26,.03,1.1,'#fff',.22,1.75,.3).box(.24,.03,.9,'#fff',-.22,1.13,-1.1,{rx:-.08}).box(.24,.03,.9,'#fff',.22,1.13,-1.1,{rx:-.08});
  k.box(2.05,.1,.5,col,0,1.5,1.95).box(.08,.4,.1,dark,-.62,1.28,1.9).box(.08,.4,.1,dark,.62,1.28,1.9);
  for(const x of[-.68,.68]){k.box(.52,.2,.1,'#ff3b2e',x,.86,2.17);k.box(.5,.2,.1,'#fff4c8',x,.78,-2.16)}
  k.box(1.7,.22,.12,dark,0,.5,2.15).box(.6,.2,.05,'#fff',0,.68,2.2);
  for(const x of[-.92,.92])for(const z of[-1.3,1.28]){k.add(new CylinderGeometry(.45,.45,.36,14),'#14151c',x,.45,z,{rz:Math.PI/2});k.add(new CylinderGeometry(.27,.27,.4,10),'#d9dee8',x,.45,z,{rz:Math.PI/2})}
  return k.geo()}
const L=48,N=5;
function tile(v,T){
  sd=11+v*97;const k=new Kit(),lit=new Kit(),flat=(w,d,c,x,y,z)=>k.add(new PlaneGeometry(w,d).rotateX(-Math.PI/2),c,x,y,z);
  const seg=8;for(let i=0;i<seg;i++){const z=-L/seg*(i+.5),d=L/seg;flat(200,d,T.ground[i%2],0,-.06,z);flat(12.6,d,T.road,0,0,z);
    for(const s of[-1,1]){flat(.7,d/2,'#fff',s*6.5,.03,z-d/4);flat(.7,d/2,T.kerb,s*6.5,.03,z+d/4);flat(5,d,T.walk,s*9.4,.02,z)}
    for(const x of[-3,0,3])flat(.16,d*.5,'#ffffff',x,.02,z)}
  for(const s of[-1,1])for(let i=0;i<4;i++){
    const z=-L/4*(i+.5),w=rnd(7,10),h=rnd(8,24),x=s*(18+rnd(0,3)),c=pick(T.house);
    k.box(w,h,w,c,x,h/2,z);k.box(w*.5,1.2,w*.5,T.roof,x,h+.6,z);
    const cols=4,rowsN=Math.floor(h/2.4);for(let a=0;a<cols;a++)for(let b=0;b<rowsN;b++)if(rnd()>.34){
      const wx=x-s*(w/2+.04),wz=z+(a-(cols-1)/2)*w/cols*.92,y=1.7+b*2.2;lit.add(new PlaneGeometry(1.05,1.25).rotateY(-s*Math.PI/2),pick(T.win),wx,y,wz);
      lit.add(new PlaneGeometry(1.05,1.25),pick(T.win),x+(a-(cols-1)/2)*w/cols*.92,y,z+w/2+.04)}
    if(rnd()>.25){const h2=h+rnd(8,18);k.box(9,h2,8,pick(T.house),s*(32+rnd(0,5)),h2/2,z)}
    const tx=s*9.6,tz=z+L/8;k.add(new CylinderGeometry(.16,.22,2,6),'#8a5a3c',tx,1,tz);k.add(new IcosahedronGeometry(1.5,0),pick(T.tree),tx,3,tz);k.add(new IcosahedronGeometry(1,0),pick(T.tree),tx+.5,4.1,tz+.2);
    if(i%2){k.add(new CylinderGeometry(.09,.12,6,6),'#40435a',s*7.6,3,z);k.box(1.8,.12,.2,'#40435a',s*6.9,6,z);lit.box(.9,.14,.34,'#fff3c4',s*6.3,5.9,z)}
  }
  return[k.geo(),lit.geo()]}
const THEME={
  jee:{sky:['#5b34d6','#b05cf0','#ffb3d9'],fog:'#e59be6',ground:['#7a5bd8','#7354d0'],road:'#4a4468',kerb:'#ff4f8b',walk:'#c9b8f7',house:['#8d6bf0','#6f8df5','#b678ee','#ff8fb8','#5fa7f7'],roof:'#4b379e',win:['#fff0b0','#ffe27a','#d9ccff'],tree:['#35c98f','#2bb37d','#5ddba6']},
  home:{sky:['#1a90f5','#74c8ff','#e4f7ff'],fog:'#d3effc',ground:['#7ed15c','#74c853'],road:'#50556a',kerb:'#ff4b3e',walk:'#f3ead9',house:['#ff9d5c','#ffd05c','#6fb7ff','#ff8f8f','#9d8cff'],roof:'#fff4e2',win:['#eaf7ff','#c4e6ff','#fff'],tree:['#36b35a','#2b9f4e','#57c974']}};
window.Road3D=(canvas,names,o)=>{
  const T=THEME[o.home?'home':'jee'],r=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  canvas.parentElement.style.background=`linear-gradient(${T.sky[0]},${T.sky[1]} 32%,${T.sky[2]} 62%)`;
  let dpr=Math.min(devicePixelRatio||1,1.75);const sc=new Scene();sc.fog=new Fog(T.fog,60,185);
  const cam=new PerspectiveCamera(50,1,.5,320);sc.add(new HemisphereLight('#ffffff',T.ground[0],2.1));const sun=new DirectionalLight('#fff3dc',2.2);sun.position.set(-14,26,20);sc.add(sun);
  const land=bend(new MeshLambertMaterial({vertexColors:true})),glow=bend(new MeshBasicMaterial({vertexColors:true})),paint=bend(new MeshPhongMaterial({vertexColors:true,shininess:70,specular:'#777'}));
  const kinds=[0,1,2].map(v=>tile(v,T)),tiles=[];for(let i=0;i<N;i++){const g=new Group();const [a,b]=kinds[i%3];for(const [q,m] of[[a,land],[b,glow]]){const e=new Mesh(q,m);e.frustumCulled=false;g.add(e)}sc.add(g);tiles.push(g)}
  /* an arch for every quarter of the race, and a chequered one at 100 m */
  const arch=fin=>{const k=new Kit();for(const s of[-1,1])k.box(.8,8,.8,fin?'#fff':T.kerb,s*7.6,4,0);if(fin)for(let i=0;i<16;i++)for(let j=0;j<2;j++)k.box(1,1,.7,(i+j)%2?'#fff':'#15151c',-7.5+i,7.2+j,0);else k.box(16,1.9,.8,'#ffd23f',0,7.6,0);const m=new Mesh(k.geo(),land);m.frustumCulled=false;m.visible=false;sc.add(m);return m};
  const gate=arch(false),end=arch(true);
  const sh=document.createElement('canvas');sh.width=sh.height=64;{const g=sh.getContext('2d'),q=g.createRadialGradient(32,32,8,32,32,32);q.addColorStop(0,'#000a');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,64,64)}
  const shade=bend(new MeshBasicMaterial({map:new CanvasTexture(sh),transparent:true,depthWrite:false})),shG=new PlaneGeometry(3.6,6).rotateX(-Math.PI/2),geos={};
  const cars=new Map();let menu=false,base=17.5,quarter=0,done=false,v=0,want=0,boost=0,dist=0,t0=0,on=true,mode='home',W=0,H=0,first=true,slow=0,frames=0,turn=0;
  const LX=[-1.5,1.5,-4.5,4.5];
  /* one metre of the race is always the same length of road, so the gaps on the screen are the real gaps */
  const M=1.45,NEAR=20;let high=9,tilt=0,eye=0,meS=0,shift=0,wantShift=0,back=0,floor=0;
  function size(){const p=canvas.parentElement,w=p.clientWidth,h=p.clientHeight;if(!w||!h||(w===W&&h===H))return;W=w;H=h;r.setPixelRatio(dpr);r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.75?62:w/h<1.3?52:w/h<1.9?44:38;look()}
  function look(){const s=o.side&&W>900?o.side:0;const tall=W/H<.8;base=tall?22:17.5;high=tall?11.5:9.2;cam.position.set(0,high,base);cam.lookAt(0,1.4,-9);tilt=cam.rotation.x;if(W>900)cam.setViewOffset(W,H,-W*.2,H*(o.home?0:.05),W,H);else if(o.home)cam.setViewOffset(W,H,0,H*(H<620?.2:.13),W,H);else cam.clearViewOffset();cam.updateProjectionMatrix()}
  const P=new Vector3();
  /* the lowest line that is not covered by the question */
  function low(){const e=W<=900&&o.home&&document.getElementById('q'),b=canvas.getBoundingClientRect(),q=e&&e.getBoundingClientRect();return q&&q.height&&q.top<b.bottom?Math.max(120,q.top-b.top-6):H-6}
  /* s: how far the camera is moved back. It also rises and looks down more, so that the gaps are easy to see */
  function rig(s){cam.position.z=base+s;cam.position.y=high+s*.4;cam.rotation.x=tilt-s*.0045}
  /* the camera moves back just far enough to show the rivals close behind the player */
  function aim(){floor=low();let s=0;for(;s<44;s+=.5){rig(s);cam.updateMatrixWorld();P.set(0,0,back+2.6).project(cam);if(P.z<1&&(1-P.y)/2*H<=floor-4)break}rig(shift);cam.updateMatrixWorld();wantShift=s}
  function frame(t){
    if(!on||document.hidden){t0=0;requestAnimationFrame(frame);return}
    size();if(!W){requestAnimationFrame(frame);return}
    const raw=t0?(t-t0)/1000:.016,dt=Math.min(.05,raw);t0=t;
    /* a phone that can't keep up gets a smaller picture */
    if(++frames>30&&dpr>.8){slow=slow*.95+raw*.05;if(slow>.03){dpr=Math.max(.8,dpr*.75);W=0;slow=.016;frames=0}}
    boost=Math.max(0,boost-dt*42);v+=((o.calm?want*.25:want)+boost-v)*Math.min(1,dt*2.6);const dz=v*dt;dist+=dz;
    tiles.forEach((g,i)=>{const a=N*L;g.position.z=((dist-i*L-52-L)%a+a)%a-a+L+52});
    const c=Math.sin(dist*.0052)+.6*Math.sin(dist*.0021+1);turn+=(c-turn)*dt;U.value.x=turn*.0017;U.value.y=-.0011+.0006*Math.sin(dist*.0037);
    if(gate.visible){gate.position.z+=dz;if(gate.position.z>20)gate.visible=false}
    if(frames%20===1||first)aim();shift+=(wantShift-shift)*(first?1:Math.min(1,dt*1.8));
    /* cars surge forward first, then the camera catches up with the player */
    eye+=(meS-eye)*(first?1:Math.min(1,dt*1.5));
    cars.forEach(c=>{
      const k=Math.min(1,dt*3);c.s+=(c.d-c.s)*(first?1:k);c.o+=(c.to-c.o)*(first?1:k);c.z=(eye-c.s)*M+c.o;c.x+=(c.tx-c.x)*(first?1:k);
      const m=c.m;m.position.set(c.x+Math.sin(t*.0011+c.i*2)*.12,v>1?Math.abs(Math.sin(t*.02+c.i))*.03:0,c.z);m.rotation.y=-turn*.05+(c.x-c.tx)*.05;m.rotation.z=(c.tx-c.x)*.03;
      const big=1+Math.min(.4,shift*.03);m.scale.setScalar(big);P.set(c.x,2.4*big,c.z);const d=Math.max(0,-P.z);P.x+=U.value.x*d*d;P.y+=U.value.y*d*d;P.project(cam);
      c.lx=(P.x+1)/2*W;c.ly=Math.max(o.home&&W<=900?158:mode==='race'?W>900?88:78:26,(1-P.y)/2*H);
      /* the whole car has dropped out of the picture: its name waits at the lower edge */
      const g=c.z>cam.position.z-4||(1-P.y)/2*H>floor-2;if(g!==c.gone){c.gone=g;c.e.classList.toggle('gone',g);c.w=0}});
    /* name tags: kept on the screen, and lifted when they would cover each other */
    const all=[...cars.values()],put=[],tags=all.filter(c=>!c.gone).sort((a,b)=>b.ly-a.ly||a.lx-b.lx);
    const lost=all.filter(c=>c.gone).sort((a,b)=>b.d-a.d);let lx=8,ly=floor-4;lost.forEach(c=>{c.w=c.w||c.e.offsetWidth;if(lx+c.w>W-8){lx=8;ly-=28}c.gx=lx+c.w/2;c.gy=ly;lx+=c.w+6});
    if(W>900&&lost.length){const wide=lx-14,x0=W*.7;lost.forEach(c=>c.gx+=x0-wide/2-8)}
    lost.forEach(c=>{put.push({x:c.gx,y:c.gy,w:c.w/2+3});c.dy=null;c.e.style.transform=`translate(${c.gx.toFixed(1)}px,${c.gy.toFixed(1)}px) translate(-50%,-100%)`;c.e.style.zIndex=300});
    tags.forEach(c=>{c.w=c.w||c.e.offsetWidth;const w=c.w/2+3,x=Math.max(w,Math.min(W-w,c.lx+(c.tx<0?-1:1)*w*Math.min(.75,shift*.06)));let y=c.ly;for(let q=0;q<4;q++){const hit=put.find(p=>Math.abs(p.x-x)<p.w+w-3&&Math.abs(p.y-y)<25);if(!hit)break;y=hit.y-26}put.push({x,y,w});c.dy=c.dy==null?y-c.ly:c.dy+((y-c.ly)-c.dy)*.15;c.e.style.transform=`translate(${x.toFixed(1)}px,${(c.ly+c.dy).toFixed(1)}px) translate(-50%,-100%)`;c.e.style.zIndex=100+Math.round(c.z)});
    if(end.visible)end.position.z=done?end.position.z+dz:Math.min(-(100-eye)*M-6,end.position.z+dz); /* the finish waits ahead until the player gets there */
    first=false;cam.position.x=Math.sin(t*.0004)*.25;rig(shift+boost*.03);r.render(sc,cam);requestAnimationFrame(frame)}
  
  const api={
    on(x){on=x},
    mode(m){mode=m;menu=m==='home'||m==='lobby';if(W)look();first=true;gate.visible=end.visible=false;quarter=0;done=false;want=m==='home'?26:0;if(m==='lobby')v=0},
    speed(s){want=mode==='race'?20+Math.min(3,s)*13:mode==='home'?26+s*12:0},
    burst(){boost=46},
    cars(list){
      const me=list.find(p=>p.me)||[...list].sort((a,b)=>b.d-a.d)[0];if(!me)return;
      const keys=new Set(list.map(p=>p.key));cars.forEach((c,k)=>{if(!keys.has(k)){sc.remove(c.m);c.e.remove();cars.delete(k)}});
      const used={};
      [...list].sort((a,b)=>b.d-a.d).forEach(p=>{
        const i=list.indexOf(p);let c=cars.get(p.key);
        if(!c){geos[p.c]??=carGeo(COL[p.c%8]);const m=new Group(),b=new Mesh(geos[p.c],paint),s=new Mesh(shG,shade);s.position.y=.04;s.renderOrder=1;b.frustumCulled=s.frustumCulled=false;m.add(s,b);sc.add(m);
          const e=document.createElement('span');e.innerHTML='<i></i><b></b><em></em>';names.append(e);c={m,e,i,s:p.d,d:p.d,o:0,to:0,z:0,x:LX[i%4]};cars.set(p.key,c)}
        const l=i%4;let z=(me.d-p.d)*M;if(used[l]!=null)z=Math.max(z,used[l]+4.6);used[l]=z;c.to=z-(me.d-p.d)*M;c.d=p.d;c.tx=LX[l];
        c.e.className=(p.me?'me':'')+(p.out?' stop':'')+(c.gone?' gone':'');c.e.firstChild.textContent=p.place;c.e.firstChild.className='m'+p.place;c.e.children[1].textContent=p.n;c.e.lastChild.textContent=p.d+' m';c.w=0});
      meS=me.d;back=0;cars.forEach(c=>{const g=(me.d-c.d)*M+c.to;if(g>0&&me.d-c.d<=NEAR)back=Math.max(back,g)});aim();
      if(mode==='race'){const q=Math.floor(me.d/25);if(q>quarter&&me.d<100){quarter=q;gate.visible=true;gate.position.z=-70}
        if(me.d>=88&&!end.visible){end.visible=true;end.position.z=-150}
        done=me.d>=100;if(me.out)want=0}
      first=first||list.every(p=>!p.d)}
  };
  look();requestAnimationFrame(frame);return api};
