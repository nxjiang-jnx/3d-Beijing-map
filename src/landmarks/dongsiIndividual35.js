// 东四 faces[350..359]，轮廓 © OpenStreetMap contributors。登记高度作顶高。
// 屋形按候选，分层、坡折、构件及开口均为推断；季差仅指导明暗。原环边0为 v=0。
const lerp=([x,y],[a,b],t)=>[x+(a-x)*t,y+(b-y)*t]
function tools(shop,[,,h,,,,,mask,raw]){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const uv=(u,v)=>lerp(lerp(p[0],p[1],u),lerp(p[3],p[2],u),v)
  const surface=(pts,c,k='roof')=>{
    if(pts.length===3)shop.face('plain',pts,c,k)
    else shop.quad('plain',pts,c,k)
  }
  const panel=(a,b,z,t,c,k='building')=>surface([[...a,z],[...b,z],[...b,t],[...a,t]],c,k)
  const belt=(z,t,c,k='building',ring=p)=>shop.wall('plain',ring,z,t-z,c,k)
  const cap=(ring,z,c)=>shop.horizontal('plain',ring,z,c,'roof')
  const curb=(ring,z,t,c)=>{belt(z,t,c,'roof',ring);cap(ring,t,c)}
  // Cut one storey along one edge. Sorted spans [start,end,sill,head,finish,depth].
  // Recesses replace the wall rather than painting coplanar rectangles over it.
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    const at=(s,d=0)=>[a[0]+dx*s-dy*d/l,a[1]+dy*s+dx*d/l]
    let last=0
    if(mask&(1<<i))for(const [s,e,low,high,fill=0x405054,d=.12] of holes){
      const A=at(s),B=at(e),C=at(e,d),D=at(s,d)
      if(last<s)panel(at(last),A,z,t,c)
      if(low>z)panel(A,B,z,low,c)
      if(high<t)panel(A,B,high,t,c)
      panel(A,D,low,high,0x746e62);panel(D,C,low,high,fill);panel(C,B,low,high,0x857e71)
      for(const y of [low,high]){
        const q=[A,B,C,D].map(r=>[...r,y])
        surface(y===low?q:q.reverse(),0xaaa192,'building')
      }
      last=e
    }
    if(last<1)panel(at(last),b,z,t,c)
  }
  // One transverse course, including its two rake closures.
  function course(base,v,z,w,t,c,end=0x89847a){
    const a=uv(0,v),b=uv(1,v),d=uv(0,w),e=uv(1,w)
    surface([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [i,j,rev] of [[b,e,false],[a,d,true]]){
      const q=[[...i,base],[...j,base]]
      if(t>base)q.push([...j,t])
      if(z>base)q.push([...i,z])
      if(q.length>2)surface(rev?q.reverse():q,end,'building')
    }
  }
  return {h,p,uv,surface,panel,belt,cap,curb,edge,course}
}

// 460 极长浅进深，-38/-2；推断连续低脊、成组小间，背面仅留气孔。
function rowHouse({edge,belt,course,h}){
  const c=0xa69c8e
  belt(0,.14,0x766f65)
  const bays=[]
  for(const x of [.02,.14,.26,.38,.53,.65,.77,.89])
    bays.push([x,x+.03,.14,2.19,0x60493a,.21],[x+.042,x+.091,.84,2.04])
  edge(0,.14,2.34,c,bays);edge(1,.14,2.34,c)
  edge(2,.14,2.34,c,[.12,.36,.61,.85].map(x=>[x,x+.029,1.72,2.06]))
  edge(3,.14,2.34,c);belt(2.34,2.45,0x51493f)
  course(2.45,0,2.45,.5,h,0x918e86)
  course(2.45,.5,h,1,2.45,0x73736f)
}

// 467 +43/+8，冷灰亮后坡；偏脊留宽前坡，山端另开侧门。
function sideEntry({edge,course,h}){
  edge(0,0,2.29,0x99938a,[[.12,.32,.8,2],[.41,.61,.8,2],[.7,.9,.8,2]])
  edge(1,0,2.29,0x928c82,[[.16,.48,0,2.09,0x4f4137,.24]])
  edge(2,0,2.29,0xb2afa7,[[.3,.46,1.41,1.97]])
  edge(3,0,2.29,0x908980)
  course(2.29,0,2.29,.57,h,0x6e797e)
  course(2.29,.57,h,.93,2.37,0x98a1a3)
  course(2.29,.93,2.37,1,2.29,0x777f82)
}

// 464 斜置短屋，-16/-71；推断高墙、暗陡背坡，宽门上方独立采光带。
function diagonal({edge,belt,course,h}){
  const c=0xbab4a8
  edge(0,0,2.62,c,[[.09,.53,0,2.44,0x634e3d,.32],[.68,.9,.98,2.23]])
  edge(1,0,2.62,c);edge(2,0,2.62,c);edge(3,0,2.62,c,[[.26,.62,1.3,2.32]])
  edge(0,2.62,3.29,c,[[.09,.53,2.69,3.17,0x647477]])
  for(const i of [1,2,3])edge(i,2.62,3.29,c)
  belt(3.29,3.42,0x807970)
  course(3.42,0,3.42,.56,h,0xaaa9a6)
  course(3.42,.56,h,1,3.42,0x777878)
}

// 465 七米余进深，双季稳定负差；推断带缓檐的高厅，中央门洞深退。
function tallHall({edge,belt,course,h}){
  const c=0xb2a799,z=3.61
  belt(0,.31,0x837b70)
  const lights=[.055,.214,.671,.83].map(x=>[x,x+.115,.83,3.06])
  lights.splice(2,0,[.417,.583,.31,3.35,0x54392b,.72])
  edge(0,.31,z,c,lights)
  for(const i of [1,3])edge(i,.31,z,c,[[.39,.61,2.05,3.04]])
  edge(2,.31,z,c,[.12,.32,.56,.76].map(x=>[x,x+.102,2.22,3.04]))
  course(z,0,z,.14,3.91,0x837b71);course(z,.14,3.91,.5,h,0x99948e)
  course(z,.5,h,.86,3.91,0x807c78);course(z,.86,3.91,1,z,0x706c66)
}

// 466 边0共墙；+9/+101 不足以定坡。推断亮平盖及沿共墙的压顶。
function strip({edge,belt,cap,curb,uv,p,h}){
  const c=0xb8b6b0
  edge(0,0,4.26,c);edge(1,0,4.26,c,[[.26,.7,0,2.48,0x62584e]])
  edge(2,0,4.26,c,[[.07,.29,1.6,3.54],[.34,.56,1.6,3.54],[.65,.93,1.6,3.54]])
  edge(3,0,4.26,c)
  belt(4.26,4.43,0x8e9090,'roof');cap(p,4.43,0xb7baba)
  curb([p[0],p[1],uv(1,.08),uv(0,.08)],4.43,h,0x898a88)
}

// 437 -18/+97 反号，暖灰平屋，推断后部抬高一跨，边0封闭。
function stepped({edge,p,uv,cap,curb}){
  const c=0xb6a38e
  edge(0,0,3.83,c);edge(1,0,3.83,c,[[.6,.82,.9,2.69]])
  edge(2,0,3.83,c,[[.08,.25,0,2.71,0x654937,.4],[.34,.59,.68,2.71],[.67,.92,.68,2.71]])
  edge(3,0,3.83,c,[[.14,.31,2.32,3.25],[.38,.55,2.32,3.25]])
  const a=uv(0,.44),b=uv(1,.44)
  cap([a,b,p[2],p[3]],3.83,0xb4a492)
  curb([p[0],p[1],b,a],3.83,4.6,0x97897b)
}

// 1159 季差缺测，保留八边凹口；推断两层，短颈设楼梯，长翼上有检修间。
function dogleg({edge,belt,p,cap,curb,h}){
  for(const z of [0,3.4]){
    const c=z?0xa39a8a:0x908576
    const panes=xs=>xs.map(x=>[x,x+.063,z+.87,z+2.69])
    const wall=(i,w)=>edge(i,z,z+3.4,c,w)
    wall(0,[[.31,.67,z+.42,z+2.86]])
    wall(1,z?[[.26,.58,4.4,6.06]]:[[.2,.62,0,2.94,0x364548,.57]])
    wall(2,panes([.07,.23,.39,.61,.77]));wall(3,[[.18,.39,z+1,z+2.5],[.58,.79,z+1,z+2.5]])
    wall(4,panes([.05,.15,.25,.35,.45,.65,.75,.85]))
    wall(5,[[.23,.68,z+1.52,z+2.59]]);wall(6,z?[[.44,.66,4.36,5.96]]:[[.4,.7,0,2.58,0x53473a]])
    wall(7)
  }
  belt(6.8,6.99,0x736c61,'roof');cap(p,6.99,0x827c72)
  curb([[1932,520],[1936,519.6],[1936.4,523.6],[1932.4,524]],6.99,h,0x69665e)
}

// 438 含绿、+8/-25，明暗不确定；推断两段错高屋脊，交界以山墙封差。
function tandem({edge,uv,surface,h}){
  const c=0xa59b88,z=3.22
  edge(0,0,z,c,[[.06,.15,0,2.52,0x594134,.29],[.22,.39,.91,2.47],[.56,.73,.91,2.47],[.81,.93,.91,2.47]])
  edge(1,0,z,c,[[.38,.65,0,2.36,0x514333]])
  edge(2,0,z,c,[[.18,.35,1.9,2.65],[.64,.78,1.9,2.65]]);edge(3,0,z,c)
  const a=u=>[...uv(u,0),z],b=u=>[...uv(u,1),z],r=(u,t)=>[...uv(u,.5),t]
  const s=.47,t=4.21
  surface([a(0),a(s),r(s,t),r(0,t)],0x808178);surface([r(0,t),r(s,t),b(s),b(0)],0x77796d)
  surface([a(s),a(1),r(1,h),r(s,h)],0x89867c);surface([r(s,h),r(1,h),b(1),b(s)],0x7b766b)
  for(const q of [[b(0),a(0),r(0,t)],[a(1),b(1),r(1,h)],[r(s,t),a(s),r(s,h)],[b(s),r(s,t),r(s,h)]])surface(q,c,'building')
}

// 463 -22/-16，暖暗瓦；推断窄平脊、厚台基和背面偏门。
function ridge({edge,belt,course,h}){
  const z=3.08,c=0x9c8e80
  belt(0,.38,0x70695e)
  edge(0,.38,z,c,[[.1,.3,1,2.61],[.4,.6,1,2.61],[.7,.9,1,2.61]])
  edge(1,.38,z,c);edge(3,.38,z,c,[[.29,.71,1.52,2.37]])
  edge(2,.38,z,c,[[.11,.24,.38,2.65,0x583f32,.31],[.53,.84,1.18,2.44]])
  course(z,0,z,.48,h,0x898078);course(z,.48,h,.52,h,0x635d54);course(z,.52,h,1,z,0x746f6b)
}

// 439 最暗小平顶，+1/-17；推断高实墙库房，端门、侧向高窗与双侧挡水缘。
function store({edge,cap,curb,uv,p,h}){
  const c=0x807d74,z=4.35
  edge(0,0,z,c,[[.48,.88,2.88,3.79]])
  edge(1,0,z,c,[[.13,.87,0,3.43,0x424747,.26]])
  edge(2,0,z,c);edge(3,0,z,c)
  cap(p,z,0x565e60)
  for(const v of [0,.955])curb([uv(0,v),uv(1,v),uv(1,v+.045),uv(0,v+.045)],z,h,0x737878)
}

const designs=new Map([[460,rowHouse],[467,sideEntry],[464,diagonal],[465,tallHall],[466,strip],
  [437,stepped],[1159,dogleg],[438,tandem],[463,ridge],[439,store]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
