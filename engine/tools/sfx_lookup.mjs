// Shared lookup and missing-sound messages for silent beats (Windows-safe paths).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function sfxDirs(P) {
  const tools = path.dirname(fileURLToPath(import.meta.url));
  const dirs = [path.join(P, 'assets', 'sfx'), path.resolve(tools, '..', '..', 'assets', 'sfx'), path.resolve(tools, '..', 'assets', 'sfx')];
  try {
    const kl = JSON.parse(fs.readFileSync(path.join(P, 'kit-location.json'), 'utf8').replace(/^\uFEFF/, ''));
    if (kl.engine) dirs.push(path.resolve(kl.engine, '..', 'assets', 'sfx'));
  } catch {}
  return [...new Set(dirs)];
}

export const ALIASES = {
  explosion:'explosion_near', bomb:'explosion_near', bombs:'explosion_near',
  bomber:'bomber_flyover', plane:'plane_pass', whistle:'bomb_whistle',
  gunfire:'firefight_ambience', machine_gun:'machine_gun_burst', rifle:'rifle_volley',
  artillery:'artillery_distant', breathing:'heavy_breathing', heave:'crowd_heave',
  footsteps:'footsteps_march', march:'footsteps_march', waves:'sea_waves',
  gallop:'horse_gallop', battle_cry:'crowd_battle_cry', fire:'fire_crackle'
};

function distance(a, b) {
  let prev = Array.from({length:b.length+1}, (_,i)=>i);
  for (let i=1;i<=a.length;i++) {
    const cur=[i];
    for(let j=1;j<=b.length;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
    prev=cur;
  }
  return prev[b.length];
}

const SYNONYMS = {
  ship:['sea','boat'], boat:['ship'], cannon:['artillery'], artillery:['cannon'],
  explosion:['blast','bomb'], bomb:['explosion'], gun:['rifle','musket'],
  drums:['drum'], drum:['war_drums'], horse:['gallop'], horses:['horse'],
  door:['creak'], people:['crowd'], audience:['crowd'], mob:['crowd'],
  storm:['thunder','rain'], water:['river','sea','splash'], ocean:['sea'],
  fire:['campfire'], steps:['footsteps','marching'], writing:['quill'],
  book:['paper'], letter:['paper'], metal:['anvil','sword'], bell:['temple']
};

export function closestSfx(P, raw) {
  const name=String(raw||'').toLowerCase().replace(/^.*[\\/]/,'').replace(/\.(wav|ogg|mp3|flac)$/,'');
  const candidates=new Set();
  for(const d of sfxDirs(P)) {
    try {
      for(const f of fs.readdirSync(path.join(d,'recipes'))) if(f.endsWith('.json')) candidates.add(f.slice(0,-5));
    } catch {}
    try {
      for(const f of fs.readdirSync(d)) if(f.endsWith('.wav')) candidates.add(f.slice(0,-4));
    } catch {}
  }
  const tokens=name.split(/[_-]+/).filter(Boolean);
  const expanded=new Set(tokens.flatMap(t=>[t,...(SYNONYMS[t]||[])]));
  const score=n=>{
    const nt=n.split('_');
    let s=1-distance(name,n)/Math.max(name.length,n.length,1);
    for(const t of expanded) if(nt.includes(t)) s+=.55;
    return s;
  };
  return [...candidates].sort((a,b)=>score(b)-score(a)||a.localeCompare(b)).slice(0,3);
}

export function missingSfxMessage(P, cue) {
  const name=String(cue.name||cue.file||'(empty)');
  const unbuilt=sfxDirs(P).some(d=>fs.existsSync(path.join(d,'recipes',name+'.json')));
  if(unbuilt && !cue.file) return 'Missing SFX "'+name+'": recipe exists but its WAV is not built. Run: node kit.mjs sfx build '+name;
  const near=closestSfx(P,cue.file||name);
  const best=near[0]||'wind';
  const safe=/^[a-z][a-z0-9_]*$/.test(name)?name:'new_sound';
  return 'Missing SFX "'+name+'". Closest existing recipe: '+best+(near.length>1?' (also: '+near.slice(1).join(', ')+')':'')+
    '. Create it from the kit folder: node kit.mjs sfx new '+safe+' --from '+best+', edit assets/sfx/recipes/'+safe+'.json, then node kit.mjs sfx build '+safe+'.';
}

// Read the current script too, so QC catches missing sounds before the voice is prepared again.
export function scriptSfx(P) {
  const p=path.join(P,'script.txt');
  if(!fs.existsSync(p)) return [];
  const text=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(l=>!l.trim().startsWith('#')).join('\n');
  const out=[];
  for(const m of text.matchAll(/\[\s*silence\s*(?::\s*([^\]]*?))?\s*\]/gi)) {
    let body=(m[1]||'').trim();
    const d=body.match(/^([0-9]*\.?[0-9]+)\s*s?\b/i);
    if(d) body=body.slice(d[0].length);
    for(let part of body.trim().split(/\s+/)) {
      if(!part || part.toLowerCase().startsWith('visual=')) continue;
      if(part.toLowerCase().startsWith('sfx=')) part=part.slice(4);
      for(const cue of part.split(',')) {
        const cm=cue.trim().match(/^([A-Za-z0-9_/]+)/);
        if(cm) { const n=cm[1].toLowerCase(); out.push({name:Object.hasOwn(ALIASES,n)?ALIASES[n]:n}); }
      }
    }
  }
  return out;
}
