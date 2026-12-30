import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 乾清宫东庑. North to south: 御茶房 / 端凝殿 / 自鸣钟处, three bays each.
// https://www.dpm.org.cn/explore/building/236472.html
// https://img.dpm.org.cn/Uploads/Picture/2020/04/17/s5e997affc5961.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/04/17/s5e997b60369a5.jpg
// https://zh.wikipedia.org/wiki/乾清宫 and https://zh.wikipedia.org/wiki/端凝殿
// © OpenStreetMap contributors, ODbL. 639080215–217 give the platform,
// 218–220 the tiled roof, 221/222/224 the wall lines, 212 the east stair.
// Both 2025 Beijing-3 images show a single ridge between 日精门 and 景和门.
// Height tags are approximate. Bay proportions, hidden north and east walls,
// painted joinery, inscription strokes, studs and stair risers are estimates.

const B='building',W='wall',R='roof'
const wood=0x502019,red=0x92261f,teal=0x27554e,gold=0xe1ae55
const grey=0xaea69a,stone=0xd9d2c7,light=0xede7dc,plaster=0xe2ab9c
// Local u points south, v east. Fitted separately from the wall line: the
// apron and the eave narrow by about 20 cm from 日精门 to 景和门.
const edge=(u,k)=>.07+k*(5.56+.00236*u)

function roof({grid,quad,band,face,block},l,r,eave,top,half=0){
  const w=r-l,runs=Math.round(w/.314),pitch=w/runs
  const rise=top-eave-(half?.27:.48),steps=half?3:6
  for(const k of signs){
    const p=(u,t,z=0)=>[u,(half?k*half:edge(u,k))*(1-t),
      eave+rise*t*(.63+.37*t)+z]
    // Each UV period in glaze.webp has eight rolls. Match the high points
    // to the round antefixes and fan the runs slightly towards the sill.
    grid('glaze',Array.from({length:steps+1},(_,j)=>{
      const t=j/steps
      return Array.from({length:2*runs+1},(_,i)=>
        [p(l+i*pitch/2,t,i%2?.061:0),i/16,t*(half||5.56)/1.62])
    }),0xfbe4c4,R)
    const seat=u=>[u,k*(half?.934:4.318),eave-.154]
    quad('rafter',[p(l,0,-.183),p(r,0,-.183),seat(r),seat(l)],0xe2b894,R,runs)
    band('rafterEnd',p(l,0,-.185),p(r,0,-.185),.186,0xf9dbbc,R,runs)
    const cycle=j=>[Math.cos(j*Math.PI/3),Math.sin(j*Math.PI/3)]
    const rim=Array.from({length:4},(_,j)=>[0,j+1,j+2].map(cycle))
    for(let i=0;i<runs;i++){
      const x=l+(i+.5)*pitch,y=p(x,0)[1]+k*.007
      for(const pts of rim){
        face('endTile',pts.map(([a,b])=>[x+.097*a,y,eave-.009+.102*b]),0xffdbac,R,
          pts.map(([a,b])=>[.5+.497*a,.5+.497*b]))
      }
    }
    for(const s of signs){
      const x=s<0?l:r
      for(let i=0;i<steps;i++){
        const a=i/steps,b=(i+1)/steps
        const foot=t=>[x,p(x,t)[1],eave-.182]
        quad('base',[foot(a),foot(b),p(x,b),p(x,a)],0x958778,R)
        band('plain',p(x+.009*s,a,-.04),p(x+.009*s,b,-.04),.166,0xc78b40,R)
        quad('plain',[p(x+.009*s,a,.126),p(x+.009*s,b,.126),
          p(x-.17*s,b,.126),p(x-.17*s,a,.126)],0xe6ad54,R)
        band('plain',p(x-.17*s,a),p(x-.17*s,b),.126,0xcb8f3b,R)
      }
    }
  }
  const x=(l+r)/2,d=half?.278:.406
  block('ridge',x,0,eave+rise-.118,w,d,top-eave-rise+.04,0xffdfb1,R,2.59)
  block('plain',x,0,top-.078,w+.035,d+.058,.078,0xe0a547,R)
}

function platform({wall,quad},l,r){
  for(const [mat,z,h,inset,col,scale] of [
    ['base',.071,.663,.125,grey,2.56],['panel',.734,.11,.063,stone,1.73],
    ['slab',.844,.156,0,light,1.3]]){
    const p=(x,k)=>[x,edge(x,k)-k*inset]
    const ring=[p(l,-1),p(r,-1),p(r,1),p(l,1)]
    wall(mat,ring,z,h,col,B,scale)
    quad(mat==='slab'?'path':mat,ring.map(pt=>[...pt,z+h]),col,B,(r-l)/scale,11/scale)
  }
}

function flight({quad,band},x,k,w,run){
  // Five broad steps on the court, six along the deeper alley approach.
  const count=k<0?5:6,side=.212
  const pt=(u,t,h)=>[x+u,edge(x+u,k)+k*run*t,h]
  const a=-w/2+side,b=w/2-side
  for(let i=0;i<count;i++){
    const z=1-.88*i/count,t=i/count,T=(i+1)/count
    quad('slab',[pt(a,t,z),pt(b,t,z),pt(b,T,z),pt(a,T,z)],light,B,w/1.43,.36)
    band('base',pt(a,T,z-.88/count),pt(b,T,z-.88/count),.88/count,stone,B,2)
  }
  for(const s of signs){
    const u=s*b,v=s*(b+side)
    const cap=(u,t)=>pt(u,t,1.113-.84*t)
    quad('slab',[cap(u,0),cap(v,0),cap(v,1),cap(u,1)],light,B,.25,run)
    for(const t of [u,v])quad('base',[pt(t,0,.085),pt(t,1,.085),cap(t,1),cap(t,0)],stone,B)
    quad('base',[pt(u,1,.085),pt(v,1,.085),cap(v,1),cap(u,1)],grey,B)
  }
}

function post({drum,quad},u,v,floor=1,head=4.68,arms=signs){
  drum('base',u,v,floor,.265,.242,.14,stone,B,10)
  drum('plain',u,v,floor+.14,.238,.191,.09,grey,B,10)
  drum('column',u,v,floor+.23,.188,.168,head-floor-.46,0xd99a84,B,14)
  drum('cuff',u,v,head-.23,.173,.19,.245,0xf9e4c9,B,14)
  for(const s of arms){
    const p=(x,h)=>[u+s*x,v+.113*Math.sign(v),head-h]
    quad('spandrel',[p(.11,.358),p(.49,.17),p(.83,0),p(.11,0)],0xedcca1,B)
  }
}

function beam({block},l,r,v,head){
  const k=Math.sign(v),x=(l+r)/2,w=r-l
  const n=Math.max(1,Math.round(w/1.34))
  block('tieLower',x,v,head,w,.345,.32,0xf7dac2,B,5.46)
  block('tie',x,v+.074*k,head+.32,w,.382,.41,0xffebd1,B,5.46)
  block('plain',x,v+.108*k,head+.73,w,.47,.055,teal,B)
  block('dougong',x,v+.136*k,head+.785,w,.355,.285,0xe7ceac,B,w/n)
  block('tieLower',x,v+.276*k,head+1.07,w,.504,.122,0xeac8a8,B,2.75)
  for(let i=0;i<n;i++){
    const a=l+(i+.5)*w/n
    block('plain',a,v+.226*k,head+.735,.18,.43,.168,teal,B)
    block('cuff',a,v+.258*k,head+.903,.306,.505,.167,0xffdcac,B)
  }
}

function timber(g,l,r,d,head){
  const x=(l+r)/2,w=r-l
  g.block('plain',x,0,head,w,d*2,1.164,wood,B)
  // frame.block has an open underside. Keep the soffit visible when
  // looking up from inside the porch or along a tunnel centreline.
  g.quad('tie',[[l,-d,head],[r,-d,head],[r,d,head],[l,d,head]],0x846652,B,w/4.5,d*1.42)
  for(const k of signs)beam(g,l,r,k*d,head)
}

// Recessed screens behind the porch. Continuous transoms and a stone
// breast wall stop at each of the three full-height door bays.
function screen({block,band},l,r,door){
  const x=(l+r)/2,w=r-l,n=door?6:4
  const panel=(m,a,b,z,h,d,c,tiles=1)=>band(m,[a,-2.66-d,z],[b,-2.66-d,z],h,c,B,tiles)
  const bottom=door?1.118:2.087
  if(door)block('plain',x,-2.78,1,w,.248,.118,wood,B)
  else{
    block('base',x,-2.716,1,w,.192,.967,0xa6a19a,B,1.78)
    block('plain',x,-2.773,1.967,w,.211,.12,red,B)
  }
  panel('plain',l,r,bottom,4.68-bottom,.018,wood)
  for(let i=0;i<n;i++){
    const a=l+w*i/n,b=l+w*(i+1)/n
    panel('plain',a+.016,b-.016,bottom,4.675-bottom,.064,red)
    if(door)panel('door',a+.042,b-.042,bottom,2.907,.081,0xeac1a1)
    panel('lattice',a+.086,b-.086,2.189,1.773,.098,0xffebcc,door?1:2)
    panel('lattice',a+.083,b-.083,4.158,.442,.094,0xf2dcbb,2)
    panel('plain',a+.067,b-.067,2.113,.04,.118,0x633120)
    if(door){
      for(const z of [1.253,1.827,2.069])panel('plain',a+.076,b-.076,z,.02,.116,gold)
      for(const u of [a+.076,b-.093])panel('plain',u,u+.017,1.25,.58,.116,gold)
      if(i===2||i===3)block('bronze',i===2?b-.085:a+.085,-2.808,1.89,.083,.111,.191,0xffd896,B)
    }
    if(i>0)block('plain',a,-2.751,bottom,.076,.158,4.68-bottom,red,B)
  }
  block('plain',x,-2.764,4.038,w,.196,.098,red,B)
}

// Gold strokes on dark blue panels. Horizontal reading direction reverses
// between the palace courtyard and 东一长街.
const letters={
  端:['10 21','02 32','03 16','33 27','08 37','51 53 93 91','70 73','45 95','75 66','49 46 96 99 89','66 69','86 89'],
  凝:['00 11','04 15','08 25','30 33 53 52','31 51','34 54','34 26','44 47 29','26 56','47 58','60 90 72','61 73','63 93 84','73 78','75 95','65 69','67 89 99'],
  殿:['09 15 11 51 53 13','24 27','44 47','15 55','17 57','27 19','47 59','64 71 81 83 93','65 95 87 69','65 77 99'],
  龍:['20 21','01 41','12 23','42 33','04 54','09 15 45 49 39','16 46','17 47','60 62 92','61 91','63 93 94 64 68 79 99 98','65 95','67 97'],
  光:['40 44','11 23','81 63','04 94','34 27 09','54 58 69 89 97'],
  門:['09 01 41 44 04','02 42','61 64 94','62 92','61 91 99 79']
}
function plaque({block,quad},x,k,name){
  // Seat the entire border in front of the projecting bracket arms.
  block('plain',x,k*4.682,4.794,.514,.302,.657,wood,B)
  block('plain',x,k*4.858,4.092,.792,.131,1.517,red,B)
  block('plain',x,k*4.938,4.149,.686,.046,1.411,gold,B)
  block('plain',x,k*4.963,4.176,.631,.033,1.36,0x142c52,B)
  for(let i=0;i<3;i++)for(const line of letters[name[i]]){
    let prev
    for(const token of line.split(' ')){
      const u=x-k*(token[0]-4.5)*.04,z=5.468-i*.443-token[1]*.039
      if(prev){
        const [a,b]=prev,angle=Math.atan2(z-b,u-a)
        const p=(j,h,s)=>[j-.013*s*Math.sin(angle),k*4.99,h+.013*s*Math.cos(angle)]
        quad('plain',[p(a,b,1),p(a,b,-1),p(u,z,-1),p(u,z,1)],0xffd46b,B)
      }
      prev=[u,z]
    }
  }
}

function hall(g,l,r){
  // The short return under the 日精门 hip comes from buildYuehua.
  // End the recessed veranda at its inner face, clear of the last column.
  const {block}=g,a=l+1.594,b=r-1.594,pitch=(b-a)/9
  block('plaster',(l+r)/2,.854,1,r-l,7.028,3.68,plaster,W)
  block('base',(l+r)/2,4.344,1,r-l,.15,.887,grey,W,2.19)
  for(const x of [l+.655,r-.655])block('plaster',x,-3.458,1,1.31,1.71,3.68,plaster,W)
  for(let i=0;i<=9;i++){
    const u=a+i*pitch
    post(g,u,-4.249)
    block('tie',u,-3.421,4.444,.236,1.715,.237,0xeecb9d,B)
    block('column',u,-2.7,1,.271,.318,3.68,0xd5947f,B)
    if(i===9)break
    screen(g,u+.103,u+pitch-.103,i%3===1)
  }
  const center=(a+b)/2
  plaque(g,center,-1,'端凝殿')
  flight(g,center,-1,4.42,2.11)
}

// The long folded leaves stand inside the passage with both walking
// directions unobstructed. Jambs, threshold and paired stone pivots
// stay outside its clear width.
function leaves({block,quad},x,v,half,floor,head){
  const h=head-floor-.264,len=half-.194
  block('plain',x,v,head-.264,2*half,.429,.264,red,B)
  block('plain',x,v,floor,2*half,.218,.06,wood,B)
  for(const s of signs){
    const u=x+s*(half-.119),y=v-len/2
    block('base',u,v,floor,.418,.769,.392,stone,B)
    block('column',u,v,floor+.392,.244,.336,h-.392,0xe4aa90,B)
    block('plain',u-s*.14,y,floor+.088,.143,len,h-.114,red,B)
    const inside=u-s*.217
    for(const z of [.25,h-.25])block('plain',inside,y,floor+z,.028,len,.067,0xbd642e,B)
    for(let i=0;i<7;i++)for(let j=0;j<7;j++){
      const b=v-len*(i+.5)/7,z=floor+.478+(h-.864)*j/6
      const p=(m,t)=>[inside-s*.013,b+m*.052,z+t*.052]
      quad('plain',[p(-1,0),p(0,1),p(1,0),p(0,-1)],gold,B)
    }
    block('bronze',inside,y-len*.346,floor+1.254,.082,.162,.212,0xffdb8c,B)
    for(const t of [.31,.76])block('plain',x+s*t*half,v+.243,head-.213,.117,.156,.127,0xae4421,B)
  }
}

function gate(g,l,r,x,half,d,floor,head){
  const {block}=g
  for(const s of signs){
    const a=s<0?l:x+half,b=s<0?x-half:r
    block('plaster',(a+b)/2,0,floor,b-a,2*d,head-floor,plaster,W)
    const low=floor===1?floor:.071
    block('base',(a+b)/2,0,low,b-a,2*d+.084,floor-low+.84,grey,W,1.95)
    for(const k of signs)post(g,x+s*half,k*d,floor,head)
    block('tie',x+s*(half-.065),0,head-.241,.232,2*d,.241,0xf5dbb4,B)
  }
  leaves(g,x,d>.99?2.75:.795,half,floor,head)
}

function longguang(g,l,r){
  // Centreline of walk 639080210 runs through the platform. The outer
  // flight is offset 19 cm south of the centre of its tunnel.
  const x=-29.75
  gate(g,l,r,x,1.855,4.37,1,4.68)
  flight(g,x+.19,1,3.78,3.39)
  flight(g,x,-1,3.27,1.22)
  plaque(g,x,1,'龍光門')
}

function north(g,l,r){
  const {block}=g,x=(l+r)/2,w=r-l
  block('plaster',x,0,1,w,8.736,3.68,plaster,W)
  for(const k of signs)block('base',x,k*4.344,1,w,.15,.887,grey,W,2.19)
  for(let i=0;i<=5;i++)post(g,l+.272+(w-.544)*i/5,-4.375,1,4.68,i===0?[1]:i===5?[-1]:signs)
}

// Low transverse gate 近光左门 and the narrow opening 咸和左门 in the east
// wall. Walks 43534236/43534237 set the axes, independent of the gable ends.
function laneGate(shop,q,east){
  const g=frame(shop,q.x,q.n,east?-Math.PI/2-.005:0)
  const x=east?-.116:-.42,half=east?1.523:1.67,d=east?.963:.96
  const l=east?-2.556:-4.588,r=east?2.556:4.588
  const floor=.136,head=east?5.41:4.68,eave=east?8.175:6
  // Only the low wall returns under 端凝殿. Keep the cross-ridge and
  // painted eave clear of its tiles.
  gate(g,east?l:-5.846,r,x,half,d,floor,head)
  timber(g,l,r,d,head)
  if(east){
    // Match the raised ridge along walls 639122648 / 639122650.
    g.block('plaster',0,0,head+1.164,r-l,1.91,eave-head-1.334,plaster,W)
    g.block('tie',0,0,eave-.427,r-l,2.064,.274,0xe7c099,B,2.56)
  }else g.block('plain',l-.629,0,head,1.258,1.915,1.17,wood,B)
  g.block('path',x,0,.071,half*2,2.705,floor-.071,light,'road',1.27)
  roof(g,l,r,eave,east?9.216:7,east?1.23:1.541)
}

export function buildDuanning(shop,ways){
  const ids=[],blocks=[
    [639080213,-58.88,-34,north],
    [639080211,-34,-25.4,longguang],
    [639080214,-25.4,25.38,hall]
  ]
  // Align all contiguous sections to a common axis through the wall parts.
  // For a partial extract the platform centre excludes 龙光门's stair.
  const angle=-Math.PI/2-.0094,c=Math.cos(angle),s=Math.sin(angle)
  let g,start
  for(let i=0;i<blocks.length;i++){
    const [id,l,r,build]=blocks[i],q=ways.get(id)
    if(!q)continue
    if(!g){
      const wall=ways.get([639080224,639080222,639080221][i])
      const x=wall?.x??q.x-(id===639080211?1.69:0),n=wall?.n??q.n
      g=frame(shop,x-(l+r)*c/2,n-(l+r)*s/2,angle)
      start=l
    }
    build(g,l,r)
    ids.push(id)
    if(!ways.has(blocks[i+1]?.[0])){
      platform(g,start,r)
      timber(g,start,r,4.373,4.68)
      roof(g,start,r,6,10)
      g=null
    }
  }
  // The north return fits under 景和门. The south one is in palaceYuehua.
  const link=ways.get(639080227)
  if(link&&ways.has(639080213)){
    const joint=frame(shop,link.x,link.n+.19,angle)
    joint.block('base',0,0,.073,2.29,8.79,1.755,grey,W,2.11)
    joint.block('plaster',0,0,1.828,2.29,8.732,3.762,plaster,W)
    joint.block('tie',0,0,5.59,2.29,8.813,.267,0xf5d6a6,B,2.43)
  }
  for(const id of [42623328,42623325]){
    const q=ways.get(id)
    if(!q)continue
    laneGate(shop,q,id===42623325)
    ids.push(id)
  }
  return ids
}
