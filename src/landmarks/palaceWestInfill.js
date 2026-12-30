import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 武英殿北侧工地 · time slice of the June and December 2025 BJ-3 surveys.
// © OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/way/984075049
// Check against 1_-1_-1, relative to 40542466 and the canal. The separate
// redevelopment to the south is documented at
// https://www.dpm.org.cn/classify_detail/236625.html and built in palaceFanglue.
// Only two of the small unlabelled faces on the site show the same distinct
// roof edges in both seasons (gardens7/-1_-1/652 and /664). The stockpiles
// and covers are ground features. Heights, cladding and opening details inferred.
const B='building',W='wall',R='roof',G='ground',P='road',pi=Math.PI
const stone=0xccc4b6,grey=0x72716d,wood=0x633029

function strip(shop,[x,n],[a,b],draw){
  draw(frame(shop,(x+a)/2,(n+b)/2,Math.atan2(b-n,a-x)),Math.hypot(a-x,b-n))
}

// A shallow sheet roof with transverse seams. The two runs have different
// widths and drainage falls, with the narrower brown section at the south.
function shelter({block,band,quad},w,d,e,count,light){
  const y=d/2-.19,pitch=(w-.32)/count
  const rim=light?0xa4a6a1:0x855f49,panel=light?0xd4d1c5:0xadc0bc
  block('base',0,0,.092,w-.16,d-.19,.221,0xb8b2a7,B,2.41)
  block('plain',0,0,.313,w-.37,y*2,e-.313,panel,W)
  for(let i=0;i<=count;i++){
    const a=(i-count/2)*pitch
    block('plain',a,-y-.029,.313,.094,.093,e-.313,0x707572,B)
    if(i===count)continue
    const door=(i%3===1),x=a+.5*pitch,l=x-(door?.52:.86),r=2*x-l
    const base=door?.318:1.161
    band('plain',[l,-y-.023,base],[r,-y-.023,base],2.494-base,0x626664,B)
    band('plain',[l+.068,-y-.04,base+.053],[r-.068,-y-.04,base+.053],
      2.362-base,door?0x80908a:0x42545b,B)
    if(door)block('base',x,-y-.271,.106,1.37,.507,.106,stone,B)
    else block('plain',x,-y-.045,base,.054,.056,2.49-base,panel,B)
  }
  const pt=(x,k,z=0)=>[x,k*d/2,e+.138+(1+k)*(light?.125:.174)+z]
  quad('plain',[pt(-w/2,-1),pt(w/2,-1),pt(w/2,1),pt(-w/2,1)],
    light?0xd6d5cc:0xa57e6a,R)
  for(const k of signs){
    const x=k*w/2
    quad('plain',[[x,-d/2,e-.049],[x,d/2,e-.049],pt(x,1),pt(x,-1)],rim,R)
    band('plain',[-w/2,k*d/2,e-.049],[w/2,k*d/2,e-.049],pt(0,k)[2]-e+.049,rim,R)
  }
  for(let j=1;j<count*4;j++){
    const x=w*(j/(count*4)-.5)
    quad('plain',[pt(x-.032,-1,.023),pt(x+.032,-1,.023),
      pt(x+.032,1,.023),pt(x-.032,1,.023)],j%4?rim:0x767978,R)
  }
}

// The winter photograph shows transverse laps in the dust net, patches
// of soil showing through and a dark, steep north shoulder. The folds
// are inferred between the measured cross-sections.
function cover({grid,quad},sections,palette){
  const x0=sections[0][0],span=sections.at(-1)[0]-x0
  const sheets=Math.round(span/4.43),cols=sheets*8,rows=22
  const cloth=[]
  for(let i=0,j=1;i<=cols;i++){
    const s=i/cols,x=x0+s*span
    while(j<sections.length-1&&sections[j][0]<x)j++
    const a=sections[j-1],b=sections[j],t=(x-a[0])/(b[0]-a[0])
    const [,l,r,h]=a.map((v,k)=>v+(b[k]-v)*t)
    const row=[]
    for(let k=0;k<=rows;k++){
      const v=k/rows,n=l+(r-l)*v
      const u=x+.28*Math.sin(.63*n+.31*x)+.147*Math.sin(1.74*n+.62*x)
      const y=n+.55*Math.sin(1.13*x+.18*n)+.232*Math.sin(2.08*x+.68*n)
      const rim=Math.min(1,5.3*s,5.3*(1-s),4.1*v,4.65*(1-v))
      const crest=.823+.141*Math.sin(.29*x+.18*y)+.084*Math.cos(.719*u-.238*y)
      const crease=.142*Math.sin(2.29*u+.17*y)+.074*Math.sin(1.47*y+3.35*x)
      const z=.098+rim*(.136+crest*h+crease+(i%8===0?.128:0))
      row.push([u,y,z])
    }
    cloth.push(row)
  }
  for(let j=0;j<sheets;j++){
    const col=j*8,edge=cloth[col]
    // Each sheet has two or three faded widths of different translucency.
    for(const [l,r] of [[0,2],[2,7],[7,8]]){
      const tex=cloth.slice(col+l,col+r+1).map((row,i)=>row.map((p,k)=>[p,i,k]))
      grid('plain',tex,palette[(j*7+l*3+Math.floor(j/3))%palette.length],G)
    }
    if(!j)continue
    const lap=(k,t)=>{
      const a=edge[k],b=cloth[col+1][k]
      return a.map((v,i)=>v+t*(b[i]-v)+(i===2?.029:0))
    }
    for(let k=0;k<rows;k++){
      quad('plain',[lap(k,0),lap(k,.34),lap(k+1,.34),lap(k+1,0)],0x486b5d,G)
      quad('plain',[lap(k,.34),lap(k,.46),lap(k+1,.46),lap(k+1,.34)],0x94a792,G)
    }
  }
}

// Two dates show a loose, irregular pile in the middle and pale material
// farther north. Positions within each pile are only a visual estimate.
function stockpiles({face,quad}){
  let seed=6541
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const pile=(x,n,w,d,h,colour)=>{
    const edge=[],shoulder=[],top=[x+.22*w*random(),n-.162*d*random(),.106+h]
    const count=7+Math.floor(random()*5)
    for(let j=0;j<count;j++){
      const a=(j+random()*.38)*2*pi/count
      const dx=w*.5*Math.cos(a),dy=d*.5*Math.sin(a)
      edge.push([x+dx*(.86+random()*.29),n+dy*(.86+random()*.27),.094])
      shoulder.push([x+dx*(.34+random()*.41),n+dy*(.38+random()*.33),.105+h*(.45+.47*random())])
    }
    for(let j=0;j<count;j++){
      const k=(j+1)%count
      quad('plain',[edge[j],edge[k],shoulder[k],shoulder[j]],colour-0x141414,G)
      face('plain',[shoulder[j],shoulder[k],top],colour,G)
    }
  }
  for(const [x,n,w,d,h,amount] of [[-245.1,338.5,17.9,17.4,1.44,92],[-231.3,337,14.5,14.6,1.15,61],
    [-235.9,345.61,15.9,7.4,.75,43],[-236.61,365.7,10.6,5.3,.59,21],[-269.1,360.71,5.6,14.3,.56,19]]){
    pile(x,n,w,d,h*.45,0x9f9987)
    for(let i=0;i<amount;i++){
      const a=random()*2*pi,r=Math.sqrt(random()),scale=(.31+random()**2)*Math.min(1.1,d*.132)
      const tint=[0xc3b9a3,0xa89780,0x96918a,0xb7aa98,0x787a73,0x9f9886][i%6]
      pile(x+Math.cos(a)*w*.51*r,n+Math.sin(a)*d*.52*r,scale*3.21,scale*2.63,
        h*scale*(.71+.71*random())*(1-.46*r),tint)
    }
  }
}

function worksite(shop){
  const {block,horizontal}=shop
  horizontal('slab',[[-294.81,283.4],[-183.44,282.07],[-182.52,372.33],
    [-294.1,374.37]],.101,0xe2dacd,G,1.9,1.7)
  horizontal('path',[[-202.1,282.3],[-158.8,278.9],[-153,297.73],[-181,298.1],
    [-181,314.2],[-193.4,314.2],[-193.4,292.6],[-202.1,292.6]],.117,0xd4ccbf,P,1.53)
  shelter(frame(shop,-185.99,354.95,-pi/2-.015),27.21,7.86,3.47,8,true)
  shelter(frame(shop,-186.48,328.12,-pi/2-.016),26.36,6.59,3.07,7,false)
  cover(shop,[[-262.1,307.1,311.4,0],[-259.6,297.8,318.6,1.4],[-249,291.8,321.9,2.68],
    [-238.3,291.3,321.5,2.81],[-209.5,291.4,320.7,2.54],[-203.8,298.6,316.3,1.85],
    [-198.2,302.2,310.1,0]],[0x729386,0x819a8c,0x799888,0x607e74,0x8c9d88,0x719188])
  cover(shop,[[-215.1,358.1,365.7,0],[-211.8,348.8,373.1,1.04],[-205,344.2,373.3,1.51],
    [-199.1,345.2,372.1,1.67],[-194.4,355.4,364.9,0]],[0x778e82,0x6f9190,0x709287,0x909f8d,0x5c8079])
  // Western strip of rectangular divisions. Keep the cross passage on
  // the line of mapped footbridge 41645234, and the long central lane open.
  for(const [a,b] of [[284.6,334.91],[338.9,373.47]]){
    const g=frame(shop,-284.31,(a+b)/2,-.008)
    const rows=b>360?3:5,d=(b-a)/rows
    for(let j=0;j<rows;j++){
      const n=(j+.5-rows/2)*d
      for(const side of signs){
        const x=side<0?-5.21:4.57,width=side<0?6.83:10.93
        g.block('slab',x,n,.109,width,d-.69,0,
          [0xb4ab99,0xbeb5a6,0xaaa495,0xc3baaa][(3+j+side)%4],G,3.74)
      }
      g.block('plain',.69,n-d/2,.109,19.33,.48,.376,grey,G)
    }
    for(const x of [-8.81,-1.577,10.23])
      g.block('plain',x,0,.103,.37,b-a,.424,grey,G)
  }
  stockpiles(shop)
  // The gate in the north hoarding opens onto the east-west lane.
  for(const [a,b] of [[[-294.1,374.37],[-260.4,374.01]],[[-251.86,373.88],[-182.52,372.33]],
    [[-294.81,283.4],[-294.36,334.91]],[[-294.33,338.9],[-294.1,374.37]]]){
    strip(shop,a,b,({block},w)=>{
      block('plain',0,0,.087,w,.156,2.15,0x909790,W)
      block('plain',0,0,2.237,w,.216,.107,0x646b69,W)
    })
  }
  strip(shop,[-294.47,377.39],[-155.87,375.94],(g,w)=>
    g.block('path',0,0,.115,w,3.72,0,0xcec6b7,P,1.21))
}

// 武英殿左右廊房, 武英门两翼, 浴德堂西河沿.
// https://www.dpm.org.cn/explore/building/236500.html
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efefdd3c1950.jpg
// https://www.dpm.org.cn/explore/building/236482.html
// The photograph shows a continuous red outer wall with low tiled eaves.
// The courtyard elevations, posts, bay counts and all heights are estimates.
// Match the roof widths across the seam of 1_-1_-1 and 1_-1_0 on both
// dates. Keep the mapped contacts with the flanking halls and gate.
const brick=0x99978f,red=0x912f23,ochre=0xb77a38,slate=0x575954

function boundary(shop,a,b,h){
  strip(shop,a,b,({block,quad},w)=>{
    block('base',0,0,.081,w,.64,.508,0xbab5ac,W,1.91)
    block('plaster',0,0,.589,w,.56,h-.589,0xe2ab99,W)
    block('plain',0,0,h,w,.779,.127,ochre,W)
    for(const k of signs)quad('glaze',[[-w/2,.469*k,h+.118],[w/2,.469*k,h+.118],
      [w/2,0,h+.376],[-w/2,0,h+.376]],0xebd6af,R,w/2.71,.3)
    block('ridge',0,0,h+.31,w,.163,.121,0xe7c899,R,2.71)
  })
}

// Hard gables with a curved tile bed. Use the palace tile photographs
// for yellow roofs and a ribbed mesh for the grey river ranges.
function gable({block,grid,band,quad},w,d,e,rise,yellow){
  const a=w/2,b=d/2,tiles=Math.round(w/.302)
  const count=yellow?1:2*tiles,rim=yellow?ochre:slate
  for(const k of signs){
    const row=(x,t,z=0)=>[x,k*b*(1-t),e+rise*t*(.655+.345*t)+z]
    const rows=[]
    for(let j=0;j<=5;j++){
      const t=j/5
      rows.push(Array.from({length:count+1},(_,i)=>{
        const u=k*(i/count-.5)
        return [row(u*w,t,yellow||i%2===0?0:.048),u*tiles/9,t*b/1.98]
      }))
      if(!j)continue
      const l=(j-1)/5
      for(const s of signs){
        const x=s*a,foot=t=>[x,row(x,t)[1],e-.182]
        quad('base',[foot(l),foot(t),row(x,t),row(x,l)],yellow?0xb6a494:brick,W)
        band('plain',row(x,l,-.084),row(x,t,-.084),.193,rim,R)
        quad('plain',[row(x,l,.11),row(x,t,.11),row(x-s*.162,t,.11),
          row(x-s*.162,l,.11)],yellow?0xd89a46:0x747671,R)
      }
    }
    grid(yellow?'glaze':'plain',rows,yellow?0xffebcd:0x686963,R)
    band(yellow?'rafterEnd':'plain',row(-a,0,-.195),row(a,0,-.195),.183,
      yellow?0xd6b591:0x514c45,R,tiles)
    quad(yellow?'rafter':'plain',[row(-a,0,-.195),row(a,0,-.195),
      row(a,.44,-.195-rise*.378),row(-a,.44,-.195-rise*.378)],yellow?0xc9a486:wood,R,tiles)
    if(yellow)for(let i=0;i<tiles;i++){
      const x=w*((i+.5)/tiles-.5)
      band('endTile',row(x-.095,0,-.129),row(x+.095,0,-.129),.195,0xffe1a8,R)
    }
  }
  block(yellow?'ridge':'plain',0,0,e+rise-.048,w+.082,.271,.238,
    yellow?0xf5d292:slate,R,2.7)
  block('plain',0,0,e+rise+.19,w+.123,.299,.071,yellow?0xe4ab58:0x73746d,R)
}

function leaf({band,block},x,n,l,z,h,door,yellow){
  const bottom=door?z+.018:z+.72,sill=door?bottom+.714:bottom+.054
  const top=h-.423,colour=yellow?red:wood
  const pane=(a,b,low,high,offset,col,mat='plain',repeat=1)=>
    band(mat,[x+a,n-offset,low],[x+b,n-offset,low],high-low,col,B,repeat)
  pane(-l,l,bottom,h,.012,wood)
  for(let i=-2;i<2;i++){
    const left=l*i/2,right=left+l/2
    if(door)pane(left+.045,right-.045,bottom+.047,sill-.053,.027,0xc68a73,'door')
    pane(left+.044,right-.044,sill,top,.045,yellow?0xead2b3:0xb8b3a8,'lattice')
    pane(left+.044,right-.044,top+.07,h-.051,.048,0xc4b5a0,'lattice')
    pane(left-.028,left+.028,bottom,h,.062,colour)
  }
  for(const y of [bottom-.072,top])
    block('plain',x,n-.067,y,l*2+.136,.139,.078,colour,B)
  if(door)for(const k of signs){
    const u=k*.118
    pane(u-.035,u+.035,sill+.147,sill+.242,.091,0xb59256)
  }
}

function range(g,w,d,e,rise,bays,doors,yellow=true){
  const {block,drum}=g
  const y=d/2-.556,floor=yellow?.463:.345,beam=e-.763,pitch=(w-.638)/bays
  const setback=yellow?.568:.228,wall=-y+setback
  block('base',0,0,.085,w-.127,d-.435,floor-.194,0xb4b1a9,B,2.11)
  block('slab',0,0,floor-.109,w-.092,d-.388,.109,stone,B,1.186)
  block(yellow?'plaster':'base',0,setback/2,floor,w-.355,y-wall,e-floor-.143,
    yellow?0xe3ac99:brick,W,2.41)
  block('base',0,y-.083,floor,w-.275,.223,.427,0xbfb8a9,W,1.62)
  block('plain',0,0,e-.308,w-.18,d-.744,.176,wood,B)
  for(const k of signs){
    const x=(w/2-.169)*k
    block('base',x,0,floor,.313,2*y+.24,.516,stone,W,1.83)
    block(yellow?'plaster':'base',x,0,floor+.516,.287,2*y+.187,e-floor-.652,
      yellow?0xdba593:brick,W,2.46)
    block('plain',x,0,e-.376,.346,2*y+.45,.173,yellow?0x937247:grey,B)
  }
  block(yellow?'tie':'plain',0,-y,beam,w-.41,.28,.354,yellow?0xe3d4ba:wood,B,pitch)
  block('plain',0,-y,e-.409,w-.373,.327,.128,yellow?0x284c44:0x595958,B)
  for(let i=0;i<=bays;i++){
    const x=(i-bays/2)*pitch
    if(yellow){
      drum('base',x,-y,floor,.187,.16,.166,stone,B,8)
      drum('column',x,-y,floor+.166,.119,.109,beam-floor-.166,0xd5937f,B,8)
      drum('cuff',x,-y,beam-.175,.122,.121,.193,0xe9d4b1,B,8)
    }else block('plain',x,-y,floor,.151,.129,beam-floor,wood,B)
    if(i===bays)continue
    const u=x+pitch/2,door=doors.includes(i)
    leaf(g,u,wall,pitch*(door?.412:.384),floor,beam,door,yellow)
    if(door){
      const depth=yellow?2:1
      for(let j=0;j<depth;j++)
        block('base',u,-d/2+.036-j*.343,.081,pitch*.806,.349,
          (floor-.081)*(depth-j)/(depth+1),stone,B,1.12)
    }
  }
  gable(g,w,d,e,rise,yellow)
}

function riverBank(shop){
  // 343. The west roof narrows to the north, leaving a recess by the
  // well pavilion. The short cross-piece ends at the river room 42569631.
  range(frame(shop,-267.45,229.09,pi/2+.012),13.36,4.25,3.063,.934,4,[1],false)
  range(frame(shop,-266.01,219.96,pi-.027),6.91,4.39,2.974,.913,2,[1],false)
  // 345. Only the narrow brown cover beside the wall can be distinguished
  // under the canopy. Leave its west side open and the passage clear.
  const g=frame(shop,-258.16,214.43,-pi/2-.016)
  for(const x of [-4.03,0,4.03])
    for(const k of signs)g.block('plain',x,k*1.27,.095,.123,.123,2.53,0x69544a,B)
  g.block('plain',0,0,2.581,8.63,2.964,.123,0x69554d,B)
  for(let i=0;i<9;i++){
    const a=8.71*(i/9-.5),b=a+8.71/9
    g.quad('plain',[[a,-1.53,2.707],[b,-1.53,2.707],[b,1.53,2.985],[a,1.53,2.985]],
      i%2?0x906f64:0x9c7a6b,R)
  }
  g.block('plain',0,1.47,2.703,8.71,.113,.279,wood,R)
}

export function buildWestInfill(shop,ways){
  const ids=[]
  if(ways.has(984075049)){
    worksite(shop)
    // Only the south edge of these enclosures faces the worksite. The
    // long returns are already in palaceGardenEast and palaceWestRanges.
    for(const [id,i] of [[41657480,2],[42569641,0]]){
      const p=ways.get(id)?.p
      if(p?.[i+1])boundary(shop,p[i],p[i+1],3.42)
    }
  }
  if(ways.has(40542542))riverBank(shop)
  // 40542459 includes the light paving visible between the hall and
  // the eastern eave. Retain the eastern building line and give 3.9 m
  // back to the pavement. Leave both southern returns level at the gate.
  for(const [id,offset,turn,w,d,e,rise,bays,doors] of [
    [40542459,1.896,-pi/2-.013,23.38,5.19,3.784,1.237,7,[1,5]],
    [40542460,0,pi/2-.016,16.13,5.92,3.906,1.383,5,[2]],
    [42569635,0,pi-.014,17.39,4.971,3.655,1.104,5,[2]],
    [42569637,0,pi-.011,16.86,4.981,3.655,1.104,5,[2]],
    // Ease back the SW eave at the sharp bend of 41645236.
    [42569629,.154,pi/2-.031,37.78,6.706,3.437,1.41,11,[2,5,8]]
  ]){
    const q=ways.get(id)
    if(!q)continue
    range(frame(shop,q.x+offset,q.n,turn),w,d,e,rise,bays,doors,id!==42569629)
    ids.push(id)
  }
  if(ways.has(40542459)&&ways.has(40542460)){
    // Stop at the returns in barrier ways 42569638/40. The north wall
    // is built in palaceFanglue, and the flanking halls already have backs.
    for(const [a,b] of [[[-255.18,144.34],[-255.1,149.65]],
      [[-186.23,143.2],[-186.15,149.2]],[[-254.54,192.54],[-254.14,222.8]],
      [[-254.06,229.43],[-253.92,239.89]],[[-185.49,199.89],[-185.09,229.82]],
      [[-185,236.73],[-180.18,238.43]]])boundary(shop,a,b,3.473)
    for(const [a,b,w] of [[[-194.64,175.92],[-194.19,227.5],4.88],
      [[-243.34,176.23],[-242.98,208.44],4.58],[[-251.63,146.47],[-189.16,145.64],2.884]]){
      strip(shop,a,b,(g,length)=>g.block('path',0,0,.125,length,w,0,0xdad2c0,P,1.23))
    }
  }
  return ids
}
