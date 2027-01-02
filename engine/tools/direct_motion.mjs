// Each cue describes one action, its emotional result and the listener's response.
// Specific actions take precedence over generic mood words.
const cues = [
  ['wake', /\b(?:wake|wakes|waking|woke|yawn\w*|sleepy|exhausted|tired)\b/i, 'sleepy','tired','face'],
  ['recoil', /\b(?:suddenly|danger|ambush|explos\w+|panic|alarm|terrified|shocked|scream\w*)\b/i,'neutral','wow','face','worried'],
  ['celebrate', /\b(?:celebrat\w+|victory|won|cheer\w*|done with work|work (?:is |was )?(?:already )?(?:finished|over))\b/i,'happy','grin','cheer','happy'],
  ['queue', /\b(?:lines? up|line of people|waiting in line|queue|crowd blocking)\b/i,'neutral','suspicious',null,'tired'],
  ['inspect', /\b(?:read(?:s|ing)?|examin\w+|inspect\w*|stud(?:y|ies|ied)|checks?)\b/i,'neutral','think','think'],
  ['doubt', /\b(?:strange|why|really|wonder\w*|suspect\w*|doubt\w*|what if|secret|impossible)\b|\?/i,'think','skeptical','think','suspicious'],
  ['cold', /\b(?:freezing|cold|shiver\w*|hungry|starving)\b/i,'worried','sad','cross'],
  ['refuse', /\b(?:refus\w+|forbid\w*|denied|not allowed|blocked)\b/i,'neutral','annoyed','cross','worried'],
  ['exchange', /\b(?:offer(?:ed|s|ing)?|hand(?:ed|s|ing) over|give(?:s)?|gave|pays?|paid)\b/i,'neutral','happy','show','think'],
  ['order', /\b(?:demand\w*|orders? (?:you|him|her|them)|command\w+|charge!)\b/i,'neutral','determined','fist','worried'],
  ['look', /\b(?:notic\w+|discover\w*|sees?|saw|spot(?:s|ted)?|appears?|reveals?|surprise\w*)\b/i,'neutral','wow',null,'think'],
  ['listenFor', /\b(?:heard|hears?|listen\w*|footsteps|sound of|noises?)\b/i,'neutral','suspicious'],
  ['loss', /\b(?:lost|grief|loss|failed|defeat\w*|no money)\b/i,'worried','sad'],
  ['relief', /\b(?:safe|survived|finally|relief|escaped|at last)\b/i,'worried','happy'],
  ['weight', /\b(?:heavy|lift(?:s|ing|ed)?|carr(?:y|ies|ied|ying)|haul(?:s|ing|ed)?)\b/i,'neutral','tired','carry'],
  ['walk', /\b(?:walk(?:s|ed|ing)?|enter(?:s|ed|ing)?|arriv\w+|approach\w*|march(?:es|ed|ing)?|step(?:s|ped) inside)\b/i,'neutral','think'],
  ['patrol', /\bpatrol(?:s|led|ling)?\b/i,'determined','suspicious'],
];

export function directMotion(beat, size, duration, words, expression, override) {
  const text = beat.text;
  // A later reaction must not replace the action in the opening clause.
  const split = /\b(?:then|but|only to|and suddenly)\b/i.exec(text);
  const first = split && !override && duration>=2.4 ? text.slice(0,split.index) : text;
  const select = part => cues.find(([,re])=>{
    const hit = re.exec(part);
    return hit && !/\b(?:not|never|no|didn't|don't|can't|couldn't)\s*$/i.test(part.slice(0,hit.index));
  });
  const opening=select(first), found=opening || select(text);
  let [intent,re,before,after,pose,listener] = found ??
    ['listen',null,'neutral',expression,null,'neutral'];
  const wide = size !== 'close' && duration >= 1.55;
  const canMove = wide && ['walk','queue','patrol'].includes(intent);
  let kind = canMove ? ({walk:'walkIn',queue:'approach',patrol:'patrol'})[intent]
                     : pose ? 'gesture' : 'react';
  if (override) {
    kind = override;
    if (override === 'react' || ['walkIn','approach','patrol'].includes(override)) pose = null;
    if (override === 'gesture' && !pose) pose = 'open';
  }
  const walk = ['walkIn','approach','patrol'].includes(kind) && duration>=1.55 ? kind : null;
  const match = re?.exec(text);
  const lead = match ? text.slice(0,match.index).trim().split(/\s+/).filter(Boolean).length : 0;
  const token = match?.[0].split(/\s+/)[0].replace(/\W/g,'').toLowerCase();
  const index = beat.wordIdx == null ? -1 : beat.wordIdx + lead;
  const word = words[index];
  const aligned = word && token && word.w.toLowerCase().replace(/\W/g,'')===token &&
    word.s>=beat.t0 && word.s<beat.t0+duration;
  const offset = aligned ? word.s-beat.t0 : duration*(match ? match.index/text.length : .42);
  const at = +Math.max(.1,Math.min(duration-.32,offset)).toFixed(3);
  const result={kind,intent,at,before,after,pose,listener,walk,word:aligned?index:null};
  if(opening && first!==text && !walk){
    const rest=text.slice(first.length), next=select(rest);
    if(next && next!==opening){
      const hit=next[1].exec(rest), pos=first.length+hit.index;
      const wi=beat.wordIdx==null?-1:beat.wordIdx+text.slice(0,pos).trim().split(/\s+/).length;
      const stamp=words[wi];
      const timed=stamp && stamp.s>=beat.t0 && stamp.s<beat.t0+duration &&
        stamp.w.toLowerCase().replace(/\W/g,'')===hit[0].split(' ')[0].toLowerCase();
      const second=Math.max(at+.84,timed?stamp.s-beat.t0:duration*pos/text.length);
      if(second<duration-.42)result.response={at:second,expr:next[3],listener:next[5]||'neutral'};
    }
  }
  return result;
}

// Serialized into the generated film so old project copies need no new runtime imports.
export function createMotion({actor,walkTo,now,ex}){
  function hero(sp,x,y,o){
    const {a,d,beat:b}=o;
    const t=now();
    let px=x, view=o.view??.35, walk, cue=a+b.at;
    // The project may have retimed its word track since planning.
    if (Number.isFinite(o.wordTime)) cue=Math.max(a+.1,Math.min(a+d-.32,o.wordTime));
    if(b.walk){
      const speed=b.walk==='patrol'?145:235;
      const distance=Math.min(b.walk==='approach'?192:369,(d*.64-.4)*speed);
      const w=walkTo(sp,x-distance,x,a+.04,{speed,startView:1,endView:view});
      px=w.x; walk=w.walk; view=w.view;
      cue=Math.max(cue,w.arrive+.06);
    }
    const elapsed=t-cue;
    const progress=Math.min(1,Math.max(0,elapsed/.36));
    const settle=progress*progress*(3-2*progress);
    const accent=Math.sin(Math.PI*Math.min(1,Math.max(0,elapsed/.72)));
    const both=['cross','cheer','carry'].includes(b.pose);
    const gesture=[[a,'relax'],[cue,b.pose]];
    if(b.pose && b.pose!=='cross' && a+d-cue>1.1)
      gesture.push([Math.min(a+d-.32,cue+1.12),'relax']);
    const active=b.pose && walk==null;
    const reading=b.intent==='inspect', startled=b.intent==='recoil';
    const lean=reading ? .12 : startled ? -.14 : b.intent==='weight' ? .16 : b.intent==='wake' ? .09 : 0;
    const tilt=({doubt:-.13,inspect:.12,recoil:-.09,loss:.16,listenFor:-.11,relief:.09})[b.intent]??.068;
    if(!b.walk && !reading) view+=(b.intent==='listen' ? -.22 : .22)*settle;
    const faces=[[a,b.before],[cue,b.after]];
    const follow=b.response?Math.max(cue+.45,a+b.response.at):Infinity;
    const turn=Math.max(0,Math.min(1,(t-follow)/.32));
    if(b.response){
      faces.push([follow,b.response.expr]);
      if(b.pose==='cross')gesture.push([follow,'relax']);
    }
    actor(sp,px,y,{
      view:view-.14*turn,walk,s:o.s,expr:ex(faces),
      armR:active?gesture:'relax',armL:active&&both?gesture:'relax',
      headTilt:tilt*settle*(1-turn)+.04*accent-.08*turn,bend:lean*(reading?settle:accent)*(1-turn),
      yawn:b.intent==='wake' && b.pose==='face'?cue:undefined
    });
  }
  function cast(sp,x,y,o){
    const {a,d,beat:b}=o;
    const when=Number.isFinite(o.wordTime)?o.wordTime-a:b.at;
    const arrival=b.walk==='approach' ? Math.min(1.27,d*.68) : b.walk ? d*.68 : 0;
    const at=a+Math.min(d*.84,Math.max(when,arrival)+.34+(o.delay||0));
    const look=Math.max(0,Math.min(1,(now()-at)/.42));
    const waiting=b.intent==='queue';
    const respond=b.intent==='exchange' && !o.delay && b.pose;
    const view=waiting ? (o.view??(.86-.98*look)) : (o.view??-.4)-.16*look;
    const faces=[[a,'neutral'],[at,b.listener||'neutral']];
    if(b.response)faces.push([Math.max(at+.24,a+b.response.at+.28),b.response.listener]);
    actor(sp,x,y,{s:o.s,view,
      expr:ex(faces),
      headTilt:-.063*look,armR:waiting&&o.delay?'cross':'relax',
      armL:respond?[[a,'relax'],[at,'hold']]:waiting&&o.delay?'cross':'relax'});
  }
  return {hero,cast};
}
