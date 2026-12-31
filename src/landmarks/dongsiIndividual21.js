// 东四 faces[210..219]，轮廓 © OpenStreetMap contributors (ODbL)。原环边号及暴露位不变。
// 高度取登记值；下列体量分段、屋面、开口与材质均为推断。G/F 仅提案，季差不证明坡向。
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
  const rect=(u,v,r,s)=>[uv(u,v),uv(r,v),uv(r,s),uv(u,s)]
  return {p,h,uv,rect,edge,course,belt,cap,curb,panel,surface}
}

// 210 · 550 源1，+13/+19：低台基三间，偏脊窄平脊瓦，后坡较亮。
function threeBay({edge,course,h,belt}){
  belt(0,.15,0x716b61)
  edge(0,.15,2.44,0xb3a793,[[.09,.27,.78,2.02],[.41,.55,.15,2.22,0x604737,.23],[.69,.91,.78,2.02]])
  edge(1,.15,2.44,0xa79c8b)
  edge(2,.15,2.44,0xa99f90,[[.2,.35,1.52,2.06],[.7,.83,1.52,2.06]])
  edge(3,.15,2.44,0xa79c8b,[[.4,.6,1.02,1.92]])
  course(2.44,0,2.44,.45,h,0x707982)
  course(2.44,.45,h,.49,h,0x535e68)
  course(2.44,.49,h,1,2.44,0x808991)
}

// 211 · 560 源4，+3/-11：仅约1.45m宽，推断高窄通道、端门、侧高窗和纵向凸缘。
function passage({p,edge,belt,cap,rect,curb,h}){
  edge(0,0,4.28,0x898e85,[[.12,.29,2.96,3.83],[.42,.59,2.96,3.83],[.72,.89,2.96,3.83]])
  edge(1,0,4.28,0x9b998c,[[.16,.84,.04,2.55,0x434f49,.18]])
  edge(2,0,4.28,0x81857e)
  edge(3,0,4.28,0x94978d,[[.13,.87,.04,2.55,0x505a54]])
  belt(4.28,4.42,0x484f4c,'roof');cap(p,4.42,0x616f6a)
  curb(rect(0,.84,1,1),4.42,h,0x707a74)
}

// 212 · 566 源1，-12/-21：29m长低厅，两组宽门，折缓檐，末坡压暗。
function longHall({edge,course,h}){
  const lights=[.04,.14,.24,.34,.44,.54,.64,.74,.84].map(x=>[x,x+.062,1.24,2.02])
  edge(0,0,2.31,0xb7a98f,[[.05,.12,.7,1.94],[.18,.3,.02,2.2,0x665948,.3],[.41,.48,.7,1.94],[.52,.59,.7,1.94],[.7,.82,.02,2.2,0x665948,.3],[.88,.95,.7,1.94]])
  edge(1,0,2.31,0x9d907e,[[.21,.38,.86,1.92],[.62,.79,.86,1.92]])
  edge(2,0,2.31,0xafa38f,lights)
  edge(3,0,2.31,0x9d907e,[[.44,.56,.06,2.1,0x584831]])
  course(2.31,0,2.31,.13,2.43,0x968f80)
  course(2.31,.13,2.43,.52,h,0x958f7f)
  course(2.31,.52,h,.87,2.43,0x837e70)
  course(2.31,.87,2.43,1,2.31,0x777369)
}

// 213 · 485 源1，+1/-8：近方形低厅，宽侧入口，平顶中部退台采光带。
function squareHall({p,h,rect,edge,cap,curb,belt}){
  edge(0,0,2.48,0xb2a99d,[[.08,.24,.67,2.1],[.31,.47,.67,2.1],[.71,.9,.04,2.32,0x63584e,.38]])
  edge(1,0,2.48,0xa59c92,[[.15,.38,1.5,2.17],[.59,.82,1.5,2.17]])
  edge(2,0,2.48,0xaaa096,[[.45,.54,.06,2.16,0x625348]])
  edge(3,0,2.48,0xafa69a,[[.1,.32,.78,2.16],[.39,.61,.78,2.16],[.68,.9,.78,2.16]])
  belt(2.48,2.65,0x746f68,'roof');cap(p,2.65,0x8f8a86)
  const lantern=rect(.19,.39,.78,.6)
  belt(2.65,2.99,0x5d6b6e,'building',lantern);curb(lantern,2.99,h,0xaaa59c)
}

// 214 · 565 源4，+4/+6：浅色窄翼，双高装卸口、端部通风缝，前低后高微坡。
function loading({p,h,edge,course,panel}){
  edge(0,0,4.31,0xc4b39d,[[.07,.46,.03,3.68,0x736c60,.25],[.67,.82,.05,2.36,0x635447]])
  edge(1,0,4.31,0xb9aa96,[[.18,.82,3.18,3.76]])
  edge(2,0,4.31,0xbfb09c)
  edge(3,0,4.31,0xb9aa96,[[.18,.82,3.18,3.76]])
  course(4.31,0,4.31,.82,h,0xafa598);course(4.31,.82,h,1,h,0xb9afa4)
  panel(p[2],p[3],4.31,h,0xa79988)
}

// 215 · 540 源1，+25/-50 反转：不依单季定向，低矮截顶双坡，侧门偏置。
function clipped({h,edge,course}){
  edge(0,0,2.52,0xa39c8e,[[.08,.18,.06,2.21,0x564638],[.26,.48,.83,2.05],[.56,.68,.83,2.05],[.76,.91,.83,2.05]])
  edge(1,0,2.52,0x928c80,[[.55,.8,.05,2.13,0x514437]])
  edge(2,0,2.52,0x999489,[[.24,.46,1.65,2.12]])
  edge(3,0,2.52,0x928c80)
  course(2.52,0,2.52,.37,h,0x777b79);course(2.52,.37,h,.65,h,0x868987)
  course(2.52,.65,h,1,2.52,0x747876)
}

// 216 · 539 源1，+39/+4：弱一致亮端，低四坡收山；双联窗与端入口。
function hip({edge,p,uv,h,surface}){
  const z=2.35
  edge(0,0,z,0x999787,[[.12,.32,.73,1.96],[.35,.55,.73,1.96],[.72,.86,.03,2.14,0x544639]])
  edge(1,0,z,0x8d8b7e)
  edge(2,0,z,0x989487,[[.58,.8,1.34,1.99]])
  edge(3,0,z,0x908e81,[[.36,.61,.04,2.08,0x574a3f]])
  const [a,b,c,d]=p.map(q=>[...q,z]),l=[...uv(.24,.46),h],r=[...uv(.76,.46),h]
  surface([a,b,r,l],0x596463);surface([b,c,r],0x616e6b)
  surface([c,d,l,r],0x707c79);surface([d,a,l],0x65726e)
}

// 217 · 569 源4，+58/+57：斜置小间，强明暗陡双坡，山端高门。
function steep({edge,course,h,belt}){
  edge(0,0,3.12,0xaba192,[[.26,.72,.92,2.47]])
  edge(1,0,3.12,0xa3988a,[[.22,.73,.02,2.86,0x51483f,.27]])
  edge(2,0,3.12,0xb3a99c,[[.14,.37,1.73,2.55],[.62,.85,1.73,2.55]])
  edge(3,0,3.12,0x9d958a)
  belt(3.12,3.24,0x554e46);course(3.24,0,3.24,.5,h,0x595653);course(3.24,.5,h,1,3.24,0x938f8c)
}

// 218 · 564 源4，+5/+9：浅折顶高侧厅，连续上亮与下层分离。
function highLights({edge,course,h,belt}){
  edge(0,0,2.83,0xa7a396,[[.1,.29,.88,2.29],[.43,.57,.03,2.51,0x5e5042,.21],[.71,.9,.88,2.29]])
  edge(1,0,2.83,0x959385);edge(2,0,2.83,0x9e9c91,[[.12,.23,.04,2.32,0x51473e]])
  edge(3,0,2.83,0x959385,[[.32,.68,1,2.34]])
  belt(2.83,3.05,0x746f62)
  for(const i of [0,2])edge(i,3.05,4.07,0xaca99f,[[.07,.33,3.22,3.88],[.37,.63,3.22,3.88],[.67,.93,3.22,3.88]])
  for(const i of [1,3])edge(i,3.05,4.07,0x98968b)
  course(4.07,0,4.07,.61,h,0x686d68);course(4.07,.61,h,1,4.07,0x707570)
}

// 219 · 782 源4，-47/+14：反号不强判坡，方形主体、错层平台与偏角出顶间。
function cornerDeck({edge,rect,cap,p,h,curb,belt}){
  edge(0,0,3.54,0xb5ab9e,[[.09,.23,.04,2.62,0x574839,.32],[.39,.63,.81,2.71],[.68,.91,.81,2.71]])
  edge(1,0,3.54,0xa59d91,[[.37,.61,1.6,2.98]])
  edge(2,0,3.54,0xaca397,[[.12,.29,1.2,2.62],[.42,.59,1.2,2.62]])
  edge(3,0,3.54,0xa59d91,[[.17,.28,2.04,2.57],[.49,.6,2.42,2.95]])
  belt(3.54,3.72,0x7f776c,'roof');cap(p,3.72,0x898681)
  curb(rect(0,.58,1,1),3.72,3.96,0x817e79)
  const box=rect(.06,.64,.38,.96)
  belt(3.96,4.49,0xaba194,'building',box);curb(box,4.49,h,0x98948e)
}

const designs=new Map([[550,threeBay],[560,passage],[566,longHall],[485,squareHall],[565,loading],
  [540,clipped],[539,hip],[569,steep],[564,highLights],[782,cornerDeck]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
