/* Live rooms for all the games (see "Live rooms" in README). No sign-in and no server of our own:
   players talk through two free public MQTT servers. Every player uses BOTH at the same time, so a room keeps
   working when one server is slow, blocked or down, and friends always meet whichever server each of them can reach.

   Topics, under <game>racing/v2/<CODE>/ :
     g        the room: {id, st:'lobby'|'race', seed, v}
     p/<id>   one player: {n, j, d, fin, out, t, rid, v}. An empty message means that they left.
     h        "is anyone there?" Everyone answers with their player message.
   Each message carries a version v, so copies from the slower server and late messages are ignored.

   const NET=Rooms.open({game:'jee', me:()=>({...}), change(){...}}) */
window.Rooms=(()=>{
const SERVERS=(new URLSearchParams(location.search).get('broker')||'wss://broker.hivemq.com:8884/mqtt|wss://broker.emqx.io:8084/mqtt').split('|');
const BEAT=8000,      /* everyone repeats their player message this often */
  ASK=14000,          /* silent this long: ask for a sign of life */
  AWAY=25000,         /* silent this long: shown as offline */
  LOST=60000,         /* silent this long: the race stops waiting for them */
  FORGET=180000,      /* silent this long: off the list */
  DEAD=9000;          /* a server that hasn't passed our own message back by now is replaced by a fresh connection */
const PID=Math.random().toString(36).slice(2,10);

/* the small message at the top of the screen while the player is offline */
let pill=null,pillT=0;
function say(t,ms){
  if(!pill){if(!t)return;pill=document.createElement('div');pill.setAttribute('role','status');
    pill.style.cssText='position:fixed;left:50%;top:62px;transform:translateX(-50%);z-index:90;max-width:92vw;width:max-content;padding:9px 16px;border-radius:14px;background:#141520;color:#fff;font-weight:700;font-size:1rem;line-height:1.3;text-align:center;box-shadow:0 4px 14px #0005;pointer-events:none';
    document.body.append(pill)}
  clearTimeout(pillT);pill.textContent=t;pill.style.display=t?'':'none';
  if(ms)pillT=setTimeout(()=>say(''),ms);
}

function open({game,me,change}){
  let base='',links=[],peers=new Map(),left=new Map(),g=null,first=true,late=null,ver=0;
  let inRoom=false,downAt=0,timer=0,lastTick=0,lastBeat=0,lastAsk=0,lastReply=0,queued=false;
  const online=()=>links.some(k=>k.ok);
  const newer=(a,b)=>!b||a.v>b.v||(a.v===b.v&&a.id>b.id);
  function changed(){if(!queued){queued=true;setTimeout(()=>{queued=false;if(inRoom)change()},16)}}

  /* ---------- one connection to one server ---------- */
  function dial(k){
    clearTimeout(k.timer);
    let c;try{c=mqtt.connect(k.url,{clientId:'mr_'+PID+'_'+Math.random().toString(36).slice(2,6),keepalive:30,reconnectPeriod:0,connectTimeout:8000,clean:true})}
    catch(e){k.tries++;return}
    k.c=c;k.g=null;k.sent=0;k.limit=DEAD;
    c.on('error',()=>{});
    c.on('close',()=>drop(k,c));
    c.on('connect',()=>c.subscribe(base+'/#',{qos:1},(e,ok)=>{
      if(k.c!==c)return;
      if(e||(ok&&ok[0]&&ok[0].qos>2)){drop(k,c);return}
      const back=!online();k.ok=true;k.okAt=Date.now();
      if(back){for(const p of peers.values())p.seen=Date.now();if(inRoom&&downAt&&Date.now()-downAt>1500)say('Back online',1800);else say('');downAt=0}
      ask();if(inRoom)beat();
      /* by now the server has sent what it remembers of the room: update it if it missed something */
      setTimeout(()=>{if(k.c===c){k.ready=true;heal(k)}},1500);
      changed();
    }));
    c.on('message',(topic,buf,packet)=>{if(k.c!==c)return;k.sent=0;k.limit=DEAD;read(k,topic,buf,packet)});
  }
  function drop(k,c){
    if(k.c!==c)return;
    k.c=null;k.ok=k.ready=false;k.tries++;try{c.end(true)}catch(e){}
    if(!links.includes(k))return;
    if(!online()&&!downAt)downAt=Date.now();
    k.timer=setTimeout(()=>dial(k),Math.min(8000,700*1.6**Math.min(k.tries,8)));
    changed();
  }
  function send(k,topic,text,retain){
    if(!k.ok)return;
    try{k.c.publish(base+topic,text,{retain,qos:1});if(!k.sent)k.sent=Date.now()}catch(e){}
  }
  const all=(topic,text,retain)=>links.forEach(k=>send(k,topic,text,retain));
  function heal(k){if(inRoom&&g&&k.ready&&(!k.g||newer(g,k.g))){send(k,'/g',JSON.stringify(g),true);k.g=g}}

  /* ---------- messages ---------- */
  function read(k,topic,buf,packet){
    if(!topic.startsWith(base+'/'))return;
    const rest=topic.slice(base.length+1);let v=null;
    try{v=buf&&buf.length?JSON.parse(buf.toString()):null}catch(e){return}
    if(rest==='h'){
      if(v!==PID&&inRoom&&Date.now()-lastReply>500){lastReply=Date.now();beat()}
      return;
    }
    if(rest==='g'){
      if(!v||typeof v!=='object'||!Number.isFinite(v.v))return;
      if(newer(v,k.g))k.g=v;
      if(!newer(v,g))return;
      if(first&&v.st==='race')late=v.id;
      first=false;g=v;
    }else if(rest.startsWith('p/')){
      const id=rest.slice(2);if(id===PID)return;
      const p=peers.get(id);
      if(!v){if(p){left.set(id,p.s.v);peers.delete(id)}}
      else{
        if(typeof v.n!=='string'||!Number.isFinite(v.v)||v.v<=(left.get(id)??-1))return;
        /* what the server remembers is no proof that the player is still there: they get a few seconds to answer */
        const seen=packet&&packet.retain?0:Date.now();
        if(!p)peers.set(id,{s:v,seen:seen||Date.now()-AWAY+6000});
        else{if(v.v>p.s.v)p.s=v;if(seen)p.seen=seen}
      }
    }else return;
    changed();
  }
  function beat(){lastBeat=Date.now();all('/p/'+PID,JSON.stringify({...me(),v:ver}),true)}
  function ask(){lastAsk=Date.now();all('/h',JSON.stringify(PID),false)}

  /* ---------- the clock ---------- */
  const silent=p=>online()?Date.now()-p.seen:downAt?Date.now()-downAt:0; /* offline ourselves: nobody can be heard, so nobody is blamed */
  function tick(){
    const now=Date.now(),slept=now-lastTick>9000;lastTick=now;
    if(slept){wake();return}
    for(const k of links)if(k.ok&&k.sent&&now-k.sent>k.limit){const c=k.c;k.tries=0;drop(k,c);clearTimeout(k.timer);dial(k)}
    if(!inRoom)return;
    if(now-lastBeat>=BEAT){beat();links.forEach(heal)}
    if(now-lastAsk>6000&&[...peers.values()].some(p=>{const s=now-p.seen;return s>ASK&&s<FORGET}))ask();
    if(!online()&&downAt&&now-downAt>1500)say("You're offline. Reconnecting…");
    change();
  }
  /* the phone was asleep, or the player came back from another app: check every connection at once */
  function wake(){
    if(!links.length)return;
    lastTick=Date.now();for(const p of peers.values())p.seen=Math.max(p.seen,Date.now()-AWAY+8000);
    for(const k of links){if(!k.c){k.tries=0;dial(k)}else if(k.ok)k.limit=4000}
    ask();if(inRoom)beat();
  }
  addEventListener('online',wake);
  addEventListener('offline',()=>links.forEach(k=>k.c&&drop(k,k.c)));
  addEventListener('pageshow',e=>{if(e.persisted&&inRoom){ver=Math.max(ver+1,Date.now());wake()}});
  addEventListener('pagehide',()=>{if(inRoom)all('/p/'+PID,'',true)});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});

  function close(){
    clearInterval(timer);inRoom=false;say('');
    const old=links;links=[];
    for(const k of old){clearTimeout(k.timer);const c=k.c;k.c=null;k.ok=false;if(c)setTimeout(()=>{try{c.end(true)}catch(e){}},400)}
    peers=new Map();g=null;downAt=0;
  }
  return{
    id:PID,online,
    game:()=>g,
    late:()=>late,
    /* everyone else in the room. away: shown as offline. lost: not waited for. gone: off the list */
    peers:()=>[...peers].map(([id,p])=>{const s=silent(p);return{id,s:p.s,away:s>AWAY,lost:s>LOST,gone:online()&&s>FORGET}}),
    /* 'ok', 'offline', 'none' (no such room) or 'taken' (someone has this code already) */
    async find(code,creating){
      close();
      base=game+'racing/v2/'+code;left=new Map();first=true;late=null;ver=Date.now();
      const mine=links=SERVERS.map(url=>({url,c:null,ok:false,ready:false,tries:0,sent:0,limit:DEAD,g:null,timer:0,okAt:0}));
      lastTick=Date.now();timer=setInterval(tick,1000);mine.forEach(dial);
      const t0=Date.now();let found=0,res='';
      while(!res){
        await new Promise(r=>setTimeout(r,80));
        if(links!==mine)return'closed';
        const now=Date.now(),up=mine.filter(k=>k.ok);
        if(!found&&(g||peers.size))found=now;
        if(!up.length){if(now-t0>20000||mine.every(k=>k.tries>2))res='offline'}
        else if(creating){if(found)res='taken';else if(up.some(k=>now-k.okAt>800))res='ok'}
        else if(found){if(now-found>(g?350:1200))res='ok'}
        /* only say "no such room" once every server has answered or failed */
        else if(mine.every(k=>k.ready||(!k.ok&&k.tries>0))&&now-t0>2500||now-t0>15000)res='none';
      }
      if(res!=='ok')close();
      return res;
    },
    enter(){inRoom=true;this.put()},
    /* tell everyone about a change in me() */
    put(){if(inRoom){ver=Math.max(ver+1,Date.now());beat()}},
    set(x){g={...x,v:Math.max(Date.now(),(g?g.v:0)+1)};first=false;links.forEach(k=>{if(k.ok){send(k,'/g',JSON.stringify(g),true);k.g=g}})},
    leave(){
      if(inRoom){all('/p/'+PID,'',true);if(!peers.size)all('/g','',true)}
      close();
    }
  };
}
return{open};
})();
