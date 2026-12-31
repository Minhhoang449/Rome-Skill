// Smoke-test drawing instructions without rasterizing. Use review_batch for actual images.
import assert from 'node:assert/strict';
import {actions,actionSchedule} from './action_schedule.mjs';

let digest=0;
const calls=new Map();
const ctx=new Proxy({},{
  get(obj,key){
    if(key==='createImageData')return ()=>({data:[]});
    if(key in obj)return obj[key];
    if(!calls.has(key))calls.set(key,(...args)=>{
      for(const value of args)if(typeof value==='number'){
        if(!Number.isFinite(value))throw Error('Non-finite canvas argument in '+String(key));
        digest=(Math.imul(digest,31)+Math.round(value*100))|0;
      }
      return ctx;
    });
    return calls.get(key);
  }
});
const canvas=()=>({getContext:()=>ctx});
globalThis.document={createElement:canvas,getElementById:canvas};
const {begin,ST}=await import('../web/core.js');
const {libraryAction}=await import('../web/action/library.js');
const rows=actions.filter(a=>a.batch);
assert.equal(new Set(rows.map(a=>a.id)).size,150);
for(const a of rows){
  const schedule=actionSchedule([]);
  const phrase=a.id.replaceAll('_',' ');
  assert.equal(schedule.pick(phrase,a.era,0,5)?.id,a.id);
  schedule.reserve(a.id,0);
  assert(!schedule.available(a.id,179.99));
  assert(schedule.available(a.id,180));
  const motion=new Map();
  for(const tod of ['dawn','day','dusk','night']){
    for(const weather of ['none','rain','snow','fog','storm','sand']){
      const dur=tod==='night'?8:4;
      const p=({dawn:.1,day:.36,dusk:.62,night:.9})[tod];
      begin();
      libraryAction(a,{tod,weather,dur,t0:12,u:12+p*dur});
      const layers=[...ST.b,...ST.p,...ST.f];
      assert.deepEqual([...new Set(layers.map(layer=>layer.par))],[.2,.45,.88,1,1.25]);
      for(const [idx,layer] of layers.entries()){
        digest=0;
        layer.fn();
        if(weather!=='none')continue;
        if(!motion.has(idx))motion.set(idx,new Set());
        motion.get(idx).add(digest);
      }
    }
  }
  // Check the scene callbacks plus sky, excluding weather and camera.
  assert(motion.get(2).size>1 && motion.get(4).size>1,a.id+' needs motion on middle and ground');
}
console.log(rows.length+' actions, '+rows.length*24+' combinations passed');
