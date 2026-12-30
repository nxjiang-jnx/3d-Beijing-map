import {frame} from './palaceCining.js'
import {roof as rolledRoof} from './palaceXianruo.js'
import {signs} from './palaceSurface.js'

// The Palace Museum, Su Yi, https://www.dpm.org.cn/explore/building/236482.html
// Photo of the round skylight: https://img.dpm.org.cn/Uploads/Picture/dc/7415.jpg
// https://www.dpm.org.cn/explore/building/236500.html and
// https://zh.wikipedia.org/wiki/武英殿 place Hengshou Zhai in the NE corner.
// © OpenStreetMap contributors, ODbL. The south hall, NW room, well and
// eastern study are separate footprints. June and December 2025 imagery,
// tile 1_-1_-1, informs the small structures missing from the map. The
// rear chamber, corridor, stove and trough positions, exterior dome finish,
// study bays, joinery and heights are estimated. No changes to Jingsi Hall.
const B='building',R='roof',stone=0xd0c7b9,cream=0xece6d9,red=0x8f3023
const clay=0xae7438,wood=0x50291c,bronze=0x655640,pi=Math.PI

function platform({block},w,d,z,stairs=true){
  block('base',0,0,.088,w,d,z-.21,0xbdb4a6,B,2.2)
  block('slab',0,0,z-.122,w+.11,d+.11,.122,cream,B,1.12)
  if(!stairs)return
  const count=Math.max(2,Math.round((z-.111)/.168))
  for(let i=0;i<count;i++){
    const h=z-(z-.107)*i/count
    block('base',0,-d/2-.218-i*.355,.094,3.15,.355,h-.094,stone,B,1.6)
    block('plain',0,-d/2-.381-i*.355,h-.037,3.15,.067,.04,cream,B)
  }
}

function upright({drum},x,n,z,top){
  drum('base',x,n,z,.259,.248,.135,stone,B,10)
  drum('plain',x,n,z+.135,.242,.173,.093,0xb6ada0,B,10)
  drum('column',x,n,z+.228,.163,.146,top-z-.228,0xdf9481,B,14)
  drum('cuff',x,n,top-.149,.16,.167,.283,0xe4d6b9,B,14)
}

function opening({block,band},a,b,n,z,h,door){
  const strip=(m,l,r,y,t,p,c)=>band(m,[l,n-p,y],[r,n-p,y],t-y,c,B)
  const sill=door?z+.071:z+.86
  if(!door){
    block('base',(a+b)/2,n+.057,z,b-a,.25,.831,0xa2a09a,B,1.93)
    block('plain',(a+b)/2,n-.013,z+.768,b-a,.29,.092,red,B)
  }
  strip('plain',a,b,sill,h,.033,wood)
  for(let i=0;i<4;i++){
    const l=a+(b-a)*i/4,r=l+(b-a)/4,bottom=sill+(door?.88:.131)
    strip('door',l,r,sill,h-.531,.062,0xdcb8aa)
    strip('lattice',l+.062,r-.062,bottom,h-.594,.093,0xeddcc6)
    strip('lattice',l+.058,r-.058,h-.419,h-.072,.092,0xd8c5ae)
    strip('plain',l-.018,l+.026,sill,h,.106,red)
    strip('plain',l,r,bottom-.045,bottom,.118,0xb5894d)
    if(door){
      strip('bronze',l+.087,r-.087,sill+.143,sill+.653,.099,0xd19d67)
      if(i===1||i===2)block('plain',i===1?r-.084:l+.084,n-.144,sill+.77,.059,.065,.132,bronze,B)
    }
  }
}

// A hard gable has vertical masonry ends all the way up to the tile course.
// The north room has a rounded, continuous roll. The study and well have a ridge.
function gable({grid,block,band,quad},w,d,h,rise,roll=false){
  const a=w/2,b=d/2
  for(const k of signs){
    const rows=[]
    const height=t=>h+rise*(roll&&t>=.875?1-10.73*(1-t)**2:.59*t+.41*t*t)
    const count=Math.round(w/.292)
    const ridge=(u,t,z=0)=>[u,k*b*(1-t),height(t)+z]
    for(let j=0;j<=16;j++){
      const t=j/16,row=[]
      for(let i=0;i<=count*2;i++){
        const u=w*(i/(count*2)-.5)
        row.push([ridge(u,t,i%2?.055:0),u/2.6,t*b/1.66])
      }
      rows.push(row)
      if(!j)continue
      const l=(j-1)/16
      for(const s of signs){
        const x=s*a
        quad('base',[[x,k*b*(1-l),h-.24],[x,k*b*(1-t),h-.24],ridge(x,t),ridge(x,l)],0x9f9283,R)
        band('ridge',ridge(x,l,-.044),ridge(x,t,-.044),.197,0xffe3b9,R)
        quad('plain',[ridge(x,l,.153),ridge(x,t,.153),ridge(x-.16*s,t,.153),ridge(x-.16*s,l,.153)],clay,R)
      }
    }
    grid('glaze',rows,0xfff1d6,R)
    band('rafterEnd',ridge(-a,0,-.217),ridge(a,0,-.217),.221,0xffecc7,R,count)
    quad('rafter',[ridge(-a,0,-.217),ridge(a,0,-.217),ridge(a,.32,-.226),ridge(-a,.32,-.226)],0xc6a07b,R,count)
  }
  block('plain',0,0,h-.32,w-.13,d-.4,.121,wood,R)
  if(!roll){
    block('ridge',0,0,h+rise-.085,w+.12,.34,.366,0xffedcb,R,2.1)
    block('plain',0,0,h+rise+.273,w+.24,.375,.086,0xe0a14d,R)
  }
}

function hall(shop,w,d,type){
  const {block}=shop
  const main=type==='yude',back=type==='north',two=back||type==='annex'
  const width=w-(main?2.13:.65),depth=d-(two?1.41:1.92)
  const z=main?.876:two?.57:.698,eave=main?4.975:two?3.68:4.42
  const top=eave-(main?1.117:.922)
  const axes=two?[-width/2,0,width/2]:[-width/2,-width*.177,width*.177,width/2]
  const v=-depth/2,retreat=main?.552:.203
  platform(shop,width+.543,depth+.618,z,!two)
  block('plaster',0,retreat/2,z,width,depth-retreat,top-z+.073,0xdfab94,'wall')
  block('base',0,depth/2-.027,z,width+.079,.134,.61,0xb6ada2,B,2.5)
  block('plain',0,0,top,width+.207,depth+.21,eave-top-.239,wood,B)
  for(const k of signs){
    block('plaster',k*width/2,0,z,.255,depth,top-z+.23,0xe2b2a1,'wall')
    block('base',k*width/2,0,z,.289,depth,.72,0xc4b8aa,B,2.1)
    block('tie',k*width/2,0,top,.318,depth+.164,.398,0xe8d5b5,B,2.95)
  }
  for(const x of axes)upright(shop,x,v,z,top+.217)
  for(let i=1;i<axes.length;i++){
    const a=axes[i-1],b=axes[i]
    opening(shop,a+.117,b-.117,v+retreat,z,top,i===(back?1:2))
    for(const k of signs){
      const n=k*(depth/2+.111)
      block('tie',.5*(a+b),n,top,b-a,.327,.391,0xe8d7bf,B)
      block('dougong',.5*(a+b),n,top+.391,b-a,.411,eave-top-.61,0xd2c1a8,B,1.72)
      for(let j=0;j<4;j++){
        const u=a+(b-a)*(j+.5)/4
        block('plain',u,n+k*.167,eave-.563,.241,.51,.141,0x2a514b,B)
        block('cuff',u,n+k*.331,eave-.425,.411,.56,.156,0xc9b589,B)
      }
    }
  }
  if(main||type==='annex')rolledRoof(shop,0,0,w,d,eave,main?2.107:1.26,'porch')
  else gable(shop,w,d,eave,back?1.51:1.982,back)
}

// The round roof rises from a square brick room. Keep the centre open
// through the last course, then set a recessed dark pane in a stepped lip.
function chamber(shop){
  const {block,grid,drum,band}=shop
  const shoulder=4.16,rad=2.826,rise=2.196,opening=.421
  const tMax=Math.acos(opening/rad)
  block('base',0,0,.113,6.11,6.11,.69,0xbab4a8,B,1.8)
  for(let j=0;j<18;j++){
    const h=.803+j*.18,r=6.028-(j%2)*.012
    block('base',0,0,h,r,r,.184,j%2?0xd3cec1:0xdcd6ca,'wall',1.77)
  }
  block('slab',0,0,4.045,6.21,6.21,.115,cream,B,1.4)
  drum('plain',0,0,shoulder,2.98,2.924,.087,0xd1cabc,R,44)
  const p=(a,t,dh=0)=>[rad*Math.cos(t)*Math.cos(a),rad*Math.cos(t)*Math.sin(a),shoulder+.087+rise*Math.sin(t)+dh]
  const shell=Array.from({length:20},(_,j)=>Array.from({length:65},(_,i)=>
    [p(i*pi/32,j*tMax/19,-.029),i/32,j/19]))
  grid('plain',shell,0xb1ad9f,R)
  for(let j=0;j<19;j++){
    const l=j*tMax/19,t=(j+1)*tMax/19
    const span=Math.max(12,Math.round(63*Math.cos(l)))
    for(let i=0;i<span;i++){
      const a=(i+.5*(j%2))*2*pi/span,b=a+2*pi/span
      const tint=[0xd9d4c6,0xe1dccf,0xe4e0d8,0xddd8cb][(j*11+i*13)%4]
      const row=(t,h)=>[[p(a,t,h),0,0],[p(b,t,h),1,0]]
      grid('plain',[row(l,0),row(t,-.004)],tint,R)
      band('plain',p(a,l,-.016),p(b,l,-.016),.018,0xbab5a9,R)
    }
  }
  const z=shoulder+.087+rise*Math.sin(tMax)
  drum('plain',0,0,z-.084,.426,.426,.036,0x2f4546,R,32)
  const rim=[[.575,-.052],[.546,.026],[.496,.084],[.396,.084],[.388,-.07]]
  grid('plain',rim.map(([r,h],j)=>Array.from({length:33},(_,i)=>{
    const a=i*pi/16
    return [[r*Math.cos(a),r*Math.sin(a),z+h],i/32,j/4]
  })),0xaba798,R)
}

// Two orthogonal masonry vaults connect the east bay to the rear chamber.
function passage({block,grid,quad},length){
  const radius=1.014,y=2.23
  for(const k of signs)block('base',k*.861,0,.12,.312,length,y-.11,0xb7afa4,'wall',1.45)
  block('slab',0,0,.115,2.031,length,.432,stone,B,1.22)
  const p=(i,k)=>[radius*Math.cos(i*pi/16),k*length/2,y+radius*Math.sin(i*pi/16)]
  grid('base',signs.map(k=>Array.from({length:17},(_,i)=>[p(i,k),i/14,k*length/3])),0xc8c1b6,R)
  for(const k of signs)for(let i=0;i<16;i++){
    const inner=j=>[.705*Math.cos(j*pi/16),k*length/2,y+.705*Math.sin(j*pi/16)]
    quad('base',[p(i,k),p(i+1,k),inner(i+1),inner(i)],0xd7d0bf,B)
  }
}

function waterworks({block,drum}){
  // Suspended stone channel with a short return into the boiler yard.
  for(const n of [2.19,5.95])block('base',-2.755,n,.122,.42,.41,1.845,stone,B)
  block('base',-2.755,3.32,1.84,.398,6.41,.164,stone,B,1.12)
  block('base',4.62,6.48,1.84,15.106,.417,.164,stone,B,1.14)
  for(const s of signs){
    block('base',4.62,6.48+s*.175,2.007,15.106,.084,.094,cream,B,1.11)
    block('base',-2.755+s*.169,3.32,2.007,.077,6.41,.094,cream,B,1.1)
  }
  for(const x of [.87,4.78,8.57])block('base',x,6.48,.112,.353,.38,1.736,stone,B)
  block('base',12.59,5.68,1.84,.416,2.016,.162,stone,B,1.1)
  block('base',12.59,4.715,.119,1.89,1.636,1.169,0x897e70,B,1.04)
  drum('plain',12.59,4.715,1.29,.587,.679,.225,0x564b40,B,18)
  drum('plain',12.59,4.715,1.515,.674,.542,.043,0x867866,B,18)
}

function well(shop){
  const {drum,block}=shop
  platform(shop,7.41,5.46,.47)
  for(const k of signs){
    for(const x of [-3.28,0,3.28])upright(shop,x,k*2.217,.47,3.42)
    block('tie',0,k*2.217,3.337,6.89,.415,.417,0xf3e6d2,B,3.41)
    block('tie',k*3.28,0,3.337,.415,4.51,.417,0xf3e6d2,B,2.3)
    block('column',k*.869,0,.47,.18,.178,1.792,0xc0957f,B)
  }
  drum('base',0,0,.47,.784,.751,.548,stone,B,12)
  drum('plain',0,0,1.018,.507,.507,.015,0x383935,B,14)
  block('plain',0,0,2.149,2.08,.168,.164,wood,B)
  block('plain',0,0,1.787,.253,.253,.461,bronze,B)
  gable(shop,8.76,6.64,4.01,1.686)
}

export function buildYude(shop,ways){
  const ids=[]
  function add(id,angle,fn){
    const q=ways.get(id)
    if(!q)return
    fn(frame(shop,q.x,q.n,angle))
    ids.push(id)
  }
  add(40542457,-.0274,g=>{
    hall(g,12.61,8.07,'yude')
    g.block('path',0,-5.549,.123,3.2,2.18,0,0xe5ded1,'road',.9)
    hall(frame(g,-3.176,6.041,0),6.834,4.73,'annex')
    passage(frame(g,3.561,4.797,0),3.97)
    passage(frame(g,2.902,6.411,pi/2),3.24)
    chamber(frame(g,2.106,9.979,0))
    waterworks(frame(g,-10.67,11.793,0))
  })
  add(650971293,-.0227,g=>hall(g,6.244,7.195,'north'))
  add(40542542,-.015,well)
  add(40542458,-.01225,g=>hall(g,14.421,6.911,'study'))
  return ids
}
