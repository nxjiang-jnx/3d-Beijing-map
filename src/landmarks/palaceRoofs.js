import {plane,signs} from './palaceSurface.js'

const darkWood=0x5e3123, yellow=0xe0a652
const tau=2*Math.PI

// A hipped roof (庑殿) or a flared lower skirt. The skirt actually terminates
// under the upper storey. A second full hip would cut through the painted frieze.
export function palaceRoof(shop,x,n,w,d,h,rise,topW,topD,detail=0,spire=false,gable=false){
  const {grid,quad,face,figure,profiles,drum,block}=shop
  const skirt=topD>0,main=detail===2
  // In a 歇山 roof the short slopes terminate at the foot of the gable.
  // The long slopes continue upwards at constant width, past the bargeboards.
  const spring=gable?.5:1
  const elevation=(t,corner=0)=>h+rise*(.51*t+.49*t*t)+Math.min(1.1,d*.042)*corner**7*Math.max(0,1-t/spring)**3
  const half=(i,t)=>i%2?(d+(topD-d)*t)/2:(w+(topW-w)*Math.min(1,t/spring))/2
  const steps=detail?skirt?5:10:gable?10:4
  for(let side=0;side<4;side++){
    const pt=plane(x,n,side),width=half(side,0),depth=half(side+1,0)
    const end=side%2?spring:1
    const count=Math.max(4,Math.round(width*2/.356)),pitch=width*2/count
    const sample=(u,t,lift=0)=>{
      const a=half(side,t),b=half(side+1,t)
      return pt(Math.max(-a,Math.min(a,u)),b,elevation(t,Math.min(1,Math.abs(u)/Math.max(.01,a)))+lift)
    }
    const rows=[]
    for(let j=0;j<=steps*end;j++){
      const t=j/steps,row=[],len=Math.hypot(depth-half(side+1,t),elevation(t)-h)
      if(detail){
        const a=half(side,t)
        for(let i=0;i<=count*5;i++){
          const u=-width+(Math.floor(i/5)+[0,.253,.397,.603,.747][i%5])*pitch
          const r=Math.min(a,Math.max(-a,u))
          const phase=(r+width)/pitch
          // Half-round cover tile alternating with a flatter pan.
          const lift=.084*Math.max(0,-Math.cos(tau*phase))**.5
          row.push([sample(r,t,lift),phase/8,len/1.67+.045*Math.sin(phase*1.56)])
        }
      }else{
        for(let k=0;k<=16;k++){
          const u=half(side,t)*(k/8-1)
          row.push([sample(u,t),(u+width)/pitch/8,len/1.72])
        }
      }
      rows.push(row)
    }
    grid('glaze',rows)
    // Follow the hip in the same sections as the tiles. Scaling an upturned
    // corner towards the hall centre pokes through shallow lower eaves.
    const lining=(i,j)=>sample(half(side,j/steps)*(i/8-1),j/steps,-.22)
    const segments=skirt||detail||gable?2:1
    for(let i=0;i<16;i++){
      const rim=k=>sample(width*(k/8-1),0)
      quad('plain',[lining(i,0),lining(i+1,0),rim(i+1),rim(i)],0x863e26,'roof')
      for(let j=0;j<segments;j++)
        quad('rafter',[lining(i,j+1),lining(i+1,j+1),lining(i+1,j),lining(i,j)],
          0xb79877,'roof',Math.round(count/16),1/segments,0,1-(j+1)/segments)
    }
    if(detail)for(let i=0;i<count;i++){
      const u=(i+.5)*pitch-width,base=elevation(0,Math.abs(u)/width)
      // Cylindrical eave tiling and its actual round dragon end cap.
      const end=(a,b,y)=>pt(u+Math.sin(a)*.106,depth+b,base+y+Math.cos(a)*.104)
      const center=end(0,.121,-.104)
      for(let j=0;j<8;j++){
        const a=j*tau/8,b=(j+1)*tau/8
        const tex=q=>[.5+.49*Math.sin(q),.5+.49*Math.cos(q)]
        face('endTile',[center,end(a,.121,0),end(b,.121,0)],0xffffff,'roof',[[.5,.5],tex(a),tex(b)])
        if(j<2||j>=6)quad('plain',[end(a,.12,0),end(b,.12,0),end(b,-.24,.05),end(a,-.24,.05)],yellow,'roof')
      }
      const plank=(du,b,z)=>pt(u+du,depth+b,base+z)
      quad('rafterEnd',[plank(-.078,0,-.36),plank(.078,0,-.36),plank(.078,0,-.195),plank(-.078,0,-.195)])
      quad('rafter',[plank(-.078,-.83,-.56),plank(.078,-.83,-.56),plank(.078,0,-.36),plank(-.078,0,-.36)])
      for(const k of signs)quad('plain',[plank(k*.078,0,-.36),plank(k*.078,0,-.18),
        plank(k*.078,-.83,-.38),plank(k*.078,-.83,-.56)],darkWood,'roof')
    }
    // The hip cap is swept along the actual three-dimensional corner curve.
    const corner=t=>pt(half(side,t),half(side+1,t),elevation(t,1))
    const [x0,n0]=corner(0),[x1,n1]=corner(spring)
    const length=Math.hypot(x0-x1,n0-n1)
    const dx=(x0-x1)/length,dn=(n0-n1)/length
    const hip=(t,p,z)=>{
      const [a,b,c]=corner(t)
      return [a+dn*p,b-dx*p,c+z]
    }
    const radius=detail?.24:.16
    const rib=[]
    for(let i=0;i<=steps*spring;i++){
      const t=i/steps,r=radius*(1+.25*t)
      rib.push([[-r,-.01],[-r,.13],[-r*.7,r+.085],[0,r+.15],[r*.7,r+.085],[r,.13],[r,-.01]].map(
        ([p,z],k)=>[hip(t,p,z),t*length/1.7,k/6]))
    }
    grid('ridge',rib)
    if(gable&&side%2){
      const a=half(side,spring),b=topW/2,foot=elevation(spring)
      const height=u=>elevation(1-Math.abs(u)/width)
      const run=(u,f,z)=>pt(u,b+f,z)
      const seg=24
      for(let j=0;j<seg;j++){
        const l=a*(j/12-1),r=a*((j+1)/12-1)
        const panel=(u,f,off)=>run(u,f,height(u)+off)
        const h=u=>Math.min(height(u),foot+.025)
        // At each end the sloping edge meets the sill in a single point.
        const infill=[run(l,-.29,h(l)),run(r,-.29,h(r))]
        if(height(r)>h(r))infill.push(panel(r,-.29,0))
        if(height(l)>h(l))infill.push(panel(l,-.29,0))
        if(infill.length>2)face('plain',infill,0x753628,'roof')
        // Projecting verge, recessed painted gable and separate batten.
        for(const [f,g,v,t,col] of [[-.29,.04,-.19,-.19,0x613428],[.04,.04,-.19,.09,0xad5926],
          [.04,.16,.09,.16,0xe6a943],[.16,-.18,.16,.18,0xeabb5c]])
          quad('plain',[panel(l,f,v),panel(r,f,v),panel(r,g,t),panel(l,g,t)],col,'roof')
        if(j&&j%2===0){
          const [X,N]=run(l,-.225,0)
          block('plain',X,N,foot,.13,.13,height(l)-foot,0x9c5030,'roof')
        }
      }
      const [X,N]=run(0,-.075,0)
      block('tie',X,N,foot-.05,.51,2*a,.36,0xe8c591,'roof',a*.5)
      block('plain',X,N,foot+.3,.53,2*a,.071,0xdd9e4e,'roof')
    }
    if(detail){
      // The procession starts at the eave with the immortal riding a phoenix.
      // At Taihe the full ten beasts precede the larger hanging guardian.
      const num=main?10:Math.min(9,Math.max(3,Math.floor(length*1.2)))
      const pitch=Math.min(.48,(length-.4)/(num+3))
      const indices=[11,...Array.from({length:num},(_,j)=>10-j),0]
      indices.forEach((index,i)=>{
        const {profile,ratio}=profiles.figures[index]
        const along=(.66+i+(index===0?.59:0))*pitch
        const scale=pitch*(index===0?2.1:index===11?1.03:1.23)
        figure('guardians',profile,(u,v,a)=>{
          const dist=along-(u-.5)*scale*ratio
          return hip(spring*dist/length,a*scale*.21,radius+.09+v*scale)
        },index/12,1/12)
      })
    }
  }
  if(skirt)return
  const z=h+rise
  if(spire){
    for(const [dz,a,b,H] of [[-.37,.9,.76,.54],[.17,.72,.33,.33],[.5,.36,.67,.34],[.84,.67,.5,.44],[1.28,.5,.1,.37],[1.65,.1,.02,.33]])
      drum('plain',x,n,z+dz,a,b,H,0xf3c664,'roof',16)
    return
  }
  const ridgeH=detail?1.04:.58
  block('ridge',x,n,z-.12,topW+.52,.63,ridgeH,0xffffff,'roof',3.8)
  block('plain',x,n,z+ridgeH-.14,topW+.68,.71,.14,0xf0b957,'roof')
  for(const k of signs){
    const size=main?3.4:detail?2.56:1.26
    const profile=detail?profiles.chiwen:profiles.chiwen.filter((row,i)=>i%2===0).map(row=>row.filter((v,i)=>i%2===0))
    figure('chiwen',profile,(u,v,r)=>[x+k*(topW/2+(u-.53)*size*.92),n+r*size*.23,z+v*size])
  }
}

// Outward-facing rosette, jambs and grilles are different planes. The
// screen lattice stands proud of the recessed leaf and its lower relief.
function leaf(shop,pt,left,right,b,z,h,ornate){
  const {quad}=shop,w=right-left
  const panel=(mat,l,r,y,Y,off=0,col=0xffffff,repeat=1)=>{
    const p=(u,v)=>pt(left+u*w,b+off,z+v*h)
    quad(mat,[p(l,y),p(r,y),p(r,Y),p(l,Y)],col,'building',repeat)
  }
  panel('door',0,1,0,.85)
  panel('lattice',.09,.91,.29,.76,.043)
  panel('lattice',.05,.95,.86,.996,.06,0xe0d2c9)
  panel('plain',.0,1,.816,.86,.096,0x76271b)
  panel('plain',.005,.043,0,1,.09,0xa13c29)
  panel('plain',.043,.061,0,.818,.092,0xe5a342)
  if(!ornate)return
  panel('bronze',.155,.845,.036,.213,.07,0xe3b777)
  for(const s of signs)for(let i=-2;i<=2;i++){
    const a=.5+i*.19,l=Math.max(.1,a-.22),r=Math.min(.9,a+.22)
    const p=(u,d)=>pt(left+u*w,b+.062,z+h*(.53+s*(u-a)*.94+d))
    if(r>l)quad('plain',[p(l,-.005),p(r,-.005),p(r,.005),p(l,.005)],0x7e311d,'building')
  }
}

function plaque(shop,pt,key,y,b,w,h){
  const {face,quad}=shop
  const outline=key==='plaque'?
    [[.01,.925],[.17,1],[.33,.935],[.48,.981],[.64,.944],[.83,.99],[.997,.915],[.83,.864],
     [.889,.53],[.826,.26],[.848,.101],[.769,.014],[.76,.17],[.5,.126],[.244,.18],[.208,.014],
     [.142,.096],[.177,.27],[.13,.52],[.162,.857]]:
    [[.01,.87],[.16,.994],[.31,.933],[.51,.99],[.7,.938],[.847,.99],[.988,.86],[.84,.80],
     [.887,.45],[.836,.08],[.868,0],[.134,0],[.167,.12],[.108,.47],[.151,.795]]
  const p=([u,v],off)=>pt((u-.5)*w,b+off,y+v*h)
  outline.forEach((a,i)=>{
    const next=outline[(i+1)%outline.length],uv=[[.5,.5],a,next]
    face(key,uv.map(t=>p(t,.13)),0xffffff,'building',uv)
    quad('plain',[p(a,0),p(next,0),p(next,.13),p(a,.13)],0xa74527,'building')
  })
}

// Ring of eave columns around a recessed screen wall. The outer column grid
// is deliberately independent of the door modules and of the tile pitch.
export function imperialHall(shop,x,n,w,d,z,height,style){
  const {quad,drum,block}=shop
  const jiaotai=style==='jiaotai',kunning=style==='kunning'
  const main=style==='taihe',gate=style==='meridian',small=style==='pavilion'||style==='spire'||jiaotai
  const inner=style==='qianqingmen',gable=inner||style==='gate'||style==='baohe'
  const single=style==='spire'||jiaotai||inner,detail=main?2:gate?1:0
  // Catalogue no. 236439 counts four bays in depth at Taihemen.
  const count=main?11:small?3:inner?5:9,depth=small||inner||kunning?3:style==='gate'?4:5
  const overhang=main?2.78:gate?2.55:1.85
  const W=gate?60.05:w-overhang*2,D=gate?25:d-overhang*2,retreat=small?2.1:3.76
  const eave=main?9.62:gate?8.2:height*(single?.51:.37)
  const upper=main?14.62:gate?13.03:height*.56
  const ornament=main?3.4:gate?2.56:small?1.98:1.26
  const r=main?.398:gate?.36:small?.225:.32
  const step=main?.45:.34
  const truss=eave*(main?.292:.27)
  const top=z+eave-truss,doorH=(top-z-step)*.91
  const color=main?0xb18279:0xc28a75
  const passage=inner||style==='gate'
  block('base',x,n,z,W+2.5,D+2.5,step,0xffffff,'building',6)
  if(!passage)block('plain',x,n,z+step,W-retreat*2,D-retreat*2,eave-step,0x351c19,'building')
  else{
    // Three through passages, with returns and a lid below the timberwork.
    const lintel=z+step+doorH*.81,deep=D-retreat*2
    block('plain',x,n,lintel,W-retreat*2,deep,z+eave-lintel,0x411d17,'building')
    const a=W/2-retreat,b=deep/2
    quad('plain',[[x-a,n-b,lintel],[x+a,n-b,lintel],[x+a,n+b,lintel],[x-a,n+b,lintel]],0x533524,'building')
  }
  const local=(pt,u,v,h,width,d,H,mat,col)=>{
    const [a,b]=pt(u,v,h),[A,B]=pt(u+width,v+d,h)
    block(mat,a,b,h,Math.abs(A-a),Math.abs(B-b),H,col,'building')
  }
  for(let side=0;side<4;side++){
    const pt=plane(x,n,side),front=side===0,axial=side%2===0
    const span=axial?W:D,outer=(axial?D:W)/2,bays=axial?count:depth
    const closed=!axial&&!small
    const panel=(mat,l,r,b,h,height,col=0xffffff,repeat=1)=>{
      quad(mat,[pt(l,b,h),pt(r,b,h),pt(r,b,h+height),pt(l,b,h+height)],col,'building',repeat)
    }
    const pitch=Array.from({length:bays},(_,i)=>i===Math.floor(bays/2)?1.22:i===0||i===bays-1?.86:1)
    const total=pitch.reduce((a,b)=>a+b)
    const nodes=[-span/2]
    for(const value of pitch)nodes.push(nodes.at(-1)+span*value/total)
    const wide=span/2-retreat
    const wallPos=outer-retreat+.03
    if(!passage||closed){
      panel('plaster',-wide,wide,wallPos,z+step,eave-step,closed?0xb97f78:0x745453,Math.ceil(span/16))
      panel('base',-wide,wide,wallPos+.06,z+step,1.2,0xa79e92,Math.ceil(span/6))
    }
    for(let i=0;i<bays;i++){
      const l=nodes[i],t=nodes[i+1],mid=(t+l)/2,clear=t-l-r*1.47
      const [a,b]=pt(l,outer,0)
      drum('base',a,b,z+step,r*1.49,r*1.4,.23,0xe2dbce,'building',12)
      drum('plain',a,b,z+step+.23,r*1.4,r*1.17,.14,0xc7c0af,'building',12)
      drum('column',a,b,z+step+.37,r,r*.942,top-z-step-.32,color,'building',detail?18:10)
      drum('cuff',a,b,top-.12,r*.99,r*1.1,truss*.59,0xffffff,'building',detail?18:10)
      // https://www.dpm.org.cn/explore/building/236467.html
      // Four central leaves on each face of Jiaotai. Only the two
      // southern flanks have sill windows. Keep the other six solid.
      if(jiaotai&&!front&&i!==1){
        panel('plaster',Math.max(-wide,l),Math.min(wide,t),wallPos+.08,z+step+.45,
          eave-step-.45,0xe0aaa0,.24)
      }else if(jiaotai||(kunning&&axial&&i>0&&i<bays-1)){
        // https://zh.wikipedia.org/wiki/坤宁宫#建筑
        // Both end bays are passages. Looking north, the
        // sixth bay is east of centre. The rear sash layout is inferred.
        const screen=jiaotai&&i===1,boards=kunning&&front&&i===5
        const start=Math.max(-wide,l)+.15,end=Math.min(wide,t)-.15,span=end-start
        const centre=(start+end)/2,floor=z+step,head=floor+.825*doorH,cap=floor+doorH
        const wood=0x862c22,gilt=0xc99146
        const rail=(u,y,width,H,v=.19)=>local(pt,u,wallPos+v,y,width,.22,H,'plain',wood)
        for(const u of [start,end])rail(u,floor,.18,doorH)
        rail(centre,cap-.07,span,.14)
        if(screen||boards){
          panel('plain',start,end,wallPos+.09,floor,doorH,0x201514)
          local(pt,centre,wallPos+.24,floor,span,.49,.13,'base',0xd7c7af)
          rail(centre,head-.03,span,.14)
          panel(boards?'tieLower':'lattice',start,end,wallPos+.15,head+.06,cap-head-.1,
            0xf4ded0,boards?1:4)
          if(screen){
            // The paired central leaves turn clear of a stationary transom.
            // Hinge angles, carved relief and joinery dimensions are fitted.
            const width=span/4,base=floor+.14,H=head-base-.04
            for(let j=0;j<4;j++){
              const low=start+width*j,high=low+width
              const angle=j===1?.98:j===2?-.98:0,pivot=j===2?high:low
              const c=Math.cos(angle),s=Math.sin(angle)
              // Hinge at the outer moulding to clear the adjacent leaf.
              const turn=(u,v,y)=>pt(pivot+(u-pivot)*c-(v-.1)*s,wallPos+.28+(u-pivot)*s+(v-.1)*c,y)
              leaf(shop,turn,low,high,0,base,H,true)
              for(const u of [low,high]){
                const edge=(v,h)=>turn(u,v,base+h)
                quad('plain',[edge(0,0),edge(.09,0),edge(.09,H),edge(0,H)],wood,'building')
              }
            }
          }else{
            // Cinnabar plank leaves, centre joint and paired bronze pulls.
            for(const k of signs){
              const u=centre+k*span/4
              local(pt,u,wallPos+.17,floor+.14,span/2-.026,.13,head-floor-.18,'column',0xeec2a8)
              for(let j=-2;j<=2;j++){
                const seam=u+j*span/12
                panel('plain',seam-.007,seam+.007,wallPos+.24,floor+.15,head-floor-.2,0x69241d)
              }
              const knob=centre+k*.22,y=floor+doorH*.4
              const ring=(a,r)=>pt(knob+Math.sin(a)*r,wallPos+.31,y-.12+Math.cos(a)*r)
              for(let j=0;j<16;j++){
                const a=tau*j/16,b=tau*(j+1)/16
                quad('plain',[ring(a,.085),ring(b,.085),ring(b,.114),ring(a,.114)],gilt,'building')
              }
              local(pt,knob,wallPos+.265,y-.05,.14,.12,.12,'plain',gilt)
            }
          }
        }else{
          const sill=floor+.295*doorH
          panel('plaster',start,end,wallPos+.085,floor+.38,sill-floor-.38,0xe1a592,.3)
          rail(centre,sill-.09,span+.1,.14,.23)
          if(jiaotai){
            panel('lattice',start,end,wallPos+.14,sill,head-sill,0xffffff,4)
            panel('lattice',start,end,wallPos+.15,head,cap-head,0xeadbd0,4)
            for(let j=1;j<4;j++)rail(start+span*j/4,sill,.1,doorH*.705)
            rail(centre,head-.05,span,.13)
            panel('plain',start,end,wallPos+.31,head,.027,gilt)
          }else{
            // Two stacked, separately framed 吊搭窗 sashes. Straight bars
            // stand forward of the paper and the upper sash overlaps the lower.
            const joint=sill+(cap-sill)*.47,bars=Math.round(span/.145)
            for(const [low,high,v] of [[sill,joint,.14],[joint,cap,.195]]){
              panel('plain',start,end,wallPos+v,low,high-low,0x716762)
              for(let j=1;j<bars;j++){
                const u=start+j*span/bars
                local(pt,u,wallPos+v+.032,low,.047,.06,high-low,'plain',0x913427)
              }
            }
            rail(centre,joint-.06,span,.14,.22)
            rail(centre,sill,.105,cap-sill,.235)
          }
        }
      }else if(passage&&axial&&Math.abs(i-Math.floor(bays/2))<=1){
        const a=i===Math.floor(bays/2)?2.24:1.8
        const y=z+step+doorH*.81
        panel('tie',mid-a,mid+a,wallPos+.12,y,doorH*.19)
        if(front)for(const [left,right] of [[l,mid-a],[mid+a,t]]){
          const u=(left+right)/2
          block('plain',x+u,n,z+step,right-left,D-retreat*2+.08,doorH*.81,0x69221a,'building')
          for(const k of signs)block('column',x+u,n+k*wallPos,z+step,right-left,.25,doorH*.81,0xc38976,'building')
        }
      }else if(!closed&&(i>0&&i<bays-1||small)){
        const start=Math.max(-wide,l+.09),end=Math.min(wide,t-.09)
        const doors=main&&i===5?6:4
        for(let j=0;j<doors;j++){
          const low=start+(end-start)*j/doors,high=low+(end-start)/doors
          if(front&&i===Math.floor(bays/2)&&j>0&&j<doors-1){
            panel('plain',low,high,wallPos+.15,z+step,doorH*.79,0x180f0c)
            panel('lattice',low,high,wallPos+.16,z+step+doorH*.79,.21*doorH)
          }else leaf(shop,pt,low,high,wallPos+.18,z+step,doorH,detail&&front)
        }
        local(pt,start,wallPos+.16,z+step,.23,.36,doorH,'plain',0x781e15)
        local(pt,(end+start)/2,wallPos+.18,z+step,end-start,.48,.21,'plain',0x873928)
      }else if(passage&&axial){
        panel('plaster',Math.max(-wide,l),Math.min(wide,t),wallPos,z+step,eave-step,0xa17670)
      }
      const l1=mid-clear/2,r1=mid+clear/2
      panel(gate?'gateTie':'tieLower',l1,r1,outer+.1,top,truss*.244)
      panel('tie',l1,r1,outer+.12,top+truss*.24,truss*.307)
      panel('dougong',l,t,outer-.05,top+truss*.54,truss*.47,0xffffff,1.5)
      if(detail||front)for(const k of signs){
        const shape=[[.01,.02],[.24,.07],[.36,.3],[.6,.48],[.75,.78],[1,1],[.01,1]]
        const p=([u,v],off)=>pt(mid+k*(clear/2-u*clear*.275),outer+off,top-(1-v)*truss*.257)
        for(let a=2;a<shape.length;a++){
          const uv=[shape[0],shape[a-1],shape[a]]
          shop.face('spandrel',uv.map(v=>p(v,.18)),0xffffff,'building',uv)
        }
        for(let a=1;a<shape.length;a++)quad('plain',[p(shape[a-1],-.16),p(shape[a],-.16),p(shape[a],.18),p(shape[a-1],.18)],0x7c5833,'building')
      }
      // Repeated, projecting arms and bearing blocks of the bracket sets.
      if(detail)for(let j=0;j<4;j++){
        const u=l+(t-l)*j/4
        for(let m=0;m<3;m++){
          const y=top+truss*(.565+.115*m)
          local(pt,u,outer+.11+m*.135,y,.42+.22*m,.48+.28*m,.18,'plain',0x244034)
          local(pt,u,outer+.32+m*.25,y+.14,.27,.24,.195,'plain',0x3d5652)
          panel('cuff',u-.122,u+.122,outer+.449+m*.25,y+.135,.185,0xc3bd9d)
        }
      }
    }
    local(pt,0,outer-.65,top+.015,span,1.02,truss-.18,'plain',0x382119)
    if(single)continue
    const b=outer-retreat+.91,len=span-2*retreat+1.8
    const y=z+eave+(upper-eave)*.376,space=z+upper-y
    const repeats=kunning&&!axial?3:bays-2
    panel('tie',-len/2,len/2,b,y,space*.523,0xffffff,repeats)
    panel('dougong',-len/2,len/2,b+.06,y+space*.523,space*.477,0xfffaf5,repeats*1.5)
    if(detail)for(let j=0;j<=(bays-2)*5;j++){
      const u=len*(j/((bays-2)*5)-.5)
      local(pt,u,b+.13,y+space*.61,.34,.19,.35,'dougong',0xfffbf5)
      local(pt,u,b+.21,y+space*.755,.69,.28,.43,'dougong',0xe8dbbd)
      if(j%5===0)local(pt,u,b+.175,y,.46,.36,space*.56,'cuff',0xffffff)
    }
    if(front&&detail)plaque(shop,pt,main?'plaque':'meridian',y-.39,b+1.03,main?3.33:2.58,space+.05)
  }
  if(!single){
    const u=W-2*retreat+1.8,v=D-2*retreat+1.8
    block('plain',x,n,z+eave-.1,u-.05,v-.05,upper-eave+.14,0x39271e,'building')
    palaceRoof(shop,x,n,w,d,z+eave,(upper-eave)*.39,u-.5,v-.5,detail)
  }
  const A=single?w:w-(small?3.33:7.68),B=single?d:d-(small?3.33:7.68)
  const peak=single?eave:upper
  palaceRoof(shop,x,n,A,B,z+peak,height-peak-ornament,small?0:gable?A-B*.59:A*.513,0,detail,small,gable)
}
