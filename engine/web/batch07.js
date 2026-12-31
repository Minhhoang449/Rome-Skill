export const batch07 = {
  jail({ ell, sin, ink, wood, gold, local, box, oval, beam, arch }, t) {
    arch(0,0,584,459,'#66504a');for(let j=-3;j<=3;j++)beam([j*62,0],[j*62,-359],14,'#808389');
    box(66,-234,103,122,wood);oval(119,-183,14,18,ink);
    local(117,-156,1,()=>{for(let i=-1;i<=1;i++)beam([0,0],[i*43,107],11,gold);oval(0,0,29,29,gold);ell(0,0,17,17,ink);},sin(t*3)*.48);
  },

  petitionLine({ curve, sin, gold, red, box, oval, beam, arch, paper }, t) {
    arch(16,0,379,492,gold,'#732533');beam([16,0],[16,-424],9,gold);
    for(const d of [-1,1]){oval(17+d*32,-192,14,14,gold);box(265*d,-189,23,191,gold);oval(265*d+11,-187,20,20,gold);}
    curve([-259,-181],[0,-22+7*sin(t*3)],[275,-182],17,red);
    for(let i=0;i<6;i++)paper(289+i*3,-14-i*14,158,49,-.18);
  },

  bankDesk({ ink, gold, local, oval, scales, table, bottle, paper }, t) {
    table(0,0,686);local(0,-177,.59,()=>scales(t,false));
    for(let i=0;i<6;i++)for(let j=0;j<=i;j++)oval(61+i*41,-171-j*14,23,8,gold);
    paper(-207,-171,174,87,.11);bottle(-291,-169,.74,ink);
  },

  factoryFloor({ line, sin, cream, red, teal, box, wheel, cloth, gear, rack }, t) {
    rack(0,0,598,391);for(let i=-3;i<=3;i++){
     box(i*75-24,-249,48,97,i%2?cream:red);
     line([[i*75,-246],[i*69+7*sin(t*7),-375]],4,cream);
    }
    gear(-241,-74,63,t*3);gear(-113,-73,63,-t*3+.22);
    wheel(162,-94,81,t*2);cloth(52,-214,97,187,teal,t);
  },

  barracks({ wood, gold, cream, red, box, oval, shape, beam, table, cloth }, t) {
    for(const d of [-1,1]){
     table(d*166,0,309,106);box(d*166-147,-184,294,54,cream,17);cloth(d*166-63,-182,142,156,red,t);
     beam([d*263,-46],[d*271,-429],13);shape([[d*271-19,-423],[d*271,-497],[d*271+19,-423]],cream);
    }
    oval(0,-119,91,124,red);oval(0,-118,34,32,gold);for(let i=0;i<2;i++)oval(-264+i*47,-24,21,41,wood);
  },

  cyclopsCave({ gold, cream, box, oval, jar, flame, arch }, t) {
    arch(-32,0,487,502,'#756252');oval(-99,-175,201,179,'#51434c');
    for(let j=0;j<3;j++){box(-251,-73-j*59,248,69,gold,24);oval(-126,-82-j*59,119,21,'#ffdf89');}
    jar(171,0,1.75,cream);flame(325,-26,.74,t);
  },

  decoyTank({ g, curve, cos, ink, local, box, oval, beam }, t) {
    const p=1-.62*(.5-.5*cos(t*2));
    local(0,0,1,()=>{
     g.scale(1,p);box(-329,-147,657,142,ink,64);
     for(let j=-3;j<=3;j++)oval(j*81,-73,38,41,'#6f7643');
     box(-313,-237,631,116,'#677343',42);beam([18,-293],[441,-318],32,'#596139');box(-166,-364,299,146,'#737c43',55);
     for(let i=0;i<5;i++)curve([-211+i*87,-219],[-184+i*87,-176],[-211+i*87,-138],5,'#454936');
    });curve([-301,-31],[-420,-16],[-452,-143],11,ink);
  },

  ravenPost({ ell, cos, ink, wood, gold, cream, local, box, oval, shape }, t) {
    box(-63,-241,126,406,wood);for(let j=0;j<4;j++)box(-81,-157+j*23,162,18,cream);
    for(const d of [-1,1])local(0,-322,1,()=>{for(let j=0;j<5;j++)oval(d*(180-j*12),j*22,174-j*17,21,ink);},d*(-.63+.53*cos(t*4)));
    oval(0,-343,73,108,'#222238');oval(20,-442,61,55,ink);shape([[65,-466],[151,-438],[69,-424]],'#776558');ell(41,-455,9,9,gold);
  },

  frozenRoad({ ell, line, ink, cream, red, beam, wheel, cloth }, t) {
    for(const d of [-1,1]){line([[d*84,-103],[d*462,341]],21,'#708b9b');for(let j=0;j<10;j++)ell(d*(108+j*32),-79+j*38,27,7,cream);}
    beam([-308,89],[-362,-401],43,ink);beam([-341,-214],[-143,-352],19,ink);
    cloth(-214,-323,99,286,red,t);wheel(245,-17,105,.13);
  },

  waterClock({ wood, gold, teal, box, beam, vat, lamp, drops }, t) {
    for(let j=0;j<3;j++){
     const x=j*224-219,h=309-j*125;
     box(x-83,-h,166,h,wood);vat(x,-h,.54,t,teal);
     if(j<2){beam([x+71,-h-52],[x+180,-h-52],15,gold);drops(x+179,-h-52,t,99,'#82ddf0',12);}
    }
    lamp(416,-4,t);
  },
};
