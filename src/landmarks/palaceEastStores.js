import {frame,roofKit} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {steps,range,gate,enclosure,mainHall} from './palaceZhaiYuqing.js'
import {well} from './palaceYanxi.js'
import {signs} from './palaceSurface.js'

// Eastern Six Palaces, middle and north courts. Bay counts, five animals,
// roof forms, porches, sash types, court sequence and the rear wells:
// https://www.dpm.org.cn/explore/building/236438.html  承乾宫
// https://www.dpm.org.cn/explore/building/236518.html  永和宫
// https://www.dpm.org.cn/explore/building/236484.html  钟粹宫
// https://www.dpm.org.cn/explore/building/236511.html  景阳宫
// © OpenStreetMap contributors, ODbL. Eave corners, wall lines and
// marked heights are checked against Beijing-3 2025 June and December
// 1_0_-1. The storehouse yards use 40629557, 40629549, 40629564,
// 40629558 and neighbouring ways. Opening counts in the stores, porch
// dimensions, planting, ornament and unmarked heights are estimates.
const B='building',P='road',stone=0xdad4c7,pale=0xe8e1d4,turn=Math.PI/2
const a=-.014

function threshold(g,w,d,z){
  g.block('base',0,0,.061,w,d,z-.197,stone,B,1.631)
  g.block('path',0,0,z-.136,w+.042,d+.036,.136,pale,B,1.127)
}

function terrace(g,n,w,d,z){
  threshold(frame(g,0,n,0),w,d,z)
  const front=n-d/2
  for(const k of signs){
    steps(g,k*1.634,front,1.814,z,5,.378)
    const x=k*(w/2-.536)
    g.drum('base',x,front-.763,.143,.716,.706,.22,pale,B,14)
    g.drum('bronze',x,front-.763,.363,.471,.703,.731,0x56615a,B,16)
    g.drum('plain',x,front-.763,1.094,.753,.74,.081,0x555951,B,16)
  }
  const p=(u,t)=>[u,front-t*1.897,z+.017+(.145-z)*t]
  g.quad('carving',[p(-.713,0),p(.713,0),p(.713,1),p(-.713,1)],pale,B)
}

function porch(g,w,n,z,e,bays){
  const {block,drum}=g
  for(let j=0;j<=bays;j++){
    const x=w*(j/bays-.5)
    drum('base',x,n,z,.284,.263,.197,stone,B,10)
    drum('column',x,n,z+.197,.171,.163,e-z-.987,0xe9a794,B,10)
    drum('cuff',x,n,e-.96,.184,.179,.224,0xe6c68f,B,10)
  }
  block('tie',0,n,e-.793,w+.491,.419,.427,0xe5cfaf,B,w/bays)
  block('dougong',0,n,e-.366,w+.711,.633,.289,0xc7b897,B,w/(3*bays))
}

function front(g,w,d,form={}){
  // Jingyang has long unbroken hips. Limit the small roof figures to
  // the five in the museum catalogue even where the hip has more space.
  const roof=roofKit(g,.497),figure=roof.figure
  roof.figure=(m,profile,pt,u,v)=>{
    if(m==='guardians'&&u>0&&u<6/12)return
    figure(m,profile,pt,u,v)
  }
  const bays=form.hip?3:5
  mainHall(roof,w,d,6.137,form.hip?3.852:3.417,1.031,bays,1,false,false,1,form)
  if(form.porch)porch(g,w-2.895,-d/2+1.452,1.031,6.111,5)
  if(form.annex)return
  terrace(g,-d/2-1.473,form.hip?11.828:15.127,4.157,1.031)
}

function yonghe(g){
  // The front projection occupies only the centre three bays. Its roof
  // and platform are separate from the main hall and its end windows.
  front(frame(g,0,2.665,0),27.473,14.252,{annex:true})
  const hood=frame(g,0,-6.933,0)
  threshold(hood,18.139,6.033,1.03)
  porch(hood,15.007,-2.125,1.03,5.587,3)
  hood.block('plain',0,0,5.381,17.971,5.812,.133,0x69311f,B)
  pitchRoof(hood,18.276,6.196,5.619,7.731,true)
  steps(hood,0,-3.023,4.583,1.03,5)
  for(const k of signs)steps(frame(hood,0,0,k*turn),0,-9.072,2.528,1.03,5)
}

function hangingGate(g){
  // A separate 垂花门 behind the outer entrance and a low return roof
  // on each side. Pendants stop above the walk, unlike columns.
  gate(frame(g,0,-1.852,0),6.941,2.682,6,true)
  const inner=frame(g,0,1.269,0)
  gate(inner,6.919,3.536,5.932,true)
  for(const k of signs){
    const x=k*1.807
    inner.drum('column',x,-1.831,2.677,.133,.145,1.419,0xeba494,B,10)
    for(const [z,r,R,h] of [[2.411,.051,.218,.21],[2.621,.218,.137,.077]])
      inner.drum('plain',x,-1.831,z,r,R,h,0xc39a50,B,10)
  }
}

function palaces(shop,add){
  add(40631340,a,g=>front(g,27.373,13.792))
  add(40631116,-.018,yonghe)
  add(40631343,a,g=>front(g,28.193,14.473,{porch:1.518}))
  add(40631121,-.015,g=>front(g,20.363,13.892,{hip:true,glass:true}))
  add(40631126,-.014,g=>{
    mainHall(g,25.047,10.524,5.819,3.124,.934,5,1)
    steps(g,0,-4.658,3.743,.934,5)
  })
  // Rear five-bay straight gables: 承乾宫后殿, 同顺斋 and 钟粹宫后殿.
  for(const [id,w,d] of [[40631342,25.847,12.867],[40631118,24.434,7.927],[40631351,25.841,8.605]])
    add(id,a,g=>range(g,w,d,5.719,9,5))
  // West faces east, east faces west. The mapped ranges are asymmetric.
  for(const [id,k,w,d] of [
    [40631341,-1,12.612,8.744],[40631332,1,13.474,8.606],
    [40631337,-1,12.397,8.485],[40631339,1,12.401,8.607],
    [40631112,-1,13.948,9.734],[40631115,1,13.613,9.036],
    [40631111,-1,12.839,9.932],[40631113,1,12.643,8.533],
    [40631349,-1,12.982,8.414],[40631348,1,12.422,8.707],
    [40631350,-1,12.422,8.061],[40631346,1,12.397,8.448],
    [40631123,-1,14.44,8.961],[40631125,1,14.327,8.041],
    [40631122,-1,12.352,9.098],[40631124,1,12.149,9.673],
    [40631117,-1,12.677,6.402],[40631114,1,13.263,5.628]
  ])add(id,a-k*turn,g=>{
    const sub=id===40631117||id===40631114
    range(g,w,d,sub?4.313:4.814,sub?6:7,3)
    if(id===40631349||id===40631348)porch(g,w-.864,-d/2+.261,.536,4.819,3)
  })
  for(const [id,w,d,h=7] of [
    [683954210,6.589,7.133,6],[683954211,6.125,7.398,6],
    [40631333,10.101,5.121],[40631338,10.654,5.321],
    [685312510,11.376,5.488],[40631119,10.745,5.398],
    [40631347,10.491,5.118],[40631345,10.298,6.083],
    [40631127,10.321,4.897],[40631128,11.182,5.425]
  ])add(id,a,g=>range(g,w,d,h-1.955,h,2,false))
  add(42623360,a,hangingGate)
  add(42623404,a,g=>gate(g,7.021,3.132,6,true))
  for(const [id,k] of [[683717586,-1],[683717587,1]])add(id,a,g=>{
    enclosure(g,11.28,1.259,4.661)
    openPorch(frame(g,0,1.906,0),k<0?11.331:10.863)
  })
  for(const [x,n] of [[76.158,774.543],[130.241,776.978],[76.396,825.557],[130.888,823.882]])
    well(frame(shop,x,n,a))
  for(const [x,n,w,d] of [[96.413,773.341,46.835,45.41],[151.276,773.132,46.41,45.502],
    [96.876,826.724,46.581,49.839],[151.682,826.209,46.472,49.866]])
    shop.block('court',x,n,.117,w,d,0,0xd3cbbf,P,.672)
}

function openPorch(g,w){
  threshold(g,w,2.371,.389)
  porch(g,w-.421,.853,.389,3.312,4)
  pitchRoof(g,w,2.53,3.373,4.38,true)
}

function stores(shop,add){
  // The wider north/south ranges and shorter transverse offices use
  // separate ridges. Keep the central cross lanes and temple-store alley.
  for(const [id,w,d,h,bays,facing] of [
    [40629557,20.226,8.661,9,5,0],[40629551,21.163,6.561,9,5,Math.PI],
    [40629556,21.158,6.566,9,5,0],[40629564,20.211,8.662,9,5,0],
    [40629558,21.068,8.029,9,5,0],[40629560,21.174,6.575,9,5,Math.PI],
    [40629565,33.68,7.225,7,9,0],[40629549,29.656,9.005,7,7,-turn],
    [40629550,12.364,9.041,7,3,-turn]
  ])add(id,facing-.021,g=>range(g,w,d,h-(h===9?2.842:2.241),h,bays))
  for(const [id,s,w,d] of [[40629552,1,10.211,5.709],[40629553,1,10.589,6.242],
    [40629554,-1,10.545,5.457],[40629555,-1,10.229,5.273],
    [40629562,1,10.165,5.098],[40629563,-1,10.34,5.346],
    [40629561,1,10.123,5.196],[40629559,-1,10.158,5.316]])
    add(id,s*turn-.021,g=>range(g,w,d,5.014,7,3))
  for(const [id,w,d] of [[685368834,6.117,4.364],[685368835,5.982,3.594]])
    add(id,-.02,g=>range(g,w,d,5.12,7,2,false))
  for(const [id,w,d] of [[42623365,5.928,3.674],[42623395,5.934,3.722]])
    add(id,-.018,g=>gate(g,w,d,6,true))
  for(const [x,n] of [[194.772,716.991],[195.507,765.247]])
    shop.block('court',x,n,.116,32.674,46.473,0,0xc9c1b4,P,.651)
  shop.block('court',220.471,723.432,.115,14.196,61.044,0,0xbbb5aa,P,.633)
}

const walls=[
  [685368836,94.357,.83,turn-.022],[685368859,110.193,1.022,turn-.017],
  [685368856,14.976,.894,-.012],[685368852,29.803,.815,-.008],
  [685368837,13.902,1.227,-.022],[685368838,13.292,1.181,-.021],
  [685368839,49.031,1.274,-.015],[685368840,48.892,1.24,-.019],
  [639161595,154.525,3.079,turn-.009,8],
  [683954213,9.815,1.442,a,4],[683954214,9.251,1.332,a,4],
  [683954217,47.047,1.421,turn-.011],[639122651,47.802,1.894,turn-.006,8],
  [685312508,47.387,1.629,turn-.012],[685312512,47.384,1.616,turn-.011],
  [683717580,9.019,1.74,a,4],[683717583,9.495,1.665,a,4],
  [683954212,46.274,1.131,turn-.011],[639122652,107.368,1.941,turn-.009,8],
  [685312494,12.277,1.224,a,4],[685312495,13.939,1.206,a,4],
  [685312506,11.627,.953,a],[685312507,10.981,1.131,a],
  [685312511,46.647,1.708,turn-.013],[42623402,46.936,1.673,turn-.012]
]

export const eastStoresTrees=[
  [87.346,757.63,9.743,3.521],[105.939,757.431,9.057,3.86],
  [86.573,812.292,8.741,3.541],[106.271,812.102,9.185,3.694],
  [145.24,812.18,9.642,3.023],[160.612,812.873,9.117,3.484],
  [189.572,700.951,8.987,3.673],[201.124,700.478,8.75,3.149],
  [189.513,715.633,9.287,3.516],[200.844,715.532,8.045,3.321],
  [189.103,748.179,8.859,3.05],[200.843,748.157,8.971,3.288],
  [189.576,765.402,9.01,3.084],[201.367,765.615,9.078,3.586],
  [220.174,758.988,10.412,4.08],[223.426,771.49,10.068,4.534]
]

export function buildEastStores(shop,ways){
  const ids=new Set()
  const add=(id,angle,build)=>{
    const way=ways.get(id)
    if(!way)return
    build(frame(shop,way.x,way.n,angle))
    ids.add(id)
  }
  palaces(shop,add)
  stores(shop,add)
  for(const [id,w,d,angle,h=5] of walls)add(id,angle,g=>enclosure(g,w,d,h))
  for(const [id,w,d,angle,h=5] of [[42623367,5.547,3.059,turn,8],
    [42623374,3.614,1.892,turn,8],[683954225,5.02,1.161,turn],
    [42623405,3.891,1.524,-turn],[42623408,5.623,1.771,0],
    [42623410,4.199,1.557,turn]])
    add(id,angle+a,g=>gate(g,w,d,h,true))
  return ids
}
