// 西单北街 1_-4_-1 • gardens7/-2_-1；990 取内嵌 survey.a（OSM contributors）。
// 原面均单环，无共墙；1026 东南侧最近约 0.2m，留素墙。双季正射只约束屋面分段及明暗，
// 高度沿用源估值，坡折、压顶、分层、门窗及色彩均推算，树遮处不指认用途。
const lots={
  498:[[-1572.6,-156.6],[-1573.1,-157],[-1573.1,-153.8],[-1572.6,-153.4],[-1570.8,-153.4],[-1569.4,-154.8],[-1569.4,-155.7],[-1570.3,-156.6]],
  546:[[-2042,-279.5],[-2034.5,-279.5],[-2034.5,-282.7],[-2042.1,-282.6]],
  690:[[-1951.9,-458],[-1929.6,-457],[-1929.6,-459.1],[-1951.8,-460.1]],
  738:[[-1914.8,-293],[-1934,-295.7],[-1934.5,-292.7],[-1915.2,-290]],
  750:[[-1910.3,-248.9],[-1904.4,-248.2],[-1904,-251.2],[-1910,-251.9]],
  762:[[-1828.9,-270.5],[-1826.9,-276.3],[-1835.1,-278.9],[-1837.1,-272.9]],
  774:[[-1802.7,-287.2],[-1800.9,-292.4],[-1816.8,-297.6],[-1818.6,-292.5]],
  990:[[-1700.9,-139.7],[-1700.6,-128.4],[-1669.7,-129.4],[-1670,-140.7]],
  1026:[[-1856.5,-9.3],[-1854.6,-13.6],[-1859.7,-16.1],[-1861.6,-11.9]],
  1038:[[-1770.1,-8.5],[-1770.5,-16.9],[-1775.8,-16.6],[-1776.1,-23],[-1785.6,-22.5],[-1784.4,2.9],[-1771.7,2.2],[-1772.1,-6.2],[-1778.4,-5.9],[-1778.5,-8]],
  1218:[[-1539.5,-488],[-1550.2,-487.7],[-1550.2,-485.7],[-1539.4,-486]],
  1290:[[-2043.5,-123.6],[-2049.2,-125.3],[-2051.7,-116.6],[-2046,-115]],
  1302:[[-1918.8,-135.4],[-1902.5,-135.8],[-1902.6,-145.4],[-1919,-145.1]]
}
export const bounds=Object.values(lots).map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const views={
  xn6b498:['折角小屋','西城区','西单北大街',116.37242105,39.91539687,142,13,46,2],
  xn6b546:['西侧短排','西城区','西单北大街',116.36696023,39.91653166,192,17,47,2],
  xn6b690:['北沿狭长房','西城区','西单北大街',116.36810175,39.91812937,158,29,51,2],
  xn6b738:['斜巷分段排房','西城区','西单北大街',116.36829006,39.91663703,193,28,52,2],
  xn6b750:['斜巷小间','西城区','西单北大街',116.36849357,39.91625246,165,14,46,2],
  xn6b762:['树下方院房','西城区','西单北大街',116.3693731,39.91647402,153,19,49,2],
  xn6b774:['斜街长脊房','西城区','西单北大街',116.36963392,39.91663343,182,26,45,2],
  xn6b990:['南街住宅长楼','西城区','西单北大街',116.37108889,39.91521224,204,47,43,5],
  xn6b1026:['南口小屋','西城区','西单北大街',116.36906784,39.91411438,286,14,51,2],
  xn6b1038:['南沿凹口楼','西城区','西单北大街',116.36999649,39.91408826,119,46,48,7],
  xn6b1218:['北端窄屋','西城区','西单北大街',116.37273216,39.91838424,201,19,55,2],
  xn6b1290:['西界浅顶房','西城区','西单北大街',116.36685146,39.91508165,149,19,48,2],
  xn6b1302:['南院树下横房','西城区','西单北大街',116.36845263,39.91526448,170,28,50,2]
}
export const modeled=[
  ['xn6b498',['gardens7/-2_-1/498']],['xn6b546',['gardens7/-2_-1/546']],
  ['xn6b690',['gardens7/-2_-1/690']],['xn6b738',['gardens7/-2_-1/738']],
  ['xn6b750',['gardens7/-2_-1/750']],['xn6b762',['gardens7/-2_-1/762']],
  ['xn6b774',['gardens7/-2_-1/774']],['xn6b990',[257209897]],
  ['xn6b1026',['gardens7/-2_-1/1026']],['xn6b1038',['gardens7/-2_-1/1038']],
  ['xn6b1218',['gardens7/-2_-1/1218']],['xn6b1290',['gardens7/-2_-1/1290']],
  ['xn6b1302',['gardens7/-2_-1/1302']]
]
const mix=([x,z],[X,Z],t)=>[x+(X-x)*t,z+(Z-z)*t]
const at=(p,h)=>[...p,h]
const inset=(r,c,k)=>r.map(p=>mix(p,c,k))
export function draw(shop){
  const {face,band,extrude,cap}=shop
  const wall=(r,y,h,c)=>extrude('concrete',r,y,h,c)
  const deck=(r,y,h,c)=>extrude('plain',r,y,h,c,'roof')
  const slope=(p,c)=>face('plain',p,c,'roof')
  // Free elevations only. Frames and glazing sit 12/20 mm off the wall.
  function light(r,i,u,v,y,h,door=false){
    const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
    const p=(t,d,l)=>[a[0]+dx*t-dz*d/len,a[1]+dz*t+dx*d/len,l]
    band('plain',p(u,.012,y),p(v,.012,y),h,door?0x524b40:0xd2cbbb)
    const m=.075/len
    band('glass',p(u+m,.02,y+(door?.8:.09)),p(v-m,.02,y+(door?.8:.09)),h-(door?.92:.18),0x485859)
  }
  // Connect explicitly placed eaves to a smaller upper ring.
  function skirt(r,s,y,h,c){
    r.forEach((a,i)=>{
      const j=(i+1)%r.length
      slope([at(a,y),at(r[j],y),at(s[j],h),at(s[i],h)],c)
    })
  }
  {
    const r=lots[498],top=inset(r,[-1571.6,-155.1],.54)
    wall(r,0,.45,0x76736a);wall(r,.45,3.24,0xabaa98)
    skirt(r,top,3.69,4.49,0x575f5c);deck(top,4.49,.11,0x777b74)
    light(r,3,.19,.82,.08,2.46,true);light(r,4,.1,.9,1.06,1.66);light(r,6,.11,.89,1.06,1.66)
  }
  {
    // 546: low south edge, continuous fall from the rear.
    const r=lots[546],[a,b,c,d]=r
    wall(r,0,3.87,0xaba698)
    face('concrete',[at(b,3.87),at(c,3.87),at(c,4.5)],0xaba698)
    face('concrete',[at(d,3.87),at(a,3.87),at(d,4.5)],0xaba698)
    band('plain',at(c,3.87),at(d,3.87),.63,0x979889)
    slope([at(a,3.87),at(b,3.87),at(c,4.5),at(d,4.5)],0x616c68)
    band('plain',at(c,4.5),at(d,4.5),.1,0x505858,'roof')
    light(r,0,.07,.24,.06,2.6,true);light(r,0,.32,.6,1,1.62);light(r,0,.66,.94,1,1.62)
  }
  {
    const r=lots[690],[a,b,c,d]=r
    wall(r,0,3.98,0xb5aca1)
    for(const [u,v,h,col] of [[0,.29,.62,0xaaa9a1],[.29,.83,.28,0x827e78],[.83,1,.41,0x96948d]]){
      deck([mix(a,b,u),mix(a,b,v),mix(d,c,v),mix(d,c,u)],3.98,h,col)
    }
    for(const x of [.03,.158,.85])light(r,0,x,x+.108,.08,2.9,true)
    for(const x of [.33,.45,.57,.69])light(r,0,x,x+.095,1.93,.91)
  }
  {
    const r=lots[738],[a,b,c,d]=r,e=mix(a,b,.326),f=mix(d,c,.326)
    const east=[a,e,f,d],west=[e,b,c,f]
    wall(east,0,3.85,0x918b81);deck(east,3.85,.24,0x6b6963)
    wall(west,0,4.19,0xbcb3a6);deck(west,4.19,.17,0xa19892)
    deck([e,b,mix(b,c,.09),mix(e,f,.09)],4.36,.24,0x827c79)
    light(east,2,.13,.73,.05,2.87,true)
    for(const x of [.04,.24,.44,.64])light(west,2,x,x+.15,.87,1.96)
    light(west,2,.84,.95,.04,2.75,true)
  }
  {
    const r=lots[750],[a,b,c,d]=r,p=at(mix(a,d,.64),4.6),q=at(mix(b,c,.64),4.6)
    wall(r,0,3.83,0xb2ad9e)
    slope([at(a,3.83),at(b,3.83),q,p],0x68726a);slope([p,q,at(c,3.83),at(d,3.83)],0x555e5c)
    face('plain',[at(b,3.83),at(c,3.83),q],0xa09b8c);face('plain',[at(d,3.83),at(a,3.83),p],0xa09b8c)
    light(r,0,.09,.52,.92,1.79);light(r,0,.64,.89,.06,2.66,true);light(r,1,.27,.72,1.8,.85)
  }
  {
    const r=lots[762],s=inset(r,[-1830.1,-274.7],.32)
    wall(r,0,3.61,0xbeb39e);deck(r,3.61,.16,0x585951)
    skirt(r,s,3.77,4.41,0x848375);deck(s,4.41,.19,0x969388)
    light(r,3,.08,.31,1,1.73);light(r,3,.42,.58,.07,2.7,true);light(r,3,.68,.91,1,1.73)
    light(r,0,.28,.75,1.57,1.1)
  }
  {
    const r=lots[774],[a,b,c,d]=r,p=at(mix(mix(d,c,.48),mix(a,b,.48),.125),4.6),q=at(mix(mix(d,c,.48),mix(a,b,.48),.89),4.6)
    wall(r,0,.59,0x817b70);wall(r,.59,2.85,0xc6bcaa);deck(r,3.44,.15,0x64615c)
    const [A,B,C,D]=r.map(x=>at(x,3.59))
    slope([D,A,q,p],0x99948d);slope([A,B,q],0x7d7974);slope([B,C,p,q],0x757371);slope([C,D,p],0x85847d)
    for(const x of [.035,.216,.566,.783])light(r,3,x,x+.143,.78,1.94)
    light(r,3,.405,.514,.03,2.78,true)
  }
  {
    const r=lots[990],[a,b,c,d]=r
    wall(r,0,.48,0x847e74);wall(r,.48,9.23,0xc3b9a8)
    for(const y of [3.27,6.41])for(let i=0;i<4;i++){
      const p=r[i],q=r[(i+1)%4],dx=q[0]-p[0],dz=q[1]-p[1],k=.018/Math.hypot(dx,dz)
      band('plain',[p[0]-dz*k,p[1]+dx*k,y],[q[0]-dz*k,q[1]+dx*k,y],.17,0x968d80)
    }
    for(const y of [0,3.14,6.28]){
      for(let i=0;i<12;i++){
        const x=.019+i*.081
        if(i===3||i===9)light(r,1,x,x+.044,y+.06,y?2.28:2.81,!y)
        else light(r,1,x,x+.061,y+.89,1.79)
        light(r,3,x,x+.047,y+1.15,1.45)
      }
      for(const i of [0,2])for(const x of [.15,.65])light(r,i,x,x+.17,y+1.04,1.59)
    }
    deck(r,9.71,.29,0x858983)
    const inner=inset(r,[-1685.3,-134.6],.035)
    extrude('plain',r,10,.32,0xb0aaa0,'roof',[[...inner].reverse()])
    for(const x of [.245,.731])deck([mix(a,d,x),mix(b,c,x),mix(b,c,x+.105),mix(a,d,x+.105)].map(p=>mix(p,[-1685,-135],.12)),10,.6,0x737a76)
  }
  {
    const r=lots[1026],[a,b,c,d]=r
    wall(r,0,4.05,0xaca696);deck(r,4.05,.22,0x586764)
    deck([mix(a,b,.64),b,c,mix(d,c,.64)],4.27,.33,0x82877f)
    light(r,2,.19,.76,1.28,1.5);light(r,1,.07,.28,.08,2.55,true);light(r,1,.38,.85,1.12,1.51)
  }
  {
    // 1038: the east slot is open through all four levels, including the coping.
    const r=lots[1038]
    wall(r,0,3.45,0x9a9083);wall(r,3.45,9.88,0xc8c1b3)
    for(const y of [0,3.45,6.67,9.89]){
      for(const x of [.055,.29,.525,.76])light(r,5,x,x+.17,y+.83,1.84)
      for(const i of [0,6])for(const x of [.09,.39,.69])light(r,i,x,x+.205,y+.96,1.71)
      for(const x of [.04,.15,.26,.48,.59,.7,.81,.91])light(r,4,x,x+.061,y+1,1.56)
      light(r,4,.355,.422,y+.12,2.73,!y);light(r,3,.23,.76,y+1.59,1.03)
    }
    deck(r,13.33,.26,0x949690)
    const hole=[[-1770.42,-8.8],[-1770.8,-16.58],[-1776.09,-16.28],[-1776.39,-22.68],[-1785.28,-22.22],[-1784.11,2.58],[-1772.02,1.92],[-1772.39,-5.88],[-1778.69,-5.58],[-1778.82,-8.28]]
    extrude('plain',r,13.59,.41,0xb7b5aa,'roof',[hole.reverse()])
    deck([[-1783,-9],[-1779.6,-9.2],[-1779.8,-14],[-1783.2,-13.8]],13.59,.33,0x757871)
  }
  {
    const r=lots[1218],[a,b,c,d]=r
    wall(r,0,3.95,0x948f81);deck(r,3.95,.32,0x515d59)
    for(const t of [.05,.36,.67,.93])deck([mix(a,b,t),mix(a,b,t+.025),mix(d,c,t+.025),mix(d,c,t)],4.27,.33,0x6e7771)
    for(const x of [.08,.39,.7])light(r,2,x,x+.217,2.27,.72)
    light(r,3,.18,.81,.09,2.52,true)
  }
  {
    const r=lots[1290],[a,b,c,d]=r
    wall(r,0,3.99,0xc6bbae);deck(r,3.99,.26,0xdad8d4)
    for(const t of [.06,.26,.46,.66,.86])deck([mix(a,b,t),mix(a,b,t+.025),mix(d,c,t+.025),mix(d,c,t)],4.25,.12,0xf0edeb)
    deck([a,b,mix(b,c,.045),mix(a,d,.045)],4.25,.35,0xbab7b0)
    light(r,2,.12,.44,.07,2.93,true);light(r,2,.53,.88,1.2,1.76)
    for(const x of [.07,.36,.65])light(r,3,x,x+.22,1.35,1.5)
  }
  {
    const r=lots[1302],[a,b,c,d]=r
    wall(r,0,3.29,0xaa9e8c);deck(r,3.29,.18,0x605f58)
    const s=[mix(a,d,.38),mix(b,c,.38),mix(b,c,.57),mix(a,d,.57)]
    slope([at(a,3.47),at(b,3.47),at(s[1],4.1),at(s[0],4.1)],0x777973)
    slope([at(s[3],4.1),at(s[2],4.1),at(c,3.47),at(d,3.47)],0x626865)
    for(const i of [1,3])face('plain',[at(r[i],3.47),at(r[(i+1)%4],3.47),at(s[(i+1)%4],4.1),at(s[i],4.1)],0xa69e8d)
    deck(s,4.1,.1,0x8a8b80)
    for(const x of [.04,.205,.37,.76])light(r,0,x,x+.135,.91,1.69)
    light(r,0,.55,.7,.06,2.68,true);light(r,1,.27,.68,1.65,.92)
  }
}
