export const batch03 = {
  testudo_roof: {kind:"wall",draw({local,box,red,fx,repeat,t,x,q,mob,fly}){
    return {
      middle(){
        mob(x,53,9,.55,true,41);
        repeat(8,i=>fly('arrow',[i*175-741,-531],[i*111-458,-112],31,.1+i*.47,.81))
      },
      ground(){
        mob(x-168,126,15,.92,true,63,1,'block');
        repeat(10,i=>local(x-436+i*98,-73,1,()=>box(-52,-26,104,33,red),-1.3+1.3*q(i*.19,i*.19+1)));
        repeat(7,i=>fly('arrow',[i*111-475,-103],[i*116-615,254],214,.91+i*.47,1.1));
        fx.dust(x-374,236,t)
      }
    };
  }},
  circus_turn: {kind:"desert",draw({red,temple,fx,sin,PI,column,p,t,x,fleet,mob}){
    return {
      middle(){
        temple(0,55,1);
        mob(-97,61,22,.73,false,25)
      },
      ground(){
        column(189,102,.86);
        fleet('chariot',x-136,194,1,1,.13*sin(t*4),red);
        fleet('chariot',x+164-285*sin(PI*p),322,1.21);
        fx.spark(x-201,182,t-2,1.6);
        fx.dust(x-342,287,t,1.63)
      }
    };
  }},
  arena_net: {kind:"wall",draw({local,box,flag,red,sin,PI,repeat,beam,p,t,q,mob}){
    return {
      middle(){
        mob(-162,46,23,.75,false,37);
        flag(435,23,t,red)
      },
      ground(){
        mob(-631,214,1,1.36,true,53);
        mob(281,212,1,1.27-.36*sin(PI*p),true,19,-1);
        box(448,39,124,167,red);
        const a=q(.4,3.8);
        local(-482+985*a,43-239*sin(a*PI),1,()=>repeat(10,i=>{beam(-141+i*31,-159,-136+i*31,132,3);beam(-142,i*32-159,141,i*32-159,3)}),a*3.14)
      }
    };
  }},
  pompeii_awning: {kind:"street",draw({local,shape,red,ivory,fx,rock,repeat,beam,jar,t,q}){
    return {
      middle(){
        fx.smoke(0,-272,t,2);
        fx.ash(1.8*t,ivory)
      },
      ground(){
        repeat(2,i=>beam(i?424:-424,228,i?424:-424,-219,23));
        const a=q(2,3.63);
        repeat(8,i=>{let b=i*113-449;shape([[b,-251],[b+112,-251],[b+102,-98+305*a],[b-12,-98+305*a]],i%2?red:ivory)});
        repeat(6,i=>local(i*139-337,217,1,()=>jar(0,0),a*(i-2)*.7));
        if(a)fx.dust(163,216,t,a*3)
      },
      foreground(){
        fx.ash(t,rock)
      }
    };
  }},
  rome_firebreak: {kind:"street",draw({local,box,wood,brass,red,fx,sin,cos,repeat,beam,column,t,q,mob,flame}){
    return {
      middle(){
        repeat(4,i=>flame(i*184-741,-71,1.41));
        fx.ash(t,brass)
      },
      ground(){
        column(-583,168,1);
        local(-571,-235,1,()=>box(0,0,656,92,wood),.73*q(1,3));
        beam(-572+656*cos(.73*q(1,3)),-199+656*sin(.73*q(1,3)),492,82,8);
        mob(251,234,5,1,false,93);
        fx.ash(t*2,red)
      }
    };
  }},
  galley_cadence: {kind:"beach",draw({sin,cos,repeat,beam,t,x,q,fleet,stream,spray}){
    return {
      middle(){
        fleet('galley',-x,49,.64,-1)
      },
      ground(){
        stream(37);
        fleet('galley',x,143,1.38);
        repeat(2,j=>repeat(13,i=>{let a=x+i*58-356;beam(a,55+j*27,a+175*sin(t*3.6+j*q(1,2)*2),202+34*cos(t*3.6)+j*32,9)}));
        spray(x+202,212,2,1.4);
        stream(248)
      }
    };
  }},
  alpine_elephants: {kind:"mountains",draw({ell,curve,local,disc,box,ink,red,ivory,sin,rock,repeat,beam,t,x,q,mob,birds}){
    return {
      middle(){
        birds(-x,-192);
        mob(-662,54,10,.66,true,86)
      },
      ground(){
        repeat(3,i=>local(x+471-i*582,168+i*36,1,()=>{repeat(4,j=>beam(j%2?98:-98,-139,(j%2?97:-97)+37*sin(t*5+j),0,41,rock));disc(0,-183,176,122,rock);box(-94,-331,158,126,red);disc(134,-243,101,91,rock);curve([204,-218],[303,-13],[183+52*sin(t*4),-85],39,rock);curve([186,-175],[286,-127],[313,-207],17,ivory);disc(73,-231,64,76,'#594e60');disc(174,-251,8,8,ink)}));
        repeat(17,i=>ell(i*82-614,252+461*q(i*.19,i*.19+1.3),80,62,ivory))
      }
    };
  }},
  aqueduct_breach: {kind:"grass",draw({line,local,box,wheel,wood,water,repeat,beam,column,t,x,q,birds,stream,spray}){
    return {
      middle(){
        repeat(9,i=>{column(i*232-912,65,.86);box(i*232-1030,-338,239,62,wood)});
        birds(x,-433)
      },
      ground(){
        line([[-108,-296],[34,-149],[123,203]],25+91*q(),water);
        local(-94,233,1,()=>{repeat(4,i=>beam(-174+i*119,0,-174+i*119,-451,15));repeat(6,i=>beam(-183,-i*82,191,-i*82,8))},-1.35*q(1,4));
        wheel(236,141,156,t+q()*4);
        stream(246);
        spray(124,230,2)
      }
    };
  }},
  velarium_snap: {kind:"wall",draw({ell,shape,red,ivory,sin,repeat,t,x,q,mob}){
    return {
      middle(){
        mob(-138,48,19,.99,false,39)
      },
      ground(){
        repeat(4,i=>{let a=i*425-850;shape([[a,-592],[a+425,-592],[a+391,-109-(i===2?243*q()+92*sin(t*6):0)],[a,-139+27*sin(t*4+i)]],i%2?red:ivory)});
        mob(-208,237,16,1.21,false,81);
        ell(x,164,711,152,'#35253b66')
      }
    };
  }},
  triumph_spill: {kind:"street",draw({hsh,disc,brass,sin,abs,repeat,jar,gate,t,x,q,fleet,mob}){
    return {
      middle(){
        gate(-355,65,.99,288);
        mob(-659,52,8,.52,true,127)
      },
      ground(){
        fleet('chariot',x,171,1.19);
        jar(x-175,37,.81,brass);
        mob(-112,317,9,1,false,118,1,'scatter');
        repeat(31,i=>disc(x-187-427*hsh(i)*q(i*.1,i*.1+2),-37+326*q(i*.1,i*.1+1.5),14,6+7*abs(sin(i+t*7)),brass))
      }
    };
  }}
};
