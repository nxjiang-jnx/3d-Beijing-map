import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {hip} from './westCoreRooms.js'

const both=[-1,1],stone=0xd6cdbb,iron=0x535955,R='roof',B='building'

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
    const g=frame(f,0,k*45.317,k<0?0:Math.PI)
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
export function westAvenue(shop,details){
  standingCommittee(shop)
  for(const part of details){
    const [id,h]=part
    if(id===118)continue
    if(id===249){bookshop(shop,part[2]);continue}
    const mall=[248,249,250,254,255,256,257,882,883,886,891].includes(id)
    const brick=[248,254,256,882,886].includes(id)
    wing(shop,part,Math.round(h/(mall?4.913:4.113)),brick?0xac8265:mall?0xc9bca5:0xc9c3b6,
      [128,514,254].includes(id)?0x657785:0x949086,0,brick)
  }
  beijingFun(shop)
  for(const [x,n,w,d,h]of [[-400.143,-1551.733,61.11,17.632,15.61],[-494.081,-1547.681,25.313,18.678,20.631],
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
