import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {plane,signs} from './palaceSurface.js'

// 故宫博物院《南三所》. Three matching three-court residences, one
// common entrance, a glazed gate to each court, three front bays, five
// middle and rear bays, well pavilions and black roofs over the rear row.
// https://www.dpm.org.cn/explore/building/236452.html
// https://img.dpm.org.cn/Uploads/Picture/dc/4647[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/7996.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/7997.jpg
// © OpenStreetMap contributors, ODbL. The three sets of footprints
// define separate widths and centrelines. Both seasons of Beijing-3
// 2025 tile 1_0_-1 give the tree groups, clear courts, and roof seams.
// Well locations, finish of the stores behind the court, tree stems,
// heights, eaves and timber details are inferred.
const B='building',R='roof',W='wall',turn=Math.PI/2
const red=0x9c3226,dark=0x562b21,stone=0xd8d2c6,grey=0xa69e93
const green=0x499ad2,jade=0x486155,black=0x576eba

// Soften the shoulders and raise the two verge ends a little, matching
// the closely fitted green gables in the front elevation.
function roof({block,grid,quad,band},w,d,z,rise,tiles=green){
  const a=w/2,b=d/2,colour=tiles===black?0x58595a:jade
  for(const k of signs){
    const p=(x,t,h=0)=>[x,k*b*(1-t),z+rise*t*(.657+.343*t)+
      .107*(x/a)**8*(1-t)**3+h]
    grid('glaze',Array.from({length:7},(_,i)=>Array.from({length:11},(_,j)=>{
      const x=a*(j/5-1)
      return [p(x,i/6),x/2.528,b*i/8.829]
    })),tiles,R)
    for(let j=0;j<10;j++){
      const x=a*(j/5-1),u=x+w/10
      band('plain',p(x,0,-.141),p(u,0,-.141),.151,colour,R)
    }
    quad('rafter',[[-a,k*b,z-.107],[a,k*b,z-.107],[a,0,z-.107],[-a,0,z-.107]],
      0x987f68,R,w/.326,b/1.224)
    for(const s of signs){
      const x=s*a
      for(let i=0;i<6;i++){
        const l=i/6,r=(i+1)/6,low=t=>[x,k*b*(1-t),z-.144]
        quad('base',[low(l),low(r),p(x,r),p(x,l)],grey,W,.584,1)
        band('plain',p(x+s*.003,l,-.015),p(x+s*.003,r,-.015),.146,colour,R)
        quad('plain',[p(x,l,.131),p(x,r,.131),p(x-s*.218,r,.131),p(x-s*.218,l,.131)],colour,R)
      }
    }
  }
  block('plain',0,0,z+rise-.105,w+.118,.378,.319,colour,R)
  if(w>8)for(const k of signs){
    block('plain',k*(a-.176),0,z+rise+.176,.346,.262,.227,colour,R)
    block('plain',k*(a-.048),0,z+rise+.366,.154,.169,.206,colour,R)
  }
}

function range(g,w,d,n,z,rise,main=false,tiles=green){
  const {drum,block,band}=g,a=(w-.418)/n,b=d/2-(main?.991:.61)
  const base=main?.844:.471,top=z-(main?.914:.538),r=main?.158:.12
  block('base',0,0,.037,w,d,base-.169,grey,B,2.267)
  block('path',0,0,base-.132,w,d,.132,stone,B,1.161)
  block('plaster',0,.192,base,w-.071,b*2+.297,z-base-.083,0xe7bbac,W)
  block('base',0,.148,base,w-.031,b*2+.448,.678,grey,W,2.461)
  block('plain',0,-b,top,w,.413,z-top-.103,dark,B)
  block('tie',0,-b-.153,top,w,.186,main?.397:.243,0xb8b69d,B,a)
  if(main)block('dougong',0,-b-.189,top+.397,w,.356,.347,0xbdcbb4,B,a/3)
  const panel=(m,l,u,z,h,v,c,t=1)=>band(m,[l,-b-v,z],[u,-b-v,z],h,c,B,t)
  for(let i=0;i<=n;i++){
    const x=(i-n/2)*a
    drum('base',x,-b-.181,base,r+.066,r+.049,.159,stone,B,8)
    drum('column',x,-b-.181,base+.159,r,r*.9,top-base-.132,0xdb997e,B,8)
    if(i===n)break
    const l=x+.113,u=x+a-.113,door=i===Math.floor(n/2)||(n>7&&i%5===2)
    const bottom=door?base+.067:base+.764,mid=base+.9
    panel('plain',l,u,bottom,top-bottom-.024,.068,red)
    if(door){
      const count=main?4:2
      for(let j=0;j<count;j++)block('slab',x+a/2,-d/2-(j+.5)*.33,.069,
        a-.432,.33,(base-.069)*(1-j/count),stone,B,1.249)
    }else panel('base',l,u,base,.763,.088,grey,2)
    const cnt=main?4:2
    for(let j=0;j<cnt;j++){
      const y=l+j*(u-l)/cnt,Y=l+(j+1)*(u-l)/cnt
      if(main&&!door)panel('plain',y+.073,Y-.073,mid,.819,.083,0xc9bea6)
      const sill=main&&!door?mid+.938:mid
      panel('lattice',y+.069,Y-.069,sill,top-sill-.612,.099,0xe5cbae,main?1:2)
      panel('lattice',y+.071,Y-.071,top-.466,.348,.097,0xd6c6ab)
      if(door)panel('plain',y+.057,Y-.057,bottom+.078,mid-bottom-.203,.104,0x792b21)
    }
    if(main)block('plain',x+a/2,-b-.135,top-.596,u-l,.149,.118,red,B)
  }
  roof(g,w,d,z,rise,tiles)
}

// Colour only the tile, cap and ridge surfaces of the standard hip.
function greenKit(g){
  return {...g,grid(mat,rows,col,kind){
    g.grid(mat,rows,mat==='glaze'||mat==='ridge'?green:col,kind)
  },block(mat,x,y,z,w,d,h,col,...args){
    g.block(mat,x,y,z,w,d,h,mat==='ridge'?green:mat==='plain'?jade:col,...args)
  },figure(mat,profile,pt){
    if(mat!=='chiwen')return
    const [x,n,z]=pt(.542,0,0)
    g.drum('plain',x,n,z,.21,.115,.636,jade,R,8)
  }}
}

function gate(g,outer){
  const {block,quad,drum}=g,a=outer?2.19:1.111,b=outer?5.4:1.848
  const d=outer?3.22:.671,z=outer?5.083:3.26,h=outer?6.436:3.967
  const y=outer?.644:.131
  block('path',0,0,.045,2*b,2*d+1.982,y-.045,stone,'road',1.147)
  block('plain',0,0,z,2*b,2*d,h-z+.165,dark,B)
  quad('plain',[[-b,-d,z],[b,-d,z],[b,d,z],[-b,d,z]],dark,B)
  for(const k of signs){
    const x=k*(a+b)/2
    block('base',x,0,y,b-a,d*1.921,.604,grey,W,2.07)
    block('plaster',x,0,y+.604,b-a,d*1.812,z-y-.604,0xe3af9e,W)
    block('tie',0,k*d,z,2*b,.304,.414,0xbab598,B,outer?3.684:3.712)
    for(const s of signs)for(const v of [a,b])
      drum('column',k*v,s*d,y,outer?.197:.127,outer?.181:.115,z-y+.095,0xc38978,B,10)
    block('plain',k*(a-.244),outer?-.532:0,y+.045,.139,outer?1.92:1.113,z-y-.121,red,B)
    if(outer){
      block('dougong',0,k*(d+.096),z+.413,2*b+.288,.422,.716,0xc1c9ab,B,9)
      const p=(u,t)=>[u,k*(d+.991+t*3.324),y-(y-.084)*t]
      for(const s of signs){
        quad('path',[p(0,0),p(s*2.355,0),p(s*2.355,1),p(0,1)],stone,'road',2.173,3.03)
        quad('base',[p(s*2.355,0),p(s*2.355,1),[s*2.355,k*(d+4.315),.048],
          [s*2.355,k*(d+.991),.048]],grey,B)
      }
    }
  }
  if(outer)palaceRoof(greenKit(g),0,0,13.593,9.143,h,3.171,8.464,0,0,false,true)
  else roof(g,4.064,2.489,h,.733)
}

function well(g){
  const {block,drum,grid,band}=g
  block('slab',0,0,.041,3.422,3.373,.137,stone,B,1.157)
  drum('base',0,0,.178,.633,.543,.347,stone,B,12)
  drum('plain',0,0,.525,.366,.366,.039,0x40494a,B,12)
  for(let s=0;s<4;s++){
    const pt=plane(0,0,s),[x,y]=pt(-1.271,1.271,0)
    drum('column',x,y,.178,.127,.115,2.568,0xd7967c,B,10)
    band('tie',pt(-1.271,1.271,2.443),pt(1.271,1.271,2.443),.358,0xa4ae8d,B)
    if(s!==0){
      for(const h of [.227,.754])band('plain',pt(-1.271,1.271,h),pt(1.271,1.271,h),.076,red,B)
      for(let j=1;j<9;j++){
        const [u,v]=pt(2.542*(j/9-.5),1.271,0)
        block('plain',u,v,.291,.061,.061,.493,red,B)
      }
    }
    const p=(u,t,z=0)=>pt(u*(1.894-1.546*t),1.894-1.546*t,
      2.861+.907*t*(.681+.319*t)+.284*u**6*(1-t)**3+z)
    for(const h of [0,-.157])grid(h?'rafter':'glaze',Array.from({length:7},(_,j)=>
      Array.from({length:13},(_,k)=>[p(k/6-1,j/6,h),k/7,j/6])),h?0x937052:green,R)
    for(let j=0;j<12;j++)band('plain',p(j/6-1,0,-.158),p((j+1)/6-1,0,-.158),.159,jade,R)
    grid('plain',Array.from({length:7},(_,i)=>[-1,0,1].map(k=>{
      const [x,n,z]=p(1,i/6,k===0?.209:.019),[a,b]=pt(k*.095,-k*.095,0)
      return [[x+a,n+b,z],k,i]
    })),jade,R)
    const [u,v]=pt(0,.349,0)
    block('plain',u,v,3.615,s%2?.22:.913,s%2?.913:.22,.416,jade,R)
  }
}

function enclosure(shop,p,h,tiles=green){
  for(let i=1;i<p.length;i++){
    const [x,y]=p[i-1],[X,Y]=p[i],w=Math.hypot(X-x,Y-y)
    if(w<.22)continue
    const g=frame(shop,(x+X)/2,(y+Y)/2,Math.atan2(Y-y,X-x))
    g.block('base',0,0,.044,w+.091,.775,.664,grey,W,2.211)
    g.block('plaster',0,0,.708,w+.056,.648,h-1.393,0xe6b5aa,W)
    roof(g,w+.171,1.039,h-.554,.373,tiles)
  }
}

// Mapped as three groups of service wings with paired units along each
// boundary. The first id in each row is on the west side of that yard.
const west=[
  [42684269,42684266,42684271,42684270,42684255,42684278,42684280,42684281],
  [42684260,42684259,42684258,42684251,42684248,42684250,42684261,42684244],
  [42684296,42684287,42684301,42684285,42684253,42684303,42684304,42684246]
]
const east=[
  [42684272,42684265,42684275,42684252,42684249,42684277,42684283,42684282],
  [42684291,42684288,42684289,42684284,42684254,42684305,42684306,42684245],
  [42684235,42684237,42684236,42684232,42684231,42684230,42684238,42684239]
]
const courts=[
  [42684273,42684274,42684276,40544904,40545342,42684309,40544915],
  [42684293,42684294,42684247,42684242,42684307,42684311,42684310],
  [42684297,40544916,42684302,42684243,42684308,42684312,40544905]
]
const walls=[42684227,42684228,42684229,42684233,42684234,42684240,42684241,
  42684256,42684257,42684262,42684263,42684264,42684267,42684268,42684279,
  42684292,42684313]

export function buildNansansuo(shop,ways){
  const ids=[]
  function add(id,a,make){
    const q=ways.get(id)
    if(!q)return
    const c=Math.cos(a),s=Math.sin(a)
    const u=q.p.map(([x,n])=>x*c+n*s),v=q.p.map(([x,n])=>n*c-x*s)
    make(frame(shop,q.x,q.n,a),Math.max(...u)-Math.min(...u),Math.max(...v)-Math.min(...v))
    ids.push(id)
  }
  add(40544875,-.012,g=>gate(g,true))
  for(const id of [40544894,419838290])add(id,-.016,(g,w,d)=>range(g,w,d,5,3.894,2.172))
  for(const k of signs)add(k<0?40544895:40544880,-k*turn-.009,(g,w,d)=>range(g,w,d,5,3.631,1.735))
  for(let j=0;j<3;j++){
    const [entry,fore,mid,back,l,r,store]=courts[j]
    add(entry,-.006,g=>gate(g,false))
    add(fore,-.006,(g,w,d)=>range(g,w,d,3,5.151,2.829,true))
    add(mid,-.006,(g,w,d)=>{
      range(g,w,d,5,5.352,2.791,true)
      well(frame(g,3.571,-12.777,0))
    })
    add(back,-.006,(g,w,d)=>range(g,w,d,5,4.683,2.273,true))
    for(const id of [l,r])add(id,-.006,(g,w,d)=>range(g,w,d,2,3.357,1.182))
    add(store,-.018,(g,w,d)=>range(g,w,d,Math.round(w/3.623),3.677,1.666,false,black))
    for(const k of signs){
      const list=k<0?west[j]:east[j]
      for(let i=0;i<list.length;i++)add(list[i],-k*turn-.006,
        (g,w,d)=>range(g,w,d,[1,3,2,2,3,2,2,3][i],3.624,i===1||i===4||i===7?1.548:1.231))
    }
  }
  if(ways.has(40544875))for(const id of walls){
    const p=ways.get(id)?.p
    if(p?.length>1)enclosure(shop,p,id===42684227||id===42684228?5.061:3.645)
  }
  return ids
}
