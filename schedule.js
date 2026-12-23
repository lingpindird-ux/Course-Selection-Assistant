// Ordered course pools by programme area. Interest, prior study and readiness adjust the order below.
const pools={
 [cs]:['ICD2O TEJ2O TDJ2O BEP2O TGJ2O','ICS3U TEJ3M SPH3U TDJ3M SCH3U BAF3M TGJ3M TER3M','ICS4U MDM4U TEJ4M SPH4U TER4M SCH4U CIA4U BOH4M'],
 [eng]:['TDJ2O TEJ2O ICD2O TAS2O TTJ2O','SPH3U SCH3U TDJ3M TEJ3M ICS3U TER3M SBI3U TMJ3M','SPH4U SCH4U TDJ4M TEJ4M ICS4U MDM4U TER4M SES4U'],
 [health]:['HFN2O TPJ2O PPL2O PAF2O HIF2O','SBI3U SCH3U HSP3U TPJ3M SPH3U HFC3M PPL3O','SBI4U SCH4U PSK4U HFA4U MDM4U MCV4U TPJ4M HHG4M HHS4U'],
 [math]:['ICD2O TEJ2O TDJ2O BEP2O','SPH3U SCH3U ICS3U SBI3U SVN3M TEJ3M CIE3M','MDM4U SPH4U SCH4U ICS4U SES4U SBI4U CIA4U'],
 [arts]:['ADA2O ASM2O AVI2O FSF2D EMS3O','CHW3M HSP3U CLU3M FSF3U HRT3M AVI3M HZB3M','ETS4U EWC4U CHY4U HZT4U FSF4U HSB4U CLN4U CGW4U'],
 [bus]:['BEP2O ICD2O TGJ2O TEJ2O','BAF3M CIE3M CLU3M ICS3U HSP3U BMI3C BDI3C','BAT4M CIA4U MDM4U BOH4M BBB4M CLN4U MCV4U CGW4U'],
 [social]:['HIF2O FSF2D BEP2O ADA2O','HSP3U CLU3M CIE3M CHW3M HRT3M HZB3M','HSB4U CLN4U HHS4U CIA4U MDM4U CPW4U CHY4U CGW4U'],
 [design]:['ASM2O AVI2O TGJ2O TDJ2O ADA2O AMU2O','AVI3M TGJ3M TDJ3M ASM3M AMU3M ADA3M HSP3U','AVI4M TGJ4M TDJ4M ASM4M AMU4M ADA4M EWC4U HZT4U'],
 [env]:['TDJ2O TAS2O HFN2O ICD2O','SVN3M CGF3M SBI3U SCH3U SPH3U CGD3M CIE3M','SES4U CGW4U SBI4U SCH4U SPH4U CGR4M MDM4U CIA4U'],
 [edu]:['HIF2O FSF2D ADA2O PPL2O AVI2O','HSP3U GPP3O HFC3M FSF3U HRT3M CHW3M SBI3U','HHG4M HHS4U HSB4U FSF4U ETS4U HFA4U SBI4U CLN4U']
};
const cohorts={10:'TAS2O PPL2O AVI2O FSF2D BEP2O TGJ2O ICD2O HFN2O ASM2O HIF2O TEJ2O ADA2O TDJ2O',11:'HSP3U ICS3U BAF3M CLU3M CIE3M SBI3U SCH3U SPH3U TGJ3M TEJ3M HFC3M HRT3M PPL3O TDJ3M CGF3M BDI3C',12:'MDM4U HSB4U CIA4U BOH4M BBB4M HHS4U CHY4U EWC4U CLN4U CGW4U HZT4U HFA4U HHG4M MHF4U SCH4U SBI4U SPH4U SES4U ICS4U MCV4U PLF4M PPL4O HIP4O'};
const creditSum=rows=>rows.reduce((sum,r)=>sum+courses[r.id].credits,0);
function entryYear(id,r,s){
 if(r.year)return +r.year;
 return courses[id].year||s.grade;
}
function currentStudies(s){
 return Object.keys(s.record).filter(id=>{
  const r=s.record[id];
  return !r.example&&!r.preview&&['current','completed'].includes(r.status)&&entryYear(id,r,s)===s.grade;
 });
}
function inYear(s){
 return Object.entries(s.record).filter(([id,r])=>entryYear(id,r,s)===s.target&&hasCourse(s.record,id)&&(r.status!=='completed'||s.grade===s.target)).map(([id,r])=>({id,label:courseStatus(id,s.record),role:'listed',reason:'Already in your record.'}));
}
// Shared subject tracks connect different provincial course codes across grades.
const tracks=[
 [/^(IC[DS]|TEJ|TER)/,'programming and computer systems'],
 [/^(TDJ|TAS|TEJ|TER|SPH|TMJ|TTJ)/,'engineering and design'],
 [/^(A|TG[JGIVP]|TDJ)/,'creative and visual work'],
 [/^(B|CIE|CIA|MDM)/,'business and data'],
 [/^(SBI|SCH|HFA|HFN|HFC|PSK|TPJ|PPL|PAF)/,'health and life sciences'],
 [/^(HSP|HSB|HHS|HHG|HIF|HHD|CLU|CLN|CHW|CHV|CHC|CPW)/,'people and society'],
 [/^(SNC|SCH|SPH|SBI|SES|SVN)/,'science'],
 [/^(CG|SES|SVN|SNC)/,'the environment'],
 [/^(M|IC[DS]|SPH|TEJ|BAF|BAT)/,'quantitative problem solving'],
 [/^(EN[GDL]|NBE|EWC|ETS|FSF|FIF|CHW|HZT|ADA)/,'language and communication']
];
const quizPools={
 code:['ICD2O TEJ2O TDJ2O','ICS3U TEJ3M TER3M MCR3U','ICS4U TEJ4M TER4M MDM4U'],
 motion:['TDJ2O TAS2O TEJ2O TTJ2O','SPH3U TDJ3M TER3M TEJ3M TMJ3M','SPH4U TER4M TDJ4M TEJ4M TMJ4M'],
 bio:['HFN2O TPJ2O PPL2O PAF2O','SBI3U SCH3U TPJ3M HFC3M PPL3O','SBI4U PSK4U HFA4U TPJ4M HHG4M SCH4U'],
 trade:['BEP2O ICD2O TGJ2O','BAF3M CIE3M BMI3C BDI3C','BAT4M BOH4M CIA4U BBB4M MDM4U'],
 create:['ASM2O AVI2O TGJ2O ADA2O','TGJ3M ASM3M AVI3M TGV3M TGG3M ADA3M','TGJ4M AVI4M ASM4M TGV4M EWC4U ADA4M'],
 human:['HIF2O ADA2O FSF2D','HSP3U CLU3M CHW3M HRT3M HHD3O','HSB4U CLN4U HHS4U CPW4U HZT4U CHY4U']
};
const topicNames={code:'coding',motion:'engineering and design',bio:'health and life sciences',trade:'business',create:'creative work',human:'people and society'};
function linkToCurrent(c,ids){
 let best=null;
 for(const id of ids){
  let score=0,why='';
  const track=tracks.find(([re])=>re.test(c.id)&&re.test(id));
  if(c.pre.includes(id)){
   score=c.pre.length>3?22:39;
   why=id+' is a listed prerequisite for '+c.id+'.';
  }else if(c.id.slice(0,3)===id.slice(0,3)){
   score=36;why=c.id+' continues the subject you studied in '+id+'.';
  }else if(track){
   score=/^(MTH|MPM|SNC|CHC|ENG|ENL|NBE)/.test(id)?15:32;
   why=id+' and '+c.id+' both involve '+track[1]+'.';
  }else if(c.subject===courses[id].subject){
   score=16;why='Like '+id+', this course is in '+c.subject+'.';
  }
  if(score&&(!best||score>best.score))best={id,why,score};
 }
 return best;
}
function electivesFor(s,p,used){
 const y=s.target,n=y-10,rec=s.record,base=pools[p.field][n].split(' ');
 const interests=interestOrder(s,p),answered=interests.filter(key=>s.answers.includes(key));
 const study=currentStudies(s).filter(k=>hasCourse(rec,k));
 const byTopic=Object.fromEntries(interests.map(k=>[k,quizPools[k][n].split(' ')]));
 let special=p.fav;
 if(y===11&&special)special=courses[special]?.pre.find(k=>courses[k]?.year===11&&!/^ENG|^NBE/.test(k));
 if(y===10&&special)special=({ICS:'ICD2O',TEJ:'TEJ2O',TDJ:'TDJ2O',TER:'TEJ2O',BAT:'BEP2O',CIA:'BEP2O',TGJ:'TGJ2O',AMU:'AMU2O',AVI:'AVI2O',PSK:'PPL2O',TPJ:'TPJ2O',HFA:'HFN2O',HHS:'HIF2O',SBI:'TPJ2O'})[p.fav.slice(0,3)];
 const focus=/comput|software|data science/i.test(p.name)?'code':/engineer|robot/i.test(p.name)?'motion':/health|nurs|biolog|nutrition|biomed/i.test(p.name)?'bio':/commerce|econom|business|manage/i.test(p.name)?'trade':fieldChoice[p.field];
 const ids=unique([special,...base,...cohorts[y].split(' '),...Object.values(pools).flatMap(a=>a[n].split(' ')),...Object.values(quizPools).flatMap(v=>v[n].split(' '))]);
 const taken=Object.keys(rec).filter(k=>hasCourse(rec,k));
 const options=ids.filter(id=>courses[id]?.year===y&&!used.has(id)&&!hasCourse(rec,id)&&!/^MCR3|^ENG3|^NBE3/.test(id)).map((id,index)=>{
  const c=courses[id],prior=c.pre.filter(k=>hasCourse(rec,k)),check=verifyPath(id,rec);
  const pref=base.indexOf(id),topic=answered.find(k=>byTopic[k].includes(id));
  const match=linkToCurrent(c,study),related=pref>=0||id===special||byTopic[focus].includes(id);
  let score=20-index*.1+(pref<0?0:38-pref*3)+(id===special?32:0)+(byTopic[focus].includes(id)?13:0);
  if(prior.length)score+=9;
  if(match)score+=match.score;
  if(topic){
   score+=96+s.answers.filter(k=>k===topic).length*12-byTopic[topic].indexOf(id)*4;
   if(s.previousElectives?.[y]?.includes(id))score-=30;
  }
  if(y===12&&!coreEligible(id,p))score-=130;
  if(check?.type==='check')score-=taken.some(k=>courses[k].year===y-1)?240:40;
  if(y===11&&/^(HSP3U|CLU3M|CHW3M|CIE3M|HRT3M|HZB3M)$/.test(id)&&[social,arts,edu,bus].includes(p.field))score+=24;
  if(y===11&&p.field===design&&/^A/.test(id))score+=22;
  if(y===10&&id==='TAS2O'&&!taken.some(k=>/^T..[12]/.test(k)))score+=22;
  if(y===10&&id==='FSF2D'&&!taken.includes('FSF1D'))score-=30;
  if(id==='MCV4U'&&!used.has('MHF4U')&&!hasCourse(rec,'MHF4U'))score-=160;
  if(id==='MHF4U'&&!prior.length)score-=60;
  const basis=match?match.why:'We checked your Grade '+s.grade+' courses ('+currentStudies(s).join(', ')+') for prerequisites and repeats. There is no direct subject match.';
  const goal=related?'This subject supports your '+p.name+' goal.':'It fills an elective space alongside the requirements for '+p.name+'.';
  const reason=(topic?'Your answers point to '+topicNames[topic]+'. ':'')+basis+' '+goal;
  return {id,role:'elective',origin:topic?'interest':'predicted',label:topic?'Interest match':'Predicted',score,reason,relatedCourse:match?.id,topic};
 });
 return options.sort((a,b)=>b.score-a.score);
}
function yearSchedule(s,p){
 const {rows,warnings}=keyCourses(s,p);
 const logged=inYear(s),used=new Set([...logged,...rows].map(r=>r.id));
 const left=8-creditSum(logged),required=creditSum(rows);
 const plan=[...logged,...rows],optional=electivesFor(s,p,used);
 const pinned=(s.pins?.[s.target]||[]).filter(id=>optional.some(r=>r.id===id));
 optional.sort((a,b)=>Number(pinned.includes(b.id))-Number(pinned.includes(a.id)));
 let room=left-required;
 for(const opt of optional){
  if(room<1)break;
  if(used.has(opt.id)||s.skips?.[s.target]?.includes(opt.id)||s.rejected?.[s.target]?.includes(opt.id)&&!pinned.includes(opt.id))continue;
  if(opt.id==='MCV4U'&&!used.has('MHF4U')&&!hasCourse(s.record,'MHF4U'))continue;
  if(s.target===12&&p.u!=='b'&&!pinned.includes(opt.id)){
   const senior=unique([...used,...Object.keys(s.record).filter(k=>hasCourse(s.record,k))]).filter(k=>coreEligible(k,p));
   const numU=senior.filter(k=>k.endsWith('U')).length;
   if(p.u==='g'&&numU+room<=4&&!opt.id.endsWith('U'))continue;
   if(senior.length+room<=6&&!coreEligible(opt.id,p))continue;
  }
  const selected=pinned.includes(opt.id)?{...opt,origin:'manual',label:'Your choice',reason:'You chose this elective for Grade '+s.target+'.'}:opt;
  plan.push(selected);used.add(opt.id);room-=courses[opt.id].credits;
 }
 if(room===.5){
  const half=['CHV2O','GLC2O'].find(k=>!used.has(k)&&!hasCourse(s.record,k));
  if(half)plan.push({id:half,role:'core',label:'OSSD',reason:'Complete this half-credit if still needed.'});
 }
 const credits=creditSum(plan);
 return {rows:plan,warnings,credits,logged,required,additional:optional.filter(r=>!used.has(r.id)),record:s.record};
}
function recommendations(s,p){
 if(!currentStudies(s).length)return null;
 const record={...s.record};
 for(let y=s.grade+1;y<s.target;y++){
  const prior=yearSchedule({...s,record,target:y,answers:s.yearAnswers?.[y]||[]},p);
  for(const r of prior.rows)if(!record[r.id])record[r.id]={status:'planned',mark:'',preview:true,year:y};
 }
 return yearSchedule({...s,record},p);
}
