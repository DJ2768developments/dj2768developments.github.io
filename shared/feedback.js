/* The feedback form, shared by every page: stars, a few words, and a name if the player wants to give one.
   Any element with the attribute data-feedback opens it in a window on top of the page. On /feedback/ it is part of the page.
   player.js adds the buttons to the games, and loads this file the first time a player presses one.
   Reviews are saved in Firestore under /feedback and can only be read by the site's owner, on /feedback/read/.
   The limits below must match firestore.rules. */
(()=>{
if(window.Feedback)return;
const MAX=1000,MAIL='jyotirdev2427@gmail.com';
const PAGE=(location.pathname.match(/\/([a-z]+)-racing\//)||location.pathname.match(/\/(daily|leaderboard|progress|privacy)\//)||[,'home'])[1];
const read=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}};
const keep=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
const track=(n,p)=>{if(window.gaTrack)gaTrack(n,p)};
const WORDS=['','Bad','Not great','Okay','Good','Great'];

document.head.insertAdjacentHTML('beforeend',`<style>
.fbWin{width:min(480px,100% - 24px);max-height:calc(100dvh - 24px);margin:auto;padding:0;border:0;border-radius:24px;background:var(--card,var(--panel));color:var(--ink);overflow:auto;overscroll-behavior:contain}
.fbWin::backdrop{background:#120c24b0}
.fbF{display:grid;gap:14px;padding:20px;font:400 16px/1.45 var(--text);text-align:left}
.fbF *{box-sizing:border-box}
.fbF h2{margin:0;font:400 1.5rem/1.15 var(--head);text-wrap:balance}.fbF p{margin:0}
.fbTop{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.fbF fieldset{border:0;margin:0;padding:0;min-width:0}.fbF legend,.fbF .fbL{display:block;padding:0;margin:0 0 6px;font-weight:700}
.fbF .fbL small,.fbF .fbNote{font-weight:400;font-size:.9rem;color:var(--muted,var(--mute))}
.fbStars{display:flex;align-items:center;gap:2px}
.fbStars label{position:relative;display:grid;place-items:center;width:46px;height:48px;margin:0;cursor:pointer;color:#8b8fa3}
.fbStars input{position:absolute;inset:0;width:100%;height:100%;min-height:0;margin:0;opacity:0;cursor:pointer}
.fbStars svg{width:38px;height:38px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round;pointer-events:none}
.fbStars label:has(input:checked),.fbStars label:has(~ label input:checked){color:#e09a00}
.fbStars label:has(input:checked) svg,.fbStars label:has(~ label input:checked) svg{fill:#ffc21f}
.fbStars label:has(input:focus-visible){outline:3px solid var(--bar,currentColor);outline-offset:-2px;border-radius:10px}
.fbStars output{margin-left:8px;font-weight:700}
.fbF textarea,.fbF input[type=text]{display:block;width:100%;min-height:50px;padding:11px 14px;border:2px solid var(--line);border-radius:14px;background:transparent;color:inherit;font:400 16px/1.45 var(--text)}
.fbF textarea{min-height:112px;resize:vertical}
.fbF ::placeholder{color:var(--muted,var(--mute));opacity:1}
.fbOk{display:flex;gap:12px;align-items:center;min-height:44px;margin:0;font-weight:400;cursor:pointer}
.fbOk input{flex:none;width:24px;height:24px;min-height:0;margin:0;accent-color:var(--bar)}
.fbF .fbGo,.fbF .fbAlt{display:inline-flex;align-items:center;justify-content:center;width:100%;min-height:54px;padding:10px 18px;border:0;border-radius:16px;font:700 1.05rem/1.2 var(--text);cursor:pointer;text-decoration:none;box-shadow:none}
.fbF .fbGo{background:var(--bar,var(--go));color:var(--on)}.fbF .fbGo:disabled{opacity:.55;cursor:default}
.fbF .fbAlt{background:transparent;color:inherit;box-shadow:inset 0 0 0 2px var(--line)}
.fbF .fbX{flex:none;width:44px;height:44px;min-height:0;margin:-8px -8px 0 0;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;font:400 1.7rem/1 var(--text);box-shadow:none;cursor:pointer}
.fbF .fbErr{font-weight:700}.fbF [hidden]{display:none!important}
</style>`);

const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.9 6.4.9-4.7 4.5 1.2 6.4L12 17.4l-5.7 3.1 1.2-6.4L2.8 9.6l6.4-.9z"/></svg>';
/* The privacy page sits next to player.js, whatever folder this page is in */
const HOME=new URL('../',document.currentScript.src);

function build(box,close){
  const f=document.createElement('form');f.className='fbF';f.noValidate=true;box.append(f);
  const head=t=>`<div class="fbTop"><h2 tabindex="-1">${t}</h2>${close?'<button type="button" class="fbX" aria-label="Close">×</button>':''}</div>`;
  f.addEventListener('click',e=>{if(e.target.closest('.fbX,.fbClose'))close()});
  function ask(){
    f.innerHTML=head('What do you think of Mind-Racing?')+`
<fieldset><legend>Your rating</legend><div class="fbStars">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="stars" value="${n}" aria-label="${n} star${n>1?'s':''}, ${WORDS[n]}">${STAR}</label>`).join('')}<output></output></div></fieldset>
<label><span class="fbL">What did you like, and what should be better?</span><textarea name="text" maxlength="${MAX}" rows="4"></textarea></label>
<label><span class="fbL">Your name <small>(optional)</small></span><input type="text" name="name" maxlength="24" autocomplete="nickname"></label>
<label class="fbOk"><input type="checkbox" name="show"><span>You can show my review and this name to other people</span></label>
<p class="fbErr" role="alert" hidden></p>
<button class="fbGo">Send my review</button>
<a class="fbAlt" hidden>Send it by email instead</a>
<p class="fbNote">Only the maker of this site can read it. <a href="${HOME}privacy/" target="_blank" rel="noopener">Privacy</a></p>`;
    f.text.value=read('mrg-feedback'); /* what the player had typed before, if it was not sent */
    const a=window.Player&&Player.account(),n=document.getElementById('nameIn');
    f.elements.name.value=a?a.name:n?n.value.trim():'';
  }
  ask();
  f.addEventListener('input',()=>{f.querySelector('output')&&(f.querySelector('output').value=WORDS[+f.stars.value]||'');keep('mrg-feedback',f.text&&f.text.value);say('')});
  const say=t=>{const e=f.querySelector('.fbErr');if(e){e.textContent=t;e.hidden=!t}};
  let busy=false;
  f.addEventListener('submit',async e=>{
    e.preventDefault();if(busy||!f.text)return;
    const stars=+f.stars.value,text=f.text.value.trim(),name=f.elements.name.value.trim(),show=f.show.checked;
    if(!stars){say('Please choose 1 to 5 stars.');f.querySelector('input').focus();return}
    if(text.length<3){say('Please write a few words.');f.text.focus();return}
    const b=f.querySelector('.fbGo');busy=b.disabled=true;b.textContent='Sending…';say('');
    try{
      const{F,db}=await Player.firebase();
      await F.addDoc(F.collection(db,'feedback'),{stars,text,name,show,page:PAGE,phone:matchMedia('(pointer:coarse)').matches,at:F.serverTimestamp()});
    }catch(err){
      console.warn(err);
      say(err.code==='permission-denied'?'Your review could not be saved here. Please send it by email.':'Your review was not sent. Check your internet and try again.');
      /* Never lose what a player wrote: email always works */
      const m=f.querySelector('.fbAlt');m.hidden=false;
      m.href=`mailto:${MAIL}?subject=${encodeURIComponent('Mind-Racing review')}&body=${encodeURIComponent(`${stars} of 5 stars\n\n${text}\n\n${name}`)}`;
      b.textContent='Try again';busy=b.disabled=false;return;
    }
    busy=false;keep('mrg-feedback','');track('feedback_sent',{stars,from:PAGE});
    f.innerHTML=head('Thank you!')+`<p>Your review was sent. It helps decide what to fix and build next.</p><button type="button" class="${close?'fbGo fbClose':'fbAlt fbMore'}">${close?'Done':'Write another review'}</button>`;
    f.querySelector('h2').focus();
  });
  f.addEventListener('click',e=>{if(e.target.closest('.fbMore'))ask()});
  return{f,ask};
}

let win=null,form=null;
function open(){
  if(!win){
    win=document.createElement('dialog');win.className='fbWin';win.setAttribute('aria-label','Give feedback');
    document.body.append(win);form=build(win,()=>win.close());
    win.addEventListener('click',e=>{if(e.target===win)win.close()});
    /* In a live room the host can start the next race while a player is writing. Get out of the way; the words are kept. */
    const res=document.getElementById('resOv');
    if(res)new MutationObserver(()=>{if(win.open&&res.classList.contains('hide')&&document.body.dataset.screen!=='home')win.close()}).observe(res,{attributes:true,attributeFilter:['class']});
  }else if(!form.f.text)form.ask();
  if(!win.open){win.showModal();win.scrollTop=0;track('feedback_open',{from:PAGE})}
}
window.Feedback={open,into:box=>build(box,null)};
})();
