export const batch10 = {
  coach_luggage: {kind:"desert",draw({local,wood,horse,fx,sin,PI,abs,repeat,crate,t,x,q,fleet}){
    return {
      middle(){
        repeat(3,i=>horse(x-809+i*294,57,.79,t+i,wood))
      },
      ground(){
        fleet('coach',x+247,219,1.12);
        local(x+58-539*q(1,4),-158+399*q(1.7,3)-84*abs(sin(PI*3*q(1,4))),1,()=>crate(0,0,1.26),q(1,4)*11);
        fx.dust(x-191,248,t,1.4)
      }
    };
  }},
  train_robbery: {kind:"mountains",draw({box,wheel,ink,wood,horse,sin,PI,rock,repeat,gate,t,x,q,fleet,mob,birds}){
    return {
      middle(){
        gate(644,65,1.28,319);
        birds(-x,-239)
      },
      ground(){
        fleet('train',x+322,141,1.04);
        box(x-711,-142,599,234,wood);
        box(x-537,-136,208,229,ink);
        repeat(2,i=>wheel(x-601+i*386,108,45,t*6));
        horse(x-162,282,1.17,t,wood,false);
        mob(x-169-312*q(1,3.6),121-213*sin(PI*q(1,3.6)),1,1,false,13);
        box(1641-1069*q(2,5),-521,1166,674,rock)
      }
    };
  }},
  cattle_split: {kind:"desert",draw({curve,local,disc,ink,wood,brass,ivory,blue,fx,sin,repeat,beam,cart,t,x,q}){
    return {
      middle(){
        repeat(11,i=>local(i*146-716,58,1,()=>beam(0,0,0,-146,17),1.38*q(1+i*.13,2+i*.13)));
        fx.dust(x,74,t,2.14)
      },
      ground(){
        cart(41,198,1,t*.23);
        disc(42,-63,161,101,blue);
        repeat(10,i=>local(x*2.6+282*(i%5)-556,i<5?74:316,.79,()=>{repeat(4,j=>beam(j%2?71:-71,-104,(j%2?71:-71)+34*sin(t*12+j),0,15,ink));disc(0,-128,127,64,i%2?wood:ink);disc(113,-153,62,56,wood);curve([49,-221],[109,-109],[202,-229],15,ivory);disc(148,-128,34,22,brass)}));
        fx.dust(x-497,312,t,1.46)
      }
    };
  }},
  high_noon: {kind:"street",draw({disc,box,ink,wood,fx,rock,water,repeat,beam,gate,t,x,q,mob,birds,spray}){
    return {
      middle(){
        gate(0,61,.84,189*(1-q(2.3,2.91)));
        birds(-x,-334)
      },
      ground(){
        repeat(2,i=>{let d=i?1:-1;mob(d*581,231,1,1.62,false,0);beam(d*579,62,d*431,128-97*q(1.84,2.25),23,ink);beam(d*441,34,d*379,34,16,rock);fx.spark(d*371,34,t-2.29);if(t>2.3)fx.smoke(d*374,41,t,.71)});
        box(-93,51,186,184,wood,33);
        disc(0,53,94,27,water);
        spray(0,42,2.41)
      }
    };
  }},
  dust_devil: {kind:"desert",draw({ell,local,disc,box,wood,brass,horse,village,sin,PI,rock,repeat,beam,p,t,x,birds}){
    return {
      middle(){
        village(-881,58,.84);
        birds(x,-192)
      },
      ground(){
        repeat(7,i=>beam(-739+i*221,208,-739+i*221,9,17));
        horse(511,246,1,t,rock,false);
        repeat(15,i=>ell(x+54*sin(t*11+i*.6),201-33*i,47+i*11,38,'#a35b3166'));
        local(x+98*sin(t*6)*(1-p)+132,0-311*sin(PI*p),1,()=>{box(-53,-68,106,68,wood);disc(0,0,109,13,brass)},(1-p)*13)
      }
    };
  }},
  gold_rush: {kind:"mountains",draw({glow,local,disc,shape,ink,brass,ivory,sin,rock,repeat,t,q,mob,stream}){
    return {
      middle(){
        repeat(3,i=>{let a=i*319-711+381*q(1+i*.47,4);shape([[a,56],[a+119,-184],[a+243,56]],ivory)});
        mob(-541,54,7,.71,false,119)
      },
      ground(){
        stream(114);
        local(149,172,1,()=>{disc(0,0,224,77,rock);disc(0,-14,187,49,ink);repeat(12,i=>disc(i*24-128+32*sin(t*5),13*sin(i),13,9,brass))},.28*sin(t*4));
        glow(183,154,239,brass,.5+.48*sin(t*5));
        mob(-703,297,4,1,false,147);
        stream(311)
      }
    };
  }},
  rope_bridge: {kind:"mountains",draw({curve,disc,box,wood,ivory,horse,fx,sin,PI,repeat,beam,t,x,q,birds}){
    return {
      middle(){
        birds(x,-297);
        fx.dust(-536,47,t,1.4)
      },
      ground(){
        box(-1451,58,759,641,wood);
        box(677,54,768,681,wood);
        repeat(22,i=>{let a=i*68-748,b=61+(139+23*sin(t*4))*sin(i*PI/22);box(a,b,67,22,wood);beam(a,b,a,b-184,6)});
        curve([-746,-123],[0,145+52*sin(t*4)],[748,-123],10,wood);
        repeat(3,i=>horse(x+i*297-321,186+22*sin(t*4),.79,t+i,wood,false));
        disc(x,96+435*q(1,4),73,43,ivory);
        if(t>2)fx.plume(x,159+397*q(1,4),t,1.4,ivory)
      }
    };
  }},
  water_tower: {kind:"grass",draw({line,disc,box,ink,wood,village,rock,water,repeat,beam,cart,t,x,q,fleet,birds,spray}){
    return {
      middle(){
        village(-863,52,.89);
        birds(-x,-312)
      },
      ground(){
        repeat(2,i=>beam(i?34:-223,191,i?34:-223,-253,28));
        box(-302,-391,429,226,wood);
        disc(-88,-389,223,42,rock);
        fleet('train',-783+409*q(0,2),218,.84);
        cart(473,251,.8,t*.27);
        const a=-228+706*q(0,2.3);
        beam(-61,-174,a,-121,27,ink);
        line([[a,-121],[a,113]],19,water);
        spray(452,129,2.31,1.23)
      }
    };
  }},
  telegraph_repair: {kind:"grass",draw({curve,local,disc,ink,ivory,village,sin,cos,repeat,beam,x,q,mob,birds}){
    return {
      middle(){
        village(-773,55,.76);
        birds(x,-276)
      },
      ground(){
        repeat(4,i=>{let a=i*382-632,b=.71*(1-q(i*.59,2.8+i*.6));local(a,211,1,()=>{beam(0,0,0,-519,26);beam(-96,-448,96,-448,13);repeat(4,j=>disc(j*57-84,-462,14,17,ivory))},b);curve([a+447*sin(b),211-447*cos(b)],[a+183,-112],[a+382+424*sin(b),211-447*cos(b)],6,ink)});
        mob(-172,257,5,.99,false,64);
        beam(-262,-226,264,117,7)
      }
    };
  }},
  wagon_river: {kind:"grass",draw({local,disc,wood,ivory,horse,sin,PI,rock,repeat,tree,cart,p,t,x,q,mob,stream,spray}){
    return {
      middle(){
        tree(442,64,1);
        mob(-x,62,7,.73,false,54)
      },
      ground(){
        stream(55);
        local(x,216+87*sin(PI*p),1,()=>{disc(-148,-206,228,178,ivory);cart(-148,0,1,t);horse(283,0,1,t,wood,false)},.19*sin(PI*p));
        spray(x,221,1.87);
        repeat(5,i=>disc(x-297-i*127*q(),249+31*sin(t*4+i),42,27,rock));
        stream(279,23)
      }
    };
  }}
};
