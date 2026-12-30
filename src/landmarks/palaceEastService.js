import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {gateway,wall,panel} from './palaceInnerLanes.js'
import {pitchRoof} from './palaceChaofang.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'
import {courtRoof} from './palacePharmacy.js'

// From the three crossings north of Donghuamen to the screen in front
// of the 南三所 forecourt. © OpenStreetMap contributors, ODbL.
// https://www.dpm.org.cn/explore/building/236502.html
// https://www.dpm.org.cn/explore/building/236452.html
// https://commons.wikimedia.org/wiki/File:Forbiddencity_notopen06.JPG
// https://commons.wikimedia.org/wiki/File:Forbiddencity_notopen09.jpg
// The latter is a reference for stepped store fronts and red columns,
// not a confirmed view of 40478700. Do not put a name on that facade.
// Plan, separate return roofs, paint, car bays and tree groups checked
// against Beijing-3 1_0_-1 & 1_0_0 (June and December 2025). Use the
// ground plan for the footprints, not the north-shifted roof pixels.
// Structural heights, joinery, individual posts and materials estimated.
const pi=Math.PI,turn=pi/2,B='building',W='wall',G='ground',R='roof',P='road'
const red=0x863428,wood=0x58382f,stone=0xd9d3c6,ash=0xada69a,grey=0x7f7d75

// Sample only the intermediate stone courses. The deep shadow under
// the coping belongs above the plinth, not on every row of bricks.
function masonry(g,x,n,w,d,z,h,c){
  const rows=Math.max(1,Math.round(h/.526))
  const p=(i,z)=>[x+(i===1||i===2?w:-w)/2,n+(i>=2?d:-d)/2,z]
  for(let i=0;i<4;i++){
    const next=(i+1)%4,size=i%2?d:w
    for(let j=0;j<rows;j++){
      const a=z+j*h/rows,b=z+(j+1)*h/rows
      g.quad('base',[p(i,a),p(next,a),p(next,b),p(i,b)],c,W,size/4.77,.368,j*.427,.113)
    }
  }
  g.quad('plain',[0,1,2,3].map(i=>p(i,z+h)),c,W)
}

function screen(g,w){
  const {block}=g
  block('base',0,0,.065,w+.638,1.658,.522,0xbcb9b3,W,2.33)
  block('panel',0,0,.587,w+.371,1.466,.353,stone,W,2.068)
  block('plain',0,0,.94,w+.284,1.342,.134,0xb5b09f,W)
  block('plaster',0,0,1.074,w,1.083,3.248,0xe2b8ae,W)
  for(const s of signs){
    const f=frame(g,0,0,s<0?0:pi)
    panel(f,0,-.548,1.213,w-.431,2.929,true)
    block('plain',s*(w/2-.05),0,1.024,.198,1.217,3.141,0x9c3d30,W)
  }
  block('plain',0,0,4.229,w+.151,1.217,.135,0x35665b,W)
  block('tie',0,0,4.364,w+.289,1.395,.247,0xd9c8a1,B,3.013)
  block('plain',0,0,4.611,w+.31,1.567,.14,0xbb8337,R)
  pitchRoof(g,w+.537,2.13,4.902,5.942,true)
}

// Each bridge keeps its surveyed flared ends. Profile stations extend
// progressively up to the centre. No box spans the openings below.
function crossing(shop,q){
  const p=q.p
  if(p.length<11)return false
  // 4 and 9 are path nodes at the centre of each abutment. The west
  // bridge is wound in reverse, but all three have the same sequence.
  const west=[p[0],p[1],p[2],p[3]],east=[p[8],p[7],p[6],p[5]]
  const mix=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]
  const section=(edge,t)=>{
    const i=t<.16?0:t<.84?1:2
    const v=(t-[0,.16,.84][i])/[.16,.68,.16][i]
    return mix(edge[i],edge[i+1],v)
  }
  const point=(t,s,h=0)=>[...mix(section(west,t),section(east,t),s),
    .203+.817*Math.sin(t*pi)+h]
  const knots=[0,.08,.16,.245,.33,.415,.5,.585,.67,.755,.84,.92,1]
  for(let j=1;j<knots.length;j++){
    const l=knots[j-1],r=knots[j]
    const line=t=>-.686+.204*Math.sin(pi*t)**6
    shop.quad('slab',[point(l,0),point(l,1),point(r,1),point(r,0)],0xfff9ed,'bridge',1.84,.47,0,l*5.9)
    shop.quad('base',[point(l,0,line(l)),point(l,1,line(l)),point(r,1,line(r)),point(r,0,line(r))],
      0x999388,'bridge',2,.46,0,l*5.9)
    for(const side of [0,1]){
      const sidePt=t=>point(t,side,line(t))
      shop.quad('base',[sidePt(l),sidePt(r),point(r,side),point(l,side)],0xb3aaa1,'bridge')
      shop.quad('slab',[point(l,side,-.112),point(r,side,-.112),point(r,side,.033),
        point(l,side,.033)],0xf8f4ec,'bridge',.568,.095)
    }
  }
  for(const side of [.065,.935]){
    const path=[0,.16,.33,.5,.67,.84,1].map(t=>point(t,side))
    // Place one post at each joint. Keep a single continuous line of
    // side stones even where the parapet turns into the abutment.
    for(const [j,here] of path.entries()){
      const [x,n,z]=here
      shop.block('base',x,n,z-.037,.346,.344,.188,0xc6c3b7,'bridge')
      shop.block('slab',x,n,z+.151,.278,.274,.796,0xe9e4dc,'bridge')
      shop.block('plain',x,n,z+.947,.308,.305,.062,0xeee7d7,'bridge')
      shop.drum('slab',x,n,z+1.009,.118,.163,.074,0xe4ddd1,'bridge',10)
      shop.drum('plain',x,n,z+1.083,.163,.129,.093,0xded8ca,'bridge',10)
      shop.drum('slab',x,n,z+1.176,.129,.067,.043,0xeeeae1,'bridge',10)
      if(!j)continue
      const prev=path[j-1],dx=x-prev[0],dn=n-prev[1],len=Math.hypot(dx,dn)
      const off=(p,h,u)=>[p[0]+u*dn/len,p[1]-u*dx/len,p[2]+h]
      for(const [lo,hi,w] of [[0,.192,.119],[.192,.58,.074],[.784,.887,.094]]){
        for(const k of signs)
          shop.band(hi===.58?'panel':'slab',off(prev,lo,w*k),off(here,lo,w*k),hi-lo,0xe5dfd5,'bridge')
        shop.quad('plain',[off(prev,hi,-w),off(here,hi,-w),off(here,hi,w),off(prev,hi,w)],stone,'bridge')
      }
      for(const t of [.31,.69]){
        const [a,b]=mix(prev,here,t)
        shop.drum('panel',a,b,prev[2]+(z-prev[2])*t+.579,.071,.091,.208,stone,'bridge',7)
      }
    }
  }
  return true
}

function span(shop,a,b,f){
  const [x,n]=a,[u,v]=b,w=Math.hypot(u-x,v-n)
  if(w<.046)return
  f(frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)),w)
}
function walls(shop,ways){
  // Exterior portions of the returns only. Long stretches on 42681358
  // and 42681374 are also the rear wall of a house.
  const line=(id,segments,h,glaze=true)=>{
    const p=ways.get(id)?.p
    if(!p)return
    for(let j=1;j<p.length;j++){
      if(segments&&!segments.includes(j))continue
      span(shop,p[j-1],p[j],(g,w)=>{
        if(glaze)wall(g,w+.031,.859,h)
        else{
          masonry(g,0,0,w+.043,.498,.112,h-.523,0xa7a299)
          g.block('plain',0,0,h-.411,w+.083,.656,.107,grey,W)
          pitchRoof(g,w+.089,.835,h-.152,h+.276)
        }
      })
    }
  }
  for(const id of [41657455,41661988,42681369,42681370])line(id,null,4.05)
  for(const id of [42681361,42681362])line(id,null,3.38)
  line(42681358,[1,2,4,9],3.38)
  line(42681374,[1,2,3],3.38)
  line(42681371,null,3.085,false)
  line(653251437,null,2.862,false)
  const s=ways.get(43519305)
  if(s)span(shop,s.p[0],s.p[1],screen)
}

// Nine unequal bays along the west face. Three stair flights cut
// through the platform, with separate paired door leaves behind a
// continuous deep colonnade. Keep the end masonry and rear blind.
function longStore(g){
  const {block,band,drum}=g
  const xs=[-23.387,-18.633,-13.341,-8.174,-2.99,2.99,8.174,13.341,18.633,23.387]
  const w=48.139,d=17.669,z=1.304,post=-7.035,wallN=-4.924,e=8.063
  block('base',0,0,.088,w+.213,d-.403,z-.296,0xbfb8a8,B,2.49)
  block('path',0,0,z-.208,w+.408,d-.201,.208,stone,B,1.247)
  masonry(g,0,1.18,w-.768,12.208,z,e-z-.163,0xb3ada3)
  block('plain',0,wallN-.132,6.529,w-.585,.278,1.399,wood,B)
  for(const s of signs){
    masonry(g,s*23.533,.881,.652,13.465,z,e-z-.136,0xa8a39a)
    block('plain',s*23.56,.888,e-.622,.679,13.701,.164,grey,W)
    block('plain',0,s*7.301,e-.433,w-.633,.234,.273,wood,B)
  }
  for(let i=0;i<xs.length;i++){
    const x=xs[i]
    drum('base',x,post,z,.424,.387,.264,stone,B,14)
    drum('base',x,post,z+.264,.366,.266,.103,0xb1aba0,B,14)
    drum('column',x,post,z+.367,.24,.209,5.107,0xcc9277,B,14)
    block('plain',x,post,6.562,.735,.62,.288,wood,B)
    block('tie',x,-5.941,6.824,.395,2.943,.601,0xb3a289,B)
    block('cuff',x,post,7.219,.751,.632,.4,0xb6a881,B)
    block('base',x,7.314,z+.291,.496,.206,5.96,0xa49e92,W)
    if(!i)continue
    const l=xs[i-1]+.155,r=x-.155,u=(l+r)/2,pitch=r-l
    const opening=i===2||i===5||i===8
    band('door',[l,wallN-.076,z+.103],[r,wallN-.076,z+.103],5.238,0x997562,B,4)
    for(let j=0;j<4;j++){
      const a=l+pitch*j/4,b=a+pitch/4
      block('plain',a,wallN-.154,z,.109,.163,5.34,red,B)
      for(const [v,H] of [[1.591,1.737],[3.572,1.395],[5.239,1.119]])
        band('plain',[a+.102,wallN-.149,v],[b-.102,wallN-.149,v],H,opening?0x73392f:0x694238,B)
    }
    for(const y of [1.49,3.359,5.066,6.394])block('plain',u,wallN-.174,y,pitch,.182,.131,red,B)
    block('tie',u,post,6.778,pitch+.311,.513,.627,0xabb2a0,B)
    block('dougong',u,post,7.412,pitch+.315,.654,.413,0x9b9680,B,1.16)
    if(opening){
      for(let j=0;j<7;j++)block('slab',u,-8.903-.359*j,.098,pitch+.501,.361,
        (z-.098)*(1-j/7),stone,B,1.315)
      for(const s of signs){
        const x=u+s*(pitch/2+.382)
        g.quad('base',[[x-.149,-8.705,z+.078],[x+.149,-8.705,z+.078],
          [x+.149,-11.373,.204],[x-.149,-11.373,.204]],stone,B,1,2)
        for(const k of signs)g.face('base',[[x+k*.149,-8.705,.107],[x+k*.149,-8.705,z+.078],
          [x+k*.149,-11.373,.204]],ash,B)
      }
    }
  }
  pitchRoof(g,w,d,e,13.648,true)
  for(const s of signs){
    block('ridge',s*(w/2-.188),0,13.601,.491,.474,.471,0xf1bd77,R)
    block('plain',s*(w/2-.085),0,14.062,.225,.289,.429,0xae7135,R)
    const runs=157
    for(let j=0;j<runs;j++){
      const x=(j+.5-runs/2)*w/runs
      block('plain',x,s*8.28,e-.331,.149,1.025,.173,0x824429,R)
    }
  }
}

// Long range immediately inside the east curtain. Its west elevation
// has a deeper timber return. Its east rear is plain along the alley.
function eastRow(g){
  const {block,band,drum}=g
  const w=51.487,d=10.399,z=.548,h=4.837,face=-3.211,post=-4.112
  block('base',0,0,.08,w,d-.385,z-.08,ash,B,2.185)
  masonry(g,0,.571,w-.264,7.564,z,h-z-.144,0x9d9a94)
  const pitch=(w-.745)/15
  for(let i=0;i<=15;i++){
    const x=(i-7.5)*pitch
    drum('base',x,post,z,.173,.166,.123,stone,B,8)
    drum('column',x,post,z+.123,.126,.116,3.542,0xba836d,B,8)
    if(i===15)break
    const u=x+pitch/2,l=x+.157,r=x+pitch-.157,entry=i%4===1
    if(entry){
      band('door',[l,face-.044,z],[r,face-.044,z],3.671,0xab8572,B,2)
      block('slab',u,-5.265,.113,pitch-.438,.535,.197,stone,B,1.273)
    }
    band('lattice',[l,face-.071,1.616],[r,face-.071,1.616],2.174,0xbeb7ad,B,3)
    for(let j=0;j<=3;j++)block('plain',l+(r-l)*j/3,face-.082,1.522,.071,.11,2.369,wood,B)
    for(const v of [1.508,3.784])block('plain',u,face-.093,v,r-l+.181,.184,.112,wood,B)
  }
  block('plain',0,post,4.153,w-.421,.341,.584,wood,B)
  block('tie',0,post-.16,4.276,w-.489,.084,.31,0xaea088,B,pitch)
  courtRoof(g,w,d,h,2.474,0x747573,0x555857)
}

// No roof spans the northeast corner of the L plan 419838326.
// The east return abuts the south ridge, retaining the narrow alley
// rather than filling the 23.8 x 9.4 m bounding rectangle.
const rows=[
  [419838308,338.71,310.43,18.56,8.193,turn-.015,3.787,1.813,5,[1,3]],
  [419838326,346.47,295.392,23.31,4.297,pi-.022,3.39,.942,7,[1,3,5]],
  [40544235,355.52,286.631,21.055,6.717,-.024,3.652,1.361,6,[1,4]],
  [40544874,359.199,271.472,20.718,12.743,-turn-.018,4.62,2.858,5,[2]],
  [40544237,357.073,247.512,19.872,5.872,pi-.009,3.449,1.206,5,[2]],
  [40544236,355.48,254.928,21.353,6.887,pi-.013,3.604,1.598,6,[1,4]],
  [40544234,340.622,271.011,38.747,6.145,turn-.016,4.021,1.479,11,[2,5,8]],
  [40544239,327.178,274.279,15.113,5.418,-.019,3.39,1.243,4,[1,3]],
  [40544240,327.388,262.589,15.968,5.987,pi-.017,3.448,1.281,5,[1,3]],
  [40544233,308.1,249.982,11.744,7.245,pi-.023,3.566,1.599,3,[1]],
  [40585918,342.056,168.266,22.458,7.694,pi-.008,3.817,1.618,6,[1,4]],
  [40585919,342.204,185.771,16.661,5.759,.009,3.434,1.284,5,[2]]
]

function openCourt(shop,ways){
  const q=ways.get(479246590)
  if(q)shop.horizontal('court',q.p.slice(0,-1),.123,0xbab2a9,G,1.09)
  const {block}=shop
  for(const id of [42686779,42686780]){
    const p=ways.get(id)?.p
    if(p)shop.horizontal('path',p.slice(0,-1),.131,0xd5cdc2,P,1.313)
  }
  for(const id of [649255105,649255109,649454402,649454403,649454404]){
    const p=ways.get(id)?.p
    if(p)shop.horizontal('grass',p.slice(0,-1),.128,0xd0d8bc,'green',3.92)
  }
  for(const id of [41661989,649255106,649255107,649255108,649255110,649255111,
    649255112,649255113,944276173]){
    const p=ways.get(id)?.p??[]
    for(let i=1;i<p.length;i++)span(shop,p[i-1],p[i],(g,w)=>{
      g.block('path',0,0,.134+(id%7)*.003,w+.271,id===41661989?4.73:1.482,.017,stone,P,1.179)
    })
  }
  // White parking markings follow the mapped vehicle aisles and the
  // rows actually visible in 2025. Deliberately leave the centre clear.
  for(const [x,n,count,sign] of [[296.72,301.37,12,1],[297.01,300.79,12,-1],
    [299.61,286.03,6,1],[299.82,285.55,6,-1],[299.944,276.818,6,-1],
    [299.953,267.634,6,-1],[261.19,300.464,6,1],[261.21,300.061,6,-1],
    [261.171,288.721,6,1],[261.43,279.248,6,-1],[261.31,264.77,6,-1]]){
    const f=frame(shop,x,n,-.021),pitch=2.429
    f.block('plain',pitch*count/2,0,.155,pitch*count,.074,0,0xded9cf,P)
    for(let i=0;i<=count;i++)
      f.block('plain',pitch*i,sign*2.216,.159,.086,4.419,0,0xe2dbcf,P)
  }
  block('path',285.817,286.98,.131,7.888,82.456,.017,0xc7bcb0,P,1.134)
  for(const x of [278.59,285.36,292.186]){
    const f=frame(shop,x,233.55,-.024)
    f.block('path',0,0,.158,x===285.36?5.885:4.631,19.277,.029,0xdad1c2,P,1.192)
  }
  // The west end of the long store is adjacent to the shaded walkway.
  block('path',346.684,213.893,.111,3.868,47.559,.022,0xc2b7ac,P,1.073)
  block('path',347.133,177.768,.112,16.156,2.127,.025,0xbfb4a5,P,1.132)
}

export const serviceTrees=[
  // The three bridge heads and their approaches stay open. Summer crowns
  // reach the outer stone rails. The winter image leaves a gap to the east.
  [269.88,211.54,11.35,4.06],[273.22,208.08,10.79,3.61],
  [277.54,202.25,12.36,4.61],[275.14,194.27,10.95,4.12],
  [271.78,224.15,11.87,4.45],[271.01,232.69,12.34,4.48],
  [265.7,239.1,11.16,4.08],[263.31,211.55,10.88,4.27],
  [294.13,202.02,11.31,4.08],[298.84,208.36,11.75,4.11],
  [300.95,226.37,10.44,3.97],[305.01,236.1,11.95,4.45],
  [296.26,192.97,12.16,4.4],[304.59,197.23,10.87,4.0],
  [268.12,337.22,7.372,3.699],[273.875,328.863,7.648,3.394],
  [267.754,319.73,8.81,3.65],[274.585,313.708,7.477,3.776],
  [299.142,319.25,7.53,3.32],[300.244,329.611,7.334,3.193],
  [302.813,340.623,7.17,3.41],[313.373,335.18,7.48,3.439],
  [320.182,339.432,8.606,3.603],[330.322,339.714,9.428,4.127],
  [333.6,324.718,7.953,3.715],[341.772,346.909,8.974,3.973],
  [314.136,346.982,7.533,3.364],[261.763,354.49,6.974,3.104],
  [252.664,357.761,7.729,3.471],[242.633,361.797,7.615,3.006],
  [310.771,357.99,7.521,3.839],[320.179,358.555,7.17,3.066],
  [336.449,356.415,7.768,3.068],[348.454,312.118,6.228,2.647],
  [329.553,309.381,8.494,3.785],[329.35,300.364,8.663,3.877],
  [313.871,286.96,7.639,3.578],[319.481,283.9,8.121,3.549],
  [331.02,282.34,7.928,3.224],[322.331,268.818,8.048,4.083],
  [333.339,268.202,7.687,3.602],[322.511,256.454,7.311,3.127],
  [348.777,277.698,7.983,4.033],[348.34,265.812,7.594,3.743],
  [346.64,301.063,5.74,2.248],[307.881,258.452,7.177,3.425],
  [270.151,250.424,7.321,3.541],[273.186,238.049,8.072,3.879],
  [298.424,238.63,7.039,3.594],[337.014,177.291,6.955,2.712]
]

export function buildEastService(shop,ways){
  const ids=new Set()
  if(!ways.has(42681366))return ids
  for(const row of rows)if(ways.has(row[0])){
    tiledRange(shop,row)
    ids.add(row[0])
  }
  if(ids.has(419838326))serviceRoom(shop,354.994,299.839,6.552,4.478,
    pi-.019,3.863,0xc2bba7)
  for(const [id,angle,fn] of [[40478700,-turn-.009,longStore],[649255114,-turn-.011,eastRow]]){
    const q=ways.get(id)
    if(!q)continue
    fn(frame(shop,q.x,q.n,angle))
    ids.add(id)
  }
  for(const id of [42681367,42681366,42681368,42681373,42681375]){
    const q=ways.get(id)
    if(!q)continue
    const side=id===42681373||id===42681375,centre=id===42681366
    const angle=side?(id===42681373?turn:-turn)-.007:-.016
    const g=frame(shop,q.x,q.n,angle)
    if(side)gateway(g,3.597,1.824,4.022,.911,'lane',true)
    else gateway(g,centre?6.001:5.956,2.867,centre?6.048:5.891,centre?1.838:1.584,'east',true)
    ids.add(id)
  }
  walls(shop,ways)
  openCourt(shop,ways)
  for(const id of [685378543,685378544,685378545]){
    const q=ways.get(id)
    if(q&&crossing(shop,q))ids.add(id)
  }
  return ids
}
