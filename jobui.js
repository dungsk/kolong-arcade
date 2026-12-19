// 오늘의 알바 화면: 목록 위 전단지와 결과 창 한 줄. 규칙은 job.js
let JS={n:0,days:{}};try{JS={...JS,...JSON.parse(localStorage.getItem("kolong-job-v1"))}}catch{}
const jobDay=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const JOBBONE=5,jobGoal=j=>`${num(j.goal)}${GAMES[j.id].unit} 이상`;
// 명품관과 평원이 함께 읽는 보상 장부 (다른 앱의 js/bones.js와 같은 모양)
function jobPay(day,no){try{const K="kolong-bones",s=JSON.parse(localStorage.getItem(K))||{},id=`arcade:${day}:${no}`;s.pending=s.pending||[];s.paid=s.paid||[];if(s.paid.includes(id)||s.pending.some(r=>r.id===id))return;s.pending.push({id,n:JOBBONE,why:"오늘의 알바"});localStorage.setItem(K,JSON.stringify(s))}catch{}}
function jobMenu(){
  const day=jobDay(),ok=JOB.doneOn(JS,day),r=JOB.rank(JS.n),all=ok.length>=JOB.PER;
  $("jh").textContent=all?"오늘 일 끝!":"알바 구함";$("jp").textContent=all?"내일 새 전단지가 붙어요":"하나에 월급 150원, 뼈다귀 5개";
  $("ji").src=all?"hearts.webp":"curious.webp";$("jr").textContent=r.next?`내 직급 ${r.name}. ${r.next}까지 ${r.left}번`:`내 직급 ${r.name}. 더 올라갈 데가 없다`;
  $("js").replaceChildren(...JOB.of(day).map(j=>{
    const b=document.createElement("button"),done=ok.includes(j.no),add=(t,s)=>{const e=document.createElement(t);e.textContent=s;b.append(e)};
    b.className=(done?"gone":"")+(j.hard?" hard":"");b.dataset.g=j.id;add("small",done?"뜯어 감":j.hard?"특근":"급구");add("b",done?"완료":j.say);add("span",done?GAMES[j.id].name:jobGoal(j));
    b.setAttribute("aria-label",`${j.say}. ${GAMES[j.id].name} ${jobGoal(j)}${done?". 완료":""}`);return b}));
}
function jobOver(id,v){
  const day=jobDay(),q=JOB.settle(JS,day,id,v),e=$("job");e.hidden=!q;if(!q)return;
  if(q.short){e.className="";e.textContent=`오늘 알바까지 ${num(q.short)}${GAMES[id].unit}`;return}
  JS=q.s;try{localStorage.setItem("kolong-job-v1",JSON.stringify(JS))}catch{}jobPay(day,q.job.no);
  e.className="ok";e.textContent=q.up?`승진! 이제 ${q.up}이다`:q.all?"오늘 알바 셋 다 끝!":"알바 완료! 월급 150원, 뼈다귀 5개";snd("up",1.5);
}
const jobHint=id=>{const j=JOB.of(jobDay()).find(j=>j.id===id);if(j&&!JOB.doneOn(JS,jobDay()).includes(j.no))pop(`알바 목표 ${jobGoal(j)}`,180,120,28,"#ffe27a")};
