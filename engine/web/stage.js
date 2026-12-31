import { rooms } from './room_layouts.js';
import { g, P, vgrad, glow, back, front, ell, rr, line, poly, hsh, rgba, shade } from './core.js';

const palettes={
  dawn:['#775587','#ffce91','#ffe898'],day:['#368ab5','#fff0c0','#fff3bc'],
  dusk:['#633b73','#ff9051','#ffc951'],night:['#10182e','#42628c','#d5ecff']
};

function weatherPass(weather,t) {
  if(weather==='fog'){
    for(let i=0;i<8;i++) ell(510*i-1800+140*Math.sin(i+t*.32),32-i%3*93,648,128,'rgba(226,238,238,.23)');
  }
  if(weather==='rain'||weather==='snow'){
    const snow=weather==='snow';
    for(let i=0;i<86;i++){
      const y=(hsh(i*71)*1540+t*(snow?113:821))%1540-770;
      const x=hsh(i*17)*3160-1580+(snow?Math.sin(t+i)*24:-y*.21);
      if(snow) ell(x,y,3+i%4,3+i%4,'#fafaff');
      else line([[x,y],[x-11,y+54]],3,'rgba(201,229,255,.68)');
    }
  }
}

function drawInterior(room,art,t,seed) {
  const {x,y,width:w,height:h,material,wall}=room;
  const {box,beam,ink,wood,cream,gold,shape,cloth,oval,flame}=art;
  const trim=shade(wall,-.42);
  const metal=['steel','port'].includes(material);
  const stone=['brick','arcade','tile','gallery','fresco'].includes(material);
  const cave=['lava','underworld'].includes(material);
  const drapes=['velvet','silk','gallery'].includes(material);
  g.save();
  g.beginPath();
  g.rect(-3000,-1600,6000,2000);
  g.rect(x,y,w,h);
  g.clip('evenodd');
  rr(-3000,-1600,6000,2000,0,wall);
  if(cave){
    for(let j=0;j<80;j++){
      const a=hsh(j+seed)*2860-1430,b=-hsh(j+7)*752;
      ell(a,b,149,91,shade(wall,hsh(j)*.27-.22));
    }
  } else if(stone){
    const size=material==='brick'?62:114;
    for(let j=0;j<14;j++){
      const top=-j*size;
      rr(-1800,top,3600,5,0,trim);
      for(let k=-9;k<=9;k++) rr((2*k+j%2)*size,top,5,size,0,trim);
    }
  } else if(material==='logs'||material==='roost'||material==='rafters'){
    for(let j=0;j<12;j++) art.planks(-1660,-j*87,3320,86,1,shade(wall,.04*(j%3)));
  } else {
    const pitch=material==='bamboo'?42:metal?147:224;
    for(let a=-1590;a<1600;a+=pitch){
      rr(a,-1240,12,1450,0,trim);
      rr(a+12,-1240,6,1450,0,rgba(cream,.19));
      if(metal) for(let b=-620;b<40;b+=89) ell(a+6,b,5,5,cream);
    }
  }
  box(-1740,-68,3480,108,trim);
  if(material==='fresco'||material==='salon'||material==='tile'){
    box(-1700,-187,3400,108,material==='fresco'?'#9a3928':trim);
    for(let a=-1500;a<1500;a+=118) shape([[a,-171],[a+42,-134],[a,-94],[a-42,-134]],cream);
  }
  if(['timber','steel','rafters','roost','logs'].includes(material)){
    for(const d of [-1,1]){
      beam([d*682,53],[d*682,-693],51,trim);
      beam([d*682,-94],[d*342,-524],32,trim);
    }
  }
  g.restore();
  const frame=metal?ink:stone?cream:wood;
  if(cave){
    const light=material==='lava'?'#ff6b25':'#51b6be';
    rr(x,y,w,h,0,trim);
    glow(x+w/2,y+h*.7,w*.8,light,.8);
    for(let j=0;j<9;j++){
      const a=x+j*w/9;
      shape([[a,y],[a+w/9,y],[a+w/18,y+41+117*hsh(j)]],wall);
      if(material==='lava') flame(a,y+h,.86,t+j);
      else beam([a,y],[a,y+h],12,ink);
    }
    if(material==='underworld') art.vapor(x+w/2,y+h,t,light);
    return;
  }
  for(const a of [x,x+w]) box(a-13,y-21,26,h+42,frame);
  for(const b of [y,y+h]) box(x-33,b-12,w+66,25,frame);
  const pitch=material==='shoji'?75:material==='port'?w/2:128;
  for(let a=x+pitch;a<x+w-20;a+=pitch) rr(a,y,10,h,0,trim);
  if(material==='shoji'||metal||material==='tile'||material==='roost'){
    for(let b=y+86;b<y+h-18;b+=86) rr(x,b,w,9,0,trim);
  }
  if(material==='arcade'||material==='gallery'){
    for(let a=-785;a<=915;a+=503){
      box(a,-778,73,816,cream);
      for(const b of [-502,-468,-43]) box(a-17,b,107,26,gold);
    }
  }
  if(drapes){
    for(const a of [x-62,x+w-39]){
      cloth(a,y-81,111,h+113,material==='silk'?'#b52c47':trim,t);
      box(a-6,y+h*.62,124,23,gold);
    }
  }
  if(material==='timber'||material==='bamboo'){
    for(let j=0;j<5;j++)art.leaves(-661+j*102,-491+33*Math.sin(j),.37,t+j);
  }
  if(material==='salon'){
    for(let j=0;j<8;j++)box(-702,-403+35*j,64,35,j%2?cream:'#b83f39');
  }
  if(material==='roost'){
    for(let j=0;j<3;j++) {
      const a=x+62+j*147;
      oval(a,y+h-38,47,32,'#9aafbe');
      oval(a+31,y+h-71,23,24,'#495368');
      ell(a+38,y+h-75,4,4,cream);
      shape([[a+51,y+h-79],[a+75,y+h-68],[a+51,y+h-62]],gold);
    }
  }
  if(material==='port'){
    poly([[x,y],[x+w,y+h*.28],[x+w,y+h*.76],[x,y+h]],rgba(cream,.45));
    art.wheel(-683,-288,91,t*.5);
  }
}

// A window carries the time and weather through interior shots.
export function stage(scene,t,o,art){
  const {box,shape,beam,temple,castle,ink,gold,cream,wood,teal,red,flame}=art;
  const kind=scene.setting, era=scene.era;
  const indoor=['palace','work','stone','tent','cellar','home','shop','cave','court','lab','cabin'].includes(kind);
  const water=['sea','canal','river','ice','harbor','styx'].includes(kind);
  const night=o.tod==='night', snow=o.weather==='snow', wet=o.weather==='rain';
  const [sky,haze,sun]=palettes[o.tod]||palettes.day;
  const base=({sand:'#efb764',ice:'#addbdf',mud:'#85614c',battle:'#767451',palace:'#ac6958',
    styx:'#365771',town:'#cf9565',cloud:'#cea4db',polis:'#dfac77',stone:'#90888a',cellar:'#544544',
    cave:'#614a57',snow:'#b6cfda',desert:'#d4874d',garden:'#85934c'})[kind]||
    (indoor?'#a36a46':water?'#347f97':'#ad8c56');
  const seed=scene.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
  const room=rooms[scene.id];
  const surface=room?.floor ?? (indoor?shade(base,(seed%7-3)*.045):base);
  const floor=snow&&!indoor&&!water?'#c9dce5':shade(surface,night?-.46:wet?-.24:0);
  back(()=>{
    P.rr(-3000,-1800,6000,3000,0);vgrad(-735,80,sky,haze);
    if(night) for(let i=0;i<52;i++) ell(hsh(i)*3100-1550,-hsh(i*4)*770,2,2,cream);
    const x=room?room.x+room.width*.42:indoor?-530:seed%2?-595:550;
    const y=room?room.y+room.height*.46:indoor?-318:o.tod==='day'?-483:-301;
    glow(x,y,250,sun,.57);ell(x,y,67,67,sun);
    if(night) ell(x+22,y-21,54,54,sky);
    for(let i=-5;i<=5;i++){
      const x=i*412+Math.sin(i+t*.14)*48,y=-547+hsh(seed+i)*273;
      for(let j=-2;j<=2;j++) ell(x+j*82,y,116,68-Math.abs(j)*23,rgba(wet?'#323949':'#fff3dc',wet?.32:.19));
    }
  },{par:.2});
  back(()=>{
    for(let i=-6;i<=6;i++){
      const x=i*405,y=-93-hsh(seed+i)*227;
      poly([[x-537,124],[x,y],[x+457,124]],shade(sky,.21));
      poly([[x,y],[x+457,124],[x+46,124]],shade(sky,.09));
      if(snow||kind==='ice'||kind==='snow') poly([[x-141,y+(124-y)*.26],[x,y],[x+119,y+(124-y)*.26],[x+28,y+49],[x-26,y+84]],'#fafafa');
    }
    if(['greece','rome'].includes(era)&&!indoor&&kind!=='sea') temple(-565,-16,.7,cream);
    if(['medieval','france','renaissance'].includes(era)&&!indoor) castle(-628,0,.78,'#b58968');
    if(era==='egypt') for(const [x,h] of [[-677,245],[-437,318],[799,154]]){
      shape([[x-h,41],[x,-h],[x+h,41]],'#d79a58');poly([[x,-h],[x+42,41],[x+h,41]],'#956140');
    }
    if(['victoria','ww1','ww2'].includes(era)) for(let i=-12;i<=12;i++){
      const x=i*147,y=-58-hsh(i+seed)*212,c=shade(sky,-.2);
      rr(x,y,150,441,0,c);rr(x+21,y-59,29,66,0,c);
      for(let k=0;k<3;k++) rr(x+24+k*37,y+21,16,31,1,night?gold:rgba(cream,.34));
    }
    if(kind==='cloud') for(let i=-9;i<=9;i++) ell(i*176,-54+Math.sin(i+t*.6)*25,207,134,cream);
  },{par:.45});
  back(()=>{
    if(scene.id==='listeningTunnel'){
      rr(-3000,-1550,6000,1900,0,'#362631');
      for(let j=0;j<96;j++){
        const x=hsh(j+61)*3100-1550, y=-hsh(j+7)*764;
        ell(x,y,142,71,shade('#51393a',hsh(j)*.12));
      }
      for(const x of [-723,753]){
        beam([x,50],[x*.95,-435],62);
        beam([x*.95,-435],[x*.56,-674],55);
      }
      art.lamp(-607,14,t,.78);
    } else if(room){
      drawInterior(room,art,t,seed);
    } else if(indoor){
      const paint=({palace:'#753451',tent:'#776345',stone:'#856d61',home:'#ad7653',shop:'#6c4941',court:'#9d6140',lab:'#395353',cabin:'#704534'})[kind]||'#4c4145';
      const wall=shade(paint,(seed%9-4)*.045);
      const pitch=65+seed%44;
      for(const [x,w] of [[-3000,2380],[-218,3218]]){
        rr(x,-1500,w,1850,0,wall);
        for(let i=0;i<14;i++) rr(x,-660+i*pitch,w,5,0,rgba(ink,.32));
      }
      for(const y of [-1470,-91]) rr(-622,y,408,y< -100?971:375,0,wall);
      for(const x of [-624,-215]) box(x-14,-535,28,483,wood);
      for(const y of [-526,-99]) box(-655,y,471,32,wood);
      if(kind!=='cave') for(const x of [-480,-355]) rr(x,-498,10,401,1,ink);
      for(let x=-2020;x<2160;x+=459){
        if(x<-200&&x>-744) continue;
        box(x,-895,51,986,shade(wall,-.36));
        if(kind==='palace'||kind==='court'){
          for(const y of [-372,-330,-31]) box(x-14,y,78,23,gold);
          shape([[x+47,-690],[x+194,-690],[x+194,-299],[x+118,-211],[x+47,-299]],red);
          ell(x+118,-348,27,45,gold);
        }
      }
      if(kind!=='cave') for(const x of [-787,701]){
        box(x-10,-242,20,81,wood);flame(x,-250,.53,t+x);
      }
    } else if(kind==='town'||kind==='street'||kind==='market'||kind==='polis'||kind==='villa'){
      for(const x of [-1145,-869,-585,652,935,1213]){
        const h=182+132*hsh(x+seed);
        box(x-130,-h,260,h+76,seed%2?'#d39667':'#dcb88c');
        shape([[x-148,-h],[x,-h-94],[x+148,-h]],era==='japan'?ink:'#a44531');
        box(x-38,-126,76,182,wood);
        for(const d of [-1,1]) {
          box(x+d*84-22,27-h,44,61,night?gold:teal);
          rr(x+d*84-3,27-h,6,61,0,ink);
        }
      }
    } else if(era==='egypt'||kind==='desert'){
      for(const x of [-789,-636,743]){
        beam([x,55],[x+37,-227]);
        for(let i=-3;i<=3;i++) ell(x+38+i*36,-233+14*Math.abs(i),91,20,i%2?'#518250':teal,i*.25);
      }
    } else if(kind==='battle'||kind==='mud'){
      for(const x of [-756,611,1002]){
        shape([[x-211,58],[x,-196],[x+201,58]],'#696743');
        poly([[x-68,58],[x,-167],[x+72,58]],ink);
      }
    } else if(!water&&kind!=='cloud'){
      for(let i=-13;i<=13;i++){
        const x=i*137,h=94+hsh(i+seed)*167;
        for(let j=0;j<3;j++) poly([[x-94+j*17,62-j*h*.26],[x,-h*.52-j*h*.26],[x+94-j*17,62-j*h*.26]],j%2?'#286058':'#345050');
      }
    }
    if(scene.batch>=14 && scene.id!=='listeningTunnel' && !room){
      // Secondary action at the edges, away from the actor and the main prop.
      if(indoor){
        const drape=kind==='palace'||kind==='court';
        for(const x of [-682,-215]){
          if(drape){
            art.cloth(x,-549,84,511,red,t);
            box(x-5,-239,98,27,gold);
          }
        }
        if(!drape){
          art.planks(-682,-99,516,44,1,wood);
          if(kind==='work'||kind==='shop'||kind==='home') {
            for(let i=0;i<3;i++)art.bottle(-566+i*48,-99,.43+i*.13,i%2?teal:wood);
          }
        }
        if(kind==='cellar'||kind==='tent'||kind==='cabin') {
          for(const x of [-862,772])beam([x,34],[x*.73,-650],54,wood);
        }
      } else if(kind==='market'||kind==='street'||kind==='town'){
        art.curve([-1190,-482],[0,-312],[1200,-498],5,ink);
        for(let i=-9;i<=9;i++){
          const x=i*122,y=-397-i*i*1.08;
          poly([[x-37,y],[x+37,y],[x+Math.sin(i+t*2)*17,y+50]],i%2?cream:red);
        }
      } else if(kind==='garden'||kind==='polis'||kind==='villa'){
        for(const x of [-758,818]){
          beam([x,58],[x+35,-267],48,wood);
          for(let i=-1;i<=1;i++)art.leaves(x+i*113,-275+Math.abs(i)*75,1.1,t+i);
        }
      }
    }
  },{par:.88});
  back(()=>{
    P.rr(-3000,38,6000,1330,0);vgrad(38,593,floor,shade(floor,-.42));
    if(room && ['shoji','bamboo','logs','roost','rafters','timber','velvet'].includes(room.material)){
      const pitch=room.material==='shoji'||room.material==='bamboo'?315:115;
      for(let i=-17;i<=17;i++)line([[i*pitch,38],[i*pitch*3,708]],6,rgba(ink,.46));
      for(const y of [122,291,604])line([[-2600,y],[2600,y]],5,rgba(ink,.35));
    } else if(room && ['underworld','lava'].includes(room.material)){
      for(let i=-8;i<9;i++)ell(i*134,48+hsh(i)*27,106,41,shade(floor,-.28));
    } else if(indoor||kind==='polis'){
      for(let i=-12;i<=12;i++) line([[i*97,38],[i*384,805]],4,rgba(ink,.34));
      for(const y of [84,160,261,398,593]) line([[-3000,y],[3000,y]],5,rgba(ink,.36));
    }
    for(let i=0;i<74;i++){
      const x=hsh(i+24)*3260-1630,y=49+hsh(i*3)*590;
      ell(x+(water?24*Math.sin(t*2+i):0),y,18+hsh(i)*55,water?4:2,rgba(cream,water?.53:.22));
    }
    if(scene.id==='shipwreckCove'){
      ell(0,666,2730,590,'#e3bc88');
      for(let i=0;i<74;i++)ell(hsh(i)*2630-1315,145+hsh(i+57)*353,13+hsh(i+4)*28,8,'#b08972');
    } else if(water && o.actors){
      for(let i=-9;i<=9;i++){
        const a=i*139;
        shape([[a,82],[a+139,82],[2*a+278,930],[2*a,930]],i%2?'#b37346':'#985331');
        for(const x of [17,120]) ell(a+x,99,5,4,ink);
      }
      for(const x of [-739,730]){
        box(x, -92,48,245,wood);
        for(let i=0;i<4;i++) rr(x-6,-72+i*9,60,7,2,cream);
      }
    }
  },{par:1});
  front(()=>{
    for(const d of [-1,1]) for(let i=0;i<7;i++){
      const x=d*(610+i*69),y=463-i*28;
      if(indoor) box(x-43,y,94,490,shade(wood,-.67));
      else if(water) ell(x,y,138,82,shade(floor,-.46));
      else ell(x,y,46,172,shade(kind==='desert'?'#655637':'#23493c',i*.013),d*(i*.24-.86+Math.sin(t+i)*.04));
    }
  },{par:1.25,blur:9});
  front(()=>{
    if(night||o.tod==='dusk'||o.tod==='dawn') rr(-3000,-1400,6000,3000,0,night?'rgba(19,25,82,.31)':o.tod==='dawn'?'rgba(226,139,114,.13)':'rgba(230,95,36,.17)');
    if(scene.id==='listeningTunnel'){
      if(wet)art.drops(-534,-386,t,383);
      if(snow||o.weather==='fog')rr(-3000,-1400,6000,3000,0,snow?'#adcdee21':'#e2ded52b');
    } else if(indoor){
      g.save();g.beginPath();
      if(room)g.rect(room.x,room.y,room.width,room.height);
      else g.rect(-610,-494,379,390);
      g.clip();
      weatherPass(o.weather,t);g.restore();
    } else weatherPass(o.weather,t);
  },{par:indoor?.88:1.25,blur:0});
}
