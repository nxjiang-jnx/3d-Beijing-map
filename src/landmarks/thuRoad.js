// Centre lines © OpenStreetMap contributors, ODbL. gardens6 tiles
// -7_-10 and -6_-10, expressed as metres east and south of the gate.
// The graph propagates the deck level of two canal crossings onto the
// entire junction. Keep the passages beside the gate at street level.
// Blend back to the heights of untouched segments at their actual nodes.
const origin=[-6201.52,-9516.97]
const ll=([x,z])=>[116.3908+(origin[0]+x)/85500,39.914-(origin[1]+z)/111034]
const road=.115,walk=.09
const ramp=t=>{
  t=Math.max(0,Math.min(1,t))
  // Smooth acceleration over the first/last fifth. The maximum derivative
  // is 1.25, giving <= 7.03% rise over 113.88 m, with level endpoints.
  if(t<.2)return 3.125*t*t
  if(t>.8)return 1-3.125*(1-t)**2
  return 1.25*(t-.1)
}
const qinghua=[
  [135.82,-.03],[127.32,.57],[118.82,1.27],[110.42,1.87],[101.92,2.57],
  [93.42,3.17],[85.02,3.77],[76.52,4.47],[68.02,5.07],[59.52,5.77],
  [51.12,6.37],[42.62,7.07],[34.12,7.67],[25.72,8.27],[17.22,8.97],
  [8.72,9.57],[.92,9.97],[-7.48,10.47],[-14.38,12.67],[-21.28,14.87],
  [-28.28,17.07],[-34.28,20.47],[-40.38,23.87],[-46.48,27.27],[-53.38,31.87],
  [-60.38,36.57],[-67.28,41.27],[-74.28,45.97],[-81.18,50.57],[-88.18,55.27],
  [-95.08,59.97],[-102.08,64.57],[-109.08,69.27],[-115.98,73.97],[-122.98,78.57],[-129.88,83.27],
]
const lanes=[
  [22799951,5,qinghua,(x)=>road+6.4*ramp((Math.abs(x)-16)/(x>0?119.82:113.88)),[141.82,.17],[-135.08,86.67]],
  [83789639,3.6,[[-.78,-20.83],[-8.08,-7.03],[-8.18,3.17],[-7.78,7.47],[-7.48,10.47]]],
  [83789640,3.6,[[8.72,9.57],[8.22,2.47],[6.12,-8.63],[-.78,-20.83]]],
  [83789644,3.6,[[-.78,-20.83],[-2.28,-51.33],[-2.48,-55.93],[-3.78,-82.83],[-4.98,-109.73]],
    (x,z)=>road+2.03*ramp((-z-55.93)/53.8)],
  [1196722213,2.5,[[-19.48,-54.93],[-2.48,-55.93]]],
  [1067508256,2.1,[[-2.28,-51.33],[36.82,-52.63]],null,null,[38.62,-25.83]],
  [226633489,3.6,[[.92,9.97],[1.12,15.17],[1.22,20.27],[1.22,22.77]]],
  // Low deck over the watercourse south of the gate.
  [972781950,3.6,[[1.22,22.77],[1.52,29.27],[1.72,35.77]],
    (x,z)=>road+.18*Math.sin(Math.PI*(z-22.77)/13)**2],
  [83785675,3.6,[[1.72,35.77],[1.72,38.67],[1.72,63.17],[-.08,105.97],[-1.88,148.67]],null,null,[-26.28,146.97]],
  [226671309,3.6,[[1.72,63.17],[36.02,64.47],[70.32,65.67]],null,null,[104.52,66.97]],
  [1150469998,2.1,[[-43.28,31.97],[-29.78,24.67],[-12.48,21.57],[1.22,20.27],[24.82,18.37],[48.42,16.47]],
    null,[-79.18,56.17],[70.42,11.67]],
  [1150470000,2.1,[[-7.78,7.47],[-27.78,11.27],[-42.28,18.57]],null,null,[-75.48,40.97]],
]

// Match streets.js's miter at each shared section including the first
// untouched segment outside the two transition curves on Qinghua Road.
function normal([x,z],[u,v]){
  const d=Math.hypot(u-x,v-z)
  return [(v-z)/d,(x-u)/d]
}
function sections([id,width,line,height,prev,next]){
  const profile=height??(()=>width<3?walk:road)
  const steps=line.map((p,i)=>{
    const a=line[i-1]??prev,b=line[i+1]??next
    const [u,v]=a?normal(a,p):normal(p,b)
    const [r,s]=b?normal(p,b):[u,v]
    const k=width/2/Math.max(.88,1+u*r+v*s)
    return [p[0],p[1],(u+r)*k,(v+s)*k]
  })
  const edge=sign=>steps.map(([x,z,dx,dz])=>ll([x+sign*dx,z+sign*dz]))
  return {id,width,profile,steps,ring:edge(1).concat(edge(-1).reverse())}
}
const routes=lanes.map(sections)
export const roadBounds=routes.map(e=>e.ring)
export function gateRoads({face,box},xy){
  for(const {id,width,steps,profile} of routes){
    const bridge=id===972781950
    let pierDistance=0
    for(let i=1;i<steps.length;i++){
      const a=steps[i-1],b=steps[i]
      const count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2)
      const cross=j=>{
        const [x,z,u,v]=a.map((n,k)=>n+(b[k]-n)*j/count)
        const h=profile(x,z)
        return [-1,1].map(s=>{
          const [e,n]=xy(...ll([x+s*u,z+s*v]))
          return [e,h,n]
        })
      }
      let start=cross(0)
      for(let j=1;j<=count;j++){
        const end=cross(j)
        face(bridge?'bridge':width<3?'ground':'road',width<3?0xd1cec7:0xffffff,start[0],start[1],end[1],end[0])
        if(bridge||start[0][1]>.12||end[0][1]>.12){
          const shift=([x,y,z],h)=>[x,y+h,z]
          for(let k=0;k<2;k++){
            const p=start[k],q=end[k],top=bridge?.5:0
            face('building',0x9d9585,shift(p,-.505),shift(q,-.505),shift(q,top),shift(p,top))
            const across=(edge,t,h)=>edge[k].map((v,l)=>l===1?v+h:v+(edge[1-k][l]-v)*t/width)
            if(bridge || (id===22799951 && q[1]>.45)){
              const band=(a,b,h,y,c)=>face('building',c,across(start,a,h),across(start,b,y),
                across(end,b,y),across(end,a,h))
              band(0,0,0,.495,0xb6ad9e)
              band(0,.31,.495,.495,0xcfc9ba)
              band(.31,.31,.495,0,0x9e9689)
              band(0,0,.815,.975,0x7f8a8e)
              band(0,.13,.975,.975,0xa9aca9)
              band(.13,.13,.975,.815,0x7f8a8e)
              band(.465,.615,.041,.041,0xf2f0dc)
              if(j%2===0)box('building',0x777e82,q[0],q[1]+.46,q[2],.12,.43,.12)
            }
          }
          face('building',0x847d73,...[start[0],start[1],end[1],end[0]].map(p=>shift(p,-.505)))
          pierDistance+=Math.hypot(end[0][0]-start[0][0],end[0][2]-start[0][2])
          const [a,b]=end
          if(!bridge && a[1]>1 && pierDistance>20){
            box('building',0xb6ad9e,(a[0]+b[0])/2,0,(a[2]+b[2])/2,1.05,a[1]-.5,1.05)
            pierDistance=0
          }
        }
        start=end
      }
    }
  }
}
