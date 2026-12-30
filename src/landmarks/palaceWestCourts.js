import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 慈宁宫北侧寿三宫（寿西宫、寿中宫、寿东宫）和东侧西三所。
// Palace Museum, Cining Palace. https://www.dpm.org.cn/explore/building/236504.html
// Court arrangement and grey barrel tiles: https://zh.wikipedia.org/wiki/慈宁宫
// © OpenStreetMap contributors. https://www.openstreetmap.org/way/40605553
// https://www.openstreetmap.org/way/40605556 and ways in buildWestCourts.
// Both BJ-3 views (summer / winter tile 1_-1_-1) show dark gabled roofs,
// unlike the golden eaves at Cining Gong and Dafotang. Retain the mapped
// eave plans, as the image displacement also affects the adjoining halls.
// Bay divisions, openings, wall finishes, eaves and heights are estimates.

const B='building',W='wall',R='roof',pi=Math.PI
const grey=0x686960,stone=0xd2cabd,wood=0x692920,red=0x983427,shade=0x382622

// Use actual long edges for the bearing and project the points back onto
// that frame. The side wings have extra nodes at their narrow extensions.
function plan(way,turn){
  const {x,n,p}=way
  let angle=turn,length=0
  for(let i=1;i<p.length;i++){
    const dx=p[i][0]-p[i-1][0],dn=p[i][1]-p[i-1][1]
    const along=dx*Math.cos(turn)+dn*Math.sin(turn)
    const across=dn*Math.cos(turn)-dx*Math.sin(turn)
    if(Math.abs(along)>length&&Math.abs(across)<Math.abs(along)*.1){
      angle=turn+Math.atan(across/along)
      length=Math.abs(along)
    }
  }
  const c=Math.cos(angle),s=Math.sin(angle)
  const u=p.map(([a,b])=>(a-x)*c+(b-n)*s)
  const v=p.map(([a,b])=>(b-n)*c-(a-x)*s)
  const U=Math.max(...u),V=Math.max(...v),w=U-Math.min(...u),d=V-Math.min(...v)
  return [x+c*(U-w/2)-s*(V-d/2),n+s*(U-w/2)+c*(V-d/2),angle,w,d]
}

// Straight hard gables with recessed tympana. The ridges and verges are
// grey tiles too. Use actual curved cover courses over the six main halls.
function roof({grid,block,quad,face},w,d,e,rise,detail=false,offset=0){
  const half=w/2,depth=d/2
  const count=Math.max(5,Math.round(w/.265)),pitch=w/count
  const levels=detail?8:5
  for(const k of signs){
    const point=(x,t,h=0)=>[x,k*depth*(1-t)+offset*t,e+rise*t*(.575+.425*t)+h]
    const rows=[]
    for(let j=0;j<=levels;j++){
      const t=j/levels,row=[]
      const steps=detail?4*count:count
      for(let i=0;i<=steps;i++){
        const phase=detail?i%4:0
        const boost=detail?[0,.008,.064,.008][phase]:i%2?.014:0
        row.push([point(w*(i/steps-.5),t,boost),i/steps*w,t*depth])
      }
      rows.push(row)
      if(!j)continue
      const last=(j-1)/levels
      for(const s of signs){
        const x=s*half
        const end=(u,q,z)=>point(x+s*u,q,z)
        const foot=q=>[x-s*.125,point(x,q)[1],e-.23]
        quad('plain',[foot(last),foot(t),end(-.125,t,0),end(-.125,last,0)],0x73695d,W)
        quad('plain',[end(-.14,last,.124),end(.032,last,.124),end(.032,t,.124),end(-.14,t,.124)],0x85837a,R)
        quad('plain',[end(.032,last,-.19),end(.032,t,-.19),end(.032,t,.124),end(.032,last,.124)],0x53534e,R)
        if(detail)quad('plain',[end(.036,last,-.085),end(.036,t,-.085),
          end(.036,t,-.043),end(.036,last,-.043)],0xa09a8f,R)
      }
    }
    grid('plain',rows,k<0?0x777870:grey,R)
    const rim=(x,h)=>point(x,0,h)
    quad('plain',[rim(-half,-.215),rim(half,-.215),rim(half,0),rim(-half,0)],0x47423a,R)
    quad('rafter',[rim(-half,-.215),rim(half,-.215),point(half,.27,-.34),point(-half,.27,-.34)],
      0x9d8068,R,count)
    if(detail)for(let j=0;j<count;j++){
      const x=pitch*(j+.5)-half
      const cap=i=>[x+.076*Math.sin(i*pi/3),k*(depth+.044),e-.017+.074*Math.cos(i*pi/3)]
      for(let i=0;i<6;i++)face('plain',[[x,k*(depth+.044),e-.017],cap(i),cap(i+1)],0x858479,R)
      if(j<count-1)face('plain',[rim(x+.073,-.06),rim(x+pitch-.073,-.06),rim(x+pitch*.5,-.162)],0x67665f,R)
      quad('rafterEnd',[rim(x-.063,-.312),rim(x+.063,-.312),rim(x+.063,-.197),rim(x-.063,-.197)],0xdfcba9,R)
    }
  }
  const z=e+rise
  block('plain',0,offset,z-.053,w+.075,.34,.214,0x474742,R)
  block('plain',0,offset,z+.161,w+.184,.382,.09,0x838178,R)
  if(detail)for(const k of signs){
    const x=(w/2-.227)*k
    block('plain',x,offset,z+.244,.436,.319,.143,grey,R)
    block('plain',x+k*.08,offset,z+.38,.215,.247,.137,0x575850,R)
  }
}

function flight({block,quad},x,n,w,h){
  const steps=Math.max(2,Math.round((h-.104)/.164)),run=steps*.34
  for(let i=0;i<steps;i++){
    const z=.104+(h-.104)*(i+1)/steps
    block('base',x,n-run+(i+.5)*.34,.096,w,.34,z-.096,0xe7e1d6,B,1.37)
  }
  for(const s of signs){
    const a=x+s*w/2,b=a+s*.193
    quad('slab',[[a,n-run,.206],[b,n-run,.206],[b,n,h+.102],[a,n,h+.102]],stone,B,1,3)
    for(const u of [a,b])quad('base',[[u,n-run,.091],[u,n,.091],[u,n,h+.102],[u,n-run,.206]],stone,B)
  }
}

function post({drum},x,n,z,top,r){
  drum('base',x,n,z,r*1.43,r*1.4,.105,stone,B,10)
  drum('plain',x,n,z+.105,r*1.34,r*1.06,.078,0xb9b0a0,B,10)
  drum('column',x,n,z+.183,r,r*.947,top-z-.178,0xe19885,B,12)
  drum('cuff',x,n,top-.046,r,r*1.032,.255,0xded1ba,B,12)
}

function opening({band,block},l,r,n,z,top,door,large){
  const x=(l+r)/2,w=r-l
  const panel=(m,a,b,y,h,v,c)=>band(m,[a,n-v,y],[b,n-v,y],h,c,B)
  const H=top-z,head=top-H*.18,sill=door?z+.062:z+H*.27
  panel('plain',l,r,z,H,0,shade)
  if(!door){
    block('base',x,n,z,w,.153,sill-z,0xa6a2a0,B,1.37)
    block('plain',x,n-.06,sill-.065,w+.076,.158,.104,wood,B)
  }
  const leaves=large?4:door?2:3
  for(let i=0;i<leaves;i++){
    const a=l+i*w/leaves,b=a+w/leaves
    const base=door?sill+(head-sill)*.31:sill+.073
    panel('door',a,b,sill,head-sill,.047,0xe1a897)
    panel('lattice',a+.057,b-.057,base,head-base-.073,.079,0xf4e9d9)
    panel('lattice',a+.057,b-.057,head+.048,top-head-.114,.071,0xded5c6)
    panel('plain',a,a+.065,sill,top-sill,.106,red)
    if(door){
      panel('plain',a+.091,b-.091,sill+.102,base-sill-.181,.064,0x732d20)
      panel('plain',a+.056,b-.056,base-.086,.051,.107,red)
    }
    if(large&&!door){
      const u=(a+b)/2
      panel('plain',u-.022,u+.022,base,head-base,.105,wood)
      panel('plain',a,b,(base+head)/2,.049,.106,wood)
    }
  }
  block('plain',x,n-.083,head-.037,w,.104,.078,wood,B)
}

// Both faces of the dividing wings front a courtyard. On the east side
// of Cining palace the narrower southern ranges have only one front.
function range(site,w,d,bays,style,doors){
  const {block,quad}=site
  const hall=style==='hall',ear=style==='ear',wing=style==='wing',double=style==='shared'
  const e=hall?4.74:ear?3.61:wing||double?4.04:3.84
  const z=hall?.735:ear?.395:.475,top=e-(hall?1.077:.903)
  const span=w-.65,depth=d/2-(hall?.91:.654)
  const recess=hall?1.18:ear?.086:wing||double?.71:.28
  const front=-depth+recess,back=double?-front:depth-.036
  const platform=d/2-(hall?.29:.23)
  block('base',0,0,.08,w-.12,2*platform-.105,z-.21,0xaca699,B,1.85)
  block('path',0,0,z-.13,w-.04,2*platform,.13,0xe7dfd2,B,1.074)
  block('plaster',0,(front+back)/2,z,w-.44,back-front,e-z-.155,0xd1a090,W)
  block('plain',0,0,top,w-.25,2*depth,.59,shade,B)
  for(const k of signs){
    const x=k*(w/2-.189)
    block('plain',x,0,z,.311,2*depth+.164,e-z-.106,0x868077,W)
    block('base',x,0,z,.377,2*depth+.224,.482,0xb0ada5,W,2)
    if(hall)for(let h=z+.64;h<e-.25;h+=.162){
      const a=x+k*.157
      quad('plain',[[a,-depth,h],[a,depth,h],[a,depth,h+.009],[a,-depth,h+.009]],0x5e6059,W)
    }
  }
  const pitch=span/(bays+(hall?.148:0)),middle=Math.floor(bays/2)
  for(const angle of double?[0,pi]:[0]){
    const side=angle?frame(site,0,0,angle):site
    let l=-span/2
    for(let i=0;i<=bays;i++){
      const width=pitch*(hall&&i===middle?1.148:1),r=l+width
      const radius=hall?.16:.115
      post(side,l,-depth,z,top,radius)
      if(i===bays)break
      const door=doors.includes(i)
      opening(side,l+.086,r-.086,front-.018,z,top,door,hall)
      if(door)flight(side,(l+r)/2,-platform,width*(hall?.84:.686),z)
      side.block('tieLower',(l+r)/2,-depth,top,width,.294,.242,0xd1b99f,B)
      side.block('tie',(l+r)/2,-depth,top+.242,width,.346,e-top-.471,0xe2cdb1,B)
      if(hall)for(const k of signs){
        const a=k<0?l+.15:r-.15,b=-depth-.125
        const p=(u,v)=>[a-k*u*width*.18,b,top-v*.233]
        side.quad('spandrel',[p(0,1),p(.5,.63),p(1,0),p(0,0)],0xe3caaa,B)
        side.block('tie',a,-depth+.61,top+.09,.172,1.54,.34,0xdfc9ac,B)
      }
      l=r
    }
  }
  if(!double){
    block('base',0,back,z,span+.089,.185,.576,0xa39e93,W,2.55)
    block('plain',0,back,top+.286,w-.35,.335,.21,wood,B)
  }
  roof(site,w,d,e,hall?2.15:Math.min(1.82,d*.21),hall,hall?.246:0)
}

function gate(site,w,d){
  const {block}=site
  const clear=Math.min(w*.245,1.036),h=2.67
  block('path',0,0,.107,w-.14,d-.13,.119,stone,B,.82)
  for(const k of signs){
    const width=w/2-clear
    block('plaster',k*(clear+width/2),0,.103,width,d-.83,h-.103,0xdcb1a0,W)
    block('base',k*(clear+width/2),0,.1,width,d-.72,.452,stone,W,1.39)
    block('column',k*clear,0,.226,.172,d-.78,h-.226,0xe3997e,B)
    block('door',k*(clear-.131),.197,.231,.117,clear-.026,h-.253,0xe9b99d,B)
    block('plain',k*(clear-.127),.177+clear/2,.237,.159,.084,h-.26,wood,B)
  }
  block('tie',0,0,h,w-.146,d-.669,.367,0xdbc7aa,B,2.48)
  block('plain',0,0,h+.367,w-.098,d-.487,.147,shade,B)
  roof(site,w,d,3.209,d*.197)
}

function wall(shop,a,b){
  const dx=b[0]-a[0],dn=b[1]-a[1],w=Math.hypot(dx,dn)
  if(w<.3)return
  const g=frame(shop,(a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(dn,dx))
  g.block('base',0,0,.078,w,.521,.428,0xb5afa4,W,1.87)
  g.block('plaster',0,0,.506,w,.397,2.23,0xdaa398,W)
  g.block('plain',0,0,2.736,w,.542,.118,0x70675c,W)
  for(const k of signs)g.quad('plain',[[-w/2,k*.383,2.848],[w/2,k*.383,2.848],
    [w/2,0,3.05],[-w/2,0,3.05]],grey,R)
}

export function buildWestCourts(shop,ways){
  if(!ways.has(40605553)&&!ways.has(40605420))return []
  const ids=[]
  function draw(id,turn,fn){
    const way=ways.get(id)
    if(!way)return
    const [x,n,angle,w,d]=plan(way,turn)
    fn(frame(shop,x,n,angle),w,d)
    ids.push(id)
  }
  function room(id,turn,bays,style,doors=[Math.floor(bays/2)]){
    draw(id,turn,(g,w,d)=>range(g,w,d,bays,style,doors))
  }
  // The three parallel north courts and the northernmost of the western
  // residences all open onto one lane along the back wall of Dafotang.
  for(const [id,entry] of [[40605555,42509064],[40605553,42509075],
    [40605554,42509074],[40605556,42509078]]){
    room(id,0,3,'hall')
    draw(entry,0,gate)
    const house=ways.get(id),door=ways.get(entry)
    if(!house||!door)continue
    const a=door.n+1.36,b=house.n-house.d/2-.31
    const path=frame(shop,(house.x+door.x)/2,(a+b)/2,Math.atan2(door.x-house.x,b-a))
    path.block('path',0,0,.118,2.19,Math.hypot(b-a,door.x-house.x),0,0xeee9e0,'road',1.097)
  }
  const north=frame(shop,-208,663.87,-.011)
  north.block('court',0,0,.103,102.5,40.26,0,0xded4c9,'ground',.482)
  north.block('path',0,-21.4,.117,102.5,2.41,0,0xcfc7b9,'road',.88)
  for(const [id,end] of [[40605544,40605545],[40605547,40605548],
    [40605549,40605550],[40605551,40605552]]){
    room(id,pi/2,3,id===40605544?'wing':'shared')
    room(end,pi/2,1,'ear',[])
  }
  // OSM repeats the 中宫殿 name on this 71 m rear strip. Its long grey
  // ridge and two short returns are distinct from the middle hall.
  room(1008750883,0,19,'range',[2,6,10,14,17])
  for(const id of [1008750884,1008750885])room(id,pi/2,3,'ear')
  room(40605559,0,5,'range')
  for(const id of [42509079,42509080])draw(id,pi/2,gate)
  // The first two independent residences have short ear rooms on the
  // same back line as the halls. The south row has flanking returns.
  for(const [id,west,east,opposite] of [[40605420,40605422,40605421,40605417],
    [40605425,40605423,40605424,40605419]]){
    room(id,0,3,'hall')
    room(west,0,1,'ear',[])
    room(east,0,1,'ear',[])
    room(opposite,pi,5,'range',[1,3])
    const hall=ways.get(id)
    if(hall){
      const g=frame(shop,hall.x,hall.n,-.024)
      g.block('court',0,-7.8,.105,20.27,27.24,0,0xdbd1c6,'ground',.5)
      g.block('path',0,-9.17,.12,2.144,10.22,0,0xe5dfd7,'road',1.072)
    }
  }
  room(40605416,-pi/2,2,'ear',[0])
  room(40605418,pi/2,2,'ear',[1])
  // OSM barrier lines leave exact gaps for the four south-facing doors
  // and the pair of east-facing entrances, including Cixiang Gate.
  for(const id of [42509069,42509073,42509076,42509077,42509081,42509082,42509083,42509084]){
    const p=ways.get(id)?.p
    if(!p)continue
    for(let i=1;i<p.length;i++)wall(shop,p[i-1],p[i])
  }
  wall(shop,[-259.43,645.03],[-259.84,685.68])
  wall(shop,[-259.84,685.68],[-155.91,684.63])
  wall(shop,[-155.91,684.63],[-156.28,642.74])
  wall(shop,[-156.32,637.91],[-156.85,574.44])
  return ids
}
