// Shared era catalog for kit.mjs (--era) and plan_film.mjs (auto shot planner).
import { historyScenes } from '../web/history_catalog.js';
export const PLACES = [
  { re: /\b(athens|ancient greece|greek)\b/i, lat: 37.98, lon: 23.73, label: 'GREECE', zoom: 4.5, era: 'greece' },
  { re: /\b(normandy|omaha|utah|d-day|english channel)\b/i, lat: 49.37, lon: -0.88, label: 'NORMANDY', zoom: 4.5, era: 'ww2' },
  { re: /\b(giza|egypt|nile|cairo|pyramid)\b/i, lat: 29.98, lon: 31.13, label: 'GIZA', zoom: 4.5, era: 'egypt' },
  { re: /\b(rome|roman|italy|colosseum|forum)\b/i, lat: 41.90, lon: 12.50, label: 'ROME', zoom: 4.5, era: 'rome' },
  { re: /\b(england|london|york|paris|france|medieval|castle|kingdom|europe)\b/i, lat: 48.85, lon: 2.35, label: 'EUROPE', zoom: 4.0, era: 'medieval' },
  { re: /\b(scandinavia|norway|denmark|sweden|fjord|lindisfarne|viking|north sea)\b/i, lat: 60.50, lon: 8.50, label: 'SCANDINAVIA', zoom: 4.2, era: 'viking' },
  { re: /\b(japan|kyoto|edo|tokyo|osaka|shogun|samurai)\b/i, lat: 35.01, lon: 135.77, label: 'KYOTO', zoom: 4.6, era: 'japan' },
  { re: /\b(texas|arizona|frontier|wild west|tombstone|dodge city|kansas|nevada|california|canyon)\b/i, lat: 35.20, lon: -111.65, label: 'WESTERN FRONTIER', zoom: 4.2, era: 'wildwest' },
];

export const ERA_CATALOG = {
  medieval: {
    name: 'Medieval Europe',
    mood: 'epic',
    grade: 'film',
    keywords: ['knight', 'castle', 'king', 'lord', 'peasant', 'tavern', 'sword', 'shield', 'medieval', 'feudal', 'monk', 'banner', 'village', 'joust', 'plague', 'serf', 'crown'],
    globe: { lat: 48.85, lon: 2.35, label: 'EUROPE' },
    sets: [
      { id: 'castleCourtyard', call: (tod, dofExpr) => `MEDIEVAL.castleCourtyard({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['castle', 'gate', 'king', 'lord', 'knight', 'guard', 'wall', 'court', 'banner'] },
      { id: 'tavern', call: (tod, dofExpr) => `MEDIEVAL.tavern({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['tavern', 'inn', 'ale', 'fire', 'hearth', 'drink', 'night', 'secret', 'whisper', 'table'] },
      { id: 'villageSquare', call: (tod, dofExpr) => `MEDIEVAL.villageSquare({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['village', 'market', 'peasant', 'town', 'bread', 'cart', 'cottage', 'tax', 'crowd'] },
      { id: 'battlefieldCamp', call: (tod, dofExpr) => `MEDIEVAL.battlefieldCamp({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['battle', 'camp', 'army', 'tent', 'war', 'march', 'siege', 'field', 'charge'] },
    ],
    costumes: {
      hero: 'MEDIEVAL.knight(1)',
      cast: [
        { role: 'knight', expr: 'MEDIEVAL.knight(11)', kw: ['knight', 'soldier', 'armor', 'guard', 'sword'] },
        { role: 'peasant', expr: 'MEDIEVAL.peasant(2)', kw: ['peasant', 'farmer', 'serf', 'villager', 'worker'] },
        { role: 'lord', expr: 'MEDIEVAL.lord(3)', kw: ['lord', 'king', 'noble', 'duke', 'baron', 'tax'] },
        { role: 'monk', expr: 'MEDIEVAL.monk(4)', kw: ['monk', 'priest', 'scribe', 'abbey', 'church'] },
      ],
    },
    props: [
      { call: (x, y) => `MEDIEVAL.banner(${x}, ${y}, 0.9)`, kw: ['banner', 'king', 'lord', 'castle', 'army', 'camp'] },
      { call: (x, y) => `MEDIEVAL.shield(${x}, ${y}, 0.9)`, kw: ['shield', 'knight', 'battle', 'guard', 'war'] },
      { call: (x, y) => `MEDIEVAL.sword(${x}, ${y}, -0.4, 0.9)`, kw: ['sword', 'duel', 'fight', 'blade'] },
      { call: (x, y) => `MEDIEVAL.woodenCart(${x}, ${y}, 0.9)`, kw: ['cart', 'village', 'market', 'grain', 'harvest', 'supply'] },
    ],
    sampleScript: 'What if you woke up as a medieval peasant in fourteenth-century Europe? At dawn, the castle bells ring across the village square. A lord demands half your harvest before noon. By dusk, the tavern whispers with talk of a better life beyond the walls.',
  },
  viking: {
    name: 'Viking Age Scandinavia',
    mood: 'epic',
    grade: 'cool',
    keywords: ['viking', 'norse', 'fjord', 'longship', 'jarl', 'raider', 'odin', 'axe', 'mead', 'longhouse', 'scandinavia', 'norway', 'raid', 'shield'],
    globe: { lat: 60.50, lon: 8.50, label: 'SCANDINAVIA' },
    sets: [
      { id: 'fjordShore', call: (tod, dofExpr) => `VIKING.fjordShore({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['fjord', 'sea', 'ship', 'sail', 'coast', 'ice', 'mountain', 'winter', 'cold'] },
      { id: 'longhouse', call: (tod, dofExpr) => `VIKING.longhouse({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['longhouse', 'hall', 'jarl', 'fire', 'mead', 'feast', 'night', 'skald', 'story', 'plan'] },
      { id: 'raidBeach', call: (tod, dofExpr) => `VIKING.raidBeach({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['beach', 'raid', 'land', 'shore', 'mist', 'dawn', 'palisade', 'attack'] },
    ],
    costumes: {
      hero: 'VIKING.raider(1)',
      cast: [
        { role: 'raider', expr: 'VIKING.raider(11)', kw: ['raider', 'viking', 'warrior', 'axe', 'crew'] },
        { role: 'jarl', expr: 'VIKING.jarl(2)', kw: ['jarl', 'chief', 'leader', 'king', 'captain'] },
        { role: 'villager', expr: 'VIKING.villager(3)', kw: ['villager', 'farmer', 'trader', 'smith'] },
        { role: 'skald', expr: 'VIKING.skald(4)', kw: ['skald', 'poet', 'elder', 'seer', 'story'] },
      ],
    },
    props: [
      { call: (x, y) => `VIKING.longship(${x}, ${y}, 0.85)`, kw: ['ship', 'longship', 'sail', 'fjord', 'sea', 'beach', 'voyage'] },
      { call: (x, y) => `VIKING.roundShield(${x}, ${y}, 0.9)`, kw: ['shield', 'raid', 'warrior', 'battle'] },
      { call: (x, y) => `VIKING.beardedAxe(${x}, ${y}, -0.35, 0.9)`, kw: ['axe', 'weapon', 'fight'] },
      { call: (x, y) => `VIKING.meadBarrel(${x}, ${y}, 0.95)`, kw: ['mead', 'feast', 'barrel', 'hall', 'longhouse', 'trade'] },
    ],
    sampleScript: 'What if you boarded a Viking longship in ninth-century Scandinavia? Cold mist hangs over the fjord as the jarl calls the crew. Inside the longhouse, plans are drawn beside the fire. At first light, the oars strike the northern sea.',
  },
  japan: {
    name: 'Feudal Japan',
    mood: 'mysterious',
    grade: 'film',
    keywords: ['samurai', 'shogun', 'katana', 'kyoto', 'edo', 'ronin', 'japan', 'feudal', 'bamboo', 'shrine', 'torii', 'tatami', 'castle', 'clan', 'daimyo'],
    globe: { lat: 35.01, lon: 135.77, label: 'KYOTO' },
    sets: [
      { id: 'castleGate', call: (tod, dofExpr) => `JAPAN.castleGate({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['castle', 'gate', 'shogun', 'daimyo', 'lord', 'samurai', 'guard', 'kyoto'] },
      { id: 'tatamiHall', call: (tod, dofExpr) => `JAPAN.tatamiHall({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['hall', 'tatami', 'tea', 'council', 'scroll', 'inside', 'order', 'court', 'quiet'] },
      { id: 'bambooPath', call: (tod, dofExpr) => `JAPAN.bambooPath({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['bamboo', 'forest', 'path', 'road', 'ronin', 'travel', 'duel', 'ambush'] },
      { id: 'villageBridge', call: (tod, dofExpr) => `JAPAN.villageBridge({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['bridge', 'village', 'river', 'merchant', 'farmer', 'dusk', 'lantern'] },
    ],
    costumes: {
      hero: 'JAPAN.samurai(1)',
      cast: [
        { role: 'samurai', expr: 'JAPAN.samurai(11)', kw: ['samurai', 'warrior', 'guard', 'clan', 'daimyo'] },
        { role: 'ronin', expr: 'JAPAN.ronin(2)', kw: ['ronin', 'wanderer', 'duelist', 'stranger'] },
        { role: 'merchant', expr: 'JAPAN.merchant(3)', kw: ['merchant', 'trader', 'shop', 'coin', 'rice'] },
        { role: 'farmer', expr: 'JAPAN.farmer(4)', kw: ['farmer', 'peasant', 'villager', 'field'] },
      ],
    },
    props: [
      { call: (x, y) => `JAPAN.stoneLantern(${x}, ${y}, 0.9)`, kw: ['lantern', 'shrine', 'gate', 'night', 'dusk', 'bridge'] },
      { call: (x, y) => `JAPAN.toriiGate(${x}, ${y}, 0.85)`, kw: ['shrine', 'torii', 'temple', 'path', 'bamboo'] },
      { call: (x, y) => `JAPAN.teaTable(${x}, ${y}, 0.95)`, kw: ['tea', 'hall', 'tatami', 'council', 'table'] },
      { call: (x, y) => `JAPAN.katana(${x}, ${y}, -0.3, 0.95)`, kw: ['katana', 'sword', 'blade', 'duel'] },
    ],
    sampleScript: 'What if you served as a young samurai in feudal Kyoto? Morning petals drift past the castle gate as orders arrive. Inside the tatami hall, the clan debates a risky truce. By dusk, a lone ronin waits on the bamboo path.',
  },
  wildwest: {
    name: 'American Wild West',
    mood: 'tense',
    grade: 'warm',
    keywords: ['cowboy', 'sheriff', 'outlaw', 'saloon', 'frontier', 'wild west', 'canyon', 'railroad', 'train', 'depot', 'wanted', 'desert', 'cactus', 'ranch', 'dusty'],
    globe: { lat: 35.20, lon: -111.65, label: 'WESTERN FRONTIER' },
    sets: [
      { id: 'dustyMainStreet', call: (tod, dofExpr) => `WILDWEST.dustyMainStreet({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['street', 'town', 'sheriff', 'noon', 'bank', 'standoff', 'dusty', 'frontier'] },
      { id: 'saloonInterior', call: (tod, dofExpr) => `WILDWEST.saloonInterior({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['saloon', 'bar', 'drink', 'cards', 'poker', 'piano', 'whisper', 'inside'] },
      { id: 'canyonTrail', call: (tod, dofExpr) => `WILDWEST.canyonTrail({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['canyon', 'trail', 'desert', 'ride', 'mesa', 'outlaw', 'chase', 'sunset'] },
      { id: 'railroadDepot', call: (tod, dofExpr) => `WILDWEST.railroadDepot({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['train', 'railroad', 'depot', 'station', 'telegraph', 'gold', 'cargo', 'express'] },
    ],
    costumes: {
      hero: 'WILDWEST.cowboy(1)',
      cast: [
        { role: 'cowboy', expr: 'WILDWEST.cowboy(11)', kw: ['cowboy', 'rancher', 'rider', 'drifter'] },
        { role: 'sheriff', expr: 'WILDWEST.sheriff(2)', kw: ['sheriff', 'marshal', 'law', 'deputy', 'badge'] },
        { role: 'outlaw', expr: 'WILDWEST.outlaw(3)', kw: ['outlaw', 'bandit', 'gang', 'robber', 'wanted'] },
        { role: 'townsfolk', expr: 'WILDWEST.townsfolk(4)', kw: ['town', 'banker', 'merchant', 'citizen', 'clerk'] },
      ],
    },
    props: [
      { call: (x, y) => `WILDWEST.hitchingPost(${x}, ${y}, 0.9)`, kw: ['street', 'saloon', 'town', 'horse', 'post'] },
      { call: (x, y) => `WILDWEST.wagonWheel(${x}, ${y}, 0.9)`, kw: ['wagon', 'trail', 'dust', 'frontier'] },
      { call: (x, y) => `WILDWEST.wantedPoster(${x}, ${y}, 1.0)`, kw: ['wanted', 'outlaw', 'bounty', 'sheriff'] },
      { call: (x, y) => `WILDWEST.cactus(${x}, ${y}, 0.9)`, kw: ['desert', 'canyon', 'trail', 'hot', 'dry'] },
    ],
    sampleScript: 'What if you arrived as the new sheriff on the American Western Frontier? At high noon, the dusty main street falls completely silent. Inside the saloon, everyone stares at the wanted poster on the wall. Out at the railroad depot, the afternoon express is already late.',
  },
  greece: {
    name: 'Ancient Greece', mood: 'mysterious', grade: 'golden', defaultSet: 'pottery',
    keywords: ['greek', 'greece', 'athens', 'olympus', 'zeus', 'trojan', 'labyrinth', 'minotaur', 'ariadne'],
    globe: { lat: 37.98, lon: 23.73, label: 'GREECE' },
    sets: [],
    costumes: {
      hero: 'ERA.GREECE.citizen(1)',
      cast: [
        { role: 'potter', expr: 'ERA.GREECE.citizen(3, "#b96942")', kw: ['potter', 'kiln'] },
        { role: 'juror', expr: 'ERA.GREECE.citizen(8, "#47948f")', kw: ['court', 'jury'] },
      ],
    },
    props: [],
    sampleScript: 'Your hands are covered in wet clay. You wake up in ancient Greece. The potter wants his amphora back before sunset. A crack runs right through the painted rim. Outside the court, a jury is waiting. Can you explain what happened to the missing vessel?',
  },
  ww2: {
    name: 'World War II',
    mood: 'tense',
    grade: 'film',
    keywords: ['ww2', 'normandy', 'd-day', 'beach', 'bunker', 'jeep', 'soldier', 'platoon', 'officer', 'radio', 'french', 'landing', 'allied', 'camp', 'trench', 'barbed'],
    globe: { lat: 49.37, lon: -0.88, label: 'NORMANDY' },
    sets: [
      { id: 'baseCamp', call: (tod, dofExpr) => `WW2.armyCamp({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['camp', 'base', 'tent', 'letter', 'mess', 'briefing', 'morning', 'jeep', 'nurse'] },
      { id: 'commandTent', call: (tod, dofExpr) => `WW2.mapRoom({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['command', 'map', 'plan', 'officer', 'order', 'radio', 'headquarters', 'table'] },
      { id: 'normandyBeach', call: (tod, dofExpr) => `WW2.beachLanding({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['beach', 'shore', 'wave', 'sand', 'landing', 'craft', 'water', 'ocean', 'bunker', 'wall'] },
      { id: 'trenchLine', call: (tod, dofExpr) => `WW2.trench({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['trench', 'wire', 'shell', 'smoke', 'front', 'line', 'fire', 'cover'] },
      { id: 'frenchVillage', call: (tod, dofExpr) => `WW2.bombedVillage({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['village', 'town', 'french', 'street', 'civilian', 'home', 'bakery', 'square'] },
      { id: 'radioRoom', call: (tod, dofExpr) => `WW2.homeFront({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['radio', 'signal', 'broadcast', 'news', 'london', 'code', 'message'] },
    ],
    costumes: {
      hero: 'WW2.gi(1)',
      cast: [
        { role: 'gi', expr: 'WW2.gi(11)', kw: ['soldier', 'private', 'gi', 'squad', 'troop', 'american'] },
        { role: 'officer', expr: 'WW2.officer(4)', kw: ['officer', 'captain', 'commander', 'general', 'briefing'] },
        { role: 'tommy', expr: 'WW2.tommy(2)', kw: ['british', 'tommy', 'allied'] },
        { role: 'nurse', expr: 'WW2.nurse(5)', kw: ['nurse', 'medic', 'hospital', 'wounded'] },
        { role: 'civilian', expr: 'WW2.civilian(6)', kw: ['civilian', 'villager', 'french', 'family', 'home'] },
      ],
    },
    props: [
      { call: (x, y) => `WW2.sandbags(${x}, ${y}, 3, 4, 0.9)`, kw: ['beach', 'trench', 'cover', 'bunker', 'sandbag', 'defense'] },
      { call: (x, y) => `WW2.jeep(${x}, ${y}, 0.85)`, kw: ['jeep', 'camp', 'village', 'road', 'supply'] },
      { call: (x, y) => `WW2.barbedWire(${x}, ${y}, 280)`, kw: ['wire', 'beach', 'trench', 'front'] },
      { call: (x, y) => `WW2.radio(${x}, ${y}, 0.95)`, kw: ['radio', 'signal', 'message', 'broadcast'] },
    ],
    sampleScript: 'What if you landed on a Normandy beach in June 1944? Before dawn, the command tent is lit by a single lantern. Sandbags line the shore as the tide rises. By evening, a radio message reaches the French village.',
  },
  rome: {
    name: 'Ancient Rome',
    mood: 'epic',
    grade: 'golden',
    keywords: ['rome', 'roman', 'legion', 'senate', 'patron', 'toga', 'gladiator', 'caesar', 'empire', 'forum', 'centurion'],
    globe: { lat: 41.90, lon: 12.50, label: 'ROME' },
    sets: [
      { id: 'rome', call: (tod, dofExpr) => `SET.rome({ tod: '${tod}', doorX: 520, dof: ${dofExpr} })`, kw: ['rome', 'street', 'forum', 'villa', 'patron', 'line', 'market'] },
    ],
    costumes: {
      hero: '{...C.roman(1,"worker"),...heroIn({})}',
      cast: [
        { role: 'citizen', expr: 'C.roman(2, "citizen")', kw: ['citizen', 'worker', 'crowd'] },
        { role: 'patron', expr: 'C.roman(3, "patron")', kw: ['patron', 'senator', 'noble'] },
      ],
    },
    props: [],
    sampleScript: 'What if you lived as an ordinary citizen in Ancient Rome? At dawn, everyone lines up outside the patron villa. By early afternoon, work is already finished.',
  },
  egypt: {
    name: 'Ancient Egypt',
    mood: 'mysterious',
    grade: 'golden',
    keywords: ['egypt', 'pyramid', 'pharaoh', 'giza', 'nile', 'desert', 'stone', 'sand', 'scribe'],
    globe: { lat: 29.98, lon: 31.13, label: 'GIZA' },
    sets: [
      { id: 'egypt', call: (tod, dofExpr) => `SET.egypt({ tod: '${tod}', dof: ${dofExpr} })`, kw: ['egypt', 'pyramid', 'giza', 'desert', 'stone', 'village'] },
    ],
    costumes: {
      hero: 'ancient(1, "egypt")',
      cast: [
        { role: 'worker', expr: 'ancient(2, "egypt")', kw: ['worker', 'builder', 'scribe'] },
      ],
    },
    props: [],
    sampleScript: 'What if you helped build the Great Pyramid of Giza in Ancient Egypt? Under the desert sun, teams haul limestone blocks toward the rising monument.',
  },
};

const periods = {
  france: ['French court', 'versailles|bourbon|louis xiv|french court',48.8,2.12],
  ww1: ['World War I','ww1|great war|world war one|western front|somme',50.0,2.7],
  napoleon: ['Napoleonic era','napoleon|napoleonic|waterloo|grande armee',50.68,4.41],
  victoria: ['Victorian Britain','victoria|victorian|victorian london',51.51,-0.12],
  renaissance: ['Renaissance','renaissance|florence|medici|gutenberg',43.77,11.25],
};
for(const [key,[name,words,lat,lon]] of Object.entries(periods)){
  const options=historyScenes.filter(s=>s.era===key);
  if(!options.length) continue;
  const primary=options.find(s=>s.role==='N') || options[0];
  const globe={lat,lon,label:name.toUpperCase()};
  PLACES.unshift({...globe,era:key,zoom:4.2,re:new RegExp('\\b('+words+')\\b','i')});
  ERA_CATALOG[key]={name,globe,grade:'film',mood:'mysterious',keywords:words.split('|'),sets:[],
    defaultSet:primary.id,props:[],costumes:{hero:`ERA.periodCostume('${key}',1)`,
      cast:[{role:'local',expr:`ERA.periodCostume('${key}',5)`,kw:['local','friend']}]},
    sampleScript:`Your boots slip on the wet ground. You wake up in the ${name}. The ${primary.kw[0]} is right in front of you. A stranger calls your name. You have one hour to find your way home before the gates close.`};
}
for (const { era, id, kw, description, re, role } of historyScenes) {
  if(role==='B' && ERA_CATALOG[era].defaultSet!==id) continue;
  ERA_CATALOG[era].sets.push({
    id, kw, description, re, specific: true,
    call: (tod, dof, weather='none') => `ERA.history('${id}', { tod: '${tod}', weather: '${weather}', dof: ${dof} })`,
  });
}
