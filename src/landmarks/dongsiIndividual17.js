// 东四 faces[170..179]，原环 © OpenStreetMap contributors (ODbL)。登记高度作最高点。
// G/F 仅为候选；下列檐高、折坡、退台、门窗与材料均为推断，季差不作坡度测量。
const mix=([x,y],[X,Y],s)=>[x+s*(X-x),y+s*(Y-y)]
function parts(shop,[,,h,,,,,mask,raw]){
  const p=[0,2,4,6].map(i=>[raw[i]/10,-raw[i+1]/10])
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const rect=(a,b,c,d)=>[at(a,b),at(c,b),at(c,d),at(a,d)]
  const face=(q,c,k='roof')=>shop[q.length===3?'face':'quad']('plain',q,c,k)
  const panel=(a,b,z,t,c)=>face([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  const lid=(ring,z,c)=>shop.horizontal('plain',ring,z,c,'roof')
  function block(ring,z,t,c,top){
    shop.wall('plain',ring,z,t-z,c,'roof');lid(ring,t,top)
  }
  // 原环逆时针，向左退进；共墙保留整面。洞口按边上起止比例、窗台、过梁排列。
  function wall(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)
    const inset=([u,v],d)=>[u-y*d/l,v+x*d/l]
    let start=a
    if(mask&(1<<i))for(const [s,e,low,high,fill=0x405053,d=.14] of holes){
      const A=mix(a,b,s),B=mix(a,b,e),C=inset(B,d),D=inset(A,d)
      panel(start,A,z,t,c);panel(A,B,z,low,c);panel(A,B,high,t,c)
      panel(A,D,low,high,0x70685e);panel(D,C,low,high,fill);panel(C,B,low,high,0x817970)
      face([A,B,C,D].map(q=>[...q,low]),0xa49c8d,'building')
      face([D,C,B,A].map(q=>[...q,high]),0x635e57,'building')
      start=B
    }
    panel(start,b,z,t,c)
  }
  // 单条横坡及两端山面，v 从边0指向边2。
  function slope(base,v,z,w,t,c,end){
    const [a,b,e,d]=rect(0,v,1,w)
    face([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [i,j,reverse] of [[b,e,false],[a,d,true]]){
      const q=[[...i,base],[...j,base]]
      if(t>base)q.push([...j,t])
      if(z>base)q.push([...i,z])
      if(q.length>2)face(reverse?q.reverse():q,end,'building')
    }
  }
  return {p,h,rect,wall,lid,block,slope}
}

// 543 G -6/-2：窄进深暗灰绿瓦，靠共墙0抬檐，院侧两窗夹深门。
function courtyard({wall,slope,h}){
  const z=2.39
  wall(0,0,z,0x817d72);wall(1,0,z,0x989185)
  wall(2,0,z,0xaaa193,[[.1,.32,.81,1.97],[.42,.57,.08,2.19,0x503d32,.27],[.67,.89,.81,1.97]])
  wall(3,0,z,0x968f82,[[.39,.61,1.63,2.05]])
  slope(z,0,z,.41,h,0x6c7670,0x968f82)
  slope(z,.41,h,.84,2.49,0x656e68,0x968f82)
  slope(z,.84,2.49,1,z,0x575f59,0x968f82)
}
// 571 F -24/+12：反号且有植被混色，暗平顶长条，断开两段压边，端门配高窗。
function service({wall,p,rect,block,h}){
  wall(0,0,2.77,0x88877e,[[.14,.28,1.74,2.32],[.36,.5,1.74,2.32],[.74,.88,1.74,2.32]])
  wall(1,0,2.77,0x969289,[[.15,.81,.09,2.42,0x454845,.22]])
  wall(2,0,2.77,0x858379,[[.58,.66,.12,2.18,0x584a3c]])
  wall(3,0,2.77,0x928d82)
  block(p,2.77,2.92,0x504f49,0x585f5b)
  block(rect(0,0,.56,.06),2.92,h,0x75776f,0x868983)
  block(rect(.63,0,1,.06),2.92,h,0x75776f,0x868983)
}
// 548 G -48/+4：首季强反差不稳定，中灰对坡留窄平脊；两组不等宽入户。
function longPair({wall,h,slope}){
  const z=2.48
  wall(0,0,z,0xb2a99d,[[.05,.19,.85,2.03],[.22,.31,.11,2.22,0x614b3c],[.39,.48,1,2],[.57,.72,.85,2.03],[.77,.89,.1,2.27,0x534238,.24]])
  wall(1,0,z,0x9f998f);wall(2,0,z,0x99948c,[[.3,.39,1.67,2.14],[.7,.79,1.67,2.14]])
  wall(3,0,z,0xa59d93)
  slope(z,0,z,.48,3.04,0x948e89,0xa59d93)
  slope(z,.48,3.04,.52,h,0xaaa39c,0xa59d93)
  slope(z,.52,h,1,z,0x777577,0xa59d93)
}
// 578 F +24/-35：亮冷灰薄顶；2.5m 窄体推断单层高间，长窗带上方退台。
function lantern({wall,h,p,rect,block}){
  wall(0,0,3.25,0xbcb6b0,[[.1,.29,.13,2.56,0x525254],[.38,.88,.92,2.45,0x546368,.21]])
  wall(1,0,3.25,0xaaa6a1);wall(2,0,3.25,0xaaa6a1);wall(3,0,3.25,0xb5aea4)
  block(p,3.25,3.49,0x777780,0x99979f)
  block(rect(.06,.17,.94,.94),3.49,4.4,0x52626c,0x929299)
  block(rect(.04,.14,.96,.97),4.4,h,0xc1bfc6,0xa09eac)
}
// 579 F +22/-8：近方体灰绿屋面，偏角低凸台、短面宽门和相邻两道竖窗。
function corner({wall,p,rect,block,h}){
  wall(0,0,4.09,0xaaa89b,[[.2,.36,.69,3.43],[.44,.6,.69,3.43]])
  wall(1,0,4.09,0xb1ac9f,[[.16,.81,.08,3.15,0x565952,.32]])
  wall(2,0,4.09,0x969588);wall(3,0,4.09,0x949389,[[.5,.8,2.76,3.52]])
  block(p,4.09,4.28,0x696b61,0x797c72)
  block(rect(.08,.52,.49,.91),4.28,h,0x65665e,0x85867c)
}
// 580 F -7/-7：双季弱降，深灰绿整板向边2微落；短边单门、侧面偏置高采光。
function drain({wall,slope,h}){
  const z=4.32
  wall(0,0,z,0x9c988e,[[.11,.28,2.4,3.55],[.32,.68,2.4,3.55]])
  wall(1,0,z,0xaaa497,[[.26,.64,.13,2.52,0x50453a,.21]])
  wall(2,0,z,0x8f8d82,[[.67,.86,1.04,2.19]]);wall(3,0,z,0x969386)
  wall(0,z,h,0x66665e);wall(2,z,4.46,0x616259)
  slope(z,0,h,1,4.46,0x6f716a,0x696961)
}
// 581 G +29/+4：深进深，边2较亮，推断缓收檐口、陡上坡；山门与侧廊窗。
function hall({wall,h,slope}){
  const z=3.05
  wall(0,0,z,0x999487,[[.14,.24,1.82,2.56],[.76,.86,1.82,2.56]])
  wall(1,0,z,0xada496,[[.28,.72,.12,2.77,0x573f32,.37]])
  wall(2,0,z,0xa9a192,[[.08,.26,.75,2.53],[.31,.49,.75,2.53],[.54,.72,.75,2.53],[.77,.94,.75,2.53]])
  wall(3,0,z,0x979083)
  slope(z,0,z,.13,3.26,0x555953,0x979083)
  slope(z,.13,3.26,.53,h,0x626560,0x979083)
  slope(z,.53,h,.88,3.23,0x797c76,0x979083)
  slope(z,.88,3.23,1,z,0x70736b,0x979083)
}
// 589 G +1/+17：中性灰，边0共墙，推断靠墙短坡，边2长坡下偏门和连续开间。
function attached({wall,slope,h}){
  const z=3.27
  wall(0,0,3.61,0x898780);wall(1,0,z,0x99948a,[[.28,.46,2.04,2.72]])
  wall(2,0,z,0xb0a698,[[.07,.23,.12,2.73,0x594238,.3],[.32,.5,.92,2.61],[.54,.72,.92,2.61],[.76,.93,.92,2.61]])
  wall(3,0,z,0x9d988f,[[.63,.82,.16,2.28,0x484037]])
  slope(z,0,3.61,.39,h,0x6f7071,0x99948a)
  slope(z,.39,h,1,z,0x7d7e7e,0x99948a)
}
// 582 G -8/-16：低长屋，两季同向变暗，浅双坡加暗侧披檐；中门与两翼窗。
function lowRange({wall,slope,h}){
  const z=2.25
  wall(0,0,z,0xa49b8b,[[.06,.19,.76,1.92],[.23,.36,.76,1.92],[.43,.57,.07,2.13,0x594435,.29],[.64,.77,.76,1.92],[.81,.94,.76,1.92]])
  wall(1,0,z,0x969184,[[.56,.74,.1,2.04,0x574b3e]])
  wall(2,0,z,0x908b83,[[.14,.23,1.53,1.99],[.48,.55,1.53,1.99],[.76,.85,1.53,1.99]])
  wall(3,0,z,0x9a958a)
  slope(z,0,z,.45,h,0x787b76,0x99948a)
  slope(z,.45,h,.74,2.48,0x686b66,0x99948a)
  slope(z,.74,2.48,1,z,0x5c605b,0x99948a)
}
// 588 G -41/+28：反号不判阴阳，暖灰居中脊帽；边0共墙，院面宽门配一对方窗。
function capped({wall,slope,h}){
  const z=3.38
  wall(0,0,z,0x89847b);wall(1,0,z,0xa19a8e,[[.16,.34,1.3,2.53],[.66,.84,1.3,2.53]])
  wall(2,0,z,0xb5a999,[[.08,.4,.1,2.89,0x594939,.34],[.51,.69,1.07,2.58],[.75,.93,1.07,2.58]])
  wall(3,0,z,0xa19a8e,[[.36,.62,2.38,2.96]])
  slope(z,0,z,.465,4.43,0x7f7974,0xa19a8e)
  slope(z,.465,4.43,.49,h,0x969086,0xa19a8e)
  slope(z,.49,h,.51,h,0xa7a095,0xa19a8e)
  slope(z,.51,h,.535,4.43,0x89857c,0xa19a8e)
  slope(z,.535,4.43,1,z,0x79766f,0xa19a8e)
}
const designs=new Map([[543,courtyard],[571,service],[548,longPair],[578,lantern],[579,corner],
  [580,drain],[581,hall],[589,attached],[582,lowRange],[588,capped]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
