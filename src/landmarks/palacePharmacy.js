import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// The five parallel roofs east of 南三所. OSM contributors (ODbL) give
// the two place labels and plans, not the present use of these rooms.
// Beijing-3 1_0_-1, Jun and Dec 2025: separate grey ridges, some pale
// weathering of the central roofs, a narrow east walk and open courts.
// The images show displacement to the north. Use the surveyed plan for
// the plinths. Compare the adjoining courtyard's painted joinery only:
// https://www.dpm.org.cn/explore/building/236452.html
// https://img.dpm.org.cn/Uploads/Picture/dc/7996.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/7997.jpg
// Bay subdivision, door positions, finish, trees and heights are inferred.
// No plaque or identity has been inferred for either southern range.
const B='building',W='wall',R='roof',G='ground'
const red=0x892b21,umber=0x5e3027,stone=0xd9d0c0,grey=0x96918a

// Barrel crests, concave slopes and hard gables. The crest rows are
// continuous, so the ridge casts a shadow even in a grazing view.
export function courtRoof(g,w,d,h,rise,shade,edge,cap=.29){
  const {block,grid,band,quad,face}=g
  const a=w/2,b=d/2,count=Math.round(w/.288),steps=6
  const curve=t=>rise*t*(.64+.36*t)
  const capH=t=>cap*(.6+.63*t**5+.48*(1-t)**6)
  for(const s of signs){
    const at=(x,t,z=0)=>[x,s*b*(1-t),h+curve(t)+z]
    const rows=[]
    for(let i=0;i<=steps;i++){
      const t=i/steps,row=[],v=Math.hypot(curve(t),t*b)/1.34
      for(let j=0;j<=count*4;j++){
        const x=w*(j/(count*4)-.5)
        row.push([at(x,t,[.008,.021,.084,.021][j%4]),j/32,v])
      }
      rows.push(row)
    }
    grid('clay',rows,shade,R)
    band('plain',at(-a,0,-.14),at(a,0,-.14),.15,edge,R)
    quad('rafter',[at(-a,0,-.142),at(a,0,-.142),at(a,1,-rise-.142),
      at(-a,1,-rise-.142)],0x957b67,R,w/.318,b/1.01)
    for(const side of signs){
      const x=side*a
      for(let i=0;i<steps;i++){
        const p=i/steps,q=(i+1)/steps
        const low=t=>[x,s*b*(1-t),h-.158],top=t=>at(x,t,capH(t))
        quad('base',[low(p),low(q),at(x,q),at(x,p)],grey,W,b/steps/1.62,1)
        quad('plain',[at(x,p),at(x,q),top(q),top(p)],edge,R)
        quad('plain',[top(p),top(q),at(x-side*.21,q,capH(q)),at(x-side*.21,p,capH(p))],edge,R)
        quad('plain',[at(x-side*.21,p),at(x-side*.21,q),at(x-side*.21,q,capH(q)),
          at(x-side*.21,p,capH(p))],edge,R)
      }
      const nose=at(x,0,.027)
      face('plain',[at(x,0,-.14),at(x-side*.21,0,-.14),at(x-side*.21,0,capH(0)),
        [nose[0],nose[1],h+capH(0)]],edge,R)
    }
    block('plain',0,s*(b-.25),h-.311,w-.26,.138,.17,umber,B)
    block('plain',s*(a-.167),0,h+rise+cap+.014,.32,.366,.215,edge,R)
    block('plain',s*(a-.048),0,h+rise+cap+.222,.143,.24,.213,edge,R)
  }
  block('plain',0,0,h+rise-.024,w+.058,.433,cap+.074,edge,R)
  block('plain',0,0,h+rise+cap+.05,w-.122,.223,.077,shade,R)
}

// The side panels sit on a continuous brick sill. The central door pair
// runs down to the threshold. Papered shutters and lattice stand forward
// of the door plane, and the porch is recessed from the line of posts.
function front(g,x,y,width,z,head,door,main,finish){
  const {block,band}=g,base=z+(door?.026:.69),leaves=door||main?4:3,step=width/leaves
  const transom=head-(main?.598:.428),mid=z+(main?1.71:1.174)
  const rail=(u,b,w,h,col=finish)=>block('plain',u,y-.087,b,w,.127,h,col,B)
  if(!door){
    block('base',x,y,z,width,.206,.623,grey,W,1.62)
    block('plain',x,y-.018,z+.623,width+.05,.291,.087,stone,B)
  }else{
    block('plain',x,y-.007,z,width,.211,.128,umber,B)
  }
  const panel=(mat,u,b,w,h,t,c,n=1)=>band(mat,[u-w/2,y-t,b],[u+w/2,y-t,b],h,c,B,n)
  panel('door',x,base,width,head-base,.042,0xbb8c78,2)
  for(let j=0;j<leaves;j++){
    const u=x-width/2+step*(j+.5),lo=base+.124
    if(door||main){
      panel('plain',u,lo,step-.138,mid-lo-.085,.102,door?finish:0xd8c5a5)
      if(door){
        panel('plain',u,lo+.055,step-.262,mid-lo-.203,.109,0x773329)
        const h=mid-lo-.213
        for(const s of signs){
          block('plain',u+s*(step/2-.133),y-.137,lo+.057,.043,.061,h,0x923f2d,B)
          block('plain',u,y-.139,lo+.057+(s>0?h:0),step-.225,.063,.047,0x903a29,B)
        }
      }
    }
    const b=door||main?mid:base+.099
    panel('lattice',u,b,step-.096,transom-b-.087,.106,main?0xd3bda5:0xbbb5a9)
    panel('lattice',u,transom+.025,step-.104,head-transom-.106,.113,0xc6b8a1)
    rail(u-step/2,base,.069,head-base)
    if(main||door)rail(u,mid-.079,step,.081)
    if(door&&(j===1||j===2)){
      const dx=x+(j===1?-.134:.134),v=z+(main?1.081:.918)
      block('plain',dx,y-.173,v,.096,.049,.177,0x966b3a,B)
      block('plain',dx,y-.208,v+.046,.043,.055,.063,0xd2ac5c,B)
    }
  }
  rail(x+width/2,base,.069,head-base)
  rail(x,transom-.081,width,.105)
  rail(x,head-.052,width+.053,.082,umber)
}

function rooms(g,r){
  const {block,drum}=g
  const {w,d,eave,rise,bays,doors,pier,deep,shade,edge,base}=r
  const main=deep>.9,colour=main?red:0x71372c,span=(w-.77)/bays
  const post=d/2-pier,inside=post-deep,back=d/2-.534,head=eave-(main?.865:.615)
  block('base',0,0,.036,w+.09,d-.154,base-.155,grey,B,2.047)
  block('path',0,0,base-.119,w+.249,d+.051,.119,stone,B,1.043)
  block('base',0,(back-inside)/2,base,w-.21,back+inside,eave-base-.158,
    main?0xbcb4aa:0xa39f97,W,1.91)
  for(const s of signs){
    block('base',s*(w/2-.204),0,base,.393,d-1.068,eave-base-.149,0xa49e97,W,1.857)
    block('plain',s*(w/2-.132),0,base+.504,.324,d-1.015,.09,0x847d74,W)
    block('plain',s*(w/2-.104),0,eave-.54,.252,d-.715,.107,edge,W)
  }
  block('base',0,back+.028,base,w-.24,.098,.49,0x857e76,W,2.11)
  block('plain',0,back+.014,base+.49,w-.17,.166,.087,stone,W)
  block('plain',0,back+.101,eave-.419,w-.23,.26,.207,umber,B)
  for(let i=0;i<=bays;i++){
    const x=span*(i-bays/2)
    drum('base',x,-post,base,.216,.21,.134,stone,B,12)
    drum('base',x,-post,base+.134,.204,.154,.078,grey,B,12)
    drum('column',x,-post,base+.212,main?.151:.121,main?.133:.115,
      head-base-.16,main?0xf2ad94:0xb59981,B,12)
    block('plain',x,-post,head-.089,.394,.39,.16,colour,B)
    block('plain',x,-post+deep/2,head+.044,.194,deep+.233,.318,umber,B)
    block('base',x,back+.047,base+.575,.267,.173,eave-base-1.021,0x99938b,W)
    if(i===bays)continue
    const u=x+span/2,door=doors.includes(i)
    front(g,u,-inside,span-.146,base,head,door,main,colour)
    if(door){
      const length=span-.403,count=main?4:2
      for(let j=0;j<count;j++)
        block('slab',u,-d/2-.187-.335*j,.096,length,.339,(base-.096)*(1-j/count),stone,B,1.27)
      for(const k of signs)block('base',u+k*(length/2+.081),-d/2-.233,.092,.178,.427,
        base-.024,grey,B)
    }
  }
  block('plain',0,-post,head,w-.452,.311,eave-head-.153,umber,B)
  block('tie',0,-post-.117,head+.077,w-.49,.122,main?.378:.231,main?0xb6b5a2:0x908e76,B,span)
  block('plain',0,-inside-.048,head,w-.361,.154,eave-head-.177,colour,B)
  if(main){
    block('tieLower',0,-post-.111,head+.473,w-.49,.173,.183,0xaca187,B,span)
    const n=Math.round((w-.607)/.329)
    for(let j=0;j<n;j++)block('plain',(j+.5-n/2)*(w-.607)/n,-d/2+.387,
      eave-.269,.126,.586,.119,0x78503a,R)
  }
  courtRoof(g,w,d,eave,rise,shade,edge,main?.326:.223)
}

// Different spacings reflect the relative eaves in each enclosure.
const rows=[
  {id:40544908,w:21.28,d:9.08,a:-.021,eave:4.26,rise:2.083,bays:5,
    doors:[2],deep:.853,pier:.879,base:.521,shade:0x696f68,edge:0x4b514d},
  {id:40544907,w:23.03,d:10.19,a:-.021,eave:5.014,rise:2.59,bays:5,
    doors:[1,3],deep:1.234,pier:1.011,base:.765,shade:0x878078,edge:0x5f5c58},
  {id:40544906,w:22.693,d:10.636,a:-.009,eave:5.316,rise:2.787,bays:5,
    doors:[2],deep:1.398,pier:.992,base:.872,shade:0x7c7972,edge:0x50534d},
  {id:40544879,w:21.315,d:7.706,a:-.022,eave:3.828,rise:1.662,bays:5,
    doors:[1,3],deep:.494,pier:.772,base:.456,shade:0x797773,edge:0x545553},
  {id:40544878,w:22.113,d:8.099,a:Math.PI-.023,eave:3.791,rise:1.786,bays:6,
    doors:[1,4],deep:.511,pier:.728,base:.423,shade:0x646864,edge:0x51514c}
]
export const pharmacyTrees=[
  [364.8,481.4,7.1,3.31],[364.47,467.29,8.76,3.35],[355.13,459.52,6.3,2.57],
  [343.14,458.42,6.97,2.31],[367.22,454.47,7.55,3.45],[363.97,439.55,8.63,3.77],
  [342.83,436.73,7.51,2.87],[364.79,428.38,7.07,3.11],[362.29,414.17,7.697,3.31],
  [343.47,413.82,6.57,2.779],[364.873,403.52,7.662,3.425],[343.25,397.52,4.96,1.641]
]
export function buildPharmacy(shop,ways){
  const ids=[]
  for(const r of rows){
    const q=ways.get(r.id)
    if(!q)continue
    rooms(frame(shop,q.x,q.n,r.a),r)
    ids.push(r.id)
  }
  if(!ids.length)return ids
  // The transverse walls already belong to the three neighbouring courts.
  // Stop the walk short of the east rampart and retain the tree openings.
  const {block}=shop
  block('court',350.16,436.326,.121,25.14,106.93,.014,0xb9afa4,G,1.098)
  block('path',367.974,437.45,.126,3.109,109.331,.018,0xd3cdc2,'road',1.044)
  for(const [n,len] of [[460.133,8.552],[436.941,9.158],[413.429,7.886],[397.262,3.27]]){
    block('path',353.004,n,.142,26.888,2.077,.015,0xd4cfc1,'road',1.06)
    if(len>4)block('path',350.51,n,.158,3.4,len,.012,0xcbc3b6,'road',1.134)
  }
  for(const [x,n,,r] of pharmacyTrees){
    const m=Math.min(r*.768,2.614)
    block('base',x,n,.169,m+.258,m+.258,.111,0x999185,G)
    block('plain',x,n,.28,m,m,.019,0x79694b,G)
  }
  return ids
}
