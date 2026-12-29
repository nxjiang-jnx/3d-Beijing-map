import {workshop} from './palaceSurface.js'
import {blueRoofs} from './templeRoof.js'
import {altar} from './templeAltar.js'

// Beijing Tiantan, Hall of Prayer for Good Harvests. Diam. 32.72 m, total
// 38 m. Only the outer twelve column bays are visible in this exterior.
// https://zh.wikipedia.org/wiki/北京天坛#祈年殿
// https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_20160323_01.jpg
// https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_-_Hall_of_Prayer_for_Good_Harvests_03.jpg
// Dimensions between control points are estimates from the two views.
// The palace workshop uses east, north, height. Angle 0 faces south.
const tau=2*Math.PI
const vermilion=0xac4433, dark=0x562726, brass=0xf0bd61, beam=0x80382e
const blue=0x142d78, wood=0x8f372c
const sides=[-1,1]

function circular(shop,floor){
  const point=(a,r,h)=>[r*Math.sin(a),-r*Math.cos(a),h+floor]
  function frame(a){
    const s=Math.sin(a),c=Math.cos(a)
    return (x,r,h)=>[x*c+r*s,x*s-r*c,h+floor]
  }
  // Sweep a radial section. Each eave, masonry course, and shaft collar
  // closes on itself with a complete material repeat.
  function turn(id,col,section,repeat=1,kind='building',count=144){
    // Map the tall dado by height so its field has the same scale as
    // the narrower stone courses on either side.
    const rise=section.at(-1)[1]-section[0][1]
    const rows=section.map(([r,h],j)=>{
      const v=id==='base'&&rise>1?(h-section[0][1])/rise:j/(section.length-1)
      return Array.from({length:count+1},(_,i)=>[point(tau*i/count,r,h),repeat*i/count,v])
    })
    shop.grid(id,rows,col,kind)
  }
  function block(p,x,r,h,w,d,height,col,kind='building'){
    const corner=(u,v)=>p(x+u*w/2,r+v*d/2,h)
    const a=[corner(-1,1),corner(1,1),corner(1,-1),corner(-1,-1)]
    const b=a.map(([x,n,y])=>[x,n,y+height])
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      shop.quad('plain',[a[i],a[j],b[j],b[i]],col,kind)
    }
    shop.quad('plain',b,col,kind)
    shop.quad('plain',a.reverse(),col,kind)
  }
  return {...shop,point,frame,block,turn,workshop:shop}
}

// The joinery is set back from the line of red columns. Within each bay
// a row of three transoms sits above a wider central pair of door leaves.
function joinery({turn,quad,drum,frame,block}){
  const r=13.83, d=r*Math.cos(tau/24),half=r*Math.sin(tau/24)
  turn('base',0xf7f2ea,[[14.54,-.03],[14.54,.13],[14.41,.19],[14.41,.27],[13.24,.27]],24)
  turn('plain',0x211618,[[12.45,.04],[12.45,5.55],[.01,5.55]])
  for(let i=0;i<12;i++){
    const p=frame(tau*i/12)
    const face=(id,x,h,w,H,z,color)=>quad(id,[
      p(x-w/2,z,h),p(x+w/2,z,h),p(x+w/2,z,h+H),p(x-w/2,z,h+H)
    ],color,'building',w/1.086,H/3.258)
    const [x,n,y]=p(half,d,.26)
    drum('base',x,n,y,.56,.56,.22,0xffffff,'building',20)
    drum('base',x,n,y+.22,.515,.427,.13,0xd7d1c6,'building',20)
    drum('plain',x,n,y+.35,.431,.383,4.45,vermilion,'building',24)
    const aperture=(x,z,h,w,H)=>{
      face('lattice',x,h,w,H,z,0xfadeca)
      for(const s of sides){
        block(p,x+s*w/2,z+.032,h-.048,.06,.06,H+.09,brass)
        block(p,x,z+.032,h+H*(1+s)/2-.032,w,.062,.064,brass)
        for(const t of sides)face('plain',x+t*(w/2-.057),h+H*(1+s)/2-s*.06,.13,.128,z+.05,brass)
      }
    }
    block(p,0,d+.036,3.96,2*half,.39,1.18,wood)
    for(let j=-1;j<=1;j++)aperture(j*1.99,d+.242,4.135,1.67,.79)
    block(p,0,d+.079,.26,2*half,.4,.17,beam)
    block(p,0,d+.13,3.91,2*half,.29,.15,beam)
    for(const s of sides){
      // Side lights and raised lower panels.
      block(p,s*2.23,d+.05,.414,1.985,.33,3.5,wood)
      aperture(s*2.16,d+.246,1.48,1.24,2.22)
      block(p,s*2.16,d+.24,.54,1.39,.07,.735,dark)
      block(p,s*2.16,d+.289,.593,1.27,.08,.63,vermilion)
      block(p,s*1.211,d+.1,.39,.20,.53,3.58,beam)
      if(i===0||i===1||i===11||i===6){
        // Open front and rear bays. The dark screen closes the unmodelled interior.
        face('plain',s*.56,.43,1.14,3.5,d-.69,0x170f0f)
        block(p,s*1.049,d-.3,.43,.134,1.03,3.48,dark)
        block(p,s*.943,d-.207,.87,.075,.083,1.58,0xb7833c)
      }else{
        block(p,s*.565,d+.03,.43,1.11,.34,3.48,wood)
        aperture(s*.565,d+.226,1.47,.817,2.24)
        block(p,s*.565,d+.2,.61,.85,.09,.61,beam)
      }
    }
  }
  // Two registers of painted architraves, projecting pilasters and fillets.
  turn('plain',0x36372e,[[13.08,5.048],[14.23,5.048],[14.23,5.109],[13.97,5.122]])
  for(const [id,y,h,radius] of [['tieLower',5.06,.69,13.97],['tie',6.03,.912,14.02]]){
    turn(id,0xb3e6ff,[[radius,y],[radius,y+h]],24)
  }
  turn('gateTie',0xffdc92,[[13.98,5.74],[14.03,5.76],[14.03,6.04]],24)
  for(let j=0;j<12;j++){
    const p=frame((j+.5)*tau/12)
    block(p,0,14,5.035,.624,.24,1.932,0x234956)
    quad('cuff',[p(-.273,14.135,5.055),p(.273,14.135,5.055),
      p(.273,14.135,6.95),p(-.273,14.135,6.95)],0xaddafa)
    block(p,0,14.194,5.68,.197,.154,.355,brass)
  }
}

// Hand-drawn centre lines in a 100-unit square. The glyphs stand proud of
// the blue board, including the short bevels at the ends of the gold strokes.
const inscription=[
  [[[14,6],[25,16]],[[5,25],[32,23],[20,44],[3,60]],[[20,42],[20,91]],
   [[23,44],[36,54]],[[83,8],[47,18],[47,46],[43,68],[33,87]],
   [[46,39],[93,36]],[[71,39],[71,92]]],
  [[[29,5],[20,23],[7,39]],[[23,21],[86,18]],[[24,44],[79,42]],
   [[25,44],[25,65]],[[5,67],[94,63]],[[55,21],[55,94]]],
  [[[13,12],[48,10],[47,25],[13,26]],[[13,11],[13,52],[9,74],[4,90]],
   [[15,44],[48,43]],[[25,31],[25,61]],[[40,30],[40,60]],[[14,62],[51,60]],
   [[26,69],[14,85]],[[38,68],[48,80]],[[52,41],[61,30],[62,12],[80,10],[80,31],[93,31]],
   [[54,49],[86,46],[80,63],[69,77],[50,91]],[[58,54],[68,69],[82,82],[95,88]]],
]
function plaque({frame,block,quad,grid}){
  const p=frame(0),r=9.57
  block(p,0,r,15.79,3.46,.42,4.67,dark)
  block(p,0,r+.214,15.956,2.67,.142,4.36,blue)
  // Moulded and chased frame with a spreading crest. The lettering is
  // separate solid work so the sign remains legible from an oblique angle.
  for(const s of sides){
    for(const [x,w] of [[1.51,.54],[1.215,.063],[1.806,.089]])
      block(p,s*x,r+.235,15.78,w,.275,4.75,brass)
    const h=s<0?15.78:19.936,w=s<0?3.62:4.18
    block(p,0,r+.291,h,w,.255,.577,brass)
    for(const [width,height,x,y] of [[.54,4.7,1.51*s,15.8],[w,.56,0,h]]){
      grid('bronze',Array.from({length:Math.round(12*height)+1},(_,j)=>{
        const v=j/Math.round(12*height)
        return Array.from({length:Math.round(12*width)+1},(_,i)=>{
          const u=i/Math.round(12*width)
          const relief=.027*Math.sin(u*width*14+v*height*12)+.032*Math.cos(v*height*13-u*width*15)
          const scallop=(width>height?1:.35)*.047*Math.sin(24*u*width+11*v*height)
          return [p(x+(u-.5)*width+scallop,r+.49+relief,y+v*height+scallop),
            .48+.198*Math.sin(u*width*8+3*v),.50+.236*Math.cos(v*height*9+2*u)]
        })
      }),0xffdd93)
    }
    block(p,0,r+.395,h-.038,w+.046,.117,.077,brass)
    block(p,0,r+.395,h+.538,w+.046,.117,.077,brass)
  }
  inscription.forEach((glyph,k)=>{
    for(const line of glyph)for(let j=1;j<line.length;j++){
      const [x,y]=line[j-1],[u,v]=line[j],dx=u-x,dy=v-y,l=Math.hypot(dx,dy)
      const sample=(a,b,side,depth,end)=>p((a-50+side*dy/l+end*dx/l)*.0087,
        r+depth,19.745-k*1.096-(b-side*dx/l+end*dy/l)*.0087)
      const left=sample(x,y,-3.88,.356,-1),right=sample(x,y,3.88,.356,-1)
      const L=sample(u,v,-3.88,.356,2),R=sample(u,v,3.88,.356,2)
      const top=sample(x,y,0,.408,-3),end=sample(u,v,0,.408,3)
      quad('plain',[left,top,end,L],0xffd46a)
      quad('plain',[top,right,R,end],0xffe79a)
    }
  })
}

export async function prayerHall(ctx,[ox,oz],axis){
  const first=ctx.group.children.length
  const shop=await workshop(ctx,ox,oz,Math.cos(axis),-Math.sin(axis))
  const temple=circular(shop,8.5)
  altar(temple)
  joinery(temple)
  blueRoofs(temple)
  plaque(temple)
  await shop.finish()
  for(const mesh of ctx.group.children.slice(first)){
    mesh.name=mesh.name.replace('紫禁城','天坛 · 祈年殿')
    const mat=mesh.material
    if(mesh.name.includes(' · bronze-')){
      mat.roughness=.3
      mat.metalness=.49
      mat.bumpScale=.058
    }
    if(mesh.name.includes(' · ridge-')||mesh.name.includes(' · endTile-')){
      const gold=mesh.name.includes(' · ridge-')
      mat.roughness=gold?.213:.32
      mat.metalness=gold?.69:0
      mat.bumpScale=.014
      mat.customProgramCacheKey=()=>gold?'tiantan-copper':'tiantan-eave'
      mat.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',gold?
          'diffuseColor.rgb*=.978+texture2D(map,vMapUv).r*.062;':
          'diffuseColor.rgb*=.26+texture2D(map,vMapUv).r*1.69;')
      }
    }
    if(mesh.name.includes(' · glaze-')){
      // Leave the palace's ochre glaze untouched. Transfer only its
      // surface roughness and tile joints onto the blue ceramic courses.
      mat.roughness=.286
      mat.bumpScale=.024
      mat.customProgramCacheKey=()=> 'tiantan-glaze'
      mat.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
          vec2 tile=vMapUv*vec2(8.,4.);
          float grain=texture2D(map,vMapUv).g;
          vec2 footprint=fwidth(tile);
          float lap=abs(fract(tile.y+.5)-.5);
          float seam=(1.-smoothstep(.01,.051+footprint.y,lap))*
                     (1.-smoothstep(.09,.75,footprint.y));
          diffuseColor.rgb*=.75+grain*.68-seam*.25;
        `)
      }
    }
  }
}
