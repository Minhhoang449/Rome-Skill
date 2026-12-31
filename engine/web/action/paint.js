import { g, ell, rr, line, poly } from '../core.js';

const { sin, cos, PI }=Math;

export const ink='#252033', wood='#995335', brass='#efb358', red='#ad3740', ivory='#f9e3b8', blue='#276174';

export function local(x,y,s,draw,angle=0,dir=1){
  g.save();
  g.translate(x,y);
  g.rotate(angle);
  g.scale(s*dir,s);
  draw();
  g.restore();
}

export function disc(x,y,w,h,c){
  ell(x,y,w+4,h+4,ink);
  ell(x,y,w,h,c);
}

export function box(x,y,w,h,c,r=4){
  rr(x-4,y-4,w+8,h+8,r+4,ink);
  rr(x,y,w,h,r,c);
}

export function shape(points,c){
  poly(points,c);
  line([...points,points[0]],5,ink);
}

export function rod(a,b,w,c=wood){
  line([a,b],w+6,ink);
  line([a,b],w,c);
}

export function wheel(x,y,r,angle){
  disc(x,y,r,r,wood);
  disc(x,y,r*.78,r*.78,'#553b36');
  for(let i=0;i<8;i++){
    const a=angle+PI*i/4;
    line([[x,y],[x+r*.8*cos(a),y+r*.8*sin(a)]],6,brass);
  }
  disc(x,y,r*.19,r*.19,brass);
}

export function flag(x,y,t,c){
  rod([x,y],[x,y-275],8);
  const a=18*sin(t*6+x);
  shape([[x,y-268],[x-79,y-279+a],[x-176,y-248-a],[x-136,y-211],[x-185,y-161-a],[x-86,y-194+a],[x,y-178]],c);
  ell(x-64,y-229+a,18,19,brass);
}
