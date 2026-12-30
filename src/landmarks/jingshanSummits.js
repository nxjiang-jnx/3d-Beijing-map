import {jingshanGeo} from './jingshanFrontBounds.js'

// Metres in the same frame as the south gate. The terrain and the
// pavilions share these exact centres. Base elevations of the flanking
// summits are estimates. Building heights follow the park's signboards.
// Ground control © OpenStreetMap contributors, ODbL.
export const summits=[
  {id:189309373,name:'富覽亭',x:-141.43,n:1202.23,base:25.3,angle:-.014,height:11.3},
  {id:189309374,name:'輯芳亭',x:-71.31,n:1220.335,base:35.1,angle:.151,height:14.2},
  {id:26390235,name:'萬春亭',x:9.13,n:1237.915,base:45.7,angle:-.0415,height:17.4},
  {id:189309372,name:'觀妙亭',x:87.34,n:1218.68,base:35.1,angle:-.023,height:14.2},
  {id:189309369,name:'周賞亭',x:156.79,n:1205.895,base:25.3,angle:-.029,height:11.3}
]
export const summitBounds=summits.map(({x,n},i)=>{
  const r=i===2?15:10
  return [[x-r,n-r],[x+r,n-r],[x+r,n+r],[x-r,n+r]].map(jingshanGeo)
})
export const summitPoint=({x,n})=>jingshanGeo([x,n])
