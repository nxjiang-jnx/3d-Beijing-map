import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {waldorfWorld} from './wfWaldorfBounds.js'

// Waldorf Astoria Beijing, Jinyu Hutong. BJ-3 imagery in June and
// December 2025 shows two garden courts north of Xitangzi Hutong, a
// shaded northern loggia, a central plant enclosure and a west pavilion.
// A 29.4 m estimate from the automated building layer would compress the
// ten wide bays and nine levels of guestrooms into the podium. The levels
// below are photographic estimates. Courtyard partitions are inferred.
// https://www.hilton.com/en/hotels/bjswawa-waldorf-astoria-beijing/
// https://s.wsj.net/public/resources/images/AW-AO054_STAYS_J_20140604033922.jpg
// https://www.flyert.com/a-526081-1.html
// https://www.privateupgrades.com/_data/default-hotel_image/24/122288/1479-waldorf-astoria-beijing-primary-day_1400x1400_auto.jpg
// https://images.travelandleisureasia.com/wp-content/uploads/sites/3/2025/03/09201928/Waldorf-Astoria-Beijing-Courtyard.jpg
// https://ak-d.tripcdn.com/images/1mc3d12000egtl1pd5ABE_R_960_660_R5_D.webp
const {PI,cos,sin}=Math
const building='building',roof='roof'
const bronze=0x927350,bronzeDark=0x59483c,black=0x292423,edge=0xc7ac75,light=0xf6dbac
const gold=0xeec98e,glass=0xc1c8c6,slate=0x656868,brick=0x8a8680
const red=0x983a2b,wood=0x60231d,teal=0x397375
const podium=13.38,pitch=3.77,attic=podium+pitch*8,top=attic+4.29

function finishes(shop){
  const windows=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.27,roughness:.22})
  windows.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 waPosition; varying vec2 waUv;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nwaPosition=(modelMatrix*vec4(position,1.)).xyz;waUv=uv;')
    s.fragmentShader='varying vec3 waPosition; varying vec2 waUv;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 nWA=normalize(cross(dFdx(waPosition),dFdy(waPosition)));
      vec3 rayWA=reflect(normalize(waPosition-cameraPosition),nWA);
      vec3 street=waPosition+rayWA*(42./max(.18,max(abs(rayWA.x),abs(rayWA.z))));
      float across=abs(nWA.x)>.71?street.z:street.x;
      float H=rayWA.z>.5?(across<1340.?48.:21.):rayWA.z<-.5?10.:23.;
      vec2 grid=abs(fract(vec2(across/4.6,street.y/4.1))-.5);
      vec3 refl=mix(vec3(.038,.069,.087),vec3(.25,.173,.12),step(.37,max(grid.x,grid.y)));
      refl=mix(refl,vec3(.34,.45,.58),smoothstep(H-.22,H+.25,street.y));
      refl=mix(vec3(.15,.126,.08),refl,smoothstep(-.3,0.,street.y));
      float curtain=smoothstep(.23,.44,abs(waUv.x-.5))*(.88+.12*sin(129.*waUv.x));
      diffuseColor.rgb*=vec3(.047,.059,.075)+refl*.68+curtain*vec3(.113,.075,.057);
    `)
  }
  windows.customProgramCacheKey=()=>'waldorf-bronze-glass'
  shop.material('waGlass',windows)
  const copper=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.41,roughness:.49})
  copper.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 waMetal;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nwaMetal=position;')
    s.fragmentShader='varying vec3 waMetal;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 cellWA=vec2(waMetal.x+waMetal.z,waMetal.y);
      float gWA=fract(sin(dot(floor(cellWA*vec2(9.,1.4)),vec2(29.43,94.89)))*998.1);
      float hair=.038*sin(cellWA.y*90.)*(1.-smoothstep(.01,.08,fwidth(cellWA.y)));
      diffuseColor.rgb*=vec3(.946+.096*gWA+hair);
    `)
  }
  copper.customProgramCacheKey=()=>'waldorf-weathered'
  shop.material('waCopper',copper)
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=256
  const c=canvas.getContext('2d')
  c.fillStyle='white';c.textBaseline='middle';c.textAlign='center'
  c.font='76px Georgia, serif';c.fillText('W A L D O R F   A S T O R I A',512,62,991)
  c.font='74px "Noto Sans CJK SC",sans-serif';c.fillText('北 京 华 尔 道 夫 酒 店',512,194,980)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const letters=shop.material('waType',new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,map,alphaTest:.48,toneMapped:false}))
  letters.addEventListener('dispose',()=>map.dispose())
}

function lettering(shop,x,z,y,w,h,col,chinese=false){
  const a=x-w/2,b=x+w/2,t=chinese?0:.5
  shop.quad('waType',[[a,z,y],[b,z,y],[b,z,y+h],[a,z,y+h]],col,building,[[0,t],[1,t],[1,t+.5],[0,t+.5]])
}
function monogram(shop,x,z,y,w){
  for(const [a,b,c,d] of [[0,7,3.5,0],[3.5,0,7,7],[2.1,7,5.6,0],[5.6,0,9.1,7],[9.8,0,6.3,7],[6.35,3,8.2,3]]){
    const p=(u,v,h)=>[x+(u-4.9)*w/10,z+h,y+v*w/10]
    const off=(s,t)=>[p(a-s,b-t,.05),p(c-s,d-t,.05),p(c+s,d+t,.05),p(a+s,b+t,.05)]
    shop.quad('lit',off(b===d?0:.35,b===d?.27:0),gold)
    shop.quad('metal',off(b===d?0:.25,b===d?.17:0).map(([x,z,h])=>[x,z+.036,h]),black)
  }
}

// s increases rightwards when viewed from outside each face. Outward
// depth allows for projecting reveals without moving the opaque core.
function curtain(shop,x,z,angle,width,count,side){
  const a=cos(angle),b=sin(angle),w=width/count
  const pos=(s,d,h)=>[x+a*s-b*d,z+b*s+a*d,h]
  const south=side==='south',north=side==='north',short=!south&&!north
  function box(s,d,h,w,t,H,c,m='waCopper',kind=building){
    const [u,v]=pos(s,d,h)
    shop.block(m,u,v,h,w,t,H,c,kind,angle)
  }
  function pane(s,d,h,w,H,color){
    shop.band('waGlass',pos(s-w/2,d,h),pos(s+w/2,d,h),H,color)
  }
  for(let j=0;j<count;j++){
    const s=(j+(1-count)/2)*w
    const tint=[glass,0x9fabb9,0xd3cfc6,0xabb5cb,0xbab8be]
    const concealed=side==='west'&&j<5
    if(!concealed){
      pane(s,.18,.18,w-.15,4.36,tint[j%5])
      for(let i=-1;i<=1;i++)box(s+i*w/4,.28,.18,.076,.17,4.39,bronze)
      box(s,.32,4.52,w,.81,.54,bronzeDark)
      pane(s,.16,5.04,w-.21,8.16,0x978870)
      for(const k of [-1,1])box(s+k*w*.21,.36,4.96,.113,.47,8.23,bronze)
      if(!south)box(s,.43,5.13,w-.54,.07,7.71,bronzeDark,'louver')
      for(let i=0;i<10;i++){
        box(s,.51,5.18+i*.814,w-.39,.53,.104,bronze)
        box(s,.78,5.21+i*.814,w-.39,.035,.056,edge)
      }
    }
    for(let k=0;k<8;k++){
      const h=podium+pitch*k
      pane(s,.11,h+.56,w-.36,pitch-.77,tint[(j*3+k*7)%5])
      box(s,.39,h,w-.16,.81,.47,bronzeDark)
      box(s,.58,h+.47,w-.19,1.16,.104,bronze)
      box(s,1.16,h+.51,w-.23,.053,.072,edge)
      box(s,.4,h+pitch-.25,w-.23,.79,.138,bronze)
      for(const r of [-1,1])box(s+r*.416*w,.19,h+.62,.05,.15,pitch-.93,bronzeDark)
      if(short)box(s,.24,h+.61,.05,.16,pitch-.87,bronze)
    }
    pane(s,.16,attic+.12,w-.24,4.09,0x938778)
    for(const r of [-1,1])box(s+r*.185*w,.34,attic,.088,.16,4.1,bronze)
    box(s,.47,attic,w,.89,.32,bronzeDark)
    box(s,.68,attic+1.21,w-.22,.07,.079,edge)
    if(!short){
      const t=north?3.42:2.68
      for(let i=0;i<5;i++)box(s,t*(i+.5)/5,top-.32,w,t*.14,.13,bronze,'waCopper',roof)
      box(s-w/2,t/2,top-.54,.17,t,.62,bronzeDark,'metal',roof)
      box(s,t,top-.44,w,.19,.51,bronze,'waCopper',roof)
    }
  }
  for(let j=0;j<=count;j++){
    const p=w*(j-count/2),chamfer=j===0||j===count
    box(p,.33,.13,chamfer?.58:.39,1.01,top-.12,bronzeDark)
    box(p,.893,.17,chamfer?.27:.106,.18,top-.25,edge)
    if(chamfer&&!short){
      const d=north?3.42:2.68
      box(p,d*.48,.14,.18,d,top-.2,bronze)
      box(p,d,.14,.14,.13,top-.17,edge)
      for(let y=0;y<12;y++)box(p,d/2,1+y*3.9,.22,d,.069,edge)
    }
  }
}
function mainBlock(shop){
  const {block}=shop
  block('metal',0,-22.62,.1,55.6,37.66,top-.1,black)
  curtain(shop,0,-3.79,0,55.6,10,'south')
  curtain(shop,0,-41.45,PI,55.6,10,'north')
  curtain(shop,-27.8,-22.62,PI/2,37.66,6,'west')
  curtain(shop,27.8,-22.62,-PI/2,37.66,6,'east')
  // Low bronze-clad return, solid projecting sign on its glazed base.
  block('waGlass',-31.57,-25.27,.13,7.68,36.52,4.18,glass)
  block('waCopper',-31.57,-25.27,4.32,7.92,36.75,11.98,0x8f735e)
  for(let i=1;i<15;i++)block('metal',-31.57,-6.862,4.32+.81*i,7.91,.085,.029,bronzeDark)
  block('waGlass',-28.45,-6.78,.2,1.23,.15,16.09,0xbbcacd)
  for(let i=0;i<17;i++)block('waCopper',-35.4,-8.1-i*2.04,.2,.21,.15,4.21,bronze)
  block('lit',-35.56,-25.27,4.22,.088,36.5,.112,gold)
  monogram(shop,-32.16,-6.77,12.85,3.91)
  block('metal',-31.57,-25.27,16.32,8.03,36.93,.16,gunMetal)
  for(let j=0;j<5;j++)block('louver',-31.44,-10.48-j*6.49,16.49,4.48,4.44,.3,0x6b635b,roof)
  block('concrete',0,-22.61,top,55.65,37.69,.28,0xc2bcaf,roof)
  block('concrete',-.35,-22.07,top+.26,30.83,21.36,1.75,0x948c81,roof)
  block('concrete',-.35,-27.94,top+2.02,30.89,9.53,1.91,0xcac5b6,roof)
  for(const s of [-1,1]){
    block('metal',s*12.93,-17.8,top+2,5.38,11.98,2.26,0x817c73,roof)
    block('louver',s*12.93,-17.8,top+4.26,5.38,11.98,.14,0xaaa295,roof)
    block('metal',s*27.71,-22.62,top,.28,37.75,.76,bronze,roof)
    block('metal',0,-22.62+s*18.73,top,55.7,.26,.74,bronze,roof)
  }
  for(let i=0;i<5;i++){
    block('louver',-7.6+i*3.8,-17.31,top+2.03,3.54,5.51,1.21,gunMetal,roof)
    block('metal',-7.6+i*3.8,-17.31,top+3.22,2.71,2.71,.22,bronzeDark,roof)
  }
}
const gunMetal=0x413f3d

function entrance(shop){
  const {block,quad}=shop
  const x=9.2
  // Filigree soffit driven by the real canopy grid, with pinpoint lamps
  // recessed behind folded bronze ribs. A single procedural draw call.
  const soffit=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,metalness:.45,roughness:.45})
  soffit.onBeforeCompile=s=>{
    s.vertexShader='varying vec2 holesWA;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nholesWA=uv;')
    s.fragmentShader='varying vec2 holesWA;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
      float dotWA=length(fract(holesWA)-.5);
      float bitWA=step(.56,fract(sin(dot(floor(holesWA),vec2(13.8,44.3)))*3987.1));
      totalEmissiveRadiance+=vec3(1.,.82,.52)*bitWA*(1.-smoothstep(.07,.19,dotWA));
    `)
  }
  soffit.customProgramCacheKey=()=>'wa-perforated'
  shop.material('waSoffit',soffit)
  block('waCopper',x,.69,4.65,31.53,8.62,.69,bronze)
  for(let j=0;j<6;j++){
    const a=x-15.72+5.24*j,b=a+5.24
    quad('waSoffit',[[a,-3.41,4.61],[b,-3.41,4.61],[b,4.84,4.61],[a,4.84,4.61]],0x574132,building,24,36)
    block('waCopper',a,.71,4.23,.29,8.57,1.13,bronzeDark)
    block('waCopper',a+2.62,5.03,4.81,5.11,.062,.42,0xa98b61)
    block('lit',a+2.62,5.08,4.73,4.96,.057,.044,gold)
  }
  block('waCopper',x+15.72,.71,4.23,.29,8.57,1.13,bronzeDark)
  lettering(shop,x,5.01,5.19,14.73,1.79,0x392619)
  lettering(shop,x,5.06,5.22,14.73,1.79,0xffe6b0)
  for(const s of [-1,1]){
    block('waCopper',x+s*4.29,-2.91,.18,.36,1.28,4.43,edge)
    block('waCopper',x+s*1.56,-2.89,.19,.112,.74,3.76,edge)
    block('louver',x+s*3.13,-2.93,3.29,2.21,.29,.79,bronze)
    block('waCopper',x+s*.134,-2.48,1.08,.067,.122,1.45,gold)
    block('granite',x+s*5.45,-1.21,.2,.88,.92,1.05,bronzeDark)
    block('plain',x+s*5.45,-1.21,1.23,.76,.84,.71,0x4c6641,'green')
    block('waGlass',x+s*3.12,-2.75,.21,2.63,.29,3.12,0xe2c796)
  }
  block('waGlass',x,-2.85,.18,3.09,.12,3.73,glass)
  block('waCopper',x,-2.55,3.85,8.63,.63,.28,bronze)
  block('lit',x,-2.22,3.85,8.16,.046,.064,light)
  // The marked drop-off sits on the drive from the east side lane.
  block('granite',-1.67,4.79,.095,61.9,14.99,.065,0xbeb5a4,'ground')
  for(let i=0;i<12;i++)block('granite',-31.04+i*5.1,4.8,.16,.29,14.97,.024,0x6f685f,'ground')
  for(const z of [-.29,1.23,8.9,10.3])block('granite',-1.67,z,.16,61.9,.29,.024,0x6f685f,'ground')
  for(let j=0;j<6;j++)block('waCopper',-33.39+j*4.03,8.37,.2,.12,.12,10.1,edge)
  block('granite',-22.1,10.27,.18,24.21,.73,1.03,bronze)
  lettering(shop,-27.7,10.66,.31,9,.82,black)
  lettering(shop,-16.69,10.66,.31,9,.82,black,true)
}
function court(shop){
  const {quad,band,block}=shop
  function lantern(x,z){
    const rings=[[2.12,.037],[2.29,.037],[2.34,.087],[2.37,.145],[2.44,.189],
      [2.55,.272],[2.72,.304],[2.85,.266],[2.95,.201],[3.01,.124],[3.06,.113]]
    for(let j=0;j<12;j++){
      const p=(n,i,dr=0)=>{
        const [y,r]=rings[i],t=n*PI/6
        return [x+(r+dr)*cos(t),z+(r+dr)*sin(t),y]
      }
      for(let i=0;i<rings.length-1;i++){
        quad('lit',[p(j,i),p(j+1,i),p(j+1,i+1),p(j,i+1)],i<3||i>8?0xe4a733:0xc92817)
        if(i>=3)quad('waCopper',[p(j,i,.004),p(j+.084,i,.004),p(j+.084,i+1,.004),p(j,i+1,.004)],0xe88645)
      }
    }
    block('waCopper',x,z,3.01,.039,.04,.44,edge)
  }
  function shrub(x,z,y,w,h){
    const ring=(i,t)=>{
      const a=i*PI/5,r=w*(.3+.7*sin(t*PI*.93))*(1+.104*sin(7*i+1.49*t))
      return [x+r*cos(a),z+r*sin(a),y+t*h]
    }
    for(let j=0;j<10;j++){
      for(let i=0;i<4;i++)quad('plain',[ring(j,i/4),ring(j+1,i/4),ring(j+1,(i+1)/4),ring(j,(i+1)/4)],
        [0x34482f,0x486338,0x3c593d,0x586f45][(i*3+j)%4],'green')
      shop.face('plain',[ring(j,1),ring(j+1,1),[x,z,y+h*1.065]],0x536d40,'green')
    }
  }
  // The northern range has two timber storeys. Return wings are lower
  // and the paired grey walls separate each private courtyard from the lane.
  function hall(x,z,w,d,levels,angle=0,gate=false){
    const a=cos(angle),b=sin(angle)
    const point=(u,v,y)=>[x+a*u-b*v,z+b*u+a*v,y]
    const box=(u,v,h,W,D,H,c,m='plain',kind=building)=>{
      const [xx,zz]=point(u,v,h)
      block(m,xx,zz,h,W,D,H,c,kind,angle)
    }
    const H=.49+levels*3.45
    box(0,0,.12,w+.52,d+.52,.37,brick,'stone')
    box(0,-.34,.49,w,d-.68,H-.49,gate?wood:0x777775,'stone')
    box(0,d/2-.65,.43,w,.14,H-.43,wood)
    const n=gate?1:Math.max(3,Math.round(w/3.28))
    for(let l=0;l<levels;l++){
      const h=.49+l*3.45
      for(let j=0;j<n;j++){
        const u=w*((j+.5)/n-.5),s=w/n
        box(u-s/2,d/2-.02,h,.23,.28,3.32,red)
        box(u-s/2,d/2-.02,h,.39,.42,.23,slate,'stone')
        box(u-s/2,d/2-.04,h+2.88,.71,.56,.27,teal)
        box(u-s/2,d/2-.04,h+3.12,.92,.68,.17,wood)
        box(u,d/2-.53,h+.23,s-.21,.08,2.64,gate?0x341d1d:0xb78b60,'waGlass')
        for(let i=0;i<7;i++)box(u+s*(i-3)*.118,d/2-.47,h+.18,i%3?.04:.119,.08,2.67,wood)
        for(const y of [.24,.71,2.28,2.64,2.78])box(u,d/2-.45,h+y,s-.18,.14,.081,red)
        if(!gate)for(const p of [-1,0,1]){
          const X=u+s*p*.24
          for(const side of [-1,1]){
            box(X+side*s*.092,d/2-.39,h+2.35,.028,.069,.36,edge)
            box(X+side*s*.052,d/2-.39,h+2.438,.025,.073,.18,bronze)
            box(X,d/2-.39,h+2.51+side*.131,s*.183,.071,.034,bronze)
          }
        }
        if(l){
          for(const y of [.11,.32,.99])box(u,d/2+.02,h+y,s,.18,.102,red)
          for(let i=0;i<8;i++)box(u+s*(i/8-.46),d/2+.025,h+.26,.068,.089,.71,wood)
        }
      }
      box(w/2,d/2-.02,h,.235,.28,3.32,red)
      box(0,d/2,h+3.13,w+.16,.39,.32,red)
      box(0,d/2+.21,h+3.24,w,.04,.064,edge)
      if(l)box(0,d/2-.07,h-.06,w,.97,.21,bronzeDark)
    }
    for(const sign of [-1,1]){
      box(sign*w/2,0,.51,.29,d+.39,H-.52,brick,'stone')
      const extent=d/2+.88
      const pt=(u,t,dy=0)=>point(u,sign*extent*(1-t),H+.15+(1.31*t+.69*t*t)*d/6.2+
        .38*(1-t)*Math.pow(Math.abs(u)/(w/2+.54),8)+dy)
      const n=Math.ceil(w/.235)
      for(let i=0;i<n;i++){
        const u=(w+1.08)*(i/n-.5),v=u+(w+1.08)/n
        for(let j=0;j<4;j++){
          const t=j/4,q=(j+1)/4
          quad('ceramic',[pt(u,t),pt(v,t),pt(v,q),pt(u,q)],i%2?slate:0x686c6b,roof)
          quad('ceramic',[pt(u,t,.066),pt(u+.086,t,.066),pt(u+.086,q,.066),pt(u,q,.066)],0x91958f,roof)
        }
        band('ceramic',pt(u,0,-.17),pt(v,0,-.17),.2,slate,roof)
        box(u,sign*(extent-.48),H-.09,.14,.91,.13,teal,'plain',roof)
      }
      for(let j=0;j<4;j++){
        const t=j/4,q=(j+1)/4
        for(const side of [-1,1]){
          const u=side*w/2,p=pt(u,t),r=pt(u,q)
          quad('stone',[p,r,[r[0],r[1],H-.08],[p[0],p[1],H-.08]],brick)
        }
      }
    }
    box(0,0,H+.09+2*d/6.2,w+1.42,.39,.33,slate,'ceramic',roof)
    if(gate){
      for(const s of [-1,1]){
        box(3.04*s,d/2+.006,.28,2.09,.47,3.18,0x97938b,'stone')
        box(3.04*s,d/2+.034,.21,2.13,.55,.34,0x605c56,'granite')
        box(1.97*s,d/2+.17,.47,.208,.29,3.36,red)
        box(1.436*s,d/2-.25,.48,.81,.15,2.63,red)
        box(1.436*s,d/2-.156,.51,.704,.043,2.56,wood)
        for(const t of [-1,1])box(1.436*s+t*.347,d/2-.12,.53,.014,.02,2.54,gold)
        for(const h of [.6,1.25,1.41,1.82,1.95,3.04])box(1.436*s,d/2-.12,h,.711,.022,.022,gold)
        box(1.06*s,d/2+.018,.49,.28,.43,.63,0xb9b3a9,'granite')
        box(1.06*s,d/2+.018,1.12,.24,.32,.131,0xd1c9b8,'granite')
        box(1.84*s,d/2+.18,3.48,.48,.55,.44,teal)
        for(const H of [3.46,3.58,3.72,3.84])box(1.84*s,d/2+.47,H,.52,.051,.024,gold)
        lantern(x+1.19*s,z+d/2+.23)
      }
      for(let i=0;i<5;i++){
        const X=(i-2)*.36
        box(X,d/2-.359,.51,.039,.109,2.51,wood)
        for(let j=0;j<5;j++)for(const q of [-1,1]){
          const h=1.21+.331*j
          box(X+q*.098,d/2-.306,h,.029,.042,.21,wood)
          box(X,d/2-.306,h+.09+q*.098,.198,.042,.03,wood)
        }
      }
      box(2.99,d/2+.29,1.81,.84,.125,1.02,bronzeDark)
      monogram(shop,x+2.99,z+d/2+.34,2.21,.47)
      lettering(shop,x+2.99,z+d/2+.36,1.96,.79,.166,light)
      for(let i=0;i<3;i++)box(0,d/2+1.12-.34*i,.13+.116*i,4.25-.12*i,.45,.13,0xbab4a9,'stone')
    }
  }
  block('granite',24.4,-72.69,.08,63.19,25.66,.094,0x969086,'ground')
  for(const x of [8.5,40.1]){
    hall(x,-81.8,29.71,6.36,2)
    hall(x,-62.64,28.81,4.97,1,PI)
    hall(x,-59.69,8.21,3.31,1,0,true)
    for(const s of [-1,1]){
      hall(x+s*12.16,-71.72,12.37,5.2,1,s*PI/2)
      block('plain',x+s*5.23,-73.49,.18,6.15,6.45,.085,0x627342,'green')
      block('granite',x+s*5.23,-67.29,.19,3.07,1.64,.37,brick)
      shrub(x+s*5.23,-67.29,.56,.67,.94)
      shrub(x+s*5.33,-67.29,1.13,.46,.81)
    }
    for(let i=0;i<3;i++)block('stone',x,-77.2-.43*i,.19+i*.13,5.11,.56,.132,0xb9b2a6)
  }
  for(const s of [-1,1])block('stone',24.34+s*31.46,-72.6,.18,.38,25.66,3.24,brick)
}
export function buildWfWaldorf(ctx){
  const shop=apmShop(ctx,waldorfWorld)
  finishes(shop)
  mainBlock(shop)
  entrance(shop)
  court(shop)
  shop.finish()
}
