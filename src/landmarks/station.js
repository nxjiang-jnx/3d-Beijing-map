import * as T from 'three'

// Beijing Station. Metres east and south of the entrance, rotated to the
// platform axis. OSM contributors, ODbL, relation 7033336, outer way 24850763,
// inner ways 478394131/2, clock roofs 228246706/713. Roof positions checked
// against Beijing-3 June and December 2025, allowing for opposite parallax.
// https://www.openstreetmap.org/relation/7033336
// https://www.chinanews.com/cul/2019/10-11/8976355.shtml
// https://www.travelchinaguide.com/images/photogallery/2015/beijing-train-station.jpg
// https://commons.wikimedia.org/wiki/File:Beijing_Railway_Station_panorama.jpg
// https://commons.wikimedia.org/wiki/File:Beijing_Railway_Station_from_East_Footbridge_(20210521183213).jpg
const angle=Math.atan(.022), c=Math.cos(angle), s=Math.sin(angle)
const geo=([x,z])=>[116.3908+(2579.25+c*x+s*z)/85500,39.914-(1257.24+c*z-s*x)/111034]
const rect=(a,b,d,e)=>[[a,b],[d,b],[d,e],[a,e]]
// Split around the open courtyards so the exclusion test retains both voids.
export const stationBounds=[
  [[-108.4,-2],[-84.1,-1.9],[-84.1,11.1],[-18,11.1],[-18,.1],[17.7,.1],
    [17.7,11.3],[94.9,11.3],[94.9,-1.3],[117.6,-1.3],[117.6,32.2],
    [79.7,32],[39.8,32.3],[-40,32.3],[-80.9,32.2],[-108.4,32.2]],
  rect(-108.4,32.2,-80.9,52.4),[[-40,32.3],[39.8,32.3],[40,51.8],[-40,52.5]],
  [[79.7,32],[117.6,32.2],[117.6,51.5],[79.9,51.5]],
  [[-108.4,52.4],[-80.9,52.4],[-40,52.5],[40,51.8],[79.9,51.5],[117.6,51.5],
    [117.6,83],[29.7,83],[29.7,88],[-27.3,88],[-27.3,82.5],[-108.4,82.6]],
  // Continuous arch canopy 478394150 and elevated concourse 1220242283.
  [[334,115.1],[310.4,106.3],[269.7,96.7],[215.8,89.6],[-230.5,92.8],[-231.8,158.3],
    [-274.5,158.5],[-274.9,262.2],[168.9,263.1],[226.4,256.1],[227.1,151.2],[268.5,154.4],[318,159.6]],
  rect(-13.6,88,14.4,258.7)
].map(loop=>loop.map(geo))

const sand=0xd5bda0,cream=0xeee1c9,bronze=0x91623d,teal=0x32605b,glass=0x435362,
  slate=0x777978,gold=0xc9863e
const sides=[-1,1],pi=Math.PI

export function buildStation({group,xy,osm,trees,invalidate}) {
  const [X,Z]=xy(...geo([0,0]))
  const sets={},colors=new Map()
  function put(mesh,kind,name){
    mesh.name='北京站 · '+name
    mesh.position.set(X,0,Z)
    mesh.rotation.y=angle
    Object.assign(mesh.userData,{kind,base:mesh.material,preserve:true})
    group.add(mesh)
  }
  function quad(a,b,d,e,col,type='building'){
    const buf=sets[type]??={p:[],i:[],c:[]},n=buf.p.length/3
    if(!colors.has(col))colors.set(col,new T.Color(col).toArray())
    const rgb=colors.get(col)
    for(const p of [a,b,d,e]){buf.p.push(...p);buf.c.push(...rgb)}
    buf.i.push(n,n+1,n+2,n,n+2,n+3)
  }
  // x,z are plan centre, h is the bottom elevation.
  function box(x,z,h,w,d,t,col,type){
    const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,u=h+t
    const p=[[a,h,l],[a,h,r],[b,h,r],[b,h,l]],q=p.map(([x,,z])=>[x,u,z])
    quad(...q,col,type);quad(p[3],p[2],p[1],p[0],col,type)
    for(let i=0;i<4;i++){const j=(i+1)%4;quad(p[i],p[j],q[j],q[i],col,type)}
  }
  function face(x,z,y,w,h,col,type='building'){
    quad([x+w/2,y,z],[x-w/2,y,z],[x-w/2,y+h,z],[x+w/2,y+h,z],col,type)
  }
  const labels=new Map()
  function sign(text,x,z,y,w,h,turn=pi){
    if(typeof document==='undefined')return
    if(!labels.has(text)){
      const cv=document.createElement('canvas')
      cv.width=Math.ceil(192*w/h);cv.height=192
      const g=cv.getContext('2d')
      if(text==='dial'){
        g.fillStyle='#252a30';g.fillRect(0,0,192,192)
        g.translate(96,96);g.fillStyle='#fff5d8';g.textAlign='center';g.textBaseline='middle'
        g.font='bold 24px Arial'
        for(let i=0;i<12;i++){
          if(i%3)g.fillRect(-4,-83,8,19)
          else {g.save();g.translate(0,-75);g.rotate(-i*pi/6);g.fillText(i||12,0,1);g.restore()}
          g.rotate(pi/6)
        }
        g.rotate(-pi/3);g.fillRect(-4,-64,8,73);g.rotate(2*pi/3);g.fillRect(-3,-81,6,89)
      }else{
        g.fillStyle='#cc251f';g.textAlign='center';g.textBaseline='middle'
        g.font='bold 164px KaiTi, STKaiti, "WenQuanYi Zen Hei", serif'
        g.fillText(text,cv.width/2,100,cv.width)
      }
      const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      labels.set(text,new T.MeshBasicMaterial({map,alphaTest:.32,side:T.DoubleSide}))
    }
    const geo=new T.PlaneGeometry(w,h).rotateY(turn).translate(x,y,z)
    put(new T.Mesh(geo,labels.get(text)),'building',text)
  }
  function window(x,z,y,w,h,n,m){
    face(x,z,y,w,h,glass,'glass')
    for(let i=0;i<=n;i++)face(x+w*(i/n-.5),z-.048,y,(i===0||i===n) ? .17 : .085,h,bronze)
    for(let i=0;i<=m;i++)face(x,z-.06,y+h*i/m,w,.082,bronze)
  }
  function arch(x,z,y,w,h,rise,col){
    const top=u=>y+h+rise*(1-u*u)
    for(let i=-6;i<6;i++){
      const u=i/6,v=(i+1)/6,a=x+u*w/2,b=x+v*w/2
      quad([a,y+h,z],[a,top(u),z],[b,top(v),z],[b,y+h,z],col,'glass')
      quad([a,top(u),z],[a,top(u)+.22,z],[b,top(v)+.22,z],[b,top(v),z],bronze)
    }
  }
  function eaves(x,z,y,w,h){
    box(x,z,y-.45,w*.9,w*.9,.43,teal,'roof')
    for(let k=0;k<4;k++){
      const point=(u,t,dy=0)=>{
        const a=w*.5*(1-.94*t),b=a*u
        return [x+[a,b,-a,-b][k],y+h*t*t+.56*Math.pow(Math.abs(u),5)*(1-t)+dy,z+[b,-a,-b,a][k]]
      }
      for(let i=-12;i<12;i++){
        const u=i/12,v=(i+1)/12
        for(let j=0;j<5;j++){
          const t=j/5,q=(j+1)/5
          quad(point(u,t),point(v,t),point(v,q),point(u,q),i%2?0xc77d39:0xd78f44,'roof')
          if(i===-12)quad(point(u,t),point(u,t,.19),point(u,q,.19),point(u,q),gold,'roof')
        }
        quad(point(u,0),point(u,0,-.24),point(v,0,-.24),point(v,0),bronze,'roof')
      }
    }
  }
  function finial(x,z,y){
    for(let i=0;i<12;i++){
      const at=(j,r,h)=>[x+r*Math.cos(j*pi/6),y+h,z+r*Math.sin(j*pi/6)]
      for(const [a,b,h,k] of [[.44,.33,0,.35],[.33,.52,.35,1],[.52,.26,1,1.45],[.26,.035,1.45,2]])
        quad(at(i,a,h),at(i,b,k),at(i+1,b,k),at(i+1,a,h),bronze,'roof')
    }
  }
  function tower(x){
    const z=15
    box(x,z,0,8.8,9,27.6,sand)
    for(let i=0;i<4;i++)window(x,10.42,7+i*5.67,2.05,2.36,2,2)
    for(const n of sides)box(x+n*3.3,10.47,5,.3,.34,22,cream)
    box(x,z,27,9.3,9.5,.75,gold)
    box(x,z,27.75,9.8,9.8,.52,cream)
    box(x,z,28.27,7.5,7.5,6.17,cream)
    for(let k=0;k<4;k++){
      const t=k*pi/2
      sign('dial',x+3.78*Math.sin(t),z+3.78*Math.cos(t),31.34,4.44,4.44,t)
      for(const n of sides)for(let j=0;j<8;j++){
        const a=n*2.98
        box(x+3.76*Math.sin(t)+a*Math.cos(t),z+3.76*Math.cos(t)-a*Math.sin(t),28.86+j*.66,.28,.28,.32,bronze)
      }
    }
    eaves(x,z,34.7,12.4,2.45)
    box(x,z,35.5,7,7,2.8,teal,'roof')
    for(let j=-3;j<=3;j++)box(x+j,11.45,35.65,.25,.4,2.2,gold,'roof')
    eaves(x,z,38,10.2,3);finial(x,z,41)
  }
  // Central hall and 35 m square doubly curved shell.
  box(0,47.1,0,51,69.8,26.9,sand)
  box(0,84.9,0,57,6.2,19.2,sand)
  box(0,46.8,26.9,51.8,70.8,.42,slate,'roof')
  const shell=(a,b)=>[a*17.7,34-3.35*(a*a+b*b),43+b*17.7]
  for(let i=-12;i<12;i++)for(let j=-12;j<12;j++){
    const a=i/12,b=j/12,d=1/12
    quad(shell(a,b),shell(a,b+d),shell(a+d,b+d),shell(a+d,b),i%2?0xb3b8bd:0xbabec0,'roof')
    if(j===-12||j===11){
      const t=j<0?-1:1
      quad([17.7*a,27.25,43+t*17.7],shell(a,t),shell(a+d,t),[17.7*(a+d),27.25,43+t*17.7],slate,'roof')
      quad([t*17.7,27.25,43+a*17.7],shell(t,a),shell(t,a+d),[t*17.7,27.25,43+(a+d)*17.7],slate,'roof')
    }
  }
  for(let i=-1;i<=1;i++){
    const x=i*12
    window(x,12,8.4,8.2,17.1,4,14)
    arch(x,12,8.4,8.2,17.1,.81,glass)
    for(let j=-12;j<12;j++){
      const pt=(t,y,z)=>[x+t*.5,26.35+1.1*(1-(t/12)**2)+y,z]
      for(const [a,b,col] of [[0,.21,teal],[.21,.71,gold],[.71,.82,bronze]])
        quad(pt(j,a,11),pt(j,b,11),pt(j+1,b,11),pt(j+1,a,11),col,'roof')
      quad(pt(j,.82,11),pt(j,.82,13),pt(j+1,.82,13),pt(j+1,.82,11),gold,'roof')
      quad(pt(j,0,11),pt(j,0,12.2),pt(j+1,0,12.2),pt(j+1,0,11),bronze,'roof')
      quad([x+j*.5,26.3,12.15],pt(j,0,12.15),pt(j+1,0,12.15),[x+(j+1)*.5,26.3,12.15],sand)
    }
    for(const n of sides){
      box(x+n*4.94,11.95,8.6,1.18,.37,17.8,cream)
      for(let j=0;j<14;j++){
        const u=x+n*4.94,y=9.45+j*1.2
        quad([u-.43,y,11.74],[u,y+.55,11.74],[u+.43,y,11.74],[u,y-.55,11.74],0x62564a)
      }
      box(x+n*1.09,12,27.5,.12,.15,5,slate)
    }
    sign('站京北'[i+1],x,11.75,32.1,4.9,5)
    sign(['STATION','RAILWAY','BEIJING'][i+1],x,11.73,29.35,8.15,1.64)
  }
  for(const x of [-18,-6,6,18]){
    box(x,11.94,8.5,1.23,1.4,20.65,cream)
    box(x,11.94,26,.94,1.5,2.9,bronze)
    box(x,11.94,29.1,1.67,1.71,.38,gold,'roof')
  }
  for(const n of sides){
    window(n*22,11.98,6,4.79,19.5,3,13)
    tower(n*30)
    wing(n)
  }
  entrance()
  platforms()

  function wing(n){
    const x=61*n
    box(x,22,0,55,19.7,23.7,sand)
    box(x,22,23.7,56,20,.45,slate,'roof')
    for(let i=0;i<7;i++){
      const u=(39.3+i*7.25)*n
      window(u,12.06,6.2,5.8,10.65,4,5)
      arch(u,12.06,6.2,5.8,10.65,.63,glass)
      for(const j of sides)box(u+j*1.47,11.87,5.78,.34,.51,11.55,cream)
      window(u,12.06,20.15,5.76,2.37,4,1)
      face(u+3.56*n,12.01,20.2,1.06,2.25,gold)
    }
    for(const y of [5.3,19.55,22.85])box(x,12,y,55.2,.93,.46,y===5.3?cream:bronze)
    // Open courtyards between the front gallery and the rear waiting rooms.
    box(32.75*n,44,0,14.5,30,16.7,sand)
    box(32.75*n,44,16.7,14.5,30,.43,slate,'roof')
    box(84.15*n,43,0,8.4,23,15,sand)
    box(57*n,67.55,0,63,30.1,16.3,sand)
    box(57*n,67.55,16.3,63,30.1,.4,slate,'roof')
    for(let i=0;i<13;i++)for(const y of [3.2,10.1]){
      face(n*(29.1+4.55*i),82.69,y,3.52,4.1,glass,'glass')
      face(n*(29.1+4.55*i),52.42,y,3.52,4.1,glass,'glass')
    }
    const u=n*98.6
    box(u,13.6,0,20.3,30.6,23.5,sand)
    box(u,13.6,23.5,20.9,31.2,.45,slate,'roof')
    box(u,56,0,20.3,54.2,16.5,sand)
    box(u,56,16.5,20.5,54.2,.43,slate,'roof')
    if(n>0){
      box(113.2,40.9,0,8.86,83.6,13.8,sand)
      box(113.2,40.9,13.8,8.97,83.7,.41,slate,'roof')
      for(const y of [1.2,8])window(113.2,-.98,y,6.5,4.75,3,2)
    }
    for(const y of [8,11,14]){
      face(n*35.65,12.05,y,2.13,1.15,glass,'glass')
      face(n*86.45,12.05,y,2.23,1.15,glass,'glass')
    }
    for(let i=-1;i<=1;i++){
      window(u+i*4.35,-1.82,7.6,3.73,9.7,2,4)
      window(u+i*5,-1.82,20,4.35,2.43,3,1)
      window(u+i*4.45,-1.82,.35,4,4.5,2,2)
    }
    for(const y of [5.12,19.36,22.93])box(u,-1.78,y,20.92,1,.49,bronze)
    box(u,5,23.9,9.2,9.2,3.12,cream)
    window(u,.3,24.12,7.9,2.54,4,1)
    eaves(u,5,27.2,12.65,2.4);finial(u,5,29.6)
    for(let j=0;j<6;j++){
      const z=2.3+j*4.45
      quad([108.8*n,7,z-1.74],[108.8*n,7,z+1.74],[108.8*n,17,z+1.74],[108.8*n,17,z-1.74],glass,'glass')
    }
    // Low covered arcade in front of the two projecting wings.
    box(n*53.5,5.4,0,70,13,5.23,sand)
    box(n*53.5,5.4,5.23,70.3,13.69,.37,slate,'roof')
    for(let j=0;j<23;j++){
      const a=n*(20.1+3.03*j)
      window(a,-1.16,.16,2.36,3.2,2,1)
      arch(a,-1.16,.16,2.36,3.2,1.03,glass)
    }
    if(n>0){sign('出 站 口',73,-1.5,7.91,10.7,2.3);sign('EXIT',73,-1.5,6.25,6,1.3)}
  }
  function entrance(){
    box(0,-1,0,36.9,26,9.29,cream)
    box(0,-1,9.29,37.4,26.4,.4,slate,'roof')
    for(const x of [-12,0,12]){
      window(x,-14.05,.11,10.75,7.85,8,2)
      for(let j=-4;j<=4;j++)box(x+j*1.31,-14.15,.1,.09,.23,4.2,cream)
      for(let j=-5;j<=5;j++)face(x+j,-14.07,8.54,.65,.48,bronze)
    }
    for(const x of [-18,-6,6,18])box(x,-14.2,0,1.13,.8,10.1,cream)
    sign('进 站 口',0,-14.3,12.24,11.8,2.6);sign('ENTRANCE',0,-14.29,10.45,9.8,1.39)
    for(const a of [-4,0,4])box(a,-14,9.65,.09,.11,3,slate)
  }
  function platforms(){
    // The outer two spans are half vaults. Match the staggered west edge
    // and decrease the length of the roof at the east throat. Mapped
    // cross sections are [xNorth,zNorth,xSouth,zSouth].
    const north=[[-230.5,92.8,-231.8,158.3],[215.8,89.6,227.1,151.2],
      [269.7,96.7,268.5,154.4],[310.4,106.3,302,158],[334,115.1,318,159.6]]
    const south=[[-274.5,158.5,-274.9,262.2],[-231.8,158.3,-231.8,262.3],
      [168.9,152.13,168.9,263.1],[227.1,151.2,226.4,256.1]]
    const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
    for(let j=0;j<5;j++){
      const path=j<2?north:south,lo=[0,1/3,0,.4,.8][j],hi=[1/3,1,.4,.8,1][j]
      const at=([x,z,X,Z],u,y=0)=>{
          const t=lo+(hi-lo)*u,phase=j===0 ? .5+u*.5 : j===4 ? u*.5 : u
        return [x+t*(X-x),9+4*Math.sin(pi*phase)+y,z+t*(Z-z)]
      }
      for(let p=1;p<path.length;p++){
        const left=path[p-1],right=path[p],count=Math.max(1,Math.round((right[0]-left[0])/33.4))
        for(let i=0;i<count;i++){
          const section=t=>mix(left,right,(i+t)/count)
          const a=section(0),b=section(1),rib=section(.023)
          for(let k=0;k<16;k++){
            const u=k/16,v=(k+1)/16
            quad(at(a,u),at(a,v),at(b,v),at(b,u),j>0&&j<4&&k===7?0x658185:k%2?0xd8d6ce:0xdedcd5,'roof')
            quad(at(a,u,.08),at(a,v,.08),at(rib,v,.08),at(rib,u,.08),0x959da1,'roof')
            if(!i&&p===1||i===count-1&&p===path.length-1){
              const edge=!i&&p===1?a:b
              quad(at(edge,u),at(edge,v),at(edge,v,-.55),at(edge,u,-.55),0x9a9a92,'roof')
            }
          }
          const [x,,z]=at(a,0)
          if(j)box(x,z,0,.65,.75,9.05,slate)
        }
      }
    }
    box(.4,173.35,6.8,28,170.7,8.1,slate)
    for(let j=0;j<8;j++){
      const z=99+j*21.2
      box(.4,z,14.9,19,19.8,.66,0xa4a6ae,'roof')
      for(const n of sides)box(.4+n*13.7,z,12,.63,20.5,2.57,glass,'glass')
    }
  }
  for(const [key,buf] of Object.entries(sets)){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(buf.p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(buf.c,3))
    g.setIndex(buf.i);g.computeVertexNormals()
    const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
      metalness:key==='glass' ? .32 : .03,roughness:key==='glass' ? .21 : .78})
    if(key!=='roof'){
      mat.customProgramCacheKey=()=> 'station-'+key
      mat.onBeforeCompile=shader=>{
        shader.vertexShader='varying vec3 stationP;\n'+shader.vertexShader.replace(
          '#include <begin_vertex>','#include <begin_vertex>\nstationP=position;')
        shader.fragmentShader='varying vec3 stationP;\n'+shader.fragmentShader.replace(
          '#include <color_fragment>','#include <color_fragment>\n'+(key==='glass'?`
          float sky=smoothstep(3.,26.,stationP.y);
          float pane=fract(dot(floor(stationP.xy/vec2(1.87,1.26)),vec2(.375,.247)));
          diffuseColor.rgb*=.76+.32*pane+.72*sky;
          diffuseColor.rgb+=vec3(.013,.017,.024)*sky;
          `:`
          vec2 stone=vec2(stationP.x+stationP.z,stationP.y)/vec2(1.17,.75);
          vec2 fw=max(fwidth(stone),vec2(.0001));
          vec2 edge=.5-abs(fract(stone)-.5);
          vec2 line=1.-smoothstep(-fw*.5,fw*.5+.023,edge);
          float joint=max(line.x,line.y)*(1.-smoothstep(.25,.8,max(fw.x,fw.y)));
          float tone=fract(dot(floor(stone),vec2(.341,.073)));
          diffuseColor.rgb*=1.+.055*(tone-.5)-.33*joint;
          `))
      }
    }
    put(new T.Mesh(g,mat),key==='glass'?'building':key,{glass:'玻璃',roof:'屋面',building:'站房'}[key])
  }
}
