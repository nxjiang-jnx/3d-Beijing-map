import {frame} from './palaceCining.js'

// Broad bands of enclosed balconies alternate with recessed stair
// landings and the unglazed gables in the older housing compounds.
// https://m.ke.com/bj/xiaoqu/1111046627462
// https://m.lianjia.com/bj/xiaoqu/1111027381104/
// Roof segmentation and balcony rhythm are inferred from BJ-3. Keep
// the second inner yard of 10 号楼 open along the returning north wing.
const B='building',R='roof',stone=0xc0b9ad,glass=0x505f62,iron=0x767771
const both=[-1,1]

function panes(g,x,z,width,h,colour){
  const count=width>2.331?4:3
  g.band('plain',[x-width/2,-.034,z],[x+width/2,-.034,z],h,glass,B)
  for(let j=0;j<=count;j++){
    const u=x+width*(j/count-.5)
    g.band('plain',[u-.031,-.051,z],[u+.031,-.051,z],h,colour,B)
  }
  for(const base of [z-.046,z+h*.686,z+h])
    g.band('plain',[x-width/2-.031,-.086,base],[x+width/2+.031,-.086,base],.064,colour,B)
}
function balcony(f,x,w,z,pitch,trim,depth){
  const side=frame(f,x,-depth,0)
  side.block('plain',0,depth/2,z+.085,w,depth,.191,trim,B)
  side.block('plain',0,.073,z+.276,w-.132,.14,.637,stone,B)
  panes(side,0,z+.932,w-.203,pitch-1.153,trim)
  for(const k of both){
    side.block('plain',k*(w/2-.114),depth/2,z+.273,.146,depth,pitch-.145,trim,B)
    side.band('plain',[k*(w/2-.022),.141,z+1.106],[k*(w/2-.022),depth-.102,z+1.106],
      pitch-1.414,glass,B)
  }
}

// https://m.anjuke.com/bj/community/114562/
// The three high slabs have different positions for the curved windows.
// Coordinates are fractions along the measured outer edge, west to east
// except for the north facade. These replace later balconies at the bay.
const bows={
  409:{0:[.177,.321,.463,.608],6:[.493],14:[.51],18:[.506],22:[.501],26:[.485],33:[.498]},
  4:{8:[.319,.656],10:[.473]},
  1961:{5:[.499],11:[.367,.526,.685],17:[.502]}
}
function bayWindow(g,w,levels,pitch){
  const back=.152
  const pt=(t,y,d=0)=>[w*t*.5,-.488-1.617*(1-t*t)-d,y]
  const piers=[-.948,.948]
  for(let j=1;j<levels;j++){
    const z=.407+j*pitch
    const floor=(a,b,dx,col)=>{
      for(let i=0;i<8;i++){
        const u=i*.25-1,v=u+.25
        g.band('plain',pt(u,z+a,dx),pt(v,z+a,dx),b-a,col,B)
        if(a<.111)g.quad('plain',[pt(u,z+b,dx),pt(v,z+b,dx),[v*w*.5,back,z+b],[u*w*.5,back,z+b]],col,B)
      }
    }
    floor(.027,.174,.051,0x7b726a)
    floor(.174,.807,0,0xd5ccbd)
    floor(.807,.952,.048,iron)
    floor(.952,pitch-.282,-.093,0x4e616a)
    floor(pitch-.282,pitch+.027,.013,stone)
    floor(pitch-.732,pitch-.671,-.041,0xd6dbd6)
    for(let k=-4;k<=4;k++){
      const [x,n]=pt(k*.25,0)
      g.block('plain',x,n,z+.936,k%2?.076:.151,.206,pitch-1.204,0xc7c7be,B)
    }
    for(const k of [-1,1])g.block('plain',k*(w-.151)*.5,-.195,z+.032,.176,.722,pitch,0xc9beaf,B)
  }
  const top=.406+levels*pitch
  for(let i=0;i<8;i++){
    const u=i*.25-1,v=u+.25
    g.quad('plain',[pt(u,top),pt(v,top),[v*w*.5,.208,top],[u*w*.5,.208,top]],stone,R)
    g.band('plain',pt(u,top),pt(v,top),.372,stone,R)
    g.band('plain',pt(u,top+.839),pt(v,top+.839),.108,iron,R)
    g.block('plain',u*w/2,pt(u,top)[1],top,.09,.133,.938,iron,R)
  }
  if(w<10)return
  for(const t of piers){
    const x=w*t*.5
    g.block('plain',x,-.724,2.931,.366,1.819,top+.69,0xbbab93,B)
    g.block('plain',x,-.938,top+3.601,.281,3.161,.158,iron,R)
  }
  for(let i=-8;i<=8;i++){
    g.block('plain',w*i/17,-1.36,top+3.721,.111,2.985,.102,iron,R)
    if(i%4===0)g.block('plain',w*i/17,-.251,top,.104,.13,3.766,iron,R)
  }
  for(const y of [-2.516,-.225])g.block('plain',0,y,top+3.612,w*.98,.125,.163,iron,R)
}
function cooler(f,x,h,levels,pitch){
  for(const k of both)f.block('plain',x+k*.467,-.372,.574,.089,.715,h-.906,0xaca290,B)
  for(let j=1;j<levels;j++){
    const z=.413+j*pitch
    f.block('plain',x,-.359,z+.155,.946,.818,.138,0xd3cabb,B)
    f.block('plain',x,-.386,z+.293,.842,.552,.635,0xc1bfb8,B)
    for(let i=0;i<4;i++)f.band('plain',[x-.352,-.703,z+.422+i*.116],[x+.317,-.703,z+.422+i*.116],.059,0x71736d,B)
    f.block('plain',x,-.408,z+1.176,.774,.055,1.291,0x495459,B)
  }
}

function face(shop,p,h,levels,colour,trim,entry,inner,depth,id){
  const area=p.reduce((s,[x,n],i)=>s+x*p[(i+1)%p.length][1]-n*p[(i+1)%p.length][0],0)
  shop.wall('plain',p,.136,h-.457,colour,B)
  const pitch=(h-.861)/levels
  for(let i=0;i<p.length;i++){
    const [x,n]=p[i],[u,v]=p[(i+1)%p.length],w=Math.hypot(u-x,v-n)
    const angle=Math.atan2(v-n,u-x)+((area<0)!==inner?Math.PI:0)
    const f=frame(shop,(x+u)*.5,(n+v)*.5,angle)
    f.block('plain',0,.022,h-.58,w+.124,.397,.277,trim,B)
    f.block('plain',0,.022,h-.303,w+.117,.186,.317,iron,R)
    f.block('plain',0,0,.142,w+.052,.213,.472,iron,B)
    if(w<3.11)continue
    const curved=bows[id]?.[i]?.map(t=>(t-.5)*w)??[]
    const width=Math.min(15.439,w*.927)
    for(const x of curved)bayWindow(frame(f,x,0,0),width,levels,pitch)
    if(bows[id]){
      for(let k=1;k<levels;k++)f.block('plain',0,-.037,.321+k*pitch,w+.063,.183,.104,0x928980,B)
      for(let k=1;k<Math.ceil(w/6.419);k++){
        const x=w*(k/Math.ceil(w/6.419)-.5)
        f.band('plain',[x-.029,-.019,.467],[x+.029,-.019,.467],h-.909,0xa29886,B)
      }
    }
    const corner=Math.abs(Math.sin(angle))>.782
    const projecting=depth&&w>9.657&&!corner&&!inner
    const slots=Math.max(1,Math.round(w/(projecting?3.381:3.904)))
    const d=w/slots
    const windowColor=inner?0xc3b7a7:0xddd7cb
    for(let j=0;j<slots;j++){
      const a=(j+.5-slots*.5)*d
      if(curved.some(x=>Math.abs(a-x)<width*.5+d*.21))continue
      if(bows[id]&&projecting&&j%7===3){
        cooler(f,a,h,levels,pitch)
        continue
      }
      const landing=j%6===2&&w>15,door=i===entry&&j===Math.floor(slots*.5)
      if(corner&&w<16.687&&(j===0||j===slots-1)&&!door)continue
      if(landing)f.block('plain',a,-.081,.616,2.071,.231,h-.981,0x9f9b90,B)
      for(let k=0;k<levels;k++){
        const z=.407+k*pitch
        if(!k&&(door||landing)){
          f.block('plain',a,-.227,z-.145,1.716,.167,2.549,0x473c35,B)
          f.block('plain',a,-.544,z+2.414,2.494,1.564,.203,trim,B)
          f.block('slab',a,-.367,.106,2.563,1.071,.194,stone,B)
        }else if(landing){
          const g=frame(f,a,-.206,0)
          panes(g,0,z+.027,1.164,pitch*.546,iron)
        }else if(projecting&&k&&j%6!==5&&j%6!==1){
          balcony(f,a,d-.227,z,pitch,windowColor,depth)
        }else{
          const width=Math.min(d*.659,corner?1.37:2.16)
          panes(f,a,z+.694,width,pitch-.998,windowColor)
          f.block('plain',a,-.012,z+.548,width+.206,.329,.111,trim,B)
          if(!inner&&k&&j%4===3&&k%2===0){
            f.block('plain',a+.239,-.289,z+.116,.787,.486,.427,stone,B)
            for(const b of [-1,0,1])f.band('plain',[a-.044,-.542,z+.299+b*.099],[a+.586,-.542,z+.299+b*.099],.041,iron,B)
          }
        }
      }
      if(projecting&&j%6!==5&&j%6!==1&&!landing)f.block('plain',a,-depth*.458,h-.513,d-.134,depth+.194,.165,trim,R)
    }
  }
}

export function flats(shop,[,id,h,p,x,n,w,d,t,entry,holes],levels,skin,trim,depth=.957){
  const roof=[...p]
  for(const inner of holes??[])roof.push(roof[0],...inner,inner[0])
  shop.horizontal('slab',roof,h-.321,0x89857e,R,2.793)
  face(shop,p,h,levels,skin,trim,entry,false,depth,id)
  for(const inner of holes??[])face(shop,inner,h,levels,skin,trim,-1,true,0)
  // The stairs interrupt the gravel roof along the long unbroken edges.
  const reverse=p.reduce((s,[x,n],i)=>s+x*p[(i+1)%p.length][1]-n*p[(i+1)%p.length][0],0)<0
  for(let j=0;j<p.length;j++){
    const [a,b]=p[j],[u,v]=p[(j+1)%p.length]
    const len=Math.hypot(a-u,b-v)
    if(len<43)continue
    const count=Math.ceil(len/25),f=frame(shop,(a+u)/2,(b+v)/2,Math.atan2(v-b,u-a)+(reverse?Math.PI:0))
    for(let k=0;k<count;k++){
      const offset=len*((k+.5)/count-.5)
      f.block('plain',offset,4.042,h-.327,3.724,3.183,1.28,0xaca89e,R)
      f.block('plain',offset,4.042,h+.953,3.984,3.524,.211,0x858782,R)
    }
  }
}
