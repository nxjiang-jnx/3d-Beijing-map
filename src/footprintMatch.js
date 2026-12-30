import {fieldNote} from './faceReview.js'

// Near tiles are keyed by the centre of each original footprint. Its
// outer ring can cross a tile seam. Keep the source coordinates (dm)
// and never translate them by the tile origin a second time.
export function reviewFootprints(version,tile,data,lookup){
  const faces=[]
  for(let index=0;index<data.b.length;index++){
    const oid=data.survey?.a?.[index]?.[0]?.[0]
    const row=[tile,index]
    const site=lookup(tile,index,oid,version)
    const note=fieldNote(version,row)
    if(!site&&!note)continue
    const [,,name,rings]=data.b[index]
    const outer=rings?.[0]
    if(!outer||outer.length<6)continue
    let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
    for(let i=0;i<outer.length;i+=2){
      x0=Math.min(x0,outer[i])
      x1=Math.max(x1,outer[i])
      z0=Math.min(z0,outer[i+1])
      z1=Math.max(z1,outer[i+1])
    }
    faces.push({x0,z0,x1,z1,rings,name,site,note,oid,key:version+'/'+tile+'/'+index})
  }
  return faces
}

// Boundary points count for both neighbouring exteriors. A hole,
// including its boundary, is excluded from its enclosing building.
function inside(ring,x,z){
  let yes=false
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
    const a=ring[i],b=ring[i+1],c=ring[j],d=ring[j+1]
    if(x>=Math.min(a,c)&&x<=Math.max(a,c)&&z>=Math.min(b,d)&&z<=Math.max(b,d)
      &&Math.abs((x-a)*(d-b)-(z-b)*(c-a))<1e-7)return true
    if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))yes=!yes
  }
  return yes
}

// Keep all matches. Overlapping proposals are evidence of ambiguity.
// Never choose a building on the basis of a nearby centroid.
export function hitFootprints(tiles,point){
  const hits=[],x=point.x*10,z=point.z*10
  for(const tile of tiles.values()){
    for(const face of tile.userData.reviewFaces??[]){
      if(x<face.x0||x>face.x1||z<face.z0||z>face.z1)continue
      if(inside(face.rings[0],x,z)&&!face.rings.some((r,i)=>i>0&&inside(r,x,z)))hits.push(face)
    }
  }
  return hits
}
