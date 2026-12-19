// 버그 아니고 기능입니다: 벌레가 나오는 빠르기, 이름표 읽기, 코드가 먹히는 정도. 화면은 g25.js, 시험은 tests/bug.test.mjs
const BUG=(()=>{
// 벌레가 갉아 먹는 코드. [글, 색]을 이어 붙인 줄
const CODE=[[["function ","k"],["출근","f"],["() {",""]],[["  if ","k"],["(졸림) ",""],["return ","k"],["이불;",""]],[["  // 나도 왜 되는지 모름","c"]],[["  월급 += ",""],["0","n"],[";",""]],[["  // 건드리지 마시오","c"]],[["  while ","k"],["(회의중) ",""],["딴생각","f"],["();",""]],[["  // 이거 지우면 큰일 남","c"]],[["  ",""],["퇴근","f"],["(내일);",""]],[["  let ","k"],["최종_진짜최종 = ",""],["2","n"],[";",""]],[["  return ","k"],["집;",""]],[["}",""]]];
const REAL="기능",FAKE=["기눙","가능","기농","긔능","기늉"];
const WAVE=18,FIRST=12; // 첫 배포와 그다음 배포 사이
const KEEP=.45; // 코드가 이만큼만 남으면 서버가 꺼진다
const gap=t=>Math.max(.2,.95-t*.011);
const speed=t=>Math.min(150,58+t*1.1);
// 무엇이 나올까: bug 한 번에 잡힘, big 잡으면 둘로 갈라짐, feat 건드리면 안 됨, fake 이름표가 틀린 벌레
function kind(t,r){if(t<4)return"bug";const f=.2,k=t>22?.1:0,b=t>9?.16:0;return r<f?"feat":r<f+k?"fake":r<f+k+b?"big":"bug"}
const waves=t=>t<FIRST?0:1+Math.floor((t-FIRST)/WAVE),crowd=n=>6+n*2;
const tag=(k,r)=>k==="feat"?REAL:k==="fake"?FAKE[Math.min(FAKE.length-1,r*FAKE.length|0)]:"";
// 남은 코드로 서버 체력 0~1
const hp=(left,all)=>Math.max(0,Math.min(1,(left/all-KEEP)/(1-KEEP)));
// 두드린 곳에 걸린 것들. 기능이 제일 가까우면 기능을 건드린 것
function hit(list,x,y,r=32){const d=list.map((b,i)=>[Math.hypot(b.x-x,b.y-y)-(b.kind==="big"?8:0),i]).filter(a=>a[0]<=r).sort((a,b)=>a[0]-b[0]);if(!d.length)return{feat:-1,bugs:[]};const n=list[d[0][1]];return n.kind==="feat"?{feat:d[0][1],bugs:[]}:{feat:-1,bugs:d.map(a=>a[1]).filter(i=>list[i].kind!=="feat")}}
const line=n=>n<30?"버그보다 코롱이가 먼저 퇴근했다":n<80?"고치긴 했는데 왜 되는지는 모른다":n<160?"버그들이 이 코드를 피해 다니기 시작했다":"버그가 사표를 냈다";
return{CODE,REAL,FAKE,WAVE,FIRST,KEEP,gap,speed,kind,waves,crowd,tag,hp,hit,line};
})();
if(typeof module!=="undefined")module.exports=BUG;
