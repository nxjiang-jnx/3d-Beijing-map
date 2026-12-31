import {apmShop} from './apmSurface.js'
import {line,winding} from './wfUnion.js'

// gardens7/1_0: index, height m, source (2–4 estimated), survey colour,
// supported edge count, exterior dm. No survey flags or interior rings.
// ortho/{,winter/}1_1_0.webp: edges >=3 m with a median RGB brightness
// step >=15 over 1 m somewhere within ±2 m on BOTH dates (17 samples
// along central 80%). Partial support only, especially the tall bank;
// keep the source L, not the displaced roof. No measured facade or pitch.
const rows=[
  [58,69.3,1,0x9b9a97,2,[19667,6397,18994,6413,19010,7070,19843,7050,20234,7040,20226,6711,19675,6724]],
  [14,5.5,4,0xb2ada7,3,[18774,7217,18865,7215,18863,7040,18773,7041]],
  [373,21.2,2,0xc1acac,4,[18479,6054,18762,6041,18756,5909,18489,5921,18485,5848,18335,5855,18350,6173,18484,6166]],
  [375,13.1,2,0x888a89,3,[18329,4947,18134,4956,18173,5434,18352,5434]],
  [370,4.6,4,0x54625b,2,[18155,5636,18113,5635,18108,5793,18151,5794]],
  [371,4.6,4,0x6f7375,3,[18177,5986,18126,5999,18136,6040,18188,6026]],
  [372,4.6,4,0x646d69,2,[18207,5877,18122,5878,18123,5942,18208,5940]],
  [377,4.2,3,0xccc0b8,2,[19206,5235,19211,5404,19274,5402,19270,5233]],
  [381,4.6,4,0x857e76,3,[19654,5914,19548,5916,19550,6043,19656,6041]],
  [386,4.6,4,0x7d7d7b,4,[19760,5294,19612,5290,19610,5375,19758,5378]],
  [409,5.5,4,0x98928a,3,[20388,5898,20388,5678,20305,5678,20306,5898]],
  [62,15.8,1,0x6a727a,3,[19805,10047,19092,10072,19097,10163,19812,10127]],
  [59,5.5,4,0x828176,3,[20075,10085,19893,10075,19903,10194,20079,10183]],
  [103,4.6,4,0xa4a098,4,[18827,8786,18910,8785,18908,8645,18825,8645]]
]
const plans=rows.map(([id,h,,tone,,dm])=>({id,h,tone,
  ring:Array.from({length:dm.length/2},(_,i)=>[dm[2*i]/10,dm[2*i+1]/10])
}))
export const bounds=plans.map(({ring})=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))

// Inferred storeys, cladding, openings and level caps. Keep all roof
// surfaces within source heights; no invented plant or courtyard fill.
export function build(ctx){
  const s=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const {id,h,tone,ring} of plans){
    const bank=id===58,lane=[370,371,372].includes(id),slab=id===62
    const levels=({58:17,373:6,375:4,62:5})[id]??1
    const wall=bank?0xd1cbbf:lane?0x948f86:id===373?0xb89b8c:slab?0xc4b69e:0xbcb9af
    const edge=bank?0x777e7c:lane?0x534d47:0x777570
    const sign=winding(ring),top=h-.22,step=(top-.42)/levels
    s.extrude('plain',ring,top,.22,tone,'roof')
    ring.forEach((a,i)=>{
      const {l,pane,box}=line(s,a,ring[(i+1)%ring.length],sign)
      pane('concrete',l/2,0,0,l,.42,edge)
      pane('concrete',l/2,0,.42,l,top-.42,wall)
      box('metal',l/2,.04,top-.16,l-.1,.12,.15,edge,'roof')
      if(l<4.6 || (slab && l<10) || (lane && l<5))return
      const count=Math.floor(l/(bank?4.1:slab?3.15:lane?2.4:3)),bay=l/count
      for(let f=0;f<levels;f++){
        const base=.42+f*step,y=base+step*.21,wh=step*(bank?.64:levels===1?.42:.51)
        if(bank || slab) pane('plain',l/2,.015,y-.09,l-.28,wh+.18,bank?0x495c60:0xd5cfc2)
        for(let j=0;j<count;j++){
          const u=(j+.5)*bay,w=bay*(bank?.88:lane?.54:.63)
          pane('glass',u,.04,y,w,wh,bank?0x65828a:0x495959)
          pane('metal',u,.06,y,.065,wh,edge)
          if(!bank) pane('plain',u,.06,y-.11,w+.19,.11,0xd4cfc2)
        }
      }
      if(bank){
        // South frontage: paired vertical stone fins and a deeper base course.
        const south=i===2 || i===3
        for(let j=1;j<count;j+=south?2:3)
          box('concrete',j*bay,.12,.42,south?.49:.32,.32,top-.66,0xd8d3c8)
        box('metal',l/2,.14,.42+step*2-.22,l-.2,.42,.31,edge)
      }
    })
  }
  s.finish()
}
