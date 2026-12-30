// gardens7/0_0 #1037, #1038, #1039 and 1_0 #1, #6, #7, #9, #11,
// #109. The Grand Hotel is joined to the lower hotel wings. The small
// portico and the Golden Hall are within the same integrated complex.
// 0_0 #1030 is the low red wall and gateway across the Grand Hotel drive,
// not an additional 16.3 m block. Keep its surveyed extent separate.
export const wfBeijingHotelBounds=[
  [[29,39],[61.1,39],[61.1,51.4],[79.1,51.5],[94.5,73.8],[272.8,75.8],
    [272.6,95.8],[298.7,96.1],[298.7,85.5],[302.9,85.5],[302.9,76.8],
    [329.6,76.8],[329.6,84.5],[324.2,84.6],[324.2,96.3],[348.5,96.5],
    [348.5,76.8],[372.7,76.8],[372.2,140.9],[364.3,140.9],[364.3,145.4],
    [324.5,145.1],[324.5,154.6],[295.1,154.2],[295.1,144.8],[255.4,144.4],
    [255.4,139.8],[60.3,137.6],[60.3,149.8],[28.8,149.6]],
  [[16.5,165.4],[54.3,166.1],[54.5,159.3],[16.8,158.7]]
].map(ring=>ring.map(([x,z])=>{
  const c=Math.cos(.035),s=Math.sin(.035)
  return [116.3908+(825+c*x+s*z)/85500,39.914-(617-s*x+c*z)/111034]
}))
