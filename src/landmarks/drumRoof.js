import {plane,signs} from './palaceSurface.js'

const green=0x3e6552, slate=0x373d39

// Three swept skirts and two hip-and-gable crowns. The hip stops at
// the base of the gable on the short side, while front and back continue.
export function roof(shop,w,d,y,W,D,rise,bell=false){
  const {face,grid,block}=shop
  const cap=D===0,steps=cap?10:5
  const split=cap?.44:1,run=(w-W)/2
  const high=t=>y+rise*(.51*t+.49*t*t)
  function hip(t,side){
    const f=Math.min(1,t/split)
    return side%2?(d-(d-D)*t)/2:w/2-run*f
  }
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),half=hip(0,side),limit=side%2?split:1
    const count=Math.round(2*half/.35),pitch=2*half/count
    const point=(u,t,lift=0)=>{
      const a=hip(t,side),b=hip(t,side+1)
      const bend=Math.pow(Math.max(0,1-t/split),3)*Math.pow(Math.min(1,Math.abs(u)/a),8)
      return pt(Math.max(-a,Math.min(a,u)),b,high(t)+lift+1.15*bend)
    }
    grid('tile',bell?0x505055:0x827e75,steps,5*count,(i,j)=>{
      const t=limit*j/steps,phase=Math.floor(i/5)+[0,.22,.41,.59,.78][i%5]
      return [point(phase*pitch-half,t,[0,.009,.091,.091,.009][i%5]),phase*.23,t*rise*.65]
    })
    for(let i=0;i<count;i++){
      const l=i*pitch-half,r=l+pitch,m=l+pitch/2
      const low=(u,h)=>point(u,0,h)
      face('glaze',green,[low(l,-.18),low(r,-.18),low(r,.016),low(l,.016)])
      face('glaze',0x432c21,[low(l,-.38),low(r,-.38),low(r,-.18),low(l,-.18)])
      face('glaze',0x513329,[low(l,-.38),low(r,-.38),point(r,split*.56,-rise*.39-.44),point(l,split*.56,-rise*.39-.44)])
      const end=Array.from({length:8},(_,j)=>{
        const theta=Math.PI*j/4
        return pt(m+.1*Math.cos(theta),hip(0,side+1)+.045,low(m,-.01)[2]+.105*Math.sin(theta))
      })
      face('glaze',0x648271,end)
      face('glaze',0xcbb389,[low(l+.09,-.34),low(r-.09,-.34),low(r-.09,-.22),low(l+.09,-.22)])
    }
    const ridge=(t,b,z)=>pt(hip(t,side)+b,hip(t,side+1)-b,high(t)+z+1.15*(1-t/split)**3)
    grid('glaze',green,8,4,(i,j)=>[ridge(split*j/8,(i-2)*.126,[-.12,.27,.38,.27,-.12][i]),i,j])
    for(let i=0;i<5;i++){
      const [x,n,h]=ridge(split*(i+.68)/8,0,.29)
      const scale=i===4?.44:.24
      block('glaze',green,x,n,h,scale,scale,scale*1.4)
      block('glaze',green,x,n,h+scale*1.14,scale*1.4,scale,scale*.52)
    }
    if(cap&&side%2){
      const base=hip(split,side)
      for(const k of signs)for(let j=0;j<6;j++){
        const vertex=(a,off,h)=>pt(k*base*(1-a),W/2+off,high(split+(1-split)*a)+h)
        const a=j/6,b=(j+1)/6
        face('glaze',bell?0xbc9d63:0xebe1c7,[pt(0,W/2,high(split)-.15),vertex(a,0,0),vertex(b,0,0)])
        face('glaze',bell?green:0x953b29,[vertex(a,.05,-.76),vertex(b,.05,-.76),vertex(b,.05,0),vertex(a,.05,0)])
        face('glaze',green,[vertex(a,.12,-.04),vertex(b,.12,-.04),vertex(b,.12,.29),vertex(a,.12,.29)])
      }
    }
  }
  if(!cap)return
  block('glaze',green,0,0,y+rise-.16,W+.15,.73,1.03)
  block('glaze',slate,0,0,y+rise+.78,W+.23,.94,.19)
  // Chiwen curls inward at each end of the main ridge.
  for(const k of signs)grid('glaze',green,5,8,(i,j)=>{
    const r=[.5,.81,.83,.58,.35,.035][j],a=Math.PI*i/4
    const u=[-.21,-.15,.08,.45,.65,.13][j]+r*Math.cos(a)
    return [[k*(W/2+u),r*.59*Math.sin(a),y+rise+j*.49],i,j]
  })
}

export function frieze(shop,w,d,y,h,rows=1){
  const {block,face}=shop
  block('timber',0x293d39,0,0,y,w,d,h)
  for(let i=0;i<4;i++){
    const span=i%2?d:w,b=(i%2?w:d)/2,pt=plane(0,0,i)
    const panel=(key,col,z,H,v,reps)=>face(key,col,[
      pt(-span/2,b+v,z),pt(span/2,b+v,z),pt(span/2,b+v,z+H),pt(-span/2,b+v,z+H)
    ],[[0,0],[reps,0],[reps,1],[0,1]])
    const bays=Math.round(span/5.7)
    panel('tie',0x71bcca,y,h*.59,.035,bays)
    panel('dougong',0x9bd2c4,y+h*.59,h*.41,.06,bays*2)
    for(let j=0;j<=bays*rows;j++){
      const u=span*(j/(bays*rows)-.5)
      for(let k=0;k<3;k++){
        const [x,n]=pt(u,b+.12+k*.16),a=.29+k*.24
        block('timber',k===1?0x62483a:0x37574d,x,n,y+h*(.57+.12*k),i%2?.52:a,i%2?a:.52,h*.135)
      }
    }
  }
}
