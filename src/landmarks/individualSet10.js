// 西单北街 gardens7/-2_-1 源面。沿用原高（含估高）、外环、露墙位和屋面标签。
// 1_-2_-1（1024m）六月/十二月：deck 四分位只指示明暗跨度，不定位；
// fold 七站沿短跨。下述分层、转折、脊位、材质及临街门窗均推算，树影不作院孔。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
const up=([x,z],y)=>[x,z,y]
const dist=([x,z],[u,v])=>Math.hypot(x-u,z-v)
const pane=0x46595f, dark=0x343e41

// Only geometry primitives: a vertical course, a wall panel and a run of lights.
function parts(g,[,h,,,[r,s,b],,mask,dm]){
  const p=[]
  for(let j=0;j<dm.length;j+=2)p.push([dm[j]/10,dm[j+1]/10])
  function course(ring,base,top,paint,delta=0,holes=[]){
    for(const line of [ring,...holes])line.forEach((a,i)=>{
      const end=line[(i+1)%line.length]
      g.band(base?'plain':'stone',up(a,base),up(end,base),top-base,paint,base?'roof':'building',dist(a,end),top-base)
    })
    g.cap('dustCover',ring,top,(r+delta)*65536+(s+delta)*256+b+delta,'roof',holes)
  }
  function panel(i,l,t,y,height,color,d=.023){
    if(!(mask&(1<<i)))return
    ribbon(p[i],p[(i+1)%p.length],l,t,y,height,color,d)
  }
  function lights(i,l,t,n,levels,height,fill,color=pane){
    const step=(t-l)/n,w=step*fill/2
    for(const y of levels)for(let j=0;j<n;j++){
      const x=l+(j+.5)*step
      panel(i,x-w,x+w,y,height,color)
      panel(i,x-w,x+w,y-.09,.09,0x928c80,.042)
      panel(i,x-w*.023,x+w*.023,y,height,0xb7b6ab,.035)
    }
  }
  function ribbon(a,b,l,t,y,height,color=pane,d=.024){
    const k=d/dist(a,b)
    const pt=f=>{
      const [x,z]=mix(a,b,f)
      return [x-(b[1]-a[1])*k,z+(b[0]-a[0])*k,y]
    }
    g.band('plain',pt(l),pt(t),height,color,'building')
  }
  return {p,h,course,panel,lights,ribbon}
}

// 1264 107/138/145 → 79/147/185；长条上层偏东，西端折角保留低露台。
function longTerrace(g,row){
  const {p,h,course,panel,lights,ribbon}=parts(g,row),[a,b,,d,e]=p
  const point=(x,z)=>mix(mix(a,b,x),mix(e,d,x),z)
  course(p,0,h-3.5,0xc4bcab,-19)
  course([point(.03,.1),point(.84,.1),point(.84,.8),point(.03,.8)],h-3.5,h,0xa8aba4,21)
  for(let j=0;j<18;j++){
    const x=.055+j*.042
    ribbon(point(1,.8),point(0,.8),1-x-.033,1-x,h-2.8,1.88)
  }
  lights(0,.025,.975,30,[1,4.45,7.8,11.1],1.8,.55)
  lights(3,.03,.97,23,[4.4,7.8,11.2],1.95,.85)
  for(const l of [.04,.29,.73])lights(3,l,l+.21,4,[.68],2.4,.9,dark)
  panel(3,.54,.66,.04,3.1,dark)
  for(const x of [.57,.6,.63])panel(3,x,x+.002,.04,3.1,0xc4bcab,.05)
  panel(3,.52,.68,3.18,.34,0x706c60)
  lights(4,.1,.9,3,[1,4.4,7.8,11.2],1.7,.64)
}

// 976 92/113/127 → 75/96/128；斜街内折点分出高西翼，短边不拉直。
function crookedWing(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d,e,f,j,k]=p
  const cut=mix(a,b,.54)
  course([cut,b,c,d,e,f,j],0,h,0xb4a995,6)
  course([a,cut,j,k],0,h-2.45,0xc5bba8,-17)
  lights(0,.05,.47,5,[1,4.3,7.6],1.9,.74)
  lights(0,.56,.95,6,[.92,4,7.1,10.2],1.64,.54)
  lights(3,.09,.91,4,[1,4,7,10],1.55,.5)
  lights(4,.05,.95,6,[4.25,7.3,10.35],1.62,.7)
  lights(4,.06,.68,4,[.7],2.46,.84)
  panel(4,.73,.92,.02,3.26,dark)
  panel(5,.32,.64,1.25,10.48,pane)
  for(const y of [3.7,6.8,9.9])panel(5,.3,.66,y,.22,0xb4a995,.045)
  lights(6,.08,.92,4,[.84,4.18,7.52],1.96,.72)
  lights(7,.12,.88,2,[1,4.3,7.6],1.7,.48)
}

// 514 98/128/153 → 117/143/176；窄板上设两级纵向退台。
function steppedStrip(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d]=p
  const at=(x,z)=>mix(mix(a,b,x),mix(d,c,x),z)
  course(p,0,h-1.45,0xd1c7b5,-13)
  course([at(.04,.12),at(.96,.12),at(.96,.72),at(.04,.72)],h-1.45,h-.88,0x958e80,15)
  course([at(.61,.17),at(.89,.17),at(.89,.63),at(.61,.63)],h-.88,h,0xbabbb2,27)
  lights(0,.04,.96,10,[1.3,4.8,8.3],1.56,.53)
  for(const l of [.04,.37,.7]){
    lights(2,l,l+.26,3,[4.2,7.8],2.36,.89)
    panel(2,l,l+.26,6.6,.3,0x80786c)
  }
  lights(2,.05,.63,4,[.58],2.77,.87)
  panel(2,.75,.89,.04,3.35,dark)
  panel(2,.76,.88,2.55,.72,0x708387,.04)
  for(const i of [1,3])lights(i,.34,.66,2,[1.3,4.8,8.3],1.7,.62)
}

// 1013 两季均窄分布 130/137/143、124/141/146：整片平顶，浅凹周边压顶。
function rimSlab(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d]=p
  const inner=[mix(a,c,.018),mix(b,d,.018),mix(c,a,.018),mix(d,b,.018)]
  course(p,0,h-.43,0xccc9bc,2)
  course(p,h-.43,h,0xaba899,12,[inner.reverse()])
  lights(0,.03,.97,22,[1,3.86,6.72,9.58],1.46,.49)
  for(const i of [1,3])lights(i,.15,.85,2,[1,3.86,6.72,9.58],1.6,.68)
  for(const x of [.035,.215,.57,.75])lights(2,x,x+.17,4,[.94,3.8,6.66,9.52],1.67,.72)
  panel(2,.412,.543,.05,2.64,dark)
  for(const x of [.416,.477,.536])panel(2,x,x+.004,.05,2.64,0xb6ac98,.05)
  lights(2,.41,.545,2,[3.45,6.3,9.15],2.15,.91)
}

// 516 102/129/154 → 68/76/108；U 口两端不等高，中部低连廊止于内院线。
function openCourt(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d,e,f,j,k,l,m]=p
  const west=mix(a,b,.82),east=mix(m,a,.19)
  course([west,b,c,d,e,f],0,h,0xb9ab98,12)
  course([east,a,west,f,j],0,h-3.25,0xa49b8e,-25)
  course([m,east,j,k,l],0,h-.86,0xc0b8a6,-5)
  lights(0,.08,.78,4,[1,3.6,6.2],1.42,.63)
  lights(2,.1,.9,3,[1,3.8,6.6,9.4],1.53,.55)
  lights(3,.07,.93,3,[.85,3.7,6.55,9.4],1.7,.75)
  lights(4,.18,.82,1,[1,3.8,6.6,9.4],1.55,.55)
  panel(5,.18,.5,.03,2.71,dark)
  lights(5,.53,.94,2,[.95],1.61,.8)
  lights(5,.08,.92,4,[3.48,6.11],1.68,.89)
  lights(6,.25,.75,1,[1,4.4,7.8],2,.68)
  lights(7,.07,.93,2,[1,4.4,7.8],2.04,.78)
  lights(8,.08,.92,4,[1.4,4.8,8.2],1.47,.5)
}

// 989 72/121/153 → 66/70/82；冬暗，保守处理为暗台面及偏角 L 形上层。
function elbow(g,row){
  const {p,h,course,panel,lights,ribbon}=parts(g,row),[a,b,c,d]=p
  const q=(x,z)=>mix(mix(a,b,x),mix(d,c,x),z)
  course(p,0,h-2.95,0xb1a594,-32)
  const top=[q(.07,.08),q(.37,.08),q(.37,.53),q(.93,.53),q(.93,.91),q(.07,.91)]
  course(top,h-2.95,h,0x9c9d95,-8)
  for(const i of [0,2])ribbon(top[i],top[i+1],.1,.9,9,1.55)
  lights(0,.05,.95,6,[4.96],2.38,.85)
  panel(0,.08,.27,.02,3.48,dark)
  for(const x of [.34,.55,.76])panel(0,x,x+.16,.48,3.02,pane)
  panel(0,.05,.95,3.87,.42,0x786856)
  lights(1,.09,.91,3,[1.1,5.2],1.96,.72)
  lights(2,.05,.95,8,[1.42,5.5],1.51,.48)
  lights(3,.12,.88,2,[1,5],2.32,.62)
}

// 834 121/127/135 → 70/102/113；方座中央高台，四角留实墙。
function squareLantern(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d]=p
  const inset=t=>[mix(a,c,t),mix(b,d,t),mix(c,a,t),mix(d,b,t)]
  course(p,0,h-1.55,0xc5beb1,-6)
  course(inset(.23),h-1.55,h-.24,0x607073,-17)
  course(inset(.22),h-.24,h,0xaaa799,10)
  for(const i of [0,1,3]){
    lights(i,.14,.86,5,[1.27,5.03],1.8,.52)
    panel(i,.11,.89,3.7,.19,0x948e81)
  }
  for(const x of [.12,.65])lights(2,x,x+.23,2,[.86,4.86],2.1,.76)
  panel(2,.39,.61,.06,6.94,dark)
  panel(2,.39,.61,3.44,.54,0xbfb9aa,.06)
  panel(2,.496,.504,.06,6.94,0xa8a496,.05)
}

// 939 95/122/162 → 114/130/153；沿折线分高低铺面，背面和短折墙封闭。
function kinkShop(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d,e,f]=p
  const joint=mix(a,b,.39)
  course([joint,b,c,d],0,h-1.23,0xbeb4a2,-16)
  course([a,joint,d,e,f],0,h,0xd3ccbc,16)
  lights(1,.09,.91,2,[1,4.45],1.87,.66)
  panel(2,.1,.31,.04,3.02,dark)
  lights(2,.36,.91,3,[.53],2.54,.9)
  panel(2,.08,.93,3.14,.67,0x805b48)
  lights(2,.08,.93,5,[4.37],2.13,.76)
  panel(5,.14,.52,.03,3.36,pane)
  lights(5,.54,.93,1,[.7],2.65,.79)
  lights(5,.1,.9,3,[5.07],2.28,.88)
}

// 528 两季第五站偏亮（148/104），估为偏脊双坡，南山墙设门和气窗。
function offRidge(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d]=p,e=h-1.86
  const n=mix(a,d,.59),s=mix(b,c,.59)
  course(p,0,e,0xaaa191)
  for(const [u,v,w,t,col] of [[a,b,s,n,0x737772],[c,d,n,s,0x85877c]])
    g.face('panTiles',[up(u,e),up(v,e),up(w,h),up(t,h)],col,'roof',dist(u,v),Math.hypot(dist(v,w),h-e))
  for(const [u,v,w] of [[b,c,s],[d,a,n]])g.face('hutongBrick',[up(u,e),up(v,e),up(w,h)],0xaba394,'building',dist(u,v),h-e)
  lights(0,.06,.94,5,[.94],1.81,.68)
  panel(1,.47,.71,.03,2.92,0x564138)
  panel(1,.52,.66,3.9,.53,dark)
  lights(1,.08,.4,1,[.82],1.85,.81)
  lights(2,.12,.88,3,[1.42],1.22,.58)
  panel(3,.37,.6,2.13,.63,pane)
}

// 858 第2站以后整体向共墙侧转暗，推算短脊四坡；末边不出檐。
function shortHip(g,row){
  const {p,h,course,panel,lights}=parts(g,row),[a,b,c,d]=p,e=h-2.19
  const left=mix(a,d,.35),right=mix(b,c,.35),u=mix(left,right,.31),v=mix(left,right,.69)
  course(p,0,e,0xb5ad9d)
  g.face('panTiles',[up(a,e),up(b,e),up(v,h),up(u,h)],0x848b85,'roof',15,5.7)
  g.face('panTiles',[up(c,e),up(d,e),up(u,h),up(v,h)],0x636b6d,'roof',15,10)
  for(const [l,r,t] of [[b,c,v],[d,a,u]])g.face('panTiles',[up(l,e),up(r,e),up(t,h)],0x747977,'roof',15,5.2)
  lights(0,.1,.9,3,[1.64],.9,.49)
  lights(1,.15,.85,4,[.87],1.74,.72)
  for(const x of [.09,.66])lights(2,x,x+.25,2,[.76],1.93,.88)
  panel(2,.39,.61,.02,2.77,0x543f32)
  panel(2,.496,.504,.02,2.77,0x968878,.045)
  panel(2,.37,.63,2.83,.22,0x706558)
}

const buildings=new Map([
  [1264,longTerrace],[976,crookedWing],[514,steppedStrip],[1013,rimSlab],[516,openCourt],
  [989,elbow],[834,squareLantern],[939,kinkShop],[528,offRidge],[858,shortHip]
])
export const ids=[...buildings.keys()]
export function replace(shop,row){
  const draw=buildings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
