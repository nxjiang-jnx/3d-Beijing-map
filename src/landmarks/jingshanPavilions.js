import {workshop,signs} from './palaceSurface.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {balustrade} from './palaceCourts.js'
import {summits} from './jingshanSummits.js'

// Two round blue pavilions, two octagonal green ones and the square
// triple-eave Wanchun. Commons curids 108885119, 108885120, 108885132,
// 108885194, 108885201, 108885269, 136100888, 136100890, 136100892,
// 136100906 and 136100924. The photographs are references only.
// Eave heights, brackets, tile densities and rail details are estimated.
const B='building',R='roof',G='ground'
const pi=Math.PI,tau=pi*2
const {sin,cos,tan,hypot}=Math
const red=0x973728,ink=0x31291f,marble=0xdbd5c8,grey=0xa29b90,wood=0x68231f
const jade=0x237365,cobalt=0x24486a,gold=0xd29c47,cream=0xeadcae

function plaque(g,n,z,name,size){
  const w=size,h=size*2.295
  g.block('plain',0,n,z-h/2,w,.127,h,wood,B)
  g.block('plain',0,n-.073,z-h/2+.037,w-.073,.065,h-.074,0xdfb76f,B)
  g.block('plain',0,n-.12,z-h/2+.085,w-.166,.053,h-.171,0x162f67,B)
  for(let i=0;i<3;i++)glyph(g,0,n-.151,z+(1-i)*h*.288,w*.653,h*.266,name[i],0xf5d78e)
}

function jewel(g,top,r,outer){
  for(const [z,h,lo,hi,col] of [
    [-1.83,.268,.952,.751,outer?0x528785:gold],[-1.562,.113,.747,.853,cream],
    [-1.449,.214,.853,.572,outer?0x436471:0x965427],
    [-1.235,.181,.572,.479,gold],[-1.054,.261,.479,.675,0xd09132],
    [-.793,.369,.675,.661,0xe0ad51],[-.424,.286,.661,.282,0xdb9e4a],
    [-.138,.138,.282,.049,0xe0aa4c]
  ])g.drum('liuli',0,0,top+z*r,lo*r,hi*r,h*r,col,R,24)
}

// Tile pans, raised cover tiles, drip edges and hips are generated on the
// roof surface itself. The round roofs use arcs, not an eight-sided cone.
function canopy(g,plan,dims,paint){
  const [m,round]=plan,[a,b,z,rise,up]=dims,[body,edge,accent]=paint
  const half=pi/m,run=round?a*half:a*tan(half),tileCount=Math.round(2*run/.294)
  const N=tileCount*4,rows=11,coarse=round?1:0
  for(let j=0;j<m;j++){
    const f=frame(g,0,0,j*tau/m)
    const pt=(u,t,lift=0,off=0)=>{
      const d=a+(b-a)*t+off
      const h=z+rise*(.435*t+.565*t*t)+lift+up*Math.abs(u)**4.5*(1-t)**2.4
      return round?[d*sin(u*half),-d*cos(u*half),h]:[u*d*tan(half),-d,h]
    }
    const rings=Array.from({length:rows+1},(_,k)=>{
      const t=k/rows
      return Array.from({length:N+1},(_,i)=>{
        const lift=[0,.013,.077,.013][i%4]*(1-t*.837)
        return [pt(2*i/N-1,t,lift),i/32,t*3.18]
      })
    })
    // The last two courses by the eave carry the contrasting glazed border.
    f.grid('liuli',rings.slice(0,3),edge,R)
    f.grid('liuli',rings.slice(2),body,R)
    for(let k=0;k<tileCount;k++){
      const u=2*k/tileCount-1,v=2*(k+1)/tileCount-1,q=(u+v)/2
      f.quad('plain',[pt(u,0,-.173),pt(v,0,-.173),pt(v,0),pt(u,0)],wood,R)
      const slat=(t,h)=>[pt(u,t,h),pt(v,t,h)]
      const [p0,p1]=slat(0,-.239),[p2,p3]=slat(.312,-.276)
      f.quad('rafter',[p0,p1,p3,p2],cream,R,.989,1.639)
      f.quad('rafterEnd',[p0,p1,pt(v,0,-.128),pt(u,0,-.128)],0xefe7ce,R)
      const rim=(t,h=0)=>pt(q+.088*cos(t)/run,0,.092*sin(t)+h,.059)
      const uv=t=>[.5+.494*cos(t),.5+.494*sin(t)]
      for(let l=0;l<8;l++){
        const A=l*pi/4,D=A+pi/4
        f.face('endTile',[pt(q,0,0,.06),rim(A),rim(D)],0xeec483,R,[[.5,.5],uv(A),uv(D)])
      }
      if(k%2===0||coarse)f.quad('liuli',[pt(u,0,.018),pt(q,0,.084),pt(q,.169,.067),pt(u,.169,.017)],edge,R)
    }
    if(round)continue
    const ridge=Array.from({length:rows+1},(_,k)=>{
      const t=k/rows,[x,y,h]=pt(1,t),r=.132*(1-t*.534)
      return [[-r,.012],[-r,.119],[0,.236],[r,.119],[r,.012]].map(([q,l],i)=>
        [[x+q*cos(half),y+q*sin(half),h+l],t*2,i/4])
    })
    f.grid('liuli',ridge,accent,R)
    const [x,y,h]=pt(1,0)
    f.drum('liuli',x,y,h+.079,.136,.098,.269,accent,R,9)
    f.drum('liuli',x,y,h+.342,.1,.035,.151,accent,R,8)
    if(a>4.5){
      const dx=sin(half),dy=-cos(half)
      for(let k=0;k<(m===4?5:3);k++){
        const id=k===0?11:11-k,{profile,ratio}=g.profiles.figures[id]
        const size=.296,t=(.551+k*.392)*cos(half)/(a-b)
        if(t>.78)continue
        f.figure('guardians',profile,(u,v,l)=>{
          const q=t+(u-.5)*size*ratio*cos(half)/(a-b)
          const [X,Y,Z]=pt(1,q)
          return [X+dy*l*size*.173,Y-dx*l*size*.173,Z+.14+v*size]
        },id/12,1/12)
      }
    }
  }
}

function bracket(g,x,n,z,size){
  for(const [h,w,d,col] of [[-.213,.33,.442,jade],[-.052,.517,.338,cobalt],
    [.081,.336,.781,jade],[.212,.735,.408,0x3f7176],[.346,.291,1.024,cobalt]]){
    g.block('plain',x,n,z+h*size,w*size,d*size,.157*size,col,B)
    for(const s of signs)g.block('plain',x+s*(w/2-.065)*size,n,z+(h+.144)*size,
      .142*size,d*.822*size,.112*size,0x527a6c,B)
  }
}

function beam(g,length,n,h,count,scale=1){
  const span=length/count
  g.block('tieLower',0,n,h-1.421*scale,length,.329*scale,.393*scale,0xc0c7b7,B,span)
  g.block('tie',0,n,h-1.031*scale,length,.417*scale,.346*scale,0xb4c4d8,B,span)
  g.block('dougong',0,n,h-.712*scale,length,.623*scale,.542*scale,0xa5becc,B,span/3)
  for(const [dy,col] of [[-1.472,jade],[-1.002,wood],[-.748,cream],[-.254,cobalt]])
    g.block('plain',0,n,h+dy*scale,length,.47*scale,.057*scale,col,B)
  for(let j=0;j<count*3;j++)bracket(g,(j/(3*count)-.5)*length,n,h-.679*scale,.88*scale)
}

function post(g,x,n,z,cap,r){
  const b=z+.276
  g.drum('slab',x,n,z,r*1.527,r*1.449,.137,grey,B,12)
  g.drum('base',x,n,z+.131,r*1.433,r*1.084,.149,marble,B,12)
  g.drum('column',x,n,b,r,r*.978,cap-b,0xcd8271,B,14)
  g.drum('plain',x,n,cap-.167,r*1.034,r*1.044,.128,jade,B,12)
  g.drum('cuff',x,n,cap-.033,r*1.054,r, .332,0xd9d9c7,B,12)
}

function steps(g,x,n,width,run,z,h,rails=false){
  const count=Math.max(3,Math.round(h/.157))
  const d=run/count
  for(let j=0;j<count;j++){
    const top=z+(j+1)*h/count
    g.block('base',x,n+(j+.5)*d,z-.44,width,d+.009,top-z+.44,marble,G,1.1)
    g.block('slab',x,n+j*d+.012,top-.048,width,.082,.052,0xccc7ba,G,.94)
  }
  const pt=(u,t,dy)=>[x+u,n+run*t,z+t*h+dy]
  for(const s of signs){
    const a=s*width/2,b=a+s*.294
    g.quad('slab',[pt(a,0,.14),pt(b,0,.14),pt(b,1,.14),pt(a,1,.14)],marble,G,1,3)
    g.quad('base',[pt(b,0,-.385),pt(b,1,-h-.385),pt(b,1,.14),pt(b,0,.14)],0xbdb8ac,G,3,1)
    g.quad('base',[pt(a,0,-.385),pt(b,0,-.385),pt(b,0,.14),pt(a,0,.14)],marble,G)
    if(rails)balustrade(g,pt(b,0,.14),pt(b,1,.14))
  }
}

// Glazed openwork with staggered holes and two alternating brick colours.
// The courses turn the corner at actual right angles, with a continuous cap.
function parapet(g,x0,x1,n,z){
  const l=x1-x0,m=Math.max(3,Math.round(l/.343)),w=l/m,mid=(x0+x1)/2
  g.block('slab',mid,n,z,l,.498,.185,marble,B,1.067)
  for(let r=0;r<5;r++){
    for(let i=0;i<m;i++){
      if(i&&i<m-1&&(i+r)%3===1)continue
      const col=[0x995d2b,0x104539,0x1a584d,0xa46632][(i+3*r)%4]
      g.block('liuli',x0+w*(i+.5),n,z+.187+r*.171,w-.009,.218,.168,col,B)
    }
  }
  g.block('liuli',mid,n,z+1.042,l,.427,.126,0xc98e38,B)
  g.block('liuli',mid,n,z+1.168,l,.482,.083,0xefaf46,B)
}

function terrace(g,z){
  const a=10.52,deck=z+1.847
  g.block('plain',0,0,z-2.31,2*a-.118,2*a-.118,deck-z+2.08,0x998e7f,G)
  // A square lower apron and a viewing platform on the south edge,
  // then a stepped stone facing instead of a stretched vertical UV.
  g.block('slab',0,0,z-.973,28.613,28.345,1.145,0xc8c2b5,G,1.092)
  g.block('slab',0,-14.01,z-1.817,34.138,5.539,2.017,0xbdb8ad,G,1.118)
  for(const side of signs){
    const f=frame(g,side*8.29,-16.483,0)
    rail(f,16.85,0,z+.207,true)
    for(let k=0;k<=8;k++)f.block('plain',(k-4)*2.097,0,z+.206,.104,.104,1.08,0x524238,B)
  }
  g.block('slab',0,0,deck-.233,2*a+.304,2*a+.304,.241,marble,G,1.33)
  for(let i=0;i<4;i++){
    const f=frame(g,0,0,i*pi/2)
    for(let j=0;j<4;j++){
      const num=j%2?13:14,w=2*a/num
      for(let k=0;k<num;k++)f.block('slab',(k+.5)*w-a,-a+.036,z+.147+j*.375,
        w-.008,.123,.372,[0xbfb5a4,0xb4aa9b,0xc2bbab,0xbeb9ae][(k+3*j)%4],G)
    }
    const w=i%2?3.56:5.79
    for(const side of signs){
      const start=w/2+.416,end=a-(i%2?.253:-.251)
      parapet(f,side<0?-end:start,side<0?-start:end,-a+.077,deck+.008)
    }
    steps(f,0,-a-3.626,w,3.482,z+.159,deck-z-.159,i%2===0)
    if(!(i%2))balustrade(f,[0,-a-3.59,z+.238],[0,-a-.174,deck+.077])
  }
  return deck+.008
}

function landing(g,base,r,square){
  const z=base+(square?.547:.792)
  if(square){
    g.block('base',0,0,base,2*r,2*r,z-base-.184,0xbcb6aa,B,1.327)
    g.block('slab',0,0,z-.184,2*r+.178,2*r+.178,.184,marble,B,1.179)
  }else for(let i=0;i<8;i++){
    const f=frame(g,0,0,i*pi/4)
    const court=r+2.236,edge=court*tan(pi/8)
    f.face('slab',[[0,0,base+.165],[-edge,-court,base+.165],[edge,-court,base+.165]],
      0xc8c1af,G,[[0,0],[-edge/1.35,-court/1.35],[edge/1.35,-court/1.35]])
    f.block('base',0,-court+.067,base-1.619,edge*2,.149,1.781,0xbab1a1,G,1.167)
    const half=(r+.075)*tan(pi/8)
    f.face('slab',[[0,0,z],[-half,-r-.075,z],[half,-r-.075,z]],marble,B,
      [[0,0],[-half/1.86,-r/1.86],[half/1.86,-r/1.86]])
    f.block('base',0,-r+.136,base-1.44,half*2-.072,.302,z-base+1.267,grey,B,1.07)
    f.block('panel',0,-r+.089,z-.213,half*2,.323,.208,marble,B,1.182)
    f.block('slab',0,-r-.052,z-.104,half*2+.021,.112,.107,marble,B,.943)
  }
  for(let i=0;i<(square?4:2);i++){
    const f=frame(g,0,0,i*(square?pi/2:pi))
    const w=square?4.24:2.817,run=square?1.179:1.428
    steps(f,0,-r-.113-run,w,run,base+(square?0:.129),z-base-(square?0:.129))
  }
  return z
}

function enclosure(g,n,span,z,h,count,door){
  const width=span/count,foot=door?.164:.918
  g.block('slab',0,n,z,span,.42,foot,grey,B,1.16)
  g.block('plain',0,n,z+foot,span,.238,h-foot,wood,B)
  for(let j=0;j<count;j++){
    const x=width*(j+.5)-span/2
    const b=door?1.41:1.566,cap=h-.338,half=width*.401
    g.block('plain',x,n-.124,z+foot+.041,width-.042,.082,h-foot-.058,red,B)
    g.block('plain',x,n-.169,z+b,half*2,.065,cap-b,0x311f1b,B)
    g.block('plain',x,n-.17,z+foot+.121,half*2,.029,b-foot-.23,0x792924,B)
    for(const side of signs){
      g.block('plain',x+side*half,n-.211,z+foot+.057,.042,.062,h-foot-.116,0xaa4a37,B)
      g.block('plain',x+side*(half-.041),n-.211,z+foot+.138,.014,.019,b-foot-.252,0xc88d53,B)
    }
    for(const y of [foot+.088,b-.079,cap])g.block('plain',x,n-.21,z+y,width-.02,.054,.077,0xb0543b,B)
    for(let k=0;k<3;k++){
      const l=x+half*2*(k/3-.5),r=l+half*2/3
      g.block('plain',l,n-.209,z+b,.024,.043,cap-b,0xb9694b,B)
      const rows=Math.max(3,Math.round((cap-b)/.265)),dy=(cap-b)/rows
      for(let q=0;q<rows;q++){
        const t=z+b+q*dy
        fanned(g,[l,n-.218,t+dy/2],[(l+r)*.5,n-.218,t+dy])
        fanned(g,[(l+r)*.5,n-.218,t+dy],[r,n-.218,t+dy/2])
        fanned(g,[l,n-.218,t+dy/2],[(l+r)*.5,n-.218,t])
        fanned(g,[(l+r)*.5,n-.218,t],[r,n-.218,t+dy/2])
      }
    }
    if(door)g.drum('plain',x+(j%2?-1:1)*half*.697,n-.27,z+1.18,.042,.057,.092,gold,B,7)
  }
  g.block('plain',0,n-.124,z+h-.221,span,.183,.18,0x772a23,B)
}

function fanned(g,a,b){
  g.band('plain',a,b,.027,0xb15a39,B)
}

// The red waist rails are interrupted at the two entrances. The struts
// follow each bay rather than a continuous cylinder around the colonnade.
function rail(g,w,n,z,green){
  const c=green?0x265955:0x752e2a
  g.block('plain',0,n,z+.074,w,.147,.104,wood,B)
  g.block('plain',0,n,z+.761,w,.199,.118,red,B)
  const m=Math.max(4,Math.round(w/.424))
  for(let i=0;i<m;i++){
    const l=w*(i/m-.5),r=l+w/m
    g.block('plain',(l+r)/2,n,z+.178,.041,.069,.582,c,B)
    for(const side of signs){
      g.block('plain',(l+r)/2+side*.087,n,z+.32,.029,.064,.317,c,B)
      g.block('plain',(l+r)/2,n,z+(side>0?.59:.307),.182,.067,.036,c,B)
    }
  }
}

function frieze(g,m,r,bottom,top,span,sz,round=false){
  const n=round?32:m
  const a=round?r*cos(pi/n):r
  const w=2*a*tan(pi/n)
  for(let i=0;i<n;i++){
    const f=frame(g,0,0,tau*i/n)
    f.block('plain',0,-a+.137,bottom-.264,w,.273,top-bottom+.132,ink,B)
    f.block('tieLower',0,-a,bottom,w,.133,top-bottom-.321*sz,0xc8e1d8,B,w/span)
    for(const [y,c] of [[bottom,jade],[bottom+.071,cream],[top-.376*sz,cobalt]])
      f.block('plain',0,-a-.082,y,w,.154,.054*sz,c,B)
  }
  const bays=2*r*tan(pi/m)
  for(let i=0;i<m;i++){
    const f=frame(g,0,0,tau*i/m)
    beam(f,bays,-r,top,span,sz)
    for(let j=0;j<span;j++){
      f.block('plain',bays*(j/span-.5),-r-.161,bottom-.32,.118,.169,top-bottom-.018,jade,B)
      f.block('plain',bays*(j/span-.5),-r-.25,bottom-.094,.149,.052,.087,gold,B)
    }
  }
}

function wanchun(g,s){
  const deck=terrace(g,s.base)
  const z=landing(g,deck,6.717,true)
  const e=s.base+7.92,second=s.base+11.14,third=s.base+14.26
  const outer=5.94,inner=3.686,bay=2*inner/3
  for(let side=0;side<4;side++){
    const f=frame(g,0,0,side*pi/2)
    for(let i=0;i<5;i++)post(f,(i/5-.5)*2*outer,-outer,z,e-.713,.208)
    for(let i=0;i<3;i++){
      post(f,(i-1.5)*bay,-inner,z,e-.646,.226)
      enclosure(frame(f,(i-1)*bay,0,0),-inner,bay-.116,z,e-z-.816,4,i===1)
    }
    beam(f,2*outer,-outer,e,5,.996)
    beam(f,2*inner,-inner,e,3,.887)
    // Painted cross ties between the inner and outer rings of columns.
    for(let k=-2;k<=2;k++){
      const a=k*2.368
      f.block('tie',a,-4.179,e-.91,.215,3.863,.416,0xd1d3bf,B)
      f.block('plain',a,-4.179,e-.971,.254,3.937,.075,jade,B)
    }
    f.block('plain',0,-4.511,e-.207,12.1,3.8,.23,0x274445,B)
  }
  const paint=[0xc38735,0x32624f,0x30674e]
  canopy(g,[4,false],[7.984,4.41,e,1.493,1.093],paint)
  frieze(g,4,4.59,e+1.38,second,3,.927)
  canopy(g,[4,false],[6.35,2.944,second,1.465,.969],paint)
  frieze(g,4,3.19,second+1.354,third,3,.86)
  canopy(g,[4,false],[4.527,.146,third,2.087,.762],paint)
  jewel(g,s.base+s.height,.663,false)
  for(const i of [0,2])plaque(frame(g,0,0,i*pi/2),-3.619,third-1.08,s.name,.918)
}

function octagonal(g,s,west){
  const r=west?5.071:5.163,inner=3.334
  const base=s.base,z=landing(g,base,r+.583,false)
  const e=base+6.463,top=base+10.22
  for(let i=0;i<8;i++){
    const f=frame(g,0,0,tau*i/8)
    post(f,-r*tan(pi/8),-r,z,e-.815,.207)
    post(f,-inner*tan(pi/8),-inner,z,e-.986,.181)
    beam(f,2*r*tan(pi/8),-r,e,1,1.076)
    const door=i%2===0
    enclosure(f,-inner,inner*2*tan(pi/8)-.146,z,e-z-.794,4,door)
    if(i%4)rail(f,2*r*tan(pi/8)-.19,-r,z,true)
    f.block('tie',0,-4.08,e-.877,.281,2.184,.326,0xb1beb9,B)
    f.block('plain',0,-4.215,e-.269,4.831,2.631,.301,0x1e4341,B)
  }
  const paint=[0x2c5e50,0xc18337,0xa76a31]
  canopy(g,[8,false],[r+1.48,3.716,e,1.985,1.147],paint)
  frieze(g,8,3.913,e+1.787,top,1,1.035)
  for(const i of [0,4])plaque(frame(g,0,0,i*pi/4),-4.374,top-1.117,s.name,.926)
  canopy(g,[8,false],[5.236,.127,top,2.693,1.04],paint)
  jewel(g,base+s.height,.81,false)
}

function circular(g,s,west){
  const base=s.base,r=west?3.874:3.882,inner=2.327
  const z=landing(g,base,r+.41,false)
  const e=base+5.619,top=base+8.739
  for(let i=0;i<8;i++){
    const f=frame(g,0,0,i*pi/4)
    post(f,-r*tan(pi/8),-r,z,e-.658,.183)
    beam(f,2*r*tan(pi/8),-r,e,1,.876)
    if(i%4)rail(f,2*r*tan(pi/8)-.136,-r,z,true)
    // The two outer pavilions are open, with an exposed carved plinth.
    post(f,-inner*tan(pi/8),-inner,z,e-.982,.133)
    f.block('plain',0,-inner,e-1.163,2*inner*tan(pi/8),.179,.753,wood,B)
    f.block('plain',0,-inner,e-1.193,2*inner*tan(pi/8),.214,.073,red,B)
    f.block('tieLower',0,-3.08,e-.768,.144,1.714,.278,0xc7c4b8,B)
  }
  g.drum('plain',0,0,e-.306,r+.261,r+.261,.194,0x264442,B,40)
  for(const [h,b,a,c] of [[0,1.04,.128,grey],[.128,.99,.18,marble],[.308,.841,.262,grey],[.57,.934,.132,marble]])
    g.block('panel',0,0,z+h,2*b,1.833*b,a,c,B,1.134)
  for(const i of [0,1,2,3]){
    const f=frame(g,0,0,i*pi/2)
    for(let j=0;j<11;j++)f.block('plain',(j-5)*.194,-1.016,z+.051,.019,.023,.957,0x76603c,B)
    f.block('plain',0,-1.016,z+1.008,2.048,.044,.043,0x97794e,B)
  }
  const paint=[west?0x3e707d:0x477886,0x60576b,0x50736d]
  canopy(g,[8,true],[5.36,3.002,e,1.497,0],paint)
  frieze(g,8,3.166,e+1.342,top,1,.812,true)
  canopy(g,[8,true],[4.502,.102,top,1.612,0],paint)
  jewel(g,base+s.height,.625,true)
}

export async function buildJingshanPavilions(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const shop=await workshop(ctx,ox,oz,cos(.0415),sin(.0415))
  for(const [index,s] of summits.entries()){
    const f=frame(shop,s.x,s.n,s.angle)
    if(index===2)wanchun(f,s)
    else if(index%2)octagonal(f,s,index===1)
    else circular(f,s,index===0)
  }
  await shop.finish()
}
