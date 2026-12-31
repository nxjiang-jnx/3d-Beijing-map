import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'

// North and South Xinhua Street. Matched by 2025 summer and winter
// roof outlines, 30 December 2022 street views and existing OSM corners.
// Heights, rear windows, grill spacing and canopy projection estimated.
const B='building',R='roof',sides=[-1,1]
const iron=0x474545,glass=0x485562,cream=0xcfc5b0

function wall(g,x,w,z,h,c,n=0){
  const a=x-w/2,b=x+w/2
  g.quad('path',[[a,n,z],[b,n,z],[b,n,z+h],[a,n,z+h]],c,B,w/.271,h/.084,a/.271,z/.084)
}
function air(g,x,z){
  g.block('plain',x,-.352,z,1.048,.586,.736,0xaea99f,B)
  for(let i=0;i<6;i++)g.block('plain',x-.08,-.663,z+.085+i*.106,.721,.065,.051,0x665f58,B)
  for(const k of sides)g.block('plain',x+k*.333,-.336,z-.124,.091,.689,.129,iron,B)
}
function tiled(g,w,d,h,r,col){
  const a=w*.5+.872,b=d*.5+.974,m=Math.max(.851,a-b*.792)
  for(const k of sides){
    g.quad('liuli',[[-a,b*k,h],[a,b*k,h],[m,0,h+r],[-m,0,h+r]],col,R,w/2.399,d/3.857)
    g.face('liuli',[[a*k,-b,h],[a*k,b,h],[k*m,0,h+r]],col,R)
    g.block('plain',0,k*(b-.047),h-.258,a*2,.168,.267,0x534a40,R)
    g.block('plain',a*k,0,h-.241,.174,b*2,.248,0x554d41,R)
    for(const j of sides)g.band('plain',[k*m,0,h+r],[a*k,b*j,h],.137,0x756d64,R)
  }
  g.block('plain',0,0,h+r-.092,m*2+.261,.359,.229,0x655e53,R)
  g.block('plain',0,0,h-.347,2*a-.192,2*b-.187,.342,cream,B)
}

// 09002200122212300906539221C and 09002200122212300906478281C.
// The narrow shop strip has two floors. Small segmental arches,
// stone sills, iron guards and deep, stepped pilasters face the street.
export function greyRow(shop,[,id,,p]){
  const h=9.33
  wing(shop,[id,h,p],2,0x938f85,0x6f6a62,1,false,null,{3:h})
  const g=frame(shop,-1152.883,-1155.685,-1.56947)
  const w=49.084,d=w/14,brick=0x706d69,red=0x662f29
  wall(g,0,w,.114,h-.114,0xaaa498)
  for(const [z,b,t,c]of [[.117,.324,.41,0x696763],[4.216,.33,.221,brick],[4.44,.632,.086,iron],[8.144,.523,.174,brick],[9.199,.595,.166,0x514c48]])
    g.block('plain',0,-b*.34,z,w+.152,b,t,c,B)
  for(let i=0;i<=14;i++){
    const x=(i-7)*d
    g.block('plain',x,-.089,.214,.573,.271,h-.403,brick,B)
    wall(g,x,.576,.221,h-.41,i%3?0x736f6a:0x6b6965,-.229)
    for(const z of [4.094,4.519,8.028,9.173])g.block('plain',x,-.16,z,.748,.443,.223,0x564f48,B)
    if(i%3===1)g.drum('plain',x+.263,-.386,.154,.061,.064,8.011,0xccc9be,B,8)
    if(i===14)continue
    const a=x+d/2
    g.block('plain',a,-.049,8.481,2.32,.132,.544,0x716e69,B)
    g.block('plain',a,-.133,8.547,2.171,.102,.412,0xbeb6a7,B)
    for(let j=0;j<2;j++){
      const door=!j&&i>=10&&i<=12
      const z=j?5.181:door?.453:1.363,t=j?7.151:3.263
      const shade=door?(i===11?0x586675:0x655e56):[0x393b39,0x434748,0x524646,0x555756][(i+2*j)%4]
      g.block('plain',a,-.052,z,1.576,.183,t-z,shade,B)
      for(const k of sides){
        g.block('plain',a+k*.749,-.164,z,.087,.155,t-z,red,B)
        g.band('plain',[a,-.192,t+.474],[a+k*1.038,-.192,t+.232],.113,0x62574e,B)
      }
      const p=(i,l,r)=>[a+(i/4-1)*r,-.178,t+l+.192*(1-(i/4-1)**2)]
      for(let l=0;l<8;l++){
        g.quad('plain',[p(l,0,.78),p(l+1,0,.78),p(l+1,.105,.813),p(l,.105,.813)],red,B)
        const q=p(l,0,.78),r=p(l+1,0,.78)
        g.quad('plain',[q,r,[r[0],-.178,t-.041],[q[0],-.178,t-.041]],shade,B)
      }
      g.block('plain',a,-.148,z-.099,1.873,.431,.132,j?cream:0xa49e91,B)
      g.block('plain',a,-.166,z,.084,.152,t-z+.124,red,B)
      g.block('plain',a,-.168,t-.394,1.61,.139,.092,red,B)
      if(door)g.block('slab',a,-.377,.143,2.142,.944,.253,0x948e84,B)
      if((!door&&i!==3&&i!==6)||i===10){
        for(let k=-4;k<=4;k++)g.block('plain',a+k*.162,-.314,z,.034,.054,t-z+.103,iron,B)
        for(const b of [z+.227,t-.295])g.block('plain',a,-.32,b,1.565,.068,.045,iron,B)
      }
    }
  }
  for(const [i,z]of [[2,3.152],[7,5.143],[10,3.267],[13,3.212]])air(g,(i-6.84)*d,z)
}

// 09002200122212300906366701C. Three broad window groups, a narrow
// stair bay and five storeys behind the bus parking area.
export function greenEaves(shop,[,id,,p,x,n,w,d,t]){
  const h=17.081
  wing(shop,[id,h,p],5,0xcfc7b7,0x828485,1,false,null,{3:h})
  const g=frame(shop,-1202.279,-1230.604,Math.PI/2+t)
  g.block('plain',0,.138,.108,22.645,.361,h-.197,0xd4cec3,B)
  for(let j=0;j<5;j++){
    const z=1.273+j*3.232
    for(const [a,b,c]of [[-7.88,4.963,4],[-1.817,5.072,4],[4.442,5.336,4],[9.223,1.977,2]]){
      g.block('plain',a,-.106,z,b,.146,1.608,j%2?0x596778:0x505b6b,B)
      for(let l=0;l<=c;l++)g.block('plain',a+b*(l/c-.5),-.221,z,.093,.145,1.66,iron,B)
      g.block('plain',a,-.217,z+1.238,b,.156,.083,iron,B)
      g.block('plain',a,-.137,z-.09,b+.217,.377,.118,cream,B)
    }
  }
  for(const z of [.204,3.735,13.474,16.551])g.block('plain',0,-.178,z,22.739,.612,.226,z<4?0x9c6551:cream,B)
  for(const i of [3.318,8.942])air(g,i,6.767)
  const top=frame(shop,x,n,t)
  for(const k of sides)for(const [f,a] of [[frame(top,0,k*d/2,k<0?0:Math.PI),w/2],[frame(top,k*w/2,0,k*Math.PI/2),d/2]]){
    f.quad('liuli',[[-a,.283,h+.314],[a,.283,h+.314],[a+.751,-.777,h-.028],[-a-.751,-.777,h-.028]],0x4a796b,R,9.71,1.318)
    f.block('plain',0,-.218,h-.224,a*2+.611,1.164,.221,0x999277,R)
  }
  const b=frame(g,3.487,-3.856,0)
  for(const k of sides)b.drum('plain',k*3.794,0,.137,.212,.193,3.792,cream,B,12)
  tiled(b,8.814,3.217,4.163,1.026,0x407561)
}

// 09002200122212300903354141C. North half in brick, south half in
// pale render. The change coincides with the two roof colours.
export function longRow(shop,[,id,,p,x,n,w,d,t]){
  const core=frame(shop,x,n,t),h=10.914
  wing(shop,[id,h,p],3,0xbfb2a2,0x887668,1,false,null,{3:h})
  const g=frame(core,0,-d/2,0)
  for(const k of sides){
    const f=frame(g,w*k/4,0,0)
    if(k>0)wall(f,0,w/2,.103,h-.104,0xb0876f)
    else f.block('plain',0,.183,.112,w/2,.371,h-.114,0xd5cdb8,B)
    const count=k>0?8:9
    for(let i=0;i<count;i++){
      const u=w*(i+.5-count/2)/(2*count)
      if(k<0)f.block('plain',u-1.664,-.173,.281,.307,.669,h-.292,cream,B)
      for(let j=0;j<3;j++){
        const z=1.235+3.331*j
        for(const s of sides){
          const q=u+s*(k>0?.413:.572)
          f.block('plain',q,-.094,z,k>0?.553:.885,.257,1.894,k>0?0x533f38:glass,B)
          f.block('plain',q,-.238,z+1.329,k>0?.566:.891,.124,.075,k>0?iron:cream,B)
        }
        f.block('plain',u,-.219,z-.077,k>0?1.582:2.399,.348,.12,k>0?0x976951:cream,B)
        if(k<0&&j<=1&&(i+j)%3!==1)air(f,u+.353,z-.863)
      }
    }
    if(k<0)for(const z of [3.473,6.843,10.281])f.block('plain',0,-.16,z,w/2,.646,.192,cream,B)
  }
  tiled(core,w,d,h,2.842,0x978774)
  core.block('base',-12.417,-.541,12.887,1.876,.921,1.891,0x8e604d,R,1.318)
  for(const k of sides){
    const f=frame(g,k*17.618,-4.474,0)
    f.block('base',0,0,.18,32.614,.399,2.411,k>0?0xafa99e:0x767268,'wall',1.679)
    f.block('plain',0,0,2.591,32.867,.618,.167,0x5e5a52,'wall')
    for(let j=-3;j<=3;j++)f.block('plain',j*4.82,0,.182,.451,.596,2.469,0x918875,'wall')
  }
}

// Two separate hip roofs south of the long block. Signs obscured by
// street furniture are intentionally omitted. 09002200122212300903254421C.
export function southHips(shop,[,id,,p,x,n,w,d,t]){
  const narrow=id===569,h=narrow?11.039:11.474
  wing(shop,[id,h,p],3,0xc9b89e,0x797169,1,false,null,{[narrow?1:3]:h})
  const core=frame(shop,x,n,narrow?t:t+Math.PI/2)
  const b=narrow?d:w,a=narrow?w:d
  const g=frame(core,0,-b/2,0)
  g.block('plain',0,.144,.166,a,.337,h-.22,0xbfab8b,B)
  const count=narrow?12:7
  for(let i=0;i<count;i++){
    const X=a*(i+.5-count/2)/count
    for(let j=0;j<3;j++){
      g.block('plain',X,-.089,1.239+j*3.407,2.107,.267,1.876,0x494741,B)
      g.block('plain',X,-.273,1.229+j*3.407,.127,.155,1.884,cream,B)
    }
    g.block('plain',X-a/(count*2),-.239,.147,.467,.758,h-.157,cream,B)
  }
  tiled(core,a,b,h,narrow?3.382:4.323,narrow?0x776553:0x865e4c)
  if(narrow){
    const f=frame(g,-.359,-.619,0)
    for(let j=-2;j<=2;j++)f.block('plain',j*3.219,0,.197,.424,.903,h-.258,cream,B)
    tiled(frame(f,0,1.768,0),13.926,3.117,h+.179,1.558,0x76604d)
  }else{
    g.block('plain',.107,-1.584,.147,23.031,2.625,6.427,0xa88265,B)
    wall(g,.107,23.031,.149,6.424,0xb59078,-2.899)
    for(const j of [-10.833,5.599,10.821])g.block('plain',j,-2.916,.172,.343,.534,6.666,0xab8b70,B)
    g.block('plain',-9.359,.817,.148,4.203,3.512,13.714,0xb9ac93,B)
  }
}
