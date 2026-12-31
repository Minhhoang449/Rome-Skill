export const batch04 = {
  dressingRoom({ line, gold, cream, red, oval, beam, crown, crate, cloth }, t) {
    oval(-121,-257,157,217,gold);oval(-121,-257,137,194,'#88b7ca');line([[-207,-215],[-81,-378]],14,cream);
    beam([189,0],[189,-456]);beam([62,-396],[318,-396]);
    cloth(73,-387,223,323,red,t);cloth(143,-368,68,291,gold,t);
    crate(-103,0,246,96);crown(-129,-99,t);
  },

  scribeBench({ sin, ink, gold, teal, oval, beam, jar, table, paper }, t) {
    table(0,0,571);paper(-46,-170,314,163,-.07);
    beam([-65,-247],[-11+46*sin(t*5),-412],9,ink);oval(173,-201,51,37,teal);jar(361,0,1.14);
    for(let i=0;i<5;i++)oval(-244+i*43,-189,17,17,gold);
  },

  railPlatform({ ink, box, wheel, vapor, crate }, t) {
    box(-452,-338,902,283,'#3a655d');box(-474,-369,946,38,ink);
    for(let i=-2;i<=2;i++){box(i*162-64,-296,128,105,'#8fbbc3');wheel(i*162,-51,45,t*.23);}
    crate(211,0,208,121);crate(269,-121,152,86);vapor(-316,-374,t);
  },

  townCourt({ wood, local, box, scales, lamp, paper }, t) {
    box(-288,-173,578,176,wood);for(let i=-2;i<=2;i++)box(i*111-41,-141,83,118,'#7d3928');
    local(0,-187,.61,()=>scales(t,false));paper(191,-178,146,78);lamp(-207,-176,t,.75);
  },

  delphi({ ink, gold, teal, oval, beam, jar, vapor, temple }, t) {
    temple(0,-17,1.1);for(let j=-1;j<=1;j++)beam([j*124,0],[-j*83,-237],17,gold);
    oval(0,-251,145,47,gold);oval(0,-265,125,24,ink);vapor(0,-265,t);
    jar(-277,0,1.21,teal);jar(276,0,.95);
  },

  smokeHouse({ ell, line, sin, ink, cream, local, oval, shape, beam, vapor, flame }, t) {
    beam([-347,-413],[347,-413]);for(let j=-2;j<=2;j++){
     const x=j*121;line([[x,-401],[x,-316]],6,cream);
     local(x,-316,1,()=>{shape([[0,32],[-32,-12],[32,-12]],'#bd7747');oval(0,96,34,81,'#b37b49');ell(7,144,6,6,ink);},.14*sin(t*3+j));}
    flame(0,-37,.86,t);vapor(9,-128,t);
  },

  bridgeJam({ sin, wood, local, box, oval, wheel, crate }, t) {
    for(let i=-2;i<=2;i++)local(i*212,0,1,()=>{oval(0,-6,108,52,wood);box(-107,-81,214,31,wood);},i*.06*sin(t*3));
    local(0,-81,1,()=>{crate(0,-66,425,161);for(const x of [-129,134])wheel(x,-68,65,0);crate(61,-225,173,113);},.052*sin(t*3));
  },

  waxSeal({ cos, wood, gold, red, box, oval, table, lamp, bottle, paper }, t) {
    table(0,0,787,116);paper(-31,-142,425,206);oval(20,-205,64,31,red);
    const y=-223-143*Math.abs(cos(t*2));box(-51,y-32,144,32,gold);box(-8,y-116,61,94,wood);oval(22,y-123,56,35,wood);
    lamp(279,-136,t);bottle(-291,-139,1.25);
  },

  fireWatch({ ink, red, box, shape, beam, vapor, lamp }, t) {
    for(const d of [-1,1])beam([d*137,0],[d*84,-397],26);
    for(const d of [-1,1])beam([d*127,-37],[-d*96,-287],16);
    box(-164,-365,328,64,red);shape([[-218,-393],[0,-496],[218,-393]],ink);lamp(0,-239,t,.76);
    for(let j=0;j<3;j++)vapor(295+j*87,-102,t+j,'#463745');
  },

  prometheusFire({ sin, gold, oval, beam, flame, drops, box, jar, ink, cream, line }, t) {
    // Broken fluted column and a black-figure vessel beside the first hearth.
    box(217,-45,220,64,cream);
    box(244,-281,163,236,cream);
    for (let x=270;x<404;x+=36) line([[x,-262],[x,-61]],13,'#bc8c65');
    box(222,-311,206,42,cream);
    jar(-328,15,1.42,'#bf592e');
    for (const y of [-138,-77]) box(-386,y,116,13,ink);
    for (const x of [-364,-329,-294]) {
      line([[x,-91],[x,-119],[x+20,-119],[x+20,-99],[x+10,-99]],7,ink);
    }
    for(let j=-2;j<=2;j++)oval(j*87,-18+13*sin(j),62,33,'#625564');
    for(const d of [-1,1])beam([-188,d*28-63],[141,-71-d*43],33);
    beam([-421,-391],[-36,-137],28,'#7c9636');flame(-15,-93,1.52+.5*sin(t*3),t);drops(-27,-271,t,154,gold,164);
  },
};
