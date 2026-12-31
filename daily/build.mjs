/* Picks the daily challenge questions from the games' own banks and writes daily/q/<week>.json.
   Run with:  node daily/build.mjs
   Weeks that already exist keep their questions, so a day never changes under players.
   Every run also copies in the explanations the games have (<game>-racing/explain.js). */
import fs from 'fs';
import vm from 'vm';
import path from 'path';
import {fileURLToPath} from 'url';

const HERE=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.join(HERE,'..');
const WEEKS=12,N_EASY=[7,7,5,7,5,7],N_Q=10;     /* easy ones per weekday from Monday, then medium, then one boss question */

/* ---------- read the banks out of the game pages ---------- */
const page=g=>fs.readFileSync(path.join(ROOT,g+'-racing','index.html'),'utf8');
const cut=(h,a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw new Error('marker not found: '+a);return h.slice(i,j)};
const row=(g,l)=>r=>({g,l,c:r[0],q:r[1],o:r.slice(2,6)});
function bank(g){
  const b=vm.runInNewContext(cut(page(g),'/* ---------- random','/* ---------- state')+';({EASY,MED,HARD})',{Math});
  return [...b.EASY.map(row(g,0)),...b.MED.map(row(g,1)),...b.HARD.map(row(g,2))];
}
function iq(){
  const h=page('iq'),b=vm.runInNewContext(cut(h,'const BANK={','\n};')+'\n};BANK',{}),out=[];
  for(const s in b)['easy','med','hard'].forEach((k,l)=>b[s][k].forEach(r=>out.push({...row('iq',l)(r),sec:s})));
  return out;
}
function maths(){
  const src='const N_EASY=110,N_MED=50,N_HARD=1;'+cut(page('maths'),'/* ---------- random','/* ---------- state');
  return vm.runInNewContext(src+';buildSet(2612)',{Math}).filter(q=>q.lvl!=='hard')
    .map(q=>({g:'maths',l:q.lvl==='easy'?0:1,c:q.topic,q:q.q,o:[q.a,...q.opts.filter(x=>x!==q.a)]}));
}

/* ---------- seeded shuffle ---------- */
let s=20261222;
const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- pools ---------- */
const short=q=>q.q.length<=210&&q.o.every(o=>o.length<=70)&&!/current affairs/i.test(q.c);
const B={};
for(const g of ['jee','neet','geo','hstry','law','cat','csat','upsc','english','fmm','science','sports','llm'])B[g]=bank(g).filter(short);
B.iq=iq().filter(short);B.maths=maths();
const starts=(g,...p)=>B[g].filter(q=>p.some(x=>q.c.startsWith(x)));
/* Index 0 is Monday. Sunday mixes everything. */
const THEMES=[
  B.maths,
  [...B.geo,...starts('upsc','Indian geography','World geography')],
  [...B.iq.filter(q=>q.sec==='VR'),...starts('cat','VARC'),...B.english],
  [...B.hstry],
  [...B.iq.filter(q=>q.sec==='LR'||q.sec==='NQ'),...starts('csat','Reasoning','Mental ability')],
  /* Science (weeks 1 to 11 got four SCIENCE questions each when that game was added) */
  [...B.science,...B.neet,...B.jee.filter(q=>!q.c.startsWith('Maths')&&q.l===0),...starts('upsc','Science','Environment')],
];
const used=new Set();
const pools=THEMES.map((p,i)=>[0,1,2].map(l=>shuffle(p.filter(q=>q.l===l))));
if(process.argv[2]==='sizes')console.log(pools.map(p=>p.map(x=>x.length)));
/* take one unused question near level l, avoiding topics already in the day */
function take(p,l,day){
  for(const k of [l,1,0,2])for(const strict of [true,false]){
    const i=p[k].findIndex(q=>!used.has(q.q)&&(!strict||day.filter(d=>d.c===q.c).length<(strict?1:9)));
    if(i>=0){const q=p[k].splice(i,1)[0];used.add(q.q);return q}
  }
  throw new Error('a theme ran out of questions');
}
const order=q=>{const a=q.o[0],o=shuffle(q.o.slice());return{g:q.g,l:q.l,c:q.c,q:q.q,o,a:o.indexOf(a)}};

const write=(f,w)=>fs.writeFileSync(f,'[\n'+w.map(d=>'[\n'+d.map(q=>JSON.stringify(q)).join(',\n')+'\n]').join(',\n')+'\n]\n');
const weeks=[];
for(let w=0;w<WEEKS;w++){
  weeks.push([]);
  for(let d=0;d<6;d++){
    const day=[];
    for(let i=0;i<N_EASY[d];i++)day.push(take(pools[d],0,day));
    for(let i=0;day.length<N_Q-1;i++)day.push(take(pools[d],1,day));
    day.push(take(pools[d],d===0||d===5?1:2,day));
    weeks[w].push(day.map(order));
  }
}
/* Sunday: one from each world. (Weeks 1 to 11 got their FMM question when that game was added, in place of a second Law one, their SPORTS question in place of a CAT one, and their LLM question in place of the Law one.) */
const mix=['maths','geo','iq','hstry','neet','llm','sports','upsc','jee','fmm'].map((g,i)=>[g,i<5?0:1]);
const left={};for(const [g,l] of mix)left[g+l]??=[0,1,2].map(k=>shuffle(B[g].filter(q=>q.l===k&&!(g==='jee'&&q.c.startsWith('Maths')))));
for(let w=0;w<WEEKS;w++){const day=[];for(const [g,l] of mix)day.push(take(left[g+l],l,day));weeks[w].push(day.map(order))}

fs.mkdirSync(path.join(HERE,'q'),{recursive:true});
weeks.forEach((w,i)=>{
  const f=path.join(HERE,'q',i+'.json');
  if(fs.existsSync(f)){console.log('kept',i);return}
  write(f,w);
  console.log('wrote',i);
});

/* ---------- explanations: same key as explainKey() in shared/review.js ---------- */
const key=(q,a)=>{const s=q+'|'+a;let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return(h>>>0).toString(36)};
const EX={};
function explain(q){
  if(!EX[q.g]){
    const f=path.join(ROOT,q.g+'-racing','explain.js'),box={Math};box.window=box;
    if(fs.existsSync(f))vm.runInNewContext(fs.readFileSync(f,'utf8'),box);
    EX[q.g]=box;
  }
  const a=q.o[q.a],b=EX[q.g];
  return b.EXPLAIN?.[key(q.q,a)]||b.EXPLAIN_MAKE?.({q:q.q,a,topic:q.c})||'';
}
let has=0,all=0;
for(let i=0;i<WEEKS;i++){
  const f=path.join(HERE,'q',i+'.json'),w=JSON.parse(fs.readFileSync(f,'utf8'));
  w.flat().forEach(q=>{all++;const e=explain(q);if(e)q.e=e;if(q.e)has++});
  write(f,w);
}
console.log(`explanations: ${has} of ${all}`);
