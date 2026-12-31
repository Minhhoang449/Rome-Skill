export const batch18 = {
  heraGarden({ ell, sin, gold, cream, oval, beam, temple, leaves }, t) {
    temple(-192,-88,.59);beam([206,0],[212,-356],84);
    for(let i=0;i<3;i++){
     const x=61+122*i+55*sin(t*3+i),y=-287-66*sin(i*2);
     beam([211,-209],[x,y],29);leaves(x,y-48,.78,t);
     for(const d of [-1,1]){oval(x+d*44,y+17,31,33,gold);ell(x+d*44-7,y+7,7,12,cream);}
    }
    leaves(230,-28,.92,t);
  },

  midasTable({ ell, sin, cos, wood, gold, cream, red, oval, jar, table, cloth, tray }, t) {
    table(0,0,674);cloth(-94,-153,202,137,red,t);jar(241,-168,1.24,gold);
    tray(-202,-168,.84);oval(0,-178,118,21,cream);
    const p=Math.max(0,sin(t*3));oval(0,-220-101*p,94,47,p>.21?gold:wood);
    for(let i=-1;i<=1;i++)ell(47*i,-230-101*p,8,22,cream,.48);
    for(let j=0;j<7;j++)ell(112*cos(j+t),-219-101*p+71*sin(j+t),4,11,gold);
  },

  sisyphusSlope({ line, cos, ink, local, oval, shape }, t) {
    shape([[-375,0],[285,-328],[401,-268],[401,0]],'#855644');
    for(let j=0;j<7;j++)oval(90*j-254,-38-42*j,51,29,'#aa7655');
    const a=.5-.5*cos(t*2);
    local(-245+473*a,-164-226*a,1,()=>{
     oval(0,0,108,109,'#736877');line([[-82,-33],[-34,-81],[21,-86]],14,'#ae9e94');
     line([[96,28],[44,20],[23,47],[-16,52]],8,ink);
    },a*5);
  },

  dwarfWorkshop({ ell, sin, gold, red, shape, beam, flame, arch, gear }, t) {
    arch(191,0,306,328,'#69606b');flame(190,-26,2.1,t);
    const y=-224+68*sin(t*4);
    shape([[-305,y],[-241,-66],[79,-113],[81,-143]],red);
    beam([-314,y],[78,-138],25);beam([-258,-64],[78,-105],24);gear(-244,-51,53,t);
    for(let i=0;i<12;i++)ell(197+99*sin(i+t*3),-81-((91*t+81*i)%248),5,10,gold);
  },

  reedFields({ ell, curve, sin, wood, oval, shape, ripple }, t) {
    shape([[-203,29],[18,-239],[58,-239],[170,29]],'#eeb666');
    for(const d of [-1,1])for(let i=0;i<13;i++){
     const x=d*(111+i*22),y=-118-157*Math.abs(sin(i*5)),u=x+19*sin(t+i);
     curve([x,0],[x,y/2],[u,y],7,'#5f8032');oval(u,y,10,39,wood);
     ell(x+19,y*.47,11,69,'#889e40',.39);
    }
    ripple(255,11,t);
  },

  maskShop({ ell, line, curve, sin, ink, gold, cream, red, teal, local, oval, frame, roll }, t) {
    frame(0,0,654,397);
    for(let i=-1;i<=1;i++)local(i*199,-225,1,()=>{
     line([[0,-90],[0,-180]],5,ink);oval(0,0,87,113,i===0?gold:cream);
     for(const d of [-1,1]){ell(d*39,-22,28,14,ink,d*.31);ell(d*69,-87,21,56,i?teal:red,d*.49);}
     curve([-39,48],[0,i?94:8],[39,48],14,ink);
    },.12*sin(i+t*3));
    roll(159,0,172,teal);
  },

  goldenThread({ line, curve, sin, wood, gold, oval, beam, wheel, roll }, t) {
    for(let j=-1;j<=1;j++){
     const x=j*259;roll(x,-11,155,gold);
     for(let i=-3;i<=3;i++)line([[x+i*17,-70],[x+i*17-4,-17]],5,wood);
     const p=Math.max(0,sin(t*4));curve([x,-71],[x,-149],[j===1?211*p:0,-262+107*p],7,gold);
    }
    wheel(0,-300,134,t*5);oval(0,-300,42,42,gold);beam([-48,-322],[48,-278],12);
  },

  medusaShield({ ell, line, curve, TAU, sin, cos, ink, wood, gold, cream, red, box, oval }, t) {
    oval(0,-207,229,229,wood);oval(0,-207,205,205,gold);
    for(let i=-2;i<=2;i++)box(i*68-16,-337,32,247,'#e8b356');
    const x=92*sin(t*2);
    curve([x-83,-141],[x+115,-188],[x,-257],28,ink);oval(x,-268,37,22,ink);ell(x+16,-273,5,5,red);
    for(let j=0;j<24;j++)ell(217*cos(j*TAU/24),-207+217*sin(j*TAU/24),6,6,cream);
    line([[-114,-326],[-149,-277],[-162,-225]],17,cream);
  },

  gjallarhorn({ ell, sin, ink, wood, gold, red, local, oval, shape, beam }, t) {
    shape([[-411,21],[-293,-106],[228,-132],[404,13]],'#646376');
    local(0,-167,1,()=>{
     shape([[-311,-8],[-61,-43],[86,-111],[181,-256],[301,-104],[209,-3],[12,46],[-318,19]],gold);
     oval(239,-178,73,111,wood);oval(241,-180,58,88,ink);
     for(let j=0;j<3;j++)beam([-157+68*j,-19-j*21],[-147+72*j,23],13,red);
    },.037*sin(t*32));
    for(let i=0;i<6;i++)ell(319*sin(i+t),-38+i*11,211,24,'#eefafa66');
  },

  solarEclipse({ ell, line, curve, sin, ink, wood, gold, cream, red, oval, shape }, t) {
    oval(0,-269,155,155,gold);ell(0,-269,135,135,cream);
    for(const d of [-1,1])shape([[d*62,0],[d*284,-215],[d*452,0]],wood);
    const x=691*sin(t*1.6);
    curve([x-377,-252],[x-182,-115],[x,-274],81,ink);
    oval(x,-275,108,81,ink);ell(x+39,-296,19,25,red);ell(x+42,-296,6,21,ink);
    line([[x+96,-254],[x+155,-244],[x+177,-257]],7,red);
  },
};
