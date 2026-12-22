/* The look of the race games: one road scene behind the whole game, with every player's car on it.
   A game calls these from its own code:
     Look.screen('home' | 'lobby' | 'race')   which screen is open
     Look.start(playing, duel)                a new race begins (playing is false when only watching; duel: a friend's challenge)
     Look.track(players)                      where every car is: [{key, n: name, d: metres, c: colour number, me, out}]
     Look.speed(streak)                       right answers in a row: each adds 100 km/h on the dial, up to 300
     Look.options(box)                        put short answers side by side
     Look.cheer()                             confetti
   Load it before the game's own script. The page needs an empty <div id="map"> in its race section.
   Pictures: home/<place>.webp and home/<place>-race.webp (phones), shared/cars/<colour number>-<day or night>.webp.
   A place's picture is only downloaded when the player gets near it, to save mobile data. */
window.Look=(()=>{
const $=id=>document.getElementById(id),body=document.body;
const PLACES={cday:'day',beach:'day',desert:'night',snow:'night',cdusk:'night',cnight:'night'}; /* place: light on the cars */
const ROUTES=[['beach','cday','desert','cnight'],['desert','cdusk','snow','cnight'],['snow','beach','cdusk','cnight'],['cday','beach','desert','cnight']]; /* same as the home page */
const today=window.LOOK_ROUTE||ROUTES[Math.floor((Date.now()+198e5)/864e5)%ROUTES.length];
const phone=matchMedia('(max-width:700px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const N_CARS=8,GOAL=100;
let route=today,races=0,place='',playing=false,racing=false,last=[],leg=0;

/* ---------- page parts ---------- */
const icon=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
body.insertAdjacentHTML('afterbegin',`<div class="scene" id="scene"><div class="rd" id="rd"></div><div class="fast"></div>
<div class="dial"><svg viewBox="-200 -196 400 206" role="img" aria-label="Speed dial"><path d="M-196 10V0A196 196 0 0 1 196 0V10Z" fill="#0f1420"/><path d="M-169.9 -5.9A170 170 0 0 1 -90.1 -144.2" fill="none" stroke="#ff4f6d" stroke-width="24"/><path d="M-79.8 -150.1A170 170 0 0 1 79.8 -150.1" fill="none" stroke="#ffb52e" stroke-width="24"/><path d="M90.1 -144.2A170 170 0 0 1 169.9 -5.9" fill="none" stroke="#2be07c" stroke-width="24"/><g fill="#fff" font-family="Russo One" font-size="40" text-anchor="middle"><text x="-115" y="-13.5">0</text><text x="-59" y="-89.2">100</text><text x="59" y="-89.2">200</text><text x="114.5" y="-15.5">300</text></g><g class="nd" id="nd"><path d="M-142 0L0 -10V10Z" fill="#ffd23f"/></g><circle r="20" fill="#ffd23f"/></svg></div></div>
<nav class="nav" aria-label="Main"><a class="brand" href="../">Mind-Racing</a><div class="l"><a href="../" aria-current="true">${icon('<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4M16 11.5h.01M18.5 14h.01"/>')}Games</a><a href="../daily/">${icon('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.5v5M16 2.5v5"/>')}Daily</a><a href="../leaderboard/">${icon('<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 5.5H3.5V7a3.5 3.5 0 0 0 3.7 3.5M17 5.5h3.5V7a3.5 3.5 0 0 1-3.7 3.5M12 15v5M8 20.5h8"/>')}Leaderboard</a><a href="../progress/">${icon('<path d="M4 20V11M10 20V6M16 20v-7M22 20H2M20 20V4"/>')}Progress</a></div></nav>`);
const scene=$('scene'),rd=$('rd'),map=$('map');

/* ---------- places ---------- */
const file=p=>`../home/${p}${phone.matches?'-race':''}.webp`;
const light=()=>PLACES[place]||'day';
const carFile=c=>`../shared/cars/${c%N_CARS}-${light()}.webp`;
function drive(p){
  if(p===place)return;
  place=p;load(true);
}
function load(anim){
  const p=place,src=file(p),old=[...rd.querySelectorAll('.pl')],im=new Image();
  im.alt='';im.decoding='async';im.className=anim&&old.length&&!calm?'pl new':'pl';
  im.onload=()=>{
    if(place!==p||file(p)!==src)return;
    rd.prepend(im);old.forEach(x=>rd.prepend(x));
    setTimeout(()=>{old.forEach(x=>x.remove());if(place===p)rd.querySelectorAll('.cr img').forEach(i=>i.src=carFile(+i.dataset.c))},im.className==='pl'?0:900);
  };
  im.src=src;
}
phone.addEventListener('change',()=>{load(false);cars()});

/* ---------- the road in 3D: where a car stands on the picture ----------
   Same camera as the pictures: 44 degrees, 5.2 m up, 20 m behind the start, looking at a point 36 m ahead. */
const TAN=Math.tan(22*Math.PI/180),TILT=Math.atan(.6/36),C=Math.cos(TILT),S=Math.sin(TILT),H=5.2;
function spot(x,far){ /* x: metres from the middle of the road. far: metres in front of the camera */
  const deep=far*C+H*S,up=far*S-H*C,wide=phone.matches?1.1:16/9;
  return{x:50+50*x/(deep*TAN*wide),y:50-50*up/(deep*TAN),deep};
}
const ME=(()=>{let f=8;while(spot(0,f).y>89.8)f+=.02;return f})(),ME_DEEP=spot(0,ME).deep;

/* ---------- cars ---------- */
const LANES=[-2.65,2.65];
function cars(){
  const lead=last.find(p=>p.me)||[...last].sort((a,b)=>b.d-a.d)[0];
  const seen=new Set();
  if(lead){
    /* the player is in the middle lane; the nearest cars level with or ahead of them are drawn on both sides */
    const near=last.filter(p=>p!==lead&&(p.d>=lead.d)).sort((a,b)=>a.d-b.d).slice(0,4),edge=[0,0];
    put(lead,0,ME,true);seen.add(lead.key);
    near.forEach(p=>{
      let far=ME+Math.min(p.d-lead.d,24)*1.5;
      const had=rd.querySelector(`[data-k="${CSS.escape(p.key)}"]`);
      let k=had?+had.dataset.l:edge[0]<=edge[1]?0:1;
      if(far<edge[k]&&edge[1-k]<edge[k])k=1-k;
      far=Math.max(far,edge[k]);edge[k]=far+6.5;
      put(p,k,far,false);seen.add(p.key);
    });
  }
  rd.querySelectorAll('.cr').forEach(e=>{if(!seen.has(e.dataset.k))e.classList.contains('off')||(e.classList.add('off'),setTimeout(()=>e.classList.contains('off')&&e.remove(),700))});
}
function put(p,lane,far,main){
  let e=rd.querySelector(`[data-k="${CSS.escape(p.key)}"]`);
  if(!e){
    e=document.createElement('div');e.className='cr';e.dataset.k=p.key;
    e.innerHTML=`<img alt="" width="360" height="280" data-c="${p.c}" src="${carFile(p.c)}"><b></b>`;
    rd.append(e);
  }
  e.classList.remove('off');e.classList.toggle('me',main);e.classList.toggle('stop',!!p.out);e.dataset.l=lane;
  const i=e.firstChild;if(+i.dataset.c!==p.c){i.dataset.c=p.c;i.src=carFile(p.c)}
  const b=e.lastChild,t=main&&p.me?'':p.n;if(b.textContent!==t)b.textContent=t;
  const s=spot(main?0:LANES[lane],far);
  e.style.zIndex=1000-Math.round(far*4);
  e.style.setProperty('--x',s.x.toFixed(2));e.style.setProperty('--y',s.y.toFixed(2));e.style.setProperty('--s',(ME_DEEP/s.deep).toFixed(3));
}

/* ---------- the map: every car between 0 and 100 m ---------- */
function drawMap(){
  if(!map)return;
  if(!map.firstChild)map.innerHTML='<div class="ln"><i></i></div><div class="pins"></div>';
  const pins=map.lastChild,order=[...last].sort((a,b)=>a.d-b.d||(a.me?1:0)-(b.me?1:0));
  map.setAttribute('role','img');
  map.setAttribute('aria-label','Race map. '+[...order].reverse().map(p=>`${p.me?'You':p.n}: ${p.d} m${p.out?', stopped':''}`).join('. '));
  const me=last.find(p=>p.me);map.querySelector('i').style.transform=`scaleX(${me?Math.min(1,me.d/GOAL):0})`;
  const keys=new Set(last.map(p=>p.key));
  [...pins.children].forEach(e=>keys.has(e.dataset.k)||e.remove());
  /* cars at the same distance sit next to each other, so everyone can be seen */
  const gap=17,w=Math.max(200,pins.clientWidth),at=order.map(p=>p.d/GOAL*w);
  for(let i=1;i<at.length;i++)at[i]=Math.max(at[i],at[i-1]+gap);
  for(let i=at.length-1,m=w;i>=0;i--,m-=gap)at[i]=Math.min(at[i],m);
  order.forEach((p,i)=>{
    let e=[...pins.children].find(x=>x.dataset.k===p.key);
    if(!e){e=document.createElement('span');e.dataset.k=p.key;pins.append(e)}
    e.className='p'+p.c%N_CARS+(p.me?' me':'')+(p.out?' stop':'')+(at[i]-(at[i-1]??-99)>95&&(at[i+1]??1e4)-at[i]>95?' lbl':'');
    e.innerHTML='';e.textContent=(p.n||'?')[0].toUpperCase();
    const s=document.createElement('small');s.textContent=(p.me?'You':p.n)+' '+p.d+' m';e.append(s);
    e.style.zIndex=p.me?20:i+1;e.style.transform=`translateX(${at[i].toFixed(1)}px)`;
  });
}
addEventListener('resize',()=>drawMap());

/* ---------- called by the game ---------- */
const burst=()=>{scene.classList.remove('go');void scene.offsetWidth;scene.classList.add('go')};
const api={
  screen(id){
    body.dataset.screen=id;racing=id==='race';scrollTo(0,0);
    if(id==='home'){playing=false;api.track([{key:'show',n:'',d:0,c:0,me:true}]);api.speed(0)}
  },
  start(play,duel){
    body.classList.toggle('duel',!!duel);
    playing=play;body.classList.toggle('watch',!play);leg=0;api.speed(0);rd.querySelectorAll('.cr').forEach(e=>e.remove());last=[];
    /* the first race follows the home page's route of the day; later ones begin at the next place */
    const k=races++%3;route=[...today.slice(k,3),...today.slice(0,k),today[3]];drive(route[0]);
  },
  track(list){
    const me=list.find(p=>p.me),was=last.find(p=>p.me);last=list;cars();drawMap();
    if(!racing)return;
    if(me&&was&&me.d>was.d)burst();
    const d=me?me.d:Math.max(0,...list.map(p=>p.d)),now=Math.max(leg,Math.min(3,Math.floor(d/25)));
    if(now!==leg){leg=now;drive(route[leg])}
    else if(leg<3&&d>=leg*25+17&&!(navigator.connection&&navigator.connection.saveData))new Image().src=file(route[leg+1]);
  },
  speed(streak){$('nd').style.transform=`rotate(${[8,60,120,172][Math.min(3,streak)]}deg)`;scene.classList.toggle('hot',streak>=3)},
  options(box){box.classList.toggle('short',![...box.children].some(b=>b.textContent.length>13))},
  cheer(){
    if(calm)return;
    for(let i=0;i<34;i++){const p=document.createElement('i');p.className='pop';p.style.cssText=`background:${['#ffd23f','#ff3d8a','#28d0ff','#5be07a','#fff'][i%5]};--x:${(Math.random()-.5)*460}px;--y:${(Math.random()-.6)*420}px;--a:${Math.random()*720}deg`;body.append(p);setTimeout(()=>p.remove(),1400)}
  }
};
drive(route[0]);api.screen('home');
return api;
})();
