const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
// All surveyed footprints in 0_-2_2. The pool keeps its dedicated
// qianmenBounds and the titanium shell is still supplied by theatre.js.
const areas=[
  [[-1074.1142,-800.2511],[-562.555,-821.493],[-583.7969,-1333.0521],[-1095.3561,-1311.8102]],
  // 1_-2_3. Two false roof returns, 1384 and 1425, across the blue court.
  [[-787.8,-1348],[-758.3,-1348],[-758.3,-1373],[-787.8,-1373]]
]
export const westStageBounds=areas.map(p=>p.map(geo))

// Keep the local pedestrian network and the surveyed trees in the lanes.
// Only the explicitly rebuilt garden and school surfaces replace planting.
export const westStageGardenBounds=[
  [[-818,-1066],[-786,-1074],[-718,-1083],[-665,-1087],[-599,-1079],
    [-571,-1071],[-558,-1111],[-568,-1176],[-824,-1175]],
  [[-831,-1276],[-751,-1275],[-748,-1335],[-760,-1340],[-760,-1379],[-790,-1379],[-794,-1335],[-796,-1323],[-832,-1323]],
  [[-997,-943],[-956,-943],[-956,-967],[-997,-967]]
].map(p=>p.map(geo))
