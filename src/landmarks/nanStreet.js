import {frame} from './palaceCining.js'
import {signs,polygon} from './palaceSurface.js'

// 南长街 · © OpenStreetMap contributors, ODbL. Local east/north coordinates
// follow the palace axis. Compare both Beijing-3 surveys (2025, 1_-1_0).
// 468870457/8/9 are sloped, not flat like the initial raster extrusions.
// Align at the mapped walls, since the apparent roof offset to the north
// varies with height. The photographs support the ridges and the step at
// the north end of the street range. Storey spacing, fenestration, eaves,
// parapets and individual rooftop fittings are inferred.
const B='building',R='roof',W='wall'
const stone=0xc7bfb0,grey=0x928e86,slate=0x51565a,wood=0x634237
const turn=Math.PI/2

// Separate returns on the jambs make the windows read at a grazing angle.
// The horizontal bands stop at the corner piers instead of wrapping blindly.
function facade(g,w,d,h,floors,bays,doors,brick,trim,traditional=false,entrance=-1){
  const {block,band}=g
  const pitch=(w-.72)/bays,level=(h-.56)/floors
  block('base',0,0,.037,w+.11,d+.11,.49,grey,B,2.4)
  // Keep the photographed plinth courses on the plinth only. Stretching
  // a single strip over several storeys repeats the coping behind windows.
  block('plain',0,0,.51,w,d,h-.51,brick,B)
  for(const k of signs){
    const y=k*(d/2+.038)
    for(let j=0;j<floors;j++){
      const z=.52+level*j
      block('plain',0,y,z+level-.32,w+.06,.154,.161,trim,B)
      for(let i=0;i<bays;i++){
        const a=(i+.5-bays/2)*pitch,door=k===entrance&&!j&&doors.includes(i)
        const r=pitch*(door?.331:traditional?.363:.309)
        const b=door?.51:z+level*.204,t=z+level*.797
        const panel=(mat,q,u,v,col,n=1)=>band(mat,[a-r,y+k*q,u],[a+r,y+k*q,u],v-u,col,B,n)
        if(door)panel('door',.019,b,t,traditional?0xc9b3a7:0x827870,2)
        else if(traditional){
          panel('plain',.016,b,t,(i+j)%3===1?0x546569:0x425455)
          panel('lattice',.044,t-.43,t,0xbfbfb3,3)
          block('plain',a,y+.097*k,t-.446,2*r,.077,.069,trim,B)
          for(const s of signs)block('plain',a+s*r*.58,y+.084*k,b,.042,.108,t-b-.42,trim,B)
        }
        else{
          panel('plain',.018,b,t,(i+j)%4===1?0x4e6063:0x3d5054)
          block('plain',a,y+.072*k,t-.515,2*r,.077,.055,trim,B)
        }
        for(const s of signs){
          block('plain',a+s*r,y+.084*k,b,.088,.193,t-b,trim,B)
          block('plain',a,y+.091*k,s>0?t-.022:b-.072,r*2+.16,s>0?.164:.254,.094,trim,B)
        }
        block('plain',a,y+.067*k,b,.047,.07,t-b,trim,B)
        if(door){
          for(let e=0;e<3;e++)
            block('slab',a,y+k*(.26+.29*e),.038,2*r+.63,.31,.425-e*.134,stone,B,1.24)
        }
      }
    }
  }
}

// Each of the four folds shares its hip curve with the neighbouring face.
function tiled(g,w,d,h,rise,hip,col){
  const {block,grid,band,quad}=g
  const a=w/2,b=d/2
  const level=(t,s)=>h+rise*(.78*t+.22*t*t)+.163*(1-t)**2*s**6
  for(const k of signs){
    const point=(s,t)=>[(a-hip*t)*s,k*b*(1-t),level(t,s)]
    const end=(s,t)=>[k*(a-hip*t),b*s*(1-t),level(t,s)]
    for(const [pt,span] of [[point,w],[end,d]]){
      const strips=2*Math.round(span/.322),rows=[]
      for(let j=0;j<=6;j++){
        const t=j/6,row=[]
        for(let i=0;i<=strips;i++){
          const p=pt(2*i/strips-1,t)
          p[2]+=(i%2)*.051*(1-t)
          row.push([p,i/13,t])
        }
        rows.push(row)
      }
      grid('plain',rows,col,R)
      for(let i=0;i<12;i++){
        const l=pt(i/6-1,0),r=pt((i+1)/6-1,0)
        band('plain',l,r,-.185,0x454440,R)
      }
    }
    for(const s of signs)for(let j=0;j<6;j++){
      const bevel=(t,q)=>{
        const [x,n,z]=point(s,t)
        return [x+s*q*.131,n-k*q*.12,z+.087-Math.abs(q)*.065]
      }
      for(const q of signs)
        quad('plain',[bevel(j/6,0),bevel(j/6,q),bevel((j+1)/6,q),bevel((j+1)/6,0)],0x797873,R)
    }
  }
  block('plain',0,0,h-.33,w-.22,d-.22,.247,wood,B)
  block('plain',0,0,h-.141,w-.12,d-.12,.152,slate,R)
  block('plain',0,0,h+rise-.057,w-2*hip+.31,.374,.25,0x767572,R)
}

function hipRange(shop,x,n,w,d,a,h,rise,bays,doors,floors=1,tone=0x666762,entrance=-1){
  const g=frame(shop,x,n,a)
  facade(g,w-.97,d-1.11,h-.206,floors,bays,doors,0xaaa498,wood,true,entrance)
  tiled(g,w,d,h,rise,Math.min(d*.476,w*.334),tone)
}

function flatRange(shop,x,n,w,d,a,h,floors,bays,doors,brick=0xd0c5b5){
  const g=frame(shop,x,n,a),{block}=g
  facade(g,w,d,h,floors,bays,doors,brick,0xbfb7ac)
  block('slab',0,0,h,w+.1,d+.1,.1,0x9f9c92,R,1.5)
  for(const k of signs){
    block('base',0,k*(d/2-.105),h+.1,w,.21,.49,0xbdb7aa,R,2.4)
    block('plain',0,k*(d/2-.105),h+.58,w+.055,.286,.095,0xb3a99a,R)
    block('base',k*(w/2-.105),0,h+.1,.21,d-.42,.49,0xbbb3a8,R,1.83)
    block('plain',k*(w/2-.105),0,h+.58,.286,d-.42,.095,0xb3a99a,R)
  }
  return g
}

function street(shop){
  // 627816470 changes width at the north end. Follow the offset of the two
  // long edges, both of which are slightly oblique to the palace axis.
  const angle=turn+.0283
  const long=flatRange(shop,-506.75,-11.53,160.14,9.17,angle,11.56,3,41,[5,17,28,39])
  const head=flatRange(shop,-511.37,87.52,38.14,12.82,angle,11.89,3,10,[3,8])
  const vent=(g,x,n,y,w,d,h)=>{
    g.block('base',x,n,y,w,d,h,0xa19e96,R,1.34)
    g.block('plain',x,n,y+h,w+.132,d+.132,.077,0xc1bcaf,R)
    for(const k of signs)g.block('plain',x,n+k*(d/2+.02),y+h*.32,w*.88,.052,h*.5,slate,R)
  }
  for(const x of [-73,-49.1,-21.4,16.3,42.6,70.5])
    long.block('plain',x,0,11.664,.119,8.72,.053,0x807e77,R)
  vent(long,44.66,-.79,11.66,2.46,1.48,.79)
  vent(long,14.9,.1,11.66,2.62,1.62,.67)
  vent(head,-3.7,.48,11.99,2.78,1.43,.89)
  // 650006039. Set-back northern part and an independent southern roof.
  const south=flatRange(shop,-504.13,-216.03,83.64,18.42,turn+.0158,13.83,4,21,[3,10,17])
  const neck=flatRange(shop,-502.51,-153.46,40.89,13.43,turn+.0194,12.96,4,10,[4,8])
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)
    vent(south,-23.36+i*3.59,4.36-j*3.36,13.93,2.35,2.03,.84)
  for(const n of [-4.37,0,4.37])vent(neck,-16.68,n,13.06,2.31,2.68,.79)
  // Two adjacent records belong to the same shallow return at the corner.
  flatRange(shop,-513.05,189.21,24.01,8.69,turn+.043,4.05,1,7,[1,5],0xbeb6a7)
}

function corner(shop){
  // North edge meets 650006877. Set back the upper return to leave the
  // indentation at the north-west, and clear the surveyed bank on the east.
  const {block,horizontal}=shop
  horizontal('path',polygon(-463.8,-65.24,32.93,40.94),.095,0xb3aca0,'ground',1.86)
  hipRange(shop,-452.84,-62.14,46.41,11.36,turn+.0088,13.64,3.21,13,[2,6,10],4,0x555757,1)
  hipRange(shop,-461.93,-41.52,12.16,7.32,turn+.011,10.61,2.14,3,[1],3)
  hipRange(shop,-468.66,-49.21,15.15,9.54,.0102,10.17,2.38,5,[2],3)
  hipRange(shop,-468.84,-67.83,16.47,10.67,.0102,6.43,2.49,5,[1,3],2)
  // The apron beside the main roof and the irregular short range south of it.
  block('path',-457.55,-97.04,.05,16.46,20.23,.064,stone,'ground',1.66)
  hipRange(shop,-457.63,-94.17,13.35,9.47,.015,3.63,1.84,4,[1])
  flatRange(shop,-459.77,-102.37,7.15,5.18,turn+.014,3.28,1,2,[0])
  for(const [x,n,w,d] of [[-446.5,-62.64,.62,47.09],[-442.01,-85.86,8.56,.61]]){
    block('base',x,n,.032,w,d,.71,0x958d80,W,1.28)
    block('slab',x,n,.742,w+.1,d+.1,.136,stone,W,1.38)
  }
}

// West of the park. In both seasons, the contiguous footprint 650009394
// resolves into two pale narrow roofs, a court and low southern returns.
// Keep their common yard visible from the street and from the air.
function serviceCourt(shop){
  const {block}=shop
  block('court',-449.01,-296.46,.074,60.88,57.71,0,0xbcb4a9,'ground',1.49)
  const nearWhite=0xd8d5ca
  for(const [n,tint] of [[-273.16,0xb5bab4],[-283.08,0xa0aab1]]){
    const g=frame(shop,-455.7,n,-.015)
    facade(g,30.24,7.83,3.58,1,10,[2,6,8],0xcfc8b7,0xb9b4a6)
    for(const k of signs){
      const pt=(u,v,z=0)=>[u,k*4.27*(1-v),3.58+.59*v+z]
      g.quad('plain',[pt(-15.48,0),pt(15.48,0),pt(15.48,1),pt(-15.48,1)],k>0?tint:nearWhite,R)
      for(let i=0;i<=26;i++){
        const a=30.92*(i/26-.5)
        g.quad('plain',[pt(a,0,.044),pt(a+.045,0,.044),pt(a+.045,1,.044),pt(a,1,.044)],0xd0d6d6,R)
      }
      g.block('plain',0,k*4.22,3.46,31,.15,.135,0x787d7e,R)
      g.face('plain',[[k*15.12,-4.03,3.57],[k*15.12,4.03,3.57],[k*15.12,0,4.17]],nearWhite,B)
    }
    g.block('plain',0,0,4.13,31,.21,.121,grey,R)
  }
  // The north-facing range stops short of the pair of service roofs.
  flatRange(shop,-477.99,-287.81,33.65,4.45,turn-.021,4.13,1,8,[1,4,6])
  flatRange(shop,-445.16,-297.62,18.21,7.67,turn-.01,4.17,1,5,[3])
  flatRange(shop,-455.61,-307.91,14.22,7.21,.006,3.89,1,4,[0,3])
  hipRange(shop,-458.13,-317.54,29.16,10.28,Math.PI-.016,4.21,2.31,8,[2,5])
  // The eastern ranges have different roof spans. A short return along
  // the north wall and a clear path towards the west garden are visible.
  hipRange(shop,-435.54,-288.55,38.33,9.86,turn+.009,4.28,1.97,10,[2,7])
  hipRange(shop,-423.86,-298.43,23.49,13.21,turn+.006,6.92,2.72,6,[1,4],2)
  flatRange(shop,-420.92,-271.56,19.03,4.44,.017,3.29,1,5,[2])
  for(const [x,n,w,d] of [[-473.64,-286.27,.4,27.11],[-457.75,-266.92,33.87,.41],
    [-425.64,-266.91,29.97,.41],[-440.37,-316.26,.41,16.1]]){
    block('base',x,n,.062,w,d,2.3,grey,W,2.3)
    block('plain',x,n,2.36,w+.14,d+.14,.191,0x71736d,W)
  }
}

export const nanStreetTrees=[
  [-478.36,-56.74,7.85,2.82],[-475.12,-58.21,6.94,2.25],[-463.26,-57.6,8.24,2.14],
  [-464.1,-87.63,6.9,2.03],[-450.07,-102.59,7.73,2.69],[-456.32,-110.04,8.14,2.95],
  [-422.3,-280.19,7.18,3.24],[-413.98,-288.51,7.68,2.66],[-462.07,-278.23,6.6,2.55],
  [-470.95,-308.36,7.22,2.48],[-432.61,-313.98,7.6,3.28]
]

export function buildNanStreet(shop){
  street(shop)
  corner(shop)
  serviceCourt(shop)
  // #326, small divided canopy in the summer survey. Leave the footway open.
  const g=frame(shop,-513.478,165.119,-.096)
  g.block('path',0,0,.112,5.681,2.449,0,0xbdb7ad,'ground',1.15)
  for(const x of [-2.453,0,2.453]){
    for(const n of [-.898,.898]){
      g.block('base',x,n,.112,.191,.192,.154,stone,B)
      g.block('plain',x,n,.266,.089,.094,2.101,0x71787b,B)
    }
    g.block('plain',x,0,2.367,.128,2.161,.133,0x787c7a,B)
  }
  for(const side of signs){
    const x=side*1.337
    g.block('plain',x,0,2.5,2.617,2.145,.115,side<0?0xdcdacf:0xc5c7c4,R)
    for(const v of [-1.07,-.539,0,.539,1.07])
      g.block('plain',x+v,0,2.615,.032,2.147,.027,0x91989b,R)
    g.block('plain',x,.866,.58,2.08,.237,.069,0x7b6451,B)
    g.block('plain',x,1.028,2.459,2.63,.064,.107,0x6c7475,B)
  }
}
