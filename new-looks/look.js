/* Trial looks A, B and C (see README). The page sets LOOK = {kind:'a'|'b'|'c', home:true|false} before this file.
   Games call the same functions as shared/race.js: Look.screen, start, track, speed, options, cheer. */
window.Look=(()=>{
const {kind,home}=window.LOOK,$=id=>document.getElementById(id),B=document.body,GOAL=100,N_CARS=8;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:901px)');
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const nth=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
B.classList.add('k'+kind);if(home)B.classList.add('site');
let last=[],streak=0,screen='home',playing=false,places=new Map(),ended=false;

/* ---------- page parts ---------- */
const stage=el('div','stage');stage.id='stage';stage.innerHTML='<div class="view" aria-hidden="true"></div><div class="shout" id="shout" aria-live="polite"></div>';
const view=stage.firstChild,shoutBox=stage.lastChild;
if(home)$('race').prepend(stage);
else{
  const i=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  B.insertAdjacentHTML('afterbegin',`<nav class="nav" aria-label="Main"><a class="brand" href="../new-looks/home-${kind}.html">Mind-Racing</a><div class="l"><a href="../new-looks/home-${kind}.html" aria-current="true">${i('<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10.5v4M5 12.5h4M16 11.5h.01M18.5 14h.01"/>')}Games</a><a href="../daily/">${i('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.5v5M16 2.5v5"/>')}Daily</a><a href="../leaderboard/">${i('<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 5.5H3.5V7a3.5 3.5 0 0 0 3.7 3.5M17 5.5h3.5V7a3.5 3.5 0 0 1-3.7 3.5M12 15v5M8 20.5h8"/>')}Leaderboard</a><a href="../progress/">${i('<path d="M4 20V11M10 20V6M16 20v-7M22 20H2M20 20V4"/>')}Progress</a></div></nav>`);
  B.querySelector('.nav').after(stage);
  $('hud').insertAdjacentHTML('afterbegin','<div class="place"><b id="hPlace">1st</b><small id="hOf"></small></div>');
}

/* ---------- who is where ---------- */
const ranked=()=>[...last].sort((a,b)=>b.d-a.d||(a.fin??1e12)-(b.fin??1e12)||(a.t||0)-(b.t||0)||a.c-b.c);
/* cars level with each other share a place, as at the start */
const placeOf=p=>1+last.filter(q=>q.d>p.d).length;
let shoutT=0;
function shout(t,good){
  shoutBox.textContent=t;shoutBox.className='shout on'+(good?' good':'');clearTimeout(shoutT);shoutT=setTimeout(()=>shoutBox.className='shout',1700);
}
function news(){
  const me=last.find(p=>p.me);if(!me||screen!=='race'||!playing||ended)return;
  const was=places,now=new Map(last.map(p=>[p.key,p.d]));places=now;
  if(!was.has(me.key))return;
  const m0=was.get(me.key),passed=last.filter(p=>!p.me&&was.has(p.key)&&was.get(p.key)>=m0&&p.d<me.d&&m0>0),by=last.filter(p=>!p.me&&was.has(p.key)&&was.get(p.key)<=m0&&p.d>me.d&&was.get(p.key)>0);
  if(me.d>m0){
    if(passed.length)shout(`You passed ${passed[0].n}!`+(placeOf(me)===1?' You lead!':''),true);
    else shout(`+${me.d-m0} m`+(streak>1?`  🔥 ${streak} in a row`:''),true);
  }else if(by.length)shout(`${by[0].n} passed you`,false);
}

/* ================= A: the track from the side ================= */
const A={
  init(){view.innerHTML='<div class="sky"><i class="far"></i><i class="near"></i></div><div class="tarmac"><div class="rows"></div><div class="fin"></div></div>'},
  /* the track is lower when a long question needs the room */
  size(){
    const n=Math.max(last.length,1),big=wide.matches,short=innerHeight<700&&!big,tight=B.classList.contains('tight');
    const h=Math.max(tight?20:24,Math.min(big?(tight?38:56):tight?(short?26:32):short?37:48,(big?(tight?160:innerHeight*.29):tight?(short?112:140):short?150:200)/n));
    stage.style.setProperty('--lane',h+'px');
    B.style.setProperty('--stage',`${Math.round(h*n)+(tight?(big?44:30):big?62:short?66:84)}px`);
    return h;
  },
  draw(){
    const rows=view.querySelector('.rows'),h=this.size();
    const keys=new Set(last.map(p=>p.key));[...rows.children].forEach(e=>keys.has(e.dataset.k)||e.remove());
    last.forEach((p,i)=>{
      let e=[...rows.children].find(x=>x.dataset.k===p.key);
      if(!e){e=el('div','lane',`<div class="mv"><img alt="" width="340" height="155"><span class="tag"><i></i><b></b><em></em></span></div>`);e.dataset.k=p.key;e.dataset.d=p.d;rows.append(e)}
      e.style.order=i;e.classList.toggle('me',!!p.me);e.classList.toggle('stop',!!p.out);
      const im=e.querySelector('img'),src=`../new-looks/cars/${p.c%N_CARS}-side.webp`;if(im.getAttribute('src')!==src)im.src=src;
      const pl=placeOf(p);e.querySelector('i').textContent=pl;e.querySelector('i').className='m'+pl;
      e.querySelector('b').textContent=p.me&&!home?'You':p.n;e.querySelector('em').textContent=p.d+' m';
      e.classList.toggle('left',p.d>52);
      const go=e.querySelector('.mv'),span=rows.clientWidth-h*2.15-14;
      go.style.transform=`translateX(${Math.round(4+span*p.d/GOAL)}px)`;
      if(+e.dataset.d!==p.d){e.dataset.d=p.d;e.classList.remove('zoom');void e.offsetWidth;e.classList.add('zoom')}
    });
    const lead=Math.max(0,...last.map(p=>p.d));view.style.setProperty('--roll',lead);
  },
  speed(){},burst(){},show(){}
};

/* ================= B: true 3D. The road itself is in road3d.js ================= */
const R={
  r:null,
  init(){
    view.innerHTML='<canvas></canvas><div class="names"></div>';
    try{this.r=Road3D(view.firstChild,view.lastChild,{calm,home})}catch(e){this.r=null}
    if(!this.r){B.classList.remove('kb');B.classList.add('ka');draw=A;A.init();return} /* no 3D on this device: the side track */
    new IntersectionObserver(l=>this.r.on(l[0].isIntersecting)).observe(stage);
  },
  draw(){this.r.cars(last.map(p=>({...p,place:placeOf(p),n:p.me&&!home?'You':p.n})))},
  speed(n){this.r.speed(n)},burst(){this.r.burst()},
  show(id){this.r.mode(id)}
};

/* ================= C: a circuit around the edge ================= */
const C={
  L:0,w:0,cars:new Map(),raf:0,
  init(){
    view.innerHTML='<svg class="loop"><path class="kerb"/><path class="kerb2"/><path class="road"/><path class="dash"/><path class="done"/><g class="line"></g></svg><div class="cars"></div>';
    this.path=view.querySelector('.road');new ResizeObserver(()=>this.lay()).observe(view);
  },
  lay(){
    const W=view.clientWidth,H=view.clientHeight;if(!W||!H)return;
    const tw=this.w=parseFloat(getComputedStyle(stage).getPropertyValue('--tw'))||46,m=tw/2+5,r=Math.min(wide.matches?150:62,(Math.min(W,H)-2*m)/2);
    const x0=m,y0=m,x1=W-m,y1=H-m,sx=x0+(x1-x0)*.36;
    /* clockwise from the start line, which is on the bottom side */
    const d=`M${sx} ${y1}H${x0+r}A${r} ${r} 0 0 1 ${x0} ${y1-r}V${y0+r}A${r} ${r} 0 0 1 ${x0+r} ${y0}H${x1-r}A${r} ${r} 0 0 1 ${x1} ${y0+r}V${y1-r}A${r} ${r} 0 0 1 ${x1-r} ${y1}Z`;
    view.querySelector('svg').setAttribute('viewBox',`0 0 ${W} ${H}`);
    view.querySelectorAll('path').forEach(p=>p.setAttribute('d',d));
    this.L=this.path.getTotalLength();
    const c=tw/6;let s='';for(let i=0;i<6;i++)for(let j=0;j<2;j++)s+=`<rect x="${sx-c+j*c}" y="${y1-tw/2+i*c}" width="${c}" height="${c}" fill="${(i+j)%2?'#111':'#fff'}"/>`;
    view.querySelector('.line').innerHTML=s;
    this.cars.forEach(c=>c.shown=c.to);this.paint();
  },
  draw(){
    const box=view.querySelector('.cars'),keys=new Set(last.map(p=>p.key));
    this.cars.forEach((c,k)=>{if(!keys.has(k)){c.e.remove();this.cars.delete(k)}});
    last.forEach((p,i)=>{
      let c=this.cars.get(p.key);
      if(!c){c={e:el('div','top','<img alt=""><b></b>'),shown:p.d};box.append(c.e);this.cars.set(p.key,c)}
      const src=`../new-looks/cars/${p.c%N_CARS}-top.webp`;if(c.e.firstChild.getAttribute('src')!==src)c.e.firstChild.src=src;
      c.to=p.d;c.i=i;c.me=p.me;c.e.classList.toggle('me',!!p.me);c.e.classList.toggle('stop',!!p.out);c.e.lastChild.textContent=(p.me&&!home?'You':p.n)
    });
    cancelAnimationFrame(this.raf);if(calm){this.cars.forEach(c=>c.shown=c.to);this.paint();return}
    const from=new Map([...this.cars].map(([k,c])=>[k,c.shown])),t0=performance.now();
    const f=t=>{const q=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-q,3);this.cars.forEach((c,k)=>c.shown=(from.get(k)??c.to)+(c.to-(from.get(k)??c.to))*e);this.paint();if(q<1)this.raf=requestAnimationFrame(f)};
    this.raf=requestAnimationFrame(f);
    board();
  },
  paint(){
    if(!this.L)return;
    const n=Math.max(1,this.cars.size),lanes=Math.min(n,this.w>60?3:2),cw=Math.min(this.w*1.02,this.w/lanes*2.5),row=cw*1.02;
    /* cars close together take different lanes, and the ones behind them line up like on a starting grid */
    const list=[...this.cars.values()].sort((a,b)=>b.shown-a.shown||a.i-b.i);let i=0;
    list.forEach((c,k)=>{if(k&&(list[k-1].shown-c.shown)/100*this.L>row*.9)i=0;
      const lane=lanes===1?0:(i%lanes)/(lanes-1)-.5,back=Math.floor(i/lanes)*row;i++;
      let s=(c.shown/100*this.L-cw*.5-back-3)%this.L;if(c.shown>=100)s=this.L-1-back;if(s<0)s+=this.L;
      const p=this.path.getPointAtLength(s),q=this.path.getPointAtLength((s+2)%this.L),a=Math.atan2(q.y-p.y,q.x-p.x),o=lane*(this.w-cw*.52-2);
      c.lane=c.lane==null||calm?o:c.lane+(o-c.lane)*.2;
      const x=p.x-Math.sin(a)*c.lane,y=p.y+Math.cos(a)*c.lane;
      c.e.style.width=cw+'px';c.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${(a*180/Math.PI).toFixed(1)}deg)`;c.e.style.zIndex=c.me?9:1;
      if(c.me){const done=view.querySelector('.done'),v=Math.max(0,c.shown/100*this.L);done.style.strokeDasharray=`${v} ${this.L*2}`}
    });
  },
  speed(){},burst(){},show(){requestAnimationFrame(()=>this.lay())}
};
/* the order of the cars, as a list (look C, and look B on a phone is told by the tags on the cars) */
function board(){
  const b=$('map');if(!b)return;
  b.innerHTML='';ranked().slice(0,8).forEach(p=>{const s=el('span','p'+p.c%N_CARS+(p.me?' me':'')+(p.out?' stop':''));s.append(el('i','',String(placeOf(p))),document.createTextNode((p.me?'You':p.n)+' '),el('em','',p.d+' m'));b.append(s)});
}

/* ---------- the question is as big as the screen allows ---------- */
const card=$('qcard'),race=$('race');
if(card){
  const m=el('button','more','More answers ↓');m.type='button';m.onclick=()=>card.scrollTo({top:card.scrollHeight,behavior:calm?'auto':'smooth'});card.querySelector('.base').append(m);
  card.addEventListener('scroll',hint,{passive:true});
}
function hint(){race.classList.toggle('below',race.classList.contains('over')&&card.scrollTop+card.clientHeight<card.scrollHeight-24)}
const wideText=b=>{const r=document.createRange(),s=getComputedStyle(b);r.selectNodeContents(b);return r.getBoundingClientRect().width>b.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)+1};
function fit(){
  const box=$('opts');if(home||!box||card.classList.contains('hide')||!box.children.length)return;
  const btns=[...box.children],short=box.dataset.short==='1',put=(k,v)=>card.style.setProperty(k,v+'px');
  B.classList.remove('tight');race.classList.remove('over');for(const k of['--qs','--as','--bh'])card.style.removeProperty(k);
  /* text never gets small: a long question scrolls instead */
  const big=wide.matches,top=big?(kind==='b'?32:34):kind==='c'?28:30,min=big?(kind==='b'?24:26):24,sizes=[];for(let s=top;s>=min;s-=2)sizes.push([s,false]);for(const s of[26,24])sizes.push([s,true]);
  const ok=()=>wide.matches?card.offsetHeight<=card.parentElement.clientHeight-(card.offsetTop-card.parentElement.offsetTop>0?0:0)&&card.getBoundingClientRect().bottom<=innerHeight-8&&card.getBoundingClientRect().top>=0:card.scrollHeight<=card.clientHeight+1;
  let good=false;
  for(const [s,tight] of sizes){
    B.classList.toggle('tight',tight);if(draw===A)A.size();box.classList.toggle('short',short);put('--qs',s);
    let a=Math.max(19,Math.min(26,Math.round(s*.8)));put('--as',a);
    while(box.classList.contains('short')&&btns.some(wideText)){if(a<=19){box.classList.remove('short');break}put('--as',--a)}
    if(good=ok())break;
  }
  if(!good)B.classList.remove('tight');race.classList.toggle('over',!good);if(draw===A)A.draw();
  hint();
  if(good&&!wide.matches){
    const base=card.querySelector('.base'),rows=box.classList.contains('short')?2:btns.length,h=btns[0].offsetHeight;
    const free=card.clientHeight-[...card.children].reduce((n,c)=>{const m=getComputedStyle(c);return n+c.offsetHeight+(c===base?0:parseFloat(m.marginBottom)||0)+(c===base?0:parseFloat(m.marginTop)||0)},0)-26;
    put('--bh',Math.floor(Math.max(h,Math.min(rows===2?98:80,h+Math.max(0,free)/rows))));
  }
}
addEventListener('resize',()=>{draw.draw();fit()});

let draw={a:A,b:R,c:C}[kind];
const show=[['me','You',0,0],['s1','Robo',1,0],['s2','Turbo',2,0],['s3','Pixel',3,0]];
const api={
  screen(id){
    screen=id;B.dataset.screen=id;scrollTo(0,0);draw.show(id);
    if(id==='home'){playing=false;last=[];api.track(show.map(([key,n,c],i)=>({key,n,d:home?0:[34,46,22,12][i],c,me:!i})));api.speed(0)}
  },
  start(play){playing=play;ended=false;places=new Map();B.classList.toggle('watch',!play);streak=0;last=[];draw.speed(0);shoutBox.className='shout'},
  track(list){
    const was=last.find(p=>p.me);last=list;draw.draw();if(kind==='c')board();
    const me=list.find(p=>p.me);
    if(me&&$('hPlace')){const p=placeOf(me);$('hPlace').textContent=nth(p);$('hPlace').className='m'+p;$('hOf').textContent='of '+list.length}
    if(me&&was&&me.d>was.d&&screen==='race')draw.burst();
    news();
    if(list.some(p=>p.d>=GOAL))ended=true;
  },
  speed(s){streak=s;draw.speed(s);B.classList.toggle('hot',s>=3)},
  options(box){box.dataset.short=[...box.children].some(b=>b.textContent.length>13)?'':'1';fit();card.scrollTop=0;hint()},
  shout,
  cheer(){
    if(calm)return;
    for(let i=0;i<40;i++){const p=el('i','pop');p.style.cssText=`background:${['#ffd23f','#ff3d8a','#28b0ff','#3bd16f','#8a5cff'][i%5]};--x:${(Math.random()-.5)*520}px;--y:${(Math.random()-.6)*460}px;--a:${Math.random()*720}deg`;B.append(p);setTimeout(()=>p.remove(),1500)}
  }
};
draw.init();api.screen('home');
/* pictures of words change size when the fonts arrive */
document.fonts&&document.fonts.ready.then(()=>{draw.draw();fit()});
return api;
})();
