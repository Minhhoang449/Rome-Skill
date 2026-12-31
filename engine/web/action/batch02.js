export const batch02 = {
  phalanx_pivot: {kind:"grass",draw({local,disc,brass,red,temple,fx,repeat,beam,t,x,q,mob}){
    return {
      middle(){
        temple(380,50,1);
        mob(-526,63,11,.85,true,93)
      },
      ground(){
        local(-327+358*q(),202,1,()=>{mob(0,0,9,1.23,true,0);repeat(9,i=>{const a=i*121-482;beam(a,-149,a+268*q(),-422+221*q(),7);disc(a,-109,52,55,brass);disc(a,-109,31,33,red)})},-.16+.16*q());
        fx.dust(x,244,t)
      }
    };
  }},
  trireme_ram: {kind:"beach",draw({hsh,local,box,wood,red,sin,PI,repeat,t,x,q,fleet,stream,spray}){
    return {
      middle(){
        fleet('galley',-x,41,.56,-1)
      },
      ground(){
        stream(42);
        const a=q(.2,2.3);
        fleet('galley',-979+768*a,182,.95);
        fleet('galley',508+157*q(2.3,4),171,.91,-1,.24*q(2.3,4),red);
        spray(184,188,2.2,1.34);
        repeat(7,i=>local(170+391*hsh(i)*q(2.1,3.5),105-372*sin(PI*q(2.1,4))*hsh(i+1),1,()=>box(-56,0,112,17,wood),i*t));
        stream(226)
      }
    };
  }},
  trojan_gate_jam: {kind:"wall",draw({ell,local,disc,box,shape,wheel,ink,wood,brass,sin,green,repeat,beam,gate,t,x,q,mob,birds}){
    return {
      middle(){
        gate(278,63,1.18,238);
        birds(x,-369,6)
      },
      ground(){
        const a=-642+653*q(0,2.4)-184*q(2.5,4);
        local(a,206,1,()=>{box(-224,-71,464,47,wood);repeat(2,i=>{beam(i?141:-141,-86,i?105:-105,-251,42);wheel(i?171:-171,-41,55,a*.019)});box(-178,-316,328,149,wood,56);beam(93,-242,157,-433,83);box(103,-473,174,68,wood);disc(193,-452,9,9,ink);shape([[123,-471],[121,-546],[163,-471]],wood);repeat(5,i=>beam(i*53-119,-299,i*53-119,-187,6,brass));beam(199,-62,585,-91,9)},-.075*sin(3*q(2,3)));
        mob(a+442,226,5,.9,false,17);
        repeat(8,i=>ell(a+139+i*14,-329+511*q(2.3+i*.08,4.6),19,8,green,t+i))
      }
    };
  }},
  stadium_torch: {kind:"grass",draw({disc,wood,temple,repeat,beam,column,t,x,mob,flame}){
    return {
      middle(){
        temple(-422,59,1);
        mob(-167,63,19,.78,false,18)
      },
      ground(){
        repeat(5,i=>{let a=i*284-564;column(a,163,.59);disc(a,-97,68,23,wood);if(t>.51+i*.83)flame(a,-106,.58)});
        mob(x*1.66-236,283,4,1.14,false,41);
        beam(x*1.66+119,132,x*1.66+172,-81,13);
        flame(x*1.66+172,-84,.6)
      }
    };
  }},
  marathon_relay: {kind:"mountains",draw({ell,fx,sin,PI,green,gate,p,t,x,q,mob,birds}){
    return {
      middle(){
        gate(547,63,.8,248*q(2,5));
        birds(-x,-258)
      },
      ground(){
        ell(-98,471,1231,331,green);
        mob(-780,251-97*sin(PI*p),1,1.45,false,304);
        fx.dust(x*1.52,251-97*sin(PI*p),t)
      }
    };
  }},
  reef_wreck: {kind:"beach",draw({local,shape,ivory,sin,rock,repeat,beam,jar,hull,t,x,q,fleet,birds,stream,spray}){
    return {
      middle(){
        birds(-x,-211);
        fleet('sailboat',-473,50,.55)
      },
      ground(){
        stream(35,41);
        shape([[-151,272],[84,-99],[293,277]],rock);
        local(-580+583*q(0,2.6),162+43*sin(t*4),1,()=>{hull(0,0,1.31);local(0,-72,1,()=>{beam(0,0,0,-378,17);shape([[0,-346],[217,-64],[0,-64]],ivory)},1.7*q(2.4,4))},.22*sin(t*3));
        spray(102,186,2.43,1.48);
        repeat(4,i=>local(-85-148*i*q(2,5),213+35*sin(t*4+i),1,()=>jar(0,0),t+i));
        stream(226,45)
      }
    };
  }},
  agora_ballots: {kind:"grass",draw({hsh,local,shape,wood,temple,repeat,jar,t,q,mob}){
    return {
      middle(){
        temple(359,61,1.3);
        mob(-493,58,8,.68,false,94)
      },
      ground(){
        mob(-827,218,6,1.2,false,89);
        jar(145,254,3.39);
        repeat(21,i=>local(172+433*hsh(i)*q(i*.15,1+i*.15),-131+374*q(i*.15,1+i*.15),1,()=>shape([[-19,-18],[19,-7],[11,18],[-16,23]],wood),i+t))
      }
    };
  }},
  delphi_fissure: {kind:"mountains",draw({ell,line,curve,local,box,ink,red,ivory,temple,fx,sin,green,rock,repeat,beam,t,x,birds}){
    return {
      middle(){
        temple(0,62,1.17);
        birds(x,-313)
      },
      ground(){
        repeat(4,i=>box(-445-i*58,69+i*47,890+116*i,47,rock));
        line([[-113,68],[28,114],[-71,173],[110,265]],27,ink);
        repeat(3,i=>fx.plume(i*62-86,195,t+i,2.43,ivory));
        local(-353,231,1,()=>{beam(0,0,62,-368,14);repeat(9,i=>ell(i*6,-47-i*36,57,19,green,i%2?.6:-.6));curve([24,-217],[165,-155+61*sin(t*4)],[244,-202],17,red)},.14*sin(t*6))
      }
    };
  }},
  harbor_amphora: {kind:"harbor",draw({curve,local,box,ink,wood,repeat,beam,jar,x,q,fleet,spray}){
    return {
      middle(){
        fleet('galley',-x,27,.67)
      },
      ground(){
        box(-1053,224,1523,209,wood);
        beam(-592,225,-592,-346,41);
        beam(-592,-341,-25,-341,24);
        curve([-58,-331],[-57,-98],[-133-195*q(),-51],11,ink);
        repeat(5,i=>{let a=q(.55+i*.36,3+i*.36);local(-401+128*i+673*a,-51+209*q(.36+i*.17,1.4+i*.17)+170*q(3-i*.19,4-i*.19),1.22,()=>jar(0,49),a*13)});
        spray(544,307,2.35)
      }
    };
  }},
  olive_press: {kind:"grass",draw({line,local,disc,box,wood,brass,sin,green,rock,repeat,beam,jar,tree,t,x,q,mob}){
    return {
      middle(){
        tree(-554,51,1.3);
        tree(519,57,1);
        mob(x,55,5,.66)
      },
      ground(){
        box(-243,93,486,127,rock);
        repeat(16,i=>disc(i*25-190,64+20*sin(i),19,22,green));
        beam(-471,201,-471,-251,41);
        local(-471,-184,1,()=>{beam(0,0,989,0,42);box(308,15,303,114,wood);beam(944,0,944+39*sin(t*4),121,12);disc(944+39*sin(t*4),151,89,61,rock)},-.24+.42*q(0,4));
        line([[203,97],[331,122],[327,122+143*q(2,4)]],15,brass);
        jar(331,282,1.1)
      }
    };
  }}
};
