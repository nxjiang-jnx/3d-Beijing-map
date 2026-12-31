// faces[50..59], gardens7/1_-1. Rings © OpenStreetMap contributors.
// 登记估高作最高点。双季差只约束明暗方向；坡折、脊位、材料、门窗和用途均为推断。
// 边号从原环起点计。墙洞参数：沿边起止比例、窗台、过梁、内退米数、分扇数。
export const ids = [98,129,104,105,106,102,107,128,124,123]

function tools(shop,raw,mask){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const at=(i,z)=>[...p[i],z]
  const span=(i,j,t,z)=>p[i].map((x,k)=>x+t*(p[j][k]-x)).concat(z)
  function plane(color,...points){
    if(points.length===3)shop.face('plain',points,color,'roof')
    else shop.quad('plain',points,color,'roof')
  }
  function end(...points){
    shop.face('plain',points,0x958c7d,'building')
  }
  // Cut each opening out of its wall; reveals and joinery stay inside the ring.
  function wall(i,h,color,...holes){
    const j=(i+1)%p.length, dx=p[j][0]-p[i][0],dy=p[j][1]-p[i][1]
    const len=Math.hypot(dx,dy)
    function q(t,z,d=0){
      return [p[i][0]+dx*t-dy*d/len,p[i][1]+dy*t+dx*d/len,z]
    }
    const quad=(c,...v)=>shop.quad('plain',v,c,'building')
    function panel(a,b,z,y,c,d=0){
      if(b>a&&y>z)quad(c,q(a,z,d),q(b,z,d),q(b,y,d),q(a,y,d))
    }
    let cursor=0
    if(mask&(1<<i))for(const [a,b,s,t,d,n] of holes){
      panel(cursor,a,0,h,color)
      panel(a,b,0,s,color)
      panel(a,b,t,h,color)
      quad(0x71695f,q(a,s),q(a,s,d),q(a,t,d),q(a,t))
      quad(0x80796f,q(b,s,d),q(b,s),q(b,t),q(b,t,d))
      quad(0xb5aa96,q(a,s),q(b,s),q(b,s,d),q(a,s,d))
      quad(0x544f48,q(a,t,d),q(b,t,d),q(b,t),q(a,t))
      panel(a,b,s,t,s<.3?0x504037:0x405055,d)
      for(let k=1;k<n;k++){
        const u=a+(b-a)*k/n
        panel(u-.035/len,u+.035/len,s,t,0x958474,d-.03)
      }
      cursor=b
    }
    panel(cursor,1,0,h,color)
  }
  return {at,span,plane,end,wall}
}

export function replace(shop,row){
  const id=row[0]
  if(!ids.includes(id))return false
  const h=row[2],{at,span,plane,end,wall}=tools(shop,row[8],row[7])
  switch(id){
    case 98:{
      // 无双季差。凹角0连3分开两翼；短翼低平顶，内角旁开侧门。
      const low=h-.43
      wall(0,low,0x918b80,[.11,.39,0,2.38,.31,1],[.55,.86,1,2.4,.12,2])
      wall(1,low,0x89867c,[.21,.77,1.78,2.74,.14,3])
      wall(2,low,0x99968a,[.12,.36,.86,2.5,.15,2],[.57,.85,.86,2.5,.15,2])
      wall(3,h,0x89867c,[.46,.67,0,3.1,.22,3],[.76,.94,2.55,3.4,.1,3])
      wall(4,h,0x89867c)
      wall(5,h,0x928f86,[.19,.42,1.4,2.7,.13,2])
      plane(0x616964,at(0,low),at(1,low),at(2,low),at(3,low))
      plane(0x696f6b,at(0,h),at(3,h),at(4,h),at(5,h))
      plane(0x504f47,at(0,low),at(3,low),at(3,h),at(0,h))
      break
    }
    case 129:{
      // +33/+50，近方形平顶，亮侧宽铺面，暗侧略向内沟找坡。
      wall(0,h,0xa39c90,[.12,.34,2.86,4.16,.16,3],[.55,.86,2.86,4.16,.16,4])
      wall(1,h,0xafa697,[.09,.42,0,3.74,.48,4],[.5,.65,.1,2.47,.27,2],[.71,.92,1.1,2.47,.13,3])
      wall(2,h,0xaea799,[.17,.43,1.65,3.26,.15,3],[.59,.85,1.65,3.26,.15,3])
      wall(3,h,0x989287)
      const a=span(0,3,.41,h),b=span(1,2,.41,h),c=span(0,3,.48,h),d=span(1,2,.48,h)
      const mid=span(0,2,.45,h-.16)
      plane(0x6e6c68,at(0,h),at(1,h),b,a)
      for(const [x,y] of [[a,b],[b,d],[d,c],[c,a]])plane(0x595954,x,y,mid)
      plane(0x918d84,c,d,at(2,h),at(3,h))
      break
    }
    case 104:{
      // -11/-88，暗面长坡，亮面短坡，宽脊盖。边2三联窗接深门洞。
      const e=h-1.22,a=span(0,3,.42,h),b=span(1,2,.42,h)
      const c=span(0,3,.46,h),d=span(1,2,.46,h)
      wall(0,e,0x918e88,[.25,.48,1.75,2.55,.12,3])
      wall(1,e,0x888884)
      wall(2,e,0xa7a196,[.06,.23,.75,2.51,.14,3],[.27,.44,.75,2.51,.14,3],[.48,.65,.75,2.51,.14,3],[.73,.93,0,2.65,.39,2])
      wall(3,e,0x988f85,[.34,.54,1.3,2.3,.14,2])
      plane(0xa3a6ad,at(0,e),at(1,e),b,a)
      plane(0x74777c,a,b,d,c)
      plane(0x797d85,c,d,at(2,e),at(3,e))
      plane(0x8c8982,at(1,e),at(2,e),d,b)
      plane(0x8c8982,at(3,e),at(0,e),a,c)
      break
    }
    case 105:{
      // 无双季差。保留1、4处折点；方头高顶，渐窄长廊向末端微降。
      const e=h-.18,f=h-.34
      wall(0,h,0xa39b89,[.18,.78,0,2.72,.36,2])
      wall(1,f,0x9b978b,[.025,.16,1,2.5,.13,4],[.2,.34,1,2.5,.13,4],[.39,.47,0,2.65,.26,2],[.53,.74,1.6,2.55,.12,6],[.81,.96,1.6,2.55,.12,4])
      wall(2,f,0x8e897e,[.26,.72,2.4,3.12,.11,2])
      wall(3,f,0x8f8a81,[.17,.24,0,2.33,.2,2],[.66,.87,2.44,3.18,.14,5])
      wall(4,h,0x958f83)
      wall(5,h,0x958f83,[.28,.72,1.18,2.54,.17,2])
      plane(0x93938d,at(0,h),at(1,h),at(4,h),at(5,h))
      plane(0x615d54,at(1,e),at(4,e),at(4,h),at(1,h))
      plane(0x84857f,at(1,e),at(2,f),at(3,f),at(4,e))
      end(at(1,f),at(2,f),at(1,e))
      end(at(3,f),at(4,f),at(4,e))
      break
    }
    case 106:{
      // +5/+20，边0贴邻封实；边2两组院门，长脊两端收成小斜山。
      const e=h-1.06,a=span(0,3,.54,e),b=span(1,2,.54,e)
      const l=a.map((v,i)=>i===2?h:v+.066*(b[i]-v))
      const r=b.map((v,i)=>i===2?h:v+.091*(a[i]-v))
      wall(0,e,0x888578)
      wall(1,e,0x979283,[.35,.62,1.74,2.63,.11,2])
      wall(2,e,0xa49b89,[.04,.18,.8,2.46,.11,4],[.21,.31,0,2.62,.42,2],[.34,.48,.8,2.46,.11,4],[.55,.71,.96,2.38,.12,4],[.75,.88,0,2.7,.32,3],[.9,.97,1.2,2.37,.12,2])
      wall(3,e,0x999384)
      plane(0x7e8078,at(0,e),at(1,e),r,l)
      plane(0x76776e,at(1,e),at(2,e),r)
      plane(0x898b81,at(2,e),at(3,e),l,r)
      plane(0x83847b,at(3,e),at(0,e),l)
      break
    }
    case 102:{
      // 0/-28，仅冬季反差；边1盲山墙，靠边2低檐折坡。
      const e=h-1.14,a=span(0,3,.49,h),b=span(1,2,.49,h)
      const c=span(0,3,.83,e+.22),d=span(1,2,.83,e+.22)
      wall(0,e,0x97958d,[.1,.29,0,2.55,.28,2],[.36,.59,.94,2.41,.18,3],[.68,.9,.94,2.41,.18,3])
      wall(1,e,0x858077)
      wall(2,e,0x908a80,[.22,.39,1.88,2.61,.1,2],[.62,.79,1.88,2.61,.1,2])
      wall(3,e,0x969289)
      plane(0x7b7e80,at(0,e),at(1,e),b,a)
      plane(0x727576,a,b,d,c)
      plane(0x686b6d,c,d,at(2,e),at(3,e))
      end(at(1,e),at(2,e),d); end(at(1,e),d,b)
      end(at(3,e),at(0,e),c); end(c,at(0,e),a)
      break
    }
    case 107:{
      // +10/+24，短跨单间，一端斜收，另一端直山墙带高窗。
      const e=h-.98,a=span(0,3,.47,h),b=span(1,2,.47,h)
      const r=b.map((v,i)=>v+.22*(a[i]-v))
      wall(0,e,0x928f8b,[.18,.42,1.35,2.55,.14,2])
      wall(1,e,0x8c8981)
      wall(2,e,0xaba395,[.09,.51,.72,2.48,.17,4],[.59,.9,0,2.66,.34,2])
      wall(3,e,0x9a9285,[.28,.72,2.32,3,.14,3])
      plane(0x70737f,at(0,e),at(1,e),r,a)
      plane(0x767984,at(1,e),at(2,e),r)
      plane(0x7e818c,at(2,e),at(3,e),a,r)
      end(at(3,e),at(0,e),a)
      break
    }
    case 128:{
      // +35/+8，暗侧抬檐，亮侧坡脚较低；西面宽门，东面错台窗。
      const e=h-1.36,f=h-.91,a=span(0,3,.4,h),b=span(1,2,.4,h)
      wall(0,f,0x958878,[.09,.48,0,3.04,.37,4],[.61,.88,1.62,2.75,.13,3])
      wall(1,e,0x90877a,[.32,.65,.94,2.37,.15,3])
      wall(2,e,0xa09787,[.12,.36,.81,2.32,.12,3],[.57,.86,1.37,2.47,.14,3])
      wall(3,e,0x847e75)
      plane(0x67655f,at(0,f),at(1,f),b,a)
      plane(0x7a7870,at(2,e),at(3,e),a,b)
      end(at(1,e),at(2,e),b); end(at(1,e),b,at(1,f))
      end(at(3,e),at(0,e),a); end(a,at(0,e),at(0,f))
      break
    }
    case 124:{
      // +12/+11，宽跨双折缓檐，南山开中门，两侧采光不对称。
      const e=h-1.43,a=span(0,3,.5,h),b=span(1,2,.5,h)
      const l=span(0,3,.17,e+.32),r=span(1,2,.17,e+.32)
      const u=span(0,3,.86,e+.27),v=span(1,2,.86,e+.27)
      wall(0,e,0x989384,[.08,.31,.94,2.43,.16,3],[.39,.61,.94,2.43,.16,3],[.69,.92,.94,2.43,.16,3])
      wall(1,e,0xaba392,[.08,.25,1.25,2.33,.12,2],[.34,.66,0,2.71,.51,2],[.75,.92,1.25,2.33,.12,2])
      wall(2,e,0x978f81,[.21,.44,1.65,2.47,.11,3],[.57,.79,1.65,2.47,.11,3])
      wall(3,e,0x8d897f)
      plane(0x777970,at(0,e),at(1,e),r,l)
      plane(0x81837d,l,r,b,a)
      plane(0x8d8f88,a,b,v,u)
      plane(0x85877e,u,v,at(2,e),at(3,e))
      const m=span(1,2,.5,e),n=span(0,3,.5,e)
      end(at(1,e),m,r); end(r,m,b); end(b,m,v); end(v,m,at(2,e))
      end(at(3,e),n,u); end(u,n,a); end(a,n,l); end(l,n,at(0,e))
      break
    }
    case 123:{
      // +35/+38，窄跨偏脊，亮坡较宽；东面一门一窗，西面高气窗。
      const e=h-.87,a=span(0,3,.37,h),b=span(1,2,.37,h)
      wall(0,e,0x94857a,[.52,.81,2.16,2.86,.1,3])
      wall(1,e,0xafa08d,[.21,.79,.89,2.59,.2,4])
      wall(2,e,0xa99a89,[.09,.32,0,2.52,.33,1],[.45,.89,.85,2.51,.16,4])
      wall(3,e,0x938779)
      plane(0x796f67,at(0,e),at(1,e),b,a)
      plane(0x9d9489,at(2,e),at(3,e),a,b)
      end(at(1,e),at(2,e),b); end(at(3,e),at(0,e),a)
      break
    }
  }
  return true
}
