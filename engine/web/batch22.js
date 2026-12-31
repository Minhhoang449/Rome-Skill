export const batch22 = {
  privateMenagerie({ ell, curve, sin, ink, gold, cream, teal, local, box, oval, shape, beam }, t) {
    for(const d of [-1,1]){box(d*296-38,-202,76,211,cream);oval(d*296,-222,53,53,gold);}
    local(44*sin(t*2),-79,1,()=>{
     for(let j=-6;j<=6;j++)local(0,0,1,()=>{
     oval(0,-174,43,138,'#297851');oval(0,-261,29,38,gold);oval(0,-262,19,27,teal);ell(0,-261,12,15,ink);
     },j*(.23+.015*sin(4*t)));
     for(const d of [-1,1])beam([d*21,15],[d*32,79],9,gold);
     oval(0,-9,71,56,'#196ca2');curve([24,-22],[82,-64],[61,-123],42,'#196ca2');
     oval(62,-124,38,34,'#196ca2');oval(77,-134,10,10,cream);shape([[96,-125],[128,-110],[92,-106]],gold);
    });
  },

  gardenMaze({ ell, sin, gold, red, box, oval, beam, leaves }, t) {
    for(let j=0;j<3;j++)for(const d of [-1,1]){
     const x=d*(181+93*j),y=-146+j*71;box(x-102,y-202,207,203,'#426636',32);
     leaves(x,y-209,.67,t+j,'#659a42');
    }
    for(const d of [-1,1])beam([d*98,0],[d*98,-186],21,gold);
    box(-121,-194,242,87,red,27);box(-124,-86,248,36,gold);oval(0,-149,16,14,gold);
    ell(86*sin(t*2),-111+29*sin(t*4),23,9,'#bfc357',t);
  },

  crownCloset({ gold, cream, red, teal, local, beam, crown, crate, cloth, frame }, t) {
    frame(0,0,697,403);for(let j=0;j<4;j++){
     const x=-279+92*j;cloth(x,-381,79,324,j%2?teal:cream,t+j);beam([x,-254],[x+78,-254],13,gold);
    }
    crate(194,0,259,174,teal);crate(196,-175,204,61,red);
    local(192,-251,.74,()=>crown(0,0,t));
  },

  royalHunt({ ell, curve, sin, ink, wood, cream, red, local, oval, beam, flag, leaves }, t) {
    for(const d of [-1,1]){beam([d*291,0],[d*319,-396],61);leaves(d*311,-378,1.28,t);}
    flag(-173,0,t,red);const x=124+134*sin(t*2);
    local(x,-66+9*sin(12*t),1,()=>{
     curve([-64,-16],[-127,-103],[-128,-67],17,cream);
     for(const d of [-1,1])beam([d*54,7],[d*(52+31*sin(t*12)),62],18,wood);
     oval(0,0,86,37,cream);oval(59,-49,44,47,wood);oval(86,-32,44,22,cream);
     oval(128,-35,11,11,ink);ell(74,-61,6,7,ink);ell(31,-55,18,44,ink,.31);
    },0);
  },

  banquetMachine({ TAU, sin, cos, gold, oval, table, gear, tray }, t) {
    table(0,0,702,179);gear(-78,-93,84,t*1.8);gear(68,-70,63,-t*2.4);
    oval(0,-216,329,59,gold);
    for(let j=0;j<4;j++){const a=t*1.3+j*TAU/4;tray(238*cos(a),-226+35*sin(a),.73+.1*sin(a));}
  },

  servantsHall({ line, sin, ink, wood, gold, cream, local, box, oval, shape, table, lamp, bottle }, t) {
    box(-356,-398,709,141,wood);for(let j=-2;j<=2;j++)local(j*138,-375,1,()=>{
     line([[0,0],[0,36]],8,ink);oval(0,91,13,18,ink);
     shape([[-26,26],[26,26],[49,87],[-49,87]],gold);oval(0,25,27,9,gold);
    },.34*sin(t*12+j));
    table(0,0,652);bottle(-73,-167,.81);for(const d of [-1,1]){oval(d*207,-173,92,14,cream);oval(d*207,-194,61,24,wood);}lamp(63,-163,t,.68);
  },

  purpleCloth({ ell, sin, cos, cream, jar, cloth, drops, frame }, t) {
    frame(0,0,649,429,cream);
    for(let i=-2;i<=2;i++)cloth(i*83-44,-412,92,291+21*sin(i),'#732775',t+i);
    for(let j=-2;j<=2;j++){
     const x=j*82;drops(x,-113,t+j*.13,117,'#71378b',24);ell(x,18,62+14*cos(t+j),17,'#7b367a');
    }
    jar(321,21,1.19,'#723875');
  },

  crownCase({ curve, sin, ink, wood, gold, local, box, oval }, t) {
    box(-307,-409,614,401,wood,28);box(-281,-382,562,342,gold);box(-251,-354,502,291,ink);
    local(135+157*sin(t*2),-207,1,()=>{
     box(-227,-133,454,267,'#9a2450',46);
     for(const d of [-1,1])for(const k of [-1,1])oval(177*d,88*k,13,13,gold);
     curve([-99,0],[0,65],[99,0],12,'#631e3a');
    });
    box(-354,-56,708,89,wood);box(-47,-62,94,74,gold);oval(0,-28,13,16,ink);
  },

  laurelWreath({ ell, TAU, sin, gold, cream, local, box }, t) {
    for(let i=0;i<4;i++)box(-465,-263+i*79,260+i*165,83,cream);box(-388,-443,107,177,cream);
    const p=(t*.47)%1;local(-191+p*561,-342+252*p-29*Math.abs(sin(p*12)),1,()=>{
     for(let i=0;i<22;i++)local(0,0,1,()=>{ell(0,-92,38,16,i%2?'#35703a':'#73923e',.51);ell(0,-92,21,2,gold,.51);},i*TAU/22);
    },t*3);
  },

  mimirWell({ ell, sin, ink, cream, teal, box, oval, beam, leaves, ripple }, t) {
    beam([-312,0],[-303,-461],91);beam([-308,-308],[69,-438],38);leaves(53,-437,1.63,t);
    box(-293,-187,586,198,'#7d7882',62);
    for(let j=-2;j<=2;j++)box(j*109-53,-123,106,113,'#918890',19);
    oval(0,-177,311,128,'#ac9c92');oval(0,-178,269,99,'#184757');
    const x=49*sin(t);oval(x,-174,119,51,cream);oval(x,-174,51,51,teal);oval(x,-174,23,33,ink);ell(x+9,-188,9,12,cream);ripple(x,-179,t,205);
  },
};
