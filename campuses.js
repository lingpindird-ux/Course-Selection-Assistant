sources.queens='https://www.queensu.ca/admission/applying/admission-requirements/ontario';
sources.queenGrades='https://www.queensu.ca/admission/applying/competitive-average';
sources.queenAverage='https://www.queensu.ca/admission/conditional-offers-admission';
sources.western='https://welcome.uwo.ca/next-steps/requirements/ontario-high-school.html';
const queen=(id,name,field,req,range,fav,note,opts)=>pathway(id,'q',name,field,req,range,fav,note,{source:sources.queens,...opts});
queen('qd','Computing',cs,'ENG4U MHF4U MCV4U','High 70s','ICS4U','Check first-year requirements before choosing your Computing specialization.');
queen('qc','Smith Commerce',bus,'ENG4U MCV4U MHF4U|MDM4U','90%+','BAT4M','Mandatory supplementary application. Up to two 4M courses from any one discipline.',{each:80});
queen('qa','Arts',arts,'ENG4U','Mid-80s','ETS4U','Major selection follows entry to Arts.');
queen('qae','Economics',bus,'ENG4U','Mid-80s','CIA4U','Senior mathematics is useful preparation for quantitative coursework.');
queen('qb','Concurrent Education · Arts',edu,'ENG4U','Low 90s','HHG4M','Plan teaching subjects alongside your Arts degree.');
queen('qf','Concurrent Education · Science',edu,'ENG4U MCV4U '+twoSciences,'Mid-80s','SBI4U','Choose two distinct science subjects.');
queen('ql','Life Sciences and Biochemistry',health,'ENG4U MCV4U SBI4U SCH4U','Mid-80s','SBI4U','Confirm your first-year course plan for your intended specialization.');
queen('qk','Kinesiology',health,'ENG4U SBI4U MCV4U','High 80s','PSK4U','Kinesiology is a direct-entry option.');
queen('qn','Nursing',health,'ENG4U SBI4U SCH4U '+anyMath,'Low 90s','TPJ4M','Mandatory supplementary application. Check the final English minimum.',{langMin:75});
queen('qh','Health Sciences',health,'ENG4U SBI4U SCH4U MHF4U|MCV4U','Mid-90s','HFA4U','Mandatory supplementary application.',{langMin:80});
queen('qm','Music',design,'ENG4U OTHER4U','Low 80s','AMU4M','Check conservatory levels, audition, interview and aural test requirements.');
queen('qmm','Concurrent Education · Music',edu,'ENG4U OTHER4U','Mid-80s','AMU4M','Check conservatory levels, audition, interview and aural test requirements.');
for(const [id,name,range,fav] of [['qe','Common First Year','Low 90s','SPH4U'],['qec','Computer','Mid-80s','ICS4U'],['qee','Electrical','Low 90s','TEJ4M'],['qem','Mechatronics and Robotics','Mid-90s','TER4M'],['qet','Mechanical','Low 90s','TDJ4M'],['qev','Civil','Low 90s','TDJ4M'],['qeh','Chemical','Low 90s','SCH4U'],['qen','Mining','Low 90s','SES4U']]){
 queen(id,id==='qe'?'Smith Engineering · '+name:name+' Engineering',eng,engineering,range,fav,'Six senior courses are required. The five prerequisite grades are used for this estimate under the engineering offer conditions.',{avgCount:5});
}
const west=(id,name,field,rule,range,fav,note)=>pathway(id,'x',name,field,rule,range,fav,note,{each:70,source:sources.western,rangeSource:id.startsWith('x')?'':ou(id)});
const scienceSet='MHF4U|SBI4U|SCH4U|SPH4U|MDM4U|SES4U|ICS4U',mos='ENG4U MHF4U|MCV4U|MDM4U MCV4U|MDM4U|MHF4U';
west('xcs','Computer Science',cs,'ENG4U MCV4U MHF4U ICS4U|SBI4U|SCH4U|SPH4U|MDM4U|SES4U','Not specified','ICS4U','Choose one additional approved science, computing or data course.');
west('ee','Engineering',eng,engineering,'High 80s to low 90s','TEJ4M','Complete the mandatory Casper assessment.');
west('ea','Arts and Humanities',arts,'ENG4U','Low 80s','ETS4U','Studio art and advanced studies have additional application requirements.');
west('xart','Fine Arts · Studio',design,'ENG4U','Not specified','AVI4M','Apply through Arts and Humanities. An online portfolio and personal statement are required.');
west('eo','Social Science',social,'ENG4U','Low to mid-80s','HHS4U','Check first-year mathematics prerequisites for your planned major.');
west('xecon','Economics · Social Science',bus,'ENG4U MHF4U MCV4U','Not specified','CIA4U','Apply to Social Science. Advanced Functions and calculus are needed for the Economics modules.');
west('es','Science',math,'ENG4U MCV4U '+scienceSet+' '+scienceSet,'Low to mid-80s','SCH4U','Choose two distinct options. First-year Biology and Chemistry may require SBI4U and SCH4U respectively.');
west('esm','Medical Sciences',health,'ENG4U MCV4U SBI4U SCH4U','Mid to high 80s','SPH4U','Review the physics preparation options for first year.');
west('eh','Foods and Nutrition',health,'ENG4U SBI4U SCH4U MCR3U|MCF3M','Low to mid-80s','HFA4U','Advanced Functions and calculus are recommended. Grade 11 math is excluded from the six-course estimate.');
west('ep','Kinesiology',health,'ENG4U SBI4U','High 80s','PSK4U','Senior math or physics helps prepare you for biomechanics.');
west('em','Music',design,'ENG4U','Low 80s','AMU4M','Check audition, interview and questionnaire requirements.');
west('ed','Management and Organizational Studies',bus,mos,'Mid-80s','BAT4M','Calculus is useful for upper-year Finance and Economics courses.');
west('xcam','Commercial Aviation Management',bus,mos,'Not specified','SPH4U','Complete the CAM supplementary form. The flight option requires a medical certificate before flight training.');
west('ei','Media and Communication Studies',design,'ENG4U','Low to mid-80s','TGJ4M','Develop experience in digital storytelling and media analysis.');
west('ew','Health Sciences',health,'ENG4U SBI4U '+anyMath,'High 80s to low 90s','SCH4U','Chemistry is recommended, especially for the Biology specialization.');
west('enw','Nursing',health,'ENG4U SBI4U SCH4U '+nursingMath,'High 80s to low 90s','TPJ4M','An eligible Grade 11 math can fulfil the subject requirement. It is excluded from the six-course average.');
west('xfam','Family Studies and Human Development',social,'ENG4U','Not specified','HHS4U','Check prerequisites for your intended modules.');
for(const [id,name,range,fav] of [['tk','Engineering Science','Low to mid-90s','SPH4U'],['tcs','Computer Engineering','Low to mid-90s','TEJ4M'],['tv','Civil Engineering','High 80s to low 90s','TDJ4M']]){
 pathway(id,'t',name,eng,engineering,range,fav,'An online Student Profile and engineering assessment fee are required.',{reviewOnly:true});
}
pathway('tev','t','Visual Studies',design,'ENG4U','Mid to high 70s','AVI4M','Check first-year studio requirements with the Mississauga campus.',{campus:'Mississauga'});
sources.tEngineering='https://discover.engineering.utoronto.ca/how-to-apply/ontario/';
for(const p of programs){
 if(p.u==='t'&&p.field===eng)Object.assign(p,{avgCount:5,each:70,reviewOnly:false,source:sources.tEngineering,rangeSource:ou(p.id)});
 if(['wce','wse'].includes(p.id))p.field=env;
 if(['tax','tax-e'].includes(p.id))p.field=social;
 if(p.id==='garc')p.field=design;
 if(p.id==='ml')p.fav='HSB4U';
}
