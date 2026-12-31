// Small, era-specific secondary action. Keep the center clear for faces and dialogue.
import { g, put, ell, rr, poly, line, curve, glow, hsh, rgba, TAU } from './core.js';

const ink = '#302936';
function post(x,y,h) {
  rr(x-17,y-h,34,h,6,ink);
  rr(x-12,y-h+4,22,h-6,5,'#946039');
  for(let j=0;j<4;j++) rr(x-18,y-h+15+j*6,36,4,2,'#d8aa72');
}
function fence(x,y) {
  for(let i=0;i<3;i++) {
    const a=x+i*154;
    if(i<2) curve([a,y-119],[a+77,y-48],[a+154,y-119],8,'#59382e');
    post(a,y,144);
  }
}
function lantern(x,y,t,paper) {
  post(x,y,361);
  line([[x-11,y-345],[x+119,y-345]],15,ink);
  g.save(); g.translate(x+89,y-345); g.rotate(Math.sin(t*1.5)*0.09);
  line([[0,0],[0,39]],6,ink);
  glow(0,80,149,'#ffac40',0.37+0.05*Math.sin(t*6));
  if(paper){
    ell(0,85,48,62,ink); ell(0,85,43,57,'#f05537');
    for(let i=-3;i<=3;i++) ell(0,85+i*13,42-i*i*1.4,3,'#ad3631');
    rr(-21,140,42,10,2,ink); rr(-4,150,8,36,3,'#d43127');
  } else {
    rr(-35,34,70,99,13,ink); rr(-26,47,52,71,6,'#ffbf53');
    ell(0,95,13,23,'#fff4bb'); rr(-3,40,6,88,1,ink);
    poly([[-47,40],[0,5],[47,40]],ink);
  }
  g.restore();
}
function plants(x,y,t,color,wheat) {
  for(let i=0;i<17;i++) {
    const a=x+hsh(i)*236, b=y-42-hsh(i+1)*90;
    const sway=28*Math.sin(t*1.5+i*0.31);
    curve([a,y],[a-10,b+30],[a+sway,b],5,color);
    ell(a+sway,b,7,24,wheat?'#e5b457':color,sway*0.01);
    if(i%3===0) ell(a-10,b+44,19,6,color,0.7);
  }
}
function shield(x,y,t) {
  ell(x,y,113,18,'rgba(35,28,28,.22)');
  g.save(); g.translate(x,y-94); g.rotate(-0.22);
  for(const [r,c] of [[101,ink],[95,'#cc9859'],[86,'#345e70'],[78,'#923b35']]) ell(0,0,r,r,c);
  for(let i=0;i<12;i++){
    const a=i*TAU/12;
    ell(89*Math.cos(a),89*Math.sin(a),4,4,ink);
    if(i%3===0) poly([[0,0],[75*Math.cos(a),75*Math.sin(a)],[75*Math.cos(a+0.7),75*Math.sin(a+0.7)]],'#e4bf83');
  }
  ell(0,0,30,30,ink); ell(-3,-4,23,23,'#8d9795'); ell(-10,-12,9,5,'#d1dad6');
  glow(-9,-11,28,'#fffedb',0.27+0.16*Math.sin(t));
  g.restore();
}
function clay(x,y,s,c) {
  g.save(); g.translate(x,y); g.scale(s,s);
  ell(0,0,79,14,'rgba(43,23,23,.2)');
  for(const d of [-1,1]) curve([d*24,-133],[d*93,-148],[d*41,-74],12,ink);
  ell(0,-69,55,73,ink); ell(0,-69,50,68,c);
  rr(-30,-155,60,42,9,ink); rr(-24,-146,48,36,4,c);
  for(const a of [-94,-59]) rr(-48,a,96,9,3,ink);
  for(let j=-2;j<=2;j++) ell(j*17,-72,5,8,'#f4d39a',0.6);
  ell(-27,-105,11,5,'#ffdb9c',-0.72); g.restore();
}
function barrel(x,y) {
  rr(x-65,y-156,130,160,29,ink); rr(x-59,y-151,118,148,22,'#a16338');
  for(let i=-2;i<=2;i++) rr(x+i*21,y-146,4,136,2,'#663825');
  for(let i=0;i<3;i++) rr(x-64,y-132+i*52,128,14,2,'#42434a');
  ell(x,y-149,55,9,ink);
}
function signal(x,y,t){
  for(const d of [-1,1]) {
    const a=x+d*135;
    post(a,y,332); line([[a-64,y-307],[a+64,y-307]],13,ink);
    for(const k of [-1,1]) rr(a+k*40-8,y-326,16,19,4,'#567067');
  }
  for(const dx of [-40,40]) curve([x-135+dx,y-319],[x+dx,y-188+Math.sin(t)*4],[x+135+dx,y-319],4,ink);
}
function ripples(t) {
  for(let i=0;i<57;i++){
    const x=hsh(31*i)*3600-1800+Math.sin(i+t)*25, y=204+hsh(i)*310+Math.sin(t*2+i)*7;
    curve([x,y],[x+36,y+9],[x+77,y-4],4,rgba('#fffde4',0.23+0.16*Math.sin(t*3+i)));
  }
}
function birds(t){
  for(let i=0;i<6;i++){
    const x=((t*68+i*89)%3100)-1550,y=-325+Math.sin(i*9)*71, h=Math.sin(t*5+i)*13;
    for(const d of [-1,1]) curve([x,y],[x+d*10,y-12],[x+d*24,y+h],4,'#343349');
  }
}

export function periodDetail(kind,t,y=128) {
  put(y,()=>{
    const x=-685;
    switch(kind){
      case 'kitchen':
        for(let i=0;i<3;i++){
          const a=503+i*71;
          rr(a,-403,56,83,10,ink); rr(a+5,-395,46,70,7,'#c1bd90');
          rr(a+6,-364,44,38,4,i%2?'#bf6243':'#758842');
          rr(a-2,-408,60,13,3,'#715043');
        }
        break;
      case 'coast': ripples(t); birds(t+12); break;
      case 'river': ripples(t); plants(-857,315,t,'#427b54',true); break;
      case 'alpine': birds(t+15); plants(548,229,t,'#456258',false); break;
      case 'wheat': fence(-830,y); plants(446,y,t,'#827836',true); break;
      case 'olive': clay(x,y,1.19,'#b4582d'); clay(x+104,y,0.72,'#c5763d'); plants(468,y,t,'#647939',false); break;
      case 'lotus': clay(x,y,1.27,'#31838a'); clay(x+106,y,0.91,'#b96336'); plants(513,y,t,'#598445',true); break;
      case 'market': barrel(x,y); barrel(x+125,y); lantern(650,y,t,false); break;
      case 'guard': shield(x,y,t); lantern(660,y,t,false); break;
      case 'snow': shield(x,y,t); fence(554,y); break;
      case 'shrine': lantern(x,y,t,true); plants(550,y,t,'#446d45',false); break;
      case 'prairie': fence(-897,y); barrel(648,y); plants(661,y,t,'#a97b34',true); break;
      case 'camp': barrel(x,y); lantern(x-93,y,t,false); break;
      case 'field': signal(-740,y,t); barrel(674,y); break;
      case 'sky': {
        for(let i=0;i<3;i++){
          const x=-1480+((t*107+i*1019)%3010);
          const y=-430+i*227;
          for(let j=0;j<5;j++) ell(x+j*53,y+Math.sin(j)*8,94,43-j*5,'rgba(238,246,255,.12)');
        }
        break;
      }
    }
  });
}
