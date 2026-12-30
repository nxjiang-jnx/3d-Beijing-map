// © OpenStreetMap contributors, ODbL. Pairs of consecutive nodes of 4845030
// that fall under 1031650602, 1031650605 and 1031563877. The northern deck
// and the bank have different nodes, even though they share the same line.
const ends=new Map([
  [534448132,1888011006],[1888011004,31203929],
  [31203778,9507815678],[31203906,31203779],
  [31203902,31203933],[31203932,31203904]
])
export const bridgeEnd=(a,b)=>ends.get(a)===b||ends.get(b)===a

// Open reaches with a surveyed bank polygon already have their water
// surface. Other reaches can be drawn from a centreline only above ground.
const outlined=new Set([40422109,40422113,40437997,41657457,41657459,638204007])
export function exposedDrain(id,t){
  return t.waterway==='drain' && !outlined.has(id) && !(Number(t.layer)<0) &&
    (!t.tunnel||t.tunnel==='no') && t.location!=='underground'
}

// The ordinary city tiles already supply the entire moat at 0.04 m.
// The 3.6 m service way across the north side describes a centreline only.
// The broad square, including two rows of trees, is visible in June 2025.
// Heights and stone detailing are inferred from the bank and the approaches.
const light=0xd5d1c6,grey=0xb3ada2
export const deckTrees=[]
for(const k of [-1,1])for(let i=0;i<8;i++)
  deckTrees.push([5.92+20.74*k,986.06+6.36*i,6.57+1.09*Math.sin(i*4.7+k),2.2+.23*Math.cos(i)])

export function northDeck({quad,block}){
  const pt=(k,n,h)=>[5.955+(n-984.5)*-.00268+k,n,h]
  const floor=(l,r,b,t,y,mat,col,kind='bridge')=>
    quad(mat,[pt(l,b,y),pt(r,b,y),pt(r,t,y),pt(l,t,y)],col,kind,(r-l)/1.04,(t-b)/1.17)
  for(const [l,r,b,t] of [[-24.14,24.14,981.47,1035.42],[-17.29,17.29,962.16,981.47]]){
    floor(l,r,b,t,.149,'slab',0xebe3d7)
    for(const n of [b,t])quad('base',[pt(l,n,-.19),pt(r,n,-.19),pt(r,n,.149),pt(l,n,.149)],grey,'bridge',14)
  }
  for(const side of [-1,1]){
    const e=side*24.14
    quad('base',[pt(e,981.47,-.38),pt(e,1035.42,-.38),pt(e,1035.42,.149),pt(e,981.47,.149)],grey,'bridge',18)
    for(const x of [side*14.86,side*16.56])
      floor(x-.134,x+.134,965.4,1034.18,.16,'plain',grey)
    const x=e-side*.205
    for(let i=0;i<=21;i++){
      const n=984.31+2.38*i,a=pt(x,n,0)[0]
      block('post',a,n,.149,.284,.284,1.042,light,'bridge')
      block('slab',a,n,1.19,.322,.322,.103,light,'bridge')
      if(i<21){
        block('base',a,n+1.19,.15,.36,2.113,.18,grey,'bridge')
        block('panel',a,n+1.19,.33,.166,2.115,.557,light,'bridge')
        block('slab',a,n+1.19,.887,.253,2.117,.12,light,'bridge')
      }
    }
  }
  for(const [x,n] of deckTrees){
    block('base',x,n,.15,2.84,2.84,.208,grey,'bridge',1.33)
    block('plain',x,n,.358,2.53,2.53,.025,0x60613c,'green')
  }
}
