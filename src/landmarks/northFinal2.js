// gardens7/-2_-1，原环分米。三面内嵌 survey.a 均无 OSM 关联。
// 1017 三角面 18.64㎡，距东斜街路缘 1.41m，距1020仅0.37m；
// survey.a [115,132,106,100]，两季长边均未见独立屋面界线，保留原面。
const rings = [
  [-15514,-4853,-15517,-4966,-15623,-4963,-15620,-4850],
  [-16198,-4949,-16195,-4836,-16088,-4839,-16092,-4952]
]
export const bounds = rings.map(r => [0,2,4,6].map(i => [116.3908+r[i]/855000,39.914-r[i+1]/1110340]))
export const views = {
  xf2b1221:['西单北大街 · 1221','西城区','西单北大街',116.37259123,39.91842027,211,25,35,3],
  xf2b1257:['西单北大街 · 1257','西城区','西单北大街',116.37191901,39.91840758,160,24,36,3]
}
export const modeled = [
  ['xf2b1221',['gardens7/-2_-1/1221']],
  ['xf2b1257',['gardens7/-2_-1/1257']]
]

// 仅共用环内坐标与分面笔。u 沿首边，v 向末点；门窗与砖墙拼接。
function pen(shop,r,brick) {
  function point([u,v,h]) {
    const at=i=>((1-v)*((1-u)*r[i]+u*r[i+2])+v*((1-u)*r[i+6]+u*r[i+4]))/10
    return [at(0),at(1),h]
  }
  function face(mat,color,...points) {
    const q=points.map(point)
    const span=p=>Math.hypot(...p.map((x,i)=>x-q[0][i]))
    shop.face(mat,q,color,mat==='panTiles'?'roof':'building',span(q[1]),span(q[q.length-1]))
  }
  function wall(a,b,bays=[]) {
    const p=(t,h)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),h??a[2]+t*(b[2]-a[2])]
    function strip(l,r,y,h,mat='hutongBrick',color=brick) {
      face(mat,color,p(l,y),p(r,y),p(r,h),p(l,h))
    }
    let x=0
    for(const [l,r,sill,top] of bays) {
      strip(x,l,0)
      if(sill)strip(l,r,0,sill)
      strip(l,r,sill,top,sill?'darkGlass':'plain',sill?0x495959:0x624739)
      strip(l,r,top)
      x=r
    }
    strip(x,1,0)
  }
  return {face,wall}
}

// ortho/{,winter/}1_-2_-1，1024m 格。两栋北沿均有成片亮带，南部受树冠遮挡。
// 取来源4估高4.6m；坡形、脊位、材料及开口为保守推定，不把亮度换算成高度。
export function draw(shop) {
  { // 1221 survey [82,103,94,68]；北端半米夏冬亮度约148/166。
    // 东距1218仅1.21m，东山墙封闭，西侧距1248约6m，西山留门。
    const {face,wall}=pen(shop,rings[0],0x92897e)
    const a=[0,0,3.32],b=[1,0,3.48],c=[1,1,3.48],d=[0,1,3.32]
    const e=[.59,0,4.6],w=[.59,1,4.6]
    wall(a,e); wall(e,b)
    wall(b,c,[[.21,.36,1.65,2.52],[.64,.79,1.65,2.52]])
    wall(c,w,[[.46,.75,0,2.41]])
    wall(w,d,[[.32,.58,1.1,2.38]])
    wall(d,a,[[.09,.29,.83,2.52],[.38,.61,.83,2.52],[.7,.9,.83,2.52]])
    face('panTiles',0x757773,a,e,w,d)
    face('panTiles',0x999992,e,b,c,w)
  }
  { // 1257 survey [92,108,100,63]；北端约142/173，冬季东部较西部亮。
    // 西邻1256净距1.70m，不开西窗；东距1250约5.69m，短脊收坡，南门偏东。
    const {face,wall}=pen(shop,rings[1],0x89857c)
    const a=[0,0,3.39],b=[1,0,3.39],c=[1,1,3.39],d=[0,1,3.39]
    const w=[.46,.24,4.6],e=[.46,.71,4.6]
    wall(a,b)
    wall(b,c,[[.11,.29,.96,2.43],[.34,.52,.96,2.43],[.69,.85,0,2.57]])
    wall(c,d,[[.16,.31,1.12,2.53],[.57,.79,1.12,2.53]])
    wall(d,a,[[.44,.57,1.73,2.45]])
    face('panTiles',0x646969,a,b,w)
    face('panTiles',0x707472,b,c,e,w)
    face('panTiles',0x848780,c,d,e)
    face('panTiles',0x9b9e98,d,a,w,e)
  }
}
