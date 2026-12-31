export const batch14 = {
  zeus_oak: {kind:"mountains",draw({local,disc,shape,ink,fx,sin,green,repeat,beam,t,q,birds,flame}){
    return {
      middle(){
        disc(-422,-284,81,79,ink);
        repeat(8,i=>disc(-501+i*24,-335+24*sin(i),29,29,ink));
        shape([[-524,-234],[-357,-221],[-194,54],[-627,56]],ink);
        beam(-416,-177,-171,-251+154*q(1,2.1),58,ink);
        birds(107+163*q(2,4),-126-286*q(2.1,3.9))
      },
      ground(){
        repeat(2,i=>local(154,216,1,()=>{beam(0,0,69,-247,43);beam(45,-134,132,-211,17);disc(136,-254,113,113,green);disc(61,-314,91,91,green)},(i?1:-1)*1.23*q(2.17,3.84),i?1:-1));
        fx.bolt(157,-51,t-2.1);
        fx.spark(154,-46,t-2.13,1.75);
        if(t>2.24)flame(163,147,.97)
      }
    };
  }},
  titan_boulder: {kind:"mountains",draw({ell,local,disc,ink,brass,fx,repeat,beam,tree,t,q,fly}){
    return {
      middle(){
        repeat(2,i=>local(i?491:-497,61,1,()=>{disc(0,-332,81,96,ink);disc(0,-141,171,174,ink);beam(17,-222,211,-391+216*q(1+i,2+i),81,ink);beam(-81,-194,-249,-74,81,ink);ell(39,-341,24,9,brass)},(i?1:-1)*.26*q(1+i,2.68+i),i?-1:1))
      },
      ground(){
        repeat(8,i=>local(i*178-647,239,1,()=>tree(0,0,.65),i>3?1.44*q(2.9+i*.06,4.7):0));
        fly('stone',[-301,-339],[406,179],245,.74,2.47,3.2);
        fx.dust(371,191,t,2*q(2.91,3.51));
        fx.shockwave(407,184,t-3.2)
      }
    };
  }},
  kraken_anchor: {kind:"beach",draw({curve,disc,ink,sin,cos,PI,rock,repeat,beam,t,q,fleet,stream,spray}){
    return {
      middle(){
        repeat(5,i=>curve([i*351-697,44],[i*357-932,-498+117*sin(t*3+i)],[i*368-644,-257+102*cos(t*4+i)],58,ink))
      },
      ground(){
        stream(51);
        fleet('warship',-168,122,1,1,.46*sin(PI*q(.3,3.16)));
        const a=234-391*q(.37,2.8)+402*q(2.8,3.52);
        repeat(14,i=>disc(141+i*31,97+(a-96)*i/13,18,14,rock));
        beam(548,a-27,548,a+116,18,ink);
        curve([453,a+61],[554,a+161],[649,a+61],23,ink);
        curve([373,301],[833,-262],[528,-151+48*sin(t*3)],64,'#713557');
        spray(526,189,3.07,1.72);
        stream(227,36)
      }
    };
  }},
  medusa_frieze: {kind:"grass",draw({ell,curve,poly,disc,box,ink,brass,ivory,temple,fx,sin,rock,repeat,beam,t,x,q,mob}){
    return {
      middle(){
        temple(113,51,1.38);
        repeat(11,i=>{let a=-726+52*i;curve([-491,52],[a-127,-385],[a,-244+111*sin(i+t*3)],26,ink);disc(a,-244+111*sin(i+t*3),24,15,ink);ell(a+9,-244+111*sin(i+t*3),5,5,brass)})
      },
      ground(){
        disc(-512,-59,131,139,ink);
        repeat(2,i=>ell(-544+i*71,-63,19,9,brass));
        poly([[-471,-68],[x+211,285],[x+319,235]],'#c8ff9a7a');
        repeat(6,i=>{let a=i*161-219,b=q(.62+i*.56,1.37+i*.56);mob(a,241,1,1.24,true,25*(1-b));if(b){box(a-52,246-251*b,102,251*b,rock,24);disc(a,236-245*b,41,44,rock);beam(a-38,229-198*b,a+37,229-198*b,16,rock);beam(a+51,234,a+67,234-273*b,6,rock);fx.plume(a,251,t+i,.72,ivory)}})
      }
    };
  }},
  hydra_regrowth: {kind:"rice",draw({ell,curve,disc,shape,ink,brass,ivory,temple,fx,sin,repeat,t,x,q,birds,stream,spray,field}){
    return {
      middle(){
        temple(-517,51,.81);
        birds(x,-329)
      },
      ground(){
        disc(0,238,371,122,ink);
        repeat(7,i=>{let a=(i-3)*188+68*sin(t*3+i),b=-221+78*sin(i+t*3)+(i===3?392*q(1,2):i===2||i===4?401*(1-q(2,3.91)):0);curve([0,167],[a*1.27,-42],[a,b],54,ink);disc(a,b,71,43,ink);ell(a+22,b-12,14,8,brass);shape([[a+37,b+22],[a+51,b+61],[a+58,b+19]],ivory)});
        fx.smoke(0,61,t,1.71);
        stream(231);
        spray(136,227,2.23);
        field(-716,331,7,1.37);
        field(419,331,6,1.39)
      }
    };
  }},
  thor_serpent: {kind:"mountains",draw({curve,local,disc,box,shape,ink,brass,ivory,blue,fx,sin,green,rock,beam,t,x,q,fleet,birds,stream,spray}){
    return {
      middle(){
        curve([-689,61],[-401,-634],[327,-84+63*sin(t*4)],113,ink);
        birds(-x,-327)
      },
      ground(){
        stream(42);
        fleet('longship',-171,159,.94);
        const b=-86+71*sin(t*4)+226*q(2.13,3.57);
        curve([661,316],[821,-411],[383,b],111,green);
        disc(346,b,127,69,green);
        disc(295,b-23,16,14,brass);
        shape([[242,b+21],[277,b+89],[294,b+21]],ivory);
        local(-548+852*q(0,2.1),-369+229*q(1,2.1)-431*q(2.3,3.56),1,()=>{beam(0,-27,0,171,27);box(-104,-66,208,111,rock);box(-63,-66,129,111,blue)},q(.2,2.1)*13);
        fx.bolt(278,-72,t-2.1);
        spray(318,183,2.27,1.71);
        stream(247,39)
      }
    };
  }},
  ra_sun_boat: {kind:"desert",draw({curve,rgba,glow,rr,disc,ink,brass,repeat,hull,pyramid,column,p,x,q,birds,stream}){
    return {
      middle(){
        pyramid(-381,54,.91);
        repeat(2,i=>column(i?511:-511,58,1.18));
        birds(x,-261)
      },
      ground(){
        stream(83);
        const a=67-397*q(0,4.5);
        glow(x,a,437,brass,.87);
        disc(x,a,149,149,'#ffb533');
        disc(x,a,121,121,'#fff497');
        hull(x,192,1.32,brass);
        repeat(2,i=>curve([x+(i?373:-373),102],[x+(i?521:-521),-114],[x+(i?361:-361),-174],29,brass));
        stream(228);
        rr(-1493,-717,2986,1498,0,rgba(ink,.61*(1-p)))
      }
    };
  }},
  anubis_balance: {kind:"desert",draw({ell,poly,local,disc,box,shape,ink,brass,red,ivory,blue,sin,abs,repeat,beam,pyramid,t,q}){
    return {
      middle(){
        pyramid(401,59,.94);
        repeat(29,i=>ell(i*61-851,-313+137*sin(i),2+2*abs(sin(i+t)),4,ivory))
      },
      ground(){
        shape([[-686,217],[-594,-201],[-611,-463],[-551,-359],[-481,-487],[-471,-306],[-303,-239],[-461,-198],[-309,227]],ink);
        disc(-497,-298,12,9,brass);
        box(52,-297,39,536,brass);
        local(71,-217,1,()=>{beam(-348,0,348,0,18,brass);repeat(2,i=>local(i?319:-319,0,1,()=>{repeat(2,j=>beam(0,0,j?109:-109,252,6,brass));disc(0,251,123,19,brass);if(i)ell(21,166-234*(1-q(0,3)),23,82,ivory,.61);else{disc(-24,174,35,34,red);disc(27,174,35,34,red);poly([[-58,177],[56,177],[0,239]],red)}},.32*q()-.15))},.15-.32*q());
        disc(71,-216,31,31,blue)
      }
    };
  }},
  icarus_wax: {kind:"beach",draw({ell,glow,local,disc,ink,brass,ivory,temple,sin,repeat,t,x,q,birds,stream,spray}){
    return {
      middle(){
        temple(-473,57,.77);
        birds(x,-256)
      },
      ground(){
        stream(82);
        glow(117,-382,321,brass,.83);
        disc(117,-382,92,92,ivory);
        repeat(2,i=>local(-367+447*q(0,3),-46-219*q(0,3),1,()=>repeat(9,j=>ell(43+j*32,-127+j*13,34,149-j*9,ink,.51)),(i?1:-1)*.67*sin(t*5),i?1:-1));
        repeat(17,i=>{let a=q(.64+i*.16,2.92+i*.14);ell(-86+176*sin(t*3+i)*a,-193+461*a,i%2?9:17,i%2?14:56,i%2?brass:ivory,t+i)});
        spray(53,152,3.15,.67)
      }
    };
  }},
  world_tree_bridge: {kind:"mountains",draw({local,box,ink,brass,red,blue,fx,sin,cos,abs,repeat,beam,tree,t,q}){
    return {
      middle(){
        repeat(27,i=>beam(i*61-814,-599,i*61-892,-391+88*sin(i*.38+t),51,'#54dac677'));
        local(0,71,1,()=>tree(0,0,1.39,ink),.05*sin(t*9))
      },
      ground(){
        repeat(3,i=>repeat(15,j=>{let a=j*121-887,b=q(1.51+abs(j-7)*.22,3.19+abs(j-7)*.22);local(a,153+i*44-172*cos(a*.0019)-514*b,1,()=>box(-61,0,122,41,[red,brass,blue][i]),b*(j-7))}));
        fx.bolt(0,69,t-2.1);
        fx.spark(0,14,t-2.21,2)
      }
    };
  }}
};
