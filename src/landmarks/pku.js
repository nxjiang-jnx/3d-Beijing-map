import {gardenKit} from './parks.js'

// PKU property office: 37 metres, thirteen eaves, reinforced concrete.
// https://fdcb.pku.edu.cn/yyww/wwxx/0322a24e16a748928a26e260ff721b76.htm
// https://fdcb.pku.edu.cn/yyww/wwxx/045978a02a80498bb9748de2b67c8425.htm
// OSM ways 240825562 and 226703926 in gardens7 (-8,-9), decimetres.
// The eave spacing and plinth profile are fitted to Boya_Pagoda_at_Peking_University.jpg.
const tower=[[-72744,-87295],[-72707,-87262],[-72663,-87263],[-72630,-87301],
  [-72631,-87342],[-72663,-87379],[-72715,-87376],[-72746,-87342]]
const gate=[[-78836,-88118],[-78880,-88117],[-78879,-88057],[-78877,-87941],
  [-78834,-87942],[-78782,-87943],[-78784,-88056],[-78784,-88118]]
export const pkuBounds=[tower,gate].map(r=>r.map(([x,z])=>[116.3908+x/855000,39.914-z/1110340]))
const roof='roof',body='building',wall='wall',step=Math.PI/4
const tile=0x545553,edge=0x898379,base=0x766e61,stucco=0xb4a895,shade=0x47403a
const paint=0x96392e,gilt=0xd7ae64,jade=0x34645e,stone=0xc9c2ad

function pagoda({at,lathe,box,strip,face}){
  const section=(col,profile)=>lathe(body,col,profile,8)
  section(base,[[0,6.37],[.38,6.37],[.6,6.05],[1.8,6.05],[2.1,6.38],
    [2.32,6.38],[2.64,5.89],[3.6,5.89],[3.8,5.51],[4.5,5.51],[4.96,5.98],[5.4,5.98]])
  for(const [y,r] of [[.43,6.37],[1.83,6.18],[2.2,6.44],[2.48,6.12],[3.64,5.97],
    [4.8,5.95],[5.16,6.1],[5.41,6.16],[5.62,5.99],[6.52,5.27],[11,5.24]])
    section(edge,[[y,r],[y+.1,r],[y+.17,r-.09]])
  section(base,[[5.43,5.92],[6.27,5.1],[6.6,5.1]])
  section(stucco,[[6.55,5.04],[11.1,5.04]])
  const round=draw=>{for(let i=0;i<8;i++)at(0,0,0,step*i,()=>draw(i))}
  round(i=>{
    for(let j=-2;j<=2;j++){
      box(body,shade,j*.78,3.88,5.17,.24,.72,.54)
      box(body,edge,j*.78,4.45,5.32,.54,.25,.39)
      at(j*.74,5.6,4.99,0,()=>lathe(body,edge,[[0,.29],[.3,.38],[.69,.04]],8))
    }
    box(wall,base,1.84,6.59,4.655,.19,4.47,.18)
    box(body,base,1.84,10.36,4.68,.52,.64,.34)
    const window=i%2===0
    box(wall,window?paint:edge,0,7.03,4.662,1.63,2.42,.055)
    for(let j=0;j<12;j++){
      const arc=k=>[.815*Math.cos(k*Math.PI/12),9.45+.7*Math.sin(k*Math.PI/12),4.696]
      face(wall,window?paint:edge,[0,9.45,4.696],arc(j),arc(j+1))
    }
    if(window)for(let x=-1;x<=1;x++)for(let y=0;y<5;y++)
      box(wall,0x776e66,x*.49,7.17+y*.49,4.71,.418,.4,.035)
  })
  // Concave sloped courses with high corner rafters. Each level diminishes
  // in both radius and spacing, independently of the eight-sided core.
  for(let n=0;n<13;n++){
    const y=12.17+1.99*n-.017*n*n,r=5.03-.133*n
    section(base,[[y-1.11,r],[y+.93,r-.06]])
    section(shade,[[y-.71,r],[y-.54,r+.35],[y-.28,r+.49],[y-.16,r+1.04]])
    round(()=>{
      for(let j=-2;j<=2;j++){
        box(body,base,j*r*.161,y-.88,r*.925,.17,.57,.57)
        box(body,edge,j*r*.161,y-.52,r*.97,.42,.11,.56)
      }
      const vertex=(u,t,dy=0)=>{
        const v=r+1.31-t*1.64
        return [u*v*Math.sin(step/2),y+.54*t**2+.29*(1-t)*u**4+dy,v*Math.cos(step/2)]
      }
      for(let j=0;j<14;j++){
        const u=j/7-1,v=(j+1)/7-1
        face(roof,edge,vertex(u,0),vertex(v,0),vertex(v,0,-.14),vertex(u,0,-.14))
        for(let a=0;a<3;a++)face(roof,tile,vertex(u,a/3),vertex(v,a/3),
          vertex(v,(a+1)/3),vertex(u,(a+1)/3))
        face(roof,edge,vertex(u,0,.04),vertex(u+.027,0,.04),vertex(u+.027,.34,.04),vertex(u,.34,.04))
      }
      const tip=vertex(1,0)
      at(...tip,0,()=>lathe(roof,edge,[[-.04,.12],[.18,.1],[.29,.022]],6))
    })
  }
  const cap=[[33.7,4.24],[34.02,3.35],[34.66,1.87],[35.48,.69],[35.87,.29]]
  lathe(roof,tile,cap,8)
  round(()=>{
    const rib=sign=>cap.map(([h,r])=>[r*Math.sin(step/2)+sign*.058,h+.073,r*Math.cos(step/2)])
    const a=rib(-1),b=rib(1)
    for(let i=1;i<a.length;i++)face(roof,edge,a[i-1],a[i],b[i],b[i-1])
  })
  lathe(roof,0x887657,[[35.84,.37],[36.03,.4],[36.16,.18],[36.38,.29],[36.58,.18],[37,.022]],12)
}

function westGate({at,lathe,box,face}){
  // Southwest photo shows three openings with separate timber-framed
  // screen bays. The old map's one-storey estimate omits the tiled roof.
  const red=0x8e3027,wood=0x5e3026
  for(const s of [-1,1]){
    box(wall,base,s*8.58,0,0,.43,4.41,7.85)
    box(wall,red,s*6.79,0,0,3.72,4.19,5.88)
    box(wall,base,s*6.79,0,0,3.82,1.18,6.1)
    box(wall,stone,s*6.79,1.17,0,3.9,.16,6.15)
    box(wall,red,s*1.73,0,0,.52,4.04,4.35)
    for(const d of [-1,1]){
      const z=d*3.03
      box(wall,wood,s*6.79,1.49,z,3.12,2.14,.12)
      for(let j=-8;j<=8;j++)box(wall,red,s*6.79+j*.173,1.52,z+d*.09,.036,2.05,.045)
      for(let j=0;j<=11;j++)box(wall,red,s*6.79,1.55+j*.18,z+d*.094,3,.035,.05)
    }
  }
  for(const x of [-3.41,0,3.41])for(const d of [-1,1]){
    const closed=x===-3.41
    const u=x+d*(closed?.7:1.29)
    at(u,0,closed?-.5:-1.23,closed?0:Math.PI/2,()=>{
      box(body,red,0,.09,0,1.39,3.51,.15)
      for(let i=-2;i<=2;i++)for(let j=0;j<7;j++)
        box(body,gilt,i*.258,.36+j*.46,.095,.061,.061,.063)
    })
  }
  for(const d of [-1,1]){
    const z=d*3.51
    for(const x of [-8.41,-5.08,-1.72,1.72,5.08,8.41]){
      at(x,0,z,0,()=>lathe(body,red,[[.18,.21],[4.14,.18]],12))
      box(body,stone,x,0,z,.55,.31,.55)
      for(let j=0;j<3;j++)box(body,j===1?gilt:jade,x,4.04+j*.15,z,.54+j*.32,.16,.54+j*.19)
    }
    box(body,jade,0,3.79,z,17.46,.36,.37)
    box(body,gilt,0,3.89,z,17.47,.031,.38)
    box(body,wood,0,4.49,z,17.52,.23,.56)
    for(let j=-26;j<=26;j++)box(body,jade,j*.325,4.54,z+d*.3,.13,.14,1.55)
    const pt=(t,u)=>[u*(9.32-.87*t),4.72+2.84*t**1.54+.34*u**6*(1-t),d*(4.9-4.9*t)]
    for(let i=-48;i<48;i++)for(let j=0;j<5;j++){
      const u=i/48,v=(i+1)/48,t=j/5,w=(j+1)/5
      face(roof,i%2?tile:0x65645e,pt(t,u),pt(t,v),pt(w,v),pt(w,u))
      const high=t=>{const a=pt(t,u);a[1]+=.066;return a}
      face(roof,edge,pt(t,u),high(t),high(w),pt(w,u))
    }
    face(wall,base,[8.56*d,4.4,-4.15],[8.56*d,4.4,4.15],[8.56*d,7.53,0])
  }
  box(roof,tile,0,7.52,0,17.32,.26,.35)
  box(body,gilt,0,4,4.26,3.09,.85,.23)
  box(body,0x294859,0,4.055,4.39,2.97,.74,.05)
  // Hand-drawn centreline strokes on the four-character plaque.
  const chars=['3139 0434 0836 6167789896 6482','4051 1292 2325 23737525 555938 3618 6788',
    '0494 5054361809 547799','1122 4052 8163 1305 139384 257556 1787 565938']
  chars.forEach((paths,i)=>{
    for(const line of paths.split(' '))for(let j=2;j<line.length;j+=2){
      const p=k=>[(i-1.5)*.68+(line[k]-4.5)*.063,4.69-line[k+1]*.061]
      const [a,b]=p(j-2),[c,d]=p(j),scale=.023/Math.hypot(a-c,b-d)
      const x=(b-d)*scale,y=(c-a)*scale
      face(body,gilt,[a-x,b-y,4.43],[a+x,b+y,4.43],[c+x,d+y,4.43],[c-x,d-y,4.43])
    }
  })
}

export function buildPKU(ctx){
  const k=gardenKit(ctx)
  k.at(-7268.74,0,-8731.99,-.032,()=>pagoda(k))
  k.finish('北京大学 · 博雅塔')
  k.at(-7883.2,0,-8802.97,Math.PI/2-.019,()=>westGate(k))
  k.finish('北京大学 · 西校门')
}
