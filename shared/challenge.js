/* "Challenge a friend", shared by every game.
   After a race the player can send a link that holds the race's seed and how they did. The friend who opens it
   races the same questions, for the same length of time, against a car that repeats the sender's race. No sign-in.

   The link: ?n=<name>&vs=1.<seed>.<check>.<moves>.<metres>.<time of last move>.<length of race>&car=<car from the garage>
     check   a short hash of the race's questions. If the question bank has changed since, the seed gives different
             questions, the hash no longer matches, and the friend is told so. The score to beat still works.
     moves   one character per question: right or not, and how long after the previous one, in steps of 2 seconds
   Everything in a link can be typed by hand, so read() checks all of it and names are only ever shown as text. */
(()=>{
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',STEP=2000,SEEN='mrg-raced';
const GAME=(location.pathname.match(/([a-z]+)-racing/)||[,'game'])[1];
const $=id=>document.getElementById(id);
const clock=ms=>{const s=Math.max(0,Math.round(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const hash=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return(h>>>0).toString(36)};
const check=set=>hash(JSON.stringify(set.map(q=>[q.lvl,q.q,q.opts,q.fig||'',q.memo?q.memo.h:''])));

/* Races finished on this device, so that nobody wins by racing the same questions twice */
const seen=()=>{try{const a=JSON.parse(localStorage.getItem(SEEN));return Array.isArray(a)?a:[]}catch(e){return[]}};
const mark=k=>{try{localStorage.setItem(SEEN,JSON.stringify([...seen().filter(x=>x!==k),k].slice(-300)))}catch(e){}};
const keyOf=seed=>GAME+seed.toString(36);

function packMoves(review){
  let at=0,out='';
  for(const r of review){const n=Math.max(0,Math.min(31,Math.round(r.at/STEP)-at));at+=n;out+=AB[n+(r.res==='right'?32:0)]}
  return out;
}
function read(){
  const U=new URLSearchParams(location.search),v=U.get('vs');if(v==null)return null;
  const m=/^1\.([0-9a-z]{1,7})\.([0-9a-z]{1,7})\.([\w-]{1,200})\.(\d{1,3})\.([0-9a-z]{1,5})\.([0-9a-z]{1,5})$/.exec(v);
  if(!m)return{bad:true};
  const n36=s=>parseInt(s,36),f={seed:n36(m[1]),check:m[2],moves:m[3],d:+m[4],t:n36(m[5]),e:n36(m[6])};
  if(f.d<1||f.d>100||f.t<1||f.t>f.e||f.e>3e6)return{bad:true};
  f.car=window.Garage?Garage.known(U.get('car')):'';
  f.n=(U.get('n')||'').replace(/\s+/g,' ').trim().slice(0,12)||'Your friend';
  return f;
}

/* o: {title, goal, levels, buildSet, race(friend)} from the game */
window.Challenge={open(o){
  let friend=read(),card=null;
  if(friend&&!friend.bad){friend.set=o.buildSet(friend.seed);friend.same=check(friend.set)===friend.check}
  const score=f=>f.d>=o.goal?`finished ${o.goal} m in ${clock(f.t)}`:`drove ${f.d} m in ${clock(f.e)}`;

  /* ---------- the card a friend sees when they open the link ---------- */
  function paint(){
    if(!friend)return;
    if(!card){
      card=document.createElement('div');card.className='card stack';card.id='chCard';
      card.innerHTML='<h2></h2><p></p><div class="chName"><label for="chName">Your name (it goes on your car)</label><input id="chName" maxlength="12" autocomplete="nickname"></div><button class="go"></button>';
      $('home').prepend(card);
      if(!friend.bad)gaTrack('challenge_open',{same_questions:friend.same});
    }
    const say=(h,p,b)=>{card.querySelector('h2').textContent=h;card.querySelector('p').textContent=p;card.querySelector('button').textContent=b},btn=card.querySelector('button');
    if(friend.bad){
      say('This challenge link is incomplete','Ask your friend to send it again. You can still race below.','');
      btn.classList.add('hide');card.querySelector('.chName').classList.add('hide');return;
    }
    const again=seen().includes(keyOf(friend.seed)),name=$('nameIn').value.trim();
    card.querySelector('.chName').classList.toggle('hide',!!name);
    if(again)say(`You have already raced ${friend.n==='Your friend'?'these questions':friend.n+"'s questions"}`,'You can run them again for practice. For a fair rematch, start a new race below and send your own challenge.','Practise them again');
    else{
      const time=friend.d<o.goal?`the same ${clock(friend.e)} on the clock`:'';
      say(`${friend.n} challenges you!`,`${friend.n} ${score(friend)}. `+
        (friend.same?`You get the same questions${time&&' and '+time}. `:`This game's questions have changed since then, so yours will be different.${time&&' You get '+time+'.'} `)+
        (time?'Get further to win.':`Reach ${o.goal} m faster to win.`),
        `Race ${friend.n==='Your friend'?'your friend':friend.n}`);
    }
    btn.onclick=()=>{const n=$('chName').value.trim();if(n&&!$('nameIn').value.trim())$('nameIn').value=n;friend.again=seen().includes(keyOf(friend.seed));o.race(friend)};
  }

  /* ---------- the friend's car: [milliseconds, metres] for each move ---------- */
  function moves(f){
    const out=[];let at=0,d=0;
    [...f.moves].forEach((c,i)=>{
      const v=AB.indexOf(c);at+=(v&31)*STEP;
      if(v>31&&f.set[i]){d+=o.levels[f.set[i].lvl].m;if(d<f.d&&at<f.t)out.push([at,d])}
    });
    return[...out,[f.t,f.d]];
  }

  /* ---------- the buttons on the result screen ----------
     r: {seed, set, review, name, d, t, fin, end, duel, won}, or null when the player only watched */
  function result(r){
    let box=$('chBox');
    if(!box){
      box=document.createElement('div');box.id='chBox';box.className='chRow';
      box.innerHTML='<button class="go" id="chSend">Challenge a friend</button><button class="alt" id="chCopy">Copy link</button>';
      $('podium').after(box);
    }
    const again=!!r&&seen().includes(keyOf(r.seed));
    if(r)mark(keyOf(r.seed));
    $('againBtn').textContent=r&&r.duel?'New race':'Race again';
    box.classList.toggle('hide',!r||r.d<1||again);
    $('againBtn').className=box.classList.contains('hide')?'go':'alt';
    if(!r||r.d<1)return;
    if(again){$('resNote').textContent='You had seen these questions before, so this one was practice.';return}
    const t=Math.max(1,Math.round(r.fin??r.t)),e=Math.max(t,Math.round(r.fin??r.end)),n=r.name&&r.name!=='You'?r.name:'';
    const link=location.origin+location.pathname.replace(/[^/]*$/,'')+'?'+new URLSearchParams({...(n?{n}:{}),
      vs:[1,r.seed.toString(36),check(r.set),packMoves(r.review)||'A',r.d,t.toString(36),e.toString(36)].join('.'),...(window.Garage&&Garage.car()?{car:Garage.car()}:{})});
    const me={d:r.d,t,e},vs=r.duel?(r.won?`I beat ${r.duel.n==='Your friend'?'my friend':r.duel.n}! `:''):'';
    const text=`🏁 ${o.title}\n${vs}I ${score(me)}. Can you beat me on the same questions?\n${link}`;
    $('chSend').onclick=()=>{gaTrack('share',{method:'whatsapp',content_type:'challenge'});window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener')};
    $('chCopy').textContent='Copy link';
    $('chCopy').onclick=async()=>{gaTrack('share',{method:'copy_link',content_type:'challenge'});try{await navigator.clipboard.writeText(text);$('chCopy').textContent='Copied!'}catch(x){$('chCopy').textContent='Could not copy'}setTimeout(()=>$('chCopy').textContent='Copy link',1800)};
  }
  paint();
  document.addEventListener('DOMContentLoaded',paint); /* player.js fills in a signed-in player's name then */
  return{paint,moves,result,clock};
}};

document.head.insertAdjacentHTML('beforeend',`<style>
#chCard{grid-column:1/-1}#chCard p{margin:0;max-width:60ch}#chCard button{justify-self:start}
#chBox{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 10px}#chSend{flex:2 1 190px}#chCopy{flex:1 1 110px}
@media(max-width:640px){#chCard button{justify-self:stretch}}
</style>`);
})();
