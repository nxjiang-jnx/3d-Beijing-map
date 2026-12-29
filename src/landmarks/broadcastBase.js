import {disc,lift,tau} from './eastEnvelope.js'

// https://commons.wikimedia.org/wiki/File:电视塔_-_panoramio_(1).jpg
// https://commons.wikimedia.org/wiki/File:Water_screen_by_the_entrance_to_CCTV_Tower_(7936203980).jpg
// https://www.tour-beijing.com/blog/wp-content/uploads/CCTV-Tower-13.jpg
// BJ-3 shows two paired entrance roofs, a central rectangular skylight
// and a paved east approach. Stair counts and parapet spacing are estimated.
const ivory=0xe1d9ca,granite=0xb89f8f,sand=0xc8b39e,edge=0x968573
const gold=0xd9b267,dark=0x745633,blue=0x34546b,frame=0x536064
const both=[-1,1]
const point=(a,r,h)=>[Math.cos(a)*r,Math.sin(a)*r,h]
const arc=(a,b,r,h,n)=>Array.from({length:n+1},(_,i)=>point(a+(b-a)*i/n,r,h))

function balustrade(m,p){
  for(let i=0;i<p.length;i++){
    const [x,y,z]=p[i]
    m.box(x,y,z,.31,.31,1.12,ivory)
    m.box(x,y,z+1.1,.38,.38,.12,ivory)
    if(i===0)continue
    const q=p[i-1]
    for(const [h,w,d] of [[.19,.23,.26],[.53,.115,.39],[.86,.22,.145]]){
      m.beam([q[0],q[1],q[2]+h],[x,y,z+h],w,d,ivory)
    }
  }
}

function plinth(m){
  // The upper walkway is set back behind the white stone parapets.
  for(const [r,z,h,col] of [[81.3,0,1.46,granite],[71.55,1.46,1.16,sand],[61.25,2.62,1.24,granite]]){
    m.solid(disc(0,0,r,144),z,h,col,'ground')
    const a=Math.asin((r>80?25.5:12)/r)
    balustrade(m,arc(a,tau-a,r-.37,z+h,Math.round((tau-2*a)*r/3.05)))
  }
  for(let k=0;k<72;k++){
    const a=k*tau/72
    m.beam(point(a,37.6,3.87),point(a,60.7,3.87),.061,.02,edge,'ground')
  }
  for(const [x,z,rise] of [[75.36,1.46,1.16],[65.4,2.62,1.24]]){
    for(let i=0;i<8;i++)m.box(x-i*.52,0,z,.56,23,rise*(i+1)/8,0xb79b89,'ground')
    m.box(x-5.23,0,z,2.7,23,rise-.01,sand,'ground')
    for(const s of both)m.beam([x+.27,11.68*s,z+.12],[x-4.98,11.68*s,z+rise+.16],.58,.26,ivory)
  }
  for(const s of both){
    for(let i=0;i<10;i++){
      const a=s*(.48+i*.23)
      const p=point(a,66.15,2.64)
      m.solid(disc(p[0],p[1],1.19,12),p[2],.38,ivory)
      m.solid(disc(p[0],p[1],1.05,12),3.03,.52,0x506448,'green')
    }
  }
}

function approach(m){
  m.box(177.5,0,0,202,50.5,1.45,sand,'ground')
  for(let i=0;i<9;i++)m.box(278.68+i*.37,0,0,.39,50.5,(9-i)*1.45/10,granite,'ground')
  for(let i=0;i<35;i++)m.box(72+i*6,0,1.464,.08,49,.012,edge,'ground')
  for(const s of both){
    balustrade(m,Array.from({length:67},(_,i)=>[78+i*3.03,s*24.86,1.46]))
    m.box(175,13*s,1.47,206,.64,.024,edge,'ground')
    for(let i=0;i<56;i++)m.box(125+i*2.61,s*20.96,1.49,.107,5.2,.016,ivory,'ground')
    // Paired ticket pavilions at the far end of the approach.
    const y=s*19.83
    m.box(88.7,y,1.46,14.6,7.9,3.03,blue)
    m.box(88.7,y,4.49,16.2,9,.58,ivory,'roof')
    for(let j=0;j<=8;j++)m.box(81.44+j*1.82,y,1.46,.17,8.15,3.03,ivory)
    for(let j=0;j<4;j++){
      const x=127+j*27
      m.box(x,23.87*s,1.46,.25,.25,6.4,frame)
      for(const v of both)m.box(x+v*.46,23.87*s,7.55,.65,.45,.41,ivory)
    }
  }
  m.box(208,0,1.46,25,15.8,3.3,frame)
  m.box(208,0,4.76,25.6,16.4,.49,ivory,'roof')
  m.box(208,0,5.25,23.4,14.6,.12,0x77939d,'roof')
  for(let i=0;i<13;i++)m.box(196.4+i*1.93,0,5.36,.09,14.7,.07,ivory,'roof')
  for(let i=0;i<8;i++)m.box(208,-7.2+i*2.05,5.36,23.2,.09,.07,ivory,'roof')
  for(const s of both){
    m.box(208,s*7.94,1.46,24.8,.11,2.93,blue)
    for(let i=0;i<8;i++)m.box(196+i*3.4,s*8,1.46,.15,.19,3.31,ivory)
  }
}

export function buildTerraces(m,{strip,panes,ribs}){
  plinth(m)
  approach(m)
  panes(3.85,34.4,6.26,35.61,96,blue,frame)
  strip(6.26,35.61,6.26,36.13,dark)
  strip(6.26,36.13,8.51,36.13,gold)
  ribs(6.26,36.19,8.51,36.19,120,dark)
  strip(8.51,36.13,8.51,23.57,0xc8bdb0,'roof')
  panes(8.51,23.57,10.75,23.57,96,0x406277,frame)
  strip(10.75,23.57,10.75,25.37,dark)
  strip(10.75,25.37,11.33,25.37,gold)
  panes(11.33,25.37,14.9,26.72,96,blue,frame)
  strip(14.9,26.72,17.14,27.46,gold)
  ribs(14.9,26.74,17.14,27.52,96,dark)
  strip(17.14,27.46,17.14,23.58,0xb99a61,'roof')
  strip(17.14,23.58,19.69,15.64,gold,'roof')
  ribs(17.16,23.61,19.71,15.69,96,dark,.138,.11)
  strip(19.69,15.64,22.75,15.64,gold)
  ribs(19.69,15.66,22.75,15.66,96,dark)
  strip(22.75,15.64,22.75,14.45,0x99846b,'roof')
  // Twin glass entry bays, broad outer steps and steel V-braces.
  for(let j=0;j<27;j++)m.box(49.2-j*.39,0,3.86,.395,17.3,(j+1)*4.65/27,0xa37b69,'ground')
  for(const s of both){
    m.beam([49.49,s*8.87,4.05],[38.86,s*8.87,8.58],.62,.32,ivory)
    m.box(30.6,4.22*s,12.09,13.5,7.85,.35,ivory,'roof')
    m.box(27.35,4.22*s,8.51,.22,7.7,3.58,blue)
    m.box(33.5,4.22*s,8.52,10.44,3,.05,0x9a3832,'ground')
    for(const v of both){
      const y=s*4.22+v*3.71
      for(const t of both)m.beam([33,y,8.52],[33+t*1.65,y,12.09],.17,.19,frame)
    }
    for(let j=-2;j<=2;j++)m.box(27.5,s*4.22+j*1.76,8.51,.13,.1,3.58,ivory)
  }
  m.box(36.28,0,3.86,5.15,17.3,4.64,granite)
}
