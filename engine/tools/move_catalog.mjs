// One line per action: stable id, an English cue (also the test line), Vietnamese cue.
// Phrases may have alternative forms separated by a slash.
const groups={
  object:`
drink|drink water/drink from a cup/take a sip|uống nước
toast|raise a toast/raise a cup|nâng cốc
bread|eat bread/bite into bread|ăn bánh mì
apple|bite an apple/eat an apple|cắn táo
scroll|unroll a scroll/read a scroll|mở cuộn giấy
letter|read a letter/read the letter|đọc thư
map|study a map/check the map|xem bản đồ
lens|inspect a gem/examine a jewel|soi viên ngọc
torch|raise a torch/hold up a torch|giơ đuốc
lantern|lower a lantern|hạ đèn
shield|raise a shield/block with a shield|giơ khiên
sword|draw a sword/draw your sword|rút kiếm
aim|take aim with a bow/draw a bow|giương cung
spear|throw a spear/hurl a spear|ném giáo
stone|throw a stone/toss a rock|ném đá
fan|fan yourself/fan himself/fan herself|quạt mát
mirror|look in a mirror/check a mirror|soi gương
flower|smell a flower/sniff a rose|ngửi hoa
flute|play a flute/play the flute|thổi sáo
ring|try on a ring/examine a ring|thử nhẫn`,
  work:`
dig|dig a hole/dig a trench|đào hố
sweep|sweep the floor/sweep the street|quét đường
rake|rake leaves/rake the soil|cào lá
chop|chop wood/split a log|bổ củi
saw|saw a log/saw wood|cưa gỗ
plant|plant a seedling/plant a tree|trồng cây
water|water the plants/water a plant|tưới cây
sow|sow seeds/scatter seeds|gieo hạt
harvest|harvest wheat/cut wheat|gặt lúa
haul|pull a rope/haul on the rope|kéo dây
write|write a letter/sign a letter|viết thư
seal|seal a letter/stamp a document|đóng dấu
knead|knead dough/knead the dough|nhào bột
roll|roll out dough|cán bột
mix|stir the pot/stir the soup|khuấy nồi
grind|grind herbs/crush herbs|giã thuốc
pour|pour water/fill a cup|rót nước
scrub|scrub the table/wipe the table|lau bàn
carve|carve stone/chisel stone|đục đá
drum|beat a drum/play the drum|đánh trống`,
  pair:`
shake|shake hands/shake his hand|bắt tay
bow|bow to the king/bow politely/bow deeply|cúi chào
salute|salute the guard/salute the officer|chào lính
wave|wave goodbye/wave hello|vẫy tay
beckon|beckon him over/beckon her over|vẫy gọi
whisper|whisper a secret/whisper to|thì thầm
scold|scold the servant/scold the guard|quở trách
beg|beg for mercy/plead for mercy|cầu xin
refuse|refuse the offer/reject the offer|từ chối lời mời
agree|nod in agreement/nod yes|gật đầu
deny|shake your head/shake his head/shake her head|lắc đầu
applaud|applaud the winner/clap your hands|vỗ tay
argue|argue about the price/argue with|tranh cãi
warn|warn the crowd/warn the guard|cảnh báo lính
halt|signal a halt/order them to stop|ra hiệu dừng
praise|praise the worker/congratulate|khen ngợi
apology|apologize to/apologise to|xin lỗi
hug|hug a friend/embrace a friend|ôm bạn
pass|pass the scroll/hand over a scroll|trao cuộn giấy
gift|give a gift/offer a gift|tặng quà`,
  body:`
sneeze|sneeze|hắt hơi
cough|cough|ho khan
yawn|yawn|ngáp
sleep|fall asleep/doze off|ngủ gật
wake|wake up/wake with a start|tỉnh giấc
shiver|shiver from the cold/shiver|run vì lạnh
sweat|wipe your brow/wipe his brow|lau mồ hôi
stomach|clutch your stomach/hold his stomach|ôm bụng
laugh|burst out laughing/laugh out loud|cười lớn
cry|burst into tears/wipe away tears|bật khóc
think|scratch your head/scratch his head|gãi đầu
facepalm|cover your face/facepalm|ôm mặt
listen|cup your ear/listen closely|lắng nghe
search|scan the horizon/look into the distance|nhìn xa
duck|duck for cover/duck down|cúi tránh
stretch|stretch your arms/stretch his arms|vươn vai
pray|pray for help/say a prayer|cầu nguyện
relief|sigh with relief/breathe a sigh of relief|thở phào
shrug|shrug your shoulders/shrug|nhún vai
triumph|jump for joy/celebrate victory|nhảy mừng`,
  travel:`
sneak|sneak past/creep past|lẻn qua
tiptoe|tiptoe across/tiptoe|đi nhón chân
limp|limp away/limp along|đi khập khiễng
march|march forward/march in step|diễu hành
stumble|trip over a stone/stumble over|vấp đá
slip|slip on ice/slip on mud|trượt chân
leap|jump over a log/leap over a log|nhảy qua gỗ
puddle|jump over a puddle|nhảy qua vũng nước
back|back away/step backwards|lùi lại
pace|pace back and forth/pace nervously|đi qua đi lại
chase|chase the thief/chase after|đuổi theo
follow|follow the guide/follow the guard|đi theo
meet|meet halfway/walk towards each other|tiến lại gần nhau
part|go separate ways/part ways|chia đường
charge|charge forward/rush forward|lao lên
hide|hide behind a wall/take cover behind a wall|nấp sau tường
wind|walk against the wind/struggle against the wind|đi ngược gió
wade|wade through water/wade across|lội nước
balance|cross a narrow beam/balance on a beam|đi trên xà
push|push a cart/push the cart|đẩy xe`
};

const past={drink:'drank',take:'took',eat:'ate',bite:'bit',draw:'drew',throw:'threw',
  give:'gave',go:'went',fall:'fell',wake:'woke',dig:'dug',sweep:'swept',shake:'shook',
  write:'wrote',grind:'ground',meet:'met',hold:'held',beat:'beat',run:'ran',split:'split'};
function variants(verb){
  const stem=verb.replace(/e$/,'');
  const doubled=/^(?:dig|chop|beg|clap|nod|hug|slip|trip|fan|grin|rub|scrub|stir|tip|step|shrug)$/.test(verb);
  const base=doubled?verb+verb.at(-1):stem;
  const third=/[^aeiou]y$/.test(verb)?verb.slice(0,-1)+'ies':verb+(/(?:s|ch|sh|x|o)$/.test(verb)?'es':'s');
  return '('+[verb,third,past[verb]||(/[^aeiou]y$/.test(verb)?verb.slice(0,-1)+'ied':base+'ed'),base+'ing'].join('|')+')';
}
function english(phrase){
  const [v,...tail]=phrase.split(' ');
  return [variants(v),...tail.map(w=>/^(a|an|the|your|his|her)$/.test(w)?
    '(?:a|an|the|your|his|her|our|my|their|this|that)':w)].join(' ');
}
export const moves=Object.entries(groups).flatMap(([group,lines])=>lines.trim().split('\n').map(row=>{
  const [id,phrases,vi]=row.split('|'), cues=phrases.split('/');
  const pattern=[...cues.map(english),vi].join('|').replaceAll(' ','\\s+');
  return {id,group,en:cues[0],vi,re:new RegExp('(?<![\\p{L}\\p{N}])(?:'+pattern+')(?![\\p{L}\\p{N}])','iu')};
}));

export function selectMove(beat,d,words=[]){
  if(!Number.isFinite(d)||d<1.9)return null;
  const text=beat.text.normalize('NFC');
  let best;
  for(const move of moves){
    const hit=move.re.exec(text);
    if(!hit || (best && best.index<=hit.index))continue;
    const prefix=text.slice(0,hit.index).trim();
    if(/(?:^|\s)(?:never|not|no|cannot|can't|didn't|don't|doesn't|won't|wouldn't|couldn't|không|đừng|chưa)(?:\s+[\p{L}]+)?$/iu.test(prefix))continue;
    best={move,index:hit.index,prefix,verb:hit[0].split(/\s+/)[0]};
  }
  if(!best)return null;
  const {move,index,prefix,verb}=best;
  const wi=beat.wordIdx==null?-1:beat.wordIdx+(prefix?prefix.split(/\s+/).length:0);
  const word=words[wi];
  const aligned=word?.w?.normalize('NFC').replace(/[^\p{L}]/gu,'').toLowerCase()===verb.toLowerCase() &&
    word.s>=beat.t0 && word.s<beat.t0+d;
  const offset=aligned?word.s-beat.t0:index/text.length*d;
  const cue=Math.max(.22,Math.min(d-1.52,offset));
  return {kind:move.id,group:move.group,marks:{cue:+cue.toFixed(3)}};
}
