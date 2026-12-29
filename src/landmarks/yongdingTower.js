// Two timber storeys, a gallery below each overhang and a narrow upper
// eave below the gable. Dimensions other than total height are estimates.
// https://zh.wikipedia.org/wiki/北京城池
// https://commons.wikimedia.org/wiki/File:永定门_-_panoramio_(4).jpg
// https://commons.wikimedia.org/wiki/File:Yongdinggate.jpg
const {PI,sin,cos,abs}=Math
const signs=[-1,1],red=0x9d3827,wood=0x63271f,blue=0x214965,green=0x286765
const gold=0xd2ab69, edge=0x457368, slate=0x525758, ridge=0x767973
const mix=(a,b,t)=>a+(b-a)*t

function eave({at,face,box,lathe},y,w,d,rise,run,top=false){
  // Hip slopes intersect at matching rows. On the top tier the side
  // faces stop below the exposed gable, the long faces continue to the ridge.
  const gap=top?.34:1
  const h=t=>y+rise*(.49*t+.51*t*t)
  const dx=t=>w-run*Math.min(t,gap), dz=t=>d-run*t
  for(const s of signs)for(const side of [false,true]){
    const atEdge=(u,t,lift=0)=>{
      const a=dx(t),b=dz(t), m=side?b:a
      const up=.63*abs(u/m)**6*(1-t)**2
      const Y=h(t)+up+lift
      return side?[s*a,Y,u]:[u,Y,s*b]
    }
    const limit=side?gap:1
    const half=t=>side?dz(t):dx(t)
    const rows=top&&!side?[0,.08,.19,gap,.5,.67,.84,1]:[0,.13,.37,.66,1].map(t=>t*limit)
    for(let k=1;k<rows.length;k++){
      const a=rows[k-1],b=rows[k]
      const m=half(a), n=half(b)
      const count=Math.ceil(half(0)*2/.235)
      for(let i=0;i<count;i++){
        const l=m*(2*i/count-1),r=l+2*m/count
        const u=l*n/m,v=r*n/m
        const A=atEdge(l,a),B=atEdge(r,a),C=atEdge(v,b),D=atEdge(u,b)
        const tile=k===1||i===0||i===count-1
        face('roof',tile?edge:slate,A,B,C,D)
        const p=atEdge(l+.033,a,.052),q=atEdge(u+.033,b,.052)
        face('roof',tile?0x739084:0x777c79,A,p,q,D)
        face('roof',tile?0x304b42:0x41474a,p,atEdge(l+.088,a),atEdge(u+.088,b),q)
        if(k===1){
          face('roof',0x4a2820,atEdge(l,a,-.075),atEdge(r,a,-.075),atEdge(r,a,-.24),atEdge(l,a,-.24))
          face('roof',0xb49868,A,B,atEdge(r,a,-.075),atEdge(l,a,-.075))
          face('building',i%2?0x3a6058:0x2b453f,atEdge(l,a,-.24),atEdge(r,a,-.24),
            atEdge(r*.84,.1,-.81),atEdge(l*.84,.1,-.81))
        }
      }
      for(const j of signs){
        const p=(t,f,lift)=>atEdge(j*(half(t)-f),t,lift)
        face('roof',ridge,p(a,0,.22),p(a,.17,0),p(b,.17,0),p(b,0,.22))
        if(top&&!side&&a>=gap){
          const base=t=>[j*dx(t),h(gap)-.1,s*dz(t)]
          face('roof',wood,p(a,0,0),p(b,0,0),base(b),base(a))
        }
      }
    }
    if(!side)for(const j of signs)for(let k=0;k<6;k++){
      const t=k*.046,[x,Y,z]=atEdge(j*half(t),t,.14)
      at(x,Y,z,0,()=>lathe('roof',ridge,[[0,.12],[.13,.105],[k===5?.45:.25,.046]],6))
    }
  }
  if(top){
    box('roof',0x414846,0,y+rise-.02,0,dx(1)*2+.16,.35,.39)
    box('roof',ridge,0,y+rise+.29,0,dx(1)*2+.28,.12,.46)
    for(const j of signs)at(j*dx(1),y+rise,0,0,()=>{
      lathe('roof',ridge,[[0,.36],[.34,.31],[.61,.19],[.83,.27],[1.04,.06]],8)
      box('roof',0x494f4b,j*.21,.62,0,.46,.16,.29)
    })
  }
}

export function tower(kit){
  const {box,at,face,lathe}=kit
  const block=(...a)=>box('building',...a)
  const posts=[-12,-9.36,-6.08,-2.92,2.92,6.08,9.36,12]
  function level(y,cap,upper){
    const factor=upper?.945:1
    const W=12*factor,D=5.25*factor
    const span=(cap-y)
    box('wall',0x747373,0,y,0,18.68*factor,span+.44,6.26*factor)
    for(const s of signs)for(const side of [false,true]){
      const pts=(side?[-5.25,-2.78,2.78,5.25]:posts).map(x=>x*factor)
      at(side?W*s:0,y,side?0:D*s,side?-s*PI/2:s<0?PI:0,()=>{
        // In this frame the outside of each gallery points towards +Z.
        const width=pts.at(-1)*2
        for(const [i,x] of pts.entries()){
          if(!side||i>0&&i<pts.length-1)at(x,0,0,0,()=>{
            lathe('building',red,[[0,.178],[span-.1,.148]],10)
            lathe('building',0xb2a18a,[[0,.238],[.17,.216],[.23,.171]],10)
          })
          if(!i)continue
          const mid=(pts[i-1]+x)*.5, len=x-pts[i-1]
          if(!side&&(abs(mid)<.1||upper&&s>0&&abs(mid)<6)){
            const wall=-D+3.16*factor
            block(wood,mid,.02,wall,len-.14,span-.56,.19)
            if(upper){
              for(let j=0;j<6;j++){
                const u=mid+(j-2.5)*(len-.25)/6
                block(0x818984,u,.84,wall+.12,len*.12,span-1.69,.07)
                block(red,u,.84,wall+.17,.039,span-1.69,.045)
              }
              for(let j=0;j<7;j++)
                block(wood,mid,.84+(span-1.69)*j/6,wall+.17,len-.14,.035,.05)
            }else{
              block(red,0,.06,wall+.115,.07,span-.64,.09)
              for(const j of signs)block(gold,j*.18,1.36,wall+.17,.086,.13,.06)
            }
          }
          const a=span-.63
          block(blue,mid,a,0,len,.62,.42)
          block(green,mid,a+.09,.23,len-.27,.4,.05)
          block(0x276089,mid,a+.13,.27,len*.56,.31,.05)
          for(const j of signs){
            block(0x769891,mid,a+.29+j*.15,.3,len*.57,.035,.028)
            const u=mid+j*len*.347
            face('building',gold,[u-.1,a+.29,.304],[u,a+.44,.304],[u+.1,a+.29,.304],[u,a+.14,.304])
          }
          const n=Math.ceil(len/1.23)
          for(let j=0;j<n;j++){
            const u=x-len*j/n
            block(blue,u,span-.08,.06,.32,.24,.65)
            block(green,u,span+.12,.14,.62,.13,.88)
            block(0x335372,u,span+.25,.27,.87,.16,1.03)
            block(gold,u,span+.16,.601,.14,.075,.05)
          }
          if(upper){
            for(let j=0;j<Math.ceil(len/.32);j++)
              block(wood,x-j*len/Math.ceil(len/.32),.06,0,.053,.57,.07)
            block(red,mid,.13,0,len,.095,.11)
            block(red,mid,.62,0,len,.11,.14)
            block(red,mid,.84,0,len,.074,.11)
            block(wood,mid,.57,0,.098,.37,.12)
          }
        }
        block(0x3c3933,0,span+.39,0,width+1.25,.17,1.54)
        block(0x457c78,0,span-.69,0,width+.34,.083,.46)
      })
    }
  }
  level(9.48,13.18,false)
  block(blue,0,13.25,0,22.93,2.92,9.8)
  block(wood,0,15.8,0,23.25,.73,10.44)
  block(red,0,15.96,0,23.36,.59,10.48)
  block(0xc5b796,0,16.55,0,23.52,.12,10.61)
  level(16.67,19.65,true)
  block(blue,0,19.64,0,20.24,3.15,8.52)
  for(const s of signs){
    for(let i=-10;i<=10;i++){
      block(green,i,21.61,s*4.32,.72,.39,.33)
      block(0x325574,i,22.02,s*4.45,.31,.38,.61)
    }
    block(0x5b8272,0,21.47,s*4.29,20.72,.11,.24)
  }
  eave(kit,13.78,14.42,7.46,1.45,2.99)
  eave(kit,20.23,12.96,6.57,1.12,2.58)
  eave(kit,22.64,11.76,5.92,2.36,5.92,true)
  block(0x713020,0,20.54,5.54,1.38,1.76,.29)
  block(gold,0,20.63,5.69,1.055,1.59,.067)
}
