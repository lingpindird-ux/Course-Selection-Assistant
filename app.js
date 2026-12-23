'use strict';
// No storage, analytics or requests for student data.
const makeFilters=()=>({q:'',year:'',subject:'',school:'',type:'',limit:20});
function fresh(){
 return {view:'plan',grade:10,target:11,cohort:'',program:'wcs',record:{},choices:{},answers:['','',''],yearAnswers:{},previousElectives:{},open:'',filters:makeFilters(),predField:'',more:false};
}
let state=fresh(),toastTimer;
const dialog=$('#dialog');
all.forEach(c=>c.search=[c.id,c.name,c.subject,...c.at.map(r=>r[1]+' '+r[2])].join(' ').toLowerCase());
const chosen=()=>programs.find(p=>p.id===state.program)||programs[0];
function render(restore=true){
 const focus=document.activeElement,act=focus?.dataset?.act,field=focus?.dataset?.field;
 const s=state,p=chosen();
 const needsCourses=s.view!=='overview'&&!currentStudies(s).length;
 const draft=$('.intake [data-field=batchstatus]')?.value;
 const query=$('.intake #addquery')?.value;
 renderHeader(s);
 $('#main').innerHTML=pageHead(s,p)+(s.view==='overview'?overview(s):`<div class="layout">${sidebar(s,p)}${needsCourses?firstStep(s,p):s.view==='plan'?planContent(s,p):predictContent(s)}</div>`);
 if(needsCourses){
  if(draft&&s.grade===Number($('#main').dataset.lastGrade)){
   $('.intake [data-field=batchstatus]').value=draft;
   $('.intake #addquery').value=query||'';
  }
  refreshBatch();
 }
 $('#main').dataset.lastGrade=String(s.grade);
 if(restore&&(act||field)){
  const target=act?'[data-act="'+CSS.escape(act)+'"]':'[data-field="'+field+'"]';
  document.querySelector(target)?.focus({preventScroll:true});
 }
}
function toast(message){
 clearTimeout(toastTimer);$('#notice').textContent=message;$('#notice').classList.add('show');
 toastTimer=setTimeout(()=>$('#notice').classList.remove('show'),3100);
}
function show(html,selector='button'){
 dialog.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 dialog.querySelector(selector)?.focus({preventScroll:true});
}
function dismiss(){
 if(dialog.querySelector('.batch')){batch=[];leftover=[]}
 dialog.close();dialog.innerHTML='';
}
function go(v){
 clearTimeout(toastTimer);
 $('#notice').classList.remove('show');
 $('#notice').replaceChildren();
 state.view=v;state.open='';state.more=false;render(false);window.scrollTo({top:0,behavior:'instant'});
}
function chooseProgram(id){
 state.program=id;state.choices={};state.pins={};state.skips={};state.previousElectives={};state.open='';state.target=Math.min(12,state.grade+1);state.answers=state.yearAnswers[state.target]||['','',''];
}
function programOptions(u,id){
 return programs.filter(x=>x.u===u).map(x=>option(x.id,programName(x),id)).join('');
}
function newProfile(){
 const p=chosen();
 show(heading('My plan','Start your own plan')+`<form id="start"><div class="modalbody"><p>Choose your current grade. You can change your goal later.</p>
 ${choose('Current grade','newGrade',yearOptions(state.grade))}${choose('Grade 9 start year (optional)','newYear',cohortOptions(state.cohort))}
 ${choose('Where would you like to start?','startView',option('plan','I have a program in mind','plan')+option('predict','Help me explore programs','plan')+option('overview','Browse all courses','plan'))}
 <div id="startgoal">${choose('University','newSchool',Object.entries(campusList).map(([u,v])=>option(u,v[0],p.u)).join(''))}${choose('Program','newProgram',programOptions(p.u,p.id))}</div>
 ${infoBox('You can skip all marks. Refreshing or leaving the site clears your entries.')}</div>
 <div class="modalfoot">${button('close','Cancel','outline')}<button class="primary" type="submit">Continue ${icon('forward',17)}</button></div></form>`);
}
function records(){
 const s=state;
 show(heading('Your profile','My courses')+`<div class="modalbody"><p>Select a course to edit its year, status or mark</p>
 ${Object.keys(s.record).length?`<div class="picker">${Object.entries(s.record).map(([id,r])=>button('edit:'+id,`<code>${id}</code><span><b>${e(nameFor(courses[id]))}</b><small>${courseStatus(id,s.record)} · Grade ${entryYear(id,r,s)}${hasMark(r)?' · '+r.mark+'%':''}</small></span>${icon('pen',16)}`,'pickrow')).join('')}</div>`:infoBox('No courses added. You can enter them in any order.')}
 ${button('add',icon('plus',17)+' Add courses','outline full')}</div>`+footButtons());
}
function picker(){if(!currentStudies(state).length){dismiss();if(state.view==='overview')go('plan');$('#addquery')?.focus();return}openBatch()}
function editCourse(id){
 const c=courses[id];if(!c)return;
 const current=state.record[id],status=current?.status||(c.year>state.grade?'planned':c.year&&c.year<state.grade?'completed':'current');
 show(heading(id+'  /  '+gradeName(c),nameFor(c))+`<form id="editcourse" data-id="${id}">
 <div class="modalbody"><p>${e(c.desc)}</p>
 ${choose('Course status','status',[['completed','Completed'],['current','In progress'],['planned','Planned']].map(x=>option(x[0],x[1],status)).join(''))}
 ${choose('School year for this course','entryyear',yearOptions(current?.year||(status==='planned'&&state.view==='plan'?state.target:c.year||state.grade)))}
 <label class="field" id="scorefield" ${status==='planned'?'hidden':''}><span>Mark (%) <span class="muted">Optional</span></span>
 <input id="mark" type="number" autocomplete="off" inputmode="decimal" min="0" max="100" step="0.1" value="${e(current?.mark??'')}" placeholder="0–100" ${status==='planned'?'disabled':''}></label>
 <p class="meta">Prerequisites · ${preText(c)}</p>
 ${!current?'<label class="another"><input type="checkbox" id="addmore"> Add another course after this one</label>':''}
 </div><div class="modalfoot">${current?button('remove:'+id,icon('trash',16)+' Remove','danger'):button('add','Back to search','outline')}
 <button type="submit" class="primary">${current?'Save changes':'Add course'}</button></div></form>`,'select');
}
function quiz(){
 const suggested=recommendations(state,chosen()).rows.filter(r=>r.origin==='predicted'||r.origin==='interest');
 const replace=unique([...suggested.map(r=>r.id),...(state.rejected?.[state.target]||[])]);
 const q=['What would you like to try?','Which problem would you most enjoy solving?','How would you spend a free afternoon?'];
 const answers=[Object.values(tags).map(t=>t.label),['Debug a program','Test a mechanism','Explain a disease','Plan a budget','Design a poster','Investigate a social issue'],['Make a game','Build a model','Explore a lab','Pitch a product','Edit a video','Interview people']];
 show(heading('Electives','Explore your interests')+`<form id="quiz"><div class="modalbody"><p>Answer at least one question to update your Grade ${state.target} electives. Your required courses and saved choices will stay the same.</p>${q.map((name,i)=>`<fieldset><legend>${i+1}. ${name}</legend><div class="quizgrid">${Object.keys(tags).map((key,j)=>`<label><input type="radio" name="answer${i}" value="${key}" ${state.answers[i]===key?'checked':''}>${answers[i][j]}</label>`).join('')}</div></fieldset>`).join('')}</div>
 <details class="replaceList"><summary>Electives to leave out (optional)</summary>
 ${replace.map(id=>`<label><input type="checkbox" name="omit" value="${id}" ${state.rejected?.[state.target]?.includes(id)?'checked':''}><span>${id} · ${e(nameFor(courses[id]))}</span></label>`).join('')}</details>
 <p class="quizError" role="alert" hidden>Choose at least one interest</p>
 <div class="modalfoot">${state.answers.some(Boolean)?button('unquiz','Restore predictions','outline'):button('close','Cancel','outline')}<button type="submit" class="primary">Update electives</button></div></form>`);
}
function info(kind){
 const sections={
  help:['Coursepath','How it works',`<h3>1. Set your starting point</h3><p>Select your grade. Enter at least one course you are taking or have completed this school year. You can add earlier and planned courses after that. Marks are optional.</p>
  <h3>2. Choose a goal or explore</h3><p>In My plan, select a university and program. Predict suggests directions based on subject connections, weighting completed courses more than ongoing courses. Entered marks can refine the order. Planned courses do not influence these suggestions.</p>
  <h3>3. Review the next year</h3><p>Open any row for prerequisites and school listings. Add a course as planned, change your interests or continue a year at a time. The plan aims for eight credits, including courses already scheduled in that year. Predicted electives use this year’s courses and your chosen program. Expand a row to see the connection. If the suggestions don’t fit, take the interest quiz. Interest match identifies an elective related to your answers. Your choice marks a manual swap. School periods and available sections must be confirmed locally.</p>
  <h3>4. Check before applying</h3><p>Grade 12 review compares your entries with subject and grade requirements. A listed course may still need to be passed. The six-course estimate uses the entered marks, not early-offer formulas, special circumstances or repeat-course policies. Confirm conditions with the university.</p>
  ${infoBox('Nothing is saved after you refresh or leave. This independent planning tool is not affiliated with YRDSB or the universities.')}${button('sources','Sources & coverage '+icon('right',15),'textbtn')}`],
  sources:['Reference guide','Sources & coverage',`<p>Checked ${sourceDate} for Fall 2027 planning. Current rules may change before your application year. Dates describe the data review, not a guarantee of availability.</p>
  <h3>Ontario courses</h3><p>${board.entries.toLocaleString('en-CA')} school listings from ${board.schools.length} public directories are organized into ${all.length} course entries. Local codes, combinations and program-specific sections may differ. Non-credit and administrative entries appear separately.</p>
  <p>The catalogue combines standard Ontario codes with school listings. Individual school calendars may refer to different academic years. The directory snapshot was collected in December 2026. The applicable offering year and seat availability could not be confirmed for every section. Prerequisites use a representative listing for each base code, with common pathways checked against board guides. Verify alternate pathways, substitutes, school-specific sections and availability in your own calendar.</p>
  <div class="sourcegrid">${link(sources.district,'YRDSB school directories')}${link(sources.guide,'Board course selection')}${link(sources.province,'Ontario course codes')}${link(sources.courses,'Course prerequisites')}${link(sources.ossd,'OSSD graduation rules')}${link(sources.english,'Grade 11 English')}</div>
  <h3>University programs</h3><p>${programs.length} selected programs and entry pathways at eight universities for students following the English-language Ontario diploma route. Individual program links are included in My plan. Check alternate language credits, interviews, personal profiles, English proficiency tests and special admission conditions directly with the university.</p>
  <p>Application counts, places and enrolment are different measures. Where comparable applicant data or cutoffs are unavailable, no rank or chance of admission is inferred.</p>
  <div class="sourcegrid">${link('https://ouinfo.ca/programs/','Ontario Universities’ Info')}${link(sources.waterloo,'Waterloo averages')}${link(sources.toronto,'U of T campuses')}${link(sources.applicants,'U of T applicant counts')}${link(sources.mcgill,'McGill Ontario guide')}${link(sources.ubc,'UBC prerequisites')}${link(sources.ubcON,'UBC Ontario equivalents')}${link(sources.ubcEval,'UBC grade review')}</div>
  <p class="meta">Contains information licensed under the ${link('https://www.ontario.ca/page/open-government-licence-ontario','Open Government Licence – Ontario')}. Coursepath is an independent student planning aid.</p><h3>University logos</h3><p>Trademarks belong to the respective universities. Used to identify program providers. No affiliation or endorsement is implied.</p><div class="sourcegrid">${Object.entries(schoolLogos).map(([u,a])=>link(a.url,campusList[u][0])).join('')}</div>`],
  ossd:['Ontario diploma','OSSD requirements',`<p>Your first Grade 9 school year determines which credit rules apply. All standard paths below require 30 credits.</p>
  <h3>Fall 2023 or earlier</h3><p>Normally 18 compulsory credits and 12 electives, including three group credits.</p>
  <h3>Fall 2024 onward</h3><p>17 compulsory credits and 13 electives. These include a Grade 9 or 10 technology credit and a separate STEM group credit.</p>
  <h3>Fall 2025 onward</h3><p>Also check the financial literacy requirement in Grade 10 Career Studies. The required module mark is 70%, subject to provincial exceptions.</p>
  <h3>Other requirements</h3><p>Check literacy, 40 community involvement hours and online learning requirements (normally two credits unless exempt or opted out). This tool does not certify graduation. Review your transcript and any substitutions with guidance.</p>
  ${link(sources.ossd,'Read the complete YRDSB requirements')}`]
 };
 const [over,title,content]=sections[kind];
 show(heading(over,title)+'<div class="modalbody prose">'+content+'</div>'+footButtons());
}
function special(){
 show(heading('Course overview','Other school listings')+`<div class="modalbody"><p>Non-credit, placement, alternative and administrative codes from school calendars are listed here for reference. Verify credits with the school. Some entries represent packages with credits. Ask for the underlying course codes before including them in your plan.</p>
 ${searchBox('specialquery','Search a school or local code')}<div id="speciallist" class="picker">${otherList('')}</div></div>`+footButtons());
}
function otherList(q){
 const rows=board.other.filter(([i,k,t])=>(board.schools[i][0]+k+t).toLowerCase().includes(q.toLowerCase()));
 return rows.map(([i,k,t,y,cr])=>`<div class="pickrow"><span><b>${e(k)} · ${e(t)}</b><small>${link(board.schools[i][1],board.schools[i][0])} · Grade ${e(y)} · ${e(cr)||'0'} credit(s) listed</small></span></div>`).join('')||'No matches.';
}
document.addEventListener('click',event=>{
 const btn=event.target.closest('[data-act]');if(!btn)return;
 const [action,key,sub]=btn.dataset.act.split(':'),s=state;
 switch(action){
 case 'nav':return go(key);
 case 'schools':return schoolMenu();
 case 'university':chooseProgram(programs.find(p=>p.u===key).id);dismiss();render(false);return;
 case 'help':case 'ossd':case 'sources':return info(action);
 case 'local':return special();
 case 'close':return dismiss();
 case 'own':return newProfile();
 case 'reset':
  
  return show(heading('Privacy','Clear this plan?')+'<div class="modalbody"><p>All courses, marks, goals and interest answers will be cleared. You can start again with a blank profile.</p></div><div class="modalfoot">'+button('close','Keep plan','outline')+button('confirmreset','Clear plan','primary')+'</div>');
 case 'confirmreset':dismiss();batch=[];leftover=[];state=fresh();go('plan');return newProfile();
 case 'toggleRecords':btn.setAttribute('aria-expanded',String(btn.getAttribute('aria-expanded')!=='true'));return;
 case 'records':return records();
 case 'add':return picker();
 case 'toggle':return toggleBatch(key);
 case 'batchclear':batch=[];leftover=[];$('#addquery').value='';refreshBatch();$('#addquery').focus();return;
 case 'paste':return readPaste();
 case 'batchdone':return saveBatch(false);
 case 'batchmore':return saveBatch(true);
 case 'exchange':return swapMenu(key);
 case 'replace':{
  const year=s.target;
  s.pins??={};s.skips??={};
  s.pins[year]=[...(s.pins[year]||[]).filter(k=>k!==key),sub];
  s.skips[year]=[...(s.skips[year]||[]).filter(k=>k!==sub),key];
  s.open='';dismiss();render(false);toast(key+' replaced with '+sub);return;
 }
 case 'auto':s.pins={};s.skips={};s.choices={};s.open='';break;
 case 'edit':return editCourse(key);
 case 'remove':delete s.record[key];dismiss();render(false);toast(key+' removed');return;
 case 'quiz':if(currentStudies(s).length)return quiz();return;
 case 'unquiz':s.answers=['','',''];delete s.previousElectives[s.target];delete s.yearAnswers[s.target];delete s.rejected?.[s.target];s.open='';dismiss();render(false);toast('Course-based predictions restored');return;
 case 'expand':s.open=s.open===key?'':key;break;
 case 'course':return courseDetailAndShow(key);
 case 'swap':s.choices[key]=sub;s.open=recommendations(s,chosen()).rows.find(r=>String(r.rule)===key)?.id||'';break;
 case 'next':case 'previous':
  s.target=Math.min(12,Math.max(Math.min(s.grade+1,12),s.target+(action==='next'?1:-1)));s.answers=s.yearAnswers[s.target]||['','',''];s.open='';render(false);$('.result').scrollIntoView({block:'start'});return;
 case 'pick':chooseProgram(key);go('plan');return;
 case 'more':s.more=!s.more;break;
 case 'clearfilters':s.filters=makeFilters();break;
 case 'showmore':s.filters.limit+=30;$('#list').innerHTML=renderList(s);return;
 }
 render();
});
function courseDetailAndShow(key){show(courseDetail(courses[key],state))}
document.addEventListener('input',event=>{
 const el=event.target;
 if(el.id==='query'){state.filters.q=el.value;state.filters.limit=20;$('#list').innerHTML=renderList(state)}
 if(el.id==='addquery')refreshBatch();
 if(el.id==='specialquery')$('#speciallist').innerHTML=otherList(el.value);
});
document.addEventListener('change',event=>{
 const el=event.target,field=el.dataset.field,v=el.value,s=state;if(!field)return;
 if(field==='status'){
  const year=dialog.querySelector('[data-field=entryyear]');
  if(v==='current')year.value=s.grade;
  else if(v==='planned')year.value=s.target;
  else year.value=Math.min(courses[el.form.dataset.id].year||s.grade,s.grade);
  $('#scorefield').hidden=v==='planned';$('#mark').disabled=v==='planned';return}
 if(field==='startView'){$('#startgoal').hidden=v!=='plan';return}
 if(field==='newSchool'){$('[data-field=newProgram]').innerHTML=programOptions(v,'');return}
 if(el.closest('dialog'))return;
 if(field==='grade'){batch=[];leftover=[];s.grade=+v;s.target=Math.min(12,s.grade+1);s.open='';s.pins={};s.skips={};s.choices={};s.answers=['','',''];s.yearAnswers={};s.previousElectives={};s.rejected={}}
 else if(field==='cohort')s.cohort=v;
 else if(field==='university')chooseProgram(programs.find(p=>p.u===v).id);
 else if(field==='program')chooseProgram(v);
 else if(field==='predField'){s.predField=v;s.more=false}
 else{s.filters[field]=v;s.filters.limit=20}
 render();
});
document.addEventListener('submit',event=>{
 event.preventDefault();
 const form=event.target;
 if(form.id==='start'){
  const v=form.querySelector('[data-field=startView]').value;
  state=fresh();batch=[];leftover=[];
  state.program=form.querySelector('[data-field=newProgram]').value;
  state.grade=+form.querySelector('[data-field=newGrade]').value;state.target=Math.min(12,state.grade+1);state.cohort=form.querySelector('[data-field=newYear]').value;
  dismiss();go(v);return;
 }
 if(form.id==='editcourse'){
  const id=form.dataset.id,status=form.querySelector('select').value,mark=status==='planned'?'':$('#mark').value;
  const again=$('#addmore')?.checked;
  state.record[id]={status,mark,year:+form.querySelector('[data-field=entryyear]').value};state.open='';dismiss();render(false);
  if(again)picker();else toast(id+' · '+courseStatus(id,state.record));return;
 }
 if(form.id==='quiz'){
  const fields=new FormData(form),answers=[0,1,2].map(n=>fields.get('answer'+n)||'');
  if(!answers.some(Boolean)){const message=form.querySelector('.quizError');message.hidden=false;message.scrollIntoView({block:'nearest'});return}
  const y=state.target,prior=recommendations(state,chosen()).rows.filter(x=>x.origin==='predicted'||x.origin==='interest').map(x=>x.id);
  state.previousElectives[y]=prior;
  state.rejected??={};
  state.rejected[y]=fields.getAll('omit');
  state.answers=answers;state.yearAnswers[y]=answers;state.open='';dismiss();render(false);
  const updated=recommendations(state,chosen()).rows.filter(r=>r.origin==='interest');
  toast(updated.some(r=>!prior.includes(r.id))?'New interest matches added':updated.length?'Electives updated for your interests':'No direct interest match available. Check your prerequisites or try another interest.');
  $('.electiveIntro')?.scrollIntoView({block:'nearest'});
 }
});
dialog.addEventListener('cancel',ev=>{ev.preventDefault();dismiss()});
dialog.addEventListener('click',ev=>{
 if(ev.target!==dialog)return;
 const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dismiss();
});
window.addEventListener('pageshow',ev=>{if(ev.persisted){dismiss();state=fresh();render(false)}});
window.addEventListener('pagehide',()=>{batch=[];leftover=[];state=fresh();dismiss();clearTimeout(toastTimer);$('#notice').replaceChildren();$('#main').replaceChildren()});
matchMedia('(max-width: 520px)').addEventListener('change',()=>{
 const el=$('.side [data-field=university]');
 if(el)el.innerHTML=universityOptions(chosen());
});
render(false);
