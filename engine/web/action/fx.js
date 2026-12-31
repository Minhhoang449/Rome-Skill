import { g, ell, rr, line, poly, rgba, hsh, glow } from '../core.js';
import { local, brass, ivory } from './paint.js';
import { projectile } from './projectiles.js';

const { sin, cos, PI, abs }=Math;

export function plume(x,y,t,s=1,color='#dbc097',drift=-1){
  for(let i=0;i<13;i++){
    const p=((t*.58+i/13)%1+1)%1;
    ell(x+s*(drift*p*194+sin(i*7)*49),y-s*p*(104+87*hsh(i)),s*(14+65*p),s*(12+46*p),rgba(color,.68*(1-p)));
  }
}

export function spark(x,y,age,s=1,c=brass){
  if(age<0||age>1)return;
  for(let j=0;j<13;j++){
    const a=j*2.4, r=s*age*(100+143*hsh(j));
    line([[x+r*cos(a),y+r*sin(a)+age*age*127],[x+r*.86*cos(a),y+r*.86*sin(a)+age*age*127]],6,rgba(c,1-age));
  }
}

export function bolt(x,y,age){
  if(age<0||age>.36)return;
  const points=[[x+128,-828],[x-12,-405],[x+86,-411],[x-26,-224],[x+47,-250],[x,y]];
  glow(x,y,350,'#bcfaff',.68);
  line(points,37,'#92d6ff88');
  line(points,11,'#ffffff');
  line([points[3],[x-154,-173],[x-118,-164],[x-198,-52]],5,ivory);
  rr(-1800,-900,3600,1800,0,rgba('#d4fbff',.27*(1-age/.36)));
}

export function spray(x,y,age,s=1){
  if(age<0||age>1.3)return;
  for(let j=-12;j<=12;j++){
    const p=age/1.3, h=(1-abs(j)/17)*(241+168*hsh(j));
    ell(x+j*15*s*p,y-s*4*p*(1-p)*h,13*s,33*s,rgba('#dff9ff',1-p*.76),j*.054);
  }
}

export function waves(y,t,height,c){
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

export function blaze(x,y,t,s=1){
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

export function debris(t,c){
  for(let i=0;i<68;i++){
    const y=(t*173+1643*hsh(i))%1180-732;
    ell(2351*hsh(i+63)-1214+t*64+39*sin(i+t),y,4,10,c,.53+sin(i+t));
  }
}

export function blast(x,y,age,s=1){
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

export const smoke=(x,y,t,s=1,drift=1)=>plume(x,y,t,s,'#565163',drift);
export const dust=(x,y,t,s=1,drift=-1)=>plume(x,y,t,s,'#e0bb82',drift);
export {blaze as fire, debris as ash, blast as explosion, spray as splash, bolt as lightning, spark as sparks};
export function shockwave(x,y,age,scale=1){
  if(age<0||age>=.85)return;
  const radius=scale*(28+469*age);
  g.beginPath();
  g.ellipse(x,y,radius,radius*.39,0,0,2*PI);
  g.strokeStyle=rgba(ivory,.8-age*.9);
  g.lineWidth=13*(1-age);
  g.stroke();
}
export function arrowRain({count=28,spread=360,...options}){
  for(let i=0;i<count;i++){
    const [x,y]=options.from, [a,b]=options.to;
    projectile('arrow',{...options,from:[x+spread*hsh(i),y],to:[a+spread*hsh(i+91),b],
      start:(options.start??0)+.54*hsh(i+33),arc:(options.arc??371)*(1+.3*hsh(i+67))});
  }
}
