export const batch15 = {
  fault_market: {kind:"street",draw({local,box,ink,wood,red,ivory,fx,sin,min,repeat,beam,jar,cart,t,x,q,mob}){
    return {
      middle(){
        mob(-221,49,12,.66,false,176,1,'scatter');
        fx.dust(x,46,t,1.6)
      },
      ground(){
        repeat(2,i=>local(i?427:-427,211,1,()=>{repeat(2,j=>beam(j?169:-169,0,j?169:-169,-344,18));box(-204,-104,408,89,wood);repeat(6,j=>box(j*74-222,-359,74,101,j%2?red:ivory));repeat(3,j=>jar(j*99-94,-112,.86))},(i?1:-1)*.44*q(1,3)));
        local(-94,222,1,()=>cart(0,0,.83,min(2,t)),.41*q(1.8,3));
        repeat(7,i=>{let a=71*sin(i*4);if(t>.34*i)beam(a,62+i*61,71*sin((i+1)*4),123+i*61,(12+i*18)*q(.34*i,.34*i+1),ink)});
        if(t>2)fx.dust(-59,236,t,1.51)
      }
    };
  }},
  tsunami_drawback: {kind:"beach",draw({ell,t,sin,curve,rr,local,shape,ivory,blue,repeat,beam,x,q,fleet,birds,stream,spray}){
    return {
      middle(){
        birds(x,-278);
        fleet('sailboat',-x,46,.73,1,.63*q(0,2))
      },
      ground(){
        const a=q(1.71,4.25);
        stream(36,14);
        rr(-1521,217-145*q(0,1.7),3042,671,0,'#cca477');
        fleet('sailboat',-276,218-157*a,1.11,1,-.71*q(.21,1.8)+1.23*a);
        repeat(8,i=>beam(i*163-332,297,i*163-332,143,21));
        beam(-476,149,871,149,27);
        local(1669-2607*a,193,1,()=>{shape([[-611,146],[-342,-214],[-471,-367],[-723,-372],[-563,-483],[-337,-496],[3,-412],[714,-324],[2771,-231],[2771,279],[-491,279]],blue);curve([1731,-268],[-597,-526],[-693,-363],39,ivory);repeat(6,j=>curve([1681,-173+j*72],[134,-248+j*74],[-284,-264+j*69],11,'#5eacb9'));
          repeat(19,j=>ell(-659+65*j,-391-84*sin(j*.26)+25*sin(t*7+j),76,38,'#d5f6f6cd'));
          spray(-433,-209,2.81)});
        spray(214,231,3.16,1.82)
      }
    };
  }},
  tornado_roof: {kind:"grass",draw({ell,local,box,shape,wood,red,village,fx,sin,repeat,beam,t,x,q}){
    return {
      middle(){
        village(-783,58,.71);
        repeat(7,i=>fx.smoke(x+i*127-373,-262,t+i,2))
      },
      ground(){
        box(-621,-34,381,259,wood);
        repeat(9,i=>local(i*173-631,271,1,()=>beam(0,0,0,-149,14),1.53*q(.3+i*.41,1+i*.41)));
        repeat(19,i=>ell(x+74*sin(t*6+.39*i),222-37*i,58+i*17,56,'#474053ca'));
        local(-427+934*q(),-29-247*q(1,4),1,()=>shape([[-228,0],[0,-132],[228,0]],red),q(.7,4.34)*13);
        fx.dust(x,289,t,2)
      }
    };
  }},
  wildfire_crown: {kind:"grass",draw({disc,wood,brass,fx,sin,abs,repeat,beam,tree,t,x,stream,spray,flame}){
    return {
      middle(){
        repeat(8,i=>{tree(i*231-803,56,.87);if(t>i*.53)flame(i*231-803,-67,1.31)});
        fx.ash(t,brass)
      },
      ground(){
        stream(176);
        repeat(5,i=>{let a=x*2.17+i*321-677,b=189-121*abs(sin(t*4+i));repeat(4,j=>beam(a+(j%2?66:-66),b-87,a+(j%2?66:-66)+43*sin(t*11+j),b,11,wood));disc(a,b-113,91,43,wood);beam(a+57,b-102,a+94,b-191,29);disc(a+107,b-197,36,21,wood);beam(a+94,b-208,a+51,b-277,7);beam(a+88,b-228,a+117,b-262,6)});
        spray(169,198,2.37);
        stream(231)
      }
    };
  }},
  pyroclastic_front: {kind:"mountains",draw({ell,hsh,disc,shape,wood,ivory,fx,rock,repeat,tree,t,q,flame}){
    return {
      middle(){
        shape([[-617,59],[-183,-294],[41,-299],[652,63]],wood);
        flame(-79,-283,1.2);
        repeat(4,i=>fx.smoke(i*81-171,-211,t,2.71))
      },
      ground(){
        repeat(12,i=>tree(i*155-856,207,.63));
        repeat(21,i=>{let a=q(.5,4.8);const b=-87+1701*a*(hsh(i)-.5),y=-241+a*(367+178*hsh(i+24));
          ell(b,y,53+196*a,51+146*a,i%2?'#827674dd':'#534955df');
          ell(b-23,y-81*a,42+118*a,33+81*a,'#ad998f84');
          if(i%5===0)fx.plume(b,y+66,t+i,1.38,rock)});
        fx.ash(t*2,ivory)
      }
    };
  }},
  empty_granary: {kind:"desert",draw({ell,local,disc,ink,wood,brass,sin,repeat,beam,gate,t,x,q,birds}){
    return {
      middle(){
        gate(21,59,1.11,336*q());
        birds(-x,-317,4)
      },
      ground(){
        repeat(9,i=>local(-683+i*65,279,1,()=>{beam(0,0,17,-306,7,wood);disc(21,-294,16,67,brass)},1.19*q(i*.27,1.91+i*.27)));
        repeat(4,i=>{disc(67+i*184,215,81,41,wood);disc(67+i*184,196,82,21,ink)});
        repeat(7,i=>ell(1+642*q(i*.28,i*.28+2.4),91+174*q(i*.28,i*.28+2.4)+19*sin(i+t*7),12,6,brass,i+t))
      }
    };
  }},
  hail_orchard: {kind:"grass",draw({hsh,disc,red,ivory,village,sin,PI,repeat,tree,t,x,q,birds}){
    return {
      middle(){
        village(-823,54,1.06);
        birds(x,-302)
      },
      ground(){
        repeat(3,i=>{let a=i*489-513;tree(a,239,1.29);repeat(8,j=>disc(a+131*sin(j),-68+67*sin(i+j)+269*q(.21*j+.36*i,1.29+.31*j+i*.4),21,22,red))});
        repeat(47,i=>{let a=hsh(i)*1921-936,b=(t+i*.318)%1.6;disc(a+59*b,b<1?851*b-631:218-151*sin(PI*(b-1)/.6),14,14,ivory)})
      }
    };
  }},
  avalanche_pass: {kind:"mountains",draw({ell,fx,line,hsh,disc,box,shape,ink,wood,ivory,horse,sin,repeat,beam,crate,t,x,q,mob,birds}){
    return {
      middle(){
        shape([[-1251,69],[-983,-486],[476,74]],ivory);
        line([[-941,-393],[-819,-217],[-719,-239],[-639,-63]],9,ink);
        birds(x,-273)
      },
      ground(){
        box(-1248,66,2496,644,'#dce8ee');
        repeat(16,i=>{let a=q(.31,4.87);const b=-1182+1392*a+497*hsh(i),y=-293+492*a+139*sin(i+t);
          ell(b,y,163,131,'#bddaea');
          ell(b+27,y-42,133,111,'#f4ffff');
          if(i%4===0)fx.plume(b+57,y+65,t+i,1.93,'#e4f6ff',1)});
        repeat(2,i=>{let a=x*1.61+183+i*481,b=138+i*121;beam(a-173,b,a+189,b,19);crate(a,b);mob(a+117,b,1,.89,false,0);horse(a+309,b,.73,t,wood,false);beam(a+85,b-34,a+299,b-79,9)})
      }
    };
  }},
  mudslide_terraces: {kind:"rice",draw({ell,local,box,wood,fx,sin,PI,green,repeat,beam,t,q,stream,spray,field}){
    return {
      middle(){
        repeat(4,i=>{box(-984,-238+i*81,976+i*173,81,green);field(-836,-232+i*81,14,.43)});
        fx.plume(-617,-138,t,1.23,wood)
      },
      ground(){
        stream(162);
        repeat(11,i=>{let a=q(.1+i*.17,2.86+i*.19);ell(-661+1099*a,-239+484*a+77*sin(i),339,97,i%2?wood:'#714131',.45)});
        local(316,176-219*sin(PI*q(2.51,4.7)),1,()=>{box(-342,0,684,38,wood);beam(-324,-104,334,-104,16);repeat(7,i=>beam(i*106-321,0,i*106-321,-104,8))},1.84*q(2.49,4.41));
        spray(219,222,2.58)
      }
    };
  }},
  sinkhole_well: {kind:"grass",draw({ell,local,disc,box,shape,wheel,ink,wood,red,sin,PI,green,rock,repeat,beam,jar,tree,t,q,mob,spray}){
    return {
      middle(){
        tree(-591,61,1.08);
        mob(13,44,9,.71,false,114,1,'scatter')
      },
      ground(){
        const a=q(1,4.2);
        disc(0,183,137+441*a,74+139*a,ink);
        local(0,181+641*a*a,1,()=>{box(-196,-152,392,166,rock);disc(0,-153,208,49,ink);repeat(2,i=>beam(i?151:-151,-126,i?151:-151,-389,21));shape([[-271,-357],[0,-486],[271,-357]],red);wheel(0,-316,44,t*4)},a*.56);
        ell(0,397,779,137,green);
        local(561*q(1.71,4.31),12-328*sin(PI*q(1.71,4.31))+236*q(2,4),1,()=>jar(0,0,1,wood),t*4);
        spray(71,112,2.46)
      }
    };
  }}
};
