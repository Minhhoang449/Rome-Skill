// Stage coordinates relative to the actor's feet. Every frame is seekable.
import {actor,walkTo} from './rig.js';
import {put,ell,curve,line,clamp,smooth,lerp,glow} from './core.js';
import {local,disc,box,shape,rod,wheel,ink,wood,brass,ivory,red,blue} from './action/paint.js';
const {sin,cos,PI}=Math;
const leaf='#578950', water='#58b5ca', iron='#a4adbb';
function parchment(w,h){
  box(-w/2,-h/2,w,h,ivory);
  for(const s of [-1,1])box(s*w/2-8,-h/2-7,16,h+14,brass,8);
}
function cup(){
  disc(35,-5,23,23,brass);disc(35,-5,10,10,wood);
  box(-34,-41,68,80,'#bf6541',14);box(-37,-45,74,13,brass);
}
function plant(){
  rod([0,0],[0,-82],7,leaf);
  for(const s of [-1,1])shape([[0,-20],[s*41,-30],[s*53,-65],[s*18,-57]],leaf);
}
function log(){
  box(-99,-37,202,76,wood,24);
  disc(-82,0,31,37,brass);disc(-82,0,17,22,'#bc7842');
  line([[-34,-13],[26,-12],[55,-19]],5,'#653822');
}
function page(){
  box(-67,-65,134,130,ivory);
  line([[-66,-58],[0,2],[65,-58]],5,wood);
  disc(0,1,16,17,red);
}

export function playMove({hero,cast=[],x,y,t,a,d,track}){
  const {kind:k,group,marks}=track;
  const start=a+marks.cue, u=(t-start)/Math.min(2.85,a+d-start-.04);
  const ramp=(l,r)=>smooth(clamp((u-l)/(r-l)));
  const pulse=(l,m,r)=>ramp(l,m)-ramp(m,r);
  const p=ramp(0,.31)-ramp(.68,.97), q=ramp(.19,.49)-ramp(.73,1);
  const beat=sin(PI*6*clamp(u))*p;
  const xy=(i,j)=>[x+i,y+j];
  const draw=(i,j,fn,angle=0,s=1,z=3)=>put(y+z,()=>local(x+i,y+j,s,fn,angle));
  const o={view:.37,armL:'relax',armR:'relax',expr:'neutral'};
  const pose=(l,r,e,lean=0,tilt=0)=>{
    const arm=key=>[[a,'relax'],[start,key],[start+.76*Math.min(2.85,a+d-start-.04),'relax']];
    Object.assign(o,{armL:arm(l),armR:arm(r),expr:p>.22?e:'neutral',bend:p*lean,headTilt:p*tilt});
  };
  if(group==='object'){
    let i=116,j=-190,angle=0,art,left;
    o.bend=.08*p; o.headTilt=.13*p;
    o.expr=p>.3?'think':'neutral';
    switch(k){
      case 'drink':case 'toast':{
        const sip=k==='drink';
        i+=sip?-79*p:53*p;j-=(sip?141:232)*p;
        angle=sip?-.83*q:.16*p;art=cup;o.bend=-.14*q;o.expr=q>.4?(sip?'joy':'grin'):'neutral';break;
      }
      case 'bread':case 'apple':{
        i-=74*p;j-=134*p+7*beat;angle=-.45*p;
        art=()=>{if(k==='bread'){
          disc(0,0,78,33,'#e5a248');
          for(let b=-1;b<=1;b++)rod([b*32,-22],[b*32+12,0],5,ivory);
        }else{disc(0,0,39,38,red);rod([0,-37],[8,-52],6);ell(18,-47,16,7,leaf)}};
        o.expr=q>.4?'happy':'neutral';o.headTilt=.14*beat;break;
      }
      case 'scroll':case 'map':case 'letter':{
        const w=k==='scroll'?46+141*p:k==='map'?194:132;
        i=24+w/2;j-=51*p;left=[24-w/2,j];
        art=()=>local(-w/2,0,1,()=>{
          if(k==='letter')page();
          else {parchment(w,124);if(k==='scroll'){
            const r=(w-46)/141;
            if(r>.06)local(0,0,r,()=>{
              for(let n=0;n<8;n++){
                const a=n*PI/4;
                line([[29*cos(a),29*sin(a)-10],[38*cos(a),38*sin(a)-10]],5,wood);
              }
              disc(0,-10,19,19,brass);
              for(const b of [-42,0,42])curve([b-21,32],[b,20],[b+21,32],5,blue);
            });
          }else if(k==='map'){
            shape([[-76,-31],[-42,-43],[0,-18],[51,-34],[77,14],[21,43],[-58,31]],leaf);
            curve([-74,-51],[52,12],[-6,58],9,blue);disc(51,-16,8,8,red);
          }}
        });
        o.lookAt=xy(24+48*beat,j);o.headTilt=.15*p+.12*beat;break;
      }
      case 'lens':i=121-44*p;j-=140*p;angle=.67*p;
        art=()=>shape([[-44,-15],[-22,-43],[23,-43],[45,-15],[0,33]],water);
        o.view=.53;o.bend=.12*p;o.expr=q>.3?'wow':'think';break;
      case 'torch':case 'lantern':{
        const up=k==='torch';i=141+24*p;j=up?-191-145*p:-289+135*p;
        o.crouch=up?0:.52*p;
        art=()=>{
          if(up){
            rod([0,37],[0,-116],16);box(-24,-125,48,32,iron);
            shape([[-18,-124],[-35,-163],[-14,-146],[11*sin(t*10),-216],[32,-154],[20,-124]],'#f57b29');
            disc(0,-145,13,23,'#ffe264');
          }else{
            rod([-34,41],[0,0],6);rod([34,41],[0,0],6);
            box(-37,37,74,86,'#ffc249');for(const h of [33,115])box(-43,h,86,12,wood);
          }
          glow(0,up?-149:76,145,brass,.55+.11*sin(t*12));
        };break;
      }
      case 'shield':i=123-57*p;j-=87*p;angle=-.18*beat;
        art=()=>{disc(0,0,108,127,brass);disc(0,0,94,111,red);disc(0,0,31,31,iron)};
        o.bend=-.19*p;o.crouch=.5*p;o.expr='determined';break;
      case 'sword':i=49+112*p;j=-126-145*p;angle=1.65-1.24*p;
        art=()=>{rod([0,32],[0,-44],15);shape([[-15,-37],[-11,-201],[0,-232],[14,-208],[15,-37]],iron);box(-41,-48,82,13,brass)};
        o.armL='hip';o.expr='determined';break;
      case 'aim':i=136+60*p;j=-224-55*p;left=[81-87*p,j];
        art=()=>{curve([-21,-148],[94,0],[-21,148],13,wood);
          line([[-21,-148],[left[0]-i,0],[-21,148]],4,ivory);
          rod([left[0]-i,0],[91,0],6);shape([[112,0],[83,-12],[83,12]],iron)};
        o.lookAt=xy(570,j);o.bend=-.15*p;break;
      case 'spear':case 'stone':{
        const prep=ramp(0,.31),release=ramp(.31,.5),fly=clamp((u-.5)/.45);
        i=113-129*prep+218*release;j=-186-174*prep+80*release;
        o.gripR=[...xy(i,j),1-ramp(.54,.87)];o.bend=-.27*prep+.57*release-.3*ramp(.59,.94);
        i+=fly*871;j+=fly*(fly*520-276);angle=-1.02*(1-prep)+.59*fly;
        art=()=>{if(k==='stone')disc(0,0,27,22,iron);
          else{rod([-164,0],[174,0],9);shape([[211,0],[162,-14],[162,14]],iron)}};
        break;
      }
      case 'fan':i=139;j=-239;angle=.2+.58*beat;
        art=()=>{rod([0,10],[0,-120],8);shape([[0,-24],[-79,-116],[-37,-147],[37,-147],[79,-116]],red);
          for(const n of [-1,0,1])line([[0,-24],[n*37,-147]],4,brass)};break;
      case 'mirror':j-=68*p;angle=.25*beat;
        art=()=>{rod([0,18],[0,-84],16,brass);disc(0,-110,58,74,brass);disc(0,-110,45,59,'#a4dae4');line([[-21,-117],[6,-144]],9,ivory)};
        o.headTilt=-.24*beat;o.lookAt=xy(i,j-110);break;
      case 'flower':i-=67*p;j-=67*p;angle=-.23*p;
        art=()=>{rod([0,18],[0,-81],6,leaf);for(let n=0;n<5;n++)disc(20*cos(n*1.257),-81+20*sin(n*1.257),15,15,'#e37e91');disc(0,-81,12,12,brass)};
        o.expr=q>.4?'joy':'happy';break;
      case 'flute':i=146;j=-166-137*p+4*beat;left=[61,j-15];angle=.16;
        art=()=>{rod([-127,0],[87,0],18,brass);for(let n=0;n<6;n++)ell(19*n-74,0,5,5,ink)};
        o.headTilt=.09*beat;break;
      case 'ring':i=94-92*p;j-=61*p;left=[-56+42*p,j+8];
        art=()=>{disc(0,0,26,26,brass);disc(0,0,13,13,ink);disc(0,-26,13,11,water)};
        o.expr=q>.3?'grin':'think';break;
    }
    o.lookAt??=xy(i,j);o.gripR??=xy(i,j);
    if(left)o.gripL=xy(...left);
    draw(i,j,art,angle);
  }
  if(group==='work'){
    const cycle=.5+.5*cos(6*PI*clamp(u)), hit=p*(1-cycle);
    const bench=['saw','write','seal','knead','roll','mix','grind','pour','scrub','carve'].includes(k);
    if(bench)draw(154,-142,()=>{
      for(const v of [-85,85])box(v,-5,23,147,wood);
      box(-114,-10,254,24,'#b97749');
    },0,1,-2);
    let i=114,j=-192,art,angle=0,left;
    o.lookAt=xy(161,bench?-164:-28);o.bend=.16+.2*hit;o.headTilt=.11*p;
    o.expr=p>.2?'determined':'neutral';o.sweat=hit>.52;
    switch(k){
      case 'dig':case 'sweep':case 'rake':{
        const dig=k==='dig';
        angle=dig?-.18-.46*hit:-.4+.37*beat;
        j=-186+18*hit;i=113+22*beat;left=[i+44*sin(angle),j-44*cos(angle)];
        art=()=>{
          rod([0,-105],[0,143],13);
          if(dig)shape([[-38,123],[37,123],[27,172],[0,194],[-29,169]],iron);
          else if(k==='sweep')shape([[-15,117],[19,117],[49,183],[-52,183]],brass);
          else {box(-65,133,130,14,wood);for(let h=-56;h<=56;h+=28)rod([h,145],[h,177],6,iron)}
        };
        draw(164,-7,()=>{for(let n=0;n<8;n++)ell(13*n-54+hit*10*n,-hit*(14+n*5),10,6,k==='rake'?leaf:wood)});
        break;
      }
      case 'chop':i+=34*hit;j=-332+156*hit;angle=-1.42+1.48*hit;
        draw(241,-41,log,0,1,-1);
        art=()=>{rod([-41,0],[104,0],16);shape([[79,-20],[123,-20],[155,87],[72,87]],iron)};break;
      case 'saw':draw(169,-192,log,0,1,-1);i+=47*beat;j=-232;
        art=()=>{shape([[0,-23],[180,-9],[180,15],[0,20]],iron);
          for(let h=7;h<169;h+=16)shape([[h,17],[h+7,29],[h+14,17]],iron);
          box(-29,-29,58,58,wood);disc(0,0,12,14,ink)};break;
      case 'plant':{
        const down=ramp(0,.4),release=ramp(.48,.86);
        o.crouch=p;o.bend=.58*p;i=104+42*down;j=-187+144*down;
        o.gripR=[...xy(i,j),1-release];art=()=>local(0,36,1,plant);
        draw(146,0,()=>ell(0,0,74,15,wood));break;
      }
      case 'water':draw(248,-5,plant);angle=.98*p;i+=25*p;
        art=()=>{box(-47,-52,94,96,blue);rod([41,-6],[98,-56],16,blue)};
        if(p>.65)draw(231,-137,()=>{for(let n=0;n<7;n++)ell(n*5,((u*410+n*19)%120),5,10,water)});break;
      case 'sow':i=116+94*beat;j=-189-56*beat;
        draw(-47,-158,()=>disc(0,0,55,45,wood));left=[-78,-142];
        art=()=>{if(p>.1)for(let h=0;h<10;h++){const r=(u*3+h/10)%1;ell(121*r,-32*r+(32-j)*r*r,6,4,brass)}};break;
      case 'harvest':o.bend=.46*p;o.crouch=.41*p;i=126+48*beat;j=-119;
        draw(170,-6,()=>{for(let h=0;h<8;h++){
          const b=h*15-51,v=132-76*ramp(.3,.68)+14*sin(h);
          rod([b,0],[b+13,-v],4,brass);disc(b+13,-v,7,18,brass);
        }},0,1,-1);
        art=()=>{rod([0,14],[33,-16],14);curve([33,-16],[140,0],[64,96],17,iron)};break;
      case 'haul':i=143-85*hit;j=-205+26*hit;left=[i-84,j];o.bend=.24-.52*hit;
        art=()=>{rod([-196,0],[590,0],11,brass);for(let b=-166;b<460;b+=22)line([[b,-6],[b+7,6]],3,wood)};break;
      case 'write':case 'seal':
        draw(159,-163,()=>box(-97,-6,187,11,ivory));
        i+=k==='write'?67*ramp(0,.86)+12*beat:30;
        j=k==='write'?-202+4*beat:-252+48*q;left=[60,-172];
        art=()=>{if(k==='write'){
          rod([-10,29],[38,-83],5);shape([[4,-15],[5,-73],[53,-116],[50,-56]],ivory);
        }else{rod([0,2],[0,33],14);disc(0,1,20,20,red);box(-25,21,50,13,brass)}};
        if(k==='seal'&&u>.46)draw(144,-170,()=>disc(0,0,24,7,red));break;
      case 'knead':case 'roll':{
        const flat=k==='roll'?ramp(0,.9):hit;
        draw(135,-163,()=>disc(0,0,66+37*flat,43-28*flat,ivory));
        i=176+(k==='roll'?49*beat:0);j=-241+49*flat;left=[i-93,j];
        art=()=>{if(k==='roll'){rod([-113,0],[13,0],12);box(-81,-19,70,38,wood,18)}};break;
      }
      case 'mix':case 'grind':case 'pour':{
        const pour=k==='pour',mix=k==='mix';
        if(pour){
          i=113+26*p;j=-259-52*p;angle=1.31*p;
          art=cup;draw(201,-197,cup,0,.93);
          if(p>.77)draw(189,-294,()=>curve([0,0],[16,11],[14,64],8,water));
        }else{
          i=159+(mix?43*beat:0);j=mix?-294+9*cos(u*6*PI):-322+62*hit;
          art=()=>rod([0,-19],[0,79],mix?12:32,wood);
          draw(157,-189,()=>{disc(0,0,78,37,mix?blue:iron);box(-84,-44,168,20,mix?iron:wood)},0,1,5);
        }
        break;
      }
      case 'scrub':i=146+66*beat;j=-172;o.bend=.23+.19*beat;
        art=()=>box(-44,-7,88,20,water,8);break;
      case 'carve':i=138+17*hit;j=-319+42*hit;angle=.46*hit;
        draw(182,-192,()=>box(-60,-41,120,81,iron));
        art=()=>{rod([0,-27],[0,57],13,iron);box(-13,-19,26,37,wood)};break;
      case 'drum':i=108;j=-237-71*hit;left=[-71,-279+43*hit];
        draw(20,-137,()=>{box(-119,-46,238,110,red);disc(0,-46,120,25,ivory);
          for(let h=-104;h<100;h+=53)line([[h,-21],[h+26,53],[h+52,-21]],7,brass)});
        art=()=>{rod([0,0],[-34,52],9);rod([left[0]-i,left[1]-j],[left[0]-i+34,left[1]-j+52],9)};break;
    }
    o.gripR??=xy(i,j);if(left)o.gripL=xy(...left);
    draw(i,j,art,angle);
  }
  if(group==='pair'){
    const partner=cast[0]||hero;
    const b={view:-.38,expr:'neutral',armL:'relax',armR:'relax'};
    const gap=k==='hug'?191-90*q:k==='whisper'?159:182;
    o.lookAt=xy(gap,-362);b.lookAt=xy(-gap,-357);
    const reply=(expr,arm='relax',lean=0)=>{
      if(q>.25)b.expr=expr;
      b.armL=[[a,'relax'],[start+.37,arm],[start+Math.min(2.6,(a+d-start)*.8),'relax']];
      b.headTilt=-.15*q;b.bend=lean*q;
    };
    switch(k){
      case 'shake':{
        const meet=xy(0,-192+19*beat);
        o.gripR=[...meet,p];b.gripL=[...meet,ramp(.07,.31)-ramp(.68,.94)];
        o.bend=.12*p;o.expr='happy';reply('grin','relax',-.1);break;
      }
      case 'bow':pose('behind','hold','happy',.58,-.1);reply('smug','show');break;
      case 'salute':pose('behind','up','determined',-.06);
        o.gripR=[...xy(-gap+80,-430),p];reply('determined','fist');break;
      case 'wave':pose('hip','wave','happy',-.08,.12);reply('joy','wave');break;
      case 'beckon':pose('hip','reach','think',.14);
        o.gripR=[...xy(-gap+140+44*beat,-276-45*beat),p];reply('think','think',-.24);break;
      case 'whisper':pose('behind','face','suspicious',.28,.08);
        o.gripR=[...xy(-gap+143,-309),p];reply('wow','face',-.18);break;
      case 'scold':pose('hip','fist','angry',.21);o.headTilt=.15*beat;reply('sad','pocket',.24);break;
      case 'beg':pose('reach','reach','worried',.2,-.32);o.crouch=.86*p;reply('skeptical','hip');break;
      case 'refuse':pose('cross','cross','annoyed',-.19);o.view=.31-.52*q;reply('sad','show');break;
      case 'agree':pose('relax','hold','happy');o.headTilt=.23*beat;o.bend=.1*beat;reply('grin','open');break;
      case 'deny':pose('hip','hip','skeptical');o.view=.18+.52*beat;reply('worried','face');break;
      case 'applaud':pose('clap','clap','joy');
        for(const side of [-1,1])o[side<0?'gripL':'gripR']=[...xy(-gap+side*(45+30*beat),-235),p];
        reply('grin','cheer',-.35);break;
      case 'argue':pose('shrug','open','annoyed',.18);reply('angry','fist',-.22);
        o.bend+=beat*.11;b.bend-=beat*.1;b.armR='hip';break;
      case 'warn':pose('up','wave','scared',-.23);reply('shock','face',.25);b.jump=26*pulse(.25,.34,.48);break;
      case 'halt':pose('hip','aim','determined',.07);reply('wow','open',.24);break;
      case 'praise':pose('open','show','grin',.12,.13);reply('happy','hold',-.32);break;
      case 'apology':pose('hold','hold','sad',.39,.24);reply('happy','open',-.08);break;
      case 'hug':pose('open','reach','joy');reply('happy','reach');
        o.gripR=[...xy(45,-210),q];b.gripL=[...xy(-46,-246),q];o.headTilt=-.19*q;b.headTilt=.16*q;break;
      case 'pass':case 'gift':{
        const give=ramp(0,.4),take=ramp(.51,.88),pos=-77+77*give+77*take;
        const h=-176-52*give-41*take;
        o.gripR=[...xy(pos-39,h),1-take];b.gripL=[...xy(pos+39,h),ramp(.23,.45)];
        o.lookAt=b.lookAt=xy(pos,h);o.bend=.13*p;reply('grin','relax',-.1);
        draw(pos,h,()=>{if(k==='pass')parchment(102,86);
          else{box(-54,-46,108,92,red);box(-61,-48,122,24,brass);box(-10,-54,20,102,ivory)}});
        break;
      }
    }
    actor(partner,x+gap,y-3,b);actor(hero,x-gap,y,o);return;
  }
  if(group==='body'){
    switch(k){
      case 'sneeze':pose('open','face','shock');
        o.bend=-.18*p+.64*pulse(.29,.38,.58);o.headTilt=.13*beat;break;
      case 'cough':pose('hold','face','tired',.24);o.bend+=.12*beat;break;
      case 'yawn':pose('hip','face','sleepy',-.14,-.17);o.yawn=start;break;
      case 'sleep':pose('hold','hold','sleepy',.21,.46);o.zzz=q>.25;break;
      case 'wake':pose('open','up','wow');o.expr=u<.18?'sleepy':u<.64?'wow':'think';
        o.bend=.26*(1-ramp(0,.23));o.jump=39*pulse(.08,.2,.38);break;
      case 'shiver':pose('cross','cross','worried',.11);
        o.tilt=.036*sin(62*u)*p;o.crouch=.36*q;break;
      case 'sweat':pose('hip','face','tired',.11);o.sweat=true;
        o.gripR=[...xy(68-116*q,-416),p];break;
      case 'stomach':pose('carry','hold','grimace',.43);
        o.gripL=[...xy(-16,-147),p];o.gripR=[...xy(36,-135),p];o.crouch=.44*q;break;
      case 'laugh':pose('hold','hip','laugh',-.19);o.headTilt=.21*beat;o.crouch=.24*(p+beat);break;
      case 'cry':pose('face','face','cry',.13);o.headTilt=-.12*beat;break;
      case 'think':pose('hip','face','skeptical',-.08,-.21);o.gripR=[...xy(79,-425+14*beat),p];break;
      case 'facepalm':pose('hip','face','annoyed',.21,.14);o.gripR=[...xy(94,-366),p];break;
      case 'listen':pose('behind','face','suspicious',.26,-.23);
        o.gripR=[...xy(168,-348),p];o.view=.34-.58*p;break;
      case 'search':pose('hip','up','think',.17);o.view=.48*sin(PI*2*clamp(u));
        o.gripR=[...xy(117,-398),p];o.lookAt=xy(o.view*960,-395);break;
      case 'duck':pose('up','up','scared',.49);o.crouch=p;
        if(u>.21&&u<.71)draw(-944+3800*(u-.21),-422,()=>{rod([-66,0],[58,0],6);shape([[81,0],[55,-10],[55,10]],iron)});break;
      case 'stretch':pose('up','up','joy',-.12);o.tilt=.17*beat;break;
      case 'pray':pose('clap','clap','worried',.12,-.31);o.crouch=.64*p;
        o.gripR=[...xy(47,-227),p];o.gripL=[...xy(15,-227),p];o.lookAt=xy(198,-701);break;
      case 'relief':pose('hip','hold','happy');o.bend=-.14*p+.34*q;o.expr=u<.28?'worried':'happy';break;
      case 'shrug':pose('shrug','shrug','skeptical',-.09,.23);o.tilt=-.09*beat;break;
      case 'triumph':pose('cheer','cheer','grin');o.crouch=.64*pulse(0,.13,.28);
        o.jump=99*pulse(.22,.42,.64)+53*pulse(.64,.75,.89);break;
    }
  }
  if(group==='travel'){
    const duration=Math.min(2.85,a+d-start-.04);
    const stride=(sp,from,to,delay=0,span=1)=>walkTo(sp,x+from,x+to,start+delay*duration,
      {speed:Math.abs(to-from)/Math.max(.2,duration*span-.35),endView:Math.sign(to-from)*.42});
    const peer=cast[0]||hero;
    // walkTo also schedules footstep sounds. Only schedule the selected route.
    let w;
    const companion=(from,to,run=false,delay=0)=>{
      const other=stride(peer,from,to,delay,1-delay);
      actor(peer,other.x,y-9,{walk:other.walk,run,view:other.view,expr:run?'scared':'neutral',bend:run?.17:0});
    };
    switch(k){
      case 'sneak':o.bend=.37;o.armL='behind';o.armR='fist';o.expr='suspicious';o.headTilt=-.16;break;
      case 'tiptoe':o.jump=12+8*sin(u*22);o.armL='open';o.armR='think';o.expr='nervous';break;
      case 'limp':w=stride(hero,-270,270);o.bend=.18+.13*beat;o.tilt=.1*beat;o.armR='hold';o.expr='tired';
        draw(w.x-x+96,-159,()=>rod([0,-18],[24,152],12));o.gripR=[w.x+96,y-159];break;
      case 'march':o.armL='behind';o.armR='fist';o.expr='determined';companion(-530,10);break;
      case 'stumble':draw(0,-17,()=>disc(0,0,37,18,iron));
        o.bend=.65*pulse(.41,.56,.87);o.armL='open';o.armR='reach';o.expr=u>.42?'shock':'neutral';break;
      case 'slip':draw(0,0,()=>ell(0,0,159,19,'#98d8eb'),0,1,-1);
        o.tilt=-.56*pulse(.35,.51,.78);o.jump=34*pulse(.4,.55,.68);o.armL='wave';o.expr='wow';break;
      case 'leap':draw(0,-31,log,0,.76);o.jump=143*pulse(.21,.5,.79);o.run=true;break;
      case 'puddle':draw(0,0,()=>{disc(0,0,106,19,water);ell(-31,-6,36,5,ivory)},0,1,-1);
        o.jump=95*pulse(.22,.5,.78);o.armL='open';o.armR='up';break;
      case 'back':w=stride(hero,167,-228);w.view=.51;o.expr='scared';o.bend=-.21*p;o.armR='open';break;
      case 'pace':w=u<.5?stride(hero,-162,162,0,.5):stride(hero,162,-162,.5,.5);
        o.armR='think';o.armL='behind';o.expr='worried';break;
      case 'chase':w=stride(hero,-514,163,.09,.91);companion(-152,525,true);
        o.run=true;o.expr='angry';o.bend=.16;break;
      case 'follow':w=stride(hero,-435,11,.14,.86);companion(-106,340);o.lookAt=[w.x+291,y-340];break;
      case 'meet':w=stride(hero,-422,-132);companion(422,132);o.expr=u>.6?'happy':'neutral';break;
      case 'part':w=stride(hero,-152,-463);companion(152,463);o.armL='wave';break;
      case 'charge':w=stride(hero,-451,451);o.run=true;o.bend=.27;o.expr='determined';o.armR='fist';break;
      case 'hide':w=stride(hero,-301,122,0,.62);
        draw(66,0,()=>{for(let row=0;row<5;row++)for(let h=0;h<3;h++)box(h*112+row%2*27,-(row+1)*82,111,81,'#a97152')});
        o.expr='nervous';o.bend=-.27*q;o.crouch=.38*q;break;
      case 'wind':o.bend=.39+.08*beat;o.armR='face';o.expr='grimace';
        draw(0,0,()=>{for(let n=0;n<9;n++){const v=730-((t*730+n*371)%1500);line([[v,-47*n],[v-109,-47*n+9]],4,ivory)}});break;
      case 'wade':w=stride(hero,-270,270);o.armL='open';o.armR='open';o.expr='worried';
        draw(0,0,()=>{ell(0,0,690,62,'#459abdcc');ell(w.x-x,-23,91+14*beat,12,'#9de0ee')});break;
      case 'balance':w=stride(hero,-270,270);w.view=.45;o.armL='aim';o.armR='aim';o.tilt=.15*beat;o.expr='nervous';
        draw(0,0,()=>box(-411,0,822,39,wood),0,1,-1);break;
      case 'push':w=stride(hero,-362,89);o.bend=.26;o.expr='determined';
        o.gripR=[w.x+141,y-178];o.gripL=[w.x+103,y-181];
        draw(w.x-x+141,-178,()=>{rod([-58,0],[208,79],14);box(26,-27,214,115,wood);
          for(const h of [58,207])wheel(h,128,48,(w.x-x)/48)});break;
    }
    w??=stride(hero,-270,270);
    return actor(hero,w.x,y,{...o,walk:w.walk,view:w.view});
  }
  actor(hero,x,y,o);
}
