/* The moving 3D road (see README). Built with esbuild from this file and three.js. */
import {WebGLRenderer,Scene,PerspectiveCamera,Color,Fog,HemisphereLight,DirectionalLight,Mesh,Group,BufferGeometry,Float32BufferAttribute,BoxGeometry,PlaneGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,TorusGeometry,AdditiveBlending,IcosahedronGeometry,ExtrudeGeometry,Shape,MeshLambertMaterial,MeshPhongMaterial,MeshBasicMaterial,CanvasTexture,Vector2,Vector3,Matrix4,DoubleSide,SRGBColorSpace} from 'three';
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
    const z=-L/4*(i+.5);SCENE[T.scene](k,lit,s,z,i,T,v);
    if(T.scene!=='beach'||s<0||i%2)(PLANT[T.plant]||PLANT.round)(k,s*9.6,z+L/8,T);
    if(i%2){k.add(new CylinderGeometry(.09,.12,6,6),T.pole||'#40435a',s*7.6,3,z);k.box(1.8,.12,.2,T.pole||'#40435a',s*6.9,6,z);lit.box(.9,.14,.34,'#fff3c4',s*6.3,5.9,z)}
  }
  return[k.geo(),lit.geo()]}

/* ---------- roadside plants, at x,z ---------- */
const PLANT={
  round(k,x,z,T){k.add(new CylinderGeometry(.16,.22,2,6),'#8a5a3c',x,1,z);k.add(new IcosahedronGeometry(1.5,0),pick(T.tree),x,3,z);k.add(new IcosahedronGeometry(1,0),pick(T.tree),x+.5,4.1,z+.2)},
  blossom(k,x,z,T){k.add(new CylinderGeometry(.16,.28,2.6,6),'#6d4a4a',x,1.3,z);for(const [a,b,c,q] of[[0,3.6,0,1.6],[1.1,3.1,.5,1.1],[-1.1,3.3,-.3,1.15],[.2,4.8,.1,1.05]])k.add(new IcosahedronGeometry(q,0),pick(T.tree),x+a,b,z+c)},
  pine(k,x,z,T,q=1){k.add(new CylinderGeometry(.18*q,.24*q,1.4*q,6),'#6b4a35',x,.7*q,z);[[1.9,2.4,2.2],[1.5,2.1,3.6],[1,1.8,4.9]].forEach(([a,h,y])=>k.add(new ConeGeometry(a*q,h*q,7),pick(T.tree),x,y*q,z))},
  palm(k,x,z,T){for(let i=0;i<5;i++)k.add(new CylinderGeometry(.17,.21,1.2,6),i%2?'#a9794d':'#97693f',x+i*i*.045,.6+i*1.1,z);const tx=x+.95,y=6;
    for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const g=new ConeGeometry(.5,2.9,4);g.scale(1,1,.25);g.rotateZ(-Math.PI/2-.42);g.translate(1.3,-.35,0);g.rotateY(a);k.add(g,pick(T.tree),tx,y,z)}k.add(new SphereGeometry(.24,6,5),'#7a4a24',tx+.2,y-.3,z+.2).add(new SphereGeometry(.24,6,5),'#7a4a24',tx-.2,y-.35,z)},
  cypress(k,x,z,T){k.add(new CylinderGeometry(.14,.18,1,6),'#7a5138',x,.5,z);k.add(new ConeGeometry(.95,5.6,8),pick(T.tree),x,3.6,z)},
  cactus(k,x,z,T){const c=pick(T.tree);k.add(new CylinderGeometry(.42,.46,3.4,7),c,x,1.7,z);k.box(1.5,.4,.4,c,x,1.7,z).box(.4,1.2,.4,c,x+.75,2.3,z).box(.4,.9,.4,c,x-.75,2.1,z)},
  lolly(k,x,z,T){k.add(new CylinderGeometry(.12,.12,2.6,6),'#fff',x,1.3,z);k.add(new SphereGeometry(1.35,10,8),pick(T.tree),x,3.5,z)}
};
/* ---------- parts of buildings ---------- */
const windows=(lit,s,x,z,w,h,T,skip=.34)=>{const cols=4,n=Math.floor(h/2.4);for(let a=0;a<cols;a++)for(let b=0;b<n;b++)if(rnd()>skip){
  const y=1.7+b*2.2;lit.add(new PlaneGeometry(1.05,1.25).rotateY(-s*Math.PI/2),pick(T.win),x-s*(w/2+.04),y,z+(a-(cols-1)/2)*w/cols*.92);
  lit.add(new PlaneGeometry(1.05,1.25),pick(T.win),x+(a-(cols-1)/2)*w/cols*.92,y,z+w/2+.04)}};
const gable=(k,w,h,d,c,x,y,z)=>{const q=new Shape();q.moveTo(-w/2,0);q.lineTo(0,h);q.lineTo(w/2,0);q.lineTo(-w/2,0);const g=new ExtrudeGeometry(q,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);k.add(g,c,x,y,z)};
const dome=(k,q,c,x,y,z,tip)=>{k.add(new SphereGeometry(q,12,6,0,Math.PI*2,0,Math.PI/2),c,x,y,z);k.add(new ConeGeometry(q*.12,q*.7,6),tip||'#ffd76a',x,y+q*1.25,z)};
const hill=(k,q,h,c,x,z)=>{const g=new SphereGeometry(1,9,5,0,Math.PI*2,0,Math.PI/2);g.scale(q,h,q);k.add(g,c,x,-.1,z)};
/* ---------- what stands beside the road, one piece for each quarter of a tile ---------- */
const SCENE={
  city(k,lit,s,z,i,T){const w=rnd(7,10),h=rnd(8,24)*(T.tall||1),x=s*(18+rnd(0,3)),c=pick(T.house);k.box(w,h,w,c,x,h/2,z);k.box(w*.5,1.2,w*.5,T.roof,x,h+.6,z);windows(lit,s,x,z,w,h,T);
    if(rnd()>.25){const h2=h+rnd(8,18);k.box(9,h2,8,pick(T.house),s*(32+rnd(0,5)),h2/2,z)}},
  /* CAT: a business district with glass towers */
  glass(k,lit,s,z,i,T){const w=rnd(7,9),h=rnd(16,34),x=s*(18.5+rnd(0,3)),c=pick(T.house);k.box(w,h,w,c,x,h/2,z);k.box(w*.7,3,w*.7,c,x,h+1.5,z).box(.25,5,.25,T.roof,x,h+5,z);
    for(let y=1.6;y<h-1;y+=2.1){lit.add(new PlaneGeometry(w*.86,1.25).rotateY(-s*Math.PI/2),pick(T.win),x-s*(w/2+.04),y,z);lit.add(new PlaneGeometry(w*.86,1.25),pick(T.win),x,y,z+w/2+.04)}
    const h2=h+rnd(4,16);k.box(9,h2,8,pick(T.house),s*(33+rnd(0,4)),h2/2,z)},
  /* NEET: a garden of blossom, low hills and glasshouses */
  garden(k,lit,s,z,i,T){hill(k,rnd(10,15),rnd(5,9),pick(T.hill),s*(38+rnd(0,8)),z);
    if((i+(s>0?1:0))%2){const x=s*18;k.box(8,3.4,8,'#fff',x,1.7,z);gable(k,8.6,2.6,8.4,T.roof,x,3.4,z);for(let a=-1;a<2;a++){lit.add(new PlaneGeometry(1.5,1.8).rotateY(-s*Math.PI/2),pick(T.win),x-s*4.04,1.8,z+a*2.4);lit.add(new PlaneGeometry(1.5,1.8),pick(T.win),x+a*2.4,1.8,z+4.04)}}
    else for(const [a,b] of[[15,-2.5],[20,1],[26,-1],[16.5,3.5]])PLANT.blossom(k,s*(a+rnd(0,1.5)),z+b,T);
    for(let a=0;a<3;a++)k.add(new IcosahedronGeometry(.5,0),pick(T.flower),s*(12.6+rnd(0,1.4)),.4,z+rnd(-5,5))},
  /* Maths: a school town, with pencils as tall as towers */
  school(k,lit,s,z,i,T){const x=s*(18+rnd(0,2));
    if(i%2===(s>0?1:0)){const c=pick(T.house),h=rnd(11,17),q=1.7;k.add(new CylinderGeometry(q,q,h,6),c,x-s*2,h/2+1.4,z);k.add(new CylinderGeometry(q*1.03,q*1.03,1.1,6),'#dfe4ee',x-s*2,1.4,z);k.add(new CylinderGeometry(q,q*.94,1.2,6),'#ff8fa3',x-s*2,.5,z);k.add(new ConeGeometry(q,3,6),'#ffe2b8',x-s*2,h+2.9,z);k.add(new ConeGeometry(q*.36,1.08,6),'#2b2f3d',x-s*2,h+3.88,z)}
    else{const w=8.4,h=rnd(4.5,8),c=pick(T.house);k.box(w,h,w,c,x,h/2,z);gable(k,w+1,3.4,w+.6,T.roof,x,h,z);windows(lit,s,x,z,w,h,T,.1)}
    if(rnd()>.3){const h=rnd(8,15);k.box(9,h,8,pick(T.house),s*(33+rnd(0,4)),h/2,z);gable(k,10,3,8.6,T.roof,s*33.5,h,z)}},
  /* IQ: a world of giant toy blocks */
  blocks(k,lit,s,z,i,T){const x=s*(17+rnd(0,2)),c=()=>pick(T.house),q=rnd(4.6,6);k.box(q,q,q,c(),x,q/2,z,{ry:rnd(-.3,.3)});
    const t=Math.floor(rnd(0,4));if(t===0)k.add(new SphereGeometry(2.1,12,9),c(),x,q+2,z);else if(t===1)k.add(new ConeGeometry(2.6,3.8,4),c(),x,q+1.9,z,{ry:.78});else if(t===2){k.box(3.6,3.6,3.6,c(),x,q+1.8,z,{ry:.5});k.add(new ConeGeometry(1.9,2.8,12),c(),x,q+5,z)}else k.add(new CylinderGeometry(1.9,1.9,3.8,12),c(),x,q+1.9,z);
    if(i%2){const y=rnd(4.6,5.4);k.add(new TorusGeometry(y*.8,1.15,8,18),c(),s*(31+rnd(0,4)),y,z,{ry:s*.7})}else{const h=rnd(9,18);k.add(new CylinderGeometry(3.2,3.2,h,14),c(),s*(31+rnd(0,4)),h/2,z);k.add(new SphereGeometry(3.2,14,8),c(),s*32.5,h+1.6,z)}
    lit.add(new PlaneGeometry(q*.5,q*.5).rotateY(-s*Math.PI/2),'#fff',x-s*(q/2+.35),q/2,z)},
  /* Law: courts with columns */
  court(k,lit,s,z,i,T){const x=s*20.5;
    if((i+(s>0?1:0))%2===0){const c=T.house[0],w=8,d=10,h=6.2;k.box(w+2.4,.5,d+2.4,T.house[1],x,.25,z).box(w+1.4,.5,d+1.4,c,x,.75,z).box(w-2,h,d-2,T.house[2],x+s*.6,1+h/2,z);
      for(let a=0;a<5;a++)k.add(new CylinderGeometry(.42,.5,h,9),'#fffaf0',x-s*(w/2-.2),1+h/2,z+(a-2)*d/4.3);for(let a=1;a<4;a++)k.add(new CylinderGeometry(.42,.5,h,9),'#fffaf0',x+(a-2)*2.4,1+h/2,z+d/2-.2);
      k.box(w+.8,.9,d+.8,c,x,h+1.4,z);const g=new Kit();const q=new Shape();q.moveTo(-(d+.8)/2,0);q.lineTo(0,2.6);q.lineTo((d+.8)/2,0);q.lineTo(-(d+.8)/2,0);const e=new ExtrudeGeometry(q,{depth:w+.8,bevelEnabled:false});e.translate(0,0,-(w+.8)/2);e.rotateY(Math.PI/2);k.add(e,T.roof,x,h+1.85,z)}
    else{const w=8,h=rnd(8,14),c=pick(T.house);k.box(w,h,w,c,x-s,h/2,z);k.box(w+.8,.7,w+.8,T.roof,x-s,h,z);windows(lit,s,x-s,z,w,h-1,T,.2);if(rnd()>.4)dome(k,2.6,T.dome,x-s,h+.3,z)}
    const h2=rnd(12,24);k.box(9,h2,8,pick(T.house),s*(35+rnd(0,4)),h2/2,z)},
  /* UPSC: a capital avenue, with gates and domed halls on wide lawns */
  avenue(k,lit,s,z,i,T){const x=s*21,c=T.house[0];
    if(i===0&&s<0||i===2&&s>0){for(const b of[-3.4,3.4])k.box(4.6,11,3,c,x,5.5,z+b);k.box(4.6,3.4,9.8,c,x,12.6,z).box(5.4,.7,10.6,T.house[1],x,14.5,z).box(3.6,1.4,6.4,c,x,15.5,z).box(4.8,.5,10,T.house[1],x,10.9,z);k.add(new CylinderGeometry(1.7,1.7,.4,10),T.house[1],x,16.3,z)}
    else if(i===2){k.box(9,5.4,12,c,x+s,2.7,z).box(9.8,.7,12.8,T.house[1],x+s,5.6,z).box(5,2.2,5,c,x+s,7,z);dome(k,2.9,T.dome,x+s,8,z);for(let a=0;a<6;a++)k.add(new CylinderGeometry(.34,.4,5,8),'#fffaf0',x+s-s*5,2.5,z+(a-2.5)*2);windows(lit,s,x+s,z,9,5,T,.1)}
    else for(const [a,b] of[[15,-3],[19,2],[24,-1],[27,4]])PLANT.round(k,s*(a+rnd(0,2)),z+b,T);
    hill(k,rnd(12,16),rnd(6,10),pick(T.hill),s*(42+rnd(0,6)),z);k.box(1.1,.9,8,pick(T.tree),s*12.6,.45,z)},
  /* CSAT: pines and snowy mountains */
  mountain(k,lit,s,z,i,T){for(const [a,b,q] of[[14.5,-3,1.05],[18,2,1.35],[23,-1,1.6],[15.5,4.5,.9]])PLANT.pine(k,s*(a+rnd(0,1.5)),z+b,T,q);
    if(i%2){const h=rnd(24,36),q=h*.62,x=s*(46+rnd(0,8));k.add(new ConeGeometry(q,h,6),pick(T.hill),x,h/2-.5,z,{ry:rnd(0,1)});k.add(new ConeGeometry(q*.36,h*.36,6),'#fff',x,h*.82-.4,z,{ry:.5})}
    if(i===1&&s>0||i===3&&s<0){const x=s*20;k.box(6,3.4,6,'#b9794d',x,1.7,z);gable(k,8,3.8,7,T.roof,x,3.2,z);windows(lit,s,x,z,6,3.4,T,0)}
    k.add(new IcosahedronGeometry(rnd(.6,1.1),0),'#9fb3b5',s*(12.8+rnd(0,1)),.4,z+rnd(-4,4))},
  /* GEO: the sea on the right, huts and hills on the left */
  beach(k,lit,s,z,i,T){
    if(s>0){k.add(new PlaneGeometry(130,L/4+.02).rotateX(-Math.PI/2),T.sea[i%2],82,.05,z);k.add(new PlaneGeometry(1.5,L/4+.02).rotateX(-Math.PI/2),'#fff',16.8+(i%2)*.7,.08,z);
      if(i%2){const x=14,c=pick(T.house);k.add(new CylinderGeometry(.08,.08,2.8,5),'#fff',x,1.4,z);k.add(new ConeGeometry(1.8,.9,8),c,x,3,z);k.box(.9,.18,2.2,'#fff',x+.4,.35,z+2)}
      if(i===(1+0)||i===2){const x=rnd(28,48),y=.5;k.box(1.6,.9,4.6,'#fff',x,y,z).box(1.7,.3,4.7,pick(T.house),x,y+.4,z).box(.14,6,.14,'#7a5138',x,3.6,z);const q=new Shape();q.moveTo(0,0);q.lineTo(0,5);q.lineTo(2.6,0);q.lineTo(0,0);const g=new ExtrudeGeometry(q,{depth:.08,bevelEnabled:false});k.add(g,'#fff',x+.12,1.4,z);const g2=new ExtrudeGeometry(q,{depth:.08,bevelEnabled:false});g2.scale(-.6,.8,1);k.add(g2,pick(T.house),x-.12,1.4,z)}
      if(i===3){hill(k,rnd(8,12),rnd(5,8),pick(T.hill),76,z)}}
    else{const x=-19;if(i%2===0){const c=pick(T.house);k.box(7,3.8,6.4,c,x,1.9,z);const g=new ConeGeometry(6.4,3.6,4);g.rotateY(Math.PI/4);k.add(g,T.roof,x,5.5,z);windows(lit,s,x,z,6.4,4,T,0)}else{PLANT.palm(k,-15,z-2,T);PLANT.palm(k,-20,z+2,T)}
      hill(k,rnd(12,17),rnd(9,16),pick(T.hill),-(42+rnd(0,8)),z)}},
  /* HSTRY: forts and domes in the desert */
  fort(k,lit,s,z,i,T){const c=T.house[0],d=T.house[1];
    if((i+(s>0?1:0))%2===0){const x=s*19;k.box(4,7,12.2,c,x,3.5,z);for(let a=0;a<6;a++)k.box(1,1.1,1.1,d,x-s*1.5,7.5,z+(a-2.5)*2);for(const b of[-6]){k.add(new CylinderGeometry(2.6,3,10,10),d,x-s*.6,5,z+b);k.add(new CylinderGeometry(3,3,.8,10),c,x-s*.6,10.2,z+b);for(let a=0;a<4;a++){const q=a*Math.PI/2+.78;k.box(.3,1.8,.3,'#fff3dc',x-s*.6+Math.cos(q)*1.7,11.4,z+b+Math.sin(q)*1.7)}dome(k,2.3,T.dome,x-s*.6,12.2,z+b)}
      for(let a=0;a<3;a++)lit.add(new PlaneGeometry(1.1,2.2).rotateY(-s*Math.PI/2),pick(T.win),x-s*2.05,3,z+(a-.6)*3)}
    else{const x=s*20,h=5;k.box(7,h,7,'#fff0dc',x,h/2,z).box(7.8,.6,7.8,d,x,h,z);dome(k,2.9,T.dome,x,h+.3,z);for(const a of[-1,1])for(const b of[-1,1]){k.add(new CylinderGeometry(.4,.45,7.6,8),'#fff0dc',x+a*4.2,3.8,z+b*4.2);dome(k,.62,T.dome,x+a*4.2,7.6,z+b*4.2)}lit.add(new PlaneGeometry(2.2,3.2).rotateY(-s*Math.PI/2),T.win[0],x-s*3.55,1.6,z);lit.add(new PlaneGeometry(2.2,3.2),T.win[0],x,1.6,z+3.55)}
    const w=rnd(12,18),h=rnd(8,17),x=s*(46+rnd(0,8));k.add(new CylinderGeometry(w*.55,w*.8,h,7),pick(T.hill),x,h/2,z).add(new CylinderGeometry(w*.57,w*.57,1.4,7),d,x,h*.86,z)}
};
const NIGHT=['#fff0b0','#ffe27a','#d9ccff'],DAY=['#eaf7ff','#c4e6ff','#fff'];
const THEME={
  jee:{scene:'city',sky:['#5b34d6','#b05cf0','#ffb3d9'],fog:'#e59be6',ground:['#7a5bd8','#7354d0'],road:'#4a4468',kerb:'#ff4f8b',walk:'#c9b8f7',house:['#8d6bf0','#6f8df5','#b678ee','#ff8fb8','#5fa7f7'],roof:'#4b379e',win:NIGHT,tree:['#35c98f','#2bb37d','#5ddba6']},
  home:{scene:'city',sky:['#1a90f5','#74c8ff','#e4f7ff'],fog:'#d3effc',ground:['#7ed15c','#74c853'],road:'#50556a',kerb:'#ff4b3e',walk:'#f3ead9',house:['#ff9d5c','#ffd05c','#6fb7ff','#ff8f8f','#9d8cff'],roof:'#fff4e2',win:DAY,tree:['#36b35a','#2b9f4e','#57c974']},
  neet:{scene:'garden',plant:'blossom',sky:['#ff7aa8','#ffb3c9','#fff0e6'],fog:'#ffd9e0',ground:['#a5dc86','#9bd57c'],road:'#5a5068',kerb:'#ff3f7f',walk:'#ffe6ee',house:['#fff'],roof:'#ff6f9f',win:['#c9f2ff','#e6fbff'],tree:['#ff9fc2','#ffb8d2','#ff86b1','#ffd0e0'],hill:['#8fd07a','#a8dd8b','#ffb8cf'],flower:['#ff4f8b','#fff','#ffd23f','#c07bff']},
  maths:{scene:'school',sky:['#2f9df0','#8bd3ff','#fff3c4'],fog:'#fbeec2',ground:['#a6d957','#9cd04d'],road:'#565b6e',kerb:'#ff5a36',walk:'#fff0c4',house:['#ffc21f','#ff7d4d','#4fb2ff','#ff9ec0','#63cf86'],roof:'#d8492b',win:DAY,tree:['#4fb648','#3ea33c','#77cc5a']},
  iq:{scene:'blocks',plant:'lolly',sky:['#23b5a5','#8fe0a8','#f4ffd0'],fog:'#e0f7bd',ground:['#b4e86c','#a9df60'],road:'#4d5568',kerb:'#8a3ffc',walk:'#f3ffdc',house:['#ff5a5f','#ffb52e','#3f8cff','#8a5cff','#16bfa6','#ff7ec0'],roof:'#fff',win:DAY,tree:['#ff7ec0','#ffc93d','#7a5cff','#ff6b4a']},
  cat:{scene:'glass',sky:['#0f5fd0','#4fa8ff','#d6f0ff'],fog:'#bfe2ff',ground:['#7fb6d9','#77aed2'],road:'#465067',kerb:'#1f7bff',walk:'#dceaf6',house:['#3f7fc4','#5a9bdc','#2f68a8','#6fb0d8','#4a78b8'],roof:'#e8f4ff',win:['#d3f1ff','#a5dcff','#fff','#8fd0ff'],tree:['#3fb87a','#2fa56a','#63cf94']},
  law:{scene:'court',plant:'cypress',sky:['#e8792e','#ffb65c','#ffeec2'],fog:'#ffdfa6',ground:['#d9c06f','#d1b765'],road:'#5b5260',kerb:'#b3261e',walk:'#fbe9c4',house:['#fff0d2','#ecd2a0','#f6dfb4','#e2b878'],roof:'#b8652f',win:['#7a4a2a','#8d5a33','#ffe9a8'],dome:'#4fa39a',tree:['#4c8a4a','#3d7a40','#5f9c52']},
  upsc:{scene:'avenue',sky:['#1f8fc9','#7fd0dc','#eefbe4'],fog:'#d8f2dc',ground:['#63bf6f','#5ab566'],road:'#4c5563',kerb:'#ff8a1f',walk:'#eee3c8',house:['#f0d3a4','#d9ac74','#f7e4c4'],roof:'#c98d56',win:['#8a5b36','#a46f43'],dome:'#e9efe9',tree:['#2f9e55','#24894a','#49b368'],hill:['#58b877','#6cc588','#4aa96a']},
  csat:{scene:'mountain',plant:'pine',sky:['#0f8f96','#6fd3cf','#eafcf2'],fog:'#c9f1ea',ground:['#5fbf9d','#57b594'],road:'#46545f',kerb:'#ff7a2f',walk:'#dff3e8',house:['#b9794d'],roof:'#8a3f2a',win:['#ffe27a','#fff0b0'],tree:['#1f7f6a','#1a705e','#2f957c'],hill:['#5f9aa8','#4f8a9a','#74abb5'],pole:'#5a4637'},
  geo:{scene:'beach',plant:'palm',sky:['#1583d8','#5cc4f2','#fff1d0'],fog:'#d6f1f5',ground:['#f3dca4','#eed596'],road:'#5a6070',kerb:'#ff6b3d',walk:'#fdf0cf',house:['#ff7d5c','#ffd05c','#4fc3c9','#ff9ec0'],roof:'#b98349',win:DAY,tree:['#2fa866','#259257','#4fc07a'],hill:['#4fb37a','#64c188','#3f9f6c'],sea:['#25b4d8','#2bbce0']},
  hstry:{scene:'fort',plant:'cactus',sky:['#c8452f','#ff9456','#ffe0a8'],fog:'#ffcb96',ground:['#e8a968','#e2a160'],road:'#5e4c55',kerb:'#8f2f1d',walk:'#f8d9a6',house:['#c9603f','#a94a30'],roof:'#7c3323',win:['#5e2418','#ffd98a'],dome:'#fff3dc',tree:['#5d9a55','#4d8a4a'],hill:['#d07a4c','#c06a42','#dd8f5c']}};
window.Road3D=(canvas,names,o)=>{
  const T=THEME[o.home?'home':o.scene]||THEME.jee,r=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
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
  /* turbo: two flames behind the player's car and a glow on the road */
  const fire=(c,op)=>bend(new MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:AdditiveBlending,depthWrite:false})),cone=new ConeGeometry(.42,2.6,9,1,true).rotateX(Math.PI/2).translate(0,0,1.3);
  const jets=new Group(),flames=[];for(const x of[-.55,.55])for(const [c,op,q] of[['#ff5a12',.75,1.25],['#ffb020',.9,.85],['#fff6c8',1,.42]]){const e=new Mesh(cone,fire(c,op));e.position.set(x,.62,2.15);e.q=q;e.frustumCulled=false;jets.add(e);flames.push(e)}
  const blaze=new Mesh(new PlaneGeometry(5,9).rotateX(-Math.PI/2),bend(new MeshBasicMaterial({map:(()=>{const e=document.createElement('canvas');e.width=e.height=64;const g=e.getContext('2d'),q=g.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#ff9a30');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,64,64);return new CanvasTexture(e)})(),transparent:true,blending:AdditiveBlending,depthWrite:false})));blaze.position.set(0,.06,3.4);blaze.frustumCulled=false;jets.add(blaze);jets.visible=false;sc.add(jets);
  let turbo=0,hot=false,heat=0;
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
    turbo=Math.max(0,turbo-dt);heat+=((turbo>0?1.35:hot?.5:0)-heat)*Math.min(1,dt*7);jets.visible=heat>.04;
    if(jets.visible){const c=[...cars.values()].find(c=>c.me);if(c){jets.position.copy(c.m.position);jets.rotation.copy(c.m.rotation);jets.scale.setScalar(c.m.scale.x);flames.forEach((e,i)=>{const f=o.calm?1:.82+.3*Math.abs(Math.sin(t*.031+i*1.7))+.12*Math.sin(t*.083+i);e.scale.set(e.q*(.7+heat*.45),e.q*(.7+heat*.45),e.q*heat*f*1.5)});blaze.material.opacity=Math.min(1,heat*.75)}else jets.visible=false}
    const all=[...cars.values()],put=[],tags=all.filter(c=>!c.gone).sort((a,b)=>b.ly-a.ly||a.lx-b.lx);
    const lost=all.filter(c=>c.gone).sort((a,b)=>b.d-a.d);let lx=8,ly=floor-4;lost.forEach(c=>{c.w=c.w||c.e.offsetWidth;if(lx+c.w>W-8){lx=8;ly-=28}c.gx=lx+c.w/2;c.gy=ly;lx+=c.w+6});
    if(W>900&&lost.length){const wide=lx-14,x0=W*.7;lost.forEach(c=>c.gx+=x0-wide/2-8)}
    lost.forEach(c=>{put.push({x:c.gx,y:c.gy,w:c.w/2+3});c.dy=null;c.e.style.transform=`translate(${c.gx.toFixed(1)}px,${c.gy.toFixed(1)}px) translate(-50%,-100%)`;c.e.style.zIndex=300});
    tags.forEach(c=>{c.w=c.w||c.e.offsetWidth;const w=c.w/2+3,x=Math.max(w,Math.min(W-w,c.lx+(c.tx<0?-1:1)*w*Math.min(.75,shift*.06)));let y=c.ly;for(let q=0;q<4;q++){const hit=put.find(p=>Math.abs(p.x-x)<p.w+w-3&&Math.abs(p.y-y)<25);if(!hit)break;y=hit.y-26}put.push({x,y,w});c.dy=c.dy==null?y-c.ly:c.dy+((y-c.ly)-c.dy)*.15;c.e.style.transform=`translate(${x.toFixed(1)}px,${(c.ly+c.dy).toFixed(1)}px) translate(-50%,-100%)`;c.e.style.zIndex=100+Math.round(c.z)});
    if(end.visible)end.position.z=done?end.position.z+dz:Math.min(-(100-eye)*M-6,end.position.z+dz); /* the finish waits ahead until the player gets there */
    first=false;cam.position.x=Math.sin(t*.0004)*.25;rig(shift+boost*.03);r.render(sc,cam);requestAnimationFrame(frame)}
  
  const api={
    on(x){on=x},
    mode(m){mode=m;menu=m==='home'||m==='lobby';if(W)look();first=true;gate.visible=end.visible=false;quarter=0;done=false;turbo=0;hot=false;heat=0;want=m==='home'?26:0;if(m==='lobby')v=0},
    speed(s){want=mode==='race'?20+Math.min(3,s)*13:mode==='home'?26+s*12:0},
    burst(){boost=46},
    turbo(){turbo=3.4;boost=100},
    hot(x){hot=x;if(!x)turbo=0},
    cars(list){
      const me=list.find(p=>p.me)||[...list].sort((a,b)=>b.d-a.d)[0];if(!me)return;
      const keys=new Set(list.map(p=>p.key));cars.forEach((c,k)=>{if(!keys.has(k)){sc.remove(c.m);c.e.remove();cars.delete(k)}});
      const used={};
      [...list].sort((a,b)=>b.d-a.d).forEach(p=>{
        const i=list.indexOf(p);let c=cars.get(p.key);
        if(!c){geos[p.c]??=carGeo(COL[p.c%8]);const m=new Group(),b=new Mesh(geos[p.c],paint),s=new Mesh(shG,shade);s.position.y=.04;s.renderOrder=1;b.frustumCulled=s.frustumCulled=false;m.add(s,b);sc.add(m);
          const e=document.createElement('span');e.innerHTML='<i></i><b></b><em></em>';names.append(e);c={m,e,i,s:p.d,d:p.d,o:0,to:0,z:0,x:LX[i%4]};cars.set(p.key,c)}
        const l=i%4;let z=(me.d-p.d)*M;if(used[l]!=null)z=Math.max(z,used[l]+4.6);used[l]=z;c.to=z-(me.d-p.d)*M;c.d=p.d;c.me=!!p.me;c.tx=LX[l];
        c.e.className=(p.me?'me':'')+(p.out?' stop':'')+(c.gone?' gone':'');c.e.firstChild.textContent=p.place;c.e.firstChild.className='m'+p.place;c.e.children[1].textContent=p.n;c.e.lastChild.textContent=p.d+' m';c.w=0});
      meS=me.d;back=0;cars.forEach(c=>{const g=(me.d-c.d)*M+c.to;if(g>0&&me.d-c.d<=NEAR)back=Math.max(back,g)});aim();
      if(mode==='race'){const q=Math.floor(me.d/25);if(q>quarter&&me.d<100){quarter=q;gate.visible=true;gate.position.z=-70}
        if(me.d>=88&&!end.visible){end.visible=true;end.position.z=-150}
        done=me.d>=100;if(me.out)want=0}
      first=first||list.every(p=>!p.d)}
  };
  look();requestAnimationFrame(frame);return api};
