const work={
 plai:{name:'Plai',tag:'Creative tools',year:'2025',color:'#452ea4',paper:'#dfd6ff',title:'Keep the draft. Change one thing.',desc:'A canvas for editing one part of a generated design without replacing the rest.',images:['plai_playground_paint','plai_library_five','plai_element_liked','plai_home_clean'],captions:['Edit a waveform in place','Browse components','Inspect a saved element','Start a new draft']},
 margin:{name:'Margin',tag:'Healthcare · In progress',year:'2026',color:'#164f52',paper:'#bdddd7',title:'The question you remember on the way home.',desc:'A space between appointments for the questions you want to ask, in English or Arabic.'},
 trace:{name:'Trace',tag:'Information architecture',year:'2025',color:'#304e3b',paper:'#d6e6d2',title:'Which prompt made this?',desc:'A searchable memory for the ideas that get buried between projects.',images:['trace_home','trace_new_prompt','trace_prompts_expand','trace_projects'],captions:['Workspace overview','Capture a prompt','Read the full entry','Find work by project']},
 bereal:{name:'BeReal · Daily Duo',tag:'Social behavior',year:'2025–26',color:'#19191a',paper:'#b2b1b5',title:'A reason to post, even without a streak.',desc:'A two-person photo ritual for friends who miss seeing each other’s ordinary days.',images:['BR_DailyMoment','BR_PairInvite','BR_ResponseFeed','BR_StreakCard'],captions:['Daily moment','Choose a friend','Paired photos','Shared history'],phone:true},
 'new-york-post':{name:'New York Post',tag:'Product strategy',year:'2026',color:'#ac111b',paper:'#ffcbc3',title:'Give the readers the last word.',desc:'How a private posting idea became a public challenge to write the best caption.',images:['NP_Submission','NP_PromptDrop','NP_ResponseWall','NP_NextDrop'],captions:['Write a caption','Read the prompt','Browse the wall','Tomorrow’s challenge'],phone:true},
}
function botanical(){
 return '<svg class="leaves" aria-hidden="true" viewBox="0 0 1000 560">'+Array.from({length:3},(_,t)=>'<g fill="none" transform="'+['translate(105 646) rotate(20)','translate(1080 395) rotate(-81)','translate(608 -100) rotate(120)'][t]+'" stroke="currentColor" stroke-width="1.25">'+Array.from({length:88},(_,j)=>{let v=j/87;return '<path d="M0 0 C'+(-170+400*v)+' -210 '+(460*v-240)+' -340 95 -625 Q'+(72-v*165)+' -330 0 0"/>'}).join('')+'</g>').join('')+'</svg>'
}
function marginArt(){
 const card=(ar)=>`<div class="agendaMock" lang="${ar?'ar':'en'}" dir="${ar?'rtl':'ltr'}">
 <div class="mockTop"><bdi dir="ltr"><i></i> margin</bdi><span>${ar?'English':'العربية'}</span></div>
 <small>${ar?'الثلاثاء　 /　 ١٤ أبريل':'TUESDAY　 /　 14 APR'}</small>
 <b>${ar?'لموعدي القادم':'For my next visit'}</b>
 ${(ar?['ماذا أحضر في الموعد القادم؟','من سيتصل بي لإبلاغي بالنتائج؟','كيف أحصل على نسخة من التقرير؟']:['What should I bring next time?','Who will call me about the results?','How can I get a copy of the report?']).map(s=>'<p>'+s+'</p>').join('')}
 <div class="mockBar">${ar?'مراجعة الأسئلة':'Review my questions'}</div></div>`
 return botanical()+'<div class="agendaSpread" role="img" aria-label="Margin showing the same three visit questions in English and Arabic">'+handset(card(false),'margin',true)+handset(card(true),'margin',true)+'</div>'
}
function art(key,large=false){
 const p=work[key]
 if(key==='margin')return marginArt()
 if(p.phone)return '<div class="triptych"'+(large?' tabindex="0" role="region" aria-label="Project screens"':'')+'>'+p.images.slice(0,3).map((im,j)=>iPhoneFrame(im,{alt:p.captions[j],lazy:!large})).join('')+'</div>'
 return '<div class="desktopArt"><img '+(large?'fetchpriority="high"':'loading="lazy"')+' width="1440" height="900" src="'+root+p.images[0]+'.svg" alt="'+p.captions[0]+'"></div>'
}
function runCovers(){
 const io=new IntersectionObserver(entries=>{
 for(const {target:el,isIntersecting} of entries){
 if(!isIntersecting)continue
 io.unobserve(el)

 const frame=el.querySelector('.desktopArt,.triptych')
 if(frame)animateCover(el.dataset.cover,frame)
 }
 },{rootMargin:'380px'})
 document.querySelectorAll('[data-cover]').forEach(el=>io.observe(el))
 const images=new IntersectionObserver(entries=>{for(const item of entries)if(item.isIntersecting){const img=item.target;img.setAttribute('href',img.dataset.lazy);images.unobserve(img)}},{rootMargin:'500px'})
 document.querySelectorAll('[data-lazy]').forEach(img=>images.observe(img))
}
function frontispiece(key){
 const j=Object.keys(work).indexOf(key)
 const curves=Array.from({length:55},(_,k)=>{
  const n=k/54
  if(key==='margin')return '<path d="M304 592Q'+(182-261*n)+' 303 316 -8Q'+(613-330*n)+' 318 304 592"/>'
  return '<ellipse cx="320" cy="295" rx="275" ry="'+(62+n*79)+'" transform="rotate('+(25*j+n*(j%3?157:97))+' 320 295)"/>'
 }).join('')
 return '<svg class="bookplate" viewBox="0 0 640 600" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">'+curves+'</svg>'
}
