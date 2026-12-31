// gardens7/1_-1 decimetres. Shared edges, not overlaps. Heights are
// estimates; pitches, finishes and openings inferred, not surveyed.
const rows=[
  [1171,1353433766,[[19482,-4893],[19338,-4893],[19339,-4835],[19482,-4834]]],
  [1186,1353535300,[[19755,-4894],[19640,-4894],[19640,-4836],[19640,-4811],[19756,-4806]]],
  [1214,1353573352,[[19644,-4199],[19476,-4197],[19477,-4140],[19644,-4140]]]
]
const rings=rows.map(([, ,r])=>r.map(([x,z])=>[x/10,z/10]))
export const bounds=rings.map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const views={jbNeighbor3:['金宝街北侧 · 连排院屋','东城区','金宝街',116.41368,39.91808,125,349,55,3]}
export const modeled=[['jbNeighbor3',rows.map(r=>r[1])]]
const mix=([x,z],[X,Z],t,h)=>[x+(X-x)*t,z+(Z-z)*t,h]
export function draw(shop){
  const tile=(...p)=>shop.face('panTiles',p,0x888782,'roof')
  // Only north and south fronts carry trim. No projecting party-wall eaves.
  function front(a,b,bays=0,door=-1){
    const w=Math.hypot(a[0]-b[0],a[1]-b[1]),h=a[2]
    function strip(i,j,y,height,color,out=0){
      const p=t=>{
        const v=mix(a,b,t,y)
        v[0]+=(a[1]-b[1])*out/w;v[1]+=(b[0]-a[0])*out/w
        return v
      }
      shop.band('plain',p(i),p(j),height,color,'building')
    }
    strip(0,1,0,.31,0x69665f);strip(0,1,.31,h-.45,0xb3afa4);strip(0,1,h-.14,.14,0x524c45)
    for(let k=0;k<bays;k++){
      const u=(k+.5)/bays,d=(k===door?.55:.83)/w,y=k===door?.08:.91
      strip(u-d,u+d,y,2.66-y,0x564438,.014)
      for(const side of [-1,1]){
        const m=u+side*d*.45
        strip(m-d*.39,m+d*.39,y+.12,2.42-y,0x465456,.025)
      }
    }
  }
  { // 1171: 1170 has a low east hip; 1185 supplies the east gable.
    const [a,b,c,d]=rings[0].map(p=>[...p,3.74])
    const r=mix(a,d,.5,4.52),l=mix(mix(b,c,.5,0),r,.17,4.52)
    tile(a,b,l,r);tile(c,d,r,l);tile(b,c,l)
    front(a,b);front(c,d,5,1)
    shop.band('plain',[...rings[0][1],3.13],[...rings[0][2],3.13],.61,0xaaa69d)
  }
  { // 1186: retain the 2.5 m exposed return beyond 1185.
    const [a,b,c,d,e]=rings[1].map(p=>[...p,3.74])
    const f=mix(a,e,5.8/8.8,3.74),l=mix(b,c,.5,4.52),r=mix(l,mix(a,f,.5,0),.8,4.52)
    tile(a,b,l,r);tile(c,f,r,l);tile(f,a,r)
    d[2]=e[2]=3.26
    tile(d,e,f);tile(d,f,c)
    front(a,b);front(d,e,4,3)
    shop.face('plain',[[...rings[1][2],0],[...rings[1][3],0],d,c],0xaaa69d)
  }
  { // 1214: start at the flat east annex of 1222; both ends hipped.
    const [a,b,c,d]=rings[2].map(p=>[...p,3.42])
    const w=mix(b,c,.48,0),e=mix(a,d,.48,0)
    const l=mix(w,e,.15,4.6),r=mix(w,e,.86,4.6)
    tile(a,b,l,r);tile(c,d,r,l);tile(b,c,l);tile(d,a,r)
    front(a,b);front(c,d,6,2)
  }
}
