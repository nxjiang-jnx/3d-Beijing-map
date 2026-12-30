import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {balustrade} from './palaceCourts.js'
import {signs} from './palaceSurface.js'

// 故宫博物院《斋宫》《毓庆宫》. Bay counts, sequence of courts and
// distribution of doors / windows follow the museum descriptions.
// https://www.dpm.org.cn/explore/building/236463.html
// https://www.dpm.org.cn/explore/building/236570.html
// https://img.dpm.org.cn/Uploads/Picture/2020/04/16/s5e98392602dde.jpg
// Same folder: s5e9838f9e741b (plaque), s5e983c936d454 (rear court),
// s5e983cdb06739 (仁祥门, painted flanks, lanterns and tiled canopy).
// https://img.dpm.org.cn/Uploads/Picture/dc/2402.jpg (毓庆宫 front).
// © OpenStreetMap contributors, ODbL. Eaves aligned to the individual
// cited ways. Compare Beijing-3 June and December 2025, tile 1_0_-1.
// Heights except mapped ranges, colours, ornament, tree sizes, obscured
// elevations, position of closed doors and paving details are estimates.
const B='building',W='wall',R='roof',P='road',turn=Math.PI/2
const pale=0xe8e1d3,stone=0xd5cfc3,shade=0xb5ac9e,red=0x942d21,dark=0x53241c
const gold=0xe0aa4d,green=0x2d5147,blue=0x254473,plaster=0xd7a496

function steps(g,x,n,w,z,count,step=.326){
  const {block,quad}=g,run=step*count
  for(let j=0;j<count;j++){
    const top=z+(.137-z)*j/count
    block('base',x,n-step*(j+.5),.061,w,step,top-.061,stone,B,1.327)
    block('plain',x,n-step*(j+1),top-.063,w+.054,.086,.063,pale,B)
  }
  for(const k of signs){
    const a=x+k*w/2,b=a+k*.18
    const p=(u,i)=>[u,n-i*run,z+.063+(.135-z)*i]
    quad('plain',[p(a,0),p(b,0),p(b,1),p(a,1)],pale,B)
    quad('base',[[b,n,.087],[b,n-run,.087],p(b,1),p(b,0)],stone,B,1.327)
  }
}

function deck({block},w,d,z){
  block('base',0,0,.048,w-.074,d-.078,z-.196,shade,B,1.83)
  block('path',0,0,z-.148,w,d,.148,pale,B,1.171)
}

function column({drum,block},x,n,low,high,r,weather=false){
  drum('base',x,n,low,1.48*r,1.48*r,.136,stone,B,10)
  drum('plain',x,n,low+.136,r*1.43,r*1.159,.101,pale,B,10)
  drum('column',x,n,low+.237,r,.935*r,high-low-.237,weather?0xbc9576:0xdc9e94,B,12)
  drum('cuff',x,n,high-.22,r*.983,r*.981,.261,0xc3b993,B,10)
  block('plain',x,n,high,2.40*r,3.18*r,.219,dark,B)
  block('plain',x,n,high+.219,3.81*r,2.98*r,.122,green,B)
}

function beam({block},n,z,w,bays,depth=1){
  block('tie',0,n,z,w,.38*depth,.451,0xdecbae,B,w/bays)
  block('dougong',0,n,z+.451,w+.228,.729*depth,.363,0xc7b28d,B,w/(3*bays))
  block('plain',0,n,z+.814,w+.376,.891*depth,.111,green,B)
}

function panel(g,x,n,w,z,top,door,weather=false){
  const {block,band}=g
  const low=door?z+.052:z+(top-z)*.274
  const foot=low+(door?(top-z)*.28:.156),bar=top-.572
  const rail=weather?0x704232:red
  const put=(m,l,r,a,b,off,c)=>band(m,[x+l,n-off,a],[x+r,n-off,a],b-a,c,B)
  if(!door){
    block('base',x,n-.059,z,w+.028,.204,low-z,stone,W,1.278)
    block('plain',x,n-.129,low-.067,w+.072,.258,.106,stone,B)
  }
  put('plain',-w/2,w/2,low,top,.026,dark)
  const panels=door?6:4
  for(let j=0;j<panels;j++){
    const a=w*(j/panels-.5),b=a+w/panels
    if(door){
      put('door',a+.034,b-.033,low+.043,foot-.077,.044,weather?0xb38c72:0xce947d)
      put('plain',a+.086,b-.086,low+.102,foot-.181,.059,weather?0x61382b:0x77251a)
    }
    put('lattice',a+.048,b-.049,foot,bar-.036,.07,weather?0xb8a484:0xd3ad9c)
    put('lattice',a+.047,b-.047,bar+.041,top-.073,.066,0xcfbea1)
    put('plain',a-.032,a+.034,low,top,.097,rail)
    if(door&&(j===2||j===3)){
      const p=(j-2.5)*.217
      put('bronze',p-.046,p+.046,foot-.371,foot-.188,.101,0xcda35b)
    }
  }
  for(const h of [low,foot-.073,bar-.028,top-.068])
    put('plain',-w/2,w/2,h,h+.067,.113,rail)
}

function mainHall(g,w,d,e,rise,z,count,doors,weather=false,backDoor=false,detail=0,form={}){
  const {block}=g,a=w/2-1.448,b=d/2-1.396,top=e-1.011,pitch=2*a/count
  deck(g,w-1.057,d-1.211,z)
  const recess=form.porch??0
  block('plaster',0,recess/2,z,2*a+.209,2*b-recess,e-z-.239,plaster,W)
  block('plain',0,0,e-.254,w-.668,d-.768,.157,dark,B)
  for(const k of signs){
    const f=frame(g,0,0,k<0?0:Math.PI)
    for(let j=0;j<=count;j++){
      const x=-a+j*pitch
      column(f,x,-b-.216,z,top,.226,weather)
      if(j<count){
        const door=k<0?Math.abs(j+.5-count/2)<doors/2:backDoor&&j===(count-1)/2
        const y=k<0?-b+recess:-b
        panel(f,x+pitch/2,y,pitch-.362,z,top,door,weather)
        if(!door&&k<0&&form.glass){
          const foot=z+(top-z)*.274+.191
          f.block('plain',x+pitch/2,y-.135,foot,pitch-.541,.036,top-foot-.626,0x4c514c,B)
          for(const u of [-.25,0,.25])
            f.block('plain',x+(.5+u)*pitch,y-.168,foot,.074,.087,top-foot-.601,red,B)
        }
      }
    }
    beam(f,-b-.427,top,w-1.764,count)
    const side=frame(g,0,0,k*turn)
    side.block('base',0,-a-.163,z,2*b,.203,.74,stone,W,1.334)
    beam(side,-a-.301,top,d-1.729,3)
  }
  palaceRoof(g,0,0,w,d,e,rise,w-d*(form.hip?.889:.474),0,detail,false,!form.hip)
}

// A lower open three-bay 抱厦. The rounded top returns under the main
// slope. A second full hip would cover the side doorways and ridge.
function baosha(g){
  const {block,grid,quad,band,face}=g
  const w=15.944,e=5.912,n=-11.176,z=1.197,roofN=-5.428
  block('base',0,-9.4015,.063,16.526,3.377,z-.209,shade,B,1.604)
  block('path',0,-9.4015,z-.146,16.591,3.377,.146,pale,B,1.172)
  for(let j=0;j<4;j++){
    const x=(j-1.5)*4.627
    column(g,x,n+1.276,z,e-.949,.218)
    for(const [h,l,d,c] of [[.029,.61,1.26,dark],[.342,1.313,.643,green],[.55,.856,1.854,0x67492b]])
      block('plain',x,n+1.276,e-.949+h,l,d,.179,c,B)
  }
  beam(g,n+1.224,e-.944,15.247,3,1.463)
  block('plain',0,(n+roofN)/2,e-.195,w-.285,roofN-n-.446,.149,dark,B)
  const pt=(x,t,y=0)=>[x,n+(roofN-n)*t,e+1.482*Math.sin(Math.PI*.86*t)**1.393+
    .434*Math.abs(x*2/w)**7*(1-t)**4+y]
  const rows=[]
  for(let i=0;i<=12;i++){
    const t=i/12,row=[]
    for(let j=0;j<=32;j++)row.push([pt(w*(j/32-.5),t),j/5.6,t*3.148])
    rows.push(row)
  }
  grid('glaze',rows)
  for(let j=0;j<32;j++){
    const a=w*(j/32-.5),b=a+w/32
    quad('rafter',[pt(a,0,-.173),pt(b,0,-.173),pt(b,0),pt(a,0)],0xdabc91,R)
  }
  for(const k of signs){
    const x=k*w/2
    for(let i=0;i<12;i++){
      const a=pt(x,i/12),b=pt(x,(i+1)/12)
      face('plain',[[x,n+3.036,e-.167],a,b],0x873225,W)
      band('ridge',a,b,.217,0xf1c671,R)
    }
    steps(frame(g,0,0,k*turn),-k*9.283,-8.298,2.919,z,6,.358)
    steps(g,k*1.838,-11.091,2.057,z,6,.412)
    balustrade(g,[k*.741,-13.512,.179],[k*.741,-11.113,z])
    const u=k*4.879
    block('plain',u,-12.815,.147,1.291,1.242,.167,stone,B)
    for(const [h,r,t,H] of [[.314,.467,.395,.212],[.526,.561,.712,.624],[1.15,.75,.727,.102]])
      g.drum('bronze',u,-12.815,h,r,t,H,0x567068,B,18)
    for(const x of [u-.993,u+.993]){
      block('base',x,-12.824,.121,.576,.571,.207,stone,B)
      g.drum('plain',x,-12.824,.328,.193,.128,.429,pale,B,8)
      g.drum('plain',x,-12.824,.757,.213,.099,.247,stone,B,8)
    }
  }
  quad('carving',[[-.69,-13.556,.151],[.69,-13.556,.151],[.69,-11.076,z],[-.69,-11.076,z]],pale,B)
}

function range(g,w,d,e,h,count,door=true,weather=false){
  const {block,band,drum}=g,z=.539,b=-d/2+.741,pitch=(w-.651)/count
  deck(g,w-.106,d-.262,z)
  block('plaster',0,0,z,w-.168,-2*b,e-z-.143,plaster,W)
  block('plain',0,0,e-.242,w-.04,d-.205,.116,dark,B)
  block('tie',0,b-.163,e-.649,w-.144,.43,.453,0xd8c6a2,B,pitch)
  for(let i=0;i<=count;i++){
    const x=pitch*(i-count/2)
    drum('plain',x,b-.217,z,.168,.151,.168,pale,B,8)
    drum('column',x,b-.217,z+.168,.119,.116,e-z-.733,weather?0xb6987b:0xce9a8e,B,8)
    if(i===count)continue
    const m=x+pitch/2,l=m-pitch*.414,r=m+pitch*.414
    const front=door&&(count===20?i%5===2:i===Math.floor(count/2))
    const low=front?z+.044:z+.828
    if(!front)block('base',m,b-.081,z,pitch-.132,.217,.828,stone,W)
    band('door',[l,b-.11,low],[r,b-.11,low],e-.691-low,0xbf8476,B,3)
    band('lattice',[l+.079,b-.128,1.658],[r-.079,b-.128,1.658],e-2.589,weather?0xa18f76:0xd3b49a,B,4)
    for(const u of [-.25,0,.25])
      band('plain',[m+u*pitch-.029,b-.154,1.64],[m+u*pitch+.029,b-.154,1.64],e-2.522,red,B)
    if(front&&count<10)steps(g,m,-d/2+.131,Math.min(3.705,pitch*.88),z,3)
  }
  pitchRoof(g,w,d,e,h,true)
}

function openWalk(g,w,d,count,enclosed=false){
  const {block,drum,band}=g,z=.746,e=3.628
  deck(g,w,d-.072,z)
  block('plain',0,0,e-.2,w,d-.114,.121,dark,B)
  for(const k of signs){
    const n=k*(d/2-.421)
    block('tie',0,n,e-.739,w,.392,.456,0xd8b790,B,w/count)
    block('plain',0,n,e-.283,w,.513,.131,green,B)
    for(let i=0;i<=count;i++){
      const x=(w-.263)*(i/count-.5)
      drum('base',x,n,z,.158,.159,.136,pale,B,8)
      drum('column',x,n,z+.136,.105,.103,e-z-.736,0xde9a87,B,8)
      if(enclosed&&i<count){
        const b=x+(w-.263)/count
        band('plain',[x,n,z],[b,n,z],.338,red,B)
        band('plain',[x,n,z+.338],[b,n,z+.338],e-z-1.081,0x3e4f50,B)
      }
    }
  }
  pitchRoof(g,w,d,e,4.767,true)
}

function enclosure(g,w,d,h){
  const {block}=g
  block('base',0,0,.034,w,d+.047,.724,shade,W,1.786)
  block('plaster',0,0,.758,w,d,h-1.593,plaster,W)
  block('plain',0,0,h-.835,w,d+.096,.146,0xa57542,W)
  pitchRoof(g,w,d+.219,h-.641,h,true)
}

// Gate roof, jambs and the red double leaves sit inside an opening in
// the wall. Closed leaves are recessed so the depth reads from both sides.
function gate(g,w,d,h,open=false){
  const {block,drum}=g,top=h-1.407,r=w*.172,b=d/2-.333
  block('path',0,0,.066,w-.057,d+.249,.157,pale,P,1.068)
  for(const k of signs){
    const x=k*(r+w/2)/2,span=w/2-r
    block('base',x,0,.216,span,2*b+.062,.461,pale,B)
    block('plaster',x,0,.677,span,2*b,top-1.413,plaster,W)
    block('plain',k*(r+.071),0,.219,.192,2*b+.04,top-.839,red,B)
    const xp=open?k*(r-.099):k*(r/2+.007)
    block('door',xp,0,.243,open?.134:r-.014,open?r-.017:.136,top-.939,0xce8975,B)
    if(!open)for(let j=0;j<5;j++)for(let i=0;i<4;i++)
      block('bronze',xp+(i-1.5)*r/4,-.096,.585+j*(top-1.741)/5,.064,.071,.064,0xcea45d,B)
    for(const side of signs){
      drum('plain',side*(r+.205),k*b,.224,.205,.179,.151,stone,B,8)
      drum('column',side*(r+.205),k*b,.375,.129,.113,top-1.087,0xdb9d8c,B,8)
    }
    block('tie',0,k*b,top-.736,w-.103,.359,.429,0xd9bfa4,B,w/3)
  }
  block('plain',0,0,top-.736,w-.141,2*b,.619,dark,B)
  palaceRoof(g,0,0,w,d,top,1.066,w-d*.614,0)
}

function lantern({block,drum,quad},x,n){
  block('plain',x,n,.128,.914,.884,.158,pale,B)
  for(const [z,r,t,h] of [[.286,.373,.325,.203],[.489,.272,.104,.236],
    [.725,.112,.101,.473],[1.198,.144,.248,.163]])
    drum('plain',x,n,z,r,t,h,stone,B,8)
  block('plain',x,n,1.361,.762,.731,.093,0x343432,B)
  block('plain',x,n,1.454,.68,.65,.718,0xa19c8c,B)
  for(const k of signs){
    for(const s of signs)block('plain',x+k*.337,n+s*.331,1.442,.064,.062,.757,0x343732,B)
    for(const t of [-.159,.159])block('plain',x+t,n+k*.336,1.454,.036,.046,.716,0x4a4740,B)
  }
  for(let j=0;j<4;j++){
    const p=(i,t)=>[x+Math.cos((i+.5)*turn)*(.733-.469*t),
      n+Math.sin((i+.5)*turn)*(.733-.469*t),2.176+.226*t]
    quad('plain',[p(j,0),p(j+1,0),p(j+1,1),p(j,1)],0x454844,R)
  }
  drum('plain',x,n,2.386,.272,.234,.052,0x3c3b35,B,8)
  drum('plain',x,n,2.438,.114,.031,.129,0x373830,B,8)
}

function renxiang(g){
  const {block,quad}=g
  // Run the wall coping over the doorway. The separate hood is visible
  // below it on the western side in the museum's close-up.
  block('plaster',0,0,4.257,3.739,1.941,2.898,plaster,W)
  pitchRoof(g,3.739,2.169,7.34,8,true)
  for(const k of signs){
    const x=k*1.752
    block('plain',x,-1.076,.159,1.222,.523,.494,pale,B)
    block('plain',x,-1.098,.653,1.027,.413,3.348,gold,B)
    block('tieLower',x,-1.317,.816,.887,.073,3.086,0x9d9d64,B)
    for(const h of [1.51,2.364,3.14]){
      const p=(i,r)=>[x+.321*r*Math.sin(i*Math.PI/8),-1.372,h+.373*r*Math.cos(i*Math.PI/8)]
      for(let i=0;i<16;i++)quad('plain',[p(i,1),p(i+1,1),p(i+1,.74),p(i,.74)],green,B)
    }
    block('door',k*.534,-.663,.295,1.041,.182,3.543,0xe29e8d,B)
    block('plain',k*1.09,-.635,.275,.151,.71,3.69,red,B)
    for(let j=0;j<7;j++)for(let i=0;i<5;i++)
      block('bronze',k*(.156+.191*i),-.801,.654+j*.434,.074,.106,.074,0x997244,B)
    lantern(g,k*3.621,-1.862)
  }
  block('tie',0,-1.262,3.838,4.883,.478,.622,0xc5bc87,B,1.85)
  block('plain',0,-1.549,3.891,1.861,.119,.641,gold,B)
  block('plain',0,-1.622,3.947,1.741,.079,.527,blue,B)
  palaceRoof(g,0,-1.338,5.97,1.824,4.572,.719,4.27,0)
  steps(g,0,-.886,2.372,.374,2)
}

function zhai(shop,add){
  const a=-.0143
  add(40605850,a,(_g,q)=>{
    const g=frame(shop,q.x+.004,q.n+2.261,a)
    mainHall(g,28.187,16.637,6.314,3.71,1.197,5,3)
    baosha(g)
    // Sloped vermilion surround and blue ground of the vertical board.
    // Preserve the photographed scale. Do not substitute modern lettering.
    const tile=(x,n,b,t,col,off)=>{
      const p=(u,z)=>[u,-7.273-(z-3.129)*.246-off,z]
      g.quad('plain',[p(x,b),p(n,b),p(n,t),p(x,t)],col,B)
    }
    tile(-.693,.693,3.336,5.391,0x84221c,0)
    tile(-.481,.481,3.653,5.229,blue,.029)
    for(const k of signs)tile(k*.609-.079,k*.609+.079,3.129,5.512,red,.067)
  })
  add(40605851,a,g=>{
    mainHall(g,31.592,13.67,5.929,3.438,.958,7,3)
    for(const k of signs)steps(g,k*6.411,-6.23,3.127,.958,5)
  })
  // A glazed cross-passage and a pair of narrow covered return walks.
  add(687018970,a,g=>{
    openWalk(frame(g,0,0,turn),10.023,5.773,4,true)
    for(const k of signs)openWalk(frame(g,k*3.996,-.836,k<0?Math.PI:0),2.124,4.838,1,true)
  })
  for(const k of signs){
    const angle=a-k*turn
    add(k<0?40605858:40605857,angle,g=>range(g,12.581,k<0?10.227:9.293,4.576,7,3))
    add(k<0?685441255:685441251,angle,g=>openWalk(g,8.371,k<0?2.398:3.009,3))
    add(k<0?685441244:685441240,angle,()=>{
      const x=k<0?76.741:114.944,n=k<0?661.851:661.05
      openWalk(frame(shop,x,n,angle),17.738,3.166,11)
      for(const s of signs){
        const u=k<0?79.979:111.677
        openWalk(frame(shop,u,n+s*7.79,a),3.481,2.105,2)
      }
      if(k<0)range(frame(shop,78.764,674.13,angle),6.754,3.477,4.264,5.927,2,false)
      else range(frame(shop,113.38,673.527,angle),6.792,2.387,4.281,5.94,2,false)
    })
    add(k<0?685441235:685441236,a,g=>range(g,k<0?7.784:7.024,k<0?3.481:4.339,4.217,6,2,false))
  }
  add(685441237,turn+a,g=>range(g,4.94,4.353,4.181,6,2,false))
  add(42623320,a,g=>gate(g,6.992,3.157,6))
  add(42623321,a-turn,renxiang)
  add(40605855,Math.PI-.014,g=>range(g,37.518,5.812,5.731,8,9))
  add(685428160,a,g=>range(g,4.683,5.899,5.796,8,1,false))
}

function yuqing(shop,add){
  const a=-.0269
  // 工字殿: central door only on the front. The two rows of three
  // windows on the sides of the passage face separate light courts.
  add(43525087,a,g=>{
    mainHall(g,19.706,10.466,6.139,3.434,.883,5,1,true)
    g.block('base',0,-5.699,.067,9.476,2.144,.669,shade,B,1.651)
    g.block('path',0,-5.699,.736,9.534,2.144,.147,pale,B,1.35)
    for(const k of signs)steps(frame(g,0,0,k*turn),-k*5.729,-4.766,1.649,.883,4)
  })
  add(43525088,a,g=>mainHall(g,20.237,10.854,5.971,3.228,.883,5,1,true))
  add(40605841,a+turn,g=>{
    const {block}=g
    deck(g,5.221,7.056,.87)
    block('plaster',0,0,.87,5.138,5.654,3.68,plaster,W)
    for(const k of signs){
      const side=frame(g,0,0,k<0?0:Math.PI)
      for(const x of [-1.692,0,1.692])panel(side,x,-2.827,1.604,.87,4.09,false,true)
      side.block('tie',0,-2.926,4.088,5.242,.476,.511,0xd5be9b,B,1.692)
    }
    pitchRoof(g,5.309,7.296,4.731,6.696,true)
  })
  // 40605853 is a distinct northern building. The museum places the
  // 继德堂 board *inside* the rear of the I-shaped pair.
  add(40605853,-.013,g=>range(g,19.607,9.803,6.51,9,5,true,true))
  for(const k of signs){
    const angle=-.012-k*turn
    add(k<0?40605854:40605856,angle,()=>{
      const g=frame(shop,k<0?121.986:150.377,k<0?653.153:653.074,angle)
      range(g,k<0?59.503:58.901,k<0?6.514:6.027,5.869,8.251,20,true,true)
      const x=k<0?126.266:147.14,n=k<0?680.172:679.706
      openWalk(frame(shop,x,n,-.012),k<0?1.507:1.117,5.409,1,true)
    })
    add(k<0?40605859:40605860,angle,g=>range(g,k<0?9.592:10.199,k<0?8.067:7.729,5.329,8.526,3,true,true))
    add(k<0?685505673:685505672,-.013,g=>range(g,k<0?7.104:4.794,3.754,4.263,6,2,false))
  }
  add(40605852,-.019,g=>{
    mainHall(g,21.288,11.012,6.188,3.479,.878,5,1,true)
    steps(g,0,-4.901,4.468,.878,5)
  })
  add(42623340,-.012,g=>gate(g,7.029,3.727,7,true))
  add(685505668,turn-.013,g=>gate(g,7.134,3.317,7))
  add(42623332,turn-.013,g=>range(g,7.639,6.413,5.86,8,2,false))
  add(42623342,-turn-.013,g=>range(g,14.635,4.807,5.97,8,3))
  add(685505667,-.013,g=>gate(g,4.386,2.537,7,true))
  add(42623338,-.013,g=>{
    gate(g,6.954,2.486,6.137)
    g.block('plaster',0,0,5.796,7.028,1.997,1.547,plaster,W)
    pitchRoof(g,7.028,2.519,7.356,8,true)
  })
}

const walls=[
  [685428156,19.084,1.519,-.011,5],[685428155,20.163,1.523,-.013,5],
  [685441234,5.935,.882,-.013,5],[685441233,5.363,.911,-.013,5],
  [639122648,78.774,1.931,turn-.01,8],[685312513,156.817,2.239,-.01,8],
  [638807626,50.499,2.543,-.011,8],[685428157,4.041,1.083,-.013,6],
  [685428158,4.618,1.147,-.013,6],[685428159,4.09,1.913,turn-.011,8],
  [685505671,6.884,1.145,-.012,5],[685505669,8.712,1.054,-.013,5],
  [685505666,8.578,.939,-.013,5],[685505665,10.188,.972,-.012,5],
  [639165634,13.886,2.514,-.011,8],[639165633,14.962,2.507,-.012,8]
]

export const zhaiYuqingTrees=[
  [85.872,662.147,8.339,3.125],[106.384,661.821,7.686,2.589],
  [82.215,610.235,8.03,3.126],[110.318,610.486,8.122,3.053],
  [143.896,654.348,5.383,1.866]
]

export function buildZhaiYuqing(shop,ways){
  const ids=new Set()
  function add(id,angle,build){
    const q=ways.get(id)
    if(!q)return
    build(frame(shop,q.x,q.n,angle),q)
    ids.add(id)
  }
  zhai(shop,add)
  yuqing(shop,add)
  // 687015107–109 are the three sloping stone surfaces at the 抱厦
  // stair. They carry building=yes but are part of 40605850.
  if(ids.has(40605850))
    for(const id of [687015107,687015108,687015109])if(ways.has(id))ids.add(id)
  for(const [id,w,d,a,h] of walls)add(id,a,g=>enclosure(g,w,d,h))
  for(const [x,n,w,d,h] of [[95.441,635.592,46.164,64.438,.122],
    [95.916,676.589,45.808,17.556,.124],[136.105,639.672,35.591,89.892,.119]])
    shop.block('court',x,n,h,w,d,0,0xcfcbc3,P,.652)
  return ids
}

export {steps,range,gate,enclosure,mainHall}
