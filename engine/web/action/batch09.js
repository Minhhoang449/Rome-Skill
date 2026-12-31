export const batch09 = {
  square_defense: {kind:"grass",draw({wood,ivory,horse,fx,sin,PI,repeat,p,t,x,q,mob}){
    return {
      middle(){
        mob(-381,53,14,.79,true,74);
        horse(x+372,44,.91,t,wood)
      },
      ground(){
        repeat(2,i=>mob((i?1:-1)*(494-266*q(0,2)),76,15,1,true,0,i?1:-1,'block'));
        if(t>1.84)repeat(4,i=>fx.plume(391+i*87,108,t+i,1.67,ivory));
        horse(891-441*sin(PI*p),298,1.22,t,wood);
        fx.spark(524,72,t-1.88)
      }
    };
  }},
  limber_turn: {kind:"grass",draw({line,local,box,wheel,ink,wood,horse,fx,beam,tree,t,x,q,mob}){
    return {
      middle(){
        tree(-581,57,.92);
        mob(x,56,8,.75,true,64)
      },
      ground(){
        line([[-831,235],[178,187],[834,251]],53,wood);
        horse(x+279,212-97*q(),1.13,t,wood,false);
        local(-813+611*q(0,2.7),165+47*q(2,3),1,()=>{beam(0,-61,355,-114,21);box(-297,-176,411,88,ink);wheel(0,-99,118,5*q(0,2.7))},-.14*q());
        fx.dust(x,158,t)
      }
    };
  }},
  cuirass_glint: {kind:"grass",draw({glow,disc,wood,ivory,horse,fx,sin,PI,rock,repeat,beam,t,x,q}){
    return {
      middle(){
        repeat(4,i=>horse(x+i*345-464,51,.77,t+i,wood))
      },
      ground(){
        repeat(3,i=>{let a=x+i*454-487;horse(a,233+i*32,1.18,t+i,wood);disc(a,-31+i*32,42,56,rock);beam(a+41,-34+i*32,a+162,-44+i*32-189*q(.5+i*.25,2.23),11,ivory);glow(a,-41+i*32,128,ivory,.94*sin(PI*q(i+.56,i+1.97)))});
        repeat(4,i=>fx.plume(i*471-548,244,t+i,1.36,ivory))
      }
    };
  }},
  winter_retreat: {kind:"snowForest",draw({ell,curve,wheel,wood,ivory,cart,x,q,mob,birds}){
    return {
      middle(){
        mob(-581,51,14,.71,true,69);
        birds(x,-329,4)
      },
      ground(){
        cart(-618+373*q(0,2.1),211,.96,q(0,2.1)*2);
        wheel(-358,198,89,3*q(0,2));
        ell(-329,257,169,34,ivory);
        mob(-264,302,6,1.18,true,145);
        curve([119,103],[139,234],[x+107,184],9,wood)
      }
    };
  }},
  trafalgar_cut: {kind:"beach",draw({local,box,ivory,repeat,beam,x,q,fleet,stream,boom}){
    return {
      middle(){
        repeat(4,i=>fleet('warship',i*521-798-x*.32,61,.71,-1))
      },
      ground(){
        stream(42,24);
        repeat(2,i=>fleet('warship',x+(i?421:-416),166+i*77,1.13));
        boom(x+103,152,2.12,1.09);
        local(x,-286+532*q(2.13,3.83),1,()=>{beam(0,-136,0,161,23);box(-81,-94,162,113,ivory)},q(2.12,3.73)*4);
        stream(274,26)
      }
    };
  }},
  pontoon_break: {kind:"grass",draw({local,box,wood,sin,repeat,tree,hull,crate,cart,t,q,mob,stream,spray}){
    return {
      middle(){
        mob(-682,54,8,.78,true,91);
        tree(516,49,.9)
      },
      ground(){
        stream(79);
        repeat(3,i=>{let a=i===1?q(1.3,4.74):0;local(i*578-578+a*446,167+154*a+17*sin(i+t*3),1,()=>{hull(0,0,.81);box(-302,-97,604,41,wood);if(i===1){cart(0,-99,.81,t);crate(11,-219,.91)}else mob(-139,-102,4,.84,true,38)},a*.23)});
        spray(-186,207,2.21);
        stream(329)
      }
    };
  }},
  powder_rain: {kind:"grass",draw({local,box,wheel,ink,blue,fx,rock,gate,t,x,q,mob,spray,flame}){
    return {
      middle(){
        gate(-497,53,.78);
        mob(x,45,7,.74,true,52)
      },
      ground(){
        local(57,88,1,()=>{box(-314,-214,673,111,ink);box(272,-227,94,139,rock);wheel(-41,11,131,0)},-.19);
        mob(-506,212,1,1.47,false,27);
        if(t<2.48)flame(-239,-163,.37);
        local(-421+222*q(0,2),-259,1,()=>{box(-61,-92,122,98,blue);box(-91,0,182,22,ink)},.83*q(2,3));
        spray(-237,-133,2,.53);
        if(t>2.47)fx.smoke(-237,-114,t,.83)
      }
    };
  }},
  courier_swap: {kind:"street",draw({local,box,wood,brass,red,horse,fx,sin,PI,abs,rock,beam,gate,t,x,q,mob}){
    return {
      middle(){
        gate(442,51,.92);
        mob(x,57,5,.71,false,41)
      },
      ground(){
        horse(-772+663*q(0,2.43)-462*q(3,5),219,1.19,t,wood);
        horse(264+431*q(2.37,5),146,1,t,rock);
        local(-119+428*sin(PI*q(1.73,4.16)),-51-172*abs(sin(2*PI*q(1.73,4.16))),1,()=>{box(-63,-54,126,97,red);beam(-53,-43,59,16,9,brass)},.46*sin(t*5));
        fx.dust(x,216,t,1.31)
      }
    };
  }},
  eagle_recovery: {kind:"grass",draw({local,flag,red,ivory,fx,sin,PI,repeat,p,t,q,mob}){
    return {
      middle(){
        mob(-618,58,15,.83,true,96);
        fx.smoke(275,31,t,2)
      },
      ground(){
        repeat(2,i=>mob((i?1:-1)*(341+148*sin(PI*p)),256,5,1.14,true,0));
        local(0,184,1.86,()=>flag(0,0,t,red),-1.49*sin(PI*q(0,4.41)));
        fx.plume(-323,186,t,1.4,ivory)
      }
    };
  }},
  field_kitchen: {kind:"mountains",draw({local,disc,ink,brass,ivory,fx,sin,repeat,cart,t,x,q,mob,birds,spray}){
    return {
      middle(){
        mob(-x,52,8,.72,true,36);
        birds(-x,-258)
      },
      ground(){
        local(x-321,191,1,()=>{cart(0,0,1,t);local(412*q(1,3.7),-242+225*q(2,4),1,()=>{disc(0,0,111,99,ink);disc(0,-61,134,32,brass);fx.plume(0,-91,t,.83,ivory)},1.66*q(1,3))},.23);
        mob(234,312,5,1,false,37);
        repeat(5,i=>disc(83+i*137,177+21*sin(t*4+i),59,19,ivory));
        spray(84,91,2,.78)
      }
    };
  }}
};
