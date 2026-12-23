const CLASSES=["Class 9","Class 10","First Year (11)","Second Year (12)"];
const SUBJECTS={
"Class 9":["English","Urdu","Mathematics","Physics","Chemistry","Biology","Computer Science","Islamiat"],
"Class 10":["English","Urdu","Mathematics","Physics","Chemistry","Biology","Computer Science","Pakistan Studies"],
"First Year (11)":["English","Urdu","Islamiat","Mathematics","Statistics","Physics","Chemistry","Biology","Computer Science","Economics"],
"Second Year (12)":["English","Urdu","Pakistan Studies","Mathematics","Statistics","Physics","Chemistry","Biology","Computer Science","Economics"]};
// seed: [class,subject,chapter,type,question,opts,answer,marks]
const S=[
["Class 9","Physics","Chapter 1 — Physical Quantities","mcq","SI unit of force is:",["Joule","Newton","Watt","Pascal"],"B",1],
["Class 9","Physics","Chapter 2 — Kinematics","mcq","A body moving with uniform velocity has acceleration:",["Maximum","Minimum","Zero","Negative"],"C",1],
["Class 9","Physics","Chapter 1 — Physical Quantities","short","Define base quantities and give two examples.",null,null,2],
["Class 9","Physics","Chapter 2 — Kinematics","short","Differentiate between speed and velocity.",null,null,2],
["Class 9","Physics","Chapter 3 — Dynamics","long","State Newton's second law of motion and derive F = ma. A force of 20 N acts on a mass of 5 kg, calculate acceleration.",null,null,8],
["Class 9","Chemistry","Chapter 1 — Fundamentals","mcq","Chemical symbol of sodium is:",["So","Sd","Na","S"],"C",1],
["Class 9","Chemistry","Chapter 2 — Structure of Atom","short","Define atomic number and mass number.",null,null,2],
["Class 9","Chemistry","Chapter 2 — Structure of Atom","long","Explain Rutherford's atomic model with its drawbacks.",null,null,8],
["Class 9","Biology","Chapter 1 — Introduction","mcq","Powerhouse of the cell is:",["Nucleus","Ribosome","Mitochondria","Golgi body"],"C",1],
["Class 9","Biology","Chapter 4 — Cells and Tissues","short","Write two differences between plant and animal cells.",null,null,2],
["Class 9","Biology","Chapter 4 — Cells and Tissues","long","Describe the structure and functions of nucleus and mitochondria with diagram.",null,null,8],
["Class 9","Mathematics","Chapter 1 — Matrices","mcq","Order of a matrix with 2 rows and 3 columns is:",["3×2","2×3","6","5"],"B",1],
["Class 9","Mathematics","Chapter 2 — Real Numbers","short","Simplify: (2+√3)(2−√3).",null,null,2],
["Class 9","Mathematics","Chapter 1 — Matrices","long","Solve by matrix inversion method: 2x + y = 5, x − y = 1.",null,null,8],
["Class 9","English","Grammar","mcq","He ___ to school daily.",["go","goes","going","gone"],"B",1],
["Class 9","English","Grammar","short","Change into passive voice: She writes a letter.",null,null,2],
["Class 9","English","Writing","long","Write an essay of 150–200 words on 'My Aim in Life'.",null,null,8],
["Class 10","Physics","Chapter 10 — Simple Harmonic Motion","mcq","Time period of a simple pendulum depends on:",["Mass","Length","Amplitude","Material"],"B",1],
["Class 10","Physics","Chapter 11 — Sound","short","Define echo and write one condition for hearing it.",null,null,2],
["Class 10","Physics","Chapter 12 — Geometrical Optics","long","Derive lens formula and state sign conventions used.",null,null,8],
["Class 10","Chemistry","Chapter 9 — Chemical Equilibrium","mcq","At equilibrium, rate of forward reaction is ___ reverse reaction.",["Greater than","Less than","Equal to","Double"],"C",1],
["Class 10","Chemistry","Chapter 10 — Acids, Bases and Salts","short","Define pH and write pH of a neutral solution.",null,null,2],
["Class 10","Chemistry","Chapter 10 — Acids, Bases and Salts","long","Explain preparation and uses of sodium hydroxide.",null,null,8],
["Class 10","Biology","Chapter 10 — Gaseous Exchange","mcq","Exchange of gases in plants takes place through:",["Stomata","Roots","Stem","Flower"],"A",1],
["Class 10","Biology","Chapter 11 — Homeostasis","short","Define homeostasis with one example.",null,null,2],
["Class 10","Biology","Chapter 12 — Coordination","long","Describe structure of human brain and functions of its parts.",null,null,8],
["Class 10","Mathematics","Chapter 1 — Quadratic Equations","mcq","Roots of x² − 5x + 6 = 0 are:",["2,3","−2,−3","1,6","5,6"],"A",1],
["Class 10","Mathematics","Chapter 3 — Variations","short","If y varies directly as x and y=12 when x=4, find y when x=7.",null,null,2],
["Class 10","Mathematics","Chapter 1 — Quadratic Equations","long","Solve by completing square method: x² + 6x − 7 = 0.",null,null,8],
["Class 10","Computer Science","Chapter 1 — Problem Solving","mcq","Which is not a step of problem solving?",["Define problem","Plan solution","Ignore errors","Test solution"],"C",1],
["Class 10","Computer Science","Chapter 2 — Programming","short","Define variable and constant with examples.",null,null,2],
["First Year (11)","Physics","Chapter 1 — Measurements","mcq","Dimension of force is:",["[MLT⁻²]","[ML²T⁻²]","[MLT⁻¹]","[MT⁻²]"],"A",1],
["First Year (11)","Physics","Chapter 2 — Vectors","short","Define unit vector and null vector.",null,null,2],
["First Year (11)","Physics","Chapter 3 — Motion and Force","long","Derive equations of uniformly accelerated motion.",null,null,8],
["First Year (11)","Chemistry","Chapter 1 — Basic Concepts","mcq","Avogadro's number is:",["6.02×10²²","6.02×10²³","6.02×10²⁴","3.01×10²³"],"B",1],
["First Year (11)","Chemistry","Chapter 2 — Experimental Techniques","short","Differentiate between filtration and crystallization.",null,null,2],
["First Year (11)","Chemistry","Chapter 3 — Gases","long","State and explain Boyle's law and Charles's law.",null,null,8],
["First Year (11)","Biology","Chapter 1 — Cell Structure","mcq","Fluid mosaic model was proposed by:",["Watson","Singer and Nicolson","Robert Hooke","Schleiden"],"B",1],
["First Year (11)","Biology","Chapter 3 — Enzymes","short","Define enzyme and write two factors affecting its activity.",null,null,2],
["First Year (11)","Mathematics","Chapter 1 — Number Systems","mcq","i¹³ equals:",["1","−1","i","−i"],"C",1],
["First Year (11)","Mathematics","Chapter 2 — Sets and Functions","short","Define injective function with example.",null,null,2],
["First Year (11)","Mathematics","Chapter 3 — Matrices","long","Find inverse of matrix [[2,1],[3,2]] and verify A·A⁻¹ = I.",null,null,8],
["First Year (11)","English","Grammar","mcq","Choose correct: Neither he nor I ___ present.",["was","were","are","be"],"A",1],
["First Year (11)","English","Writing","long","Write a letter to the editor about increasing road accidents.",null,null,8],
["Second Year (12)","Physics","Chapter 12 — Electrostatics","mcq","SI unit of electric charge is:",["Volt","Ampere","Coulomb","Ohm"],"C",1],
["Second Year (12)","Physics","Chapter 13 — Current Electricity","short","State Ohm's law and define resistance.",null,null,2],
["Second Year (12)","Physics","Chapter 14 — Electromagnetism","long","Explain working of a moving coil galvanometer.",null,null,8],
["Second Year (12)","Chemistry","Chapter 1 — Periodic Classification","mcq","Most electronegative element is:",["Oxygen","Chlorine","Fluorine","Nitrogen"],"C",1],
["Second Year (12)","Chemistry","Chapter 2 — s-Block Elements","short","Why are alkali metals stored in kerosene oil?",null,null,2],
["Second Year (12)","Chemistry","Chapter 7 — Fundamental Principles of Organic Chemistry","long","Explain hybridization in methane and ethene.",null,null,8],
["Second Year (12)","Biology","Chapter 15 — Homeostasis","mcq","Functional unit of kidney is:",["Neuron","Nephron","Alveolus","Villus"],"B",1],
["Second Year (12)","Biology","Chapter 17 — Coordination and Control","short","Differentiate between nervous and chemical coordination.",null,null,2],
["Second Year (12)","Mathematics","Chapter 1 — Functions and Limits","mcq","lim (x→0) sinx/x equals:",["0","1","∞","Undefined"],"B",1],
["Second Year (12)","Mathematics","Chapter 2 — Differentiation","short","Differentiate y = x³ + 5x with respect to x.",null,null,2],
["Second Year (12)","Mathematics","Chapter 3 — Integration","long","Evaluate ∫(3x² + 2x + 1) dx and verify by differentiation.",null,null,8],
["Second Year (12)","Computer Science","Chapter 1 — Data Basics","mcq","Which is a database management system?",["MS Word","MS Access","Paint","Notepad"],"B",1],
["Second Year (12)","Computer Science","Chapter 2 — Basic Concepts of Database","short","Define primary key and foreign key.",null,null,2],
["Class 9","Islamiat","Chapter 1 — Quran and Hadith","short","Write translation of Surah Al-Fatiha.",null,null,2],
["Class 10","Pakistan Studies","Chapter 1 — Ideology of Pakistan","short","Define ideology of Pakistan in two lines.",null,null,2],
["Class 9","Urdu","Adab","short","سبق کا مرکزی خیال دو سطروں میں لکھیں۔",null,null,2]
];
let bank=JSON.parse(localStorage.getItem("papers_bank")||"null")||[];
bank=bank.filter(q=>!/^s\d+$/.test(q.id)); // purane sample questions hata diye — default data nahi
let currentPaper=null;
let academyLogo=localStorage.getItem("papers_logo")||"";
function showLogo(){$("logoBox").style.display=academyLogo?"flex":"none";if(academyLogo)$("logoPreview").src=academyLogo;}
function setLogo(dataUrl){academyLogo=dataUrl||"";try{if(academyLogo)localStorage.setItem("papers_logo",academyLogo);else localStorage.removeItem("papers_logo");}catch(e){toast("Logo too large to save in browser — it will still print now");}showLogo();if(typeof refreshLive==="function")refreshLive();}
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("papers_bank",JSON.stringify(bank));if(window.__papersReady&&typeof dbQueueSync==="function")dbQueueSync();}
const TYPE_LABEL={mcq:"MCQ",short:"Short",long:"Long",truefalse:"True/False",fill:"Fill Blank",custom:"Custom"};
const SECTION_LABEL={mcq:"Section I",short:"Section II",long:"Section III",extra:"Section IV"};
function qSection(q){return q.section||(q.type==="mcq"||q.type==="truefalse"||q.type==="fill"?"mcq":q.type==="custom"?"extra":q.type);}
let selectedIds=[];try{selectedIds=JSON.parse(localStorage.getItem("papers_selected")||"[]");}catch(e){selectedIds=[];}
function saveSelected(){try{localStorage.setItem("papers_selected",JSON.stringify(selectedIds));}catch(e){}if(window.__papersReady&&typeof dbQueueSync==="function")dbQueueSync();}
function isSelected(id){return selectedIds.includes(id);}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function esc(s){return String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function fillClasses(el,all){el.innerHTML=(all?'<option value="">All Classes</option>':"")+CLASSES.map(c=>`<option>${c}</option>`).join("");}
function fillSubjects(el,cls,all){el.innerHTML=(all?'<option value="">All Subjects</option>':"")+(SUBJECTS[cls]||[]).map(s=>`<option>${s}</option>`).join("");}
const TITLES={dashboard:["Dashboard","Punjab Board paper making, made simple for teachers."],bank:["Question Bank","Add MCQs, short and long questions by class, subject and chapter."],builder:["Paper Builder","Set sections and marks — total is calculated automatically."],preview:["Preview & Export","Check the A4 paper, then download Word, PowerPoint, PDF or Excel."]};
function showView(v){document.querySelectorAll(".view").forEach(e=>e.classList.add("hidden"));$("view-"+v).classList.remove("hidden");
document.querySelectorAll(".nav").forEach(n=>n.classList.toggle("active",n.dataset.view===v));
$("pageTitle").textContent=TITLES[v][0];$("pageSub").textContent=TITLES[v][1];window.scrollTo(0,0);if(v==="builder"&&typeof renderBuilderBank==="function")renderBuilderBank();}
document.querySelectorAll(".nav").forEach(n=>n.onclick=()=>showView(n.dataset.view));

function renderStats(){$("stTotal").textContent=bank.length;if($("bankCount"))$("bankCount").textContent=bank.length;
$("stMcq").textContent=bank.filter(q=>["mcq","truefalse","fill"].includes(q.type)).length;
$("stShort").textContent=bank.filter(q=>q.type==="short").length;
$("stLong").textContent=bank.filter(q=>["long","custom"].includes(q.type)).length;
$("subjectChips").innerHTML=[...new Set(Object.values(SUBJECTS).flat())].map(s=>`<span>${s}</span>`).join("");
renderFlow();}
let flowClass="";
const CLASS_META={"Class 9":["9th","Matric Part I"],"Class 10":["10th","Matric Part II"],"First Year (11)":["11th","Intermediate Part I"],"Second Year (12)":["12th","Intermediate Part II"]};
function renderFlow(){
 $("classGrid").innerHTML=CLASSES.map(c=>`<button class="classcard ${c===flowClass?"sel":""}" onclick="selectClass('${c}')">
  <span class="classnum">${CLASS_META[c][0]}</span><b>${c}</b><small>${CLASS_META[c][1]} · ${SUBJECTS[c].length} subjects · ${bank.filter(q=>q.cls===c).length} questions</small></button>`).join("");
 if(flowClass){
  $("flowSubjectTitle").textContent=`Step 2 — ${flowClass}: Select Subject`;
  $("subjectGrid").innerHTML=SUBJECTS[flowClass].map(s=>{const n=bank.filter(q=>q.cls===flowClass&&q.subject===s).length;
   return `<button class="subjectcard" onclick="selectSubject('${s}')"><b>${s}</b><small>${n?n+" questions in bank":"Add questions in bank"}</small><span>Make Paper →</span></button>`;}).join("");
 }
 $("flowStep1").classList.toggle("hidden",!!flowClass);
 $("flowStep2").classList.toggle("hidden",!flowClass);
 $("stepDot1").classList.toggle("active",!flowClass);
 $("stepDot2").classList.toggle("active",!!flowClass);
}
function selectClass(c){flowClass=c;renderFlow();}
function selectSubject(s){
 $("pClass").value=flowClass;fillSubjects($("pSubject"),flowClass);$("pSubject").value=s;
 $("qClass").value=flowClass;fillSubjects($("qSubject"),flowClass);$("qSubject").value=s;
 fillChapters();fillPresets();showView("builder");
 toast(`${flowClass} — ${s} selected ✓`);
}
function quickStart(c){selectClass(c);showView("dashboard");}

function renderTable(){const fc=$("fClass").value,fs=$("fSubject").value,ft=$("fType").value,q=$("fSearch").value.toLowerCase();
const rows=bank.filter(x=>(!fc||x.cls===fc)&&(!fs||x.subject===fs)&&(!ft||x.type===ft)&&(!q||(x.text+" "+x.chapter).toLowerCase().includes(q)));
$("qTable").innerHTML=rows.map(x=>`<tr><td>${esc(x.cls)}</td><td>${esc(x.subject)}</td><td>${esc(x.chapter)}</td>
<td><span class="tag">${TYPE_LABEL[x.type]||x.type.toUpperCase()}</span></td><td>${esc(x.text)}${x.opts?`<br><small>${x.opts.map((o,i)=>"ABCD"[i]+") "+esc(o)).join(" &nbsp; ")} — <b>Ans: ${x.answer}</b></small>`:x.answer?`<br><small><b>Ans: ${esc(x.answer)}</b></small>`:""}</td>
<td>${x.marks}</td><td style="white-space:nowrap"><button class="iconbtn" onclick="editQ('${x.id}')" title="Edit">✎</button><button class="iconbtn" onclick="delQ('${x.id}')" title="Delete">🗑</button></td></tr>`).join("");
$("qEmpty").textContent=rows.length?rows.length+" question(s) shown.":"No questions match. Add one above.";}
function editQ(id){const x=bank.find(q=>q.id===id);if(!x)return;
if(!["mcq","short","long"].includes(x.type)){$("pClass").value=x.cls;fillSubjects($("pSubject"),x.cls);$("pSubject").value=x.subject;fillChapters();fillPresets();showView("builder");bbEdit(id);return;}$("qId").value=id;$("qClass").value=x.cls;fillSubjects($("qSubject"),x.cls);$("qSubject").value=x.subject;
$("qChapter").value=x.chapter;$("qType").value=x.type;$("qText").value=x.text;
if(x.opts){$("optA").value=x.opts[0];$("optB").value=x.opts[1];$("optC").value=x.opts[2];$("optD").value=x.opts[3];setAnswer(x.answer||"A");}
$("formTitle").textContent="Edit Question";toggleOpts();$("qMarks").value=x.marks;$("qDiff").value=x.diff||"Medium";syncSaveButtons();window.scrollTo(0,0);}
function delQ(id){if(!confirm("Delete this question?"))return;bank=bank.filter(q=>q.id!==id);selectedIds=selectedIds.filter(s=>s!==id);saveSelected();save();renderStats();renderTable();updateBuilder();toast("Question deleted");}
let sessionAdded=0,addNext=false;
function setAnswer(a){$("qAnswer").value=a;document.querySelectorAll(".optrow").forEach(r=>r.classList.toggle("correct",r.dataset.opt===a));}
document.querySelectorAll(".optletter").forEach(b=>b.onclick=()=>{setAnswer(b.dataset.answer);$("opt"+b.dataset.answer).focus();});
["A","B","C","D"].forEach(L=>$("opt"+L).addEventListener("input",()=>$("opt"+L).closest(".optrow").classList.remove("missing")));
function setQType(t){$("qType").value=t;toggleOpts();}
document.querySelectorAll(".typebtn").forEach(b=>b.onclick=()=>{setQType(b.dataset.qtype);$("qText").focus();});
function quickAdd(t){showView("bank");if($("qId").value)clearQuestion();setQType(t);
$("formTitle").textContent=t==="mcq"?"Add MCQ":t==="short"?"Add Short Question":"Add Long Question";
window.scrollTo(0,0);setTimeout(()=>$("qText").focus(),60);}
function syncSaveButtons(){const editing=!!$("qId").value,t=$("qType").value;
$("saveNextBtn").style.display=editing?"none":"";
$("saveNextBtn").textContent="✓ Save & Add Next "+(t==="mcq"?"MCQ":t==="short"?"Short":"Long");
$("saveBtn").textContent=editing?"Update Question":"Save Question";
$("sessionCount").textContent=sessionAdded?sessionAdded+" question(s) added this session ✓":"";}
function toggleOpts(){const t=$("qType").value;$("mcqOpts").style.display=t==="mcq"?"block":"none";
document.querySelectorAll(".typebtn").forEach(b=>b.classList.toggle("active",b.dataset.qtype===t));
$("qMarks").value=t==="mcq"?1:t==="short"?2:8;syncSaveButtons();}
$("qType").onchange=toggleOpts;
function clearQuestion(){const cls=$("qClass").value,sub=$("qSubject").value,ch=$("qChapter").value,t=$("qType").value,diff=$("qDiff").value;
$("qForm").reset();$("qId").value="";$("qClass").value=cls;fillSubjects($("qSubject"),cls);$("qSubject").value=sub;
$("qChapter").value=ch;$("qType").value=t;$("qDiff").value=diff;setAnswer("A");
$("formTitle").textContent=t==="mcq"?"Add MCQ":t==="short"?"Add Short Question":"Add Long Question";toggleOpts();}
$("resetForm").onclick=()=>{clearQuestion();$("qChapter").value="";toast("Form clear — class/subject wohi rakha hai");};
$("saveNextBtn").onclick=()=>addNext=true;
$("saveBtn").onclick=()=>addNext=false;
$("qForm").addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();addNext=true;$("qForm").requestSubmit();}});
$("qForm").onsubmit=e=>{e.preventDefault();const type=$("qType").value,editing=!!$("qId").value;
const item={id:$("qId").value||"q"+Date.now(),cls:$("qClass").value,subject:$("qSubject").value,chapter:$("qChapter").value.trim(),
type,text:$("qText").value.trim(),marks:+$("qMarks").value||1,diff:$("qDiff").value,
opts:type==="mcq"?[$("optA").value.trim(),$("optB").value.trim(),$("optC").value.trim(),$("optD").value.trim()]:null,
answer:type==="mcq"?$("qAnswer").value:null};
if(type==="mcq"&&item.opts.some(o=>!o)){"ABCD".split("").forEach((L,i)=>$("opt"+L).closest(".optrow").classList.toggle("missing",!item.opts[i]));
const first=item.opts.findIndex(o=>!o);$("opt"+"ABCD"[first]).focus();return toast("Charon options likhein — khaali wala red hai");}
const i=bank.findIndex(q=>q.id===item.id);if(i>=0)bank[i]=item;else{bank.unshift(item);sessionAdded++;}
save();renderStats();renderTable();updateBuilder();
const next=addNext&&!editing;addNext=false;clearQuestion();syncSaveButtons();
toast(editing?"Question updated ✓":next?"Saved ✓ — agla "+(type==="mcq"?"MCQ":type)+" likhein":"Question saved ✓");
if(next)setTimeout(()=>$("qText").focus(),40);};

const PRESETS={
 chapter25:{label:"Chapter Test 25 Marks",time:"45 Minutes",exam:"Chapter Test",nMcq:10,mMcq:1,nShort:6,aShort:5,mShort:2,nLong:2,aLong:1,mLong:5},
 chapter50:{label:"Chapter Test 50 Marks",time:"1 Hour 30 Minutes",exam:"Chapter Test",nMcq:15,mMcq:1,nShort:12,aShort:10,mShort:2,nLong:3,aLong:2,mLong:7.5},
 custom:{label:"Custom (teacher edited)",time:null,exam:null}};
// Punjab Board 2026-27 pattern (PECTAA pairing schemes) — har subject ka alag pattern
function boardPreset(){const cls=$("pClass").value,sub=$("pSubject").value,matric=cls.startsWith("Class");
 const P=(total,time,nMcq,nShort,aShort,nLong,aLong,mLong,note)=>({label:`2026-27 Board Pattern — ${cls} ${sub} (${total} marks)`,time,exam:"",nMcq,mMcq:1,nShort,aShort,mShort:2,nLong,aLong,mLong,note:note||""});
 if(matric){
  if(["Physics","Chemistry","Biology"].includes(sub))return P(60,"2 Hours",12,24,15,3,2,9);
  if(sub==="Mathematics")return P(75,"2 Hours 30 Minutes",15,27,18,5,3,8);
  if(sub==="Computer Science")return P(50,"2 Hours",10,18,12,3,2,8);
  if(sub==="English")return P(75,"2 Hours 30 Minutes",19,12,8,5,4,10,"English subjective special hota hai (comprehension, essay, letter) — Section II/III counts teacher apne paper ke mutabiq adjust karein.");
  if(sub==="Urdu")return P(75,"2 Hours 30 Minutes",15,15,10,5,4,10,"Urdu subjective special hota hai (khulasa, tashreeh, mazmoon) — Section II/III counts teacher adjust karein.");
  if(sub==="Islamiat")return P(100,"3 Hours",20,30,20,7,5,8,"Islamiat mein Hadith translation + notes bhi hote hain — woh Long/Custom mein add karein.");
  if(sub==="Pakistan Studies")return P(100,"3 Hours",20,37,25,5,3,10);
  return P(75,"2 Hours 30 Minutes",15,27,18,5,3,8);
 }
 if(["Physics","Chemistry","Biology","Statistics"].includes(sub))return P(85,"3 Hours",17,33,22,5,3,8);
 if(sub==="Mathematics"||sub==="Economics")return P(100,"3 Hours",20,37,25,5,3,10);
 if(sub==="Computer Science")return P(75,"2 Hours 30 Minutes",15,27,18,5,3,8);
 if(sub==="English"||sub==="Urdu")return P(100,"3 Hours",20,15,10,7,6,10,sub+" subjective special hota hai — Section II/III counts teacher apne paper ke mutabiq adjust karein.");
 if(sub==="Islamiat")return P(50,"2 Hours",10,16,10,3,2,10,"Islamiat mein Hadith translation (4 marks) bhi hota hai — Custom section mein add karein.");
 if(sub==="Pakistan Studies")return P(50,"2 Hours",10,18,12,3,2,8);
 return P(85,"3 Hours",17,33,22,5,3,8);}
function presetKeys(){return $("pMode").value==="chapter"?["chapter25","chapter50","custom"]:["board","custom"];}
function fillPresets(keep){const ks=presetKeys();
 $("pPreset").innerHTML=ks.map(k=>`<option value="${k}">${k==="board"?boardPreset().label:PRESETS[k].label}</option>`).join("");
 $("pPreset").value=keep&&ks.includes(keep)?keep:ks[0];applyPreset();}
function applyPreset(){const key=$("pPreset").value;const p=key==="board"?boardPreset():PRESETS[key];
 if(!p||key==="custom"){$("presetNote").textContent="Custom pattern — teacher counts/marks as set below.";updateBuilder();return;}
 ["nMcq","mMcq","nShort","aShort","mShort","nLong","aLong","mLong"].forEach(id=>$(id).value=p[id]);
 $("pTime").value=p.time;
 if($("pMode").value==="chapter"&&$("pChapter").value)$("pExam").value="Chapter Test — "+$("pChapter").value;
 const total=p.nMcq*p.mMcq+p.aShort*p.mShort+p.aLong*p.mLong;
 $("presetNote").textContent=`${p.label} = ${total} marks · ${p.time}. Teacher counts/marks neeche badal sakta hai.${p.note?" "+p.note:""}`;
 updateBuilder();}
function fillChapters(){const chs=[...new Set(bank.filter(q=>q.cls===$("pClass").value&&q.subject===$("pSubject").value).map(q=>q.chapter))].sort();
$("pChapter").innerHTML=chs.length?chs.map(c=>`<option>${esc(c)}</option>`).join(""):'<option value="">No chapters in bank for this class/subject</option>';
$("chapterWrap").style.display=$("pMode").value==="chapter"?"block":"none";}
function pool(type){let ch=$("pChapters").value.toLowerCase().split(",").map(s=>s.trim()).filter(Boolean);
if($("pMode").value==="chapter"&&$("pChapter").value)ch=[$("pChapter").value.toLowerCase()];
return bank.filter(q=>q.cls===$("pClass").value&&q.subject===$("pSubject").value&&qSection(q)===type&&(!ch.length||ch.some(c=>q.chapter.toLowerCase().includes(c))));}
function extraSelected(){return pool("extra").filter(q=>isSelected(q.id));}
function updateBuilder(){const ex=extraSelected();const exMarks=ex.reduce((a,q)=>a+(+q.marks||0),0);
const t=(+$("aShort").value)*(+$("mShort").value)+(+$("aLong").value)*(+$("mLong").value)+(+$("nMcq").value)*(+$("mMcq").value)+exMarks;
$("totalMarks").textContent=t;
$("availInfo").textContent=`Available: ${pool("mcq").length} Objective · ${pool("short").length} Short · ${pool("long").length} Long · ${ex.length} Extra selected for ${$("pClass").value} ${$("pSubject").value}`;
if(typeof renderBuilderBank==="function")renderBuilderBank();refreshLive();}
["nMcq","mMcq","nShort","aShort","mShort","nLong","aLong","mLong"].forEach(id=>$(id).oninput=()=>{if($("pPreset").value!=="custom"){$("pPreset").value="custom";$("presetNote").textContent="Custom pattern — teacher changed counts/marks.";}updateBuilder();});
$("pChapters").oninput=updateBuilder;
$("pMode").onchange=()=>{fillChapters();fillPresets();};
$("pPreset").onchange=applyPreset;
$("pChapter").onchange=()=>{if($("pMode").value==="chapter")$("pExam").value="Chapter Test — "+$("pChapter").value;updateBuilder();};
$("pClass").onchange=()=>{fillSubjects($("pSubject"),$("pClass").value);fillChapters();fillPresets();};
$("pSubject").onchange=()=>{fillChapters();fillPresets();};
let liveSeed=20261222;
function seededOrder(arr){return [...arr].sort((a,b)=>{const h=x=>{let v=liveSeed;const t=String(x.id)+x.text;for(let i=0;i<t.length;i++)v=((v<<5)-v+t.charCodeAt(i))|0;return v>>>0;};return h(a)-h(b);});}
function pick(type,n){n=Math.max(0,n);const items=pool(type);
const sel=selectedIds.map(id=>items.find(q=>q.id===id)).filter(Boolean);
const autoEl=$("bbAutoFill");const auto=!autoEl||autoEl.checked;
if(!auto)return sel.slice(0,n);
const rest=seededOrder(items.filter(q=>!isSelected(q.id)));
return [...sel,...rest].slice(0,n);}
function buildPaper(){const mcq=pick("mcq",+$("nMcq").value),sh=pick("short",+$("nShort").value),lo=pick("long",+$("nLong").value),extra=extraSelected();
return {school:$("pSchool").value,logo:academyLogo,exam:$("pExam").value,date:$("pDate").value,cls:$("pClass").value,subject:$("pSubject").value,
time:$("pTime").value,code:$("pCode").value,mcq,sh,lo,extra,aShort:+$("aShort").value,aLong:+$("aLong").value,
mMcq:+$("mMcq").value,mShort:+$("mShort").value,mLong:+$("mLong").value,total:$("totalMarks").textContent};}
function refreshLive(){if(!$("livePaper")||!$("pClass").value)return;currentPaper=buildPaper();renderPaper();
const miss=[];if(currentPaper.mcq.length<+$("nMcq").value)miss.push(`MCQs ${currentPaper.mcq.length}/${$("nMcq").value}`);
if(currentPaper.sh.length<+$("nShort").value)miss.push(`Short ${currentPaper.sh.length}/${$("nShort").value}`);
if(currentPaper.lo.length<+$("nLong").value)miss.push(`Long ${currentPaper.lo.length}/${$("nLong").value}`);
$("liveStatus").textContent=miss.length?`Live update ho raha hai — bank short: ${miss.join(" · ")}`:`Live update ho raha hai — ${currentPaper.cls} ${currentPaper.subject} · ${currentPaper.total} marks`;}
function shuffleLive(){liveSeed=(Math.random()*1e9)|0;refreshLive();toast("Questions shuffled ✓");}
function generate(){localStorage.setItem("papers_school",$("pSchool").value);refreshLive();showView("preview");
const miss=[];if(currentPaper.mcq.length<+$("nMcq").value)miss.push("MCQs");if(currentPaper.sh.length<+$("nShort").value)miss.push("Short");if(currentPaper.lo.length<+$("nLong").value)miss.push("Long");
toast(miss.length?"Paper ready — bank short on: "+miss.join(", "):"Paper ready ✓");}
$("generateBtn").onclick=generate;$("regenBtn").onclick=shuffleLive;$("liveShuffle").onclick=shuffleLive;$("liveExport").onclick=generate;
document.querySelectorAll("#view-builder input,#view-builder select").forEach(el=>{el.addEventListener("input",()=>{setTimeout(refreshLive,0);if(window.__papersReady&&typeof dbQueueSync==="function")dbQueueSync();});el.addEventListener("change",()=>{setTimeout(refreshLive,0);if(window.__papersReady&&typeof dbQueueSync==="function")dbQueueSync();});});
function paperHTML(p){const d=p.date?new Date(p.date+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"";
const sec=(title,inst,items,marks,opts)=>items.length?`<h3 class="sec">${title}</h3><p class="inst">${inst}</p><ol>${items.map(q=>{const m=marks===null?(+q.marks||0):marks;return `<li>${q.label?`<b>${esc(q.label)}: </b>`:""}${esc(q.text)}${m?`<span class="marks">(${m})</span>`:""}${opts&&q.opts?`<div class="opts">${q.opts.map((o,i)=>`<span>(${"abcd"[i]}) ${esc(o)}</span>`).join("")}</div>`:""}</li>`;}).join("")}</ol>`:"";
return `<div class="phead">${p.logo?`<img class="plogo" src="${p.logo}" alt="School / academy logo">`:""}<h2>${esc(p.school)}</h2><p><b>${esc(p.exam)}</b></p><p>${esc(p.cls)} — ${esc(p.subject)}${p.code?" &nbsp;|&nbsp; Paper Code: "+esc(p.code):""}</p></div>
<div class="roll">Name: ______________________ &nbsp;&nbsp; Roll No: ______________ &nbsp;&nbsp; Section: ________</div>
<div class="meta"><span><b>Time Allowed:</b> ${esc(p.time)}</span><span><b>Total Marks:</b> ${p.total}</span>${d?`<span><b>Date:</b> ${d}</span>`:""}</div>
<p class="inst">Note: Attempt all questions. Read each question carefully before answering.</p>
${sec("SECTION I — MCQs",`Attempt all questions. Each question carries ${p.mMcq} mark(s).`,p.mcq,p.mMcq,true)}
${sec("SECTION II — Short Questions",`Attempt any ${p.aShort} questions. Each question carries ${p.mShort} marks.`,p.sh,p.mShort,false)}
${sec("SECTION III — Long Questions",`Attempt any ${p.aLong} questions. Each question carries ${p.mLong} marks.`,p.lo,p.mLong,false)}
${sec("SECTION IV — Extra / Custom Questions","Attempt all questions in this section.",p.extra||[],null,true)}
<p style="text-align:center;margin-top:26px">— Best of Luck —</p>`;}
function renderPaper(){if(!currentPaper)return;const html=paperHTML(currentPaper);$("paper").innerHTML=html;if($("livePaper"))$("livePaper").innerHTML=html;
const key="<h2>Section I Answer Key (Teacher Copy)</h2><p>"+currentPaper.mcq.map((q,i)=>`${i+1}. <b>${esc(q.type==="truefalse"?(q.answer==="A"?"True":"False"):q.answer||"—")}</b>`).join(" &nbsp;·&nbsp; ")+"</p>";
$("keyBox").style.display=$("showKey").checked?"block":"none";$("keyBox").innerHTML=key;
if($("liveKey")){$("liveKey").style.display=$("showKey").checked?"block":"none";$("liveKey").innerHTML=key;}}
$("showKey").onchange=renderPaper;
$("pLogo").onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();
 img.onload=()=>{const scale=Math.min(1,400/Math.max(img.width,img.height));const c=document.createElement("canvas");
  c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);setLogo(c.toDataURL("image/png"));URL.revokeObjectURL(img.src);toast("Logo added ✓");};
 img.onerror=()=>toast("Could not read that logo image");img.src=URL.createObjectURL(f);};
$("removeLogo").onclick=()=>{setLogo("");$("pLogo").value="";toast("Logo removed");};
function download(name,content,type){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
function fname(ext){return currentPaper?`${currentPaper.cls.replace(/[^a-z0-9]+/gi,"-")}-${currentPaper.subject.replace(/\s+/g,"-")}-Paper.${ext}`:"paper."+ext;}
$("dlWord").onclick=()=>{if(!currentPaper)return toast("Generate a paper first");
download(fname("doc"),`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:Georgia,serif}h2,h3{text-align:center}.opts{margin-left:20px}.marks{float:right}.plogo{width:72px;height:72px;display:block;margin:0 auto 6px}.phead{text-align:center}</style></head><body>${paperHTML(currentPaper)}</body></html>`,"application/msword");toast("Word file downloaded ✓");};
$("dlPdf").onclick=()=>{if(!currentPaper)return toast("Generate a paper first");toast("Choose 'Save as PDF' in print dialog");setTimeout(()=>window.print(),350);};
$("dlExcel").onclick=()=>{if(!currentPaper)return toast("Generate a paper first");const p=currentPaper;
const row=(s,i,q,m)=>`<tr><td>${s}</td><td>${i+1}</td><td>${esc(q.chapter)}</td><td>${esc(q.text)}</td><td>${q.opts?esc(q.opts.join(" | ")):""}</td><td>${q.answer||""}</td><td>${m}</td></tr>`;
download(fname("xls"),`<html><head><meta charset="utf-8"></head><body>${p.logo?`<img src="${p.logo}" width="72" height="72" alt="School / academy logo">`:""}<h2>${esc(p.school)} — ${esc(p.cls)} ${esc(p.subject)} (Total ${p.total})</h2>
<table border="1"><tr><th>Section</th><th>No</th><th>Chapter</th><th>Question</th><th>Options</th><th>Answer</th><th>Marks</th></tr>
${p.mcq.map((q,i)=>row("I Objective",i,q,p.mMcq)).join("")}${p.sh.map((q,i)=>row("II Short",i,q,p.mShort)).join("")}${p.lo.map((q,i)=>row("III Long",i,q,p.mLong)).join("")}${(p.extra||[]).map((q,i)=>row("IV Extra",i,q,q.marks)).join("")}
</table></body></html>`,"application/vnd.ms-excel");toast("Excel file downloaded ✓");};
$("exportJson").onclick=()=>download("papers-question-bank.json",JSON.stringify(bank,null,2),"application/json");
$("importJson").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!Array.isArray(d))throw 0;bank=d;save();renderStats();renderTable();updateBuilder();toast("Question bank imported ✓");}catch{toast("Invalid backup file");}});};
// ---------- PowerPoint (.pptx) export: minimal OOXML zip, no library ----------
const CRC_TABLE=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
function crc32(bytes){let c=0xFFFFFFFF;for(let i=0;i<bytes.length;i++)c=CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
function zipStore(files){const enc=new TextEncoder();const chunks=[];const central=[];let offset=0;
 for(const [name,data] of files){const nameB=enc.encode(name);const body=typeof data==="string"?enc.encode(data):data;const crc=crc32(body);
  const lh=new DataView(new ArrayBuffer(30));lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);
  lh.setUint16(8,0,true);lh.setUint16(10,0,true);lh.setUint16(12,0x21,true);lh.setUint32(14,crc,true);
  lh.setUint32(18,body.length,true);lh.setUint32(22,body.length,true);lh.setUint16(26,nameB.length,true);lh.setUint16(28,0,true);
  chunks.push(new Uint8Array(lh.buffer),nameB,body);
  const ch=new DataView(new ArrayBuffer(46));ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);
  ch.setUint16(8,0x0800,true);ch.setUint16(10,0,true);ch.setUint16(12,0,true);ch.setUint16(14,0x21,true);ch.setUint32(16,crc,true);
  ch.setUint32(20,body.length,true);ch.setUint32(24,body.length,true);ch.setUint16(28,nameB.length,true);
  ch.setUint32(42,offset,true);central.push(new Uint8Array(ch.buffer),nameB);
  offset+=30+nameB.length+body.length;}
 const cdSize=central.reduce((a,c)=>a+c.length,0);
 const end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);
 end.setUint16(10,files.length,true);end.setUint32(12,cdSize,true);end.setUint32(16,offset,true);
 return new Blob([...chunks,...central,new Uint8Array(end.buffer)],{type:"application/vnd.openxmlformats-officedocument.presentationml.presentation"});}
function xesc(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
const EMU=914400;
function txBox(id,x,y,w,h,paras){const ps=paras.map(p=>`<a:p><a:pPr algn="${p.align||"l"}" spcAft="${(p.after??8)*100}"><a:lnSpc><a:spcPct val="110000"/></a:lnSpc></a:pPr><a:r><a:rPr lang="en-US" sz="${(p.sz||20)*100}"${p.b?' b="1"':""} dirty="0"><a:solidFill><a:srgbClr val="${p.color||"14211E"}"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${xesc(p.t)}</a:t></a:r></a:p>`).join("");
 return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="TextBox ${id}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${Math.round(x*EMU)}" y="${Math.round(y*EMU)}"/><a:ext cx="${Math.round(w*EMU)}" cy="${Math.round(h*EMU)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr wrap="square"><a:normAutofit/></a:bodyPr><a:lstStyle/>${ps}</p:txBody></p:sp>`;}
function rect(id,x,y,w,h,color){return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="Bar ${id}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${Math.round(x*EMU)}" y="${Math.round(y*EMU)}"/><a:ext cx="${Math.round(w*EMU)}" cy="${Math.round(h*EMU)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${color}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr/><a:lstStyle/><a:p/></p:txBody></p:sp>`;}
function picShape(id,x,y,w,h){return `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="Academy Logo"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="${Math.round(x*EMU)}" y="${Math.round(y*EMU)}"/><a:ext cx="${Math.round(w*EMU)}" cy="${Math.round(h*EMU)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;}
function slideXML(shapes){return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${shapes}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;}
const PPTX_THEME=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Papers"><a:themeElements><a:clrScheme name="Papers"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="1A3D3E"/></a:dk2><a:lt2><a:srgbClr val="EEF4F7"/></a:lt2><a:accent1><a:srgbClr val="B0D136"/></a:accent1><a:accent2><a:srgbClr val="1A3D3E"/></a:accent2><a:accent3><a:srgbClr val="4A5852"/></a:accent3><a:accent4><a:srgbClr val="F59E0B"/></a:accent4><a:accent5><a:srgbClr val="2563EB"/></a:accent5><a:accent6><a:srgbClr val="DC2626"/></a:accent6><a:hlink><a:srgbClr val="0563C1"/></a:hlink><a:folHlink><a:srgbClr val="954F72"/></a:folHlink></a:clrScheme><a:fontScheme name="Papers"><a:majorFont><a:latin typeface="Calibri"/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/></a:minorFont></a:fontScheme><a:fmtScheme name="Papers"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`;
const PPTX_MASTER=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr><a:defRPr sz="3200" b="1"/></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr><a:defRPr sz="2000"/></a:lvl1pPr></p:bodyStyle><p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>`;
const PPTX_LAYOUT=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank"><p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
function relsXML(items){return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${items.map(i=>`<Relationship Id="${i[0]}" Type="${i[1]}" Target="${i[2]}"/>`).join("")}</Relationships>`;}
const REL="http://schemas.openxmlformats.org/officeDocument/2006/relationships/";
function buildPptx(p){const slides=[];const d=p.date?new Date(p.date+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"";
 const hasLogo=!!(p.logo&&p.logo.startsWith("data:image/png"));
 slides.push({image:hasLogo,shapes:rect(2,0,0,13.333,0.18,"B0D136")+(hasLogo?picShape(3,5.92,0.45,1.5,1.5):"")+
  txBox(4,0.7,hasLogo?2.15:1.1,11.93,4.6,[
   {t:p.school,sz:40,b:1,align:"ctr",color:"1A3D3E",after:14},
   {t:p.exam,sz:28,b:1,align:"ctr",color:"5D7A0F",after:12},
   {t:`${p.cls} — ${p.subject}${p.code?"  |  Paper Code: "+p.code:""}`,sz:24,align:"ctr",after:10},
   {t:`Time Allowed: ${p.time}    Total Marks: ${p.total}${d?"    Date: "+d:""}`,sz:20,align:"ctr",color:"475569"}])});
 const chunk=(arr,n)=>{const out=[];for(let i=0;i<arr.length;i+=n)out.push(arr.slice(i,i+n));return out;};
 const section=(title,inst,items,per,fmt)=>{chunk(items,per).forEach((part,ci)=>{
   const paras=[{t:inst,sz:16,color:"4A5852",after:14}];
   part.forEach((q,i)=>{fmt(q,ci*per+i).forEach(line=>paras.push(line));});
   slides.push({shapes:rect(2,0,0,13.333,0.95,"1A3D3E")+
    txBox(3,0.6,0.18,12.1,0.65,[{t:title+(chunk(items,per).length>1?` (${ci+1}/${chunk(items,per).length})`:""),sz:27,b:1,color:"FFFFFF",after:0}])+
    txBox(4,0.7,1.2,11.93,5.7,paras)+
    txBox(5,0.7,7.02,11.93,0.35,[{t:`${p.school}  ·  ${p.cls} ${p.subject}`,sz:12,color:"7B8781",after:0}] )});});};
 section("SECTION I — MCQs",`Attempt all questions. Each question carries ${p.mMcq} mark(s).`,p.mcq,4,(q,i)=>[
   {t:`Q${i+1}. ${q.text}  (${p.mMcq})`,sz:21,b:1,after:3},
   ...(q.opts?[{t:q.opts.map((o,j)=>`(${"abcd"[j]}) ${o}`).join("     "),sz:19,color:"334155",after:14}]:[])]);
 section("SECTION II — Short Questions",`Attempt any ${p.aShort} questions. Each question carries ${p.mShort} marks.`,p.sh,6,(q,i)=>[
   {t:`Q${i+1}. ${q.text}  (${p.mShort})`,sz:21,after:16}]);
 section("SECTION III — Long Questions",`Attempt any ${p.aLong} questions. Each question carries ${p.mLong} marks.`,p.lo,4,(q,i)=>[
   {t:`Q${i+1}. ${q.text}  (${p.mLong})`,sz:21,after:18}]);
 section("SECTION IV — Extra / Custom Questions","Attempt all questions in this section.",p.extra||[],4,(q,i)=>[
   {t:`Q${i+1}. ${q.label?q.label+": ":""}${q.text}${+q.marks?"  ("+q.marks+")":""}`,sz:21,b:1,after:3},
   ...(q.opts?[{t:q.opts.map((o,j)=>`(${"abcd"[j]}) ${o}`).join("     "),sz:19,color:"334155",after:14}]:[{t:"",sz:8,after:10}])]);
 if(p.mcq.length)slides.push({shapes:rect(2,0,0,13.333,0.95,"5D7A0F")+
   txBox(3,0.6,0.18,12.1,0.65,[{t:"Section I Answer Key (Teacher Copy)",sz:27,b:1,color:"FFFFFF",after:0}])+
   txBox(4,0.7,1.4,11.93,5.4,[{t:p.mcq.map((q,i)=>`${i+1}. ${q.type==="truefalse"?(q.answer==="A"?"True":"False"):q.answer||"—"}`).join("    "),sz:24,after:10}])});
 const files=[];
 const overrides=slides.map((s,i)=>`<Override PartName="/ppt/slides/slide${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("");
 files.push(["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${overrides}</Types>`]);
 files.push(["_rels/.rels",relsXML([["rId1",REL+"officeDocument","ppt/presentation.xml"]])]);
 files.push(["ppt/presentation.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slides.map((s,i)=>`<p:sldId id="${256+i}" r:id="rId${i+2}"/>`).join("")}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`]);
 files.push(["ppt/_rels/presentation.xml.rels",relsXML([["rId1",REL+"slideMaster","slideMasters/slideMaster1.xml"],...slides.map((s,i)=>["rId"+(i+2),REL+"slide",`slides/slide${i+1}.xml`])])]);
 files.push(["ppt/slideMasters/slideMaster1.xml",PPTX_MASTER]);
 files.push(["ppt/slideMasters/_rels/slideMaster1.xml.rels",relsXML([["rId1",REL+"slideLayout","../slideLayouts/slideLayout1.xml"],["rId2",REL+"theme","../theme/theme1.xml"]])]);
 files.push(["ppt/slideLayouts/slideLayout1.xml",PPTX_LAYOUT]);
 files.push(["ppt/slideLayouts/_rels/slideLayout1.xml.rels",relsXML([["rId1",REL+"slideMaster","../slideMasters/slideMaster1.xml"]])]);
 files.push(["ppt/theme/theme1.xml",PPTX_THEME]);
 slides.forEach((s,i)=>{files.push([`ppt/slides/slide${i+1}.xml`,slideXML(s.shapes)]);
  const rel=[["rId1",REL+"slideLayout","../slideLayouts/slideLayout1.xml"]];
  if(s.image)rel.push(["rId2",REL+"image","../media/image1.png"]);
  files.push([`ppt/slides/_rels/slide${i+1}.xml.rels`,relsXML(rel)]);});
 if(hasLogo){const b64=p.logo.split(",")[1];const bin=atob(b64);const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);files.push(["ppt/media/image1.png",bytes]);}
 return zipStore(files);}
function downloadBlob(name,blob){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
$("dlPptx").onclick=()=>{if(!currentPaper)return toast("Generate a paper first");
 downloadBlob(fname("pptx"),buildPptx(currentPaper));toast("PowerPoint file downloaded ✓");};

// ---------- Section-wise Add + Bank inside Paper Builder (easy to use) ----------
// Alag Question Bank page khatam — har section ke sath hi Add button hai.
// Add dabate hi usi section ke neeche Title/Question aur Options aa jate hain.
const SECS=["mcq","short","long","extra"];
const SEC_NEED={mcq:() => +$("nMcq").value,short:() => +$("nShort").value,long:() => +$("nLong").value,extra:() => 0};
const SEC_DEFAULT_TYPE={mcq:"mcq",short:"short",long:"long",extra:"custom"};
let secState={section:"",type:"mcq",answer:"A",editId:"",session:0};
let secShownIds={mcq:[],short:[],long:[],extra:[]};
function secChapters(){return [...new Set(bank.filter(q=>q.cls===$("pClass").value&&q.subject===$("pSubject").value).map(q=>q.chapter))].sort();}
function secCloseForms(except){SECS.forEach(s=>{if(s!==except){const f=$("secForm-"+s);if(f){f.classList.add("hidden");f.innerHTML="";}}});}
function secAdd(section,type){secOpenForm(section,type,null);}
function secOpenForm(section,type,item){
 secCloseForms(section);secState={section,type,answer:item&&item.answer&&["A","B","C","D"].includes(item.answer)?item.answer:"A",editId:item?item.id:"",session:secState.session};
 const f=$("secForm-"+section);const isMcq=type==="mcq",isTf=type==="truefalse",isFill=type==="fill",isCustom=type==="custom";
 const defMarks=item?item.marks:(section==="mcq"?+$("mMcq").value||1:section==="short"?+$("mShort").value||2:section==="long"?+$("mLong").value||8:5);
 const chapter=item?item.chapter:($("pMode").value==="chapter"?($("pChapter").value||""):"");
 f.innerHTML=`
  <h4>${item?"Edit":"Add"} ${TYPE_LABEL[type]||type} — ${SECTION_LABEL[section]}</h4>
  <label class="full">Title / Question<textarea id="sfText" rows="2" placeholder="${isCustom?"Jo chahen likhein — essay topic, translation, diagram, note…":"Question likhein…"}">${item?esc(item.text):""}</textarea></label>
  ${isMcq?`<p class="mcqhint">Options likhein, phir <b>sahi jawab wale letter (A / B / C / D)</b> par click karein — woh green ho jayega.</p>
  <div class="optgrid">${["A","B","C","D"].map((L,i)=>`
   <div class="optrow sf-optrow" data-opt="${L}"><button type="button" class="optletter" onclick="secSetAnswer('${L}')">${L}</button>
   <input id="sfOpt${L}" placeholder="Option ${L}…" value="${item&&item.opts?esc(item.opts[i]||""):""}"><span class="optcorrect">✓ Correct</span></div>`).join("")}</div>`:""}
  ${isTf?`<p class="mcqhint">Sahi jawab select karein:</p><div class="bb-tfbtns">
   <button type="button" class="btn sf-tf" data-answer="A" onclick="secSetAnswer('A')">✓ True</button>
   <button type="button" class="btn sf-tf" data-answer="B" onclick="secSetAnswer('B')">✗ False</button></div>`:""}
  ${isFill?`<label class="full">Correct answer (teacher key ke liye — paper mein show nahi hoga)<input id="sfFillAnswer" placeholder="e.g. Newton" value="${item&&item.answer?esc(item.answer):""}"></label>`:""}
  ${isCustom?`<label class="full">Label (optional)<input id="sfLabel" placeholder="e.g. Essay / Translation / Numerical / Diagram" value="${item?esc(item.label||""):""}"></label>`:""}
  <div class="formgrid">
   <label>Chapter / Topic<input id="sfChapter" list="sfChapterList" placeholder="e.g. Chapter 1" value="${esc(chapter)}">
   <datalist id="sfChapterList">${secChapters().map(c=>`<option value="${esc(c)}">`).join("")}</datalist></label>
   <label>Marks<input id="sfMarks" type="number" min="0" step="0.5" value="${defMarks}"></label>
   <label>Difficulty<select id="sfDiff"><option>Easy</option><option ${!item||item.diff==="Medium"?"selected":""}>Medium</option><option ${item&&item.diff==="Hard"?"selected":""}>Hard</option></select></label>
  </div>
  <label class="check"><input type="checkbox" id="sfAddToPaper" ${!item||isSelected(item.id)?"checked":""}> Save karte hi is paper mein add kar do</label>
  <div class="sec-autobar">
   <span class="sec-status" id="sfStatus">✎ Likhte hi auto-save ho jayega — Save dabane ki zaroorat nahi</span>
   <button class="btn primary" type="button" onclick="secAddAnother()">＋ Add another ${TYPE_LABEL[type]||type}</button>
   <button class="btn ghost" type="button" onclick="secCloseForms()">Close</button>
  </div>
  <p class="muted">${$("pClass").value} · ${$("pSubject").value} mein auto-save hoga. <b>Ctrl + Enter</b> = Add another.</p>`;
 f.classList.remove("hidden");secSetAnswer(secState.answer);
 f.oninput=()=>secAutoSaveSoon();f.onchange=()=>secAutoSaveSoon();
 f.onkeydown=e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();secAddAnother();}};
 setTimeout(()=>{const t=$("sfText");if(t)t.focus();},60);}
function secSetAnswer(a){secState.answer=a;if(typeof secAutoSaveSoon==="function")secAutoSaveSoon();
 document.querySelectorAll(".sf-optrow").forEach(r=>r.classList.toggle("correct",r.dataset.opt===a));
 document.querySelectorAll(".sf-tf").forEach(b=>b.classList.toggle("primary",b.dataset.answer===a));}
let secAutoTimer=null;
function secStatus(msg,ok){const el=$("sfStatus");if(el){el.textContent=msg;el.classList.toggle("ok",!!ok);}}
function secAutoSaveSoon(){clearTimeout(secAutoTimer);secAutoTimer=setTimeout(secAutoSave,500);}
function secAutoSave(){const {section,type}=secState;const textEl=$("sfText");if(!textEl)return false;
 const text=textEl.value.trim();
 if(!text){secStatus("✎ Title / Question likhein — likhte hi auto-save ho jayega");return false;}
 let opts=null,answer=null;
 if(type==="mcq"){opts=["A","B","C","D"].map(L=>$("sfOpt"+L).value.trim());
  "ABCD".split("").forEach((L,i)=>$("sfOpt"+L).closest(".optrow").classList.toggle("missing",!opts[i]&&!!text));
  if(opts.some(o=>!o)){secStatus("Charon options likhein — poora hote hi auto-save ho jayega");return false;}
  answer=secState.answer;}
 else if(type==="truefalse"){opts=["True","False"];answer=secState.answer==="B"?"B":"A";}
 else if(type==="fill"){answer=$("sfFillAnswer").value.trim()||null;}
 const isNew=!secState.editId;
 const item={id:secState.editId||"q"+Date.now()+Math.floor(Math.random()*999),
  cls:$("pClass").value,subject:$("pSubject").value,
  chapter:$("sfChapter").value.trim()||"General",type,section,
  label:type==="custom"?$("sfLabel").value.trim():"",text,opts,answer,
  marks:+$("sfMarks").value||0,diff:$("sfDiff").value,updatedAt:Date.now()};
 secState.editId=item.id;
 const i=bank.findIndex(q=>q.id===item.id);
 if(i>=0)bank[i]=item;else{bank.unshift(item);secState.session++;}
 if($("sfAddToPaper").checked&&!isSelected(item.id))selectedIds.push(item.id);
 if(!$("sfAddToPaper").checked)selectedIds=selectedIds.filter(s=>s!==item.id);
 saveSelected();save();renderStats();renderTable();fillChapters();updateBuilder();
 secStatus("✓ Auto-saved "+new Date().toLocaleTimeString()+" — paper mein add ho gaya",true);
 return true;}
function secAddAnother(){const {section,type}=secState;
 const textEl=$("sfText");
 if(textEl&&textEl.value.trim()&&!secAutoSave()){toast("Pehle ye question poora karein — options reh gaye hain");return;}
 const chapter=$("sfChapter")?$("sfChapter").value:"";
 secOpenForm(section,type,null);
 const c=$("sfChapter");if(c&&chapter)c.value=chapter;}
function secEdit(id){const x=bank.find(q=>q.id===id);if(!x)return;
 showView("builder");const sec=qSection(x);secOpenForm(sec,x.type,x);
 setTimeout(()=>$("secBlock-"+sec).scrollIntoView({behavior:"smooth",block:"start"}),60);}
function bbEdit(id){secEdit(id);}
function secDuplicate(id){const x=bank.find(q=>q.id===id);if(!x)return;
 const copy={...x,id:"q"+Date.now()+Math.floor(Math.random()*999),opts:x.opts?[...x.opts]:null};
 bank.splice(bank.findIndex(q=>q.id===id),0,copy);save();renderStats();renderTable();updateBuilder();
 toast("Copy ban gayi — edit karke naya question bana lein");}
function secToggleSelect(id){if(isSelected(id))selectedIds=selectedIds.filter(s=>s!==id);else selectedIds.push(id);
 saveSelected();updateBuilder();}
function secToggleBank(section){const b=$("secBank-"+section);b.classList.toggle("hidden");
 if(!b.classList.contains("hidden")){renderSections();setTimeout(()=>$("secSearch-"+section).focus(),60);}}
function secToggleBulk(section){$("secBulk-"+section).classList.toggle("hidden");
 $("secBulkMarks-"+section).value=section==="mcq"?+$("mMcq").value||1:section==="short"?+$("mShort").value||2:section==="long"?+$("mLong").value||8:5;}
function secSelectShown(section){let added=0;(secShownIds[section]||[]).forEach(id=>{if(!isSelected(id)){selectedIds.push(id);added++;}});
 saveSelected();updateBuilder();toast(added?added+" question(s) paper mein add ho gaye ✓":"Shown questions pehle se paper mein hain");}
function secBulkSave(section){const type=SEC_DEFAULT_TYPE[section];
 const chapter=$("secBulkChapter-"+section).value.trim()||"General";
 const lines=$("secBulkText-"+section).value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 if(!lines.length)return toast("Pehle questions paste karein");
 const items=[];let skipped=0;
 lines.forEach((line,idx)=>{const parts=line.split("|").map(s=>s.trim());
  const base={id:"q"+Date.now()+"_"+idx+"_"+Math.floor(Math.random()*9999),cls:$("pClass").value,subject:$("pSubject").value,
   chapter,type,section,label:"",marks:+$("secBulkMarks-"+section).value||0,diff:"Medium",opts:null,answer:null};
  if(type==="mcq"){if(parts.length<5||parts.slice(0,5).some(p=>!p)){skipped++;return;}
   base.text=parts[0];base.opts=parts.slice(1,5);
   const a=(parts[5]||"A").toUpperCase();base.answer=["A","B","C","D"].includes(a)?a:"A";}
  else base.text=line;
  items.push(base);});
 if(!items.length)return toast("Koi question add nahi hua — MCQ format: Question | A | B | C | D | B");
 bank=[...items,...bank];items.forEach(q=>{if(!isSelected(q.id))selectedIds.push(q.id);});
 secState.session+=items.length;saveSelected();save();renderStats();renderTable();fillChapters();updateBuilder();
 $("secBulkText-"+section).value="";$("secBulk-"+section).classList.add("hidden");
 toast(items.length+" question(s) add ho gaye ✓"+(skipped?" · "+skipped+" line(s) skip":""));}
function renderSections(){if(!$("secSelected-mcq")||!$("pClass").value)return;
 SECS.forEach(section=>{
  const inPool=pool(section);const sel=inPool.filter(q=>isSelected(q.id));
  const need=SEC_NEED[section]();
  const chip=$("secCount-"+section);
  if(chip)chip.textContent=section==="extra"
   ?(sel.length?sel.length+" selected · "+sel.reduce((a,q)=>a+(+q.marks||0),0)+" marks":"koi extra nahi")
   :sel.length+" / "+need+" selected"+(sel.length>need?" — zyada hain, pehle "+need+" jayenge":"");
  if(chip)chip.className="sec-count"+(section!=="extra"&&sel.length>need?" over":sel.length?" ok":"");
  const ordered=selectedIds.map(id=>sel.find(q=>q.id===id)).filter(Boolean);
  $("secSelected-"+section).innerHTML=ordered.length
   ?`<p class="sec-selhead">Paper mein selected (${ordered.length}):</p>`+ordered.map((x,i)=>`
     <div class="sec-selitem"><span class="sec-selnum">${i+1}</span>
     <span class="sec-seltext"><b>${TYPE_LABEL[x.type]||x.type}</b> · ${esc(x.text)} <small>(${esc(x.chapter)})</small></span>
     <button class="iconbtn" title="Edit" onclick="secEdit('${x.id}')">✎</button>
     <button class="iconbtn" title="Paper se remove" onclick="secToggleSelect('${x.id}')">✕</button></div>`).join("")
   :`<p class="muted sec-none">${section==="extra"?"Extra kuch nahi — chahen to upar Add Custom dabayen.":$("bbAutoFill").checked?"Abhi kuch select nahi — paper bank se auto-fill hoga. Apni marzi ke liye Add ya Bank se select karein.":"Auto-fill OFF hai aur kuch select nahi — is section mein paper khaali jayega. Add ya Bank se select karein."}</p>`;
  const listEl=$("secBankList-"+section);if(!listEl)return;
  const q=($("secSearch-"+section).value||"").toLowerCase();
  const rows=bank.filter(x=>x.cls===$("pClass").value&&x.subject===$("pSubject").value&&qSection(x)===section
    &&(!q||(x.text+" "+x.chapter+" "+(x.label||"")).toLowerCase().includes(q)))
    .sort((a,b)=>isSelected(b.id)-isSelected(a.id));
  secShownIds[section]=rows.map(x=>x.id);
  listEl.innerHTML=rows.length?rows.slice(0,100).map(x=>{const s=isSelected(x.id);
   return `<div class="bb-item ${s?"sel":""}">
    <button type="button" class="btn sm ${s?"primary":""} bb-addbtn" onclick="secToggleSelect('${x.id}')">${s?"✓ In Paper":"＋ Add to Paper"}</button>
    <div class="bb-main"><div class="bb-tags"><span class="tag">${TYPE_LABEL[x.type]||x.type}</span>
    <span class="bb-meta">${esc(x.chapter)} · ${x.marks} mark(s) · ${esc(x.diff||"Medium")}${x.label?" · "+esc(x.label):""}</span></div>
    <p>${esc(x.text)}</p>
    ${x.opts?`<small>${x.opts.map((o,i)=>`<span class="${"ABCD"[i]===x.answer?"bb-correct":""}">${"ABCD"[i]}) ${esc(o)}${"ABCD"[i]===x.answer?" ✓":""}</span>`).join(" &nbsp; ")}</small>`
      :x.answer?`<small>Answer: <b>${esc(x.answer)}</b></small>`:""}
    </div>
    <div class="bb-icons"><button class="iconbtn" title="Edit" onclick="secEdit('${x.id}')">✎</button>
    <button class="iconbtn" title="Duplicate" onclick="secDuplicate('${x.id}')">⧉</button>
    <button class="iconbtn" title="Delete" onclick="delQ('${x.id}')">🗑</button></div></div>`;}).join("")
   :`<p class="muted">Is section ke liye bank mein koi question nahi. Upar <b>Add</b> dabakar pehla question yahi likhein.</p>`;});}
function renderBuilderBank(){renderSections();}
SECS.forEach(s=>{const el=$("secSearch-"+s);if(el)el.addEventListener("input",renderSections);});
$("bbAutoFill").checked=localStorage.getItem("papers_autofill")!=="0";
$("bbAutoFill").addEventListener("change",()=>{localStorage.setItem("papers_autofill",$("bbAutoFill").checked?"1":"0");updateBuilder();});


// ---------- Database auto-save (api.php) + one Save button at the end ----------
let currentUser=JSON.parse(localStorage.getItem("papers_user")||"null");
let dbKey=localStorage.getItem("papers_db_key")||"" /* set your own key */; // auto-connect — koi button/box nahi
let dbTimer=null,dbSyncing=false,dbDirty=false;
function dbStatus(msg){const el=$("dbStatus");if(el)el.textContent=msg;}
function paperState(){const ids=["pMode","pPreset","pChapter","pSchool","pExam","pDate","pClass","pSubject","pTime","pCode","nMcq","mMcq","nShort","aShort","mShort","nLong","aLong","mLong","pChapters"];
 const s={selectedIds,autoFill:$("bbAutoFill").checked,showKey:$("showKey").checked,updatedAt:Date.now()};
 ids.forEach(id=>{if($(id))s[id]=$(id).value;});return s;}
function savePaperStateLocal(){try{localStorage.setItem("papers_state",JSON.stringify(paperState()));}catch(e){}}
function applyPaperState(s){if(!s)return;
 if(s.pSchool==="Government Higher Secondary School, Lahore")s.pSchool="";
 if(s.pExam==="Annual Examination 2027")s.pExam="";
 if(s.pClass&&CLASSES.includes(s.pClass)){$("pClass").value=s.pClass;fillSubjects($("pSubject"),s.pClass);}
 if(s.pSubject&&[...$("pSubject").options].some(o=>o.value===s.pSubject))$("pSubject").value=s.pSubject;
 if(s.pMode)$("pMode").value=s.pMode;
 fillChapters();fillPresets(s.pPreset==="custom"?"custom":undefined);
 ["pChapter","pSchool","pExam","pDate","pTime","pCode","nMcq","mMcq","nShort","aShort","mShort","nLong","aLong","mLong","pChapters"].forEach(id=>{
  if(s[id]!==undefined&&s[id]!==""&&$(id))$(id).value=s[id];});
 if(Array.isArray(s.selectedIds)){selectedIds=s.selectedIds;saveSelected();}
 if(typeof s.autoFill==="boolean"){$("bbAutoFill").checked=s.autoFill;localStorage.setItem("papers_autofill",s.autoFill?"1":"0");}
 if(typeof s.showKey==="boolean")$("showKey").checked=s.showKey;
 updateBuilder();}
function dbQueueSync(){try{if(!currentUser)return;savePaperStateLocal();
 if(!dbKey){dbStatus("Browser mein auto-saved hai.");return;}
 dbDirty=true;clearTimeout(dbTimer);dbTimer=setTimeout(()=>dbSync(false),1200);
 dbStatus("Auto-save ho raha hai…");}catch(e){/* early init call — init ke baad sync ho jayega */}}
async function dbSync(manual){if(!dbKey){if(manual)toast("Database connect nahi hua — internet check karein");return false;}
 if(dbSyncing){dbDirty=true;return false;}
 dbSyncing=true;dbDirty=false;savePaperStateLocal();
 try{
  const r=await fetch("api.php?action=sync",{method:"POST",headers:{"Content-Type":"application/json","X-Papers-Key":dbKey,"X-Papers-User":currentUser?currentUser.username:""},
   body:JSON.stringify({questions:bank,state:paperState()})});
  const d=await r.json().catch(()=>({}));
  if(r.ok&&d.ok){dbStatus("✓ Database mein auto-saved "+new Date().toLocaleTimeString()+" · "+d.saved+" questions");
   if(manual)toast("Save ho gaya ✓ — database mein mehfooz hai");return true;}
  dbStatus("Database save nahi hua — browser mein auto-saved hai, dobara try hoga.");
  if(manual)toast("Save nahi hua — internet check karein");
  return false;
 }catch(e){dbStatus("Database connect nahi — browser mein auto-saved hai.");if(manual)toast("Database connect nahi hua");return false;}
 finally{dbSyncing=false;if(dbDirty){clearTimeout(dbTimer);dbTimer=setTimeout(()=>dbSync(false),1200);}}}
async function dbLoadAndMerge(){if(!dbKey||!currentUser)return;
 const localStateBefore=JSON.parse(localStorage.getItem("papers_state")||"null");
 try{
  const r=await fetch("api.php?action=load",{headers:{"X-Papers-Key":dbKey,"X-Papers-User":currentUser?currentUser.username:""}});
  const d=await r.json().catch(()=>({}));
  if(r.status===401){dbStatus("Database connect nahi hua — browser wala data use ho raha hai.");return;}
  if(!r.ok||!d.ok){dbStatus("Database load nahi hua — browser wala data use ho raha hai.");return;}
  // merge: union by id, newer updatedAt wins — purana browser bank bhi database mein chala jayega
  const map=new Map();
  (d.questions||[]).forEach(q=>map.set(q.id,q));
  bank.forEach(q=>{const old=map.get(q.id);if(!old||(q.updatedAt||0)>=(old.updatedAt||0))map.set(q.id,q);});
  bank=[...map.values()];save();
  if(d.state&&(!localStateBefore||(d.state.updatedAt||0)>(localStateBefore.updatedAt||0)))applyPaperState(d.state);
  renderStats();renderTable();fillChapters();updateBuilder();
  dbStatus("✓ Database connected · "+bank.length+" questions mehfooz hain");
  dbQueueSync();
 }catch(e){dbStatus("Database connect nahi — browser wala data use ho raha hai.");}}
function dbInitUI(){dbStatus("Auto-save ON — jo add karein ge, database mein khud save hota rahega.");
 $("saveAllBtn").onclick=()=>dbSync(true);}
dbInitUI();

// ---------- Sign In / Sign Up (username only, har user ka alag data) ----------
function authTab(which){
 $("tabSignin").classList.toggle("active",which==="signin");
 $("tabSignup").classList.toggle("active",which==="signup");
 $("authSignin").classList.toggle("hidden",which!=="signin");
 $("authSignup").classList.toggle("hidden",which!=="signup");
 authError("");
 setTimeout(()=>{const el=which==="signin"?$("authUsername"):$("authName");if(el)el.focus();},50);}
function authError(msg){const e=$("authError");e.textContent=msg||"";e.classList.toggle("hidden",!msg);}
function cleanName(v){return (v||"").trim().replace(/\s+/g," ");}
async function authCall(action,name){
 const r=await fetch("api.php?action="+action,{method:"POST",
  headers:{"Content-Type":"application/json","X-Papers-Key":dbKey},
  body:JSON.stringify({name})});
 const d=await r.json().catch(()=>({}));
 return {status:r.status,d};}
async function doSignup(){const name=cleanName($("authName").value);
 if(name.length<3)return authError("Naam kam az kam 3 haroof ka likhein.");
 $("authSignupBtn").disabled=true;authError("");
 try{const {status,d}=await authCall("signup",name);
  if(d.ok)return signinSuccess(d.user,true);
  if(d.error==="user_exists"){authTab("signin");$("authUsername").value=name;
   return authError("Ye naam pehle se hai — Sign In karein.");}
  authError("Sign Up nahi hua — dobara try karein.");
 }catch(e){authError("Internet connect nahi — dobara try karein.");}
 finally{$("authSignupBtn").disabled=false;}}
async function doSignin(){const name=cleanName($("authUsername").value);
 if(!name)return authError("Apna username likhein.");
 $("authSigninBtn").disabled=true;authError("");
 try{const {status,d}=await authCall("signin",name);
  if(d.ok)return signinSuccess(d.user,false);
  if(d.error==="not_found"){authTab("signup");$("authName").value=name;
   return authError("Ye username nahi mila — Sign Up karke account banayen.");}
  authError("Sign In nahi hua — dobara try karein.");
 }catch(e){
  if(currentUser&&currentUser.username===name.toLowerCase())return signinSuccess(currentUser,false);
  authError("Internet connect nahi — dobara try karein.");}
 finally{$("authSigninBtn").disabled=false;}}
function signinSuccess(user,isNew){
 const sameUser=currentUser&&currentUser.username===user.username;
 if(!sameUser){ // doosra user — purana local data saaf, database se is user ka data aayega
  bank=[];selectedIds=[];
  localStorage.removeItem("papers_bank");localStorage.removeItem("papers_state");localStorage.removeItem("papers_selected");}
 currentUser=user;localStorage.setItem("papers_user",JSON.stringify(user));
 $("authOverlay").classList.add("hidden");showUserChip();
 renderStats();renderTable();fillChapters();updateBuilder();
 toast(isNew?"Welcome "+user.display+" ✓ — account ban gaya":"Welcome back "+user.display+" ✓");
 dbLoadAndMerge();}
function showUserChip(){const chip=$("userChip"),btn=$("signOutBtn");
 if(currentUser){chip.textContent="👤 "+currentUser.display;chip.classList.remove("hidden");btn.classList.remove("hidden");}
 else{chip.classList.add("hidden");btn.classList.add("hidden");}}
async function doSignout(){await dbSync(false);
 currentUser=null;bank=[];selectedIds=[];
 ["papers_user","papers_bank","papers_state","papers_selected"].forEach(k=>localStorage.removeItem(k));
 showUserChip();renderStats();renderTable();updateBuilder();
 $("authOverlay").classList.remove("hidden");authTab("signin");}
function authInit(){
 $("authUsername").addEventListener("keydown",e=>{if(e.key==="Enter")doSignin();});
 $("authName").addEventListener("keydown",e=>{if(e.key==="Enter")doSignup();});
 showUserChip();
 if(currentUser)$("authOverlay").classList.add("hidden");
 else{$("authOverlay").classList.remove("hidden");authTab("signin");}}
authInit();


// init
fillClasses($("qClass"));fillClasses($("pClass"));fillClasses($("fClass"),true);
fillSubjects($("qSubject"),"Class 9");fillSubjects($("pSubject"),"Class 9");fillSubjects($("fSubject"),"Class 9",true);
$("qClass").onchange=()=>fillSubjects($("qSubject"),$("qClass").value);
$("fClass").onchange=()=>{fillSubjects($("fSubject"),$("fClass").value||"Class 9",true);renderTable();};
["fSubject","fType"].forEach(id=>$(id).onchange=renderTable);$("fSearch").oninput=renderTable;
/* date khali — teacher khud select karega */
const _sch=localStorage.getItem("papers_school");if(_sch&&_sch!=="Government Higher Secondary School, Lahore")$("pSchool").value=_sch;
$("flowBack").onclick=()=>{flowClass="";renderFlow();};
showLogo();renderStats();renderTable();toggleOpts();setAnswer($("qAnswer").value||"A");fillChapters();fillPresets();renderBuilderBank();
try{const _st=JSON.parse(localStorage.getItem("papers_state")||"null");if(_st)applyPaperState(_st);}catch(e){}
window.__papersReady=true;dbLoadAndMerge();
