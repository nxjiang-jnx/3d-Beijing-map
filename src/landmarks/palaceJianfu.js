import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {rolledRoof,glyph} from './palaceChangyin.js'
import {mainHall} from './palaceZhaiYuqing.js'
import {base,steps,front,range,hill,courtPath} from './palaceNingGarden.js'
import {tube,oval} from './palaceInnerCourts.js'
import {survey,gateway,rooms,wall} from './palaceInnerLanes.js'

// 雨花阁、宝华殿、中正殿、建福宫及西花园. © OpenStreetMap contributors,
// ODbL 40627492–99, 40627620–29, 42348511–18, 42348531–32, 43485439,
// 649245656. June / December 2025 Beijing-3 tile 1_-1_-1.
// https://www.dpm.org.cn/explore/building/236446.html
// https://img.dpm.org.cn/Uploads/Picture/dc/7985[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/3919[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/3920[1024].jpg
// https://www.dpm.org.cn/explore/building/236492.html
// https://img.dpm.org.cn/Uploads/Picture/dc/2648[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/2642[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/2650[1024].jpg
// https://www.dpm.org.cn/explore/building/236524.html
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d407b2a9fe.jpg
// Museum captions describe both extant and lost buildings. Current roof
// extents take precedence over the pre-restoration glossary for Zhongzheng.
// Elevations, ridge relief, fittings, edges obscured by foliage, the
// Xiangyun roof profile, gate passages and plant sizes are approximations.
const N=Math.PI,E=N/2,B='building',R='roof',gold=0xd9a646,brown=0x603521
const stone=0xc7bca6,ivory=0xe9e3d8,blue=0x285582,plum=0x543548,peacock=0x14838b

export const jianfuTrees=[
  [-215.654,706.994,10.276,4.475],[-203.156,707.532,10.784,4.154],
  [-216.654,747.265,8.317,3.661],[-202.946,747.729,9.264,3.751],
  [-221.379,766.322,8.592,3.517],[-196.67,766.061,9.461,3.839],
  [-185.478,755.464,8.638,3.914],[-176.607,754.153,10.574,3.621],
  [-185.151,768.143,11.674,4.691],[-175.118,769.057,12.319,4.186],
  [-184.703,781.097,11.132,4.467],[-175.101,781.732,10.55,4.459],
  [-185.278,792.796,9.77,4.152],[-175.134,792.301,11.269,4.347],
  [-185.212,823.067,4.427,1.415],[-175.867,823.378,4.629,1.556],
  [-185.91,843.617,5.271,2.217],[-174.311,844.283,6.718,2.351],
  [-227.954,857.217,8.911,3.612],[-220.284,855.346,11.937,4.081],
  [-206.19,856.472,11.683,3.986],[-197.454,852.971,10.644,4.251],
  [-196.301,863.941,10.12,4.241],[-226.629,886.831,7.492,2.217],
  [-194.181,882.018,9.325,3.149],[-195.842,893.731,8.741,3.492]
]

// Preserve the rolled gable profile, tiled edges and underside while
// switching glaze separately for the field and the narrow border.
function tint(g,tiles,edge){
  const change=(fn,m,p,col,kind,...args)=>{
    if(m==='glaze'&&tiles)return fn('liuli',p,tiles,R,...args)
    if(m==='liuli'&&edge)return fn(m,p,edge,R,...args)
    return fn(m,p,col,kind,...args)
  }
  return {...g,grid:(...a)=>change(g.grid,...a),quad:(...a)=>change(g.quad,...a)}
}

function tablet(g,n,z,label){
  g.block('plain',0,n,z-.688,1.111,.144,1.491,brown,B)
  g.block('plain',0,n-.087,z-.642,.973,.047,1.372,gold,B)
  g.block('plain',0,n-.127,z-.589,.871,.053,1.268,0x244b73,B)
  for(let i=0;i<label.length;i++)glyph(g,0,n-.162,z+.446-.401*i,.403,.413,label[i])
}

function gallery(g,w,d,z,h,count,porch,options={}){
  const {rail=false,open=false,dark=false}=options
  if(!open)g.block('plaster',0,0,z,w-2*porch-.051,d-2*porch-.058,h-.251,0xc7826a,'wall')
  for(let j=0;j<4;j++){
    const side=frame(g,0,0,j*E)
    const W=j%2?d:w,D=j%2?w:d
    front(side,W,D,z,h,count,j===0?[(count-1)/2]:[],{setback:porch,glass:true,open,rail,dark})
    if(rail){
      side.block('plain',0,-D/2-.411,z-.341,W+.782,.246,.341,dark?gold:brown,B)
      side.block('lattice',0,-D/2-.482,z-.172,W+.829,.215,.191,dark?0xd6b282:ivory,B,.64)
    }
  }
  g.block('rafter',0,0,z+h-.374,w+.651,d+.641,.328,brown,R,1.61)
}

// Each gilded dragon faces out along its own hip. Feet sit on the lifted
// corner cap, with a raised tail, two swept horns and a separate lower jaw.
function dragon(g,z){
  const body=0xcb923d,light=0xedc069
  const path=(p,c=body)=>tube(g,p.map(([x,y,h,r])=>[x,y,z+h,r]),c,9)
  path([[.026,1.861,1.393,.015],[.11,1.762,1.193,.056],[.139,1.816,.955,.091],
    [.098,1.614,.759,.105],[.067,1.337,.723,.121],[0,1.167,.82,.144],
    [0,.911,.952,.157],[0,.541,.941,.166],[0,.208,1.039,.143],[0,-.041,.981,.119]])
  for(const s of signs){
    for(const k of [.294,1.146]){
      path([[0,k,.909,.091],[s*.201,k+.152,.834,.091],[s*.185,k+.06,.634,.073],
        [s*.132,k-.179,.467,.064],[s*.112,k-.289,.416,.031]])
      for(const t of [-1,1])path([[s*.124,k-.244,.431,.042],[s*.122+.078*t,k-.385,.389,.018]],light)
    }
    path([[s*.086,-.131,1.092,.068],[s*.128,.109,1.229,.052],[s*.172,.341,1.331,.013]],light)
    path([[s*.111,-.255,.901,.046],[s*.16,-.187,.737,.032],[s*.171,-.061,.607,.01]],body)
    oval(g,s*.157,-.173,z+1.044,.032,.046,.046,0x462515)
  }
  oval(g,0,-.143,z+1,.174,.224,.141,light)
  oval(g,0,-.321,z+.944,.134,.168,.092,body)
  oval(g,0,-.291,z+.823,.114,.156,.042,light)
  for(let i=0;i<8;i++)path([[0,.393+i*.112,1.046,.053],[0,.468+i*.112,1.176,.01]],light)
}

// A short rounded crest above the centre bay of each roll, as seen in
// the museum's oblique west view of the second storey.
function crest(g,n,z,edge,w){
  const a=w/2
  for(let j=0;j<2;j++){
    const rows=[]
    for(let i=0;i<=16;i++){
      const t=i/16,x=(2*t-1)*a,h=Math.sin(N*t)**1.38
      rows.push([0,.12,.29,.47,.76,1].map(v=>[[x,n+v*1.868,z+1.27*h+.62*v+j*.061],i/5,v]))
      if(i){
        const at=k=>[(k/8-1)*a,n,z+1.27*Math.sin(N*k/16)**1.38]
        const p=at(i-1),q=at(i)
        if(!j)g.quad('plain',[[p[0],n,z-.093],[q[0],n,z-.093],q,p],gold,R)
      }
    }
    if(!j)g.grid('glaze',rows,ivory,R)
    else g.grid('liuli',rows.map(r=>r.slice(0,2)),edge,R)
  }
}

function yuhua(g){
  // The surveyed outline includes the projecting southern porch. Centre
  // the tower over the main square, north of the polygon's bounding centre.
  const hall=frame(g,0,1.992,0),p=frame(hall,0,-11.654,0)
  base(hall,18.988,20.925,.973)
  gallery(hall,17.035,18.925,.973,5.618,3,1.758,{dark:true})
  base(p,12.686,5.941,.973)
  front(p,11.871,5.361,.973,5.116,3,[],{open:true,dark:true})
  for(const s of signs)front(frame(p,0,0,s*E),5.361,11.871,.973,5.116,1,[],{open:true,dark:true})
  p.block('rafter',0,0,5.729,12.771,6.529,.36,brown,R,1.578)
  steps(p,0,-2.984,3.91,.973)
  tablet(p,-3.192,4.715,'雨花閣')
  rolledRoof(p,13.426,7.363,6.089,1.481,true)
  rolledRoof(hall,19.467,21.683,6.591,3.375,true)
  crest(hall,-10.866,6.83,gold,4.944)
  // The north half of this interval houses the concealed floor.
  hall.block('plain',0,0,6.592,12.853,13.419,2.838,brown,B)
  hall.block('plain',0,0,9.257,13.135,13.748,.319,gold,B)
  gallery(hall,12.163,12.739,9.576,4.326,3,1.071,{rail:true,dark:true})
  rolledRoof(frame(tint(hall,0,blue),0,0,E),15.167,14.725,13.902,2.817)
  crest(hall,-7.617,14.023,blue,4.221)
  hall.block('plain',0,0,13.902,7.495,7.653,2.428,brown,B)
  hall.block('plain',0,0,16.33,8.133,8.177,.371,gold,B)
  gallery(hall,7.119,7.16,16.701,3.637,1,.608,{rail:true,dark:true})
  // The four animal figures replace the normal procession on this roof.
  const top={...hall,figure:()=>{},drum:()=>{}}
  palaceRoof(top,0,0,9.756,9.756,20.338,2.718,.032,0,1,true)
  for(let i=0;i<4;i++){
    const a=(i+.5)*E
    dragon(frame(hall,4.785*Math.sign(Math.sin(a)),-4.785*Math.sign(Math.cos(a)),a),20.717)
  }
  let z=22.872
  for(const [r,R0,h] of [[.742,.554,.418],[.56,.377,.34],[.362,.463,.421],
    [.463,.164,.417],[.189,.357,.212],[.35,.148,.271],[.152,.019,.343]]){
    hall.drum('plain',0,0,z,r,R0,h,gold,R,16)
    z+=h
  }
}

// The overhead images show a circular yellow roof between two long
// east-west symmetrical ranges in front of Zhongzheng.
function xiangyun(g,w,d){
  const r=Math.min(w,d)/2
  base(g,2*r-.117,2*r-.117,.951)
  for(let j=0;j<8;j++){
    const side=frame(g,0,0,E*j/2)
    front(side,2*(r-1.128)*Math.tan(N/8),2*(r-1.128),.951,4.538,1,[],{open:true})
  }
  for(const q of [0,N])steps(frame(g,0,0,q),0,-r,2.843,.951)
  g.drum('rafter',0,0,5.12,r-.693,r-.117,.369,brown,R,64)
  const rows=[]
  for(let i=0;i<=12;i++)rows.push(Array.from({length:321},(_,j)=>{
    const a=N*j/160,t=i/12,h=5.489+3.824*(.426*t+.574*t*t)
    return [[r*(1-t)*Math.sin(a),r*(1-t)*Math.cos(a),h+(j%4===1?.078:0)],j/32,3*t]
  }))
  g.grid('glaze',rows,ivory,R)
  g.drum('ridge',0,0,5.342,r,r,.182,ivory,R,96)
  g.drum('plain',0,0,9.143,.72,.36,.441,gold,R,18)
  g.drum('plain',0,0,9.584,.39,.071,.594,gold,R,18)
}

function south(shop,add){
  add(40627494,0,g=>yuhua(g))
  for(const [id,a] of [[40627493,-E],[40627492,E],[42348532,E]])
    add(id,a,(g,w,d)=>range(g,w,d,3,{z:.623,H:3.49,levels:2,rise:d*.259,glass:true}))
  add(40627627,0,(g,w,d)=>{
    mainHall(g,w,d,5.787,3.745,.964,3,1,false,true,1,{porch:.894})
    steps(g,0,-d/2+.594,3.93,.964)
    tablet(g,-d/2+.594,5.017,'延慶殿')
  })
  for(const [id,a] of [[40627629,E],[40627628,-E]])add(id,a,(g,w,d)=>rooms(g,w,d,5,3.719,1.758))
  for(const id of [42348517,42348516,42348515,42348518])add(id,0,(g,w,d)=>gateway(g,w,d,5.319,1.122,'lane'))
  for(const [x,n,w] of [[-181.549,721.129,20.004],[-180.632,746.264,20.287],
    [-210.437,754.766,34.614],[-180.526,800.854,20.434]])for(const s of signs)
    wall(frame(shop,x+s*(w/4+1.417),n,-.013),w/2-2.841,.731,4.331)
  for(const [x,n,d] of [[-191.408,800.4,201.314],[-227.306,771.127,141.411],[-169.961,783.394,166.001]])
    wall(frame(shop,x,n,E-.006),d,.784,4.772)
  for(const [x,a,b,w] of [[-181.321,701.742,727.739,2.288],[-180.518,741.493,814.503,2.685],
    [-209.328,700.827,712.342,3.095],[-209.812,737.798,820.303,3.324]])
    courtPath(shop,[x,a],[x+.376,b],w,.164)
  add(40627498,0,()=>{
    const g=frame(shop,-209.796,780.479,-.017)
    mainHall(g,17.619,9.839,5.858,3.727,.965,5,1,false,true,1,{porch:.973})
    steps(g,0,-4.351,3.377,.965)
    tablet(g,-4.355,5.11,'寶華殿')
    range(frame(shop,-209.432,787.486,N-.017),8.693,4.735,3,
      {H:4.202,z:.965,rise:1.786,cover:'roll',green:false,open:true})
  })
  for(const [id,a] of [[40627496,-E],[40627495,E]])
    add(id,a,(g,w,d)=>range(g,w,d,7,{H:4.865,z:.917,rise:2.627,doors:[1,3,5],glass:true}))
  add(40627497,0,xiangyun)
  add(40627499,0,(g,w,d)=>{
    mainHall(g,w,d,6.074,4.081,.954,5,1,false,true,1,{hip:true,porch:.992})
    steps(g,0,-d/2+.584,3.791,.954)
    tablet(g,-d/2+.597,5.174,'中正殿')
  })
  add(40627625,0,(g,w,d)=>range(g,w,d,9,{H:4.376,z:.759,cover:'roll',doors:[2,4,6],rise:2.467}))
}

// White stone railing with openings on the two approach axes.
function rail(g,w,d,z){
  for(let j=0;j<4;j++){
    const side=frame(g,0,0,j*E),r=(j%2?d:w)/2,n=-(j%2?w:d)/2
    for(const s of signs){
      const a=j%2?0:1.062
      side.block('panel',s*(r+a)/2,n,z,r-a,.144,.596,ivory,B,1.078)
      side.block('slab',s*(r+a)/2,n,z+.596,r-a,.226,.103,stone,B)
      for(let k=0;k<=3;k++){
        const x=s*(a+(r-a)*k/3)
        side.block('post',x,n,z,.169,.182,.902,ivory,B)
        side.drum('plain',x,n,z+.902,.094,.053,.184,ivory,B,9)
      }
    }
  }
}

function huifeng(g,w,d){
  // Recover a square from the incompletely traced eave rectangle.
  const span=(w+d)/2
  base(g,span+.559,span+.559,.862)
  gallery(g,span-1.507,span-1.507,.862,3.488,3,0,{open:true})
  for(const a of [0,N])steps(frame(g,0,0,a),0,-span/2-.318,2.048,.862)
  rail(g,span+.238,span+.238,.862)
  const roof=tint(g,plum,peacock)
  const border={...roof,grid:(m,p,c,k)=>{
    if(m==='ridge')g.grid('liuli',p,peacock,R)
    else if(m==='glaze'){
      roof.grid(m,p,c,k)
      g.grid('liuli',p.slice(0,2).map(row=>row.map(([[x,n,z],u,v])=>[[x,n,z+.029],u,v])),peacock,R)
    }else roof.grid(m,p,c,k)
  }}
  palaceRoof(border,0,0,span,span,4.35,1.109,4.137,4.137,1)
  g.block('tie',0,0,5.455,4.285,4.285,.63,ivory,B,1.43)
  palaceRoof(border,0,0,5.857,5.857,6.087,2.786,.031,0,1,true)
}

function east(shop,add){
  for(const [id,title,tiles] of [[40627624,'撫辰殿',blue],[40627623,'建福宮',0]])
    add(id,0,(g,w,d)=>{
      base(g,w-.611,d-.442,.964)
      gallery(g,w-2.221,d-1.967,.964,4.715,3,1.048)
      for(const a of [0,N])steps(frame(g,0,0,a),0,-d/2+.179,3.587,.964)
      tablet(g,-d/2+.565,4.607,title)
      rolledRoof(tint(g,tiles,0),w,d,5.679,2.877)
    })
  for(const s of signs){
    const x=-180.591+s*8.317
    range(frame(shop,x,823.532,-s*E-.012),12.083,3.644,5,
      {H:3.194,z:.782,open:true,doors:[],cover:'roll',green:false,rise:.948})
    for(const n of [818.229,828.723])
      range(frame(shop,-180.593+s*6.894,n,-.012),4.184,3.249,2,
        {H:3.183,z:.782,open:true,doors:[],cover:'roll',green:false,rise:.861})
  }
  courtPath(shop,[-180.692,819.037],[-180.391,828.498],3.473,.177)
  courtPath(shop,[-180.391,837.743],[-180.127,862.861],2.127,.164)
  add(40627622,0,huifeng)
  for(const s of signs)wall(frame(shop,-180.352+s*6.543,866.897,-.004),7.289,.758,3.671)
  add(42348513,0,(g,w,d)=>gateway(g,w,d,5.119,1.116,'lane'))
  add(42348512,0,(g,w,d)=>{
    // Three interlocked rolls and a lower south projection.
    const span=d/3
    range(g,w,d,5,{H:4.715,z:.836,cover:'none',sides:3,stair:false,glass:true})
    for(let i=-1;i<=1;i++)rolledRoof(frame(g,0,i*span,0),w,span+.041,5.551,1.697,true)
    range(frame(g,0,-d/2-1.794,0),11.773,5.921,3,
      {H:4.238,z:.836,open:true,cover:'roll',green:false,rise:1.347,name:'靜怡軒'})
  })
  for(const s of signs)
    range(frame(shop,-179.662+s*8.992,874.12,-s*E-.009),14.931,3.224,5,
      {H:3.236,z:.603,open:true,doors:[],cover:'roll',rise:.977})
  add(42348511,0,(g,w,d)=>range(g,w,d,7,{H:3.419,levels:2,glass:true,rise:1.715}))
}

function west(shop,add){
  add(40627626,0,()=>{
    // The U-shaped survey combines the five-bay hall with its two
    // covered passages north to Jingshengzhai.
    const g=frame(shop,-212.492,874.444,-.022)
    base(g,22.847,18.558,1.043)
    gallery(g,20.785,16.401,1.043,4.911,5,1.317)
    steps(g,0,-9.288,3.334,1.043)
    tablet(g,-8.65,4.952,'延春閣')
    palaceRoof(g,0,0,23.144,18.901,5.954,2.934,13.797,12.027,1)
    g.block('plain',0,0,8.638,14.364,12.634,.398,brown,B)
    gallery(g,13.371,11.625,9.036,4.596,3,1.041,{rail:true})
    palaceRoof(g,0,0,16.379,14.491,13.632,5.134,.03,0,1,true)
    for(const s of signs)range(frame(shop,-212.28+s*9.227,890.172,-s*E-.018),13.049,3.749,4,
      {H:3.538,z:.811,open:true,doors:[],cover:'roll',rise:1.143})
  })
  add(40627620,0,(g,w,d)=>range(g,w,d,9,
    {H:4.672,z:.745,glass:true,doors:[1,6],cover:'roll',rise:2.316}))
  add(40627621,0,(g,w,d)=>range(g,w,d,3,{H:3.476,z:.617,levels:2,rise:1.896,glass:true}))
  for(const [id,title] of [[43485439,'碧琳館'],[42348531,'凝暉堂']])
    add(id,E,(g,w,d)=>range(g,w,d,3,{H:3.996,z:.656,glass:true,rise:1.813,name:title}))
  add(42348514,0,(g,w,d)=>{
    hill(g,0,0,w,d,2.389,1.43)
    g.block('slab',0,0,2.149,w-.716,d-.706,.251,ivory,B)
    gallery(g,w-1.908,d-1.663,2.4,3.286,1,0,{open:true})
    palaceRoof(g,0,0,w,d,5.686,2.174,.032,0,0,true)
  })
  add(649245656,0,()=>{
    // Three separate legs, leaving the inner corners of the walk open.
    for(const [x,n,w,d,a] of [[-235.774,852.416,12.054,4.718,E-.018],
      [-228.744,848.947,9.724,5.195,-.021],[-222.824,845.548,9.434,4.387,-.018]])
      range(frame(shop,x,n,a),w,d,3,{H:3.659,z:.534,cover:'roll',rise:1.169,glass:true})
  })
  for(const [x,n,w,d,h,r] of [[-227.416,864.139,5.218,7.46,3.144,1.49],
    [-220.318,858.661,8.734,7.125,3.831,2.634],[-206.06,857.467,7.255,5.987,3.661,.636],
    [-198.293,862.636,5.351,7.673,2.584,.406],[-226.654,889.151,4.443,5.536,1.926,2.18]])
    hill(shop,x,n,w,d,h,r)
  courtPath(shop,[-212.661,852.087],[-212.593,865.347],2.186,.169)
}

export function buildJianfu(shop,ways){
  const ids=[]
  if(!ways.has(40627494))return ids
  function add(id,bearing,fn){
    const q=ways.get(id)
    if(!q)return
    const [g,w,d]=survey(shop,q,bearing)
    fn(g,w,d)
    ids.push(id)
  }
  for(const [x,n,w,d] of [[-209.721,770.813,36.397,141.785],
    [-180.434,770.528,20.946,142.247],[-203.098,873.856,69.862,64.943]])
    shop.block('court',x,n,.114,w,d,0,0xbeb5a6,'ground',1.145)
  south(shop,add)
  east(shop,add)
  west(shop,add)
  return ids
}
