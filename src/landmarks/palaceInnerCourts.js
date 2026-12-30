import {frame} from './palaceCining.js'
import {terraceInstruments} from './palaceCourts.js'
import {signs} from './palaceSurface.js'
import {base,steps,front,range,courtPath} from './palaceNingGarden.js'
import {wall,crown} from './palaceInnerLanes.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'
import {tiledRange} from './westMoatSouth.js'

// 乾清宫月台、昭仁殿、弘德殿、交泰殿东西门、坤宁宫两暖殿及庑房。
// https://www.dpm.org.cn/explore/building/236472.html
// https://www.dpm.org.cn/explore/building/236553.html
// https://www.dpm.org.cn/explore/building/236581.html
// https://www.dpm.org.cn/explore/building/236467.html
// https://www.dpm.org.cn/explore/building/236487.html
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d4b10ccc6f.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d4cf1e26a9.jpg
// © OpenStreetMap contributors, ODbL. June and December 2025 BJ-3 tiles
// 1_-1_-1 and 1_0_-1. The three main halls, shared 2 m platform, side
// courts 639012159 / 166 and four censers already exist in palaceInnerDeck.
// Roof heights, bay spacing, partly hidden walls, positions and silhouettes
// of the bronze sculptures and instruments are estimates.
const B='building',R='roof',W='wall',P='road'
const pi=Math.PI,turn=pi/2,tau=pi*2
const {cos,sin,hypot}=Math
const pale=0xe8dfca,stone=0xc6bdae,red=0x922d20,wood=0x622016,teal=0x285944
const gold=0xedba56,patina=0x416c5c,green=0x38584e,dark=0x2c4039,light=0x678672

function oval(g,x,n,z,a,b,c,colour,tilt=0,N=12){
  g.grid('plain',Array.from({length:9},(_,j)=>{
    const t=(j/8-.5)*pi
    return Array.from({length:N+1},(_,i)=>{
      const u=i*tau/N,y=b*cos(t)*sin(u),h=c*sin(t)
      return [[x+a*cos(t)*cos(u),n+y*cos(tilt)-h*sin(tilt),z+h*cos(tilt)+y*sin(tilt)],i/N,j/8]
    })
  }),colour,B)
}

// Independent rings normal to each tangent keep the arched necks and
// toes round, including the downward turn of the bill.
function tube(g,profile,colour,N=8){
  const rows=profile.map(([x,n,z,r],j)=>{
    const a=profile[Math.max(0,j-1)],b=profile[Math.min(profile.length-1,j+1)]
    const X=b[0]-a[0],Y=b[1]-a[1],Z=b[2]-a[2],D=hypot(X,Y,Z),d=hypot(Y,Z)
    const u=d?Y/d:1,v=d?Z/d:0
    return Array.from({length:N+1},(_,i)=>{
      const A=r*cos(tau*i/N),C=r*sin(tau*i/N)
      return [[x+A*d/D,n-A*X*u/D+C*v,z-A*X*v/D-C*u],i/N,j/(profile.length-1)]
    })
  })
  g.grid('plain',rows,colour,B)
}

function pedestal(g,w,d,z,ground=1.97){
  const courses=[[.03,.122,.06,stone],[.152,.094,-.037,pale],[.246,z-.413,-.177,stone],
    [z-.167,.075,-.036,pale],[z-.092,.092,.025,pale]]
  for(const [h,H,q,c] of courses)g.block('panel',0,0,ground+h,w+q,d+q,H,c,B,1.235)
}

function tortoise(g){
  pedestal(g,1.418,1.882,.682)
  const z=2.652
  for(const s of signs)for(const k of signs){
    const a=s*.447,b=k*.426
    tube(g,[[a*.83,b*.83,z+.407,.157],[a,b,z+.291,.134],
      [a*1.18,b*1.216,z+.166,.104],[a*1.174,b*1.244,z+.021,.115]],green)
    oval(g,a*1.177,b*1.316,z+.067,.139,.164,.066,patina)
    for(let j=-1;j<=1;j++)tube(g,[[a*1.173+j*.055,b*1.385,z+.058,.032],
      [a*1.193+j*.077,b*1.432,z+.04,.029],[a*1.195+j*.082,b*1.565,z+.025,.004]],light,5)
  }
  oval(g,0,0,z+.344,.63,.808,.212,green)
  oval(g,0,0,z+.419,.694,.864,.083,light)
  oval(g,0,0,z+.44,.667,.849,.371,patina,0,24)
  const shell=(a,b)=>[.672*cos(a)*cos(b),.857*sin(a)*cos(b),z+.441+.378*sin(b),.013]
  for(const b of [.166,.554,.911,1.316])
    tube(g,Array.from({length:29},(_,i)=>shell(tau*i/28,b)),green,5)
  for(let i=0;i<14;i++){
    const a=tau*i/14
    tube(g,[shell(a,.04),shell(a,.166),shell(a+.036,.349),shell(a,.554),
      shell(a-.045,.744),shell(a,.911),shell(a+.079,1.125),shell(a,1.316)],dark,5)
  }
  tube(g,[[0,.697,z+.376,.086],[.048,.89,z+.258,.05],[.031,.968,z+.224,.004]],green)
  tube(g,[[0,-.59,z+.337,.194],[0,-.798,z+.438,.154],[0,-.931,z+.687,.119],
    [0,-.928,z+.936,.097],[0,-1.025,z+1.035,.108]],green,12)
  oval(g,0,-1.044,z+1.073,.146,.241,.134,patina,-.243)
  oval(g,0,-1.193,z+1.052,.111,.119,.053,dark,-.163)
  for(const s of signs){
    oval(g,s*.127,-1.121,z+1.105,.033,.035,.035,dark)
    tube(g,[[s*.081,-.976,z+1.148,.038],[s*.116,-.894,z+1.241,.032],
      [s*.145,-.842,z+1.265,.003]],light)
  }
}

export {crane,oval,tube}
function crane(g,ground=1.97){
  pedestal(g,1.158,1.266,.796,ground)
  const z=ground+.796
  g.drum('plain',0,0,z,.463,.403,.142,green,B,14)
  for(const s of signs){
    const x=.116*s
    tube(g,[[x,.041*s,z+.135,.041],[x,.082*s,z+.317,.031],[x,.057,z+.661,.04],
      [x,.02,z+1.034,.053],[x,.045,z+1.223,.076]],green)
    for(const t of [-.67,0,.67])tube(g,[[x,.036*s,z+.173,.025],[x+.071*sin(t),-.076,z+.164,.022],
      [x+.19*sin(t),-.251*cos(t),z+.147,.006]],light,6)
    oval(g,x,.057,z+.662,.048,.045,.071,patina)
  }
  oval(g,0,.041,z+1.211,.249,.506,.216,patina,-.267)
  for(const s of signs){
    oval(g,.152*s,.07,z+1.245,.129,.43,.213,green,-.267)
    for(let j=0;j<6;j++){
      const y=.992+j*.047
      tube(g,[[s*.243,.036,z+y+.122,.041],[s*.212,.285,z+y+.031,.045],
        [s*.146,.546,z+y-.087,.028],[s*.104,.666,z+y-.174,.004]],j%2?dark:light,6)
    }
  }
  tube(g,[[0,-.264,z+1.211,.163],[0,-.386,z+1.34,.114],[0,-.429,z+1.497,.086],
    [0,-.379,z+1.674,.066],[0,-.294,z+1.86,.056],[0,-.28,z+2.037,.057],
    [0,-.329,z+2.154,.074],[0,-.426,z+2.207,.078]],patina,12)
  oval(g,0,-.445,z+2.213,.097,.155,.093,green)
  oval(g,0,-.459,z+2.286,.064,.082,.027,0x83553b)
  for(const s of signs)oval(g,s*.091,-.508,z+2.24,.017,.022,.023,dark)
  tube(g,[[0,-.539,z+2.208,.048],[0,-.686,z+2.198,.033],[0,-.978,z+2.157,.002]],light)
}

function terrace(shop){
  terraceInstruments(shop,1.321,675.318,2,20.665)
  for(const s of signs){
    tortoise(frame(shop,1.261+s*11.589,688.674,-s*.423))
    crane(frame(shop,1.285+s*17.865,688.846,-s*.814))
  }
}

function sideHall(g){
  // The open three-bay front projects 3.62 m south. The taller xieshan
  // begins behind its eaves. It has its own door and two side windows.
  const hall=frame(g,0,1.839,0)
  range(hall,18.083,10.851,3,{H:5.789,z:.432,cover:'gable',setback:.771,stair:false,rise:3.389})
  const porch=frame(g,0,-5.059,0)
  base(porch,15.81,4.516,.432)
  front(porch,14.331,3.419,.432,4.461,3,[],{open:true,square:true})
  for(const s of signs){
    porch.block('tie',s*7.162,0,4.036,.268,3.46,.386,pale,B)
    porch.block('dougong',s*7.162,0,4.424,.296,3.48,.364,0xc2c4ac,B,.712)
  }
  porch.block('plain',0,0,4.748,14.445,3.537,.123,wood,B)
  crown(porch,16.127,4.621,4.953,1.438)
  steps(porch,0,-2.272,4.42,.432)
}

function wallCorner(g,w,d,h){
  const z=h-1.523
  g.block('base',0,0,.093,w-.219,d-.173,.722,stone,W)
  g.block('plaster',0,0,.815,w-.299,d-.243,z-.923,0xe2aa9b,W)
  g.block('tie',0,0,z-.487,w-.141,d-.107,.324,pale,B,2.134)
  crown(g,w+.175,d+.178,z,1.084,true)
}

function frontCourts(shop,add){
  add(638981272,-.033,sideHall)
  add(638981273,-.031,sideHall)
  for(const id of [638981257,638981260])add(id,turn-.026,(g,q)=>wall(g,q.d-.409,1.178,8))
  for(const id of [638981258,638981259,638981313,638981314])add(id,-.024,(g,q)=>{
    const south=id===638981313||id===638981314
    wall(g,q.w-.065,south?1.086:1.305,8,south?[id===638981313?-8.263:7.863,.829,3.144]:null)
  })
  for(const id of [638981264,638981265])add(id,-.019,(g,q)=>wallCorner(g,q.w,q.d,9))
  for(const id of [638981270,638981271])add(id,-.024,(g,q)=>wall(g,q.w,q.d-.219,9))
  for(const id of [639012180,639012191])add(id,-.032,g=>
    range(g,18.102,10.616,3,{H:5.134,z:.661,rise:3.357,cover:'gable'}))
  for(const [p,q] of [[[22.841,745.742],[44.49,745.609]],[[-40.35,745.973],[-19.878,745.527]],
    [[29.748,768.995],[48.84,768.462]],[[-43.892,769.586],[-25.638,769.091]]])courtPath(shop,p,q,1.943)
}

function plaque(g,n,z,label){
  g.block('plain',0,n,z-.811,1.202,.156,1.681,red,B)
  g.block('plain',0,n-.084,z-.757,1.087,.062,1.554,gold,B)
  g.block('plain',0,n-.131,z-.731,1.031,.062,1.498,0x20396e,B)
  for(const [i,ch] of [...label].entries())glyph(g,0,n-.169,z+.478-i*.46,.464,.43,ch,gold)
}

function throughGate(g,w,d,h,tag){
  const width=w-2.485,depth=d-2.412,r=2.542,z=.858
  base(g,width+.551,depth+.594,z)
  for(const s of signs){
    const a=(width/2-r)/2,x=s*(r+a)
    g.block('plaster',x,0,z,a*2,depth-1.174,h-z-.253,0xe4b5a1,W)
    g.block('plain',s*r,0,z,.129,depth-1.051,h-z-1.319,red,B)
    const f=frame(g,0,0,s<0?0:pi)
    for(const t of signs)front(frame(f,t*(r+a),0,0),a*2,depth,z,h-z,1,[],{setback:.527})
    f.block('tie',0,-depth/2,h-.937,2*r,.391,.431,pale,B)
    f.block('dougong',0,-depth/2,h-.508,2*r,.586,.394,0xbbcaa8,B,.68)
    steps(f,0,-depth/2-.294,4.981,z)
    f.drum('column',s*(r+.063),-depth/2,z,.221,.207,h-z-.435,0xca937b,B,12)
    g.block('door',s*(r-.174),.54,z,.181,r-.009,h-z-1.36,0xcc947a,B)
    for(let j=0;j<9;j++)for(let i=0;i<9;i++)
      g.block('plain',s*(r-.272),-.541+i*.273,z+.238+j*(h-z-1.879)/8,.067,.079,.078,0xc89547,B)
  }
  g.block('plain',0,0,h-1.463,2*r,depth-1.163,1.201,wood,B)
  g.quad('plain',[[-r,-depth/2,h-1.465],[r,-depth/2,h-1.465],[r,depth/2,h-1.465],[-r,depth/2,h-1.465]],wood,B)
  g.block('rafter',0,0,h-.397,width+.354,depth+.312,.251,0xbe9a81,R,1.694)
  plaque(g,-depth/2-.41,h-1.222,tag)
  crown(g,w,d,h,3.625)
}

function sideRanges(shop,add){
  add(639048947,-turn-.017,()=>throughGate(frame(shop,56.022,745.578,-turn-.017),20.587,17.214,6.708,'景和門'))
  add(639048962,turn-.015,()=>throughGate(frame(shop,-51.417,746.108,turn-.015),20.507,17.151,6.708,'隆福門'))
  // Both the gateway and flanking ranges share a single unbroken ridge.
  for(const k of signs){
    const east=k>0,yaw=-k*turn-.018
    const g=frame(shop,east?56.646:-51.341,east?777.413:776.375,yaw)
    const low=east?-21.986:-20.862,high=east?21.917:20.88
    const split=east?3.129:-1.296,d=11.38
    for(const [id,l,r] of [[east?639108974:639108986,low,split-3.577],
      [east?639108967:639108977,split+3.577,high]]){
      add(id,yaw,()=>range(frame(g,(l+r)/2,0,0),r-l+1.463,d,Math.round((r-l)/3.036),
        {H:5.241,z:.849,cover:'none',doors:[],glass:true}))
    }
    add(east?639108973:639108984,yaw,()=>{
      const f=frame(g,split,0,0),e=6.09
      base(f,7.411,d-1.034,.849)
      for(const s of signs){
        f.block('plaster',s*2.637,0,.849,1.929,d-2.245,4.797,0xdfb2a4,W)
        f.block('door',s*1.511,0,.849,.173,1.617,3.906,0xd3a284,B)
        f.block('tie',0,s*4.831,5.17,7.298,.351,.48,pale,B)
        f.block('dougong',0,s*4.852,5.651,7.292,.498,.326,pale,B,.762)
        steps(frame(f,0,0,s<0?0:pi),0,-5.183,3.361,.849)
      }
      f.block('plain',0,0,4.735,7.222,d-1.986,e-4.832,wood,B)
      plaque(f,-5.167,4.98,east?'永祥門':'增瑞門')
    })
    pitchRoof(g,high-low,d,6.094,9.312,true)
  }
  for(const k of signs){
    const east=k>0
    add(east?639108975:639108976,-.018,()=>{
      const x=east?57.119:-50.917,n=east?814.433:814.976
      const l=east?12.639:-56.601,r=east?62.997:-8.269
      const f=frame(shop,(l+r)/2,n,-.018)
      range(f,r-l,9.927,9,{H:5.336,z:.696,doors:[1,4,7],setback:1.082})
      const u=east?799.28:797.26,v=n-4.822
      range(frame(shop,x,(u+v)/2,-k*turn-.018),v-u,11.53,3,{H:5.336,z:.696,doors:[]})
    })
  }
  add(639109052,turn-.012,g=>wall(g,104.882,2.155,8))
}

// 北横街 and the eastern service court behind 乾东五所. The displacement
// of the older low ridges differs between the summer and winter surveys.
// Use mapped axes for all five rooms. Keep the two transverse gaps before
// the turn into the side alley. See also Palace Museum catalogue 236577.
function northReturn(shop,ways,add){
  add(639122655,-.0052,()=>{
    const left=13.235,right=231.173,w=right-left
    const g=frame(shop,(left+right)/2,908.351,-.00506)
    wall(g,w,3.581,8)
    for(const k of signs){
      g.block('slab',0,1.83*k,.171,w,.137,.587,stone,W,1.688)
      g.block('plain',0,1.823*k,6.414,w,.118,.1,0xb5762a,W)
    }
  })
  add(40632376,-.001,g=>range(g,8.583,5.531,3,{H:3.961,z:.437,cover:'grey',rise:1.57}))
  add(40632378,-turn-.014,g=>range(g,15.933,5.693,5,{H:5.557,z:.541,cover:'gable',rise:2.73}))
  for(const [id,w,d,a,h,r,c,doors] of [
    [40606319,34.689,5.488,pi-.011,3.59,1.226,9,[1,4,7]],
    [40606320,9.475,5.565,-turn-.01,3.519,1.289,3,[1]],
    [40606321,15.305,6.013,-turn-.004,3.758,1.457,5,[1,3]],
    [40606322,22.216,4.915,-.022,3.284,1.133,7,[1,5]],
    [40606323,15.773,5.583,pi+.014,3.549,1.377,5,[1,3]]
  ])add(id,a,(g,q)=>tiledRange(shop,[id,q.x,q.n,w,d,a,h,r,c,doors]))
  if(ways.has(40606321)){
    courtPath(shop,[296.827,913.932],[357.387,913.463],3.917)
    courtPath(shop,[337.894,923.662],[337.922,942.112],1.967)
  }
}

export function buildInnerCourts(shop,ways){
  const ids=[]
  function add(id,angle,fn){
    const q=ways.get(id)
    if(!q)return
    fn(frame(shop,q.x,q.n,angle),q)
    ids.push(id)
  }
  if(ways.has(638981261))terrace(shop)
  frontCourts(shop,add)
  if(ways.has(639048947))sideRanges(shop,add)
  northReturn(shop,ways,add)
  return ids
}
