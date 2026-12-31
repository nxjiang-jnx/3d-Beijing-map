// faces[110..119]，OSM 轮廓 © OpenStreetMap contributors。沿原环编号边，
// u 沿边0，v 从边0到边2。十栋暴露掩码均为15；邻距只参照同批轮廓。
// 注释数字为双季亮度差；除轮廓、登记高度与采样外，构造、材质、开口均为推断。
const wood=0x544137, glass=0x384749, shade=0x544f48
function tools(shop,row){
  const raw=row[8]
  function point([u,v,z]){
    const at=i=>((1-v)*((1-u)*raw[i]+u*raw[i+2])+v*((1-u)*raw[i+6]+u*raw[i+4]))/10
    return [at(0),-at(1),z]
  }
  function plane(c,vs,k='building'){
    const p=vs.map(point)
    if(p.length===3)shop.face('plain',p,c,k)
    else shop.quad('plain',p,c,k)
  }
  // 洞口按沿边起止、窗台、过梁、填色、进深比例排列。切墙并回折四面洞壁。
  function wall(i,top,c,holes=[],base=0){
    const p=(s,z,d=0)=>[[s,d,z],[1-d,s,z],[1-s,1-d,z],[d,1-s,z]][i]
    function panel(a,b,l,h,color=c,d=0){
      if(a<b&&l<h)plane(color,[p(a,l,d),p(b,l,d),p(b,h,d),p(a,h,d)])
    }
    let start=0
    for(const [a,b,l,h,color=glass,d=.018] of holes){
      panel(start,a,base,top);panel(a,b,base,l);panel(a,b,h,top)
      const rim=[[a,l],[b,l],[b,h],[a,h]]
      rim.forEach(([s,z],j)=>{
        const [t,y]=rim[(j+1)%4]
        plane(j===0?0xa39988:shade,[p(s,z),p(t,y),p(t,y,d),p(s,z,d)])
      })
      panel(a,b,l,h,color,d)
      start=b
    }
    panel(start,1,base,top)
  }
  // 一段横坡及两端封山；允许竖直折阶。
  function slope(base,a,z,b,h,c,end=0x897f72){
    plane(c,[[0,a,z],[1,a,z],[1,b,h],[0,b,h]],'roof')
    if(a===b||z===base&&h===base)return
    for(const u of [0,1]){
      const side=[[u,a,base],[u,b,base]]
      if(h>base)side.push([u,b,h])
      if(z>base)side.push([u,a,z])
      plane(end,u?side:side.reverse())
    }
  }
  function block(a,b,l,r,z,h,c,cap){
    const corners=[[a,l],[b,l],[b,r],[a,r]]
    corners.forEach((p,i)=>{
      const q=corners[(i+1)%4]
      plane(c,[[...p,z],[...q,z],[...q,h],[...p,h]])
    })
    plane(cap,corners.map(p=>[...p,h]),'roof')
  }
  return {wall,slope,block,plane,h:row[2]}
}

// 83 -5/+8 反号，暗平顶，三面压边留排水口；86侧少开，入口转边3。
function rim({wall,slope,block,h}){
  wall(0,2.94,0x76756e,[[.55,.76,1.74,2.24]])
  wall(1,2.94,0x88847b)
  wall(2,2.94,0x918b80,[[.18,.39,.88,2.17],[.45,.66,.88,2.17]])
  wall(3,2.94,0x968f82,[[.14,.39,.06,2.29,wood,.055],[.57,.87,.78,2.21]])
  slope(2.94,0,2.94,1,2.94,0x586261)
  block(0,1,0,.035,2.94,h,shade,0x85847b)
  block(0,.024,.035,1,2.94,h,shade,0x89877d)
  block(.976,1,.035,.86,2.94,h,shade,0x838075)
}
// 82 -13/+12 不支持偏坡，等坡窄脊；边0距96仅1.5m，整墙，反面三开间。
function saddle({wall,slope,h}){
  wall(0,2.32,0x858079);wall(1,2.32,0x948f85)
  wall(2,2.32,0x9c9486,[[.08,.28,.74,2.04],[.432,.568,.06,2.16,wood,.048],[.72,.92,.74,2.04]])
  wall(3,2.32,0x89847c,[[.39,.61,1.51,2.03]])
  slope(2.32,0,2.32,.49,3.01,0x707677)
  slope(2.32,.49,3.01,.5,h,0x99988f)
  slope(2.32,.5,h,.51,3.01,shade)
  slope(2.32,.51,3.01,1,2.32,0x6b7171)
}
// 96 +20/+16 平顶向边0缓落，靠82亮边收高，无对视窗。
function fall({wall,slope,h}){
  wall(0,2.86,0x938d81,[[.1,.32,.09,2.26,wood,.062],[.46,.84,.92,2.29]])
  wall(1,2.86,0x858278,[[.13,.35,1.26,2.14]])
  wall(2,h,0x918d85);wall(3,2.86,0x938f85,[[.58,.84,1,2.12]])
  slope(2.86,0,2.86,.74,3.02,0x717674)
  slope(2.86,.74,3.02,1,h,0x878b86)
}
// 84 -99/-10 一季强暗带，推断亮面较宽，短坡折脚；避83，在朝80的宽隙侧设偏门。
function broken({wall,slope,h}){
  wall(0,2.24,0x87847e,[[.19,.33,1.53,2],[.63,.77,1.53,2]])
  wall(1,2.24,0x898378)
  wall(2,2.24,0xada292,[[.09,.26,.82,1.99],[.32,.49,.82,1.99],[.58,.73,.04,2.1,wood,.07],[.79,.91,.82,1.99]])
  wall(3,2.24,0x999285,[[.31,.63,.96,2.02]])
  slope(2.24,0,2.24,.59,h,0x9aa5ab)
  slope(2.24,.59,h,.84,2.47,0x565f67)
  slope(2.24,.84,2.47,1,2.24,0x656d73)
}
// 81 -38/-13 长条绿混采，暗坡连续，亮坡中段留一排采光瓦；边1靠82封山。
function longLight({wall,slope,plane,h}){
  wall(0,2.29,0x948f81,[[.05,.15,.81,2.06],[.19,.27,.05,2.16,wood,.05],[.33,.45,.81,2.06],[.51,.63,.81,2.06],[.69,.79,.81,2.06],[.85,.95,.81,2.06]])
  wall(1,2.29,0x807d72)
  wall(2,2.29,0x888578,[[.27,.38,1.43,2],[.67,.78,1.43,2]])
  wall(3,2.29,0x9c9584,[[.32,.68,.06,2.13,wood,.017]])
  slope(2.29,0,2.29,.16,2.45,0x666f67)
  for(const [a,b,c] of [[0,.36,0x707972],[.36,.57,0x889894],[.57,1,0x707972]])
    plane(c,[[a,.16,2.45],[b,.16,2.45],[b,.34,2.71],[a,.34,2.71]],'roof')
  for(const u of [0,1])plane(0x897f72,[[u,.16,2.29],[u,.34,2.29],[u,.34,2.71],[u,.16,2.45]])
  slope(2.29,.34,2.71,.55,h,0x737970)
  slope(2.29,.55,h,1,2.29,0x535d58)
}
// 80 -8/+5 近方浅色大平顶，推断双列低天窗；78、542夹侧留实墙及气窗。
function lights({wall,slope,block,h}){
  wall(0,2.81,0x968f84);wall(3,2.81,0xaba398,[[.22,.37,1.91,2.49],[.64,.79,1.91,2.49]])
  wall(1,2.81,0xb3aa9c,[[.54,.72,.08,2.36,wood,.025],[.77,.92,1,2.32]])
  wall(2,2.81,0xbcb1a2,[[.06,.22,.82,2.31],[.27,.43,.82,2.31],[.49,.7,.04,2.5,wood,.046],[.76,.94,.82,2.31]])
  slope(2.81,0,2.81,1,2.81,0xa6a19a)
  for(const a of [.23,.61])block(a,a+.13,.22,.74,2.81,h,0x777169,0x859493)
}
// 108 +35/+9 估高4.6，亮端退台，109侧高窗，侧向深门。
function terrace({wall,slope,block,h}){
  wall(0,3.84,0x817e73,[[.28,.71,2.39,3.32]])
  wall(1,3.84,0x938c80,[[.46,.77,.1,2.68,wood,.08]])
  wall(2,3.84,0x9f998b,[[.13,.4,.88,2.76],[.56,.83,.88,2.76]])
  wall(3,3.84,0x928b7e,[[.2,.36,1.49,2.88]])
  slope(3.84,0,3.84,1,3.84,0x646961)
  block(.06,.94,.41,1,3.84,4.44,0x525b56,0x898880)
  block(.04,.96,.38,1,4.44,h,shade,0x898d85)
}
// 109 +4/+61 窄斜屋，季节性亮边推断为抬檐；108侧下实，110侧错开门窗。
function lifted({wall,slope,h}){
  wall(0,3.64,0x8a8178,[[.12,.34,2.48,3.12]])
  wall(1,3.64,0x92867a)
  wall(2,3.98,0xb3a595,[[.12,.31,.08,2.56,wood,.06],[.53,.69,1.08,2.61],[.74,.9,1.08,2.61]])
  wall(3,3.64,0xa89c90,[[.33,.67,1.84,3.14]])
  slope(3.64,0,3.64,.44,h,0x867a73)
  slope(3.64,.44,h,.9,4.04,0xb1a79d)
  slope(3.64,.9,4.04,1,3.98,0xc0b4a5)
}
// 110 -6/0 暗且均匀，低坡宽脊；109侧无窗，入口在远端山面。
function broad({wall,slope,h}){
  wall(0,4.04,0x878477,[[.18,.35,1.42,2.82],[.57,.74,1.42,2.82]])
  wall(1,4.04,0x79776d)
  wall(2,4.04,0x928e80,[[.18,.44,.92,2.73],[.57,.83,.92,2.73]])
  wall(3,4.04,0x9d9486,[[.16,.54,.07,2.69,wood,.053],[.63,.82,1.03,2.55]])
  slope(4.04,0,4.04,.42,h,0x60645c)
  slope(4.04,.42,h,.58,h,0x75756a)
  slope(4.04,.58,h,1,4.04,0x595e56)
}
// 111 +21/+22 稳定亮坡，推断偏脊带竖向脊砖；106侧高气窗，门朝边0避开110角。
function crest({wall,slope,h}){
  wall(0,3.42,0xa59989,[[.17,.32,1,2.53],[.39,.54,1,2.53],[.67,.88,.08,2.75,wood,.077]])
  wall(1,3.42,0x918a80,[[.19,.43,1.54,2.6]])
  wall(2,3.42,0x91887c,[[.28,.43,2.21,2.86],[.56,.71,2.21,2.86]])
  wall(3,3.42,0x8b8379)
  slope(3.42,0,3.42,.395,4.43,0x77746f)
  slope(3.42,.395,4.43,.395,h,shade)
  slope(3.42,.395,h,.43,h,0xb3aa99)
  slope(3.42,.43,h,.43,4.43,0x776f63)
  slope(3.42,.43,4.43,1,3.42,0x908d88)
}
const designs=new Map([[83,rim],[82,saddle],[96,fall],[84,broken],[81,longLight],
  [80,lights],[108,terrace],[109,lifted],[110,broad],[111,crest]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
