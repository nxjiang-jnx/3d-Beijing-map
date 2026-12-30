import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 乾清宫西庑. Museum nomenclature 凤彩门 supersedes the 凤采门 map label.
// https://www.dpm.org.cn/explore/building/236472.html
// https://img.dpm.org.cn/Uploads/Picture/2020/04/17/s5e997affc5961.jpg
// https://commons.wikimedia.org/wiki/File:Zijincheng_(Forbidden_City),_Beijing_(149182969).jpg
// https://zh.wikipedia.org/wiki/乾清宫 and https://zh.wikipedia.org/wiki/懋勤殿
// © OpenStreetMap contributors, ODbL. Parts 639070142/143/163 and
// 639070141/137/144/159 give the platform, walls and roof. Footways
// 639070772 and 43534232 cross the open passages. Both 2025 Beijing-3
// seasons show a continuous ridge from 月华门 to 隆福门. Bay proportions,
// door leaves, plaque strokes, bracket sets and hidden walls are estimates.

const B='building',R='roof',W='wall'
const red=0x902b21,wood=0x54251b,teal=0x26584d,gold=0xe3af55
const stone=0xded6c7,grey=0xc1b8aa,white=0xf4ecdc

// A single tiled gable across the rooms and the gate. The smaller
// transverse gate at 近光右门 has its own, shallower cap.
function gable({grid,quad,band,face,block},l,r,small=false){
  const w=r-l,half=small?1.451:5.23,rows=small?4:8
  const runs=Math.round(w/.312),pitch=w/runs,rise=small?.724:3.573
  for(const k of signs){
    const p=(x,t,z=0)=>[x,k*half*(1-t),6+rise*t*(.678+.322*t)+z]
    const row=t=>Array.from({length:2*runs+1},(_,i)=>{
      const a=l+i*pitch/2
      return [p(a,t,i%2?.063:0),i/16,t*half/1.61]
    })
    grid('glaze',Array.from({length:rows+1},(_,i)=>row(i/rows)),0xf7dfbd,R)
    const back=small?.47:.24
    quad('rafter',[p(l,0,-.169),p(r,0,-.169),p(r,back,-.265),p(l,back,-.265)],0xd4ab8f,R,runs)
    band('rafterEnd',p(l,0,-.171),p(r,0,-.171),.179,0xf4d1ad,R,runs)
    for(let i=0;i<runs;i++){
      const x=l+(i+.5)*pitch,centre=[x,k*(half+.039),5.971]
      const disk=t=>[x+.092*Math.cos(t),centre[1],centre[2]+.092*Math.sin(t)]
      const uv=t=>[.5+.496*Math.cos(t),.5+.496*Math.sin(t)]
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3,b=(j+1)*Math.PI/3
        face('endTile',[centre,disk(a),disk(b)],0xe6c8aa,R,[[.5,.5],uv(a),uv(b)])
      }
    }
    for(const s of signs){
      const x=s<0?l:r
      for(let i=0;i<rows;i++){
        const a=i/rows,b=(i+1)/rows
        quad('base',[[x,k*half*(1-a),5.827],[x,k*half*(1-b),5.827],p(x,b),p(x,a)],0x928678,R)
        band('plain',p(x,a,-.051),p(x,b,-.051),.178,0xb67734,R)
        quad('plain',[p(x,a,.127),p(x,b,.127),p(x-s*.159,b,.127),p(x-s*.159,a,.127)],0xe6ae56,R)
      }
    }
  }
  const x=(l+r)/2,top=small?7:10
  block('ridge',x,0,6+rise-.13,w,small?.262:.375,top-6-rise+.054,0xf1d7ac,R,2.32)
  block('plain',x,0,top-.076,w+.025,small?.31:.424,.076,0xe0a44d,R)
}

function flight({block,quad},x,k,w,run){
  const steps=6,depth=run/steps
  for(let i=0;i<steps;i++){
    const z=1-.88*i/steps
    block('base',x,k*(5.23+depth*(i+.5)),.102,w,depth,z-.102,stone,B,1.32)
    block('slab',x,k*(5.2+depth*(i+1)),z-.044,w,.073,.045,white,B,1.04)
  }
  const edge=(u,t)=>[u,k*(5.23+run*t),1.103-.861*t]
  for(const s of signs){
    const a=x+s*w/2,b=a+s*.249
    quad('slab',[edge(a,0),edge(b,0),edge(b,1),edge(a,1)],white,B,1,3)
    for(const u of [a,b])quad('base',[[u,k*5.23,.103],[u,k*(5.23+run),.103],edge(u,1),edge(u,0)],grey,B)
    quad('base',[[a,k*(5.23+run),.103],[b,k*(5.23+run),.103],edge(b,1),edge(a,1)],stone,B)
  }
}

function post({drum},u,v,floor=1){
  drum('base',u,v,floor,.267,.242,.148,stone,B,12)
  drum('plain',u,v,floor+.148,.239,.189,.097,grey,B,12)
  drum('column',u,v,floor+.245,.179,.166,4.444-floor,0xe0a391,B,14)
  drum('cuff',u,v,4.527,.17,.18,.284,0xf6e7cb,B,14)
}

function brackets({block,quad},l,r,k){
  const count=Math.max(2,Math.round((r-l)/1.28))
  for(let j=0;j<count;j++){
    const a=l+(j+.5)*(r-l)/count
    block('plain',a,k*4.242,5.404,.258,.552,.156,teal,B)
    block('cuff',a,k*4.375,5.56,.368,.698,.178,0xebd7bb,B)
  }
  for(const s of signs){
    const u=s<0?l:r,span=Math.min(.82,(r-l)*.29)
    const q=(t,z)=>[u-s*span*t,k*4.18,z]
    quad('spandrel',[q(0,4.31),q(.46,4.472),q(1,4.618),q(0,4.618)],0xe1c394,B)
  }
}

function screen({block,band},l,r,door){
  const x=(l+r)/2,w=r-l,panels=door?6:4
  const panel=(m,a,b,z,h,d,c)=>band(m,[a,-2.94-d,z],[b,-2.94-d,z],h,c,B)
  if(!door){
    block('base',x,-2.96,1,w,.226,1.036,0xa09b92,B,1.57)
    block('plain',x,-3.005,1.977,w,.255,.149,red,B)
  }else block('plain',x,-3.023,1,w,.251,.116,wood,B)
  const bottom=door?1.116:2.126
  panel('plain',l,r,bottom,4.611-bottom,.012,wood)
  for(let i=0;i<panels;i++){
    const a=l+w*i/panels,b=l+w*(i+1)/panels
    panel('door',a,b,bottom,4.053-bottom,.041,0xe6ba9c)
    panel('lattice',a+.071,b-.071,2.206,1.741,.068,0xfff0d8)
    panel('lattice',a+.061,b-.061,4.151,.391,.061,0xe7d6b9)
    panel('plain',a-.036,a+.035,bottom,4.617-bottom,.084,red)
    if(door){
      panel('plain',a+.071,b-.071,1.259,.632,.073,red)
      for(const z of [1.23,1.91,2.122,3.993])panel('plain',a+.053,b-.053,z,.025,.086,gold)
      for(const u of [a+.073,b-.094])panel('plain',u,u+.021,1.246,.681,.085,gold)
      if(i===2||i===3)block('plain',i===2?b-.085:a+.085,-3.067,1.903,.072,.117,.187,0xb38b46,B)
    }
  }
  block('plain',x,-2.987,4.057,w,.209,.088,red,B)
  for(const s of signs)block('column',x+s*w/2,-2.963,1,.205,.266,3.63,0xd8a08b,B)
}

// Hand-drawn relief on the two outward-facing plaques, in reading order.
// The palace name is on the courtyard side, the gate name faces the alley.
const strokes={
  懋:['12 32','21 26','13 21 34','31 61 42','41 53','32 62 55','52 56 46','42 35','72 92','81 86','83 64','83 95','17 08','37 39 79 78','56 67','87 98'],
  勤:['01 51','10 13 43 40','03 53 55 05 03','26 28','23 26','06 56','17 47','09 58','63 93 89 79','70 74 69'],
  殿:['09 15 11 51 53 13','24 27','44 47','15 55','17 57','27 19','47 59','64 71 81 83 93','65 95 87 69','65 77 99'],
  鳳:['09 15 11 81 88 99 98','32 62','43 32','23 63 65 25 23','24 64','25 26 76','26 27 77 79 69','28 19','38 39','48 49','58 59'],
  彩:['01 50','02 13','22 33','52 43','05 55','34 39','35 08','36 58','91 63','94 66','97 69'],
  門:['09 01 41 44 04','02 42','61 64 94','62 92','61 91 99 79']
}
function plaque({block,quad},u,k,name){
  const rect=(v,z,w,h,c)=>block('plain',u,k*v,z,w,.073,h,c,B)
  rect(4.56,4.039,.757,1.582,red)
  rect(4.611,4.113,.65,1.434,gold)
  rect(4.64,4.139,.608,1.382,0x153462)
  for(let i=0;i<3;i++){
    const path=strokes[name[i]]
    for(const line of path){
      let prev
      for(const token of line.split(' ')){
        const x=u-k*(token[0]-4.5)*.039,z=5.465-i*.453-token[1]*.039
        if(prev){
          const [a,b]=prev,angle=Math.atan2(z-b,x-a)
          const p=(j,h,s)=>[j-.012*s*Math.sin(angle),k*4.688,h+.012*s*Math.cos(angle)]
          quad('plain',[p(a,b,1),p(a,b,-1),p(x,z,-1),p(x,z,1)],0xffcf66,B)
        }
        prev=[x,z]
      }
    }
  }
}

// Model folded leaves against the jambs so both through-routes stay open.
function passage({block,band},u,v,width,z,depth){
  const height=4.625-z
  block('plain',u,v,4.461,width+.288,.447,.164,red,B)
  for(const k of signs){
    const x=u+k*(width/2-.117),inner=x-k*.092
    block('base',x,v,z,.453,.774,.36,stone,B)
    block('column',x,v,z+.36,.241,.298,height-.36,0xd59a81,B)
    block('door',x,v-depth/2,z+.093,.161,depth,height-.262,0xdfab94,B)
    for(let j=0;j<7;j++){
      const y=v-depth*(j+.5)/7
      for(let i=0;i<7;i++){
        const h=z+.271+i*(height-.665)/6
        band('plain',[inner,y-.039,h],[inner,y+.039,h],.079,0xd39f49,B)
      }
    }
    for(const h of [.45,height-.527])block('plain',inner,v-depth/2,z+h,.037,depth,.064,0x995330,B)
  }
}

function westWing(g,l,r){
  const {block}=g,pitch=(r-l-.378)/9
  block('plaster',(l+r)/2,.573,1,r-l,7.026,3.656,0xe4b5a5,W)
  block('base',(l+r)/2,4.067,1,r-l,.141,.883,0xa79e92,B,1.74)
  for(let i=0;i<=9;i++){
    const a=l+.189+i*pitch,b=a+pitch
    post(g,a,-4.06)
    if(i===9)break
    const door=i%3===1
    screen(g,a+.047,b-.047,door)
    brackets(g,a,b,-1)
    if(door)flight(g,(a+b)/2,-1,i===4?4.132:3.525,i===4?2.32:2.127)
  }
  plaque(g,(l+r)/2,-1,'懋勤殿')
}

function fengcai(g,l,r){
  // The tunnel axis is 42 cm north of the centre of the roof bay.
  const {block}=g,u=(l+r)/2+.421,w=3.634
  for(const k of signs){
    const a=k<0?l:u+w/2,b=k<0?u-w/2:r
    block('plaster',(a+b)/2,0,1,b-a,8.172,3.64,0xe0ad9b,W)
    for(const side of signs){
      block('base',(a+b)/2,side*4.063,1,b-a,.148,.876,0xb2a89a,B,1.67)
      post(g,u+k*w/2,side*4.067)
      brackets(g,a,b,side)
    }
    brackets(g,u-w/2,u+w/2,k)
    block('tie',u+k*(w/2-.054),0,4.419,.243,8.135,.237,0xf9ddbe,B)
  }
  block('plain',u,0,4.61,w,8.16,.075,wood,B)
  passage(g,u,2.82,w,1,1.617)
  flight(g,u,1,3.149,4.286)
  flight(g,u,-1,2.781,1.463)
  plaque(g,u,1,'鳳彩門')
}

function northWall(g,l,r){
  const {block}=g,pitch=(r-l-.35)/5
  block('plaster',(l+r)/2,0,1,r-l,8.172,3.645,0xe0ad9b,W)
  for(const k of signs)block('base',(l+r)/2,k*4.065,1,r-l,.145,.878,0xb2a89a,B,1.67)
  for(let i=0;i<=5;i++){
    const x=l+.175+i*pitch
    post(g,x,-4.08)
    if(i<5)brackets(g,x,x+pitch,-1)
  }
}

function range(g,l,r){
  const {block,quad}=g,w=r-l,x=(l+r)/2
  block('base',x,0,.087,w,10.213,.659,0xb5afa3,B,2.64)
  block('panel',x,0,.746,w,10.321,.111,grey,B,1.62)
  block('slab',x,0,.857,w,10.46,.143,white,B,1.231)
  block('plain',x,0,4.625,w,8.168,1.244,wood,B)
  quad('plain',[[l,-4.084,4.625],[r,-4.084,4.625],[r,4.084,4.625],[l,4.084,4.625]],wood,B)
  for(const k of signs){
    block('tieLower',x,k*4.068,4.625,w,.348,.397,0xf7dfc4,B,5.41)
    block('tie',x,k*4.159,5.022,w,.427,.382,0xfce7cc,B,5.41)
    block('plain',x,k*4.216,5.396,w,.503,.061,teal,B)
    block('dougong',x,k*4.163,5.457,w,.394,.292,0xe6d1b5,B,1.23)
    block('tieLower',x,k*4.524,5.739,w,.47,.107,0xeeceb1,B,2.66)
    const end=k<0?l+.091:r-.091
    block('base',end,0,1,.182,8.309,4.835,0xa69887,W,2.41)
  }
  gable(g,l,r)
}

function jinguang(g){
  const {block,quad}=g,u=.196,w=3.416
  for(const k of signs){
    const a=k<0?-4.36:u+w/2,b=k<0?u-w/2:4.36
    block('base',(a+b)/2,0,.093,b-a,1.965,.721,grey,W,1.66)
    block('plaster',(a+b)/2,0,.814,b-a,1.796,3.811,0xd8a795,W)
    for(const s of signs)post(g,u+k*w/2,s*.877,.129)
    block('tieLower',0,k*.933,4.625,8.72,.317,.449,0xe4bb98,B,3.74)
    block('tie',0,k*1.069,5.074,8.72,.353,.442,0xecd1b7,B,3.74)
    block('dougong',0,k*1.127,5.516,8.72,.41,.331,0xeac8af,B,1.18)
  }
  block('plain',0,0,4.625,8.72,1.865,1.206,wood,B)
  quad('plain',[[-4.36,-.933,4.625],[4.36,-.933,4.625],[4.36,.933,4.625],[-4.36,.933,4.625]],wood,B)
  block('path',u,0,.132,w,2.889,0,stone,'road',1.021)
  passage(g,u,.816,w,.132,1.56)
  gable(g,-4.36,4.36,true)
}

// Join only the contiguous sections present in this map extract. Anchor
// 凤彩门 to its platform, excluding its projecting west stair from the centre.
export function buildMaoqin(shop,ways){
  const ids=[],parts=[
    [639070133,-24.92,24.92,westWing],
    [639070135,24.92,33.375,fengcai],
    [639070134,33.375,59.347,northWall]
  ]
  const angle=Math.PI/2-.01466
  let g,start
  for(let i=0;i<parts.length;i++){
    const [id,l,r,build]=parts[i],q=ways.get(id)
    if(!q)continue
    if(!g){
      const gate=id===639070135,base=gate?ways.get(639070141):q
      const x=base?.x??q.x+2.124,n=base?.n??q.n
      g=frame(shop,x-(l+r)*Math.cos(angle)/2,n-(l+r)*Math.sin(angle)/2,angle)
      start=l
    }
    build(g,l,r)
    ids.push(id)
    // The gate roofs overhang short connecting walls at both ends.
    // Their mapped parts close the gap between the two column lines.
    if(i===0||i===2){
      const joint=ways.get(i===0?639070155:639070157)
      if(joint){
        const join=frame(shop,joint.x,joint.n,angle)
        join.block('base',0,0,.092,1.587,8.206,1.747,grey,W,1.74)
        join.block('plaster',0,0,1.839,1.582,8.123,4.161,0xe0ad9b,W)
      }
    }
    if(!ways.has(parts[i+1]?.[0])){
      range(g,start,r)
      g=null
    }
  }
  const q=ways.get(42509107)
  if(q){
    jinguang(frame(shop,q.x,q.n,-.006))
    ids.push(42509107)
  }
  return ids
}
