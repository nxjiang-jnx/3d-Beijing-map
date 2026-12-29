import {Site,close,dist,edge,ellipse,lift,origin,rect,rounded} from './westMeshes.js'
import {trade,pad} from './westTrade.js'
import {southBlocks,southBounds,fortuneBlocks,fortuneBounds,metro,entranceBounds} from './westBlocks.js'

// Survey sources. Footprints © OpenStreetMap contributors, ODbL
// https://www.openstreetmap.org/copyright . The June 2025 Beijing-3 mosaic
// gives roof outlines; tall roofs are shifted east by ~0.23 times elevation,
// so ground locations are taken from OSM ways rather than satellite rooftops.
// Dimensions for the fins, bays, atria and setbacks are photo estimates.
const footprints=[
  // OSM 116944490, 916885302, 660651176/7, 660651174, 156061546.
  rect(-54.25,108.3,54,60),rect(134.55,168.68,58,61),
  [[90,-10],[163,-10],[164,200],[76,200],[76,170],[99,170],[99,145],[-11,145],[-11,120],[90,96]],
  rect(-54.5,173,62,60),rect(9.4,192,50,67),rect(3,150,11,12),
  // OSM 916885301, 226280804/5/8/9 and 338085198.
  rect(6,-478.9,207,45),rect(9,-410,215,71),rect(110.8,714.7,44,66),
  ...southBounds,...fortuneBounds,...entranceBounds
]
export const westBounds=footprints.map(loop=>loop.map(([x,n])=>[origin[0]+x/85500,origin[1]+n/111034]))
const both=[-1,1], pale=0xe0dacf, ash=0xafa99f, steel=0x92a1a6

// https://www.skyscrapercenter.com/building/beijing-yintai-centre-park-tower/852
// CTBUH images 42827, 5461 and 37936 show ten bays, narrower edge windows,
// the black lantern core and three levels of differently spaced lattice beams.
function yintai(m){
  function grid(x,n,w,d,y,top,centre){
    const grid=[0,.08,.16,.27,.38,.5,.62,.73,.84,.92,1]
    const posts=w<12?[0,2,3,5,7,8,10]:[0,1,2,3,5,7,8,9,10]
    const H=top-y
    const scale=w<12?.4:1
    const loc=u=>(grid[u]-.5)
    for(const s of both){
      for(const i of posts){
        const size=scale*(i===3||i===7?1.43:i===5?.69:.98)
        m.box(x+(w-1)*loc(i),n+s*(d-1)/2,y,size,1.1,H,pale,'frame')
        if(i>0&&i<10)m.box(x+s*(w-1)/2,n+(d-1)*loc(i),y,1.1,size,H,pale,'frame')
      }
      for(const t of [0,.126,.32,.70,.85,.97]){
        const z=y+t*H,h=Math.min(top-z,scale*(t===.32||t===.7?1.15:.78))
        m.box(x,n+s*(d-1)/2,z,w,1.14,h,pale,'frame')
        m.box(x+s*(w-1)/2,n,z,1.14,d,h,pale,'frame')
      }
    }
    for(const i of [1,3,7,9]){
      m.box(x+(w-1)*loc(i),n,top-.78,.85,d,.78,pale,'frame')
      m.box(x,n+(d-1)*loc(i),top-.78,w,.86,.78,pale,'frame')
    }
    if(centre){
      m.storeys(rounded(x,n,w-7,d-7,2.8,4),y,top-3.5,6,0x304659,0x293845,.19)
      m.box(x,n,top-3.5,w-9,d-9,.75,0x69757c,'roof')
      m.block(ellipse(x,n,11.1,11.1),top-3,top-.94,0x52616b,'roof')
    }else if(w>12){
      m.box(x,n,y,w-10,d-10,H-1.3,0x6d716e,'roof')
      for(let i=0;i<6;i++)m.box(x-10+i*4,n+5,top-1.3,3.4,6,.9,0x858c8b,'frame')
    }
  }
  function tower(x,n,w,d,top,central=false){
    const base=central?23:19, roof=central?213.6:172
    const rows=central?54:38
    const wall=rect(x,n,w-.83,d-.83)
    m.storeys(wall,0,base,4,0x526e70,ash,.2)
    close(wall,(a,b)=>{
      const L=dist(a,b), at=edge(a,b)
      const beam=(s0,s1,z0,z1,c,r=.24)=>{
        const x1=at(s0,z0,r),x2=at(s1,z0,r)
        m.box((x1[0]+x2[0])/2,(x1[1]+x2[1])/2,z0,
          Math.abs(x2[0]-x1[0])||.55,Math.abs(x2[1]-x1[1])||.55,z1-z0,c)
      }
      for(let i=0;i<rows;i++){
        const z=base+i*(roof-base)/rows,z1=z+(roof-base)/rows
        const mechanical=central?i===47||i===23:i===22||i===9
        const slab=mechanical?1.65:central?1.05:1.32
        const tint=mechanical?0x293431:central?0x537588:0x608397
        m.face('glass',tint,at(0,z),at(L,z),at(L,z1),at(0,z1),20,i)
        beam(-.42,L+.42,z,z+slab,i%5===0?0xd4cfc3:pale,.11)
        if(!central && i>=18&&i<=21)for(const t of [0,.84])
          m.face('glass',0x27343d,at(t*L,z,.06),at((t+.16)*L,z,.06),
            at((t+.16)*L,z1,.06),at(t*L,z1,.06),2,i)
      }
      for(const t of [0,.08,.16,.27,.38,.5,.62,.73,.84,.92,1]){
        const width=(t===.16||t===.84)?1.25:central?.93:1.11
        beam(t*L-width*.5,t*L+width*.5,base,roof,pale)
      }
    })
    m.box(x,n,roof-.52,w,d,.52,ash,'roof')
    grid(x,n,w,d,roof,top,central)
  }
  tower(-74.2,-479,41.98,41.6,186)
  m.finish('银泰中心 · 西塔',186,[2105,'beijing-yintai-centre-yintai-office-tower',42])
  tower(86.9,-478.7,42,41.6,186)
  m.finish('银泰中心 · 东塔',186,[2104,'beijing-yintai-centre-picc-office-tower',42])
  tower(3.42,-423.7,37.45,39.23,249.95,true)
  m.finish('银泰中心 · 主楼',249.95,[852,'beijing-yintai-centre-park-tower',63])
  // Individually extruded, red lettering on the north office elevations.
  const letters={
    I:[[[.5,0],[.5,1]]],T:[[[0,1],[1,1]],[[.5,0],[.5,1]]],
    P:[[[0,0],[0,1],[.72,1],[1,.83],[1,.62],[.75,.47],[0,.47]]],
    C:[[[1,.83],[.83,1],[.22,1],[0,.78],[0,.23],[.22,0],[.83,0],[1,.17]]],
    Y:[[[0,1],[.5,.54],[1,1]],[[.5,0],[.5,.54]]],
    A:[[[0,0],[.5,1],[1,0]],[[.17,.35],[.83,.35]]],
    N:[[[0,0],[0,1],[1,0],[1,1]]]
  }
  for(const [text,x,n] of [['PICC',94,-457.05],['YINTAI',-79,-457.3]]){
    for(const [i,ch] of [...text].entries())for(const line of letters[ch]){
      const pt=([a,b])=>[x+3.05*(text.length/2-i-.5)-2.38*(a-.5),n,169.15+3.41*b]
      for(let j=1;j<line.length;j++)
        m.beam(pt(line[j-1]),pt(line[j]),.57,.36,0xb52b35,'alloy',[0,1,0])
    }
  }

  // in01 podium, two barrel roofed galleries, stone gateways and retail wings.
  m.storeys(rect(6.35,-479,119,41.5),0,20,4,0x576b71,pale,.28)
  m.box(6.35,-479,20,119,41.6,1.1,ash,'roof')
  m.box(4,-469,21.1,82,13,.15,0x78815c,'lawn')
  m.storeys(rect(6,-424,180,39),0,19.6,4,0x435b61,steel,.17,2.1)
  m.box(6,-424,19.6,182,40,1.08,0xb4b4a9,'roof')
  m.box(3.45,-406.3,0,37.6,4.6,23,pale)
  m.storeys(rect(3.45,-404,29,3),0,10,2,0x6b8794,ash)
  m.box(3.45,-400.6,6.1,31,7.8,.54,steel,'alloy')
  for(let i=0;i<9;i++)m.box(-9+i*3.1,-402.2,0,.28,.29,10.4,steel,'alloy')
  m.box(6,-389,.05,206,27,.11,0xb5b0a7,'paving')
  for(const x of [-84,-60,-37,41,66,92]){
    m.box(x,-388,.17,16,13,.26,0x5d7549,'lawn')
    m.trees(both.map(s=>[x+s*4.5,-388,7.6+.25*s,2.8,.43]))
  }
  // Pale piers on either side of the recessed entrance have a sequence
  // of projecting window cassettes under the tower.
  for(let i=0;i<7;i++){
    const x=-9.25+4.25*i
    m.box(x,-403.93,10.5,3.76,.39,2.45,0x628193,'glass')
    m.box(x,-403.75,10.37,3.97,.67,.22,steel,'alloy')
  }
  // Raised 北京银泰中心 lettering over the recessed entrance.
  const strokes=[
    '3039 0333 0736 6068799897 9365',
    '4051 1292 2383852523 555948 3618 6698',
    '2003 1232 1434 0636 242938 515978 51919555 5393 657898 9577',
    '1191 2383 0494 504406 6496 555949 2637 4729 8667 6789',
    '1292971712 5059',
    '2418 3437788786 4153 7385'
  ]
  strokes.forEach((glyph,i)=>{
    const pt=v=>[7.55-i*1.41-Number(v[0])*.124,-403.82,16.7-Number(v[1])*.135]
    for(const line of glyph.split(' '))for(let j=2;j<line.length;j+=2)
      m.beam(pt(line.slice(j-2)),pt(line.slice(j)),.095,.16,0x9c3640,'alloy',[0,1,0])
  })
  for(const s of both){
    const x=3.45+s*34
    m.storeys(rect(x,-434,29,57),0,25,5,0x5a7382,pale,.3,3)
    m.box(x,-434,25,30,58,.96,ash,'roof')
    for(let i=0;i<12;i++){
      const a=i*Math.PI/12,b=a+Math.PI/12
      const p=(t,h)=>[x+10*Math.cos(t),h,25.95+4.6*Math.sin(t)]
      m.face('skylight',0x94a8ac,p(a,-462),p(b,-462),p(b,-409),p(a,-409),2,0,26)
      m.face('frame',0x9fa59f,p(a,-409),p(b,-409),[x,-409,25.95])
      m.face('frame',0x9fa59f,p(a,-462),p(b,-462),[x,-462,25.95])
      m.beam(p(a,-462),p(a,-409),.15,.18,steel,'frame')
    }
    const shopX=3.45+s*68
    for(let i=0;i<15;i++)m.box(shopX-14.4+2.05*i,-403.38,0,.19,.85,19.7,steel,'alloy')
    m.box(shopX,-403.1,16.1,31,1.1,2,0x34444c,'alloy')
    m.box(shopX,-401.8,5.4,30,4.2,.55,0x4d5a5b,'alloy')
    for(let i=0;i<5;i++){
      m.box(x-8+i*4,-404.03,5.8,.29,.43,17.5,pale)
      m.box(x,-403.9,5.8+4.25*i,20,.48,.64,pale)
    }
    for(const c of [3.45+s*23.5,3.45+s*48,3.45+s*91]){
      m.box(c,-414.5,0,9.7,21.8,23.2,pale)
      grid(c,-414.5,9.7,21.8,23.2,28.4,false)
    }
  }
  m.finish('北京银泰中心 · 柏悦酒店与双办公塔')
}

// https://www.skyscrapercenter.com/building/fortune-financial-center/797
// CTBUH 46344, 28038. The south end folds in and both long elevations
// have a vertical slot in the centre. The parapets rise to two wing tips.
function fortune(m){
  const x=110.8,n=714.7
  const plan=[[89.9,684.2],[90.7,682.7],[92.3,682.55],[111.1,686.6],
    [128.8,682.2],[130.2,682.5],[130.65,684],[131,710.6],[129.64,711],
    [129.7,716],[131.2,716.5],[131.8,742.6],[131.3,744.1],[129.9,744.7],
    [110.2,746.45],[91.8,743.95],[90.5,743.5],[90,742],[89.9,716.2],
    [91.5,715.7],[91.5,711],[89.9,710.6]]
  let lo=lift(plan,0)
  for(let i=0;i<60;i++){
    const z=8+248.3*i/59,hi=lift(plan,z)
    const belt=i===18||i===37||i===52
    m.curtain(lo,hi,i,belt?0x384f60:0x6989a0,0x658598,.095,1.42)
    if(i&&((i+1)%5===0||belt)){
      close(plan,(a,b,j)=>{
        if(j===8||j===19)return
        const p=[...a,z],q=[...b,z],h=belt?1.23:.62
        m.beam(p,q,.64,h,0x2f4652)
        m.beam([...a,z+h*.54],[...b,z+h*.54],.77,.27,0xb8c9d1)
        if(belt)m.beam([...a,z-4],[...b,z-4],.78,.36,pale)
      })
    }
    lo=hi
  }
  m.fins(lift(plan,0),lo,2.66,.154,.26,steel,0x3f5666,5)
  const crown=plan.map(([u,v])=>[u,v,258.8+Math.max(0,Math.abs(u-x)*.22+(n-v)*.103)])
  m.curtain(lo,crown,61,0x698ca1,0x466070,.07)
  m.fins(lo,crown,2.66,.15,.26,steel,0x3f5666,5)
  m.cap(lo,0x728389)
  close(crown,(a,b)=>m.beam(a,b,.69,.66,steel,'frame'))
  m.box(x,n,256.25,29,45,4.5,0x687980,'roof')
  m.block(ellipse(x,n,17.25,17.25),260.7,265.62,0x97a4a5,'frame')
  pad(m,x,n,266.96,14.6)
  m.finish('财富金融中心 · FFC',267,[797,'fortune-financial-center',60])
}

export async function buildWest(ctx){
  const m=new Site(ctx)
  trade(m)
  yintai(m)
  fortune(m)
  southBlocks(m)
  fortuneBlocks(m)
  metro(m)
}
