import { entries } from './collection_catalog.js';
// One source for character sets, B-roll selection and scene descriptions.
export const historyScenes = [
  ["medieval","pillory","pillory|stocks|strange law|rotten tomatoes","Pillory and flying tomatoes","town"],
  ["rome","fullery","fullery|fuller|laundry|wash clothes","Fuller's tubs and flapping linen","villa"],
  ["greece","court","court|jury|verdict|weigh the law","Bronze scales and voting jars","polis"],
  ["ww2","mudJeep","stuck in the mud|bogged down|stuck jeep|muddy convoy","Jeep spinning in a rut","rain"],
  ["medieval","siegeFail","trebuchet|broken catapult|siege engine","Broken siege arm and loose wheel","fort"],
  ["greece","woodenHorse","trojan horse|wooden horse|troy","Wheeled wooden horse outside Troy","fort"],
  ["egypt","desertWell","water well|the well|a well|thirst|drinking water|oasis","Rope well in the heat","sand"],
  ["viking","winterCamp","winter camp|freeze|shelter|frostbite","Snowbound shelter and fire","snow"],
  ["japan","floodBridge","flood|washed away|broken bridge|rising water","Washed-out bridge in a storm","river"],
  ["greece","olympus","olympus|zeus|thunderbolt","Lightning over the cloud temple","cloud"],
  ["greece","labyrinth","labyrinth|minotaur|ariadne|maze","Thread at the labyrinth gate","maze"],
  ["egypt","duat","duat|anubis|weighing of the heart|afterlife","Feather and heart in the underworld","tomb"],
  ["viking","bifrost","bifrost|rainbow bridge|asgard","Rainbow crossing to Asgard","fjord"],
  ["rome","bakery","bread|bakery|loaf|baker","Domed bread oven and scored loaves","villa"],
  ["greece","pottery","pottery|potter|kiln|amphora","Painted vessels on a potter's wheel","polis"],
  ["egypt","brewery","brewery|beer|ferment|brewing","Grain baskets and foaming vats","sand"],
  ["medieval","royalBath","royal bath|bathwater|hygiene|bathtub","Steaming royal bath and ewer","hall"],
  ["medieval","throne","throne|mad king|royal court|coronation","Velvet throne and crooked crown","hall"],
  ["medieval","icehouse","icehouse|ice house|before refrigeration|before refrigerators","Ice blocks on a pulley in a vault","vault"],
].map(([era, id, words, description, setting]) => ({
  era, id, kw: words.split('|'), description, setting, re: new RegExp('\\b(?:' + words + ')\\b', 'i'),
}));
for(const [batch,era,id,role,setting,words,description] of entries) {
  const kw=words.split('|');
  historyScenes.push({batch,era,id,role,setting,kw,description,
    re:new RegExp('\\b(?:'+words+')\\b','i')});
}
