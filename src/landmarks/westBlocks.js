import {ellipse,lift,rect,rounded} from './westMeshes.js'
import {pad} from './westTrade.js'

// The low buildings and several missing/false heights around the older
// towers affect the continuity of the podium. These replace the corresponding
// Overture blocks. Dimensions are metres in the common Guomao survey plane.
// https://www.skyscrapercenter.com/building/china-world-trade-center-i/3659
// https://www.skyscrapercenter.com/building/china-world-trade-center-ii/3660
// See CTBUH photos 4567, 17251, 86950 for the bronze glazing, hotel curve,
// asymmetric round corners and the two-tier stone base.
const copper=0x95786a, trim=0xc6b4a0, bronze=0x524d48, pale=0xded9cd
const metal=0x91a0a1, both=[-1,1]
export const southBounds=[
  rect(-72.9,-210,49,48),rect(106.8,-53.5,54,54),rect(101,-139,54,105),
  rect(93,-213,52,48),rect(0,-134,168,93),rect(-141,-57,48,113),
  rect(18,-24,172,45),rect(-80,-25,42,36),rect(-4,20,184,59),rect(12,-241,53,17)
]

// The city height raster can associate adjacent towers with covered metro
// stairways. These OSM ways are all tagged building=transportation. Width and
// depth are from their footprints, the entrance heights are estimates.
const entrances=[
  [128.4,-416,9.7,25.6],      // 1147437715 Guomao C
  [138.4,-228,7.1,16.8],      // 1147437713 E1
  [149.1,-152,7.2,18,-.56],   // 1147437717 E2
  [122.6,-272.6,9.2,22.9,Math.PI/2], // 1147437714 B
  [137.8,602.1,9.15,25.5,Math.PI/2], // 1147348909 Jintaixizhao A
  [168.1,524.3,9.46,25]       // 1147348911 D
]
export const entranceBounds=entrances.map(([x,n])=>rect(x,n,9,12))
export function metro(m){
  for(const [x,n,w,d,a=0] of entrances){
    const u=Math.cos(a),v=Math.sin(a),pt=(s,t,h)=>[x+u*s-v*t,n+v*s+u*t,h]
    for(const k of both){
      const L=k*(w/2-.42)
      m.face('glass',0x44757e,pt(L,-d/2,.42),pt(L,d/2,.42),pt(L,d/2,3.65),pt(L,-d/2,3.65),9,1)
      m.beam(pt(L,-d/2,.35),pt(L,d/2,.35),.68,.7,0x999c9a)
      m.beam(pt(L,-d/2,3.7),pt(L,d/2,3.7),.9,.57,0x6c777b)
      for(let j=0;j<=9;j++){
        const t=d*(j/9-.5)
        m.beam(pt(L,t,.51),pt(L,t,3.6),.17,.17,metal)
      }
      m.beam(pt(-w/2,k*d/2,3.52),pt(w/2,k*d/2,3.52),.33,.57,0x285273)
    }
    for(let i=0;i<8;i++){
      const p=(f,t)=>pt((f/8-.5)*w,t*d/2,3.88+.73*Math.sin(f*Math.PI/8))
      m.face('skylight',0x819ba3,p(i,-1),p(i+1,-1),p(i+1,1),p(i,1),1,0,9)
      m.beam(p(i,-1),p(i,1),.16,.14,pale,'frame')
    }
    m.face('paving',0x50585e,pt(-w/2,-d/2,.12),pt(w/2,-d/2,.12),pt(w/2,d/2,.12),pt(-w/2,d/2,.12))
  }
  m.finish('地铁国贸站与金台夕照站')
}

export function southBlocks(m){
  const podium=(p,z=15)=>{
    m.storeys(p,0,z,3,0x413c3a,copper,.48,2.24)
    m.block(p,z-.2,z+.48,0xb99780,'stone',0xbfb5a8,'roof')
  }
  for(const [x,n,w,d] of [[-72.85,-210,46.7,45.2],[106.85,-53.4,48,49.5]]){
    // OSM 233523270 and 33459526. Only the NW and SE corners are curved.
    const plan=rounded(x,n,w,d,[0,16.1,0,16.1],10)
    podium(rounded(x,n,w+3.2,d+4,[0,16.3,0,16.3],10))
    m.storeys(plan,15.4,148,35,bronze,0x514e4b,.18,1.4)
    m.fins(lift(plan,15.4),lift(plan,148),2.84,.072,.11,0x746760,0x453e39,5)
    m.block(plan,148,153,trim,'frame',0xa89685,'roof')
    m.block(rounded(x,n,w-10,d-11,[0,9.8,0,9.8]),153,154.5,0x907e71,'frame')
    for(let j=-3;j<=3;j++){
      for(const s of both){
        const u=x+j*3.45-s*2.3,v=n+s*d*.31
        m.box(u,v,154.5,2.65,2.24,.5,metal,'frame')
        m.cap(lift(ellipse(u,v,.84,.84,12),155.02),0x485359,'roof')
      }
    }
    if(x>0)pad(m,x,n,154.95,10.6)
    if(x<0)m.finish('中国国际贸易中心一期',155,[3659,'china-world-trade-center-i',38])
    else m.finish('中国国际贸易中心二期',155,[3660,'china-world-trade-center-ii',38])
  }
  const east=rect(99.8,-135.1,42,114)
  podium(east)
  m.block(rect(99.8,-135.1,37,83),15,22.1,0xbdada2,'stone',0xb5a697,'roof')
  const oblong=rounded(99.8,-135.1,12.2,68,6,6)
  m.block(oblong,22.1,23.9,0x879299,'frame',0x698a98,'skylight')
  for(let j=-9;j<=9;j++)m.box(99.8,-135.1+j*2.98,23.89,12.5,.12,.22,pale,'frame')
  podium(rect(93,-213,45.4,43))
  m.storeys(rect(93,-213,41,39),15.45,19.85,1,0x5b6972,trim,.15)
  m.box(93,-213,19.85,42,40,.73,pale,'roof')

  // China World Hotel. The middle of the south elevation recedes to leave
  // room for the porte-cochere. The north elevation is offset by 23 metres.
  podium([[-82,-163],[75,-164],[75,-99],[-81,-98]])
  const arc=(t,r)=>[2+136*Math.sin(t*.456),-264+r*Math.cos(t*.456)]
  const plan=[]
  for(let k=0;k<=24;k++)plan.push(arc(k/12-1,131.5))
  for(let k=24;k>=0;k--)plan.push(arc(k/12-1,155.2))
  m.storeys(plan,15.3,68.4,15,0x51483f,0x564e48,.16,1.64)
  m.block(plan,68.4,72.6,0xcbbaa9,'frame',0xb6a593,'roof')
  m.box(0,-120,72.6,30,14.4,3,0xb4a79a,'roof')
  for(let k=0;k<10;k++)m.box(-12.7+k*2.8,-119,75.6,2.33,9.6,.51,metal,'frame')
  m.box(8,-168,5.5,31,22,1.17,trim,'alloy')
  for(const offset of [-8.6,0,8.6])m.box(8+offset,-169,6.68,6.5,6.5,.26,0x607a80,'skylight')
  for(const s of both)m.box(8+13*s,-174,0,.8,.8,6.5,trim)
  for(const s of both){
    m.storeys(rect(6+43*s,-168,49,9),0,6.6,1,0x475b54,trim)
    m.box(6+43*s,-168,6.65,50,10,.6,0x99a694,'roof')
    m.box(3+38*s,-156,15.49,55,11,.53,0xa79f8f,'frame')
    for(let j=-4;j<=4;j++)m.box(3+38*s+j*5.5,-156,16.03,2.89,4.3,.46,0x77796f,'frame')
  }
  const plaza=ellipse(9,-205,20.6,20.6,56)
  m.box(8,-205,.06,95,56,.08,0xb79b87,'paving')
  m.block(plaza,.14,.31,0xa29684,'paving',0x55784a,'lawn')
  for(let i=0;i<12;i++){
    const t=i*Math.PI/6
    m.beam([9,-205,.32],[9+20.6*Math.cos(t),-205+20.6*Math.sin(t),.32],.25,.05,0xae977b,'paving')
  }
  m.block(ellipse(9,-205,6,6),.31,.78,0xb8a797,'stone',0x55848b,'pool')
  m.block(ellipse(9,-205,1.6,1.6),.78,1.58,0x7c9b9c,'pool')
  // Sunken mall skylight at Jianguomen Outer Street.
  for(let i=0;i<18;i++){
    const pt=(u,t)=>[8+u,-241+7.4*Math.cos(t*Math.PI/18),.25+4.2*Math.sin(t*Math.PI/18)]
    m.face('skylight',0x65828f,pt(-23,i),pt(23,i),pt(23,i+1),pt(-23,i+1),24,i)
    m.beam(pt(-23,i),pt(23,i),.12,.13,metal,'frame')
  }

  // The two cut-corner apartment towers linked by low arcades. The mapped
  // building:levels is 20 on both OSM ways 33459557 and 233523277.
  for(const [x,n] of [[-140.1,-24.2],[-142,-91.8]]){
    const plan=rounded(x,n,38.7,37.8,13.7,1)
    m.storeys(plan,0,65.8,20,0x6a777a,0xcac1b3,.32,1.8)
    const slabs=rounded(x,n,39.5,38.6,13.7,1)
    for(let k=1;k<=20;k++)m.shell(lift(slabs,k*3.29-.28),lift(slabs,k*3.29),pale)
    m.block(plan,65.8,66.7,pale,'roof')
    m.block(ellipse(x,n,10,10,4),66.7,69.5,trim,'roof')
  }
  for(const [x,n,w,d] of [[-140.6,-58,9,33],[-77,-25,91,9],[-73,-70,100,8],[38,-42,40,9]]){
    m.storeys(rect(x,n,w,d),0,5.8,1,0x5a777b,trim)
    m.box(x,n,5.8,w+.76,d+.76,.54,pale,'roof')
  }
  const gardens=[[-67,-10,69,15],[-62,-43,71,20],[44,-23,39,15],[43,-57,33,13]]
  for(const [x,n,w,d] of gardens){
    m.box(x,n,.08,w,d,.14,0x607d50,'lawn')
    m.trees(Array.from({length:Math.floor(w/8)},(_,k)=>[x-w/2+4+8*k,n+2*Math.sin(k),8+k%3,3,.2]))
  }
  // The central green court has an independent circular fountain.
  m.block(ellipse(-6,-31,15.7,15.7),.05,.32,0xb8ad9d,'paving')
  m.block(ellipse(-6,-31,8.3,8.3),.32,.7,0x7a9094,'stone',0x557984,'pool')
  // OSM 481646089 reports 128 m on one wing. Its June 2025 roof has the
  // same parallax (~5 m) and shadow as its opposite five-storey wing, so
  // both are modelled as low wings. The stepped plans retain the OSM setbacks.
  const wings=[
    [[-89,21],[-90,1],[-39,1.6],[-39,11],[-7.5,11.5],[-6.7,30],[-60.6,30.4],[-60.6,21.9]],
    [[6.2,30],[6.7,9.7],[26.7,9.7],[26.4,-1.1],[79.9,-.8],[80.5,19.3],[57.8,20.4],[58.3,29.6]]
  ]
  for(const [i,plan] of wings.entries()){
    const x=i?43:-48.8,n=15.6
    m.storeys(plan,0,21.5,5,0x516572,0xb6a99b,.27,1.86)
    m.block(plan,21.5,22.6,trim,'stone',0xa4a7a1,'roof')
    m.box(x,n,22.6,50,6,3.12,0x9ca7a6,'frame')
    for(let j=-5;j<=5;j++)m.box(x+j*4.16,n,25.72,3,5.7,.44,0x737d7e,'roof')
    m.box(x,33.5,0,43,4,.22,0xb7b5a5,'paving')
    for(const s of both)m.box(x+19*s,35,0,4.3,8.2,4.2,trim)
  }
  m.finish('国贸一期、二期 · 中国大饭店与商城南区')
}

// Fortune Plaza massing around the financial centre. The OSM polygon of the
// hotel includes the low east pavilion, as does the plaza apartment podium.
// The separate upper wings follow the displaced rooftop outlines. Heights:
// https://www.skyscrapercenter.com/building/fortune-heights/1733
// https://www.skyscrapercenter.com/building/fortune-plaza-office-building-ii/3643
// https://www.skyscrapercenter.com/building/fortune-plaza-apartments-i/15034
// https://www.skyscrapercenter.com/building/grand-millennium-beijing/18979
export const fortuneBounds=[
  rect(-17,682,179,151),rect(13,520,257,61),rect(112,650,45,40)
]
export function fortuneBlocks(m){
  const shopping=[[-99,610],[-35,633],[47,626],[61,674],[52,679],[52,698],
    [62,700],[69,751],[-102,752],[-99,689]]
  m.storeys(shopping,0,17,4,0x4b6979,0x75878d,.2,1.8)
  m.block(shopping,17,18.2,0xbec1b8,'stone',0xb5b5ae,'roof')
  m.box(13,663,18.2,53,27,.42,0x637c48,'lawn')
  m.box(6,724,18.2,39,27,.33,0x647e51,'lawn')
  m.box(9,699,18.25,52,9.6,1.67,0x809398,'skylight')
  for(let i=0;i<=14;i++)m.box(-17+i*3.72,699,19.9,.16,9.8,.14,pale,'frame')
  // Mapped apartment wings (OSM 338084354) end in rounded glazed bays.
  const apt=[[-94.8,690.2],[-92.3,689.7],[-84.4,689.5],[-81.6,689.8],
    [-76.9,706.7],[-67.8,705.4],[-71,695.1],[-69.8,692.5],[-61.3,690.4],
    [-59.3,691],[-53.2,698.7],[-43.3,696.1],[-42.2,709.9],[-52.1,713.9],
    [-51.8,720.4],[-44.5,741.5],[-57.1,742.6],[-64.6,722],[-71.6,723.3],
    [-71.8,737.4],[-84.7,739.3],[-87.7,714.7]]
  function office(plan,b,h,f,col,trim,spacing,ratio=.18){
    m.storeys(plan,b,h-2,f,col,trim,ratio,1.58)
    m.fins(lift(plan,b),lift(plan,h-2),spacing,.21,.29,trim,0x556367,4)
    m.block(plan,h-2,h,trim,'frame',0xa4a7a0,'roof')
  }
  office(apt,18,191,50,0x738c98,0xc3b6aa,1.65,.26)
  const end=rounded(-78.6,708,11.3,32.6,5.2,4)
  office(end,18,199,51,0x526f81,0x9ea6a3,1.74)
  m.box(-65,714,191,16.6,16.8,4.66,0x728a92,'frame')
  for(const z of [75,141]){
    const p=lift(apt,z)
    p.forEach((a,i)=>m.beam(a,p[(i+1)%p.length],.55,.43,trim))
  }

  const hotel=[[-69.9,608.5],[-58.1,607.2],[-52.1,635.1],[-47.5,635.1],[-39.7,605.4],
    [-25.7,609.1],[-30.7,634.8],[-36.3,645.3],[-25.1,672.6],[-40.6,676.7],
    [-48.7,653.9],[-54.3,662.7],[-64.9,662.1],[-59.6,644.1]]
  office(hotel,0,104,27,0x576e79,0xa19c94,2.1,.31)
  m.storeys(rect(9,639,77,19.6),0,22,5,0x60707a,0x928b85)
  m.box(9,639,22,77,19.6,.6,0xa39a90,'roof')
  m.box(95,646,.1,85,64,.2,0xb7a797,'paving')
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    const x=70+24*i,n=633+28*j
    m.box(x,n,.3,19,24,.21,0x708055,'lawn')
    m.trees(both.flatMap(s=>both.map(t=>[x+s*5.2,n+t*6.1,8.2+(i+t)%3,3.15,.5])))
  }
  for(const x of [11,35])m.trees(both.map(v=>[x,663+6*v,4,1.62,18.65]))
  // Fortune Plaza phase one. The eastern tower has a suspended north wing
  // and a taller eastern wing. CTBUH images 5311, 13941 and 48505.
  const phase=[[-109,489.5],[-3,501.6],[50,495.7],[139,495.7],[133.6,522.6],
    [135.9,543.9],[115.2,546],[85.1,543.4],[67.3,544.4],[74.7,527.3],[47,525],
    [-8.2,533],[-42.8,545.3],[-96.1,541.5],[-102.1,528],[-102,517],[-108.8,517]]
  office(phase,0,16.2,4,0x486272,metal,3)
  const east=[[92,502],[117,499],[138,496.8],[132.3,523.3],[134.7,542.6],
    [119,545],[109,527],[103,522],[96,522]]
  const north=[[71,541.3],[76,520],[97,515],[118,515],[116,543.5],[96,541.6]]
  office(east,16,166,42,0x587586,0x849399,2.15,.14)
  office(north,42,152,30,0x6f8795,0x829098,2.08)
  m.cap(lift(north,42),0x52656e)
  for(const [x,n] of north)m.box(x,n,16,1.8,1.8,26.3,0x798286)
  m.box(107,527,152,9,18,6,0x889493,'roof')
  const west=[[-102,494],[-74,497],[-67,516],[-46,516],[-42,532],[-70,543],
    [-91,539],[-87,518],[-102,515]]
  office(west,16.2,123.1,36,0x7d8d91,0xb8ada4,1.76,.3)
  m.box(-78,521,123.11,12,18,0,0x889090,'roof')
  m.finish('财富中心 · 写字楼、公寓与千禧大酒店')
}
