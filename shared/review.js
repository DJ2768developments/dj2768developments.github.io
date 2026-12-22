/* Extras for the "Your answers" screen, shared by every game:
   a short explanation under each answer, and a small "Report" button.
   Explanations live in <game>/explain.js, keyed by explainKey(question, right answer).
   Reports arrive in Google Analytics as the event "report_question"; the page title of the event holds the details. */
(()=>{
const DATA=window.EXPLAIN||{};
/* FNV-1a hash of "question|answer", in base 36 */
window.explainKey=(q,a)=>{const s=q+'|'+a;let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return(h>>>0).toString(36)};
/* DATA is either a plain table, or a table plus a function `make` for games whose questions are generated */
window.explainFor=r=>DATA[explainKey(r.q,r.a)]||(window.EXPLAIN_MAKE?EXPLAIN_MAKE(r):'')||'';

const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const REASONS=['Wrong answer','Unclear question','Bad explanation'];
const GAME=(location.pathname.match(/([a-z]+)-racing/)||[,'game'])[1];
const KEY='mind-racing-reports';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(x){return[]}};
const idOf=r=>GAME+':'+explainKey(r.q,r.figs?'':r.a);
const DONE='<span class="repDone">Reported. Thank you!</span>';

let shown=[];
/* Called once for every row of the list, in order */
window.revExtra=(r,i)=>{
  shown[i]=r;
  let why='';try{why=explainFor(r)}catch(x){}
  return(why?`<div class="why">${e(why)}</div>`:'')+`<div class="rep" data-i="${i}">${load().includes(idOf(r))?DONE:'<button type="button" class="repOpen">Report</button>'}</div>`;
};

document.head.insertAdjacentHTML('beforeend',`<style>
.revList .why{margin-top:8px;padding-top:8px;border-top:1px solid rgba(127,127,127,.25);font-size:15px;line-height:1.45;color:var(--mute);overflow-wrap:anywhere}
.revList .rep{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px;margin:2px 0 -6px;font-size:13px;color:var(--mute)}
.revList .rep button{min-height:40px;padding:4px 8px;font-size:13px;font-weight:600;background:transparent;color:var(--mute);box-shadow:none;text-decoration:underline;text-underline-offset:3px}
.revList .rep .repWhy{padding:4px 12px;border-radius:999px;text-decoration:none;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(127,127,127,.5)}
.revList .repDone{padding:10px 8px}
</style>`);

document.addEventListener('click',ev=>{
  const b=ev.target.closest&&ev.target.closest('.rep button');if(!b)return;
  const box=b.parentElement,r=shown[+box.dataset.i];if(!r)return;
  if(b.classList.contains('repOpen')){
    box.innerHTML='<span>What is wrong?</span>'+REASONS.map(t=>`<button type="button" class="repWhy">${t}</button>`).join('');
    box.querySelector('button').focus();return;
  }
  const reason=b.textContent,id=idOf(r);
  gaTrack('report_question',{report_reason:reason,question_id:id,question:r.q.slice(0,100),
    page_title:`REPORT ${GAME.toUpperCase()} | ${reason} | ${r.q.replace(/\s+/g,' ').slice(0,190)} | Answer: ${r.figs?'(picture)':String(r.a).slice(0,60)}`});
  try{localStorage.setItem(KEY,JSON.stringify([...load().filter(x=>x!==id),id].slice(-500)))}catch(x){}
  box.innerHTML=DONE;
});
})();
