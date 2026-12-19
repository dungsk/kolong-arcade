// 저장 안 했는데: 글을 날리는 것들, 저장에 걸리는 시간, 파일 이름. 화면은 g20.js, 시험은 tests/save.test.mjs
const SAVE=(()=>{
const SEC=45;
// w 알려 주고 나서 닥칠 때까지(초), f 그냥 지나갈 확률
const BAD={
 cat:{w:2.3,f:.35,say:"고양이가 온다",hit:"고양이가 지우기를 깔고 앉음",miss:"고양이는 그냥 지나감"},
 cup:{w:2,f:0,say:"커피가 기운다",hit:"키보드가 커피를 마심",miss:""},
 up:{w:2.6,f:0,say:"업데이트하고 곧 다시 켜져요",hit:"업데이트 중 1%",miss:""},
 ai:{w:2.1,f:0,say:"AI: 제가 싹 정리할게요!",hit:"AI가 싹 정리함. 싹 다",miss:""},
 dark:{w:1.25,f:.4,say:"전등이 깜빡깜빡",hit:"정전",miss:"전등이 정신 차림"}};
const KEYS=Object.keys(BAD);
const pick=(last,r)=>{const a=KEYS.filter(k=>k!==last);return a[r()*a.length|0]};
// 뒤로 갈수록 자주, 짧게 알려 준다. t는 지난 시간
const gap=(t,r)=>(4.2-t*.045)*(.75+r()*.5),warn=(k,t)=>BAD[k].w*(1-t*.007);
// 안 저장한 줄이 많을수록 몰입하지만 저장도 오래 걸린다
const flow=u=>u<15?1:u<45?2:3,hold=u=>Math.min(2.4,.35+u*.011);
const NAME=["보고서","보고서_최종","보고서_최종2","보고서_진짜최종","보고서_진짜최종_수정","보고서_이게진짜최종","보고서_제발최종","보고서_최종_끝","보고서_끝_진짜끝","보고서_부장님이또바꿈","보고서_아무거나내자"];
const name=n=>NAME[Math.min(n,NAME.length-1)]+".txt";
const line=(kept,lost,saves)=>kept?lost>=20?`날린 ${lost}줄이 제일 잘 쓴 부분이었다`:lost?`${name(saves)} 제출. 날린 건 ${lost}줄뿐`:`${name(saves)} 제출. 한 줄도 안 날렸다`:"분명히 썼는데 아무것도 없다";
return{SEC,BAD,KEYS,pick,gap,warn,flow,hold,name,line};
})();
if(typeof module!=="undefined")module.exports=SAVE;
