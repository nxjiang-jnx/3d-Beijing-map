// gardens7/1_-1, decimetres. © OpenStreetMap contributors (ODbL).
// Heights estimated; June/December ortho medians inform tone only.
// Roof construction, levels and openings are conjectural.
const metres=points=>points.map(([x,z])=>[x/10,z/10])
const court=metres([[19019,-3712],[19026,-3424],[19091,-3425],[19086,-3622],
  [19097,-3622],[19097,-3612],[19217,-3615],[19216,-3629],[19224,-3629],
  [19229,-3429],[19296,-3430],[19291,-3718],[19221,-3716],[19084,-3713]])
const row=metres([[19517,-4635],[19464,-4636],[19464,-4569],[19464,-4561],
  [19534,-4560],[19645,-4562],[19645,-4635],[19623,-4636]])
export const bounds=[court,row].map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const views={
  jbNeighbor2Court:['金宝街北侧 · 三面围楼','东城区','金宝街',116.413207,39.917239,82,3,48,3],
  jbNeighbor2Row:['金宝街北侧 · 横屋','东城区','金宝街',116.413670,39.918141,52,24,49,2]
}
export const modeled=[['jbNeighbor2Court',[1068735556]],['jbNeighbor2Row',[1353573367]]]

// Subdivide the wall itself, keeping even the window frames on its plane.
function frontage(s,a,b,h,n,levels,entry,brick){
  const at=(t,y)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,y]
  const panel=(l,r,y,t,c=brick,m='hutongBrick')=>s.face(m,[at(l,y),at(r,y),at(r,t),at(l,t)],c)
  if(!n)return panel(0,1,0,h)
  for(let i=0;i<n;i++){
    const l=(i+.18)/n,r=(i+.82)/n,mid=(i+.5)/n
    panel(i/n,l,0,h);panel(r,(i+1)/n,0,h)
    let y=0
    for(let j=0;j<levels;j++){
      const door=!j&&i===entry,base=door?.08:j*3.55+1,top=j*3.55+2.65
      panel(l,r,y,base);panel(l,mid-.012/n,base,top,door?0x614c40:0x516263,'glass')
      panel(mid-.012/n,mid+.012/n,base,top,0x514e46,'metal')
      panel(mid+.012/n,r,base,top,door?0x614c40:0x586968,'glass');y=top
    }
    panel(l,r,y,h)
  }
}
export function draw(shop){
  // 1078: no openings on either south return against 1081 or north party wall.
  const bays=[9,0,6,0,0,4,0,0,6,0,9,0,4,0]
  court.forEach((a,i)=>frontage(shop,a,court[(i+1)%court.length],14.8,bays[i],4,i===5?1:-1,0xb2aba0))
  shop.cap('concrete',court,14.8,0x797b79,'roof')

  // 1181: two roof falls terminate at the surveyed edges, including the
  // short west joint with 1178. Only the exposed southwest bay has a door.
  const eave=4.66
  row.forEach((a,i)=>frontage(shop,a,row[(i+1)%row.length],eave,[2,2,0,3,0,0,0,0][i],1,i===3?0:-1,0xa58f7f))
  const west=[1946.4,-459.85,5.5],east=[1964.5,-459.85,5.5]
  const v=row.map(p=>[...p,eave])
  const roof=(...points)=>shop.face('metal',points,0x767471,'roof')
  roof(west,v[3],v[4]);roof(west,v[4],v[5],east)
  roof(west,east,v[6],v[7]);roof(west,v[7],v[0]);roof(west,v[0],v[1])
  shop.face('hutongBrick',[v[1],v[3],west],0xa58f7f)
  shop.face('hutongBrick',[v[5],v[6],east],0xa58f7f)
}
