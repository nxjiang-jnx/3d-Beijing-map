import {frame,roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {steps,range,gate,enclosure,mainHall} from './palaceZhaiYuqing.js'
import {well} from './palaceYanxi.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 乾东五所, 天穹宝殿. Palace Museum descriptions of the three courts,
// southeast well pavilions, wooden screens, roof forms and bay counts.
// https://www.dpm.org.cn/explore/building/236577.html
// https://www.dpm.org.cn/explore/building/236542.html
// https://img.dpm.org.cn/Uploads/Picture/dc/8248.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/8397.jpg
// © OpenStreetMap contributors, ODbL. 40632379–413, 639160536–551,
// 40629566–568 and surrounding gate/wall outlines. Verified against the
// June and winter 2025 Beijing-3 ortho, 1_0_-1. Exact positions of the
// wells, connecting wickets, roof pitches and hidden elevations estimated.
// The exterior tablet is reconstructed from the documented three characters.
const B='building',W='wall',G='ground',R='roof'
const plaster=0xe0af98,wood=0x743322,bronze=0x635239,ivory=0xe0d8c7
const yellow=0xdb9b37,green=0x387052,blue=0x1d4551,grey=0xaba397
const pi=Math.PI,turn=pi/2

export const qianDongTrees=[
  [141.26,859.85,7.95,3.94],[178.83,880.15,8.92,4.33],
  [192.368,824.312,9.88,4.176],[214.533,823.317,8.397,3.513],
  [191.038,816.937,7.559,3.122],[212.941,816.633,7.149,2.944],
  [184.7,837.29,9.77,4.532],[223.6,836.809,11.49,4.978],
  [217.2,863.7,7.163,2.85],[223.65,899.149,8.118,2.939]
]

function screenDoor(g){
  const {block}=g
  for(const s of signs)block('base',s*1.173,0,.144,.466,.781,.336,grey,B)
  block('plain',0,0,.417,2.819,.177,2.612,wood,B)
  for(let j=-2;j<=2;j++){
    const u=j*.545
    block('plain',u,0,.621,.437,.198,2.164,0x883524,B)
    for(const k of signs)block('plain',u,k*.118,.792,.343,.038,1.797,0x7c2c18,B)
  }
  block('plain',0,0,2.983,2.959,.285,.191,bronze,B)
  pitchRoof(g,3.122,.766,3.206,3.672,true)
}
function smallGate(g,w,d,H){
  const r=w*.231,eave=H-1.538,top=eave-1.074
  g.block('slab',0,0,.073,w+.21,d+.352,.167,ivory,'road',.908)
  for(const s of signs){
    const x=s*(w/2+r)/2,a=w/2-r
    g.block('base',x,0,.224,a,d-.659,.595,grey,W)
    g.block('plaster',x,0,.817,a,d-.796,top-.829,plaster,W)
    g.block('column',s*r,0,.252,.159,d-.671,top-.245,0xd09b87,B)
    g.block('door',s*(r-.141),.092,.278,.148,r-.039,top-.358,0xd89e7b,B)
    g.block('tie',0,s*(d/2-.402),top,w-.27,.383,.51,0xb5c299,B,w-.27)
    g.block('dougong',0,s*(d/2-.388),top+.478,w-.253,.552,.406,palePaint,B,.942)
  }
  g.block('plain',0,0,top,w-.199,d-.387,.779,wood,B)
  palaceRoof(g,0,0,w+.201,d+.413,eave,1.141,w-d*.557,0,0,false,true)
  screenDoor(frame(g,0,d/2+1.421,0))
}
const palePaint=0xbac6a1

function connectingWall(g,w,d,h,offset){
  const a=offset-1.023,b=offset+1.023
  for(const [l,r] of [[-w/2,a],[b,w/2]])if(r>l)enclosure(frame(g,(l+r)/2,0,0),r-l+.037,d,h)
  gate(frame(g,offset,0,0),2.09,d+.382,h+.576)
}

// Three ranges of differing depth within each compound. The rear court
// is a shallow strip with only a hard-gabled northern range.
function hardGable(g,w,d,H,count,front,tablet){
  const eave=H-Math.min(3.556,d*.314),n=-d/2+.749
  range(g,w,d,eave,H,count,true,false)
  for(const s of signs){
    const u=s*(w-.281)/2
    g.block('base',u,0,.371,.231,d-.489,eave-.461,0xa99f8e,W,1.467)
    g.block('plain',u,n,eave-.921,.264,.281,.392,green,B)
  }
  const step=(w-.651)/count
  if(front){
    // Front and middle courts connect by the central bay.
    g.block('plain',0,-n+.089,.551,step,.121,eave-1.111,wood,B)
    g.block('door',0,-n+.191,.566,step-.174,.106,eave-1.463,0xc48363,B)
    steps(frame(g,0,0,pi),0,-d/2+.136,2.839,.539,3)
  }
  if(tablet){
    const y=eave-1.133
    g.block('plain',0,n-.516,y,2.546,.14,1.266,0x503d29,B)
    g.block('plain',0,n-.611,y+.066,2.437,.086,1.146,0xaa986f,B)
    for(const s of signs){
      g.block('plain',s*1.172,n-.669,y+.07,.047,.034,1.136,bronze,B)
      g.block('plain',0,n-.669,y+.623+s*.55,2.388,.03,.049,bronze,B)
    }
    glyph(g,0,n-.696,y+.615,2.122,.818,'房事敬',0x332c24)
  }
}
function fiveCourts(shop,add){
  const centres=[86.818,115.681,144.714,173.518,201.385]
  const doors=[42576864,42576860,42576872,42576866,42576873]
  for(let k=0;k<5;k++){
    const n=878.926-.138*k,x=centres[k]
    const floor=frame(shop,x,n,-.009)
    floor.block('court',0,0,.09,28.15,54.516,.046,0xc2bbae,G,.576)
    floor.block('path',0,0,.136,1.816,51.283,.018,ivory,'road',.909)
    for(const y of [-19.122,2.25,17.044])floor.block('slab',0,y,.134,13.66,1.337,.027,ivory,'road',.668)
    // The middle courtyard well sits in the open space between the east
    // wing and the south wall, never on top of the rear building.
    well(frame(shop,x+4.856,878.183-.116*k,-.014))
    add(doors[k],-.013,(g,w,d,H)=>smallGate(g,w,d,H))
    add(40632379+k,-.015,(g,w,d,H)=>hardGable(g,w,d,H,5,true,false))
    add(40632389+k,-.013,(g,w,d,H)=>hardGable(g,w,d,H,5,true,k===2))
    add(40632384+k,-.006,(g,w,d,H)=>hardGable(g,w,d,H,5,false,false))
  }
  const eastFacing=[40632395,40632397,40632398,40632400,40632402,40632404,40632406,40632407,40632409,40632413]
  for(let id=40632394;id<=40632413;id++){
    const s=eastFacing.includes(id)?1:-1
    add(id,s*turn-.014,(g,w,d,H)=>range(g,w,d,H-d*.29,H,3))
  }
  for(let id=639160536;id<=639160551;id++){
    const upright=id<=639160545
    add(id,(upright?turn:0)-.013,(g,w,d,H)=>{
      if(upright&&w>9&&id!==639160539&&id!==639160540)
        connectingWall(g,w,d,H,w>15?2.269:2.066)
      else enclosure(g,w,d,H)
    })
  }
  add(685373262,-.01,(g,w,d,H)=>enclosure(g,w,d,H))
}

function glazedGate(g,w,d,H){
  const r=w*.178,edge=H-2.454,f=d/2-.296
  for(const k of signs){
    const u=k*(r+w/2)*.5,a=w/2-r
    for(const [m,b,y,D,c] of [['base',.138,.244,.255,grey],['panel',.382,.453,.114,ivory],
      ['base',.835,.217,.311,ivory],['plaster',1.052,edge-1.052,0,plaster]])
      g.block(m,u,0,b,a,d-.641+D,y,c,W,1.291)
    for(const s of signs){
      g.block('liuli',u+s*(a/2-.092),-f,1.08,.164,.158,edge-1.081,yellow,W)
      g.block('liuli',u,-f,1.178+(s+1)*(edge-1.312)/2,a,.144,.115,yellow,W)
      for(const c of signs){
        const x=u+c*(a/2-.214),h=s<0?1.33:edge-.153
        g.face('liuli',[[x,-f-.078,h],[x-c*.507,-f-.078,h],[x,-f-.078,h-s*.567]],green,W)
        for(let j=0;j<=5;j++){
          const a=j*pi/10
          g.block('liuli',x-.376*c*Math.cos(a),-f-.085,h-.426*s*Math.sin(a),.061,.058,.062,yellow,W)
        }
        g.block('liuli',x-.138*c,-f-.092,h-.152*s,.108,.067,.113,bronze,W)
      }
    }
    g.block('plain',k*r,.041,.327,.126,d-.687,edge-.33,wood,B)
    g.block('door',k*(r-.126),.188,.321,.123,r-.02,edge-.446,0xc38a6d,B)
    for(let i=0;i<7;i++)for(let j=0;j<5;j++)
      g.block('plain',k*(r-.201),.168+(j-2)*.182,.537+i*(edge-.843)/6,.031,.067,.065,yellow,B)
  }
  g.block('plain',0,0,edge,w-.067,d-.558,.271,wood,B)
  for(const x of [-.782,-.251,.251,.782])
    g.block('plain',x,-f-.131,edge+.074,.214,.413,.188,wood,B)
  g.block('tie',0,-f+.026,edge+.278,w,.327,.456,0xd7d99f,B,w)
  g.block('dougong',0,-f,edge+.734,w,.502,.366,0xb6cb9e,B,.771)
  g.block('plain',0,0,edge+.296,w-.062,d-.67,.836,blue,B)
  palaceRoof(g,0,0,w+.309,d+.631,edge+1.191,1.15,w-1.836,0,0,false,true)
  g.block('slab',0,0,.104,2*r+.126,d+.931,.177,palePaint,'road',.753)
  steps(g,0,-d/2-.388,2.421,.275,1)
}

// Bronze censer visible through the axial gate in the museum photograph.
// The five-banded plinth, legs, handles and vented cover use estimated
// profiles. Individual reliefs cannot be resolved in the reference.
function censer(g){
  const aged=0x3c4838,rim=0x746540,light=0x96865c,shadow=0x2c342a
  const course=(z,r,R,h,c,mat='plain',n=20)=>g.drum(mat,0,0,z,r,R,h,c,B,n)
  course(.151,.882,.882,.085,grey,'base')
  course(.236,.853,.684,.116,ivory,'slab')
  course(.352,.712,.647,.066,grey,'base')
  course(.418,.634,.691,.209,ivory,'panel')
  course(.627,.768,.779,.082,grey,'slab')
  for(let j=0;j<20;j++){
    const a=pi*j/10
    g.drum('slab',.671*Math.cos(a),.671*Math.sin(a),.424,.061,.092,.186,ivory,B,6)
  }
  for(let j=0;j<3;j++){
    const a=pi*(j*2/3+.5),x=.393*Math.cos(a),n=.393*Math.sin(a)
    g.drum('plain',x,n,.709,.084,.063,.082,rim,B,8)
    g.drum('plain',x,n,.791,.064,.102,.252,aged,B,8)
  }
  const profile=[
    [.999,.306,rim],[1.046,.418,aged],[1.133,.525,aged],[1.268,.586,aged],
    [1.392,.583,aged],[1.421,.576,rim],[1.468,.536,aged],[1.507,.458,aged],
    [1.534,.468,rim],[1.613,.472,shadow],[1.642,.516,light],[1.689,.504,aged],
    [1.718,.477,rim],[1.748,.415,aged],[1.836,.364,aged],[1.859,.406,rim],
    [1.913,.393,aged],[1.931,.35,rim],[2.256,.344,shadow],[2.283,.412,rim],
    [2.347,.438,aged],[2.391,.542,aged],[2.414,.571,light],[2.49,.489,aged],
    [2.532,.425,rim],[2.577,.428,aged],[2.603,.626,aged],[2.635,.663,rim],
    [2.674,.518,aged],[2.737,.311,aged],[2.832,.123,aged],[2.849,.15,rim],
    [2.903,.126,light],[2.957,.058,aged],[2.997,.089,rim],[3.053,.088,light],[3.126,.003,rim]
  ]
  for(let j=1;j<profile.length;j++){
    const [z,r]=profile[j-1],[top,R,c]=profile[j]
    course(z,r,R,top-z,c)
  }
  for(let i=0;i<16;i++){
    const f=frame(g,0,0,i*pi/8)
    f.block('plain',0,-.344,1.93,.034,.048,.333,aged,B)
    f.block('plain',0,-.525,2.343,.064,.058,.048,rim,B)
    f.block('plain',0,-.648,2.598,.037,.043,.059,light,B)
    f.band('plain',[0,-.652,2.63],[0,-.319,2.733],.018,rim,B)
    f.band('plain',[0,-.319,2.733],[0,-.112,2.824],.018,rim,B)
  }
  for(const s of signs){
    const handle=[[.476,1.472],[.622,1.515],[.68,1.867],[.714,1.928],[.824,1.958],[.901,1.904]]
    for(let j=1;j<handle.length;j++){
      const [x,h]=handle[j-1],[X,H]=handle[j]
      for(const k of signs){
        g.band('plain',[s*x,k*.044,h],[s*X,k*.044,H],.072,aged,B)
        const z=k<0?0:.072
        g.quad('plain',[[s*x,-.044,h+z],[s*x,.044,h+z],[s*X,.044,H+z],[s*X,-.044,H+z]],rim,B)
      }
    }
    g.drum('plain',s*.896,0,1.859,.041,.059,.102,rim,B,8)
  }
}

function sanctuary(shop,add){
  shop.block('court',204.143,826.211,.087,48.341,38.418,.047,0xbcb5a9,G,.598)
  shop.block('path',203.728,821.661,.138,2.114,20.167,.018,ivory,'road',1.054)
  add(40629566,-.008,(g,w,d,H)=>{
    const top=H-3.794
    mainHall(roofKit(g,.551),w,d,top,3.216,.943,5,1,false,false,1,{porch:1.231})
    steps(g,0,-d/2+.625,4.559,.943,5)
    const n=-d/2+.714
    g.block('plain',0,n,top-2.254,1.122,.129,1.868,bronze,B)
    g.block('plain',0,n-.083,top-2.18,.976,.067,1.72,0x1d293a,B)
    for(const [i,ch] of [...'天穹寶殿'].entries())
      glyph(g,0,n-.124,top-.718-i*.399,.413,.382,ch,0xc8ab70)
    for(let j=0;j<=5;j++){
      const x=(j/5-.5)*(w-2.896)
      g.drum('base',x,-d/2+.916,.942,.337,.293,.192,ivory,B,10)
      g.drum('column',x,-d/2+.916,1.13,.208,.201,top-1.985,0xca8568,B,12)
    }
  })
  for(const k of signs)add(k<0?40629567:40629568,-k*turn-.009,(g,w,d,H)=>range(g,w,d,H-2.952,H,3))
  for(const id of [42623413,42623415,42623416])add(id,-.011,glazedGate)
  add(42623412,turn-.011,(g,w,d,H)=>gate(g,w,d,H,true))
  for(const id of [685368841,685368842,685368843,685368844,685368861,685368862])
    add(id,(id===685368862?turn:0)-.01,(g,w,d,H)=>enclosure(g,w,d,H))
  censer(frame(shop,203.723,822.957,-.011))
}

export function buildQianDong(shop,ways){
  const ids=[]
  function add(id,angle,fn){
    const a=ways.get(id)
    if(!a)return
    const u=Math.cos(angle),v=Math.sin(angle)
    const span=(c,s)=>{
      const line=a.p.map(([x,n])=>x*c+n*s)
      return Math.max(...line)-Math.min(...line)
    }
    const height=Number(a.t?.height)||(id===40629566?10.438:id===40629567||id===40629568?8.044:a.t?.building==='wall'?5:7)
    fn(frame(shop,a.x,a.n,angle),span(u,v),span(-v,u),height)
    ids.push(id)
  }
  if(ways.has(40632389))fiveCourts(shop,add)
  if(ways.has(40629566))sanctuary(shop,add)
  return ids
}
