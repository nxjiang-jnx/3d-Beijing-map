import {ShapeUtils,Vector2} from 'three'

// June 2025 project orthophoto, tiles 1_-1_-9 and 1_0_-9. The tracing frame
// has its NW corner at (-750,-8899) m and 1.6 pixels/m. Use ground features
// here, not the visibly displaced roof edges or shadows in the aerial view.
export function forecourt({face,at,box,lathe,finish}){
  const ground=([u,v])=>[u/1.6-750,v/1.6-8899]
  const paving=0xc1bab3
  function polygon(path,color=paving,y=.135,kind='ground'){
    const pts=path.map(p=>new Vector2(...ground(p)))
    for(const tri of ShapeUtils.triangulateShape(pts,[])){
      face(kind,color,...tri.map(i=>[pts[i].x,y,pts[i].y]))
    }
  }
  // Main north-south Olympic walk and the apron around the stadium.
  polygon([[644,0],[790,0],[776,148],[777,256],[760,381],[785,616],
    [808,706],[828,819],[864,952],[690,952],[649,278]])
  polygon([[496,297],[658,290],[674,689],[517,696]])
  polygon([[837,117],[1128,82],[1252,164],[1289,123],[1317,215],
    [1348,219],[1394,348],[1401,444],[1387,592],[1342,711],[1241,858],
    [1204,881],[1117,859],[1046,883],[927,890],[838,856],[747,445],
    [770,334],[874,303]],paving,.159)
  polygon([[103,300],[445,282],[464,664],[319,678],[302,608],[123,627]],paving)
  for(const z of [129,206,315,393]){
    polygon([[510,z+180],[652,z+176],[653,z+205],[512,z+210]],0xadaaa7,.158)
  }
  for(let j=0;j<14;j++){
    const x=653+j*2.48,z=20+j*66
    polygon([[x,z],[x+114,z-4],[x+114,z-1],[x,z+3]],0xa8a6a4,.178)
  }
  const beds=[
    [[782,217],[855,245],[820,335],[777,269]],[[825,338],[862,262],[881,304]],
    [[773,279],[814,354],[771,376]],[[781,388],[828,368],[831,456]],
    [[763,395],[811,473],[765,444]],[[824,522],[830,602],[784,589]],
    [[783,610],[825,621],[807,651]],[[826,627],[872,648],[859,678],[822,662]],
    [[842,675],[907,711],[902,773],[870,782],[834,724]],
    [[839,799],[881,804],[901,841]],[[917,792],[973,781],[946,807],[919,806]],
    [[953,810],[975,789],[990,820]],[[923,816],[999,827],[979,878],[919,866]],
    [[882,167],[944,175],[900,221]],[[941,214],[922,222],[958,166]],
    [[1157,105],[1219,104],[1233,167],[1141,149]],[[1254,144],[1291,133],[1301,162]]
  ]
  beds.forEach((path,i)=>polygon(path,i%2?0x698251:0x58774e,.21,'green'))
  // Branching light standards casting the characteristic seven-lobed shadows.
  for(const [x,z] of [[727,57],[734,193],[739,313],[744,428],[749,562],[753,677],
    [759,797],[762,906],[551,425],[645,424],[556,561],[649,557]]){
    const [u,v]=ground([x,z])
    at(u,.18,v,0,()=>{
      lathe('building',0xaaaeb0,[[0,.72],[1.2,.54],[18,.25]],8)
      for(let i=0;i<7;i++)at(0,0,0,i*2*Math.PI/7,()=>{
        const a=[0,13.1,0],b=[3.35,18.4,0]
        face('building',0xb5b8b7,a,b,[3.35,18.7,0],[0,14,0])
        box('building',0xf3eee1,3.21,18.39,0,2.8,.33,1.12)
      })
    })
  }
  finish('奥林匹克公园 · 场馆广场')
}
