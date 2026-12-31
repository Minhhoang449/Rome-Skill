import { g, ell, rr, line, poly, curve, shade, rgba, TAU } from '../core.js';
import { local, disc, box, shape, rod, wheel, ink, wood, brass, red, ivory, blue } from './paint.js';
import { plume } from './fx.js';

const { sin, cos, max }=Math;

export function ship(x,y,s,t,dir=1,raid=false){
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

export function horse(x,y,s,t,c,rider=true){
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

export function trackedVehicle(x,y,t,early,turn=false){
  local(x,y+4*sin(t*14),1,()=>{
    const paint=early?'#927b51':'#697157';
    const track=early?[[-394,-178],[-242,-321],[280,-321],[406,-221],[263,-12],[-259,-12]]:
      [[-355,-112],[-324,-154],[314,-154],[366,-111],[286,-14],[-271,-14]];
    shape(track,ink);
    for(let j=0;j<track.length;j++){
      const a=track[j],b=track[(j+1)%track.length];
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      for(let k=t*213%31;k<length;k+=31){
        const p=k/length;
        ell(a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p,9,13,'#938679',Math.atan2(b[1]-a[1],b[0]-a[0]));
      }
    }
    for(let j=-3;j<=3;j++)wheel(j*81,-72,39,t*5);
    if(early){
      shape([[-352,-176],[-222,-285],[263,-285],[361,-214],[241,-77],[-244,-77]],paint);
      box(-116,-242,221,142,'#665f46');
      box(38,-221,99,81,paint);
      rod([121,-182],[269,-182],24,ink);
      for(let i=0;i<5;i++)box(-289+i*23,-186,10,62,ink);
    }else{
      shape([[-341,-139],[-273,-237],[189,-237],[328,-143]],paint);
      box(-317,-188,637,51,paint);
      box(-97,-369,98,39,paint);
      shape([[-202,-229],[-145,-335],[95,-335],[173,-227]],paint);
      const yaw=turn?cos(Math.PI*Math.min(1,Math.max(0,(t-.7)/3.42))):1;
      rod([121*yaw,-281],[456*yaw,-298],27,'#525943');
      box(464*yaw-29,-323,59,47,'#474e3e');
      box(-116,-311,88,23,ink);
    }
    for(let j=-5;j<=5;j++)ell(j*48,-132,6,6,'#d2c497');
    plume(-318,-174,t,1,'#53494b');
    for(let j=0;j<21;j++)ell(j*41-407,6+17*sin(j+t*10),41,17,'#654335');
  });
}

export function propPlane(x,y,s,t,transport=false){
  local(x,y,s,()=>{
    shape([[-97,3],[32,-137],[92,-127],[42,0]],'#465566');
    shape([[-235,-7],[-255,-88],[-217,-89],[-154,-33],[83,-41],[174,-26],[206,0],[187,26],[37,43],[-201,17]],'#697865');
    shape([[-36,-37],[-3,-76],[65,-76],[107,-36]],'#a0ccdc');
    line([[30,-76],[38,-36]],7,ink);
    shape([[-255,-7],[-161,-7],[-226,46],[-297,41]],'#475558');
    shape([[-89,6],[58,4],[102,143],[24,153]],'#899379');
    if(transport)for(let i=0;i<6;i++)box(-162+i*43,-18,18,15,'#e3bf70');
    for(const dy of transport?[-84,85]:[0]){
      const dx=transport?91:197;
      box(dx-73,dy-21,86,42,'#3a4048',14);
      ell(dx+19,dy,15,85,'#ffffff55');
      line([[dx+19,dy-78*cos(t*45)],[dx+19,dy+78*cos(t*45)]],9,ink);
      disc(dx+19,dy,12,12,brass);
    }
  },transport?.06:.43*cos(t*1.8));
}

export function wagon(x,y,s,t,racing,color){
  local(x,y,s,()=>{
    horse(246,0,1,t,color===blue?'#4c3839':'#b87040',false);
    rod([0,-76],[297,-111],11);
    line([[0,-177],[418,-194]],5,ink);
    if(racing){
      disc(-38,-244,37,39,ink);
      box(-82,-282,88,22,brass);
      rod([-82,-148],[-42,-215],48,color);
      rod([-42,-226],[58,-178],18,wood);
      shape([[-159,-141],[14,-144],[47,-198],[91,-174],[28,-55],[-131,-55]],color);
      line([[-151,-129],[24,-128],[51,-173]],9,brass);
      wheel(-75,-71,72,t*6);
    }else{
      box(-392,-302,401,206,color,26);
      box(-412,-325,441,38,wood);
      for(let i=-3;i<=-1;i++){
        box(i*118,-275,93,101,ink);
        box(i*118+12,-263,67,76,'#84abad');
        line([[i*118+47,-260],[i*118+47,-187]],6,ink);
      }
      for(let k=0;k<3;k++)box(-329+104*k,-387,99,61,wood,9);
      for(const a of [-331,-41])wheel(a,-82,82,t*5);
      disc(49,-244,28,32,ink);
      box(-6,-277,106,14,wood);
      box(12,-313,57,48,wood);
      rod([39,-206],[14,-133],43,blue);
      rod([35,-196],[88,-161],18,ink);
    }
    plume(-233,6,t,1.1);
  });
}

export function bomberPlane(x, y, s, col, phase, alpha = 1, heavy = false) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= alpha;
  const dark = shade(col, -0.25), lite = shade(col, 0.18);
  // far wing (behind fuselage)
  const wing = heavy ? [[-52,-6],[47,-6],[44,-152],[-19,-152]] :
    [[-30,-6],[30,-12],[70,-118],[20,-122],[-60,-10]];
  poly(wing, dark);
  // tail plane and fin
  poly([[-190, -4], [-150, -10], [-140, -44], [-176, -40]], dark);
  poly([[-206, 2], [-176, -86], [-140, -90], [-128, -6]], col);
  poly([[-196, 0], [-236, -16], [-226, 8], [-186, 12]], dark);
  // fuselage
  g.beginPath();
  g.moveTo(-196, 4);
  g.quadraticCurveTo(-150, -30, -40, -34);
  g.quadraticCurveTo(90, -36, 170, -16);
  g.quadraticCurveTo(206, -2, 196, 14);
  g.quadraticCurveTo(150, 34, 40, 34);
  g.quadraticCurveTo(-120, 32, -196, 14);
  g.closePath();
  g.fillStyle = col; g.fill();
  g.lineWidth = 4; g.strokeStyle = '#1a1418'; g.lineJoin = 'round'; g.stroke();
  // belly shading
  g.save(); g.clip();
  poly([[-200, 16], [210, 12], [210, 40], [-200, 40]], rgba('#000000', 0.18));
  g.restore();
  // cockpit glass and nose
  poly([[128, -22], [160, -16], [156, -4], [124, -8]], '#8fb3c9');
  if (heavy) {
    poly([[166,-14],[188,-6],[197,5],[194,14],[166,21]], '#b8e0ea');
    line([[165,-14],[165,21]],5,dark);
    line([[166,4],[195,4]],4,dark);
    line([[182,-7],[182,16]],4,dark);
  }
  for (let i = 0; i < 4; i++) rr(-90 + i * 44, -8, 18, 12, 3, '#7d9db3');
  // near wing
  const nearWing = heavy ? [[-52,8],[47,8],[44,152],[-19,152]] :
    [[-40,8],[50,4],[96,120],[30,126],[-80,16]];
  poly(nearWing, lite);
  g.beginPath();
  for (const [wx,wy] of nearWing) g.lineTo(wx,wy);
  g.closePath();
  g.lineWidth = 3.5; g.strokeStyle = '#1a1418'; g.stroke();
  // engines and spinning prop blur
  const engines = heavy ? [[6,-119,.56],[19,-54,.58],[19,54,.58],[6,119,.56]] :
    [[34,-6,.8],[6,30,1]];
  for (const [ex, ey, es] of engines) {
    rr(ex - 10, ey - 16 * es, 70, 32 * es, 12, shade(col, 0.05));
    g.lineWidth = 3; g.strokeStyle = '#1a1418'; g.strokeRect(ex - 10, ey - 16 * es, 70, 32 * es);
    const px = ex + 66, py = ey;
    g.save(); g.translate(px, py);
    g.fillStyle = rgba('#dfe6ec', 0.28);
    g.beginPath(); g.ellipse(0, 0, 9, 62 * es, 0, 0, TAU); g.fill();
    g.rotate(phase + ex);
    g.strokeStyle = rgba('#f2f6f8', 0.55); g.lineWidth = 5;
    for (let k = 0; k < 3; k++) { g.rotate(TAU / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -58 * es); g.stroke(); }
    g.restore();
    ell(px, py, 7, 7, '#20242a');
  }
  g.restore();
}

// Drawing coordinates use the hull waterline, ground contact or aircraft centre.
function galley(t,colour){
  rod([0,0],[0,-341],12);
  shape([[-147,-284],[119,-284],[152,-147],[-115,-147]],ivory);
  for(let i=-2;i<=2;i++)curve([i*46,-281],[i*46+48,-209],[i*46+28,-148],9,colour);
  shape([[-391,-151],[-283,-98],[326,-98],[374,-38],[447,-21],[282,12],[-290,5]],wood);
  line([[-301,-65],[318,-65]],11,brass);
  for(let i=-6;i<=6;i++){
    const x=i*44, angle=t*3.6;
    disc(x,-91,19,22,i%2?brass:colour);
    const blade=[x+119*sin(angle),44+23*cos(angle)];
    rod([x,-46],blade,7);
    line([blade,[blade[0]+23*sin(angle),blade[1]+18]],13,wood);
  }
}
function steamship(t,colour){
  shape([[-352,-112],[374,-126],[294,13],[-301,13]],ink);
  box(-208,-203,418,85,ivory);
  for(let i=-3;i<=3;i++)box(54*i-12,-185,23,32,blue);
  for(const x of [-118,42]){
    box(x,-322,65,116,colour);
    box(x-4,-329,72,31,ink);
    plume(x+28,-329,t+x,.83,'#4d4650');
  }
  for(let j=-6;j<=6;j++)disc(j*44,-68,9,9,brass);
  line([[-301,-23],[299,-23]],13,colour);
}
function submarine(t,colour){
  disc(0,-22,352,64,colour);
  box(-86,-161,135,81,colour,14);
  rod([-31,-156],[-31,-235],13,ink);
  rod([-31,-235],[3,-235],13,ink);
  shape([[-290,-38],[-371,-105],[-362,6]],colour);
  for(let j=-5;j<=5;j++)ell(j*48,-45,8,6,ink);
  for(let j=0;j<8;j++)ell(-360-j*29,10+8*sin(t*7+j),23,8,ivory);
}
function locomotive(t,colour){
  box(-292,-142,598,64,ink);
  box(-284,-329,184,191,colour);
  box(-306,-352,223,25,ink);
  box(-251,-295,118,91,ivory);
  box(-98,-279,364,139,colour,35);
  for(const x of [-43,29,101,173])box(x,-276,14,132,brass);
  box(167,-383,61,101,ink);
  box(148,-396,99,28,ink);
  plume(188,-405,t,1.7,'#ddd4bf');
  disc(270,-203,29,31,brass);
  shape([[227,-93],[362,-11],[235,-11]],red);
  for(let j=-2;j<=1;j++)wheel(j*129,-68,64,t*5);
  const pin=[36*cos(t*5),36*sin(t*5)-68];
  rod([pin[0]-258,pin[1]],[pin[0]+129,pin[1]],12,ivory);
}
function airship(t,colour,zeppelin){
  if(zeppelin){
    shape([[-305,-21],[-379,-157],[-248,-111],[-232,99],[-375,136]],colour);
    disc(0,0,384,124,colour);
    for(const d of [-1,1])curve([-361,0],[0,143*d],[361,0],6,ink);
    box(-75,114,191,54,wood);
    for(let j=-1;j<=2;j++)box(j*37-15,126,23,21,ivory);
    line([[-91,147+38*sin(29*t)],[-91,147-38*sin(29*t)]],8,ink);
  }else{
    for(const d of [-1,1])rod([d*114,66],[d*47,243],6);
    disc(0,0,151,176,colour);
    disc(0,0,88,176,ivory);
    disc(0,0,39,176,colour);
    box(-65,225,130,84,wood);
    box(-71,221,142,19,brass);
  }
}
function biplane(t,role,colour){
  const size=role==='fighter'?1:1.36;
  local(0,0,size,()=>{
    shape([[-239,3],[-257,-91],[-208,-86],[-174,-26],[154,-28],[175,39],[-166,19]],colour);
    for(const y of [-92,32])box(-107,y,233,19,wood);
    for(const x of [-92,86])rod([x,-76],[x,31],7);
    line([[-92,-76],[86,31]],4,ink);
    line([[86,-76],[-92,31]],4,ink);
    for(const x of [-31,79]){rod([x,52],[x,91],7);disc(x,90,19,19,ink);}
    if(role==='transport')for(let x=-147;x<=83;x+=39)box(x,-21,23,24,ivory);
    for(const x of role==='bomber'?[11,152]:[152]){
      box(x,-37,38,84,ink);
      ell(x+49,4,14,86,'#ffffff66');
      line([[x+49,4+88*cos(t*43)],[x+49,4-88*cos(t*43)]],8,ink);
    }
  });
}

const models={
  sailboat:({t,colour})=>local(0,0,1,()=>{
    rod([0,0],[0,-321],12);
    shape([[-12,-287],[-12,-94],[-214,-94]],ivory);
    shape([[16,-248],[199,-95],[16,-95]],colour);
    shape([[-251,-74],[256,-74],[166,12],[-177,12]],wood);
  },.06*sin(t*2.7)),
  longship:({t})=>{
    ship(0,0,1,t,1,true);
    local(0,0,1,()=>{
      curve([310,-83],[394,-204],[335,-253],24,wood);
      shape([[314,-241],[304,-288],[414,-244],[390,-213]],brass);
      disc(350,-254,5,6,ink);
      for(let i=-3;i<=3;i++)rod([i*68,-42],[i*68+87*sin(t*4),54+18*cos(t*4)],8);
    },.13*sin(t*2.7));
  },
  galley:({t,colour})=>galley(t,colour),
  warship:({t})=>ship(0,0,1,t),
  steamship:({t,colour})=>steamship(t,colour),
  submarine:({t,colour})=>submarine(t,colour),
  plane:({era,role,t,colour})=>{
    if(era==='ww1') biplane(t,role,colour);
    else if(role==='bomber') bomberPlane(0,0,1,colour,t*44,1,true);
    else propPlane(0,0,1,t,role==='transport');
  },
  tank:({t,era,role})=>trackedVehicle(0,0,t,era==='ww1',role==='turn'),
  coach:({t,colour})=>wagon(0,0,1,t,false,colour),
  chariot:({t,colour})=>wagon(0,0,1,t,true,colour),
  train:({t,colour})=>locomotive(t,colour),
  balloon:({t,colour})=>airship(t,colour,false),
  zeppelin:({t,colour})=>airship(t,colour,true)
};

export function vehicle(kind,{x=0,y=0,scale=1,dir=1,angle=0,t=0,era='ww2',role='fighter',colour=blue}={}){
  if(!Object.hasOwn(models,kind))throw Error('Unknown action vehicle '+kind);
  local(x,y,scale,()=>models[kind]({era,role,colour,t}),angle,dir);
}
