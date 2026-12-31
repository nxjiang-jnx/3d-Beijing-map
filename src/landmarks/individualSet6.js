// gardens7/-2_-1 源面号。高度沿用估值；deck 双季数据为分位数，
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

function seam(g,row){
  // 1104 两段微折，西段共墙 5 不开窗。两季中位 116/114，低反差。
  const {p,h,walls,panel,slab,patch,windows,strip}=tools(g,row)
  const east=p.slice(0,4),west=[p[5],p[0],p[3],p[4]]
  walls([0,1,2],h-.35,0xcac6ba)
  walls([3,4,5],h-1.16,0xb1ada2)
  panel(p[3],p[0],h-1.16,h-.35,0xcac6ba)
  slab(east,h-.35,h,0,0x969287)
  slab(west,h-1.16,h-.91,-.46,0x857e74)
  slab(patch(west,.14,.78,.52,.83),h-.91,h-.32,.4,0xaca99f)
  const upper=[4.6,7.85,11.1,14.35,17.6]
  windows(0,.04,.96,5,upper,1.92,.72)
  windows(0,.06,.61,2,[.45],2.63,.86)
  strip(0,.67,.91,.04,3.12,0x3f494a)
  strip(0,.64,.94,3.2,.32,0x887864,.07)
  windows(1,.12,.88,3,upper,1.85,.55)
  windows(2,.05,.95,6,[1,...upper],1.68,.57)
  windows(3,.11,.89,2,[2,5.2,8.4,11.6,14.8],2.45,.4)
  windows(4,.05,.95,4,[1,4.2,7.4,10.6,13.8,17],1.49,.6)
}

function longHall(g,row){
  // 527 冬季上四分位 185；后退的亮顶层与南面通长台沿。
  const {p,h,walls,slab,patch,windows,strip,panel}=tools(g,row)
  walls([0,1,2,3],10.95,0xd1c7b3)
  slab(p,10.95,11.24,-.42,0x958c7b)
  const top=patch(p,.055,.95,.18,.94)
  top.forEach((a,i)=>panel(a,top[(i+1)%4],11.24,h-.28,0xaea99f,'stone'))
  slab(top,h-.28,h,.89,0xd3d0bf)
  const [left,right]=patch(p,.109,.896,.177,.18)
  panel(left,right,12.14,13.77,0x647478)
  for(const [l,r] of [[.025,.405],[.595,.975]]){
    windows(0,l,r,4,[.66,4.5,7.96],2.14,.79)
    strip(0,l,r,3.36,.25,0x998875)
  }
  strip(0,.43,.57,.06,3.12,0x404c4c)
  windows(0,.43,.57,2,[3.84,7.3],2.82,.88)
  windows(2,.04,.96,12,[1,4.55,8.1],1.81,.55)
  for(const i of [1,3])windows(i,.23,.77,2,[1.2,4.75,8.3],1.6,.61)
}

function doubleNotch(g,row){
  // 499 冬季中位降至83。H形以两条实翼夹低连廊，南北缺口均留空。
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3,4,5,6,7,8,9,10,11],h-1.18,0xc5beb1)
  slab(p,h-1.18,h-.96,-.68,0x857f74)
  const east=[p[11],p[0],p[1],p[2]],west=[p[7],p[8],p[5],p[6]]
  slab(patch(east,.1,.95,.04,.96),h-.96,h,.47,0xb8b5ac)
  slab(patch(west,.06,.78,.035,.96),h-.96,h-.18,.18,0xa29d91)
  const levels=[.87,3.69,6.51,9.33]
  for(const i of [0,6])windows(i,.04,.96,8,levels,1.56,.56)
  for(const i of [1,5,7,11])windows(i,.08,.92,3,levels,1.71,.67)
  for(const i of [2,4])windows(i,.08,.92,4,levels,1.47,.5)
  for(const i of [8,10])windows(i,.19,.81,1,[2.52,5.34,8.16],2.15,.44)
  windows(3,.07,.93,5,levels,1.35,.71)
  windows(9,.05,.95,3,levels.slice(1),1.94,.83)
  strip(9,.32,.68,.04,2.46,0x493e34)
  strip(9,.49,.51,.04,2.46,0xb4aa97,.05)
}

function stairPair(g,row){
  // 509 128/147，冬季亮尾；两组错落梯间。
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],h-1.02,0xd2cbbd)
  slab(p,h-1.02,h-.79,.16,0x9a9286)
  slab(patch(p,.18,.29,.09,.54),h-.79,h,.96,0xbdbbad)
  slab(patch(p,.71,.82,.45,.9),h-.79,h-.15,.69,0xbdbbad)
  for(const x of [.235,.765]){
    strip(0,x-.036,x+.036,.02,2.33,0x473f38)
    windows(0,x-.046,x+.046,1,[2.96,5.7,8.44],2.17,.67)
  }
  const y=[.81,3.52,6.23,8.94]
  for(const [l,r,n] of [[.02,.18,2],[.29,.71,4],[.82,.98,2]])windows(0,l,r,n,y,1.59,.7)
  windows(2,.035,.965,11,y,1.46,.51)
  windows(1,.29,.71,1,y,1.48,.6)
  windows(3,.18,.82,2,y,1.24,.45)
}

function endTerrace(g,row){
  // 519 130/144，西端低平台与短向亮面压顶。
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],h-.92,0xcebfaa)
  slab(p,h-.92,h-.68,-.41,0x928473)
  slab(patch(p,0,.73,0,1),h-.68,h-.24,.24,0xb9afa1)
  slab(patch(p,.63,.73,0,1),h-.24,h,.82,0xaca598)
  for(const y of [3.45,6.13,8.81]){
    windows(2,.04,.23,2,[y],1.56,.52)
    windows(2,.34,.97,6,[y],1.63,.79)
    strip(2,.265,.313,y-.52,2.39,0x485456)
  }
  strip(2,.25,.33,.06,2.36,0x433a30)
  windows(2,.035,.226,2,[.86],1.48,.6)
  windows(2,.35,.96,3,[.47],1.93,.85)
  windows(0,.04,.96,10,[.9,3.56,6.22,8.88],1.4,.6)
  windows(3,.07,.93,3,[.78,3.45,6.13,8.81],1.63,.58)
  windows(1,.34,.66,1,[2,4.75,7.5],1.65,.47)
}

function spine(g,row){
  // 506 121/134；南侧低檐，北侧纵向高带。
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],10.26,0xc4bbaa)
  slab(p,10.26,10.54,-.26,0x898374)
  slab(patch(p,.04,.96,.04,.4),10.54,11.07,.38,0xa9a398)
  slab(patch(p,.07,.47,.13,.3),11.07,h,.91,0x6b7675)
  windows(2,.025,.975,8,[4.22,7.45],2.04,.77)
  for(const [l,r] of [[.03,.41],[.46,.84]])windows(2,l,r,3,[.51],2.43,.84)
  strip(2,.866,.961,.03,2.96,0x434a48)
  strip(2,.023,.974,3.21,.32,0x827867,.065)
  windows(0,.04,.96,14,[1.41,4.65,7.89],1.26,.56)
  for(const i of [1,3])windows(i,.12,.88,2,[.92,4.24,7.56],1.88,.52)
}

function partyBar(g,row){
  // 1012 北边2为共墙。冬季中位108，长屋面分三段，中部抬高。
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],10.23,0xc2beb5)
  slab(p,10.23,10.46,-.33,0x847e77)
  slab(patch(p,.315,.685,0,1),10.46,h,.62,0xaea99f)
  for(const [l,r] of [[.018,.302],[.698,.982]]){
    slab(patch(p,l,r,.32,.76),10.46,10.71,.03,0x93938e)
    windows(0,l,r,5,[.99,4.26,7.53],1.77,.6)
  }
  for(const x of [.357,.5,.643]){
    strip(0,x-.023,x+.023,.04,2.92,0x434744)
    strip(0,x-.026,x+.026,2.38,.09,0xafa699,.05)
  }
  windows(0,.32,.68,7,[3.95,7.22],2.22,.82)
  strip(0,.316,.684,3.21,.38,0x7f7060)
  windows(1,.06,.94,3,[1,4.26,7.53],1.8,.54)
  windows(3,.22,.78,2,[2.31,5.58],2.5,.53)
}

function lightWell(g,row){
  // 864 无树冠，145/120。低平灰顶留内凹设备区（非穿楼天井）。
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],8.14,0xd0cbc2)
  slab(p,8.14,8.37,-.63,0x867e76)
  for(const [l,r,s,t] of [[0,.36,0,1],[.64,1,0,1],[.36,.64,0,.22],[.36,.64,.8,1]])
    slab(patch(p,l,r,s,t),8.37,h,.32,0xb0aba3)
  windows(2,.03,.97,7,[4.94],2.52,.87)
  for(const [l,r] of [[.025,.35],[.65,.975]])windows(2,l,r,3,[.38],3.11,.91)
  strip(2,.386,.614,.04,3.58,0x425356)
  for(const x of [.443,.5,.557])strip(2,x-.002,x+.002,.04,3.58,0xb3b4ac,.05)
  strip(2,.35,.65,3.68,.43,0x938878,.065)
  windows(0,.05,.95,10,[1.55,5.58],1.6,.67)
  for(const i of [1,3])windows(i,.11,.89,3,[.83,4.91],2.44,.64)
}

function skewWing(g,row){
  // 757 随斜巷转折；冬季分布窄，浅阶差，东南角收低。
  const {p,h,walls,slab,patch,windows,strip}=tools(g,row)
  walls([0,1,2,3],7.03,0xc2b9aa)
  slab(p,7.03,7.22,-.48,0x81786c)
  const [a,b,c,d]=patch(p,0,1,0,1)
  slab([a,b,c,mix(d,c,.32),mix(d,a,.56)],7.22,h,.31,0xb6afa1)
  windows(2,.035,.66,4,[.78,4.24],2.04,.69)
  windows(2,.7,.96,2,[4.09],2.27,.82)
  strip(2,.727,.888,.03,2.83,0x474039)
  strip(2,.7,.944,2.89,.25,0x86705a)
  windows(3,.05,.55,2,[.52,4.09],2.27,.81)
  windows(0,.04,.96,9,[1.04,4.55],1.61,.48)
  windows(1,.14,.86,2,[1.02,4.54],1.8,.59)
}

function tileHall(g,row){
  // 688 fold：首末站77→149、78→135；中段冬季骤暗，脊位仍为推算。
  const {p,h,walls,windows,strip}=tools(g,row)
  const [a,b,c,d]=p,e=3.91
  walls([0,1,2,3],e,0xafa494,'hutongBrick')
  const l=mix(a,d,.47),r=mix(b,c,.47)
  const [red,green,blue]=row[4],base=red*65536+green*256+blue
  for(const [u,v,x,y,k] of [[a,b,r,l,-14],[c,d,l,r,9]]){
    const m=mix(u,y,.965),n=mix(v,x,.965)
    g.face('panTiles',[at(u,e),at(v,e),at(n,h-.14),at(m,h-.14)],base+k*0x010101,'roof',21.2,5.5)
    g.face('plain',[at(m,h-.14),at(n,h-.14),at(x,h),at(y,h)],0x635e54,'roof')
  }
  for(const [u,v,x] of [[b,c,r],[d,a,l]]){
    const m=at(mix(u,x,.965),h-.14),n=at(mix(v,x,.965),h-.14)
    g.face('hutongBrick',[at(u,e),at(v,e),n,m],0xb3aa9d,'building',10.5,1.45)
    g.face('plain',[m,n,at(x,h)],0x635e54,'roof')
  }
  strip(0,.015,.985,3.42,.32,0x58483a)
  for(const [s,t] of [[.04,.414],[.586,.96]]){
    windows(0,s,t,3,[.83],2.23,.84,0x495554)
    strip(0,s,t,2.54,.09,0x624b39,.06)
  }
  strip(0,.437,.563,.04,3.01,0x54382b)
  strip(0,.497,.503,.04,3.01,0x301f17,.05)
  windows(2,.08,.92,5,[1.53],1.08,.46)
  windows(1,.37,.63,1,[2.21],.71,.51)
}

const designs=new Map([
  [1104,seam],[527,longHall],[499,doubleNotch],[509,stairPair],[519,endTerrace],
  [506,spine],[1012,partyBar],[864,lightWell],[757,skewWing],[688,tileHall]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
