export const batch10 = {
  palaceAudience({ gold, cream, teal, box, jar, flame }, t) {
    for(const x of [-253,239]){box(x-34,-418,68,421,cream);for(let i=0;i<3;i++)box(x-51,-427+i*29,102,21,teal);}
    box(-351,-472,702,59,gold);box(-199,-62,397,69,'#bc7541');box(-105,-315,210,257,teal);
    for(let j=-2;j<=2;j++)box(j*44-11,-297,22,152,gold);
    jar(228,-2,1.21,gold);jar(-244,0,.99,teal);flame(-337,-101,.74,t);box(-374,-93,74,92,gold);
  },

  theater({ ell, curve, sin, ink, gold, cream, box, oval, beam }, t) {
    for(let j=0;j<4;j++)box(-356+j*36,-264+j*61,712-j*72,63,'#c58b5e');
    for(const d of [-1,1]){
     const x=d*142;beam([x,-91],[x,-301],16);oval(x,-296,101,126,d===1?cream:gold);
     for(const a of [-1,1])ell(x+a*39,-323,21,12,ink);
     curve([x-51,-256],[x,-256+d*69+8*sin(t*3)],[x+51,-256],13,ink);
    }
  },

  bathFurnace({ rr, ink, wood, box, beam, vapor, flame, arch }, t) {
    for(let i=-3;i<=3;i++){const x=i*107;box(x-42,-416,84,416,'#a35334');for(let k=0;k<6;k++)rr(x-42,-393+k*64,84,7,0,ink);}
    box(-422,-458,842,48,'#c78e56');arch(0,0,478,326,wood);flame(0,-34,1.73,t);beam([-373,-43],[-74,-58],27,ink);vapor(0,-456,t);
  },

  sewerWalk({ ell, sin, cream, teal, shape, arch, lamp, drops }, t) {
    for(let j=0;j<3;j++)arch(0,0,721-j*144,516-j*88,'#8d5140');
    shape([[-129,-14],[127,-14],[196,58],[-204,58]],teal);
    for(let j=0;j<6;j++)ell(-91+j*35,18+sin(t*4+j)*13,23,5,cream);
    lamp(242,-14,t,.92);drops(65,-217,t,228);
  },

  radarHut({ ell, line, sin, cos, gold, red, box, oval, table }, t) {
    table(0,0,674,95);box(-258,-441,524,333,'#43554e');
    oval(-46,-276,145,145,'#0d383b');
    for(let i=1;i<4;i++)oval(-46,-276,127-i*32,127-i*32,'#19554d');
    line([[-46,-276],[-46+138*cos(t*3),-276+138*sin(t*3)]],7,'#9aff97');
    for(let i=0;i<4;i++){oval(174,-157-i*76,23,23,i%2?gold:red);ell(-98+31*i,-213-i*33,6,6,'#aaff75');}
  },

  worldTree({ ell, curve, sin, wood, gold, teal, oval, beam }, t) {
    oval(0,13,415,66,'#386280');beam([0,-38],[0,-339],85,wood);
    for(let j=-1;j<=1;j++)curve([0,-138],[j*171,-17],[j*306,41],42,wood);
    for(let i=-3;i<=3;i++){beam([0,-287],[i*93,-387],21,wood);oval(i*93,-443+Math.abs(i)*41,119,78,i%2?'#356f50':teal);}
    for(let i=0;i<9;i++){const p=(t*.36+i/9)%1;ell(346*sin(i*5)+22*sin(t*4+i),-319+p*362,13,6,gold,p*7);}
  },

  siegePantry({ ell, curve, sin, ink, gold, oval, shape, jar, bottle, rack }, t) {
    rack(0,0,774,492);bottle(-279,-342,.71);jar(231,-177,.66);
    const x=213*sin(t*2);
    curve([x-34,-29],[x-158,-79],[x-175,-9],6,'#c98183');
    oval(x,-41,66,31,'#81737a');oval(x+39,-71,17,19,'#b68b88');ell(x+48,-47,6,6,ink);
    shape([[x+69,-3],[x+71,-52],[x+138,-9]],gold);
  },

  runawayCart({ line, ink, wood, local, oval, shape, beam, wheel }, t) {
    for(let i=-5;i<=5;i++)beam([i*139,-32],[i*139+52,75],22,wood);
    for(const y of [-21,42])line([[-894,y],[894,y]],19,ink);
    local(-648+1296*((t*.46)%1),-17,1,()=>{
     shape([[-264,-261],[241,-261],[185,-61],[-189,-61]],'#677280');
     for(const d of [-1,1])wheel(d*128,-48,48,t*8);
     for(let i=-2;i<=2;i++)oval(i*81,-263,51,39,'#423848');
    });
  },

  signalFlags({ gold, cream, red, teal, beam, vapor, cloth }, t) {
    for(const d of [-1,1]){
     const x=d*259;beam([x,25],[x,-499],13);cloth(x,-478,203,154,d===1?red:cream,t);
     cloth(x,-287,146,78,d===1?gold:teal,t);
    }
    for(let i=-2;i<=2;i++)vapor(i*184,-48,t+i,'#c0bab1');
  },

  lensBench({ g, ell, line, curve, sin, ink, wood, gold, cream, oval, beam, table, lamp }, t) {
    table(0,0,751,91);oval(0,-224,113,115,gold);line([[-42,-271],[3,-238],[-14,-199],[44,-163]],6,wood);
    const x=127*sin(t*2);
    beam([x+73,-165],[x+213,-39],32,wood);
    g.save();
    g.beginPath(); g.arc(x,-251,116,0,Math.PI*2); g.clip();
    g.translate(x,-251); g.scale(1.65,1.65); g.translate(-x,251);
    oval(0,-224,113,115,gold);
    line([[-42,-271],[3,-238],[-14,-199],[44,-163]],6,wood);
    g.restore();
    ell(x,-251,116,116,'rgba(139,221,237,.24)');
    g.beginPath(); g.arc(x,-251,116,0,Math.PI*2);
    g.lineWidth=11; g.strokeStyle=ink; g.stroke();
    curve([x-87,-262],[x-80,-332],[x-21,-338],11,cream);lamp(-295,-111,t);
  },
};
