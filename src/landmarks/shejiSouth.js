import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {steps} from './palaceZhaiYuqing.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'
import {buildSouthSquareSide} from './southSquareSide.js'
import {buildSouthWestStreet,southWestStreetTrees} from './southWestStreet.js'

// 北京中山公园南部. Dimensions in the palace frame. © OpenStreetMap
// contributors, ODbL. The three walks follow 687754753/755/760, including
// secondary branches, their changes in width and their open intersections.
// Compare BJ-3 1_-1_0, June and December 2025. The measured heights for
// these walks combine trees and nearby roofs. Do not extrude at 10.5 m.
// http://news.sina.com.cn/c/2019-07-10/doc-ihytcitm0966216.shtml  宰牲亭
// https://news.sina.com.cn/c/2025-05-16/doc-inewthxn6377096.shtml  兰亭
// https://www.meipian.cn/5q0wldyn  习礼亭
// https://www.toutiao.com/article/7636675169305641491/  covered walk
// https://www.meipian.cn/5n1f7621  guide map, fountain and stone gate
// https://m.mafengwo.cn/mweng/wengdetailssr/weng?id=1681685615038413
// https://news.qq.com/rain/a/20211116A09Y5300  保卫和平坊
// Roof sections, door and window details, eaves, trees and hidden
// surfaces are photo-based estimates. No interior or cast lettering.
const N=Math.PI,E=N/2,B='building',W='wall',R='roof',G='ground',P='road'
const red=0x962e21,dark=0x5c2c1d,stone=0xcac2b2,light=0xebe6d8,teal=0x315b55
const grey=0x60729a,green=0x3bada2,gilt=0xffe3ac
const line=(shop,x,n,u,v)=>frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))

function post(g,x,n,z,e,r=.141){
  g.drum('base',x,n,z,r*1.68,r*1.51,.145,stone,B,12)
  g.drum('column',x,n,z+.145,r,r*.966,e-z-.273,0xde997d,B,12)
  g.drum('cuff',x,n,e-.268,r*1.061,r,.143,0xd7bc8d,B,12)
  g.block('plain',x,n,e-.128,r*2.485,r*2.48,.131,dark,B)
}

function lattice(g,w,d,e,z,bays,glass=false){
  const dx=w/bays
  g.block('plain',0,0,z,w,d,e-z,glass?0x606b60:red,B)
  for(const s of signs){
    g.block('tie',0,s*(d/2+.043),e-.434,w+.192,.286,.422,0xe3cbaa,B,dx)
    for(let j=0;j<bays;j++){
      const x=dx*(j+.5-bays/2),door=j===(bays-1)/2
      const lo=door?z+.056:z+.827
      g.block('door',x,s*(d/2+.031),lo,dx-.148,.103,e-lo-.45,0xc6997c,B,.844)
      g.block(glass?'plain':'lattice',x,s*(d/2+.098),z+.881,dx-.236,.062,e-z-1.39,
        glass?0x576364:0xc6bb99,B,.736)
      for(const k of [-2,-1,0,1,2])g.block('plain',x+k*dx*.233,s*(d/2+.149),lo,
        .069,.094,e-lo-.439,red,B)
      for(const h of [z+.807,e-1.116])g.block('plain',x,s*(d/2+.162),h,dx-.085,.111,.091,red,B)
    }
  }
}

// 468870453. The old survey says 幸牲亭. The present 宰牲亭 has a
// recessed enclosed lower chamber, an outer colonnade and a second roof.
function zaisheng(shop){
  const g=frame(shop,-343.438,-351.74,-E-.029),w=13.216,d=10.47
  g.block('base',0,0,.066,w,d,.583,stone,B,1.684)
  g.block('slab',0,0,.649,w+.198,d+.183,.142,light,B,1.217)
  lattice(g,7.573,5.461,4.382,.791,3,true)
  for(const k of signs){
    const f=frame(g,0,0,k<0?0:N)
    steps(f,0,-d/2-.091,3.11,.791,4)
    for(const x of [-5.499,-1.917,1.917,5.499])post(f,x,-4.221,.791,3.859,.207)
    for(const x of [-1.41,1.41])post(f,-5.499,x,.791,3.859,.207)
    for(const [a,b,l,y] of [[11.682,.46,0,-4.215],[.46,8.814,5.497,0]]){
      f.block('tie',l,y,3.851,a,b,.483,0xdbc8b3,B,2.77)
      f.block('dougong',l,y,4.334,a+.34,b+.34,.483,0xe8c596,B,.847)
    }
  }
  g.block('plain',0,0,4.79,12.771,10.09,.176,dark,B)
  palaceRoof(g,0,0,w,d,4.961,1.464,9.064,6.347,1)
  lattice(g,8.182,5.501,7.963,6.338,3)
  g.block('dougong',0,0,7.664,9.122,6.166,.548,0xe4ceaa,B,.81)
  palaceRoof(g,0,0,10.811,7.936,8.259,3.091,6.495,0,0,false,true)
  g.block('court',0,0,.093,15.434,15.186,0,0xe7d9c4,G,1.223)
}

// Segmented polygonal roofs. Interpolate the hips along the sides;
// preserve a circular opening under the upper drum on a double roof.
function octRoof(g,r,cap,z,rise,col,count=8){
  const angle=N/count
  for(let j=0;j<count;j++){
    const a=2*angle*j,c=Math.cos(a),s=Math.sin(a)
    const point=(u,t,h=0)=>{
      const radius=r+(cap-r)*t,x=u*radius*Math.sin(angle),y=-radius*Math.cos(angle)
      return [c*x-s*y,s*x+c*y,z+rise*t*(.453+.547*t)+.453*Math.abs(u)**6*(1-t)**3+h]
    }
    const rows=[],strips=4*Math.round(2*r*Math.sin(angle)/.277)
    for(let l=0;l<=10;l++){
      const t=l/10,row=[]
      for(let i=0;i<=strips;i++)row.push([point(2*i/strips-1,t,[0,.022,.062,.022][i%4]*(1-t)),i/32,t*2.63])
      rows.push(row)
      if(l){
        const u=t-.1
        g.band('plain',point(1,u,-.059),point(1,t,-.059),.258,col===gilt?0xd39a4b:teal,R)
        g.quad('ridge',[point(.968,u,.192),point(1.032,u,.192),
          point(1.032,t,.192),point(.968,t,.192)],col,R)
      }
      if(l<10){
        const u=t*2-1
        g.band('plain',point(u,0,-.192),point(u+.2,0,-.192),.198,col===gilt?0xc08431:teal,R)
        g.quad('rafter',[point(u,0,-.193),point(u+.2,0,-.193),
          point(u+.2,.352,-.193),point(u,.352,-.193)],0xb79171,R,2,1)
      }
    }
    g.grid('glaze',rows,col,R)
  }
}

function octagon(g,r,base,e,closed){
  const b=r*Math.cos(N/8),w=r*Math.sin(N/8)*2
  for(let j=0;j<8;j++){
    const f=frame(g,0,0,j*N/4)
    post(f,-w/2,-b,base,e-.655,r*.047)
    f.block('tie',0,-b,e-.655,w+.162,.393,.347,0xd9c3b1,B,w)
    f.block('dougong',0,-b,e-.308,w+.259,.547,.308,0xe6caaa,B,w/3)
    if(closed){
      const v=e-.685
      f.block('door',0,-b+.113,base,w-.174,.136,v-base,0xcb9771,B,.836)
      f.block('lattice',0,-b+.021,base+.914,w-.241,.063,v-base-1.176,0xe1bd94,B,.686)
      for(const q of [-1,0,1])f.block('plain',q*w*.284,-b-.045,base+.131,.068,.122,v-base-.153,red,B)
      f.block('plain',0,-b-.064,base+.884,w-.152,.093,.08,0xcf9a4b,B)
    }
  }
  g.drum('plain',0,0,e-.23,r*.951,r*.951,.279,dark,B,8)
}

function pavilion(g,lan){
  const r=lan?5.998:4.48,z=lan?.749:1.024,e=lan?4.991:4.623
  if(lan){
    g.block('path',0,0,.086,16.038,15.911,0,0xdacdb4,P,1.081)
    g.block('path',-.166,14.766,.081,2.421,14.429,0,0xdacdb4,P,1.081)
  }
  // Align the eight facets of the stone base with the red posts.
  const f=frame(g,0,0,N/8)
  f.drum('base',0,0,.067,r*.977,r*.962,z-.184,stone,B,8)
  f.drum('slab',0,0,z-.117,r*.992,r*.99,.117,light,B,8)
  for(let i=0;i<4;i++)steps(frame(g,0,0,E*i),0,-r*.913,lan?2.511:2.041,z,lan?4:5,.371)
  octagon(g,r*.724,z,e,!lan)
  if(lan){
    octRoof(g,r,3.427,e,1.463,green)
    octagon(g,3.265,6.372,8.482,true)
    octRoof(g,4.562,.276,8.479,2.421,green)
    // Eight light stone pillars surround the freestanding 兰亭碑.
    for(let j=0;j<8;j++){
      const q=frame(g,0,0,(j+.5)*N/4)
      q.block('base',0,-2.452,z,.838,.708,.341,light,B)
      q.block('panel',0,-2.452,z+.341,.617,.494,3.347,stone,B)
      q.block('slab',0,-2.452,z+3.688,.754,.584,.302,light,B)
    }
    g.block('base',0,0,z,1.773,1.027,.407,stone,B)
    g.block('panel',0,0,z+.407,1.422,.404,2.906,0x877f72,B)
  }else{
    octRoof(g,r,.181,e,2.858,gilt)
    g.block('plain',0,-3.064,3.467,.552,.182,1.146,0x263058,B)
  }
  const cap=lan?10.882:7.467
  for(const [a,b,o,h] of [[.414,.299,0,.271],[.259,.467,.271,.392],[.467,.201,.663,.497],[.173,.031,1.16,.371]])
    g.drum('plain',0,0,cap+o,a,b,h,0xcf9840,R,12)
}

// Two open rails and a painted tie beam along each side. The trapezoid
// between adjacent roof bisectors closes each elbow without a cross wall.
function gallery(shop,points,d=3.513){
  const segments=points.slice(1).map(([u,v],j)=>{
    const [x,n]=points[j],len=Math.hypot(u-x,v-n)
    return {angle:Math.atan2(v-n,u-x),len,f:line(shop,x,n,u,v)}
  })
  const delta=(a,b)=>Math.tan((b-a)/2)
  segments.forEach(({angle,len,f},j)=>{
    const L=j?delta(segments[j-1].angle,angle):0
    const U=j+1<segments.length?delta(angle,segments[j+1].angle):0
    const half=d/2,a=len/2,count=Math.max(1,Math.round(len/3.315)),w=len/count
    f.block('slab',0,0,.073,len,d-.379,.31,stone,P,1.362)
    f.block('plain',0,0,3.479,len,d-.493,.169,0x6a3826,B)
    for(const k of signs){
      const b=k*(half-.414)
      for(let i=0;i<count;i++){
        const p=-a+w*i
        if(i||!j)post(f,p,b,.383,2.976,.119)
        if(j===segments.length-1&&i===count-1)post(f,a,b,.383,2.976,.119)
        if(i&&i<count-1){
          f.block('plain',p+w/2,b,.774,w,.174,.128,red,B)
          f.block('plain',p+w/2,b,1.124,w,.117,.083,red,B)
          for(const t of [.167,.5,.833])f.block('plain',p+w*t,b,.487,.087,.114,.643,red,B)
        }
      }
      f.block('tie',0,b,2.952,len,.26,.437,0xd7c5af,B,w)
      f.block('plain',0,b,3.389,len,.341,.139,teal,B)
      const p=(s,t,h=0)=>{
        const y=k*half*(1-t)
        return [s*a+y*(s<0?L:-U),y,3.662+t*(.614+.233*t)+h]
      }
      f.grid('clay',Array.from({length:6},(_,i)=>signs.map(s=>[p(s,i/5),s*len/5.14,i/3])),0x74706a,R)
      f.band('plain',p(-1,0,-.17),p(1,0,-.17),.172,0x69503d,R)
    }
    f.block('plain',0,0,4.481,len+.039,.26,.174,0x73716c,R)
  })
}

function walks(shop){
  for(const p of [
    [[-376.61,-496.712],[-345.87,-497.513],[-345.691,-488.15],[-334.837,-488.46],[-334.235,-460.19]],
    [[-341.643,-460.157],[-316.103,-460.683],[-308.745,-454.459],[-282.732,-455.014]],
    [[-273.967,-461.918],[-257.029,-462.251],[-257.286,-480.035],[-246.214,-492.43],
      [-195.71,-493.552],[-195.879,-503.027],[-178.066,-503.396],[-179.147,-553.437],[-168.17,-553.542]],
    [[-218.012,-540.166],[-178.83,-541.024]],
    [[-145.451,-553.961],[-135.904,-554.182],[-134.797,-503.793],[-117.99,-504.115],
      [-117.985,-492.798],[-107.716,-492.902]],
    [[-135.594,-535.458],[-125.14,-535.601]]
  ])gallery(shop,p)
  gallery(shop,[[-237.335,-494.739],[-237.79,-512.314]],2.32)
  for(const [x,n,r] of [[-369.17,-497.102,3.327],[-334.785,-480.926,3.09],[-178.311,-517.381,3.247],
    [-135.136,-518.212,2.893]])octRoof(frame(shop,x,n,N/4),r*1.249,.153,4.332,1.718,grey,4)
}

function room(g,w,d,h,bays,glass=false){
  const rise=Math.min(3.33,d*.312),e=h-rise
  g.block('slab',0,0,.082,w-.192,d-.266,.404,stone,B,1.294)
  lattice(g,w-.366,d-1.144,e-.181,.486,bays,glass)
  for(const k of signs){
    g.block('base',k*(w/2-.131),0,.476,.213,d-.484,e-.548,0xafa697,W,1.341)
    g.block('plain',0,k*(d/2-.491),e-.218,w-.253,.446,.149,dark,B)
  }
  pitchRoof(g,w,d,e,h)
  steps(g,0,-d/2+.123,Math.min(3.174,w/(bays+.5)),.486,2,.372)
}

// 唐花坞. Splayed end rooms under a grey ridge, glazed lower screens
// and a green double roof on the projecting octagonal entrance.
function tanghua(shop){
  const g=frame(shop,-294.098,-462.407,-.022)
  g.block('court',0,-5.071,.088,46.03,16.31,0,0xcebfae,G,1.16)
  for(const k of signs){
    room(frame(g,k*10.24,2.133,0),12.093,6.587,5.637,4,true)
    room(frame(g,k*17.96,-1.031,-.719*k),9.419,7.683,5.871,3,true)
  }
  g.drum('slab',0,0,.088,6.514,6.541,.644,stone,B,8)
  octagon(g,5.392,.732,4.541,false)
  for(let j=0;j<8;j++){
    const f=frame(g,0,0,N*j/4)
    f.block('plain',0,-4.927,.733,4.032,.16,3.201,red,B)
    for(let i=-2;i<=2;i++){
      f.block('plain',i*.776,-5.04,.914,.691,.11,2.781,i||j?0x647672:0x394242,B)
      for(const h of [1.487,3.046])
        f.block('plain',i*.776,-5.11,h,.731,.071,.079,red,B)
    }
  }
  steps(g,0,-5.981,3.841,.731,4)
  octRoof(g,6.707,3.976,4.54,1.565,green)
  octagon(g,3.683,6.003,7.87,true)
  octRoof(g,5.011,.182,7.856,2.469,green)
  g.drum('plain',0,0,10.311,.308,.141,.499,0x47504b,R,12)
}

// Central water court. The U-shaped recess and the open north walk
// in #539 line up with the kink in the lake. Leave its centre unroofed.
function waterside(shop){
  const g=frame(shop,-289.683,-561.734,-.006)
  g.block('court',0,-.186,.079,26.928,30.933,0,0xbdb4a5,G,1.539)
  g.block('grass',0,1.59,.098,9.398,10.872,0,0xf3f6f1,'green')
  room(frame(g,0,-10.729,0),26.873,9.982,6.715,7,true)
  for(const k of signs){
    room(frame(g,9.476*k,2.11,-E*k),15.468,7.88,6.317,5,true)
    g.block('base',k*10.23,11.796,.068,2.42,4.39,.688,stone,B,1.748)
    post(g,k*10.23,11.792,.756,3.876,.182)
  }
  room(frame(g,0,11.758,N),17.96,8.168,6.596,5,true)
  gallery(g,[[-8.463,7.997],[8.485,7.997]],2.328)
  // 687757750: stone at the west tip of the island. Keep clear of
  // the mapped water surface on both sides of the island.
  const h=frame(shop,-322.262,-527.988,-.021)
  h.block('slab',0,0,.106,8.543,7.937,.351,stone,B,1.293)
  room(frame(h,-.45,0,0),3.493,4.114,4.421,1)
  for(const k of signs)room(frame(h,2.831*k-.45,-.157,-E*k),7.044,2.082,4.682,2)
  for(const k of signs){
    const x=-307.612+k*2.113
    shop.drum('base',x,-525.688,.072,1.613,1.442,.427,stone,G,9)
    shop.drum('plain',x,-525.688,.499,1.236,.586,k===1?1.737:2.669,0x766d60,G,8)
  }
}

// The outer red gate stands in the line of the imperial wall. A wider
// central arch and two flanking apertures. Leave the public way open
// under both the arches and the inner canopy shown in winter.
function gateArch(g,middle){
  const r=middle?2.061:1.061,e=middle?3.216:2.617,h=middle?6.457:4.985
  const w=middle?14.393:3.344,d=middle?5.721:3.459
  const t=w/2-r,col=0xe7aaa2
  for(const k of signs){
    const c=k*(r+t/2)
    g.block('plaster',c,0,.084,t+.018,d,h-.084,col,W)
    g.block('base',c,0,.079,t+.131,d+.179,1.114,stone,B,1.826)
    for(let i=0;i<8;i++){
      const p=(t,s,z)=>[k*r*Math.cos(t*N/16),s*d/2,z?h:e+r*Math.sin(t*N/16)]
      g.quad('plain',[p(i,-1),p(i,1),p(i+1,1),p(i+1,-1)],0x834337,B,2,1)
      for(const s of signs)g.quad('plaster',[p(i,s),p(i+1,s),p(i+1,s,1),p(i,s,1)],col,W)
    }
    if(!middle)continue
    // Paired stone bases and stylised guardian silhouettes.
    g.block('slab',k*6.143,-4.137,.157,1.963,1.983,.252,light,B,1.32)
    g.block('panel',k*6.143,-4.137,.409,1.68,1.726,.923,light,B,1.043)
    g.block('slab',k*6.143,-4.137,1.332,1.873,1.912,.184,light,B,1.32)
    g.drum('base',k*6.143,-4.012,1.516,.722,.454,.854,stone,B,10)
    g.drum('base',k*6.143,-4.218,2.318,.459,.545,.407,stone,B,10)
    g.drum('base',k*6.143,-4.218,2.725,.545,.317,.346,stone,B,10)
    for(const s of signs)g.drum('base',k*6.143+s*.291,-4.497,1.516,.166,.138,.934,light,B,9)
  }
  if(middle){
    g.block('tie',0,0,h,w+.099,d+.12,.587,0xbccedc,B,3.611)
    g.block('dougong',0,0,h+.587,w+.451,d+.459,.772,0xb5c3d2,B,1.041)
    g.block('tie',0,0,h+1.359,w+.736,d+.733,.349,0xcfdcdb,B,3.69)
    palaceRoof(g,0,0,w+2.68,d+2.233,h+1.778,2.883,11.029,0,0,false,true)
  }else{
    g.block('plain',0,0,h,w+.018,d+.164,.17,0x7e5331,B)
    pitchRoof(g,w+.05,d+.632,h+.192,6.164,true)
  }
}

function southGate(shop){
  const g=frame(shop,-157.498,-576.067,-.012)
  gateArch(g,true)
  for(const k of signs){
    gateArch(frame(g,k*8.863,0,0),false)
    room(frame(g,k*25.732,8.986,N),30.741,11.995,6.703,9)
    room(frame(g,k*13.572,16.605,0),6.063,4.588,5.017,2)
  }
  // A separate canopy carried by the inner ticket gates.
  for(const k of signs){
    g.block('base',k*6.893,21.745,.126,.773,5.136,3.766,stone,W,1.221)
    g.block('slab',k*6.893,21.745,3.892,.957,5.242,.347,light,W,1.733)
    for(const p of signs)post(g,k*9.327,21.791+p*3.321,.149,4.26,.188)
  }
  g.block('tie',0,21.766,4.229,19.863,8.117,.512,0xbabda8,B,3.31)
  pitchRoof(frame(g,0,21.766,0),21.271,9.492,4.879,7.216)
  g.block('court',0,9.321,.146,20.927,34.148,0,0xe1d7c9,G,.912)
}

function peace(shop){
  const g=frame(shop,-157.66,-493.627,-.017)
  g.block('court',0,-29.97,.127,39.73,58.009,0,0xd0c7b8,G,.862)
  g.block('path',0,10.004,.132,14.211,23.767,0,0xded2bd,P,1.141)
  g.block('slab',0,0,.135,23.297,3.451,.089,light,B,1.334)
  for(const x of [-9.911,-4.12,4.12,9.911]){
    const high=Math.abs(x)<5?9.449:8.213
    g.block('slab',x,0,.133,1.321,1.928,.537,light,B,1.148)
    g.block('panel',x,0,.67,.872,.996,high-.67,light,B,1.041)
    g.block('post',x,0,high,.809,.967,.567,light,B)
    for(const k of signs){
      g.block('base',x,k*.89,.135,.496,1.501,.847,light,B)
      g.block('panel',x,k*.577,.982,.437,.724,1.237,light,B)
    }
  }
  for(const k of [-1,0,1]){
    const x=k*7.014,w=k?5.826:8.209,z=k?5.004:5.884
    const f=frame(g,x,0,0)
    f.block('base',0,0,z,w,.81,.383,light,B,1.946)
    for(let i=0;i<9;i++)f.block('panel',(i-4)*w/9,0,z+.401,w/9-.074,.561,1.009,light,B)
    f.block('base',0,0,z+1.399,w,.796,.421,light,B,1.387)
    f.block('panel',0,0,z+1.82,w-.724,.676,1.391,light,B,2.631)
    f.block('slab',0,0,z+3.211,w-.746,.91,.364,light,B,1.194)
    for(const k of signs){
      f.block('slab',0,k*.395,z+2.048,w-1.316,.156,.914,0xf1ecd9,B,2.077)
      f.block('plain',0,k*.513,z+2.122,w-1.485,.082,.745,0xdecfaf,B)
      for(const s of signs)f.block('base',s*(w/2-.191),k*.307,z+1.836,.341,.414,1.287,light,B)
    }
    const L=w/2-.418
    for(const s of signs){
      const pt=(a,t)=>[a*L,s*1.424*(1-t),z+3.616+1.064*t+.446*a**6*(1-t)**2]
      f.grid('glaze',Array.from({length:5},(_,j)=>Array.from({length:25},(_,i)=>
        [pt(i/12-1,j/4),i/14,j/4])),0x516481,R)
      for(let j=-12;j<12;j++)f.band('plain',pt(j/12,0),pt((j+1)/12,0),-.146,0x45443e,R)
      for(const a of signs)for(let j=0;j<4;j++)f.band('plain',pt(a,j/4),pt(a,(j+1)/4),.224,0x555551,R)
      f.block('plain',s*(L-.24),0,z+4.72,.237,.369,.441,0x4c4c48,B)
    }
    f.block('plain',0,0,z+4.648,2*L-.261,.442,.264,0x434741,B)
  }
  const f=frame(shop,-157.413,-526.196,0)
  f.drum('base',0,0,.132,7.126,7.113,.293,0x918979,G,6)
  f.drum('base',0,0,.425,6.769,6.754,.552,0x938c81,G,6)
  f.drum('plain',0,0,.977,6.479,6.477,.043,0x63918d,'water',6)
  f.drum('base',0,0,1.02,1.377,.553,1.874,stone,B,10)
  f.drum('slab',0,0,2.874,.669,1.616,.563,stone,B,12)
  for(let i=0;i<15;i++){
    const a=i*2*N/15
    const p=(t,k)=>[Math.cos(a)*(4.941-3.594*t)-k*.053*Math.sin(a),
      Math.sin(a)*(4.941-3.594*t)+k*.053*Math.cos(a),1.031+8.374*t*(1-t)+2.397*t]
    for(let j=0;j<10;j++)f.quad('plain',[p(j/10,-1),p(j/10,1),p((j+1)/10,1),p((j+1)/10,-1)],0xc3e7e9,'water')
  }
}

function subsidiary(shop){
  // 中国营造学社旧址 687754759: link the central projection to its two
  // shorter end gables. The visitor centre has a separate north court.
  const g=frame(shop,-92.471,-535.672,-.024)
  room(g,16.011,16.314,8.419,5,true)
  room(frame(g,0,-10.654,0),9.963,4.816,5.779,3)
  for(const k of signs){
    room(frame(g,14.624*k,0,0),13.004,7.674,6.118,4,true)
    room(frame(g,25.755*k,0,-k*E),15.922,8.259,7.336,5)
    room(frame(shop,-92.771+k*10.51,-492.228,-k*E-.021),14.122,8.306,5.739,4)
  }
  room(frame(shop,-92.64,-492.615,-.023),12.003,7.589,5.136,3,true)
  room(frame(shop,-190.671,-546.122,-.024),10.953,4.953,4.653,3)
  // #391, #398 and #545 lie beneath trees. Keep a low silhouette.
  tiledRange(shop,[391,-396.543,-318.448,15.316,6.938,0,3.102,1.117,4,[1]])
  serviceRoom(shop,-331.664,-336.844,6.453,3.413,-.014,2.926,0xb6afa2)
  serviceRoom(shop,-89.584,-563.194,6.184,5.854,-.016,3.068,0xbab6a9)
  // 478557024. Several eaves beside a narrow service walk, not a
  // continuous 154 m building. The eastern returns end at the gallery.
  for(const [x,n,w,d,a] of [
    [-393.937,-361.07,25.31,9.812,E+.003],[-392.827,-388.99,29.167,12.229,E+.005],
    [-392.596,-421.478,34.029,12.771,E+.005],[-393.121,-449.379,19.11,11.273,E],
    [-392.41,-476.54,33.414,12.64,E],[-392.107,-497.742,14.671,7.858,0],
    [-381.457,-389.93,29.047,8.351,-E],[-381.16,-414.397,8.173,6.238,0],
    [-383.326,-445.642,15.539,5.288,-E],[-381.091,-479.464,24.482,8.848,-E]
  ])serviceRoom(shop,x,n,w,d,a,w>20?4.259:3.155,0x999185)
  shop.block('court',-389.204,-424.578,.054,21.278,154.526,0,0xc5b9ab,G,1.46)
  // #396 and #535 are low strips along planted and paved boundaries.
  shop.block('path',-340.291,-365.597,.11,6.311,2.141,0,0xd8c8b4,P,1.317)
  shop.block('grass',-283.632,-416.068,.091,18.086,6.211,0,0xf9f9eb,'green')
}

export const shejiSouthTrees=[
  ...southWestStreetTrees,
  [-349.46,-345.191,10.77,4.473],[-368.41,-427.07,9.948,3.68],
  [-360.65,-445.44,11.118,4.357],[-345.71,-448.936,9.121,3.716],
  [-369.43,-479.25,10.834,4.37],[-330.544,-454.081,9.377,3.877],
  [-325.968,-471.854,10.293,4.116],[-215.737,-452.684,8.716,3.485],
  [-276.904,-415.74,10.384,4.289],[-287.817,-415.193,11.091,4.379],
  [-173.535,-510.364,9.016,3.179],[-141.061,-510.777,9.976,3.572],
  [-173.386,-524.654,9.438,3.644],[-142.412,-522.164,8.718,3.537],
  [-209.418,-511.472,8.185,3.517],[-212.829,-526.745,8.425,3.217],
  [-115.408,-522.704,8.832,3.914],[-102.171,-518.663,9.77,3.56],
  [-71.423,-518.61,10.316,4.265],[-78.432,-551.694,10.446,4.261]
]
export function buildShejiSouth(shop){
  zaisheng(shop)
  pavilion(frame(shop,-347.267,-459.967,-.007),true)
  pavilion(frame(shop,-218.032,-460.454,-.041),false)
  walks(shop)
  tanghua(shop)
  waterside(shop)
  southGate(shop)
  peace(shop)
  subsidiary(shop)
  buildSouthSquareSide(shop)
  buildSouthWestStreet(shop)
}
