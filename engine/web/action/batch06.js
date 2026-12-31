export const batch06 = {
  yabusame_targets: {kind:"grass",draw({curve,local,disc,box,wood,brass,red,ivory,horse,fx,repeat,beam,tree,t,x,q,mob,birds,fly}){
    return {
      middle(){
        tree(-462,58,1);
        birds(-x,-261);
        mob(-162,61,15,.69,false,23)
      },
      ground(){
        horse(x*1.5,247,1.29,t,wood);
        curve([x*1.5+121,-162],[x*1.5+239,-67],[x*1.5+128,41],12,brass);
        repeat(3,i=>{let a=i*415-302,b=1.46+i*1.38;beam(a,258,a,-44,15);disc(a,-56,73,73,wood);disc(a,-56,49,49,ivory);disc(a,-56,22,22,red);fly('arrow',[a-214,-68],[a,-53],4,b-.44,.44);fx.spark(a,-61,t-b);local(a+24+66*q(b,b+.54),-41+309*q(b,b+.81),1,()=>box(-13,-26,26,54,wood),t*4)})
      }
    };
  }},
  nagashino_screen: {kind:"grass",draw({ink,wood,ivory,horse,fx,repeat,beam,t,x,mob}){
    return {
      middle(){
        repeat(4,i=>horse(-822+i*411+x*.74,55,.74,t,wood))
      },
      ground(){
        mob(0,238,11,1.13,false,0);
        repeat(11,i=>{let a=i*119-594,b=1+i*.24;beam(a-39,138,a+142,41,11,ink);beam(a-55,261,a-55,53,18);fx.spark(a+141,42,t-b);if(t>b)fx.plume(a+145,41,t-i,1.46,ivory)});
        beam(-714,183,710,183,14)
      }
    };
  }},
  keep_embers: {kind:"mountains",draw({local,box,shape,ink,brass,red,ivory,blue,fx,repeat,t,q,flame}){
    return {
      middle(){
        fx.smoke(0,-198,t,2.3);
        fx.ash(t,brass)
      },
      ground(){
        repeat(3,i=>{let a=387-i*78,b=214-i*186;box(-a,b-194,a*2,194,ivory);repeat(5,j=>{box((j-2)*86-23,b-134,46,77,ink);if(t>i*.47+j*.36)flame((j-2)*86,b-59,.43)});shape([[-a-124,b-225],[-a,b-213],[0,b-329],[a,b-213],[a+124,b-225],[a,b-151],[-a,b-151]],blue)});
        local(428+101*q(),15+248*q(2,3),1,()=>box(-104,-28,208,56,blue),q(2,3)*4)
      },
      foreground(){
        fx.ash(t,red)
      }
    };
  }},
  fleet_typhoon: {kind:"beach",draw({curve,local,box,ink,brass,sin,repeat,beam,hull,t,x,q,fleet,stream,spray}){
    return {
      middle(){
        repeat(3,i=>fleet('sailboat',x*.32+i*562-511,54,.85,-1,.26*sin(i+t*4)))
      },
      ground(){
        stream(46,52);
        repeat(2,i=>local((i?1:-1)*(712-439*q(.3,2.43)+169*q(2.43,4.3)),192+74*sin(i+t*4),1,()=>{hull(0,0);beam(0,0,0,-394,18);box(-114,-348,228,192,brass);repeat(5,j=>beam(-119,-334+j*41,118,-334+j*41,7))},.37*sin(t*4+i)));
        curve([-231,149],[0,327-623*q(2.4,3)],[299-359*q(2.4,3.3),133],9,ink);
        spray(0,157,2.32,1.35);
        stream(245,39)
      }
    };
  }},
  moon_rooftops: {kind:"street",draw({line,disc,box,shape,ink,wood,blue,sin,PI,repeat,tree,x,q,mob,birds}){
    return {
      middle(){
        birds(-x,-342);
        tree(538,51,1.15)
      },
      ground(){
        repeat(2,i=>{let a=i?523:-523;box(a-365,12,730,361,wood);shape([[a-417,-3],[a,-194],[a+409,-3],[a+309,65],[a-322,65]],blue);mob(x*1.65-i*176,-81-228*sin(PI*q(1+i*.52,3+i*.52)),1,.94,false,24,1,'line',ink)});
        repeat(4,i=>{let a=169+i*104+228*q(2.6,4.7);disc(a,-68-i*41,41,27,ink);disc(a+32,-95-i*41,25,26,ink);shape([[a+12,-105-i*41],[a+18,-136-i*41],[a+37,-112-i*41]],ink);box(126+i*19,322*q(2+i*.23,3+i*.23),61,26,blue)})
      }
    };
  }},
  rice_dike: {kind:"rice",draw({line,disc,box,wood,brass,sin,water,repeat,tree,t,q,mob,spray}){
    return {
      middle(){
        tree(-321,52,.87);
        mob(-404,41,9,.69,false,76)
      },
      ground(){
        repeat(2,i=>box(i?62:-877,99,811,79,wood));
        line([[0,61],[-88,239],[414*q(),339]],45+137*q(),water);
        mob(-536,201,8,1,false,63);
        repeat(6,i=>disc(i*158-497+66*sin(t*4),107,61,39,brass));
        spray(-51,184,1.64)
      }
    };
  }},
  palanquin_bend: {kind:"mountains",draw({local,box,shape,ink,wood,red,sin,repeat,beam,tree,crate,t,x,q,mob}){
    return {
      middle(){
        tree(-551,52,1);
        mob(-x,53,7,.64,false,33)
      },
      ground(){
        local(x,203+36*sin(t*5),1,()=>{beam(-517,-126,522,-126,24);box(-164,-313,328,214,red);box(-102,-271,204,128,ink);shape([[-244,-341],[0,-427],[244,-341],[181,-304],[-181,-304]],wood);repeat(2,i=>mob(i?322:-418,0,2,1,false,25))},.23*sin(t*2));
        local(x-357-191*q(),31+241*q(1,3),.83,()=>crate(0,0),q()*4)
      }
    };
  }},
  fire_hooks: {kind:"street",draw({curve,local,ink,brass,fx,repeat,beam,t,q,mob,flame}){
    return {
      middle(){
        repeat(3,i=>flame(173+i*156,-144,1.36))
      },
      ground(){
        local(177,223,1,()=>{repeat(21,i=>beam(i*22,0,i*22,-418+376*q(1,4),17,brass));beam(-9,-421,454,-421,24)},-1.13*q(1.3,4));
        mob(-431,248,6,1,false,26);
        curve([-507,113],[-114,-256],[221-424*q(1,4),-187+239*q()],14,ink);
        fx.dust(187,251,t,1.7)
      }
    };
  }},
  cormorant_boats: {kind:"mountains",draw({disc,ink,ivory,sin,repeat,beam,hull,t,x,q,stream,flame}){
    return {
      middle(){
        hull(-x,51,.72);
        flame(-x,1,.57)
      },
      ground(){
        stream(65);
        hull(x-271,175,.99);
        beam(x-241,81,x+42,-177-87*q(),12);
        flame(x+42,-177-87*q(),.67);
        repeat(3,i=>{let a=91+i*194,b=166+178*sin(t*3+i);disc(a,b,47,31,ink);beam(a,b,a+52,b-88,14,ink);disc(a+51,b-89,19,16,ink);if(t>2)disc(a+81,b-78,11,41,ivory)});
        stream(226)
      }
    };
  }},
  kite_tangle: {kind:"grass",draw({curve,local,disc,shape,ink,brass,red,ivory,blue,sin,repeat,tree,t,x,q,mob,birds,field}){
    return {
      middle(){
        tree(-431,61,.83);
        birds(-x,-292)
      },
      ground(){
        repeat(2,i=>{const a=(i?x:-x),b=-281+77*sin(i+t*4);curve([a,b],[17,35],[i?431:-431,131],5,ink);local(a,b,1,()=>{shape([[0,-129],[115,-12],[0,141],[-115,-12]],i?red:blue);disc(0,0,47,47,brass);curve([0,131],[61,211],[-112*sin(t*5),281],12,ivory)},.33*sin(t*5+i));mob((i?1:-1)*(541-254*q(2,4)),218,4,1,false,18)})
      },
      foreground(){
        field(-907,533,42,1.14)
      }
    };
  }}
};
