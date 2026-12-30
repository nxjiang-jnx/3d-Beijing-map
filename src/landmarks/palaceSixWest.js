import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {mainHall} from './palaceZhaiYuqing.js'
import {base,steps,front,range,burner,courtPath} from './palaceNingGarden.js'
import {survey,gateway,wall} from './palaceInnerLanes.js'
import {crane,oval,tube} from './palaceInnerCourts.js'
import {pitchRoof} from './palaceChaofang.js'
import {rolledRoof,glyph} from './palaceChangyin.js'
import {buildQianXi,qianXiTrees} from './palaceQianXi.js'
import {buildShouan,shouanTrees} from './palaceShouan.js'
import {buildJianfu,jianfuTrees} from './palaceJianfu.js'

// 西六宫. © OpenStreetMap contributors, ODbL. 40631788–40631839,
// the cross gates and 1205187964/5. Compared to Beijing-3 2025 June
// and December, 1_-1_-1. Oblique projection of the eaves is displaced
// north of the footprints. Roof pitches and bronze forms are estimates.
// Palace Museum. Exterior photographs, room counts and roof types.
// https://www.dpm.org.cn/explore/building/236450.html 永寿宫
// https://www.dpm.org.cn/explore/building/236475.html 太极殿
// https://www.dpm.org.cn/explore/building/236486.html 储秀宫
// https://www.dpm.org.cn/explore/building/236507.html 咸福宫
// https://www.dpm.org.cn/explore/building/236517.html 翊坤宫
// https://www.dpm.org.cn/explore/building/236529.html 体和殿
// https://www.dpm.org.cn/explore/building/236544.html 体元殿
// https://www.dpm.org.cn/explore/building/236554.html 丽景轩
// https://www.dpm.org.cn/explore/building/236583.html 同道堂
// The dedicated 同道堂 entry and dc/18015[1024].jpg show 歇山,
// whereas the summary in 236507 says 硬山. Use the photographed return.
const E=Math.PI/2,N=Math.PI,B='building',R='roof',W='wall'
const pale=0xe1d9c7,stone=0xaba497,red=0x8b3027,gold=0xdcb260
const green=0x365547,light=0x60796a,dark=0x233f38,wood=0x69281c

export const sixWestTrees=[
  ...qianXiTrees,...shouanTrees,...jianfuTrees,
  [-101.72,703.87,9.46,3.873],[-82.19,703.1,10.12,3.24],
  [-99.41,711.73,8.57,3.47],[-84.63,711.48,9.17,3.76],
  [-100.341,757.716,8.736,3.4],[-83.224,758.681,7.743,3.142],
  [-102.431,811.412,11.15,3.89],[-80.424,811.21,11.78,3.984],
  [-156.686,706.229,9.761,3.606],[-138.119,706.01,8.916,3.831],
  [-155.791,810.953,9.012,3.491],[-139.409,810.618,9.248,3.618],
  [-159.846,822.733,8.441,2.412],[-133.466,821.339,9.61,2.898]
]

function tablet(g,title,n,z,vertical,weather=false){
  const width=vertical?1.056:2.603,h=vertical?1.481:.826
  g.block('plain',0,n,z-h/2,width,.162,h,weather?0x766d5a:wood,B)
  g.block('plain',0,n-.091,z-h/2+.061,width-.111,.048,h-.122,weather?0xc7bb96:0x203f70,B)
  for(const k of signs){
    g.block('plain',0,n-.129,z+k*(h/2-.079),width-.115,.048,.045,weather?stone:gold,B)
    g.block('plain',k*(width/2-.082),n-.13,z-h/2+.086,.044,.05,h-.17,weather?stone:gold,B)
  }
  if(vertical)for(let j=0;j<title.length;j++)
    glyph(g,0,n-.143,z+.411-j*.408,.405,.409,title[j],weather?0x514a36:gold)
  else glyph(g,0,n-.144,z,width-.338,h-.21,[...title].reverse().join(''),weather?0x514a36:gold)
}

function pedestal(g,x,n,h=.674){
  for(const [z,r,t,H,col] of [[.136,.334,.291,.114,stone],[.25,.236,.168,h-.413,pale],
    [h-.163,.17,.288,.122,stone],[h-.041,.314,.314,.092,pale]])
    g.drum('base',x,n,z,r,t,H,col,B,8)
}
function well(g,covered=true,curb=true){
  if(curb)for(const [h,r,t,H,c] of [[.107,.866,.791,.117,stone],[.224,.69,.526,.412,pale],
    [.636,.574,.592,.137,stone],[.773,.386,.386,.012,dark]])
    g.drum('base',0,0,h,r,t,H,c,B,16)
  if(!covered)return
  // Four purlins leave daylight directly above the raised well curb.
  for(let i=0;i<4;i++){
    const q=frame(g,0,0,i*E)
    q.drum('base',1.169,-1.169,.126,.194,.176,.179,pale,B,10)
    q.drum('column',1.169,-1.169,.305,.121,.113,2.716,0xe9ae8b,B,10)
    q.block('tie',0,-1.17,2.942,2.596,.23,.241,pale,B,2.431)
    q.block('dougong',0,-1.183,3.183,2.715,.414,.334,0xd7d5bc,B,.78)
    q.grid('glaze',Array.from({length:6},(_,j)=>{
      const a=j*.2,r=1.784-1.457*a,z=3.526+1.173*a*(.754+.246*a)
      return signs.map(k=>[[k*r,-r,z],k*r*.494,a])
    }),0xefd2a0,R)
    q.band('plain',[1.784,-1.784,3.526],[.327,-.327,4.699],.092,gold,R)
    q.block('plain',0,-.327,4.668,.723,.112,.192,gold,R)
  }
}

// Central opening passes all the way through the rear halls. Smaller
// openings can also be seen in the flanking ears at the same latitude.
function through(g,w,d,count,H,z,rise,awning=false){
  const W0=w-1.66,D=d-1.551,open=W0/count-.087
  base(g,W0+.741,D+.649,z)
  for(const s of signs){
    g.block('plaster',s*(W0+open)/4,0,z,(W0-open)/2,D-2.061,H-.484,0xe4af9c,W)
    const f=frame(g,0,0,s>0?N:0)
    front(f,W0,D,z,H,count,[(count-1)/2],{clear:true,setback:1.012,glass:true,awning})
    steps(f,0,-D/2-.32,Math.min(3.841,open),z)
  }
  g.block('rafter',0,0,z+H-.532,W0+.623,D+.793,.392,0xad8461,R,1.944)
  pitchRoof(g,w,d,z+H,z+H+rise,true)
}

function halls(add){
  for(const [id,title,e,rise,z,bays,recess,weather] of [
    [40631817,'永寿宫',6.494,4.517,1.047,5,.361,false],
    [40631806,'翊坤宫',6.767,4.651,1.107,5,1.624,true],
    [40631826,'储秀宫',6.629,4.541,1.012,5,1.596,true],
    [40631788,'太极殿',6.685,4.462,1.038,5,1.658,true],
    [40631798,'长春宫',6.581,4.51,.949,5,1.435,false],
    [40631832,'咸福宫',6.873,4.696,1.188,3,.242,false],
    [40631833,'同道堂',5.517,3.126,.694,5,.316,false]
  ])add(id,0,(g,w,d)=>{
    mainHall(g,w,d,e,rise,z,bays,1,weather,id!==40631833,1,{porch:recess,hip:bays===3,glass:weather})
    const n=-d/2+.532
    steps(g,0,n,bays===3?6.493:4.393,z)
    if(id!==40631833)steps(frame(g,0,0,N),0,n,3.849,z)
    tablet(g,title,n+.168,e-.851,true,weather)
    for(const s of signs){
      if(weather){
        const a=(w-2.896)/10
        g.block('plain',s*a,n+.351,1.68,.408,.126,e-2.811,0xdbd5c1,B)
        g.block('plain',s*a,n+.276,1.801,.248,.059,e-3.028,0xbdb7a0,B)
      }
      if(id===40631833)for(const x of [3.36,6.016])pedestal(g,s*x,n-.768)
      if(id===40631817||id===40631788)pedestal(g,s*4.442,n-.754,1.072)
    }
  })
  for(const [id,title,H,z,rise] of [
    [40631812,'翔鳳爲林',5.237,.926,3.512],
    [40631789,'體元殿',5.328,.872,3.635]
  ])add(id,0,(g,w,d)=>{
    through(g,w,d,5,H,z,rise)
    tablet(g,title,-d/2+.461,H+z-.763,false,true)
  })
  add(40631822,0,(g,w,d)=>range(g,w,d,5,{z:.764,H:4.989,glass:true,rise:3.652}))
  add(40631799,0,(g,w,d)=>range(g,w,d,5,{name:'怡情書史',H:4.427,setback:.624,rise:2.716}))
  add(40631828,0,(g,w,d)=>{
    range(g,w,d,5,{H:4.531,glass:true,setback:.314,rise:2.725})
    tablet(g,'麗景軒',-d/2+.284,4.546,false,true)
    for(const s of signs){
      for(const x of [3.083,4.915,6.777,8.526])pedestal(g,s*x,-d/2-.641,.845)
      well(frame(g,s*10.988,-7.674,0),false)
    }
  })
  // Body of the north-facing three-bay stage behind 体元殿.
  add(1205187964,N,(g,w,d)=>{
    range(g,w,d,3,{H:4.437,z:1.289,cover:'none',open:true,stair:false})
    g.block('plain',0,d/2-.761,1.289,w-1.565,.265,3.992,wood,B)
    for(const k of signs){
      g.block('door',k*w*.304,d/2-.966,1.293,2.162,.17,3.019,0xbd806a,B)
      g.block('plain',k*(w/2-.826),.12,1.302,.235,d-1.71,.512,red,B)
      for(let j=0;j<4;j++)g.drum('column',k*(w/2-.81),-1.89+j*1.25,1.779,.079,.083,3.451,0xb28467,B,8)
    }
    g.block('lattice',0,d/2-.948,1.779,5.39,.114,2.648,0xd4b47c,B,1.381)
    rolledRoof(g,w,d,5.726,1.991,false)
  })
}

function sideRooms(add){
  for(const [west,east,H,rise,glazed,westName,eastName] of [
    [40631818,40631819,4.389,2.605,false],
    [40631816,40631821,4.295,2.661,false],
    [40631808,40631810,4.553,2.812,true],
    [40631809,40631807,4.383,2.511,true],
    [40631824,40631829,4.561,2.716,true],
    [40631827,40631830,4.322,2.653,true],
    [40631794,40631790,4.227,2.536,true,'樂道堂','怡興軒'],
    [40631802,40631805,4.562,2.762,false,'承禧殿','綏壽殿'],
    [40631803,40631800,4.295,2.555,true,'樂志軒','益壽齋'],
    [40631836,40631837,4.517,2.913,false],
    [40631834,40631835,4.289,2.884,false]
  ])for(const s of signs)add(s<0?west:east,-s*E,(g,w,d)=>{
    range(g,w,d,3,{H,rise,glass:glazed,name:s<0?westName:eastName,setback:glazed?1.297:.669})
  })
  // The shallow rooms against the side walls beside the main halls.
  for(const [id,a,count] of [[40631814,E,3],[40631815,-E,3],[40631792,E,3],
    [40631796,-E,3],[40631793,E,3],[40631797,-E,4],[42509096,0,1],
    [42509097,0,1],[42509094,0,1],[42509095,0,1]])
    add(id,a,(g,w,d)=>range(g,w,d,count,{H:3.872,rise:d*.308,setback:.449}))
  for(const [west,east,pass] of [
    [40631823,40631820,false],[40631811,40631813,true],
    [40631831,40631825,false],[40631795,40631791,true],
    [40631804,40631801,false],[40631839,40631838,false]
  ])for(const id of [west,east])add(id,0,(g,w,d)=>{
    if(pass)through(g,w,d,3,3.977,.544,1.448)
    else range(g,w,d,3,{H:3.886,cover:'roll',green:false,rise:1.463,setback:.521})
  })
  for(const [id,a] of [[42450634,0],[42450624,0],[42509098,E],[43485437,E],[42509116,E],
    [42509111,-E],[42450637,N],[42509114,-E],[42509115,E],[43485436,E]])
    add(id,a,(g,w,d)=>{
      const main=w>4.8
      gateway(g,w,d,main?5.498:4.896,main?1.37:1.002,main?'court':'lane')
      if(main)tablet(g,id===42450634?'翊坤門':'咸福門',-d*.299-.152,3.876,false)
    })
  add(1205187965,0,g=>well(g))
}

function stand(g,w,d){
  g.block('slab',0,0,.139,w,d,.165,stone,B)
  g.block('panel',0,0,.304,w-.156,d-.163,.289,pale,B)
  g.block('slab',0,0,.593,w+.074,d+.063,.12,pale,B)
}

// Hand-built copper deer and the facing pair of pearl-chasing dragons
// below 储秀宫. Antlers, brows, mane, claws and spots are approximate.
function deer(g){
  stand(g,1.762,1.106)
  for(const k of signs)for(const s of signs){
    const a=.462*k,b=.164*s
    tube(g,[[a,b,1.603,.134],[a*1.169,b,1.327,.077],[a*1.106,b,1.164,.058],
      [a*1.182+.054*s,b,.761,.042],[a*1.182+.054*s-.047,b,.713,.061]],green)
    oval(g,a,b,1.613,.227,.117,.266,green)
  }
  oval(g,0,0,1.671,.749,.271,.303,green)
  tube(g,[[-.457,0,1.616,.215],[-.618,0,1.878,.171],[-.712,.011,2.189,.126],
    [-.706,.015,2.426,.113]],green,12)
  oval(g,-.783,.014,2.447,.191,.126,.138,green)
  oval(g,-.957,.011,2.376,.153,.089,.087,green)
  oval(g,-1.084,.013,2.378,.047,.079,.051,dark)
  tube(g,[[.604,0,1.779,.062],[.734,0,1.914,.05],[.785,.012,1.874,.016]],light)
  for(const s of signs){
    oval(g,-.83,s*.117,2.469,.025,.018,.022,dark)
    tube(g,[[-.695,s*.091,2.521,.027],[-.624,s*.164,2.587,.051],[-.552,s*.205,2.656,.003]],green)
    tube(g,[[-.753,s*.052,2.552,.039],[-.696,s*.139,2.722,.033],[-.485,s*.192,2.911,.029],
      [-.394,s*.224,3.036,.017],[-.383,s*.227,3.121,.003]],green)
    for(let i=0;i<3;i++){
      const x=-.697+i*.093,z=2.713+i*.084,n=s*(.137+i*.028)
      tube(g,[[x,n,z,.023],[x-.022,n+s*.021,z+.103,.014],[x-.084,n+s*.038,z+.174,.002]],light)
    }
    for(let i=-4;i<=4;i++){
      const t=i*.105
      oval(g,t,s*.245*Math.sqrt(1-t*t*1.79),1.771+.037*(i%2),.028,.021,.024,light,0,6)
    }
  }
}
function pearlDragon(g){
  stand(g,2.082,1.327)
  const spine=[[-.688,0,2.108,.119],[-.36,.038,2.147,.144],[.013,.087,1.859,.123],
    [.167,.168,1.484,.186],[.332,.095,1.174,.191],[.668,.008,1.116,.148],
    [.863,-.078,1.337,.107],[.789,-.124,1.536,.081],[.58,-.164,1.489,.059],[.54,-.18,1.38,.003]]
  tube(g,spine,green,12)
  for(let j=1;j<7;j++){
    const [x,n,z,r]=spine[j]
    tube(g,[[x,n,z+r*.746,.053],[x+.065,n,z+r+.105,.035],[x+.105,n,z+r+.216,.003]],light)
  }
  oval(g,-.682,0,2.062,.249,.196,.154,green)
  oval(g,-.759,0,1.944,.116,.139,.083,green)
  oval(g,-.884,0,1.998,.189,.136,.069,light)
  oval(g,-.89,0,1.878,.172,.136,.039,green)
  oval(g,-.853,0,1.437,.168,.168,.168,light)
  for(const s of signs){
    oval(g,-.763,s*.178,2.069,.046,.031,.045,dark)
    tube(g,[[-.451,s*.052,2.041,.062],[-.308,s*.113,1.938,.056],
      [-.212,s*.156,1.651,.045],[-.096,s*.069,1.386,.014]],light)
    tube(g,[[.438,s*.164,1.109,.063],[.612,s*.24,.897,.052],[.758,s*.236,.723,.053],
      [.617,s*.239,.704,.028]],green)
    tube(g,[[-.582,s*.116,2.175,.046],[-.514,s*.161,2.313,.034],[-.371,s*.194,2.392,.004]],light)
    tube(g,[[-.901,s*.116,2.014,.021],[-.956,s*.318,1.973,.017],[-.739,s*.467,1.924,.01],
      [-.683,s*.478,2.008,.004]],light)
    for(const [x,z,dt] of [[.445,1.127,.313],[-.015,1.717,-.612]]){
      tube(g,[[x,0,z,.102],[x+.122,s*.186,z-.14,.084],[x+dt*.47,s*.281,z-.213,.062],
        [x+dt,s*.241,z-.383,.052]],green)
      for(const j of [-1,0,1])
        tube(g,[[x+dt,s*.241,z-.383,.034],[x+dt-.074,s*.241+.067*j,z-.39,.022],
          [x+dt-.126,s*.252+.083*j,z-.316,.003]],light,6)
    }
  }
}
function phoenix(g){
  stand(g,1.964,1.088)
  oval(g,0,0,1.737,.479,.227,.221,green)
  for(const s of signs){
    tube(g,[[.105,s*.135,1.664,.043],[.219,s*.176,1.384,.038],[.141,s*.159,.781,.032],
      [-.016,s*.174,.731,.016]],green)
    oval(g,.026,s*.142,1.826,.386,.143,.122,light)
    for(let j=0;j<5;j++)tube(g,[[.253,s*.127,1.792,.082],[.587,s*(.17+.046*j),1.626+j*.074,.069],
      [.897,s*(.18+.043*j),1.236+j*.102,.05],[.821,s*(.182+.045*j),.813+j*.135,.013]],j%2?green:light)
  }
  tube(g,[[-.327,0,1.73,.132],[-.512,0,2.066,.093],[-.467,0,2.311,.07],[-.497,0,2.48,.069]],green)
  oval(g,-.533,0,2.493,.131,.093,.094,green)
  tube(g,[[-.586,0,2.491,.046],[-.746,0,2.452,.028],[-.765,0,2.398,.002]],light)
  for(const k of [-1,0,1])tube(g,[[-.499,0,2.54,.031],[-.411,k*.052,2.617,.024],[-.284,k*.082,2.662,.006]],green)
}

function portico(g,w,d,count,kaishu){
  const pitch=w/count
  base(g,w,d-.189,.528)
  g.block('rafter',0,0,3.933,w,d-.134,.157,0xb97e61,R,1.283)
  for(const k of signs){
    for(let i=0;i<=count;i++){
      const x=(i-count/2)*pitch,y=k*(d/2-.374)
      g.drum('column',x,y,.544,.119,.113,3.256,0xebaa8f,B,10)
      g.drum('base',x,y,.528,.169,.151,.144,pale,B,8)
      if(i===count)continue
      g.block('tie',x+pitch/2,y,3.458,pitch,.342,.425,0xcad2b9,B,pitch)
      if(k>0&&kaishu){
        g.block('plain',x+pitch/2,y,.561,pitch-.198,.149,2.873,0x677368,W)
        g.block('lattice',x+pitch/2,y-.108,.941,pitch-.481,.122,2.084,0x909b81,W,1.366)
      }
    }
  }
  pitchRoof(g,w+.123,d,4.09,4.829,true)
}
function screen(g,w,h,title){
  for(let j=-2;j<=2;j++){
    const x=j*w/5
    g.block('plain',x,0,.374,w/5-.022,.211,h-.61,wood,B)
    for(const k of signs)g.block('lattice',x,k*.133,.941,w/5-.171,.074,h-1.778,0x966344,B,1.65)
  }
  for(const s of signs){
    g.block('base',s*(w/2-.169),0,.131,.492,1.352,.391,stone,B)
    g.block('plain',s*(w/2-.168),0,.522,.24,.29,h-.539,red,B)
  }
  pitchRoof(g,w+.289,.831,h,h+.485,true)
  if(title)tablet(g,title,-.269,h-.455,false,true)
}
function fittings(shop){
  for(const k of signs){
    burner(shop,-91.025+3.64*k,764.212)
    crane(frame(shop,-91.025+6.533*k,764.263,-k*E),.122)
    phoenix(frame(shop,-91.025+9.468*k,764.197,k<0?N:0))
    deer(frame(shop,-91.578+8.726*k,815.512,k<0?N:0))
    pearlDragon(frame(shop,-91.578+5.179*k,815.471,k<0?N:0))
    for(const [x,n,w] of [[-91.587+6.951*k,815.528,8.061],[-91.052+6.661*k,764.173,8.312]]){
      for(const s of signs){
        shop.block('plain',x,n+1.088*s,.748,w,.048,.046,green,B)
        for(let j=0;j<=16;j++)shop.block('plain',x+w*(j/16-.5),n+s*1.089,.177,.031,.044,.585,green,B)
      }
      for(const a of signs)shop.block('plain',x+a*w/2,n,.749,.048,2.211,.047,green,B)
    }
    // Two stone-mounted urns flank the central passage of 体和殿.
    const x=-91.164+k*8.144
    shop.drum('base',x,788.312,.154,.828,.776,.192,pale,B,16)
    for(const [z,r,t,H] of [[.346,.46,.561,.181],[.527,.561,.793,.449],[.976,.793,.757,.282],[1.258,.757,.852,.082]])
      shop.drum('plain',x,788.312,z,r,t,H,dark,B,20)
    shop.drum('plain',x,788.312,1.34,.719,.713,.012,0x21231f,B,20)
    // Short right-angle galleries enter each side wing's porch.
    for(const [x,n,w] of [[-91.456+11.894*k,803.023,6.364],[-91.512+12.828*k,817.691,4.42],
      [-147.193+11.589*k,746.551,6.84],[-147.186+12.761*k,763.748,4.31]])
      portico(frame(shop,x,n,n<770?N:0),w,2.212,2,n>800)
    // The swing is gone. Its upper timber frame is still in the porch.
    shop.block('plain',-91.052+k*1.571,767.947,1.074,.127,.177,4.246,wood,B)
  }
  shop.block('plain',-91.052,767.947,5.32,3.456,.2,.177,wood,B)
  screen(frame(shop,-91.557,754.838,-.012),5.379,3.277,'光明盛昌')
  screen(frame(shop,-147.273,803.597,-.013),4.726,3.059)
  screen(frame(shop,-147.787,698.586,-.012),6.491,3.659)
  for(const [x,n] of [[-79.431,701.78],[-79.196,782.642],[-135.255,830.823]])
    well(frame(shop,x,n,-.014))
}

function yards(shop){
  for(const [x,n,w,d] of [[-91.664,770.877,47.419,151.252],[-146.344,771.811,47.455,149.312]]){
    shop.block('court',x,n,.114,w,d,0,0xc8bdae,'ground',1.431)
    for(const s of signs)wall(frame(shop,x+s*(w/2-.104),n,E+.004),d,.486,3.765)
  }
  for(const [x,n,w] of [[-106.232,750.297,17.65],[-77.453,750.381,17.009],
    [-160.593,799.562,18.466],[-133.349,799.187,18.068]])
    wall(frame(shop,x,n,-.013),w,.667,3.814)
  for(const [x,n,m,w] of [[-92.023,695.351,716.425,3.433],[-91.501,746.338,767.256,3.311],
    [-91.131,779.814,790.79,3.226],[-91.528,802.717,819.079,4.517],
    [-147.281,696.614,715.693,3.566],[-147.144,727.636,734.563,3.528],
    [-147.258,753.856,765.317,3.836],[-147.182,799.499,814.781,3.475]])
    courtPath(shop,[x,n],[x+.011*(m-n),m],w,.147)
}

export function buildSixWest(shop,ways){
  const ids=[...buildQianXi(shop,ways,well),...buildShouan(shop,ways,through),...buildJianfu(shop,ways)]
  function add(id,bearing,draw){
    const q=ways.get(id)
    if(!q)return
    draw(...survey(shop,q,bearing))
    ids.push(id)
  }
  if(!ways.has(40631817))return ids
  yards(shop)
  halls(add)
  sideRooms(add)
  fittings(shop)
  return ids
}
