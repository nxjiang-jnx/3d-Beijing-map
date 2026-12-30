import {frame} from './palaceCining.js'
import {roof} from './palaceXianruo.js'
import {signs} from './palaceSurface.js'

// 右翼门西 · 内务府公署旧址. The modern, three-armed footprint is distinct
// from the historical description of five courts in 清宫述闻, pp. 347–348.
// https://zh.wikipedia.org/wiki/內務府公署
// https://www.openstreetmap.org/way/40542466 © OpenStreetMap contributors
// The two 2025 BJ-3 dates show grey ridges, a long western return, two
// open courts, paired pitches on the south arm and a short roof beyond it.
// Compare the grey tiled duty room at https://img.dpm.org.cn/Uploads/Picture/dc/8007.jpg
// for scale and joinery. It is a different range at Xihua Gate. The bays,
// heights, screened openings, doors, paving and concealed walls are estimates.

const B='building',W='wall',R='roof'
const brick=0x999692,slate=0x565955,red=0x85372b,wood=0x502f28
const stone=0xd6d2c6,ivory=0xe1d7bb,pi=Math.PI

function steps({block,quad},x,n,w,y){
  const count=3,d=.305
  for(let i=0;i<count;i++){
    const h=.1+(y-.1)*(i+1)/count
    block('base',x,n+(i+.5)*d,.084,w,d,h-.084,stone,B,1.63)
    block('plain',x,n+i*d+.014,h-.033,w,.063,.033,ivory,B)
  }
  for(const k of signs){
    const u=x+k*w/2,v=u+k*.16
    quad('slab',[[u,n,.22],[v,n,.22],[v,n+count*d,y+.08],[u,n+count*d,y+.08]],stone,B)
    quad('base',[[v,n,.084],[v,n+count*d,.084],[v,n+count*d,y+.08],[v,n,.22]],brick,B)
  }
}

// Narrow strip of red stiles in front of the masonry sill. The upper
// opening carries a finer grille than the lower, square glazed lights.
function bay({quad,block},x,n,w,z,h,door){
  const l=x-w/2,r=x+w/2
  const panel=(mat,a,b,y,Y,d,col,repeat=1)=>quad(mat,
    [[a,n-d,y],[b,n-d,y],[b,n-d,Y],[a,n-d,Y]],col,B,repeat)
  panel('plain',l,r,z,h,0,wood)
  const sill=door?z+.084:z+.796,bar=h-.43
  if(!door){
    panel('base',l,r,z,sill,.049,brick,2)
    block('plain',x,n-.065,sill-.065,w,.21,.101,0x797672,B)
  }
  const count=door?2:4
  for(let i=0;i<count;i++){
    const a=l+i*w/count,b=l+(i+1)*w/count
    const foot=door?sill+.81:sill+.086
    panel('plain',a,b,sill,bar,.039,red)
    panel('plain',a+.066,b-.066,foot,bar-.065,.056,0x4c5050)
    panel('lattice',a+.047,b-.047,bar+.064,h-.075,.063,0xc7a693)
    if(door){
      panel('plain',a+.084,b-.084,sill+.11,foot-.079,.064,0x6d281c)
      const handle=x+(i?1:-1)*.105
      panel('plain',handle-.026,handle+.026,z+1.04,z+1.205,.096,0xbc9354)
    }
    for(const f of [.33,.67]){
      const u=a+(b-a)*f
      panel('plain',u-.016,u+.016,foot,bar,.077,red)
    }
    for(let j=1;j<4;j++){
      const u=foot+(bar-foot)*j/4
      panel('plain',a,b,u-.019,u+.019,.08,red)
    }
  }
  block('plain',x,n-.076,bar-.048,w,.12,.101,red,B)
}

function range(shop,w,d,bays,doors,h=3.8,rise=1.93){
  const {block,drum,band}=shop
  const z=.553,front=d/2-1.05,wall=front-.79,pitch=(w-1.06)/bays
  block('base',0,0,.08,w-.22,d-.75,.336,0xb6b0a8,B,2.72)
  block('slab',0,0,.416,w-.12,d-.6,.137,stone,B,1.24)
  block('base',0,.395,z,w-.54,front+wall,h-z-.13,0x999893,W,3.08)
  block('plain',0,0,h-.71,w-.48,d-1.89,.46,wood,B)
  block('tie',0,-front,h-.728,w-.44,.276,.304,0xb8b39f,B,pitch)
  block('plain',0,-front,h-.424,w-.36,.39,.122,0x34423e,B)
  for(const k of signs){
    const a=k*(w/2-.266)
    block('base',a,0,z,.49,d-1.57,h-z-.177,brick,W,2.85)
    block('plain',a,0,h-.454,.54,d-1.36,.118,slate,W)
    block('plain',a,0,h-.336,.59,d-1.14,.162,0x757677,W)
    const x=k*(w/2-.012)
    for(let j=1;j<9;j++){
      const y=z+j*.267
      band('plain',[x,-front-.23,y],[x,front+.22,y],.014,0x655f59,W)
    }
  }
  for(let j=0;j<=bays;j++){
    const x=(j-bays/2)*pitch
    drum('base',x,-front,z,.184,.163,.155,stone,B,9)
    drum('column',x,-front,z+.155,.123,.115,h-z-.798,0xb5685b,B,9)
    drum('cuff',x,-front,h-.75,.13,.128,.34,0xd2c4a7,B,9)
    if(j===bays)continue
    const u=x+pitch/2,door=doors.includes(j)
    bay(shop,u,-wall-.018,pitch-.217,z,h-.683,door)
    if(door)steps(shop,u,-d/2-.573,Math.min(2.59,pitch-.25),z)
  }
  roof(shop,0,0,w,d,h,rise,'grey')
  block('plain',0,0,h+rise-.053,w+.048,.305,.204,slate,R)
  block('plain',0,0,h+rise+.146,w+.114,.336,.065,0x767974,R)
}

function compound(shop){
  // Origin at the SW corner of the western leg. Each cross range starts
  // at the corresponding re-entrant OSM vertex. The two gaps stay open.
  const {block}=shop
  block('court',17.58,27.11,.104,35.44,60.7,0,0xbab6ad,'ground',.49)
  range(frame(shop,3.94,28.695,pi/2),57.39,7.88,15,[2,6,11],3.83,1.89)
  range(frame(shop,20.425,53.35,0),26.13,8.06,7,[3],4.09,2.11)
  range(frame(shop,17.055,36.39,0),19.37,8.82,5,[2],3.87,2.07)
  range(frame(shop,19.74,8.22,pi),23.08,7.36,6,[1,4],3.78,1.87)
  range(frame(shop,20.08,.795,0),22.39,7.47,6,[2],3.72,1.82)
  // Short roof seen south of the main double run on both dates.
  range(frame(shop,16.92,-6.96,0),15.91,7.61,4,[1],3.37,1.56)
  for(const [x,n,w,d] of [[20.14,45.14,23.58,2.05],[19.38,22.07,21.61,2.13],
    [30.65,32.88,2.11,31.02],[12.64,20.89,2.01,17.09],[17.16,27.52,2.06,8.79]]){
    block('path',x,n,.12,w,d,0,0xcac4b9,'road',1.12)
  }
  for(const [x,n,w,d] of [[24.08,18.51,9.23,4.55],[23.51,26.62,9.44,4.48],[29.48,41.83,6.78,2.82]]){
    block('slab',x,n,.114,w,d,0,0x808f64,'ground',1.58)
    for(const k of signs)block('plain',x,n+k*d/2,.112,w+.13,.132,.126,brick,B)
  }
  // The leafless winter view reveals a short return beside the eastern
  // edge of the south wing, with the court opening towards Youyi Gate.
  for(const [n,d] of [[15.33,6.77],[26.85,6.93]]){
    block('base',31.28,n,.08,.49,d,2.42,0x9d9991,W,2.48)
    block('plain',31.28,n,2.5,.64,d,.21,slate,W)
  }
}

export const neiwuTrees=[
  [-166.84,337.58,5.12,1.88],[-157.2,336.84,7.87,3.24],
  [-155.31,328.27,7.25,3.13],[-151.87,338.72,6.35,2.15],
  [-148.28,351.03,7.8,3.01],[-154.07,354.6,6.5,2.55],
  [-180.12,368.2,6.52,3.5],[-187.89,368.41,7.71,4.26],
  [-142.95,386.7,10.54,3.48],[-142.16,397.29,8.25,3.42]
]

export function buildNeiwu(shop,ways){
  const ids=[]
  function draw(id,angle,fn){
    const q=ways.get(id)
    if(!q)return
    fn(frame(shop,q.x,q.n,angle))
    ids.push(id)
  }
  draw(40542466,-.009612,site=>compound(frame(site,-16.755,-27.224,0)))
  draw(40543902,-.0123,site=>range(site,51.99,10.28,13,[2,6,10],4.01,2.42))
  draw(40543905,-.006,site=>{
    for(const k of signs)range(frame(site,0,k*3.755,k<0?0:pi),10.51,7.49,3,[1],3.59,1.8)
  })
  draw(40542465,.013,site=>{
    range(frame(site,-2.64,0,0),24.47,7.43,7,[1,5],3.67,1.74)
    range(frame(site,12.34,1.11,0),5.84,5.15,2,[0],3.26,1.24)
  })
  return ids
}
