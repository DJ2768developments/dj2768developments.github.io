/* Draws the pictures of every car in shared/cars/: <id>.webp for the garage and <id>-side.webp for the flat track.
   Run it after changing cars.js and building road3d.js, in a folder that has playwright-core and sharp installed:
   node <site>/tools/road3d/pictures.mjs [path to a Chromium] */
import {createRequire} from 'module';import path from 'path';import {fileURLToPath} from 'url';
const need=createRequire(process.cwd()+'/'),{chromium}=need('playwright-core'),sharp=need('sharp');
const site=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const ids=['classic','hatch','muscle','monster','formula','buggy','rickshaw','hover','rocket','super','neon','galaxy','gold',...Array.from({length:12},(_,i)=>'cup'+(i+1))];
const b=await chromium.launch({executablePath:process.argv[2]||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();await p.setContent('<canvas id="c"></canvas>');await p.addScriptTag({path:site+'/shared/road3d.js'});
const png=s=>Buffer.from(s.split(',')[1],'base64');
await p.evaluate(()=>{window.g=Garage3D(document.getElementById('c'),{photo:true})});
for(const id of ids){
  const [a,s]=await p.evaluate(id=>[g.shoot(id,undefined,2.45,1080,720,id==='monster'?26:21.5),g.shoot(id,undefined,-Math.PI/2,1020,680,30)],id);
  await sharp(png(a)).resize(540,360).webp({quality:84}).toFile(`${site}/shared/cars/${id}.webp`);
  if(id!=='classic')await sharp(png(s)).trim().resize(340,155,{fit:'contain',position:'bottom',background:'#0000'}).webp({quality:84}).toFile(`${site}/shared/cars/${id}-side.webp`);
}
await b.close();
