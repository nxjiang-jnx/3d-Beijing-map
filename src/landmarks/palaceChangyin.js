import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {signs} from './palaceSurface.js'

// 宁寿宫后区东路. Palace Museum descriptions, orientation, bay counts,
// individual stages, plaques, eaves colours and current side corridors.
// https://www.dpm.org.cn/explore/building/236437.html
// https://www.dpm.org.cn/explore/building/236461.html
// https://img.dpm.org.cn/Uploads/Picture/dc/2604[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/1492[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/1493.jpg
// https://img.dpm.org.cn/Uploads/Picture/dc/1565.jpg
// http://www.xinhuanet.com/politics/2017-09/12/1121646530_15051743217241n.jpg
// http://www.people.com.cn/mediafile/pic/20190505/10/12826114137533416570.jpg
// © OpenStreetMap contributors, ODbL. The theatre platform follows the
// 210 m² museum measurement. Total height is 20.71 m. Intermediate heights,
// screen patterns, proportions and backstage openings are estimates.
const B='building',R='roof',W='wall'
const stone=0xddd7c8,grey=0xb1aba1,red=0xa12c20,dark=0x5c251e,gold=0xd7ae61
const jade=0x346f5e,teal=0x285651,pale=0xead8b9,blue=0x304969,green=0x28594e
const pi=Math.PI,yaw=-.00494
const {sin,cos,ceil}=Math

// Rolled eaves without the straight principal ridge of a conventional hip.
// On the upper stage the tile field is green and the borders yellow. The
// opposite colour sequence is used on the spectator building.
export function rolledRoof(g,w,d,h,rise,invert=false){
  const {grid,quad,band}=g
  const a=w/2,b=d/2,cut=Math.min(b*.581,w*.223),r=Math.min(.81,d*.061)
  const edge=invert?0xd79538:jade
  const half=t=>a-cut*Math.min(1,t*2)
  function profile(t){
    if(t<.894)return rise*(.684*t+.316*t*t)
    const q=(t-.894)/.106
    return rise*(.684*.894+.316*.894**2+(1-.684*.894-.316*.894**2)*Math.sin(q*pi/2))
  }
  const y=(t,u)=>h+profile(t)+r*(Math.max(0,1-2*t))**3*Math.abs(u)**7
  const count=ceil(w/.223)
  for(const s of signs){
    const at=(u,t,dy=0)=>[u*half(t),s*b*(1-t),y(t,u)+dy]
    const steps=[0,.081,.184,.311,.43,.5,.632,.763,.866,.913,.958,1]
    grid(invert?'liuli':'glaze',steps.map(t=>Array.from({length:count*2+1},(_,j)=>
      [at(j/count-1,t,j%2?.059:0),j/20,t*b*.81])),invert?0x387962:0xf2e1c3,R)
    for(let j=0;j<count;j++){
      const u=2*j/count-1,v=u+2/count
      quad('rafterEnd',[at(u,0,-.212),at(v,0,-.212),at(v,0,.016),at(u,0,.016)],pale,R)
      quad('rafter',[at(u,.234,-.377),at(v,.234,-.377),at(v,0,-.21),at(u,0,-.21)],0xba9c72,R)
      for(const [l,m,t] of [[u,(u+v)/2,0],[(u+v)/2,v,1]]){
        const p=(u,k,c)=>at(u,k,.026+c*.063)
        quad('liuli',[p(l,0,t),p(m,0,1-t),p(m,.085,1-t),p(l,.085,t)],edge,R)
      }
    }
    const end=(u,t,z=0)=>[s*half(t),b*u*(1-t),y(t,u)+z]
    const nt=ceil(d/.229)
    grid(invert?'liuli':'glaze',steps.slice(0,6).map(t=>Array.from({length:nt*2+1},(_,j)=>
      [end(j/nt-1,t,j%2?.059:0),j/20,t*b*.81])),invert?0x35735b:0xf4dbb5,R)
    for(let j=0;j<nt;j++){
      const u=j*2/nt-1,v=u+2/nt
      band('rafterEnd',end(u,0,-.192),end(v,0,-.192),.196,pale,R)
      quad('liuli',[end(u,0,.067),end(v,0,.067),end(v,.088,.067),end(u,.088,.067)],edge,R)
    }
    for(const k of signs){
      for(let j=5;j<steps.length-1;j++){
        const point=t=>at(k,t),foot=t=>[k*half(t),s*b*(1-t),y(.5,0)-.059]
        quad('plain',[point(steps[j]),point(steps[j+1]),foot(steps[j+1]),foot(steps[j])],red,W)
      }
      grid('liuli',steps.map(t=>[-1,0,1].map(l=>{
        const [x,n,z]=at(k,t,.095)
        return [[x+l*.159,n,z+(l?0:.172)],l,t]
      })),edge,R)
      for(let j=0;j<3;j++){
        const {profile:q,ratio}=g.profiles.figures[11-j]
        const small=q.filter((_,l)=>l%3===0).map(row=>row.filter((_,l)=>l%3===0))
        g.figure('guardians',small,(u,v,f)=>{
          const t=.063+j*.057+(.5-u)*.045*ratio
          const p=at(k,t,.233+v*.383)
          return [p[0]+f*.086,p[1],p[2]]
        },(11-j)/12,1/12)
      }
    }
  }
}

const cache=new Map()
// Extruded nameboards with a compact scan-line fill from installed CJK
// typefaces. Only letterforms are sampled, without external art assets.
export function glyph(g,x,n,z,w,h,label,col=gold){
  if(typeof document==='undefined')return
  if(!cache.has(label)){
    const c=document.createElement('canvas')
    c.width=36*label.length;c.height=36
    const a=c.getContext('2d',{willReadFrequently:true})
    a.font='bold 32px KaiTi,"Noto Serif CJK SC","Noto Sans CJK SC",serif'
    a.textAlign='center';a.textBaseline='middle'
    for(const [i,ch] of [...label].entries())a.fillText(ch,18+i*36,17)
    const pixels=a.getImageData(0,0,c.width,c.height).data,runs=[]
    for(let j=0;j<36;j++){
      let first=-1
      for(let i=0;i<=c.width;i++){
        const active=i<c.width&&pixels[4*(j*c.width+i)+3]>93
        if(active&&first<0)first=i
        if(!active&&first>=0){
          runs.push([first/c.width-.5,i/c.width-.5,j/36])
          first=-1
        }
      }
    }
    cache.set(label,runs)
  }
  for(const [l,r,v] of cache.get(label)){
    const a=[x+l*w,n,z+h*(.4722-v)],b=[x+r*w,n,a[2]]
    g.band('plain',a,b,h*.0281,col,B)
  }
}

function plaque(g,n,z,w,title){
  const h=.328*w
  g.block('plain',0,n,z,w,.14,h,0x282524,B)
  for(const s of signs){
    g.block('plain',s*(w/2-.021),n-.114,z+.013,.045,.143,h-.032,bronze,B)
    g.block('plain',0,n-.114,s>0?z+h-.038:z,w+.044,.137,.037,bronze,B)
  }
  glyph(g,0,n-.082,z+h/2,w-.427,h-.163,[...title].reverse().join(''))
}
const bronze=0xac8648

function post(g,x,n,z,H,c){
  g.drum('base',x,n,z,.294,.281,.132,grey,B,10)
  g.drum('plain',x,n,z+.132,.228,.212,H-.132,c,B,14)
  g.drum('cuff',x,n,z+H-.41,.241,.249,.421,pale,B,12)
}
function galleryRail(g,n,w,z){
  const count=ceil(w/1.55)
  for(const y of [.081,.591])g.block('plain',0,n,z+y,w,.131,.097,red,B)
  for(let i=0;i<=count;i++){
    const x=w*(i/count-.5)
    g.block('plain',x,n,z,.105,.137,.702,red,B)
    g.drum('plain',x,n,z+.699,.084,.044,.127,gold,B,6)
    if(i===count)continue
    for(let j=0;j<2;j++){
      const m=x+w*(j+.5)/(2*count)
      for(const k of signs){
        const a=[m-.27,n-.031,z+.336-.193*k],b=[m+.27,n-.031,z+.336+.193*k]
        g.band('plain',a,b,.052,red,B)
      }
    }
  }
}

function mask(g,x,n,z){
  // Blue guardian face in the carved scrollwork over the centre posts.
  g.block('bronze',x,n,z-.293,1.149,.067,.603,0xc29165,B)
  const boss=(u,v,r,c,d)=>g.grid('plain',Array.from({length:5},(_,j)=>Array.from({length:13},(_,i)=>{
    const t=i*pi/6,a=j*pi/8
    return [[x+u+r*sin(t)*cos(a),n-d-r*.56*sin(a),z+v+r*.753*cos(t)*cos(a)],i/12,j/4]
  })),c,B)
  boss(0,0,.261,0x365d9e,.068)
  for(const k of signs){
    boss(k*.094,.031,.042,pale,.199)
    boss(k*.096,.033,.019,dark,.221)
    boss(k*.044,-.071,.026,gold,.212)
    g.band('plain',[x+k*.052,n-.194,z+.061],[x+k*.182,n-.18,z+.106],.023,gold,B)
  }
}

function stageFace(g,w,n,z,H,level,front){
  const nodes=[-.5,-.185,.185,.5].map(q=>q*w)
  const edge=level?0x42887e:0x306f6b
  for(const [i,x] of nodes.entries()){
    post(g,x,n,z,H-.53,edge)
    if(i===3)break
    const a=nodes[i+1]-x,m=x+a/2
    g.block('tie',m,n,z+H-.938,a,.54,.434,0xc8cdc1,B,a)
    g.block('dougong',m,n-.134,z+H-.522,a,.762,.421,0xa6cfb6,B,a/5)
    g.block('lattice',m,n,z+H-1.247,a-.26,.117,.322,0x827368,B,.43)
    for(const s of signs)for(let j=0;j<7;j++){
      const t=j/7,u=m+s*(a/2-.237-.159*j)
      g.block('plain',u,n-.101,z+H-1.646+.39*Math.sqrt(t),.162,.147,.409-.39*Math.sqrt(t),edge,B)
      g.block('plain',u,n-.181,z+H-1.64+.39*Math.sqrt(t),.162,.034,.026,bronze,B)
    }
    if(!level&&i===1){
      for(const u of [x,x+a]){
        mask(g,u,n-.39,z+H-.721)
        if(front){
          g.block('plain',u,n-.228,z+.779,.352,.082,H-2.129,0x20292a,B)
          for(const k of signs)g.block('plain',u+k*.165,n-.278,z+.831,.013,.025,H-2.235,gold,B)
          const text=u>0?'動靜叶清音知水仁山隨所會':'春秋富佳日鳳歌鸞舞適其機'
          for(const [j,ch] of [...text].entries())glyph(g,u,n-.289,z+H-1.596-j*.294,.251,.263,ch)
        }
      }
    }
  }
  galleryRail(g,n-.104,w,z)
  if(front)plaque(g,n-.444,z+H-1.196,level===2?2.173:2.921,['壺天宣豫','導和怡泰','暢音閣'][level])
}

function shutter(g,x,n,z,w,H,panes,glass,door){
  const bottom=door?z+.087:z+.723
  g.block('plain',x,n,z,w,.182,H,dark,B)
  if(!door)g.block('plain',x,n-.112,z,w,.131,.704,0x826857,B)
  for(let i=0;i<panes;i++){
    const width=(w-.139)/panes,m=x+(i+.5-panes/2)*width
    const top=z+H-.823
    g.block(glass?'plain':'door',m,n-.122,bottom,width-.062,.08,top-bottom,glass?0xb0ae9e:0xb0745f,B)
    if(glass){
      // Recessed panel and the overhanging hinged upper sash.
      const p=(s,t)=>[m+s*(width-.113)/2,n-.169,bottom+t*(top-bottom)]
      g.quad('plain',[p(-1,.019),p(1,.019),p(1,.96),p(-1,.96)],(i+panes)%2?0xabb4b1:0xb3bbb4,B)
      g.quad('plain',[p(-1,.643),p(1,.453),p(1,.96),p(-1,.96)],0x88999a,B)
      g.block('plain',m,n-.185,bottom+.041,width-.053,.083,.084,red,B)
      if(door)g.block('plain',m+width*.338,n-.23,bottom+.794,.043,.051,.475,gold,B)
    }
    g.block('lattice',m,n-.137,top,width-.062,.135,.711,0xaa8476,B)
    g.block('plain',m-width/2,n-.191,bottom,.077,.126,z+H-bottom,red,B)
  }
  for(const y of [bottom,z+H-.866,z+H-.086])g.block('plain',x,n-.227,y,w,.127,.077,red,B)
}

function stage(g){
  const {block}=g
  block('base',0,0,.087,14.955,14.144,.678,grey,B,2.2)
  block('slab',0,0,.765,15.017,14.183,.146,stone,B,1.197)
  const levels=[[.911,5.839,14.317,13.754],[7.369,4.982,12.889,11.573],[12.954,4.172,10.965,9.594]]
  for(const [level,[z,H,w,d]] of levels.entries()){
    if(level){
      block('plain',0,0,z-.692,w+.74,d+.608,.59,0x6d3027,B)
      block('plain',0,0,z-.104,w+.94,d+.726,.104,0xb8a486,B)
    }
    const room=level?d*.238:d/2-.027
    if(level){
      const open=w*.207
      block('plain',0,d*.28,z,w-.46,d*.426,H-.67,dark,B)
      for(const k of signs){
        const x=k*(w*.25+open/2)
        block('plain',x,-d*.067,z,w/2-open,d*.35,H-.709,teal,B)
        shutter(g,x,-room-.113,z,w/2-open-.257,H-.975,4,false,true)
        post(g,k*open,-room-.196,z,H-.541,0x336e68)
      }
      for(let i=0;i<7;i++){
        const t=(i-3)*.221
        shutter(frame(g,sin(t)*open*1.254,(cos(t)-1)*open*1.142-.111,-t),0,0,z,open*.281,H-.947,1,false,true)
      }
    }else{
      // Backstage sightline from the uncolumned lower platform.
      block('plain',0,6.941,z,14.212,.719,5.398,0x412320,B)
      for(const k of signs){
        for(let j=0;j<13;j++){
          const n=2.644+.293*j,y=z+.226*j
          block('plain',k*4.314,n,y,1.819,.315,.233,0x603322,B)
          for(const t of signs)block('plain',k*4.314+t*.839,n,y,.053,.055,.932,dark,B)
        }
        for(const t of signs)g.band('plain',[k*4.314+t*.839,2.598,z+.918],
          [k*4.314+t*.839,6.268,z+3.692],.087,green,B)
      }
      for(let j=-1;j<=1;j++)shutter(g,j*1.918,6.472,z,1.925,3.916,3,false,true)
    }
    stageFace(g,w,-d/2,z,H,level,true)
    for(const k of signs){
      const side=frame(g,0,0,k*pi/2)
      stageFace(side,d,-w/2,z,H,level,false)
      if(level)for(let j=0;j<2;j++)shutter(side,d*(j*.329+.012),-w/2+.113,z,d*.326,H-.962,4,false,true)
    }
    block('rafter',0,0,z+H-.547,w+.14,d+.22,.413,0x9e8d74,R,.926)
    if(!level)for(let j=-6;j<=6;j++){
      block('plain',j,0,z+H-.661,.078,d,.124,teal,B)
      block('plain',0,j,z+H-.661,w,.081,.123,teal,B)
    }
    if(level===2)rolledRoof(g,14.586,13.266,17.126,3.336,true)
    else{
      const [, ,W,D]=levels[level+1]
      const a=w/2+1.148,b=d/2+1.039
      for(let j=0;j<4;j++){
        const side=frame(g,0,0,pi/2*j)
        const u=j%2?b:a,v=j%2?a:b,top=(j%2?D:W)/2,bottom=(j%2?W:D)/2
        const p=(s,t,y)=>[s*(u+(top-u)*t),-v+(v-bottom)*t,z+H+t*.599+.424*s**8*(1-t)**3+y]
        const n=ceil(2*u/.191)
        side.grid('glaze',Array.from({length:5},(_,r)=>Array.from({length:2*n+1},(_,i)=>
          [p(i/n-1,r/4,i%2?.06:0),i/17,r/6])),0xefdbac,R)
        for(let i=0;i<20;i++){
          const a=i*.1-1,b=a+.1
          side.quad('rafterEnd',[p(a,0,-.168),p(b,0,-.168),p(b,0,0),p(a,0,0)],pale,R,4)
          side.quad('rafter',[p(a,1,-.476),p(b,1,-.476),p(b,0,-.168),p(a,0,-.168)],0xad9a7f,R,6)
        }
      }
    }
  }
}

function viewing(g){
  const {block}=g
  block('base',0,0,.111,17.261,8.822,.746,grey,B,2.1)
  block('slab',0,0,.852,17.388,8.99,.139,stone,B,1.228)
  block('plaster',0,.598,.972,15.614,5.973,7.064,0xaeb1ac,W)
  for(const s of signs)block('base',s*7.896,-.024,.969,.32,7.438,7.343,0xcac2a9,W,1.71)
  const line=[-7.812,-4.868,-1.862,1.862,4.868,7.812]
  for(let i=0;i<6;i++)block('slab',0,-4.671-i*.321,.11,5.263,.334,.875-.146*i,stone,B,1.24)
  for(let k=0;k<2;k++){
    const z=k?4.841:.987,H=k?2.984:3.118
    for(const [i,x] of line.entries()){
      post(g,x,-3.622,z,H+.337,red)
      if(i===5)break
      const w=line[i+1]-x,m=x+w/2
      shutter(g,m,-2.434,z,w-.193,H,i===2?(k?6:3):4,!k,i===2)
      block('tie',m,-3.638,z+H,w,.475,.404,pale,B,w)
      if(k)block('dougong',m,-3.653,z+H+.392,w,.614,.321,pale,B,w/4)
      else if(i!==2){
        const p=(s,d)=>[m+s*w*.473,-2.624-d*.572,z+H-.197-d*.733]
        g.quad('lattice',[p(-1,1),p(1,1),p(1,0),p(-1,0)],0x976651,B,4)
      }
    }
    if(k)galleryRail(g,-3.66,15.622,z)
    else block('plain',0,-.163,4.436,16.514,8.122,.408,0x723023,B)
    if(!k)for(const u of [-1,1]){
      block('plain',u*.184,-2.754,1.86,.045,.091,.365,gold,B)
      block('liuli',u*4.838,-4.228,4.417,6.02,.094,.179,jade,B)
    }
  }
  rolledRoof(g,18.081,9.575,8.664,3.429)
}

function backstage(g){
  g.block('base',0,0,.089,25.166,10.17,.711,grey,B,2.151)
  g.block('plaster',0,0,.8,24.683,9.26,10.464,0xd29f93,W)
  for(let i=0;i<3;i++){
    const z=.843+3.383*i
    for(let j=-2;j<=2;j++){
      shutter(g,j*4.83,-4.711,z,4.608,2.943,4,false,j===0&&!i)
      if(!i||Math.abs(j)===2)shutter(frame(g,0,0,pi),j*4.83,-4.701,z,4.656,2.961,4,false,true)
    }
    g.block('tie',0,0,z+2.961,24.899,9.642,.386,pale,B,4.88)
  }
  rolledRoof(g,26.579,11.808,11.419,3.497,true)
}

function flank(g,w,d,number){
  const pitch=w/number
  g.block('base',0,0,.078,w,d-.529,.385,grey,B,1.414)
  g.block('plaster',0,.424,.462,w,d-1.764,3.692,0xaa8671,W)
  for(let j=0;j<=number;j++){
    const u=(j-number/2)*pitch
    post(g,u,-d/2+.516,.46,3.249,red)
    if(j<number)shutter(g,u+pitch/2,-d/2+1.241,.469,pitch-.22,3.039,4,true,j%4===1)
  }
  g.block('tie',0,-d/2+.516,3.519,w,.461,.478,0xdcb98e,B,pitch)
  pitchRoof(g,w+.042,d,4.198,4.318+d*.281,true)
  for(const s of signs)g.block('liuli',0,s*(d/2-.053),4.095,w,.146,.217,jade,R)
}

export function buildChangyin(shop,ways){
  const ids=[]
  for(const [id,fn,theta] of [[40628847,stage,pi],[40628833,backstage,0],[40628834,viewing,0]]){
    const a=ways.get(id)
    if(!a)continue
    fn(frame(shop,a.x,a.n,yaw+theta))
    ids.push(id)
  }
  for(const s of signs){
    const east=s>0,id=east?627819179:627819177
    if(!ways.has(id))continue
    flank(frame(shop,east?352.344:323.346,761.472,yaw-s*pi/2),30.217,east?6.716:6.009,9)
    flank(frame(shop,east?351.204:324.472,780.329,yaw),east?9.048:8.292,7.717,2)
    ids.push(id)
  }
  if(ids.length)shop.block('court',337.659,761.414,.09,26.43,37.712,.046,0xc3bbb1,'ground',.532)
  return ids
}
