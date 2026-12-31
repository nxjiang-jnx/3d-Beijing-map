// 1_-4_0 · gardens7/-2_0 (© OpenStreetMap contributors, ODbL)
// 十面均单环、无名称。两季 1_-2_0 像素 [4096+x/5,z/5]，x,z 为分米。
// 下列空缺留原面，不认领：均无 survey.a 对象，括号为估高 m。
// 230(4.6) 斜小面夏东暗冬东亮；310(4.6) 20折点内夏均值约120与外围连片；
// 390(4.6) 夏季亮区跨过斜边，冬季仅见局部暗斑；406(5.5) 北部暗带
// 夏明显、冬南缘与外围同亮；414(4.6) 夏绿冬亮，422(6.4) 南亮北绿，
// 后两者树冠下缺乏可确认独立建筑的边界。均不足以凭色差重建。
// 入选三条 house 和一处 yes，均为代码2估高，非实测。影像只辅助分区；
// 遮挡部分、屋顶起伏与设备、层数及所有立面开口和材料均为推断。
const ring=(...pairs)=>pairs.map(([x,z])=>[x/10,-z/10])
const north=ring([-16905,3532],[-16907,3630],[-15935,3645],[-15934,3547])
const west=ring([-18927,4972],[-19202,4982],[-19198,5088],[-18923,5077])
const grove=ring([-18182,472],[-18190,597],[-17335,651],[-17327,526])
const south=ring([-16906,3808],[-16908,3920],[-15915,3940],[-15917,3827])
export const bounds=[north,west,grove,south].map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
export const views={
  xm6b326:['西单街巷 · 326','西城区','西单',116.37159501,39.9107681,174,332,48,5],
  xm6b366:['西单街巷 · 366','西城区','西单',116.36850442,39.90947007,92,318,46,5],
  xm6b430:['西单街巷 · 430','西城区','西单',116.37002982,39.9134943,157,341,48,5],
  xm6b646:['西单街巷 · 646','西城区','西单',116.37160605,39.91051116,179,329,48,5]
}
export const modeled=[
  ['xm6b326',[257209907]],
  ['xm6b366',[1567548247]],
  ['xm6b430',[257209906]],
  ['xm6b646',[257209908]]
]

const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
// 0→1 为第一轴，0→3 为第二轴；保留原斜角和端部宽差。
function patch(p,a,b,c,d){
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  return [at(a,c),at(b,c),at(b,d),at(a,d)]
}
export function draw(shop){
  const wall=(p,z,h,c)=>shop.wall('plain',p,z,h-z,c,'building')
  const cap=(p,z,c)=>shop.horizontal('plain',p,z,c,'roof')
  function lift(p,z,h,c,top){
    shop.wall('plain',p,z,h-z,c,'roof')
    cap(p,h,top)
  }
  function panel(p,i,l,r,z,h,c,d=.035){
    const a=p[i],b=p[(i+1)%4],x=b[0]-a[0],y=b[1]-a[1],s=d/Math.hypot(x,y)
    const point=t=>[a[0]+x*t+y*s,a[1]+y*t-x*s,z]
    shop.band('plain',point(l),point(r),h,c,'building')
  }
  // 326 · 97m 北排。夏西端局部79、东段约130；冬北亮南暗。
  // 西段短台、中段双低井、东部长台。南窗按楼梯间留断档。
  wall(north,0,.68,0x756f67)
  wall(north,.68,14.35,0xc4b7a2)
  lift(north,14.35,14.64,0x847d72,0x717e7b)
  lift(patch(north,.15,.86,.028,.174),14.64,15.12,0x596462,0x636e69)
  for(const v of [.29,.48])lift(patch(north,.32,.63,v,v+.035),14.64,15.5,0x827c70,0xa29e91)
  lift(patch(north,.09,.39,.596,.961),14.64,14.96,0x717572,0x939993)
  for(const z of [1,4.55,8.1,11.65]){
    for(let j=0;j<27;j++){
      const t=(j+.5)/27
      if(![4,13,22].includes(j))panel(north,1,t-.011,t+.011,z,1.84,0x49595a)
      panel(north,3,t-.009,t+.009,z+.31,1.32,0x566664)
    }
  }
  for(const t of [1/6,.5,5/6]){
    panel(north,1,t-.013,t+.013,0,2.74,0x52443a)
    panel(north,1,t-.017,t+.017,2.74,.25,0x86776b,.2)
    for(const z of [3.24,6.81,10.38])panel(north,1,t-.006,t+.006,z,2.28,0x667777)
  }

  // 366 · yes 匹配0.63，仅用原面，不外扩。夏西南109、东南167，
  // 冬北缘约180。保留西南低坪，东端与北带组成折尺形高坪。
  wall(west,0,3.86,0x867464)
  wall(west,3.86,18.72,0xcbbfb5)
  cap(west,18.72,0x797b77)
  const corner=patch(west,0,.33,.62,1)
  const elbow=[west[0],west[1],mix(west[1],west[2],.62),corner[1],corner[2],west[3]]
  lift(elbow,18.72,19.24,0x9c9185,0xb3ada6)
  lift(patch(west,.04,.28,.35,.81),19.24,19.7,0x8b847b,0xa59e95)
  panel(west,2,.06,.54,.52,2.65,0x435052)
  panel(west,2,.64,.83,0,3.18,0x413d39)
  panel(west,2,.6,.91,3.18,.4,0xb29779,.26)
  for(const z of [4.42,7.34,10.26,13.18,16.1]){
    for(const t of [.09,.205,.32,.435,.55,.89])panel(west,2,t-.036,t+.036,z,1.83,0x53636a)
    panel(west,3,.21,.79,z+.27,1.23,0x60696b)
    for(const t of [.14,.37,.63,.86])panel(west,0,t-.065,t+.065,z,.98,0x686c69)
  }
  panel(west,2,.668,.771,4.1,14.2,0x4a595d)

  // 430 · 林间长楼。北缘夏169→135、冬190→110，南半树影重。
  // 北侧分级退台；南向连窗在偏西、偏东两条竖带中断。
  wall(grove,0,4.08,0x9d8974)
  wall(grove,4.08,18.56,0xbfb8a6)
  lift(grove,18.56,18.89,0x726f64,0x7f8277)
  lift(patch(grove,.04,.46,.018,.702),18.89,19.27,0x928c82,0xaaa99e)
  lift(patch(grove,.12,.4,.062,.389),19.27,19.7,0xa69c90,0xbfbeb1)
  lift(patch(grove,.23,.72,.762,.94),18.89,19.41,0x72796d,0x96998b)
  for(const t of [.225,.803]){
    panel(grove,1,t-.021,t+.021,0,3.4,0x504439)
    panel(grove,1,t-.014,t+.014,4.08,13.89,0x596661)
  }
  for(const z of [.95,4.68,8.29,11.9,15.51]){
    for(const [a,b,count] of [[.02,.191,4],[.26,.767,12],[.837,.98,3]]){
      const step=(b-a)/count
      for(let j=0;j<count;j++) panel(grove,1,a+(j+.1)*step,a+(j+.89)*step,z,2,0x455251)
      panel(grove,1,a,b,z+2,.18,0xd1cbbd,.1)
    }
    for(let j=0;j<21;j++)panel(grove,3,.016+j*.046,.038+j*.046,z+.32,1.44,0x64706b)
    panel(grove,0,.42,.59,z+.1,1.8,0x515e59)
  }

  // 646 · 横贯东西的明暗界线（北约132/170，南约101/71）。
  // 非对称折坡，脊线偏北。两端以三角面封口，无平顶叠面。
  wall(south,0,1.12,0x827972)
  wall(south,1.12,13.87,0xbab09d)
  wall(south,13.87,14.18,0x646a68)
  const [a,b,c,d]=south.map(p=>[...p,14.18])
  const w=[...mix(south[0],south[1],.42),15.4],e=[...mix(south[3],south[2],.42),15.4]
  shop.quad('plain',[a,w,e,d],0x8a9594,'roof')
  shop.quad('plain',[w,b,c,e],0x63787c,'roof')
  for(const [l,r,m] of [[a,b,w],[c,d,e]]){
    const bottom=[m[0],m[1],14.18]
    shop.quad('plain',[bottom,r,m,l],0xaaa191,'building')
  }
  for(const z of [1.2,4.51,7.82,11.13]){
    for(let j=0;j<10;j++){
      const t=.05+j*.1
      panel(south,3,t-.032,t+.032,z+.49,1.17,0x526264)
      for(const k of [-.029,.029])panel(south,1,t+k-.012,t+k+.012,z,1.9,0x405459)
      if(j%2===0)panel(south,1,t-.009,t+.009,z,1.9,0x687878)
      else if(z===1.2)panel(south,1,t-.011,t+.011,0,2.77,0x494238)
    }
    panel(south,2,.15,.32,z+.34,1.51,0x626d6a)
    panel(south,2,.68,.85,z+.34,1.51,0x626d6a)
  }
}
