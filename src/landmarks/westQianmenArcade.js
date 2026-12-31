import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'

// Across the lane from Taifeng Lou. The projecting pierced screen
// belongs only on the second storey. A separate, set-back level is
// visible above the white return, February 2019 and January 2023.
const R='roof',B='building',metal=0x8f918d,white=0xd5d2c7,bronze=0x695440
const both=[-1,1],glass=0x3e4e54
function screen(g,l,r,z,h){
  if(r-l<.001)return
  const n=Math.max(1,Math.round((r-l)/.982))
  for(let i=0;i<n;i++){
    const step=(r-l)/n,x=l+(i+.5)*step
    g.block('plain',x,.114,z,step-.011,.267,h,i%3?0xc8c7bd:0xcecec4,B)
    // Recessed perforations decrease in size towards the parapet.
    for(let k=0;k<Math.floor(h/.315);k++){
      const X=x+((k%3)-1)*.145,y=z+.181+k*.309,a=k%4===1?.047:.027
      g.quad('plain',[[X-a,-.028,y],[X,-.028,y+a],[X+a,-.028,y],[X,-.028,y-a]],0x6e706c,B)
    }
  }
}
function upper(g,w,count){
  screen(g,-w/2,w/2,4.425,1.754)
  screen(g,-w/2,w/2,7.627,1.323)
  const step=w/count
  let l=-w/2
  for(let j=0;j<count;j++){
    const x=step*(j+.5-count/2),width=j===count-1?1.125:Math.min(step*.728,2.264)
    screen(g,l,x-width/2,6.179,1.448)
    g.block('plain',x,.271,6.179,width,.103,1.448,j%2?0x46494c:0x68635d,B)
    for(const k of both)g.block('plain',x+k*(width*.5-.035),.152,6.172,.083,.371,1.463,0x79756e,B)
    g.block('plain',x,.131,7.582,width,.365,.047,metal,B)
    g.block('plain',x,.018,6.127,width+.269,.693,.119,white,B)
    g.block('plain',x,.138,6.19,.071,.236,1.422,bronze,B)
    l=x+width*.5
  }
  screen(g,l,w*.5,6.179,1.448)
  g.block('plain',0,.187,8.949,w+.177,.771,.811,white,B)
  g.block('plain',0,.327,4.237,w+.381,1.284,.219,metal,B)
}
function shop(g,w,tint,trim,count){
  g.block('plain',0,.367,.237,w,.254,3.172,glass,B)
  for(let i=1;i<count;i++){
    const X=w*(i/count-.5)
    g.block('plain',X,.023,.229,.118,.547,3.194,trim,B)
  }
  for(const k of both){
    g.block('plain',k*(w*.5-.191),-.224,.176,.347,.893,3.331,trim,B)
    g.block('plain',k*.184,.079,1.013,.058,.262,.721,0xb69e74,B)
  }
  g.block('plain',0,-.142,2.734,w,.174,.096,metal,B)
  g.block('plain',0,-.117,3.316,w,.593,1.281,tint,B)
  g.block('plain',0,-.41,4.575,w+.047,.384,.112,trim,B)
  for(let j=-1;j<=1;j++)g.block('slab',0,-1.471+j*.45,.119,w-.271,.499,.199+j*.063,0xa8a099,B,1.244)
}
function north(g,w){
  upper(g,w,12)
  const signs=[
    [8.048,0x74776d,0x50473d,6],
    [9.316,0x347054,0x364940,7],
    [5.274,0xb58a41,0x8b6637,4],
    [5.317,0x4a3934,0x772e25,4],
    [7.817,0xd1bc99,0x913d32,6]
  ]
  let x=-w/2
  for(const [length,...style]of signs){
    shop(frame(g,x+length*.5,0,0),length,...style)
    x+=length
  }
  for(let j=0;j<30;j++){
    const X=w*((j+.5)/30-.5)
    g.block('plain',X,-.229,8.31,w/30-.103,.215,1.024,0x98978c,B)
    g.block('plain',X-w/60,-.436,8.188,.083,.487,1.486,0x666a67,B)
  }
  g.block('plain',0,-.384,9.663,w+.973,.946,.173,0x676966,R)
  for(let i=0;i<147;i++)g.block('plain',w*(i/146-.5),-.196,9.792,.094,.631,1.932,i%2?0x878a87:0x929490,R)
  g.block('plain',0,.253,11.662,w+.268,.774,.133,0x6b706d,R)
  g.block('plain',0,.211,9.811,w,.264,1.904,0x54585a,R)
}
export function arcade(shop,p){
  const h=9.672
  wing(shop,[519,h,p],2,0xb6b3a7,0x9a9c94,5,false,null,{0:h,1:h,2:h,3:h})
  for(let j=0;j<=3;j++){
    const [x,n]=p[j],[u,v]=p[j+1],w=Math.hypot(u-x,v-n)
    const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    if(!j){north(g,w);continue}
    const f=frame(g,0,-.528,0)
    upper(f,w,j===1?1:j===2?2:6)
    g.block('plain',0,.632,.15,w,.523,4.302,0x837868,B)
    const count=Math.round(w/1.07)
    for(let i=0;i<count;i++)for(let k=0;k<4;k++)
      g.block('plain',w*((i+.5)/count-.5),.338,.211+k*.982,w/count-.041,.119,.948,0xaba399,B)
    if(j!==1){
      g.block('plain',0,.19,1.217,5.196,.203,2.522,glass,B)
      for(let i=-2;i<=2;i++)g.block('plain',i*1.201,.031,1.217,.093,.216,2.526,bronze,B)
    }
    if(j===3){
      g.block('plain',6.127,.09,.219,2.395,.549,3.018,0x32474a,B)
      g.block('plain',6.017,-1.128,3.591,5.443,3.154,.133,metal,B)
    }
  }
  const top=frame(shop,-492.447,-1548.452,-.032)
  top.block('lime',0,0,9.341,36.238,21.047,3.796,0xcac7bd,B)
  for(let i=0;i<4;i++){
    const f=frame(top,0,0,i*Math.PI/2)
    const w=i%2?21.052:36.223,d=i%2?18.114:10.526
    for(let j=-3;j<=3;j++){
      const x=w*j/7
      f.block('plain',x,-d-.083,10.48,2.431,.173,1.767,glass,B)
      f.block('plain',x,-d-.199,10.471,.106,.189,1.786,metal,B)
      if(j%2===0)f.block('plain',x+1.669,-d-.391,11.419,.867,.594,.682,0xbab6a7,B)
    }
  }
  top.block('plain',0,0,13.136,37.978,22.639,.346,0x898980,R)
}
