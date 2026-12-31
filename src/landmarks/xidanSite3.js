import {edgeFrame,light} from './westChanganRow.js'

// bankSurvey · © OpenStreetMap contributors (ODbL). gardens7/-3_0 b[i][3],
// ortho/{,winter/}1_-3_0.webp: ((x/10+3072)*2,z/10*2), holes excluded.
// Numbers below are summer/winter medians of mean RGB in source-axis bins.
// Only rings and row[6] constrain actual dimensions. Shallow roof relief,
// storeys, openings and finishes are inferred; obscured elevations need review.
const B='building',R='roof',pane=0x445861,sill=0xd2cec2,steel=0x636e71
const at=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
function slice([a,b,c,d],s,t){
  return [at(a,d,s),at(b,c,s),at(b,c,t),at(a,d,t)]
}
function deck(shop,p,z,rise,color){
  shop.wall('plain',p,z,rise,color,R)
  shop.horizontal('plain',p,z+rise,color,R)
}

// 185: middle third west to east 121 119 121 166 183 185 / 62 61 62 66 73 71.
// Winter obscured: use the actual deep slot to separate the unequal wings.
function notch(shop,row){
  const p=row[8],h=row[6],joint=at(p[3],p[4],.48)
  shop.wall('plain',p,.1,h-.49,0xb5a596,B)
  deck(shop,[...p.slice(0,4),joint],h-.39,.39,0xb5b1aa)
  deck(shop,[joint,...p.slice(4),p[0]],h-.39,.16,0x858584)
  const [left]=edgeFrame(shop,p,5),[right]=edgeFrame(shop,p,1)
  const [neck]=edgeFrame(shop,p,7),[back]=edgeFrame(shop,p,3)
  neck.block('plain',0,-.07,.1,2.38,.18,2.66,steel,B)
  for(const z of [1,4.9,8.8,12.7]){
    for(const x of [-2.41,2.41])light(left,x,z,3.47,1.68,pane,sill,3)
    for(const x of [-4.28,0,4.28])light(right,x,z,2.87,2.03,pane,sill)
    right.block('plain',0,-.18,z+2.16,13.7,.47,.2,sill,B)
    for(const x of [-11,-7,-3,4,8,12])light(back,x,z+.18,1.94,1.56,0x566568,steel)
    if(z>1)light(neck,0,z-.55,1.71,2.14,pane,steel)
  }
}

// 188: central east column in longitudinal ninths 141 142 180 161 112
// 119 146 166 168 / 136 146 170 106 82 123 146 93 76. Low central link;
// conflicting south shadows do not support another step.
function longLink(shop,row){
  const p=row[8],h=row[6],e=h-.68
  shop.wall('plain',p,.1,e-.1,0xc5bdb0,B)
  deck(shop,slice(p,0,.44),e,.68,0xa5a6a0)
  deck(shop,slice(p,.44,.65),e,.14,0x747b7c)
  deck(shop,slice(p,.65,1),e,.51,0x999d9b)
  const [west]=edgeFrame(shop,p,1),[east]=edgeFrame(shop,p,3)
  west.block('plain',3.35,-.1,.1,5.1,.27,e-.1,0x918d86,B)
  for(let k=0;k<12;k++)west.block('plain',3.35,-.28,.83+1.9*k,3.6,.16,.94,pane,B)
  for(let k=0;k<6;k++){
    const z=1.2+k*3.81
    for(const x of [-34,-30,-26,-22,-18,-14,-10,-6,-2,9,13,17,21,25,29,33]){
      light(west,x,z,2.25,1.77,pane,sill)
    }
    for(const x of [-30.6,-18.7,2.1,12,21.9,31.8]){
      east.block('plain',x,-.08,z,9.04,.19,2.11,0x52656b,B)
      for(const dx of [-3,-1.5,0,1.5,3])east.block('plain',x+dx,-.2,z,.1,.15,2.11,sill,B)
    }
    if(k)light(east,-8.3,z,7.45,2.35,pane,steel,5)
  }
  east.block('plain',-8.3,-.12,.1,6.17,.28,3.1,pane,B)
  east.block('plain',-8.3,-.75,3.25,8.83,1.65,.25,sill,B)
  for(const i of [0,2]){
    const [end]=edgeFrame(shop,p,i)
    for(const x of [-4,4])end.block('plain',x,-.1,.1,.42,.29,e-.1,sill,B)
  }
}

// 198: broad west return 144 158 154 / 142 153 148, narrow run
// 163 165 165 166 163 154 / 114 112 108 108 111 116. Southern brightness
// reverses in winter: retain the re-entrant corner rather than a pitched roof.
function elbow(shop,row){
  const p=row[8],h=row[6],e=h-.47,j=at(p[1],p[0],.316)
  shop.wall('plain',p,.1,e-.1,0xbeb6aa,B)
  deck(shop,[j,p[1],p[2],p[3],p[4]],e,.47,0xa7a49e)
  deck(shop,[p[0],j,p[4],p[5]],e,.24,0xb2b2ae)
  const [run]=edgeFrame(shop,p,4),[head]=edgeFrame(shop,p,2),[rear]=edgeFrame(shop,p,0)
  for(let i=-4;i<=4;i++)run.block('plain',i*6.54,-.17,.12,.37,.48,e-.12,sill,B)
  for(let k=0;k<6;k++){
    const z=1.03+k*3.59
    for(let i=-4;i<4;i++)light(run,(i+.5)*6.54,z,5.53,1.89,pane,steel,4)
    for(const x of [-10.7,-6.4,6.4,10.7])light(head,x,z,2.62,1.8,pane,sill)
    if(k)head.block('plain',0,-.14,z-.33,6.75,.32,2.59,0x57686d,B)
    for(let i=-10;i<=10;i++)rear.block('plain',4*i,-.06,z+.3,2.36,.17,1.39,pane,B)
  }
  head.block('plain',0,-.1,.1,5.1,.27,2.88,steel,B)
  head.block('plain',0,-.77,3.03,7.8,1.72,.27,sill,B)
  const [turn]=edgeFrame(shop,p,3)
  for(let k=0;k<11;k++)light(turn,0,1.55+k*1.81,2.98,.94,pane,steel,3)
}

// 205: north fifth 155 193 194 195 195 194 194 / 119 133 105 128 169
// 172 171. South fifth 63–74 / 59–76 is obscured. Low continuous hall;
// darker third seventh (94/63) is a deck inset, not a verified courtyard.
function hall(shop,row){
  const p=row[8],h=row[6],e=h-.42,q=[p[1],p[2],p[3],p[0]]
  shop.wall('plain',p,.1,e-.1,0xb6a197,B)
  shop.horizontal('plain',p,e,0x827e78,R)
  deck(shop,slice(q,.14,.97),e,.22,0xb2a29b)
  const band=(a,b,c,d)=>{
    const [w,x,y,z]=slice(q,a,b)
    return slice([z,w,x,y],c,d)
  }
  deck(shop,band(.16,.95,.02,.39),e+.22,.2,0xc5bbb1)
  deck(shop,band(.29,.42,.43,.79),e+.22,.09,0x736e6c)
  const [front]=edgeFrame(shop,p,2),[back]=edgeFrame(shop,p,0)
  for(const x of [-27,-18,-9,0,9,18,27])front.block('plain',x,-.32,.1,.77,.8,11.79,sill,B)
  for(const x of [-22.5,-13.5,-4.5,4.5,13.5,22.5]){
    light(front,x,6.42,7.83,3.85,pane,steel,5)
    front.block('plain',x,-.1,.12,7.4,.26,4.71,Math.abs(x)<5?0x384952:0x686669,B)
    light(back,x,8.83,6.38,1.62,pane,sill,4)
  }
  front.block('plain',0,-.94,5.06,18.87,2.1,.39,sill,B)
  for(const i of [1,3]){
    const [side]=edgeFrame(shop,p,i)
    for(const x of [-15,-5,5,15]){
      side.block('plain',x,-.09,1.1,8.71,.24,3.48,0x94857b,B)
      light(side,x,8.2,7.85,1.98,pane,sill,6)
    }
  }
}

// 233: second quarter across 11 bins: 110 130 118 131 | 83 90 91 88
// 88 89 92 / 106 126 129 134 | 97 81 84 76 87 82 74. Break at the
// narrow throat 14–43. Keep all 48 vertices, including the small returns.
function comb(shop,row){
  const p=row[8],h=row[6],e=h-.53
  shop.wall('plain',p,.1,e-.1,0xb7afa0,B)
  deck(shop,[...p.slice(43),...p.slice(0,15)],e,.53,0x919791)
  deck(shop,p.slice(14,44),e,.21,0x606a69)
  for(const i of [6,10,20,24,32]){
    const [g,w]=edgeFrame(shop,p,i)
    for(let k=0;k<5;k++){
      const z=.92+3.5*k
      g.block('plain',0,-.27,z-.19,w-.26,.68,.19,sill,B)
      light(g,0,z,w-1.08,2.13,pane,steel,4)
      g.block('plain',0,-.56,z,.16,.12,2.29,sill,B)
    }
  }
  for(const i of [8,22,28,40,46]){
    const [g]=edgeFrame(shop,p,i)
    g.block('plain',0,-.1,.1,2.26,.23,2.64,steel,B)
    g.block('plain',0,-.46,2.77,3.46,1.09,.18,sill,B)
    for(let k=0;k<8;k++)g.block('plain',0,-.07,3.54+1.74*k,1.72,.18,1.14,pane,B)
  }
  for(const i of [0,4,12,18,26,30,34,38,42,44]){
    const [g,w]=edgeFrame(shop,p,i),n=Math.round(w/3.65)
    for(let k=0;k<5;k++)for(let j=0;j<n;j++){
      const x=w*((j+.5)/n-.5)
      g.block('plain',x,-.07,1.11+3.5*k,w/n*.63,.18,1.65,pane,B)
      g.block('plain',x,-.16,.99+3.5*k,w/n*.69,.38,.12,sill,B)
    }
  }
}

// 236: middle quarters 84 195 197 197 / 113 192 199 124. West margin
// and north stem dark in both seasons; low shoulders, no assumed penthouse.
function stem(shop,row){
  const p=row[8],h=row[6],e=h-.65
  shop.wall('plain',p,.1,e-.1,0xc9bfb1,B)
  shop.horizontal('plain',p,e,0x878989,R)
  deck(shop,slice(p.slice(3,7),.24,1),e,.65,0xc6bfb3)
  const [nose]=edgeFrame(shop,p,0),[wide]=edgeFrame(shop,p,4)
  nose.block('plain',0,-.1,.11,3.82,.28,e-.11,0x776f67,B)
  for(let k=0;k<13;k++)nose.block('plain',0,-.27,1.1+1.77*k,2.36,.15,1.14,pane,B)
  for(let k=0;k<7;k++){
    const z=.94+3.42*k
    for(const x of [-9.72,-6.48,6.48,9.72])light(wide,x,z,2.19,1.86,pane,sill)
    if(k)light(wide,0,z-.21,7.52,2.23,0x546971,steel,5)
    for(const i of [2,6]){
      const [wing]=edgeFrame(shop,p,i)
      for(const x of [-1.82,1.82])light(wing,x,z,2.27,1.59,pane,sill)
    }
  }
  for(const x of [-4.32,4.32])wide.block('plain',x,-.18,.1,.44,.52,e-.1,sill,B)
  wide.block('plain',0,-.16,.1,5.8,.36,3.06,pane,B)
  wide.block('plain',0,-.69,3.17,8.29,1.46,.21,sill,B)
  for(const i of [3,5]){
    const [side]=edgeFrame(shop,p,i)
    for(const x of [-7.8,-2.6,2.6,7.8]){
      side.block('plain',x,-.07,.94,2.91,.19,22.34,0x798385,B)
      for(let k=1;k<7;k++)side.block('plain',x,-.19,.41+3.42*k,3.11,.29,.59,sill,B)
    }
  }
}

// 237: fourth fifth 183 185 191 187 195 / 184 185 188 187 189.
// Bright cross-strip by the south lip of the court. Four trapezoids join
// corresponding outer and inner corners; no lid or glazing over the void.
function court(shop,row){
  const p=row[8],q=row[9],h=row[6],e=h-.46
  shop.wall('plain',p,.1,e-.1,0xaca99f,B)
  shop.wall('plain',q,.1,e-.1,0xc2bcaf,B)
  deck(shop,[p[3],p[0],q[1],q[2]],e,.22,0x818682)
  for(const wing of [[p[0],p[1],q[0],q[1]],[p[2],p[3],q[2],q[3]]]){
    deck(shop,wing,e,.18,0x777e7e)
  }
  const south=[p[1],p[2],q[3],q[0]]
  deck(shop,slice(south,0,.57),e,.26,0x999a94)
  deck(shop,slice(south,.57,1),e,.46,0xc2bfb6)
  for(let i=0;i<4;i++){
    const [inside,w]=edgeFrame(shop,q,i),[outside,len]=edgeFrame(shop,p,i)
    // edgeFrame faces away from the ring; use positive depth into the court.
    for(let k=0;k<4;k++){
      const z=1.06+k*3.71
      inside.block('plain',0,.08,z,w-1.21,.21,1.98,pane,B)
      for(let j=-2;j<=2;j++)inside.block('plain',w*j/5,.2,z,.23,.32,2.04,sill,B)
      inside.block('plain',0,.24,z-.19,w-.33,.57,.19,sill,B)
      if(i%2===0){
        for(const x of [-19,-11.4,-3.8,3.8,11.4,19])light(outside,x,z,5.87,1.8,pane,sill,4)
      }else{
        for(let j=-5;j<=5;j++)if(j||k||i===3)light(outside,j*3.82,z,2.63,2.07,pane,steel)
        outside.block('plain',0,-.14,z+2.32,len,.38,.21,sill,B)
      }
    }
  }
  const [entry]=edgeFrame(shop,p,1)
  entry.block('plain',0,-.11,.1,3.33,.26,2.94,steel,B)
  entry.block('plain',0,-.73,3.08,6.33,1.61,.19,sill,B)
}

const drawings=new Map([[185,notch],[188,longLink],[198,elbow],[205,hall],
  [233,comb],[236,stem],[237,court]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
