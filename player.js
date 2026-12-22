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
function answers(list){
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
}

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
  const s=takeDaily(read()),out={games:{},days:{},daily:{}};
  for(const x of [s,...Object.values(load('mrg-cloud',{}))]){
    for(const k in x.games){
      const a=x.games[k],g=out.games[k]=out.games[k]||{races:0,wins:0,best:0,topics:{}};
      g.races+=a.races;g.wins+=a.wins;g.best=Math.max(g.best,a.best);
      if(a.time)g.time=Math.min(g.time||Infinity,a.time);
      if(a.iq)g.iq=Math.max(g.iq||0,a.iq);
      for(const t in a.topics){const o=g.topics[t]=g.topics[t]||[0,0,0];a.topics[t].forEach((n,i)=>o[i]+=n)}
    }
    for(const k in x.days){const o=out.days[k]=out.days[k]||[0,0];x.days[k].forEach((n,i)=>o[i]+=n)}
    out.daily=mergeDays(out.daily,(x.marks||{}).daily||{});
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
  for(const k of['mrg-account','mrg-cloud','mrg-progress','mrg-daily',...NAME_KEYS])try{localStorage.removeItem(k)}catch(e){}
}
async function sync(){
  const{F,auth,db}=await firebase(),u=auth.currentUser;
  if(!u){try{localStorage.removeItem('mrg-account')}catch(e){}return}
  let s=read();
  if(s.owner&&s.owner!==u.uid){s=fresh();try{localStorage.removeItem('mrg-daily')}catch(e){}}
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
  if(name){save('mrg-account',{uid:u.uid,name});putName(name);synced=await trySync()}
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
  const b=F.writeBatch(db);
  b.set(me,{name,key});
  if(key!==oldKey){b.set(F.doc(db,'names',key),{uid});if(oldKey)b.delete(F.doc(db,'names',oldKey))}
  try{await b.commit()}
  catch(e){if(e.code==='permission-denied')throw Object.assign(new Error('That name was just taken. Try another one.'),{friendly:true});throw e}
  save('mrg-account',{uid,name});putName(name);
  return{name,synced:await trySync()};
}
/* Throws if the latest progress could not be saved to the account first */
async function signOut(){
  const{U,auth}=await firebase();
  if(account())await syncNow();
  await U.signOut(auth);clearDevice();
}
async function deleteAccount(){
  const{U,F,auth,db}=await firebase();
  /* Google asks for a fresh sign-in before an account can be deleted. Do it first, so nothing is half deleted. */
  await U.reauthenticateWithPopup(auth.currentUser,new U.GoogleAuthProvider());
  clearTimeout(timer);await running.catch(()=>{});
  const u=auth.currentUser,me=F.doc(db,'users',u.uid),d=await F.getDoc(me),b=F.writeBatch(db);
  b.delete(F.doc(db,'progress',u.uid));
  if(d.exists()){b.delete(F.doc(db,'names',d.data().key));b.delete(me)}
  await b.commit();await U.deleteUser(u);clearDevice();
}

/* ---------- on every page ---------- */
addEventListener('mrg-daily-done',()=>{takeDaily(read());queueSync()});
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
  const s=read();if(a&&(s.dirty||s.owner!==a.uid))queueSync();
});

window.Player={enabled:!!FIREBASE,answers,race,total,today,account,firebase,signIn,resume,setName,signOut,deleteAccount,sync:syncNow};
})();
