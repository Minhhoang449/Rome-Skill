import assert from 'node:assert/strict';
import {moves,selectMove} from './move_catalog.mjs';
import {planActing} from './acting_plan.mjs';
import {renderWorkers} from './render_workers.mjs';
const plan=(text,seconds=4)=>planActing({text,t0:0},seconds);
assert.equal(moves.length,100);
assert.equal(new Set(moves.map(m=>m.id)).size,100);
for(const m of moves){
  for(const phrase of [m.en,m.vi]){
    const track=plan(phrase);
    assert.equal(track?.kind,m.id,phrase);
    assert.equal(track.group,m.group);
    assert(track.marks.cue>=0 && track.marks.cue<=2.48);
  }
  assert.equal(selectMove({text:'Never '+m.en},3),null);
  assert.equal(selectMove({text:'Đừng '+m.vi},3),null);
  assert.equal(selectMove({text:m.en},1.2),null);
}
assert.equal(plan('They shook hands').kind,'shake');
assert.equal(plan('She raised her shield').kind,'shield');
assert.equal(plan('You are sweeping the street').kind,'sweep');
assert.equal(plan('Anh ấy đang đẩy xe').kind,'push');
assert.equal(plan('You picked up a coin and paid him').kind,'coin');
assert.equal(planActing({text:'You smile then raise a toast',t0:10,wordIdx:0},5,
  [null,null,null,{w:'raise',s:11.82}]).marks.cue,1.82);
assert.equal(planActing({text:'You push a cart'},4,[],false),null);
for(const [ram,requested,samples,want] of [[4,8,90,2],[7.88,4,90,2],[8,undefined,90,2],
 [8,12,90,2],[8,1,90,1],[8,4,1,1],[16,undefined,90,4],[16,6,90,6]]){
  assert.equal(renderWorkers(samples,requested,ram*2**30).workers,want);
}
console.log('PASS: 100 moves, English and Vietnamese triggers, timing, fallback and RAM limits');
