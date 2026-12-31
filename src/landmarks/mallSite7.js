// 1_-4_0 · gardens7/-2_0 · © OpenStreetMap contributors (ODbL).
// 2048px 双季分段灰度：u=2(x+2048), v=2y；车间北向=-y。
// 轮廓、总高沿用登记值（含估高）；屋面起伏、入口、开间及立面均为推断。
export const ids=[225,311,325,339,355,385,404,423,498]

export function replace(shop,row){
  const [id,h,,[r,g,b],,,, ,raw]=row
  if(!ids.includes(id))return false
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const roof=(r<<16)|(g<<8)|b
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  const wall=(q,z,top,c,k='building')=>shop.wall('plain',q,z,top-z,c,k)
  const lid=(q,z,c)=>shop.horizontal('plain',q,z,c,'roof')
  const plane=(q,z,c)=>shop.face('plain',q.map((a,i)=>[...a,z[i]]),c,'roof')
  function node(i,t,d=0){
    const [x,y]=p[i],[a,b]=p[(i+1)%p.length],l=Math.hypot(a-x,b-y)
    return [x+((a-x)*t+(b-y)*d)/l,y+((b-y)*t-(a-x)*d)/l]
  }
  function strip(i,a,b,z,t,c,d=.036){
    shop.band('plain',[...node(i,a,d),z],[...node(i,b,d),z],t-z,c,'building')
  }
  function slab(i,a,b,z,t,depth,c){
    const q=[node(i,a,depth),node(i,b,depth),node(i,b),node(i,a)]
    wall(q,z,t,c);shop.horizontal('plain',q,t,c,'building')
  }
  const [A,B,C,D,E,F,G,H]=p
  switch(id){
    case 225:{ // 北缘127/97，南缘136/160，偏北短脊
      const l=mix(B,C,.39),r=mix(A,D,.39)
      wall(p,0,.42,0x756c60);wall(p,.42,3.68,0xb5a693)
      plane([A,B,l,r],[3.68,3.68,h,h],0x717975)
      plane([r,l,C,D],[h,h,3.68,3.68],roof)
      plane([B,C,l],[3.68,3.68,h],0xa39885);plane([D,A,r],[3.68,3.68,h],0xa39885)
      strip(2,.46,2.12,.04,2.76,0x473932);slab(2,.24,2.44,2.76,2.94,.64,0x685847)
      for(const x of [2.81,4.32,5.83])strip(2,x,x+1.22,.8,2.72,0x445552)
      strip(0,1.3,6.3,2.25,2.91,0x576361)
      break
    }
    case 311:{ // 西翼南边197/64，东翼137/70，错位两进
      const j=mix(D,E,.91),q=[A,B,C,D,j],s=[A,j,E,F,G,H]
      wall(p,0,4.86,0xb4a491);lid(s,4.86,0x737e78)
      wall(q,4.86,6.04,0x948578);wall(q,6.04,h,0x62584e,'roof');lid(q,h,roof)
      strip(2,.52,24.67,4.95,5.77,0x46524e)
      for(const x of [1,4.9,8.8,16.1,20.3]){
        strip(2,x,x+3.24,.52,3.83,0x354645);strip(2,x+1.56,x+1.68,.52,3.83,0x958674,.07)
      }
      strip(2,12.6,15.46,0,3.82,0x293637);slab(2,11.99,15.94,3.83,4.18,1.28,0x705446)
      for(const x of [.83,4.88,9.13])strip(5,x,x+3.46,1.62,3.59,0x4c605d)
      strip(4,1.13,3.12,0,2.86,0x665347);strip(6,2,9,2.81,3.72,0x525e5d)
      break
    }
    case 325:{ // 长条南边58–63/59–64，北边较亮；纵向低折面
      const e=mix(A,B,.62),w=mix(D,C,.62)
      wall(p,0,3.62,0x978c7d);wall(p,3.62,15.53,0xc2beb2)
      plane([A,e,w,D],[15.53,h,h,15.53],roof);plane([e,B,C,w],[h,15.53,15.53,h],0x405951)
      plane([A,B,e],[15.53,15.53,h],0x978c7d);plane([C,D,w],[15.53,15.53,h],0x978c7d)
      for(const x of [9,29.4,49.8]){
        strip(3,x,x+2.64,0,3.08,0x303c39);slab(3,x-.51,x+3.15,3.08,3.37,.98,0x776855)
        for(const z of [4.35,7.31,10.27,13.23])strip(3,x+.63,x+2,z,z+1.88,0x53635d)
        for(const dx of [-7.7,-4.2,4.45,8])for(const z of [.92,4.35,7.31,10.27,13.23]){
          strip(3,x+dx,x+dx+2.23,z,z+1.64,0x465758)
          strip(3,x+dx+.81,x+dx+.9,z,z+1.64,0xafaea4,.06)
        }
      }
      for(const z of [1.26,4.72,7.68,10.64,13.6])for(let x=1;x<60;x+=3.4)strip(1,x,x+1.68,z,z+1.18,0x535f5e)
      break
    }
    case 339:{ // 东缘149/85→83/141，西缘较均一，斜落向东
      wall(p,0,4.32,0xbba990)
      plane(p,[4.32,4.32,h,h],roof);strip(2,0,14.82,4.32,h,0x837464,0)
      plane([B,C,C],[4.32,4.32,h],0xab9d8a);plane([D,A,D],[4.32,4.32,h],0xab9d8a)
      strip(0,9.61,12.92,0,3.47,0x534941);strip(0,11.18,11.31,0,3.47,0x89786b,.08)
      slab(0,9.21,13.37,3.47,3.7,.86,0x746454)
      for(const x of [.86,3.54,6.22])strip(0,x,x+2.19,1.14,3.26,0x43504c)
      for(const x of [1.36,6.11,10.86])strip(2,x,x+2.64,3.18,4.01,0x626d66)
      break
    }
    case 355:{ // OSM 一号楼：北沿中段180/169，两端120/118、112/115
      const q=[mix(A,B,.18),mix(A,B,.69),mix(D,C,.69),mix(D,C,.18)]
      wall(p,0,.68,0x887664);wall(p,.68,20.6,0xc8b39b);lid(p,20.6,0x85867e)
      wall(q,20.6,h,0xb1aa9c,'roof');lid(q,h,roof)
      for(const x of [6.46,22.13]){
        strip(2,x,x+2.7,0,2.67,0x473c36);slab(2,x-.35,x+3.05,2.67,2.9,.95,0x865e4c)
        for(const z of [3.76,6.64,9.52,12.4,15.28,18.16])strip(2,x+.7,x+2,z,z+1.82,0x5d6768)
      }
      for(const z of [.85,3.76,6.64,9.52,12.4,15.28,18.16]){
        for(const x of [.83,3.62,9.75,12.65,16.05,18.94,25.42,28.21]){
          strip(2,x,x+2.15,z,z+1.65,0x596267);strip(2,x+1,x+1.11,z,z+1.65,0xcdbca6,.07)
          slab(2,x-.14,x+2.29,z-.16,z,.24,0x986d57)
        }
        for(const x of [1,5,9,13,17,21,25,29])strip(0,x,x+1.45,z+.14,z+1.61,0x646d6a)
        strip(3,4.2,5.66,z,z+1.65,0x535d60)
      }
      break
    }
    case 385:{ // 北沿西段236/176，东端缺角140/64
      const q=[mix(A,B,.1),mix(A,B,.32),mix(F,E,.38),mix(F,E,.12)]
      wall(p,0,4.4,0x706961);wall(p,4.4,22.44,0xbdb8ab);lid(p,22.44,roof)
      wall(q,22.44,h,0xaca99b,'roof');lid(q,h,0xc0beb0)
      strip(2,.41,4.57,0,3.66,0x263c40);slab(2,.18,4.73,3.66,4,1.15,0x575852)
      for(const x of [1,6.1,11.2,16.3,21.4,26.5])strip(0,x,x+3.8,.32,3.71,0x394948)
      for(const z of [5.24,8.81,12.38,15.95,19.52]){
        for(const x of [.85,10.89,20.93]){
          strip(0,x,x+9.09,z,z+2.06,0x43565a)
          for(let j=1;j<5;j++)strip(0,x+j*1.81,x+j*1.81+.13,z,z+2.06,0x9e9990,.08)
        }
        strip(3,.65,2.94,z,z+2.1,0x38494c)
        for(let x=1;x<25;x+=4.23)strip(4,x,x+2.83,z,z+1.8,0x546163)
        strip(5,2,4,z,z+1.94,0x596360)
      }
      break
    }
    case 404:{ // 西侧111/208，东侧86/120；亮半跨抬高
      const q=[mix(A,B,.46),B,C,mix(D,C,.46)]
      wall(p,0,4.47,0xc6b9a3);lid(p,4.47,0x888d88);wall(q,4.47,h,0xa39c91,'roof');lid(q,h,roof)
      strip(3,.77,16.14,3.58,4.18,0x535953)
      strip(3,4.52,7.43,0,3.11,0x384344);slab(3,4.08,7.94,3.12,3.35,1.14,0x67564e)
      for(const x of [.88,8.39,12.47])strip(3,x,x+3.11,.58,3.1,0x53605c)
      for(const x of [1,5.26,9.52,13.78])strip(1,x,x+2.22,1.38,3.23,0x586566)
      strip(2,1.04,4.24,.06,3.35,0x79746a)
      break
    }
    case 423:{ // 南端86/114、170/98；窄面四坡收头
      const a=mix(A,D,.5),b=mix(B,C,.5),s=mix(a,b,.19),n=mix(a,b,.81)
      wall(p,0,3.56,0xaa9882)
      plane([A,B,n,s],[3.56,3.56,h,h],roof);plane([B,C,n],[3.56,3.56,h],0x58655e)
      plane([C,D,s,n],[3.56,3.56,h,h],0x59685f);plane([D,A,s],[3.56,3.56,h],0x788076)
      strip(3,.43,1.95,0,2.68,0x503d34);strip(3,2.23,4.56,.66,2.68,0x364746)
      slab(3,.16,4.78,2.7,2.87,.48,0x715647)
      for(const x of [1.25,5.86])strip(0,x,x+2.64,1.42,2.65,0x475551)
      break
    }
    case 498:{ // 南端130/75、88/68；y<0超出本格，北端推断
      const q=[A,B,mix(B,C,.34),mix(A,D,.34)],s=[q[3],q[2],C,D]
      wall(p,0,3.91,0x998e7f);lid(s,3.91,roof)
      wall(q,3.91,h,0x74675d,'roof');lid(q,h,0x747e76)
      strip(0,.35,2.59,0,2.92,0x453e36);strip(0,1.42,1.51,0,2.92,0x8f806b,.064)
      strip(0,2.8,3.43,1.23,2.92,0x41504f);slab(0,.11,3.57,2.94,3.18,.72,0x63544b)
      strip(2,.62,3.08,2.37,3.13,0x4e5d58)
      break
    }
  }
  return true
}
