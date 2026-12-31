export const batch15 = {
  stageDepot({ sin, ink, red, teal, box, wheel, crate, lamp, planks, roll }, t) {
    planks(-312,-327,624,241,6,'#a74032');box(-348,-368,696,44,ink);
    for(const d of [-1,1]){wheel(d*197,-86,83,0);box(d*194-64,-291,128,97,teal);}
    box(-83,-321,166,218,ink);crate(4+24*sin(4*t),-63,229,142);roll(113,-376,254,red);lamp(-309,-242,t,.72);
  },

  ferryToll({ sin, ink, gold, red, teal, shape, beam, lamp, cloth, bucket, coin, planks, frame }, t) {
    frame(72,0,480,399,red);shape([[-254,-397],[79,-514],[397,-397]],ink);
    cloth(-163,-398,226,103,teal,t);planks(-188,-138,518,136,4);
    for(let i=0;i<6;i++)beam([111+i*22,-151],[94+i*28,-238],12,gold);
    coin(0,-177+21*sin(4*t));bucket(372,0,.87);lamp(301,-287,t,.78);
  },

  repairSail({ line, sin, cream, red, teal, local, box, cloth, sack, frame, roll }, t) {
    frame(0,0,664,439);
    for(let i=-3;i<=3;i++)cloth(i*89-43,-427,91,352,i%2?cream:red,t);
    local(12,-245,1,()=>{
     box(-78,-72,155,163,teal);
     for(let i=0;i<7;i++)for(const d of [-1,1])line([[d*59,i*21-58],[d*81,i*21-48]],5,cream);
    },.1*sin(t*2));
    roll(38,-16,317,cream);sack(317,0,.82);
  },

  customsShed({ ell, wood, gold, red, teal, local, oval, scales, table, crate, sack }, t) {
    table(0,0,586);local(56,-173,.62,()=>scales(1.5*t,false));
    sack(-205,-161,.98,teal);crate(268,0,205,146);
    for(let j=0;j<3;j++){const x=-285+j*85;oval(x,-29,49,29,wood);ell(x,-48,43,16,[red,gold,teal][j]);}
  },

  hostelLoft({ sin, teal, local, beam, crate, lamp, sack, planks, frame, roll }, t) {
    frame(0,0,667,281);planks(-364,-305,731,64,3);sack(178,-306,.79);
    roll(-84,-313,247,teal);lamp(278,-309,t);
    local(-214,-328,1,()=>{
     for(const d of [-1,1])beam([d*61,0],[d*61,317],16);
     for(let i=0;i<6;i++)beam([-64,i*54],[65,i*54],11);
    },-.21-.19*sin(2*t));crate(177,0,245,123);
  },

  courierStable({ ell, sin, ink, wood, red, local, box, oval, shape, beam, cloth, paper, bucket, frame }, t) {
    frame(13,0,634,422);cloth(-274,-409,234,97,red,t);
    oval(111,-182,182,87,'#935435');for(const x of [-12,196])beam([x,-162],[x,0],24,wood);
    local(-39,-189,1,()=>{beam([0,0],[-31,-146],51,wood);oval(-79,-158,84,43,wood);ell(-79,-166,8,8,ink);shape([[-52,-181],[-29,-252],[-10,-181]],wood);},.13*sin(t*3));
    cloth(58,-264,113,133,red,t);box(87,-211,114,87,wood);paper(157,-177,61,39);bucket(-284,0,.92);
  },

  aeolusBag({ curve, sin, ink, cream, red, beam, cloth, sack, planks }, t) {
    planks(-458,-44,916,89,3);beam([-271,0],[-271,-539],35);
    const k=sin(t*3);cloth(-269,-505,365,206,cream,t*3);sack(65,-49,1.43,red);
    for(let j=0;j<4;j++)curve([61,-286],[211,-274+k*94],[437,-447+j*49],9,cream);
    curve([-263,-425],[-182,-74+k*112],[398,-99],8,ink);
  },

  sandBurial({ ell, line, rgba, sin, gold, cream, red, beam, vat, cloth }, t) {
    beam([254,0],[254,-293],35);cloth(254,-284,151,78,red,t);
    vat(-218,18,.93,t,gold);
    for(let j=0;j<8;j++)ell(j*89-366,31+j*14+(j%2)*33,22,11,'#946331',.2);
    for(let j=0;j<3;j++)ell(-274+j*382+79*sin(t+j),108+34*j-62*sin(t),328,68,'#dfa353');
    for(let j=0;j<13;j++)line([[-449+j*61,-134+j*13],[127+j*37,-134+j*13]],3,rgba(cream,.34));
  },

  railSwitch({ glow, sin, ink, wood, cream, red, box, beam }, t) {
    for(let j=0;j<8;j++)beam([-424+j*112,-142],[-388+j*112,138],33,wood);
    for(const y of [-93,94])beam([-615,y],[637,y],19,ink);
    const a=sin(t*3);beam([-391,89],[274,-49+42*a],17,'#a1a6a6');box(-189,-303,52,138,ink);
    beam([-163,-271],[-165+a*146,-419],18,red);glow(377*a,-161,301,cream,.74);
  },

  luggageLift({ line, sin, ink, wood, gold, cream, red, box, wheel, crate, cloth, frame }, t) {
    frame(0,32,645,469);wheel(0,-435,68,sin(t));const y=-94+36*Math.abs(sin(t*3));
    for(const d of [-1,1])line([[d*61,-427],[d*172,y-142]],10,ink);
    crate(0,y,412,157,red);cloth(-97,y-154,109,208,cream,t);box(-32,y-124,70,57,gold);
    for(const d of [-1,1])box(d*319-97,-57,197,94,wood);
  },
};
