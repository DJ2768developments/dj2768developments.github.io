/* Draws the pictures of every car in shared/cars/: <id>.webp for the garage and <id>-side.webp for the flat track.
   Run it after changing cars.js and building road3d.js, in a folder that has playwright-core and sharp installed:
   node <site>/tools/road3d/pictures.mjs [path to a Chromium] */
import {createRequire} from 'module';import path from 'path';import {fileURLToPath} from 'url';
const need=createRequire(process.cwd()+'/'),{chromium}=need('playwright-core'),sharp=need('sharp');
const site=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const road=['classic50','city','sedan','fastback','offroad','mpv','electric','luxury','suv','gt','coupe','wedge','hyper',
  'chhotu','taxi','dabba','nineties','jugnu','banjara','garuda','dhamaka','quark','nawab','agni','maharani','tiffin','ladybird','kisan','colonel','origami','teacup','laddoo','shehzada','breeze','monsoon','killa','weekend'].map(k=>'road_'+k);
const ids=['classic',...road,'hatch','muscle','monster','formula','buggy','rickshaw','hover','rocket','super','neon','galaxy','gold',...Array.from({length:12},(_,i)=>'cup'+(i+1))];
const b=await chromium.launch({executablePath:process.argv[2]||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();await p.setContent('<canvas id="c"></canvas>');await p.addScriptTag({path:site+'/shared/road3d.js'});
/* fades out the last pixels, so that the wide shadow of a road car has no hard edge */
const soft=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="540" height="360"><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8"/></filter><rect x="16" y="16" width="508" height="328" filter="url(#f)"/></svg>');
const png=s=>Buffer.from(s.split(',')[1],'base64');
await p.evaluate(()=>{window.g=Garage3D(document.getElementById('c'),{photo:true})});
for(const id of ids){
  const [a,s]=await p.evaluate(id=>[g.shoot(id,undefined,2.45,1080,720,id==='monster'?26:/road_(suv|offroad|mpv|tiffin|kisan|garuda|nawab|banjara)/.test(id)?20.5:/road_(killa|colonel)/.test(id)?20.5:id.startsWith('road_')?18:21.5),g.shoot(id,undefined,-Math.PI/2,1020,680,30)],id);
  await sharp(png(a)).resize(540,360).composite(id.startsWith('road_')?[{input:soft,blend:'dest-in'}]:[]).webp({quality:84}).toFile(`${site}/shared/cars/${id}.webp`);
  if(id!=='classic')await sharp(png(s)).trim().resize(340,155,{fit:'contain',position:'bottom',background:'#0000'}).webp({quality:84}).toFile(`${site}/shared/cars/${id}-side.webp`);
}
await b.close();
