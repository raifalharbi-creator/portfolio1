// Custom lowercase lettering. The mask is shared by the static and reflective versions.
const glyphs=`M30 100 Q48 92 67 107 C87 123 92 98 134 94 Q186 86 231 96 Q276 102 248 135 C235 153 198 135 153 146 Q87 160 85 213 C82 256 114 296 65 301 C-21 312 23 277 21 188 Q22 144 13 127 Q5 105 30 100Z
M252 121 C289 81 455 83 504 106 C557 131 531 223 558 267 C565 222 563 162 566 129 Q566 92 608 97 Q648 95 643 143 C636 188 630 234 648 272 Q665 308 606 300 Q563 293 529 300 Q494 306 465 291 C435 277 402 304 333 302 C237 301 213 259 232 209 C250 165 344 163 425 159 Q475 155 447 138 C411 117 313 143 279 147 Q226 154 252 121Z
M455 202 C450 187 306 189 300 229 C291 281 402 270 443 243 Q469 225 455 202Z
M606 17 C660 13 655 77 606 75 C550 81 551 16 606 17Z
M720 87 C721 19 789 -1 926 13 Q989 15 982 46 C976 78 909 42 840 58 Q794 68 814 93 C839 102 964 79 967 114 C973 156 845 121 813 146 C788 165 812 246 815 267 Q830 305 765 301 Q707 302 716 271 C723 240 735 172 717 145 C710 134 644 149 634 137 Q612 110 661 99 C688 94 715 108 720 87Z`
function footerHTML(){
 const icons=[
 '<path d="M3 5h18v14H3zM3 6l9 7 9-7"/>',
 '<path d="M6 4h12a2 2 0 0 1 2 2v11M4 8V6a2 2 0 0 1 4 0v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-1h-9v1a2 2 0 0 1-2 2M12 9h5m-5 4h5"/>',
 '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M8 11v6m0-10v.4M12 17v-6m0 3c0-4 5-4 5 0v3"/>',
 ]
 const labels=['email','résumé','LinkedIn']
 return `<footer class="signature" id="contact"><div class="signatureRow">${[0,1,2].map((k,i)=>`<a href="${RAIF.links[k].href}" aria-label="${labels[i]}" title="${labels[i]}" ${i?'target="_blank" rel="noopener"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[i]}</svg>${i<2?labels[i]:''}</a>`).join('')}</div>
 <a class="mark" href="#" aria-label="Raif Alharbi, back to top"><svg viewBox="0 0 1000 312" aria-hidden="true"><path d="${glyphs}" fill-rule="evenodd" fill="#f6be09"/></svg><canvas aria-hidden="true"></canvas></a>
 <div class="colophon">© raif alharbi 2026. all rights reserved.</div></footer>`
}
function setupSignature(){
 const link=document.querySelector('.signature .mark')
 link.onclick=e=>{e.preventDefault();document.getElementById("main").focus({preventScroll:true});window.scrollTo({top:0})}
 const observer=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){observer.disconnect();paintSignature(link)}
 },{rootMargin:'450px'})
 observer.observe(link)
}
function paintSignature(link){
 const canvas=link.querySelector('canvas'),w=canvas.width=Math.min(1600,Math.max(700,Math.round(link.clientWidth*devicePixelRatio))),h=canvas.height=Math.round(w*.312),ctx=canvas.getContext('2d')
 const path=new Path2D(glyphs)
 ctx.scale(w/1000,h/312)
 ctx.fillStyle='#0036ae'
 const parts=glyphs.split('Z').filter(x=>x.trim())
 for(const k of [0,3,4])ctx.fill(new Path2D(parts[k]+'Z'))
 ctx.fill(new Path2D(parts[1]+'Z'+parts[2]+'Z'),'evenodd')
 const img=ctx.getImageData(0,0,w,h),rgba=img.data,N=w*h
 const d=new Float32Array(N),tmp=new Float32Array(N)
 for(let i=0;i<N;i++)d[i]=rgba[i*4+3]/255
 // Smooth height field. Several scales create a rolled rim and a soft middle.
 function soften(a,r){
   for(let y=0;y<N;y+=w){
    let sum=0
    for(let x=-r;x<w;x++){
     if(x+r<w)sum+=a[y+x+r]
     if(x>r)sum-=a[y+x-r-1]
     if(x>=0)tmp[y+x]=sum/(2*r+1)
    }
   }
   for(let x=0;x<w;x++){
    let sum=0
    for(let y=-r;y<h;y++){
     if(y+r<h)sum+=tmp[x+(y+r)*w]
     if(y>r)sum-=tmp[x+(y-r-1)*w]
     if(y>=0)a[x+y*w]=sum/(2*r+1)
    }
   }
 }
 const surface=new Float32Array(N)
 for(const [radius,strength] of [[3,.13],[12,.24],[29,.38],[45,.46]]){
   soften(d,Math.max(1,Math.round(radius*w/1800)));soften(d,Math.max(1,Math.round(radius*w/1800)))
   for(let i=0;i<N;i++)surface[i]+=d[i]*strength
 }
 const band=(v,c,s)=>Math.exp(-((v-c)**2)/(s*s))
 for(let i=0;i<N;i++){
   const j=i*4
   if(!rgba[j+3])continue
   const x=(i%w)/w,y=i/N
   const nx=(surface[i+1]-surface[i-1])*32*w/1800,ny=(surface[i+w]-surface[i-w])*32*w/1800
   const z=surface[i],b=Math.sin(x*13+2*y)*.16
   const v=z+.37*ny+.21*nx+.35*x-.26*y+b
   const cobalt=band(v,.28,.18)+.84*band(v,.61,.075)+.56*band(v,.92,.18)
   const amt=Math.min(1,.015+1.02*cobalt+.19*band(z,.6,.085)+.54*band(v,.79,.29)*band(x,.1,.22))
   rgba[j]=255-8*amt;rgba[j+1]=250-74*amt;rgba[j+2]=240-237*amt
 }
 ctx.putImageData(img,0,0)
 canvas.style.opacity=1
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  link.onpointermove=e=>{
    const b=link.getBoundingClientRect()
    link.style.setProperty('--reflection',100*(e.clientX-b.left)/b.width+'%')
  }
 }
}
