export const batch19 = {
  tastingRoom({ sin, gold, oval, beam, vapor, table, cloth, bottle, tray }, t) {
    table(0,0,750);cloth(-348,-163,696,124,'#893656',t);
    for(const d of [-1,1]){tray(172*d,-169,1.22);vapor(d*172,-302,t+d);}
    bottle(0,-169,.79);beam([-82,-177],[54,-196+11*sin(t*4)],8,gold);oval(-87,-175,32,11,gold);
  },

  bellowsPit({ ell, line, sin, cos, ink, wood, shape, beam, flame, arch }, t) {
    arch(202,0,327,348,'#68545a');flame(197,-22,2,t);
    const y=-219+74*cos(5*t);beam([-341,y],[85,-134],22);
    shape([[-268,y],[68,-143],[65,-98],[-241,-54]],wood);
    for(let j=1;j<=4;j++)line([[-249,y+(Math.abs(y)-54)*j/5],[56,-144+10*j]],8,ink);
    for(let j=0;j<18;j++){const p=(t*1.3+j*.29)%1;ell(167-524*p,-154-157*p+49*sin(j),9,6,'#9b9292');}
  },

  wineTester({ ell, sin, cos, wood, gold, red, oval, beam, jar }, t) {
    for(let j=-1;j<=1;j++){jar(211*j,0,1.44,j===0?red:wood);oval(211*j,-242,46,9,'#782543');}
    const x=209*sin(t*2),y=-231-93*Math.abs(cos(t*2));beam([x,y],[x+132,y-106],13,gold);oval(x,y,48,22,gold);ell(x,y-9,42,9,'#782543');
  },

  knockerRoute({ sin, cos, ink, gold, cream, teal, box, oval, beam, planks }, t) {
    planks(-350,-398,702,409,14,'#99523e');
    for(let i=-1;i<=1;i++){
     const x=i*228,w=31+30*cos(t*3-i);
     box(x-79,-359,158,197,cream);box(x-66,-342,132,163,gold);box(x-5,-341,10,161,ink);
     for(const d of [-1,1])box(x+d*(67-w/2)-w/2,-341,w,162,teal);
    }
    beam([-186,20],[12+34*sin(t*7),-251],13);oval(12+34*sin(t*7),-251,19,25,ink);
  },

  paperScreen({ sin, ink, wood, cream, local, box, oval, shape, beam, roll }, t) {
    box(-318,-399,636,396,cream);
    for(let i=-3;i<=3;i++)box(102*i-7,-403,14,402,wood);
    for(let i=0;i<5;i++)box(-316,-398+i*97,631,13,wood);
    const p=Math.abs(sin(t*2));local(53,-249,.39+p*.6,()=>{
     shape([[-51,8],[-26,-7],[-39,-44],[0,-24],[42,-34],[32,6],[46,39],[0,19],[-32,41]],ink);
     beam([0,0],[154,111],19);oval(1,1,22,26,wood);
    });roll(175,0,171);
  },

  undertakerShop({ line, sin, ink, wood, gold, cream, local, box, shape }, t) {
    for(const d of [-1,1])local(d*167,0,1,()=>{
     shape([[-79,0],[-134,-309],[-76,-417],[76,-417],[134,-309],[79,0]],wood);
     for(let j=-2;j<=2;j++)line([[j*31,-12],[j*39,-325],[j*29,-398]],6,'#723825');
     for(const a of [-105,-268])box(-74,a,148,17,gold);
    });
    box(-15,-399,31,406,cream);for(let i=0;i<18;i++)line([[-14,-18-i*21],[1,-18-i*21]],4,ink);
    box(-103,-359+19*sin(t*4),207,24,ink);box(-61,-447+19*sin(t*4),122,91,ink);
  },

  lostPigment({ rr, ell, sin, wood, cream, local, box, temple, table, bottle }, t) {
    table(0,0,786);box(-245,-436,482,281,wood);box(-223,-420,438,248,cream);
    temple(18,-188,.62,wood);
    local(-271,-221,1,()=>bottle(0,0,1,'#1950ad'),1.32);
    const p=.5+.5*sin(t);ell(-72,-173,82+172*p,21,'#1844ae');
    for(let i=0;i<6;i++)rr(-157+i*37,-176,29,24+p*(89+39*sin(i)),14,'#1844ae');
  },

  reedTrap({ sin, gold, cream, teal, local, oval, shape, beam, vat, planks, ripple }, t) {
    vat(-133,0,1.45,t,teal);
    for(let i=-5;i<=5;i++)beam([-133+i*33,-196],[-133+i*32,-15],7,gold);
    const p=(t*.67)%1;local(-338,-226,1,()=>planks(0,-28,417,29,2),-1.2*sin(p*3.14));
    local(-96+508*p,-199+224*p-264*sin(p*3.14),1,()=>{
     shape([[-43,0],[-106,-44],[-101,44]],teal);oval(0,0,63,34,teal);oval(34,-8,10,10,cream);
    },p*2-1);ripple(347,16,t);
  },

  ratRun({ ell, curve, sin, ink, wood, gold, cream, local, box, oval, shape, beam }, t) {
    for(let i=-2;i<=2;i++){
     const x=i*169;box(x-63,-258,110,209,'#513c32');oval(x-8,-255,56,16,ink);box(x-63,-119,157,78,wood,31);
     for(let j=0;j<3;j++)beam([x-19,-138-j*27],[x+37,-126-j*27],7,cream);
    }
    const x=341*sin(t*1.9);curve([-167,-122],[-198,87],[x,-36],6,cream);
    local(x,-29+6*sin(22*t),1,()=>{
     curve([-33,0],[-169,-59],[-163,9],7,'#dd977e');oval(0,0,67,37,'#726672');oval(29,-36,21,23,'#cf8f88');ell(42,-9,7,7,ink);shape([[56,5],[129,-45],[129,18]],gold);
    });
  },

  crackedLyre({ line, curve, sin, ink, wood, gold, cream, local, box, oval, beam }, t) {
    oval(0,-88,199,101,wood);oval(0,-87,147,67,gold);
    for(const d of [-1,1])curve([d*132,-87],[d*296,-276],[d*171,-401],39,wood);
    beam([-194,-364],[194,-364],32,gold);
    for(let i=-3;i<=3;i++){
     const x=43*i;line([[x,-361],[x+(i===1?44*sin(t*4):0),i===1?-221:-96]],6,cream);
     local(x,-365,1,()=>box(-9,-25,18,49,ink),i===1?t*4:0);
    }
    line([[12,-172],[42,-133],[24,-97],[67,-48]],9,ink);
    local(0,-92,1,()=>box(-155,-14,310,28,wood),.18*sin(t*3));
  },
};
