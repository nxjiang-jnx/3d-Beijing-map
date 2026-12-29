import {turns,tau,rotate,disc,rounded,lift,helipad} from './eastEnvelope.js'

// https://www.kpf.com/project/citic-tower-china-zun
// KPF's measured base/waist/crown are 78/54/69 m. The heights of the
// seven service grilles and the lobes of the entrance skirt are estimates
// from the architects' elevation photos and Commons 99663169, 100035414.
export function citic(building){
  const m=building('中国尊 · 中信大厦',528,11.4,166.7,.005,[11116,'citic-tower',109],8)
  const rib=0xd4dce0, side=0x8296a2, lip=0xdfe4e3
  const waist=308, last=523.3
  // One quadrant runs from the diagonal through the centre of the south face
  // to the other diagonal. The ribs continue from the skirt to the crown.
  const edge=(u,z,off=0)=>{
    const t=z>waist?(z-waist)/(last-waist):(waist-z)/waist
    const a=27+(z>waist?7.5:12)*t*t
    const r=8.5+(z>waist?8.2:6.6)*t*t
    const stretch=Math.abs(u)
    const theta=Math.max(0,stretch-6)*Math.PI/16
    const across=(a-r)*Math.min(1,stretch/6)+Math.sin(theta)*(r+off)
    const north=-a+r-(r+off)*Math.cos(theta)
    return [Math.sign(u)*across,north,z]
  }
  const skirt=(u,t,off=0)=>{
    const crest=Math.cos(u*Math.PI/20)**2
    const z0=5.4+13.6*crest
    const z=z0+(46-z0)*t
    return edge(u,z,off+(7.9+1.6*crest)*(1-t)**3)
  }
  function crown(u,t,off=0){
    const relief=Math.sin(u*Math.PI/20)**2
    return edge(u,493+t*(last-493+4.7*relief),off-.33*t*relief)
  }
  const decks=[[46,0]]
  let floors=0
  for(const [z,count] of [[88,9],[143.5,11],[205,12],[269,13],[340,14],[404,13],[478,15]]){
    const start=decks.at(-1)[0]
    // Short chords preserve the changing curvature at the flared ends.
    for(let i=1;i<count;i+=3)decks.push([start+(z-start)*i/count,floors+i])
    floors+=count
    decks.push([z,floors],[z+7.6,floors+1,true])
    floors++
  }
  decks.push([493,floors+2])
  for(const k of turns){
    const shift=fn=>(u,offset=0)=>rotate(fn(u,offset),k)
    const start=shift((u,d)=>skirt(u,0,d))
    const under=shift((u,d)=>{
      const p=skirt(u,0,d)
      p[2]-=1.35
      return p
    })
    // The soffit returns to a recessed, nearly vertical lobby enclosure.
    const inside=shift((u,d)=>{
      const p=edge(u,0,d-4.8)
      p[2]=22.6
      return p
    })
    function course(a,b,v,V,zone){
      for(let j=-10;j<10;j++){
        const grille=zone==='plant'&&j>=-6&&j<6
        const col=grille?0x293b49:zone==='top'?0x405461:zone==='skirt'?0x526f8e:0x86a1b8
        m.glass([a(j),a(j+1),b(j+1),b(j)],col,2*j,v,2*j+2,V)
        const width=zone==='skirt'?.096:zone==='top'?.083:.068
        const depth=zone==='top'?.98:zone==='skirt'?.59:.38
        const section=fn=>[fn(j-width,-.03),fn(j-width,depth),fn(j+width,depth),fn(j+width,-.03)]
        const p=section(a),q=section(b)
        for(let s=0;s<3;s++)m.face('metal',s===1?rib:side,[p[s],p[s+1],q[s+1],q[s]])
        if(grille){
          for(let r=1;r<6;r++){
            const u=j+r/6
            m.face('metal',0x60747e,[a(u-.014,.09),a(u+.014,.09),b(u+.014,.09),b(u-.014,.09)])
          }
        }
      }
    }
    let prev=start
    for(let i=1;i<=12;i++){
      const next=shift((u,d)=>skirt(u,i/12,d))
      course(prev,next,7*(i-1)/12,7*i/12,'skirt')
      prev=next
    }
    for(let i=1;i<decks.length;i++){
      const [z,v,plant]=decks[i]
      const next=shift((u,d)=>edge(u,z,d))
      course(prev,next,decks[i-1][1],v,plant?'plant':'office')
      prev=next
    }
    const rim=shift((u,d)=>crown(u,1,d))
    const parapet=shift((u,d)=>[...crown(u,1,d-1.55).slice(0,2),519])
    course(prev,rim,0,6,'top')
    const bottom=shift((u,d)=>edge(u,0,d-7))
    const base=shift((u,d)=>edge(u,0,d-1.4))
    const panel=(u,t)=>{
      const p=base(u),q=bottom(u)
      return [p[0]+t*(p[0]-q[0])*.36,p[1]+t*(p[1]-q[1])*.36,t*10.8]
    }
    for(let i=-10;i<10;i++){
      const j=i+1
      const buttress=i<-6||i>=6
      const foot=[bottom(i),bottom(j),inside(j),inside(i)]
      if(buttress){
        for(let l=0;l<4;l++){
          const a=l/4,b=(l+1)/4
          m.face('metal',(i+l)%2?0xa3a6a7:0xa8abac,[panel(i,a),panel(j,a),panel(j,b),panel(i,b)])
          m.beam(panel(i,b),panel(j,b),.042,.052,0x737c80)
        }
        if(i===6||j===-6){
          const u=i===6?i:j
          m.face('metal',0x797f80,[bottom(u),base(u),panel(u,1),inside(u)])
        }
        m.face('metal',0x9c9e99,foot)
      }else m.glass(foot,0x314d60,i*3,0,j*3,5)
      m.face('metal',lip,[start(i,.68),start(j,.68),under(j,.68),under(i,.68)])
      m.face('metal',0x798186,[under(i,.68),under(j,.68),inside(j),inside(i)])
      m.beam(under(i,.62),inside(i),.24,.36,0xb7bcb9)
      m.face('roof',lip,[rim(i,1),rim(j,1),rim(j,-1.55),rim(i,-1.55)])
      m.face('roof',0x839199,[rim(i,-1.55),rim(j,-1.55),parapet(j),parapet(i)])
    }
    for(let j=-1;j<=1;j++){
      const base=rotate([j*7,-32.4,0],k)
      m.box(base[0],base[1],0,k%2?2.6:6,k%2?6:2.6,4.5,0x394853)
      m.box(base[0],base[1],4.5,k%2?4:6.8,k%2?6.8:4,.45,rib)
      for(const s of [-1,0,1]){
        const p=rotate([j*7+s*2.65,-33.77,0],k)
        m.box(p[0],p[1],0,.19,.19,4.5,lip)
      }
    }
  }
  m.box(0,3,.055,125,115,.09,0xbfc1bd,'ground')
  for(const k of turns){
    for(let i=0;i<4;i++){
      const p=rotate([0,-34.1-i*.73,0],k)
      m.box(p[0],p[1],.15,k%2?1:25+i*.8,k%2?25+i*.8:1,.09*(4-i),0xcbcece,'ground')
    }
    for(const i of [-1,1]){
      const [x,n]=rotate([i*45,-48.5,0],k)
      m.box(x,n,.15,k%2?3.7:8,k%2?8:3.7,.37,0xb8bab7,'ground')
      m.box(x,n,.52,k%2?3.1:7.4,k%2?7.4:3.1,.57,0x5c724b,'green')
    }
  }
  m.cap(lift(rounded(66.5,66.5,15.5,10),519),0x89959c)
  m.solid(disc(0,0,27.5,80),519,1.23,0x4d575a,'roof')
  m.solid(disc(0,0,21,80),520.23,.92,0xb3b5b1,'roof')
  for(let i=0;i<32;i++){
    const a=tau*i/32
    const p=r=>[r*Math.cos(a),r*Math.sin(a),520.6]
    m.beam(p(21),p(27.6),.38,.73,0xb2bdc1,'roof')
  }
  helipad(m,0,0,521.16,16.3)
  m.finish()
}
