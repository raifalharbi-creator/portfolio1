const fieldNotes=[
 ['How much of an object can I describe with the space between lines?', 'Follow one contour at high magnification, then zoom back out. Close hatching turns into a shadow before it reads as separate marks. These are visual studies, not clinical references.', 'Illustration · CSS magnification · Pointer events'],
 ['What does moving north do to a year of daylight?', 'I put both cities on the same time axis. Try March and June. Chicago’s seasonal swing is much easier to see once the daily strokes sit together.', 'JavaScript · Solar geometry · SVG'],
 ['Can a tiny rotation create the impression of a wave?', 'One set of marks stays put while the other rotates. Move slowly near zero. The large pattern appears in the gaps, even though neither layer contains it.', 'SVG · Polar coordinates'],
 ['Can a pointer feel like it has weight?', 'The particles keep a little of their previous velocity. Try a quick change of direction and look at how long the trail takes to catch up.', 'JavaScript · Velocity and damping'],
 ['When two scripts share the same page, what counts as aligned?', 'I move the words as whole shapes so the Arabic stays connected. Matching the numeric baseline still leaves a difference in visual weight.', 'CSS transforms · Arabic shaping'],
 ['Can you tell the form of an object from its reflections alone?', 'I draw a surface as a grid of points and shade it using the direction each face points. Hold the angle still and swap finishes. The silhouette stays put as the highlights move.', 'JavaScript · Software rendering · Surface normals']
]
function setupBench(){
 const notebook=document.querySelector('.fEnd')
 const modes=[
 ['Attention','Move over the page to reveal one patch of text at a time. A pointer gives a rough trace of movement. It cannot tell me where your eyes are looking.'],
 ['Gesture','Drag across the word to stretch it. Move vertically to change its slant. The whole word moves together so the Arabic connections survive.'],
 ['Reading','Switch languages and adjust the measure. Compare where your eye starts and how the same idea breaks into lines.'],
 ['Reach','Move the primary action between thumb zones. Try the same action with one hand, then change hands and try again.'],
 ['Sound','Choose a short local recording. Its amplitude controls the height of each line. The recording stays on this device and does not play.']
 ]
 notebook.insertAdjacentHTML('beforebegin',`<section class="bench"><h2>Small tests of attention</h2><div class="benchTabs">${modes.map(([n],i)=>'<button data-mode="'+i+'">'+n+'</button>').join('')}</div><div class="benchGrid"><div class="field" tabindex="0"></div><div><p id="explain"></p><label class="adjust"><span>Position</span><input type="range" min="0" max="100" value="50"></label><div class="extras"></div></div></div></section>`)
 const box=document.querySelector('.bench'),field=box.querySelector('.field'),slider=box.querySelector('input'),extras=box.querySelector('.extras')
 let mode=0,x=50,y=50,arabic=false,current=0,revision=0
 function render(){
  field.style.setProperty('--x',x+'%');field.style.setProperty('--y',y+'%')
  if(mode===1)field.firstChild.style.transform='skewX('+((y-50)/2)+'deg) scaleX('+(.5+x/100)+')'
  if(mode===2)field.firstChild.style.width=(45+x*.43)+'%'
  if(mode===3)field.firstChild.style.justifyContent=x>55?'end':x<45?'start':'center'
 }
 function show(n){
  revision++;mode=n;x=y=50;slider.value=x
  field.dataset.test=n
  box.querySelectorAll('[data-mode]').forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
  box.querySelector('#explain').textContent=modes[n][1]
  field.setAttribute('aria-label',modes[n][0]+' experiment')
  box.querySelector('.adjust').hidden=n===4
  box.querySelector('.adjust span').textContent=['Spotlight position','Width','Line length','Button position',''][n]
  extras.innerHTML=n===2?'<button>Switch language</button>':n===4?'<label>Audio file · up to 8 MB<input type="file" accept="audio/*"></label><output aria-live="polite"></output>':n===0||n===1?'<label>'+(n===0?'Height':'Slant')+'<input type="range" value="50"></label>':''
  field.innerHTML=['<p>The longer I look, the more I notice the spaces between the words. The letters are still here when I turn away. The spaces change shape.</p>', '<b lang="ar">الحركة</b>',arabic?'<p lang="ar" dir="rtl">في الصباح يتغير لون البحر قبل أن تستيقظ المدينة. أتمشّى على الشاطئ وأراقب انعكاس الضوء على الماء.</p>':'<p>In the morning the sea changes color before the city wakes. I walk along the shore and watch the light on the water.</p>','<div><button>Tap · '+current+'</button></div>','<canvas width="960" height="620" aria-label="Waveform preview"></canvas>'][n]
  if(n===2)extras.firstChild.onclick=()=>{arabic=!arabic;let val=x;show(2);slider.value=x=val;render()}
  if(n===3)field.querySelector('button').onclick=e=>e.target.textContent='Tap · '+(++current)
  if(n<2)extras.querySelector('input').oninput=e=>{y=+e.target.value;render()}
  if(n===4){
   const cv=field.firstChild,ctx=cv.getContext('2d'),output=extras.querySelector('output')
   function chart(values){
    ctx.clearRect(0,0,960,620);ctx.fillStyle='#f5d778'
    values.forEach((v,j)=>{const h=Math.max(4,Math.min(1,v)*510);ctx.fillRect(31+6*j,310-h/2,3,h)})
   }
   chart(Array.from({length:150},(_,i)=>Math.abs(.81*Math.sin(i*.11)*Math.cos(i*.04))))
   output.textContent='Sample wave'
   extras.querySelector('input').onchange=async e=>{
    const file=e.target.files[0],r=++revision
    if(!file)return
    if(file.size>8388608){output.textContent='Choose a smaller recording.';return}
    try{
     output.textContent='Reading waveform…'
     const ac=new OfflineAudioContext(1,1,22050)
     const sound=await ac.decodeAudioData(await file.arrayBuffer())
     if(r!==revision)return
     const data=sound.getChannelData(0),stride=Math.max(1,Math.floor(data.length/150))
     chart(Array.from({length:150},(_,j)=>{let peak=0;for(let i=j*stride;i<Math.min(data.length,(j+1)*stride);i++)peak=Math.max(peak,Math.abs(data[i]));return peak}))
     output.textContent=sound.duration.toFixed(1)+' seconds · peak amplitude'
    }catch{output.textContent='Try an MP3 or WAV file.'}
   }
  }
  render()
 }
 box.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>show(+b.dataset.mode))
 slider.oninput=()=>{x=+slider.value;render()}
 field.onpointerdown=e=>{if(mode<2){field.setPointerCapture(e.pointerId);field.onpointermove(e)}}
 field.onpointermove=e=>{
 if(mode>1||mode===1&&!e.buttons)return
 const b=field.getBoundingClientRect(),clamp=v=>Math.min(100,Math.max(0,v*100))
 slider.value=x=clamp((e.clientX-b.left)/b.width)
 extras.querySelector('input').value=y=clamp((e.clientY-b.top)/b.height)
 render()
 }
 show(0)
}
