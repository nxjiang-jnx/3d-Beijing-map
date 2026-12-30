import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// The narrow compound south of Yangxin Hall, distinct from the larger
// grounds of the imperial tea service to the east of the central axis.
// https://www.chinanews.com/zhuanzhu/2000-11-13/337.html
// https://zh.wikipedia.org/wiki/南库 and https://zh.wikipedia.org/wiki/御茶膳房
// Adjacent courtyard and retaining wall, Daniel Case:
// https://commons.wikimedia.org/wiki/File:Food_Court_at_the_Forbidden_City.jpg
// https://www.dpm.org.cn/explore/building/236442.html (Yangxin Gate).
// © OpenStreetMap contributors, ODbL. The two seasons of Beijing-3 imagery
// confirm the uninterrupted long roof, paired southern roofs, centre gap
// and two east-west walls. Both room types have a 2 m gable rise in OSM.
// The secluded elevations are inferred, including doors, bay counts,
// lintels, eave heights, paving, and the kitchen's north-facing screens.

const B='building',R='roof',W='wall',red=0x913328,wood=0x53281d
const stone=0xdcd6c6,grey=0xbab1a4,bronze=0x806339

// Straight gables on the long service ranges. Real raised tile runs
// continue into the round caps at the eave. No imperial ridge guardians.
function tiles({block,quad,grid,face,band},w,d,h,rise,wall=false){
  const half=w/2,count=Math.round(w/(wall?.286:.307))
  const step=w/count,rows=wall?3:7
  for(const k of signs){
    const pt=(x,t,z=0)=>[x,k*d/2*(1-t),h+rise*t*(.712+.288*t)+z]
    const row=t=>Array.from({length:2*count+1},(_,i)=>{
      const x=i*step/2-half
      return [pt(x,t,i%2?.054:0),i/16,d*t/3.25]
    })
    grid('glaze',Array.from({length:rows+1},(_,i)=>row(i/rows)),wall?0xe4c198:0xf1d7b4,R)
    band('rafterEnd',pt(-half,0,-.163),pt(half,0,-.163),.17,0xefc49e,R,count)
    if(!wall){
      quad('rafter',[pt(-half,0,-.164),pt(half,0,-.164),pt(half,.22,-.264),pt(-half,.22,-.264)],0xc29572,R,count)
      for(let i=0;i<count;i++){
        const x=(i+.5)*step-half
        const p=t=>[x+.087*Math.cos(t),k*(d*.5+.034),h+.085*Math.sin(t)-.032]
        const uv=t=>[.5+.495*Math.cos(t),.5+.495*Math.sin(t)]
        const centre=[x,k*(d*.5+.034),h-.032]
        for(let j=0;j<6;j++){
          const a=Math.PI*j/3,b=Math.PI*(j+1)/3
          face('endTile',[centre,p(a),p(b)],0xdab996,R,[[.5,.5],uv(a),uv(b)])
        }
      }
    }
    for(const s of signs){
      const x=half*s
      for(let j=0;j<rows;j++){
        const l=j/rows,r=(j+1)/rows
        quad('base',[[x,k*d*.5*(1-l),h-.171],[x,k*d*.5*(1-r),h-.171],pt(x,r),pt(x,l)],
          wall?0xb3a190:0x988d82,R)
        band('plain',pt(x,l,-.056),pt(x,r,-.056),.194,0xb57431,R)
        quad('plain',[pt(x,l,.138),pt(x,r,.138),pt(x-.16*s,r,.138),pt(x-.16*s,l,.138)],0xe3a44f,R)
      }
    }
  }
  block('ridge',0,0,h+rise-.102,w+.087,wall?.22:.351,wall?.23:.393,0xeaccac,R,2.61)
  if(!wall){
    block('plain',0,0,h+rise+.271,w+.179,.409,.077,0xda9e51,R)
    for(const k of signs)block('ridge',k*(half-.043),0,h+rise,.244,.43,.454,0xf4dfbd,R)
  }
}

function step({block},x,v,w,z,count){
  for(let i=0;i<count;i++){
    const h=z-(z-.116)*i/count
    block('base',x,v-.174-.348*i,.099,w,.352,h-.099,grey,B,1.38)
    block('slab',x,v-.323-.348*i,h-.043,w,.068,.044,stone,B,1.48)
  }
}

// Plain four-light frames in a brick sill wall, with a separate row of
// shallow transoms above the windows and planked service doors.
function kitchenBay({block,band},l,r,n,z,y,door){
  const panel=(m,a,b,h,t,v,c)=>band(m,[a,n-v,h],[b,n-v,h],t-h,c,B)
  const sill=door?z+.058:z+.873
  if(!door){
    block('base',(l+r)/2,n+.023,z,r-l,.19,.862,0xa5a196,B,1.69)
    block('plain',(l+r)/2,n-.051,sill-.097,r-l,.241,.118,red,B)
  }
  panel('plain',l,r,sill,y,.021,wood)
  for(let j=0;j<4;j++){
    const a=l+j*(r-l)/4,b=a+(r-l)/4
    const low=sill+(door?.916:.154)
    panel('door',a,b,sill,y-.446,.049,0xc69682)
    panel('lattice',a+.061,b-.061,low,y-.547,.074,0xe4cdb3)
    panel('lattice',a+.052,b-.052,y-.398,y-.076,.066,0xdbbea9)
    panel('plain',a-.027,a+.034,sill,y,.089,red)
    panel('plain',a,b,low-.049,low,.095,red)
    if(door&&j>0&&j<3){
      const x=j===1?b-.081:a+.081
      block('plain',x,n-.146,z+.891,.065,.103,.166,bronze,B)
    }
  }
}

function storeBay({block,band},l,r,n,z,y,door){
  const x=(l+r)/2
  if(!door){
    // High, narrow, barred ventilation openings in solid storage bays.
    const w=(r-l)*.45
    block('base',x,n-.052,y-1.146,w+.226,.183,.927,0xb4a89a,B)
    band('plain',[x-w/2,n-.151,y-1.047],[x+w/2,n-.151,y-1.047],.715,0x302c26,B)
    for(let i=-3;i<=3;i++)block('plain',x+i*w/8,n-.166,y-1.037,.042,.052,.704,wood,B)
    block('plain',x,n-.151,y-.732,w,.086,.047,wood,B)
    return
  }
  const w=(r-l)*.755
  block('column',x,n-.074,z,w+.323,.244,y-z,0xc49883,B)
  for(const k of signs){
    block('door',x+k*w*.25,n-.211,z+.074,w*.492,.15,y-z-.462,0xb08472,B)
    for(const t of [.44,1.32,2.28])block('plain',x+k*w*.25,n-.309,z+t,w*.463,.066,.088,wood,B)
    block('plain',x+k*.105,n-.343,z+1.17,.092,.112,.202,bronze,B)
  }
  block('tieLower',x,n-.207,y-.388,w+.221,.28,.35,0xd2ae88,B)
}

function range(shop,w,d,kitchen,rise){
  const {block,drum}=shop,bays=kitchen?21:9,width=w-.48,pitch=width/bays
  const z=kitchen?.591:.476,depth=d-(kitchen?1.57:1.65)
  const h=kitchen?4.36:4.78,y=h-.866,front=-depth/2
  const setback=kitchen?.337:.076
  block('base',0,0,.086,w-.162,depth+.792,z-.227,0xc4b8aa,B,2.19)
  block('slab',0,0,z-.141,w-.063,depth+.89,.141,stone,B,1.12)
  block('plaster',0,setback/2,z,width,depth-setback,y-z+.001,0xd5ac9f,W)
  block('plain',0,0,y,width+.071,depth+.159,h-y-.16,wood,B)
  block('base',0,-front-.063,z,width,.221,.732,0xb8afa6,B,2.41)
  for(const k of signs){
    block('base',k*(w/2-.109),0,z,.22,depth+.44,h-z-.161,0x9d9791,W,2.45)
    block('slab',k*(w/2-.086),0,z,.268,depth+.524,.581,grey,B,1.82)
    block('tieLower',0,k*(depth*.5+.114),y,width,.32,.41,0xc8b7a7,B,pitch)
    block('plain',0,k*(depth*.5+.138),y+.41,width,.389,.092,0x674031,B)
    block('tie',0,k*(depth*.5+.186),y+.502,width,.49,.214,0xc2b8ad,B,pitch)
  }
  for(let i=0;i<=bays;i++){
    const a=-width/2+i*pitch
    if(kitchen){
      drum('base',a,front,z,.194,.183,.138,stone,B,9)
      drum('column',a,front,z+.138,.128,.119,y-z-.084,0xcf947e,B,10)
      block('plain',a,front-.197,y+.424,.224,.703,.197,0x305448,B)
    }
    if(i===bays)continue
    const l=a+.133,r=a+pitch-.133
    const door=kitchen?i%4===2:i%3===1
    if(kitchen)kitchenBay(shop,l,r,front+setback,z,y,door)
    else storeBay(shop,l,r,front+setback,z,y,door)
    if(door)step(shop,(l+r)/2,front-.447,pitch*.794,z,kitchen?3:2)
  }
  tiles(shop,w,d,h,rise)
}

// Follow the two masonry centrelines, avoiding the separate glazed screen
// outside Yangxin Gate. OSM wall heights include the one metre tiled cap.
function wall(shop,width,d,height){
  const {block}=shop,top=height-1
  block('base',0,0,.089,width,d+.042,.749,0xc3bdb4,W,2.44)
  block('plaster',0,0,.838,width,d,top-.876,0xdcae9f,W)
  block('plain',0,0,top-.267,width,d+.166,.174,0x30534b,W)
  block('plain',0,0,top-.105,width,d+.24,.093,0xb28345,W)
  tiles(shop,width,d+.39,top,.846,true)
}

export function buildKitchens(shop,ways){
  const ids=[]
  const add=(id,angle,fn)=>{
    const q=ways.get(id)
    if(!q)return
    fn(frame(shop,q.x,q.n,angle),q.t)
    ids.push(id)
  }
  add(40606451,Math.PI-.00738,(g,t)=>range(g,75.515,8.08,true,+t['roof:height']||2))
  add(40606449,Math.PI-.00492,(g,t)=>range(g,32.62,10.65,false,+t['roof:height']||2))
  add(40606450,Math.PI-.01665,(g,t)=>range(g,33.32,10.9,false,+t['roof:height']||2))
  add(688124114,-.01096,(g,t)=>wall(g,77.27,1.144,+t.height||7))
  add(688124115,-.00969,(g,t)=>wall(g,77.34,1.731,+t.height||8))
  return ids
}
