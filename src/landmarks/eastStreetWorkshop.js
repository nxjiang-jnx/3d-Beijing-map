import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {signs} from './palaceSurface.js'
import {serviceRoom} from './westMoatSouth.js'

// A compact grey tile range for the courts east of the palace. The
// recorded width is the ridge span, doors face local south. Work in
// metres. Use the existing palace tile and wood surface batches.
const B='building',R='roof',W='wall',stone=0xb7afa3
export function hutongRange(shop,[id,x,n,w,d,yaw,e,rise,bays,doors]){
  if(!e){
    frame(shop,x,n,yaw).block('path',0,0,.069,w,d,0,0xc5beb3,'road',1.314)
    return
  }
  if(!rise)return serviceRoom(shop,x,n,w,d,yaw,e,[0xbab2a4,0xb0aaa0,0xb7b1a7][id%3])
  const f=frame(shop,x,n,yaw),pitch=(w-.632)/bays,front=-d/2+.419
  f.block('base',0,0,.056,w-.172,d-.392,.356,stone,B,1.751)
  f.block('base',0,0,.412,w-.299,d-.834,e-.534,0xa39d94,W,1.897)
  f.block('plain',0,0,e-.328,w-.177,d-.362,.186,0x594d41,B)
  for(let j=0;j<bays;j++){
    const u=(j+.5-bays/2)*pitch,r=Math.min(1.429,pitch*.373),door=doors.includes(j)
    const low=door?.392:1.129,h=e-low-.632
    f.block('door',u,front-.058,low,2*r,.148,h,0x9e8974,B,.983)
    f.block('lattice',u,front-.133,1.348,2*r-.113,.085,e-2.022,0xb1aa98,B,.823)
    for(const k of [-1,0,1])f.block('plain',u+k*r,front-.176,low,.091,.082,h,0x553b2f,B)
    f.block('plain',u,front-.196,low-.056,2*r+.139,.139,.096,0x624838,B)
    if(door)f.block('slab',u,front-.357,.057,2*r+.216,.748,.161,stone,B,1.274)
  }
  pitchRoof(f,w,d,e,e+rise)
}

export function hipTop(f,w,d,e,rise,colour){
  const a=w/2,b=d/2,u=Math.max(0,a-b*.814),tint=colour===0xb76a5c?0x884639:0x52585b
  for(const k of signs){
    const p=(v,t)=>[v*(a-(a-u)*t),b*k*(1-t),e+rise*t]
    const q=(v,t)=>[k*(a-(a-u)*t),v*b*(1-t),e+rise*t]
    for(const [fn,span] of [[p,w],[q,d]]){
      const rows=[]
      for(let j=0;j<=3;j++){
        const t=j/3
        rows.push(signs.map(s=>[fn(s,t),s*(fn===p?a-(a-u)*t:b*(1-t))/2.491,t*b/1.348]))
      }
      f.grid('clay',rows,colour,R)
      f.band('plain',fn(-1,0),fn(1,0),-.212,tint,R)
    }
    for(const s of signs)f.band('plain',p(s,0),p(s,1),.144,tint,R)
  }
  if(u>.12)f.block('plain',0,0,e+rise-.024,u*2+.171,.247,.175,tint,R)
}

export function streetBuilding(shop,x,n,w,d,yaw,levels,e,rise,bays,col,roof=0x777875){
  const f=frame(shop,x,n,yaw),a=w/2,b=d/2,level=(e-.694)/levels
  f.block('base',0,0,.071,w-.334,d-.33,.485,stone,B,1.794)
  f.block('plain',0,0,.556,w-.673,d-.756,e-.674,col,W)
  f.block('plain',0,0,e-.416,w-.278,d-.314,.192,0xd7cdb9,B)
  for(const k of signs){
    const p=(w-.997)/bays,v=k*(b-.347)
    for(let j=0;j<levels;j++){
      const z=.557+j*level
      if(j)f.block('plain',0,v,z-.128,w-.598,.137,.164,0xe1d9c6,B)
      for(let i=0;i<bays;i++){
        const u=(i+.5-bays/2)*p,r=Math.min(1.483,p*.333)
        const door=!j&&k<0&&i===Math.floor(bays/2),lo=door?.453:z+level*.236,hi=z+level*.846
        f.block('plain',u,v,lo,2*r,.119,hi-lo,(i+j)%3?0x49595d:0x5c696a,B)
        for(const s of [-1,0,1])f.block('plain',u+s*r,v+k*.076,lo,.073,.083,hi-lo,0xd9d0bb,B)
        f.block('plain',u,v+k*.088,hi-.471,2*r,.082,.058,0xd9d0bb,B)
        f.block('plain',u,v+k*.094,lo-.087,2*r+.197,.232,.096,0xe1d6c4,B)
        if(door){
          f.block('slab',u,v-.731,.069,2*r+.933,1.454,.384,stone,B,1.332)
          f.block('plain',u,v-.652,hi+.109,2*r+1.196,1.642,.218,0x978772,B)
        }
      }
      for(const s of signs)f.block('plain',k*(a-.269),s*d*.213,z+.841,.149,1.497,level*.503,0x48585c,B)
    }
  }
  if(rise)hipTop(f,w,d,e,rise,roof)
  else{
    f.block('slab',0,0,e-.213,w,d,.254,0xbdb5a8,R,2.224)
    for(const k of signs){
      f.block('plain',k*(a-.102),0,e+.041,.197,d,.411,stone,R)
      f.block('plain',0,k*(b-.106),e+.041,w-.397,.201,.411,stone,R)
    }
  }
  return f
}
