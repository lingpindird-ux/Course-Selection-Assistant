// Shared admission groups and additional entry routes. Each id links to its own OUInfo page unless overridden.
const design='Design, media & music', env='Environment & planning', edu='Education', social='Social sciences & law';
const anyMath='MHF4U|MCV4U|MDM4U', twoSciences='SBI4U|SCH4U|SPH4U SCH4U|SPH4U|SBI4U', anyEnglish=mathRule.split(' ')[0];
const pathway=(id,u,name,field,rule,range,fav,note,extra={})=>add(id,u,name,field,rule,range,note,{fav,...extra});
const water=(...a)=>pathway(a[0],'w',...a.slice(1));
water('wps','Physical Sciences',math,'ENG4U MHF4U MCV4U SCH4U|SPH4U|SBI4U|SES4U|MDM4U SPH4U|SCH4U|SBI4U|SES4U|MDM4U','Low 80s','SPH4U','Chemistry and physics are recommended. Select two distinct science or data options.',{floors:{ENG4U:70,MHF4U:70,MCV4U:70}});
water('wk','Kinesiology',health,anyEnglish+' '+twoSciences+' MHF4U|MCV4U','Low 80s · mid-80s co-op','PSK4U','Select two distinct science options.',{each:70});
water('wf','Health Sciences',health,anyEnglish+' SBI4U SCH4U '+anyMath,'Mid-80s · high 80s co-op','SBI4U','Check regular and co-op options separately.',{each:70});
water('we','Civil Engineering',eng,engineering,'Mid to high 80s','TDJ4M','Co-op. Submit the AIF and check engineering interview instructions.',{each:70});
water('wbm','Biomedical Engineering',eng,engineering,'High 80s to low 90s','SBI4U','Co-op. Submit the AIF and check engineering interview instructions.',{each:70});
water('whe','Public Health',health,anyEnglish+' '+anyMath,'Low 80s · mid-80s co-op','HFA4U','Check regular and co-op options separately.',{langMin:75,floors:{MHF4U:70,MCV4U:70,MDM4U:70}});
water('wp','Planning',env,anyEnglish,'Low 80s','CGW4U','Co-op. Consider Canadian and world studies, mathematics and social science courses.',{langMin:75});
water('wds','Data Science',cs,mathRule,'Mid to high 80s','MDM4U','Submit the AIF. ICS3U and mathematics contests are encouraged. Check the route through Mathematics.');
for(const [id,name,range,fav] of [['ti','Industrial','High 80s to low 90s','MDM4U'],['tb','Chemical','High 80s to low 90s','SCH4U'],['tm','Mechanical','High 80s to low 90s','TDJ4M'],['te','Electrical','Low to mid-90s','TEJ4M']]){
 pathway(id,'t',name+' Engineering',eng,engineering,range,fav,'Online Student Profile and engineering assessment fee required. Required subjects receive particular attention.',{reviewOnly:true});
}
pathway('tah','t','Humanities',arts,'ENG4U','Low to mid-80s','EWC4U','English receives particular attention.');
pathway('tpg','t','Mathematical & Physical Sciences',math,'ENG4U MCV4U','Mid to high 80s','SPH4U','Check your intended field. Some require or recommend biology, chemistry or physics.');
pathway('tmh','t','Humanities',arts,'ENG4U','Mid to high 70s','ETS4U','Individual language courses may have additional prerequisites.',{campus:'Mississauga'});
pathway('tmz','t','Mathematical & Computational Sciences',math,'ENG4U MCV4U MHF4U','Low 80s','MDM4U','Data Management is recommended.',{campus:'Mississauga'});
const mac=(...a)=>pathway(a[0],'m',...a.slice(1));
mac('ml','Social Sciences I',social,'ENG4U','Low to mid-80s','HSP3U','For Economics, take Advanced Functions and Calculus and Vectors if possible.');
mac('mh','Humanities I',arts,'ENG4U','Low 80s','ETS4U','Biology is recommended for Cognitive Science of Language.');
mac('mtt','Biotechnology I',eng,'ENG4U MCV4U SCH4U SPH4U',82,'SBI4U','Bachelor of Technology. Mandatory supplementary application.');
mac('mat','Automotive & Vehicle Engineering Technology I',eng,'ENG4U MCV4U SCH4U SPH4U',82,'TDJ4M','Bachelor of Technology. Mandatory supplementary application.');
mac('mv','Honours Kinesiology',health,'ENG4U MCV4U SBI4U','Low 90s','PSK4U','Introductory Kinesiology is strongly recommended.');
mac('mx','Arts and Science I',arts,'ENG4U MHF4U|MCV4U OTHER4U OTHER4U',88,'HSB4U','Two of the four additional credits must be 4U. Mandatory supplementary application.');
mac('mhi','iArts · Integrated Arts',design,'ENG4U','Low 80s','AVI4M','Develop creative work in a range of media. Check the current iArts application instructions.');
mac('mis','Honours Integrated Science',math,'ENG4U MHF4U MCV4U '+twoSciences,'High 80s or higher','SPH4U','Supplementary application required. All three sciences are strongly recommended.');
mac('mz','Mathematics and Statistics Gateway',math,'ENG4U MHF4U MCV4U','Mid-80s','MDM4U','Check prerequisites for the Level II specialization you want.');
mac('mee','Environmental and Earth Sciences Gateway',env,'ENG4U MHF4U|MCV4U SBI4U|SCH4U SPH4U|MCV4U|MHF4U|SBI4U|SCH4U','Mid-80s','SES4U','Use distinct courses. Students without calculus will need a Level I equivalent.');
mac('mid','Integrated Biomedical Engineering & Health Sciences',eng,'ENG4U MCV4U SBI4U SCH4U SPH4U',90,'SBI4U','Discovery track. A supplementary application is mandatory.');
const oa=ott+'MHF4U MCV4U SPH4U SCH4U';
for(const [id,name,score,fav] of [['oee','Chemical',80,'SCH4U'],['oie','Electrical',80,'TEJ4M'],['ohe','Civil',80,'TDJ4M'],['oje','Mechanical',85,'TDJ4M'],['obe','Computer',80,'ICS4U'],['oec','Biomedical Mechanical','80–85%','SBI4U']]){
 pathway(id,'o',name+' Engineering',eng,oa+(id==='oec'?' SBI4U':''),score,fav,'English stream. A separate minimum applies to the combined required mathematics and science grades.',{combined:70});
}
pathway('oaa','o','Arts · Interdisciplinary Studies',arts,ott.trim(),70,'HSB4U','Check any language or subject requirements for the courses you intend to take.');
for(const [id,name,min] of [['our','Biology',80],['oun','Biomedical Science',83]])pathway(id,'o',name,health,ott+'MHF4U MCV4U SBI4U|SCH4U|SPH4U|SES4U SCH4U|SPH4U|SES4U|SBI4U',min,'SBI4U','Choose two distinct sciences. Check French immersion options separately.',{combined:70});
const nursingMath='MCR3U|MCF3M|MHF4U|MCV4U|MDM4U';
pathway('one','o','Nursing',health,ott+'SBI4U SCH4U '+nursingMath,90,'TPJ4M','Ottawa campus. An eligible Grade 11 math can meet the subject requirement. It does not count toward the six senior credits.',{each:65});
pathway('obc','o','Mechanical Engineering & Computing Technology',eng,oa,85,'ICS4U','Five-year double degree. A combined math and science minimum applies.',{combined:70});
for(const [id,name,range,topic] of [['gbeng','Bioengineering','Mid to high 90s','SBI4U'],['gchem','Chemical Engineering','Low to mid-90s','SCH4U'],['gmat','Materials Engineering','High 80s to low 90s','SCH4U'],['gmin','Mining Engineering','Low to mid-90s','SES4U']]){
 g(id,name,eng,gLang+' MCV4U SPH4U SCH4U',range,'Check the separate ranges for mathematics and science subjects.',topic);
}
g('gas','Arts and Science',arts,gSci,'High 80s to low 90s','Joint Arts and Science degree. Choose two distinct sciences.','HSB4U');
g('gkin','Kinesiology',health,gSci,'Mid-80s to mid-90s','Two distinct sciences required.','PSK4U');
g('gn','Nursing',health,gSci,'Low 80s','Proof of French proficiency is required.','TPJ4M');
pathway('gfood','g','Human Nutrition',health,gSci,'High 70s to low 80s','HFA4U','Nutrition stream. Check dietetics requirements separately.',{source:sources.mcgill,campus:'Macdonald'});
ub('bdes','Design in Architecture, Landscape & Urbanism',design,'ENG4U','Review the separate design application and creative requirements.','TDJ4M');
ub('bfa','Fine Arts',design,'ENG4U','Check portfolio and audition requirements for your discipline.','AVI4M');
ub('bie','International Economics',bus,'ENG4U MHF4U','Economics and social studies can support preparation.','CIA4U');
ub('bkin','Kinesiology',health,'ENG4U SBI4U|SCH4U|SPH4U|MHF4U','Choose one senior science or Advanced Functions.','PSK4U');
ub('bmedia','Media Studies',design,'ENG4U','Review the supplemental application and portfolio instructions.','TGJ4M');
ub('bmus','Music',design,'ENG4U','Check audition dates and requirements by instrument.','AMU4M');
ub('bpharm','Pharmaceutical Sciences',health,'ENG4U MHF4U SBI3U|SBI4U SCH4U SCH3U','This is a pharmaceutical sciences undergraduate degree.','SCH4U');
ub('bfood','Food and Resource Economics',bus,'ENG4U MHF4U','Review the economics and mathematics preparation notes.','CIA4U');
ub('bsfn','Food, Nutrition and Health',health,'ENG4U MHF4U SBI4U|SCH4U|SPH4U SCH3U SPH3U','Physics 11 may be waived in specific circumstances. Verify the science and math criteria.','HFA4U');
ub('bsab','Applied Biology',health,'ENG4U MHF4U SBI4U|SCH4U|SPH4U SCH3U SPH3U','Physics 11 may be waived in specific circumstances. Check the calendar.','SBI4U');
ub('bec','Economics · Arts',bus,'ENG4U MHF4U','Apply to Arts and meet the Economics major conditions after enrolment.','CIA4U');
