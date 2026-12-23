let batch=[],leftover=[];
function findCodes(raw){
 const parts=raw.toUpperCase().trim().split(/[\s,;|/]+/).filter(Boolean);
 const ids=unique(parts.map(t=>courses[t]?t:all.find(c=>c.at.some(r=>r[1].toUpperCase()===t))?.id||t));
 return {ids:ids.filter(id=>courses[id]),unmatched:ids.filter(id=>!courses[id])};
}
function batchRows(q){
 const found=listCourses(q).filter(c=>!document.querySelector('.intake')||q.trim()||!c.year||c.year===state.grade);
 found.sort((a,b)=>Math.abs(a.year-state.grade)-Math.abs(b.year-state.grade)||b.at.length-a.at.length);
 return found.slice(0,40).map(c=>{
  const on=batch.includes(c.id),saved=state.record[c.id];
  const detail=saved?courseStatus(c.id,state.record):gradeName(c);
  return button(saved?'edit:'+c.id:'toggle:'+c.id,`<span class="optionCode"><code>${c.id}</code><small>${detail}</small></span><b>${e(nameFor(c))}</b>${saved?'<small>Edit</small>':'<span class="checkBox" aria-hidden="true"></span>'}`,'pickrow batchrow','',saved?'':`aria-pressed="${on}" ${batch.length===8&&!on?'disabled':''}`);
 }).join('')||'<p class="meta">No matching course. Try the first five characters of a course code.</p>';
}
function refreshBatch(note=''){
 const raw=$('#addquery').value;
 const many=/[\s,;|/]/.test(raw.trim())&&findCodes(raw).ids.length;
 $('#coursepick').innerHTML=many?button('paste',icon('plus',15)+' Select these codes','soft full'):batchRows(raw);
 $('#batchchips').innerHTML=batch.map(id=>button('toggle:'+id,`<code>${id}</code><span>${e(nameFor(courses[id]))}</span><span aria-hidden="true">×</span>`,'chip','Deselect '+id)).join('');
 $('#batchcount').textContent=batch.length+' / 8 selected';
 $('#batchmsg').textContent=note||(leftover.length?leftover.length+' more code'+(leftover.length===1?'':'s')+' ready. Choose “Save & add more” to continue.':batch.length===8?'Finish now or add another group of courses':'');
 $('[data-act=batchclear]').disabled=!batch.length&&!raw.trim()&&!leftover.length;
 $('#batchmore').disabled=!batch.length;
 const required=!!$('.intake');
 const typed=findCodes(raw).ids.some(id=>!state.record[id]);
 $('#batchdone').disabled=(!batch.length&&!typed);
 $('#batchdone').textContent=required?(state.view==='plan'?'Build my plan':'Explore programs'):batch.length?'Done · '+batch.length:'Done';
 if(required){
  const other=batch.filter(id=>courses[id].year&&courses[id].year!==state.grade);
  const flag=$('#levelcheck'),choice=flag.querySelector('input');
  if(flag.dataset.ids!==other.join(','))choice.checked=false;
  flag.dataset.ids=other.join(',');
  flag.hidden=!other.length;
  flag.querySelector('span').textContent='I am taking or have completed '+other.join(', ')+' this school year, even though the course level differs from Grade '+state.grade+'.';
  if(other.length&&!choice.checked)$('#batchdone').disabled=$('#batchmore').disabled=true;
 }
}
function batchForm(required=false){return `<div class="modalbody batch">
 <p>${required?'Choose at least one course you’re taking or have finished this year. Marks are optional.':'Add up to 8 courses at a time. Separate codes with spaces or commas.'}</p>

 ${searchBox('addquery','Search by name or paste codes')}
 <div class="batchControls">
 <div class="row"><strong id="batchcount" role="status"></strong>${button('batchclear','Clear','textbtn')}</div>
 ${required?choose('Course status','batchstatus',option('current','In progress','current')+option('completed','Completed this year','current')):choose('Status for this batch','batchstatus',option('auto','By grade · edit any course later','auto')+option('completed','Completed','')+option('current','In progress','')+option('planned','Planned',''))}
 </div>
 <small id="batchmsg" role="status"></small>
 ${required?'<label class="another" id="levelcheck" hidden><input type="checkbox"><span></span></label>':''}
 <div class="picker" id="coursepick" aria-label="Course choices"></div>
 <div class="chips" id="batchchips"></div></div>
 <div class="modalfoot"><button type="button" id="batchmore" class="outline" data-act="batchmore">Save & add more</button><button type="button" class="primary" data-act="batchdone" id="batchdone">Done</button></div>`}
function firstStep(s,p){
 return `<div class="result firstStep">
 <div class="goalrow"><div><h2>Grade ${s.grade} courses</h2><div class="goalmeta">${s.view==='plan'?e(p.name)+' · '+e(p.school):'Find programs that match your current subjects'}</div></div>
 ${s.view==='plan'?button('schools',schoolLogo(p),'schoolSwitch','Choose a university'):''}</div>
 <section class="panel intake"><div class="row intakeHead"><h3>Add this year’s courses</h3><span>Required</span></div>${batchForm(true)}</section>
 <p class="meta">Scroll for more courses or add up to 8 at a time. You can add past or planned courses next.</p></div>`;
}
function openBatch(start=[]){
 batch=start.slice(0,8);leftover=start.slice(8);
 show(heading('My courses','Add courses')+batchForm(),'#addquery');
 refreshBatch();
}
function readPaste(){
 const {ids,unmatched}=findCodes($('#addquery').value);
 const added=ids.filter(id=>!state.record[id]&&!batch.includes(id));
 const combined=unique([...batch,...added,...leftover]);
 batch=combined.slice(0,8);leftover=combined.slice(8);
 $('#addquery').value=unmatched.join(', ');
 const message=unmatched.length?'Check these codes · '+unmatched.join(', '):!added.length?'Those courses are already listed.':'';
 refreshBatch(message);
}
function toggleBatch(id){
 const fromList=$('#coursepick').contains(document.activeElement);
 if(batch.includes(id))batch=batch.filter(k=>k!==id);
 else if(batch.length<8&&!state.record[id])batch.push(id);
 if($('#addquery').value.trim()&&batch.includes(id))$('#addquery').value='';
 refreshBatch();
 const option=fromList&&$('#coursepick [data-act="toggle:'+id+'"]');
 if(option)option.focus({preventScroll:true});
 else $('#addquery').focus({preventScroll:true});
}
function saveBatch(more){
 const text=$('#addquery').value.trim();
 if(text&&findCodes(text).ids.length){readPaste();if($('#addquery').value.trim())return}
 if(!batch.length){refreshBatch('Select at least one course.');return}
 const required=!!$('.intake'),mode=$('[data-field=batchstatus]').value;
 if(required&&!$('#levelcheck').hidden&&!$('#levelcheck input').checked){$('#levelcheck input').focus();return}
 for(const id of batch){
  const year=courses[id].year;
  const status=mode==='auto'?(year>state.grade?'planned':year&&year<state.grade?'completed':'current'):mode;
  state.record[id]={status,mark:'',year:required||mode==='current'?state.grade:year||state.grade};
 }
 const count=batch.length,remaining=leftover;
 batch=[];leftover=[];state.open='';dismiss();render(false);
 if(more){openBatch(remaining);dialog.querySelector('[data-field=batchstatus]').value=required?'auto':mode}
 else if(required){$('.result')?.scrollIntoView({block:'start'})}
 else if(count)toast(count+' course'+(count===1?'':'s')+' added');
}
document.addEventListener('change',ev=>{if(ev.target.closest('#levelcheck'))refreshBatch()});
document.addEventListener('keydown',ev=>{
 if(ev.target.id==='addquery'&&ev.key==='Enter'){
  ev.preventDefault();readPaste();
 }
});
document.addEventListener('paste',ev=>{
 if(ev.target.id!=='addquery')return;
 const value=ev.clipboardData?.getData('text')||'';
 if(findCodes(value).ids.length>=2){ev.preventDefault();ev.target.value=value;readPaste()}
});
