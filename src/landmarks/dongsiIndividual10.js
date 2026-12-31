// faces[100..109] · OSM © OpenStreetMap contributors. u follows edge 0,
// v goes from edge 0 to edge 2. Comments: summer/winter contrast, open edges.
// Only the ring, height, colour samples and edge mask are constraints. All
// sections, drainage, floor divisions and recessed joinery are inferred.
export const ids = [542,546,144,573,574,572,570,51,50,85]
const glass=0x425055, wood=0x574135, iron=0x555958

export function replace(shop,row){
  const [id,,H,,rgb,,,mask,raw]=row
  if(!ids.includes(id))return false
  const tone=d=>((rgb[0]+d)<<16)+((rgb[1]+d)<<8)+rgb[2]+d
  function point([u,v,z]){
    const axis=i=>((1-v)*((1-u)*raw[i]+u*raw[i+2])+v*((1-u)*raw[i+6]+u*raw[i+4]))/10
    return [axis(0),-axis(1),z]
  }
  function patch(c,p,k='building'){
    const q=p.map(point)
    if(q.length===3)shop.face('plain',q,c,k)
    else shop.quad('plain',q,c,k)
  }
  const roof=(d,...p)=>patch(tone(d),p,'roof')
  // One roof course and its two rake infills, including vertical folds.
  function course(base,v,z,w,h,d,end=0x898277){
    roof(d,[0,v,z],[1,v,z],[1,w,h],[0,w,h])
    if(v===w || (z===base && h===base))return
    for(const u of [0,1]){
      const p=[[u,v,base],[u,w,base]]
      if(h!==base)p.push([u,w,h])
      if(z!==base)p.push([u,v,z])
      patch(end,u?p:p.reverse())
    }
  }
  // A masonry run. Cut actual holes, including sill, jambs and soffit.
  // Each aperture is [start,end,sill,head,finish,depth,lights].
  function wall(i,lo,hi,c,...holes){
    const at=(t,z,r=0)=>[[t,r,z],[1-r,t,z],[1-t,1-r,z],[r,1-t,z]][i]
    function rect(a,b,l,h,col,r=0){
      if(b>a && h>l)patch(col,[at(a,l,r),at(b,l,r),at(b,h,r),at(a,h,r)])
    }
    let x=0
    if(mask&(1<<i))for(const [a,b,l,h,col,r,n=1] of holes){
      rect(x,a,lo,hi,c); rect(a,b,lo,l,c); rect(a,b,h,hi,c)
      const rim=[[a,l],[b,l],[b,h],[a,h]]
      rim.forEach((p,j)=>{
        const q=rim[(j+1)%4]
        patch(j===0?0xb3a998:0x675f55,[at(...p),at(...q),at(...q,r),at(...p,r)])
      })
      rect(a,b,l,h,col,r)
      for(let k=1;k<n;k++){
        const t=a+(b-a)*k/n
        rect(t-.004,t+.004,l,h,0x96785b,r*.91)
      }
      x=b
    }
    rect(x,1,lo,hi,c)
  }
  switch(id){
    case 542: { // -5/+28, 1/2/3. Blind 0; shallow four-way falls to offset drain.
      const e=5.26, c=0xa6a197
      wall(0,0,e,c)
      wall(1,0,3.04,c,[.11,.39,.06,2.79,iron,.029,3],[.63,.75,.1,2.32,wood,.016])
      wall(1,3.04,e,0x918e85,[.13,.72,3.64,4.85,glass,.012,7])
      wall(2,0,e,c,[.19,.32,1.4,2.38,glass,.01,2],[.52,.86,1.4,2.38,glass,.01,4])
      wall(3,0,e,c,[.64,.8,2.55,4.7,glass,.019,2])
      const a=[0,0,H],b=[1,0,H],f=[1,1,H],g=[0,1,H],s=[.61,.44,5.31]
      roof(-3,a,b,s); roof(2,b,f,s); roof(9,f,g,s); roof(-5,g,a,s)
      for(let i=0;i<4;i++)wall(i,e,H,0x68665f)
      break
    }
    case 546: { // -11/+3, 0/2/3. Neutral slab with raised service strip along blind 1.
      const e=5.21,c=0xb0aa9f
      wall(0,0,e,c,[.09,.21,.09,2.46,wood,.024,2],[.34,.53,.87,2.35,glass,.01,3],[.61,.8,.87,2.35,glass,.01,3])
      wall(1,0,H,0x918d84)
      wall(2,0,e,c,[.26,.72,3.71,4.89,glass,.013,6])
      wall(3,0,2.74,0x948b7d,[.21,.48,.03,2.52,iron,.032,2])
      wall(3,2.74,e,c,[.19,.36,3.32,4.72,glass,.012,2],[.62,.79,3.32,4.72,glass,.012,2])
      roof(0,[0,0,e],[.85,0,e],[.85,1,e],[0,1,e])
      roof(-20,[.85,0,e],[.85,0,H],[.85,1,H],[.85,1,e])
      roof(8,[.85,0,H],[1,0,H],[1,1,H],[.85,1,H])
      for(const v of [0,1])patch(0x78756d,[[.85,v,e],[1,v,e],[1,v,H],[.85,v,H]])
      break
    }
    case 144: { // 0/-51, 0/1/3. Narrow tile bar, darker broken slope toward blind 2.
      const e=3.84,c=0x9d9789
      wall(0,0,e,c,[.06,.32,.91,2.61,glass,.04,4],[.39,.54,.07,2.76,wood,.087,2],[.63,.94,.91,2.61,glass,.04,4])
      wall(1,0,e,c,[.32,.67,2.73,3.44,glass,.013,2]); wall(2,0,e,0x817c74); wall(3,0,e,c)
      course(e,0,e,.41,4.51,6); course(e,.41,4.51,.45,H,17)
      course(e,.45,H,.49,4.49,-11); course(e,.49,4.49,.83,3.96,-18); course(e,.83,3.96,1,e,-9)
      break
    }
    case 573: { // -15/+28, only 3. Recessed tall gate; nearly level butterfly drain.
      const e=4.36,c=0x93928c
      wall(0,0,e,c); wall(1,0,e,c); wall(2,0,e,c)
      wall(3,0,e,0xada597,[.09,.25,1.51,2.83,glass,.015,2],[.36,.83,.04,3.75,iron,.048,4])
      wall(0,e,H,0x67665e); wall(2,e,4.53,0x77756e)
      course(e,0,H,.62,e,-4); course(e,.62,e,.66,e,-23); course(e,.66,e,1,4.53,7)
      break
    }
    case 574: { // +24/+27, 2/3. Red sheet half-hip, long illuminated plane facing 2.
      const e=3.37,c=0xb29d8c
      wall(0,0,e,0x927f72); wall(1,0,e,c)
      wall(2,0,e,c,[.07,.21,.82,2.62,glass,.02,2],[.27,.41,.82,2.62,glass,.02,2],[.52,.72,.04,2.98,wood,.045,3],[.8,.92,1.23,2.62,glass,.018,2])
      wall(3,0,e,c,[.25,.59,2.19,2.88,glass,.014,4])
      const a=[0,0,e],b=[1,0,e],f=[1,1,e],g=[0,1,e],l=[.19,.43,H],r=[1,.43,H]
      roof(-9,a,b,r,l); roof(10,l,r,f,g); roof(-2,g,a,l); patch(0x998376,[b,f,r])
      break
    }
    case 572: { // +3/-3, 0/3. Pale low trapezoidal crown, clerestory above double leaves.
      const e=4.09,c=0xb6b3a9
      wall(0,0,2.92,c,[.15,.55,.08,2.68,wood,.063,2],[.66,.9,1.06,2.41,glass,.03,3])
      wall(0,2.92,e,0x918f87,[.14,.91,3.12,3.81,glass,.022,6])
      wall(1,0,e,c); wall(2,0,e,c); wall(3,0,e,c,[.37,.72,1.34,2.38,glass,.016,2])
      course(e,0,e,.39,H,1); course(e,.39,H,.58,H,8); course(e,.58,H,1,e,-2)
      break
    }
    case 570: { // +7/+77, 0/1. Thin gallery; bright rear flashing, no rear openings.
      const e=3.93,c=0xa19888
      wall(0,0,e,c,[.05,.17,.04,2.69,wood,.14,2],[.22,.43,.56,2.85,glass,.06,4],[.47,.68,.56,2.85,glass,.06,4],[.72,.93,.56,2.85,glass,.06,4])
      wall(1,0,e,c,[.21,.76,2.81,3.57,glass,.009]); wall(2,0,H,0x918a80); wall(3,0,e,c)
      course(e,0,e,.69,4.01,-6); course(e,.69,4.01,.69,H,-24); course(e,.69,H,1,H,22)
      break
    }
    case 51: { // 0/-3, all free. Neutral long ridge interrupted by inset end hips.
      const e=2.44,c=0x999288
      wall(0,0,e,c,[.06,.19,.74,2.04,glass,.032,3],[.23,.36,.74,2.04,glass,.032,3],[.43,.56,.08,2.22,wood,.081,2],[.63,.76,.74,2.04,glass,.032,3],[.8,.93,.74,2.04,glass,.032,3])
      wall(1,0,e,c); wall(2,0,e,c,[.32,.49,1.58,2.02,glass,.028,3],[.54,.71,1.58,2.02,glass,.028,3]); wall(3,0,e,c)
      const a=[0,0,e],b=[1,0,e],f=[1,1,e],g=[0,1,e],l=[.117,.5,H],r=[.883,.5,H]
      roof(1,a,b,r,l); roof(-1,l,r,f,g); roof(-6,g,a,l); roof(4,b,f,r)
      break
    }
    case 50: { // +63/+38, all free. Pronounced paired tile slopes with raised ridge cap.
      const e=2.29,c=0xa29d92
      wall(0,0,e,c,[.19,.33,1.31,1.95,glass,.025,2],[.69,.83,1.31,1.95,glass,.025,2])
      wall(1,0,e,0x827d72)
      wall(2,0,e,c,[.07,.29,.71,2.05,glass,.029,4],[.36,.51,.06,2.16,wood,.093,2],[.57,.92,.71,2.05,glass,.029,6])
      wall(3,0,e,0x827d72)
      course(e,0,e,.52,2.97,-18); course(e,.52,2.97,.52,H,-26); course(e,.52,H,.56,H,22)
      course(e,.56,H,.56,2.97,-7); course(e,.56,2.97,1,e,16)
      break
    }
    case 85: { // +43/+53, all free. Flared feet and off-centre roll; end bay entry.
      const e=2.32,c=0x9f9789
      wall(0,0,e,c,[.075,.22,.07,2.15,wood,.079,2],[.31,.55,.83,1.99,glass,.031,4],[.63,.89,.83,1.99,glass,.031,4])
      wall(1,0,e,c,[.39,.62,1.48,2.03,glass,.012,2])
      wall(2,0,e,c,[.12,.33,1.26,1.94,glass,.023,3]); wall(3,0,e,0x8b867b)
      course(e,0,e,.14,2.45,-11); course(e,.14,2.45,.435,3,-19); course(e,.435,3,.45,H,3)
      course(e,.45,H,.47,3,26); course(e,.47,3,.81,2.49,17); course(e,.81,2.49,1,e,9)
      break
    }
  }
  return true
}
