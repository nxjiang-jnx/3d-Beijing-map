// © OpenStreetMap contributors, ODbL. WGS84 outer masonry, ways 638176319,
// 638252480, 1341826249/50. The southern projection belongs to Meridian Gate.
export const palaceBounds = [
  [116.3866043,39.9122127],[116.3902579,39.9123509],[116.3902847,39.9116214],
  [116.3917480,39.9116527],[116.3917189,39.9124039],[116.3953903,39.9125310],
  [116.3949763,39.9211913],[116.3862020,39.9208780]
]

// West moat precincts. Keep the street, moat and the neighbouring temple
// court outside. The three uncertain roofs now have explicit field notes.
const c=Math.cos(.0415),s=Math.sin(.0415)
const toGeo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
// The two ranges continue south of the palace gate as far as Duanmen.
// Keep the central walk and the neighbouring park visible from either side.
export const courtApproachBounds=[
  [[-59.6,141.7],[-54.4,141.7],[-54.4,146.8],[-59.6,146.8]], // paved forecourt, -1_0/255
  [[-67,-355],[-48,-355],[-48,-78],[-67,-78]],
  [[49,-355],[69,-355],[69,-78],[49,-78]],
  [[-105,969],[-17,969],[-17,981],[-105,981]],
  [[27,969],[113,969],[113,981],[27,981]]
].map(poly=>poly.map(toGeo))
export const moatBounds=[
  [[-486,206],[-444,206],[-444,795],[-486,795]],
  [[-397,166],[-384,166],[-384,317],[-397,317]],
  [[-511,452],[-504,452],[-504,479],[-511,479]],
  [[-513,338],[-507,338],[-507,350],[-513,350]],
  [[-516,263],[-507,263],[-507,273],[-516,273]]
].map(poly=>poly.map(toGeo))

// Include approaches to the side gates when prioritising startup requests.
export function nearPalace(lon,lat){
  const x=palaceBounds.map(p=>p[0]),y=palaceBounds.map(p=>p[1])
  return lon>=Math.min(...x)-.0021&&lon<=Math.max(...x)+.0005&&
    lat>=Math.min(...y)-.0004&&lat<=Math.max(...y)+.0004
}
