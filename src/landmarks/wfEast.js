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
  box('ceramic',mid,4.35,5.16,5.11,.29,.92,0x363e53)
  box('metal',mid,4.53,5.24,4.76,.12,.058,0xd8b473)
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
    gate.box('metal',u,.59,2.36,.32,.39,.57,iron,'wall')
  }
  for(const [u,v] of [[1.78,7.84],[23.15,29.76]]){
    gate.box('stone',(u+v)/2,-.14,.18,v-u,.68,3.16,ash,'wall')
    hipped(s,...gate.p((u+v)/2,-.55,3.37),v-u+.88,2.91,1.32,long)
  }
  for(const [u,v] of [[8.81,11.88],[12.84,18.16],[19.12,22.19]]){
    const n=Math.round((v-u)/.21)
    for(let i=0;i<=n;i++)gate.box('metal',u+i*(v-u)/n,0,.39,.046,.063,2.74,iron,'wall')
    for(const h of [.42,.69,2.72,3.05])gate.box('metal',(u+v)/2,.06,h,v-u,.085,.067,iron,'wall')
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
    const n=Math.max(1,Math.round(l/(h<7?3.89:3.37))),pitch=l/n
    box('granite',l*.5,.048,.16,l,.23,.63,slate)
    for(let k=0;k<floors;k++){
      const y=1.1+k*(h-.79)/floors,H=Math.min(2.33,(h-.79)/floors-1.28)
      if(k)box('stone',l*.5,.057,y-.94,l,.27,.22,cream)
      for(let j=0;j<n;j++){
        const u=(j+.5)*pitch,w=pitch*(id===116||id===117?.73:.61)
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
          pane('stone',u,.165,y-.19,w+.38,.15,cream)
        }
      }
    }
  }
}

function north(s){
  lowBlock(s,116,24.91,7,0xb8a99c,0xaa998d)
  s.block('stone',266.86,-35.24,24.93,32.54,28.63,2.94,ash,roof,.01)
  s.block('concrete',266.84,-35.24,27.88,32.77,28.82,.18,0x985e4c,roof,.01)
  for(const [x,z,y,n] of [[238.92,-40,24.93,3],[258.81,-44.02,28.09,3],
      [263.96,-33.37,28.09,4],[270.6,-25.56,28.09,5],[291.84,-44.53,24.93,3]])
    equipment(s,x,z,y,n,.01)
  for(let i=0;i<3;i++)s.block('louver',278.73,-44.56+4.72*i,28.09,5.33,3.92,1.74,metal,roof,.01)
  // #117 and #119 abut. Use a continuous outer wall and a low raised
  // spine along the seam instead of windows facing into one another.
  const r=eastPlans[117],q=eastPlans[119]
  lowBlock(s,117,21.14,6,0xc0bcb0,0xd7d6cb,[r[0],r[1],q[2],q[3],...r.slice(2)])
  s.block('concrete',261.42,11.56,21.17,53.14,1.02,.52,cream,roof,.024)
  equipment(s,289.86,3.28,21.17,2,.024)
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
  for(const [x,z,y,n,a] of [[143.34,319.81,13.7,2,-.028],[84.68,338.01,14.31,5,.024],
      [120.26,346.06,14.31,4,.024],[43.41,395.99,18.26,2,-.13],[55.43,370.17,19.82,2,.03],
      [118.03,389.23,19.56,2,.034],[118.71,399.37,20.92,2,.041],[121.46,437.36,22.5,4,.018],
      [153.1,382.98,19.06,2,0],[218.97,433.08,20.01,4,.066]])
    equipment(s,x,z,y,n,a)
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
  ctx.trees(trees)
}
