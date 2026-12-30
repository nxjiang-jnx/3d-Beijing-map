import {frame} from './palaceCining.js'
import {plane,signs} from './palaceSurface.js'
import {pitchRoof} from './palaceChaofang.js'

// 神武门内北横街. The inner east and west ranges, gate attendants'
// rooms, and two stretches of the former 围房 on the south moat bank.
// https://zh.wikipedia.org/wiki/神武門 (建筑)
// https://www.dpm.org.cn/explore/building/236456.html
// © OpenStreetMap contributors, ODbL. Compare summer and winter Beijing-3
// 2025 tiles 1_-1_-1 and 1_0_-1. Both show long grey roofs with narrow
// eaves against the curtain, including some tagged yellow. No tower
// or corresponding shadow at 42740572. Use the opposite 6.4 m range as
// reference. Bay rhythm, heights, trim and obscured entries are estimates.

const B='building',W='wall',R='roof',turn=Math.PI/2
const grey=0x9e9b98,stone=0xd0ccc2,slate=0x61625f
const wood=0x61332a,red=0x873d2e,shadow=0x402c26

// Group extents from the summer orthophoto. Break the western line at
// the small sheds and the eastern line at the central approach.
export const northStreetTrees=[
  [-285,914.21,8.849,3.812],[-271.52,921.976,7.542,2.917],[-261.164,922.316,9.311,3.71],
  [-118,921.58,8.46,3.62],[-109.828,921.25,7.901,3.416],[-101.74,921.677,9.654,3.77],
  [-93.871,921.042,8.171,3.549],[-70.613,920.8,9.422,3.417],[-48.77,922.88,8.621,3.688]
]
for(const [a,n] of [[55,9],[127,12]])for(let i=0;i<n;i++){
  const x=a+i*7.24
  northStreetTrees.push([x,922.82+.437*Math.sin(x),9.679+.937*Math.cos(2*x),3.78+.327*Math.sin(i)])
}

// Dark grey hipped caps of the four offices beside the entrance. A ridge
// parallel with the long side joins the actual creases of the four slopes.
function cap({block,grid,quad},w,d,h,rise){
  const ridge=Math.max(.912,w-d*.81)
  for(let s=0;s<4;s++){
    const pt=plane(0,0,s),a=(s%2?d:w)/2,b=(s%2?w:d)/2
    const p=(u,t,z=0)=>{
      const l=a*(1-t)+(s%2?0:ridge*t/2),v=b*(1-t)+(s%2?ridge*t/2:0)
      return pt(u*l,v,h+rise*t*(.777+t*.223)+z)
    }
    grid('glaze',Array.from({length:7},(_,i)=>signs.map(k=>[p(k,i/6),k*a/2.419,i*b/8.427])),0x668ce9,R)
    grid('plain',Array.from({length:7},(_,i)=>[-1,0,1].map(k=>{
      const [x,n,z]=p(1,i/6,k===0?.184:.014)
      const q=pt(k*.119,-k*.119,0)
      return [[x+q[0],n+q[1],z],k,i]
    })),slate,R)
    quad('plain',[p(-1,0,-.174),p(1,0,-.174),p(1,0),p(-1,0)],slate,R)
  }
  block('plain',0,0,h-.174,w,d,.102,shadow,R)
  block('plain',0,0,h+rise-.052,ridge+.261,.243,.276,slate,R)
}

function facade(g,w,d,z,n,k,style){
  const {block,band,drum}=g,formal=style==='street'||style==='moat'
  const a=(w-.597)/n,b=d/2-(formal||style==='bank'?.824:.522),head=z-.521
  const panel=(m,l,r,y,h,s,c,t=1)=>band(m,[l,k*(b+s),y],[r,k*(b+s),y],h,c,B,t)
  block('plain',0,k*b,head,w-.189,.238,.227,wood,B)
  block('plain',0,k*(b+.088),head+.227,w-.19,.298,.146,shadow,B)
  for(let i=0;i<=n;i++){
    const x=(i-n/2)*a
    if(formal){
      drum('base',x,k*(b+.173),.462,.193,.183,.174,stone,B,8)
      drum('column',x,k*(b+.173),.636,.134,.126,head-.611,0xb5897b,B,8)
    }
    if(i===n)break
    const l=x+a*(formal?.067:.141),r=x+a*(formal?.933:.859),m=(l+r)/2
    const door=style==='moat'?i%6===2:style==='street'?i%5===2:i===Math.floor(n/2)
    const top=head-.062,sill=door?.493:Math.min(1.391,head*.451)
    const transom=top-.405
    panel('plain',l,r,sill,top-sill,.089,formal?red:wood)
    panel('lattice',l+.087,r-.087,transom,.321,.112,0xccb39c,5)
    const low=door?Math.min(1.404,sill+.439*(top-sill)):sill+.09
    panel('lattice',l+.092,r-.092,low,transom-low-.096,.118,0xd6c4aa,6)
    for(let j=1;j<4;j++){
      const t=l+(r-l)*j/4
      panel('plain',t-.038,t+.038,sill,top-sill,.147,formal?red:wood)
    }
    if(door){
      for(const s of signs){
        const u=m+s*(r-l)/4
        panel('plain',u-(r-l)*.212,u+(r-l)*.212,sill+.084,low-sill-.164,.13,0x692e23)
        panel('bronze',m+s*.095-.033,m+s*.095+.033,low-.202,.16,.158,0xe4cc9d)
      }
      block('base',m,k*(d/2+.161),.071,r-l+.31,.346,.172,stone,B,1.24)
      block('slab',m,k*(d/2-.161),.071,r-l+.19,.319,.348,stone,B,1.24)
    }else block('slab',m,k*(b+.12),sill-.09,r-l+.098,.218,.098,stone,B,1.461)
  }
}

function range(g,w,d,h,n,style='rear',front=-1){
  const {block}=g,formal=style==='street'||style==='moat'
  const hip=style==='hip',gold=style==='gold'
  const rise=hip?h*.313:Math.min(h*.401,d*.231+.418),eave=h-rise
  const depth=d-(formal?1.648:1.044)
  block('base',0,0,.036,w-.075,d-.151,.315,grey,B,2.42)
  block('path',0,0,.351,w,d,.111,stone,B,1.324)
  block(gold?'plaster':'base',0,0,.462,w-.156,depth,eave-.603,
    gold?0xe1b7a8:0xaca9a0,W,2.47)
  block('base',0,0,.462,w-.132,depth+.061,.64,0x838384,W,2.416)
  facade(g,w,d,eave,n,front,style)
  if(hip||style==='moat'||gold)facade(g,w,d,eave,n,-front,style==='moat'?'bank':style)
  else block('plain',0,-front*(depth/2+.022),eave-.475,w-.117,.238,.306,wood,B)
  if(hip)cap(g,w,d,eave,rise-.141)
  else pitchRoof(g,w,d,eave,h,gold)
}

const houses=[
  // Gate-front offices and the two long moat ranges (outside palaceBounds).
  [638741717,10.543,7.673,turn-.006,4.773,3,'hip',-1],
  [638741716,10.585,8.265,turn-.01,4.907,3,'hip',1],
  [42740569,71.548,4.955,.0095,6.173,18,'moat'],
  [42740572,73.762,5.443,.0089,6.284,18,'moat'],
  // Wall-side and street-side ranges.
  [638741720,8.811,3.675,-.004,5,3,'gold'],
  [638741721,8.356,3.744,-.003,5,3,'gold'],
  [40606307,15.014,9.641,turn-.005,4.937,4,'hip'],
  [40606308,15.007,9.643,turn-.004,4.937,4,'hip'],
  [40606306,115.672,12.711,-.014,8.164,27,'street'],
  [40606309,144.952,12.767,.0004,8.164,34,'street'],
  [42311942,10.987,5.412,-.009,4.311,3],
  [42311941,10.216,5.416,-.009,4.311,3],
  [40606305,42.553,6.651,.0157,6.494,10],
  [40606304,41.697,6.649,.0157,6.494,10],
  [40606303,27.506,6.734,.0087,5.879,7],
  [40606302,36.488,7.642,.0086,6.494,9],
  [40606190,10.186,9.311,-.013,5.755,3],
  [42311944,9.55,4.411,.009,4.42,3],
  [42311943,20.621,4.612,-.013,4.42,5],
  [42311945,14.897,5.071,-.029,4.42,4],
  [42311501,14.481,5.431,-.018,4.42,4],
  [40606297,18.622,8.07,-.017,5.567,5],
  [42311939,4.042,2.742,-.032,3.721,1],
  [40606295,28.874,7.018,.023,5.664,7],
  [40606299,16.683,3.857,.008,4.323,4],
  [40606310,11.728,7.29,-.004,5.586,3],
  [40606311,39.01,7.17,.005,6.243,9],
  [40606314,65.535,7.42,.003,6.243,16],
  [40606315,17.516,7.414,.002,5.781,4],
  [40606316,76.309,7.572,.004,6.137,18],
  [40606317,37.898,7.321,-.012,6.4,9],
  [40606318,30.486,9.17,.001,6.496,7],
  [42311948,10.418,6.246,turn+.022,4.778,3],
  [40606313,18.184,8.093,-.024,5.792,4],
  [42311947,13.61,10.43,.009,5.991,3],
  [40606312,22.15,10.024,.009,6.421,5]
]

export function buildNorthStreet(shop,ways){
  const ids=[]
  for(const [id,w,d,a,h,n,style,k] of houses){
    const q=ways.get(id)
    if(!q)continue
    range(frame(shop,q.x,q.n,a),w,d,h,n,style,k)
    ids.push(id)
  }
  // Keep the two L-shaped corner lots open towards their actual courts.
  if(ways.has(40606296)){
    range(frame(shop,-241.205,947.846,.009),29.558,7.508,6.091,7)
    range(frame(shop,-234.996,937.235,.021),17.191,13.545,5.836,4,'hip')
    ids.push(40606296)
  }
  if(ways.has(40606301)){
    range(frame(shop,-276.879,947.463,.002),23.512,7.084,6.136,6)
    range(frame(shop,-282.343,937.924,.011),12.184,11.933,5.726,3,'hip')
    ids.push(40606301)
  }
  return ids
}
