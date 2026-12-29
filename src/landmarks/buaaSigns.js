// Open metal lettering on individual frames, traced as strokes in a 10x10
// em. Keep apertures open in both shadow and semantic passes.
// https://graduate.buaa.edu.cn/xym/images/banner01.jpg
const glyph={
  北:'3139 0434 0836 6167789896 6482',
  京:'4051 1292 2325 23737525 555938 3618 6788',
  航:'2112 121608 12424938 0444 2334 2637 6071 5292 4957657585889997',
  空:'4051 1204 129284 4315 6385 2676 5659 0999',
  天:'2171 0494 515445372809 547799',
  大:'0494 5054361809 547799',
  学:'1122 4052 8163 1305 139384 257556 577787 1787 565938',
  为:'1122 5054361809 1383887958 5566',
  人:'5154361809 547799',
  民:'111937 11818313 1595 4356678997',
  服:'111608 11313928 1333 1636 5159 51818473 55856749 658799',
  务:'4013 3171442505 22548696 1676786958 45563719',
  主:'4051 1282 2585 5258 1898',
  楼:'2229 0333 2407 2436 5162 9172 4494 7075 736444 738494 4696 867759 75677989'
}
export function lettering(k){
  const {box,face}=k
  function write(text,pitch,size,y,z,color,depth){
    Array.from(text).forEach((c,i)=>{
      const x=(i-(text.length-1)/2)*pitch
      for(const line of glyph[c].split(' ')){
        const p=j=>[x+(+line[j]-4.5+(5-line[j+1])*.09)*size/10,y+(9-line[j+1])*size/10]
        for(let j=2;j<line.length;j+=2){
          const [a,b]=p(j-2),[u,v]=p(j),len=Math.hypot(u-a,v-b)
          if(!len)continue
          const dx=(u-a)/len,dy=(v-b)/len,r=size*(size>2?.044:.034)
          const stroke=(s,t,h)=>[(t?u:a)+r*(s*dy+(t?.48:-.5)*dx),(t?v:b)+r*(-s*dx+(t?.48:-.5)*dy),h]
          for(const h of [z,z-depth])face(color,stroke(-1,0,h),stroke(-1,1,h),stroke(1,1,h),stroke(1,0,h))
          for(const s of [-1,1])face(color,stroke(s,0,z),stroke(s,1,z),stroke(s,1,z-depth),stroke(s,0,z-depth))
        }
      }
    })
  }
  for(let i=0;i<8;i++){
    const x=(i-3.5)*5.53
    for(const s of [-1,1]){
      const u=x+s*1.23
      box(0x524e46,u,30.39,-7.25,.074,3.49,.09)
      face(0x585954,[u,30.39,-9.3],[u,30.39,-9.2],[u,33.86,-7.2],[u,33.86,-7.3])
    }
    for(const y of [31.19,33.1])box(0x534d45,x,y,-7.24,2.53,.067,.08)
  }
  write('北京航空航天大学',5.53,3.49,31.03,-7.06,0xc32129,.135)
  box(0x8a2e20,0,7.54,.41,8.35,1.91,.17)
  box(0xb8241b,0,7.6,.53,8.23,1.81,.08)
  write('为人民服务',1.49,1.24,7.93,.624,0xffd278,.045)
  box(0x1a496f,-2.06,4.41,.38,.5,1.57,.08)
  k.at(-2.06,.43,1,0,()=>{
    write('主',0,.38,5.27,.008,0xf2efe3,.007)
    write('楼',0,.38,4.71,.008,0xf2efe3,.007)
  })
}
