export const batch17 = {
  messLedger({ sin, ink, oval, beam, table, lamp, paper }, t) {
    table(0,0,731);paper(-41,-168,354,189,-.04);
    beam([-77,-216],[-6+99*sin(t*4),-394],8,ink);lamp(244,-171,t);
    for(let j=0;j<2;j++)for(let k=0;k<4-j*2;k++){const x=j*403-251;oval(x,-37-k*21,83,25,'#8d9799');}
  },

  wrongCrates({ sin, wood, local, box, oval, crate, planks }, t) {
    crate(-178,0,303,188,'#6b754d');crate(-173,-192,278,158,'#6b754d');crate(162,0,357,161);
    local(-15,-159,1,()=>planks(0,-52,352,54,3),-1.31+.15*sin(t*3));
    for(let i=0;i<3;i++){const x=66+i*93;box(x,-239,68,78,wood,16);for(let j=0;j<4;j++)box(x+j*17,-275+sin(j)*9,14,55,wood,6);oval(x-9,-219,12,32,wood);}
  },

  trenchJunction({ ink, wood, cream, box, lamp, bucket, planks, flag }, t) {
    for(let j=-2;j<=2;j++){const x=j*166;planks(x-81,-118,162,124,4);if(j!==0) for(let i=0;i<2;i++)box(x-78,-185-i*61,153,60,'#a89263',27);}
    for(let j=0;j<6;j++)box(-68-j*29,-93+j*36,132+j*57,34,wood);
    flag(302,-233,t,cream);bucket(-301,0,.81,ink);lamp(256,0,t,.56);
  },

  oarDeck({ sin, gold, cream, teal, local, box, oval, beam, planks, flag, ripple }, t) {
    planks(-414,-237,829,178,5);beam([-347,-259],[349,-259],23);
    for(let i=-2;i<=2;i++){
     const x=i*146;local(x,-184,1,()=>{beam([0,-135],[0,218],15);box(-22,139,44,112,cream,17);},.42*sin(t*3+(i===1?2.3:0)));
     oval(x,-184,18,18,gold);ripple(x,22,t+i,72);
    }
    flag(311,-235,t,teal);
  },

  gateWinch({ sin, ink, wood, gold, box, oval, shape, wheel, arch }, t) {
    arch(0,0,657,487,'#9b8675');const y=-112+79*sin(3*t);
    for(let j=-3;j<=3;j++){const x=j*67;box(x-8,-365,16,365+y,'#626574');shape([[x-21,y],[x+21,y],[x,y+42]],ink);}
    for(const a of [y-39,y-117])box(-235,a,472,18,wood);
    wheel(267,-147,112,sin(t*3));for(let k=0;k<9;k++)oval(353,-378+21*k,11,15,gold);
  },

  wagonCircle({ sin, cream, local, wheel, flame, arch, sack, planks }, t) {
    for(let i=-1;i<=1;i++)local(i*288+sin(t)*31*i,-69+67*i*i,.72,()=>{
     arch(0,-118,353,279,cream,'#593931');planks(-172,-154,351,101,3);
     for(const d of [-1,1])wheel(d*114,-54,49,t*i*.22);
    },i*.06);
    sack(66,0,.9);flame(-93,-23,.84,t);
  },

  shieldRain({ gold, red, local, box, oval, shape, drops, frame, ripple }, t) {
    frame(0,0,699,364);
    for(let i=-2;i<=2;i++)local(i*151,-136,1,()=>{
     box(-79,-144,158,288,red,48);for(const d of [-1,1])shape([[0,-18],[d*69,-86],[d*22,-4],[d*61,65],[0,19]],gold);
     oval(0,0,32,32,'#898c91');
    },-.16);
    for(let j=-2;j<=2;j++){drops(j*148,-379,t+.1*j,131);ripple(j*142,19,t,72);}
  },

  looseMooring({ curve, sin, wood, cream, local, box, shape, beam, cloth, ripple }, t) {
    const x=146+178*sin(t*.87);
    local(x,-33+9*sin(t*2),.94,()=>{
     shape([[-327,-159],[346,-129],[246,24],[-193,29]],wood);
     beam([0,-79],[0,-439],17);cloth(-123,-420,217,228,cream,t);
    },sin(t*2)*.06);
    box(-478,-155,72,291,wood);curve([-449,-158+76*Math.abs(sin(t))],[-392,78],[x-232,-98],9,cream);ripple(-416,21,t);
  },

  wrongClock({ ell, TAU, sin, cos, ink, wood, cream, red, box, oval, beam }, t) {
    for(const d of [-1,1]){
     const x=d*201;box(x-29,-304,58,356,ink);oval(x,-231,171,171,wood);oval(x,-231,154,154,cream);
     for(let j=0;j<12;j++)ell(x+132*cos(j*TAU/12),-231+132*sin(j*TAU/12),7,7,ink);
     const a=t*.4+d*.89;beam([x,-231],[x+117*cos(a),-231+117*sin(a)],11,red);beam([x,-231],[x-61,-286],16,ink);
    }
  },

  cartRut({ ell, sin, ink, gold, local, box, beam, wheel, planks }, t) {
    planks(-401,-247,518,107,3);beam([-108,-154],[396,-12],28);
    wheel(-144,-87,169,sin(t*4)*.18);ell(-164,34,301,62,'#db974b');
    const p=(t*.74)%1;local(-118+p*436,-85+116*p-246*sin(Math.PI*p),1,()=>{box(-42,-12,97,24,ink);box(-44,-26,23,53,gold);},p*7);
    for(let i=0;i<12;i++)ell(-291+sin(i*7)*129,-38+sin(i+t*4)*44,13,6,gold);
  },
};
