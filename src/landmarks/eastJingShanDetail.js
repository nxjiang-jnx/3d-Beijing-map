import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'
import {hutongRange,streetBuilding,brickScreen,dwelling,masonry} from './eastStreetWorkshop.js'

// Dimensions are metres in the palace coordinate frame. Wall profiles,
// grille patterns and signs use nearby street photos listed in each block.
// The position of an individual storefront or a meter box is approximate.
const B='building',R='roof',G='ground',W='wall'
export function northCourt(shop,rows,secondary,walls,pads,beds){
  for(const r of rows)hutongRange(shop,r)
  for(const [j,r] of secondary.entries())hutongRange(shop,[j,...r])
  for(const wall of walls)brickScreen(shop,...wall)
  for(const [j,[x,n,w,d]] of pads.entries())shop.block(j%3===0?'slab':'court',
    x,n,.074+.0002*j,w,d,0,[0xa8a293,0xb9b4ac,0xb4b1a7][j%3],G,1.431)
  for(const [x,n,w,d] of beds){
    shop.block('base',x,n,.086,w,d,.131,0xa8a193,G,1.372)
    shop.block('grass',x,n,.217,w-.246,d-.246,.053,0x62823d,G,1.786)
  }
}

export function northBlock(shop,[i,x,n,w,d,a,levels,e,rise,count],wall,roof,flats=false){
  const f=streetBuilding(shop,x,n,w,d,a,levels,e,rise,count,wall,roof)
  if(levels>=3&&w>15.218){
    if(flats){
      const cols=Array.from({length:count},(_,j)=>j)
      dwelling(f,w,d,e,levels,count,cols.filter(j=>j%3===0),cols.filter(j=>j%3===1),
        cols.filter(j=>j%3===1).map(j=>[j,j%2?[1,2]:[1]]),0x968f82)
    }else for(const k of signs)for(let j=1;j<count;j++){
      const u=(j/count-.5)*(w-.997)
      f.block('plain',u,k*(d/2-.312),.561,.206,.322,e-.962,0xdbd3c2,B)
      if(j%3===1)for(let t=0;t<levels;t++){
        const z=.782+(e-.69)*t/levels
        f.block('plain',u+.756,k*(d/2-.097),z,.861,.497,.584,0xd3ccbb,B)
        f.block('plain',u+.774,k*(d/2+.161),z+.05,.581,.055,.463,0x727369,B)
      }
    }
  }
  if(!rise&&w>18.63&&d>6.841){
    const u=w*((i%5)-2)*.123
    f.block('plain',u,0,e+.041,w*.223,3.611,.386,0x9e978d,R)
    f.block('plain',u,0,e+.427,w*.22,3.477,.201,0xc3bcb0,R)
    for(let j=-1;j<=1;j++)f.drum('plain',u+j*w*.068,0,e+.628,.643,.613,.118,0x777774,R,10)
    f.block('plain',0,d*.333,e+.041,w*.798,.238,.113,0x878379,R)
  }
  return f
}

function lantern(f,u,v,z){
  f.block('plain',u,v,z+.44,.046,.046,.224,0x3c332d,B)
  f.drum('plain',u,v,z+.305,.226,.112,.151,0xb73625,B,12)
  f.drum('plain',u,v,z+.136,.227,.226,.175,0xcf3522,B,12)
  f.drum('plain',u,v,z,.106,.224,.14,0xc02a18,B,12)
  f.drum('plain',u,v,z-.039,.111,.111,.044,0xd39f40,B,10)
  f.block('plain',u,v,z-.263,.043,.043,.231,0xc0893c,B)
}

// A front on a west-facing gable uses a separate local frame. On the long
// eaves the anchor lies slightly in front of the recessed timber frame.
export function streetFront(shop,x,n,yaw,w,kind,label=''){
  const f=frame(shop,x,n,yaw),half=w/2,shopfront=kind<3
  const wood=[0x683e29,0x762920,0x4a3929,0x823129,0x663832][kind]
  const plaster=[0xd9d2bf,0xafaca2,0xe1ded1,0x93918b,0xd8d8d3][kind]
  masonry(f,0,.052,.112,w,.363,3.008,plaster)
  f.block('base',0,-.125,.103,w+.032,.112,.486,0x656866,W,1.269)
  const bays=shopfront?Math.max(2,Math.round(w/2.493)):3
  const pitch=(w-.481)/bays,entrance=kind===0?0:Math.floor(bays/2)
  for(let j=0;j<bays;j++){
    const u=(j+.5-bays/2)*pitch,door=j===entrance,r=(pitch-.091)/2
    if(door){
      f.block('slab',u,-.484,.074,r*2+.325,.992,.148,0xaaa698,B,1.063)
      f.block('slab',u,-.324,.222,r*2+.229,.694,.143,0xaea99a,B,1.164)
    }
    const z=door?.365:.824
    f.block('plain',u,-.217,z,2*r,.142,2.469-z,door?wood:0x506163,B)
    if(door&&!shopfront){
      for(const k of signs){
        f.block('door',u+k*r*.49,-.302,z+.039,r-.09,.096,1.952,wood,B,.934)
        f.drum('plain',u+k*.103,-.392,1.175,.049,.049,.112,0xc09350,B,8)
        f.block('plain',u+k*(r+.069),-.357,.611,.086,.045,1.57,0xbb3524,B)
      }
    }else{
      f.block('houGlass',u,-.299,door?.84:z+.067,2*r-.101,.088,1.548,0xbfc6bd,B,1.646)
      const bars=kind===0||kind===4?6:4
      const trim=kind===4?0x396454:wood
      for(let i=0;i<=bars;i++){
        f.block('plain',u+(2*i/bars-1)*r,-.359,z,i%2?.038:.067,.082,2.421-z,trim,B)
      }
      for(const a of [1.945,2.182,2.421])f.block('plain',u,-.36,a,2*r,.092,.051,trim,B)
      f.block('plain',u,-.371,z-.032,2*r+.116,.178,.09,wood,B)
    }
  }
  for(const k of signs)f.block('base',k*(half-.093),-.111,.175,.238,.453,2.835,plaster,W,1.061)
  f.block('eastTimber',0,-.291,2.442,w-.245,.243,.509,wood,B,1.683)
  f.block('plain',0,-.315,2.898,w+.16,.911,.163,0x444641,R)
  if(label)glyph(f,0,-.437,2.699,Math.min(w-.54,label.length*.482),.382,label,0xeddbb7)
  if(kind===0||kind===3){
    for(const k of signs)lantern(f,k*(half-.47),-.648,2.236)
  }else if(kind===1){
    const a=(w-.245)/2
    f.quad('eastAwning',[[-a,-1.641,2.445],[a,-1.641,2.445],[a,-.481,2.802],[-a,-.481,2.802]],0xa64637,B,w/2.422,1)
    f.block('eastAwning',0,-1.607,2.168,w-.245,.082,.292,0x983d30,B,2.422)
    for(const k of signs)f.band('plain',[k*a,-1.613,2.354],[k*a,-.483,2.712],.091,0x66564a,B)
    for(const k of signs)f.block('plain',k*(half-.259),-1.502,.211,.061,.064,2.171,0x544d43,B)
  }else if(kind===2){
    f.block('plain',0,-.691,.086,w*.625,.656,.724,0x785b38,B)
    for(let i=-2;i<=2;i++){
      f.block('plain',i*w*.114,-.696,.81,w*.102,.519,.126,i%2?0x9c7936:0x738045,B)
      f.block('plain',i*w*.114,-1.009,.786,w*.103,.082,.137,0xb68e59,B)
    }
  }else if(kind===4){
    f.block('plain',half-.672,-.342,2.11,.74,.137,.414,0xd5cdbd,B)
    f.block('plain',half-.714,-.424,2.156,.482,.053,.317,0x777a75,B)
  }
}

export function bike(shop,x,n,yaw,col){
  const f=frame(shop,x,n,yaw)
  for(const k of signs){
    const wheel=t=>[.514*k+.316*Math.sin(t),0,.417+.316*Math.cos(t)]
    for(let j=0;j<14;j++){
      const p=wheel(j*Math.PI/7)
      f.band('plain',p,wheel((j+1)*Math.PI/7),.036,0x363531,B)
      if(j%2)f.band('plain',p,[k*.514,0,.417],.013,0x979488,B)
    }
  }
  const a=[-.514,0,.417],b=[-.159,0,.794],c=[.017,0,.35],d=[.367,0,.826]
  for(const [p,q] of [[a,b],[b,c],[a,c],[c,d],[b,d],[d,[.514,0,.417]],[d,[.318,0,1.037]]])
    f.band('plain',p,q,.045,col,B)
  f.block('plain',-.159,0,.813,.238,.135,.066,0x3b342d,B)
  f.block('plain',.313,0,1.031,.048,.439,.045,0x3e3e3d,B)
  f.block('plain',.536,0,.836,.271,.321,.173,0x5a5752,B)
}

export function laneGate(shop,x,n,yaw,caption=''){
  const f=frame(shop,x,n,yaw)
  masonry(f,0,0,.079,3.697,1.158,3.063,0xb0ada8)
  f.block('slab',0,-.927,.074,2.638,1.044,.216,0xb1aca5,B,1.169)
  for(const k of signs){
    f.block('eastTimber',k*.566,-.63,.29,1.098,.173,2.326,0x9e3729,B)
    f.block('plain',k*1.234,-.697,.234,.192,.253,2.695,0x652922,B)
    f.block('plain',k*1.234,-.837,.649,.121,.046,1.804,0xc53721,B)
    f.drum('plain',k*.155,-.788,1.318,.065,.067,.151,0xbf9044,B,10)
    lantern(f,k*1.499,-.943,2.274)
  }
  f.block('plain',0,-.675,2.626,2.655,.287,.352,0x542e1e,B)
  if(caption)glyph(f,0,-.842,2.795,2.185,.286,caption,0xf2e3b9)
  pitchRoof(f,4.116,2.393,3.182,3.846)
}
