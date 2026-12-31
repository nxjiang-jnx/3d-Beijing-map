// 东四 faces[410]，轮廓 © OpenStreetMap contributors；登记高度为估值。
// 1120 近方形，F，暖褐样色 [155,130,117]，双季短轴末端均暗 (-34/-35)。
// 明暗不足以认定坡脊；推断为单层前高后低的两段平顶，后跨深色防水层。
// mask 15 无共墙；分跨、材料、侧门凹进和高窗位置均为推断。
export const ids=[1120]
const mix=([x,y],[X,Y],s)=>[x+s*(X-x),y+s*(Y-y)]

export function replace(shop,[id,,h,,,,,mask,raw]){
  if(id!==1120)return false
  const [a,b,c,d]=[0,2,4,6].map(i=>[raw[i]/10,-raw[i+1]/10])
  const l=mix(a,d,.62),r=mix(b,c,.62),rear=h-.84
  const wall=0xb59884,glass=0x455358
  const quad=(points,color,kind='building')=>shop.quad('plain',points,color,kind)
  const panel=(p,q,z,t,color,kind)=>quad([[...p,z],[...q,z],[...q,t],[...p,t]],color,kind)
  function bay(i,p,q,t,openings){
    const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)
    let start=p
    if(mask&(1<<i))for(const [s,e,z,top,depth,fill=glass] of openings){
      const u=mix(p,q,s),v=mix(p,q,e)
      const inset=([x,y])=>[x-depth*dy/len,y+depth*dx/len]
      const j=inset(u),k=inset(v)
      panel(start,u,0,t,wall)
      if(z>0)panel(u,v,0,z,wall)
      panel(u,v,top,t,wall)
      panel(u,j,z,top,0x896e5c);panel(j,k,z,top,fill);panel(k,v,z,top,0x795f52)
      quad([u,v,k,j].map(p=>[...p,z]),0xb29e8d)
      quad([j,k,v,u].map(p=>[...p,top]),0x856e60)
      start=v
    }
    panel(start,q,0,t,wall)
  }
  // 前墙双联采光，右转入深门洞；后间留独立窄门及通风窗。
  bay(0,a,b,h-.2,[[.09,.36,.78,3.08,.16],[.39,.66,.78,3.08,.16],[.76,.92,0,2.78,.52,0x593e32]])
  bay(1,b,r,h-.2,[[.38,.84,2.48,3.55,.14]])
  bay(1,r,c,rear-.15,[[.27,.63,0,2.26,.19,0x655048]])
  bay(2,c,d,rear-.15,[[.16,.31,2.12,2.85,.1],[.61,.84,1.55,2.85,.14]])
  bay(3,d,l,rear-.15,[])
  bay(3,l,a,h-.2,[[.12,.39,1.16,2.94,.15]])
  panel(r,l,rear,h-.2,wall)
  const front=[a,b,r,l],back=[l,r,c,d]
  shop.wall('plain',front,h-.2,.2,0x916f60,'roof')
  shop.horizontal('plain',front,h,0xac9080,'roof')
  for(const [p,q] of [[r,c],[c,d],[d,l]])panel(p,q,rear-.15,rear,0x695751,'roof')
  shop.horizontal('plain',back,rear,0x806b61,'roof')
  return true
}
