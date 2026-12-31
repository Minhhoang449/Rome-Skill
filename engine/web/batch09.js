export const batch09 = {
  courierDesk({ ell, sin, ink, wood, gold, cream, box, oval, beam, table, lamp, paper }, t) {
    table(0,0,655);paper(-16,-163,314,164,.12);lamp(241,-163,t);
    box(-272,-291,162,127,'#834128',17);box(-276,-309,173,63,wood,12);oval(-186,-247,14,14,gold);
    beam([38,-178],[105+21*sin(t*5),-374],9,ink);ell(114,-359,18,58,cream,.44);
  },

  shipyard({ line, ink, wood, shape, beam, vat, crate }, t) {
    for(let x=-301;x<=302;x+=151)beam([x,0],[x*.76,-233],28);
    shape([[-426,-421],[432,-422],[276,-149],[-193,-136]],wood);
    for(let i=0;i<5;i++)line([[-374+i*38,-374+48*i],[392-i*23,-374+48*i]],7,ink);
    for(let j=-2;j<=2;j++)beam([j*151,-407],[j*94,-176],11,'#804225');
    crate(233,-13);vat(-263,0,.57,t,ink);
  },

  claimOffice({ sin, gold, local, box, oval, scales, table, drops, paper }, t) {
    table(0,0,638);local(-81,-167,.59,()=>scales(t,false));
    local(221,-321,.81,()=>{box(-73,-122,152,119,'#b48950',26);box(-42,-11,84,39,gold);},sin(t)*.27);
    drops(222,-301,t,122,gold,83);oval(224,-171,74,19,gold);paper(-263,-168,122,87);
  },

  bathHouse({ wood, cream, teal, box, vat, vapor, lamp, cloth, rack }, t) {
    rack(121,-15,351,414,teal);
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(-32+j*168,-418+136*i,148,91,wood);
    vat(-163,0,.95,t,teal);vapor(-184,-131,t);
    cloth(104,-262,127,226,cream,t);lamp(344,-14,t,.66);
  },

  feastHall({ gold, cream, red, oval, shape, flame, table }, t) {
    for(let i=-2;i<=2;i++){const x=i*143;oval(x,-352,71,71,gold);oval(x,-352,52,52,red);oval(x,-352,19,19,gold);}
    table(0,0,698,146);for(let x=-257;x<325;x+=127){shape([[x-36,-262],[x+48,-269],[x+41,-214],[x-13,-171]],cream);oval(x+5,-263,45,11,gold);}
    flame(0,-53,.62,t);
  },

  sirenRocks({ line, sin, wood, gold, cream, local, shape, beam, cloth }, t) {
    for(const x of [-467,392])shape([[x-113,63],[x,-312],[x+95,-173],[x+147,77]],'#524258');
    local(0,18,1,()=>{
     beam([-71,0],[32,-528],38);beam([-288,-383],[297,-383],18);
     cloth(32,-377,221,173,cream,t);
     for(let j=0;j<6;j++)line([[-97+j*3,-94-j*22],[2+j*3,-81-j*22]],11,gold);
     shape([[-339,-54],[314,-42],[213,42],[-173,19]],wood);
    },sin(t*2)*.07);
  },

  noMansLand({ curve, glow, sin, ink, wood, gold, cream, oval, beam, drops }, t) {
    for(let i=-2;i<=2;i++){oval(i*218,-41+sin(i)*58,165,46,'#5d6567');beam([i*218,0],[i*218+58,-229],13,wood);}
    for(let j=0;j<3;j++)for(let i=-2;i<=1;i++)curve([i*218+49,-191+j*47],[i*218+108,-119+j*47],[i*218+267,-191+j*47],5,ink);
    glow(260*sin(t),-368,326,cream,.67);drops(251*sin(t),-386,t,81,gold,52);
  },

  sunBoat({ glow, sin, gold, teal, local, box, oval, shape }, t) {
    for(const x of [-387,397]){box(x-56,-417,112,484,teal);for(let j=0;j<4;j++)box(x-72,-416+j*91,144,17,gold);}
    local(0,-22+sin(t*2)*14,1,()=>{
     glow(0,-227,325,gold,.8);oval(0,-227,127,127,'#ffa32b');oval(0,-227,96,96,gold);
     shape([[-341,-216],[-198,-62],[202,-62],[341,-216],[261,-24],[113,33],[-126,33],[-291,-45]],gold);
     for(let i=-3;i<=3;i++)oval(i*56,-21,16,16,teal);
    });
  },

  fountainPump({ curve, sin, gold, cream, teal, box, oval, gear }, t) {
    oval(0,-14,411,89,cream);oval(0,-34,391,64,teal);
    box(-48,-269,96,221,cream);oval(0,-261,195,39,cream);oval(0,-278,183,19,teal);oval(0,-342,61,61,gold);
    for(let i=-3;i<=3;i++)curve([0,-367],[i*74,-447-95*sin(t*3)],[i*119,-41],8,'#92e5ef');
    gear(-351,-89,89,t);
  },

  iceDelivery({ ell, sin, cream, local, box, beam, wheel, crate }, t) {
    crate(-183,-79,449,189);
    for(const x of [-361,-61])wheel(x,-71,67,0);
    const p=.5+.5*sin(t*2);local(74+231*p,-236+208*p,1,()=>{
     box(-98,-104,196,118,'#80d6e1',13);for(const x of [-63,9])beam([x,-13],[x+66,-84],9,cream);
    },p*.34);
    ell(221,29,131+p*117,24,'#6ca7b1');
  },
};
