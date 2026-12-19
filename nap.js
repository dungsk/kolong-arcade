// 딱 5분만: 자는 동안 흐르는 시간, 깨우는 것들, 깬 뒤의 변명. 화면은 g18.js, 시험은 tests/nap.test.mjs
const NAP=(()=>{
const START=420; // 오전 7시
// 깨우는 것마다 [처음 나오는 때(초), 자주 나오는 정도, 1초에 얼마나 깨우나]
const KIND={bug:[0,4,.085],clock:[3,3,.13],phone:[9,3,.12],sun:[14,2,.15],mom:[20,2,.1],sheep:[7,2,0]};
const CALL=["부장님","김 대리","우리 팀 단톡방","팀장님","070 광고"],MOM=["해가 중천이다!","이불 빨게 내놔!","밥 식는다!","너 회사 안 가?"];
const gap=t=>Math.max(.42,1.7-t*.02);
// 오래 잘수록 같은 소리에도 잘 깬다
const light=t=>1+t/55;
// 지금 나와 있는 종류는 다시 안 고른다. 모기만 여러 마리
function pick(t,here,r){const a=Object.keys(KIND).filter(k=>t>=KIND[k][0]&&(k==="bug"?here.filter(x=>x===k).length<3:!here.includes(k)));if(!a.length)return"";let q=r()*a.reduce((s,k)=>s+KIND[k][1],0);return a.find(k=>(q-=KIND[k][1])<0)||a[a.length-1]}
// 덜 깰수록 시간이 빨리 간다: 깊이 2 꿀잠, 1 얕은 잠, 0 비몽사몽
const deep=wake=>wake<.25?2:wake<.6?1:0,SPEED=[2,4,7];
const hm=m=>{m=Math.floor(m)%1440;const h=Math.floor(m/60);return`${h<12?"오전":"오후"} ${h%12||12}:${String(m%60).padStart(2,"0")}`};
const MARK=[[540,"지각 확정!"],[630,"회의 시작했대"],[720,"점심시간!"],[840,"반차로 바뀜"],[960,"오늘 안 온 걸로 됨"],[1080,"다들 퇴근함"],[1320,"하루가 사라짐"]];
// 넘긴 때가 있으면 그 말을 돌려준다
const passed=(a,b)=>MARK.find(([m])=>a<m&&b>=m)?.[1]||"";
const dur=m=>{m=Math.floor(m);const h=Math.floor(m/60);return(h?`${h}시간`:"")+(h&&m%60?" ":"")+(m%60||!h?`${m%60}분`:"")};
// 아홉 시까지가 출근
const line=n=>{const now=START+n;return`${hm(now)} 기상. `+(now<540?`출근까지 ${dur(540-now)}, 아직 살 수 있다`:now<1080?`${dur(now-540)} 지각`:"회사가 먼저 퇴근했다")};
return{START,KIND,CALL,MOM,MARK,SPEED,gap,light,pick,deep,hm,passed,dur,line};
})();
if(typeof module!=="undefined")module.exports=NAP;
