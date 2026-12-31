import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,templeRoof,stoneStairs,archedBay} from './eastNorthTemple.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 琉璃阁和东西配殿. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://new.qq.com/rain/a/20221207A0386H00
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223383871C
// https://hk.crntt.com/doc/1072/6/5/1/107265193.html
// https://sdxw.iqilu.com/share/YS0yMS0xNzQ1MDU5Mg==.html
// https://www.sina.cn/news/detail/5357764436296151.html
// https://m.toutiao.com/item/7598028507272331819/
// https://www.douyin.com/video/7706286208276690299
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',G='ground',W='wall',R='roof'
const rows=[
  [45,-648.285,2161.153,7.246,4.244,4.551,3.304,1.046,2,[1]],
  [48,-625.589,2140.494,10.175,3.48,5.245,3.119,0.884,3,[1]],
  [49,-639.291,2127.164,12.11,4.403,4.726,3.304,1.079,3,[1]],
  [51,-643.421,2101.18,8.991,3.808,4.693,3.119,0.953,2,[1]],
  [52,-618.755,2097.355,17.504,5.415,4.704,3.119,1.294,5,[2]],
  [73,-676.04,2127.75,13.08,13.38,-0.004,0]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
const halls=[
  [42,-686.149,2169.947,16.05,5.986,0.01,4.342,1.771,3,"grey","garden",""],
  [43,-672.69,2143.43,30.241,10.299,-0.002,6.472,2.134,5,"amber","glazed","琉璃阁"],
  [44,-654.021,2169.713,30.083,6.277,-0.019,4.395,1.843,7,"grey","garden",""],
  [46,-626.164,2173.53,18.868,9.471,0.033,4.966,2.635,3,"grey","garden",""],
  [47,-637.64,2152.385,20.182,6.715,1.569,4.473,1.951,5,"grey","garden",""],
  [50,-648.169,2132.465,43.841,7.104,1.584,4.543,2.048,11,"green","garden",""],
  [50,-660.089,2114.043,16.47,7.315,0.013,4.58,2.1,3,"green","garden",""],
  [72,-675.754,2114.229,14.577,7.495,-0.028,5.091,2.203,3,"amber","gate","华严清界殿"],
  [74,-701.115,2132.409,43.629,6.408,1.568,4.418,1.875,11,"green","garden",""],
  [74,-690.466,2114.463,14.236,7.624,-0.003,4.636,2.177,3,"green","garden",""]
]
export const eastLiuLiPavilionTrees=[
  [-714.441,2176.33,8.114,2.951],
  [-705,2111,8.12,3.3],
  [-642,2111,10.12,3.91],
  [-662,2159,9.9,3.87],
  [-688,2155,9.4,3.27]
]
// A two-storey, triple-eaved hall. The glazed niches are represented by
// separate low-relief tiles. The count follows the documented total of
// 1,424. Their allocation to individual bays is an estimate.
function glazedHall(shop,x,n,w,d,a){
  const f=frame(shop,x,n,a),gold=0xba9046,teal=0x357562
  f.block('base',0,0,.071,w-.748,d-.553,.816,0xc8beb0,B,1.544)
  for(let l=0;l<2;l++){
    const z=l?8.344:.887,H=l?4.622:5.624,L=w-(l?3.221:1.557),D=d-(l?2.865:1.534)
    f.block('plain',0,0,z-.22,L,D,H+.224,0xa77840,W)
    for(let i=0;i<4;i++){
      const short=i%2,g=frame(f,0,0,i*Math.PI/2),v=-(short?L:D)*.5
      const width=short?D:L,bays=short?1:5,pitch=width/bays
      for(const [t,col] of [[0,teal],[.172,gold],[.696,teal],[.729,gold],[.875,teal],[.948,gold]])
        g.block('plain',0,v,z+H*t,width+.182,.328,.159,col,B)
      for(let j=0;j<bays;j++){
        const u=(j-(bays-1)/2)*pitch,r=short?.924:.916,spring=z+(l?1.51:2.453)
        const rows=l?4:6,columns=short?l?10:11:5,dy=H*.529/rows
        const dx=(pitch*.5-r-.414)/columns
        g.block('door',u,v-.117,z,2*r,.249,spring-z,0x852921,B,1.547)
        g.block('plain',u-pitch/2,v-.082,z,.174,.173,H,teal,B)
        for(const k of signs){
          g.block('plain',u+k*(r+.048),v-.212,z,.214,.183,spring-z,0xd09c56,B)
          for(let q=0;q<columns;q++)for(let m=0;m<rows;m++){
            const p=u+k*(r+.226+dx*(q+.5)),y=z+H*.174+m*dy
            g.block('eastNiche',p,v-.086,y,dx-.026,.123,dy-.03,(q+m)%2?0xf5eacc:0xfffada,B)
            g.block('plain',p,v-.149,y+.037,dx*.699,.057,.051,0x8b704a,B)
          }
        }
        const at=(i,off)=>[u+r*Math.cos(i*Math.PI/18),v-off,spring+r*Math.sin(i*Math.PI/18)]
        for(let q=0;q<18;q++){
          const p=at(q,.217),t=at(q+1,.217)
          g.face('plain',[[u,v-.216,spring],p,t],0x852921,B)
          g.band('plain',at(q,.259),at(q+1,.259),.217,0xdaad6a,B)
        }
      }
      for(let j=0;j<Math.round(width/.507);j++)
        g.block('plain',-width/2+.253+j*.507,v-.147,z+H-.641,.268,.526,.594,teal,B)
      if(l)for(let j=0;j<=Math.round(width/1.125);j++){
        g.block('plain',-width/2+j*width/Math.round(width/1.125),v-.474,z-.131,.157,.158,.914,teal,B)
      }
      if(l)g.block('plain',0,v-.474,z+.481,width+.236,.194,.153,0x528774,B)
    }
  }
  f.block('plain',0,0,6.051,w-2.181,d-2.254,2.163,0x386e56,B)
  f.block('plain',0,0,8.007,w-1.748,d-1.914,.337,0xbb8f49,B)
  templeRoof(f,w,d,6.472,.897,'green',w-2.462,d-2.418)
  f.block('plain',0,0,12.915,w-3.618,d-3.881,1.622,0x46765a,B)
  templeRoof(f,w-1.551,d-1.436,12.91,.823,'amber',w-3.871,d-4.064)
  templeRoof(f,w-1.658,d-1.757,14.491,2.134,'amber',w-5.113,0,false,true)
  for(const u of [-10.92,-5.46,0,5.46,10.92])stoneStairs(f,u,-d/2+.253,2.965,.88)
  for(const k of signs)stoneStairs(frame(f,0,0,k*Math.PI/2),0,-w/2+.341,2.791,.884)
}

// Eight facets instead of a square hip. The roof centre and orientation
// are those of the original octagonal ring, OSM way 478550177.
function sevenBuddhas(shop){
  const f=frame(shop,-676.04,2127.75,.088),ratio=Math.tan(Math.PI/8)
  f.drum('base',0,0,.069,6.363,6.358,.652,0xc5bdb0,B,8)
  for(let level=0;level<2;level++){
    const r=level?4.826:6.566,b=level?3.71:5.538,e=level?10.786:6.581
    const base=level?7.484:.721,H=e-base,span=2*ratio*b
    const rise=level?2.895:1.665,end=level?.158:3.615
    for(let j=0;j<8;j++){
      const g=frame(f,0,0,j*Math.PI/4)
      g.block('plain',0,-b+.618,base,span-.319,.488,H,0x912b22,W)
      if(!level)g.block('base',0,-b+.526,base,span-.105,.287,.973,0xa18b72,W,1.512)
      for(let i=0;i<3;i++){
        const u=(i-1)*span/3,v=u-span/6,side=j%2&&!level
        g.drum('plain',v,-b,base,level?.137:.166,level?.127:.144,H-.392,0x992920,B,12)
        g.block('lattice',u,-b+.318,base+H*.266,span/3-.261,.202,H*.352,0x8f3b25,B,.622)
        if(!level&&!side)g.block('door',u,-b+.218,base,span/3-.28,.148,1.584,0x922a24,B,.737)
        g.block('eastFrieze',u,-b-.023,base+H*.694,span/3-.164,.189,H*.162,0xffdfa1,B)
      }
      for(const t of [.673,.861,.905,.947])g.block('plain',0,-b,base+H*t,span+.062,.336,.139,t===.905?0x285853:0x4a5664,B)
      const at=(x,t,dz=0)=>{
        const v=r+(end-r)*t
        return [x*v*ratio,-v,e+rise*(.481*t+.519*t*t)+.507*Math.abs(x)**4*(1-t)**3+dz]
      }
      const line=t=>Array.from({length:17},(_,i)=>[at(i/8-1,t),i/6,t*1.96])
      g.grid('glaze',[0,.102,.244,.466,.679,.846,1].map(line),0xffdbb8,R)
      for(let i=0;i<16;i++){
        const a=i/8-1,c=(i+1)/8-1
        g.band('plain',at(a,0),at(c,0),.107,0xc69445,R)
        g.quad('rafter',[at(a,0,-.166),at(c,0,-.166),at(c,.39,-.275),at(a,.39,-.275)],0x913f2b,R)
      }
      for(let i=0;i<8;i++)g.band('plain',at(1,i/8,.089),at(1,(i+1)/8,.089),.159,0xdba046,R)
    }
  }
  f.drum('plain',0,0,13.478,.455,.308,.368,0xcea35e,R,12)
  f.drum('plain',0,0,13.846,.303,.179,.703,0xd4aa54,R,12)
  stoneStairs(f,0,-5.884,2.612,.731)
}

function huaYan(shop,x,n,w,d,a){
  const f=frame(shop,x,n,a)
  f.block('base',0,0,.067,w-.428,d-.239,.475,0xbdb8ae,B,1.154)
  archedBay(f,0,d-2.311,w-1.953,.542,4.782,1.145,3.212,true)
  for(const k of signs){
    for(let i=0;i<25;i++)f.block('plain',k*(1.271+i*.206),-d/2+1.105,.613,.051,.141,3.652,0x8c231a,W)
    f.block('eastFrieze',0,k*(d/2-1.033),4.237,w-1.637,.528,.862,0xfff7da,B,3.771)
  }
  templeRoof(f,w,d,5.091,1.246,'amber',w-2.77,d-2.971)
  f.block('plain',0,0,5.783,w-2.539,d-2.89,1.975,0x97281e,B)
  for(const k of signs){
    for(let j=-3;j<=3;j++)f.block('lattice',j*1.657,k*(d/2-1.422),6.246,1.479,.149,.872,0xac7251,B,.674)
    f.block('plain',0,k*(d/2-1.429),7.165,w-2.134,.527,.657,0x255859,B)
  }
  templeRoof(f,w-.537,d-.391,7.821,2.203,'amber',w-4.837,0,false,true)
  f.block('plain',0,-d/2+.948,6.329,.968,.28,1.674,0x2c4069,B)
  for(const [i,ch] of [...'華嚴清界'].entries())glyph(f,0,-d/2+.79,7.702-i*.336,.339,.294,ch,0xe6ad58)
  stoneStairs(f,0,-d/2+.117,3.484,.543)
}
export function buildEastLiuLiPavilion(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [id,...hall] of halls){
    if(id===43)glazedHall(shop,...hall)
    else if(id===72)huaYan(shop,...hall)
    else gardenHall(shop,...hall)
  }
  sevenBuddhas(shop)
  shop.block('slab',-675.177,2127.394,.084,38.704,19.104,0,0xbfb5a8,G,1.874)
  const boundary=frame(shop,-670.012,2176.528,-.002)
  boundary.block('base',0,0,.091,68.133,1.182,1.097,0x867d71,W,1.714)
  boundary.block('plain',0,0,1.188,68.129,1.064,3.947,0xab3429,W)
  pitchRoof(boundary,68.548,1.941,5.135,5.856)
}
