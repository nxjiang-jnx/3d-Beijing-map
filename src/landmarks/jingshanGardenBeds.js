// Ground, parterre and clipped box hedges shared by the two gardens.
import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

export function hedge(g,x,n,l,d,H,a=0,flower=false){
  const f=frame(g,x,n,a),s=.13,t=H-.094,mat=flower?'peony':'hedge'
  const edge=Math.min(d*.23,.142)
  const pt=(i,k,b,z)=>[i*(l*.5-b),k*(d*.5-b),z]
  for(const k of signs){
    f.quad('hedge',[pt(-1,k,0,s),pt(1,k,0,s),pt(1,k,0,t),pt(-1,k,0,t)],0xb7c1ad,'ground',l/2.34,H/1.99)
    f.quad(mat,[pt(-1,k,0,t),pt(1,k,0,t),pt(1,k,edge,H),pt(-1,k,edge,H)],0xdee2b6,'ground',l/2.34,.087)
    f.quad('hedge',[pt(k,-1,0,s),pt(k,1,0,s),pt(k,1,0,t),pt(k,-1,0,t)],0xbbc6a0,'ground',d/2.25,H/2)
    f.quad(mat,[pt(k,-1,0,t),pt(k,1,0,t),pt(k,1,edge,H),pt(k,-1,edge,H)],0xd8e0b9,'ground',d/2.34,.099)
  }
  f.quad(mat,[pt(-1,-1,edge,H),pt(1,-1,edge,H),pt(1,1,edge,H),pt(-1,1,edge,H)],0xf4f0d7,'ground',l/2.44,d/2.44)
}
export function bed(g,x,n,w,d,h,kind=0){
  const a=w/2,b=d/2,f=frame(g,x,n,0)
  f.block('base',0,0,.129,w+.067,d+.067,.148,0xaba797,'ground',.83)
  f.block('grass',0,0,.257,w-.26,d-.26,.064,0x859254,'ground')
  for(const k of signs){
    hedge(f,k*(a-.496),0,d-.418,.581,h,Math.PI/2)
    hedge(f,0,k*(b-.513),w-1.65,.568,h-.027)
  }
  const cols=Math.max(1,Math.round((w-2.111)/2.84))
  const rows=Math.max(1,Math.round((d-1.89)/2.618))
  const sx=(w-1.964)/cols,sy=(d-1.96)/rows
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const u=sx*(i+.5-cols/2),v=sy*(j+.5-rows/2)
    if(kind===2&&j===Math.floor(rows/2))continue
    const r=Math.sin((i+.54)*91.5+(j+.711)*21.25+n*.498)
    hedge(f,u+r*.044,v+.051*r,sx-.286+.044*r,sy-.267+.037*r,h+.112+r*.073,.051*r,kind!==1)
  }
}

export function edgeWall(shop,a,b,H,c=0xa74936){
  const dx=b[0]-a[0],dn=b[1]-a[1],length=Math.hypot(dx,dn)
  const f=frame(shop,a[0]+dx/2,a[1]+dn/2,Math.atan2(dn,dx))
  f.block('base',0,0,.093,length,.728,.546,0xa59b8e,'wall',1.86)
  f.block('plaster',0,0,.636,length,.582,H-.969,c,'wall')
  f.block('plain',0,0,H-.339,length,.803,.154,0x635548,'wall')
  for(const k of signs)f.quad('liuli',[[-length/2,k*.472,H-.198],[length/2,k*.472,H-.198],
    [length/2,0,H+.037],[-length/2,0,H+.037]],0xd4a958,'roof',length/2.17,.96)
  f.block('plain',0,0,H+.014,length,.14,.114,0xad8341,'roof')
}

export function apron(g,x,n,w,d,z=.132,c=0xd1c5b2){
  g.block('court',x,n,.084,w,d,z-.084,c,'ground',1.356)
}
