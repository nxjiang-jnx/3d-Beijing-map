// © OpenStreetMap contributors, ODbL. WGS84 outer masonry, ways 638176319,
// 638252480, 1341826249/50. The southern projection belongs to Meridian Gate.
export const palaceBounds = [
  [116.3866043,39.9122127],[116.3902579,39.9123509],[116.3902847,39.9116214],
  [116.3917480,39.9116527],[116.3917189,39.9124039],[116.3953903,39.9125310],
  [116.3949763,39.9211913],[116.3862020,39.9208780]
]

// Include approaches to the side gates when prioritising startup requests.
export function nearPalace(lon,lat){
  const x=palaceBounds.map(p=>p[0]),y=palaceBounds.map(p=>p[1])
  return lon>=Math.min(...x)-.0005&&lon<=Math.max(...x)+.0005&&
    lat>=Math.min(...y)-.0004&&lat<=Math.max(...y)+.0004
}
