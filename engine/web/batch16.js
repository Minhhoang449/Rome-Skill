export const batch16 = {
  waterVendor({ ell, hsh, ink, wood, gold, box, beam, wheel, bottle, drops, bucket, planks }, t) {
    planks(-302,-197,592,113,4);
    for(const d of [-1,1])wheel(213*d,-87,81,0);
    box(-212,-382,348,178,wood,68);for(let i=0;i<3;i++)box(-172+i*131,-387,21,187,ink);
    beam([135,-256],[226,-256],11,gold);drops(222,-250,t,126,'#72daed',12);bucket(222,0,.71);
    for(const x of [-89,44]){bottle(x,0,.93,x>0?'#885732':'#84bfd4');for(let j=0;j<8;j++)ell(x+j*5-17,-11-hsh(x+j)*18,4,4,ink);}
  },

  linenYard({ sin, cream, teal, local, vat, cloth, frame, roll }, t) {
    frame(0,0,676,443);
    for(let i=0;i<3;i++)cloth(-335+221*i,-425,203,298,i===1?'#f3d495':cream,t*2);
    local(259,0,1,()=>vat(0,0,.78,t,cream),.43*sin(t*3));roll(-156,0,217);roll(-145,-65,199,teal);
  },

  combTable({ line, curve, sin, wood, gold, cream, red, teal, local, box, oval, table, lamp, bottle }, t) {
    table(0,0,658);oval(14,-326,173,199,gold);oval(14,-326,155,177,'#a9d1da');line([[-89,-321],[12,-458]],14,cream);
    local(19,-251,1,()=>{box(-131,-48,262,39,wood);for(let i=-5;i<=5;i++)box(i*22,-11,8,73,gold);
    curve([-157,44],[0,-74],[178,41],16,red);curve([178,41],[254,119],[43,65],16,red);},sin(t*4)*.22);
    bottle(-241,-166,1,teal);lamp(218,-166,t,.79);
  },

  bathLocker({ line, wood, gold, cream, red, teal, local, box, oval, cloth, rack, roll }, t) {
    rack(0,0,591,486);box(-19,-495,38,496,wood);
    for(let j=0;j<3;j++)for(const d of [-1,1]){
     const x=d*157,y=-20-j*161;
     if(j!==1)roll(x,y,142,d===1?teal:cream);
     else for(const k of [-1,1])local(x+k*49,y-62,1,()=>{oval(0,0,36,57,gold);line([[-29,26],[0,-25],[29,26]],9,red);},.24*k);
    }cloth(-61,-469,107,218,cream,t);
  },

  delousingLine({ ink, cream, box, oval, vat, vapor, cloth, frame, roll }, t) {
    frame(0,0,676,447);
    for(let j=-1;j<=1;j++){const x=j*181;cloth(x-82,-429,159,144,'#828350',t);box(x-31,-394,59,38,'#585d3e');}
    vat(-151,0,1.2,t,cream);vapor(-142,-184,t);box(92,-181,191,184,'#8e989b',23);oval(188,-174,93,23,ink);
    vapor(193,-181,t+.25);roll(284,0,174,'#858754');
  },

  soapBoiler({ sin, wood, gold, cream, box, oval, beam, vat, vapor, flame, arch }, t) {
    arch(-129,0,300,176,wood);flame(-129,-27,.81,t);vat(-129,-155,1.19,t,cream);vapor(-147,-338,t);
    for(let i=0;i<8;i++)oval(4,-292+sin(i+t*4)*27+i*23,18,19,cream);
    for(let i=0;i<3;i++)box(104+i*86,-71,81,69,gold);
    beam([-196,-297],[-264+53*sin(t*2),-482],14);
  },

  narcissusPool({ ell, sin, cos, cream, oval, leaves, ripple }, t) {
    oval(0,-76,448,133,'#32858c');for(let i=-4;i<=4;i++)oval(i*83,-192+cos(i)*16,63,35,'#8a8671');
    leaves(-271,-247,.9,t);leaves(319,-241,.72,t);ripple(23,-71,t,252);
    for(let i=0;i<6;i++)ell(-288+23*cos(i),-237+25*sin(i),19,11,cream,i);
    const p=(t*.5)%1;ell(-281+p*302,-255+181*p,22,9,cream,t*5);
  },

  rainCistern({ red, teal, box, oval, beam, vat, drops, bucket, frame }, t) {
    frame(-38,15,535,382);
    for(let j=0;j<12;j++)box(-389+j*54,-457+j*8,64,68,red,13);
    drops(243,-303,t,131);vat(248,0,1.15,t,teal);
    beam([-231,-154],[173,-148],22);for(let i=0;i<9;i++)oval(i*28-122,-167,14,13,'#69777c');
    drops(-227,-161,t,107);bucket(-228,12,.63);
  },

  wellChain({ sin, wood, box, oval, wheel, drops, bucket, frame }, t) {
    frame(0,0,564,445);wheel(0,-419,68,t*3);
    const y=-259+78*sin(t*3);
    for(let i=0;i<9;i++)oval(55,-384+i*(y+334)/8,10,14,wood);
    bucket(55,y+119,1.06);drops(52,y+102,t,108);
    for(let j=0;j<2;j++)for(let i=-2;i<=2;i++)box(i*138-66,-56-j*61,132,58,'#878388');
  },

  frozenLaundry({ curve, sin, wood, cream, red, teal, shape, cloth, frame }, t) {
    frame(0,0,706,408);curve([-344,-398],[0,-346],[344,-398],11,wood);
    for(const x of [-177,156]){
     shape([[x-57,-387],[x-162,-282],[x-117,-233],[x-82,-268],[x-96,-93],[x+106,-93],[x+83,-267],[x+114,-239],[x+156,-284],[x+53,-388]],x<0?teal:red);
     for(let i=-2;i<=2;i++)shape([[x+i*39-14,-97],[x+i*39,-48+17*sin(i)],[x+i*39+14,-97]],'#bce8f4');
    }cloth(261,-396,67,147,cream,t*3);
  },
};
