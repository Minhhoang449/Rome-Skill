import {ell,line,curve,hsh,rgba,glow,poly,rr,shade} from '../core.js';
import {local,disc,box,shape,rod,wheel,flag,ink,wood,brass,red,ivory,blue} from './paint.js';
import {vehicle,horse} from './vehicles.js';
import {crowd} from './crowds.js';
import {temple,village} from './terrain.js';
import {projectile} from './projectiles.js';
import * as fx from './fx.js';

const {sin,cos,PI,abs,min,max}=Math;
const green='#497955', rock='#81787a', water='#337d96';
const repeat=(n,fn)=>{for(let i=0;i<n;i++)fn(i)};
const beam=(x,y,a,b,w=10,c=wood)=>rod([x,y],[a,b],w,c);
const shadow=(x,y,r)=>ell(x,y,r,r*.13,'#20172d46');
function jar(x,y,s=1,c='#ce713e'){
  local(x,y,s,()=>{
    for(const d of [-1,1])curve([d*27,-104],[d*87,-104],[d*37,-53],11,wood);
    disc(0,-51,43,54,c); box(-21,-111,42,29,c); disc(0,-113,35,9,ink);
    line([[-40,-62],[39,-62]],13,brass);
    line([[-40,-46],[39,-46]],6,ink);
  });
}
function tree(x,y,s=1,c=green){
  local(x,y,s,()=>{
    beam(0,0,0,-240,38);
    for(const d of [-1,1])beam(0,-104,d*93,-200,21);
    for(const [a,b] of [[-78,-215],[85,-216],[0,-284]]){
      disc(a,b,99,87,c);
      ell(a-23,b-35,60,36,shade(c,.2));
    }
  });
}
function gate(x,y,s=1,lift=0,c='#ab7c57'){
  local(x,y,s,()=>{
    box(-172,-364,344,364,ink);
    for(const d of [-1,1]){
      box(d*214-65,-430,130,430,c);
      box(d*214-84,-460,168,52,c);
      repeat(5,i=>box(d*214-61,-404+81*i,122,74,c));
    }
    box(-166,-427,332,90,c);
    repeat(8,i=>box(-148+37*i,-333-lift,33,330,wood));
    for(const a of [-281,-81])box(-149,a-lift,298,21,brass);
  });
}
function hull(x,y,s=1,c=wood){
  local(x,y,s,()=>{
    shape([[-349,-119],[-217,-61],[216,-61],[349,-119],[251,8],[-240,8]],c);
    line([[-298,-69],[-215,-35],[214,-35],[296,-69]],11,brass);
    repeat(9,i=>ell(i*49-198,-15,6,6,ink));
  });
}
function crate(x,y,s=1){
  local(x,y,s,()=>{
    box(-72,-122,144,122,wood);
    for(const d of [-1,1])beam(-61*d,-112,61*d,-11,13,brass);
  });
}
function cart(x,y,s,t,c=wood){
  local(x,y,s,()=>{
    box(-201,-167,402,97,c);
    beam(144,-75,427,-96,14);
    for(const a of [-135,135])wheel(a,-62,61,t*4);
  });
}
function pyramid(x,y,s){
  local(x,y,s,()=>{
    shape([[-420,0],[0,-405],[369,0]],'#e7ae5e');
    shape([[0,-405],[369,0],[119,0]],'#9b5742');
    shape([[-74,-334],[0,-405],[64,-334]],ivory);
    repeat(6,i=>line([[-91-48*i,-311+46*i],[26+14*i,-311+46*i]],4,'#976140'));
  });
}
function column(x,y,s,c=ivory){
  local(x,y,s,()=>{
    box(-57,-407,114,407,c);
    repeat(5,i=>line([[-40+20*i,-388],[-40+20*i,-27]],5,shade(c,-.25)));
    for(const a of [-427,-26])box(-82,a,164,32,brass);
  });
}

// A five-second choreography clock stretches to the actual 4–8 s shot.
// x follows the camera loosely, q is a smooth event envelope.
export function stage({p,era}){
  const t=p*5,x=1000*(p-.5);
  const q=(a=1,b=3)=>{const z=min(1,max(0,(t-a)/(b-a)));return z*z*(3-2*z)};
  const fleet=(kind,a,b,s=1,dir=1,angle=0,colour=blue,role)=>vehicle(kind,{x:a,y:b,t,scale:s,dir,angle,colour,role,era});
  const mob=(a,b,n=6,s=1,soldiers=false,speed=45,dir=1,formation='line',colour)=>crowd({x:a,y:b,count:n,t,era,scale:s,soldiers,speed,dir,formation,colour});
  function truck(a,b,s=1,angle=0){
    local(a,b+4*sin(t*17),s,()=>{
      box(-311,-223,337,156,'#858259',28);
      for(const x of [-264,-164,-64])beam(x,-216,x,-84,8,ink);
      box(-323,-123,619,64,'#4a573e');
      box(43,-249,135,161,green);
      box(83,-223,74,76,'#90b4c6');
      box(179,-163,114,68,green);
      disc(279,-121,16,16,brass);
      for(const x of [-227,-105,191]){
        disc(x,-54,54,54,ink);
        disc(x,-54,27,27,rock);
        ell(x+16*cos(t*7),-54+16*sin(t*7),6,6,ivory);
      }
    },angle);
  }
  function birds(a,b,n=9,s=1){
    repeat(n,i=>{
      const xx=a+i*69*s, yy=b+s*(sin(i*7+t)*46+i*8), h=s*38*sin(i+t*9);
      curve([xx-s*41,yy-h],[xx,yy+h*.3],[xx+s*42,yy-h],8*s,ink);
      ell(xx,yy,15*s,6*s,ink);
    });
  }
  function stream(y=100,h=14,c=water){fx.waves(y,t,h,c)}
  function fly(kind,from,to,arc=120,start=1,duration=2,scale=1){projectile(kind,{from,to,arc,t,start,duration,scale})}
  function spray(a,b,time=2,s=1){fx.spray(a,b,t-time,s)}
  function boom(a,b,time=2,s=1){fx.blast(a,b,t-time,s);fx.shockwave(a,b,t-time,s)}
  function flame(a,b,s=1){fx.blaze(a,b,t,s);fx.smoke(a,b-150*s,t,s)}
  function field(a,b,n=10,s=1,c=brass){
    repeat(n,i=>{
      const xx=a+i*45*s,dx=s*27*sin(t*4+i*.37);
      beam(xx,b,xx+dx,b-s*146,6*s,green);
      disc(xx+dx,b-s*146,10*s,39*s,c);
    });
  }
  return {ell,line,curve,hsh,rgba,glow,poly,rr,shade,local,disc,box,shape,rod,wheel,flag,ink,wood,brass,red,ivory,blue,
    horse,temple,village,fx,sin,cos,PI,abs,min,max,green,rock,water,repeat,beam,shadow,jar,tree,gate,hull,crate,cart,pyramid,column,
    p,era,t,x,q,fleet,mob,truck,birds,stream,fly,spray,boom,flame,field};
}
