// Keep closing phrases together without changing the text copied by readers.
(()=>{
const selector='h1,h2,h3,h4,p,figcaption,small,blockquote,dt,dd,.eyeline,.wonderings summary span,.routeInk span,.fTitle,.caption span,.fMeta,.proof b,.colophon,.fEnd,.pathNote,.now dd,.deskBar span,.mInstructions'
const pending=new Set(), originals=new WeakMap()
let frame=0
function words(el){
 const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
 const list=[]
 for(let node;node=walk.nextNode();){
  if(node.parentElement.closest('svg,button,select,textarea,style,script,[aria-hidden=true]'))continue
  for(const m of node.data.matchAll(/[^\s]+/gu))if(/[\p{L}\p{N}]/u.test(m[0]))list.push([node,m.index,m[0].length])
 }
 return list
}
function line(word){
 const [node,start,len]=word,r=document.createRange()
 r.setStart(node,start);r.setEnd(node,start+len)
 const rect=r.getBoundingClientRect()
 return rect.top+rect.height/2
}
function short(row){
 const end=line(row.at(-1))
 return Math.abs(end-line(row.at(-3)))>8
}
function flush(){
 frame=0
 const batch=[...pending].filter(el=>el.isConnected&&!el.hasAttribute("data-tail"))
 pending.clear()
 for(const el of batch){
  if(originals.has(el))el.style.fontSize=originals.get(el)
  for(const span of el.querySelectorAll(':scope > [data-tail]'))span.replaceWith(...span.childNodes)
  el.normalize()
 }
 const jobs=[]
 for(const el of batch){
  if(!el.offsetHeight||el.closest('svg')||el.querySelector('p,dd,dt,h1,h2,h3,small,blockquote'))continue
  const row=words(el)
  if(row.length<3||!short(row))continue
  const [start,i]=row.at(-3),[end,j,len]=row.at(-1)
  if(start.parentNode===el&&end.parentNode===el&&start===end){
   const r=document.createRange()
   r.setStart(start,i);r.setEnd(end,j+len)
   jobs.push([el,r])
  }else jobs.push([el,null])
 }
 for(const [el,r] of jobs)if(r){
  const span=document.createElement('span')
  span.dataset.tail=''
  span.style.cssText='display:inline!important;white-space:nowrap;font:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0;text-transform:inherit'
  r.surroundContents(span)
 }
 let fit=jobs.map(([el])=>[el,parseFloat(getComputedStyle(el).fontSize)])
 for(let i=0;i<6&&fit.length;i++){
  fit=fit.filter(([el])=>el.scrollWidth>el.clientWidth+1||short(words(el)))
  for(const [el,size] of fit){
   if(!originals.has(el))originals.set(el,el.style.fontSize)
   el.style.fontSize=Math.max(Math.min(size,15),size*(1-.05*(i+1)))+'px'
  }
 }
 for(const [el] of fit)if(el.scrollWidth>el.clientWidth+1)el.querySelector('[data-tail]')?.style.setProperty('white-space','normal')
 observer.takeRecords()
}
function queue(root){
 if(root.matches?.(selector))pending.add(root)
 root.querySelectorAll?.(selector).forEach(el=>pending.add(el))
 if(!frame)frame=requestAnimationFrame(flush)
}
const observer=new MutationObserver(records=>{
 for(const r of records){
  if(r.target.closest?.('svg,canvas,[data-tail]'))continue
  if(r.target.nodeType===1&&r.target.closest('.message,.pathNote,.fText'))queue(r.target.closest('.message,.pathNote,.fText'))
  if(r.type==='attributes'||r.target.matches?.(selector))queue(r.target)
  else for(const n of r.addedNodes)if(n.nodeType===1&&!n.matches('svg,canvas'))queue(n)
 }
})
observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
let timer
window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>queue(document),110)})
queue(document)
function finish(){
 queue(document)
 cancelAnimationFrame(frame)
 flush()
}
window.addEventListener('load',()=>document.fonts.ready.then(finish),{once:true})
document.fonts.addEventListener('loadingdone',()=>queue(document))
})()
