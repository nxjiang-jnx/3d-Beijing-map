// 西单北大街 1_-4_-1；gardens7/-2_-1 内嵌 survey.a（非旧 survey 分片）。
// 排除 check 992。原环分米，源高作最高点；除524外高度亦为推算。
// 06/12 正射沿原边分五段读亮度；下列坡、分缝、窗门及层数均推算，树影不作缺口。
const ring=(...d)=>Array.from({length:d.length/2},(_,i)=>[d[i*2]/10,d[i*2+1]/10])
const lots={
  524:ring(-15970,-2794,-16314,-2775,-16311,-2646,-15964,-2662),
  560:ring(-18955,-2186,-18952,-2227,-19084,-2233,-19086,-2192),
  692:ring(-19305,-3887,-19298,-3824,-19256,-3828,-19263,-3891),
  752:ring(-18294,-3409,-18209,-3404,-18205,-3489,-18289,-3494),
  800:ring(-18305,-2785,-18260,-2922,-18311,-2939,-18357,-2802),
  860:ring(-18513,-3929,-18519,-4013,-18709,-4001,-18703,-3916),
  956:ring(-18117,-1849,-18101,-1899,-18197,-1931,-18214,-1881),
  1004:ring(-17471,-154,-17365,-154,-17365,-196,-17471,-196),
  1016:ring(-18291,-688,-18343,-694,-18346,-673,-18293,-667),
  1256:ring(-16213,-4854,-16321,-4851,-16320,-4832,-16212,-4835),
  1268:ring(-16080,-4727,-16418,-4719,-16408,-4316,-16070,-4323),
  1304:ring(-19447,-1517,-19293,-1521,-19294,-1572,-19449,-1567)
}
const court=ring(-16155,-4435,-16322,-4433,-16324,-4583,-16157,-4585)
export const bounds=Object.values(lots).map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const views={
  xn8b524:['西单北大街 · 长棚','西城区','西单北大街',116.3719231,39.91644902,204,16,61,3],
  xn8b560:['西单北大街 · 树下排房','西城区','西单北大街',116.36855526,39.91598993,163,22,31,4],
  xn8b692:['西单北大街 · 短厢','西城区','西单北大街',116.36824971,39.91747416,239,19,25,4],
  xn8b752:['西单北大街 · 方院房','西城区','西单北大街',116.36945585,39.91710626,186,26,29,4],
  xn8b800:['西单北大街 · 斜巷西厢','西城区','西单北大街',116.36938684,39.91657759,106,25,36,4],
  xn8b860:['西单北大街 · 横排房','西城区','西单北大街',116.36903275,39.91757075,199,20,43,5],
  xn8b956:['西单北大街 · 斜院北房','西城区','西单北大街',116.36956345,39.91570218,154,19,28,4],
  xn8b1004:['西单北大街 · 南巷屋','西城区','西单北大街',116.37042807,39.91415761,17,23,28,4],
  xn8b1016:['西单北大街 · 窄间','西城区','西单北大街',116.36937515,39.91461288,183,22,22,4],
  xn8b1256:['西单北大街 · 北夹道','西城区','西单北大街',116.37177485,39.91836173,170,24,29,4],
  xn8b1268:['西单北大街 · 中庭楼','西城区','西单北大街',116.37180117,39.91807195,221,46,82,10],
  xn8b1304:['西单北大街 · 西巷长屋','西城区','西单北大街',116.36814415,39.91539079,174,23,34,4]
}
export const modeled=[
  ['xn8b524',[521057975]],['xn8b560',['gardens7/-2_-1/560']],
  ['xn8b692',['gardens7/-2_-1/692']],['xn8b752',['gardens7/-2_-1/752']],
  ['xn8b800',['gardens7/-2_-1/800']],['xn8b860',['gardens7/-2_-1/860']],
  ['xn8b956',['gardens7/-2_-1/956']],['xn8b1004',['gardens7/-2_-1/1004']],
  ['xn8b1016',['gardens7/-2_-1/1016']],['xn8b1256',['gardens7/-2_-1/1256']],
  ['xn8b1268',['gardens7/-2_-1/1268']],['xn8b1304',['gardens7/-2_-1/1304']]
]
const lerp=([x,z],[u,v],t)=>[x+t*(u-x),z+t*(v-z)]
export function draw(shop){
  // 两条三维断线间的一片坡和对应三面墙。末端墙只在最后一片补齐。
  const cut=([a,b,c,d],t,h)=>[[...lerp(a,b,t),h],[...lerp(d,c,t),h]]
  function wall(a,b,color){
    shop.face('hutongBrick',[[a[0],a[1],0],[b[0],b[1],0],b,a],color,'building',Math.hypot(b[0]-a[0],b[1]-a[1]),a[2])
  }
  function plane([a,b],to,roof,brick,end=false,mat='dustCover'){
    wall(b,a,brick)
    slope([a,b],to,roof,brick,end,mat)
  }
  // 连坡只画两端外墙，不在断线处重复封堵。
  function slope([a,b],[c,d],roof,brick,last=false,mat='dustCover'){
    const points=[a,c,d,b]
    shop.face(mat,points,roof,'roof',points)
    wall(a,c,brick);wall(d,b,brick)
    if(last)wall(c,d,brick)
  }
  // 仅在开敞边贴面，避开 560 东、692 北、800 两端、1004 南和1256 西。
  function panel(r,i,l,t,y,h,col=0x435153,mat='glass'){
    const a=r[i],b=r[(i+1)%4],dx=b[0]-a[0],dz=b[1]-a[1],k=.014/Math.hypot(dx,dz)
    const pt=f=>[a[0]+dx*f-dz*k,a[1]+dz*f+dx*k,y]
    shop.band(mat,pt(l),pt(t),h,col,'building',(t-l)*Math.hypot(dx,dz),h)
  }
  {
    // 524 北缘双季亮，过四成后转暗。低折面、南侧分列宽扇。
    const r=lots[524],q=[r[1],r[2],r[3],r[0]],m=cut(q,.39,3.1)
    plane(cut(q,0,2.91),m,0xaaa99e,0xaaa598)
    slope(m,cut(q,1,2.78),0x797f78,0xaaa598,true)
    for(const x of [.045,.16,.275,.55,.665,.78])panel(r,2,x,x+.09,.17,2.32,0x626966,'louver')
    panel(r,2,.414,.482,1,1.18)
  }
  {
    // 560 夏冠层均暗，冬向西渐亮；保守浅单坡，西端短折水。
    const r=lots[560],q=[r[1],r[2],r[3],r[0]],m=cut(q,.81,4.6)
    plane(cut(q,0,4.14),m,0x737a70,0x9c9384)
    slope(m,cut(q,1,4.23),0x90948a,0x9c9384,true)
    panel(r,3,.11,.23,.08,2.48,0x55483c,'plain')
    for(const x of [.31,.51,.71])panel(r,3,x,x+.15,1.04,1.51)
  }
  {
    const r=lots[692],q=[r[1],r[2],r[3],r[0]],m=cut(q,.57,4.6)
    plane(cut(q,0,3.91),m,0x929690,0x999487)
    slope(m,cut(q,1,4.12),0x727b79,0x999487,true)
    panel(r,1,.09,.41,.04,2.31,0x5e4c3d,'plain');panel(r,1,.55,.9,1.15,1.23)
    panel(r,0,.4,.78,2.52,.44)
  }
  {
    // 752 双季横向变化小，方形攒顶推算，顶点略偏东。
    const r=lots[752],tip=[...lerp(r[0],r[2],.55),4.2]
    for(let i=0;i<4;i++){
      const a=[...r[i],3.23],b=[...r[(i+1)%4],3.23]
      wall(a,b,0xafa696);shop.face('dustCover',[a,b,tip],[0x888981,0x818781,0x737a78,0x787d79][i],'roof')
    }
    panel(r,0,.4,.6,.02,2.52,0x624d40,'plain')
    for(const i of [0,1,3])for(const x of [.1,.68])panel(r,i,x,x+.22,.93,1.38)
  }
  {
    // 800 斜置长条，中段亮带位置两季不稳，作两段缓坡夹短平段。
    const r=lots[800],a=cut(r,.41,4.6),b=cut(r,.59,4.6)
    plane(cut(r,0,4.02),a,0x78817a,0x988f81)
    slope(a,b,0x9ea59b,0x988f81);slope(b,cut(r,1,4.28),0x848c85,0x988f81,true)
    for(const x of [.08,.27,.67,.82])panel(r,0,x,x+.11,1.1,1.32)
    panel(r,0,.46,.55,.08,2.64,0x51443a,'plain')
  }
  {
    // 860 东西向亮度 76→147 / 96→133；东西两跨不等高，交接留竖向高窗。
    const r=lots[860],q=[r[1],r[2],r[3],r[0]],low=cut(q,.48,4.66),high=cut(q,.48,5.5)
    plane(cut(q,0,4.21),low,0x636e6d,0x9c9487)
    shop.face('darkGlass',[...low,high[1],high[0]],0x4d5757,'building')
    slope(high,cut(q,1,4.87),0x959994,0xaea696,true)
    for(const x of [.05,.21,.37,.59,.74,.87])panel(r,3,x,x+.095,1.14,x<.5?2.24:1.64)
    panel(r,2,.25,.63,.06,3.01,0x645e54,'louver')
  }
  {
    const r=lots[956],m=cut(r,.43,4.6)
    plane(cut(r,0,3.53),m,0x9b9d92,0xb4ac99,false,'panTiles')
    slope(m,cut(r,1,3.53),0x82877f,0xb4ac99,true)
    panel(r,3,.68,.82,.04,2.32,0x674c3b,'plain')
    for(const x of [.09,.32])panel(r,3,x,x+.19,.86,1.72)
    panel(r,0,.38,.59,2.67,.53,0x504e47,'louver')
  }
  {
    // 1004 南隔约42厘米；北面开口，屋面中部暗槽。
    const r=lots[1004],q=[r[1],r[2],r[3],r[0]],m=cut(q,.54,4.12)
    plane(cut(q,0,4.6),m,0x838984,0xa49f92)
    slope(m,cut(q,1,4.53),0x949993,0xa49f92,true)
    panel(r,2,.13,.31,.12,2.56,0x615548,'plain');panel(r,2,.39,.87,1.51,1.04)
    panel(r,2,.39,.87,2.65,.33)
  }
  {
    // 1016 冬季均匀深影，按窄间单片金属盖推算。
    const r=lots[1016],q=[r[1],r[2],r[3],r[0]]
    plane(cut(q,0,4.6),cut(q,1,4.24),0x8c9095,0x9c9890,true,'metal')
    panel(r,2,.21,.76,.09,2.79,0x676964,'louver');panel(r,2,.21,.76,3.11,.51)
  }
  {
    // 1256 两季深影，1.9m进深，窄长平盖及内收压边，不按影色涂绿。
    const r=lots[1256]
    shop.extrude('concrete',r,0,4.38,0x878581)
    shop.extrude('dustCover',r,4.38,.12,0x6e7470,'roof')
    for(const t of [.09,.45,.91])shop.extrude('metal',[...cut(r,t,0),...cut(r,t+.012,0).reverse()].map(([x,z])=>[x,z]),4.5,.1,0x838780,'roof')
    for(const x of [.16,.57])panel(r,2,x,x+.26,2.66,.6,0x525956,'louver')
  }
  {
    // 1268 原孔贯通；四翼分别向内院缓落，内外角一一对应，不跨庭封盖。
    const r=lots[1268],inner=[court[3],court[2],court[1],court[0]]
    for(let i=0;i<4;i++){
      const j=(i+1)%4,a=[...r[i],12.7],b=[...r[j],12.7],c=[...inner[j],11.94],d=[...inner[i],11.94]
      wall(a,b,0xb3a899);wall(c,d,0xa8a190)
      shop.face('dustCover',[a,b,c,d],[0x93948a,0x717972,0x858b81,0x81867d][i],'roof')
      const bays=i%2?11:9
      for(const y of [1.12,5.02,8.87]){
        for(let k=0;k<bays;k++){
          if(i===2&&y<2&&k>=3&&k<=5)continue
          panel(r,i,(k+.21)/bays,(k+.79)/bays,y,1.94)
        }
        for(const x of [.07,.3,.53,.76])panel(court,i,x,x+.16,y,1.67,0x566261)
        panel(r,i,.018,.982,y+2.24,.16,0xcdc6b8,'stone')
      }
    }
    for(const x of [.35,.455,.56])panel(r,2,x,x+.09,.05,3.16,0x3e5052,'shopfront')
  }
  {
    // 1304 夏季树冠，冬季西暗东亮；两端收山，东侧短脊。
    const r=lots[1304],a=[...lerp(r[0],r[3],.48),3.61],b=[...lerp(r[1],r[2],.48),3.61]
    const p=[...lerp(a,b,.19),4.2],q=[...lerp(a,b,.88),4.2],v=r.map(x=>[...x,3.61])
    for(let i=0;i<4;i++)wall(v[i],v[(i+1)%4],0xa49a8a)
    for(const f of [[v[0],v[1],q,p],[v[1],v[2],q],[v[2],v[3],p,q],[v[3],v[0],p]])shop.face('panTiles',f,0x747c76,'roof',f)
    for(const x of [.05,.21,.62,.78])panel(r,0,x,x+.12,.94,1.55)
    panel(r,0,.398,.52,.06,2.58,0x594437,'plain')
  }
}
