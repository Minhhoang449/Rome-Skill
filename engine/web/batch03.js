export const batch03 = {
  forge({ glow, cos, ink, gold, local, box, shape, beam, flame, crate, arch }, t) {
    arch(151,0,332,398,'#a6533a');flame(142,-47,1.37,t);
    crate(-145,0,229,131);shape([[-307,-243],[-35,-243],[43,-210],[-81,-182],[-86,-135],[-241,-135],[-235,-183]],'#556472');
    local(-331,-286,1,()=>{beam([0,0],[174,0],19);box(132,-51,81,97,ink);},-.38+.36*cos(t*6));
    glow(-141,-251,95,gold,.46+.41*cos(t*6));
  },

  insula({ ink, wood, box, oval, beam, jar, flame }, t) {
    for(let i=0;i<7;i++)box(3+i*49,-59-i*56,63,54,wood);
    beam([-11,-174],[333,-515],14);for(let i=0;i<7;i++)beam([25+i*49,-180-i*50],[25+i*49,-45-i*56],9);
    box(-336,-69,288,66,wood);oval(-188,-70,135,30,ink);flame(-197,-77,.83,t);jar(-9,0,.81);
  },

  shrine({ ell, ink, cream, teal, box, oval, jar, flame, temple }, t) {
    temple(0,-22,1.05);box(-147,-152,294,151,'#db9061');box(-171,-184,342,41,cream);
    oval(0,-182,98,16,ink);flame(0,-192,1,t);
    for(const d of [-1,1]){jar(d*238,0,1.01,teal);for(let j=-2;j<=2;j++)ell(d*238+j*13,-205,11,42,'#688431',j*.33);}
  },

  aidTent({ cream, box, oval, table, crate, lamp, cloth, bottle }, t) {
    table(0,0,641,122);cloth(-308,-144,586,107,cream,t);
    for(let j=0;j<4;j++){box(-145+j*62,-222,60,74,'#f3d59b',14);oval(-115+j*62,-212,26,11,cream);}
    lamp(213,-144,t);bottle(-220,-147);crate(358,0,136,98);
  },

  waterStop({ ink, wood, teal, box, oval, beam, wheel, vat, drops }, t) {
    box(-293,-184,583,182,wood);oval(0,-181,293,46,teal);
    for(let i=-2;i<=2;i++)box(i*114-7,-127,14,112,ink);
    beam([-218,-204],[-218,-416]);beam([-218,-390],[-64,-390]);drops(-65,-388,t,205);
    wheel(335,-89,82,0);vat(-367,0,.62,t,teal);
  },

  fishAuction({ ell, sin, ink, teal, oval, shape, beam, vat, table, lamp }, t) {
    table();for(let j=-1;j<=1;j++){const x=j*163;oval(x,-194,64,27,teal);ell(x+37,-201,7,7,ink);shape([[x-48,-193],[x-91,-226+7*sin(6*t+j)],[x-91,-163]],'#718fa1');}
    beam([237,-163],[237,-451]);lamp(237,-372,t,.72);vat(367,0,.6,t,teal);
  },

  pumpHandle({ sin, ink, gold, teal, box, oval, beam, vat, drops }, t) {
    box(-117,-372,124,363,teal);box(-155,-411,202,49,teal);
    beam([-49,-311],[153,-311],54,teal);drops(151,-308,t,192,'#69a3b2');
    beam([-73,-388],[-367,-301+89*sin(t*4)],21,ink);oval(-76,-391,18,18,gold);
    vat(161,0,.81,t,teal);
  },

  sewerMouth({ ell, sin, ink, shape, beam, arch }, t) {
    arch(0,0,593,438,'#c49466');for(let i=-4;i<=4;i++)beam([i*49,-214],[i*49,-8],14,ink);
    shape([[-177,-28],[182,-28],[485,156],[-256,156]],'#687c48');
    for(let i=0;i<16;i++)ell(i*31-160,14+47*sin(i+t*4),55,11,'#a4bd84');
  },

  styxFerry({ sin, gold, local, oval, shape, beam, lamp }, t) {
    local(0,-38+14*sin(t*2),1,()=>{
     shape([[-414,-205],[-274,-103],[305,-112],[411,-221],[289,6],[-254,6]],'#543144');
     beam([-94,-212],[295,82+52*sin(t*2)],14);
     lamp(-289,-115,t,.74);oval(27,-128,41,36,gold);oval(27,-128,21,18,'#b87636');
    },.05*sin(t));
  },

  supplyDrop({ line, sin, ink, cream, local, oval, beam, crate, cloth }, t) {
    beam([202,0],[213,-464],41);beam([212,-318],[-96,-367],27);
    for(let j=-2;j<=2;j++)oval(135+j*91,-419+sin(j*3)*45,112,69,'#58623d');
    local(-121,-353,1,()=>{cloth(-175,-83,310,86,cream,t);for(const d of [-1,1])line([[d*152,0],[d*83,199]],6,ink);crate(0,298,196,113);},.19*sin(t*3));
  },
};
