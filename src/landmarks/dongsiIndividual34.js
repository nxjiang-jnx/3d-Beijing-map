// 东四 faces[340..349]，原环 © OpenStreetMap contributors。登记高度为估值。
// G/F 与双季短轴亮差仅作线索；以下坡折、分段高度、材质和开口全部为推断。
function tools(shop,[,,h,,,,,mask,raw]){
  const p=[0,2,4,6].map(i=>[raw[i]/10,-raw[i+1]/10])
  const mix=([x,y],[X,Y],s)=>[x+(X-x)*s,y+(Y-y)*s]
  const uv=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const rect=(a,b,c,d)=>[uv(a,b),uv(c,b),uv(c,d),uv(a,d)]
  const skin=(q,c,k='roof')=>shop[q.length===3?'face':'quad']('plain',q,c,k)
  const panel=(a,b,z,t,c)=>skin([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  const band=(z,t,c,r=p,k='building')=>shop.wall('plain',r,z,t-z,c,k)
  const slab=(r,z,t,c)=>{band(z,t,c,r,'roof');shop.horizontal('plain',r,t,c,'roof')}
  // 按原边方向向内挖洞；共墙仍封口，不设窗。
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)
    const inset=([x,y],d)=>[x-dy*d/len,y+dx*d/len]
    let start=0
    if(mask&(1<<i))for(const [u,v,s,l,fill=0x425054,d=.13] of holes){
      const A=mix(a,b,u),B=mix(a,b,v),C=inset(B,d),D=inset(A,d)
      if(start<u)panel(mix(a,b,start),A,z,t,c)
      if(s>z)panel(A,B,z,s,c)
      if(l<t)panel(A,B,l,t,c)
      panel(A,D,s,l,0x776f63);panel(D,C,s,l,fill);panel(C,B,s,l,0x898172)
      skin([A,B,C,D].map(q=>[...q,s]),0xaaa293,'building')
      skin([D,C,B,A].map(q=>[...q,l]),0x726c61,'building')
      start=v
    }
    if(start<1)panel(mix(a,b,start),b,z,t,c)
  }
  // 一条沿长轴的坡带及山端封边；各屋面自行指定剖面。
  function strip(base,v,z,w,t,c,end=0x948d81){
    const a=uv(0,v),b=uv(1,v),d=uv(0,w),e=uv(1,w)
    skin([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [x,y] of [[b,e],[a,d]]){
      const q=[[...x,base],[...y,base]]
      if(t>base)q.push([...y,t])
      if(z>base)q.push([...x,z])
      if(q.length>2)skin(x===a?q.reverse():q,end,'building')
    }
  }
  return {h,p,uv,rect,skin,panel,band,slab,edge,strip}
}

// 623 深进深 G，-19/-77，后坡明显偏暗；低台三间，前檐缓折、厚脊。
function deep({h,edge,band,strip}){
  band(0,.23,0x736f65)
  edge(0,.23,3,0xa39b89,[[.08,.31,.9,2.47],[.42,.58,.23,2.63,0x563f32,.32],[.69,.92,.9,2.47]])
  edge(1,.23,3,0x938e80,[[.64,.79,1.78,2.43]])
  edge(2,.23,3,0x918d80,[[.16,.33,1.6,2.4],[.66,.82,1.6,2.4]])
  edge(3,.23,3,0x938e80)
  strip(3,0,3,.13,3.2,0x88897e)
  strip(3,.13,3.2,.47,h-.09,0x929387)
  strip(3,.47,h-.09,.49,h,0x777970)
  strip(3,.49,h,.51,h-.09,0x62645d)
  strip(3,.51,h-.09,1,3,0x555b54)
}

// 1153 仅深2.1m，F +36/+18；高侧窗上方平板，背边亮压顶。
function gallery({h,p,rect,band,edge,slab}){
  edge(0,0,3.18,0x99958c,[[.05,.22,.12,2.67,0x594c42],[.29,.53,1.1,2.58],[.57,.81,1.1,2.58],[.86,.95,.1,2.47,0x655343]])
  edge(1,0,3.18,0xaaa69b);edge(2,0,3.18,0xaaa79e);edge(3,0,3.18,0x939187)
  band(3.18,3.4,0x757571)
  edge(2,3.4,4.18,0xb3afa6,[[.09,.46,3.5,4.04],[.5,.9,3.5,4.04]])
  for(const i of [0,1,3])edge(i,3.4,4.18,0x99978e)
  slab(p,4.18,4.39,0x858683);slab(rect(0,.88,1,1),4.39,h,0xb5b4ad)
}

// 617 G +20/+86；窄长偏脊，亮坡朝边2，双户错开门窗。
function pair({h,edge,band,strip}){
  edge(0,0,3.46,0x918576,[[.13,.26,1.85,2.58],[.71,.87,1.85,2.58]])
  edge(1,0,3.46,0xa09380)
  edge(2,0,3.46,0xb0a490,[[.06,.16,.08,2.6,0x624637],[.21,.44,.84,2.5],[.54,.73,.93,2.5],[.79,.93,.08,2.6,0x594031]])
  edge(3,0,3.46,0xa09380,[[.32,.56,1.2,2.3]])
  band(3.46,3.62,0x675e52)
  strip(3.62,0,3.62,.42,h,0x56524c)
  strip(3.62,.42,h,.91,3.78,0xa59e8d)
  strip(3.62,.91,3.78,1,3.62,0x878072)
}

// 628 斜向近方 G -44/-35；亮灰硬山，山面通高门与上亮。
function gate({h,edge,band,strip}){
  band(0,.12,0x898477)
  edge(0,.12,3.39,0xc3bbac,[[.13,.36,1,2.63],[.46,.69,1,2.63]])
  edge(1,.12,3.39,0xb3aa9a,[[.21,.79,.12,2.71,0x604c3f,.36]])
  edge(2,.12,3.39,0xaaa294)
  edge(3,.12,3.39,0xb8afa1,[[.62,.81,.12,2.34,0x705947]])
  edge(1,3.39,3.75,0xb3aa9a,[[.32,.68,3.4,3.68]])
  for(const i of [0,2,3])edge(i,3.39,3.75,0xb7ae9f)
  strip(3.75,0,3.75,.5,h,0xb5afa5,0xb3aa9a)
  strip(3.75,.5,h,1,3.75,0x838078,0xb3aa9a)
}

// 634 F +2/-13 无稳定坡向；窄库端入，平顶局部抬高通风帽。
function store({h,p,rect,edge,band,slab}){
  band(0,.32,0x777365)
  edge(0,.32,3.88,0x928d7e,[[.22,.36,2.33,2.95],[.61,.79,2.33,2.95]])
  edge(1,.32,3.88,0x989386,[[.17,.82,.32,2.85,0x554d40,.21]])
  edge(2,.32,3.88,0x858479);edge(3,.32,3.88,0x8e887a)
  slab(p,3.88,4.11,0x797c72)
  const vent=rect(.14,.29,.36,.71)
  band(4.11,4.48,0x50554e,vent);slab(vent,4.48,h,0x95978c)
}

// 636 G -15/+13 明暗反转，浅色近等坡；边0贴635，边2长排窗。
function range({h,edge,band,strip}){
  band(0,.4,0x80796e)
  edge(0,.4,3.85,0xa4a094)
  edge(1,.4,3.85,0xb0ab9e,[[.22,.55,.4,2.74,0x63493a]])
  edge(2,.4,3.85,0xb5afa3,[[.07,.24,1.06,2.81],[.27,.44,1.06,2.81],[.47,.64,1.06,2.81],[.78,.91,.4,2.81,0x604c41,.23]])
  edge(3,.4,3.85,0xb0ab9e)
  strip(3.85,0,3.85,.48,h-.07,0x928f87)
  strip(3.85,.48,h-.07,.52,h,0xada89d)
  strip(3.85,.52,h,1,3.85,0x8d8b83)
}

// 635 边2共墙；G -6/-15 暗瓦，矮檐，外侧宽双扇与端部高窗。
function darkWing({h,edge,band,strip}){
  edge(0,0,3.21,0x918b79,[[.09,.29,1.14,2.42],[.42,.84,.09,2.83,0x504539,.27]])
  edge(1,0,3.21,0x847f70,[[.23,.7,2.14,2.73]])
  edge(2,0,3.21,0x817e72);edge(3,0,3.21,0x878374)
  band(3.21,3.37,0x595448)
  strip(3.37,0,3.37,.56,h,0x75786d,0x878374)
  strip(3.37,.56,h,1,3.37,0x64675e,0x878374)
}

// 633 长21m，F -2/+5；分段平屋面，中部高门厅，两端低翼。
function longBar({h,p,rect,edge,slab}){
  const lights=[[.045,.16,1.21,2.39],[.2,.32,1.21,2.39],[.39,.48,.06,2.94,0x594c40,.29],[.54,.66,1,2.42],[.7,.82,1,2.42],[.88,.94,.1,2.45,0x625449]]
  edge(0,0,3.47,0xaba599,lights)
  edge(1,0,3.47,0x969389);edge(3,0,3.47,0x969389)
  edge(2,0,3.47,0x96968e,[[.11,.33,2.23,2.81],[.64,.91,2.23,2.81]])
  slab(p,3.47,3.7,0x80827f)
  const lobby=rect(.355,0,.51,1)
  slab(lobby,3.7,4.39,0xaaa79b);slab(lobby,4.39,h,0x898b86)
  slab(rect(.51,.92,1,1),3.7,3.93,0x999a92)
}

// 640 G -14/-17，斜长浅瓦屋；两端山尖略收，侧入口与转角窗。
function angled({h,p,uv,edge,band,skin}){
  band(0,.18,0x918979)
  edge(0,.18,3.56,0xc2baab,[[.09,.23,.18,2.62,0x725444],[.43,.64,.78,2.66],[.69,.92,.78,2.66]])
  edge(1,.18,3.56,0xbbb3a4,[[.12,.43,.78,2.66]])
  edge(2,.18,3.56,0xaea99d,[[.57,.81,1.68,2.59]])
  edge(3,.18,3.56,0xb6afa0)
  const [a,b,c,d]=p.map(q=>[...q,3.56]),L=[...uv(.065,.5),h],R=[...uv(.935,.5),h]
  const x=[...uv(0,.32),4.2256],y=[...uv(0,.68),4.2256],s=[...uv(1,.32),4.2256],t=[...uv(1,.68),4.2256]
  skin([a,b,s,x],0xaaa69d);skin([x,s,R,L],0xaaa69d)
  skin([y,t,c,d],0x99968d);skin([L,R,t,y],0x99968d)
  skin([x,L,y],0x908e86);skin([s,t,R],0xa4a095)
  skin([d,a,x,y],0xb6afa0,'building');skin([b,c,t,s],0xbbb3a4,'building')
}

// 472 方形 F +18/+8；暖灰平顶，后侧退台小间，入口偏角。
function square({h,p,rect,band,edge,slab}){
  band(0,.16,0x746957)
  edge(0,.16,3.25,0xa19784,[[.13,.51,.94,2.48],[.67,.86,.16,2.63,0x603f30,.24]])
  edge(1,.16,3.25,0x998f7c);edge(2,.16,3.25,0xaca08b,[[.16,.35,1.35,2.39]])
  edge(3,.16,3.25,0xa59a86,[[.18,.37,1,2.44],[.42,.61,1,2.44]])
  slab(p,3.25,3.5,0x797263)
  slab(rect(.07,.56,.6,.95),3.5,4.42,0xa49a85)
  slab(rect(.07,.56,.6,.95),4.42,h,0x928c7e)
  slab(rect(0,0,1,.04),3.5,3.72,0x918978)
}

const designs=new Map([[623,deep],[1153,gallery],[617,pair],[628,gate],[634,store],
  [636,range],[635,darkWing],[633,longBar],[640,angled],[472,square]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
