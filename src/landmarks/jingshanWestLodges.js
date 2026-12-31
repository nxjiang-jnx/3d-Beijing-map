import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'
import {oval,tube} from './palaceInnerCourts.js'

// Jingshan West Street, the bend at Xibanqiao and the west park wall.
// WGS84 controls © OpenStreetMap contributors (ODbL), 25081292, 29201967,
// 523775815, 523775836 and 478118220. June and December 2025 Beijing-3.
// Street checks, Wikimedia Commons curids 85662705, 115229241, 153562752,
// 182362970, 182362978, 182362983, 182362989, 182362993 and 182362999.
// No street images are used as materials. Lamp spacing, openings behind
// the walls, storey heights and the small park roofs are interpretations.
const pi=Math.PI,west=-pi/2
const {cos,sin}=Math
const B='building',R='roof',W='wall',G='ground'
const brick=0x888683,plinth=0x9d9890,grey=0x666562,dark=0x393932
const white=0xd1c5ae,wood=0x72332a,red=0x933629,gold=0xd7a143

export const westLodgeTrees=[
  [-242.422,1075.12,12.71,4.634],[-242.114,1084.723,14.83,4.863],
  [-241.839,1092.871,14.83,4.316],[-241.712,1105.34,15.447,5.163],
  [-241.628,1113.791,16.215,5.462],[-241.601,1123.519,15.66,5.113],
  [-241.578,1132.611,13.85,4.842],[-241.343,1144.768,13.334,4.74],
  [-241.113,1154.37,14.287,4.527],[-240.798,1165.353,12.465,4.263],
  [-240.773,1176.81,15.337,4.38],[-240.387,1186.874,14.982,5.546],
  [-240.293,1195.249,15.324,5.326],[-240.036,1206.832,14.264,4.864],
  [-239.821,1216.642,13.362,4.713],[-230.551,1132.107,9.788,3.75],
  [-229.315,1184.427,11.656,3.443],[-229.137,1193.197,10.338,3.928],
  [-218.811,1085.129,12.837,4.633],[-196.806,1098.311,12.553,4.213],
  [-178.226,1096.389,14.71,4.413],[-185.173,1109.922,14.281,5.276],
  [-188.696,1120.417,13.047,5.622],[-198.771,1129.654,11.287,4.682],
  [-199.722,1137.041,15.477,4.414],[-192.884,1133.067,14.64,5.713],
  [-197.155,1159.667,12.051,3.751],[-201.375,1173.26,15.82,5.352],
  [-202.817,1183.131,13.379,4.968],[-202.573,1193.654,14.88,4.126],
  [-199.155,1200.673,13.669,4.154],[-199.918,1210.549,14.67,5.83],
  [-194.672,1070.47,15.382,4.881],[-204.671,1070.487,14.791,5.143],
  [-214.183,1070.32,12.631,4.141],[-224.629,1070.96,14.617,5.467],
  [-235.113,1070.927,12.47,4.147]
]

// Hard gable roof. The two eaves, end courses, ridge and raised cover
// tiles occupy distinct depths. Ribs continue to the top of each slope.
export function panRoof(g,w,d,eave,rise,body=grey,kick=.15){
  const a=w/2,b=d/2,tiles=Math.round(w/.263),dx=w/tiles
  for(const k of signs){
    const p=(x,t,h=0)=>[x,k*b*(1-t),eave+rise*t*(1-kick+kick*t)+h]
    const sample=(i,t)=>[p(-a+i*dx/4,t,[0,.014,.079,.014][i%4]),i/32,t*b/1.836]
    g.grid('clay',Array.from({length:6},(_,j)=>Array.from({length:4*tiles+1},(_,i)=>sample(i,j/5))),body,R)
    g.block('plain',0,k*(b-.041),eave-.174,w,.136,.19,dark,R)
    g.quad('rafter',[p(-a,0,-.18),p(a,0,-.18),p(a,.299,-rise*.299-.18),p(-a,.299,-rise*.299-.18)],
      0x8e7966,R,w/.37,1.17)
    for(let j=0;j<tiles;j++){
      const x=(j+.5)*dx-a
      const rim=t=>[x+.076*cos(t),k*(b+.029),eave+.009+.078*sin(t)]
      for(let i=0;i<7;i++)g.face('plain',[[x,k*(b+.03),eave],rim(2*pi*i/7),rim(2*pi*(i+1)/7)],body,R)
    }
    for(const s of signs){
      const x=s*a
      for(let j=0;j<5;j++){
        const t=j/5,u=(j+1)/5
        const low=v=>[x,k*b*(1-v),eave-.249]
        g.quad('slab',[low(t),low(u),p(x,u),p(x,t)],0x96948e,B,.473,1.24)
        g.quad('plain',[p(x,t,.084),p(x,u,.084),p(x-.16*s,u,.084),p(x-.16*s,t,.084)],body,R)
        g.band('plain',p(x+.014*s,t,-.074),p(x+.014*s,u,-.074),.172,grey,R)
      }
    }
  }
  g.block('plain',0,0,eave+rise-.026,w+.101,.312,.193,grey,R)
  g.block('plain',0,0,eave+rise+.16,w+.191,.197,.108,body,R)
}

// Sash rails, recessed glazing, a projecting sill and either the small
// timber lattice or split metal sashes of the corner building.
export function windowBay(g,x,n,z,w,h,c,wooden,blind=0){
  const s=wooden?.067:.053
  g.block('plain',x,n,z,w,.114,h,dark,B)
  for(const k of signs){
    const m=x+k*w*.232
    g.block('plain',m,n-.058,z+.086,w*.439,.052,h-.151,wooden?0x494840:0x435354,B)
    if(blind)g.block('plain',m,n-.091,z+h*(1-blind),w*.401,.011,h*blind-.092,0x979082,B)
    g.block('plain',x+k*(w-s)*.5,n-.128,z,s,.115,h,c,B)
  }
  g.block('plain',x,n-.128,z,s,.091,h,c,B)
  for(const height of [0,h*.71,h-.052])g.block('plain',x,n-.131,z+height,w,.126,.063,c,B)
  if(wooden){
    for(let j=-2;j<=2;j++)if(j)g.block('plain',x+j*w/6,n-.151,z,.024,.049,h,c,B)
    for(let j=1;j<4;j++)g.block('plain',x,n-.158,z+j*h*.177,w,.042,.022,c,B)
  }
  g.block('slab',x,n-.107,z-.104,w+.172,.287,.102,plinth,B,1.61)
}

export function yardRange(shop,x,n,a,w,d,e,h,count,door,roof,wall,facade=wood){
  const g=frame(shop,x,n,a),b=d/2-.332,span=(w-.682)/count
  g.block('slab',0,0,.108,w-.217,b*2+.076,.553,plinth,B,1.264)
  g.block('lime',0,0,.661,w-.306,b*2,e-.803,wall,B)
  for(const side of signs){
    const f=frame(g,0,0,side>0?0:pi)
    const front=side>0
    f.block('plain',0,-b,e-.43,w-.214,.136,.245,front?wood:grey,B)
    for(let j=0;j<count;j++){
      const u=span*(j+.5-count/2)
      if(front&&j===door){
        f.block('plain',u,-b-.076,.273,span*.823,.189,e-.706,0x54201e,B)
        for(const s of signs){
          f.block('plain',u+s*span*.19,-b-.182,.365,.366*span,.099,e-.958,red,B)
          f.block('plain',u+s*span*.19,-b-.242,.533,.295*span,.043,.701,wood,B)
          windowBay(f,u+s*span*.19,-b-.205,1.429,span*.31,e-2.13,wood,true)
          f.block('plain',u+s*.087,-b-.261,1.061,.044,.092,.205,gold,B)
        }
        f.block('slab',u,-b-.517,.131,span*.925,.803,.191,0xc8bfae,B,1.013)
      }else if(front||j%3!==0){
        const high=front?.953:1.731
        windowBay(f,u,-b-.018,high,span*(front?.648:.407),e-high-.599,facade,front)
      }
      if(front){
        f.block('plain',u-span/2,-b-.095,.567,.124,.188,e-.881,facade,B)
        f.block('base',u-span/2,-b-.087,.303,.23,.231,.29,plinth,B)
      }
    }
  }
  panRoof(g,w,d,e,h-e-.268,roof)
}

function cornerHouse(shop){
  // OSM 523775815: a two-storey bent range. The street wall jogs
  // twice at its southern end and the north cross wing is deeper.
  const g=frame(shop,-231.993,1092.727,-.0169)
  g.block('slab',0,0,.114,10.409,37.621,.704,0x99968d,B,1.68)
  g.block('lime',0,0,.818,10.214,37.438,5.358,0xb4a18a,B)
  g.block('slab',8.982,10.543,.119,10.611,16.464,.723,plinth,B,1.79)
  g.block('lime',8.982,10.543,.842,10.447,16.367,5.258,0xa89780,B)
  g.block('slab',6.029,-3.593,.138,3.227,13.036,.571,plinth,B,1.64)
  g.block('lime',6.029,-3.593,.71,3.121,12.939,4.506,0xa59682,B)
  for(const [x,n,w,a,count,door] of [
    [-5.118,0,37.438,west,13,11],[0,-18.728,10.165,0,4,1],
    [9.738,2.408,8.663,0,3,-1],[3.937,18.777,20.125,pi,7,-1],
    [14.201,10.483,16.031,-west,5,2],[5.137,-14.368,8.554,-west,3,-1]
  ]){
    const f=frame(g,x,n,a),bay=w/count
    for(const [z,b,d,c] of [[.778,.073,.102,plinth],[3.172,.154,.126,0x897968],
      [3.331,.072,.175,white],[5.921,.156,.244,0x65594c]]){
      f.block('plain',0,-d/2,z,w,d,b,c,B)
    }
    for(let j=0;j<count;j++){
      const u=(j+.5-count/2)*bay
      if(j===door){
        f.block('plain',u,-.083,.213,2.131,.217,2.677,wood,B)
        f.block('plain',u,-.218,.327,1.863,.114,2.409,0x74382d,B)
        for(const k of signs){
          windowBay(f,u+k*.443,-.239,1.418,.763,1.121,wood,false)
          f.block('plain',u+k*.081,-.347,1.088,.034,.078,.289,gold,B)
        }
        f.block('slab',u,-.603,.084,2.423,1.227,.203,0xb1aea3,B,1.221)
        f.block('plain',u,-.673,2.966,2.884,1.339,.149,0x554f47,B)
        for(const side of signs)f.block('plain',u+side*.91,-.455,2.731,.078,.867,.237,grey,B)
      }else windowBay(f,u,-.034,1.107,bay*.584,1.464,0x786453,false,j%4===0?.39:0)
      windowBay(f,u,-.054,4.023,bay*.616,1.511,0x675848,false,j%3===1?.36:0)
    }
    for(const s of signs){
      const X=s*(w/2-.283)
      tube(f,[[X,-.118,.413,.057],[X,-.118,5.671,.057],[X,-.279,5.953,.057],[X,-.279,6.346,.057]],0x747770,8)
    }
  }
  panRoof(frame(g,0,0,pi/2),38.332,11.467,6.196,1.273,0x606056)
  panRoof(frame(g,9.577,10.486,0),10.562,17.267,6.231,1.422,0x686761)
  g.block('slab',6.429,-3.609,5.216,3.873,13.446,.223,0xb0a997,R,1.364)
  for(let i=0;i<4;i++)g.block('plain',6.681,-8.148+i*3.174,5.447,1.697,2.799,.126,0x858381,R)
}

function lantern(g,x,n,h){
  const r=.297
  oval(g,x,n,h,r,r,.235,0xb52519,0,24)
  for(let j=0;j<12;j++){
    const a=j*pi/6
    tube(g,Array.from({length:9},(_,i)=>{
      const b=(i/8-.5)*2.381,t=.301*cos(b)
      return [x+t*cos(a),n+t*sin(a),h+.237*sin(b),.005]
    }),0xd7a248,5)
  }
  for(const k of signs)g.drum('plain',x,n,h+k*.21-.019,.132,.142,.043,gold,B,18)
  g.drum('plain',x,n,h-.404,.058,.036,.18,0xe6a943,B,13)
  g.drum('plain',x,n,h+.226,.009,.009,.303,dark,B,6)
}

export function screen(g,a,b,n,h,col){
  const x=(a+b)/2,w=b-a
  g.block('slab',x,n,.098,w,.518,.42,0x978d7f,W,1.061)
  const cinnabar=(col>>16)>1.4*((col>>8)&255)
  g.block(cinnabar?'plaster':'lime',x,n,.518,w,.427,h-.518,col,W)
  g.block('plain',x,n,h-.198,w,.536,.15,0x776f65,W)
  panRoof(frame(g,x,n,0),w+.013,.827,h+.082,.222,0x66645d)
}

function westPortal(shop,n,important){
  const g=frame(shop,-237.988+(n-1105)*.009,n,west)
  const half=important?1.695:1.963,h=important?2.947:3.257
  for(const k of signs){
    g.block('slab',k*half,0,.101,.513,.84,.473,0x827e74,W)
    g.block(important?'plaster':'lime',k*half,0,.574,.447,.797,h-.512,important?0xa8523d:0x978974,W)
    g.block('plain',k*(half-.303),-.089,.321,.152,.227,h-.502,wood,B)
    const span=half-.376
    g.block('plain',k*span/2,.023,.343,span-.012,.133,h-.625,red,B)
    for(let i=1;i<6;i++)g.block('plain',k*i*span/6,-.055,.383,.012,.017,h-.711,0x651f18,B)
    for(const y of [.623,h-.594])g.block('plain',k*span/2,-.103,y,span,.095,.134,wood,B)
    const ringX=k*.157
    g.block('plain',ringX,-.072,1.317,.131,.101,.152,0x50382b,B)
    tube(g,Array.from({length:13},(_,i)=>[
      ringX+.064*cos(i*pi/6),-.152,1.29+.064*sin(i*pi/6),.012
    ]),0xbc9258,6)
    g.drum('base',k*(half-.285),-.462,.159,.162,.155,.214,plinth,B,8)
    if(important)lantern(g,k*(half+.24),-.681,2.453)
  }
  g.block(important?'plaster':'lime',0,0,h-.307,2*half+.471,.771,.449,important?0x9a4533:0x938474,W)
  g.block('plain',0,-.442,h-.335,2*half+.253,.142,.167,wood,B)
  panRoof(g,2*half+.912,1.407,h+.147,.387,0x5e5f5b)
  g.block('slab',0,-.344,.157,2*half-.417,1.231,.176,0xbdb4a5,B,1.07)
  if(important){
    // Geotag of the red number plate: (-240.16,1138.61) on the pavement.
    g.block('plain',-1.347,-.506,2.124,.613,.068,.49,0xede8d7,B)
    g.block('plain',-1.347,-.549,2.139,.587,.031,.461,0xb32a22,B)
    glyph(g,-1.347,-.572,2.497,.516,.118,'景山西街',0xf3e8d2)
    glyph(g,-1.347,-.572,2.296,.333,.222,'50',0xf3e8d2)
  }else{
    for(const k of signs){
      const x=k*(half+.196)
      g.block('plain',x,-.462,2.231,.287,.167,.439,0x473f33,B)
      g.block('plain',x,-.561,2.282,.234,.042,.336,0xdbc7a0,B)
    }
  }
}

function westYards(shop){
  // The narrow west-facing courts have independent ridges around the
  // recess. The high source estimate over 129 includes a tree canopy.
  // No high-rise silhouette can be seen along the street in March 2021.
  shop.block('court',-226.138,1163.12,.156,21.94,101.55,0,0xc5bdad,G,1.028)
  yardRange(shop,-225.831,1120.484,-.009,16.411,13.693,3.388,5.142,5,2,0x696864,0xb6a38a)
  yardRange(shop,-220.864,1132.949,west+.004,11.557,8.211,3.267,4.791,4,1,0x5f615c,0xbdb09b)
  yardRange(shop,-225.777,1144.999,-.012,17.483,12.995,3.673,5.41,6,3,0x625e5a,0xa89d8b)
  yardRange(shop,-225.505,1164.11,-.013,17.181,14.763,3.981,5.951,5,1,0x595955,0xb3a393)
  yardRange(shop,-220.656,1184.618,west-.006,26.16,7.978,3.266,4.832,8,4,0x63615b,0xb3a489,0x53493b)
  yardRange(shop,-225.522,1205.616,-.018,17.286,16.138,4.058,6.241,5,2,0x595a55,0xbaa895)
  for(const [x,n,w,d] of [[-230.9,1138.21,12.18,1.89],[-229.8,1185.49,14.136,1.715],
    [-227.42,1143.62,1.827,12.29],[-226.041,1183.899,1.895,24.37]])
    shop.block('path',x,n,.177,w,d,0,0xd8c9ac,G,1.372)
  for(const [lo,hi,h,col] of [[1075.562,1090.07,2.667,0xa79780],[1090.07,1136.701,2.941,0xb5a086],
    [1140.529,1154.426,2.941,0xa34e3e],[1154.426,1178.97,3.146,0x9e4836],
    [1183.31,1214.717,3.119,0x9a4837]]){
    const n=(lo+hi)*.5,f=frame(shop,-237.988+(n-1105)*.009,n,west-.009)
    screen(f,(lo-hi)/2,(hi-lo)/2,0,h,col)
  }
  westPortal(shop,1138.614,true)
  westPortal(shop,1181.14,false)
  // The lane between the rear row and park wall remains open.
  const lane=frame(shop,-212.493,1168.132,west+.004)
  lane.block('path',0,0,.146,161.47,6.612,0,0xb7a994,G,1.418)
  lane.block('slab',0,2.957,.153,161.47,.382,.066,plinth,G,1.141)
}

export function lowCover(shop,x,n,w,d,h,colour,pitch,slats){
  const f=frame(shop,x,n,-.013)
  const span=w/slats
  f.block('slab',0,0,.137,w-.371,d-.38,.319,brick,B,1.567)
  f.block('lime',0,0,.455,w-.45,d-.446,h-.466,0xb5aa97,B)
  for(let j=0;j<slats;j++){
    const u=span*(j+.5-slats*.5)
    if(j===0){
      f.block('plain',u,-d/2+.194,.317,span*.73,.107,2.342,0x50524a,B)
      for(const k of signs)windowBay(f,u+k*span*.167,-d/2+.124,1.013,span*.279,1.427,grey,false)
    }else windowBay(f,u,-d/2+.147,1.255,span*.661,1.107,plinth,false)
  }
  const a=w/2,b=d/2
  f.block('plain',0,0,h-.117,w,d,.119,0x726e64,R)
  const pt=(x,t,z=0)=>[x,-b+d*t,h+.043+t*pitch+z]
  for(const s of signs)f.quad('plain',[pt(s*a,0,-.071),pt(s*a,1,-.071-pitch),pt(s*a,1),pt(s*a,0)],grey,R)
  f.band('plain',pt(-a,1,-.075-pitch),pt(a,1,-.075-pitch),pitch+.081,0x736d60,R)
  f.quad('plain',[pt(-a,0),pt(a,0),pt(a,1),pt(-a,1)],colour,R)
  const m=Math.round(w/.567)
  for(let i=0;i<=m;i++){
    const x=w*(i/m-.5)
    f.band('plain',pt(x,0),pt(x,1),.046,grey,R)
    f.quad('plain',[pt(x,0,.046),pt(x+.022,0,.046),pt(x+.022,1,.046),pt(x,1,.046)],white,R)
  }
}

function serviceYard(shop){
  shop.block('path',-188.87,1088.488,.147,30.497,18.703,0,0xb1a791,G,1.226)
  lowCover(shop,-177.784,1085.168,10.189,4.79,3.181,0xd2d2c4,.329,4)
  lowCover(shop,-178.369,1080.935,7.884,3.672,2.612,0x7a806d,.19,3)
  lowCover(shop,-190.391,1084.129,10.014,5.543,3.037,0xb8b3a3,.467,4)
  lowCover(shop,-202.239,1084.216,3.737,5.164,2.722,0x99947e,.183,2)
  yardRange(shop,-198.257,1092.78,-.009,12.252,4.873,3.105,4.217,4,1,0x6d6760,0xb3a18a)
  // Paving continues up the inside of the long red wall. The two-season
  // image shows an interrupted path and a turn toward the wooded slope.
  const walk=frame(shop,-205.124,1149.068,pi/2-.003)
  walk.block('path',0,0,.167,104.631,3.911,0,0xcaaf87,G,1.121)
  const spur=frame(shop,-197.967,1154.363,-.441)
  spur.block('path',0,0,.168,14.483,2.419,0,0xc6ad89,G,1.11)
  shop.block('path',-204.174,1143.612,.186,6.762,4.865,0,0xb8ad95,G,1.194)
}

function publicWay(shop){
  const f=frame(shop,-240.131,1144.742,west-.012)
  f.block('path',0,0,.161,145.017,4.323,0,0xc1b49f,G,1.257)
  f.block('slab',0,-2.227,.114,145.111,.244,.121,0xb7ad98,G,1.046)
  for(const [x,n] of westLodgeTrees.slice(0,15)){
    shop.block('slab',x,n,.162,1.549,1.587,.093,0xa09480,G)
    shop.block('plain',x,n,.257,1.311,1.314,.021,0x5b503d,G)
  }
  shop.block('path',-219.013,1071.994,.157,46.944,4.312,0,0xc8b798,G,1.131)
  for(const [x,n] of [[-242.07,1099.231],[-241.626,1140.871],[-241.117,1188.228]]){
    shop.drum('plain',x,n,.239,.153,.113,.737,0x524d42,B,10)
    shop.drum('plain',x,n,.957,.084,.054,7.517,0x777976,B,10)
    tube(shop,[[x,n,8.457,.056],[x-.09,n,8.679,.056],[x-.337,n,8.842,.051],
      [x-1.743,n,9.053,.048],[x-2.209,n,9.02,.054]],0x696e6b,8)
    oval(shop,x-2.442,n,9.016,.448,.184,.101,grey)
    oval(shop,x-2.446,n,8.933,.413,.16,.058,0xf2dfbc)
  }
}

export function buildJingshanWestLodges(shop,roofWall){
  cornerHouse(shop)
  westYards(shop)
  serviceYard(shop)
  publicWay(shop)
  for(const [a,b] of [
    [[-205.18,1076.53],[-176.034,1077.407]],
    [[-204.81,1086.11],[-205.18,1076.53]],
    [[-208.43,1089.75],[-204.81,1086.11]],
    [[-208.925,1215.32],[-208.43,1089.75]]
  ])roofWall(shop,a,b)
}
