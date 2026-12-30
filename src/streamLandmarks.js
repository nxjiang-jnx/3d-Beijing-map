import * as T from 'three'

// Yield to a paint between batches, even when a builder runs synchronously.
const afterPaint=()=>new Promise(done=>requestAnimationFrame(()=>setTimeout(done,0)))

// The exclusion mask in main.js is available before any tile is requested.
// Index each footprint separately: a builder may cover several disjoint sites
// (the Olympic Park and Summer Palace, for example).
export function streamLandmarks(catalog,xy,construct,publish){
  const entries=catalog.map(([build,rings,height=120])=>{
    const boxes=rings.map(ring=>{
      const box=new T.Box3()
      for(const point of ring){
        const [x,z]=xy(...point)
        box.expandByPoint(new T.Vector3(x,0,z))
      }
      box.max.y=height
      return box
    })
    return {build,boxes}
  })
  const frustum=new T.Frustum(),matrix=new T.Matrix4(),point=new T.Vector3()

  // A pending build is shared across camera revisions. It has no effect on
  // the scene until the current revision asks to attach the completed group.
  function load(entry){
    if(!entry.job){
      entry.job=construct(entry.build).then(group=>{
        entry.group=group
        return group
      }).catch(error=>{
        entry.job=null
        throw error
      })
    }
    return entry.job
  }

  return function schedule(camera,target,distance,active){
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    point.set(target.x,0,target.z)
    const queue=[]
    for(const entry of entries){
      let range=Infinity
      for(const box of entry.boxes){
        const d=box.distanceToPoint(point)
        if(d<950 || (d<camera.far+distance && frustum.intersectsBox(box)))range=Math.min(range,d)
      }
      if(!Number.isFinite(range)){
        // Detached cached meshes no longer participate in drawing or picking.
        entry.group?.removeFromParent()
      }else if(entry.group){
        if(!entry.group.parent)publish(entry.group)
      }else queue.push({entry,range})
    }
    queue.sort((a,b)=>a.range-b.range)
    async function attach(entry){
      const group=await load(entry)
      if(active()&&!group.parent)publish(group)
    }
    const first=queue[0]?.range<=Math.max(220,distance*.5)?attach(queue.shift().entry):Promise.resolve()
    const remaining=(async()=>{
      // Failure of one builder must not prevent a neighbouring site loading.
      await first.catch(()=>{})
      const errors=[]
      for(const {entry} of queue){
        if(!active())break
        await afterPaint()
        if(!active())break
        try{await attach(entry)}catch(error){
          errors.push(new Error(entry.build.name+': '+error.message,{cause:error}))
        }
      }
      if(errors.length)throw new AggregateError(errors,'Landmark build failure: '+errors.map(e=>e.message).join(', '))
    })()
    return {first,remaining}
  }
}
