// 투자법 계산. 화면도 저장도 모르는 순수한 계산이라 node로 시험한다 (tests/invest.test.mjs).
// 모두 100으로 시작한다. 오늘까지의 종가로 정하고 내일의 등락을 받는다. 미래 값은 절대 보지 않는다.
// 단순화: 배당과 세금 없음, 사고팔 때 0.1%, 2배 상품 비용 하루 0.004%(1년에 약 1%), 종가에 바로 체결.
const INVEST=(()=>{
const FEE=.001,DRAG=.00004,MONTH=21;
const RUNNERS=[
 {id:"hold",name:"버티기",say:"사고 잊는다"},
 {id:"parts",name:"월급날 적립",say:"달마다 나눠 산다"},
 {id:"line",name:"120일선 타기",say:"평균선 위에서만 산다"},
 {id:"calm",name:"변동성 조절",say:"출렁이면 줄인다"},
 {id:"forty",name:"40분할",say:"2배를 쪼개 사서 10%에 판다"},
 {id:"lev",name:"2배 레버리지",say:"오를 때도 내릴 때도 2배"}];
const move=(c,i)=>c[i+1]/c[i]-1,twice=r=>Math.max(0,1+2*r-DRAG);
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
// 얼마나 담을지(0~1)를 날마다 정하는 방식 공통. want(i)는 i일까지만 봐야 한다
function follow(c,from,days,want){
  const out=[100];let v=100,w=0;
  for(let i=from;i<from+days;i++){const n=want(i);v*=1-Math.abs(n-w)*FEE;v*=1+n*move(c,i);w=n;out.push(v)}
  return out;
}
const line=c=>i=>c[i]>mean(c.slice(Math.max(0,i-119),i+1))?1:0;
// 최근 20일 하루 출렁임이 1%면 다 담고, 2%면 반만 담는다
const calm=c=>i=>{const r=[];for(let k=Math.max(0,i-20);k<i;k++)r.push(move(c,k));if(!r.length)return 1;const m=mean(r),s=Math.sqrt(mean(r.map(x=>(x-m)**2)));return s>0?Math.min(1,.01/s):1};
function parts(c,from,days){
  const n=Math.max(1,Math.round(days/MONTH)),out=[100];let cash=100,units=0;
  for(let d=0;d<=days;d++){if(d%MONTH===0&&d/MONTH<n){units+=100/n/c[from+d];cash-=100/n}if(d)out.push(cash+units*c[from+d])}
  return out;
}
function lev(c,from,days){const out=[100];for(let i=from;i<from+days;i++)out.push(out.at(-1)*twice(move(c,i)));return out}
// 2배 상품을 40번에 나눠 산다. 반은 날마다, 반은 평균 산 값보다 쌀 때만. 평균보다 10% 오르면 다 팔고 처음부터
function forty(c,from,days){
  const price=lev(c,from,days),out=[100];let cash=100,units=0,paid=0,one=cash/40;
  const buy=(p,won)=>{won=Math.min(won,cash);if(won<=0||p<=0)return;cash-=won;units+=won*(1-FEE)/p;paid+=won};
  buy(price[0],one);
  for(let d=1;d<=days;d++){
    const p=price[d],avg=units>0?paid/units:0;
    if(units>0&&p>=avg*1.1){cash+=units*p*(1-FEE);units=paid=0;one=cash/40}
    else if(units>0){buy(p,one/2);if(p<=avg)buy(p,one/2)}
    else buy(p,one);
    out.push(cash+units*p);
  }
  return out;
}
const race=(c,from,days)=>({hold:Array.from({length:days+1},(_,d)=>c[from+d]/c[from]*100),parts:parts(c,from,days),line:follow(c,from,days,line(c)),calm:follow(c,from,days,calm(c)),forty:forty(c,from,days),lev:lev(c,from,days)});
// 가장 높았던 때에서 가장 많이 빠진 비율
const worst=a=>{let top=0,w=0;for(const v of a){top=Math.max(top,v);w=Math.max(w,1-v/top)}return w};
return{RUNNERS,race,worst};
})();
if(typeof module!=="undefined")module.exports=INVEST;
