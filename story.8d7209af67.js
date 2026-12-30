function story(){
 return `<section class="shore">
 <div class="sundown"><h1>Hi, I’m Raif.</h1><button type="button" onclick="document.getElementById('story-text').scrollIntoView()" aria-label="Read my story">${handwriting("my story")}<svg class="inkArrow" viewBox="0 0 100 92" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 4C46 5 74 18 62 32C50 46 28 33 45 26C68 16 89 47 61 82M55 60Q56 71 60 84Q73 76 85 64"/></svg></button></div>
 <article id="story-text">
 <div class="curiosity"><h2>I’m endlessly curious about how<br> people, things, and systems work.</h2><span role="img" aria-label="sometimes a little too curious.">${handwriting("sometimes a little too curious")}</span></div>
 <section class="origins"><div><h2>A little about me</h2>
 <p>I’m Raif, a researcher, designer, and builder.</p><p>I grew up between Jeddah and the UAE, spent a few years in Los Angeles, and eventually found my way to Chicago, where I studied Visual Communication Design at SAIC, the School of the Art Institute of Chicago.</p></div>
 <button class="prints" aria-label="Show next place"><span></span><span></span><span></span></button><output aria-live="polite"></output></section>
 <section class="together"><h2>If we worked together</h2><p>I’d probably ask you to show me the part that’s bothering you. I like sitting next to someone, handing them a rough version and seeing where their hand goes first.</p><p>I’m happiest when we can disagree about a detail, make two versions and try both before lunch.</p></section>
 <section><h2>My nonlinear path</h2><div class="routeInk">${[['Urban Design','Understanding spaces','M4 5L18 2L32 6L46 2V35L32 40L18 35L4 39ZM18 2V35M32 6V40'],['Visual Communication Design','Understanding perception','M2 22Q24 -7 46 22Q24 51 2 22ZM31 22A7 7 0 1 1 17 22A7 7 0 1 1 31 22'],['Product Design','Understanding behavior','M7 3L39 20L26 23L35 37L28 41L19 26L10 36Z'],['Human AI Interaction','Where my curiosity is taking me','M3 25Q15 24 16 10Q18 24 30 25Q18 27 16 40Q14 27 3 25ZM27 10Q35 9 36 1Q37 9 45 10Q37 11 36 20Q35 11 27 10Z']].map(([title,note,d],i)=>`<button aria-pressed="${i===3}" onclick="for(const b of this.parentNode.children)b.setAttribute('aria-pressed',b===this);this.parentNode.nextElementSibling.textContent=pathNotes[Array.from(this.parentNode.children).indexOf(this)]"><svg viewBox="0 0 48 44" aria-hidden="true"><path d="${d}"/></svg><strong>${title}</strong><span>${note}</span></button>`).join('')}</div><p class='pathNote' aria-live='polite'>${pathNotes[3]}</p></section>
 <section class="wonderings"><h2>Things I keep thinking about</h2>
 ${questionsForMe.map(([q,thought,to,label],i)=>`<details><summary><span>${q}</span></summary><p>${thought} <a href="${root+to}/">${label}</a></p></details>`).join('')}</section>
 <section><h2>Beyond the screen</h2><div class="desk">${['Scientific illustration','Architecture and cities','Arabic typography','Creative coding','Anatomy and biology','Photography'].map((t,i)=>`<figure style="--tilt:${[-6,4,-3,4,-4,6][i]}deg"><div>${['<img loading="lazy" src="../folio1.jpg" alt="">','<img loading="lazy" src="../places/abu-dhabi.jpg" alt="">','<b lang="ar">بحر</b>','<svg viewBox="0 0 180 120">'+Array.from({length:26},(_,j)=>'<ellipse cx="90" cy="60" rx="72" ry="23" transform="rotate('+(j*3-38)+' 90 60)"/>').join('')+'</svg>','<img loading="lazy" src="../folio0.jpg" alt="">','<img loading="lazy" src="../places/los-angeles.jpg" alt="">'][i]}</div><figcaption>${t}</figcaption></figure>`).join('')}</div></section>
 <section class="now"><h2>Currently</h2><dl><dt>Exploring</dt><dd>how much control people want after the first draft</dd><dt>Building</dt><dd><a href="../margin/">Margin</a>, a place for questions between visits</dd><dt>Learning</dt><dd>how to draw with code, one curve at a time</dd></dl></section>
 </article></section>`
}

const pathNotes=[
 'My first design questions were about streets. Where does someone hesitate? What can they see from there?',
 'At SAIC, the same question followed me onto the page. A small shift in type can change where someone starts reading.',
 'I started building the interactions I was sketching. That’s usually when the gaps in my thinking become obvious.',
 'Now I’m interested in the moment someone wants to push back on a tool’s suggestion. How easy is it to take control?'
]
const questionsForMe=[
 ['How do we build technology that respects human attention?', 'I’d start by asking what it costs to ignore a notification. If skipping a day lets down a friend, even a gentle reminder can feel like pressure.', 'bereal','Daily Duo'],
 ['What happens to creativity when machines become collaborators?', 'I want to keep the strange little details I like, even when I change my mind about everything around them. That’s why I started with editing one layer.', 'plai','Plai'],
 ['Can we make complex medical information feel intuitive?', 'Sometimes the hardest part is remembering who’s supposed to call whom. I’m exploring what an unfinished question should look like in two languages.', 'margin','Margin'],
 ['Why do some interactions feel almost instinctive?', 'I like taking the instructions away for a moment. If turning a dial and watching a pattern shift is enough to explain the relationship, I’m getting somewhere.', 'lab','Lab']
]
function setupStory(){
 const stack=document.querySelector('.prints'),output=stack.nextElementSibling
 const places=[['jeddah','Jeddah','Light on the wooden balconies of Al-Balad'],['abu-dhabi','Abu Dhabi','The dome of the Louvre Abu Dhabi above the water'],['los-angeles','Los Angeles','A crescent moon over Griffith Observatory'],['chicago','Chicago','Chicago through a train window']]
 let i=0
 function render(){
  stack.innerHTML=[2,1,0].map((j)=>{
   const [file,name,alt]=places[(i+j)%4]
   return '<span style="--turn:'+[-3,5,-9][j]+'deg"><img loading="lazy" src="'+root+'places/'+file+'.jpg" alt="'+(j===0?alt:'')+'">'+(j===0?name:'')+'</span>'
  }).join('')
  output.textContent=(i+1)+' / 4　·　Tap to turn'
  stack.setAttribute('aria-label',places[i][1]+'. Show '+places[(i+1)%4][1])
 }
 stack.onclick=()=>{i=(i+1)%4;render()}
 render()
}
