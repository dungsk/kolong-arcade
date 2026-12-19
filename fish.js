// 낚시의 물고기와 확률. 화면을 모르는 순수한 자료와 계산이라 node로 시험한다 (tests/fish.test.mjs).
// k는 저장에 쓰는 이름이라 바꾸지 않는다. big: 그림자 크기 0~3, cm: 크기 범위, won: 기준 값
const FISH=(()=>{
const LIST=[
 {k:"jango",n:"잔고등어",big:0,cm:[18,32],won:90,d:"통장 잔고를 볼 때마다 등이 푸르러진다"},
 {k:"saeu",n:"월세우",big:0,cm:[6,14],won:60,d:"매달 25일이면 허리가 더 굽는다"},
 {k:"danta",n:"단타멸치",big:0,cm:[4,9],won:40,d:"샀다 팔았다 하루에 서른 번. 남은 건 수수료"},
 {k:"monday",n:"월요병어",big:0,cm:[15,28],won:100,d:"일요일 저녁부터 앓는다. 금요일에 낫는다"},
 {k:"jogi",n:"퇴근조기",big:0,cm:[17,30],won:110,d:"여섯 시 정각에 사라진다. 잡기 어렵다"},
 {k:"can",n:"깡통게",big:0,cm:[8,16],won:70,d:"계좌가 텅 비면 이 안에 들어가 산다"},
 {k:"cut",n:"손절갈치",big:1,cm:[60,120],won:150,d:"더 잃기 전에 잘라 냈다. 아픈데 잘한 일이다"},
 {k:"floor",n:"하한가자미",big:1,cm:[22,40],won:140,d:"하루에 30%까지만 떨어진다. 바닥에 붙어 산다"},
 {k:"tax",n:"세금붕장어",big:1,cm:[50,90],won:30,d:"제일 먼저 와서 제일 많이 가져간다"},
 {k:"short",n:"공매도루묵",big:1,cm:[15,26],won:260,d:"빌려서 먼저 판다. 싸지면 사서 갚고, 비싸지면 운다"},
 {k:"soul",n:"영끌낙지",big:1,cm:[30,60],won:280,d:"다리 여덟 개로 집 한 채를 꽉 안고 있다"},
 {k:"allin",n:"몰방어",big:2,cm:[60,110],won:320,d:"한 종목에 다 넣었다. 살이 올랐다 내렸다 한다"},
 {k:"draw",n:"청약오징어",big:1,cm:[20,38],won:270,d:"경쟁률을 보고 먹물을 뿜었다"},
 {k:"hold",n:"존버문어",big:2,cm:[50,100],won:340,d:"바위에 붙어 십 년째 안 판다"},
 {k:"jeonse",n:"전세전복",big:1,cm:[8,17],won:300,d:"등기부를 세 번 떼어 보고 나서야 문을 연다"},
 {k:"gold",n:"배당금붕어",big:1,cm:[10,22],won:360,d:"회사가 번 돈을 나눠 준다. 먹이는 안 나눠 준다"},
 {k:"rocket",n:"떡상어",big:3,cm:[180,320],won:900,d:"오르기 시작하면 아무도 못 말린다. 이빨은 떡이다"},
 {k:"whale",n:"큰손고래",big:3,cm:[700,1500],won:1200,d:"한 번 움직이면 바닷물이 출렁한다"},
 {k:"turn",n:"인생역전갱이",big:2,cm:[20,36],won:800,d:"어제까지 잔고등어였다고 한다"},
 {k:"bone",n:"황금뼈다랑어",big:3,cm:[120,220],won:3000,d:"꼬리가 뼈다귀다. 코롱이가 평생 찾던 그것"}];
// 그림자 크기마다 나올 수 있는 물고기와 비중. 큰 그림자일수록 귀하다
const ODDS=[{jango:20,saeu:18,danta:18,monday:16,jogi:14,can:14},{cut:16,floor:16,tax:14,short:12,soul:12,draw:12,jeonse:10,gold:8},{allin:44,hold:44,turn:12},{rocket:50,whale:42,bone:8}];
const get=k=>LIST.find(f=>f.k===k);
// r, q: 0~1 난수. 같은 난수면 늘 같은 결과
function pick(big,r,q){
  const o=Object.entries(ODDS[big]),sum=o.reduce((a,x)=>a+x[1],0);let t=r*sum,k=o.at(-1)[0];
  for(const[n,w]of o){if(t<w){k=n;break}t-=w}
  const f=get(k),cm=Math.round(f.cm[0]+(f.cm[1]-f.cm[0])*q*q),won=Math.round(f.won*(.8+.6*q*q)/10)*10;
  return{...f,cm,won};
}
// 도감: {이름:[잡은 수, 최고 크기]}. 처음이거나 기록이면 알려 준다
function log(dex,f){const o=dex[f.k];dex[f.k]=[(o?.[0]||0)+1,Math.max(o?.[1]||0,f.cm)];return!o?"new":f.cm>o[1]?"big":""}
return{LIST,ODDS,get,pick,log};
})();
if(typeof module!=="undefined")module.exports=FISH;
