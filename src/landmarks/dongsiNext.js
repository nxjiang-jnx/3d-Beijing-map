// 1_3_-2, south of the Dongsi grid building. © OpenStreetMap contributors
// (ODbL), gardens7/1_-1 b[37,38], survey.a matches 1.0. Raw x,z in dm.
// Source heights are estimates; survey RGB guides the roof tones only.
// Storeys, glazing, joints, entries, materials and parapet profiles inferred.
// No change to b[17] (352521247) or its street frontage.
const rear=[18465,-8813,18371,-8813,18384,-8651,18595,-8651,18598,-8740,18474,-8731]
const bar=[18954,-8965,18393,-8965,18397,-8837,18957,-8837]
const c=Math.cos(.0415),s=Math.sin(.0415)
const ox=(116.390987-116.3908)*85500,oz=(39.914-39.91238)*111034
function ring(raw,project){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push(project(raw[i]/10,raw[i+1]/10))
  return p
}
const local=(x,z)=>[c*(x-ox)+s*(oz-z),c*(oz-z)-s*(x-ox)]
export const dongsiNextBounds=[rear,bar].map(raw=>ring(raw,(x,z)=>
  [116.3908+x/85500,39.914-z/111034]))
const B='building',R='roof'
function shell(shop,raw,h,levels,roof,bays,doors){
  const p=ring(raw,local),deck=h-.68
  shop.wall('plain',p,.06,.66,0x706961,B)
  shop.wall('plain',p,.72,deck-.72,0xc1b7a9,B)
  shop.horizontal('plain',p,deck,roof,R)
  p.forEach(([x,n],i)=>{
    const [u,v]=p[(i+1)%p.length],length=Math.hypot(u-x,v-n)
    const dx=(u-x)/length,dn=(v-n)/length
    const pt=(a,d,z)=>[x+a*dx+d*dn,n+a*dn-d*dx,z]
    function panel(a,b,d,z,t,col,kind=B){
      shop.band('plain',pt(a,d,z),pt(b,d,z),t-z,col,kind)
    }
    function cap(a,b,d,e,z,col,kind=B){
      shop.quad('plain',[pt(a,d,z),pt(b,d,z),pt(b,e,z),pt(a,e,z)],col,kind)
    }
    panel(0,length,0,deck,h,0xaaa095,R)
    panel(length,0,-.23,deck,h,0x7b7166,R)
    cap(0,length,0,-.23,h,0xd4ccbd,R)
    const pitch=(length-1.2)/bays[i],floor=(deck-.24)/levels
    for(let k=0;k<levels;k++){
      const base=.24+k*floor
      panel(0,length,.012,base+floor-.28,base+floor-.13,0x95877b)
      for(let j=0;j<bays[i];j++){
        const mid=.6+(j+.5)*pitch,entry=!k&&doors[i]?.includes(j)
        const w=Math.min(pitch*.37,entry?1.4:1.23)
        const a=mid-w,b=mid+w,z=entry?.11:base+.84,t=base+floor-.57
        panel(a-.08,b+.08,.025,z-.06,t+.08,0x504e4b)
        panel(a,b,.04,z,t,entry?0x39464b:0x56656c)
        panel(a,b,.048,t-.48,t-.43,0xa8aca6)
        panel(mid-.036,mid+.036,.05,z,t,0xbab9b1)
        if(entry){
          cap(a-.24,b+.24,.88,0,t+.19,0xa39c92)
          panel(a-.24,b+.24,.88,t+.06,t+.19,0x675f54)
        }else{
          cap(a-.12,b+.12,.15,0,z,0xddd4c6)
          panel(a-.12,b+.12,.15,z-.09,z,0x948b80)
        }
      }
    }
  })
}
export function buildDongsiNext(shop){
  shell(shop,rear,18.3,5,0x9b8884,[3,5,6,2,3,2],{2:[2]})
  shell(shop,bar,23.6,7,0x9f8c85,[16,3,16,3],{2:[3,12]})
}
