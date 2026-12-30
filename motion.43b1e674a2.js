// Each cover runs on visible time only. The source artwork remains available without motion.
function animateCover(id,preview){
 const cover=preview||document.querySelector('.openwork')
 if(!cover)return
 const ns='http://www.w3.org/2000/svg'
 function put(parent,type,props={},text=''){
   const node=document.createElementNS(ns,type)
   for(const key in props)node.setAttribute(key,props[key])
   if(text)node.textContent=text
   parent.append(node);return node
 }
 const box=(p,x,y,width,height,fill,rx=0)=>put(p,'rect',{x,y,width,height,fill,rx})
 const type=(p,x,y,text,size,fill='#161619',weight=500)=>put(p,'text',{x,y,'font-family':'I,sans-serif','font-size':size,fill,'font-weight':weight},text)
 const group=p=>put(p,'g')
 const opacity=(n,v)=>n.style.opacity=v
 const clamp=x=>Math.min(1,Math.max(0,x))
 const ramp=(t,a,b)=>clamp((t-a)/(b-a))
 const ease=x=>x*x*(3-2*x)
 const show=(t,a,b,d=.25)=>ease(ramp(t,a,a+d))*(1-ease(ramp(t,b-d,b)))
 const fill=(n,c)=>n.setAttribute('fill',c)
 function pointer(p,keys){
   const g=group(p)
   put(g,'path',{d:'M0 0L9 39 17 29 26 46 34 42 25 25 39 24Z',fill:'#171721',stroke:'white','stroke-width':3,'stroke-linejoin':'round'})
   return t=>{
     let i=keys.findIndex(k=>k[0]>=t)
     if(i<=0){opacity(g,0);return}
     let [a,x,y]=keys[i-1],[b,u,v]=keys[i],f=ease(ramp(t,a,b))
     g.setAttribute('transform','translate('+(x+(u-x)*f)+' '+(y+(v-y)*f)+')')
     opacity(g,show(t,keys[0][0],keys.at(-1)[0],.32))
   }
 }
 function tap(p,x,y,color){
   const ring=put(p,'circle',{cx:x,cy:y,r:1,stroke:color,'stroke-width':4,fill:'none'})
   return (t,a)=>{let k=ramp(t,a,a+.46);ring.setAttribute('r',9+42*k);opacity(ring,k>0?1-k:0)}
 }
 function desktop(){
   const layer=put(cover,'svg',{viewBox:'0 0 1440 900','aria-hidden':true,class:'motionLayer'})
   if(id==='plai'){
     const violet='#573cef',teal='#00876e'
     const bars=Array.from({length:74},(_,j)=>{
       const h=7+Math.abs(Math.sin(j*.159)*Math.cos(j*.061))*67+Math.sin(j*71)*6
       return box(layer,473+j*6,468-h/2,3.5,h,j<42?violet:'#cdc9da',2)
     })
     box(layer,466,511,62,26,'white')
     const time=type(layer,473,530,'01:42',14,'#6b6b72')
     const pause=group(layer)
     box(pause,673,545,45,41,'#171719',12)
     for(let x of [686,699])box(pause,x,554,6,22,'white',2)
     const chip=box(layer,141,597,24,24,violet,6)
     box(layer,171,594,78,28,'#fafafa')
     const code=type(layer,174,615,'573CEF',15)
     const colors=group(layer)
     box(colors,113,634,218,68,'#171719',14)
     ;[violet,teal,'#ff7148','#ffd064'].forEach((c,j)=>box(colors,128+49*j,649,38,38,c,10))
     const hit=tap(layer,695,565,violet),pick=tap(layer,196,668,teal)
     const cursor=pointer(layer,[[.15,901,727],[1,695,565],[1.4,695,565],[2.3,786,469],[2.65,786,469],[3.7,151,611],[4,151,611],[4.55,196,668],[4.95,196,668],[5.85,442,566],[6.7,695,565],[7,695,565],[7.6,835,672]])
     return t=>{
       const active=t>=4.64&&t<8.72,accent=active?teal:violet
       const progress=42+2*ramp(t,1,6.75)+9*ease(ramp(t,2.3,2.55))
       const elapsed=Math.floor(progress/74*180)
       bars.forEach((bar,j)=>fill(bar,j<(t>8.72?42:Math.round(progress))?accent:'#cdc9da'))
       time.textContent=t>8.72?'01:42':'0'+Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0')
       opacity(pause,show(t,1,6.85,.1));opacity(colors,show(t,3.7,5,.15))
       fill(chip,accent);code.textContent=accent.slice(1).toUpperCase()
       hit(t,t<4?1:6.75);pick(t,4.64);cursor(t)
     }
   }
   const modal=group(layer)
   put(modal,'image',{href:root+'trace_new_prompt.svg',width:1440,height:900})
   box(modal,396,321,638,78,'white')
   const lines=['Create an editorial landscape of a still alpine lake at first light.','Keep the shadows cool and leave the upper third clear for type.']
   const text=lines.map((v,j)=>type(modal,404,346+j*26,'',17))
   const caret=box(modal,404,330,2,19,'#49664a')
   const toast=group(layer)
   box(toast,544,782,400,69,'#222c22',12)
   type(toast,577,825,'✓   Prompt saved to Alpine journal',21,'white',600)
   const tapSave=tap(layer,951,671,'#92bb8e')
   const cursor=pointer(layer,[[.2,413,244],[1,142,124],[1.4,142,124],[2.1,467,341],[2.6,467,341],[3.35,754,445],[5.4,754,445],[6.2,951,671],[6.55,951,671],[7.25,1080,732]])
   let prev=-1
   return t=>{
     opacity(modal,show(t,1,6.8,.32));opacity(toast,show(t,6.75,9.1,.38))
     const n=Math.floor(lines.join("").length*ramp(t,1.8,5.43))
     if(n!==prev){
       let left=n
       text.forEach((node,j)=>{node.textContent=lines[j].slice(0,Math.max(0,left));left-=lines[j].length})
       const k=n>lines[0].length?1:0
       if(t>1.3){caret.setAttribute('x',405+text[k].getComputedTextLength());caret.setAttribute('y',331+26*k)}
       prev=n
     }
     opacity(caret,t<5.5||Math.floor(t*3)%2);tapSave(t,6.25);cursor(t)
   }
 }
 function mobile(){
   const [left,center,right]=[...cover.querySelectorAll('.iphone svg g[clip-path]')]
   if(id==='bereal'){
     const lime='#fff',tag=group(center)
     box(tag,23,778,394,64,lime,32);type(tag,161,817,'Invite sent',21,'#161616',700)
     const invite=tap(center,220,809,lime),capture=tap(left,220,797,'white')
     const flash=box(left,8,126,424,565,'white',25)
     const reveal=box(right,14,188,204,343,'#222',16)
     const waiting=type(right,44,367,"Waiting for you",19,"#ccc",600)
     const heart=type(right,293,406,'♥',85,lime,700)
     const clock=type(left,191,645,'01:48',24,'white',700)
     box(left,170,620,100,36,'#080808',12);left.append(clock)
     return t=>{
       invite(t,1.2);opacity(tag,show(t,1.32,8.85))
       clock.textContent='01:4'+(8-Math.floor(Math.min(t,4)))
       capture(t,3.8);opacity(flash,show(t,3.85,4.25,.08)*.88)
       opacity(reveal,1-show(t,4.3,9.5,.6))
       opacity(waiting,1-show(t,4.3,9.5,.6))
       opacity(heart,show(t,5.15,7.4,.32))
       heart.setAttribute('y',408-91*ease(ramp(t,5.15,7.4)))
     }
   }
   const red='#ca1624',join=tap(center,221,814,'white'),submit=tap(left,222,816,'white')
   box(center,280,184,152,36,'#fff')
   const clock=type(center,306,207,'',18,red,700)
   box(left,280,184,152,36,'white')
   const otherClock=type(left,306,207,'',18,red,700)
   box(left,10,581,422,87,'#fff');type(left,18,604,'CAPTION',14,red,700)
   const copy=type(left,18,647,'',23,'#171719',600)
   const count=type(left,362,604,'',15,'#555')
   const mask=box(right,15,509,410,262,'#fff')
   const pending=type(right,101,642,"Your entry will appear here",18,"#666")
   const likes=group(right);box(likes,341,682,88,30,'#fff');type(likes,348,704,'♥ 260',19,red,700)
   const heart=tap(right,354,698,red)
   return t=>{
     const s='My kind of rush hour traffic.'
     otherClock.textContent=clock.textContent='01:48:'+String(32-Math.floor(t))+' left'
     join(t,.95);submit(t,5.35);heart(t,7.25)
     copy.textContent=s.slice(0,Math.floor(s.length*ramp(t,1.55,4.7)))
     count.textContent=copy.textContent.length+'/60'
     mask.setAttribute('height',262*(1-show(t,5.7,9.5,.85)))
     opacity(pending,1-show(t,5.55,9.52,.35))
     opacity(likes,show(t,7.25,9.25,.2))
   }
 }
 const render=cover.querySelector(".iphone")?mobile():desktop()
 const preference=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=preference.matches,visible=false,elapsed=0,last=0,raf=0
 const layers=cover.querySelectorAll('.motionLayer,.iphone svg g[clip-path] > :not(image)')
 function tick(now){
   if(last&&now-last<30){raf=requestAnimationFrame(tick);return}
   if(last)elapsed=(elapsed+Math.min(now-last,80))%9600
   last=now;render(elapsed/1000);raf=requestAnimationFrame(tick)
 }
 function sync(){
   cancelAnimationFrame(raf);last=0
   if(visible&&(innerWidth>750||!!cover.closest('.heroArt'))&&!document.body.classList.contains("quiet")&&!paused&&!document.hidden&&!document.querySelector('dialog[open]'))raf=requestAnimationFrame(tick)
 }
 function preferenceChange(){paused=preference.matches;layers.forEach(el=>el.style.visibility=(paused||innerWidth<=750&&!cover.closest('.heroArt'))?'hidden':'visible');sync()}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:0})
 window.addEventListener("resize",preferenceChange)
 const modal=cover.closest('.book')?.querySelector('dialog')
 modal?.addEventListener('toggle',sync)
 document.addEventListener('motionchange',sync)
 window.addEventListener("resize",preferenceChange)
 observer.observe(cover)
 document.addEventListener('visibilitychange',sync)
 preference.addEventListener('change',preferenceChange)
 render(0);preferenceChange()
}
