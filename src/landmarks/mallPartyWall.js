// gardens7/-2_-1/1266, OSM way 257209918. East wall D–E abuts
// -2_0/84. The wall remains; no projecting trim on that segment.
// Storeys, entry, roof finish and openings are inferred, height from source.
const ring=[[-1621.1,16.7],[-1633.5,16.4],[-1633.1,-4.6],[-1620.7,-4.4],[-1620.9,2.8]]
export const bounds=[ring.map(([x,n])=>[116.3908+x/85500,39.914+n/111034])]
export function draw(shop){
  const B='building',R='roof'
  shop.wall('plain',ring,0,.45,0x79736a,B)
  shop.wall('plain',ring,.45,18.09,0xc4beb2,B)
  shop.wall('plain',ring,18.54,.36,0x9e998f,R)
  shop.horizontal('plain',ring,18.9,0x888a8f,R)
  for(const [i,count] of [[0,4],[1,6],[2,3],[4,4]]){
    const [x,n]=ring[i],[u,v]=ring[(i+1)%ring.length]
    const len=Math.hypot(u-x,v-n),dx=(u-x)/len,dn=(v-n)/len
    const pt=(t,z,d)=>[x+t*dx+d*dn,n+t*dn-d*dx,z]
    const panel=(a,b,z,h,d,col)=>shop.band('plain',pt(a,z,d),pt(b,z,d),h,col,B)
    for(let k=0;k<count;k++){
      const mid=len*(k+.5)/count,half=i===2?1.36:.96
      for(const z of [1.12,4.91,8.47,12.03,15.59]){
        if(i===0&&k===1&&z===1.12){
          panel(mid-1.24,mid+1.24,.12,3.04,.04,0x425258)
          panel(mid-1.44,mid+1.44,3.17,.28,.19,0x736b5f)
          continue
        }
        panel(mid-half,mid+half,z,1.93,.036,0x465761)
        panel(mid-.048,mid+.048,z,1.93,.062,0xbdbbb4)
        panel(mid-half-.07,mid+half+.07,z-.09,.1,.1,0x91897c)
      }
    }
  }
}
