/* Realistic road cars. Each one is a smooth body worked out from a few curves: the line over the bonnet and boot, the
   width seen from above, and the line of the roof. Lamps, grilles and stripes are strips laid onto that body.
   They are our own designs with our own names. Don't add real makers' names, badges or exact copies: the site is public.
   f is forward (+) or back (-), y is up, x is to the side, all in metres. The car's front points to -z. */
import {BufferGeometry,Float32BufferAttribute,LatheGeometry,CylinderGeometry,TorusGeometry,BoxGeometry,SphereGeometry,Vector2} from 'three';
const H=Math.PI/2,DARK='#14161d',BLACK='#0a0b10',GLASS='#0d1620',CHROME='#dfe5ee',LAMP='#fff8e4',RED='#ff1f2e',AMBER='#ff9a1f';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
/* a smooth line through points [at, value] that never overshoots them */
function curve(p){
  p=[...p].sort((a,b)=>a[0]-b[0]);const n=p.length,d=[],m=[];
  for(let i=0;i<n-1;i++)d.push((p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]));
  for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return x=>{if(x<=p[0][0])return p[0][1];if(x>=p[n-1][0])return p[n-1][1];let i=0;while(x>p[i+1][0])i++;const h=p[i+1][0]-p[i][0],t=(x-p[i][0])/h,t2=t*t,t3=t2*t;
    return(2*t3-3*t2+1)*p[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*p[i+1][1]+(t3-t2)*h*m[i+1]}}
/* a grid of points with one colour for each square, and soft shading across it */
function sheet(k,rows,colour){
  const R=rows.length,C=rows[0].length,N=rows.map(r=>r.map(()=>[0,0,0])),tri=[];
  const q=(a,b,c,col)=>{const A=rows[a[0]][a[1]],B=rows[b[0]][b[1]],D=rows[c[0]][c[1]],u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D[0]-A[0],D[1]-A[1],D[2]-A[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    if(Math.hypot(...n)<1e-9)return;for(const p of[a,b,c])for(let i=0;i<3;i++)N[p[0]][p[1]][i]+=n[i];tri.push([a,b,c,col])};
  for(let i=0;i<R-1;i++)for(let j=0;j<C-1;j++){const c=colour(i,j);if(!c)continue;q([i,j],[i+1,j],[i+1,j+1],c);q([i,j],[i+1,j+1],[i,j+1],c)}
  k.tris(tri.map(([a,b,c,col])=>[[a,b,c].map(p=>rows[p[0]][p[1]]),[a,b,c].map(p=>{const n=N[p[0]][p[1]],l=Math.hypot(...n)||1;return n.map(x=>x/l)}),col]));
}
const uniq=a=>a.sort((x,y)=>y-x).filter((x,i,s)=>!i||s[i-1]-x>.004);

export function shell(k,g,s){
  const deck=curve(s.deck),wide=curve(s.wide),F=s.deck[0][0],B=s.deck[s.deck.length-1][0],[wf,wb]=s.wheels,r=s.r,R=s.arch,sill=s.sill??.2,cr0=s.crown??.035,round=s.round??.1,flare=s.flare??.03,tuck=s.tuck??.05;
  const bowF=s.bowF??.2,bowB=s.bowB??.12,lift=s.lift??.06,wy=r;
  const end=f=>f>0?smooth((f-(wf+R))/(F-wf-R)):-smooth((wb-R-f)/(wb-R-B)); /* 1 at the nose, -1 at the tail */
  const bow=(x,f)=>{const e=end(f),q=Math.min(1.1,(x/wide(f))**2);return f-(e>0?e*bowF:e*bowB)*q};
  const floor=f=>sill+lift*Math.abs(end(f));
  const bottom=f=>{let y=floor(f);for(const w of[wf,wb])if(Math.abs(f-w)<=R)y=Math.max(y,wy+Math.sqrt(R*R-(f-w)**2));return y};
  /* the wings rise over the wheels, so that the arches fit under them */
  const rise=[wf,wb].map(w=>[w,Math.max(0,wy+R+.035-(deck(w)-cr0-round))]),cr=f=>rise.reduce((c,[w,a])=>c-a*Math.exp(-(((f-w)/.5)**2)),cr0),bend=(x,e,f)=>{const c=cr(f),t=Math.min(x,e)/e;return c*(c<0?t*t*t:t*t)};
  const ys=f=>deck(f)-cr(f)-round; /* where the side ends and the rounded edge starts */
  const sideX=(y,f)=>{const t=clamp((y-sill)/(ys(f)-sill)),w=wide(f);let x=w*(t<.55?1-.045*((.55-t)/.55)**2:1-tuck*((t-.55)/.45)**2);
    x-=.014*smooth((t-.6)/.05)*(s.crease??1);for(const a of[wf,wb])x+=flare*Math.exp(-(((f-a)/.42)**2))*Math.sin(Math.PI*clamp(t*.9+.05));return x};
  const topY=(x,f)=>{x=Math.abs(x);const e=sideX(ys(f),f)-round,h=deck(f)-bend(x,e,f);return x<=e?h:h-round*(1-Math.sqrt(Math.max(0,1-((x-e)/round)**2)))};
  const inside=(x,y,f)=>y<=topY(x,f)&&(y>ys(f)||Math.abs(x)<=sideX(y,f))&&y>=floor(f)-.02;
  /* ---- the body ---- */
  const st=[F,F-.03,F-.08,F-.15,B+.15,B+.08,B+.03,B];for(let i=1;i<34;i++)st.push(F+(B-F)*i/34);
  for(const w of[wf,wb])for(let i=0;i<=12;i++)st.push(w+R*Math.cos(Math.PI*i/12));for(const w of[wf,wb])st.push(w+R+.006,w-R-.006);
  const doors=s.doors||[];for(const d of doors)st.push(d+.007,d-.007);if(s.hood!=null)st.push(s.hood+.008,s.hood-.008);if(s.boot!=null)st.push(s.boot+.008,s.boot-.008);
  const S=uniq(st),SIDE=[0,.1,.22,.36,.5,.6,.65,.8,1],half=f=>{
    const out=[],lo=floor(f),b=bottom(f),e=ys(f);for(const t of SIDE){const y=Math.max(b,lo+(e-lo)*t);out.push([sideX(Math.min(y,e),f),Math.min(y,Math.max(b,e))])}
    const X=sideX(e,f)-round,top=deck(f)-cr(f);for(let i=1;i<=4;i++){const a=H*i/4;out.push([X+round*Math.cos(a),top-round*(1-Math.sin(a))])}
    for(const q of[.8,.55,.28])out.push([X*q,topY(X*q,f)]);out.push([0,deck(f)]);return out.map(([x,y])=>[x,Math.max(y,b)])};
  const ring=f=>{const h=half(f);return[...h.map(([x,y])=>[x,y]),...h.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,-bow(x,f)])};
  const nS=SIDE.length,rings=S.map(ring),C=rings[0].length,two=s.lower||s.paint;
  const isDoor=(f0,f1)=>f0-f1<.02&&doors.some(d=>Math.abs(d-(f0+f1)/2)<.006),isCut=(f0,f1,v)=>v!=null&&f0-f1<.02&&Math.abs(v-(f0+f1)/2)<.006;
  sheet(k,rings.map(r=>[...r].reverse()),(i,j)=>{const m=Math.min(j,C-2-j),f=(S[i]+S[i+1])/2; /* m: how far up the side */
    if(m>0&&m<nS+1&&isDoor(S[i],S[i+1]))return BLACK;if(m>=nS+1&&(isCut(S[i],S[i+1],s.hood)||isCut(S[i],S[i+1],s.boot)))return BLACK;
    if(m===0)return s.skirt||DARK;if(s.lower&&m<=s.lowerRows)return s.lower;if(s.top&&m>=nS+2&&f>=(s.topTo??-9))return s.top;return s.paint});
  /* the flat faces of the nose and the tail */
  for(const [f,d] of[[F,1],[B,-1]]){const h=half(f),n=8;const rows=h.map(([x,y])=>[...Array(n+1)].map((_,i)=>{const X=x*(1-2*i/n);return[X,y,-bow(X,f)]}));sheet(k,d>0?rows.map(r=>[...r].reverse()):rows,(i)=>i===0?DARK:s.paint)}
  /* dark insides, so that nobody looks through the wheel arches */
  const wm=wide(0);for(let a=B+bowB+.08;a<F-bowF-.08;a+=.16){const b=Math.min(a+.16,F-bowF-.08),lo=sill+.03;let top=9,w=9;
    for(const f of[a,b,b+bowF,a-bowB]){const q=clamp(f,B,F);top=Math.min(top,deck(q)-cr0-round*.6-.05);w=Math.min(w,wide(q)-.34)}if(top>lo+.02)k.box(w*2,top-lo,b-a+.002,BLACK,0,(top+lo)/2,-(a+b)/2)}
  for(const w of[wf,wb])for(const q of[-1,1]){const a=[],n=12;for(let i=0;i<=n;i++){const t=Math.PI*i/n,ff=w+R*Math.cos(t),y=wy+R*Math.sin(t);a.push([1,.55].map(z=>[q*sideX(Math.max(y,floor(ff)),ff)*z,y,-ff]))}
    sheet(k,q>0?a:a.map(x=>[...x].reverse()),()=>BLACK);
    if(s.clad)for(let i=0;i<n;i++){const t=Math.PI*(i+.5)/n,rr=R+.035,ff=w+rr*Math.cos(t),y=wy+rr*Math.sin(t);k.add(new BoxGeometry(.05,.085,rr*Math.PI/n*1.15),s.clad,q*(sideX(y,ff)+.012),y,-ff,{rx:t-H})}}
  if(s.clad)for(const q of[-1,1])k.box(.05,.13,wf-wb-2*R,s.clad,q*(wm*.985),sill+.06,-(wf+wb)/2);

  /* ---- the cabin: glass, with the roof and its posts in one line ---- */
  const c=s.cabin,roof=curve(c.roof),cF=c.roof[0][0],cB=c.roof[c.roof.length-1][0],inset=c.inset??.1,lean=c.lean??.5,rc=c.round??.12,cbow=c.bow??.2,[g0,g1,g2,g3]=c.glass;
  const cb=f=>deck(f)-cr0-.03,cw=f=>wide(clamp(f,B+.1,F))-inset;
  const cbowed=(x,f)=>{const q=Math.min(1,(x/cw(f))**2);return f-(f>g1?smooth((f-g1)/(cF-g1))*cbow*q:f<g2?-smooth((g2-f)/(g2-cB))*(c.bowB??.1)*q:0)};
  const cs=[cF,cB,g0,g1,g2,g3,...(c.side||[]),...(c.posts||[]).flatMap(p=>[p[0],p[1]])];for(let i=1;i<20;i++)cs.push(cF+(cB-cF)*i/20);for(const [a,b] of[[g0,g1],[g2,g3]])for(let i=1;i<5;i++)cs.push(a+(b-a)*i/5);
  const CS=uniq(cs),chalf=f=>{const y0=cb(f),h=Math.max(.004,roof(f)-y0),q=Math.min(rc,h*.5),X=y=>cw(f)-lean*(y-y0)-.05*Math.sin(Math.PI*clamp((y-y0)/h))*0,o=[];
    for(const t of[0,.12,.5,1]){const y=y0+(h-q-.02*Math.min(1,h*4))*t;o.push([X(y),y])}const e=o[3],ex=e[0]-q*.9,ty=y0+h-.02*Math.min(1,h*4);for(let i=1;i<=3;i++){const a=H*i/3;o.push([ex+q*.9*Math.cos(a),ty-q*(1-Math.sin(a))])}
    for(const w of[.66,.33,0])o.push([ex*w,ty+.02*Math.min(1,h*4)*(1-w*w)]);return o};
  if(!c.open){const cr2=CS.map(f=>{const h=chalf(f);return[...h,...h.slice(0,-1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,-cbowed(x,f)])}),cC=cr2[0].length,rp=c.roofPaint||s.paint;
  sheet(k,cr2.map(r=>[...r].reverse()),(i,j)=>{const m=Math.min(j,cC-2-j),f=(CS[i]+CS[i+1])/2;
    if(m<3){if(m===0)return c.trim||BLACK;if(f<c.side[0]&&f>c.side[1])return(c.posts||[]).some(p=>f<p[0]&&f>p[1])?(c.postPaint||BLACK):GLASS;return f>=c.side[0]?rp:c.rear||s.paint}
    if(m<6)return f<g2-.02&&c.rear?c.rear:rp;
    return f<g0&&f>g1||f<g2&&f>g3?GLASS:c.glassRoof&&f<=g1&&f>=g2?'#0a1016':f>=g0?BLACK:rp})}

  /* ---- things on the surface ---- */
  const find=(x,y,d)=>{let f=d>0?F:B,n=0;while(!inside(x,y,f)&&n++<60)f-=d*.03;if(n){let a=f+d*.03,b=f;for(let i=0;i<8;i++){const m=(a+b)/2;if(inside(x,y,m))b=m;else a=m}f=b}return bow(x,f)};
  const on={front:(x,y)=>[x*1.006,y,-find(x,y,1)-.01],rear:(x,y)=>[x*1.006,y,-find(x,y,-1)+.01],
    side:(f,y)=>{let q=f;for(let i=0;i<6;i++)q+=f-bow(sideX(Math.min(y,ys(q)),q),q);return[(y>ys(q)?sideX(ys(q),q):sideX(y,q))+.008,y,-f]},top:(x,f)=>[x,topY(x,f)+.008,-bow(x,f)],
    /* on the glass and the roof of the cabin */
    roof:(x,f)=>{const h=chalf(f);let y=h[h.length-1][1];return[x,y-.02*(x/.5)**2+.009,-cbowed(x,f)]}};
  const at=(p,n)=>[...Array(n+1)].map((_,i)=>{const t=i/n*(p.length-1),j=Math.min(p.length-2,Math.floor(t)),u=t-j;return[p[j][0]+(p[j+1][0]-p[j][0])*u,p[j][1]+(p[j+1][1]-p[j][1])*u]});
  /* a strip between two lines a and b. both: also on the other side of the car */
  const strip=(where,a,b,col,{glow=false,both=true,n=8,m=2,out=0}={})=>{const A=at(a,n),D=at(b,n),kit=glow?g:k;
    for(const q of both?[1,-1]:[1]){const rows=[...Array(m+1)].map((_,i)=>A.map((p,j)=>{const u=i/m,x=p[0]+(D[j][0]-p[0])*u,y=p[1]+(D[j][1]-p[1])*u,v=on[where](x,y);v[where==='side'?0:where==='front'||where==='rear'?2:1]+=where==='front'?-out:out;return[v[0]*q,v[1],v[2]]}));
      /* turned so that the strip faces away from the car */
      const c=n>>1,P=rows[0][c],Q=rows[m][c],T=rows[0][c+1]||rows[0][c-1],u=[Q[0]-P[0],Q[1]-P[1],Q[2]-P[2]],w=[T[0]-P[0],T[1]-P[1],T[2]-P[2]],nn=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
      const ok=where==='side'?nn[0]*q:where==='front'?-nn[2]:where==='rear'?nn[2]:nn[1];sheet(kit,ok>0?rows:rows.map(r=>[...r].reverse()),()=>col)}};
  /* a rectangle: left, right, bottom, top */
  const patch=(where,x0,x1,y0,y1,col,o)=>strip(where,[[x0,y0],[x1,y0]],[[x0,y1],[x1,y1]],col,o);
  /* an oval: middle, half width, half height */
  const oval=(where,x,y,a,b,col,o)=>{const e=q=>[...Array(13)].map((_,i)=>{const t=Math.PI*i/12;return[x-a*Math.cos(t),y+q*b*Math.sin(t)]});strip(where,e(1),e(-1),col,{n:12,m:4,...o})};
  const mirror=(f,y,col,w=.17)=>{for(const q of[-1,1]){const x=cw(f)+.02;const e=new SphereGeometry(1,12,8);e.scale(w*.62,.075,.075);k.add(e,col,q*(x+.13),y,-f);k.box(.14,.03,.05,BLACK,q*(x+.02),y-.05,-f)}};
  const handle=(f,y,col=CHROME)=>{for(const q of[-1,1])k.box(.02,.028,.17,col,q*(sideX(y,f)+.012),y,-f)};
  wheel4(k,s);
  /* the round edge of the roof, for rails */
  const edge=f=>chalf(f)[5];
  return{F,B,strip,patch,oval,mirror,handle,sideX,deck,wide,roof,edge,find,on,ys};
}
/* wheels with a round tyre, a brake and spokes. style: how many spokes and how they look */
function wheel4(k,s){
  const [wf,wb]=s.wheels,W=s.tyre||.25,st=s.rim||{},n=st.n||5;
  for(const [f,r] of[[wf,s.r],[wb,s.rb||s.r]])for(const q of[-1,1]){
    const x=q*(s.wide.reduce((m,p)=>Math.max(m,p[1]),0)-W/2-.015),i=r*(st.size||.7),h=W/2,face=x+q*(h-.03);
    k.add(new LatheGeometry([[i,-h],[r*.93,-h],[r,-h*.62],[r,h*.62],[r*.93,h],[i,h],[i*.95,h*.7]].map(p=>new Vector2(p[0],p[1])),26),'#17181e',x,r,-f,{rz:H});
    k.add(new CylinderGeometry(i*.97,i*.97,W*.5,22),'#1b1d24',x-q*.03,r,-f,{rz:H});k.add(new CylinderGeometry(i*.66,i*.66,W*.56,20),'#8f96a3',x-q*.02,r,-f,{rz:H});
    k.box(.05,i*.5,i*.34,st.caliper||'#c81e2a',x+q*W*.26,r+i*.38,-f-i*.36,{rx:.75});
    k.add(new TorusGeometry(i*.95,.018,6,26),st.lip||st.c||CHROME,face,r,-f,{ry:H});
    if(st.steel){k.add(new CylinderGeometry(i*.93,i*.93,.03,22),st.c,face-q*.02,r,-f,{rz:H});for(let a=0;a<n;a++){const t=a/n*Math.PI*2;k.add(new CylinderGeometry(i*.13,i*.13,.036,10),BLACK,face-q*.02,r+Math.cos(t)*i*.6,-f+Math.sin(t)*i*.6,{rz:H})}}
    else for(let a=0;a<n;a++)for(const d of st.twin?[-.13,.13]:[0]){const t=a/n*Math.PI*2+d,b=new BoxGeometry(.035,i*.86,i*(st.w||.2));b.translate(0,i*.5,0);k.add(b,st.c||'#cfd5df',face-q*.012,r,-f,{rx:t})}
    k.add(new CylinderGeometry(i*.2,i*.2,.05,12),st.hub||st.c||CHROME,face-q*.005,r,-f,{rz:H});
  }
}
/* our own badge: a gold diamond on a dark disc */
export const badge=(k,x,y,z,r=.055)=>{k.add(new CylinderGeometry(r,r,.012,16),CHROME,x,y,z,{rx:H});k.add(new CylinderGeometry(r*.8,r*.8,.016,16),'#15171f',x,y,z,{rx:H});k.box(r*.8,r*.8,.022,'#f2b632',x,y,z,{rz:H/2})};
export const plate=(c,y)=>{c.patch('rear',-.27,.27,y-.075,y+.075,BLACK,{both:false,n:6,out:.006});c.patch('rear',-.245,.245,y-.055,y+.055,'#f4f4ee',{both:false,n:6,out:.018})};
export const pipes=(k,c,xs,y,r=.05)=>{for(const x of xs)for(const q of[-1,1]){const z=-c.find(x,y,-1)-.02;k.add(new CylinderGeometry(r,r,.16,14),CHROME,q*x,y,z-.02,{rx:H});k.add(new CylinderGeometry(r*.75,r*.75,.165,14),BLACK,q*x,y,z-.018,{rx:H})}};
export const bars=(c,x0,x1,y0,y1,n,col,o)=>{for(let i=0;i<n;i++){const y=y0+(y1-y0)*(i+.5)/n;c.patch('front',x0,x1,y-.007,y+.007,col,{both:false,out:.012,n:10,m:1,...o})}};

export const ROAD={
  /* Streetblade: a sharp sports saloon */
  sedan(k,g){
    const p='#0f55d6',c=shell(k,g,{paint:p,deck:[[2.2,.6],[2.12,.7],[1.7,.8],[.95,.89],[0,.93],[-1.3,.97],[-1.95,.98],[-2.12,.95],[-2.2,.84]],wide:[[2.2,.84],[1.75,.92],[0,.92],[-1.5,.94],[-2.2,.88]],wheels:[1.36,-1.32],r:.345,arch:.385,doors:[.72,-.22,-1.02],hood:.94,boot:-1.72,flare:.035,bowF:.24,
      cabin:{roof:[[.98,.87],[.55,1.12],[.12,1.31],[-.35,1.37],[-.85,1.32],[-1.3,1.15],[-1.72,.95]],glass:[.93,.16,-.86,-1.6],side:[.74,-1.32],posts:[[-.18,-.26],[-1.02,-1.07]],lean:.5,inset:.09},rim:{n:5,twin:true,c:'#c9ced8',w:.13},tyre:.25});
    c.strip('front',[[.44,.66],[.82,.7]],[[.46,.56],[.84,.62]],BLACK);c.strip('front',[[.47,.645],[.8,.685]],[[.47,.625],[.8,.665]],LAMP,{glow:true,out:.012});c.strip('front',[[.52,.6],[.58,.606]],[[.52,.575],[.58,.58]],LAMP,{glow:true,out:.012});c.strip('front',[[.66,.62],[.72,.626]],[[.66,.592],[.72,.598]],LAMP,{glow:true,out:.012});
    c.strip('front',[[-.38,.64],[.38,.64]],[[-.3,.46],[.3,.46]],BLACK,{both:false,n:10});bars(c,-.32,.32,.48,.62,4,'#5b616e');c.strip('front',[[-.4,.655],[.4,.655]],[[-.39,.635],[.39,.635]],CHROME,{both:false,out:.01});
    c.strip('front',[[.5,.44],[.8,.48]],[[.56,.32],[.8,.34]],BLACK);c.patch('front',-.44,.44,.3,.38,BLACK,{both:false});badge(k,0,.685,-2.19,.04);
    c.strip('rear',[[.4,.86],[.84,.88]],[[.42,.75],[.84,.77]],'#3a0a10');c.strip('rear',[[.42,.845],[.82,.862]],[[.42,.82],[.82,.835]],RED,{glow:true,out:.012});c.strip('rear',[[.78,.84],[.82,.84]],[[.78,.78],[.82,.78]],RED,{glow:true,out:.012});
    plate(c,.62);c.strip('rear',[[-.72,.42],[.72,.42]],[[-.62,.29],[.62,.29]],BLACK,{both:false,n:10});pipes(k,c,[.5,.62],.36);badge(k,0,.84,2.235,.045);
    k.box(1.3,.025,.13,p,0,1.0,2.03,{rx:.12});c.mirror(.7,1.0,p);c.handle(-.05,.77,p);c.handle(-.86,.78,p);c.strip('side',[[.98,.62],[.78,.64]],[[.98,.52],[.82,.54]],BLACK,{n:3});
    return{h:1.95,jet:[2.2,.36],shine:1}},

  /* Regent: a long luxury saloon */
  luxury(k,g){
    const p='#aeb6c2',c=shell(k,g,{paint:p,deck:[[2.24,.64],[2.18,.76],[1.8,.85],[.85,.93],[0,.96],[-1.2,.98],[-1.95,.97],[-2.16,.92],[-2.24,.8]],wide:[[2.24,.84],[1.8,.92],[0,.93],[-1.6,.93],[-2.24,.85]],wheels:[1.42,-1.4],r:.35,arch:.39,doors:[.7,-.3,-1.12],hood:.84,boot:-1.86,flare:.015,bowF:.2,bowB:.16,round:.13,
      cabin:{roof:[[.9,.9],[.45,1.15],[0,1.35],[-.5,1.42],[-1.05,1.37],[-1.5,1.19],[-1.92,.95]],glass:[.84,.05,-1.05,-1.78],side:[.66,-1.5],posts:[[-.26,-.34],[-1.14,-1.19]],lean:.46,inset:.09,trim:CHROME},rim:{n:10,c:'#e3e7ee',w:.1,caliper:'#444'},tyre:.25,lower:null});
    c.strip('front',[[-.4,.74],[0,.77],[.4,.74]],[[-.34,.44],[0,.42],[.34,.44]],CHROME,{both:false,n:12});c.strip('front',[[-.36,.72],[0,.748],[.36,.72]],[[-.305,.46],[0,.44],[.305,.46]],BLACK,{both:false,n:12,out:.012});bars(c,-.33,.33,.47,.71,5,CHROME,{out:.022});for(const x of[-.16,0,.16])c.patch('front',x-.008,x+.008,.46,.73,CHROME,{both:false,out:.024,n:1,m:3});
    c.strip('front',[[.47,.73],[.83,.77]],[[.49,.6],[.8,.62]],'#20242d');c.strip('front',[[.49,.715],[.82,.752]],[[.49,.695],[.82,.73]],LAMP,{glow:true,out:.012});for(const x of[.56,.69])c.strip('front',[[x-.035,.675],[x+.035,.68]],[[x-.035,.63],[x+.035,.632]],LAMP,{glow:true,out:.012,n:2});
    c.strip('front',[[.44,.4],[.8,.44]],[[.46,.31],[.8,.33]],BLACK);c.strip('front',[[-.8,.305],[.8,.305]],[[-.8,.29],[.8,.29]],CHROME,{both:false,out:.012,n:14});
    c.strip('rear',[[.36,.86],[.8,.89]],[[.4,.73],[.82,.77]],'#4a0a12');c.strip('rear',[[.4,.84],[.79,.868]],[[.41,.81],[.8,.838]],RED,{glow:true,out:.012});c.strip('rear',[[.43,.785],[.8,.812]],[[.43,.765],[.8,.79]],RED,{glow:true,out:.012});c.patch('rear',-.4,.4,.845,.865,CHROME,{both:false,out:.012,n:10});
    plate(c,.68);badge(k,0,.79,2.265,.05);c.strip('rear',[[.42,.4],[.72,.4]],[[.44,.32],[.7,.32]],CHROME);c.strip('rear',[[.45,.385],[.69,.385]],[[.47,.335],[.67,.335]],BLACK,{out:.012});c.strip('side',[[.98,.36],[-.98,.36]],[[.98,.34],[-.98,.34]],CHROME,{n:12,m:1});
    c.mirror(.62,1.03,p);c.handle(-.1,.79);c.handle(-.96,.8);k.box(.012,.09,.05,CHROME,0,.87,-1.98);
    return{h:2,jet:[2.25,.36],shine:1}},

  /* Nimbus: a round sports coupe with its engine in the back */
  coupe(k,g){
    const p='#e9edf2',c=shell(k,g,{paint:p,deck:[[2.08,.52],[2.0,.62],[1.6,.74],[.95,.8],[0,.86],[-.9,.93],[-1.6,.9],[-2.0,.78],[-2.1,.66]],wide:[[2.08,.76],[1.55,.88],[.3,.88],[-1.1,.96],[-1.7,.95],[-2.1,.84]],wheels:[1.24,-1.24],r:.34,arch:.38,doors:[.68,-.5],hood:.95,flare:.05,bowF:.3,bowB:.2,round:.15,crown:.02,tuck:.09,
      cabin:{roof:[[.95,.79],[.5,1.06],[.08,1.24],[-.32,1.28],[-.8,1.21],[-1.3,1.04],[-1.85,.8]],glass:[.9,.1,-.62,-1.35],side:[.72,-1.02],posts:[[-.5,-.55]],lean:.52,inset:.1,round:.16},rim:{n:5,c:'#d7dce5',w:.22,caliper:'#ffcf14'},tyre:.29});
    c.oval('front',.6,.66,.125,.105,CHROME);c.oval('front',.6,.66,.112,.093,'#1b2029',{out:.008});for(const [a,b] of[[-.045,.036],[.045,.036],[-.045,-.036],[.045,-.036]])c.oval('front',.6+a,.66+b,.03,.024,LAMP,{glow:true,out:.016});
    c.strip('front',[[-.72,.42],[.72,.42]],[[-.66,.3],[.66,.3]],BLACK,{both:false,n:12});c.strip('front',[[.4,.45],[.7,.47]],[[.4,.43],[.7,.45]],LAMP,{glow:true,out:.014});badge(k,0,.6,-2.075,.045);
    /* one light from side to side */
    c.strip('rear',[[-.82,.74],[.82,.74]],[[-.83,.68],[.83,.68]],'#4a0a12',{both:false,n:16});c.strip('rear',[[-.81,.72],[.81,.72]],[[-.81,.7],[.81,.7]],RED,{both:false,glow:true,out:.014,n:16});
    for(let i=0;i<6;i++)c.patch('top',-.34+.02*i,.34-.02*i,-1.5-.06*i,-1.53-.06*i,BLACK,{both:false,n:4,m:1});
    k.box(1.3,.03,.22,p,0,1.0,1.95,{rx:-.1});for(const q of[-1,1])k.box(.03,.16,.12,DARK,q*.5,.92,1.93);
    plate(c,.54);c.strip('rear',[[-.7,.36],[.7,.36]],[[-.6,.28],[.6,.28]],BLACK,{both:false,n:10});pipes(k,c,[.12,.24],.36);c.mirror(.6,.92,p);c.handle(-.3,.72,p);c.strip('side',[[-.82,.72],[-1.0,.74]],[[-.86,.56],[-.98,.58]],BLACK,{n:3});
    c.patch('top',.1,.24,1.95,1.0,'#c4122b',{n:3,m:10});
    return{h:1.85,jet:[2.12,.36],shine:1}},

  /* Emerald GT: a long bonnet, a low roof and a short tail */
  gt(k,g){
    const p='#0b5a3a',c=shell(k,g,{paint:p,deck:[[2.24,.54],[2.14,.66],[1.6,.79],[.6,.87],[0,.9],[-1.1,.96],[-1.7,.93],[-2.08,.84],[-2.2,.7]],wide:[[2.24,.72],[1.7,.9],[.2,.89],[-1.2,.96],[-1.8,.92],[-2.2,.78]],wheels:[1.42,-1.24],r:.355,arch:.395,doors:[.42,-.68],hood:.55,flare:.05,bowF:.28,bowB:.2,round:.14,tuck:.08,
      cabin:{roof:[[.56,.86],[.12,1.1],[-.28,1.24],[-.62,1.27],[-1.05,1.19],[-1.5,1.03],[-1.98,.84]],glass:[.5,-.26,-.95,-1.72],side:[.32,-1.2],posts:[[-.7,-.74]],lean:.52,inset:.12,round:.14},rim:{n:6,twin:true,c:'#b9bfca',w:.11},tyre:.29});
    c.strip('front',[[-.4,.6],[0,.63],[.4,.6]],[[-.34,.42],[0,.37],[.34,.42]],CHROME,{both:false,n:12});c.strip('front',[[-.37,.585],[0,.612],[.37,.585]],[[-.315,.43],[0,.385],[.315,.43]],BLACK,{both:false,n:12,out:.012});bars(c,-.3,.3,.44,.57,4,'#7d8492',{out:.02});
    c.strip('front',[[.44,.66],[.66,.76]],[[.5,.57],[.72,.66]],'#161b22',{n:8});c.strip('front',[[.46,.65],[.66,.742]],[[.475,.625],[.675,.715]],LAMP,{glow:true,out:.014});
    c.strip('front',[[.44,.42],[.7,.48]],[[.5,.32],[.7,.34]],BLACK);badge(k,0,.65,-2.225,.04);
    c.strip('rear',[[.3,.8],[.74,.83]],[[.34,.74],[.75,.76]],'#4a0a12');c.strip('rear',[[.32,.785],[.73,.812]],[[.33,.765],[.74,.79]],RED,{glow:true,out:.014});
    plate(c,.6);c.strip('rear',[[-.62,.4],[.62,.4]],[[-.52,.28],[.52,.28]],BLACK,{both:false});pipes(k,c,[.44],.36,.07);
    c.strip('side',[[.98,.66],[.62,.68]],[[.96,.54],[.7,.56]],BLACK,{n:4});c.strip('side',[[.98,.61],[.6,.625]],[[.98,.595],[.6,.61]],CHROME,{n:4,out:.012});
    for(const q of[-1,1])for(let i=0;i<4;i++)c.strip('top',[[q*(.26+.02*i),1.3-.07*i],[q*(.42+.02*i),1.32-.07*i]],[[q*(.26+.02*i),1.27-.07*i],[q*(.42+.02*i),1.29-.07*i]],BLACK,{both:false,n:2,m:1});
    c.mirror(.28,.98,p);c.handle(-.5,.76);
    return{h:1.85,jet:[2.22,.36],shine:1}},

  /* Lumen: electric, clean and quiet, with a glass roof */
  electric(k,g){
    const p='#f4f6f8',c=shell(k,g,{paint:p,deck:[[2.16,.6],[2.08,.71],[1.65,.82],[1.05,.9],[0,.94],[-1.3,1.0],[-1.9,1.0],[-2.1,.95],[-2.18,.82]],wide:[[2.16,.8],[1.65,.91],[0,.92],[-1.5,.93],[-2.18,.84]],wheels:[1.36,-1.36],r:.35,arch:.39,doors:[.78,-.2,-1.08],hood:1.08,boot:-1.76,flare:.03,bowF:.28,bowB:.18,round:.15,crease:.3,
      cabin:{roof:[[1.14,.88],[.6,1.15],[.12,1.34],[-.35,1.41],[-.9,1.35],[-1.4,1.18],[-1.88,.98]],glass:[1.08,.3,-.35,-1.7],side:[.84,-1.42],posts:[[-.18,-.23],[-1.12,-1.16]],lean:.5,inset:.09,glassRoof:true,round:.13},rim:{n:5,c:'#2a2d36',w:.36,lip:'#8a90a0',hub:'#c9ced8'},tyre:.25,skirt:BLACK});
    c.strip('front',[[.42,.67],[.82,.76]],[[.46,.6],[.82,.66]],'#161a21');c.strip('front',[[.44,.66],[.81,.745]],[[.45,.64],[.81,.722]],LAMP,{glow:true,out:.014});c.strip('front',[[-.42,.655],[.42,.655]],[[-.42,.647],[.42,.647]],'#bfefff',{both:false,glow:true,out:.012,n:10});
    c.strip('front',[[-.6,.38],[.6,.38]],[[-.55,.3],[.55,.3]],BLACK,{both:false,n:10});badge(k,0,.6,-2.165,.045);
    c.strip('rear',[[-.82,.89],[.82,.89]],[[-.83,.83],[.83,.83]],'#3a0a10',{both:false,n:16});c.strip('rear',[[-.81,.868],[.81,.868]],[[-.81,.85],[.81,.85]],RED,{both:false,glow:true,out:.014,n:16});c.strip('rear',[[.6,.83],[.83,.84]],[[.64,.74],[.82,.74]],'#5a0d16');
    plate(c,.62);c.strip('rear',[[-.74,.4],[.74,.4]],[[-.66,.29],[.66,.29]],BLACK,{both:false,n:10});c.mirror(.8,1.01,BLACK);c.handle(-.03,.79,'#cfd5dd');c.handle(-.9,.8,'#cfd5dd');
    g.box(.02,.02,.12,'#5ef0b0',.935,.74,1.62);
    return{h:2,jet:[2.2,.5],shine:.6}},

  /* Vortex: a wedge */
  wedge(k,g){
    const p='#d9e80c',c=shell(k,g,{paint:p,deck:[[2.2,.38],[2.12,.46],[1.6,.66],[.9,.79],[0,.88],[-1.0,.95],[-1.8,.93],[-2.08,.88],[-2.16,.76]],wide:[[2.2,.86],[1.6,.95],[.4,.93],[-.9,1.0],[-1.7,.99],[-2.16,.92]],wheels:[1.32,-1.28],r:.34,rb:.355,arch:.385,doors:[.72,-.42],sill:.16,flare:.035,bowF:.32,bowB:.08,round:.07,crown:.015,tuck:.1,crease:2.6,
      cabin:{roof:[[1.05,.72],[.5,.96],[0,1.12],[-.3,1.14],[-.75,1.09],[-1.25,1.0],[-1.75,.93]],glass:[1.0,-.02,-.5,-1.0],side:[.7,-.82],posts:[[-.44,-.5]],lean:.62,inset:.16,round:.09},rim:{n:5,twin:true,c:'#1d2027',w:.13,lip:'#c9b40a',size:.74},tyre:.31,skirt:BLACK});
    c.strip('front',[[.46,.5],[.8,.62]],[[.5,.42],[.86,.5]],BLACK);c.strip('front',[[.5,.485],[.78,.585]],[[.52,.468],[.8,.565]],LAMP,{glow:true,out:.014});c.strip('front',[[.62,.52],[.68,.47]],[[.645,.53],[.705,.48]],LAMP,{glow:true,out:.014,n:2});
    c.strip('front',[[.24,.37],[.84,.42]],[[.4,.24],[.84,.24]],BLACK);c.strip('front',[[-.2,.32],[.2,.32]],[[-.3,.23],[.3,.23]],BLACK,{both:false});for(const q of[-1,1])k.box(.03,.14,.1,p,q*.6,.31,-2.08,{rz:q*-.4});
    k.box(1.75,.03,.3,BLACK,0,.19,-2.03);
    c.strip('side',[[-.42,.82],[-.86,.86]],[[-.5,.42],[-.86,.5]],BLACK,{n:10,m:8,out:.016});c.strip('side',[[.7,.3],[-.8,.4]],[[.7,.24],[-.8,.24]],BLACK,{n:8});
    c.strip('rear',[[-.88,.82],[.88,.82]],[[-.86,.6],[.86,.6]],BLACK,{both:false,n:14});c.strip('rear',[[.44,.78],[.84,.78]],[[.46,.755],[.84,.755]],RED,{glow:true,out:.014});c.strip('rear',[[.52,.755],[.6,.665]],[[.55,.755],[.63,.665]],RED,{glow:true,out:.014,n:3});c.strip('rear',[[.74,.755],[.82,.665]],[[.77,.755],[.85,.665]],RED,{glow:true,out:.014,n:3});
    c.strip('rear',[[-.8,.42],[.8,.42]],[[-.7,.24],[.7,.24]],BLACK,{both:false});for(const x of[-.45,-.22,0,.22,.45])k.box(.025,.2,.34,'#262a33',x,.3,2.12);pipes(k,c,[.1,.22],.52,.06);
    for(let i=0;i<5;i++)k.box(.86-.07*i,.02,.13,BLACK,0,1.08-.034*i,.74+.2*i,{rx:.55});
    k.box(1.86,.035,.34,BLACK,0,1.27,2.02,{rx:-.1});for(const q of[-1,1]){k.box(.035,.36,.2,BLACK,q*.6,1.1,1.98,{rx:-.2});k.box(.025,.15,.4,p,q*.93,1.26,2.02)}badge(k,0,.47,-2.12,.035);
    c.mirror(.62,.92,BLACK);plate(c,.66);
    return{h:1.9,jet:[2.2,.52],shine:1}},

  /* Zenith: a hypercar in two colours */
  hyper(k,g){
    const p='#e2560f',b='#15161d',c=shell(k,g,{paint:p,deck:[[2.14,.44],[2.06,.56],[1.6,.72],[.95,.8],[0,.87],[-.95,.94],[-1.6,.88],[-2.0,.78],[-2.12,.64]],wide:[[2.14,.78],[1.55,.94],[.45,.9],[-.9,1.0],[-1.6,.98],[-2.12,.86]],wheels:[1.28,-1.26],r:.345,rb:.36,arch:.39,sill:.16,flare:.055,bowF:.34,bowB:.2,round:.16,crown:.02,tuck:.1,
      cabin:{roof:[[1.05,.76],[.55,1.0],[.05,1.17],[-.25,1.19],[-.75,1.12],[-1.3,.99],[-1.9,.8]],glass:[1.0,.05,-.55,-1.05],side:[.76,-.7],posts:[],lean:.62,inset:.14,round:.16,rear:b,roofPaint:b},rim:{n:10,c:'#e8ecf3',w:.09,size:.74,caliper:'#e2560f'},tyre:.32,skirt:BLACK});
    /* the dark back half, behind a round line */
    c.strip('side',[[.5,.2],[.1,.32],[-.12,.52],[-.2,.7],[-.18,.8]],[[-.83,.2],[-.84,.35],[-.84,.52],[-.78,.7],[-.7,.8]],b,{n:18,m:10,out:.006});c.strip('side',[[.52,.2],[.12,.32],[-.1,.52],[-.18,.7],[-.16,.8]],[[.56,.2],[.15,.32],[-.07,.52],[-.15,.7],[-.13,.8]],CHROME,{n:16,m:1,out:.01});
    for(let i=0;i<4;i++)c.strip('front',[[.56+.075*i,.6+.016*i],[.62+.075*i,.612+.016*i]],[[.565+.075*i,.565+.016*i],[.625+.075*i,.577+.016*i]],LAMP,{glow:true,out:.014,n:2});
    c.strip('front',[[-.22,.44],[0,.5],[.22,.44]],[[-.26,.28],[0,.27],[.26,.28]],CHROME,{both:false,n:12});c.strip('front',[[-.195,.43],[0,.485],[.195,.43]],[[-.235,.29],[0,.285],[.235,.29]],BLACK,{both:false,n:12,out:.012});c.strip('front',[[.34,.4],[.74,.46]],[[.38,.27],[.74,.29]],BLACK);badge(k,0,.545,-2.125,.035);
    c.strip('rear',[[-.84,.7],[.84,.7]],[[-.82,.42],[.82,.42]],b,{both:false,n:14});c.strip('rear',[[-.82,.645],[.82,.645]],[[-.82,.625],[.82,.625]],RED,{both:false,glow:true,out:.014,n:16});c.strip('rear',[[-.66,.38],[.66,.38]],[[-.56,.24],[.56,.24]],BLACK,{both:false});
    pipes(k,c,[.09],.5,.08);k.box(1.72,.035,.36,b,0,1.16,1.9,{rx:-.08});for(const q of[-1,1])k.box(.05,.34,.16,CHROME,q*.42,1.0,1.84,{rx:-.2});
    for(let f=-.35;f>-1.7;f-=.09)k.box(.03,.05,.1,p,0,c.roof(f-.045)+.018,-f+.045,{rx:Math.atan((c.roof(f)-c.roof(f-.09))/.09)});c.mirror(.68,.92,b);c.handle(.02,.66,p);
    return{h:1.9,jet:[2.15,.5],shine:1}},

  /* Tusker: a big, tall family SUV */
  suv(k,g){
    const p='#5a1420',c=shell(k,g,{paint:p,deck:[[2.12,.98],[2.08,1.08],[1.75,1.16],[1.02,1.2],[0,1.2],[-1.6,1.22],[-2.04,1.2],[-2.1,1.12]],wide:[[2.12,.9],[1.7,.95],[0,.95],[-1.7,.95],[-2.1,.91]],wheels:[1.34,-1.3],r:.41,arch:.48,sill:.36,lift:.04,doors:[.78,-.18,-1.0],hood:1.08,flare:.03,bowF:.12,bowB:.05,round:.09,clad:'#191b21',tuck:.035,
      cabin:{roof:[[1.12,1.18],[.75,1.46],[.4,1.72],[.1,1.79],[-.8,1.81],[-1.75,1.78],[-1.96,1.66],[-2.06,1.2]],glass:[1.06,.42,-1.98,-1.99],side:[.86,-1.9],posts:[[-.14,-.22],[-.98,-1.06],[-1.36,-1.56]],lean:.24,inset:.07,round:.1,bow:.12,bowB:.03,trim:CHROME},rim:{n:6,twin:true,c:'#c5cad4',w:.12,caliper:'#555'},tyre:.28,skirt:'#191b21'});
    c.strip('front',[[-.46,1.0],[.46,1.0]],[[-.42,.72],[.42,.72]],BLACK,{both:false,n:10});for(let i=0;i<6;i++){const x=-.35+.14*i;c.patch('front',x-.022,x+.022,.75,.97,CHROME,{both:false,out:.016,n:1,m:3})}
    c.strip('front',[[.5,1.0],[.88,1.03]],[[.52,.82],[.88,.86]],'#1a1e26');for(const x of[.6,.74])c.strip('front',[[x-.05,.965],[x+.05,.97]],[[x-.05,.885],[x+.05,.89]],LAMP,{glow:true,out:.014,n:3});c.strip('front',[[.52,.845],[.86,.875]],[[.52,.83],[.86,.86]],LAMP,{glow:true,out:.014});
    c.strip('front',[[-.88,.64],[.88,.64]],[[-.84,.42],[.84,.42]],'#191b21',{both:false,n:12,out:.02});c.strip('front',[[-.4,.5],[.4,.5]],[[-.34,.41],[.34,.41]],'#c5cad4',{both:false,out:.034});for(const q of[-1,1])g.add(new CylinderGeometry(.05,.05,.02,14),LAMP,q*.7,.56,-2.1,{rx:H});badge(k,0,1.045,-2.11,.045);
    /* the back door */
    k.box(1.42,.42,.02,GLASS,0,1.47,2.045,{rx:-.2});c.strip('rear',[[.74,1.16],[.92,1.17]],[[.76,.78],[.92,.78]],'#4a0a12',{m:4});c.strip('rear',[[.79,1.13],[.83,1.13]],[[.79,.81],[.83,.81]],RED,{glow:true,out:.014,n:2,m:4});c.patch('rear',.84,.9,.94,1.0,AMBER,{glow:true,out:.014,n:2});
    c.patch('rear',-.72,.72,.98,1.02,CHROME,{both:false,n:10,out:.012});plate(c,.86);c.strip('rear',[[-.88,.64],[.88,.64]],[[-.86,.4],[.86,.4]],'#191b21',{both:false,n:12,out:.03});c.strip('rear',[[-.38,.5],[.38,.5]],[[-.34,.4],[.34,.4]],'#c5cad4',{both:false,out:.044});
    k.box(1.4,.04,.2,p,0,1.79,2.0);k.box(.3,.02,.03,RED,0,1.8,2.1);for(const q of[-1,1]){k.box(.045,.045,1.9,CHROME,q*.62,1.865,.78);for(const z of[-.1,.78,1.66])k.box(.04,.07,.06,CHROME,q*.62,1.83,z);k.box(.16,.04,1.5,'#23262e',q*.98,.36,.02)}
    c.mirror(.82,1.3,p,.2);c.handle(0,1.02);c.handle(-.84,1.02);badge(k,0,1.08,2.115,.045);
    return{h:2.5,jet:[2.15,.5],shine:.8}},

  /* Sahyadri 4x4: an open-air mountain climber */
  offroad(k,g){
    const p='#c4161c',b='#15171d',c=shell(k,g,{paint:p,deck:[[1.9,1.06],[1.86,1.12],[1.4,1.15],[.62,1.17],[0,1.14],[-1.5,1.14],[-1.84,1.13],[-1.88,1.08]],wide:[[1.9,.66],[1.3,.68],[.7,.74],[.5,.78],[0,.79],[-1.88,.79]],wheels:[1.22,-1.18],r:.46,arch:.5,sill:.46,lift:0,doors:[.5,-.42],hood:.64,flare:0,bowF:.03,bowB:.02,round:.05,crown:.02,tuck:.01,crease:0,
      cabin:{roof:[[.66,1.16],[.6,1.3],[.42,1.74],[.32,1.83],[-.6,1.86],[-1.7,1.84],[-1.8,1.78],[-1.86,1.15]],glass:[.64,.43,-1.84,-1.85],side:[.46,-1.7],posts:[[-.4,-.5]],lean:.1,inset:.025,round:.05,bow:.03,bowB:.01,roofPaint:b,rear:b,trim:p,postPaint:b},rim:{n:6,steel:false,c:'#23262f',w:.24,lip:'#8d94a3',hub:'#8d94a3',caliper:'#555',size:.62},tyre:.34});
    /* wide black wings over the wheels, and steps between them */
    for(const q of[-1,1]){for(const w of[1.22,-1.18])for(let i=0;i<9;i++){const t=.25+(Math.PI-.5)*i/8,R=.56,ff=w+R*Math.cos(t),y=.46+R*Math.sin(t)*.98;k.add(new BoxGeometry(.34,.045,.235),b,q*.83,y,-ff,{rx:t-H})}
      k.box(.2,.05,1.36,b,q*.9,.42,-.02);k.box(.025,.1,.05,b,q*.8,.9,-.47);k.box(.025,.1,.05,b,q*.8,.66,-.47)}
    /* a flat face with round lamps and level bars */
    c.strip('front',[[-.62,1.02],[.62,1.02]],[[-.62,.66],[.62,.66]],b,{both:false,n:8});for(let i=0;i<4;i++)k.box(.56,.035,.03,'#9aa1af',0,.74+.075*i,-1.925);
    for(const q of[-1,1]){k.add(new CylinderGeometry(.135,.135,.08,22),CHROME,q*.45,.86,-1.9,{rx:H});g.add(new CylinderGeometry(.105,.105,.02,20),LAMP,q*.45,.86,-1.95,{rx:H});k.box(.012,.21,.03,b,q*.45,.86,-1.955);g.box(.13,.07,.02,AMBER,q*.84,.99,-1.66)}
    k.box(1.66,.2,.2,b,0,.56,-2.0);for(const q of[-1,1]){k.box(.05,.12,.08,'#d8261c',q*.35,.52,-2.12);g.add(new CylinderGeometry(.05,.05,.02,12),LAMP,q*.62,.58,-2.105,{rx:H})}k.box(.5,.1,.14,'#9aa1af',0,.66,-2.05);badge(k,0,1.075,-1.905,.04);
    for(const q of[-1,1]){k.box(.03,.03,.9,b,q*.3,1.2,-1.1);k.box(.05,.05,.07,b,q*.62,1.17,-1.0)}
    /* the spare wheel on the back door */
    k.box(1.16,.4,.02,GLASS,0,1.5,1.865,{rx:-.06});k.add(new LatheGeometry([[.24,-.11],[.4,-.11],[.43,-.06],[.43,.06],[.4,.11],[.24,.11]].map(a=>new Vector2(...a)),26),'#17181e',.1,1.02,2.02,{rx:H});k.add(new CylinderGeometry(.27,.27,.12,22),'#23262f',.1,1.02,2.04,{rx:H});for(let i=0;i<6;i++)k.box(.06,.44,.03,'#8d94a3',.1,1.02,2.1,{rz:i*Math.PI/6});badge(k,.1,1.02,2.125,.07);
    for(const q of[-1,1]){k.box(.13,.3,.06,'#4a0a12',q*.7,.88,1.9);g.box(.1,.12,.02,RED,q*.7,.94,1.935);g.box(.1,.06,.02,AMBER,q*.7,.82,1.935)}k.box(1.6,.17,.18,b,0,.56,1.96);c.patch('rear',-.72,-.38,.64,.74,'#f4f4ee',{both:false,n:2,out:.02});
    for(const q of[-1,1]){k.box(.05,.05,2.0,'#2a2e38',q*.56,1.9,.72);k.box(.14,.2,.07,b,q*.92,1.3,-.42)}for(const x of[-.4,-.14,.14,.4]){k.add(new CylinderGeometry(.07,.07,.08,14),b,x,1.92,-.26,{rx:H});g.add(new CylinderGeometry(.055,.055,.01,14),'#fff3b0',x,1.92,-.305,{rx:H})}c.handle(-.26,1.0,b);
    return{h:2.6,jet:[2.1,.56],shine:.5}},

  /* Cityline: a neat everyday saloon */
  city(k,g){
    const p='#b5142b',c=shell(k,g,{paint:p,deck:[[2.14,.66],[2.08,.77],[1.75,.87],[1.0,.95],[0,.98],[-1.2,1.02],[-1.9,1.02],[-2.08,.97],[-2.14,.84]],wide:[[2.14,.8],[1.7,.88],[0,.88],[-1.6,.88],[-2.14,.81]],wheels:[1.32,-1.3],r:.33,arch:.375,sill:.22,doors:[.74,-.22,-1.02],hood:.98,boot:-1.74,flare:.02,bowF:.2,bowB:.12,round:.11,
      cabin:{roof:[[1.04,.93],[.6,1.2],[.18,1.41],[-.3,1.48],[-.85,1.43],[-1.3,1.25],[-1.72,1.0]],glass:[.98,.24,-.88,-1.6],side:[.78,-1.34],posts:[[-.18,-.26],[-1.04,-1.09]],lean:.42,inset:.08,trim:CHROME},rim:{n:8,c:'#cfd4dd',w:.14,caliper:'#555'},tyre:.22});
    /* one thick chrome bar over the grille, running into the lamps */
    c.strip('front',[[-.5,.74],[0,.755],[.5,.74]],[[-.46,.66],[0,.67],[.46,.66]],CHROME,{both:false,n:12,out:.01});c.strip('front',[[-.42,.65],[.42,.65]],[[-.34,.52],[.34,.52]],BLACK,{both:false,n:10});bars(c,-.36,.36,.53,.64,3,'#5b616e');
    c.strip('front',[[.48,.76],[.8,.8]],[[.48,.65],[.8,.69]],'#1a1e26');for(const x of[.55,.63,.71])c.strip('front',[[x-.028,.735],[x+.028,.742]],[[x-.028,.69],[x+.028,.695]],LAMP,{glow:true,out:.014,n:2});c.strip('front',[[.49,.675],[.79,.71]],[[.49,.662],[.79,.697]],LAMP,{glow:true,out:.014});
    c.strip('front',[[-.5,.42],[.5,.42]],[[-.44,.33],[.44,.33]],BLACK,{both:false,n:10});c.oval('front',.66,.42,.07,.045,BLACK);c.oval('front',.66,.42,.04,.032,LAMP,{glow:true,out:.014});badge(k,0,.715,-2.145,.045);
    c.strip('rear',[[.42,.92],[.79,.94]],[[.46,.76],[.8,.76]],'#4a0a12',{m:4});c.strip('rear',[[.46,.895],[.78,.912]],[[.47,.87],[.78,.885]],RED,{glow:true,out:.014});c.strip('rear',[[.72,.87],[.78,.87]],[[.73,.78],[.79,.78]],RED,{glow:true,out:.014,n:2});
    c.patch('rear',-.42,.42,.86,.885,CHROME,{both:false,n:10,out:.012});plate(c,.7);badge(k,0,.935,2.13,.04);c.strip('rear',[[-.6,.42],[.6,.42]],[[-.54,.32],[.54,.32]],BLACK,{both:false,n:10});c.patch('rear',.62,.72,.4,.44,RED,{glow:true,out:.014,n:2});
    c.mirror(.76,1.06,p);c.handle(-.05,.82);c.handle(-.87,.83);k.box(.03,.05,.14,BLACK,0,c.roof(-.72)+.015,.72,{rx:.12});
    return{h:2.05,jet:[2.15,.36],shine:.9}},

  /* Velora: a long, sleek saloon whose roof flows into the boot */
  fastback(k,g){
    const p='#0e7f88',c=shell(k,g,{paint:p,deck:[[2.22,.6],[2.14,.73],[1.75,.84],[.95,.93],[0,.97],[-1.2,1.01],[-1.95,1.03],[-2.12,.99],[-2.2,.82]],wide:[[2.22,.82],[1.75,.91],[0,.9],[-1.5,.91],[-2.2,.83]],wheels:[1.38,-1.36],r:.345,arch:.39,doors:[.76,-.22,-1.06],hood:.98,flare:.03,bowF:.24,bowB:.16,round:.1,crease:1.8,
      cabin:{roof:[[1.04,.91],[.58,1.17],[.14,1.37],[-.3,1.43],[-.85,1.38],[-1.4,1.22],[-1.95,1.02]],glass:[.98,.2,-.92,-1.8],side:[.78,-1.56],posts:[[-.18,-.25],[-1.08,-1.13]],lean:.48,inset:.09,trim:CHROME},rim:{n:4,twin:true,c:'#d3d8e1',w:.17,caliper:'#555'},tyre:.24});
    /* a thin light from side to side at the front and the back */
    c.strip('front',[[-.8,.7],[.8,.7]],[[-.8,.672],[.8,.672]],'#dff3ff',{both:false,glow:true,out:.014,n:18});
    c.strip('front',[[-.72,.64],[.72,.64]],[[-.42,.4],[.42,.4]],BLACK,{both:false,n:18,m:10,out:.012});for(let i=0;i<4;i++){const y=.445+.05*i,w=.4+.075*i;for(let j=0;j<6;j++){const x=-w+.05+(2*w-.1)*(j+.5)/6;c.strip('front',[[x-.045,y+.012],[x+.03,y+.03]],[[x-.045,y],[x+.03,y+.018]],'#8b93a3',{both:false,out:.024,n:2,m:1})}}
    c.strip('front',[[.62,.6],[.8,.62]],[[.56,.46],[.78,.48]],'#1a1e26');for(const y of[.565,.505])c.strip('front',[[.62,y],[.76,y+.01]],[[.61,y-.035],[.75,y-.025]],LAMP,{glow:true,out:.016,n:3});badge(k,0,.76,-2.16,.042);
    c.strip('front',[[-.6,.36],[.6,.36]],[[-.56,.3],[.56,.3]],'#aeb6c2',{both:false,n:12});
    c.strip('rear',[[-.82,.9],[.82,.9]],[[-.82,.86],[.82,.86]],'#4a0a12',{both:false,n:16});c.strip('rear',[[-.81,.889],[.81,.889]],[[-.81,.871],[.81,.871]],RED,{both:false,glow:true,out:.014,n:16});c.strip('rear',[[.52,.86],[.82,.86]],[[.68,.7],[.8,.7]],'#4a0a12');c.strip('rear',[[.58,.85],[.64,.85]],[[.71,.72],[.77,.72]],RED,{glow:true,out:.014,n:2});
    plate(c,.62);c.strip('rear',[[-.7,.42],[.7,.42]],[[-.58,.29],[.58,.29]],BLACK,{both:false,n:12});c.strip('rear',[[.42,.38],[.6,.38]],[[.44,.32],[.58,.32]],CHROME,{out:.012});badge(k,0,.95,2.2,.04);
    c.mirror(.76,1.04,p);c.handle(-.05,.82);c.handle(-.9,.84);
    return{h:2,jet:[2.22,.36],shine:1}},

  /* Parivar 7: a people carrier with three rows of seats */
  mpv(k,g){
    const p='#a9703c',c=shell(k,g,{paint:p,deck:[[2.12,.78],[2.07,.9],[1.75,1.0],[1.2,1.06],[0,1.08],[-1.6,1.12],[-2.06,1.1],[-2.12,1.02]],wide:[[2.12,.82],[1.7,.89],[0,.89],[-1.7,.89],[-2.12,.84]],wheels:[1.36,-1.3],r:.34,arch:.39,sill:.25,doors:[.86,-.14,-1.02],hood:1.26,flare:.02,bowF:.18,bowB:.06,round:.1,tuck:.04,
      cabin:{roof:[[1.34,1.03],[.9,1.32],[.5,1.56],[.1,1.66],[-.8,1.68],[-1.65,1.62],[-1.94,1.5],[-2.08,1.1]],glass:[1.28,.52,-1.99,-2.0],side:[1.0,-1.86],posts:[[-.1,-.18],[-1.0,-1.08]],lean:.27,inset:.07,round:.12,bow:.18,bowB:.04},rim:{n:5,twin:true,c:'#cdd2db',w:.14,caliper:'#555'},tyre:.22});
    c.strip('front',[[-.44,.84],[.44,.84]],[[-.38,.66],[.38,.66]],BLACK,{both:false,n:10});bars(c,-.4,.4,.68,.83,3,CHROME,{out:.016});badge(k,0,.755,-2.15,.055);
    c.strip('front',[[.46,.86],[.8,.94]],[[.46,.7],[.82,.78]],'#1a1e26',{m:4});c.oval('front',.6,.81,.055,.05,LAMP,{glow:true,out:.016});c.oval('front',.73,.84,.045,.045,LAMP,{glow:true,out:.016});c.strip('front',[[.47,.72],[.81,.796]],[[.47,.706],[.81,.782]],LAMP,{glow:true,out:.016});
    c.strip('front',[[-.56,.5],[.56,.5]],[[-.48,.34],[.48,.34]],BLACK,{both:false,n:12});c.oval('front',.69,.47,.075,.055,BLACK);c.oval('front',.69,.47,.042,.036,LAMP,{glow:true,out:.014});
    k.box(1.24,.36,.02,GLASS,0,1.34,2.055,{rx:-.28});c.strip('rear',[[.6,1.02],[.77,1.0]],[[.72,.8],[.82,.8]],'#4a0a12',{m:4});c.strip('rear',[[.72,.985],[.76,.985]],[[.77,.82],[.81,.82]],RED,{glow:true,out:.014,n:2,m:4});c.strip('rear',[[.62,1.0],[.75,.99]],[[.63,.975],[.75,.965]],RED,{glow:true,out:.014,n:3});
    c.patch('rear',-.56,.56,.955,.985,CHROME,{both:false,n:10,out:.012});plate(c,.82);badge(k,0,1.04,2.125,.042);c.strip('rear',[[-.72,.46],[.72,.46]],[[-.64,.34],[.64,.34]],BLACK,{both:false,n:12});c.patch('rear',.68,.78,.52,.56,RED,{glow:true,out:.014,n:2});
    k.box(1.2,.035,.18,p,0,1.63,1.9);k.box(.26,.02,.03,RED,0,1.63,1.995);for(const q of[-1,1]){k.box(.035,.035,1.6,'#23262e',q*.57,1.71,.75);for(const z of[.0,1.5])k.box(.035,.06,.06,'#23262e',q*.57,1.68,z)}
    c.strip('side',[[.92,.42],[-.88,.42]],[[.92,.385],[-.88,.385]],CHROME,{n:12,m:1});c.mirror(.98,1.18,p,.18);c.handle(.02,.92);c.handle(-.86,.93);
    return{h:2.3,jet:[2.15,.4],shine:.9}},

  /* Maharaja Classic: a round family car from another time */
  classic50(k,g){
    const p='#f3e7c4',c=shell(k,g,{paint:p,deck:[[2.02,.74],[1.96,.9],[1.6,1.02],[.95,1.06],[.7,1.06],[0,1.03],[-1.0,1.02],[-1.6,.96],[-1.94,.8],[-2.04,.62]],wide:[[2.02,.66],[1.5,.84],[.6,.83],[-1.2,.85],[-1.8,.78],[-2.04,.64]],wheels:[1.22,-1.26],r:.35,arch:.4,sill:.26,doors:[.66,-.24,-.98],hood:.9,flare:.05,bowF:.2,bowB:.2,round:.2,crown:.05,tuck:.1,crease:.3,
      cabin:{roof:[[.86,1.04],[.6,1.28],[.3,1.47],[-.25,1.55],[-.85,1.5],[-1.3,1.28],[-1.66,.95]],glass:[.8,.33,-.92,-1.34],side:[.6,-1.1],posts:[[-.2,-.28]],lean:.34,inset:.09,round:.2,trim:CHROME,postPaint:p},rim:{steel:true,n:8,c:p,lip:CHROME,hub:CHROME,size:.62},tyre:.2,skirt:p});
    for(const q of[-1,1]){const h=-c.find(.55,.8,1);k.add(new CylinderGeometry(.115,.13,.2,20),p,q*.55,.8,h+.06,{rx:-H});k.add(new TorusGeometry(.105,.016,8,22),CHROME,q*.55,.8,h-.04);const e=new SphereGeometry(.096,16,8);e.scale(1,1,.35);g.add(e,LAMP,q*.55,.8,h-.035);g.add(new SphereGeometry(.036,10,8),AMBER,q*.55,.6,-c.find(.55,.6,1)-.01);
      const z=-c.find(.5,.74,-1);k.add(new CylinderGeometry(.075,.075,.12,16),CHROME,q*.5,.74,z-.02,{rx:H});g.add(new CylinderGeometry(.058,.058,.02,16),RED,q*.5,.74,z+.045,{rx:H})}
    c.strip('front',[[-.34,.76],[0,.84],[.34,.76]],[[-.4,.54],[0,.5],[.4,.54]],BLACK,{both:false,n:14,m:8,out:.008});for(let i=0;i<6;i++){const y=.55+.044*i;c.patch('front',-.34,.34,y,y+.016,CHROME,{both:false,out:.016,n:8,m:1})}
    for(const [z,w] of[[-2.1,1.44],[2.1,1.36]]){k.box(w,.1,.07,CHROME,0,.42,z);for(const q of[-1,1]){k.box(.07,.2,.09,CHROME,q*.34,.45,z*1.012);k.box(.07,.1,.3,CHROME,q*w/2,.42,z*.94)}}
    c.strip('side',[[1.75,.76],[-1.6,.72]],[[1.75,.742],[-1.6,.702]],CHROME,{n:16,m:1});c.patch('top',-.014,.014,1.85,.95,CHROME,{both:false,n:1,m:12,out:.012});badge(k,0,.9,-2.02,.04);plate(c,.6);
    c.mirror(.62,1.12,CHROME,.13);c.handle(-.06,.86);c.handle(-.42,.86);k.add(new CylinderGeometry(.05,.05,.08,10),RED,0,1.6,.35);
    return{h:2.1,jet:[2.1,.34],shine:.6}}
};
