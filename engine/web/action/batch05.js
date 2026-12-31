export const batch05 = {
  counterweight_misfire: {kind:"grass",draw({local,box,shape,flag,red,fx,rock,repeat,beam,gate,t,q,fly}){
    return {
      middle(){
        gate(528,62,.85);
        flag(493,-231,t,red)
      },
      ground(){
        shape([[-837,176],[-579,-174+301*q(2.8,3.4)],[-321,176]],red);
        repeat(2,i=>beam(i?457:-54,227,201,-165,33));
        local(201,-165,1,()=>{beam(-162,0,454,0,24);box(-209,-38,91,115,rock)},.57-2.63*q(.4,1.4));
        fly('stone',[4,-497],[-582,-114],32,1.37,1.48,1.7);
        if(t>2.84)fx.dust(-497,176,t,2*q(2.84,3.4))
      }
    };
  }},
  gate_ram: {kind:"wall",draw({local,box,flag,ink,wood,red,fx,sin,PI,rock,repeat,beam,gate,t,q,mob}){
    return {
      middle(){
        gate(325,65,1.12,267*q(3,4));
        flag(-482,-189,t,red)
      },
      ground(){
        const a=-409+409*(sin(t*PI-1.57)+1)/2;
        repeat(2,i=>{let b=i*441-623;beam(b,-418,a+206*i-136,7,9,ink)});
        box(a-345,-22,706,109,wood,24);
        box(a+261,-27,107,119,rock);
        mob(a-108,239,6,1,false,27);
        local(363+303*q(3,4),16+212*q(3,4),1,()=>box(-27,-211,54,383,wood),q(3,4)*4);
        fx.spark(327,42,t-3)
      }
    };
  }},
  joust_splinters: {kind:"grass",draw({hsh,local,box,wood,brass,horse,fx,rock,repeat,beam,gate,t,x,q,mob}){
    return {
      middle(){
        gate(-407,61,.7);
        mob(-132,63,20,.82,false,38)
      },
      ground(){
        repeat(2,i=>{let d=i?1:-1;horse(d*x*1.6,156+i*137,1.1,t,i?wood:rock);beam(d*x*1.6,-73+i*103,d*x*1.6+d*(371-232*q(2,2.5)),-68,11,brass);if(!i)beam(-944,101,944,101,23)});
        fx.spark(0,-64,t-2.25,2);
        repeat(9,i=>local(x*hsh(i),-67+312*q(2.4,3.4),q(2,2.3),()=>box(-38,0,96,9,brass),t*i))
      }
    };
  }},
  longbow_stakes: {kind:"grass",draw({curve,wood,horse,fx,sin,PI,repeat,beam,p,t,mob}){
    return {
      middle(){
        mob(-681,62,7,.74,false,22);
        repeat(6,i=>curve([-716+i*84,-101],[-634+i*84,-59],[-716+i*84,36],8,wood))
      },
      ground(){
        repeat(7,i=>beam(i*97-719,203,i*97-643,1,19));
        fx.arrowRain({kind:"arrow",from:[-812,-67],to:[-89,194],t,start:.34,duration:1.91,count:21});
        horse(791-524*sin(PI*p),231,1.21,t,wood);
        fx.dust(291,223,t)
      }
    };
  }},
  ladder_push: {kind:"wall",draw({local,flag,blue,repeat,beam,t,q,mob}){
    return {
      middle(){
        mob(-156,-231,14,.69,true,39);
        flag(-403,-282,t,blue)
      },
      ground(){
        repeat(4,i=>local(i*371-574,238,1,()=>{repeat(2,j=>beam(j?72:-72,0,j?72:-72,-584,14));repeat(10,j=>beam(-74,-51-j*55,74,-51-j*55,9))},-.17+1.76*q(i*.68,i*.68+2)));
        beam(-779,-278,-431+171*q(),-164,13)
      }
    };
  }},
  quarantine_rope: {kind:"street",draw({disc,wheel,red,ivory,fx,repeat,beam,crate,cart,t,q,mob,flame}){
    return {
      middle(){
        fx.smoke(366,-176,t,1.8);
        mob(-731,53,3,.62,false,48)
      },
      ground(){
        const a=-751+461*q(0,2);
        disc(a,19,196,62,ivory);
        cart(a,232,1,t*(1-q()));
        repeat(2,i=>beam(i?633:69,248,i?633:69,-258,15));
        beam(59,-205,645,-205,6);
        beam(65,62,656,62,9,red);
        wheel(85,-203,45,t*2);
        crate(623-496*q(1,4),-73,.86);
        flame(-682,199,.61)
      }
    };
  }},
  thatch_bucket: {kind:"street",draw({disc,box,ink,wood,ivory,blue,fx,sin,repeat,jar,t,q,mob,spray,flame}){
    return {
      middle(){
        repeat(5,i=>flame(-641+i*132,-163,.4+q(i*.54,i*.54+1)))
      },
      ground(){
        mob(-614,221,8,1,false,38);
        disc(517,187,162,161,wood);
        box(429,96,171,127,ink);
        if(t<2.93)flame(511,211,.64);
        repeat(3,i=>jar(-472+i*242+98*sin(t*5),103,.74,blue));
        spray(451,151,2.42,1.27);
        if(t>2.86)fx.plume(516,156,t,1.38,ivory)
      }
    };
  }},
  desert_crusade: {kind:"desert",draw({ell,flag,wood,red,horse,fx,t,x,q,mob}){
    return {
      middle(){
        mob(-654,62,19,.72,true,117);
        flag(x,36,t,red)
      },
      ground(){
        ell(422,173,412*(1-q(2,4)),48,'#7fdad3ad');
        mob(-638,217,8,1.07,true,125);
        horse(x+246,289,1.34,t,wood);
        fx.dust(x-127,231,t)
      }
    };
  }},
  mill_runaway: {kind:"grass",draw({line,disc,box,wheel,ink,wood,ivory,village,fx,water,repeat,t,x,q,birds,stream}){
    return {
      middle(){
        village(-787,57,1.16);
        birds(x,-251)
      },
      ground(){
        box(-432,-341,473,519,wood);
        box(-369,-272,348,392,ink);
        line([[-192,-177],[-185,134],[82,253]],38+157*q(),water);
        wheel(-156,48,271,t+t*t);
        stream(286);
        repeat(4,i=>disc(292+i*117,177,72,98,ivory));
        if(t>2)fx.plume(401,166,t,3*q(2,3),ivory)
      }
    };
  }},
  drawbridge_cart: {kind:"wall",draw({local,disc,box,ink,wood,brass,repeat,beam,gate,cart,t,x,q,birds,stream,spray}){
    return {
      middle(){
        gate(-432,62,1,311);
        birds(-x,-318)
      },
      ground(){
        stream(111);
        const a=q(.6,4);
        local(-547,179,1,()=>{box(0,-24,1132,63,wood);cart(437,-26,1,t);repeat(4,i=>disc(259+i*97-462*a,-233,65,84,brass));beam(1101,-13,22,-535,9,ink)},-.39*a);
        disc(-362,14+221*q(2,3),71,86,brass);
        spray(-337,217,2.8);
        stream(264)
      }
    };
  }}
};
