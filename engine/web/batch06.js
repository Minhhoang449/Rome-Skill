export const batch06 = {
  checkpoint({ ink, red, teal, box, shape, beam, table, lamp, cloth, paper }, t) {
    for(const d of [-1,1]){box(d*273-24,-455,48,469,red);lamp(d*294,-203,t,.85);}
    shape([[-414,-379],[-279,-452],[0,-488],[276,-452],[414,-379]],ink);
    beam([-384,-351],[374,-351],36,red);cloth(-192,-349,379,112,teal,t);
    table(49,0,431,99);paper(62,-121,177,92,-.14);
  },

  anatomyHall({ ell, sin, ink, cream, local, box, oval, beam, table, lamp }, t) {
    table(0,0,561);lamp(-219,-163,t,.84);
    local(38,-167,1,()=>{
     box(-34,-368,68,76,cream,23);for(const d of [-1,1])ell(d*16,-334,9,13,ink);
     beam([0,-289],[0,-148],13,cream);
     for(let i=0;i<5;i++)oval(0,-261+i*21,71-i*6,11,cream);
     for(const d of [-1,1]){beam([d*33,-157],[d*64,-9],15,cream);beam([d*77,-269],[d*111,-129],13,cream);}
    },sin(t*2)*.043);
  },

  assembly({ gold, red, teal, oval, shape, beam, cloth }, t) {
    shape([[-386,7],[-325,-107],[-68,-152],[262,-91],[369,9]],'#7d8183');
    for(const d of [-1,1]){beam([d*237,-58],[d*237,-431],16);cloth(d*237,-421,126,151,red,t);}
    for(let j=-1;j<=1;j++){oval(j*131,-83,64,64,j===0?teal:red);oval(j*131,-83,23,23,gold);}
  },

  bivouac({ line, ink, wood, teal, oval, beam, vapor, flame, crate, cloth }, t) {
    for(const d of [-1,1]){beam([d*217,-4],[-d*48,-422],17);beam([d*198,-48],[d*232,-14],31,ink);}
    line([[0,-365],[0,-184]],8,ink);oval(0,-158,101,64,ink);oval(0,-201,101,22,wood);
    flame(0,-18,.88,t);vapor(6,-214,t);crate(-315,0);cloth(-382,-137,144,116,teal,t);
  },

  fieldHospital({ curve, ink, cream, teal, local, box, oval, beam, table, cloth, bottle }, t) {
    for(const d of [-1,1])local(d*184,-1,.84,()=>{
     table(0,0,388,141,teal);box(-184,-227,368,65,cream,24);oval(-117,-243,58,26,cream);cloth(-26,-224,173,144,'#b9cebe',t);
    });
    beam([0,0],[0,-451],12,ink);beam([-48,-442],[48,-442],12);bottle(42,-319,.64);curve([42,-323],[144,-293],[144,-141],6,teal);
  },

  minosHall({ ink, gold, cream, red, teal, box, oval, shape, lamp }, t) {
    for(const d of [-1,1]){shape([[d*267-66,-446],[d*267+68,-446],[d*267+39,1],[d*267-39,1]],red);box(d*267-78,-457,156,38,ink);}
    box(-370,-498,740,56,teal);
    for(const d of [-1,1])shape([[0,-224],[d*137,-273],[d*196,-393],[d*162,-225],[0,-162]],cream);
    shape([[-83,-271],[83,-271],[45,-77],[-45,-77]],gold);
    for(const d of [-1,1])oval(d*44,-224,10,9,ink);lamp(0,0,t,.64);
  },

  tombLatch({ rr, sin, ink, gold, cream, teal, box, drops }, t) {
    box(-308,-439,616,451,'#c69760');box(-245,-389,490,392,'#9c6541');
    for(let i=-4;i<=4;i++)rr(i*54,-386,7,380,0,ink);
    const x=94*sin(t*2);box(-285+x,-235,539,67,gold);for(const d of [-1,1])box(d*155-22,-284,44,154,teal);
    drops(x,-175,t,188,cream,356);
  },

  drawbridge({ rr, line, sin, cos, ink, wood, local, box }, t) {
    for(const d of [-1,1]){
     box(d*377-57,-416,114,511,'#977c6b');
     local(d*313,0,1,()=>{
       box(d>0?-311:0,-34,312,49,wood);
       for(let j=0;j<7;j++)rr(-d*45*j,-31,6,39,0,ink);
     },d*(.48+.38*sin(t*2)));
     const a=.48+.38*sin(t*2);line([[377*d,-377],[d*(313-291*cos(a)),-291*sin(a)]],10,ink);
    }
  },

  gasLamp({ glow, sin, ink, gold, box, lamp }, t) {
    for(let i=-2;i<=2;i++) {
     const x=i*219,h=386-51*Math.abs(i);
     box(x-12,-h,24,h,ink);box(x-37,-59,74,60,ink);lamp(x,-h+57,t+i,.9);
     glow(x,-h,169,gold,.45+.39*sin(t*3-i));
    }
  },

  icarusWings({ ell, sin, cos, gold, cream, local, oval, shape, beam, drops }, t) {
    shape([[-525,41],[-388,-119],[362,-93],[545,63]],'#785345');
    for(const d of [-1,1])for(let j=0;j<9;j++){
     const x=d*(65+j*38);local(x,-145-j*19,1,()=>oval(0,0,28,115-j*6,cream),d*(.61+j*.066));
    }
    beam([-299,-229],[0,-108],19,gold);beam([0,-108],[299,-229],19,gold);
    drops(27,-119,t,186,gold,164);ell(331+sin(t*3)*81,-385+cos(t)*69,57,11,cream,t);
  },
};
