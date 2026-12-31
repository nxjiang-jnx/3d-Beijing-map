import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {eastSites as sites,eastYards} from './wfDongdanEastBounds.js'
import {line,winding} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// The blocks east of Dongdan North Road, from Dongtangzi Hutong to
// the former Ning residence. OSM outlines and Beijing-3, both 2025
// seasons. See qianmenEvidence for dates of the individual elevations.
// Only the street fronts can be checked against the available panoramas.
// Courtyard partitions, roof pitch, eave heights and colours are estimates.
const ash=0x9d998e,slate=0x686662,cream=0xe2d7bf,grey=0x837e74,stone=0xb9ae9e
const metal=0x969897,iron=0x413c36,glass=0xa8bdc3,red=0x913323,timber=0x654539
const roof='roof',ground='ground',wall='building'
const {PI,sin,cos,hypot}=Math
const circle=(x,z,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])
const rect=(x,z,w,d,a)=>{
  const tx=w*.5*cos(a),tz=w*.5*sin(a),sx=d*.5*sin(a),sz=d*.5*cos(a)
  return [[x+tx+sx,z+tz-sz],[x-tx+sx,z-tz-sz],[x-tx-sx,z-tz+sz],[x+tx-sx,z+tz+sz]]
}
const facade=(s,r,i)=>line(s,r[i],r[(i+1)%r.length],winding(r))
const bounds=r=>{
  const xs=r.map(v=>v[0]),zs=r.map(v=>v[1])
  const x=Math.min(...xs),z=Math.min(...zs)
  return [x,z,Math.max(...xs)-x,Math.max(...zs)-z]
}

function shopLetters(s){
  const sheet=document.createElement('canvas')
  sheet.width=2048;sheet.height=1024
  const g=sheet.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  const labels=['新华书店','XINHUA BOOKSTORE','爱艺纳','中国邮政','五味香烤鱼']
  labels.forEach((line,i)=>{
    g.font='bold 146px "Noto Serif CJK SC",serif'
    g.fillStyle=['#861b1e','#221e1d','#393632','#f7efd7','#efc556'][i]
    g.fillText(line,1024,i*192+96,1994)
  })
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const material=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.22})
  material.addEventListener('dispose',()=>map.dispose())
  s.material('dongdanEastSigns',material)
  return (e,id,u,t,y,w,h)=>{
    const a=Math.min(.5,(labels[id].length*(id===1?111:149)+35)/4096)
    const k=1-id*192/1024,l=k-.1875
    s.face('dongdanEastSigns',[e.p(u-w/2,t,y),e.p(u+w/2,t,y),e.p(u+w/2,t,y+h),e.p(u-w/2,t,y+h)],
      0xffffff,wall,[[.5-a,l+.004],[.5+a,l+.004],[.5+a,k-.004],[.5-a,k-.004]])
  }
}

// The ridge lines of the small ranges do not all follow the street.
// Clip each triangulated slope to the actual footprint. This preserves
// corner notches and keeps the roof out of the adjoining narrow passage.
export function tiled(s,r,h,rise,col){
  let long=0,dx=0,dz=0
  for(const [i,[x,z]] of r.entries()){
    const [X,Z]=r[(i+1)%r.length],w=hypot(X-x,Z-z)
    if(w>long){long=w;dx=(X-x)/w;dz=(Z-z)/w}
  }
  const raw=([x,z])=>dx*z-dz*x
  const ds=r.map(raw),hi=Math.max(...ds),lo=Math.min(...ds)
  const mid=(hi+lo)*.5,half=(hi-lo)*.5
  if(half<.021){s.cap('ceramic',r,h,col,roof);return}
  const height=p=>h+rise*(1-Math.abs(raw(p)-mid)/half)
  const cut=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
  const ridge=(a,b)=>cut(a,b,(mid-raw(a))/(raw(b)-raw(a)))
  const tris=T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const tri of tris){
    for(const f of [-1,1]){
      const points=[]
      for(let j=0;j<3;j++){
        const a=r[tri[j]],b=r[tri[(j+1)%3]]
        const u=(raw(a)-mid)*f,v=(raw(b)-mid)*f
        if(u>=0)points.push(a)
        if(u*v<0)points.push(ridge(a,b))
      }
      if(points.length>2){
        // Tile courses use metres parallel and perpendicular to the ridge.
        const scale=hypot(half,rise)/half
        const uv=points.map(([x,z])=>[x*dx+z*dz,Math.abs(raw([x,z])-mid)*scale])
        s.face('panTiles',points.map(p=>[...p,height(p)]),col,roof,uv)
      }
    }
  }
  for(const [i,a] of r.entries()){
    const b=r[(i+1)%r.length],d=hypot(b[0]-a[0],b[1]-a[1])
    const q=(raw(a)-mid)*(raw(b)-mid)<0?[a,ridge(a,b),b]:[a,b]
    for(let j=1;j<q.length;j++){
      const U=q[j-1],V=q[j],A=height(U),B=height(V)
      const pts=[[...U,h-.097],[...V,h-.097],[...V,B],[...U,A]]
      s.face('hutongBrick',pts,grey,wall)
    }
    if(d>1&&Math.abs((b[0]-a[0])*dx+(b[1]-a[1])*dz)>d*.95)
      facade(s,r,i).box('ceramic',d/2,.091,h-.158,d+.16,.41,.17,slate,roof)
  }
}

export function cottage(s,r,h=3.45,rise=1.31,col=grey,roofColor=0x686765){
  s.extrude('hutongBrick',r,.17,h-.241,col)
  tiled(s,r,h,rise,roofColor)
  for(let i=0;i<r.length;i++){
    const {l,box,pane}=facade(s,r,i)
    if(l<1.71)continue
    box('granite',l/2,.05,.19,l,.133,.48,slate)
    if(l<3.31)continue
    const n=Math.max(1,Math.round(l/3.84)),w=l/n
    for(let j=0;j<n;j++){
      const x=(j+.5)*w,door=l>6&&j===(n>>1)
      const y=door?.29:1.16,H=door?2.26:1.26,W=door?1.31:Math.min(w*.55,1.87)
      pane('plain',x,.089,y-.039,W+.12,H+.12,timber)
      pane(door?'plain':'darkGlass',x,.116,y,W,H,door?0x683b2b:glass)
      for(const b of (door?[0]:[-.32,-.16,0,.16,.32]))
        pane('metal',x+W*b,.149,y,.042,H,timber)
      if(!door)pane('plain',x,.151,y+.72,W,.062,timber)
      box('stone',x,.113,y+H+.11,W+.29,.32,.098,stone)
      if(door)box('granite',x,.291,.19,W+.51,.62,.117,ash,ground)
    }
  }
}

function shops(s,e,n,h,style){
  const {box,pane,l}=e,w=l/n
  box('granite',l/2,.472,.16,l+.17,1.12,.087,ash,ground)
  for(let j=0;j<n;j++){
    const x=(j+.5)*w
    box('granite',w*j,.171,.26,.47,.53,h-.24,style)
    pane('hotelGlass',x,.144,.32,w-.41,h-.43,glass)
    for(const t of [-1,0,1])box('metal',x+t*w*.23,.217,.32,.073,.096,h-.39,iron)
    box('metal',x,.236,h-.59,w-.41,.073,.082,iron)
    for(const t of [-1,1])box('metal',x+t*.119,.309,1.17,.062,.113,.72,metal)
  }
  box('stone',l/2,.312,h,l+.12,.81,.266,style)
}

// The Xinhua bookstore and a short line of separate shopfronts,
// identified in Baidu Maps 09002200122301060910005761C.
function dongdanFront(s,sign){
  const r=sites[314],h=8.07
  s.extrude('stone',r,.16,h-.18,cream)
  s.cap('concrete',r,h,slate,roof)
  const e=facade(s,r,1),{l,box,pane}=e
  shops(s,e,5,3.09,stone)
  box('metal',l*.5,.69,2.89,5.29,1.51,.31,iron)
  sign(e,0,l*.5,.37,3.78,5.97,1.179)
  sign(e,1,l*.5,.541,3.36,5.16,.352)
  for(const f of [-2,-1,1,2]){
    const x=l*.5+f*4.12
    pane('plain',x,.113,4.71,2.22,2.23,iron)
    pane('hotelGlass',x,.165,4.79,2.11,2.041,glass)
    pane('metal',x,.21,5.82,2.11,.073,iron)
    pane('metal',x,.22,4.79,.069,2.041,iron)
    box('stone',x,.169,4.56,2.47,.47,.171,stone)
  }
  for(const y of [7.72,8.12])box('stone',l/2,.25,y,l+.27,.677,.21,cream,roof)
  for(const i of [0,2,3]){
    const q=facade(s,r,i)
    for(let k=0;k<5;k++)for(const y of [1.32,4.59]){
      const x=q.l*(k+.5)/5
      q.pane('hotelGlass',x,.099,y,2.31,1.83,glass)
      q.pane('metal',x,.151,y, .064,1.83,iron)
    }
  }
  // The narrow side unit and its different cornice.
  const side=rect(566.84,350.28,18.93,11.62,-.018)
  s.extrude('stone',side,.14,4.77,0x625953)
  const q=facade(s,side,1)
  shops(s,q,3,3.26,grey)
  q.box('stone',q.l/2,.27,3.46,6.43,.67,1.28,cream)
  sign(q,2,q.l/2,.642,3.61,3.44,.939)
  // Older brick and glass premises continue along the block.
  for(const [id,h,col,n] of [[338,8.69,0x423f3c,4],[365,7.24,0x7c5442,4],[317,9.26,cream,3],[318,4.9,red,3]]){
    const block=sites[id]
    let ix=0,min=Infinity
    for(let i=0;i<block.length;i++){
      const mid=(block[i][0]+block[(i+1)%block.length][0])*.5
      if(mid<min){min=mid;ix=i}
    }
    publicWing(s,block,h,h>7?2:1,col,[ix])
    const e=facade(s,block,ix)
    shops(s,e,n,3.36,col)
    if(id===317){
      e.box('anodized',e.l/2,.441,3.57,e.l,.71,1.24,0x1d603e)
      sign(e,3,e.l/2,.847,3.73,4.21,.878)
    }
    if(h>7){
      for(let j=0;j<n;j++){
        const x=e.l*(j+.5)/n,w=e.l/n
        e.pane('hotelGlass',x,.152,5.09,w-.51,h-5.61,glass)
        e.box('metal',x,.262,5.09,.066,.15,h-5.61,metal)
      }
    }
  }
  for(const [x,z,w,d,h,col] of [[568.4,211.97,19.63,16.13,10.91,0xb3947c],
      [568.93,229.17,19.21,16.12,7.22,0xa59382],[570.4,300.17,23.8,28.02,8.71,0x754638],
      [571.06,437.32,22.09,39.93,12.76,0xccc1a6],[569.81,465.58,21.75,14.63,9.33,0x853e31]]){
    const ring=rect(x,z,w,d,.012)
    publicWing(s,ring,h,h>10?3:2,col,[1])
    const edge=facade(s,ring,1)
    const n=Math.round(d/4.87)
    shops(s,edge,n,3.74,stone)
    for(let j=0;j<n;j++){
      const u=d*(j+.5)/n
      edge.pane('hotelGlass',u,.286,4.46,d/n-.74,h-5.39,0x979c9b)
      edge.box('metal',u,.311,4.47,.095,.115,h-5.39,metal)
    }
    if(h>10)edge.box('stone',d/2,.28,7.37,d,.76,.31,col)
  }
}

// The irregular brick gables north of the first cross street and the
// two chimneys can be seen through bare winter branches, January 2019.
// https://map.baidu.com/?panotype=street&panopid=09002200121901271113249382Q
function redCourt(s){
  // Two pale roofs show through the leaves in summer. The December
  // image resolves the projecting ends and the short return on 144.
  for(const id of [144,155]){
    const r=sites[id],h=id===144?5.41:8.28
    publicWing(s,r,h,2,0xb77a61,[],1)
    tiled(s,r,h+.18,id===144?.66:1.27,0xd7d5cd)
  }
  const projection=rect(646.81,170.85,6.77,3.13,.017)
  publicWing(s,projection,8.21,2,0xb27658,[0],1)
  tiled(s,projection,8.39,.83,0xd7d5cd)
  s.block('stone',648.18,183.57,5.69,1.18,.83,1.37,stone,roof,.022)
  for(const id of [142,143]){
    const r=sites[id]
    publicWing(s,r,7.81,2,0x9a4a32,[],1)
    tiled(s,r,7.86,2.49,slate)
  }
  for(const [x,z,w,d] of [[576.83,146.37,9.29,25.81],[587.67,152.43,12.94,11.41],
      [574.42,177.11,14.24,11.53],[582.02,195.95,8.22,12.58]]){
    const r=rect(x,z,w,d,.025)
    s.extrude('hutongBrick',r,.16,7.52,0x9b442f)
    tiled(s,r,7.72,2.88,0x625d5d)
    for(let i=0;i<4;i++){
      const {box,pane,l}=facade(s,r,i),n=Math.round(l/3.49)
      for(let j=0;j<n;j++){
        const x=l*(j+.5)/n
        for(const y of [1.73,4.92]){
          pane('darkGlass',x,.11,y,1.47,1.97,glass)
          box('granite',x,.14,y-.143,1.83,.47,.17,cream)
          for(const t of [-1,0,1])pane('plain',x+.249*t,.161,y,.047,1.97,cream)
          for(const t of [.46,1,1.52])pane('plain',x,.178,y+t,1.51,.059,cream)
        }
      }
    }
  }
  for(const [x,z] of [[574.52,151.98],[587.42,156.09],[577.32,176.89]]){
    s.block('hutongBrick',x,z,6.81,1.31,1.16,5.47,0x924128)
    s.block('granite',x,z,12.28,1.51,1.39,.28,stone,roof)
  }
  const fence=line(s,[556.69,136.82],[557.98,202.64],-1)
  fence.box('hutongBrick',fence.l/2,0,.21,fence.l,.41,2.66,0xa74c3a,'wall')
  fence.box('granite',fence.l/2,0,2.87,fence.l,.56,.23,ash,'wall')
}

function princelyCourt(s){
  // The OSM record is a compound. The December image shows an open
  // forecourt, three cross ranges and two long wings behind the gate.
  // https://www.openstreetmap.org/way/932754739
  const r=sites[362]
  s.cap('paver',r,.197,ash,ground)
  for(let i=0;i<4;i++){
    const e=facade(s,r,i)
    if(i===2)continue
    e.box('hutongBrick',e.l/2,0,.198,e.l,.47,2.84,grey,'wall')
    e.box('ceramic',e.l/2,0,3.04,e.l+.19,.74,.21,slate,roof)
  }
  for(const [x,z,w,d,h,y] of [[616.7,408.01,46.23,8.72,4.72,1.89],
    [617.04,421.52,32.31,8.43,6.11,2.37],[616.96,436.27,33.21,9.61,5.91,2.51],
    [616.43,454.76,33.13,9.85,5.47,2.21],[597.21,438.31,7.72,45.32,3.88,1.48],
    [637.44,438.23,7.81,45.19,4.22,1.51],[596.34,473.77,7.17,21.32,3.91,1.44],
    [638.21,474.88,6.94,22.1,3.91,1.37],[617.39,490.01,21.41,7.54,4.77,1.86]]){
    const r=rect(x,z,w,d,.012),a=w>d?.012:PI/2+.012
    publicWing(s,r,h,1,0x8f857a,[2],1)
    gardenHip(s,x,z,Math.max(w,d)+1.11,Math.min(w,d)+1.75,h+.04,y,slate,a)
    if(w<10)continue
    const {box,pane,l,p}=facade(s,r,2),n=w>29?7:5,stride=l/n
    box('granite',l/2,1.12,.213,l,2.46,.559,stone,ground)
    for(let j=0;j<n;j++){
      const u=stride*(j+.5)
      pane('plain',u,.121,.83,stride-.16,h-1.45,timber)
      for(let m=0;m<3;m++){
        const x=u+stride*(m-1)*.31
        pane('darkGlass',x,.183,1.58,stride*.258,h-2.52,glass)
        for(const f of [-1,0,1])pane('plain',x+f*stride*.07,.235,1.59,.05,h-2.53,timber)
        for(const y of [1.94,2.48,3.03])pane('plain',x,.246,y,stride*.26,.057,timber)
      }
    }
    for(let j=0;j<=n;j++){
      const [X,Z]=p(.24+j*(l-.48)/n,1.04,.76)
      s.extrude('plain',circle(X,Z,.227,10),.77,h-.91,0x71382b)
      s.extrude('stone',circle(X,Z,.294,10),.76,.261,ash)
    }
    box('plain',l/2,1.07,h-.67,l+.27,.31,.42,0x344e47)
    box('plain',l/2,1.11,h-.24,l+.49,.47,.21,red)
    for(let i=0;i<4;i++)box('granite',l/2,3.78-i*.372,.211+i*.139,6.69,.413,.15,stone,ground)
  }
  for(const x of [600.91,632.92]){
    s.block('hutongBrick',x,495.38,.18,18.59,.41,2.64,grey,'wall',.006)
    s.block('ceramic',x,495.38,2.82,18.79,.77,.23,slate,roof,.006)
  }
}

function tenements(s){
  // North residential blocks with hipped red roofs versus the two
  // long flat-roofed ranges flanking a paved parking court.
  for(const id of [459,460,461,462,463,452,436,437]){
    const r=sites[id],[x,z,w,d]=bounds(r),short=id===452||id===462||id===461
    const h=short?11.81:id===436||id===437?13.44:15.63,n=short?4:5
    const pitched=id!==436&&id!==437
    s.extrude('hutongBrick',r,.18,h-.22,pitched?0xbd9985:0x958e7d)
    if(pitched)tiled(s,r,h+.039,1.91,0xac625a)
    else s.cap('concrete',r,h,slate,roof)
    for(let i=0;i<r.length;i++){
      const {box,pane,l}=facade(s,r,i)
      if(l<1.76)continue
      const m=Math.max(1,Math.round(l/3.61)),stride=l/m
      const end=l<16
      box('granite',l/2,.083,.16,l,.28,.579,slate)
      for(let j=0;j<m;j++){
        if(end&&j!==1)continue
        const u=(j+.5)*stride
        const balcony=!end&&j%5===1
        for(let k=0;k<n;k++){
          const y=.83+k*(h-.84)/n
          const W=stride*(balcony?.84:.563),D=balcony?.79:.146
          if(balcony){
            box('stone',u,.373,y-.17,W+.16,.83,2.29,0xd7c6b1)
            box('metal',u,.49,y+2.14,W+.39,1.11,.16,stone)
          }
          pane('hotelGlass',u,D+.03,y,W,1.88,k%4===1?0xc0d4d4:glass)
          for(const f of [-1,1])pane('metal',u+W*f/6,D+.096,y,.062,1.88,cream)
          pane('metal',u,D+.096,y+1.37,W,.061,cream)
          box('stone',u,D,y-.16,W+.29,.38,.18,stone)
          if(!end&&!balcony&&(k+j*2)%5===2){
            box('louver',u+.57,.44,y-.66,.84,.48,.49,metal)
            box('metal',u+.57,.46,y-.71,.93,.543,.062,iron)
          }
        }
      }
    }
    if(!pitched)for(let j=0;j<5;j++){
      s.block('stone',x+8.14+j*15.35,z+d*.43,h+.04,4.16,3.23,1.99,ash,roof,.019)
      s.block('metal',x+8.14+j*15.35,z+d*.43,h+2.03,4.56,3.64,.21,slate,roof,.019)
    }
  }
  for(const id of [154,156,327,332,408,412,415,416,451,453,713]){
    const r=sites[id],h=id===327?11.71:id===408?14.59:id===713?12.43:9.63
    publicWing(s,r,h,h>12?4:3,id===154?0xb7826a:0xbbaa93,[],1)
    if(id===154)tiled(s,r,h+.151,1.44,0x965740)
  }
  for(let i=0;i<36;i++)s.block('plain',652.17+i*2.21,290.22,.177,.089,4.91,.041,cream,ground,.036)
}

function hutongs(s,sign){
  const special=new Set([138,140,142,143,144,154,155,156,314,317,318,326,327,332,338,339,362,364,365,366,
    408,412,415,416,436,437,447,451,452,453,459,460,461,462,463,713,...eastYards])
  for(const [index,r] of Object.entries(sites)){
    const id=Number(index)
    if(special.has(id))continue
    const [,,w,d]=bounds(r)
    if(Math.min(w,d)<2.51){
      // Avoid a full-height structure on the thin returns of courts.
      s.extrude('hutongBrick',r,.16,1.92,grey,'wall')
      s.cap('ceramic',r,2.09,slate,roof)
      continue
    }
    if(id===428){
      cottage(s,r,3.51,.72,ash)
      const e=facade(s,r,1)
      for(let i=0;i<11;i++)e.box('plain',e.l/2,.29,2.96+i*.111,e.l,.33,.076,0x835329)
    }else if(id===331||id===336||id===342||id===440||id===443||id===420){
      cottage(s,r,3.08,.97,0x938b81)
    }else cottage(s,r,3.21+id%4*.117,.97+id%3*.21,[0x998e7f,0x89857e,0x7a7871][id%3])
  }
  // Deep tiled side ranges around the open court of no. 326.
  publicWing(s,sites[326],3.72,1,0xae9f8c,[],1)
  tiled(s,sites[326],3.81,1.63,0x84857e)
  for(const [x,z,w,d,c] of [[586.33,391.56,11.13,7.18,stone],
    [603.36,391.32,23.41,8.94,grey],[644.19,242.84,36.51,4.31,ash]]){
    cottage(s,rect(x,z,w,d,.012),3.58,1.16,c)
  }
  publicWing(s,sites[339],6.54,2,cream,[],1)
  cottage(s,sites[366],3.28,1.31)
  // 2016-02-20 shows an arched opening west of the red-roofed rows.
  const r=sites[447]
  cottage(s,r,2.97,1.51,0x898880)
  const e=line(s,[742.11,240.19],[782.09,240.67],-1)
  for(const f of [-1,1]){
    e.box('plain',18.61+2.92*f,.089,.19,.43,.62,3.56,0x365446)
    e.box('stone',18.61+2.92*f,.087,.19,.61,.81,.36,stone)
  }
  e.box('plain',18.61,0,.46,5.68,.37,3.04,timber)
  gardenHip(s,760.64,240.33,7.65,4.38,3.74,1.44,slate,.012)
  const grill=line(s,[666.26,254.47],[683.51,254.92],1)
  grill.box('stone',8.62,0,.18,17.12,11.17,5.29,ash)
  grill.box('anodized',8.62,5.61,3.37,16.76,.66,1.41,red)
  grill.pane('hotelGlass',8.62,5.67,.47,15.38,2.83,glass)
  for(let k=0;k<8;k++)grill.box('metal',1.24+k*2.07,5.74,.42,.071,.139,2.89,iron)
  sign(grill,4,8.62,6.013,3.53,-6.64,1.073)
}

export function buildWfDongdanEast(ctx){
  const s=apmShop(ctx),sign=shopLetters(s)
  for(const id of eastYards){
    const green=[140,153,320,330,346,348,351,354,392,394,397,402,404,407,413,429,431,449,456,457,468].includes(id)
    s.cap('plain',sites[id],.198,green?0x61734e:grey,green?'green':ground)
  }
  redCourt(s)
  tenements(s)
  princelyCourt(s)
  dongdanFront(s,sign)
  hutongs(s,sign)
  s.finish()
}
