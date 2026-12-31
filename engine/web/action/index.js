import { clamp, dof, markBroll } from '../core.js';
import { horizonHold } from '../camera_presets.js';
import { terrain } from './terrain.js';
export { vehicle } from './vehicles.js';
export { crowd } from './crowds.js';
export { projectile, trajectory } from './projectiles.js';
export * as fx from './fx.js';

// A scene factory receives normalized progress plus elapsed seconds at render time.
// Keep independent moving elements in separate layers, even with a locked camera.
export function compose({id,kind,draw},{u=0,t0=0,dur=5,tod='day',weather='none',era,dof:blur}={}){
  const duration=clamp(dur,4,8);
  const t=clamp(u-t0,0,duration);
  markBroll('action.'+id);
  if(blur)dof(blur);
  const layers=draw({t,p:t/duration,duration,tod,weather,era});
  terrain(kind,{t,tod,weather,layers});
}

// Track a world-space path, such as p => trajectory(options, p * duration).
export function actionCamera(mode='pan',{target,dir=1,shake=[],y=-40}={}){
  const push=mode==='push';
  const preset=horizonHold(0,y,{dx:push?0:dir*240,z0:1.04,z1:push?1.34:1.15,shake});
  if(mode==='follow'){
    const base=preset.cam;
    preset.cam=(u,p)=>{
      const camera=base(u,p);
      const point=target?target(p):{x:dir*(p-.5)*670,y};
      return {...camera,x:clamp(point.x,-720,720),y:clamp(point.y,-364,260)};
    };
  }
  return preset;
}
