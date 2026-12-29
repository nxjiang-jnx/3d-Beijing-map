import * as T from 'three'

const sides=[-1,1]
const cinnabar=0xaa3527, lapis=0x234353, jade=0x2c5750, gold=0xe8b56a
const ochre=0xc98233
const unit=[[0,0],[1,0],[1,1],[0,1]]

// Assemble one indexed mesh per surface finish and semantic type. Repeated
// geometry such as the glazed rolls shares a single draw and texture.
export function batch({material,mesh},name,kind='building',rough=.8) {
  const p=[],uv=[],idx=[],rgb=[]
  function face(corners,chart=unit,intensity=1) {
    const n=p.length/3
    for(let i=0;i<corners.length;i++) {
      p.push(...corners[i])
      uv.push(...chart[i])
      rgb.push(intensity,intensity,intensity)
      if(i>1)idx.push(n,n+i-1,n+i)
    }
  }
  function panel(x,y,z,w,h,sign=1) {
    const a=x-sign*w/2,b=x+sign*w/2
    face([[a,y,z],[b,y,z],[b,y+h,z],[a,y+h,z]])
  }
  function end(z=0) {
    if(!idx.length)return
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setIndex(idx)
    g.computeVertexNormals()
    const mat=material(name,rough)
    mat.vertexColors=true
    return mesh(g,mat,kind,0,0,z)
  }
  return {face,panel,end}
}

function timber(kit,textures,z) {
  const {box,column,quads}=kit
  const doors=batch(textures,'door'), beams=batch(textures,'dragons')
  const capitals=batch(textures,'capital'), brackets=batch(textures,'corbel')
  const lattice=[]
  const stations=[-28.57,-22.49,-16.41,-10.31,-4.2,4.2,10.31,16.41,22.49,28.57]
  // Four recessed leaves per opening, 36 on each face. Each leaf has its
  // own raised border, rails and diagonal strips over the carved panel.
  function opening(x,w,sign) {
    const pitch=w*.79/4, back=z+sign*8.28
    for(let k=0;k<4;k++) {
      const u=x+(k-1.5)*pitch, a=pitch*.42
      box(u,13.47,back,pitch-.023,4.62,.19,0x7b2a20)
      doors.panel(u,14.18,back+sign*.102,2*a,2.48,sign)
      for(const dir of sides) {
        box(u+dir*(a+.034),14.12,back+sign*.114,.065,2.61,.065,0xbb7142)
        box(u+dir*(a+.013),16.98,back+sign*.114,.028,.85,.057,0xc27b44)
      }
      for(const h of [13.63,14.12,16.7,16.98,17.84])
        box(u,h,back+sign*.111,a*2+.13,.043,.042,0xba7947)
      box(u,17.06,back+sign*.114,a*1.84,.72,.044,0x4b221b)
      const point=(i,j)=>[u+(i/5-1)*a,14.18+.123*j,back+sign*.158]
      for(let j=0;j<20;j++)for(let i=0;i<10;i++) {
        const h=(i+j)%2, v=point(i,j+h), b=point(i+1,j+1-h)
        lattice.push([v,b,[b[0],b[1]+.022,b[2]],[v[0],v[1]+.022,v[2]]])
      }
    }
  }
  // Projecting bearing blocks and cantilevered arms alternate through
  // three ranks, exposing their ends between the beam and the fascia.
  function bracketsAt(x,y,f,sign,heavy) {
    const w=heavy?.98:.7
    for(let i=0;i<3;i++) {
      const v=y+i*.33, t=f+sign*i*.39
      box(x,v,t,w*(.7+i*.28),.18,.51,jade)
      box(x,v+.18,t+sign*.14,w*.36,.17,.94,i===2?0x89612e:lapis)
      box(x,v+.19,t+sign*.62,w*.38,.113,.035,heavy?gold:0x987640)
    }
  }
  box(0,13.03,z,55.92,6.3,16.46,0x762418)
  box(0,13.12,z,59.24,.4,23.2,0xb4a791)
  box(0,22.34,z,50.93,4.08,17.83,0x173740)
  for(const sign of sides) {
    for(let k=1;k<5;k++) {
      const t=z+(k-2.5)*4.194
      column(sign*28.57,13.46,t,.402,4.96,cinnabar)
      column(sign*28.57,13.27,t,.56,.33,0x98948d)
      box(sign*27.98,14.27,t,.13,2.91,3.1,0x57241f)
      for(let j=0;j<11;j++)box(sign*28.06,14.27,t+(j-5)*.27,.065,2.911,.043,0xab5a35)
    }
    for(const upper of [false,true]) {
      const scale=upper?.878:1, y=upper?23.24:18.03
      const f=z+sign*(upper?8.99:10.485)
      for(let i=0;i<stations.length;i++) {
        const x=scale*stations[i]
        if(!upper) {
          column(x,13.49,f,.381,4.86,cinnabar)
          for(const [h,r,d] of [[13.3,.565,.29],[13.59,.51,.112],[13.704,.436,.085]])
            column(x,h,f,r,d,0xbfb6a8)
          column(x,17.94,f,.396,.08,gold)
          for(const dir of sides) {
            for(let n=0;n<4;n++)box(x+dir*(.39+.169*n),17.50+n*.109,f,.18,.62-.109*n,.39,0xcaa06b)
          }
        }
        column(x,y,f,.423,.76,lapis)
        capitals.panel(x,y+.035,f+sign*.431,.71,.66,sign)
        bracketsAt(x,y+.83,f+sign*.49,sign,true)
        if(!i)continue
        const width=x-scale*stations[i-1], u=x-width/2
        if(!upper)opening(u,width,sign)
        box(u,y,f,width-.09,.776,.64,lapis)
        beams.panel(u,y+.031,f+sign*.326,width-.75,.698,sign)
        for(const h of [y-.019,y+.761])box(u,h,f,width,.05,.68,0xb89e6c)
        const n=width>6.5?6:5
        for(let j=0;j<n;j++) {
          const v=x-(j+.5)*width/n
          brackets.panel(v,y+.796,f+sign*.307,width/n,1.34,sign)
          if(j)bracketsAt(x-j*width/n,y+.83,f+sign*.35,sign,false)
        }
      }
      box(0,y+1.974,f+sign*1.72,58.8*scale,.34,1.24,0x214036)
      for(let i=-50;i<=50;i++)box(i*.568*scale,y+2.069,f+sign*2.22,.168,.225,3.36,0x3f4635)
      box(sign*28.53*scale,y,z,1.01,2.3,upper?18.28:21.6,lapis)
      const half=upper?9.14:10.8
      for(let j=0;j<5;j++){
        const a=-half+j*2*half/5,b=a+2*half/5, end=sign*(28.53*scale+.512)
        const sidePanel=(part,l,r,h,t)=>part.face([[end,h,z+l],[end,h,z+r],[end,t,z+r],[end,t,z+l]])
        sidePanel(beams,a,b,y+.02,y+.768)
        for(let k=0;k<4;k++)sidePanel(brackets,a+(b-a)*k/4,a+(b-a)*(k+1)/4,y+.79,y+2.23)
        box(end,y+.76,z+a,.46,1.34,.18,jade)
        for(let k=0;k<3;k++)box(end+sign*k*.17,y+.85+k*.42,z+a,.57,.183,.46+.19*k,lapis)
      }
    }
  }
  quads(lattice,0x954b34,'building')
  for(const part of [doors,beams,brackets,capitals])part.end()
}

// The upper roof is a hip-and-gable. Its ridge extends beyond the sloping
// hips, while the lower roof rises to meet the upper timber frame.
export function glazedRoofs(kit,textures,z) {
  const {box,quads}=kit
  const tiles=batch(textures,'glaze','roof',.41)
  const fascia=batch(textures,'fascia','roof'), ends=batch(textures,'roundel','roof',.44)
  const ridge=batch(textures,'ridge','roof',.48)
  const gables=batch(textures,'gable','roof',.58)
  const hips=[],returns=[],soffits=[],bargeboards=[]
  const point=(v,y,d,side,s)=>side?[s*d,y,-s*v]:[s*v,y,s*d]
  for(const upper of [false,true]) {
    const a=upper?28.25:33.12, b=upper?13.14:15.79
    const y=upper?25.94:20.72, rise=upper?5.97:2.43, tip=upper?1.47:1.12
    const ra=upper?20.07:25.01, rb=upper?.09:8.86, stop=upper?.509:1
    for(const side of [false,true])for(const s of sides) {
      const half=side?b:a, inner=side?b-(b-rb)*stop:ra
      const count=2*Math.round(half/.322), pitch=half*2/count
      // A row runs straight downhill. At the hip it terminates against the
      // raised hip ridge instead of fanning across onto the adjoining roof.
      function pt(u,t,dh=0,dd=0) {
        const d=side?a+(ra-a)*t/stop:b+(rb-b)*t
        const lift=Math.max(0,(Math.abs(u)-inner)/(half-inner))**2*tip*(1-t/stop)
        const h=y+rise*(.37*t+.63*t*t)+Math.max(0,lift)
        return point(u,h+dh,d+dd,side,s)
      }
      function limit(u) {
        if(Math.abs(u)<inner+.001)return side?stop:1
        return (half-Math.abs(u))/(half-inner)*stop
      }
      const n=upper&&!side?8:5
      const offsets=[0,.273,.552,.815,1], lift=[0,.027,.108,.035,0]
      for(let i=0;i<count;i++) {
        const u=-half+i*pitch, v=u+pitch
        const tone=.96+.067*Math.sin(17.253*i)
        const row=(k,j)=>{
          const w=u+offsets[k]*pitch
          const t=Math.min(limit(w),(side?stop:1)*j/n)
          return pt(w,t,lift[k])
        }
        for(let k=0;k<4;k++)for(let j=0;j<n;j++) {
          if(j*(side?stop:1)/n>Math.max(limit(u),limit(v)))break
          const a=offsets[k],b=offsets[k+1],lo=j%3/3,hi=lo+1/3
          tiles.face([row(k,j),row(k+1,j),row(k+1,j+1),row(k,j+1)],
            [[a,lo],[b,lo],[b,hi],[a,hi]],tone)
        }
        const mid=(u+v)/2
        const center=pt(mid,0,-.018,.036)
        const rim=(t)=>pt(mid+.119*Math.cos(t),0,-.018+.113*Math.sin(t),.021)
        const uv=t=>[.5+.486*Math.cos(t),.5+.486*Math.sin(t)]
        for(let j=0;j<10;j++) {
          const lo=j*Math.PI/5,hi=lo+Math.PI/5
          ends.face([center,rim(lo),rim(hi)],[[.5,.5],uv(lo),uv(hi)])
        }
        returns.push([pt(u,0,-.18),pt(v,0,-.18),pt(v,0),pt(u,0)])
        const underside=w=>pt(w*(1-3.24/half),0,-.47,-3.24)
        soffits.push([pt(u,0,-.35),pt(v,0,-.35),underside(v),underside(u)])
        if(i%4===0) {
          const end=Math.min(half,u+4*pitch)
          fascia.face([pt(u,0,-.39,-.015),pt(end,0,-.39,-.015),pt(end,0,-.115,-.015),pt(u,0,-.115,-.015)])
        }
      }
      // Raised diagonal cover tiles and the vertical end of the upper gable.
      if(side) {
        for(const dir of sides)for(let j=0;j<9;j++) {
          const edge=(k,off,h)=>{
            const t=stop*k/9,v=dir*(b+(rb-b)*t)
            return pt(v,t,h,off)
          }
          for(const [r,h,q,m] of [[-.31,.09,0,.42],[0,.42,.31,.09]])
            hips.push([edge(j,r,h),edge(j+1,r,h),edge(j+1,q,m),edge(j,q,m)])
        }
        if(upper) {
          const foot=y+rise*(.37*stop+.63*stop*stop)
          const points=[]
          for(let i=-8;i<=8;i++){
            const t=1-(1-stop)*Math.abs(i)/8
            const d=i*(b+(rb-b)*stop)/8
            points.push(point(d,y+rise*(.37*t+.63*t*t),ra-.115,side,s))
          }
          for(let i=1;i<points.length;i++) {
            const v=points[i-1],w=points[i]
            const uv=pt=>[.5-s*pt[2]/(2*inner),(pt[1]-foot)/(y+rise-foot)]
            const face=[[v[0],foot,v[2]],[w[0],foot,w[2]],w,v]
            gables.face(face,face.map(uv))
            // The southeast view (Commons, Francesco Bini, 2024-11-08)
            // shows recessed gilding behind a projecting red bargeboard.
            // Follow the roof curve on both sides up to the ridge ends.
            const edge=([x,y,z],d,h)=>[x+s*d,y+h,z]
            const strip=(group,d,h,D,H)=>group.push([edge(v,d,h),edge(w,d,h),edge(w,D,H),edge(v,D,H)])
            strip(soffits,0,-.49,.23,-.49)
            strip(bargeboards,.23,-.49,.23,-.13)
            strip(returns,.23,-.13,.32,-.095)
            strip(hips,.32,-.095,.32,.11)
            strip(hips,.32,.11,-.14,.17)
            strip(returns,.23,-.45,.266,-.43)
            strip(returns,.266,-.43,.23,-.40)
          }
        }
      }
    }
    box(0,y-.43,z,2*a-6.15,.37,2*b-6.15,0x302b1d,'roof')
    if(!upper)continue
    for(const dir of sides) {
      for(let i=-17;i<17;i++)
        ridge.panel((i+.5)*1.18,31.86,dir*.37,1.18,.86,dir)
    }
    box(0,32.68,z,40.4,.117,.77,0xd89b4a,'roof')
    box(0,31.82,z,40.4,.124,.82,0xb17839,'roof')
  }
  quads(hips,gold,'roof',0,z)
  quads(bargeboards,0x993826,'roof',0,z)
  quads(returns,ochre,'roof',0,z)
  quads(soffits,0x331e17,'roof',0,z)
  for(const part of [tiles,fascia,ends,ridge,gables])part.end(z)
  // Trace the projecting head, scrolled tail and jaw from the calibrated
  // Chiwen photograph. The two ends of the ridge face one another.
  const outline=[[.112,.95],[.116,.637],[.026,.606],[.015,.563],[.124,.571],
    [.139,.351],[.204,.304],[.221,.157],[.17,.085],[.24,.047],[.307,.038],[.393,.069],
    [.412,.111],[.37,.177],[.368,.31],[.418,.319],[.462,.25],[.528,.243],[.583,.267],
    [.608,.22],[.593,.119],[.659,.054],[.765,.025],[.868,.061],[.922,.153],[.916,.25],
    [.86,.403],[.848,.573],[.872,.67],[.96,.66],[.973,.704],[.917,.749],[.911,.959]]
  for(const sign of sides) {
    const shape=new T.Shape(outline.map(([x,y])=>new T.Vector2(sign*(.52-x)*2.52,(1-y)*2.93)))
    const g=new T.ExtrudeGeometry(shape,{depth:.81,bevelThickness:.052,bevelSize:.025,bevelSegments:2})
    const {position:p,uv}=g.attributes
    for(let i=0;i<p.count;i++)uv.setXY(i,.52-sign*p.getX(i)/2.52,p.getY(i)/2.93)
    textures.mesh(g,textures.material('chiwen',.51),'roof',sign*19.99,31.81,z-.405)
  }
}

function flags({column,quads},z) {
  const cloth=[]
  for(const side of sides)for(let i=0;i<4;i++) {
    const x=side*(36.2+6.22*i)
    column(x,13.05,z,.051,7.85,0xb8b8b3)
    column(x,20.86,z,.084,.16,gold)
    const flutter=(u,v)=>{
      const a=i*1.62+u*6.1-.55*v, t=side===1?.63:.17
      const bow=Math.sin(a)*Math.sqrt(u)
      return [x+u*3.97*Math.cos(t)+.12*bow,20.6-2.75*v-u*(.84+.19*v)+.19*bow,
        z+u*3.97*Math.sin(t)+.4*bow+.13*Math.sin(a*2.23)*u]
    }
    for(let j=0;j<18;j++)for(let k=0;k<5;k++) {
      const l=j/18,r=(j+1)/18,a=k/5,b=(k+1)/5
      cloth.push([flutter(l,b),flutter(r,b),flutter(r,a),flutter(l,a)])
    }
  }
  quads(cloth,0xd6221a,'building')
}

export function gateArchitecture(kit,textures,z) {
  timber(kit,textures,z)
  glazedRoofs(kit,textures,z)
  flags(kit,z+12)
}
