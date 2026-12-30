// Parametric line studies. Coordinates use a 400-unit square.
function specimen(type,amount=60){
  const u=amount/100, tau=Math.PI*2, P=(radius,a)=>[radius*Math.cos(a),radius*Math.sin(a)].map(q=>q.toFixed(2)).join(' ')
  let d=''
  if(type===0){
    const end=tau*2.7
    for(let i=0;i<290;i++){
      const a=end*i/290,b=.16+u*.12,R=t=>165*Math.exp(b*(t-end)),r=R(a)
      d+='M'+P(r,a)+'Q'+P(r*1.18,a+.34)+' '+P(R(a+.06),a+.06)
      if(i%2===0)d+='M'+P(r,a)+'Q'+P(.62*r,a+.55*u)+' '+P(R(a-tau),a)
    }
  }else if(type===1){
    for(let i=1;i<=76;i++){
      const x=i/77,y=165-x*316,w=102*Math.sin(Math.PI*x)**.81,drift=25*Math.sin(x*4)*u
      for(const sign of [-1,1]){
        const tip=y-78*Math.sin(Math.PI*x)*u
        d+='M'+drift+' '+y+'Q'+(drift+sign*w*.46)+' '+(y-31)+' '+(drift+sign*w)+' '+tip
      }
    }
    d+='M0 187 Q'+(33*u)+' 0 '+(-19*u)+' -156'
  }else if(type===2){
    for(let i=0;i<155;i++){
      const a=i*2.39996,r=25+Math.sqrt(i)*11.9,k=.24+.7*u
      d+='M'+P(r*.25,a)+'Q'+P(r*.81,a-k)+' '+P(r,a)+'Q'+P(r*.8,a+k*.54)+' '+P(r*.25,a)
    }
  }else{
    for(let i=0;i<34;i++){
      for(let j=0;j<=200;j++){
        const a=tau*j/200,rad=25+i*3.5+Math.sin(a*5+i*u*.3)*i*1.1
        d+=(j?'L':'M')+P(rad,a)
      }
    }
  }
  return '<svg viewBox="-200 -200 400 400" aria-hidden="true"><path transform="rotate('+(type===0?85:type===1?24:0)+')" d="'+d+'" fill="none" stroke="currentColor" stroke-width=".86" stroke-linejoin="round"/></svg>'
}
const studies=[
 ['Nautilus','Growth','Each new chamber follows the same curve at a larger scale. Change the growth rate to open up the spiral.'],
 ['Venation','Curvature','Pairs of veins branch from a central rib. Bend them to see how a flat drawing starts to suggest volume.'],
 ['Bloom','Spread','Successive petals turn by about 137.5 degrees. Widen each loop and watch new spirals emerge between the petals.'],
 ['Tide pool','Drift','A stack of contours shares one center. Shift the waves out of phase to build ridges of darker ink.']
]
function formNotebook(){
 return `<section class="notebook"><div class="paper"><span>RA　/　FORM STUDIES</span><div class="drawing"></div><small id="plateNo"></small></div><div class="tools"><span class="eyebrow">Lab</span><h2>Form studies</h2><div class="choices">${studies.map((s,i)=>`<button data-plate="${i}" aria-label="${s[0]}">${specimen(i)}</button>`).join('')}</div><div aria-live="polite" id="legend"></div><label for="amount"></label><input type="range" min="1" max="100" id="amount" value="60"><div class="actions"><button id="resetArt">Reset</button><button id="saveArt">Save drawing</button></div></div></section>`
}
function setupForms(){
 const paper=document.querySelector('.drawing'),slider=document.querySelector('#amount')
 let n=0
 function draw(){
   paper.innerHTML=specimen(n,Number(slider.value))
   document.querySelector('.tools label').textContent=studies[n][1]+' · '+slider.value
 }
 function choose(i){
   n=i;slider.value=60
   document.querySelectorAll('[data-plate]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
   document.querySelector('#plateNo').textContent='Fig. 0'+(n+1)+'  /  '+studies[n][0]
   document.querySelector('#legend').innerHTML='<h2>'+studies[n][0]+'</h2><p>'+studies[n][2]+'</p>'
   draw()
 }
 document.querySelectorAll('[data-plate]').forEach((b,i)=>b.onclick=()=>choose(i))
 slider.oninput=draw
 document.querySelector('#resetArt').onclick=()=>choose(n)
 document.querySelector('#saveArt').onclick=()=>{
   const svg=paper.firstChild.cloneNode(true)
   svg.setAttribute('xmlns','http://www.w3.org/2000/svg')
   svg.setAttribute('width','1200');svg.setAttribute('height','1200')
   const link=document.createElement('a')
   link.download=studies[n][0]+'-'+slider.value+'.svg'
   link.href=URL.createObjectURL(new Blob([svg.outerHTML.replaceAll('currentColor','#825600')],{type:'image/svg+xml'}))
   link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
 }
 choose(0)
}
