const labWorks=[
 ['Scientific illustration','Beneath the surface','Three plates','Choose a plate. Tap to magnify it, then drag to follow the linework.','Hand','Radiolarian','Kidney'],
 ['Information design','Two cities, one sun','Solar calendar','Each stroke shows a day of sunlight in Jeddah above the line and Chicago below. Slide across the year to compare them.','Both cities','Jeddah','Chicago'],
 ['Interaction experiments','Moiré dial','Optical interference','Turn the dial to slide one layer of ink over another. Watch for the larger shapes that appear between the lines.','Rings','Waves','Spokes'],
 ['Creative coding','Current','Particle simulation','Steer the field with a finger or mouse. The same particles follow different rules for each flow.','Eddy','Tide','Orbit'],
 ['Typography','Between scripts','Arabic + English','Two ways of setting the same idea. Adjust the overlap to see where Arabic strokes meet the Latin letterforms. Each word stays connected as it moves.','Light','Sea','Time'],
 ['3D explorations','Surface tension','Material studies','Drag to rotate each form. Change the finish to see how light traces the curves.','Knot','Fold','Blood cell']
]
const padLab=n=>String(n).padStart(2,'0')
function laboratory(){
 return `<div class="folio"><div class="fIntro"><h1>Lab</h1><p>I wanted to see how much longer a Chicago summer day feels than one in Jeddah. So I drew a year of sunlight. The rest of this lab started with questions like that.</p></div>
 <div class="folioGrid">${labWorks.map(([cat,title,format],n)=>`<button class="print" data-work="${n}"><span class="artboard" data-art="${n}"></span><span class="fMeta">${padLab(n+1)}　 ${cat}</span><span class="fTitle">${title}</span></button>`).join('')}</div>
 <div class="fEnd">From the sketchbook　/　Generative drawing</div>${formNotebook()}
 <dialog class="lightDesk" aria-labelledby="fTitle"><div class="deskBar"><span></span><button aria-label="Close study">Close ×</button></div><div class="deskBody"><div class="artboard"></div><div class="fText"></div></div></dialog></div>`
}
function setupArt(){
 setupForms()
 const root=document.querySelector('.folio'),desk=root.querySelector('dialog'),view=desk.querySelector('.artboard'),detail=desk.querySelector('.fText')
 const previews=[...root.querySelectorAll('[data-art]')]
 const values=[2,171,36,55,50,28], limits=[4,364,360,100,100,360],names=['Magnification','Day of year','Angle','Flow speed','Overlap','Rotation']

 let index=0,choice=0,amt,slider,readout,anim,playing=false,particles=[],tone=0
 const quiet=()=>document.body.classList.contains('quiet')||matchMedia('(prefers-reduced-motion:reduce)').matches
 function draw(el,n,k=0,v=values[n]){
   el.className='artboard plate'+n
   if(n===0)el.innerHTML='<img draggable="false" alt="'+labWorks[n][k+4]+' illustration" src="'+(el===view?'../folio'+k+'.jpg':'../hand.webp')+'">'
   if(n===1)el.innerHTML=solarPrint(v,k)
   if(n===2){
     if(!el.firstChild)el.innerHTML=moirePlate(k)
     el.querySelector('.rotor').setAttribute('transform','rotate('+v+')')
   }
   if(n===3||n===5){
    if(!el.querySelector('canvas'))el.innerHTML='<canvas width="960" height="720"></canvas>'
    const ctx=el.firstChild.getContext('2d')
    if(n===5)sculpt(ctx,k,v,el===view?tone:0)
    else{
     const cloud=seedField()
     if(el===view)particles=cloud
     ctx.fillStyle='#101f32';ctx.fillRect(0,0,960,720)
     for(let j=0;j<38;j++)stream(ctx,cloud,k,j*.018,480,360,1)
    }
   }
   if(n===4)el.innerHTML=`<span class="letterAr" dir="rtl" lang="ar">${['ضوء','بحر','وقت'][k]}</span><span class="letterEn">${['Light','Sea','Time'][k]}</span>`
 }
 const previewObserver=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
 const el=entry.target
 previewObserver.unobserve(el)
 draw(el,+el.dataset.art)
 }
 },{rootMargin:'140px'})
 previews.forEach(el=>previewObserver.observe(el))
 let mx=480,my=360,t=0,previous=0
 function tick(now){
  if(!desk.open||!playing||quiet())return
  if(now-previous>32){
   previous=now
   if(index===3){t+=.022;stream(view.firstChild.getContext('2d'),particles,choice,t,mx,my,.3+amt/45)}
   if(index===4){t+=.026;amt=50+36*Math.sin(t);slider.value=amt;update()}
  }
  anim=requestAnimationFrame(tick)
 }
 function play(yes){
   cancelAnimationFrame(anim)
   playing=yes&&!quiet()&&[3,4].includes(index)
   const b=detail.querySelector('.fPlay')
   if(b){b.hidden=quiet();b.textContent=playing?'Pause':'Play'}
   if(playing)anim=requestAnimationFrame(tick)
 }
 const fmt=new Intl.DateTimeFormat("en-GB",{month:"short",day:"numeric",timeZone:"UTC"})
 function update(){
  if(index===1||index===2||index===5)draw(view,index,choice,amt)
  if(index===4)view.style.setProperty('--offset',(amt-50)*.32+'cqw')
  if(index===0)view.firstChild.style.transform='scale('+amt+')'
  readout.textContent=[amt+'×',index===1?fmt.format(new Date(Date.UTC(2026,0,1+amt))):'',amt+'°',Math.round(amt)+'%',Math.round(amt)+'%',amt+'°'][index]
 }
 function select(k){
  choice=k
  detail.querySelectorAll('[data-choice]').forEach((b,i)=>b.setAttribute('aria-pressed',i===choice))
  view.innerHTML=''
  if(index===0)amt=slider.value=1
  if(index===5&&k===2){tone=1;detail.querySelectorAll(".materials button").forEach((b,i)=>b.setAttribute("aria-pressed",i===1))}
  if(![1,2,5].includes(index))draw(view,index,k,amt)
  update()
 }
 function show(n){
  play(false);index=n;choice=tone=0;amt=values[n]
  const [cat,title,medium,desc,...choices]=labWorks[n]
  desk.querySelector('.deskBar span').textContent=padLab(n+1)+'　/　'+cat
  detail.innerHTML=`<h2 id="fTitle">${title}</h2><p>${desc}</p><div class="fTabs">${choices.map((s,i)=>`<button data-choice="${i}">${s}</button>`).join('')}</div>
  <label>${names[n]} <output></output><input aria-label="${names[n]}" type="range" min="${n===0?1:0}" max="${limits[n]}" step="${n===0?.25:1}" value="${amt}"></label>
  ${n===5?'<div class="fTabs materials"><button aria-pressed="true">Chrome</button><button>Clay</button><button>Copper</button></div>':''}
  ${[3,4].includes(n)?'<button class="fPlay"></button>':''}
  <small>${['','Approximate daylight at 21.49° N and 41.88° N. Based on NOAA solar equations for 2026.','Drag in a circle or use the angle slider.','2,400 particles · Canvas 2D','Noto Naskh Arabic and Averia Serif Libre.','Parametric surfaces. The red blood cell is a simplified model.'][n]}</small>
  <details class="notes"><summary>Inside the experiment</summary><p>${fieldNotes[n][0]}</p><p>${fieldNotes[n][1]}</p><small>${fieldNotes[n][2]}</small></details><div class="fNav"><button data-step="-1">Previous</button><button data-step="1">Next study</button></div>`
  slider=detail.querySelector('input');readout=detail.querySelector('output')
  slider.oninput=()=>{if(n===4)play(false);amt=+slider.value;update()}
  select(0)
  if(!desk.open)desk.showModal()
  desk.scrollTop=0;desk.querySelector('.deskBar button').focus({preventScroll:true});play(n===3||n===4)
 }
 root.querySelectorAll('[data-work]').forEach(b=>b.onclick=()=>show(+b.dataset.work))
 desk.querySelector('.deskBar button').onclick=()=>desk.close()
 desk.onclose=()=>play(false)
 desk.onclick=e=>{if(e.target!==desk)return;const b=desk.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)desk.close()}
 detail.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.choice)select(+b.dataset.choice)
  if(b.dataset.step)show((index+Number(b.dataset.step)+6)%6)
  if(b.classList.contains('fPlay'))play(!playing)
  if(b.closest('.materials')){
   tone=[...b.parentElement.children].indexOf(b)
   for(const a of b.parentElement.children)a.setAttribute('aria-pressed',a===b)
   update()
  }
 }
 let drag=null
 function point(e){
   const rect=view.getBoundingClientRect(),x=Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width)),y=Math.min(1,Math.max(0,(e.clientY-rect.top)/rect.height))
   mx=x*960;my=y*720
   if(index===0){view.firstChild.style.transformOrigin=x*100+'% '+y*100+'%'}
   if(index===1&&drag){
    const day=Math.min(364,Math.max(0,Math.round((x*960-58)/2.32)))
    if(amt!==day){amt=slider.value=day;update()}
   }
   if(index===2&&drag){
    const a=Math.atan2((y-.5)*.75,x-.5)
    if(Math.hypot(x-.5,(y-.5)*.75)>.04){
     amt=slider.value=(drag.v+Math.round((a-drag.angle)*180/Math.PI)+360)%360;update()
    }
   }

   if(index===5&&drag){
    amt=slider.value=(drag.v+Math.round((x-drag.x)*360)+360)%360
    if(!drag.frame)drag.frame=requestAnimationFrame(()=>{
     if(!drag||index!==5)return
     drag.frame=0
     const canvas=view.firstChild
     if(canvas.width!==480){canvas.width=480;canvas.height=360}
     update()
    })
   }
 }
 view.onpointerdown=e=>{
   view.setPointerCapture(e.pointerId)
   const rect=view.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height

   if(index===0){amt=slider.value=amt>1?1:2.5;update()}
   drag={x,y,v:amt,angle:Math.atan2((y-.5)*.75,x-.5)};point(e)
 }
 view.onpointermove=point
 view.onlostpointercapture=()=>{
  cancelAnimationFrame(drag?.frame);drag=null
  if(index===5){const canvas=view.firstChild;canvas.width=960;canvas.height=720;update()}
 }
 const sync=()=>play(false)
 document.addEventListener('motionchange',sync)
 window.clearLab=()=>{play(false);document.removeEventListener('motionchange',sync);window.clearLab=null}
}
// Fractional year at noon. NOAA declination series and 90.833 degree solar zenith.
function solarPrint(day,k){
 const {cos,sin,acos,tan,PI}=Math,rad=PI/180
 function hours(d,lat){
  const b=d*2*PI/365,L=lat*rad
  const q=.006918-.399912*cos(b)+.070257*sin(b)-.006758*cos(2*b)+.000907*sin(2*b)-.002697*cos(3*b)+.00148*sin(3*b)
  return 24/PI*acos(cos(90.833*rad)/(cos(L)*cos(q))-tan(L)*tan(q))
 }
 const color=['#ffe29a','#ff845d'],label=['Jeddah','Chicago'],lat=[21.49,41.88]
 let body=''
 for(let i=0;i<2;i++){
  if(k&&k!==i+1)continue
  const minutes=Math.round(hours(day,lat[i])*60)
  body+='<g fill="'+color[i]+'"><text x="'+(56+i*467)+'" y="73" font-size="35">'+label[i]+'　'+Math.floor(minutes/60)+'h '+padLab(minutes%60)+'m</text></g>'
 }
 for(let d=0;d<365;d++){
  let x=58+d*2.32
  const heights=lat.map(l=>hours(d,l)*15.4)
  for(const i of heights[0]>heights[1]?[0,1]:[1,0]){
   if(k&&k!==i+1)continue
   body+='<path stroke="'+color[i]+'" stroke-width="1.65" d="M'+x+' '+(359-(i===0?heights[i]:0))+'v'+heights[i]+'"/>'
  }
 }
 for(let m=0;m<12;m++)body+='<text text-anchor="middle" fill="#fff4cf" x="'+(91+m*70.4)+'" y="664" font-size="29">'+'JFMAMJJASOND'[m]+'</text>'
 return '<svg viewBox="0 0 960 720" aria-label="Daylight duration through 2026">'+body+'<path stroke="#24231d" stroke-width="2" d="M50 359H912"/><path stroke="#fff" stroke-width="3" d="M'+(58+day*2.32)+' 99v518"/></svg>'
}
function seedField(){
 let seed=773,random=()=>((seed=seed*16807%2147483647)/2147483647)
 return Array.from({length:2400},()=>[random()*960,random()*720,random()])
}
function stream(ctx,cloud,k,t,mx,my,speed){
 ctx.fillStyle='rgba(16,31,50,.062)';ctx.fillRect(0,0,960,720)
 const {sin,cos,hypot}=Math
 for(const p of cloud){
  const [x,y,u]=p,dx=x-mx,dy=y-my,d=hypot(dx,dy)+1
  const theta=k===0?Math.atan2(dy,dx)+1.53+.45*sin(.021*d+t)+.39*cos(.016*x)*sin(.02*y-t):
    k===1?.95*cos(y*.018+t)+.72*sin(x*.016+t)+.65*dy/d:Math.atan2(dy,dx)+1.57+.25*sin(d*.18+t)
  const step=(2.1+u*3.1)*speed
  p[0]=x+cos(theta)*step;p[1]=y+sin(theta)*step
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(p[0],p[1])
  ctx.lineWidth=.65+u*.85;ctx.strokeStyle=u<.13?'#ffa343':u<.7?'#65979e':'#fff6cf';ctx.stroke()
  if(p[0]<0||p[0]>960||p[1]<0||p[1]>720||Math.random()<.004){p[0]=Math.random()*960;p[1]=Math.random()*720}
 }
}
// Build smooth tube and disc meshes. Rasterize with a depth buffer and a studio reflection map.
const meshCache=[]
function makeMesh(kind,coarse){
 const {sin,cos,PI,hypot}=Math,nu=coarse?100:224,nv=coarse?42:96,pts=[],delta=.0001
 function center(u){
  return kind===0?[sin(u)+2*sin(2*u),cos(u)-2*cos(2*u),-sin(3*u)]:[1.9*cos(u),1.9*sin(u),.8*cos(4*u)]
 }
 const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d]
 const unit=a=>{const d=hypot(...a)||1;return a.map(x=>x/d)}
 const sub=(a,b)=>a.map((x,i)=>x-b[i])
 function surface(u,v){
  if(kind===2){
   const f=cos(v),q=f*f
   return [2.8*f*cos(u),2.8*f*sin(u),2.8*sin(v)*(.11+1.01*q-.55*q*q)]
  }
  const c=center(u),a=unit(sub(center(u+delta),c)),b=unit(cross(a,[0,0,1])),h=cross(a,b)
  return c.map((val,j)=>val+(kind===0?.59:.68)*(b[j]*cos(v)+h[j]*sin(v)))
 }
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   const u=i*2*PI/nu,v=kind===2?(j/nv-.5)*PI*.999999:j*2*PI/nv
   const p=surface(u,v),normal=unit(cross(sub(surface(u+delta,v),p),sub(surface(u,v+delta),p)))
   pts.push([...p,...normal])
 }
 return {pts,nu,nv}
}
function sculpt(ctx,kind,angle,tone){
 const W=ctx.canvas.width,R=W/960,H=ctx.canvas.height,coarse=R<1
 const {pts,nu,nv}=meshCache[kind+(coarse?3:0)]??=makeMesh(kind,coarse)
 const {sin,cos,min,max,exp,abs,ceil,floor}=Math,phi=angle*Math.PI/180,cs=cos(phi),sn=sin(phi),tilt=kind===2?.6:.4,c=cos(tilt),s=sin(tilt)
 const sc=[88,111,115][kind]
 function rot(x,y,z){
  let a=x*cs-z*sn,b=z*cs+x*sn
  return [a,y*c-b*s,b*c+y*s]
 }
 const vs=pts.map(([x,y,z,u,v,w])=>{
   const [a,b,h]=rot(x,y,z),[l,m,n]=rot(u,v,w)
   return [(480+a*sc)*R,(360+b*sc)*R,h,l,m,n]
 })
 ctx.save();ctx.scale(R,R)
 const bg=ctx.createLinearGradient(0,0,0,720)
 bg.addColorStop(0,'#b6bbbd');bg.addColorStop(1,'#f7f3eb')
 ctx.fillStyle=bg;ctx.fillRect(0,0,960,720)
 ctx.save();ctx.translate(480,659);ctx.scale(1,.12)
 const shadow=ctx.createRadialGradient(0,0,0,0,0,310)
 shadow.addColorStop(0,'#26180e50');shadow.addColorStop(1,'#29180900')
 ctx.fillStyle=shadow;ctx.fillRect(-320,-320,640,640);ctx.restore()
 ctx.restore()
 const frame=ctx.getImageData(0,0,W,H),buffer=frame.data,depth=new Float32Array(W*H).fill(-10)
 function tri(a,b,d){
  const X=b[0]-a[0],Y=b[1]-a[1],U=d[0]-a[0],V=d[1]-a[1],det=X*V-Y*U
  if(abs(det)<1e-6)return
  const x0=ceil(min(a[0],b[0],d[0])),x1=floor(max(a[0],b[0],d[0])),y0=ceil(min(a[1],b[1],d[1])),y1=floor(max(a[1],b[1],d[1]))
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   let i=((x-a[0])*V-(y-a[1])*U)/det,j=((y-a[1])*X-(x-a[0])*Y)/det,f=1-i-j
   if(min(i,j,f)<-.00001)continue
   const at=x+W*y,z=f*a[2]+i*b[2]+j*d[2]
   if(depth[at]>=z)continue
   depth[at]=z
   let l=f*a[3]+i*b[3]+j*d[3],m=f*a[4]+i*b[4]+j*d[4],n=f*a[5]+i*b[5]+j*d[5]
   if(n<0){n=-n;l=-l;m=-m}
   const rx=2*l*n,ry=2*m*n,rz=2*n*n-1
   const band=ry+.17*rx-.14*rz,edge=(1-n)**4
   const glaze=exp(-55*(rx+.55)**2-9*(ry+.64)**2)+.85*exp(-220*(rx-.75)**2-2*ry*ry)
   let light=(band<0?.83-.38*abs(band):.105+.58*band)+.35*edge+.47*exp(-260*(band+.09)**2)-.28*exp(-135*(band+.49)**2)
   if(tone===1)light=.35+.65*max(0,-.44*l-.72*m+.5*n)+edge*.16
   const pigment=tone===0?[221,232,240]:tone===1?[233,118,84]:[255,153,89]
   for(let ch=0;ch<3;ch++)buffer[4*at+ch]=(light*pigment[ch]+glaze*(tone===1?14:185))*(.88+z*.053)+6
  }
 }
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
  const a=i*(nv+1)+j,b=a+nv+1
  tri(vs[a],vs[b],vs[a+1]);tri(vs[b],vs[b+1],vs[a+1])
 }
 ctx.putImageData(frame,0,0)
}
function moirePlate(k){
 const id='dial'+(++moirePlate.serial),repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const ink=k===0?repeat(45,i=>'<circle cx="-78" r="'+(i*8+4)+'"/>'):
 k===1?repeat(95,i=>'<path transform="translate(0 '+(i*8-376)+')" d="M-300 0q75 -130 150 0t150 0 150 0 150 0"/>'):
 repeat(96,i=>'<path transform="rotate('+(i*3.75)+')" d="M0 0Q90 15 130 94T270 140"/>')
 const marks=repeat(120,i=>'<path transform="rotate('+(i*3)+')" d="M0 -307v'+(i%5?7:18)+'" stroke-width="'+(i%5?1.4:2.6)+'"/>')
 return `<svg viewBox="-480 -360 960 720" aria-hidden="true">
 <defs><clipPath id="${id}"><circle r="260"/></clipPath></defs>
 <g stroke="#302c22" fill="none">${marks}<circle r="271" stroke-width="2"/></g>
 <g clip-path="url(#${id})" fill="none" stroke-width="3.8" stroke="#1e211b">${ink}</g>
 <g class="rotor"><g clip-path="url(#${id})" fill="none" stroke-width="3.8" stroke="#1e211b">${ink}</g>
 <circle r="23" fill="#1e211b"/><circle r="7" fill="#ffce35"/><circle cy="-323" r="10" fill="#c43415"/></g>
 <g stroke="#29251d" stroke-width="2"><path d="M-432 -304h26m-13-13v26M406 -304h26m-13-13v26M-432 304h26m-13-13v26M406 304h26m-13-13v26"/></g></svg>`
}
moirePlate.serial=0
