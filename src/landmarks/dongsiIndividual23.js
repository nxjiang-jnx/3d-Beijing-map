// 东四 faces[230:240]，原轮廓 © OpenStreetMap contributors (ODbL)。
// G/F 仅为候选，登记高度也是估值。以下檐高、断面、附属体量、材质及开口皆推断；
// 季差按短轴起端→末端读，异号时不据此定坡向。u 沿原边0，v 指向边2。
const mix=([x,y],[a,b],s)=>[x+s*(a-x),y+s*(b-y)]
function parts(shop,[,,h,,,,,mask,r]){
  const p=[0,2,4,6].map(i=>[r[i]/10,-r[i+1]/10])
  const point=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const rect=(a,b,c,d)=>[point(a,b),point(c,b),point(c,d),point(a,d)]
  const plane=(q,c,k='roof')=>shop[q.length===3?'face':'quad']('plain',q,c,k)
  const wall=(a,b,z,t,c)=>plane([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  const band=(z,t,c)=>shop.wall('plain',p,z,t-z,c,'building')
  const deck=(z,c)=>shop.horizontal('plain',p,z,c,'roof')
  function block(q,z,t,c,top=c){
    shop.wall('plain',q,z,t-z,c,'roof')
    shop.horizontal('plain',q,t,top,'roof')
  }
  // 原环逆时针；逐段切墙，内退形成门窗洞口。共墙不切。
  function side(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)
    const at=(s,d=0)=>[a[0]+x*s-y*d/l,a[1]+y*s+x*d/l]
    let end=0
    if(mask&(1<<i))for(const [s,e,lo,hi,fill=0x465456,d=.13] of holes){
      const A=at(s),B=at(e),C=at(e,d),D=at(s,d)
      if(s>end)wall(at(end),A,z,t,c)
      if(lo>z)wall(A,B,z,lo,c)
      if(hi<t)wall(A,B,hi,t,c)
      wall(A,D,lo,hi,0x776e62);wall(D,C,lo,hi,fill);wall(C,B,lo,hi,0x70695f)
      plane([A,B,C,D].map(q=>[...q,lo]),0xa59b8c,'building')
      plane([D,C,B,A].map(q=>[...q,hi]),0x82796b,'building')
      end=e
    }
    if(end<1)wall(at(end),b,z,t,c)
  }
  // 一条横向坡段，含两山收边；可连接折坡或平脊。
  function strip(base,v,z,w,t,c,g=0x948b80){
    const a=point(0,v),b=point(1,v),d=point(0,w),e=point(1,w)
    plane([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [m,n,reverse] of [[b,e,false],[a,d,true]]){
      const q=[[...m,base],[...n,base]]
      if(t>base)q.push([...n,t])
      if(z>base)q.push([...m,z])
      if(q.length>2)plane(reverse?q.reverse():q,g,'building')
    }
  }
  return {h,side,band,deck,block,rect,strip}
}

// 790 G -16/+46，细长灰瓦排房，等跨低双坡、脊平台；1端贴邻，院面偏门。
function range({h,side,band,strip}){
  band(0,.21,0x716c64)
  side(0,.21,3.61,0xb3a798,[[.05,.18,.89,2.58],[.22,.34,.89,2.58],[.39,.48,.21,2.74,0x544439,.32],[.57,.72,.89,2.58],[.77,.94,.89,2.58]])
  side(1,.21,3.61,0x958e84)
  side(2,.21,3.61,0xaaa399,[[.13,.26,2.14,2.81],[.66,.74,2.14,2.81]])
  side(3,.21,3.61,0x9f968a,[[.39,.62,1.45,2.36]])
  band(3.61,3.76,0x625c53)
  strip(3.76,0,3.76,.48,h,0x898680)
  strip(3.76,.48,h,.52,h,0xaba398)
  strip(3.76,.52,h,1,3.76,0x93908b)
}

// 786 G -3/-12，暗灰宽进深，脊略偏向0，1山封实，另一山设高缝窗。
function court({h,side,strip}){
  side(0,0,3.14,0xa69a8b,[[.09,.32,.78,2.43],[.41,.59,.04,2.52,0x503d31,.38],[.68,.91,.78,2.43]])
  side(1,0,3.14,0x91877a)
  side(2,0,3.14,0x9d9387,[[.19,.29,1.61,2.34],[.34,.44,1.61,2.34]])
  side(3,0,3.14,0xaea293,[[.61,.67,1.47,2.76],[.72,.78,1.47,2.76]])
  strip(3.14,0,3.14,.46,h,0x81817c)
  strip(3.14,.46,h,1,3.14,0x767773)
}

// 791 G +43/+15，斜置小院房，暗侧缓檐接陡坡，亮侧整坡；山面入户。
function skew({h,band,side,strip}){
  band(0,.32,0x706a61)
  side(0,.32,3.27,0x9d9285,[[.2,.43,1.04,2.36],[.47,.7,1.04,2.36]])
  side(1,.32,3.27,0xa99c8c,[[.14,.38,.32,2.69,0x60493b,.26],[.59,.81,1.31,2.39]])
  side(2,.32,3.27,0xb9ab99,[[.32,.76,.87,2.55,0x526266,.22]])
  side(3,.32,3.27,0x948b81)
  strip(3.27,0,3.27,.13,3.42,0x605e5b)
  strip(3.27,.13,3.42,.55,h,0x73716c)
  strip(3.27,.55,h,1,3.27,0x8e8982)
}

// 792 F +26/+64，近方平顶；亮端退台配高侧采光带，不将强明差直接解作山脊。
function square({h,side,deck,block,rect}){
  side(0,0,3.68,0xab9e91,[[.08,.26,.07,2.61,0x53463b,.25],[.42,.87,1.02,2.5]])
  side(1,0,3.68,0x988e83,[[.57,.78,1.76,2.59]])
  side(2,0,3.68,0xb7ac9e,[[.12,.32,.85,2.67],[.4,.6,.85,2.67],[.68,.88,.85,2.67]])
  side(3,0,3.68,0xa1958a,[[.23,.37,2.15,2.78]])
  deck(3.68,0x79736f)
  const step=rect(.06,.45,.94,.96)
  block(step,3.68,3.94,0x93887d)
  block(step,3.94,4.39,0x546162)
  block(step,4.39,h,0xaaa094,0xaca39a)
}

// 795 F +5/-33，暖褐窄条，推断后部连续高压边和一端低返边，沿长边设双库门。
function stores({h,side,band,deck,rect,block}){
  side(0,0,4.02,0xb19a86,[[.07,.31,.03,3.11,0x66564b,.21],[.39,.63,.03,3.11,0x62544b,.21],[.77,.91,1.48,2.56]])
  side(1,0,4.02,0x988779)
  side(2,0,4.02,0xa28e80,[[.28,.44,2.79,3.43],[.69,.85,2.79,3.43]])
  side(3,0,4.02,0xab9582,[[.31,.71,.06,2.42,0x55463b]])
  band(4.02,4.18,0x77685b);deck(4.18,0x927f72)
  block(rect(0,.93,1,1),4.18,h,0x887568,0xa59284)
  block(rect(0,0,.018,.93),4.18,4.44,0x998475)
}

// 794 G +5/+14，浅灰正房，高台基、对称三间，中脊两侧略收平。
function hall({h,side,band,strip}){
  band(0,.37,0x77746d)
  side(0,.37,3.18,0xbdb4a6,[[.07,.29,.91,2.69],[.39,.61,.37,2.84,0x533f32,.41],[.71,.93,.91,2.69]])
  side(1,.37,3.18,0xada699,[[.43,.57,1.92,2.56]])
  side(2,.37,3.18,0xb2a99d,[[.17,.26,1.67,2.5],[.74,.83,1.67,2.5]])
  side(3,.37,3.18,0xaba395,[[.43,.57,1.92,2.56]])
  band(3.18,3.32,0x6b6155)
  strip(3.32,0,3.32,.42,4.47,0x888985)
  strip(3.32,.42,4.47,.5,h,0x969691)
  strip(3.32,.5,h,.58,4.47,0xa09f99)
  strip(3.32,.58,4.47,1,3.32,0x93948f)
}

// 793 G +43/+23，宽跨且绿量21，暗色可能混有树影；亮侧长坡接低披檐，双入口分面。
function deep({h,side,band,strip}){
  band(0,.16,0x746e64)
  side(0,.16,3.02,0x9e988c,[[.06,.16,1.13,2.41],[.23,.33,1.13,2.41],[.57,.68,.16,2.53,0x52493c,.22],[.79,.93,1.13,2.41]])
  side(1,.16,3.02,0xa7a092,[[.13,.29,1.33,2.42],[.66,.82,1.33,2.42]])
  side(2,.16,3.02,0xbab1a3,[[.05,.23,.81,2.54],[.29,.44,.16,2.76,0x574538,.48],[.5,.68,.81,2.54],[.75,.94,.81,2.54]])
  side(3,.16,3.02,0xa49e94,[[.37,.45,1.95,2.54],[.5,.58,1.95,2.54]])
  strip(3.02,0,3.02,.44,h,0x70756f)
  strip(3.02,.44,h,.79,3.39,0x93968d)
  strip(3.02,.79,3.39,1,3.02,0x878b81)
}

// 329 F +25/-7，极窄长平顶，分段服务窗；一端退后小顶箱，另一端短挡墙。
function lane({h,side,deck,rect,block}){
  side(0,0,3.87,0xaba28f,[[.04,.12,.05,2.48,0x53483c,.17],[.19,.35,1.14,2.32],[.39,.55,1.14,2.32],[.64,.8,1.14,2.32],[.86,.95,.05,2.48,0x51473c,.17]])
  side(1,0,3.87,0x999382,[[.29,.71,2.46,3.02]])
  side(2,0,3.87,0x999482,[[.44,.53,2.45,3.11]])
  side(3,0,3.87,0x928b7c)
  deck(3.87,0x848377)
  block(rect(.72,.14,.96,.85),3.87,h,0x777669,0x999889)
  block(rect(0,0,.013,1),3.87,4.22,0x908d7e)
}

// 800 G +41/+52，暖瓦窄翼，亮侧短陡坡，暗侧低檐折线；端门，长边连续高窗。
function warm({h,side,band,strip}){
  side(0,0,3.42,0xaa9281,[[.1,.23,1.94,2.81],[.3,.43,1.94,2.81],[.5,.63,1.94,2.81],[.7,.83,1.94,2.81]])
  side(1,0,3.42,0xb69e89,[[.22,.7,.08,2.83,0x694d3d,.29]])
  side(2,0,3.42,0xc1a791,[[.12,.33,.92,2.64],[.58,.86,.92,2.64]])
  side(3,0,3.42,0xa38b79,[[.48,.79,1.46,2.4]])
  band(3.42,3.59,0x795847)
  strip(3.59,0,3.59,.19,3.75,0x785e51)
  strip(3.59,.19,3.75,.59,h,0x8b7061,0xa58c79)
  strip(3.59,.59,h,1,3.59,0xb29a88,0xa58c79)
}

// 330 G +60/+22，小灰房，暗侧直坡、亮侧高起檐口；偏置窄门与转角大窗。
function corner({h,side,band,strip}){
  band(0,.26,0x67635d)
  side(0,.26,3.24,0x999287,[[.15,.32,.26,2.55,0x493f35,.31],[.63,.86,1.14,2.46]])
  side(1,.26,3.24,0x9e9689)
  side(2,.26,3.24,0xafa799,[[.11,.27,1.7,2.44],[.52,.91,.79,2.62,0x48585c,.19]])
  side(3,.26,3.24,0xa59d91,[[.12,.58,.79,2.62,0x48585c,.19]])
  strip(3.24,0,3.24,.51,h,0x646360)
  strip(3.24,.51,h,1,3.49,0x95938f)
  side(2,3.24,3.49,0x736b60)
}

const designs=new Map([[790,range],[786,court],[791,skew],[792,square],[795,stores],
  [794,hall],[793,deep],[329,lane],[800,warm],[330,corner]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
