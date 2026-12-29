// https://www.tsinghua.edu.cn/zjqh/xyfg/xyjg.htm
// https://commons.wikimedia.org/wiki/File:Grand_hall_of_Tsinghua_University_2.JPG
// https://commons.wikimedia.org/wiki/File:12_Tsinghua_(cropped).jpg
// Drum offset from OSM way 515228722. Vertical dimensions from photographs.
const B='building',R='roof',W='wall',brick=0xc26b52,stone=0xeee4cd,shade=0xb6aa97
const dark=0x343334,glass=0x33414a,metal=0x69776c,pi=Math.PI,S=[-1,1]

export function auditorium({at,box,lathe,face,strip}){
  const block=(x,y,z,w,h,d,c=stone)=>box(B,c,x,y,z,w,h,d)
  const arc=(x,y,z,r,w,c,n=32)=>{
    const p=(i,r)=>[x+r*Math.cos(i*pi/n),y+r*Math.sin(i*pi/n),z]
    for(let i=0;i<n;i++){
      if(w===r)face(B,c,[x,y,z],p(i,r),p(i+1,r))
      else face(B,c,p(i,r),p(i+1,r),p(i+1,r-w),p(i,r-w))
    }
  }
  function window(x,y,z,w,h){
    block(x,y-.11,z,w+.34,.15,.31,shade)
    block(x,y,z,w,h,.12,glass)
    for(let j=-2;j<=2;j++)block(x+j*w/4,y,z+.074,j%2?.034:.063,h,.05,dark)
    for(let i=0;i<4;i++)block(x,y+i*h/3,z+.08,w,.05,.06,dark)
  }
  // Arms of the cross, gables, lunette lights and rolled pantiles.
  box(W,brick,0,0,0,30,15.55,20.54)
  for(let j=0;j<4;j++)at(0,0,0,j*pi/2,()=>{
    const end=j%2?15:j===2?11.34:10.27
    face(W,brick,[-10.27,15.52,end],[10.27,15.52,end],[0,21,end])
    arc(0,15.36,end+.02,3.54,3.54,glass)
    arc(0,15.36,end+.04,3.73,.21,stone)
    for(let i=-4;i<=4;i++)block(i*.72,15.36,end+.08,.085,Math.sqrt(12.54-(i*.72)**2),.1,dark)
    for(let i=0;i<3;i++)block(0,15.36+i,end+.11,2*Math.sqrt(12.54-i*i),.08,.07,dark)
    for(const s of S){
      const p=(x,z,h=0)=>[s*x,21.04-x*.533+h,z]
      for(let i=0;i<30;i++){
        const a=end*i/30,b=end*(i+1)/30,m=(a+b)/2
        for(const [u,v,h,g] of [[a,m,0,.083],[m,b,.083,0]])
          face(R,i%3?0xc66d44:0xc47850,p(0,u,h),p(10.44,u,h),p(10.44,v,g),p(0,v,g))
      }
      for(const [a,b] of [[0,.31],[.31,-.08]]){
        if(b>0)face(R,stone,p(0,end+.2,a),p(10.46,end+.2,a),p(10.46,end+.2,b),p(0,end+.2,b))
        else face(R,stone,p(0,end+.2,a),p(10.46,end+.2,a),p(10.46,end+b,a),p(0,end+b,a))
      }
    }
    block(0,15.24,end,20.98,.26,.55)
    if(j%2){
      for(const x of [-7.8,-5.2,-2.6,0,2.6,5.2,7.8]){
        window(x,3,end+.02,1.36,5.8)
        window(x,10.8,end+.02,1.36,2.92)
      }
      block(0,0,end,20.6,1.46,.24,shade)
      block(0,9.81,end,20.65,.34,.42)
    }
  })
  for(const s of S)at(s>0?.26:-.78,0,0,s>0?0:pi,()=>{
    const w=s>0?21.23:19.8,z=s>0?19.84:21.53
    box(W,brick,0,0,(10.21+z)/2,w,14.83,z-10.21)
    box(R,0x887f78,0,14.83,(10.24+z)/2,w,.08,z-10.24)
    block(0,14.85,z,w+.12,.23,.28)
    for(const side of S){
      block(side*w/2,14.85,(10.25+z)/2,.22,.23,z-10.25)
      at(side*w/2,0,(10.3+z)/2,-side*pi/2,()=>{
        for(const x of [-3,0,3])window(x,3.8,.02,1.16,4.4)
        block(0,10.34,0,z-10.2,.27,.38)
        block(0,12.44,0,z-10.2,.35,.64)
      })
    }
    for(const [y,h,d] of [[0,1.78,.18],[10.33,.36,.38],[12.04,.16,.51],[12.52,.36,.88]])
      block(0,y,z,w+.1,h,d,y?stone:shade)
    if(s<0)for(let i=-3;i<=3;i++)window(i*2.54,3,z+.04,1.5,6.7)
    else{
      block(0,1.94,z,13.09,8.67,.22)
      for(const x of [-4,0,4]){
        block(x,2.26,z+.14,2.08,3.4,.12,dark)
        arc(x,5.61,z+.212,1.05,1.05,dark)
        for(const side of S){
          block(x+side*1.13,2.26,z+.23,.25,3.4,.24)
          for(let j=0;j<4;j++){
            block(x+side*.51,2.56+j*.704,z+.21,.57,.54,.09,0x715741)
            block(x+side*.51,2.62+j*.704,z+.26,.46,.42,.06,0x4e4135)
          }
        }
        arc(x,5.61,z+.32,1.27,.24,shade)
        arc(x,5.61,z+.34,1.23,.147,stone)
        for(let i=1;i<14;i++){
          const p=t=>[x+Math.cos(t),5.61+Math.sin(t),z+.25]
          face(B,0x8b795c,[x,5.61,z+.25],p(i*pi/14),p(i*pi/14+.039))
        }
        block(x,5.43,z+.28,2.15,.13,.18,shade)
        window(x,8.3,z+.16,1.43,1.7)
        for(const y of [7.3,8.15])block(x,y,z+.45,2.13,.16,.79)
        for(let j=-4;j<=4;j++)block(x+j*.212,7.44,z+.78,.13,.72,.13)
      }
    }
  })
  // Two flights separated by the wide landing.
  for(const [z,y,n,step,w] of [[38.1,.14,6,.45,17.5],[26.8,1.04,8,.43,16.6]])
    for(let i=0;i<n;i++)block(.26,0,z-step*(i+.5),w,y+(i+1)*.15,step,i%2?0xd6cbbb:0xdcd1bf)
  block(.26,0,31.10,17.5,1.04,8.6,shade)
  block(.26,0,21.49,17,2.24,3.77,shade)
  for(const s of S){
    block(.26+s*8.73,0,31.7,1,1.25,12.9,shade)
    at(.26+s*8.73,1.25,34.85,0,()=>{
      lathe(B,dark,[[0,.37],[.19,.28],[.3,.1],[2.36,.067],[2.47,.19]])
      lathe(B,stone,[[2.47,.1],[2.57,.21],[2.71,.21],[2.88,.025]])
    })
  }
  for(const x of [-6,-2,2,6])at(.26+x,2.24,21.81,0,()=>{
    block(0,0,0,1.19,.17,1.19)
    lathe(B,stone,[[.17,.56],[.27,.61],[.36,.54],[.43,.56],[.5,.49]],32)
    const loop=(h,r)=>Array.from({length:88},(_,i)=>{
      const a=i*pi/44,v=r-[0,.016,.035,.016][i%4]
      return [Math.cos(a)*v,h,Math.sin(a)*v]
    })
    strip(B,stone,loop(.49,.49),loop(7.86,.419))
    lathe(B,stone,[[7.81,.43],[7.89,.49],[7.95,.44],[8.16,.57],[8.24,.59]],32)
    block(0,8.19,0,1.23,.15,1.23)
    for(const s of S)for(const t of S){
      arc(s*.4,8.07,t*.53,.196,.196,stone)
      arc(s*.4,8.07,t*.54,.12,.045,shade)
      block(s*.4,7.94,t*.45,.32,.15,.24)
    }
  })
  for(const [y,w,h,d,c] of [[10.56,13.18,.22,2.83,stone],[10.78,12.92,.23,2.61,shade],
    [11.01,12.84,.95,2.55,stone],[11.96,13.16,.19,2.95,shade],[12.15,13.12,.52,2.97,stone],
    [12.67,13.73,.19,3.36,stone],[12.86,12.86,2.45,2.78,stone],[15.31,13.17,.22,3,stone]])
    block(.26,y,21.06,w,h,d,c)
  for(let i=-12;i<=12;i++)block(.26+i*.505,12.19,22.61,.25,.36,.36,shade)
  for(const s of S)block(.26+s*5.99,12.91,22.48,.66,2.4,.23)
  // Octagonal brick drum, lozenges and raised copper seams.
  at(-.46,0,-1.16,0,()=>{
    lathe(W,brick,[[14.86,10.79],[22.11,10.79]],8)
    for(let i=0;i<8;i++)at(0,0,0,i*pi/4,()=>{
      for(const x of [-2.94,0,2.94])face(B,stone,[x-.23,21.54,10.02],[x,21.79,10.02],[x+.23,21.54,10.02],[x,21.29,10.02])
    })
    lathe(R,0x804b3b,[[21,10.81],[21.12,10.88],[21.18,10.81],[22,10.81],[22.22,11.05],[22.45,11.05]],8)
    lathe(R,0x545852,[[22.44,9.89],[22.65,9.89],[22.71,9.46],[23,9.46],[23.1,8.94]],80)
    const point=(i,j,dr)=>{
      const t=j*pi/44,r=8.94*Math.cos(t)+dr,a=i*pi/72
      return [r*Math.sin(a),23.07+5.21*Math.sin(t)+dr,r*Math.cos(a)]
    }
    for(let i=0;i<144;i++)for(let j=0;j<22;j++){
      const a=point(i,j,0),b=point(i+1,j,0),c=point(i+1,j+1,0),d=point(i,j+1,0)
      face(R,[metal,0x728074,0x69796f,0x747e6c][i%4],a,b,c,d)
      if(!(i%2))face(R,0x485c53,a,point(i+.085,j,.047),point(i+.085,j+1,.047),d)
    }
    lathe(R,shade,[[28.24,.64],[28.34,.53],[28.39,.11]],32)
  })
}
