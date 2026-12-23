/* Short working for "Your answers" and Daily Race.
   Maths questions are generated, so the working is made from the question text.
   One rule per kind of question: [pattern, (match, answer) => working]. If you add a new
   kind of question in index.html, add a rule here too. Answers without a rule just show no working. */
window.EXPLAIN={};
(()=>{
const num=s=>+String(s).replace(/−/g,'-');
const N=n=>n<0?'−'+(-n):String(n);
const P=n=>n<0?'('+N(n)+')':String(n);                    /* for use after a sign: 3 × (−2) */
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup=n=>[...String(n)].map(c=>c==='-'?'⁻':SUP[c]).join('');
const unsup=s=>+[...s].map(c=>SUP.indexOf(c)).join('');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const F=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return N(n)+(d===1?'':'/'+d)};
const dec=x=>String(+x.toFixed(6));
const fact=n=>n<=1?1:n*fact(n-1);
const list=s=>s.split(', ').map(num);
/* join signed numbers: [8,-6,5] is "8 − 6 + 5" */
const join=a=>a.length?a.map((v,i)=>i?(v<0?' − ':' + ')+Math.abs(v):N(v)).join(''):'0';
/* "2x² − 3x + 5" is {2:2, 1:−3, 0:5} */
function terms(s){
  const c={};
  for(const m of s.replace(/ /g,'').matchAll(/([+−]?)(\d*)(x?)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)/g)){
    if(!m[2]&&!m[3])continue;
    const p=m[3]?(m[4]?unsup(m[4]):1):0;c[p]=(c[p]||0)+(m[1]==='−'?-1:1)*(m[2]?+m[2]:1);
  }
  return c;
}
const put=(c,k)=>join(Object.keys(c).map(Number).sort((a,b)=>b-a).map(p=>c[p]*k**p));
const at=(c,k)=>Object.keys(c).reduce((s,p)=>s+c[p]*k**p,0);
/* number in front of a letter: coef("3x − y", "y") is −1 */
function coef(s,v){const m=s.replace(/ /g,'').match(new RegExp('([+−]?)(\\d*)'+v));return m?(m[1]==='−'?-1:1)*(m[2]?+m[2]:1):0}
const tail=s=>{const m=s.replace(/ /g,'').match(/([+−]?\d+)$/);return m?num(m[1].replace('+','')):0};
const poly=c=>Object.keys(c).map(Number).sort((a,b)=>b-a).filter(p=>c[p]).map((p,i)=>{
  const v=c[p],n=Math.abs(v);return(i?(v<0?' − ':' + '):v<0?'−':'')+(n===1&&p?'':n)+(p?'x'+(p>1?sup(p):''):'')}).join('')||'0';
const less=k=>k<0?`x + ${-k}`:`x − ${k}`;
const falling=(n,r)=>Array.from({length:r},(_,i)=>n-i).join(' × ');
const hyp=(a,b)=>Math.round(Math.sqrt(a*a+b*b));
const pts=s=>[...s.matchAll(/\(([^()]+)\)/g)].map(m=>list(m[1]));

const VALUES={
  sin:'For 0°, 30°, 45°, 60°, 90°, sin is 0, 1/2, 1/√2, √3/2, 1.',
  cos:'For 0°, 30°, 45°, 60°, 90°, cos is 1, √3/2, 1/√2, 1/2, 0.',
  tan:'For 0°, 30°, 45°, 60°, tan is 0, 1/√3, 1, √3.',
  sec:'sec is 1 ÷ cos.',cosec:'cosec is 1 ÷ sin.',cot:'cot is 1 ÷ tan.'
};
/* questions picked from a fixed list */
const FIXED={
  '(1 + tan²θ)·cos²θ':'1 + tan²θ = sec²θ, and sec²θ × cos²θ = 1.',
  'sec²θ − tan²θ':'This comes from 1 + tan²θ = sec²θ.',
  'cosec²θ − cot²θ':'This comes from 1 + cot²θ = cosec²θ.',
  'sin²θ + cos²θ':'This is Pythagoras’ theorem in a triangle with longest side 1.',
  '2 sin 30°·cos 30°':'2 × 1/2 × √3/2. It is also sin 60°.',
  'sin 60°·cos 30° + cos 60°·sin 30°':'√3/2 × √3/2 + 1/2 × 1/2 = 3/4 + 1/4.',
  '(1 − cos²θ)·cosec²θ':'1 − cos²θ = sin²θ, and sin²θ × cosec²θ = 1.',
  'tan 45° + sin 30°':'1 + 1/2.',
  'sin²45° + cos²60°':'1/2 + 1/4.',
  'd/dx (sin x) at x = 0':'The derivative is cos x, and cos 0 = 1.',
  'd/dx (cos x) at x = π/2':'The derivative is −sin x, and sin π/2 = 1.',
  'd/dx (eˣ) at x = 0':'eˣ is its own derivative, and e⁰ = 1.',
  'd/dx (log x) at x = 1':'The derivative is 1/x.',
  'd/dx (tan x) at x = 0':'The derivative is sec² x, and sec 0 = 1.',
  'd/dx (x eˣ) at x = 0':'Product rule: eˣ + x eˣ. At 0 this is 1 + 0.',
  'd/dx (sin² x) at x = π/4':'The derivative is 2 sin x cos x = sin 2x, and sin π/2 = 1.',
  'd/dx (log x) at x = 2':'The derivative is 1/x.',
  'd/dx (√x) at x = 4':'The derivative is 1/(2√x) = 1/(2 × 2).',
  'd/dx (1/x) at x = 1':'The derivative is −1/x².',
  'd/dx (e²ˣ) at x = 0':'Chain rule: 2e²ˣ, and e⁰ = 1.',
  'd/dx (x²) at x = 3':'The derivative is 2x = 2 × 3.',
  '∫ from 0 to π of sin x dx':'The integral is −cos x: −cos π + cos 0 = 1 + 1.',
  '∫ from 0 to π/2 of cos x dx':'The integral is sin x: sin π/2 − sin 0.',
  '∫ from 1 to e of (1/x) dx':'The integral is log x: log e − log 1 = 1 − 0.',
  '∫ from 0 to 1 of eˣ dx':'eˣ is its own integral: e¹ − e⁰.',
  '∫ from 0 to π/2 of sin x dx':'The integral is −cos x: −cos π/2 + cos 0 = 0 + 1.',
  '∫ from −1 to 1 of x³ dx':'x³ is an odd function, so the two halves cancel.',
  '∫ from 0 to 1 of 1/(1 + x²) dx':'The integral is tan⁻¹ x, and tan⁻¹ 1 = π/4.',
  '∫ from 0 to 2π of sin x dx':'The part above the axis cancels the part below.',
  '∫ from 0 to 1 of 2x dx':'The integral is x²: 1² − 0².',
  '∫ from 0 to π/4 of sec² x dx':'The integral is tan x: tan π/4 − tan 0.',
  'sin⁻¹(1/2)':'sin π/6 = 1/2.','cos⁻¹(1/2)':'cos π/3 = 1/2.','tan⁻¹(1)':'tan π/4 = 1.','tan⁻¹(√3)':'tan π/3 = √3.',
  'sin⁻¹(1)':'sin π/2 = 1.','cos⁻¹(0)':'cos π/2 = 0.','cos⁻¹(−1/2)':'cos⁻¹ lies from 0 to π, so it is π − π/3.',
  'sin⁻¹(−1/2)':'sin⁻¹ lies from −π/2 to π/2, and sin π/6 = 1/2.','tan⁻¹(1/√3)':'tan π/6 = 1/√3.',
  'cos⁻¹(−1)':'cos π = −1.','sin⁻¹(1/√2)':'sin π/4 = 1/√2.',
  'getting a king from a pack of 52 cards':'There are 4 kings: 4/52.',
  'getting a red card from a pack of 52 cards':'Half the cards are red: 26/52.',
  'getting a face card from a pack of 52 cards':'J, Q and K in 4 suits make 12: 12/52.',
  'getting a red king from a pack of 52 cards':'There are 2 red kings: 2/52.',
  'getting a spade from a pack of 52 cards':'There are 13 spades: 13/52.',
  'at least one head when two coins are tossed':'HH, HT and TH out of 4 results.',
  'two heads when two coins are tossed':'Only HH out of HH, HT, TH, TT.',
  'exactly one head when two coins are tossed':'HT and TH out of 4 results.',
  'a prime number when a die is rolled':'2, 3 and 5 are prime: 3/6.',
  'a number greater than 4 when a die is rolled':'Only 5 and 6: 2/6.',
  'a sum of 7 when two dice are rolled':'6 of the 36 results add up to 7.',
  'a doublet when two dice are rolled':'1-1, 2-2 and so on make 6 of 36 results.',
  'a leap year having 53 Sundays':'It has 52 weeks and 2 more days. 2 of the 7 possible pairs have a Sunday.'
};

const RULES=[
/* ---------- easy ---------- */
[/^\(−(\d+)\) \+ (\d+) = \?$/,(m)=>`Start at −${m[1]} and go up ${m[2]}.`],
[/^(\d+) − \(−(\d+)\) = \?$/,m=>`Minus a minus is plus: ${m[1]} + ${m[2]}.`],
[/^\(−(\d+)\) × (\d+) = \?$/,m=>`${m[1]} × ${m[2]} = ${m[1]*m[2]}. One minus sign makes it negative.`],
[/^\(−(\d+)\) ÷ \(−(\d+)\) = \?$/,m=>`${m[1]} ÷ ${m[2]}. Two minus signs make a plus.`],
[/^(\d+)\/(\d+) \+ (\d+)\/(\d+) = \?$/,([,a,b,c,d])=>`Use the same bottom number: ${a*d}/${b*d} + ${c*b}/${b*d}.`],
[/^(\d+)\/(\d+) × (\d+)\/(\d+) = \?$/,([,a,b,c,d])=>`Multiply the tops and the bottoms: ${a*c}/${b*d}.`+(gcd(a*c,b*d)>1?' Then simplify.':'')],
[/^(\d+)\/(\d+) ÷ (\d+)\/(\d+) = \?$/,([,a,b,c,d])=>`Flip the second fraction and multiply: ${a}/${b} × ${d}/${c}.`],
[/^(\d+\.\d+) × (\d+(?:\.\d+)?) = \?$/,([,a,b])=>{const A=+a.replace('.',''),B=+b.replace('.',''),k=b.includes('.')?2:1;
  return`${A} × ${B} = ${A*B}. Then put back ${k} decimal place${k>1?'s':''}.`}],
[/^What is ([\d.]+)% of (\d+)\?$/,([,p,n])=>`${p}/100 × ${n}.`],
[/^Solve: x\/(\d+) \+ (\d+) = (\d+)\./,([,k,b,c])=>`Take away ${b}: x/${k} = ${c-b}. Then multiply by ${k}.`],
[/^Solve: (\d+)\(x − (\d+)\) = (\d+)\./,([,k,b,c])=>`Divide by ${k}: x − ${b} = ${c/k}. Then add ${b}.`],
[/^Solve: (\d+)x − (\d+) = (.+)\. x = \?$/,([,a,b,s])=>{const c=terms(s),k=a-(c[1]||0);
  return`Bring the x terms together: ${k===1?'':k}x = ${+b+(c[0]||0)}.`+(k===1?'':` Then divide by ${k}.`)}],
[/^\((\d+)([⁰-⁹²³¹]+)\)([⁰-⁹²³¹]+) = \d+\^\?$/,m=>`Power of a power: multiply ${unsup(m[2])} × ${unsup(m[3])}.`],
[/^(\d+)⁰ \+ \d+¹ = \?$/,m=>`${m[1]}⁰ = 1 and ${m[1]}¹ = ${m[1]}.`],
[/^\((\d+)\/(\d+)\)⁻(.) = \?$/,m=>`A minus power flips the fraction: (${m[2]}/${m[1]})${m[3]}.`],
[/^(\d{2,})² = \?$/,([,x])=>{const b=[1000,100,50].find(v=>x>v&&x-v<10),k=x-b;return b?`(${b} + ${k})² = ${b*b} + 2 × ${b} × ${k} + ${k*k}.`:''}],
[/^(\d)([⁰-⁹²³¹]+) = \?$/,m=>Array(unsup(m[2])).fill(m[1]).join(' × ')+'.'],
[/^√(\d+) = \?$/,(m,a)=>`${a} × ${a} = ${m[1]}.`],
[/^∛(\d+) = \?$/,(m,a)=>`${a} × ${a} × ${a} = ${m[1]}.`],
[/^HCF of (\d+) and (\d+)\?$/,([,a,b],h)=>`${a} = ${h} × ${a/h} and ${b} = ${h} × ${b/h}.`],
[/^LCM of (\d+) and (\d+)\?$/,([,a,b])=>`Multiply them and divide by their HCF: ${a*b} ÷ ${gcd(+a,+b)}.`],
[/^Area of a triangle with base (\d+) cm and height (\d+)/,m=>`½ × base × height = ½ × ${m[1]} × ${m[2]}.`],
[/^Volume of a cuboid (\d+) cm × (\d+) cm × (\d+)/,m=>`Length × breadth × height = ${m[1]} × ${m[2]} × ${m[3]}.`],
[/^A square has perimeter (\d+)/,m=>`Side = ${m[1]} ÷ 4 = ${m[1]/4} cm. Area = ${m[1]/4} × ${m[1]/4}.`],
[/^The supplement of (\d+)°/,m=>`Supplementary angles add up to 180°: 180 − ${m[1]}.`],
[/^The complement of (\d+)°/,m=>`Complementary angles add up to 90°: 90 − ${m[1]}.`],
[/^Two interior opposite angles of a triangle are (\d+)° and (\d+)°/,m=>`The exterior angle is their sum: ${m[1]} + ${m[2]}.`],
[/^(\d+) notebooks cost ₹(\d+)\. What do (\d+)/,m=>`One costs ₹${m[2]/m[1]}. Then ${m[3]} × ${m[2]/m[1]}.`],
[/^Simple interest on ₹(\d+) at (\d+)% per year for (\d+)/,m=>`P × R × T ÷ 100 = ${m[1]} × ${m[2]} × ${m[3]} ÷ 100.`],
[/^Mean of (.+)\?$/,m=>{const v=list(m[1]);return`They add up to ${v.reduce((x,y)=>x+y)}. Divide by ${v.length}.`}],
[/^Median of (.+)\?$/,m=>{const v=list(m[1]).sort((x,y)=>x-y),h=v.length/2;
  return`In order: ${v.join(', ')}. `+(v.length%2?'Take the middle one.':`The middle two are ${v[h-1]} and ${v[h]}. Take their average.`)}],
[/^If x = (−?\d+), find (.+)\.$/,m=>`Put x = ${m[1]} in each term: ${put(terms(m[2]),num(m[1]))}.`],
[/^Cost price ₹(\d+), selling price ₹(\d+)\. (\w+) percent/,([,c,s,w])=>`${w} is ₹${Math.abs(s-c)}. Then ${Math.abs(s-c)} ÷ ${c} × 100.`],
[/^Each exterior angle of a regular (\d+)/,m=>`Exterior angles always add up to 360°: 360 ÷ ${m[1]}.`],
[/^Sum of the interior angles of a (\d+)/,m=>`(n − 2) × 180° = ${m[1]-2} × 180°.`],
[/^A train covers (\d+) km at (\d+)/,m=>`Time = distance ÷ speed = ${m[1]} ÷ ${m[2]}.`],
[/^(\d+) × (\d+) = \?$/,([,x,y])=>{const b=(+x+ +y)/2,k=x-b;return`(${b} + ${k})(${b} − ${k}) = ${b}² − ${k}² = ${b*b} − ${k*k}.`}],
[/^Share ₹(\d+) in the ratio (\d+):(\d+)/,([,t,a,b])=>{const s=+a+ +b;return`There are ${s} parts of ₹${t/s} each. The first share is ${a} parts.`}],
[/^Marked price ₹(\d+), discount (\d+)%/,m=>`Discount = ₹${m[1]*m[2]/100}. Take it away from ₹${m[1]}.`],
[/^How many factors does (\d+) have/,m=>`They are ${Array.from({length:+m[1]},(_,i)=>i+1).filter(i=>m[1]%i===0).join(', ')}.`],
[/^Perimeter of a rectangle (\d+) cm long and (\d+)/,m=>`2 × (length + width) = 2 × (${m[1]} + ${m[2]}).`],
/* ---------- medium ---------- */
[/^Sum of the roots of (.+) = 0\?$/,m=>{const b=terms(m[1])[1]||0;return`Sum = −b/a. Here a = 1 and b = ${N(b)}.`}],
[/^Product of the roots of (.+) = 0\?$/,m=>`Product = c/a. Here a = 1 and c = ${N(terms(m[1])[0]||0)}.`],
[/^Roots of (.+) = 0\?$/,(m,a)=>{const [p,q]=a.split(' and ').map(num);return`It factorises as (${less(p)})(${less(q)}) = 0.`}],
[/^For which positive k does x² \+ kx \+ (\d+)/,m=>`Equal roots need b² = 4ac: k² = 4 × ${m[1]} = ${4*m[1]}.`],
[/^Discriminant of (.+) = 0\?$/,m=>{const c=terms(m[1]),b=c[1]||0,k=c[0]||0;return`b² − 4ac = ${b*b} − 4 × ${c[2]} × ${P(k)}.`}],
[/^Find the (\d+)\w\w term of (.+), …$/,m=>{const v=list(m[2]),d=v[1]-v[0];return`a + (n − 1)d = ${N(v[0])} + ${m[1]-1} × ${P(d)}.`}],
[/^Sum of the first (\d+) terms of (.+), …\?$/,([,n,s],a)=>{const v=list(s),d=v[1]-v[0];
  if(v[2]-v[1]===d)return`n/2 × (first + last) = ${n}/2 × (${N(v[0])} + ${P(v[0]+(n-1)*d)}).`;
  const r=v[1]/v[0];return`a(rⁿ − 1)/(r − 1) = ${v[0]} × ${r**n-1}${r>2?' ÷ '+(r-1):''}.`}],
[/^Which term of (.+), … is (−?\d+)\?$/,m=>{const v=list(m[1]),d=v[1]-v[0];return`From ${N(v[0])} to ${m[2]} is ${(num(m[2])-v[0])/d} steps of ${N(d)}. Then add 1.`}],
[/^(.+) = (−?\d+) and (.+) = (−?\d+)\. [xy] = \?$/,m=>{const a=coef(m[1],'x'),b=coef(m[1],'y'),c=coef(m[3],'x'),d=coef(m[3],'y'),p=num(m[2]),q=num(m[4]),D=a*d-b*c;
  return`Remove one letter by adding or subtracting. You get x = ${N((p*d-b*q)/D)}, y = ${N((a*q-p*c)/D)}.`}],
[/^Remainder when (.+) is divided by \(x ([+−]) (\d+)\)\?$/,m=>{const k=m[2]==='−'?+m[3]:-m[3];return`Remainder theorem: put x = ${N(k)}. ${put(terms(m[1]),k)}.`}],
[/^\(x ([+−]) (\d+)\) is a factor of x² \+ px ([+−]) (\d+)/,m=>{const k=m[1]==='−'?+m[2]:-m[2];return`Put x = ${N(k)}: ${k*k} ${k<0?'−':'+'} ${Math.abs(k)===1?'':Math.abs(k)}p ${m[3]} ${m[4]} = 0.`}],
[/^Sum of the zeroes of (.+)\?$/,m=>{const c=terms(m[1]);return`Sum = −b/a. Here a = ${c[3]} and b = ${N(c[2]||0)}.`}],
[/^Product of the zeroes of (.+)\?$/,m=>{const c=terms(m[1]);return`Product = −d/a. Here a = ${c[3]} and d = ${N(c[0]||0)}.`}],
[/^Which fraction has a terminating/,(m,a)=>{let d=+a.split('/')[1];const f=[];for(const p of[2,5])while(d%p===0){f.push(p);d/=p}
  return`The bottom number has only 2s and 5s as factors${f.length>1?': '+f.join(' × '):''}.`}],
[/^HCF of two numbers is (\d+) and LCM is (\d+)\. One number is (\d+)/,m=>`HCF × LCM = product of the numbers: ${m[1]} × ${m[2]} ÷ ${m[3]}.`],
[/^(sin|cos|tan|cosec|sec|cot) (\d+)° = \?$/,m=>({'sec 60':'sec = 1 ÷ cos, and cos 60° = 1/2.','cosec 30':'cosec = 1 ÷ sin, and sin 30° = 1/2.','cot 45':'cot = 1 ÷ tan, and tan 45° = 1.','sec 45':'sec = 1 ÷ cos, and cos 45° = 1/√2.'}[m[1]+' '+m[2]]||VALUES[m[1]])],
[/^If tan θ = (\d+)\/(\d+)/,([,a,b])=>`Sides ${a} and ${b} give hypotenuse ${hyp(a,b)}. sin = opposite ÷ hypotenuse.`],
[/^If sin θ = (\d+)\/(\d+)/,([,a,c])=>`The third side is √(${c}² − ${a}²) = ${Math.round(Math.sqrt(c*c-a*a))}. cos = adjacent ÷ hypotenuse.`],
[/^If cos θ = (\d+)\/(\d+)/,([,b,c])=>`The third side is √(${c}² − ${b}²) = ${Math.round(Math.sqrt(c*c-b*b))}. tan = opposite ÷ adjacent.`],
[/^From (\d+) m away.* is (45|60|30)°/,m=>({45:'tan 45° = 1, so the height equals the distance.',60:`tan 60° = √3, so height = ${m[1]} × √3.`,30:`tan 30° = 1/√3, so height = ${m[1]}/√3.`}[m[2]])],
[/^Distance between \((.+)\) and \((.+)\)\?$/,m=>{const a=list(m[1]),b=list(m[2]),d=a.map((v,i)=>Math.abs(b[i]-v));return`√(${d.map(v=>v+'²').join(' + ')}) = √${d.reduce((s,v)=>s+v*v,0)}.`}],
[/^Midpoint of/,m=>'Take the average of the x values and of the y values.'],
[/^Area of the triangle with vertices (.+) \(sq units\)/,(m,a)=>`½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)| = ½ × ${2*num(a)}.`],
[/^Volume of a cylinder, radius (\d+) cm, height (\d+)/,m=>`πr²h = 22/7 × ${m[1]}² × ${m[2]}.`],
[/^Volume of a cone, radius (\d+) cm, height (\d+)/,m=>`⅓πr²h = ⅓ × 22/7 × ${m[1]}² × ${m[2]}.`],
[/^Surface area of a sphere of radius (\d+)/,m=>`4πr² = 4 × 22/7 × ${m[1]}².`],
[/^Curved surface area of a cylinder, radius (\d+) cm, height (\d+)/,m=>`2πrh = 2 × 22/7 × ${m[1]} × ${m[2]}.`],
[/^Mean is (\d+) and median is (\d+)/,m=>`Mode = 3 × median − 2 × mean = ${3*m[2]} − ${2*m[1]}.`],
[/^₹(\d+) at (\d+)% per year, compounded/,([,p,r],a)=>`Year 1 ends at ₹${dec(p*(1+r/100))}. Add ${r}% of that for year 2.`],
[/^\(√(\d+) \+ √(\d+)\)/,m=>`(a + b)(a − b) = a² − b², so it is ${m[1]} − ${m[2]}.`],
[/^(\d+)\^\((\d+)\/(\d+)\) = \?$/,m=>{const k=Math.round(m[1]**(1/m[3]));return`${m[1]} = ${k}${sup(m[3])}, so this is ${k}${sup(m[2])}.`}],
[/^√(\d+) × √(\d+) = \?$/,m=>`√${m[1]} × √${m[2]} = √${m[1]*m[2]}.`],
[/^Corresponding sides of two similar triangles are in the ratio (\d+):(\d+)/,m=>`Areas follow the squares of the sides: ${m[1]}² : ${m[2]}².`],
[/^A point is (\d+) cm from the centre of a circle of radius (\d+)/,m=>`The radius meets the tangent at 90°, so it is √(${m[1]}² − ${m[2]}²).`],
[/^A (\d+) m ladder reaches a window (\d+) m/,m=>`By Pythagoras, √(${m[1]}² − ${m[2]}²) = √${m[1]**2-m[2]**2}.`],
[/^A father is (\d+) times as old as his son\. (\d+) years ago their ages added up to (\d+)/,([,k,y,s])=>`Now their ages add up to ${+s+2*y}. That is ${+k+1} times the son’s age.`],
[/^Area of a triangle with sides (\d+) cm, (\d+) cm and (\d+) cm/,([,a,b,c])=>{const s=(+a+ +b+ +c)/2;return`Heron: s = ${s}. Area = √(${s} × ${s-a} × ${s-b} × ${s-c}).`}],
[/^Area of a sector of radius (\d+) cm and angle (\d+)°/,m=>`It is ${F(+m[2],360)} of the circle: ${F(+m[2],360)} × 22/7 × ${m[1]}².`],
[/^One card is drawn .* that it is (.+)\?$/,m=>{const k={'a king':4,'a red card':26,'a heart':13,'a face card (J, Q or K)':12,'an ace of spades':1}[m[1]];return k===1?'There is only one such card in the 52.':`There are ${k} such cards: ${k}/52.`}],
/* ---------- hard ---------- */
[/^In how many ways can (\d+) students be chosen from (\d+)\?$/,([,r,n])=>`Order does not matter: (${falling(n,r)}) ÷ ${r}!`+'.'],
[/^How many different arrangements of the letters of the word (\w+)/,([,w])=>{const c={};for(const ch of w)c[ch]=(c[ch]||0)+1;const d=Object.keys(c).filter(k=>c[k]>1);
  return`${w.length} letters, with ${d.map(k=>`${k} ${c[k]===2?'twice':c[k]===3?'3 times':c[k]+' times'}`).join(' and ')}: ${w.length}! ÷ ${d.length>1?'('+d.map(k=>c[k]+'!').join(' × ')+')':c[d[0]]+'!'}.`}],
[/^In how many ways can (\d+) prizes .* go to (\d+) students/,([,r,n])=>`Order matters: ${falling(n,r)}.`],
[/^Coefficient of x(\S*) in \(1 \+ x\)(\S+)\?$/,m=>{const n=unsup(m[2]),r=m[1]?unsup(m[1]):1;return`It is C(${n}, ${r}) = (${falling(n,r)}) ÷ ${r}!.`}],
[/^Coefficient of x(\S*) in \(2 \+ x\)(\S+)\?$/,m=>{const n=unsup(m[2]),r=m[1]?unsup(m[1]):1;return`C(${n}, ${r}) × 2${sup(n-r)} = ${fact(n)/fact(r)/fact(n-r)} × ${2**(n-r)}.`}],
[/^Number of terms in the expansion of \(a \+ b\)(\S+)\?$/,m=>`(a + b)ⁿ has n + 1 terms: ${unsup(m[1])} + 1.`],
[/^Sum of the binomial coefficients in \(1 \+ x\)(\S+)\?$/,m=>`Put x = 1: (1 + 1)${m[1]}.`],
[/^i(\S+) = \? \(i = √−1\)$/,m=>{const n=unsup(m[1]),r=n%4;return`i⁴ = 1, and ${n} ÷ 4 leaves ${r}, so it is i${sup(r)}.`}],
[/^Modulus of (−?\d+) [+−] (\d+)i\?$/,m=>{const a=Math.abs(num(m[1]));return`√(${a}² + ${m[2]}²) = √${a*a+m[2]*m[2]}.`}],
[/^(Real|Imaginary) part of \((−?\d+) ([+−]) (\d+)i\)\((−?\d+) ([+−]) (\d+)i\)/,m=>{const a=num(m[2]),b=num(m[3]+m[4]),c=num(m[5]),d=num(m[6]+m[7]);
  return m[1]==='Real'?`Since i² = −1, it is ac − bd = ${N(a*c)} − ${P(b*d)}.`:`It is ad + bc = ${N(a*d)} + ${P(b*c)}.`}],
[/^(\d+)th term of the GP (\d+), (\d+)/,m=>`a × rⁿ⁻¹ = ${m[2]} × ${m[3]/m[2]}${sup(m[1]-1)}.`],
[/^Sum to infinity of (\d+) \+ \d+\/(\d+)/,m=>`a ÷ (1 − r) = ${m[1]} ÷ (1 − 1/${m[2]}).`],
[/^1² \+ 2² .* (\d+)² = \?$/,m=>`n(n + 1)(2n + 1)/6 with n = ${m[1]}.`],
[/^1³ \+ 2³ .* (\d+)³ = \?$/,m=>`(n(n + 1)/2)² = ${m[1]*(+m[1]+1)/2}².`],
[/^lim \(x → (\d+)\) of \(x(\S+) − \d+\)/,m=>`The limit is n × aⁿ⁻¹ = ${unsup(m[2])} × ${m[1]}${sup(unsup(m[2])-1)}.`],
[/^lim \(x → 0\) of sin\((\d+)x\) \/ x\?$/,m=>`sin(${m[1]}x)/(${m[1]}x) goes to 1, so multiply by ${m[1]}.`],
[/^lim \(x → 0\) of sin\((\d+)x\) \/ sin/,m=>'For small x, sin(kx) is almost kx. The x cancels.'],
[/^lim \(x → ∞\)/,m=>'Only the x² terms matter for very large x, so divide their coefficients.'],
[/^f\(x\) = (.+)\. Find f′\((−?\d+)\)/,m=>{const c=terms(m[1]),d={};for(const p in c)if(+p)d[p-1]=c[p]*p;return`f′(x) = ${poly(d)}. Put x = ${m[2]}.`}],
[/^Slope of the tangent to y = (.+) at x = (−?\d+)/,m=>{const b=terms(m[1])[1]||0;return`dy/dx = ${poly({1:2,0:b})}. Put x = ${m[2]}.`}],
[/^(Maximum|Minimum) value of (.+)\?$/,m=>{const c=terms(m[2]),k=-(c[1]||0)/(2*c[2]);return`The derivative is 0 at x = ${N(k)}. Put that in: ${put(c,k)}.`}],
[/^∫ from 0 to (\d+) of \((.+)\) dx = \?$/,m=>{const c=terms(m[2]),i={};for(const p in c)i[+p+1]=c[p]/(+p+1);return`The integral is ${poly(i)}. Put x = ${m[1]}, and at 0 it is 0.`}],
[/^∫ from 0 to 1 of x([⁰-⁹²³¹]+) dx = \?$/,m=>{const n=unsup(m[1])+1;return`The integral is x${sup(n)}/${n}. Put x = 1.`}],
[/^Area under y = x² from x = 0 to x = (\d+)/,m=>`The integral of x² is x³/3 = ${m[1]**3}/3.`],
[/^Determinant of the 2×2 matrix/,m=>{const [[a,b],[c,d]]=pts(m.input.replace(/^.*rows/,''));return`ad − bc = ${N(a*d)} − ${P(b*c)}.`}],
[/^Determinant of the 3×3 matrix/,m=>{const [[a,b,c],[d,e,f],[g,h,i]]=pts(m.input.replace(/^.*rows/,''));return`Along the first row: ${N(a)}(${N(e*i-f*h)}) − ${P(b)}(${N(d*i-f*g)}) + ${P(c)}(${N(d*h-e*g)}).`}],
[/^A is a 3×3 matrix with \|A\| = (−?\d+)\. Find \|(\d+)A/,m=>`Each of the 3 rows is multiplied by ${m[2]}: ${m[2]}³ × ${P(num(m[1]))}.`],
[/^Distance of \((−?\d+), (−?\d+)\) from the line (.+) = 0/,m=>{const v=3*num(m[1])+4*num(m[2])+tail(m[3]);return`|3x + 4y ${tail(m[3])<0?'−':'+'} ${Math.abs(tail(m[3]))}| ÷ √(3² + 4²) = ${Math.abs(v)} ÷ 5.`}],
[/^Slope of the line (.+) = 0\?$/,m=>`Slope = −a/b, with a = ${N(coef(m[1],'x'))} and b = ${N(coef(m[1],'y'))}.`],
[/^x-intercept of the line (.+) = (−?\d+)\?$/,m=>`Put y = 0: ${coef(m[1],'x')}x = ${m[2]}.`],
[/^(Radius|Centre) of the circle x² \+ y²(.*) = 0\?$/,m=>{const s=m[2],h=-coef(s,'x')/2,k=-coef(s,'y')/2,c=/[xy]$/.test(s.trim())||!s?0:tail(s);
  return m[1]==='Centre'?'Halve the x and y coefficients and change their signs.':`The centre is (${N(h)}, ${N(k)}), so r² = ${h*h} + ${k*k} − ${P(c)}.`}],
[/^Focus of the parabola y² = (\d+)x/,m=>`Compare with y² = 4ax: 4a = ${m[1]}. The focus is (a, 0).`],
[/^Length of the latus rectum of y² = (\d+)x/,m=>'For y² = 4ax the latus rectum is 4a, the number in front of x.'],
[/^Eccentricity of the ellipse x²\/(\d+) \+ y²\/(\d+)/,([,A,B])=>`c = √(${A} − ${B}) = ${Math.sqrt(A-B)}, and e = c/a = ${Math.sqrt(A-B)}/${Math.sqrt(A)}.`],
[/^Eccentricity of the hyperbola x²\/(\d+) − y²\/(\d+)/,([,A,B])=>`c = √(${A} + ${B}) = ${Math.sqrt(+A+ +B)}, and e = c/a = ${Math.sqrt(+A+ +B)}/${Math.sqrt(A)}.`],
[/^n\(A\) = (\d+), n\(B\) = (\d+), n\(A ∩ B\) = (\d+)/,m=>`Add them and take away the shared part: ${m[1]} + ${m[2]} − ${m[3]}.`],
[/^Number of subsets of a set with (\d+)/,m=>`Each element is in or out: 2${sup(m[1])}.`],
[/^Number of proper subsets of a set with (\d+)/,m=>`All subsets but the set itself: 2${sup(m[1])} − 1.`],
[/^A has (\d+) elements and B has (\d+)\. Number of relations/,m=>`There are ${m[1]} × ${m[2]} = ${m[1]*m[2]} pairs, and each is in or out.`],
[/^A has (\d+) elements and B has (\d+)\. Number of functions/,m=>`Each of the ${m[1]} elements has ${m[2]} choices: ${m[2]}${sup(m[1])}.`],
[/^f\(x\) = (.+), g\(x\) = (.+)\. Find f\(g\((−?\d+)\)\)/,m=>{const v=at(terms(m[2]),num(m[3]));return`g(${m[3]}) = ${N(v)}. Then f(${N(v)}) = ${put(terms(m[1]),v)}.`}],
[/^f\(x\) = (.+)\. Find f⁻¹\((−?\d+)\)/,m=>{const c=terms(m[1]),b=c[0]||0;return`Solve ${m[1]} = ${m[2]}: ${poly({1:c[1]})} = ${N(num(m[2])-b)}.`}],
[/^log₂ (\d+) \+ log₃ (\d+)/,m=>`${m[1]} = 2${sup(Math.round(Math.log2(m[1])))} and ${m[2]} = 3${sup(Math.round(Math.log(m[2])/Math.log(3)))}. Add the powers.`],
[/^log base (\d+) of (\d+)/,(m,a)=>`${m[1]}${sup(a)} = ${m[2]}.`],
[/^log₁₀ (\d+) \+ log₁₀ (\S+) = \?$/,m=>`Adding logs multiplies the numbers: log₁₀ 1000, and 1000 = 10³.`],
[/^sin θ = (\d+)\/(\d+), θ acute/,([,a,c])=>`cos θ = ${Math.round(Math.sqrt(c*c-a*a))}/${c}. sin 2θ = 2 sin θ cos θ.`],
[/^cos θ = (\d+)\/(\d+), θ acute/,([,b,c])=>`cos 2θ = 2cos²θ − 1 = 2 × ${b*b}/${c*c} − 1.`],
[/^Two dice are rolled\. Probability that the sum is (\d+)/,m=>{const w=6-Math.abs(7-m[1]);return`${w} of the 36 results ${w===1?'adds':'add'} up to ${m[1]}.`}],
[/^P\(B\) = (\S+) and P\(A ∩ B\) = (\S+)\. P/,m=>`P(A ∩ B) ÷ P(B) = ${m[2]} ÷ ${m[1]}.`],
[/^A fair (coin|spinner|4-sided).* (\d+) times\. Probability/,m=>{const p={coin:2,spinner:3,'4-sided':4}[m[1]];return`Each time the chance is 1/${p}: (1/${p})${sup(m[2])}.`}],
[/^\((.+)\) · \((.+)\) = \?$/,m=>{const t=['î','ĵ','k̂'].map(v=>coef(m[1],v)*coef(m[2],v));return`Multiply matching parts and add: ${join(t)}.`}],
[/^Magnitude of (.+)\?$/,m=>{const v=['î','ĵ','k̂'].map(u=>Math.abs(coef(m[1],u)));return`√(${v.map(x=>x+'²').join(' + ')}) = √${v.reduce((s,x)=>s+x*x,0)}.`}],
[/^Variance of (\d+), (\d+)/,([,a,b])=>`The mean is ${+a+2*(b-a)}. Average the squared distances from it: ${10*(b-a)**2} ÷ 5.`],
[/^f\(x\) = (.+) for x ≤ (\d+), and f\(x\) = mx/,m=>{const v=at(terms(m[1]),+m[2]);return`Both parts must meet at x = ${m[2]}: ${m[2]==='1'?'':m[2]}m = ${N(v)}.`}],
[/^Order of the differential equation/,m=>'Order is the highest derivative in the equation.'],
[/^Degree of the differential equation/,m=>'Degree is the power of the highest derivative.'],
[/^A has rows (.+); B has rows (.+)\. The top-left/,m=>{const [[a,b]]=pts(m[1]),[[e],[g]]=pts(m[2]);return`First row of A times first column of B: ${N(a)} × ${P(e)} + ${P(b)} × ${P(g)}.`}],
[/^Solve (\d+)x ([+−]) (\d+) < (−?\d+)\.$/,m=>{const b=num(m[2]+m[3]);return`${m[1]}x < ${N(num(m[4])-b)}. Divide by ${m[1]}, which is positive, so the sign stays.`}],
[/^The corner points of a feasible region are (.+)\. Maximum value of Z = (.+)\?$/,m=>{const a=coef(m[2],'x'),b=coef(m[2],'y');return`Z at the corners is ${pts(m[1]).map(([x,y])=>a*x+b*y).join(', ')}. Take the largest.`}],
[/^Round (\d+) to the nearest (ten|hundred|thousand)\.$/,m=>`Look at the digit just after the ${m[2]}s place: 5 or more rounds up, less than 5 rounds down.`],
[/^([MDCLXVI]+) in Hindu-Arabic numerals\?$/,m=>{const V={M:1000,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1};const t=m[1].match(/CM|CD|XC|XL|IX|IV|M|D|C|L|X|V|I/g);return`${t.join(' + ')} = ${t.map(x=>V[x]).join(' + ')}.`}],
[/^(\d+) km\/h in m\/s\?$/,m=>`1 km/h = 1000 m ÷ 3600 s = 5/18 m/s, so ${m[1]} × 5/18.`],
[/^(\d+) m\/s in km\/h\?$/,m=>`1 m/s = 18/5 km/h, so ${m[1]} × 18/5.`],
[/^A price (rises|falls) from ₹(\d+) to ₹(\d+)\./,m=>`Change ÷ original × 100 = ${Math.abs(m[3]-m[2])} ÷ ${m[2]} × 100.`],
[/^Circumference of a circle of radius (\d+)/,m=>`2πr = 2 × 22/7 × ${m[1]}.`],
[/^Area of a circle of radius (\d+)/,m=>`πr² = 22/7 × ${m[1]} × ${m[1]}.`],
[/^Area of a trapezium with parallel sides (\d+) cm and (\d+) cm and height (\d+)/,m=>`½ × (sum of parallel sides) × height = ½ × ${+m[1]+ +m[2]} × ${m[3]}.`],
[/^(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+) × \d+([⁰¹²³⁴⁵⁶⁷⁸⁹]+) ÷ \d+([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = \d+\^\?$/,m=>`Add the powers when multiplying and subtract when dividing: ${unsup(m[2])} + ${unsup(m[3])} − ${unsup(m[4])}.`],
[/^Write (0\.\d+) in standard form/,m=>{const k=m[1].match(/^0\.(0*)/)[1].length+1;return`Move the decimal point ${k} places to the right to get a number between 1 and 10, so the power is −${k}.`}],
[/^Write (\d+) in standard form/,m=>`Move the decimal point ${m[1].length-1} places to the left to get a number between 1 and 10.`],
[/^(\d+) workers can finish a job in (\d+) days\. How many days will (\d+)/,m=>`The job is ${m[1]} × ${m[2]} = ${m[1]*m[2]} worker-days. Divide by ${m[3]}.`],
[/^The angles of a triangle are in the ratio (\d+):(\d+):(\d+)/,m=>{const s=+m[1]+ +m[2]+ +m[3];return`The parts add to ${s}, so one part is 180° ÷ ${s} = ${180/s}°.`}],
[/^Three consecutive numbers add up to (\d+)/,m=>`The middle number is ${m[1]} ÷ 3 = ${m[1]/3}. Add 1.`],
[/^Two consecutive even numbers add up to (\d+)/,m=>`x + (x + 2) = ${m[1]}, so x = ${(m[1]-2)/2}. The larger is x + 2.`],
[/^A bag has (\d+) red, (\d+) blue and (\d+) green balls\. Probability of drawing a (\w+)/,m=>{const n={red:+m[1],blue:+m[2],green:+m[3]}[m[4]],t=+m[1]+ +m[2]+ +m[3];return`${n} of the ${t} balls are ${m[4]}.`}],
[/^Which of these numbers is divisible by (\d+)\?$/,(m,a)=>{const k=+m[1],d=[...a].map(Number),s=d.reduce((x,y)=>x+y,0);
  if(k===3||k===9)return`${a}: its digits add up to ${s}, which divides by ${k}.`;
  if(k===6)return`${a} is even and its digits add up to ${s}, a multiple of 3.`;
  if(k===4)return`${a}: its last two digits, ${a.slice(-2)}, divide by 4.`;
  if(k===8)return`${a}: its last three digits, ${a.slice(-3)}, divide by 8.`;
  if(k===5)return`${a} ends in ${a.slice(-1)}.`;
  if(k===11){const alt=d.reduce((x,y,i)=>x+(i%2?-y:y),0);return`${a}: the alternating sum of its digits is ${N(alt)}, a multiple of 11.`}return''}],
[/^The point dividing \((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\) internally in the ratio (\d+) : (\d+)/,m=>{const [x1,y1,x2,y2]=[1,2,3,4].map(i=>num(m[i])),a=+m[5],b=+m[6];return`((${a} × ${P(x2)} + ${b} × ${P(x1)}) ÷ ${a+b}, (${a} × ${P(y2)} + ${b} × ${P(y1)}) ÷ ${a+b}).`}],
[/^One angle of a cyclic quadrilateral is (\d+)°/,m=>`Opposite angles of a cyclic quadrilateral add up to 180°: 180° − ${m[1]}°.`],
[/^An arc subtends (\d+)° at the centre/,m=>`The angle at the centre is twice the angle on the circle: ${m[1]}° ÷ 2.`],
[/^(\d+)\^\((\d+)\/(\d+)\) = \?$/,m=>{const b=+m[1],q=+m[3],r=Math.round(b**(1/q));return`${b} = ${r}${sup(q)}, so ${b}^(${m[2]}/${q}) = ${r}${sup(m[2])}.`}],
[/^Rationalise 1\/\(√(\d+) ([+−]) √(\d+)\)/,m=>`Multiply top and bottom by √${m[1]} ${m[2]==='+'?'−':'+'} √${m[3]}. The bottom becomes ${m[1]} − ${m[3]} = 1.`],
[/^Curved surface area of a hemisphere of radius (\d+)/,m=>`2πr² = 2 × 22/7 × ${m[1]}².`],
[/^Total surface area of a solid hemisphere of radius (\d+)/,m=>`Curved part 2πr² plus the flat circle πr²: 3 × 22/7 × ${m[1]}².`],
[/^Total surface area of a cube of edge (\d+)/,m=>`Six square faces: 6 × ${m[1]}².`],
[/^(Two|Three) fair coins are tossed together\. Probability of (.+)\?$/,(m,a)=>{const n=m[1]==='Two'?4:8;const [p,q]=a.split('/').map(Number);return`There are ${n} equally likely results, and ${p*n/q} of them ${p*n/q===1?'gives':'give'} ${m[2]}.`}],
[/^α and β are the zeroes of (.+)\. α² \+ β² = \?$/,m=>{const c=terms(m[1]),s=-(c[1]||0),p=c[0]||0;return`α + β = ${N(s)} and αβ = ${N(p)}. α² + β² = (α + β)² − 2αβ = ${s*s} − ${P(2*p)}.`}],
[/^α and β are the zeroes of (.+)\. 1\/α \+ 1\/β = \?$/,m=>{const c=terms(m[1]);return`α + β = ${N(-(c[1]||0))} and αβ = ${N(c[0]||0)}, so 1/α + 1/β = (α + β)/αβ = ${N(-(c[1]||0))}/${P(c[0]||0)}.`}],
[/^Find the mean of this frequency data: (.+)\?$/,m=>{const g=[...m[1].matchAll(/(\d+) \((\d+) times\)/g)].map(x=>[+x[1],+x[2]]);const fx=g.reduce((s,[x,f])=>s+x*f,0),f=g.reduce((s,[,f])=>s+f,0);return`Σfx ÷ Σf = ${fx} ÷ ${f}.`}],
[/^From a point (\d+) m from the foot of a tower, the angle of elevation of its top is 60°/,m=>`tan 60° = height ÷ ${m[1]}, and tan 60° = √3.`],
[/^A tower is (\d+) m tall\. From a point on the ground, the angle of elevation of its top is 30°/,m=>`tan 30° = ${m[1]} ÷ distance, and tan 30° = 1/√3.`],
[/^In △ABC, DE ∥ BC .* AD = (\d+) cm, DB = (\d+) cm and AE = (\d+) cm/,m=>`By the basic proportionality theorem, AD/DB = AE/EC: EC = ${m[2]} × ${m[3]} ÷ ${m[1]}.`],
[/^A machine worth ₹(\d+) loses value at (\d+)% a year/,m=>`${m[1]} × (1 − ${m[2]}/100)².`],
[/^The product of two consecutive positive integers is (\d+)/,m=>`x(x + 1) = ${m[1]}. Try x near √${m[1]}.`],
[/^A number added to its square gives (\d+)/,m=>`x² + x = ${m[1]}, so x(x + 1) = ${m[1]}.`],
[/^In how many ways can a committee of (\d+) be chosen from (\d+) people/,m=>`Order does not matter: ${m[2]}C${m[1]} = ${falling(+m[2],+m[1])} ÷ ${m[1]}!.`],
[/^In how many ways can (\d+) people sit around a round table\?$/,m=>`Fix one person's seat; the other ${m[1]-1} can be arranged in (${m[1]} − 1)! = ${m[1]-1}! ways.`],
[/^In how many ways can (\d+) people sit around a round table if two particular people must sit together/,m=>`Treat the pair as one: ${m[1]-1} units in a circle give (${m[1]-1} − 1)! ways, and the pair can swap: 2 × ${m[1]-2}!.`],
[/^Coefficient of x([⁰¹²³⁴⁵⁶⁷⁸⁹]+) in \(1 \+ (\d*)x\)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\?$/,m=>{const k=unsup(m[1]),a=m[2]||'1',n=unsup(m[3]);return`${n}C${k} × ${a}${sup(k)} = ${fact(n)/(fact(k)*fact(n-k))} × ${a**k}.`}],
[/^Angle between the vectors (.+) and (.+)\?$/,m=>{const u=['î','ĵ','k̂'],a=u.map(v=>coef(m[1],v)),b=u.map(v=>coef(m[2],v));const d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2],A=a.reduce((s,x)=>s+x*x,0),B=b.reduce((s,x)=>s+x*x,0);return`cos θ = a · b ÷ (|a||b|) = ${N(d)} ÷ (√${A} × √${B}).`}],
[/^\|\((.+)\) × \((.+)\)\| = \?$/,m=>{const a=['î','ĵ'].map(v=>coef(m[1],v)),b=['î','ĵ'].map(v=>coef(m[2],v));return`Both lie in the xy-plane, so |a × b| = |a₁b₂ − a₂b₁| = |${N(a[0]*b[1])} − ${P(a[1]*b[0])}|.`}],
[/^Distance of the origin from the plane (.+) = (\d+)\?$/,m=>{const v=['x','y','z'].map(c=>coef(m[1],c));const s=v.reduce((t,x)=>t+x*x,0);return`|d| ÷ √(a² + b² + c²) = ${m[2]} ÷ √${s} = ${m[2]} ÷ ${Math.sqrt(s)}.`}],
[/^Standard deviation of (\d+), (\d+), (\d+), (\d+), (\d+)\?$/,m=>{const x=[1,2,3,4,5].map(i=>+m[i]).sort((a,b)=>a-b),d=x[1]-x[0];return`The numbers are ${d} apart around the mean ${x[2]}. Variance = (4 + 1 + 0 + 1 + 4) × ${d*d} ÷ 5 = ${2*d*d}; take the square root.`}],
[/^lim \(x → 0\) of \(e([⁰¹²³⁴⁵⁶⁷⁸⁹]+)ˣ − 1\) \/ x\?$/,m=>`(eᵏˣ − 1)/(kx) goes to 1, so the limit is k = ${unsup(m[1])}.`],
[/^lim \(x → 0\) of \(1 − cos (\d+)x\) \/ x²\?$/,m=>`1 − cos kx = 2 sin²(kx/2), which is about k²x²/2. So the limit is ${m[1]}²/2.`],
[/^y = \((\d*)x \+ (\d+)\)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\. dy\/dx at x = 0/,m=>{const a=+(m[1]||1),b=+m[2],n=unsup(m[3]);const s=n>2?sup(n-1):'';return`Chain rule: dy/dx = ${n} × ${a} × (${a===1?'':a}x + ${b})${s}. At x = 0 this is ${n} × ${a} × ${b}${s}.`}],
[/^(\d+) coins are tossed at once\. Probability of getting exactly (\d+) head/,m=>`${m[1]}C${m[2]} ways out of 2${sup(m[1])} = ${fact(+m[1])/(fact(+m[2])*fact(m[1]-m[2]))}/${2**m[1]}.`],
[/^Period of (sin|cos|tan)\((\d+)x\)\?$/,m=>m[1]==='tan'?`tan x repeats every π, so tan(${m[2]}x) repeats every π/${m[2]}.`:`${m[1]} x repeats every 2π, so ${m[1]}(${m[2]}x) repeats every 2π/${m[2]}.`],
[/^Length of the (major|minor) axis of x²\/(\d+) \+ y²\/(\d+) = 1/,m=>m[1]==='major'?`a² = ${m[2]}, so a = ${Math.sqrt(m[2])}. The major axis is 2a.`:`b² = ${m[3]}, so b = ${Math.sqrt(m[3])}. The minor axis is 2b.`],
[/^Length of the latus rectum of x²\/(\d+) \+ y²\/(\d+) = 1/,m=>`2b²/a = 2 × ${m[2]} ÷ ${Math.sqrt(m[1])}.`],
[/^Acute angle between the lines with slopes (\S+) and (\S+)\?$/,m=>`tan θ = |(m₁ − m₂) ÷ (1 + m₁m₂)| with m₁ = ${m[1]} and m₂ = ${m[2]}. If 1 + m₁m₂ = 0, the lines are perpendicular.`],
[/^Distance between the parallel lines (\d+)x \+ (\d+)y ([+−]) (\d+) = 0 and \d+x \+ \d+y ([+−]) (\d+) = 0/,m=>{const c1=num(m[3]+m[4]),c2=num(m[5]+m[6]),h=Math.sqrt(m[1]**2+m[2]**2);return`|c₁ − c₂| ÷ √(a² + b²) = ${Math.abs(c1-c2)} ÷ ${h}.`}],
[/^A is the 2×2 matrix with rows \((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\)\. \|A⁻¹\|/,m=>{const [a,b,c,d]=[1,2,3,4].map(i=>num(m[i]));return`|A| = ${N(a*d)} − ${P(b*c)} = ${N(a*d-b*c)}, and |A⁻¹| = 1 ÷ |A|.`}],
[/^How many terms are there in the AP (−?\d+), (−?\d+), .*, (−?\d+)\?$/,m=>{const a=num(m[1]),d=num(m[2])-a,l=num(m[3]);return`n = (l − a) ÷ d + 1 = (${N(l)} − ${P(a)}) ÷ ${P(d)} + 1.`}]
];

window.EXPLAIN_MAKE=r=>{
  const q=r.q,k=q.replace(/^(Probability of|Principal value of) /,'').replace(/( = \?|\?)$/,'');
  if(Object.prototype.hasOwnProperty.call(FIXED,k))return FIXED[k];
  for(const [re,f] of RULES){const m=q.match(re);if(m){const t=f(m,String(r.a));if(t)return t}}
  return'';
};
})();
