// Shared stages for actor shots and empty cutaways. Coordinates are relative to the floor.
import { g, P, vgrad, rr, ell, poly, line, curve, glow, back, put, front, dof, hsh, rgba, shade, TAU } from './core.js';
import { jeep } from './ww2_world.js';
import { historyScenes } from './history_catalog.js';

import { drawings } from './collection.js';
import { stage } from './stage.js';

const ink = '#302337', wood = '#ac5933', gold = '#ffc456', cream = '#ffebbb', red = '#b83440', teal = '#217977';
const sin = Math.sin, cos = Math.cos;
const scenes = Object.fromEntries(historyScenes.map(s => [s.id, s]));

function local(x, y, scale, draw, angle = 0) {
  g.save(); g.translate(x, y); g.rotate(angle); g.scale(scale, scale); draw(); g.restore();
}
function box(x,y,w,h,c,r=4) {
  rr(x-4,y-4,w+8,h+8,r+4,ink); rr(x,y,w,h,r,c);
  if (h > 16) rr(x+3,y+3,w-6,5,2,rgba(cream,0.32));
}
function oval(x,y,w,h,c) {
  ell(x,y,w+5,h+5,ink); ell(x,y,w,h,c);
}
function shape(pts,c) {
  poly(pts,c); line([...pts,pts[0]],6,ink);
}
function beam(a,b,w=28,c=wood) {
  line([a,b],w+9,ink); line([a,b],w,c);
  for (const [x,y] of [a,b]) ell(x,y,5,5,ink);
}
function wheel(x,y,r,a) {
  local(x,y,1,()=>{
    for(let i=0;i<8;i++) beam([0,0],[r*cos(i*TAU/8),r*sin(i*TAU/8)],10);
    g.beginPath(); g.arc(0,0,r,0,TAU); g.lineWidth=24; g.strokeStyle=ink; g.stroke();
    g.lineWidth=13; g.strokeStyle=wood; g.stroke(); oval(0,0,13,13,gold);
  },a);
}
function jar(x,y,s,c=wood) {
  local(x,y,s,()=>{
    for(const d of [-1,1]) curve([d*24,-140],[d*96,-154],[d*39,-74],13,ink);
    oval(0,-79,52,67,c); box(-26,-155,52,39,c); box(-36,-168,72,16,ink);
    box(-25,-15,50,12,ink);
    for(const dy of [-99,-60]) rr(-50,dy,100,7,0,ink);
    for(let i=-2;i<=2;i++) poly([[i*18,-90],[i*18+8,-79],[i*18,-67],[i*18-8,-79]],cream);
    ell(-31,-111,9,5,rgba(cream,0.5),-0.7);
  });
}
function vat(x,y,s,t,liquid) {
  local(x,y,s,()=>{
    box(-143,-151,286,146,wood,22);
    for(let k=-3;k<=3;k++) line([[k*37,-135],[k*36,-8]],4,'#76382a');
    for(const dy of [-103,-42]) box(-147,dy,294,16,'#59656a');
    oval(0,-146,146,31,'#6d3424'); ell(0,-145,134,23,liquid);
    for(let k=0;k<13;k++) {
      const x=sin(k*9)*116;
      ell(x,-155+sin(t*3+k)*5,9+k%6,7+k%6,cream);
    }
  });
}
function vapor(x,y,t,c='#fff6e2') {
  for(let i=0;i<7;i++){
    const p=(t*0.48+i/7)%1;
    ell(x+sin(p*7+i)*44,y-p*192,18+p*32,12+p*23,rgba(c,0.55*(1-p)));
  }
}
function flame(x,y,s,t) {
  local(x,y,s,()=>{
    glow(0,-42,180,'#ff862b',0.8);
    for(let i=-2;i<=2;i++){
      const h=118-Math.abs(i)*27+sin(t*9+i*4)*21;
      const a=i*23;
      poly([[a-30,0],[a+sin(t*5+i)*18,-h],[a+30,0]],'#ff6225');
      ell(a,-14,23,26,'#ffb624');
    }
    ell(0,-20,33,31,'#ffeb76');
  });
}
function temple(x,y,s,c=cream) {
  local(x,y,s,()=>{
    box(-322,-26,644,30,c);
    for(let k=-3;k<=3;k++){
      const x=k*90;
      box(x-22,-259,44,226,c);
      for(let j=-1;j<=1;j++) rr(x+j*12-3,-248,6,202,3,shade(c,-0.22));
      for(const a of [-270,-45]) box(x-33,a,66,18,c);
    }
    box(-335,-298,670,29,red);
    for(let i=-10;i<=10;i++) rr(i*31-6,-293,12,20,2,gold);
    shape([[-360,-300],[0,-428],[360,-300]],c);
    poly([[-273,-319],[0,-405],[273,-319]],teal);
    oval(0,-357,26,26,gold);
  });
}
function castle(x,y,s,c) {
  local(x,y,s,()=>{
    box(-280,-190,560,200,c);
    for(const dx of [-240,0,240]){
      const top=dx===0?-340:-250;
      box(dx-55,top,110,12-top,c);
      for(let i=-1;i<=1;i++) box(dx+i*42-14,top-31,28,33,c);
      for(let i=0;i<3;i++) rr(dx-9,top+36+i*64,18,39,8,ink);
    }
    rr(-53,-123,106,170,49,ink);
  });
}

const skies = {
  town:['#6094bb','#ffe4a1','#bf8150'], villa:['#71b7c9','#fff1bc','#d28959'],
  polis:['#288ec0','#fde9ac','#deb682'], rain:['#394961','#97a898','#745242'],
  fort:['#ab5955','#ffd074','#a77541'], sand:['#38acbf','#ffe994','#edb869'],
  snow:['#425074','#ecdfdc','#becfdd'], river:['#283452','#9196a2','#42838a'],
  cloud:['#543e88','#ffa481','#c4afdf'], maze:['#211936','#b95738','#824536'],
  tomb:['#112639','#266675','#285353'], fjord:['#165381','#f7b89e','#4897a5'],
  hall:['#381f38','#ce6137','#85422f'], vault:['#16283c','#709eb8','#476577'],
};
function backdrop(kind,t,id) {
  const [sky,haze,floor]=skies[kind];
  const storm=['rain','river','snow'].includes(kind);
  const inside=['maze','tomb','hall','vault'].includes(kind);
  back(()=>{
    P.rr(-3000,-1500,6000,2400,0); vgrad(-690,75,sky,haze);
    if(!storm && !inside){
      glow(449,-348,248,'#ffe693',0.67); ell(449,-348,76,76,cream);
    }
    for(let i=-4;i<=4;i++){
      const x=i*422+sin(t*0.17+i)*58,y=-404+sin(i*18)*148;
      for(let j=-2;j<=2;j++) ell(x+j*72,y,110,60-Math.abs(j)*22,rgba(storm?'#36435a':'#fff5de',0.23));
    }
  },{par:0.2});
  back(()=>{
    for(let i=-6;i<=6;i++){
      const x=i*418, y=-100-hsh(i)*260;
      shape([[x-462,76],[x,y],[x+434,76]],shade(sky,0.17));
      if(['snow','fjord','cloud'].includes(kind)) poly([[x-142,y+(76-y)*0.31],[x,y],[x+139,y+(76-y)*0.32],[x+35,y+62],[x-14,y+92],[x-53,y+54]],cream);
    }
    if(kind==='polis'||kind==='villa') temple(-510,-48,0.68,'#e7c491');
    if(kind==='town'||id==='siegeFail'||kind==='fjord') castle(512,-38,0.8,shade(floor,0.16));
    if(id==='woodenHorse') {
      for(let i=-6;i<=6;i++){
        const x=i*233, top=i%3===0?-243:-158;
        box(x,top,232,220-top,'#bb6442');
        for(let j=0;j<4;j++) box(x+8+j*58,top-27,34,29,'#cc8253');
        for(let j=0;j<4;j++) rr(x+2,top+38+j*47,228,3,0,'#87462f');
        if(i%3===0) for(const dx of [44,111,174]) rr(x+dx,top+28,15,51,5,ink);
      }
    }
    if(kind==='sand') for(const [x,h] of [[-545,357],[-843,189],[632,260]]){
      shape([[x-h,20],[x,-h],[x+h,20]],'#efb454');
      poly([[x,-h],[x+49,20],[x+h,20]],'#b86b3d');
    }
    if(kind==='river') for(let i=0;i<4;i++){
      const w=202-i*28,y=-63-i*86;
      box(515-w/2,y,w,90,red);
      shape([[515-w,y+10],[515,y-68],[515+w,y+10]],ink);
    }
  },{par:0.45});
  back(()=>{
    if(inside){
      for(let row=0;row<10;row++) for(let i=-7;i<=7;i++){
        const x=i*214+(row%2)*107;
        box(x,12-row*100,208,95,shade(sky,hsh(row*71+i)*0.15),8);
      }
      for(const x of [-880,-504,504,880]){
        box(x-57,-900,114,955,shade(floor,0.22));
        for(const y of [-428,-390,-45]) box(x-74,y,148,26,gold);
        if(kind==='hall'){
          shape([[x-85,-744],[x+85,-744],[x+85,-238],[x,-150],[x-85,-238]],red);
          poly([[x,-372],[x+46,-303],[x,-232],[x-46,-303]],gold);
        }
        box(x-12,-114,24,95,wood); flame(x,-122,0.63,t+x);
      }
    } else if(kind==='villa'||kind==='town'||kind==='polis'){
      for(const x of [-945,-704,593,844]){
        const top=-195-77*hsh(x);
        box(x-112,top,224,52-top,'#e9b574');
        shape([[x-134,top],[x,top-98],[x+134,top]],kind==='town'?wood:red);
        for(let j=-3;j<=3;j++) line([[x+j*31,top-3],[x+j*19,top-50]],3,'#792e2d');
        if(kind==='town') {
          for(const d of [-1,1]) beam([x+d*100,top],[x+d*100,27],10);
          beam([x-102,-128],[x+102,-128],10);
        }
        box(x-38,-108,76,154,wood);
        for(const d of [-1,1]) {
          box(x+d*69-18,-187,36,43,teal);
          rr(x+d*69-2,-186,4,42,1,ink);
          rr(x+d*69-21,-166,42,4,1,ink);
        }
        oval(x+21,-47,4,4,gold);
      }
    } else if(kind==='cloud'){
      for(let i=-9;i<=9;i++) ell(i*134,7+sin(i+t)*23,166,101,'#ffe1db');
    } else if(kind==='sand'){
      for(const x of [-715,641,781]){
        beam([x,60],[x-37,-255],32);
        for(let j=-3;j<=3;j++) ell(x-37+j*39,-251+Math.abs(j)*15,96,23,j%2?teal:'#568541',j*0.25+0.04*sin(t+x));
      }
    } else if(id!=='woodenHorse') {
      for(let i=-13;i<=13;i++){
        const x=i*121,h=84+hsh(i)*193;
        for(let j=0;j<3;j++){
          const y=36-j*h/4;
          poly([[x-79+j*11,y],[x,y-h/2],[x+79-j*11,y]],j%2?'#255054':'#316468');
        }
      }
    }
  },{par:0.88});
  back(()=>{
    P.rr(-3000,32,6000,1300,0); vgrad(32,545,floor,shade(floor,-0.33));
    for(let i=0;i<100;i++){
      const x=hsh(i*3)*3600-1800,y=48+hsh(i+73)*518;
      ell(x+sin(t+i)*(kind==='river'||kind==='fjord'?19:0),y,12+hsh(i)*67,3,rgba(cream,0.25));
    }
    if(kind==='hall'){
      shape([[-190,32],[190,32],[837,835],[-837,835]],'#982436');
      for(const d of [-1,1]) line([[d*168,32],[d*773,835]],10,gold);
    } else if(inside||kind==='polis'||kind==='villa'){
      for(let i=-11;i<=11;i++) line([[i*111,34],[i*430,850]],3,rgba(ink,0.36));
      for(const y of [65,125,217,364,584]) line([[-3000,y],[3000,y]],4,rgba(ink,0.38));
    }
  },{par:1});
  front(()=>{
    for(const d of [-1,1]){
      for(let j=0;j<7;j++){
        const x=d*(647+j*64),y=369-j*29;
        if(inside) box(x-54,y,108,370,shade(floor,-0.58));
        else if(kind==='cloud') ell(x,y,196,104,'#f7ced4');
        else if(['sand','town','villa','polis','river','fjord'].includes(kind)) {
          const c=shade(kind==='sand'?teal:'#38705b',-0.3+j*0.025);
          ell(x,y,43,156,c,d*(j*0.24-0.88+sin(t+j)*0.04));
          ell(x,445,111,84,c);
        } else ell(x,y+89,145,115,shade(floor,-0.38));
      }
    }
  },{par:1.25,blur:10});
}

function scales(t,heart) {
  const angle=sin(t*2)*0.16;
  box(-116,-40,232,40,gold); box(-13,-349,26,312,gold);
  beam([-245*cos(angle),-325-245*sin(angle)],[245*cos(angle),-325+245*sin(angle)],19,gold);
  oval(0,-325,21,21,red);
  for(const d of [-1,1]){
    const x=d*245*cos(angle), y=-325+d*245*sin(angle);
    for(const dx of [-101,101]) line([[x,y],[x+dx,y+185]],6,ink);
    oval(x,y+191,111,22,gold);
    if(!heart) jar(x,y+188,0.7,d>0?red:teal);
    else if(d===1){
      ell(x,y+133,22,65,cream,0.44);
      line([[x-24,y+182],[x+22,y+78]],4,ink);
      for(let j=0;j<4;j++) line([[x-15+j*7,y+158-j*15],[x-27+j*7,y+134-j*15]],3,ink);
    } else {
      shape([[x-48,y+125],[x,y+181],[x+48,y+125],[x+28,y+95],[x,y+114],[x-32,y+91]],red);
    }
  }
}
function crown(x,y,t) {
  local(x,y,1,()=>{
    shape([[-76,-84],[-35,-40],[0,-103],[39,-40],[79,-84],[64,-6],[-65,-6]],gold);
    box(-67,-19,134,22,gold);
    for(const a of [-47,0,47]) oval(a,-10,8,8,a?teal:red);
    glow(0,-95,48,'#ffed92',0.52+sin(t*4)*0.28);
  },0.12+sin(t*3)*0.045);
}
const subjects = {
  pillory(t) {
    for(const x of [-210,210]) box(x-23,-365,46,365,wood);
    box(-309,-331,618,150,'#ca763e');
    line([[-309,-256],[309,-256]],6,ink);
    for(const x of [-172,0,172]) oval(x,-256,x?32:60,x?32:60,ink);
    for(const x of [-270,270]) box(x-14,-342,28,174,'#52616a');
    for(let i=0;i<3;i++){
      const p=(t*0.77+i/3)%1, x=-850+980*p,y=-185-215*sin(p*2.9);
      if(p<0.97){oval(x,y,29,25,'#ed3831'); ell(x-7,y-23,19,7,teal,p*8);}
      else ell(98,-247,45,30,red);
    }
    for(const x of [-90,126,239]) ell(x,3,51,13,red);
  },
  fullery(t) {
    for(const x of [-390,390]) beam([x,0],[x,-426]);
    curve([-390,-397],[0,-282],[390,-397],7,ink);
    for(let i=-2;i<=2;i++) {
      const x=i*139,y=-340-i*i*7;
      local(x,y,1,()=>{
        box(-58,0,116,153,i%2?cream:teal);
        for(const a of [119,135]) rr(-55,a,110,7,0,red);
      },sin(t*3+i)*0.12);
    }
    vat(-178,0,1.05,t,'#82dfe6'); vat(155,0,0.87,t,teal);
  },
  court(t) {scales(t,false); for(const d of [-1,1]) jar(d*408,0,1.1);},
  mudJeep(t) {
    ell(0,0,454,44,'#452e31');
    for(const x of [-200,196]){
      for(let j=0;j<7;j++){
        const a=t*8+j*TAU/7;
        ell(x+27*cos(a),-64+27*sin(a),5,5,'#a39872');
      }
      ell(x,-12,118,23,'#69402b');
      for(let j=0;j<8;j++){
        const p=(t*2+j/8)%1;
        ell(x-82-153*p,-20-118*sin(p*3.14),12*(1-p)+3,8,'#513129');
      }
    }
    vapor(279,-243,t,'#cfcfc0');
  },
  siegeFail(t) {
    beam([-310,-72],[243,-72],47);
    for(const d of [-1,1]) beam([d*191,-72],[0,-315],43);
    beam([-217,-396],[60,-293],31);
    box(-269,-391,110,132,'#80716d');
    wheel(-222,-71,64,0); wheel(329+sin(t)*64,-71,61,sin(t));
    local(65,-285,1,()=>{
      beam([0,0],[263,0],30); oval(261,-9,56,20,wood);
    },1.21+sin(t*3)*0.18);
    oval(0,-315,22,22,gold);
  },
  woodenHorse(t) {
    for(const x of [-147,-70,78,154]) beam([x,-54],[x-17,-202],36);
    beam([-292,-53],[287,-53],37);
    for(const x of [-202,194]) wheel(x,-44,43,0);
    shape([[-203,-153],[-213,-312],[96,-312],[158,-459],[203,-416],[257,-453],[248,-396],[332,-345],[303,-286],[218,-313],[182,-150]],wood);
    for(let i=0;i<4;i++) line([[-198,-181-i*35],[182,-181-i*35]],5,'#743226');
    box(-82,-284,135,114,'#864129'); beam([-77,-176],[48,-276],13);
    oval(233,-365,12,12,gold);
    for(let i=0;i<5;i++) curve([-203,-293],[-322,-315],[-274+i*8,-127+sin(t*2)*14],11,ink);
    for(let i=0;i<10;i++) line([[103+i*5,-311-i*12],[69+i*5,-324-i*12]],9,ink);
  },
  desertWell(t) {
    for(const d of [-1,1]) beam([d*180,0],[d*180,-403],35);
    beam([-240,-398],[235,-398],32); wheel(0,-358,52,sin(t)*1.2);
    const y=-207+sin(t)*66;
    line([[50,-358],[50,y]],7,ink); vat(50,y+61,0.43,t,teal);
    for(let r=0;r<3;r++) for(let j=-2;j<=2;j++) box(j*87-43,-42-r*44,85,42,r%2?'#cc8956':'#efb672',8);
    jar(311,0,1.15);
  },
  winterCamp(t) {
    shape([[-475,-9],[-171,-395],[257,-9]],'#ae6340');
    shape([[-360,-9],[-171,-344],[71,-9]],ink);
    line([[-466,-20],[-171,-397],[246,-20]],21,'#e2f0ff');
    for(const d of [-1,1]) beam([-176+d*298,0],[-176-d*58,-434],14);
    for(const a of [-1,1]) beam([280-a*106,0],[280+a*103,-36],25);
    flame(280,-33,1.47,t); vapor(280,-151,t);
  },
  floodBridge(t) {
    for(const d of [-1,1]) local(d*215,-21,1,()=>{
      for(const x of [0,351]) beam([d*x,40],[d*x,-229],28,red);
      beam([0,-213],[d*485,-213],24,red);
      beam([-d*125,-72],[d*561,-72],52,wood);
      for(let j=0;j<5;j++) beam([d*(37+j*66),-185],[d*(37+j*66),-86],11);
    },d*(sin(t*3)*0.04-0.21));
    for(let j=0;j<4;j++){
      const x=((t*227+j*402)%1630)-815;
      beam([x,16+j*23],[x+123,27+j*23+sin(t*4)*9],18);
    }
  },
  olympus(t) {
    for(const d of [-1,1]){
      const k=Math.max(0,sin(t*3+d)*4-2.85);
      local(529*d,-514,1,()=>{
        g.globalAlpha*=k*0.79;
        glow(0,120,217,'#fffbc0',0.8);
        shape([[0,0],[-106,203],[-30,191],[-98,378],[55,148],[-16,158],[64,0]],'#fff099');
      });
    }
    temple(0,-6,1.1);
    for(let i=-4;i<=4;i++) ell(i*128,46+sin(t+i)*14,131,52,'#ffebdd');
  },
  labyrinth(t) {
    box(-183,-420,366,435,ink); box(-232,-449,464,39,'#cd7446');
    for(const d of [-1,1]) local(d*256,-214,1,()=>{
      g.scale(d,1);
      for(const y of [-192,11]) line([[-49,y],[138,y],[138,y+174],[-49,y+174],[-49,y+48],[86,y+48],[86,y+121],[0,y+121],[0,y+94]],23,gold,'butt');
    });
    const x=200+sin(t)*85;
    curve([0,-100],[-249,42],[x,-14],9,'#ff4842');
    local(x,-46,1,()=>{
      oval(0,0,51,51,red);
      for(let i=-2;i<=2;i++) curve([-35,i*14],[0,i*14-32],[35,i*14],5,'#ff956b');
    },sin(t)*1.7);
  },
  duat(t) {
    oval(0,-350,106,106,gold);
    for(const d of [-1,1]) for(let i=0;i<9;i++) {
      const x=d*(91+i*32);
      shape([[x,-382],[x+d*47,-409-i*3],[x+d*16,-310-i*5],[x-d*15,-304-i*5]],i%2?teal:gold);
    }
    scales(t,true);
  },
  bifrost(t) {
    for(let i=0;i<6;i++) curve([-890,117],[-20,-916+i*49],[870,108],28,['#ef5555','#fa9142','#ffe55f','#66cc9c','#48abc9','#8774da'][i]);
    castle(0,-3,0.84,'#dd9742');
    for(let i=0;i<14;i++){
      const p=(i/14+t*0.19)%1;
      glow(-890+1760*p,117-1930*p*(1-p),36,'#fff5b2',0.9);
    }
  },
  bakery(t) {
    g.save(); g.beginPath(); g.rect(-396,-410,562,304); g.clip();
    oval(-117,-133,259,245,'#bb5636'); g.restore();
    box(-384,-126,534,126,'#ad4c30');
    for(let i=0;i<=12;i++) local(-117,-122,1,()=>{
      box(-21,-183,42,63,'#e7a054');
    },(i-6)*0.25);
    rr(-239,-256,244,227,109,ink); rr(-239,-132,244,84,0,ink);
    flame(-117,-66,1.25,t);
    box(108,-116,311,110,wood);
    for(let i=0;i<3;i++){
      const x=166+i*97;
      oval(x,-144,51,36,'#ec983e');
      for(let j=-1;j<=1;j++) ell(x+j*19,-151,5,20,cream,0.4);
    }
    vapor(234,-165,t);
  },
  pottery(t) {
    box(-75,-107,150,107,wood); oval(0,-112,194,31,wood);
    jar(0,-127,1.72);
    for(let i=0;i<5;i++){
      const a=t*3+i*TAU/5;
      if(cos(a)>0) ell(sin(a)*172,-108+cos(a)*19,7,4,gold);
    }
    for(const x of [-350,-226,274,409]) jar(x,0,1+0.48*cos(x),x>0?teal:red);
  },
  brewery(t) {
    vat(0,0,1.55,t,'#f2bc51');
    beam([15,-228],[121+sin(t*3)*38,-441],23);
    jar(340,0,1.5);
    for(let i=0;i<14;i++){
      const x=-360+sin(i)*72;
      line([[x,-74],[x+i*4,-266-sin(i)*34]],6,wood);
      ell(x+i*4,-266-sin(i)*34,10,41,gold,-0.16);
    }
    vat(-338,0,0.69,t,gold);
  },
  royalBath(t) {
    vat(-71,0,1.9,t,'#8aced3'); vapor(-34,-300,t);
    box(-242,-291,133,212,cream,16);
    for(const y of [-133,-110]) rr(-239,y,126,9,2,red);
    jar(317,0,1.22,gold); crown(312,-208,t);
    for(let i=0;i<9;i++){
      const p=(i/9+t*0.29)%1;
      ell(135+sin(i*4+p*5)*51,-290-p*180,13,13,rgba('#beefff',1-p));
    }
  },
  throne(t) {
    box(-164,-418,328,379,gold,74); box(-137,-393,274,303,red,52);
    for(let i=-1;i<=1;i++) for(let j=0;j<3;j++) oval(i*79,-340+j*67,6,6,gold);
    for(const x of [-177,177]) {
      box(x-28,-182,56,186,gold); oval(x,-185,34,33,gold);
    }
    box(-172,-119,344,74,'#d93e4c',20); crown(23,-128,t);
    for(const d of [-1,1]) {
      jar(d*350,0,1.1,gold);
      for(let j=0;j<5;j++) ell(d*350+j*12-24,-237+sin(t+j)*7,14,63,j%2?teal:cream,(j-2)*0.28);
    }
  },
  icehouse(t) {
    wheel(186,-409,55,sin(t)*1.2);
    const block=(x,y)=>{
      box(x,y,187,105,'#71c9e1',12);
      poly([[x+14,y+79],[x+69,y+12],[x+106,y+12],[x+37,y+91]],'#d7f7ff');
      line([[x+154,y+4],[x+131,y+38],[x+158,y+62]],5,teal);
    };
    for(const [x,y] of [[-417,-104],[-219,-104],[-315,-216]]) block(x,y);
    const y=-202+sin(t*1.8)*82;
    line([[238,-410],[238,y]],8,gold);
    block(145,y);
    line([[238,y-24],[131,y+100],[343,y+100],[238,y-24]],9,wood);
    vapor(-215,-194,t,'#b5eaff');
  },
};

// Props are drawn in local coordinates, with the floor at zero.
function table(x=0,y=0,w=531,h=144,c=wood) {
  for(const d of [-1,1]) box(x+d*(w/2-36)-17,y-h,34,h,c);
  box(x-w/2,y-h-22,w,32,c);
  box(x-w/2+18,y-h+13,w-36,27,shade(c,-.27));
}
function crate(x,y,w=169,h=134,c=wood) {
  box(x-w/2,y-h,w,h,c);
  for(let j=1;j<5;j++) rr(x-w/2+j*w/5,y-h,4,h,0,ink);
  for(const a of [y-h,y-17]) box(x-w/2,a,w,17,c);
  beam([x-w/2+12,y-12],[x+w/2-12,y-h+12],13,c);
}
function arch(x,y,w,h,c=wood,open=ink){
  box(x-w/2,y-h,w,h,c,w*.32);
  box(x-w*.39,y-h*.89,w*.78,h*.89,open,w*.31);
  box(x-w*.57,y-12,w*1.14,24,c);
}
function lamp(x,y,t,s=1){
  local(x,y,s,()=>{
    glow(0,-65,188,gold,.46+.1*sin(t*5));
    box(-38,-106,76,100,gold,10);
    shape([[-53,-109],[0,-155],[53,-109]],ink);
    ell(0,-51,14,27,cream);box(-44,-12,88,15,ink);
  });
}
function cloth(x,y,w,h,c,t){
  const sway=sin(t*2+x)*13;
  shape([[x,y],[x+w,y],[x+w+sway,y+h],[x+w*.55,y+h-12],[x+sway,y+h]],c);
  for(let i=1;i<5;i++) line([[x+w*i/5,y+6],[x+w*i/5+sway,y+h-22]],5,shade(c,-.17));
}
function bottle(x,y,s=1,c=teal){
  local(x,y,s,()=>{
    box(-33,-97,66,96,c,16);box(-14,-138,28,43,c);box(-18,-152,36,14,wood);
    rr(-23,-72,8,46,4,rgba(cream,.67));rr(-33,-39,66,16,2,gold);
  });
}
function drops(x,y,t,len=173,c='#96dfea',w=56){
  for(let j=0;j<12;j++){
    const p=(t*1.25+j/12)%1;
    ell(x+(hsh(j)-.5)*w,y+p*p*len,5,6+6*p,c);
  }
}
function gear(x,y,r,a){
  local(x,y,r/100,()=>{
    for(let i=0;i<12;i++) local(0,0,1,()=>box(-10,-117,20,27,gold),i*TAU/12);
    wheel(0,0,91,0);
  },a);
}
function paper(x,y,w=150,h=101,a=0){
  local(x,y,1,()=>{box(-w/2,-h,w,h,cream);oval(w*.27,-h*.24,12,12,red);},a);
}
function rack(x,y,w,h,c=wood) {
  for(const d of [-1,1]) box(x+d*w/2-13,y-h,26,h,c);
  for(let j=0;j<=3;j++) box(x-w/2-19,y-h+j*h/3-14,w+38,19,c);
}
function sack(x,y,s=1,c='#cc9555'){
  local(x,y,s,()=>{
    oval(0,-69,73,71,c);
    shape([[-48,-177],[42,-166],[17,-121],[-20,-121]],c);
    box(-29,-136,57,13,wood);
    curve([-19,-118],[-57,-101],[-51,-48],6,cream);
    for(let k=0;k<4;k++)line([[29,-99+k*17],[52,-89+k*17]],4,ink);
  });
}
function bucket(x,y,s=1,c=wood){
  local(x,y,s,()=>{
    shape([[-69,-111],[68,-111],[51,0],[-51,0]],c);
    for(const a of [-85,-22]) box(-59,a,118,11,'#69717a');
    oval(0,-112,68,14,ink);ell(0,-109,57,8,'#70bbc0');
    curve([-61,-104],[0,-247],[60,-104],7,ink);
  });
}
function coin(x,y,r=22){
  oval(x,y,r,r,gold);ell(x,y,r*.72,r*.72,'#d57e25');
  poly([[x,y-r*.6],[x+r*.44,y],[x,y+r*.6],[x-r*.44,y]],cream);
}
function planks(x,y,w,h,n,c=wood){
  box(x,y,w,h,c);
  for(let i=0;i<n;i++){
    const a=y+h*(i+.5)/n;
    line([[x,a+h/n/2],[x+w,a+h/n/2]],4,ink);
    for(const dx of [12,w-12])ell(x+dx,a,4,4,ink);
    ell(x+w*(.22+.55*hsh(i)),a,19,3,shade(c,-.27));
  }
}
function tray(x,y,s=1){
  local(x,y,s,()=>{
    oval(0,-6,128,19,gold);box(-16,-120,32,24,gold);
    g.beginPath();g.arc(0,-15,89,Math.PI,TAU);g.closePath();
    g.fillStyle='#bac5c8';g.fill();g.strokeStyle=ink;g.lineWidth=7;g.stroke();
    curve([-68,-41],[-61,-72],[-24,-79],9,cream);
  });
}
function flag(x,y,t,c=red){
  beam([x,y],[x,y-354],12);
  cloth(x,y-344,133,106,c,t);oval(x,y-365,12,12,gold);
}
function frame(x,y,w,h,c=wood){
  for(const d of [-1,1])beam([x+d*w/2,y],[x+d*w/2,y-h],28,c);
  beam([x-w/2-35,y-h],[x+w/2+35,y-h],35,c);
  for(const d of [-1,1])beam([x+d*w/2,y-h+83],[x+d*(w/2-82),y-h],17,c);
}
function leaves(x,y,s,t,c='#4f8541'){
  local(x,y,s,()=>{
    for(let j=-3;j<=3;j++)ell(j*33,14*Math.abs(j),68,31,shade(c,j*.06),j*.36+.05*sin(t+j));
  });
}
function ripple(x,y,t,w=148){
  for(let j=0;j<3;j++){
    const phase=t*.62+j/3;
    const p=phase-Math.floor(phase);
    g.beginPath();g.ellipse(x,y,2+w*p,2+w*p*.19,0,0,TAU);
    g.strokeStyle=rgba('#c7faff',.93*(1-p));g.lineWidth=5;g.stroke();
  }
}
function roll(x,y,w,c=cream){
  box(x-w/2,y-62,w,62,c,18);oval(x+w/2,y-31,26,32,c);oval(x+w/2,y-31,11,14,wood);
}
const art={sack,bucket,coin,planks,tray,flag,frame,leaves,ripple,roll,
  g,rr,ell,poly,line,curve,glow,hsh,rgba,shade,TAU,sin,cos,ink,wood,gold,cream,red,teal,
  local,box,oval,shape,beam,wheel,jar,vat,vapor,flame,temple,castle,scales,crown,table,crate,arch,lamp,
  cloth,bottle,drops,gear,paper,rack};
export function historySet(id,t,o={}) {
  if (drawings[id]) {
    const scene=scenes[id], actor=o.actors;
    if(o.dof) dof(o.dof);
    stage(scene,t,o,art);
    const x=o.x??0, y=actor?112:151;
    put(y,()=>{
      ell(x,y+5,actor?303:428,35,rgba(ink,.25));
      local(x,y,actor?.86:1.09,()=>drawings[id](art,t));
    });
    return;
  }
  const {setting}=scenes[id];
  if(o.dof) dof(o.dof);
  backdrop(setting,t,id);
  const x=o.x ?? 0, y=112;
  if (o.actors && (setting==='river'||setting==='fjord')) {
    put(136,()=>{
      for(let j=0;j<9;j++) {
        const a=-990+j*150;
        shape([[a+90,128],[a+233,128],[a+150,730],[a,730]],j%2?wood:'#834426');
        for(const b of [147,235,403]) ell(a+123-(b-128)*0.14,b,6,4,ink);
      }
    });
  }
  if(id==='mudJeep') jeep(x+sin(t*18)*3,y,1.02);
  put(y+1,()=>{
    ell(x,y+7,392,42,rgba(ink,0.24));
    local(x,y,1,()=>subjects[id](t));
  });
  if(['rain','river','snow'].includes(setting)) front(()=>{
    const snow=setting==='snow';
    for(let i=0;i<64;i++){
      const x=hsh(i)*3000-1500+sin(t+i)*28, y=((hsh(i*15)*1800+t*(snow?101:780))%1800)-900;
      if(snow) ell(x,y,5,5,'#fff');
      else line([[x,y],[x-12,y+43]],3,'rgba(215,240,255,0.55)');
    }
  },{par:1.25,blur:0});
}
