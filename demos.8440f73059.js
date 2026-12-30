// Each prototype is self-contained. Only Trace requests local storage.
const demos={}
const sample=n=>root+'samples/'+n+'.jpg'
function download(data,type,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function restoreFocus(host,fn){
 const before=document.activeElement
 const id=host.contains(before)?before.dataset.action:null
 fn()
 host.querySelectorAll('h3').forEach(h=>h.tabIndex=-1)
 if(id){const next=Array.from(host.querySelectorAll('[data-action]')).find(x=>x.dataset.action===id&&!x.disabled);(next||host.querySelector('h3,button'))?.focus({preventScroll:true})}
}
function action(a,s,cls='',disabled=false){
 return '<button type="button" data-action="'+a+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+s+'</button>'
}
demos.plai=host=>{
 const colors=['#573cef','#007a68','#bc3b28','#222033']
 const covers=[14,15,13]
 const initial={color:colors[0],title:'Alpine air',radius:26,photo:14,bars:72}
 let savedDraft=null
 let model={...initial},back=[],ahead=[],layer='Waveform',compare=false,pos=102,play,notice=''
 const cover=new Image()
 function artSvg(m,image){
 const n=m.bars
 const bars=Array.from({length:n},(_,j)=>{
 const h=6+Math.abs(Math.sin(j/n*12)*Math.cos(j/n*4.1))*65+Math.sin(j*71)*5
 return '<rect x="'+(26+428*j/n)+'" y="'+(136-h/2)+'" width="'+(262/n)+'" height="'+h+'" rx="2" fill="'+(j/n<pos/180?m.color:'#d7d5de')+'"/>'
 }).join('')
 return `<svg viewBox="0 0 480 260" width="480" height="260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Field player"><rect width="480" height="260" rx="${m.radius}" fill="#fff"/><defs><clipPath id="album"><rect x="26" y="22" width="66" height="66" rx="12"/></clipPath></defs><image href="${image}" x="26" y="22" width="66" height="66" preserveAspectRatio="xMidYMid slice" clip-path="url(#album)"/><g font-family="I,sans-serif" fill="#1c1c24"><text x="110" y="51" font-size="${m.title.length>18?18:24}" font-weight="bold">${esc(m.title)}</text><text x="110" y="75" fill="#62626a" font-size="15">Field recordings / 04</text>${bars}<text x="26" y="201" font-size="14">${String(Math.floor(pos/60)).padStart(2,'0')}:${String(pos%60).padStart(2,'0')}</text><text x="412" y="201" font-size="14">03:00</text><circle cx="240" cy="222" r="25"/><path fill="white" d="${play?'M233 213h5v18h-5zM242 213h5v18h-5z':'M234 212l16 10-16 10z'}"/></g></svg>`
 }
 function change(patch){
 if(Object.keys(patch).every(k=>patch[k]===model[k]))return
 back.push({...model});ahead=[];Object.assign(model,patch);compare=false;notice=''
 }
 function paint(){
 const m=compare?initial:model
 host.querySelector('.playerArt').innerHTML=artSvg(m,sample(m.photo))
 host.querySelector('.playerArt svg').style.borderRadius=m.radius/4.8+'% / '+m.radius/2.6+'%'
 host.querySelector('.seek').value=pos
 }
 function draw(){
 restoreFocus(host,()=>{
 const fields=layer==='Waveform'?'<label>Accent</label><div class="swatches">'+colors.map((c,i)=>'<button aria-label="'+['Violet','Jade','Clay','Ink'][i]+'" data-action="color'+i+'" style="background:'+c+'" aria-pressed="'+(model.color===c)+'"></button>').join('')+'</div><label>Bars · <output>'+model.bars+'</output><input type="range" name="bars" min="30" max="100" value="'+model.bars+'"></label>':layer==='Title'?'<label>Track title<input name="title" maxlength="24" value="'+esc(model.title)+'"></label>':layer==='Artwork'?'<div class="swatches">'+covers.map((v,i)=>'<button data-action="photo'+v+'" aria-label="'+['Lake','Sunset','Road'][i]+'" aria-pressed="'+(v===model.photo)+'"><img src="'+sample(v)+'" alt=""></button>').join('')+'</div>':'<label>Corner radius · <output>'+model.radius+'</output> px<input type="range" name="radius" min="0" max="52" value="'+model.radius+'"></label>'
 host.innerHTML=`<div class="appbar"><strong class="plogo">plai</strong><div>${action('undo','Undo','',!back.length)}${action('redo','Redo','',!ahead.length)}${action('export','Save SVG','primary')}</div></div>
 <div class="studioGrid"><div class="studioPage"><div class="player"><small>${compare?'Original draft':layer+' selected'}</small><div class="playerArt"></div>
 <button data-action="Title" class="hit track" aria-label="Edit title"></button><button data-action="Artwork" class="hit album" aria-label="Change artwork"></button><button data-action="Waveform" class="hit wave" aria-label="Edit waveform"></button>
 <button data-action="play" class="hit play" aria-label="${play?'Pause preview':'Play preview'}"></button></div><input aria-label="Playback position" class="seek" type="range" min="0" max="180" value="${pos}"><div>${action('compare',compare?'Return to edit':'View original')}${action('reset','Reset')}</div><div class="draftTools">${action('saveDraft',savedDraft?'Replace snapshot':'Keep snapshot')}${savedDraft?action('loadDraft','Swap drafts'):''}</div></div>
 <div class="inspector"><h3>Layers</h3><div class="layerList">${['Waveform','Title','Artwork','Frame'].map(t=>action(t,t,t===layer?'chosen':'')).join('')}</div><div class="settings">${fields}</div><small role="status">${notice}</small></div></div>`
 paint()
 })
 }
 function stop(){clearInterval(play);play=null}
 host.onclick=async e=>{
 const a=e.target.closest('button')?.dataset.action
 if(!a)return
 if(a==='saveDraft'){savedDraft={...model};notice='Snapshot kept for this session.';draw();return}
 if(a==='loadDraft'&&savedDraft){const current={...model};change(savedDraft);savedDraft=current;compare=false;notice='Drafts swapped.';draw();return}
 if(a==='export'){
 const m=compare?initial:model
 try{
 cover.src=sample(m.photo);await cover.decode()
 const cv=document.createElement('canvas');cv.width=cover.naturalWidth;cv.height=cover.naturalHeight;cv.getContext('2d').drawImage(cover,0,0)
 download(artSvg(m,cv.toDataURL('image/jpeg',.92)),'image/svg+xml','field-player.svg')
 notice='SVG ready.'
 }catch{notice='Image unavailable. Reopen the page and try again.'}
 }else if(a==='play'){
 if(play)stop()
 else{if(pos===180)pos=0;play=setInterval(()=>{pos++;if(pos>=180){pos=180;stop();draw()}else paint()},1000)}
 }else if(a==='compare')compare=!compare
 else{
 compare=false
 if(a==='undo'&&back.length){ahead.push(model);model=back.pop()}
 else if(a==='redo'&&ahead.length){back.push(model);model=ahead.pop()}
 else if(a==='reset'){stop();pos=102;change(initial);layer='Waveform'}
 else if(a.startsWith('color'))change({color:colors[+a.slice(5)]})
 else if(a.startsWith('photo'))change({photo:+a.slice(5)})
 else layer=a
 }
 draw()
 }
 let previous
 host.oninput=e=>{
 const x=e.target
 if(x.classList.contains('seek')){pos=+x.value;paint();return}
 if(!previous)previous={...model}
 model[x.name]=x.name==='title'?x.value:+x.value
 if(x.type==='range')x.parentNode.querySelector('output').textContent=x.value
 if(compare){compare=false;host.querySelector('[data-action=compare]').textContent='View original';host.querySelector('.player small').textContent=layer+' selected'}
 host.querySelector('[data-action=undo]').disabled=false
 paint()
 }
 host.onchange=()=>{if(previous){back.push(previous);previous=null;ahead=[];host.querySelector('[data-action=redo]').disabled=true}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&play){stop();draw()}})
 draw()
}
demos.trace=host=>{
 const seed=[{p:'Alpine journal',v:['Late afternoon light over the lake.','Early light over an alpine lake, with room above the ridge for a title.']},{p:'City atlas',v:['Street-level view of Chicago from a train window.']},{p:'Type in motion',v:['Set the word sea in two scripts. Let the baselines meet.']}]
 let undo=null,entries=structuredClone(seed),filter='All projects',query='',editing=null,selected=null,status=''
 const projects=['Alpine journal','City atlas','Type in motion']
 try{const saved=JSON.parse(localStorage.getItem('trace.entries.1'));if(Array.isArray(saved)&&saved.every(e=>projects.includes(e.p)&&Array.isArray(e.v)&&e.v.length&&e.v.every(x=>typeof x==='string')))entries=saved}catch{}
 function storeEntries(){try{localStorage.setItem('trace.entries.1',JSON.stringify(entries))}catch{status='Stored until you leave this page.'}}
 document.addEventListener('keydown',e=>{
  if(editing!==null&&e.key==='Escape'){editing=null;draw();host.querySelector('[data-action=new]').focus();return}
  if(editing!==null||!host.contains(document.activeElement)||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,select,textarea,dialog')||document.querySelector('dialog[open]'))return
  const rect=host.getBoundingClientRect()
  if(rect.top>=innerHeight||rect.bottom<75)return
  if(e.key==='/'){e.preventDefault();host.querySelector('input[type=search]').focus()}
  if(e.key==='n'||e.key==='N'){e.preventDefault();editing=-1;draw();host.scrollIntoView({block:'nearest'})}
 })
 const opts=(a,n)=>a.map(x=>'<option '+(n===x?'selected':'')+'>'+x+'</option>').join('')
 document.getElementById('findSample').onclick=()=>{
 if(editing===null){
 query='afternoon';filter='All projects';selected=null
 status=entries.some(e=>e.v.some(v=>/afternoon/i.test(v)))?'Showing matches from all revisions.':'Sample missing. Reset samples to try it again.'
 draw()
 }
 const input=host.querySelector('input[type=search],textarea')
 input.focus({preventScroll:true});host.scrollIntoView({block:'center'})
 }
 function list(){
 host.querySelector('.entries').innerHTML=entries.map((e,i)=>{
 if(filter!=='All projects'&&e.p!==filter)return ''
 const term=query.trim().toLowerCase()
 const matches=t=>t.toLowerCase().includes(term)
 const marked=t=>{
   const start=t.toLowerCase().indexOf(term)
   if(!term||start<0)return esc(t)
   return esc(t.slice(0,start))+'<mark>'+esc(t.slice(start,start+term.length))+'</mark>'+esc(t.slice(start+term.length))
 }
 const old=e.v.findIndex(matches)
 if(!matches(e.p)&&!e.v.some(matches))return ''
 return `<div class="entry"><button data-action="open${i}" aria-expanded="${selected===i}"><b>${marked(e.v.at(-1))}</b>${term&&!matches(e.v.at(-1))&&old>=0?'<span class="found">v'+(old+1)+' · '+marked(e.v[old])+'</span>':''}<small>${e.p}　·　v${e.v.length}${!matches(e.v.at(-1))&&!matches(e.p)?' · earlier match':''}</small></button>${selected===i?'<div class="versions">'+action('edit'+i,'Revise','primary')+action('delete'+i,'Delete')+e.v.slice(0,-1).map((s,j)=>'<div><p>v'+(j+1)+'　'+marked(s)+'</p>'+action('restore'+j,'Restore as new')+'</div>').reverse().join('')+'</div>':''}</div>`
 }).join('')||'<p class="empty">No prompts here. '+action('clear','Clear filters')+'</p>'
 }
 function draw(){
 host.innerHTML=`<div class="appbar"><strong>trace<span>.</span></strong>${action('new','+ Capture prompt','primary')}</div><div class="tracePad">
 ${editing!==null?`<form><h3>${editing<0?'New prompt':'New revision'}</h3><label>Project<select name="project">${opts(projects,entries[editing]?.p||filter)}</select></label><label>Prompt<textarea name="prompt" required maxlength="600" placeholder="Describe the light over the ridge…">${esc(entries[editing]?.v.at(-1)||'')}</textarea></label><button class="primary">Save</button>${action('cancel','Cancel')}</form>`:`<div class="filter"><input type="search" aria-label="Find a prompt" placeholder="Find a prompt or version" value="${esc(query)}"><select aria-label="Filter by project">${opts(['All projects',...projects],filter)}</select></div><div class="entries"></div>`}
 <div class="traceEnd"><span role="status">${esc(status)||'Use sample text only. While focused here, press N to capture or / to search.'}</span>${undo?action('undo','Undo'):''}${action('reset','Reset samples')}</div></div>`
 if(editing===null)list();else host.querySelector('textarea').focus({preventScroll:true})
 }
 host.oninput=e=>{if(e.target.type==='search'){query=e.target.value;list()}if(e.target.name==='prompt')e.target.setCustomValidity('')}
 host.onchange=e=>{if(e.target.matches('.filter select')){filter=e.target.value;selected=null;list()}}
 host.onsubmit=e=>{
 e.preventDefault()
 const field=e.target.elements.prompt,t=field.value.trim(),p=e.target.elements.project.value
 if(!t){field.setCustomValidity('Add a few words first.');field.reportValidity();return}
 undo=null
 if(editing<0){entries.unshift({p,v:[t]});selected=0}else{selected=editing;entries[selected].p=p;entries[selected].v.push(t)}
 filter='All projects';query='';editing=null;status='Saved in '+p+'.';storeEntries();draw()
 }
 host.onclick=e=>{
 const a=e.target.closest('button')?.dataset.action
 if(!a)return
 let i=+a.match(/\d+$/)?.[0]
 status=''
 if(a==='undo'&&undo){entries=undo;undo=null;selected=editing=null;query='';filter='All projects';status='Restored.';storeEntries()}
 if(a==='new')editing=-1
 if(a==='cancel')editing=null
 if(a==='clear'){query='';filter='All projects'}
 if(a.startsWith('open'))selected=selected===i?null:i
 if(a.startsWith('edit'))editing=i
 if(a.startsWith('restore')){undo=null;const v=entries[selected].v;v.push(v[i]);status='Restored as v'+v.length;storeEntries()}
 if(a.startsWith('delete')){undo=structuredClone(entries);entries.splice(i,1);selected=null;status='Entry deleted.';storeEntries()}
 if(a==='reset'){undo=structuredClone(entries);entries=structuredClone(seed);editing=selected=null;query='';filter='All projects';status='Sample workspace restored.';storeEntries()}
 draw()
 if(selected!==null&&editing===null)host.querySelector('[data-action=open'+selected+']')?.focus({preventScroll:true})
 }
 draw()
}
demos.bereal=host=>{
 let step=0,friend=0,photo=0,counter=false,days=0,reason='',mood=''
 let memories=[]
 const friends=['Lea','Sam','Cam'],avatars=[9,10,8],photos=[7,1,2]
 const choose=(items,sel,key)=>items.map((v,i)=>'<button aria-pressed="'+(i===sel)+'" data-action="'+key+i+'">'+v+'</button>').join('')
 function draw(){
 const name=friends[friend],face='<img class="avatar" src="'+sample(avatars[friend])+'" alt="">'
 const views=[
 `<h3>Who do you miss?</h3><p>Pick one friend for a private daily photo.</p><div class="friends">${choose(friends.map((n,i)=>'<img src="'+sample(avatars[i])+'" alt="">'+n),friend,'friend')}</div>${action('invite','Invite '+name,'primary')}`,
 `${face}<h3>Over to ${name}</h3><p>Try the invitation as your friend. Joining is optional.</p>${action('join','Accept the invite','primary')}${action('decline','Pass for now')}`,
 `<h3>Today with ${name}</h3><p>Choose a sample moment.</p><img class="moment" src="${sample(photos[photo])}" alt="Selected daily moment"><div class="frames">${choose(['Lunch','Dusk','Skyline'],photo,'photo')}</div><label><input type="checkbox" ${counter?'checked':''}> Show shared streak</label>${action('post','Share with '+name,'primary')}${action('skip','Skip today')}`,
 `<h3>Waiting for ${name}</h3><p>Your photo stays hidden until you both share. Try your friend’s side.</p>${action('pair','Add a sample reply','primary')}${action('skip','Sit this one out')}`,
 `<h3>Just the two of you</h3><div class="twins"><img src="${sample(photos[photo])}" alt="Your photo"><img src="${sample(memories[0]?.[1]??18)}" alt="A sample photo from ${name}"></div><p>You　 +　${name}${counter?'　·　'+days+' day'+(days===1?'':'s'):''}</p><div class="frames">${['Love this','Miss you'].map(t=>action(t,t,t===mood?'chosen':'')).join('')}</div><p role="status">${mood?'You reacted with “'+mood+'”':''}</p>${action('next','Next day','primary')}`,
 `<h3>${reason==='decline'?'Maybe another time':'A quiet day'}</h3><p>${reason==='decline'?'The invitation is closed. No explanation needed.':'No post today. No reminder sent. Your next prompt is a fresh start.'}</p>${action(reason==='decline'?'reset':'next',reason==='decline'?'Choose another friend':'Try tomorrow','primary')}`
 ]
 restoreFocus(host,()=>host.innerHTML='<div class="phoneApp"><div class="dailyTop">BeReal.<small>Daily Duo</small></div><div class="phoneView" data-step="'+step+'">'+(step===0?'<div class="duoPreview"><img src="'+sample(1)+'" alt=""><img src="'+sample(18)+'" alt=""></div>':'')+views[step]+(step===2&&memories.length?'<details class="albumStrip"><summary>Recent pairs</summary>'+memories.map(([x,y])=>'<div class="twins"><img src="'+sample(x)+'" alt="Your moment"><img src="'+sample(y)+'" alt="Friend’s moment"></div>').join('')+'</details>':'')+'</div>'+action('reset',step>=2&&step<5?'Leave pair':'Start over')+'</div>')
 }
 host.onchange=e=>counter=e.target.checked
 host.onclick=e=>{
 const a=e.target.closest('button')?.dataset.action
 if(!a)return
 if(a.startsWith('friend'))friend=+a.slice(-1)
 if(a.startsWith('photo'))photo=+a.slice(-1)
 if(a==='reset'){memories=[];step=friend=photo=days=0;counter=false;mood=''}
 if(!a.startsWith('friend')&&!a.startsWith('photo')&&!['Miss you','Love this'].includes(a))host.parentElement.scrollTop=0
 if(a==='invite')step=1
 if(a==='join'||a==='next'){step=2;mood=''}
 if(a==='post')step=3
 if(a==='pair'){step=4;days++;memories.unshift([photos[photo],[18,4,15][memories.length%3]]);memories.length=Math.min(3,memories.length)}
 if(a==='decline'||a==='skip'){reason=a;step=5;days=0;photo=0;mood=''}
 if(a==='Love this'||a==='Miss you')mood=a
 draw()
 }
 draw()
}
demos['new-york-post']=host=>{
 const reasons=['Describe something visible in the photo.','Leave out identifying details.','Remove the claim we can’t verify.']
 let note=0,heldText=''
 let tab=0,phase='draft',caption='',liked=false,selected=0
 const topics=[['Give this commute a headline.',4,'Same time tomorrow?'],['What would this bridge say?',1,'I’ve been carrying this town for years.']]
 function draw(){
 const [headline,img,other]=topics[selected],draft=phase==='draft'||phase==='held'
 const reader=draft?`<form><label for="caption">Your caption</label><textarea required maxlength="60" id="caption" placeholder="Give it a little New York attitude…">${esc(caption)}</textarea><output>${caption.length} / 60</output><button class="primary">Send to sample desk</button></form>`:phase==='pending'?'<p>In review. The wall stays unchanged until an editor approves it.</p>'+action('tab1','Review as editor','primary'):action('tab2','See your published sample','primary')
 const editor=phase==='pending'?'<blockquote>'+esc(caption)+'</blockquote><p>Check that the caption fits the picture, respects privacy and makes no unsupported claims.</p>'+action('approve','Approve for wall','primary')+'<label class="deskNote">Revision note<select>'+reasons.map((r,i)=>'<option value="'+i+'">'+r+'</option>').join('')+'</select></label>'+action('hold','Send back with note'):'<p>No entries awaiting review.</p>'+action('tab0','Go to prompt')
 const wall=(phase==='approved'?'<blockquote><small>You · Just now</small>'+esc(caption)+'</blockquote>':'')+'<blockquote><small>WestSide · Sample reader</small>'+other+'</blockquote>'+action('like',liked?'♥ Liked':'♡ Like')+action('tab0','Today’s prompt')
 host.innerHTML=`<div class="phoneApp"><div class="postBrand"><b>NEW YORK POST</b></div><div class="postTabs">${['Reader','Editor','Wall'].map((t,i)=>action('tab'+i,t,tab===i?'chosen':'')).join('')}</div><div class="postBody"><small>STORY CHALLENGE　 /　 SIMULATION</small><h3>${headline}</h3><img src="${sample(img)}" alt="${selected?'Bridge over a city river':'Manhattan traffic at dusk'}"><div role="status">${phase==='held'&&tab===0?'Editor · '+reasons[note]:''}</div>${[reader,editor,wall][tab]}</div>${action('reset','Start another round')}</div>`
 }
 host.oninput=e=>{if(e.target.id!=='caption')return;caption=e.target.value;e.target.setCustomValidity('');host.querySelector('output').textContent=caption.length+' / 60'}
 host.onsubmit=e=>{e.preventDefault();if(phase==='held'&&heldText===caption.trim()){const box=host.querySelector('textarea');box.setCustomValidity('Revise your caption before submitting again.');box.reportValidity();return}if(!caption.trim()){let box=host.querySelector('textarea');box.setCustomValidity('Write a caption first.');box.reportValidity();return}phase='pending';draw();host.parentElement.scrollTop=0}
 host.onclick=e=>{
 const a=e.target.closest('button')?.dataset.action
 if(!a)return
 if(a!=='like')host.parentElement.scrollTop=0
 if(a.startsWith('tab'))tab=+a.slice(-1)
 if(a==='approve'){phase='approved';tab=2}
 if(a==='hold'){note=+host.querySelector('.deskNote select').value;heldText=caption.trim();phase='held';tab=0}
 if(a==='like')liked=!liked
 if(a==='reset'){selected=1-selected;caption='';tab=0;phase='draft';liked=false}
 draw()
 host.querySelector('[data-action=tab'+tab+']').focus({preventScroll:true})
 }
 draw()
}
demos.margin=host=>{
 const questions=[
 ['What should I bring next time?','ماذا أحضر في الموعد القادم؟'],
 ['Who will call me about the results?','من سيتصل بي لإبلاغي بالنتائج؟'],
 ['How can I get a copy of the report?','كيف أحصل على نسخة من التقرير؟'],
 ['Can a family member join the visit?','هل يمكن أن يحضر معي أحد أفراد عائلتي؟'],
 ['Where can I send a follow-up question?','أين يمكنني إرسال سؤال بعد الموعد؟'],
 ['When should we meet again?','متى سيكون موعدنا القادم؟']]
 let ar=0,phase=0,agenda=[0,1,2],answers={},owners={},round=1,bilingual=true
 const tr=(en,arabic)=>ar?arabic:en
 function draw(){
 const digits=n=>n.toLocaleString(ar?'ar-EG':'en-US')
 const states=[tr('Next visit','الموعد القادم'),tr('Waiting','بانتظار الرد'),tr('Answered','تمت الإجابة')]
 const labels=[tr('Prepare','قبل الموعد'),tr('Visit','أثناء الموعد'),tr('Recap','بعد الموعد')]
 const teams=[tr('Choose who follows up','اختر من سيتابع'),tr('Clinic to call','العيادة ستتصل'),tr('I’ll follow up','سأتابع بنفسي')]
 const priorities=agenda.map((id,i)=>`<li><div><small>${i===0?tr('Ask first','السؤال الأول'):tr('Question ','السؤال ')+digits(i+1)}</small><p>${questions[id][ar]}</p>${phase===0&&answers[id]===1?'<small>'+states[1]+' · '+teams[owners[id]||0]+'</small>':''}</div>
 ${phase===0?'<div class="mTools">'+(i?action('first'+id,tr('Ask first','اجعله الأول')):'')+action('remove'+id,tr('Remove','إزالة'))+'</div>':
 '<div class="mTools">'+states.map((s,k)=>'<button data-action="state'+id+k+'" aria-pressed="'+((answers[id]||0)===k)+'">'+s+'</button>').join('')+'</div>'+(answers[id]===1?'<label>'+tr('Next step','الخطوة التالية')+'<select data-owner="'+id+'">'+teams.map((n,k)=>'<option value="'+k+'" '+((owners[id]||0)===k?'selected':'')+'>'+n+'</option>').join('')+'</select></label>':'')}
</li>`).join('')
 const pool=questions.map((q,id)=>agenda.includes(id)?'':action('add'+id,'+　'+q[ar],'addQ',agenda.length===3)).join('')
 const pending=agenda.filter(id=>answers[id]!==2)
 const open=pending.length
 const participant=(id,language)=>[["Clinic to call","العيادة ستتصل"],["I’ll follow up","سأتابع بنفسي"]][owners[id]-1][language]
 function inLanguage(id,k,language){
  const next=k===1&&owners[id]?'<small>'+participant(id,language)+'</small>':''
  return '<span dir="'+(language?'rtl':'ltr')+'" lang="'+(language?'ar':'en')+'">'+questions[id][language]+next+'</span>'
 }
 const summary=phase!==2?'':'<div class="receipt"><div class="slipTop"><b>'+tr(open+' of '+agenda.length+' still open','المتبقي '+digits(open)+' من '+digits(agenda.length))+'</b><label><input type="checkbox" name="dual" '+(bilingual?'checked':'')+'> '+tr('Both languages','باللغتين')+'</label></div>'+
 [1,0,2].map(k=>{
 const items=agenda.filter(id=>(answers[id]||0)===k)
 const other=['Next visit|الموعد القادم','Waiting|بانتظار الرد','Answered|تمت الإجابة'][k].split('|')[1-ar]
 return items.length?'<h4>'+states[k]+(bilingual?' <bdi lang="'+(ar?'en':'ar')+'">'+other+'</bdi>':'')+'</h4>'+items.map(id=>'<div class="twoScripts">'+inLanguage(id,k,ar)+(bilingual?inLanguage(id,k,1-ar):'')+'</div>').join(''):''
 }).join('')+'<div class="endSlip">'+tr('Sample notes only. Nothing sent.','ملاحظات تجريبية فقط. لم يُرسل شيء.')+'</div></div>'
 const instructions=[tr('Keep up to three. Start with what you most want to remember.','اختر ثلاثة أسئلة كحد أقصى. ابدأ بأهم سؤال لك.'),tr('Leave a question for next time, record who will follow up, or mark it answered.','اترك السؤال للموعد القادم، أو حدّد من سيتابع الإجابة، أو سجّله كمُجاب.'),tr('Only open questions carry forward. Nothing was sent to a clinic.','تنتقل الأسئلة المفتوحة فقط. لم يُرسل أي شيء إلى العيادة.')][phase]
 const mainContent=phase===2?summary:'<ol>'+(priorities||'<li>'+tr('Pick a question from the list.','اختر سؤالاً من القائمة.')+'</li>')+'</ol>'
 const titles=[tr('For my next visit','لموعدي القادم'),tr('In the room','أثناء الموعد'),tr('What’s still open?','ماذا بقي للمتابعة؟')]
 host.innerHTML=`<div class="mApp" lang="${ar?'ar':'en'}" dir="${ar?'rtl':'ltr'}"><div class="mHead"><strong dir="ltr"><i class="mLogo"></i> margin</strong>${action('lang',tr('العربية','English')).replace('<button','<button lang="'+(ar?'en':'ar')+'"')}</div>
 <div class="mLayout" data-phase="${phase}"><aside><small>${tr('SAMPLE VISIT','موعد تجريبي')} · ${digits(round)}</small><h3>${titles[phase]}</h3><p>${instructions}</p><div class="mDots" aria-hidden="true">${labels.map((l,i)=>'<span class="'+(i===phase?'live':'')+'">'+l+'</span>').join('')}</div>${phase===0?'<details '+(agenda.length<3?'open':'')+'><summary>'+tr('Question bank','قائمة الأسئلة')+'</summary>'+pool+'</details>':''}</aside>
 <div class="mContent">${mainContent}<div class="mFoot">${phase?action('back',tr('Back','رجوع')):''}${phase===2?action('print',tr('Print recap','طباعة الملخص')):''}${action('advance',[tr('Begin visit','بدء الموعد'),tr('Review visit','مراجعة الموعد'),open?tr('Carry forward ('+open+')','نقل الأسئلة ('+digits(open)+')'):tr('Start fresh','موعد جديد')][phase],'primary',!agenda.length)}</div></div></div>
 <div class="mReset">${action('reset',tr('Reset example','إعادة التجربة'))}<span>${tr('Fictional visit · This page only','موعد افتراضي · في هذه الصفحة فقط')}</span></div></div>`
 }
 host.onchange=e=>{
 if(e.target.hasAttribute('data-owner')){owners[e.target.dataset.owner]=+e.target.value;e.target.setCustomValidity('')}
 if(e.target.name==='dual'){bilingual=e.target.checked;draw();host.querySelector('[name="dual"]').focus({preventScroll:true})}
 }
 host.onclick=e=>{
 const a=e.target.closest('button')?.dataset.action
 if(!a)return
 const id=+a.replace(/\D/g,'')[0]
 if(a==='print'){window.print();return}
 if(a==='lang')ar=1-ar
 if(a==='reset'){agenda=[0,1,2];answers={};owners={};round=1;phase=0;bilingual=true}
 if(a.startsWith('first'))agenda=[id,...agenda.filter(i=>i!==id)]
 if(a.startsWith('remove')){agenda=agenda.filter(i=>i!==id);delete answers[id];delete owners[id]}
 if(a.startsWith('add')&&agenda.length<3)agenda.push(id)
 if(a.startsWith('state')){answers[id]=+a.slice(-1);if(answers[id]!==1)delete owners[id]}
 if(a==='back')phase--
 if(a==='advance'){
 if(phase===1){
  const unassigned=agenda.find(id=>answers[id]===1&&!owners[id])
  if(unassigned!==undefined){
   const select=host.querySelector('[data-owner="'+unassigned+'"]')
   select.setCustomValidity(tr('Who will follow up on this question?', 'من سيتابع هذا السؤال؟'))
   select.focus();select.reportValidity();return
  }
 }
 if(phase===2){agenda=agenda.filter(i=>answers[i]!==2);for(const k of Object.keys(answers))if(answers[k]===2)delete answers[k];round++;phase=0}else phase++}
 draw()
 const focus=host.querySelector('[data-action="'+a+'"]')||host.querySelector('h3')
 focus.tabIndex=focus.matches('button')?0:-1;focus.focus({preventScroll:true})
 if(['advance','back','reset'].includes(a))host.parentElement.scrollTop=0
 }
 draw()
}
