// gardens7/-2_0 (© OpenStreetMap contributors). Seven unnamed, single-ring
// faces. Keep uncertain footprints on the base mesh, out of bounds/modeled:
// 47 (4.6 m): blue-grey June field continues south, winter shadow boundary
// crosses the tiny footprint; no distinct 4 x 3 m roof in either season.
// 327 (4.6): bright west end disappears in winter, middle lost in canopy.
// 351 (4.6): diagonal dark line continuing beyond both edges in both seasons,
// not an identifiable rectangular roof. 495 (4.6): north 2 m outside tile,
// rest obscured. 503 (4.6): green throughout both seasons, survey mask 100.
// All five have null survey.a tags. No openings or yard cuts in source rings.
const block = [[-1571.6,-64.6],[-1595.8,-63.3],[-1596.5,-77.4],[-1572.3,-78.7]]
const wing = [[-1775.4,-336.3],[-1775.4,-329.3],[-1792.3,-329.3],[-1792.3,-336.2]]
export const bounds = [block,wing].map(r => r.map(([e,n]) =>
  [116.3908 + e/85500, 39.914 + n/111034]))

export const views = {
  xm7b79: ['西单街巷 · 79','西城区','西单',116.3722731,39.91336056,86,332,48,10],
  xm7b335: ['西单街巷 · 335','西城区','西单',116.36993626,39.91100295,53,326,46,2]
}
export const modeled = [
  ['xm7b79',[257210432]],
  ['xm7b335',['gardens7/-2_0/335']]
]

const mix = (a,b,t) => a.map((x,i) => x+(b[i]-x)*t)
export function draw(shop){
  // CCW edge stations. Facades, floor divisions, relief and all details in
  // shadow are inferred; height2020 estimates cap the highest solid.
  function face(r,i,l,h,z,d,col,offset=.035){
    const a=r[i], b=r[(i+1)%4], x=b[0]-a[0], y=b[1]-a[1]
    const k=offset/Math.hypot(x,y)
    const at=t=>[a[0]+x*t+y*k,a[1]+y*t-x*k,z]
    shop.band('plain',at(l),at(h),d,col,'building')
  }
  function cap(r,z,top,edge,color){
    shop.wall('plain',r,z,top-z,edge,'roof')
    shop.horizontal('plain',r,top,color,'roof')
  }

  // 79: building=yes, estimate 21.6. Both seasons show the long light
  // northern strip (June ~132, winter ~180), broken near midspan. South
  // partly screened by trees; do not interpret the dark zone as a court.
  shop.wall('plain',block,0,3.8,0x958779,'building')
  shop.wall('plain',block,3.8,16.6,0xc3b8a6,'building')
  cap(block,20.4,20.82,0x827971,0x898984)
  const north=(u,v)=>mix(mix(block[0],block[1],u),mix(block[3],block[2],u),v)
  cap([north(.04,.04),north(.94,.04),north(.94,.37),north(.59,.37),
    north(.59,.18),north(.48,.18),north(.48,.37),north(.04,.37)],
    20.82,21.6,0x99958b,0xb7b4a9)
  for(const i of [0,2]){
    face(block,i,.01,.99,3.48,.26,0x635c55,.12)
    for(const u of [.065,.18,.295,.41,.525,.64,.755,.87]){
      face(block,i,u,u+.078,.63,2.28,0x48575b)
      for(let floor=0;floor<5;floor++){
        const z=4.6+floor*3.27
        face(block,i,u,u+.078,z,1.75,0x57666b)
        face(block,i,u-.006,u+.084,z-.13,.13,0xddd4c3,.085)
      }
    }
  }
  for(const i of [1,3]){
    face(block,i,.4,.6,0,2.86,0x494747)
    face(block,i,.35,.65,2.86,.24,0x756960,.21)
    for(const z of [4.3,7.57,10.84,14.11,17.38]){
      face(block,i,.445,.555,z,2.21,0x475961)
      face(block,i,.16,.26,z+.33,1.55,0x647074)
    }
  }

  // 335: no survey tag, 4.2 m. Uniform summer grey, lighter northern
  // margin; winter shade with a short central light patch. Infer a low
  // raised seam and a single roof light. North/east gaps only 30/38 cm.
  shop.wall('plain',wing,0,.46,0x706760,'building')
  shop.wall('plain',wing,.46,3.14,0xb29d86,'building')
  cap(wing,3.6,3.88,0x625854,0x928e8c)
  const cross=(s,t)=>mix(mix(wing[0],wing[3],s),mix(wing[1],wing[2],s),t)
  cap([cross(.02,.76),cross(.02,.94),cross(.98,.94),cross(.98,.76)],
    3.88,4.02,0x807a72,0xaaa39a)
  cap([cross(.39,.55),cross(.39,.72),cross(.55,.72),cross(.55,.55)],
    3.88,4.2,0x635d56,0x9fa9a7)
  face(wing,3,.11,.29,0,2.69,0x604d41)
  face(wing,3,.195,.205,0,2.69,0x49392e,.052)
  face(wing,3,.07,.33,2.69,.22,0x735142,.18)
  for(const u of [.39,.58,.77]){
    face(wing,3,u,u+.14,1.04,1.46,0x46555a)
    face(wing,3,u+.066,u+.074,1.04,1.46,0xaf9d86,.05)
  }
  face(wing,2,.27,.68,2.05,.67,0x545d5b)
}
