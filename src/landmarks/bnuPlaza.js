// Jingshi Square. Distances measured along the plaza axis in the June and
// December 2025 Beijing-3 images. The dry fountain's concentric stone bands
// and symmetrical jets are visible in https://www.bnu.edu.cn/xysh/xyfg/86749.htm
const tau=2*Math.PI,sides=[-1,1]
function oval(x,z,w,d,n=48){
  return Array.from({length:n},(_,i)=>[x+w*Math.cos(tau*i/n),z+d*Math.sin(tau*i/n)])
}

export function jingshi({box,block,face},at,trees){
  const stone=0xc2b5a4,curb=0xe1d8c6,grass=0x658344,dark=0x5e635e
  const pad=(x,z,w,d,y,c)=>box('ground',c,x,z,y,w,d,0)
  const disk=(k,c,x,z,r,y,h,d=r)=>block(k,c,oval(x,z,r,d),y,h)
  const lawn=(x,z,w,d,c=grass)=>{
    box('ground',curb,x,z,.225,w,d,.095)
    box('green',c,x,z,.32,w-.34,d-.34,.035)
  }
  // OSM 267947996 runs across the forecourt at y=.115. Its 3.6 m
  // carriageway spans z=7.38..11.89 within the paving. Recess the bed
  // below the original road and stop both the raised slabs and their seams.
  box('ground',stone,0,9.5,.025,75,5,.033)
  for(const [a,b] of [[0,7],[12,131]]){
    const z=(a+b)/2
    box('ground',stone,0,z,.025,75,b-a,.18)
    for(let v=a+1;v<b;v+=2)pad(0,v,75,.038,.213,0x9f988d)
    for(let j=-18;j<=18;j++)pad(j*2,z,.035,b-a,.217,0xa9a092)
  }
  pad(0,48,103,11.8,.23,0xcabcaa)
  for(const z of [42.44,53.55])pad(0,z,99,.31,.245,0x938a7f)
  for(const s of sides){
    for(const x of [23.65,34.86])pad(x*s,70.75,.23,117.5,.228,0x9c958a)
    for(let j=0;j<4;j++)lawn(29.65*s,15.15+j*7.85,6.7,6.3)
    for(let j=0;j<8;j++)lawn(29.65*s,57.25+j*9.12,6.7,6.95,j%2?0x597c46:grass)
    lawn(13.05*s,61.7,16.65,14.78)
    lawn(12.14*s,89.74,18.55,35.5)
    const p=[[3,110.4],[21.4,110.4],[21.4,122.5]]
    for(let j=1;j<=14;j++){
      const x=21.4-j*18.4/14
      p.push([x,144.45-Math.sqrt(30.66**2-x*x)])
    }
    block('green',grass,p.map(([x,z])=>[x*s,z]),.225,.13)
  }
  lawn(0,27.15,43.3,30.3,0x587c42)
  // Six rounded lobes, edged with a separate raised planting strip.
  for(const [r,c,y] of [[6.86,0xe9c57d,.36],[6.23,0xd7914e,.445]]){
    const shape=Array.from({length:120},(_,i)=>{
      const t=tau*i/120,a=r*(1-.22*(1-Math.cos(6*t))**2/4)
      return [a*Math.cos(t),26.35+a*Math.sin(t)]
    })
    block('green',c,shape,y,.085)
  }
  disk('green',0xa65330,0,26.35,2.52,.531,.135)
  disk('green',0xeab748,0,26.35,1.85,.667,.09)
  // Flush lawn lights and double-ended luminaires by the fountain.
  for(const s of sides){
    for(let i=0;i<4;i++)for(const z of [13.6,38.7]){
      const x=(4.2+i*4.7)*s
      box('ground',dark,x,z,.355,.18,.18,.34)
      box('ground',curb,x,z,.695,.23,.23,.09)
    }
    const x=23.6*s
    for(const z of [72,108]){
      box('building',0x777e7c,x,z,.23,.16,.16,4.64)
      for(const d of sides)for(let j=0;j<6;j++){
        const v=i=>[x+d*i*.29,z,4.75+.45*Math.sin(i*.36)]
        const w=i=>[v(i)[0],z,v(i)[2]+.13]
        face('building',0xf3ead7,v(j),v(j+1),w(j+1),w(j))
      }
    }
  }
  // Flag plinth, mast and a cloth surface with a free trailing edge.
  for(let j=0;j<3;j++)box('ground',curb,0,60,.21+j*.17,6-j*.67,4.2-j*.59,.17)
  disk('building',dark,0,60,.45,.72,.72)
  disk('building',0xc1c5c1,0,60,.131,1.44,19.25)
  disk('building',0xd9b15c,0,60,.17,20.69,.28)
  const cloth=(u,v)=>[u*4.44,60+.45*u*Math.sin(10*u+v),20.53-v*2.96-.36*u*u]
  for(let i=0;i<24;i++){
    const a=i/24,b=(i+1)/24
    face('building',0xd4211b,cloth(a,0),cloth(b,0),cloth(b,1),cloth(a,1))
  }
  for(const [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
    const p=(u,v)=>{const [a,b,h]=cloth(u/30,v/20);return [a,b+.04,h]}
    const rot=r===3?0:Math.atan2(5-y,5-x)+Math.PI/2
    for(let j=0;j<10;j++){
      const tip=i=>{
        const t=i*tau/10+rot,d=i%2?.382*r:r
        return p(x+d*Math.sin(t),y-d*Math.cos(t))
      }
      face('building',0xffdf39,p(x,y),tip(j),tip(j+1))
    }
  }
  // Flush fountain, not a deep pool. Each jet is a narrow parabolic ribbon.
  const centre=89.35
  for(const [i,[r,c]] of [[11.6,curb],[10.55,0x8d847b],[10.24,0xc4b6a4],
    [8.1,0x656866],[7.61,0xb6a799],[5.38,0x676862],[5.04,0xb5a58e],
    [2.74,0x6c716c],[2.46,0xb19e87],[1.25,0x626660]].entries())
    disk('ground',c,0,centre,r,.36+i*.024,.023)
  for(const [radius,count,rise,run] of [[7.88,32,1.65,2.6],[2.55,20,3.8,1.2],[.52,10,9.1,-.47]]){
    for(let j=0;j<count;j++){
      const t=j*tau/count,dx=Math.cos(t),dz=Math.sin(t)
      const stream=(u,w)=>{
        const r=radius-u*run
        return [dx*r-dz*w,centre+dz*r+dx*w,.52+rise*4*u*(1-u)]
      }
      for(let i=0;i<10;i++){
        const a=i/10,b=(i+1)/10
        face('jet',i<5?0x90adb9:0xc7d8dd,stream(a,-.037),stream(a,.037),stream(b,.037),stream(b,-.037))
      }
    }
  }
  disk('ground',curb,0,123.5,9.2,.24,.35,3.55)
  disk('green',0x406333,0,123.5,8.6,.59,.43,3.05)
  const points=[]
  for(const s of sides)for(const [x,z,h] of [[29.6,84.6,10],[29.6,93.73,11.4],[29.6,103.1,10.1],[17.9,98.6,10.6]]){
    const [u,v]=at(s*x,z)
    points.push([u,.34,v,h,4.35,'pine'])
  }
  trees(points)
}
