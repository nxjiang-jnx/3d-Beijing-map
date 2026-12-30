import {frame,roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'
import {pitchRoof} from './palaceChaofang.js'
import {plane,signs} from './palaceSurface.js'

// 故宫博物院《奉先殿》, bay counts, types of doors and windows, the 40 × 12 m
// terrace and the ritual furnishings, the south store and the east court.
// https://www.dpm.org.cn/explore/building/236430.html
// https://img.dpm.org.cn/Uploads/Picture/2021/11/01/s617f4ed051855.jpg
// https://img.dpm.org.cn/Uploads/Picture/2021/11/01/s617f4ed042f53.jpg
// © OpenStreetMap contributors, ODbL. 685500166–178 and 685500213–229
// separate the stone platforms, stairs, lower skirts and upper hips.
// 42623346, 42623347, 42623349 give the three hoods of the south gate.
// December 2025 Beijing-3, tile 1_0_-1. Eave heights, unobserved sides,
// glazing, sculpted details and the service ranges are approximations.

const B='building',W='wall',R='roof',stone=0xd9d3c9,light=0xf1ecdf,grey=0xa7a19a
const red=0xa22f22,dark=0x4f231d,plaster=0xe7b9aa,green=0x3b6057
const gilt=0xe3b465,pale=0xf5deb8,angle=-.01415,turn=Math.PI/2
const deck=2,front=-14.569,apron=front-12

// Crown groups in the two 2025 courtyard views. The south entry and
// the centre stair are clear. Individual stems and heights are inferred.
export const fengxianTrees=[
  [160.1,600.2,8.6,3.103],[160.54,609.57,10.143,3.168],[169.708,609.615,12.322,4.621],
  [197.806,609.043,11.68,4.313],[206.512,609.43,10.544,3.727],[208.14,602.411,9.65,3.461],
  [160.542,584.024,8.229,3.339],[160.181,568.415,7.1,2.632],[205.928,579.771,8.349,3.211]
]

function terrace({block},w,d){
  block('base',0,0,.051,w-.112,d-.112,.42,grey,B,2.636)
  block('base',0,0,.471,w,d,.187,stone,B,1.771)
  block('panel',0,0,.658,w-.246,d-.246,.842,stone,B,1.409)
  block('base',0,0,1.5,w-.063,d-.063,.274,stone,B,2.153)
  block('path',0,0,1.774,w,d,.226,light,B,1.143)
}

function flight(g,w,run,imperial=false){
  const {block,quad}=g,carved=imperial?w*.364:0
  const n=11,step=run/n
  for(let j=0;j<n;j++){
    const h=deck-j*(deck-.117)/n
    block('base',0,-(j+.5)*step,.074,w,step,h-.104,0x797774,B,2.544)
    block('slab',0,-(j+.5)*step,h-.03,w,step,.03,0xaaa7a2,B,1.544)
  }
  const p=(x,t,r)=>[x,-run*t,deck-(deck-.117)*t+r]
  for(const s of signs){
    const a=s*w/2,b=a+s*.364
    quad('slab',[p(a,0,.21),p(a,1,.21),p(b,1,.21),p(b,0,.21)],light,B,3.2)
    quad('base',[[b,0,.078],[b,-run,.078],p(b,1,.21),p(b,0,.21)],stone,B,2.245)
    quad('base',[[a,-run,.078],[b,-run,.078],p(b,1,.21),p(a,1,.21)],grey,B)
    balustrade(g,p(a+s*.182,0,.179),p(a+s*.182,1,.179))
    if(imperial){
      const u=s*carved/2,v=u+s*.11
      quad('panel',[p(u,0,.235),p(u,1,.235),p(v,1,.235),p(v,0,.235)],light,B,2)
    }
  }
  if(imperial)quad('carving',[p(-carved/2,1,.207),p(carved/2,1,.207),
    p(carved/2,0,.207),p(-carved/2,0,.207)],light,B)
}

// Bronze water vessels flank the central relief in the front photograph.
function cauldron({drum,grid},x){
  const y=apron-.986
  drum('base',x,y,.095,.614,.557,.286,stone,B,16)
  const rings=[[.512,.381],[.686,.561],[.802,.938],[.817,1.299],
    [.786,1.405],[.856,1.453],[.856,1.546],[.709,1.546],[.648,1.191]]
  grid('bronze',rings.map(([r,z])=>Array.from({length:25},(_,i)=>{
    const t=Math.PI*i/12
    return [[x+r*Math.cos(t),y+r*Math.sin(t),z],i/8,z]
  })),0x6daca1,B)
  drum('plain',x,y,1.132,.649,.649,.059,0x263635,B,24)
}

function instruments({drum,block,face},k){
  const x=k*15.421,y=apron+2.165
  block('slab',x,y,deck,2.012,2.012,.183,light,B,1.006)
  for(const [z,a,b,h] of [[.183,.644,.583,.131],[.314,.397,.386,.741],[1.055,.51,.553,.109]])
    drum('base',x,y,deck+z,a,b,h,stone,B,12)
  if(k<0){
    drum('bronze',x,y,deck+1.164,.433,.433,.435,0xa99e73,B,18)
    for(const s of signs)drum('bronze',x+s*.514,y,deck+1.176,.144,.144,.292,gilt,B,10)
  }else{
    const p=t=>[x+.717*Math.cos(t),y+.475*Math.sin(t),deck+1.694+.534*Math.sin(t)]
    for(let j=0;j<20;j++)face('plain',[[x,y,deck+1.694],p(j*Math.PI/10),
      p((j+1)*Math.PI/10)],light,B)
    drum('plain',x,y,deck+1.694,.018,.016,.477,0x684c34,B,7)
  }
}

function moonPlatform(g){
  terrace(frame(g,0,front-6,0),40,12)
  flight(frame(g,0,apron,0),4.69,4.548,true)
  for(const k of signs){
    flight(frame(g,k*7.277,apron,0),3.915,3.515)
    flight(frame(g,k*20,front-4.944,k*turn),3.59,3.994)
    cauldron(g,k*3.914)
    instruments(g,k)
    for(const [a,b] of [[2.75,4.921],[9.597,19.828]])balustrade(g,[k*a,apron+.153,deck],[k*b,apron+.153,deck])
    for(const [a,b] of [[.147,4.874],[9.233,11.936]])balustrade(g,
      [k*19.828,apron+a,deck],[k*19.828,apron+b,deck])
  }
}

// The outer two bays each side face small open terraces. Only the
// centre strip in the mapped gap has a roof (685500219, ridge N–S).
function connector(g){
  const {block}=g
  terrace(g,12.217,6.148)
  block('plaster',0,0,deck,9.95,9.336,6.88,plaster,W)
  block('base',0,0,deck,10.08,9.286,.796,stone,W,2.122)
  block('tie',0,0,8.318,10.67,9.379,.566,pale,B,3.061)
  pitchRoof(frame(g,0,0,turn),9.534,12.217,9,11,true)
}

function flankingTerrace(g,k){
  terrace(g,k<0?14.152:11.894,6.148)
  const x=k*(k<0?7.076:5.947)
  flight(frame(g,x,0,k*turn),2.764,3.816)
  for(const s of signs)balustrade(g,[x-k*.18,s*1.758,deck],[x-k*.18,s*3.022,deck])
}

// Original line work after the museum's close view. Put the two columns
// of lettering on the blue ground, forward of the upper bracket arms.
function nameplate({block,quad}){
  const y=-10.781,z=11.763
  block('plain',0,y+.411,z+.251,2.082,1.013,2.42,dark,B)
  block('plain',0,y-.07,z,2.309,.291,2.884,0xa7552c,B)
  block('plain',0,y-.232,z+.189,1.997,.084,2.529,0x1c4181,B)
  for(const s of signs){
    block('ridge',s*1.012,y-.287,z-.065,.293,.257,3.034,0xf2c678,B)
    for(const h of [.083,2.783])block('ridge',0,y-.301,z+h-.136,h>2?3.13:2.023,.314,.271,pale,B)
  }
  const lines=[
    [[2,2,8,2],[2.5,3.2,7.5,3.2],[.8,4.5,9.3,4.5],[5,.5,4,4.3,.7,7],[6.3,4.1,7.8,5.8,9.5,6.6],[3,6.1,7,6.1],[2,7.8,8,7.8],[5,5.4,5,9.6]],
    [[3,1.7,1.6,4.3],[2.8,2.9,8,2.9],[5,.4,5,5.1],[.9,5.2,9,5.2],[4,5.3,3.1,7.7,.8,9.3],[6,5.4,6,8.8,8.7,8.8,9,7.6]],
    [[2,1.1,1.8,6.8,.7,9.1],[2,1.4,5.3,1.4,5.2,3.2,2,3.2],[2,4.8,5.2,4.8],[3,3.8,3,6.7],[4.5,3.7,4.5,6.6],[2,6.7,5.4,6.7],[3.3,7.5,2.1,9.3],[4.3,7.6,5.3,9.1],[5.7,3.9,6.6,1.2,8.1,1.2,8.1,3.3,9.5,3.3],[6,5,8.6,5,7.4,7.7,5.8,9.4],[6.4,5.8,7.4,7.8,9.4,9.4]]
  ]
  const script=[
    [[5,.4,3,3.1,3.6,4.1,4.9,2.4,5,.4,5.2,8.9,4.1,9.7,2.9,9],[5.1,3,6.7,4.1],[5,4.5,3.4,5.6,5,6.4]],
    [[3.2,.3,6.4,1.5,5,2.4,5,7.8,8,9.3],[5,2.9,3.4,4,5,4.3],[5,5.7,3.4,6.5,5,6.6]],
    [[4.8,.5,3.2,1.4,3.2,2.3,4.8,2.7,5,7.6,8.3,9.2],[5,1.5,6.7,1.9],[5,3.1,3,4.2,2.7,3.5],[5,4.2,2.7,5.2],[4.8,7.1,3.1,7.8]]
  ]
  for(const k of signs)for(let j=0;j<3;j++){
    const p=(x,h)=>[k*.434+(x-5)*.066,y-.286,z+2.542-h*.068-j*.757]
    for(const line of (k<0?lines:script)[j])for(let i=0;i<line.length-2;i+=2){
      const a=line[i],b=line[i+1],c=line[i+2],d=line[i+3]
      const t=.457/Math.hypot(c-a,d-b),u=t*(c-a),v=t*(d-b)
      quad('plain',[p(a-v,b+u),p(a+v,b-u),p(c+v,d-u),p(c-v,d+u)],gilt,B)
    }
  }
}

const posts=[-24.1,-19.256,-14.283,-8.827,-3.226,3.226,8.827,14.283,19.256,24.1]
function elevation(g,side,rear){
  const {band,block,drum}=g,pt=plane(0,0,side),long=side%2===0
  const half=rear?7.814:12.707
  const axes=long?posts:rear?[-half,0,half]:[-half,-6.371,0,6.371,half]
  const b=long?half:posts[9]
  const panel=(m,l,r,z,h,d,c,t=1)=>band(m,pt(l,b+d,z),pt(r,b+d,z),h,c,B,t)
  for(let i=0;i<axes.length-1;i++){
    const a=axes[i],e=axes[i+1],w=e-a
    const [x,n]=pt(a,b,0)
    drum('base',x,n,deck,.393,.357,.226,light,B,10)
    drum('column',x,n,deck+.226,.267,.24,4.684,0xce927c,B,12)
    drum('cuff',x,n,6.91,.241,.261,.267,pale,B,10)
    const door=!side&&!rear&&i>=2&&i<=6,count=door?6:4,step=(w-.386)/count
    const base=door?2.17:3.316
    panel('plain',a+.13,e-.13,deck,4.783,.016,dark)
    if(!door){
      panel('base',a+.127,e-.127,deck,1.152,.081,stone,2)
      panel('plain',a+.127,e-.127,3.152,.176,.136,red)
    }
    for(let j=0;j<count;j++){
      const u=a+.193+j*step,v=u+step
      panel('plain',u+.016,v-.016,base,6.688-base,.062,red)
      panel('lattice',u+.087,v-.087,3.547,2.451,.087,0xe9d3b5)
      panel('lattice',u+.091,v-.091,6.176,.409,.079,0xe2d0aa)
      if(door){
        panel('plain',u+.067,v-.067,2.29,.868,.089,0x7a251a)
        for(const h of [2.316,3.064])panel('plain',u+.112,v-.112,h,.032,.102,gilt)
        if(i===4)for(const h of [2.427,3.161,4.208,5.308]){
          const r=j<3?v-.203:u+.058
          panel('bronze',r,r+.146,h,.226,.124,0xf7c47b)
        }
      }
    }
    panel('tieLower',a,e,6.729,.472,.191,0xccc4aa)
    panel('tie',a,e,7.201,.541,.227,0xd1dfb9)
    panel('dougong',a,e,7.742,.937,.304,0xd0cdb1,5)
    panel('tie',a,e,8.578,.29,1.232,0xc2ceac)
    for(let j=0;j<5;j++){
      const f=a+j*w/5
      const [x,y]=pt(f,b+.536,0)
      block('plain',x,y,7.853,long?.204:1.39,long?1.39:.204,.207,green,B)
      const [u,v]=pt(f,b+1.097,0)
      block('cuff',u,v,8.06,.289,.241,.237,pale,B)
    }
  }
}

function hall(g,rear){
  const {block}=g,w=rear?51.112:51.823,d=rear?18.625:29.138
  terrace(g,w,d)
  block('plain',0,0,deck,48.192,rear?15.621:25.402,7.082,dark,B)
  for(let s=0;s<4;s++)elevation(g,s,rear)
  for(const k of signs){
    const b=d/2-.148,a=w/2-.148
    balustrade(g,[k*a,-b,deck],[k*a,b,deck])
    if(rear)balustrade(g,[k*.145,b,deck],[k*a,b,deck])
    else balustrade(g,[k*20.12,-b,deck],[k*a,-b,deck])
    balustrade(g,[k*19.886,rear?-b:b,deck],[k*a,rear?-b:b,deck])
  }
  if(rear){
    palaceRoof(g,0,0,w,d,9,5.332,32.356,0)
    return
  }
  block('plain',0,0,8.98,41.871,19.137,6.126,dark,B)
  for(let s=0;s<4;s++){
    const a=s%2?9.564:20.936,b=s%2?20.936:9.564,pt=plane(0,0,s)
    for(const [m,z,h,v,t] of [['tie',12,.66,.129,5.32],['dougong',12.66,1.783,.33,1.107],
      ['tie',14.431,.334,1.19,5.27]])g.band(m,pt(-a,b+v,z),pt(a,b+v,z),h,pale,B,2*a/t)
  }
  nameplate(g)
  const kit=roofKit(g,.632)
  palaceRoof(kit,0,0,w,d,9,3,41.744,18.873,1)
  palaceRoof(kit,0,0,45.823,23.154,15,4.615,22.708,0,1)
}

function service(g,w,d,h,n,flat=false){
  const {block,band}=g,a=(w-.482)/n,b=d/2-.861
  const eave=h-(flat?.332:2)
  block('slab',0,0,.052,w-.148,d-.147,.396,stone,B,1.122)
  block(flat?'base':'plaster',0,0,.448,w-.281,2*b,eave-.57,flat?0xa59e94:plaster,W,3.12)
  block('base',0,0,.448,w-.236,2*b+.126,.916,grey,W,2.188)
  for(const k of signs){
    const top=eave-.681
    block(flat?'plain':'tie',0,k*b,top,w-.241,.335,.486,flat?grey:pale,B,a)
    for(let j=0;j<n;j++){
      const x=(j+.5-n/2)*a,door=j%5===Math.floor(Math.min(5,n)/2)
      const panel=(m,u,v,z,h,f,c,t=1)=>band(m,[x+u,k*(b+f),z],[x+v,k*(b+f),z],h,c,B,t)
      const r=a*.373
      panel('plain',-r,r,door?.458:1.41,top-(door?.837:1.791),.095,flat?0x484844:dark)
      if(!flat){
        panel('lattice',-r+.089,r-.089,1.609,top-2.193,.116,0xe5c6a5,5)
        block('column',x-a/2,k*b,.448,.251,.244,top-.448,0xce9885,B)
        for(let i=1;i<4;i++){
          const u=(i-2)*r/2
          panel('plain',u-.035,u+.035,.449,top-.451,.123,red)
        }
      }
      if(door)block('base',x,k*d/2,.069,2*r,.752,.188,stone,B,1.46)
    }
  }
  if(flat)block('slab',0,0,eave-.184,w,d,.516,0x8e8f88,R,1.83)
  else pitchRoof(g,w,d,eave,h,true)
}

function enclosure(g,w,d,h){
  const {block}=g
  block('base',0,0,.048,w,d-.284,.882,grey,W,2.439)
  block('plaster',0,0,.93,w,d-.396,h-2.064,plaster,W)
  pitchRoof(g,w,d,h-1,h,true)
}

function gateway(g,three){
  const {block,quad}=g
  const centers=three?[-6.624,0,6.624]:[0]
  for(const x of centers){
    const h=three?(x===0?5.71:4.789):4.312,v=three?2.448:1.314
    const a=three?1.675:1.478,edge=three?3.138:2.925
    block('path',x,0,.047,2*edge,2*v+.65,.117,stone,'road',1.256)
    block('plain',x,0,h,edge*2,.998,.378,dark,B)
    if(three)block('plaster',x,0,h+.155,2*edge,1.747,6.863-h-.155,plaster,W)
    quad('plain',[[x-a,-.499,h],[x+a,-.499,h],[x+a,.499,h],[x-a,.499,h]],dark,B)
    for(const k of signs){
      block('base',x+k*(a+edge)/2,0,.163,edge-a,1.896,.654,grey,W)
      block('plaster',x+k*(a+edge)/2,0,.817,edge-a,1.716,h-.612,plaster,W)
      block('column',x+k*a,0,.163,.256,1.915,h-.13,0xd5967d,B)
      block('plain',x+k*(a-.198),.676,.171,.106,1.548,h-.228,red,B)
      block('tie',x,k*.923,h-.029,2*edge,.477,.343,pale,B,3.141)
      for(let i=0;i<7;i++)for(let j=0;j<7;j++){
        const p=(r,t)=>[x+k*(a-.139),.036+i*.217+.05*r,.53+(h-.759)*j/6+.05*t]
        quad('plain',[p(-1,0),p(0,1),p(1,0),p(0,-1)],gilt,B)
      }
    }
    palaceRoof(g,x,0,6.061,2*v,h+.298,1.042,2.62,0)
  }
  if(three){
    for(const k of signs){
      block('base',k*3.312,0,.069,.349,1.896,.748,grey,W)
      block('plaster',k*3.312,0,.817,.349,1.741,6.046,plaster,W)
    }
    pitchRoof(g,19.41,2.58,7,8,true)
  }
}

const walls=[
  [685500202,33.925,2.514,-.006,8],
  [685500204,92.723,2.559,turn-.0014,8],
  [685500198,29.819,1.696,turn-.0087,7],
  [685428154,91.835,2.175,turn-.0096,8],
  [639165635,12.923,2.084,turn-.009,8],
  [685500203,17.744,2.673,-.01,8],
  [685428153,2.121,2.633,-.01,8.1],
  [685500199,57.357,1.794,-.009,7],
  [639165636,26.899,2.089,turn-.0182,8],
  [639165637,76.172,1.68,-.014,8]
]

export function buildFengxian(shop,ways){
  const ids=[]
  function add(id,a,fn){
    const q=ways.get(id)
    if(!q)return
    fn(frame(shop,q.x,q.n,a))
    ids.push(id)
  }
  add(43525082,angle,g=>hall(g,false))
  add(43525086,angle,g=>hall(g,true))
  add(40605609,angle,connector)
  for(const [id,x,k] of [[685500174,171.251,-1],[685500173,196.472,1]]){
    const q=ways.get(id)
    if(!q)continue
    flankingTerrace(frame(shop,x,q.n+(x-q.x)*angle,angle),k)
    ids.push(id)
  }
  if(ways.has(685500211)){
    const {x,n}=ways.get(43525082)??{x:184.771,n:643.23}
    moonPlatform(frame(shop,x,n,angle))
    ids.push(685500211)
  }
  add(685500200,-.0097,g=>gateway(g,true))
  add(43525076,turn-.026,g=>gateway(g,false))
  for(const [id,w,d,a,h] of walls)add(id,a,g=>enclosure(g,w,d,h))
  add(40605606,-.0092,g=>service(g,55.089,10.541,9,13))
  add(40605608,turn-.0038,g=>service(g,12.379,8.658,7,3))
  // The long east buildings have pale utility roofs in both aerials.
  // Split the northern one at its surveyed inward notch.
  add(369969394,turn-.0044,g=>service(g,30.624,9.751,8,7,true))
  add(369969395,turn-.0056,g=>{
    service(frame(g,-13.61,0,0),21.654,9.681,8,5,true)
    service(frame(g,14.981,0,0),18.923,10.327,8,5,true)
    g.block('base',-3.568,-2.086,.062,2.445,5.542,7.934,grey,W,2.323)
    g.block('base',.593,-3.824,.063,5.871,2.518,7.933,grey,W,2.267)
  })
  return ids
}
