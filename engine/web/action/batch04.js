export const batch04 = {
  fjord_crosswind: {kind:"mountains",draw({curve,local,disc,box,shape,ink,wood,brass,red,ivory,sin,rock,repeat,beam,hull,t,x,q,fleet,birds,stream}){
    return {
      middle(){
        birds(-x,-259);
        fleet('longship',-x-426,44,.53)
      },
      ground(){
        stream(35,43);
        local(x,182+45*sin(t*3),1.12,()=>{hull(0,0,1);beam(0,-45,0,-403,13);repeat(7,i=>{box(i*40-139,-354+201*q(),40,252-201*q(),i%2?red:ivory);disc(i*76-229,-64,29,29,brass)});curve([295,-84],[397,-272],[314,-252],28,wood);shape([[310,-242],[297,-308],[409,-247],[382,-211]],brass);disc(332,-266,6,6,ink)},-.27+.17*sin(t*3));
        shape([[311,325],[586,-76],[721,319]],rock);
        stream(243,37)
      }
    };
  }},
  shore_beaching: {kind:"beach",draw({wheel,village,repeat,t,x,q,fleet,mob,birds,spray}){
    return {
      middle(){
        village(-793,51,.79);
        birds(-x,-286)
      },
      ground(){
        const a=-265+541*q(0,2.5)-498*q(2.6,4.7);
        repeat(5,i=>wheel(a-231+i*111+(i===3?412*q(2,4):0),217,41,t*5));
        fleet('longship',a,116,1,1,.16*q(2,4));
        mob(a+341,246,5,.9,false,36);
        spray(a-271,171,3.24)
      }
    };
  }},
  shield_corridor: {kind:"grass",draw({disc,flag,brass,red,blue,sin,PI,repeat,t,q,mob,fly}){
    return {
      middle(){
        mob(-604,59,10,.68,true,134);
        flag(-581,61,t,red)
      },
      ground(){
        mob(-939,167,8,.85,true,356);
        repeat(2,i=>{const a=(i?1:-1)*(254+186*sin(PI*q(.4,3.8)));mob(a,285,5,1,true,0);repeat(5,j=>{disc(a+j*101-202,202,53,54,i?red:blue);disc(a+j*101-202,202,17,17,brass)})});
        repeat(6,i=>fly('spear',[-963,-341+i*41],[i*77-219,197],74,3.31+i*.1,.9))
      }
    };
  }},
  funeral_drift: {kind:"mountains",draw({disc,red,village,repeat,x,q,fleet,stream,spray,flame}){
    return {
      middle(){
        village(-741,57,.6);
        repeat(3,i=>flame(-666+i*101,42,.38))
      },
      ground(){
        stream();
        fleet('longship',x,158,1);
        repeat(4,i=>flame(x+i*108-161,43,1.14));
        disc(x+189,79+183*q(2,3.2),47,46,red);
        spray(x+192,229,2.93);
        stream(234)
      }
    };
  }},
  aurora_fjord: {kind:"mountains",draw({ell,line,shape,ink,blue,sin,PI,repeat,p,t,x,stream,spray}){
    return {
      middle(){
        repeat(34,i=>{const a=i*54-851;line([[a,-662],[a+52,-391+104*sin(i*.26+t)]],56,'#51ffbd73')})
      },
      ground(){
        stream(42,23,'#244360');
        repeat(28,i=>ell(i*53-732,159+98*sin(i*.32+t),42,9,'#65eac678'));
        const b=241-233*sin(PI*p);
        shape([[x-36,b+243],[x-71,b+29],[x-268,b-112],[x-99,b-117],[x,b-52],[x+157,b-139],[x+243,b-127],[x+75,b+41],[x+62,b+251]],ink);
        spray(x,208,2.7);
        stream(246,29,blue)
      }
    };
  }},
  portage_rollers: {kind:"grass",draw({disc,wheel,wood,sin,PI,repeat,tree,p,t,x,q,fleet,mob}){
    return {
      middle(){
        tree(-469,51,1);
        mob(x,59,7,.61)
      },
      ground(){
        repeat(6,i=>wheel(x+i*126-309,237,53,t*5));
        fleet('longship',x,139,1);
        mob(x-178,331,5,1,false,72);
        disc(x-384+742*q(),108-194*sin(PI*p),44,44,wood)
      }
    };
  }},
  ice_fishing_line: {kind:"snowForest",draw({ell,curve,local,disc,shape,ink,wood,ivory,blue,sin,PI,water,crate,t,x,q,mob,birds,spray}){
    return {
      middle(){
        mob(-506,52,3,.72,false,46);
        birds(x,-233)
      },
      ground(){
        ell(331,180,166,41,ink);
        const a=-669+805*q(1,3);
        crate(a,202);
        curve([a,93],[282,79+177*sin(t*3)],[331,171],8,wood);
        local(336,176-423*sin(PI*q(1.9,4.1)),1,()=>{disc(0,0,116,47,blue);disc(76,-12,8,9,ivory);shape([[-95,0],[-186,-62],[-177,54]],water)},t*3);
        spray(314,166,2)
      }
    };
  }},
  thing_spears: {kind:"grass",draw({disc,red,blue,village,sin,PI,repeat,beam,x,q,mob,birds,flame}){
    return {
      middle(){
        village(-725,52,.79);
        birds(x-273,21-322*q(),13)
      },
      ground(){
        repeat(15,i=>{let a=i*109-756,b=94+204*sin(i*PI/14);mob(a,b,1,1,false,0);beam(a+26,b-64,a+55,b-174-169*q(1+i*.09,2+i*.09),7);disc(a,b-86,43,44,i%2?blue:red)});
        flame(0,129,.78)
      }
    };
  }},
  bog_iron: {kind:"rice",draw({line,box,shape,ink,ivory,fx,rock,tree,t,q,flame}){
    return {
      middle(){
        tree(493,63,1);
        fx.smoke(-193,-208,t,1.55)
      },
      ground(){
        shape([[-543,191],[-393,-286],[-133,-286],[24,191]],rock);
        box(-392,-23,237,212,ink);
        flame(-267,154,.81);
        line([[-282,151],[32,238],[57+482*q(),239]],48,'#ff8619');
        fx.spark(33,198,t%1,1.64);
        fx.plume(28+472*q(),235,t,1.6,ivory)
      }
    };
  }},
  cod_racks: {kind:"beach",draw({local,disc,shape,ink,brass,ivory,sin,repeat,beam,hull,t,x,q,fleet}){
    return {
      middle(){
        fleet('longship',-x,51,.68)
      },
      ground(){
        hull(209,247,1.21);
        repeat(2,i=>beam(i?635:-635,264,i?635:-635,-305,24));
        beam(-683,-294,683,-294,18);
        repeat(12,i=>local(i*102-544,-289+(i===7?415*q(2,3):0),1,()=>{shape([[-35,0],[35,0],[0,53]],brass);disc(0,115,33,89,i%2?ivory:brass);disc(11,169,6,6,ink)},.51*sin(t*6+i)))
      }
    };
  }}
};
