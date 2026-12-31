// gardens7/-2_0 height2020, © OpenStreetMap contributors. All five separate
// b rings; survey.a OSM null, none in check. Nearest network centreline
// minus half width (m), in order: 3.04,8.95,5.40,3.09,38.71. No shared edges.
// Full surveyed plans, estimated source heights. Roof relief, colours,
// seams, doors and fenestration inferred, not surveyed facade observations.
const sites = [
  [232,[-15628,4711,-15647,4650,-15707,4669,-15688,4729],52,337],
  [316,[-16545,4569,-16545,4489,-16646,4490,-16647,4569],62,320],
  [384,[-19440,337,-19400,337,-19397,241,-19438,239],58,310],
  [406,[-17451,2550,-17140,2541,-17140,2486,-17451,2495],110,158],
  [427,[-17483,419,-17394,425,-17393,410,-17482,404],48,343]
]
const rings = sites.map(([,r])=>[0,2,4,6].map(i=>[r[i]/10,-r[i+1]/10]))
export const bounds = rings.map(r=>r.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
export const modeled = sites.map(([id])=>[`xs4b${id}`,[`gardens7/-2_0/${id}`]])
export const views = Object.fromEntries(sites.map(([id,,range,az],i)=>{
  const center=[0,1].map(k=>bounds[i].reduce((s,p)=>s+p[k]/4,0))
  return [modeled[i][0],[`西单街巷 · ${id}`,'西城区','西单',...center,range,az,48,3]]
}))
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
function patch(p,u,v,U,V){
  const at=(x,y)=>mix(mix(p[0],p[1],x),mix(p[3],p[2],x),y)
  return [at(u,v),at(U,v),at(U,V),at(u,V)]
}
export function draw(shop){
  function mass(p,z,h,c,top){
    shop.wall('plain',p,z,h,c,z?'roof':'building')
    shop.horizontal('plain',p,z+h,top,'roof')
  }
  function face(p,i,u,v,z,h,c,d=.025){
    const a=p[i],b=p[(i+1)%4],x=b[0]-a[0],y=b[1]-a[1],s=d/Math.hypot(x,y)
    const at=t=>[a[0]+t*x+s*y,a[1]+t*y-s*x,z]
    shop.band('plain',at(u),at(v),h,c,'building')
  }
  {
    // 232: rotated square, 2.25 m clear of 230. Weak winter outline;
    // west end lighter both seasons (midline 174/88 vs east 138/67).
    const p=rings[0]
    mass(p,0,4.22,0xb4a99b,0x898785)
    mass(patch(p,.035,.04,.96,.72),4.22,.38,0x77726e,0x989491)
    mass(patch(p,.035,.74,.96,.96),4.22,.16,0x908c86,0xb4aea5)
    face(p,3,.12,.34,0,2.47,0x54483e)
    face(p,3,.45,.88,1,1.52,0x526268)
    face(p,3,.65,.67,1,1.52,0xd1c5b2,.05)
    face(p,3,.07,.93,2.58,.16,0x897869,.09)
  }
  {
    // 316: survey 67/94/86, 100; green summer field, winter brightens
    // westward. Keep west wall blind at the 1.07 m gap to 314.
    const p=rings[1]
    mass(p,0,3.85,0xc1b9aa,0x445956)
    mass(patch(p,.025,.02,.975,.98),3.85,.19,0x586564,0x607571)
    for(const v of [.14,.28,.42,.56,.7,.84])
      mass(patch(p,.03,v,.97,v+.009),4.04,.16,0x516664,0x80908a)
    face(p,0,.31,.66,0,2.85,0x485453)
    face(p,0,.48,.49,0,2.85,0x959388,.05)
    for(const u of [.1,.39,.68]){
      face(p,3,u,u+.2,1.27,1.42,0x57696a)
      face(p,3,u-.02,u+.22,1.17,.1,0xe1dbcc,.065)
    }
  }
  {
    // 384: 1.45 m east of 385. Survey canopy samples to west, winter
    // nearly flat (64–68 across middle); no basis for extra roof objects.
    const p=rings[2]
    mass(p,0,4.06,0x99968e,0x696967)
    for(let k=0;k<3;k++){
      const inset=.045+k*.145
      mass(patch(p,inset,.02,1-inset,.98),4.06+k*.18,.18,0x666463,0x817f7b)
    }
    face(p,0,.27,.72,0,2.62,0x534f49)
    face(p,0,.23,.76,2.7,.18,0xbbb4a4,.08)
    for(const u of [.14,.39,.64])face(p,1,u,u+.17,2.28,.74,0x485557)
  }
  {
    // 406: 2.60 m north of 331 (OSM 521039242), separate long bar.
    // Summer middle L143–167, north 53–89; winter north still darker.
    const p=rings[3]
    mass(p,0,4.83,0xaba89e,0x586263)
    mass(patch(p,.006,.04,.994,.73),4.83,.4,0x83837c,0xaaa9a1)
    mass(patch(p,.012,.43,.988,.56),5.23,.27,0x8d908c,0xbfbdb3)
    for(let j=0;j<8;j++){
      const u=j/8
      face(p,2,u+.013,u+.112,j===1||j===6?0:1.04,j===1||j===6?3.24:2.2,0x455457)
      face(p,2,u+.058,u+.062,1.04,2.2,0xa09f96,.05)
      face(p,2,u+.003,u+.01,.15,4.45,0xcdc7b7,.07)
    }
    face(p,2,.005,.995,3.43,.21,0x777d79,.11)
    face(p,0,.035,.965,3.5,.61,0x596566)
  }
  {
    // 427: just three pixels deep, summer darkens northward, winter
    // inconclusive. Preserve the narrow independent strip, no widening.
    const p=rings[4]
    mass(p,0,4.39,0x908e83,0x606965)
    mass(p,4.39,.21,0x515f59,0x687971)
    face(p,0,.04,.96,.09,.41,0x68675e)
    for(const u of [.08,.4,.72]){
      face(p,0,u,u+.2,.56,2.34,0x676f68)
      for(let j=0;j<4;j++)face(p,0,u+.016,u+.184,2.28+j*.13,.055,0x384743,.043)
    }
    face(p,0,.02,.98,3.86,.13,0xb0afa3,.055)
  }
}
