export const batch11 = {
  dyeVat({ sin, cream, red, teal, beam, wheel, jar, vat, vapor, cloth }, t) {
    for(const x of [-246,245])beam([x,0],[x,-404]);
    beam([-298,-414],[302,-414]);wheel(0,-405,47,t*2);
    cloth(-109,-393,213,304,cream,t);cloth(-107,-253+sin(t*3)*39,209,123,red,t);
    vat(0,0,1.21,t,red);vapor(36,-173,t);jar(279,0,.97,teal);
  },

  royalBed({ wood, gold, cream, red, teal, box, oval, crown, cloth }, t) {
    box(-306,-123,612,126,wood);box(-309,-188,621,76,cream,23);oval(-207,-201,78,35,cream);
    cloth(-117,-189,412,168,teal,t);
    for(const x of [-289,266])box(x,-468,28,455,gold);
    box(-331,-488,657,43,gold);cloth(-328,-443,117,391,red,t);cloth(214,-443,112,399,red,t);crown(0,-471,t);
  },

  falconYard({ ell, sin, cos, ink, wood, gold, cream, local, box, oval, shape, beam }, t) {
    for(const d of [-1,1]){
     beam([179*d,0],[179*d,-209],23);beam([179*d-99,-211],[179*d+89,-211]);box(179*d-77,-37,146,36,wood);
    }
    const p=.5-.5*cos(t*2);
    local(180-360*p,-268-153*sin(p*3.14),1,()=>{
     oval(0,-3,59,64,wood);oval(-22,-49,39,35,cream);ell(-33,-51,6,7,ink);shape([[-53,-54],[-88,-39],[-51,-28]],gold);
     for(const d of [-1,1])local(d*41,-14,1,()=>oval(d*59,0,66,21,ink),sin(t*9)*d*.84);
    });
  },

  pigeonLoft({ ell, sin, wood, cream, teal, oval, arch, paper, rack }, t) {
    rack(0,0,527,444);for(let i=0;i<3;i++)for(let j=-1;j<=1;j++){
     const x=j*166,y=-14-i*146;arch(x,y,147,131,wood);
     if((i+j)%2===0){oval(x,y-35,49,28,'#a3adba');oval(x+23,y-71+sin(t*4+i)*6,22,22,teal);ell(x+31,y-74+sin(t*4+i)*6,4,4,cream);}}
    paper(166,-14,123,62,.16);
  },

  hadesGate({ ell, sin, ink, local, oval, shape, beam, flame, arch }, t) {
    arch(0,0,731,534,'#7a4a39');
    for(let i=-1;i<=1;i++)local(i*178,-187+sin(t*3+i)*11-64*(1-i*i),1,()=>{
     oval(0,0,91,94,'#40273d');for(const d of [-1,1]){shape([[d*75,-46],[d*84,-146],[d*10,-77]],ink);ell(d*34,-22,22,9,'#ff6c35',-d*.31);}
     oval(0,34,41,27,ink);
    });
    for(let i=-3;i<=3;i++)beam([i*89,0],[i*89,-397],11,'#906751');
    for(const x of [-321,311])flame(x,0,.85,t);
  },

  lokiNet({ rr, ell, curve, shape, sin, ink, wood, cream, beam, drops }, t) {
    for(const d of [-1,1]){
      shape([[0,-497],[d*236,-529],[d*364,-465],[d*409,-250],[d*496,-68],[d*459,24],[0,30]],'#394650');
      for(let i=0;i<4;i++)ell(d*(208+i*53),-502+i*23,85,41,'#436556');
    }
    for(let i=-3;i<=3;i++){
      const x=i*50;
      rr(x-27,-513,57,527,13,i%2?'#7ac5cf':'#559ebd');
      rr(x-11,-501+(t*353+i*91+442)%346,13,160,6,'#baeaf0');
      ell(x,2+sin(i+t*6)*8,58,31,'#d9fffe');
    }
    const y=-201+74*sin(t*2);beam([-394,y-77],[333,y-96],17);
    for(let i=-4;i<=4;i++){curve([i*76,y-74],[i*51,y+239],[-i*76,y-89],5,ink);ell(i*47,y+101,63,13,cream);}
    for(let i=0;i<5;i++)curve([-262,y-71+i*26],[0,y+83+i*29],[247,y-82+i*26],5,wood);
    drops(0,y+67,t,177,'#d1f4ff',248);
  },

  scarabDawn({ line, glow, sin, ink, gold, teal, oval, beam }, t) {
    glow(0,-357,268,gold,.72);oval(0,-366,122,122,'#ffb032');oval(0,-366,96,96,gold);
    for(const d of [-1,1])for(let j=0;j<3;j++){
     line([[d*57,-183+j*41],[d*173,-181+j*59],[d*(119+j*47),-299+j*144+sin(t*5+j)*18]],15,ink);
    }
    oval(0,-208,63,51,teal);oval(0,-113,94,103,teal);beam([0,-197],[0,-23],9,gold);
  },

  riceHuller({ sin, wood, cream, local, box, beam, wheel, vat, drops }, t) {
    wheel(-208,-159,168,t*2);
    box(17,-206,44,237,wood);vat(289,17,.67,t,cream);
    local(38,-193,1,()=>{beam([-228,0],[263,0]);box(203,-43,79,116,wood);},sin(t*5)*.24);
    drops(-368,-368,t,429,'#b0e4f2',82);
  },

  mailChute({ sin, ink, wood, cream, box, vat, paper }, t) {
    box(-234,-521,469,199,wood);box(-163,-406,332,79,ink);
    for(let j=0;j<5;j++){const p=(t*.8+j/5)%1;paper(-134+j*61,-339+318*p,125,65,sin(t*4+j)*.34);}
    vat(0,20,1.21,t,cream);for(let j=0;j<4;j++)paper(253+32*j,0-j*11,152,71,j*.12);
  },

  floatingHarbor({ sin, ink, wood, cream, local, box, oval, shape, vapor }, t) {
    local(-331,-51+sin(t*2)*18,1,()=>{
     shape([[-348,-177],[352,-177],[245,19],[-273,19]],'#434f5a');
     box(-218,-304,269,128,'#8b8e7f');box(-151,-412,81,113,ink);vapor(-111,-409,t);
     for(let i=0;i<5;i++)oval(-177+i*47,-253,12,12,cream);
    });
    for(let i=0;i<5;i++)local(29+i*157,35+sin(i+t*3)*21,1,()=>{box(-79,-84,162,61,wood);oval(0,-17,75,32,'#505758');},.09*sin(t*3+i));
  },
};
