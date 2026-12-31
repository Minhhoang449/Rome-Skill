export const batch01 = {
  desert_axle: {kind:"desert",draw({local,disc,box,wood,brass,red,fx,sin,PI,pyramid,t,x,q,fleet}){
    return {
      middle(){
        pyramid(319,63,1);
        fleet('chariot',x-441,58,.74,1,-.16*q(2,3),red)
      },
      ground(){
        fleet('chariot',x,211-69*q(1,4),1.36);
        fx.dust(x-163,180,t,1.4);
        const a=q(1.8,3.7);
        local(x-98-455*a,108-375*sin(a*PI)+141*a,1,()=>{box(-42,-12,84,24,brass);disc(-42,0,17,23,wood)},a*14)
      }
    };
  }},
  caravan_whiteout: {kind:"desert",draw({ell,local,disc,box,ink,wood,brass,red,fx,sin,repeat,beam,pyramid,t,x}){
    return {
      middle(){
        pyramid(-318,61,1);
        fx.dust(x+400,60,t,3)
      },
      ground(){
        repeat(5,i=>local(x+440-i*355,194+i*18,.8+i*.08,()=>{repeat(4,j=>beam(j%2?77:-77,-116,(j%2?77:-77)+42*sin(t*5+j*2),0,15));disc(0,-135,114,56,wood);disc(-17,-178,61,65,wood);beam(86,-118,123,-279,44);disc(148,-280,52,24,wood);ell(137,-288,6,6,ink);box(-82,-207,128,87,red);beam(118,-228,133+25*sin(t*5),-177,5);disc(133+25*sin(t*5),-175,15,16,brass)}));
        repeat(9,i=>fx.dust(1400-440*t+i*104,258,t+i,3))
      }
    };
  }},
  nile_ferry_break: {kind:"desert",draw({curve,local,wood,brass,sin,repeat,beam,hull,pyramid,t,x,q,mob,stream,spray,field}){
    return {
      middle(){
        pyramid(257,65,.8);
        field(-940,65,36,.83)
      },
      ground(){
        stream(53,23);
        const a=q(1.8,4.5),b=-268+708*a;
        beam(-681,193,-681,4,29);
        curve([-680,29],[-592,40+142*a],[b-291-497*a,98+104*a],9,wood);
        local(b,162,1,()=>{hull(0,0,1,brass);mob(0,-70,4,.72,false,0)},.24*sin(t*4)*a);
        spray(b-222,172);
        stream(186,21);
        repeat(5,i=>beam(-890+((x*2+1300+i*393)%1910),289,-735+((x*2+1300+i*393)%1910),257,22))
      }
    };
  }},
  colossus_sled: {kind:"desert",draw({ell,curve,disc,box,shape,ink,wood,brass,red,blue,fx,sin,water,repeat,beam,pyramid,t,x,q,mob}){
    return {
      middle(){
        pyramid(-381,61,1);
        mob(x+132,55,9,.64)
      },
      ground(){
        const a=x*.48-284;
        ell(a+411,185,61+182*q(),41,water);
        box(a-205,122,432,58,wood);
        box(a-133,-152,210,266,brass);
        shape([[a-166,-81],[a-92,-319],[a+47,-319],[a+123,-81]],blue);
        disc(a-20,-222,78,102,brass);
        box(a-99,-302,157,31,red);
        beam(a-51,-229,a+22,-229,10,ink);
        box(a+47,-21,119,140,brass);
        repeat(2,i=>{curve([a+178,145],[a+430,97+44*sin(t*5)],[a+875,92+i*62],10,wood);mob(a+421,175+i*65,6,.88,false,57)});
        fx.dust(a-199,187,t)
      }
    };
  }},
  tomb_threshold: {kind:"desert",draw({box,ink,wood,fx,repeat,beam,pyramid,column,t,x,birds,flame}){
    return {
      middle(){
        pyramid(0,62,1.5);
        birds(x,-337,4)
      },
      ground(){
        box(-320,-379,640,560,wood);
        box(-182,-312,364,493,ink);
        repeat(6,i=>{const a=(i%2?1:-1)*(228+157*Math.floor(i/2));column(a,201,1);beam(a,61,a,-105,16);if(t<i*.58+.7)flame(a,-103,.73);else fx.smoke(a,-101,t,1.45)});
        fx.smoke(-34,127,t,2)
      }
    };
  }},
  locust_canopy: {kind:"rice",draw({ell,hsh,local,disc,ink,brass,sin,repeat,beam,pyramid,t,x,field}){
    return {
      middle(){
        pyramid(441,63,.68);
        field(-829,61,33,1.15)
      },
      ground(){
        ell(x*2,174,697,145,'#20193177');
        repeat(63,i=>local(x*2+1545*hsh(i)-801,215-516*hsh(i+93)+46*sin(t*7+i),.3+hsh(i+28),()=>{disc(0,0,29,8,ink);beam(7,-2,-29,-24*sin(i+t*32),5,brass);beam(0,0,-24,24,3,ink)}))
      },
      foreground(){
        field(-908,487,28,1.4)
      }
    };
  }},
  obelisk_rise: {kind:"desert",draw({curve,local,box,shape,wood,brass,ivory,fx,sin,cos,repeat,pyramid,t,q,mob}){
    return {
      middle(){
        pyramid(-440,62,.87);
        mob(213,55,9,.64)
      },
      ground(){
        const a=1.26*(1-q(.4,4.6));
        local(-95,228,1,()=>{shape([[-68,0],[-41,-588],[0,-676],[41,-588],[68,0]],brass);shape([[-41,-588],[0,-676],[41,-588]],ivory);repeat(6,i=>box(-25,-549+78*i,50,21,wood))},-a);
        curve([-95-550*sin(a),228-550*cos(a)],[217,-76+201*q(3.5,5)],[714,134],9,wood);
        mob(394,250,7,1,false,61);
        fx.dust(-90,232,t,1.7)
      }
    };
  }},
  reed_hunt: {kind:"desert",draw({local,brass,sin,repeat,beam,hull,t,x,q,mob,birds,stream,spray,field}){
    return {
      middle(){
        field(-964,68,43,1.8);
        birds(x-61,24-366*q(1,4),12,1)
      },
      ground(){
        stream();
        local(x,207,1,()=>{hull(0,0,1,brass);mob(-88,-68,3,.8,false,0);beam(-115,-181,61+67*sin(t*5),48,16)});
        stream(228);
        repeat(2,i=>field(-348+497*i+(i?1:-1)*208*q(),317,6,1.47));
        spray(x+233,221)
      }
    };
  }},
  canal_shaduf: {kind:"desert",draw({line,local,disc,sin,cos,rock,repeat,beam,jar,pyramid,t,stream,field}){
    return {
      middle(){
        pyramid(-352,65,.76);
        field(78,65,18)
      },
      ground(){
        stream(163);
        repeat(3,i=>{const a=i*539-545,b=.71*sin(t*2+i),dx=227*cos(b),dy=227*sin(b);beam(a,210,a,-128,23);beam(a-dx,-128-dy,a+dx,-128+dy,17);disc(a-dx,-128-dy,42,37,rock);beam(a+dx,-128+dy,a+dx,53+dy,5);local(a+dx,87+dy,.75,()=>jar(0,0),b+1);jar(a+116,249,1.08);if(b<-.3)line([[a+dx,-31+dy],[a+116,153]],16,'#b9e6f4')})
      }
    };
  }},
  barque_procession: {kind:"desert",draw({ell,hsh,local,disc,box,brass,red,blue,sin,repeat,beam,hull,pyramid,column,t,x,mob,stream}){
    return {
      middle(){
        pyramid(0,62,1);
        repeat(2,i=>column(i?543:-543,68,1.2));
        mob(x*.35,61,14,.54)
      },
      ground(){
        stream();
        local(x*.74,206,1.2,()=>{hull(0,0,1,brass);box(-122,-229,244,163,blue);box(-143,-255,286,31,brass);disc(0,-148,57,58,brass);disc(0,-306,58,58,red);repeat(6,i=>beam(i*68-169,-56,i*68-169+91*sin(t*4),38,8))},.046*sin(t*3));
        stream(241);
        repeat(42,i=>ell(1850*hsh(i)-932+x*.4,248+118*hsh(i+5)+19*sin(i+t*4),12,6,'#ff99b7',t+i))
      }
    };
  }}
};
