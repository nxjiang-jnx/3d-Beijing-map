import * as T from 'three'
import {gardenKit} from './parks.js'

// Mingde Complex. Measured rings in a campus-aligned frame, resampled to
// 0.1 m from OSM. Compare https://commons.wikimedia.org/wiki/File:Mingde_Complex.JPG
// with Beijing-3 2025-06 / 2025-12. These show an open south court in place
// of gardens7 -8_-7 faces 302/303 and the paving along the two wings.
const angle=-.0824,c=Math.cos(angle),s=Math.sin(angle)
const geo=([x,z])=>[116.3908+(-7597.1+c*x-s*z)/85500,39.914-(-6282.4+s*x+c*z)/111034]
const west=[[-60.8,9.3],[-79.2,9.3],[-78.8,86.3],[-71.3,86.5],[-71.4,89.1],
  [-60.8,89.4],[-60.7,86.7],[-56.6,86.8],[-47.7,84.9],[-44.3,77.8],
  [-43.2,70.8],[-38,70.7],[-38.1,64.2],[-60.5,64.2]]
const east=[[74,9.3],[54.9,9.4],[55.2,71.1],[44.6,71.1],[44.6,74.2],[41.2,74.2],
  [41.3,87],[60.6,86.9],[67,86.3],[74.5,80]]
const rearE=[[53.6,-9.4],[72.8,-9.4],[72.8,-79.3],[64.6,-79.2],[64.6,-89],
  [37.7,-89],[37.6,-69.3],[32.9,-69.4],[33,-60.8],[50,-60.8],[49.9,-68.7],[53.4,-68.7]]
const rearW=[[-79.2,-9.4],[-60.4,-9.4],[-60.4,-61.7],[-28.4,-60.4],[-28.2,-75.2],
  [-37,-75.3],[-37,-77.9],[-61.1,-78.7],[-61.1,-75.5],[-63.7,-75.5],[-65.5,-79.6],
  [-69.5,-81.1],[-73.8,-78.6],[-74.5,-75.2],[-73.3,-72.3],[-73.3,-64.9],[-79.3,-64.8]]
const hall=[[10.9,-83.7],[-28.2,-83.7],[-28.4,-60.4],[-28.3,-47.3],[11.5,-47.2],
  [11.5,-50.9],[33,-50.9],[33,-83.7],[23.8,-83.6],[23.8,-86.1],[10.9,-86.2]]
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
const buildings=[
  [182855514,'明德主楼',12,rect(0,0,159.9,18.7)],
  [515161761,'明德商学楼',10,west],[515161760,'明德法学楼',10,east],
  [515161759,'明德新闻楼',8,rearE],[515161757,'明德国际楼',8,rearW],
  [515161756,'明德堂',5,hall]
]
const court=[[-60.6,9.3],[55,9.3],[55,71],[41.2,71],[41.2,89],[-38,89],[-38,64],[-60.6,64]]
export const rucBounds=[...buildings.map(b=>b[3]),court].map(r=>r.map(geo))
const brick=0x994d3d,shade=0x764534,cap=0xb98065,plinth=0xd6cdc1,frame=0x958e81
const glass=0x40525d,metal=0xc6c3bb,roof='roof',body='building',wall='wall'
function tower(k,id,n,path){
  const {link,box,face,lathe,at}=k
  const h=n*3.15
  const main=id===182855514,wing=id===515161761||id===515161760
  // link() uses positive local Z for the outside of a negative-area ring.
  const points=path.map(([x,z])=>new T.Vector2(x,z))
  const boundary=T.ShapeUtils.isClockWise(points)?path:[...path].reverse()
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(points,[]))
    face(roof,0xada297,...[a,b,c].map(j=>[points[j].x,h,points[j].y]))
  boundary.forEach((a,i)=>{
    const b=boundary[(i+1)%boundary.length]
    const mid=(a[1]+b[1])/2
    const inner=wing&&Math.abs((a[0]+b[0])/2)<62&&mid<60&&Math.abs(a[1]-b[1])>32
    const courtWall=inner||main&&mid>9
    link(a,b,w=>{
      const pane=(col,x,y,z,width,height,kind=body)=>{
        const l=x-width/2,r=x+width/2
        face(kind,col,[l,y,z],[r,y,z],[r,y+height,z],[l,y+height,z])
      }
      pane(brick,0,0,0,w,h,wall)
      if(courtWall)pane(plinth,0,.04,.027,w,9.42,wall)
      box(roof,shade,0,h-.11,0,w,.41,.38)
      if(w<3)return
      const bays=Math.max(1,Math.round(w/(inner?8.85:main?6.3:4.3)))
      const span=w/bays
      for(let floor=0;floor<n;floor++){
        const y=floor*3.15
        const stone=courtWall&&floor<3
        const inset=inner?.65:stone?.44:.32
        for(let j=0;j<bays;j++){
          const x=(j+.5)*span-w/2
          const entry=main&&floor===0&&Math.abs(x)<11&&mid>0
          const width=span-inset*2,height=entry?2.8:stone?1.83:2.16
          if(width<.7)continue
          const bottom=y+(entry?.08:.66)
          pane(glass,x,bottom,.064,width,height)
          const columns=Math.max(2,Math.round(width/1.12))
          for(let f=1;f<columns;f++)pane(stone?shade:metal,x+width*(f/columns-.5),bottom,.079,.046,height)
          pane(metal,x,bottom+height*.69,.084,width,.045)
          box(body,stone?frame:cap,x,bottom-.09,.1,width+.08,.09,.27)
          if(courtWall&&floor>=3){
            box(body,metal,x,y+.19,.34,width+.11,.13,.76)
            pane(metal,x,y+1.05,.71,width,.054)
            for(let f=0;f<=columns*2;f++)pane(metal,x+width*(f/(columns*2)-.5),y+.3,.71,.029,.75)
          }
        }
      }
      if(courtWall){
        for(let j=0;j<=bays;j++){
          const x=span*j-w/2
          box(wall,brick,x,9.45,.46,inner?.85:.54,h-9.45+(inner?1.95:1.05),1.02)
          box(wall,plinth,x,0,.29,.54,9.45,.68)
          if(inner)box(roof,shade,x,h+1.67,-1.82,.47,.34,5.24)
        }
        box(roof,brick,0,h+(inner?1.45:.64),.39,w+.62,.56,1.03)
        box(body,plinth,0,9.27,.39,w,.23,1.21)
      }
    })
  })
  if(main){
    // The round skylight sits inside the raised centre of the main span.
    box(roof,cap,0,h,0,44.6,1.66,18.19)
    box(roof,plinth,0,h+1.6,0,27.5,.38,17.7)
    lathe(roof,frame,[[h+1.97,6.14],[h+2.43,6.14]],32)
    lathe(roof,glass,[[h+2.42,5.87],[h+3.47,3.45],[h+3.82,.36]],32)
    for(let j=-3;j<=3;j++)box(body,frame,j*3.35,0,12,.36,3.45,.39)
    box(roof,plinth,0,3.45,11.25,22.2,.38,4.17)
  }else if(id===515161761){
    // The curved south-west end and full-height brick blade are visible
    // across the square. The surveyed OSM curve has only four chords.
    at(-58.1,0,71,0,()=>{
      for(let j=0;j<12;j++){
        const point=t=>[15.25*Math.cos(t*Math.PI/24),15.98*Math.sin(t*Math.PI/24)]
        link(point(j+1),point(j),w=>{
          box(wall,brick,0,0,0,w+.055,h,.38)
          for(let i=0;i<10;i++){
            box(body,glass,0,i*3.15+.65,.245,w-.15,2.02,.095)
            box(body,shade,0,i*3.15+.64,.32,.061,2.06,.066)
          }
        })
      }
    })
    box(wall,brick,-41,0,67.7,6.5,h+1.92,7.1)
  }else if(id===515161757){
    at(-69.3,0,-75.42,0,()=>lathe(roof,plinth,[[h-.15,4.82],[h+1.58,4.82],[h+1.65,3.88]],24))
  }else if(id===515161756){
    box(roof,cap,-7,h,-65,37.8,1.86,32.6)
    for(let j=-3;j<=3;j++)box(roof,frame,-7+j*5.24,h+1.86,-65,.21,.22,32.5)
  }
}

export function buildRUC(ctx){
  const k=gardenKit(ctx)
  k.at(-7597.1,0,-6282.4,angle,()=>{
    for(const [id,name,n,ring] of buildings){
      tower(k,id,n,ring)
      k.finish('中国人民大学 · '+name)
    }
    k.box('ground',0xbab2a4,-2.7,.015,41,115,.08,63.4)
    k.box('ground',0xc9bfb0,0,.015,81,77,.08,17)
    for(let i=-6;i<=6;i++)k.box('ground',0x968e84,i*8.24,.095,41,.083,.01,63)
    for(let j=0;j<8;j++)k.box('ground',0x968e84,-2.7,.095,12+j*8.24,115,.012,.088)
  })
  k.finish('明德广场')
}
