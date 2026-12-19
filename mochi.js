// 떡메 치기: 박자표와 맞음 판정. 화면은 g26.js, 시험은 tests/mochi.test.mjs
const MOCHI=(()=>{
const PERFECT=.065,GOOD=.155;
// n번째 마디의 한 박 길이. 여덟 마디마다 한 단계 빨라진다
const level=n=>Math.floor(n/8);
const beat=n=>Math.max(.36,.66-level(n)*.035);
// 마디 종류: one 쿵, two 쿵쿵, rest 잠깐(치지 않음). 처음 여덟 마디는 쿵만
function kind(n,r,prev){if(n<8)return"one";if(prev==="rest")return r<.35&&n>=16?"two":"one";if(r<.16)return"rest";if(n>=14&&r<.16+Math.min(.34,.14+level(n)*.03))return"two";return"one"}
// 마디가 at에 시작할 때 쳐야 할 때와 다음 마디가 시작하는 때. 손은 치는 때 사이에 들어온다
function bar(n,k,at){const b=beat(n);return k==="rest"?{hits:[],hand:[at-b*.5,at+b*.5],next:at+b}:k==="two"?{hits:[at,at+b*.5],hand:[at+b*.75,at+b*1.25],next:at+b*2}:{hits:[at],hand:[at+b*.3,at+b*.7],next:at+b}}
// 두드린 때와 쳐야 할 때의 차이로 판정
const judge=d=>{d=Math.abs(d);return d<=PERFECT?"perfect":d<=GOOD?"good":""};
const score=(g,combo)=>(g==="perfect"?2:1)+(combo>0&&combo%10===0?5:0);
const line=n=>n<25?"떡보다 손이 더 부었다":n<80?"먹을 만한 떡이 나왔다":n<160?"방앗간에서 연락이 왔다":"절구가 먼저 항복했다";
return{PERFECT,GOOD,level,beat,kind,bar,judge,score,line};
})();
if(typeof module!=="undefined")module.exports=MOCHI;
