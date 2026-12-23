// OSSD pathways. Groups are ANDed, | within a group means one of. Each credit may fill one slot.
const sourceDate = '22 December 2026';
const campusList = {
 w:['University of Waterloo','Waterloo'],t:['University of Toronto','St. George'],m:['McMaster University','Hamilton'],o:['University of Ottawa','Ottawa'],g:['McGill University','Montréal'],b:['University of British Columbia','Vancouver']
};
const sources={
 district:'https://app.myblueprint.ca/public/courses/yrdsb',
 guide:'https://www2.yrdsb.ca/schools-programs/secondary-school/course-planning-and-graduation/choose-my-courses',
 ossd:'https://www2.yrdsb.ca/schools-programs/secondary-school/course-planning-and-graduation/graduation-requirements',
 province:'https://data.ontario.ca/en/dataset/ministry-defined-courses',
 courses:'https://www.dcp.edu.gov.on.ca/en/course-descriptions-and-prerequisites',
 waterloo:'https://uwaterloo.ca/future-students/admissions/admission-average',
 mcgill:'https://www.mcgill.ca/undergraduate-admissions/apply/requirements/ontario',
 ubc:'https://vancouver.calendar.ubc.ca/admissions/program-requirements-canadian-secondary-school-applicants',
 ubcON:'https://vancouver.calendar.ubc.ca/admissions/applicants-following-canadian-secondary-school-curriculum',
 ubcEval:'https://you.ubc.ca/applying-ubc/application-evaluation/',
 toronto:'https://future.utoronto.ca/program/computer-science?requirement=60',
 applicants:'https://planningandbudget.utoronto.ca/wp-content/uploads/2026/04/25-26-Enrolment-Report.pdf#page=15',
 cs:'https://uwaterloo.ca/computer-science/future-undergraduate-students/applying-admissions',
 math:'https://www2.yrdsb.ca/mcv4u-calculus-and-vectors-grade-12',
 english:'https://www2.yrdsb.ca/about-us/departments/curriculum-instructional-services/understanding-contemporary-first-nations'
};
const programs=[];
campusList.q=["Queen’s University","Kingston"];
campusList.x=["Western University","London"];
const ou=id=>'https://ouinfo.ca/programs/'+id+'/';
const uw=id=>'https://uwaterloo.ca/future-students/admissions/admission-requirements/'+id+'/high-school/domestic/ontario';
function add(id,u,name,field,rule,range,note,opts={}){
 const [school,city]=campusList[u];
 programs.push({id,u,school,campus:city,name,field,groups:rule.split(' ').map(item=>item.split('|')),range:typeof range==='string'?range:'',min:typeof range==='number'?range:null,note,source:ou(id),...opts});
}
const cs='Computer Science', eng='Engineering', health='Health & life sciences', bus='Business', arts='Arts & social sciences', math='Math & science';
const mathRule='ENG4U|EWC4U|ETS4U|EAE4U MHF4U MCV4U OTHER4U';
const engineering='ENG4U MHF4U MCV4U SCH4U SPH4U';
const mathSchool='Submit the Admission Information Form (AIF). Computer science is useful preparation, not a required subject.';
add('wcs','w',cs,cs,mathRule,'Low to mid-90s',mathSchool,{source:uw('computer-science'),fav:'ICS4U'});
add('ws','w','Software Engineering',eng,engineering,'Low to mid-90s','Programming experience is required. Complete the AIF, additional forms and the online interview.',{source:uw('software-eng'),each:70,fav:'ICS4U'});
add('wcomp','w','Computer Engineering',eng,engineering,'High 80s to low 90s','Complete the AIF and check the engineering interview instructions.',{source:'https://uwaterloo.ca/future-students/programs/computer-engineering',each:70,fav:'TEJ4M'});
add('wmech','w','Mechatronics Engineering',eng,engineering,'High 80s to low 90s','Complete the AIF and check engineering supplementary forms.',{source:uw('mechatronics'),each:70,fav:'TEJ4M'});
add('wm','w','Mathematics',math,mathRule,'Mid-80s',mathSchool,{fav:'MDM4U'});
add('wcfm','w','Computing and Financial Management',bus,mathRule,'Low to mid-90s','Co-op program. English needs at least 75%. Complete the AIF.',{source:sources.cs,langMin:75,fav:'ICS4U'});
add('wse','w','Environmental Sciences',math,'ENG4U MHF4U MCV4U SCH4U|SBI4U|SES4U|MDM4U|SPH4U SBI4U|SCH4U|SES4U|MDM4U|SPH4U','Low 80s','Select two distinct science or data courses. Chemistry and Earth and Space Science are useful preparation.',{floors:{ENG4U:70,MHF4U:70,MCV4U:70},fav:'SES4U'});
add('wce','w','Climate and Environmental Change',math,'ENG4U MHF4U|MCV4U|MDM4U SCH4U|SPH4U','High 70s','Minimum 70% in English and the required mathematics course.',{floors:{ENG4U:70,MHF4U:70,MCV4U:70,MDM4U:70},fav:'CGW4U'});
const tcs='ENG4U|EAE4U MCV4U';
add('tad','t',cs,cs,tcs,'Low 90s','Supplemental application required. The senior math pathway includes Advanced Functions at high school.',{fav:'ICS4U',applicants:'Nearly 3,500 domestic applicants for 300 spaces in fall 2025. Spaces are not offers.'});
add('txc','t',cs,cs,tcs+' MHF4U','Mid-90s regular · high 90s co-op','Regular and co-op entry ranges differ. No supplementary application form listed for this category.',{campus:'Scarborough',fav:'ICS4U'});
add('tmx','t',cs,cs,tcs+' MHF4U','High 80s','A supplementary application is required. Data Management is recommended for most programs.',{campus:'Mississauga',fav:'MDM4U'});
add('tac','t','Rotman Commerce',bus,'ENG4U MCV4U','Mid to high 80s','Complete the Rotman supplemental application. English and calculus receive special attention.',{fav:'BAT4M'});
add('tsm','t','Management',bus,'ENG4U MCV4U MHF4U','Mid-80s regular · mid to high 80s co-op','Supplementary Application Form required.',{campus:'Scarborough',fav:'BOH4M'});
add('tlg','t','Life Sciences',health,'ENG4U MCV4U','Mid to high 80s','This is an admission category. Check your intended major for additional biology, chemistry or physics preparation.',{fav:'SBI4U'});
add('tax','t','Social Sciences',arts,'ENG4U','Mid to high 80s','Economics and Public Policy also require calculus. Forest Conservation also requires biology.',{fav:'HSB4U'});
add('tax-e','t','Economics · Social Sciences',arts,'ENG4U MCV4U','Mid to high 80s','Apply to Social Sciences. Check in-program entry requirements for Economics after first year.',{source:ou('tax'),fav:'CIA4U'});
add('mc','m','Computer Science I',cs,'ENG4U MCV4U',90,'Selection includes a mandatory supplementary application.',{fav:'ICS4U'});
add('mep','m','Engineering I · Engineering Physics',eng,'ENG4U MCV4U SCH4U SPH4U',87,'A supplementary application is mandatory. Specialization follows the common first year.',{fav:'TEJ4M'});
add('mb','m','Business I',bus,'ENG4U MHF4U MCV4U','Mid to high 80s','An optional supplementary application is available.',{fav:'BAT4M'});
add('mls','m','Life Sciences Gateway',health,'ENG4U SBI4U MHF4U|MCV4U SCH4U|SPH4U|MCV4U|MHF4U','Mid-90s','A course can fill one slot only. Without high school calculus, take its equivalent in Level I.',{fav:'MCV4U'});
add('mns','m','Honours Health Sciences',health,'ENG4U SBI4U SCH4U MHF4U|MCV4U|MDM4U OUTSIDE',90,'Submit a supplementary application. Choose an additional 4U/M outside math, science and technology. Check the university list for eligible electives.',{fav:'HSB4U'});
add('mn','m','Nursing I',health,'ENG4U SBI4U SCH4U MHF4U|MCV4U|MDM4U',85,'McMaster site. Casper is required in addition to the grade review.',{fav:'HHG4M'});
const ott='ENG4U|FRA4U ';
add('orc','o',cs,cs,ott+'MHF4U MCV4U',80,'The two required math marks must average at least 70%. Ask admissions about calculus replacement options if needed.',{combined:70,fav:'ICS4U'});
add('oja','o','Software Engineering',eng,ott+'MHF4U MCV4U ICS4U|SBI4U|SCH4U|SPH4U',85,'Co-op is mandatory. Each prerequisite needs at least 70%.',{each:70,fav:'ICS4U'});
add('okc','o','Health Sciences',health,ott+'SBI4U SCH4U MHF4U|MCV4U|SPH4U',83,'Check language and immersion options separately.',{fav:'PSK4U'});
add('owm','o','Commerce · Business Technology Management',bus,ott+'MHF4U MCV4U',80,'A university calculus replacement is available before or during first term. Confirm arrangements with admissions.',{fav:'BOH4M'});
add('oxn','o','Psychology · BSc',health,ott+'MHF4U MCV4U|SBI4U|SCH4U|SPH4U SBI4U|MCV4U|SCH4U|SPH4U',70,'Take two distinct courses from the selection. Calculus is strongly recommended. The required science and math marks must average 70%.',{combined:70,fav:'HHS4U'});
const gLang='ENG4U|FRA4U|EAE4U',gSci=gLang+' MCV4U SBI4U|SCH4U|SPH4U SCH4U|SPH4U|SBI4U';
const g=(id,name,field,req,range,note,fav)=>add(id,'g',name,field,req,range,note,{source:sources.mcgill,fav});
g('gcs','Physical, Earth, Math & Computer Sciences',cs,gSci,'Low 90s','Two distinct sciences. Typical math and science marks are in the high 80s to low 90s. Apply to the group for Computer Science.','ICS4U');
g('gbio','Biological, Biomedical & Life Sciences',health,gSci,'Low to mid-90s','Choose two distinct science courses. Typical math and science marks are in the low 90s.','SBI4U');
g('gmg','Management · BCom',bus,gLang+' MCV4U','Mid-90s','Typical math range is low to mid-90s. The language range is high 80s to low 90s.','BAT4M');
g('garts','Arts · BA',arts,gLang,'High 80s to low 90s','Some degrees, including BA Psychology, have separate applications.','HSB4U');
g('garc','Architecture',eng,gLang+' MCV4U SPH4U','Low to high 90s','Check current faculty requirements before applying.','TDJ4M');
for(const [id,title,range] of [['gce','Computer','Low to mid-90s'],['gme','Mechanical','Mid to high 90s'],['gse','Software','Low to mid-90s'],['gel','Electrical','Mid to high 90s'],['gciv','Civil','Low to mid-90s']])g(id,title+' Engineering',eng,gLang+' MCV4U SPH4U SCH4U',range,'Separate typical math and science ranges are listed by McGill.','TEJ4M');
const ub=(id,name,field,rule,note,fav)=>add(id,'b',name,field,rule,'Holistic review',note+' Check your personal profile requirements.',{source:sources.ubc,fav});
ub('bs','Science · Computer Science pathway',cs,'ENG4U MHF4U SCH3U SPH3U SBI4U|SCH4U|SPH4U','Apply to the BSc. Computer Science specialization is a separate choice after entry.','ICS4U');
ub('bl','Science · Life Sciences pathway',health,'ENG4U MHF4U SCH3U SPH3U SBI4U|SCH4U|SPH4U','The BSc entry requirements apply. Confirm preparation for your intended specialization.','SBI4U');
ub('ba','Arts · BA',arts,'ENG4U','Economics also requires Advanced Functions.','HSB4U');
ub('bc','Commerce · Sauder',bus,'ENG4U MHF4U','Data Management does not replace Advanced Functions.','BAT4M');
ub('be','Applied Science · Engineering',eng,'ENG4U MHF4U SCH4U SPH4U','Applicants missing chemistry or physics should ask UBC about case-by-case review.','TEJ4M');
