/* 泥音之门 v004. Original synthesized five-second cue, no stock music.
   Only an explicit, rights-documented source may be added by the curator. */
;(() => {
 'use strict'
 if (window.NWaudio) return
 const resource=path=>window.shanFile?.(path)||new URL(path,document.baseURI).href
 const gateURL=resource('audio/gate.wav'),scoreURL=resource('audio/shanyue.mp3')
 const Context=window.AudioContext||window.webkitAudioContext
 let enabled=false,volume=.88,manualDuck=false,bedVolume=.64,doorVolume=1
 let bedError='',gateError='',waking=false
 // Fetch bytes in advance. Decoding and playback are initiated by the entrance gesture.
 const requests=new Map()
 function load(url){
   if(!requests.has(url)){
     const req=window.shanBytes?Promise.resolve(window.shanBytes(url)):fetch(url,{signal:globalThis.AbortSignal?.timeout?.(15000)}).then(r=>{
       if(!r.ok)throw Error('声音文件不可用')
       return r.arrayBuffer()
     }).catch(()=>{requests.delete(url);return null})
     requests.set(url,req)
   }
   return requests.get(url)
 }
 load(gateURL);load(scoreURL)
 const listeners = new Set()
 const channels = ['bed','door','touch','specimen']
 const buses = Object.create(null), meters = Object.create(null)
 let context, master, failure = '', doorBuffer, cueRequest, disposed = false
 const running = () => context?.state === 'running'
 const allowed = () => enabled && !disposed && !document.hidden
 function meter(){
   const unit=context.createAnalyser()
   unit.fftSize=2048;unit.smoothingTimeConstant=.63
   return unit
 }
 function ensureGraph(){
   if(context) return true
   if(!Context || disposed){ failure='浏览器音频不可用';return false }
   try {
     context = new Context()
     master = context.createGain(); master.gain.value=0
     meters.mix=meter()
     master.connect(meters.mix); meters.mix.connect(context.destination)
     for (const name of channels) {
       const gain=buses[name]=context.createGain()
       gain.gain.value=0
       meters[name]=meter()
       gain.connect(meters[name]);meters[name].connect(master)
     }
     context.onstatechange = () => {mix();emit()}
     mix()
     return true
   } catch {failure='声音暂不可用';return false}
 }
 function fade(node,to,seconds=.06) {
   const p=node.gain,now=context.currentTime
   if (typeof p.cancelAndHoldAtTime==='function') p.cancelAndHoldAtTime(now)
   else {const v=p.value;p.cancelScheduledValues(now);p.setValueAtTime(v,now)}
   p.linearRampToValueAtTime(to,now+seconds)
 }
 // Each bus has its own level so leaving a preview never turns a user mute back on.
 function mix(){
   if(!master)return
   const ducked = manualDuck || specimen.active()
   fade(master,allowed()?volume:0,.085)
   fade(buses.bed,ducked?0:bedVolume*(door.active()?.25:1),ducked||door.active()?.08:.58)
   fade(buses.door,doorVolume,.025)
   fade(buses.touch,ducked||door.active()?0:.48,.024)
   fade(buses.specimen,.86,.045)
 }
 function snapshot(){
   const audible=!!(running() && allowed() && volume>0)
   return {enabled,playing:audible&&((door.active()&&doorVolume>0)||(music.active()&&bedVolume>0&&!manualDuck)||specimen.active()||touch.active()),
     ready:!!running(),supported:!!Context,volume,ducked:manualDuck||specimen.active()||door.active(),
     gatePlaying:door.active()&&audible&&doorVolume>0,gateError,bedError,bedVolume,doorVolume,waking,hasMusic:music.has(),musicPlaying:music.active()&&audible&&!manualDuck&&bedVolume>0,
     hasRecording:specimen.has(),recordingPlaying:specimen.active()&&audible,
     failure,rate:context?.sampleRate||null,time:door.time(),recordingTime:specimen.time()}
 }
 function emit(){
   const state=snapshot()
   for(const fn of listeners){try{fn(state)}catch(e){ console.warn('声音状态订阅异常',e) }}
 }
 function unlock(){
   if(!allowed() || !ensureGraph()){emit();return Promise.resolve(false)}
   if(!running()){
     // Do not wait for a blocked resume before presenting content.
     try {context.resume().then(()=>{mix();emit()},emit)} catch {emit()}
   }
   mix();emit()
   if(running())return Promise.resolve(true)
   return new Promise(resolve=>{
     const done=()=>{clearTimeout(timer);context.removeEventListener('statechange',done);resolve(!!running())}
     const timer=setTimeout(done,2000)
     context.addEventListener('statechange',done)
   })
 }
 async function decode(src){
   const bytes=await load(src)
   if(!bytes)throw Error('音频文件不可用')
   return context.decodeAudioData(bytes.slice(0))
 }
 function prepareDoor(){
   if(doorBuffer)return Promise.resolve(doorBuffer)
   if(!cueRequest) cueRequest=decode(gateURL).then(buf=>{
     if(!disposed)doorBuffer=buf
     return buf
   }).finally(()=>{cueRequest=null})
   return cueRequest
 }
 // One short buffer per lane. A fading tail is disconnected when it actually ends.
 function lane(name,loop=false){
   let nowPlaying=null
   function time(){
     if(!nowPlaying)return 0
     const {source,start,offset}=nowPlaying
     const dt=Math.max(0,context.currentTime-start)+offset
     return loop?dt%source.buffer.duration:Math.min(source.buffer.duration,dt)
   }
   function stop(soft=.055) {
     const part=nowPlaying
     if(!part)return
     nowPlaying=null
     fade(part.level,0,soft)
     try{ part.source.stop(context.currentTime+soft+.002) }catch{}
     mix();emit()
   }
   function play(buffer,offset=0,attack=.01){
     if(!allowed()||!running() || offset>=buffer.duration)return false
     stop()
     const source=context.createBufferSource(),level=context.createGain()
     source.buffer=buffer;source.loop=loop
     level.gain.value=0
     source.connect(level);level.connect(buses[name])
     const part=nowPlaying={source,level,start:context.currentTime,offset}
     source.onended=()=>{
       source.disconnect();level.disconnect()
       if(nowPlaying===part){nowPlaying=null;mix();emit()}
     }
     fade(level,1,attack);mix()
     source.start(0,offset)
     emit();return true
   }
   return {time,stop,play,active:()=>!!nowPlaying}
 }
 // An original soundtrack and the two archive recordings are kept separate.
 // A locally held rights description is required. Software cannot verify that description.
 function track(name,loop){
   const sound=lane(name,loop)
   let asset,buffer,ticket=0,offset=0
   function set(spec){
     ticket++;sound.stop(.11);offset=0;asset=null;buffer=null
     if(!spec){emit();return true}
     try{
       if(!['src','credit','rights'].every(k=>typeof spec[k]==='string'&&spec[k].trim()))throw Error()
       const src=new URL(spec.src,document.baseURI)
       if(src.href!==scoreURL && (src.origin!==location.origin || !/^https?:$/.test(src.protocol)))throw Error()
       asset={...spec,src:src.href};failure='';emit();return true
     }catch{failure='请核实本地音源、署名和授权';emit();return false}
   }
   function pause(){
     ticket++
     if(sound.active())offset=sound.time()
     sound.stop(loop?.23:.075)
   }
   async function play(position){
     if(!asset || !allowed())return false
     const id=++ticket
     if(!await unlock()||id!==ticket)return false
     try{
       const next=buffer||await decode(asset.src)
       if(id!==ticket||!allowed())return false
       buffer=next;failure=''
       const start=Number.isFinite(position)?Math.max(0,position):offset
       offset=0
       return sound.play(buffer,start>=buffer.duration?0:start,loop?.38:.045)
     }catch{if(id===ticket){failure='音频暂时无法载入';if(loop)bedError='配乐加载失败';emit()}return false}
   }
   return Object.freeze({set,play,pause,stop(){pause();offset=0},has:()=>!!asset,active:sound.active,time:()=>sound.active()?sound.time():offset})
 }
 const music=track('bed',true),specimen=track('specimen',false)
 const door=lane('door'),touch=lane('touch')
 // A call made before user activation must not be replayed on a subsequent click.
 let doorTicket=0
 function stopGate(){++doorTicket;door.stop(.064)}
 async function startGate(preview=false){
   if(!allowed()||volume<=0)return false
   
   stopGate()
   const id=doorTicket,origin=performance.now()
   if(!await unlock()||id!==doorTicket){if(id===doorTicket&&enabled){gateError='请点按重试以开启声音';emit()}return false}
   try{
     const b=await prepareDoor()
     if(id!==doorTicket||!allowed()||!running())return false
     // Live visual gate is the clock. A manual preview can start at the file's first sample.
     const offset=preview?0:(performance.now()-origin)/1000
     if(offset>=b.duration-.09){gateError='开门声加载超时';emit();return false}
     gateError='';failure='';return door.play(b,offset,.008)
   }catch{if(id===doorTicket){gateError='开门声未载入';emit()}return false}
 }
 // Very soft, non-melodic clay contact with a minimum interval.
 let tick,last=-Infinity
 async function click(){
   if(!allowed()||manualDuck||door.active()||specimen.active()||performance.now()-last<165)return false
   last=performance.now()
   if(!await unlock()||!allowed()||door.active())return false
   if(!tick){
     const rate=context.sampleRate
     tick=context.createBuffer(1,Math.round(rate*.097),rate)
     const pcm=tick.getChannelData(0)
     for(let n=0;n<pcm.length;n++){
       const t=n/rate
       pcm[n]=.16*Math.min(1,t/.003)*Math.exp(-t*62)*
        (Math.sin(Math.PI*2*445*t)+.41*Math.sin(Math.PI*2*719*t)+.16*Math.sin(Math.PI*2*1538*t))
     }
   }
   return touch.play(tick,0,.002)
 }
 function quiet(){
   stopGate();touch.stop(.026);specimen.pause();music.pause();mix();emit()
 }
 let wakeId=0
 async function activate(on=true){
   if(disposed)return false
   const id=++wakeId
   enabled=on;failure=bedError=gateError=''
   if(!on){waking=false;quiet();return false}
   if(!volume)volume=.88
   waking=true
   const opening=unlock()
   const cue=context?prepareDoor().catch(()=>{if(id===wakeId){gateError='开门声未载入';emit()}}):Promise.resolve()
   if(!await opening||id!==wakeId){
     if(id===wakeId){failure='未能开启声音，请重试';waking=false;emit()}
     return false
   }
   if(!music.active()){
     music.play().then(ok=>{
       if(id!==wakeId)return
       waking=false
       if(!ok&&!document.hidden)bedError='配乐加载失败'
       emit()
     })
   }else waking=false
   mix();emit()
   await Promise.race([cue,new Promise(resolve=>setTimeout(resolve,1600))])
   return id===wakeId&&enabled
 }
 function toggle(){return activate(!enabled||!running()||!!bedError||!!gateError)}
 function setVolume(v){
   if(!Number.isFinite(+v))return
   volume=Math.max(0,Math.min(1,+v));mix();emit()
 }
 function level(name,value){
   if(!Number.isFinite(+value))return
   const v=Math.max(0,Math.min(1,+value))
   if(name==='bed')bedVolume=v
   if(name==='door')doorVolume=v
   mix();emit()
 }
 function duck(on){manualDuck=!!on;mix();emit()}
 function data(name='mix',waveform,spectrum){
   const m=meters[name]
   if(!m||!running())return null
   const samples=waveform||new Float32Array(m.fftSize)
   const bins=spectrum||new Float32Array(m.frequencyBinCount)
   m.getFloatTimeDomainData(samples);m.getFloatFrequencyData(bins)
   return {samples,bins,sampleRate:context.sampleRate,binHz:context.sampleRate/m.fftSize,
     clock:context.currentTime,time:name==='specimen'?specimen.time():name==='bed'?music.time():door.time()}
 }
 function hide(){
   if(document.hidden){++wakeId;waking=false;quiet()}
   else if(enabled&&!disposed)activate(true)
 }
 function dispose(){
   if(disposed)return
   quiet();disposed=true

   document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',exit)
   listeners.clear();doorBuffer=null;tick=null;music.set(null);specimen.set(null)
   if(context){context.onstatechange=null;context.close().catch(()=>{})}
 }
 function exit(e){if(e.persisted)quiet();else dispose()}
 window.addEventListener('pageshow',e=>{if(e.persisted&&!document.hidden&&enabled)activate(true)})
 document.addEventListener('visibilitychange',hide)
 window.addEventListener('pagehide',exit)
 music.set({src:scoreURL,credit:'山月回声 · 国风合奏版',rights:'本项目生成的配乐，供展厅使用'})
 window.NWaudio=Object.freeze({
   activate,level,
   snapshot,subscribe(fn){listeners.add(fn);fn(snapshot());return ()=>listeners.delete(fn)},
   toggle,unlock,gate:()=>startGate(false),preview:()=>startGate(true),stopGate,click,setVolume,duck,
   music,recording:specimen,read:data,dispose
 })
})()

