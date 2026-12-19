// 돌멩이 장사: 손님마다 낼 생각인 돈, 값 매기기, 성적. 화면은 g24.js, 시험은 tests/stone.test.mjs
const STONE=(()=>{
const TOP=50000,STEP=500,COUNT=15;
// [손님이 하는 말, 낼 생각인 돈 적으면, 많으면, 차림]. 말만 잘 들으면 얼추 맞는다
const LIST=[["월급날입니다!",26000,36000,"tie"],["월급 전날이에요...",2000,5000,"tie"],["법인카드예요",36000,48000,"tie"],["어제 로또 됐어요",44000,50000,"shade"],["코인 떨어졌어요",1000,3000,"shade"],["제일 비싼 걸로 주세요",42000,50000,"shade"],
 ["용돈 받은 날이에요",5000,9000,"bag"],["딱 만 원 있어요",10000,10000,"bag"],["심부름인데 만오천 원 받았어요",15000,15000,"bag"],["붕어빵 세 마리 값만 있어요",3000,3000,"bag"],["천 원만 깎아 주세요",8000,12000,"hat"],["옆 가게는 이만 원이던데",17000,20000,"hat"],
 ["기념일을 까먹었어요",32000,44000,"tie"],["손주 주려고요",18000,27000,"hat"],["구경만 할게요",1000,3000,"hat"],["대출 받고 왔어요",24000,34000,"shade"],["이거 명품이죠?",34000,46000,"shade"],["반려돌 찾고 있었어요",20000,30000,"bag"]];
const FREE=["유튜버인데 공짜로 주시죠",0,0,"shade"]; // 값을 조금이라도 부르면 그냥 간다
const round=v=>Math.round(v/STEP)*STEP;
function deal(rnd){const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},a=mix(LIST).slice(0,COUNT-1).map(([say,lo,hi,look])=>({say,look,max:round(lo+(hi-lo)*rnd())}));a.splice(4+(rnd()*8|0),0,{say:FREE[0],look:FREE[3],max:0});return a}
// 손님 한 명이 걸어오는 시간
const time=i=>Math.max(2.1,4.2-i*.16);
function judge(price,max){if(!max)return{sold:false,free:true,q:0};const sold=price>0&&price<=max;return{sold,q:sold?price/max:0}}
const at=x=>round(Math.max(0,Math.min(1,x))*TOP);
const won=v=>v.toLocaleString("ko-KR")+"원";
const line=(got,could)=>{const p=could?Math.round(got/could*100):0;return got===0?"돌은 원래 안 팔린다":`받을 수 있던 돈의 ${p}%. ${p<45?"너무 착하게 팔거나 너무 세게 불렀다":p<70?"돌 장사 소질이 보인다":p<85?"길에서 주운 돌인데 이 정도면 재능이다":"손님 지갑 속이 다 보이는 모양이다"}`};
return{TOP,STEP,COUNT,LIST,FREE,deal,time,judge,at,won,line};
})();
if(typeof module!=="undefined")module.exports=STONE;
