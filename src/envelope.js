// Dimensions are design estimates in metres. A profile is only a fallback
// for an unmodelled face. Never use the profile to certify a landmark.
const types={
  courtyard:['院落木窗',3.45,3.33,.68,.19,.84,.17,0x765d50,0x455458],
  dwelling:['住楼分窗',2.99,3.28,.55,.29,.82,.14,0xd0c7b8,0x637783],
  hotel:['客房排窗',3.42,3.72,.64,.24,.86,.19,0xc9b69f,0x546570],
  school:['教学楼排窗',3.68,4.02,.76,.25,.87,.16,0xcabfb0,0x63808b],
  clinic:['医疗楼分窗',3.87,3.89,.70,.24,.84,.12,0xd0d3ca,0x597d83],
  office:['办公分格',3.88,1.64,.91,.17,.91,.105,0xb7babe,0x476774],
  retail:['商业裙楼',4.55,4.53,.70,.24,.83,.22,0xc8bcb0,0x465965],
  industrial:['厂房高窗',5.45,5.91,.78,.49,.87,.11,0xbac2c1,0x61787b],
  garage:['停车楼通风带',3.16,5.48,.89,.31,.83,.16,0xb2b6b5,0x43494a],
  utility:['无连续开窗',4.1,0,0,0,0,0,0xbfc0b9,0x475251],
  masonry:['砌体分窗',3.26,3.24,.55,.26,.81,.18,0xb6a595,0x536b74],
  slab:['普通楼分窗',3.32,3.61,.62,.24,.84,.145,0xccc7be,0x56717b]
}
const group=new Map()
for(const [key,names] of Object.entries({
  dwelling:'apartments residential house detached semidetached_house terrace bungalow dormitory duplex'
    +' houseboat semi-detached',
  hotel:'hotel hostel',
  school:'school university college kindergarten',
  clinic:'hospital clinic',
  office:'commercial office',
  industrial:'warehouse industrial factory hangar barn greenhouse',
  garage:'parking parking_garage',
  utility:'roof wall garages garage shed hut kiosk carport storage_tank service transformer_tower ruins construction',
  retail:'retail supermarket mall'
}))for(const name of names.split(' '))group.set(name,key)

export function buildingProfile(type,name,height,material,old,use){
  let key=group.get(type)||group.get(use)
  if(key==='utility')return key
  if(!key){
    if(/宿舍|公寓|住宅|家属楼|家属院/.test(name))key='dwelling'
    else if(/酒店|宾馆|饭店|旅馆/.test(name))key='hotel'
    else if(/教学楼|中学|小学|学院|幼儿园|实验楼/.test(name))key='school'
    else if(/医院|病房|急诊|住院部|门诊|外科楼/.test(name))key='clinic'
    else if(/商场|购物中心|百货|超市/.test(name))key='retail'
    else if(/仓库|厂房|车间/.test(name))key='industrial'
    else if(/办公楼|写字楼|商务中心/.test(name))key='office'
  }
  if(old&&(!key||key==='dwelling'))return 'courtyard'
  if(material==='glass')return 'office'
  if(key)return key
  if(material==='brick')return 'masonry'
  return height>=48?'office':'slab'
}

export function layout(key,height,mapped){
  const [label,storey,bay,ratio,sill,top,recess,wall,glass]=types[key]
  const valid=Number.isInteger(mapped)&&mapped>0&&mapped<=128&&height>=mapped*1.95
  const count=valid?mapped:key==='courtyard'?1:Math.min(128,Math.max(1,Math.round(height/storey)))
  const lobby=['retail','office','hotel','clinic'].includes(key)
  const first=lobby&&count>1?Math.min(height/count*1.31,height-(count-1)*2.65):height/count
  const base=Math.max(height/count,first)
  return {key,label,bay,ratio,sill,top,recess,wall,glass,count,
    base,step:count===1?base:(height-base)/(count-1),lobby,mapped:valid}
}

// Surface direction is the unit normal of the *open* side. Keep gables,
// shared firewalls and narrow returns blank. Entry nodes override guesses.
export function bayPlan(f,length,normalZ,longSide){
  if(!f.bay||length<2.35)return
  if(f.key==='courtyard'&&length<5.6)return
  if(f.key==='industrial'&&length<4.5)return
  const north=normalZ<-.61,south=normalZ>.61
  const home=f.key==='dwelling',end=length<longSide*.48
  if(home&&end&&f.count>=4&&Math.abs(normalZ)<.5&&length<16)return
  const pitch=f.bay*(home&&north?.82:home&&south?1.075:1)
  const n=Math.min(240,Math.max(1,Math.round(length/pitch)))
  const ratio=f.ratio*(home?(end?.68:north?.78:south?1.14:1):1)
  return {n,width:length/n,ratio,south,north}
}

export function ringArea(ring){
  let twice=0
  for(let j=0,k=ring.length-2;j<ring.length;k=j,j+=2)
    twice+=ring[k]*ring[j+1]-ring[j]*ring[k+1]
  return Math.abs(twice)*.005
}

// Input rings are in decimetres. For a U-shaped outline the vertex mean
// may be in a street or courtyard. Find the widest occupied section through
// that latitude, pairing intersections across the outer ring and holes.
export function buildingPoint(loops){
  const outer=loops[0]
  let x=0,z=0
  for(let i=0;i<outer.length;i+=2){x+=outer[i];z+=outer[i+1]}
  x*=2/outer.length
  z*=2/outer.length
  const cuts=[]
  for(const ring of loops){
    for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
      const a=ring[i+1],b=ring[j+1]
      if((a>z)!==(b>z))cuts.push(ring[i]+(z-a)*(ring[j]-ring[i])/(b-a))
    }
  }
  if(cuts.length>2)cuts.sort((a,b)=>a-b)
  let width=0,mid=x
  for(let j=1;j<cuts.length;j+=2){
    const l=Math.min(cuts[j-1],cuts[j]),r=Math.max(cuts[j-1],cuts[j])
    if(l<x&&x<r)return [x*.1,z*.1]
    if(r-l>width){width=r-l;mid=(l+r)*.5}
  }
  return [mid*.1,z*.1]
}

// A reused OSM identifier can point at a different subdivision in Overture.
// Require a single ring, a near-identical area and a unique close match.
export function matchedParts(info,loops,overlap,photo){
  if(!info?.parts||loops.length!==1||!(overlap>=.94||overlap===0&&photo===null))return
  if(Math.abs(ringArea(loops[0])/info.area-1)>.045)return
  return info.parts
}

export function doorOffsets(nodes,a,b,len){
  if(!nodes)return []
  const tx=(b.x-a.x)/len,tz=(b.z-a.z)/len
  const doors=[]
  for(const [x,z] of nodes){
    const dx=x*.1-a.x,dz=z*.1-a.z,d=dx*tx+dz*tz
    if(d<.56||d>len-.56||Math.abs(dx*tz-dz*tx)>.48)continue
    if(!doors.some(value=>Math.abs(value-d)<1.3))doors.push(d)
  }
  return doors
}
