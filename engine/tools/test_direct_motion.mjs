import assert from 'node:assert/strict';
import {directMotion,createMotion} from './direct_motion.mjs';
import {planActing} from './acting_plan.mjs';

function plan(text, size='medium', duration=4, override){
  const words=text.split(' ').map((w,i)=>({w,s:10+i*.4}));
  return directMotion({text,t0:10,wordIdx:0},size,duration,words,'neutral',override);
}

const neutral=plan('A guard has a small home.');
assert.equal(neutral.walk,null);
assert.equal(neutral.pose,null);
assert.equal(plan('They never celebrate').pose,null);
assert.equal(plan('The crowd walks','close').walk,null);
assert.equal(plan('They patrol','wide',1.2).walk,null);
assert.equal(plan('They patrol','wide').walk,'patrol');
assert.equal(plan('You read a letter').pose,'think');
assert.equal(plan('You read a letter','wide',4,'react').pose,null);
assert.equal(plan('You read a letter','wide',4,'walkIn').walk,'walkIn');
const queue=plan('Everyone lines up outside');
assert.equal(queue.kind,'approach');
const cheer=plan('They are done with work.');
assert.equal(cheer.at,.8);
assert.equal(cheer.word,2);
let t=10;
const motion=createMotion({
  now:()=>t, actor:(sp,x,y,opts)=>Object.assign(sp,{x,...opts}),
  walkTo:(sp,from,to,start,{speed})=>{
    const arrive=start+(to-from)/speed+.35;
    return {x:t<arrive?from:to,walk:t<arrive?.2:undefined,view:.7,arrive};
  },
  ex:frames=>frames.filter(([at])=>at<=t).at(-1)[1]
});
const hero={}, cast={};
function sample(time,beat){
  t=time;
  const opts={a:10,d:4,beat};
  motion.hero(hero,0,0,opts);
  motion.cast(cast,250,0,opts);
}
sample(10.4,queue);
assert(hero.x<0);
assert.equal(hero.armR,'relax');
sample(12.8,queue);
assert.equal(hero.x,0);
assert.equal(hero.expr,'suspicious');
assert(cast.view<0);
sample(10.81,cheer);
assert.equal(hero.armR[1][1],'cheer');
assert.equal(hero.armL[1][0],10.8);
assert.equal(cast.expr,'neutral');
sample(11.4,cheer);
assert.equal(cast.expr,'happy');
assert.equal(cast.armL,'relax');
sample(11.4,neutral);
assert.equal(hero.armR,'relax');
assert.equal(cast.armL,'relax');
console.log('PASS: cue selection, word timing, listener delay, walk arrival, close shots and overrides');
const sequence=plan('You read a letter then celebrate');
assert.equal(sequence.intent,'inspect');
sample(11,sequence);
assert.equal(hero.expr,'think');
sample(12.1,sequence);
assert.equal(hero.expr,'grin');
assert.equal(cast.expr,'neutral');
sample(12.4,sequence);
assert.equal(cast.expr,'happy');
const act=text=>planActing({text,t0:7,wordIdx:0},5,text.split(' ').map((w,i)=>({w,s:7+i*.4})));
assert.deepEqual(act('You pick up a coin and pay him').marks,{pick:.68,pay:2.79});
assert.equal(act('He holds a coin in his hand'),null);
assert.equal(act('You never open the door'),null);
assert.equal(act('You pick up a letter'),null);
assert.equal(act('You push open the door').kind,'door');
assert.equal(act('The smith hammers iron').kind,'hammer');
const load=act('You lift and carry a sack');
assert(load.marks.carry>load.marks.lift);
const run=act('At the alarm they run away');
assert(run.marks.run>run.marks.alarm);
console.log('PASS: secondary reaction, contact marks, prop selection and negation');
