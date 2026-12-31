// Facade details use square.js's x / south-positive z coordinate frame.
// Photo comparisons: https://xinwen.bjd.com.cn/content/s5f800866e4b03c6143b020e8.html
// https://www.sohu.com/a/660125820_121320196
// https://www.hichinaguide.com/zh/beijing/beijing-museums/
// Grille spacing, reliefs, roof equipment and concealed faces are estimates.
const B='building',R='roof',both=[-1,1],half=Math.PI/2
const stone=0xd7ceba,white=0xe2ddcf,dark=0x594438,brass=0xad8652

// A single indexed group for each pane, transom or jamb finish.
function screen(kit,x,z,yaw,width,count,y,h,split,wide=false){
  const glass=[],bars=[],caps=[],p=width/count
  function rect(f,a,b,t,w,H){
    f.push([[a,b,t],[a+w,b,t],[a+w,b+H,t],[a,b+H,t]])
  }
  for(let j=0;j<count;j++){
    const u=p*(j-count/2),w=p*(wide?.861:.755),l=u+(p-w)/2
    rect(glass,l,y,.023,w,h)
    for(let i=0;i<=4;i++)rect(bars,l+i*w/4-.058,y,.071,.116,h)
    for(let i=0;i<=split;i++)rect(bars,l,y+h*i/split-.056,.106,w,.112)
    for(const k of [0,1])rect(caps,l-.121,y+k*h-.109,.139,w+.241,.218)
    if(wide){
      rect(caps,l-.107,y+6.118,.151,w+.214,.591)
      for(const k of [0,1])rect(caps,l+k*w-.093,y,.152,.187,6.118)
    }
  }
  kit.quads(glass,0x2e414d,B,x,z,yaw)
  kit.quads(bars,0x716a59,B,x,z,yaw)
  kit.quads(caps,brass,B,x,z,yaw)
}

export function portico(kit,emblem){
  const {box,column}=kit
  box(-270.2,4.6,414,2,26,101,0xb59570)
  screen(kit,-269.18,414,half,94.614,11,4.772,23.433,16,true)
  for(let j=0;j<12;j++){
    const z=366.7+j*8.6
    for(const [y,r,h,c] of [[4.6,1.597,.311,dark],[4.911,1.491,.239,0x734833],
      [5.15,1.414,.887,dark],[6.037,1.372,.233,0x906444],[6.27,1.294,.526,0x644131],
      [6.796,1.215,20.551,white],[27.347,1.331,.194,stone],[27.541,1.445,1.132,white],
      [28.673,1.607,.263,stone],[28.936,1.701,.271,white]])column(-257.5,y,z,r,h,c)
    for(let i=0;i<18;i++){
      const t=i*Math.PI/9,u=Math.cos(t),v=Math.sin(t)
      column(-257.5+1.39*u,5.18,z+1.39*v,.103,.811,0x805943)
      column(-257.5+1.39*u,27.571,z+1.39*v,.122,1.102,stone)
    }
  }
  box(-262,29.2,414,21,4.2,110,stone)
  for(const [y,w,d,h,c] of [[29.201,21.753,110.66,.328,white],[33.11,22.65,111.512,.431,dark],
    [33.541,23.84,112.38,.51,brass],[34.051,24.718,113.418,.347,0xc5964d],
    [34.398,25.612,114.328,.258,0x966235]])box(-262,y,414,w,h,d,c,R)
  for(let i=-7;i<=7;i++){
    const z=414+i*6.933
    column(-251.526,34.656,z,.064,6.243,white)
    box(-251.487,30.121,z,.151,2.16,5.115,0xb79464)
    for(let j=-3;j<=3;j++)box(-251.392,30.286,z+j*.659,.118,1.832,.224,0xcdb58e)
  }
  emblem(-249.892,31.727,414,2.964,half)
  for(const sign of both){
    const z=414+sign*98
    for(const [x,w] of [[-274.6,77.24],[-389.72,74.07]]){
      const col=x< -300?-1:1
      for(let j=0;j<=13;j++)box(x+col*.643,1.521,z+w*(j/13-.5),1.217,27.835,.463,0xd5be9e)
      box(x+col*.349,30.66,z,2.515,.517,w+1.373,brass,R)
    }
    const end=sign<0?245.44:581.56
    for(let i=0;i<16;i++){
      const x=-381+i*6.8
      column(x,3,end+sign*2,1.427,1.361,dark)
      column(x,25.572,end+sign*2,1.327,1.158,white)
    }
    for(let k=0;k<9;k++)box(-330,0,end+sign*(9.654+.527*k),118+k*.472,2.971-.319*k,.569,stone)
    for(const k of both)box(-330+k*54.44,3,end+sign*1.132,3.231,23.752,6.611,stone)
    box(-330,29.838,end+sign*1.717,121.217,.543,10.217,brass,R)
    for(let k=-8;k<=8;k++)column(-330+k*6.8,30.381,end+sign*5.568,.063,5.979,stone)
    for(let j=0;j<13;j++)box(-456.964,2.498,414+sign*(13.221+3.722*j),1.014,27.63,.246,0xd4bd9b)
  }
  for(const h of [3.96,10.81,17.88,24.001,29.813])box(-457.143,h,414,1.4,.437,124.566,stone)
  for(const z of [376.21,450.861]){
    box(-458.032,1.352,z,3.735,16.681,20.778,0xb59b78)
    screen(kit,-459.941,z,-half,17.932,5,1.519,15.352,9)
    box(-458.321,17.743,z,6.411,.913,22.774,stone)
    for(let k=0;k<7;k++)box(-460.977-k*.473,0,z,.529,1.529-.206*k,21.943,stone)
    for(let k=-3;k<=3;k++)column(-460.435,1.515,z+k*3.234,.436,16.228,white)
  }
  for(const [x,z,y,w,d] of [[-399,360.6,31.293,29,7],[-416,468.661,31.309,44,9],[-365,345.1,31.32,26,8]]){
    box(x,y,z,w,.741,d,0x726d61,R)
    for(let i=0;i<7;i++)box(x+w*(i-3)/7,y+.741,z,w/9,.741,d*.816,0xa8a9a2,R)
  }
}

export function museum(kit,emblem){
  const {box,column,inscription}=kit
  const z0=411.085
  for(const [y,w,h,col] of [[30.669,7.025,1.256,stone],[34.842,8.583,1.371,white],
    [36.213,10.921,.821,0x7d5833],[37.034,11.853,.466,0xb28a5c],
    [37.5,10.442,1.241,stone],[38.741,11.045,.554,0xecdfc8]])
    box(257.5,y,z0,w,h,87.449,col,y>36?R:B)
  for(let j=0;j<12;j++){
    const z=369.56+j*7.55
    box(257.5,4,z,4.176,30.858,2.132,white)
    for(const [h,w,d,H,col] of [[4,4.73,2.674,1.152,0xaca79c],[5.152,4.468,2.439,.287,stone],
      [30.163,4.505,2.693,.506,stone],[34.307,5.216,2.658,.556,white]])
      box(257.5,h,z,w,H,d,col)
    box(268.681,31.251,z,18.211,.683,1.783,stone)
    box(278.171,4,z,2.46,27.927,1.762,stone)
    if(j<11)box(256.168,32.021,z+3.775,.648,2.742,.315,stone)
  }
  // In the west portal photograph the central device is flanked by
  // ten draped flags. The bilingual lettering is on the stone piers.
  // https://www.chnmuseum.cn/fw/zxhd/
  // https://zhuanlan.zhihu.com/p/574734352
  box(251.54,37.123,z0,1.21,1.332,28.724,0x8c271c)
  for(const side of both)for(let i=0;i<5;i++){
    const off=side*(2.063+i*2.418)
    const banner=[],rib=[]
    for(let j=0;j<18;j++){
      const p=(q,t)=>[250.951+.166*Math.sin(q*.913)-i*.094,37.251+t*(4.074+q/17*.913),
        z0+off+side*(q/17*2.702+.314*t)]
      banner.push([p(j,0),p(j+1,0),p(j+1,1),p(j,1)])
      const a=p(j,1),b=p(j+1,1)
      rib.push([a,b,[b[0],b[1]+.122,b[2]],[a[0],a[1]+.122,a[2]]])
    }
    kit.quads(banner,i%2?0xa81519:0xb5201e,B)
    kit.quads(rib,0xe5bb64,B)
    column(250.368,37.217,z0+off+side*2.614,.071,5.022,0xdaa741)
    column(250.368,42.239,z0+off+side*2.614,.154,.347,0xf2ca68)
  }
  emblem(250.027,39.987,z0,2.946,-half)
  for(let i=-5;i<=5;i++)if(Math.abs(i)>1)column(255.919,39.296,z0+i*7.514,.064,6.461,white)
  for(const z of [362.3,459.8]){
    for(const [y,w,h,d,c] of [[4,14.438,2.146,12.26,0xb0a99e],[27.24,14.336,.443,12.013,stone],
      [32.776,14.336,.549,12.355,stone],[33.325,13.743,4.399,11.699,white],
      [37.724,14.413,.603,12.632,stone],[38.327,13.192,2.636,11.587,white],
      [40.963,14.717,.531,12.764,stone],[41.494,15.087,.556,13.274,white]])
      box(257.5,y,z,w,h,d,c,y>39?R:B)
    for(let j=-5;j<=5;j++)box(250.764,39.411,z+j*.934,.331,.881,.416,0x9a927e)
    const joints=[]
    for(let j=0;j<24;j++){
      const y=6.269+j*.876
      joints.push([[250.924,y,z-5.61],[250.924,y,z+5.61],[250.924,y+.029,z+5.61],[250.924,y+.029,z-5.61]])
      for(let k=0;k<5;k++){
        const u=z-5.581+(k+.383+.411*(j%2))*2.236
        joints.push([[250.921,y,u],[250.921,y,u+.024],[250.921,y+.876,u+.024],[250.921,y+.876,u]])
      }
    }
    kit.quads(joints,0xafa38e,B)
    box(250.902,28.065,z,.116,4.646,11.373,white)
    inscription('中国国家博物馆',250.826,31.033,z,9.638,1.342,-half,'#5d4528','#e2ddcf')
    inscription('NATIONAL MUSEUM OF CHINA',250.825,29.413,z,9.516,.776,-half,'#493a29','#e2ddcf')
  }
  screen(kit,438.58,412,half,103.11,18,5.065,24.812,12)
  box(437.167,4,412,2.774,26.874,105.279,0xc0ad8e)
  for(const [x,z,w,d,y,nx,nz,color] of [[395,327,79,51,31,5,3,0x6f8650],[395,497,79,51,31,5,3,0x83975e],
    [329,329,34,78,43,5,10,0x63884e],[329,503,34,67,43,5,9,0x688751],
    [392.5,412.5,67,104,43,9,14,0x899164]]){
    box(x,y,z,w,.116,d,color,R)
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
      const u=x+w*((i+.5)/nx-.5),v=z+d*((j+.5)/nz-.5)
      if(u>371&&u<423&&v>381&&v<448)continue
      box(u,y+.115,v,1.317,.303,1.317,0xd0c8af,R)
    }
  }
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
    const x=385.483+11.661*i,z=397.342+11.398*j
    box(x,43.111,z,8.754,1.56,8.941,0x62625d,R)
    for(const k of both)column(x+k*2.134,44.671,z,1.748,.334,0x494b49,R)
    box(x,45.005,z,8.621,.283,.414,0xb6b2aa,R)
    box(x,43.945,z+5.131,10.942,.617,.661,0xb5b0a2,R)
  }
  for(let i=-3;i<=3;i++)box(332+i*3.389,48,414,.287,.38,39,stone,R)
  for(let j=-4;j<=4;j++)box(332,48.059,414+j*4.355,25,.376,.213,stone,R)
}
