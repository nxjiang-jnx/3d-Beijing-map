// 东四 faces[10..19]，轮廓 © OpenStreetMap contributors。按原边序，0 边至 2 边为横剖方向。
// 十面暴露位均全开；仍留窄边、回折处为实墙。下列双季差仅作明暗依据，
// 坡折、脊位、材料、层数、退口及用途均为推断，并非立面实测。高度沿用估值。
export const ids = [33,36,43,1019,1020,26,25,45,46,44]

const mix = (a,b,t) => a.map((x,i)=>x+(b[i]-x)*t)
function tools(shop,[,,height,,,,,open,raw]){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const patch=(color,points,kind='building')=>{
    if(points.length===3)shop.face('plain',points,color,kind)
    else shop.quad('plain',points,color,kind)
  }
  const strip=(a,b,z,h,c,kind)=>patch(c,[[...a,z],[...b,z],[...b,h],[...a,h]],kind)
  // 单边砌体：按洞口切开，补四面进深；同一层内各洞按边序排列。
  function edge(i,z,h,color,cuts=[]){
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1]
    let start=a
    if(open & (1<<i))for(const [l,r,s,t,depth,paint=0x414d50] of cuts){
      const u=mix(a,b,l),v=mix(a,b,r),d=depth/Math.hypot(dx,dy)
      const inset=([x,y])=>[x-d*dy,y+d*dx],w=inset(u),q=inset(v)
      strip(start,u,z,h,color)
      if(s>z)strip(u,v,z,s,color)
      if(t<h)strip(u,v,t,h,color)
      strip(u,w,s,t,0x706960)
      strip(w,q,s,t,paint)
      strip(q,v,s,t,0x625c54)
      for(const k of [s,t])patch(0x958c7d,[[...u,k],[...v,k],[...q,k],[...w,k]])
      start=v
    }
    strip(start,b,z,h,color)
  }
  // 一段坡面及两端封山；v=0 为第一条长边。仅用于四边形。
  const at=(u,v,z)=>[...mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v),z]
  const tile=(c,...pts)=>patch(c,pts.map(x=>at(...x)),'roof')
  function slope(base,v,z,w,h,c,end){
    tile(c,[0,v,z],[1,v,z],[1,w,h],[0,w,h])
    for(const u of [0,1]){
      const pts=[at(u,v,base),at(u,w,base)]
      if(h>base)pts.push(at(u,w,h))
      if(z>base)pts.push(at(u,v,z))
      patch(end,u?pts:pts.reverse())
    }
  }
  function deck(loop,z,c){shop.horizontal('plain',loop,z,c,'roof')}
  function rim(loop,z,h,c){loop.forEach((a,i)=>strip(a,loop[(i+1)%loop.length],z,h,c,'roof'))}
  return {edge,slope,tile,deck,rim,p,H:height}
}

export function replace(shop,row){
  if(!ids.includes(row[0]))return false
  const {edge,slope,tile,deck,rim,p,H}=tools(shop,row)
  switch(row[0]){
    case 33: { // +11/+27，暗灰偏绿，短脊四坡；东端窄门，南面两宽窗。
      const e=3.34,a=[.24,.47,H],b=[.78,.47,H]
      edge(0,0,e,0x968f81,[[.09,.41,.69,2.54,.16],[.52,.91,.69,2.54,.16]])
      edge(1,0,e,0x897f72,[[.21,.42,0,2.3,.32,0x584337]])
      edge(2,0,e,0x88867b,[[.32,.71,1.89,2.62,.1]])
      edge(3,0,e,0x827d74)
      tile(0x5f6562,[0,0,e],[1,0,e],b,a)
      tile(0x69706b,[1,0,e],[1,1,e],b)
      tile(0x727875,[1,1,e],[0,1,e],a,b)
      tile(0x606864,[0,1,e],[0,0,e],a)
      break
    }
    case 36: { // +16/+10，窄跨，北侧短坡，南侧缓坡接披檐；西山留气孔。
      const e=3.63
      edge(0,0,e,0x978f80)
      edge(1,0,e,0x918578,[[.39,.59,2.5,2.93,.12]])
      edge(2,0,e,0xa29583,[[.08,.23,0,2.45,.26,0x563f34],[.31,.56,.87,2.42,.13],[.61,.88,.87,2.42,.13]])
      edge(3,0,e,0x887e72)
      slope(e,0,e,.39,H,0x706d68,0x85796a)
      slope(e,.39,H,.82,3.79,0x807d78,0x85796a)
      slope(e,.82,3.79,1,e,0x77736c,0x85796a)
      break
    }
    case 43: { // +23/+48，两季均显著，南暗北亮；高折脊，两翼对开窗夹深门。
      const e=3.02
      edge(0,0,e,0xb2a597,[[.06,.33,.54,2.51,.19],[.404,.596,0,2.65,.54,0x50352b],[.67,.94,.54,2.51,.19]])
      edge(1,0,e,0x958f84)
      edge(2,0,e,0xaaa195,[[.13,.29,1.64,2.31,.14],[.71,.87,1.64,2.31,.14]])
      edge(3,0,e,0x958f84)
      slope(e,0,e,.19,3.39,0x717370,0x928779)
      slope(e,.19,3.39,.51,4.48,0x797a76,0x928779)
      slope(e,.51,4.48,.53,H,0x66655f,0x928779)
      slope(e,.53,H,.55,4.48,0xaaa99e,0x928779)
      slope(e,.55,4.48,1,e,0x999a95,0x928779)
      break
    }
    case 1019: { // 八边凸头楼，无双季差记录；平顶保留小折角，凸头竖窗，东侧连续楼梯带。
      for(const [i,c] of [[0,0xa1988c],[2,0xa1988c],[3,0x918979],[7,0x918979]])edge(i,0,25.4,c)
      edge(1,0,25.4,0xafa494,[[.37,.63,1.2,24.8,.21,0x505655]])
      edge(4,0,4.4,0x867d72,[[.08,.22,1,3.31,.2],[.63,.84,0,3.58,.59,0x444444]])
      edge(5,0,4.4,0xa29480,[[.12,.88,.52,3.62,.32]])
      edge(6,0,25.4,0xaba190,[[.12,.19,1,24.6,.25],[.27,.42,1.3,24.6,.21],[.5,.65,1.3,24.6,.21],[.73,.88,1.3,24.6,.21]])
      for(let z=4.4;z<25;z+=3.5){
        edge(4,z,z+3.5,0xb6ad9d,[.06,.28,.5,.72].map(l=>[l,l+.16,z+.78,z+2.78,.16]))
        edge(5,z,z+3.5,0xaea18d,[[.09,.45,z+.69,z+2.9,.19],[.55,.91,z+.69,z+2.9,.19]])
      }
      rim(p,25.4,25.83,0x675f55)
      deck(p,25.83,0x787267)
      const core=[[1938,896],[1938,891],[1942,891],[1942,896]]
      rim(core,25.83,H,0x8e8577)
      deck(core,H,0x9a9486)
      break
    }
    case 1020: { // +25/−10 反相，不据此起脊。平铺分缝，偏西采光顶，东侧宽卷门。
      edge(0,0,4.15,0x97978d,[[.09,.24,0,2.46,.24,0x53504a],[.34,.87,1.84,3.24,.17]])
      edge(1,0,4.15,0x8b908b,[[.16,.77,0,3.44,.39,0x606461]])
      edge(2,0,4.15,0x92938b)
      edge(3,0,4.15,0x878780,[[.19,.74,2.73,3.54,.12]])
      rim(p,4.15,4.32,0x535e5d)
      tile(0x677372,[0,0,4.32],[1,0,4.32],[1,.63,4.32],[0,.63,4.32])
      tile(0x6c7877,[0,.63,4.32],[1,.63,4.32],[1,1,4.32],[0,1,4.32])
      const light=[[1935,870],[1938.8,870],[1938.8,871.5],[1935,871.5]]
      rim(light,4.32,H,0x545754)
      deck(light,H,0x859593)
      break
    }
    case 26: { // L 形，无双季差记录；保留西北回臂，沿长边带窗，入口退到内角旁。
      edge(0,0,11.1,0xaba699,[[.24,.51,0,3.18,.54,0x50473e],[.68,.84,1.1,9.9,.2]])
      edge(5,0,11.1,0x968f84)
      for(const z of [0,3.9,7.5]){
        const top=z?z+3.6:3.9
        edge(1,z,top,0xb1ab9e,[.05,.28,.51,.74].map(t=>[t,t+.18,z+1,z+2.82,.23]))
        edge(2,z,top,0xbeb5a6,[[.04,.42,z+.86,z+2.92,.27],[.47,.53,z+.86,z+2.92,.21],[.58,.96,z+.86,z+2.92,.27]])
        edge(3,z,top,0xa9a294,[[.12,.34,z+1.24,z+2.66,.17],[.55,.84,z+1.24,z+2.66,.17]])
        edge(4,z,top,0xb3ac9f,[[.06,.36,z+.81,z+3,.23],[.42,.66,z+.81,z+3,.23],[.8,.96,z?z+.81:0,z+3,.46]])
      }
      rim(p,11.1,11.29,0x686e71)
      deck(p,11.29,0x747a7b)
      for(const x of [1772,1785,1798]){
        const vent=[[x,871],[x,867],[x+7,867],[x+7,871]]
        rim(vent,11.29,H,0x596062)
        deck(vent,H,0x878b8b)
      }
      break
    }
    case 25: { // +19/−4，弱差，东端收山、西端直山；南侧双户分门。
      const e=3.31,a=[.18,.54,H],b=[1,.54,H]
      edge(0,0,e,0x9f978d,[[.16,.39,1.43,2.49,.13],[.6,.84,1.43,2.49,.13]])
      edge(1,0,e,0x928479)
      edge(2,0,e,0xb1a495,[[.07,.29,.72,2.49,.16],[.33,.44,0,2.47,.35,0x593d31],[.56,.67,0,2.47,.35,0x593d31],[.71,.93,.72,2.49,.16]])
      edge(3,0,e,0x998e80)
      tile(0x7a7571,[0,0,e],[1,0,e],b,a)
      tile(0x827d79,[1,1,e],[0,1,e],a,b)
      tile(0x79736e,[0,1,e],[0,0,e],a)
      tile(0x928479,[1,0,e],[1,1,e],b)
      break
    }
    case 45: { // +9/−8，近等色；低平脊盖，南侧偏东通高门，西端竖窗。
      const e=3.48
      edge(0,0,e,0x908d85,[[.28,.69,2.11,2.84,.09]])
      edge(1,0,e,0xa29a8c,[[.25,.36,.89,2.86,.15],[.45,.56,.89,2.86,.15]])
      edge(2,0,e,0xa8a096,[[.08,.32,.91,2.71,.12],[.36,.58,.91,2.71,.12],[.69,.9,0,2.94,.46,0x50453c]])
      edge(3,0,e,0x918c83)
      slope(e,0,e,.475,H,0x797975,0x958d81)
      slope(e,.475,H,.525,H,0x97968e,0x958d81)
      slope(e,.525,H,1,e,0x7b7b77,0x958d81)
      break
    }
    case 46: { // −44/−7，首坡亮，浅暖色；斜向小跨，北坡下段折缓，南面单扇门配大窗。
      const e=3.5
      edge(0,0,e,0xb3a599,[[.11,.28,0,2.4,.29,0x63483a],[.4,.89,.79,2.51,.18]])
      edge(1,0,e,0x9e8e81)
      edge(2,0,e,0xafa193,[[.26,.48,1.9,2.67,.12]])
      edge(3,0,e,0x998a7d,[[.44,.7,1.03,2.16,.15]])
      slope(e,0,e,.58,H,0xa69e99,0x9e9187)
      slope(e,.58,H,.87,3.64,0x8d8582,0x9e9187)
      slope(e,.87,3.64,1,e,0x857e78,0x9e9187)
      break
    }
    case 44: { // +13/−19，不作强阴阳坡。窄屋西端收坡，东山开高窗，北侧进门。
      const e=3.76,a=[.22,.43,H],b=[1,.43,H]
      edge(0,0,e,0xaca695,[[.13,.85,1.34,2.49,.18]])
      edge(1,0,e,0x959285,[[.36,.64,2.46,3.15,.11]])
      edge(2,0,e,0xa49c90,[[.14,.35,0,2.54,.33,0x554438],[.62,.81,1.08,2.45,.14]])
      edge(3,0,e,0x989487)
      tile(0x8f928a,[0,0,e],[1,0,e],b,a)
      tile(0x8b8e86,[1,1,e],[0,1,e],a,b)
      tile(0x83877e,[0,1,e],[0,0,e],a)
      tile(0x959285,[1,0,e],[1,1,e],b)
      break
    }
  }
  return true
}
