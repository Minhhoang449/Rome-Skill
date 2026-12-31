export const batch11 = {
  night_express: {kind:"mountains",draw({glow,box,ink,brass,village,fx,abs,max,rock,repeat,beam,t,x,fleet}){
    return {
      middle(){
        village(-931,49,1.08);
        fx.smoke(x-242,-133,t,2.1)
      },
      ground(){
        repeat(7,i=>{let a=i*266-924;beam(a,392,a+266,139,29,ink);beam(a,139,a+266,399,28,rock);glow(a,152,243,brass,max(0,1-abs(x*2-a)/301))});
        beam(-1287,141,1295,141,44,ink);
        fleet('train',x*2.35,109,1.21);
        glow(x*2.35+312,-42,246,brass,.73);
        box(589,-398,621,531,rock);
        box(571,-267,147,403,ink,56)
      }
    };
  }},
  factory_whistle: {kind:"street",draw({box,ink,wood,brass,ivory,fx,repeat,t,q,mob}){
    return {
      middle(){
        repeat(4,i=>{let a=i*316-493;box(a,-336,91,414,wood);fx.smoke(a+51,-352,t+i,1.5);if(t>1)fx.plume(a+48,-341,t+i,1.46,ivory)})
      },
      ground(){
        box(-644,-137,1288,269,wood);
        box(-181,-142,362,276,ink);
        repeat(2,i=>{repeat(3,j=>box((i?1:-1)*(266+j*148)-43,-92,89,89,brass));mob((i?1:-1)*231*q(),124,11,.91,false,63,i?1:-1,'block')})
      }
    };
  }},
  gaslight_round: {kind:"street",draw({glow,box,shape,ink,brass,rock,repeat,beam,t,x,q,fleet,mob}){
    return {
      middle(){
        mob(-761,62,1,1,false,294);
        beam(x*1.47,-61,x*1.47+89,-246,9)
      },
      ground(){
        repeat(6,i=>{let a=i*283-709;beam(a,191,a,-214,16,ink);box(a-52,-303,104,116,t>i*.84?brass:rock);shape([[a-71,-304],[a,-349],[a+71,-304]],ink);glow(a,-243,232,brass,.76*q(i*.84,.35+i*.84))});
        fleet('coach',x*2.37-414,286,1.14)
      }
    };
  }},
  liner_list: {kind:"beach",draw({local,disc,box,shape,ink,brass,red,ivory,blue,fx,rock,repeat,beam,hull,p,t,x,q,fleet,stream}){
    return {
      middle(){
        fleet('steamship',-x,56,.52);
        fx.smoke(-193,-268,t,1.6)
      },
      ground(){
        stream(44,18,blue);
        local(0,88+223*p,1,()=>{shape([[-772,-172],[764,-172],[611,71],[-644,71]],ink);box(-594,-251,1168,74,ivory);repeat(4,i=>{box(i*225-417,-398,91,141,red);box(i*225-417,-418,91,42,ink)});repeat(19,i=>disc(i*71-626,-109,14,14,i>19-19*p?rock:brass));repeat(2,i=>{let a=-469+i*483;beam(a,-231,a,-147+291*q(),6);hull(a,-147+291*q(),.43)})},p*.57);
        stream(224,24,blue)
      }
    };
  }},
  balloon_wedding: {kind:"grass",draw({ell,curve,hsh,shape,brass,red,ivory,sin,repeat,p,t,x,q,fleet,mob,birds}){
    return {
      middle(){
        mob(x*.53,63,17,.74,false,44);
        birds(-x,-228)
      },
      ground(){
        shape([[-812,239],[-451,-137+146*q()],[-106,239]],red);
        fleet('balloon',x,31-354*p,.94);
        curve([-447,-99+146*q()],[-134,221],[x,311-354*p],7,brass);
        repeat(24,i=>ell(x-723*hsh(i),199-224*p+131*sin(i+t*3),17,8,i%2?red:ivory,t+i))
      }
    };
  }},
  iron_bridge: {kind:"harbor",draw({local,box,ink,rock,repeat,beam,x,q,fleet,stream}){
    return {
      middle(){
        fleet('steamship',x,61,.81)
      },
      ground(){
        stream(136);
        repeat(2,i=>local(i?714:-714,149,1,()=>{box(0,-42,715,74,rock);repeat(4,j=>beam(j*173,33,j*173+173,-36,14,ink))},(i?1:-1)*1.11*q(1,4),i?-1:1));
        fleet('coach',-1231+443*q(0,2),97,.73);
        stream(274)
      }
    };
  }},
  sewer_flush: {kind:"wall",draw({local,box,shape,ink,red,fx,sin,cos,rock,repeat,beam,crate,t,x,q,birds,stream,spray}){
    return {
      middle(){
        fx.smoke(-445,-196,t,1.38);
        birds(x,-331)
      },
      ground(){
        box(-251,-211,502,372,ink,91);
        box(-253,-218-226*q(),506,264,rock);
        stream(141);
        spray(0,143,1.92,1.64);
        repeat(17,i=>local(321*cos(t*3+i),209+81*sin(t*3+i),.43,()=>crate(0,0),t+i));
        local(x+79,221,1,()=>{beam(0,-145,0,31,12);shape([[-163,-119],[0,-251+232*q()],[163,-119]],red)},t*.64);
        stream(267)
      }
    };
  }},
  penny_farthing: {kind:"grass",draw({local,disc,wheel,brass,sin,PI,min,rock,repeat,gate,t,x,q,mob,birds}){
    return {
      middle(){
        gate(-392,58,.8);
        birds(x,-247)
      },
      ground(){
        repeat(6,i=>disc(i*91+166,184,88,91,brass));
        disc(-19,226,57,36,rock);
        wheel(x*1.56,67-97*sin(PI*q(1.73,2.94)),171,t*2);
        wheel(min(x*1.56-239,-211),181,49,t*4);
        local(x+244*q(2,3.7),-94-123*sin(PI*q(2,3.4))+184*q(2.9,4),1,()=>mob(0,0,1,1.2,false,0),5*q(2,3.75))
      }
    };
  }},
  ice_delivery: {kind:"street",draw({ell,local,box,ivory,repeat,beam,x,q,mob,birds}){
    return {
      middle(){
        mob(-631,53,12,.76,false,92);
        birds(x,-291)
      },
      ground(){
        beam(-885,-159,-271,239,39);
        ell(x-303,259,314,38,'#7ac8d5ab');
        mob(x-563,238,3,1.21,false,37);
        local(x*1.47,219-236*(1-q(0,1.61)),1,()=>{box(-132,-161,264,173,'#b7eff6',14);repeat(3,i=>beam(i*63-119,-31,i*63-61,-133,4,ivory))},.51*(1-q(0,2)))
      }
    };
  }},
  dock_crane: {kind:"harbor",draw({local,box,wheel,ink,wood,ivory,fx,sin,repeat,beam,t,x,q,fleet,mob}){
    return {
      middle(){
        fleet('steamship',x,44,.71);
        fx.smoke(-493,-213,t,1.3)
      },
      ground(){
        box(-1093,212,2168,221,wood);
        beam(-574,213,-574,-398,46);
        beam(-574,-378,519,-378,33);
        wheel(-531,-389,62,t*3);
        const a=x*.81,b=149-317*q();
        beam(a,-367,a,b,9,ink);
        local(a,b,1,()=>{box(-142,-66,284,153,ivory,23);repeat(3,i=>beam(i*101-104,-66,i*101-104,89,9))},sin(t*3)*.73);
        mob(274,221,7,.95,false,59,-1)
      }
    };
  }}
};
