import {line} from './wfUnion.js'

export const ids=[1052,1057]

// Batch rings run NE, NW, SW, SE. Preserve both surveyed edge directions.
// Grey hips are tagged; neither seasonal fit fixes the ridge. Pitch, bay
// spacing, stairs and finishes below are estimates, not facade observations.
function slope(shop,a,b,r,s,tone){
  const edge=line(shop,a,b)
  const uv=([x,z,y])=>{
    const dx=x-a[0],dz=z-a[1]
    const u=(dx*(b[0]-a[0])+dz*(b[1]-a[1]))/edge.l
    return [u,Math.sqrt(Math.max(0,dx*dx+dz*dz-u*u)+(y-a[2])**2)]
  }
  const pts=r===s?[a,b,r]:[a,b,s,r]
  shop.face('panTiles',pts,tone,'roof',pts.map(uv))
  const {p,l}=line(shop,a,r)
  shop.face('metal',[p(0,-.075,a[2]+.035),p(0,.075,a[2]+.035),
    p(l,.075,r[2]+.035),p(l,-.075,r[2]+.035)],0x575e62,'roof',.15,l)
}

function northRange(shop,{ring,h,rgb}){
  const e=h-2.2, tile=rgb.reduce((n,c)=>256*n+c,0)
  const [a,b,c,d]=ring.map(v=>[...v,e])
  const axis=line(shop,line(shop,b,c).p(5.35,0,e),line(shop,a,d).p(5.35,0,e))
  const west=axis.p(5.35,0,h-.16),east=axis.p(axis.l-5.35,0,h-.16)
  slope(shop,a,b,east,west,tile)
  slope(shop,b,c,west,west,tile)
  slope(shop,c,d,west,east,tile)
  slope(shop,d,a,east,east,tile)
  axis.box('metal',axis.l/2,0,h-.19,axis.l-10.5,.31,.19,0x52595f,'roof')

  // Four stair groups, each flanked by paired rooms on the north.
  ring.forEach((v,i)=>{
    const {l,pane,box}=line(shop,v,ring[(i+1)%4],-1)
    pane('concrete',l/2,0,.06,l,e-.06,0xbfb3a5)
    pane('concrete',l/2,.021,.06,l,.55,0x85827d)
    box('concrete',l/2,0,e-.32,l,.34,.23,0xd4cbbd)
    box('metal',l/2,0,e-.09,l,.39,.09,0x61676b,'roof')
    const count=i%2?1:i===0?20:24, bay=l/count
    for(let j=0;j<count;j++){
      const u=(j+.5)*bay, stair=i===0&&j%5===2
      if(stair){
        pane('concrete',u,.028,.1,2.55,e-.55,0xa4998e)
        pane('glass',u,.06,.14,1.78,2.32,0x333f42)
        box('concrete',u,.55,2.54,2.7,1.18,.17,0xd0cac0)
      }
      for(let f=stair?1:0;f<5;f++){
        const y=.91+f*e/5-(stair?.62:0), w=stair?1.08:i%2?1.25:i===2?2.18:1.86
        pane('plain',u,.045,y-.08,w+.18,1.68,0xdad4c9)
        pane('glass',u,.064,y,w,1.52,0x46565f)
        pane('metal',u,.081,y,.065,1.52,0xbcbdb6)
        pane('metal',u,.082,y+1.13,w,.055,0xbcbdb6)
      }
    }
  })
}

function southRange(shop,{ring,h,rgb}){
  const e=h-1.83, tile=rgb.reduce((n,c)=>256*n+c,0)
  const [ne,nw,sw,se]=ring.map(v=>[...v,e])
  // Tapered east return: derive ridge ends from opposite long edges.
  const n=line(shop,nw,ne),s=line(shop,sw,se)
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,h-.13]
  const left=mid(n.p(5.1,0,e),s.p(5.1,0,e))
  const right=mid(n.p(n.l-5.1,0,e),s.p(s.l-5.1,0,e))
  slope(shop,sw,se,left,right,tile)
  slope(shop,se,ne,right,right,tile)
  slope(shop,ne,nw,right,left,tile)
  slope(shop,nw,sw,left,left,tile)
  const ridge=line(shop,left,right)
  ridge.box('metal',ridge.l/2,0,h-.17,ridge.l+.16,.24,.17,0x696e71,'roof')

  for(const [from,to] of [[ne,nw],[nw,sw],[sw,se],[se,ne]]){
    const {l,pane,box}=line(shop,from,to,-1)
    pane('hutongBrick',l/2,0,.06,l,e-.06,0xb5ada1)
    box('concrete',l/2,0,.06,l,.13,.44,0x858683)
    box('metal',l/2,0,e-.19,l,.32,.19,0x62696b,'roof')
    if(from===nw||from===se){
      for(const x of [1.9,l-1.9])for(let f=0;f<5;f++)
        pane('glass',x,.03,1.24+f*2.89,.85,1.12,0x526064)
      continue
    }
    const front=from===sw, unit=l/5
    for(let f=0;f<5;f++){
      const base=.13+f*2.89
      if(f)box('concrete',l/2,.035,base-.13,l,.15,.14,0xcac6bb)
      for(let k=0;k<5;k++){
        const center=(k+.5)*unit
        if(front&&!f){
          pane('metal',center,.035,base,2.1,2.33,0x555954)
          pane('glass',center,.052,base+.15,1.74,1.92,0x303e42)
          box('concrete',center,.47,base+2.38,2.62,1.05,.14,0xcfcac0)
        }else pane('glass',center,.03,base+.94,front?1.18:1.56,1.35,0x526167)
        for(const offset of [-.38,-.16,.16,.38]){
          const u=center+unit*offset,w=front?2.28:1.77,y=base+.76
          pane('plain',u,.025,y-.07,w+.14,1.73,0xd4cfc4)
          pane('glass',u,.045,y,w,1.58,0x485a60)
          for(const t of [-.2,.2])pane('metal',u+t*w,.063,y,.055,1.58,0xc4c6be)
          if(front)box('concrete',u,.08,y-.1,w+.19,.23,.09,0xc6c3b9)
        }
      }
    }
  }
}

export function replace(shop,row){
  if(row.index===1052)northRange(shop,row)
  else if(row.index===1057)southRange(shop,row)
  else return false
  return true
}
