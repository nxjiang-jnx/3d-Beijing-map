const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
// All surveyed footprints in 0_-2_2. The pool keeps its dedicated
// qianmenBounds and the titanium shell is still supplied by theatre.js.
const areas=[
  [[-1074.1142,-800.2511],[-562.555,-821.493],[-583.7969,-1333.0521],[-1095.3561,-1311.8102]]
]
export const westStageBounds=areas.map(p=>p.map(geo))
