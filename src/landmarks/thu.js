import * as T from 'three'
import { gardenKit } from './parks.js'
import { material } from '../surfaces.js'
import { auditorium } from './thuHall.js'
import { secondGate } from './thuGate.js'
import { gateRoads, roadBounds } from './thuRoad.js'

// WGS84, © OpenStreetMap contributors (ODbL). Ways 33457842, 993282841,
// 80716156 and 81813447. Compared with gardens6/-7_-10 and BJ-3 June and
// December 2025. Project metres run east and south. Each structure has its
// own bearing. No district-wide clearing, even between the gate and dial.
const hall = [
  [116.3181014,40.0023469],[116.3180884,40.0025345],[116.3181391,40.0025366],
  [116.3181324,40.0026348],[116.3183635,40.0026442],[116.3183704,40.0025431],
  [116.3184392,40.0025459],[116.3184518,40.0023629],[116.3184039,40.002361],
  [116.3184117,40.0022478],[116.3181633,40.0022377],[116.3181556,40.0023491],
]
const lawn = [[116.317973,40.0018983],[116.3186244,40.0019319],
  [116.318744,40.000809],[116.3180869,40.0007723]]
// Stop at the west kerb of 80318974. The pedestrian-area outline overlaps
// this service road and would otherwise suppress two of its segments.
const court = [[116.3178969,40.0020781],[116.318648,40.0021248],
  [116.318661,40.001954],[116.3179279,40.0019115]]
const stairs = [[116.318175,40.00224],[116.318399,40.002252],
  [116.318396,40.002109],[116.31817,40.002095]]
// The two short carriageways flank the gate. Rebuild their paved island
// at grade. Its eastern edge stops short of the admissions office.
const island = [[116.31821,39.999902],[116.31830,39.999902],
  [116.318394,39.999789],[116.318402,39.999632],
  [116.318137,39.999620],[116.31814,39.999775]]
const hallCenter=[116.3182705,40.002446], gateCenter=[116.3182676,39.9997122]
export const thuBounds = [hall, lawn, court, stairs, island,...roadBounds]

// Use the viewer's tiled grass/paving maps, with a modest change of tint
// across the turf. Give vertical brickwork a separate running bond.
function finish(ctx,k,label) {
  const start=ctx.group.children.length
  k.finish(label)
  for(const mesh of ctx.group.children.slice(start)){
    const kind=mesh.userData.kind, g=mesh.geometry
    const mat=material(({green:'grass',ground:'paving',road:'asphalt',bridge:'asphalt'})[kind])
    if(!mat && kind!=='wall')continue
    const {position:p,normal:n}=g.attributes, uv=[]
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i)
      if(mat)uv.push(x,-z)
      else uv.push((Math.abs(n.getX(i))>.7?z:x)/2.16,p.getY(i)/1.32)
    }
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    if(mat){
      mesh.material.dispose()
      mesh.material=mat
    }else if(typeof document!=='undefined'){
      const canvas=document.createElement('canvas')
      canvas.width=512;canvas.height=320
      const c=canvas.getContext('2d')
      c.fillStyle='#bdb8ae';c.fillRect(0,0,512,320)
      for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
        const v=Math.round(222+k.random()*33)
        c.fillStyle='rgb('+[v,v,v]+')'
        c.fillRect(i*64+(j%2)*32,j*20,62.7,18.6)
      }
      const tex=new T.CanvasTexture(canvas)
      tex.wrapS=tex.wrapT=T.RepeatWrapping
      tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
      mesh.material.map=tex
      mesh.material.bumpMap=tex
      mesh.material.bumpScale=.028
    }
  }
}

// Equatorial sundial, OSM node 941370303.
// https://commons.wikimedia.org/wiki/File:1_Tsinghua.jpg
function sundial({box,face,lathe,at}){
  const pale=0xded6c4, grey=0xb2aa9b
  for(const [y,w,h] of [[.12,2.8,.13],[.25,1.53,.16],[.41,1.34,.13],
    [.54,1.17,.73],[1.27,1.32,.12],[1.39,1.43,.09]])
    box('building',y===.41?grey:pale,0,y,0,w,h,w)
  at(0,1.48,0,0,()=>lathe('building',grey,[[0,.45],[.21,.42],[.54,.23]],16))
  const a=50*Math.PI/180
  const point=(t,r,d)=>[Math.cos(t)*r,2.03+Math.sin(t)*r*Math.sin(a)+d*Math.cos(a),
    Math.sin(t)*r*Math.cos(a)-d*Math.sin(a)]
  for(let i=0;i<96;i++){
    const t=i*Math.PI/48,u=(i+1)*Math.PI/48
    for(const s of [-1,1]){
      const d=s*.068
      face('building',pale,point(t,0,d),point(t,.68,d),point(u,.68,d))
      face('building',0x645846,point(t,.65,d*1.04),point(t+.012,.65,d*1.04),
        point(t+.012,i%4?.59:.49,d*1.04),point(t,i%4?.59:.49,d*1.04))
    }
    face('building',grey,point(t,.68,.068),point(u,.68,.068),point(u,.68,-.068),point(t,.68,-.068))
    if(i%8===0)face('building',0x68513a,point(t,.016,-.46),point(t+.524,.016,-.46),
      point(t+.524,.016,.46),point(t,.016,.46))
  }
}

export function buildTHU({group,xy,osm,trees,invalidate}){
  const ctx={group,xy,osm,trees,invalidate}, k=gardenKit(ctx)
  const place=(ll,angle,draw)=>{
    const [x,z]=xy(...ll)
    k.at(x,0,z,angle,()=>draw(k))
  }
  const polygon=(ring,h,c,kind='ground')=>k.face(kind,c,...ring.map(ll=>{
    const [x,z]=xy(...ll)
    return [x,h,z]
  }))
  polygon(court,.145,0xe0dcd4)
  polygon([court[3],court[2],lawn[1],lawn[0]],.142,0xdbd6d0)
  polygon(stairs,.148,0xe4ded8)
  polygon(island,.093,0xe2dfd7)
  gateRoads(k,xy)
  finish(ctx,k,'清华大学 · 铺地与道路')
  polygon(lawn,.119,0xf5ffec,'green')
  for(let i=0;i<4;i++){
    k.link(xy(...lawn[i]),xy(...lawn[(i+1)%4]),length=>{
      k.box('building',0xb9b4a5,0,.065,0,length,.098,.19)
      if(i%2)for(let j=0;j<12;j++){
        const x=(j-5.5)*length/12
        k.box('building',0x35503e,x,.12,0,.052,.38,.052)
        k.box('building',0x546955,x,.44,0,length/12,.032,.033)
      }
    })
  }
  place([116.3184164,40.0007804],-.067,sundial)
  finish(ctx,k,'清华大学 · 大草坪与日晷')
  place(hallCenter,-.0529,auditorium)
  finish(ctx,k,'清华大学 · 大礼堂')
  place(gateCenter,-.02965,kit=>{
    const plaque=secondGate(kit)
    if(!plaque)return
    const [x,z]=xy(...gateCenter)
    plaque.position.set(x+.0293,6.125,z+.985)
    plaque.rotation.y=.02965
    group.add(plaque)
  })
  finish(ctx,k,'清华大学 · 二校门')
  // Nodes 10845871336/7 and estimated specimen cedars at the stair sides.
  for(const ll of [[116.3180581,40.0021703],[116.3184864,40.0021944]]){
    place(ll,0,()=>{
      k.lathe('building',0xbab1a1,[[0,.85],[.24,.85],[.33,.68],[1.62,.38],[1.78,.43],[1.9,.26]],16)
      k.lathe('building',0x797978,[[1.86,.081],[18.2,.044],[18.24,.13],[18.4,.01]],12)
    })
  }
  finish(ctx,k,'清华大学 · 大礼堂旗杆')
  trees?.([[116.318114,40.002231,15,4.5],[116.318462,40.002258,14,4.2],
    [116.318172,39.999906,11,2.6],[116.318337,39.999912,12,2.8]]
    .map(([lon,lat,h,r])=>{const [x,z]=xy(lon,lat);return [x,0,z,h,r,'pine']}))
}
