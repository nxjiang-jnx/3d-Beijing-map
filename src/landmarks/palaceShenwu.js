import {frame,roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'
import {plane,signs} from './palaceSurface.js'

// 故宫博物院《神武门》. Height 31 m. Three vaults, five bays, one deep,
// four-sided gallery, double-eave hipped roof and two return approaches.
// https://www.dpm.org.cn/explore/building/236456.html
// https://img.dpm.org.cn/Uploads/Picture/dc/1531[1024].jpg
// © OpenStreetMap contributors, ODbL. 638741722 and parts 638741723–738
// give the base, six ramp sections, and the two roof outlines. The passage
// follows 638741718. The turns on 638743107/117 are level, with flights
// 638743072/080/089/099. Check against both Beijing-3 2025 images on the
// -1_-1 / 0_-1 seam. Heights between eaves, dimensions of the openings,
// brackets, decorative details, and the hidden south elevation are inferred.
const B='building',W='wall',R='roof',stone=0xe1dacf,white=0xefe9db
const red=0xa22e21,plaster=0xe2b8ac,dark=0x4a241c,grey=0x908d88
const sage=0x42625b,blue=0x2d485b,pale=0xe4dfbf,gilt=0xdba65b
const north=12.9,south=-12.844,deck=10,terrace=10.811,axis=-.817

// Straight golden lintels cover the ends of the recessed vaults in the
// Museum's front elevation. The central arch is both wider and taller.
function passage({block,quad},x,centre){
  const a=centre?2.321:2.062,spring=centre?3.148:2.873,h=spring+a+.041
  const len=10.227
  block('path',x,0,.022,2*a,26.331,.106,0xc2bdb4,'road',1.223)
  block('plaster',x,(north+south)/2,h,2*a,north-south,deck-h,plaster,W)
  for(const s of signs){
    const y=s>0?north:south
    quad('base',[[x-a,y,h],[x+a,y,h],[x+a,s*len,h],[x-a,s*len,h]],grey,W,1.74,1.34)
    block('ridge',x,y+s*.143,h-.029,2*a+1.925,.526,.54,0xe6bc86,W,2.521)
    block('plain',x,y+s*.142,h+.511,2*a+2.036,.571,.088,0xd99f49,W)
    for(const k of signs){
      const u=x+k*a
      quad('base',[[u,y,.087],[u,y,h],[u,s*len,h],[u,s*len,.087]],0xa29b8e,W,2.611,1.24)
      // Open leaves set into the two reveals, with nine rows of bosses.
      const v=s*(len+a/2)
      block('plain',u-k*.101,v,.149,.178,a,h-.211,0x84271c,B)
      for(let i=0;i<9;i++)for(let j=0;j<9;j++){
        const p=(r,t)=>[u-k*.195,v+a*(i-4)/9+r*.047,.411+(h-.652)*(j+.5)/9+t*.047]
        quad('plain',[p(-1,0),p(0,-1),p(1,0),p(0,1)],gilt,B)
      }
    }
  }
  const arc=(i,s)=>{
    const t=Math.PI*i/24
    return [x-a*Math.cos(t),s*len,spring+a*Math.sin(t)]
  }
  for(let i=0;i<24;i++){
    quad('battlement',[arc(i,-1),arc(i+1,-1),arc(i+1,1),arc(i,1)],0x8a8074,W,.314,6)
    for(const s of signs){
      const p=arc(i,s),q=arc(i+1,s)
      quad('base',[p,q,[q[0],q[1],h],[p[0],p[1],h]],0x9c9389,W,.22,1.126)
    }
  }
  for(const k of signs){
    const u=x+k*a
    quad('base',[[u,-len,.069],[u,len,.069],[u,len,spring],[u,-len,spring]],grey,W,6.244,2.214)
  }
  return a
}

function podium(g){
  const {block}=g
  function pier(l,r,b=south){
    const x=(l+r)/2,y=(b+north)/2,w=r-l,d=north-b
    block('base',x,y,.015,w,d+.176,.244,stone,W,3.871)
    block('panel',x,y,.259,w,d+.057,.563,0xcfc8bf,W,2.08)
    block('base',x,y,.822,w,d+.16,.267,stone,W,3.872)
    block('plaster',x,y,1.089,w,d,deck-1.089,plaster,W)
  }
  let edge=-23.8
  for(const k of [-1,0,1]){
    const x=axis+k*8.124,r=passage(g,x,!k)
    pier(edge,x-r)
    edge=x+r
  }
  pier(edge,24.147)
  pier(-26.014,-23.8,-2.037)
  pier(24.147,25.927,-1.939)
  block('path',.173,.028,deck-.089,47.935,25.719,.104,0xaea99f,W,.869)
  for(const [x,w,v] of [[-24.907,2.214,-2.037],[25.037,1.78,-1.939]])
    block('path',x,(north+v)/2,deck-.087,w,north-v,.102,0xada99d,W,.869)
  for(const s of signs){
    const y=s===1?north:south,w=s===1?51.94:47.94
    block('base',0,y-s*.292,deck-.159,w,.762,.308,grey,W,3.141)
    block('base',0,y-s*.3,deck+.149,w,.639,.546,grey,W,3.047)
    const count=Math.round(w/1.528)
    for(let i=0;i<count;i++){
      const u=w*((i+.5)/count-.5)
      block('base',u,y-s*.295,deck+.695,.893,.632,.422,grey,W)
      block('plain',u,y-s*.295,deck+1.117,.944,.669,.057,0x777673,W)
    }
  }
}

// Each side has two sloping runs around a landing at five metres.
// The two sides are independently set out from the survey in the local
// axes of the platform. Keep the flight edges clear at the turn.
function approach({block,quad},s){
  const [toe,mid,end,head,low,cut,high]=s===1?
    [31.568,49.702,56.988,25.927,-7.95,-1.939,6.994]:
    [33.331,51.76,57.92,26.014,-8.801,-2.037,5.619]
  const h=5,base=.132
  const railing=(x,X,y,z,Z,w=.388)=>{
    const pt=(u,k,r)=>[s*(x+(X-x)*u),y+k*w,z+(Z-z)*u+r]
    for(const [a,b,c,d] of [[.0,.708,.438,grey],[.708,.814,.513,stone]]){
      for(const k of [-c,c])quad('base',[pt(0,k,a),pt(1,k,a),pt(1,k,b),pt(0,k,b)],d,W,
        Math.abs(X-x)/2.43,.86)
      quad('slab',[pt(0,-c,b),pt(1,-c,b),pt(1,c,b),pt(0,c,b)],d,W,Math.abs(X-x)/1.01,.462)
      for(const u of [0,1])quad('base',[pt(u,-c,a),pt(u,c,a),pt(u,c,b),pt(u,-c,b)],d,W)
    }
  }
  const flight=(x,X,a,b,z,Z)=>{
    const n=28,span=Math.abs(X-x),d=b-a
    const pt=(u,v,h)=>[s*(x+(X-x)*u),v,h]
    for(const v of [a,b]){
      quad('base',[pt(0,v,.022),pt(1,v,.022),pt(1,v,Z),pt(0,v,z)],grey,W,span/3.33,3.733)
      railing(x,X,v+(v===a?.194:-.194),z,Z)
    }
    for(const t of [0,1]){
      const y=t?Z:z
      quad('base',[pt(t,a,.022),pt(t,b,.022),pt(t,b,y),pt(t,a,y)],grey,W,d/3,y/1.267)
    }
    for(let i=0;i<n;i++){
      const t=i/n,u=(i+1)/n,y=z+(Z-z)*t,Y=z+(Z-z)*u
      const p=(v,h)=>pt(t,v,h),q=(v,h)=>pt(u,v,h)
      quad('path',[p(a,Y),p(b,Y),q(b,Y),q(a,Y)],0xbbb5ab,W,d/1.24,span/n)
      quad('base',[p(a,y),p(b,y),p(b,Y),p(a,Y)],grey,W,d/2.324,.336)
      for(const v of [a,b]){
        const u=v===a?a+.324:b-.324
        quad('slab',[p(v,y+.181),p(u,y+.181),q(u,Y+.181),q(v,Y+.181)],stone,W)
      }
    }
  }
  flight(toe,mid,low,cut,base,h)
  flight(mid,head,cut,high,h,deck)
  const x=s*(end+mid)/2,y=(low+high)/2,w=end-mid,d=high-low
  block('base',x,y,.032,w,d,h-.172,grey,W,3.22)
  block('path',x,y,h-.14,w,d,.14,0xbbb6ab,W,1.119)
  for(const v of [low+.194,high-.194])railing(mid,end,v,h,h)
  block('base',s*(end-.194),y,h,.388,d,.705,grey,W,2.43)
  block('slab',s*(end-.194),y,h+.705,.405,d,.109,stone,W,1.113)
}

// White stone gallery on the raised platform. Steps to each of the four
// doors interrupt the balustrade, with a longer flight on each end.
function gallery(g){
  const {block,quad}=g
  block('base',0,0,deck+.015,40.704,18.662,.555,stone,B,2.759)
  block('slab',0,0,deck+.57,40.842,18.765,.241,white,B,1.141)
  for(let s=0;s<4;s++){
    const pt=plane(0,0,s),side=s%2
    const a=side?9.226:20.267,b=side?20.267:9.226,w=side?3.026:5.236
    const span=side?2.91:2.38
    for(const k of signs){
      balustrade(g,pt(k*w/2,b,terrace),pt(k*(a-(side?.291:0)),b,terrace))
      balustrade(g,pt(k*w/2,b+.333,terrace-.146),pt(k*w/2,b+span,deck+.142))
    }
    for(let i=0;i<5;i++){
      const [x,y]=pt(0,b+span*(i+.5)/5,0),rise=.792*(5-i)/5
      block('base',x,y,deck+.016,side?span/5:w,side?w:span/5,rise,stone,B,1.65)
    }
    const p=(u,t)=>pt(u,b+span*t,terrace+.069-t*.79)
    for(const k of signs){
      const x=k*w/2,y=x+k*.256
      quad('slab',[p(x,0),p(x,1),p(y,1),p(y,0)],white,B,2)
      quad('base',[pt(y,b,deck+.016),pt(y,b+span,deck+.016),p(y,1),p(y,0)],stone,B)
    }
  }
}

const posts=[-18.435,-15.782,-10.017,-4.254,4.254,10.017,15.782,18.435]
const depth=7.863,inner=5.242,head=15.293,lower=17.17,upper=21.864

// The door bays are recessed behind the gallery posts. Set a separate
// sill beneath the two end lights, and board doors in the end gables.
function doors({block,quad,band}){
  block('plain',0,0,terrace,2*posts[6],2*inner,head-terrace,dark,B)
  for(const k of signs){
    for(let i=1;i<6;i++){
      const l=posts[i]+.112,r=posts[i+1]-.112,n=i===3?6:4
      const door=i>1&&i<5,bottom=door?terrace+.136:terrace+1.092
      const panel=(m,x,X,z,h,v,c)=>band(m,[x,k*(inner+v),z],[X,k*(inner+v),z],h,c,B)
      if(!door)block('base',(l+r)/2,k*inner,terrace,r-l,.296,1.092,stone,B,2.173)
      for(let j=0;j<n;j++){
        const x=l+j*(r-l)/n,X=l+(j+1)*(r-l)/n
        panel('plain',x+.019,X-.019,bottom,head-bottom-.158,.026,red)
        panel('plain',x+.074,X-.074,11.992,2.353,.041,gilt)
        panel('lattice',x+.096,X-.096,12.015,2.307,.055,0xf2ddbd)
        panel('lattice',x+.071,X-.071,14.524,.534,.055,0xe2cca8)
        if(door){
          panel('plain',x+.093,X-.093,11.065,.714,.061,0x7f211a)
          for(const z of [11.085,11.733])panel('plain',x+.111,X-.111,z,.025,.072,gilt)
          for(const u of [x+.111,X-.138])panel('plain',u,u+.027,11.108,.625,.072,gilt)
        }
      }
      block('plain',(l+r)/2,k*(inner+.074),14.357,r-l,.198,.15,red,B)
    }
    const x=k*posts[6]
    block('plaster',x,0,terrace,.176,inner*2,head-terrace,plaster,W)
    block('plain',x+k*.078,0,terrace,.173,3.232,3.848,dark,B)
    for(const s of signs){
      block('plain',x+k*.165,s*.755,terrace+.104,.148,1.455,3.611,red,B)
      for(let i=0;i<5;i++)for(let j=0;j<7;j++){
        const p=(a,b)=>[x+k*.244,s*(.194+.279*i)+.048*a,terrace+.472+j*.482+.048*b]
        quad('plain',[p(-1,0),p(0,1),p(1,0),p(0,-1)],gilt,B)
      }
    }
  }
}

function timber(g,high){
  const {block,band,drum}=g
  const a=high?16.439:posts[7],b=high?6.541:depth
  const y=high?19.121:head,z=high?upper:lower
  block('plain',0,0,high?lower-.047:y,2*a+.282,2*b+.317,
    high?upper-lower+.222:lower-y+.209,dark,B)
  for(let i=0;i<4;i++){
    const pt=plane(0,0,i),long=i%2===0
    const line=long?(high?[-a,-10.145,-4.211,4.211,10.145,a]:posts):
      (high?[-b,-2.356,2.356,b]:[-depth,-inner,inner,depth])
    const v=long?b:a
    const panel=(m,l,r,y,h,d,c,t=1)=>band(m,pt(l,v+d,y),pt(r,v+d,y),h,c,B,t)
    for(let j=0;j<line.length-1;j++){
      const l=line[j],r=line[j+1],n=Math.max(2,Math.round((r-l)/1.174))
      if(!high){
        const [x,n]=pt(l,v,0)
        drum('base',x,n,terrace,.383,.354,.231,white,B,12)
        drum('column',x,n,terrace+.231,.272,.248,head-terrace-.211,0xc58b75,B,12)
        drum('cuff',x,n,head-.121,.251,.294,.253,0xd4ceaa,B,10)
      }
      panel('tieLower',l,r,y-.038,.355,.274,0xd8d5b7)
      panel('tie',l,r,y+.317,.491,.295,0xd1ddc9)
      panel('dougong',l,r,y+.808,z-y-.878,.311,0xc6d2b9,n)
      panel('tie',l,r,z-.442,.328,high?1.949:1.633,0xc3d2bf)
      for(let m=0;m<n;m++){
        const u=l+(r-l)*m/n
        // One projecting arm and one or two rising arms. Five-step
        // lower and seven-step upper bracket groups share the same base.
        for(let tier=0;tier<(high?3:2);tier++){
          const run=.701+tier*.541,h=y+.696+tier*(high?.633:.511)
          const [x,n]=pt(u,v+run/2,0),[X,N]=pt(u,v+run,0)
          block('plain',x,n,h,long?.213:run,long?run:.213,.184,tier?blue:sage,B)
          block('cuff',X,N,h+.184,.334,.351,.237,0xcbccab,B)
          block('plain',X,N,h+.413,long?.647:.212,long?.212:.647,.119,sage,B)
        }
      }
    }
  }
}

// Original centre-line lettering in a 10 × 10 grid. The north-facing
// signs read from the viewer's left (east). Reserve the Manchu column
// until a complete, legible transcription is available.
const writing={
  故:[[1,3,4.5,2.6],[3,1,2.9,5],[1.5,5.5,1.8,9],[1.5,5.5,4,5,3.8,8.5,1.8,8.6],
    [6.4,.8,5.6,3.2,4.5,5],[5.5,3.6,9.5,2.9],[8,3.4,7.4,6,6.3,8,4.1,9.4],[5.5,4.9,6.5,7,7.8,8.3,9.6,9.2]],
  宫:[[4.5,.6,5.3,1.6],[1.8,2,1,3.6],[1.7,2.5,8.6,1.9,8.2,3.4],[3.1,3.7,3.3,5.8],
    [3.1,3.8,6.9,3.4,6.5,5.5,3.3,5.7],[2.4,7,2.8,9.5],[2.4,7,7.8,6.5,7.3,9.1,2.8,9.3]],
  博:[[.6,4.1,3.7,3.7],[2.5,.8,2.4,9.6],[3.9,2,9.2,1.5],[4.2,3.2,4.5,6.1],
    [4.3,3.1,8.5,2.8,8.3,5.6],[4.5,4.3,8.3,4],[4.5,5.6,8.3,5.2],[6.5,.6,6.3,6],[7.8,.4,8.5,.9],
    [3.6,7,9.6,6.5],[4.8,7.6,5.6,8.4],[7.6,5.6,7.5,9.6,6.4,9]],
  物:[[1.5,1.8,1.4,3.6,.8,5],[1.3,3.8,4.4,3.3],[3.3,.6,3.1,9.5],[.6,7,4.5,5.2],
    [6.3,.6,5.6,2.8,4.3,4.4],[5.6,2.8,9.4,2.4,9,6.5,8.3,9.4,7.2,8.8],[6.5,3,5.5,5.6,4,7.2],
    [8,2.7,7.5,5.2,6.4,7.4,4.6,9.5]],
  院:[[1.3,1.5,1.3,9.5],[1.3,1.5,3.8,1.1,2.7,4,3.6,5.1,3.6,6.4,2.4,6.7],
    [6,.5,6.8,1.6],[4.8,2,4.2,3.4],[4.7,2.3,9.2,1.8,9,3.1],[5.1,4.1,8.3,3.8],
    [4.2,5.8,9.2,5.1],[6,5.7,5.5,7.7,3.9,9.5],[7.4,5.6,7.3,8.9,9.2,8.8,9.5,7.4]],
  神:[[1.8,.7,2.7,1.7],[.6,3,3.9,2.5,2.5,4.7,.6,6.5],[2.4,4.8,2.3,9.5],[2.5,4.8,3.8,5.9],
    [4.6,2.6,4.9,7.5],[4.6,2.6,9.2,2.1,8.9,6.8,4.9,7.1],[4.7,4.8,9,4.4],[6.9,.4,6.7,9.5]],
  武:[[2.6,1.8,5.2,1.5],[.8,3.7,9.1,3],[6.2,.5,6.5,4.6,7.3,7.3,9,9.5,9.5,7.7],
    [7.6,.8,8.7,1.7],[4,3.8,3.9,7.9],[4,5.7,5.6,5.4],[1.8,5.7,2.1,8.6],[.7,9,6,7.3]],
  門:[[1.3,1.7,1.3,9.6],[1.3,1.7,4.3,1.1,4.2,4.8,1.4,5.1],[1.4,3.4,4.2,3],
    [5.9,1.4,6,4.9,8.6,4.6],[6,1.4,8.8,1.1,8.7,9.4,7.4,8.8],[6,3.1,8.7,2.8]]
}
function letter({quad},char,x,v,z,size,col){
  const p=(u,y)=>[x+(5-u)*size/10,v,z+(5-y)*size/10]
  for(const line of writing[char])for(let j=0;j<line.length-2;j+=2){
    const u=line[j],y=line[j+1],m=line[j+2],n=line[j+3]
    const t=.306/Math.hypot(m-u,n-y),a=t*(m-u),b=t*(n-y)
    quad('plain',[p(u-b-a*.6,y+a-b*.6),p(u+b-a*.6,y-a-b*.6),
      p(m+b+a*.6,n-a+b*.6),p(m-b+a*.6,n+a+b*.6)],col,B)
  }
}

function signsNorth(g){
  const {block}=g
  block('plain',axis,north+.161,6.306,9.337,.462,2.357,0xa39e96,B)
  block('plain',axis,north+.366,6.435,9.068,.127,2.099,0x665e57,B)
  block('plain',axis,north+.421,6.517,8.926,.061,1.913,0xece6db,B)
  for(const [i,c] of [...'故宫博物院'].entries())
    letter(g,c,axis+1.599*(2-i),north+.466,7.495,1.347,0x272324)
  const y=8.862
  block('plain',0,y-.953,19.362,1.916,1.937,2.107,dark,B)
  block('plain',0,y,18.797,2.374,.244,2.901,0x953727,B)
  for(const s of signs){
    block('plain',s*1.044,y+.142,18.66,.22,.176,3.162,0xcb6740,B)
    block('plain',0,y+.135,20.138+s*1.416,2.629,.192,.161,gilt,B)
  }
  block('plain',0,y+.133,18.981,1.888,.063,2.526,0x1f375e,B)
  for(const [i,c] of [...'神武門'].entries())letter(g,c,.413,y+.181,21.007-i*.794,.724,gilt)
}

export function buildShenwu(shop,ways){
  if(!ways.has(638741722))return []
  const g=frame(shop,4.53,949.35,-.0035)
  podium(g)
  for(const k of signs)approach(g,k)
  gallery(g)
  doors(g)
  timber(g,false)
  timber(g,true)
  signsNorth(g)
  // Move the eave skirts to the mapped ridge centre. Scale the upper
  // chiwen to finish at 31 m, including the 2.048 m ornament.
  const roofs=roofKit(frame(g,.224,-.08,-.0013),.8)
  palaceRoof(roofs,0,0,44.006,22.633,lower,1.941,32.226,12.348,1)
  palaceRoof(roofs,0,0,41.977,20.649,upper,31-upper-2.048,21.316,0,1)
  return [638741722]
}
