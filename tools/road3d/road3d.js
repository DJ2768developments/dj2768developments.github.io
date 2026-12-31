/* The moving 3D road (see README). Built with esbuild from this file and three.js. */
import {WebGLRenderer,Scene,PerspectiveCamera,Fog,HemisphereLight,DirectionalLight,Mesh,Group,PlaneGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,TorusGeometry,AdditiveBlending,NormalBlending,IcosahedronGeometry,ExtrudeGeometry,Shape,MeshLambertMaterial,MeshPhongMaterial,MeshBasicMaterial,CanvasTexture,Vector2,Vector3} from 'three';
import {Kit,COL,buildCar} from './cars.js';
import {styleOf,pose,MOVES,bits} from './style.js';
import './garage3d.js';
const U={value:new Vector2(0,-.0011)};
/* the world bends away from the camera, so a straight road becomes a winding one */
const bend=m=>{m.onBeforeCompile=s=>{s.uniforms.uB=U;s.vertexShader='uniform vec2 uB;\n'+s.vertexShader.replace('#include <project_vertex>',`vec4 lp=vec4(transformed,1.);
#ifdef USE_INSTANCING
lp=instanceMatrix*lp;
#endif
vec4 wp=modelMatrix*lp;float dz=max(0.,-wp.z);wp.x+=uB.x*dz*dz;wp.y+=uB.y*dz*dz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;`)};return m};
let sd=7;const rnd=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(b-a)*(sd/2147483647)},pick=a=>a[Math.floor(rnd(0,a.length))];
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
  /* ENGLISH: a town of giant books, with pencils and reading lamps */
  library(k,lit,s,z,i,T){const x=s*19,page='#fff6e0',t=(i+(s>0?1:0))%4;
    /* a book that stands with its spine to the road */
    const stand=(px,pz,w,h,d,c)=>{k.box(w,h,d,c,px,h/2,pz);k.box(w-.5,.3,d-.5,page,px+s*.3,h+.02,pz);for(const y of[.14,.8])k.box(.12,h*.05,d+.04,'#ffd76a',px-s*w/2,h*y,pz);lit.add(new PlaneGeometry(d*.5,h*.26).rotateY(-s*Math.PI/2),page,px-s*(w/2+.04),h*.5,pz)};
    if(t===0){let b=z-4.6;while(b<z+4){const d=rnd(1.5,2.5);stand(x,b+d/2,6.4,rnd(7,12.5),d-.12,pick(T.house));b+=d}}
    else if(t===1){let y=0;for(let n=0;n<5;n++){const h=rnd(1.3,1.9),w=8.4-n*.7,c=pick(T.house),ry=rnd(-.16,.16);k.box(w,.24,w+1.4,c,x,y+.12,z,{ry}).box(w,.24,w+1.4,c,x,y+h-.12,z,{ry}).box(w-.5,h-.4,w+.9,page,x,y+h/2,z,{ry}).box(w*.94,h,.4,c,x,y+h/2,z-(w+1)/2,{ry});y+=h}
      k.add(new CylinderGeometry(1.1,1.4,.5,10),'#3c3558',x,y+.25,z);k.add(new CylinderGeometry(.14,.14,3,6),'#ffd76a',x,y+1.8,z);k.add(new ConeGeometry(1.9,1.7,12,1,true),'#2fae7c',x,y+3.7,z);lit.add(new SphereGeometry(.8,10,8),'#fff3b8',x,y+3,z)}
    else if(t===2)for(const [a,b,h] of[[-1.8,-2.8,10],[.8,.2,13],[-1.2,3,8.5]]){const c=pick(T.house),px=x+s*a,q=.95;k.add(new CylinderGeometry(q,q,h,6),c,px,h/2,z+b);k.add(new CylinderGeometry(q*1.05,q*1.05,.7,6),'#dfe4ee',px,1.3,z+b);k.add(new CylinderGeometry(q,q*.92,1,6),'#ff8fa3',px,.5,z+b);k.add(new ConeGeometry(q,2.2,6),'#ffe2b8',px,h+1.1,z+b);k.add(new ConeGeometry(q*.36,.8,6),'#2b2f3d',px,h+1.82,z+b)}
    else{const c=pick(T.house),w=5,r=.95;k.box(1,8,10,c,x+s*1.6,4,z);for(const e of[-1,1]){k.box(.7,7.2,w,page,x,4,z+e*w*.49,{ry:-s*e*.2});for(let n=0;n<5;n++)lit.box(.06,.2,w*(n===4?.4:.7),'#8d84b5',x-s*.42+s*.12*r,6.6-n*1.15,z+e*w*.49,{ry:-s*e*.2})}}
    const w2=rnd(6,9),h2=rnd(14,25);stand(s*(34+rnd(0,5)),z+rnd(-1,1),8,h2,w2,pick(T.house))},
  /* SCIENCE: a street of giant lab things, with flasks, test tubes, atoms, DNA, a rocket and domed observatories */
  lab(k,lit,s,z,i,T,v){const x=s*18.5,t=(i+(s>0?2:0)+v)%4,glass='#e6fbff',c=pick(T.house),d=pick(T.house);
    const ball=(q,c,x,y,z,o=k)=>o.add(new SphereGeometry(q,12,9),c,x,y,z);
    if(t===0){/* a flask with bubbles over it */
      k.add(new CylinderGeometry(3.05,4.7,4,18),c,x,2,z);k.add(new CylinderGeometry(1.25,3.05,4.4,18),glass,x,6.2,z);k.add(new CylinderGeometry(1.25,1.25,3,14),glass,x,9.9,z);k.add(new TorusGeometry(1.35,.28,6,16).rotateX(Math.PI/2),'#fff',x,11.4,z);
      for(let a=0;a<3;a++)k.box(.12,.16,1.5,'#fff',x-s*(4.35-a*.42),1.3+a,z+.4);
      for(const [a,b,h,q] of[[0,.2,12.6,.8],[.7,-.6,14.2,.6],[-.5,.5,15.6,.95]])ball(q,c,x+a,h,z+b,lit)}
    else if(t===1){/* test tubes in a rack */
      for(const y of[1.2,5.2])k.box(3.4,.5,11,'#c98d52',x,y,z);for(const b of[-5.3,5.3])k.box(3.4,6.2,.5,'#b57a42',x,3.1,z+b);
      for(let a=0;a<4;a++){const h=rnd(3,6.4),q=T.house[(a+i)%T.house.length],b=z+(a-1.5)*2.5;k.add(new CylinderGeometry(.92,.92,h,12),q,x,1.6+h/2,b);k.add(new CylinderGeometry(.92,.92,8.6-h,12),glass,x,1.6+h+(8.6-h)/2,b);k.add(new TorusGeometry(.95,.2,6,14).rotateX(Math.PI/2),'#fff',x,10.3,b)}}
    else if(t===2){/* an atom on a stand */
      k.add(new CylinderGeometry(2.6,3.2,1.2,14),'#fff',x,.6,z);k.add(new CylinderGeometry(.3,.4,4,8),'#cfd9e6',x,3,z);const y=9;
      for(const [a,b,e,q] of[[.7,0,.3,0],[-.6,.5,.3,1],[0,-.7,-.4,0],[.1,.5,-.7,1],[-.3,-.2,.9,0]])ball(1.05,q?'#fff':'#ff5a5f',x+a,y+b,z+e);
      for(let a=0;a<3;a++){const w=a*Math.PI/3,g=new TorusGeometry(4.6,.17,6,40);g.scale(1,.36,1);g.rotateZ(w);g.rotateY(-s*1.15);k.add(g,c,x,y,z);const e=new SphereGeometry(.6,10,8);e.translate(4.6,0,0);e.rotateZ(w);e.rotateY(-s*1.15);lit.add(e,'#ffe14d',x,y,z)}}
    else if(v%2){/* a rocket ready to go */
      k.add(new CylinderGeometry(3.4,3.8,1,16),'#8b98ab',x,.5,z);k.add(new CylinderGeometry(1.7,1.9,9,16),'#fff',x,6.8,z);k.add(new ConeGeometry(1.7,3.6,16),'#ff5a5f',x,13.1,z);k.add(new CylinderGeometry(1.74,1.74,1,16),'#ff5a5f',x,8.8,z);k.add(new CylinderGeometry(1.1,1.5,1.4,12),'#4a5568',x,1.7,z);
      for(let a=0;a<4;a++){const w=a*Math.PI/2+.78;k.box(2.2,3,.3,'#ff5a5f',x+Math.cos(w)*2.3,3.4,z+Math.sin(w)*2.3,{ry:-w})}ball(.75,'#8fe9ff',x-s*1.35,7.2,z,lit)}
    else for(let n=0;n<15;n++){/* DNA */
      const w=n*.5,y=.8+n*.95,a=Math.cos(w)*2.3,b=Math.sin(w)*2.3;k.box(4.4,.24,.24,'#fff',x,y,z,{ry:-w});ball(.72,c,x+a,y,z+b);ball(.72,d,x-a,y,z-b)}
    /* behind: white lab blocks, and observatories with an open dome */
    const X=s*(34+rnd(0,4)),h=rnd(9,18);
    if(i%2){k.add(new CylinderGeometry(4.6,4.8,h,16),'#f4fbff',X,h/2,z);k.add(new SphereGeometry(5,16,8,0,Math.PI*2,0,Math.PI/2),d,X,h,z);k.box(3.2,3.4,1.5,'#223a55',X-s*3.2,h+2.6,z+1)}
    else{k.box(9,h,8.4,'#f4fbff',X,h/2,z).box(9.6,.7,9,c,X,h,z);for(let y=2.4;y<h-1;y+=3){lit.add(new PlaneGeometry(7,1.3).rotateY(-s*Math.PI/2),pick(T.win),X-s*4.55,y,z);lit.add(new PlaneGeometry(7.4,1.3),pick(T.win),X,y,z+4.25)}}},
  /* SSC & BANK: a bright town of banks, coin stacks, piggy banks, safes, calculators and answer sheets */
  bank(k,lit,s,z,i,T,v){const x=s*18.6,t=(i+(s>0?3:0)+v*2)%6,gold='#ffcc33',deep='#e09a12',ink='#2c2a4a';
    const cyl=(a,b,h,c,x,y,z,o,n=18)=>k.add(new CylinderGeometry(a,b,h,n),c,x,y,z,o);
    /* the rupee sign, q high from its middle, facing the road */
    const rupee=(o,c,X,y,Z,q)=>{const w=q*.17;for(const a of[1,.58])o.box(w,w,q*1.15,c,X,y+q*a,Z);o.box(w,w,q*.62,c,X,y+q*.16,Z-s*q*.26);
      const g=new TorusGeometry(q*.42,w*.5,6,14,Math.PI);g.rotateZ(-Math.PI/2);g.rotateY(-s*Math.PI/2);o.add(g,c,X,y+q*.58,Z+s*q*.05);o.box(w,q*1.4,w,c,X,y-q*.42,Z+s*q*.05,{rx:-s*.53})};
    /* a coin that stands on its edge */
    const coin=(X,y,Z,q)=>{const e={rz:Math.PI/2};cyl(q,q,q*.26,gold,X,y,Z,e,26);k.add(new TorusGeometry(q*.92,q*.1,6,28).rotateY(Math.PI/2),deep,X-s*q*.13,y,Z);rupee(k,'#a8650a',X-s*q*.16,y-q*.06,Z,q*.46)};
    if(t===0){/* a bank with columns */
      const w=8,d=10.4,h=6,c=pick(T.house);k.box(w+2.6,.5,d+2.6,'#fff',x,.25,z).box(w+1.6,.5,d+1.6,'#f3e9ff',x,.75,z).box(w-1.6,h,d-1.6,c,x+s*.6,1+h/2,z);
      for(let a=0;a<5;a++)cyl(.45,.52,h,'#fff',x-s*(w/2-.3),1+h/2,z+(a-2)*d/4.4,{},10);for(let a=1;a<4;a++)cyl(.45,.52,h,'#fff',x+(a-2)*2.6,1+h/2,z+d/2-.3,{},10);
      k.box(w+.8,1,d+.8,'#fff',x,h+1.5,z);const q=new Shape();q.moveTo(-(d+1)/2,0);q.lineTo(0,3);q.lineTo((d+1)/2,0);q.lineTo(-(d+1)/2,0);const g=new ExtrudeGeometry(q,{depth:w+.8,bevelEnabled:false});g.translate(0,0,-(w+.8)/2);g.rotateY(Math.PI/2);k.add(g,T.roof,x,h+2,z);
      coin(x-s*(w/2+.55),h+3.2,z,1);lit.add(new PlaneGeometry(2.2,3.6).rotateY(-s*Math.PI/2),'#ffe9a8',x-s*(w/2-1.45),2.9,z)}
    else if(t===1){/* stacks of coins */
      for(const [a,b,n,c,e] of[[.6,-2.7,11,gold,deep],[-.7,1,6,'#e4ebf5','#a9b6c9'],[.9,4.1,8,gold,deep]])for(let m=0;m<n;m++){const o=rnd(-.12,.12);cyl(1.75,1.75,.62,c,x+s*a+o,.42+m*.8,z+b-o,{},20);cyl(1.62,1.62,.2,e,x+s*a+o,.82+m*.8,z+b-o,{},20)}
      coin(x-s*3.4,2.1,z-1.9,2)}
    else if(t===2){/* a piggy bank with a coin going in */
      const c=pick(['#ff8fc7','#ff9f7a']),y=4.6,g=new SphereGeometry(3.4,20,14);g.scale(.92,.9,1.22);k.add(g,c,x,y,z);
      for(const a of[-1.6,1.6])for(const b of[-2.1,2.1])cyl(.62,.7,2.4,c,x+a,1.2,z+b,{},10);
      const f=z+4;k.add(new CylinderGeometry(1.15,1.25,1.1,16).rotateX(Math.PI/2),'#ff6fae',x,y+.1,f);for(const a of[-.4,.4])k.box(.32,.6,.1,ink,x+a,y+.1,f+.56);
      for(const a of[-1.35,1.35]){k.add(new ConeGeometry(.8,1.5,4),'#ff6fae',x+a,y+3,z+2.3,{rx:.35});k.add(new SphereGeometry(.3,8,6),ink,x+a*1.05,y+1.35,z+3.3)}
      k.add(new TorusGeometry(.6,.17,6,14),'#ff6fae',x,y+.6,z-4.3,{ry:Math.PI/2});k.box(.55,.12,2.4,ink,x,y+3.05,z);cyl(1.25,1.25,.34,gold,x,y+4.5,z,{rz:Math.PI/2},22);rupee(k,'#a8650a',x-s*.2,y+4.45,z,.6)}
    else if(t===3){/* a calculator */
      const c=pick(T.house),X=x+s*.4,F=X-s*.75;k.box(1.5,11.4,7.4,ink,X,5.9,z).box(1.3,10.8,6.8,c,X-s*.14,5.9,z);k.box(.1,2.2,5.8,'#1d2b2a',F-s*.06,9.7,z);
      /* 69 on the screen */
      [0,1].forEach(n=>{const Z=z+s*(n?1.7:.4),W='#a9ffd0',X=F-s*.14;[[0,.7,0],[-.36,.35,1],[.36,.35,1],[0,0,0],[-.36,-.35,1],[.36,-.35,1],[0,-.7,0]].forEach(([u,y,up],a)=>{const on=n?[1,1,1,1,0,1,1][a]:[1,1,0,1,1,1,1][a];if(on)lit.box(.06,up?.56:.13,up?.13:.6,W,X,9.7+y,Z+s*u)})});
      for(let a=0;a<4;a++)for(let b=0;b<4;b++)k.box(.4,1.15,1.15,b===3?'#ff9f1a':a===3&&b===0?'#ff4d6d':'#fff',F-s*.15,1.6+a*1.62,z+s*(b-1.5)*1.5)}
    else if(t===4){/* a safe with gold bars */
      const w=6.6,y=4.1,F=x-s*w/2;for(const a of[-2.3,2.3])k.box(5,.8,1.2,ink,x,.4,z+a);k.box(w,w,w+.8,'#5b6b8c',x,y,z);k.box(.2,w-.8,w,'#7d8fb3',F-s*.08,y,z);
      cyl(2.6,2.6,.5,'#c7d2e6',F-s*.3,y,z,{rz:Math.PI/2},26);k.add(new TorusGeometry(2.5,.2,6,28).rotateY(Math.PI/2),gold,F-s*.55,y,z);for(let a=0;a<3;a++)k.box(.24,3.4,.3,gold,F-s*.75,y,z,{rx:a*Math.PI/3});cyl(.55,.55,.5,deep,F-s*.8,y,z,{rz:Math.PI/2},14);for(let a=0;a<8;a++)k.add(new SphereGeometry(.17,6,5),ink,F-s*.58,y+Math.cos(a*.785)*2,z+Math.sin(a*.785)*2);
      [[0,-1.9],[0,0],[0,1.9],[1,-.95],[1,.95],[2,0]].forEach(([n,b])=>k.box(3.2,.9,1.7,n%2?'#ffd95a':gold,x,y+w/2+.46+n*.94,z+b))}
    else{/* an answer sheet on a clipboard, with a pencil */
      const X=x+s*.5,F=X-s*.35;k.box(.6,11,8,'#b5733a',X,5.7,z).box(.2,10,7,'#fff',F,5.4,z).box(.5,1.2,3.2,'#8b98ab',F-s*.1,10.9,z);k.box(.1,.5,5.4,T.kerb,F-s*.12,9.3,z);
      for(let a=0;a<6;a++){const hit=Math.floor(rnd(0,4));for(let b=0;b<4;b++){const g=[X-s*.5,8-a*1.24,z+s*(b*1.25-1.1)];cyl(.44,.44,.12,ink,...g,{rz:Math.PI/2},14);if(b!==hit)cyl(.31,.31,.16,'#fff',...g,{rz:Math.PI/2},14)}k.box(.1,.3,.7,'#9aa4c0',F-s*.12,8-a*1.24,z-s*2.6)}
      const p={rx:s*.16},c=gold,Z=z+s*4.7;cyl(.7,.7,8,c,X-s*1.5,5.9,Z,p,6);k.add(new ConeGeometry(.7,1.7,6),'#ffe2b8',X-s*1.5,1.05,Z-s*.78,{rx:Math.PI+s*.16});cyl(.73,.73,.7,'#dfe4ee',X-s*1.5,10.2,Z+s*.7,p,10);cyl(.7,.7,.9,'#ff8fa3',X-s*1.5,10.95,Z+s*.82,p,10)}
    /* behind: office towers with bright windows */
    const h=rnd(13,27),X=s*(34+rnd(0,4)),c=pick(T.house);k.box(9,h,8.6,c,X,h/2,z).box(9.7,.8,9.3,'#fff',X,h,z);
    for(let y=2.6;y<h-1;y+=2.7){lit.add(new PlaneGeometry(7.4,1.3).rotateY(-s*Math.PI/2),pick(T.win),X-s*4.55,y,z);lit.add(new PlaneGeometry(7.6,1.3),pick(T.win),X,y,z+4.35)}
    if(i%2)rupee(lit,'#ffd84a',X-s*3.4,h+2.6,z,1.7)},
  /* SPORTS: the road runs through a full stadium, past giant balls, stumps, goals, hoops, cups and floodlights */
  stadium(k,lit,s,z,i,T,v){const x=s*18.5,t=(i+(s>0?3:0)+v*2)%6,post='#f4f7fb';
    const cyl=(a,b,h,c,x,y,z,o)=>k.add(new CylinderGeometry(a,b,h,12),c,x,y,z,o),ball=(q,c,x,y,z)=>k.add(new SphereGeometry(q,18,12),c,x,y,z);
    const stand=(w,h,c)=>{cyl(w,w+.35,h,c,x,h/2,z);cyl(w+.12,w+.12,.3,'#fff',x,h,z)};
    /* a patch on a ball, turned a from the top and b around */
    const patch=(q,a,b,r,c,y)=>{const g=new SphereGeometry(q*1.012,10,3,0,Math.PI*2,0,r);g.rotateZ(-a);g.rotateY(b);k.add(g,c,x,y,z)};
    if(t===0){/* a football on a stand */
      stand(2.5,1.5,T.kerb);const q=3.7,y=5;ball(q,'#fff',x,y,z);patch(q,0,0,.36,'#1b1d27',y);patch(q,Math.PI,0,.36,'#1b1d27',y);for(let a=0;a<5;a++){patch(q,1.107,a*1.2566+.3,.36,'#1b1d27',y);patch(q,2.034,a*1.2566+.93,.36,'#1b1d27',y)}}
    else if(t===1){/* stumps, a bat and a ball */
      const X=x-s*.6;k.box(5,.5,9.4,'#d9b877',X,.25,z);for(const b of[-1.7,0,1.7]){cyl(.42,.42,9,'#f3c877',X,4.9,z+b);k.add(new SphereGeometry(.42,10,6),'#f3c877',X,9.4,z+b)}
      for(const b of[-.86,.86])k.box(.5,.42,1.5,'#d8432f',X,9.75,z+b);
      k.box(.7,6.4,1.9,'#e9bd7a',X-s*1.5,3.9,z+3.1,{rx:.2});cyl(.3,.3,3.2,'#2456c9',X-s*1.5,8.55,z+4.05,{rx:.2});
      ball(1.15,'#c91f2d',X-s*1.9,1.4,z-2.7);k.add(new TorusGeometry(1.16,.1,5,20).rotateY(Math.PI/2),'#fff',X-s*1.9,1.4,z-2.7)}
    else if(t===2){/* a goal with a net, facing the road */
      const w=9.4,h=5.2,X=x-s*2.4,D=s*3.4;for(const b of[-1,1]){cyl(.24,.24,h,'#fff',X,h/2,z+b*w/2);cyl(.13,.13,h,post,X+D,h/2,z+b*w/2);k.box(3.4,.2,.2,post,X+D/2,h,z+b*w/2)}
      k.box(.46,.46,w+.4,'#fff',X,h,z).box(.2,.2,w,post,X+D,h,z);for(let a=1;a<10;a++)k.box(.07,h,.07,post,X+D,h/2,z-w/2+a*w/10);for(let a=1;a<6;a++)k.box(.07,.07,w,post,X+D,a*h/6,z);
      ball(1,'#fff',X-s*.8,1,z+1.6);k.box(10,.05,13,'#4fbf4c',x,.02,z)}
    else if(t===3){/* a gold cup on a stand */
      stand(2.4,2.2,'#2c3350');const y=2.3;cyl(1.5,1.9,.8,'#ffe169',x,y+.4,z);cyl(.4,.8,2,'#ffd040',x,y+1.8,z);const g=new SphereGeometry(2.6,18,9,0,Math.PI*2,Math.PI/2,Math.PI/2);g.scale(1,1.35,1);k.add(g,'#ffe169',x,y+6.1,z);cyl(2.7,2.6,1.3,'#ffe169',x,y+6.7,z);cyl(2.4,2.4,.1,'#d99a10',x,y+7.38,z);
      for(const e of[-1,1])k.add(new TorusGeometry(1.25,.28,7,16).rotateY(Math.PI/2),'#ffd040',x,y+5.5,z+e*3);lit.box(.1,.9,.9,'#fff',x-s*2.75,y+6.6,z,{rx:.78})}
    else if(t===4){/* a basketball hoop */
      const X=x+s*.6;cyl(.42,.5,10,'#2c3350',X+s*1.6,5,z);k.box(2.2,.5,.5,'#2c3350',X+s*.6,9,z).box(.35,4.6,7,'#fff',X-s*.5,9.6,z).box(.1,.22,3,'#ff5a2b',X-s*.72,10.2,z).box(.1,.22,3,'#ff5a2b',X-s*.72,8.2,z);for(const b of[-1.4,1.4])k.box(.1,2.2,.22,'#ff5a2b',X-s*.72,9.2,z+b);
      const R=X-s*2.3;k.add(new TorusGeometry(1.5,.16,7,20).rotateX(Math.PI/2),'#ff5a2b',R,8,z);for(let a=0;a<9;a++){const w=a/9*Math.PI*2;k.box(.09,2.1,.09,'#fff',R+Math.cos(w)*1.25,6.95,z+Math.sin(w)*1.25,{rz:Math.cos(w)*-.2,rx:Math.sin(w)*.2})}
      const q=2;ball(q,'#f07a24',X-s*2.4,q,z+2.9);for(const o of[{},{ry:Math.PI/2},{rx:Math.PI/2}])k.add(new TorusGeometry(q+.01,.07,5,26),'#33231c',X-s*2.4,q,z+2.9,o)}
    else if(v%2){/* a shuttlecock */
      stand(2.2,1.3,'#7a3ff2');k.add(new SphereGeometry(1.5,16,8),'#fff',x,2.8,z);cyl(1.54,1.54,.5,'#e63946',x,3.3,z);k.add(new CylinderGeometry(3.2,1.35,5.6,14,1,true),'#fff',x,6.3,z);k.add(new CylinderGeometry(3.1,1.25,5.6,14,1,true).scale(-1,1,1),'#dfe9f2',x,6.3,z);for(let a=0;a<14;a++){const w=a/14*Math.PI*2,g=new ConeGeometry(.72,1.5,4);g.scale(1,1,.2);g.translate(0,.7,3.15);g.rotateY(w);k.add(g,'#fff',x,9.1,z)}
      for(const [r,y] of[[1.98,5],[2.55,6.7]])k.add(new TorusGeometry(r,.12,5,22).rotateX(Math.PI/2),'#58c1ff',x,y,z)}
    else{/* a tennis racket and ball */
      const y=8.6,g=new TorusGeometry(3,.34,8,28);g.scale(1,1.22,1);g.rotateY(Math.PI/2);k.add(g,'#e6336b',x,y,z);for(let a=-3;a<4;a++){k.box(.07,6.6*Math.sqrt(1-(a/4)**2),.07,'#fff',x,y,z+a*.74).box(.07,.07,5.6*Math.sqrt(1-(a/4)**2),'#fff',x,y+a*.92,z)}
      cyl(.42,.42,4.8,'#2c3350',x,2.6,z);ball(1.6,'#d8f23c',x-s*2.6,1.6,z+2.6);k.add(new TorusGeometry(1.6,.09,5,24),'#fff',x-s*2.6,1.6,z+2.6,{ry:.9,rx:.5})}
    /* behind: two banks of seats with the crowd, all the way along, and a roof */
    const D=L/4,X=s*29;k.box(.5,2,D,T.board[(i+v)%T.board.length],X-s*1.4,1,z);for(let a=0;a<4;a++)k.box(1,.34,1.9,'#fff',X-s*1.68,1.1,z+(a-1.5)*2.9);
    for(let n=0;n<7;n++){const up=n>3?2.6:0,y=2.2+n*1.35+up,q=X+s*n*1.7;k.box(1.8,y,D,n%2?'#dfe6ee':'#cfd8e3',q,y/2,z);
      for(let a=0;a<9;a++)if(rnd()>.12){const b=z+(a-4)*D/9+rnd(-.2,.2);k.box(.75,1,.9,pick(T.crowd),q-s*.2,y+.5,b);k.box(.5,.5,.5,pick(['#f0c39a','#c98d62','#8f5a3b']),q-s*.2,y+1.25,b)}}
    k.box(.6,2.6,D,T.kerb,X+s*5.9,8.2,z);k.box(13,.6,D,'#fff',X+s*8.6,18.4,z,{rz:s*.1});k.box(1,18,1,post,X+s*13.6,9,z+D/2);
    if(i===(s>0?1:3)){/* floodlights */
      const F=s*26.6;cyl(.35,.6,25,'#8b98ab',F,12.5,z+5.4);k.box(1,5,7,'#59677c',F,26,z+5.4);for(let a=0;a<4;a++)for(let b=0;b<3;b++)lit.add(new SphereGeometry(.62,8,6),'#fffbe0',F-s*.5,24.4+b*1.6,z+5.4+(a-1.5)*1.65);for(let a=0;a<4;a++)for(let b=0;b<3;b++)lit.add(new SphereGeometry(.6,8,6),'#fffbe0',F-s*.2+(a>1?.3:-.3),24.4+b*1.6,z+9)}
  },
  /* LLM: the top court at night, with a great dome, giant gavels, scales, a scroll and a statue of justice */
  supreme(k,lit,s,z,i,T,v){const x=s*18.8,t=(i+(s>0?2:0)+v*3)%5,st=T.house[0],gold='#ffc93c',wood='#b5652b';
    const cyl=(a,b,h,c,x,y,z,o,n=14)=>k.add(new CylinderGeometry(a,b,h,n),c,x,y,z,o),step=(w,h,y)=>k.box(w,h,w,'#fff6e6',x,y,z);
    const pan=(X,y,Z,q)=>{for(const a of[0,2.09,4.19]){const g=new CylinderGeometry(.05,.05,2.5,5);g.translate(0,-1.25,0);g.rotateX(Math.atan2(q*.92,2.4)*1);g.rotateY(a);k.add(g,gold,X,y,Z)}const g=new SphereGeometry(q,16,6,0,Math.PI*2,Math.PI/2,Math.PI/2);g.scale(1,.55,1);k.add(g,gold,X,y-2.35,Z);cyl(q*1.03,q*1.03,.16,'#fff0b0',X,y-2.35,Z)};
    if(t===0){/* the court: steps, a row of columns, two wings and the dome */
      const X=x+s*1.6;k.box(9.5,.5,12.6,'#fff6e6',X,.25,z).box(8.6,.5,12,st,X,.75,z).box(6.4,5.6,10.4,T.house[1],X+s*.8,3.8,z).box(8.4,.9,11.8,'#fff6e6',X,7,z);
      for(let a=0;a<6;a++)cyl(.42,.5,5.6,'#fff',X-s*3.5,3.8,z+(a-2.5)*2.1);for(let a=0;a<3;a++)cyl(.42,.5,5.6,'#fff',X+(a-1)*2.5,3.8,z+5.5);
      for(let a=0;a<5;a++)lit.add(new PlaneGeometry(1.2,3.6).rotateY(-s*Math.PI/2),pick(T.win),X-s*2.46,3.6,z+(a-2)*2.1);for(let a=0;a<3;a++)lit.add(new PlaneGeometry(1.2,3.4),pick(T.win),X+(a-1)*2+s*.8,3.6,z+5.24);
      cyl(3.5,3.7,2.2,st,X,8.5,z,{},20);for(let a=0;a<14;a++){const w=a/14*Math.PI*2;lit.box(.5,1.2,.5,pick(T.win),X+Math.cos(w)*3.4,8.6,z+Math.sin(w)*3.4,{ry:-w})}
      cyl(3.9,3.9,.4,'#fff6e6',X,9.8,z,{},20);const g=new SphereGeometry(3.7,20,10,0,Math.PI*2,0,Math.PI/2);g.scale(1,1.12,1);k.add(g,T.dome,X,9.9,z);cyl(.5,.7,1.1,'#fff6e6',X,14.3,z);k.add(new ConeGeometry(.3,2.2,8),gold,X,15.8,z)}
    else if(t===1){/* a gavel on its block */
      cyl(3.3,3.6,1,'#7a3f1c',x,.5,z,{},22);cyl(3,3.1,.5,wood,x,1.25,z,{},22);const r={rx:Math.PI/2-.18},Y=4.1;
      cyl(1.95,1.95,4.4,wood,x,Y,z,r,20);for(const e of[-1,1]){cyl(2.35,2.35,.95,'#8d4a20',x,Y-e*.44,z+e*2.55,r,20);cyl(2.05,2.05,.5,gold,x,Y-e*.29,z+e*1.75,r,20)}
      cyl(.42,.5,7.6,wood,x+s*3.6,Y+3,z,{rz:-s*.9});k.add(new SphereGeometry(.72,12,8),gold,x+s*6.6,Y+5.35,z)}
    else if(t===2){/* the scales of justice */
      step(4.6,.7,.35);step(3.4,.7,1.05);cyl(.9,1.5,1,gold,x,1.9,z);cyl(.32,.46,8.4,gold,x,6.2,z);k.add(new SphereGeometry(.8,14,10),'#fff0b0',x,10.6,z);
      const q=.1;k.box(.36,.42,8.6,gold,x,9.9,z,{rx:q});for(const e of[-1,1]){k.add(new SphereGeometry(.4,10,8),'#fff0b0',x,9.9-e*q*4.2,z+e*4.2);pan(x,9.8-e*q*4.2,z+e*4.2,1.75)}}
    else if(t===3){/* a scroll with a seal */
      const X=x-s*.5,Y=6.2;step(4,.6,.3);k.box(.45,8.6,6.4,'#fff1cf',X,Y,z);for(const e of[-1,1]){cyl(.75,.75,7,'#ffe2a6',X,Y+e*4.4,z,{rx:Math.PI/2});for(const b of[-1,1]){cyl(.45,.45,1,wood,X,Y+e*4.4,z+b*3.9,{rx:Math.PI/2});k.add(new SphereGeometry(.6,10,8),gold,X,Y+e*4.4,z+b*4.5)}}
      k.box(.1,.55,3.6,'#5a2fae',X-s*.25,Y+2.8,z);for(let a=0;a<5;a++)k.box(.1,.26,a===4?2.6:4.8,'#7b6a8f',X-s*.25,Y+1.6-a*.8,z-(a===4?1.1:0));
      cyl(.95,.95,.3,'#d3263d',X-s*.35,Y-2.7,z+1.7,{rz:Math.PI/2},16);k.box(.12,1.6,.5,'#d3263d',X-s*.27,Y-3.9,z+1.4).box(.12,1.6,.5,'#b01c31',X-s*.27,Y-3.9,z+2)}
    else{/* a statue of justice, with a sword and scales */
      step(5,.8,.4);step(3.8,2.4,2);lit.box(.1,.7,2.4,'#ffe9a8',x-s*1.92,2.1,z);const c='#f4efff',y=3.2;cyl(.75,1.6,4.6,c,x,y+2.3,z);cyl(1,.72,1.9,c,x,y+5.4,z);k.add(new SphereGeometry(.98,12,6,0,Math.PI*2,0,Math.PI/2),c,x,y+6.3,z);
      k.add(new SphereGeometry(.72,14,12),c,x,y+7.6,z);k.add(new CylinderGeometry(.745,.745,.3,16),'#5a2fae',x,y+7.7,z);cyl(.62,.76,.4,gold,x,y+8.25,z);
      cyl(.26,.3,3,c,x,y+6.4,z+2,{rx:1.25});cyl(.05,.05,.01,c,x,0,z);k.box(.2,.2,3.4,gold,x,y+7,z+3.4);for(const e of[-1,1]){k.box(.06,1.6,.06,gold,x,y+6.2,z+3.4+e*1.6);const g=new SphereGeometry(.75,12,5,0,Math.PI*2,Math.PI/2,Math.PI/2);g.scale(1,.6,1);k.add(g,gold,x,y+5.4,z+3.4+e*1.6)}
      cyl(.26,.3,2.4,c,x,y+5.3,z-1.7,{rx:-.95});k.box(.22,5.4,.5,'#e9f2ff',x,y+2.2,z-2.7).box(.34,.3,1.7,gold,x,y+4.8,z-2.7).box(.3,1,.32,wood,x,y+5.4,z-2.7)}
    /* a low hedge and lamps by the walk, and lit halls behind */
    k.box(1.2,1,8.6,pick(T.tree),s*12.7,.5,z);k.add(new SphereGeometry(.42,10,8),'#fff',s*12.7,1.35,z+4.9);lit.add(new SphereGeometry(.5,10,8),'#fff2b8',s*12.7,1.5,z-4.9);
    const h=rnd(10,20),w=9,X=s*(33+rnd(0,4));k.box(w,h,9,pick(T.house),X,h/2,z).box(w+1,.8,10,'#fff6e6',X,h,z);windows(lit,s,X,z,w,h,T,.25);if(i%2===(s>0?1:0))dome(k,3.6,T.dome,X,h+.4,z);else gable(k,w+1,2.4,10,T.roof,X,h+.4,z)},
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
    const w=rnd(12,18),h=rnd(8,17),x=s*(46+rnd(0,8));k.add(new CylinderGeometry(w*.55,w*.8,h,7),pick(T.hill),x,h/2,z).add(new CylinderGeometry(w*.57,w*.57,1.4,7),d,x,h*.86,z)},
  /* FMM: a stock exchange street, with towers, price candles, coins and a bull */
  market(k,lit,s,z,i,T,v){const x=s*18.5,odd=(i+(s>0?1:0))%2,ox='#c98a1b';
    if(odd){const w=rnd(7,8.6),h=rnd(13,24),c=pick(T.house);k.box(w,h,w,c,x,h/2,z).box(w+.7,.8,w+.7,T.roof,x,h,z).box(w*.55,2,w*.55,c,x,h+1.2,z);k.add(new ConeGeometry(w*.3,3.2,4),T.roof,x,h+3.7,z,{ry:.78});
      for(let y=5.4;y<h-1;y+=2.3)for(let a=-1;a<2;a++){lit.add(new PlaneGeometry(1.5,1.3).rotateY(-s*Math.PI/2),pick(T.win),x-s*(w/2+.04),y,z+a*2.2);lit.add(new PlaneGeometry(1.5,1.3),pick(T.win),x+a*2.2,y,z+w/2+.04)}
      /* the price board over the door */
      k.box(.5,2.3,w+.5,'#0d1f2a',x-s*(w/2+.2),2.9,z);for(let a=0;a<7;a++){const up=rnd()>.35;lit.add(new PlaneGeometry(.5,rnd(.5,1.5)).rotateY(-s*Math.PI/2),up?'#3cf08a':'#ff5a52',x-s*(w/2+.48),2.9+rnd(-.25,.25),z+(a-3)*w/7.6)}}
    else if(i===(s>0?1:2)&&v!==1){
      /* the bull on its stand, looking at the road */
      const X=s*16.4,y=1.7,b=(w,h,d,a,e,f,r=0)=>k.box(d,h,w,ox,X-s*f,y+e,z+a,{rz:s*r});k.box(8.4,1.5,5.4,'#f3ead6',X,.75,z).box(8.9,.4,5.9,'#8a3f2a',X,1.5,z);
      b(2.1,2.1,4.4,0,2.5,0);b(2.5,2.3,1.9,0,2.9,1.5);for(const a of[-.75,.75])for(const e of[-1.6,1.8])b(.6,1.7,.7,a,.8,e);b(1.3,1.35,1.5,0,3.1,3,.35);b(.9,.7,.6,0,2.6,3.8);
      for(const a of[-1,1]){k.add(new ConeGeometry(.3,1.9,6),'#fff6dd',X-s*3,y+4.5,z+a*1.05,{rx:a*.5});k.box(.1,.26,.26,'#15151c',X-s*3.8,y+3.35,z+a*.42)}b(.22,1.9,.22,0,3,-2.5,-.6)}
    else{/* four price candles, each higher than the last, and a pile of coins */
      for(let a=0;a<4;a++){const h=rnd(3,5),y=1.4+a*1.7,zz=z+4-a*2.7,c=a===1?'#ff5a52':'#22c878';k.box(1.7,h,1.7,c,x+s*.4,y+h/2,zz).box(.26,h+3.4,.26,'#fff',x+s*.4,y+h/2,zz)}
      for(const [a,b,n] of[[-3.6,-1.5,3],[-3.4,1.2,5],[-2,3.6,2]])for(let q=0;q<n;q++)k.add(new CylinderGeometry(1,1,.42,14),q%2?'#ffd23f':'#f2b01e',x+s*a,.24+q*.44,z+b)}
    const h2=rnd(20,38),w2=rnd(8,10),x2=s*(33+rnd(0,5));k.box(w2,h2,8,pick(T.house),x2,h2/2,z).box(w2*.6,3,5,pick(T.house),x2,h2+1.5,z);for(let y=6;y<h2-1;y+=4)lit.add(new PlaneGeometry(w2*.8,.8),pick(T.win),x2,y,z+4.05)}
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
  english:{scene:'library',sky:['#1f4e9e','#7d86dc','#ffd9c7'],fog:'#e8cfd9',ground:['#8fc4a4','#86bb9b'],road:'#4d4a63',kerb:'#ff5a5f',walk:'#ffeeda',house:['#e2474f','#2c7fb8','#f2a33a','#2fa183','#7a57c2','#f07f8e'],roof:'#7d2f43',win:NIGHT,tree:['#ff9b54','#f4b942','#e9724c']},
  llm:{scene:'supreme',plant:'cypress',sky:['#1b1159','#5a3bb8','#f0a7d8'],fog:'#b48ae0',ground:['#4f8f7c','#488674'],road:'#3f3a5c',kerb:'#ffc93c',walk:'#d9cbf5',house:['#e9dcff','#cbb6f2','#b79be8','#dcc8f7'],roof:'#6a3fc0',win:NIGHT,dome:'#7b4fe0',tree:['#2f9e7a','#278a6a','#45b48f']},
  ssc:{scene:'bank',sky:['#3b4fd0','#8fa8ff','#ffe3f2'],fog:'#dcd6fb',ground:['#6fcf8e','#66c585'],road:'#474a63',kerb:'#d63fb0',walk:'#fdf1fb',house:['#8a5cf0','#ff7ac0','#3f8df5','#22b8a5','#ff9d5c'],roof:'#d63fb0',win:['#fff3b8','#ffffff','#ffe27a'],tree:['#2fae72','#279a63','#ff9bd2','#55c98c']},
  sports:{scene:'stadium',plant:'lolly',sky:['#1478e0','#5cbcf5','#eafbe0'],fog:'#cdeee0',ground:['#48b649','#3fa942'],road:'#4a4f5c',kerb:'#ff7a1f',walk:'#f2f6ec',house:['#ff7a1f','#ffffff'],roof:'#ff7a1f',win:DAY,tree:['#ff7a1f','#ffcf33','#ffffff'],board:['#ff7a1f','#1c6fe0','#e6336b','#12a150'],crowd:['#ff7a1f','#1c6fe0','#ffcf33','#ffffff','#e63946','#12a150','#ff9f4a','#4fb3ff']},
  science:{scene:'lab',sky:['#1668c7','#4cc9e0','#e2fff2'],fog:'#c8f3ea',ground:['#7fdcb4','#75d3aa'],road:'#46506a',kerb:'#12b5a6',walk:'#eefcf8',house:['#ff5fa2','#28c3e8','#ffb42e','#7b61ff','#3ccf6e'],roof:'#fff',win:['#c9f6ff','#fff','#9fe8ff'],tree:['#25b28a','#1fa07b','#55cfa4']},
  upsc:{scene:'avenue',sky:['#1f8fc9','#7fd0dc','#eefbe4'],fog:'#d8f2dc',ground:['#63bf6f','#5ab566'],road:'#4c5563',kerb:'#ff8a1f',walk:'#eee3c8',house:['#f0d3a4','#d9ac74','#f7e4c4'],roof:'#c98d56',win:['#8a5b36','#a46f43'],dome:'#e9efe9',tree:['#2f9e55','#24894a','#49b368'],hill:['#58b877','#6cc588','#4aa96a']},
  csat:{scene:'mountain',plant:'pine',sky:['#0f8f96','#6fd3cf','#eafcf2'],fog:'#c9f1ea',ground:['#5fbf9d','#57b594'],road:'#46545f',kerb:'#ff7a2f',walk:'#dff3e8',house:['#b9794d'],roof:'#8a3f2a',win:['#ffe27a','#fff0b0'],tree:['#1f7f6a','#1a705e','#2f957c'],hill:['#5f9aa8','#4f8a9a','#74abb5'],pole:'#5a4637'},
  geo:{scene:'beach',plant:'palm',sky:['#1583d8','#5cc4f2','#fff1d0'],fog:'#d6f1f5',ground:['#f3dca4','#eed596'],road:'#5a6070',kerb:'#ff6b3d',walk:'#fdf0cf',house:['#ff7d5c','#ffd05c','#4fc3c9','#ff9ec0'],roof:'#b98349',win:DAY,tree:['#2fa866','#259257','#4fc07a'],hill:['#4fb37a','#64c188','#3f9f6c'],sea:['#25b4d8','#2bbce0']},
  hstry:{scene:'fort',plant:'cactus',sky:['#c8452f','#ff9456','#ffe0a8'],fog:'#ffcb96',ground:['#e8a968','#e2a160'],road:'#5e4c55',kerb:'#8f2f1d',walk:'#f8d9a6',house:['#c9603f','#a94a30'],roof:'#7c3323',win:['#5e2418','#ffd98a'],dome:'#fff3dc',tree:['#5d9a55','#4d8a4a'],hill:['#d07a4c','#c06a42','#dd8f5c']},
  fmm:{scene:'market',sky:['#0b4a5e','#3fae9c','#ffe39a'],fog:'#d9dfa6',ground:['#4fb08a','#48a681'],road:'#3f4b57',kerb:'#e0a81c',walk:'#f4e8c6',house:['#14586b','#1b6d74','#0f4660','#2a8580'],roof:'#f0b62c',win:['#ffe9a0','#ffd45e','#fff6d6','#9ff0da'],tree:['#2f9e63','#248a55','#59bd7c']}};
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
  const shade=bend(new MeshBasicMaterial({map:new CanvasTexture(sh),transparent:true,depthWrite:false})),shG=new PlaneGeometry(3.6,6).rotateX(-Math.PI/2),models={};
  const model=(id,seat)=>{const k=id||'classic'+seat%8;return models[k]??=buildCar(id,COL[seat%8])};
  /* turbo: the flames, the glow on the road and the light that the tyres leave, all in the colours of the player's car (style.js) */
  const fire=(c,op)=>bend(new MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:AdditiveBlending,depthWrite:false})),cone=new ConeGeometry(.42,2.6,9,1,true).rotateX(Math.PI/2).translate(0,0,1.3);
  const jets=new Group(),flames=[],fires=[fire('#fff',.62),fire('#fff',.75),fire('#fff',.9)];fires[0].blending=fires[1].blending=NormalBlending; /* so that the colours stay strong on a light road */
  for(let n=0;n<4;n++)[1.25,.85,.42].forEach((q,i)=>{const e=new Mesh(cone,fires[i]);e.q=q;e.n=n;e.frustumCulled=false;jets.add(e);flames.push(e)});
  const under=new Group();under.visible=false;let dressed=null;
  const blaze=new Mesh(new PlaneGeometry(5,9).rotateX(-Math.PI/2),bend(new MeshBasicMaterial({map:(()=>{const e=document.createElement('canvas');e.width=e.height=64;const g=e.getContext('2d'),q=g.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,64,64);return new CanvasTexture(e)})(),transparent:true,blending:AdditiveBlending,depthWrite:false})));blaze.position.set(0,.06,3.4);blaze.frustumCulled=false;under.add(blaze);jets.visible=false;
  const fade=(()=>{const e=document.createElement('canvas');e.width=16;e.height=64;const g=e.getContext('2d'),q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#fff');q.addColorStop(.25,'#aaa');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,16,64);return new CanvasTexture(e)})();
  const trails=[-.82,.82].map(x=>{const e=new Mesh(new PlaneGeometry(.34,1,1,8).rotateX(-Math.PI/2).translate(0,0,.5),bend(new MeshBasicMaterial({map:fade,transparent:true,blending:AdditiveBlending,depthWrite:false})));e.position.set(x,.05,1.2);e.frustumCulled=false;under.add(e);return e});
  /* what flies out of the cars */
  const fly=bits(sc,bend(new MeshBasicMaterial()));
  const spray=(c,n,ring)=>{if(o.calm||c.gone)return;const p=c.m.position,k=c.m.scale.x;fly.add(c.st,n,p.x+c.body.position.x*k,p.y+c.body.position.y*k+(ring?.5:c.b.jet[1]),p.z+(ring?0:c.b.jet[0]*k),ring)};
  /* a ring of light on the road when a car lands */
  const wave=new Mesh(new TorusGeometry(1,.09,4,36).rotateX(Math.PI/2).scale(1,.2,1),fire('#fff',.9));wave.frustumCulled=false;wave.visible=false;sc.add(wave);let waveT=1;
  const land1=c=>{wave.position.set(c.m.position.x,.1,c.m.position.z);wave.material.color.set(c.st.hit||c.st.fire[1]);waveT=0;spray(c,12,true)};
  /* the show-off move of a car, with more of it for a win */
  const act=(c,times=1)=>{if(o.calm||!c||c.move)return;c.move={k:c.st.move,t:0,times,hit:0,out:0}};
  function perform(c,dt){const a=c.move;if(!a)return;const v0=MOVES[a.k];a.t+=dt;const u=a.t/v0.d;
    if(u>=1){pose(c.body,null);if(--a.times>0){a.t=0;a.hit=0}else c.move=null;return}
    pose(c.body,a.k,u);a.out+=dt*(v0.n||0);const n=Math.floor(a.out);if(n){a.out-=n;spray(c,n,v0.ring)}
    if(v0.hits&&u>=v0.hits[a.hit]){a.hit++;land1(c)}}
  let turbo=0,hot=false,heat=0,puffs=0;
  const cars=new Map();let menu=false,base=17.5,quarter=0,done=false,v=0,want=0,boost=0,dist=0,t0=0,on=true,mode='home',W=0,H=0,first=true,slow=0,frames=0,turn=0;
  const LX=[-1.5,1.5,-4.5,4.5];
  /* one metre of the race is always the same length of road, so the gaps on the screen are the real gaps */
  const M=1.45,NEAR=20;let high=9,tilt=0,eye=0,meS=0,shift=0,wantShift=0,back=0,floor=0;
  function size(){const p=canvas.parentElement,w=p.clientWidth,h=p.clientHeight;if(!w||!h||(w===W&&h===H))return;W=w;H=h;r.setPixelRatio(dpr);r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.75?62:w/h<1.3?52:w/h<1.9?44:38;look()}
  function look(){const s=o.side&&W>900?o.side:0;const tall=W/H<.8;base=tall?22:17.5;high=tall?11.5:9.2;cam.position.set(0,high,base);cam.lookAt(0,1.4,-9);tilt=cam.rotation.x;if(o.centre)cam.clearViewOffset();else if(W>900)cam.setViewOffset(W,H,-W*.2,H*(o.home?0:.05),W,H);else if(o.home)cam.setViewOffset(W,H,0,H*(H<620?.2:.13),W,H);else cam.clearViewOffset();cam.updateProjectionMatrix()}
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
      perform(c,dt);const k=Math.min(1,dt*3);c.s+=(c.d-c.s)*(first?1:k);c.o+=(c.to-c.o)*(first?1:k);c.z=(eye-c.s)*M+c.o;c.x+=(c.tx-c.x)*(first?1:k);
      const m=c.m;m.position.set(c.x+Math.sin(t*.0011+c.i*2)*.12,(v>1?Math.abs(Math.sin(t*.02+c.i))*.03:0)+(c.b.y?c.b.y+Math.sin(t*.003+c.i)*.07:0),c.z);m.rotation.y=-turn*.05+(c.x-c.tx)*.05;m.rotation.z=(c.tx-c.x)*.03;
      const big=1+Math.min(.4,shift*.03);m.scale.setScalar(big);P.set(c.x,(c.b.h+(c.body.userData.up||0))*big,c.z);const d=Math.max(0,-P.z);P.x+=U.value.x*d*d;P.y+=U.value.y*d*d;P.project(cam);
      c.lx=(P.x+1)/2*W;c.ly=Math.max(o.home&&W<=900?158:mode==='race'?W>900?88:78:26,(1-P.y)/2*H);
      /* the whole car has dropped out of the picture: its name waits at the lower edge */
      const g=c.z>cam.position.z-4||(1-P.y)/2*H>floor-2;if(g!==c.gone){c.gone=g;c.e.classList.toggle('gone',g);c.w=0}});
    /* name tags: kept on the screen, and lifted when they would cover each other */
    turbo=Math.max(0,turbo-dt);heat+=((turbo>0?1.35:hot?.5:0)-heat)*Math.min(1,dt*7);jets.visible=heat>.04;
    if(jets.visible){const c=[...cars.values()].find(c=>c.me);if(c){const st=c.st,[jz,jy,jq0=1]=c.b.jet,at=st.at||[-.55,.55],jq=jq0*(st.big||1);
      if(jets.parent!==c.body){c.body.add(jets);c.m.add(under)}
      if(dressed!==st){dressed=st;st.fire.forEach((x,i)=>fires[i].color.set(x));blaze.material.color.set(st.fire[1]);trails[0].material.color.set(st.trail);trails[1].material.color.set(st.trail2||st.trail)}
      flames.forEach((e,i)=>{e.visible=e.n<at.length;if(!e.visible)return;e.position.set(at[e.n],jy,jz);const f=o.calm?1:.82+.3*Math.abs(Math.sin(t*.031+i*1.7))+.12*Math.sin(t*.083+i);e.scale.set(e.q*jq*(.7+heat*.45),e.q*jq*(.7+heat*.45),e.q*heat*f*1.5)});
      under.position.y=-c.b.y;blaze.material.opacity=Math.min(1,heat*.42);const w=Math.max(0,heat-.45);trails.forEach(e=>{e.visible=w>.02;e.scale.z=.01+w*13;e.material.opacity=Math.min(.95,w*1.3)});
      if(turbo>0){puffs+=dt*30;const n=Math.floor(puffs);if(n){puffs-=n;spray(c,n)}}}else jets.visible=false}
    under.visible=jets.visible;fly.step(dt,dz);if(waveT<1){waveT+=dt*1.8;wave.visible=waveT<1;wave.scale.setScalar(1+waveT*4.5);wave.material.opacity=.9*(1-waveT);wave.position.z+=dz*.1}
    const all=[...cars.values()],put=[],tags=all.filter(c=>!c.gone).sort((a,b)=>b.ly-a.ly||a.lx-b.lx);
    const lost=all.filter(c=>c.gone).sort((a,b)=>b.d-a.d);let lx=8,ly=floor-4;lost.forEach(c=>{c.w=c.w||c.e.offsetWidth;if(lx+c.w>W-8){lx=8;ly-=28}c.gx=lx+c.w/2;c.gy=ly;lx+=c.w+6});
    if(W>900&&lost.length){const wide=lx-14,x0=W*.7;lost.forEach(c=>c.gx+=x0-wide/2-8)}
    lost.forEach(c=>{put.push({x:c.gx,y:c.gy,w:c.w/2+3});c.dy=null;c.e.style.transform=`translate(${c.gx.toFixed(1)}px,${c.gy.toFixed(1)}px) translate(-50%,-100%)`;c.e.style.zIndex=300});
    tags.forEach(c=>{c.w=c.w||c.e.offsetWidth;const w=c.w/2+3,x=Math.max(w,Math.min(W-w,c.lx+(c.tx<0?-1:1)*w*Math.min(.75,shift*.06)));let y=c.ly;for(let q=0;q<4;q++){const hit=put.find(p=>Math.abs(p.x-x)<p.w+w-3&&Math.abs(p.y-y)<25);if(!hit)break;y=hit.y-26}put.push({x,y,w});c.dy=c.dy==null?y-c.ly:c.dy+((y-c.ly)-c.dy)*.15;c.e.style.transform=`translate(${x.toFixed(1)}px,${(c.ly+c.dy).toFixed(1)}px) translate(-50%,-100%)`;c.e.style.zIndex=100+Math.round(c.z)});
    if(end.visible)end.position.z=done?end.position.z+dz:Math.min(-(100-eye)*M-6,end.position.z+dz); /* the finish waits ahead until the player gets there */
    first=false;cam.position.x=Math.sin(t*.0004)*.25;rig(shift+boost*.03);r.render(sc,cam);requestAnimationFrame(frame)}
  
  const mine=()=>[...cars.values()].find(c=>c.me);
  const api={
    on(x){on=x},
    mode(m){mode=m;menu=m==='home'||m==='lobby';if(W)look();first=true;gate.visible=end.visible=false;quarter=0;done=false;turbo=0;hot=false;heat=0;fly.clear();cars.forEach(c=>{if(c.move){c.move=null;pose(c.body,null)}});want=m==='home'?26:0;if(m==='lobby')v=0},
    speed(s){want=mode==='race'?20+Math.min(3,s)*13:mode==='home'?26+s*12:0},
    burst(){boost=46;const c=mine();if(c)spray(c,9)},
    /* the player's car shows off */
    show(times){act(mine(),times)},
    turbo(){turbo=3.4;boost=100;const c=mine();if(c)spray(c,16)},
    hot(x){hot=x;if(!x)turbo=0},
    cars(list){
      const me=list.find(p=>p.me)||[...list].sort((a,b)=>b.d-a.d)[0];if(!me)return;
      const keys=new Set(list.map(p=>p.key));cars.forEach((c,k)=>{if(!keys.has(k)){sc.remove(c.m);c.e.remove();cars.delete(k)}});
      const used={};
      [...list].sort((a,b)=>b.d-a.d).forEach(p=>{
        const i=list.indexOf(p);let c=cars.get(p.key);
        if(!c){const m=new Group(),s=new Mesh(shG,shade);s.renderOrder=1;s.frustumCulled=false;m.add(s);const body=new Group();m.add(body);sc.add(m);
          const e=document.createElement('span');e.innerHTML='<i></i><b></b><em></em>';names.append(e);c={m,body,e,i,s:p.d,d:p.d,o:0,to:0,z:0,x:LX[i%4]};cars.set(p.key,c)}
        /* the car itself, and a new one when the player changes it */
        const b=model(p.car,p.c);if(c.b!==b){c.b=b;c.st=styleOf(p.car);c.body.children.slice().forEach(x=>x!==jets&&c.body.remove(x));c.m.children[0].position.y=.04-b.y;for(const [g,q] of[[b.paint,paint],[b.glow,glow]])if(g){const x=new Mesh(g,q);x.frustumCulled=false;c.body.add(x)}}
        /* other players' cars throw out their own bits when they move, and every car shows off at the finish */
        if(mode==='race'&&p.d>c.d){if(!p.me)spray(c,6);if(p.d>=100&&c.d<100)act(c,2)}
        const l=i%4;let z=(me.d-p.d)*M;if(used[l]!=null)z=Math.max(z,used[l]+4.6);used[l]=z;c.to=z-(me.d-p.d)*M;c.d=p.d;c.me=!!p.me;c.tx=LX[l];
        c.e.className=(p.me?'me':'')+(p.out?' stop':'')+(c.gone?' gone':'');c.e.firstChild.textContent=p.place;c.e.firstChild.className='m'+p.place;c.e.children[1].textContent=p.n;c.e.lastChild.textContent=p.d+' m';c.w=0});
      meS=me.d;back=0;cars.forEach(c=>{const g=(me.d-c.d)*M+c.to;if(g>0&&me.d-c.d<=NEAR)back=Math.max(back,g)});aim();
      if(mode==='race'){const q=Math.floor(me.d/25);if(q>quarter&&me.d<100){quarter=q;gate.visible=true;gate.position.z=-70}
        if(me.d>=88&&!end.visible){end.visible=true;end.position.z=-150}
        done=me.d>=100;if(me.out)want=0}
      first=first||list.every(p=>!p.d)}
  };
  look();requestAnimationFrame(frame);return api};
