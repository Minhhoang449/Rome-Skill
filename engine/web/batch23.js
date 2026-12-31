export const batch23 = {
  odysseusBow({ line, curve, sin, ink, wood, gold, cream, oval, shape, beam }, t) {
    for(let i=0;i<6;i++){
     const x=i*91-116;beam([x,0],[x,-217],14);
     shape([[x-32,-290],[x+46,-319],[x+46,-197],[x-32,-209]],'#a3b0b3');
     oval(x+5,-256,24,26,ink);oval(x+5,-256,17,19,wood);
    }
    curve([-264,-432],[-78,-254],[-264,-57],21,gold);
    line([[-264,-432],[-327+49*sin(3*t),-256],[-264,-57]],6,cream);
  },

  persephoneGate({ ell, sin, cos, gold, cream, red, teal, oval, shape, beam, arch, leaves }, t) {
    arch(0,0,413,436,cream,'#523657');
    for(const d of [-1,1]){
     beam([d*291,0],[d*307,-332],37);
     for(let i=0;i<3;i++)beam([d*291,-164-61*i],[d*(371-i*89),-246-61*i],14);
     leaves(307*d,-329,.91,t,d===1?'#62963b':'#dee7ee');
    }
    const p=.62+.33*sin(t*2);beam([73,0],[73,-158*p],11,teal);
    for(const d of [-1,1])ell(73+d*39,-152*p,51,21,'#74ba4a',-.46*d);
    oval(-58,-61,59,62,red);shape([[-84,-115],[-93,-149],[-59,-131],[-31,-151],[-34,-111]],red);
    for(let j=0;j<6;j++)ell(-62+29*cos(j),-62+28*sin(j),6,10,gold);
  },

  fenrirChain({ ell, curve, sin, gold, cream, shape, lamp, gear }, t) {
    shape([[-259,-31],[-143,-201],[-182,-406],[-76,-348],[6,-432],[56,-347],[208,-296],[137,-224],[31,-243],[119,-58]],'#332532');
    ell(22,-322,19,8,gold,-.27);shape([[102,-241],[121,-210],[126,-238]],cream);
    for(let j=-2;j<=2;j++)curve([-321,-191+j*11],[11,83+47*sin(t*3+j*.21)],[318,-221+j*11],9,j===0?gold:cream);
    gear(-278,-75,67,t*.39);lamp(246,0,t);
  },

  osirisChest({ ell, sin, ink, gold, cream, teal, local, box, oval, beam }, t) {
    const p=Math.max(0,sin(t*2));
    local(-303,-216,1,()=>{box(0,-67,606,66,teal,23);box(19,-48,569,19,gold);},-.32*p);
    box(-303,-218,606,211,gold);box(-277,-199,554,172,teal);
    for(let j=-2;j<=2;j++){
     const x=102*j;beam([x,-34],[x,-111],8,gold);
     for(let i=-1;i<=1;i++)ell(x+24*i,-128,16,43,i?cream:gold,i*.58);
    }
    box(-29,-233,58,66,gold);oval(0,-202,12,17,ink);
  },

  dummyAirfield({ ell, line, ink, wood, cream, shape, beam, wheel, arch, flag, box, oval, local }, t) {
    // The painted ground silhouette extends beyond the plywood wing.
    shape([[-382,-27],[-36,-57],[287,-65],[341,-26],[73,-16],[-43,54],[-193,52],[-98,-11]],'#514736');
    for (const x of [-241,144]) {
      beam([x,-167],[x+15,-48],17);
      beam([x+74,-132],[x+15,-48],12);
      wheel(x+15,-42,39,0);
    }
    shape([[-335,-216],[-368,-381],[-311,-392],[-215,-263],[-123,-234]],wood);
    line([[-322,-371],[-297,-245]],7,'#68391f');
    shape([[-121,-226],[-14,-388],[59,-387],[35,-223]],'#bb7742');
    arch(142,-238,163,95,wood,'#88afb7');
    beam([142,-319],[142,-246],10);
    shape([[-372,-229],[-172,-258],[232,-271],[303,-234],[320,-183],[275,-132],[34,-126],[-259,-177]],'#d59655');
    for (let x=-221;x<260;x+=66) {
      line([[x,-244],[x,-171]],5,'#94532b');
      ell(x,-230,4,4,ink);
    }
    for (let x=36;x<=218;x+=54) box(x,-239,36,33,'#344754',9);
    shape([[-365,-213],[-257,-221],[-326,-165],[-397,-168]],cream);
    shape([[-90,-188],[109,-179],[-120,-57],[-263,-73]],'#efbc77');
    for (let x=-65;x<=55;x+=42) line([[x,-178],[x-145,-81]],5,wood);
    beam([307,-198],[358,-198],24);
    beam([335,-304],[348,-91],16,wood);
    oval(342,-198,18,18,ink);
    local(-424,0,.72,()=>{
      beam([0,0],[0,-384],12);
      flag(0,-384,t,cream);
    });
  },

  listeningTunnel({ ell, curve, sin, box, beam, lamp, local, arch, shape, oval, line, ink, gold, wood }, t) {
    // Successive frames recede towards a single vanishing point in the rock.
    for (const [scale,stone] of [[1,'#604238'],[.72,'#4c3532'],[.49,'#362832'],[.31,'#211e28']]) {
      local(0,-142+142*scale,scale,()=>{
        arch(0,0,719,509,stone,'#151620');
        for (const side of [-1,1]) {
          beam([side*301,0],[side*279,-318],40,wood);
          beam([side*282,-318],[side*161,-426],36,wood);
          beam([side*300,-211],[side*199,-393],18,wood);
        }
        beam([-163,-426],[163,-426],35,wood);
      });
    }
    shape([[-285,11],[-53,-115],[53,-115],[289,11]],'#694838');
    for (const d of [-1,1]) line([[d*211,9],[d*32,-112]],9,'#30292b');
    lamp(-224,0,t,.86);
    // Two brass ground receivers feed separate rubber tubes into the earpieces.
    box(63,-76,251,96,wood);
    for(const d of [-1,1]){
      const x=189+d*74;
      oval(x,-78,52,18,ink);
      box(x-39,-119,78,40,gold,13);
      oval(x,-119,39,12,'#ffe5a1');
      curve([x,-119],[189+d*156,-257],[189+d*43,-238],11,ink);
      beam([189+d*43,-238],[189+d*27,-275],9,gold);
      oval(189+d*27,-275,13,18,ink);
    }
    for(let j=0;j<19;j++){
      const p=(t*.6+j*.11)%1;
      ell(157*sin(j*7)+8*sin(p*9),-416+316*p,3,5,'#bd996a');
    }
  },

  achillesArmor({ line, curve, TAU, sin, cos, ink, wood, gold, red, box, oval, shape, flame, arch }, t) {
    flame(-279,-28,1.81,t);
    oval(119,-188,211,211,wood);oval(119,-188,192,192,gold);oval(119,-188,147,147,red);
    for(let j=0;j<16;j++)oval(119+169*cos(j*TAU/16),-188+169*sin(j*TAU/16),11,11,ink);
    shape([[119,-320],[150,-222],[245,-185],[151,-157],[119,-61],[85,-158],[-9,-185],[87,-217]],gold);
    curve([-310,-201],[-275,-435],[-92,-261],54,red);
    arch(-164,0,251,267,gold,ink);box(-181,-199,34,107,gold);
    const x=107+119*sin(t*3);line([[x-41,-102],[x+31,-259]],17,'#fffbd0aa');
  },

  sirenWax({ g, ell, curve, TAU, sin, wood, gold, cream, oval, beam, planks }, t) {
    planks(-483,-328,966,229,6);beam([-459,-346],[473,-346],26);
    for(let j=0;j<7;j++){const r=143-j*18;g.beginPath();g.arc(-213,-169,r,0,TAU);g.lineWidth=14;g.strokeStyle='#dcb77b';g.stroke();}
    curve([-218,-183],[-48,-158],[-91,27],14,'#dcb77b');
    oval(176,-41,227,79,cream);oval(173,-51,179,52,wood);
    const p=Math.abs(sin(2*t));for(let i=-2;i<=2;i++){const x=174+i*(34+34*p);oval(x,-74-54*p*(1-i*i*.2),31,46,gold);ell(x-8,-87-54*p*(1-i*i*.2),6,13,cream);}
  },

  fimbulwinter({ ell, line, rgba, sin, cos, wood, cream, box, beam }, t) {
    const p=(1-cos(t))*.5;
    ell(-177,-324,97,97,rgba(cream,1-p*.94));
    beam([76,37],[76,-389],83);box(-47,-346,242,71,wood);
    for(let i=0;i<6;i++)line([[44,-226+38*i],[88,-226+38*i]],9,cream);
    for(let j=0;j<4;j++)ell(109*sin(j*6),42-p*214+j*37,307+j*63,69,j%2?cream:'#d9eff6');
    for(let j=0;j<45;j++)ell(443*sin(37*j+t),-481+((164*t+73*j)%543),6,7,cream);
  },

  maatFeather({ ell, sin, cos, gold, cream, red, local, oval, beam, temple }, t) {
    temple(-68,-27,.97,'#e6b264');oval(134,-36,121,53,red);oval(134,-38,82,29,gold);
    const x=249*sin(t*1.5);ell(x,-36,93,17,'#241b3380');
    local(x,-219+89*cos(t*2),.84,()=>{
     for(let j=0;j<12;j++)for(const d of [-1,1])ell(29*d,-162+22*j,23,45+31*sin(j*.3),j%2?cream:'#e2ece2',d*.67);
     beam([0,-199],[0,163],9,gold);
    },.91+.52*sin(t*2));
  },
};
