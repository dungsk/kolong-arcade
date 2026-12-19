// 익명 숫자만 센다: 처음 온 기기, 오늘 온 기기, 다른 날 다시 온 기기, 게임별 판 수. 적은 말과 점수는 보내지 않는다.
const STAT="https://abacus.jasoncameron.dev/",NS="kolong-arcade",kst=(n=0)=>new Date(Date.now()+9*36e5-n*864e5).toISOString().slice(0,10);
const counting=()=>{try{return location.hostname==="dungsk.github.io"&&!navigator.webdriver&&!localStorage.getItem("kolong-owner")}catch{return false}};
const count=k=>{if(counting())fetch(`${STAT}hit/${NS}/${k}`,{keepalive:true,referrerPolicy:"no-referrer",credentials:"omit"}).catch(()=>{})};
function countVisit(){
  if(!counting())return;
  try{const K="kolong-visit-v1",v=JSON.parse(localStorage.getItem(K))||{},d=kst();if(v.last===d)return;
    const back=v.last&&!v.back;localStorage.setItem(K,JSON.stringify({last:d,back:v.back||!!v.last}));
    if(!v.last)count("visitors");if(back)count("returned");count("day-"+d)}catch{}
}
