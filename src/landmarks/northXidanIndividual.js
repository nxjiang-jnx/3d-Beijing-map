// gardens7/-2_-1, original xidanCourtsBatchData rows, not batch offsets.
// network-v6c street axes; June/December 1_-2_-1 (1024 m) 6 m square
// median luma pairs below. Contrasts inform deck divisions, not measured
// changes of height. Cornices, openings and entrance positions are estimates.
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]

function shell(g,[,h,,,[r,b,c],,mask,dm],paint,lip){
  const p=[]
  for(let i=0;i<dm.length;i+=2)p.push([dm[i]/10,dm[i+1]/10])
  const e=h-lip
  const deck=(ring,delta)=>{
    const tone=(r+delta)*65536+(b+delta)*256+c+delta
    g.cap('dustCover',ring,e,tone,'roof')
  }
  const edges=p.map((a,i)=>{
    const end=p[(i+1)%p.length],dx=end[0]-a[0],dz=end[1]-a[1],w=Math.hypot(dx,dz)
    const pt=(t,y,d)=>[a[0]+dx*t-dz*d/w,a[1]+dz*t+dx*d/w,y]
    g.band('stone',pt(0,0,0),pt(1,0,0),e,paint,'building',w,e)
    g.band('plain',pt(0,e,0),pt(1,e,0),lip,paint,'roof')
    g.face('plain',[pt(0,h,0),pt(1,h,0),pt(1,h,-.16),pt(0,h,-.16)],0xbab6ac,'roof')
    g.band('plain',pt(1,e,-.16),pt(0,e,-.16),lip,0x797973,'roof')
    return (l,r,y,height,color,d=.035)=>{
      if(mask&(1<<i))g.band('plain',pt(l,y,d),pt(r,y,d),height,color,'building')
    }
  })
  function bays(i,l,r,n,levels,fill,glass){
    const strip=edges[i],step=(r-l)/n
    for(const y of levels)for(let j=0;j<n;j++){
      const x=l+step*(j+.5),half=step*fill/2
      strip(x-half,x+half,y,1.75,glass)
      strip(x-.009*step,x+.009*step,y,1.75,0xb9bbb3,.055)
      strip(x-half,x+half,y-.09,.1,0x928e83,.075)
    }
  }
  return {p,deck,edges,bays}
}

function westCourt(g,row){
  // 502 西黄城根南街: west arm (-1631,-90) 93/92, north link
  // (-1592,-104) 137/164, east arm (-1551,-95) 192/178.
  const {p,deck,edges,bays}=shell(g,row,0xcac1ae,.32)
  const west=mix(p[0],p[1],.805),east=mix(p[0],p[1],.195)
  deck([west,p[1],p[2],p[3],p[4]],-29)
  deck([east,west,p[4],p[5]],2)
  deck([p[0],east,p[5],p[6],p[7]],34)
  const levels=[.94,3.9,6.85]
  bays(0,.02,.98,29,levels,.56,0x596767)
  for(const i of [2,3,5,7])bays(i,.04,.96,6,levels,.62,0x485b60)
  bays(6,.06,.94,10,levels,.64,0x637174)
  bays(1,.04,.96,11,levels.slice(1),.69,0x485b60)
  bays(1,.04,.4,4,[.94],.69,0x485b60)
  bays(1,.6,.96,4,[.94],.69,0x485b60)
  edges[1](.42,.58,.05,2.65,0x423f38)
  edges[1](.39,.61,2.72,.28,0x817465,.13)
}

function diagonalCorner(g,row){
  // 1103 东斜街: (-1910,-38) 127/114.5, (-1883,-36) 160/158.5,
  // (-1877,-59) 86/86. Keep both kinks of the street face.
  const {p,deck,edges,bays}=shell(g,row,0xd1c8ba,.46)
  deck([p[11],p[0],p[1],p[10]],6)
  deck([p[1],p[2],p[3],p[4],p[5],p[6],p[10]],32)
  deck([p[6],p[7],p[8],p[9],p[10]],-23)
  const upper=[5,8.55,12.1,15.65]
  for(const [i,n] of [[0,10],[1,3],[3,2],[4,2],[5,4],[6,6],[7,2],[8,7],[9,7],[10,10],[11,3]])
    bays(i,.04,.96,n,[1.25,...upper],.73,0x506571)
  bays(2,.05,.95,4,upper,.89,0x385361)
  edges[2](.08,.92,.12,3.37,0x354955)
  for(const t of [.27,.49,.71])edges[2](t,t+.02,.12,3.37,0xb9b5ab,.08)
  for(const i of [1,2,3,4,5,6])edges[i](0,1,3.65,.45,0x968874,.12)
}

function laneElbow(g,row){
  // 1299 小酱坊胡同: short north return (-1927,-113) 107/77 vs
  // (-1926,-94) 112/235 and (-1910,-94) 120/228. Winter-only
  // brightening is not evidence of a white finish or a second storey.
  const {p,deck,edges,bays}=shell(g,row,0xbcb4a6,.29)
  const joint=mix(p[0],p[5],.366)
  deck([joint,p[3],p[4],p[5]],-8)
  deck([p[0],p[1],p[2],p[3],joint],5)
  const levels=[.91,3.92,6.93,9.94]
  bays(0,.03,.97,13,levels,.65,0x58656a)
  bays(2,.03,.97,10,levels,.58,0x556064)
  for(const i of [1,3,5])bays(i,.04,.96,i===1?3:i===3?6:9,levels,.55,0x526064)
  bays(4,.07,.93,3,levels.slice(1),.62,0x465762)
  edges[4](.33,.67,.06,2.54,0x48433c)
  for(const i of [3,4,5])for(const y of [2.95,5.96,8.97])edges[i](0,1,y,.16,0xe0d7c8,.07)
}

function eastGable(g,row){
  // 910 西黄城根南街: (-1733,-277) 128/114, (-1707,-278)
  // 133/116, (-1685,-279) 139/139. Source 2 height estimated.
  const {p,deck,edges,bays}=shell(g,row,0xcdc6b6,.36)
  const a=mix(p[0],p[1],.68),b=mix(p[3],p[2],.68)
  deck([p[0],a,b,p[3]],-2)
  deck([a,p[1],p[2],b],11)
  const levels=[1,4.08,7.16,10.24]
  for(const i of [0,2]){
    for(const l of [.025,.355,.685])bays(i,l,l+.29,5,levels,.69,0x55676c)
    for(const x of [.323,.653])edges[i](x,x+.024,.25,11.95,0xa29987,.07)
  }
  bays(3,.07,.93,4,levels,.51,0x596567)
  bays(1,.05,.95,4,levels.slice(1),.8,0x455a63)
  edges[1](.04,.96,.13,2.83,0x786f62)
  edges[1](.34,.66,.15,2.68,0x354953,.06)
  edges[1](.24,.76,2.98,.26,0xb1a591,.14)
}

const buildings=new Map([[502,westCourt],[1103,diagonalCorner],[1299,laneElbow],[910,eastGable]])
export const ids=[...buildings.keys()]
export function replace(shop,row){
  const draw=buildings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
