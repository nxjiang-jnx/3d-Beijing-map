import {frame} from './palaceCining.js'
import {hip} from './westCoreRooms.js'

// Former Zhengyangmen East station. OSM way 925188503 and two aerial
// seasons. The western arch and tall clock tower follow street photographs.
// Elevations, clockwork, and the obscured north and south returns inferred.
const B='building',R='roof',sand=0xd4bf95,cream=0xeee5cd,iron=0x525253
const half=Math.PI/2,signs=[-1,1]
function arc(f,u,v,z,w,h,t,c){
  const p=(i,k)=>[u+(w-k)*Math.cos(i*Math.PI/32),v,z+(h-k)*Math.sin(i*Math.PI/32)]
  for(let i=0;i<32;i++){
    if(!t)f.face('plain',[[u,v,z],p(i,0),p(i+1,0)],c,B)
    else f.quad('plain',[p(i,0),p(i+1,0),p(i+1,t),p(i,t)],c,B)
  }
}
function stoneWindow(f,x,v,y,w,h){
  const rise=w*.392
  f.block('plain',x,v-.094,y,w,.216,h-rise,0x354249,B)
  arc(f,x,v-.214,y+h-rise,w*.5,rise,0,0x354249)
  arc(f,x,v-.258,y+h-rise,w*.5+.197,rise+.174,.193,cream)
  for(const k of [-1,1])f.block('plain',x+k*(w/2+.093),v-.137,y,.196,.29,h-rise,cream,B)
  f.block('plain',x,v-.236,y,.092,.104,h-.132,0x9b917a,B)
  f.block('plain',x,v-.156,y-.107,w+.561,.417,.181,cream,B)
  f.block('plain',x,v-.259,y+h-rise-.077,w,.161,.136,0x968c76,B)
}
function clockFace(f){
  f.block('plain',0,-2.411,16.15,3.816,.378,5.397,sand,B)
  const p=(a,r,n)=>[Math.sin(a)*r,n,19.314+Math.cos(a)*r]
  for(let j=0;j<48;j++){
    const a=j*Math.PI/24,b=(j+1)*Math.PI/24
    f.face('plain',[[0,-2.674,19.314],p(a,1.259,-2.674),p(b,1.259,-2.674)],cream,B)
    f.quad('plain',[p(a,1.252,-2.689),p(b,1.252,-2.689),p(b,1.401,-2.689),p(a,1.401,-2.689)],iron,B)
    if(j%4===0)f.quad('plain',[p(a-.051,.951,-2.714),p(a+.051,.951,-2.714),
      p(a+.051,1.164,-2.714),p(a-.051,1.164,-2.714)],iron,B)
  }
  for(const [a,r]of [[-1.034,.678],[1.046,.991]])f.quad('plain',[
    p(a-half,.071,-2.737),p(a+half,.071,-2.737),p(a+.036,r,-2.737),p(a-.036,r,-2.737)],iron,B)
  for(const k of signs)f.block('plain',k*2.097,-2.459,.251,.389,.463,21.446,cream,B)
  for(let j=0;j<3;j++)stoneWindow(f,0,-2.495,1.874+4.697*j,1.343,3.411)
  for(let i=-1;i<=1;i++)stoneWindow(f,1.182*i,-2.139,22.269,.603,1.503)
  f.face('plain',[[-2.447,-2.517,24.349],[2.447,-2.517,24.349],[0,-2.517,26.051]],cream,B)
  f.face('plain',[[-1.792,-2.539,24.524],[1.792,-2.539,24.524],[0,-2.539,25.626]],iron,B)
}
function clockTower(g){
  const f=frame(g,-12.212,-25.941,0)
  f.block('plain',0,0,.104,4.801,4.801,21.713,sand,B)
  f.block('plain',0,0,21.817,4.342,4.342,2.547,0xb4a784,B)
  for(const z of [1.339,6.153,10.831,15.399,15.986,21.723,24.052])
    f.block('plain',0,0,z,5.427,5.427,.276,cream,B)
  for(let k=0;k<4;k++)clockFace(frame(f,0,0,k*half))
  for(const [z,r,t,h]of [[24.356,3.414,2.237,.997],[25.353,2.237,1.124,1.633],
    [26.986,1.124,.891,1.611],[28.597,.891,.163,1.573],[30.17,.163,.067,1.951]])
    f.drum('plain',0,0,z,r,t,h,0x584f46,R,8)
}
function hallFront(g){
  const f=frame(g,1.041,-27.794,0)
  f.block('plain',0,.173,.219,19.943,.631,8.632,sand,B)
  for(let k=-1;k<=1;k++)stoneWindow(f,k*5.07,-.197,.417,3.45,5.381)
  arc(f,0,-.238,7.262,10.581,11.488,0,0x3b4d52)
  arc(f,0,-.266,7.262,10.615,11.539,1.571,sand)
  arc(f,0,-.273,7.262,10.847,11.891,.35,cream)
  arc(f,0,-.282,7.262,9.124,10.11,.237,cream)
  for(let j=-4;j<=4;j++){
    const H=9.863*Math.sqrt(1-(j/4.63)**2)
    f.block('plain',j*1.911,-.364,7.262,.226,.254,H,cream,B)
  }
  for(let j=0;j<4;j++){
    const w=17.547*Math.sqrt(1-((j+.308)/4.051)**2)
    f.block('plain',0,-.336,7.461+j*2.378,w,.219,.143,0x918365,B)
  }

  for(const k of signs)for(let j=0;j<3;j++)
    f.block('plain',k*(8.664+j*.784),-.417,.412,.377,.62,7.391,cream,B)
  f.block('plain',0,-1.128,6.107,17.429,2.344,.353,0x5c5547,B)
  for(let k=-3;k<=3;k++)f.block('plain',2.586*k,-1.816,.363,.187,.166,5.749,iron,B)
}
export function station(shop){
  const g=frame(shop,206.03,-1554.862,-1.584)
  g.block('base',0,0,.097,44.454,55.953,.571,0x9c927e,B)
  g.block('plain',0,.451,.668,44.419,54.241,10.723,sand,B)
  for(let j=0;j<19;j++)g.block('plain',0,.48,1.234+j*.539,44.589,54.348,.066,cream,B)
  for(const z of [1.13,5.712,6.091,10.801,11.392])g.block('plain',0,.484,z,44.968,54.689,.258,cream,B)
  for(const k of signs){
    const f=frame(g,22.208*k,.184,k*half)
    for(let j=-6;j<=6;j++)for(const h of [1.482,6.413])stoneWindow(f,j*3.979,-.154,h,2.181,3.614)
    const end=frame(g,k<0?-17.819:17.592,-26.78,0)
    for(let j=-1;j<=1;j++)for(const h of [1.477,6.232])stoneWindow(end,j*2.586,-.064,h,1.607,3.664)
    if(k>0)hip(frame(g,k*16.468,0,half),55.225,11.473,14.11,2.54,0x787573)
    else{
      const north=frame(g,-16.442,0,half)
      north.block('slab',0,0,11.545,54.52,11.264,.574,0x999388,R,1.727)
      for(let j=-6;j<=6;j++){
        north.block('plain',j*3.898,0,12.119,.441,11.221,.435,0xe1d5bf,R)
        north.block('plain',j*3.898,5.482,12.119,.723,.577,1.206,cream,R)
      }
      for(const sign of signs)north.block('plain',12.913*sign,-1.443,12.119,16.284,4.139,.918,0xc9c1af,R)
    }
  }
  // Barrel vault, continuous with the western semicircle.
  for(let j=0;j<36;j++){
    const p=(i,n,r)=>[1.041+10.513*Math.cos(i*Math.PI/36),n,7.266+r*Math.sin(i*Math.PI/36)]
    g.quad('plain',[p(j,-28.011,11.978),p(j+1,-28.011,11.978),p(j+1,27.833,11.978),p(j,27.833,11.978)],0x91908a,R)
    g.face('plain',[[1.041,27.838,7.266],p(j,27.838,11.978),p(j+1,27.838,11.978)],0xbcb9ac,B)
    for(let i=-4;i<=4;i++)g.quad('plain',[p(j,i*6-.095,12.041),p(j+1,i*6-.095,12.041),
      p(j+1,i*6+.095,12.041),p(j,i*6+.095,12.041)],0x696b68,R)
  }
  hallFront(g)
  clockTower(g)
}
