'use strict'
// Full brand mark NWW-002-R01. The inline paths and even-odd holes retain the source coordinates.
function buildDoor(){
 const curves=paper(11,i=>'<path d="M-4 '+(210+i*15)+' C290 '+(258+i*10)+' 460 '+(686-i*6)+' 1001 '+(300+i*10)+'" opacity="'+(.35+.05*i)+'"/>')
 const leaf='<div class="face"><div class="inlay"></div><div class="ribbon band25"></div><div class="ribbon band16"></div><div class="ribbon band23"></div><svg class="groove" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none" stroke="#ffda94" stroke-width="1.1">'+curves+'<g transform="translate(0 1000)scale(1 -1)">'+curves+'</g><path d="M41 53H126L229 155H704L951 383V619L704 844H229L126 947H41"/><path d="M156 0V119L200 161H698L934 390V611L698 838H200L156 881V1000M-4 491H465Q695 491 800 396L1000 169M-4 509H465Q695 509 800 604L1000 831"/></svg></div>'
 all('.leaf').forEach(el=>el.innerHTML=leaf)
 $('.joint').insertAdjacentHTML('beforebegin','<div class="seam-glow"></div>')
 const dots=paper(4,i=>'<g transform="rotate('+i*90+')"><circle class="bead" cy="-267" r="6"/><path d="M-16 -267L0 -284L16 -267L0 -250Z" fill="none" stroke="#ffda94"/></g>')
 const holes=[[267,236],[365,236],[275,306],[357,306]]
 const rings=holes.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="19"/>').join('')
 $('.axis').innerHTML=`<div class="seal-back"></div><svg class="dial" viewBox="-300 -300 600 600">
 <circle r="215"/><circle r="232"/><circle r="246" stroke-dasharray="1.6 4.6" stroke-width="5"/><circle r="267" opacity=".6"/>
 ${paper(8,i=>'<g transform="rotate('+i*45+')"><path d="M-41 -287Q0 -272 41 -287 Q0 -292 -41 -287Z"/><path d="M0 -271v-23" stroke-width="2"/></g>')}
 </svg>
 <svg class="signature" viewBox="-42 -42 694 594">
<g fill-rule="evenodd" fill="#FFFFFF" id="artwork">
<g id="icon-base" transform="translate(-461 -42) scale(1.000000000)">
<g id="symbol">
<g id="double-horns">
<path id="left-horn-1" d="M659 42 C576 62 513 126 529 189 C557 194 597 173 617 147 C598 111 619 70 659 42Z"/>
<path id="left-horn-2" d="M532 198 C561 204 603 180 622 155 Q627 161 633 166 C615 195 573 220 542 219 Q536 209 532 198Z"/>
<path id="left-horn-3" d="M548 228 C577 228 621 203 640 171 Q646 175 652 178 C637 208 595 239 565 244 Q556 238 548 228Z"/>
<path id="right-horn-1" d="M896 50 C972 74 1026 130 1007 193 C974 197 941 173 928 152 C942 115 928 80 896 50Z"/>
<path id="right-horn-2" d="M1004 202 C971 206 936 181 923 160 Q919 166 913 171 C932 200 967 220 997 221 Q1001 212 1004 202Z"/>
<path id="right-horn-3" d="M991 230 C962 229 924 208 906 177 Q900 181 894 184 C908 213 945 237 976 244 Q985 237 991 230Z"/>
</g>
<path id="brow" d="M672 173 C739 126 812 118 872 182 C852 181 829 153 771 153 C721 153 693 177 672 173Z"/>
<path id="vessel" d="M576 251 C604 247 646 218 660 182 C703 201 718 169 774 169 C832 169 836 209 886 188 C901 224 937 246 966 251
 C934 277 904 263 883 317 C867 358 850 381 815 408 C786 430 768 428 739 409 C701 383 684 358 668 317 C648 264 619 277 576 251Z
 M777 262 C757 222 712 213 683 222 C708 203 748 207 772.5 240 L772.5 225 C762 210 748 198 729 195 C739 189 756 193 772.5 212 V186 C772.5 181 781.5 181 781.5 186 V212 C798 193 815 189 825 195 C806 198 792 210 781.5 225 V240 C806 207 846 203 871 222 C842 213 797 222 777 262ZM707 278 a21 21 0 1 0 42 0 a21 21 0 1 0 -42 0Z M805 278 a21 21 0 1 0 42 0 a21 21 0 1 0 -42 0Z M715 348 a21 21 0 1 0 42 0 a21 21 0 1 0 -42 0Z M797 348 a21 21 0 1 0 42 0 a21 21 0 1 0 -42 0Z"/>
<g id="landscape">
<path id="current-1" d="M461 397 C468 335 517 281 561 261 Q572 268 586 274 C536 286 480 340 461 397Z"/>
<path id="current-2" d="M640 294 C586 264 482 341 493 422 C505 520 688 585 841 533 C729 555 574 500 562 414 C554 360 594 311 640 294Z"/>
<path id="current-3" d="M579 376 C568 404 580 433 605 456 L627 439 Q581 420 579 376Z"/>
<path id="helan-1" d="M616 466 L688 406 Q695 399 702 406 L751 456 L772 441 Q778 436 785 441 C811 458 836 475 864 481 C757 503 721 446 696 439 Q690 437 683 441 L627 473Z"/>
<path id="helan-2" d="M641 482 L683 457 Q691 452 699 457 C739 481 775 531 966 469 C878 530 748 540 641 482Z"/>
</g>
<g id="three-waves-and-rim">
<path id="echo-1" d="M901 423 C923 404 928 373 902 356 C898 353 901 350 905 351 C945 355 949 411 901 423Z"/>
<path id="echo-2" d="M924 442 C961 411 967 361 924 334 C920 331 922 328 927 329 C989 336 994 421 924 442Z"/>
<path id="echo-3" d="M941 464 C1003 427 1019 346 943 307 C959 299 1021 326 1019 380 C1018 421 981 457 941 464Z"/>
<path id="echo-4" d="M953 277 C996 257 1081 308 1070 387 C1064 433 1026 475 980 491 C1076 417 1058 302 953 277Z"/>
</g>
</g>
</g>

</g>

 <g class="waves">${rings+rings}</g></svg><div class="ring"><svg viewBox="-300 -300 600 600" fill="none" stroke="#ffdc90">
 <circle r="267" stroke-dasharray="284 136" stroke-width="2.6"/>${dots}</svg></div>`
 const rng=seeded(1293)
 $('.grit').innerHTML=paper(34,i=>'<b style="left:50%;top:'+(7+rng()*89)+'%;height:'+(1+rng()*2.5)+'px;aspect-ratio:1" data-x="'+((i%2?1:-1)*(5+Math.round(rng()*57)))+'" data-y="'+(-8-Math.round(rng()*55))+'"></b>')
 for(const el of all('.groove path,.signature #artwork path'))el.setAttribute('pathLength','1')
}
buildDoor()
const leafs=all('.leaf'),gate=$('#gate'),skipGate=$('#skipGate')
let live=null
const resources={state:'pending',groups:Array(4).fill('pending'),failed:[]}
const critical=[['a/9.webp','a/8.webp','a/20.png'],['a/field.png','a/brand.svg'],['a/clay.webp','a/horn-mask.svg','a/hole-mask.svg','a/wave-mask.svg'],['a/tiny1.webp','a/brand.svg']]
Promise.all(critical.map(async(group,i)=>{
 const success=await Promise.all(group.map(async path=>{
  const im=new Image();im.src=path
  try{await im.decode();return true}catch{resources.failed.push(path);return false}
 }))
 const ok=success.every(Boolean)
 resources.groups[i]=ok?'ready':'fallback'
 all('.bead')[i].classList.toggle('arrived',ok)
 if(!ok)$('#problem').hidden=false
})).then(()=>{resources.state=resources.failed.length?'fallback':'ready'})
$('#problem button').onclick=()=>location.reload()
$('#problem button:last-child').onclick=()=>$('#problem').hidden=true

// Timeline is scrubbed with a monotonic clock, which also makes frame-accurate previews possible.
function fiveSeconds(swap,show){
 const t=gsap.timeline({paused:true})
 const sides=i=>i?102:-102
 gsap.set(leafs,{x:0,xPercent:sides,force3D:true})
 gsap.set('.axis',{autoAlpha:1,scale:1})
 gsap.set('.joint,.seam-glow,.grit b,.ring,.ribbon,.waves circle',{opacity:0})
 gsap.set('.joint',{scaleX:1})
 gsap.set('.groove path,.signature #artwork path',{strokeDasharray:'1 1',strokeDashoffset:1})
 gsap.set('.seal-back,.dial',{opacity:0,scale:.75,transformOrigin:'50% 50%'})
 gsap.set('.signature #artwork',{fillOpacity:0,strokeOpacity:1})
 gsap.set('.signature',{filter:'drop-shadow(0px 0px 0px #ffe2a400)'})
 // 0.00 – 0.80 · the weight of the two leaves
 t.to(leafs,{xPercent:0,duration:.8,ease:'power2.inOut'},0)
 // 0.80 – 1.50 · actual source masks and fine lines converge
 t.call(swap,null,.817)
 for(const [i,name] of ['.band25','.band16','.band23'].entries()){
 t.fromTo(name,{clipPath:'inset(0 100% 0 0)',opacity:0},{clipPath:'inset(0 0% 0 0)',opacity:i===1?.245:.275,duration:.51,ease:'sine.inOut'},.8+i*.09)}
 t.to('.groove path',{strokeDashoffset:0,duration:.58,ease:'power1.inOut',stagger:{amount:.14}},.8)
 t.to('.seal-back',{scale:1,opacity:1,duration:.59,ease:'power3.out'},1.12)
 t.to('.dial',{scale:1,rotation:0,startAt:{rotation:-18},opacity:1,duration:.64,ease:'power2.out'},1.23)
 // 1.50 – 2.50 · stroke then fill on the unchanged artwork
 t.to('.signature #artwork path',{strokeDashoffset:0,duration:.55,stagger:{amount:.16},ease:'power1.inOut'},1.5)
 t.to('.signature #artwork',{fillOpacity:1,strokeOpacity:0,duration:.42,ease:'sine.inOut'},1.97)
 t.to('.signature',{filter:'drop-shadow(0px 0px 9px #ffb25caa)',duration:.39},2.04)
 t.fromTo('.waves circle',{attr:{r:19},opacity:.92},{attr:{r:297},duration:.88,opacity:0,ease:'power2.out',stagger:.093,immediateRender:false},2.2)
 // 2.50 – 3.80 · each light reflects one decoded group. Rotation expresses time, never percentage.
 t.fromTo('.ring',{rotation:-74},{opacity:1,duration:.24,rotation:-42,ease:'sine.in'},2.5)
 t.to('.ring',{rotation:164,duration:1.06,ease:'power1.out'},2.74)
 t.call(()=>{gate.dataset.assets=resources.state},null,2.5)
 t.to('.bead',{attr:{r:10},repeat:1,yoyo:true,duration:.26,stagger:.17},2.64)
 // 3.80 – 4.30 · the seam catches light
 t.to('.joint',{opacity:1,scaleX:2.2,duration:.46,ease:'power2.inOut'},3.8)
 t.to('.seam-glow',{opacity:.78,duration:.4},3.9)
 t.to('.signature',{filter:'drop-shadow(0px 0px 1px #ffb25c00)',duration:.34},3.8)
 t.to('.axis',{scale:.87,autoAlpha:0,duration:.38,ease:'power2.in'},3.92)
 t.fromTo('.grit b',{x:0,y:0,opacity:0},{x:(_,e)=>Number(e.dataset.x),y:(_,e)=>Number(e.dataset.y),opacity:1,duration:.38,stagger:.004,immediateRender:false},3.91)
 t.to('.grit b',{opacity:0,duration:.38},4.43)
 // 4.30 – 5.00 · release into the selected view
 t.to('.joint,.seam-glow',{opacity:0,duration:.22},4.3)
 t.to(leafs,{xPercent:sides,duration:.7,ease:'power3.inOut'},4.3)
 t.fromTo(show,{scale:.958},{scale:1,duration:.7,ease:'power2.out',clearProps:'transform',immediateRender:false},4.3)
 if(show.id==='home'){
 for(let i=0;i<3;i++){
 // The positioning parents own the independent CSS translate. Animate their children.
 const reveal=['.heading h1,.heading p,.heading .stamp','.vessels .swiper-slide','header'][i]
 t.fromTo(reveal,{opacity:0,y:i===2?-9:18},{opacity:1,y:0,duration:.35,clearProps:'opacity,transform',ease:'power2.out',immediateRender:false},4.40+i*.11)}
 }
 return t
}
for(const el of all('img,.pot image'))el.addEventListener('error',()=>$('#problem').hidden=false)
const inertNodes=all('header,#hall,#quick,.skip,#problem')
gate.addEventListener('wheel',e=>{if(live)e.preventDefault()},{passive:false})
function openGate(dest,move,intro=false){
 if(live){live.pending={dest,move};return}
 const el=$('#'+dest),simple=matchMedia('(prefers-reduced-motion:reduce)').matches
 if(simple||!window.gsap){window.NWaudio?.gate();move();if(!intro)el.focus({preventScroll:true});return}
 let raf,deadline,started=performance.now(),done=false,swapped=false,tl,finalEl=el
 function once(){
  if(swapped)return
  swapped=true
  move()
 }
 function finish(cancel=false){
  if(done)return
  done=true;clearTimeout(deadline);cancelAnimationFrame(raf)
  try{
   once()
   if(tl){tl.time(5,true);tl.kill()}
   if(live.pending){live.pending.move();finalEl=$('#'+live.pending.dest)}
  }finally{
   document.body.classList.remove('shut');gate.hidden=true;live=null
   for(const n of inertNodes)n.inert=false
   if(cancel)window.NWaudio?.stopGate()
   if(!intro||cancel||document.activeElement===skipGate)finalEl.focus({preventScroll:true})
   gate.dataset.finish=cancel?'skip':'end'
   gate.dataset.elapsed=Math.round(performance.now()-started)
  }
 }
 live={finish,dest,get clock(){return tl},get swapped(){return swapped}}
 gate.hidden=false;document.body.classList.add('shut');gate.dataset.finish='running'
 for(const n of inertNodes)n.inert=true
 if(!intro)skipGate.focus({preventScroll:true})
 deadline=setTimeout(()=>finish(true),6400)
 try{
  tl=fiveSeconds(once,el)
  started=performance.now()
  window.NWaudio?.gate()
  function frame(){
   if(done)return
   const now=(performance.now()-started)/1000
   tl.time(Math.min(5,now),false)
   if(now>=5)finish(false);else raf=requestAnimationFrame(frame)
  }
  frame()
 }catch(e){finish(true);console.warn(e.message)}
}
window.nwwDoor={cancel:()=>live?.finish(true),get time(){return live?.clock?.time()??0},get state(){return resources}}
skipGate.onclick=()=>live?.finish(true)
addEventListener('keydown',e=>{if(live&&e.key==='Escape'){e.preventDefault();live.finish(true)}
 if(live&&(['ArrowUp','ArrowDown','PageDown','PageUp','End','Home'].includes(e.key)||(e.key===' '&&e.target!==skipGate)))e.preventDefault()
 if(live&&e.key==='Tab'){e.preventDefault();skipGate.focus({preventScroll:true})}})
document.addEventListener('visibilitychange',()=>{if(document.hidden)live?.finish(true)})

