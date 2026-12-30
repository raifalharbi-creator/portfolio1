const chapters={
 plai:{
  role:'Sole creator · Research, design & development',when:'Mar to Jun 2025 · 14 weeks',type:'Independent project',
  intro:'What do you do with a draft you almost like? I built Plai from scratch to let designers change one detail while keeping everything else intact. I ran the interviews, designed the workspace and coded the canvas.',
  demo:'Make a second draft',try:'Keep a snapshot, change the waveform, then swap drafts to compare them. This editor starts with a prepared interface. Playback is a silent timing preview.',
  method:'Usability study',finding:'The first draft was often the last.',observation:'In usability sessions before launch, 11 of 12 people closed the tab within a minute of their first successful generation. A quick exit by itself doesn’t say why. In interviews, designers described wanting to reach into the result and change a single piece.',
  visual:['11 sessions ended within a minute','1 continued past a minute',11,12],
  options:[['Prompt again','Ask for a different waveform and hope the rest stays put.','Fast to ask. Hard to predict.'],['Select the layer','Point to the waveform and edit its color in place.','Predictable. Needs a clear selection state.']],
  decision:'Where the next move lives',rationale:'A blank canvas gave experienced users room but hid the available actions. In the original studio, I put layers on the left and a conversation on the right. In this smaller demo I pulled the layer controls into a single inspector so the waveform stays visible as you edit. On a phone it sits below the player.',
  technical:'Each edit changes a property on the selected layer. Undo restores the previous set of properties, while the original draft remains available for comparison. Export writes the artwork as editable SVG.',
  next:'Can someone change one thing without a hint?',limit:'I’d compare a prompt-only version with this one. Give both groups the same draft and ask them to recolor the waveform. Watch the first click, count unintended changes and ask which version they would trust with a real file.'
 },
 trace:{
  role:'Sole creator · Research, design & development',when:'Aug to Oct 2025 · 9 weeks',type:'Independent project',
  intro:'I could recognize an image immediately, but I couldn’t tell you which conversation held the words that made it. I interviewed design leads, then designed and built Trace from scratch, including search and version history.',
  demo:'Leave something for later',try:'Save a sample prompt, switch projects and find it again by a few words. You can revise an entry and restore its earlier wording. This demo keeps a local copy in this browser when storage is available.',
  method:'Retrieval interviews',finding:'Finding one prompt meant searching three tools.',observation:'I asked eight design leads about finding a prompt from the previous week. All eight had to look in three different tools. I used that as a constraint. Saving had to be quick enough to happen in the middle of&nbsp;the&nbsp;work.',
  options:[['Automatic capture','Collect every prompt in the background.','More coverage, more private material to sort through.'],['Intentional capture','Save a single useful prompt under a project.','Less noise, but the person has to remember to save.']],
  decision:'Organize around the thing people remember',rationale:'I tried a board, a graph and a timeline before settling on a list. When two outputs look alike, the words that changed are a better clue than a thumbnail. A text-first list gives each version a recognizable first line, a project and a way back to its earlier wording.',
  technical:'A revision stays attached to its original entry. Search checks the project and the wording of each saved version. Restoring a version creates a new revision, so a recovery never erases another draft.',
  next:'The real test is a week later.',limit:'I’d give people a reason to return after seven days, with only a project name and a vague description. I’d record whether they recover the right version, where they look first and how often they give up and start again.'
 },
 bereal:{
  role:'Product management · Research & prototyping',when:'Dec 2025 to Feb 2026 · 8 weeks',type:'BeReal product brief',
  intro:'During an eight-week product management program focused on BeReal, I explored why a daily habit fades when one friend stops posting. I led the interviews, turned the patterns into a prototype for two friends and brought it to a focus group.',
  method:'Interviews and a focus group',finding:'The person mattered more than the reminder.',observation:'All eight participants could name a friend they used to post with who had stopped. In the original concept test, five liked a shared streak. Three felt it could turn a small moment into another obligation.',
  visual:['5 wanted a shared streak','3 worried about pressure',5,8],
  demo:'Try both sides of a missed day',try:'Choose a friend, try a private exchange and see what happens if either person sits out. The photos and replies are samples. Nothing goes to a camera, contact or account.',
  options:[['A daily counter','A missed post breaks a shared number.','The cost falls on both friends.'],['An optional memory','Two posts unlock a shared view. A missed day stays private.','A quieter experience with fewer reasons to return out of guilt.']],
  decision:'A streak with an exit',rationale:'The early concept kept a counter in the history view. In this revision I made it optional, removed missed-day alerts and gave either friend an exit. The cost is losing a visible incentive. I’d rather find out whether the photos are enough.',
  technical:'The demo separates invitation, consent, posting and reveal. A waiting photo is only paired after both people opt in. Skipping clears the pending moment and keeps the explanation private.',
  next:'Would two friends choose a second week?',limit:'I’d recruit pairs that include someone who stopped using the app. Alongside return visits, I’d ask about guilt and unwanted reminders separately. A pair posting more often because one person feels trapped would be a bad outcome.'
 },
 'new-york-post':{
  role:'Product management · Research & strategy',when:'Feb to May 2026 · 8 weeks',type:'News Corp product brief',
  intro:'For a product management program with News Corp, the parent company of the New York Post, I explored what might bring a young reader back on a slow news day. I wrote the prompts, prototyped two directions and changed the concept after the first reader sessions.',
  method:'Concept comparison',finding:'I tried bringing Daily Duo to the Post.',observation:'I interviewed 12 young readers. I brought the paired posting idea from my BeReal project into a focus group. Six of eight readers said it felt out of place. In a follow-up with the same group, seven felt a public challenge fit the Post better. I still needed to learn whether they would come back.',
  demo:'Run a tiny caption desk',try:'Write a caption and switch to the editor’s side. Send it back with a note, revise it as the reader and approve it for the sample wall. Your draft stays on this page.',
  options:[['The rejected pitch','Invite a friend to share a private reaction to a headline.','The real draw was the conversation with a friend.'],['The revised pitch','Give everyone one picture and a deadline for the sharpest caption.','The editorial voice becomes part of the interaction.']],
  decision:'An editor has to be able to say no.',rationale:'I also considered personalized alerts. They could get a reader to open the app, but the reader would still have nothing to contribute. A public challenge gives them a voice and gives the newsroom a moderation problem. I gave the editor a queue, a hold state and a decision before any caption reaches the wall. I’d start with one daily image and a small invited group.',
  technical:'The reader owns a draft until submission. The editor sees only pending entries, and only an approved entry appears on the wall. A held caption returns to the reader for another pass.',
  next:'How many people would actually write?',limit:'A favorable reaction to a pitch can hide a wall with no submissions. I’d measure prompt opens, first drafts, approved captions and review time. A newsroom pilot would also need a reporting process and a named editor for each prompt.'
 },
 margin:{
  role:'Independent research, design & code',when:'2026 · In progress',type:'Exploratory prototype',
  intro:'I know the feeling of leaving an appointment with a clear plan, only to remember the one thing I meant to ask on the way home. I’m building Margin around that small, frustrating gap. It starts with a question and ends when you know what to do with it.',
  method:'Starting point · Personal observation',finding:'A question has a life outside the visit.',observation:'My first sketch was a checklist. I could tick off what I’d asked, but I couldn’t tell the difference between an answer, a promise to follow up and something I’d run out of time to mention. Those need different places to land.',
  demo:'Take three questions into a visit',try:'Build a short agenda from fictional examples. Put one question first, switch languages, then mark what happened in the room. Try the handoff at the end. No personal information is needed.',
  options:[['First sketch','A checkbox for “asked”.','A question can disappear while you’re still waiting for an answer.'],['Current direction','Separate answered, waiting and next visit.','More choices, but each one explains what happens next.']],
  decision:'Two languages, one question',rationale:'The person collecting questions and the person reading them might use different languages. I want to be able to prepare in Arabic, switch to English in the room and come home with the same priorities. The switch changes the reading direction without reordering the agenda.',
  technical:'Each sample question has one ID, a pair of translations and a visit state. The recap keeps each pending question next to the person following up. You can read and print both languages side by side. It can be printed on demand. No account, clinical record, translation service or server storage is involved.',
  next:'What I need to learn before this becomes a tool',limit:'This is a working design exploration. No participant results yet. The next step is a bilingual usability study using fictional visits. I’m keeping diagnosis, medication guidance and record access outside the scope.'
 }
}
function visualFor(key){
 const sheet=(label,body,note)=>'<figure class="proof"><figcaption>'+label+'</figcaption>'+body+'<small>'+note+'</small></figure>'
 const bars=(n,total,label)=>'<div class="studyBar" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<i class="'+(i<n?'filled':'')+'"></i>').join('')+'</div><b>'+label+'</b>'
 const fork=(a,b,d)=>'<svg viewBox="0 0 300 110" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M150 0v16c0 36-100 0-100 58m100-58v58m0-58c0 36 100 0 100 58"/>'+[50,150,250].map((x,i)=>'<circle cx="'+x+'" cy="74" r="4" fill="currentColor"/><text stroke="none" fill="currentColor" text-anchor="middle" font-size="14" x="'+x+'" y="101">'+[a,b,d][i]+'</text>').join('')+'</svg>'
 switch(key){
 case 'plai':return sheet('After the first draft',bars(11,12,'11 of 12 closed the tab within 60 seconds.'),'Each mark is one session. I wanted to know what someone would try if they could click straight into the result.')
 case 'trace':return sheet('A search across revisions','<div class="revisionSample"><small>Alpine journal · v1</small>Late <mark>afternoon</mark> light over the lake.<small>Alpine journal · v2</small>Early light over an alpine lake, with room above the ridge for a title.</div><button type="button" id="findSample">Search for “afternoon” ↓</button>','The word disappeared from the second draft. Searching the sample workspace still finds the first.')
 case 'bereal':return sheet('Should a pair keep score?', '<div class="vote" aria-hidden="true">'+Array.from({length:8},(_,i)=>'<i class="'+(i<5?'filled':'')+'"></i>').join('')+'</div><b>5 liked the streak. 3 felt pressure.</b>','One group of eight. The three objections are why you can try the ritual with the counter off.')
 case 'new-york-post':return sheet('The same eight readers, twice',bars(6,8,'6 questioned the private format.')+bars(7,8,'7 preferred the public challenge.'),'These are two different questions. The second round tells me about fit, not whether anyone would actually post.')
 default:return sheet('Who will call about my results?',fork('Next visit','Waiting','Answered'),'<span dir="rtl" lang="ar">من سيتصل بي لإبلاغي بالنتائج؟</span>One question keeps its place across both languages. Only “Waiting” needs a person to follow up.')
 }
}
function protocol(){
 return `<div class="protocol"><h2>A study I’m planning</h2><p>Use a fictional visit with a patient, a companion and a care team. Invite bilingual participants to talk through the handoff. Let them choose their starting language.</p>
 <dl>${[['At home','Choose the one question you’d regret leaving out.','Can someone change priority without losing another question?'],['In the room','Switch languages. One question gets answered. Another needs a call.','Does the person recognize the same question after the switch?'],['Two days later','Find the open question and explain who is meant to call.','Do “waiting” and “next visit” still mean different things?']].map(([t,task,ask])=>'<div><dt>'+t+'</dt><dd>'+task+'</dd><dd>'+ask+'</dd></div>').join('')}</dl>
 <h3>Where I’d stop</h3><p>If someone reads “waiting” as confirmation that a message was sent, I’d change the wording before going further. The care team never receives anything from this prototype.</p></div>`
}
function gallery(key,p){
 if(!p.images)return ''
 return `<section class="gallery"><div class="capRow"><h2>Screen studies</h2><span>Swipe or select a view</span></div><div class="rail ${p.phone?'pocket':''}" tabindex="0" aria-label="Screens">${p.images.map((im,i)=>`<figure><button data-zoom="${i}" aria-label="Enlarge ${p.captions[i]}">${p.phone?iPhoneFrame(im,{alt:p.captions[i],lazy:true}):'<img loading="lazy" src="'+root+im+'.svg" alt="'+p.captions[i]+'">'}</button><figcaption>${p.captions[i]}</figcaption></figure>`).join('')}</div><div class="railNav">${p.captions.map((s,i)=>'<button data-jump="'+i+'" aria-pressed="'+(!i)+'">'+s+'</button>').join('')}</div></section>
 <dialog class="zoom" aria-label="Enlarged screen"><form method="dialog"><button>Close</button></form><div></div></dialog>`
}
function chapter(key){
 const p=work[key],c=chapters[key],keys=Object.keys(work),next=keys[(keys.indexOf(key)+1)%keys.length]
 main.className='chapter '+key
 main.style.setProperty('--tone',p.color)
 main.style.setProperty('--tint',p.paper)
 const research=`<section class="investigate"><div><div class="eyeline">${c.method}</div><h2>${c.finding}</h2><p>${c.observation}</p></div>${visualFor(key)}</section>`
 const compare=`<section class="choicesMade"><h2>${c.decision}</h2><div>${c.options.map(([a,b,d])=>'<div><h3>'+a+'</h3><p>'+b+'</p><small>'+d+'</small></div>').join('')}</div><p>${c.rationale}</p></section>`
 const sandbox=`<section id="try"><div class="demoTitle"><div class="eyeline">Working prototype</div><h2>${c.demo}</h2><p>${c.try}</p></div>${p.phone||key==='margin'?handset('<div id="prototype"></div>',key):'<div id="prototype"></div>'}<details class="engineering"><summary>How it works</summary><p>${c.technical}</p></details></section>`
 const prior=key==='plai'?'The study covered the original canvas. The demo below isolates a single edit so you can compare drafts.':key==='trace'?'The demo uses sample prompts so you can try searching across revisions.':key==='margin'?'Design in progress · Fictional examples':(p.phone?'Unreleased proposal. ':'')+'The study covered the original concept. I built this&nbsp;demo&nbsp;later.'
 main.innerHTML=`<div class="reading"></div><div class="chapterHead">${frontispiece(key)}<div class="eyeline">${p.name}　/　${p.tag}</div><h1>${p.title}</h1><a href="#try">Try the prototype</a><div class="heroArt" data-cover="${key}">${art(key,true)}</div></div>
 <div class="measure"><section class="projectIntro"><div><h2>${c.type}</h2><p>${c.role}</p><p>${c.when}</p></div><div><p>${c.intro}</p><small>${prior}</small></div></section>
 ${key==='plai'?sandbox+research+explorations(key)+compare:key==='trace'?research+explorations(key)+sandbox+compare:key==='margin'?research+sandbox+compare+protocol():research+compare+sandbox}
 ${gallery(key,p)}
 <section class="outlook"><div class="eyeline">What I’d test next</div><h2>${c.next}</h2><p>${c.limit}</p></section>
 <div class="nextLinks"><a href="${root}#work">All work</a><a href="${root+next}/"><span>Next project</span><strong>${work[next].name}<svg aria-hidden="true" viewBox="0 0 40 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M1 12h36M25 1l12 11-12 11"/></svg></strong></a></div></div>`
 const bar=main.querySelector('.reading')
 addEventListener('scroll',()=>bar.style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')',{passive:true})
 if(p.images){
 const rail=main.querySelector('.rail'),dialog=main.querySelector('.zoom'),jumps=[...main.querySelectorAll('[data-jump]')]
 jumps.forEach((b,i)=>b.onclick=()=>rail.scrollTo({left:rail.children[i].offsetLeft}))
 rail.onscroll=()=>{let idx=Math.round(rail.scrollLeft/rail.children[1].offsetLeft);jumps.forEach((b,i)=>b.setAttribute('aria-pressed',i===idx))}
 main.querySelectorAll('[data-zoom]').forEach((b,i)=>b.onclick=()=>{
 dialog.lastElementChild.innerHTML='<img src="'+root+p.images[i]+'.svg" alt="'+p.captions[i]+'">'
 dialog.classList.toggle('phoneZoom',!!p.phone);dialog.showModal();dialog.lastElementChild.scrollTo(0,0)
 })
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 }
 demos[key](document.getElementById('prototype'))
 requestAnimationFrame(runCovers)
}

// Layout studies redrawn for the case notes.
function explorations(key){
 const variants=key==='plai'?[
 ['Document','One prompt, then one result. It’s easy to read in order, but comparing the first and last drafts takes a lot of scrolling.'],
 ['Open canvas','Plenty of room for variations. The very first screen asks someone to invent their own starting point.'],
 ['Studio','Tools on either side give the object a home. I kept the canvas in the center and made selection the first thing you see.']
 ]:[
 ['Sidebar','A running history beside the work. Keeping it open permanently takes space away from the project.'],
 ['Team chat','A message is easy to save in the moment. A week later the useful line is buried under everything that came after it.'],
 ['Quick capture','A small window opens over the work and remembers the current project. I can decide what’s worth keeping, then get straight back to it.']
 ]
 const frame=(x,y,w,h,fill='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+fill+'"/>'
 const lines=(x,y,n,w)=>Array.from({length:n},(_,i)=>'<path d="M'+x+' '+(y+i*10)+'h'+(i===n-1?w*.64:w)+'"/>').join('')
 const card=(x,y)=>frame(x,y,93,48,'var(--tint)')+frame(x+8,y+8,24,20,'var(--cream)')+lines(x+41,y+11,2,41)+lines(x+9,y+37,1,116)
 const msg=(y,n)=>'<circle cx="35" cy="'+y+'" r="10" fill="'+(n?'var(--tint)':'var(--cream)')+'"/>'+lines(56,y-4,2,198)
 const grid=Array.from({length:13},(_,i)=>'<path stroke-dasharray="1 11" opacity=".32" d="M15 '+(32+i*12)+'h250"/>').join('')
 const plai=[lines(49,37,2,145)+card(49,58)+lines(49,125,2,171)+frame(49,146,120,19,'var(--tint)'),grid+card(29,51)+card(142,93)+'<path d="M110 112l13 16 2-6 7-2Z" fill="currentColor"/>','<path d="M68 23v150M208 23v150"/>'+lines(18,40,5,39)+frame(14,102,46,13,'var(--tint)')+card(92,71)+lines(218,40,3,43)+frame(216,128,46,34)]
 const trace=[frame(11,32,158,131,'var(--cream)')+lines(25,49,4,126)+frame(185,38,79,45,'var(--tint)')+lines(193,52,2,57)+lines(185,100,5,73),msg(45,0)+msg(83,1)+msg(121,0)+frame(27,145,224,17),grid+frame(44,40,192,116,'var(--cream)')+lines(57,55,1,117)+frame(56,67,165,39)+lines(65,79,2,128)+frame(56,118,86,22)+frame(157,118,64,22,'var(--tint)')]
 const title=key==='plai'?'What should surround the first draft?':'Where should a prompt be saved?'
 return '<section class="layoutStudies"><div class="eyeline">From the sketchbook · Redrawn layouts</div><h2>'+title+'</h2><div>'+variants.map(([title,text],i)=>'<figure><svg aria-hidden="true" viewBox="0 0 280 178" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none">'+frame(3,3,274,171,'#fffdf7')+'<path d="M3 23h274M14 13h1m7 0h1m7 0h1"/>'+(key==='plai'?plai:trace)[i]+'</svg><figcaption><h3>'+title+'</h3><p>'+text+'</p></figcaption></figure>').join('')+'</div></section>'
}
