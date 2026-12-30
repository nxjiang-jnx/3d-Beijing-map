import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {eastPlans,wardLightwell} from './wfEastBounds.js'
import {masonry as brickWing,hipped,line,winding,equipment} from './wfUnion.js'

// 校尉胡同 and the older wards south of the circular west entrance.
// https://www.pumch.cn/Uploads/Picture/2025/02/26/u67be6a80afd1d.jpg
// https://commons.wikimedia.org/wiki/File:Old_building_of_Peking_Union_Medical_College_Hospital_(20180821142741).jpg
// https://commons.wikimedia.org/wiki/File:Peking_Union_4.jpg
// https://commons.wikimedia.org/wiki/File:Peking_Union_6.jpg
// https://www.openstreetmap.org/way/1303004691
// https://www.openstreetmap.org/way/476128782
// https://www.openstreetmap.org/way/476128783
// https://www.openstreetmap.org/way/476128784
// The inner facades, service yards and heights without surveyed levels
// are estimates. Exterior windows use a common module across the old wings.
const {PI}=Math
const long=PI/2+.046,cross=.046,roof='roof',ground='ground'
const ash=0x969189,cream=0xd3cebe,metal=0xa9afaa,iron=0x3d5b53,slate=0x6c6864
const stone=0xb0a695,tile=0x496f59,green=0x677e4c,pale=0xe0dacd,red=0x953d30
const greyTiles=[0x8c9092,0x939797,0x858d92,0x919798]

function westEntrance(s){
  // The light paving and open iron gates occupy #206 and #207. The
  // circular paving is part of the connected northern campus model.
  const canvas=document.createElement('canvas')
  canvas.width=640;canvas.height=128
  const text=canvas.getContext('2d')
  text.fillStyle='#a17c3e'
  text.fillRect(0,0,640,128)
  text.fillStyle='#233766'
  text.fillRect(9,8,622,112)
  text.font='bold 87px "Noto Serif CJK SC",serif'
  text.textBaseline='middle'
  text.textAlign='center'
  text.fillStyle='#ffda80'
  text.fillText('北京協和醫院',320,66,567)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  s.material('wardPlaque',new T.MeshBasicMaterial({map,side:T.DoubleSide}))
  const front=line(s,[237.1,282.2],[235,329.4],-1)
  const {box,pane}=front
  const mid=21.4
  for(let j=0;j<12;j++){
    const d=7.28-j*.31
    box('granite',mid,1.33+d*.5,.2+j*.159,9.1-j*.16,d,.16,cream,ground)
    if(j%3===0)for(const side of [-1,1])
      box('stone',mid+side*(4.74-j*.08),1.34+d,.21+j*.159,.48,.52,1.01,cream)
  }
  box('stone',mid,.74,.22,17.6,1.63,1.97,cream)
  box('stone',mid,.31,1.57,6.62,.81,4.83,ash)
  for(const side of [-1,1]){
    pane('darkGlass',mid+side*.89,.81,2.16,1.72,3.61,0xf6ebd7)
    box('ceramic',mid+side*2.82,3.17,2.12,.41,.45,3.88,red)
    box('stone',mid+side*2.82,3.17,2.09,.66,.65,.49,cream)
    for(let j=0;j<4;j++)box('ceramic',mid+side*2.82,3.17,5.31+.18*j,.58+.26*j,.62+.24*j,.17,j%2?tile:red)
  }
  box('ceramic',mid,2.12,5.84,7.41,4.36,.38,iron)
  box('ceramic',mid,4.35,5.16,4.48,.29,.92,0x363e53)
  s.face('wardPlaque',[front.p(mid-2.21,4.52,5.19),front.p(mid+2.21,4.52,5.19),
    front.p(mid+2.21,4.52,6.08),front.p(mid-2.21,4.52,6.08)])
  for(const t of [-1,1]){
    const u=mid+t*6.52
    box('stone',u,4.55,.19,5.28,6.51,1.96,ash,ground)
    box('stone',u,4.54,2.15,5.44,6.73,.21,cream,ground)
    box('plain',u,4.5,2.36,4.97,5.88,.51,green,'green')
    for(let i=0;i<6;i++)box('stone',u+(i-2.5)*1.04,7.63,2.29,.29,.29,1.11,pale)
    for(const y of [2.46,3.07])box('stone',u,7.63,y,5.64,.18,.14,pale)
    box('metal',u,7.86,2.35,.095,.093,10.94,metal)
  }
  hipped(s,...front.p(mid,2.05,6.2),8.93,5.68,1.58,long)
  for(const side of [-1,1]){
    const u=mid+side*10.66
    box('stone',u,1.21,5.08,12.43,2.61,.19,ash)
    hipped(s,...front.p(u,1.18,5.27),12.64,3.15,1.06,long)
  }
  // Facing Xiaowei Hutong, the two flanking buildings leave the main
  // doorway on axis with the stairs. Keep the gate openwork.
  const gate=line(s,[209.85,287.43],[208.38,318.9],-1)
  for(const u of [1.3,8.33,12.36,18.64,22.67,30.24]){
    gate.box('stone',u,0,.18,.96,.89,3.49,ash,'wall')
    for(let i=0;i<3;i++)
      gate.box('stone',u,0,3.67+i*.21,1.27-.27*i,1.22-.26*i,.21,cream,'wall')
    gate.box('granite',u,0,.2,1.04,1.02,.61,cream,'wall')
    for(let j=0;j<3;j++)gate.box('stone',u,0,4.29+.17*j,.56-.071*j,.56-.071*j,.17,ash,'wall')
    gate.box('metal',u,.51,2.32,.23,.18,.63,iron,'wall')
    gate.box('lit',u,.74,2.55,.27,.28,.43,0xefe1bc,'wall')
    for(const h of [2.51,2.95])gate.box('metal',u,.74,h,.39,.39,.083,iron,'wall')
    for(const d of [-1,1])gate.box('metal',u+d*.15,.89,2.55,.036,.071,.46,iron,'wall')
    gate.box('metal',u,.74,3.03,.23,.27,.09,iron,'wall')
  }
  for(const [u,v] of [[1.78,7.84],[23.15,29.76]]){
    gate.box('stone',(u+v)/2,-.14,.18,v-u,.68,3.16,ash,'wall')
    hipped(s,...gate.p((u+v)/2,-.55,3.37),v-u+.88,2.91,1.32,long)
  }
  for(const [u,v] of [[8.81,11.88],[12.84,18.16],[19.12,22.19]]){
    const n=Math.round((v-u)/.21)
    for(let i=0;i<=n;i++)gate.box('metal',u+i*(v-u)/n,0,.39,.046,.063,2.74,iron,'wall')
    for(const h of [.42,.69,2.72,3.05])gate.box('metal',(u+v)/2,.06,h,v-u,.085,.067,iron,'wall')
    for(let i=0;i<n;i++)for(const t of [-1,1]){
      const a=u+i*(v-u)/n,b=a+(v-u)/n
      s.band('metal',gate.p(a,.08,2.88-.125*t),gate.p(b,.08,2.88+.125*t),.043,iron,'wall')
    }
  }
}

function wards(s){
  // The offset parallel ends of 7 and 8 narrow at their southern ends.
  // The strip under their north gallery contains an open lightwell.
  for(const [id,h,n] of [[301,16.34,4],[209,14.04,3],[208,14.59,3],
                       [298,17.21,4],[299,17.36,4],[110,17.36,4]])
    brickWing(s,id,h,n,eastPlans[id],id===301?[wardLightwell]:[])
  for(const [x,z,h,w,d,r,a] of [
    [244.41,306.12,16.34,49.23,18.72,4.57,long],
    [284.81,308.95,16.34,57.35,19.59,4.31,cross],
    [324.01,309.76,16.34,48.12,18.67,4.54,long],
    [263.8,341.07,16.34,41.35,18.56,4.34,long],
    [300.94,342.72,16.34,41.27,18.19,4.35,long],
    [262.3,368.81,16.39,30.88,14.02,3.37,long],
    [299.39,370.56,16.39,30.91,13.84,3.37,long],
    [283.37,331.51,16.34,21.93,5.38,1.21,cross],
    [221.11,327.11,14.04,26.14,17.22,4.19,cross],
    [220.17,348.38,14.04,43.41,18.13,4.11,long],
    [216.44,373.49,14.04,19.61,9.38,2.13,long],
    [218.01,398.61,14.04,32.43,17.31,3.83,long],
    [227.63,393.07,14.08,25.26,17.33,3.82,cross],
    [277.37,414.77,17.21,46.88,20.09,4.94,cross],
    [244.47,440.17,17.36,37.65,19.45,4.69,long],
    [307.94,443.21,17.36,37.84,19.47,4.69,long]])
    hipped(s,x,z,h,w,d,r,a)
  hipped(s,240.77,347.25,14.59,36.66,12.68,3.13,long,greyTiles)
  // Arc-shaped low passages join both wings of the southern quadrangle.
  for(const id of [300,297]){
    const r=eastPlans[id]
    s.extrude('stone',r,3.59,.51,ash)
    s.cap('ceramic',r,4.12,tile)
    s.cap('paver',r,.29,stone,ground)
    for(const i of [0,2,4,6,8,10,12,14,16]){
      const [x,z]=r[i]
      s.block('stone',x,z,.27,.39,.39,3.33,ash)
      s.block('stone',x,z,.27,.62,.62,.52,cream)
    }
  }
  s.block('paver',276.46,442.06,.12,44.11,32.75,.083,0xbaafa0,ground,cross)
  for(const [w,d] of [[43.41,6.84],[7.41,32.88]])
    s.block('granite',276.47,442.13,w>10?.21:.23,w,d,.017,pale,ground,cross)
  for(const [x,z] of [[262.36,432.11],[289.78,433.37],[261.37,450.11],[288.81,451.39]]){
    s.block('stone',x,z,.22,10.41,8.11,.39,stone,ground,cross)
    s.block('plain',x,z,.62,9.78,7.52,.28,green,'green',cross)
  }
  westEntrance(s)
}

function lowBlock(s,id,h,floors,base,top=0xb5aea3,outline=eastPlans[id]){
  const dir=winding(outline)
  s.extrude('stone',outline,.13,h-.15,base)
  s.cap('concrete',outline,h,top)
  for(let i=0;i<outline.length;i++){
    const a=outline[i],b=outline[(i+1)%outline.length]
    const {l,box,pane}=line(s,a,b,dir)
    box('stone',l*.5,0,h-.02,l,.27,.41,base,roof)
    if(l<3.34)continue
    const shop=id===274||id===266||id===268
    const galleries=id===117||id===219
    const palace=id===116,annex=id===217||id===281
    const axis=Math.abs(a[0]-b[0])>Math.abs(a[1]-b[1])
    const width=palace?4.07:annex?3.14:galleries?3.64:shop?4.16:h<7?3.89:3.37
    const n=Math.max(1,Math.round(l/width)),pitch=l/n
    const glazed=(id===272&&i===0)||(id===273&&i===2)||(id===274&&i===3)
    if(glazed){
      const bay=l*.31
      box('anodized',bay,.26,.24,4.24,.79,h-.31,0x51595a)
      for(let k=0;k<floors;k++){
        pane('glass',bay,.71,.68+k*(h-.7)/floors,3.98,(h-.7)/floors-.39,0xc5deee)
        box('metal',bay,.81,.38+k*(h-.7)/floors,4.19,.23,.23,metal)
      }
      for(let j=-1;j<=1;j++)box('metal',bay+j*1.27,.81,.33,.097,.19,h-.62,cream)
    }
    if(palace){
      for(let j=0;j<=n;j++)
        box('stone',j*pitch,.24,.46,.42,.63,h-.57,j===0||j===n?0xa36e58:0xc79c7f)
      for(const [y,d] of [[4.09,1.36],[h-3.57,.86],[h-.32,1.14]])
        box('granite',l*.5,.26,y,l+.83,d,.46,cream)
    }
    if(id===117||annex||shop){
      box('stone',l*.5,.31,h-.73,l+.42,.95,.38,id===117?0xd4dbd1:cream)
      box('anodized',l*.5,.34,h-.96,l+.41,.77,.23,id===117?iron:slate)
    }
    if(id===219&&axis){
      box('stone',l*.5,.12,h-.51,l+.54,.67,.42,0xa09b8e)
      for(let j=0;j<5;j++)box('stone',l*(j+.5)/5,.71,.34,1.67,1.68,h-.53,0xc7b398)
    }
    box('granite',l*.5,.048,.16,l,.23,.63,slate)
    for(let k=0;k<floors;k++){
      const y=1.1+k*(h-.79)/floors,H=Math.min(2.33,(h-.79)/floors-1.28)
      if(k&&galleries&&axis){
        box('concrete',l*.5,.4,y-.94,l,1.09,.21,id===117?pale:stone)
        if(id===219){
          box('stone',l*.5,.88,y-.72,l,.13,.66,0xb4a68e)
          box('metal',l*.5,.92,y+.14,l,.082,.083,iron)
        }
      }else if(k&&palace){
        box('stone',l*.5,.13,y-.95,l,.39,.26,0xb78168)
      }else if(k&&!annex&&id!==273)box('stone',l*.5,.057,y-.94,l,.27,.22,cream)
      for(let j=0;j<n;j++){
        const u=(j+.5)*pitch,w=pitch*(palace?.71:annex?.54:galleries?.79:shop?.68:.61)
        if(glazed&&Math.abs(u-l*.31)<2.24)continue
        if(!k&&shop&&l>10&&i%2===0){
          box('granite',u,.17,.18,pitch-.13,.43,3.29,0x645349)
          pane('glass',u,.45,.35,pitch-.34,2.56,0xf3ddd4)
          box('anodized',u,.64,2.88,pitch-.16,1.37,.39,id===274?0x845946:iron)
          for(const t of [-1,1])pane('metal',u+t*.16*pitch,.49,.37,.074,2.46,cream)
          continue
        }
        if((id===219||id===217)&&!axis&&k>0&&j!==Math.floor(n/2))continue
        if(!k&&i%2===0&&j===Math.floor(n*.44)&&l>8){
          box('granite',u,.24,.18,w+.45,.54,2.96,slate)
          pane('darkGlass',u,.53,.28,w,2.56,0xd8ddda)
          box('anodized',u,.68,.28,.073,.13,2.6,metal)
          box('stone',u,.71,3.07,w+1.08,1.73,.24,cream)
        }else{
          pane('plain',u,.046,y-.06,w+.18,H+.16,slate)
          pane('glass',u,.082,y,w,H,0xd1ccbd)
          pane('metal',u,.112,y,.083,H,cream)
          pane('metal',u,.113,y+H*.72,w,.074,metal)
          if(palace){
            box('stone',u,.27,y-.23,w+.44,.66,.21,cream)
            for(const t of [-1,1])pane('metal',u+t*w*.25,.14,y,.062,H,0x716357)
            if(axis&&j%3===1){
              box('stone',u,.56,y-.57,w+.49,1.23,.17,cream)
              pane('anodized',u,1.11,y-.39,w+.34,.83,iron)
              box('metal',u,1.12,y+.43,w+.47,.11,.091,metal)
            }
          }else if(annex){
            box('stone',u,.18,y-.19,w+.38,.44,.16,cream)
            if((j+k)%4===0){
              box('louver',u+.48,.39,y-.52,.93,.63,.51,metal)
              pane('metal',u+.48,.72,y-.45,.66,.35,ash)
            }
          }else pane('stone',u,.165,y-.19,w+.38,.15,cream)
        }
      }
    }
  }
}

function north(s){
  lowBlock(s,116,24.91,7,0xb8a99c,0xaa998d)
  s.block('stone',266.86,-35.24,24.93,32.54,28.63,2.94,ash,roof,.01)
  // A terracotta surround encloses a recessed grey plant deck. Its
  // raised centre and both side terraces are visible in both seasons.
  s.block('concrete',266.84,-35.24,27.88,32.77,28.82,.18,0x716c69,roof,.01)
  for(const t of [-1,1]){
    s.block('ceramic',266.84+t*15.32,-35.24,28.06,2.68,29.11,1.31,0x955945,roof,.01)
    s.block('ceramic',266.84,-35.24+t*13.11,28.08,28.03,2.83,1.23,0xa15f4d,roof,.01)
    s.block('granite',267.13,-35.27+t*14.47,28.13,10.4,2.21,1.52,0xb28a75,roof,.01)
    for(let j=-3;j<=3;j++)
      s.block('metal',266.75+j*1.09,-35.27+t*14.58,29.66,.4,1.96,.19,cream,roof,.01)
  }
  for(const [x,z,y,n,a] of [[242.13,-37.28,24.92,2,PI/2],[255.94,-32.04,28.09,3,PI/2],
      [272.07,-33.94,28.09,3,.01],[266.91,-26.14,28.09,4,.01],[291.84,-42.14,24.93,3,.01]])
    equipment(s,x,z,y,n,a)
  for(const [x,z,h,w,d] of [[236.28,-44.18,24.98,7.25,8.13],[238.57,-33.56,25,9.24,4.7],
      [268.57,-42.61,28.08,15.24,5.32],[288.75,-32.67,25,4.8,5.22],[295.5,-37.54,25,3.22,7.74]]){
    s.block('louver',x,z,h,w,d,1.51,ash,roof,.01)
    s.block('metal',x,z,h+1.51,w+.14,d+.23,.18,metal,roof,.01)
  }
  for(const x of [247.64,284.84])s.block('granite',x,-28.67,.18,4.7,3.67,4.49,cream,'building',.01)
  s.block('paver',253.78,-10.31,.16,52.37,19.97,.09,0x718f83,ground,.01)
  for(const t of [-1,1]){
    s.block('plain',253.71+t*26.23,-10.31,.26,.87,19.87,.94,green,'green')
    s.block('plain',253.72,-10.31+t*9.79,.26,51.08,.86,.74,green,'green')
  }
  // #117 and #119 abut. Use a continuous outer wall and a low raised
  // spine along the seam instead of windows facing into one another.
  const r=eastPlans[117],q=eastPlans[119]
  lowBlock(s,117,21.14,6,0xc0bcb0,0xd7d6cb,[r[0],r[1],q[2],q[3],...r.slice(2)])
  s.block('concrete',261.42,11.56,21.17,53.14,1.02,.52,cream,roof,.024)
  s.block('metal',289.68,3.45,21.16,7.79,7.1,1.21,metal,roof,.021)
  for(let j=0;j<3;j++)
    s.block('louver',289.69,1.77+j*1.77,22.37,6.4,.86,.29,slate,roof,.021)
  // Narrow pale roof over the southern street face.
  for(let j=0;j<8;j++){
    const angle=Math.PI*(j/8-.5),next=angle+Math.PI/8
    const pt=(x,a)=>[x,7.29+6.57*Math.sin(a)+.021*(x-233),21.64+1.09*Math.cos(a)]
    s.face('metal',[pt(233.21,angle),pt(287.99,angle),pt(287.99,next),pt(233.21,next)],0xd4d1bd,roof)
  }
  // Densely packed short ridges south of the white slab. Individual
  // walls are inferred from the roof edges visible under winter trees.
  for(const [x,z,w,d,h,c] of [[247.04,26.13,24.16,6.53,3.61,0x948878],
      [265.92,34.86,14.62,5.56,3.92,0x847e75],[260.87,44.84,18.28,6.19,3.64,0x7d7770],
      [253.35,53.74,11.11,7.34,3.47,0x76716a],[235.96,59.07,7.54,8.05,3.77,0x746555]]){
    s.block('stone',x,z,.17,w,d,h-.17,0x9e9281,'building',.024)
    for(const t of [-1,1]){
      const pt=(dx,q)=>[x+dx,z+.024*dx+t*q*(d/2+.29),h+1.21*(1-q)]
      const m=w/2+.3
      s.face('ceramic',[pt(-m,0),pt(m,0),pt(m,1),pt(-m,1)],c,roof)
      s.face('stone',[pt(t*m,0),pt(t*m,1),[x+t*m,z+.024*t*m,h]],ash)
    }
    s.block('ceramic',x,z,h+1.21,w+.91,.37,.18,slate,roof,.024)
    for(let j=1;j<w/3;j++)
      s.block('darkGlass',x-w*.5+j*2.87,z+d*.5,.99,1.51,.58,1.57,0xc3bbad,'building',.024)
  }
  for(const [id,h] of [[120,3.23],[121,4.38],[122,3.94],[200,4.16],[201,3.15],
      [198,3.33],[202,3.71],[224,3.69]])
    lowBlock(s,id,h,1,id===202?stone:ash,id===224?0xb1b4ab:0x827e77)
}

function backStreets(s){
  // South of Shuaifuyuan Hutong the short rows adjoining the old
  // campus and the deeper commercial buildings have different scales.
  for(const [id,h,f,c,t] of [
    [210,4.27,1,stone,0x91867b],[214,5.13,1,ash,0x8b8780],[215,3.63,1,ash,0x857562],
    [217,13.65,4,0xb7a28b,0xc0aea2],[218,4.68,1,cream,0x868e88],
    [219,14.24,4,0xbaa28b,0x907f71],[220,3.81,1,ash,0xa59c92],
    [266,18.2,5,0xab937c,0x9b9388],[267,3.46,1,ash,slate],[268,19.71,5,stone,0xaa9e94],
    [269,3.48,1,ash,metal],[270,4.11,1,stone,0x73909a],[271,4.2,1,ash,slate],
    [272,19.48,5,0xbba483,0x8e8880],[273,20.84,6,0xb6a397,0x939694],
    [274,22.41,6,0xc3ac95,0xb3ada2],[275,3.52,1,ash,slate],[276,3.75,1,ash,slate],
    [278,3.82,1,stone,slate],[279,8.17,2,ash,0x907d73],[280,3.53,1,stone,metal],
    [281,18.99,5,0xb9b09f,0x928d85],[282,19.92,5,0xbeb7aa,0xd3cdbf]])
    lowBlock(s,id,h,f,c,t)
  // The two Shuaifuyuan roofs have very different service areas.
  // The short one shows isolated vents and a pale stair enclosure,
  // the longer one has an aged western roof and two eastern stacks.
  for(let j=0;j<4;j++){
    const x=117.8+j*8.53,z=323.49-.028*(x-130)
    s.block('stone',x,z,13.67,1.42,1.59,1.13,0x968372,roof,-.028)
    s.block('concrete',x,z,14.8,1.69,1.88,.13,cream,roof,-.028)
  }
  s.block('concrete',145.89,324.93,13.68,5.42,4.32,1.72,0xc7b8a9,roof,-.028)
  s.block('metal',145.89,324.93,15.4,5.56,4.51,.15,metal,roof,-.028)
  s.block('concrete',87.17,341.53,14.29,34.43,12.34,.11,0x897467,roof,.024)
  s.block('concrete',122.51,342.11,14.31,34.84,12.08,.11,0x6d6861,roof,.024)
  for(let i=0;i<3;i++){
    const x=78.83+5.19*i
    s.block('louver',x,345.72,14.42,2.96,1.67,1.04,ash,roof,.024)
    s.block('metal',x,345.72,15.46,3.14,1.86,.16,metal,roof,.024)
  }
  for(const x of [118.4,131.75]){
    s.block('concrete',x,338.23,14.44,4.7,4.24,1.48,0xa39888,roof,.024)
    s.block('ceramic',x,338.23,15.92,5.19,4.52,.21,slate,roof,.024)
  }
  // South lane, narrow north/south pair behind the commercial frontage.
  equipment(s,55.43,370.17,19.82,2,.03)
  equipment(s,118.03,389.23,19.56,2,.034)
  s.block('stone',118.48,377.07,19.54,9.77,7.51,1.4,ash,roof,.041)
  s.block('metal',118.48,377.07,20.94,9.93,7.89,.21,metal,roof,.041)
  for(const [x,z,y,w,d,h,a] of [[44.92,394.47,18.24,10.51,4.75,1.77,-.13],
      [116.96,400.92,20.91,6.89,5.37,2.67,.043],[121.83,410.68,20.92,4.61,2.74,1.13,.043],
      [141.48,380.87,19.06,3.04,4.18,1.31,.01],[153.84,376.63,19.07,4.64,2.75,1.45,.01],
      [211.37,433.56,20.01,4.58,4.66,1.24,.066]]){
    s.block('stone',x,z,y,w,d,h,ash,roof,a)
    s.block('metal',x,z,y+h,w+.34,d+.2,.17,metal,roof,a)
    s.block('louver',x,z,y+h+.17,w*.7,d*.68,.24,slate,roof,a)
  }
  for(let j=0;j<3;j++)
    s.block('metal',219.42,439.11+3.44*j,19.98,19.43,.29,.23,metal,roof,.066)
  // Paved working courts and rows of trees visible in the summer tile.
  for(const [x,z,w,d,c,a] of [[127,331.38,44.36,5.59,0xaa9b86,.01],
      [109,352.75,73.42,6.61,0x928c82,.024],[100.04,387.59,12.61,49.48,0x928e88,.017],
      [138.45,407,6.67,60.17,0xb5a89a,.021],[123.53,446.26,31.41,9.66,0xbcb1a2,.017],
      [213.65,423.32,19.37,9.37,0xafa69c,.046]])
    s.block('paver',x,z,.133,w,d,.054,c,ground,a)
  for(const [x,z,w,d] of [[98.73,319.21,22.61,17.31],[105.17,331.63,48.53,3.46],
      [147.23,367.43,22.69,3.16],[89.32,404.58,5.17,29.79],[177.57,390.32,5.67,74.39]])
    s.block('plain',x,z,.17,w,d,.056,0x748158,'green')
  for(const [x,z,w,d] of [[104.38,319.14,1.75,15.68],[96.1,327.39,18.36,1.78],
      [151.46,333.07,16.46,1.71],[159.44,324,1.36,16.62],[103.52,384.82,1.37,43.73]]){
    s.block('stone',x,z,.21,w*.24,d*.24,2.28,ash,'wall')
    s.block('concrete',x,z,2.49,w*.24+.15,d*.24+.15,.18,slate,'wall')
  }
  s.block('concrete',126.37,426.01,22.51,12.23,10.41,1.92,ash,roof,.016)
  s.block('plain',126.38,426.01,24.43,12.47,10.65,.28,0x797974,roof,.016)
  for(const [x,z,h,w,d,a] of [[151.61,357.06,4.69,23.34,10.76,.035],
      [77.91,356.91,4.23,7.71,7.03,-.14],[67.71,401.73,4.53,16.86,9.49,.014],
      [81.26,381.75,4.61,18.77,8.1,-.132],[151.06,443.7,4.27,11.51,7.03,.039]])
    hipped(s,x,z,h,w,d,1.43,a,greyTiles)
}

export function buildWfEast(ctx){
  const s=apmShop(ctx)
  wards(s)
  north(s)
  backStreets(s)
  s.finish()
  const trees=[]
  for(const [x,z,h,r] of [[262.36,432.11,6.4,3.3],[289.78,433.37,7.7,3.8],
      [261.37,450.11,8.5,3.9],[288.81,451.39,7,3.6],[231.04,355.16,7.3,2.3],
      [198.24,315.52,9,4],[197.43,340.14,9.4,4.1],[201.68,375.31,11.1,4.24],
      [170.37,321.21,8.78,3.68],[170.91,348.41,11.16,4.39],[95.6,359.87,8.41,3.67],
      [89.37,398.26,10.57,4.41],[93.14,426.32,7.62,3.8],[235.62,28.96,9.65,4.2],
      [254.18,33.45,7.41,3.35],[260.16,58.13,8.14,3.13],[225,64.61,11.64,4.38]])
    trees.push([...s.world(x,z,.28),h,r,'broadleaf'])
  for(const [x,z] of [[94,320.14],[100.21,323.63],[100.66,314],[113.93,331.53],[122.08,331.67],
      [131.59,332.17],[141.86,332.69],[151.47,367.19],[107.37,356.19],[136.25,385.61],
      [146.51,362.75],[87.56,409.25],[87.38,417.17],[178.74,369.38],[177.96,387.21],
      [179.04,401.68],[178.13,414.13],[176.98,426.15],[121.69,444.53]]){
    const r=2.67+.58*Math.sin(x+z)
    trees.push([...s.world(x,z,.27),4.9+r*1.3,r,'broadleaf'])
  }
  ctx.trees(trees)
}
