import { ell, line, glow } from '../core.js';
import { local, disc, box, shape, rod, ink, brass, red, ivory } from './paint.js';

const { sin, max, min }=Math;

// Screen-space trajectories. The same curve drives the camera and the drawing.
export function trajectory({from,to,arc=0,start=0,duration=1},t){
  const p=min(1,max(0,(t-start)/duration));
  const dx=to[0]-from[0], dy=to[1]-from[1];
  return {x:from[0]+dx*p,y:from[1]+dy*p-4*arc*p*(1-p),
    angle:Math.atan2(dy-4*arc*(1-2*p),dx),p};
}
export function projectile(kind,options){
  const {t,scale=1,start=0,duration=1}=options;
  if(t<start||t>start+duration)return;
  const point=trajectory(options,t);
  local(point.x,point.y,scale,()=>{
    switch(kind){
      case 'arrow':
      case 'spear': {
        const length=kind==='spear'?187:88;
        rod([-length,0],[0,0],length>90?9:4);
        shape([[0,-11],[32,0],[0,11]],ivory);
        if(kind==='arrow')line([[-91,-11],[-69,0],[-91,11]],6,red);
        break;
      }
      case 'stone':
        shape([[-41,-17],[-24,-44],[19,-36],[41,4],[22,38],[-25,31]],'#635965');
        break;
      case 'cannonball':
        disc(0,0,22,22,ink);
        ell(-6,-8,7,4,'#a29da7');
        break;
      case 'fireball':
      case 'flare': {
        const flare=kind==='flare';
        glow(0,0,flare?218:123,flare?'#ff5652':brass,.8);
        shape([[0,-23],[-163-27*sin(t*22),0],[0,23]],flare?red:'#f76930');
        disc(0,0,23,23,brass);
        ell(3,0,14,14,ivory);
        break;
      }
      case 'torpedo':
      case 'bomb': {
        const sea=kind==='torpedo', length=sea?103:46;
        if(sea)for(let d of [-1,1])line([[-64,0],[-272,d*29+8*sin(t*13)]],7,ivory);
        shape([[-length+16,0],[-length-31,-27],[-length-31,27]],ink);
        disc(0,0,length,23,sea?'#758a92':'#484450');
        box(length-29,-18,12,36,brass);
        break;
      }
      default: throw Error('Unknown projectile '+kind);
    }
  },point.angle);
  return point;
}
