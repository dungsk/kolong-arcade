// 지옥철: 열차가 몇 명까지 버티나. 화면을 모르는 순수한 계산이라 node로 시험한다 (tests/subway.test.mjs)
const SUBWAY=(()=>{
// size: 버티는 사람 수, rate: 1초에 타는 사람, 나머지는 그날의 사정
const WEEK=[{n:"월요일",say:"몸이 무겁다",size:27,rate:9},{n:"화요일",say:"모두 배낭을 멨다",size:27,rate:9,bag:.45},{n:"수요일",say:"비 와서 창문에 김이 꼈다",size:30,rate:10,fog:true},{n:"목요일",say:"기관사가 급하다",size:30,rate:13,hurry:3.4},{n:"금요일",say:"불금! 다들 뛴다",size:36,rate:16}];
const limit=(day,r)=>Math.round(WEEK[day].size*(.82+.36*r())); // 날마다 조금씩 달라서 외울 수 없다
const strain=(load,max)=>Math.max(0,Math.min(1,(load/max-.6)/.4));
// 실어 나른 사람. 꽉 채우면 지붕에도 탄다
const ride=(load,max,heads=load)=>load>max?0:heads+(load/max>=.92?8:load/max>=.8?3:0);
return{WEEK,limit,strain,ride};
})();
if(typeof module!=="undefined")module.exports=SUBWAY;
