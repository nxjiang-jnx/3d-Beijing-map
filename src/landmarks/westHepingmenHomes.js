import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {fence} from './westXinhuaCourts.js'

// Qianmen West Street and the lane behind it. January 2023 street
// elevations and February 2019 rear elevations. Nine floors, enclosed
// projecting loggias and a darker base. Window subdivisions and units
// on the roofs are estimated, as are changes hidden by the trees.
const B='building',R='roof',stone=0xd4c4ae,pink=0xc9b29f
const both=[-1,1],framePaint=0xd4d4c9,bars=0x666158
const lights=[0x465460,0x4a595e,0x657279,0x49565f,0x746d62,0x535960,0x5d6261]

function unit(f,x,n,z){
  f.block('plain',x,n,z,.943,.517,.652,0xb9b6a8,B)
  for(let i=0;i<4;i++)f.block('plain',x,n-.268,z+.119+i*.127,.722,.063,.054,0x5e6261,B)
  for(const s of both)f.block('plain',x+s*.282,n,z-.078,.084,.576,.079,bars,B)
}
function glass(f,x,n,z,w,h,c,seed,guard){
  f.block('plain',x,n,z,w,.161,h,lights[seed%lights.length],B)
  for(let j=0;j<=c;j++){
    const X=x+w*(j/c-.5)
    f.block('plain',X,n-.112,z,j&&j<c?.067:.118,.136,h,framePaint,B)
  }
  for(const y of [0,h])f.block('plain',x,n-.101,z+y-.048,w+.146,.193,.097,framePaint,B)
  if(c>3||seed%2)f.block('plain',x,n-.121,z+h*.765,w,.137,.055,0xabafa9,B)
  if(!guard)return
  for(const y of [-.081,h+.046])f.block('plain',x,n-.279,z+y,w+.217,.531,.093,bars,B)
  const count=Math.round(w/.173)
  for(let i=0;i<=count;i++)f.block('plain',x+w*(i/count-.5),n-.559,z,.028,.049,h+.065,bars,B)
  f.block('plain',x,n-.548,z+h*.308,w+.089,.087,.048,bars,B)
}

function frontage(f,w,h,count,south,levels){
  const pitch=w/count,level=(h-3.919)/levels
  f.block('plain',0,.149,.132,w,.316,3.733,0x93673c,B)
  f.block('plain',0,.137,3.865,w,.327,h-3.871,pink,B)
  f.block('plain',0,-.071,3.433,w+.235,.519,.374,0x664b37,B)
  f.block('plain',0,-.128,6.891,w+.142,.319,.185,0x9f7a4c,B)
  f.block('plain',0,.024,h-.334,w+.367,.628,.373,stone,R)
  for(let i=0;i<count;i++){
    const x=pitch*(i+.5-count/2),wide=pitch*.512
    const g=frame(f,x,0,0)
    g.block('plain',0,-.809,3.731,wide,1.732,h-4.048,0xb48d54,B)
    g.block('plain',0,-.899,h-.319,wide+.153,1.954,.328,0xbaab93,R)
    g.block('plain',0,-.926,3.556,wide+.248,2.011,.248,0x7f6341,B)
    for(let j=0;j<levels;j++){
      const z=3.821+j*level,y=z+level*.396,seed=(j+3)*(i+1)+(south?6:3)
      const h=level*.481
      glass(g,0,-1.737,y,wide-.297,h,Math.round(wide/1.026),seed,south&&j===0&&i%3===2)
      g.block('plain',0,-1.705,z+.056,wide+.026,.193,level*.331,seed%7===2?0xb79155:0xbc975f,B)
      if(seed%5===2)unit(g,(seed%2?1:-1)*wide*.323,-2.065,y-.751)
      for(const s of both){
        const X=s*pitch*.366
        glass(g,X,-.092,y-.155,1.931,1.427,2,seed+(s+1),j<2&&(seed+s)%3!==0)
        g.block('plain',X,-.175,y-.267,2.183,.479,.136,0xc8bbaa,B)
        if((seed+s+2)%3===0)unit(g,X,-.393,y-.974)
        if(j>1&&(seed+s)%5===0)g.block('plain',X,-.306,y+1.415,2.183,.632,.153,bars,B)
      }
    }
    for(const s of both)glass(g,s*pitch*.317,-.128,1.103,pitch*.227,1.714,3,3+i,s<0||i%2===1)
    if(south||i%2===1){
      g.block('plain',0,-.147,.742,2.441,.236,2.687,0x4e504b,B)
      g.block('plain',0,-.378,1.027,.113,.27,2.419,bars,B)
      g.block('plain',0,-.78,3.194,3.641,1.902,.185,0x837566,B)
      for(let j=0;j<4;j++)g.block('slab',0,-.657-j*.405,.114,3.521,.874,.696-j*.168,stone,B,1.263)
    }else glass(g,0,-.105,1.135,3.803,1.644,4,i+1,false)
    for(const k of both)g.block('plain',k*(pitch*.5-.61),-.123,.389,.091,.196,h-.658,0xaa9781,B)
  }
}
function roof(g,w,d,h,count){
  for(let i=0;i<count;i++){
    const x=w*((i+.5)/count-.5),n=i%2?-.656:.754
    g.block('plain',x,n,h-.317,4.316,3.672,1.257,0xa49a8d,R)
    g.block('plain',x,n,h+.94,4.691,3.916,.154,0x77776d,R)
    for(let l=0;l<3;l++)g.block('plain',x,n-1.851,h+.234+l*.156,2.822,.157,.097,0x535b58,R)
    for(const k of both){
      g.drum('plain',x+k*4.143,n,h-.287,.352,.348,.936,0x77746b,R,8)
      g.drum('plain',x+k*4.143,n,h+.642,.479,.451,.138,0xb9b6a9,R,8)
    }
  }
  g.block('plain',0,d*.322,h-.16,w-1.831,.209,.242,0xa6a59e,R)
}
export function apartments(shop,[id,estimate,p,x,n,w,d,a]){
  if(id===191)return rearBlock(shop,p,x,n,w,d,a)
  const split=id===189,short=id===1544,h=short?29.485:Math.max(estimate,26.321)
  const joins=split?{1:h,3:h,5:h,7:h}:{1:h,[p.length-1]:h}
  wing(shop,[id,h,p],short?10:9,pink,0x85817a,0,false,null,joins)
  for(const s of (split?[1,3,5,7]:[1,p.length-1])){
    const [a,b]=p[s],[u,v]=p[(s+1)%p.length]
    const length=Math.hypot(u-a,v-b)
    const g=frame(shop,(a+u)/2,(b+v)/2,Math.atan2(v-b,u-a))
    const count=short?2:length>104?6:length>73?5:3
    frontage(g,length,h,count,u>a,short?9:8)
    if(u>a)roof(frame(g,0,4.531,0),length,9.121,h,count)
  }
}
function rearBlock(shop,p,x,n,w,d,a){
  // The street-view elevation has a low red cornice, six levels,
  // white stairs, protective screens and a fenced yard.
  const h=19.688,z=3.137
  wing(shop,[191,h,p],6,0xb89e87,0xa26151,1,false,null,{3:h})
  const f=frame(shop,x,n,a),g=frame(f,0,d*.5,Math.PI)
  g.block('plain',0,.127,.146,w,.302,h-.245,0xbca792,B)
  g.block('plain',0,-.112,h-.423,w+.302,.631,.466,0xa05841,R)
  for(let i=-2;i<=2;i++){
    const X=i*15.902
    g.block('plain',X,-.183,.146,3.391,.615,h-.578,0xe2dcd0,B)
    for(let j=0;j<6;j++){
      if(j)glass(g,X,-.545,j*z+.656,1.736,.773,2,2+i+j,false)
      else g.block('plain',X,-.529,.174,2.271,.261,2.439,0x573e36,B)
      for(const k of both)for(let b=0;b<2;b++){
        const u=X+k*(3.294+b*2.986),y=1.019+j*z
        glass(g,u,-.149,y,2.244,1.689,2,7+i+j+k+b,(i+j+b)%3!==0)
        if((i+j+b+k)%3===1)unit(g,u,-.43,y-.722)
      }
    }
  }
  for(const x of [-24.914,-3.295,22.992]){
    const c=frame(g,x,-3.359,0)
    c.block('plain',0,0,2.381,12.412,3.634,.146,0x3f5468,R)
    for(const i of [-1,0,1])for(const k of both)c.block('plain',i*5.833,k*1.578,.147,.091,.094,2.239,bars,B)
  }
  fence(shop,-597.451,-1548.461,78.068,-.015,2.911)
  roof(f,w,d,h,5)
}
