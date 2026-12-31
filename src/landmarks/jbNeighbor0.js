// gardens7/1_-1: original decimetre rings. Heights from register;
// roof forms, colours, storeys and openings are estimates, not surveyed.
const ring=dm=>Array.from({length:dm.length/2},(_,i)=>[dm[2*i]/10,dm[2*i+1]/10])
const court=ring([17914,-4717,17766,-4714,17767,-4618,17914,-4620,18135,-4624,18188,-4625,18195,-4625,18194,-4697,18193,-4860,17995,-4857,17997,-4718])
const annex=ring([18328,-4859,18328,-4793,18416,-4793,18416,-4816,18449,-4816,18449,-4859])
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
export const bounds=[court.map(geo),annex.map(geo)]
export const modeled=[['jbNeighbor383',[1353276817]],['jbNeighbor386',[1353276812]]]
export const views={
  jbNeighbor383:['金宝街北侧折角楼','东城区','金宝街',...geo([1806,-474]),74,12,49,5],
  jbNeighbor386:['金宝街北侧缺角小屋','东城区','金宝街',...geo([1838,-482.6]),29,344,44,2]
}

// Recess each opening into the clockwise footprint. No applied facade planes.
function facade(s,a,b,top,colour,bays,levels,entry=-1){
  const dx=b[0]-a[0],dz=b[1]-a[1],width=Math.hypot(dx,dz)/bays
  const p=(u,h,d=0)=>[a[0]+(dx*u+dz*d)/width/bays,a[1]+(dz*u-dx*d)/width/bays,h]
  const strip=(u,v,y,h)=>s.band('hutongBrick',p(u,y),p(v,y),h-y,colour,'building',v-u,h-y)
  if(!bays){s.band('hutongBrick',[...a,0],[...b,0],top,colour,'building',Math.hypot(dx,dz),top);return}
  for(let i=0;i<bays;i++){
    const l=(i+.22)*width,r=(i+.78)*width
    strip(i*width,l,0,top);strip(r,(i+1)*width,0,top)
    let base=0
    for(let j=0;j<levels;j++){
      const door=i===entry&&j===0,y=j*3.52+(door?.1:1.03),h=door?2.58:1.62
      strip(l,r,base,y)
      const frame=[[l,y],[r,y],[r,y+h],[l,y+h]]
      frame.forEach(([u,z],k)=>{
        const [v,t]=frame[(k+1)%4]
        s.face('concrete',[p(u,z),p(v,t),p(v,t,.14),p(u,z,.14)],0xc0b5a4)
      })
      s.band(door?'metal':'glass',p(l,y,.14),p(r,y,.14),h,door?0x604b40:0x506269)
      const mid=(l+r)/2
      s.band('metal',p(mid-.035,y,.12),p(mid+.035,y,.12),h,0x393d3d)
      base=y+h
    }
    strip(l,r,base,top)
  }
}

export function draw(shop){
  // 383: keep the 379 party wall blind up to the flat roof.
  court.forEach((a,i)=>{
    const b=court[(i+1)%court.length]
    facade(shop,a,b,10.74,0xb3a798,({1:2,3:6,7:4,8:5})[i]||0,3,i===3?2:-1)
  })
  shop.extrude('concrete',court,10.74,.26,0x89857e,'roof')

  // 386: south fall, flush verge on 385. Split at the reentrant corner.
  const roof=([x,z])=>[x,z,4.6-(z+485.9)*.8/6.6]
  annex.forEach((a,i)=>{
    const b=annex[(i+1)%annex.length],A=roof(a),B=roof(b)
    const low=Math.min(A[2],B[2])
    facade(shop,a,b,low,0xa49989,({1:3,4:1,5:4})[i]||0,1,i===1?0:-1)
    if(A[2]!==B[2])shop.face('hutongBrick',[[...a,low],[...b,low],A[2]>B[2]?A:B],0xa49989)
  })
  const [a,b,c,d,e,f]=annex.map(roof)
  shop.face('metal',[a,b,c,d],0x767471,'roof',8.8,6.6)
  shop.face('metal',[a,d,e,f],0x767471,'roof',12.1,4.3)
}
