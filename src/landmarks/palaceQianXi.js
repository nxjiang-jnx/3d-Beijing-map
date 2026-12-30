import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {survey,gateway,wall} from './palaceInnerLanes.js'
import {mainHall} from './palaceZhaiYuqing.js'
import {base,steps,range,courtPath} from './palaceNingGarden.js'
import {palaceRoof} from './palaceRoofs.js'
import {glyph,rolledRoof} from './palaceChangyin.js'

// 漱芳斋、重华宫、乾西三所. Separate outlines for the open court,
// stage, rear part of the stage, auditorium and linking passage. OSM
// ways 40632222..40632242, 42353080..95 and small court gates.
// © OpenStreetMap contributors, ODbL. Beijing-3 2025 June / December.
// https://www.dpm.org.cn/explore/building/236449.html
// https://www.dpm.org.cn/explore/building/236506.html
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efefa882002c.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efefa881e51f.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5eff075737310.jpg
// Partial dormers, eave heights, bronze patina, gate states, well
// positions and the rear roofs of the kitchens are inferred.
const E=Math.PI/2,N=Math.PI,B='building',W='wall',R='roof'
const wood=0x753d2c,jade=0x185542,cream=0xe6debf,smoke=0x53554e,gold=0xe5b251

function plaque(g,y,z,text,vertical=false){
  if(vertical){
    g.block('plain',0,y,z-.666,.892,.118,1.334,gold,B)
    g.block('plain',0,y-.078,z-.59,.757,.065,1.181,0x1d4679,B)
    for(let i=0;i<text.length;i++)glyph(g,0,y-.117,z+.362-i*.365,.361,.374,text[i])
  }else{
    g.block('plain',0,y,z-.376,2.979,.149,.752,0x332720,B)
    glyph(g,0,y-.084,z,2.667,.647,[...text].reverse().join(''))
  }
}

// Three-by-three bays around an open deck, approximately ninety square
// metres. The skirt stops at the lit clerestory. The upper roof is
// independently supported and terminates at one gilded finial.
function stage(g){
  const z=1.013,h=6.116
  base(g,9.935,9.324,z)
  const columns=[-4.371,-2.294,2.294,4.371]
  for(let j=0;j<4;j++){
    const f=frame(g,0,0,E*j)
    for(const x of columns.slice(0,3)){
      f.drum('plain',x,-4.371,z,.157,.148,h-z-.543,jade,B,14)
      f.drum('base',x,-4.371,z,.238,.213,.137,cream,B,12)
      f.drum('cuff',x,-4.371,h-.774,.169,.218,.284,0xa79275,B,12)
    }
    for(let i=0;i<3;i++){
      const a=columns[i],b=columns[i+1],w=b-a,x=(a+b)/2
      f.block('tie',x,-4.371,h-.952,w,.434,.49,cream,B,w)
      f.block('dougong',x,-4.425,h-.453,w,.641,.403,0xb8a38c,B,.741)
      f.block('lattice',x,-4.371,h-1.352,w-.141,.109,.361,0x938572,B,.677)
    }
    for(let i=0;i<8;i++){
      if(j===2&&i>1&&i<6)continue
      const x=(i-3.5)*1.151
      f.block('lattice',x,-4.496,z+.092,1.148,.087,.543,0xc87065,B)
      f.block('plain',x,-4.496,z+.633,1.152,.126,.084,jade,B)
      f.block('plain',x-.575,-4.496,z,.088,.113,.851,jade,B)
    }
    f.block('plain',0,-2.338,7.173,4.867,.193,1.214,jade,B)
    for(let i=-2;i<3;i++)f.block('lattice',i*.874,-2.443,7.357,.775,.102,.568,0xa59477,B)
    f.block('tie',0,-2.379,8.039,4.978,.406,.364,0xc9b89c,B,1.22)
  }
  g.block('rafter',0,0,h-.25,10.01,9.884,.232,0xa7825c,R,1.729)
  g.block('rafter',0,0,8.371,5.859,5.913,.151,0xac8b6e,R,1.667)
  palaceRoof(g,0,0,11.314,10.469,h,1.291,4.842,4.816,1)
  palaceRoof(g,0,0,6.729,6.712,8.526,2.672,.052,0,1,true)
  plaque(g,-4.741,h-.737,'昇平叶慶')
  for(const k of signs){
    g.block('plain',k*2.283,-4.547,z+1.004,.358,.092,3.165,0x282226,B)
    // The small couplet boards are legible as gold on dark. Leave
    // the inscription untranscribed where the photo is inconclusive.
    for(const s of signs)g.block('plain',k*2.283+s*.156,-4.604,z+1.073,.012,.02,3.015,gold,B)
    g.block('plain',k*3.271,4.225,z,.433,.663,3.984,jade,B)
  }
}

function shufang(shop,add){
  // The inverted T plan has a narrower northern projection and a
  // separate transverse south house. The proscenium looks north.
  add(40632241,0,()=>{
    range(frame(shop,-83.317,866.246,-.017),21.412,8.757,5,
      {H:4.133,z:1.009,setback:.761,glass:true})
    stage(frame(shop,-83.142,874.781,N-.017))
  })
  add(42353090,0,()=>{
    for(const [x,n,w,d,a,count] of [[-97.145,876.087,17.839,3.576,E-.021,5],
      [-68.611,875.441,17.817,3.678,-E-.019,5],[-94.046,885.967,7.895,3.541,-.02,2],
      [-71.985,885.611,7.895,3.541,-.02,2]]){
      const g=frame(shop,x,n,a)
      range(g,w,d,count,{H:3.494,z:.556,stair:false,open:true,setback:0,rise:1.068})
      for(const k of signs)g.block('plain',k*(w/2-.819),0,.583,.173,d-1.173,2.938,jade,B)
    }
  })
  add(40632242,0,()=>{
    const front=frame(shop,-83.097,890.541,-.022)
    const painted={...front,drum:(mat,x,n,z,r,t,h,col,...tail)=>
      front.drum(mat==='column'?'plain':mat,x,n,z,r,t,h,mat==='column'?jade:col,...tail)}
    mainHall(painted,21.746,6.094,5.416,2.327,.738,5,1,true,true,1,{porch:.716})
    steps(front,0,-2.407,3.812,.738)
    plaque(front,-2.324,4.626,'漱芳齋',true)
    range(frame(shop,-82.909,901.004,-.021),21.651,7.973,5,
      {H:4.533,z:.683,glass:true,rise:2.522,name:'金昭玉粹'})
    range(frame(shop,-83.039,895.239,E-.022),4.187,6.423,1,
      {H:3.873,z:.701,stair:false,glass:true,rise:1.679})
  })
  add(40632240,0,(g,w,d)=>range(g,w,d,5,{H:4.048,setback:.758,rise:1.712}))
  add(42353094,N,(g,w,d)=>range(g,w,d,1,{H:3.69,setback:.447,rise:1.132}))
}

function annex(g,w,y,h,z){
  const f=frame(g,0,y,0)
  base(f,w-.399,3.199,z)
  for(let j=0;j<=3;j++){
    const x=(j-1.5)*(w-1.644)/3
    f.drum('base',x,-1.125,z,.294,.248,.192,cream,B,12)
    f.drum('column',x,-1.125,z+.188,.183,.174,h-z-.631,0xc58979,B,12)
  }
  f.block('tie',0,-1.129,h-.859,w-1.357,.446,.401,cream,B,(w-1.357)/3)
  f.block('dougong',0,-1.168,h-.452,w-.718,.593,.399,0xb8bb98,B,.867)
  f.block('rafter',0,0,h-.141,w-.286,4.471,.131,0xc38859,R,1.583)
  rolledRoof(f,w,4.985,h,1.336,false)
  steps(f,0,-1.597,4.416,z)
}
function urn(g,x,y){
  g.drum('base',x,y,.152,.94,.876,.266,cream,B,16)
  for(const [z,r,t,h] of [[.418,.481,.67,.21],[.628,.67,.855,.457],
    [1.085,.855,.795,.321],[1.406,.795,.897,.079]])g.drum('plain',x,y,z,r,t,h,0x434640,B,24)
  g.drum('plain',x,y,1.485,.741,.744,.014,0x282d2b,B,24)
}
function chonghua(add,well){
  add(40632237,0,(g,w,d)=>{
    mainHall(g,w,d,6.389,3.349,.904,5,1,true,false,1,{porch:1.063})
    annex(g,14.773,-d/2-.38,5.194,.904)
    plaque(g,-d/2-1.818,4.459,'崇敬殿',true)
  })
  add(40632238,0,(g,w,d)=>{
    range(g,w,d,5,{H:4.872,z:.816,glass:true,rise:2.748,stair:false,setback:.647})
    annex(g,14.641,-d/2+.426,4.87,.816)
    plaque(g,-d/2-1.071,4.092,'重華宮',true)
    for(const s of signs){
      urn(g,s*7.919,-d/2-1.069)
      well(frame(g,s*8.211,-13.422,0),true,s>0)
    }
  })
  add(40632239,0,(g,w,d)=>range(g,w,d,5,{name:'翠雲館',H:4.534,z:.658,rise:2.853,glass:true}))
  for(const [id,a,title] of [[40632233,E,'浴德殿'],[40632232,-E,'葆中殿']])
    add(id,a,(g,w,d)=>range(g,w,d,3,{name:title,H:4.239,z:.606,rise:2.237,glass:true}))
  for(const [id,a] of [[40632230,E],[40632231,-E],[40632234,E],[40632235,-E],[40632236,E]])
    add(id,a,(g,w,d)=>range(g,w,d,3,{H:3.873,rise:d*.313,setback:.521}))
  for(const [id,a] of [[42353087,0],[42353088,0],[42353093,-E],[42353086,E],
    [42353084,E],[42353083,E],[42353095,E],[42353092,-E]])
    add(id,a,(g,w,d)=>range(g,w,d,1,{H:3.389,rise:d*.31,setback:.338}))
  add(42348538,0,(g,w,d)=>{
    gateway(g,w,d,5.672,1.309,'court')
    plaque(g,-1.193,3.875,'重華門')
  })
}

function kitchens(add){
  add(42348537,0,(g,w,d)=>gateway(g,w,d,5.257,1.277,'court'))
  for(const [id,a,count,H] of [[40632224,0,5,4.536],[40632223,0,5,4.267],[40632222,0,5,4.332],
    [40632225,E,3,4.111],[40632226,-E,3,4.084],[40632227,-E,3,4.096],[40632228,E,3,4.139],
    [40632229,-E,4,3.778],[42353080,E,5,3.821],[42353082,-E,1,3.568],
    [42353081,-E,1,3.541],[42353085,E,1,3.552]])
    add(id,a,(g,w,d)=>range(g,w,d,count,{H,z:.479,rise:d*.305,setback:.65}))
}

export const qianXiTrees=[[-156.941,878.801,8.367,3.668],[-142.91,878.917,8.86,3.437],
  [-91.551,857.14,7.56,2.738],[-74.768,857.121,7.672,2.991]]

export function buildQianXi(shop,ways,well){
  const ids=[]
  function add(id,a,fn){
    const q=ways.get(id)
    if(!q)return
    fn(...survey(shop,q,a))
    ids.push(id)
  }
  if(!ways.has(40632238))return ids
  shop.block('court',-116.031,876.849,.112,98.226,59.607,0,0xbdb3a4,'ground',1.355)
  for(const [x,n,a,b] of [[-149.126,853.221,863.196,3.341],[-148.879,873.386,885.97,3.2],
    [-115.94,852.301,861.191,3.373],[-115.571,872.91,885.171,3.825]])
    courtPath(shop,[x,n],[x+.139,a],b)
  for(const [x,n,w] of [[-158.752,851.656,13.338],[-139.305,851.398,13.782],
    [-124.664,851.271,9.752],[-108.564,851.024,10.604]])wall(frame(shop,x,n,-.012),w,.677,3.631)
  for(const x of [-165.592,-132.266,-99.031])
    wall(frame(shop,x+.254,879.092,E-.012),54.626,.491,3.687)
  add(639122657,0,(g,w)=>wall(g,w,1.287,5.123))
  shufang(shop,add)
  chonghua(add,well)
  kitchens(add)
  return ids
}
