// gardens7/-2_0.b indices (© OpenStreetMap contributors). 1024 m tile:
// pixel = 2*(2048+x,z); workshop = (x,-z). Comments give Jun/Dec grey
// medians by equal-area fifths, W→E or N→S. Shade isn't proof of relief.
// Except source outlines, heights and 358's name, architectural details,
// roof breaks, materials, entrances and bay divisions are inferences.
export const ids=Object.freeze([48,234,318,331,344,358,394,410,431])

export function replace(shop,row){
  if(!ids.includes(row[0]))return false
  const [id,h,,[r,g,b],,,clear,,raw]=row
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const slate=(r<<16)|(g<<8)|b
  const lift=(ring,lo,hi,color)=>shop.wall('plain',ring,lo,hi-lo,color,'building')
  function deck(ring,z,color){shop.horizontal('plain',ring,z,color,'roof')}
  function terrace(ring,lo,hi,side,top){
    lift(ring,lo,hi,side)
    deck(ring,hi,top)
  }
  // Distances along original edges; positive offsets face the street.
  function edge(i){
    const [x,y]=p[i],[a,b]=p[(i+1)%p.length],L=Math.hypot(a-x,b-y)
    const u=(a-x)/L,v=(b-y)/L
    const pt=(s,d=0)=>[x+s*u+d*v,y+s*v-d*u]
    function strip(l,r,z,t,c,d=.038){
      if(clear[i]==='1')shop.band('plain',[...pt(l,d),z],[...pt(r,d),z],t-z,c,'building')
    }
    function bays(l,r,count,width,levels,height,color){
      const step=(r-l)/count
      for(let j=0;j<count;j++){
        const s=l+(j+.5)*step
        for(const z of levels)strip(s-width/2,s+width/2,z,z+height,color)
      }
    }
    function entry(s,w,t,c){
      strip(s-w/2,s+w/2,.03,t,0x263a40,.096)
      strip(s-.055,s+.055,.03,t,c,.115)
      strip(s-w/2-.19,s+w/2+.19,t,t+.21,c,.14)
    }
    const rect=(l,r,near,far)=>[pt(l,-near),pt(r,-near),pt(r,-far),pt(l,-far)]
    return {L,strip,bays,entry,rect}
  }
  switch(id){
    case 48:{ // N→S 183/177 182/156 158/159 90/98 74/106
      lift(p,0,3.85,0x948679)
      terrace(p,3.85,15.65,0xd2c9b7,0x777875)
      const n=edge(3),s=edge(1)
      terrace(n.rect(1,118.7,.55,8.1),15.65,h,0xb3ac9b,0xb9b7ab)
      terrace(s.rect(40,79,.6,5),15.65,16,0x666763,slate)
      for(const l of [1,41,81]){
        s.bays(l,l+37,10,2.37,[.7,4.7,8.65,12.6],2.04,0x495961)
        n.bays(l,l+37,12,1.62,[4.8,8.75,12.7],1.96,0x566367)
        n.bays(l,l+37,8,3.68,[.4],2.85,0x36494c)
        n.entry(l+20.81,3.78,3.37,0xcab997)
      }
      edge(0).bays(1,13,3,2,[5,9,13],1.7,0x516167)
      edge(2).bays(2,11,2,2.8,[1,5,9,13],1.8,0x44545b)
      break
    }
    case 234:{ // W→E 127/71 134/73 136/75 134/75 139/100
      lift(p,0,.54,0x625e58)
      terrace(p,.54,4.28,0xb6997e,slate)
      const f=edge(0)
      terrace(f.rect(5.68,7.25,.25,6),4.28,h,0x626963,0x88978e)
      f.entry(6.34,1.52,2.94,0x753f2e)
      f.bays(.22,5.12,2,2.06,[.72],2.12,0x37494a)
      f.strip(.12,7.31,3.2,3.89,0x724d39)
      edge(3).strip(.64,5.68,2.48,3.28,0x485354)
      break
    }
    case 318:{ // N→S 134/64 112/63 69/64 64/64 66/62; weak winter signal
      terrace(p,0,4.06,0x8e897b,0x384646)
      const back=edge(2),f=edge(0)
      terrace(back.rect(.21,10.26,.12,1.63),4.06,h,0x78817c,0x667874)
      f.entry(2.08,2.58,3.35,0xb0a08a)
      f.strip(4,9.92,1.12,2.87,0x2c4142)
      for(const s of [4,5.96,7.92,9.88])f.strip(s,s+.12,.26,3.92,0x524939,.07)
      back.bays(.5,10,5,1.36,[2.52],.77,0x424f51)
      edge(1).strip(.6,3.87,.37,.86,0x66615a)
      break
    }
    case 331:{ // W→E 104/91 111/96 110/93 121/95 126/126
      lift(p,0,4.14,0x90867b)
      terrace(p,4.14,14.85,0xc7bba7,slate)
      const e=edge(5),w=edge(3),n=edge(0)
      terrace(e.rect(.9,45.7,.8,7.3),14.85,h,0xa39d90,0x878982)
      terrace(n.rect(8,31,.85,17.6),14.85,15.29,0x767871,0x707973)
      w.bays(.5,27,7,2.52,[4.83,8.34,11.85],2.18,0x485b62)
      w.bays(.5,19,5,2.96,[.38],2.95,0x354850)
      w.entry(23.1,4.92,3.54,0xbba47a)
      w.strip(19.9,26.3,4.12,4.55,0x685e54)
      e.bays(1,45,13,1.9,[1,5,8.5,12],1.82,0x52656b)
      n.bays(1,31,6,3.65,[1,5,8.5,12],2,0x48575c)
      edge(4).bays(1,21,5,2.84,[1,5,8.5,12],2,0x465b62)
      edge(1).bays(1,18,4,2.23,[5,8.5,12],1.67,0x445156)
      edge(2).strip(3,5.4,1,13.8,0x536165)
      break
    }
    case 344:{ // W→E 109/71 113/73 115/74 115/76 133/81
      lift(p,0,3.65,0xb7ab94)
      terrace(p,3.65,4.27,0x574d43,slate)
      const f=edge(0)
      terrace(f.rect(.31,5.55,.35,5.49),4.27,h,0x68655c,0x606f68)
      f.entry(2.96,1.74,3.04,0xaa7955)
      for(const s of [.41,4.16])f.strip(s,s+1.32,.57,2.98,0x364949)
      edge(1).bays(.36,5.55,3,1.26,[.93],1.95,0x415151)
      edge(2).strip(.92,4.9,2.4,2.99,0x434e4c)
      break
    }
    case 358:{ // OSM 西单新一代商城; W→E 80/102 173/134 178/148 187/152 173/125
      lift(p,0,5.32,0x49494a)
      lift(p,5.32,21.96,0xc9c2b5)
      terrace(p,21.96,23.68,0x928c83,0x747777)
      const west=edge(1),east=edge(5)
      terrace(east.rect(9.6,84,5.9,28.1),23.68,h,0xb7b5aa,0xb2b2a7)
      terrace(east.rect(1,86,.7,5.27),23.68,24.08,0x7b7c75,slate)
      for(const [a,b,k] of [[.7,15,4],[23,51,7],[59,73,4]]){
        west.bays(a,b,k,3.14,[.28],4.22,0x34474e)
        west.strip(a,b,5.76,20.86,0xaaa599)
        for(let j=0;j<=k;j++){
          const s=a+(b-a)*j/k
          west.strip(s-.12,s+.12,5.4,21.91,0xe1daca,.105)
        }
      }
      for(const s of [19,55]){
        west.strip(s-3.72,s+3.72,4.88,22.85,0x435761)
        west.entry(s,6.86,4.56,0xc4a878)
        for(const z of [9,13,17,21])west.strip(s-3.7,s+3.7,z,z+.24,0x868b86,.09)
      }
      west.strip(.2,73.69,4.95,5.31,0xdfd5bf,.16)
      edge(0).bays(.25,9.86,3,2.85,[.35,6,10,14,18],3.18,0x405761)
      edge(2).bays(.6,24,6,3.28,[.39],4,0x364850)
      edge(4).entry(6.8,4.12,3.77,0xb6ad94)
      east.bays(2,86,14,2.88,[6.32,10.35,14.38,18.41],1.92,0x586467)
      edge(6).bays(1,25,6,2.45,[1,6,10,14,18],2.36,0x47575c)
      break
    }
    case 394:{ // N→S 133/80 110/106 111/111 124/126 138/85
      terrace(p,0,11.72,0xc4b59d,slate)
      const w=edge(3),s=edge(4),court=edge(7)
      terrace(s.rect(1,62.8,7.35,20),11.72,h,0x979385,0x838780)
      terrace(w.rect(.6,32,.85,12),11.72,12.24,0x73766d,0x707970)
      terrace(edge(0).rect(1,38,.9,10),11.72,12.08,0x908a7f,0x88887a)
      court.entry(10.3,3.94,3.35,0x875e42)
      court.bays(.6,21.8,5,2.9,[4.71,8.49],2.25,0x4b5f64)
      for(const l of [.54,28.32]){
        w.bays(l,l+24,7,2.29,[.86,4.65,8.44],1.94,0x43535a)
        w.strip(l,l+24,10.62,10.88,0x987859)
      }
      w.entry(26.41,2.91,3.03,0x88684f)
      s.bays(1,63,16,2.76,[.93,4.74,8.55],2.06,0x546365)
      edge(6).bays(1,49,10,3.1,[.89,4.7,8.51],2,0x505d61)
      edge(5).bays(1,31,6,2.8,[1,4.9,8.8],1.94,0x455761)
      edge(0).bays(1,39,10,2.1,[1,4.9,8.8],1.94,0x455761)
      edge(8).bays(.5,13,3,2.38,[1,4.9,8.8],1.91,0x52636a)
      break
    }
    case 410:{ // N→S 123/116 122/118 126/117 128/115 161/135
      lift(p,0,.46,0x796b5c)
      terrace(p,.46,5.87,0xbcad97,slate)
      const f=edge(2)
      terrace(f.rect(.2,31.67,.22,2.84),5.87,h,0xada491,0xaaa896)
      f.entry(7.1,4.42,4.14,0x876548)
      f.strip(.47,4.32,.56,4,0x475457)
      f.bays(10,31.5,5,3.61,[.64],3.22,0x405458)
      f.strip(.32,31.66,4.55,5.38,0x755043)
      edge(3).bays(.52,13.6,3,3.4,[.59],3.39,0x41585f)
      edge(0).bays(1,31,9,2.42,[3.42],1.21,0x546162)
      edge(1).entry(9.87,2.72,3.17,0x757369)
      break
    }
    case 431:{ // W→E 122/63 113/64 111/63 104/68 103/86; winter mostly dark
      lift(p,0,4.45,0x736b61)
      terrace(p,4.45,23.85,0xbeb7a8,slate)
      const e=edge(0),s=edge(3),w=edge(2)
      terrace(s.rect(1.45,11.57,1.37,9.65),23.85,h,0x767874,0x626f69)
      e.entry(4.08,3.6,3.71,0xb69b72)
      e.strip(6.69,10.94,.49,3.76,0x344649)
      e.bays(.46,11.39,3,2.81,[5.1,8.35,11.6,14.85,18.1,21.35],2.05,0x42555c)
      for(const l of [.75,11.23]){
        s.bays(l,l+8,3,1.92,[1,5.2,8.45,11.7,14.95,18.2,21.45],1.89,0x4c6269)
        s.strip(l,l+8,4.11,4.43,0x817568)
      }
      s.strip(9.36,10.57,.6,23.4,0x73675c)
      w.bays(1,10,2,1.87,[5.5,8.75,12,15.25,18.5,21.75],1.56,0x55656b)
      break
    }
  }
  return true
}
