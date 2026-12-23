function courseRow(x,s,p,rec){
 const c=courses[x.id],open=s.open===x.id,logged=x.role==='listed';
 const extra=logged&&s.record[x.id].status==='completed'?null:verifyPath(c.id,rec);
 const choices=p.groups[x.rule]||[];
 const occupied=choices.length?preferred(p,s).filter((k,i)=>i!==x.rule):[];
 const alternatives=choiceOptions(choices,p,interestOrder({answers:[]},p)).filter(k=>courses[k]&&k!==(x.option||x.id)&&!occupied.includes(k)&&(!languageCodes.includes(k)||choices[0]==='OTHER4U'));
 const detail=extra?`<span class="checknote">${icon(extra.type==='pending'?'info':'warn',14)}${e(extra.text)}</span>`:'';
 const mini=extra?`<span class="preflag" title="${e(extra.text)}">${icon(extra.type==='pending'?'info':'warn',15)}<span>${extra.type==='pending'?'Conditional':'Check prerequisite'}</span></span>`:'';
 return `<article class="course ${x.origin||x.role} ${open?'opened':''}">
 ${button('expand:'+c.id,tile(c)+`<span class="coursebody"><span class="ctitle"><code>${c.id}</code><b>${e(nameFor(c))}</b>${c.credits!==1?'<small>'+c.credits+' credit</small>':''}</span>${mini}</span>`+small(x.label,x.origin||x.role)+icon('down',16),'coursetop','',`aria-expanded="${open}"`)}
 ${open?`<div class="courseinner"><b>${e(x.reason)}</b>${detail}<p>${e(c.desc)}</p><p><strong>Prerequisites</strong> &nbsp; ${preText(c)}</p>
 ${alternatives.length?`<div class="chips"><span class="meta">Other accepted choices</span>${alternatives.map(k=>button('swap:'+x.rule+':'+k,k,'chip',titleOf(k))).join('')}</div>`:''}
 <div class="inline">${button('edit:'+c.id,icon(logged?'pen':'plus',15)+(logged?' Edit course':' Add to my courses'),'soft')}${x.role==='elective'?button('exchange:'+c.id,icon('refresh',15)+' Swap elective','outline'):''}${button('course:'+c.id,'Details '+icon('right',14),'textbtn')}</div></div>`:''}
 </article>`;
}
function swapMenu(id){
 const plan=recommendations(state,chosen());
 show(heading('Swap '+id,'Choose another elective')+`<div class="modalbody"><p>Check prerequisites before you switch</p><div class="picker">${plan.additional.filter(x=>x.id!=='MCV4U'||plan.rows.some(r=>r.id==='MHF4U')||hasCourse(state.record,'MHF4U')).map(x=>{
 const c=courses[x.id],check=verifyPath(x.id,plan.record);
 return button('replace:'+id+':'+x.id,`<code>${x.id}</code><span><b>${e(nameFor(c))}</b><small>${e(check?.text||x.reason)}</small></span>${icon('refresh',17)}`,'pickrow');
 }).join('')||'<p>No other options in this set. Add another course from Course overview.</p>'}</div></div>`+footButtons('close','Cancel'));
}
function schoolMenu(){
 show(heading('My plan','Choose a university')+`<div class="modalbody"><div class="uniGrid">${Object.entries(campusList).map(([u,[school]])=>button('university:'+u,schoolLogo({u,school})+`<span>${e(school)}</span><small>${programs.filter(p=>p.u===u).length} programs</small>`,'schoolChoice')).join('')}</div></div>`);
}
function admissionPanel(s,p){
 const full=admission(p,s.record), graded=admission(p,s.record,true), isBC=p.u==='b';
 const score=graded.average,avgLabel=score===null?(isBC?'Holistic review':p.reviewOnly?'Individual review':'Not enough marks'):score.toFixed(1)+'%';
 const difference=score!==null&&p.min?score-p.min:null;
 const campus=p.u==='t'&&p.field===cs?link(sources.toronto,'Campus requirements'):p.u==='b'?link(sources.ubcON,'Ontario equivalents'):p.u==='w'?link(sources.waterloo,'Average calculation'):'';
 const matched=full.matches.filter(Boolean).length;
 const issues=full.matches.map((k,i)=>{
  const group=p.groups[i];
  const min=p.each||(group.some(id=>languageCodes.includes(id))&&p.langMin)||p.floors?.[k||group[0]];
  const below=k&&min&&hasMark(s.record[k])&&markOf(s.record[k])<min;
  let what=labels[group[0]]&&['OUTSIDE','OTHER4U'].includes(group[0])?labels[group[0]]:group.every(x=>languageCodes.includes(x))?(group.length===1?'English · ':'Language · ')+group.join(' or '):group.join(' or ');
  return `<div class="req"><span><b>${e(what)}</b>${k?' <span class="meta">'+k+ (hasMark(s.record[k])?' · '+s.record[k].mark+'%':'')+'</span>':''}${min?'<span class="floor">Minimum '+min+'%</span>':''}</span>${small(below?'Below minimum':k?courseStatus(k,s.record):'Not listed',below||!k?'alert':s.record[k].status==='completed'?'good':'path')}</div>`;
 }).join('');
 const count=full.selected.length;
 return `<section class="panel review"><div class="row"><h3>${icon('target',21)} Admission check</h3>${button('records','Edit courses '+icon('pen',15),'textbtn')}</div>
 <p class="muted">${e(p.school)} · ${e(programName(p))} · Fall 2027</p>
 <div class="figures"><div><span>${p.min?'Published minimum':isBC?'Review method':'Reference range'}</span><b>${p.min?p.min+'%':e(p.range)}</b></div>
 <div><span>${isBC?'Grade 11 & 12':p.reviewOnly?'Review method':p.avgCount===5?'Five-course estimate':'Your six-course estimate'}</span><b>${isBC?'Individual review':avgLabel}</b></div></div>
 ${difference!==null?infoBox((Math.abs(difference)<.0001?'At the published minimum.':Math.abs(difference).toFixed(1)+' percentage points '+(difference>0?'above':'below')+' the minimum.')+' Admission is not guaranteed.',difference<0?'alert':''):''}
 ${!p.min&&!isBC?'<p class="meta">'+(p.u==='g'?'Typical grades from recent admission cycles.':p.u==='q'?'Queen’s reports the previous September’s competitive range.':p.range==='Not specified'?'The university guide lists required courses without a competitive range.':'Planning reference only. The published range may change each year.')+'</p>':''}
 <div class="row reqtitle"><b>Subject requirements</b><span class="meta">${matched} of ${p.groups.length} listed</span></div>${issues}
 ${!isBC?`<div class="req"><b>Eligible Grade 12 U/M courses</b>${small(count+' of 6 listed',count===6?'good':'alert')}</div>`:''}
 ${!isBC&&count<6?'<p class="meta">Add '+(6-count)+' more eligible credit'+(count===5?'':'s')+', including any missing subjects above. Each course counts once.</p>':''}
 ${p.combined?`<div class="req"><b>Required ${p.id==='orc'?'math':'math & science'} average · ${p.combined}% minimum</b>${small(graded.mathAvg===null?'Pending':graded.mathAvg.toFixed(1)+'%',graded.mathAvg===null?'':graded.mathAvg<p.combined?'alert':'good')}</div>`:''}
 ${!p.each&&!p.langMin&&!p.floors?'<p class="meta">No separate minimum per course is specified in this program summary.</p>':''}
 ${!isBC&&score!==null?`<p class="meta">Based on ${graded.counted.map(k=>k+' ('+s.record[k].mark+'%)').join(', ')}. Includes entered current marks. Missing marks are excluded.</p>`:''}
 ${!isBC&&!p.reviewOnly&&score===null&&p.avgCount!==5?'<p class="meta">Add six eligible marks including all prerequisite subjects for a planning estimate. Planned courses have no marks. Marks are optional.</p>':''}
 ${p.avgCount===5&&score===null?'<p class="meta">Enter marks for all five engineering prerequisites for an estimate.</p>':''}
 ${p.reviewOnly?'<p class="meta">Engineering applications receive individual review. Check the required subjects and online profile directly.</p>':''}
 ${p.u==='g'?'<p class="meta">McGill allows up to two 4M credits and restricts technology and physical education credits. Review its rules for exceptions.</p>':''}
 ${isBC?'<p class="meta">UBC looks at Grade 11 and 12 courses and more than a six-course average. No single cutoff is assumed.</p>':''}
 <p class="note">${e(p.note)}</p>
 ${p.applicants?`<p class="meta">${e(p.applicants)} ${link(sources.applicants,'Enrolment report, p. 14')}</p>`:'<p class="meta">Comparable applicant counts were unavailable for this entry.</p>'}
 <p class="meta">A listed course may still need to be passed. Ranges are guidance only. This is not an admission decision.</p>
 <div class="inline links">${link(p.source,'Program requirements')}${campus}${p.u==='q'?link(sources.queenGrades,'Competitive averages')+(p.avgCount?link(sources.queenAverage,'Offer conditions'):''):p.rangeSource?link(p.rangeSource,'Grade range'):''}</div></section>`;
}
function reminders(s){
 let list=[],year=s.target;
 const taken=re=>Object.keys(s.record).some(k=>re.test(k)&&hasCourse(s.record,k));
 if(!s.cohort)list.push('Add your Grade 9 start year to see which OSSD rules apply.');
 else{
  list.push(+s.cohort>=2024?'Your cohort needs 17 compulsory and 13 optional credits.':'Your cohort normally needs 18 compulsory and 12 optional credits.');
  if(+s.cohort>=2024&&!taken(/^T..[12]/))list.push('Confirm a Grade 9 or 10 technology credit and the separate STEM group credit.');
  if(+s.cohort>=2025)list.push('Check the financial literacy requirement in Career Studies.');
 }
 if(!taken(/^A|^NAC1/))list.push('Check your arts credit.');
 if(!taken(/^F/))list.push('Check your French credit or an approved alternative.');
 if(!taken(/^P/))list.push('Check your health and physical education credit.');
 return `<details class="panel reminders"><summary>${icon('cap',20)} Diploma reminders ${icon('down',16)}</summary><ul>${list.map(t=>'<li>'+e(t)+'</li>').join('')}</ul><p class="meta">Based on the courses you entered. This is not a full graduation audit.</p>${button('ossd','See OSSD requirements '+icon('right',15),'textbtn')}</details>`;
}
function planContent(s,p){
 const plan=recommendations(s,p),{rows,warnings,credits,record}=plan;
 const last=s.target===12,summary=last?admission(p,s.record):null;
 const level=s.grade===12?'Grade 12 review':'Grade '+s.target+' recommendations';
 const filled=creditSum(plan.logged),over=credits>8;
 const electives=rows.filter(x=>x.role==='elective');
 const answered=s.answers.some(Boolean);
 const head=`<div class="electiveIntro"><div><strong>Electives</strong>
 <p>${answered?'Interest matches use your answers. Predictions use your courses and program.':'Based on your Grade '+s.grade+' courses and '+e(p.name)}</p></div>
 ${button('quiz',answered?'Change interests':'Take the interest quiz','textbtn')}</div>`;
 const actions=!!(s.pins?.[s.target]?.length||Object.keys(s.choices).length);
 return `<div class="result">
 <div class="goalrow"><div><h2>${level}</h2><div class="goalmeta">${e(p.name)} · ${e(p.u==='t'?p.campus:p.school)}</div></div>
 ${button('schools',schoolLogo(p),'schoolSwitch','Choose a university')}</div>
 ${s.target>s.grade+1?`<div class="row backyear">${button('previous',icon('back',15)+' Grade '+(s.target-1),'textbtn')}<small>Assumes you pass the earlier courses</small></div>`:''}
 ${last?`<details class="panel audit" ${s.grade===12?'open':''}><summary>${icon('target',19)}Admission check<span class="meta">${summary.matches.filter(Boolean).length} / ${p.groups.length} subjects listed</span>${icon('down',16)}</summary>${admissionPanel(s,p)}</details>`:''}
 ${over?infoBox('Your record and required subjects total '+credits+' credits. Keep the requirements below and ask guidance about moving a course or taking a summer credit.','alert'):credits<8?infoBox('There is room for '+(8-credits)+' more credit(s). Check half-credit or other local options with your school.','alert'):''}
 ${warnings.map(w=>infoBox(e(w.text)+' '+button('edit:'+w.id,'Review '+w.id,'textbtn'),'alert')).join('')}
 <div class="panel courselist schedule">
 <div class="row schedulehead"><strong>${credits} ${credits===1?'credit':'credits'}${filled?' · '+filled+' entered':''}</strong>${actions?button('auto','Reset suggestions','textbtn'):'<span class="meta">Grade '+s.target+'</span>'}</div>
 ${rows.map(x=>(x===electives[0]?head:'')+courseRow(x,s,p,record)).join('')}</div>
 <div class="continue"><span class="meta">${icon('info',15)} Open a course to see why it fits and what you need first</span>${!last?button('next','Continue to Grade '+(s.target+1)+icon('forward',17),'primary'):button('records','Review my courses '+icon('right',15),'outline')}</div>
 ${reminders(s)}
 <div class="row bottomlinks">${link(p.source,'Admission requirements')}${button('sources','Fall 2027 planning guide '+icon('info',15),'textbtn')}</div></div>`;
}
function predictContent(s){
 const data=rankings(s),top=data.filter(d=>!s.predField||d.p.field===s.predField);
 if(!data.some(x=>x.score))return `<section class="panel empty">${icon('compass',34)}<h2>Find a starting point</h2><p>Add completed or current courses first. You can skip every mark.</p>${button('add','Add courses','primary')}</section>`;
 const marks=Object.values(s.record).filter(hasMark).length;
 return `<div class="result"><h2>Programs to explore</h2>
 <p class="muted">Ranked by how closely your courses match each program. ${marks?'Your marks have a small effect on the order. ':''}This list doesn’t predict admission.</p>
 ${data[0].score<=3||data.every(d=>d.score===data[0].score)?infoBox('These are mostly common subjects. Several pathways may fit equally well. Add electives for more specific suggestions.'):''}
 ${choose('Field of study','predField',option('','All fields',s.predField)+unique(programs.map(x=>x.field)).map(v=>option(v,v,s.predField)).join(''))}
 <div class="resultsgrid">${top.slice(0,s.more?top.length:6).map(({p,matches})=>`<article class="panel match"><div class="row matchheader">${schoolLogo(p)}<span class="campusName">${e(p.campus)} campus</span></div>
 <h3>${e(p.name)}</h3>
 <div class="meta">${e(p.school)}${p.field!==p.name?' · '+e(p.field):''}</div>
 ${matches.length?`<details class="connections"><summary><span>Related courses</span><span class="matchCodes">${matches.slice(0,4).map(k=>'<code>'+e(k)+'</code>').join('')}</span></summary>
 ${matches.slice(0,4).map(k=>`<div><code>${e(k)}</code>${e(titleOf(k))}</div>`).join('')}</details>`:'<p class="meta">No matching courses in your list</p>'}
 <div class="matchfoot"><span class="meta">${p.min?'Minimum '+p.min+'%':p.u==='b'?p.range:'Guide · '+p.range}</span>${button('pick:'+p.id,'View plan '+icon('forward',15),'soft','Plan for '+programName(p)+' at '+p.school)}</div></article>`).join('')}</div>
 ${top.length>6?button('more',s.more?'Show fewer programs':'See all '+top.length+' programs','outline full'):''}</div>`;
}
function listCourses(query='',grade='',subject='',type='',school=''){
 const q=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return all.filter(c=>(!grade||(c.year?c.year===+grade:c.at.some(a=>a[3].includes(grade)||a[3]==='9-12'||a[3]==='10-12'&&+grade>=10)))&&(!subject||c.subject===subject)&&(!type||kind(c)===type)&&(school===''||c.at.some(a=>a[0]===+school))&&q.every(t=>c.search.includes(t)));
}
function renderList(s){
 const f=s.filters,items=listCourses(f.q,f.year,f.subject,f.type,f.school);
 return `<div class="row countrow"><strong>${items.length} course${items.length===1?'':'s'}</strong>${button('clearfilters','Clear filters','textbtn')}</div>
 <div class="directory panel">${items.slice(0,f.limit).map(c=>button('course:'+c.id,tile(c)+`<span class="coursebody"><span class="ctitle"><code>${c.id}</code><b>${e(c.name)}</b></span><span class="reason">${e(c.desc)}</span><span class="meta">${e(gradeName(c))} · ${e(c.subject)} · ${schoolCount(c)} school${schoolCount(c)===1?'':'s'}</span></span>`+small(s.record[c.id]?courseStatus(c.id,s.record):kind(c),s.record[c.id]?'good':'')+icon('right',17),'coursetop')).join('')||'<div class="empty"><h3>No matching courses</h3><p>Try another code or clear the filters</p></div>'}</div>
 ${items.length>f.limit?button('showmore','Show more courses '+icon('down',16),'outline full loadmore'):''}`;
}
function overview(s){
 const f=s.filters;
 const opts=(arr,label,val)=>option('',label,val)+arr.map(t=>option(t,t,val)).join('');
 return `<section class="filters panel">
 ${searchBox('query','Search by name, subject or code',f.q)}
 <div class="filtersgrid">${choose('Grade','year',option('','All grades',f.year)+yearOptions(f.year))}
 ${choose('Subject','subject',opts(unique(all.map(c=>c.subject)).sort(),'All subjects',f.subject))}
 ${choose('Credit type','type',opts(['Core credit','Credit option','Elective'],'All types',f.type))}
 ${choose('School directory','school',option('','All '+board.schools.length+' directories',f.school)+board.schools.map(([name],i)=>option(i,name,f.school)).join(''))}</div>
 <p class="meta">Listings are from December 2026. Confirm availability with your school. Credit types show possible OSSD uses, including electives that may count for a group credit. Open a course for prerequisites and school listings.</p></section>
 <div id="list">${renderList(s)}</div>
 <div class="bottomlinks row">${button('local','School-specific & non-credit listings','textbtn')}${link(sources.district,'Check your school')}</div>`;
}
