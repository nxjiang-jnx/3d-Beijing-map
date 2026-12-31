import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {hip,hedge,courtWall,block} from './westCoreRooms.js'
import {house} from './westJingshanStreet.js'
import {courtSurvey} from './westChanganCourtsSurvey.js'
import {courtHalls} from './westChanganCourtHalls.js'
import {streetFronts} from './westChanganCourtFronts.js'

// 1_-3_-1 and 1_-3_-2. The western terraces are compound roofs in
// both 2025 orthos. Corresponding courtyards must remain open.
// Ridges are in local U,V metres, with the fifth value in quarter turns.
const B='building',R='roof',sides=[-1,1],half=Math.PI/2,grey=0x697173
const twoArms=[[0,-8.231,38.946,8.126],[-15.321,3.961,16.148,7.872,1],[15.488,4.006,16.176,7.616,1]]
const H=[[0,-.718,35.087,10.328],[-9.057,0,33.686,9.222,1],[9.793,-.387,33.712,9.345,1]]
const roofGroups={
  477:[[0,14.561,81.778,10.367],[-31.728,-4.269,29.422,18.441,1],[30.753,-4.124,27.922,19.64,1]],
  1182:[[0,5.223,53.026,19.419],[13.582,-8.521,21.201,9.986]],
  1181:[[0,3.263,38.923,16.178],[-15.212,-7.823,6.892,8.464,1]],
  462:twoArms,464:twoArms,469:twoArms,
  471:[[0,14.398,45.44,9.45],[2.539,-4.784,28.403,8.334,1],[15.081,-15.434,15.467,7.729]],
  541:H,542:H,543:H,
  384:[[0,17.795,85.434,19.418],[-37.262,-14.711,45.741,11.023,1],[34.462,-14.559,45.241,15.764,1],
    [-3.152,-10.283,36.219,14.939,1],[-21.742,-33.531,18.622,8.728],[17.68,-32.69,17.439,8.263]],
  239:[[0,-7.128,47.633,12.627],[-19.063,6.182,13.587,9.236,1],[18.741,6.122,13.943,9.881,1]],
  243:[[0,19.026,50.374,8.932],[5.841,1.095,26.384,12.134,1],[12.239,-17.742,25.383,11.591]]
}
// Matched facade heights take precedence over uncalibrated tree returns.
const custom={
  49:[6.39,1],251:[6.44,1],255:[6.282,1],257:[4.931,1],258:[5.126,1],
  261:[5.109,1],266:[5.84,1],383:[9.926,2],384:[11.397,2],444:[10.4,2],
  459:[9.782,2],460:[9.617,2],461:[4.983,1],462:[5.182,1],463:[5.139,1],
  464:[5.266,1],465:[7.422,1],468:[5.143,1],469:[5.165,1],470:[5.333,1],
  477:[7.524,2],488:[8.882,1],541:[8.639,2],542:[8.72,2],543:[8.682,2],
  544:[8.266,2],1179:[7.387,1],1180:[7.143,1],1181:[7.417,1],1182:[7.414,1],
  1287:[8.24,2],1288:[8.179,2],1289:[8.177,2],238:[8.82,2],239:[8.663,2],243:[8.537,2],
  244:[7.364,1],245:[5.316,1],246:[5.413,1],250:[8.114,2],36:[8.128,2],37:[8.368,2]
}
const pitched=new Set([49,251,255,257,258,259,261,265,266,383,444,459,460,461,463,465,468,470,488,
  530,532,533,535,536,539,544,1179,1180,1254,1287,1288,1289,238,244,245,246,250,36,37,40,133,207,208,1098,1111])
function roofRack(g,w,d,h,col){
  const count=Math.max(1,Math.round(w/12.381))
  const width=Math.min(13.337,w*.427),depth=Math.min(6.52,d*.292)
  g.block('slab',0,.121,h-.313,width,depth,1.797,col,R,1.934)
  g.block('plain',0,.121,h+1.484,width+.253,depth+.259,.257,0x8a8980,R)
  for(let j=0;j<Math.min(5,count);j++){
    const x=width*((j+.5)/Math.min(5,count)-.5)
    g.drum('plain',x,.134,h+1.741,.587,.617,.236,0x888d8e,R,10)
    g.drum('plain',x,.134,h+1.977,.496,.46,.046,0x434a4c,R,10)
  }
}
function residence(g,id,h,w,d){
  // The three paired blocks have different cross-wing depths, rather
  // than an enclosed rectangular slab.
  const pitch=w/5
  for(const j of [-1,1]){
    const x=j*w*.352
    hip(frame(g,x,0,half),d-.314,w*.283,h+1.623,1.891,grey)
  }
  hip(frame(g,0,-d*.169,0),w*.408,8.517,h+1.392,1.661,grey)
  for(const k of sides){
    const f=frame(g,k*pitch*1.71,-d*.5,0)
    for(let j=0;j<3;j++){
      const z=.661+j*(h-.792)/3
      f.block('plain',0,-.337,z,4.267,.917,.281,0xcbc2ac,B)
      for(let l=-6;l<=6;l++)f.block('plain',l*.317,-.811,z+.281,.049,.087,.998,0x676661,B)
      f.block('plain',0,-.809,z+1.274,4.237,.104,.067,0x655d51,B)
    }
  }
}
function walkup(shop,row){
  const [id,x,n,w,d,t,original,fill,p]=row
  const g=frame(shop,x,n,t)
  const paired=[479,480,484,489,490,496,497,511].includes(id)
  const [h,count]=custom[id]??(paired?[10.428,3]:[original,Math.max(1,Math.round(original/3.767))])
  const pitch=pitched.has(id)||roofGroups[id]||paired
  const stone=paired?0xbdb09b:id<300?0xc4baa5:0xbcb5a8
  const ix=p.map(([a,b],i)=>[i,Math.hypot(a-p[(i+1)%p.length][0],b-p[(i+1)%p.length][1])]).sort((a,b)=>b[1]-a[1])[0][0]
  // Party walls end at the lower of the two eaves.
  const shared=id===37?{3:8.128}:id===31?{4:15.3}:null
  wing(shop,[id,h,p],count,stone,pitch?0x706d64:0xaca9a2,ix,false,row[9],shared)
  if(paired)return residence(g,id,h,w,d)
  if(roofGroups[id]){
    for(const [u,v,W,D,s=0] of roofGroups[id]){
      const rise=Math.min(3.616,D*.213,h*.372)
      hip(frame(g,u,v,half*s),W,D,h+rise-.266,rise,id===384?0x8f8c7d:grey)
    }
    return
  }
  if(pitch&&fill>.821){
    const rise=Math.min(h*.397,d*.231,4.131)
    hip(g,w-.231,d-.219,h+rise-.278,rise,[208,459,460,444].includes(id)?0x596977:grey)
    if([544,1287,1288,1289].includes(id)){
      hip(frame(g,0,-5.031,half),11.515,11.473,h+rise+.106,rise+.382,grey)
      for(const v of [-1,1])g.block('slab',v*8.638,2.331,h+rise-.993,1.324,1.067,1.446,0xb4aa9c,R,1.563)
    }
  }else if(h>=9&&fill>.865&&d>9)roofRack(g,w,d,h,stone)
}
function twoCourts(shop,rows){
  // 1117 has two courtyards, not one. Decompose on the narrow walls
  // and keep the middle yard and southern cross-wing clear.
  const [,x,n]=rows.find(row=>row[0]===1117)
  const g=frame(shop,x,n,-.0111)
  for(const [u,v,w,d,h]of [[-21.662,0,14.452,123.963,17.212],[20.776,-10.831,14.841,101.541,17.188],
    [-.421,-54.593,28.124,14.161,16.37],[-.334,-17.026,27.199,16.621,16.34],[-.412,22.486,27.133,14.451,16.29]]){
    const f=frame(g,u,v,0),a=Math.round(w/3.734),b=Math.round(d/3.761)
    block(g,u,v,w,d,0,h,5,0xc1b7a5,0xaaa499,[a,b,a,b],[0,1])
    if(d>50)roofRack(frame(f,0,.594,half),d,w,h,0xb6ad9c)
  }
  for(const n of [-36.173,4.121])hedge(g,-.427,n,24.867,20.867)
}

export function northCourts(shop){
  courtHalls(shop,courtSurvey)
  streetFronts(shop,courtSurvey)
  twoCourts(shop,courtSurvey)
  // The blue-green area south of 84 continues along the courtyard
  // path in the winter ortho. Its height is unknown. Use the ground
  // class until an elevated canopy can be established.
  const yard=frame(shop,-1324.848,987.292,-.013)
  yard.block('plain',0,0,.117,25.374,22.591,.089,0x67999a,'ground')
  yard.block('plain',-10.489,13.873,.119,4.312,5.201,.086,0x679898,'ground')
  // Grey screened side of the courtyard in 09002200121902041457590542L.
  courtWall(shop,-1292.61,986.897,39.372,1.569,-4.571,3.088)
  for(const row of courtSurvey){
    const [id,x,n,w,d,t,h,fill]=row
    if([260,491,1198,254,1108,1116,1117,1183,135,52].includes(id))continue
    if(id===50){courtWall(shop,x,n,w,t,null,2.682);continue}
    if(id===218){
      const edge=frame(shop,x,n,t)
      edge.block('plain',0,0,.099,w,.627,.063,0x999589,'ground')
      continue
    }
    if(id===84){house(shop,[id,x,n,w,d,t,h,'t','wwdww',0xbb8854]);continue}
    if(h<=5.5&&!custom[id]&&fill>.879&&d>1.022&&w>2.42&&!pitched.has(id)){
      const count=Math.max(1,Math.round(w/3.244))
      const tiled=d>4.331&&d<13.525&&w>6.121
      const bays=Array.from({length:count},(_,j)=>j===Math.floor(count*.449)?'d':'w').join('')
      house(shop,[id,x,n,w,d,t,h,tiled?'t':'f',bays,tiled?0x646565:0x9c9b94])
    }else walkup(shop,row)
  }
}
