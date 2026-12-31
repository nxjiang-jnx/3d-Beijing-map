import {apmShop} from './apmSurface.js'
import {commerceSites as plans} from './wfCommerceBounds.js'
import {line,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// East Chang'an Avenue 2 and the adjacent Taijichang courts.
// https://www.openstreetmap.org/way/33459080
// https://www.openstreetmap.org/way/478326355
// https://commons.wikimedia.org/wiki/File:Ministry_of_Commerce_of_China_(20210527180200).jpg
// https://commons.wikimedia.org/wiki/File:Ministry_of_Commerce_of_the_People's_Republic_of_China.jpg
// 2025-06 and 2025-12 Beijing-3. Observed double windows, deep
// gallery under the roof and three separate roof fields. The raw
// 28.3 m value is close to the wings. Centre and gallery elevations
// are estimated from photo ratios, as are the rear-court details.
const {PI,sin,cos}=Math
const roof='roof',ground='ground',wall='wall'
const pale=0xe0dbd0,stone=0xbfb7a7,grey=0x969184,tile=0x7c7264
const slate=0x555c61,iron=0x373839,steel=0x929b9f,glass=0x95b5d4
const green=0x687f52,bronze=0x976f43

function gallery(s,x,z,w,d,h,n){
  const a=-.007
  s.block('plain',x,z,h,w-4.01,d-3.93,4.41,iron,'building',a)
  s.block('metal',x,z,h+4.34,w+3.75,d+4.26,.45,iron,roof,a)
  s.block('ceramic',x,z,h+4.79,w+3.48,d+3.98,.27,slate,roof,a)
  s.block('concrete',x,z,h+5.06,w-4.94,d-5.28,.34,grey,roof,a)
  for(const f of [-1,1]){
    const e=line(s,[x-w/2,z+f*(d/2-1.85)+.0035*w],[x+w/2,z+f*(d/2-1.85)-.0035*w],-f)
    const step=(w-4.07)/n
    for(let j=0;j<n;j++){
      const u=2.03+(j+.5)*step
      e.pane('glass',u,.32,h+.26,step-.24,3.95,glass)
      e.box('metal',u,.39,h+.29,.093,.14,3.93,steel)
      e.box('metal',u,.41,h+2.48,step,.14,.12,iron)
      e.box('metal',u+.5*step,.47,h,.18,.54,4.39,bronze)
    }
    for(let j=0;j<2*n;j++)e.box('metal',1.42+(j+.5)*(w-2.84)/(2*n),1.66,h+4.1,.14,4.16,.27,iron)
    e.box('metal',w/2,1.08,h+5.26,w-4.53,.83,.56,slate,roof)
  }
  equipment(s,x-w*.268,z,h+5.42,Math.max(3,Math.round(w/13)),a)
  equipment(s,x+w*.268,z,h+5.42,Math.max(3,Math.round(w/15)),a)
}

function ministry(s){
  const bodies=[
    [96.21,162.47,809.17,842.49,26.91,8,15],
    [171.91,274.69,814.62,841.89,31.84,9,24],
    [282.93,348.79,807.92,841.19,26.91,8,15]]
  for(const [x,X,z,Z,h,floors,n] of bodies){
    const r=[[x,z],[X,z-(X-x)*.007],[X+.16,Z-(X-x)*.007],[x+.16,Z]]
    const w=X-x,d=Z-z
    s.extrude('stone',r,.16,h-.19,pale)
    s.cap('granite',r,h,stone,roof)
    for(let i=0;i<4;i++){
      const e=line(s,r[i],r[(i+1)%4]),{l,box,pane}=e
      const N=i%2?Math.floor(l/4.47):n,D=(l-5.17)/N,pitch=(h-2.42)/floors
      box('granite',l/2,.092,.16,l,.48,1.51,grey)
      box('granite',l/2,.14,h-.61,l+.52,.69,.68,stone)
      box('metal',l/2,.14,h+.07,l+.49,.58,.14,iron)
      for(let j=0;j<N;j++){
        const u=2.58+(j+.5)*D
        for(let k=0;k<floors;k++){
          if(!i&&n===24&&Math.abs(j-(N-1)*.5)<4&&k<4)continue
          const y=1.16+k*pitch
          for(const t of [-1,1]){
            const v=u+t*D*.188
            pane('plain',v,.082,y,D*.345,pitch*.735,iron)
            pane('glass',v,.139,y+.11,D*.304,pitch*.68,glass)
            pane('metal',v,.168,y+.56,D*.324,.075,stone)
          }
          box('granite',u,.093,y-.14,D*.79,.43,.16,stone)
        }
        if(i%2===0)box('stone',u-D*.5,.082,1.66,.17,.19,h-2.84,0xd0c9bb)
      }
      if(!i)for(const u of [1.38,l-1.38])
        for(let j=0;j<floors;j++)pane('glass',u,.14,1.23+j*pitch,.91,pitch*.65,glass)
    }
    gallery(s,(x+X)/2,(z+Z)*.5-w*.0035,w,d,h,n)
  }
  for(const [x,X,z,Z] of [[162.5,172.06,832.13,841.9],[274.68,283.08,827.14,841.26]])
    publicWing(s,[[x,z],[X,z],[X,Z],[x,Z]],22.54,7,stone)
  const e=line(s,[171.91,814.62],[274.69,813.9]),{box,pane}=e,u=e.l/2
  box('granite',u,4.52,.16,34.51,9.36,13.32,stone)
  box('stone',u,4.71,13.43,35.39,9.82,1.11,pale)
  box('metal',u,4.74,14.53,36.42,10.49,.46,iron,roof)
  box('granite',u,4.58,14.97,35.73,10.16,.21,stone,roof)
  box('plain',u,9.26,.73,26.23,.42,11.91,iron)
  for(let i=-2;i<=2;i++){
    const m=u+i*5.24
    for(let k=-1;k<=1;k++)pane('darkGlass',m+k*1.42,9.57,.97,1.31,5.67,glass)
    pane('glass',m,9.58,7.71,4.01,3.45,glass)
    pane('metal',m,9.64,10.26,4.07,.17,bronze)
    box('granite',m-2.62,9.68,.77,1.28,1.32,11.83,pale)
  }
  box('granite',u+13.1,9.68,.77,1.28,1.32,11.83,pale)
  for(let k=0;k<4;k++)box('granite',u,8.97+k*.15,11.87+k*.32,28.17+k*.41,2.08,.19,pale)
  box('metal',u,12.63,6.51,29.97,7.81,.96,iron)
  for(let k=0;k<6;k++)box('granite',u,12.53-k*.26,.16+k*.125,32.44-k*.36,14.09-k*.58,.13,stone,ground)
  for(const f of [-1,1]){
    box('stone',u+f*15.81,15.33,.19,1.72,1.61,5.57,stone)
    box('metal',u+f*15.81,15.33,5.76,2.12,2.17,.47,iron)
  }
}

function grounds(s){
  for(const [id,h,n,c] of [[24,4.14,1,grey],[29,3.21,1,stone],[35,10.16,3,pale],
      [36,12.97,4,stone],[38,11.19,3,0xb5977f],[39,11.52,3,0xaaa599],[40,13.84,4,grey],
      [46,12.91,4,stone],[48,11.71,3,pale],[50,8.79,2,0xab805e],[51,14.82,4,stone],
      [55,11.31,3,0xa0998b],[72,4.86,1,0xb0a79b],[87,11.24,3,grey],[88,11.06,3,stone]])
    publicWing(s,plans[id],h,n,c)
  for(const row of [
    [137.81,881.17,60.15,15.83,11.21,3.69,tile,-.043],[158.65,871.05,18.36,16.42,11.22,3.42,tile,PI/2-.042],
    [118.92,873.42,15.78,12.12,11.23,3.11,tile,PI/2-.043],[138.77,873.02,13.91,11.99,11.24,3.37,tile,PI/2-.041],
    [72.22,860.11,21.46,17.97,8.81,3.73,0xa46550,PI/2+.026],[193.91,946.91,73.63,10.51,11.54,1.83,slate,PI/2-.019],
    [140.76,856.54,48.59,9.57,11.74,2.08,tile,-.04],[176.98,871.74,46.88,9.49,12.93,1.94,tile,PI/2-.012],
    [42.13,875.79,42.51,11.28,10.21,2.19,slate,PI/2-.015],
    [105.86,943.77,11.48,9.13,3.26,1.75,0x9b6150,.009]])
    gardenHip(s,...row)
  equipment(s,73.23,886.17,13.01,4)
  equipment(s,62.34,824.86,14.86,4,.061)
  for(const id of [28,33,37,52,65,71,90,97,98])s.cap('plain',plans[id],.236,green,'green')
  s.extrude('stone',plans[34],.16,1.84,grey,wall)
  s.cap('ceramic',plans[34],2.06,slate,roof)
  for(const [x,z,w,d] of [[220.15,787.11,63.86,38.57],[131.18,894.13,62.42,6.87],[136.2,925.54,4.97,61.66],
    [140.98,942.87,75.68,3.57],[16.03,844.49,49.18,6.81],[24.73,859.23,21.57,26.28],[17.28,898.04,34.26,7.58]])
    s.block('paver',x,z,.119,w,d,.085,0xb4a793,ground)
  for(const [x,z,w,d] of [[142.63,776.3,72.39,14.37],[283.71,775.64,46.85,14.91],[137.47,916.56,74.19,32.51],
    [153.47,953.12,27.47,10.68],[115.52,959.09,24.07,11.41],[20.46,885.07,17.32,16.72]])
    s.block('plain',x,z,.129,w,d,.09,green,'green')
  // The regions tagged #30–32 overlap the playing surface and its
  // blue-roofed sideline canopy in both 2025 acquisitions.
  s.block('plain',50.13,930.61,.211,77.44,37.67,.079,0x828982,ground)
  for(const [x,c] of [[32.43,0x4d806d],[67.88,0x7999b5]]){
    s.block('plain',x,930.59,.29,32.39,29.12,.078,c,ground)
    for(const f of [-1,1]){
      s.block('plain',x+14.49*f,930.59,.374,.15,25.26,.029,pale,ground)
      s.block('plain',x,930.59+12.59*f,.374,29.14,.15,.031,pale,ground)
      s.block('metal',x+14.78*f,930.59,.38,.16,.16,3.48,slate,wall)
      s.block('plain',x+14.14*f,930.59,3.19,.09,1.92,.93,pale,wall)
    }
    s.block('plain',x,930.59,.374,.14,25.18,.029,pale,ground)
    for(let j=0;j<32;j++){
      const q=(r,k)=>[x+r*cos(PI*k/16),930.59+r*sin(PI*k/16),.41]
      s.face('plain',[q(2.27,j),q(2.42,j),q(2.42,j+1),q(2.27,j+1)],pale,ground)
    }
  }
  s.block('metal',87.93,930.96,3.73,6.37,40.72,.27,0x7d8ea6,roof)
  for(let j=0;j<9;j++)for(const f of [-1,1])
    s.block('metal',87.93+f*2.71,911.42+j*4.88,.23,.16,.17,3.51,steel,wall)
}

function lamp(s,x,z){
  const ring=(x,z,r)=>Array.from({length:12},(_,i)=>[x+r*cos(PI*i/6),z+r*sin(PI*i/6)])
  s.extrude('metal',ring(x,z,.23),.22,8.18,bronze,wall)
  s.extrude('granite',ring(x,z,.47),.21,1.86,stone,wall)
  for(let i=0;i<9;i++){
    const a=i*PI*.25,u=i<8?1.18*cos(a):0,v=i<8?1.18*sin(a):0,y=i<8?8.36:9.27
    if(i<8)s.block('metal',x+u*.5,z+v*.5,7.47,1.25,.13,.14,bronze,wall,a)
    s.block('metal',x+u,z+v,7.47,.14,.14,y-7.46,bronze,wall)
    for(let k=-3;k<3;k++){
      const r=.38*Math.sqrt(1-((k+.5)/3)**2)
      s.extrude('lit',ring(x+u,z+v,r),y+(k+3)*.123,.122,0xf3e0bf,wall)
    }
  }
}

export function buildWfCommerce(ctx){
  const s=apmShop(ctx)
  ministry(s)
  grounds(s)
  for(const x of [173.31,270.19])lamp(s,x,768.44)
  const trees=[]
  for(const [x,z] of [[53.52,782.92],[181.84,784.11],[246.21,778.37],[232.74,847.86],[29.52,789.26],
    [4.41,825.26],[15.43,823.52],[22.41,825.11],[29.45,843.32],[16.93,874.34],[19.41,888.12],
    [68.18,848.73],[92.84,857.31],[102.45,901.13],[112.55,910.64],[128.27,904.72],[154.29,905.33],
    [169.71,902.82],[164.73,919.14],[149.79,921.48],[118.49,922.39],[130.28,937.56],[164.39,953.49],
    [115.14,961.81],[141.57,969.67],[178.61,942.02],[99.88,783.34],[116.09,779.77],[134.01,781.54],
    [153.43,785.91],[162.77,779.31],[288.95,782.79],[305.41,783.82],[319.22,781.49]]){
    const r=4.17+.74*sin(x+z)
    trees.push([...s.world(x,z,.22),3.81+r*1.82,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
