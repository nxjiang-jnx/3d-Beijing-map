import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {hip} from './westCoreRooms.js'
import {glyph} from './palaceChangyin.js'
import {arcade} from './westQianmenArcade.js'

const both=[-1,1],stone=0xd6cdbb,iron=0x535955,R='roof',B='building'

// The main entrance and bays are based on the architect's south view.
// https://www.biad.com.cn/project/id/59/
// https://www.biad.com.cn/upload/202105/1620799911525.jpg
// https://commons.wikimedia.org/wiki/File:National_People%27s_Congress_Building_(20200904130106).jpg
// The entrance is on the south bar of the three-court building, 118.
function npcFront(site){
  const g=frame(site,0,-45.221,0)
  const pale=0xd0c7b9,warm=0xddd3c6,dark=0x4b5556,bronze=0xd9a341
  const f=frame(g,0,-.279,0)
  f.block('plain',0,.017,.14,129.193,.574,29.719,warm,B)
  // Stone lintels and returns stand proud of the continuous glass foyer.
  f.block('plain',0,-.398,.839,29.377,.192,23.729,0x365561,B)
  for(let i=-7;i<=7;i++){
    const x=i*1.926
    f.block('plain',x,-.558,.894,.094,.128,23.61,0x71888c,B)
    if(Math.abs(i)<5){
      f.block('plain',x,-.773,1.032,1.812,.233,3.41,0x354447,B)
      f.block('plain',x+.855,-.96,1.052,.126,.224,3.438,0x85755c,B)
    }
  }
  for(let j=0;j<=11;j++)f.block('plain',0,-.627,1.017+2.077*j,29.316,.138,.103,0x768784,B)
  f.block('plain',0,-.971,24.004,34.184,2.231,2.284,warm,B)
  for(const k of [-1,1]){
    f.block('plain',k*15.873,-1.074,.863,2.682,2.932,24.312,warm,B)
    f.block('plain',k*14.392,-1.167,1.072,.337,2.978,23.026,0xb6ad9f,B)
    const screen=frame(f,k*19.278,-.31,0)
    for(const side of [-1,1])for(let j=0;j<5;j++)
      screen.block('plain',side*.627,-.061,1.779+j*4.521,.793,.205,3.087,dark,B)
    for(let i=0;i<9;i++){
      const x=k*(23.484+i*4.406)
      for(let j=0;j<5;j++){
        const w=j?2.941:1.552,z=j?1.612+4.44*j:1.202
        f.block('plain',x,-.367,z,w,.138,3.101,0x405868,B)
        f.block('plain',x,-.511,z+.05,.088,.182,3.121,0x848982,B)
        f.block('plain',x,-.483,z-.048,w+.232,.413,.118,0xb1a99f,B)
        f.block('plain',x,-.503,z+2.18,w,.084,.093,0x737f81,B)
        for(const s of [-1,1])f.block('plain',x+s*(w*.5+.056),-.409,z-.019,.119,.164,3.25,0xafa8a0,B)
      }
    }
    f.block('plain',k*41.116,-.547,5.144,40.712,.467,.33,0xc0b7aa,B)
    f.block('plain',k*62.237,-.358,1.254,1.243,.188,23.512,0x435b64,B)
  }
  for(let j=-15;j<=15;j++)f.block('plain',j*4.095,-.342,26.677,3.471,.157,2.016,dark,B)
  f.block('plain',0,-1.782,29.048,139.568,4.297,.847,warm,R)
  f.block('plain',0,-1.758,29.895,139.961,4.612,.179,0x654734,R)
  for(let j=-66;j<=66;j++)f.block('plain',j*1.034,-1.992,28.721,.247,3.583,.359,0x847867,B)
  for(let j=0;j<6;j++)f.block('slab',0,-2.841-j*.622,.09,33.924,1.432,1.049-.164*j,pale,B)
  for(const k of both){
    f.block('plain',k*75.813,.133,.139,22.422,.372,29.087,warm,B)
    f.block('plain',k*75.682,-1.734,29.048,23.611,4.318,.869,warm,R)
    for(let i=0;i<4;i++)for(let j=0;j<5;j++){
      const z=1.382+j*4.418,x=k*(67.484+i*4.097)
      f.block('plain',x,-.147,z,2.607,.194,3.134,dark,B)
      f.block('plain',x,-.287,z,.077,.111,3.136,0x938e84,B)
      f.block('plain',x,-.215,z-.14,2.904,.353,.162,0xbfb8ab,B)
    }
    f.block('plain',k*84.869,-.196,1.733,1.867,.211,25.403,0x405868,B)
  }
  // Red field and decorative gilt rim at the head of the glazed opening.
  const pt=(i,r,n)=>[r*Math.cos(i*Math.PI/20),n,21.284+r*Math.sin(i*Math.PI/20)]
  for(let j=0;j<40;j++){
    f.face('plain',[[0,-.962,21.284],pt(j,1.697,-.962),pt(j+1,1.697,-.962)],0xa82d21,B)
    f.quad('plain',[pt(j,1.657,-.972),pt(j+1,1.657,-.972),pt(j+1,1.886,-.978),pt(j,1.886,-.978)],bronze,B)
  }
  for(const [x,z,r]of [[0,22.224,.432],[-.731,22.144,.178],[.731,22.144,.178],[-1.107,21.764,.173],[1.107,21.764,.173]]){
    const p=i=>[x+Math.sin(i*Math.PI/5)*r*(i%2?.408:1),-.988,z+Math.cos(i*Math.PI/5)*r*(i%2?.408:1)]
    for(let i=0;i<10;i++)f.face('plain',[[x,-.988,z],p(i),p(i+1)],bronze,B)
  }
  for(const [z,w]of [[20.316,2.337],[20.759,1.872],[21.017,1.432]])f.block('plain',0,-1.003,z,w,.126,.138,bronze,B)
  for(const k of [-1,1]){
    const fence=frame(g,k*43.231,-8.692,0)
    fence.block('plain',0,0,.128,49.128,.274,.373,0x96968e,B)
    for(let j=0;j<=154;j++)fence.block('plain',(j-77)*.319,0,.498,.046,.058,1.226,dark,B)
    for(const y of [.667,1.511])fence.block('plain',0,0,y,49.201,.11,.081,dark,B)
  }
}

// Three interior court voids of the NPC Standing Committee building remain
// open. The connecting strip and north and south bars follow the orthophoto.
function standingCommittee(shop){
  const f=frame(shop,-347.24,-1373.9,-.0118)
  function bar(x,n,w,d,a,levels){
    const g=frame(f,x,n,a),h=29.532
    g.block('slab',0,0,.184,w,d,h-.184,stone,B,2.52)
    g.block('plain',0,0,h,w+1.288,d+1.349,.637,0xb0aaa0,R)
    g.block('plain',0,0,h+.637,w-1.851,d-1.89,.241,0xaea99f,R)
    for(const s of both){
      if(n< -30&&s===1)continue
      const side=frame(g,0,0,s===1?0:Math.PI)
      const m=Math.round(w/3.892)
      for(let j=0;j<m;j++){
        const u=w*((j+.5)/m-.5)
        side.block('plain',u-w/m*.463,-d/2-.214,.447,.38,.519,h-.853,0xe0d9ca,B)
        for(let k=0;k<levels;k++){
          const y=1.355+k*3.991
          side.block('plain',u,-d/2-.038,y,2.043,.134,2.449,0x414e52,B)
          side.block('plain',u,-d/2-.136,y-.137,2.392,.296,.154,0xada79a,B)
          side.block('plain',u,-d/2-.114,y,.095,.114,2.463,0x988666,B)
        }
      }
    }
  }
  for(const k of both){
    bar(0,k*36.784,174.173,16.878,0,7)
    bar(k*76.634,0,56.633,20.849,Math.PI/2,7)
    if(k<0){npcFront(f);continue}
    const g=frame(f,0,k*45.317,Math.PI)
    g.block('plain',0,-.498,1.083,38.916,1.381,25.473,0x4e686e,B)
    for(let j=-9;j<=9;j++)g.block('plain',2.107*j,-1.239,1.093,.153,.178,25.451,0x929f9b,B)
    for(let i=1;i<=6;i++)g.block('plain',0,-1.424,1.071+i*4.041,38.632,.197,.171,0x818d8a,B)
    for(const t of both)g.block('plain',t*20.256,-.992,1.086,2.31,2.886,26.191,0xeee5d4,B)
    g.block('slab',0,-.994,26.403,43.125,2.672,2.871,0xd3c8b5,B,2.246)
    g.block('plain',0,-3.125,5.668,29.331,5.957,.558,0xa8a399,B)
    for(let j=-3;j<=3;j++)g.block('plain',j*4.136,-4.784,.69,.317,.32,5.046,0x706a5f,B)
    for(let j=0;j<7;j++)g.block('slab',0,-2.13-j*.808,.19,36.147,.854,1.131-j*.152,stone,B)
  }
  // Three inner rings in gardens7/-1_1/118. Aerials show a light
  // rectangular cover below the parapet in the central opening.
  for(const k of both){
    const u=.357+k*20.36
    bar(u,0,56.633,8.847,Math.PI/2,7)
    f.block('plain',u,0,30.41,7.516,55.353,.251,iron,R)
    for(let j=-4;j<=4;j++)f.block('plain',u,j*6.091,30.661,7.632,.351,.201,stone,R)
  }
  f.block('slab',0,0,.214,16.722,44.931,9.371,0xaea393,B,1.772)
  f.block('plain',0,0,9.585,16.899,45.167,.481,0xbdb9ad,R)
  f.block('plain',0,0,10.066,10.149,31.415,.286,0x818f8d,R)
  for(let i=-4;i<=4;i++)f.block('plain',0,i*3.412,10.351,10.15,.151,.113,stone,R)
  f.block('grass',-44.21,0,.161,37.931,54.082,.101,0xb4c597,'green')
  for(const k of both){
    f.block('slab',-44.153+k*9.312,0,.262,1.872,54.12,.042,stone,'ground')
    f.block('slab',-44.153,k*13.611,.262,37.799,1.812,.041,stone,'ground')
  }
  f.block('court',44.571,0,.199,39.722,55.318,.029,0xb59782,'ground')
  for(const k of both){
    f.block('plain',44.571,k*12.043,.228,18.682,22.113,.059,0x6c8b91,'ground')
    for(const t of both)f.block('plain',44.571+t*7.234,k*12.043,.287,.093,21.534,.041,0xd6d5c6,'ground')
  }
}

// Faceted opaque aluminium spandrels over the recessed glazed entrance.
// https://office-aio.com/zh/works/pageone
function bookshop(shop,ring){
  shop.wall('plain',ring,.123,14.105,0x787676,B)
  shop.horizontal('slab',ring,14.228,0xa19e96,R,2.764)
  for(let j=0;j<ring.length;j++){
    const [x,n]=ring[j],[u,v]=ring[(j+1)%ring.length]
    const len=Math.hypot(u-x,v-n)
    const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    const count=Math.max(1,Math.round(len/1.571))
    g.block('plain',0,-.04,.261,len,.122,4.712,0x435052,B)
    for(let i=0;i<=count;i++)g.block('plain',len*(i/count-.5),-.146,.286,.111,.156,4.702,0x866347,B)
    g.block('plain',0,-.223,4.887,len+.104,.947,.323,0x484643,B)
    g.block('plain',0,-.086,14.144,len+.062,.336,.304,0x72706b,R)
    if(len<7)continue
    for(let i=1;i<count;i++)g.block('plain',len*(i/count-.5),-.022,5.212,.028,.075,8.928,0x605f5d,B)
    const half=len/2-.593
    if(half<4.51)continue
    const outward=1.81
    const p=(t,z,lift=0)=>[t*half,-.269-outward*(z-5.24)/9.109-lift,z]
    // The offset skin returns to the original footprint at both ends.
    g.quad('plain',[p(-1,5.24),p(1,5.24),p(1,14.31),p(-1,14.31)],0x777775,B)
    g.quad('plain',[p(-1,14.31),p(1,14.31),[half,0,14.31],[-half,0,14.31]],0x777775,R)
    for(const k of both)g.quad('plain',[p(k,5.24),p(k,14.31),[k*half,0,14.31],[k*half,0,5.24]],0x6e6c69,B)
    const panel=(a,b)=>p((-.829+.334*b)+a*(1.669-.318*b),6.084+(5.242+1.431*a)*b,.065)
    g.quad('plain',[panel(0,0),panel(1,0),panel(1,1),panel(0,1)],0x425253,B)
    for(let i=1;i<count;i++){
      const a=i/count
      const v=(t,z)=>{const [x,n,h]=panel(t,z);return [x,n-.039,h]}
      g.quad('plain',[v(a-.002,0),v(a+.002,0),v(a+.002,1),v(a-.002,1)],0x9c988d,B)
    }
  }
  for(const [x,n,w,d]of [[-120.953,-1725.892,14.142,11.438],[-89.824,-1724.32,15.738,14.284],[-58.876,-1727.08,11.638,9.31]]){
    shop.block('plain',x,n,14.228,w,d,.387,0x707f7e,R)
    for(let j=-3;j<=3;j++)shop.block('plain',x+j*w*.132,n,14.615,.143,d,.163,stone,R)
  }
}
function beijingFun(shop){
  const f=frame(shop,-154.774,-1760.151,.018)
  // Stone bay frames, repeated tall glazing and brick pilasters.
  for(const k of both){
    const g=frame(f,k*12.331,0,k*Math.PI/2)
    g.block('slab',0,-.245,.298,65.182,1.021,17.293,0x9b7359,B,1.784)
    for(let j=-7;j<=7;j++){
      const x=j*4.17
      g.block('plain',x,-.834,.559,3.692,.752,15.938,0x3c5152,B)
      g.block('plain',x,-1.249,.571,.104,.134,15.94,0x937556,B)
      for(const z of [4.526,8.511,12.487])g.block('plain',x,-1.241,z,3.814,.238,.444,0xa3957d,B)
      g.block('slab',x+2.091,-.976,.189,.705,1.534,17.274,stone,B,2.357)
    }
    g.block('slab',0,-.729,16.899,65.387,2.311,.65,0xddd3bd,B)
    g.block('plain',0,-.617,17.549,65.773,2.523,.421,0x937151,R)
  }
  for(let i=-2;i<=2;i++){
    f.block('plain',0,i*11.092,18.264,11.923,9.364,1.117,0x526b6a,R)
    for(let j=-2;j<=2;j++)f.block('plain',j*2.182,i*11.092,19.381,.112,9.466,.175,iron,R)
  }
}
// The gold signs face north and east at the corner. Both the 2019 and
// 2023 street views show two storeys. The high-rise is behind the shop.
// Two street entrances documented on 17 February 2025.
// https://s.visitbeijing.com.cn/gallery/25011
// Decorative beam profiles and polychrome patterns are approximations.
function paintedGate(f,east){
  const red=0xac3026,gold=0xe9bb70,blue=0x293875,green=0x15544b
  for(let i=0;i<3;i++)f.block('slab',0,-.639-.367*i,.137,3.398,.921,.369-.114*i,stone,B)
  f.block('plain',0,-.341,.47,3.126,.426,3.11,0x383534,B)
  for(let j=-2;j<=2;j++)f.block('plain',j*.635,-.637,.477,.094,.221,2.212,0x71302c,B)
  for(const z of [.513,2.338,2.632])f.block('plain',0,-.613,z,2.903,.218,.106,0x702722,B)
  f.block('plain',0,-.698,2.722,2.925,.246,.737,east?0x351d1a:0x244343,B)
  glyph(f,0,-.838,3.088,2.505,.56,east?'樓豐泰':'京味小吃',gold)
  for(const k of both){
    f.block('plain',k*1.524,-.687,.429,.321,.741,4.737,green,B)
    f.block('plain',k*1.577,-1.222,3.243,.253,.441,1.787,red,B)
    f.block('plain',k*1.571,-1.122,4.791,.449,.796,.287,green,B)
    f.block('plain',k*1.571,-1.176,4.722,.397,.713,.094,gold,B)
    f.block('plain',k*1.233,-1.258,3.268,.535,.246,.246,blue,B)
    f.face('plain',[[k*1.438,-1.401,3.054],[k*.827,-1.401,3.426],[k*1.438,-1.401,3.426]],green,B)
    for(const [z,r,q,h,c]of [[3.016,.202,.158,.113,gold],[2.75,.054,.187,.276,blue],[2.824,.096,.192,.163,red],[3.129,.183,.146,.11,green]])
      f.drum('plain',k*1.563,-1.294,z,r,q,h,c,B,10)
    for(const z of [3.264,3.411,3.978,4.553])f.block('plain',k*1.577,-1.472,z,.264,.093,.097,z<3.4?gold:blue,B)
  }
  for(const [z,h,w,c]of [[3.45,.204,3.421,0x84a8a0],[3.654,.207,3.288,green],[3.861,.214,2.915,blue],[4.075,.256,2.912,red],[4.331,.284,2.909,green]]){
    f.block('plain',0,-1.151,z,w,.549,h,c,B)
    f.block('plain',0,-1.452,z,w,.049,.026,gold,B)
  }
  for(let j=-6;j<=6;j++){
    const x=j*.226
    for(const k of both)f.band('plain',[x,-1.486,3.673],[x+k*.105,-1.486,3.778],.048,0x93c3b9,B)
    f.block('plain',x,-1.466,4.158,.1,.057,.101,gold,B)
  }
  for(let j=0;j<4;j++)f.block('plain',0,-1.472,4.031+j*.14,.238+j*.219,.061,.14,j===0?gold:0x9eabb4,B)
  f.block('plain',0,-.871,4.623,4.541,1.88,.369,green,B)
  f.block('plain',0,-1.796,4.871,4.792,.274,.257,red,B)
  const cap=(i,t)=>[i*.224,-.038-t*2.083,5.77-t*.662+.221*Math.max(0,Math.abs(i)-8)**2/4]
  for(let i=-10;i<10;i++){
    f.quad('liuli',[cap(i,0),cap(i+1,0),cap(i+1,1),cap(i,1)],0x474956,R,.79,1.178)
    f.band('plain',cap(i,1),cap(i+1,1),.093,0x343845,R)
    f.block('plain',(i+.5)*.224,-1.964,4.877,.112,.118,.117,gold,B)
  }
  for(const k of both)f.band('plain',cap(k*10,0),cap(k*10,1),.226,0x464551,R)
}
function taifeng(shop){
  const g=frame(shop,-529.758,-1526.104,-.031)
  const wood=0x722725,slate=0x434048,gold=0xd7ac62
  g.block('base',0,0,.117,12.782,18.921,8.895,slate,B,1.659)
  g.block('plain',0,0,8.989,13.171,19.394,.349,0x343335,R)
  for(const [x,n,w,a,k] of [[0,9.467,12.777,Math.PI,-1],[6.414,0,18.887,Math.PI/2,1]]){
    const f=frame(g,x,n,a)
    const side=k<0?3:5
    f.block('plain',0,-.072,.107,w,.421,.762,0x3b3937,B)
    const pitch=(w-3.071)/side
    for(let j=0;j<side;j++){
      const X=-k*1.517+pitch*(j+.5-side/2)
      const gate=j===(k<0?0:side-1)
      if(gate)paintedGate(frame(f,X,0,0),k>0)
      else {
        f.block('plain',X,-.126,.816,pitch-.727,.271,2.585,0x353337,B)
        for(let c=-1;c<=1;c++)f.block('plain',X+pitch*c*.344,-.296,.774,.078,.138,2.664,wood,B)
        f.block('plain',X,-.309,2.391,pitch-.621,.139,.104,wood,B)
        f.block('plain',X,-.249,7.658,.627,.149,.344,0x2d2e2f,B)
        for(let l=0;l<4;l++)f.block('plain',X,-.339,7.693+l*.079,.641,.037,.028,0x52535a,B)
      }
      f.block('plain',X,-.159,4.979,pitch-.818,.193,1.875,0x716971,B)
      for(let c=-1;c<=1;c++)f.block('plain',X+(pitch-.819)*c*.5,-.301,4.949,.074,.143,1.919,wood,B)
      f.block('plain',X,-.338,6.856,pitch-.396,.257,.231,0xb93c36,B)
      for(const z of [6.859,7.065])f.block('plain',X,-.482,z,pitch-.384,.059,.039,gold,B)
      if(gate){
        for(let i=0;i<18;i++){
          const p=j=>[X+.492*Math.cos(j*Math.PI/9),-.28,7.78+.492*Math.sin(j*Math.PI/9)]
          f.band('plain',p(i),p(i+1),.052,gold,B)
        }
        f.block('plain',X,-.279,7.761,1.012,.103,.072,gold,B)
        for(const u of both)f.block('plain',X+u*.177,-.272,7.549,.083,.071,.518,gold,B)
      }
      f.drum('plain',X-k*pitch*.5,-.263,.671,.146,.153,7.963,0xa42c25,B,10)
    }
    const u=k*(w*.5-1.509)
    f.drum('plain',u-k*1.545,-.263,4.58,.152,.145,4.029,0xaa3026,B,10)
    f.block('plain',u,-.318,4.387,2.871,.271,4.333,0x3d3b43,B)
    for(let j=0;j<3;j++)glyph(f,u,-.502,7.919-j*1.341,1.137,1.237,'泰豐樓'[j],gold)
    for(let j=0;j<side+1;j++){
      const a=k*(w*.5-1.413-j*pitch)
      if(j===1)continue
      f.drum('plain',a,-1.109,2.695,.236,.439,.427,0xa02220,B,12)
      f.drum('plain',a,-1.109,3.122,.439,.215,.283,0xb33224,B,12)
      f.drum('plain',a,-1.109,2.36,.093,.063,.335,0xd4a53f,B,8)
      f.drum('plain',a,-1.109,3.405,.043,.048,.358,0x82634a,B,8)
    }
    for(const z of [4.143,8.941]){
      const d=z<5?1.147:1.221
      f.block('plain',0,-d*.5,z-.389,w+.852,d+.197,.379,0xb22a24,B)
      f.quad('liuli',[[-w*.5,0,z+.532],[w*.5,0,z+.532],[w*.5+.959,-d,z],[-w*.5-.959,-d,z]],0x3d414d,R,w/1.981,1.812)
      for(let i=0;i<Math.round(w/.247);i++)f.block('plain',i*.247-w/2,-d+.037,z-.071,.122,.286,.124,0x54555b,R)
    }
  }
  g.block('plain',-1.169,-2.767,9.314,7.932,10.624,.33,0x757671,R)
  for(let j=-1;j<=1;j++)g.block('plain',j*1.831-1.172,-4.261,9.644,1.413,1.286,.739,0x9f978b,R)
}
export function westAvenue(shop,details){
  standingCommittee(shop)
  for(const part of details){
    const [id,h]=part
    if(id===118)continue
    if(id===516){taifeng(shop);continue}
    if(id===519){arcade(shop,part[2]);continue}
    if(id===249){bookshop(shop,part[2]);continue}
    const mall=[248,249,250,254,255,256,257,882,883,886,891].includes(id)
    const brick=[248,254,256,882,886].includes(id)
    wing(shop,part,Math.round(h/(mall?4.913:4.113)),brick?0xac8265:mall?0xc9bca5:0xc9c3b6,
      [128,514,254].includes(id)?0x657785:0x949086,0,brick)
  }
  beijingFun(shop)
  for(const [x,n,w,d,h]of [[-400.143,-1551.733,61.11,17.632,15.61],[-494.081,-1547.681,25.313,18.678,13.481],
    [-239.23,-1566.367,43.513,19.19,16.041],[-214.92,-1688.79,28.712,13.64,23.488]]){
    const f=frame(shop,x,n,-.073)
    f.block('slab',0,0,h-.451,w,d,.767,0x96918b,R,2.073)
    for(let j=-3;j<=3;j++)f.block('plain',j*w*.133,0,h+.316,w*.084,d*.83,.341,0x707779,R)
  }
  for(const [x,n,w,d,a,z]of [[-243.818,-1746.111,25.5,12.562,.11,25.78],
    [-282.277,-1794.527,24.341,14.321,.104,25.11],[-237.816,-1786.719,23.163,12.84,.09,23.36],
    [-205.517,-1786.568,21.849,12.951,.067,22.292]])
    hip(frame(shop,x,n,a),w,d,z+2.172,2.351,0x655e55)
}
