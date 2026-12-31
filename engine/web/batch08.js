export const batch08 = {
  nightSoil({ sin, ink, wood, local, box, oval, beam, wheel, vat, lamp }, t) {
    local(0,-85,1,()=>{
     beam([-392,-74],[263,0],24);
     for(const x of [-37,166]){vat(x,-14,.69,t,'#65472e');oval(x,-123,108,21,wood);box(x-26,-163,52,34,ink);}
     wheel(74,0,77,t);
    },sin(t*5)*.04);
    lamp(311,-7,t,.81);
  },

  chimneySweep({ rr, TAU, sin, cos, ink, cream, box, beam, arch, cloth, drops }, t) {
    box(-217,-624,426,606,'#86392f');for(let j=0;j<9;j++)rr(-212,-563+j*55,417,6,0,ink);
    arch(0,0,487,289,'#b45039');
    cloth(-243,-49,493,81,cream,t);
    const y=-216+sin(t*4)*68;
    beam([-297,-51],[0,y],12);for(let i=0;i<15;i++)beam([0,y],[78*cos(i*TAU/15),y+52*sin(i*TAU/15)],9,'#443337');
    drops(0,y,t,-y,ink,169);
  },

  dugout({ oval, beam, crate, lamp, cloth, drops }, t) {
    for(const x of [-235,192])beam([x,0],[x,-442],39);
    for(const y of [-42,-241]){crate(-21,y,457,43);oval(97,y-58,79,21,'#e7c08c');cloth(-221,y-55,219,120,'#677445',t);}
    lamp(291,-12,t,.87);drops(-277,-388,t,389,'#81969e',12);
  },

  wigShop({ wood, cream, red, box, oval, vapor, table, bottle }, t) {
    table(0,0,628);box(-39,-353,78,196,wood);oval(0,-359,105,103,cream);
    for(const d of [-1,1])for(let j=0;j<5;j++){const x=d*(112-j*6),y=-419+j*46;oval(x,y,36,33,cream);oval(x,y,14,13,'#ddbc91');}
    oval(0,-441,98,47,cream);vapor(101,-298,t);bottle(-216,-168,.86,red);oval(236,-191,56,26,cream);
  },

  forgeOfGods({ glow, sin, ink, wood, gold, box, oval, beam, flame, arch, drops, gear }, t) {
    arch(-169,0,289,459,'#7a4134');flame(-174,-49,1.7,t);
    box(117,-138,209,137,ink);oval(193,-153,161,31,gold);
    gear(44,-338,109,t*2);const y=-192-137*Math.abs(sin(t*3));
    beam([41,-342],[210,y-41]);box(135,y-87,149,96,wood);glow(197,-161,187,gold,.75);drops(216,-136,t,125,gold,253);
  },

  ferryLanding({ sin, wood, gold, local, shape, beam, vat }, t) {
    local(0,-61+sin(t*3)*11,1,()=>{
     shape([[-417,-159],[-244,-77],[256,-72],[427,-169],[254,53],[-253,53]],wood);
     for(let j=-2;j<=2;j++)beam([j*94,-58],[j*94+67,72],9,gold);
     for(let j=-1;j<2;j++)vat(j*175,-78,.61,t,gold);
     beam([114,-67],[225,-456],14);
    },sin(t*3)*.05);
  },

  oilLamp({ curve, sin, ink, wood, gold, oval, shape, vapor, flame, table, drops }, t) {
    table(0,0,654,84);oval(27,-162,191,81,'#ba6536');oval(11,-211,126,34,ink);
    curve([-123,-161],[-342,-289],[-142,-91],27,wood);
    shape([[113,-216],[294,-269],[151,-124]],wood);
    flame(251,-253,.64+.34*sin(3*t),t);drops(153,-134,t,39,gold,17);vapor(252,-346,t);
  },

  runestone({ curve, glow, sin, ink, gold, shape }, t) {
    shape([[-194,50],[-226,-284],[-104,-454],[113,-428],[214,-257],[161,51]],'#737384');
    for(let j=0;j<3;j++){const x=j*25-33;curve([x-109,-52],[x+126,-198],[x-53,-343],11,ink);curve([x+73,-39],[x-178,-239],[x+42,-332],7,'#ca8559');}
    glow(126*sin(t*2),-194,127,gold,.54);
  },

  clockTower({ sin, ink, wood, gold, local, oval, shape, beam, gear }, t) {
    for(const d of [-1,1])beam([d*329,0],[d*329,-462],33);
    beam([-404,-454],[404,-454],36);gear(-188,-153,133,t);gear(36,-111,89,-t+.24);
    local(107,-424,1,()=>{shape([[-46,0],[46,0],[81,142],[123,181],[-123,181],[-81,142]],gold);oval(0,183,118,22,wood);oval(0,193,21,21,gold);},sin(t*4)*.23);
    beam([269,-71],[256+sin(t*4)*52,-261],16);oval(256+sin(t*4)*52,-261,31,36,ink);
  },

  blackoutStreet({ rr, sin, ink, gold, box, shape }, t) {
    for(let i=-2;i<=2;i++){
     const x=i*235,h=376+i%2*58;
     box(x-112,-h,224,h,'#39405a');shape([[x-119,-h],[x,-h-74],[x+118,-h]],ink);
     for(let j=0;j<2;j++){
       const y=44-h+j*136;
       box(x-68,y,136,99,gold);
       const w=34+33*sin(2*t+i+j);
       for(const d of [-1,1])rr(x+(d>0?68-w:-68),y,w,99,1,ink);
     }
    }
  },
};
