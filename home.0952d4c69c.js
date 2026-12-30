function home(){
 const titles=['Who I am','What I care about','What I believe in','What fascinates me','What I’m up to']
 const lines=['I’m Raif Alharbi.<br>I research, design and<br>build digital tools.','I care about the moment someone pauses, looks around and wonders what to do next.','The things that didn’t work often reveal more about a design than the things that did.','I have a habit of taking things apart, sometimes literally, just to understand how they work.','I’m building Margin, a place to keep questions between medical appointments.']
 const ink=["hi, that's me","the little things","stay curious","an endless rabbit hole","work in progress"]
 const pieces=Object.entries(work).map(([k,p])=>`<article data-key="${k}" style="--tint:${p.paper}"><a href="${k}/"><div class="cover" data-cover="${k}">${art(k)}</div><div class="caption"><h2>${p.name}</h2><span>${p.tag}　/　${p.year}</span></div><p>${p.desc}</p></a></article>`)
 main.innerHTML=`<section class="hero"><div class="intro"><div class="tabs" role="group" aria-label="About Raif">${titles.map((t,i)=>'<button aria-pressed="false" data-topic="'+i+'">'+t+'</button>').join('')}</div><div class="message" aria-live="polite"></div><a class="down" href="#work">Selected work</a></div></section>
 <div id="work">${pieces[0]}<div class="pair">${pieces[1]}${pieces[2]}</div><div class="pair reverse">${pieces[3]}${pieces[4]}</div>
 <a class="labShelf" href="lab/"><div><span class="eyeline">Inside the Lab</span><h2>Things I make to understand how they work.</h2><p>Pull apart a drawing, bend a letter or steer a current.</p></div><div class="shelfArt"><img loading="lazy" src="linework.webp" alt="Radiolarian illustration"><span lang="ar">ضوء</span></div></a></div>`
 const buttons=[...main.querySelectorAll('.tabs button')]
 function show(i){
 buttons.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)})
 main.querySelector('.message').innerHTML='<h1>'+lines[i]+'</h1>'+handwriting(ink[i])
 }
 buttons.forEach((b,i)=>{b.onclick=()=>show(i);b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const n=(i+(e.key==='ArrowLeft'?4:1))%5;buttons[n].focus();show(n)}})
 show(0);requestAnimationFrame(runCovers)
}
