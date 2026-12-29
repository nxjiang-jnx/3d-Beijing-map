import {signs} from './palaceSurface.js'

// Metres east, north, up. The two vaults have slightly pointed crowns.
// Each spring, archivolt, reveal and the intrados use the same profile.
const brick=0x757271, ash=0x636263, marble=0xe3dfd4, curb=0xbdb3a1
const courses=[0,.13,.32,.49,.68,.84]
function vault({face,block},W,south,north,height,r,spring,batter,spur=0){
  const crown=(i,R)=>{
    const a=i*Math.PI/36
    return [-R*Math.cos(a),spring+R*Math.sin(a)+.43*(1-Math.abs(Math.cos(a)))]
  }
  const edge=(k,y)=>k*((k>0?north:south)-batter*y/height)
  const across=(x,y,t)=>{
    const a=edge(-1,y),b=spur||edge(1,y)
    return [x,a+(b-a)*t,y]
  }
  const tunnel=(x,y,X,Y)=>{
    for(const k of signs)for(const [a,b,col] of [[0,.04,0x625e58],[.04,.12,0x44403c],[.12,.5,0x282421]]){
      const u=k<0?a:1-a,v=k<0?b:1-b
      face('wall',col,[across(x,y,u),across(x,y,v),across(X,Y,v),across(X,Y,u)])
    }
  }
  for(const k of signs){
    const projection=k===1&&spur
    const pt=(x,y,off=0)=>[x,(projection||edge(k,y))+k*off,y]
    const outer=r+courses.at(-1)
    for(const j of signs){
      const end=y=>j*(W-batter*y/height)
      const stop=y=>projection?j*6.54:end(y)
      const band=(low,high,key,col,off)=>face(key,col,[
        pt(j*outer,low,off),pt(stop(low),low,off),pt(stop(high),high,off),pt(j*outer,high,off)
      ])
      band(0,.59,'stone',curb,.045)
      band(.59,.81,'stone',0x9b9185,.04)
      band(.81,height,'wall',brick,0)
      face('wall',brick,[pt(j*r,0),pt(j*outer,0),pt(j*outer,spring),pt(j*r,spring)])
      if(k===1)tunnel(j*r,.03,j*r,spring)
      const endPt=(side,y)=>[end(y),edge(side,y),y]
      if(k===1)face('wall',brick,[endPt(-1,0),endPt(1,0),endPt(1,height),endPt(-1,height)])
      if(projection){
        const b=y=>[j*6.54,edge(1,y),y]
        face('wall',brick,[b(0),endPt(1,0),endPt(1,height),b(height)])
        face('wall',brick,[pt(j*6.54,0),b(0),b(height),pt(j*6.54,height)])
      }
    }
    for(let i=0;i<36;i++){
      const [l,y]=crown(i,outer),[u,Y]=crown(i+1,outer)
      face('wall',brick,[pt(l,y),pt(u,Y),pt(u,height),pt(l,height)])
      for(let t=1;t<courses.length;t++){
        const p=(j,v)=>pt(...crown(j,r+courses[v]),.018+.01*(v%2))
        const tone=[0x959185,0x85837f,0x817c74,0x8c897f,0x7a756e][(i*3+t)%5]
        face('wall',tone,[p(i,t-1),p(i+1,t-1),p(i+1,t),p(i,t)])
      }
      if(k===1)tunnel(...crown(i,r),...crown(i+1,r))
    }
  }
  const length=(spur||north)+south,mid=length/2-south
  for(const k of signs){
    block('stone',0x958e80,k*(r-.08),mid,0,.16,length,.42)
    block('timber',0x746e62,k*(r-.1),mid,.42,.18,length,.08)
  }
  block('paving',0xbdb4a4,0,mid,.128,r*2,length+1,0)
  block('stone',curb,0,(north-south)/2,height-.14,2*(W-batter)+.26,north+south-2*batter+.26,.14)
  block('paving',0x9f9993,0,(north-south)/2,height+.005,2*(W-batter),north+south-2*batter,0)
}

// Openwork stone panels follow the landings and both sloping runs.
export function railing(shop,x,n,X,N,y,Y=y,wood=false){
  const {block,face}=shop,along=Math.abs(x-X)>Math.abs(n-N)
  const span=Math.hypot(X-x,N-n),count=Math.ceil(span/(wood?2:2.3))
  const post=wood?.14:.24,col=wood?0x792e20:marble
  const p=(t,b,h)=>[x+(X-x)*t+(along?0:b),n+(N-n)*t+(along?b:0),y+(Y-y)*t+h]
  for(let j=0;j<=count;j++){
    const [u,v,h]=p(j/count,0,0)
    block('timber',col,u,v,h,post,post,wood?1.01:1.15)
    block('timber',wood?0xc18e57:marble,u,v,h+(wood?.98:1.12),post*1.12,post*1.12,.096)
    if(j<count&&!wood){
      const [a,b,c]=p((j+.5)/count,0,0)
      block('timber',marble,a,b,c+.24,.18,.18,.54)
    }
  }
  const w=wood?.058:.102
  for(const [off,h] of wood?[[.18,.12],[.4,.078],[.84,.1]]:[[.02,.26],[.28,.09],[.71,.21]]){
    for(const k of signs)face('timber',col,[p(0,k*w,off),p(1,k*w,off),p(1,k*w,off+h),p(0,k*w,off+h)])
    face('timber',col,[p(0,-w,off+h),p(1,-w,off+h),p(1,w,off+h),p(0,w,off+h)])
  }
}

function flight(shop,a,b,n,width,y,Y,count){
  const step=(b-a)/count
  for(let j=0;j<count;j++){
    const h=y+(Y-y)*(j+1)/count
    shop.block('wall',brick,a+step*(j+.5),n,0,Math.abs(step),width,h-.11)
    shop.block('stone',curb,a+step*(j+.5),n,h-.11,Math.abs(step)+.018,width+.06,.11)
  }
  railing(shop,a,n+width/2,b,n+width/2,y,Y)
}

// East and west returns in Commons 178135111, 158612254 and 175659448.
// A raised central bay projects north. The lower flanks extend to the OSM
// ends, with a narrower raised parapet along the south elevation.
export function cityBase(shop){
  const {block,face}=shop
  vault(shop,26.1,15.45,16,14.7,3.18,3.22,1.1)
  for(const k of signs){
    block('wall',brick,k*39.94,-.22,0,29.87,20.85,11.43)
    block('paving',0xc4bdb3,k*39.95,-.22,11.452,29.78,20.83,0)
    block('stone',curb,k*40.39,-.22,0,29.1,20.97,.76)
    block('wall',brick,k*52.29,-.25,11.42,5.23,20.94,.72)
    block('wall',ash,k*54.51,-.25,12.14,.76,21.08,.21)
    block('wall',brick,k*39.65,9.99,11.42,29,.75,.69)
    block('stone',curb,k*39.65,10.03,12.11,29,.79,.12)
    // Flared corners of the southern apron and projecting brick coping.
    const edge=(u,y)=>[k*(u-1.1*y/14.7),-15.45+1.1*y/14.7,y]
    const a=14.7
    for(const [lo,hi,key,tone] of [[0,.81,'stone',curb],[.81,13.7,'wall',brick],
      [13.7,13.88,'stone',curb],[13.88,a,'wall',ash]]){
      face(key,tone,[edge(26.1,lo),edge(42,lo),edge(42,hi),edge(26.1,hi)])
    }
    const back=(u,y)=>[k*(u-1.1*y/a),-9.7,y]
    face('wall',brick,[edge(42,0),back(42,0),back(42,a),edge(42,a)])
    face('wall',brick,[back(26.1,11.41),back(42,11.41),back(42,a),back(26.1,a)])
    face('paving',0x908c83,[edge(26.1,a),edge(42,a),back(42,a),back(26.1,a)])
    block('wall',ash,k*32.86,-14.18,14.68,16.18,.68,.22)
    for(const sign of signs)block('wall',ash,k*24.82,sign*11.9,14.7,.56,5.45,.22)
    // The northern return rises in steps to the terrace.
    for(let i=0;i<15;i++){
      const h=3.27*(i+1)/15
      block('wall',brick,k*(32.25-i*.5),.14,11.43,.5,17.9,h)
    }
    railing(shop,k*32.5,9.12,k*25,9.12,11.48,14.7,true)
  }
  for(const n of [-14.16,14.72]){
    const span=n<0?40.9:25
    block('wall',ash,0,n,14.69,span*2,.6,.28)
    block('timber',0x5b4f46,0,n,15.54,span*2,.057,.063)
    for(let j=-span;j<=span;j+=1.57)block('timber',0x645446,j,n,14.94,.054,.054,.62)
  }
  for(const k of signs){
    const n=k<0?-14.49:15.04
    block('stone',0xf1eae3,0,n,13.69,50.49,.22,.17)
    block('wall',ash,0,n,13.88,50.18,.13,.81)
  }
}

// 1915 stone balconies, stepped access and western-style escutcheons.
// South elevation 178141291, north 42906355, side 346469.
export function arrowBase(shop){
  const {block,face}=shop
  vault(shop,22.7,17.62,12.66,12,3.14,3.24,1.16,16.5)
  for(const k of signs){
    const side=(n,y)=>[k*(30.1-2.1*y/12),n,y]
    const inside=(n,y)=>[k*21.4,n,y]
    for(const [lo,hi,key,col] of [[0,.73,'stone',curb],[.73,11.81,'wall',brick]]){
      face(key,col,[side(-5.3,lo),side(11.5,lo),side(11.5,hi),side(-5.3,hi)])
      for(const n of [-5.3,11.5])face(key,col,[inside(n,lo),side(n,lo),side(n,hi),inside(n,hi)])
    }
    block('stone',curb,k*24.74,3.11,11.81,6.85,17.08,.19)
    railing(shop,k*27.99,-5.31,k*27.99,11.58,12)
    railing(shop,k*27.99,-5.31,k*21.48,-5.31,12)
    railing(shop,k*21.48,-5.31,k*21.48,-16.44,12)
    railing(shop,k*21.48,11.46,k*7.21,11.46,12)
    // A pale curved tablet high on each battered bastion.
    const p=(u,h)=>[k*(30.21-2.1*h/12),3.1+u,h]
    for(let j=0;j<16;j++){
      const l=j/8-1,r=l+.125
      const low=t=>8.9+1.9*t**6
      face('timber',0xc9c6b9,[p(7*l,low(l)),p(7*r,low(r)),p(7*r,10.98),p(7*l,10.98)])
    }
    for(let j=0;j<6;j++)block('timber',marble,k*(28.69+j*.06),3.1,8.68-j*.32,.52,5.57-j*.95,.33)
    flight(shop,k*28,k*11.2,16.08,3.88,.05,6.42,28)
    block('wall',brick,k*8.8,15.23,0,4.85,5.63,6.42)
    railing(shop,k*11.2,18.02,k*6.4,18.02,6.42)
    flight(shop,k*11.2,k*26.4,12.58,3.08,6.42,12,28)
    block('wall',brick,k*27.19,12.62,0,1.64,3.15,12)
    railing(shop,k*26.4,14.12,k*28,14.12,12)
    railing(shop,k*28,11.58,k*28,14.12,12)
    block('timber',0x513226,k*9.19,14.18,6.42,1.87,.21,2.6)
    block('stone',curb,k*9.19,14.22,9.02,2.12,.42,.19)
  }
  for(const [n,w,d,len] of [[-17.36,43.9,2.35,19],[15.35,15.2,6.7,7]]){
    const edge=n+Math.sign(n)*d/2
    block('stone',marble,0,n,11.53,w,d,.45)
    block('timber',marble,0,n,11.98,w+.08,d+.08,.11)
    railing(shop,-w/2,edge,w/2,edge,12.07)
    for(const k of signs)railing(shop,k*w/2,edge,k*w/2,edge-Math.sign(n)*d,12.07)
    for(let i=0;i<len;i++){
      const x=w*((i+.5)/len-.5)
      for(let j=0;j<4;j++)block('timber',marble,x,edge-Math.sign(n)*(1.27+j*.24),11.25-j*.28,.22,2.43-j*.48,.29)
    }
  }
  block('stone',marble,0,-16.79,8.96,3.75,.22,1.37)
}
