import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {signs} from './palaceSurface.js'
import {serviceRoom} from './westMoatSouth.js'

// A compact grey tile range for the courts east of the palace. The
// recorded width is the ridge span, doors face local south. Work in
// metres. Use the existing palace tile and wood surface batches.
const B='building',R='roof',W='wall',stone=0xb7afa3
// Match brick coursing across long walls and returns, including sloped
// lots. A texture repeat spans eight stretchers by twenty-four courses.
export function masonry(f,x,y,z,w,d,h,tint){
  const a=w/2,b=d/2
  for(const k of signs){
    const p=(u,v,t)=>[x+u,y+v,z+t],s=2.016
    f.quad('eastMasonry',[p(-a,k*b,0),p(a,k*b,0),p(a,k*b,h),p(-a,k*b,h)],tint,W,w/s,h/s,x/s,z/s)
    f.quad('eastMasonry',[p(k*a,-b,0),p(k*a,b,0),p(k*a,b,h),p(k*a,-b,h)],tint,W,d/s,h/s,y/s,z/s)
  }
  f.block('plain',x,y,z+h,w,d,0,tint,W)
}

export function hutongRange(shop,[id,x,n,w,d,yaw,e,rise,bays,doors]){
  // Open features keep the underlying lane or court material.
  if(!e)return
  if(!rise){
    const f=frame(shop,x,n,yaw),v=d/2
    serviceRoom(shop,x,n,w,d,yaw,e,[0x8c8b86,0xb3aaa0,0x939b9b,0x8b8780,0xaca595][id%5])
    if(w>6.09){
      const m=w*.264
      f.block('plain',m,0,e+.13,1.946,Math.min(1.628,d*.68),.227,0x575f62,R)
      f.block('plain',m,0,e+.357,1.789,Math.min(1.496,d*.62),.091,0x879598,R)
      f.block('plain',m,0,e+.448,.058,Math.min(1.496,d*.62),.047,0xc2bdae,R)
    }
    f.block('plain',-w*.418,v,.225,.102,.125,e-.312,0x746e67,B)
    f.block('plain',0,v-.101,1.474,w*.412,.107,.547,0x515755,B)
    f.block('plain',0,v-.016,1.384,w*.412+.251,.199,.091,0x79766d,B)
    if(w>4.17&&id%3===1)cooler(f,-w*.314,v+.105,1.658,1)
    return
  }
  const f=frame(shop,x,n,yaw),pitch=(w-.632)/bays,front=-d/2+.419
  f.block('base',0,0,.056,w-.172,d-.392,.356,stone,B,1.751)
  masonry(f,0,0,.412,w-.299,d-.834,e-.534,[0xb7afa6,0x9b9a92,0xa49f9b,0xc7c4b7,0xaaaaa8][id%5])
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
  if(w>5.36){
    const v=d/2-.407
    f.block('plain',w*.403,v,.407,.106,.145,e-.771,0x766f67,B)
    f.block('plain',0,v+.046,.921,w-.343,.117,.097,0x807768,W)
    const span=w>10?2:1
    for(let j=0;j<span;j++){
      const u=(j+.5-span/2)*w*.349,h=e-1.266
      f.block('plain',u,v,h,1.312,.132,.643,0x37484b,B)
      f.block('plain',u,v+.085,h,.071,.079,.643,0x644536,B)
      f.block('plain',u,v+.108,h-.104,1.572,.25,.109,0x746f67,B)
    }
  }
  pitchRoof({...f,grid:(mat,rows)=>f.grid('clay',rows,id%3?0x626467:0x6c6b68,R)},w,d,e,e+rise)
}

export function brickScreen(shop,x,y,u,v,h=2.473){
  const f=frame(shop,(x+u)/2,(y+v)/2,Math.atan2(v-y,u-x)),w=Math.hypot(u-x,v-y)
  masonry(f,0,0,.057,w,.334,h-.057,0xa7a39d)
  f.block('plain',0,0,h,w+.073,.486,.126,0x565752,W)
  f.block('plain',0,0,h+.126,w+.052,.272,.088,0x494a47,W)
  f.block('base',0,0,.051,w,.441,.491,0x656361,W,1.634)
  const spans=Math.ceil(w/7.86)
  for(let i=0;i<=spans;i++)f.block('base',(i/spans-.5)*w,0,.062,.482,.433,h+.064,0x8b8880,W,1.587)
}

function cooler(f,x,y,z,k){
  f.block('plain',x,y,z,.837,.393,.538,0xd6ceb9,B)
  f.block('plain',x-.075,y+k*.207,z+.054,.552,.062,.432,0x676a65,B)
  for(let j=0;j<3;j++)f.block('plain',x-.075,y+k*.247,z+.152+j*.109,.577,.038,.034,0xb1ab99,B)
  f.block('plain',x,y,z-.051,.978,.471,.063,0x645d56,B)
}

// Enclosed balconies, security grilles, downpipes and window units.
// Storeys, stacks of bays and colours are specified by each building.
export function dwelling(f,w,d,e,levels,bays,balconies,pipes,units,skirt,rail=0xcac6b7){
  const p=(w-.997)/bays,h=(e-.694)/levels
  for(const k of signs){
    const v=k*(d/2-.191)
    f.block('plain',0,v-k*.149,.14,w-.681,.127,.724,skirt,B)
    for(const i of pipes){
      const u=(i-bays/2)*p
      f.block('plain',u,v,.339,.123,.145,e-.507,rail,B)
      for(let j=0;j<levels;j++)f.block('plain',u,v,.591+j*h,.211,.184,.096,0x74736e,B)
    }
    for(let i=0;i<bays;i++){
      const u=(i+.5-bays/2)*p,bay=k<0&&balconies.includes(i),entry=k<0&&i===Math.floor(bays/2)
      if(!entry){
        const a=Math.min(1.445,p*.337)
        for(let j=-4;j<=4;j++)f.block('plain',u+j*a*.221,v,.585+h*.227,.042,.051,h*.603,rail,B)
        f.block('plain',u,v,.585+h*.477,2*a,.061,.048,rail,B)
      }
      if(bay)for(let j=1;j<levels;j++){
        const z=.456+j*h,r=p*.441,b=v+k*1.077
        f.block('plain',u,v+k*.511,z,r*2,1.249,.196,skirt,B)
        f.block('plain',u,v+k*.521,z+.196,r*2-.131,1.137,.729,rail,B)
        f.block('plain',u,v+k*.521,z+.925,r*2-.181,1.102,h-1.097,0x758487,B)
        for(let t=-2;t<=2;t++)f.block('plain',u+t*(r-.087)/2,b,z+.925,.061,.071,h-1.014,rail,B)
        f.block('plain',u,b,z+h-.491,2*r,.075,.071,rail,B)
        f.block('plain',u,v+k*.549,z+h-.172,r*2+.082,1.343,.177,rail,B)
      }
    }
    for(const [i,floors]of units){
      if(k<0&&balconies.includes(i))continue
      const u=(i+.5-bays/2)*p
      for(const j of floors){
        const z=.683+h*j
        cooler(f,u+(k<0?.832:-.832),v+k*.176,z,k)
        f.block('plain',u+k*1.239,v,z+.329,.057,.089,.511,0x757269,B)
      }
    }
  }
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
  f.block('lime',0,0,.556,w-.673,d-.756,e-.674,col,W)
  f.block('plain',0,0,e-.416,w-.278,d-.314,.192,0xd7cdb9,B)
  for(const k of signs){
    const p=(w-.997)/bays,v=k*(b-.347)
    for(let j=0;j<levels;j++){
      const z=.557+j*level
      if(j)f.block('plain',0,v,z-.128,w-.598,.137,.164,0xe1d9c6,B)
      for(let i=0;i<bays;i++){
        const u=(i+.5-bays/2)*p,r=Math.min(1.483,p*.333)
        const door=!j&&k<0&&i===Math.floor(bays/2),lo=door?.453:z+level*.236,hi=z+level*.846
        f.block('houGlass',u,v,lo,2*r,.119,hi-lo,(i+j)%3?0xacb8be:0xc4c8c6,B,1.745)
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
