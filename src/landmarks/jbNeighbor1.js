// gardens7/1_-1 (© OpenStreetMap contributors). Survey rings and source
// heights; roof slopes, colours, storeys and openings are provisional.
const west=[[1876.6,-421],[1859.1,-421],[1859.1,-412.4],[1876.7,-412.5],[1876.6,-418.3]]
const east=[[1889.6,-418.5],[1889.7,-415],[1901.5,-415.2],[1901.5,-433.3],[1889.9,-433.3]]
const slab=[[1674.9,-352.5],[1607.5,-351.1],[1607.6,-340.1],[1675.1,-341.5],[1675,-346]]
const court=[[1734.7,-346.6],[1678.6,-346.1],[1678.8,-326.7],[1689.3,-326.8],[1689.2,-334.5],[1722.9,-334.8],[1722.9,-328],[1734.8,-328.1]]
export const bounds=[west,east,slab,court].map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const views={
  jbNeighbor1:['金宝街东西厢房','东城区','金宝街',116.41279,39.91777,91,345,51,5],
  jbNeighbor1Court:['金宝街回院','东城区','金宝街',116.41038,39.91708,184,350,54,6]
}
export const modeled=[['jbNeighbor1',[1353573331,1353573357,263035041,263035042]]]

export function draw(shop){
  // All rings clockwise. No fascia, window or coping offset on party lines.
  function shell(r,h,wall,roof){
    for(let i=0;i<r.length;i++){
      const a=r[i],b=r[(i+1)%r.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])
      shop.face('concrete',[[...a,.06],[...b,.06],[...b,h(b)],[...a,h(a)]],wall,'building',l,h(a))
    }
    if(typeof roof==='number')shop.cap('concrete',r,h(r[0]),roof)
    else for(const tri of roof)shop.face('metal',tri.map(i=>[...r[i],h(r[i])]),0x777876,'roof',tri.map(i=>r[i]))
  }
  function bays(r,i,count,levels,pitch,width,door=-1){
    const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],l=Math.hypot(X-x,Z-z)
    const point=(u,d,y)=>[x+((X-x)*u-(Z-z)*d)/l,z+((Z-z)*u+(X-x)*d)/l,y]
    for(let j=0;j<count;j++)for(let k=0;k<levels;k++){
      const u=l*(j+.5)/count,entry=!k&&j===door,y=entry?.09:k*pitch+1.03,H=entry?2.68:1.72
      const panel=(m,d,w,b,h,c)=>shop.band(m,point(u-w/2,d,b),point(u+w/2,d,b),h,c,'building',w,h)
      panel('metal',.012,width+.14,y-.06,H+.12,0x696967)
      panel('glass',.023,width,y,H,entry?0x364449:0x53646a)
      panel('metal',.032,.055,y,H,0xaaa99e)
    }
  }
  // 401 abuts 403 and 408; 409 meets 408 only on the short west edge.
  shell(west,([,z])=>5.5-(z+421)*.115,0xb5ada0,[[0,1,4],[1,2,4],[2,3,4]])
  bays(west,2,5,1,4,2.14,3)
  shell(east,([x])=>5.5-(x-1889.6)*.08,0xa49e92,[[0,1,2],[0,2,4],[4,2,3]])
  bays(east,1,3,1,4,2.45,0)
  bays(east,2,5,1,4,1.88)
  // 1045 and 1051 meet the stepped returns of 1049 on both ends.
  shell(slab,()=>21.5,0xc4bcae,0x918f87)
  bays(slab,1,3,6,3.48,1.86)
  bays(slab,2,18,6,3.48,2.34,9)
  shell(court,()=>20.8,0xbdb7aa,0x888983)
  bays(court,1,5,6,3.38,2.15)
  bays(court,2,3,6,3.38,2.22)
  bays(court,3,2,6,3.38,1.86)
  bays(court,4,9,6,3.38,2.4,4)
  bays(court,5,2,6,3.38,1.86)
  bays(court,6,3,6,3.38,2.22)
}
