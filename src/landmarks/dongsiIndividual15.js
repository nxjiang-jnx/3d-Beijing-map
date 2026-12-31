// 东四 faces[150..159]，原环 © OpenStreetMap contributors。登记高度为估值。
// G/F 与双季短轴亮差仅为线索；脊位、分层、开口、用途及材质均属推断。
// u 顺边0，v 由边0至边2。只共享单段墙、单片坡面等构件，不重排边号。
const mix=([x,y],[a,b],s)=>[x+s*(a-x),y+s*(b-y)]
function parts(shop,[,,h,,,,,mask,r]){
  const p=[0,2,4,6].map(i=>[r[i]/10,-r[i+1]/10])
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const rect=(a,b,c,d)=>[at(a,b),at(c,b),at(c,d),at(a,d)]
  function plane(q,color,kind='roof'){
    if(q.length===3)shop.face('plain',q,color,kind)
    else shop.quad('plain',q,color,kind)
  }
  const panel=(a,b,z,t,c)=>plane([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  const band=(z,t,c,q=p,k='building')=>shop.wall('plain',q,z,t-z,c,k)
  const deck=(z,c,q=p)=>shop.horizontal('plain',q,z,c,'roof')
  function step(q,z,t,c,top){band(z,t,c,q,'roof');deck(t,top,q)}
  // 洞口顺边排列，进深朝内。非外露边一律封实。
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)
    let end=a
    if(mask&(1<<i))for(const [s,e,l,r,glass=0x425154,d=.14] of holes){
      const A=mix(a,b,s),B=mix(a,b,e)
      const inset=([x,y])=>[x-d*dy/len,y+d*dx/len]
      const C=inset(B),D=inset(A)
      panel(end,A,z,t,c)
      if(l>z)panel(A,B,z,l,c)
      if(r<t)panel(A,B,r,t,c)
      panel(A,D,l,r,0x716a60);panel(D,C,l,r,glass);panel(C,B,l,r,0x817a70)
      plane([A,B,C,D].map(x=>[...x,l]),0xa49c90,'building')
      plane([D,C,B,A].map(x=>[...x,r]),0x756f65,'building')
      end=B
    }
    panel(end,b,z,t,c)
  }
  // 单坡段，含两端山墙补片；基线允许两檐不同高。
  function slope(base,v,z,w,t,c,g=0x969088){
    const a=at(0,v),b=at(1,v),e=at(1,w),f=at(0,w)
    plane([[...a,z],[...b,z],[...e,t],[...f,t]],c)
    for(const [x,y,m,n] of [[b,e,z,t],[f,a,t,z]]){
      const q=[[...x,base],[...y,base]]
      if(n>base)q.push([...y,n])
      if(m>base)q.push([...x,m])
      if(q.length>2)plane(q,g,'building')
    }
  }
  return {h,p,at,rect,edge,band,deck,step,slope,panel}
}

// 536 G +17/+22：长条青灰瓦，亮侧缓收檐；台基上三间，中门深退。
function court({h,edge,band,slope}){
  band(0,.26,0x726d65)
  edge(0,.26,3.13,0xa39b8d,[[.09,.29,1,2.55],[.43,.57,.26,2.88,0x523d31,.42],[.71,.91,1,2.55]])
  edge(1,.26,3.13,0x908b82)
  edge(2,.26,3.13,0x99958d,[[.15,.26,1.98,2.65],[.74,.85,1.98,2.65]])
  edge(3,.26,3.13,0x908b82)
  band(3.13,3.32,0x564e43)
  slope(3.32,0,3.32,.46,h,0x666e71)
  slope(3.32,.46,h,.88,3.49,0x7c8486)
  slope(3.32,.88,3.49,1,3.32,0x747d80)
}

// 537 G +17/+3：小斜置暗顶，弱差不作大偏脊；短山面入户，侧墙一组双窗。
function lodge({h,edge,slope}){
  edge(0,0,3.68,0x827e75,[[.29,.46,.95,2.47],[.5,.67,.95,2.47]])
  edge(1,0,3.68,0x787971,[[.19,.48,.07,2.36,0x493f34,.23],[.62,.82,1.54,2.16]])
  edge(2,0,3.68,0x787971)
  edge(3,0,3.68,0x827e75,[[.39,.61,2.62,3.19]])
  slope(3.68,0,3.68,.49,h,0x424f4a,0x787971)
  slope(3.68,.49,h,.51,h,0x353e3b,0x787971)
  slope(3.68,.51,h,1,3.68,0x515e57,0x787971)
}

// 534 G -54/-27：边2深暗长坡落至低檐，边0高檐下设通高双扇及上亮。
function workshop({h,edge,slope}){
  edge(0,0,3.61,0xaaa397,[[.08,.37,.04,2.87,0x544b42,.34],[.49,.65,1.08,2.46],[.73,.89,1.08,2.46]])
  edge(0,3.61,3.82,0x635d53)
  edge(1,0,3.04,0x908c82,[[.23,.42,.06,2.31,0x4c4037]])
  edge(2,0,3.04,0x89877e,[[.31,.49,1.89,2.45]])
  edge(3,0,3.04,0x908c82)
  slope(3.04,0,3.82,.36,h,0x80817a)
  slope(3.04,.36,h,1,3.04,0x545752)
}

// 533 G -4/-5：近等亮的对称折坡，低墙双开间，端部窄门。
function twins({h,edge,band,slope}){
  band(0,.13,0x646361)
  edge(0,.13,2.97,0x99968f,[[.1,.4,.69,2.5],[.6,.9,.69,2.5]])
  edge(1,.13,2.97,0x88877f)
  edge(2,.13,2.97,0x88877f,[[.43,.57,1.45,2.32]])
  edge(3,.13,2.97,0x99968f,[[.62,.8,.13,2.42,0x4e4337,.26]])
  slope(2.97,0,2.97,.2,3.91,0x515d5d)
  slope(2.97,.2,3.91,.5,h,0x606b6a)
  slope(2.97,.5,h,.8,3.91,0x5d6867)
  slope(2.97,.8,3.91,1,2.97,0x4f595a)
}

// 535 F +2/+5：仅宽1.1m，推作狭长廊；浅进深连续洞、尽端通行，双边压条。
function passage({h,edge,band,deck,step,rect}){
  edge(0,0,4.18,0xa59e93,[.03,.19,.35,.51,.67,.83].map(s=>[s,s+.135,.42,3.54,0x49514e,.25]))
  edge(1,0,4.18,0x96918a,[[.1,.9,.02,2.73,0x413d38,.32]])
  edge(2,0,4.18,0x96918a,[[.09,.15,.02,2.61,0x594d40],[.81,.87,.02,2.61,0x594d40]])
  edge(3,0,4.18,0x96918a,[[.1,.9,.02,2.73,0x413d38,.32]])
  band(4.18,4.43,0x686565);deck(4.43,0x807f7c)
  step(rect(0,0,1,.12),4.43,h,0x898681,0xa39f98)
  step(rect(0,.88,1,1),4.43,h,0x898681,0xa39f98)
}

// 532 G -9/-45：斜向长屋，亮差同向但强度不稳，推断暗侧带低缓披檐。
function diagonal({h,edge,band,slope}){
  band(0,.32,0x857d71)
  edge(0,.32,3.27,0xb2a799,[[.08,.22,.32,2.62,0x664c38,.31],[.34,.56,.94,2.68],[.63,.85,.94,2.68]])
  edge(1,.32,3.27,0x9f978a,[[.34,.66,1.26,2.16]])
  edge(2,.32,3.27,0x9f978a,[[.69,.81,1.84,2.56]])
  edge(3,.32,3.27,0xa9a092)
  slope(3.27,0,3.27,.44,h,0x85817c)
  slope(3.27,.44,h,.76,3.53,0x706d68)
  slope(3.27,.76,3.53,1,3.27,0x5e5a56)
}

// 531 F -6/-101：近方形，单季极暗不判陡坡；浅色高台退至边0，边2留暗坪。
function terrace({h,edge,deck,rect,panel,at,p}){
  edge(0,0,3.52,0xc8bcae,[[.14,.36,.82,2.64],[.44,.66,.82,2.64]])
  edge(1,0,3.52,0xbab0a3,[[.55,.78,.04,2.68,0x634c39,.45]])
  edge(2,0,3.52,0xaca395,[[.17,.74,1.23,2.41]])
  edge(3,0,3.52,0xbab0a3)
  const a=at(0,.63),b=at(1,.63)
  deck(3.52,0x716960,rect(0,.63,1,1))
  panel(p[0],p[1],3.52,h,0xb6aa9c);panel(p[1],b,3.52,h,0xb6aa9c)
  panel(b,a,3.52,4.28,0x526065);panel(b,a,4.28,h,0xa79e94)
  panel(a,p[0],3.52,h,0xb6aa9c);deck(h,0xb4afa9,rect(0,0,1,.63))
}

// 530 G +14/+26：17m 长排，五间双入口，暗侧短坡，宽脊瓦与挑梁带。
function range({h,edge,band,slope}){
  band(0,.18,0x756f64)
  edge(0,.18,3.22,0x9c9284,[.08,.28,.48,.68,.88].map(s=>[s,s+.055,1.65,2.5]))
  edge(1,.18,3.22,0x90897f,[[.31,.46,1.1,2.2],[.54,.69,1.1,2.2]])
  edge(2,.18,3.22,0xb0a595,[[.04,.17,.86,2.62],[.25,.34,.18,2.78,0x513e33,.38],[.42,.58,.76,2.62],[.66,.75,.18,2.78,0x513e33,.38],[.83,.96,.86,2.62]])
  edge(3,.18,3.22,0x90897f)
  band(3.22,3.48,0x65594d)
  slope(3.48,0,3.48,.39,4.42,0x696662)
  slope(3.48,.39,4.42,.42,h,0x55514b)
  slope(3.48,.42,h,.45,4.42,0x68625b)
  slope(3.48,.45,4.42,1,3.48,0x85827e)
}

// 529 F +41/-28：季差反向，不分固定坡面；斜矩形平顶，偏角楼梯罩。
function corner({h,edge,band,deck,step,rect}){
  edge(0,0,3.84,0xb1a99f,[[.12,.27,.08,2.57,0x58483c,.36],[.49,.87,.62,2.81]])
  edge(1,0,3.84,0xa59e94,[[.12,.46,.62,2.81]])
  edge(2,0,3.84,0xa59e94,[[.13,.29,1.17,2.38],[.75,.82,1.76,3.36]])
  edge(3,0,3.84,0xa59e94,[[.28,.37,.72,2.72]])
  band(3.84,4.02,0x736e69);deck(4.02,0x8c8a8b)
  step(rect(.06,.48,.39,.94),4.02,h,0x847f79,0xa7a3a0)
}

// 294 F +6/-2：2.1m 宽贴墙条房，边2共墙封闭；沿边0分段出入，共墙侧高泛水。
function lean({h,edge,band,deck,step,rect}){
  band(0,.09,0x696860)
  edge(0,.09,4.16,0x999589,[[.05,.12,.09,2.42,0x51483d,.25],[.17,.32,1.24,2.42],[.39,.46,.09,2.42,0x53473b,.25],[.52,.63,1.24,2.42],[.73,.91,.09,3.35,0x48504b,.19]])
  edge(1,.09,4.16,0x89877f,[[.21,.79,2.68,3.38]])
  edge(2,.09,4.16,0x89877f)
  edge(3,.09,4.16,0x89877f)
  band(4.16,4.32,0x63635d);deck(4.32,0x72746e)
  step(rect(0,.9,1,1),4.32,h,0x7b7971,0x97948b)
}

const designs=new Map([[536,court],[537,lodge],[534,workshop],[533,twins],[535,passage],
  [532,diagonal],[531,terrace],[530,range],[529,corner],[294,lean]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
