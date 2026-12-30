import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// 社稷坛 · 格言亭 and the two gardens inside the north wall.
// Park guide (schematic, not a survey):
// https://www.zhongshan-park.cn/Uploads/Picture/2026/09/24/s6ab4e68e53c91_compress.jpg
// Pavilion dimensions, eight lower stone piers and historical elevation:
// https://www.zhongshan-park.cn/scenic_spot_detail/226.html
// https://www.zhongshan-park.cn/Uploads/Picture/2026/09/30/s6acc4318cb1f0.jpg
// © OpenStreetMap contributors, ODbL. 1339767109 is the whole monument
// surround. The park specifies 6.6 m across the rotunda, 8 m high. Other
// dimensions, finishes, windows and planting are inferred. The historical
// balustrade may differ from its present state. No invented inscriptions.
// Compare Beijing-3 June and December 2025, tile 1_-1_0. Relative to the
// mapped perimeter the roof images fall several metres to the north.
const B='building',R='roof',W='wall',P='road',G='ground',pi=Math.PI
const pale=0xddd8c9,shade=0xb0ac9f,white=0xe8e2d3,wood=0x6d3026
const dark=0x535450,grey=0x747673,red=0x983a28

function along(shop,[x,n],[a,b],fn){
  fn(frame(shop,(x+a)/2,(n+b)/2,Math.atan2(b-n,a-x)),Math.hypot(a-x,b-n))
}

function surround(g){
  const {drum}=g
  drum('plain',0,0,.096,7.32,7.32,.076,shade,B,48)
  drum('plain',0,0,.172,7.31,7.27,.051,pale,B,48)
  // Four openings align with the approaches. The black rails pass through
  // stone spheres and have a single small collar in the middle of each bay.
  for(let k=0;k<4;k++){
    let last
    for(let j=0;j<=4;j++){
      const a=k*pi/2+pi*(.064+.093*j),x=6.533*Math.cos(a),n=6.533*Math.sin(a)
      drum('plain',x,n,.224,.256,.173,.127,shade,B,12)
      const ball=(i,r)=>r*Math.sin(i*pi/7)
      const height=i=>.622-.287*Math.cos(i*pi/7)
      for(let i=0;i<7;i++)
        drum('plain',x,n,height(i),Math.max(.033,ball(i,.287)),Math.max(.018,ball(i+1,.287)),
          height(i+1)-height(i),pale,B,12)
      if(last)along(g,last,[x,n],({block},len)=>{
        block('plain',0,0,.585,len,.065,.068,0x373937,B)
        block('plain',0,0,.549,.119,.121,.137,0x5d605e,B)
      })
      last=[x,n]
    }
  }
}

function geyan(g){
  const {block,drum,band,face}=g
  const white=0xd5d2c8,pale=0xc8c6bc,shade=0x9e9f98
  block('court',.26,-8.119,.103,21.02,32.67,0,0xd4cfc2,P,.616)
  surround(g)
  // Heights from the paving. The broad rim, open lantern and top cap are
  // separate, supported structures. Keep the underside visible through them.
  const y=.223
  const course=(z,h,r,t,col,kind=B)=>drum('plain',0,0,y+z,r,t,h-z,col,kind,64)
  course(0,.146,3.632,3.596,shade)
  course(.146,.276,3.454,3.433,pale)
  course(.276,.32,3.44,3.424,white)
  for(let j=0;j<8;j++){
    const side=frame(g,0,0,(j+.5)*pi/4),r=-2.681
    const lintel=(w,d,z,h,c)=>side.block('plain',0,r,y+z,w,d,h,c,B)
    lintel(.888,.903,.32,.162,shade)
    lintel(.814,.859,.482,.238,pale)
    lintel(.747,.801,.72,.082,white)
    lintel(.701,.723,.802,3.433,0xbab8b0)
    side.block('plain',0,r+.37,y+1.019,.481,.032,2.921,0xc3bfb4,B)
    lintel(.766,.793,4.235,.083,shade)
    lintel(.839,.831,4.318,.162,pale)
    for(let i=-4;i<=4;i++)
      side.block('plain',i*.082,r-.427,y+4.318,.046,.053,.157,white,B)
    lintel(.907,.892,4.48,.103,white)
    side.drum('plain',0,-1.975,y+5.977,.256,.23,1.34,0xc0bfb5,B,14)
    for(const z of [5.967,7.256])side.drum('plain',0,-1.975,y+z,.271,.259,.087,white,B,14)
  }
  course(4.236,4.314,3.051,3.052,shade)
  course(4.314,4.422,3.074,3.12,pale)
  course(4.422,4.504,3.13,3.147,shade)
  course(4.504,4.58,3.175,3.223,white)
  course(4.58,4.703,3.268,3.3,pale)
  course(4.703,5.328,3.104,3.103,0x9c9a91)
  course(5.328,5.425,3.157,3.168,white)
  course(5.425,5.516,3.163,3.131,shade)
  course(5.516,5.763,2.964,2.772,0xb7b6af)
  course(5.763,5.983,2.772,2.269,pale)
  course(5.983,6.054,2.269,2.224,white)
  // Eight recessed panels below the lantern. Approximate each with short
  // chords to maintain the radius on an oblique view.
  for(let i=0;i<64;i++){
    const arc=(k,r,z)=>[r*Math.sin(k*pi/32),-r*Math.cos(k*pi/32),y+z]
    for(const [r,z,h] of [[3.128,4.702,.092],[3.128,5.232,.096],[3.111,4.805,.417]])
      band('plain',arc(i,r,z),arc(i+1,r,z),h,z===4.805?0xb4b2a8:pale,B)
    if(i%8===3||i%8===4)band('plain',arc(i,3.141,4.781),arc(i+1,3.141,4.781),.494,pale,B)
    if(i%2===0)for(const [r,z,h] of [[3.302,4.654,.049],[3.17,5.344,.078],[2.303,7.701,.066]]){
      band('plain',arc(i-.026,r,z),arc(i+.026,r,z),h,shade,B)
    }
    for(const [z,r] of [[4.236,3.051],[7.292,2.421]])
      face('plain',[arc(i,r,z),arc(i+1,r,z),[0,0,y+z]],shade,B)
  }
  course(7.292,7.383,2.421,2.47,shade,R)
  course(7.383,7.699,2.47,2.311,pale,R)
  course(7.699,7.774,2.311,2.298,white,R)
  course(7.774,7.901,2.298,1.937,0xc5c3b9,R)
  course(7.901,8,1.937,.482,pale,R)
}

function tiled({quad,face,block,band},w,d,z,rise){
  const h=t=>z+rise*t*(.657+.343*t)
  for(const k of signs){
    const at=(x,t,a=0)=>[x,k*d*(1-t)/2,h(t)+a]
    const ribs=Math.round(w/.287)
    for(let j=0;j<4;j++){
      const a=j/4,b=(j+1)/4
      quad('plain',[at(-w/2,a),at(w/2,a),at(w/2,b),at(-w/2,b)],0x636561,R)
      for(let i=0;i<ribs;i++){
        const x=w*((i+.5)/ribs-.5)
        quad('plain',[at(x-.042,a,.034),at(x+.042,a,.034),
          at(x+.042,b,.034),at(x-.042,b,.034)],grey,R)
      }
    }
    band('plain',at(-w/2,0,-.173),at(w/2,0,-.173),.173,dark,R)
    const end=(t,s)=>[k*(w/2-.066),s*d*(1-t)/2,h(t)]
    for(const side of signs){
      const p=end(0,side),base=[p[0],0,z-.244]
      face('plain',[base,[p[0],p[1],z-.244],p],grey,W)
      for(let j=0;j<4;j++){
        const a=end(j/4,side),b=end((j+1)/4,side)
        face('plain',[base,a,b],0x85857d,W)
        band('plain',a,b,.135,dark,R)
      }
    }
  }
  block('plain',0,0,h(1)-.025,w+.144,.259,.214,dark,R)
  block('plain',0,0,h(1)+.189,w+.221,.193,.071,grey,R)
}

function room(g,w,d,count,z,rise,yellow=false){
  const {block,band,drum}=g,b=-d/2+.778,a=w/2-.532,pitch=2*a/count
  block('base',0,0,.071,w-.216,d-.383,.336,pale,B,1.533)
  block(yellow?'plaster':'base',0,0,.407,2*a+.159,-2*b,z-.574,yellow?0xd49a86:0xa29f94,W,1.641)
  block('plain',0,0,z-.262,w-.132,d-.227,.131,dark,B)
  block('plain',0,b-.167,z-.682,w-.531,.416,.251,wood,B)
  block('tie',0,b-.199,z-.431,w-.413,.601,.213,0xcab798,B,pitch)
  for(let j=0;j<=count;j++){
    const x=-a+j*pitch
    drum('plain',x,b-.237,.407,.212,.199,.215,pale,B,8)
    drum('column',x,b-.237,.622,.137,.129,z-1.036,0xc38b79,B,10)
    if(j===count)break
    const l=x+.228,r=x+pitch-.228,m=(l+r)/2,door=j===(count-1)/2
    const low=door?.427:1.131
    band('plain',[l,b-.036,low],[r,b-.036,low],z-.686-low,wood,B)
    if(door){
      band('door',[l+.094,b-.048,low],[r-.094,b-.048,low],.839,0xd69479,B)
      for(let i=0;i<2;i++)
        block('plain',m,b-1.26-i*.306,.083,r-l+.402,.338,.188-.084*i,pale,B)
    }else block('plain',m,b-.092,low-.089,r-l+.231,.261,.111,shade,B)
    for(const k of signs){
      const u=m+k*(r-l)/4,dx=.218*(r-l)
      band('lattice',[u-dx,b-.054,1.313],[u+dx,b-.054,1.313],z-2.104,0xd0bca5,B)
    }
    block('plain',m,b-.094,1.246,r-l,.144,.076,red,B)
    block('plain',m,b-.098,low,.079,.147,z-.674-low,red,B)
  }
  if(yellow)palaceRoof(g,0,0,w,d,z,rise,w-d*.568,0,0,false,true)
  else tiled(g,w,d,z,rise)
}

function strip(g,a,b,d,z,col,mat='path'){
  along(g,a,b,({block},w)=>block(mat,0,0,z,w,d,0,col,P,1.216))
}

// The park's lawn material follows world coordinates. Raise it to the
// inside of the kerbs where an older path cuts through the surveyed beds.
function pave({quad,block},x,n,w,d,z,beds,pitch=.654){
  const left=x-w/2,right=x+w/2,bottom=n-d/2,top=n+d/2
  const holes=beds.map(([a,b,u,v])=>{
    block('grass',a,b,z+.048,u-.248,v-.248,0,0xffffff,'green')
    for(const k of signs){
      block('plain',a+k*(u/2-.065),b,.028,.131,v,z+.063,0xb4b1a4,G)
      block('plain',a,b+k*(v/2-.065),.028,u-.264,.131,z+.063,0xb4b1a4,G)
    }
    return [a-u/2,b-v/2,a+u/2,b+v/2]
  })
  const sort=v=>v.sort((a,b)=>a-b)
  const xs=sort([left,right,...holes.flatMap(([l,,r])=>[l,r]).filter(a=>a>left&&a<right)])
  for(let i=1;i<xs.length;i++){
    const l=xs[i-1],r=xs[i]
    if(r-l<.001)continue
    const gaps=holes.filter(([a,,b])=>a<r&&b>l).sort((a,b)=>a[1]-b[1])
    let low=bottom
    for(const [,hi,,end] of [...gaps,[0,top,0,top]]){
      const high=Math.min(hi,top)
      if(high-low>.001)quad('court',[[l,low,z],[r,low,z],[r,high,z],[l,high,z]],
        0xd5cfc0,P,(r-l)/pitch,(high-low)/pitch,(l-left)/pitch,(low-bottom)/pitch)
      low=Math.max(low,end)
    }
  }
}

function west(g){
  // Three offset image detections (375–377). Preserve the axis and the
  // narrow inner paths, rather than extruding the cross-shaped clearing.
  const beds=[]
  for(const k of signs)for(const s of signs)beds.push([-299.69+k*6.314,-177.752+s*4.027,10.058,5.69])
  pave(g,-299.54,-177.61,34.918,22.071,.125,beds,.714)
  strip(g,[-311.08,-177.75],[-288.305,-177.75],2.086,.146,pale)
  strip(g,[-299.68,-186.796],[-299.68,-168.639],2.157,.158,pale)
  room(frame(g,-299.614,-164.041,-.007),19.118,9.772,5,3.562,1.807)
  room(frame(g,-300.068,-190.164,pi-.006),19.563,7.223,5,3.202,1.251)
  room(frame(g,-313.978,-177.687,pi/2-.008),8.458,5.552,3,3.217,1.196)
  room(frame(g,-283.334,-178.166,-pi/2-.016),8.076,7.603,3,3.178,1.268)
  // The north range and narrow west return abut the original perimeter.
  pave(g,-302.23,-152.944,28.338,14.757,.096,[[-307.473,-152.612,8.722,3.265]],.781)
  room(frame(g,-301.182,-146.81,-.007),24.778,6.282,7,3.374,1.196)
  room(frame(g,-315.463,-157.514,pi/2-.006),14.957,4.014,5,2.926,.813)
  strip(g,[-315.21,-195.616],[-281.706,-195.616],2.376,.126,pale)
  strip(g,[-299.76,-196.537],[-299.76,-203.842],2.163,.122,pale)
}

// 649991858 and 650006038 are two portions of a continuous bent range.
// Keep the ridges and inner / outer eaves continuous across each turn.
function gallery(g){
  const {band,quad,drum,face}=g
  const axis=[[-168.1,-185.17],[-168.1,-176.162],[-151.676,-176.552],
    [-151.676,-171.506],[-134.798,-171.506],[-122.599,-183.379],[-122.599,-193.74]]
  const unit=axis.slice(1).map(([x,n],i)=>{
    const a=x-axis[i][0],b=n-axis[i][1],r=Math.hypot(a,b)
    return [-b/r,a/r]
  })
  const corners=axis.map(([x,n],i)=>{
    const [a,b]=unit[i-1]??unit[0],[c,d]=unit[i]??unit[i-1],f=1/(1+a*c+b*d)
    return (t,z)=>[x+t*(a+c)*f,n+t*(b+d)*f,z]
  })
  const half=2.864,z=3.346
  const height=t=>z+1.035*t*(.721+.279*t)
  const post=([x,n])=>{
    drum('plain',x,n,.376,.223,.203,.156,pale,B,10)
    drum('column',x,n,.532,.132,.119,2.453,0xdb9482,B,10)
    drum('cuff',x,n,2.883,.147,.151,.167,0xdbc8a4,B,10)
  }
  for(let i=0;i<unit.length;i++){
    const a=corners[i],b=corners[i+1]
    const at=(x,t,h)=>a(t,h).map((v,k)=>v+(b(t,h)[k]-v)*x)
    const span=t=>Math.hypot(...a(t,0).map((v,k)=>v-b(t,0)[k]))
    const flat=(l,r,h,c,m,kind)=>quad(m,[a(l,h),b(l,h),b(r,h),a(r,h)],c,kind,span(0)/1.725,Math.abs(r-l)/1.725)
    flat(-2.51,2.51,.376,pale,'path',B)
    flat(-half,half,z-.125,wood,'plain',B)
    flat(-.149,.149,height(1)+.143,grey,'plain',R)
    for(const k of signs){
      const p=2.139*k,count=Math.max(1,Math.round(span(p)/3.166))
      band('base',a(k*2.51,.079),b(k*2.51,.079),.297,pale,B,span(p)/1.548)
      band('tie',a(p,2.815),b(p,2.815),.384,0xdfc7a2,B,count)
      band('plain',a(k*half,z-.147),b(k*half,z-.147),.147,dark,R)
      band('plain',a(k*.149,height(1)-.126),b(k*.149,height(1)-.126),.269,dark,R)
      for(let j=0;j<count;j++)post(at(j/count,p,0))
      if(i===unit.length-1)post(b(p,0))
      const tile=(x,t,y=0)=>at(x,k*half*(1-t),height(t)+y)
      const ribs=Math.round(span(k*half)/.309),d=.126/ribs
      for(let j=0;j<3;j++){
        const u=j/3,v=(j+1)/3
        quad('plain',[tile(0,u),tile(1,u),tile(1,v),tile(0,v)],0x60625f,R)
        for(let l=0;l<ribs;l++){
          const x=(l+.5)/ribs
          quad('plain',[tile(x-d,u,.031),tile(x+d,u,.031),tile(x+d,v,.031),tile(x-d,v,.031)],grey,R)
        }
      }
    }
  }
  for(const end of [corners[0],corners.at(-1)]){
    band('base',end(-2.51,.079),end(2.51,.079),.297,pale,B,3)
    band('plain',end(-half,z-.147),end(half,z-.147),.147,dark,R)
    for(const k of signs)for(let j=0;j<3;j++){
      const point=u=>end(k*half*(1-u),height(u))
      const l=point(j/3),r=point((j+1)/3)
      face('plain',[end(0,z),l,r],grey,W)
      band('plain',l,r,.108,dark,R)
    }
  }
}

function east(g){
  const {block}=g
  // North-west of the arc, 174 (649991853) is the gold roof. The park
  // guide shows paths and garden instead of a second room to the south
  // (173 / 649991855) or a tiny return on the east (243).
  room(frame(g,-180.47,-147.62,-.021),19.607,6.335,5,3.76,1.584,true)
  block('court',-179.373,-153.766,.126,21.591,6.113,0,pale,P,.64)
  strip(g,[-170.51,-154.284],[-173.619,-160.827],2.364,.134,pale)
  strip(g,[-173.301,-160.547],[-180.104,-166.813],2.687,.143,pale)
  strip(g,[-179.603,-166.112],[-183.801,-176.327],2.56,.152,pale)
  pave(g,-132.495,-156.21,34.973,24.453,.121,
    [[-142.327,-157.672,2.731,2.688],[-132.932,-157.938,3.122,3.056]],.662)
  room(frame(g,-136.69,-147.719,-.005),23.746,5.973,7,3.213,1.137)
  pave(g,-144.411,-181.468,52.431,20.944,.128,
    [[-137.437,-179.76,7.556,9.893],[-161.636,-187.943,2.927,2.856]],.618)
  gallery(g)
  // The small blue feature south of the central return is independently
  // shown as a pool in the guide. Depth and stone coping are estimates.
  block('plain',-146.713,-181.544,.131,7.911,9.364,.122,shade,B)
  block('plain',-146.713,-181.544,.316,7.437,8.876,0,0x436d79,'water')
  for(const k of signs){
    block('plain',-146.713+k*3.811,-181.544,.253,.293,9.358,.097,shade,B)
    block('plain',-146.713,-181.544+k*4.557,.253,7.324,.269,.097,shade,B)
    block('plain',-146.713+k*3.811,-181.544,.35,.296,9.394,.147,pale,B)
    block('plain',-146.713,-181.544+k*4.557,.35,7.317,.277,.147,pale,B)
  }
  strip(g,[-160.246,-184.278],[-151.438,-192.579],3.093,.163,pale)
  strip(g,[-152.643,-192.071],[-144.661,-203.841],3.554,.154,pale)
  strip(g,[-148.786,-190.833],[-126.526,-184.587],3.016,.146,pale)
  // Outside the north wall, 245 overlaps the long range. The summer
  // and winter views show a recessed open strip at the position of 244.
  pave(g,-131.197,-135.517,34.626,10.858,.118,
    signs.map(k=>[-131.41+k*5.438,-136.589,7.542,4.035]),.587)
  room(frame(g,-131.459,-128.22,-.004),34.124,6.352,9,3.287,1.143)
  for(const k of signs)
    room(frame(g,-131.459+k*14.496,-135.583,-k*pi/2),7.349,4.718,3,3.054,1.126)
}

function parkWall(g,a,b,height=2.679){
  along(g,a,b,({block,quad},w)=>{
    block('base',0,0,.047,w,.899,.474,shade,W,1.523)
    block('plaster',0,0,.521,w,.86,height-.521,0xd59b89,W)
    block('plain',0,0,height,w,1.035,.102,0x8d5332,W)
    for(const k of signs)
      quad('glaze',[[-w/2,k*.626,height+.091],[w/2,k*.626,height+.091],
        [w/2,0,height+.283],[-w/2,0,height+.283]],0xe9d6b0,R,w/2.135,.331)
    block('ridge',0,0,height+.241,w,.219,.153,0xe3c59a,R,1.925)
  })
}

function eastGate(g){
  // Park east gate, 478557028. Both orthophotos show golden tiling and
  // an east-west approach. The opening and side grilles are inferred.
  const {block,drum,band}=g
  block('path',0,0,.076,16.632,5.452,.093,pale,P,1.357)
  for(const k of signs){
    block('base',k*5.739,0,.169,5.066,2.331,.548,shade,W,1.359)
    block('plaster',k*5.739,0,.717,5.066,2.207,2.638,0xe4ac96,W)
    block('tie',0,k*1.187,3.282,16.596,.411,.414,0xe3caa6,B,3.311)
    block('dougong',0,k*1.271,3.696,16.803,.635,.273,0xccb599,B,1.452)
    for(const s of signs){
      const x=k*5.697,n=s*1.139
      band('plain',[x-1.971,n,1.056],[x+1.971,n,1.056],1.902,wood,B)
      band('lattice',[x-1.831,n*1.019,1.157],[x+1.831,n*1.019,1.157],1.712,0xc0b5a4,B,4)
      block('plain',x,s*1.154,.991,4.173,.234,.135,red,B)
      for(const r of [3.199,8.021]){
        drum('plain',k*r,s*1.224,.169,.25,.241,.251,pale,B,10)
        drum('column',k*r,s*1.224,.42,.169,.161,2.862,0xcf9684,B,10)
      }
    }
    block('door',k*3.063,0,.224,.116,1.977,2.916,0xc19279,B)
  }
  block('plain',0,0,3.313,16.442,2.299,.648,wood,B)
  block('plain',0,0,3.969,16.972,3.219,.113,dark,B)
  palaceRoof(g,0,0,17.061,3.927,4.124,1.269,14.828,0,0,false,true)
}

// Pale roof surfaces are distinct from the grey ridges in both seasons.
// Represent the low single-storey strips without guessed rooftop equipment.
function lowRange({block,band},w,d,z){
  const b=-d/2+.192,bays=Math.max(2,Math.round(w/3.75))
  block('base',0,0,.041,w-.238,d-.384,z-.221,0xada89c,W,1.859)
  block('plain',0,0,z-.18,w,d,.18,0xb3b4af,R)
  for(let j=1;j<bays;j++)block('plain',w*(j/bays-.5),0,z,.051,d-.334,.016,0xa2a4a0,R)
  for(const k of signs){
    block('plain',0,k*(d/2-.083),z,w,.166,.123,0xc9c8c2,R)
    block('plain',k*(w/2-.083),0,z,.166,d-.334,.123,0xc9c8c2,R)
  }
  for(let j=0;j<bays;j++){
    const x=w*((j+.5)/bays-.5),l=w*.324/bays,h=j===Math.floor(bays/2)?.213:1.113
    band('plain',[x-l,b-.024,h],[x+l,b-.024,h],z-.533-h,0x454a49,B)
    block('plain',x,b-.042,h,.074,.087,z-.533-h,pale,B)
    block('plain',x,b-.058,z-.934,2*l,.088,.076,pale,B)
  }
}

function entranceCourts(g){
  const {block}=g
  eastGate(frame(g,-111.66,-117.17,pi/2+.021))
  block('court',-96.929,-116.91,.137,30.416,30.51,0,pale,P,.633)
  strip(g,[-123.941,-117.109],[-111.92,-117.174],4.461,.141,pale)
  strip(g,[-113.831,-116.959],[-67.42,-116.516],5.047,.156,pale)
  parkWall(g,[-111.997,-101.248],[-112.119,-109.363])
  parkWall(g,[-111.676,-124.956],[-112.934,-142.729])
  parkWall(g,[-112.926,-142.624],[-114.601,-142.637])
  // 468870449. Short grey ranges surrounding a narrow planted opening.
  pave(g,-103.958,-89.341,18.315,23.701,.112,[[-104.332,-89.183,5.207,6.31]],.676)
  parkWall(g,[-113.166,-77.513],[-113.184,-101.311],3.146)
  parkWall(g,[-94.727,-77.476],[-94.889,-101.252],3.129)
  parkWall(g,[-113.208,-77.536],[-94.72,-77.485],3.154)
  room(frame(g,-103.997,-81.873,-.001),16.774,5.855,5,3.443,1.18)
  room(frame(g,-103.958,-97.431,pi-.006),16.816,6.176,5,3.568,1.248)
  for(const k of signs)
    room(frame(g,-103.969+k*6.271,-89.527,-k*pi/2),9.017,4.093,3,3.236,.952)
  // 523750659. The mapped south edge includes the forecourt. Keep the
  // service lane clear of the Chaofang eaves on the east.
  pave(g,-81.452,-155.711,28.032,40.437,.106,[[-81.323,-155.43,11.84,12.115]],.676)
  lowRange(frame(g,-81.483,-144.107,-.009),27.665,5.433,3.147)
  for(const k of signs){
    lowRange(frame(g,-81.466+k*10.878,-154.218,-k*pi/2-.012),14.467,5.916,3.036)
    room(frame(g,-81.466+k*10.374,-166.189,-k*pi/2-.011),9.213,6.892,3,3.257,1.243)
  }
  room(frame(g,-81.517,-168.011,-.008),13.719,5.317,5,3.116,.94)
  strip(g,[-109.994,-120.09],[-109.163,-140.473],3.171,.145,pale)
  strip(g,[-103.566,-125.428],[-102.821,-183.96],3.43,.142,pale)
}

// 神厨 (north) and 神库 (south), facing east. Both are five bays.
// https://www.zhongshan-park.cn/scenic_spot_detail/225.html
// East fronts, low pale masonry, panel divisions and the sloped approach:
// https://www.zhongshan-park.cn/Uploads/Picture/2026/09/28/s6aba748422317.jpg
// Historical gable silhouette and post spacing:
// https://www.zhongshan-park.cn/Uploads/Picture/2026/09/28/s6aba74304a8b6.jpg
// 60540224, 60540193. Eave / ridge heights estimated from the photographs,
// not the surface maxima of 16 m and 16.5 m in the general-purpose layer.
function offeringHall(g,w,d){
  const {block,band,drum,quad}=g
  const z=.477,e=5.556,top=e-.997,w0=w-1.391,pitch=w0/5,b=-d/2+1.148
  block('base',0,0,.061,w-.873,d-1.248,.287,shade,B,1.167)
  block('plain',0,0,.348,w-.653,d-1.025,z-.348,pale,B)
  block('plaster',0,0,z,w0+.394,-2*b,e-z-.216,0xd49887,W)
  block('plain',0,0,e-.264,w-.245,d-.327,.132,wood,B)
  for(const k of signs){
    const v=-k*b
    block('tie',0,v+k*.206,top,w0+.514,.57,.468,0xe7d3a7,B,pitch)
    block('dougong',0,v+k*.351,top+.468,w0+.64,.797,.333,0xcabc9b,B,pitch/4)
    block('plain',0,v+k*.404,top+.801,w0+.726,.984,.11,0x31514b,B)
    block('base',k*(w0/2+.207),0,z,.138,-2*b,.991,0xd0cec0,W,2.067)
  }
  for(let j=0;j<=5;j++){
    const x=(j-2.5)*pitch,door=j===2
    drum('plain',x,b-.169,z,.251,.224,.137,pale,B,10)
    drum('column',x,b-.169,z+.137,.189,.176,top-z-.137,0xe69f8a,B,12)
    if(j===5)continue
    const m=x+pitch/2,l=x+.161,r=x+pitch-.161
    const bottom=door?z+.047:1.469
    const panel=(mat,a,c,h,t,u,col)=>band(mat,[a,b-u,h],[c,b-u,h],t-h,col,B)
    if(!door){
      block('base',m,b-.15,z,r-l,.417,bottom-z,0xceccc2,W,1.083)
      block('plain',m,b-.188,bottom-.085,r-l+.051,.47,.113,pale,B)
    }
    panel('plain',l,r,bottom,top,.035,0x492624)
    const panels=door?6:4
    for(let s=0;s<panels;s++){
      const a=l+(r-l)*s/panels,c=l+(r-l)*(s+1)/panels
      panel('door',a+.037,c-.037,bottom,1.913,.052,0xcc8a73)
      panel('lattice',a+.066,c-.066,1.981,top-.137,.083,0xd2b297)
      panel('plain',a-.047,a+.047,bottom,top,.117,red)
      panel('plain',a+.128,c-.128,1.612,1.826,.112,0x7a301d)
      if(door&&s>=2&&s<=3){
        const u=(s-2.5)*.224
        panel('bronze',u-.047,u+.047,1.331,1.542,.165,0xc29d5d)
      }
    }
    for(const h of [bottom,1.886,top-.106])
      block('plain',m,b-.102,h,r-l,.166,.099,red,B)
  }
  const front=-d/2+.511
  for(const s of signs){
    const p=(t,k)=>[2.659*s,front-2.154*t,.163+.338*(1-t)+k]
    quad('plain',[p(0,0),p(1,0),p(1,-.073),p(0,-.408)],shade,B)
  }
  quad('path',[[-2.663,front,.501],[2.663,front,.501],[2.663,front-2.154,.163],
    [-2.663,front-2.154,.163]],pale,B,4.154,2.124)
  palaceRoof(g,0,0,w,d,e,3.47,w-1.124,0,0,false,true)
}

function kitchen(g){
  const {block}=g
  pave(g,-304.021,-344.528,29.16,63.637,.113,[[-310.457,-327.189,3.017,4.99]],.584)
  block('court',-288.599,-344.152,.138,12.327,62.413,0,pale,P,.67)
  strip(g,[-283.329,-343.696],[-254.943,-343.607],3.563,.149,pale)
  offeringHall(frame(g,-299.785,-328.719,pi/2-.023),28.114,11.648)
  offeringHall(frame(g,-300.239,-360.027,pi/2-.022),25.903,11.638)
  // 650009398 / 399 / 400 behind the north hall. The south hall has
  // shorter returns with pale roof patches in both seasons.
  room(frame(g,-311.07,-319.349,-.023),10.952,5.978,3,3.239,1.132)
  room(frame(g,-315.136,-327.15,pi/2-.027),9.513,4.127,3,3.105,.939)
  room(frame(g,-311.39,-335.943,pi-.023),10.713,7.286,3,3.139,1.198)
  lowRange(frame(g,-311.694,-343.401,0),10.853,7.149,3.27)
  room(frame(g,-312.178,-350.432,-.015),10.989,6.652,3,3.261,1.229)
  room(frame(g,-315.545,-359.155,pi/2-.016),10.345,4.301,3,3.105,.973)
  room(frame(g,-312.173,-367.972,pi-.005),10.789,6.571,3,3.084,1.151)
  parkWall(g,[-295.457,-342.363],[-295.538,-347.423],3.782)
  for(const n of [-322.331,-339.741,-353.416,-369.439]){
    const x=n<-350?-284.491:-283.883
    for(const t of [-1,1]){
      for(const s of signs)block('plain',x+t*.221,n+s*.694,.138,.057,.081,.418,dark,B)
      block('plain',x+t*.141,n,.556,.249,1.742,.058,0x78513a,B)
    }
    block('plain',x+.271,n,.614,.062,1.743,.408,0x754a38,B)
  }
}

function southYard(g){
  const {block}=g
  // 523763732 includes a grey north strip, a bright low roof with dark
  // patches and a south apron. The blue-grey patch between 523763730
  // and 523763728 is uncertain. Keep it below their eaves.
  block('court',-287.346,-393.317,.112,60.601,27.272,0,0xd3cbbd,P,.631)
  room(frame(g,-300.957,-385.697,-.014),32.288,5.634,9,2.911,.907)
  lowRange(frame(g,-300.884,-394.001,-.014),32.223,10.426,3.046)
  const top=frame(g,-300.884,-394.001,-.014)
  for(const x of [-13.87,-9.854,-5.918,5.489,9.316]){
    top.block('plain',x,1.716,3.047,1.608,1.17,.157,0x949793,R)
    top.block('plain',x,1.716,3.204,1.441,.966,.071,0x777c76,R)
  }
  block('plain',-300.91,-402.701,.131,32.524,6.219,0,0x8b8983,P)
  for(let i=0;i<9;i++)
    strip(g,[-316.058+3.503*i,-400.207],[-314.228+3.503*i,-405.044],.089,.157,pale,'plain')
  room(frame(g,-268.52,-384.76,-.022),26.132,8.678,7,2.812,.966)
  room(frame(g,-260.932,-395.903,-pi/2+.013),12.299,7.21,3,2.881,1.033)
  room(frame(g,-272.656,-403.027,pi-.012),19.162,7.799,5,2.764,1.014)
  block('plain',-273.318,-394.082,.118,16.817,8.571,1.534,0x7b8c95,R)
}

export const shejiCourtTrees=[
  [-305.91,-152.749,5.744,2.367],[-286.545,-157.093,9.533,4.498],
  [-309.119,-172.741,6.358,2.857],[-308.512,-198.982,9.615,3.823],
  [-290.476,-201.279,8.795,3.962],[-282.408,-191.52,9.117,3.774],
  [-184.631,-161.34,9.63,4.098],[-185.437,-168.201,9.142,4.17],
  [-158.424,-149.99,8.324,3.424],[-152.979,-162.359,8.488,3.606],
  [-142.327,-157.672,7.463,3.609],[-132.932,-157.938,9.698,4.189],
  [-138.019,-179.083,6.416,2.706],[-138.981,-195.389,9.815,4.216],
  [-161.636,-187.943,7.38,3.085],[-125.73,-136.53,5.209,2.481],
  [-136.107,-136.232,4.672,2.12],
  [-104.712,-88.904,5.762,2.193],[-86.519,-124.355,8.412,3.247],
  [-88.968,-133.735,9.327,4.216],[-79.941,-136.03,8.911,4.328],
  [-83.13,-152.287,8.169,3.954],[-78.914,-158.597,7.619,3.731],
  [-91.529,-174.084,8.526,3.781],[-70.654,-174.071,7.434,3.083],
  [-311.528,-375.666,7.28,3.869],[-305.047,-375.649,8.171,3.341],
  [-283.029,-333.938,7.397,3.185],[-286.263,-365.413,7.449,3.247],
  [-262.407,-380.622,8.685,4.538]
]

export function buildShejiCourts(shop){
  geyan(frame(shop,-217.75,-111.59,-.004))
  west(shop)
  east(shop)
  entranceCourts(shop)
  kitchen(shop)
  southYard(shop)
}
