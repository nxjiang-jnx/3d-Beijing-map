// 西单北街。源面 dm；2/deck 和 4/low 均为估高。双季四分位只约束
// 明暗幅度，不提供位置；退台、分缝、女儿墙、层数及临街门窗均为推算。
// 低房按横断面采样，不把季节阴影当作屋脊。所有上层沿原边插值。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
function patch([a,b,c,d],l,r,s,t){
  const p=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v)
  return [p(l,s),p(r,s),p(r,t),p(l,t)]
}

// 仅提供单块实体、屋面板和墙面局部坐标。共墙仍封边但不画饰面。
function tools(g,[,h,,form,[r,b,c],,mask,dm]){
  const p=[]
  for(let i=0;i<dm.length;i+=2)p.push([dm[i]/10,dm[i+1]/10])
  const tint=k=>(r+k)*65536+(b+k)*256+c+k
  const mass=(q,y,top,col)=>g.extrude(form==='low'?'hutongBrick':'stone',q,y,top-y,col,'building')
  function slab(q,y,top,k){
    g.extrude('dustCover',q,y,top-y,tint(k),'roof')
  }
  function strip(i,l,r,y,height,col,d=.015){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz)
    const at=t=>[a[0]+dx*t-dz*d/w,a[1]+dz*t+dx*d/w,y]
    g.band('plain',at(l),at(r),height,col,'building')
  }
  function lights(i,l,r,n,ys,height,fill=.62,glass=0x50626b){
    const step=(r-l)/n
    for(const y of ys)for(let j=0;j<n;j++){
      const x=l+(j+.5)*step,w=step*fill/2
      strip(i,x-w,x+w,y,height,glass,.027)
      strip(i,x-.012*step,x+.012*step,y,height,0xb5afa2,.042)
      strip(i,x-w,x+w,y-.085,.09,0x948d80,.05)
    }
  }
  return {h,p,mass,slab,strip,lights}
}

function diagonal(g,row){
  // 980: 90/114/136 → 82/98/123，树冠25%，斜条北端退层。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,13.3,0xbeb8a9)
  slab(p,13.3,13.48,-17)
  mass(patch(p,0,.79,0,1),13.48,h-.32,0xd0c9b9)
  slab(patch(p,0,.79,0,1),h-.32,h,4)
  strip(0,.12,.235,.08,3.04,0x453e36)
  strip(0,.09,.26,3.13,.29,0x8b7967,.06)
  lights(0,.27,.96,6,[.67],2.25,.82)
  lights(0,.03,.97,9,[4,7.23,10.43],1.95)
  lights(0,.04,.75,6,[14.1],1.52,.76)
  lights(2,.05,.95,8,[1,4.2,7.4,10.6],1.6,.48)
  lights(3,.14,.86,2,[1,4,7.2,10.4,14],1.74)
  for(const y of [2,5.2,8.4,11.6])strip(1,.38,.62,y,1.29,0x475252)
}

function bridge(g,row){
  // 512: 121/135/151 → 75/84/128。两侧长翼夹短连廊，南北凹口均不封。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  const east=[p[0],p[1],p[2],p[3],p[10],p[11]]
  const west=[p[4],p[5],p[6],p[7],p[8],p[9]]
  const link=[p[3],p[4],p[9],p[10]]
  mass(p,0,11.18,0xcdc5b6)
  slab(west,11.18,h-.36,-4)
  slab(east,11.18,h,14)
  slab(link,11.18,11.42,-24)
  slab(patch(link,.08,.92,.33,.6),11.42,11.58,2)
  for(const i of [0,6])lights(i,.03,.97,8,[.85,3.72,6.57,9.4],1.48,.56)
  for(const i of [2,4,7,11])lights(i,.08,.92,3,[.83,3.72,6.57,9.4],1.51,.75)
  for(const i of [1,5])lights(i,.12,.88,2,[1,4,7,9.8],1.19)
  lights(3,.06,.94,4,[1.1,4.1,7.1,9.7],1.08)
  lights(9,.08,.92,3,[3.58,6.45,9.32],1.68,.88)
  strip(9,.31,.69,.04,2.66,0x394951)
  strip(9,.493,.507,.04,2.66,0xbdbab1,.045)
  for(const i of [8,10])strip(i,.27,.73,.9,1.64,0x58666d)
}

function longGallery(g,row){
  // 842: 135/149/153 → 104/163/184。南向长廊，浅顶分成两段，中部高跨。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,10.92,0xcad0cd)
  slab(p,10.92,11.16,-15)
  slab(patch(p,.008,.44,.04,.96),11.16,11.5,9)
  slab(patch(p,.56,.992,.04,.96),11.16,11.5,15)
  slab(patch(p,.45,.55,0,1),11.16,h,26)
  for(const [a,b] of [[.012,.44],[.56,.988]]){
    lights(0,a,b,10,[.6],2.6,.84)
    lights(0,a,b,13,[4.41,7.81],2,.68)
    strip(0,a,b,3.44,.36,0x787f79,.055)
  }
  for(const y of [.12,4,7.48])lights(0,.453,.547,3,[y],3,.94,0x394f58)
  lights(2,.02,.98,26,[1.1,4.6,8],1.44,.46)
  for(const i of [1,3])strip(i,.39,.61,1.21,8.32,0x516775)
}

function eastStair(g,row){
  // 917: 135/148/183 → 88/98/137。连续基座、偏东梯间及纵向亮带。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,10.57,0xd2cabb)
  slab(p,10.57,10.96,-9)
  slab(patch(p,.03,.79,.56,.85),10.96,11.15,24)
  mass(patch(p,.81,.89,.12,.91),10.96,h,0xb3afa5)
  for(const i of [0,2]){
    lights(i,.025,.975,22,[4.28,7.56],1.91,.71)
    strip(i,.02,.98,6.66,.13,0x93897e)
  }
  lights(0,.02,.8,13,[.54],2.76,.85)
  strip(0,.817,.881,.06,3.15,0x44433e)
  lights(0,.89,.988,2,[.78],2.28)
  lights(2,.04,.96,21,[1.22],1.24,.43)
  lights(1,.08,.92,3,[.62,4,7.4],2.29,.81)
  lights(3,.25,.75,2,[2.37,5.7,9],1.07)
}

function trapezoid(g,row){
  // 958: 124/141/158 → 106/131/164。2边共墙，顶层仅在两条街面内收。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,7.62,0xc7ae98)
  slab(p,7.62,7.89,-19)
  const upper=patch(p,.13,1,.18,1)
  mass(upper,7.89,10.84,0xd6cbbb)
  slab(upper,10.84,h,9)
  strip(0,.055,.204,.07,3.18,0x3e3934)
  lights(0,.23,.96,5,[.45],2.76,.87)
  lights(0,.04,.96,7,[4.61],2.18,.65)
  lights(1,.05,.95,4,[.66,4.53],2.44,.8)
  lights(1,.24,.96,4,[8.58],1.66)
  lights(3,.07,.93,5,[1,4.8],1.64,.48)
  strip(3,.72,.88,.16,.64,0x776555)
}

function twinBays(g,row){
  // 835: 123/140/150 → 77/85/135。南面双门厅，顶面两块错深盖板。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,8.82,0xc8b09f)
  slab(p,8.82,9.01,-22)
  slab(patch(p,0,.49,0,.91),9.01,h,1)
  slab(patch(p,.51,1,.12,1),9.01,9.36,13)
  for(const a of [.05,.55]){
    strip(2,a,a+.12,.05,2.88,0x49392e)
    lights(2,a+.14,a+.41,2,[.68],2.23,.9)
    strip(2,a,a+.41,3.12,.31,0x8a7060,.051)
  }
  lights(2,.04,.96,6,[4.15,6.74],1.55,.79)
  lights(0,.04,.96,7,[1,4.23,6.81],1.47,.52)
  for(const i of [1,3])lights(i,.2,.8,2,[1.6,4.75,7.4],.96)
}

function paleHall(g,row){
  // 828: 141/152/193 → 90/114/170。浅色高窗厅，背侧窄低跨。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,6.77,0xd9cdba)
  slab(p,6.77,7.04,-27)
  const hall=patch(p,0,1,.26,1)
  mass(hall,7.04,8.29,0xc4bdb0)
  slab(hall,8.29,h,15)
  lights(2,.03,.69,5,[.99],4.56,.66,0x546166)
  strip(2,.72,.91,.06,3.46,0x403d35)
  strip(2,.72,.91,3.73,1.82,0x6a7678)
  lights(2,.03,.97,10,[7.36],.59,.83)
  lights(0,.04,.96,9,[4.54],1.37,.56)
  lights(1,.32,.94,2,[1.14],4.2,.77)
  strip(3,.14,.42,.06,2.5,0x564d44)
}

function narrowLane(g,row){
  // 558: 116→133 / 115→130，向共墙渐亮，低坡以三个缓升面层推算。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,5.12,0xb4aca0)
  slab(patch(p,0,1,0,.34),5.12,5.28,-6)
  slab(patch(p,0,1,.34,.72),5.12,5.38,1)
  slab(patch(p,0,1,.72,1),5.12,h,9)
  strip(0,.43,.57,.06,2.65,0x553e31)
  for(const l of [.04,.59])lights(0,l,l+.37,2,[.81],1.86,.76,0x424d4a)
  lights(0,.06,.94,6,[3.53],.8,.85)
  lights(3,.1,.9,3,[1.13],1.48,.54)
  strip(1,.24,.76,3.21,.79,0x526060)
}

function shadedEnd(g,row){
  // 884: 六月128~140末端109，十二月62~64，冠盖27%；不按暗端落坡。
  const {h,p,mass,slab,strip,lights}=tools(g,row)
  mass(p,0,5.04,0xaaa79a)
  slab(p,5.04,5.26,-3)
  slab(patch(p,.03,.97,.04,.81),5.26,h,5)
  strip(2,.09,.32,.08,3.22,0x57473a)
  strip(2,.201,.209,.08,3.22,0x94806d,.036)
  lights(2,.36,.96,4,[1.16],1.97,.65,0x495656)
  strip(2,.07,.96,3.61,.21,0x776553,.048)
  lights(0,.1,.89,4,[2.72],1.07,.81)
  lights(3,.15,.85,2,[.98],2.24,.76)
  strip(1,.36,.61,1.42,1.35,0x485154)
}

const designs=new Map([[980,diagonal],[512,bridge],[842,longGallery],[917,eastStair],
  [958,trapezoid],[835,twinBays],[828,paleHall],[558,narrowLane],[884,shadedEnd]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
