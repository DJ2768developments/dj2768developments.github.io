/* What makes each car special: its turbo and its show-off move. All of it is only for show. Nothing here may change
   metres, fuel, time or questions. The names of the turbos and moves, and the horns, are in shared/garage.js.
   fire: the colours of the flames from the outside in. at: where the exhausts are. big: how wide a flame is.
   bits: what flies out of the car, with its colours. up: how high it flies. trail: the light that the tyres leave.
   move: one of MOVES. hit: a ring on the road when the car lands. */
import {InstancedMesh,DynamicDrawUsage,Object3D,Color,Shape,ExtrudeGeometry,SphereGeometry,BoxGeometry,CylinderGeometry,TorusGeometry,IcosahedronGeometry,OctahedronGeometry,TetrahedronGeometry} from 'three';
import {CUP} from './cars.js';
const TWO=[-.55,.55],ONE=[0],FOUR=[-.62,-.24,.24,.62];
const RED=['#ff5a12','#ffb020','#fff6c8'];
const STYLE={
  classic:{fire:RED,bits:'puff',cols:['#fff','#e6ebf5'],trail:'#ffb020',move:'nod'},
  /* road cars */
  road_classic50:{fire:['#c98a4b','#ffd9a0','#fff'],bits:'puff',cols:['#fff7e8','#f0d9b5','#fff'],up:2.4,trail:'#ffd9a0',move:'wobble'},
  road_city:{fire:['#ff2a3f','#ffb020','#fff'],bits:'ball',cols:['#ff3b3b','#ffc400','#2fd46a'],trail:'#ff4b5f',move:'hop'},
  road_sedan:{fire:['#1450ff','#38b6ff','#eaffff'],bits:'spark',cols:['#5cc8ff','#fff','#2f7bff'],trail:'#2f8bff',move:'drift'},
  road_fastback:{fire:['#00a896','#5cf2dc','#f0fffb'],bits:'ring',cols:['#5cf2dc','#b8fff2'],trail:'#19e0c8',move:'sway'},
  road_offroad:{fire:['#d9480f','#ff922b','#fff0c0'],bits:'blob',cols:['#7a4a22','#9a6231','#5b3516'],up:4,trail:'#c98a4b',move:'wheelie'},
  road_mpv:{fire:['#ff8a1f','#ffd23f','#fffbe0'],bits:'samosa',cols:['#e8a23c','#d98b27','#f5c56a'],up:4,trail:'#ffb347',move:'dance'},
  road_electric:{fire:['#00c97b','#4dffc3','#f0fff9'],bits:'leaf',cols:['#3ddc84','#8ef5b5','#1fae62'],trail:'#3dffb0',move:'float'},
  road_luxury:{fire:['#8fa3c7','#dfe9ff','#fff'],bits:'gem',cols:['#fff','#cfe0ff','#ffe9a8'],trail:'#dfe9ff',move:'bow'},
  road_suv:{fire:['#b3261e','#ff7a3d','#ffe9c0'],bits:'puff',cols:['#d9b98a','#c7a06b','#eed7b0'],trail:'#ff7a3d',move:'stomp',hit:'#ffd9a0'},
  road_gt:{fire:['#0a8f4f','#4dff9a','#f3fff0'],bits:'gem',cols:['#19d17a','#7dffb8','#0aa85c'],trail:'#2bff8f',move:'twirl'},
  road_coupe:{fire:['#7fb8ff','#d8ecff','#fff'],bits:'puff',cols:['#fff','#e3f1ff','#cfe6ff'],up:2.6,big:1.15,trail:'#cfe6ff',move:'cloud'},
  road_wedge:{fire:['#7a1fff','#d4ff1f','#fff'],bits:'bolt',cols:['#d4ff1f','#fff04d','#b46bff'],at:FOUR,big:.8,trail:'#d4ff1f',move:'tornado',hit:'#d4ff1f'},
  road_hyper:{fire:['#ff2d6f','#ff9a1f','#fff3b0'],bits:'spark',cols:['#ffd23f','#ff7a1f','#ff4f8b'],at:FOUR,big:.95,up:4.5,trail:'#ff6a3d',move:'roll',hit:'#ff9a1f'},
  /* races */
  hatch:{fire:['#ff8a00','#ffe04d','#fff'],bits:'corn',cols:['#fff8dc','#ffe9a0','#fff'],up:5,trail:'#ffe04d',move:'bounce'},
  muscle:{fire:['#1e6bff','#ffe04d','#fff'],bits:'bolt',cols:['#ffe04d','#fff','#7fb8ff'],big:1.15,trail:'#ffe04d',move:'wheelie'},
  monster:{fire:['#2fae1f','#b6ff3d','#f6ffd9'],bits:'puff',cols:['#9dff3d','#5fd12a','#d0ff8a'],big:1.3,trail:'#8aff2f',move:'stomp',hit:'#b6ff3d'},
  formula:{fire:['#e01e2b','#ffd23f','#fff'],bits:'spark',cols:['#ffd23f','#fff','#ff9a1f'],at:ONE,big:1.2,trail:'#ffd23f',move:'donut'},
  /* daily streak */
  buggy:{fire:['#ff7a1f','#ffcf6b','#fff6dc'],bits:'blob',cols:['#f0c987','#e2b066','#ffe2ad'],up:4.5,trail:'#ffcf6b',move:'flip',hit:'#ffe2ad'},
  rickshaw:{fire:['#ff7a00','#ffc21f','#fff3c0'],bits:'petal',cols:['#ff9a1f','#ffc21f','#ff6a00'],up:4,trail:'#ffb01f',move:'tango'},
  hover:{fire:['#12b5cb','#7df9ff','#fff'],bits:'ring',cols:['#7df9ff','#b8fffb','#fff'],trail:'#5cf2ff',move:'fly'},
  rocket:{fire:['#ff3b1f','#ffb020','#fff'],bits:'puff',cols:['#fff','#ffd9b0','#e6ebf5'],at:ONE,big:1.7,trail:'#ff7a2f',move:'launch',hit:'#ffb020'},
  /* win and explore */
  super:{fire:['#ff3d00','#ffd23f','#fff'],bits:'star',cols:['#ffd23f','#ff7a1f','#fff'],at:FOUR,big:.85,up:4,trail:'#ff9a1f',move:'spin'},
  neon:{fire:['#ff1fd0','#1fe5ff','#fff'],bits:'cube',cols:['#ff2fd6','#1fe5ff','#a34dff'],trail:'#ff2fd6',trail2:'#1fe5ff',move:'ghost'},
  galaxy:{fire:['#6a2cff','#ff6ad5','#fff'],bits:'star',cols:['#c9a7ff','#fff','#ff9ae6','#7de0ff'],up:3.6,trail:'#a96bff',trail2:'#ff6ad5',move:'orbit'},
  gold:{fire:['#d99000','#ffe066','#fff'],bits:'coin',cols:['#ffd23f','#ffb800','#ffe98a'],at:FOUR,big:.9,up:5.5,trail:'#ffd23f',move:'crown',hit:'#ffe066'}
};
for(let i=0;i<12;i++){const [a,b]=CUP[i];STYLE['cup'+(i+1)]={fire:[a,b,'#fff'],bits:'cube',cols:[a,b,'#ffd23f','#fff'],up:5,trail:a,trail2:b,move:'parade'}}
export const styleOf=id=>Object.hasOwn(STYLE,id||'')?STYLE[id]:STYLE.classic;

/* ---------- the moves ----------
   Each gets u, how far the move is (0 to 1), and writes the pose of the car: x to the side, y up, rx ry rz turns, py and pz the
   point it turns around (metres from the middle of the car on the ground), sy squash. d: how long, in seconds.
   n: bits that it throws out in a second. fx: bits all the way round the car. */
const S=Math.sin,PI=Math.PI,ease=u=>u*u*(3-2*u),arc=(u,h)=>4*h*u*(1-u),hold=(u,a=.2)=>ease(Math.min(1,u/a,(1-u)/a));
export const MOVES={
  nod:{d:1,f(u,p){p.rx=-.07*S(u*PI*4)*(1-u);p.pz=0}},
  wobble:{d:1.6,n:14,f(u,p){p.rz=.13*S(u*PI*8)*(1-u);p.y=.05*Math.abs(S(u*PI*8))}},
  hop:{d:1.3,n:20,f(u,p){const v=u*2%1;p.y=arc(v,u<.5?.95:.6);p.rx=(.5-v)*.24;p.sy=v<.1||v>.92?.9:1}},
  bounce:{d:1.6,n:26,f(u,p){const v=u*4%1;p.y=arc(v,1.15-u*.8);p.rz=(Math.floor(u*4)%2?1:-1)*.12*S(v*PI);p.sy=v<.12||v>.9?.84:1}},
  drift:{d:1.7,n:40,f(u,p){p.ry=.72*S(u*PI*2);p.x=-.75*S(u*PI*2);p.rz=.05*S(u*PI*2);p.pz=-1.2}},
  sway:{d:1.9,n:24,f(u,p){p.x=.95*S(u*PI*2);p.ry=-.26*Math.cos(u*PI*2)*hold(u);p.rz=-.09*S(u*PI*2)}},
  wheelie:{d:1.9,n:26,f(u,p){p.rx=.62*hold(u,.28)+.03*S(u*40)*hold(u);p.pz=1.45;p.py=.4}},
  dance:{d:2,n:22,f(u,p){const v=u*6%1,l=Math.floor(u*6)%2?1:-1;p.rz=l*.2*S(v*PI);p.y=.16*S(v*PI);p.ry=l*.1*S(v*PI)}},
  float:{d:2,n:22,ring:1,f(u,p){const h=hold(u,.35);p.y=1.25*h+.08*S(u*14)*h;p.rx=.07*S(u*PI*2)*h}},
  bow:{d:1.8,n:18,f(u,p){p.rx=-.17*hold(u,.35);p.pz=-1.4;p.py=.3}},
  stomp:{d:1.7,n:20,hits:[.42,.98],f(u,p){if(u<.42){const v=u/.42;p.y=arc(v,1.5);p.rx=.32*S(v*PI)}else if(u<.56){p.sy=.86+.14*(u-.42)/.14}else{const v=(u-.56)/.42;if(v<1){p.y=arc(v,.95);p.rx=-.14*S(v*PI)}else p.sy=.9}}},
  twirl:{d:1.5,n:26,f(u,p){p.ry=PI*2*ease(u);p.y=arc(u,.75)}},
  cloud:{d:2,n:34,ring:1,f(u,p){p.y=arc(u,2.1);p.rx=.34*S(u*PI*2);p.rz=.12*S(u*PI*2)}},
  tornado:{d:1.9,n:44,ring:1,hits:[.98],f(u,p){p.ry=PI*6*ease(u);p.y=arc(u,1.7);p.rz=.14*S(u*PI*4)}},
  roll:{d:1.4,n:40,hits:[.98],f(u,p){p.rz=PI*2*ease(u);p.y=arc(u,2);p.py=.65}},
  donut:{d:2,n:50,f(u,p){p.ry=PI*4*ease(u);p.x=.7*S(u*PI*4)*(1-u);p.pz=-1.4}},
  flip:{d:1.4,n:26,hits:[.98],f(u,p){p.rx=-PI*2*ease(u);p.y=arc(u,2.5);p.py=.8}},
  tango:{d:2.1,n:34,f(u,p){const l=u<.5?1:-1,v=u*2%1;p.rz=l*.38*hold(v,.3);p.ry=l*.3*S(v*PI);p.x=-l*.25*S(v*PI);p.pz=0}},
  fly:{d:2.2,n:24,ring:1,f(u,p){const h=hold(u,.4);p.y=2.1*h;p.x=.9*S(u*PI*2);p.rz=-.42*S(u*PI*2);p.rx=.1*Math.cos(u*PI*2)*h}},
  launch:{d:2.1,n:60,hits:[.98],f(u,p){const h=ease(Math.min(1,u/.55))*ease(Math.min(1,(1-u)/.4));p.y=3.6*h;p.rx=.5*S(Math.min(1,u/.6)*PI)-.2*S(Math.max(0,(u-.6)/.4)*PI);p.x=.05*S(u*90)*h}},
  spin:{d:1.6,n:44,ring:1,f(u,p){p.ry=PI*2*ease(u);p.y=arc(u,1.5);p.rz=.5*S(u*PI)}},
  ghost:{d:1.7,n:44,ring:1,f(u,p){const v=S(u*PI);p.x=(Math.floor(u*5)%2?.7:-.7)*v;p.hide=u>.12&&u<.88&&u*5%1<.4;p.sy=1-.12*v}},
  orbit:{d:2.4,n:40,ring:1,f(u,p){const h=hold(u,.3);p.y=1.3*h;p.ry=PI*2*ease(u);p.rz=.16*S(u*PI*4)*h}},
  crown:{d:2.4,n:60,ring:1,hits:[.98],f(u,p){const h=hold(u,.3);p.y=1.6*h;p.ry=PI*4*ease(u);p.rx=.1*h}},
  parade:{d:2,n:44,f(u,p){p.y=arc(u*2%1,.9);p.ry=PI*2*ease(u);p.sy=u*2%1<.07?.9:1}}
};
/* put the pose of a move on a group */
const Q=new Object3D();
export function pose(g,kind,u){
  const p={x:0,y:0,rx:0,ry:0,rz:0,py:.5,pz:0,sy:1,hide:false};if(kind)MOVES[kind].f(Math.min(1,u),p);
  g.rotation.set(p.rx,p.ry,p.rz);g.scale.set(1,p.sy,1);
  Q.position.set(0,-p.py,-p.pz).applyEuler(g.rotation);g.position.set(p.x+Q.position.x,p.y+p.py+Q.position.y,p.pz+Q.position.z);if(!kind)g.position.set(0,0,0);
  g.visible=!p.hide;g.userData.up=p.y} /* up: the name tag rises with the car */

/* ---------- the bits that fly around: one drawing call for each shape ---------- */
const cut=(pts,d=.05)=>{const s=new Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return g};
const SHAPES={
  puff:()=>new IcosahedronGeometry(.3,1),blob:()=>new IcosahedronGeometry(.17,0),ball:()=>new SphereGeometry(.15,8,6),
  spark:()=>new BoxGeometry(.05,.05,.42),cube:()=>new BoxGeometry(.2,.2,.05),
  ring:()=>new TorusGeometry(.3,.045,6,16),coin:()=>new CylinderGeometry(.19,.19,.05,12),gem:()=>new OctahedronGeometry(.17,0),samosa:()=>new TetrahedronGeometry(.25,0),
  corn:()=>new IcosahedronGeometry(.15,0),petal:()=>{const g=new SphereGeometry(.17,7,5);g.scale(1,.3,.65);return g},leaf:()=>cut([[0,-.26],[.13,-.06],[.11,.1],[0,.28],[-.11,.1],[-.13,-.06]],.03),
  star:()=>cut([...Array(10)].map((_,i)=>{const a=i*PI/5+PI/2,r=i%2?.11:.26;return[Math.cos(a)*r,S(a)*r]})),
  bolt:()=>cut([[.02,.34],[-.17,-.04],[-.02,-.04],[-.07,-.34],[.17,.07],[.02,.07],[.12,.34]])
};
const soft=new Set(['puff','ring']); /* these grow and float. The others are thrown and fall down */
export function bits(scene,material){
  const pools={},M=new Object3D(),K=new Color(),MAX=80,rnd=(a,b)=>a+(b-a)*Math.random();
  const pool=kind=>pools[kind]??=(()=>{const m=new InstancedMesh(SHAPES[kind](),material,MAX);m.instanceMatrix.setUsage(DynamicDrawUsage);m.frustumCulled=false;m.count=0;for(let i=0;i<MAX;i++)m.setColorAt(i,K);scene.add(m);return{m,list:[]}})();
  return{
    /* n bits of a style from the point x,y,z. ring: all round the car. Otherwise they come out behind it */
    add(st,n,x,y,z,ring){const p=pool(st.bits),fl=soft.has(st.bits);
      for(let i=0;i<n;i++){if(p.list.length>=MAX)p.list.shift();const a=rnd(0,6.283),r=ring?1.7:.5;
        p.list.push({x:x+(ring?Math.cos(a)*r:rnd(-.6,.6)),y:y+rnd(0,.4),z:z+(ring?S(a)*r*1.3-2:0),vx:ring?Math.cos(a)*1.6:rnd(-1.5,1.5),vy:(st.up||3.2)*rnd(.55,1.1)*(fl?.45:1),vz:rnd(1,5),s:rnd(.75,1.25),t:0,d:fl?rnd(.7,1.1):rnd(.75,1.2),rx:rnd(0,6),ry:rnd(0,6),q:rnd(-7,7),c:st.cols[Math.floor(Math.random()*st.cols.length)],fl})}},
    /* dz: how far the road has moved */
    step(dt,dz){for(const k in pools){const {m,list}=pools[k];for(let i=list.length-1;i>=0;i--)if((list[i].t+=dt)>=list[i].d)list.splice(i,1);
      list.forEach((b,i)=>{b.x+=b.vx*dt;b.z+=b.vz*dt+dz*.35;b.y+=b.vy*dt;if(!b.fl)b.vy-=9*dt;if(b.y<.12){b.y=.12;b.vy=Math.abs(b.vy)*.4}
        const u=b.t/b.d,s=b.s*(b.fl?(.5+u*1.7)*(u>.6?(1-u)/.4:1):u>.7?(1-u)/.3:1);M.position.set(b.x,b.y,b.z);if(k==='spark')M.rotation.set(0,b.vx*.1,0);else if(k==='ring')M.rotation.set(0,0,0);else M.rotation.set(b.rx+b.q*b.t,b.ry+b.q*b.t,0);
        M.scale.setScalar(Math.max(.001,s));M.updateMatrix();m.setMatrixAt(i,M.matrix);m.setColorAt(i,K.set(b.c))});
      m.count=list.length;m.visible=!!list.length;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}},
    clear(){for(const k in pools){pools[k].list.length=0;pools[k].m.count=0}},
    warm(st){pool(st.bits)}
  }}
