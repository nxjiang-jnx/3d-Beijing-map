// Metres east and north in the palace frame.
const c=Math.cos(.0415),s=Math.sin(.0415)
const rect=(x,n,w,h)=>[[x,n],[x+w,n],[x+w,n+h],[x,n+h]]
export const eastDongSiSouthBounds=[
  // 东四清真寺
  rect(1652.951,969.052,106.492,42.422),
  rect(1726.736,960.922,3.294,2.261),
].map(p=>p.map(([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]))
