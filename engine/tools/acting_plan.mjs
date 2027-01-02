// Group compatible verbs into a continuous take. Fit anticipation and follow-through
// within the cut even when the voice track puts two verbs next to one another.
import {selectMove} from './move_catalog.mjs';
const verbs={
  pick:/\b(?:pick(?:s|ed|ing)? up|scoop(?:s|ed)? up|retrieve[sd]?)\b/i,
  pay:/\b(?:pay(?:s|ing)?|paid|hand(?:s|ed|ing)?(?= (?:over|a|the|him|her|them|it|your|his|my)\b)|pass(?:es|ed)?|give[sn]?|gave|offer(?:s|ed)?)\b/i,
  open:/\b(?:open(?:s|ed|ing)?|push(?:es|ed)? open|slide[sd]? open)\b/i,
  lift:/\b(?:lift(?:s|ed|ing)?|hoist(?:s|ed)?|pick(?:s|ed)? up)\b/i,
  carry:/\b(?:carr(?:y|ies|ied|ying)|haul(?:s|ed|ing)?)\b/i,
  hammer:/\b(?:hammers?|hammered|hammering|forg(?:e[sd]?|ing)|pounds?|pounded|strikes?)\b/i,
  alarm:/\b(?:alarm|crash|roar|danger|explosion|shout(?:s|ed)?)\b/i,
  run:/\b(?:flee(?:s|ing)?|fled|run(?:s|ning)? (?:away|for|out|to safety)|ran (?:away|for|out)|escape[sd]?|sprint(?:s|ed|ing)?)\b/i
};
export function planActing(beat,d,words=[],library=true){
  if(d<1.9 || !Number.isFinite(d))return null;
  const move=library && selectMove(beat,d,words);
  if(move)return move;
  const text=beat.text;
  const hits={};
  for(const [id,re] of Object.entries(verbs)){
    const hit=re.exec(text);
    if(!hit)continue;
    const lead=text.slice(0,hit.index).trim();
    if(/\b(?:not|never|cannot|couldn't|didn't|can't|don't|wouldn't)(?:\s+\w+)?$/i.test(lead))continue;
    const index=beat.wordIdx==null ? -1 : beat.wordIdx+(lead?lead.split(/\s+/).length:0);
    const w=words[index];
    const aligned=w && w.w.toLowerCase().replace(/\W/g,'')===hit[0].toLowerCase().split(' ')[0] &&
      w.s>=beat.t0 && w.s<beat.t0+d;
    hits[id]=aligned?w.s-beat.t0:hit.index/text.length*d;
  }
  const marks={};
  function cue(id,early,late,offset=0){
    const time=Math.min(late,Math.max(early,hits[id]+offset));
    return marks[id]=+time.toFixed(3);
  }
  if(/\b(?:coins?|denarius|denarii|penny|pennies|silver piece|gold piece)\b/i.test(text) &&
      (hits.pick!=null || hits.pay!=null)){
    const pick=hits.pick!=null, pay=hits.pay!=null && (!pick || hits.pay>hits.pick);
    if(pick)cue('pick',.56,pay?d*.36:d-.75,.28);
    if(pay)cue('pay',pick?marks.pick+Math.min(1.3,d*.37):.63,d-.54,.39);
    return {kind:'coin',pick,pay,marks};
  }
  if(hits.open!=null && /\b(?:door|gate|doorway)\b/i.test(text)){
    cue('open',Math.min(1.46,d*.39),d-1.06,.23);
    return {kind:'door',marks};
  }
  if((hits.lift!=null||hits.carry!=null)&&/\b(?:sacks?|bags?|load of grain|bundle of grain)\b/i.test(text)){
    if(hits.lift!=null)cue('lift',.57,d*.34,.27);
    else marks.lift=.58;
    if(hits.carry!=null)cue('carry',marks.lift+.79,d-.53,.2);
    else marks.carry=d;
    return {kind:'load',marks};
  }
  if(hits.hammer!=null && /\b(?:anvil|smith|blacksmith|iron|metal|blade|steel|nail|forge)\b/i.test(text)){
    cue('hammer',.66,d*.47,.24);
    return {kind:'hammer',marks};
  }
  if(hits.run!=null){
    if(hits.alarm!=null)cue('alarm',.12,d*.38);
    else marks.alarm=Math.max(.12,Math.min(d*.25,hits.run-.8));
    cue('run',marks.alarm+.76,d-.84,.19);
    return {kind:'run',marks};
  }
  return null;
}
