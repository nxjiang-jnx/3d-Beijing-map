// gardens7/-2_0 b indices. Raw dm -> tile px (4096+x/5,y/5), shop (x/10,-y/10).
// Comments give summer/winter longitudinal means, west->east or north->south.
// Only footprint, total height and 361's name are sourced. All setbacks, roof
// forms, materials, openings and entrance positions are design inferences.
export const ids = [82,283,320,334,346,361,399,412,479]

const mix = (a,b,t) => a.map((x,i)=>x+(b[i]-x)*t)
export function replace(shop,row){
  const [id,h,,[r,g,b]] = row, raw=row[8]
  if(!ids.includes(id)) return false
  const p=[]
  for(let i=0;i<raw.length;i+=2) p.push([raw[i]/10,-raw[i+1]/10])
  const roof=(r<<16)|(g<<8)|b
  const wall=(q,z,top,c,kind='building')=>shop.wall('plain',q,z,top-z,c,kind)
  const lid=(q,z,c)=>shop.horizontal('plain',q,z,c,'roof')
  const plane=(c,...q)=>shop.face('plain',q,c,'roof')
  const at=(a,z)=>[...a,z]
  // Local facade distances start at the original vertex, positive offset outward.
  function edge(i){
    const [x,y]=p[i], [a,b]=p[(i+1)%p.length], L=Math.hypot(a-x,b-y)
    const u=(a-x)/L,v=(b-y)/L
    const point=(t,d,z)=>[x+t*u+d*v,y+t*v-d*u,z]
    function strip(l,r,z,top,c,d=.036){
      shop.band('plain',point(l,d,z),point(r,d,z),top-z,c,'building')
    }
    function bays(xs,levels,w,height,c){
      for(const x of xs) for(const z of levels) strip(x-w/2,x+w/2,z,z+height,c)
    }
    function hood(l,r,z,d,c){
      const q=[point(l,0),point(r,0),point(r,d),point(l,d)].map(a=>a.slice(0,2)).reverse()
      wall(q,z,z+.16,c,'roof'); lid(q,z+.16,c)
    }
    return {strip,bays,hood}
  }
  const [A,B,C,D,E,F]=p
  switch(id){
    case 82:{ // NS 127 129 147 117 122 / 131 146 163 93 77
      wall(p,0,4.05,0x857973); wall(p,4.05,19.96,0xc5bdb0); lid(p,19.96,0x626c70)
      const crown=[mix(A,E,.08),mix(B,C,.05),mix(B,C,.61),mix(E,D,.1),E]
      wall(crown,19.96,h,0xa7afb0,'roof'); lid(crown,h,roof)
      const west=edge(1),south=edge(2),east=edge(4)
      const levels=[4.92,8.1,11.28,14.46,17.64]
      west.bays([1.9,5,8.1,14,17,20],levels,2.05,1.72,0x445760)
      west.strip(9.9,12.15,.08,18.95,0x394950); west.hood(9.3,12.8,3.4,1.08,0xb7ac95)
      west.bays([2.9,6.85,15.1,19], [.48],3.45,2.84,0x35454a)
      south.bays([2,5.35,8.7],[1,...levels],2.44,1.68,0x4a6068)
      east.bays([2.3,6.3,10.4],[1,...levels],2.8,1.85,0x526069)
      edge(0).bays([2.7,8],levels,1.8,1.7,0x485561)
      break
    }
    case 283:{ // EW 128 124 129 128 134 / 99 105 121 136 135
      wall(p,0,3.68,0xae9880)
      const m=at(mix(B,C,.5),h),n=at(mix(A,D,.5),h)
      plane(roof,at(A,3.68),at(B,3.68),m,n); plane(0x899289,m,at(C,3.68),at(D,3.68),n)
      plane(0xb5a18b,at(B,3.68),at(C,3.68),m); plane(0xb5a18b,at(D,3.68),at(A,3.68),n)
      const front=edge(2)
      front.strip(.45,2.02,.05,2.65,0x473e35); front.hood(.24,2.3,2.72,.65,0x6e5750)
      front.bays([3.3,4.8,6.3],[.8],1.22,1.83,0x465752); edge(1).strip(.72,3.7,1.6,2.52,0x545950)
      break
    }
    case 320:{ // EW 115 119 111 115 118 / 108 116 113 112 112
      wall(p,0,4.36,0x887a6e); wall(p,4.36,17.84,0xc0b7aa); lid(p,17.84,roof)
      const elbow=[mix(B,A,.91),mix(B,C,.04),mix(C,B,.05),mix(D,C,.46)]
      wall(elbow,17.84,h,0x817c73,'roof'); lid(elbow,h,0x737d76)
      const s=edge(1),w=edge(0),levels=[5.23,8.54,11.85,15.16]
      for(const x of [1.9,5.1,8.3,11.5,18.7,21.9,25.1,28.3]){
        s.bays([x],levels,2.65,1.91,0x455758); s.strip(x-1.36,x+1.36,.55,3.6,0x374749)
      }
      s.strip(13.45,16.75,.03,16.98,0x38484a); s.strip(15,15.2,.04,17,0xb0ada1,.08)
      s.hood(12.7,17.5,3.68,1.66,0x928472)
      w.bays([2.7,6.5,10.3,14.1],[1,...levels],2.7,1.89,0x495d62)
      edge(2).bays([3,8,13,18,23,27],[1,...levels],3.1,1.57,0x536065)
      edge(3).bays([3.4,10.2],levels,4,1.65,0x596565)
      edge(4).bays([2,6,10],levels,1.87,1.8,0x565e5f)
      edge(5).bays([2,6,10,14],[1,...levels],2.4,1.65,0x485657)
      break
    }
    case 334:{ // EW 129 131 153 144 137 / 155 142 125 136 146
      wall(p,0,5.12,0xb2aa95); lid(p,5.12,roof)
      const cross=[F,mix(B,C,.98).map((v,i)=>v+(D[i]-C[i])*.753),D,E]
      wall(cross,5.12,h,0x877c70,'roof'); lid(cross,h,0x929688)
      const hall=edge(2),returnBay=edge(5)
      for(let j=0;j<7;j++){
        const x=1+j*5.7
        hall.strip(x,x+4.82,.72,3.35,0x525e59); hall.strip(x,x+4.82,3.65,4.45,0x64726a)
      }
      hall.bays([44,48,52],[1.18,3.96],2.9,1.48,0x465650)
      returnBay.strip(8.4,12.9,0,3.65,0x34403c); returnBay.hood(7.92,13.35,3.7,1.28,0x756552)
      returnBay.bays([2,5.6],[1.48],2.56,2.19,0x536460)
      edge(1).bays([3,8],[2.6],3,1.36,0x4b5756)
      edge(3).bays([3,8,13,18,23],[1.3,4],2.65,1.36,0x575c57)
      edge(0).bays([4,11,18,25,32,39],[3.1],3.8,1.12,0x616863)
      break
    }
    case 346:{ // NS 105 113 132 137 131 / 118 103 108 101 143
      wall(p,0,3.28,0x998671)
      const tip=at(mix(A,C,.42),h)
      p.forEach((a,i)=>plane([roof,0x5a6964,0x758079,0x879087][i],at(a,3.28),at(p[(i+1)%4],3.28),tip))
      const end=edge(3)
      end.strip(1.26,2.86,.04,2.48,0x483c34); end.strip(.53,3.58,2.63,3,0x584a3b)
      edge(1).bays([1.2,2.94],[1.24],1.28,1.28,0x465451)
      edge(2).strip(1.15,5.1,1.52,2.31,0x514f48)
      break
    }
    case 361:{ // 冬槐里一号楼 EW 110 109 115 119 105 / 120 125 127 133 104
      wall(p,0,.65,0x786b61); wall(p,.65,12.19,0xbdaea0); wall(p,12.19,h,0x816c60,'roof')
      const l=mix(C,D,.79),r=mix(B,A,.79)
      lid([A,r,l,D],h,0x5f6d66); lid([r,B,C,l],h,roof)
      const s=edge(2),n=edge(0)
      for(const x of [7.6,22.8,38,53.2,68.4]){
        s.strip(x-1.12,x+1.12,.04,2.5,0x493f38); s.hood(x-1.5,x+1.5,2.55,.96,0x855e4b)
        s.bays([x],[3.72,6.72,9.72],1.25,1.81,0x465150)
        for(const t of [-5.64,-2.89,2.89,5.64]){
          s.bays([x+t],[.9,3.9,6.9,9.9],2.02,1.6,0x485960)
          n.bays([x+t],[1.23,4.23,7.23,10.23],1.56,1.22,0x515853)
        }
        n.bays([x],[2.02,5.02,8.02],1.22,1.9,0x535b59)
      }
      edge(1).bays([3.1,7.9],[1,4,7,10],1.42,1.5,0x494f50)
      break
    }
    case 399:{ // EW 103 116 124 133 118 / 80 84 82 76 86
      wall(p,0,3.74,0x827c70)
      plane(roof,at(A,3.74),at(B,3.74),at(C,h),at(D,h))
      plane(0x726757,at(C,3.74),at(D,3.74),at(D,h),at(C,h))
      plane(0x726757,at(B,3.74),at(C,3.74),at(C,h)); plane(0x726757,at(D,3.74),at(A,3.74),at(D,h))
      const lane=edge(0)
      lane.strip(15.55,18.38,.04,3.1,0x40423d); lane.hood(15.2,18.72,3.16,.5,0x54524a)
      lane.bays([2.12,5.84,9.56,13.28],[1.56],3.11,1.48,0x45534f)
      edge(3).strip(.53,2.59,1.02,2.63,0x343e3b)
      break
    }
    case 412:{ // NS 179 179 170 165 150 / 177 167 157 138 102
      wall(p,0,4.68,0x98836c); wall(p,4.68,11.95,0xd4cabb); lid(p,11.95,0x918d82)
      const upper=[A,B,mix(B,C,.78),mix(A,D,.78)]
      wall(upper,11.95,h,0xbeb09b,'roof'); lid(upper,h,roof)
      const west=edge(1),north=edge(0),east=edge(3)
      for(const x of [3.4,9.4,15.4,21.4,27.4,33.4,39.4,45.4]){
        west.strip(x-2.62,x+2.62,.28,4.05,0x38484c)
        west.bays([x-1.28,x+1.28],[5.31,8.74],2.29,2.43,0x53646a)
        west.strip(x-2.87,x-2.66,.16,11.73,0xe2d6bd,.14)
        east.bays([x],[1.25,5.65,9],3.94,1.91,0x565f60)
      }
      west.hood(12.1,24.68,4.1,1.85,0x826d53)
      for(const t of [14.36,16.44,20.36,22.44]) west.strip(t-.07,t+.07,.24,4.08,0xc3ac84,.11)
      north.bays([3.4,9,14.6,20.2,25.8],[.94,5.3,8.73],4.66,2.4,0x59696c)
      edge(2).bays([4,11,18,25],[5.8,9.23],3,1.53,0x596264)
      break
    }
    case 479:{ // EW 114 127 127 129 124 / 107 100 100 99 88
      wall(p,0,3.82,0xb2a18b); lid(p,3.82,0x64685f)
      const rear=[mix(A,D,.36),mix(B,C,.36),C,D]
      wall(rear,3.82,h,0x8a7967,'roof'); lid(rear,h,roof)
      const north=edge(0)
      north.strip(3.96,5.89,.03,2.86,0x433e36); north.strip(.42,3.61,.56,2.86,0x40504f)
      north.hood(.19,6.09,2.93,.85,0x83634d)
      edge(1).bays([1.1,3.04],[1.1],1.38,1.54,0x505b56)
      edge(3).strip(.68,3.48,2.07,2.92,0x505550)
      break
    }
  }
  return true
}
