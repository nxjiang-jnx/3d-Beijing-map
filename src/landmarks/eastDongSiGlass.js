// houGlass contains sixteen separate views. Fit one pane inside the UV
// bounds of a single cell. Only the frame carries continuous mullions.
export function glass(f,x,n,z,w,d,h,col){
  const a=w/2,b=d/2,t=z+h
  const cell=Math.abs(Math.round(17*x+31*n+7*z))%16
  const u=(cell%4)*.25+.023,v=Math.floor(cell/4)*.25+.023
  for(const k of [-1,1]){
    const face=(p,q)=>f.quad('houGlass',[[...p,z],[...q,z],[...q,t],[...p,t]],col,'building',.204,.204,u,v)
    face([x-a*k,n-b*k],[x+a*k,n-b*k])
    face([x+a*k,n-b*k],[x+a*k,n+b*k])
  }
  f.quad('plain',[[x-a,n-b,t],[x+a,n-b,t],[x+a,n+b,t],[x-a,n+b,t]],0x869193,'building')
}
