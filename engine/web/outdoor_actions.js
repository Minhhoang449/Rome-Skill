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

const scenes={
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
  const sea=['sea_storm','naval_battle'].includes(id);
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
      vgrad(55,608,night?'#51405a':'#b19156',night?'#1a2135':'#534333');
      for(let i=0;i<75;i++)ell(3200*hsh(i)-1600,73+411*hsh(2*i),23+72*hsh(i*5),5,'#392a3440');
    }
  },{par:1});
  put(185,()=>scenes[id](t,o.era));
  front(()=>{
    if(sea)waves(395,t,39,'#12394d');
    else for(let j=-26;j<=26;j++){
      const x=j*61;
      ell(x,561,39,126+103*hsh(j),night?'#19172a':'#3a4027',.36+.22*sin(t*4+j));
    }
  },{par:1.25,blur:7});
  weatherOverlay(o.weather,.83);
}
