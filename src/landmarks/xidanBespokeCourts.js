import {edgeFrame,light} from './westChanganRow.js'

// 1_-5_1, westXinhuaFiveSurvey.bankSurvey (© OpenStreetMap contributors,
// ODbL). Keys are source IDs, NOT positions in the height-sorted array.
// Evidence: exterior turns, recesses and estimated overall heights. Floor
// splits, materials, openings and the roof relief are interpretations.
const B='building',R='roof',cream=0xded6c5,iron=0x737a79,glass=0x485d67

// 153: open U. Keep the 29.51 and 32.21 m inner returns separate;
// their tips do not lie on a common building line.
function openCourt(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.11,h-.11,0xc5b6a2,B)
  shop.horizontal('plain',p,h,0xa39d91,R)
  for(const i of [5,7]){
    const [g,w]=edgeFrame(shop,p,i)
    const doors=i===5?[-12,-6,0,6,12]:[-10.8,-5.4,0,5.4,10.8]
    for(const z of [.17,3.22,6.27,9.32,12.37]){
      g.block('plain',0,-.69,z,w,1.48,.16,cream,B)
      for(const x of doors){
        g.block('plain',x-1.22,-.07,z+.16,1.08,.19,2.21,0x625953,B)
        light(g,x+.68,z+1.01,1.97,1.31,glass,iron)
      }
      if(z>1){
        for(const dz of [.53,1.18])g.block('plain',0,-1.39,z+dz,w,.08,.08,iron,B)
        for(let k=-10;k<=10;k++)g.block('plain',k*(w-.1)/20,-1.39,z+.16,.07,.07,1.05,iron,B)
      }
    }
    g.block('plain',0,-.66,h-.22,w,1.5,.22,cream,R)
  }
  const [back]=edgeFrame(shop,p,6)
  for(const x of [-9,9]){
    back.block('plain',x,-.51,.12,4.5,1.14,h-.12,0x998879,B)
    back.block('plain',x,1.7,h,4.5,5.54,.82,0xb2a591,R)
    for(const z of [1.41,4.46,7.51,10.56,13.61])back.block('plain',x,-1.1,z,2.4,.12,1.2,glass,B)
  }
  for(const z of [.99,4.04,7.09,10.14,13.19]){
    for(const x of [-4.6,0,4.6])light(back,x,z,3.2,1.62,glass,cream,3)
    for(const i of [0,1,2,3,4]){
      const [g,w]=edgeFrame(shop,p,i)
      const bays=[4,11,15,12,4][i]
      for(let j=0;j<bays;j++)light(g,w*((j+.5)/bays-.5),z,i===2?2.54:1.91,1.65,glass,cream)
    }
  }
}

// 143: two short projections off the 36.41 m spine. End their raised
// sections at the actual roots of the projections, not at the bounding box.
function elbow(shop,row){
  const p=row[8],h=row[6],deck=h-.8
  shop.wall('plain',p,.12,deck-.12,0xbaa391,B)
  shop.horizontal('plain',p,deck,0x998e86,R)
  for(const i of [4,8]){
    const [a,b,root]=i===4?[p[4],p[3],p[6]]:[p[9],p[10],p[7]]
    const foot=[a[0]+(b[0]-a[0])*(root[1]-a[1])/(b[1]-a[1]),root[1]]
    const cap=i===4?[p[4],p[5],root,foot]:[p[8],p[9],foot,root]
    shop.wall('plain',cap,deck,.8,cream,R)
    shop.horizontal('plain',cap,h,0x887f78,R)
    const [g]=edgeFrame(shop,p,i)
    for(const x of [-2.83,2.83])g.block('plain',x,-.19,.12,.62,.51,deck-.12,cream,B)
    for(const z of [.16,3.37,6.2,9.03])light(g,0,z,4.68,z<1?2.86:2.23,glass,iron,4)
    g.block('plain',0,-1.08,3.05,6.6,2.35,.24,iron,B)
  }
  const [front]=edgeFrame(shop,p,6)
  for(const z of [1,3.82,6.64,9.46]){
    for(const x of [-13.4,-4.5,4.5,13.4])light(front,x,z,7.4,1.68,0x536976,cream,6)
    front.block('plain',0,-.2,z-.21,36.4,.57,.2,cream,B)
  }
  for(const [i,n] of [[0,6],[1,8],[2,3],[3,1],[5,1],[7,1],[9,5],[10,9],[11,5]]){
    const [g,w]=edgeFrame(shop,p,i)
    for(let j=0;j<n;j++){
      const x=w*((j+.5)/n-.5)
      if(i===10||i===11)g.block('plain',x,-.12,.18,3.32,.31,11.45,0xd0c7b9,B)
      for(const z of [.96,3.78,6.6,9.42])light(g,x,z,2.42,1.6,glass,iron,3)
    }
  }
}

// 20: opposed slots, 7.01 m wide on edge 10 and 6.80 on edge 20.
// Set the lobby deep inside the former; leave both slots open to the sky.
function twinNotch(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.11,h-.11,0xd1c8b9,B)
  shop.horizontal('plain',p,h,0xada79c,R)
  const [entry]=edgeFrame(shop,p,10)
  light(entry,0,.18,5.34,2.56,0x394e56,iron,4)
  entry.block('plain',0,-1.54,2.82,6.31,3.3,.24,iron,B)
  for(const x of [-2.8,2.8])entry.block('plain',x,-2.94,.13,.27,.27,2.69,cream,B)
  const [stairs]=edgeFrame(shop,p,20)
  stairs.block('plain',0,-.13,.17,3.75,.37,18.4,0x917e6f,B)
  for(let k=0;k<11;k++)stairs.block('plain',k%2?.8:-.8,-.34,1+k*1.55,1.29,.14,1.13,glass,B)
  for(const z of [.19,3.29,6.39,9.49,12.59,15.69]){
    if(z>1)light(entry,0,z+.82,4.6,1.53,glass,iron,4)
    for(const i of [7,8,12]){
      const [g,w]=edgeFrame(shop,p,i)
      g.block('plain',0,-.2,z,w,.48,2.94,0xa49586,B)
      g.block('plain',0,-.47,z+.72,w-.46,.15,1.84,0x536b76,B)
      g.block('plain',0,-.32,z+.53,w+.07,.69,.18,cream,B)
      for(let x=-w/2+.29;x<w/2;x+=1.26)g.block('plain',x,-.56,z+.72,.08,.09,1.84,cream,B)
    }
    for(const [i,xs] of [[0,[-5.8,-2,2,5.8]],[2,[-3.1,0,3.1]],[4,[-2.4,2.4]],[5,[0]],[9,[0]],[11,[0]],[14,[0]],[15,[-2.5,2.5]],[17,[-2.5,2.5]],[18,[-6.3,-2.1,2.1,6.3]]]){
      const [g]=edgeFrame(shop,p,i)
      for(const x of xs)light(g,x,z+.87,i===9||i===11?1.1:2.25,1.53,glass,cream)
    }
  }
}

// 235: staggered slabs touch along the internal chord 3–11. Split the
// roof there; the two narrow projecting heads are edges 8 and 14.
function offsetPair(shop,row){
  const p=row[8],h=row[6],low=h-.65
  const east=p.slice(3,12),west=[...p.slice(11),...p.slice(0,4)]
  shop.wall('plain',p,.11,low-.11,0xbdb4a5,B)
  shop.horizontal('plain',west,low,0x9f978b,R)
  shop.wall('plain',east,low,h-low,cream,R)
  shop.horizontal('plain',east,h,0xb4aea3,R)
  for(const i of [8,14]){
    const [g,w]=edgeFrame(shop,p,i)
    g.block('plain',0,-.22,.15,w,.52,24.36,0x967c70,B)
    g.block('plain',0,-.56,.22,3.9,.21,23.77,0x3c535d,B)
    for(const x of [-2,0,2])g.block('plain',x,-.68,.22,.16,.18,23.77,cream,B)
    for(let k=1;k<8;k++)g.block('plain',0,-.72,k*3.06,4.28,.28,.39,cream,B)
    g.block('plain',0,-1.15,2.78,5.68,2.64,.26,iron,B)
  }
  for(const i of [1,2,3,4,5,11]){
    const [g,w]=edgeFrame(shop,p,i),long=i===2||i===4
    const axes=i===3||i===11?[-4.4,0,4.4]:long?[-8.6,0,8.6]:[-8,-4,0,4,8]
    for(const x of axes){
      if(long)g.block('plain',x,-.18,.16,6.27,.47,24.26,0xd6c8b5,B)
      for(let k=0;k<8;k++){
        const z=.94+3.04*k
        if(long){
          g.block('plain',x,-.49,z,5.63,.2,1.77,glass,B)
          for(const dx of [-1.7,0,1.7])g.block('plain',x+dx,-.6,z,.11,.14,1.77,cream,B)
          g.block('plain',x,-.47,z-.18,6.13,.8,.18,cream,B)
        }else light(g,x,z,2.26,1.69,glass,iron)
      }
    }
    g.block('plain',0,-.09,24.28,w,.51,.21,cream,B)
  }
  for(const i of [0,6,7,9,10,12,13,15]){
    const [g]=edgeFrame(shop,p,i)
    for(let k=0;k<8;k++)light(g,0,1.04+k*3.04,[0,10,12].includes(i)?3.54:1.27,1.52,glass,cream)
  }
}

// In avenueWest: if (replaceXidanBespoke(shop,row)) continue
// before the custom dispatch / generic fallback. No overlay pass.
const models=new Map([[20,twinNotch],[143,elbow],[153,openCourt],[235,offsetPair]])
export const xidanBespokeIndices=Object.freeze([...models.keys()])
export function replaceXidanBespoke(shop,row){
  const draw=models.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
