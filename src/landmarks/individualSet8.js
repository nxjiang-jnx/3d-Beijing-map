// 西单北街 gardens7/-2_-1。源高均为推算值，取作最高点。deck 的六月/十二月
// 数字是面内四分位数，不代表空间定位；low 为横断面。分段、高差、排水坡、
// 材质和临巷开口均为推算，不把季节阴影解释成实测脊线。仅用原面内的屋面。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
const at=(p,h)=>[...p,h]

// 只提供单面、单段及窗列笔触；按原边序检查共墙，包括折进院内的短边。
function tools(g,[,h,,,[r,b,c],,mask,dm]){
  const p=[]
  for(let i=0;i<dm.length;i+=2)p.push([dm[i]/10,dm[i+1]/10])
  const tone=d=>(r+d)*65536+(b+d)*256+c+d
  const deck=(ring,y,d=0)=>g.cap('dustCover',ring,y,tone(d),'roof')
  const slope=(points,d)=>g.face('dustCover',points,tone(d),'roof',points)
  function wall(a,b,y,color,base=0,texture='stone'){
    const w=Math.hypot(b[0]-a[0],b[1]-a[1])
    g.band(texture,at(a,base),at(b,base),y-base,color,base?'roof':'building',w,y-base)
  }
  function strip(i,l,r,y,height,color,d=.026){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],k=d/Math.hypot(dx,dz)
    const point=t=>[a[0]+dx*t-dz*k,a[1]+dz*t+dx*k,y]
    g.band('plain',point(l),point(r),height,color,'building')
  }
  function windows(i,l,r,n,levels,width,height,glass=0x506369){
    const step=(r-l)/n
    for(const y of levels)for(let j=0;j<n;j++){
      const m=l+(j+.5)*step,w=width*step/2
      strip(i,m-w,m+w,y,height,glass)
      strip(i,m-.009*step,m+.009*step,y,height,0xb5b4aa,.043)
      strip(i,m-w,m+w,y-.08,.08,0x918b80,.054)
    }
  }
  return {p,h,deck,slope,wall,strip,windows}
}

function eastLanding(g,row){
  // 517 116/127/181 vs 66/78/93：夏季离散大，短端只做小幅抬升。
  const {p:[a,b,c,d],h,wall,deck,strip,windows}=tools(g,row)
  const u=mix(a,b,.21),v=mix(d,c,.21),e=h-.38
  for(const [s,t] of [[u,b],[b,c],[c,v]])wall(s,t,e,0xc4bba8)
  for(const [s,t] of [[v,d],[d,a],[a,u]])wall(s,t,h,0xb0aa9c)
  wall(u,v,h,0x908878,e)
  deck([u,b,c,v],e,-3); deck([a,u,v,d],h,13)
  const floors=[1,4.36,7.72,11.08]
  windows(0,.23,.98,9,floors,.68,1.91)
  windows(2,.02,.77,6,floors,.83,1.68)
  windows(1,.06,.94,3,floors,.49,1.81)
  for(const i of [0,2])strip(i,i===0?.07:.89,i===0?.13:.95,1.4,11.63,0x48595a)
  windows(3,.08,.92,2,floors.slice(1),.78,2.04)
  strip(3,.27,.73,.08,2.87,0x394749); strip(3,.19,.81,3,.34,0x897964)
}

function doubleNotch(g,row){
  // 505 109/127/142 vs 71/79/123。两侧深进，保留南北两道凹口，腰部压低。
  const {p,h,wall,deck,strip,windows}=tools(g,row)
  const e=h-.58,w=h-.18
  for(const i of [10,11,0,1,2])wall(p[i],p[(i+1)%12],h,0xc7bda9)
  for(const i of [4,5,6,7,8])wall(p[i],p[i+1],w,0xbcb3a4)
  for(const i of [3,9])wall(p[i],p[i+1],e,0xa69d8e)
  wall(p[3],p[10],h,0x958e83,e); wall(p[9],p[4],w,0x958e83,e)
  deck([p[10],p[11],...p.slice(0,4)],h,7)
  deck(p.slice(4,10),w,-2); deck([p[3],p[4],p[9],p[10]],e,-12)
  const floors=[.89,3.94,6.99,10.04]
  for(const i of [0,6]){
    windows(i,.02,.39,3,floors,.63,1.69)
    windows(i,.47,.98,4,floors,.66,1.69)
    strip(i,.408,.451,.62,11.2,0x92846e)
  }
  for(const i of [1,7,11,5])windows(i,.05,.95,3,floors,.71,1.52)
  for(const i of [2,3,4])windows(i,.05,.95,4,floors,.59,1.62)
  windows(9,.04,.96,4,floors.slice(1),.84,1.43,0x425457)
  strip(9,.32,.68,.05,2.52,0x423b34); strip(9,.14,.86,2.64,.24,0x8f7963)
}

function blindReturn(g,row){
  // 913 140/142/145 vs 139/142/148：整片等色平顶，南折边 1、2 均封闭。
  const {p,h,wall,deck,strip,windows}=tools(g,row)
  for(let i=0;i<5;i++)wall(p[i],p[(i+1)%5],h,0xd1cabc)
  const [a,b,,c,d]=p
  const centre=mix(mix(a,c,.5),mix(b,d,.5),.5),inner=p.map(v=>mix(v,centre,.038))
  for(let i=0;i<5;i++){
    const j=(i+1)%5
    deck([p[i],p[j],inner[j],inner[i]],h,3)
    wall(inner[j],inner[i],h,0x898983,h-.24)
  }
  deck(inner,h-.24)
  for(const y of [1,3.88,6.76,9.64]){
    windows(3,.02,.98,15,[y],.73,1.59)
    for(const l of [.02,.37,.72])windows(0,l,l+.26,4,[y],.69,1.66)
    strip(0,.305,.344,y-.52,2.24,0x67716e)
  }
  windows(4,.04,.96,4,[3.88,6.76,9.64],.59,1.64)
  strip(4,.09,.49,.05,2.48,0x424c4c); strip(4,.51,.91,.72,1.81,0x516165)
  strip(4,.06,.94,2.58,.29,0x998c78)
}

function longGallery(g,row){
  // 872 123/140/149 vs 131/161/182：长条三段，中央高跨，两处穿廊口推算。
  const {p:[a,b,c,d],h,wall,deck,strip,windows}=tools(g,row)
  const u=mix(a,b,.39),v=mix(d,c,.39),s=mix(a,b,.61),t=mix(d,c,.61),e=h-.33
  for(const [l,r] of [[v,d],[d,a],[a,u],[s,b],[b,c],[c,t]])wall(l,r,e,0xbebcb0)
  wall(u,s,h,0xaca99e); wall(t,v,h,0xaca99e)
  wall(v,u,h,0x858784,e); wall(s,t,h,0x858784,e)
  deck([a,u,v,d],e,-6); deck([u,s,t,v],h,14); deck([s,b,c,t],e,2)
  const floors=[1.07,4.78,8.49]
  for(const i of [0,2]){
    for(const l of [.012,.624])windows(i,l,l+.364,10,floors,.74,2.01)
    for(const y of [3.41,7.12,10.83])strip(i,.012,.988,y,.17,0xe1ddd1,.066)
    windows(i,.4,.6,6,floors.slice(1),.86,2.27,0x405a65)
    for(const l of [.404,.541])strip(i,l,l+.055,.06,3.06,0x374246)
    windows(i,.464,.536,2,[1.07],.74,2.01)
  }
  for(const i of [1,3])windows(i,.27,.73,2,floors,.49,1.89)
}

function narrowSpine(g,row){
  // 911 64/72/115 vs 63/67/81：窄暗屋面，沿纵向留低带，不按亮斑添楼层。
  const {p:[a,b,c,d],h,wall,deck,strip,windows}=tools(g,row)
  const u=mix(a,d,.74),v=mix(b,c,.74),e=h-.21
  wall(a,b,h,0xafa995); wall(b,v,h,0xafa995); wall(u,a,h,0xafa995)
  wall(v,c,e,0x959689); wall(c,d,e,0x959689); wall(d,u,e,0x959689)
  wall(v,u,h,0x62665e,e)
  deck([a,b,v,u],h,-5); deck([u,v,c,d],e,9)
  windows(2,.025,.975,16,[1.56,5.2,8.84],.55,1.21)
  for(const l of [.02,.36,.7]){
    windows(0,l,l+.28,4,[4.64,8.25],.85,2.13,0x405756)
    strip(0,l,l+.28,3.64,7.28,0x877f71,.012)
  }
  windows(0,.17,.98,10,[.93],.69,2.08)
  strip(0,.026,.146,.1,2.98,0x443e32); strip(0,.026,.146,2.39,.58,0x536865,.05)
  windows(1,.16,.67,2,[1.14,4.81,8.48],.62,1.83)
  strip(3,.44,.68,1,9.16,0x596361)
}

function hookedYard(g,row){
  // 704 122/137/151 vs 90/120/153：保留 3–7 回钩，不在共墙 1、3 开窗。
  const {p,h,wall,deck,strip,windows}=tools(g,row)
  const u=mix(p[0],p[1],.396),e=h-.48
  wall(p[0],u,h,0xc6b9aa); wall(u,p[1],e,0xb8af9f)
  for(let i=1;i<7;i++)wall(p[i],p[i+1],e,0xb8af9f)
  for(let i=7;i<10;i++)wall(p[i],p[(i+1)%10],h,0xc6b9aa)
  wall(u,p[7],h,0x8b8476,e)
  deck([u,...p.slice(1,8)],e,-6); deck([p[0],u,...p.slice(7)],h,10)
  const floors=[1,4.21,7.42]
  windows(0,.017,.377,4,floors,.82,2.02)
  windows(0,.42,.98,8,floors,.55,1.65)
  windows(2,.04,.96,6,floors,.67,1.84)
  for(const i of [4,6,7])windows(i,.1,.9,2,[1.33,4.54,7.75],.55,1.31)
  for(const i of [8,9]){
    windows(i,.04,.96,5,floors.slice(1),.77,1.89)
    strip(i,.035,.965,2.96,.38,0x806c56)
  }
  windows(8,.04,.96,4,[.71],.86,2.14)
  strip(9,.06,.28,.03,2.81,0x424745); windows(9,.32,.96,3,[.71],.86,2.14)
}

function splayedEnd(g,row){
  // 825 106/125/140 vs 87/112/138。南面共墙，斜分短端平台。
  const {p:[a,b,c,d],h,wall,deck,strip,windows}=tools(g,row)
  const u=mix(a,b,.73),v=mix(d,c,.64),e=h-.37
  wall(a,u,h,0xc2b9a9); wall(v,d,h,0xc2b9a9); wall(d,a,h,0xc2b9a9)
  wall(u,b,e,0xada796); wall(b,c,e,0xada796); wall(c,v,e,0xada796)
  wall(u,v,h,0x8e897e,e)
  deck([a,u,v,d],h,4); deck([u,b,c,v],e,-10)
  windows(0,.03,.69,5,[1.04,5.01],.84,2.37)
  windows(0,.76,.97,2,[4.85],.72,2.08)
  strip(0,.762,.965,.07,3.24,0x57544b)
  for(const y of [.76,1.45,2.14,2.83])strip(0,.762,.965,y,.06,0x948e83,.046)
  windows(1,.08,.92,3,[1.42,5.29],.56,1.54)
  windows(3,.04,.96,4,[5.01],.77,2.37)
  strip(3,.08,.91,.24,3.11,0x445a61); strip(3,.39,.59,.05,3.3,0x343e41,.049)
}

function singleFall(g,row){
  // 518 横断 138…144 / 84…85，未见稳定屋脊；向西缓落。
  const {p:[a,b,c,d],h,wall,slope,strip,windows}=tools(g,row)
  const e=h-.24
  wall(a,b,e,0xb8ad97,0,'hutongBrick'); wall(c,d,h,0xb8ad97,0,'hutongBrick')
  for(const [s,t,k] of [[b,c,c],[d,a,d]]){
    wall(s,t,e,0xb8ad97,0,'hutongBrick')
    g.face('plain',[at(s,e),at(t,e),at(k,h)],0x958977,'building')
  }
  slope([at(a,e),at(b,e),at(c,h),at(d,h)],0)
  windows(0,.06,.94,5,[1.35],.62,1.78)
  windows(2,.04,.64,3,[.77],.84,2.42,0x475652)
  strip(2,.69,.93,.06,3.13,0x594235); strip(2,.8,.817,.06,3.13,0x95775c,.045)
  strip(2,.04,.93,3.45,.26,0x775d46)
  windows(3,.18,.82,3,[3.72],.67,.81)
}

function shallowDrain(g,row){
  // 817 166/144/136/136/137/148/168，冬季北缘仍亮、中心变化；浅内排水推算。
  const {p:[a,b,c,d],h,wall,slope,strip,windows}=tools(g,row)
  const u=mix(a,d,.46),v=mix(b,c,.46),e=h-.16
  wall(a,b,h,0xccbda7,0,'hutongBrick'); wall(c,d,h,0xccbda7,0,'hutongBrick')
  for(const [s,m,t] of [[b,v,c],[d,u,a]]){
    wall(s,t,e,0xbaaa94,0,'hutongBrick')
    g.face('plain',[at(s,e),at(m,e),at(s,h)],0xa59682,'building')
    g.face('plain',[at(m,e),at(t,e),at(t,h)],0xa59682,'building')
  }
  slope([at(a,h),at(b,h),at(v,e),at(u,e)],5)
  slope([at(u,e),at(v,e),at(c,h),at(d,h)],-6)
  windows(0,.035,.965,8,[2.84],.73,1.13)
  for(const l of [.025,.595]){
    windows(2,l,l+.38,3,[.63],.87,2.53,0x435355)
    strip(2,l,l+.38,2.56,.09,0x836951,.06)
  }
  strip(2,.428,.572,.05,3.15,0x573c2e); strip(2,.496,.504,.05,3.15,0xa38b6a,.048)
  strip(2,.025,.975,3.42,.49,0x735640)
  for(const i of [1,3])windows(i,.22,.78,2,[1.38],.64,1.67)
}

const buildings=new Map([
  [517,eastLanding],[505,doubleNotch],[913,blindReturn],[872,longGallery],
  [911,narrowSpine],[704,hookedYard],[825,splayedEnd],[518,singleFall],[817,shallowDrain]
])
export const ids=[...buildings.keys()]
export function replace(shop,row){
  const draw=buildings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
