// gardens7/1_-1, 1_3_-1: coverage minus site and faceReview observations
// (142 open, flags alone are not observations). Use embedded survey.a, not
// the separately indexed survey tile. Original single rings in decimetres.
const rows=[
  [355,1355304182,'折角商业楼',1730,-421,164,64,[17278,-4033,16635,-4016,16632,-3918,17324,-3944,17449,-4079,17438,-5042,17266,-5041,17267,-4947,17392,-4948,17394,-4738,17268,-4737,17270,-4616,17274,-4363,17384,-4364,17385,-4139,17275,-4136]],
  [391,null,'树下窄屋',1853,-469,24,172,[18578,-4713,18483,-4709,18485,-4667,18580,-4671]],
  [415,1353573338,'内务部街北院西屋',1908,-438,25,18,[19121,-4417,19033,-4417,19033,-4350,19121,-4350]],
  [427,null,'院内方亭状小屋',1876,-474,17,202,[18777,-4724,18777,-4763,18737,-4763,18736,-4725]],
  [1003,263037375,'柏树胡同北侧长楼',1571,-295,77,15,[15894,-3016,15520,-3016,15520,-2877,15894,-2877]],
  [1063,636389234,'东巷低跨屋',1732,-310,59,79,[17485,-2984,17473,-3227,17153,-3214,17164,-2969]],
  [1075,null,'内务部街斜角屋',1873,-404,21,151,[18685,-4055,18717,-4000,18772,-4031,18740,-4086]],
  [1135,null,'本司胡同北侧小院',2010,-505,27,349,[20048,-5082,20053,-5009,20158,-5015,20154,-5089]],
  [1183,null,'本司胡同南窄间',1970,-466,22,191,[19744,-4645,19744,-4668,19649,-4668,19649,-4645]],
  [1207,1353842730,'内务部街北院东屋',2016,-446,30,26,[20209,-4507,20105,-4507,20104,-4416,20209,-4416]],
  [1219,1353573345,'连院西南房',1959,-451,29,334,[19645,-4562,19534,-4560,19534,-4456,19646,-4456,19646,-4532]],
  [1231,null,'史家胡同西斜院',1948,-368,24,355,[19502,-3732,19440,-3720,19456,-3637,19518,-3649]],
  [1243,null,'史家胡同东横屋',2031,-373,28,12,[20249,-3692,20366,-3698,20363,-3762,20246,-3756]],
  [1279,636389239,'跨格长条低房',2027,-280,74,164,[20490,-2854,20045,-2831,20049,-2742,20494,-2765]]
]
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
const rings={},key=i=>'ji7b'+i
export const bounds=[],views={},modeled=[]
for(const [i,osm,name,x,z,range,yaw,dm] of rows){
  rings[i]=Array.from({length:dm.length/2},(_,j)=>[dm[j*2]/10,dm[j*2+1]/10])
  bounds.push(rings[i].map(geo))
  views[key(i)]=[name,'东城区','金宝街',...geo([x,z]),range,yaw,46,i===1003?11:i===355?5:2]
  modeled.push([key(i),[osm??`gardens7/1_-1/${i}`]])
}

// One masonry course with optional inset lights. Fractions run along the
// clockwise edge; the jamb returns and threshold stay inside the survey line.
function course(s,a,b,y,h,tint,n=0,sill=1,lintel=2.6,fill=.58,door=-1){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
  const p=(u,t,r=0)=>[a[0]+dx*u+dz*r/len,a[1]+dz*u-dx*r/len,y+t]
  const stone=(l,r,t,v)=>s.band('hutongBrick',p(l,t),p(r,t),v-t,tint,'building',(r-l)*len,v-t)
  if(!n)return stone(0,1,0,h)
  let end=0
  for(let j=0;j<n;j++){
    const l=(j+.5-fill/2)/n,r=(j+.5+fill/2)/n,k=j===door?.08:sill
    stone(end,l,0,h);stone(l,r,0,k);stone(l,r,lintel,h)
    const corners=[[l,k],[r,k],[r,lintel],[l,lintel]]
    corners.forEach(([u,t],m)=>{
      const [v,w]=corners[(m+1)%4]
      s.face('concrete',[p(u,t),p(v,w),p(v,w,.13),p(u,t,.13)],0x938978)
    })
    s.band(j===door?'metal':'glass',p(l,k,.13),p(r,k,.13),lintel-k,j===door?0x594b40:0x526469)
    if((r-l)*len>1.25){
      const mid=(l+r)/2
      s.band('metal',p(mid-.035/len,k,.11),p(mid+.035/len,k,.11),lintel-k,0x393b38)
    }
    end=r
  }
  stone(end,1,0,h)
}
const mix=(a,b,t,h)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,h]
// Summer/winter 1024 m grids, including 2_-1 for 1279. Heights are source
// maxima. Except the OSM gable indication, slopes, materials, storeys and
// openings are inferred from tonal profiles and lane access, not measured.
export function draw(shop){
  const roof=(c,...v)=>shop.face('metal',v,c,'roof')
  const cheek=(c,...v)=>shop.face('hutongBrick',v,c,'building')
  const edge=(r,i,...args)=>course(shop,r[i],r[(i+1)%r.length],...args)
  // 355: broad south return and darker middle of the east run. Continuous
  // slab over both notches; blind against 1047, 375, 356 and 376.
  const block=rings[355]
  block.forEach((_,i)=>{
    const bays=({1:2,2:16,3:4,4:22,5:4,11:6})[i]||0
    edge(block,i,0,4,0x8a8075,bays,.46,3.38,.8,i===3?1:i===4?12:i===2?6:-1)
    for(const y of [4,7.1])edge(block,i,y,3.1,0xc2b6a4,bays,.76,2.48,.63)
  })
  shop.extrude('concrete',block,10.2,.3,0x807e76,'roof')
  {
    // 391: reversed seasonal gradient under foliage; no reliable ridge.
    const r=rings[391]
    edge(r,0,0,4.4,0x998e80,3,1.32,2.72,.51,2)
    for(const i of [1,2,3])edge(r,i,0,4.4,0x998e80,i===2?2:0,2.3,3.1,.36)
    shop.extrude('concrete',r,4.4,.2,0x717974,'roof')
  }
  {
    // 415: both profiles darken southward. South fall with closed sides.
    const r=rings[415],c=0xa2998a
    const [a,b,d,e]=r.map((v,i)=>[...v,i<2?4.6:3.57])
    edge(r,0,0,4.6,c,2,1.9,2.9,.32);edge(r,2,0,3.57,c,3,.86,2.72,.69,1)
    for(const i of [1,3])edge(r,i,0,3.57,c)
    cheek(c,[...r[1],3.57],d,b);cheek(c,e,[...r[0],3.57],a)
    roof(0x69716d,a,b,d,e)
  }
  {
    // 427: strong canopy signal; keep a low cap, no confident roof detail.
    const r=rings[427]
    r.forEach((_,i)=>{
      edge(r,i,0,3.42,0x928878,i===1?1:0,.9,2.45,.38,0)
      edge(r,i,3.42,.99,0x796f61,i%2?0:2,.18,.74,.64)
    })
    shop.extrude('metal',r,4.41,.19,0x71766a,'roof')
  }
  {
    // 1003: partial OSM match (.52) says grey gable; use the source span
    // rather than widening to the offset bright southern strip.
    const r=rings[1003],c=0xc2b4a4
    const [a,b,d,e]=r.map(v=>[...v,20.4]),w=mix(b,d,.5,23.4),t=mix(a,e,.5,23.4)
    r.forEach((_,i)=>{
      for(let j=0;j<6;j++)edge(r,i,3.4*j,3.4,j?c:0x958c81,i%2?3:11,i===0?1.25:.84,2.68,i%2?.34:.59,!j&&i===2?5:-1)
    })
    cheek(c,b,d,w);cheek(c,e,a,t)
    roof(0x989591,a,b,w,t);roof(0xaba49a,w,d,e,t)
  }
  {
    // 1063: low broad footprint, repeated dark centre and lighter flanks.
    // Three flush deck fields; no evidence for a second level.
    const r=rings[1063]
    edge(r,0,0,3.1,0x998e7f,5,1.47,2.57,.72,2)
    edge(r,1,0,3.1,0xa59986,9,1.86,2.58,.7)
    edge(r,2,0,3.1,0x958d81);edge(r,3,0,3.1,0xa59986,8,1.15,2.54,.48,6)
    const [a,b,d,e]=r
    for(const [l,h,c] of [[0,.32,0x717773],[.32,.62,0x616762],[.62,1,0x707570]])
      roof(c,mix(a,e,l,3.1),mix(b,d,l,3.1),mix(b,d,h,3.1),mix(a,e,h,3.1))
  }
  {
    // 1075: rotated towards Neiwubu St; light NE half in both passes.
    const r=rings[1075],c=0xb6a690
    const [a,b,d,e]=r.map(v=>[...v,3.68]),p=mix(a,e,.56,4.6),q=mix(b,d,.56,4.6)
    edge(r,0,0,3.68,c);edge(r,1,0,3.68,c,2,1,2.6,.56)
    edge(r,2,0,3.68,c,2,.5,2.85,.73,1);edge(r,3,0,3.68,c,1,1.38,2.44,.31)
    cheek(c,b,d,q);cheek(c,e,a,p);roof(0x76756d,a,b,q,p);roof(0x969587,p,q,d,e)
  }
  {
    // 1135: dark summer midline not stable in winter. Shallow hip.
    const r=rings[1135],c=0xa59a89
    r.forEach((_,i)=>edge(r,i,0,3.82,c,[1,4,0,2][i],.98,2.71,i===1?.68:.41,i===1?0:-1))
    const [a,b,d,e]=r.map(v=>[...v,3.82]),p=[2007.6,-504.7,4.6],q=[2013,-505,4.6]
    roof(0x777872,a,b,p);roof(0x83817b,b,d,q,p);roof(0x70746e,d,e,q);roof(0x73756f,e,a,p,q)
  }
  {
    // 1183: just 2.3 m deep, winter shadow hides the narrow summer strip.
    const r=rings[1183],c=0xa89a88
    edge(r,1,0,4.25,c,4,2.05,3.04,.68,1)
    edge(r,3,0,4.25,c);for(const i of [0,2])edge(r,i,0,4.25,0x908477)
    shop.extrude('metal',r,4.25,.35,0x877c76,'roof')
  }
  {
    // 1207: bright band north of centre, shorter north pitch.
    const r=rings[1207],c=0x9c9181
    const [a,b,d,e]=r.map(v=>[...v,3.45]),p=mix(b,d,.39,4.6),q=mix(a,e,.39,4.6)
    edge(r,0,0,3.45,c);edge(r,1,0,3.45,c,2,1.56,2.43,.31)
    edge(r,2,0,3.45,c,4,.66,2.63,.7,2);edge(r,3,0,3.45,c,3,1.18,2.49,.48)
    cheek(c,b,d,p);cheek(c,e,a,q);roof(0x807f79,a,b,p,q);roof(0x626961,p,d,e,q)
  }
  {
    // 1219: winter centre brighter but summer canopy interrupts it. Retain
    // the fifth vertex at 1218 and leave both north and east walls blind.
    const r=rings[1219]
    for(const i of [0,3,4])edge(r,i,0,4.36,0xa69c89)
    edge(r,1,0,4.36,0xa69c89,3,1.68,2.86,.47)
    edge(r,2,0,4.36,0xb5a58d,5,.79,2.93,.74,1)
    shop.extrude('concrete',r,4.36,.24,0x828370,'roof')
  }
  {
    // 1231: diagonal yard. Broken summer highlight, winter shadow; keep
    // only a modest west fall, with a narrow entrance on the short end.
    const r=rings[1231],c=0x988f82
    const [a,b,d,e]=r.map((v,i)=>[...v,i===1||i===2?4:4.6])
    edge(r,0,0,4,c);edge(r,1,0,4,c,3,1.1,2.57,.52)
    edge(r,2,0,4,c,2,.84,2.65,.54,0);edge(r,3,0,4.6,c)
    cheek(c,[...r[0],4],b,a);cheek(c,d,[...r[3],4],e)
    roof(0x6d756c,a,b,d,e)
  }
  {
    // 1243: slightly brighter north half; clipped ridge ends inferred.
    const r=rings[1243],c=0xb0a491
    edge(r,0,0,3.6,c,5,.89,2.78,.62,3);edge(r,2,0,3.6,c,3,1.75,2.61,.4)
    for(const i of [1,3])edge(r,i,0,3.6,0x998e81)
    const [a,b,d,e]=r.map(v=>[...v,3.6]),p=[2026,-372.5,4.6],q=[2035.4,-373,4.6]
    roof(0x76776f,a,b,q,p);roof(0x6b6d68,b,d,q);roof(0x88847d,d,e,p,q);roof(0x71726b,e,a,p)
  }
  {
    // 1279: uncut east end past x=2048. Bright south margin in both
    // grids, narrow contrasting apron on the deck rather than an overhang.
    const r=rings[1279]
    edge(r,0,0,3.1,0xa49b8b,14,1.44,2.64,.68,4)
    edge(r,1,0,3.1,0x918879,2,1.22,2.45,.39)
    edge(r,2,0,3.1,0xa49b8b,10,1.82,2.55,.73);edge(r,3,0,3.1,0x918879)
    const [a,b,d,e]=r.map(v=>[...v,3.1]),p=mix(b,d,.71,3.1),q=mix(a,e,.71,3.1)
    roof(0x717570,a,b,p,q);roof(0x888880,p,d,e,q)
  }
}
