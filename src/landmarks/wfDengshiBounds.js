// Positions relative to Dengshikou, gardens7/1_-1 and Beijing-3 1_1_-1.
// Source outlines from OpenStreetMap contributors (ODbL).
const plans=[
  [[-110.8,-158.3],[-111.5,-126.1],[-62.1,-127.3],[-52.5,-136.6],[-50.4,-215.1],
    [-110.7,-215.3],[-111.1,-199.5],[-100.1,-191],[-100.2,-167.2],[-107.2,-158]],
  [[44.3,-190.9],[-6.6,-191.6],[-7.4,-127.6],[43.4,-127]],
  [[66.6,-85.6],[-8.8,-84.9],[-8,-8.1],[67.5,-8.8]],
  [[67,-59],[92.1,-59],[92.1,-9.1],[67,-9.1]]
]
export const dengshiWorld=(x,z,y)=>[1234+Math.cos(.033)*x+Math.sin(.033)*z,y,-248-Math.sin(.033)*x+Math.cos(.033)*z]
export const wfDengshiBounds=plans.map(ring=>ring.map(v=>{
  const [x,,z]=dengshiWorld(...v,0)
  return [116.3908+x/85500,39.914-z/111034]
}))
