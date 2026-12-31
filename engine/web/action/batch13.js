export const batch13 = {
  surf_obstacles: {kind:"beach",draw({local,box,ink,sin,green,rock,repeat,beam,t,x,q,fleet,mob,stream,spray,boom}){
    return {
      middle(){
        fleet('steamship',-x,51,.5);
        boom(-501,51,2.43,1.41)
      },
      ground(){
        stream(49);
        local(-521+617*q(0,2.74),177,1,()=>{box(-389,-173,739,167,green);box(-419,-241,126,96,rock);mob(-49,-121,5,.74,true,0);local(348,0,1,()=>box(-26,-228,54,243,rock),1.72*q(2.45,4))},.19*sin(t*3));
        stream(196);
        repeat(4,i=>{let a=i*433-643;beam(a-99,309,a+92,63,33,ink);beam(a+109,312,a-117,77,31,rock)});
        spray(394,223,1.61,1.71)
      }
    };
  }},
  parachute_roof: {kind:"street",draw({local,disc,box,shape,wood,ivory,blue,sin,rock,repeat,beam,t,x,q,fleet,mob,truck}){
    return {
      middle(){
        fleet('plane',x*1.43,-384,.58,1,0,blue,'transport')
      },
      ground(){
        box(-644,-73,526,211,wood);
        shape([[-706,-71],[-343,-236],[-66,-67]],rock);
        local(-401+615*q(.97,4.7),-421+267*q(0,2)+216*q(2.5,4.7),1,()=>{disc(0,0,229,101,ivory);repeat(7,i=>beam(i*67-198,19,0,207,4));mob(0,322,1,.71,false,0)},.63*sin(t*2));
        truck(x*2,292,.8)
      }
    };
  }},
  rubble_corner: {kind:"street",draw({hsh,local,box,shape,wood,fx,sin,green,rock,repeat,t,x,q,fleet}){
    return {
      middle(){
        fx.smoke(-497,-211,t,2);
        local(406,46,1,()=>{box(-56,-453,112,463,wood);repeat(6,i=>box(-61,-412+i*72,122,24,rock))},-1.56*q(1.1,3.16))
      },
      ground(){
        fleet('tank',x,201,1.13,1,0,green,'turn');
        repeat(15,i=>local(i*119-884,238+33*sin(i),1,()=>shape([[-64,19],[-49,-31],[15,-42-44*hsh(i)],[72,11]],rock),.33*sin(i)));
        fx.dust(291,173,t,1.93*q(1,3))
      }
    };
  }},
  carrier_launch: {kind:"beach",draw({local,disc,box,ink,ivory,cos,rock,repeat,beam,p,t,x,q,fleet,stream}){
    return {
      middle(){
        fleet('plane',x*1.46,-312,.5);
        fleet('steamship',-413,45,.56)
      },
      ground(){
        stream(41);
        box(-1367,147,1576,204,rock);
        beam(-1134,147,216,147,23,ivory);
        local(-749+1591*p*p,13-297*q(2.9,5),1,()=>{repeat(2,i=>{let a=124-113*q(3.22,4.19);beam(i?92:-135,0,i?128:-132,a,11);disc(i?128:-132,a,21,21,ink)});fleet('plane',0,0,1.29,1,-.43*cos(t*1.8))},-.32*q(2.98,4));
        stream(358,19)
      }
    };
  }},
  torpedo_wake: {kind:"beach",draw({x,q,fleet,stream,fly,spray,boom}){
    return {
      middle(){
        fleet('submarine',x-389,54,.57)
      },
      ground(){
        stream(44);
        fleet('steamship',297-x*.33,176,1.28,-1,.42*q(2.6,4.9));
        fly('torpedo',[-945,254],[123,159],0,0,2.61,1.22);
        boom(131,162,2.6,1.7);
        spray(156,186,2.61,2.09);
        stream(291)
      }
    };
  }},
  sub_dive: {kind:"beach",draw({ell,hsh,sin,PI,repeat,p,x,q,fleet,stream}){
    return {
      middle(){
        fleet('plane',-x*2,-219,.82,-1)
      },
      ground(){
        stream(42);
        fleet('submarine',x*.61,69+509*q(.56,4.69),1.52,1,.48*sin(PI*p));
        stream(181,17);
        ell(-x*2.21,278,322,37,'#141d335e');
        repeat(26,i=>ell(121+422*hsh(i),193+134*hsh(i+12),16,6,'#b2e9f4aa'))
      }
    };
  }},
  convoy_ice: {kind:"snowForest",draw({local,ivory,fx,sin,PI,crate,p,t,x,q,truck}){
    return {
      middle(){
        truck(x+417,48,.64);
        truck(x-142,54,.61)
      },
      ground(){
        truck(x+248+122*sin(t*1.19),172+57*sin(PI*p),1.06,.048*sin(PI*p));
        truck(x-351,211+126*q(),.92);
        local(x+91-443*q(),74+243*q(1.9,2.84),1,()=>crate(0,0),q(1,3.61)*11);
        fx.plume(x-587,253,t,1.13,ivory)
      }
    };
  }},
  blackout_block: {kind:"street",draw({local,box,shape,ink,wood,fx,rock,repeat,t,x,q,fleet,fly,boom}){
    return {
      middle(){
        fleet('plane',x,-364,.99,1,0,rock,'bomber')
      },
      ground(){
        repeat(4,i=>{let a=i*371-612,b=2.45+i*.49;fly('bomb',[a-238,-379],[a,42],27,b-1.44,1.44);box(a-179,-74,352,253,wood);local(a,-73+142*q(b,b+.8),1,()=>shape([[-181,0],[0,-127],[181,0]],rock),.69*q(b,b+1));boom(a,51,b,1.6)});
        box(187,97,391,212,rock);
        box(242,141,264,167,ink);
        if(t>2.7)fx.dust(441,293,t,2)
      }
    };
  }},
  flak_crossfire: {kind:"street",draw({poly,box,ink,fx,sin,cos,rock,repeat,beam,t,x,fleet,boom}){
    return {
      middle(){
        repeat(2,i=>{let a=i?551:-551,b=-a*sin(t*1.81);poly([[a,-131],[b-191,-664],[b+169,-664]],'#fef5be63')});
        fleet('plane',x*1.54,-298+141*sin(t*2),.87,1,-.31*cos(t*1.8))
      },
      ground(){
        repeat(2,i=>{let a=i?541:-541;box(a-174,-94,348,257,rock);beam(a,-114,a*.61,-262,27,ink);fx.spark(a*.61,-262,(t+i*.41)%.83,1.31)});
        repeat(5,i=>boom(i*281-647,-319+66*sin(i),1.13+i*.68,.63))
      }
    };
  }},
  pontoon_rescue: {kind:"grass",draw({tree,shape,fx,t,local,box,ink,wood,sin,PI,green,hull,p,x,q,mob,truck,stream,spray}){
    return {
      middle(){
        for(let i=0;i<8;i++)tree(i*242-891,52,.81+.25*sin(i));
        fx.smoke(581,-83,t,1.61);
        truck(-x,52,.62);
        truck(-x-439,52,.58)
      },
      ground(){
        stream(47);
        shape([[-1346,-541],[-1034,-397],[-219,96],[-187,173],[-1283,292]],green);
        truck(-809,-51,.81,.52);
        box(-661,96,443,111,wood);
        truck(-453,81,.87);
        local(128+135*sin(PI*p),158+83*sin(PI*p),1,()=>{hull(0,0,1);box(-361,-123,722,66,wood)},.24*sin(PI*p));
        local(727-239*q(1,4),278,1,()=>{hull(0,0,.71,green);box(206,-86,42,131,ink);mob(71,-42,1,.82,false,0)});
        spray(654,247,2.91);
        stream(302)
      }
    };
  }}
};
