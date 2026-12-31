// 东四 faces[240..249]，轮廓 © OpenStreetMap contributors (ODbL)，高度为登记估值。
// G/F 与两季短轴亮差只作线索；下列坡折、退台、材质、开间与用途均属推断，非实测。
// 四边形 u 沿边0，v 从边0走向边2；所有边号按原环，不重新排序。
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
  return {h,p,uv,surface,panel,belt,cap,edge,course}
}


// 335 斜置浅进深，+4/+39：亮后坡，前檐缓折，低台三开间。
function skew({edge,belt,course,h}){
  belt(0,.19,0x736c63)
  edge(0,.19,3.47,0xb3a494,[[.09,.29,.91,2.53],[.41,.57,.19,2.79,0x684436,.26],[.69,.91,.91,2.53]])
  edge(1,.19,3.47,0xa09689,[[.31,.52,2,2.61]])
  edge(2,.19,3.47,0xada294,[[.19,.42,1.55,2.38],[.62,.81,1.55,2.38]])
  edge(3,.19,3.47,0xa09689)
  course(3.47,0,3.47,.15,3.64,0x716962)
  course(3.47,.15,3.64,.52,h,0x817a74)
  course(3.47,.52,h,1,3.47,0x99928b)
}
// 777 +22/+1，暗瓦长条，边3共墙。通长过梁下双入口，窄平脊。
function rowHouse({edge,belt,course,h}){
  edge(0,0,3.18,0x998e7f,[[.05,.18,.94,2.46],[.22,.31,0,2.7,0x533c31,.32],[.38,.49,.94,2.46],[.54,.68,.94,2.46],[.73,.81,0,2.7,0x574237,.32],[.85,.96,.94,2.46]])
  edge(1,0,3.18,0x877e72,[[.4,.59,2.32,2.86]])
  edge(2,0,3.18,0x958b7e,[[.14,.25,1.8,2.41],[.71,.86,1.8,2.41]])
  edge(3,0,3.18,0x877e72)
  belt(3.18,3.39,0x584c41)
  course(3.39,0,3.39,.48,h,0x68645e)
  course(3.39,.48,h,.51,h,0x494642)
  course(3.39,.51,h,1,3.39,0x777269)
}
// 760 -9/+9 反号，暗色平顶，靠盲边2留一条高起的侧间。
function sideRoom({p,uv,edge,belt,cap,h}){
  belt(0,.38,0x605f58)
  edge(0,.38,3.91,0x979689,[[.08,.44,.38,3.18,0x494c47,.36],[.56,.89,1.14,2.98]])
  edge(1,.38,3.91,0x848479,[[.18,.37,2.11,3.22],[.43,.61,2.11,3.22]])
  edge(2,.38,3.91,0x868578)
  edge(3,.38,3.91,0x909086,[[.54,.71,.38,2.82,0x574f45]])
  const a=uv(0,.68),b=uv(1,.68),upper=[a,b,p[2],p[3]]
  cap([p[0],p[1],b,a],3.91,0x646863)
  belt(3.91,h,0x79796d,'building',upper);cap(upper,h,0x71736c)
}
// 310 -53/-34，亮面占前半，背坡深阴。高砖座与侧门，背墙仅高气窗。
function deepPitch({belt,edge,course,h}){
  belt(0,.32,0x756650)
  edge(0,.32,3.02,0xaa9476,[[.11,.39,.77,2.62],[.47,.79,.77,2.62]])
  edge(1,.32,3.02,0x958369,[[.21,.43,.32,2.64,0x573e29,.24]])
  edge(2,.32,3.02,0x887b66,[[.66,.83,2.18,2.59]])
  edge(3,.32,3.02,0x9e8b71)
  course(3.02,0,3.02,.56,h,0x92866e)
  course(3.02,.56,h,.88,3.31,0x594f44)
  course(3.02,.88,3.31,1,3.02,0x645c50)
}
// 311 +7/+15，宽进深，浅灰双坡两侧起翘檐折；深门廊偏左。
function broad({edge,belt,course,h}){
  edge(0,0,2.95,0xa59e8e,[[.08,.29,0,2.74,0x564237,.65],[.41,.61,.83,2.54],[.69,.9,.83,2.54]])
  edge(1,0,2.95,0x999182,[[.26,.45,1.21,2.32],[.54,.73,1.21,2.32]])
  edge(2,0,2.95,0x958e81,[[.28,.39,0,2.27,0x67574b],[.57,.85,1.46,2.33]])
  edge(3,0,2.95,0x90897d)
  belt(2.95,3.1,0x615348)
  course(3.1,0,3.1,.12,3.29,0x5d5c56)
  course(3.1,.12,3.29,.49,h,0x6c6b64)
  course(3.1,.49,h,.86,3.34,0x78776e)
  course(3.1,.86,3.34,1,3.1,0x696860)
}
// 308 梯形小间，-4/-113 单季极差不据以起脊，平板后段按阴影处理。
function wedge({p,uv,edge,belt,cap,h}){
  edge(0,0,4.32,0x9b9383,[[.12,.46,0,2.69,0x624c3d,.2],[.57,.86,1.43,2.68]])
  edge(1,0,4.32,0x8f887c,[[.32,.73,3.06,3.69]])
  edge(2,0,4.32,0x837c71)
  edge(3,0,4.32,0x979081,[[.33,.63,1.66,2.43]])
  belt(4.32,h,0xaaa498,'roof')
  const a=uv(0,.61),b=uv(1,.61)
  cap([p[0],p[1],b,a],h,0x86847c);cap([a,b,p[2],p[3]],h,0x595953)
}
// 307 +19/+31，长院房，亮后坡延长，前排五间中部退入，山端另设窄门。
function gallery({belt,edge,course,h}){
  belt(0,.15,0x726b61)
  edge(0,.15,2.88,0xa49884,[[.04,.17,.76,2.49],[.23,.36,.76,2.49],[.42,.58,.15,2.73,0x5d3c30,.79],[.64,.77,.76,2.49],[.83,.96,.76,2.49]])
  edge(1,.15,2.88,0x948878)
  edge(2,.15,2.88,0x998f80,[[.07,.22,1.58,2.4],[.39,.54,1.58,2.4],[.76,.91,1.58,2.4]])
  edge(3,.15,2.88,0x938778,[[.2,.36,.15,2.44,0x554939,.19]])
  belt(2.88,3.14,0x685242)
  course(3.14,0,3.14,.43,h,0x67625a)
  course(3.14,.43,h,.94,3.21,0x888177)
  course(3.14,.94,3.21,1,3.14,0x716a61)
}
// 319 -72/-27，冷灰瓦明暗分界显著。边2深凹双扇门，亮侧为连续高窗。
function shade({edge,belt,course,h}){
  edge(0,0,3.26,0xaaa99e,[[.08,.33,1.91,2.78],[.37,.62,1.91,2.78],[.66,.91,1.91,2.78]])
  edge(1,0,3.26,0x95948c)
  edge(2,0,3.26,0x97958b,[[.1,.25,1,2.44],[.4,.49,0,2.91,0x504740,.39],[.51,.6,0,2.91,0x504740,.39],[.75,.9,1,2.44]])
  edge(3,0,3.26,0x9d9c94,[[.57,.81,1.27,2.31]])
  belt(3.26,3.35,0x55554f)
  course(3.35,0,3.35,.51,h,0x9da09d)
  course(3.35,.51,h,1,3.35,0x666866)
}
// 318 斜方形亮平屋，+11/+37。边0共墙不开洞；退入的浅色顶台偏向边2。
function terrace({p,uv,belt,edge,cap,h}){
  belt(0,.22,0x918579)
  edge(0,.22,4.08,0xb4aa9c)
  edge(1,.22,4.08,0xc4b7a5,[[.14,.33,.22,2.93,0x79624e,.31],[.44,.81,.99,2.91]])
  edge(2,.22,4.08,0xcac0b0,[[.1,.44,.69,3.14],[.5,.85,.69,3.14]])
  edge(3,.22,4.08,0xbab1a5,[[.22,.61,2.44,3.34]])
  cap(p,4.08,0x938b82)
  const top=[uv(.09,.27),uv(.91,.27),uv(.91,.95),uv(.09,.95)]
  belt(4.08,h,0xb8aea0,'roof',top);cap(top,h,0xb3aca2)
}
// 317 -4/+4，无可靠受光方向，按G取等坡，边0、1封实，短端入口深退。
function endEntry({edge,belt,course,h}){
  edge(0,0,3.54,0x918174)
  edge(1,0,3.54,0x897a70)
  edge(2,0,3.54,0xa08c80,[[.13,.31,1.32,2.68],[.54,.83,1.02,2.68]])
  edge(3,0,3.54,0xa59486,[[.3,.68,0,2.51,0x5b4034,.34]])
  belt(3.54,3.66,0x735f54)
  course(3.66,0,3.66,.5,h,0x80746e)
  course(3.66,.5,h,1,3.66,0x81756f)
}
const designs=new Map([[335,skew],[777,rowHouse],[760,sideRoom],[310,deepPitch],[311,broad],
  [308,wedge],[307,gallery],[319,shade],[318,terrace],[317,endEntry]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
