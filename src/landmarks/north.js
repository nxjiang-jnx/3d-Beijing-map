import {buildOlympic,olympicBounds} from './olympic.js'
import { gardenKit } from './parks.js'
import { buildNanhu, nanhuShore } from './nanhu.js'

// WGS84 way centres © OpenStreetMap contributors (ODbL):
// 43977851, 511188087, 187196435. https://zh.wikipedia.org/wiki/颐和园
// Garden terrain and secondary heights are approximations.
const { cos,sin,PI,hypot }=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const ll=([x,z])=>[116+x/1e6,39+z/1e6]
export const northBounds=[
  ...olympicBounds,
  [[264528,996575],[266388,996598],[267251,996263],[268355,996166],
    [269794,996777],[271577,997135],[271624,999531],[268248,999698],
    [266628,999644],[264528,999225]],
  [[272530,989022],[272693,988942],[272789,989112],[272537,989160]],
  nanhuShore,
  // Suppress the road tile's second deck within the stone bridge.
  [[270709,989757],[272230,989282],[272198,989215],[270676,989685]],
].map(poly=>poly.map(ll))

export function buildNorth(ctx) {
  buildOlympic(ctx)
  const kit=gardenKit(ctx)
  summerPalace(kit)
  buildNanhu(kit,ctx.group)
}

function summerPalace(kit) {
  const {xy,at,site,box,face,link,hall,pavilion,post,roof,stairs,wall,
    rail,lathe,tree,finish,random}=kit
  const gold=0xe4ac40, green=0x3a775e, red=0x973528, stone=0xc7bdac,grey=0x5d6562
  const [cx,cz]=xy(267982,997827)
  const gallery=[
    [264357,996463],[265022,996529],[265740,996600],[266383,996658],
    [266506,996671],[266758,996632],[267127,996459],[267336,996370],
    [267524,996351],[267822,996324],[267819,996395],[268135,996418],
    [268394,996443],[268408,996370],[268670,996454],[269004,996658],
    [269700,996980],[269899,997004],[270505,997070],[271259,997133],
    [271690,997177],[271967,997206],[271979,997099],[272199,997126],
  ].map(p=>xy(...p))
  // The lake side of the mountain follows the Long Corridor (43978818).
  // Cut stepped benches into the southern slope under the palace axis.
  function terrain(x,z) {
    const u=x-cx,v=z-cz
    let j=1
    while(j<gallery.length-1&&gallery[j][0]<x)j++
    const [ax,az]=gallery[j-1], [bx,bz]=gallery[j]
    const shore=mix(az,bz,clamp((x-ax)/(bx-ax)))-cz-3.3
    const ridge=-42+8*sin(u*.033)
    const fall=smooth((310-Math.abs(u))/276)
    const south=v>ridge
    const t=south?smooth((shore-v)/(shore-ridge)):smooth((v+182)/(ridge+182))
    const raw=t*fall*(57.8+2.8*sin(u*.048)*sin(v*.037)+1.7*cos(u*.088))
    const dx=Math.abs(u-.087*v)
    const bench=v>88?4.1*clamp((shore-v)/(shore-88))
      :v>54?4.1+8.2*clamp((61-v)/11)
      :v>4?12.3+6*clamp((36-v)/16)
      :v>-19?18.3+21.7*clamp((4-v)/16):40+16*clamp((-19-v)/19)
    return v<shore?mix(raw,bench,(1-smooth((dx-24)/31))*smooth((v+80)/37)):0
  }
  const wings=[
    // lon, lat, width, depth, height, quarter turn
    [267738,996984,19,12,9,1],[268396,997043,19,12,9,1],
    [267782,996673,19,12,9,1],[268434,996736,19,12,9,1],
    [267794,997197,14.2,9,8.1,0],[268300,997237,14.2,9,8.1,0],
    [267334,997048,20,8,7,0],[267630,996688,39.5,7.6,7,1],
    [268580,996770,39.5,7.6,7,1],[268528,997960,19.4,10,9,0],
    [269398,997804,8.5,8,7,0],[269592,997857,14.4,8,8,0],
    [269960,997818,12.5,8,7,0],[269972,997672,11.4,8.7,8,0],
    [267180,996692,17,7.8,7,1],[267524,996714,17,7.8,7,1],
    [267064,996746,27.3,8,7,1],[269054,996940,25,8,7,1],
    [268780,996977,18.6,9,7,0],[268740,997184,16,6.8,7,0],
    [267765,997374,11.2,7.4,7,0],[268288,997422,11.2,7.4,7,0],
    [267552,997428,12,9.4,8,0],[268439,997514,12,9.4,8,0],
    [266362,997244,20.3,13,8,0],[269666,997262,14.5,7,8,1],
    [268514,998534,11,10,8,0],[268284,998663,10,7.8,8,1],
    [268670,998722,11,8,8,1],[267871,998798,11,7.5,7,0],
    [269028,998938,11,8,7,0],[268048,999358,18,8,9,1],
    [268464,999403,18,8,9,1],[270396,997496,17,10,9,0],
    [270673,997784,15,10,7,0],[271184,997547,14.7,6,7,1],
    [264750,996786,19,14,8,0],[264970,996804,20.2,14,9,0],
    [265190,996823,19,14,8,0],[264954,997120,27,14,9,0],
    [265697,996864,12,10,7,0],[264735,996943,13,11,7,1],
    [265198,996986,13,11,7,1],[265440,997111,15,10,7,0],
    [264668,997472,12,9,7,0],[265140,997524,11,8,7,0],
    [264876,997677,13,10,7,0],[265124,997916,14,9,7,0],
    [264677,997104,11,9,7,0],[265468,996922,11,8,7,0],
    [265216,997150,10,9,7,0],[268522,997183,11,7,7,0],
    [269760,997840,7,7,6,0],[270561,997420,9,7,7,1],
    [270220,998769,7,6,6,0],
  ]
  const kiosks=[
    [267208,997712,9,7.55],[267510,997834,8,8],[268669,997890,9,9],
    [268282,997904,7,7],[270328,998368,9,8],[264920,997398,13,12],
  ]
  const clearings=[...wings,...kiosks,[268336,999002,32,25]].map(([a,b,w,d])=>{
    const [x,z]=xy(a,b)
    return [x,z,Math.max(w,d)*.56+3]
  })
  for(let x=cx-310;x<cx+310;x+=6)for(let z=cz-184;z<cz+164;z+=6) {
    const p=(x,z)=>[x,-.24+terrain(x,z),z]
    const q=[p(x,z),p(x,z+6),p(x+6,z+6),p(x+6,z)]
    if(!q.some(p=>p[1]>.12))continue
    face('ground',random()>.5?0x4f653e:0x546941,...q)
    if(random()>.68)continue
    const u=x+random()*6,v=z+random()*6,h=terrain(u,v)
    if(h<.17||Math.abs(u-cx-.087*(v-cz))<29&&v>cz-83)continue
    if(clearings.some(([a,b,r])=>hypot(a-u,b-v)<r))continue
    tree(u,h,v,7+random()*7)
  }
  finish('颐和园 · 万寿山')

  // A 42 m terrace and an octagonal 41 m timber tower with four roofs.
  // The two lower storeys have external galleries. Green edge tiles
  // follow the eaves of each of the yellow glazed roofs.
  site(267982,997827,42,()=>{
    box('building',0x8e8270,0,-30,0,41,30,39.8)
    for(let i=0;i<4;i++)box('building',0xa69c8e,0,-.85-6*i,20,41,.37,.37)
    box('building',stone,0,0,0,42,.34,40.9)
    for(const s of [-1,1]){
      rail(20.4*s,-19.8,20.4*s,20,.34)
      rail(20.4*s,20,14*s,20,.34)
      at(s*16.9,0,0,PI/2,()=>hall(25,5.6,6,7,1,grey))
    }
    rail(-20.4,-19.8,20.4,-19.8,.34)
    const rings=[[.34,10.7,23.7],[10.7,20.6,22],[20.6,29.2,20.7],[29.2,33,19.8]]
    rings.forEach(([base,y,w],i)=>{
      const r=w*.37, end=i===3
      lathe('building',red,[[base,r*.8],[y,r*.8]],8)
      lathe('building',0x1f5754,[[y-1.39,r],[y-.31,r+.58],[y,r+.83]],8)
      if(!end)lathe('building',0x594435,[[base,r+.46],[base+.31,r+.46]],8)
      for(let k=0;k<8;k++)at(0,0,0,k*PI/4,()=>{
        const distance=r*cos(PI/8), step=r*sin(PI/8)
        for(const j of [-1,0])post(j*step,base,distance,y-base,.23)
        if(!end) {
          rail(-step,distance,step,distance,base+.31)
          box('building',0x40332f,0,base+1.4,distance*.81,step*1.4,3.84,.14)
          for(let j=-1;j<=1;j++)box('building',red,j*step*.41,base+1.4,distance*.835,.16,3.84,.21)
        }
      })
      roof(y,w,w,end?6.2:i===2?2.34:3.68,gold,green,8,end?.1:r*1.46)
    })
    lathe('roof',gold,[[39.2,.76],[39.63,.41],[40.31,.64],[41,.049]],12)
  },-.105)
  const mount=(a,b,w,d,draw,turn=0,level)=>{
    const [x,z]=xy(a,b), base=level??terrain(x,z)+.25
    site(a,b,base,()=>{
      box('ground',0x968b78,0,-7,0,w,7,d)
      draw()
    },-.094+turn*PI/2)
  }
  mount(267978,998236,35,19,()=>{
    box('building',0xbf803c,0,0,0,28,9.1,13.5)
    for(const side of [-1,1])for(let j=-5;j<=5;j++)
      box('building',j%3?0xe0a446:0x4d5e4b,j*2.3,.7,side*6.81,1.65,6.83,.24)
    roof(9.14,32,16,4.72,gold,green,4,23.5)
  })
  mount(268336,999002,35,31,()=>hall(25,21,19,5,2,gold))
  for(const [i,[a,b,w,d,h,turn]] of wings.entries())
    mount(a,b,w,d,()=>hall(w,d,h,w>17?5:3,1,i<10?gold:grey),turn)
  for(const [a,b,w,h] of kiosks)mount(a,b,w,w,()=>pavilion(w,h,8,2,a===267208?0x47675f:green,gold,false))
  finish('颐和园 · 佛香阁 · 智慧海')

  mount(268046,997185,39,28,()=>{
    box('building',stone,0,0,0,31,1.67,22)
    stairs(0,15.1,0,10,4.5,1.67,9)
    at(0,1.67,0,0,()=>hall(29,20,15.8,7,2,gold))
  },0,4.3)
  mount(268046,997470,25,14,()=>hall(22.5,12.1,11,5,1,gold),0,12.81)
  mount(268084,996871,16,9,()=>hall(12,7,7,3,1,gold,true))
  mount(268123,996522,25,16,()=>hall(22.4,14.8,11.4,5,1,gold,true))
  site(268099,996702,2.3,()=>{
    box('ground',stone,0,-2.21,0,39,2.21,27)
    box('water',0x487979,0,0,0,27,.13,13.8)
    box('bridge',stone,0,.13,0,5,.57,16.5)
    for(const s of [-1,1])rail(s*2.4,-8.1,s*2.4,8.1,.7)
  },-.08)
  site(268155,996268,.27,()=>{
    for(const side of [-1,1]) {
      post(side*3,0,0,8,.28)
      post(side*7.8,0,0,6.88,.27)
      at(side*5.51,0,0,0,()=>roof(6.7,5.81,2.7,1.44,gold,green,4,3.2))
    }
    box('building',green,0,5.61,0,16.8,.96,.55)
    roof(8,8,3.2,1.72,gold,green,4,4)
  })
  // A paired stair runs over the retaining wall from Dehui Hall.
  site(267982,997827,0,()=>{
    for(const s of [-1,1]) {
      stairs(s*18.3,37,13,3.4,17,15,65)
      at(s*10.5,28,22.6,-s*PI/2,()=>stairs(0,8,0,3.5,16,14.34,63))
      for(const x of [s*16.51,s*20.1])face('wall',stone,
        [x,13,37],[x,14,37],[x,29,20],[x,13,20])
    }
    stairs(0,61,4.32,7.2,13.3,8.5,38)
  },-.105)
  finish('颐和园 · 排云殿 · 云辉玉宇')

  for(let i=1;i<gallery.length;i++) link(gallery[i-1],gallery[i],len=>{
    const bays=Math.max(1,Math.round(len/2.66))
    box('ground',stone,0,-.11,0,len+.42,.72,3.62)
    for(const side of [-1,1]){
      for(let j=0;j<bays;j++)box('building',red,len*(j/bays-.5),.6,side*1.43,.23,3.17,.23)
      box('building',green,0,3.56,side*1.43,len+.21,.43,.36)
    }
    roof(3.99,len+.92,4.65,1.43,grey,grey,4,len+.28)
  })
  for(const i of [1,3,16,19]){
    const [x,z]=gallery[i]
    at(x,.41,z,-.1,()=>pavilion(9.71,9.67,8,2,green,gold,false))
  }
  finish('颐和园 · 长廊')

  // OSM 187196435 covers the open water between the abutments.
  // Pier mouldings, radial arch rings and the openings below the handrails
  // follow Commons Seventeen_Arch_Bridge_(20201221160537).jpg and
  // 2017-05-20_A_closer_view_of_the_17-arch_bridge.jpg.
  link(xy(270739,989717),xy(272194,989261),()=>{
    const top=x=>8.65-5.71*(x/72)**2
    const sides=[-1,1], pale=0xe0dccf
    const point=(x,z,dy=0)=>[x,top(x)+dy,z]
    function band(a,b,z,y,h,tone){
      face('bridge',tone,point(a,z,y),point(b,z,y),point(b,z,y+h),point(a,z,y+h))
    }
    function stonework(a,b,ha,hb,tone){
      face('bridge',0x777264,[a,ha,-4],[b,hb,-4],[b,hb,4],[a,ha,4])
      for(const s of sides)face('bridge',tone,[a,ha,s*4],point(a,s*4),point(b,s*4),[b,hb,s*4])
    }
    // The arches spring from upright piers. Each archivolt keeps the
    // same thickness through the crown and down to its springing line.
    const widths=Array.from({length:17},(_,i)=>1-.035*Math.abs(i-8))
    // Set the outer piers inside the water line so that the bank does
    // not fill the first and last openings at the skewed approaches.
    const scale=130/widths.reduce((a,b)=>a+b)
    let start=-65
    for(const f of widths){
      const span=f*scale, mid=start+span/2, r=(span-1.7)/2
      const spring=top(mid)-1.73-r
      for(const s of sides){
        const a=mid+s*span/2, b=mid+s*r
        stonework(a,b,-.46,-.46,0xb5ac99)
        for(const z of [-4.04,4.04])
          box('bridge',stone,b+s*.2,0,z,.41,spring,.1)
      }
      const arc=(a,dr=0)=>[mid+(r+dr)*cos(a),spring+(r+dr)*sin(a)]
      for(let j=0;j<16;j++){
        const t=j*PI/16, u=(j+1)*PI/16
        const [a,ha]=arc(t),[b,hb]=arc(u),[c,hc]=arc(u,.43),[d,hd]=arc(t,.43)
        stonework(a,b,ha,hb,0xbab29f)
        for(const z of [-4.055,4.055])face('bridge',j%2?stone:0xccc5b5,
          [a,ha,z],[b,hb,z],[c,hc,z],[d,hd,z])
      }
      start+=span
      if(start<64)box('bridge',0x938c80,start,-.21,0,2.08,.64,8.45)
    }
    for(const s of sides){
      stonework(65*s,75*s,-.52,-.52,stone)
      face('bridge',stone,[75*s,-.42,-4],point(75*s,-4),point(75*s,4),[75*s,-.42,4])
      // Short ramps tie the raised deck into the two different bank levels.
      const end=s<0?1.05:.12
      const far=81*s
      face('bridge',stone,point(75*s,-4),point(75*s,4),[far,end,4],[far,end,-4])
      for(const z of [-4,4])face('bridge',stone,point(75*s,z),[far,end,z],[far,-.2,z],[75*s,-.2,z])
      for(const z of [-3.91,3.91]){
        face('bridge',pale,point(75*s,z,.04),point(75*s,z,.83),[far,end+.83,z],[far,end+.04,z])
        for(let i=1;i<4;i++)box('bridge',pale,(75+2*i)*s,mix(top(75),end,i/3),z,.33,1.15,.33)
      }
    }
    for(let i=0;i<=90;i++){
      const a=i*150/90-75,b=a+150/90
      if(i<90)face('bridge',i%3?0xc7bca9:0xc3b9a6,point(a,-4),point(a,4),point(b,4),point(b,-4))
      for(const s of sides){
        const z=s*3.91
        if(i<90){
          band(a,b,s*4.04,-.32,.33,pale)
          band(a,b,z,.01,.46,pale)
          band(a,b,z,.72,.16,pale)
          face('bridge',pale,point(a,z-.12,.88),point(a,z+.12,.88),point(b,z+.12,.88),point(b,z-.12,.88))
        }
        at(a,top(a),z,0,()=>{
          const w=i===0||i===90?.51:.31
          box('bridge',pale,0,-.08,0,w,1.12,w)
          box('bridge',stone,0,.99,0,w+.09,.1,w+.09)
          lathe('bridge',pale,[[1.09,w*.48],[1.09+w*.5,w*.34],[1.09+w*.81,w*.51],[1.09+w*1.19,w*.24]],5,false)
        })
      }
    }
  })
  site(272658,989054,.32,()=>pavilion(18.4,15.5,8,2,grey,grey,false))
  finish('颐和园 · 十七孔桥 · 廓如亭')
}
