// Coordinates are metres relative to the White Dagoba in the same
// orthogonal frame as the Xi Yuan courts. Terrace heights are inferred
// from the mapped flights, not a terrain survey.
const c=Math.cos(.0415),s=Math.sin(.0415)
const dx=(116.383022-116.390987)*85500,dn=(39.924422-39.91238)*111034
const bx=c*dx+s*dn,bn=c*dn-s*dx
const clamp=t=>Math.min(1,Math.max(0,t))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
export function qiongHeight(x,n){
  const a=x-bx,b=n-bn,u=c*a-s*b,v=-s*a-c*b
  const d=Math.hypot(u/(u>0?104:136),v/(v>0?150:105))
  let h=32*(1-smooth((d-.13)/.87))
  const axis=32-14.7*clamp((v-18.1)/27)-14.4*clamp((v-81.3)/47)-2.6*clamp((v-151)/18)
  if(v>0)h+=(axis-h)*(1-smooth((Math.abs(u)-24)/25))
  const shelf=(px,pn,w,l,z,fade)=>{
    const k=Math.max(Math.abs(x-px)-w,Math.abs(n-pn)-l)
    h+=(z-h)*(1-smooth(k/fade))
  }
  shelf(-690.113,1323.293,20.431,20.753,9.734,9.83)
  shelf(-713.587,1410.191,15.643,16.469,4.976,9.412)
  shelf(-557.41,1363.513,14.769,8.718,5.806,7.584)
  shelf(-626.412,1415.319,18.359,10.158,17.531,9.312)
  return Math.max(.28,h)
}

export function islandXY(u,v){return [bx+c*u-s*v,bn-s*u-c*v]}
