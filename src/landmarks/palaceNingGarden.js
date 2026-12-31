import {ShapeUtils,Vector2} from 'three'
import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {rolledRoof,glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 宁寿宫后区, west garden, central retirement apartments and eastern
// residential courts. © OpenStreetMap contributors, ODbL. Checked against
// June and winter Beijing-3, tile 1_0_-1. Heights except Leshou Tang,
// obscured passages, subsidiary openings, garden contours and individual
// tree positions are estimates. The rockeries are original mesh studies.
// Palace Museum entries with the site plan, photographs and descriptions.
// https://www.dpm.org.cn/explore/building/236440.html
// https://www.dpm.org.cn/explore/building/236495.html
// https://www.dpm.org.cn/explore/building/236512.html
// https://www.dpm.org.cn/explore/building/236478.html
// https://www.dpm.org.cn/explore/building/236514.html
// https://www.dpm.org.cn/explore/building/236458.html
// https://www.dpm.org.cn/explore/building/236470.html
// https://www.dpm.org.cn/explore/building/236516.html
// https://www.dpm.org.cn/explore/building/236480.html
// https://www.dpm.org.cn/explore/building/236571.html
// https://img.dpm.org.cn/Uploads/Picture/dc/2656[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/2021/12/07/s61aebd1807da7.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/2671[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef691e9e52.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5eff004189c37.jpg
const B='building',R='roof',W='wall',G='ground'
const red=0x922d20,wood=0x64241c,gold=0xe2af52,pale=0xe8e0ce,grey=0xa7a398
const blue=0x284878,jade=0x33715a,teal=0x246259,ink=0x272c27
const pi=Math.PI,tau=pi*2,turn=pi/2
const {sin,cos,ceil,round}=Math
const axis=-.0076
export {base,steps,front,range,rock,hill,courtPath,burner}
export const ningGardenTrees=[
  [246.64,746.51,8.3,3.4],[253.11,746.67,6.6,2.9],[255.27,757.9,9.4,3.8],
  [258.14,766.98,12.73,5.87],[251.74,769.66,8.85,4.18],[269.62,764.34,8.65,3.01],
  [249.32,780.51,7.6,3.23],[264.84,779.1,9.31,3.27],[253.83,794.79,9.84,3.15],
  [261.66,800.73,8.58,2.9],[267.38,815.828,7.38,2.17],[253.836,817.926,9.37,3.4],
  [255.276,833.369,8.8,3.65],[269.28,834.9,8.13,3.19],[248.58,837.7,7.39,2.63],
  [252.24,853.94,9.16,3.21],[254.32,859.71,11.54,3.31],[271.264,859.231,10.39,3.42],
  [247.28,864.195,8.639,3.165],[248.81,880.83,7.31,2.07],[246.8,891.51,7.88,2.637],
  [260.367,892.442,9.44,3.81],[266.64,891.36,9.8,3.931],[287.134,757.54,10.2,3.49],
  [305.8,757.84,11.44,4.28],[284.71,796.32,12.4,3.84],[309.62,796.58,12.21,3.71],
  [285.2,842.42,8.4,3.5],[308.88,843.6,9.43,3.83],[324.381,870.28,11.149,3.55],
  [330.6,890.15,10.73,3.94],[342.27,893.87,11.214,4.29],[350.95,866.41,9.21,3.61],
  [332.48,801.31,9.07,3.823],[343.591,800.51,8.337,3.84],[338.51,837.45,7.821,2.192]
]

function base(g,w,d,h){
  g.block('base',0,0,.092,w,d,h-.217,grey,B,1.891)
  g.block('slab',0,0,h-.125,w+.097,d+.097,.125,pale,B,1.29)
}
function steps(g,x,n,w,h){
  const count=ceil((h-.12)/.145)
  for(let i=0;i<count;i++)g.block('slab',x,n-.338*(i+.5),.12,w,.352,(h-.12)*(1-i/count),pale,B,1.284)
  for(const s of signs){
    const a=[x+w*s/2,n-.338*count,.132],b=[a[0],n,h]
    g.band('base',a,b,.167,pale,B)
    g.quad('plain',[[a[0]-.087,a[1],.299],[a[0]+.087,a[1],.299],
      [b[0]+.087,n,h+.167],[b[0]-.087,n,h+.167]],pale,B)
  }
}

function front(g,w,d,z,H,count,doors,opt={}){
  const {block,drum,band}=g
  const pitch=w/count,n=-d/2,k=n+(opt.setback??1.153),lintel=z+H-.946
  for(let j=0;j<=count;j++){
    const x=(j-count/2)*pitch
    if(j!==opt.sharedCorner){
      if(opt.square)block('column',x,n,z,.251,.261,H-.537,0xdb9b83,B)
      else drum('column',x,n,z,.154,.149,H-.496,opt.dark?0x987360:0xc3846f,B,9)
      drum('base',x,n,z,.226,.221,.153,pale,B,8)
      block('cuff',x,n,lintel-.088,.406,.419,.385,pale,B)
    }
    if(j===count)continue
    const m=x+pitch*.5,door=doors.includes(j)
    const panel=(mat,X,b,y,W,h,c,t=1)=>band(mat,[X-W/2,b,y],[X+W/2,b,y],h,c,B,t)
    if(!opt.open&&!(opt.clear&&door)){
      const y=z+(door?.052:.742),steps=door?(count===9&&j!==4?2:4):3
      block('plain',m,k,z,pitch,.197,H-.929,wood,B)
      if(!door)panel('base',m,k-.174,z,pitch-.086,.706,grey)
      for(let i=0;i<steps;i++){
        const u=x+(i+.5)*pitch/steps,a=pitch/steps-.104
        panel(door?'door':'plain',u,k-.119,y,a,lintel-y-.849,door?0xd1a583:opt.glass?0x938a79:0x685242)
        panel('lattice',u,k-.158,lintel-.845,a,.751,opt.glass?0xdabda1:0xbb8977,2)
        if(door&&!opt.glass)panel('bronze',u,k-.182,y+.121,a*.78,.631,0xba955f)
        if(opt.glass){
          const bottom=y+(door?.434:.147),top=lintel-.983,mid=bottom+.558*(top-bottom)
          panel('plain',u,k-.187,bottom,a-.139,mid-bottom,door?0x584534:0xb5b2a2)
          panel('lattice',u,k-.188,mid,a-.136,top-mid,door?0x988366:0xb9a18e,1.22)
          for(const x of [bottom,mid,top])panel('plain',u,k-.202,x,a-.067,.057,red)
          for(const s of signs)panel('plain',u+s*(a/2-.05),k-.21,bottom,.059,top-bottom,red)
        }else if(!door){
          panel('lattice',u,k-.182,y+.094,a-.094,lintel-y-1.092,0x987967,1.717)
          panel('plain',u,k-.196,(lintel+y)/2-.44,a-.044,.093,wood)
        }
      }
      if(!door&&opt.awning){
        const p=(s,t)=>[m+s*pitch*.467,k-.182-t*.486,lintel-.144-t*.647]
        g.quad('lattice',[p(-1,1),p(1,1),p(1,0),p(-1,0)],0x896046,B,5)
      }
    }
    if(opt.rail){
      block('plain',m,n-.073,z+.841,pitch,.121,.119,wood,B)
      block('lattice',m,n-.071,z+.163,pitch-.162,.072,.656,0xb47a66,B,.678)
    }
    block('tie',m,n,lintel,pitch,.445,.419,pale,B,pitch)
    block('dougong',m,n-.073,lintel+.406,pitch,.586,.367,0xbccaa7,B,pitch/4)
    for(const s of signs)block('plain',m+s*(pitch/2-.275),n-.081,lintel-.196,.492,.217,.203,teal,B)
  }
  if(opt.name){
    const x=opt.nameX??0,y=lintel-.129
    block('plain',x,n-.371,y,2.131,.152,.727,0x272723,B)
    for(const v of [y,y+.658])block('plain',x,n-.469,v,2.211,.065,.057,gold,B)
    glyph(g,x,n-.477,y+.373,1.923,.527,[...opt.name].reverse().join(''))
  }
}

// A bay is measured at the outer column line. The body stops at the
// rear of the porch, leaving visible recesses behind the red columns.
function range(g,w,d,count,opt={}){
  const z=opt.z??.592,levels=opt.levels??1,H=opt.H??4.352
  const W=w-1.628,D=d-1.49
  const doors=opt.doors??[Math.floor(count/2)]
  const setback=opt.setback??Math.min(1.216,D*.28)
  base(g,W+.797,D+.741,z)
  if(!opt.open&&!opt.clear)
    g.block('plaster',0,setback/2,z,W-.162,D-setback,H*levels-.516,0xd4a999,'wall')
  for(let j=0;j<levels;j++){
    const h=z+H*j
    front(g,W,D,h,H,count,doors,{...opt,setback,rail:j>0,name:j===levels-1?opt.name:null})
    if(j)g.block('plain',0,0,h-.273,W+.362,D+.692,.277,wood,B)
    if(opt.sides||opt.open)for(const k of signs){
      const side=frame(g,0,0,k*turn)
      // The return starts or ends at a post already carried by the facade.
      const bays=opt.sides||1,sharedCorner=Math.sin(k*turn)>0?0:bays
      front(side,D,W,h,H,bays,[],{...opt,rail:j>0,name:null,setback:0,sharedCorner})
    }
  }
  const eave=z+H*levels
  g.block('rafter',0,0,eave-.513,W+.562,D+.497,.388,0x89694f,R,1.763)
  if(opt.stair!==false)for(const j of doors)steps(g,(j+.5-count/2)*W/count,-(D+.734)/2,opt.step??Math.min(4.169,W/count*.854),z)
  if(opt.cover==='none')return
  if(opt.cover==='roll')rolledRoof(g,w,d,eave,opt.rise??d*.312,opt.green!==false)
  else if(opt.cover==='gable')palaceRoof(g,0,0,w,d,eave,opt.rise??d*.33,w-d*.657,0,0,false,true)
  else pitchRoof(g,w,d,eave,eave+(opt.rise??d*.281),opt.cover!=='grey')
}

function vase(g,x,n,z,size,c){
  const parts=[[.491,.43,.153],[.306,.594,.381],[.594,.487,.225],[.487,.526,.073]]
  for(const [a,b,h] of parts){
    g.drum('plain',x,n,z,a*size,b*size,h*size,c,B,14)
    z+=h*size
  }
  g.drum('plain',x,n,z,.43*size,.432*size,.013,ink,B,14)
}

function burner(g,x,n){
  const c=0x394137
  g.drum('base',x,n,.14,.979,.929,.246,pale,B,18)
  for(const k of signs){
    g.drum('plain',x+k*.378,n,.376,.119,.156,.332,c,B,8)
    g.block('plain',x+k*.627,n,1.091,.124,.141,.605,c,B)
    g.block('plain',x+k*.529,n,1.63,.265,.186,.098,c,B)
  }
  vase(g,x,n,.671,.981,c)
  g.drum('plain',x,n,1.487,.497,.491,.64,c,B,8)
  for(let i=0;i<8;i++){
    const a=i*pi/4
    g.drum('plain',x+.519*cos(a),n+.519*sin(a),1.483,.046,.047,.617,0x596759,B,6)
  }
  g.drum('plain',x,n,2.114,.734,.265,.361,c,B,8)
  g.drum('plain',x,n,2.472,.217,.042,.41,c,B,10)
}

function lodgings(shop,add){
  const floor=(x,n,w,d)=>shop.block('court',x,n,.084,w,d,.051,0xbdb6aa,G,.547)
  floor(296.249,815.221,41.395,162.78)
  floor(336.728,841.072,37.751,114.123)
  shop.block('path',296.49,813.453,.137,2.47,135.487,.019,pale,'road',1.219)
  add(40629260,g=>range(g,22.825,12.117,3,{z:1.012,H:5.386,clear:true,doors:[1],cover:'gable',sides:3}))
  for(const k of signs){
    const east=k>0
    add(east?40629280:40629282,g=>range(g,16.22,east?7.594:8.917,5,{glass:true}),-k*turn)
    add(east?40629281:40629284,g=>range(g,11.865,3.774,4,{open:true,stair:false,H:3.362}),-k*turn)
  }
  add(40629278,g=>{
    range(frame(g,0,2.456,0),37.241,17.117,9,{z:1.11,H:6.594,square:true,doors:[3,4,5],stair:false,glass:true,cover:'gable',rise:5.11})
    const fore=frame(g,-2.593,-7.947,0)
    range(fore,21.148,6.396,4,{z:1.103,H:5.184,square:true,clear:true,doors:[1,2],name:'養性殿',cover:'roll',green:false})
    for(const k of signs)vase(fore,k*6.012,-5.343,.139,.987,ink)
  },-.012)
  add(40629276,g=>{
    // Museum dimensions are at the outer columns, below the eaves.
    const z=1.17,H=8.701
    base(g,37.184,24.318,z)
    g.block('plaster',0,.411,z,32.044,18.731,H-.431,0xc88678,W)
    for(const k of signs){
      front(frame(g,0,0,k<0?0:pi),36.15,23.2,z,H,7,[2,3,4],{setback:2.751,name:k<0?'樂壽堂':null,glass:true})
      front(frame(g,0,0,k*turn),23.2,36.15,z,H,3,[1],{setback:2.023})
      steps(g,k*4.086,-12.148,5.487,z)
      vase(g,k*14.283,-14.17,.15,1.279,ink)
      burner(g,k*8.113,-13.461)
    }
    steps(g,0,-12.168,2.556,z)
    g.block('rafter',0,0,z+H-.489,36.875,23.887,.382,wood,R,2.744)
    palaceRoof(g,0,0,38.467,27.143,z+H,18.12-z-H,22.578,0,0,false,true)
  },-.0164)
  add(43525095,g=>{
    range(g,33.36,14.827,7,{H:5.983,z:.935,cover:'gable',stair:false})
    range(frame(g,-.47,-8.783,0),23.68,4.411,5,{z:.932,H:5.29,clear:true,doors:[1,2,3],name:'頤和軒',cover:'gable',rise:1.659})
    range(frame(g,-.384,8.738,pi),19.472,4.265,3,{z:.928,H:5.161,cover:'gable',stair:false})
    for(const s of signs)burner(g,s*4.381,-16.951)
  },0)
  add(43525096,g=>range(g,9.881,9.719,3,{open:true,H:4.733,sides:3,stair:false}),turn)
  add(40629275,g=>range(g,30.581,10.029,7,{H:4.297,levels:2,cover:'gable',name:'景祺閣',glass:true,sides:3,stair:false}),0)
  add(40628843,g=>{
    range(g,19.674,13.65,5,{z:1.022,H:5.403,sides:5,cover:'none',name:'景福宮',glass:true})
    for(const k of [-1,0,1])rolledRoof(frame(g,0,k*4.565,0),19.679,4.611,6.443,1.599,true)
  },-.03)
  for(const [id,w,d,n,levels,angle] of [
    [40628836,17.462,10.557,5,1,0],[40628841,16.914,9.653,5,1,0],[40628840,14.965,10.022,5,1,0],
    [40628845,25.57,7.946,7,2,0],[40628846,11.212,8.286,3,2,0],[40628842,27.121,5.87,7,1,pi],
    [40628835,8.561,6.678,3,1,turn],[40628839,8.541,6.785,3,1,-turn],
    [40628837,7.114,6.783,3,1,-turn],[40628838,8.899,6.062,3,1,turn],
    [650020278,8.054,6.169,3,1,turn],[650020279,7.252,5.468,3,1,-turn]
  ])add(id,g=>range(g,w,d,n,{levels,H:3.621,glass:true,cover:'roll',green:n!==7}),angle+axis)
}

// Pitted limestone masses built as nested irregular belts. A mass can
// be stacked over an empty span to bridge a path through the rocks.
function rock(g,x,n,z,rx,rn,h,seed){
  const col=[0x877f71,0xaaa493,0x827c73,0xa69b87,0x988e7e,0x857f72,0x716e66]
  const at=(j,u)=>{
    const i=j%13,t=i*tau/13+seed+.078*sin(u*5+seed)
    const f=(.68+.278*sin(u*4.41+.27))*(1+.224*cos(5*t+seed)+.198*sin(t*9+u*8+seed))
    return [x+rx*(f*cos(t)+.116*sin(u*5)),n+rn*(f*sin(t)+.083*cos(u*7)),z+h*(u+.085*sin(7*t+u*26))]
  }
  const paint=(p,c)=>g.face('base',p,c,G,p.map(([x,n,z])=>[.241*(x+n)+.043*z,.761*z+.186*n]))
  for(let j=0;j<13;j++){
    for(let k=0;k<5;k++){
      const a=k/5,b=a+.2,r=round((1+sin(k*7+j*3+seed))*11)
      const p=at(j,a),q=at(j+1,a),u=at(j+1,b),v=at(j,b)
      paint([p,q,u,v],col[(k+r)%col.length])
      if(r%4===2){
        const mid=(a,b,t)=>a.map((x,l)=>x+t*(b[l]-x))
        paint([p,q,mid(q,u,.085),mid(p,v,.117)],0x67645e)
      }
    }
    paint([at(j,1),at(j+1,1),[x,n,z+h*1.027]],col[j%3])
  }
}
function hill(g,x,n,w,d,h,seed){
  rock(g,x,n,.113,w*.415,d*.415,h,seed)
  const N=ceil(1.27*(w+d))
  for(let j=0;j<N;j++){
    const t=tau*j/N,a=seed+j*.718
    const r=.32+.132*sin(a*37.29)
    const u=x+w*r*cos(t),v=n+d*r*sin(t)
    const height=h*(.73+.22*sin(a*7.18)-.674*r)
    rock(g,u,v,.107,.711+.51*cos(11*a),.94+.54*sin(13*a),height,a)
    if(j%4===0)rock(g,u,v,height-.07,.483,.603,.527+.31*cos(a*31),a+7)
  }
}
function courtPath(g,p,q,w,z=.139){
  const d=Math.hypot(p[0]-q[0],p[1]-q[1])
  frame(g,(p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(q[1]-p[1],q[0]-p[0]))
    .block('path',0,0,z,d,w,.015,0xd4cbbd,'road',.872)
}

function pavilion(g,leaves,r,z,H,colour,plum=false){
  const {drum,grid}=g,sides=leaves*8
  const curve=t=>r*(1+(plum?.157:.073)*cos(t*leaves))
  const point=(t,h,scale=1)=>[scale*curve(t)*cos(t),scale*curve(t)*sin(t),h]
  for(let i=0;i<leaves;i++){
    const t=tau*i/leaves,a=point(t,z,.663),b=point(t+tau/leaves,z,.663)
    drum('base',...a,.193,.176,.148,pale,B,8)
    drum('column',a[0],a[1],z+.147,.124,.119,H-.323,0xb98068,B,10)
    g.band('tie',[a[0],a[1],z+H-.415],[b[0],b[1],z+H-.415],.406,pale,B)
    if(i!==leaves-2)for(const y of [.121,.719])g.band('plain',[a[0],a[1],z+y],[b[0],b[1],z+y],.083,red,B)
  }
  drum('slab',0,0,z-.198,r*.901,r*.858,.206,pale,B,leaves)
  const tile=(j,u,dy=0)=>{
    const t=j*tau/sides
    return point(t,z+H+r*(.249*u+.58*u*u+.136*cos(t*leaves)*(1-u)**4)+dy,1-u)
  }
  grid('liuli',Array.from({length:9},(_,i)=>Array.from({length:sides+1},(_,j)=>
    [tile(j,i/8,j%2?.034:0),j/10,i/4])),colour,R)
  for(let j=0;j<sides;j++)g.band('liuli',tile(j,0,-.122),tile(j+1,0,-.122),.151,gold,R)
  for(let i=0;i<leaves;i++)for(let j=0;j<8;j++)g.band('liuli',tile(8*i,j/8),tile(8*i,(j+1)/8),.107,gold,R)
  drum('liuli',0,0,z+H+r*.817,.187,.06,.475,gold,R,10)
}

function stream(g){
  // Paired scalloped channels for floating cups. The visible surface is
  // just below the lighter granite lip in the open platform.
  const p=[[1.76,-.24],[1.97,.722],[1.327,1.192],[1.069,1.978],[.445,2.023],
    [.112,1.489],[-.343,1.356],[-1.256,1.746],[-1.808,1.098],[-1.476,.379],
    [-1.637,-.183],[-1.871,-1.019],[-1.264,-1.658],[-.702,-1.306],[.041,-1.565],
    [.516,-2.076],[1.212,-1.916],[1.283,-1.307],[.941,-.66],[.351,-.493],
    [-.412,-.79],[-.858,-.311],[-.747,.584],[-.125,.844],[.481,.539],[.536,.066],[.113,-.122]]
  const spline=[]
  for(let i=0;i<p.length-1;i++)for(let k=0;k<5;k++){
    const t=k/5,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(i+2,p.length-1)]
    spline.push(b.map((v,j)=>v+.5*t*((c[j]-a[j])+t*((2*a[j]-5*v+4*c[j]-d[j])+t*(-a[j]+3*v-3*c[j]+d[j])))))
  }
  // Cut a rounded opening right through the slab. The lip and channel
  // wall follow the outline, with the water 72 mm below the rim.
  const edge=(r)=>{
    const strip=signs.map(s=>spline.map(([x,n],j)=>{
      const [u,v]=spline[Math.max(j-1,0)],[X,N]=spline[Math.min(j+1,spline.length-1)]
      const angle=Math.atan2(N-v,X-u)
      return [x+r*s*sin(angle),n-r*s*cos(angle)]
    }))
    const cap=(j,s)=>{
      const [x,n]=spline[j],[a,b]=strip[s][j],first=Math.atan2(b-n,a-x)
      return Array.from({length:9},(_,k)=>{
        const t=first-(k+1)*pi/10
        return [x+r*cos(t),n+r*sin(t)]
      })
    }
    return [...strip[0],...cap(spline.length-1,0),...strip[1].slice().reverse(),...cap(0,1)]
  }
  const rim=edge(.171),inner=edge(.146),bed=edge(.134)
  const frame=[[-5.707,-2.823],[5.707,-2.823],[5.707,2.823],[-5.707,2.823]]
  const shape=(outer,holes,y,m,col)=>{
    const ring=p=>p.map(v=>new Vector2(...v)),all=[outer,...holes].flat()
    for(const tri of ShapeUtils.triangulateShape(ring(outer),holes.map(ring))){
      const p=tri.map(i=>[...all[i],y])
      g.face(m,p,col,G,p.map(([u,v])=>[u*.574,v*.63]))
    }
  }
  shape(frame,[rim],.489,'slab',0xc9c6bc)
  shape(bed,[],.417,'liuli',0x39483e)
  for(let i=0;i<rim.length;i++){
    const j=(i+1)%rim.length
    for(const [a,b,z,h,c] of [[rim,inner,.489,.477,0x9f9682],[inner,bed,.477,.397,0x595645]]){
      g.quad('plain',[[...a[i],z],[...a[j],z],[...b[j],h],[...b[i],h]],c,G)
    }
  }
  for(let i=0;i<4;i++)g.band('base',[...frame[i],.364],[...frame[(i+1)%4],.364],.125,grey,G,4)
  // Fine joints in the surrounding granite stop at the carved channel.
  for(const k of signs)for(const u of [2.435,3.472,4.691]){
    const x=k*u
    g.quad('plain',[[x,-2.79,.491],[x+.008,-2.79,.491],[x+.008,2.79,.491],[x,2.79,.491]],0x7f7b70,G)
  }
  for(const k of signs){
    g.block('base',k*2.921,0,.474,.257,4.982,.616,pale,B,1.236)
    for(const s of signs){
      g.block('base',k*2.921,s*2.396,.472,.309,.343,.717,pale,B)
      g.drum('post',k*2.921,s*2.396,1.183,.152,.119,.273,pale,B,8)
    }
  }
}

function fuwang(g){
  const trim=(shop,rise,w,d,z)=>{
    for(let side=0;side<4;side++){
      const e=frame(shop,0,0,turn*side),width=side%2?d:w,depth=side%2?w:d
      const p=(u,t)=>[u*width/2*(1-t),-depth/2*(1-t),z+rise*(.51*t+.49*t*t)+
        Math.min(1.1,d*.042)*Math.abs(u)**7*(1-t)**3]
      for(let j=0;j<32;j++){
        const a=j/16-1,b=a+.0625
        e.band('liuli',p(a,0),p(b,0),.121,blue,R)
      }
      for(let j=0;j<6;j++){
        const a=p(1,j/6),b=p(1,(j+1)/6)
        e.band('liuli',a,b,.312,blue,R)
      }
    }
  }
  range(g,21.99,21.43,5,{z:1.167,H:4.795,sides:5,cover:'none',step:3.372})
  palaceRoof(g,0,0,22.115,21.627,5.981,2.893,10.76,10.133)
  const upper=frame(g,0,0,0)
  g.block('plain',0,0,8.274,11.76,11.188,.613,wood,B)
  for(let i=0;i<4;i++)front(frame(upper,0,0,turn*i),10.735,10.735,8.837,4.672,3,[1],{rail:true,setback:1.05})
  g.block('plain',0,0,8.826,8.427,8.428,4.364,wood,B)
  palaceRoof(g,0,0,14.265,14.265,13.593,4.964,0,0,0,true)
  trim(g,4.964,14.265,14.265,13.593)
  for(let side=0;side<4;side++){
    const edge=frame(g,0,0,turn*side)
    const x=side%2?10.814:11.057,n=side%2?11.057:10.814
    const p=u=>[x*u,-n,5.981+.906*Math.abs(u)**7]
    for(let j=0;j<32;j++)edge.band('liuli',p(j/16-1),p((j+1)/16-1),.142,blue,R)
  }
}

function westGarden(shop,add){
  const floor=(x,n,w,d)=>shop.block('court',x,n,.074,w,d,.058,0xb7ad98,G,.502)
  floor(256.793,823.27,36.151,167.368)
  const trail=[[256.843,741.59],[256.758,745.93],[251.409,750.219],[255.185,754.482],[256.839,763.64],
    [256.87,775.42],[256.778,786.24],[256.714,793.435],[260.516,797.487],[256.137,802.493],
    [256.157,815.5],[256.18,821.411],[251.517,827.324],[251.735,837.341],[264.053,841.23]]
  for(let i=1;i<trail.length;i++)courtPath(shop,trail[i-1],trail[i],1.448)
  // Gu Hua Xuan and the first rock garden.
  add(42681394,g=>range(g,7.069,4.835,3,{z:.421,H:3.688,cover:'roll',clear:true}))
  add(40629271,g=>range(g,14.09,8.231,3,{z:.913,H:4.541,open:true,cover:'roll',name:'古華軒'}))
  add(43525091,g=>{hill(g,0,0,3.17,3.22,2.31,.41);pavilion(g,4,2.054,2.327,2.731,jade)})
  add(43525092,g=>{
    const carved={...g,block:(m,x,n,z,w,...args)=>{
      if(m!=='slab'||w<10)g.block(m,x,n,z,w,...args)
    }}
    range(carved,12.148,6.297,3,{z:.489,H:3.381,sides:1,open:true,cover:'roll',green:false})
    stream(g)
  },turn+axis)
  hill(shop,257.57,750.48,10.723,5.62,3.61,1.144)
  hill(shop,263.35,765.228,8.167,6.16,3.142,3.71)
  hill(shop,246.49,776.46,6.58,6.167,2.944,2.35)
  add(1341826229,g=>range(g,12.147,7.876,3,{z:.818,H:3.54,glass:true,cover:'roll'}))
  add(1341826227,g=>range(g,10.108,5.231,3,{z:1.462,H:3.221,open:true,cover:'roll'}),turn)
  // Sui Chu Tang and linked side ranges enclosing the second court.
  add(42681408,g=>{
    range(g,7.415,3.034,3,{z:.476,H:3.317,cover:'roll',clear:true})
    for(const k of signs){
      g.block('liuli',k*1.025,-.26,.502,.143,1.471,2.468,jade,B)
      g.drum('plain',k*1.383,-1.017,2.471,.034,.111,.49,gold,B,8)
    }
  })
  add(40629269,g=>range(g,16.963,9.767,5,{H:4.683,z:1.024,step:3.337,clear:true,awning:true,glass:true,name:'遂初堂',cover:'roll'}))
  for(const s of signs)add(s>0?40629268:40629267,g=>range(g,17.211,7.695,5,{z:.823,H:3.674,glass:true,cover:'roll'}),-s*turn)
  hill(shop,254.862,796.346,4.226,3.631,1.85,2.99)
  for(const k of signs)vase(shop,256.156+k*3.431,804.513,.132,.815,grey)
  // The third court has a divided ridge with an open crevice, a small
  // bridge across it and a stair running up to the high square pavilion.
  add(40629272,g=>range(g,13.677,9.214,3,{H:3.341,levels:2,cover:'roll'}),turn)
  add(40629273,g=>range(g,12.24,8.763,3,{H:3.784,sides:1,name:'三友軒',cover:'roll'}))
  add(1341826245,g=>range(g,20.042,10.152,5,{H:3.693,levels:2,name:'萃賞樓',cover:'roll',green:false}))
  for(const [x,n,w,d,h,s] of [[257.406,824.651,8,6,3.194,.708],[258.248,834.073,9.681,8.27,4.683,1.96],
    [264.062,835.553,5.76,6.556,3.296,2.16],[272.146,832.143,4.476,4.67,2.083,2.453]])hill(shop,x,n,w,d,h,s)
  add(43525070,g=>pavilion(g,4,2.981,4.642,2.725,blue),pi/4)
  shop.block('slab',257.64,829.177,3.142,1.631,5.129,.365,grey,B,.879)
  for(let i=0;i<18;i++){
    const x=254.056+.142*i,n=818.613+.343*i
    shop.block('slab',x,n,.14,1.411,.401,.177*(i+1),grey,B)
  }
  // Fuwang and the five-petal plum pavilion. An arched stone walk joins
  // the flower pavilion and the upper part of the preceding court.
  add(40629261,fuwang,0)
  add(43525093,g=>{
    hill(g,0,0,7.177,5.816,2.417,3.82)
    pavilion(g,5,2.946,2.46,3.273,jade,true)
    for(let j=0;j<10;j++){
      const t=j/10,h=2.422+.578*sin(t*pi)
      g.block('slab',0,-1.636-j*.39,h,1.482,.412,.162,grey,B)
      for(const k of signs)g.block('plain',k*.663,-1.636-j*.39,h+.121,.105,.392,.498,red,B)
    }
  })
  add(40629264,g=>range(g,15.257,9.824,5,{levels:2,H:3.447,cover:'roll'}),turn)
  add(40629263,g=>range(g,8.583,6.943,3,{H:3.597,cover:'roll'}),turn)
  add(43525094,g=>range(g,8.251,7.395,3,{levels:2,H:3.295,cover:'roll'}),turn)
  add(1341826246,g=>range(g,31.148,7.706,9,{H:4.171,doors:[2,6],glass:true,awning:true,name:'倦勤齋',nameX:6.568,cover:'roll'}))
  add(40629285,()=>{
    for(const x of [239.971,252.988,272.232])range(frame(shop,x,891.123,x<261?turn:-turn),12.025,2.387,5,{open:true,H:2.886,stair:false})
    range(frame(shop,256.87,898.066,0),33.216,2.474,11,{open:true,H:3.012,stair:false})
  })
  add(1341826236,()=>{
    range(frame(shop,275.816,801.235,-turn),29.696,2.83,10,{open:true,H:3.266,stair:false})
    range(frame(shop,269.661,785.679,pi),17.377,2.473,6,{open:true,H:3.166,stair:false})
  })
  for(const [id,w,d,n,a] of [[1341826230,11.71,3.522,4,turn],[1341826231,14.944,2.835,5,pi],
    [42681395,24.337,2.939,8,pi],[1341826228,6.124,3.418,2,turn],[1341826234,5.657,4.079,2,turn],
    [1341826235,7.284,3.601,3,pi],[1341826237,9.71,5.342,3,0],[1341826238,4.319,6.533,2,0],
    [1341826239,8.518,7.934,3,0],[1341826240,7.097,4.686,3,turn],[1341826241,8.049,6.356,3,turn],
    [1341826243,3.315,2.875,1,turn],[1341826244,4.032,3.031,1,0],[1341826247,5.166,2.699,2,0]
  ])add(id,g=>range(g,w,d,n,{open:true,stair:false,H:3.214}),a)
}

export function buildNingGarden(shop,ways){
  const ids=[]
  function add(id,fn,angle=axis){
    const a=ways.get(id)
    if(!a)return
    ids.push(id)
    fn(frame(shop,a.x,a.n,angle))
  }
  if(ways.has(40629276))lodgings(shop,add)
  if(ways.has(40629261))westGarden(shop,add)
  return ids
}
