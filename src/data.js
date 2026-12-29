import {decodeCity,farCity} from './cityCodec.js'

// Pages serves static gzip members as ordinary files. Local preview.py sets
// Content-Encoding so fetch will already have decoded those same bytes.
export async function uncompressed(response){
  const buffer=await response.arrayBuffer()
  const head=new Uint8Array(buffer,0,Math.min(2,buffer.byteLength))
  if(head[0]!==31||head[1]!==139)return buffer
  const stream=new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).arrayBuffer()
}

export async function readJSON(path){
  const res=await fetch('./data/'+path)
  if(!res.ok)throw Error(path+' '+res.status)
  return path.endsWith('.gz')?JSON.parse(new TextDecoder().decode(await uncompressed(res))):res.json()
}

// Share compressed files across distance changes. Keep a bounded cache of
// the actual packets, not 100+ tiles of decoded tree and vertex arrays.
const cache=new Map()
const pending=new Map()
async function packet(path,far){
  if(cache.has(path)){
    const value=cache.get(path)
    cache.delete(path)
    cache.set(path,value)
    return value
  }
  if(!pending.has(path)){
    const job=fetch('./data/'+path,{priority:far?'low':'high'}).then(async res=>{
      if(!res.ok)throw Error(path+' '+res.status)
      const buf=await res.arrayBuffer()
      cache.set(path,buf)
      if(cache.size>128)cache.delete(cache.keys().next().value)
      return buf
    }).finally(()=>pending.delete(path))
    pending.set(path,job)
  }
  return pending.get(path)
}

export async function cityFile(manifest,key,far){
  if(!manifest.packed)return readJSON((far?manifest.horizon:manifest.version)+'/'+key+'.json.gz')
  const data=await decodeCity(await packet('packed/'+key+'.bin?v='+manifest.version,far))
  return far?farCity(data):data
}
