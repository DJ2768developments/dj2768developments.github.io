/* Player progress and login, shared by every page of the site.
   Progress is always saved on the device first, so guests can play and nothing waits for the network.
   Players can sign in on /progress/ and the same data syncs to their account.

   Each device keeps its own totals and only ever writes its own copy to the account. The player's
   progress is the sum of all their devices, so two devices can never overwrite or double count each other. */
(()=>{
/* The site's Firebase project. Set to null to turn login off. These values are public identifiers, not secrets;
   what protects the data is firestore.rules, which must be published in the Firebase console. */
const FIREBASE={apiKey:'AIzaSyBHQoEm9CNj8a1j_zOMn-F_JaXyMtVDj_g',authDomain:'mind-racing-games-41f17.firebaseapp.com',projectId:'mind-racing-games-41f17',appId:'1:565557132394:web:39f919b4612e30935b1e13'};
const SDK='https://www.gstatic.com/firebasejs/13.5.1/firebase-';

const GAME=(location.pathname.match(/\/([a-z]+)-racing\//)||[])[1]||'';
const NAME_KEYS=['cr-name','csat-name','geo-name','hr-name','lr-name','mr-name','nr-name','ur-name'];
const NAME_RE=/^[A-Za-z][A-Za-z0-9_]{2,11}$/;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* The day changes at midnight in India for everyone, the same as the daily challenge */
const today=()=>new Date(Date.now()+198e5).toISOString().slice(0,10);
const newId=()=>'d'+Math.random().toString(36).slice(2,12);

/* ---------- this device's own totals ---------- */
const fresh=()=>({id:newId(),owner:'',dirty:false,games:{},days:{},marks:{}});
const read=()=>load('mrg-progress',null)||fresh();
const write=s=>{s.dirty=true;save('mrg-progress',s)};
const gameOf=(s,g)=>s.games[g]=s.games[g]||{races:0,wins:0,best:0,topics:{}};

/* Count the answers of a race. Safe to call many times with the same list: each answer counts once. */
let lastRace=[]; /* the answers of the race being played, for the leaderboard */
function answers(list){
  lastRace=list;
  const todo=list.filter(r=>r.res&&!r.saved);if(!GAME||!todo.length)return;
  const s=read(),g=gameOf(s,GAME),d=s.days[today()]=s.days[today()]||[0,0];
  for(const r of todo){
    r.saved=true;
    const t=g.topics[r.topic]=g.topics[r.topic]||[0,0,0]; /* right, wrong, passed or timed out */
    t[r.res==='right'?0:r.res==='wrong'?1:2]++;
    d[0]++;if(r.res==='right')d[1]++;
  }
  for(const k of Object.keys(s.days).sort().slice(0,-90))delete s.days[k];
  write(s);queueSync();
}
function race(r){
  if(!GAME)return;
  const s=read(),g=gameOf(s,GAME);
  g.races++;if(r.win)g.wins++;
  g.best=Math.max(g.best,r.d||0);
  if(r.fin!=null)g.time=Math.min(g.time||Infinity,r.fin);
  if(r.iq)g.iq=Math.max(g.iq||0,r.iq);
  write(s);queueSync();
  /* wins that count for cars in the garage: against Hard computers, and against friends */
  if(r.win&&(r.vs==='hard'||r.vs==='friend'))mark(m=>{m.wins={...m.wins};m.wins[r.vs]=(m.wins[r.vs]||0)+1});
  dispatchEvent(new CustomEvent('mrg-race-done'));
  if(r.duel)showOnResult(GAME,false); /* a challenge can be raced again and again, so it never counts for the leaderboard */
  else boardRace(r);
}

/* Small things to remember with the progress: the garage keeps the won cars and the chosen one here */
function mark(change){const s=read();change(s.marks);write(s);queueSync()}

/* ---------- the daily challenge keeps its own list of days; carry it along ---------- */
const better=(a,b)=>!a?b:!b?a:(b.done||0)>(a.done||0)?b:a;
const mergeDays=(a,b)=>{const o={...a};for(const k in b)o[k]=better(o[k],b[k]);return o};
function takeDaily(s){
  const mine=load('mrg-daily',{}).days||{},had=s.marks.daily||{},all=mergeDays(had,mine);
  if(JSON.stringify(all)!==JSON.stringify(had)){s.marks.daily=all;write(s)}
  return s;
}

/* ---------- totals across all of the player's devices ---------- */
function total(){
  const s=takeDaily(read()),out={games:{},days:{},daily:{},wins:{},cars:{},pick:''};let at=0;
  for(const x of [s,...Object.values(load('mrg-cloud',{}))]){
    for(const k in x.games){
      const a=x.games[k],g=out.games[k]=out.games[k]||{races:0,wins:0,best:0,topics:{}};
      g.races+=a.races;g.wins+=a.wins;g.best=Math.max(g.best,a.best);
      if(a.time)g.time=Math.min(g.time||Infinity,a.time);
      if(a.iq)g.iq=Math.max(g.iq||0,a.iq);
      for(const t in a.topics){const o=g.topics[t]=g.topics[t]||[0,0,0];a.topics[t].forEach((n,i)=>o[i]+=n)}
    }
    for(const k in x.days){const o=out.days[k]=out.days[k]||[0,0];x.days[k].forEach((n,i)=>o[i]+=n)}
    const m=x.marks||{};
    out.daily=mergeDays(out.daily,m.daily||{});
    for(const k in m.wins)out.wins[k]=(out.wins[k]||0)+m.wins[k];
    for(const k in m.cars)if(!out.cars[k]||m.cars[k]<out.cars[k])out.cars[k]=m.cars[k];
    if(m.pick&&m.pick[1]>at)[out.pick,at]=m.pick; /* the latest choice, on any device */
  }
  return out;
}

/* ---------- account ---------- */
const account=()=>load('mrg-account',null); /* {uid,name} once signed in */
let fb=null;
function firebase(){
  if(!FIREBASE)return Promise.reject(new Error('Login is not switched on yet'));
  return fb=fb||Promise.all(['app','auth','firestore-lite'].map(m=>import(SDK+m+'.js'))).then(async([A,U,F])=>{
    const app=A.initializeApp(FIREBASE),auth=U.getAuth(app),db=F.getFirestore(app);
    await auth.authStateReady();
    return{U,F,auth,db};
  }).catch(e=>{fb=null;throw e});
}
function putName(n){
  for(const k of NAME_KEYS)try{localStorage.setItem(k,n)}catch(e){}
  const i=document.getElementById('nameIn');if(i&&n)i.value=n;
}
/* Forget everything about the player on this device, so the next person starts clean */
function clearDevice(){
  for(const k of['mrg-account','mrg-cloud','mrg-progress','mrg-daily','mrg-board','mrg-seen',...NAME_KEYS])try{localStorage.removeItem(k)}catch(e){}
}
async function sync(){
  const{F,auth,db}=await firebase(),u=auth.currentUser;
  if(!u){try{localStorage.removeItem('mrg-account')}catch(e){}return}
  let s=read();
  if(s.owner&&s.owner!==u.uid){s=fresh();for(const k of['mrg-daily','mrg-board'])try{localStorage.removeItem(k)}catch(e){}}
  s.owner=u.uid;takeDaily(s);save('mrg-progress',s);
  const ref=F.doc(db,'progress',u.uid);
  if(s.dirty){
    const{id,games,days,marks}=s,sent=JSON.stringify({games,days,marks});
    await F.setDoc(ref,{devices:{[id]:sent}},{merge:true});
    const now=read();
    if(now.id===id&&JSON.stringify({games:now.games,days:now.days,marks:now.marks})===sent){now.dirty=false;save('mrg-progress',now)}
  }
  const snap=await F.getDoc(ref),others={};
  if(snap.exists())for(const[k,v]of Object.entries(snap.data().devices||{}))if(k!==s.id)try{others[k]=JSON.parse(v)}catch(e){}
  save('mrg-cloud',others);
  const days=total().daily;
  if(Object.keys(days).length)save('mrg-daily',{...load('mrg-daily',{v:1}),days});
}
let timer=null,running=Promise.resolve();
const syncNow=()=>running=running.catch(()=>{}).then(sync);
const trySync=()=>syncNow().then(()=>true,()=>false);
function queueSync(){if(!FIREBASE||!account())return;clearTimeout(timer);timer=setTimeout(()=>syncNow().catch(()=>{}),1500)}

/* Returns the player, with name '' if they still have to choose one */
async function signIn(){
  const{U,F,auth,db}=await firebase();
  const p=new U.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  const u=(await U.signInWithPopup(auth,p)).user;
  return finishSignIn(F,db,u);
}
async function finishSignIn(F,db,u){
  const d=await F.getDoc(F.doc(db,'users',u.uid)),name=d.exists()?d.data().name:'';
  let synced=false;
  if(name){save('mrg-account',{uid:u.uid,name,board:d.data().board===true});putName(name);synced=await trySync();postBoards()}
  return{name,synced};
}
/* Someone who signed in but left before choosing a name */
async function resume(){
  const{F,auth,db}=await firebase();
  return auth.currentUser?finishSignIn(F,db,auth.currentUser):null;
}
/* The server refuses a name that belongs to someone else (firestore.rules), so two players can never share one */
async function setName(name){
  if(!NAME_RE.test(name))throw Object.assign(new Error('Use 3 to 12 letters or numbers, starting with a letter. No spaces.'),{friendly:true});
  const{F,auth,db}=await firebase(),uid=auth.currentUser.uid,key=name.toLowerCase();
  const me=F.doc(db,'users',uid),old=await F.getDoc(me),oldKey=old.exists()?old.data().key:'';
  if(key!==oldKey){
    const t=await F.getDoc(F.doc(db,'names',key));
    if(t.exists())throw Object.assign(new Error('That name is taken. Try another one.'),{friendly:true});
  }
  if(BLOCKED.test(key))throw Object.assign(new Error('Please choose a different name.'),{friendly:true});
  /* On the leaderboard, the player's entries take the new name in the same step */
  const board=old.exists()&&old.data().board===true,rows=board?await myRows(F,db,uid):[];
  const b=F.writeBatch(db);
  b.set(me,{name,key,...(board?{board}:{})});
  for(const r of rows)b.update(r.ref,{n:name});
  if(key!==oldKey){b.set(F.doc(db,'names',key),{uid});if(oldKey)b.delete(F.doc(db,'names',oldKey))}
  try{await b.commit()}
  catch(e){if(e.code==='permission-denied')throw Object.assign(new Error('That name was just taken. Try another one.'),{friendly:true});throw e}
  save('mrg-account',{uid,name,board});putName(name);forgetSeen();
  return{name,synced:await trySync()};
}
/* Throws if the latest progress could not be saved to the account first */
async function signOut(){
  const{U,auth}=await firebase();
  if(account()){await postBoards();await syncNow()}
  await U.signOut(auth);clearDevice();
}
async function deleteAccount(){
  const{U,F,auth,db}=await firebase();
  /* Google asks for a fresh sign-in before an account can be deleted. Do it first, so nothing is half deleted. */
  await U.reauthenticateWithPopup(auth.currentUser,new U.GoogleAuthProvider());
  clearTimeout(timer);await running.catch(()=>{});await posting.catch(()=>{});
  const u=auth.currentUser,me=F.doc(db,'users',u.uid),d=await F.getDoc(me),b=F.writeBatch(db);
  b.delete(F.doc(db,'progress',u.uid));
  if(d.exists()){
    if(d.data().board)for(const g of BOARDS)b.delete(rowRef(F,db,g,u.uid));
    b.delete(F.doc(db,'names',d.data().key));b.delete(me);
  }
  await b.commit();await U.deleteUser(u);clearDevice();
}

/* ---------- leaderboards ----------
   One entry per player on each board: /boards/{game or 'daily'}/scores/{uid}. A new day or week replaces the old entry,
   so nothing piles up. Only players who press "Join the leaderboard" are listed, and firestore.rules checks that too.
     n name, p day or week number, k sort key (higher is better), r right, w wrong, d metres, a accuracy %, t seconds
   k starts with p, so "today" or "this week" is simply everything from p*unit upwards, with no index to set up.
   The scoring below must match firestore.rules. */
const BOARDS=['daily','iq','maths','jee','neet','cat','law','upsc','csat','geo','hstry','english','fmm','llm','science','sports','ssc'];
/* Player names are public on the leaderboard. Keep this list the same as in firestore.rules. */
const BLOCKED=/fuck|bitch|cunt|whore|slut|nigger|nigga|sexy|chutiy|madarchod|bhenchod|behenchod|bhosdi|gaandu/;
const DAY=864e5,UNIT={daily:1e6,week:1e9};
const indiaNow=()=>Date.now()+198e5;
const dayNo=()=>Math.floor(indiaNow()/DAY);
const weekNo=()=>Math.floor((indiaNow()/DAY-4)/7); /* weeks start on Monday */
const period=g=>g==='daily'?dayNo():weekNo();
const unit=g=>g==='daily'?UNIT.daily:UNIT.week;
const rowRef=(F,db,g,uid)=>F.doc(db,'boards',g,'scores',uid);
const myRows=async(F,db,uid)=>(await Promise.all(BOARDS.map(g=>F.getDoc(rowRef(F,db,g,uid))))).filter(x=>x.exists());

function dailyRow(p,rec){
  const r=[...rec.r].filter(x=>x==='1').length,t=Math.min(999,Math.max(1,Math.round(rec.t)));
  return{p,r,t,k:p*UNIT.daily+r*1000+999-t};
}
function gameRow(p,d,r,w,ms){
  const t=Math.min(9999,Math.max(1,Math.round(ms/1000))),a=Math.floor(100*r/(r+w));
  return{p,d,r,w,a,t,k:p*UNIT.week+d*1e6+a*1e4+9999-t};
}
/* This device remembers its best result on each board, also for guests, so it counts if they join later.
   mrg-board = {jee:{p,k,...,sent:1}}. sent means the server has it, or a better one. */
const best=()=>load('mrg-board',{});
function keep(g,row){
  const b=best(),old=b[g];
  if(!row.r||old&&old.k>=row.k||g==='daily'&&old&&old.p===row.p)return false;
  b[g]=row;save('mrg-board',b);return true;
}
function keepDaily(){
  const rec=(load('mrg-daily',{}).days||{})[today()];
  if(rec&&rec.done&&/^[01]{10}$/.test(rec.r))keep('daily',dailyRow(dayNo(),rec));
}
async function boardRace(r){
  const c=n=>lastRace.filter(x=>x.res===n).length;
  const right=c('right'),fresh=right>0&&keep(GAME,gameRow(weekNo(),r.d||0,right,c('wrong'),r.fin??r.t??0));
  showOnResult(GAME,fresh);
}
/* Send what the server does not have yet. Runs after a race and when a page opens, so a lost connection is no problem. */
let posting=Promise.resolve();
const postBoards=()=>posting=posting.catch(()=>{}).then(post).catch(()=>{});
async function post(){
  const a=account();if(!FIREBASE||!a||!a.board)return;
  keepDaily();
  const todo=Object.entries(best()).filter(([g,x])=>!x.sent&&x.p===period(g));if(!todo.length)return;
  const{F,auth,db}=await firebase(),u=auth.currentUser;if(!u||u.uid!==a.uid)return;
  for(const[g,x]of todo){
    const{sent,...row}=x,ref=rowRef(F,db,g,u.uid);let now=x;
    try{await F.setDoc(ref,{n:a.name,...row})}
    catch(e){
      if(e.code!=='permission-denied')throw e;
      /* Usually another device already sent a better result. Remember that one instead. */
      const d=await F.getDoc(ref);if(d.exists()&&d.data().p===x.p){const{n,...o}=d.data();now=o}
      /* Or they left the leaderboard on another device */
      else{
        const me=await F.getDoc(F.doc(db,'users',u.uid));
        if(!me.exists()||!me.data().board){save('mrg-account',{...a,board:false});return}
        continue; /* the server does not know this board yet (rules not published), so try again later */
      }
    }
    const b=best();if(b[g]&&b[g].k===x.k){b[g]={...now,sent:1};save('mrg-board',b)}
    forgetSeen(g);
  }
}
/* Lists are kept for two minutes, because every entry shown counts towards the free daily limit of the database */
function forgetSeen(g){const s=load('mrg-seen',{});for(const k in s)if(!g||k===g)delete s[k];save('mrg-seen',s)}
async function board(g){
  const p=period(g),a=account(),who=a&&a.board?a.uid:'',s=load('mrg-seen',{}),c=s[g];
  if(c&&c.p===p&&c.who===who&&Date.now()-c.at<12e4&&c.at<=Date.now())return c;
  await postBoards();
  const{F,db}=await firebase(),col=F.collection(db,'boards',g,'scores');
  const from=F.where('k','>=',p*unit(g)),desc=F.orderBy('k','desc');
  const top=(await F.getDocs(F.query(col,from,desc,F.limit(10)))).docs.map(d=>({id:d.id,...d.data()}));
  let me=top.find(x=>x.id===who)||null;
  if(!me&&who&&top.length===10){
    const d=await F.getDoc(rowRef(F,db,g,who));
    if(d.exists()&&d.data().p===p){
      me={id:who,...d.data()};
      const n=(await F.getCount(F.query(col,F.where('k','>',me.k),desc,F.limit(1000)))).data().count;
      me.rank=n>=1000?'1000+':n+1;
    }
  }
  /* The same result gets the same place */
  top.forEach((x,i)=>x.rank=i&&top[i-1].k===x.k?top[i-1].rank:i+1);
  const out={p,who,at:Date.now(),top,me};
  const all=load('mrg-seen',{});all[g]=out;save('mrg-seen',all);
  return out;
}
async function joinBoard(){
  const{F,auth,db}=await firebase(),u=auth.currentUser,a=account();
  if(!u||!a)throw Object.assign(new Error('Please sign in again on the My progress page.'),{friendly:true});
  if(BLOCKED.test(a.name.toLowerCase()))throw Object.assign(new Error('Please change your player name on the My progress page first.'),{friendly:true});
  await F.updateDoc(F.doc(db,'users',u.uid),{board:true});
  save('mrg-account',{...a,board:true});
  const b=best();for(const g in b)delete b[g].sent;save('mrg-board',b);
  forgetSeen();await postBoards();
}
/* Leaving removes every entry at once */
async function leaveBoard(){
  const{F,auth,db}=await firebase(),u=auth.currentUser,a=account();
  if(!u||!a)throw Object.assign(new Error('Please sign in again on the My progress page.'),{friendly:true});
  await posting.catch(()=>{});
  const b=F.writeBatch(db);
  b.update(F.doc(db,'users',u.uid),{board:false});
  for(const g of BOARDS)b.delete(rowRef(F,db,g,u.uid));
  await b.commit();
  save('mrg-account',{...a,board:false});forgetSeen();
}
/* The link under a finished race. It names the player's place when this race was their best of the week. */
async function showOnResult(g,fresh){
  if(!FIREBASE)return;
  let l=document.getElementById('mrgBoard');
  if(!l){
    const row=document.querySelector('#resOv .row');if(!row)return;
    const st=document.createElement('style');
    st.textContent='.mrgBoard{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:10px;font-weight:800;color:var(--ink)}';
    document.head.appendChild(st);
    l=document.createElement('a');l.id='mrgBoard';l.className='mrgBoard';l.href='../leaderboard/?game='+g;
    row.after(l);
  }
  const turn=l.dataset.turn=String(Math.random());
  l.textContent=g==='daily'?"🏆 See today's top players":"🏆 See this week's top players";
  const a=account();
  if(!fresh||!a||!a.board)return;
  await postBoards();
  try{
    const{me}=await board(g);
    if(me&&l.dataset.turn===turn)l.textContent=g==='daily'?`🏆 You are number ${me.rank} today`:`🏆 Your best this week. You are number ${me.rank}`;
  }catch(e){}
}

/* ---------- feedback ----------
   Anything with data-feedback opens the form in shared/feedback.js, which is only downloaded when it is needed */
const ROOT=new URL('./',document.currentScript.src);
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-feedback]');if(!b)return;
  e.preventDefault();
  if(window.Feedback){Feedback.open();return}
  const s=document.createElement('script');s.src=ROOT+'shared/feedback.js';
  s.onload=()=>Feedback.open();s.onerror=()=>s.remove();
  document.head.append(s);
});

/* ---------- on every page ---------- */
addEventListener('mrg-daily-done',e=>{
  takeDaily(read());queueSync();
  const d=e.detail,n=d&&Date.parse(d.day)/DAY;
  if(n)showOnResult('daily',keep('daily',dailyRow(n,d)));
});
document.addEventListener('DOMContentLoaded',()=>{
  const a=account();
  if(a)putName(a.name);
  const bar=document.querySelector('.hdrR');
  if(bar&&GAME){
    /* Only on the game's start screen: leaving in the middle of a race would lose it */
    const st=document.createElement('style');
    st.textContent='.mrgMe{display:inline-flex;align-items:center;min-height:40px;padding:6px 12px;border-radius:10px;font-size:14px;font-weight:800;text-decoration:none;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}body:has(#home.hide) .mrgMe{display:none}';
    document.head.appendChild(st);
    const l=document.createElement('a');l.className='mrgMe';l.href='../progress/';l.textContent='📈 '+(a?a.name:'My progress');
    bar.insertBefore(l,bar.querySelector('button'));
  }
  /* Ask for feedback at the end of a game's start screen and under the result of a race */
  if(GAME){
    const b=(cls,t)=>Object.assign(document.createElement('button'),{type:'button',className:cls,textContent:t});
    const about=document.querySelector('#home .about'),res=document.querySelector('#resOv .card');
    for(const[box,x]of[[about,b('alt','💬 Give feedback')],[res,b('alt mrgTell','💬 Tell us what you think')]])if(box){x.dataset.feedback='';box.append(x)}
    document.head.insertAdjacentHTML('beforeend','<style>#home .about{align-content:start}#resOv .mrgTell{min-height:44px;margin-top:6px;background:none;box-shadow:none;text-decoration:underline;text-underline-offset:4px}</style>');
  }
  postBoards();
  const s=read();if(a&&(s.dirty||s.owner!==a.uid))queueSync();
});

window.Player={enabled:!!FIREBASE,answers,race,mark,total,today,account,firebase,signIn,resume,setName,signOut,deleteAccount,sync:syncNow,board,joinBoard,leaveBoard};
})();
