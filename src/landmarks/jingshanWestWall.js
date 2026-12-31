import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {tube} from './palaceInnerCourts.js'

// Dagaoxuan, east perimeter, seen from Jingshan West Street. The two
// orthophotos show the treetops. Road views from 28 Dec 2022 resolve a
// high continuous wall with one recessed opening, coping and a raised bed.
// Baidu 09002200122212280956344021C, 09002200122212280956311991C,
// 09002200122212280956254641C, 09002200122212280956244011C,
// 09002200122212280956222451C. Heights and tile sections are approximate.
const B='building',R='roof',W='wall',G='ground',pi=Math.PI
const red=0xad4936,umber=0x563d32,edge=0x837060,dark=0x414143
const tile=0xd39b50,ochre=0xb47a3c,stone=0xb6ac9d
const sill=.47,top=6.086

function coping(g,left,right){
  const length=right-left,x=(left+right)/2
  g.block('plain',x,0,top-.181,length,1.32,.132,0x65605b,W)
  g.block('plain',x,0,top-.054,length,1.473,.138,0xb09f87,W)
  g.block('plain',x,0,top+.071,length,1.529,.126,umber,W)
  const count=Math.round(length/.241)
  for(const k of signs){
    // The roll tiles sit above the concave bedding. Keep the actual
    // pitch across short returns so the rows meet the ridge.
    const rows=[]
    for(let j=0;j<=4;j++){
      const v=j*.25,row=[]
      for(let i=0;i<=count*4;i++){
        const u=i/(count*4),relief=[.088,.042,.002,.042][i%4]
        row.push([[left+length*u,k*(1-v)*.814,top+.155+.438*v+relief],
          i/32,v*1.101])
      }
      rows.push(row)
    }
    g.grid('liuli',rows,tile,R)
    for(let j=0;j<count;j++){
      const u=left+j*length/count
      const q=[u,k*.823,top+.143]
      const pt=i=>[u+.082*Math.cos(pi*i/4),q[1],q[2]+.088*Math.sin(pi*i/4)]
      for(let i=0;i<8;i++)g.face('plain',[q,pt(i),pt(i+1)],i<4?tile:ochre,R)
      g.face('plain',[[u+.074,k*.815,top+.154],[u+.171,k*.815,top+.154],
        [u+.122,k*.815,top+.023]],ochre,R)
    }
  }
  g.block('plain',x,0,top+.561,length,.317,.203,ochre,R)
  g.block('plain',x,0,top+.731,length,.219,.142,tile,R)
}

function verge(g){
  const a=-96.298,b=-2.704
  const len=b-a,x=(a+b)/2
  g.block('base',x,-2.872,.085,len,4.719,.427,0x84796c,G,1.152)
  g.block('grass',x,-2.867,.497,len-.143,4.251,.069,0x849254,G)
  // Offset the cap joints from the individual blocks underneath.
  for(let j=0;j<2;j++){
    const m=j?72:98
    for(let i=0;i<m;i++)g.block('slab',a+(i+.5)*len/m,-5.097,j?.492:.179,len/m-.015,
      j?.52:.398,j?.123:.312,j?0xc5bbb0:i%3===1?0x9c9483:0x918775,G,1.211)
  }
  g.block('slab',b,-2.924,.477,.304,4.829,.131,stone,G,1.211)
  g.block('path',-39.912,-8.249,.131,112.814,5.997,.074,0xbdb7af,G,1.093)
  for(const u of [-81.31,-62.75,-44.316,-23.792,-12.016,11.804]){
    g.block('base',u,-9.682,.179,1.724,1.695,.079,0x868178,G,1.611)
    g.block('plain',u,-9.683,.255,1.541,1.502,.012,0x4b4539,G)
    for(const k of signs)for(let j=0;j<9;j++){
      g.block('plain',u+k*.482,-9.683+(j-4)*.157,.27,.551,.049,.026,dark,G)
    }
  }
  // Louvered service cabinets by the two old street trees.
  for(const [u,w,h] of [[-55.841,1.69,1.617],[-52.092,2.341,2.012]]){
    g.block('plain',u,-1.445,.584,w,.931,h,0x706c5f,B)
    g.block('slab',u,-1.426,.555,w+.094,1.086,.157,edge,B)
    g.block('plain',u,-1.451,h+.592,w+.128,1.029,.072,dark,B)
    for(const k of signs){
      g.block('plain',u+k*w*.241,-1.924,.716,w*.457,.074,h-.19,0x8a8574,B)
      for(let j=0;j<9;j++)g.block('plain',u+k*w*.241,-1.976,.844+j*.092,w*.391,.036,.033,0x4c4d45,B)
    }
  }
}

function passage(g){
  // Two leaves inset into the thick wall. They share a continuous header.
  g.block('plaster',0,0,4.213,3.913,1.188,top-4.382,red,W)
  for(const k of signs){
    const u=k*.967
    g.block('plain',u,-.407,.391,1.918,.197,3.793,0x622923,B)
    g.block('plain',k*1.849,-.552,.42,.19,.209,3.823,umber,B)
    for(let i=-4;i<=4;i++)g.block('plain',u+.207*i,-.507,.437,.198,.058,3.641,
      i%3===0?0x742b22:0x702720,B)
    for(const z of [.672,2.117,3.744])g.block('plain',k*1.43,-.562,z,.803,.041,.094,dark,B)
    g.block('plain',k*.116,-.632,1.667,.05,.084,.479,0x91826c,B)
  }
  g.block('plain',0,-.552,4.116,3.997,.313,.133,umber,B)
  g.block('slab',0,0,.134,3.976,1.373,.288,stone,G,1.12)
  const p=(k,v)=>[k*(2.377+.415*v),-.673-9.113*v,.418-.201*v]
  g.quad('path',[p(-1,1),p(1,1),p(1,0),p(-1,0)],0xa69c92,G,4.98,8.731)
  for(const k of signs){
    for(let j=0;j<2;j++){
      const q=(i,v)=>[k*(2.331+.415*v+i*.154),-.672-9.118*v,.425-.201*v]
      g.quad('slab',[q(j,1),q(j+1,1),q(j+1,0),q(j,0)],stone,G,.32,8.15)
    }
  }
  for(let i=0;i<9;i++){
    g.drum('plain',2.684+i*1.961,-5.617,.213,.052,.048,.872,dark,B,8)
    if(i<8)for(const z of [.574,1.029])
      g.block('plain',3.665+i*1.961,-5.617,z,1.973,.061,.055,dark,B)
  }
  // The low hoop rail returns towards the wall at the cut in the footway.
  for(const u of [2.669,3.593,4.517,5.441,6.365,7.289]){
    const points=Array.from({length:11},(_,i)=>
      [u,-2.271+.566*Math.cos(pi*i/10),.217+.732*Math.sin(pi*i/10),.029])
    tube(g,points,0x585958,5)
  }
}

export function westPerimeter(shop){
  const g=frame(shop,-266.253,1291.521,pi/2-.0134)
  for(const [a,b] of [[-96.298,-1.948],[1.948,16.59]]){
    g.block('base',(a+b)/2,0,.077,b-a,1.227,sill-.074,edge,W,1.177)
    g.block('plaster',(a+b)/2,0,sill,b-a,1.188,top-sill-.169,red,W)
  }
  coping(g,-96.298,16.59)
  const turn=frame(g,15.977,.58,pi/2)
  turn.block('base',21.942,0,.082,43.884,1.214,.388,edge,W,1.134)
  turn.block('plaster',21.942,0,sill,43.884,1.107,top-sill-.169,red,W)
  coping(turn,.081,43.895)
  verge(g)
  passage(g)
}
