export const batch20 = {
  observatory({ g, ell, TAU, sin, cos, gold, cream, teal, local, oval, beam, table, lamp, roll }, t) {
    table(0,0,536,89);roll(-138,-113,181);
    beam([74,-105],[74,-265],33,gold);
    local(74,-259,1,()=>{
     oval(0,0,159,159,'#253255');
     for(let i=0;i<22;i++)ell(123*sin(i)*cos(i*2),127*cos(i),4,5,cream);
     oval(0,0,46,46,teal);for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,168,51,i*1.03,0,TAU);g.lineWidth=10;g.strokeStyle=gold;g.stroke();}
    },t*.37);lamp(215,-117,t,.66);
  },

  dentalPedal({ curve, sin, ink, wood, local, box, beam, wheel, frame }, t) {
    frame(0,0,524,389);wheel(-109,-139,132,t*5);wheel(178,-322,51,t*8);
    const h=93*Math.max(0,sin(t*3));curve([-221,-211],[12,-398+h],[179,-374],9,ink);
    curve([-19,-47],[246,-43+h],[223,-302],8,ink);beam([178,-319],[299,-213],14,ink);
    beam([299,-213],[298,-153],6,'#aab9c4');local(97,-24,1,()=>box(-119,-21,236,34,wood),.2*sin(t*5));
  },

  balloonGround({ line, sin, cos, ink, wood, gold, red, teal, oval, beam, sack, planks }, t) {
    const x=67*sin(t*2),y=-287+29*cos(t*3);
    for(const d of [-1,1]){
     line([[x+d*74,y+81],[d*323,0]],7,wood);beam([d*317,0],[d*333,-51],18);
     line([[x+d*83,y+76],[x+d*59,y+187]],6,ink);
    }
    oval(x,y,154,149,red);oval(x,y,104,149,gold);oval(x,y,48,149,teal);
    planks(x-69,y+167,138,73,5);sack(259,0,.84);
  },

  telephoneExchange({ ell, curve, sin, ink, wood, gold, cream, red, teal, box, oval }, t) {
    box(-326,-377,652,371,wood);box(-296,-281,592,248,ink);
    for(let i=-3;i<=3;i++)for(let j=0;j<3;j++){
     const x=i*81,y=-235+j*75;oval(x,y,23,23,gold);ell(x,y,13,13,sin(t*5+i+j)>.7?red:ink);
     if(i<0&&j===1)curve([x,y],[x+217,117],[x+324,-235+66*sin(t*4+i)],11,i===-1?cream:teal);
    }
    for(const d of [-1,1])oval(d*159+6*sin(t*25),-331,53,41,'#b4b5a6');
  },

  projectionBooth({ curve, sin, ink, red, box, oval, shape, wheel, table }, t) {
    table(0,0,552,104);shape([[141,-239],[450,-361],[450,-125]],'#fff0a766');
    box(-176,-249,314,123,'#454048');box(136,-241,69,72,ink);
    for(const d of [-1,1]){oval(104*d-17,-331,98,98,ink);wheel(104*d-17,-331,84,t*4);}
    curve([-184,-264],[-387,85],[32,-23+22*sin(t*4)],16,ink);oval(-42,-196,24,24,red);
  },

  woodblockPrint({ line, sin, ink, wood, cream, red, teal, local, box, oval, table }, t) {
    table(0,0,732,69);box(-286,-321,570,224,cream);
    for(const d of [-1,1]){const x=d*22*sin(t*2);line([[x-213,-132],[x-56,-255],[x+34,-191],[x+89,-229],[x+212,-128]],17,d===1?red:teal);oval(x+139,-247,37,37,d===1?red:teal);}
    local(0,-318-68*Math.abs(sin(t*2)),1,()=>{box(-298,-31,596,63,wood);box(-69,-56,138,33,ink);},.06*sin(t*2));
  },

  candleClock({ rr, line, sin, ink, wood, gold, cream, local, box, oval, beam, flame }, t) {
    oval(0,-13,231,32,gold);const p=(t*.71)%1;
    box(-73,-343+76*p,146,319-76*p,cream,23);flame(0,-338+76*p,.85,t);
    for(let i=0;i<5;i++){const y=-262+i*47;line([[-71,y],[-17,y]],6,wood);beam([41,y],[113,y],9,ink);}
    local(99+p*82,-295+261*p*p,1,()=>beam([-47,0],[38,0],11,'#9fa6ac'),p*7);
    for(let i=0;i<4;i++)rr(-41+i*29,-331+76*p,23,41+53*Math.abs(sin(i+p)),11,'#ffe3a1');
  },

  mechanicalBird({ ell, line, sin, gold, cream, teal, local, oval, shape, beam, arch, gear }, t) {
    arch(0,0,489,415,gold,'#423149');beam([-182,-105],[182,-105],18,gold);
    gear(-105,-63,47,t*2);gear(3,-69,56,-t*1.8);
    oval(0,-171,99,61,teal);oval(69,-231,48,49,teal);oval(84,-244,10,10,cream);
    shape([[116,-241],[167,-221],[108,-211]],gold);
    local(14,-169,1,()=>{for(let i=0;i<4;i++)ell(-83,-i*15,82,16,i%2?gold:'#89cccb',i*.14);},.61*sin(t*9));
    for(let i=-3;i<=3;i++)line([[56*i,-361+8*i*i],[56*i,-17]],5,'#f1bf6688');
  },

  waterOrgan({ rr, sin, ink, wood, gold, teal, box, oval, beam, vat, drops }, t) {
    const h=69+49*sin(t*2);
    for(let i=0;i<8;i++){const x=-61+i*54;box(x,-414+i*28,45,382-i*28,gold);oval(x+22,-415+i*28,24,9,ink);box(x+6,-57-h*.52+13*sin(t*5+i),34,62,wood);}
    beam([-227,-43],[369,-43],36,wood);
    vat(-237,0,1,t,teal);box(-289,-233,104,191,'#c5e4de');rr(-280,-51-h,86,h,5,teal);drops(-236,-337,t,99);
  },

  windPump({ rr, TAU, sin, ink, wood, cream, red, teal, local, box, oval, shape, beam, drops, ripple }, t) {
    for(const d of [-1,1])beam([-151+d*131,0],[-151,-286],27);
    local(-151,-277,1,()=>{
     for(let i=0;i<12;i++)local(0,0,1,()=>shape([[23,-8],[177,-36],[177,13],[51,18]],i%3?cream:red),i*TAU/12);
     oval(0,0,26,26,wood);
    },t*.82);
    beam([-119,-142],[178,-142],25,ink);box(148,-147,59,43,ink);drops(178,-107,t,101);
    box(2,-67,378,101,wood);const h=46+30*sin(t);rr(11,26-h,360,h,8,teal);ripple(178,29-h,t,84);
  },
};
