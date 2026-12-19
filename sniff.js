// 돈 냄새 탐지기: 묻힌 것의 신호 세기와 떨림, 팠을 때 나오는 것. 화면은 g31.js, 시험은 tests/sniff.test.mjs
const SNIFF=(()=>{
const TIME=45,REACH=118,HIT=30,SHARP=13,REAL=3,FAKE=3;
// 이미 돈과 시간을 쓰고 있는 불편 [무엇, 값]
const PAIN=[["매달 영수증 붙이기",50000],["예약 전화 하루 40통",80000],["재고를 눈으로 세기",60000],["똑같은 공지 또 쓰기",40000],["견적서 손으로 쓰기",70000],["노쇼 손님",90000],["알바 시간표 짜기",60000],["세금 신고 전날 밤샘",100000],["엑셀 파일 이름이 최종2",50000],["반품 주소 또 묻기",40000]];
// 말뿐인 칭찬 [말, 알고 보니]
const TALK=[["오, 대박이다!","안 산다"],["나오면 꼭 쓸게","안 쓴다"],["우리 조카가 좋아하겠네","조카가 없다"],["너 천재 아냐?","엄마였다"],["무료면 쓸게","유료다"],["투자 한번 받아 봐","말만 했다"],["좋아요 눌렀어!","그게 끝이다"]];
const signal=d=>d>=REACH?0:Math.pow(1-d/REACH,1.4);
// 진짜는 한결같이 울리고, 말뿐인 것은 세기가 같아도 들쭉날쭉하다
function shake(real,t,id){if(real)return 1;const k=Math.floor(t*7.5)+id*37,v=Math.sin(k*127.1)*43758.5453;return v-Math.floor(v)<.45?.22:1}
const worth=(won,d,run)=>Math.round(won*(d<SHARP?1.5:1)*(1+Math.min(5,run)*.1)/1000)*1000;
// 서로, 벽과, 마지막에 판 곳과 떨어진 자리
function spot(rnd,others){for(let i=0;i<60;i++){const p=[46+rnd()*268,130+rnd()*300];if(others.every(o=>Math.hypot(o[0]-p[0],o[1]-p[1])>72))return p}return[46+rnd()*268,130+rnd()*300]}
const line=s=>s>=1500000?"돈 냄새를 맡는 코였다":s>=700000?"불편한 사람 옆에 지갑이 있었다":s>=250000?"칭찬과 지갑은 다른 거였다":"칭찬만 한 자루 캤다";
return{TIME,REACH,HIT,SHARP,REAL,FAKE,PAIN,TALK,signal,shake,worth,spot,line};
})();
if(typeof module!=="undefined")module.exports=SNIFF;
