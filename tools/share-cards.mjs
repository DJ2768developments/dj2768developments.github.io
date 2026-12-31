/* Draws the 1200 x 630 WhatsApp preview picture (share.jpg) for each game and the home page.
   Needs Playwright with Chromium. Run with:  node tools/share-cards.mjs [game ...]
   For a new game, add a line to CARDS. The colour and the car come from the game's icon.svg. */
import fs from 'fs';
import path from 'path';
import {createRequire} from 'module';
import {fileURLToPath} from 'url';
const {chromium}=createRequire(import.meta.url)('playwright');
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');

const CARDS={
  jee:['JEE Racing','Maths, Physics and Chemistry','How many diagonals does a hexagon have?'],
  neet:['NEET Racing','Physics, Chemistry and Biology','A deficiency of which vitamin causes rickets?'],
  cat:['CAT Racing','VARC, DILR and Quant','What is the unit digit of 7²³?'],
  csat:['CSAT Racing','UPSC Prelims Paper 2','How many squares of all sizes are there in a 3 × 3 grid?'],
  upsc:['UPSC Racing','General Studies for Prelims','Which river was called the ‘Sorrow of Bengal’?'],
  law:['LAW Racing','Constitution, cases and CLAT-style questions','Who is called the first citizen of India?'],
  geo:['GEO Racing','India and world geography','The Ganga is called by which name in Bangladesh?'],
  hstry:['HSTRY Racing','NCERT and Indian history','Which was the first metal that humans learnt to use?'],
  english:['ENGLISH Racing','For UPSC, CAT, CUET, CLAT and other exams','One word for a person who cannot read or write?'],
  fmm:['FMM Racing','Finance, markets and economics','Which animal stands for a rising stock market?'],
  science:['SCIENCE Racing','Physics, chemistry, biology and more','Which planet is called the Red Planet?'],
  ssc:['SSC &amp; BANK Racing','Quick maths, reasoning, banking and GK','What is 15% of 240?'],
  sports:['SPORTS Racing','Cricket, football, Olympics and more','How many players from one team are on a kabaddi mat?'],
  llm:['LLM Racing','Master of Laws: CUET PG, CLAT PG, AILET PG','Who gave the ‘pure theory’ of law?'],
  maths:['MATHS Racing','School maths, class 6 to 12','What is the HCF of 36 and 48?'],
  iq:['IQ Racing','Puzzles and brain teasers','2 → 5,  3 → 10,  4 → 17,  5 → ?'],
  home:['How fast is your brain?','Mind-Racing Games: free quiz races','See HOME below'],
};
const car=(x,y,s,c,glass)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 34C4 26 9 23 18 22L32 21L44 11C47 8 50 8 54 8L72 8C77 8 80 10 83 14L90 21C98 22 102 26 102 32L102 37L4 37Z" fill="${c}"/><path d="M46 12L54 12L54 21L37 21ZM58 12L71 12C74 12 76 13 78 16L82 21L58 21Z" fill="${glass}"/><circle cx="24" cy="38" r="8.5" fill="#111"/><circle cx="24" cy="38" r="3.5" fill="#ccc"/><circle cx="82" cy="38" r="8.5" fill="#111"/><circle cx="82" cy="38" r="3.5" fill="#ccc"/></g>`;

/* The home page's picture uses its own road scene and speed dial */
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(ROOT,f)).toString('base64');
const HOME=()=>{
  const dial=fs.readFileSync(path.join(ROOT,'index.html'),'utf8').match(/<div class="dial">([\s\S]*?<\/svg>)/)[1].replace('rotate(8deg)','rotate(120deg)');
  return `<!DOCTYPE html><meta charset="utf-8"><style>@font-face{font-family:"Russo One";src:url(${b64('shared/fonts/russo-one.woff2','font/woff2')})}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;color:#fff;font-family:"Russo One"}
.s{position:absolute;right:-190px;bottom:-60px;width:1390px}.c{position:absolute;left:545px;top:408px;width:300px}.g{position:absolute;inset:0;background:linear-gradient(90deg,#0f1420f2 22%,#0f142000 62%)}
h1{position:absolute;left:56px;top:70px;font:400 104px/1 "Russo One"}p{position:absolute;left:60px;top:420px;font-size:38px;line-height:1.25;color:#ffd23f}.q{display:none}.d svg{position:absolute;right:28px;bottom:28px;width:300px;height:154px}</style>
<img class="s" src="${b64('home/cnight.webp','image/webp')}"><img class="c" src="${b64('home/car-night.webp','image/webp')}"><div class="g"></div><h1>How fast<br>is your<br>brain?</h1><p>Free quiz races for<br>exams and fun</p><div class="q"></div><div class="d">${dial}</div>`;
};
function html(id){
  if(id==='home')return HOME();
  const [name,sub,q]=CARDS[id],svg=id==='home'?'':fs.readFileSync(path.join(ROOT,id+'-racing/icon.svg'),'utf8');
  const bg=id==='home'?'#ffd23f':svg.match(/rx="96" fill="(#\w+)"/)[1];
  const own=id==='home'?'#e63946':svg.match(/L4 37 Z" fill="(#\w+)"/)[1];
  return `<!DOCTYPE html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Russo+One&family=Inter:wght@600;800&display=block" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:${bg};color:#16181d;font-family:Inter,sans-serif;position:relative}
.t{padding:42px 60px 0}h1{font:400 100px/1 "Russo One",sans-serif;white-space:nowrap}p{font-weight:800;font-size:40px;line-height:1.2;margin-top:12px}
.q{position:absolute;left:60px;right:60px;top:232px;height:180px;display:flex;align-items:center;background:#fff;border-radius:28px;padding:0 44px;font-weight:800;font-size:52px;line-height:1.2;text-wrap:balance}
svg{position:absolute;left:0;bottom:0}</style>
<div class="t"><h1>${name}</h1><p>${sub}</p></div><div class="q">${q}</div>
<svg width="1200" height="184" viewBox="0 0 1200 184"><rect width="1200" height="184" fill="#30333b"/><rect width="1200" height="8" fill="#fff"/>
<defs><pattern id="f" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#fff"/><path d="M0 0h20v20H0zM20 20h20v20H20z" fill="#111"/></pattern></defs><rect x="1080" y="8" width="60" height="176" fill="url(#f)"/>
${car(60,40,2.4,id==='geo'?'#1d6fe0':'#2f80ed','#cfe8ff')}${car(400,40,2.4,'#f3f3f0','#8fb8d8')}${car(760,28,2.8,own==='#16181d'?'#e07a5f':own,'#cfe8ff')}</svg>`;
}
const want=process.argv.slice(2),b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});
for(const id of want.length?want:Object.keys(CARDS)){
  await p.setContent(html(id),{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);
  const fit=await p.evaluate(()=>document.fonts.check('100px "Russo One"')&&document.querySelector('h1').scrollWidth<=1080&&document.querySelector('p').offsetHeight<60&&document.querySelector('.q').scrollHeight<=180);
  const out=path.join(ROOT,id==='home'?'share.jpg':id+'-racing/share.jpg');
  await p.screenshot({path:out,type:'jpeg',quality:86});
  console.log(id,fit?'ok':'CHECK: text does not fit, or the font did not load',fs.statSync(out).size);
}
await b.close();
