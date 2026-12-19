// 월급 지키기: 한 달 동안 누가 언제 월급을 노리나. 화면을 모르는 순수한 계산이라 node로 시험한다 (tests/pay.test.mjs). 하루가 1초, 돈은 만 원
const PAY=(()=>{
const DAYS=31,PAY=300;
// [이름표, 가져가는 돈, 빠르기]
const BAD=[["배달비",8,1],["택시",7,1.1],["1+1",5,1.5],["구독료",4,1.2],["축의금",10,.85],["치맥",8,1],["새벽 쇼핑",12,.9],["게임 아이템",9,1.15],["커피",5,1.35],["오늘만 세일",11,1.25],["모임 회비",7,.95],["택배",9,1.05],["마감 임박",10,1.4],["영양제",8,.9]];
const GOOD=[["엄마 용돈",10],["연말정산",12],["중고 판매",8],["이자",3]];
const BIG=[{k:"card",day:14,n:"지난달의 나",won:80,hp:9,v:.4},{k:"rent",day:25,n:"집주인",won:60,hp:99,v:.36}];
const gap=t=>.86-.58*Math.min(1,t/24); // 다음 손까지 걸리는 시간
const open=r=>({r,next:.5,n:0,big:0,bag:[],last:0});
// t초까지 나와야 할 손들. 같은 이름이 이어서 나오지 않게 가방에서 꺼낸다
function due(m,t){
 const out=[];
 if(m.big<BIG.length&&t>=BIG[m.big].day-1){out.push({...BIG[m.big++]});m.next=Math.max(m.next,t+1.3)}
 while(t>=m.next&&t<DAYS-1.2){
  const good=m.n>=4&&m.n-m.last>=6&&m.r()<.3;if(good)m.last=m.n;
  if(good){const[n,won]=GOOD[m.r()*GOOD.length|0];out.push({k:"good",good:true,n,won,hp:1,v:.9})}
  else{if(!m.bag.length){m.bag=[...BAD];for(let i=m.bag.length-1;i>0;i--){const j=m.r()*(i+1)|0;[m.bag[i],m.bag[j]]=[m.bag[j],m.bag[i]]}}const[n,won,v]=m.bag.pop();out.push({k:"bad",n,won,hp:1,v:v*(1+.5*t/DAYS)})}
  m.n++;m.next+=gap(t)*(.8+.4*m.r());
 }
 return out;
}
const haggle=(won,slaps)=>Math.max(20,won-3*slaps);
return{DAYS,PAY,BIG,open,due,haggle};
})();
if(typeof module!=="undefined")module.exports=PAY;
