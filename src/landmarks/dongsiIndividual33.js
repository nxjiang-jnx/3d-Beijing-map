// 东四 faces[330..339]，轮廓 © OpenStreetMap contributors。登记高均为估值。
// F/G 与双季亮度差仅作屋形线索，坡度、分段、材质及门窗均为推断；原边号从 0 起。
const mix=([x,y],[a,b],s)=>[x+(a-x)*s,y+(b-y)*s]
function parts(shop,[,,h,,,,,mask,raw]){
  const p=[0,2,4,6].map(i=>[raw[i]/10,-raw[i+1]/10])
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const rect=(a,b,c,d)=>[at(a,b),at(c,b),at(c,d),at(a,d)]
  const face=(q,color,k='roof')=>q.length===3?shop.face('plain',q,color,k):shop.quad('plain',q,color,k)
  const panel=(a,b,z,t,c,k='building')=>face([[...a,z],[...b,z],[...b,t],[...a,t]],c,k)
  const band=(z,t,c,k='building',ring=p)=>shop.wall('plain',ring,z,t-z,c,k)
  function slab(z,t,c,top=c,ring=p){
    band(z,t,c,'roof',ring)
    shop.horizontal('plain',ring,t,top,'roof')
  }
  // 分割墙面，洞口向环内退；共墙忽略全部开口。
  function wall(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    let start=a
    if(mask&(1<<i))for(const [s,e,low,high,fill=0x455456,d=.13] of holes){
      const A=mix(a,b,s),B=mix(a,b,e)
      const inset=([x,y])=>[x-d*dy/l,y+d*dx/l]
      const C=inset(B),D=inset(A)
      panel(start,A,z,t,c)
      if(low>z)panel(A,B,z,low,c)
      panel(A,B,high,t,c)
      panel(A,D,low,high,0x797268);panel(D,C,low,high,fill);panel(C,B,low,high,0x706859)
      face([A,B,C,D].map(r=>[...r,low]),0xa39a89,'building')
      face([D,C,B,A].map(r=>[...r,high]),0x655f56,'building')
      start=B
    }
    panel(start,b,z,t,c)
  }
  // 沿长边铺一条坡面，补齐两端山墙；允许平脊和折坡。
  function strip(base,v,z,w,t,c,end=0x958c80){
    const a=at(0,v),b=at(1,v),d=at(0,w),e=at(1,w)
    face([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [x,y,reverse] of [[b,e,false],[a,d,true]]){
      const q=[[...x,base],[...y,base]]
      if(t>base)q.push([...y,t])
      if(z>base)q.push([...x,z])
      if(q.length>2)face(reverse?q.reverse():q,end,'building')
    }
  }
  return {h,p,at,rect,face,wall,band,slab,strip}
}

// 644 F +17/-1，浅暖灰斜置方厅；推断双层檐口与三面收边，留短端排水。
function court({wall,band,slab,rect,h}){
  band(0,.26,0x82786a)
  wall(0,.26,4.05,0xc2b4a1,[[.09,.32,.91,2.86],[.39,.59,.26,3,0x624937,.31],[.67,.91,.91,2.86]])
  wall(1,.26,4.05,0xb2a694,[[.32,.7,2.32,3.22]])
  wall(2,.26,4.05,0xb8ab99,[[.18,.35,1.5,2.8],[.65,.82,1.5,2.8]])
  wall(3,.26,4.05,0xb2a694)
  band(4.05,4.17,0x756e66,'roof');slab(4.17,4.34,0xc7bcac,0xaba399)
  slab(4.34,h,0xb9afa0,0xc5bcaf,rect(0,0,1,.036))
  slab(4.34,h,0xb9afa0,0xc5bcaf,rect(0,.964,1,1))
  slab(4.34,h,0xb9afa0,0xc5bcaf,rect(0,.036,.025,.964))
}

// 972 G +15/-120，季间反号，不按极差夸大坡度；近中脊、短平脊瓦，三间前墙。
function threeBays({wall,band,strip,h}){
  wall(0,0,3.42,0xb0a590,[[.075,.29,.78,2.58],[.41,.59,.09,2.77,0x614736,.24],[.71,.925,.78,2.58]])
  wall(1,0,3.42,0x9d9486);wall(3,0,3.42,0x9d9486)
  wall(2,0,3.42,0xa59c8d,[[.42,.58,2.06,2.78]])
  band(3.42,3.58,0x65574a,'roof')
  strip(3.58,0,3.58,.47,h,0xaaa798)
  strip(3.58,.47,h,.51,h,0x777467)
  strip(3.58,.51,h,1,3.58,0x85847c)
}

// 627 F -12/+12，极浅长条；推断低平库房，长向高窗带和局部抬高的采光顶。
function gallery({wall,slab,rect,h}){
  wall(0,0,3.9,0x9b978c,[[.055,.19,.07,3.18,0x595853,.2],[.29,.46,2.23,3.29],[.5,.67,2.23,3.29],[.71,.94,2.23,3.29]])
  wall(1,0,3.9,0x928f86,[[.3,.69,.06,2.35,0x534940]])
  wall(2,0,3.9,0x969286);wall(3,0,3.9,0x928f86)
  slab(3.9,4.1,0x696760,0x84847e)
  slab(4.1,4.48,0x535f60,0x82817a,rect(.31,.31,.89,.68))
  slab(4.48,h,0x706f68,0x999993,rect(.3,.26,.9,.73))
}

// 622 F +18/-1，暖红屋面，宽跨入口上方抬高一段，侧墙小窗错开。
function redDeck({wall,slab,rect,h}){
  wall(0,0,3.98,0xb69378,[[.08,.43,.03,3.36,0x604a40,.35],[.55,.68,.1,2.48,0x534239],[.75,.93,1.05,2.48]])
  wall(1,0,3.98,0xa98873,[[.55,.82,1.54,2.84]])
  wall(2,0,3.98,0xb19883,[[.12,.37,1.72,2.62]])
  wall(3,0,3.98,0x9d816c,[[.22,.42,2.47,3.28]])
  slab(3.98,4.2,0x805f51,0xa27b6b)
  slab(4.2,h,0x926b5a,0xb08974,rect(0,0,.48,1))
}

// 621 F +2/-1，几乎等亮的赭色长平顶；推断双户共檐，后侧一道挡水坎。
function paired({wall,band,slab,rect,h}){
  band(0,.17,0x827364)
  wall(0,.17,4.23,0xc1a68b,[[.045,.21,.97,2.7],[.26,.345,.17,2.57,0x624a39],[.39,.46,1.43,2.7],[.54,.63,1.43,2.7],[.67,.75,.17,2.57,0x604934],[.79,.955,.97,2.7]])
  wall(1,.17,4.23,0xab9380);wall(3,.17,4.23,0xab9380)
  wall(2,.17,4.23,0xb09a85,[[.19,.32,2.31,3.02],[.69,.8,2.31,3.02]])
  slab(4.23,4.43,0x755c4f,0x98806d)
  slab(4.43,h,0x897460,0xae917a,rect(0,.955,1,1))
}

// 624 G -31/-23，两季同向，暗灰偏脊，亮坡檐脚缓折；长墙分作不等宽四间。
function longPitch({wall,band,strip,h}){
  wall(0,0,3.31,0x9f9688,[[.04,.18,.8,2.47],[.22,.3,.08,2.57,0x574433],[.35,.49,.8,2.47],[.56,.65,1.15,2.47],[.69,.77,.08,2.57,0x554437],[.81,.95,.8,2.47]])
  wall(1,0,3.31,0x8d8478,[[.37,.62,1.8,2.56]])
  wall(2,0,3.31,0x968d80,[[.28,.38,2.13,2.8],[.71,.83,2.13,2.8]])
  wall(3,0,3.31,0x8d8478)
  band(3.31,3.48,0x544c41,'roof')
  strip(3.48,0,3.48,.12,3.61,0x827d76)
  strip(3.48,.12,3.61,.55,h,0x918a80)
  strip(3.48,.55,h,1,3.48,0x6b6661)
}

// 619 F -3/+4，共墙 0、2，狭长通道只在两端开门；推断中段低顶，两端高低不同。
function passage({wall,slab,rect,h}){
  wall(0,0,3.92,0x908b82);wall(2,0,3.92,0x908b82)
  wall(1,0,3.92,0xa79e90,[[.13,.87,.04,3.31,0x514b42,.46]])
  wall(3,0,3.92,0xada494,[[.12,.52,.09,2.55,0x55483b,.22],[.63,.89,1.21,2.55]])
  slab(3.92,4.14,0x746e65,0x8a8780)
  slab(4.14,h,0x999185,0x938f86,rect(.8,0,1,1))
  slab(4.14,4.37,0x807c73,0x89857c,rect(0,0,.13,1))
}

// 620 F +20/+5，边 1 封实；推断低差排水平屋面，边 2 高侧连续气窗。
function drain({wall,band,strip,h}){
  wall(0,0,3.7,0xa49c8d,[[.08,.25,.08,2.72,0x51463b,.18],[.35,.63,1.14,2.72],[.72,.91,1.14,2.72]])
  wall(1,0,3.7,0x91897c);wall(2,0,3.7,0x979083);wall(3,0,3.7,0x998f81)
  band(3.7,4.03,0x746e66)
  wall(2,4.03,h,0x938c82,[[.12,.49,4.1,4.4],[.52,.88,4.1,4.4]])
  wall(0,4.03,4.43,0x716b64)
  strip(4.03,0,4.43,1,h,0x7e7c76)
}

// 618 G +3/-102，强差仅一季；推断长硬山，边 1 共墙无洞，双门与高窗分列两侧。
function range({wall,band,strip,h}){
  band(0,.32,0x71695e)
  wall(0,.32,3.55,0xa79c89,[[.04,.14,1,2.62],[.175,.24,.32,2.84,0x543e30,.29],[.27,.4,1,2.62],[.45,.55,1,2.62],[.6,.71,1,2.62],[.75,.84,.32,2.84,0x594333,.29],[.87,.96,1,2.62]])
  wall(1,.32,3.55,0x91877a)
  wall(2,.32,3.55,0x998f81,[[.12,.23,2.18,2.94],[.44,.56,2.18,2.94],[.78,.87,2.18,2.94]])
  wall(3,.32,3.55,0x938979,[[.36,.64,1.24,2.43]])
  band(3.55,3.72,0x625649,'roof')
  strip(3.72,0,3.72,.5,h,0x99948a)
  strip(3.72,.5,h,.91,3.8,0x76726c)
  strip(3.72,.91,3.8,1,3.72,0x67645f)
}

// 291 G -7/-9，绿量较高、坡差弱；推断低缓双坡，一端收成小斜面，入口留在另一端。
function clipped({p,at,face,wall,band,h}){
  wall(0,0,3.64,0x969383,[[.1,.32,.94,2.68],[.42,.6,.94,2.68],[.71,.89,1.47,2.68]])
  wall(1,0,3.64,0x888579)
  wall(2,0,3.64,0x939080,[[.17,.3,1.79,2.65],[.65,.78,1.79,2.65]])
  wall(3,0,3.64,0xa19b88,[[.16,.48,.06,2.62,0x554637,.26],[.59,.85,1.09,2.62]])
  band(3.64,3.87,0x595548,'roof')
  const [a,b,c,d]=p.map(r=>[...r,3.87]),x=[...at(0,.49),h],y=[...at(.85,.49),h]
  face([a,b,y,x],0x818276);face([b,c,y],0x717368);face([y,c,d,x],0x76786d)
  face([d,a,x],0x948e7e,'building')
}

const designs=new Map([[644,court],[972,threeBays],[627,gallery],[622,redDeck],[621,paired],
  [624,longPitch],[619,passage],[620,drain],[618,range],[291,clipped]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
