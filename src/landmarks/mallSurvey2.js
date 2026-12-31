// gardens7/-2_0 b, height2020; © OpenStreetMap contributors. Six independent
// unnamed src=4 estimates, no survey.a OSM match, check flag, survey.t trunk,
// existing registration or polygon overlap. Keep all vertices including 310's
// notches. Roof breaks, finishes and openings are inferences, not photo IDs.
const rings = [
  [[-15686,4544],[-15670,4486],[-15728,4470],[-15744,4528]],
  [[-16611,5054],[-16625,5054],[-16629,5059],[-16629,5063],[-16634,5068],[-16639,5068],[-16639,5072],[-16634,5077],[-16639,5081],[-16639,5086],[-16629,5095],[-16602,5095],[-16597,5100],[-16597,5091],[-16593,5086],[-16597,5081],[-16593,5077],[-16597,5072],[-16597,5059],[-16607,5059]],
  [[-18149,3714],[-18116,3713],[-18116,3644],[-18150,3644]],
  [[-20269,1024],[-20203,1059],[-20182,1019],[-20248,984]],
  [[-17340,183],[-17339,133],[-17404,131],[-17404,181]],
  [[-18116,55],[-18116,2],[-18296,1],[-18297,52]]
].map(r=>r.map(([x,z])=>[x/10,-z/10]))
export const bounds = rings.map(r=>r.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
export const views = {}
export const modeled = [226,310,353,390,425,499].map((id,i)=>{
  const key=`xs2b${id}`, p=bounds[i]
  const center=k=>p.reduce((s,q)=>s+q[k],0)/p.length
  views[key]=[`西单街巷 · ${id}`,'西城区','西单',center(0),center(1),[43,36,42,48,44,68][i],[345,326,39,308,12,351][i],46,2.3]
  return [key,[`gardens7/-2_0/${id}`]]
})

const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function draw(shop){
  const wall=(p,z,h,c)=>shop.wall('plain',p,z,h,c,'building')
  const roof=(p,c)=>shop.face('plain',p,c,'roof')
  const at=(p,h)=>[...p,h]
  function trim(p,i,l,r,z,h,c){
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],s=.035/Math.hypot(dx,dy)
    const q=t=>[a[0]+dx*t+dy*s,a[1]+dy*t-dx*s,z]
    shop.band('plain',q(l),q(r),h,c,'building')
  }
  {
    // 226: rotated square, >=2.29 m clear of neighbors. Survey green 94;
    // south brighter both seasons (winter SW 192 vs 94 mid-west).
    const p=rings[0],peak=at(mix(p[0],p[2],.5),4.6)
    wall(p,0,.42,0x736c61)
    wall(p,.42,2.96,0xb3a99a)
    wall(p,3.38,.19,0x67584a)
    const e=p.map(q=>at(q,3.57))
    for(let i=0;i<4;i++)roof([e[i],e[(i+1)%4],peak],[0x737873,0x656965,0x73716a,0xa59e91][i])
    trim(p,3,.14,.36,0,2.54,0x62493c)
    trim(p,3,.47,.86,.94,1.53,0x405357)
    trim(p,0,.23,.72,1.95,.58,0x5d6866)
  }
  {
    // 310: summer uniform grey, winter dark throughout. Low central cap
    // inside the continuous serrated ledge, 2.26 m gap to iw0311.
    const p=rings[1]
    wall(p,0,3.9,0xaaa295)
    wall(p,3.9,.17,0x736e65)
    shop.horizontal('plain',p,4.07,0x85847e,'roof')
    const cap=[[-1662.6,-509.05],[-1660.2,-509.05],[-1660.2,-506.5],[-1662.6,-506.5]]
    shop.wall('plain',cap,4.07,.53,0x686763,'roof')
    shop.horizontal('plain',cap,4.6,0x999692,'roof')
    trim(p,10,.22,.78,0,2.73,0x564f49)
    trim(p,10,.12,.88,2.86,.34,0x434b49)
    trim(p,0,.19,.81,2.32,.75,0x505856)
  }
  {
    // 353: 0.31 m to 354, blind north. East strip darker in summer,
    // winter uniformly shaded. Narrow single fall towards east.
    const p=rings[2], [a,b,c,d]=p.map(q=>at(q,3.91)), A=at(p[0],4.6),D=at(p[3],4.6)
    wall(p,0,3.91,0xb2aa9d)
    roof([A,b,c],0x858681)
    roof([A,c,D],0x858681)
    roof([a,b,A],0x958976)
    roof([c,d,D],0x958976)
    roof([d,a,A,D],0x998e7e)
    trim(p,0,.18,.68,0,2.66,0x60564c)
    for(const t of [.12,.43,.68])trim(p,3,t,t+.18,1.26,1.31,0x48595c)
  }
  {
    // 390: paths 921899095/108 at 1.83/2.72 m from ring, half-width
    // 1.05 m each. Keep diagonal. Light summer, winter brighter SE.
    const p=rings[3],a=mix(p[0],p[3],.34),b=mix(p[1],p[2],.34)
    wall(p,0,.62,0x797870)
    wall(p,.62,3.54,0xc0bcae)
    shop.horizontal('plain',[a,b,p[2],p[3]],4.16,0x989992,'roof')
    const lip=[p[0],p[1],b,a]
    shop.wall('plain',lip,4.16,.44,0x898479,'roof')
    shop.horizontal('plain',lip,4.6,0xb7b6ab,'roof')
    trim(p,0,.08,.29,0,2.87,0x454d49)
    trim(p,0,.34,.91,.74,2.13,0x516469)
    trim(p,0,.06,.93,3.08,.35,0x857364)
    trim(p,1,.19,.74,1.44,1.43,0x526265)
  }
  {
    // 425: between iw0423 and 426 (1.02/1.13 m); planting intersects
    // 8.9%, not a trunk. Green summer, winter NW lighter. Offset ridge.
    const p=rings[4], [a,b,c,d]=p.map(q=>at(q,3.48))
    const east=at(mix(p[0],p[1],.61),4.6),west=at(mix(p[3],p[2],.61),4.6)
    wall(p,0,3.28,0xaa9884)
    wall(p,3.28,.2,0x67584b)
    roof([a,east,west,d],0x74746d)
    roof([east,b,c,west],0x898983)
    roof([a,b,east],0x978573)
    roof([c,d,west],0x978573)
    trim(p,3,.39,.58,0,2.47,0x694535)
    for(const t of [.08,.66])trim(p,3,t,t+.25,.85,1.61,0x4c5652)
    trim(p,1,.27,.64,2.14,.57,0x60635f)
  }
  {
    // 499: north tile margin, retain full 18 m run; 0.95 m to iw0498.
    // Survey green 94; summer NE light not repeated in winter. Short hips.
    const p=rings[5],[a,b,c,d]=p.map(q=>at(q,3.55))
    const w=mix(p[3],p[2],.5),e=mix(p[0],p[1],.5)
    const L=at(mix(w,e,.13),4.6),R=at(mix(w,e,.87),4.6)
    wall(p,0,.51,0x71695e)
    wall(p,.51,2.81,0xb7aa98)
    wall(p,3.32,.23,0x605347)
    roof([a,b,R],0x6c6c66)
    roof([b,c,L,R],0x80817c)
    roof([c,d,L],0x777771)
    roof([d,a,R,L],0x898882)
    for(const t of [.045,.198,.51,.666,.822]){
      trim(p,3,t,t+.12,.88,1.68,0x495756)
      trim(p,3,t+.056,t+.064,2.56,.13,0x695746)
    }
    trim(p,3,.355,.462,0,2.68,0x674f40)
    trim(p,2,.22,.66,1.59,1.04,0x586264)
  }
}
