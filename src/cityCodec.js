// tools/deploy/pack_city.py writes a gzip member containing BJC1, two signed
// tile indices, JSON length and tree count (little-endian 32-bit words).
// The JSON retains everything except survey.t and survey.planting.
const utf8 = new TextDecoder('utf-8', {fatal:true})
const header = 20, maskBytes = 128 * 128 / 8

export async function decodeCity(arrayBuffer) {
  let raw = new Uint8Array(arrayBuffer)
  // A static server may set Content-Encoding: gzip, in which case fetch
  // already returned the uncompressed payload.
  if(raw[0] === 31 && raw[1] === 139) {
    const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))
    raw = new Uint8Array(await new Response(stream).arrayBuffer())
  }
  if(raw.length < header || utf8.decode(raw.subarray(0,4)) !== 'BJC1')
    throw new Error('Unsupported city tile')
  const view = new DataView(raw.buffer, raw.byteOffset, raw.length)
  const x0 = view.getInt32(4,true) * 10240, y0 = view.getInt32(8,true) * 10240
  const start = header + view.getUint32(12,true), count = view.getUint32(16,true)
  const offsets = start + maskBytes, density = offsets + count
  let pos = density + count
  if(count > 16384 || pos + count >= raw.length)throw new Error('Invalid city tile length')
  const data = JSON.parse(utf8.decode(raw.subarray(header,start)))

  function uint() {
    let n = 0
    for(let shift=0; shift<28 && pos<raw.length; shift+=7) {
      const b = raw[pos++]
      n |= (b & 127) << shift
      if(b < 128)return n
    }
    throw new Error('Invalid city tile integer')
  }
  function delta() {
    const n = uint()
    return (n >>> 1) ^ -(n & 1)
  }

  // Each set bit is an occupied 8 m cell, in row-major order. One byte
  // gives the exact metre offset, one the density, then the signed winter
  // differences follow in a separate variable-length plane.
  const trees = new Array(count)
  let k = 0
  for(let i=0; i<maskBytes; i++) {
    let bits = raw[start+i]
    while(bits) {
      const cell = i * 8 + 31 - Math.clz32(bits & -bits)
      const off = raw[offsets+k]
      if(k >= count || off >= 64)throw new Error('Invalid city tree data')
      trees[k] = [(cell & 127) * 8 + (off & 7), (cell >>> 7) * 8 + (off >>> 3),
                  255 - raw[density+k], delta()]
      k++
      bits &= bits - 1
    }
  }
  if(k !== count)throw new Error('Missing city trees')
  data.survey.t = trees

  // Planting vertices lie on a 2 m grid. The viewer uses decimetres.
  // Reset at polygon boundaries, continuing the deltas through holes.
  const planting = []
  for(let p=uint(); p>0; p--) {
    const loops = []
    let x=x0, y=y0
    for(let r=uint(); r>0; r--) {
      const length = uint() * 2
      if(length > raw.length-pos)throw new Error('Invalid city ring length')
      const ring = new Array(length)
      for(let a=0; a<length; a+=2) {
        x += delta() * 20
        y += delta() * 20
        ring[a] = x
        ring[a+1] = y
      }
      loops.push(ring)
    }
    planting.push(loops)
  }
  if(pos !== raw.length)throw new Error('Trailing city tile bytes')
  data.survey.planting = planting
  return data
}

// Mirror stage_city.context. Share geometry arrays without altering the
// near tile so an approaching camera can still use its original indices.
export function farCity(data) {
  const {survey, network} = data
  const hidden = new Set(survey.omit)
  const b = [], r = [], t = []
  for(let i=0; i<data.b.length; i++) {
    const building = data.b[i]
    if(!hidden.has(i))b.push([building[0], building[3]])
  }
  if(network == null) {
    for(const [width, points] of data.r) {
      if(width < 3.5)continue
      const line = []
      for(let i=0; i<points.length; i+=2)line.push(points[i], points[i+1], 0)
      r.push([width, line])
    }
  } else {
    for(const [props, points] of network)
      if(!props[4] && props[0] >= 3.5)r.push([props[0], points])
  }
  for(let i=0; i<survey.t.length; i+=5)t.push(survey.t[i].slice(0,2))
  return {b, w:data.w, g:data.g, r, p:survey.planting, t}
}
