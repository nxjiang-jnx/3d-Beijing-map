import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// West gate of Zhongshan Park, facing Nanchang Street. Palace metres,
// east / north. The public gate aligns with the ochre roof at n=-163 and
// the paved forecourt seen in June and December 2025 (BJ-3 tile 1_-1_0).
// The OSM line 468870455 crosses farther south at the service entrance.
// https://www.zhongshan-park.cn/Uploads/Picture/2026/09/24/s6ab4e68e53c91_compress.jpg
// https://www.meipian.cn/4zorfzur
// https://www.meipian.cn/5oyo216i
// http://www.livejapan.cn/static/content/SY/JDT/2026-08-31/1543998617809987162.html
// The four blue studs, stone bases and vertical green letters are visible
// from the street. Tile spacing, heights and the rear ticket fittings
// are estimated. Under canopy, only model the observed roof extents.
const B='building',W='wall',R='roof',P='road',G='ground'
const gray=0x95938a,dark=0x53534f,stone=0xc0b9aa,pale=0xddd7c8
const timber=0x572d28,red=0x90352d,vermilion=0xbe7663,ochre=0xe3ad5d
const {PI,cos,sin}=Math

// Each glyph is formed on the projecting red board, right jamb as seen
// from the street. The four simplified forms approximate the brushwork.
function nameBoard(g){
  const {block,quad}=g,x=2.192
  block('plain',x,-.76,2.08,.552,.106,2.298,0x632c29,B)
  block('plain',x,-.824,2.116,.524,.057,2.263,0xa64034,B)
  const names=[
    [[1,2,1.4,7,9,6.7,9.3,1.8,1.3,2.5],[5,0,5,6.8,4.7,10]],
    [[1.2,4,.9,9,9,8.5,9.3,3.5],[5.3,0,5,8.6]],
    [[3.5,1,2.4,3.5,.3,5.6],[6.5,.7,7.3,3.3,9.7,5.4],[4.8,4.3,2.1,9,8.2,8.3],[6.6,6.1,8.6,9.8]],
    [[.65,.4,.7,9.8,9,9.3,9.2,.35,.7,.8],[3.2,2.4,7.1,2.26],[2.2,4.3,7.7,4.1],
      [4,4.3,3.9,6.17,2.3,7.9],[6.05,4.4,5.7,7.6,7.87,7]]
  ]
  for(const [i,glyph] of names.entries())for(const path of glyph){
    for(let j=2;j<path.length;j+=2){
      const a=path[j-2],b=path[j-1],u=path[j],v=path[j+1],r=.045/Math.hypot(u-a,v-b)
      const s=(b-v)*r,t=(u-a)*r
      const p=(l,h)=>[x+(l-5)*.031,-.864,3.989-i*.486-h*.032]
      const h=s*9,k=t*9
      quad('plain',[p(a+h,b+k),p(u+h,v+k),p(u-h,v-k),p(a-h,b-k)],0x4baf95,B)
    }
  }
}

// Shallow glazed coping. The sweep at the entrance ridge belongs to
// the larger gate and stops before the straight runs on either side.
function parkWall(g,w){
  const {block,quad,band}=g
  block('base',0,0,.065,w,.682,.526,gray,W,1.46)
  block('plaster',0,0,.576,w,.593,2.672,vermilion,W)
  for(const [z,d,h,c] of [[3.216,.68,.139,dark],[3.355,.792,.113,gray],[3.468,.917,.105,dark]])
    block('plain',0,0,z,w,d,h,c,W)
  for(const side of signs){
    quad('glaze',[[-w/2,side*.603,3.54],[w/2,side*.603,3.54],[w/2,0,3.827],
      [-w/2,0,3.827]],0xffffff,R,w/2.62,.387)
    band('plain',[-w/2,side*.51,3.416],[w/2,side*.51,3.416],.121,0x8d6739,R)
    for(let j=0;j<Math.round(w/.286);j++){
      const a=w*((j+.5)/Math.round(w/.286)-.5)
      const p=v=>[a+.088*cos(v),side*.615,3.554+.086*sin(v)]
      for(let k=0;k<8;k++){
        const uv=t=>[.5+.494*cos(t),.5+.494*sin(t)]
        const l=k*PI/4,r=l+PI/4
        g.face('endTile',[[a,side*.615,3.554],p(l),p(r)],0xffedca,R,[[.5,.5],uv(l),uv(r)])
      }
    }
  }
  block('plain',0,0,3.768,w,.206,.167,ochre,R)
}

function gate(g){
  const {block,band,face}=g
  for(const k of signs){
    const x=k*2.217
    block('base',x,0,.113,1.596,1.56,1.832,0xbeb8ab,W,1.62)
    block('plain',x,0,1.94,1.592,1.532,.093,gray,W)
    block('plaster',x,0,2.02,1.548,1.453,2.571,vermilion,W)
    for(const s of signs){
      block('plain',x+s*.59,-.728,2.06,.057,.064,2.38,red,B)
      block('plain',x,-.729,3.252+s*1.156,1.24,.053,.06,red,B)
    }
    block('plain',k*1.398,-.291,.19,.172,.857,4.111,timber,B)
    block('plain',k*1.406,-.742,.274,.161,.075,4.002,red,B)
    block('plain',k*1.307,-.781,.23,.031,.032,4.03,ochre,B)
    block('slab',k*1.49,.134,.178,.398,1.477,.271,stone,B)
    block('door',k*1.361,.131,.302,.138,1.45,3.79,0xb78573,B)
  }
  block('plain',0,0,4.089,3.068,1.451,.54,timber,B)
  block('plain',0,-.709,4.12,2.997,.102,.449,red,B)
  block('plain',0,-.777,4.121,2.714,.04,.032,ochre,B)
  for(let j=0;j<4;j++){
    const x=.766*(j-1.5)
    const pts=(r,n)=>Array.from({length:6},(_,a)=>[x+r*cos(a*PI/3),n,4.366+r*sin(a*PI/3)])
    for(const [r,n,c] of [[.109,-.783,0xd1b67c],[.084,-.826,0x263453]]){
      const p=pts(r,n)
      for(let a=0;a<6;a++)face('plain',[[x,n,4.366],p[a],p[(a+1)%6]],c,B)
    }
    block('plain',x,-.76,4.29,.116,.127,.149,timber,B)
  }
  for(const [h,w,d,H,c] of [[4.57,6.07,1.52,.147,0x524a41],[4.717,6.34,1.755,.154,dark],
    [4.871,6.66,1.967,.158,0x60554b],[5.029,6.81,2.077,.114,timber]])
    block('plain',0,0,h,w,d,H,c,B)
  // Upturned hipped eaves, glaze, ridgeline and separately capped rafters.
  palaceRoof(g,0,0,7.828,2.924,5.326,.786,5.608,0)
  for(const k of signs){
    for(let i=-14;i<=14;i++){
      const x=i*.261,h=5.326+.127*(Math.abs(i)/14)**7
      block('plain',x,k*1.234,h-.344,.11,.453,.114,timber,R)
      const p=t=>[x+.079*cos(t),k*1.49,h+.078*sin(t)]
      for(let j=0;j<8;j++){
        const l=j*PI/4,r=l+PI/4
        const uv=t=>[.5+.49*cos(t),.5+.49*sin(t)]
        face('endTile',[[x,k*1.49,h],p(l),p(r)],0xffffff,R,[[.5,.5],uv(l),uv(r)])
      }
      band('rafterEnd',[x-.066,k*1.47,h-.349],[x+.066,k*1.47,h-.349],.124,0xdfcfaf,R)
    }
  }
  nameBoard(g)
}

// Grey tile roofs visible behind the west opening, with the central passage
// left clear. The narrow side returns are lower than the main crosspiece.
function grayRoof(g,w,d,h,rise){
  const {block,band,quad,face}=g
  const n=Math.max(5,Math.round(w/.27))
  for(const k of signs){
    const p=(x,t,a=0)=>[x,k*(1-t)*d/2,h+rise*t*(.61+.39*t)+a]
    for(let j=0;j<4;j++){
      const t=j/4,u=(j+1)/4
      quad('plain',[p(-w/2,t),p(w/2,t),p(w/2,u),p(-w/2,u)],0x63645f,R)
      for(let i=0;i<n;i++){
        const x=w*((i+.5)/n-.5)
        quad('plain',[p(x-.054,t,.036),p(x+.054,t,.036),p(x+.054,u,.036),p(x-.054,u,.036)],0x888983,R)
      }
    }
    for(let i=0;i<4;i++){
      const x=k*(w/2-.071),q=t=>[x,p(0,t)[1],p(0,t)[2]]
      for(const s of signs){
        const a=q(i/4),b=q((i+1)/4)
        a[1]*=s;b[1]*=s
        face('plain',[[x,0,h-.16],a,b],0x8f8b84,W)
        band('plain',a,b,.143,dark,R)
      }
    }
    block('plain',0,k*(d/2-.07),h-.21,w,.157,.213,dark,R)
  }
  block('plain',0,0,h+rise-.034,w+.103,.268,.238,dark,R)
  block('plain',0,0,h+rise+.19,w+.263,.219,.071,gray,R)
}

function ticketHall(g){
  const {block,drum,band}=g
  block('plain',0,0,2.71,9.091,3.818,.441,timber,B)
  for(const k of signs){
    block('plain',0,k*1.866,2.589,9.4,.281,.246,red,B)
    block('tie',0,k*1.94,2.835,9.474,.456,.217,0xbab4a7,B,2.85)
    for(const s of signs)for(const x of [s*1.561,s*4.314]){
      drum('plain',x,k*1.762,.171,.184,.168,.238,stone,B,10)
      drum('column',x,k*1.762,.409,.121,.112,2.277,0xb57e68,B,12)
    }
    block('plain',k*2.932,0,.199,2.417,3.186,2.439,timber,W)
    for(let i=-1;i<=1;i++){
      const a=k*2.932+i*.745
      band('plain',[a-.322,-1.608,1.106],[a+.322,-1.608,1.106],1.197,0x3f4946,B)
      block('plain',a,-1.641,2.016,.668,.059,.049,0x944b34,B)
      block('plain',a,-1.676,1.013,.707,.211,.093,red,B)
      block('door',a,-1.618,.29,.687,.074,.689,0xbc7f64,B)
      band('plain',[a-.324,1.61,1.051],[a+.324,1.61,1.051],1.288,0x364341,B)
      block('plain',a,1.644,2.027,.676,.066,.063,0x944b34,B)
      block('plain',a,1.636,1.071,.04,.045,1.242,0x996651,B)
    }
    block('base',k*2.932,1.601,.176,2.445,.113,.802,0xaca799,W)
    block('plain',k*2.932,1.617,.978,2.504,.184,.087,stone,B)
    block('plain',k*.86,.127,.171,.232,.966,.897,dark,B)
    block('plain',k*.86,.127,1.068,.274,.989,.068,stone,B)
    block('plain',k*.86,-.228,1.142,.133,.161,.109,0x345449,B)
  }
  grayRoof(g,9.776,4.616,3.182,.837)
}

function lowHouse(g,w,d,count,flat=false){
  const {block,band}=g
  const h=flat?2.936:3.14
  block('base',0,0,.064,w-.343,d-.736,h-.158,0xa39d90,W,1.483)
  block('plain',0,0,h-.237,w-.253,d-.282,.221,dark,B)
  const dx=(w-.5)/count,b=.334-d*.5
  for(let j=0;j<count;j++){
    const x=dx*(j-(count-1)/2),entry=j===Math.floor(count/2)
    const bottom=entry?.236:1.023
    block('plain',x,b,bottom,dx*.824,.123,h-.519-bottom,timber,B)
    for(const k of signs){
      const a=x+dx*.187*k
      band('plain',[a-dx*.168,b-.069,1.098],[a+dx*.168,b-.069,1.098],h-1.724,0x414b49,B)
      block('plain',a,b-.095,2.02,dx*.347,.081,.056,0x845447,B)
    }
    if(entry)block('slab',x,b-.19,.094,dx*.911,.471,.161,stone,B)
    else block('plain',x,b-.063,.947,dx*.91,.223,.098,stone,B)
  }
  if(flat){
    block('plain',0,0,h-.01,w,d,.189,0xb1aca5,R)
    for(const s of signs){
      block('plain',s*(w*.5-.06),0,h+.178,.11,d,.142,0xc2beb6,R)
      block('plain',0,s*(d*.5-.06),h+.178,w-.23,.11,.142,0xc2beb6,R)
    }
  }else grayRoof(g,w,d,h,.149*d)
}

function forecourt(shop){
  const {block}=shop
  const a=-PI/2-.011
  const g=frame(shop,-469.532,-163.164,a)
  g.block('court',0,1.135,.147,14.18,17.27,0,0xd1c9b9,P,.68)
  g.block('path',0,3.36,.163,3.89,21.87,0,0xe1dac8,P,1.25)
  for(const s of signs)g.block('plain',s*1.815,3.36,.168,.104,21.86,0,gray,P)
  gate(g)
  parkWall(frame(g,-16.871,0,0),27.817)
  parkWall(frame(g,21.592,0,0),37.239)
  ticketHall(frame(g,0,8.554,0))
  for(const s of signs){
    const wing=frame(g,s*4.797,4.087,PI/2)
    wing.block('base',0,0,.144,6.284,2.212,.599,0xaba69d,W,1.54)
    for(let i=-2;i<=2;i++){
      const x=i*1.461
      wing.drum('column',x,0,.74,.107,.101,1.93,0xc2907c,B,10)
      if(i<2)wing.band('lattice',[x+.13,0,1.05],[x+1.34,0,1.05],1.237,0xc1ac86,B)
    }
    wing.block('plain',0,0,2.557,6.402,2.371,.207,timber,B)
    grayRoof(wing,6.772,2.77,2.858,.44)
    // Low freestanding queue barriers on the street side.
    const x=s*2.329
    for(let j=0;j<=18;j++)g.block('plain',x,-6.357+j*.28,.161,.044,.045,.836,0x843e33,B)
    for(const h of [.22,.982])g.block('plain',x,-3.84,h,.079,5.132,.067,red,B)
  }
  block('court',-447.53,-164.76,.129,21.591,11.84,0,0xd1cbbf,P,.671)
  lowHouse(frame(shop,-464.73,-178.026,-.041),10.61,3.86,4,true)
  // Service recess, distinct from the public gate farther north.
  block('path',-464.61,-221.31,.124,11.4,9.02,0,0xc3bdb2,P,1.16)
  lowHouse(frame(shop,-465.15,-213.711,-.042),8.51,7.88,3)
}

const yardTrees=[
  [-472.36,-89.02,7.15,3.12],[-469.97,-107.98,8.24,3.42],
  [-472.69,-124.85,8.43,3.73]
]

export const westGardenTrees=[
  [-398.94,-212.11,11.27,4.97],[-392.447,-217.357,10.42,5.072],
  [-404.263,-222.64,12.36,5.37],[-396.531,-225.177,10.86,4.412],
  [-366.128,-252.284,8.73,3.78],[-371.205,-255.231,7.95,3.08],
  [-176.21,-202.13,9.68,4.35],[-170.67,-199.71,10.17,4.55],
  [-438.2,-89.14,8.83,3.63],[-439.34,-97.35,10.15,4.37],
  [-442.52,-121.37,8.64,3.82],[-441.07,-129.76,9.13,4.33],
  [-468.59,-138.66,9.25,3.57],[-468.31,-145.48,8.04,3.11],
  [-454.44,-174.17,8.33,3.75],[-452.33,-158.21,7.45,3.46],
  [-466.38,-190.5,9.43,4.13],[-465.16,-198.17,10.22,4.37],
  [-467.54,-246.07,10.25,4.34],[-463.47,-254.18,9.84,4.03],
  ...yardTrees,
  ...Array.from({length:12},(_,i)=>[-377.47+(i%4)*5.718,-176.01-Math.floor(i/4)*7.87,
    4.34+(i*5%7)*.26,1.89+(i%3)*.144])
]

export function buildWestGarden(shop){
  forecourt(shop)
  // The official park plan does not show an extra hall east of Zhongshan
  // Hall. #172 has a break in the tree cover at the edge of the path.
  const wood=frame(shop,-173.785,-201.188,-.058)
  wood.block('grass',0,0,.108,10.585,5.519,0,0xc8caa9,'green')
  wood.block('base',0,2.698,.116,10.55,.182,.136,gray,W,1.08)
  // #165,248: two breaks at the west court approach, not high masonry.
  const lane=frame(shop,-68.844,-198.69,-.026)
  lane.block('path',0,0,.141,6.387,10.55,0,0xbfb8aa,G,1.34)
  for(const k of signs){
    lane.block('base',k*3.1,0,.139,.196,10.5,.082,gray,G,.87)
    lane.block('plain',k*2.955,0,.143,.063,10.4,.008,0x686459,G)
  }
  // The court at #248 already has continuous paving in the palace mesh.
  // OSM ways 468870456 and 687596276 are tagged only building=yes.
  // Canopy obscures the eaves. Keep the surveyed extents as provisional
  // single-storey park outbuildings and do not count them as verified.
  const covered=frame(shop,-398.445,-219.264,PI/2-.006)
  lowHouse(covered,17.48,12.811,6)
  for(const k of signs){
    covered.block('slab',k*7.936,-6.31,.124,1.318,.571,.109,stone,B,.56)
    covered.block('plain',k*8.688,0,2.185,.101,4.174,.216,0x6f665b,B)
  }
  const hut=frame(shop,-367.976,-254.778,PI+.048)
  lowHouse(hut,4.579,4.531,3)
  hut.block('path',0,-2.76,.119,2.041,1.148,0,stone,G,.74)
  // The narrow northern roof sits in the recess intentionally left free
  // by nanStreet. The adjacent 44 m footprint (650008858) spans open
  // yard and trees. Preserve the two visible light-coloured roof patches
  // and paving instead of extruding it to the estimated 18.1 m.
  lowHouse(frame(shop,-469.08,-80.53,.011),15.26,6.91,5)
  shop.block('path',-470.99,-107.624,.094,10.22,44.12,0,0xafa99e,G,1.78)
  shop.block('base',-476.07,-107.624,.093,.196,44.12,.16,stone,P,1.22)
  for(const [x,n] of yardTrees){
    shop.block('slab',x,n,.094,2.14,2.14,.118,0xb4aa99,P,1.27)
    shop.block('plain',x,n,.212,1.83,1.83,.016,0x6e634a,'green')
  }
  lowHouse(frame(shop,-470.81,-98.73,PI/2+.018),9.273,6.762,3,true)
  lowHouse(frame(shop,-469.03,-116.32,PI/2+.021),7.461,5.13,2,true)
  lowHouse(frame(shop,-395.632,-280.91,-.011),15.176,6.981,5)
  // The OSM circle labelled 怡乐厅 has no corresponding drum or roof
  // over the regularly spaced lawn planting. The current park plan shows
  // a continuous garden here. Keep the remaining canopy outside the mask.
  shop.block('grass',-368.29,-186.23,.105,24.37,24.07,0,0xffffff,'green')
}
