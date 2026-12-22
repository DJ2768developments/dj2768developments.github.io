/* Three layouts to choose from (trial pages only). Load it right after race.js; the page sets LOOK_N to 1, 2 or 3. */
{
const N=window.LOOK_N,$=id=>document.getElementById(id),B=document.body,GAME=location.pathname.match(/([a-z]+)-racing/)[1];
B.classList.add('l'+N);
$('home').querySelector('.first').insertAdjacentHTML('beforeend',`<div class="pick"><span>Compare the three looks</span><div>${[1,2,3].map(i=>`<a href="look-${i}.html"${i===N?' aria-current="true"':''}>Look ${i}</a>`).join('')}</div><div>${['jee','neet'].map(g=>`<a href="../${g}-racing/look-${N}.html"${g===GAME?' aria-current="true"':''}>${g.toUpperCase()}</a>`).join('')}</div></div>`);
if(N===3){B.insertAdjacentHTML('beforeend','<div id="rew" aria-hidden="true"><b></b><span></span></div>');Look.wait=1500}
const say=(a,b)=>{if(N===3){$('rew').children[0].textContent=a;$('rew').children[1].textContent=b}};

/* The question is as big as the screen allows. For a very long one the road gets smaller first, then the page scrolls. */
const race=$('race'),card=$('qcard'),phone=matchMedia('(max-width:900px)');
function fit(){
  const box=$('opts'),btns=[...box.children];
  if(card.classList.contains('hide')||!btns.length)return;
  B.classList.remove('tight');race.classList.remove('over');for(const k of['--qs','--as','--bh'])card.style.removeProperty(k);
  if(!phone.matches){if(card.offsetHeight>innerHeight-170)card.style.setProperty('--qs','20px');return}
  const put=(k,v)=>card.style.setProperty(k,v+'px'),ok=()=>card.scrollHeight<=card.clientHeight+1;
  const set=s=>{
    put('--qs',s);
    /* answers side by side must not break a word: smaller letters first, then one below the other */
    let a=Math.max(17,Math.min(24,Math.round(s*.8)));put('--as',a);
    while(box.classList.contains('short')&&btns.some(b=>b.scrollWidth>b.clientWidth)){if(a<=17){box.classList.remove('short');break}put('--as',--a)}
  };
  const short=box.classList.contains('short'),sizes=[...[0,2,4,6,8].map(i=>[(innerWidth>600?36:30)-i,false]),...[26,24,22,20,18].map(s=>[s,true])];
  let fits=false;
  for(const [s,tight] of sizes){B.classList.toggle('tight',tight);box.classList.toggle('short',short);set(s);if(fits=ok())break}
  race.classList.toggle('over',!fits);
  /* free space goes to the answer buttons */
  if(fits){
    const base=card.querySelector('.base'),rows=box.classList.contains('short')?2:btns.length;
    const free=base.getBoundingClientRect().top-box.getBoundingClientRect().bottom-10,h=btns[0].offsetHeight;
    put('--bh',Math.floor(Math.max(h,Math.min(rows===2?96:78,h+Math.max(0,free)/rows))));
  }
}
addEventListener('resize',fit);
const was={...Look};let d0=0,streak=0;
Look.options=box=>{was.options(box);B.classList.remove('drive');fit()};
Look.start=(...a)=>{d0=0;streak=0;say('Ready?','First to 100 m wins');was.start(...a);if(N===3)B.classList.add('drive')};
Look.speed=s=>{streak=s;was.speed(s)};
Look.track=list=>{
  const me=list.find(p=>p.me),d=me?me.d:0;
  if(d>d0&&B.dataset.screen==='race'){say('+'+(d-d0)+' m',streak>1?`🔥 ${streak} in a row`:'Correct!');B.classList.add('drive')}
  d0=d;was.track(list);
  if(card.classList.contains('hide'))B.classList.add('drive');
};
}
