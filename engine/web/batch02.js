export const batch02 = {
  symposium({ sin, wood, gold, red, teal, local, box, oval, jar, table, cloth }, t) {
    box(-358,-104,665,99,wood);box(-356,-144,622,47,red,17);cloth(-285,-147,242,145,teal,t);
    table(105,0,445,77);jar(86,-98,1.46);for(const x of [-41,214]){box(x,-146,8,48,gold);oval(x+3,-157,41,19,gold);}
    local(287,-191,1,()=>jar(0,0,.91,teal),-.65+sin(t)*.23);
  },

  bathHall({ cream, teal, box, oval, jar, vapor, arch, cloth }, t) {
    for(const x of [-221,0,221])arch(x,0,211,402,'#e6b986',teal);
    box(-380,-113,760,115,cream);oval(0,-116,373,45,teal);
    for(const x of [-185,47,207])vapor(x,-138,t+x);
    cloth(-295,-117,123,112,cream,t);jar(356,0,.78);
  },

  lodgingHouse({ ink, wood, cream, teal, box, flame, cloth }, t) {
    for(const x of [-233,175])box(x-12,-396,24,401,wood);
    for(const y of [-63,-245]){box(-250,y,453,31,wood);box(-239,y-54,425,51,cream,18);cloth(-149,y-53,210,125,teal,t);}
    box(264,-157,129,151,ink);box(299,-480,43,322,ink);flame(331,-39,.63,t);
  },

  rationQueue({ sin, box, table, crate, bottle, paper, rack }, t) {
    rack(10,0,522,445);
    for(const x of [-161,-85,172])bottle(x,-308,.8);
    for(let j=0;j<4;j++)box(-90+j*62,-248,56,86,'#85835a');
    table(4,0,654,134);paper(115,-160,154,96,sin(t)*.14);crate(-211,-156,144,97);
  },

  boatYard({ curve, sin, ink, wood, gold, local, box, shape, beam }, t) {
    for(const x of [-225,205])beam([x,8],[x,-201]);
    shape([[-414,-349],[392,-311],[269,-89],[-208,-89]],wood);
    for(let i=-3;i<=3;i++)curve([i*106,-336],[i*89,-156],[i*68,-101],16,ink);
    curve([-398,-328],[42,-268],[384,-315],18,gold);
    local(129,-296,1,()=>{beam([0,0],[0,-149],16);box(-54,-168,103,47,ink);},.44+sin(5*t)*.71);
  },

  printShop({ sin, ink, wood, box, beam, table, crate, paper }, t) {
    table(0,0,539);for(const x of [-198,198])box(x,-465,38,328,wood);
    box(-232,-460,489,59,wood);const h=sin(3*t)*36;
    box(-13,-499+h,47,266,ink);beam([-161,-367+h],[171,-367+h],19);box(-143,-247+h,311,49,wood);
    for(let i=0;i<4;i++)paper(i*4,-167-i*6,230,17);crate(360,0);
  },

  washStand({ sin, gold, cream, teal, local, oval, jar, table, cloth, drops }, t) {
    table(0,0,678,124);oval(-52,-174,179,73,cream);oval(-52,-204,165,43,teal);
    local(168,-283,1,()=>jar(0,0,1.03,gold),-.57+.21*sin(3*t));
    drops(69,-338,t,146,'#abe2ff',18);cloth(-306,-147,128,138,cream,t);
  },

  canalGate({ ell, line, sin, ink, wood, box, beam, wheel, crate }, t) {
    for(const x of [-252,252])box(x-26,-403,52,493,wood);
    beam([-311,-420],[311,-420],36);
    wheel(0,-410,61,sin(t)*2);
    const y=52-98*Math.abs(sin(t));line([[0,-410],[0,y-180]],13,ink);crate(0,y,431,203);
    for(let i=-7;i<=7;i++)ell(i*32,74+sin(i+t*5)*19,43,15,'#a8e7e1');
  },

  bootMud({ ell, sin, gold, local, box, shape, beam, oval, line, ripple }, t) {
    for (const x of [-363,337]) {
      for (let j=0;j<3;j++) box(x-130+j*9,-198+j*54,246,64,'#93825b',31);
      for (let j=0;j<3;j++) line([[x-91,-174+j*54],[x-81,-151+j*54]],5,'#574838');
    }
    ell(0,4,455,93,'#473035');
    local(-297,-78,1,()=>{
      oval(0,-29,91,67,'#67715a');
      oval(0,0,141,19,'#7d815e');
      oval(0,9,109,9,'#353934');
      line([[-78,9],[-42,58],[56,61],[83,9]],9,'#835836');
      ell(0,-94,9,6,'#333931');
    },-.29);
    ripple(256,38,t,125);
    local(0,-93+72*sin(t),1,()=>{
     shape([[-147,-224],[37,-224],[27,-93],[169,-67],[201,-8],[-145,-6]],'#563631');
     box(-162,-248,215,56,'#844c36');for(let i=0;i<5;i++)beam([-41,-184+i*24],[44,-165+i*24],8,gold);
    },-.28);
    for(let i=0;i<9;i++)ell(-258+i*64,14+sin(i+t)*12,78,25,'#613c2a');
  },

  stormCape({ ell, sin, cream, local, shape, beam, cloth }, t) {
    for(const x of [-458,-343,358,482])shape([[x-164,26],[x,-288+sin(x)*128],[x+127,16]],'#3b4655');
    local(0,-102+sin(t*3)*38,1,()=>{beam([-337,67],[261,-133],33);cloth(-108,-41,227,147,cream,t);},sin(t*3)*.13);
    for(let i=-13;i<14;i++)ell(i*47,38+sin(t*4+i*.44)*39,63,44,'#92d7df');
  },
};
