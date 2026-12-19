// 깡통 감별사의 집과 돈 계산. 단위는 천만 원. 화면을 모른다 (tests/can.test.mjs)
const CAN=(()=>{
// 경매에 넘어가면 시세의 이만큼에 팔린다고 친다 (이 게임의 가정)
const LOW=.72,HIGH=.9;
// 금액과 상관없이 멈춰야 하는 것 [쪽지, 이유]
const STOP=[["등기부 주인은 신탁 회사","신탁된 집은 신탁 회사 동의가 먼저"],["가압류 1건, 별거 아니래요","가압류가 있는 집은 피하자"],["임차권등기가 있네요","앞 세입자가 보증금을 못 받고 나갔다는 표시"],["주인은 김멍멍, 나온 사람은 이야옹","위임장을 보고 주인에게 직접 전화부터"],["등기부는 입금하면 보여 준대요","등기부는 누구나 떼어 볼 수 있다"],["전입신고는 석 달 뒤에 해 달래요","그동안 법이 지켜 주지 않는다"]];
// 겁나지만 보증금과는 상관없는 것
const FINE=["벽지 얼룩이 토끼를 닮음","옥상에 고양이가 살고 있음","4층인데 F층이라고 적힘","변기가 하늘색임","윗집이 탭댄스 동호회 회장","현관문에 전단지 서른 장","집주인 말이 너무 많음","엘리베이터가 사색에 잠김"];
const PUSH=["방금 전화 세 통 왔어요","지금 안 하면 나가요","사장님이라 특별히","제 동생이면 무조건 해요","이런 집 이제 없어요","다른 분이 오고 계세요"];
const won=n=>n<10?`${n},000만`:`${Math.floor(n/10)}억${n%10?` ${n%10},000만`:""}`;
// 먼저 온 순서대로 나눠 준다. 남은 돈이 없으면 못 받는다
const split=(sold,claims)=>{let left=sold;return claims.map(c=>{const g=Math.min(left,c);left-=g;return g})};
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1)),pick=(r,a)=>a[Math.floor(r()*a.length)];
// n: 몇 번째 집인가. 처음 셋은 은행과 나만, 그다음부터 앞 세입자, 여섯 번째부터 쪽지
function house(n,r){
  const bad=r()<.5,stop=bad&&n>=5&&r()<.45,price=int(r,20,60),sum=Math.round(price*(bad&&!stop?.95+r()*.25:.42+r()*.23));
  const mine=Math.max(4,Math.round(sum*(.3+r()*.3))),rest=sum-mine,prev=n>=3&&r()<.7?Math.max(1,Math.round(rest*(.25+r()*.4))):0,bank=rest-prev;
  const q=stop?pick(r,STOP):null,note=q?q[0]:n>=5&&r()<.6?pick(r,FINE):"";
  return{price,bank,prev,mine,bad,stop,note,push:pick(r,PUSH),sold:price*(LOW+r()*(HIGH-LOW)),why:q?q[1]:bad?`앞에서 ${won(bank+prev)} 원이 먼저 나간다`:""};
}
const mineBack=h=>split(h.sold,[h.bank,h.prev,h.mine])[2];
return{LOW,HIGH,STOP,FINE,PUSH,won,split,house,mineBack};
})();
if(typeof module!=="undefined")module.exports=CAN;
