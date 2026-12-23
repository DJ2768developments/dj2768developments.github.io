/* Every car of the site as a 3D model: the starter car and the ones players unlock (see "Garage" in README).
   buildCar(id, colour) returns {paint, glow, h, y, jet}: two geometries with coloured corners, the height of the roof
   for the name tag, how high it floats, and where its turbo flames start.
   The names, the rules and the order are in shared/garage.js. A car's front points to -z, one unit is about a metre,
   and it must stay within 4.5 long and 2.9 wide, so that cars never touch on the road. */
import {BufferGeometry,Float32BufferAttribute,BoxGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,TorusGeometry,LatheGeometry,ExtrudeGeometry,Shape,Group,Color,Vector2,Vector3,Matrix4} from 'three';
import {ROAD} from './roadcars.js';
import {ROAD2} from './roadcars2.js';

/* joins many coloured parts into one mesh, so that slow phones draw few things */
export class Kit{
  constructor(){this.p=[];this.n=[];this.c=[]}
  add(g,col,x=0,y=0,z=0,{rx=0,ry=0,rz=0,s=1}={}){
    g=g.index?g.toNonIndexed():g;const e=new Group();e.rotation.set(rx,ry,rz);const m=new Matrix4().makeRotationFromEuler(e.rotation);
    m.scale(new Vector3(s,s,s));m.setPosition(x,y,z);g.applyMatrix4(m);
    const a=g.attributes.position,b=g.attributes.normal,k=new Color(col);
    for(let i=0;i<a.count;i++){this.p.push(a.getX(i),a.getY(i),a.getZ(i));this.n.push(b.getX(i),b.getY(i),b.getZ(i));this.c.push(k.r,k.g,k.b)}return this}
  /* triangles with their own normals: [[three points], [three normals], colour] */
  tris(list){const k=new Color();for(const [p,n,c] of list){k.set(c);for(let i=0;i<3;i++){this.p.push(...p[i]);this.n.push(...n[i]);this.c.push(k.r,k.g,k.b)}}return this}
  box(w,h,d,c,x,y,z,o){return this.add(new BoxGeometry(w,h,d),c,x,y,z,o)}
  geo(){const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(this.p,3));g.setAttribute('normal',new Float32BufferAttribute(this.n,3));g.setAttribute('color',new Float32BufferAttribute(this.c,3));return g}
}
export const COL=['#f0222e','#2476f5','#1fb35f','#ff9500','#8f45ff','#00b5b0','#ff4f9a','#9aa1b4'];
const DARK='#1a1c26',TYRE='#14151c',RIM='#d9dee8',GLASS='#22384f',H=Math.PI/2;

/* a side view, pushed out to a width. Points are [forward, up] or [forward, up, curve point forward, curve point up] */
function slab(k,pts,w,c,b=.08,x=0){
  const s=new Shape();pts.forEach((p,i)=>i?p.length>2?s.quadraticCurveTo(p[2],p[3],p[0],p[1]):s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();
  const g=new ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:9});g.translate(0,0,-(w-2*b)/2);k.add(g,c,x,0,0,{ry:H})}
/* a view from above, pushed up to a height */
function plate(k,pts,h,c,y,b=.03){
  const s=new Shape();pts.forEach((p,i)=>i?p.length>2?s.quadraticCurveTo(p[2],-p[3],p[0],-p[1]):s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));s.closePath();
  k.add(new ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:9}),c,0,y+b,0,{rx:-H})}
const tube=(k,a,b,r,c)=>{const A=new Vector3(...a),B=new Vector3(...b),d=B.clone().sub(A),g=new CylinderGeometry(r,r,d.length(),7);const m=new Matrix4(),e=new Group();e.quaternion.setFromUnitVectors(new Vector3(0,1,0),d.normalize());m.makeRotationFromQuaternion(e.quaternion);g.applyMatrix4(m);const o=A.add(B).multiplyScalar(.5);k.add(g,c,o.x,o.y,o.z)};
function wheel(k,x,z,r=.45,w=.36,{rim=RIM,hub,y=r}={}){
  const s=Math.sign(x)||1;k.add(new CylinderGeometry(r,r,w,20),TYRE,x,y,z,{rz:H});k.add(new CylinderGeometry(r*.66,r*.66,w+.03,16),'#2b2e3a',x,y,z,{rz:H});
  for(let i=0;i<5;i++)k.box(.05,r*1.24,r*.2,rim,x+s*w*.5,y,z,{rx:i*Math.PI/5});
  k.add(new CylinderGeometry(r*.2,r*.2,w+.12,8),hub||rim,x,y,z,{rz:H})}
const wheels=(k,x,front,back,r,w,o)=>{for(const s of[-1,1]){wheel(k,s*x,front,r,w,o);wheel(k,s*x,back,(o&&o.back)||r,(o&&o.wide)||w,o)}};
const mirror=f=>{f(-1);f(1)};
const nozzle=(k,g,x,y,z,r,c='#3a3d4b')=>{k.add(new CylinderGeometry(r,r*.78,.5,14,1,true),c,x,y,z,{rx:H});k.add(new CylinderGeometry(r*.74,r*.74,.5,14),'#15161d',x,y,z-.04,{rx:H});g.add(new CylinderGeometry(r*.6,r*.6,.02,14),'#ffb347',x,y,z+.23,{rx:H})};
/* a race number on the roof or the bonnet */
const disc=(k,r,c,y,z,rx=0)=>k.add(new CylinderGeometry(r,r,.03,18),c,0,y,z,{rx});

/* the colours of the Monthly Cup car: body, second colour, light */
export const CUP=[['#1657d9','#dff2ff','#7fd8ff'],['#e0245e','#ffd3e2','#ff8ab0'],['#ff4fa3','#ffe14d','#57f0c8'],['#12b886','#fff27a','#d5ff5c'],['#ff7a00','#fff1cf','#ffd23f'],['#0ea5b7','#ffe9b8','#8ffcff'],
  ['#4338ca','#c7f0ff','#8fb8ff'],['#ff8a1f','#ffffff','#2bd46f'],['#b45309','#ffe08a','#ffc857'],['#c2185b','#ffb703','#ffe14d'],['#7c3aed','#ffb020','#ffd76a'],['#d61f2c','#f4fbff','#9be7ff']];

const MAKE={
  /* the starter car, in the colour of the player's place on the grid */
  classic(k,g,col){
    slab(k,[[-2.05,.42],[-2.1,.86],[-1.75,1.08,-2.05,1.06],[-1.1,1.1],[.75,1.04],[2.05,.72,1.7,.96],[2.12,.38]],2,col,.09);
    slab(k,[[-1.55,1.05],[-.62,1.6,-1.1,1.55],[.02,1.58],[1.02,1.02,.5,1.5]],1.6,GLASS,.1);
    k.box(1.42,.12,1.1,col,0,1.68,.3).box(.26,.03,1.1,'#fff',-.22,1.75,.3).box(.26,.03,1.1,'#fff',.22,1.75,.3).box(.24,.03,.9,'#fff',-.22,1.13,-1.1,{rx:-.08}).box(.24,.03,.9,'#fff',.22,1.13,-1.1,{rx:-.08});
    k.box(2.05,.1,.5,col,0,1.5,1.95).box(.08,.4,.1,DARK,-.62,1.28,1.9).box(.08,.4,.1,DARK,.62,1.28,1.9);
    mirror(s=>{k.box(.52,.2,.1,'#ff3b2e',s*.68,.86,2.17);k.box(.5,.2,.1,'#fff4c8',s*.68,.78,-2.16)});
    k.box(1.7,.22,.12,DARK,0,.5,2.15).box(.6,.2,.05,'#fff',0,.68,2.2);
    wheels(k,.92,-1.3,1.28,.45,.36);
    return{h:2.4}},

  /* Pocket Rocket: a small, tall city car with a wing far too big for it */
  hatch(k,g){
    const c='#ffc400';
    slab(k,[[-1.62,.36],[-1.72,.95],[-1.5,1.14,-1.7,1.12],[.7,1.12],[1.62,.86,1.4,1.08],[1.72,.36]],1.86,c,.14);
    slab(k,[[-1.52,1.08],[-1.36,1.72,-1.5,1.7],[.1,1.78],[.92,1.08,.6,1.6]],1.62,GLASS,.12);
    slab(k,[[-1.42,1.72],[-1.36,1.86],[.06,1.9],[.24,1.74]],1.5,'#fff',.05);
    k.box(.34,.02,1.36,DARK,-.3,1.95,.68).box(.34,.02,1.36,DARK,.3,1.95,.68);
    k.box(.34,.03,.95,DARK,-.3,1.16,-1.08,{rx:-.2}).box(.34,.03,.95,DARK,.3,1.16,-1.08,{rx:-.2});
    k.box(1.98,.1,.5,DARK,0,2.36,1.62,{rx:-.12});mirror(s=>{k.box(.07,.62,.34,'#e5262c',s*.96,2.24,1.62);k.box(.08,.5,.14,DARK,s*.5,2.12,1.5)});
    mirror(s=>{k.add(new CylinderGeometry(.24,.24,.12,16),'#fff',s*.62,.86,-1.72,{rx:H});g.add(new CylinderGeometry(.17,.17,.02,14),'#fff6cf',s*.62,.86,-1.8,{rx:H});
      g.add(new CylinderGeometry(.14,.14,.02,14),'#ff2a2a',s*.7,.94,1.79,{rx:H});g.add(new CylinderGeometry(.1,.1,.02,12),'#ffb347',s*.7,.62,1.8,{rx:H})});
    k.box(1.7,.24,.14,DARK,0,.42,1.76).box(1.7,.2,.14,DARK,0,.42,-1.76).box(.56,.17,.05,'#fff',0,.74,1.8);
    nozzle(k,g,0,.46,1.86,.2);wheels(k,.86,-1.08,1.06,.46,.34,{rim:'#fff',hub:'#e5262c'});
    return{h:2.7,jet:[1.9,.5]}},

  /* Dune Buggy: a cage of tubes on fat sand tyres */
  buggy(k,g){
    const c='#ff6a13',t='#fff';
    slab(k,[[-1.55,.55],[-1.5,.9],[-.4,.98],[.8,.95],[1.95,.72,1.6,.92],[2.02,.52],[.9,.42]],1.12,c,.1);
    plate(k,[[-.42,-1.95],[.42,-1.95],[.62,-.9],[-.62,-.9]],.1,'#fff',.9);
    mirror(s=>{const x=s*.78,q=s*.62;tube(k,[x,.6,-.95],[x,.62,1.35],.075,t);tube(k,[x,.62,-.85],[q,1.78,-.12],.075,t);tube(k,[q,1.78,-.12],[q,1.82,.75],.075,t);tube(k,[q,1.82,.75],[x,.7,1.5],.075,t);tube(k,[x,1.1,-.5],[x,1.12,1.1],.06,c);
      k.box(.44,.7,.16,DARK,s*.3,1.22,.55,{rx:.2}).box(.44,.14,.5,DARK,s*.3,.96,.28);
      tube(k,[s*.4,.6,-1.35],[s*1,.55,-1.4],.07,DARK);tube(k,[s*.4,.68,1.3],[s*1,.66,1.35],.08,DARK);
      k.add(new CylinderGeometry(.17,.17,.12,14),'#333',s*.36,1,-1.62,{rx:H});g.add(new CylinderGeometry(.13,.13,.02,14),'#fff6cf',s*.36,1,-1.69,{rx:H})});
    tube(k,[-.62,1.78,-.12],[.62,1.78,-.12],.075,t);tube(k,[-.62,1.82,.75],[.62,1.82,.75],.075,t);tube(k,[-.62,1.8,.3],[.62,1.8,.3],.06,t);
    for(const x of[-.45,-.15,.15,.45]){k.add(new CylinderGeometry(.13,.13,.14,12),DARK,x,1.98,-.12,{rx:H});g.add(new CylinderGeometry(.1,.1,.02,12),'#fff3b0',x,1.98,-.2,{rx:H})}
    k.box(.8,.42,.62,'#555b6e',0,.98,1.42).box(.9,.1,.5,'#c9ceda',0,1.24,1.42);mirror(s=>{tube(k,[s*.3,1.1,1.5],[s*.46,1.52,2.02],.09,'#e3e7ef');g.box(.2,.12,.03,'#ff2a2a',s*.62,.84,1.62)});
    k.add(new TorusGeometry(.42,.17,9,20),TYRE,0,1.62,1.32,{rx:.5});
    tube(k,[.62,1.8,.7],[.72,3,.85],.025,'#ddd');k.add(new ConeGeometry(.2,.55,3),'#ffd23f',.72,2.86,1.1,{rx:H});
    wheels(k,1.08,-1.38,1.32,.52,.4,{back:.66,wide:.56,rim:'#ffd23f',hub:c});
    return{h:2.6,jet:[2,.9]}},

  /* Turbo Rickshaw: the auto everyone knows, with two rockets on its back */
  rickshaw(k,g){
    const y='#ffcf14',n='#0f8a43';
    slab(k,[[-1.6,.42],[-1.66,1.12],[-.2,1.16],[.35,.62],[.8,.6],[1.15,1.15],[1.5,.9,1.45,1.12],[1.62,.44]],1.7,n,.1);
    slab(k,[[-1.7,1.98],[-1.62,2.26],[-.6,2.42,-1.1,2.42],[.5,2.38],[1.02,2.06,.9,2.3],[.98,1.98]],1.86,y,.08);
    slab(k,[[-1.7,1.1],[-1.7,2],[-1.02,2],[-.92,1.1]],1.72,y,.05);
    k.box(.72,.44,.04,'#16202c',0,1.7,1.75).box(1.74,.12,.72,DARK,0,1.14,1.34);
    slab(k,[[.98,1.12],[1.02,2.02],[.92,2.02],[.86,1.12]],1.5,'#bfe4f5',.02);
    mirror(s=>{tube(k,[s*.78,1.1,-1.16],[s*.8,2.02,-.98],.06,DARK);tube(k,[s*.82,1.1,.25],[s*.82,2.02,.25],.05,DARK);k.box(.05,.34,1.5,'#ffcf14',s*.86,.86,.88);
      k.add(new CylinderGeometry(.1,.14,.1,10),'#ddd',s*1,1.42,-1.1,{rz:H});tube(k,[s*.8,1.3,-1.1],[s*.98,1.42,-1.1],.03,DARK)});
    k.box(1.3,.5,.4,'#7a1f2b',0,.96,.62).box(1.3,.62,.14,'#7a1f2b',0,1.4,.86);
    tube(k,[-.42,1.36,-.72],[.42,1.36,-.72],.045,DARK);tube(k,[0,.9,-1.02],[0,1.36,-.72],.045,DARK);
    k.add(new CylinderGeometry(.2,.2,.14,16),'#e8ecf2',0,1.02,-1.62,{rx:H});g.add(new CylinderGeometry(.15,.15,.02,16),'#fff6cf',0,1.02,-1.7,{rx:H});
    mirror(s=>{k.add(new CylinderGeometry(.27,.27,1.05,16),'#e9edf4',s*.5,.84,1.98,{rx:H});k.add(new CylinderGeometry(.28,.28,.14,16),'#e5262c',s*.5,.84,1.62,{rx:H});nozzle(k,g,s*.5,.84,2.38,.27);g.box(.22,.12,.02,'#ff2a2a',s*.68,1.3,1.76)});
    /* a garland of marigolds */
    for(let i=0;i<13;i++){const a=i/12,x=(a-.5)*1.5;k.add(new SphereGeometry(.1,8,6),i%2?'#ff8a00':'#ffb700',x,2.06-Math.sin(a*Math.PI)*.2,1.8)}
    for(let i=0;i<11;i++){const a=i/10,x=(a-.5)*1.3;k.add(new SphereGeometry(.085,8,6),i%2?'#ff8a00':'#fff3d0',x,1.96-Math.sin(a*Math.PI)*.16,-1.12)}
    wheel(k,0,-1.42,.44,.26,{rim:'#fff'});k.box(.36,.1,.84,n,0,.96,-1.4);mirror(s=>wheel(k,s*.84,1.05,.44,.28,{rim:'#fff',hub:n}));
    return{h:2.95,jet:[2.3,.84]}},

  /* Thunder: a wide muscle car with its engine through the bonnet */
  muscle(k,g){
    const c='#1546d8',w='#fff';
    slab(k,[[-2.1,.4],[-2.2,.98],[-2,1.18,-2.18,1.18],[-1.1,1.14],[.5,1.12],[1.95,1.02,1.4,1.12],[2.14,.86],[2.12,.4]],2.06,c,.09);
    slab(k,[[-1.72,1.1],[-.86,1.62,-1.2,1.56],[-.08,1.62],[.56,1.1]],1.66,'#141c2b',.09);
    slab(k,[[-1.08,1.58],[-.84,1.74],[-.12,1.74],[.06,1.58]],1.4,c,.05);
    mirror(s=>{const x=s*.3;k.box(.28,.03,.76,w,x,1.79,.48).box(.28,.05,1.5,w,x,1.185,-1.26,{rx:-.04}).box(.28,.05,.42,w,x,1.24,1.9)});
    k.box(.74,.3,.86,'#c5ccd8',0,1.3,-1.02).box(.6,.26,.62,'#3b3f4d',0,1.56,-1.02).box(.72,.2,.4,'#e8ecf3',0,1.78,-1.1);g.box(.6,.1,.02,'#ff7a1a',0,1.78,-1.31);
    mirror(s=>{for(let i=0;i<4;i++)tube(k,[s*.34,1.34,-1.34+i*.2],[s*.6,1.2,-1.28+i*.2],.055,'#e3e7ef');tube(k,[s*1.08,.4,-.7],[s*1.08,.4,.72],.1,'#e3e7ef');
      for(let i=0;i<3;i++)g.box(.22,.2,.03,'#ff2430',s*(.36+i*.27),.94,2.29);g.add(new CylinderGeometry(.15,.15,.02,14),'#fff6cf',s*.72,.86,-2.24,{rx:H});
      k.box(.3,.14,.1,'#e3e7ef',s*.62,.42,2.26)});
    k.box(1.5,.3,.05,DARK,0,.86,-2.22).box(1.96,.1,.34,c,0,1.36,2.06,{rx:-.16}).box(1.9,.16,.12,DARK,0,.52,2.24).box(.56,.18,.04,'#fff',0,.66,2.3).box(2,.08,.34,DARK,0,.36,-2.14);
    wheels(k,.94,-1.36,1.3,.47,.36,{back:.54,wide:.46});
    return{h:2.5,jet:[2.25,.6]}},

  /* Monster Truck */
  monster(k,g){
    const c='#7bdc1c',p='#5b1fc9';
    k.box(1.1,.24,3.1,'#3a3e4d',0,1.14,0);mirror(s=>{tube(k,[s*.4,1.1,-1.35],[s*1,.98,-1.35],.12,'#c9ceda');tube(k,[s*.4,1.1,1.35],[s*1,.98,1.35],.12,'#c9ceda');for(const z of[-1.35,1.35])for(const q of[-.16,.16])tube(k,[s*.78,1,z+q],[s*.55,1.8,z*.8+q],.06,'#ffd23f')});
    slab(k,[[-2.1,1.62],[-2.12,2.26],[-.72,2.28],[1.1,2.24],[2.02,2.02,1.8,2.2],[2.06,1.6]],1.9,c,.1);
    slab(k,[[-.75,2.2],[-.62,2.88,-.72,2.86],[.2,2.88],[.86,2.2]],1.68,'#16202c',.08);slab(k,[[-.74,2.82],[-.66,3],[.16,3],[.3,2.82]],1.58,c,.05);
    k.box(1.5,.1,1.1,DARK,0,2.36,1.42);
    /* flames painted along the sides */
    mirror(s=>{for(const [q,o] of[[p,0],['#ffd23f',.012]]){const u=o?.62:1;slab(k,[[1.9,1.7],[1.9,2.1*u+.76*(1-u)*2.2],[.9*u+.5*(1-u),2.02],[-.1*u+.9*(1-u),2.2*u+1.9*(1-u)],[.35*u+1*(1-u),1.94],[-1.1*u+.9*(1-u),1.98*u+1.86*(1-u)],[.1*u+1*(1-u),1.82],[-.7*u+1*(1-u),1.72]],.02,q,0,s*(1.0+o))}
      tube(k,[s*.72,2.3,.86],[s*.72,3.05,.98],.07,'#e3e7ef');g.box(.2,.34,.03,'#ff2a2a',s*.8,1.98,2.17);g.add(new CylinderGeometry(.16,.16,.02,14),'#fff6cf',s*.66,1.96,-2.12,{rx:H})});
    tube(k,[-.72,3.05,.98],[.72,3.05,.98],.07,'#e3e7ef');for(const x of[-.54,-.18,.18,.54]){k.add(new CylinderGeometry(.14,.14,.14,12),DARK,x,3.12,-.12,{rx:H});g.add(new CylinderGeometry(.11,.11,.02,12),'#fff3b0',x,3.12,-.2,{rx:H})}
    k.box(1.9,.2,.16,'#c9ceda',0,1.66,-2.14).box(1.9,.2,.16,'#c9ceda',0,1.66,2.14).box(.9,.34,.04,p,0,1.98,2.2);
    k.box(1.1,.02,.9,p,0,2.34,-1.32,{rx:.1});
    for(const x of[-1.02,1.02])for(const z of[-1.35,1.35]){wheel(k,x,z,.94,.74,{rim:'#ffd23f',hub:p});for(let i=0;i<16;i++){const a=i*Math.PI/8;k.box(.78,.13,.13,'#23252f',x,.94+Math.cos(a)*.95,z+Math.sin(a)*.95,{rx:a})}}
    return{h:3.75,jet:[2.2,1.72]}},

  /* Grand Prix: an open racing car */
  formula(k,g){
    const c='#e3172d',w='#fff',n='#12182c';
    slab(k,[[-1.95,.42],[-1.9,.82],[-.95,1.02],[-.35,.86],[.55,.78],[2.02,.42,1.4,.68],[2.05,.3],[.3,.24],[-1.9,.26]],.72,c,.08);
    slab(k,[[-1.7,.8],[-1,1.12],[-.42,1.5,-.6,1.42],[-.28,1.36],[-.3,.85]],.42,c,.06);k.box(.3,.2,.04,DARK,0,1.36,.28);
    plate(k,[[-.36,-.5],[.36,-.5],[.98,-.05,.9,-.4],[.96,.72],[.42,1.6],[-.42,1.6],[-.96,.72],[-.98,-.05,-.9,-.4]],.46,n,.3,.08);
    mirror(s=>{k.box(.3,.26,.06,'#05070d',s*.72,.56,-.3);k.box(.5,.02,.9,w,s*.62,.78,.42);
      k.box(.06,.36,.62,c,s*1.12,.36,-1.98);k.box(.05,.82,.6,c,s*.86,1.12,2.02);tube(k,[s*.2,.62,-1.3],[s*1,.48,-1.38],.045,DARK);tube(k,[s*.2,.5,-1.05],[s*1,.44,-1.36],.045,DARK);tube(k,[s*.2,.62,1.3],[s*.95,.5,1.38],.05,DARK)});
    k.box(2.24,.05,.42,w,0,.24,-2.06).box(2.2,.05,.26,c,0,.36,-1.86,{rx:.18});
    k.box(1.7,.06,.42,w,0,1.5,2.04,{rx:-.1}).box(1.7,.06,.26,c,0,1.34,2.2,{rx:-.3}).box(1.7,.05,.3,n,0,.78,2.12).box(.1,.72,.3,n,0,1.1,1.94);
    /* the driver and the bar that protects them */
    k.box(.44,.16,.7,'#0a0d16',0,.86,-.14);k.add(new SphereGeometry(.22,16,12),'#ffd23f',0,1.04,.04);k.box(.32,.09,.12,'#111725',0,1.06,-.15);
    const halo=new TorusGeometry(.34,.045,8,18,Math.PI);k.add(halo,n,0,1.18,.12,{rx:-H});tube(k,[0,1.18,-.22],[0,.86,-.5],.045,n);
    g.box(.16,.26,.03,'#ff2430',0,.56,2.24);disc(k,.2,w,.79,-1,.17);
    wheels(k,1.04,-1.38,1.4,.45,.42,{back:.5,wide:.54,rim:'#ffd23f'});
    return{h:2.2,jet:[2.2,.5]}},

  /* Hover Car: no wheels at all */
  hover(k,g){
    const c='#f2f7ff',a='#17e0d0';
    slab(k,[[-1.95,.62],[-2.05,.9],[-.9,1.14,-1.6,1.12],[.6,1.06],[2.15,.62,1.6,.96],[1.6,.46],[-1.5,.46]],1.5,c,.16);
    plate(k,[[-.5,-2],[.5,-2],[1.16,-.6,1.1,-1.6],[1.2,1.5],[.8,2,1.16,1.96],[-.8,2],[-1.2,1.5,-1.16,1.96],[-1.16,-.6],[-.5,-2,-1.1,-1.6]],.3,'#cfdcf0',.52,.1);
    const s=new SphereGeometry(1,22,12,0,Math.PI*2,0,H);s.scale(.66,.62,1.18);k.add(s,'#123a52',0,1.02,.02);
    k.box(.1,.03,1.5,a,0,1.12,-1.3,{rx:-.2});
    mirror(q=>{slab(k,[[-2.1,.9],[-2.2,1.62],[-1.78,1.62],[-1.2,.95]],.1,c,.03,q*.86);g.box(.04,.5,.05,a,q*.86,1.28,2.19);
      g.box(.03,.07,2.6,a,q*1.2,.68,.3);g.box(.42,.07,.03,'#ff3b6b',q*.62,.76,2.1);g.box(.4,.07,.03,'#dffcff',q*.4,.72,-2.12,{ry:q*-.2});
      for(const z of[-1.12,1.2]){k.add(new CylinderGeometry(.46,.38,.2,20),'#6e7c93',q*.72,.44,z);g.add(new TorusGeometry(.38,.07,8,24),a,q*.72,.33,z,{rx:H});g.add(new CylinderGeometry(.2,.2,.02,16),'#d8fffb',q*.72,.33,z)}});
    k.box(1.72,.06,.34,a,0,1.62,1.98);nozzle(k,g,0,.82,2.02,.24,'#6e7c93');
    return{h:2.35,y:.28,jet:[2.15,.8]}},

  /* Rocket Car */
  rocket(k,g){
    const w='#f6f8fc',r='#e5262c',b='#1c2b6b';
    const pts=[[.02,-2.2],[.2,-2.02],[.4,-1.6],[.55,-1.1],[.64,-.4],[.66,.4],[.6,1.2],[.46,1.75]].map(p=>new Vector2(p[0],p[1]));
    const all=(from,to,c)=>k.add(new LatheGeometry(pts.slice(from,to),26),c,0,1.02,0,{rx:H});all(0,4,r);all(3,7,w);all(6,8,b);
    k.add(new CylinderGeometry(.663,.655,.2,26,1,true),b,0,1.02,-.3,{rx:H});k.add(new CylinderGeometry(.655,.648,.12,26,1,true),r,0,1.02,.78,{rx:H});
    const s=new SphereGeometry(1,18,12,0,Math.PI*2,0,H);s.scale(.36,.42,.66);k.add(s,'#123a52',0,1.5,-.5);
    mirror(q=>{for(const z of[.1,.45]){k.add(new CylinderGeometry(.17,.17,.08,16),'#c9ceda',q*.63,1.14,z,{rz:H});g.add(new CylinderGeometry(.12,.12,.1,16),'#8fe3ff',q*.63,1.14,z,{rz:H})}
      const f=new Shape();f.moveTo(0,0);f.lineTo(1.2,0);f.lineTo(1.55,.62);f.lineTo(.95,.62);f.closePath();const e=new ExtrudeGeometry(f,{depth:.08,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1});
      e.rotateY(-H);e.translate(.04,0,0);e.rotateZ(q*-1.95);k.add(e,r,q*.5,.86,.62);
      k.box(.9,.12,.24,DARK,q*.62,.52,-1.18).box(.9,.12,.24,DARK,q*.62,.52,1.1)});
    slab(k,[[-2.12,2.3],[-1.62,2.3],[-.5,1.58],[-1.7,1.42]],.1,r,.03);
    k.add(new CylinderGeometry(.62,.36,.56,22,1,true),'#8b93a8',0,1.02,1.96,{rx:H});k.add(new CylinderGeometry(.6,.35,.55,22),'#22242e',0,1.02,1.95,{rx:H});g.add(new CylinderGeometry(.42,.42,.02,20),'#ff8a1f',0,1.02,2.24,{rx:H});g.add(new CylinderGeometry(.22,.22,.02,18),'#fff0a8',0,1.02,2.26,{rx:H});
    wheels(k,1.02,-1.18,1.1,.42,.3,{rim:'#fff',hub:r});
    return{h:2.75,jet:[2.2,1.02,1.25]}},

  /* Supernova: a low, sharp supercar */
  super(k,g){
    const c='#ff5a00',n='#17121f';
    slab(k,[[-2.05,.36],[-2.16,.92],[-1.7,1.06],[-.7,1.04],[.62,.9],[2.12,.5],[2.18,.3]],1.96,c,.07);
    slab(k,[[-1.66,1],[-.52,1.4],[.02,1.4],[1.2,.84]],1.5,'#120f1c',.08);
    slab(k,[[-1.4,1.18],[-.6,1.47],[-.04,1.47],[.12,1.4],[-.6,1.38]],1.02,c,.03);
    mirror(s=>{slab(k,[[-1.95,.5],[-1.9,1.16],[-1.2,1.2],[-.3,.86],[-.5,.5]],.3,c,.06,s*.92);k.box(.1,.34,.6,n,s*1.06,.78,.36,{ry:s*.16});k.box(.12,.14,2.2,n,s*.98,.34,.05);
      slab(k,[[.5,.5],[.7,.94],[1.5,.86],[1.98,.5]],.32,c,.06,s*.86);
      g.box(.5,.05,.03,'#fff6cf',s*.66,.72,-2.02,{ry:s*-.12,rz:s*-.22});g.box(.05,.2,.03,'#fff6cf',s*.9,.62,-1.98);
      g.box(.7,.05,.03,'#ff1e3c',s*.52,.92,2.26,{rz:s*.08});g.box(.06,.24,.03,'#ff1e3c',s*.88,.86,2.24,{rz:s*-.4});g.box(.32,.05,.03,'#ff1e3c',s*.7,.76,2.26,{rz:s*-.3});
      k.box(.07,.46,.26,n,s*.56,1.36,1.92,{rx:-.3});k.box(.05,.26,.5,n,s*1.04,1.66,2,{rx:-.08});
      for(const x of[.2,.44])k.box(.04,.26,.36,'#3b3444',s*x,.42,2.12)});
    k.box(2.1,.06,.46,n,0,1.62,2,{rx:-.1}).box(2.1,.02,.16,c,0,1.66,1.86,{rx:-.1}).box(1.9,.3,.1,n,0,.5,2.18).box(1.6,.1,.4,n,0,.3,-2.1);
    k.box(.5,.16,.05,n,0,.56,-2.14);for(let i=0;i<4;i++)k.box(1.04-.12*i,.03,.12,n,0,1.38-.09*i,.92+.2*i,{rx:.4});
    mirror(s=>nozzle(k,g,s*.16,.64,2.12,.14));
    wheels(k,.92,-1.34,1.3,.47,.36,{back:.5,wide:.42,rim:'#ffb12b',hub:'#fff'});
    return{h:2.45,jet:[2.2,.64]}},

  /* Neon Rider: black, drawn in light */
  neon(k,g){
    const n='#10121f',m='#1c2036',p='#ff2bd6',a='#19e3ff';
    slab(k,[[-2.1,.4],[-2.1,.9],[-1.4,1.12],[-.6,1],[.7,.92],[2.16,.5],[2.1,.34]],1.8,n,.05);
    slab(k,[[-1.5,1.06],[-.5,1.46],[.1,1.42],[1.1,.86]],1.26,'#070912',.05);
    mirror(s=>{slab(k,[[-2,.42],[-2.06,1.02],[-1,1.12],[-.6,.72],[.6,.66],[.95,.96],[1.7,.84],[2.1,.42]],.34,m,.04,s*.88);
      const line=(pts,c,x)=>{for(let i=1;i<pts.length;i++)tube(g,[s*x,pts[i-1][1],-pts[i-1][0]],[s*x,pts[i][1],-pts[i][0]],.03,c)};
      line([[-2.06,1.05],[-1,1.16],[-.6,.75],[.6,.69],[.95,1],[1.7,.88],[2.12,.46]],a,1.07);line([[-1.5,1.1],[-.5,1.51],[.1,1.47],[1.12,.9]],p,.62);line([[-2,.3],[2,.3]],p,1);
      tube(g,[s*.3,.98,-.8],[s*.12,.62,-2.1],.026,a);g.add(new TorusGeometry(.36,.04,8,26),s>0?a:p,s*1.12,.47,-1.32,{ry:H});g.add(new TorusGeometry(.4,.045,8,26),s>0?a:p,s*1.14,.5,1.3,{ry:H});
      slab(k,[[-2.12,.95],[-2.3,1.62],[-1.9,1.6],[-1.3,1.05]],.07,n,.02,s*.74);tube(g,[s*.74,.98,2.14],[s*.74,1.62,2.3],.03,p)});
    tube(g,[-.74,1.62,2.28],[.74,1.62,2.28],.035,p);tube(g,[-.84,.84,2.17],[.84,.84,2.17],.045,p);tube(g,[-.84,.62,2.17],[.84,.62,2.17],.025,a);tube(g,[-.8,.52,-2.16],[.8,.52,-2.16],.03,a);
    wheels(k,.92,-1.32,1.3,.47,.36,{back:.5,wide:.42,rim:'#2a2f4d',hub:'#111'});
    return{h:2.4,jet:[2.2,.7]}},

  /* Galaxy: a small planet with a ring for a cabin */
  galaxy(k,g){
    const c='#3b1a9e',d='#6a2be0';
    slab(k,[[-2,.42],[-2.12,.86],[-1.5,1.16,-2,1.16],[-.4,1.02],[.9,1,.2,.94],[2.1,.64,1.8,.98],[2.1,.38]],1.86,c,.14);
    mirror(s=>{slab(k,[[-2.1,.6],[-2.2,1.3,-2.3,1],[-1,1.12,-1.5,1.3],[-.4,.7]],.32,d,.08,s*.9);slab(k,[[.4,.7],[1,1.04,.7,1.02],[1.8,.84,1.5,1.06],[2.02,.5]],.32,d,.08,s*.88);
      g.add(new SphereGeometry(.15,12,8),'#fff6cf',s*.68,.78,-2.04);g.add(new TorusGeometry(.17,.045,8,18),'#ff5ad1',s*.62,.88,2.13);g.add(new SphereGeometry(.08,8,6),'#ffd76a',s*.62,.88,2.13)});
    k.add(new SphereGeometry(.68,24,16),'#ff9d3c',0,1.38,.12);for(const [y,r,q] of[[1.66,.62,'#ffc46b'],[1.38,.69,'#ff7a4d'],[1.12,.64,'#ffc46b']])k.add(new CylinderGeometry(r*.995,r*1.005,.1,26,1,true),q,0,y,.12);
    k.add(new SphereGeometry(.5,16,10),'#132a4d',0,1.44,-.2);
    const ring=(r,t,q,m)=>{const e=new TorusGeometry(r,t,6,48);e.scale(1,1,.25);e.rotateX(H-.26);e.rotateZ(.16);m.add(e,q,0,1.4,.12)};ring(1.02,.1,'#ffe9b0',k);ring(1.24,.07,'#8fe9ff',g);
    let q=5;const R=()=>(q=q*16807%2147483647)/2147483647;
    for(let i=0;i<70;i++){const s=R()<.5?-1:1,z=-1.9+R()*3.9,t=.018+R()*.03,w=['#fff','#ffe9b0','#9ff0ff','#ffb3f0'][i%4];if(i%3)g.add(new SphereGeometry(t,5,4),w,s*1.075,.55+R()*.45,z);else{const zz=R()<.5?-1.9+R()*1:1.1+R()*.8;g.add(new SphereGeometry(t,5,4),w,(R()-.5)*1.3,zz<0?1.0+(zz+.9)*.17:1.17,zz)}}
    k.box(1.8,.08,.42,d,0,1.62,2);mirror(s=>k.box(.08,.5,.24,c,s*.6,1.36,1.92));nozzle(k,g,0,.56,2.1,.2,'#8f7be0');
    wheels(k,.92,-1.32,1.28,.47,.36,{rim:'#ffd76a',hub:'#ff5ad1'});
    return{h:2.7,jet:[2.2,.56]}},

  /* Golden Champion */
  gold(k,g){
    const c='#ffc21a',l='#ffe48a',v='#8c1027';
    slab(k,[[-2.05,.38],[-2.2,.96],[-1.8,1.16,-2.14,1.16],[-.9,1.12],[.72,1.06],[2.12,.62,1.8,.98],[2.16,.36]],1.98,c,.1);
    slab(k,[[-1.62,1.08],[-.62,1.56,-1.1,1.54],[.02,1.54],[1.06,1.02,.6,1.44]],1.58,'#1b1420',.1);
    slab(k,[[-1,1.5],[-.6,1.66],[0,1.66],[.16,1.52]],1.36,c,.05);
    k.box(.42,.02,1.4,v,0,1.115,-1.36,{rx:-.17}).box(.42,.02,.7,v,0,1.2,1.7).box(.06,.025,1.4,l,-.24,1.12,-1.36,{rx:-.17}).box(.06,.025,1.4,l,.24,1.12,-1.36,{rx:-.17});
    /* the crown */
    k.add(new CylinderGeometry(.4,.36,.2,20,1,false),c,0,1.8,.34);k.add(new CylinderGeometry(.41,.41,.07,20),v,0,1.74,.34);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;k.add(new ConeGeometry(.12,.36,6),c,Math.cos(a)*.34,2.04,.34+Math.sin(a)*.34);g.add(new SphereGeometry(.055,8,6),['#ff3b5c','#fff','#4fd8ff'][i%3],Math.cos(a)*.34,2.26,.34+Math.sin(a)*.34)}
    /* wings on both sides of the tail */
    mirror(s=>{for(let i=0;i<4;i++)slab(k,[[-1.2,1.0+.1*i],[-2.2+.1*i,1.42+.2*i],[-1.95+.1*i,1.18+.2*i],[-1.0,.9+.1*i]],.07,i%2?l:c,.02,s*(.98-.03*i));
      g.box(.62,.1,.03,'#ff2430',s*.6,.98,2.3);g.add(new CylinderGeometry(.16,.16,.02,16),'#fff6cf',s*.7,.76,-2.18,{rx:H});k.add(new TorusGeometry(.18,.035,8,20),l,s*.7,.76,-2.17);k.box(.1,.12,2.3,l,s*.98,.36,0)});
    k.box(.8,.26,.06,DARK,0,.62,-2.2);for(let i=-3;i<4;i++)k.box(.04,.26,.08,l,i*.11,.62,-2.22);k.box(1.8,.22,.12,DARK,0,.46,2.2).box(.56,.18,.04,'#fff',0,.7,2.32);mirror(s=>nozzle(k,g,s*.52,.46,2.24,.13,l));
    wheels(k,.93,-1.34,1.3,.48,.36,{rim:l,hub:v});
    return{h:2.85,jet:[2.3,.46],metal:1}},

  /* the Monthly Cup car: a long-distance racer in the colours of its month (1 to 12) */
  cup(k,g,month){
    const [c,w,l]=CUP[(month||1)-1];
    slab(k,[[-2.12,.34],[-2.16,.78],[-.9,.86],[1.1,.76],[2.16,.44,1.8,.7],[2.2,.28]],1.2,c,.08);
    mirror(s=>{slab(k,[[-2.14,.34],[-2.2,.9],[-1.3,1.1,-1.9,1.12],[-.55,.7,-.8,1],[.45,.62],[1.3,1,.8,.98],[2.1,.52,1.8,.96],[2.16,.3]],.56,c,.08,s*.8);
      k.box(.26,.06,.9,w,s*.8,1.12,1.5,{rx:-.1});k.box(.26,.06,.6,w,s*.8,1.02,-1.12);
      for(let i=0;i<3;i++)g.box(.3,.05,.03,'#fff6cf',s*.8,.66+.09*i,-2.02+.06*i,{ry:s*-.15});g.box(.05,.4,.03,'#ff2430',s*1,.78,2.24);g.box(.4,.05,.03,'#ff2430',s*.8,.96,2.24);
      k.box(.05,.5,.7,w,s*1.04,1.44,1.98);g.box(.03,.05,1.7,l,s*1.09,.52,0)});
    const e=new SphereGeometry(1,22,12,0,Math.PI*2,0,H);e.scale(.56,.72,1.15);k.add(e,'#101a2b',0,.78,-.1);k.box(.5,.05,.7,c,0,1.5,.12,{rx:-.05});k.box(.16,.06,.72,w,0,1.52,.12,{rx:-.05});
    slab(k,[[-2.2,.86],[-2.2,1.62],[-1.5,1.6],[-.4,1.42],[-.5,.9]],.09,w,.02);
    k.box(2.12,.06,.44,c,0,1.7,2.0,{rx:-.1}).box(2.12,.05,.2,w,0,1.6,2.2,{rx:-.4}).box(2.1,.06,.5,DARK,0,.28,-2.02).box(1.9,.24,.1,DARK,0,.46,2.2);
    disc(k,.32,'#fff',.8,-1.42,.1);disc(k,.25,c,.815,-1.42,.1);
    nozzle(k,g,0,.6,2.18,.17);
    wheels(k,.9,-1.34,1.34,.46,.34,{back:.5,wide:.4,rim:l,hub:w});
    return{h:2.6,jet:[2.3,.6]}}
};
for(const [id,make] of Object.entries({...ROAD,...ROAD2}))MAKE['road_'+id]=make;
export const CAR_IDS=Object.keys(MAKE);
/* id: a name from MAKE, or cup1 to cup12. Anything else is the starter car, so an old page never breaks on a new car */
export function buildCar(id,col){
  const k=new Kit(),g=new Kit(),cup=/^cup(1[0-2]|[1-9])$/.exec(id||''),kind=cup?'cup':Object.hasOwn(MAKE,id||'')&&id!=='cup'?id:'classic';
  const r=MAKE[kind](k,g,cup?+cup[1]:col||COL[0]);
  return{h:r.h,y:r.y||0,jet:r.jet||[2.15,.62],metal:r.metal||0,shine:r.shine||0,paint:k.geo(),glow:g.p.length?g.geo():null};
}
