import {apmShop} from './apmSurface.js'
import {buildApmFront} from './apmFront.js'

// Beijing apm / 新东安市场. Local x east, z south, height above Wangfujing.
// OSM ways 216729654 (6 levels), 368736892 (12), 258088926,
// 258088876 and 258088793 (5), © OpenStreetMap contributors, ODbL.
// Beijing-3 1_1_-1 and 1_1_0, June and December 2025. The tall roofs
// shift about 9 m west and 16 m south between the two views. Anchor
// them at ground level and register the rooftop fittings to each parapet.
// https://www.shkp.com/en-US/our-business/mainland-and-other-properties/Beijing-apm
// https://www.shkp.com/sites/assets/files/2026-05/BeijingAPM_banner_20260529.JPG
// The developer confirms three towers and a shared sky garden. Floor
// heights, hidden elevations, roof pitch and equipment are estimates.
const roof='roof',wall='building',deck=29.8,south=23.8
const {sin,cos,PI,hypot,atan2}=Math
const rose=0xd3a897,peach=0xdfb8a6,light=0xf2ddbf,clay=0xbb8e7e
const reveal=0x795b57,bronze=0x766458,silver=0xbcbab3,charcoal=0x4a5051
const tile=0x3e5664,ridge=0x69808a,glass=0xabe1e9,sky=0x92cbd7
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
const ellipse=(x,z,rx,rz,n=48)=>Array.from({length:n},(_,i)=>
  [x+rx*cos(2*PI*i/n),z+rz*sin(2*PI*i/n)])
const edges=(ring,fn)=>ring.forEach((a,i)=>fn(a,ring[(i+1)%ring.length],i))
const east=z=>58.48+(z-37.66)*1.45/258.29

// Follow the actual bearing of each return. On a clockwise footprint,
// positive t is outside. Sheet mullions preserve the slight recess of
// glazing between solid piers without thousands of overlapping boxes.
function side(shop,[x,z],[x1,z1]){
  const l=hypot(x1-x,z1-z),a=(x1-x)/l,b=(z1-z)/l,angle=atan2(b,a)
  const p=(s,t,h)=>[x+s*a+t*b,z+s*b-t*a,h]
  function box(m,s,t,h,w,d,y,c,k=wall){
    const [X,Z]=p(s,t,h)
    shop.block(m,X,Z,h,w,d,y,c,k,angle)
  }
  function pane(m,s,t,h,w,y,c,k=wall){
    shop.band(m,p(s-w/2,t,h),p(s+w/2,t,h),y,c,k,w,y)
  }
  return {l,p,box,pane}
}

function coping(shop,ring,h,y=.66,c=0xbfb7ac){
  edges(ring,(a,b)=>{
    const {l,box}=side(shop,a,b)
    box('concrete',l/2,-.15,h,l,.3,y,c,roof)
    box('anodized',l/2,-.15,h+y,l+.04,.39,.09,silver,roof)
  })
}

function podium(shop){
  // Four metres of clear depth for the double-height display cases.
  // The north corner screen has its own curved eave and red columns.
  const arc=d=>Array.from({length:25},(_,i)=>{
    const t=i*PI/48
    return [32.97-(29.08-d)*sin(t),-35.79-(26.25-d)*cos(t)]
  })
  const turn=[70.4,-62.1],back=[70.45,-66.8],ne=[106.97,-66.79]
  const se=[106.99,38.16],cut=[74.19,37.78],elbow=[58.48,37.66]
  const rear=[turn,back,ne,se,cut,elbow,[59.93,295.95]]
  function contour(d){
    const outline=d?[turn,[70.45,-63.8],[106.97,-63.79],...rear.slice(3)]:rear
    return [...outline,[d,295.86],[d,0],[4+d,0],...arc(d).reverse(),...(d?[[70.4,-58.04]]:[])]
  }
  function skin(ring,h,H){
    edges(ring,(a,b)=>{
      shop.band('stone',[...a,h],[...b,h],H-h,rose,wall,hypot(a[0]-b[0],a[1]-b[1]),H-h)
    })
  }
  skin(contour(4),.04,12)
  skin(contour(0),12,south)
  shop.cap('metal',rect(2,147.93,4,295.86),12,0xbcae9b,wall)
  shop.cap('metal',[[4,0],...arc(0).reverse(),[70.4,-62.1],[70.4,-58.04],...arc(4),[8,0]],12,0xbcae9b,wall)
  shop.cap('metal',[back,ne,[106.97,-63.79],[70.45,-63.8]],12,0xbcae9b,wall)
  // The recessed vehicle ramp at the inside elbow has no upper floors.
  const ramp=[[61.19,37.69],cut,[74.03,63.69],[61.84,63.18]]
  for(const i of [1,3]){
    const {l,box}=side(shop,ramp[i],ramp[(i+1)%4])
    box('granite',l/2,-.25,.05,l,.48,1.12,0xa6a093)
    box('metal',l/2,-.25,1.17,l,.56,.08,bronze)
  }
  shop.cap('tarmac',ramp,.16,0x656365,wall)
  const end=[east(210.4),210.4],west=[0,210.4]
  const core=[...rear.slice(0,6),end,west,[0,0],[4,0],...arc(0).reverse()]
  skin(core,south,26.5)
  const split=[58.08,-62.08],heel=[3.975,-7.975]
  const top=[...rear.slice(0,6),end,west,[0,0],[4,0],heel,split]
  skin(top,26.5,deck)
  shop.cap('concrete',[split,heel,...arc(0).reverse()],26.5,0xb5aca1)
  shop.cap('concrete',top,deck,0xbcb7ae)
  const tail=[west,end,[59.93,295.95],[0,295.86]]
  shop.cap('concrete',tail,south,0xb4afa7)
  for(let i=0;i<6;i++)copingEdge(shop,top[i],top[i+1],deck)
  copingEdge(shop,split,turn,deck)
  copingEdge(shop,[32.97,-62.04],split,26.5)
  for(let i=0;i<3;i++)copingEdge(shop,tail[i],tail[i+1],south)
}
function copingEdge(shop,a,b,h){
  const {l,box}=side(shop,a,b)
  box('stone',l/2,-.16,h,l,.32,.69,peach,roof)
  box('metal',l/2,-.16,h+.69,l,.42,.11,light,roof)
}


// Public entrances open onto Jinyu Hutong. The eastern returns have
// separate recessed loading bays, louvred grilles and narrower lights.
function returns(shop){
  function run(a,b,n,style,entries=[],shutters=[],H=deck){
    const {l,pane,box}=side(shop,a,b),w=l/n,service=style==='service'
    const grey=style==='retail'?0x544b49:0x82756e
    box('granite',l/2,.09,.09,l,.23,.56,grey)
    box('stone',l/2,.13,11.81,l,.33,.32,light)
    box('stone',l/2,.16,H-1.02,l,.41,.68,peach)
    box('anodized',l/2,.26,H-.34,l,.44,.16,bronze)
    for(const h of [6.45,11.16,15.98,20.26,24.88,28.36]){
      if(h>H-1.45)break
      pane('stone',l/2,.024,h,l,.12,clay)
      pane('plain',l/2,.03,h-.036,l,.036,reveal)
    }
    for(let i=0;i<n;i++){
      const s=(i+.5)*w,entry=entries.includes(i),truck=shutters.includes(i)
      const aw=w-(service?1.12:.72),colour=[0x92c7ce,0xb7d5d6,0x9bc5d3,0xa7c7cb][i%4]
      if(!service||entry){
        box('anodized',s,.132,.31,aw+.2,.24,5.9,bronze)
        for(let j=0;j<4;j++){
          const at=s+(j-1.5)*aw/4
          const door=entry&&(j===1||j===2)
          pane(door?'glass':'darkGlass',at,.26,door?.1:.45,aw/4-.065,door?3.56:5.58,colour)
          if(door){
            pane('glass',at,.26,3.8,aw/4-.065,2.23,sky)
            box('metal',at+(.5-(j-1))*.85,.33,1.02,.055,.12,1.13,silver)
          }
          pane('anodized',at,.27,4.45,aw/4,.06,bronze)
        }
        if(entry||!service){
          const d=entry?3.2:1.88
          box('glass',s,d*.5,6.16,w-.07,d,.11,0xa1c5c2)
          box('anodized',s,d,6.12,w-.03,.16,.24,silver)
          for(const u of [-.45,-.15,.15,.45]){
            box('anodized',s+u*w,d/2,6.03,.11,d,.18,bronze)
            box('lit',s+u*w,d*.75,6,.23,.21,.04,0xffedc6)
          }
        }
      }else if(truck){
        box('granite',s,.16,.08,aw+.28,.28,5.69,grey)
        pane('louver',s,.321,.08,aw,5.08,0x8c9190)
        box('metal',s,.88,5.47,aw+.48,1.78,.21,charcoal)
        for(const f of [-1,1]){
          box('plain',s+f*aw*.47,.61,.08,.19,.18,.89,0xdca848)
          box('metal',s+f*aw*.47,.61,.61,.2,.19,.22,charcoal)
        }
      }else{
        pane('granite',s,.046,.57,w-.18,5.64,0xb2a499)
        pane('louver',s,.064,3.1,aw-.28,2.44,grey)
        if(i%3===1)pane('metal',s,.085,.14,2.15,2.81,bronze)
      }
      if(!service||i%4===2){
        pane('darkGlass',s,.09,6.95,aw,3.85,colour)
        for(let j=-1;j<=1;j++)pane('metal',s+j*aw/4,.108,6.95,.075,3.85,silver)
      }else pane('louver',s,.075,8.15,aw,.95,grey)
      // Between the slab joints each pier casts a narrow return shadow.
      box('stone',i*w+.19,.18,6.46,.45,.47,H-7.66,i%3?rose:peach)
      if(style==='lane'&&i%3!==2){
        pane('stone',s,.058,12.44,aw,9.72,peach)
        for(const k of [-1,1])pane('darkGlass',s+k*aw*.29,.09,17.05,.33,3.58,sky)
      }else{
        const tall=style==='north'||style==='retail'
        if(tall){
          pane('glass',s,.133,12.45,aw,8.96,colour)
          for(const k of [-1,0,1])pane('anodized',s+k*aw/4,.15,12.45,.115,8.96,bronze)
          for(const k of [14.46,16.96,19.34])pane('anodized',s,.16,k,aw,.12,bronze)
          box('stone',s,.2,12.16,aw+.22,.41,.28,light)
        }else for(const h of [13.24,17.57,22.18]){
          if(h>H-3.5)break
          const ww=service?aw*.82:aw
          pane(service&&i%5===3?'louver':'darkGlass',s,.074,h,ww,2.34,colour)
          for(const k of [-1,0,1])pane('anodized',s+k*ww/4,.092,h,.078,2.36,bronze)
          box('stone',s,.09,h-.16,ww+.16,.24,.16,peach)
        }
      }
      if(H>25){
        const upper=style==='north'||i%4===0
        const span=upper?aw-.45:aw*.47
        pane(upper?'glass':'louver',s,.072,25.73,span,1.78,upper?colour:clay)
        if(upper)for(const j of [-1,0,1])pane('metal',s+span*j/4,.086,25.73,.09,1.78,bronze)
      }
    }
  }
  run([106.97,-66.79],[106.99,38.16],14,'service',[10,11],[5,6])
  run([106.99,38.16],[74.19,37.78],4,'service',[2],[0])
  run([58.48,37.66],[east(111.5),111.5],10,'service',[1],[5,6,7])
  run([east(111.5),111.5],[east(184),184],10,'lane',[6,7])
  run([east(184),184],[east(210.4),210.4],4,'service',[2])
  run([east(210.4),210.4],[59.93,295.95],12,'service',[1,9],[5,6,7],south)
  // #222 has its own entrance. #227 ends in glass blocks, perforated
  // stone and narrow lights rather than a continuation of these eight bays.
  run([59.93,295.95],[16.45,295.89],6,'retail',[1,4],[],south)
  const f=side(shop,[0,295.86],[16.45,295.89])
  const {box,pane}=f
  box('stone',8.22,-.04,.15,16.45,.31,23.65,0xc7beb0)
  box('granite',8.22,-.28,.14,16.45,.23,.48,0x484644)
  for(let j=0;j<3;j++){
    const u=2.44+j*3.37
    pane('glass',u,-.23,13.56,3.03,9.31,0xc3d6d5)
    for(let k=-3;k<=3;k++)pane('metal',u+k*.43,-.26,13.56,.034,9.31,silver)
  }
  for(let j=0;j<=21;j++)pane('metal',5.8,-.29,13.55+j*.441,9.81,.051,silver)
  for(let j=0;j<4;j++){
    const h=3.2+j*5.06
    for(const u of [12.38,14.8]){
      pane('darkGlass',u,-.23,h,1.19,2.11,0xb3c7c0)
      box('metal',u,-.38,h-.13,1.41,.32,.14,silver)
    }
  }
  for(const h of [8.93,13.32,22.99,23.67])box('stone',8.22,-.23,h,16.51,.39,.23,light)
  for(const u of [2.42,5.8,9.16])pane('louver',u,-.24,3.25,2.9,1.07,0x756b61)
}


// The leasing schedule lists 7F through 11F in all three buildings.
// The top two bands form a tall glazed order beneath the tiled eave.
// http://www.beijingapm.cn/Uploads/weixin/image/20250702/20250702074751_78167.jpg
const officeTop=48.3
function offices(shop,ring,bays,crownX,crownZ,w,d){
  shop.extrude('stone',ring,deck,officeTop-deck,rose)
  shop.cap('concrete',ring,officeTop+.03,0xbcb9b0)
  edges(ring,(a,b,i)=>{
    const {l,box,pane,p}=side(shop,a,b),n=bays[i],step=(l-1.5)/n
    for(let f=0;f<4;f++){
      const y=deck+f*3.7
      box('stone',l*.5,.11,y,l+.25,.23,.59,f===3?light:peach)
      pane('plain',l*.5,.244,y+.51,l,.043,reveal)
    }
    for(let j=0;j<n;j++){
      const s=.75+(j+.5)*step,wide=step-.85
      // Recessed stone end walls below the paired crowns break up
      // the long blue curtain walls visible in a corner view.
      const returns=(crownZ<0&&i===3&&j>=5)||(crownX<30&&crownZ<40&&i===0&&j<4)
      if(returns&&(j===5||j===3||j===8||j===0)){
        box('granite',s,.21,deck+.29,wide+.22,.45,17.44,0x948386)
        for(const h of [33.43,37.13,40.83])box('stone',s,.47,h,wide+.26,.27,.54,peach)
        box('stone',s,.48,47.53,wide+.71,.95,.35,light)
        continue
      }
      const col=[0xa4e9f5,0xb9f5ff,0xc4f2f6,0xaceaf7][(j+i*3)%4]
      for(let f=0;f<4;f++){
        const y=deck+.69+f*3.7,H=f===3?6.35:2.29
        pane('anodized',s,.046,y-.09,wide+.18,H+.18,bronze)
        for(let t=0;t<4;t++){
          const tint=(i+2*j+t+3*f)%8===3?0x92cbd8:col
          pane('curtain',s+(t-1.5)*wide*.25,.062,y,wide*.25,H,tint)
          // Reflected outside light is broken by alternating blinds and dark
          // vent slots. The box above the sill hides their cut edges.
          const key=(i*7+f*5+j*3+t*2)%13
          if(key===2||key===8||key===10){
            const at=s+(t-1.5)*wide*.25,drop=key===10?.85:key===8?.43:1.29
            pane('louver',at,.082,y+H-drop,wide*.25-.12,drop,0x9aa8a3)
          }
        }
        for(const t of [-1,0,1])pane('anodized',s+t*wide*.25,.109,y,.094,H,0x979e99)
        pane('metal',s,.12,y+.6,wide,.083,0x97a49d)
        for(const t of [-1,1]){
          const width=f===3?.124:.21
          box('stone',s+t*wide*.5,.087,y-.08,width,.303,H+.22,f===3?0x978786:rose)
        }
        if(f===3){
          for(const h of [3.02,5.41])box('anodized',s,.14,y+h,wide,.116,.132,0x969e99)
          box('stone',s,.12,y-.54,wide+.2,.34,.24,peach)
          box('metal',s,.103,y+.04,.13,.17,H-.05,0xa9b7b3)
        }else if((j+f+i)%7===1){
          pane('louver',s+wide*.37,.104,y+.63,wide*.23,1.57,0x7a998f)
        }
      }
    }
    for(let j=0;j<=n;j++){
      const s=.75+j*step,w=j===0||j===n?1.27:.66
      box('stone',s,.13,deck+.12,w,.35,10.84,j%3?peach:rose)
      box('granite',s,.24,deck+11,w+.12,.59,6.64,0x8f8383)
      box('stone',s,.32,deck+17.62,w+.39,.74,.34,light)
      box('anodized',s,.4,deck+17.95,w+.52,1.12,.29,bronze)
      box('stone',s,.54,deck+18.24,w+.64,1.41,.22,light,roof)
      for(let f=0;f<3;f++){
        pane('stone',s,.313,deck+3.56+f*3.7,w,.063,clay)
        if(!(f||j%2))box('metal',s,.325,deck+3.23,.18,.18,.16,bronze)
      }
      for(let k=0;k<3;k++)box('stone',s,.62+k*.15,47.24+k*.19,w*.8+k*.23,.55+k*.26,.2,k===1?clay:light,roof)
    }
    // Turned-up cornice, projecting brackets and narrow metal cap.
    box('stone',l/2,.27,47.88,l+1.09,1.14,.36,light,roof)
    box('stone',l/2,.6,48.23,l+2.18,1.12,.3,light,roof)
    box('metal',l/2,.93,48.52,l+2.88,1.06,.17,bronze,roof)
    const eave=(u,t,h)=>p(u*(l+2*t)-t,t,h)
    const pt=(u,v)=>eave(u,1.6-2.3*v,48.68+.29*v+.71*v*v+
      .86*Math.abs(2*u-1)**14*(1-v)**2)
    for(let k=0;k<4;k++){
      const a=k/4,b=(k+1)/4
      for(let j=0;j<24;j++){
        const u=j/24,v=(j+1)/24
        shop.quad('ceramic',[pt(u,a),pt(v,a),pt(v,b),pt(u,b)],tile,roof,l/24,2.6/4)
        if(k===0){
          const down=t=>eave(t,1.6,48.43)
          shop.quad('stone',[pt(u,0),pt(v,0),down(v),down(u)],light,roof)
        }
      }
    }
    const nRibs=Math.round(l/.34)
    for(let k=0;k<nRibs;k++){
      const u=k/nRibs,v=u+.069/l
      const rib=(a,b)=>{const p=pt(a,b);p[2]+=.046;return p}
      for(let j=0;j<4;j++){
        const a=j/4,b=a+.25
        shop.quad('ceramic',[rib(u,a),rib(v,a),rib(v,b),rib(u,b)],ridge,roof,.07,.65)
      }
    }
    for(let j=0;j<nRibs;j++){
      const u=(j+.5)/nRibs
      pane('stone',u*(l+2.7)-1.35,1.55,48.25,.12,.22,light,roof)
    }
    box('stone',l/2,-.75,48.31,l-1.48,.34,1.39,0xb1a798,roof)
  })
  const high=crownZ<45,raise=high?1.46:0
  const cap=rect(crownX,crownZ,w,d)
  shop.extrude('stone',cap,48.32,4.47+raise,peach)
  edges(cap,(a,b)=>{
    const {l,box,pane}=side(shop,a,b)
    box('anodized',l/2,.14,49.72,l,.35,.25,bronze)
    for(let k=1;k<=3;k++){
      const s=l*k/4
      pane('curtain',s,.05,50.02,l*.19,2.56,0xaff5f9)
      for(const j of [-1,0,1])pane('metal',s+j*l*.048,.07,50.02,.09,2.57,bronze)
      pane('metal',s,.07,51.1,l*.19,.09,bronze)
    }
    if(high){
      // The upper bays step up again above the roof of the long wing.
      // Set the bracket course and second tiled brow out from the cap.
      const {p}=side(shop,a,b)
      box('stone',l/2,.15,52.63,l+.26,.44,.79,peach)
      for(const y of [49.82,50.01])box('stone',l/2,.48,y,l+1.16,1.16,.132,light,roof)
      const pitch=l/Math.round(l/.52)
      for(let j=0;j<Math.round(l/.52);j++){
        const x=(j+.5)*pitch
        const q=(s,t,h)=>p(s,t,h+.93*Math.abs(s*2/l-1)**12)
        const a=x-.5*pitch,b=x+.5*pitch
        shop.face('ceramic',[q(a,.12,50.02),q(b,.12,50.02),q(b,2.41,49.32),q(a,2.41,49.32)],tile,roof)
        shop.face('ceramic',[q(a,.12,50.13),q(a+.11,.12,50.13),q(a+.11,2.42,49.43),q(a,2.42,49.43)],ridge,roof)
        shop.band('stone',q(a,2.41,49.04),q(b,2.41,49.04),.28,light,roof)
        shop.face('stone',[q(a,2.41,49.04),q(b,2.41,49.04),p(b,.02,48.31),p(a,.02,48.31)],0xc99e7d,roof)
        if(j%3===0)box('stone',x,.96,53.28,.34,2.11,.74,light,roof)
      }
      for(const h of [53.28,53.59,53.86]){
        const z=.67+(h-53.28)*.87
        box('stone',l/2,z,h,l+2*z+.6,z*1.66,.23,h===53.59?clay:light,roof)
      }
    }
    box('stone',l/2,.31,52.61+raise,l+1.24,.88,.34,light,roof)
    box('metal',l/2,.76,52.92+raise,l+2.5,1.05,.18,bronze,roof)
  })
  const brim=high?5.06:3
  hip(shop,crownX,crownZ,w+brim,d+brim,53.08+raise,high?5.52:4.16)
}

function hip(shop,x,z,w,d,h,rise){
  const level=(u,v,t)=>{
    const lift=Math.pow(Math.abs(4*u*v),3)*1.05*(1-t)**2
    return [x+u*w*(1-t),z+v*d*(1-t),h+rise*(.32*t+.68*t*t)+lift]
  }
  edges(rect(0,0,1,1),([a,b],[c,e],i)=>{
    const length=i%2?d:w,tileCount=Math.round(length/.44)
    const pos=(u,t,y=0)=>{
      const p=level(a+(c-a)*u,b+(e-b)*u,t)
      p[2]+=y
      return p
    }
    for(let row=0;row<7;row++){
      const t=row*.14,t1=t+.14
      for(let k=0;k<tileCount;k++){
        const u=k/tileCount,v=(k+1)/tileCount
        const shade=[0x415966,0x475e6c,0x3d5365,0x4b6172][(k+i)%4]
        shop.quad('ceramic',[pos(u,t),pos(v,t),pos(v,t1),pos(u,t1)],shade,roof,.44,1.48)
        shop.quad('ceramic',[pos(u,t,.055),pos(u+.23/tileCount,t,.055),
          pos(u+.23/tileCount,t1,.055),pos(u,t1,.055)],ridge,roof,.1,1.48)
        if(!row){
          shop.quad('stone',[pos(u,0,-.25),pos(v,0,-.25),pos(v,0),pos(u,0)],light,roof,.44,.25)
          const under=a=>[...pos(a,.14).slice(0,2),h-.28]
          shop.quad('stone',[pos(u,0,-.25),pos(v,0,-.25),under(v),under(u)],0xdccbb3,roof,.44,1.6)
        }
      }
      shop.quad('ceramic',[pos(0,t,.26),pos(.018,t,.27),pos(.018,t1,.27),pos(0,t1,.26)],ridge,roof,.4,1.8)
    }
    const [X,Z,H]=pos(0,0)
    shop.extrude('ceramic',ellipse(X,Z,.21,.21,8),H-.06,.65,tile,roof)
  })
  shop.extrude('ceramic',ellipse(x,z,.49,.49,12),h+rise-.22,.8,ridge,roof)
  shop.extrude('metal',ellipse(x,z,.29,.29,12),h+rise+.52,.66,bronze,roof)
}

function towers(shop){
  // North tower, its perpendicular western companion, and the L south
  // of the long barrel light. Preserve the re-entrant corner of #192.
  offices(shop,[[71.1,-66.1],[106.2,-66.1],[106.2,-4.3],[71.1,-4.3]],
    [5,9,5,9],88.65,-53.28,29.18,22.89)
  offices(shop,[[4.9,1.2],[68.2,1.2],[68.2,36.3],[4.9,36.3]],
    [9,5,9,5],17.92,18.75,22.91,29.24)
  offices(shop,[[.7,111.58],[40.93,111.52],[41.03,144.84],[57.94,144.7],[58.04,184.02],[.9,184.13]],
    [6,5,3,6,8,10],17,164.6,23.8,27.6)
}


// The southern annex has an independent roof. #225 (way 258088926)
// retains the west-facing recess above the common deck. The southeast
// roof and its pyramidal light follow #222 (way 258088876).
function southWing(shop){
  const recess=[[13.85,210.17],[56.86,210.4],[57.01,263.23],[13.69,263.3],
    [13.62,247.09],[36.63,247.15],[36.72,226.34],[13.81,226.28]]
  const tail=[[16.14,267.68],[59.06,267.8],[58.77,294.71],[16.54,295.01]]
  function upper(ring,h,levels){
    const pitch=(h-south)/levels
    shop.extrude('stone',ring,south,h-south,0xb68979)
    shop.cap('concrete',ring,h+.025,0xcdc8c0)
    edges(ring,(a,b)=>{
      const {l,box,pane}=side(shop,a,b),n=Math.max(2,Math.round(l/4.6)),w=l/n
      for(let j=0;j<n;j++){
        const s=w*(j+.5)
        box('stone',s-w*.5,.09,south,.68,.3,h-south-.3,0xbd9885)
        for(let k=0;k<levels;k++){
          const y=south+k*pitch
          const ww=w-.92,H=pitch-(k===levels-1?.86:1.51)
          pane('anodized',s,.07,y+.43,ww,H,bronze)
          pane('darkGlass',s,.093,y+.52,ww-.19,H-.18,k===levels-1?sky:glass)
          for(const t of [-1,1])pane('metal',s+t*ww*.157,.113,y+.51,.07,H-.16,silver)
          pane('metal',s,.12,y+1.2,ww,.07,bronze)
        }
      }
      for(let k=1;k<levels;k++)box('stone',l/2,.12,south+pitch*k-.16,l+.16,.35,.39,peach)
      box('anodized',l/2,.3,h-.3,l+1.06,.82,.41,silver,roof)
      box('stone',l/2,.45,h+.1,l+1.48,.93,.22,light,roof)
    })
    coping(shop,ring,h+.02,.49)
  }
  upper(recess,39.3,4)
  upper(tail,31.7,2)
  shop.block('concrete',25.2,236.69,south,21.83,19.78,.43,0x817b74,roof)
  shop.block('darkGlass',25.2,236.69,south+.43,20.85,18.9,.28,0xb3bdb9,roof)
  for(let i=-4;i<=4;i++)shop.block('metal',25.2+i*2.3,236.69,south+.71,.11,18.96,.08,bronze,roof)
  for(let i=-3;i<=3;i++)shop.block('metal',25.2,236.69+i*2.35,south+.72,20.9,.1,.09,bronze,roof)
  const r=rect(26.4,280.9,13.6,12.5)
  shop.extrude('louver',r,31.72,2.85,0x8e8b83,roof)
  edges(r,(a,b)=>shop.face('metal',[[...a,34.57],[...b,34.57],[26.4,280.9,37.4]],0xc6c9be,roof))
}

function plant(shop){
  // Condenser banks and ventilation spines, measured between parapets.
  // The old orthophoto overhangs the two north towers differently.
  function fans(x,z,h,n,angle=0,spacing=3.56){
    const a=cos(angle),b=sin(angle)
    shop.block('concrete',x,z,h,spacing*n+.35,3.34,.27,0xafaca6,roof,angle)
    for(const sign of [-1,1]){
      const offset=sign*1.72
      shop.block('anodized',x-b*offset,z+a*offset,h+.42,spacing*n,.19,.18,silver,roof,angle)
    }
    for(let k=0;k<n;k++){
      const dx=(k-(n-1)*.5)*spacing,X=x+a*dx,Z=z+b*dx
      shop.block('louver',X,Z,h+.27,spacing-.23,3,1.48,0x9b9f9c,roof,angle)
      shop.block('metal',X,Z,h+1.75,spacing-.16,3.12,.12,0xd9d9ce,roof,angle)
      shop.extrude('metal',ellipse(X,Z,1.22,1.22,16),h+1.87,.19,charcoal,roof)
      shop.extrude('metal',ellipse(X,Z,.31,.31,8),h+2.06,.18,silver,roof)
      for(let j=0;j<3;j++)shop.block('anodized',X,Z,h+2.06,2.16,.22,.08,0x939891,roof,j*PI/3)
      for(const sign of [-1,1])
        shop.block('metal',X-b*sign*1.7,Z+a*sign*1.7,h+.34,.45,.27,.33,charcoal,roof,angle)
    }
  }
  function cabin(x,z,h,w,d,y){
    shop.block('concrete',x,z,h,w,d,y,0xc4c1b4,roof)
    shop.block('metal',x,z,h+y,w+.32,d+.32,.17,0xd2d0c2,roof)
    shop.block('louver',x,z+d/2+.04,h+.37,w*.65,.14,Math.max(.42,y-.84),0x656564,roof)
  }
  for(const x of [81.5,96.1])fans(x,-30.8,48.33,6,PI/2)
  cabin(87.3,-13.6,48.33,14.6,9.8,3.32)
  cabin(88.6,-32.4,48.33,5.68,21.87,1.73)
  for(const z of [11.9,22.44])fans(43.4,z,48.33,7)
  cabin(42.4,17.2,48.33,23.7,4.6,1.7)
  cabin(60.5,18.9,48.33,7.42,21.46,3.9)
  fans(16.4,129,48.33,4,PI/2)
  fans(30.5,129,48.33,4,PI/2)
  cabin(23,132.4,48.33,6.8,21.7,3.72)
  cabin(39.8,165.7,48.33,12.54,17.88,2.82)
  fans(51.4,163.5,48.33,5,PI/2)
  cabin(89.7,22.9,deck,21.2,21.68,4.4)
  fans(88.4,21.6,deck+4.57,3)
  cabin(81.1,6.44,deck,12.1,5.4,1.72)
  cabin(53.74,89.36,deck,6.8,34.7,2.3)
  fans(53.74,90.32,deck+2.47,4,PI/2)
  cabin(29.5,216.37,39.33,15.8,8.69,2.4)
  fans(19.88,219,39.33,2,PI/2)
  fans(46.8,232,39.33,7,PI/2)
  cabin(52.54,237.68,39.33,5.96,25.9,2.23)
  cabin(36,255.2,39.33,21.47,8.6,2.72)
  fans(18.56,255.3,39.33,3,PI/2)
  fans(49.2,280.6,31.73,5,PI/2)
  cabin(40.81,281.3,31.73,7.4,19.7,2.62)
  fans(40.7,281.3,34.52,3,PI/2)
  fans(8.18,277.9,south,7,PI/2)
  cabin(7.6,229.7,south,8.28,13.5,2.87)
}


// The northern light is a stepped, opaque-looking roof on a glazed
// cylindrical drum. Both the opening and the planted apron are visible
// from the seventh floor in the landlord's office photographs.
function rotunda(shop){
  const x=43.15,z=-25.27,n=64
  const ring=r=>ellipse(x,z,r,r,n)
  shop.extrude('stone',ring(18.9),26.49,3.91,peach,roof)
  shop.extrude('granite',ring(18.69),30.4,.25,0x918c80,roof)
  edges(ring(18.41),(a,b,i)=>{
    const {l,pane,box}=side(shop,a,b)
    if(i%16<2)box('stone',l/2,-.15,30.65,l+.02,.51,3.41,peach)
    else{
      pane('glass',l/2,0,30.65,l,3.41,0x9cb9b9)
      box('metal',0,0,30.65,.095,.18,3.41,bronze,roof)
      pane('metal',l/2,.02,33.24,l,.093,bronze,roof)
    }
  })
  const profile=[[18.41,34.06],[19.45,34.06],[19.45,34.4],[13.6,35.44],
    [13.6,36.06],[5.55,37.63],[5.55,38.18],[4.6,38.44]]
  for(let k=1;k<profile.length;k++){
    const [r0,h0]=profile[k-1],[r1,h1]=profile[k]
    const sloped=r0>r1
    for(let i=0;i<n;i++){
      const p=(r,h,j)=>[x+r*cos(2*PI*j/n),z+r*sin(2*PI*j/n),h]
      const panel=(m,a,b,y,c)=>shop.quad(m,[p(r0,h0+y,a),p(r0,h0+y,b),p(r1,h1+y,b),p(r1,h1+y,a)],c,roof)
      panel('anodized',i,i+1,0,sloped?(i%5?0xb9c3c4:0xb7bfc1):0x797d78)
      if(sloped)panel('metal',i,i+.045,.046,0x889695)
      if(k===2&&i%2===0){
        const a=2*PI*i/n
        shop.block('metal',x+18.94*cos(a),z+18.94*sin(a),33.89,1.05,.13,.17,bronze,roof,a)
      }
    }
  }
  shop.cap('anodized',ring(4.6),38.44,0xcbd0cc)
}

// The long atrium has seven glazing bays. The last two stop short of
// the service box at the southeast end.
function atrium(shop){
  const x=30.64,rx=11.45,start=49.88,end=104.78
  const step=(end-start)/7
  shop.extrude('concrete',rect(x,(start+end)/2,rx*2+.84,end-start+.8),deck,1.23,0x968f80,roof)
  const pos=(t,z,r=0)=>[x+t*rx,z,deck+1.23+3.45*(1-t*t)+r]
  for(let k=0;k<7;k++){
    const z=start+k*step
    for(let j=0;j<16;j++){
      const t0=j/8-1,t1=t0+.125,E=(dz,r)=>[pos(t0,z+dz,r),pos(t1,z+dz,r)]
      const fill=(id,a,b,r,c)=>shop.quad(id,[...E(a,r),...E(b,r).reverse()],c,roof,1.43,b-a)
      if(k===5&&j>10)fill('anodized',0,step,0,0xc4bdb1)
      else fill('glass',0,step,0,k%2?0x90c3c7:0x8bbcc5)
      fill('metal',-.16,.16,.082,0xb2b9b3)
      fill('metal',step*.5-.047,step*.5+.047,.04,0x727e7d)
      if(k===6)fill('anodized',step-.15,step+.15,.082,silver)
      const rib=(t,d)=>pos(t,z+d,.056)
      shop.quad('anodized',[rib(t0,0),rib(t0+.007,0),rib(t0+.007,step),rib(t0,step)],0x8c9a98,roof)
      const arch=(a,r)=>[...E(a,r),...E(a,-.13).reverse()]
      shop.quad('anodized',arch(-.16,.082),silver,roof)
      if(k===0||k===6){
        const a=k===0?start:end
        shop.quad('darkGlass',[[x+t0*rx,a,deck+1.23],[x+t1*rx,a,deck+1.23],
          pos(t1,a),pos(t0,a)],sky,roof)
      }
    }
  }
  for(const X of [x-rx,x+rx])
    shop.block('anodized',X,(start+end)/2,deck+1.22,.39,end-start+.5,.31,silver,roof)
}

function roofGarden(shop){
  // Raised planters stand on the roof in the semantic model. They are
  // independent of the street tree layer.
  let phase=59
  const random=()=>((phase=Math.imul(1664525,phase)+1013904223>>>0)/4294967296)
  function shrub(x,z,h,r,y){
    const colours=[0x708054,0x5d7442,0x7e924f,0x637a50,0x546e45]
    const top=colours[Math.floor(random()*colours.length)]
    const p=(i,radius,f)=>[x+radius*cos(i*PI/4),z+radius*sin(i*PI/4),h+f*y]
    const outline=Array.from({length:8},(_,i)=>p(i,r*(.84+.2*random()),.34+.27*random()))
    const crown=Array.from({length:8},(_,i)=>p(i,r*(.47+.24*random()),.72+.16*random()))
    for(let i=0;i<8;i++){
      const j=(i+1)%8
      shop.quad('plain',[p(i,.76*r,0),p(j,.76*r,0),outline[j],outline[i]],0x4d643d,'green')
      shop.quad('plain',[outline[i],outline[j],crown[j],crown[i]],top,'green')
      shop.face('plain',[crown[i],crown[j],[x,z,h+y]],top,'green')
    }
  }
  function bed(x,z,w,d,n){
    const edge=ellipse(x,z,w/2,d/2,20)
    shop.extrude('stone',edge,deck,.51,0xc6b9a3,roof)
    shop.cap('plain',ellipse(x,z,w/2-.3,d/2-.3,20),deck+.53,0x607447,'green')
    for(let i=0;i<n;i++){
      const r=.65*random()**.5,a=random()*2*PI
      const X=x+r*w*.5*cos(a),Z=z+r*d*.5*sin(a)
      shrub(X,Z,deck+.52,.66+random()*1.16,.86+random()*.87)
    }
    if(n>11){
      shop.block('plain',x,z,deck+.45,.28,.3,2.96,0x594433,'tree')
      for(let i=0;i<4;i++)shrub(x+cos(i*2),z+sin(i*2),deck+2.39,1.65+random()*.8,2.5+random()*1.26)
    }
  }
  for(const args of [[22,-16,5,8,8],[32,-3.47,17.2,5.9,13],[55,-3.82,12.4,5.6,14],
    [66.15,-15.2,6.7,16.9,13],[66.36,-34.8,6.65,17.8,16],[59,-48.62,11,7.2,9],
    [12,46.2,10.8,5.3,7],[13.13,79.8,7.9,29.5,17],[25.72,43.87,10.25,6.2,8],
    [43.91,43.74,12,6.8,10],[46.25,65.73,5.05,19.88,11],[44.33,94.24,5.42,19.89,11],
    [15.52,193.9,9.86,12.1,12],[25.72,189.8,7.28,5.23,6],[43.18,197.48,14.22,13.46,15],
    [28.48,204.06,12.3,5.27,7]])bed(...args)
  for(let i=0;i<21;i++){
    const a=i*.094
    shop.block('paver',43.15+20.37*cos(a),-25.27+20.37*sin(a),deck,.15,1.85,.07,light,roof,a+PI*.5)
  }
  for(let i=0;i<16;i++)shop.block('paver',8.26,59.12+i*2.56,deck,2.26,1.48,.075,0xd8d0bf,roof)
  for(let i=0;i<9;i++)shop.block('paver',33,187+i*2.4,deck,2.79,1.95,.069,0xd7c8b5,roof)
}

export function buildApm(ctx){
  const shop=apmShop(ctx)
  podium(shop)
  returns(shop)
  towers(shop)
  southWing(shop)
  plant(shop)
  rotunda(shop)
  atrium(shop)
  roofGarden(shop)
  buildApmFront(shop)
  shop.finish()
}
