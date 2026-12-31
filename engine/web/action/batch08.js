export const batch08 = {
  bastille_chains: {kind:"wall",draw({local,disc,box,flag,wood,red,fx,sin,cos,PI,rock,repeat,gate,t,q,mob}){
    return {
      middle(){
        gate(316,66,1.21,264*q());
        flag(-688,-273,t,red)
      },
      ground(){
        const a=1.24*(1-q(.5,2.64));
        local(319,172,1,()=>box(-684,-21,686,62,wood),a);
        repeat(17,i=>disc(306-664*cos(a)*i/16,-338+(511-666*sin(a))*i/16+123*q(2,3)*sin(i*PI/16),19,15,rock));
        mob(-1063,191,11,.93,false,251);
        if(t>2.51)fx.dust(-346,181,t,2)
      }
    };
  }},
  pike_march: {kind:"street",draw({flag,red,blue,sin,rock,repeat,beam,t,x,mob,birds}){
    return {
      middle(){
        mob(271,51,6,.87,true,69);
        birds(-x,-297)
      },
      ground(){
        mob(x,117,16,.89,false,53);
        mob(x-327,278,12,1.19,false,84);
        repeat(7,i=>{let a=x+i*193-589;if(i%3)repeat(3,j=>{beam(a,151,a,-181,9);beam(a,-176,a+j*27-27,-261+27*sin(t*4+i),7,rock)});else flag(a,49,t,i?red:blue)})
      }
    };
  }},
  paving_barricade: {kind:"street",draw({local,box,fx,sin,PI,rock,repeat,cart,t,q,mob}){
    return {
      middle(){
        mob(-421,58,9,.78,false,61);
        fx.smoke(363,-186,t,1.63)
      },
      ground(){
        local(-227,216-161*q(),1,()=>cart(0,0,1,t),-2.81*q());
        mob(421,251,5,1,false,41,-1);
        repeat(16,i=>{let a=q(i*.18,i*.18+1.41);box(606-(704-i%4*117)*a,106+97*a-213*sin(PI*a)-51*Math.floor(i/4)*a,114,46,rock)})
      }
    };
  }},
  flight_checkpoint: {kind:"street",draw({glow,box,brass,red,beam,gate,q,fleet,flame}){
    return {
      middle(){
        gate(574,61,1,113*q());
        flame(408,14,.7)
      },
      ground(){
        const a=-754+871*q(0,2.2);
        fleet('coach',a,237,1.19,1,0,red);
        beam(574,264,574,-251,26);
        const b=541-663*q(1.35,3.46);
        beam(b,-282,b,-36,7);
        box(b-36,-48,72,97,brass);
        glow(b,1,218,brass,.68);
        box(a-424,-87,367,156*q(3.4,4),red)
      }
    };
  }},
  bread_stampede: {kind:"street",draw({ell,local,disc,wood,brass,fx,sin,repeat,gate,t,q,mob}){
    return {
      middle(){
        gate(-474,57,.72,217*q(.2,1.7));
        fx.smoke(-433,-198,t,1)
      },
      ground(){
        mob(517,149,14,1,false,127,-1);
        mob(772,238,10,1.18,false,191,-1);
        local(-697+1191*q(1,4.9),287,1,()=>{disc(0,-49,113,61,wood);repeat(5,i=>disc(i*39-79,-124,23,67,brass))},q(1,5)*12);
        repeat(4,i=>ell(-444+1311*q(1.4+i*.34,4.3+i*.17),288+21*sin(t*6+i),51,18,brass,t*4))
      }
    };
  }},
  versailles_mud: {kind:"grass",draw({ell,box,wheel,ink,wood,temple,fx,rock,beam,t,q,mob}){
    return {
      middle(){
        temple(0,62,1.52);
        mob(-716,61,12,.67,false,82)
      },
      ground(){
        ell(-218,231,473,94,wood);
        const a=-436+421*q(1.41,4);
        box(a-223,1,506,106,ink,42);
        box(a+181,-14,92,134,rock);
        wheel(a,151,124,t*3);
        beam(a+69,118,a+585,84,12);
        mob(a+411,242,6,1,false,47);
        fx.plume(a-124,232,t,1.43,wood)
      }
    };
  }},
  statue_topple: {kind:"grass",draw({curve,local,disc,box,shape,wood,brass,village,fx,sin,cos,rock,repeat,beam,t,x,q,mob}){
    return {
      middle(){
        village(-839,54,.98);
        mob(x,62,8,.73,false,52)
      },
      ground(){
        box(-491,91,339,162,rock);
        repeat(5,i=>disc(i*101+11,181,71,77,brass));
        local(-202,97,1,()=>{shape([[-114,0],[-59,-311],[66,-311],[142,0]],rock);disc(0,-374,68,71,rock);shape([[-66,-398],[-87,-481],[-37,-451],[0,-503],[41,-452],[76,-484],[62,-398]],brass);beam(0,-264,144,-326,24,rock)},1.62*q(.5,3.12));
        curve([-201+327*sin(q(.5,3.12)*1.62),95-327*cos(q(.5,3.12)*1.62)],[497,23+168*q(3,4)],[759,106],9,wood);
        if(t>3)fx.dust(131,196,t,2)
      }
    };
  }},
  wig_gust: {kind:"grass",draw({local,disc,wood,ivory,temple,sin,PI,repeat,beam,t,x,q,mob,birds}){
    return {
      middle(){
        temple(-131,56,1);
        birds(x,-298)
      },
      ground(){
        mob(-891,233,4,1,false,231);
        repeat(5,i=>{let a=i*211-591,b=q(.31+i*.45,3.11+i*.42);beam(a,188,a,-116,17);disc(a,-131,61,82,wood);local(a+732*b,-181-164*sin(PI*b)+47*sin(t*5+i)*b,1,()=>{disc(0,0,78,61,ivory);repeat(6,j=>disc(j%2?58:-58,29+j*19,27,24,ivory))},b*6)})
      }
    };
  }},
  carriage_splash: {kind:"street",draw({ell,hsh,disc,shape,ink,wood,red,ivory,blue,sin,PI,repeat,gate,p,t,x,q,fleet,birds}){
    return {
      middle(){
        gate(481,54,.82);
        birds(x,-362)
      },
      ground(){
        ell(0,221,329,51,wood);
        fleet('coach',x*2.31,193+31*sin(t*11)*sin(PI*p),1.1);
        repeat(4,i=>{let a=257+i*151;disc(a,27,33,37,ink);shape([[a-12,52],[a+12,52],[a+82,278],[a-84,278]],i%2?blue:red);shape([[a,102],[a-111*q(2,3),-37],[a+76*q(2,3),-39]],ivory)});
        repeat(33,i=>{let a=q(2,3.7);ell(a*831*hsh(i),228-372*sin(PI*a)*hsh(i+59),16,29,wood,t+i)})
      }
    };
  }},
  semaphore_arms: {kind:"mountains",draw({local,box,wood,village,rock,repeat,beam,x,q,birds}){
    return {
      middle(){
        birds(-x,-317);
        village(-882,63,.86)
      },
      ground(){
        repeat(3,i=>local(i*556-568,208-i*63,1.11-i*.19,()=>{box(-109,-211,218,212,rock);box(-142,-244,284,47,wood);beam(0,-244,0,-407,18);local(0,-408,1,()=>{beam(-136,0,136,0,28);beam(-136,0,-136,-119,19);beam(136,0,136,119,19)},-.69+1.29*q(i,i+1.31)-1.14*q(i+2,i+3))}))
      }
    };
  }}
};
