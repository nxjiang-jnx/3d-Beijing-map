import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {front,steps,base} from './palaceNingGarden.js'
import {glyph} from './palaceChangyin.js'
import {balustrade} from './palaceCourts.js'
import {oval,tube} from './palaceInnerCourts.js'
import {buildJingshanWestLodges,westLodgeTrees} from './jingshanWestLodges.js'

// Jingshan South Gate, service wings and Qiwang Tower. Local metres.
// Ground controls © OpenStreetMap contributors (ODbL), ways 26390236,
// 26390237, 189309371, 984073429. Beijing-3 Jun/Dec 2025, -1_-1, 0_-1.
// Exterior references, not image textures, Wikimedia Commons curids
// 52793512, 28097529, 52793523 (gate), 49117857, 53554532 (tower).
// Dimensions between the roof planes, sculpture and joinery are inferred.
const B='building',W='wall',G='ground',R='roof',pi=Math.PI
const red=0x942c23,wood=0x5f211a,stone=0xbdb7a9,pale=0xe4dfd0,bronze=0xc38b42
const east=pi/2, blue=0x123865, jade=0x296253, grey=0x746f66

export const jingshanFrontTrees=[
  ...westLodgeTrees,
  [-11.82,1070.23,14.45,5.17],[22.914,1070.08,13.31,5.091],
  [-21.676,1070.47,12.77,4.33],[33.382,1070.83,14.75,5.129],
  [-15.01,1087.29,13.81,4.194],[24.664,1088.064,15.11,4.26],
  [-25.181,1091.463,16.774,6.393],[36.832,1090.256,13.754,4.399],
  [-11.687,1101.512,15.679,5.309],[25.761,1098.827,12.964,5.47],
  [-13.069,1110.624,12.497,4.36],[17.331,1114.976,16.312,4.971],
  [-16.095,1119.994,14.78,5.159],[23.977,1125.12,17.631,6.223],
  [-10.756,1126.236,13.147,4.374],[17.29,1125.735,14.734,4.192],
  [-18.302,1134.897,12.429,5.665],[27.508,1134.819,16.417,6.041],
  [-7.42,1150.39,14.637,4.47],[21.472,1149.735,12.625,4.927],
  ...Array.from({length:19},(_,i)=>[-31.88-i*7.67+.572*Math.sin(i*3.12),
    1070.49+.083*i+.36*Math.cos(i*2.31),12.63+1.571*Math.sin(i*1.371),4.607+.567*Math.cos(i*2.157)]),
  ...Array.from({length:16},(_,i)=>[-41.87-i*8.492,1084.97+3.263*Math.cos(i*3.57),
    13.858+2.255*Math.sin(i*2.563),5.141+.625*Math.cos(i*.782)])
]

function tablet(g,n,z,title,w,h){
  g.block('plain',0,n,z-h/2,w,.182,h,wood,B)
  g.block('plain',0,n-.102,z-h/2+.051,w-.117,.083,h-.102,bronze,B)
  g.block('plain',0,n-.161,z-h/2+.106,w-.223,.061,h-.212,blue,B)
  glyph(g,0,n-.196,z,w-.498,h-.332,[...title].reverse().join(''),0xe9bd72)
}

export function column(g,x,n,b,h,r){
  g.drum('base',x,n,b,r*1.44,r*1.41,.14,stone,B,12)
  g.drum('plain',x,n,b+.14,r*1.409,r*1.062,.104,pale,B,14)
  g.drum('column',x,n,b+.241,r,r*.961,h-b-.198,0xd68f7f,B,16)
  g.drum('cuff',x,n,h-.126,r*.99,r*1.065,r*1.47,0xf5cab5,B,16)
}

// Lion and cub (west), lion and pierced ball (east). The carved pedestals
// face south. The planted front paw and the raised paw have different poses.
export function guardian(g,k){
  for(const [y,h,w,d,m,c] of [
    [.168,.212,1.789,2.025,'slab',stone],[.38,.18,1.658,1.957,'base',pale],
    [.56,.667,1.495,1.797,'panel',stone],[1.227,.11,1.625,1.888,'slab',pale],
    [1.337,.135,1.719,1.971,'base',stone],[1.472,.126,1.813,2.051,'slab',pale]
  ])g.block(m,0,0,y,w,d,h,c,B,1.269)
  const fur=0xccc8bc,shadow=0x9e998c
  oval(g,0,.171,2.232,.481,.619,.663,stone,-.429)
  oval(g,0,-.137,2.461,.483,.494,.516,fur)
  for(const s of signs){
    oval(g,s*.336,.371,1.981,.234,.39,.373,stone)
    oval(g,s*.388,.184,1.721,.177,.288,.134,fur)
    const raised=s===-k
    const z=raised?2.021:1.701
    tube(g,[[s*.329,-.154,2.498,.178],[s*.396,-.314,2.214,.163],
      [s*.348,-.486,z+.115,.126],[s*.345,-.593,z,.156]],fur)
    for(let j=-1;j<=1;j++)oval(g,s*.331+j*.113,-.669,z,.081,.164,.092,pale,-.053,8)
    oval(g,s*.323,-.093,3.114,.169,.122,.181,fur,-.292)
  }
  oval(g,0,-.276,2.923,.46,.447,.462,fur)
  for(let i=0;i<13;i++){
    const t=i*pi*2/13,c=Math.cos(t),a=Math.sin(t)
    oval(g,.435*c,-.224,2.988+.409*a,.111,.164,.118,stone,.385*a,8)
    if(a>-.4)oval(g,.38*c,-.474,3.007+.344*a,.093,.129,.09,fur,0,8)
  }
  for(const s of signs){
    oval(g,s*.144,-.682,2.995,.094,.04,.062,shadow,0,10)
    oval(g,s*.143,-.715,2.998,.037,.024,.034,grey,0,8)
    oval(g,s*.135,-.676,2.811,.191,.133,.109,pale)
    tube(g,[[s*.018,-.711,3.044,.033],[s*.153,-.696,3.101,.05],[s*.275,-.62,3.112,.032]],stone)
  }
  oval(g,0,-.765,2.899,.12,.08,.062,shadow)
  oval(g,0,-.628,2.689,.231,.127,.064,fur)
  if(k>0){
    oval(g,-.34,-.669,1.805,.224,.232,.222,stone)
    for(let j=-1;j<=1;j++)oval(g,-.34+j*.099,-.89+Math.abs(j)*.028,1.804,.018,.012,.076,shadow,0,8)
  }else{
    oval(g,.334,-.641,1.746,.165,.245,.151,stone)
    oval(g,.344,-.826,1.807,.129,.136,.129,pale)
  }
}

export function roofWall(shop,a,b){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]),angle=Math.atan2(b[1]-a[1],b[0]-a[0])
  const f=frame(shop,(a[0]+b[0])/2,(a[1]+b[1])/2,angle)
  f.block('base',0,0,.092,length,1.436,.836,0x958979,W,2.08)
  f.block('plaster',0,0,.928,length,1.135,3.287,0xae4b39,W)
  f.block('plain',0,0,4.215,length,1.493,.269,0x796550,W)
  for(const k of signs){
    const l=[-length/2,k*.856,4.504],r=[length/2,k*.856,4.504]
    f.quad('liuli',[l,r,[length/2,0,4.941],[-length/2,0,4.941]],0xdaa550,R,length/2.1,1.389)
    f.band('plain',l,r,-.127,0xa77337,R)
  }
  f.block('plain',0,0,4.904,length,.249,.191,0xb58a4a,R)
}

export function lintels(g,span,n,h,count){
  const step=span/count
  g.block('tieLower',0,n,h-.827,span+.382,.509,.38,0xe4ca9e,B,step)
  g.block('tie',0,n,h-.453,span+.548,.617,.416,0xe4e6d3,B,step)
  for(const s of signs)g.block('plain',0,n+s*.258,h-.89,span+.321,.123,.082,jade,B)
  g.block('dougong',0,n,h-.055,span+.633,.932,.564,0xdfe8cf,B,step*.25)
  for(let i=0;i<=count*3;i++){
    const x=i*step/3-span/2
    g.block('plain',x,n,h-.059,.321,.955,.168,0x2b7064,B)
    g.block('plain',x,n,h+.116,.476,1.127,.138,0x254963,B)
    g.block('plain',x,n,h+.251,.703,1.318,.13,jade,B)
    g.block('plain',x,n,h+.39,.264,1.549,.096,0x584439,B)
  }
}

function leaf(g,hinge,side,angle,w){
  const f=frame(g,hinge,-.914,angle),x=side*w*.5
  f.block('plain',x,0,.375,w,.254,4.896,0x882b24,B)
  for(let j=0;j<8;j++)f.block('plain',x+(j-3.5)*w/8,-.126,.403,w/8-.01,.011,4.842,
    [0x953328,0x913026,0x973328,0x933027][j%4],B)
  for(const z of [.461,1.566,3.635,4.946])f.block('plain',x,.174,z,w,.136,.208,wood,B)
  for(const s of signs)f.block('plain',x+s*(w/2-.064),-.133,.429,.117,.058,4.74,red,B)
  for(let i=0;i<7;i++)for(let j=0;j<9;j++){
    const u=x+w*.88*(i/6-.5)
    oval(f,u,-.152,.721+j*.525,.056,.036,.056,0xb98745,0,6)
  }
  const u=side*(w-.381)
  f.block('bronze',u,-.187,1.98,.449,.05,.456,0xc5a46b,B)
  tube(f,Array.from({length:17},(_,j)=>{
    const t=j*pi/8
    return [u+.14*Math.cos(t),-.248-.027*Math.sin(t),2.137+.154*Math.sin(t),.021]
  }),0xb38543)
}

function southGate(shop){
  const g=frame(shop,4.62,1077.31,-.0019)
  const posts=[-11.906,-8.944,-3.171,3.171,8.944,11.906]
  // Three entrance bays under one glazed gable, with narrow masonry
  // returns inside the flanking eaves. Leave a continuous centre aisle.
  base(g,25.604,9.64,.344)
  steps(g,0,-4.844,17.921,.344)
  steps(frame(g,0,0,pi),0,-4.844,17.921,.344)
  for(const s of signs){
    const f=frame(g,0,0,s<0?0:pi)
    for(const x of posts)column(f,x,-4.082,.344,6.033,.246)
    lintels(f,23.796,-4.082,6.181,5)
    for(const x of [-8.944,-3.171,3.171,8.944])
      f.block('plain',x,-2.455,5.838,.348,3.227,.531,wood,B)
    f.block('plaster',10.482,0,.344,2.951,7.981,5.676,0xc47859,W)
    f.block('base',10.482,0,.324,3.043,8.046,.672,0xa29989,W)
    f.block('plain',11.901,0,5.829,.393,8.256,.606,wood,B)
  }
  for(const s of signs){
    for(const x of [3.171,8.944])column(g,x*s,-.91,.342,5.982,.294)
    // The leaves at the centre are folded back inside the entrance.
    leaf(g,s*2.882,-s,-s*1.485,2.83)
    leaf(g,s*3.477,s,s*.09,2.596)
    leaf(g,s*8.647,-s,-s*.077,2.566)
    guardian(frame(g,s*6.548,-7.432,s*.037),s)
    for(const q of [1,2]){
      const x=s*(1.376+q*1.27)
      g.block('plain',x,.892,.344,.339,1.313,.96,0x78766d,B)
      g.block('plain',x,.892,1.293,.379,1.351,.079,0xaaa69b,B)
      g.block('plain',x,.501,1.369,.251,.265,.009,0x25454a,B)
    }
  }
  g.block('tie',0,-.907,5.267,18.135,.632,.546,0xe9e1b4,B,6.03)
  g.block('rafter',0,0,6.651,25.761,9.597,.242,0x966d54,R,2.481)
  palaceRoof(g,0,0,27.436,11.356,7.061,3.724,20.109,0,1,false,true)
  tablet(g,-4.622,5.71,'景山門',3.277,.972)
  // Dark freestanding park marker and stone-edged street beds.
  g.block('base',-4.41,-5.131,.218,1.177,.521,.173,stone,B)
  g.block('plain',-4.41,-5.119,.391,.957,.224,2.776,0x525555,B)
  for(let j=0;j<4;j++)glyph(g,-4.41,-5.244,2.744-.642*j,.544,.538,'景山公园'[j],0xdac284)
  for(const s of signs){
    g.block('slab',s*9.75,-8.418,.138,.328,6.347,.22,stone,G)
    for(let j=0;j<=8;j++){
      const x=s*(10.6+j*1.776)
      g.block('base',x,-10.739,.137,1.783,.358,.254,0x918c7d,G)
      if(j%2===0)g.drum('plain',x,-11.511,.115,.081,.072,.877,0x50514c,B,8)
    }
  }
}

// Woodland between the street wall and the south slope. Canopy bands
// follow the two orthophotos. Keep gaps for the steps and park walks.
function frontGrove(){
  const entries=[]
  for(const side of signs)for(let row=0;row<10;row++)for(let j=0;j<19;j++){
    const phase=(j+3)*2.718+row*5.023+side*1.209
    const x=4.612+side*(31.92+7.798*j+3.384*Math.sin(phase*2.81))
    const n=1086.44+7.214*row+3.124*Math.sin(phase)
    if(n<1095&&Math.abs(x)<44||Math.sin(phase*3.977)<-.773)continue
    if(Math.abs(n-(1093.774+.096*Math.abs(x)))<3.981)continue
    if(Math.abs(x+127.196-.532*(n-1130))<4.26||Math.abs(x-112.061+.354*(n-1120))<4.189)continue
    if(n>1131&&Math.abs(x)<80||n>1141&&Math.abs(x)<119||n>1152)continue
    entries.push([x,n,13.426+2.958*Math.cos(phase*2.465),4.806+1.213*Math.sin(phase*1.178)])
  }
  return entries
}
jingshanFrontTrees.push(...frontGrove())

function lodge(shop,x,n,k){
  // The auxiliary buildings open north, with a continuous grey brick
  // rear face immediately behind the red park wall.
  const g=frame(shop,x,n,pi+(k>0?.003:-.007))
  base(g,18.782,6.716,.441)
  g.block('base',0,.451,.44,18.471,5.41,2.969,k<0?0x998e7c:0x8b8379,W,1.859)
  g.block('plain',0,-2.197,.44,17.92,.123,2.722,wood,W)
  const doors=k<0?[1,3]:[0,2,4]
  front(g,17.977,6.33,.441,3.153,5,doors,{glass:true,setback:.804,square:true})
  for(const j of doors)steps(g,(j-2)*17.977/5,-3.407,2.405,.441)
  for(const s of signs){
    g.block('base',s*9.149,-.094,.451,.344,6.183,3.092,0x8d8578,W,1.894)
    g.block('plain',s*9.186,-3.062,.536,.081,.093,3.041,grey,B)
  }
  pitchRoof(g,19.198,7.365,3.585,k>0?5.224:5.08)
}

function gallery(g,len,n,count,z){
  const pitch=len/count
  for(let i=0;i<=count;i++){
    const x=i*pitch-len/2
    column(g,x,n,z,11.578,.186)
    if(i===count)continue
    const mid=x+pitch/2
    g.block('panel',mid,n,z+.11,pitch,.134,.65,0xf2dfb4,B,1.442)
    for(const s of signs)g.block('plain',mid,n+s*.085,z+.391,pitch-.311,.041,.142,0xc9aa85,B)
    for(const y of [.021,.792,1.151])
      g.block('plain',mid,n,z+y,pitch,.187,.093,y===1.151?red:0xe4d5ae,B)
    for(const k of [-1,0,1])g.block('plain',mid+pitch*k/4,n,z,.162,.164,1.139,0xdccbac,B)
  }
  lintels(g,len,n,11.535,count)
}

function tower(shop){
  const g=frame(shop,4.73,1138.16,-.0125)
  // Broad stone terrace carries the lower colonnade. The skirt stops
  // under the upper gallery and leaves its pale stone balusters in view.
  base(g,29.61,17.72,1.481)
  g.block('court',0,0,1.483,28.961,17.242,.01,0xe2d4c2,G,1.269)
  steps(g,0,-8.903,16.312,1.487)
  steps(frame(g,0,0,pi),0,-8.903,8.054,1.487)
  for(const k of signs){
    balustrade(g,[8.218*k,-8.637,1.485],[14.542*k,-8.637,1.485])
    balustrade(g,[14.54*k,-8.305,1.485],[14.54*k,8.368,1.485])
    balustrade(g,[14.54*k,8.645,1.485],[4.166*k,8.645,1.485])
    balustrade(g,[8.222*k,-11.997,.261],[8.222*k,-8.945,1.475])
    balustrade(g,[4.052*k,8.952,1.475],[4.052*k,11.997,.261])
  }
  g.block('plaster',0,0,1.492,17.714,7.279,4.221,0xc8715b,W)
  g.block('plain',0,0,1.495,17.508,7.714,4.506,wood,B)
  for(let j=0;j<4;j++){
    const axial=j%2===0,f=frame(g,0,0,j*east)
    const w=axial?20.412:10.899,d=axial?10.899:20.412,count=axial?5:3
    front(f,w,d,1.496,4.241,count,axial?[0,1,2,3,4]:[1],{setback:axial?1.488:1.08})
    f.block('plain',0,-d/2-.117,5.521,w+.43,.677,.192,jade,B)
    // Thin timber cross rails give scale to the recessed glazed panels.
    for(let i=0;i<count;i++){
      const x=(i+.5-count/2)*w/count
      if(!axial&&i!==1)continue
      for(const y of [2.051,2.617,3.912])f.block('plain',x,-d/2+(axial?1.293:.892),y,w/count-.162,.096,.067,red,B)
    }
  }
  g.block('rafter',0,0,5.486,22.014,12.244,.193,0x90715b,R,1.614)
  palaceRoof(g,0,0,23.941,14.339,5.966,1.831,18.645,9.173,1)
  g.block('plain',0,0,7.549,18.755,9.273,.279,wood,B)
  g.block('slab',0,0,7.812,18.889,9.356,.113,stone,B,1.571)
  g.block('plain',0,0,7.93,14.839,5.375,3.797,0x562e25,B)
  for(let j=0;j<4;j++){
    const axial=j%2===0,f=frame(g,0,0,j*east)
    const w=axial?18.144:8.827,d=axial?8.827:18.144,count=axial?5:3
    gallery(f,w,-d/2,count,7.919)
    const wide=axial?14.944:5.526,deep=axial?5.526:14.944
    front(f,wide,deep,7.932,3.914,axial?5:2,axial?[2]:[],{setback:.011,glass:true,dark:true})
    for(const k of signs){
      f.block('plain',k*(w/2-.258),-d/2,10.36,.319,.296,.379,jade,B)
      f.block('plain',k*(w/2-.495),-d/2,10.596,.748,.332,.144,0x287a6b,B)
    }
  }
  g.block('rafter',0,0,12.021,20.379,10.047,.262,0xb0966e,R,1.557)
  palaceRoof(g,0,0,21.861,11.726,12.487,3.821,14.69,0,1,false,true)
  tablet(g,-5.863,5.09,'綺望樓',2.883,.946)
  // Low glazed return walls step down from the terrace to the grove.
  for(const k of signs){
    const q=frame(g,k*20.137,1.11,0)
    q.block('slab',0,0,.155,10.731,1.463,.671,stone,W,1.228)
    q.block('plaster',0,0,.826,10.419,.954,1.68,0xc07757,W)
    pitchRoof(q,10.792,1.719,2.58,3.141,true)
  }
}

export function buildJingshanFront(shop){
  buildJingshanWestLodges(shop,roofWall)
  // Follow the three surveyed wall tangents. Terminate against the
  // already surveyed eastern segment without projecting into the gate.
  for(const [a,b] of [
    [[-176.034,1077.407],[-49.301,1075.746]],
    [[-49.311,1075.746],[-7.211,1076.079]],
    [[16.397,1076.248],[25.092,1076.332]]
  ])roofWall(shop,a,b)
  // Kerbs and layered paving follow the footway, clear of the first
  // vehicle lane. The marked crossing aligns with the gate passage.
  shop.block('path',4.557,1069.922,.162,20.746,6.474,0,0xd0c6b1,G,1.478)
  for(let i=0;i<15;i++){
    const n=1054.173+i*.838
    shop.block('plain',4.591,n,.139,6.485,.368,.008,0xe0dfcf,'road')
  }
  for(const s of signs){
    const a=frame(shop,4.411+s*83.145,1093.793+83.145*.096,s*.09571)
    a.block('path',0,0,.139,128.431,3.162,0,0xcac1b1,G,1.366)
    const q=frame(shop,4.713+s*23.686,1087.289,.009)
    q.block('path',s*6.372,0,.161,19.899,4.343,0,0xcac1b6,G,1.397)
    for(const j of [1,2,3]){
      q.block('plain',s*(1.35+j*4.883),2.126,.186,1.714,.541,.361,0x746149,B)
      q.block('plain',s*(1.35+j*4.883),2.126,.554,1.729,.581,.074,0xaa8059,B)
    }
  }
  shop.block('court',4.311,1094.271,.137,49.531,24.753,0,0xd8d1c7,G,1.468)
  shop.block('path',4.667,1094.265,.149,7.816,24.766,0,0xd9c9b5,G,1.524)
  shop.block('court',4.41,1112.474,.14,24.922,12.097,0,0xd7cdc1,G,1.408)
  shop.block('court',4.677,1123.901,.142,38.97,10.774,0,0xcec8b9,G,1.332)
  for(const s of signs){
    shop.block('path',4.441+s*18.437,1113.417,.145,4.126,14.12,0,0xd9c9b8,G,1.241)
    shop.block('path',4.573+s*18.6,1137.478,.143,4.267,16.631,0,0xd4c3a8,G,1.304)
    shop.block('base',4.53+s*14.681,1112.419,.117,4.251,11.273,.259,stone,G,1.315)
    shop.block('grass',4.53+s*14.681,1112.419,.379,3.741,10.73,0,0xb8cfac,'green')
  }
  southGate(shop)
  lodge(shop,-26.7,1081.36,-1)
  lodge(shop,35.25,1081.45,1)
  tower(shop)
}
