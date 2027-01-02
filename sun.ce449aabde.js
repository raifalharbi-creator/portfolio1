// A small pen alphabet for the five signatures. Each stroke follows a separate pen movement.
const pen={
 k:[38,"M19 -40L1 39M34 2L11 22Q26 47 45 28"],
 a:[41,'M32 11C26 -2 6 17 3 33S23 24 34 6Q24 50 46 29'],
 b:[38,'M1 39Q15 -12 21 -45Q11 -16 6 28C33 -10 49 17 21 34Q6 44 5 35'],
 c:[34,'M26 13C34 -7 5 9 3 30S24 36 41 22'],
 d:[42,'M30 9C22 -1 2 18 2 35S31 14 39 -10L49 -45Q21 55 49 29'],
 e:[35,'M-2 28C25 19 34 -3 16 6S-2 49 22 36L43 21'],
 g:[39,'M32 10C19 -5 -10 47 9 39Q22 33 34 6C32 22 22 84 1 80C-14 75 8 51 48 24'],
 h:[40,'M22 -44Q7 -5 2 40Q38 -16 31 19T46 28'],
 i:[18,'M9 6Q-6 55 23 26M14 -17L16 -22'],
 l:[19,'M-4 25C20 -6 30 -50 19 -41C9 -36 -11 69 27 28'],
 m:[61,'M10 6L0 39Q38 -27 24 36C36 16 55 -12 51 16S54 43 69 24'],
 n:[40,'M9 4L1 40Q38 -18 31 17T47 26'],
 o:[35,'M22 6C13 -2 -8 42 9 40S40 6 21 6Q20 20 42 13'],
 p:[39,'M13 4L-5 74M6 31C24 -5 44 0 32 23Q20 42 10 36'],
 r:[33,'M10 5L1 38Q17 0 36 7'],
 s:[33,'M27 9Q28 -1 10 9C-8 23 42 24 18 39Q5 44 0 37Q22 38 39 25'],
 t:[26,'M24 -32Q-13 69 32 25M-11 1Q11 -3 44 -6'],
 u:[40,'M9 4C-12 61 16 38 34 6Q21 55 47 25'],
 w:[57,'M12 4Q-8 75 29 10C17 59 49 39 52 3Q53 13 66 8'],
 y:[39,'M9 5Q-9 68 33 5C29 26 20 81 -3 78Q-21 70 48 28'],
 "'":[13,'M12 -24L9 -10'],',':[13,'M5 36L0 50']
}
function handwriting(phrase){
 let x=0,seq=0,strokes=''
 for(const ch of phrase){
  if(ch===' '){x+=31;continue}
  const [advance,d]=pen[ch],tilt=3*Math.sin(seq*4),jitter=3*Math.sin(seq*9.8)
  strokes+='<path pathLength="1" style="--n:'+seq+'" transform="translate('+x+' '+jitter+') rotate('+tilt+')" d="'+d+'"/>'
  x+=advance;seq++
 }
 return `<div class="scriptLine" aria-hidden="true"><svg viewBox="-35 -58 ${x+85} 151" style="--count:${seq}" fill="none" stroke="currentColor" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"><g transform="skewX(-13)">${strokes}</g></svg></div>`
}
const navArt=[
'M3 8.5Q3 6 5 6H10L12 8H20Q22 8 21 11L19 19Q19 20 17 20H5Q3 20 3 18ZM4 11H20',
'M9 3H15M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M7 15Q10 13 12 15T17 15M12 18h.1',
'M6 3H15L20 8V21H5V3ZM15 3V8H20M9 12H16M9 16H14',
'M3 5Q9 3 12 7Q15 3 21 5V19Q15 17 12 21Q9 17 3 19ZM12 7V21'
]
function sunshine(){
 const head=document.querySelector('header')
 if(!head)return
 head.classList.add('mast')
 head.firstElementChild.innerHTML='<svg class="sun" viewBox="0 0 40 40" aria-hidden="true"><path fill="#ffca25" d="'+Array.from({length:28},(_,j)=>{const a=j*Math.PI/14,r=j%2?14:20;return(j?'L':'M')+(20+r*Math.sin(a))+' '+(20+r*Math.cos(a))}).join('')+'Z"/><path d="M16 15v4m8-4v4m-9 4q5 6 10 0" fill="none" stroke="#302512" stroke-width="2" stroke-linecap="round"/></svg>raif'
 head.querySelectorAll('nav a,nav button').forEach((el,i)=>{
 el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+navArt[[0,1,3,2][i]]+'"/></svg>'+el.textContent
 })
}
document.addEventListener('DOMContentLoaded',()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const mouse=matchMedia('(hover:hover) and (pointer:fine)')
 // Native cursor images stay aligned even while the main thread is busy.
 const artwork='<path d="M3 2C3 2 1 22 8 29C19 41 38 27 27 14Q20 7 3 2Z" fill="#ffce26" stroke="#33240c" stroke-width="1.7"/><path d="M12 16v3m8-4v3m-7 5q4 4 8-1" fill="none" stroke="#33240c" stroke-width="2" stroke-linecap="round"/><path d="M7 8l4 2" stroke="white" stroke-width="3" stroke-linecap="round"/>'
 function cursorImage(transform){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><g transform="'+transform+'">'+artwork+'</g></svg>'
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'") 3 2'
 }
 const style=document.createElement('style')
 style.textContent=`@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
   body:not(.quiet){cursor:${cursorImage('translate(1 .5) scale(.76)')},auto}
   body:not(.quiet) :is(a,button:enabled,summary,[role=button],.stage):not(dialog *){
     cursor:${cursorImage('translate(3 2) rotate(-14) scale(.88) translate(-3 -2)')},pointer
   }
   body:not(.quiet) :is(input,textarea,[contenteditable],dialog){cursor:auto}
 }`
 document.head.append(style)
 document.addEventListener('pointerdown',e=>{
  if(!mouse.matches||reduced.matches||e.pointerType!=='mouse'||document.body.classList.contains('quiet')||e.target.closest('input,textarea,dialog,[contenteditable]'))return
  const ring=document.createElement('b');ring.className='ripple';ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px'
  document.body.append(ring);setTimeout(()=>ring.remove(),660)
 })
 // Native scroll stays in control. The artwork trails the page briefly like a wake.
 let last=scrollY,wake=0,frame=0
 function float(){
  wake*=.88
  if(Math.abs(wake)<.08)wake=0
  document.documentElement.style.setProperty('--wake',wake+'px')
  document.documentElement.style.setProperty('--stretch',String(Math.abs(wake)*.0012))
  frame=wake?requestAnimationFrame(float):0
 }
 addEventListener('scroll',()=>{
  const delta=scrollY-last;last=scrollY
  if(reduced.matches||document.body.classList.contains("quiet"))return
  wake=Math.max(-32,Math.min(32,wake+delta*.21))
  if(!frame)frame=requestAnimationFrame(float)
 },{passive:true})
 // Ease individual mouse-wheel notches. Trackpads and touch keep OS momentum.
 let destination=0,glide=0
 const stop=()=>{cancelAnimationFrame(glide);glide=0}
 for(const event of ['pointerdown','keydown','touchstart','hashchange'])addEventListener(event,stop,{passive:true})
 addEventListener('wheel',e=>{
   if(!mouse.matches||document.body.classList.contains("quiet")||reduced.matches||e.ctrlKey||e.shiftKey||e.deltaX||!e.cancelable||e.target.closest('dialog,input,textarea,.deviceScroll,.rail,.triptych')||(!e.deltaMode&&Math.abs(e.deltaY)<80)){stop();return}
   const move=e.deltaY*(e.deltaMode===1?24:e.deltaMode===2?innerHeight:1)
   if(!glide||Math.sign(destination-scrollY)!==Math.sign(move))destination=scrollY
   destination=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,destination+move))
   e.preventDefault()
   if(glide)return
   function flow(){
    const gap=destination-scrollY
    window.scrollTo({top:Math.abs(gap)<3?destination:scrollY+.19*gap,behavior:'instant'})
    glide=Math.abs(gap)<3?0:requestAnimationFrame(flow)
   }
   flow()
 },{passive:false})
})
