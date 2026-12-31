// From kit root: node engine/tools/review_batch.mjs 01
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {ERA_CATALOG} from './era_catalog.mjs';
import {historyScenes} from '../web/history_catalog.js';
import {rooms} from '../web/room_layouts.js';
import {createHash} from 'node:crypto';

const batch=Number(process.argv[2]);
if (['--actions','--library'].includes(process.argv[2])) {
  const { reviewActions } = await import('./review_actions.mjs');
  await reviewActions(Number(process.argv[3]),process.argv[2]==='--library');
  process.exit(0);
}
// A focused review can also include original B-roll outside the numbered batches.
const focus = process.argv.slice(3);
const originals = [
  {era:'ww2', id:'planesFormation', role:'B'},
  {era:'viking', id:'meadHallFire', role:'B'},
];
const rows = focus.length ? focus.map(id => {
  const scene = [...historyScenes, ...originals].find(s => s.id === id);
  if (!scene) throw Error('Unknown scene '+id);
  return scene;
}) : historyScenes.filter(s=>s.batch===batch);
if(rows.length!==10) throw Error('Expected ten scenes');
const root=path.resolve('.cache',(focus.length?'review-':'batch-')+String(batch).padStart(2,'0'));
const run=(cmd,...args)=>execFileSync(cmd,args,{stdio:'inherit',windowsHide:true});
const kit=cmd=>run(process.execPath,'kit.mjs',cmd,root);
if(!fs.existsSync(root)) kit('new');
else if(!fs.existsSync(path.join(root,'review-marker'))) throw Error('Refusing to overwrite an unrelated project');
const save=(name,data)=>fs.writeFileSync(path.join(root,name),data);
save('review-marker','Generated scene test');
fs.cpSync('engine/web',path.join(root,'web'),{recursive:true});
save('web/words.js','export const WT=[0], WE=[1], DUR=20;');
const times=['day','dawn','dusk','night'], weather=['none','rain','snow','fog'];
const order=[0,6,1,7,2,3,8,4,9,5];
if(rows[5].role==='B') order.splice(5,5,8,3,9,4,5);
function film(matrix){
  return order.map((idx,index)=>{
    const s=rows[idx], actor=s.role==='N';
    const opts=matrix?
      "const n=Math.round((u-"+index*2+")*30)%16; const tod="+JSON.stringify(times)+"[Math.floor(n/4)], weather="+JSON.stringify(weather)+"[n%4];":
      "const tod='"+times[[0,1,0,2,3,0,2,1,0,0][idx]]+"', weather='"+(['streetDrain','bootMud','stormCape','floodBridge','messageWire'].includes(s.id)?'rain':['frozenRoad','frozenKeel','frostHammer'].includes(s.id)?'snow':'none')+"';";
    const room=rooms[s.id];
    const call=actor?"ERA.history('"+s.id+"',{tod,weather,dof}); actor("+ERA_CATALOG[s.era].costumes.hero+","+(room?.actorX??-184)+",165,{view:0.42,expr:'wow',armR:'show'});":
      "BROLL."+s.era+"."+s.id+"({tod,weather,dof});";
    const camera=room?`horizonHold(${room.cameraX},${room.cameraY},{z0:1.08,z1:1.25,dx:110})`:batch<14?'horizonHold(0,-60)':actor?
      'horizonHold(0,-60,{z0:1.08,z1:1.25,dx:110})':
      'horizonHold(0,-60,{z0:1.22,z1:1.43,dx:94})';
    return 'cshot('+index*2+', '+camera+',({u,dof})=>{ '+opts+' '+call+' });';
  }).join('\n');
}
const frames=path.join(root,'out','frames');
const render=list=>run(process.execPath,path.join(root,'render.mjs'),frames,list.join(','));
const shot=f=>path.join(frames,'f'+String(f).padStart(4,'0')+'.jpg');
save('src/10_film.js',film(true));
kit('build');
try {
  const samples=rows.flatMap((_,i)=>Array.from({length:16},(_,j)=>60*i+j));
  render(samples);
  for(let i=0;i<10;i++){
    const images=samples.slice(i*16,i*16+16).map(f=>createHash('sha256').update(fs.readFileSync(shot(f))).digest('hex'));
    if(rows[order[i]].batch && new Set(images).size!==16) throw Error('Duplicate variant in '+rows[order[i]].id);
  }
  save('out/variants.json',JSON.stringify({times,weather,scenes:order.map(i=>rows[i].id),count:samples.length}));
} finally {
  save('src/10_film.js',film(false));
  kit('build');
}
kit('qc');
const report=fs.readFileSync(path.join(root,'out','qc_report.txt'),'utf8');
if(!report.includes('errors=0,')||!report.includes('10 shots')) throw Error(report);
const middle=rows.map((s,i)=>order.indexOf(i)*60+30);
render(middle);
middle.forEach((f,i)=>fs.copyFileSync(shot(f),path.join(root,'out','scene'+i+'.jpg')));
for(const width of [480,240]) run(process.env.FFMPEG||'ffmpeg','-y','-v','error','-framerate','1','-i',path.join(root,'out','scene%d.jpg'),'-vf','scale='+width+':-2,tile=5x2','-frames:v','1','-q:v','2',path.join(root,'out',width===480?'sheet.jpg':'small.jpg'));
run(process.execPath,'kit.mjs','render',root,'--start','0','--end','14','--workers','2','--silent');
console.log('REVIEW OK',batch,report.split('\n')[1]);
