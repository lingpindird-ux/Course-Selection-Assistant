const all=board.all, courses=Object.fromEntries(all.map(c=>[c.id,c]));
const labels={OTHER4U:'One more Grade 12 U course',OUTSIDE:'Another 4U/M outside math, science and technology',EAE4U:'English (French-language schools)',FRA4U:'Français'};
const titleOf=id=>courses[id]?.name||labels[id]||id;
const unique=x=>[...new Set(x)];
const gradeName=c=>c.year?'Grade '+c.year:c.id.startsWith('COOP')?'Grades 11–12':'By level';
const hasMark=r=>!!r && r.status!=='planned' && r.mark!=='' && r.mark!=null && Number.isFinite(+r.mark);
const markOf=r=>hasMark(r)?+r.mark:null;
const languageCodes=['ENG4U','EAE4U','FRA4U','EWC4U','ETS4U'];
const gradeEligible=id=>/^[A-Z]{3}[4D][UM]$/.test(id);
const coreEligible=(id,p)=>gradeEligible(id)&&(p.u!=='g'||(!id.startsWith('T')||['TDJ4M','TEJ4M','TGJ4M','THJ4M','TPJ4M'].includes(id))&&(!id.startsWith('P')||id==='PSK4U'));
const hasCourse=(record,id)=>!!record[id]&&!(record[id].status==='completed'&&hasMark(record[id])&&+record[id].mark<50);
function kind(c){
 const id=c.id;
 if(/^(ENL1|ENG[124]|NBE3|ENG3|MTH1|MPM2|MFM2|MAT[12]|SNC[12]|CGC1|CHC2|CHV2|GLC2)/.test(id))return 'Core credit';
 if(/^(A|P|F|M[ACDEH]|M[AB]|T..[12]|ESL|ELD|NAC1|OLC)/.test(id))return 'Credit option';
 return 'Elective';
}
const tags={
 code:{label:'Build an app',icon:'code',courses:['ICD2O','ICS3U','ICS4U'],extra:['TEJ2O','TEJ3M','TEJ4M']},
 motion:{label:'Design a robot',icon:'atom',courses:['TDJ2O','SPH3U','SPH4U'],extra:['TAS2O','TEJ3M','TEJ4M']},
 bio:{label:'Study health',icon:'heart',courses:['HFN2O','SBI3U','SBI4U'],extra:['PPL2O','SCH3U','PSK4U']},
 trade:{label:'Start a business',icon:'case',courses:['BEP2O','BAF3M','BAT4M'],extra:['BEP2O','BMI3C','BOH4M']},
 create:{label:'Create a film',icon:'pen',courses:['ASM2O','TGJ3M','TGJ4M'],extra:['AVI2O','AVI3M','AVI4M']},
 human:{label:'Explore society',icon:'globe',courses:['ADA2O','HSP3U','HSB4U'],extra:['PPL2O','CLU3M','CLN4U']}
};
const fieldChoice={[cs]:'code',[eng]:'motion',[health]:'bio',[bus]:'trade',[arts]:'human',[math]:'motion'};
Object.assign(fieldChoice,{[env]:'bio',[social]:'human',[edu]:'human',[design]:'create'});
function interestOrder(s,p){
 const answer=s.answers.filter(Boolean),d=fieldChoice[p.field];
 const ranked=unique([...answer,d,...Object.keys(tags)]);
 return ranked.sort((a,b)=>answer.filter(k=>k===b).length-answer.filter(k=>k===a).length);
}
function subjectMatch(id,p){
 const prefix=id.slice(0,3),group=id[0];
 const key=fieldChoice[p.field];
 let score=0;
 if(p.groups.some(g=>g.includes(id)||g.some(k=>courses[k]?.pre.includes(id))))score=2;
 if(id===p.fav||courses[p.fav]?.pre.includes(id)&&courses[p.fav].pre.length<=3)score+=5;
 if(id[0]==='M'&&p.groups.some(g=>g.some(k=>k.startsWith('M'))))score+=1;
 if((key==='code'&&/^(ICS|ICD|TEJ)/.test(prefix))||(key==='trade'&&group==='B')||(key==='bio'&&/^(SBI|SCH|PSK|TPJ|HFA)/.test(prefix))||(key==='human'&&/^(H|C|A|L|F)/.test(group))||(p.field===eng&&/^(SPH|TEJ|TAS|TDJ|TER)/.test(prefix)))score+=5;
 if(p.field===math&&group==='M')score+=3;
 if(p.field===design&&/^(A|TGJ|TDJ)/.test(prefix))score+=6;
 if(p.field===env&&/^(SES|SVN|CG)/.test(prefix))score+=6;
 if(p.field===edu&&/^(H|GPP)/.test(prefix))score+=3;
 if(p.field===math&&/^(SES|SVN|CG)|^SNC/.test(prefix)&&/Climate|Environment/.test(p.name))score+=5;
 if(/^(ENL1|ENG[12]|NBE3|ENG3|SNC[12]|MPM2|MTH1|MFM2|CGC1|CHC2|CHV2|GLC2|FSF1|PPL1)/.test(id))return .25;
 if(/^[E]|^NBE/.test(id))score=Math.min(0.6,score);
 return score;
}
function rankings(s){
 const data=Object.entries(s.record).filter(([id,r])=>r.status!=='planned'&&hasCourse(s.record,id));
 return programs.map(p=>{
  const matches=data.map(([id,r])=>{
   const base=subjectMatch(id,p);
   return [id,(base||.05)*(r.status==='completed'?1:.85)*(hasMark(r)?(.80+Number(r.mark)*.003):1)];
  }).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  return {p,matches:matches.filter(([id])=>subjectMatch(id,p)>0).map(v=>v[0]),score:matches.reduce((n,v)=>n+v[1],0)};
 }).sort((a,b)=>b.score-a.score);
}
function eligibleChoices(g,p,record){
 if(g[0]==='OTHER4U')return Object.keys(record).filter(k=>gradeEligible(k)&&k.endsWith('U'));
 if(g[0]==='OUTSIDE')return Object.keys(record).filter(k=>gradeEligible(k)&&!/^[MSTI]/.test(k));
 return g;
}
// Assign each subject to at most one entry rule, including any distinct "one of" slots.
function admission(p,record,graded=false){
 const candidates=p.groups.map(g=>eligibleChoices(g,p,record).filter(k=>hasCourse(record,k)&&(!graded||hasMark(record[k]))));
 let best,bestScore=-Infinity;
 function visit(i,list,score){
  if(i===candidates.length){if(score>bestScore){bestScore=score;best=list}return}
  for(const k of candidates[i])if(!list.includes(k)){
   const floor=p.each||p.floors?.[k]||(languageCodes.includes(k)&&p.langMin)||0;
   const failed=hasMark(record[k])&&markOf(record[k])<floor;
   visit(i+1,[...list,k],score+100000-i*800+(failed?-400:0)+(markOf(record[k])||0)+(record[k].status==='completed'?2:0));
  }
  visit(i+1,[...list,null],score);
 }
 visit(0,[],0);
 const valid=Object.keys(record).filter(k=>hasCourse(record,k)&&coreEligible(k,p)&&(!graded||hasMark(record[k]))).sort((a,b)=>(markOf(record[b])??-1)-(markOf(record[a])??-1));
 const selected=best.filter(k=>k&&valid.includes(k));
 for(const k of valid){
  if(selected.length>=6)break;
  if(selected.includes(k))continue;
  if(p.u==='g'&&k.endsWith('M')&&selected.filter(x=>x.endsWith('M')).length>=2)continue;
  if(p.id==='qc'&&k.endsWith('M')&&selected.filter(x=>x.endsWith('M')&&courses[x].subject===courses[k].subject).length>=2)continue;
  selected.push(k);
 }
 const mean=keys=>keys.reduce((v,k)=>v+markOf(record[k]),0)/keys.length;
 const counted=selected.slice(0,p.avgCount||6);
 const average=p.u!=='b'&&!p.reviewOnly&&best.every(Boolean)&&counted.length===(p.avgCount||6)&&counted.every(k=>hasMark(record[k]))?mean(counted):null;
 const needed=best.filter(k=>k&&/^(M|S)/.test(k));
 const mathAvg=p.combined&&needed.length===p.groups.length-1&&needed.every(k=>hasMark(record[k]))?mean(needed):null;
 return {matches:best,selected,counted,average,mathAvg};
}
function preferred(p,s){
 const record=s.record,assigned=admission(p,record).matches;
 const seen=new Set(assigned.filter(Boolean));
 // The quiz only ranks electives. It must not select a different subject for an entry rule.
 const order=interestOrder({answers:[]},p);
 return p.groups.map((group,i)=>{
  if(assigned[i])return assigned[i];
  const options=choiceOptions(group,p,order).filter(k=>courses[k]&&!seen.has(k));
  if(s.target===12)options.sort((a,b)=>Number(courses[b].year===12)-Number(courses[a].year===12));
  const forced=s.choices[i],ready=k=>courses[k].pre.some(x=>hasCourse(record,x));
  const id=options.includes(forced)?forced:options.find(ready)||options[0]||group[0];
  seen.add(id);return id;
 });
}
function choiceOptions(group,p,order){
 if(group[0]==='OUTSIDE')return ['HSB4U','HHS4U','BOH4M','CLN4U','CIA4U','BAT4M'];
 if(group[0]==='OTHER4U'){
  const picks=order.flatMap(k=>[tags[k].courses[2],tags[k].extra[2]]);
  return unique([...picks,p.fav,'ICS4U','MDM4U','SCH4U','HSB4U','SBI4U','SPH4U','EWC4U']).filter(k=>courses[k]&&k.endsWith('U'));
 }
 return group;
}
function verifyPath(id,record){
 const c=courses[id];if(!c)return null;
 if(!c.pre.length)return null;
 const present=c.pre.filter(x=>hasCourse(record,x));
 if(present.some(k=>record[k].status==='completed'))return null;
 if(present.length)return {type:'pending',text:'First pass '+present[0]+(id==='MCV4U'?' or take the two courses together.':'.')};
 if(id==='MCV4U')return {type:'pending',text:'Take MHF4U before or alongside this course.'};
 if(id==='MHF4U'&&hasCourse(record,'MCF3M'))return {type:'check',text:'Pass MCT4C first. Check with guidance that both courses fit before graduation.'};
 if(id==='MCR3U'&&hasCourse(record,'MFM2P'))return {type:'check',text:'Confirm MPM2D or discuss the MCF3M → MCT4C route with guidance.'};
 if(c.pre.length===1)return {type:'check',text:'Check that you have passed '+c.pre[0]+'. Ask guidance about completing it first.'};
 return {type:'check',text:'Confirm '+c.pre.slice(0,4).join(' or ')+(c.pre.length>4?' or another approved prerequisite':'')+'.'};
}
function prerequisite(id,s){
 const options=courses[id]?.pre||[];
 return options.find(x=>hasCourse(s.record,x))||
 (id==='MHF4U'&&hasCourse(s.record,'MCF3M')?'MCT4C':null)||
 (options.includes('NBE3U')?'NBE3U':null)||
 options.find(x=>courses[x]&&courses[x].year>0&&!/^ESL|^ELD/.test(x));
}
function keyCourses(s,p){
 const target=s.target, existing=s.record, rows=[], warnings=[],selected=preferred(p,s);
 const labelsByType={entry:'Admission',path:'Prerequisite',core:'OSSD',elective:'Elective',bridge:'Bridge',choice:'Course option'};
 function addRow(id,role,reason,meta={}){
  if(!courses[id]||hasCourse(existing,id))return;
  const old=rows.find(x=>x.id===id);
  if(old){
   if(meta.rule!=null&&old.role==='path'){old.role=role;old.reason=reason;old.label=labelsByType[role];Object.assign(old,meta)}
   return;
  }
  rows.push({id,role,reason,label:labelsByType[role],...meta});
 }
 function walk(id,reason,role='entry',meta={},trail=[]){
  const course=courses[id];
  if(!course||trail.includes(id))return;
  if(hasCourse(existing,id)){
   if(existing[id].status==='completed')return;
   const check=verifyPath(id,existing);
   if(check&&course.year<=target&&!warnings.some(w=>w.key===id)){
    const missing=prerequisite(id,s);
    warnings.push({key:id,id:missing||id,text:id+' is '+courseStatus(id,existing).toLowerCase()+'. '+check.text});
   }
   if(existing[id].status==='current')return;
  }
  const next=prerequisite(id,s);
  if(course.year>target){
   if(next)walk(next,'Keeps '+id+' available for your '+(course.year?'Grade '+course.year:'future')+' plan.','path',meta,[...trail,id]);
   return;
  }
  if(course.year<target&&course.year<=s.grade){
   if(!warnings.some(w=>w.id===id))warnings.push({id,text:'Check your record for '+id+'. If missing, ask guidance about a make-up course.'});
   if(meta.rule!=null&&role!=='path')addRow(id,'bridge','Earlier required subject. Confirm credit or arrange a make-up. It does not count toward your senior U/M total.',meta);
   return;
  }
  if(next&&!hasCourse(existing,next)&&courses[next]?.year===target){
   walk(next,id==='MCV4U'?'Take before or with MCV4U.':next==='MCT4C'?'Pass before MHF4U. This 4C credit cannot count toward the six 4U/M courses.':'Complete this before '+id+'.',next==='MCT4C'?'bridge':'path',{},[...trail,id]);
  }
  addRow(id,role,reason,meta);
 }
 if(target===10){
  for(const [id,reason] of [['MPM2D','Prepares you for Grade 11 Functions.'],['ENG2D','Leads to university-preparation English.'],['SNC2D','Keeps senior biology, chemistry and physics open.'],['CHC2D','Fulfils the Canadian history credit.'],['CHV2O','Half-credit in citizenship and government.'],['GLC2O','Half-credit for career and education planning.']]){
   if(id==='CHC2D'&&['CHC2P','CHC2L'].some(k=>hasCourse(existing,k)))continue;
   addRow(id,'core',reason);
  }
  if(+s.cohort>=2024&&!Object.keys(existing).some(k=>/^T..[12]/.test(k)&&hasCourse(existing,k)))addRow('TAS2O','core','One option for your Grade 9 or 10 technology credit.');
 }
 if(target===11){
  const seniorMath=selected.some(k=>['MHF4U','MCV4U'].includes(k));
  if(!['MCR3U','MCF3M','MBF3C','MEL3E','MCT4C','MHF4U','MCV4U','MDM4U'].some(k=>hasCourse(existing,k))||seniorMath&&!['MCF3M','MCT4C','MHF4U','MCV4U'].some(k=>hasCourse(existing,k))){
   if(hasCourse(existing,'MFM2P')&&!hasCourse(existing,'MPM2D')){
    addRow('MCF3M','path','A route from MFM2P through MCT4C to Advanced Functions.');
   }else addRow('MCR3U',seniorMath?'path':'core',seniorMath?'Leads to Advanced Functions and Calculus and Vectors.':'One way to earn your senior mathematics credit.');
  }
  if(!['NBE3U','ENG3U'].some(k=>hasCourse(existing,k)))addRow('NBE3U','core','YRDSB English credit leading to ENG4U.');
 }
 if(target>=11){
  selected.forEach((id,i)=>{
   const group=p.groups[i],choice=group[0]==='OTHER4U'||group[0]==='OUTSIDE'||group.length>1&&!group.every(k=>languageCodes.includes(k));
   if(target===11&&['OTHER4U','OUTSIDE'].includes(group[0]))return;
   if(target===11&&((hasCourse(existing,'MFM2P')&&!hasCourse(existing,'MPM2D'))||hasCourse(existing,'MCF3M'))&&['MHF4U','MCV4U','MDM4U'].includes(id))return;
   const why=group[0]==='OTHER4U'?'One option for the additional 4U slot.':group[0]==='OUTSIDE'?'An option outside math, science and technology.':choice?'One of the accepted subjects for this requirement.':languageCodes.includes(id)?'Fulfils the senior language requirement.':'Required for '+p.name+'.';
   walk(id,why,choice?'choice':'entry',{rule:i,option:id});
  });
 }
 return {rows,warnings};
}
function courseStatus(id,record){
 const r=record[id];
 if(!r)return 'Not listed';
 if(!hasCourse(record,id))return 'Check credit';
 return {completed:'Completed',current:'In progress',planned:'Planned'}[r.status];
}
