export const batch13 = {
  reedWorkshop({ line, cos, wood, cream, teal, box, beam, vat, table }, t) {
    table(0,0,624);for(let i=-3;i<=3;i++)box(i*47-22,-295,46,129,'#edc375');
    for(let j=0;j<4;j++)beam([-163,-279+j*28],[171,-279+j*28],9,cream);
    beam([-211,-332+24*cos(t*6)],[209,-332+24*cos(t*6)],32);
    for(let i=-3;i<=3;i++)line([[310,0],[310+i*27,-344+i*12]],8,teal);vat(314,0,.65,t,wood);
  },

  olivePress({ sin, wood, gold, teal, box, oval, beam, jar, crate, drops }, t) {
    crate(-89,0,379,164);oval(-83,-189,177,42,'#677f2e');box(-285,-401,37,402,wood);
    beam([-274,-321],[290,-256+61*sin(t*2)],44,wood);box(-196,-268+34*sin(t*2),265,54,wood);
    beam([28,-98],[179,-98],16);drops(169,-96,t,71,gold,14);
    oval(176,-22,82,26,teal);jar(311,0,1.14);
  },

  fishSauce({ ell, sin, ink, wood, teal, local, box, oval, jar, vapor, crate }, t) {
    for(const x of [-213,0,217]){jar(x,0,1.49,x===0?teal:wood);oval(x,-239,56,13,ink);}
    local(0,-279+sin(t*3)*32,1,()=>box(-67,-22,139,26,wood),.21*sin(t*3));
    vapor(4,-289,t,'#adc369');crate(312,0,172,77);
    for(let i=0;i<3;i++){oval(267+i*42,-104,37,14,'#8e9aab');ell(255+i*42,-105,4,4,ink);}
  },

  listeningPost({ curve, sin, ink, local, oval, shape, beam, crate, lamp }, t) {
    for(const d of [-1,1])beam([d*198,0],[21,-214],18);
    local(21,-215,1,()=>{
     beam([0,0],[0,-131],24,ink);
     for(const d of [-1,1]){shape([[0,-146],[d*228,-246],[d*228,-59],[0,-112]],'#717e56');oval(d*229,-151,43,101,ink);}
    },.17*sin(t*2));
    curve([-18,-314],[-313,-212],[-159,-79],8,ink);crate(-196,0,154,113);lamp(266,0,t,.61);
  },

  parachuteLoft({ line, sin, ink, wood, cream, box, beam, table, crate, cloth }, t) {
    table(0,0,719);box(-336,-457,31,457,wood);beam([-337,-441],[331,-441],24);
    for(let i=-3;i<=3;i++){const x=i*85;cloth(x-42,-423,85,139+i*i*7,i%2?cream:'#aab390',t);line([[x,-316+i*i*7],[71+sin(t*3)*15,-175]],4,ink);}
    box(-14,-196,178,39,'#575c48');crate(264,0,204,84);
  },

  sandalShop({ line, sin, gold, red, teal, local, oval, rack }, t) {
    rack(0,0,553,432,red);
    for(let j=0;j<3;j++)for(let k=-2;k<=2;k++){
     const x=101*k,y=-88-j*139;
     local(x,y,1,()=>{oval(0,0,35,k===1?42:54,gold);line([[-26,13],[0,-28],[27,13]],7,j%2?red:teal);},j===2&&k===-2?.22*sin(t*4):.13);
    }
  },

  oracleSmoke({ ell, curve, sin, ink, gold, oval, beam, vapor, flame }, t) {
    for(let i=-1;i<=1;i++)beam([i*139,6],[-i*81,-144],14,gold);
    oval(0,-143,182,51,gold);oval(0,-167,158,26,ink);
    flame(0,-179,.77,t);vapor(0,-222,t);
    for(const d of [-1,1]){
     const y=-406+sin(t*4)*42;
     curve([0,-337],[d*72,y-36],[d*249,y],32,'#eee7cc');
     for(let i=1;i<=4;i++)ell(d*i*43,y+31,53,13,'#eee7cc',-d*.32);
    }
  },

  frozenKeel({ line, sin, ink, wood, gold, cream, red, oval, shape, beam, cloth }, t) {
    shape([[-481,-269],[-294,-159],[277,-159],[471,-288],[281,-12],[-309,-12]],wood);
    for(let j=-3;j<=3;j++){oval(j*78,-128,39,39,j%2?red:gold);oval(j*78,-128,12,12,ink);}
    beam([0,-182],[0,-484],21,wood);cloth(-121,-469,243,213,cream,t);
    for(const d of [-1,1])line([[0,-12],[d*83,16],[d*49,68],[d*281,117],[d*395,203]],7+sin(t*4)*3,'#305368');
  },

  abandonedDrum({ line, sin, wood, gold, cream, red, local, box, oval, beam }, t) {
    const a=sin(t*2);local(184*a,-88,1,()=>{
     box(-126,-114,363,223,red);oval(228,-4,82,116,cream);oval(-137,-6,121,123,cream);
     for(let j=-1;j<=1;j++)line([[j*97-65,-104],[j*97,-4+sin(t*7)*16],[j*97+53,104]],11,gold);
     local(-141,-5,1,()=>{beam([-65,-63],[69,71],11,wood);beam([67,-64],[-72,57],11,wood);},a*1.55);
    },-.16);
  },

  candleGallery({ rr, line, gold, cream, box, vapor, flame, arch }, t) {
    for(let i=-2;i<=2;i++){
     const x=i*219;arch(x,0,211,486,gold,'#7e8f9b');line([[x-59,-217],[x+57,-362]],12,cream);
     box(x-38,-63,76,53,gold);box(x-18,-213,36,171,cream);for(let j=-1;j<2;j++)rr(x+j*13-4,-216,9,41+16*j,4,'#fcc776');
     const s=Math.max(0,Math.min(1,2.2-t+i*.39));if(s>0)flame(x,-218,.69*s,t+i);else vapor(x,-228,t+i);
    }
  },
};
