export const batch12 = {
  hatRoom({ line, sin, gold, red, local, oval, shape, rack }, t) {
    rack(0,0,612,433);for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
     const x=i*189,y=-21-j*139;
     local(x,y,1,()=>{shape([[-89,-5],[0,-94],[92,-5],[0,-20]],'#283247');line([[-73,-16],[0,-80],[74,-16]],6,gold);oval(0,-44,12,12,red);},j===2&&i===0?.19*sin(t*4):0);
    }
  },

  courierInn({ line, wood, gold, red, box, oval, table, lamp, paper }, t) {
    for(let j=-4;j<=4;j++)box(j*62,-448,43,231,'#d8ae62');
    table(0,0,632,91);box(147,-247,139,133,wood,21);paper(198,-129,102,73,.17);
    for(let j=0;j<2;j++){const x=-165+j*93;oval(x,-166,38,58,gold);line([[x-31,-151],[x,-196],[x+34,-151]],9,red);}
    lamp(22,-114,t,.86);
  },

  barberChair({ line, ink, wood, gold, cream, red, teal, box, oval, vapor, cloth, bottle }, t) {
    oval(167,-282,146,188,gold);oval(167,-282,128,171,'#98c3c0');line([[111,-255],[173,-392]],13,cream);
    box(-151,-136,66,129,ink);box(-258,-40,296,38,ink);box(-254,-346,242,233,red,45);box(-239,-159,276,62,wood,17);
    cloth(-218,-366,181,132,cream,t);vapor(-133,-342,t);bottle(305,0,1.19,teal);
  },

  photoStudio({ rr, ell, ink, wood, gold, cream, box, oval, beam, cloth }, t) {
    for(const x of [-241,34,214])beam([x,0],[34,-237],17);
    box(-124,-417,326,202,wood);cloth(138,-439,144,312,ink,t);oval(-21,-309,87,87,gold);oval(-21,-309,69,69,'#263c49');ell(-47,-337,23,14,cream,-.6);
    for(let i=0;i<4;i++)rr(69+i*16,-408,7,188,0,ink);
  },

  chamberPot({ ell, curve, sin, gold, cream, teal, box, oval, vapor }, t) {
    for(let i=-1;i<=1;i++){
     const x=i*194;box(x-95,-461,182,449,gold);box(x-77,-435,146,399,teal);
     curve([x-43,-98],[x+63,-238],[x,-366],9,cream);
     for(let j=0;j<5;j++)ell(x+27*sin(j),-127-j*49,26,11,gold,j);
    }
    curve([161,-105],[324,-153],[185,-29],21,cream);oval(98,-71,106,79,cream);oval(92,-122,126,31,teal);vapor(97,-118,t);
  },

  craterStretcher({ line, sin, wood, local, box, beam }, t) {
    for(const d of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<2;j++)box(d*318+j*93-96,-i*64-72,99,64,'#968358',21);
    local(-23,-111,1,()=>{
     box(-201,-64,402,128,'#a7976c');for(const d of [-1,1])beam([-344,d*62],[337,d*62],17);
     for(let i=-2;i<=2;i++)line([[i*67,-67],[i*67,61]],8,wood);
    },.32+.11*sin(t*3));
  },

  frostHammer({ glow, sin, wood, gold, local, box, shape, table, bottle }, t) {
    table(0,0,783,98);box(-127,-272,252,149,'#86bfce',21);
    box(-21,-469,42,194,wood);for(let i=0;i<4;i++)box(-31,-452+i*43,62,12,gold);
    for(const d of [-1,1]){
     shape([[d*67,-284],[d*125,-355],[d*143,-227],[d*223,-123],[d*64,-127]],'#95d9ee');
     local(d*294,-119,1,()=>bottle(0,0,1,gold),.11*sin(t*13));
    }
    glow(0,-201,181,'#c7fbff',.49+.32*sin(7*t));
  },

  goldenFleece({ glow, sin, cos, wood, gold, teal, local, box, oval, beam }, t) {
    beam([-286,48],[-237,-488],74,wood);beam([-247,-293],[-26,-435],48);beam([-82,-397],[267,-416],47);
    local(39,-395,1,()=>{
     glow(0,147,281,gold,.51);box(-138,0,276,269,gold,44);
     for(let i=-3;i<=3;i++)for(let j=0;j<6;j++)oval(i*43,23+j*49+11*cos(i),27,33,j%2?'#ffc64a':'#ef992c');
    },.12*sin(t*2));
    for(let i=0;i<7;i++)oval(-43+i*67,12+19*cos(t*3+i),47,26,teal);
  },

  arenaLift({ line, sin, wood, gold, box, beam, wheel, crate }, t) {
    beam([-421,-465],[413,-465],43);const y=-74-111*(1+sin(t*2));
    for(const d of [-1,1]){beam([d*342,0],[d*342,-483]);wheel(d*271,-412,64,sin(t*2)*2);line([[d*322,-407],[d*322,-18]],9,gold);line([[d*206,-398],[d*206,y]],9,gold);}
    box(-257,y,514,45,wood);crate(1,y,293,143);
  },

  siegeSketch({ sin, ink, oval, beam, wheel, table, crate, paper }, t) {
    table(0,0,778,87);paper(-106,-108,416,303,-.09);
    for(const x of [-239,-63])wheel(x,-187,48,0);
    beam([-267,-234],[-11,-234],9,ink);beam([-169,-241],[-87,-347],11,ink);
    crate(213,-114,191,69);for(let i=0;i<9;i++)oval(216,-184-i*(19+7*sin(t*6)),64,13,'#948073');
  },
};
