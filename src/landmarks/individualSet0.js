// 金宝街：源面号，不是 plans 序号。十面均为单外环，无内孔，保留折点。
// 2025 六/十二月只支持面内取色；均无可靠脊向或屋型标签，398、1055
// 也无用途标签。以下退台、坡折、层数、临街方向及门窗均为推算。
const at=([x,z],y)=>[x,z,y]
const along=([x,z],[X,Z],t)=>[x+(X-x)*t,z+(Z-z)*t]
const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const tone=({rgb})=>rgb.reduce((n,v)=>n*256+v,0)
const brick=0xa69d90, stone=0xc4bdb0, steel=0x555e60

// One directed wall segment. Split the masonry at each opening and recess
// the jambs and glazing towards the interior, never across an alley line.
function wall(s,a,b,top,col,lights=[],base=.06,mat='hutongBrick'){
  const l=length(a,b),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
  const p=(u,y,t=0)=>[a[0]+dx*u+dz*t,a[1]+dz*u-dx*t,y]
  function strip(u,v,y,h){
    if(v>u&&h>y)s.band(mat,p(u,y),p(v,y),h-y,col,'building',v-u,h-y)
  }
  let start=0
  for(const [center,w,y,height,bars=1] of lights){
    const u=center-w/2,v=center+w/2,end=y+height
    strip(start,u,base,top)
    strip(u,v,base,y)
    strip(u,v,end,top)
    const corners=[[u,y],[v,y],[v,end],[u,end]]
    corners.forEach(([x,h],i)=>{
      const [X,H]=corners[(i+1)%4]
      s.face('concrete',[p(x,h),p(X,H),p(X,H,.14),p(x,h,.14)],stone,'building')
    })
    const door=y<.4
    s.band(door?'metal':'glass',p(u,y,.14),p(v,y,.14),height,door?0x56483e:0x42575e,'building',w,height)
    for(let i=1;i<=bars;i++){
      const x=u+w*i/(bars+1)
      s.band('metal',p(x-.03,y,.11),p(x+.03,y,.11),height,steel,'building')
    }
    start=v
  }
  strip(start,l,base,top)
}
function plane(s,c,points,m='panTiles'){
  const [a,b]=points,l=length(a,b)
  const uv=points.map(p=>{
    const u=((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/l
    return [u,Math.hypot(length(a,p)**2-u*u>0?Math.sqrt(length(a,p)**2-u*u):0,p[2]-a[2])]
  })
  s.face(m,points,c,'roof',uv)
}
function end(s,a,b,peak,c=brick){
  s.face('hutongBrick',[a,b,peak],c,'building',[[0,0],[length(a,b),0],[length(a,peak),peak[2]-a[2]]])
}

// 1018 双季明暗差大，浅蓝灰大面；西南两折留在低座，主楼沿北线退收。
function stepped(s,r){
  const {ring,h}=r,[a,b,c,d,e,f,g,j]=ring
  const podium=4.7
  wall(s,a,b,podium,stone,Array.from({length:12},(_,i)=>[2.9+i*4.4,3.45,.7,3.1,2]))
  wall(s,b,c,podium,brick,[[6,3,.8,2.6],[10,3,.8,2.6],[20,4,.16,3.25,3]])
  wall(s,c,d,podium,stone,[[2.8,3.7,.2,3]])
  wall(s,d,e,podium,steel)
  wall(s,e,f,podium,stone,[[1.5,1.8,.2,2.6]])
  wall(s,f,g,podium,steel)
  wall(s,g,j,podium,stone,[[4,5,.6,3,3],[11,6,.6,3,3],[20,8,.12,3.7,5],[29,6,.6,3,3],[36,6,.6,3,3],[42,4,.6,3,2]])
  wall(s,j,a,podium,brick,[[9,6,1,2.5,4],[24,6,1,2.5,4]])
  s.cap('concrete',ring,podium,0x999b98)
  const tower=[[1601,-347],[1551,-344.7],[1551.4,-325],[1601.6,-327.4]]
  const step=(h-2.2-podium)/6
  for(let k=0;k<6;k++)tower.forEach((v,i)=>{
    const y=podium+k*step,n=[14,4,7,5][i],w=length(v,tower[(i+1)%4])/n
    const lights=Array.from({length:n},(_,q)=>[(q+.5)*w,w*(i===1?.47:.81),y+.72,1.88,i===2?3:1])
    wall(s,v,tower[(i+1)%4],y+step,i===1?brick:stone,lights,y,'concrete')
  })
  s.cap('metal',tower,h-2.2,tone(r))
  s.block('concrete',1584,-336,h-2.2,18,6,2,0xb4b9b7,'building',-.046)
  s.block('metal',1584,-336,h-.2,18.3,6.3,.2,tone(r),'roof',-.046)
}

// 379 暖浅顶，窄面向北，单坡向北落水；南边与378共墙。
function lean(s,r){
  const [a,b,c,d]=r.ring,h=r.h,y=h-.86
  wall(s,a,b,y,stone,[[1.2,1.25,.12,2.4,0],[3.65,2.2,.97,1.46,2]])
  wall(s,b,c,y,brick,[[3,1.35,1.67,.91],[6,1.35,1.67,.91]])
  wall(s,c,d,h,brick)
  wall(s,d,a,y,brick)
  end(s,at(b,y),at(c,y),at(c,h))
  end(s,at(d,y),at(a,y),at(d,h))
  plane(s,tone(r),[at(a,y),at(b,y),at(c,h),at(d,h)],'metal')
}

// 398 灰色纵屋，北端接近397，南端削坡，西巷两开间。
function halfHip(s,r){
  const [a,b,c,d]=r.ring,y=r.h-1.35
  const n=at(along(d,a,.46),r.h),q=at(along(along(b,c,.54),n,.24),r.h)
  wall(s,a,b,y,brick,[[2,2.3,1,1.42,2],[5,1.45,.13,2.27],[8.4,3.3,.89,1.63,3],[11.3,1,1.7,.8,0]])
  wall(s,b,c,y,stone,[[2.1,2.6,.88,1.68,2],[6.2,2.6,.88,1.68,2]])
  wall(s,c,d,y,brick,[[6,4,1.87,.74,4]])
  wall(s,d,a,y,brick)
  end(s,at(d,y),at(a,y),n)
  plane(s,tone(r),[at(a,y),at(b,y),q,n])
  plane(s,tone(r),[at(b,y),at(c,y),q])
  plane(s,tone(r),[at(c,y),at(d,y),n,q])
}

// 411 小方间，四坡收至短脊，东侧独门。
function pavilion(s,r){
  const [a,b,c,d]=r.ring,y=r.h-1.24
  const l=[1905.8,-417.94,r.h],u=[1907.9,-417.97,r.h]
  wall(s,a,b,y,brick,[[3.6,2.3,1.73,.85,3]])
  wall(s,b,c,y,brick)
  wall(s,c,d,y,stone,[[1.4,1.6,.9,1.73],[3.6,1.6,.9,1.73],[5.8,1.6,.9,1.73]])
  wall(s,d,a,y,stone,[[1.6,1.8,.1,2.5],[3.94,1.38,1.32,1.18]])
  plane(s,tone(r),[at(a,y),at(b,y),l,u])
  plane(s,tone(r),[at(b,y),at(c,y),l])
  plane(s,tone(r),[at(c,y),at(d,y),u,l])
  plane(s,tone(r),[at(d,y),at(a,y),u])
}

// 431 南边分点定低跨界线，西披接东硬山。
function annex(s,r){
  const [a,b,c,d,e]=r.ring,f=along(a,b,5.3/8.5),y=r.h-1.18,t=y-.65
  const w=at(along(f,d,.5),r.h),u=at(along(a,e,.5),r.h)
  wall(s,a,f,y,brick)
  wall(s,f,b,t,brick)
  wall(s,b,c,t,brick,[[2.9,1.8,1.37,.84,2]])
  wall(s,c,d,t,steel,[[1.65,2.46,.15,2.19,3]])
  wall(s,d,e,y,brick,[[1.14,1.26,.14,2.35,0],[3.63,2.42,.96,1.54,2]])
  wall(s,e,a,y,brick,[[3,1.2,1.72,.87]])
  end(s,at(f,y),at(d,y),w)
  end(s,at(e,y),at(a,y),u)
  end(s,at(f,t),at(b,t),at(f,y))
  end(s,at(c,t),at(d,t),at(d,y))
  plane(s,steel,[at(f,y),at(b,t),at(c,t),at(d,y)],'metal')
  plane(s,tone(r),[at(a,y),at(f,y),w,u])
  plane(s,tone(r),[at(d,y),at(e,y),u,w])
}

// 1055 两季均暗，长条深灰顶；北高南低双坡错台，脊下采光。
function clerestory(s,r){
  const [a,b,c,d]=r.ring,y=r.h-1.49,l=along(d,a,.39),u=along(c,b,.39),t=y+.73
  wall(s,a,b,y,brick,[[1.7,2.05,.95,1.46,2],[4.77,2.5,.13,2.36,3],[8,2.5,.13,2.36,3],[11,2,.95,1.46,2]])
  wall(s,b,c,y,brick)
  wall(s,c,d,y,brick,[[3.5,4,1.86,.68,4],[9.2,4,1.86,.68,4]])
  wall(s,d,a,y,brick,[[2.8,1.5,1.25,1.25]])
  end(s,at(d,y),at(l,y),at(l,r.h))
  end(s,at(l,y),at(a,y),at(l,t))
  end(s,at(b,y),at(u,y),at(u,t))
  end(s,at(u,y),at(c,y),at(u,r.h))
  wall(s,l,u,r.h,steel,[[3.3,5.5,t+.09,.56,5],[9.4,5.5,t+.09,.56,5]],t,'metal')
  plane(s,tone(r),[at(a,y),at(b,y),at(u,t),at(l,t)])
  plane(s,tone(r),[at(c,y),at(d,y),at(l,r.h),at(u,r.h)])
}

// 1202 暖褐采样。以东墙折点分出南侧低廊，后身偏脊。
function porch(s,r){
  const [a,b,c,d,e]=r.ring,f=along(b,c,3.8/6.1),y=r.h-1.04,t=y-.81
  const w=at(along(b,f,.56),r.h),u=at(along(a,e,.56),r.h)
  wall(s,a,b,y,brick,[[4.9,3.1,1.5,1,3]])
  wall(s,b,f,y,brick)
  wall(s,f,c,t,stone,[[1.15,1.5,.55,1.85,2]])
  wall(s,c,d,t,stone,[[1.37,1.98,.57,1.84,2],[3.65,1.72,.57,1.84,2],[5.96,1.72,.57,1.84,2],[8.35,1.76,.1,2.34]])
  wall(s,d,e,t,stone,[[1.1,1.48,.57,1.84,2]])
  wall(s,e,a,y,brick,[[1.88,1.35,1.36,1.1]])
  end(s,at(b,y),at(f,y),w)
  end(s,at(e,y),at(a,y),u)
  end(s,at(f,t),at(c,t),at(f,y))
  end(s,at(d,t),at(e,t),at(e,y))
  plane(s,tone(r),[at(a,y),at(b,y),w,u])
  plane(s,tone(r),[at(f,y),at(e,y),u,w])
  plane(s,0x907367,[at(c,t),at(d,t),at(e,y),at(f,y)])
}

// 432 西端贴434，不开窗。南面两组联间，东端平顶小间。
function longHouse(s,r){
  const [a,b,c,d]=r.ring,n=along(a,b,.19),q=along(d,c,.19),y=r.h-.94
  const w=at(along(b,c,.48),r.h),u=at(along(n,q,.48),r.h)
  wall(s,n,b,y,brick,[[4,2,1.87,.64,2],[11,2,1.87,.64,2]])
  wall(s,b,c,y,brick)
  wall(s,c,q,y,brick,[[1.6,2.1,.87,1.61,2],[4.1,1.9,.87,1.61,2],[5.98,1.1,.1,2.32,0],[8.05,1.1,.1,2.32,0],[10,1.9,.87,1.61,2],[12.5,2.1,.87,1.61,2]])
  end(s,at(b,y),at(c,y),w)
  end(s,at(q,y),at(n,y),u)
  plane(s,tone(r),[at(n,y),at(b,y),w,u])
  plane(s,tone(r),[at(c,y),at(q,y),u,w])
  wall(s,a,n,y,steel)
  wall(s,q,d,y,steel,[[1.62,2.45,1.42,1.04,3]])
  wall(s,d,a,y,brick,[[2.6,1.38,.13,2.18]])
  s.cap('metal',[a,n,q,d],y,0x797d7a)
}

// 1138 等宽矩形，北短坡、南长坡中段再折缓，南门偏西。
function brokenPitch(s,r){
  const [a,b,c,d]=r.ring,y=r.h-1.13,t=y+.29
  const l=along(b,c,.36),u=along(a,d,.36),v=along(b,c,.77),w=along(a,d,.77)
  wall(s,a,b,y,brick,[[2,1.5,1.51,1],[6,1.5,1.51,1],[10,1.5,1.51,1]])
  wall(s,b,c,y,stone,[[2.35,2.13,1.25,1.16,2]])
  wall(s,c,d,y,stone,[[1.43,1.8,.94,1.53],[3.96,1.66,.11,2.34],[6.55,2.27,.94,1.53,2],[9.57,2.27,.94,1.53,2],[12.59,2.27,.94,1.53,2]])
  wall(s,d,a,y,stone)
  for(const [i,j,k,m] of [[b,l,v,c],[a,u,w,d]]){
    end(s,at(i,y),at(j,y),at(j,r.h),stone)
    s.face('hutongBrick',[at(j,y),at(k,y),at(k,t),at(j,r.h)],stone,'building',2,1)
    end(s,at(k,y),at(m,y),at(k,t),stone)
  }
  plane(s,tone(r),[at(a,y),at(b,y),at(l,r.h),at(u,r.h)])
  plane(s,tone(r),[at(v,t),at(w,t),at(u,r.h),at(l,r.h)])
  plane(s,0x686863,[at(c,y),at(d,y),at(w,t),at(v,t)])
}

// 359 低而宽、双季反差明显，保守取浅灰平顶，低矮条形天窗。
function lowHall(s,r){
  const [a,b,c,d]=r.ring,y=r.h-.32
  wall(s,a,b,y,brick,[[4,3.6,.12,2.29,4],[12,5,1.56,.74,5],[19,5,1.56,.74,5]])
  wall(s,b,c,y,stone,[[3.8,5,1.37,.93,4],[11.25,5,1.37,.93,4],[18.7,5,1.37,.93,4]])
  wall(s,c,d,y,brick,[[11.55,2.5,.1,2.31,1]])
  wall(s,d,a,y,stone,[[2.8,4,.71,1.61,3],[7.3,4,.71,1.61,3],[11.25,2.8,.1,2.38,1],[15.2,4,.71,1.61,3],[19.7,4,.71,1.61,3]])
  s.cap('concrete',r.ring,y,tone(r))
  for(const x of [1650,1655.65,1661.3]){
    s.block('metal',x,-505.75,y,2.2,14,.19,steel,'roof')
    s.block('glass',x,-505.75,y+.19,1.94,13.74,.13,0x82979b,'roof')
  }
}

const drawings=new Map([[1018,stepped],[379,lean],[398,halfHip],[411,pavilion],[431,annex],
  [1055,clerestory],[1202,porch],[432,longHouse],[1138,brokenPitch],[359,lowHall]])
export const ids=[...drawings.keys()]
export function replace(shop,row){
  const draw=drawings.get(row.index)
  if(!draw)return false
  draw(shop,row)
  return true
}
