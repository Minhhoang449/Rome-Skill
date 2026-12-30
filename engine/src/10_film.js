// Starter only. Replace with the episode's own shots, timed to script.txt.
{ const a=0;
  shot(a,{x:-160,y:-250,z:1.5,to:{x:-140,y:-265,z:1.75}},()=>{
    myVillage(); crate(180,165);
    actor(HERO,-160,175,{view:0.5,expr:'worried',armL:'open',armR:'open'});
  },{tr:'cut'});
}
{ const a=DUR*0.2;
shot(a, null, () => {
  MAP.map({
    t0: a, style: 'globe',
    cam: [[a, { at: [-10, 24], zoom: 0.95 }],
          [a + 1.2, { at: [31.1, 29.98], zoom: 2.15, dur: 1.2 }]], // [longitude, latitude]
    highlight: [{ c: 'Egypt', t0: a + 1.2, col: '#ffd23f', label: false }],
    cities: [{ at: 'Cairo', cap: 1, t0: a + 1.2 }],
    traffic: { ships: 3, planes: 0, cars: 0, people: 0 }
  });
  presenter(a + 0.08, DUR * 0.5, { side: 'L', expr: () => 'wow' });
}, { tr: 'cut' });

}
{ const a=DUR*0.5;
  shot(a,(u,p)=>({x:lerp(-200,200,smooth(p)),y:-300,z:1.3}),()=>{
    myVillage({dof:3}); crate(350,165);
    const w=walkTo(HERO,-300,0,a,{speed:120,endView:0.5});
    actor(HERO,w.x,175,{walk:w.walk,view:w.view,expr:'neutral'});
  },{tr:'whip'});
}
{ const a=DUR*0.75;
  shot(a,fr('medium',0,175),()=>{
    myVillage({dof:2+6*smooth(clamp((U-a)/2))}); crate(350,165);
    actor(HERO,0,175,{view:0.3,expr:ex([[a,'neutral'],[a+1,'wow']]),armR:[[a,'down'],[a+1,'point']]});
  },{tr:'push',punch:[[a+1,0.08]],shake:[[a+1.5,0.4,9]]});
}
