import fs from 'node:fs';

const catalog = JSON.parse(fs.readFileSync(new URL('../web/actions.json', import.meta.url)));
export const actions = catalog.map(action => ({
  ...action, re: new RegExp('\\b(?:' + action.match + ')\\b', 'i')
}));
const aliases = new Map([['battle','battle_ancient'],['sea','sea_storm'],['artillery','bomber']]);
const key = id => aliases.get(id) ?? id;
const compatible = {
  battle_ancient: ['rome','greece','medieval','egypt','viking'],
  tank_advance: ['ww1','ww2'],
  gallop: ['medieval','rome','greece','egypt','japan','napoleon'],
  arrow_volley: ['rome','greece','medieval','egypt','viking','japan'],
  naval_battle: ['renaissance','napoleon','france'],
  city_burning: ['rome','greece','medieval','renaissance','france'],
  sea_storm: ['viking','renaissance','france','napoleon']
};

const ranked = [...actions.filter(a=>a.batch),...actions.filter(a=>!a.batch)];
export function supportsEra(action,era){
  return (action.eras ?? compatible[action.id] ?? [action.era]).includes(era);
}

// Reserve tagged beats before choosing B-roll, including tags later in the film.
export function actionSchedule(tags){
  const times = new Map();
  const repeats = new Set();
  function available(id,time){
    return !(times.get(key(id)) ?? []).some(other => Math.abs(time-other)<180);
  }
  function reserve(id,time){
    const name=key(id);
    if(!times.has(name))times.set(name,[]);
    times.get(name).push(time);
  }
  for(const tag of [...tags].sort((a,b)=>a.t-b.t)){
    const id=tag.visual || 'wind';
    if(available(id,tag.t))reserve(id,tag.t);
    else repeats.add(tag);
  }
  function pick(text,era,time,duration){
    if(duration<4 || duration>8 || !Number.isFinite(duration))return;
    return ranked.find(action => supportsEra(action,era)
      && action.re.test(text) && available(action.id,time));
  }
  return {available,reserve,repeats,pick};
}
