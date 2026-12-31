export const batch05 = {
  laundry({ sin, cream, teal, box, beam, wheel, vat, vapor, table, cloth }, t) {
    vat(-187,0,1.12,t,'#71c4cc');vapor(-165,-143,t);
    table(179,0,353,134);for(const x of [57,301])beam([x,-147],[x,-354]);
    for(const y of [-219,-311]){box(35,y-41,291,81,cream,28);wheel(312,y,42,t*3*(y===-219?-1:1));}
    cloth(94,-261,151,206+35*sin(t*4),teal,t);
  },

  latrine({ ell, sin, ink, cream, teal, box, oval, jar, arch }, t) {
    for(let i=-2;i<=2;i++){
     const x=i*142;box(x-70,-163,140,163,'#b69970');arch(x,-3,73,109,'#d8c2a2');
     box(x-73,-185,146,30,cream);oval(x,-188,44,13,ink);
    }
    box(-371,-7,742,48,teal);for(let i=0;i<8;i++)ell(i*88-314+22*sin(t*3+i),17,31,3,cream);jar(347,0,.73);
  },

  gymnasium({ curve, ink, gold, cream, red, teal, box, oval, jar, cloth }, t) {
    for(const x of [-271,281]){box(x-51,-412,102,414,cream);box(x-76,-421,152,37,gold);box(x-79,-45,158,42,gold);}
    cloth(-211,-425,421,113,red,t);
    for(const x of [-96,103]){oval(x,-49,88,57,'#727583');curve([x-51,-71],[x,-196],[x+51,-71],23,ink);}
    jar(372,-6,.87,teal);
  },

  quarry({ sin, ink, wood, cream, local, box, beam, drops }, t) {
    for(let j=0;j<3;j++)for(let k=0;k<3-j;k++)box(-328+k*215,-118-j*121,211,116,'#ddb77a');
    for(let j=0;j<4;j++)beam([25+j*45,-204],[17+j*45,-111],12,wood);
    local(208,-211,1,()=>{beam([-82,0],[139,0]);box(-104,-37,64,77,ink);},sin(t*5)*.42);
    drops(113,-191,t,156,cream,175);
  },

  blackoutCellar({ line, sin, ink, teal, local, beam, crate, lamp, cloth, drops }, t) {
    beam([-251,0],[-251,-429],48);beam([214,0],[214,-429],48);beam([-365,-423],[352,-423],51);
    crate(-96,0,244,145);crate(175,0,232,110);cloth(83,-107,151,99,teal,t);
    local(0,-398,1,()=>{line([[0,0],[0,115]],6,ink);lamp(0,223,t,.78);},sin(t*5)*.17);drops(187,-382,t,231,'#d3c098');
  },

  apothecary({ sin, ink, gold, cream, red, teal, oval, beam, jar, table, bottle, rack }, t) {
    rack(0,0,532,469);for(let i=0;i<7;i++)bottle(-212+i*69,-327,.72+i%2*.17,[red,teal,gold][i%3]);
    table(0,0,681,146);oval(-19,-197,122,61,'#b4aa92');oval(-19,-235,114,24,ink);beam([-25,-235],[65+43*sin(t*5),-356],33,cream);
    jar(-201,-168,.68);bottle(215,-169,.91);
  },

  telegraphKey({ curve, sin, ink, gold, cream, box, oval, beam, wheel, table, cloth }, t) {
    table(0,0,737,142);box(-222,-216,447,51,'#975226');box(-179,-317,92,101,gold);
    wheel(-301,-299,112,t*2);cloth(-345,-209,83,199,cream,t);
    beam([-169,-313],[147,-301+24*sin(t*15)],17,ink);box(85,-259,127,47,gold);oval(175,-302+24*sin(t*15),61,21,ink);
    curve([27,-229],[222,-51],[401,-236],7,ink);
  },

  perfumeBench({ line, wood, gold, cream, red, teal, box, oval, flame, table, bottle, drops }, t) {
    table(0,0,724,129);flame(-186,-154,.71,t);
    oval(-179,-302,105,109,'#d98b41');box(-217,-461,76,71,gold);
    line([[-178,-454],[32,-453],[185,-342],[185,-289]],19,wood);
    drops(186,-288,t,91,cream,10);bottle(185,-151,.76,teal);bottle(304,-151,1.18,red);
  },

  pandoraJar({ glow, sin, ink, gold, red, local, box, oval, jar, vapor }, t) {
    jar(0,0,2.15,red);
    const a=.43+.38*sin(t*3);
    local(-66,-369,1,()=>{box(-17,-23,173,29,gold);oval(69,-46,26,24,gold);},-a);
    vapor(80,-361,t,ink);glow(16,-356,203,gold,a);
  },

  messageWire({ ell, curve, sin, cos, ink, wood, teal, oval, beam }, t) {
    ell(0,15,394,58,'#537781');
    for(const d of [-1,1]){
     beam([d*392,0],[d*346,-416],44,wood);beam([d*434,-345],[d*254,-345],23,wood);
     curve([d*284,-345],[d*215,-94],[d*(71+sin(t*3)*35),-119+cos(t*4)*32],11,ink);
     oval(d*287,-356,18,24,teal);
    }
    for(let i=0;i<6;i++)ell(i*84-241,12+sin(t*5+i)*14,27,4,'#9cc9c5');
  },
};
