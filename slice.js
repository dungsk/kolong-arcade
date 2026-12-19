// 구독 썰기: 무엇이 튀어 오를지, 썰렸는지, 통장에서 얼마가 나갈지. 화면은 g27.js, 시험은 tests/slice.test.mjs
const SLICE=(()=>{
const START=150000,G=640,FLOOR=640;
// [이름, 한 달 값, 색]
const SUBS=[["드라마 무제한",13500,"#ff6b5e"],["음악 무제한",10900,"#7c5cff"],["헬스장 (두 번 감)",29900,"#3f9be0"],["새벽배송 멤버십",7900,"#36b37e"],["클라우드 2TB",11900,"#4f7ff0"],["웹툰 정기권",4900,"#ff9f43"],["영어회화 앱",19900,"#e0569b"],["면도날 정기배송",8900,"#5c6b8a"],["사진 보정 프리미엄",6500,"#c9618b"],["명상 앱 (안 켬)",9900,"#5fae8b"],["OTT 네 번째 것",12900,"#b0413e"],["꽃 정기배송",24900,"#e884a6"]];
const ASK=["정말 해지하시겠어요?","혜택이 사라지는데요?","마지막으로 한 번만요"];
const FREE=29900,PAY=40000; // 무료 체험을 놓치면 나가는 돈, 월급봉투를 썰면 잃는 돈
const gap=n=>Math.max(.85,1.9-n*.035);
const size=(n,r)=>Math.min(6,1+Math.floor(Math.min(4,n/7)+r*1.6));
// 한 번에 튀어 오르는 묶음. pay는 많아야 하나, 첫 세 번은 구독만
function wave(n,rnd){const k=size(n,rnd()),a=Array.from({length:k},()=>{const r=rnd();return n>=6&&r<.17?"ask":n>=4&&r<.32?"free":"sub"});if(n>=3&&rnd()<.34)a.push("pay");return a}
// 손가락이 지나간 선분과 카드 가운데 사이 거리
function near(ax,ay,bx,by,x,y){const dx=bx-ax,dy=by-ay,q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/q)):0;return Math.hypot(ax+dx*t-x,ay+dy*t-y)}
// 가장 높이 오를 곳까지 던지는 빠르기와 떠 있는 시간
const toss=apex=>{const v=Math.sqrt(2*G*(FLOOR-apex));return{vy:-v,air:2*v/G}};
const price=c=>c.kind==="free"?FREE:c.p;
// 한 번 그어서 여러 장이면 장마다 10%씩 더
const bundle=ps=>Math.round(ps.reduce((a,b)=>a+b,0)*(1+.1*(ps.length-1))/100)*100;
const won=v=>v.toLocaleString("ko-KR")+"원";
const line=s=>s<=0?"아무것도 해지하지 못했다":`1년이면 ${won(s*12)}. ${s<300000?"해지 버튼은 늘 맨 아래에 있다":s<1000000?"통장이 오랜만에 숨을 쉰다":"고객센터가 코롱이 번호를 저장했다"}`;
return{START,G,FLOOR,SUBS,ASK,FREE,PAY,gap,size,wave,near,toss,price,bundle,won,line};
})();
if(typeof module!=="undefined")module.exports=SLICE;
