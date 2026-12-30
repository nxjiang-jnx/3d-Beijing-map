import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {base,steps,front,range,burner,courtPath,hill} from './palaceNingGarden.js'
import {mainHall} from './palaceZhaiYuqing.js'
import {survey,gateway,wall,rooms,crown} from './palaceInnerLanes.js'
import {palaceRoof} from './palaceRoofs.js'
import {glyph} from './palaceChangyin.js'
import {pitchRoof} from './palaceChaofang.js'

// 寿安宫、英华殿、紫禁城城隍庙. The three Shouan entrances and their
// timber screen are in palaceInnerLanes. Survey 1_-1_-1 June / December
// 2025 Beijing-3, OpenStreetMap 40624979–97, 40627055–62, 40606187–201.
// © OpenStreetMap contributors, ODbL. Palace Museum plans / photographs.
// https://www.dpm.org.cn/explore/building/236505.html
// https://www.dpm.org.cn/explore/building/236568.html
// https://www.dpm.org.cn/explore/building/236481.html
// https://img.dpm.org.cn/Uploads/Picture/dc/4669[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/7423.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/8417.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/8412.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/7903.jpg
// Heights, relative stair pitch, partly obscured wells, grille details,
// rear service roofs, rockery relief and tree crowns remain estimates.
const E=Math.PI/2,N=Math.PI,B='building',R='roof',W='wall'
const red=0x97362c,stone=0xb6b0a5,pale=0xe0d8c8,wood=0x733327,gold=0xeab45b

export const shouanTrees=[
  [-288.377,705.143,9.72,3.72],[-282.768,713.604,9.563,3.946],[-265.744,710.047,10.441,4.079],
  [-261.733,702.514,9.665,3.536],[-306.14,727.238,9.742,3.737],[-306.313,746.784,9.56,3.918],
  [-305.213,759.112,10.734,3.532],[-241.426,738.813,10.572,3.416],[-240.538,756.23,9.564,3.511],
  [-284.759,749.517,6.736,2.314],[-262.072,749.266,6.517,2.344],
  [-285.058,762.371,6.947,2.469],[-262.71,761.96,6.631,2.289],
  [-298.74,792.66,7.641,3.026],[-281.631,789.386,8.497,3.327],[-269.18,802.33,9.471,3.413],
  [-294.92,817.33,8.253,3.823],[-285.42,817.673,9.44,3.527],[-265.811,817.224,10.053,3.531],
  [-255.72,817.646,8.769,3.846],[-292.634,833.185,9.47,4.191],[-282.267,835.043,10.445,4.375],
  [-264.334,833.611,11.415,4.679],[-251.546,838.821,10.024,3.667],
  [-290.467,857.743,11.692,4.653],[-258.128,855.041,10.145,4.473],
  [-283.437,865.965,12.875,5.673],[-263.78,865.057,12.692,5.622],
  [-298.246,867.69,9.842,3.826],[-293.274,892.97,10.334,4.142],[-252.594,894.741,10.931,4.387],
  [-343.239,874.932,7.915,2.868],[-348.631,899.172,9.229,3.276],[-353.209,906.215,9.77,3.577]
]
function tablet(g,n,z,text){
  g.block('plain',0,n,z-.75,1.128,.134,1.501,wood,B)
  g.block('plain',0,n-.082,z-.676,.984,.061,1.353,gold,B)
  g.block('plain',0,n-.127,z-.615,.865,.064,1.246,0x234679,B)
  for(let i=0;i<text.length;i++)glyph(g,0,n-.164,z+.402-.401*i,.399,.407,text[i])
}

// In plan the two oblong wings each have two right-angle returns.
// The south return leaves a walk through its middle bay. Do not fill
// either notch with a wall stretching the full bounding box width.
function windingWing(shop,k){
  const x=k<0?-296.267:-250.165,n=756.854
  const g=frame(shop,x,n,-k*E-.006)
  range(g,46.882,7.655,13,{H:3.546,levels:2,z:.719,glass:true,setback:.904,doors:[2,6,10],rise:2.22})
  for(const [j,y,w] of [[0,737.097,7.731],[1,777.389,6.053]]){
    const f=frame(shop,x-k*(3.768+w/2),y,j?0:N-.01),h=3.546,d=6.849
    base(f,w,d-.446,.719)
    if(!j){
      for(const s of signs)f.block('plaster',s*(w/4+.584),0,.719,w/2-1.219,d-1.702,h-.487,0xecbe98,W)
      front(f,w-.649,d-1.258,.719,h,3,[1],{clear:true,setback:.428})
      const south=frame(f,0,0,N)
      front(south,w-.649,d-1.258,.719,h,3,[1],{clear:true,setback:.146})
      front(south,w-.411,d-1.452,4.265,h,2,[],{rail:true,glass:true,setback:.224})
      steps(f,0,-d/2+.256,2.072,.719)
      steps(frame(f,0,0,N),0,-d/2+.256,2.071,.719)
    }else{
      f.block('plaster',0,0,.719,w-.242,d-1.7,h-.441,0xecd7b5,W)
      front(f,w-.518,d-1.671,.719,h,2,[],{glass:true,setback:0})
    }
    f.block('plain',0,0,3.862,w,d-.454,.403,wood,B)
    f.block('plaster',0,0,4.265,w-.265,d-2.074,h-.412,0xe7b097,W)
    front(f,w-.411,d-1.452,4.265,h,2,[],{rail:true,glass:true,setback:.316})
    pitchRoof(f,w+.474,d,7.811,9.933,true)
  }
}
function shouan(shop,add){
  add(40624980,0,()=>{
    const g=frame(shop,-273.261,731.096,-.014)
    mainHall(g,23.696,11.152,5.696,3.838,.815,5,1,false,false,1)
    steps(g,0,-5.039,4.029,.815)
    tablet(g,-4.978,4.953,'春禧殿')
    // The historical three-storey stage was removed. The rear rolled
    // roof is part of the extant transverse hall.
    range(frame(shop,-273.171,739.844,N-.014),23.511,6.261,5,
      {H:4.414,cover:'roll',green:false,rise:1.951,glass:true})
  })
  for(const [k,id] of [[-1,40624995],[1,40624997]])add(id,0,()=>windingWing(shop,k))
  add(40624979,0,(g,w,d)=>{
    mainHall(g,w,d,6.803,5.538,1.012,5,1,false,true,1,{porch:1.135})
    steps(g,0,-d/2+.581,4.618,1.012)
    steps(frame(g,0,0,N),0,-d/2+.581,3.821,1.012)
    tablet(g,-d/2+.612,6.017,'壽安宮')
  })
  for(const [id,a,name] of [[40624991,0,'萱壽堂'],[40624993,0,'福宜齋'],
    [40624982,E],[40624983,-E],[40624984,E],[42311937,-E],
    [40624987,-E],[40624988,E],[42509090,E],[40624990,0],[42509089,N]])
    add(id,a,(g,w,d)=>range(g,w,d,w>9.413?3:2,{H:name?4.377:3.941,rise:d*.324,name,glass:true}))
  for(const [id,a] of [[42311935,0],[42311936,0],[42509092,E],[42509091,-E]])
    add(id,a,(g,w,d)=>gateway(g,w,d,4.571,1.041,'lane'))
  hill(shop,-273.886,795.433,9.763,9.107,4.387,2.622)
  hill(shop,-271.674,790.547,4.221,4.836,2.517,.276)
  hill(shop,-277.024,800.107,5.124,4.742,2.372,1.345)
  for(const s of signs)for(const k of signs)
    shop.block('grass',-273.726+s*9.846,756.077+k*5.858,.152,17.314,9.496,0,0xebe4d5,'green')
  courtPath(shop,[-273.926,742.647],[-273.66,770.087],2.166,.154)
  courtPath(shop,[-292.61,756.038],[-253.881,755.795],2.081,.154)
}

// Three independent vaulted doorways, including the intrados, voussoirs
// and a rectangular timber leaf recessed behind each arch.
function arches(g,w,d,count,h){
  const thick=d*.687/2,step=w/count
  for(let j=0;j<count;j++){
    const f=frame(g,(j+.5-count/2)*step,0,0)
    const r=count===1?1.735:j===1?1.542:1.269,top=2.074
    for(const k of signs){
      f.block('plaster',k*(step/2+r)/2,0,.368,step/2-r,2*thick,h-.368,0xedb29d,W)
      f.block('base',k*(step/2+r)/2,0,.127,step/2-r,2*thick+.164,.269,stone,W)
      f.block('base',k*(r+.139),0,.285,.281,2*thick+.205,top-.285,pale,W)
      f.block('plain',k*(r/2+.009),.203,.179,r-.018,.162,top-.154,wood,B)
      for(let i=0;i<4;i++)for(let j=0;j<5;j++)
        f.block('bronze',k*r*(i+.5)/4,.113,.419+j*.342,.067,.046,.071,gold,B)
    }
    for(let i=0;i<18;i++){
      const pt=(j,b,y)=>[b*Math.cos(j*N/18),y,top+b*Math.sin(j*N/18)]
      const a=pt(i,r,-thick),b=pt(i+1,r,-thick)
      f.quad('base',[a,b,pt(i+1,r,thick),pt(i,r,thick)],stone,W)
      for(const s of signs){
        const p=pt(i,r,s*thick),q=pt(i+1,r,s*thick)
        f.quad('plaster',[p,q,[q[0],q[1],h],[p[0],p[1],h]],0xeaada0,W)
        const ring=(t,R)=>pt(t,R,s*(thick+.089))
        f.quad('base',[ring(i,r),ring(i+1,r),ring(i+1,r+.267),ring(i,r+.267)],i%2?pale:stone,W)
      }
      f.face('plain',[[a[0],.147,a[2]],[b[0],.147,b[2]],[0,.147,top]],0x55261b,B)
    }
  }
  g.block('tie',0,0,h,w-.381,d-.871,.571,0xd9cca5,B,w/count)
  g.block('dougong',0,0,h+.571,w-.272,d-.611,.477,0xc3caa6,B,1.159)
  pitchRoof(g,w,d,h+1.084,h+1.084+d*.362,true)
}

function pavilion(g,w,d){
  base(g,w-.722,d-.634,.641)
  for(const k of signs)for(const s of signs){
    const x=k*(w/2-.991),y=s*(d/2-.946)
    g.drum('base',x,y,.641,.369,.277,.224,stone,B,10)
    g.drum('column',x,y,.865,.221,.216,4.532,0xb98278,B,14)
  }
  for(let j=0;j<4;j++){
    const f=frame(g,0,0,j*E),width=(j%2?d:w)-1.187,y=-(j%2?w:d)/2+.983
    f.block('tie',0,y,4.872,width,.436,.483,pale,B,width)
    f.block('dougong',0,y,5.319,width,.751,.572,0xcbd7af,B,.971)
  }
  g.block('rafter',0,0,5.846,w-.562,d-.475,.234,0xb18367,R,1.841)
  palaceRoof(g,0,0,w,d,6.086,3.371,.032,0,1,true)
  g.block('panel',0,0,.641,2.364,1.638,.507,stone,B)
  g.block('base',0,0,1.148,1.613,.576,3.112,0xa39a83,B)
  g.block('panel',0,0,4.26,1.806,.812,.499,stone,B)
  for(let i=0;i<7;i++)glyph(g,0,-.304,3.975-i*.31,.263,.269,'英華殿菩提樹歌'[i],0x5b584c)
}

function yinghua(shop,add){
  add(40627055,0,(g,w,d)=>arches(g,w,d,3,4.459))
  add(40627056,0,(g,w,d)=>arches(g,w,d,1,4.49))
  add(40627057,0,pavilion)
  add(40627060,0,(g,w,d)=>{
    mainHall(g,w,d,7.58,5.719,1.36,5,1,false,false,1,{hip:true,porch:.354})
    tablet(g,-d/2+.654,6.662,'英華殿')
    base(frame(g,0,-10.17,0),12.452,5.881,1.359)
    steps(g,0,-13.112,4.558,1.359)
    for(const s of signs)steps(frame(g,s*6.163,-10.512,s*E),0,0,2.635,1.349)
  })
  const raised={
    block:(m,x,n,z,...args)=>shop.block(m,x,n,z+1.22,...args),
    drum:(m,x,n,z,...args)=>shop.drum(m,x,n,z+1.22,...args)
  }
  burner(raised,-273.253,871.468)
  for(const id of [40627061,40627062])add(id,0,(g,w,d)=>range(g,w,d,3,{z:.797,H:4.897,rise:2.38}))
  for(const [id,a] of [[40627059,E],[40627058,E],[650012672,E]])
    add(id,a,(g,w,d)=>rooms(g,w,d,w>10?4:2,3.867,1.686,true))
  add(156196336,0,()=>{
    for(const [x,n,w,a] of [[-274.406,906.041,58.601,-.014],[-303.646,877.752,58.121,E-.009],
      [-245.981,877.144,58.407,E],[-288.837,847.901,22.391,-.012],[-257.823,847.715,23.908,-.012]])
      wall(frame(shop,x,n,a),w,1.247,4.887)
  })
  for(const [x,n,w] of [[-289.951,825.66,16.962],[-257.966,825.316,16.993]])
    wall(frame(shop,x,n,-.012),w,.789,4.696)
  courtPath(shop,[-273.789,810.732],[-273.818,845.57],3.547,.153)
  courtPath(shop,[-273.813,848.34],[-273.23,868.951],3.986,.283)
}

function cityGod(shop,add,through){
  // The Palace Museum locates the main hall in the last court. The
  // label 城隍庙 on 40606188 marks the middle door, not the back hall.
  add(40606193,0,(g,w,d)=>{
    range(g,w,d,3,{H:4.108,cover:'grey',setback:.536,rise:2.306,doors:[1]})
  })
  add(40606188,0,(g,w,d)=>through(g,w,d,3,4.472,.567,2.498))
  add(40606187,0,(g,w,d)=>{
    range(g,w,d,5,{H:4.995,z:.871,stair:false,glass:true,rise:2.757})
    base(frame(g,0,-5.089,0),9.053,2.741,.871)
    steps(g,0,-6.461,3.627,.871)
  })
  for(const [id,a] of [[40606199,E],[40606198,-E],[40606200,E],[40606197,-E],
    [40606196,E],[40606194,E],[40606195,-E],[40606201,-E],[40606191,0],[40606192,0],
    [40606189,0],[42311499,0]])
    add(id,a,(g,w,d)=>rooms(g,w,d,w>18?5:w>8?3:2,3.679+.047*d,1.13+d*.1,true))
  add(42509093,E,(g,w,d)=>{
    gateway(g,w,d,5.313,1.03,'lane',false)
    const height=5.313-.227*d-.49-.716-.586
    for(const k of signs){
      g.block('plain',k*.47,-.111,.421,.924,.116,height,0x753124,B)
      g.block('bronze',k*.204,-.193,1.607,.099,.087,.132,0xb59152,B)
      g.block('base',k*1.052,-d*.323-.172,.206,.467,.842,.681,stone,B)
      g.block('slab',k*1.052,-d*.323-.172,.887,.502,.864,.202,pale,B)
    }
  })
  for(const [x,n,w,a] of [[-334.158,848.326,23.287,E-.005],[-334.664,887.893,48.369,E+.016],
    [-348.504,858.059,28.71,-.013],[-348.635,920.631,25.024,-.012]]){
    const g=frame(shop,x,n,a)
    g.block('base',0,0,.078,w,.832,.811,0x90867b,W,1.468)
    g.block('plaster',0,0,.889,w,.713,2.827,0xe2b1a6,W)
    pitchRoof(g,w,.966,3.732,4.021)
  }
  courtPath(shop,[-349.484,866.186],[-348.689,909.28],2.947,.143)
}

export function buildShouan(shop,ways,through){
  const ids=[]
  function add(id,a,fn){
    const q=ways.get(id)
    if(!q)return
    fn(...survey(shop,q,a))
    ids.push(id)
  }
  if(!ways.has(40624979))return ids
  for(const [x,n,w,d] of [[-274.024,751.796,76.781,111.008],
    [-274.316,859.275,58.921,94.073],[-348.128,878.493,29.304,83.392]])
    shop.block('court',x,n,.111,w,d,0,0xbdb29f,'ground',1.386)
  shouan(shop,add)
  yinghua(shop,add)
  cityGod(shop,add,through)
  return ids
}
