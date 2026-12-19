// 욕심은 바다로: 어떤 기능이 떨어질지, 배가 얼마나 기울고 잠기고 빠른지. 화면은 g29.js, 시험은 tests/boat.test.mjs
const BOAT=(()=>{
const LEG=200,LIVES=3,FULL=10;
// 만들 앱과, 이게 없으면 앱이 아닌 것 둘
const APPS=[["점심 뽑기 앱","메뉴 뽑기","다시 뽑기"],["물 마시기 앱","물 마셔 알림","마셨다 버튼"],["더치페이 앱","금액 나누기","계좌 복사"],["길냥이 지도","지도","사진 올리기"],["낮잠 앱","알람","5분만 더"],["방귀 소리 앱","빨간 버튼","뿌우웅 소리"],["간식 일기","사진 찍기","맛 한 줄"],["화장실 지도","가까운 곳","휴지 유무"]];
// [이름, 무게]
const GREED=[["AI 챗봇",2],["블록체인",3],["회원 8등급",2],["메타버스",3],["랭킹 시스템",2],["친구 초대",1],["3D 로고",2],["쿠폰 룰렛",2],["음성 인식",3],["알림 40종",2],["관리자 앱",3],["12개 국어",3],["구독 3단계",2],["다크 모드",1],["프로필 꾸미기",2],["로딩 애니",1],["출석 도장",1],["실시간 채팅",3]];
const load=a=>a.reduce((s,b)=>s+b.w,0);
const tilt=a=>Math.max(-.2,Math.min(.2,a.reduce((s,b)=>s+b.w*b.x,0)/3300));
const speed=w=>24*Math.max(.2,1-w/FULL);
// 빨리 내놓을수록 첫 손님이 많다. 8초면 300명, 늦어질수록 준다
const guests=sec=>Math.max(30,Math.round(300*Math.pow(.955,Math.max(0,sec-8))/10)*10);
// 한 항해에 떨어지는 차례: 꼭 필요한 둘은 앞쪽에, 사이사이 욕심
function leg(n,rnd){const app=APPS[n%APPS.length],greed=[...GREED].sort(()=>rnd()-.5).map(([t,w])=>({t,w,must:false})),q=[],at=[0,2+(rnd()*2|0)];let m=1;for(let i=0;i<16;i++)q.push(at.includes(i)?{t:app[m++],w:1,must:true}:greed[i]);return{app:app[0],q,gap:Math.max(.34,1.5-n*.19)}}
const line=s=>s>=1800?"아이디어는 많았지만 다 버렸다. 성공":s>=900?"작게 만들어서 빨리 내놨다":s>=300?"일단 하나는 세상에 나갔다":"넣다 보니 배가 가라앉았다";
return{LEG,LIVES,FULL,APPS,GREED,load,tilt,speed,guests,leg,line};
})();
if(typeof module!=="undefined")module.exports=BOAT;
