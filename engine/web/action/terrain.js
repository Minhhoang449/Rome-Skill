import { ell, rr, line, poly, shade, rgba, hsh, back, put, front, P, vgrad } from '../core.js';
import { local, disc, box, shape, rod, ink, wood, brass, red, ivory } from './paint.js';
import { bolt, waves } from './fx.js';

const { sin, abs }=Math;

const skies={
  night:['#11162e','#626080'], dawn:['#675984','#ffc58a'], dusk:['#763e61','#ffab69'],
  day:['#338dc0','#f9e6ae'], overcast:['#23374d','#92a7b4']
};
export function village(x,y,s,count=6){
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

export function temple(x,y,s){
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

function horizon(kind,t,night){
  const green=night?'#25283c':'#457058';
  switch(kind){
    case 'snowForest':
      for(let i=-11;i<=11;i++){
        const x=i*125;
        rod([x,96],[x,-179],16);
        for(let j=0;j<3;j++){
          const y=44-j*93-73*hsh(i);
          shape([[x-112,y],[x,y-184],[x+112,y]],green);
          poly([[x-68,y-73],[x,y-184],[x+64,y-73],[x+12,y-95]],'#edf4f7');
        }
      }
      break;
    case 'desert':
    case 'beach':
      for(let i=-4;i<=4;i++)ell(425*i,126,472,85+114*hsh(i),kind==='desert'?'#db9754':'#477f92');
      if(kind==='beach')waves(48,t,18,'#38829a');
      break;
    case 'wall':
      for(let i=-10;i<=10;i++){
        for(let j=0;j<4;j++)box(i*162+j%2*81,-229+j*82,159,80,'#887773');
        box(i*162,-288,79,59,'#887773');
      }
      break;
    case 'harbor':
      village(-1261,43,1,14);
      for(let j=-4;j<=4;j++){
        rod([j*281,92],[j*281,-357],13);
        line([[j*281-152,69],[j*281,-342],[j*281+137,68]],5,ink);
      }
      break;
    case 'street':
      village(-1483,94,1.65,10);
      break;
    case 'trench':
      for(let j=-8;j<=8;j++){
        box(169*j-97,-71,180,148,wood);
        for(let k=0;k<2;k++)box(169*j+k*54-128,-107+k*64,165,64,'#927856',26);
      }
      break;
    case 'mountains':
      for(let j=-3;j<=3;j++){
        const x=j*571,y=-392+hsh(j)*149;
        shape([[x-490,123],[x,y],[x+416,123]],'#585971');
        poly([[x-98,y+106],[x,y],[x+83,y+105],[x+13,y+69]],ivory);
      }
      break;
    default:
      for(let j=-18;j<=18;j++)ell(j*81,62,96,31+hsh(j)*68,green);
  }
}
const surfaces={grass:'#88924a',desert:'#ecb05c',snowForest:'#d6e7eb',beach:'#d9ab76',
  mountains:'#86746e',trench:'#6b503b',wall:'#a18769',harbor:'#367488',street:'#ac8b70',rice:'#639769'};
export const terrains=Object.keys(surfaces);

function weatherPass(weather,t){
  if(weather==='none')return;
  if(weather==='fog'||weather==='sand'){
    for(let i=0;i<9;i++)ell(i*467-1987+136*sin(t+i),-171+406*hsh(i),724,174,
      weather==='fog'?'#e1eef641':'#eca34d67');
    if(weather==='fog')return;
  }
  const snow=weather==='snow',sand=weather==='sand';
  for(let j=0;j<84;j++){
    const x=(3571*hsh(j)+(sand?1052:81)*t)%3348-1674;
    const y=(1843*hsh(j+21)+t*(snow?135:sand?29:1097))%1632-816;
    if(snow)ell(x+22*sin(t+j),y,6,6,ivory);
    else line([[x,y],[x+(sand?53:-19),y+(sand?3:57)]],4,sand?'#ffe1a688':'#d1edfa88');
  }
  if(weather==='storm')bolt(470,51,t-2.1);
}

export function actionWeather(weather,t){
  front(()=>weatherPass(weather,t),{par:1.25,blur:0});
}

// Each callback draws in world coordinates on its own parallax plane.
export function terrain(kind,{t=0,tod='day',weather='none',layers={}}={}){
  if(!Object.hasOwn(surfaces,kind))throw Error('Unknown terrain '+kind);
  const night=tod==='night';
  const [sky,haze]=skies[tod]??skies.day;
  back(()=>{
    P.rr(-2920,-1630,5840,3140,0);
    vgrad(-648,138,sky,haze);
    ell(-478,-337,74,74,ivory);
    for(let i=-5;i<=5;i++)for(let j=-2;j<=2;j++){
      ell(i*407+69*j+37*t,-346-154*hsh(i)+11*j*j,112,70-11*abs(j),rgba(weather==='storm'?ink:ivory,.32));
    }
    layers.sky?.(t);
  },{par:.2});
  back(()=>{
    for(let i=-5;i<=5;i++){
      const x=i*391;
      poly([[x-473,122],[x,-304*hsh(i)],[x+411,122]],shade(sky,.13));
    }
    layers.distance?.(t);
  },{par:.45});
  back(()=>{
    horizon(kind,t,night);
    layers.middle?.(t);
  },{par:.88});
  back(()=>{
    const c=shade(surfaces[kind],night?-.48:0);
    P.rr(-3000,66,6000,1410,0);
    vgrad(66,680,c,shade(c,-.28));
    if(kind==='harbor')waves(79,t,14,c);
    if(kind==='beach'){
      waves(71,t,18,'#367488');
      waves(213+22*sin(t*2),t,14,c);
    }
    if(kind==='rice')for(let j=0;j<5;j++){
      const y=102+j*85;
      line([[-1694,y],[1694,y]],26,'#81b8a8');
      for(let i=-20;i<=20;i++)line([[i*69,y],[i*69+17*sin(t*4+i),y-53]],8,'#425633');
    }
    if(kind==='street')for(let i=-12;i<13;i++)line([[i*137,66],[i*442,813]],4,ink);
    if(kind==='trench')for(let i=-6;i<=6;i++)box(i*238,274,236,62,wood);
  },{par:1});
  put(180,()=>layers.ground?.(t),{par:1});
  front(()=>{
    for(let i=-14;i<=14;i++){
      const grass=kind==='grass'||kind==='rice';
      ell(i*97,578+63*hsh(i),grass?42:138,grass?208:132,shade(surfaces[kind],-.53),.23*sin(t*3+i));
    }
    layers.foreground?.(t);
  },{par:1.25,blur:8});
  front(()=>weatherPass(weather,t),{par:1.25,blur:0});
}
