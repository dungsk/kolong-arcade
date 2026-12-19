// 오늘의 알바: 날짜로 정해지는 세 가지 일과 직급. 화면을 모르는 순수한 계산이라 node로 시험한다 (tests/job.test.mjs).
const JOB=(()=>{
// 게임마다 [보통 목표, 특근 목표, 전단지 문구]. 목표는 봇으로 여러 판 돌려 본 점수에서 골랐다
const LIST={
 merge:[1000,2500,"떡집 새벽 근무"],smash:[1200,1700,"철거 현장 보조"],sneak:[300,700,"자리만 지키면 됨"],fling:[250,450,"코롱이 배송 기사"],stock:[100,130,"남의 돈 굴리기"],
 fat:[250,500,"시식 담당"],tower:[5,9,"이삿짐 쌓기"],run:[280,340,"대신 줄 서기"],race:[100,120,"강아지 조련사"],house:[100,170,"집 봐 주는 강아지"],fish:[300,800,"통통배 선원"],ramen:[700,1800,"라면집 주방"],wrap:[1800,4000,"포장재 검수"],hair:[500,1000,"미용실 막내"],pay:[130,220,"통장 경비원"],subway:[110,160,"승강장 푸시맨"],stamp:[150,260,"AI 감시역"],bath:[800,1400,"목욕탕 때밀이"],can:[100000,180000,"집 보러 다니기"],order:[220,380,"AI 조수 길들이기"],nap:[150,300,"수면 실험 참가자"],gum:[300,1000,"풍선껌 불기 시범"],save:[130,220,"보고서 대필"],leave:[15,32,"퇴근길 안내"],claw:[15000,40000,"뽑기방 손님 응대"],rush:[12,28,"급한 일 몰아서 처리"],stone:[100000,200000,"좌판 대신 봐 주기"],bug:[50,120,"금요일 저녁 긴급 수정"],mochi:[40,100,"방앗간 떡 주문"],slice:[250000,500000,"구독 해지 대행"],montage:[80,150,"경찰서 몽타주 화가"],boat:[300,800,"앱 나르는 선장"],plate:[800,2200,"서커스 접시 담당"],sniff:[250000,700000,"모래밭 지갑 수색"],pipe:[250,700,"인터넷 배관공"]};
const RANKS=[[0,"백수"],[1,"알바생"],[6,"인턴"],[15,"사원"],[30,"대리"],[50,"과장"],[80,"부장"],[120,"사장"]];
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const IDS=Object.keys(LIST),PER=3,SPAN=Math.floor(IDS.length/PER);
// SPAN일마다 게임을 새로 섞어 셋씩 나눈다. 그래서 그 안에서는 같은 일이 두 번 나오지 않는다
function of(date){
  const n=Math.round(Date.parse(date+"T00:00:00Z")/864e5),k=Math.floor(n/SPAN),r=rng(k),a=[...IDS];
  for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}
  return a.slice((n-k*SPAN)*PER,(n-k*SPAN)*PER+PER).map((id,i)=>({id,no:i+1,hard:i===PER-1,goal:LIST[id][i===PER-1?1:0],say:LIST[id][2]}));
}
function rank(n){let i=RANKS.length-1;while(RANKS[i][0]>n)i--;const up=RANKS[i+1];return{name:RANKS[i][1],next:up?up[1]:"",left:up?up[0]-n:0}}
// s: {n: 지금까지 끝낸 일, days: {날짜: [끝낸 번호]}}. 한 판이 끝날 때마다 부른다
const doneOn=(s,date)=>s?.days?.[date]||[];
function settle(s,date,id,v){
  const j=of(date).find(j=>j.id===id),had=doneOn(s,date);if(!j||had.includes(j.no))return null;
  if(v<j.goal)return{job:j,short:j.goal-v};
  const n=(s?.n||0)+1,days={...s?.days,[date]:[...had,j.no]};for(const k of Object.keys(days).sort().slice(0,-14))delete days[k];
  return{job:j,short:0,up:rank(n).name!==rank(n-1).name?rank(n).name:"",all:days[date].length===PER,s:{n,days}};
}
// 아무거나: 안 해 본 게임부터, 다 해 봤으면 방금 한 것만 빼고
function any(ids,best,last,r){const rest=ids.filter(k=>k!==last),fresh=rest.filter(k=>!(k in best)),l=fresh.length?fresh:rest;return l[Math.min(l.length-1,Math.floor(r*l.length))]}
return{LIST,PER,SPAN,of,rank,doneOn,settle,any};
})();
if(typeof module!=="undefined")module.exports=JOB;
