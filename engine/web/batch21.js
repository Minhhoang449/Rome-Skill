export const batch21 = {
  floodRefuge({ ell, sin, wood, teal, box, beam, vat, arch, sack, bucket, ripple }, t) {
    box(-201,-281,502,332,'#e2a663');arch(122,0,195,223,wood);vat(172,-279,.7,t,teal);sack(56,-279,.82);
    for(const d of [-1,1])beam([-244+53*d,0],[-100+d*53,-345],15);
    for(let i=0;i<8;i++)beam([-291+i*18,-i*43],[-193+i*18,-i*43],12);
    const y=-39+12*sin(t*2);
    for(let j=-2;j<=2;j++)ell(34+j*135,y+33,143,36,'#519daac9');
    ripple(147,y,t);bucket(286,y+59,.81);
  },

  turfHouse({ oval, beam, flame, drops, bucket, leaves, ripple }, t) {
    for(const d of [-1,1]){beam([d*375,-244],[0,-408],37);for(let j=0;j<4;j++)leaves(d*96*j,-437+j*43,.62,t);}
    drops(154,-307,t,204);bucket(154,0,1.13);ripple(154,-124,t,68);
    for(let i=-3;i<=3;i++)oval(-134+i*41,-27,31,22,'#61565b');
    flame(-139,-38,1.19,t);
  },

  stationShelter({ ell, line, sin, cream, teal, box, arch, lamp, cloth, roll }, t) {
    arch(0,0,663,384,'#66626b');for(let d of [-1,1])line([[0,-132],[d*248,0]],12,'#ada79e');
    box(-364,-63,712,73,'#aca693');roll(186,-55,186,cream);cloth(-244,-64,321,82,teal,t);
    lamp(-294,-57,t,.85);for(let j=0;j<26;j++)ell(268*sin(j*71),-354+((t*113+j*94)%281),4,6,'#e4ca9b');
  },

  dustCellar({ ell, sin, local, box, beam, lamp, sack, planks }, t) {
    box(-284,-398,563,397,'#edbc69');
    for(const d of [-1,1])local(272*d,0,1,()=>{planks(d>0?-254:0,-391,254,394,10);beam([d*-28,-353],[d*-230,-37],26);},.03*sin(19*t));
    for(let j=0;j<32;j++){const p=(t+j*.21)%1;ell(226*sin(j)*p,-339+211*p+115*sin(j*5),12,5,'#fff0ad');}
    sack(213,0,1.17);lamp(-241,0,t);
  },

  fireBucket({ sin, local, vapor, flame, arch, drops, bucket, ripple }, t) {
    arch(225,0,284,354,'#a76046');flame(233,-18,2.26,t);vapor(208,-247,t);
    for(let i=0;i<3;i++){
     const x=-302+154*i,y=-62-41*sin(4*t-i);local(x,y,1,()=>bucket(0,0,.94),.34*sin(t*4-i));
     if(i===2)drops(x+62,y-88,t,131);
    }
    ripple(83,7,t);
  },

  shipwreckCove({ line, sin, wood, cream, oval, shape, beam, flame, crate }, t) {
    for(let j=0;j<18;j++)oval(-359+j*43,6+14*sin(j),28,13,'#938578');
    beam([42,0],[109,-354],25);beam([109,-354],[341,0],19);
    shape([[109,-346],[-255+14*sin(t*4),-24],[48,-17]],cream);
    shape([[109,-346],[208,-34],[333,-17]],'#d58956');
    for(let i=0;i<3;i++)line([[105,-332],[-171+i*77,-28]],5,wood);
    crate(-211,-8,138,92);flame(147,-21,.64,t);
  },

  thawingCamp({ ell, line, curve, sin, ink, wood, cream, shape, beam, ripple }, t) {
    shape([[-346,-38],[-88,-385],[87,-354],[289,-33]],'#99835c');
    shape([[-346,-38],[-88,-385],[89,-36]],cream);shape([[-208,-29],[-88,-361],[-3,-34]],ink);
    const x=341+51*sin(t);line([[-87,-383],[x,-74]],8,wood);beam([351,21],[x,-85],24);
    for(let j=0;j<4;j++)ell(-348+j*209,-13,113,22,cream);
    curve([-97,-49],[-284,21],[419,34],43,'#76c7ce');ripple(169,21,t);
  },

  quakeShelf({ line, sin, cos, wood, cream, teal, local, oval, rack }, t) {
    local(9*sin(t*33),0,1,()=>{
     rack(0,0,569,397);
     for(let i=0;i<3;i++)for(let j=-1;j<=1;j++){
     const x=j*162+39*sin(t*6+i),y=-16-i*132;
     oval(x,y-37,61,37,cream);oval(x,y-61,68,16,teal);
     for(let k=0;k<2;k++)line([[x,y-57],[x+63+k*19,y-111]],7,wood);
     }
    },.023*cos(t*23));
    const p=(t*.6)%1;local(261+142*p,-327+353*p*p,1,()=>{oval(0,0,65,38,cream);oval(0,-22,66,15,teal);},p*6);
  },

  gasGong({ ell, line, sin, cos, ink, wood, gold, local, box, oval, beam, frame }, t) {
    frame(0,0,591,432);
    for(let i=-2;i<=2;i++)box(i*154-79,-92,152,85,'#9c804f',34);
    local(0,-427,1,()=>{
     line([[0,0],[0,88]],9,ink);box(-71,72,142,259,gold,19);box(-82,68,164,26,wood);oval(0,329,73,23,ink);
    },.13*sin(t*7));
    const x=143+52*cos(t*7);beam([321,-99],[x,-179],19);oval(x,-179,33,36,wood);
    for(let i=0;i<7;i++)ell(345*sin(i+t*.6),-69+i*13,191,41,'#cddba566');
  },

  frozenMoat({ line, sin, local, beam, castle }, t) {
    castle(-91,-124,.79,'#8a8993');
    local(134,-64,1,()=>{
     for(const d of [-1,1])beam([d*77,-311],[d*77,107],21);
     for(let i=0;i<8;i++)beam([-69,-281+i*51],[69,-281+i*51],13);
    },.94);
    const pts=[[-169,-122]];for(let j=0;j<14;j++){pts.push([-167+29*j,-101+11*j+21*sin(5*j)]);if(j<7+7*sin(t*2))line(pts,7,'#345268');}
  },
};
