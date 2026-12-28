// A small reproducible grain tile. Rasterized once, shared by all backgrounds.
;(()=>{
 const grain=document.createElement('canvas')
 grain.width=grain.height=128
 const ctx=grain.getContext('2d'),d=ctx.createImageData(128,128)
 let seed=4611
 for(let i=0;i<d.data.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  d.data[i]=d.data[i+1]=d.data[i+2]=52+(seed>>>25)
  d.data[i+3]=203
 }
 ctx.putImageData(d,0,0)
 document.documentElement.style.setProperty('--texture','url('+grain.toDataURL()+')')
})()

