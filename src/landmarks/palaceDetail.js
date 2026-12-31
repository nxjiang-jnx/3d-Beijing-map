// A silhouette sample has zero depth. When a small triangular tip consists
// entirely of these samples, both sides of the mirrored relief would occupy
// the same plane. The double-sided material needs only the first triangle.
export function addReliefTriangle(indices,rim,a,b,c){
  indices.push(a,b,c)
  if(!rim.has(a)||!rim.has(b)||!rim.has(c))indices.push(a+1,c+1,b+1)
}

// Test the positions after Float32 quantisation. Two distinct samples in a
// swept ridge can otherwise collapse to a point when moved into city space.
export function cleanIndex(points,indices){
  if(indices.length%3)throw Error('Incomplete triangle')
  let out=0
  for(let i=0;i<indices.length;i+=3){
    const a=indices[i]*3,b=indices[i+1]*3,c=indices[i+2]*3
    const x=points[b]-points[a],y=points[b+1]-points[a+1],z=points[b+2]-points[a+2]
    const u=points[c]-points[a],v=points[c+1]-points[a+1],w=points[c+2]-points[a+2]
    const area=(y*w-z*v)**2+(z*u-x*w)**2+(x*v-y*u)**2
    if(!Number.isFinite(area))throw Error('Invalid palace vertex')
    if(area<1e-20)continue
    indices[out++]=indices[i]
    indices[out++]=indices[i+1]
    indices[out++]=indices[i+2]
  }
  indices.length=out
  return indices
}

// A second index buffer addresses the same positions, normals and UVs.
// Keep the entire profile in the direction of the slope and both ends of
// every row, including clamped triangular hips and changes in roof pitch.
export function distantGrid(first,width,rows,stride){
  const ids=[]
  for(let j=1;j<rows;j++){
    const start=first+(j-1)*width
    for(let i=0;i<width-1;i+=stride){
      const l=start+i,r=start+Math.min(width-1,i+stride)
      ids.push(l,l+width,r+width,l,r+width,r)
    }
  }
  return ids
}

export function distantDrum(first,n,capped){
  const ids=[],step=n>=18?3:2
  for(let i=0;i<n;i+=step){
    const j=first+2*i,k=first+2*Math.min(n,i+step)
    ids.push(j,k,k+1,j,k+1,j+1)
    if(capped&&i&&i+step<n)ids.push(first+1,j+1,k+1)
  }
  return ids
}

export function indexLevels(points,fine,changes){
  let saved=0
  for(const [start,end,ids] of changes)saved+=end-start-ids.length
  let coarse
  // Don't duplicate a large run of plain walls to save a few caps.
  if(saved>360&&saved>fine.length*.24){
    coarse=[]
    let cursor=0
    for(const [start,end,ids] of changes){
      if(start<cursor||end>fine.length)throw Error('Overlapping detail ranges')
      for(;cursor<start;cursor++)coarse.push(fine[cursor])
      for(const id of ids)coarse.push(id)
      cursor=end
    }
    for(;cursor<fine.length;cursor++)coarse.push(fine[cursor])
    cleanIndex(points,coarse)
  }
  cleanIndex(points,fine)
  return {fine,coarse}
}

// Use the closest point on the cell, not its centre. The thresholds refer
// to metres per output pixel. Hysteresis avoids oscillation at a boundary.
export function useDistant(distance,projectionY,screenHeight,previous){
  return 2*distance > (previous?.219:.27)*Math.abs(projectionY)*screenHeight
}
