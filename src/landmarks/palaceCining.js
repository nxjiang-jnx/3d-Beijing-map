import { polygon, plane, signs } from './palaceSurface.js'
import { palaceRoof } from './palaceRoofs.js'
import { balustrade } from './palaceCourts.js'

// The Palace Museum, Su Yi. Bay counts, door position, roof forms, terraces
// and fittings: https://www.dpm.org.cn/explore/building/236504.html
// https://www.dpm.org.cn/explore/building/236527.html
// Reference photos in those entries: s5e9d1486f2b10, s5e9d159f5b11c,
// s5e9d43cd533c5 and s5e9d155130f02. The two plaques are documented at
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d14c0e7a25.jpg
// and https://img.dpm.org.cn/Uploads/Picture/dc/7896.jpg. Close views:
// https://commons.wikimedia.org/wiki/File:慈宁宫.JPG and File:慈宁宫2.JPG.
// © OpenStreetMap contributors, ODbL. Check against Beijing-3 June and
// December 2025, tile 1_-1_-1. Roof displacement is not a ground control.
// The palace.json footprints give the outer eaves. Heights, bay proportions,
// brackets, sculptures, painted detail and obscured rear surfaces are estimates.

const stone=0xe8e0d1,white=0xf6f2e7,red=0x922821,wood=0x57201b
const gilt=0xe2ac50,bronze=0x99703f,blue=0x223857,teal=0x215750
const B='building',R='roof',pi=Math.PI

// Reuse the workshop's existing material batches, including the tile grids,
// in the local frame of each range. The side gates face across the court.
export function frame(shop,x,n,angle){
  const c=Math.cos(angle),s=Math.sin(angle)
  const pt=([a,b,z])=>[x+a*c-b*s,n+a*s+b*c,z]
  const quad=(mat,p,...args)=>shop.quad(mat,p.map(pt),...args)
  const band=(mat,a,b,...args)=>shop.band(mat,pt(a),pt(b),...args)
  function block(mat,a,b,z,w,d,h,col,kind,spacing=0){
    const ring=polygon(a,b,w,d)
    if(h)shop.wall(mat,ring.map(pt),z,h,col,kind,spacing)
    quad(mat,ring.map(v=>[...v,z+h]),col,kind,spacing?w/spacing:1,spacing?d/spacing:1)
  }
  return {
    profiles:shop.profiles,block,quad,band,
    drum:(mat,a,b,z,...args)=>shop.drum(mat,...pt([a,b,z]),...args),
    face:(mat,p,...args)=>shop.face(mat,p.map(pt),...args),
    grid:(mat,rows,...args)=>shop.grid(mat,rows.map(row=>row.map(([p,u,v])=>[pt(p),u,v])),...args),
    figure:(mat,profile,point,...args)=>shop.figure(mat,profile,(...v)=>pt(point(...v)),...args),
    wall:(mat,p,...args)=>shop.wall(mat,p.map(pt),...args)
  }
}

function base({block},x,n,w,d,h){
  block('base',x,n,.083,w,d,h-.29,0xc1bbb0,B,3.4)
  block('panel',x,n,h-.29,w+.08,d+.08,.13,stone,B,1.7)
  block('slab',x,n,h-.16,w+.21,d+.21,.16,white,B,1.12)
}

function flight(shop,x,n,width,run,low,high,rails=true,carved=false){
  const {block,quad}=shop,steps=Math.max(3,Math.round((high-low)/.17)),d=run/steps
  const stoneWidth=carved?width*.38:0
  for(const side of carved?signs:[0]){
    for(let i=0;i<steps;i++){
      const top=low+(high-low)*(i+1)/steps
      const w=carved?(width-stoneWidth)/2:width
      const a=x+side*(w+stoneWidth)/2
      block('base',a,n+(i+.5)*d,.085,w,d,top-.085,0xe4dfd3,B,1.65)
      block('plain',a,n+i*d+.024,top-.042,w,.064,.044,stone,B)
    }
  }
  const path=(offset,t,r)=>[x+offset,n+run*t,low+(high-low)*t+r]
  if(carved){
    const w=stoneWidth*.5
    quad('carving',[path(-w,0,.14),path(w,0,.14),path(w,1,.14),path(-w,1,.14)],white,B)
    for(const s of signs)quad('panel',[path(w*s,0,.12),path((w+.12)*s,0,.12),
      path((w+.12)*s,1,.12),path(w*s,1,.12)],white,B,1,3)
  }
  for(const s of signs){
    const u=s*width/2,v=u+s*.24
    quad('slab',[path(u,0,.11),path(v,0,.11),path(v,1,.11),path(u,1,.11)],white,B,1,4)
    quad('base',[[x+v,n,.085],[x+v,n+run,.085],path(v,1,.11),path(v,0,.11)],stone,B)
    if(rails)balustrade(shop,path(v,0,.12),path(v,1,.12))
  }
}

// A continuous narrow strip with shared vertices along the painted contour.
function goldLine({grid},point,line,halfWidth){
  const rows=line.map(([u,v],i)=>{
    const [x,y]=line[Math.max(i-1,0)],[X,Y]=line[Math.min(i+1,line.length-1)]
    const k=halfWidth/Math.hypot(X-x,Y-y)
    return signs.map(s=>[point(u-s*k*(Y-y),v+s*k*(X-x)),s,i])
  })
  grid('plain',rows,0xf0bc62,B)
}

// South doors, after 慈宁宫.JPG. Three bands of brass fittings, a recessed
// waist panel and paired inward scrolls on the vermilion lower panel.
function hallLeaf(shop,pt,a,A,b,z,h){
  const w=A-a
  const p=(u,v,d)=>pt(a+w*u,b+d,z+h*v)
  const rect=(l,r,y,Y,d,c)=>shop.quad('plain',
    [p(l,y,d),p(r,y,d),p(r,Y,d),p(l,Y,d)],c,B)
  rect(.01,.99,0,1,.039,0x80251d)
  shop.quad('lattice',[p(.101,.437,.07),p(.899,.437,.07),
    p(.899,.933,.07),p(.101,.933,.07)],0xffefe1,B)
  for(const u of [.056,.944]){
    rect(u-.044,u+.044,.015,.945,.106,0x986534)
    for(const y of [.158,.506,.759]){
      rect(u-.044,u+.044,y,y+.096,.119,gilt)
      rect(u-.008,u+.008,y,y+.096,.124,wood)
    }
  }
  for(const y of [.038,.352,.410,.935]){
    rect(.097,.903,y,y+.026,.102,0xa57342)
    rect(.32,.68,y+.008,y+.016,.11,gilt)
  }
  rect(.187,.813,.382,.406,.108,gilt)
  rect(.205,.795,.387,.401,.115,red)
  for(const s of signs){
    const point=(u,v)=>p(.5+s*u,.064+.288*v,.113)
    goldLine(shop,point,[[0,.29],[.02,.16],[.07,.10],[.14,.08],[.27,.08],
      [.31,.11],[.31,.84],[.26,.89],[.18,.84],[.11,.83],[.04,.87],[0,.93]],.009)
    goldLine(shop,point,[[0,.72],[.12,.687],[.205,.608],[.258,.5],[.251,.37],
      [.196,.294],[.111,.278],[.046,.324],[.044,.424],[.086,.471],
      [.155,.46],[.174,.405],[.143,.364],[.112,.391]],.01)
  }
}

// Each outer bay of the gate has three narrow lights above four leaves.
function screens(shop,pt,l,r,b,z,h,window,transom,hallFront=false){
  const {quad}=shop
  const panel=(mat,x,X,y,Y,v,col=0xffffff)=>quad(mat,
    [pt(x,b+v,y),pt(X,b+v,y),pt(X,b+v,Y),pt(x,b+v,Y)],col,B)
  const foot=z+(window?h*.32:.08),head=z+h*(transom?.84:1)
  panel('plain',l,r,z,z+h,0,wood)
  if(window){
    panel('base',l,r,z,foot,.067,0xa39e98)
    panel('plain',l,r,foot-.12,foot+.03,.143,red)
  }
  if(transom)for(let i=0;i<3;i++){
    const w=(r-l)/3,a=l+i*w
    panel('plain',a+.044,a+w-.044,head+.065,z+h-.051,.07,gilt)
    panel('lattice',a+.076,a+w-.076,head+.096,z+h-.082,.082)
  }
  for(let i=0;i<4;i++){
    const w=(r-l)/4,a=l+i*w,A=a+w
    if(hallFront&&!window){
      hallLeaf(shop,pt,a,A,b,foot,head-foot)
      continue
    }
    const bottom=foot+(head-foot)*(window?.1:.3)
    panel('door',a,A,foot,head,.039)
    panel('lattice',a+.074,A-.074,bottom,head-.113,.078)
    for(const t of [a+.042,A-.042]){
      panel('plain',t-.038,t+.038,foot,head,.119,red)
      panel('plain',t-.009,t+.009,foot+.07,head-.05,.126,gilt)
    }
    for(const y of [bottom,head-.104])panel('plain',a+.064,A-.064,y-.026,y,.112,gilt)
    if(!window){
      panel('bronze',a+w*.17,A-w*.17,foot+.12,bottom-.19,.095,0xd6a665)
      panel('plain',a+.074,A-.074,bottom-.18,bottom-.1,.115,red)
    }
  }
}

function column({drum},x,n,z,y,r){
  drum('base',x,n,z,r*1.44,r*1.41,.13,stone,B)
  drum('plain',x,n,z+.13,r*1.39,r*1.14,.119,0xbcb2a0,B)
  drum('column',x,n,z+.249,r,r*.94,y-z-.24,0xd68e7b,B,16)
  drum('cuff',x,n,y-.075,r*.951,r*1.03,r*3,0xffefd9,B,16)
}

// Eave beams, short spur ends, painted brackets and their shadowed backing.
function beam(shop,pt,l,r,b,y,h,detail){
  const {quad,block}=shop
  const panel=(mat,L,U,off,v,H,col=0xffffff,u=1)=>quad(mat,
    [pt(L,b+off,y+v),pt(U,b+off,y+v),pt(U,b+off,y+v+H),pt(L,b+off,y+v+H)],col,B,u)
  panel('tieLower',l,r,.095,0,h*.284)
  panel('tie',l,r,.12,h*.284,h*.287)
  panel('dougong',l,r,0,h*.571,h*.429,0xeddbc4,2)
  panel('plain',l,r,.157,h*.29,.033,gilt)
  if(!detail)return
  for(const s of signs){
    const start=s<0?l:r,w=(r-l)*.225
    const q=(t,z)=>pt(start-s*t*w,b+.14,y+h*z)
    quad('spandrel',[q(0,-.196),q(.52,-.115),q(1,0),q(0,0)],0xffeabd,B)
  }
  const count=Math.max(2,Math.round((r-l)/1.08))
  for(let i=0;i<count;i++){
    const u=l+(r-l)*i/count
    for(let j=0;j<3;j++){
      const Y=y+h*(.58+.102*j),w=.31+j*.162,d=.48+j*.223
      const [x,n]=pt(u,b+d*.27,Y),[X,N]=pt(u+w,b+d*1.27,Y)
      block('plain',x,n,Y,Math.abs(X-x),Math.abs(N-n),h*.11,j%2?teal:blue,B)
      panel('cuff',u-.108,u+.108,d*.78,h*(.58+.102*j),h*.108,0xefdbb5)
    }
  }
}

// The hall tablet leans out under the upper brackets (s5e9d159f5b11c).
// The angle and relief thickness are estimates. The script is schematic.
function plaque(shop,x,n,h,w,gate){
  const {quad}=shop,lean=gate?0:.69
  const p=(u,v,d)=>[x+w*u,n-w*(d+lean*v),h+w*v]
  const board=(a,b,c,d,col)=>quad('plain',[a,b,c,d],col,B)
  // Half widths from the crest down to the two hanging feet.
  const rim=[[.45,.392],[.51,.362],[.50,.333],[.39,.308],[.32,.304],
    [.354,.244],[.346,.184],[.312,.148],[.361,.03],[.373,-.067],
    [.352,-.156],[.312,-.221],[.346,-.251],[.342,-.302],[.316,-.339],
    [.355,-.398],[.359,-.409],[.264,-.411],[.17,-.419],[.122,-.441],
    [.078,-.462],[.023,-.474]]
  for(let i=1;i<rim.length;i++){
    const [u,v]=rim[i-1],[a,b]=rim[i]
    board(p(-a,b,.13),p(a,b,.13),p(u,v,.13),p(-u,v,.13),0xad3824)
    board(p(-a,b,0),p(-u,v,0),p(u,v,0),p(a,b,0),wood)
    for(const s of signs)board(p(s*u,v,0),p(s*a,b,0),p(s*a,b,.13),p(s*u,v,.13),red)
  }
  for(const [u,v] of [rim[0],rim.at(-1)])board(p(-u,v,0),p(u,v,0),p(u,v,.13),p(-u,v,.13),red)
  for(const s of signs){
    const foot=[[.24,-.41],[.359,-.409],[.367,-.459],[.349,-.518],[.327,-.575],[.279,-.571]]
    const toe=(i,d)=>p(s*foot[i][0],foot[i][1],d)
    for(let i=1;i<foot.length;i++)
      board(toe(i-1,0),toe(i,0),toe(i,.13),toe(i-1,.13),red)
    for(const d of [0,.13]){
      board(toe(0,d),toe(1,d),toe(2,d),toe(3,d),red)
      board(toe(0,d),toe(3,d),toe(4,d),toe(5,d),red)
    }
    const q=(u,v)=>p(s*u,v,.139)
    goldLine(shop,q,[[.215,.3],[.334,.36],[.304,.281],[.335,.248],[.326,.216],
      [.297,.195],[.258,.209],[.255,.243],[.281,.26],[.298,.24],[.288,.223]],.008)
    goldLine(shop,q,[[.214,-.3],[.338,-.437],[.284,-.425],[.231,-.39],[.197,-.419],
      [.146,-.406],[.133,-.369],[.158,-.337],[.199,-.34],[.208,-.371],[.19,-.388],[.17,-.376]],.009)
    goldLine(shop,q,[[.296,.194],[.326,.123],[.351,.018],[.36,-.062],
      [.329,-.163],[.298,-.22],[.329,-.27],[.31,-.313],[.278,-.308],
      [.266,-.28],[.285,-.264],[.298,-.28]],.006)
  }
  for(const [u,v,d,col] of [[.226,.311,.14,gilt],[.214,.299,.147,0x232f81]])
    board(p(-u,-v,d),p(u,-v,d),p(u,v,d),p(-u,v,d),col)
  const stroke=(x1,y1,x2,y2,r=.007)=>{
    const a=Math.atan2(y2-y1,x2-x1)
    const ink=(u,v,s)=>p(.78*(u-s*r*Math.sin(a)),.71*(v+s*r*Math.cos(a)),.155)
    board(ink(x1,y1,1),ink(x1,y1,-1),ink(x2,y2,-1),ink(x2,y2,1),0xffdb81)
  }
  for(const u of [.006,.185])for(let j=0;j<3;j++){
    const y=.388-.278*j
    stroke(u,y,u,y-.214)
    for(let i=0;i<6;i++)stroke(u,y-.031*i,u+(i%2?-.031:.043),y-.031*i-.029)
  }
  const path=(...p)=>{for(let i=2;i<p.length;i+=2)stroke(p[i-2],p[i-1],p[i],p[i+1])}
  for(const s of signs){
    const a=-.177,b=a+s*.054
    path(a,.351,b,.351,b,.396)
    path(b,.322,a+.009*s,.295,b,.267,a+.009*s,.242,b,.223)
    path(b,.184,a+s*.015,.166,a+s*.015,.214)
    path(b,-.109,b,.092,a,.115)
    path(b,-.043,a,-.043)
    if(gate)path(b,-.394,b,-.191,a+.012*s,-.191,a+.012*s,-.263,b,-.263)
  }
  path(-.177,.134,-.177,.087)
  path(-.216,.035,-.138,.035,-.138,-.009,-.216,-.009,-.216,.035)
  path(-.177,-.043,-.177,-.108,-.194,-.108)
  if(!gate){
    path(-.237,-.248,-.237,-.207,-.117,-.207,-.117,-.248)
    path(-.177,-.207,-.177,-.173)
    for(const z of [-.316,-.391])path(-.214,z,-.139,z,-.139,z+.054,-.214,z+.054,-.214,z)
  }
}

// Local origin below the ridge. The seven- and five-bay spacings are
// proportional to the column centres in the Museum's frontal views.
export function roofKit(shop,scale){
  // Keep the photographic silhouette but sample the small ridge figures
  // more sparsely than the 3.4 m figures of the main imperial hall.
  const sample=p=>p.filter((_,i)=>!(i%2)).map(r=>r.filter((_,i)=>!(i%2)))
  const profiles={
    ...shop.profiles,chiwen:sample(shop.profiles.chiwen),
    figures:shop.profiles.figures.map(f=>({...f,profile:sample(f.profile)}))
  }
  return {...shop,profiles,block(mat,x,n,z,w,d,h,...args){
    // Scale the ridge course with the smaller chiwen or it hides their jaws.
    if(mat==='ridge'&&d===.63)h*=scale
    if(mat==='plain'&&d===.71)z-=1.04*(1-scale)
    shop.block(mat,x,n,z,w,d,h,...args)
  },figure(mat,profile,point,...args){
    if(mat==='chiwen'){
      const base=point(.53,0,0)
      shop.figure(mat,profile,(...v)=>point(...v).map((a,i)=>base[i]+scale*(a-base[i])),...args)
    }else shop.figure(mat,profile,point,...args)
  }}
}

function timber(shop,type,w,d,z){
  const {block,quad}=shop
  const hall=type==='hall',gate=type==='gate'
  const pitch=hall?[61,63,75,85,75,63,61]:gate?[68,64,82,64,68]:[69,86,69]
  const W=hall?33.52:gate?18.86:12.04,D=hall?19.52:gate?8.84:7.2
  const eave=hall?8.54:gate?6.82:5.88,top=hall?6.03:gate?5.02:4.36
  // The crown of the recessed gate tablet clears the ceiling in 7896.jpg.
  // Leave headroom behind the front lintel, retaining the rear door height.
  const ceiling=gate?top+.62:top
  const r=hall?.302:gate?.245:.209
  const nodes=[-W/2],sum=pitch.reduce((a,b)=>a+b)
  for(const a of pitch)nodes.push(nodes.at(-1)+a*W/sum)
  const depth=D/2,wall=depth-(hall?2.86:1.82)
  if(hall)block('plain',0,0,z,W,2*wall,top-z+.1,wood,B)
  else{
    const clear=nodes[gate?4:2]
    for(const s of signs)block('plain',s*(W/2+clear)/2,0,z,W/2-clear,2*wall,top-z,wood,B)
    // Set open lacquered doors against the rear jambs of the three passages.
    for(let i=1;i<pitch.length-1;i++){
      const a=nodes[i],b=nodes[i+1],half=(b-a)*.44
      for(const s of signs){
        const u=s<0?a+.23:b-.23
        block('column',u,wall-half*.5,z,.143,half,(top-z)*.92,0xd38975,B)
        block('plain',u,wall-half+.04,z,.17,.126,(top-z)*.92,gilt,B)
      }
      block('tie',.5*(a+b),wall,top-.29,b-a,.4,ceiling-top+.33,0xffefda,B)
    }
    for(const u of nodes.slice(1,-1))for(const s of signs)column(shop,u,s*wall,z,top,r*.87)
  }
  block('plain',0,0,ceiling,W+.36,D-.18,eave-ceiling-.15,0x452620,B)
  quad('tie',polygon(0,0,W,D).map(p=>[...p,ceiling+.01]),0x938364,B,pitch.length,5)
  for(const s of signs){
    block('plaster',s*(W/2-.033),0,z,.47,D,top-z,0xdca99d,'wall')
    block('base',s*W/2,0,z,.51,D,.72,0xc7bfb3,B,3)
  }
  for(const side of [0,2]){
    const pt=plane(0,0,side)
    for(const x of nodes)column(shop,x,side?depth:-depth,z,top,r)
    for(let i=0;i<pitch.length;i++){
      const l=nodes[i],a=nodes[i+1],end=!i||i===pitch.length-1
      if(gate&&end&&side===2){
        // Catalogue 236527 places solid brick infill at the rear inner posts.
        block('plaster',-(l+a)/2,wall,z,a-l,.23,top-z,0xe1afa0,'wall')
        block('base',-(l+a)/2,wall,z,a-l,.27,.72,0xc7bfb3,B,2)
      }else if(hall||end){
        screens(shop,pt,l+.16,a-.16,hall?wall+.03:depth-.1,z,top-z,end,gate,hall&&side===0)
      }
      beam(shop,pt,l,a,depth,top,eave-top-.27,true)
    }
  }
  for(const side of [1,3]){
    const p=plane(0,0,side)
    const count=hall?5:3
    for(let j=0;j<count;j++)beam(shop,p,D*(j/count-.5),D*((j+1)/count-.5),
      W/2+.21,top,eave-top-.27,false)
  }
  const roof=roofKit(shop,hall?.72:gate?.52:.45)
  if(hall){
    const belt=9.86,upper=12.39
    block('plain',0,0,eave-.3,29.93,14.52,upper-eave+.28,0x4c231a,B)
    for(let i=0;i<4;i++){
      const p=plane(0,0,i),u=i%2?7.28:15,b=i%2?15:7.28,count=i%2?3:5
      for(let j=0;j<count;j++){
        const a=u*(2*j/count-1)
        beam(shop,p,a,a+2*u/count,b,belt,upper-belt-.28,true)
        const [x,n]=p(a,b,belt)
        block('cuff',x,n,belt,.39,.39,1.14,0xffefcc,B)
      }
    }
    palaceRoof(roof,0,0,w,d,eave,1.43,29.74,14.4,1)
    palaceRoof(roof,0,0,35.89,19.49,upper,4.81,23.82,0,1,false,true)
    plaque(shop,0,-7.99,10.93,1.46,false)
  }else{
    const ridge=gate?14.54:9.5
    palaceRoof(roof,0,0,w,d,eave,gate?3.35:3.03,ridge,0,1,false,true)
    if(gate){
      block('plain',0,wall-.38,top-.26,.41,.36,.84,wood,B)
      plaque(shop,0,wall-.55,top+.11,1.18,true)
    }
  }
}

function censer({drum,block},x,n,z){
  for(const [a,b,r,t,c] of [[0,.13,.46,.47,stone],[.13,.23,.35,.28,bronze],
    [.23,.58,.34,.498,gilt],[.58,.777,.498,.47,bronze],[.777,.89,.47,.39,gilt],
    [.89,1.22,.33,.33,0x574327],[1.22,1.27,.52,.5,gilt],[1.27,1.45,.5,.13,bronze],
    [1.45,1.53,.13,.11,gilt],[1.53,1.64,.11,.03,gilt]])
    drum('plain',x,n,z+a,r,t,b-a,c,B,16)
  for(const k of signs){
    block('plain',x+k*.497,n,z+.61,.078,.13,.41,gilt,B)
    block('plain',x+k*.415,n,z+1,.24,.139,.05,gilt,B)
  }
  for(let i=0;i<8;i++)drum('plain',x+.339*Math.cos(i*pi/4),n+.339*Math.sin(i*pi/4),
    z+.89,.025,.025,.33,gilt,B,5)
}

// Stylised gilded qilin, with a raised head, curling tail and paired horns.
function guardian({block,drum},x,n,s){
  block('panel',x,n,.1,1.49,1.67,.43,stone,B)
  block('slab',x,n,.53,1.61,1.8,.12,white,B)
  for(const k of signs)for(const q of signs)
    drum('plain',x+k*.16,n+q*.32,.65,.091,.117,.53,bronze,B,8)
  for(const [v,y,r,t,h] of [[.14,1,.29,.35,.36],[-.18,1.03,.29,.29,.43],
    [-.29,1.38,.27,.185,.25],[-.36,1.59,.18,.268,.16],[-.36,1.75,.27,.17,.21],
    [-.57,1.61,.147,.135,.15],[.43,1.16,.06,.092,.46],[.42,1.62,.09,.042,.24]])
    drum('plain',x+s*v*.19,n+v,y,r,t,h,gilt,B,10)
  for(const k of signs)drum('plain',x-.06*s+k*.104,n-.369,1.91,.062,.009,.21,bronze,B,6)
}

function terraces(shop,g,gateN){
  const {block}=shop,deck=1.68,gateFloor=1.31,walk=.86
  base(shop,0,0,37.5,23.35,deck)
  base(shop,0,-15.47,30.02,7.59,deck)
  for(const s of signs){
    balustrade(shop,[s*18.67,-11.53,deck],[s*18.67,11.55,deck])
    balustrade(shop,[s*15,-11.57,deck],[s*18.67,-11.57,deck])
    balustrade(shop,[s*15,-19.15,deck],[s*15,-17.17,deck])
    balustrade(shop,[s*15,-13.72,deck],[s*15,-11.57,deck])
    balustrade(shop,[s*18.67,11.55,deck],[s*2.23,11.55,deck])
    flight(frame(shop,s*15,-15.45,-s*pi/2),0,-3.24,2.94,3.24,.1,deck)
    flight(shop,s*7.93,-22.58,3.28,3.28,.1,deck)
    for(const [l,r] of [[2.53,5.97],[9.94,15]])balustrade(shop,[s*l,-19.15,deck],[s*r,-19.15,deck])
    for(const x of [3.74,10.58])censer(shop,x*s,-17.45,deck)
    // Bronze water vats stand below the terrace, beside the lateral stairs.
    shop.drum('base',s*12.36,-21.26,.12,.77,.7,.3,stone,B)
    shop.drum('plain',s*12.36,-21.26,.42,.59,.85,.69,0x465849,B,20)
    shop.drum('plain',s*12.36,-21.26,1.11,.85,.76,.44,0x53695b,B,20)
    shop.drum('plain',s*12.36,-21.26,1.55,.81,.81,.064,0x768477,B,20)
  }
  flight(frame(shop,0,11.7,pi),0,-3.25,4,3.25,.1,deck)
  flight(shop,0,-20.98,4.62,1.7,walk,deck)
  const north=-20.98,south=gateN+6.57
  base(shop,0,(north+south)/2,5.4,north-south,walk)
  for(const s of signs)block('slab',2.59*s,(north+south)/2,walk,.23,north-south,.058,stone,B,1.4)
  base(g,0,0,21.54,10.91,gateFloor)
  flight(frame(g,0,5.45,pi),0,-1.12,4.6,1.12,walk,gateFloor,false)
  flight(g,0,-8.04,4.42,2.58,.1,gateFloor,true,true)
  for(const s of signs){
    flight(g,s*4.84,-8.04,2.91,2.58,.1,gateFloor)
    guardian(g,s*3.01,-8.94,s)
    balustrade(g,[s*6.61,-5.46,gateFloor],[s*10.76,-5.46,gateFloor])
    balustrade(g,[s*10.76,-5.46,gateFloor],[s*10.76,5.46,gateFloor])
    balustrade(g,[s*10.76,5.46,gateFloor],[s*2.52,5.46,gateFloor])
  }
}

// Long runs meet on diagonal valleys. Positive local depth faces into the
// court. Keeping the two legs separate preserves the open corners of the
// L-shaped OSM footprints instead of filling their bounding rectangles.
function gallery(shop,length,d,corner){
  const {block,grid}=shop,half=d/2,bays=Math.round(length/3.46)
  const pt=plane(0,0,0),y=4.15
  base(shop,0,0,length,d-1.13,.69)
  block('plaster',0,.01,.69,length,d-2.34,3.46,0xbb847c,'wall')
  for(let i=0;i<=bays;i++){
    const l=length*(i/bays-.5),r=l+length/bays,v=half-.97
    column(shop,l,-v,.69,3.11,.166)
    if(i===bays)continue
    screens(shop,pt,l+.13,r-.13,v-.142,.69,2.42,true,false)
    beam(shop,pt,l,r,v,3.1,.89,false)
  }
  block('tie',0,half-1.115,3.36,length,.47,.42,0xf1d9bf,B,3.6)
  for(const side of signs){
    const rows=[]
    for(let i=0;i<=6;i++){
      const t=i/6,v=side*half*(1-t)
      const h=y+1.98*(.53*t+.47*t*t)
      const edge=k=>k*(length/2-(k===corner?v:0))
      rows.push(signs.map(k=>[[edge(k),-v,h],edge(k)/2.66,t*2.44]))
      if(!i)shop.band('rafterEnd',[edge(-1),-v,h-.19],[edge(1),-v,h-.19],.19,0xffedd5,R,bays*8)
    }
    grid('glaze',rows)
  }
  block('ridge',0,0,6.04,length,.34,.37,0xffefd6,R,3)
  for(const k of signs)if(k!==corner)
    shop.face('plain',[[k*length/2,-half,y],[k*length/2,half,y],[k*length/2,0,6.13]],wood,R)
}

function screenWall({block,face,quad},width){
  const a=width/2
  block('base',0,0,.095,width,.8,.67,stone,'wall',2)
  block('plaster',0,0,.765,width,.6,3.1,0xe2b5a5,'wall')
  for(const [z,h,c] of [[.64,.12,gilt],[.78,.17,teal],[3.67,.18,teal],[3.85,.16,gilt]])
    block('plain',0,0,z,width,.76,h,c,'wall')
  for(const s of signs){
    block('plain',s*(a-.13),0,.78,.26,.7,3.1,teal,'wall')
    block('plain',s*(a-.13),0,.81,.089,.74,3,gilt,'wall')
    quad('glaze',[[-a,s*.63,4],[a,s*.63,4],[a,0,4.47],[-a,0,4.47]],0xffffff,R,width/2.83,.65)
    for(const k of signs){
      const z=k>0?3.67:.95
      face('plain',[[s*(a-.26),-.317,z],[s*(a-.26),-.317,z-.57*k],[s*(a-1.06),-.317,z]],teal,'wall')
    }
  }
  block('ridge',0,0,4.4,width+.08,.23,.21,0xffefd7,R,2.5)
  const medallion=(t,r,d)=>[Math.cos(t)*r*1.36*(1+.078*Math.cos(t*8)),-d,2.32+r*Math.sin(t)]
  for(let i=0;i<32;i++){
    const t=i*pi/16,u=(i+1)*pi/16
    for(const [r,c,d] of [[.59,gilt,.323],[.534,teal,.347],[.32,gilt,.363],[.186,teal,.378]])
      face('plain',[[0,-d,2.32],medallion(t,r,d),medallion(u,r,d)],c,'wall')
  }
  for(let i=0;i<8;i++){
    const a=i*pi/4
    const petal=(t,u)=>[Math.cos(a+t)*u*1.32,-.386,2.32+Math.sin(a+t)*u]
    quad('plain',[petal(0,.081),petal(-.32,.24),petal(0,.454),petal(.32,.24)],gilt,'wall')
  }
}

function flowerGate(shop){
  const {block,drum}=shop
  base(shop,0,0,4.4,3.1,.68)
  for(const k of signs){
    const x=k*1.74
    column(shop,x,.79,.68,3.72,.186)
    column(shop,x,-.68,.68,3.72,.18)
    block('tie',x,0,3.63,.26,3.6,.38,0xf3d9b3,B)
    drum('column',x,-1.44,3.22,.105,.126,.74,0xe2a888,B,9)
    drum('plain',x,-1.44,3.06,.036,.162,.21,gilt,B,9)
    block('door',x*.89,0,.7,.58,.22,2.94,0xffe4c3,B)
    screenWall(frame(shop,k*3.56,0,0),3.15)
  }
  block('tie',0,-.98,3.64,3.65,.46,.47,0xfff1cf,B)
  palaceRoof(shop,0,0,5.21,4.35,4.21,1.44,3.51,0,0,false,true)
  flight(shop,0,-2.74,3.25,1.19,.1,.68,false)
  flight(frame(shop,0,1.55,pi),0,-1.19,3.25,1.19,.1,.68,false)
}

function elbow({block},x,n,d){
  block('base',x,n,.085,d-1.12,d-1.12,.61,stone,B,2)
  block('plaster',x,n,.695,d-2.32,d-2.32,3.46,0xc58b80,'wall')
  block('tie',x,n,3.37,d-2.15,d-2.15,.44,0xe2cbbb,B,3.1)
}

export function buildCining(shop,ways,skip){
  const main=ways.get(40593735),gate=ways.get(40593737)
  if(!main||!gate)return
  const {x,n}=main
  // Long north eave of 40593735, in the palace workshop's rotated frame.
  const theta=Math.atan2(-.52,41.36),c=Math.cos(theta),s=Math.sin(theta)
  const site=frame(shop,x,n,theta)
  const local=q=>[(q.x-x)*c+(q.n-n)*s,-(q.x-x)*s+(q.n-n)*c]
  const [gx,gn]=local(gate),g=frame(site,gx,gn,0)
  site.block('court',0,-17,.099,62,57,0,0xd0c9bf,'ground',.53)
  site.block('path',0,-62.96,.105,4.91,16.2,0,0xefe9db,'road',1.16)
  terraces(site,g,gn)
  timber(site,'hall',41.36,25.58,1.68)
  timber(g,'gate',24.94,13.21,1.31)
  skip.add(main.id)
  skip.add(gate.id)
  for(const k of signs){
    const east=k>0
    screenWall(frame(g,k*13.85,-5.76,-k*.493),7.85)
    screenWall(frame(g,k*17.86,-7.61,0),1.35)
    const draw=(id,fn)=>{
      const way=ways.get(id)
      if(!way)return
      fn(...local(way))
      skip.add(id)
    }
    draw(east?40593739:40593738,(a,b)=>{
      const side=frame(site,a,b,-k*pi/2)
      base(side,0,0,14.3,9.09,.89)
      for(const s of signs){
        side.block('plaster',s*7.28,0,.1,2.38,5.22,5.9,0xb57d73,'wall')
        side.block('tie',s*7.28,0,4.23,2.43,5.4,.58,0xe3d9c5,B)
        side.block('dougong',s*7.11,0,4.81,2.13,5.43,.88,0xcdc4a9,B)
      }
      timber(side,'side',east?17.02:16.81,east?11.16:10.9,.89)
      flight(side,0,-6.18,4.35,1.64,.1,.89,false)
    })
    draw(east?650780270:650780269,(a,b)=>flowerGate(frame(site,a,b,0)))
    draw(east?40593743:40593744,()=>{
      const X=east?34.85:-34.53,N=east?-48.88:-48.76
      const end=gx+12.15*k,d=east?7.52:7.29
      elbow(site,X,N,d)
      site.block('plaster',gx+k*10.87,N,.09,2.72,d-2.36,6.03,0xc58b80,'wall')
      site.block('tie',gx+k*10.87,N,4.01,2.72,d-2.24,.52,0xe2cbbb,B)
      gallery(frame(site,(X+end)/2,N,pi),Math.abs(X-end),d,-k)
      gallery(frame(site,X,(N-33.38)/2,-k*pi/2),-33.38-N,d,k)
    })
    draw(east?40593742:40593741,()=>{
      const X=east?34.33:-35.04,N=east?35.97:36.99
      const end=east?22.29:-22.68,d=east?7.29:8.12
      elbow(site,X,N,d)
      gallery(frame(site,X,(N-16.72)/2,-k*pi/2),N+16.72,d,-k)
      gallery(frame(site,(X+end)/2,N,0),Math.abs(X-end),d,k)
    })
  }
}
