const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const variant=document.documentElement.dataset.plan
const plates=[
 ['双角尖底','A09','正面两对大圆孔分列在刻纹两边。再往外看，角下还有更小的孔口。',9,'1199 1312','M60 334 Q60 285 86 236 Q110 182 149 239 C178 290 156 347 365 326 L383 328 Q397 317 420 310 C503 273 508 182 546 149 Q562 133 599 134 Q650 135 665 157 C688 193 710 277 789 309 L815 322 Q827 335 844 331 C1066 362 1009 262 1066 226 C1102 205 1143 254 1142 343 Q1144 421 1050 488 C974 541 948 564 929 615 C877 728 826 891 747 1006 Q664 1145 629 1143 Q560 1162 518 1134 Q493 1112 419 984 C346 834 337 770 300 703 Q281 664 262 592 Q248 555 218 540 C154 487 61 454 60 334Z'],
 ['鱼形侧影','A08','鱼鳞之间散布着圆孔，靠近尾鳍又变成长长的刻线。另一侧的结构还没有影像依据。',8,'1536 1024','M125 540 Q130 455 158 445 Q168 436 212 423 C365 304 480 292 551 262 C608 214 631 136 733 129 Q790 125 827 180 L924 238 Q971 266 1006 279 C1057 311 942 334 1068 399 Q1147 435 1216 365 Q1351 237 1395 250 C1461 265 1402 397 1372 484 Q1336 547 1383 638 C1463 810 1382 882 1275 799 C1202 736 1154 659 1032 716 C927 776 816 858 628 846 Q614 877 572 869 Q530 859 492 829 C359 786 262 702 180 628 Q118 594 125 540Z'],
 ['六圈粗陶','A20','六处凸圈成对排列。光从圈沿走到凹处，粗糙的陶面与圆孔之间出现一圈阴影。',20,'1024 1536','M54 555 Q58 485 131 475 C200 464 270 461 304 412 C356 343 386 260 414 215 Q440 174 512 175 Q585 175 601 207 C638 271 655 315 706 398 C751 458 805 457 887 470 Q964 481 969 550 Q970 604 912 641 C860 677 862 714 852 826 C850 996 802 1144 701 1231 Q625 1304 510 1302 Q361 1298 260 1157 C162 1017 169 893 163 729 Q161 684 100 636 Q56 602 54 555Z']
]
function vessel(i,key){
 const [name,num,info,file,size,path]=plates[i]
 const uid='cut'+key+i
 return `<svg class="pot p${i}" role="img" aria-label="${name}形态参考" viewBox="0 0 ${size}"><defs>
 <clipPath id="${uid}"><path d="${path}"/></clipPath>
 <linearGradient id="shade${uid}" x1="5%" x2="88%" y1="95%" y2="12%"><stop stop-color="#110c09" stop-opacity=".84"/><stop offset=".56" stop-color="#321708" stop-opacity=".07"/><stop offset="1" stop-color="#ffcb8c" stop-opacity=".18"/></linearGradient></defs>
 <g clip-path="url(#${uid})"><image href="a/${file}.${file===20?'png':'webp'}" width="100%" height="100%"/><path d="${path}" fill="url(#shade${uid})" stroke="#f7c78a" stroke-width="2" stroke-opacity=".5"/></g></svg>`
}
const paper=(n,curve)=>Array.from({length:n},(_,i)=>curve(i)).join('')
const arrow='<svg viewBox="0 0 32 20" width="29" height="19" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true"><path d="M1 10H30M21 2Q23 8 30 10Q23 12 21 18"/></svg>'
all('.arrows button,.ipbar button').forEach(el=>el.innerHTML=arrow)
$('.vessels .swiper-wrapper').innerHTML=paper(3,i=>'<div class="swiper-slide">'+vessel(i,'hero')+'</div>')
function radials(n){
 return paper(n,i=>'<path transform="rotate('+(360*i/n)+')" d="M0 -290v'+(i%9===0?16:i%3===0?8:3)+'"/>')
}
$('#sky').insertAdjacentHTML('beforeend',`<svg viewBox="-340 -340 680 680" class="orbit" fill="none" stroke="currentColor">
 <circle r="276" stroke-opacity=".62"/><circle r="298" stroke-width="1.2" stroke-dasharray="195 21 246 9"/><g>${radials(96)}</g>
 ${paper(4,i=>'<g transform="rotate('+90*i+')"><path d="M-6 -298L0 -308L6 -298L0 -288Z" fill="currentColor"/><path d="M0 -310V-332"/></g>')}
 </svg>`)
$('.echo').innerHTML=`<svg viewBox="0 0 1440 290" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">${paper(23,i=>'<path stroke-width="'+(i%7===0?1.4:.66)+'" opacity="'+(.18+i*.013)+'" d="M-5 '+(112+i*4)+'C219 '+(-72+i*15)+' 309 '+(302-i*5)+' 570 '+(192-3*i)+' S993 '+(65+i*8)+' 1114 '+(103+i*2)+' S1370 '+(280-i*10)+' 1450 '+(88+i*2)+'"/>')}</svg>`
$('.lake').innerHTML=`<svg viewBox="-250 -40 500 80" fill="none" stroke="currentColor">${paper(9,i=>'<ellipse rx="'+(46+i*i*3)+'" ry="'+(3+i*i*.44)+'" stroke-dasharray="'+(32+i*11)+' 7 20 2" stroke-width="'+(1-i*.065)+'" opacity="'+(1-i*.09)+'"/>')}</svg>`



function seeded(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
// Dark foreground follows the waterline. Gradual alpha keeps the ridge distinct from the landscape plate.
function ridge(seed,y,depth,ink){
 const next=seeded(seed)
 const points=Array.from({length:361},(_,i)=>{
  const x=i/360,u=Math.abs(2*x-1),high=depth*Math.pow(u,1.7)
  return (i*4)+','+(y-high+high*.11*Math.sin(x*32+seed)+u*9*Math.sin(x*45+seed)+u*5*Math.sin(x*113)+u*8*next()).toFixed(1)
 })
 return '<svg viewBox="0 0 1440 480" preserveAspectRatio="none"><defs><linearGradient id="mount'+seed+'" x2="0" y2="1"><stop stop-color="'+ink+'"/><stop offset=".7" stop-color="'+ink+'" stop-opacity=".35"/><stop offset="1" stop-color="'+ink+'" stop-opacity="0"/></linearGradient></defs><path fill="url(#mount'+seed+')" d="M0 480L'+points.join(' ')+' L1440 480Z"/></svg>'
}
$('.range').innerHTML=ridge(14,365,175,'#5d6855')
$('.near').innerHTML=ridge(17,406,143,'#051e1b')+ridge(27,431,111,'#061c19')
const sample=seeded(2041)
$('.silt').innerHTML=paper(21,()=>'<i style="left:'+(23+sample()*70)+'%;top:'+(18+sample()*54)+'%;animation-delay:-'+(sample()*11).toFixed(2)+'s;animation-duration:'+(6+sample()*9).toFixed(2)+'s"></i>')

