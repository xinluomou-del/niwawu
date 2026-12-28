'use strict'
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let index=0,ipReady=false
function update(name,n){
 if(name==='pot'){
  const [label,num,desc]=plates[n]
  index=n
  $('.edition em').textContent='0'+(n+1)
  $('.shape').textContent=label
  $('.specimen strong').textContent=num+'　'+label
  $('.specimen p').textContent=desc
  $('.inspect').innerHTML=vessel(n,'story')
  window.dispatchEvent(new CustomEvent('museum:object',{detail:n}))
  $('.inspect').classList.remove('large')
  $('#zoom').setAttribute('aria-pressed','false');$('#zoom').textContent='放大刻纹　＋'
  all('.chooser button').forEach((el,i)=>el.setAttribute('aria-pressed',String(n===i)))
 }
}
const speed=()=>reduced.matches?0:510
function carousel(selector,controls,name,initialSlide){
 const element=$(selector),buttons=all(controls)
 function sync(s){
  s.slides.forEach((el,i)=>el.setAttribute('aria-hidden',String(i!==s.activeIndex)))
  update(name,s.activeIndex)
 }
 let sw
 if(window.Swiper){
  sw=new Swiper(element,{rewind:true,initialSlide,speed:speed(),spaceBetween:20,threshold:6,longSwipesRatio:.32,touchAngle:40,a11y:{enabled:true,slideLabelMessage:'第 {{index}} 件，共 {{slidesLength}} 件'},on:{init:sync,slideChange:sync}})
 }else{
  const slides=[...element.firstElementChild.children]
  sw={slides,params:{},slideTo(i){this.activeIndex=(i+slides.length)%slides.length;slides.forEach((el,n)=>el.hidden=n!==this.activeIndex);sync(this)},slideNext(){this.slideTo(this.activeIndex+1)},slidePrev(){this.slideTo(this.activeIndex-1)},update(){}}
  sw.slideTo(initialSlide)
 }
 buttons[0].onclick=()=>sw.slidePrev();buttons[1].onclick=()=>sw.slideNext()
 element.onkeydown=ev=>{if(['ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();ev.key==='ArrowLeft'?sw.slidePrev():sw.slideNext()}}
 return sw
}
const pots=carousel('.vessels','.arrows button','pot',0)
const actors=window.gallery
all('.chooser button').forEach((el,n)=>el.onclick=()=>pots.slideTo(n))
$('#zoom').onclick=()=>{
 const z=$('.inspect').classList.toggle('large')
 $('#zoom').textContent=z?'恢复全貌　−':'放大刻纹　＋'
 $('#zoom').setAttribute('aria-pressed',String(z))
}
function prepareActors(){
 if(ipReady)return;ipReady=true
 actors.start()
}
const near=new IntersectionObserver(items=>{if(items.some(x=>x.isIntersecting)){prepareActors();near.disconnect()}},{rootMargin:'0px 0px -13% 0px'})
near.observe($('#spirit'))
if(location.hash==='#spirit')prepareActors()
$('#quickMenu').onclick=$('#menu').onclick=()=>$('#directory').showModal()
$('#directory').onclick=e=>{if(e.target.closest('a,button'))$('#directory').close()}

const audioBus=window.NWaudio
if(audioBus){
 audioBus.subscribe(s=>{
  const error=s.gateError||s.bedError||s.failure
  const paused=s.enabled&&s.ready&&!s.waking&&!s.musicPlaying&&!s.gatePlaying&&s.ducked&&s.bedVolume>0
  const label=!s.enabled?'声音 · 关':error?'声音重试':s.waking?'载入中':s.musicPlaying?'配乐 · 开':s.gatePlaying?'转场音效':paused?'音效播放中':s.bedVolume===0?'配乐 · 关':'开启声音'
  $('#music span').textContent=label
  $('#toggleMix').textContent=error&&s.enabled?'重试声音':s.enabled&&s.ready?'关闭展厅声音':'开启展厅声音'
  $('#music').className=!s.enabled?'off':s.musicPlaying||s.gatePlaying?'enabled live':'enabled'
  all('[data-sound-toggle]').forEach(b=>{
   b.setAttribute('aria-pressed',String(s.enabled&&s.ready)); b.setAttribute('aria-label',label+'，切换展厅声音')
   b.title=error?'重试声音':s.enabled&&s.ready?'关闭配乐与转场音效':'开启配乐与转场音效'
  })
  $('#soundIssue').hidden=!error||!s.enabled
  $('#soundIssue span').textContent=error
  $('#scoreState').textContent=error||(!s.enabled?'展厅静音':s.musicPlaying?'正在循环播放':s.waking?'正在载入':paused?'配乐暂歇':s.bedVolume===0?'配乐音量为零':'等待开启')
 })
 all('[data-sound-toggle]').forEach(b=>b.onclick=()=>audioBus.toggle())
 for(const b of all('.arrows button,.forms button,.moves button,#unfold,.chooser button,#zoom,#menu,#quickMenu'))b.addEventListener('click',()=>audioBus.click())
 for(const b of all('[data-mix]'))b.oninput=()=>audioBus.level(b.dataset.mix,b.value/100)
 $('#soundIssue button').onclick=async()=>{const retryDoor=audioBus.snapshot().gateError;if(await audioBus.activate(true)&&retryDoor)audioBus.preview()}
 $('#testDoor').onclick=async()=>{if(await audioBus.activate(true))audioBus.preview()}
}else $('#music').hidden=$('#soundFloat').hidden=true
new IntersectionObserver(e=>$('#quick').hidden=e[0].isIntersecting,{rootMargin:'18px 0px 0px'}).observe($('header'))
const home=$('#home')
new IntersectionObserver(entries=>home.classList.toggle('visible',entries[0].isIntersecting)).observe(home)
let shift=0
function parallax(x,y){
 if(reduced.matches)return
 cancelAnimationFrame(shift);shift=requestAnimationFrame(()=>{
 home.style.setProperty('--mx',x.toFixed(2)+'px');home.style.setProperty('--my',y.toFixed(2)+'px')
 })
}
home.addEventListener('pointermove',e=>{
 const r=home.getBoundingClientRect()
 parallax(15*(e.clientX/r.width-.5),11*((e.clientY-r.top)/r.height-.5))
},{passive:true})
home.addEventListener('pointerleave',()=>parallax(0,0))
home.addEventListener('pointerup',e=>{if(e.pointerType==='touch')parallax(0,0)})
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger)
 const mm=gsap.matchMedia()
 mm.add('(prefers-reduced-motion:no-preference)',()=>{
  gsap.timeline({scrollTrigger:{trigger:home,start:'top top',end:'bottom top',scrub:true}})
   .to('.peaks',{yPercent:5,ease:'none'},0).to('.echo',{xPercent:-5,ease:'none'},0)
   .to('.orbit',{rotation:18,ease:'none'},0).to('.near',{yPercent:-8,ease:'none'},0)
 })
}
history.scrollRestoration='manual'
const stages=['home','story','mix','spirit','sources']
const clean=()=>stages.includes(location.hash.slice(1))?location.hash.slice(1):'home'
const present=dst=>{
 const node=$('#'+dst)
 if(dst==='spirit')prepareActors()
 scrollTo({left:0,top:Math.max(0,node.getBoundingClientRect().top+scrollY),behavior:'instant'})
 for(const a of all('nav a')){if(a.hash==='#'+dst)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
function navigate(dst,animate=false,first=false){
 const action=()=>present(dst)
 if(animate&&typeof openGate==='function')openGate(dst,action,first)
 else {action();if(!first)$('#'+dst).focus({preventScroll:true})}
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"],[data-show]')
 if(!link||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
 e.preventDefault()
 const replay=link.hasAttribute('data-show')
 const dst=replay?'home':link.hash.slice(1)
 if(!stages.includes(dst))return
 const active=clean()
 if(location.hash!=='#'+dst)history.pushState({stage:dst},'','#'+dst)
 const major=!!link.closest('nav,.links')||link.matches('.enter')||dst==='spirit'||dst==='story'||dst==='home'
 navigate(dst,replay||(major&&(active!==dst||Math.abs($('#'+dst).getBoundingClientRect().top)>42)))
})
addEventListener('popstate',()=>{if($('#directory').open)$('#directory').close();navigate(clean(),true)})
addEventListener('pagehide',()=>window.nwwDoor?.cancel())
addEventListener('pageshow',e=>{if(e.persisted)present(clean())})
reduced.addEventListener('change',()=>{
 actors.params.speed=pots.params.speed=speed()
 if(reduced.matches){window.nwwDoor?.cancel();home.style.removeProperty('--mx');home.style.removeProperty('--my')}
})
window.museum={pots,actors,get busy(){return !$('#gate').hidden},get plan(){return 'A'}}
const entry=$('#soundEntry')
async function enter(withAudio){
 if(entry.hidden||entry.dataset.busy)return
 entry.dataset.busy='yes'
 $('#enterMusic').textContent=withAudio?'正在开启声音…':'进入展厅…'
 try{await audioBus?.activate(withAudio)}finally{
  entry.hidden=true
  for(const n of all('header,#hall,#quick,.skip'))n.inert=false
  navigate(clean(),true,true)
 }
}
for(const n of all('header,#hall,#quick,.skip'))n.inert=true
$('#enterMusic').onclick=()=>enter(true)
$('#enterQuiet').onclick=()=>enter(false)
$('#enterMusic').focus({preventScroll:true})
entry.onkeydown=e=>{if(e.key==='Escape')enter(false)}


