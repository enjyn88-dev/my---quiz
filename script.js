const questionBank=[
{type:"mcq",question:"أي لغة من اللغات التالية تُستخدم في البرمجة؟",options:["Python","Photoshop","Google","YouTube"],answer:"Python"},
{type:"mcq",question:"ماذا يعني AI؟",options:["Artificial Intelligence","Automatic Internet","Advanced Internet","Application Information"],answer:"Artificial Intelligence"},
{type:"mcq",question:"أي من الآتي يُستخدم لإنشاء صفحات الويب؟",options:["HTML","Excel","PowerPoint","Calculator"],answer:"HTML"},
{type:"mcq",question:"ما وظيفة CSS بشكل أساسي؟",options:["تنسيق وتصميم صفحات الويب","تشغيل الفيديوهات","إرسال البريد","حذف الملفات"],answer:"تنسيق وتصميم صفحات الويب"},
{type:"mcq",question:"أي لغة تُستخدم كثيرًا في الذكاء الاصطناعي؟",options:["Python","Paint","Word","Notepad"],answer:"Python"},
{type:"mcq",question:"ما هو الكمبيوتر؟",options:["جهاز يعالج البيانات","نوع من الطعام","لغة برمجة","متصفح"],answer:"جهاز يعالج البيانات"},
{type:"mcq",question:"ما اسم المتصفح الشهير من Google؟",options:["Chrome","Python","HTML","Windows"],answer:"Chrome"},
{type:"mcq",question:"ما المقصود بـ JavaScript؟",options:["لغة برمجة للويب","برنامج للرسم","نظام تشغيل","محرك بحث"],answer:"لغة برمجة للويب"},
{type:"mcq",question:"أي من الآتي يعتبر مثالًا على الذكاء الاصطناعي؟",options:["مساعد صوتي ذكي","قلم","كرسي","كتاب ورقي"],answer:"مساعد صوتي ذكي"},
{type:"mcq",question:"ما الذي يستخدمه المبرمج لكتابة الكود؟",options:["محرر أكواد","آلة حاسبة فقط","كاميرا","مشغل موسيقى"],answer:"محرر أكواد"},
{type:"truefalse",question:"Python من لغات البرمجة.",answer:"صح"},
{type:"truefalse",question:"AI تعني الذكاء الاصطناعي.",answer:"صح"},
{type:"truefalse",question:"HTML تُستخدم في بناء صفحات الويب.",answer:"صح"},
{type:"truefalse",question:"CSS مسؤولة عن تنسيق شكل صفحات الويب.",answer:"صح"},
{type:"truefalse",question:"الذكاء الاصطناعي لا يمكنه التعلم من البيانات.",answer:"غلط"},
{type:"truefalse",question:"JavaScript يمكن استخدامها في تطوير مواقع الويب.",answer:"صح"},
{type:"truefalse",question:"Python ليست لغة برمجة.",answer:"غلط"},
{type:"truefalse",question:"الكمبيوتر يستطيع معالجة البيانات.",answer:"صح"},
{type:"truefalse",question:"CSS هي لغة تستخدم لتصميم وتنسيق صفحات الويب.",answer:"صح"},
{type:"truefalse",question:"AI اختصار لـ Artificial Intelligence.",answer:"صح"}
];

function shuffle(array){return [...array].sort(()=>Math.random()-.5)}
function createQuiz(){
 const mcq=shuffle(questionBank.filter(q=>q.type==="mcq")).slice(0,5);
 const tf=shuffle(questionBank.filter(q=>q.type==="truefalse")).slice(0,5);
 const selected=shuffle([...mcq,...tf]);
 window.currentQuestions=selected;
 const form=document.getElementById("quizForm"); form.innerHTML="";
 selected.forEach((q,i)=>{
   const div=document.createElement("div"); div.className="question";
   let h=`<h3>${i+1}. ${q.question}</h3>`;
   if(q.type==="mcq"){
     q.options.forEach(o=>h+=`<label class="option"><input type="radio" name="question${i}" value="${o}"> ${o}</label>`);
   }else{
     h+=`<label class="option"><input type="radio" name="question${i}" value="صح"> صح ✅</label>
         <label class="option"><input type="radio" name="question${i}" value="غلط"> غلط ❌</label>`;
   }
   div.innerHTML=h; form.appendChild(div);
 });
}
function submitQuiz(){
 let score=0;
 window.currentQuestions.forEach((q,i)=>{
   const selected=document.querySelector(`input[name="question${i}"]:checked`);
   if(selected && selected.value===q.answer) score++;
 });
 document.getElementById("quizPage").style.display="none";
 document.getElementById("resultPage").style.display="block";
 document.getElementById("score").textContent=`${score} / 10`;
 const msg=document.getElementById("message");
 msg.textContent=score>=8?"🌟 ممتاز جدًا! كمّلي بنفس الحماس، أنتِ بتتقدمي جدًا 🚀":
 score>=5?"👏 كويس جدًا! أنتِ ماشية في الطريق الصح، ومع شوية تدريب هتبقي أفضل 💪":
 "💙 ولا يهمك! حاولي مرة تانية، وكل محاولة بتخليكي أحسن من قبل!";
}
function newQuiz(){
 document.getElementById("quizPage").style.display="block";
 document.getElementById("resultPage").style.display="none";
 createQuiz(); window.scrollTo({top:0,behavior:"smooth"});
}
createQuiz();