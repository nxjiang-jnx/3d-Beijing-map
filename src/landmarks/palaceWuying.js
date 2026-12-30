import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// Way 43512262 contains both halls AND the three-bay link. Its narrow neck
// spans E=-225.4..-212.7 and N=204..213. Use the ends of the individual
// roof planes, not just the bounding box of the compound.
// https://zh.wikipedia.org/wiki/武英殿
// https://commons.wikimedia.org/wiki/Category:Hall_of_Military_Prowess
// Palace Museum, south elevations and courtyard:
// https://www.dpm.org.cn/explore/building/236500.html
// https://pano.dpm.org.cn/#/panorama?regionId=70&secondAreaId=147&vpId=3542&sphPicId=1943424062764208128
// https://pano.dpm.org.cn/#/panorama?regionId=70&secondAreaId=148&vpId=3528&sphPicId=1943416109185224704
// Front columns 33.4 m apart across five bays (30.4 at the gate).
// Axial offsets, terrace levels, bay widths and all elevations are fitted.
const sides=[-1,1],body='building'

// 武英殿 / 武英門, simplified brush strokes on the blue vertical boards.
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efefdf674091.jpg
function nameboard({block,quad},x,n,top,h,gate){
  const gilt=0xf2c36b,red=0x8c231a
  const plate=(u,v,w,d,off,c)=>block('plain',x+u*h,n-off,top-(v+d)*h,w*h,.085,d*h,c,body)
  plate(0,0,.86,1,0,red)
  for(const s of sides){
    plate(s*.45,.02,.14,.106,.01,red)
    plate(s*.41,.88,.095,.099,.01,red)
  }
  plate(0,.092,.714,.807,.066,gilt)
  plate(0,.104,.69,.783,.081,0x14377e)
  const wu=[[2,1,6,1],[0,4,12,4],[4,4,4,10],[4,7,6,7],[1,6,1,11],[0,11.5,7,10],[7,0,7.7,6,9,10,11,12,12,10],[9,1,11,2.6]]
  const ying=[[0,2,12,2],[3,0,3,4],[9,0,9,4],[2,8,2,5,10,5,10,8],[0,8,12,8],[6,3,6,7,5,9.5,1,12],[6,8,11,12]]
  const dian=[[1,1,6,1,6,3,1,3],[1,1,1,8,0,11],[3,4,3,9],[5,4,5,9],[1,6,6,6],[1,9,6,9],[3,9.5,1.8,12],[4.5,9.5,5.7,11.5],
    [7,5,8,3,8,1,10.5,1,10.5,4,12,4],[7,6,11,6,10,9,6.5,12],[7.5,6,9,9,12,12]]
  const men=[[1,1,1,12],[1,1,5,1,5,6,1,6],[1,3.5,5,3.5],[11,6,7,6,7,1,11,1,11,12,9,11],[7,3.5,11,3.5]]
  for(const [row,lines] of [wu,ying,gate?men:dian].entries())for(const line of lines){
    for(let i=2;i<line.length;i+=2){
      const a=Math.atan2(line[i+1]-line[i-1],line[i]-line[i-2])
      const p=(j,s)=>[x+(line[j]-6-s*.58*Math.sin(a))*h*.016,n-.13,
        top-h*(.153+.253*row+.016*(line[j+1]+s*.58*Math.cos(a)))]
      quad('plain',[p(i-2,1),p(i,1),p(i,-1),p(i-2,-1)],gilt,body)
    }
  }
}

export function buildWuying(shop,ways,skip){
  if(!ways.has(43512262)||!ways.has(40542454))return
  skip.add(43512262)
  skip.add(40542454)
  const {band,block,drum}=shop
  const slab=(x,n,y,w,d,h)=>block('base',x,n,y,w,d,h,0xe4ded2,body,3.7)
  const rail=(a,b)=>balustrade(shop,a,b)
  function stairs(x,end,w,h,ramp=0){
    const count=Math.ceil((h-.13)/.16)
    for(let j=0;j<count;j++){
      const n=end-.38*(count-j-.5),rise=(h-.12)*(j+1)/count
      if(!ramp)slab(x,n,.12,w,.38,rise)
      else for(const s of sides)slab(x+s*(w+ramp)/4,n,.12,(w-ramp)/2,.38,rise)
    }
    if(ramp){
      const edge=(s,t,z=.16+t*(h-.15))=>[x+s*ramp/2,end-.38*count*(1-t),z]
      shop.quad('slab',[edge(-1,0),edge(1,0),edge(1,1),edge(-1,1)],0xe6dcc9,body,1,2)
      for(const s of sides)
        shop.quad('base',[edge(s,0,.083),edge(s,1,.083),edge(s,1),edge(s,0)],0xe3dacb,body)
      band('base',edge(-1,0,.083),edge(1,0,.083),.077,0xe3dacb,body)
    }
    for(const s of sides)rail([x+w*.5*s,end-.38*count,.16],[x+w*.5*s,end,h])
  }
  function build(x,n,w,d,z,eave,rise,style){
    const gate=style==='gate',main=style==='front'
    const ratios=gate?[-.5,-.34,-.142,.142,.34,.5]:[-.5,-.319,-.118,.118,.319,.5]
    const axis=ratios.map(u=>x+w*u)
    const depth=d*.5,y=eave-1.57
    if(main){
      // Recessed waist between projecting upper and lower stone courses.
      slab(x,n,.083,w+2.15,d+2.1,.23)
      slab(x,n,.313,w+1.89,d+1.84,.151)
      slab(x,n,.464,w+1.66,d+1.61,.38)
      slab(x,n,.844,w+1.94,d+1.89,z-.924)
    }else slab(x,n,.09,w+2.12,d+2.05,z-.09)
    block('path',x,n,z-.08,w+2.25,d+2.22,.09,0xf5eee7,body,1.89)
    // Solid gable returns, recessed screens, through passages only at the gate.
    for(const s of sides){
      block('plaster',x+s*(w/2-.36),n,z,.61,d-.45,y-z,0xf1c8b3,'wall')
      block('base',x+s*(w/2-.36),n,z,.7,d-.36,.61,0xd9c9b4,body,3)
      if(gate)block('plaster',axis[s<0?1:4],n,z,.42,d-1.17,y-z,0xedbaad,'wall')
      const front=s===-1&&(main||gate)
      const v=n+s*depth,faceN=v-s*(front?.12:gate?.51:1.07)
      const plane=(mat,a,b,h,top,offset=0,color=0xffffff,rep=1)=>{
        const t=faceN+s*offset
        band(mat,[a,t,h],[b,t,h],top-h,color,body,rep)
      }
      const post=(a,b)=>{
        drum('base',a,b,z,.4,.32,.32,0xe6ded1,body)
        drum('column',a,b,z+.32,.269,.237,y-z-.32,0xc99380,body)
        drum('cuff',a,b,y-.23,.255,.27,.32,0xefe4c7,body)
      }
      for(const u of axis)post(u,v)
      if(front&&gate)for(const u of [axis[2],axis[3]])post(u,n)
      const bays=gate?2:3
      for(let j=1;j<bays;j++)post(x+w*s*.5,n-depth+d*j/bays)
      for(let i=0;i<5;i++){
        const l=axis[i]+.23,r=axis[i+1]-.23
        if(gate&&i>=1&&i<=3){
          // Three openings inside the gate. Red framed panels fill the
          // shoulders of each bay. Leave the paired leaves swung clear.
          if(front){
            const mid=(l+r)/2,half=(r-l)*.198,head=y-(i===2?.54:1.13)
            const gilt=0xc28a45
            block('column',mid,n,head,half*2,.35,y-head,0xd6937f,body)
            for(const k of sides){
              const a=mid+k*half,u=(a+(k<0?l:r))/2,b=(r-l)/2-half+.26
              block('column',u,n,z,b,.35,y-z,0xd6937f,body)
              block('door',a,n+half/2,z,.135,half,head-z,0xd3ae92,body)
              for(const h of [z+.18,z+1.35,z+1.65,y-.23])
                block('plain',u,n-.19,h,b-.42,.04,.036,gilt,body)
              for(const j of sides)for(const [low,H] of [[z+.18,1.17],[z+1.65,y-z-1.88]])
                block('plain',u+j*(b/2-.21),n-.19,low,.036,.04,H,gilt,body)
            }
          }
        }else{
          const entry=i===2
          const paneCount=entry?6:4
          const sill=z+(entry?.12:1.15)
          if(!entry)block('plaster',(l+r)/2,faceN,z,r-l+.36,.46,1.15,0xe7b8aa,'wall')
          plane('plain',l-.23,r+.23,sill,y,-.07,0x321e1b)
          for(let j=0;j<paneCount;j++){
            const a=l+j*(r-l)/paneCount,b=l+(j+1)*(r-l)/paneCount
            // The museum entrance occupies the middle pair of the six
            // leaves. The outside leaves and sill windows have tall grilles.
            if(front&&entry&&(j===2||j===3)){
              plane('plain',a,b,sill,y-.2,.06,0x56707c)
              continue
            }
            const bottom=sill+(entry?1.51:.23)
            plane('door',a,b,sill,bottom,.035,0xc49d87)
            plane('lattice',a+.08,b-.08,bottom,y-(front?.19:.8),.075,0xd8b993)
            if(!front)plane('lattice',a+.07,b-.07,y-.7,y-.12,.085,0xd5b68d)
            plane('plain',a-.04,a+.06,sill,y,.106,0x8f3024)
            plane('plain',a,b,bottom-.052,bottom+.043,.12,0xbf7e32)
          }
          plane(front?'tieLower':'tie',l,r,y-.14,y,.147)
        }
        // One tier of raised arms at Jingsi and two at Wuying. The stepped
        // face projects out over the columns instead of sitting on the wall.
        const spacing=(r-l)/5
        for(let j=0;j<5;j++){
          const u=l+spacing*(j+.5)
          for(let k=0;k<(main?3:2);k++){
            const h=y+.52+k*.218
            block('plain',u,v+s*(.19+k*.13),h,.23,.55+k*.34,.16,0x31594e,body)
            block('plain',u,v+s*(.38+k*.21),h+.14,.64+k*.155,.18,.07,0x35636b,body)
            block('plain',u,v+s*(.47+k*.31),h+.02,.12,.04,.075,0xd6ac63,body)
          }
        }
      }
      for(const [h,H,m,offset] of [[y,.54,'tie',0],[y+.54,.76,'dougong',.14],[y+1.3,.28,'tie',.37]]){
        block(m,x,v+s*offset,h,w+.65,.55,H,0xf1e7cd,body,m==='tie'?6:2.9)
        block(m,x+s*w/2,n,h,.6,d,H,0xf1e7cd,body,3)
      }
    }
    if(main){
      block('plain',x,n-depth-.85,y+.31,1.38,.77,.87,0x62251d,body)
      nameboard(shop,x,n-depth-1.23,y+1.26,1.87,false)
    }
    if(gate){
      block('tie',x,n,y,w,.54,.54,0xf1e7cd,body,5)
      nameboard(shop,x,n-.26,y+.53,1.03,true)
    }
    const W=w+3.58,D=d+(gate?5.3:4.12)
    palaceRoof(shop,x,n,W,D,eave,rise,W-D*.56,0,main?1:0,false,true)
  }
  build(-219,192.26,33.4,20.6,1.14,8.12,6.16,'front')
  build(-218.86,222.72,33.15,14.26,1.14,7.52,5.12,'rear')
  build(-220.47,141.83,30.4,11.7,.94,6.56,4.32,'gate')
  slab(-219,208.76,.12,12.94,14.32,1.02)
  block('plaster',-219,208.76,1.14,11.48,14.08,4.42,0xe4b8a7,'wall')
  for(const s of sides){
    const x=-219+s*5.81
    for(let j=0;j<3;j++){
      const a=202.26+4.32*j
      band('lattice',[x,a+.32,2.33],[x,a+4.04,2.33],2.44,0xdebf98,body,3)
      block('column',x,a,1.14,.29,.29,4.53,0xc38b7f,body)
    }
    const p=[[x+s*.55,201.4,5.52],[x+s*.55,216.22,5.52],[-219,216.22,8.37],[-219,201.4,8.37]]
    shop.quad('glaze',p,0xf2dfb7,'roof',5,4)
  }
  block('ridge',-219,208.81,8.3,.41,14.82,.34,0xffedc6,'roof',2.8)
  slab(-219,178.35,.12,17.5,6.28,1.02)
  stairs(-219,175.21,6.81,1.14)
  // The gate has three independent stair flights. Only the middle one
  // has a stone ramp between the two narrow runs of treads.
  stairs(-220.47,134.95,4.96,.94,2.46)
  const axis=[[-223.25,148.68],[-217.69,148.68],[-216.15,172.55],[-221.85,172.55]]
  shop.horizontal('path',axis,.195,0xe9e3d9,'building',1.2)
  for(const s of sides){
    rail([-219+s*8.56,181.08,1.14],[-219+s*8.56,175.43,1.14])
    rail([-219+s*8.56,175.43,1.14],[-219+s*3.42,175.43,1.14])
    stairs(-220.47+s*7.32,134.95,3.24,.94)
    rail([-220.47+s*2.48,134.95,.94],[-220.47+s*5.7,134.95,.94])
    rail([-220.47+s*8.94,134.95,.94],[-220.47+s*15.97,134.95,.94])
    rail([-220.47+s*2.78,150.2,.16],[-219+s*2.85,172.55,.16])
  }
  for(let j=0;j<5;j++)slab(-220.47,148.74+j*.36,.12,6.45,.37,.82-j*.16)
}
