import {turns,rotate,disc,lift,rect,helipad,tau} from './eastEnvelope.js'

// CVU 26846, https://www.skyscrapercenter.com/building/taikang-headquarters-building/26846
// Crown profile and separated spandrels: Commons 146531153 (March 2024).
function taikang(building){
  const m=building('泰康集团大厦',223.4,139,-6.1,.009,[26846,'taikang-headquarters-building',45])
  const bright=0xdee0dd, pewter=0x949d9f
  const quarter=[[28,-28],[28,-3],[25.8,-3],[25.8,3],[28,3]]
  const section=turns.flatMap(k=>quarter.map(([x,n])=>rotate([x,n,0],k)))
  m.wrap(rect(52,52),0,15,0x3f605d,1.75,5)
  const level=199.8/42
  m.wrap(section,15,214.8,0x7897a5,1.67,level)
  for(const k of turns){
    const band=(u,n,z,w,d,h,col,layer)=>{
      const [x,y]=rotate([u,-n,z],k)
      m.box(x,y,z,k%2?d:w,k%2?w:d,h,col,layer)
    }
    for(const s of [-1,1]){
      band(s*21.6,26,0,4.55,1.6,15,0xc0d1ca,'stone')
      for(let i=0;i<=42;i++){
        const y=14.55+i*level
        band(s*15.5,28.21,y,25,.66,.98,bright)
        band(s*15.5,28.54,y+.95,25.1,.16,.14,pewter)
      }
      band(s*2.95,26.9,15,.26,2.3,199.8,0x394e5d)
    }
    for(let j=0;j<=3;j++)band(j*1.5-2.25,25.91,15,.18,.22,199.8,0x38464d)
    for(let j=1;j<42;j++)band(0,25.99,15+j*level,5.96,.24,.33,0x576d7a)
    for(let i=0;i<4;i++)band(0,27+i*.65,.6-i*.15,15+i*.72,1,.14,pewter,'ground')
    band(0,27.5,4.7,16,4,.65,bright)
  }
  m.cap(lift(section,214.8),0x9da09e)
  const rim=disc(0,0,27.4,96)
  m.ring(lift(rim,214.8),lift(rim,223.4),0xc9cecb,'roof')
  for(const [x,n] of rim)m.box(x,n,214.8,.22,.22,8.6,pewter,'roof')
  const front=(x,y,d)=>[(27.72+d)*Math.sin(x/27.72),-(27.72+d)*Math.cos(x/27.72),216.45+y]
  m.letters('泰康',8.9,4.65,(x,y,d)=>front(x-1.8,y,d),0x203741)
  const motif=[[-7.6,2.8],[-4.9,5.35],[-2.6,3.05],[-4.8,.2]]
  for(const i of turns){
    m.beam(front(...motif[i],.13),front(...motif[(i+1)%4],.13),1.06,.38,0x158b80,'metal',[0,-1,0])
  }
  m.solid(disc(0,0,24.95,72),214.8,5.5,0x686e70,'roof')
  for(let i=0;i<18;i++){
    const a=tau*i/18,x=20*Math.cos(a),n=20*Math.sin(a)
    m.box(x,n,220.3,4,4,1.45,0xc6c8c4,'roof')
    m.solid(disc(x,n,1.65,12),221.75,.24,0x697577,'roof')
  }
  helipad(m,0,0,220.3,14.8)
  m.finish()
}

// OSM 1022407217 includes paved manoeuvring area along its north side.
// Use only the bright canopy in Beijing-3 for the roof. The exposed frame
// appears in Commons 100035414. Vertical spacing is an estimate.
function parking(building){
  const m=building('中信大厦南侧立体停车库',13.2,10.5,89.2,.003,null,6)
  const steel=0x8c9596, light=0xd1d3cf, dark=0x465458
  m.box(0,0,.09,136,48,.12,0x73797a,'ground')
  m.box(0,0,.21,130,40,11.94,dark)
  for(let i=0;i<=4;i++){
    const y=.21+2.99*i
    m.box(0,0,y,133,43,.37,steel)
    for(const s of [-1,1]){
      m.box(0,s*21.53,y+.45,133,.27,.15,light)
      m.box(s*66.54,0,y+.45,.2,43,.15,light)
      if(i===4)continue
      for(let j=-10;j<10;j++){
        const x=j*6.6
        if(j%3===0){
          for(const k of [0,1])m.beam([x+6.6*k,s*21.3,y+.2],[x+6.6*(1-k),s*21.3,y+3.04],.18,.18,light)
        }
      }
    }
  }
  for(let i=-10;i<=10;i++)for(const s of [-1,1]){
    m.box(i*6.6,s*21.31,.21,.35,.45,12.5,light)
    if(Math.abs(i)<4)m.box(s*66,i*6.8,.21,.43,.35,12.5,light)
  }
  m.box(0,0,12.68,134,44,.27,0xe0dfd8,'roof')
  for(let i=-32;i<=32;i++){
    m.box(i*2,0,12.95,.12,44,.12,light,'roof')
  }
  for(let i=-2;i<=2;i++)m.box(0,i*9.6,12.95,134,.27,.25,0xc2c1bb,'roof')
  m.finish()
}

// The paired lawns and zigzag paths are visible in both 2025 acquisitions.
function garden(ctx,building){
  const m=building('国贸中心绿地',0,11,-16)
  const trees=[]
  const [x,z]=ctx.xy(116.46,39.91)
  m.box(0,0,.055,131,83,.035,0xbab8af,'ground')
  for(const s of [-1,1]){
    m.box(39*s,0,.09,47,77,.05,0x667555,'green')
    for(const a of [-1,1]){
      m.box(6*s,a*21,.09,9,29,.05,0x627858,'green')
      m.beam([s*11,a*5,.18],[s*43,a*35,.18],2.6,.06,0xc5c1b7,'ground')
      m.beam([s*11,a*17,.19],[s*62,a*17,.19],1.7,.06,0xc3beb7,'ground')
      m.beam([s*43,a*35,.18],[s*62,a*35,.18],1.9,.06,0xc3beb7,'ground')
      for(let i=0;i<3;i++)m.box(s*7,a*(10+9*i),.14,11,.97,.24,0xc2b696,'ground')
    }
    for(let i=0;i<9;i++){
      for(const u of [6,56]){
        trees.push([x+11+s*u,.14,z+16-(i-4)*8,4.8+1.5*Math.cos(i+u),2.37])
      }
    }
  }
  ctx.trees(trees)
  m.finish()
}

export function south(ctx,building){
  taikang(building)
  chinaLife(building)
  parking(building)
  garden(ctx,building)
}

// WGS84 footprint OSM 764434361. CVU lists 39 storeys and 189 m, vs
// the rounded map height of 190 m.
// https://www.skyscrapercenter.com/building/china-life-financial-center/44661
// Commons 154839778 shows the raised south-east crown. The plan offset and
// service roof follow Beijing-3, the bronze fins are visible on 146531153.
function chinaLife(building){
  const m=building('中国人寿金融中心',189,245.8,-14.8,.006,[44661,'china-life-financial-center',39])
  const bronze=0x8d6957,shadow=0x252e38,step=4.5
  const wings=[[-10.25,3.4,176.5],[10.25,-3.4,189]]
  m.wrap(rect(39,65),0,10.5,0x354853,1.62,5.25)
  m.wrap(rect(5,47),10.5,176,0x3d4e5a,1.6,step)
  m.cap(lift(rect(5,47),176),0x6d7580)
  for(const [x,n,top] of wings){
    const w=18.2,d=68.2
    const shell=rect(w,d,x,n), tall=top===189
    const floorTop=tall?177:172.5
    m.wrap(shell,10.5,top,0x2c4353,1.5,step)
    for(const k of turns){
      const long=k%2===1,len=long?d:w,offset=(long?w:d)/2
      if((x<0&&k===1)||(x>0&&k===3))continue
      const bars=long?16:5
      for(let j=0;j<=bars;j++){
        const [u,v]=rotate([len*(j/bars-.5),-offset-.21,0],k)
        m.box(x+u,n+v,0,long?.61:.45,long?.45:.61,top,j===0||j===bars?shadow:bronze)
      }
      for(let z=10.5;z<floorTop;z+=step){
        const [u,v]=rotate([0,-offset-.11,0],k)
        m.box(x+u,n+v,z,long?.34:w,long?d:.34,1.22,shadow)
        m.box(x+u,n+v,z+1.23,long?.5:w,long?d:.5,.15,bronze)
      }
    }
    m.ring(lift(rect(w+.8,d+.8,x,n),floorTop),lift(rect(w+.8,d+.8,x,n),top),shadow)
    m.cap(lift(shell,top-1.53),0x6e7477)
    for(let i=-3;i<=3;i++){
      m.box(x,n+i*7.8,top-1.53,10.4,7,1.23,0x5e6466,'roof')
      if(tall){
        m.box(x,n+i*7.8,top-.28,9.4,6.3,.07,0x89827d,'roof')
      }else{
        m.solid(disc(x,n+i*7.8,2.69,16),top-.3,.2,0x454f51,'roof')
      }
    }
    if(!tall)continue
    for(const k of [0,1]){
      const at=(u,h,t=0)=>{
        const [a,b]=rotate([u+(k===1?-18.9:0),-(k?9.1:34.1)-.68-t,h],k)
        return [x+a,n+b,h]
      }
      m.letters('中国人寿',10.9,2.64,(u,v,t)=>at(u-3.52,183+v,t),0xe5eae5)
      m.letters('CHINA LIFE',10.9,1.42,(u,v,t)=>at(u-3.52,181.02+v,t),0xd9e5e7)
      for(let j=0;j<24;j++){
        const pt=i=>at(-6.13+1.79*Math.cos(i*tau/24),183.07+1.79*Math.sin(i*tau/24),.16)
        m.beam(pt(j),pt(j+1),.64,.3,0x26b994,'metal',rotate([0,-1,0],k))
      }
    }
  }
  m.box(0,-35,6.7,17.5,10,.89,0x89939a)
  m.finish()
}
