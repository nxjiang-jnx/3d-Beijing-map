import {masonry} from './drumMasonry.js'
import {roof,frieze} from './drumRoof.js'
import {court,square} from './drumCourt.js'
import {plane,signs} from './palaceSurface.js'

// © OpenStreetMap contributors, ODbL, https://www.openstreetmap.org/copyright
// Tower and enclosure rings from gardens6/-1_-3, in tenths of a metre.
// 267371087 / 88 / 89 and 425993664 / 68 / 66. Do not clip neighbouring
// hutong parcels with a bounding rectangle around the entire monument.
const rings=[
  [[-1164,-28018],[-1163,-27966],[-634,-27979],[-635,-28031],[-639,-28206],[-642,-28328],[-1171,-28315],[-1168,-28192]],
  [[-1168,-28192],[-1406,-28185],[-1406,-28073],[-1335,-28014],[-1164,-28018]],
  [[-639,-28206],[-439,-28211],[-428,-28098],[-496,-28034],[-635,-28031]],
  [[-829,-30180],[-1158,-30176],[-1157,-30117],[-1155,-29939],[-1154,-29827],[-826,-29831],[-827,-29950],[-829,-30122]],
  [[-1157,-30117],[-1380,-30114],[-1378,-29936],[-1155,-29939]],
  [[-829,-30122],[-597,-30125],[-595,-29953],[-827,-29950]]
].map(loop=>loop.map(([x,z])=>[x*.1,z*.1]))
export const skylineBounds=rings.map(ring=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))

const red=0x91372a,stone=0xdedace
// A real, recessed vault cut through the front plane. The radial voussoirs,
// depth of the reveal, back grille and jambs all follow the same semicircle.
function arcade(shop,w,d,y,h,style){
  const {face,block}=shop
  const drum=style==='drum',upper=style==='upper'
  const coat=drum?'plaster':'brick',tone=drum?0xffe9e3:upper?0xb4aaa0:0x9a9188
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),span=side%2?d:w,b=(side%2?w:d)/2
    const spots=upper?[-7.55,0,7.55]:drum&&!(side%2)?[-10.1,0,10.1]:[0]
    let prev=-span/2
    function panel(l,r,z,Z,v,mat=coat,col=tone){
      if(r<=l||Z<=z)return
      face(mat,col,[pt(l,v,z),pt(r,v,z),pt(r,v,Z),pt(l,v,Z)])
    }
    for(const x of spots){
      const r=drum?(x?2.34:3.55):upper?(x?1.21:2.76):2.58
      const foot=y+(x&&upper?1.18:0),spring=foot+(drum?(x?5.38:6.38):upper?(x?1.72:3.39):5.34)
      const back=b-(upper&&!x?3.4:drum?.72:1.15)
      const edge=r+(drum?.17:upper?.48:.42)
      panel(prev,x-edge,y,y+h,b)
      panel(x-edge,x+edge,y,foot,b)
      prev=x+edge
      const dark=drum?0x4f221a:0x414042
      for(const k of signs){
        panel(x+(k<0?-edge:r),x+(k<0?-r:edge),foot,spring,b+.01,'timber',drum?0x7b352b:stone)
        const u=x+k*r
        face('timber',dark,[pt(u,b,foot),pt(u,back,foot),pt(u,back,spring),pt(u,b,spring)])
      }
      panel(x-r,x+r,foot,spring,back,'timber',upper&&!x?0x171515:dark)
      face('stone',stone,[pt(x-r,b,foot),pt(x+r,b,foot),pt(x+r,back,foot),pt(x-r,back,foot)])
      const arc=(i,R,v)=>pt(x-R*Math.cos(i*Math.PI/24),v,spring+R*Math.sin(i*Math.PI/24))
      for(let j=0;j<24;j++){
        const l=arc(j,edge,b),u=arc(j+1,edge,b)
        face(coat,tone,[l,u,[u[0],u[1],y+h],[l[0],l[1],y+h]])
        face('timber',drum?0x803729:j%3?stone:0xc8c3bb,[arc(j,r,b),arc(j+1,r,b),u,l])
        face('timber',dark,[arc(j,r,b),arc(j+1,r,b),arc(j+1,r,back),arc(j,r,back)])
        face('timber',upper&&!x?0x171515:dark,[pt(x,back,spring),arc(j,r,back),arc(j+1,r,back)])
      }
      const open=upper&&!x,col=drum?0xbd533e:open?0x922c1b:0x887562
      for(let j=-8;j<=8;j++){
        const u=r*j/8.5,a=j%4===0?.07:.028
        panel(x+u-a,x+u+a,foot,open?foot+1.05:spring+Math.sqrt(r*r-u*u),open?b-.29:back+.04,'timber',col)
      }
      for(let z=foot+.29;z<(open?foot+1.2:spring+r);z+=open?.72:.43){
        const R=Math.sqrt(Math.max(0,r*r-Math.max(0,z-spring)**2))
        panel(x-R,x+R,z,z+.068,open?b-.27:back+.06,'timber',col)
      }
    }
    panel(prev,span/2,y,y+h,b)
  }
  block('stone',stone,0,0,y+h,w,d,0)
}

function rail(shop,w,d,y,marble=false){
  const {block,post}=shop
  const col=marble?stone:0xa4412c
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),span=side%2?d:w,b=(side%2?w:d)/2
    const count=Math.round(span/(marble?2.15:1.67))
    for(let j=0;j<count;j++){
      const [x,n]=pt(span*(j/count-.5),b)
      post(x,n,y,marble?.163:.091,marble?1.31:1.55,col)
      block('timber',col,x,n,y+(marble?1.22:1.44),.3,.3,.17)
      const [a,v]=pt(span*((j+.5)/count-.5),b)
      if(marble)block('stone',stone,a,v,y,side%2?.21:span/count,side%2?span/count:.21,.54)
      else post(a,v,y,.043,.99,col)
    }
    const [x,n]=pt(0,b)
    for(const z of [.19,.97,1.17])block('timber',col,x,n,y+z,side%2?.16:span,side%2?span:.16,.115)
  }
}

// Published overall heights and bay counts from 北京鼓楼和钟楼, 结构.
// Eave levels, recesses, colour and the unobserved faces are estimates from
// Commons 175659077, 52547305, 35318569, 71769195, 35318746 and 35318751.
function gulou(shop){
  const {block,post,face,grid}=shop
  arcade(shop,52.9,34.9,.08,12.62,'drum')
  frieze(shop,52.65,34.65,12.7,3.78,2)
  roof(shop,59.8,41.8,16.55,47.3,29.3,3.45)
  frieze(shop,47.62,29.62,17.52,4.63)
  block('timber',red,0,0,22.15,49,31,1.77)
  for(const y of [22.26,23.72])block('timber',0xd6a461,0,0,y,49.12,31.12,.105)
  rail(shop,48.6,30.6,23.92)
  block('timber',0x762a1f,0,0,23.92,39.9,21.9,6.68)
  for(let i=0;i<4;i++){
    const pt=plane(0,0,i),b=i%2?19.95:10.95,span=i%2?21.9:39.9,count=i%2?3:5
    // Opposed gold cloud scrolls on the deep red apron, below the balcony.
    const length=i%2?31:49,repeats=i%2?12:19
    for(let j=0;j<repeats;j++){
      const centre=length*((j+.5)/repeats-.5)
      for(const k of signs)grid('timber',0xffd889,1,24,(p,q)=>{
        const t=p/24,angle=8.68*t-1.34,r=.055+.44*t+.037*(q*2-1)
        const u=.505+r*Math.cos(angle),z=23.01+r*Math.sin(angle)
        return [pt(centre+k*u,(i%2?24.5:15.5)+.046,z),p,q]
      })
      for(const k of signs)grid('timber',0xfac16d,1,14,(p,q)=>{
        const t=p/14
        return [pt(centre+k*t*length/(repeats*2),(i%2?24.5:15.5)+.05,22.93-.566*Math.cos(t*Math.PI)+q*.084),p,q]
      })
    }
    for(let j=0;j<count;j++){
      const x=span*(j/count-.5),r=x+span/count
      const [a,n]=pt(x,b+1.51)
      post(a,n,23.91,.49,6.67,red,.42)
      if(i%2||!j||j===count-1)continue
      face('door',0xbb9882,[pt(x+.42,b+.02,24),pt(r-.42,b+.02,24),pt(r-.42,b+.02,29.9),pt(x+.42,b+.02,29.9)],
        [[0,0],[6,0],[6,1],[0,1]])
    }
    const [x,n]=pt(span/2,b+1.51)
    post(x,n,23.91,.49,6.67,red,.42)
    const [a,v]=pt(span/2+4.3,b+4.3)
    post(a,v,23.91,.19,9.13,red)
  }
  frieze(shop,44,26,30.04,2.76,2)
  roof(shop,51.5,33.5,32.92,41.2,23.2,2.78)
  frieze(shop,41.62,23.62,33.59,4.33,2)
  roof(shop,47.6,29.6,37.96,34,0,6.29)
}

function zhonglou(shop){
  const {block,face}=shop
  arcade(shop,32.86,34.9,.08,15.66,'base')
  block('brick',0x827e76,0,0,14.88,33.13,35.17,.25)
  for(let i=0;i<4;i++){
    const pt=plane(0,0,i),a=i%2?34.25:32.21,b=(i%2?32.21:34.25)/2
    for(let j=0;j<16;j++){
      const u=a*(j/16-.5)
      const [x,n]=pt(u,b)
      block('brick',0x767572,x,n,15.74,i%2?.62:2.25,i%2?2.25:.62,.49)
      for(const k of [-1,0,1]){
        const [m,v]=pt(u+k*.35,b)
        block('brick',0x73716b,m,v,16.23,i%2?.61:.36,i%2?.36:.61,k?.29:.54)
      }
    }
  }
  block('brick',0xb7a998,0,0,15.74,27.8,28.6,2.68)
  block('stone',stone,0,0,18.04,28.46,29.26,.45)
  rail(shop,28,28.8,18.49,true)
  // The split stairs on the south landing rise from behind the battlements.
  for(const k of signs){
    for(let i=0;i<15;i++){
      const x=k*(5.13-i*.215)
      block('stone',stone,x,-15.45,15.74,.216,1.78,(i+1)*2.75/15)
    }
    const p=(t,y,n)=>[k*(5.21-3.26*t),n,15.74+t*2.75+y]
    face('stone',stone,[p(0,0,-16.4),p(0,1,-16.4),p(1,1,-16.4),p(1,0,-16.4)])
    face('stone',stone,[p(0,1,-16.1),p(0,1,-16.4),p(1,1,-16.4),p(1,1,-16.1)])
    for(let i=0;i<=3;i++)block('timber',stone,k*(5.21-3.26*i/3),-16.25,15.74+i*2.75/3,.32,.32,1.24)
  }
  block('brick',0x887e73,0,-15.45,15.74,3.94,1.8,2.75)
  block('stone',stone,0,-15.45,18.42,4,1.86,.11)
  arcade(shop,23.65,24.45,18.49,9.3,'upper')
  block('stone',stone,0,0,27.79,23.95,24.75,.3)
  frieze(shop,23.92,24.72,28.09,3.21,3)
  roof(shop,29.38,30.18,31.42,21.8,22.6,2.55,true)
  frieze(shop,22.04,22.84,32.49,3.97,3)
  roof(shop,26.38,27.18,36.66,17.45,0,8.84,true)
}

export function buildSkyline(ctx){
  const shop=masonry(ctx)
  square(shop)
  shop.frame(-90.25,-2814.7,.02456)
  court(shop,rings.slice(1,3),false)
  gulou(shop)
  shop.frame(-99.2,-3000.35,.01217)
  court(shop,rings.slice(4,6),true)
  zhonglou(shop)
  shop.finish()
}
