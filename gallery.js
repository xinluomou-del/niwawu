/* 一器四象 · integrated into the original hall's entry and lifecycle. */
;(()=>{
 const root=document.getElementById('spirit'),q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
 const view=q('#look'),still=q('#still'),frame=q('.costumes'),motion=matchMedia('(prefers-reduced-motion:reduce)')
 const [spin,close,reset]=all('.moves button'),notice=q('.wait'),retry=notice.querySelector('button'),hint=q('.orbit-hint')
 const text=[
 ['泥土','从一抔泥开始','两层弧纹沿腹部展开，红围巾的褶皱接住这道曲线。转到侧面，能看到红巾收在肩后。'],
 ['山野','把贺兰山系在颈间','沿着围巾看，米白山线一层叠一层。额角的叶果、腰间的小陶罐，把山野与泥土连在一起。'],
 ['暖阳','日轮从云间升起','额角的花瓣围着圆心舒展，日轮又在围巾上出现。腹前的云纹绕过四孔，与金色流苏呼应。'],
 ['音律','把听觉画成线','围巾上的长短音柱、腹前的弧线和高音谱号，共同表现乐声的起伏。纹样是创作意象，未使用演奏录音数据。']]
 let current=0,began=false,active=false,viewer=null,controller=null,request=0,pending=false,ready=false,manually=false
 let noGpu=false,reserved,stage,tier,raf=0,auto=false,stamp=0,tween=null
 const focusBar=q('#lenses'),zones=all('#lenses button')
 let nextFrame=0,chosen=-1
 const pose={yaw:0,zoom:1,focus:0,level:0,x:0,pitch:.107},metrics=[]
 function inform(msg,action=''){
  notice.querySelector('span').textContent=msg;retry.hidden=!action;retry.textContent=action;notice.hidden=!msg
 }
 function state(s){
  ready=s==='ready';root.dataset.view=s
  view.setAttribute('aria-busy',String(s==='loading'))
  view.tabIndex=ready?0:-1
  for(const b of [spin,close,reset])b.disabled=!ready
  still.hidden=ready;hint.hidden=!ready
  if(s==='poster'){run(false);tween=null;frame.classList.remove('zoomed')}
  focusBar.hidden=!ready||chosen<0
 }
 const record=()=>({...viewer?.stats(),active,ready,pending,auto,pose:{...pose},timings:metrics.slice(),index:current})
 function paint(){
   if(!raf&&active&&!document.hidden&&viewer&&ready)raf=requestAnimationFrame(tick)
 }
 function tick(t){
  raf=0
  if(!active||document.hidden||!viewer||!ready)return
  if(auto||tween){
    if(t<nextFrame-1.35){paint();return}
    nextFrame=nextFrame>0&&t-nextFrame<32?nextFrame+1000/60:t+1000/60
  }else nextFrame=0
  const dt=stamp?Math.min(60,Math.max(0,t-stamp)):0;stamp=t
  if(tween){
    const f=Math.min(1,Math.max(0,(t-tween.at)/440)),k=f*f*(3-2*f)
    for(const key of Object.keys(tween.to))pose[key]=tween.start[key]+k*(tween.to[key]-tween.start[key])
    if(f===1)tween=null
  }else if(auto)pose.yaw+=.00043*dt
  viewer.render(pose)
  frame.classList.toggle('zoomed',pose.zoom>1.09)
  if(tween||auto)paint()
 }
 function run(on){auto=on;spin.setAttribute('aria-pressed',String(on));spin.querySelector('span').textContent=on?'暂停旋转':'自动旋转';stamp=nextFrame=0;paint()}
 function focus(on){
  if(!on)chosen=-1
  focusBar.hidden=!ready||chosen<0
  close.setAttribute('aria-expanded',String(!focusBar.hidden))
  zones.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chosen)))
  close.setAttribute('aria-pressed',String(on));close.querySelector('span').textContent=on?'看全貌':'看细节'
 }
 function go(z,f,front=false,x=0,pitch=.107){
  run(false);focus(z>1.08)
  const to={zoom:z,focus:f,x,pitch}
  if(front){pose.yaw=Math.atan2(Math.sin(pose.yaw),Math.cos(pose.yaw));to.yaw=0}
  if(motion.matches){tween=null;Object.assign(pose,to)}
  else tween={start:{...pose},at:performance.now(),to}
  paint()
 }
 // Distances use metres in the actual inherited meshes. The object pivot never moves.
 function study(i){
   chosen=i
   const parts=[[1.245,-.94,true,0,.213],[2.31,1.43,true,.021,.066],[1.56,2.13,true,-.003,.076]]
   go(...parts[i])
 }
 zones.forEach((b,i)=>b.onclick=()=>study(i))
 spin.onclick=()=>run(!auto)
 close.onclick=()=>close.getAttribute('aria-pressed')==='true'?go(1,0):study(1)
 reset.onclick=()=>go(1,0,true)
 function zoom(z){
   run(false);tween=null;pose.zoom=Math.min(3,Math.max(.79,z))
   if(pose.zoom<=1.08)Object.assign(pose,{focus:0,x:0,pitch:.107})
   focus(pose.zoom>1.08);paint()
 }
 function rotate(dx){run(false);tween=null;pose.yaw+=dx;paint()}
 function show(i){
  const [name,title,note]=text[i];window.setSpirit(i)
  all('.forms button').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
  still.src='a/wa'+(i+1)+'.webp';still.alt='哇宝 · '+name+'形态正面'
  q('#originNote h3').textContent=title;q('#originNote p').textContent=note
  view.setAttribute('aria-label','哇宝 · '+name+'。左右键旋转，加减键缩放，零键复位。')
 }
 async function open(){
  const seq=++request,idx=current,t0=performance.now(),id='IP-0'+(idx+1)
  controller?.abort();const ac=controller=new AbortController(),signal=ac.signal
  const timer=setTimeout(()=>ac.abort(),15000)
  const item={id,seq}
  pending=true
  // Keep the last pose visible until replacement. Never mix the previous name with new artwork.
  if(!viewer||!ready){show(idx);state('loading')}
  else all('.forms button').forEach((b,k)=>b.classList.toggle('fetching',k===idx))
  view.setAttribute('aria-busy','true')
  inform('正在载入…')
  try{
   stage??=await import('./models/stage.js')
   const profile=stage.deviceProfile()
   if(profile.tier==='poster'&&!manually)throw Error('economy')
   tier??=profile.tier==='full'&&!matchMedia('(pointer:coarse) and (max-width:1024px)').matches?'full':'compact'
   item.tier=tier
   if(!viewer&&!reserved&&!noGpu){
    const canvas=document.createElement('canvas')
    const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:tier==='compact'?'low-power':'default'})
    if(ctx)reserved={canvas,ctx};else noGpu=true
   }
   if(noGpu)throw Error('WebGL2')
   const [{createGallery},model]=await Promise.all([import('./models/engine.js'),stage.spiritBytes(id,tier,signal)])
   if(seq!==request)return
   if(signal.aborted)throw Error('timeout')
   item.transferAndEngine=+(performance.now()-t0).toFixed(1)
   if(!viewer){
    viewer=createGallery(view,tier==='compact',()=>{
     request++;controller?.abort();pending=false;viewer?.dispose();viewer=null
     all('.forms button').forEach(b=>b.classList.remove('fetching'))
     show(current);state('poster');inform('已切换为静态图','恢复三维')
    },reserved)
    reserved=null
   }
   await viewer.replace(model.bytes,model.entry,signal,pose)
   if(seq!==request)return
   show(idx);state('ready');inform('');paint()
   item.result='ready';item.ms=+(performance.now()-t0).toFixed(1);item.pose={...pose}
  }catch(e){
   if(seq!==request)return
   item.result=signal.aborted?'timeout':e.message
   viewer?.dispose();viewer=null
   show(idx);state('poster')
   if(e.message==='economy')inform('省流量预览','开启三维')
   else if(e.message==='WebGL2')inform('静态预览','重试三维')
   else inform('暂用静态图','重试三维')
  }finally{
   clearTimeout(timer)
   if(seq===request){pending=false;all('.forms button').forEach(b=>b.classList.remove('fetching'))}
   if(!item.result)item.result='superseded'
   metrics.push(item);if(metrics.length>32)metrics.shift()
  }
 }
 retry.onclick=()=>{noGpu=false;manually=true;open()}
 function select(n){
   n=(n+4)%4
   if(n===current&&began)return
   current=n;if(began)open();else show(n)
 }
 all('.forms button').forEach((b,i)=>{
  b.onclick=()=>select(i)
  b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();select(i+(e.key==='ArrowRight'?1:-1));all('.forms button')[current].focus({preventScroll:true})
  }}
 })
 const fold=q('#unfold'),note=q('#originNote')
 fold.onclick=()=>{
  note.hidden=!note.hidden;fold.setAttribute('aria-expanded',String(!note.hidden))
  const behavior=motion.matches?'instant':'smooth'
  if(!note.hidden)note.scrollIntoView({block:'nearest',behavior})
  else if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start',behavior})
 }
 let pointer=null,gesture=null
 function start(x,y){return {x,y,dx:0,lock:''}}
 function drag(g,x,y){
  const dx=x-g.x,dy=y-g.y
  if(!g.lock&&Math.max(Math.abs(dx),Math.abs(dy))>=5)g.lock=Math.abs(dx)>Math.abs(dy)?'x':'y'
  if(g.lock!=='x')return false
  rotate((dx-g.dx)*5.1/view.clientWidth);g.dx=dx;return true
 }
 const gap=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)
 view.addEventListener('touchstart',e=>{
   if(!ready)return
   let t=e.touches
   gesture=t.length===1?start(t[0].clientX,t[0].clientY):{d:Math.max(5,gap(t)),z:pose.zoom}
 },{passive:true})
 view.addEventListener('touchmove',e=>{
   if(!ready||!gesture)return
   const t=e.touches
   if(t.length===2&&gesture.d){if(e.cancelable)e.preventDefault();zoom(gesture.z*gap(t)/gesture.d)}
   else if(t.length===1&&!gesture.d&&drag(gesture,t[0].clientX,t[0].clientY)&&e.cancelable)e.preventDefault()
 },{passive:false})
 view.ontouchend=view.ontouchcancel=()=>gesture=null
 view.onpointerdown=e=>{
  if(!ready||e.pointerType==='touch'||e.button)return
  pointer=start(e.clientX,e.clientY);view.setPointerCapture(e.pointerId)
 }
 view.onpointermove=e=>{if(pointer&&e.pointerType!=='touch')drag(pointer,e.clientX,e.clientY)}
 view.onlostpointercapture=view.onpointercancel=view.onpointerup=()=>pointer=null
 view.addEventListener('wheel',e=>{
  if(!ready||document.activeElement!==view||e.ctrlKey)return
  e.preventDefault();zoom(pose.zoom*Math.exp(-e.deltaY*.0014))
 },{passive:false})
 view.onkeydown=e=>{
  if(!ready||e.ctrlKey||e.altKey||e.metaKey)return
  const fn={ArrowRight:()=>rotate(.26),ArrowLeft:()=>rotate(-.26),'+':()=>zoom(pose.zoom*1.2),'=':()=>zoom(pose.zoom*1.2),'-':()=>zoom(pose.zoom/1.2),'0':reset.onclick,Escape:reset.onclick}[e.key]
  if(fn){e.preventDefault();fn()}
 }
 window.gallery={start(){if(!began){began=true;open()}},params:{},slideTo:select,slidePrev:()=>select(current-1),slideNext:()=>select(current+1),get activeIndex(){return current},stats:record,setAudioLevel(value){pose.level=Math.max(0,Math.min(1,+value||0));paint()}}
 show(0);state('idle');inform('')
 // Restore the exhibition anchor on rotation only when the visitor was aligned with it.
 let aligned=false, vw=innerWidth, vh=innerHeight, manualUntil=0
 const allowScroll=()=>{manualUntil=performance.now()+360}
 addEventListener('touchmove',allowScroll,{passive:true})
 addEventListener('wheel',allowScroll,{passive:true})
 const watch=()=>{if(Math.abs(innerWidth-vw)<4&&Math.abs(innerHeight-vh)<4)aligned=Math.abs(root.getBoundingClientRect().top)<4}
 addEventListener('scroll',watch,{passive:true})
 addEventListener('resize',()=>{
   const changed=Math.abs(vw-innerWidth)>32||(Math.abs(vh-innerHeight)>18&&!gesture&&performance.now()>manualUntil)
   vw=innerWidth;vh=innerHeight
   if(changed&&aligned&&began&&!document.querySelector('#directory').open){
     const anchor=()=>scrollTo({top:root.getBoundingClientRect().top+scrollY,behavior:'instant'})
     anchor()
     requestAnimationFrame(()=>{anchor();watch()})
   }
 },{passive:true})
 const observer=new IntersectionObserver(es=>{active=es[es.length-1].isIntersecting;stamp=0;paint()})
 observer.observe(frame)
 document.addEventListener('visibilitychange',()=>{stamp=0;paint()})
 motion.addEventListener('change',()=>{if(motion.matches){run(false);if(tween)Object.assign(pose,tween.to);tween=null;paint()}})
 addEventListener('pagehide',e=>{if(!e.persisted){request++;controller?.abort();viewer?.dispose()}})
const backdrop=document.getElementById('hillscape'),stageEl=document.getElementById('look')
function landscape(){
 const c=backdrop.getContext('2d'),w=backdrop.clientWidth,h=backdrop.clientHeight, d=Math.min(2,devicePixelRatio)
 backdrop.width=w*d;backdrop.height=h*d;c.scale(d,d)
 const x=stageEl.parentElement.offsetLeft+stageEl.offsetWidth/2,y=stageEl.parentElement.offsetTop+stageEl.offsetHeight*.462,r=Math.min(stageEl.offsetWidth*.403,stageEl.offsetHeight*.408)
 const grad=(g,colors)=>{colors.forEach(([a,b])=>g.addColorStop(a,b));return g}
 c.fillStyle=grad(c.createRadialGradient(x,y,0,x,y,Math.max(h,w*.71)),[[0,'#5b7566'],[.32,'#2d5146'],[.67,'#102f2b'],[1,'#041a1a']]);c.fillRect(0,0,w,h)
 let circ=(rr,fill,line)=>{c.beginPath();c.arc(x,y,rr,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.stroke()}}
 c.lineWidth=.8
 circ(r,grad(c.createLinearGradient(x,y-r,x,y+r),[[0,'#f5d398'],[.53,'#c58b46'],[1,'#c78e3a12']]),'#ffdb9380')
 circ(r*1.057,null,'#efd49066');circ(r*1.19,null,'#f7d28a33')
 for(let i=0;i<120;i++){const a=i*Math.PI/60,cs=Math.cos(a),sn=Math.sin(a),R=r*1.06+(i%5?2.6:7)
 c.strokeStyle=i%5?'#f2d39664':'#f2d396da';c.beginPath();c.moveTo(x+r*1.064*cs,y+r*1.064*sn);c.lineTo(x+R*cs,y+R*sn);c.stroke()}
 const floor=stageEl.offsetTop+stageEl.offsetHeight*(.5+.430*Math.min(1,(stageEl.offsetWidth/stageEl.offsetHeight)/.88)), S=Math.sin
 for(let k=0;k<4;k++){
   c.fillStyle=['#617b6877','#2d5649e3','#203f36','#102d29'][k]
   c.beginPath(); c.moveTo(0,h)
   for(let i=0;i<=w+3;i+=1.5){
     let t=i/w,a=t*10+k*4+1.5,b=t*42+k
     let u=Math.abs(t-.5)*2;const ridge=.17-.086*u+.045*k +.022*S(a*1.5)+.016*S(b*.68)+.008*S(b*2.1)+.0033*S(b*6)+.0018*S(b*12)+.0011*S(b*39)
     c.lineTo(i,floor-Math.min(h,w*.88)*(.32-ridge)) 
   }c.lineTo(w,h);c.fill()
 }
 c.fillStyle=grad(c.createLinearGradient(x,floor-Math.min(h,w)*.23,x,h),[[0,'#56736100'],[.34,'#51726255'],[.56,'#142f2b'],[1,'#071a19']]);c.fillRect(0,floor-Math.min(h,w)*.23,w,h)
 c.fillStyle=grad(c.createLinearGradient(0,0,w,0),[[0,'#03181373'],[.34,'#03181300'],[.66,'#03181300'],[1,'#03181367']]);c.fillRect(0,0,w,h);c.save();c.translate(x,floor);c.scale(2.8,.32);c.fillStyle=grad(c.createRadialGradient(0,0,0,0,0,r),[[0,'#b1935788'],[1,'#b1935700']]);c.fillRect(-r,-r,r*2,r*2);c.restore()
}
function layout(){
 const h=view.clientHeight,w=view.clientWidth,edge=Math.min(w/.88,h)
 frame.style.setProperty('--wa-size',edge+'px')
 frame.style.setProperty('--wa-ground',.5*h+.428*edge+'px')
 frame.style.setProperty('--wa-scale',edge+'px')
 landscape();paint()
}
new ResizeObserver(layout).observe(frame)
new ResizeObserver(layout).observe(backdrop)
layout()
})()