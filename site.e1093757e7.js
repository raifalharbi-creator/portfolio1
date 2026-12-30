const route=document.body.dataset.route,root=document.body.dataset.root
const oldPage={'#case/plai':'plai/','#case/newscorp':'new-york-post/','#case/trace':'trace/','#case/bereal':'bereal/','#lab':'lab/','#play':'lab/','#about':'story/','#story':'story/'}
if(!route&&oldPage[location.hash])location.replace(root+oldPage[location.hash])
const main=document.querySelector('main')
const RAIF={links:[{href:'mailto:raifalharbi@icloud.com'},{href:document.querySelector('nav a[target]').href},{href:'https://www.linkedin.com/in/raifalharbi'}]}
const mast=document.querySelector('header')
sunshine()
const nav=mast.querySelector('nav')
const active=route==='story'?2:route==='lab'?1:0
nav.children[active].classList.add('active')
nav.children[active].setAttribute('aria-current',active===0&&route?'location':'page')
const burger=document.createElement('button')
burger.className='burger'
burger.setAttribute('aria-controls','navigation')
burger.innerHTML='<span></span><span></span><span></span>'
mast.insertBefore(burger,nav)
const phoneWidth=matchMedia('(max-width:1024px), (pointer:coarse)')
function menu(open){
 mast.classList.toggle('expanded',open)
 burger.setAttribute('aria-expanded',open)
 burger.setAttribute('aria-label',open?'Close menu':'Open menu')
 nav.inert=phoneWidth.matches&&!open
}
menu(false)
phoneWidth.onchange=()=>menu(false)
burger.onclick=()=>menu(!mast.classList.contains('expanded'))
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)})
document.addEventListener('focusin',e=>{if(!mast.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('expanded')){menu(false);burger.focus()}})
if(route==='story'){main.innerHTML=story();setupStory()}
else if(route==='lab'){main.innerHTML=laboratory();setupArt();setupBench()}
else if(!route)home()
else chapter(route)
document.querySelector('footer').outerHTML=footerHTML()
setupSignature()
animateBrand()
if(['#work','#contact','#try'].includes(location.hash))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
