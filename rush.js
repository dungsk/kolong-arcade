// 정신없는 3초: 무엇이 어떤 순서로 나오고 얼마나 빨라지나. 화면은 g23.js, 시험은 tests/rush.test.mjs
const RUSH=(()=>{
const LIVES=3;
// w 시키는 말, t 처음에 주는 시간(초), keep 끝까지 버티면 성공
const LIST={alarm:{w:"꺼!",t:2.8},wait:{w:"참아!",t:2.4,keep:1},pop:{w:"터뜨려!",t:3},hide:{w:"꾹 눌러 숨겨!",t:3,keep:1},pay:{w:"잡아!",t:3},kick:{w:"이불 걷어차!",t:2.8},dodge:{w:"피해!",t:3.4,keep:1},odd:{w:"강아지 찾아!",t:3.6},wipe:{w:"닦아!",t:3.6},stop:{w:"멈춰!",t:3.4},eat:{w:"먹어!",t:3},stir:{w:"저어!",t:3.6},save:{w:"저장!",t:3.2},wake:{w:"위로 일으켜!",t:2.8},poop:{w:"똥 치워!",t:3.6}};
const KEYS=Object.keys(LIST);
// 다 한 번씩 나온 뒤에 다시 섞는다. 같은 것이 연달아 나오지 않는다
function deal(rnd,last=""){const a=[...KEYS];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}if(a[0]===last)a.push(a.shift());return a}
const level=n=>Math.floor(n/5),quick=n=>Math.min(2,1+level(n)*.16),time=(k,n)=>LIST[k].t/quick(n);
const line=n=>n<5?"손이 아직 자고 있다":n<15?`${n}개 해냈다. 정신은 거기 두고 왔다`:n<30?`${n}개 연속 처리. 부장님이 탐낸다`:`${n}개. 사람 손이 아니다`;
return{LIVES,LIST,KEYS,deal,level,quick,time,line};
})();
if(typeof module!=="undefined")module.exports=RUSH;
