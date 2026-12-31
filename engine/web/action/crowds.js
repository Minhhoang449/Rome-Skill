import { line, curve, hsh } from '../core.js';
import { local, disc, box, shape, rod, ink, wood, brass, red, ivory, blue } from './paint.js';

const { sin, cos, max }=Math;

export function infantry(x,y,s,t,c){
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

export function swordsman(x,y,d,t,reach){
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

const dress={
  egypt:['linen','#e6bb76'],greece:['crest','#926c46'],rome:['crest','#a54636'],
  viking:['cap','#476878'],medieval:['helm','#687282'],japan:['kabuto','#85392c'],
  renaissance:['beret','#a86c42'],france:['tricorn','#51748a'],napoleon:['shako','#384f69'],
  wildwest:['brim','#985938'],victoria:['top','#4c4143'],ww1:['steel','#796f4a'],ww2:['steel','#516044']
};
function silhouette(t,era,soldiers,colour){
  const [hat,c]=dress[era]??['cap',blue];
  const cloth=colour??c;
  for(const d of [-1,1]){
    const stride=sin(t)*d;
    rod([0,-69],[stride*34,-9-13*max(0,d*cos(t))],15,ink);
    rod([0,-118],[-stride*32,-76],14,ink);
  }
  shape([[-24,-134],[22,-134],[35,-51],[-34,-51]],cloth);
  disc(0,-154,24,26,ink);
  if(hat==='crest')curve([-17,-172],[-6,-223],[33,-188],16,red);
  if(hat==='tricorn'||hat==='kabuto')shape([[-41,-192],[0,-172],[41,-192],[25,-158],[-26,-158]],ink);
  else if(hat==='linen')shape([[-29,-177],[19,-179],[-12,-119],[-46,-124]],ivory);
  else if(hat==='helm')shape([[-29,-162],[0,-202],[29,-162]],cloth);
  else {
    const h=['top','shako'].includes(hat)?43:21;
    box(-22,-164-h,44,h,hat==='beret'?red:cloth,hat==='steel'?13:5);
    box(hat==='brim'?-46:-31,-168,hat==='brim'?92:62,7,ink);
  }
  if(!soldiers)return;
  if(['ww1','ww2','napoleon','renaissance','france','wildwest','victoria'].includes(era)){
    rod([-25,-74],[86,-137],9,wood);
    rod([71,-129],[121,-155],4,ink);
  }else{
    rod([35,-37],[61,-223],6);
    shape([[51,-214],[65,-247],[72,-211]],ivory);
    if(era==='rome')box(-25,-119,68,82,red,12);
    else disc(4,-89,37,38,cloth);
    disc(4,-89,11,11,brass);
  }
}
export function crowd({x=0,y=0,t=0,era='rome',count=10,formation='line',columns=5,
  spacing=105,scale=1,dir=1,speed=45,soldiers=true,colour}={}){
  const width=formation==='block'?max(1,columns):max(1,count);
  const scatter=formation==='scatter';
  for(let i=0;i<count;i++){
    const row=Math.floor(i/width), lane=i%width;
    const direction=scatter&&i%2?-dir:dir;
    const depth=scatter?hsh(i)*2:row;
    const travel=t*speed*direction*(scatter?.55+hsh(i+33):1);
    const px=x+travel+scale*((lane-(width-1)/2)*spacing+depth*28);
    const py=y+scale*(depth*56+(scatter?sin(i+t*3)*20:0));
    local(px,py,scale*(1+depth*.055),()=>silhouette(t*speed*.068+i*.46,era,soldiers,colour),0,direction);
  }
}
