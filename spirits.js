/* Original four landscape motifs. The model canvas and the printed character art stay separate. */
;(()=>{
 'use strict'
 const figures=[
  ['泥土','EARTH','红巾拢住陶土，腹前漾起两道弧纹。','红围巾、双角、圆形挂扣与四点腹纹'],
  ['山野','NATURE','贺兰山织入青巾，腰间垂着小陶罐。','青绿色山纹围巾、叶果头饰与小陶罐'],
  ['暖阳','SUNSHINE','一朵向阳花，照亮日轮与云纹。','金色日轮围巾、花朵头饰与穗子'],
  ['音律','MELODY','金色音柱随围巾起伏，谱号垂在身旁。','棕红围巾、金色音柱与高音谱号']
 ]
 function repeat(count,unit){return Array.from({length:count},(_,i)=>unit(i)).join('')}
 function disk(cls,shapes){
  return '<svg class="wa-circle '+cls+'" viewBox="-200 -200 400 400" fill="none" stroke="currentColor">'+shapes+'</svg>'
 }
 function horizon(cls,shapes){
  return '<svg class="wa-land '+cls+'" viewBox="0 0 1250 400" preserveAspectRatio="none" fill="none" stroke="currentColor">'+shapes+'</svg>'
 }
 function diamond(x,y,r){
  return '<path fill="currentColor" stroke="none" d="M'+x+' '+(y-r)+'l'+r+' '+r+' -'+r+' '+r+' -'+r+' -'+r+'z"/>'
 }
 const linework=(n,f)=>'<path d="'+repeat(n,f)+'" stroke-width=".8" opacity=".7"/>'
 function earth(){
  // Group the grains into two sheets. A fixed sequence keeps the clay wash reproducible.
  let seed=41231
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const dust=repeat(2,j=>disk('wa-grains g'+j, '<g fill="currentColor" stroke="none">'+repeat(33,()=>{
   const t=rnd()*Math.PI*2,r=167+rnd()*(42+64*Math.abs(Math.cos(t)))
   return '<circle cx="'+(r*Math.cos(t)).toFixed(1)+'" cy="'+(r*Math.sin(t)).toFixed(1)+'" r="'+(.65+rnd()*1.9).toFixed(1)+'" opacity="'+(.25+rnd()*.67).toFixed(2)+'"/>'
  })+'</g>'))
  return '<span class="wa-crest"></span>'+disk('wa-clay',
    '<circle r="179" stroke-dasharray="1 7" stroke-width="2.7"/><path d="M-187 0a187 187 0 0 1 374 0" stroke-width=".9"/>'+diamond(-187,0,5)+diamond(187,0,5))+
    horizon('wa-earth-lines',linework(13,i=>'M0 '+(206+8*i)+' C168 '+(142+i*8)+' 309 '+(258+4*i)+' 447 '+(279+2*i)+' S775 '+(316+1.5*i)+' 883 '+(247+i*5)+' S1140 '+(168+i*6)+' 1250 '+(199+6*i)))+dust
 }
 function nature(){
  function ridge(y,seeds){
   const pts=[]
   let s=seeds
   for(let x=0;x<=1250;x+=5){
    s=Math.imul(1664525,s)+1013904223>>>0
    const z=(s>>>16)/65536-.5
    const v=y+62*Math.cos((x-612)/180)+19*Math.sin(x/39+seeds)+7*Math.sin(x/19)+4*Math.sin(x/10+seeds)+z*8
    pts.push(x+' '+v.toFixed(1))
   }
   return 'M'+pts.join('L')
  }
  const hill1=ridge(184,2),hill2=ridge(225,6),hill3=ridge(285,3)
  return '<span class="wa-mist"></span><span class="wa-crest"></span>'+
    disk('wa-moon','<path d="M-191 -27A193 193 0 0 1 191 -27"/><circle r="182" stroke-dasharray="85 8 3 8 30 462 76 8 3 8 30 500"/>')+
    horizon('wa-hills','<path fill="#738D74" fill-opacity=".42" stroke="none" d="'+hill1+'V400H0Z"/>'+
      '<path fill="#31554c" fill-opacity=".8" stroke="none" d="'+hill2+'V400H0Z"/>'+
      '<path fill="#092d27" fill-opacity=".76" stroke="none" d="'+hill3+'V400H0Z"/>'+
      '<path d="'+hill1+'" stroke-opacity=".55" stroke-width="1.1"/>')+
    horizon('wa-vapour',linework(5,i=>'M0 '+(179+i*14)+' Q195 '+(142+8*i)+' 370 '+(220+i*4)+' T760 '+(263+i*3)+' T1250 '+(205+4*i)))
 }
 function sun(){
  const spokes=repeat(112,i=>{
    const l=Math.min(i%14===0?258:i%2===0?225:194,212/Math.max(.01,Math.abs(Math.cos(i*Math.PI/56)))).toFixed(1)
    return '<path transform="rotate('+(360*i/112).toFixed(2)+')" d="M0 -170 V-'+l+'" stroke-width="'+(i%14===0?2:.85)+'"/>'
  })
  return '<span class="wa-crest"></span><span class="wa-light"></span>'+
    disk('wa-rays',spokes+'<circle r="163" stroke-width="2"/><circle r="197" opacity=".53"/>')+
    horizon('wa-clouds',`
     <path d="M0 242H287C341 242 327 184 376 184a23 23 0 1 1-16 40a12 12 0 1 1 15-18M246 269h121c85 0 111-58 169-58M725 190h121c45 0 27-69 84-69a30 30 0 1 1-24 49a15 15 0 1 1 25-13M766 206h207c51 0 37-40 92-40H1250"/>
     <path d="M0 251h283c66 0 41-47 80-60M738 216h228c66 0 43-38 94-38H1250" stroke-width="3" opacity=".48"/>
    `)
 }
 function melody(){
  const cords=repeat(12,i=>'M0 '+(203+6*i)+' C117 '+(99+i*7)+' 236 '+(106+i*16)+' 380 '+(180+i*8)+' S559 '+(273-i*5)+' 711 '+(199-i*4)+' S1001 '+(98+i*12)+' 1250 '+(212+5*i))
  return '<span class="wa-crest"></span>'+
   disk('wa-rhythm','<circle r="193" stroke-width="2" stroke-dasharray=".8 3.6 7 3.6"/><circle r="176" stroke-width="1"/>'+repeat(4,i=>'<circle fill="currentColor" r="4.5" cx="'+(i%2===0?-180:180)+'" cy="'+(i<2?70:-70)+'"/>'))+
   '<span class="wa-resonance"></span><span class="wa-resonance wa-late"></span>'+
   horizon('wa-score','<path d="'+cords+'" stroke-width=".95"/><path d="M0 199Q189 318 358 202T750 199T1250 180" stroke-width="2"/>')
 }
 let block,plate,observed
 function mount(){
  block=document.getElementById('spirit')
  if(!block)return false
  plate=document.createElement('div')
  plate.className='wa-stage'
  plate.setAttribute('aria-hidden','true')
  plate.innerHTML=[earth(),nature(),sun(),melody()].map((scene,i)=>'<div class="wa-scene wa-s'+i+'">'+scene+'</div>').join('')+'<div class="wa-ground"></div>'
  block.querySelector('.costumes').prepend(plate)
  // Keep the character's two-character name and the key motifs intact across line breaks.
  const copy=block.querySelector('.chapter p')
  if(copy&&copy.childElementCount===0){
   const parts=copy.textContent.split(/(双角器形|哇宝|一条围巾|四个圆点)/)
   copy.replaceChildren(...parts.map((word,i)=>{
    if(i%2===0)return word
    const span=document.createElement('span')
    span.className='wa-pair';span.textContent=word
    return span
   }))
  }
  const bar=block.querySelector('.ipbar [role="status"]')
  if(bar)bar.setAttribute('aria-atomic','true')
  if('IntersectionObserver' in window){
   observed=new IntersectionObserver(changes=>{
    const inView=changes[changes.length-1].isIntersecting
    block.classList.toggle('wa-awake',inView)
   },{rootMargin:'8px'})
   observed.observe(block)
  }else block.classList.add('wa-awake')
  return true
 }
 window.setSpirit=(n=0)=>{
  if(!block&&!mount())return
  n=Number.isInteger(n)&&n>=0&&n<4?n:0
  const [name,en,desc]=figures[n]
  block.dataset.spirit=String(n)
  const h=block.querySelector('.ipbar h3')
  h.innerHTML='<span class="wa-code">0'+(n+1)+'</span><span class="wa-cn">'+name+'</span><span class="wa-en" lang="en">'+en+'</span>'
  block.querySelector('.ipbar p').textContent=desc
  
 }
})()

