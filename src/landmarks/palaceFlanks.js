import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// The two upper halls occupy mapped building:parts. The parent ways
// include the whole terrace and stair. © OpenStreetMap contributors.
// https://commons.wikimedia.org/wiki/File:Hong_Yi_Ge.jpg
// https://commons.wikimedia.org/wiki/File:Beijing_forbidden_city_Belvedere_of_Embodying_Benevolence-20071018-RM-142403.jpg
// https://commons.wikimedia.org/wiki/File:Beijing_(November_2016)_-_386.jpg
// See references.js for contrasting published height figures.
const B='building',red=0x9b3022,gold=0xe8b763,stone=0xe2ded1
const sides=[-1,1]
function tablet({block},b,z,w,h){
  block('plain',0,b,z,w,.16,h,0x76251e,B)
  block('plain',0,b-.1,z+.045,w-.13,.07,h-.09,gold,B)
  block('plain',0,b-.15,z+.092,w-.22,.05,h-.184,0x233961,B)
}
function frieze({block},width,depth,z,height,count){
  for(const k of sides){
    block('tie',0,k*depth,z,width,.3,height*.49,0xfff3db,B,width/count)
    block('dougong',0,k*(depth+.12),z+height*.49,width+.16,.46,height*.51,0xefe7d7,B,2.2)
    block('plain',0,k*(depth+.24),z+height*.47,width,.12,.058,gold,B)
    for(let j=0;j<=count*3;j++){
      const x=width*(j/(count*3)-.5)
      block('plain',x,k*(depth+.36),z+height*.58,.26,.41,.24,0x2e584b,B)
      block('plain',x,k*(depth+.47),z+height*.58+.24,.59,.3,.09,0x544029,B)
    }
  }
}
function screen({block,band},x,n,w,z,H,upper){
  const l=x-w/2,h=z+H
  const panel=(mat,a,b,y,Y,off,col=0xffffff)=>band(mat,[a,n-off,y],[b,n-off,y],Y-y,col,B)
  const num=upper?4:2
  for(let j=0;j<num;j++){
    const a=l+j*w/num,b=a+w/num
    panel('door',a,b,z,h,.026,0xbb8273)
    const sill=upper?z+H*.24:z+.33
    panel(upper?'lattice':'plain',a+.08,b-.08,sill,h-.11,.06,upper?0xf2d2b2:0x391a19)
    if(!upper)for(let i=1;i<16;i++){
      const u=a+.08+(b-a-.16)*i/16
      panel('plain',u-.025,u+.025,sill,h-.11,.084,0x81322a)
    }
    block('plain',a,n-.099,z,.116,.133,H,red,B)
    for(const y of [sill,h-.13,z+H*.57]){
      panel('plain',a,b,y,y+.074,.12,red)
      if(upper)panel('plain',a-.061,a+.072,y,y+.12,.137,gold)
    }
  }
}
function tower(shop,ways,east){
  const main=ways.get(east?638590227:638590229)
  const deck=ways.get(east?638590267:638590268)
  const access=ways.get(east?638590084:638590108)
  const angle=(east?-1:1)*Math.PI/2-.0074
  const building=frame(shop,main.x,main.n,angle)
  const {block,quad}=building
  const local=({x,n})=>[(x-main.x)*Math.cos(angle)+(n-main.n)*Math.sin(angle),
    (n-main.n)*Math.cos(angle)-(x-main.x)*Math.sin(angle)]
  const [u,v]=local(deck),[a,b]=local(access),w=east?28.42:27.02
  const front=v-w/2,run=front-b+access.w/2,span=access.d-.14
  block('base',u,v,.086,62.65,w,3.68,0x918c88,B,3.6)
  block('slab',u,v,3.765,62.8,w+.13,.235,stone,B,1.36)
  for(const k of sides){
    balustrade(building,[a+k*span/2,front,4],[u+k*31.22,front,4])
    balustrade(building,[a+k*span/2,front-run,.12],[a+k*span/2,front,4])
    const count=22
    for(let j=0;j<count;j++)
      block('base',a+k*span/3,front-run*(j+.5)/count,.09,span/3,run/count+.002,3.91*(1-j/count),stone,B,1.7)
  }
  const p=(k,t)=>[a+k*span/6,front-run*t,4.075-3.92*t]
  quad('carving',[p(-1,1),p(1,1),p(1,0),p(-1,0)],0xeee9de,B)
  for(const k of sides)quad('base',[p(k,1),p(k,0),[a+k*span/6,front,.09],[a+k*span/6,front-run,.09]],stone,B)
  // Nine bays. Both outermost bays and the back are solid, six have
  // vertical grilles. A receding upper storey stands on the waist eave.
  block('plaster',0,0,4,45.06,18.75,6.94,0xdba79e,'wall')
  block('base',0,0,4,45.17,18.87,.48,stone,B,2.8)
  for(let i=-4;i<=5;i++){
    block('column',(i-.5)*5,-9.48,4.11,.37,.39,5.28,0xc58375,B)
    if(i&&Math.abs(i)<=3)screen(building,i*5,-9.39,4.47,4.55,4.41,false)
  }
  for(const k of sides){
    block('plain',k*1.09,-9.5,4.04,2.159,.155,4.94,0x8e211b,B)
    block('plain',k*2.1,-9.62,4.04,.13,.11,4.94,red,B)
    block('bronze',k*.24,-9.64,5.65,.19,.08,.23,0xd99250,B)
  }
  frieze(building,45.52,9.62,9,1.99,9)
  tablet(building,-10.44,9.06,1.67,1.7)
  palaceRoof(building,0,0,47.05,20.56,10.98,1.97,40.19,14.1)
  block('plain',0,0,10.84,40.36,14.24,2.24,0x58271e,B)
  block('tie',0,0,12.91,40.76,14.51,.4,0xe5caa7,B,3.5)
  block('plain',0,0,13.31,40.84,14.65,.15,0xd8a45a,B)
  block('door',0,0,13.46,32.31,9.34,4.98,0xa56b62,B,1.42)
  for(let i=-3;i<=3;i++)screen(building,i*4.57,-4.69,4.52,13.46,3.85,true)
  // 10 posts per long side and two intermediate posts at each end.
  for(const k of sides){
    for(let i=0;i<=9;i++)block('plain',40*(i/9-.5),k*7.02,13.46,.31,.32,5.12,red,B)
    for(const sign of sides)block('plain',k*20,sign*2.34,13.46,.32,.31,5.12,red,B)
    for(const [z,H] of [[13.56,.086],[14,.071],[14.37,.1]]){
      block('plain',0,k*7.02,z,40,.108,H,red,B)
      block('plain',k*20,0,z,.108,14,H,red,B)
    }
    for(let i=1;i<72;i++){
      const x=40*(i/72-.5)
      block('plain',x,k*7.02,13.48,.064,.064,.88,i%4?red:gold,B)
    }
  }
  frieze(building,40.4,7.14,17.32,1.28,9)
  for(const k of sides)block('dougong',k*20,0,17.43,.5,14.48,1.17,0xe7d7c4,B,1.78)
  palaceRoof(building,0,0,43.11,16.86,18.6,east?5.14:4.72,26.25,0)
}

function courtyardGate(site){
  const {block,drum,quad}=site
  block('slab',0,0,.084,31.75,18.51,.46,stone,B,1.43)
  const bays=[-13.15,-8.2,-2.92,2.92,8.2,13.15]
  for(const sign of sides){
    for(const a of bays){
      drum('base',a,sign*6.59,.54,.47,.38,.34,stone,B)
      drum('column',a,sign*6.59,.88,.315,.28,5.26,0xd18b77,B)
    }
    block('plaster',sign*10.81,0,.54,5.15,12.95,5.5,0xdca89b,'wall')
    block('base',sign*10.81,0,.54,5.24,13.03,1.14,0xbbb2a4,B)
    for(const k of sides)screen(frame(site,0,0,k===1?Math.PI:0),sign*10.67,-6.53,4.26,1.71,3.96,true)
    for(let j=0;j<18;j++){
      const t=j/18
      block('path',0,sign*(8.69+4.49*t),.083,16.55,.255,.461-.432*t,0xddd7c9,B,1.21)
    }
  }
  for(let j=1;j<=3;j++){
    const l=bays[j],r=bays[j+1]
    for(const s of sides){
      const u=s<0?l+.32:r-.32
      block('column',u,3.3,.54,.47,.55,5.37,0xc38275,B)
      block('plain',u,2.07,.61,.2,2.26,5.04,0x942821,B)
      for(let i=0;i<7;i++)for(let k=0;k<5;k++)
        block('plain',u-s*.106,1.14+k*.47,1.15+i*.61,.052,.079,.079,gold,B)
    }
  }
  block('plain',0,0,5.88,26.76,13.45,1.72,0x4a2720,B)
  quad('tie',[[-13.4,-6.8,5.88],[13.4,-6.8,5.88],[13.4,6.8,5.88],[-13.4,6.8,5.88]],0xbfa57d,B,6,4)
  frieze(site,26.61,6.76,5.8,1.93,5)
  tablet(site,-7.23,5.92,1.53,1.71)
  palaceRoof(site,0,0,32.01,18.52,7.72,5.49,21.13,0,0,false,true)
}
export function buildFlanks(shop,ways){
  for(const k of sides){
    tower(shop,ways,k>0)
    const gate=ways.get(k>0?638807748:638807749)
    courtyardGate(frame(shop,gate.x+.45,gate.n,-k*Math.PI/2-.02))
  }
}
