export const batch07 = {
  atlantic_reefing: {kind:"beach",draw({local,disc,shape,ink,ivory,sin,repeat,beam,hull,t,x,q,fleet,stream}){
    return {
      middle(){
        fleet('warship',x,34,.75,1,.29*sin(3*t))
      },
      ground(){
        stream(48,48);
        local(x*.46,164+69*sin(t*4),1,()=>{hull(0,0,1.54);beam(0,-44,0,-488,23);beam(-259,-414,254,-414,15);shape([[-241,-402],[235,-402],[184,-107-241*q()],[-198,-107-241*q()]],ivory);repeat(7,i=>beam(-247+i*26,-393,-424+i*49,-89,4,ink));disc(-209,-378+253*q(2.1,3.3),79,32,ivory)},.21*sin(t*3));
        stream(249,61)
      }
    };
  }},
  gunport_recoil: {kind:"harbor",draw({curve,local,disc,box,ink,wood,brass,sin,PI,rock,repeat,beam,x,q,fleet,stream,boom}){
    return {
      middle(){
        fleet('warship',-x+159,61,.91,-1)
      },
      ground(){
        box(-1224,-193,2448,431,wood);
        repeat(7,i=>beam(-964,i*58-172,964,i*58-172,5,brass));
        repeat(4,i=>{let a=i*398-631,b=.66+i*.66;box(a-121,-108,226,218,ink);local(a,16,1,()=>{let r=79-42*sin(PI*q(b,b+1));disc(0,0,r,r,rock);disc(0,0,r*.68,r*.68,ink)});box(a-139,-123-104*q(b-.6,b),268,228-136*q(b-.6,b),wood);curve([a-163,119],[a,258-126*sin(PI*q(b,b+1))],[a+166,119],11,brass);boom(a,12,b,.77)});
        stream(233)
      }
    };
  }},
  square_bonfire: {kind:"street",draw({local,box,brass,red,ivory,fx,sin,PI,repeat,beam,t,q,mob,flame}){
    return {
      middle(){
        mob(-129,49,18,.81,false,41);
        fx.ash(t,brass)
      },
      ground(){
        repeat(8,i=>beam(-239+i*61,239,157-i*51,81,39));
        flame(0,183,1.92);
        repeat(5,i=>local(-574+527*q(i*.76,i*.76+1.14),91-285*sin(PI*q(i*.76,i*.76+1.14)),1,()=>{box(-58,-41,116,82,red);box(-43,-26,82,51,ivory)},t*6+i));
        repeat(14,i=>local(86+184*sin(i+t*3),81-(i*127+t*158)%771,1,()=>box(-23,-31,46,62,ivory),i+t*4))
      }
    };
  }},
  dome_keystone: {kind:"street",draw({curve,disc,box,wheel,brass,red,ivory,repeat,beam,t,x,q,mob,birds}){
    return {
      middle(){
        birds(x,-357);
        mob(-318,62,8,.68,false,71)
      },
      ground(){
        disc(0,177,373,396,red);
        repeat(7,i=>curve([0,-219],[-613+i*203,-69],[-354+i*118,195],13,ivory));
        box(-419,148,838,161,ivory);
        repeat(2,i=>{let a=i?483:-483;beam(a,256,a,-341,23);repeat(6,j=>beam(a-142,j*94-264,a+142,j*94-264,14))});
        const a=472-472*q(1.7,3.8),b=121-411*q(0,2)+62*q(4,5);
        beam(487,-419,a,-419,21);
        beam(a,-421,a,b,6);
        box(a-57,b-58,114,68,brass);
        wheel(483,-415,53,t*3)
      }
    };
  }},
  drydock_launch: {kind:"harbor",draw({local,box,flag,ink,red,sin,PI,repeat,beam,hull,t,q,fleet,mob,stream,spray}){
    return {
      middle(){
        mob(-494,48,16,.69,false,68);
        flag(281,42,t,red)
      },
      ground(){
        beam(-961,-176,51,267,39);
        const a=q(.65,3);
        local(-692+819*a,-114+304*a,1.32,()=>{hull(0,0,1.12);repeat(6,i=>box(i*93-249,-74,44,37,ink))},.36*(1-a));
        fleet('sailboat',549+184*q(2,4),197-229*sin(PI*q(2.3,4)),.61,1,.67*sin(PI*q(2.3,4)));
        spray(343,174,2.43,1.68);
        stream(244,24)
      }
    };
  }},
  mirror_signal: {kind:"beach",draw({glow,disc,ivory,sin,PI,repeat,column,t,q,fleet,stream}){
    return {
      middle(){
        repeat(3,i=>{let a=i*542-541;column(a,64,.76);disc(a,-278,54,54,ivory);glow(a,-278,291,ivory,.87*sin(PI*q(i,i+2)))})
      },
      ground(){
        stream(53);
        repeat(4,i=>fleet('sailboat',i*436-676+215*sin(t*.92+i),161+i*28,.79,i+1>t?1:-1));
        stream(278)
      }
    };
  }},
  bell_cast: {kind:"grass",draw({line,glow,local,disc,box,shape,ink,wood,brass,village,fx,rock,beam,t,q}){
    return {
      middle(){
        village(-845,53,1.2);
        fx.smoke(-532,-187,t,2)
      },
      ground(){
        local(-482,-133,1,()=>{box(-137,-147,274,244,rock);disc(0,-141,137,39,'#ff8b21')},1.13*q());
        beam(-293,-149,188,16,44,ink);
        line([[-291,-172],[-291+483*q(),-172+164*q()]],22,'#ffb135');
        shape([[27,231],[91,22],[277,22],[347,231]],wood);
        box(-19,218,402,44,brass);
        if(t>1.9)fx.spark(208,127,t%1,1.62);
        glow(214,54,321,brass,.47*q())
      }
    };
  }},
  canal_lock: {kind:"street",draw({box,flag,wood,blue,rock,repeat,hull,crate,t,q,mob,stream}){
    return {
      middle(){
        mob(-624,63,12,.74,false,96);
        flag(557,53,t,blue)
      },
      ground(){
        const a=254-162*q(1.5,4.7);
        repeat(2,i=>box(i?534:-946,65,413,412,rock));
        box(-519,66,979*q(0,2),294,wood);
        stream(a);
        hull(12,a,1.26);
        repeat(4,i=>crate(i*149-212,a-78));
        stream(a+46)
      }
    };
  }},
  fountain_start: {kind:"grass",draw({disc,temple,rock,water,repeat,column,x,mob,birds,spray}){
    return {
      middle(){
        temple(0,57,1.42);
        birds(x,-298)
      },
      ground(){
        column(0,216,1);
        repeat(3,i=>{disc(0,197-i*188,349-i*101,58-i*12,rock);disc(0,182-i*188,329-i*101,44-i*12,water);spray(i===2?164:0,166-i*188,.4+i*1.06,1.1)});
        mob(-21,269,10,1,false,114,1,'scatter')
      }
    };
  }},
  reef_sounding: {kind:"beach",draw({local,disc,wheel,red,sin,PI,rock,repeat,beam,hull,p,t,x,q,fleet,birds,stream,spray}){
    return {
      middle(){
        fleet('sailboat',x,51,.79);
        birds(-x,-198)
      },
      ground(){
        stream(52);
        repeat(10,i=>{let a=i*126-571-x;beam(a,303,a,179+69*sin(i),21,red);beam(a,246,a+62,151,14,red)});
        local(x,132-123*q(2,4),1,()=>{hull(0,0);wheel(-121,-147,89,t+q()*6);beam(205,-91,256,144-211*q(),5);disc(256,144-211*q(),26,34,rock)},-.39*sin(PI*p));
        spray(x+247,201,1.74);
        stream(282)
      }
    };
  }}
};
