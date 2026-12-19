// 코롱이 목욕탕의 손님, 때에서 나온 물건, 무게와 흔들기 계산. 화면을 모른다 (tests/bath.test.mjs)
const BATH=(()=>{
// 왜 더러워졌나, 얼룩 색, 얼마나 안 지워지나
const LIST=[
 ["흙탕물에서 배영함","#a9783f",1],["떡볶이를 온몸으로 먹음","#ee5a3c",1],["초코 우유로 세수함","#8d5a3a",1],["파란 주식 보고 파래짐","#5b8ff0",1],["딸기잼 위에서 낮잠","#f0608f",1],
 ["잔디밭에서 데굴데굴","#7bb04a",1],["카레에 한 번 빠졌음","#e0a21c",1.35],["오징어한테 졌음","#5a5468",1.35],["이불 밖으로 안 나온 지 사흘","#a39a8c",1.35],["포도 주스랑 싸움","#8c62c9",1.35]].map(([why,col,hard])=>({why,col,hard}));
const LOOT=[["로또 꽝",1],["작년 영수증",3],["이어폰 한쪽",5],["오백 원",8],["부장님 볼펜",12],["양말 한 짝",40],["잃어버린 리모컨",110],["족발 뼈",160],["벽돌",600]];
const mix=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// 첫 두 손님은 잘 지워지는 얼룩으로
const deal=r=>{const a=mix(LIST,r),e=a.filter(c=>c.hard===1).slice(0,2);return[...e,...a.filter(c=>!e.includes(c))]};
// 두 손님에 한 번꼴로 뭔가 나온다. 무거운 것일수록 드물다
function loot(r){if(r()<.5)return null;const w=LOOT.map((_,i)=>LOOT.length-i),q=r()*w.reduce((a,b)=>a+b,0);let s=0;const i=w.findIndex(v=>(s+=v)>q);return{name:LOOT[i][0],g:LOOT[i][1]}}
// 온몸을 다 밀면 140g, 잘 안 지워지는 얼룩은 그만큼 더 나온다
const grams=(part,hard)=>140*part*hard;
// 손가락이 방향을 바꿀 때마다 한 번 턴 것으로 센다. 손떨림은 세지 않는다
function shaker(min=26){let far=null,dir=0,n=0;return{get n(){return n},move(x){if(far===null){far=x;return false}const d=x-far;
 if(dir===0){if(Math.abs(d)>=min){dir=Math.sign(d);far=x;n++;return true}return false}
 if(d*dir>0){far=x;return false}if(Math.abs(d)>=min){dir=-dir;far=x;n++;return true}return false},lift(){far=null;dir=0}}}
const noodles=g=>g<55?"라면 사리 반 개도 안 됨":`라면 사리 ${Math.round(g/110)}개 무게`;
return{LIST,LOOT,deal,loot,grams,shaker,noodles};
})();
if(typeof module!=="undefined")module.exports=BATH;
