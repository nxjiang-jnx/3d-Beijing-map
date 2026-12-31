// Memorial groups. Photo comparisons include the rising ranks, advancing
// figures, coats and raised arms, not individual portraits or exact poses.
// https://www.sohu.com/a/823070423_121124392
// https://www.exmoo.com/article/265497.html
const both=[-1,1],B='building'

// Sculpt limbs as tapered rings normal to the bone axis. A low count of
// facets gives each arm, torso, face and drapery a cut stone surface.
function stoneFigure(faces,point,id,high){
  const pose=id%5,step=id%2?1:-1
  const sections=(rings,count=9)=>{
    const loop=([x,y,z,w,d],i)=>{
      const a=i*2*Math.PI/count
      return point(x+w*Math.cos(a),y,z+d*Math.sin(a))
    }
    for(let k=1;k<rings.length;k++)for(let i=0;i<count;i++)
      faces.push([loop(rings[k-1],i),loop(rings[k],i),loop(rings[k],i+1),loop(rings[k-1],i+1)])
  }
  function tube(a,b,r,t){
    const axis=b.map((x,i)=>x-a[i])
    const [u,v,w]=axis.map(x=>x/Math.hypot(...axis))
    const m=Math.hypot(u,v)||1
    function p(c,R,i){
      const a=i*Math.PI/4,A=R*Math.cos(a),D=R*Math.sin(a)
      return point(c[0]+v*A/m+u*w*D/m,c[1]-u*A/m+v*w*D/m,c[2]-m*D)
    }
    for(let i=0;i<8;i++)faces.push([p(a,r,i),p(a,r,i+1),p(b,t,i+1),p(b,t,i)])
  }
  const lean=(pose-2)*.017,shift=.024
  for(const k of both){
    const ankle=[.082*k,.035,.094*k*step],knee=[.064*k,.252,.061*k*step+.035]
    tube(ankle,knee,.044,.054)
    tube(knee,[k*.044,.507,0],.055,.069)
    tube([ankle[0],.027,ankle[2]-.031],[ankle[0],.026,ankle[2]+.109],.037,.027)
    const shoulder=[k*.111+lean,.782,shift]
    const raised=high&&k===step
    const elbow=raised?[k*.148,.925,.102]:[k*(.143+pose*.016),.616+.034*pose,.078]
    const hand=raised?[k*.151,1.105,.123]:[k*(pose===3?.313:.084),.502+pose*.069,.164]
    tube(shoulder,elbow,.059,.041)
    tube(elbow,hand,.043,.031)
    sections([[hand[0],hand[1]-.048,hand[2],.028,.03],[...hand,.039,.038],
      [hand[0],hand[1]+.049,hand[2],.017,.017]],7)
  }
  sections([[0,.398,0,.129,.079],[0,.574,.017,.092,.066],
    [lean,.715,shift,.131,.098],[lean,.78,shift,.14,.082],[lean,.823,.039,.064,.066]])
  tube([lean,.796,.041],[lean,.893,.051],.048,.041)
  const head=lean+.011*step
  sections([[head,.861,.082,.041,.032],[head,.899,.073,.06,.064],
    [head,.961,.065,.064,.075],[head,.999,.058,.039,.054],[head,1.005,.065,.013,.023]])
  tube([head,.925,.121],[head+.006*step,.903,.156],.018,.009)
  if(id%3===0)sections([[head,.954,.096,.069,.1],[head,.968,.067,.075,.073],[head,.998,.061,.053,.06]])
}

export function sculptures(kit,x,z,side,front){
  const {box,quads}=kit
  const north=front<0,depth=north?14.561:8.051
  for(const [y,w,d,h,c] of [[.163,6.746,depth+1.331,.224,0xcbb9a5],[.387,6.137,depth+.847,.327,0xd3c4af],
    [.714,5.5,depth+.317,.823,0xc6b39d],[1.537,5.412,depth,.134,0xdbccb7]])
    box(x,y,z,w,h,d,c)
  for(const k of both)for(let j=-2;j<=2;j++)
    box(x+k*2.751,.733,z+j*depth/5,.028,.786,.04,0x968470)
  const layers=[[],[],[]]
  const rows=north?8:5
  for(let j=0;j<rows;j++){
    const stride=depth/(rows+.776),mid=z+front*(depth/2-stride*(j+1.04))
    const base=1.662+Math.sin(Math.PI*j/rows)*.987
    box(x,1.661,mid,4.233,base-1.512,stride*1.002,0xb49c87)
    if(j>0&&j<rows-1){
      const w=1.19,top=base+(north?3.443:2.242)*(1-j/rows)
      for(const k of both){
        const pt=(u,v,y)=>[x+k*u,y,mid+v*stride/2]
        layers[j%3].push([pt(1.803,-1,base),pt(1.803,1,base),pt(w,1,top),pt(.96,-1,top+.27)],
          [pt(.96,-1,top+.27),pt(w,1,top),pt(.013,1,top+.252),pt(.013,-1,top+.416)])
      }
    }
    for(let i=-1;i<=1;i++){
      const id=3*j+i+2+(side>0?2:0),first=i===0&&j===0
      const u=x+1.247*i+.218*Math.sin(id),v=mid-front*Math.abs(i)*.49
      const h=(north?4.917:3.762)+(first?.467:0)-Math.abs(i)*.718-.262*j+.154*Math.cos(id)
      const point=(a,b,c)=>[u+side*h*(a-.273*c),base+h*b,v+front*h*(c+.276*a)]
      stoneFigure(layers[id%3],point,id,first||id%7===0)
    }
  }
  for(const [i,c] of [0xcfb7a1,0xbea58f,0xc6ab95].entries())quads(layers[i],c,B)
}

export function memorialGarden(kit){
  const {box,tree}=kit
  for(const sign of both){
    const axis=1.933
    const hedge=(u,z,w,d)=>{
      box(axis+sign*u,.162,z,w,.19,d,0xbcb5a1,'ground')
      box(axis+sign*u,.352,z,w-.388,.213,d-.423,0x537441,'green')
    }
    for(const row of [[95.885,618.505,35.432,50.173],[94.331,714.967,32.915,108.504],
      [89.621,565.221,53.366,38.442],[59.889,554.214,22.863,16.004],[22.225,563.331,12.973,19.917],
      [50.817,563.558,19.311,19.623],[25.657,603.617,19.667,24.389],[50.46,603.622,19.887,24.541],
      [59.789,640.338,5.319,45.641],[59.788,717.411,5.322,43.516],[37.576,622.426,42.94,5.144],
      [37.144,748.657,42.284,5.131],[20.136,758.754,11.567,22.92],[72.018,803.745,79.377,17.226]])
      hedge(...row)
    for(const [u,z,nx,nz,sx,sz] of [[67,552,7,4,7.063,8.63],[82.1,588,4,7,7.212,8.166],
      [81.335,663.849,4,16,7.191,7.683],[39.829,798.314,10,2,7.275,8.69]]){
      for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
        const noise=Math.sin(i*3.575+j*4.143+sign*.819)
        tree(axis+sign*(u+i*sx+.813*noise),z+j*sz+.746*Math.cos(i+8*j),4.175+.575*noise,
          (i+j)%4?'broadleaf':'shade')
      }
    }
    for(const z of [622.915,748.704])for(let i=0;i<6;i++)
      tree(axis+sign*(17.839+7.32*i),z,2.813+.241*Math.sin(i),'small')
    sculptures(kit,axis+43.136*sign,563.172,sign,-1)
    sculptures(kit,axis+18.216*sign,798.562,sign,1)
  }
}
