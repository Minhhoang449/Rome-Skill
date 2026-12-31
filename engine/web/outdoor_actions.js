import {g,ell,rr,line,poly,curve,shade,rgba,hsh,glow,back,put,front,dof,markBroll,P,vgrad} from './core.js';

const {sin,cos,PI,abs,max,min}=Math;
const ink='#252033', wood='#995335', brass='#efb358', red='#ad3740', ivory='#f9e3b8', blue='#276174';
const skies={
  night:['#11162e','#626080'], dawn:['#675984','#ffc58a'], dusk:['#763e61','#ffab69'],
  day:['#338dc0','#f9e6ae'], overcast:['#23374d','#92a7b4']
};
function local(x,y,s,draw,angle=0,dir=1){
  g.save();
  g.translate(x,y);
  g.rotate(angle);
  g.scale(s*dir,s);
  draw();
  g.restore();
}
function disc(x,y,w,h,c){
  ell(x,y,w+4,h+4,ink);
  ell(x,y,w,h,c);
}
function box(x,y,w,h,c,r=4){
  rr(x-4,y-4,w+8,h+8,r+4,ink);
  rr(x,y,w,h,r,c);
}
function shape(points,c){
  poly(points,c);
  line([...points,points[0]],5,ink);
}
function rod(a,b,w,c=wood){
  line([a,b],w+6,ink);
  line([a,b],w,c);
}
function wheel(x,y,r,angle){
  disc(x,y,r,r,wood);
  disc(x,y,r*.78,r*.78,'#553b36');
  for(let i=0;i<8;i++){
    const a=angle+PI*i/4;
    line([[x,y],[x+r*.8*cos(a),y+r*.8*sin(a)]],6,brass);
  }
  disc(x,y,r*.19,r*.19,brass);
}
function flag(x,y,t,c){
  rod([x,y],[x,y-275],8);
  const a=18*sin(t*6+x);
  shape([[x,y-268],[x-79,y-279+a],[x-176,y-248-a],[x-136,y-211],[x-185,y-161-a],[x-86,y-194+a],[x,y-178]],c);
  ell(x-64,y-229+a,18,19,brass);
}
function plume(x,y,t,s=1,color='#dbc097',drift=-1){
  for(let i=0;i<13;i++){
    const p=((t*.58+i/13)%1+1)%1;
    ell(x+s*(drift*p*194+sin(i*7)*49),y-s*p*(104+87*hsh(i)),s*(14+65*p),s*(12+46*p),rgba(color,.68*(1-p)));
  }
}
function spark(x,y,age,s=1,c=brass){
  if(age<0||age>1)return;
  for(let j=0;j<13;j++){
    const a=j*2.4, r=s*age*(100+143*hsh(j));
    line([[x+r*cos(a),y+r*sin(a)+age*age*127],[x+r*.86*cos(a),y+r*.86*sin(a)+age*age*127]],6,rgba(c,1-age));
  }
}
function bolt(x,y,age){
  if(age<0||age>.36)return;
  const points=[[x+128,-828],[x-12,-405],[x+86,-411],[x-26,-224],[x+47,-250],[x,y]];
  glow(x,y,350,'#bcfaff',.68);
  line(points,37,'#92d6ff88');
  line(points,11,'#ffffff');
  line([points[3],[x-154,-173],[x-118,-164],[x-198,-52]],5,ivory);
  rr(-1800,-900,3600,1800,0,rgba('#d4fbff',.27*(1-age/.36)));
}
function spray(x,y,age,s=1){
  if(age<0||age>1.3)return;
  for(let j=-12;j<=12;j++){
    const p=age/1.3, h=(1-abs(j)/17)*(241+168*hsh(j));
    ell(x+j*15*s*p,y-s*4*p*(1-p)*h,13*s,33*s,rgba('#dff9ff',1-p*.76),j*.054);
  }
}
function waves(y,t,height,c){
  const pts=[];
  for(let i=-34;i<=34;i++){
    const x=i*54;
    pts.push([x,y+height*(sin(x*.012+t*2.7)+.23*sin(x*.036+t*4))]);
  }
  poly([...pts,[1900,1170],[-1900,1170]],c);
  line(pts,8,'#aedbe1');
  for(let j=1;j<66;j+=5){
    const [x,b]=pts[j];
    line([[x,b+32],[x+54,b+39],[x+124,b+21]],5,'#80bccb');
  }
}
function village(x,y,s,count=6){
  local(x,y,s,()=>{
    for(let i=0;i<count;i++){
      const a=i*183,h=119+104*hsh(i);
      box(a,-h,181,h,i%2?'#b58058':'#e5b975');
      shape([[a-13,-h],[a+86,-h-81],[a+198,-h]],i%2?wood:red);
      box(a+65,-81,48,81,'#573635');
      for(const dx of [17,127])box(a+dx,-h+18,35,42,brass);
    }
  });
}
function ship(x,y,s,t,dir=1,raid=false){
  local(x,y,s,()=>{
    for(const a of raid?[0]:[-118,106]){
      rod([a,-28],[a,-387],14);
      for(const d of [-1,1])line([[a,-363],[a+d*184,-72]],4,ink);
      rod([a-116,-327],[a+115,-327],11);
      const sail=[[a-103,-317],[a+97,-317],[a+124+8*sin(t*4),-219],[a+104,-123],[a-102,-123],[a-77,-222]];
      shape(sail,ivory);
      for(let i=-2;i<=2;i++)curve([a+36*i,-311],[a+36*i+46,-211],[a+36*i,-127],raid?17:4,raid?red:'#ca9960');
      shape([[a,-385],[a+122,-359+11*sin(t*5)],[a,-341]],red);
    }
    shape([[-349,-128],[-201,-92],[172,-92],[355,-156],[252,18],[-224,18]],wood);
    line([[-303,-85],[-175,-51],[162,-51],[302,-98]],11,brass);
    for(let j=-3;j<=3;j++){
      if(raid)disc(j*68,-67,31,31,j%2?red:brass);
      else box(j*68-12,-46,28,26,ink);
    }
  },.13*sin(t*2.7),dir);
}
function horse(x,y,s,t,c,rider=true){
  const a=t*12;
  local(x,y+8*sin(a),s,()=>{
    ell(0,4,154,17,'#30233244');
    curve([-99,-131],[-160,-146],[-204,-85+19*sin(a)],21,ink);
    for(const side of [-1,1])for(const leg of [-1,1]){
      const b=a+side*.68+leg*1.53;
      const hip=leg*76, knee=[hip+38*sin(b)+leg*14,-57+14*cos(b)];
      const foot=[hip+73*sin(b-.58),-10-27*max(0,cos(b))-8*sin(a)];
      rod([hip,-125],knee,22,c);
      rod(knee,foot,12,c);
      ell(...foot,15,8,ink);
    }
    disc(0,-129,116,49,c);
    shape([[42,-154],[106,-241],[157,-238],[107,-94]],c);
    line([[72,-169],[106,-235],[128,-239]],21,ink);
    shape([[117,-233],[113,-266],[141,-243],[158,-245],[205,-196],[186,-171],[136,-192]],c);
    ell(152,-221,6,6,ink);
    line([[176,-206],[165,-178],[31,-161]],5,brass);
    box(-49,-182,91,44,red);
    if(rider){
      rod([-16,-175],[20,-267],53,blue);
      disc(24,-286,31,33,ink);
      box(-11,-306,68,22,brass,11);
      rod([4,-234],[74,-185],13,wood);
      rod([-25,-161],[27,-108],22,ink);
      rod([-69,-169],[166,-361],8);
      shape([[141,-352],[192,-382],[155,-338]],ivory);
    }
  });
  plume(x-129*s,y,t,s);
}

function blaze(x,y,t,s=1){
  local(x,y,s,()=>{
    glow(0,-85,231,'#ff6225',.68);
    for(let j=-3;j<=3;j++){
      const h=231-41*abs(j)+36*sin(t*9+j*7);
      const a=j*24;
      poly([[a-48,0],[a-32,-h*.61],[a+21*sin(t*7+j),-h],[a+49,-h*.35],[a+33,0]],'#f45d26');
      ell(a,-34,26,h*.36,'#ffb527',.2*sin(t*8+j));
      ell(a,-18,19,h*.21,'#ffeb92');
    }
  });
}
function debris(t,c){
  for(let i=0;i<68;i++){
    const y=(t*173+1643*hsh(i))%1180-732;
    ell(2351*hsh(i+63)-1214+t*64+39*sin(i+t),y,4,10,c,.53+sin(i+t));
  }
}
function blast(x,y,age,s=1){
  if(age<0||age>2.3)return;
  local(x,y,s,()=>{
    if(age<.63){
      glow(0,-71,361,'#ffd780',.92);
      for(let j=0;j<8;j++){
        const a=j*PI/7;
        ell(124*cos(a)*age,-245*sin(a)*age,71,87,'#ee5827');
        ell(83*cos(a)*age,-181*sin(a)*age,47,69,'#ffe885');
      }
    }
    spark(0,-82,age,1.8);
    for(let i=0;i<11;i++){
      const radius=24+age*41;
      ell(sin(i*7)*146*age,-age*(132+107*hsh(i)),radius,radius,rgba('#3a3440',.66*(1-age/2.3)));
    }
  });
}
function infantry(x,y,s,t,c){
  local(x,y,s,()=>{
    for(const d of [-1,1]){
      const knee=[d*28+21*sin(t*10),-37+d*19*cos(t*10)];
      rod([0,-87],knee,21,c);
      rod(knee,[d*51*sin(t*10),-7-15*max(0,d*sin(t*10))],15,ink);
    }
    box(-36,-161,69,84,c,17);
    box(-54,-161,37,67,wood);
    disc(9,-191,29,35,ink);
    disc(3,-218,37,22,c);
    box(-42,-215,101,8,c);
    rod([-12,-96],[144,-181],10,wood);
    rod([86,-152],[171,-197],6,ink);
    rod([4,-128],[56,-132],17,c);
  });
}
function trackedVehicle(x,y,t,early){
  local(x,y+4*sin(t*14),1,()=>{
    const paint=early?'#927b51':'#697157';
    const track=early?[[-394,-178],[-242,-321],[280,-321],[406,-221],[263,-12],[-259,-12]]:
      [[-355,-112],[-324,-154],[314,-154],[366,-111],[286,-14],[-271,-14]];
    shape(track,ink);
    for(let j=0;j<track.length;j++){
      const a=track[j],b=track[(j+1)%track.length];
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      for(let k=t*213%31;k<length;k+=31){
        const p=k/length;
        ell(a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p,9,13,'#938679',Math.atan2(b[1]-a[1],b[0]-a[0]));
      }
    }
    for(let j=-3;j<=3;j++)wheel(j*81,-72,39,t*5);
    if(early){
      shape([[-352,-176],[-222,-285],[263,-285],[361,-214],[241,-77],[-244,-77]],paint);
      box(-116,-242,221,142,'#665f46');
      box(38,-221,99,81,paint);
      rod([121,-182],[269,-182],24,ink);
      for(let i=0;i<5;i++)box(-289+i*23,-186,10,62,ink);
    }else{
      shape([[-341,-139],[-273,-237],[189,-237],[328,-143]],paint);
      box(-317,-188,637,51,paint);
      box(-97,-369,98,39,paint);
      shape([[-202,-229],[-145,-335],[95,-335],[173,-227]],paint);
      rod([121,-281],[456,-298],27,'#525943');
      box(435,-323,59,47,'#474e3e');
      box(-116,-311,88,23,ink);
    }
    for(let j=-5;j<=5;j++)ell(j*48,-132,6,6,'#d2c497');
    plume(-318,-174,t,1,'#53494b');
    for(let j=0;j<21;j++)ell(j*41-407,6+17*sin(j+t*10),41,17,'#654335');
  });
}
function propPlane(x,y,s,t,transport=false){
  local(x,y,s,()=>{
    shape([[-97,3],[32,-137],[92,-127],[42,0]],'#465566');
    shape([[-235,-7],[-255,-88],[-217,-89],[-154,-33],[83,-41],[174,-26],[206,0],[187,26],[37,43],[-201,17]],'#697865');
    shape([[-36,-37],[-3,-76],[65,-76],[107,-36]],'#a0ccdc');
    line([[30,-76],[38,-36]],7,ink);
    shape([[-255,-7],[-161,-7],[-226,46],[-297,41]],'#475558');
    shape([[-89,6],[58,4],[102,143],[24,153]],'#899379');
    if(transport)for(let i=0;i<6;i++)box(-162+i*43,-18,18,15,'#e3bf70');
    for(const dy of transport?[-84,85]:[0]){
      const dx=transport?91:197;
      box(dx-73,dy-21,86,42,'#3a4048',14);
      ell(dx+19,dy,15,85,'#ffffff55');
      line([[dx+19,dy-78*cos(t*45)],[dx+19,dy+78*cos(t*45)]],9,ink);
      disc(dx+19,dy,12,12,brass);
    }
  },transport?.06:.43*cos(t*1.8));
}

function swordsman(x,y,d,t,reach){
  local(x,y,1,()=>{
    const dark='#211e30';
    shape([[-37,-184],[-113,-11],[-14,-11],[0,-73],[62,-10],[151,-10],[61,-166]],dark);
    box(-117,-17,101,19,dark);
    box(61,-17,105,19,dark);
    shape([[-78,-269],[24,-281],[82,-236],[44,-148],[-42,-143]],dark);
    disc(11,-309,43,46,dark);
    shape([[-102,-322],[15,-398],[125,-316]],dark);
    box(-47,-184,105,19,d===1?red:blue);
    for(let j=0;j<2;j++)curve([-41,-178],[-178,-221+29*sin(t*7)],[-238,-119+45*sin(t*8+j)],16,red);
    const grip=[67+49*reach,-218+37*reach];
    rod([-32,-251],grip,36,dark);
    local(...grip,1,()=>{
      rod([-63,0],[4,0],16,dark);
      rod([13,-22],[13,22],8,brass);
      curve([16,0],[156,7],[292,-33],14,ink);
      curve([16,0],[156,7],[292,-33],7,ivory);
    },-1.45+reach*.97);
  },0,d);
}
function wagon(x,y,s,t,racing,color){
  local(x,y,s,()=>{
    horse(246,0,1,t,color===blue?'#4c3839':'#b87040',false);
    rod([0,-76],[297,-111],11);
    line([[0,-177],[418,-194]],5,ink);
    if(racing){
      disc(-38,-244,37,39,ink);
      box(-82,-282,88,22,brass);
      rod([-82,-148],[-42,-215],48,color);
      rod([-42,-226],[58,-178],18,wood);
      shape([[-159,-141],[14,-144],[47,-198],[91,-174],[28,-55],[-131,-55]],color);
      line([[-151,-129],[24,-128],[51,-173]],9,brass);
      wheel(-75,-71,72,t*6);
    }else{
      box(-392,-302,401,206,color,26);
      box(-412,-325,441,38,wood);
      for(let i=-3;i<=-1;i++){
        box(i*118,-275,93,101,ink);
        box(i*118+12,-263,67,76,'#84abad');
        line([[i*118+47,-260],[i*118+47,-187]],6,ink);
      }
      for(let k=0;k<3;k++)box(-329+104*k,-387,99,61,wood,9);
      for(const a of [-331,-41])wheel(a,-82,82,t*5);
      disc(49,-244,28,32,ink);
      box(-6,-277,106,14,wood);
      box(12,-313,57,48,wood);
      rod([39,-206],[14,-133],43,blue);
      rod([35,-196],[88,-161],18,ink);
    }
    plume(-233,6,t,1.1);
  });
}

function temple(x,y,s){
  local(x,y,s,()=>{
    for(let i=-3;i<=3;i++){
      const a=68*i;
      box(a-19,-198,38,198,ivory);
      line([[a,-183],[a,-16]],6,'#c59864');
      box(a-25,-208,50,19,brass);
    }
    box(-267,-226,534,25,ivory);
    shape([[-291,-232],[0,-356],[291,-232]],ivory);
    shape([[-209,-248],[0,-328],[209,-248]],red);
    disc(0,-281,23,23,brass);
    box(-266,-11,532,26,ivory);
  });
}
function giant(x,d,t,punch){
  local(x,29,1,()=>{
    const color=d===1?'#402842':'#282941';
    const light=d===1?'#ffc650':'#9ce2f3';
    shape([[-187,96],[-148,-246],[-218,-347],[34,-361],[165,-314],[101,-94],[183,117]],color);
    disc(-21,-423,92,101,color);
    shape([[-114,-434],[-143,-561],[-69,-506],[-13,-582],[31,-517],[112,-543],[61,-447]],color);
    line([[4,-451],[59,-458]],12,light);
    for(const k of [-1,1]){
      const strike=d===k?punch:1-punch;
      const elbow=[k*104+61,-131+61*sin(t*3+k)];
      const hand=[132+317*strike,-241-146*strike+36*k];
      rod([k*105,-281],elbow,94,color);
      rod(elbow,hand,89,color);
      disc(...hand,65,71,color);
      for(let j=-1;j<=1;j++)line([[hand[0]+j*27,hand[1]-52],[hand[0]+j*27,hand[1]-18]],7,ink);
      line([[hand[0]-73,hand[1]+39],[hand[0]-28,hand[1]+81]],12,light);
    }
  },.1*sin(t*3),d);
}
function tentacle(x,y,d,t,rise){
  if(rise<=0)return;
  let last=[x,y];
  for(let j=1;j<=21;j++){
    const p=j/21, r=71-57*p;
    const tip=[x+d*(sin(p*5+t*2)*129*p+168*p*p),y-538*p*rise+131*p**6];
    rod(last,tip,2*r,'#5c416c');
    disc(tip[0]-d*r*.72,tip[1],.28*r,.31*r,'#d4878c');
    last=tip;
  }
}

const scenes={
  flood_rush(t){
    const y=312-min(4,t)*94;
    for(const x of [-673,546]){
      shape([[x-288,72],[x,-273],[x+282,72]],'#d09c5b');
      shape([[x,-273],[x+282,72],[x+74,72]],wood);
    }
    for(let j=-4;j<=4;j++){
      const x=j*228,h=129+107*hsh(j);
      box(x-104,184-h,201,h,'#c68851');
      box(x-121,154-h,237,32,brass);
      box(x-46,47,64,137,ink);
      box(x+39,44,31,47,blue);
    }
    for(const x of [-594,247,673]){
      rod([x,166],[x+37,-194],32);
      for(let j=-3;j<=3;j++)ell(x+37+j*51,-207+j*j*9,113,28,'#4f733c',j*.35);
    }
    waves(y,t,29,'#38818b');
    local((t*374)%2441-768,y+19*sin(t*4),1,()=>{
      shape([[-175,-82],[191,-71],[111,21],[-106,13]],wood);
      line([[-127,-39],[152,-35]],9,brass);
    },.24*sin(t*4));
    for(let i=0;i<8;i++)ell((i*279+481*t)%2218-1109,y+28+23*sin(t*4+i),75,14,'#875136',.3*sin(t+i));
    waves(y+78,t*1.4,23,'#28566b');
    spray(312,61,t-1.23,1.26);
  },
  plague_street(t){
    for(let i=-4;i<=4;i++){
      const x=279*i,h=341+hsh(i)*194;
      box(x-139,89-h,278,h,'#6b5360');
      shape([[x-166,92-h],[x,-61-h],[x+167,92-h]],ink);
      for(const d of [-1,1]){
        rod([x+118*d,79],[x-91*d,101-h],13,'#372535');
        box(x+72*d-29,-229,59,81,i%3?ink:brass);
        line([[x+d*72,-229],[x+d*72,-148]],7,ink);
      }
      box(x-47,-68,94,154,ink,31);
    }
    for(const x of [-661,473]){
      blaze(x,123,t+x,.66);
      box(x-67,97,134,56,ink);
      plume(x,37,t,1.92,'#adb1b8');
    }
    local(-835+t*289,288+5*sin(t*8),1,()=>{
      horse(357,0,1.06,t*.39,'#ac7956',false);
      rod([-313,-82],[352,-103],16);
      for(let i=0;i<3;i++)local(-62,-154-i*54,.95,()=>{
        disc(-153,-6,56,46,'#d2c5ae');
        box(-117,-58,338,102,'#ab9c8d',46);
        for(const a of [-76,147])rod([a,-51],[a,41],9,wood);
      },.05*sin(i+t));
      for(let j=0;j<3;j++)box(-307,-205+j*39,484,38,wood);
      for(const d of [-1,1])wheel(-66+146*d,-68,72,t*4);
    });
  },
  zeus_lightning(t){
    shape([[-1077,388],[-429,-84],[-253,-66],[0,-329],[736,112],[1115,403]],'#4c485e');
    shape([[-331,72],[0,-329],[218,-180],[25,-213],[-48,-121],[-67,-176]],ivory);
    temple(-286,97,.98);
    for(let i=-6;i<=6;i++)ell(i*162+36*sin(i+t),-485+48*sin(i),198,115,'#292c4d');
    for(const [x,hit] of [[-181,1.25],[341,3.3]]){
      bolt(x,149,t-hit);
      spark(x,123,t-hit,1.59,ivory);
    }
    for(let i=-8;i<=8;i++)ell(i*145+88*sin(i+t),274+59*sin(i),216,92,'#d0d1da');
  },
  titan_clash(t){
    const strike=min(1,max(0,1.17-abs(t-1.6)*2.3,1.17-abs(t-3.5)*2.3));
    for(const d of [-1,1])giant(-d*(525-98*strike),d,t,strike);
    for(const hit of [1.6,3.5]){
      spark(0,-329,t-hit,2.4);
      if(t>=hit&&t<hit+.48)glow(0,-316,444,brass,.75);
    }
    for(let i=-3;i<=3;i++){
      const x=i*316,y=-113+82*sin(i);
      shape([[x-448,254],[x,y],[x+409,254]],'#51425a');
      poly([[x,y],[x+409,254],[x+53,198]],'#362c48');
    }
    temple(0,311,.48);
    for(const d of [-1,1])plume(d*259,259,t,1.33,'#ba9395',d);
  },
  sea_monster(t){
    for(const d of [-1,1]){
      tentacle(d*535,171,-d,t+d,min(1,t*.76));
      tentacle(d*281,116,d,t+d,min(1,t*.56));
    }
    ship(36*sin(t*2),96+53*sin(4*t),.94,t*1.4);
    waves(137,t,35,'#326577');
    for(const d of [-1,1]){
      tentacle(d*405,279,-d,t*1.7+d,min(.74,max(0,t-1.33)));
      spray(d*389,207,t-(d<0?1:2.7),1.12);
    }
    waves(261,t,42,'#183e52');
  },
  thor_storm(t){
    for(let j=0;j<4;j++)for(let i=0;i<9;i++){
      const a=i*2*PI/9+t*(.59+j*.13);
      ell((823-144*j)*cos(a),-489+j*81+58*sin(a),189-j*23,51,shade('#404460',.084*j));
    }
    const y=-89+77*sin(t*3);
    for(const hit of [1.7,3.7]){
      bolt(0,157,t-hit);
      spark(0,y,t-hit,1.4,ivory);
      spray(0,159,t-hit,.91);
    }
    local(0,y,1,()=>{
      glow(0,0,322,'#9feaff',.48);
      rod([0,-29],[0,238],41);
      for(let j=0;j<6;j++)line([[-21,72+j*27],[21,88+j*27]],9,brass);
      box(-204,-103,408,186,'#68768b',22);
      for(const d of [-1,1]){
        box(d*162-23,-118,46,218,'#b0cbda');
        line([[d*61,-77],[d*117,-13],[d*61,56]],14,brass);
      }
      shape([[-48,-7],[0,-85],[48,-7],[0,61]],'#adf6ff');
    },.5*sin(t*3));
    waves(221,t,68,'#17435e');
  },
  musket_volley(t){
    for(let j=0;j<7;j++){
      const age=t-1.82-j*.043;
      local(-728+j*193,76+j*32,.74+j*.058,()=>{
        for(const d of [-1,1]){
          rod([d*31,-136],[d*49,-9],29,ivory);
          box(d*49-14,-58,34,61,ink);
        }
        box(-49,-255,107,129,blue,18);
        for(const d of [-1,1])line([[d*38,-241],[-d*41,-128]],14,ivory);
        disc(7,-296,47,49,ink);
        box(-48,-408,107,96,ink);
        box(-57,-330,138,17,brass);
        disc(5,-377,15,15,brass);
        ell(-33,-429,15,42,red,.24);
        const recoil=age>0?31*Math.exp(-age*7):0;
        local(-recoil,-249,1,()=>{
          rod([-46,9],[221,0],15,wood);
          rod([137,-5],[293,-7],9,ink);
          line([[298,-12],[333,-19]],5,ivory);
          if(age>0&&age<.26)blaze(295,-2,t,.31);
          spark(301,-11,age,.53);
        },-.73*max(0,1-t));
        rod([-22,-202],[87,-239],23,blue);
      });
    }
    for(let i=0;i<7;i++){
      const age=t-1.82-i*.043;
      if(age<=0)continue;
      for(let j=0;j<8;j++){
        const r=29+min(122,age*96);
        ell(-515+i*212+age*99+61*sin(j*4),-113+21*i-age*(59+82*hsh(j)),r,r*.75,rgba('#faf3df',.72*max(0,1-age/3.3)));
      }
    }
  },
  longship_raid(t){
    const x=-907+min(4.36,t)*269;
    shape([[182,80],[513,-56],[1289,-57],[1492,671],[807,533]],'#957347');
    village(392,71,.83,5);
    ship(x,159+16*sin(t*2.7),1.08,t,1,true);
    curve([x+311,71],[x+406,-92],[x+349,-139],25,wood);
    shape([[x+327,-128],[x+327,-184],[x+419,-135],[x+408,-115]],brass);
    for(let i=-3;i<=3;i++){
      const a=x+i*75,b=a+106*sin(t*5);
      rod([a,114],[b,235],8);
      if(cos(t*5)>0)ell(b,231,58,8,ivory);
    }
    waves(205,t,14,'#32728a');
    spray(x+318,185,t-3.8,.73);
  },
  stagecoach_chase(t){
    for(let j=0;j<3;j++){
      const x=1267-j*869-t*247;
      box(x,21,39,173,'#405e3f',18);
      line([[x+16,105],[x-51,81],[x-51,36]],21,'#405e3f');
    }
    horse(-998+202*t,92,.89,t,wood);
    horse(-1251+213*t,258,1.07,t+.27,'#533639');
    wagon(-443+238*t,266+5*sin(22*t),1.1,t,false,red);
  },
  samurai_duel_wind(t){
    const reach=max(0,1-abs(t-2.37)*2,1-abs(t-3.76)*2);
    for(let j=-22;j<=22;j++){
      const x=j*52;
      curve([x,339],[x+27,116],[x+86+49*sin(t*5+j*.16),57+sin(j)*67],10,'#9c773b');
    }
    for(const d of [-1,1]){
      const gap=487-172*reach+max(0,1.4-t)*193;
      swordsman(-d*gap,233,d,t,reach);
      plume(-d*gap,256,t,.64);
    }
    for(const hit of [2.37,3.76])spark(0,-77,t-hit);
    for(let i=0;i<38;i++)ell((i*277+t*567)%2117-1132,-167+426*hsh(i)+63*sin(i+t*4),18,5,'#f3ca92',i+t);
  },
  chariot_race(t){
    box(-1320,-293,2640,352,'#c07851');
    for(let i=-6;i<=6;i++){
      const x=i*196;
      box(x-67,-142,138,202,'#67363c',53);
      box(x-83,-52,169,114,'#67363c');
      for(let j=-3;j<=3;j++){
        const y=-211+11*sin(t*7+j+i);
        disc(x+26*j,y,16,18,j%2?ink:ivory);
        box(x+26*j-12,y+18,24,37,j%2?red:blue);
      }
    }
    box(-1340,-173,2680,29,brass);
    for(const x of [-673,0,673])flag(x,-184,t,red);
    wagon(-521+t*314,106,.82,t,true,blue);
    wagon(-1157+t*379,301,1.22,t+.21,true,red);
  },
  volcano_eruption(t){
    const age=max(0,t-1.03);
    shape([[-1113,109],[-151,-308],[77,-303],[851,92]],'#623844');
    for(let j=-3;j<=3;j++){
      const x=j*32;
      const p=min(1,age*.64);
      line([[x,-302],[x+p*j*84,-308+153*p],[x+p*j*102,-310+201*p],[x+p*j*182,-309+384*p]],16,'#ff6028');
    }
    if(age>0){
      glow(-34,-315,296,'#ed5921',.87);
      for(let i=0;i<24;i++){
        const p=min(age,(age+i*.18)%2.6);
        ell(-53+p*149*sin(i)+p*54,-291-p*159,34+64*p,44+38*p,'#433747');
        const u=min(age,(age+i*.13)%1.8);
        ell(-51+u*384*sin(i*7),-297-u*451+u*u*337,11,22,brass,i);
      }
    }
    village(-1163,216,1.33,10);
    for(let i=-3;i<=3;i++)box(73*i-25,-36,52,312,ivory);
    shape([[-336,-29],[0,-191],[336,-29]],'#da8560');
    disc(0,-93,24,24,brass);
    box(-324,263,648,31,ivory);
    blast(487,162,t-3.36);
    debris(t,'#dfc4aa');
  },
  city_burning(t){
    village(-1182,42,1.16,12);
    for(let i=-5;i<=5;i++){
      const x=i*209;
      plume(x,-118,t+i,1.9,'#352837',1);
      blaze(x,-37,t+i,1.1+.56*hsh(i));
    }
    village(-1031,264,1.38,9);
    blast(155,62,t-2.4,1.3);
    for(const x of [-601,-244,421,804])blaze(x,186,t+x,.86);
    debris(t,'#ffbd58');
  },
  ww1_trench_charge(t){
    for(let i=-6;i<=6;i++){
      const p=min(1,max(0,(t-.12*i)/1.45));
      infantry(i*187+max(0,t-1.45)*102,393-274*p,.85,t+i,'#81775a');
    }
    for(let i=-6;i<=6;i++){
      const x=i*179;
      box(x-91,212,177,279,'#654737');
      for(let j=0;j<2;j++)box(x-108+j*67,179+j*58,179,61,'#9d865b',28);
    }
    blast(-344,124,t-1.5);
    blast(485,101,t-3.6,1.32);
    for(let i=-3;i<=3;i++)rod([i*331,442],[i*331-39,236],19);
    for(let j=0;j<2;j++)for(let i=-18;i<=18;i++){
      const x=62*i,y=268+67*j+23*sin(i);
      line([[x,y],[x+62,268+67*j+23*sin(i+1)]],6,ink);
      line([[x-9,y-14],[x+9,y+14]],5,ink);
      line([[x-9,y+14],[x+9,y-14]],5,ink);
    }
  },
  tank_advance(t,era){
    const early=era==='ww1';
    for(let j=0;j<5;j++){
      const y=104+j*65;
      ell(-375+j*147,y,896-j*24,54,'#6c4a39');
      for(let k=0;k<9;k++)ell(k*207-870,y,78,6,'#9d7962');
    }
    local(135*t-105,71,.55,()=>trackedVehicle(0,0,t,early));
    blast(481,146,t-1.3);
    trackedVehicle(-645+247*t,274,t,early);
  },
  dogfight(t){
    const flight=(time,leader)=>{
      const phase=time*1.8+leader*.73;
      return [-1261+time*481+leader*474,-175+154*sin(phase)+leader*35];
    };
    for(const leader of [0,1]){
      const [x,y]=flight(t,leader);
      for(let i=1;i<26;i++){
        const [a,b]=flight(t-i*.042,leader);
        const smoke=leader&&t-i*.042>1.67;
        ell(a-107,b,24+i*.98,smoke?17+i*1.3:9,rgba(smoke?'#403b47':'#fff5df',.83-i*.031));
      }
      if(!leader&&t>1.3&&t<2.68){
        const p=t*7%1;
        const targetY=flight(t,1)[1];
        line([[x+149+211*p,y+(targetY-y)*p],[x+216+211*p,y+(targetY-y)*(p+.21)]],7,brass);
      }
      propPlane(x,y,.66+leader*.06,t);
      if(leader)spark(x-86,y,t-1.67,.78);
    }
  },
  paratroopers(t){
    propPlane(-817+t*354,-385,.82,t,true);
    for(let j=0;j<8;j++){
      const age=t-j*.42-.17;
      if(age<=0)continue;
      const open=min(1,max(0,(age-.33)*2.9));
      local(-754+164*j+26*sin(t+j),-298+min(.65,age)*230+max(0,age-.65)*(j%2?45:101),j%2?.48:.72,()=>{
        if(open>0){
          for(let i=-3;i<=3;i++)line([[0,29],[i*49*open,-131]],3,ivory);
          local(0,-129,open,()=>{
            shape([[-151,5],[-135,-63],[-91,-107],[-43,-126],[35,-126],[94,-106],[136,-63],[151,5]],'#e6d6ad');
            for(let i=-2;i<=2;i++){
              curve([i*21,-124],[i*55,-82],[i*51,5],5,'#85725e');
              ell(i*51,-3,25,14,ivory);
            }
          });
        }
        infantry(0,119,.45,t+j,'#5a634d');
      },.12*sin(age*3));
    }
  },
  beach_landing(t){
    for(const d of [-1,1]){
      const y=35+min(t,3.7)*49;
      local(d*(459-39*t),y,.58+min(3.7,t)*.117,()=>{
        for(let i=-2;i<=2;i++)infantry(i*63,-32,.64,0,'#747a51');
        shape([[-262,-145],[262,-145],[206,22],[-206,22]],'#485868');
        for(const a of [-1,1])box(a*214-19,-189,38,189,'#74818a');
        const drop=min(1,max(0,t-3.57));
        box(-184,-172+185*drop,368,188-65*drop,'#858d89');
        for(let j=-3;j<=3;j++)box(j*47-9,-154+185*drop,18,153-65*drop,'#5d686d');
      },.043*sin(t*5+d));
    }
    waves(191+min(t,3.7)*19,t,16,'#43879a');
    shape([[-1403,317],[-379,334],[241,293],[1391,322],[1401,991],[-1403,991]],'#d2b483');
    for(const [x,hit] of [[-552,1.2],[92,3.5]]){
      blast(x,149,t-hit,.77);
      spray(x,202,t-hit-.1,1.41);
    }
    for(const x of [-704,-145,628]){
      rod([x-89,427],[x+95,248],24,ink);
      rod([x+84,425],[x-79,273],24,ink);
    }
  },
  wind(t){
    for(let j=0;j<13;j++){
      const x=j*132-762;
      rod([x,226],[x-24,-84],25);
      for(let k=0;k<5;k++)ell(x+55+22*sin(t*4+k),-148+k*26,132-k*9,35,'#466342',.24);
    }
    for(let j=0;j<49;j++)ell((j*283+t*447)%2180-1090,185-435*hsh(j)+63*sin(t*4+j),17,6,brass,t+j);
  },
  battle_ancient(t,era){
    const gap=max(0,1.6-t)*247+abs(sin((t-1.6)*PI/1.7))*56;
    for(const d of [1,-1]){
      const color=d===1?red:blue;
      flag(-d*(467+gap),-101,t,color);
      for(let i=5;i>=0;i--){
        const x=-d*(86+gap+145*i), y=217-i*21+8*sin(t*8+i);
        local(x,y,1,()=>{
          for(const k of [-1,1])rod([k*35,-104],[k*48,0],23,ink);
          disc(0,-212,51,55,ink);
          box(-54,-261,110,34,brass,15);
          rod([-85,-133],[227,-266+27*sin(i+t*7)],9);
          shape([[199,-270+27*sin(i+t*7)],[263,-281+27*sin(i+t*7)],[216,-243+27*sin(i+t*7)]],ivory);
          if(era==='rome')box(-47,-197,145,191,color,22);
          else disc(28,-110,97,97,color);
          disc(28,-110,54,54,brass);
          disc(28,-110,31,31,ink);
          for(let j=0;j<8;j++)ell(28+70*cos(j*PI/4),-110+72*sin(j*PI/4),6,6,ivory);
        },0,d);
        plume(x,y,t+i,.61,'#edc893',-d);
      }
    }
    for(const hit of [1.6,3.3])spark(0,32,t-hit,1.4);
  },
  gallop(t){
    for(let j=0;j<2;j++)for(let i=0;i<6;i++){
      horse(-701+414*t-i*406-j*206,77+j*188,.76+j*.34,t+i*.31+j,i%2?wood:'#623935');
    }
  },
  sea_storm(t){
    bolt(481,102,t-2.2);
    ship(-213+83*t,151+69*sin(t*2.7),1.3,t);
    waves(185,t,57,'#165368');
    for(const hit of [1,3.2])spray(347,196,t-hit,1.2);
  },
  naval_battle(t){
    for(const d of [-1,1]){
      const x=-d*(578-t*37);
      ship(x,144+16*sin(t*2.7),.97,t,d);
      const age=t-(d===1?1.1:3.1);
      if(age>0){
        spark(x+d*291,48,age,1.45);
        plume(x+d*276,60,age,1.45,'#eee1c7',d);
        if(age<.8)disc(x+d*(270+575*age),48+133*age*age,11,11,ink);
        spray(x+d*730,143,age-.8);
      }
    }
    waves(156,t,18,'#226584');
  },
  arrow_volley(t){
    for(let i=0;i<13;i++){
      const x=-904+i*55;
      disc(x,123,25,28,ink);
      box(x-22,148,48,94,blue);
      curve([x+3,73],[x+126,88],[x+64,185],9,wood);
      line([[x+3,73],[x+12,157],[x+64,185]],3,ivory);
    }
    for(let i=0;i<55;i++){
      const p=(t-.6-hsh(i+183)*.78)/3.2;
      if(p<0)continue;
      const q=min(1,p),h=343+hsh(i+31)*223;
      local(-903+hsh(i)*583+q*1258,124+q*99-4*q*(1-q)*h,.81,()=>{
        rod([-89,0],[0,0],5);
        shape([[0,-8],[28,0],[0,8]],ink);
        line([[-92,-10],[-68,0],[-92,10]],6,red);
      },Math.atan2(99-4*h*(1-2*q),1329));
    }
    for(let j=0;j<4;j++){
      const x=361+j*161;
      disc(x,196,64,74,red);
      disc(x,196,42,52,brass);
      disc(x,196,24,31,red);
    }
  },
  siege(t){
    const angle=-.26+2.29*min(1,max(0,(t-1.2)*2));
    for(let i=0;i<7;i++)for(let j=0;j<5;j++){
      const hit=t>3.3&&i<3&&j>=3;
      box(342+i*124,169-j*77+(hit?min(361,(t-3.3)**2*410):0),120,73,'#91807b');
      if(j===4&&i%2===0)box(342+i*124,-215,115,72,'#91807b');
    }
    flag(767,-167,t,red);
    for(const d of [-1,1]){
      rod([-512+d*185,205],[-512,-82],32);
      wheel(-512+d*176,191,61,0);
    }
    rod([-737,166],[-291,166],30);
    local(-512,-82,1,()=>{
      rod([-126,0],[354,0],22);
      box(-186,-53,94,111,'#65524b');
      if(t<1.7)disc(354,0,37,37,'#474352');
    },PI+angle);
    const u=(t-1.7)/1.6;
    if(u>=0&&u<1)disc(-355+789*u,-399+369*u-608*u*(1-u),38,38,'#474352');
    if(u>=1){
      line([[436,-30],[503,35],[481,59],[592,183]],13,ink);
      plume(473,8,t-3.3,2,'#c9ac8c',1);
      spark(451,-38,t-3.3,1.48);
    }
  },
};

export function outdoorAction(id,o,weatherOverlay){
  const t=5*max(0,(o.u??o.t0??0)-(o.t0??0))/(o.dur||5);
  const sea=['sea_storm','naval_battle','beach_landing','longship_raid','sea_monster','thor_storm'].includes(id);
  const [sky,haze]=skies[o.tod]||skies.day;
  const night=o.tod==='night';
  markBroll('action.'+id);
  if(o.dof)dof(o.dof);
  back(()=>{
    P.rr(-3000,-1700,6000,3500,0);
    vgrad(-680,186,sky,haze);
    glow(-527,-308,287,ivory,.37);
    ell(-527,-308,79,79,night?'#e0e8fa':'#ffecad');
    for(let i=0;i<12;i++)for(let j=-2;j<=2;j++){
      ell(i*375-2260+t*34+j*64,-325-231*hsh(i)+9*j*j,108,69-11*abs(j),rgba(sea?ink:ivory,.21));
    }
  },{par:.2});
  back(()=>{
    for(let i=-5;i<=5;i++){
      const x=341*i,y=-68-hsh(i+11)*184;
      poly([[x-476,156],[x,y],[x+425,156]],shade(sky,.22));
      poly([[x,y],[x+425,156],[x+18,156]],shade(sky,.04));
    }
  },{par:.45});
  back(()=>{
    if(sea)waves(14,t,25,'#37677e');
    else{
      for(let i=-13;i<=13;i++){
        const x=i*109;
        poly([[x-92,68],[x,-141*hsh(i)],[x+86,68]],night?'#28263d':'#466353');
      }
    }
  },{par:.88});
  back(()=>{
    if(sea)waves(89,t,37,'#214961');
    else{
      P.rr(-2400,55,4800,1300,0);
      const muddy=id==='tank_advance'||id==='ww1_trench_charge';
      vgrad(55,608,night?'#51405a':muddy?'#886b4d':'#b19156',night?'#1a2135':'#534333');
      for(let i=0;i<75;i++)ell(3200*hsh(i)-1600,73+411*hsh(2*i),23+72*hsh(i*5),5,'#392a3440');
    }
  },{par:1});
  put(185,()=>scenes[id](t,o.era));
  front(()=>{
    if(id==='beach_landing')for(let i=-7;i<=7;i++)ell(i*145,519,103,83,'#876e56');
    else if(sea)waves(395,t,39,'#12394d');
    else for(let j=-26;j<=26;j++){
      const x=j*61;
      ell(x,561,39,126+103*hsh(j),night?'#19172a':'#3a4027',.36+.22*sin(t*4+j));
    }
  },{par:1.25,blur:7});
  weatherOverlay(o.weather,.83);
}
