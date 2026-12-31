export const batch01 = {
  waterCourt({ curve, ink, gold, red, teal, box, oval, jar, arch, drops }, t) {
    arch(0,0,346,396,'#d6b17f',teal);
    oval(0,-245,59,56,gold);oval(0,-232,18,18,ink);
    box(-256,-89,512,91,'#c89569');oval(0,-88,254,38,teal);
    curve([0,-230],[51,-184],[15,-87],17,'#9ee6eb');
    drops(19,-124,t,48);jar(-328,0,1.25);jar(315,0,.85,red);
  },

  tollGate({ sin, ink, wood, gold, cream, red, local, box, oval, wheel, crate, lamp }, t) {
    crate(165,0,201,162);box(160,-418,31,419,wood);
    local(177,-218,1,()=>{box(-599,-22,683,42,cream);for(let i=0;i<9;i++)box(-580+i*74,-19,31,37,red);},.36+.31*sin(t*2));
    oval(175,-218,24,24,ink);lamp(176,-417,t,.72);wheel(337,-78,73,0);
    for(let i=0;i<6;i++)oval(71+i*34,-18-65*Math.abs(sin(t*3+i)),14,9,gold);
  },

  agora({ cream, teal, local, oval, beam, jar, scales, table, cloth }, t) {
    table(0,0,611);for(const x of [-279,279])beam([x,-141],[x,-414]);
    for(let j=0;j<9;j++){const x=j*75-337;cloth(x,-431,73,109,j%2?teal:cream,t);oval(x+37,-325,35,16,j%2?teal:cream);}
    for(let i=0;i<29;i++) oval(79+i%10*21,-172-19*Math.floor(i/10),10,9,i%2?'#829132':'#536339');
    local(-132,-165,.43,()=>scales(t,false));jar(362,0,1.09);
  },

  grainStore({ rr, ink, wood, gold, box, oval, beam, vat, crate, drops }, t) {
    box(-186,-440,357,328,'#c98940',78);oval(-10,-419,126,28,gold);
    for(let i=0;i<6;i++)rr(-153,-357+i*35,295,6,2,wood);
    for(const x of [-302,-212]) beam([x,0],[x+66,-415],17);
    for(let i=0;i<8;i++)beam([-300+i*8,-24-i*49],[-210+i*8,-24-i*49],11);
    box(8,-194,156,41,ink);drops(85,-160,t,114,gold,103);vat(91,0,.48,t,gold);crate(272,0);
  },

  palaceKitchen({ ell, sin, ink, gold, local, oval, beam, jar, vat, vapor, flame, arch }, t) {
    arch(0,0,526,459,'#b75938');flame(0,-36,1.25,t);
    beam([-338,-228],[338,-228],15,ink);
    local(0,-228,1,()=>{oval(0,0,121,63,'#c37032');for(let i=-2;i<=2;i++)ell(i*38,-12+sin(t*4)*27,8,20,gold,.5);});
    vat(287,0,.78,t,'#935431');vapor(287,-125,t);jar(-329,0,.93);
  },

  fieldKitchen({ ell, sin, ink, box, oval, beam, wheel, vapor, crate }, t) {
    box(-253,-229,515,152,'#556340');box(-230,-422,53,211,ink);
    vapor(-207,-421,t);for(const x of [-168,168])wheel(x,-76,70,0);
    oval(66,-234,165,39,ink);ell(66,-235,150,26,'#df983b');vapor(52,-245,t);
    beam([83,-239],[117+45*sin(t*2),-388],13);crate(353,0,146,109);
  },

  streetDrain({ line, ink, box, bottle, paper }, t) {
    box(-521,-156,1042,229,'#5f6672');for(let j=-4;j<=4;j++)box(j*111-53,-154,105,214,'#83848a');
    box(-241,-124,482,165,ink);for(let i=-5;i<=5;i++)box(i*42-8,-124,16,163,'#435362');
    for(let i=0;i<12;i++){const p=(t*.5+i/12)%1;line([[-608+p*495,i*17-155],[-542+p*495,i*17-155]],7,'#9bdae0');}
    paper(22,-14,142,84,.32);bottle(236,-48,.83);
  },

  wagonAxle({ sin, local, beam, wheel, crate }, t) {
    local(-143,-137,1,()=>{crate(0,0,444,143);crate(54,-143,226,135);beam([-299,0],[311,0]);},.29);
    wheel(-269,-96,91,0);wheel(208+140*sin(t),-95,91,1.5*sin(t));crate(52,0,121,94);
  },

  harborCrane({ line, sin, ink, wood, gold, box, beam, wheel, jar, crate }, t) {
    box(-227,-437,49,445,wood);beam([-207,-196],[51,-437]);beam([-283,-431],[281,-431],31);wheel(200,-412,41,sin(t));
    const y=-163+62*sin(t*2);line([[201,-408],[201,y-98]],8,ink);
    for(let j=0;j<3;j++)jar(129+j*71,y+127,1,wood);
    for(let j=-2;j<=2;j++)line([[201,y-103],[201+j*68,y+130],[201-j*68,y+130]],6,gold);
    crate(-121,0,182,133);
  },

  millGears({ rr, ink, wood, box, beam, vapor, drops, gear }, t) {
    box(-389,-394,482,389,wood);for(let i=0;i<9;i++)rr(-377,-356+i*37,451,6,0,ink);
    gear(-97,-203,173,t*.61);gear(167,-156,101,-t*.61+.22);
    beam([264,-29],[468,-29],47);drops(-303,-273,t,321,'#8fdedf',90);vapor(200,-48,t);
  },
};
