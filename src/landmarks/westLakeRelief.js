import {frame} from './palaceCining.js'
import {qiongHeight} from './westLakeHill.js'
export {qiongHeight} from './westLakeHill.js'

// Apply the elevation to every point, including the sculpted ridge ends.
export function lift(g,h){
  const up=([x,n,z])=>[x,n,h+z]
  return {...g,
    block:(m,x,n,z,...args)=>g.block(m,x,n,h+z,...args),
    drum:(m,x,n,z,...args)=>g.drum(m,x,n,h+z,...args),
    wall:(m,p,z,...args)=>g.wall(m,p,h+z,...args),
    quad:(m,p,...args)=>g.quad(m,p.map(up),...args),
    face:(m,p,...args)=>g.face(m,p.map(up),...args),
    grid:(m,p,...args)=>g.grid(m,p.map(row=>row.map(([v,u,w])=>[up(v),u,w])),...args),
    figure:(m,profile,point,...args)=>g.figure(m,profile,(...v)=>up(point(...v)),...args),
    band:(m,a,b,...args)=>g.band(m,up(a),up(b),...args)
  }
}

export function podium(shop,x,n,w,d,a=0,height=qiongHeight(x,n)+.241){
  const g=lift(frame(shop,x,n,a),height)
  g.block('base',0,0,-4.781,w, d,4.573,0x968b77,'ground',2.118)
  g.block('slab',0,0,-.208,w+.215,d+.219,.208,0xd6c9b1,'ground',1.154)
  return g
}
