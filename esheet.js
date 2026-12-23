/* E-Sheet answer book — original implementation for Papers (Usmania Soft) */
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
if(typeof TITLES!=="undefined")TITLES.esheet=["E-Sheet Answer Book","Board-style answer sheet — cover, MCQ bubbles, short, long aur rough work pages."];
let logo=localStorage.getItem("papers_logo")||"";
function val(id){const e=$(id);return e?e.value.trim():"";}
function head(){return `<div class="ehead">${logo?`<img src="${logo}" alt="logo">`:""}<h2>${esc(val("eInstitute")||"Institute Name")}</h2><p>${esc(val("eAddress"))}${val("ePhone")?" &nbsp;·&nbsp; ☎ "+esc(val("ePhone")):""}</p></div>`;}
function foot(n,t){return `<div class="efoot"><span>${esc(val("eInstitute"))}</span><span>Roll No. __________</span><span>Page ${n} of ${t}</span></div>`;}
function bubbles(label,digits){let h=`<div><h3>${label}</h3><div class="bgrid">`;
 for(let d=0;d<digits;d++){h+=`<div class="bcol"><b></b>`;for(let n=0;n<=9;n++)h+=`<span class="bubble">${n}</span>`;h+=`</div>`;}
 return h+`</div></div>`;}
function ruledPages(title,count,per,linesPerQ,start){
 let out=[];
 for(let p=0;p<count;p++){let body=`<h3>${title}</h3><div class="ruled">`;
  for(let q=0;q<per;q++){body+=`<div class="qno">Q.${start+p*per+q}.</div>`;for(let l=0;l<linesPerQ;l++)body+=`<div class="line"></div>`;}
  out.push(body+`</div>`);}
 return out;}
function render(){
 const mcq=Math.min(40,Math.max(0,+val("eMcq")||0));
 const shortP=Math.min(10,Math.max(0,+val("eShortPages")||0));
 const longP=Math.min(10,Math.max(0,+val("eLongPages")||0));
 const pages=[];
 /* Cover */
 pages.push(`<h3>Answer Sheet — ${esc(val("eExam")||"Examination")}</h3>
 <div class="echoice"><span><span class="bubble"></span> Matric</span><span><span class="bubble"></span> Intermediate</span>
 <span><span class="bubble"></span> Annual</span><span><span class="bubble"></span> Supply / Supplementary</span></div>
 <div class="efields">
  <div>Name: <span></span></div><div>Father Name: <span></span></div>
  <div>Class: <span>${esc(val("eClass"))}</span></div><div>Subject: <span>${esc(val("eSubject"))}</span></div>
  <div>Date: <span>${esc(val("eDate"))}</span></div><div>Paper Code: <span>${esc(val("eCode"))}</span></div>
 </div>
 ${bubbles("Roll Number",6)}
 ${bubbles("Paper Code",4)}
 <div class="einst"><b>Instructions:</b> Fill the bubbles completely with a blue/black ballpoint. Do not use pencil or whitener. Write your roll number and paper code carefully. Attempt all questions on this answer sheet. Rough work must be done on the last page only.
 <div class="urdu"><b>ہدایات:</b> دائرے نیلے یا کالے قلم سے مکمل بھریں۔ پنسل یا وائٹنر استعمال نہ کریں۔ رول نمبر اور پیپر کوڈ احتیاط سے لکھیں۔ تمام سوالات کے جوابات اسی جوابی شیٹ پر لکھیں۔ رف کام صرف آخری صفحے پر کریں۔</div></div>`);
 /* MCQ grid */
 if(mcq>0){let rows="";for(let i=1;i<=mcq;i++){rows+=`<div class="mcqrow"><b>${i}.</b>`+["A","B","C","D"].map(o=>`<label><span class="bubble"></span>${o}</label>`).join("")+`</div>`;}
  pages.push(`<h3>Section I — MCQ Response Sheet</h3><p style="text-align:center;font-size:13px">Fill only one bubble for each question. &nbsp;·&nbsp; ہر سوال کے لیے صرف ایک دائرہ بھریں۔</p><div class="mcqgrid">${rows}</div>`);}
 pages.push(...ruledPages("Section II — Short Questions",shortP,4,6,1));
 pages.push(...ruledPages("Section III — Long Questions",longP,2,13,1));
 let rough=`<h3>Rough Work</h3><div class="roughlines">`;for(let l=0;l<26;l++)rough+=`<div class="line"></div>`;pages.push(rough+`</div>`);
 $("esheetPages").innerHTML=pages.map((p,i)=>`<div class="epage">${head()}${p}${foot(i+1,pages.length)}</div>`).join("");
 try{localStorage.setItem("papers_esheet",JSON.stringify({i:val("eInstitute"),a:val("eAddress"),p:val("ePhone")}));}catch(e){}
}
function init(){
 const saved=JSON.parse(localStorage.getItem("papers_esheet")||"{}");
 if(saved.i)$("eInstitute").value=saved.i;else if(localStorage.getItem("papers_school"))$("eInstitute").value=localStorage.getItem("papers_school");
 if(saved.a)$("eAddress").value=saved.a;if(saved.p)$("ePhone").value=saved.p;
 document.querySelectorAll("#view-esheet input,#view-esheet select").forEach(e=>e.addEventListener("input",render));
 $("eLogo").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
  r.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement("canvas");const s=Math.min(1,400/img.width);
   c.width=img.width*s;c.height=img.height*s;c.getContext("2d").drawImage(img,0,0,c.width,c.height);
   logo=c.toDataURL("image/png");try{localStorage.setItem("papers_logo",logo);}catch(err){}render();};img.src=r.result;};
  r.readAsDataURL(f);});
 $("ePrint").onclick=()=>{document.body.classList.add("print-esheet");window.print();setTimeout(()=>document.body.classList.remove("print-esheet"),600);};
 render();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
