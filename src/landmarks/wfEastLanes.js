import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {lanePlans as plans} from './wfEastLanesBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {courtyardHouse,streetRange} from './wfPress.js'

// Housing and side streets between Dengshikou and Jinyu Hutong.
// https://www.openstreetmap.org/way/263037370
// https://www.openstreetmap.org/way/263037372
// https://www.openstreetmap.org/way/263037374
// https://www.openstreetmap.org/way/263037379
// https://www.openstreetmap.org/way/263037385
// https://www.openstreetmap.org/way/476128725
// https://www.openstreetmap.org/way/476128730
// OSM red and grey hipped roof tags, June/December 2025 Beijing-3.
// Wall colours, opening spacing and height of the unlabelled wings
// are approximations. Tree crowns obscure parts of the southern courts.
const {PI,sin,cos}=Math
const roof='roof',ground='ground',wall='wall'
const cream=0xe0d5c4,brick=0xb19b85,ash=0x958e83,granite=0xbab4a8
const metal=0xa0a3a1,iron=0x414441,slate=0x686766,leaf=0x667a52
const grey=[0x737378,0x68696d,0x77787b,0x717278]
const red=[0x9d5a49,0xa46250,0xa65f4c,0x965542]

// The pavilion north of the church forecourt. Four white fluted shafts,
// dark capitals, open crown and an inset iron fence surround a carved
// figure. The folds, drapery and finial are schematic at pedestrian scale.
// https://www.openstreetmap.org/way/1593966615
// https://commons.wikimedia.org/wiki/File:201611_Statue_outside_of_St._Joseph's_Church_Beijing.jpg
// https://commons.wikimedia.org/wiki/File:WangfujingCathedral.jpg
// https://commons.wikimedia.org/wiki/File:东堂_-_panoramio.jpg
function pavilion(s){
  const X=13.44,Z=-302.09,ivory=0xe4dfda,umber=0x633e3a,gold=0xb89651
  const box=(m,x,z,h,w,d,H,c,k)=>s.block(m,X+x,Z+z,h,w,d,H,c,k)
  function turn(x,z,profile,c,n=24,ripple=0){
    const p=(j,i)=>{
      const [h,r,dx=0,dz=0]=profile[i],a=j*2*PI/n,R=r*(1+ripple*cos(a*8))
      return [X+x+dx+R*cos(a),Z+z+dz+R*sin(a),h]
    }
    for(let i=1;i<profile.length;i++)for(let j=0;j<n;j++)
      s.face('stone',[p(j,i-1),p(j,i),p(j+1,i),p(j+1,i-1)],c)
  }
  box('paver',0,0,.13,7.43,7.11,.08,granite,ground)
  for(let j=0;j<3;j++)box('granite',0,0,.21+j*.15,4.74-j*.54,4.43-j*.48,.15,granite,ground)
  for(const a of [-1,1])for(const b of [-1,1]){
    const x=a*1.59,z=b*1.54
    box('granite',x,z,.66,.57,.54,.3,iron)
    turn(x,z,[[.96,.24],[1.05,.24],[1.17,.18],[3.94,.154],[4.06,.19]],ivory,32,.057)
    turn(x,z,[[4.06,.17],[4.15,.25],[4.23,.25],[4.31,.32],[4.36,.31]],umber)
    box('stone',x,z,4.36,.61,.61,.27,ivory)
    box('stone',x,z,4.63,.69,.71,.48,ivory)
    box('ceramic',x,z,5.11,.47,.49,.17,umber)
    for(let j=0;j<3;j++)box('stone',x,z,5.28+j*.096,.62+.11*j,.61+.11*j,.096,ivory)
  }
  box('stone',0,0,4.5,3.66,3.54,.83,ivory)
  box('granite',0,0,5.32,3.89,3.73,.11,granite)
  box('stone',0,0,5.43,4.07,3.92,.14,ivory)
  for(const t of [-1,1])for(let j=-5;j<=5;j++){
    box('stone',t*1.79,j*.23,4.39,.12,.13,.16,ivory)
    box('stone',j*.23,t*1.74,4.39,.13,.12,.16,ivory)
  }
  // Two crossed scrolls spring from the corners and meet at the finial.
  for(const a of [-1,1])for(const b of [-1,1]){
    const p=(t,w,y)=>{
      const r=1.58*(1-t)+.37*sin(2*PI*t)*(1-t)
      return [X+a*r-b*w,Z+b*.973*r+a*w,5.56+1.31*t+.15*sin(2*PI*t)+y]
    }
    for(let i=0;i<24;i++){
      const u=i/24,v=(i+1)/24
      for(const f of [-1,1]){
        s.face('ceramic',[p(u,.084*f,0),p(v,.084*f,0),p(v,.084*f,.18),p(u,.084*f,.18)],umber,roof)
        s.face('stone',[p(u,.089*f,.035),p(v,.089*f,.035),p(v,.089*f,.133),p(u,.089*f,.133)],ivory,roof)
      }
      s.face('stone',[p(u,-.084,.18),p(u,.084,.18),p(v,.084,.18),p(v,-.084,.18)],ivory,roof)
    }
  }
  turn(0,0,[[6.81,.15],[7.02,.256],[7.16,.27],[7.27,.19],[7.35,.09]],ivory)
  box('metal',0,0,7.29,.068,.068,.51,gold,roof)
  box('metal',0,0,7.59,.071,.38,.069,gold,roof)
  box('stone',0,0,.66,1.1,1.03,.31,ivory)
  box('stone',0,0,.97,.92,.88,.54,umber)
  box('granite',0,0,1.51,1.11,1.05,.13,ivory)
  turn(0,0,[[1.64,.408],[1.78,.391], [2.09,.356,.031],[2.58,.327,.036],[2.92,.38],
    [3.04,.32],[3.19,.163],[3.32,.187,-.041],[3.48,.163,-.03],[3.56,.034]],ivory,32,.076)
  turn(-.197,.242,[[2.52,.06],[2.74,.14],[2.89,.105],[3.06,.155],[3.18,.105],[3.22,.03]],ivory)
  for(const f of [-1,1]){
    turn(-.21,.31*f,[[2.43,.105],[2.62,.141,-.073],[2.81,.122,-.086],[2.96,.1,.09]],ivory,14)
    for(let i=-10;i<=10;i++){
      box('metal',f*2.99,i*.269,.23,.038,.039,1.38,iron,wall)
      box('metal',i*.286,f*2.79,.23,.038,.039,1.38,iron,wall)
    }
    for(const h of [.29,1.33,1.57]){
      box('metal',f*2.99,0,h,.071,5.61,.062,iron,wall)
      box('metal',0,f*2.79,h,6.04,.071,.062,iron,wall)
    }
    for(const j of [-1,0,1])box('metal',f*2.99,j*2.79,.21,.118,.12,1.49,iron,wall)
    for(const j of [-1,1]){
      box('metal',f*2.99,j*1.43,.52,.061,.068,.58,gold,wall)
      box('metal',f*2.99,j*1.43,.89,.064,.38,.066,gold,wall)
    }
  }
  const c=document.createElement('canvas')
  c.width=512;c.height=112
  const ctx=c.getContext('2d')
  ctx.font='bold 89px "Noto Serif CJK SC",serif'
  ctx.fillStyle='#be9241'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText('惠 我 東 方',256,56,490)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  s.material('huiSign',new T.MeshBasicMaterial({map,side:T.DoubleSide,transparent:true,alphaTest:.21,depthWrite:false}))
  s.band('huiSign',[X-.86,Z+1.79,4.71],[X+.86,Z+1.79,4.71],.39)
}

function diagonal(s){
  // Sunworld's east wing is nearly triangular. The roof reveals an
  // internal slot between its east and west ranges, with the north
  // end turning diagonally toward Dengshikou.
  const r=plans[848],h=24.56
  const hole=[[173.5,-367.61],[182.04,-376.31],[182.87,-344.64],[173.08,-344.4]]
  s.extrude('stone',r,.14,h-.16,0xbd9c8b,'building',[hole])
  s.cap('concrete',r,h,0xa97164,roof,[hole])
  for(const ring of [r,hole]){
    const sign=winding(ring)*(ring===r?1:-1)
    for(let i=0;i<ring.length;i++){
      const e=line(s,ring[i],ring[(i+1)%ring.length],sign)
      const {l,pane,box}=e
      if(l<3.29)continue
      const n=Math.max(1,Math.round(l/3.76)),pitch=l/n
      box('granite',l*.5,.1,.18,l,.49,1.19,grey[0])
      for(let j=0;j<n;j++){
        const u=(j+.5)*pitch
        box('stone',j*pitch,.2,.26,.38,.5,h-.63,0xc29c89)
        for(let k=0;k<7;k++){
          const y=1.16+3.32*k
          pane('plain',u,.1,y-.09,pitch*.71,2.38,0x665951)
          pane('glass',u,.13,y,pitch*.64,2.19,0xe5d5cf)
          pane('metal',u,.17,y,.084,2.18,cream)
          pane('metal',u,.18,y+1.52,pitch*.64,.071,cream)
          box('stone',u,.26,y-.21,pitch*.79,.58,.16,cream)
        }
      }
      for(const y of [4.08,20.72,23.76,24.26])box('stone',l*.5,.23,y,l+.3,.86,.28,cream)
      if(ring===r&&i===1){
        box('granite',l*.65,.54,.27,12.52,1.23,4.31,slate)
        for(let j=-3;j<=3;j++)pane('darkGlass',l*.65+j*1.59,1.24,.33,1.47,3.93,0xd1c2b0)
        box('metal',l*.65,2.21,4.34,15.84,4.73,.52,0x9b7142)
        for(const t of [-1,1])box('granite',l*.65+t*6.89,4.25,.23,.54,.61,4.13,granite)
      }
    }
  }
  equipment(s,162.47,-344.51,h+.03,3)
  equipment(s,187.84,-364.65,h+.03,4,PI/2)
  s.block('concrete',174.11,-378.09,h+.09,13.24,6.86,2.14,brick,roof,-.792)
  s.block('metal',174.11,-378.09,h+2.23,13.58,7.23,.22,metal,roof,-.792)
}

// Straight hips on the later housing slabs. The old medical school
// has upswept eaves. Neither the lifted corners nor its green crest
// belong on these roofs. Dimensions come from the two seasonal views.
function slabRoof(s,x,z,h,w,d,rise,a,tiles){
  const C=cos(a),S=sin(a),crest=(w-d*.88)/2
  const p=(u,v,y)=>[x+C*u-S*v,z+S*u+C*v,y]
  const ends=[[-1,-1],[1,-1],[1,1],[-1,1]]
  const edge=tiles===red?0x854737:0x5f6266
  for(let i=0;i<4;i++){
    const [A,B]=ends[i],[D,E]=ends[(i+1)%4]
    const q=(t,v,y=0)=>{
      const u=A+(D-A)*t
      return p(u*((1-v)*w/2+v*crest),(B+(E-B)*t)*(1-v)*d/2,h+rise*v+y)
    }
    const n=Math.ceil((i%2?d:w)/1.04)
    for(let k=0;k<n;k++){
      const l=k/n,r=(k+1)/n
      const points=[q(l,0),q(r,0),q(r,1)]
      if(!(i%2))points.push(q(l,1))
      s.face('ceramic',points,tiles[k%tiles.length],roof)
      s.face('metal',[q(l,0,.05),q(l+.066/n,0,.05),q(l+.066/n,.98,.05),q(l,.98,.05)],edge,roof)
    }
    s.face('metal',[q(0,0),q(1,0),q(1,0,-.43),q(0,0,-.43)],edge,roof)
    s.face('ceramic',[q(0,0,.1),q(.31/n,0,.1),q(.31/n,.99,.1),q(0,.99,.1)],edge,roof)
  }
  s.block('ceramic',x,z,h+rise-.107,crest*2+.39,.39,.28,edge,roof,a)
}

// Sills in the base frontage carry paired casements. Inset grilles
// face the courtyards, enclosed projecting bays face the streets. The
// jambs, downpipes, balcony rhythm and service entrances are estimates.
function housingDetails(s,id,h,floors){
  const r=plans[id],dir=winding(r)
  const warm=[845,846,1007].includes(id)
  const trim=warm?0x874f41:id===939?0x7c6d60:0x7b817c
  const step=(h-.84)/floors,H=Math.min(2.41,step-1.16)
  for(let i=0;i<r.length;i++){
    const a=r[i],b=r[(i+1)%r.length],{l,pane,box}=line(s,a,b,dir)
    if(l<3.18||(id===843&&i===0))continue
    const count=Math.max(1,Math.round(l/2.98)),pitch=l/count
    const wide=Math.abs(a[0]-b[0])>l*.7&&l>16
    const long=l>24,W=pitch*.54
    box('granite',l/2,.22,.89,l,.5,.16,trim)
    box('stone',l/2,.17,h-.53,l,.61,.31,cream)
    for(const u of [.22,l-.22]){
      box('stone',u,.11,1.03,.49,.43,h-1.61,trim)
      for(let k=1;k<floors;k++)box('granite',u,.19,.32+k*step,.57,.42,.28,cream)
    }
    for(let j=0;j<count;j++){
      const u=pitch*(j+.5),base=wide||j%3===1
      if(!base&&!long)continue
      const balcony=long&&j>0&&j<count-1&&(j+(id%3))%4===1
      if(j%6===1)box('metal',u-pitch*.44,.31,.28,.086,.12,h-.74,metal)
      for(let k=0;k<floors;k++){
        const y=1.13+k*step
        if(!k&&wide&&j===Math.floor(count*.48)){
          for(let q=0;q<2;q++)box('granite',u,.95,.19+.11*q,W+1.16-.18*q,2.11-.54*q,.11,granite,ground)
          pane('lit',u,1.86,3.03,W+.8,.072,0xffe5b2)
          continue
        }
        if(balcony&&k>0){
          box('stone',u,.46,y-.66,pitch*.91,1.07,.93,warm?0xb87763:0xa29c8e)
          box('granite',u,.55,y-.76,pitch*.94,1.21,.13,cream)
          box('metal',u,.45,y+H-.09,pitch*.91,1.08,.18,metal)
          for(const f of [-1,1])box('stone',u+f*pitch*.43,.46,y+.19,.138,1.11,H-.21,cream)
          pane('glass',u,.979,y+.27,pitch*.83,H-.36,(k+j)%3?0xc5cccc:0xd9c4b2)
          for(const f of [-1,0,1])pane('metal',u+f*pitch*.205,1.01,y+.27,.061,H-.36,cream)
          pane('metal',u,1.016,y+H*.74,pitch*.84,.056,cream)
          continue
        }
        if(!base){
          pane('plain',u,.066,y-.07,W+.18,H+.16,slate)
          pane('glass',u,.104,y,W,H,0xbfc8c7)
          pane('metal',u,.13,y,.082,H,cream)
          pane('metal',u,.135,y+H*.71,W,.079,cream)
          box('granite',u,.17,y-.18,W+.31,.48,.16,granite)
        }
        for(const f of [-1,1])pane('stone',u+f*(W+.11)*.5,.16,y-.045,.117,H+.16,cream)
        pane('stone',u,.165,y+H+.04,W+.31,.128,warm?trim:cream)
        if(!k||(k===1&&(j+id)%3===1)){
          for(const v of [-2,-1,0,1,2])pane('metal',u+v*W*.179,.255,y,.046,H*.59,iron)
          for(const v of [.14,.56])pane('metal',u,.268,y+H*v,W+.13,.054,iron)
        }
      }
    }
  }
}

function laneBlock(s,id,h,n,c,k){
  streetRange(s,plans[id],h,n,c,k,id===1113?2:[843,849,1015].includes(id)?0:-1)
  if(k===1)housingDetails(s,id,h,n)
}

function portico(s){
  const {box,pane}=line(s,plans[848][1],plans[848][2],winding(plans[848]))
  const midpoint=36.27
  box('paver',29.4,4.61,.132,53.44,9.61,.081,0xb9af9e,ground)
  box('granite',midpoint,3.19,.211,20.81,6.72,.069,granite,ground)
  for(const t of [1.66,4.8,6.27])box('granite',midpoint,t,.28,20.57,.14,.021,slate,ground)
  for(let j=-6;j<=6;j++)box('granite',midpoint+j*1.58,3.23,.279,.073,6.34,.018,ash,ground)
  for(const f of [-1,1]){
    for(let j=0;j<4;j++){
      const u=midpoint+f*(5.9+j*1.37)
      box('metal',u,6.42,.3,.16,.16,.72,iron,wall)
      box('lit',u,6.42,1.02,.169,.169,.093,0xffdaa5,wall)
    }
    box('metal',midpoint+f*7.38,3.4,4.22,.41,7.23,.47,0x82674e)
    box('stone',midpoint+f*6.89,6.49,.28,.57,.59,4.12,cream)
    box('granite',midpoint+f*6.89,6.49,.28,.84,.86,.59,ash)
  }
  box('darkGlass',midpoint,5.78,4.29,14.64,2.73,.18,0xc8d7cc)
  box('metal',midpoint,7.08,4.19,15.36,.31,.59,0x977049)
  pane('lit',midpoint,7.271,4.27,14.81,.082,0xffdfac)
  for(let j=-5;j<=5;j++)box('anodized',midpoint+j*1.31,5.81,4.47,.096,2.75,.26,0xab8961)
  s.cap('paver',[[132.1,-408.73],[179.31,-408.52],[187.23,-399.63],[152.24,-363.63],
    [132.25,-366.81]],.121,0x978f84,ground)
  for(const [x,z,w,d] of [[136.49,-383.61,7.95,36.23],[151.51,-403.49,21.51,6.61],
    [169.41,-403.38,6.27,6.07],[143.83,-370.37,6.77,5.24]]){
    s.block('granite',x,z,.16,w,d,.23,granite,ground)
    s.block('plain',x,z,.39,w-.54,d-.49,.45,0x62784e,'green')
  }
  for(const z of [-391.77,-383.31,-374.85]){
    s.block('metal',142.19,z,.17,.14,.14,3.79,iron,wall)
    s.block('lit',142.19,z,3.96,.38,.39,.61,0xf6d7ac,wall)
    s.block('metal',142.19,z,4.57,.54,.55,.17,iron,wall)
  }
}

function southLane(s){
  // Join small, partially occluded paving polygons into each continuous
  // yard. The openings between courtyard walls remain walkable.
  for(const [x,z,w,d] of [[85.51,-195.61,42.56,51.61],[122.08,-195.41,26.34,51.61],
    [147.11,-195.72,19.31,51.82],[172.19,-196.27,28.71,47.51],[200.34,-209.72,24.54,29.17]])
    s.block('paver',x,z,.123,w,d,.063,0x9a9385,ground)
  for(const [x,z,w,d] of [[71.29,-194.81,3.78,40.71],[87.82,-192.86,34.52,3.64],
    [113.21,-195.04,3.51,43.37],[122.83,-189.85,23.31,3.99],[141.47,-194.77,3.33,43.42],
    [163.21,-205.11,42.11,3.65],[176.31,-191.51,4.12,44.31],[204.22,-207.73,3.72,32.08]])
    s.block('granite',x,z,.189,w,d,.037,0xafa798,ground)
  for(const [x,z,w,d] of [[78.37,-199.67,7.39,6.83],[90.45,-204.49,9.07,11.06],
    [82.28,-180.59,17.27,5.29],[119.88,-177.73,7.15,5.19],[116.59,-209.91,8.61,11.56],
    [147.78,-215.91,14.69,7.73],[164.04,-214.66,14.79,6.55],[165.71,-196.64,8.34,9.49],
    [203.87,-198.71,9.02,7.65],[215.36,-187.97,5.67,13.83]]){
    s.block('granite',x,z,.19,w,d,.18,ash,ground)
    s.block('plain',x,z,.37,w-.43,d-.46,.24,0x6b7e53,'green')
    for(const f of [-1,1])s.block('plain',x+f*(w*.5-.7),z,.61,.64,d-1.1,.45,0x586e46,'green')
  }
  for(const [x,z,w] of [[83.26,-214.57,4.14],[120.72,-222.14,5.83],[171.27,-222.13,5.42],
      [116.67,-169.57,4.19],[145.76,-170.91,4.09]]){
    for(const f of [-1,1])s.block('stone',x+f*w*.5,z,.22,.55,.57,2.52,0x928878,wall)
    s.block('stone',x,z,2.57,w+.86,.73,.28,ash,wall)
    s.block('ceramic',x,z,2.85,w+1.24,1.23,.27,slate,roof)
    s.block('ceramic',x,z,3.12,w+1.36,.51,.19,grey[1],roof)
  }
}

// Dengshikou Street, north faces. Baidu Maps 09002200122301081531156671C,
// 09002200122301081531181631C and 09002200122301081531301481C (2023-01-08),
// and 09002200121901241216111022K (2019-01-24). Heights are scaled
// from the window rows. Display contents, colours and AC positions vary.
function dengshiStreet(s){
  const edge=id=>line(s,plans[id][0],plans[id][1],winding(plans[id]))
  const white=0xe7e1d1,frame=0x675a52,teal=0x385545
  function window(e,u,d,y,w,H,c=white){
    e.pane('plain',u,d,y,w+.17,H+.16,frame)
    e.pane('glass',u,d+.046,y+.08,w,H,0xb5c3c6)
    for(const f of [-1,1])e.pane('metal',u+f*w*.163,d+.076,y+.08,.047,H,c)
    e.box('stone',u,d+.07,y-.09,w+.29,.43,.14,c)
  }
  function cooler(e,u,d,y){
    e.box('metal',u,d+.12,y,.88,.59,.58,0xb4b0a5)
    e.pane('louver',u,d+.425,y+.07,.74,.44,0x8b8880)
    e.box('metal',u,d+.18,y-.087,.97,.64,.082,frame)
  }
  {
    const e=edge(849),{l,box,pane,p}=e
    box('stone',l/2,.084,.14,l,.24,19.84,0xd7d2c8)
    box('granite',l/2,.21,.14,l,.47,3.65,0x655d59)
    // Green tile visor, red corner entrance, projecting end stair.
    box('plain',l/2,.61,3.56,l,1.16,.46,teal)
    s.face('panTiles',[p(0,.14,4.44),p(l,.14,4.44),p(l,1.45,3.87),p(0,1.45,3.87)],teal,roof,l,1.34)
    box('metal',l/2,1.41,3.75,l,.16,.13,teal)
    for(let j=0;j<10;j++){
      const w=l/10,u=w*(j+.5)
      if(j===0||j===8){
        box('darkGlass',u,.59,.29,w-.51,.27,3.18,0x91a29e)
        for(const t of [-1,1])box('plain',u+t*(w-.42)/2,.79,.16,.28,.47,3.56,0x933b25)
      }else window(e,u,.47,1.03,1.87,1.72,teal)
      if(!j){
        box('darkGlass',u,.46,4.09,w-.44,.61,12.19,0x92adb6)
        for(let i=1;i<4;i++)box('metal',u,.84,4.1+3.06*i,w-.36,.21,.104,metal)
        box('metal',u,.82,4.12,.107,.14,12.26,white)
      }else for(let k=0;k<3;k++){
        const y=5.09+3.88*k
        window(e,u,.29,y,2.02,2.11)
        if((j+k)%3)cooler(e,u+(k%2?.69:-.71),.31,y-.84)
      }
      window(e,u,.29,16.84,2.14,1.39)
      for(let k=0;k<12;k++){
        const pt=(j,r)=>p(u+r*cos(PI*j/12),.437,18.32+r*.81*sin(PI*j/12))
        s.face('plain',[pt(k,1.08),pt(k+1,1.08),pt(k+1,1.26),pt(k,1.26)],frame)
        s.face('glass',[p(u,.387,18.32),pt(k,1.08),pt(k+1,1.08)],0xb0bec2)
      }
      box('metal',u,.471,18.32,.077,.087,.84,white)
    }
    box('stone',l/2,.47,16.21,l,.99,.34,0xb7a58c)
    box('stone',l/2,.22,19.54,l,.56,.35,white)
  }
  {
    const e=edge(843),{l,box}=e,ochre=0xd8b477
    box('stone',l/2,.08,.16,l,.22,18.53,ochre)
    for(let j=0;j<12;j++){
      const w=l/12,u=(j+.5)*w,bay=j%4===1||j%4===2
      if(bay)box('stone',u,.58,.27,w-.12,1.28,18.23,0xb19469)
      for(let k=0;k<6;k++){
        const y=.84+3.03*k,d=bay?1.26:.25
        window(e,u,d,y,bay?w-.56:1.27,1.82,0xb2a589)
        if(k&&(k+j)%4===2)cooler(e,u-.28,d,y-.8)
        if(bay&&k%3===1)for(let i=-4;i<=4;i++)
          e.pane('metal',u+.29*i,d+.111,y,.034,1.92,frame)
      }
      box('granite',u,1.68,.2,w-.03,.43,.78,0x92705a,wall)
      box('stone',j*w+.21,1.68,.29,.39,.49,1.94,ochre,wall)
      for(let i=0;i<11;i++)box('metal',u+(i-5)*.26,1.68,.87,.043,.058,1.13,iron,wall)
    }
    box('metal',l/2,1.68,1.96,l,.071,.072,iron,wall)
  }
  {
    const e=edge(1015),{l,box,pane}=e
    box('plain',l/2,.11,.21,l,.34,4.63,0x594538)
    for(let j=0;j<11;j++){
      const w=l/11,u=(j+.5)*w
      pane('darkGlass',u,.31,.37,w-.42,3.14,0x948b81)
      box('stone',u-w/2+.21,.54,.2,.42,1.21,4.9,0xa4856e)
      box('anodized',u,.94,3.48,w-.06,1.63,1.59,j%3?0x352f29:0x735f44)
      box('lit',u,1.77,3.56,w-.27,.047,.064,0xffdda3)
      box('metal',u,.37,.35,.063,.13,3.1,0x90755a)
    }
    for(let k=0;k<9;k++){
      const y=5.09+2.64*k
      box('stone',l/2,.28,y,l,.66,1.31,0xaf6155)
      pane('darkGlass',l/2,.19,y+1.31,l,1.34,0x829291)
      for(let j=0;j<31;j++){
        const u=l*(j+.5)/31
        pane('metal',u,.24,y+1.31,.053,1.34,frame)
        if(k&&((j+j*k+3*k)%11===4||j===29))cooler(e,u,.55,y+.09)
      }
    }
    for(const x of [.79,l-.79])box('stone',x,.36,5.08,1.56,.84,23.95,0xcdb68d)
  }
}

// Jinyu Hutong, 2023-01-09. The western staircase is nearly three floors
// taller than the neighbouring red residential wing. The recessed lattice,
// screened entry, white surrounds and AC racks follow 09002200122301091140189181C,
// 09002200122301091140292941C and 09002200122301091140237461C.
function jinyuNorth(s){
  const r=plans[1113],f=line(s,r[2],r[3],winding(r)),{box,pane,l}=f
  const terra=0xaa6356,white=0xe4dcd0,span=22.76
  box('stone',span/2,-8.08,18.51,span,16.26,9.65,terra)
  box('concrete',span/2,-8.08,28.16,span+.33,16.57,.21,0x8f847b,roof)
  box('stone',span/2,.12,.16,span,.46,28.25,terra)
  for(const [x,w,d] of [[1.28,1.91,.51],[7.04,8.73,1.07],[12.91,1.69,.49],[18.61,7.27,.53]]){
    pane('darkGlass',x,d,3.41,w,23.64,0x96aeb7)
    for(let j=1;j<Math.round(w/1.18);j++)box('metal',x-w/2+j*w/Math.round(w/1.18),d+.037,3.41,.072,.13,23.63,iron)
    for(let j=1;j<8;j++)box('metal',x,d+.066,3.41+2.98*j,w,.094,.083,iron)
  }
  for(let j=0;j<28;j++)box('anodized',2.81+j*.31,1.26,3.46,.096,.21,23.75,0xd8aa99)
  for(let j=0;j<35;j++)box('anodized',7,1.39,3.46+j*.691,8.74,.17,.067,0xe1b8a6)
  box('plain',18.48,.4,.29,7.88,.26,3.18,0x2e2b29)
  box('metal',18.48,1.42,3.28,8.02,2.61,.27,iron)
  box('darkGlass',7.31,.39,.14,8.91,.38,3.28,0x897f79)
  for(let j=0;j<6;j++)box('metal',3.1+j*1.67,.61,.14,.097,.13,3.22,metal)
  const width=(l-span)/11
  box('hutongBrick',span+(l-span)/2,.072,.17,l-span,.23,18.31,0xbc7b6a)
  for(let j=0;j<11;j++){
    const u=span+(j+.5)*width
    for(let k=0;k<5;k++){
      const y=.85+3.38*k,d=j%3===1?.38:.29
      box('stone',u,d-.07,y-.11,1.93,.31,2.47,white)
      pane('plain',u,d+.127,y,1.68,2.24,iron)
      pane('glass',u,d+.179,y+.09,1.52,2.01,0xb1c4c9)
      for(const a of [-.29,.29])pane('metal',u+a,d+.216,y+.09,.062,2.05,white)
      pane('metal',u,d+.231,y+1.46,1.64,.068,white)
      box('stone',u,d+.24,y-.21,2.03,.52,.17,cream)
      if(j%3!==2){
        box('louver',u+1.34,d+.22,y+.19,.73,.41,.59,0xbcb6ab)
        box('metal',u+1.34,d+.28,y+.12,.82,.45,.063,iron)
      }
    }
    box('stone',u-width/2+.17,.25,.32,.26,.41,16.82,white)
  }
  for(const y of [3.72,17.06])box('stone',span+(l-span)/2,.29,y,l-span,.52,.39,white)
  box('granite',span+(l-span)/2,1.31,.19,l-span,.46,.63,0x837f7b,wall)
  for(let i=0;i<126;i++)box('metal',span+.12+i*(l-span-.24)/125,1.34,.81,.041,.05,1.11,iron,wall)
  box('metal',span+(l-span)/2,1.34,1.88,l-span,.071,.065,iron,wall)
  box('paver',l/2,2.47,.12,l,4.97,.12,granite,ground)
}

function north(s){
  dengshiStreet(s)
  portico(s)
  diagonal(s)
  for(const [id,h,n,c,k] of [[843,18.84,6,0xd8b777,1],[844,4.16,1,brick,0],
      [845,16.91,5,0xbc9b82,1],[846,17.23,5,0xbb947b,1],[847,18.86,5,0xac9484,0],
      [849,20.08,5,0xb3a999,3],[851,20.24,5,0xacacaa,2],[1007,17.06,5,0xbe957c,1],
      [1014,18.21,5,0xb3a68d,1],[1015,29.04,10,0xb97768,0]])
    laneBlock(s,id,h,n,c,k)
  for(const [x,z,h,w,d,a] of [[245.37,-332.72,17.29,47.14,18.52,.029],
    [211.26,-338.73,17.62,30.78,18.66,PI/2],[279.75,-346.26,17.47,49.86,18.31,PI/2+.014]])
    slabRoof(s,x,z,h,w,d,3.35,a,red)
  courtyardHouse(s,108.09,-371.09,24.62,7.65,3.58,PI/2,grey[1])
  s.block('plain',96.56,-375.49,.14,13.77,28.63,.09,0x507a63,ground)
  for(const x of [90.55,102.56])s.block('stone',x,-375.49,.23,.071,26.18,.026,cream,ground)
  for(const z of [-388.58,-382.03,-368.95,-362.4])s.block('stone',96.61,z,.24,12.1,.074,.018,cream,ground)
  s.block('plain',96.64,-375.49,.24,13.78,.073,1.03,ash,wall)
  s.block('anodized',127.59,-336.93,20.65,18.39,10.27,1.13,0x8ea4b5,roof)
  s.block('concrete',125.22,-351.86,20.67,7.61,13.46,1.84,0x90a4ae,roof)
  for(const [x,z,h,n,a] of [[127.61,-344.28,20.71,2,0],[226.74,-400.78,18.92,4,0],
      [113.22,-401.14,20.16,3,0],[302.51,-395.26,29.12,3,0],[210.24,-365.43,18.92,2,PI/2]])
    equipment(s,x,z,h,n,a)
  for(const [x,z,w,d,c] of [[299.62,-360.56,11.76,15.31,0x827c71],
      [311.06,-364.12,6.14,10.66,slate],[298.94,-326.48,10.41,7.72,grey[3]]])
    courtyardHouse(s,x,z,Math.max(w,d),Math.min(w,d),3.69,w<d?PI/2:0,c)
  s.block('paver',252.21,-369.88,.157,14.76,37.13,.067,0xbab4a5,ground)
  for(let j=0;j<10;j++)s.block('plain',251.32,-385.57+j*3.41,.234,6.78,.081,.037,cream,ground)
}

function central(s){
  for(const [id,h,n,c,k] of [[931,14.72,4,0xa6917b,2],[932,16.58,5,0xb69f84,1],
      [934,18.41,5,0xafa591,0],[937,18.87,5,0xab9381,2],[998,16.58,5,0xbaa58c,1],
      [999,16.91,5,0xbbb098,1]])
    laneBlock(s,id,h,n,c,k)
  for(const [x,z,h,w,d,r,a] of [[127.93,-301.83,15.09,22.64,14.43,2.53,.036],
      [131.02,-284.23,15.09,34.05,18.02,3.71,PI/2-.011],
      [128.77,-260.88,15.09,34.42,20.81,3.91,PI/2+.013],
      [198.04,-251.75,16.96,60.52,14.79,3.17,-.008],
      [164.52,-258.03,16.96,17.64,14.81,2.67,PI/2-.014],
      [232.07,-259.01,16.96,17.59,14.77,2.67,PI/2-.014],
      [278.08,-249.16,16.96,54.43,13.98,2.87,.026],
      [279.08,-289.28,17.29,55.09,14.11,2.86,.024]])
    slabRoof(s,x,z,h,w,d,r,a,grey)
  for(const [x,z,w,d,a] of [[177.01,-275.58,19.52,3.72,.091],[185.99,-264.74,23.63,4.72,.024],
      [209.91,-264.33,19.95,4.74,.021],[241.89,-247.54,13.34,5.79,.023],[156.73,-246.12,12.15,3.39,.014]])
    courtyardHouse(s,x,z,w,d,3.41,a,slate)
  for(const [x,z,h,w,d] of [[171.5,-300.14,18.86,22.34,9.52],[165.23,-289.44,18.87,11.87,9.18],
      [222.23,-285.91,19.27,22.87,6.63],[228.14,-296.94,19.28,14.61,10.23]]){
    s.block('concrete',x,z,h,w,d,1.83,ash,roof)
    s.block('metal',x,z,h+1.83,w+.42,d+.41,.11,metal,roof)
  }
  equipment(s,175.07,-287.13,18.89,2,PI/2)
  equipment(s,206.31,-285.91,19.37,4)
  for(const [x,z,w,d] of [[274.51,-275.52,39.31,5.37],[276.67,-265.35,37.17,6.78],
      [142.91,-273.41,3.46,52.65],[193.18,-270.25,11.56,3.54]]){
    s.block('granite',x,z,.14,w,d,.27,granite,ground)
    s.block('plain',x,z,.41,w-.48,d-.54,.48,leaf,'green')
  }
  for(const [x,z,w,d] of [[275.43,-270.66,44.49,3.82],[247.66,-278.32,6.39,48.36],
      [188.48,-278.19,3.85,51.97],[217.42,-310.32,36.67,4.52]])
    s.block('paver',x,z,.15,w,d,.075,0xb1a797,ground)
}

function south(s){
  southLane(s)
  // Narrow ranges north of Xitangzi Hutong. The large box returned for
  // #914 traces a single low roof. The upper storeys of the Waldorf and
  // department store on either side are built in their own modules.
  for(const [x,z,w,d,h,a,c] of [[84.41,-165.21,34.54,6.1,4.17,.031,slate],
      [119.92,-164.22,34.87,7.92,4.28,.028,grey[0]],[164.49,-163.31,53.16,6.52,4.19,.028,slate],
      [77.74,-222.13,25.26,6.87,3.92,.024,slate],[79.26,-213.33,10.11,6.87,3.42,.087,grey[1]],
      [99.98,-179.49,10.44,7.77,3.67,PI/2,slate],[99.74,-206.31,10.21,6.04,3.87,PI/2+.069,grey[2]],
      [128.97,-202.73,10.46,7.08,3.69,PI/2+.078,grey[3]],
      [148.17,-199.71,10.11,3.98,3.48,.06,grey[1]],
      [130.77,-214.69,6.04,3.87,3.48,-.13,grey[0]],
      [204.08,-173.84,16.22,6.89,3.74,.021,slate],[166.95,-178.91,14.94,5.16,3.78,PI/2+.074,slate],
      [154.81,-178.34,16.77,4.64,3.48,.071,grey[1]],[305.37,-202.17,22.78,5.11,3.58,.023,slate],
      [183.72,-211.68,11.32,3.91,3.54,PI/2-.059,grey[2]]])
    courtyardHouse(s,x,z,w,d,h,a,c)
  // Only the hard surface or vegetation is legible at these sub-10 m
  // candidates. Do not infer houses under the trees from their boxes.
  for(const id of [915,917,918,921,926,927,928,938,941,942,943,997]){
    const p=plans[id],plant=[915,921,926,928,942,943,997].includes(id)
    s.extrude(plant?'plain':'paver',p,.191,plant ? .29 : .036,plant?leaf:0xa39b8e,plant?'green':ground)
  }
  laneBlock(s,939,17.81,5,0xb8a997,1)
  laneBlock(s,944,19.21,5,0xb2a899,2)
  laneBlock(s,948,20.69,6,0xb2a08b,0)
  laneBlock(s,1113,18.61,5,0xa76758,3)
  laneBlock(s,1114,22.93,6,0xafa391,1)
  laneBlock(s,1121,25.84,7,0xaf9f8d,3)
  jinyuNorth(s)
  slabRoof(s,253.73,-207.51,18.21,65.38,17.99,3.21,.033,grey)
  for(let j=0;j<4;j++)s.block('concrete',230.21+14.13*j,-204.38+j*.48,19.86,2.37,1.85,1.53,ash,roof,.033)
  for(const [x,z,h,w,d] of [[186.61,-191.39,19.61,10.84,6.48],[159.39,-143.87,21.11,29.84,6.77],
      [155.85,-106.41,18.65,33.43,5.18],[118.87,-132.05,18.67,7.78,20.11],
      [177.52,-124.87,23.32,6.23,12.31],[274.11,-109.83,26.23,18.47,15.83]]){
    s.block('concrete',x,z,h,w,d,1.91,ash,roof)
    s.block('stone',x,z,h+1.91,w+.29,d+.28,.19,granite,roof)
  }
  for(const [x,z,h,n,a] of [[118.48,-131.17,20.84,4,PI/2],[158.63,-143.98,23.32,6,.02],
    [295.24,-119.21,26.24,4,.04],[272.71,-107.71,28.34,3,.04]])equipment(s,x,z,h,n,a)
  for(const [x,z,w,d] of [[187.57,-210.08,.42,21.21],[173.84,-222.11,29.29,.48],
      [108.05,-194.18,.43,39.85],[92.81,-188.22,17.44,.48],[136.21,-192.65,.47,30.02],
      [152.71,-184.48,28.61,.38],[157.31,-193.14,.47,20.67],[120.81,-222.27,28.13,.39]]){
    s.block('stone',x,z,.21,w,d,2.04,ash,wall)
    s.block('ceramic',x,z,2.25,w+.32,d+.31,.19,slate,roof)
  }
  s.block('plain',148.63,-130.02,.15,34.31,11.18,.073,leaf,'green')
  s.block('paver',154.48,-123.85,.16,27.49,1.97,.081,granite,ground)
}

export function buildWfEastLanes(ctx){
  const s=apmShop(ctx)
  pavilion(s)
  north(s)
  central(s)
  south(s)
  const trees=[]
  for(const [x,z] of [[133.22,-387.01],[133.63,-375.23],[143.15,-383.44],[147.48,-335.92],
    [146.17,-329.97],[218.87,-367.17],[235.19,-361.64],[241.41,-354.13],[218.27,-381.68],
    [157.66,-317.57],[179.84,-316.94],[207.14,-312.87],[236.13,-315.37],
    [262.78,-273.74],[278.24,-275.79],[286.84,-265.47],[175.3,-269.32],[145.67,-300.39],
    [71.07,-197.98],[83.61,-189.86],[91.81,-204.67],[120.47,-181.31],[115.21,-213.21],
    [153.17,-213.93],[162.39,-214.81],[165.51,-195.74],[204.81,-199.78],[215.33,-184.77],
    [144.23,-130.7],[151.84,-130.47],[161.77,-129.13],[267.36,-193.34],[288.84,-184.21]]){
    const r=3.18+.51*sin(x*.13+z*.74)
    trees.push([...s.world(x,z,.23),5.39+1.16*r,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
