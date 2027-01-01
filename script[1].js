const STORAGE_KEY = "pgc_questions_v1";
const starterQuestions = [
  {id:1,title:"What is the difference between a noun and a pronoun?",subject:"English",details:"Please explain with simple examples.",date:new Date().toISOString(),answers:["A noun names a person, place, thing, or idea. A pronoun is used instead of a noun, such as he, she, or it."]},
  {id:2,title:"How do I calculate the average of a set of numbers?",subject:"Mathematics",details:"I need the formula and one example.",date:new Date().toISOString(),answers:["Add all the numbers, then divide the total by how many numbers there are."]}
];
let questions = loadQuestions();
let activeSubject = "All";
let nepali = false;

function loadQuestions(){
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(saved) ? saved : starterQuestions; }
  catch { return starterQuestions; }
}
function saveQuestions(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(questions)); }
function escapeHTML(value){return String(value).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderQuestions(){
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = questions.filter(q => (activeSubject==="All" || q.subject===activeSubject) && (q.title+" "+q.details+" "+q.subject).toLowerCase().includes(query));
  const list = document.getElementById("questionList");
  document.getElementById("emptyState").hidden = filtered.length !== 0;
  list.innerHTML = filtered.slice().reverse().map(q=>`
    <article class="question-card">
      <div class="question-meta"><span class="tag">${escapeHTML(q.subject)}</span><span>${new Date(q.date).toLocaleDateString()}</span></div>
      <h3>${escapeHTML(q.title)}</h3>
      ${q.details ? `<p>${escapeHTML(q.details)}</p>` : ""}
      <div class="answer-row"><input id="answer-${q.id}" placeholder="Write a helpful answer..." maxlength="700" aria-label="Write an answer"><button onclick="addAnswer(${q.id})">Answer</button></div>
      ${q.answers?.length ? `<div class="answers">${q.answers.map(a=>`<div class="answer"><strong>Answer:</strong>${escapeHTML(a)}</div>`).join("")}</div>` : ""}
    </article>`).join("");
}
document.getElementById("questionForm").addEventListener("submit",e=>{
  e.preventDefault();
  const title=document.getElementById("questionTitle").value.trim();
  const subject=document.getElementById("questionSubject").value;
  const details=document.getElementById("questionDetails").value.trim();
  if(!title || !subject) return;
  questions.push({id:Date.now(),title,subject,details,date:new Date().toISOString(),answers:[]});
  saveQuestions(); e.target.reset(); activeSubject="All";
  document.querySelectorAll(".subject").forEach(b=>b.classList.toggle("active",b.dataset.subject==="All"));
  renderQuestions(); document.getElementById("questions").scrollIntoView({behavior:"smooth"});
});
function addAnswer(id){
  const input=document.getElementById(`answer-${id}`);
  const answer=input.value.trim(); if(!answer) return;
  const question=questions.find(q=>q.id===id); if(!question) return;
  question.answers=question.answers||[]; question.answers.push(answer); saveQuestions(); renderQuestions();
}
window.addAnswer=addAnswer;
document.getElementById("searchInput").addEventListener("input",renderQuestions);
document.querySelectorAll(".subject").forEach(button=>button.addEventListener("click",()=>{
  activeSubject=button.dataset.subject;
  document.querySelectorAll(".subject").forEach(b=>b.classList.toggle("active",b===button));
  renderQuestions();
}));
document.getElementById("languageBtn").addEventListener("click",()=>{
  nepali=!nepali;
  document.getElementById("languageBtn").textContent=nepali?"English":"नेपाली";
  document.querySelectorAll("[data-en]").forEach(el=>el.textContent=nepali?el.dataset.ne:el.dataset.en);
  document.documentElement.lang=nepali?"ne":"en";
});
document.getElementById("year").textContent=new Date().getFullYear();
renderQuestions();
