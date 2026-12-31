export const batch12 = {
  trench_ladder_snap: {kind:"trench",draw({local,disc,wood,repeat,beam,q,mob,boom}){
    return {
      middle(){
        mob(-681,-73,6,.85,true,172);
        boom(293,-111,2.4,1.23)
      },
      ground(){
        repeat(2,i=>{let a=i?341:-341;local(a,238,1,()=>{repeat(2,j=>beam(j?63:-63,0,j?63:-63,-389,14));repeat(7,j=>beam(-65,-52*j,67,-52*j,8))},i?-.24:.29-1.61*q(1.72,2.36));mob(a,217-341*q(i*.94,2+i),1,1.1,true,15)});
        repeat(13,i=>disc(-377+i*43,56+239*q(1.74+i*.11,2.72+i*.11),39,34,wood));
        mob(-11,287,4,1,true,74)
      }
    };
  }},
  gas_lowland: {kind:"grass",draw({ell,disc,ink,wood,ivory,fx,rock,repeat,beam,t,x,q,mob}){
    return {
      middle(){
        repeat(6,i=>fx.plume(x+i*237-691,32,t+i,1.87,'#b4cd54',1))
      },
      ground(){
        repeat(3,i=>ell(-499+i*445,182+i*39,202,62,wood));
        repeat(6,i=>{let a=i*163-296+x*.73,b=212-109*q(1,4);mob(a,b,1,1.24,true,0);repeat(2,j=>disc(a+j*31-16,b-189,13,14,ivory));beam(a,b-171,a+29,b-124,17,rock);disc(a+31,b-119,19,23,ink)});
        repeat(6,i=>fx.plume(x*1.8+i*213-873,224,t+i,1.84,'#bcc44a',1))
      }
    };
  }},
  mark_trench_span: {kind:"trench",draw({hsh,disc,shape,ink,wood,fx,sin,PI,repeat,p,t,x,q,fleet,mob}){
    return {
      middle(){
        fx.smoke(-374,-41,t,2);
        mob(x,-54,5,.79,true,61)
      },
      ground(){
        shape([[-277,93],[241,93],[363,511],[-437,511]],ink);
        fleet('tank',x,149+48*sin(PI*p),1.12,1,.19*sin(p*PI*2));
        repeat(16,i=>disc(-362+148*hsh(i),132+371*q(1.87+i*.11,3.11+i*.11),31,29,wood));
        fx.dust(x-309,134,t,1.64)
      }
    };
  }},
  biplane_spiral: {kind:"grass",draw({disc,box,shape,wood,brass,red,village,fx,sin,cos,rock,t,x,q,fleet}){
    return {
      middle(){
        village(-843,53,.82);
        fleet('plane',x*.86+211,-201+151*sin(t*2),.8,1,.62*cos(t*2),red)
      },
      ground(){
        box(497,-16,241,304,wood);
        shape([[446,-24],[641,-279],[786,-24]],rock);
        disc(617,51,61,61,brass);
        fleet('plane',x*1.47-128,-81+184*sin(t*2-.91)-172*q(3,4),1.09,1,.61*cos(t*2-.91)-.57*q(3,4));
        fx.smoke(x*1.47-307,-94+184*sin(t*2-.91)-172*q(3,4),t,.83)
      }
    };
  }},
  zeppelin_drop: {kind:"street",draw({glow,brass,abs,max,rock,repeat,t,x,fleet,mob,fly,boom}){
    return {
      middle(){
        fleet('zeppelin',x,-341,1.08,1,0,rock)
      },
      ground(){
        repeat(3,i=>fly('bomb',[-318+78*i,-184],[21+134*i,107],32,1+i*.41,1.68,.71));
        repeat(3,i=>{boom(21+134*i,119,2.68+i*.41,1.38);glow(-339+i*359,-104,314,brass,max(0,1-abs(t-2.78-i*.41)*4))});
        mob(-239,211,7,.73,false,162,1,'scatter')
      }
    };
  }},
  rail_gun: {kind:"grass",draw({local,disc,box,wheel,ink,wood,fx,sin,PI,green,rock,repeat,beam,t,x,q,mob,boom}){
    return {
      middle(){
        mob(x,44,7,.8,true,48);
        fx.smoke(311,16,t,1.55)
      },
      ground(){
        repeat(19,i=>box(-946+i*109,238,71,77,wood));
        beam(-1268,238,1369,238,26,ink);
        const a=-157*sin(PI*q(2.14,3.71));
        local(a,169,1,()=>{repeat(6,i=>wheel(i*127-456,5,64,a*.01));box(-598,-153,853,128,green);beam(-267,-206,501,-418,91,rock);disc(-228,-164,117,114,green);mob(-438,-157,2,.81,false,0)});
        boom(521,-404,2.14,1.37);
        if(a)fx.dust(-486,209,t,1.71)
      }
    };
  }},
  pigeon_release: {kind:"trench",draw({curve,local,disc,box,shape,ink,wood,brass,ivory,fx,sin,rock,repeat,beam,t,q,boom}){
    return {
      middle(){
        fx.smoke(297,-92,t,2);
        boom(-642,-93,1.32)
      },
      ground(){
        box(-579,-34,361,264,wood);
        repeat(8,i=>beam(i*43-551,211,i*43-551,-19,9,ink));
        local(-587,-33,1,()=>box(0,-41,391,43,wood),-1.74*q(.1,1));
        curve([-996,-401],[573,-113],[456,88+57*sin(t*4)],9,ink);
        local(-394+1241*q(.91,4.8),-58-279*q(1,3)+46*sin(t*4),1,()=>{disc(0,0,68,34,ivory);disc(47,-29,26,28,ivory);disc(58,-31,5,5,ink);shape([[66,-38],[109,-23],[68,-19]],brass);shape([[14,0],[-103,-156*sin(t*13)],[-72,9]],rock)})
      }
    };
  }},
  crater_stretcher: {kind:"trench",draw({local,disc,ivory,fx,sin,water,repeat,beam,t,x,mob,spray,boom}){
    return {
      middle(){
        boom(258,-91,2,1.68);
        mob(x,-62,4,.7,true,66)
      },
      ground(){
        disc(0,234,549,133,water);
        repeat(6,i=>beam(-496,161+24*i,491,127+24*i,19));
        local(x,185+13*sin(t*7),1,()=>{repeat(2,i=>mob(i?243:-243,0,1,1.2,false,0));beam(-311,-91,311,-91,17);disc(0,-127,181,41,ivory)});
        spray(14,217,2.21,1.38);
        fx.shockwave(0,227,t-2,1.38)
      }
    };
  }},
  observation_tether: {kind:"grass",draw({curve,wheel,ink,sin,green,t,x,q,fleet,mob,birds}){
    return {
      middle(){
        mob(-336,59,6,.83,true,75);
        birds(-x,-316)
      },
      ground(){
        const a=-338+1086*q(1.4,5),b=-147-361*q(1.43,5);
        fleet('zeppelin',a,b,.83,1,.17*sin(t*3),green);
        wheel(-421,123,128,t+23*q(1.58,4));
        curve([-418,23],[-173,83+143*sin(t*4)],[a-596*q(1.68,3),b+124+412*q(1.68,3)],9,ink)
      }
    };
  }},
  armistice_silence: {kind:"trench",draw({box,ink,wood,repeat,beam,q,mob,birds,boom}){
    return {
      middle(){
        repeat(5,i=>{let a=i*284-583;beam(a,-101,a+92,-177,26,ink);boom(a+93,-171,.49*i,.73)});
        birds(-792+436*q(1.5,4),-427+361*q(2,4.7),9,.99)
      },
      ground(){
        mob(-159,339-196*q(2.3,4.3),11,1.17,false,33);
        repeat(9,i=>box(i*221-985,116,224,154,wood));
        repeat(3,i=>beam(-919,116+i*49,919,116+i*49,6,ink))
      }
    };
  }}
};
