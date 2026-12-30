function animateBrand(){
 const icon=document.querySelector('.mast .sun')
 if(!icon)return
 const face=icon.querySelector('path:last-child')
 face.setAttribute('d','M15 23q5 6 10 0')
 face.insertAdjacentHTML('afterend','<g class="glance"><path d="M16 15v4m8-4v4" stroke="#302512" stroke-width="2.1" stroke-linecap="round"/></g>')
 const mark=document.querySelector('.mark')
 if(mark){
   mark.insertAdjacentHTML('beforeend','<svg class="waterMap" aria-hidden="true" width="0" height="0"><filter id="goldWave" x="-8%" y="-10%" width="116%" height="120%"><feTurbulence baseFrequency=".004 .009" numOctaves="1" seed="5" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="17" xChannelSelector="R" yChannelSelector="G"/></filter></svg>')
   const noise=mark.querySelector('feTurbulence'),wave=mark.querySelector('feDisplacementMap')
   let raf,visible=false,last=0,phase=0,strength=0,target=0
   function tick(now){
    if(now-last>55){
     phase+=Math.min(100,now-last)*.00055;last=now
     strength+=(target-strength)*.12
     noise.setAttribute('baseFrequency',(.004+.00065*Math.sin(phase))+' '+(.009+.0012*Math.cos(phase)))
     wave.setAttribute('scale',16+strength+4*Math.sin(phase*2))
    }
    if(target||strength>.2)raf=requestAnimationFrame(tick)
   }
   function update(){
    cancelAnimationFrame(raf)
    if(visible&&(target||strength>.2)&&!document.hidden&&!document.body.classList.contains('quiet'))if(target||strength>.2)raf=requestAnimationFrame(tick)
   }
   mark.addEventListener('pointermove',e=>{const start=!target;target=12+10*Math.abs(e.clientX/innerWidth-.5);if(start)update()})
   mark.onpointerleave=()=>target=0
   const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
   io.observe(mark)
   document.addEventListener('visibilitychange',update)
   document.addEventListener('motionchange',update)
   window.clearMark=()=>{io.disconnect();cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',update);document.removeEventListener('motionchange',update)}
 }
}
document.addEventListener('DOMContentLoaded',()=>{
 const button=document.createElement('button')
 button.className='motionSwitch'
 document.body.append(button)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 function apply(quiet){
   document.body.classList.toggle('quiet',quiet)
   if(quiet)document.documentElement.classList.remove('hasHoney')
   button.innerHTML=quiet?'▷':'Ⅱ'
   button.title=quiet?'Enable motion':'Pause motion'
   button.setAttribute('aria-label',button.title)
   document.dispatchEvent(new Event('motionchange'))
 }
 button.onclick=()=>{
  const quiet=!document.body.classList.contains('quiet')
  try{sessionStorage.setItem('quiet',String(quiet))}catch{}
  apply(quiet)
 }
 let quiet=reduced.matches
 try{quiet=quiet||sessionStorage.getItem('quiet')==='true'}catch{}
 apply(quiet)
 reduced.onchange=()=>apply(reduced.matches)
 document.addEventListener('pointermove',e=>{
   if(document.body.classList.contains('quiet'))return
   const eyes=document.querySelector('.glance')
   if(!eyes)return
   const b=eyes.closest('svg').getBoundingClientRect()
   const dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,L=Math.max(80,Math.hypot(dx,dy))
   eyes.setAttribute('transform','translate('+(2.2*dx/L)+' '+(1.7*dy/L)+')')
 })
})

// Animate a viewport snapshot so fixed controls stay anchored after navigation.
let curtain
function revealPage(){
 curtain?.remove()
 if(document.body.classList.contains('quiet')||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const layer=curtain=document.createElement('canvas')
 layer.setAttribute('aria-hidden','true')
 layer.style.cssText='pointer-events:none;position:fixed;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:2147483646'
 const rows=layer.height=33, cols=layer.width=Math.ceil(innerWidth*rows/innerHeight)
 const ctx=layer.getContext('2d')
 ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--yellow').trim()||'#ffcd29'
 ctx.fillRect(0,0,cols,rows)
 document.body.append(layer)
 const delays=Array.from({length:cols*rows},(_,i)=>Math.floor(i/cols)/rows*.47+Math.random()*.53)
 const start=performance.now()
 function frame(time){
   const t=(time-start)/440
   if(t>=1||layer!==curtain||document.body.classList.contains('quiet')){layer.remove();return}
   delays.forEach((delay,i)=>{if(t>=delay)ctx.clearRect(i%cols,Math.floor(i/cols),1,1)})
   requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
addEventListener('pageshow',event=>{
 // Keep the first visit to Home clear for the handwriting entrance.
 const nav=performance.getEntriesByType('navigation')[0]
 if(document.querySelector('.hero .intro')&&!event.persisted&&nav?.type!=='back_forward'&&!document.referrer.startsWith(location.origin+'/'))return
 revealPage()
})
