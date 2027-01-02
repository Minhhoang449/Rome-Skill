// All tracks use shot-local time. No frame history, timers or per-frame random calls.
import {actor,walkTo} from './rig.js';
import {playMove} from './moves.js';
import {ell,line,curve,put,clamp,smooth,lerp,glow} from './core.js';
import {local,disc,box,shape,rod,ink,wood,brass,ivory,red} from './action/paint.js';
import {spark,dust} from './action/fx.js';

const {sin,cos,PI}=Math;
const mix=([x,y],[u,v],p)=>[lerp(x,u,p),lerp(y,v,p)];
const grip=([x,y],w)=>[x,y,w];
function coin(x,y,angle){
  local(x,y,1,()=>{
    disc(0,0,32,32,'#ca7727');
    disc(0,-3,27,27,'#ffde65');
    disc(0,-3,15,15,brass);
    line([[-16,-18],[-9,-23]],5,ivory);
  },angle);
}
function sack(x,y){
  local(x,y,1,()=>{
    shape([[-34,-55],[-59,-109],[0,-93],[56,-114],[34,-55],[79,10],[79,53],[46,80],[-49,80],[-81,49],[-75,0]],'#c48846');
    disc(0,-53,43,10,red);
    for(const i of [-1,0,1])curve([i*14,-42],[i*58,-3],[i*49,55],6,'#95572c');
    line([[-61,47],[-51,55],[-38,57]],7,brass);
  });
}
function portal(x,y,open){
  local(x,y,1,()=>{
    box(-47,-580,455,582,'#ba8c5c');
    box(-9,-536,376,540,ink);
    box(16,-515,325,504,'#443144');
    for(let i=0;i<4;i++)box(9,-109+i*28,334,26,'#a77750');
    const w=350-289*open;
    for(let i=0;i<6;i++)box(350-w+i*w/6,-529,w/6,524,wood);
    for(const j of [-442,-106])box(350-w,j,w,27,ink);
    disc(350-w+32,-213,24,25,brass);
    disc(350-w+32,-213,11,12,ink);
    box(-66,-619,499,59,ivory);
  });
}

// Each named mark is an accent, e.g. the instant the coin changes hands.
export function perform({hero,cast=[],x=0,y=165,t,a,d,track}){
  const {kind,marks}=track;
  if(track.group)return playMove({hero,cast,x,y,t,a,d,track});
  const at=(name,f)=>a+(marks[name]??f*d);
  const ramp=(start,end)=>smooth(clamp((t-start)/Math.max(.01,end-start)));

  const person=(spec,px,opts,py=y)=>actor(spec,px,py,{armL:'relax',armR:'relax',...opts});
  const [partner,other]=cast;
  if(kind==='coin'){
    const pick=at('pick',.25), pay=at('pay',.7);
    const down=track.pick?ramp(pick-.66,pick):0;
    const lift=track.pick?ramp(pick,pick+.65):1;
    const give=track.pay?ramp(pay-.68,pay):0, accept=ramp(pay,pay+.65);
    const crouch=down*(1-lift);
    const hx=x-169, rx=x+169;
    const floor=[hx+152,y-31], inspection=[hx+121,y-263];
    const shared=[x,y-212], received=[rx-96,y-272];
    const hand=mix(mix(floor,inspection,lift),shared,give);
    const pos=track.pay?mix(hand,received,accept):hand;
    const attention=mix(pos,[rx,y-383],give*(1-accept));
    const reach=track.pick?down:1;
    person(hero,hx,{view:.38+.16*crouch,expr:crouch>.25?'determined':give>.8?'happy':'neutral',
      crouch,bend:.72*crouch+.13*give*(1-accept),headTilt:.21*(1-give)-.09*crouch,
      lookAt:attention,gripR:grip([hand[0]-21,hand[1]+13],reach*(track.pay?1-accept:1)),
      gripL:[hx-62,y-98, crouch]});
    if(track.pay && partner){
      const offer=ramp(pay-.42,pay);
      person(partner,rx,{view:-.38,bend:-.12*offer*(1-accept),headTilt:-.18*accept,
        expr:t>pay+.48?'grin':'neutral',lookAt:mix([hx,y-365],pos,ramp(pay-1,pay-.51)),
        gripL:grip([pos[0]+21,pos[1]+13],offer)},y-3);
    }
    put(y+4,()=>{
      if(lift<.98)ell(floor[0],y+1,38,6,'#562f2566');
      coin(...pos,lift*4+accept*2);
      if(track.pick && t>pick && t<pick+.95)glow(...pos,76,brass,.39*sin((t-pick)*PI/.95));
    });
    return;
  }
  if(kind==='door'){
    const touch=at('open',.41), push=ramp(touch,touch+.96);
    const start=x-287, stop=x-106;
    const w=walkTo(hero,start,stop,Math.max(a,touch-1.45),{speed:241,endView:.52,startView:1});
    const handle=[x+32+289*push,y-213];
    const step=walkTo(hero,stop,stop+284,touch,{speed:446,startView:.52,endView:.53});
    const actorX=t<touch?w.x:step.x;
    put(y-12,()=>portal(x,y,push));
    person(hero,actorX,{view:t<touch?w.view:.55,walk:t<touch?w.walk:step.walk,
      expr:t>touch+1?'wow':'neutral',lookAt:mix(handle,[x+254,y-345],push),
      bend:.18*sin(PI*push),gripR:grip(handle,ramp(touch-.42,touch)*(1-ramp(touch+1,touch+1.51)))});
    return;
  }
  if(kind==='load'){
    const contact=at('lift',.22), start=at('carry',.47);
    const down=ramp(contact-.68,contact), lift=ramp(contact,contact+.81);
    const speed=181, length=Math.min(534,Math.max(0,(a+d-start-.43)*speed));
    const origin=x-length/2;
    const w=walkTo(hero,origin,origin+length,start,{speed,endView:.38});
    const crouch=down*(1-lift);
    const sway=w.walk==null?0:sin(w.walk*4*PI);
    const pos=[w.x+lerp(106,48,lift),y-80-102*lift+6*sway];
    person(hero,w.x,{view:.38,walk:w.walk,crouch,bend:.61*crouch-.13*lift+.036*sway,
      headTilt:.22*(1-lift),expr:crouch>.35?'determined':lift>.77?'worried':'neutral',
      lookAt:mix(pos,[x+617,y-322],ramp(start-.5,start)),
      gripL:[pos[0]-71,pos[1]+23,down],gripR:[pos[0]+71,pos[1]+23,down]});
    put(y-1,()=>ell(pos[0],y,84,12,'#4728244d'));
    put(y+1,()=>sack(...pos));
    return;
  }
  if(kind==='hammer'){
    const first=at('hammer',.33), period=Math.min(1.23,d*.41);
    const phase=(t-first)/period;
    const swing=phase<-.72?0:phase<0?ramp(first-.72*period,first):1-smooth(clamp(phase/.62))+ramp(first+.66*period,first+period)-ramp(first+period,first+period*1.8);
    const hand=[x-51+48*swing,y-302+82*swing];
    const angle=-1.45+1.57*swing;
    const tip=[hand[0]+138*cos(angle),hand[1]+138*sin(angle)];
    const impact=[x+134,y-154];
    put(y-1,()=>{
      box(x+32,y-119,220,120,wood);
      box(x+8,y-137,274,37,'#505365');
      box(x+98,y-155,136,18,'#ff8b32');
    });
    person(hero,x-143,{view:.48,bend:.29*swing,headTilt:.13,
      expr:swing>.8?'determined':'neutral',lookAt:impact,gripR:hand,armL:'hip'});
    put(y+1,()=>{
      rod([hand[0]-23*cos(angle),hand[1]-23*sin(angle)],tip,16);
      local(...tip,1,()=>{box(-32,-52,64,101,'#657182');box(-32,23,64,26,'#c6d1d5')},angle);
      for(const time of [first,first+period])spark(...impact,t-time,1.15);
    });
    return;
  }
  if(kind==='run'){
    const alarm=at('alarm',.17), run=at('run',.42);
    [hero,partner,other].forEach((sp,i)=>{
      if(!sp)return;
      const origin=x-259+i*295, notice=alarm+i*.27, go=run+i*.23;
      const w=walkTo(sp,origin,origin+1640,go,{speed:522+41*i,startView:-.41,endView:1,run:true});
      const startled=ramp(notice,notice+.17)*(1-ramp(notice+.23,go));
      const turn=ramp(go-.32,go+.08);
      const target=mix([origin+301,y-361],[origin-304,y-319],ramp(notice-.11,notice+.07));
      person(sp,w.x,{view:lerp(.37,-.54,ramp(notice,notice+.23))+1.54*turn,
        lookAt:mix(target,[w.x+373,y-367],turn),walk:w.walk,run:true,
        expr:t<notice?'neutral':t<go?'wow':'scared',bend:.22*startled+.17*turn,
        jump:23*startled,headTilt:.15*startled,armL:startled>.3?'face':'relax',
        armR:[[a,'relax'],[notice,'open'],[go-.22,'relax']]},y-13*i);
      if(t>go && t<go+1.22)put(y+3,()=>dust(w.x-83,y,t,.46));
    });
  }
}
