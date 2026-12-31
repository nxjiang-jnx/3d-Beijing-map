// 西单北街 源面号。高度沿用估值；deck 双季数据为分位数，
// 只用于明暗对比，不当作空间定位。退台、屋脊、材质、层数及门窗均推算。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
const at=(p,y)=>[...p,y]

// Local drafting primitives. No automatic wall layout, floors or roof selection.
function tools(g,[,h,,,[r,b,c],[summer,winter],mask,dm]){
  const p=[]
  for(let i=0;i<dm.length;i+=2)p.push([dm[i]/10,dm[i+1]/10])
  const tint=k=>r*65536+b*256+c+0x010101*Math.round(k*(summer[2]-summer[0]+winter[2]-winter[0])/4)
  const edge=i=>[p[i],p[(i+1)%p.length]]
  function panel(a,b,y,top,color,mat='plain',kind='building'){
    g.band(mat,at(a,y),at(b,y),top-y,color,kind,Math.hypot(a[0]-b[0],a[1]-b[1]),top-y)
  }
  function walls(indices,top,color,mat='stone'){
    for(const i of indices)panel(...edge(i),0,top,color,mat)
  }
  function strip(i,l,r,y,height,color,d=.026){
    if(!(mask&(1<<i)))return
    const [a,b]=edge(i),dx=b[0]-a[0],dz=b[1]-a[1],s=d/Math.hypot(dx,dz)
    const point=t=>[a[0]+dx*t-dz*s,a[1]+dz*t+dx*s]
    panel(point(l),point(r),y,y+height,color)
  }
  function windows(i,l,r,n,levels,height,fill,glass=0x51636a){
    const step=(r-l)/n
    for(const y of levels)for(let j=0;j<n;j++){
      const m=l+(j+.5)*step,w=step*fill/2
      strip(i,m-w,m+w,y,height,glass)
      strip(i,m-.013*step,m+.013*step,y,height,0xb2ada1,.043)
      strip(i,m-w,m+w,y-.08,.085,0xbcb6a8,.055)
    }
  }
  function slab(q,y,top,k,side){
    q.forEach((a,i)=>panel(a,q[(i+1)%q.length],y,top,side,'plain','roof'))
    g.cap('dustCover',q,top,tint(k),'roof')
  }
  // Bilinear coordinates inside a convex wing, starting at its first edge.
  function patch([a,b,c,d],l,r,s,t){
    const pt=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v)
    return [pt(l,s),pt(r,s),pt(r,t),pt(l,t)]
  }
  return {h,p,tint,walls,panel,strip,windows,slab,patch}
}

// 1095 长柄、南凸窗与北侧小耳房；两季中位接近，主顶连续。
function court(g,row){
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3,12,13],h-2.1,0xb4b1a7)
  walls([4,5,6,7,8,9,10,11],h-2.1,0xcbc6b8)
  slab(p,h-2.1,h-1.7,.26,0x878783)
  const core=[p[3],p[4],p[8],p[10]]
  slab(patch(core,.11,.93,.16,.76),h-1.7,h-.44,-.68,0xaaa599)
  slab(patch(core,.37,.89,.2,.45),h-.44,h,.92,0xd0ccbf)
  windows(0,.02,.98,9,[1,4.6,8,11.4,14.8,18.2],1.85,.66)
  windows(2,.04,.97,6,[4.6,8,11.4,14.8,18.2],1.7,.73)
  strip(6,.12,.88,.1,20.8,0x43565f)
  for(const y of [3.8,7.2,10.6,14,17.4,20.8]){
    strip(6,.08,.92,y,.28,0xb2aa97,.06)
    windows(9,.04,.96,4,[y-2.5],1.96,.64)
    windows(4,.05,.95,2,[y-2.5],1.76,.7)
  }
  windows(10,.05,.95,3,[1.2,4.7,8.1,11.5,14.9,18.3],1.62,.72)
}

// 908 夏亮冬暗，斜翼与端部横楼分层。
function elbow(g,row){
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,7,8],13.9,0xccc7b9)
  walls([1,2,3,4,5,6],13.9,0xb3afa2)
  slab(p,13.9,14.27,-.71,0x898d87)
  const arm=[p[0],p[1],p[7],p[8]]
  slab(patch(arm,.035,.69,.08,.94),14.27,14.85,.93,0xbcbcaf)
  slab([p[1],p[2],p[3],p[4],p[5]],14.27,h,.42,0xa9aba4)
  for(const l of [.025,.26,.495,.73]){
    windows(0,l,l+.206,4,[4.33,7.65,10.97],2.08,.8)
    strip(0,l,l+.206,.42,2.58,0x465b64)
  }
  strip(0,.01,.966,3.2,.49,0x80695b)
  windows(7,.04,.96,11,[1.42,4.8,8.12,11.44],1.38,.51)
  windows(3,.06,.94,5,[1,4.33,7.65,10.97],1.98,.64)
  strip(2,.25,.75,0,3.5,0x38434a)
  windows(8,.14,.86,3,[4.2,7.5,10.8],2.13,.55)
}

// 1275 冬季高分位183，凸出中段上方设亮顶。
function apron(g,row){
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3,4,5,6,7],11.26,0xc2baac)
  slab(p,11.26,11.62,-.87,0x80796e)
  const q=[p[4],p[5],mix(p[7],p[0],.8),mix(p[1],p[0],.8)]
  slab(patch(q,.01,.99,.04,.82),11.62,h-.35,.65,0xa39d93)
  for(const l of [.08,.4,.72])slab(patch(q,l,l+.2,.26,.65),h-.35,h,1.48,0x656e71)
  windows(0,.023,.977,13,[1.16,4.92,8.54],1.71,.57)
  windows(4,.03,.97,7,[4.38,8],2.52,.86)
  strip(4,.04,.96,3.33,.53,0x726354)
  for(const l of [.04,.36,.68])strip(4,l,l+.27,.13,3.08,0x475a61)
  for(const i of [1,7])windows(i,.18,.82,2,[1.4,5,8.6],1.66,.48)
}

// 689 浅翼仅约4.5米深，内折处留低平台。
function kink(g,row){
  const {p,h,walls,slab,windows,strip}=tools(g,row)
  walls([0,1,2,3,4,5],10.42,0xb8b2aa)
  slab(p,10.42,10.79,-.75,0x99978f)
  slab([mix(p[0],p[1],.56),p[1],p[2],p[3]],10.79,h,.72,0xaaa69a)
  windows(0,.018,.53,8,[.95,4.23,7.51],1.89,.6)
  strip(0,.55,.63,0,9.98,0x40545d)
  windows(0,.65,.98,4,[1.14,4.42,7.7],1.7,.83)
  for(const y of [3.18,6.46,9.74])strip(0,.54,1,y,.19,0xe1dbcc,.05)
  windows(2,.06,.94,5,[1.23,4.51,7.79],1.51,.55)
  windows(1,.26,.74,2,[4,7.28],2,.69)
  strip(4,.44,.56,.05,2.68,0x554b43)
}

// 919 两端梯间夹一条低矮采光带。
function lantern(g,row){
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,2],10.32,0xc1bcaf)
  walls([1,3],10.32,0xa19e93)
  slab(p,10.32,10.58,-.28,0x777b74)
  slab(patch(p,.17,.83,.39,.61),10.58,11.09,.84,0x57656b)
  for(const l of [.055,.855]){
    slab(patch(p,l,l+.09,.3,.89),10.58,h,-.83,0xb4aea4)
    strip(0,l+.02,l+.07,0,9.96,0x4c5657)
  }
  windows(0,.155,.845,14,[.82,4.18,7.54],1.96,.76)
  windows(2,.025,.975,22,[1.31,4.67,8.03],1.44,.54)
  for(const i of [1,3])strip(i,.14,.86,9.33,.44,0x817969)
}

// 1011 82米长街面，屋面横向分缝，中央门厅上翻。
function gallery(g,row){
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],10.64,0xccc6ba)
  slab(p,10.64,10.94,.18,0x868883)
  for(const t of [.16,.32,.68,.84])slab(patch(p,t,t+.009,.02,.98),10.94,11.13,-.95,0x737674)
  slab(patch(p,.451,.549,.015,.57),10.94,h,.69,0xbdb7ac)
  strip(0,.45,.55,.04,10.52,0x43545e)
  for(const t of [.01,.56]){
    windows(0,t,t+.43,12,[4.13,7.58],2.32,.87)
    windows(0,t,t+.43,8,[.28],2.86,.91,0x526267)
  }
  for(const y of [3.32,6.77,10.22])strip(0,0,1,y,.31,0xe0dbce,.065)
  windows(2,.014,.986,30,[1.45,4.9,8.35],1.32,.53)
  windows(3,.19,.81,2,[4.24,7.69],2,.67)
  strip(1,.37,.63,.02,2.94,0x675e55)
}

// 986 冬季低、中分位接近且暗，高分位仍亮；大块暗顶配窄边。
function rim(g,row){
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,3],10.03,0xada99f)
  walls([2],10.03,0xc6c1b6)
  slab(p,10.03,10.29,-1.2,0x71726d)
  for(const v of [0,.957])slab(patch(p,0,1,v,v+.043),10.29,10.76,.64,0xc4bfb5)
  slab(patch(p,.68,.81,.08,.55),10.29,h,.29,0x848781)
  windows(0,.03,.655,9,[.91,4.15,7.39],1.83,.63)
  windows(0,.83,.97,2,[.91,4.15,7.39],1.83,.63)
  strip(0,.705,.785,0,2.58,0x4f4540)
  windows(0,.69,.8,1,[3.16,6.4],2.22,.6)
  for(const y of [1,4.24,7.48]){
    strip(2,.03,.97,y,1.7,0x485961)
    for(let j=1;j<16;j++)strip(2,.023+j*.059,.033+j*.059,y,1.7,0xaca99d,.05)
  }
  windows(1,.31,.69,2,[1.4,4.64,7.88],1.26,.61)
}

// 882 两层窄楼，后沿设备台。
function ledge(g,row){
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],6.96,0xb9b4a9,'hutongBrick')
  slab(p,6.96,7.22,.52,0x878379)
  slab(patch(p,.12,.54,.72,.94),7.22,h,-.88,0x787d7b)
  windows(0,.025,.975,8,[4.17],1.96,.68)
  for(const l of [.04,.35,.66]){
    strip(0,l,l+.22,.42,2.39,0x53646a)
    strip(0,l+.225,l+.289,.02,2.79,0x443f39)
    strip(0,l,l+.289,2.89,.42,0x826450)
  }
  windows(2,.04,.96,6,[1.35,4.81],1.18,.5)
  windows(3,.22,.78,2,[4.24],1.66,.49)
  strip(1,.3,.7,.02,2.76,0x65615a)
}

// 559 七站双季末端偏暗，按站插值分瓦面；脊稍偏后。
function ridge(g,row){
  const {p,h,walls,strip,windows}=tools(g,row)
  const [a,b,c,d]=p,e=3.64,l=mix(a,d,.55),r=mix(b,c,.55)
  const [[red,green,blue],[summer,winter]]=row.slice(4,6)
  const base=red*65536+green*256+blue
  walls([0,1,2,3],e,0xb1a391,'hutongBrick')
  for(let i=0;i<6;i++){
    const s=i/6,t=(i+1)/6
    const k=Math.round((summer[i]+summer[i+1]+winter[i]+winter[i+1])/4-120)
    const u=at(mix(l,r,s),h),v=at(mix(l,r,t),h)
    g.face('panTiles',[at(mix(a,b,s),e),at(mix(a,b,t),e),v,u],base+(k-9)*0x010101,'roof',3.49,4.77)
    g.face('panTiles',[at(mix(d,c,t),e),at(mix(d,c,s),e),u,v],base+(k+7)*0x010101,'roof',3.49,4.03)
  }
  for(const [x,y,z] of [[b,c,r],[d,a,l]])g.face('hutongBrick',[at(x,e),at(y,e),at(z,h)],0xb1a391,'building',8,1.86)
  strip(0,0,1,3.18,.31,0x59483d)
  windows(0,.03,.66,5,[.72],2.15,.79,0x47534f)
  strip(0,.695,.816,.02,2.91,0x653f31)
  windows(0,.84,.97,1,[1.31],1.56,.72)
  windows(2,.07,.93,6,[1.69],1.03,.43)
}

const designs=new Map([
  [1095,court],[908,elbow],[1275,apron],[689,kink],[919,lantern],
  [1011,gallery],[986,rim],[882,ledge],[559,ridge]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
