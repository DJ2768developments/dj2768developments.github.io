/* The garage: which cars there are, how each one is won, and which one the player drives (see "Garage" in README).
   Load it right after player.js. Won cars are worked out from the progress that player.js already saves, so races from
   before the garage count too. A car that was won once stays won, and follows the player's account to other devices.
   The 3D models are in tools/road3d/cars.js, the pictures in shared/cars/. */
window.Garage=(()=>{
const ROOT=new URL('../',document.currentScript.src).href,CUP_NEED=400,EACH=5; /* EACH: races in every game for the Galaxy */
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
/* by: what counts. need: how much of it. Keep the cars of one kind in order, easiest first */
const CARS=[
  {id:'classic',name:'Classic Racer',say:'Everyone starts here. It takes the colour of your place on the grid.',by:'free',need:0},
  /* road cars: our own designs and names. Don't use the names, badges or exact shapes of real makers */
  {id:'road_classic50',name:'Maharaja Classic',say:'Round, proud and older than your grandfather\'s jokes.',by:'answers',need:100},
  {id:'road_city',name:'Cityline',say:'Knows every shortcut in town.',by:'answers',need:250},
  {id:'road_sedan',name:'Streetblade',say:'A sports saloon that hates standing still.',by:'answers',need:500},
  {id:'road_fastback',name:'Velora',say:'So sleek that it looks fast at a red light.',by:'answers',need:800},
  {id:'road_offroad',name:'Sahyadri 4x4',say:'Mountains, mud and monsoon. It wants all three.',by:'answers',need:1200},
  {id:'road_mpv',name:'Parivar 7',say:'Room for the whole family, and their snacks.',by:'answers',need:1700},
  {id:'road_electric',name:'Lumen',say:'All electric. Silent until it is far ahead of you.',by:'answers',need:2300},
  {id:'road_luxury',name:'Regent',say:'The boss sits in the back. Today you are the boss.',by:'answers',need:3000},
  {id:'road_suv',name:'Tusker',say:'Big, tall and nobody asks it to move.',by:'answers',need:4000},
  {id:'road_gt',name:'Emerald GT',say:'A very long bonnet, full of very good news.',by:'answers',need:5000},
  {id:'road_coupe',name:'Nimbus',say:'The engine is in the back, and so is everyone else.',by:'answers',need:6500},
  {id:'road_wedge',name:'Vortex',say:'Shaped like a wedge, sounds like a storm.',by:'answers',need:8000},
  {id:'road_hyper',name:'Zenith',say:'The fastest thing ever parked in this garage.',by:'answers',need:10000},
  {id:'hatch',name:'Pocket Rocket',say:'Tiny car. Ridiculous wing.',by:'races',need:5},
  {id:'muscle',name:'Thunder',say:'So much engine that it sticks out of the bonnet.',by:'races',need:25},
  {id:'monster',name:'Monster Truck',say:'Traffic is not a problem any more.',by:'races',need:75},
  {id:'formula',name:'Grand Prix',say:'Built for one thing only.',by:'races',need:150},
  {id:'buggy',name:'Dune Buggy',say:'Happiest where there is no road.',by:'streak',need:5},
  {id:'rickshaw',name:'Turbo Rickshaw',say:'Three wheels, two rockets, fresh marigolds.',by:'streak',need:15},
  {id:'hover',name:'Hover Car',say:'Never had a flat tyre.',by:'streak',need:30},
  {id:'rocket',name:'Rocket Car',say:'For drivers who show up every single day.',by:'streak',need:60},
  {id:'super',name:'Supernova',say:'Low, loud and very hard to catch.',by:'hard',need:10},
  {id:'neon',name:'Neon Rider',say:'Made of midnight and light.',by:'friend',need:5},
  {id:'galaxy',name:'Galaxy',say:'It has its own planet.',by:'games',need:50},
  {id:'gold',name:'Golden Champion',say:'The crown is not for show.',by:'friend',need:30},
  ...MONTHS.map((m,i)=>({id:'cup'+(i+1),name:m+' Cup',say:'The Monthly Cup car, in the colours of '+m+'.',by:'cup',need:CUP_NEED,month:i+1}))
];
const byId=new Map(CARS.map(c=>[c.id,c]));
const known=id=>typeof id==='string'&&id!=='classic'&&byId.has(id)?id:'';
const s=(n,w)=>n.toLocaleString('en-IN')+' '+w+(n===1?'':'s');
const RULE={
  free:()=>'Yours from the start',
  answers:n=>`Get ${n.toLocaleString('en-IN')} right answers in total`,
  races:n=>`Finish ${n} races`,
  streak:n=>`Play the Daily Race ${n} days in a row`,
  hard:n=>`Win ${n} races against Hard computers`,
  friend:n=>`Beat friends ${n} times, live or by challenge link`,
  games:n=>`Finish ${EACH} races in each of the ${n/EACH} games`,
  cup:n=>`Get ${n} right answers in one month`
};
const LEFT={
  answers:n=>`${s(n,'more right answer')} to go`,races:n=>`${s(n,'more race')} to go`,streak:n=>`${s(n,'more day')} in a row to go`,hard:n=>`${s(n,'more win')} on Hard to go`,
  friend:n=>`${s(n,'more win')} against friends to go`,games:n=>`${s(n,'more race')} to go, ${EACH} in each game`,cup:n=>`${s(n,'more right answer')} this month`
};
const rule=c=>RULE[c.by](c.need);

/* ---------- what the player has done so far ---------- */
const DAY=864e5,dayNo=d=>Math.floor(Date.parse(d)/DAY);
const month=()=>+Player.today().slice(5,7);
function stats(){
  const t=Player.total(),today=Player.today(),done=Object.keys(t.daily).filter(d=>t.daily[d]&&t.daily[d].done&&Number.isFinite(dayNo(d))).sort();
  let run=0,best=0,last=-9;for(const d of done){const n=dayNo(d);run=n===last+1?run+1:1;last=n;best=Math.max(best,run)}
  const now=dayNo(today)-last<=1?run:0,G=Object.values(t.games);
  /* right answers in each month of the last 90 days, in the games and in the Daily Race */
  const right={};
  for(const d in t.days)right[d.slice(0,7)]=(right[d.slice(0,7)]||0)+t.days[d][1];
  for(const d of done)right[d.slice(0,7)]=(right[d.slice(0,7)]||0)+[...String(t.daily[d].r||'')].filter(x=>x==='1').length;
  /* every right answer ever, in the games and in the Daily Race */
  let answers=0;for(const g of G)for(const k in g.topics)answers+=g.topics[k][0]||0;
  for(const d of done)answers+=[...String(t.daily[d].r||'')].filter(x=>x==='1').length;
  return{answers,races:G.reduce((n,g)=>n+g.races,0),games:G.reduce((n,g)=>n+Math.min(EACH,g.races),0),streak:now,bestStreak:best,hard:t.wins.hard||0,friend:t.wins.friend||0,right,ym:today.slice(0,7),cars:t.cars,pick:t.pick};
}
/* how far the player is: {have, need, share, left} */
function progress(c,st=stats()){
  const have=c.by==='free'?0:c.by==='cup'?(c.month===+st.ym.slice(5)?st.right[st.ym]||0:0):st[c.by]||0,h=Math.min(have,c.need);
  return{have:h,need:c.need,share:c.need?h/c.need:1,left:c.by==='free'?'':LEFT[c.by](Math.max(1,c.need-h))};
}
const earned=(c,st)=>c.by==='free'||(c.by==='streak'?st.bestStreak>=c.need:c.by==='cup'?Object.keys(st.right).some(m=>+m.slice(5)===c.month&&st.right[m]>=c.need):st[c.by]>=c.need);
const owns=(id,st=stats())=>id==='classic'||!!st.cars[id]||!!byId.get(id)&&earned(byId.get(id),st);

/* Write down new cars. Returns them, so that the page can celebrate. */
function check(){
  const st=stats(),fresh=CARS.filter(c=>c.by!=='free'&&!st.cars[c.id]&&earned(c,st));
  if(fresh.length){Player.mark(m=>{m.cars={...m.cars};for(const c of fresh)m.cars[c.id]=Player.today()});for(const c of fresh)track('car_unlock',c.id)}
  return fresh;
}
const track=(n,car)=>{if(window.gaTrack)gaTrack(n,{car})};
/* the car the player drives: '' is the starter car */
let mine=null;
function car(){if(mine==null){const st=stats();mine=known(st.pick);if(mine&&!owns(mine,st))mine=''}return mine}
function pick(id){mine=known(id);Player.mark(m=>{m.pick=[mine,Date.now()]});track('car_pick',mine||'classic');dispatchEvent(new CustomEvent('mrg-car',{detail:mine}))}
/* the locked car that the player is closest to */
function next(st=stats()){
  return CARS.filter(c=>c.by!=='free'&&!owns(c.id,st)&&(c.by!=='cup'||c.month===+st.ym.slice(5))).map(c=>({c,p:progress(c,st)})).sort((a,b)=>b.p.share-a.p.share||a.c.need-b.c.need)[0]||null;
}
const img=(id,side)=>`${ROOT}shared/cars/${id||'classic'}${side?'-side':''}.webp`;

/* ---------- on the pages ---------- */
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const bar=p=>`<span class="gBar" aria-hidden="true"><i style="width:${Math.round(p.share*100)}%"></i></span>`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function style(){
  if(document.getElementById('gCss'))return;
  const e=el('style');e.id='gCss';e.textContent=`
.gLine{display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;border-radius:16px;background:#141d2e;color:#fff;text-align:left;text-decoration:none;font:600 .95rem/1.3 var(--text)}
.gLine img{flex:none;width:92px;height:auto;aspect-ratio:3/2}.gLine>span{flex:1;min-width:0}.gLine b{display:block;font:400 1.08rem/1.2 var(--head)}.gLine em{flex:none;font-style:normal;font-weight:700;color:#ffd23f}
.gBar{display:block;height:8px;margin-top:7px;border-radius:9px;background:#ffffff2b;overflow:hidden}.gBar i{display:block;height:100%;border-radius:9px;background:#ffd23f}
#resOv .gLine{margin-top:12px}
.gNew{position:fixed;inset:0;z-index:60;display:grid;place-items:center;align-content:center;gap:10px;padding:20px;text-align:center;color:#fff;background:radial-gradient(circle at 50% 42%,#31487a,#0f1420 68%);overflow:hidden auto;font:500 1.05rem/1.4 var(--text)}
.gNew>*{position:relative}.gNew h2{margin:0;font:400 clamp(2rem,9vw,3.4rem)/1.05 var(--head)}.gNew p{margin:0}.gNew .up{color:#ffd23f;font-weight:700;font-size:1.15rem}
.gNew .car{width:min(520px,88vw);height:auto;aspect-ratio:3/2}
.gNew .ray{position:absolute;left:50%;top:42%;width:170vmax;height:170vmax;margin:-85vmax;background:repeating-conic-gradient(#ffffff12 0 9deg,#0000 9deg 18deg);-webkit-mask:radial-gradient(#000,#0000 55%);mask:radial-gradient(#000,#0000 55%)}
.gNew .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:10px}
.gNew button{min-height:58px;padding:10px 26px;border:0;border-radius:16px;font:400 1.25rem/1.1 var(--head);cursor:pointer;background:#ffd23f;color:#2b1d00;box-shadow:0 5px 0 #b98a00}.gNew button.no{background:#ffffff24;color:#fff;box-shadow:none;font-size:1.05rem}
.gNew .bit{position:absolute;left:50%;top:42%;width:11px;height:15px;border-radius:2px}
@media(prefers-reduced-motion:no-preference){.gNew .car{animation:gIn .7s cubic-bezier(.2,1.4,.4,1) both}@keyframes gIn{0%{transform:translateX(-60vw) rotate(-6deg)}}.gNew .ray{animation:gRay 40s linear infinite}@keyframes gRay{to{transform:rotate(360deg)}}.gNew .bit{animation:gBit 1.7s .3s cubic-bezier(.2,.7,.5,1) both}@keyframes gBit{to{transform:translate(var(--x),var(--y)) rotate(var(--a));opacity:0}}}`;
  document.head.append(e);
}
/* the big moment. Resolves when the player has closed it */
function celebrate(list){
  if(!list.length||document.querySelector('.gNew'))return Promise.resolve();
  style();const c=list[list.length-1],n=list.length-1,back=document.activeElement;
  return new Promise(ok=>{
    const o=el('div','gNew',`<i class="ray"></i><p class="up">New car unlocked!</p><img class="car" src="${img(c.id)}" alt="" width="540" height="360"><h2></h2><p class="say"></p>${n?`<p>And ${s(n,'more new car')} in your garage.</p>`:''}<div class="btns"><button type="button">Drive this car</button><button type="button" class="no">Keep my car</button></div>`);
    o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','New car unlocked: '+c.name);
    o.querySelector('h2').textContent=c.name;o.querySelector('.say').textContent=c.say;
    if(!calm)for(let i=0;i<44;i++){const b=el('i','bit');b.style.cssText=`background:${['#ffd23f','#ff3d8a','#28b0ff','#3bd16f','#8a5cff'][i%5]};--x:${(Math.random()-.5)*90}vw;--y:${(Math.random()-.6)*90}vh;--a:${Math.random()*720}deg`;o.append(b)}
    const [yes,no]=o.querySelectorAll('button'),end=()=>{removeEventListener('keydown',key,true);o.remove();if(back&&back.focus)back.focus();ok()};
    const key=e=>{if(e.key==='Escape'){e.stopPropagation();end()}else if(e.key==='Tab'){e.preventDefault();(document.activeElement===yes?no:yes).focus()}};
    yes.onclick=()=>{pick(c.id);end()};no.onclick=end;addEventListener('keydown',key,true);
    document.body.append(o);yes.focus();
  });
}
/* "2 more races to go": a line that leads to the garage */
function line(o){
  style();const a=o||el('a','gLine'),x=next();a.href=ROOT+'garage/';a.classList.add('gLine');
  a.innerHTML=x?`<img src="${img(x.c.id)}" alt="" width="540" height="360"><span><b>Next car: ${x.c.name}</b>${x.p.left}${bar(x.p)}</span>`:`<img src="${img(car())}" alt="" width="540" height="360"><span><b>Your garage is full!</b>A new Cup car arrives next month</span>`;
  return a;
}
const GAME=(location.pathname.match(/\/([a-z]+)-racing\//)||[])[1];
/* after a race: the line on the result card, then the new car if there is one */
let endLine=null;
addEventListener('mrg-race-done',()=>{
  const fresh=check(),row=document.querySelector('#resOv .row');
  if(row){endLine=line(endLine);row.after(endLine)}
  if(fresh.length)setTimeout(()=>celebrate(fresh),2100);
});
addEventListener('mrg-daily-done',()=>{
  const fresh=check(),b=document.getElementById('result');
  if(b)setTimeout(()=>{endLine=line(endLine);b.append(endLine)});
  if(fresh.length)setTimeout(()=>celebrate(fresh),2600);
});
document.addEventListener('DOMContentLoaded',()=>{
  const name=document.getElementById('nameIn');
  if(GAME&&name){ /* the player's car on a game's start screen */
    style();const a=el('a','gLine');a.href=ROOT+'garage/';
    const draw=()=>{const x=next();a.innerHTML=`<img src="${img(car())}" alt="" width="540" height="360"><span><b>${byId.get(car()||'classic').name}</b>${x?`${x.p.left} for ${x.c.name}`:'Your garage is full!'}</span><em>Garage</em>`};
    draw();name.parentNode.after(a);addEventListener('mrg-car',draw);addEventListener('mrg-race-done',()=>setTimeout(draw));
  }
});
return{CARS,CUP_NEED,rule,stats,progress,owns,check,car,pick,next,known,img,line,celebrate,month,get:id=>byId.get(id||'classic')};
})();
