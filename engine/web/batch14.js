export const batch14 = {
  guildScales({ line, sin, ink, wood, gold, red, local, box, oval, beam, table, sack }, t) {
    table(0,0,608,102);box(-16,-441,32,319,gold);
    local(0,-405,1,()=>{
     beam([-201,0],[201,0],18,gold);
     for(const d of [-1,1]){const x=186*d;line([[x-83,181],[x,0],[x+83,181]],6,ink);oval(x,183,92,18,gold);}
     sack(-186,175,.85);box(144,108,83,61,ink);oval(186,92,20,19,wood);
    },.15*sin(3*t));oval(0,-407,21,21,red);sack(326,0,1.1);
  },

  streetKitchen({ ell, sin, ink, wood, gold, cream, red, teal, box, oval, jar, vapor, cloth, frame }, t) {
    frame(0,0,571,445);for(let j=-3;j<=3;j++)cloth(j*92-45,-451,92,114,j%2?red:cream,t);
    box(-329,-187,658,181,'#c0794e');
    for(let j=-1;j<=1;j++){const x=j*203;box(x-80,-150,160,117,teal);oval(x,-194,84,26,wood);ell(x,-196,68,17,gold);}
    vapor(0,-199,t);oval(0,-252+32*sin(t*3),79,18,ink);jar(391,0,1.08);
  },

  cargoHold({ sin, wood, gold, teal, local, beam, jar, crate, sack, planks }, t) {
    local(0,-57,1,()=>{
     planks(-357,-23,714,93,3);crate(211,-22,254,193);sack(225,-220,.92);
     for(let j=0;j<3;j++)local(-266+j*129,-33,1.28,()=>jar(0,0,1,j%2?teal:wood),.18*sin(t*3+j*.35));
     beam([-353,-86],[337,-79],19,gold);
    },.08*sin(t*3));
  },

  waterLift({ line, sin, cos, ink, gold, teal, local, oval, beam, bucket, ripple }, t) {
    beam([-93,0],[-93,-355],34);beam([-196,0],[-94,-274]);
    const a=.25*sin(t*2);local(-94,-332,1,()=>{beam([-216,0],[328,0]);oval(-201,13,67,49,'#675044');},a);
    const x=-94+322*cos(a), y=-188+322*sin(a);line([[x,y-144],[x,y-72]],8,ink);
    bucket(x,y+34,.72);oval(-92,-327,22,22,gold);oval(212,17,164,22,teal);ripple(x,16,t);
  },

  billetRoom({ wood, gold, cream, box, beam, table, lamp, cloth, roll }, t) {
    table(86,0,462,145);box(-259,-277,104,277,wood);cloth(-264,-251,141,176,'#6b7045',t);
    for(let i=0;i<3;i++)roll(132,-170-i*64,215,i%2?cream:'#81845c');
    lamp(-63,-167,t,.83);box(284,-165,129,162,'#606b46',25);box(297,-122,103,68,wood);beam([341,-154],[341,-68],14,gold);
  },

  serviceStairs({ sin, cos, wood, gold, local, box, oval, beam, tray }, t) {
    box(-12,-489,48,491,wood);oval(10,-499,35,35,gold);
    for(let j=0;j<8;j++){
     const x=212*cos(j*.57),y=-44-j*52;box(x-142,y,286,49,'#a27255');box(x-148,y-9,296,11,gold);
     beam([x+88,y],[x+88,y-105],11,gold);
     if(j===1||j===6)local(x-23,y-12,.74,()=>tray(0,0),sin(4*t+j)*.12);
    }
  },

  meterCoins({ line, glow, sin, cos, ink, wood, gold, cream, box, oval, beam, lamp, coin }, t) {
    box(-271,-355,332,354,'#41675e',32);box(-214,-266,212,107,cream);oval(-108,-218,47,47,wood);
    const p=(t*.7)%1;beam([-108,-219],[-108+31*cos(p*5),-219+31*sin(p*5)],6,ink);
    box(-177,-367,139,23,ink);coin(-111,-391-132*(1-p),31);
    line([[43,-91],[235,-91],[235,-246]],22,wood);lamp(235,-219,t,1.41);glow(235,-323,254,gold,p<.42?.06:.64);
  },

  fordPosts({ rr, cos, wood, cream, box, ripple }, t) {
    for(let j=-2;j<=2;j++){
     const x=j*203,y=-127-73*cos(t*2+j*.71);
     box(x-21,y,42,277,wood);for(let k=0;k<3;k++)rr(x-21,y+16+k*55,42,23,0,cream);
    }
    rr(-599,6,1198,233,0,'#326d82');for(let j=-2;j<=2;j++)ripple(j*203,12,t+j,89);
  },

  waxTablet({ curve, sin, wood, gold, local, box, beam, table, lamp }, t) {
    table(0,0,779,83);
    local(0,-113,1,()=>{box(-282,-291,564,286,wood);box(-251,-267,502,236,'#692932');
     for(let i=-4;i<=4;i++)curve([-192,-133+i*19],[0,-104+i*23],[178,-137+i*17],6,'#8f4341');
     const x=167*sin(3*t);box(x-33,-249,66,207,'#a45741');beam([x,-173],[x+181,-401],19,gold);
    },-.07);lamp(342,-112,t,.66);
  },

  soakedRations({ ell, sin, ink, box, oval, cloth, drops, sack, ripple }, t) {
    sack(-197,0,1.72,'#837550');cloth(-302,-198,211,172,'#665844',t);
    box(-67,-151,337,162,'#858b83');oval(102,-155,177,49,ink);
    for(let i=-2;i<=2;i++){oval(i*62+89,-153+sin(i)*14,38,18,'#bb9655');ell(i*62+86,-161,5,5,ink);}
    drops(102,-432,t,273,'#9ccadb',216);ripple(116,-151,t,103);
  },
};
