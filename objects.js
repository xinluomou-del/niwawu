// 器物展厅 · 用同一件展品联动序厅、参考图与三维模型。
;(()=>{
 const find=s=>document.querySelector(s), host=find('#objMount'), image=find('.inspect')
 const tools=find('#objTools'),retry=find('#objRetry'),notice=find('#objNotice'), zoom=find('#zoom')
 const three=find('#to3d'),photo=find('#toPhoto'),frame=find('.studyFrame')
 let choice=window.museum.pots.activeIndex,near=false,mode='model',seq=0,request,view,manual=false
 let module,metrics=[]
 const fit=()=>[1.23,Math.min(1.57,1.1*Math.max(1,host.clientWidth/host.clientHeight)),1.18][choice]
 function home(){view?.reset();view?.zoom(fit());if(choice===0)view?.rotate(0,-.105);if(choice===1)view?.rotate(.14,0)}
 function cancel(){
  ++seq;request?.abort();request=null;view?.dispose();view=null
  host.hidden=true;image.hidden=false;tools.hidden=true;frame.classList.remove('rendered')
  retry.hidden=true;notice.textContent='';host.setAttribute('aria-busy','false')
 }
 function fail(reason){
  cancel()
  mode='photo';buttons()
  notice.textContent=reason==='economy'?'省流量模式':'已显示原图'
  retry.hidden=false;retry.textContent=reason==='economy'?'开启三维':'重试三维'
  zoom.hidden=true
 }
 function buttons(){
  for(const b of [three,photo])b.setAttribute('aria-pressed',String((b===three)===(mode==='model')))
  zoom.hidden=mode!=='photo'
  image.classList.remove('large');zoom.textContent='放大刻纹　＋';zoom.setAttribute('aria-pressed','false')
 }
 async function sync(){
  cancel();buttons()
  if(!near||mode==='photo')return
  const token=seq, id='OBJ-0'+(choice+1), start=performance.now()
  request=new AbortController()
  host.hidden=false;host.setAttribute('aria-busy','true')
  notice.textContent='正在载入三维器物…'
  try{
   module??=await import('./models/stage.js')
   if(seq!==token)return
   const result=await module.openModel(id,{host,manual,signal:request.signal,
    lighting:{hemisphere:1.72,keyPower:2.55,fillPower:.75,accentPower:1.1,exposure:1.01},
    onStatus({state,reason}){if(state==='poster'&&seq===token)fail(reason)}
   })
   if(seq!==token){result.dispose();return}
   if(!result.ready){fail(result.reason);return}
   view=result;home();image.hidden=true;host.setAttribute('aria-busy','false')
   tools.hidden=false;notice.textContent='拖动旋转';frame.classList.add('rendered')
   metrics.push({id,...result.metrics,ms:Math.round(performance.now()-start)})
   if(metrics.length>24)metrics.shift()
  }catch{if(seq===token)fail('unavailable')}
 }
 three.onclick=retry.onclick=()=>{manual=true;mode='model';sync()}
 photo.onclick=()=>{mode='photo';sync()}
 tools.onclick=e=>{
  const action=e.target.closest('button')?.dataset.action
  if(action==='reset')home()
  if(action==='in')view?.zoom(1.22)
  if(action==='out')view?.zoom(1/1.22)
  if(action==='turn')view?.rotate(Math.PI/2)
 }
 host.addEventListener('keydown',e=>{
  if(e.key==='Home'||e.key==='0'){e.preventDefault();e.stopPropagation();home()}
 },true)
 // Leave page scrolling available until the visitor chooses the canvas.
 host.addEventListener('pointerdown',e=>e.target.focus({preventScroll:true}),true)
 host.addEventListener('wheel',e=>{if(document.activeElement!==e.target)e.stopPropagation()}, {passive:true,capture:true})
 addEventListener('museum:object',e=>{choice=e.detail;sync()})
 new IntersectionObserver(([entry])=>{
  if(near!==entry.isIntersecting){near=entry.isIntersecting;sync()}
 },{rootMargin:'80px'}).observe(frame)
 window.museum.objects={stats:()=>({choice,mode,ready:!!view?.ready,metrics:metrics.slice()})}
 addEventListener('pagehide',cancel)
 addEventListener('pageshow',e=>{if(e.persisted)sync()})
})()
