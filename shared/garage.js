/* The garage: which cars there are, how each one is won, and which one the player drives (see "Garage" in README).
   Load it right after player.js. Won cars are worked out from the progress that player.js already saves, so races from
   before the garage count too. A car that was won once stays won, and follows the player's account to other devices.
   The 3D models are in tools/road3d/cars.js, the pictures in shared/cars/. */
window.Garage=(()=>{
const ROOT=new URL('../',document.currentScript.src).href,CUP_NEED=400,EACH=5; /* EACH: races in each of ten games for the Galaxy */
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
/* by: what counts. need: how much of it. Keep cars with the same rule in order, easiest first.
   kind: the buttons above the cars in the garage */
const CARS=[
  {id:'classic',name:'Classic Racer',say:'Everyone starts here. It takes the colour of your place on the grid.',by:'free',need:0,kind:'fun'},
  /* road_...: cars like the ones on real roads, but our own designs and names. Don't use the names, badges or exact shapes of real makers */
  {id:'road_classic50',name:'Maharaja Classic',say:'Round, proud and older than your grandfather\'s jokes.',by:'answers',need:100,kind:'classic'},
  {id:'road_chhotu',name:'Chhotu',say:'The little car that a whole country learned to drive in.',by:'answers',need:175,kind:'everyday'},
  {id:'road_city',name:'Cityline',say:'Knows every shortcut in town.',by:'answers',need:250,kind:'everyday'},
  {id:'road_taxi',name:'Taxi 9211',say:'Black, yellow, and always "just five minutes away".',by:'answers',need:400,kind:'classic'},
  {id:'road_sedan',name:'Streetblade',say:'A sports saloon that hates standing still.',by:'answers',need:500,kind:'sports'},
  {id:'road_dabba',name:'Dumdaar Deluxe',say:'Small outside, a whole drawing room inside.',by:'answers',need:650,kind:'everyday'},
  {id:'road_fastback',name:'Velora',say:'So sleek that it looks fast at a red light.',by:'answers',need:800,kind:'everyday'},
  {id:'road_nineties',name:'Nineties Star',say:'Rewind the cassette, roll down the window, drive.',by:'answers',need:1000,kind:'classic'},
  {id:'road_offroad',name:'Sahyadri 4x4',say:'Mountains, mud and monsoon. It wants all three.',by:'answers',need:1200,kind:'rough'},
  {id:'road_jugnu',name:'Jugnu',say:'A firefly for the city. Blink and it is gone.',by:'answers',need:1450,kind:'everyday'},
  {id:'road_mpv',name:'Parivar 7',say:'Room for the whole family, and their snacks.',by:'answers',need:1700,kind:'everyday'},
  {id:'road_banjara',name:'Banjara',say:'No plan, no map, no problem.',by:'answers',need:2000,kind:'rough'},
  {id:'road_electric',name:'Lumen',say:'All electric. Silent until it is far ahead of you.',by:'answers',need:2300,kind:'future'},
  {id:'road_luxury',name:'Regent',say:'The boss sits in the back. Today you are the boss.',by:'answers',need:3000,kind:'luxury'},
  {id:'road_garuda',name:'Garuda',say:'Tall, sharp and always watching the road.',by:'answers',need:3500,kind:'rough'},
  {id:'road_suv',name:'Tusker',say:'Big, tall and nobody asks it to move.',by:'answers',need:4000,kind:'rough'},
  {id:'road_gt',name:'Emerald GT',say:'A very long bonnet, full of very good news.',by:'answers',need:5000,kind:'sports'},
  {id:'road_dhamaka',name:'Dhamaka',say:'Wakes up the whole street, one block at a time.',by:'answers',need:5700,kind:'sports'},
  {id:'road_coupe',name:'Nimbus',say:'The engine is in the back, and so is everyone else.',by:'answers',need:6500,kind:'sports'},
  {id:'road_quark',name:'Quark',say:'Drawn with a ruler from the year 2050.',by:'answers',need:7200,kind:'future'},
  {id:'road_wedge',name:'Vortex',say:'Shaped like a wedge, sounds like a storm.',by:'answers',need:8000,kind:'sports'},
  {id:'road_nawab',name:'Nawab',say:'Never in a hurry. Always on time.',by:'answers',need:9000,kind:'luxury'},
  {id:'road_hyper',name:'Zenith',say:'The fastest thing ever parked in this garage.',by:'answers',need:10000,kind:'sports'},
  {id:'road_agni',name:'Agni',say:'Red, low and hot enough to cook on.',by:'answers',need:12500,kind:'sports'},
  {id:'road_maharani',name:'Maharani',say:'A palace on wheels. Please wipe your feet.',by:'answers',need:15000,kind:'luxury'},
  {id:'hatch',name:'Pocket Rocket',say:'Tiny car. Ridiculous wing.',by:'races',need:5,kind:'fun'},
  {id:'road_tiffin',name:'Omji Van',say:'Late for school, early for lunch.',by:'races',need:15,kind:'everyday'},
  {id:'muscle',name:'Thunder',say:'So much engine that it sticks out of the bonnet.',by:'races',need:25,kind:'classic'},
  {id:'road_ladybird',name:'Ladybird',say:'Round, red and good luck for everyone.',by:'races',need:50,kind:'classic'},
  {id:'monster',name:'Monster Truck',say:'Traffic is not a problem any more.',by:'races',need:75,kind:'rough'},
  {id:'road_kisan',name:'Kisan King',say:'Works all day, then races home.',by:'races',need:110,kind:'rough'},
  {id:'formula',name:'Grand Prix',say:'Built for one thing only.',by:'races',need:150,kind:'sports'},
  {id:'road_colonel',name:'Colonel 47',say:'No roof, no doors, no fear.',by:'races',need:200,kind:'classic'},
  {id:'road_origami',name:'Origami',say:'Folded from one sheet of steel. Only once.',by:'races',need:300,kind:'future'},
  {id:'buggy',name:'Dune Buggy',say:'Happiest where there is no road.',by:'streak',need:5,kind:'rough'},
  {id:'road_teacup',name:'Teacupper',say:'Fits in your pocket, fills your heart.',by:'streak',need:10,kind:'classic'},
  {id:'rickshaw',name:'Turbo Rickshaw',say:'Three wheels, two rockets, fresh marigolds.',by:'streak',need:15,kind:'fun'},
  {id:'road_laddoo',name:'Motichoor',say:'Sweet, round and fully charged.',by:'streak',need:22,kind:'future'},
  {id:'hover',name:'Hover Car',say:'Never had a flat tyre.',by:'streak',need:30,kind:'future'},
  {id:'road_shehzada',name:'Shehzada',say:'The hero always arrives last, in slow motion.',by:'streak',need:45,kind:'classic'},
  {id:'rocket',name:'Rocket Car',say:'For drivers who show up every single day.',by:'streak',need:60,kind:'fun'},
  {id:'road_breeze',name:'Sea Breeze',say:'The roof is not lost. There never was one.',by:'streak',need:90,kind:'sports'},
  {id:'super',name:'Supernova',say:'Low, loud and very hard to catch.',by:'hard',need:10,kind:'sports'},
  {id:'road_monsoon',name:'Monsoon 61',say:'Over sixty years old and still turning heads.',by:'hard',need:25,kind:'classic'},
  {id:'road_killa',name:'Killa Kalia',say:'A fortress with four doors and no fear of rain.',by:'hard',need:50,kind:'luxury'},
  {id:'neon',name:'Neon Rider',say:'Made of midnight and light.',by:'friend',need:5,kind:'future'},
  {id:'road_weekend',name:'Long Weekend',say:'Out of office. Back on Tuesday. Maybe.',by:'friend',need:15,kind:'everyday'},
  {id:'gold',name:'Golden Champion',say:'The crown is not for show.',by:'friend',need:30,kind:'luxury'},
  {id:'galaxy',name:'Galaxy',say:'It has its own planet.',by:'games',need:50,kind:'future'},
  ...MONTHS.map((m,i)=>({id:'cup'+(i+1),name:m+' Cup',say:'The Monthly Cup car, in the colours of '+m+'.',by:'cup',need:CUP_NEED,month:i+1}))
];
/* What makes each car special: the names of its turbo and its show-off move, and its horn. Only for show, so that every race
   stays fair: nothing here may change metres, fuel, time or questions. How they look is in tools/road3d/style.js.
   horn: the sound, how loud, then the notes [pitch, start, length, slide to] */
const V='square',W='sawtooth',N='triangle',O='sine';
const STYLE={
  classic:['Orange flame','Friendly nod',V,.1,[69,0,.13],[69,.2,.2]],
  road_classic50:['Chai steam','Old-time wobble',W,.12,[50,0,.16,58],[50,.24,.4,45]],
  road_city:['Traffic lights','Speed-breaker hop',V,.09,[72,0,.09],[72,.14,.09]],
  road_sedan:['Blue flame','Street drift',V,.1,[62,0,.4],[69,0,.4]],
  road_fastback:['Teal wave','Silk slide',N,.24,[67,0,.16],[74,.16,.3]],
  road_offroad:['Mud storm','Hill climb',W,.12,[45,0,.5],[52,0,.5]],
  road_mpv:['Samosa shower','Family dance',V,.09,[67,0,.1],[67,.14,.1],[72,.28,.1],[76,.42,.24]],
  road_electric:['Green energy','Silent float',O,.26,[76,0,.5,93],[88,.4,.35]],
  road_luxury:['Diamond dust','Royal bow',N,.24,[60,0,.55],[64,0,.55],[67,0,.55]],
  road_suv:['Dust storm','Elephant stomp',W,.15,[60,0,.18,72],[72,.18,.6,63]],
  road_gt:['Emerald sparks','Gentleman’s twirl',N,.24,[59,0,.2],[66,.18,.2],[71,.36,.4]],
  road_coupe:['Cloud burst','Cloud jump',O,.26,[72,0,.18],[79,.15,.4]],
  road_wedge:['Lightning storm','Tornado',W,.11,[57,0,.16],[64,.14,.16],[69,.28,.5,72]],
  road_hyper:['Sunrise fire','Barrel roll',W,.1,[52,0,.7,76],[59,.05,.7,83]],
  road_chhotu:['Learner’s puff','Learner’s hiccup',V,.09,[76,0,.08],[76,.12,.08],[76,.24,.16]],
  road_taxi:['Meter down','Quick U-turn',W,.11,[62,0,.12],[62,.16,.12],[65,.32,.3]],
  road_dabba:['Bubble blower','Tall stretch',V,.09,[64,0,.12],[71,.14,.2]],
  road_nineties:['Mixtape','Cassette rewind',V,.09,[69,0,.1],[73,.1,.1],[76,.2,.1],[73,.3,.2]],
  road_jugnu:['Firefly glow','Firefly zigzag',O,.26,[83,0,.1],[90,.12,.1],[83,.24,.1],[90,.36,.16]],
  road_banjara:['Kite festival','Two-wheel trick',W,.12,[57,0,.2],[60,.2,.2],[64,.4,.35]],
  road_garuda:['Golden feathers','Eagle swoop',W,.12,[69,0,.5,84],[84,.5,.35,72]],
  road_dhamaka:['Diwali crackers','Big burnout',W,.15,[38,0,.7,50],[43,0,.7,55]],
  road_quark:['Pixel rain','Gyroscope',V,.08,[84,0,.06],[79,.08,.06],[88,.16,.06],[91,.24,.16]],
  road_nawab:['Rose water','Nawabi adaab',N,.24,[57,0,.6],[61,.08,.6],[64,.16,.6],[68,.24,.6]],
  road_agni:['Ring of fire','Fire corkscrew',W,.11,[64,0,.35,79],[67,.3,.6,91]],
  road_maharani:['Royal pearls','Palace waltz',N,.26,[60,0,.25],[67,.25,.25],[72,.5,.25],[76,.75,.6]],
  road_tiffin:['Lunch break','School bell swing',N,.24,[88,0,.12],[84,.14,.12],[88,.28,.12],[84,.42,.25]],
  road_ladybird:['Lucky hearts','Ladybird flutter',V,.09,[79,0,.07],[79,.1,.07],[83,.2,.14]],
  road_kisan:['Golden hay','Tractor tug',W,.14,[43,0,.25],[43,.32,.25],[50,.64,.4]],
  road_colonel:['Smoke signal','Smart salute',N,.26,[67,0,.12],[72,.13,.12],[76,.26,.12],[79,.39,.4]],
  road_origami:['Paper planes','Paper fold',O,.24,[60,0,.1],[72,.12,.1],[84,.24,.1],[96,.36,.3]],
  road_teacup:['Sugar cubes','Teacup ride',V,.09,[81,0,.08],[86,.1,.14]],
  road_laddoo:['Laddoo rain','Laddoo roll',O,.27,[72,0,.12,79],[79,.16,.12,84],[84,.32,.25,91]],
  road_shehzada:['Hero’s entry','Hero swagger',W,.13,[52,0,.2],[55,.2,.2],[59,.4,.2],[64,.6,.45]],
  road_breeze:['Sea spray','Surf ride',N,.24,[74,0,.4,79],[78,.1,.5,83]],
  road_monsoon:['Monsoon drops','Figure of eight',N,.26,[55,0,.3],[62,0,.3],[59,.32,.5],[66,.32,.5]],
  road_killa:['Cannon smoke','Fortress quake',W,.16,[36,0,.45],[43,0,.45],[41,.5,.7]],
  road_weekend:['Holiday postcards','Road-trip wave',V,.09,[67,0,.1],[71,.12,.1],[74,.24,.1],[79,.36,.12],[74,.52,.24]],
  hatch:['Popcorn pop','Happy bounce',V,.09,[84,0,.07],[88,.1,.07],[91,.2,.12]],
  muscle:['Thunderbolts','Big wheelie',W,.15,[40,0,.6,47],[47,0,.6]],
  monster:['Swamp smoke','Monster stomp',W,.17,[33,0,.8,29],[45,0,.7,40]],
  formula:['Champion sparks','Victory donut',W,.1,[57,0,.22,81],[81,.24,.22,69],[69,.46,.35,86]],
  buggy:['Sand blast','Dune flip',V,.1,[64,0,.1],[71,.12,.1],[64,.24,.2]],
  rickshaw:['Marigold shower','Three-wheel tango',V,.1,[74,0,.14],[69,.16,.14],[74,.32,.14],[78,.48,.3]],
  hover:['Ion rings','Sky dance',O,.26,[69,0,.6,81],[81,.5,.5,74]],
  rocket:['Rocket launch','Lift-off',W,.13,[36,0,1.1,67]],
  super:['Exploding stars','Star spin',V,.09,[72,0,.09],[76,.09,.09],[79,.18,.09],[84,.27,.35]],
  neon:['Neon ribbons','Ghost blink',W,.09,[81,0,.12,69],[84,.14,.12,72],[88,.28,.35,64]],
  galaxy:['Stardust','Zero gravity',O,.26,[72,0,.5],[79,.14,.5],[86,.28,.7]],
  gold:['Coin shower','King’s crown',N,.26,[67,0,.12],[67,.14,.12],[67,.28,.12],[72,.42,.5],[76,.42,.5]],
  cup:['Party confetti','Cup parade',N,.26,[72,0,.12],[76,.13,.12],[79,.26,.12],[84,.39,.45]]
};
const styleOf=id=>{const x=STYLE[/^cup\d/.test(id||'')?'cup':id||'classic']||STYLE.classic;return{turbo:x[0],move:x[1],horn:x.slice(2)}};
let ac=null;
/* a car's horn, unless the player has turned sounds off. wait: seconds from now. asked: the player pressed a horn button.
   loud: 1 is the full sound */
function horn(id,wait=0,asked,loud=1){
  try{if(!asked&&localStorage.getItem('mrg-sfx')==='0')return}catch(e){}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  try{ac=ac||new A();ac.resume();const [type,v0,...notes]=styleOf(id).horn,vol=v0*loud,f=m=>440*2**((m-69)/12);
    for(const [m,at,d,to] of notes){const t=ac.currentTime+.03+wait+at,o=ac.createOscillator(),q=ac.createBiquadFilter(),g=ac.createGain();
      o.type=type;o.frequency.setValueAtTime(f(m),t);if(to)o.frequency.exponentialRampToValueAtTime(f(to),t+d);q.type='lowpass';q.frequency.value=2600;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.setValueAtTime(vol,t+Math.max(.02,d-.05));g.gain.exponentialRampToValueAtTime(.0001,t+d+.04);
      o.connect(q).connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.06)}}catch(e){}
}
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
  games:n=>`Finish ${EACH} races in each of ${n/EACH} different games`,
  cup:n=>`Get ${n} right answers in one month`
};
const LEFT={
  answers:n=>`${s(n,'more right answer')} to go`,races:n=>`${s(n,'more race')} to go`,streak:n=>`${s(n,'more day')} in a row to go`,hard:n=>`${s(n,'more win')} on Hard to go`,
  friend:n=>`${s(n,'more win')} against friends to go`,games:n=>`${s(n,'more race')} to go, ${EACH} in each of 10 games`,cup:n=>`${s(n,'more right answer')} this month`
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
  return{answers,races:G.reduce((n,g)=>n+g.races,0),games:G.map(g=>Math.min(EACH,g.races)).sort((a,b)=>b-a).slice(0,10).reduce((n,x)=>n+x,0),streak:now,bestStreak:best,hard:t.wins.hard||0,friend:t.wins.friend||0,right,ym:today.slice(0,7),cars:t.cars,pick:t.pick};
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
    const o=el('div','gNew',`<i class="ray"></i><p class="up">New car unlocked!</p><img class="car" src="${img(c.id)}" alt="" width="540" height="360"><h2></h2><p class="say"></p><p class="sp"></p>${n?`<p>And ${s(n,'more new car')} in your garage.</p>`:''}<div class="btns"><button type="button">Drive this car</button><button type="button" class="no">Keep my car</button></div>`);
    o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','New car unlocked: '+c.name);
    o.querySelector('h2').textContent=c.name;o.querySelector('.say').textContent=c.say;o.querySelector('.sp').textContent=`Turbo: ${styleOf(c.id).turbo} · Move: ${styleOf(c.id).move}`;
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
return{CARS,CUP_NEED,rule,stats,progress,owns,check,car,pick,next,known,img,line,celebrate,month,styleOf,horn,get:id=>byId.get(id||'classic')};
})();
