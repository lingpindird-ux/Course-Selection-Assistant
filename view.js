const $=s=>document.querySelector(s);
const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escapeHTML;
const svgPaths={
 home:'M3 4h6l3 2h9v14H3z M7 10h10M7 15h7',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16.5 7.5l-3 6-6 3 3-6z',
 book:'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8Q12 12.4 12 14M12 17h.01',
 down:'M6 9l6 6 6-6',right:'M9 5l7 7-7 7',forward:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 plus:'M12 5v14M5 12h14',x:'M6 6l12 12M6 18 18 6',check:'M4 12l5 5L20 6',
 cap:'M2 9l10-5 10 5-10 5zM6 11v6q6 4 12 0v-6M22 9v7',
 school:'M2 9l10-6 10 6H2zM3 21h18M5 18h14M6 12v5m4-5v5m4-5v5m4-5v5',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15.3 15.3 21 21',
 lock:'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2M8 10V7a4 4 0 1 1 8 0v3M12 14v3',
 refresh:'M3 11a9 9 0 1 1 2 7M3 5v6h6',
 settings:'M3 6h10m4 0h4M3 12h3m4 0h11M3 18h10m4 0h4M13 4h4v4h-4zM6 10h4v4H6zM13 16h4v4h-4z',
 math:'M3 3v18h18M5 16C13 16 11 5 21 5M6 7h4M8 5v4',
 code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 science:'M9 3h6M10 3v7l-6 9a1.5 1.5 0 0 0 1.5 2h13a1.5 1.5 0 0 0 1.5-2l-6-9V3M8 14h8M10 17h.1M14 18h.1',
 atom:'M4 4C9-1 25 15 20 20S-1 9 4 4ZM4 20C-1 15 15-1 20 4S9 25 4 20ZM12 12h.1',
 heart:'M2 9C2 3 9 2 12 7c3-5 10-4 10 2 0 5-6 10-10 12C8 19 2 14 2 9zM6 12h3l1-3 3 6 2-3h3',
 case:'M4 7h16a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2M8 7V4h8v3M2 11q10 5 20 0M12 12v3',
 pen:'M3 21l1-5L17 3l4 4L8 20zM14 6l4 4M13 21h8',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20z',
 star:'M9 3l2.3 6.7L18 12l-6.7 2.3L9 21l-2.3-6.7L1 12l5.7-2.3zM19 2v6M16 5h6',
 ext:'M13 4h7v7m0-7L10 14M10 5H4v15h15v-6',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.01',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
 warn:'M12 3l10 18H2zM12 9v5M12 17h.01',
 trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z',
 target:'M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4L21 3M17 3v4h4',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'
};
const courseIcon=name=>`<svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${svgPaths[name]||svgPaths.book}"/></svg>`;
function icon(name){return name==='x'?'×':''}
function tile(c){
 const k=c.id[0],t=c.id.startsWith('NBE')?'book':({M:'math',P:'heart',I:'code',T:'settings',B:'case',S:'science',H:'globe',C:'globe',A:'pen',F:'book'})[k]||'book';
 return `<span class="tile">${courseIcon(t)}</span>`;
}
const link=(url,label)=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)} ${icon('ext',13)}</a>`;
const option=(v,label,current)=>`<option value="${e(v)}" ${String(v)===String(current)?'selected':''}>${e(label)}</option>`;
const choose=(title,field,opts,cls='')=>`<label class="field ${cls}"><span>${title}</span><span class="select"><select data-field="${field}">${opts}</select>${icon('down',16)}</span></label>`;
function button(action,html,cls='soft',label='',extra=''){
 return `<button type="button" data-act="${e(action)}" class="${cls}" ${label?'aria-label="'+e(label)+'"':''} ${extra}>${html}</button>`;
}
const small=(label,style='')=>`<span class="badge ${style}">${e(label)}</span>`;
const nameFor=c=>c.id.startsWith('NBE')?'English · Indigenous Voices':c.id==='ICS3U'?'Introduction to Computer Science':c.name;
const schoolLogo=(p,cls='')=>`<img class="uniLogo ${cls}" alt="${e(p.school)} logo" src="${schoolLogos[p.u].src}">`;
const programName=p=>p.u==='t'?p.name+' · '+p.campus:p.name;
const labelCode=k=>e(k)+' · '+e(titleOf(k));
const schoolCount=c=>new Set(c.at.map(x=>x[0])).size;
function infoBox(text,cls=''){return `<div class="callout ${cls}">${icon(cls==='alert'?'warn':'info',17)}<div>${text}</div></div>`}
const heading=(k,t)=>`<div class="modalhead"><div><div class="over">${e(k)}</div><h2 id="dialogTitle">${e(t)}</h2></div>${button('close','Close','circle','Close dialog')}</div>`;
const footButtons=(a='close',t='Done')=>`<div class="modalfoot">${button(a,t,'primary')}</div>`;
function preText(c){
 if(c.id==='MCV4U')return 'MHF4U before or at the same time.';
 let s=c.pre.length?(c.pre.length>1?'One of ':'')+c.pre.map(k=>e(k)).join(', ')+'.':'';
 return (s+' '+e(c.hint)).trim()||'None listed for the sampled course.';
}
function searchBox(id,label,value=''){
 return `<label class="search">${icon('search',19)}<input type="search" autocomplete="off" id="${id}" aria-label="${e(label)}" placeholder="${e(label)}" value="${e(value)}"></label>`;
}
const yearOptions=y=>[9,10,11,12].map(i=>option(i,'Grade '+i,y)).join('');
function cohortOptions(y){
 return option('','Not sure / skip',y)+[2026,2025,2024,2023].map(i=>option(i,i===2023?'2023 or earlier':i+'–'+String(i+1).slice(2),y)).join('');
}
function recordChips(s){
 const ids=Object.keys(s.record);
 if(!ids.length)return '<p class="meta">Add the courses you already have.</p>';
 return `<div class="myList" id="myCourses">${ids.map(k=>{
 const r=s.record[k];
 return button('edit:'+k,`<code class="courseId">${k}</code><span class="recordTitle">${e(nameFor(courses[k]))}</span><span class="recordState">${courseStatus(k,s.record)} · Grade ${entryYear(k,r,s)}</span>${hasMark(r)?'<strong class="myMark">'+e(r.mark)+'%</strong>':''}`,'myCourse',k+' '+titleOf(k)+', '+courseStatus(k,s.record)+(hasMark(r)?', '+r.mark+'%':'')+' — edit');
 }).join('')}</div>`;
}
function universityOptions(p){
 const short={w:'Waterloo',t:'U of T',m:'McMaster',o:'uOttawa',g:'McGill',b:'UBC',q:'Queen’s',x:'Western'};
 return Object.entries(campusList).map(([k,v])=>option(k,matchMedia('(max-width: 520px)').matches?short[k]:v[0],p.u)).join('');
}
function sidebar(s,p){
 const isPlan=s.view==='plan',ready=currentStudies(s).length>0;
 const entry=universityOptions(p),count=Object.keys(s.record).length;
 const recordTitle=`My courses <span class="meta">(${count})</span>`;
 const listOpen=count<=2||$('.recordToggle')?.getAttribute('aria-expanded')==='true'&&$('.recordToggle')?.dataset.count===String(count);
 const progs=programs.filter(x=>x.u===p.u).map(a=>option(a.id,programName(a),p.id)).join('');
 return `<aside class="side panel">
 <div class="profileTitle"><strong>Your profile</strong><span>YRDSB · OSSD</span></div>
 <div class="sidebody">
 ${choose('Current grade','grade',yearOptions(s.grade))}
 ${isPlan?choose('University','university',entry)+choose('Program','program',progs)+`<div class="meta campus">${icon('school',15)}${e(p.campus)} campus</div>`:''}
 ${count?`<section class="records" aria-label="My courses">
 <div class="recordHead"><strong>${recordTitle}</strong>
 ${button('toggleRecords',recordTitle,'recordToggle','','aria-controls="myCourses" aria-expanded="'+listOpen+'" data-count="'+count+'"')}
 ${button('records','Edit','textbtn','Edit my courses')}</div>
 ${recordChips(s)}
 ${ready?`${button('add','Add courses','outline full')}<span class="meta">Up to 8 at a time · Marks optional</span>`:''}
 </section>`:''}
 <details class="extras" ${s.cohort?'open':''}><summary>Grade 9 start year ${s.cohort?'· '+s.cohort:'(optional)'} ${icon('down',15)}</summary>${choose('First year of Grade 9','cohort',cohortOptions(s.cohort))}<p class="meta">Only used for diploma reminders</p></details>
 </div>
 </aside>`;
}
function pageHead(s,p){
 const catalog=s.view==='overview',predict=s.view==='predict';
 const title=catalog?'Course overview':predict?'Predict':'My plan';
 return `<div class="pagehead"><h1>${title}</h1>
 ${catalog?button('sources',icon('book',16)+' Data sources','outline'):`<div class="actions">${Object.keys(s.record).length||batch.length?button('reset','Start over','outline'):''}</div>`}</div>`;
}
function renderHeader(s){
 $('#top').innerHTML=`<div class="topwrap">${button('nav:plan','Coursepath','brand','Coursepath home')}
 <nav aria-label="Main">${[['plan','home','My plan'],['predict','compass','Predict'],['overview','book','Course overview']].map(([id,ic,t])=>button('nav:'+id,icon(ic,18)+t,'navitem','',s.view===id?'aria-current="page"':'')).join('')}</nav>
 ${button('help','How it works','help','How it works')}</div>`;
 $('#foot').innerHTML=`<span>${icon('lock',15)} Entries stay in this tab until you refresh or leave</span><div>${button('sources','Sources & coverage','textbtn')}${button('ossd','OSSD requirements','textbtn')}</div>`;
}
function courseDetail(c,s){
 const rows=c.at.map(([i,code,name,grade])=>`<tr><td>${link(board.schools[i][1],board.schools[i][0])}</td><td>${e(code)}</td><td>${e(name)}</td></tr>`).join('');
 return heading(c.id+'  /  '+gradeName(c),c.name)+`<div class="modalbody">
 <div class="chips">${small(c.subject)}${small(kind(c))}${small(c.credits+' credit'+(c.credits>1?'s':''))}</div>
 <p>${e(c.desc)}</p><h3>Prerequisites</h3><p>${preText(c)}</p>
 ${c.source?`<p class="meta">Sampled at ${e(c.source)}. Course variants and placement rules may differ by school.</p>`:''}
 ${verifyPath(c.id,s.record)?infoBox(e(verifyPath(c.id,s.record).text)):''}
 <details class="sections"><summary>Listed by ${schoolCount(c)} school director${schoolCount(c)===1?'y':'ies'} ${icon('down')}</summary>
 <p class="meta">These listings do not guarantee a seat or a class next year. Confirm any specialized sections with guidance.</p>
 <table><thead><tr><th>School</th><th>Code</th><th>Local title</th></tr></thead><tbody>${rows}</tbody></table></details>
 </div>`+footButtons('edit:'+c.id,s.record[c.id]?'Edit my course':'Add to my courses');
}
