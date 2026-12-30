import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {signs} from './palaceSurface.js'

// 宁寿宫东西两翼及辅助院落. © OpenStreetMap contributors, ODbL.
// Relative ridge directions, parallel roof seams and paved slots follow
// the June and winter Beijing-3 ortho (1_0_-1). Wall openings and return
// wings follow 43525078, 41657461 and 42681378/80/87, 42681403.
// Eave heights, bay counts, colours of hidden elevations, joinery and the
// detailed treatment of the two western wickets are estimates. No signs
// are inferred for the unnamed ancillary rooms.
const B='building',W='wall',R='roof',G='ground'
const pale=0xe2ddd2,grey=0x99988d,umber=0x6c3527,red=0x94372a
const dark=0x45332b,gold=0xc59345,plaster=0xd8a290,teal=0x386355
const pi=Math.PI,turn=pi/2

function wall(g,w,d,h,tiled=true){
  g.block('base',0,0,.086,w,d+.187,.547,pale,W,2.273)
  g.block('plaster',0,0,.633,w,d,h-1.38,plaster,W)
  g.block('plain',0,0,h-.762,w+.037,d+.088,.168,red,W)
  pitchRoof(g,w+.064,d+.449,h-.517,h+.158,tiled)
}
function line(shop,[x,n],[u,v],d,h,yellow=true){
  const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
  wall(g,Math.hypot(u-x,v-n),d,h,yellow)
}

// The palace wall turns into a single-height gate with a lower, wider
// porch. Carve a real opening through it and place the door leaves back
// against the side walls. The threshold projects into the paved alley.
function wicket(g,high){
  const {block}=g,H=high?6.431:5.913
  block('path',0,0,.101,3.967,high?8.731:6.975,.09,pale,'road',.904)
  for(const k of signs){
    block('base',k*1.54,0,.176,.626,1.94,.543,pale,W,1.163)
    block('plaster',k*1.54,0,.691,.591,1.747,H-.82,plaster,W)
    block('column',k*1.219,0,.201,.192,1.831,3.296,0xc08165,B)
    block('door',k*1.061,.03,.22,.151,1.064,3.231,0xcf9d7b,B)
    block('plain',k*.958,-.401,.54,.052,.172,2.763,umber,B)
    for(const s of signs){
      block('cuff',k*1.242,s*.93,3.061,.247,.197,.336,pale,B)
      block('plain',k*1.203,s*1.089,2.837,.218,.146,.301,teal,B)
    }
    block('tie',0,k*.921,3.409,3.658,.348,.355,pale,B,3.658)
  }
  block('slab',0,-.711,.181,2.446,.164,.125,pale,B)
  block('plaster',0,0,3.431,3.661,1.79,H-3.498,plaster,W)
  pitchRoof(g,4.234,3.731,3.893,4.756,true)
  pitchRoof(g,4.151,2.539,H,H+.916,true)
}

// Each service rank gets plain masonry on the party wall. Pairs of
// opposite slopes drain towards the shared valley, preserving the broad
// two-ridge outlines in the aerial survey.
function service(g,w,d,bays,doors,high=5.326,yellow=false,court=false){
  const top=high-d*.262,foot=.392,field=top-.572
  const n=-d/2+.684,face=n+(court?.943:.178),span=(w-.931)/bays
  g.block('base',0,0,.089,w-.187,d-.586,.303,grey,B,1.923)
  g.block(yellow?'plaster':'base',0,(face+d/2-.331)/2,foot,w-.48,d/2-.331-face,top-foot-.073,
    yellow?plaster:0xa8a49a,W,1.606)
  g.block('plain',0,n,field,w-.418,.271,.242,dark,B)
  g.block(court?'tie':'plain',0,n,field+.229,w-.357,.369,.205,court?0xbac3ad:umber,B,span)
  for(let j=0;j<=bays;j++){
    const x=(j-bays/2)*span
    if(court){
      g.drum('base',x,n,foot,.189,.166,.141,pale,B,8)
      g.drum('column',x,n,foot+.139,.128,.119,field-foot+.111,0xc18669,B,9)
    }else g.block('plain',x,n,foot,.116,.177,field-foot,umber,B)
    if(j===bays)break
    const door=doors.includes(j),m=x+span/2
    const l=door?foot+.022:foot+.748,y=field-.414
    if(!door)g.block('base',m,face-.041,foot,span-.08,.133,.706,grey,W,1.029)
    g.block('plain',m,face-.028,l,span-.142,.123,field-l,wood(door),B)
    g.block('lattice',m,face-.121,y,span-.292,.116,.313,0xaf886d,B,span*.25)
    const leaves=door?2:3
    for(let i=0;i<leaves;i++){
      const step=(span-.288)/leaves,u=m+(i+.5-leaves/2)*step
      if(door)g.block('door',u,face-.114,l+.096,step-.062,.087,y-l-.149,0xa8785b,B)
      else{
        g.block('plain',u,face-.108,l+.061,step-.077,.079,y-l-.123,0x786654,B)
        g.block('lattice',u,face-.162,l+.153,step-.127,.067,y-l-.239,0x926d5e,B)
      }
      g.block('plain',u-step/2,face-.193,l,.062,.092,y-l,red,B)
    }
    if(door){
      for(const k of signs)g.block('plain',m+k*.121,face-.202,l+1.104,.071,.067,.102,gold,B)
      for(let i=0;i<2;i++)g.block('slab',m,-d/2+.149-i*.291,.108,span*.758,.316,.293-i*.141,pale,B,.946)
    }
    for(const h of [l,y-.033])g.block('plain',m,face-.208,h,span-.132,.103,.077,umber,B)
  }
  for(const s of signs)g.block('base',s*(w/2-.149),0,.291,.205,d-.679,top-.371,grey,W,1.834)
  pitchRoof(g,w-.038,d-.051,top,high,yellow)
}
const wood=door=>door?0x6e2a1e:0x5f372a

function perimeter(shop,ways,ids){
  const east=ways.get(41657461)
  if(east){
    ids.push(east.id)
    // Match the high portion already capped behind Huangji Men.
    shop.block('plaster',332.115,543.806,.089,50.093,3.113,4.933,plaster,W)
    line(shop,[356.244,544.963],[356.619,723.03],2.314,7.971)
  }
  const west=ways.get(639161594)
  if(west){
    ids.push(west.id)
    line(shop,[228.115,546.164],[229.276,686.469],3.082,7.961)
  }
  for(const [a,b,d,h] of [
    [[235.981,542.613],[235.912,642.813],1.066,6.357],
    [[235.935,646.482],[236.231,692.138],1.066,6.357],
    [[236.255,695.8],[236.103,738.971],1.066,6.357],
    [[254.601,545.081],[254.318,608.816],.813,3.834],
    [[338.279,544.991],[338.516,608.614],.783,3.778],
    [[235.872,636.514],[249.557,636.557],.634,3.476],
    [[249.557,636.557],[249.65,608.715],.631,3.435],
    [[248.575,651.644],[235.969,651.823],.642,3.631],
    [[248.575,651.644],[249.07,684.796],.644,3.597],
    [[245.139,684.926],[254.453,684.795],.653,3.665],
    [[245.198,702.426],[254.7,702.287],.653,3.665],
    [[248.739,715.541],[248.918,702.368],.634,3.571],
    [[355.017,640.046],[342.493,640.343],.632,3.462],
    [[342.493,640.343],[341.368,608.496],.63,3.586],
    [[342.375,653.161],[355.08,653.101],.638,3.616],
    [[342.375,653.161],[342.616,715.017],.637,3.478],
    [[326.803,715.252],[326.966,723.08],.584,3.541],
    [[316.658,717.395],[317.055,737.471],.72,3.794]
  ])line(shop,a,b,d,h)
  for(const [x,n,w,d] of [[233.092,636.542,5.015,186.751],[247.841,643.471,22.827,15.721],
    [245.946,693.871,19.655,17.237],[353.463,646.736,26.091,12.985],
    [249.636,677.371,6.675,78.316],[340.753,665.864,4.154,107.19],
    [245.137,576.692,16.588,62.564],[347.185,576.291,16.236,61.755],
    [365.224,638.322,15.311,171.437]])
    shop.block('court',x,n,.069,w,d,.048,0xaaa49a,G,.587)
}

// Continue the east wall to the northern return behind the Buddhist
// buildings. The ceremonial gateway is a break between two thick walls.
// Long walls are split at real corners, including the jog behind Yihe.
function upperWings(shop,add){
  add(1341826224,0,()=>{
    line(shop,[237.249,738.914],[238.564,908.348],2.292,7.763)
    line(shop,[238.563,908.348],[273.81,908.441],2.118,7.761)
  })
  add(1341876198,0,()=>{
    line(shop,[356.672,728.303],[356.886,857.343],2.26,7.96)
    line(shop,[356.886,857.343],[357.492,907.731],2.22,7.96)
    line(shop,[357.492,907.731],[278.057,908.396],2.205,7.757)
  })
  add(43525069,pi,g=>wicket(g,true))
  add(639161596,turn,g=>wall(g,4.596,3.043,7.931))
  add(639161597,turn-.007,g=>wall(g,56.241,3.146,7.959))
  add(40591223,turn-.006,g=>service(g,17.284,9.057,5,[1,3],5.414))
  // Ranks outside the north-east wall. Preserve the open strips between
  // paired sheds and the break opposite the theatre service yard.
  for(const id of [40606324,40606325,40606326,40606327,40606328,40606329,40606330,40606331,
    40606332,40606333,40606335,43525067,43525068]){
    const upper=id===43525067||id<40606335&&id%2===0
    add(id,(upper?pi:0)-.008,g=>service(g,10.284,7.251,3,[1],4.987))
  }
  const normal=[
    [42681397,7.517,3.095,0,4.18],[42681411,11.734,6.647,pi,5.036],
    [42681412,9.733,5.552,turn,4.835],[42681422,9.993,5.437,-turn,4.828],
    [42681416,6.811,3.118,turn,4.113],[42681417,6.876,4.422,-turn,4.319],
    [1341826232,6.912,3.886,turn,4.178],[1341826233,5.338,4.542,0,4.186],
    [1341826221,7.189,5.133,0,4.487],[1341826222,5.773,4.774,turn,4.581],
    [650027702,6.173,2.926,0,3.975]
  ]
  for(const [id,w,d,angle,h] of normal)add(id,angle-.006,g=>service(g,w,d,3,[1],h,id!==42681397))
  // Gently staggered covered passages. The rows follow the actual path
  // of the connecting walk rather than filling either concave outline.
  const run=(x,n,u,v,w)=>{
    const d=Math.hypot(x-u,n-v)
    const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    g.block('slab',0,0,.102,d,w-.23,.176,pale,B,1.263)
    const count=Math.ceil(d/3.447)
    for(const k of signs){
      const a=k*(w/2-.421)
      for(let j=0;j<=count;j++){
        const x=(j/count-.5)*(d-.42)
        g.drum('base',x,a,.277,.156,.148,.157,pale,B,8)
        g.drum('column',x,a,.434,.109,.106,2.787,0xc58b78,B,8)
      }
      g.block('tie',0,a,3.097,d,.309,.368,pale,B,d/count)
    }
    pitchRoof(g,d+.057,w,3.544,4.449,true)
  }
  add(1341826242,0,()=>{
    run(275.498,835.674,275.498,854.347,2.597)
    run(276.325,854.423,280.261,854.423,2.534)
  })
  add(1341826223,0,()=>{
    run(278.933,864.595,278.933,869.258,2.871)
    run(278.933,869.258,282.927,869.258,2.763)
    run(282.927,869.258,282.973,879.951,2.735)
    run(282.973,879.951,279.162,879.951,2.719)
    run(279.162,879.951,279.162,883.689,2.72)
    run(279.162,883.689,273.823,883.689,2.644)
  })
  shop.block('court',365.693,819.333,.079,13.279,188.056,.036,0xb1a599,G,.578)
  shop.block('court',276.487,894.697,.071,9.307,27.227,.042,0xb5ae9d,G,.568)
}

export function buildNingWings(shop,ways){
  const ids=[]
  const add=(id,angle,fn)=>{
    const a=ways.get(id)
    if(!a)return
    ids.push(id)
    fn(frame(shop,a.x,a.n,angle))
  }
  perimeter(shop,ways,ids)
  upperWings(shop,add)
  for(const id of [43525074,43525075])add(id,turn-.006,g=>wicket(g,false))
  add(43525073,-turn-.003,g=>wicket(g,true))
  // The three N–S pairs behind each of the two grove walls.
  for(const [id,d,s] of [[40591189,8.069,-1],[40591190,6.978,1],[40591191,6.974,1],
    [40591192,8.069,-1],[40591193,6.977,1],[40591194,8.069,-1],
    [40591195,6.991,1],[40591197,7.156,-1],[40591198,6.981,1],
    [40591199,7.027,-1],[40591200,6.983,1],[40591201,8.066,-1]])
    add(id,s*turn-.01057,g=>service(g,17.728,d,5,[1,3],d>8?5.62:5.339))
  // Plain grey service rooms between the wall and the eastern road.
  for(const [id,w,d,s] of [
    [40591204,11.47,6.755,1],[40591205,12.12,9.047,1],[40591207,12.12,7.873,-1],
    [40591208,12.12,9.047,1],[40591209,12.12,7.873,-1],[40591211,12.12,9.047,1],
    [40591212,12.12,7.873,-1],[40591213,12.12,9.047,1],[40591214,12.12,7.873,-1],
    [40591215,12.12,9.047,1],[40591217,12.12,7.873,-1],[40591218,12.12,9.047,1],
    [40591219,12.12,9.047,1],[40591220,12.12,9.047,1],[40591221,10.31,6.546,-1]
  ])add(id,(s<0?pi:0)-(id===40591204?.001:.0213),g=>service(g,w,d,3,[1],5.592))
  // Four small U-shaped courts flanking the two main halls. The short
  // cross-wing on the west is narrower than its eastern counterpart.
  for(const [id,w,d,facing] of [
    [40592577,13.085,10.78,0],[40592578,13.32,5.096,pi],[40592579,12.688,9.613,pi],
    [40592580,12.704,5.272,0],[40592582,12.714,9.581,pi],[40592583,12.703,5.318,0],
    [40592741,12.055,5.985,pi],[40592742,12.046,9.806,0],[40592743,11.721,9.831,pi],
    [40592744,11.761,5.217,0],[42681396,9.249,4.671,pi],[649220456,10.427,6.368,0]
  ])add(id,facing-.006,g=>service(g,w,d,3,[1],4.247+d*.249,true,true))
  for(const [id,w,d,s] of [[42681356,7.333,4.188,1],[42681377,7.648,4.671,-1],
    [42681381,7.297,4.531,-1],[42681385,8.407,4.481,1],[42681388,7.046,4.583,1]])
    add(id,s*turn-.012,g=>service(g,w,d,3,[1],4.732,true))
  for(const [id,k] of [[42681382,-1],[42681398,1]])add(id,-.006,g=>{
    service(frame(g,.01,k*2.568,k>0?0:pi),8.868,3.536,3,[1],4.181,true)
    service(frame(g,-2.963,-k*1.754,turn),5.053,3.113,2,[0],4.195,true)
  })
  add(42681401,turn,g=>service(g,5.412,3.361,2,[0],4.183))
  return ids
}
