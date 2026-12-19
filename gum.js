// 거품 터지기 전에: 껌 맛마다 부푸는 빠르기와 터지는 때, 돈 계산. 화면은 g19.js, 시험은 tests/gum.test.mjs
const GUM=(()=>{
const START=100,ROUNDS=10; // 만 원
// g 1초에 부푸는 정도, lo..hi 터지는 배수, tell 터지기 몇 초 전부터 떨리나
const LIST={
 house:{n:"집값맛",c:"#ff9fc0",g:.34,lo:1.2,hi:3.6,tell:.85,say:"천천히 커지고 한참 떨려요"},
 theme:{n:"테마주맛",c:"#ffb03d",g:.62,lo:1.2,hi:4.2,tell:.55,say:"빨리 커지고 빨리 터져요"},
 coin:{n:"코인맛",c:"#b58cff",g:.95,lo:1.2,hi:8,tell:.42,say:"처음부터 떨려요. 믿지 마세요"},
 bank:{n:"예금맛",c:"#9fd8ff",g:.2,lo:1.15,hi:1.15,tell:0,say:"안 터져요. 재미도 없어요"}};
const mix=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// 첫 껌은 집값맛, 예금맛은 한 번만
const deal=r=>["house",...mix(["house","house","theme","theme","theme","coin","coin","coin","bank"],r)];
// 터지는 배수: 낮은 쪽이 흔하고 높은 쪽은 드물다
const top=(k,r)=>{const f=LIST[k];return f.lo*Math.pow(f.hi/f.lo,Math.pow(r(),1.7))};
const at=(k,t)=>{const m=Math.exp(LIST[k].g*t);return k==="bank"?Math.min(m,LIST.bank.hi):m};
const when=(k,m)=>Math.log(m)/LIST[k].g;
// 뒤로 갈수록 떨리는 시간이 짧아진다
const tell=(k,i)=>LIST[k].tell*(1-.045*i);
const sell=(money,m)=>Math.round(money*m),burst=money=>Math.max(1,Math.round(money/2));
const TALK=[[1.25,"어? 오르네?"],[1.6,"옆집 강아지도 샀대"],[2.1,"이번엔 다르대"],[2.8,"대출 더 받을까?"],[3.8,"회사 그만둘까?"],[5.5,"나 천재인가 봐"]];
const talk=m=>TALK.filter(([v])=>m>=v).pop()?.[1]||"";
const won=v=>{v=Math.round(v);const e=Math.floor(v/10000),m=v%10000;return(e?`${e}억`:"")+(e&&m?" ":"")+(m||!e?m.toLocaleString("ko-KR")+"만":"")+" 원"};
const line=(money,pops)=>money<START?`${won(START)}이 ${won(money)} 됐다. 껌값이라고 하자`:pops===0?"한 번도 안 터뜨렸다. 욕심이 없는 사람이다":money>=START*20?"전설의 껌. 아무한테도 말하지 말자":`${pops}번 터지고도 남았다. 껌은 질기다`;
return{START,ROUNDS,LIST,deal,top,at,when,tell,sell,burst,talk,won,line};
})();
if(typeof module!=="undefined")module.exports=GUM;
