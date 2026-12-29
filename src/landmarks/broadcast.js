import {envelope,rect,lift,disc,tau} from './eastEnvelope.js'
import {buildTerraces} from './broadcastBase.js'

// © OpenStreetMap contributors, ways 403383764 and 652347738. The two
// pedestrian rings 652347737 and 652347736 corroborate the fitted axis.
// In BJ-3 June and December 2025 the *same* gallery projects about 40 and
// 32 metres east of this point. Do not centre the shaft on either roof.
const lon=116.30030004,lat=39.91817777
const east=(lon-116.46)*85500,north=(lat-39.91)*111034
const survey=[
  [75.74,-24.51],[113.65,-26.71],[280.95,-25.03],[280.49,-13.91],
  [279.34,14.16],[278.87,25.41],[135.76,24.69],[75.03,26.87],
  [65.41,41.02],[47.72,61.73],[24.19,75.50],[-2.58,80.79],[-28.78,77.29],
  [-52.50,65.63],[-71.25,47.04],[-83.06,23.47],[-86.71,-2.63],[-81.81,-28.51],
  [-68.87,-51.49],[-49.26,-69.16],[-24.18,-79.87],[3.04,-81.78],
  [29.38,-74.66],[51.91,-59.32],[68.12,-37.45]
].map(([x,y])=>[x+1.349,y-.902])
export const broadcastBounds=[disc(0,0,35.875,48),survey].map(path=>
  path.map(([x,y])=>[lon+x/85500,lat+y/111034]))

// World Federation of Great Towers, 405 m incl. finial, 238 m open deck
// and 221 m restaurant. Intermediate levels and radii are image estimates.
// https://www.great-towers.com/tower/beijing-central-radio-and-tv-tower
// https://commons.wikimedia.org/wiki/File:Central_TV_Tower_from_Yuyuantan_(20211022101512).jpg
// https://commons.wikimedia.org/wiki/File:Beijing_TV_Tower_1(2007-07)(_small).JPG
const gold=0xe1b968,pale=0xf1cf85,bronze=0x856439,iron=0x4a5054,shadow=0x333338
const at=(a,r,h)=>[r*Math.cos(a),r*Math.sin(a),h]
const loop=(h,r,n=96)=>lift(disc(0,0,r,n),h)

function rotary(m){
  const strip=(z,r,h,s,color,kind='metal',n=96)=>m.ring(loop(z,r,n),loop(h,s,n),color,kind)
  function ribs(z,r,h,s,count,color,w=.09,d=.09){
    for(let i=0;i<count;i++){
      const a=i*tau/count
      m.beam(at(a,r,z),at(a,s,h),w,d,color,'metal',[-Math.sin(a),Math.cos(a),0])
    }
  }
  function panes(z,r,h,s,count,color,trim=bronze){
    const row=Math.round(z)
    for(let i=0;i<count;i++){
      const a=i*tau/count,b=(i+1)*tau/count
      m.glass([at(a,r,z),at(b,r,z),at(b,s,h),at(a,s,h)],color,i,row,i+1,row+1)
    }
    ribs(z,r,h,s,count,trim,.085,.095)
    strip(h-.049,s+.045,h+.05,s+.045,trim,'metal',count)
  }
  return {strip,ribs,panes}
}

function lantern(m){
  const {strip,ribs,panes}=rotary(m)
  strip(195.6,6.78,195.6,10.52,shadow)
  strip(195.6,10.52,207.8,10.52,gold)
  ribs(195.6,10.56,207.8,10.56,24,bronze,.15,.18)
  for(const z of [198.05,200.5,202.95,205.4])strip(z,10.53,z+.045,10.53,0xb89151)
  strip(207.8,10.52,207.8,9.8,iron)
  strip(207.8,9.8,209,9.8,shadow)
  strip(209,9.8,209,12.22,shadow)
  for(let i=0;i<24;i++){
    const a=tau*i/24
    m.beam(at(a,10.13,207.6),at(a,12,209),.18,.16,iron)
    m.beam(at(a,10.17,208.15),at(a,12.98,208.15),.1,.15,iron)
    m.beam(at(a,12.15,208.15),at(a,12.15,i%3?206.7:202.6),.058,.055,iron)
  }
  strip(209,12.22,210.65,12.22,gold,'metal',48)
  panes(210.65,12.22,212.93,12.22,48,0x425465)
  strip(212.93,12.22,216.45,12.22,gold,'metal',48)
  for(const z of [213.7,214.1])strip(z,12.26,z+.09,12.26,bronze)
  for(const [lo,hi] of [[209,210.65],[212.93,216.45]])ribs(lo,12.25,hi,12.25,48,bronze)

  // Radial soffit joints cross a circular row of recessed light fittings.
  strip(216.45,12.22,220.12,17.62,0xba9354)
  ribs(216.45,12.25,220.12,17.67,96,bronze,.085,.07)
  for(let i=0;i<32;i++){
    const a=(i+.5)*tau/32
    const inset=(r,off)=>disc(0,0,r,12).map(([x,y])=>{
      const p=at(a,15.1+x*.826,218.407+x*.562-off)
      return [p[0]-y*Math.sin(a),p[1]+y*Math.cos(a),p[2]]
    })
    m.face('metal',iron,inset(.41,.052))
    m.face('metal',0x292b2a,inset(.29,.07))
  }
  strip(220.12,17.62,220.55,17.62,gold)
  strip(220.55,17.62,220.55,18.59,shadow)
  strip(220.55,18.59,221,18.59,bronze)
  const rows=[[221,18.59],[223.8,19.77],[225.15,20.34],[228.45,21.73],
    [230,22.37],[231.35,22.37],[234.42,22.37],[235.72,22.37]]
  const colors=[0x1f344a,0x344459,0x263c56,0x405675,0x2e4864,0x486b85,0x31485d]
  for(let i=0;i<colors.length;i++)panes(...rows[i],...rows[i+1],96,colors[i],0xa18c69)
  strip(235.72,22.37,236.57,22.37,gold)
  ribs(235.72,22.38,236.57,22.38,96,bronze)
  strip(236.57,22.37,236.57,21.12,0xc9ae78,'roof')
  strip(236.57,21.12,238,21.12,gold)
  strip(238,21.12,238,12.32,0xb5a88b,'roof')
  // Observation cage curls inwards above the parapet, leaving an open deck.
  for(const [z,r,h,s] of [[236.5,21.18,240.4,21.18],[240.4,21.18,240.95,20.62]]){
    ribs(z,r,h,s,96,iron,.068,.063)
  }
  for(const z of [236.9,237.47,238.1,238.84,239.62,240.4,240.95]){
    const r=z>240.4?20.62:21.17
    strip(z,r,z+.051,r,iron)
  }
  for(let i=0;i<12;i++){
    const a=tau*(i+.22)/12
    m.beam(at(a,20.25,238),at(a,20.25,239.28),.14,.14,iron)
    m.beam(at(a,19.94,239.25),at(a,20.62,239.33),.38,.22,0xadb3af)
  }
  strip(238,12.32,240,15.15,gold)
  strip(240,15.15,240,12.59,bronze,'roof')
  panes(240,12.59,242.23,12.59,48,0x263341)
  strip(242.23,12.59,242.84,12.88,pale,'metal',48)
  panes(242.84,12.88,247.2,13.76,48,0x293f50)
  strip(247.2,13.76,249.5,14.24,gold,'metal',48)
  strip(248.2,14.04,248.32,14.08,bronze)
  ribs(247.2,13.79,249.5,14.28,48,bronze,.12,.105)
  strip(249.5,14.24,255,7.63,gold,'roof')
  ribs(249.5,14.32,255.04,7.64,48,bronze,.15,.135)
  strip(255,7.63,260.8,7.63,gold)
  ribs(255,7.64,260.8,7.64,48,bronze,.1,.1)
  m.cap(loop(260.8,7.63),0x938675)
  ribs(260.8,6.3,261.93,6.3,32,iron)
  for(const z of [261.36,261.93])strip(z,6.3,z+.085,6.3,iron)
  ribs(260.8,5.91,264.6,5.91,8,0xb7bcb9)
}

function mast(m){
  const steel=0x737270,red=0xa5272b,white=0xeeeae2
  // Rectangular lower antenna housing with ladder rails and projecting
  // broadcast panels on four faces. The top radome changes to round sections.
  function housing(z,h,w,step){
    for(let k=0;k<4;k++){
      const a=k*tau/4
      const point=(u,r,b)=>[r*Math.cos(a)-u*Math.sin(a),r*Math.sin(a)+u*Math.cos(a),b]
      const beam=(u,r,b,v,s,c,d,e,color)=>m.beam(point(u,r,b),point(v,s,c),d,e,color)
      for(const x of [-w/2,-.49,.49])beam(x,w/2+.06,z,x,w/2+.06,h,.12,.12,steel)
      for(let b=z+.5;b<h;b+=step){
        beam(-w/2,w/2+.05,b,w/2,w/2+.05,b,.1,.11,iron)
        beam(-.48,w/2+.17,b,.48,w/2+.17,b,.14,.12,steel)
        beam(0,w/2+.12,b,0,w/2+.81,b-.46,.14,.13,iron)
        beam(0,w/2+.12,b-.78,0,w/2+.81,b-.46,.07,.07,iron)
      }
    }
  }
  for(const [z,h,w,n] of [[260.77,297.8,5.55,14],[297.8,326.7,4.37,10]]){
    m.box(0,0,z,w,w,h-z,0xb0a18a)
    housing(z,h,w,(h-z)/n)
  }
  m.ring(lift(rect(4.37,4.37),326.7),lift(rect(5.45,5.45),328.65),0xa79c89)
  for(const [z,w] of [[297.8,7.2],[328.75,5.5],[363,4.15]]){
    m.box(0,0,z-.32,w,w,.38,steel)
    for(const s of [-1,1]){
      for(const h of [.46,.98]){
        m.box(0,w*s/2,z+h,w,.09,.085,iron)
        m.box(w*s/2,0,z+h,.09,w,.085,iron)
      }
      for(let j=0;j<4;j++){
        const x=w*(j/4-.5)
        m.box(x,w*s/2,z,.09,.09,1.06,iron)
        m.box(w*s/2,-x,z,.09,.09,1.06,iron)
      }
    }
  }
  const lower=[328.78,334.6,341.3,347.7,354.6,363]
  for(let i=1;i<lower.length;i++)m.box(0,0,lower[i-1],2.65,2.65,lower[i]-lower[i-1],i%2?red:white)
  housing(329,363,2.65,1.55)
  for(const s of [-1,1]){
    for(const [z,x,h] of [[301,3.75,4.16],[360,2.46,2.27]]){
      m.box(s*x*.5,0,z+.51,x,.15,.14,iron)
      m.box(s*x*.5,0,z+h-.36,x,.15,.14,iron)
      m.box(s*x,0,z,.26,.83,h,white)
      m.box(s*x,0,z+.48*h,.3,.89,.21,steel)
    }
  }
  const top=[363,369.2,374,380,385.7,390.6,396.4,397.2,402.75,405]
  for(let j=1;j<top.length;j++){
    const r=j<=3?1.39:j<=6?1.07:j===7?.97:j===8?.58:.135
    const c=j===7?gold:j===9?steel:j%2?white:0xe1442b
    m.solid(disc(0,0,r,24),top[j-1],top[j]-top[j-1],c)
  }
  m.box(0,0,397.06,3.2,.12,.1,steel)
}

// Filter the small casting seams at a distance. The long streaks and colour
// variation follow the actual taper and stay in the same place on orbit.
function concrete(mat){
  mat.customProgramCacheKey=()=>'broadcast-concrete-1'
  mat.onBeforeCompile=shader=>{
    const varying='varying vec3 vCast;\n'
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvCast=position;')
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 grid=vec2(atan(vCast.y,vCast.x)*12.73239545,vCast.z/1.22);
      vec2 px=min(fwidth(grid),vec2(1.0));
      vec2 seam=abs(fract(grid+.5)-.5);
      vec2 line=(1.-smoothstep(vec2(.017)-px*.48,vec2(.024)+px*.48,seam))*
        (1.-smoothstep(vec2(.19),vec2(.98),px));
      float cell=fract(sin(dot(floor(grid),vec2(17.32,78.23)))*4213.);
      float streak=sin(grid.x*3.141593+.062*vCast.z)*sin(grid.x*2.356194);
      diffuseColor.rgb*=.975+.038*cell+.024*streak-.106*line.x-.164*line.y+
        .022*sin(floor(grid.y)*.62);
    `)
  }
}

export function buildBroadcast({group,xy,osm,trees,invalidate}){
  const building=envelope({group,xy,osm,trees,invalidate})
  const m=building('中央广播电视塔',405,east,north)
  group.userData.entries.at(-1).oid=403383764
  m.ring(loop(22.65,14.57),loop(195.6,6.78),0xc8b89b,'stone')
  lantern(m)
  mast(m)
  m.finish()
  concrete(group.children.find(mesh=>mesh.name==='中央广播电视塔 · stone').material)
  const base=building('中央广播电视塔 · 塔座与栈桥',22.75,east,north,0,undefined,6)
  group.userData.entries.at(-1).oid=652347738
  buildTerraces(base,rotary(base))
  base.finish()
}
