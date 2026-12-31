import {replace as individual} from './northXidanIndividual.js'
import {apmShop} from './apmSurface.js'
import {lots} from './xidanCourtsBatchData.js'
export {views,modeled} from './xidanCourtsBatchLinks.js'

// No ownership rectangles: keep the lanes, trees and unmodelled neighbours.
// Radius in metres for main.js's per-footprint visibility spheres.
export const radius=25
const rings=lots.map(row=>{
  const dm=row[7],points=[]
  for(let i=0;i<dm.length;i+=2)points.push([dm[i]/10,dm[i+1]/10])
  return points
})
export const bounds=rings.map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
const len=([x,z],[u,v])=>Math.hypot(u-x,v-z)
const at=([x,z],h)=>[x,z,h]
const mid=([x,z],[u,v])=>[(x+u)/2,(z+v)/2]
const roof='roof',wall='building'

// Midline is a modelling convention, NOT a surveyed roof-fit ridge.
// Keep the crest inside the source height; close both gables on the source edges.
function pitched(g,[a,b,c,d],h,e,tint){
  const l=mid(a,d),r=mid(b,c),crest=h-.105
  for(const [u,v,s,t] of [[a,b,r,l],[c,d,l,r]]){
    const w=len(u,v),slope=Math.hypot(len(v,s),crest-e)
    g.face('panTiles',[at(u,e),at(v,e),at(s,crest),at(t,crest)],tint,roof,w,slope)
    const lip=([x,z])=>[x-(v[1]-u[1])*.034/w,z+(v[0]-u[0])*.034/w,e-.115]
    g.band('plain',lip(u),lip(v),.115,0x504d47,roof)
  }
  for(const [u,v,m] of [[b,c,r],[d,a,l]])
    g.face('hutongBrick',[at(u,e),at(v,e),at(m,crest)],0xaca395,wall,len(u,v),crest-e)
  // Small triangular ridge cap, without a projecting box across the party wall.
  for(const side of [-1,1]){
    const dx=(r[1]-l[1])*.105*side/len(l,r),dz=(l[0]-r[0])*.105*side/len(l,r)
    const foot=([x,z])=>[x+dx,z+dz,crest-.06]
    g.face('plain',[foot(l),foot(r),at(r,h),at(l,h)],0x645f58,roof)
  }
}

// Bay rhythm, door location, courses and finishes are estimates. Avoid doors
// and glazing on party walls; the source mask tests the central 80% of each edge.
function elevation(g,a,b,e,low,open,entry,paint){
  const w=len(a,b),dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w
  const p=(x,y,d)=>[a[0]+dx*x-dz*d,a[1]+dz*x+dx*d,y]
  const strip=(x,y,width,height,d,col)=>g.band('plain',p(x,y,d),p(x+width,y,d),height,col)
  g.band(low?'hutongBrick':'stone',at(a,.02),at(b,.02),e-.02,paint,wall,w,e)
  if(!open)return
  strip(.04,.04,w-.08,.31,.014,0x766f64)
  const floors=low?1:Math.max(1,Math.round(e/3.18)),step=(e-.32)/floors
  const bays=Math.max(1,Math.round((w-.54)/(low?2.53:3.37))),bay=(w-.54)/bays
  for(let i=0;i<floors;i++){
    if(i)strip(.04,.19+i*step,w-.08,.116,.045,0xbcb4a4)
    for(let j=0;j<bays;j++){
      const door=entry&&!i&&j===Math.floor(bays/2)
      const width=Math.min(door?1.69:2.29,bay*(door?.76:.65)),x=.27+bay*(j+.5)-width/2
      const y=door?.09:.17+i*step+Math.min(.85,step*.285)
      const height=door?Math.min(2.38,e-.36)-y:Math.min(1.84,step*.55)
      strip(x,y,width,height,.036,low?0x514337:0x827e73)
      strip(x+.07,y+.08,width-.14,height-.15,.055,door?0x48382e:low?0x536062:0x526774)
      strip(x+width/2-.026,y+.04,.052,height-.08,.064,low?0x655044:0xb8b6ac)
      if(!door)strip(x-.05,y-.074,width+.1,.082,.086,0xc0b9a9)
      if(low||door)strip(x,y+height*.73,width,.053,.071,0x665448)
    }
  }
}

export function build(ctx){
  const g=apmShop(ctx,(x,z,y)=>[x,y,z])
  lots.forEach(([,h,,form,[r,bg,b],,mask],k)=>{
    if(individual(g,lots[k]))return
    const ring=rings[k],low=form!=='deck',fold=form==='fold'
    const rise=fold?Math.min(1.51,h-2.52,.208*len(ring[1],ring[2])):low?.105:.265
    const e=h-rise,tint=r*65536+bg*256+b
    const paint=low?(bg<124?0xada498:0xbeb6a8):(r>b+4?0xd2c3ac:0xcecbc1)
    if(fold)pitched(g,ring,h,e,tint)
    else g.cap('dustCover',ring,e,tint)
    let front=-1,score=0
    for(let i=0;i<ring.length;i++)if(mask&(1<<i)){
      const a=ring[i],b=ring[(i+1)%ring.length],value=len(a,b)+.42*(b[0]-a[0])
      if(value>score){score=value;front=i}
    }
    ring.forEach((a,i)=>{
      const b=ring[(i+1)%ring.length]
      elevation(g,a,b,e,low,mask&(1<<i),front===i,paint)
      if(!fold){
        const w=len(a,b),dx=(b[1]-a[1])*.115/w,dz=(a[0]-b[0])*.115/w
        const inside=([x,z])=>[x+dx,z+dz,h]
        g.band('plain',at(a,e),at(b,e),rise,low?0x736e67:paint,roof)
        g.face('plain',[at(a,h),at(b,h),inside(b),inside(a)],0xa9a69e,roof)
        g.band('plain',at(inside(b),e),at(inside(a),e),rise,0x85837c,roof)
      }
    })
  })
  g.finish()
}
