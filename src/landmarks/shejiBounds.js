// 社稷坛 · palace-frame metres, east and north. Keep the park's eastern
// concert hall, private courtyards, west stores and other visitor buildings.
// The near and far city layers test a point *inside* the footprint.
const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
const rect=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]]
export const shejiBounds=[
  // Paved central strip including plaza 170 and north-wall fragment 239.
  [[-250,-311],[-184,-311],[-184,-220],[-191,-220],[-191,-136],
    [-241,-136],[-241,-190],[-250,-190]],
  rect(-282,-167,-241,-143), // lawn in place of the old west range, 240
  rect(-334,-286,-312,-269),rect(-120,-286,-107,-269),
  rect(-244,-419,-191,-411),rect(-226,-412,-208,-402),
  // 117 overlaps the shadow of the wall by the south gate. Both views
  // show a continuous path on its south side and no separate roof.
  rect(-241.26,-407.99,-237.08,-402.94),
  // Trace the eight arms of ways 687587940–943. Their vertex means lie
  // in the garden and are not representative of the narrow wall itself.
  // Neither the wooded garden nor the gates get filled by this mask.
  rect(-320.6,-143.9,-225,-139.8),rect(-321,-273,-316.9,-140),
  rect(-209,-144.6,-111.4,-140.4),rect(-115.6,-273,-111.4,-141),
  rect(-116.4,-411.6,-112.3,-281.7),rect(-213,-411.6,-113,-407.7),
  rect(-322,-411.1,-221.3,-406.9),rect(-322,-410.4,-317.8,-282.1)
].map(p=>p.map(geo))
