import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {serviceRoom,tiledRange} from './westMoatSouth.js'

// 中山公园音乐堂 · © OpenStreetMap contributors, ODbL. Palace metres.
// gardens7/-1_0 #125: 149216919, BJ-3 June / December 2025, 1_-1_0.
// Two independent arcs. Use the mapped lobby outline for the five bays
// and the roof image to separate the fan, stage house and stepped wings.
// https://www.fcchbj.com/ (entrance photograph)
// https://cdn.polyt.cn/jpg/2023-03-29/f59e6bd0e85299d05289499b23807e17.jpg
// https://s.visitbeijing.com.cn/gallery/5218
// https://www.meipian.cn/5izvxg8i (three middle bays, grilles and canopy)
// https://www.visitbeijing.com.cn/article/47Ql0D3Izau (rear elevation)
// http://www.2ent.cn/yltx/2018/1101/2465.html
// https://www.zhongshan-park.cn/guide.html
// Use 18.5 m for the principal parapet. Secondary heights, offsets,
// glazing, concealed parts and roof equipment are inferred.
const B='building',R='roof',W='wall',P='road'
const {PI,cos,sin,hypot}=Math
const plaster=0xe3d3be,cream=0xf4e8d2,trim=0x938271,rose=0xbe957a
const bronze=0xb69556,brass=0xddbc75,smoke=0x183036,rim=0x829a9c
const pale=0xc5bbad,wood=0x70301f,lacquer=0x1a5141

// Raised letter faces, from polylines in a square glyph field. The
// backing is offset from the face so the roof sign is also legible in
// silhouette. These are simplified approximations of the brush forms.
function letters(g,paths,n,z,size,colour,shadow){
  for(const [thickness,...points] of paths){
    for(let i=2;i<points.length;i+=2){
      const a=points[i-2],b=points[i-1],u=points[i],v=points[i+1]
      const r=thickness*.5/hypot(u-a,v-b)
      const q=(b-v)*r,t=(u-a)*r
      const p=(x,y,d)=>[(x-5)*size*.1,n+d,z+(10-y)*size*.1]
      const edge=d=>[p(a+q,b+t,d),p(u+q,v+t,d),p(u-q,v-t,d),p(a-q,b-t,d)]
      const lo=edge(0),hi=edge(.046)
      g.quad('plain',lo,colour,B)
      g.quad('plain',hi,shadow,B)
      for(let j=0;j<4;j++)g.quad('plain',[lo[j],lo[(j+1)%4],hi[(j+1)%4],hi[j]],shadow,B)
    }
  }
}

const sign=[
  [[1,4,.1,5.4,1.6],[.87,1.5,2.4,8.3,1.9],[.79,2.8,2.4,4,4.6],
    [.88,6.7,2.2,5.4,4.7],[.81,.5,5.3,3.1,4.9,9.6,4.4],
    [.87,2.9,5.5,3.1,9.6,7.2,9,7.3,5.5,2.9,5.9],[.61,3.2,7.47,7,7.14]],
  [[1,7.6,.65,5,1.94,2.76,2.32,1.85,5.46,4.41,5.03,8.98,4.67],
    [.99,5.58,2.6,5.24,8.98,4.65,9.62,3.05,8.7],
    [.84,3.71,6.21,2.53,7.71,.39,8.98],[1,6.51,6.14,8.15,7.14,9.64,8.91]],
  [[.86,4.96,.07,5.12,2.85],[.84,1.53,1.19,3.25,2.44],[.88,8.17,.75,6.64,2.49],
    [.79,.45,4.63,1.17,2.99,9.51,2.52,8.53,4.14],
    [.69,3.01,3.64,3.22,5.87,6.68,5.5,7.02,3.67,3.13,4.16],
    [.92,5.04,5.74,5.25,9.3],[.68,2.04,7.6,8.29,7.01],[.91,.74,9.55,9.43,9.1]]
]

const start=.393,angle=.1548,radius=50.53
const lobbyPoint=(t,r=radius)=>[-133.52-r*cos(t),-306.56-r*sin(t)]
const lobbyFrame=(shop,i)=>frame(shop,...lobbyPoint(start+angle*i,radius*cos(angle/2)),start+angle*i-PI/2)
function glassBay(g,i,w){
  const {block,band,quad}=g,mid=i>0&&i<4
  const high=10.86
  // The outer two bays extend to the pavement. Three separate sets of
  // bronze doors are recessed beneath the central glass canopy.
  block('plain',0,.93,.224,w+.09,1.58,11.91,smoke,W)
  const xcuts=[-w/2,-2.58,-1.92,-1.46,1.46,1.92,2.58,w/2]
  const zcuts=mid?[4.284,5.99,8.42,high]:[.261,2.78,5.99,8.42,high]
  for(let j=1;j<xcuts.length;j++){
    const x=xcuts[j-1],u=xcuts[j]
    for(let k=1;k<zcuts.length;k++){
      const base=zcuts[k-1],top=zcuts[k]
      const tone=top===high?0x386477:base>=5?0x264c59:base>2?0x193f47:0x153035
      band('plain',[x,.073,base],[u,.073,base],top-base,tone,B)
      if((j===2||j===6||j===4)&&top>5){
        const a=x+(u-x)*.213
        quad('plain',[[a,.066,base],[a+.094,.066,base],[a+.32,.066,top],[a+.18,.066,top]],
          top>9?0x436a7a:0x294953,B)
      }
    }
    if(j!==7)block('plain',u,.031,zcuts[0],.095,.139,high-zcuts[0],rim,B)
  }
  for(const k of signs){
    for(const [x,span,h] of [[2.26,.648,6],[2.26,.648,9.47],[3.128,1.102,7.12]]){
      block('plain',x*k,.021,h,span,.137,.084,rim,B)
    }
    for(let j=0;j<4;j++){
      block('plain',k*3.314,-.16,8.273+j*.53,1.328,.566,.092,plaster,B)
      block('plain',k*3.314,-.443,8.256+j*.53,1.341,.036,.059,trim,B)
    }
    // Chamfered cheeks between round piers and projecting lintels.
    const x=2.653*k,y=3.819*k
    quad('plain',[[x,-.311,10.82],[y,.164,10.82],[y,.164,12.408],[x,-.311,12.408]],plaster,B)
  }
  for(const h of [5.99,8.42])block('plain',0,.028,h,2.91,.154,.086,rim,B)
  block('plain',0,.163,10.811,5.32,.958,1.613,cream,B)
  for(const k of [-1.643,0,1.643])block('plain',k,-.321,10.823,.023,.024,1.562,0xcabfac,B)
  block('plain',0,.393,12.424,5.327,1.44,.119,plaster,B)
  if(!mid)return
  for(const k of signs){
    const x=k*.891
    block('plain',x,-.132,.247,1.749,.164,3.163,0x102125,B)
    block('plain',k*1.791,-.178,.247,.143,.235,3.239,bronze,B)
    block('plain',k*.046,-.203,.247,.079,.185,3.14,bronze,B)
    block('plain',x,-.25,.247,1.683,.048,.172,bronze,B)
    block('plain',k*.192,-.328,1.03,.057,.077,.982,brass,B)
    for(const h of [1.12,1.91])block('plain',k*.192,-.277,h,.06,.111,.05,bronze,B)
    block('plain',x,-.238,2.31,.37,.025,.226,0xc4aa61,B)
    block('plain',k*2.71,-.169,.239,1.671,.29,4.027,0x223131,B)
    block('plain',k*2.71,-.337,1.184,1.066,.068,1.688,bronze,B)
    block('plain',k*2.71,-.386,1.237,.963,.039,1.58,[0xcabda2,0x5d7678,0x6c4341][i-1],B)
    block('plain',k*2.71,-.413,2.082,.82,.03,.049,cream,B)
  }
  block('plain',0,-.139,3.414,3.651,.214,.133,bronze,B)
  block('plain',0,-.134,3.554,2.14,.239,.403,cream,B)
  block('plain',0,-1.28,4.086,w+.373,2.676,.16,0x5c7776,R)
  block('plain',0,-2.619,4.069,w+.397,.108,.207,bronze,R)
  for(const s of [-1,0,1])block('plain',s*w/3,-1.33,3.986,.076,2.523,.1,bronze,B)
  for(const s of signs)block('plain',s*.527,.061,12.543,.046,.063,1.055,0x7b655d,B)
  letters(g,sign[i-1],-.123,12.492,1.759,0xa91e29,0x6c2825)
}

function lobby(shop){
  const half=radius*sin(angle/2)
  for(let i=0;i<5;i++){
    const f=lobbyFrame(shop,i+.5)
    glassBay(f,i,2*half)
    // Split the slabs into radial sectors to keep the joints closed.
    const sector=(v,d,h)=>[[i,v],[i+1,v],[i+1,d],[i,d]].map(([j,r])=>[...lobbyPoint(start+j*angle,r),h])
    shop.quad('plain',sector(radius,31.34,12.074),0xb4917c,R)
    shop.quad('slab',sector(radius-.56,radius+4.91,.238),pale,P,5.16,3.96)
    shop.quad('slab',sector(radius+4.91,radius+6.66,.141),0xd4c9b9,P,5.75,1.66)
    shop.quad('court',sector(radius+6.66,radius+10.84,.073),0xd6cbb7,P,6.56,3.16)
    for(let k=0;k<5;k++){
      const p=t=>[...lobbyPoint(start+(i+t)*angle,radius+4.91),.135]
      shop.band('plain',p(k/5),p((k+1)/5),.103,0xb1a697,P)
    }
    if(i===0||i===4){
      const a=start+(i?5:0)*angle
      const p=lobbyPoint(a,31),q=lobbyPoint(a)
      shop.band('plain',[...p,.115],[...q,.115],11.96,plaster,W)
      for(let j=1;j<14;j++){
        const x=lobbyPoint(a,31+j*1.38)
        shop.drum('plain',...x,.115,.026,.026,11.954,trim,W,5)
      }
      for(let j=1;j<=8;j++)shop.band('plain',[...p,j*1.324],[...q,j*1.324],.033,trim,W)
    }
  }
  for(let i=0;i<=5;i++){
    const a=start+i*angle
    const [x,n]=lobbyPoint(a)
    shop.drum('plain',x,n,.207,.588,.557,13.187,cream,B,24)
    for(let j=0;j<11;j++)shop.drum('plain',x,n,.377+j*1.223,.604-.003*j,.604-.003*j,.035,0xbfb7a7,B,24)
    shop.drum('plain',x,n,13.394,.58,.57,.099,pale,R,24)
    if(i>0&&i<5){
      const f=frame(shop,...lobbyPoint(a,radius+2.634),a-PI/2)
      f.block('plain',0,0,.238,.153,.203,4.414,bronze,B)
      f.block('plain',0,0,4.652,.196,.226,.088,brass,B)
      f.block('plain',0,1.21,3.977,.142,2.53,.148,bronze,B)
    }
  }
}

// Pale vertical piers, narrow paired lights and an overhanging upper
// course continue around the unglazed part of the auditorium. Keep the
// stage tower and the shallow backstage roof as independent volumes.
function auditorium(shop){
  const {block,quad,band,face}=shop
  const arc=Array.from({length:17},(_,i)=>{
    const a=.067+i*.0804
    return [-118.98-56.31*cos(a),-287.73-56.31*sin(a)]
  })
  const sides=[...arc,[-118.03,-331.26],[-118.09,-314.54],[-140.22,-291.49]]
  const hub=[-146.12,-313.32,18.182]
  for(const [i,p] of sides.entries()){
    const q=sides[(i+1)%sides.length],dx=q[0]-p[0],dn=q[1]-p[1]
    const w=hypot(dx,dn)
    const f=frame(shop,(p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(dn,dx))
    const curve=i<16,lower=curve&&i>=6&&i<14?11.9:.087
    band('plain',[...p,.038],[...q,.038],18.25,0xd5bda4,W)
    face('plain',[hub,[...p,18.182],[...q,18.182]],0xae806a,R)
    f.block('plain',0,-.09,16.927,w+.083,.736,1.562,0xcbb29a,W)
    f.block('plain',0,-.086,18.461,w+.123,.825,.096,0xd4bea7,R)
    const count=curve?1:Math.round(w/4.57),bay=w/count
    for(let k=0;k<count;k++){
      const x=(k+.5-count/2)*bay
      f.block('plain',x-bay*.5,-.469,16.94,.039,.027,1.518,trim,W)
      for(const s of signs){
        const u=x+s*(bay*.5-.376)
        f.block('plain',u,-.039,lower,.507,.155,16.926-lower,smoke,B)
        for(let j=1;j<=10;j++){
          const z=16.912-1.33*j
          if(z>lower)f.block('plain',u,-.134,z,.523,.046,.063,trim,B)
        }
      }
      f.block('plain',x,-.091,lower,bay-1.27,.287,16.926-lower,0xe2c9b3,W)
      for(let j=1;j<=22;j++){
        const z=16.928-.73*j
        if(z>lower)f.block('plain',x,-.242,z,bay-1.27,.021,.017,0xbc9f88,W)
      }
      f.block('plain',x,-.241,lower,.02,.022,16.925-lower,0xbfa793,W)
    }
  }
  // Distinct red lettering is visible from the altar on the north.
  for(let j=0;j<3;j++){
    const f=frame(shop,-150.71-7.681*j,-291.43,PI)
    letters(f,sign[j],-.183,18.729,2.036,0xa82426,0x782b29)
    for(const s of signs){
      f.block('plain',s*.447,0,18.48,.071,.075,1.486,0x605a53,B)
      f.quad('plain',[[s*.447,0,19.45],[s*.447,1.48,18.189],
        [s*.447,1.565,18.189],[s*.447,0,19.552]],0x5f5953,B)
    }
  }
  // The dark square sits diagonally across the brick-coloured roof.
  const roof=frame(shop,-141.82,-311.14,PI/4)
  roof.block('plain',0,0,18.155,11.84,12.43,1.13,0x8b8378,R)
  roof.block('plain',0,0,19.285,11.36,12.051,.297,0x696561,R)
  roof.block('plain',0,0,19.582,10.93,11.57,.127,0x9c796b,R)
  for(const s of signs){
    roof.block('plain',5.654*s,0,19.517,.311,12.347,.37,pale,R)
    roof.block('plain',0,s*6.02,19.517,11.28,.305,.37,pale,R)
  }
  for(let j=-3;j<=3;j++)roof.block('plain',j*1.48,0,19.71,.043,11.49,.047,trim,R)
  const step=frame(shop,-127.66,-303.09,PI/4)
  step.block('plain',0,0,.061,12.01,17.49,15.53,plaster,W)
  step.block('plain',0,0,15.59,12.12,17.57,.29,0xb18a76,R)
  for(const s of signs){
    step.block('plain',5.956*s,0,15.88,.185,17.604,.374,pale,R)
    step.block('plain',0,8.716*s,15.88,11.794,.168,.374,pale,R)
  }
  block('plain',-128.02,-299.19,.054,22.266,15.076,8.64,0xd4bead,W)
  block('plain',-128.02,-299.19,8.694,22.331,15.089,.207,0xaf8d7d,R)
  for(let i=0;i<8;i++){
    const x=-137.44+2.658*i
    for(let k=0;k<2;k++)block('plain',x,-291.59,1.6+k*3.777,1.871,.127,2.214,smoke,B)
  }
  block('plain',-122.56,-329.446,.051,10.42,45.349,7.817,plaster,W)
  block('plain',-122.56,-329.446,7.868,10.493,45.382,.227,0xaa8576,R)
  for(let i=0;i<13;i++)block('plain',-117.29,-308.88-i*3.379,4.905,.165,2.019,1.723,smoke,B)
  block('plain',-135.23,-348.58,.046,25.14,22.858,7.652,0xd4bda8,W)
  block('plain',-135.23,-348.58,7.698,25.314,22.912,.281,0xb58c74,R)
  block('plain',-135.23,-359.92,7.979,25.32,.269,.277,plaster,R)
  for(let j=-3;j<=3;j++){
    for(let k=0;k<2;k++){
      const x=-135.23+j*3.333,h=1.147+k*3.684
      block('plain',x,-360.029,h,2.477,.088,1.89,0x4a5758,B)
      block('plain',x,-360.078,h,.085,.081,1.89,trim,B)
    }
  }
  serviceRoom(shop,-141.98,-364.57,19.06,7.14,-.014,4.23,0x969597)
  serviceRoom(shop,-124.91,-367.37,13.42,14.39,PI/2-.012,4.18,0x9d9892)
  for(let k=0;k<4;k++){
    const z=-341.62-2.91*k
    block('plain',-119.84,z,8.095,2.629,2.461,.743,0xd9d2c4,R)
    shop.drum('plain',-119.84,z,8.838,.913,.884,.086,0x757472,R,12)
  }
}

// Grey barrel tiles. For the two open gables of 投壶亭 trim out the
// opposite arm to the common valley. Only the higher surface survives.
function tileRoof(g,w,d,h,rise,cross=false,colour=0x74726e){
  const {grid,block,band,quad}=g,b=d/2,a=w/2,hip=cross?0:.813*b
  const top=(t,u)=>h+rise*t*(.578+.422*t)+.278*(Math.abs(u)/a)**9*(1-t)**2
  for(const k of signs){
    for(const end of cross?[false]:[false,true]){
      const half=end?b:a,N=4*Math.round(half*2/.311)
      for(const s of cross?signs:[1]){
        const rows=[]
        for(let j=0;j<=7;j++){
          const t=j/7,limit=end?b*(1-t):a-hip*t,row=[]
          for(let i=0;i<=N;i++){
            const u=cross?s*Math.max(b*(1-t),a*i/N):Math.max(-limit,Math.min(limit,half*(2*i/N-1)))
            const x=end?k*(a-hip*t):u,n=end?u:k*b*(1-t)
            const z=top(t,x)+[0,.017,.078,.017][i%4]
            row.push([[x,n,z],(u+half)/2.49,t*hypot(b,rise)])
          }
          rows.push(row)
        }
        grid('clay',rows,colour,R)
        const point=u=>[end?k*a:u,end?u:k*b,top(0,end?a:u)]
        const l=cross?s*b:-half,r=cross?s*a:half
        for(let j=0;j<16;j++)band('plain',point(l+(r-l)*j/16),point(l+(r-l)*(j+1)/16),-.246,wood,R)
      }
    }
    for(const s of signs){
      const curve=(j,u=0,v=0)=>{
        const t=j/7,x=k*(a-hip*t+u)
        return [x,s*(b*(1-t)-u),top(t,k*(a-hip*t))+v]
      }
      for(let j=0;j<7;j++){
        quad('plain',[curve(j,-.113,.063),curve(j+1,-.113,.063),curve(j+1,0,.274),curve(j,0,.274)],0x605d5b,R)
        quad('plain',[curve(j,.117,.073),curve(j+1,.117,.073),curve(j+1,0,.274),curve(j,0,.274)],0x807a72,R)
        if(cross)band('plain',curve(j),curve(j+1),-.308,0xa34b3c,R)
      }
    }
  }
  block('plain',0,0,h+rise-.069,w-hip*2+.25,.318,.337,0x686361,R)
}

// #112. The park describes the 1915 cruciform plan and joined roofs.
// https://www.zhongshan-park.cn/scenic_spot_detail/211.html
// http://www.sohu.com/a/396943271_99896106
// http://www.163.com/dy/article/H55LH97T0524D374.html
function pavilion(shop){
  const g=frame(shop,-96.81,-342.69,-.018)
  for(const turn of [0,PI/2]){
    const f=frame(g,0,0,turn),w=turn===0?13.72:15.69,a=w/2-.673
    f.block('slab',0,0,.067,w-.304,6.26,.338,0xafa89d,B,1.126)
    tileRoof(f,w,6.416,4.539,1.217,true)
    for(const s of signs){
      f.block('tie',s*a,0,3.716,.32,5.288,.515,0xc3ede2,B,1.84)
      f.block('plain',s*a,0,4.191,.39,5.51,.089,0x9c3527,B)
      f.band('lattice',[s*a,-2.351,3.041],[s*a,2.351,3.041],.644,0xa5bd91,B,3)
      f.block('plain',s*a,0,2.979,.159,4.747,.096,wood,B)
      f.block('plain',s*a,0,4.189,.216,.207,1.41,lacquer,B)
      for(const k of signs){
        const x=s*a,n=k*2.483
        f.drum('plain',x,n,.405,.203,.183,.214,pale,B,10)
        f.drum('plain',x,n,.619,.156,.146,3.439,0x134c39,B,12)
        f.block('tie',s*(a+2.483)/2,n,3.727,a-2.4,.341,.429,0xd0d2b1,B,1.727)
        f.band('lattice',[s*2.517,n,3.024],[s*a,n,3.024],.613,0xc09266,B,3)
        f.block('base',s*(a+2.483)/2,n,.405,a-2.547,.419,.49,0x99948b,B,1.433)
        f.block('plain',s*(a+2.483)/2,n,.895,a-2.533,.478,.111,0xb4ad9d,B)
        if(turn===0){
          f.drum('plain',s*2.483,n,.405,.186,.171,.227,pale,B,10)
          f.drum('plain',s*2.483,n,.632,.162,.148,3.756,0x134c39,B,12)
        }
      }
      f.block('slab',s*(a+.69),0,.073,.557,2.68,.171,pale,'road',1.333)
      for(let j=-9;j<=9;j++){
        const n=j*.302,z=4.309+1.193*(1-Math.abs(n)/3.21)**1.36
        f.block('plain',s*(a+.221),n,z,.784,.108,.103,wood,R)
      }
    }
  }
}

// #110. 来今雨轩. 1915 tea house, green casement lights, ochre brick,
// covered porch, painted ties and the stone in the courtyard.
// https://www.zhongshan-park.cn/scenic_spot_detail/213.html
// https://news.bjd.com.cn/2023/05/19/10435726.shtml
// https://www.visitbeijing.com.cn/article/4ISsPw9ntPM
// https://m.thepaper.cn/newsDetail_forward_30224445
const teaSign=[
  [[.65,1,1,1.16,7,4.71,6.66,4.85,1.54,1,1.92],[.74,.25,4.1,5.6,3.84],
    [.69,2.8,.21,2.95,9.81],[.61,.15,8.31,5.13,7.58],[.67,5.6,1.32,9.65,.96],
    [.75,5.19,4.42,9.79,4.22],[.77,7.57,1.15,7.41,9.61]],
  [[.74,.4,1.46,9.64,1.04],[.68,1.21,9.12,1.06,3.39,8.73,3.23,8.38,9.36,7.08,8.87],
    [.65,5,1.3,4.94,9.46],[.59,2.27,4.66,3.88,5.46],[.62,6.21,4.52,7.66,5.26],
    [.65,2.28,6.69,3.64,7.49],[.66,6.03,6.66,7.59,7.45]],
  [[.81,.4,5.16,3.44,2.36,4.84,.39,7.71,3.21,9.66,4.15],
    [.78,4.09,3.52,5.41,4.64],[.83,2.32,6.03,7.25,5.65,4.35,9.51]],
  [[.71,.9,2.99,9.36,2.52],[.71,5.16,.19,4.88,9.65],[.73,4.78,3.54,2.96,6.6,.56,8.69],
    [.74,5.14,3.73,7.12,6.77,9.55,8.49],[.62,2.11,4.14,1.21,6.34],
    [.61,7.44,4.21,8.7,5.88]]
]
function teahouse(shop){
  const g=frame(shop,-98.94,-402.85,-.011)
  const {block,drum,band}=g
  block('base',0,0,.083,25.68,15.68,.649,pale,B,1.643)
  block('plain',0,1.057,.732,24.71,12.356,4.321,0xc97f4c,W)
  block('base',0,1.056,.732,24.746,12.446,.567,0xd69868,W,1.393)
  block('plain',0,-6.298,.712,25.69,3.061,.136,0xcabfaf,B)
  for(let j=0;j<4;j++)block('slab',0,-8.036-.378*j,.067,4.461,.408,.775-.18*j,pale,P,1.321)
  for(let j=-3;j<=3;j++){
    const x=j*3.385,door=j===0,b=door?.855:1.53
    block('plain',x,-5.184,b,2.464,.167,4.305-b,lacquer,B)
    for(const s of signs){
      const a=x+s*.561
      band('plain',[a-.503,-5.283,door?1.88:1.689],[a+.503,-5.283,door?1.88:1.689],
        door?1.493:1.681,0x263934,B)
      band('plain',[a-.493,-5.283,3.528],[a+.493,-5.283,3.528],.581,0x374943,B)
      block('plain',a,-5.314,1.888,.057,.062,2.238,lacquer,B)
      if(door){
        block('plain',a,-5.293,1.046,.839,.093,.697,0x205342,B)
        drum('plain',s*.131,-5.364,1.89,.051,.056,.191,brass,B,8)
      }
    }
    if(!door)block('plain',x,-5.281,1.433,2.611,.319,.103,0xcab99a,B)
    for(const s of signs){
      const n=s*7.287
      if(j<0)continue
      for(const k of signs){
        const u=k*(j+.5)*3.385
        drum('base',u,n,.817,.225,.205,.214,pale,B,10)
        drum('plain',u,n,1.031,.148,.135,3.454,0xa4482e,B,14)
        block('tie',u,n,4.442,.331,.397,.531,0xc6bf9b,B)
      }
    }
  }
  for(const s of signs){
    block('tie',0,s*7.292,4.412,24.502,.374,.497,0xe9dcac,B,3.297)
    block('plain',0,s*7.302,4.321,24.607,.354,.092,lacquer,B)
    block('plain',0,s*7.352,4.909,24.668,.416,.111,0x782821,B)
    for(let j=-38;j<=38;j++)block('plain',j*.324,s*7.582,5.022,.119,1.253,.123,j%2?lacquer:wood,R)
  }
  tileRoof(g,26.685,16.56,5.295,2.962)
  block('plain',0,-6.23,3.646,3.229,.153,.985,0x402d22,B)
  block('plain',0,-6.319,3.683,3.108,.059,.905,0x211e1a,B)
  for(let j=0;j<4;j++)letters(frame(g,(j-1.5)*.715,0,0),teaSign[j],-6.371,3.823,.579,0xe9c37a,0x7e6138)
  for(const s of signs)for(const x of [5.017,8.497]){
    drum('plain',x*s,-7.24,3.99,.033,.033,.384,bronze,B,6)
    for(const [z,r,q,h,c] of [[3.291,.116,.143,.137,bronze],[3.428,.14,.396,.193,0xc42a1d],
      [3.621,.396,.408,.29,0xdc3823],[3.911,.408,.16,.17,0xc22a18],[4.081,.171,.169,.082,brass]]){
      drum('plain',x*s,-7.24,z,r,q,h,c,B,16)
    }
  }
  block('court',0,-23.37,.066,28.227,28.75,0,0xcfc3b5,'ground',1.027)
  block('base',0,-22.701,.066,2.757,2.28,.581,pale,B,1.038)
  block('slab',0,-22.701,.647,2.968,2.504,.167,0xded6c6,B)
  // Irregular rock with two separate crests and a notch. Offset each
  // section to keep the sides from tapering like a turned pedestal.
  for(const sections of [
    [[0,0,.814,.769],[.13,.01,1.001,.986],[-.162,.074,1.297,.791],
      [-.34,.145,1.612,.587],[-.231,.087,1.758,.361],[.149,.171,1.974,.424],
      [.342,.126,2.331,.513],[.293,.05,2.556,.278],[.087,.127,2.741,.054]],
    [[.391,-.176,1.101,.486],[.687,-.151,1.407,.323],[.762,.141,1.679,.198],
      [.573,.283,1.797,.187],[.362,.38,2.04,.033]],
    [[-.692,.12,.903,.264],[-.845,.014,1.309,.183],[-.714,.067,1.788,.144],[-.8,.12,2.09,.026]]
  ]){
    const ring=(i,j)=>{
      const [x,n,h,r]=sections[i],a=2*PI*j/9,q=r*(.86+.21*sin(j*4.97+i*1.75))
      return [x+cos(a)*q,n-22.701+sin(a)*q*.696,h+q*.15*sin(j*4.41+i*3.76)]
    }
    for(let i=1;i<sections.length;i++)for(let j=0;j<9;j++){
      const p=ring(i-1,j),q=ring(i-1,j+1),a=ring(i,j),b=ring(i,j+1)
      g.face('plain',[p,q,b],0xb6b0a5,B)
      g.face('plain',[p,b,a],0xbcb9b1,B)
    }
  }
}

// 468870447 / 468870445. Preserve the shallow slot between the two hips
// and the recess of the southern wall. Roof heights are estimated.
function rearRange(g,w,d,h,rise,notch,colour){
  const {block}=g
  const r=notch?4.603:0
  block('base',0,r/2,.061,w-1.33,d-1.746-r,h-.224,0xccb396,W,2.272)
  for(const k of signs){
    if(notch)block('base',k*9.765,-d/2+.862+r/2,.061,9.711,r+.155,h-.224,0xccb396,W,2.147)
    for(let i=-3;i<=3;i++){
      const x=3.826*i,n=k*(d/2-.829)+(notch&&k<0&&Math.abs(i)<=1?r:0)
      for(let j=0;j<2;j++){
        const z=1.051+j*(h-.514)/2
        block('plain',x,n,z,2.582,.127,2.168,0x394548,B)
        for(const u of [-1,0,1])block('plain',x+u*.859,n+k*.093,z,.074,.082,2.17,0x948570,B)
        block('plain',x,n+k*.091,z-.089,2.817,.162,.137,pale,B)
      }
    }
    block('plain',0,k*(d/2-.736),h-.379,w-.962,.493,.356,trim,B)
  }
  tileRoof(g,w,d,h,rise,false,colour)
}

export const concertTrees=[
  [-110.54,-426.22,9.43,4.19],[-88.06,-427.71,10.24,4.71],
  [-107.04,-417.03,8.32,3.28],[-91.37,-417.23,8.96,3.74]
]

export function buildShejiConcert(shop){
  auditorium(shop)
  lobby(shop)
  pavilion(shop)
  teahouse(shop)
  rearRange(frame(shop,-136.14,-383.58,-.032),29.83,12.18,7.97,2.325,false,0xb7ad9c)
  rearRange(frame(shop,-142.27,-398.41,-.033),29.75,15.234,8.27,2.755,true,0x65635e)
  tiledRange(shop,[111,-71.01,-382.47,13.48,8.362,-.021,3.83,1.612,3,[1]])
  tiledRange(shop,[109,-72.66,-413.74,12.477,8.78,PI-.041,3.75,1.784,3,[1]])
  shop.block('court',-72.8,-398.14,.063,13.54,22.707,0,0xc2b6a3,'ground',1.224)
  shop.block('court',-136.92,-383.37,.05,39.357,47.99,0,0xbab3a7,'ground',1.533)
  shop.block('path',-98.81,-382.79,.077,9.53,22.84,0,0xdfd6c3,P,1.224)
  for(const [x,n] of concertTrees){
    shop.block('slab',x,n,.066,2.516,2.516,.142,0xb6aa98,'ground',1.165)
    shop.block('plain',x,n,.208,2.195,2.195,.019,0x61563d,'green')
  }
}
