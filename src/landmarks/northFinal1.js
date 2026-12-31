// gardens7/-2_-1 原环（分米），无孔。道路中心线最近分别 7.30、6.88 m，路宽 3.6 m。
// 909 无 survey.a 标识，距 779 仅 0.44 m；双季 1024 m 正射均以树冠为主，
// 无法分辨独立屋面，保留原面，不参与替换。
const rings = [
  [-17852,-3099,-17826,-3178,-17875,-3195,-17902,-3115],
  [-17240,-4942,-17737,-4931,-17733,-4853,-17235,-4864]
]
export const bounds = rings.map(r => [0,2,4,6].map(i => [116.3908+r[i]/855000,39.914-r[i+1]/1110340]))
export const views = {
  xf1b789:['西单北大街 · 789','西城区','西单北大街',116.36990662,39.91683399,215,25,26,3],
  xf1b837:['西单北大街 · 837','西城区','西单北大街',116.37034826,39.9184108,169,24,76,2]
}
export const modeled = [
  ['xf1b789',['gardens7/-2_-1/789']],
  ['xf1b837',[521057796]]
]

// 仅作原环内双线性定位；树遮处的坡度、材质和全部开口均为推定。
function surface(shop,r) {
  return (mat,color,...points) => {
    const q=points.map(([u,v,h])=>{
      const at=i=>((1-v)*(r[i]*(1-u)+r[i+2]*u)+v*(r[i+6]*(1-u)+r[i+4]*u))/10
      return [at(0),at(1),h]
    })
    const span=p=>Math.hypot(...p.map((x,i)=>x-q[0][i]))
    shop.face(mat,q,color,mat==='panTiles'||mat==='concrete'?'roof':'building',span(q[1]),span(q[q.length-1]))
  }
}

export function draw(shop) {
  { // 789 无 OSM id；与 784 分隔 0.69 m，南端距 790 约 3 m。
    // 两季首边南半段较亮，冬季中部仍有亮带；按独立斜向小屋推定，北段树遮，源高 4.6 (4)。
    const face=surface(shop,rings[0])
    const a=[0,0,3.37],b=[1,0,3.37],c=[1,1,3.37],d=[0,1,3.37]
    const s=[0,.55,4.6],n=[1,.55,4.6]
    face('panTiles',0x807f76,a,b,n,s)
    face('panTiles',0x656965,s,n,c,d)
    face('hutongBrick',0x91897c,[0,0,0],[1,0,0],b,a)
    face('hutongBrick',0x898477,[1,0,0],[1,.55,0],n,b)
    face('hutongBrick',0x898477,[1,.55,0],[1,1,0],c,n)
    face('hutongBrick',0x9e9584,d,s,a)
    const end=(l,r,h,y,mat='hutongBrick',color=0x9e9584)=>face(mat,color,[0,l,h],[0,r,h],[0,r,y],[0,l,y])
    end(0,.17,0,3.37); end(.17,.39,0,2.32,'plain',0x634b3f); end(.17,.39,2.32,3.37)
    end(.39,1,0,3.37)
    const side=(l,r,h,y,mat='hutongBrick',color=0x978e7e)=>face(mat,color,[l,1,h],[r,1,h],[r,1,y],[l,1,y])
    side(0,1,0,1.08); side(0,1,2.5,3.37)
    side(0,.13,1.08,2.5); side(.13,.35,1.08,2.5,'darkGlass',0x526060)
    side(.35,.51,1.08,2.5); side(.51,.76,1.08,2.5,'darkGlass',0x475453); side(.76,1,1.08,2.5)
  }
  { // 837 survey.a 521057796 yes，最近 844 距 7.23 m。49.7 m 单层长条，源高 3.1 (1)。
    // 夏季北缘暗、南半亮，冬季中段树遮；不把纵向亮斑拆成附楼。推定低缓双坡和南向两处入口。
    const face=surface(shop,rings[1])
    const a=[0,0,2.76],b=[1,0,2.76],c=[1,1,2.76],d=[0,1,2.76]
    const e=[0,.43,3.1],w=[1,.43,3.1]
    face('concrete',0x939891,a,b,w,e)
    face('concrete',0xb3b1a2,e,w,c,d)
    face('hutongBrick',0xaba697,[0,0,0],[1,0,0],b,a)
    for(const [u,p,r,t] of [[0,a,e,d],[1,b,w,c]]) {
      face('hutongBrick',0xb2aa98,[u,0,0],[u,.43,0],r,p)
      face('hutongBrick',0xb2aa98,[u,.43,0],[u,1,0],t,r)
    }
    const front=(x,y,l,h,mat='hutongBrick',color=0xbeb5a2)=>face(mat,color,[x,1,l],[y,1,l],[y,1,h],[x,1,h])
    front(0,1,2.27,2.76)
    let last=0
    for(const [x,y,sill] of [[.035,.092,1],[.117,.174,1],[.198,.237,0],[.273,.329,1.2],[.36,.416,1.2],[.458,.512,1.2],[.557,.612,1.2],[.675,.717,0],[.75,.814,.94],[.835,.899,.94],[.92,.966,.94]]) {
      front(last,x,0,2.27)
      if(sill)front(x,y,0,sill)
      front(x,y,sill,2.27,sill?'darkGlass':'plain',sill?0x607072:0x726553)
      last=y
    }
    front(last,1,0,2.27)
  }
}
