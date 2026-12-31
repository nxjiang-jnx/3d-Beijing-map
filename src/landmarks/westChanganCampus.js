import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {courtWall,hip} from './westCoreRooms.js'
import {wing} from './westCongressRooms.js'
import {campusSurvey} from './westChanganCampusSurvey.js'
import {smallWesternParadise} from './westChanganParadise.js'
import {streetRow,light,vent,edgeFrame} from './westChanganRow.js'

// 1_-3_-4. 2019–2023 street views against both 2025 ortho seasons.
// #1055, the pavilions and the four gates have individual footprints.
const B='building',R='roof',both=[-1,1],Q=Math.PI/2
const glass=0x4b5962,metal=0x5d5951,cream=0xd6cebd,brick=0xbdada2,slate=0x656f74

// 09002200122301011222284121C. North entrance, five levels,
// translucent high centre, two lines of mullions and long entrance hood.
function hospital(shop,[id,x,n,w,d,t,,,p]){
  const H=21.143
  wing(shop,[id,H,p],5,brick,0xd9d2c7,2,false,null,{0:H})
  const f=frame(shop,x,n,t+Math.PI),g=frame(f,0,-d/2,0)
  g.block('plain',0,.143,.138,w,.464,H-.279,brick,B)
  for(const k of both){
    for(let i=0;i<11;i++){
      const a=k*(15.876+i*3.531)
      for(let j=0;j<5;j++)light(g,a,1.147+j*4.029,1.881,1.647,glass,cream,2)
    }
    for(let j=1;j<5;j++)g.block('plain',k*34.146,-.193,j*4.029+.421,40.084,.271,.118,0x928176,B)
  }
  g.block('plain',0,-.443,.327,29.327,1.217,19.518,0x4a5b60,B)
  for(let j=-4;j<=4;j++){
    g.block('plain',j*3.559,-1.159,.274,.314,.824,19.618,0x383838,B)
    for(const z of [7.669,11.712,15.741])g.block('plain',j*3.559,-1.488,z,.441,.424,.481,metal,B)
  }
  for(let j=1;j<10;j++)g.block('plain',0,-1.096,j*1.914,28.971,.198,.124,metal,B)
  for(let j=-7;j<=7;j++)g.block('plain',j*1.921,-1.153,.327,.111,.122,3.85,cream,B)
  g.block('plain',0,-2.313,4.218,44.757,5.341,.467,0x504d46,B)
  g.block('plain',0,-1.53,19.56,29.744,3.671,.693,0xbbac94,B)
  glyph(g,0,-3.443,19.928,14.728,.664,'北京大学第一医院',0x802624)
  for(let i=0;i<5;i++)g.block('plain',0,-3.858-i*.439,.097,27.602,3.077,.291-.05*i,0xa9a299,B)
  for(let i=-1;i<=1;i++)g.drum('plain',i*3.732,-10.644,.132,.089,.088,13.714,0x96968d,B,8)
  f.block('plain',0,2.219,H-.296,28.035,21.552,3.262,0xafa798,R)
  for(const k of both)vent(f,k*31.488,-.219,H,13.647)
}

// Multi-faceted library and the three-storey arts wing.
function school(shop,[id,,,,,,,,p]){
  const H=id===219?13.236:11.469
  const tint=id===219?0xd3d2ca:0xccc6b5
  shop.wall('plain',p,.126,H-.126,tint,B)
  shop.horizontal('plain',p,H,slate,R)
  for(const [i,a]of p.entries()){
    const [g,w]=edgeFrame(shop,p,i)
    const count=Math.max(1,Math.round(w/4.366))
    for(let j=0;j<3;j++){
      const z=.931+j*(H-.398)/3
      for(let col=0;col<count;col++){
        const u=w*((col+.5)/count-.5)
        light(g,u,z,w/count*(id===219?.764:.585),id===219?2.215:1.561,glass,0x9a9b95,3)
        if(id===219&&j&&col===0)g.block('plain',u,-.463,z-.466,.796,.584,.527,cream,B)
      }
      g.block('plain',0,-.063,z+(H-.398)/3-1.076,w+.18,.873,.369,0xaba898,B)
    }
    g.block('plain',0,-.036,H-.131,w+.354,1.066,.384,cream,R)
  }
}
function pool(shop,[id,x,n,w,d,t,,,p]){
  const h=11.814
  wing(shop,[id,h,p],2,0xcdcbc4,0xc5c1b7,0,false,null,{4:h,1:h,2:h})
  const f=frame(shop,x,n,t)
  const g=frame(f,w*.5,0,Q)
  g.block('plain',0,.229,.141,d,.691,h-.081,0xe3dfd6,B)
  for(let i=-3;i<=3;i++){
    light(g,i*2.511,.922,1.987,2.047,glass,cream,3)
    if(i===-3||i===3)continue
    for(let j=0;j<3;j++){
      g.block('plain',i*2.512,-.218,5.003+j*1.697,2.242,.638,1.397,0x59616d,B)
      g.block('plain',i*2.512,-.427,5.003+j*1.697,2.241,.743,.155,0x918e8a,B)
    }
  }
  for(const k of both)g.block('plain',k*5.656,-.369,2.842,.974,1.331,3.157,0x928d82,B)
  f.block('plain',5.31,-1.743,h-.302,29.514,15.51,2.775,0xc3bdb2,R)
  f.block('plain',5.31,-1.743,h+2.473,29.976,15.894,.287,0xcfcbbf,R)
}

// 09002200121902031408534412L. The street elevation has two
// high returns framing a much lower recessed glazed connection.
function hotel(shop,[id,x,n,w,d,t]){
  const f=frame(shop,x,n,t)
  f.block('plain',0,0,.128,w,d,9.824,0xb7a58c,B)
  f.block('plain',0,0,9.952,w+.269,d+.307,.233,0x99988d,R)
  const g=frame(f,0,-d/2,0)
  for(let i=-4;i<=4;i++)for(const z of [1.141,5.144])light(g,i*4.613,z,2.443,3.024,glass,metal,2)
  g.block('plain',0,-.561,4.562,40.319,1.423,.563,0x9b8477,B)
  for(const [a,b,r] of [[-29.641,29.421,21.715],[31.651,25.151,24.406]]){
    const wing=frame(f,a,0,0)
    wing.block('plain',0,0,9.715,b,d,r-9.715,0xb9ad96,B)
    wing.block('plain',0,.219,r-.131,b+.682,d+.768,.586,0x59564d,R)
    for(const k of both){
      const edge=frame(wing,0,k*d*.5,k<0?0:Math.PI)
      edge.block('plain',0,-.24,.138,b-.512,.649,r-.276,0xc2b6a1,B)
      for(let j=0;j<(r>23?7:6);j++)for(let i=-2;i<=2;i++)
        light(edge,i*4.203,1.341+j*3.207,2.56,1.651,glass,metal,2)
      for(const s of both)edge.block('plain',s*(b/2-.503),-.144,.187,1.213,1.933,r+.394,0xbfae99,B)
      const flank=frame(wing,k*b*.5,0,k*Q)
      for(let i=-5;i<=5;i++)for(let j=0;j<(r>23?4:3);j++)
        light(flank,i*4.113,10.708+j*3.223,2.044,1.656,glass,metal,2)
    }
    vent(wing,0,.357,r+.455,14.911)
  }
}

function streetHall(shop,[id,x,n,w,d,t,,,p]){
  const h=9.701
  wing(shop,[id,h,p],2,0xbcbab0,0x80786a,0,false,null,{2:h})
  const f=frame(shop,x,n,t),g=frame(f,0,-d/2,0)
  g.block('plain',0,.019,.128,w,.471,h-.135,0xcccbc0,B)
  for(let i=-3;i<=3;i++){
    light(g,i*3.631,.916,2.963,2.998,0x849a97,0xa3a396,1)
    light(g,i*3.631,5.998,2.612,1.634,glass,metal,3)
  }
  g.block('plain',0,-.466,4.276,w+.194,1.781,.997,0xb4ad9f,B)
  g.block('plain',0,-.338,8.571,w+.441,1.377,.857,0xa8a396,B)
  g.block('plain',-2.1,-1.61,3.818,9.133,3.351,.502,0x9b988f,B)
  glyph(g,-2.1,-1.412,4.659,9.817,.501,'什刹海街道公共服务大厅',0x952e22)
  g.block('plain',-2.1,-.673,.359,7.366,1.226,3.459,0x474740,B)
  for(let i=-2;i<=2;i++)g.block('plain',i*1.767-2.1,-1.373,.394,.105,.122,3.34,0xa7a6a1,B)
}
function redStreet(shop,[id,,,,,,,,p]){
  const h=26.534
  wing(shop,[id,h,p],8,0xb4a186,0x878478,10,false,null,{20:h})
  const [g,w]=edgeFrame(shop,p,20)
  g.block('plain',0,.08,.131,w,.367,h-.149,0xb4a68c,B)
  g.block('plain',0,-.727,.137,w,1.827,7.168,0x655349,B)
  for(let j=-9;j<=9;j++){
    const x=j*w/19
    for(let i=0;i<6;i++)light(g,x,8.528+i*2.981,2.621,1.48,glass,0x969791,3)
    for(let i=0;i<2;i++)light(frame(g,0,-1.713,0),x,.928+i*3.383,3.144,2.13,0x4f4742,0x592a21,3)
    g.block('plain',x-w/38,-1.767,.239,.342,.548,6.999,0x6e3028,B)
  }
  g.block('plain',0,-1.861,3.441,w+.14,.667,.531,0x662f24,B)
  hip(frame(g,0,-1.421,0),w+.284,2.581,7.871,.726,slate)
}

export function campus(shop){
  smallWesternParadise(shop)
  const special={98:hospital,106:streetHall,204:hotel,213:pool,219:school,323:school,105:redStreet}
  for(const row of campusSurvey){
    const [id,x,n,w,d,t,h,fill,p]=row
    if([1055,1053,1054,1049,1052,1059].includes(id))continue
    if(special[id]){special[id](shop,row);continue}
    if(id===218){
      const f=frame(shop,x,n,t)
      f.drum('plain',0,0,.159,2.627,2.52,.414,0x908a7f,B,8)
      for(let i=0;i<8;i++)f.drum('plain',Math.cos(i*Math.PI/4)*2.047,Math.sin(i*Math.PI/4)*2.047,.53,.108,.095,2.712,0x793a2e,B,8)
      f.drum('plain',0,0,3.242,2.952,.13,1.97,0x555d5e,R,8)
      continue
    }
    if(id===214){
      // A sliver in the western outline runs along the pool wall.
      shop.wall('plain',p,.141,11.823,cream,B)
      shop.horizontal('plain',p,11.964,0xafb0ad,R)
      continue
    }
    if(id===211){
      wing(shop,[id,10.91,p],2,0xb69887,0x94aec9,4)
      const f=frame(shop,x,n,t)
      for(let i=0;i<10;i++){
        const a=(i-5)*1.861,b=a+1.861,z=u=>13.627-.0333*u*u
        f.quad('plain',[[-36.29,a,z(a)],[36.29,a,z(a)],[36.29,b,z(b)],[-36.29,b,z(b)]],0x93abc9,R)
        for(const k of both)f.quad('plain',[[k*36.29,a,10.59],[k*36.29,b,10.59],[k*36.29,b,z(b)],[k*36.29,a,z(a)]],glass,B)
      }
      continue
    }
    const high={318:[16.744,4],319:[21.144,7],321:[19.175,6],55:[17.531,5],207:[15.764,4]}
    const [roof,levels]=high[id]??[h,Math.max(1,Math.round(h/3.653))]
    const detailed=[350,351,352,318,319,321,324,362,347,55,207,210,346,51,52].includes(id)
    if(detailed){
      wing(shop,[id,roof,p],levels,id===55?0xc2a78e:0xbcb099,id===51?0xc8c6b9:0x757573,1)
      const f=frame(shop,x,n,t)
      if([318,319].includes(id))for(let i=-2;i<=2;i++){
        f.block('plain',i*10.317,.077,roof-.336,9.212,6.552,.492,0x8b8981,R)
        f.block('plain',i*10.317,.077,roof+.156,8.896,5.713,.141,0x455362,R)
      }
      if(id===55)courtWall(shop,-1208.343,2018.617,116.422,1.574,null,3.582)
    }else streetRow(shop,row)
  }
  courtWall(shop,-1436.711,1949.622,93.614,1.566,28.126,1.287)
}
