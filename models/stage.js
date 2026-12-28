import {studies} from './studies.js'
import {catalog,settings} from './registry.js'
export {catalog,settings}
const sessions = new WeakMap()
const idle = () => {}
const standby = (id,reason) => ({id,ready:false,reason,dispose:idle,rotate:idle,zoom:idle,reset:idle,setAudioLevel:idle})
export function deviceProfile(device=navigator, width=innerWidth){
  const small = width < 760 || matchMedia('(pointer:coarse) and (max-width:1024px)').matches
  const low = Boolean(device.connection?.saveData) || (device.deviceMemory || 8)<=2 || (device.hardwareConcurrency || 8)<=3
  const middle = small || (device.deviceMemory || 8)<=4 || (device.hardwareConcurrency || 8)<=6
  const tier = low?'poster':middle?'compact':'full'
  return {tier,maxRatio:low?1:middle?1.25:1.75,antiAlias:tier==='full',
    maxBytes: (middle||low?8:22)*1024*1024, maxTriangles:middle||low?65000:200000,
    maxTexture:middle||low?2048:4096}
}
export async function checkRuntime(){
  const {REVISION,GLTFLoader,OrbitControls}=await import('./engine.js')
  return {three:REVISION,loader:typeof GLTFLoader==='function',controls:typeof OrbitControls==='function'}
}
export function closeModel(host){ sessions.get(host)?.dispose() }
export async function openModel(id,options={}){
  const {host,poster,onStatus,onCue,signal}=options
  const slot=catalog.find(it=>it.id===id)
  const profile=deviceProfile()
  const study=studies[id]?.[profile.tier==='full'?'full':'compact']
  const item=study&&slot?.reference===studies[id].reference?{...slot,...study,credit:'单视图造型研究 · '+slot.reference}:slot
  const status=(state,reason='',detail=null)=>onStatus?.({id,state,reason,detail})
  const fallback=reason=>{status('poster',reason);return standby(id,reason)}
  if(host) closeModel(host)
  if(!item) return fallback('unknown')
  if((!study && !item.verified) || !item.credit || !/^[a-f0-9]{64}$/i.test(item.sha256||'')) return fallback('unverified')
  if(!(host instanceof HTMLElement)||poster?.contains(host))return fallback('container')
  if(profile.tier==='poster'&&!options.manual) return fallback('economy')
  if(signal?.aborted)return fallback('cancelled')
  const ac=new AbortController()
  let mounted, cancelled=false
  const originallyHidden=poster?.hidden
  function dispose(){
    if(cancelled)return
    cancelled=true
    ac.abort()
    mounted?.dispose()
    signal?.removeEventListener('abort',dispose)
    if(sessions.get(host)===session){
      if(poster) poster.hidden=originallyHidden
      sessions.delete(host)
    }
  }
  const session={dispose}
  sessions.set(host,session)
  signal?.addEventListener('abort',dispose,{once:true})
  const timer=setTimeout(()=>ac.abort(),12000)
  try{
    status('loading')
    const response=await fetch(new URL(item.path,import.meta.url),{signal:ac.signal,credentials:'same-origin'})
    if(!response.ok) throw Error('file-'+response.status)
    if(Number(response.headers.get('content-length'))>profile.maxBytes)throw Error('size')
    const bytes=await response.arrayBuffer()
    if(study&&bytes.byteLength!==study.bytes)throw Error('size')
    if(bytes.byteLength>profile.maxBytes)throw Error('size')
    if(!globalThis.crypto?.subtle)throw Error('integrity-unavailable')
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')
    if(hash!==item.sha256.toLowerCase())throw Error('fingerprint')
    if(ac.signal.aborted) throw Error('timeout')
    const {createView}=await import('./engine.js')
    mounted=await createView(bytes,{host,label:item.name,profile,
       lighting:{...settings,...options.lighting},hotspots:item.hotspots,
       signal:ac.signal,onCue:hotspot=>onCue?.({id,hotspot}),
       onLost:()=>{dispose();status('poster','context-lost')}})
    if(ac.signal.aborted||cancelled){mounted.dispose();throw Error('cancelled')}
    if(poster)poster.hidden=true
    status('ready','',mounted.metrics)
    return {id,get ready(){return !cancelled},rotate:mounted.rotate,zoom:mounted.zoom,
      reset:mounted.reset,setAudioLevel:mounted.setAudioLevel,dispose,metrics:mounted.metrics}
  }catch(error){
    if(cancelled)return standby(id,'cancelled')
    const why=ac.signal.aborted?'timeout':error.message
    dispose()
    return fallback(why)
  }finally{clearTimeout(timer)}
}


// Model previews remain explicitly separate from collection accession.
export async function spiritBytes(id,tier,signal){
 const item=catalog.find(i=>i.id===id&&/^IP-0[1-4]$/.test(i.id))
 const p=item?.preview?.[tier]
 if(!p||!['full','compact'].includes(tier))throw Error('not admitted')
 const compact=tier==='compact'
 if(p.bytes>(compact?2000000:5000000)||p.triangles>(compact?65000:120000))throw Error('profile')
 const response=await fetch(new URL(p.path,import.meta.url),{signal,credentials:'same-origin'})
 if(!response.ok)throw Error('HTTP '+response.status)
 const bytes=await response.arrayBuffer()
 if(bytes.byteLength!==p.bytes||!crypto.subtle)throw Error('integrity unavailable')
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')
 if(hash!==p.sha256)throw Error('integrity')
 return {bytes,entry:{...p,id,tier,maxTex:2048}}
}
