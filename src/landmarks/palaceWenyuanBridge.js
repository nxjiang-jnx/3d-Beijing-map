import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 文渊阁前方池. © OpenStreetMap contributors, pond 41657452, bridge
// 685378542 and walks 685378541 / 41444031. June 2025 BJ-3 tile 1_0_-1.
// https://www.dpm.org.cn/explore/building/236513.html
// https://commons.wikimedia.org/wiki/File:Wen_Yuan_Chamber.JPG
// On the SW view, six bays between corner posts on the short side,
// paired shaped openings in each panel and low, rounded post caps.
// Heights and number of bridge panels inferred. Carved water creatures
// reduced to small fish reliefs. Bridge centre is east of the pond centre.
const stone=0xe3dccf,white=0xf1eadc,shadow=0xbeb5a5,K='bridge'
const top=y=>.24+.272*Math.max(0,1-(y/4.49)**2)

function pier({block,drum},x,n,z){
  block('base',x,n,z,.308,.308,.18,stone,K)
  block('panel',x,n,z+.18,.249,.249,.828,0xfff7ed,K)
  block('plain',x,n,z+.966,.278,.278,.086,white,K)
  drum('base',x,n,z+1.052,.128,.158,.091,stone,K,8)
  drum('panel',x,n,z+1.143,.158,.154,.084,white,K,8)
  drum('plain',x,n,z+1.227,.154,.106,.056,stone,K,8)
}

// Each half panel is split horizontally so light travels through the
// two lobed diamonds. The inner reveal follows the changing aperture.
function panel({quad,face},x,w,z){
  const p=(u,y,t)=>[x+u,t,z(x+u)+y]
  const cuts=[[.273,0],[.284,.083],[.334,.108],[.369,.166],[.436,.187],
    [.497,.25],[.552,.187],[.617,.17],[.661,.109],[.718,.084],[.728,0]]
  for(let i=1;i<cuts.length;i++){
    const [a,l]=cuts[i-1],[b,r]=cuts[i]
    for(const s of signs){
      for(const k of signs){
        const t=k*.089
        quad('plain',[p(s*l,a,t),p(s*w,a,t),p(s*w,b,t),p(s*r,b,t)],stone,K)
      }
      quad('plain',[p(s*l,a,-.089),p(s*r,b,-.089),p(s*r,b,.089),p(s*l,a,.089)],shadow,K)
    }
  }
  for(const s of signs){
    const t=s*.117
    face('plain',[p(-.132,.191,t),p(-.023,.231,t),p(.087,.191,t),p(-.023,.155,t)],shadow,K)
    face('plain',[p(.06,.192,t),p(.142,.236,t),p(.135,.152,t)],shadow,K)
    face('plain',[p(-.083,.196,t+s*.001),p(-.029,.217,t+s*.001),p(.046,.195,t+s*.001)],white,K)
  }
}

function railing(shop,x,n,a,length,count,level,ends=true){
  const f=frame(shop,x,n,a),w=length/count
  for(let i=0;i<=count;i++){
    const l=i*w,r=l+w
    if(ends||i&&i<count)pier(f,l,0,level(l))
    if(i===count)continue
    for(const [z,h,th,mat] of [[0,.105,.142,'base'],[.105,.168,.115,'panel'],
      [.728,.088,.109,'panel'],[.816,.071,.137,'slab']]){
      const P=(u,s,b)=>[u,s*th,level(u)+z+b]
      for(const s of signs)f.quad(mat,[P(l,s,0),P(r,s,0),P(r,s,h),P(l,s,h)],stone,K)
      f.quad('plain',[P(l,-1,h),P(r,-1,h),P(r,1,h),P(l,1,h)],white,K)
    }
    const u=l+.124,b=r-.124
    const linear=v=>level(l)+(level(r)-level(l))*(v-l)/w
    for(const t of [.25,.75])panel(f,u+t*(b-u),(b-u)/4,linear)
  }
}

export function buildWenyuanBridge(shop,ways){
  if(!ways.has(41657452)||!ways.has(685378542))return
  const f=frame(shop,190.295,234.902,-.0111)
  const {block,quad}=f,c=.172,width=2.637
  block('plain',0,0,.172,30.8,8.29,0,0x446863,'water')
  const level=()=>.24
  for(const s of signs){
    block('base',15.58*s,0,.061,.41,8.96,.179,0xb7b0a6,K,1.94)
    railing(f,15.58*s,-4.33,Math.PI/2,8.66,6,level)
    for(const k of signs){
      const l=c+2.48*k,w=15.58-k*l
      block('base',l+k*w/2,s*4.33,.061,w,.42,.179,0xb7b0a6,K,2.07)
      railing(f,l,s*4.33,k===1?0:Math.PI,w,8,level,false)
    }
    railing(f,c+2.48*s,-4.33,Math.PI/2,8.66,5,t=>top(t-4.33))
    block('base',c,s*3.94,.038,5.21,.57,.19,0x867f72,K,2.1)
  }
  // A shallow crown above the water. Trim both landings to the existing
  // library steps and to the end of the rear hall, without a full slab.
  for(let j=0;j<12;j++){
    const a=-4.9+j*9.8/12,b=a+9.8/12
    const p=(u,v,dz=0)=>[c+u,v,top(v)+dz]
    for(const [x,y,mat,col] of [[-width,-2.25,'slab',white],[-2.25,-.62,'court',stone],
      [-.62,.62,'path',white],[.62,2.25,'court',stone],[2.25,width,'slab',white]]){
      quad(mat,[p(x,a),p(y,a),p(y,b),p(x,b)],col,K,(y-x)/.73,1)
    }
    for(const k of signs)quad('base',[p(k*width,a,-.19),p(k*width,b,-.19),p(k*width,b),p(k*width,a)],shadow,K)
    quad('plain',[p(-width,a,-.19),p(width,a,-.19),p(width,b,-.19),p(-width,b,-.19)],shadow,K)
  }
  for(const [n,d] of [[-5.54,1.28],[7.95,6.1]]){
    block('path',c,n,.083,5.27,d,.157,stone,K,1.33)
    block('slab',c,n,.24,1.23,d,.009,white,K,1.14)
  }
}
