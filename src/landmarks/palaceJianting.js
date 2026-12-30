import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'
import {signs} from './palaceSurface.js'

// 箭亭, mapped as 武备馆. © OpenStreetMap contributors, way 40544223.
// https://www.dpm.org.cn/explore/building/236578.html (苏怡)
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d4c87b554a.jpg
// https://zh.wikipedia.org/wiki/箭亭_(北京故宫), citing Palace Museum B3024.
// https://commons.wikimedia.org/wiki/File:Forbiddencity_notopen09.jpg
// On the 2005 southwest view the porch columns meet two deep beams directly.
// Five interior bays, gable walls in close-jointed brick, front and rear
// screens in five and three bays. Fit the perimeter to twenty red posts.
// Summer and winter Beijing-3 2025 tile 1_0_-1 shows a clear apron on
// both sides. Eave elevations, spacing, carving and stair runs are estimates.
const B='building',W='wall',stone=0xdcd6ca,wood=0x682a21
const blue=0x466165,jade=0x3d5c52,gilt=0xe2b66f
const z=1.294,h=6.91,tie=5.35
const xPosts=[-13.64,-11.09,-6.78,-2.42,2.42,6.78,11.09,13.64]
const nPosts=[-6.52,-3.94,3.94,6.52]

function column({drum},x,n){
  drum('base',x,n,z,.456,.434,.128,stone,B,12)
  drum('plain',x,n,z+.128,.43,.359,.094,0xbcb7ac,B,12)
  drum('base',x,n,z+.222,.366,.302,.115,stone,B,12)
  drum('column',x,n,z+.337,.296,.262,tie-z-.337,0xcf897c,B,14)
  drum('plain',x,n,tie-.039,.27,.288,.079,0x765746,B,12)
}

function brace({face,quad},x,k,v,s){
  // Short curved braces below the tie. They follow the photographed
  // silhouette and taper to the soffit between adjacent columns.
  const p=(t,r)=>[x+k*(.216+.84*t),v+s*(.03+.119*r),tie-.389*(1-t)**1.68]
  const top=([a,b])=>[a,b,tie+.047]
  for(let j=0;j<7;j++){
    const l=j/7,r=(j+1)/7
    for(const side of signs){
      const a=p(l,side),b=p(r,side)
      face('plain',[a,b,top(b),top(a)],j%2?jade:blue,B)
    }
    quad('plain',[p(l,1),p(r,1),p(r,-1),p(l,-1)],0x334441,B)
  }
}

function ties(f,nodes,v,s){
  const {block}=f,w=nodes.at(-1)-nodes[0]
  for(const [mat,y,depth,high,col,pitch] of [
    ['tieLower',tie,.649,.45,0xb9b5a7,4.73],
    ['plain',tie+.45,.702,.055,0x5d4435,0],
    ['tie',tie+.505,.718,.521,0xb9b9a8,4.62],
    ['plain',tie+1.026,.762,.061,0x4c473d,0],
    ['tieLower',tie+1.087,.812,.316,0xbfbbaa,3.86],
    ['plain',tie+1.403,.884,h-tie-1.403,wood,0]
  ])block(mat,0,v,y,w+.69,depth,high,col,B,pitch)
  for(const [i,x] of nodes.entries()){
    block('tieLower',x,v+s*.029,tie,.469,.751,1.073,0xd6d3bb,B)
    block('plain',x,v+s*.36,tie+.535,.526,.103,.057,0x78867e,B)
    if(i>0)brace(f,x,-1,v,s)
    if(i<nodes.length-1)brace(f,x,1,v,s)
  }
}

function leafBay({block,band},a,b,k,leaves){
  const n=k*3.956,rise=tie-z,pitch=(b-a)/leaves
  const pane=(m,l,r,low,high,v,col)=>band(m,[l,n+k*v,low],[r,n+k*v,low],high-low,col,B)
  block('plain',(a+b)/2,n,z,b-a+.024,.198,rise,0x45211a,B)
  block('plain',(a+b)/2,n+k*.072,z,b-a+.07,.361,.16,wood,B)
  for(let i=0;i<leaves;i++){
    const l=a+i*pitch,r=l+pitch
    pane('door',l,r,z+.157,z+1.412,.114,0xb58a72)
    pane('lattice',l+.066,r-.066,z+1.47,tie-.732,.169,0xbc9d7e)
    pane('lattice',l+.052,r-.052,tie-.612,tie-.092,.157,0xb59b80)
    for(const u of [l,r])pane('plain',u-.026,u+.026,z+.143,tie,.192,wood)
    for(const y of [z+.291,z+1.382,tie-.714])pane('plain',l,r,y,y+.086,.204,wood)
    pane('plain',l+.028,r-.028,z+1.456,z+1.473,.208,gilt)
  }
  for(const s of signs)block('plain',(a+b)/2+s*.127,n+k*.228,z+1.335,.072,.088,.212,gilt,B)
}

function facade(f){
  const {block}=f
  for(const k of signs){
    for(const x of xPosts)column(f,x,k*6.52)
    for(const n of nPosts.slice(1,-1))column(f,k*13.64,n)
    ties(f,xPosts,k*6.52,k)
    const g=frame(f,k*13.64,0,Math.PI/2)
    ties(g,nPosts,0,-k)
    block('base',k*10.88,0,z,.54,8.12,tie-z,0x8e8b83,W,2.49)
    block('base',k*10.88,0,z,.65,8.17,.42,0xaaa598,W,2.08)
    block('tie',k*10.88,0,tie,.66,8.15,1.34,0xc6b69d,B,3.91)
    block('tie',0,k*3.94,tie,22.1,.59,1.34,0xc6b69d,B,4.19)
    for(let i=1;i<=5;i++){
      const a=xPosts[i],b=xPosts[i+1]
      if(k>0&&(i===1||i===5)){
        block('base',(a+b)/2,k*3.94,z,b-a,.44,tie-z,0x938c82,W,2.41)
        block('base',(a+b)/2,k*3.94,z,b-a,.59,.49,0xaaa598,W,2.38)
      }else leafBay(f,a+.133,b-.133,k,i===3?6:4)
      block('plain',a,k*3.94,z,.29,.31,tie-z,wood,B)
    }
    block('plain',xPosts[6],k*3.94,z,.293,.313,tie-z,wood,B)
  }
  f.quad('plain',[[-13.66,-6.52,6.62],[13.66,-6.52,6.62],[13.66,6.52,6.62],[-13.66,6.52,6.62]],0x52352a,B)
}

function apron({block,quad}){
  block('court',0,-.64,.103,30.32,43.1,0,0xd0c6b9,'ground',.697)
  block('path',0,-14.84,.116,1.28,14.44,0,0xe6dcd0,'road',1.19)
  block('base',0,0,.108,29.38,14.96,.225,0xb5aea3,B,2.2)
  block('base',0,0,.333,29.15,14.73,.701,0x9d9992,W,2.53)
  block('panel',0,0,1.034,29.43,14.98,.131,stone,B,1.9)
  block('path',0,0,1.165,29.65,15.19,z-1.165,stone,B,1.38)
  for(const s of signs){
    const steps=s<0?8:7,start=7.59
    const div=s<0?xPosts.slice(1,-1):xPosts.slice(2,-2)
    for(const x of div){
      const p=(k,t)=>[x+k*.25,s*(start+.358*steps*(1-t)),.202+t*(z-.134)]
      quad('slab',[p(-1,0),p(1,0),p(1,1),p(-1,1)],stone,B,1,2.54)
      for(const k of signs)quad('base',[[x+k*.25,s*(start+.358*steps),.108],
        [x+k*.25,s*start,.108],p(k,1),p(k,0)],0xb6aea2,B)
    }
    for(let j=1;j<div.length;j++){
      const a=div[j-1],b=div[j]
      for(let i=0;i<steps;i++){
        const v=s*(start+.358*(steps-i-.5))
        block('base',(a+b)/2,v,.108,b-a-.494,.358,(z-.108)*(i+1)/steps,stone,B,1.68)
      }
    }
  }
}

// Five bronze oxen on the paving south of the treads. The museum's frontal
// view constrains the row and scale. Pose and sculpted detail are inferred.
// Each ring is perpendicular to its local centreline, including bent legs.
function ox(shop,x,n,a,bow,stride){
  const f=frame(shop,x,n,a),bronze=0x94743a,patina=0x66522a
  function cast(points,colour=bronze,steps=8){
    const rows=points.map(([u,v,z,width,depth=width],j)=>{
      const left=points[j-1]??points[j],right=points[j+1]??points[j]
      const angle=Math.atan2(right[2]-left[2],right[0]-left[0])
      return Array.from({length:steps+1},(_,i)=>{
        const q=2*Math.PI*i/steps,t=depth*Math.sin(q)
        return [[u-t*Math.sin(angle),v+width*Math.cos(q),z+t*Math.cos(angle)],i/steps,j]
      })
    })
    f.grid('plain',rows,colour,B)
  }
  cast([[-1.04,0,1.16,0],[-.98,0,1.16,.21,.299],[-.78,0,1.14,.342,.397],
    [-.42,0,1.118,.39,.413],[.02,0,1.113,.416,.457],[.41,0,1.151,.366,.442],
    [.672,0,1.183,.347,.435],[.81,0,1.215,.28,.367],[.94,0,1.25,.157,.19],
    [.99,0,1.26,0]],bronze,12)
  const z=1.42-bow
  cast([[.66,0,1.23,.19],[.901,0,1.304-bow*.55,.267,.357],
    [1.088,0,z,.24,.28],[1.223,0,z-.04,.213,.244],[1.371,0,z-.162,.147,.17],
    [1.47,0,z-.249,.155,.129],[1.543,0,z-.277,0]],bronze,10)
  for(const k of signs){
    for(const s of signs){
      const u=s>0?.578:-.737,v=k*.196,p=stride*k*s
      cast([[u,v,1.25,.13],[u,v,.918,.174,.19],[u+s*.057,v,.683,.094],
        [u+s*.116+p*.23,v,.517,.086],[u+p*.76,v,.298,.059],
        [u+p,v,.192,.073],[u+p+.034,v,.108,.095,.118],[u+p+.043,v,.11,0]],bronze,7)
    }
    cast([[1.036,k*.116,z+.093,.064],[1.014,k*.277,z+.201,.049],
      [.968,k*.369,z+.326,.028],[1.009,k*.392,z+.438,0]],patina,6)
    cast([[1.106,k*.13,z+.08,.087],[1.047,k*.289,z+.046,.063],[.975,k*.368,z+.028,0]],bronze,6)
    f.drum('plain',1.235,k*.195,z-.019,.034,.037,.053,patina,B,6)
  }
  cast([[-.831,.086,1.457,.044],[-1.05,.147,1.277,.04],[-1.158,.152,.743,.031],
    [-1.194,.101,.641,.067],[-1.228,.09,.515,0]],patina,6)
}

function forecourt(f){
  for(const [x,n,a,b,s] of [[-6.95,-14.96,.19,.47,.167],[-3.36,-14.84,-1.21,.023,.097],
    [.07,-14.28,-1.66,.162,.152],[3.46,-14.94,2.65,.035,.113],[7.28,-14.83,-2.66,.193,.198]])
    ox(f,x,n,a,b,s)
  balustrade(f,[-.81,-7.53,z],[.81,-7.53,z])
  for(const k of signs){
    const x=4.92*k,n=-20.78
    f.block('base',x,n,.085,.66,.66,.295,stone,B)
    f.drum('panel',x,n,.38,.33,.13,.48,stone,B,8)
    f.drum('plain',x,n,.86,.126,.365,.29,stone,B,8)
    f.block('plain',x,n,1.15,.59,.59,.88,0xc4d2cf,B)
    for(const i of signs)for(const j of signs)
      f.block('plain',x+.291*i,n+.291*j,1.149,.062,.062,.91,0x453c32,B)
    for(const [h,r,t,d] of [[2.03,.608,.37,.146],[2.176,.37,.302,.108],
      [2.284,.441,.146,.23],[2.514,.146,.061,.169],[2.683,.071,.043,.124]])
      f.drum('plain',x,n,h,r,t,d,0x4a3a2d,B,4)
  }
}

export function buildJianting(shop,ways){
  if(!ways.has(40544223))return []
  const f=frame(shop,156.47,468.85,-.0008)
  apron(f)
  facade(f)
  forecourt(f)
  palaceRoof(f,0,0,30.84,16.29,h,4.17,23.82,0,1,false,true)
  return [40544223]
}
