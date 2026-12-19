// 까먹기 전에: 접시(기억) 하나가 얼마나 버티고, 언제 돌려야 오래 남는지. 화면은 g30.js, 시험은 tests/plate.test.mjs
const PLATE=(()=>{
const TOP=3,LIVES=3,SWEET=.34,EARLY=.68;
// [기억할 것, 까먹으면 생기는 일]
const LIST=[["비밀번호","다섯 번 틀려서 잠겼다"],["엄마 생신","엄마가 전화를 안 받는다"],["냉장고 두부","두부가 걸어 나왔다"],["주차한 층","차 찾다가 해가 졌다"],["가스 불","집까지 뛰어갔다"],["친구 이름","\"어… 너!\"라고 불렀다"],["회의 시간","나만 없었다"],["세탁기 빨래","쉰내가 난다"],["무료 체험","연간 결제가 됐다"],["바지 지퍼","하루 종일 열려 있었다"],["우산","버스가 가져갔다"],["고양이 밥","고양이가 째려본다"],["단톡방 답장","읽씹한 사람이 됐다"],["영어 단어","bear를 맥주로 읽었다"],["충전기","배터리 1%"],["약 먹기","세 번 먹은 것 같다"]];
const span=lv=>4.2*Math.pow(1.5,lv);
// 남은 기억 m(1~0)일 때 돌리면. 거의 까먹었을 때 돌려야 한 단계 오래 간다
function spin(m,lv){if(m>EARLY)return{kind:"early",lv,m:m,pts:0};if(m>SWEET)return{kind:"ok",lv,m:1,pts:10};const up=lv+1;return{kind:up>TOP?"forever":"sweet",lv:up,m:1,pts:up>TOP?200:30*up}}
const pace=z=>Math.min(5,1+z/60+(z/90)**2);
const gap=z=>Math.max(1.3,3-z/22);
const line=s=>s>=6000?"머릿속에 박물관을 차렸다":s>=2500?"오늘 본 건 내일도 기억난다":s>=800?"반은 기억난다. 어느 반이더라":"뭘 하려고 했는지 까먹었다";
return{TOP,LIVES,SWEET,EARLY,LIST,span,spin,pace,gap,line};
})();
if(typeof module!=="undefined")module.exports=PLATE;
