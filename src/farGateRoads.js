// The distant road format drops OSM IDs. Match the actual connected road
// ends in decimetres, including shared nodes on the adjacent northern tiles.
// Bounds limit the correction to the approaches, even on long through ways.
const west={
  ends:new Set(['-3716,-78','-4805,703','-4376,680','-3823,653']),
  bounds:[-5250,-3600,-100,1300],
  crossing:['-4376,680','-3823,653'],
  deck:[42.05,[-4377,654,0,-3824,632,0]]
}
const east={
  ends:new Set(['3912,137','3998,296','4084,291','4615,275','5072,256','5067,131']),
  bounds:[3860,5450,-350,950],
  crossing:['4615,275','4084,291'],
  deck:[43.76,[4616,290,0,4084,306,0]]
}

export function farGateRoads(key,data){
  const gate=key==='-1_0'||key==='-1_-1'?west:key==='0_0'||key==='0_-1'?east:null
  if(!gate||!data.r)return data
  const [left,right,top,bottom]=gate.bounds
  const [start,end]=gate.crossing
  const r=data.r.map(record=>{
    const [width,v]=record
    const a=v[0]+','+v[1],b=v.at(-3)+','+v.at(-2)
    if(key==='-1_-1'){
      // A 48 m paved square straddles the moat here. Flatten the two
      // connected approaches as well as the embedded service centreline.
      const isEnd=p=>p==='-205,-8009'||p==='-224,-8548'
      if(isEnd(a)&&isEnd(b)&&a!==b)return [48.28,[-187,-8014,0,-209,-8547,0]]
      if(isEnd(a)||isEnd(b)){
        const points=v.slice()
        for(let i=2;i<points.length;i+=3)points[i]=0
        return [width,points]
      }
    }
    if(!gate.ends.has(a)&&!gate.ends.has(b))return record
    // Represent each broad moat deck by a single quad in the far view.
    // © OpenStreetMap contributors, ways 1031650602 and 1031650605.
    if((a===start&&b===end)||(a===end&&b===start))return gate.deck
    let line
    for(let i=0;i<v.length;i+=3){
      if(v[i+2]>0&&v[i]>=left&&v[i]<=right&&v[i+1]>=top&&v[i+1]<=bottom){
        line??=v.slice()
        line[i+2]=0
      }
    }
    return line?[width,line]:record
  })
  return {...data,r}
}
