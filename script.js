const STORAGE_KEY = "pgc_questions_v1";
// 50 BBS 1st Year practice questions. IDs 101–150 are stable for safe merging.
const starterQuestions = [
  {id:101,title:"What is communication?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Communication is the process of sharing information, ideas, thoughts and feelings between two or more people."]},
  {id:102,title:"What are the main elements of communication?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["The main elements are sender, message, encoding, channel, receiver, decoding and feedback."]},
  {id:103,title:"What is business communication?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Business communication is the exchange of information within and outside an organization for business purposes."]},
  {id:104,title:"What is a paragraph?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A paragraph is a group of related sentences that discuss one main idea."]},
  {id:105,title:"What is an essay?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["An essay is a piece of writing that explains or discusses a particular topic."]},
  {id:106,title:"What is a formal letter?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A formal letter is an official written message used for business, professional or administrative purposes."]},
  {id:107,title:"What is a report?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A report is a formal document that presents information, findings and recommendations about a particular subject."]},
  {id:108,title:"What is active voice?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Active voice is a sentence structure in which the subject performs the action. Example: The manager leads the team."]},
  {id:109,title:"What is passive voice?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Passive voice is a sentence structure in which the subject receives the action. Example: The team is led by the manager."]},
  {id:110,title:"What is a summary?",subject:"Business English",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A summary is a short version of a longer text that presents its main ideas."]},
  {id:111,title:"What is statistics?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Statistics is the science of collecting, organizing, presenting, analyzing and interpreting numerical data."]},
  {id:112,title:"What is data?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Data refers to facts, figures and information collected for analysis."]},
  {id:113,title:"What are primary data?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Primary data are original data collected directly by a researcher for a specific purpose."]},
  {id:114,title:"What are secondary data?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Secondary data are data already collected by another person or organization."]},
  {id:115,title:"What is arithmetic mean?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Arithmetic mean is the average of a set of values. Formula: Mean = Sum of observations \u00f7 Number of observations."]},
  {id:116,title:"What is median?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Median is the middle value of a data set arranged in ascending or descending order."]},
  {id:117,title:"What is mode?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Mode is the value that occurs most frequently in a data set."]},
  {id:118,title:"What is range?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Range is the difference between the highest and lowest values. Formula: Range = Highest value \u2212 Lowest value."]},
  {id:119,title:"What is standard deviation?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Standard deviation measures how far data values are spread around their mean."]},
  {id:120,title:"What is correlation?",subject:"Business Statistics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Correlation measures the degree and direction of relationship between two variables."]},
  {id:121,title:"What is microeconomics?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Microeconomics is the study of individual economic units, such as consumers, households and firms."]},
  {id:122,title:"What is demand?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Demand is the quantity of a product consumers are willing and able to buy at a given price and time."]},
  {id:123,title:"What is supply?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Supply is the quantity of a product producers are willing and able to sell at a given price and time."]},
  {id:124,title:"What is the law of demand?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Other things remaining constant, when price increases, quantity demanded decreases, and when price decreases, quantity demanded increases."]},
  {id:125,title:"What is the law of supply?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Other things remaining constant, when price increases, quantity supplied generally increases."]},
  {id:126,title:"What is market equilibrium?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Market equilibrium occurs when quantity demanded equals quantity supplied."]},
  {id:127,title:"What is utility?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Utility is the satisfaction a consumer receives from consuming a good or service."]},
  {id:128,title:"What is opportunity cost?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Opportunity cost is the value of the next best alternative sacrificed when making a choice."]},
  {id:129,title:"What is elasticity of demand?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Elasticity of demand measures how much quantity demanded changes in response to a change in price or another factor."]},
  {id:130,title:"What is production?",subject:"Microeconomics",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Production is the process of converting inputs such as land, labour and capital into goods and services."]},
  {id:131,title:"What is accounting?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Accounting is the process of recording, classifying, summarizing and interpreting financial transactions."]},
  {id:132,title:"What is an asset?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["An asset is a resource owned or controlled by a business that has economic value."]},
  {id:133,title:"What is a liability?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A liability is an amount that a business owes to outsiders."]},
  {id:134,title:"What is capital?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Capital is the owner's investment in a business."]},
  {id:135,title:"What is a journal?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A journal is the book of original entry where financial transactions are first recorded."]},
  {id:136,title:"What is a ledger?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A ledger is a book that contains individual accounts used to classify financial transactions."]},
  {id:137,title:"What is a trial balance?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A trial balance is a statement prepared to check whether total debit balances equal total credit balances."]},
  {id:138,title:"What is depreciation?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Depreciation is the systematic allocation of the depreciable amount of a fixed asset over its useful life."]},
  {id:139,title:"What is a balance sheet?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["A balance sheet is a financial statement that shows the assets, liabilities and owner's equity of a business on a particular date."]},
  {id:140,title:"What is profit?",subject:"Financial Accounting",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Profit is the excess of revenue over expenses during a particular accounting period."]},
  {id:141,title:"What is management?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Management is the process of planning, organizing, staffing, directing and controlling resources to achieve organizational goals."]},
  {id:142,title:"What are the main functions of management?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["The main functions are planning, organizing, staffing, directing and controlling."]},
  {id:143,title:"What is planning?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Planning is deciding in advance what to do, how to do it, when to do it and who will do it."]},
  {id:144,title:"What is organizing?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Organizing is arranging resources and activities to achieve organizational objectives."]},
  {id:145,title:"What is leadership?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Leadership is the ability to influence and guide people toward achieving common goals."]},
  {id:146,title:"What is motivation?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Motivation is the process of encouraging people to work willingly toward desired goals."]},
  {id:147,title:"What is delegation?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Delegation is the process of assigning authority and responsibility to subordinates to perform specific tasks."]},
  {id:148,title:"What is coordination?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Coordination is the process of combining different activities and efforts to achieve common objectives."]},
  {id:149,title:"What is controlling?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Controlling is the process of measuring performance, comparing it with plans and correcting deviations."]},
  {id:150,title:"What is decision-making?",subject:"Principles of Management",details:"BBS 1st Year practice question.",date:new Date().toISOString(),answers:["Decision-making is the process of selecting the best alternative from available options to solve a problem."]}];
let questions = loadQuestions();
let activeSubject = "All";
let nepali = false;
function loadQuestions(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) {
      const savedIds = new Set(saved.map(q => q.id));
      return [...starterQuestions.filter(q => !savedIds.has(q.id)), ...saved];
    }
    return starterQuestions;
  } catch { return starterQuestions; }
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
saveQuestions();
renderQuestions();
