// 西单北大街 gardens7/-2_-1 原环（分米），h 均为来源4估高。
// 693 无 survey.a 对应建筑，距692仅0.67m。两季北缘亮带延至环外，
// 西段与南邻间的独立屋界不明；虽离路缘17.6m，仍保留源面。
const rings = [
  [[-15710,-2019],[-15723,-2081],[-15764,-2073],[-15752,-2011]],
  [[-18706,-2140],[-18694,-2199],[-18941,-2244],[-18951,-2186]]
]
export const bounds = rings.map(r=>r.map(([x,z])=>[116.3908+x/855000,39.914-z/1110340]))
export const views = {
  xf0b513:['西单北大街 · 513','西城区','西单北大街',116.37239390,39.91584257,135,26,23,3],
  xf0b561:['西单北大街 · 561','西城区','西单北大街',116.36878535,39.91597435,172,24,49,3]
}
export const modeled = [
  ['xf0b513',['gardens7/-2_-1/513']],
  ['xf0b561',['gardens7/-2_-1/561']]
]

// u 沿首边，v 指向末点。仅共用投影和分墙；树冠下坡度、材质及开口均为推定。
function surfaces(shop,ring,brick) {
  function face(mat,color,...points) {
    const q=points.map(([u,v,h])=>{
      const coord=i=>((1-v)*((1-u)*ring[0][i]+u*ring[1][i])+v*((1-u)*ring[3][i]+u*ring[2][i]))/10
      return [coord(0),coord(1),h]
    })
    const span=p=>Math.hypot(...p.map((x,i)=>x-q[0][i]))
    shop.face(mat,q,color,mat==='panTiles'?'roof':'building',span(q[1]),span(q[q.length-1]))
  }
  function wall(a,b,bays=[]) {
    const p=(t,h)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),h??a[2]+t*(b[2]-a[2])]
    function panel(l,r,y,h,mat='hutongBrick',color=brick) {
      if(r>l)face(mat,color,p(l,y),p(r,y),p(r,h),p(l,h))
    }
    let start=0
    for(const [l,r,sill,top] of bays) {
      panel(start,l,0)
      if(sill)panel(l,r,0,sill)
      panel(l,r,sill,top,sill?'darkGlass':'plain',sill?0x49595a:0x654539)
      panel(l,r,top)
      start=r
    }
    panel(start,1,0)
  }
  return {face,wall}
}

export function draw(shop) {
  { // 513 survey.a 1249504678/1.0。距514约2.72m，路缘14.22m。
    // 两季均重绿，南北夹高楼；按窄进深推低单坡，东面开门，北端封闭。
    const {face,wall}=surfaces(shop,rings[0],0x89867b)
    const a=[0,0,3.85],b=[1,0,3.85],c=[1,1,4.6],d=[0,1,4.6]
    wall(a,b,[[.16,.33,0,2.42],[.51,.79,1.02,2.49]])
    wall(b,c)
    wall(c,d,[[.39,.61,2.12,2.82]])
    wall(d,a,[[.26,.58,1.18,2.46]])
    face('panTiles',0x727675,a,b,c,d)
  }
  { // 561 survey.a 654422877/1.0。西隔560仅0.40m，距小酱坊胡同路缘8.04m。
    // 夏季东段亮、西段暗，冬季中西部回亮；不据此拆楼。推通长偏脊，西山墙不开洞。
    const {face,wall}=surfaces(shop,rings[1],0x948d80)
    const a=[0,0,3.94],b=[1,0,3.94],c=[1,1,3.94],d=[0,1,3.94]
    const e=[.54,0,5.5],w=[.54,1,5.5]
    wall(a,b,[[.32,.57,1.42,2.62]])
    wall(b,c,[[.09,.16,1.68,2.64],[.47,.55,1.68,2.64],[.79,.86,1.68,2.64]])
    wall(c,d)
    wall(d,a,[[.05,.135,.86,2.77],[.16,.215,0,2.8],[.25,.337,.86,2.77],
      [.402,.476,1,2.64],[.5,.574,1,2.64],[.63,.69,0,2.8],[.72,.807,.86,2.77],[.85,.95,.86,2.77]])
    face('hutongBrick',0x898477,a,b,e)
    face('hutongBrick',0x807d75,c,d,w)
    face('panTiles',0x797b77,d,a,e,w)
    face('panTiles',0x606868,b,c,w,e)
  }
}
