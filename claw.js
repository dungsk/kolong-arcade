// 인형 뽑기: 인형 열두 가지, 쌓이는 방식, 얼마나 꽉 잡았나. 화면은 g22.js, 시험은 tests/claw.test.mjs
const CLAW=(()=>{
const L=100,R=336,FLOOR=492,CHUTE=58,TRIES=5,PILE=15;
// r 크기, w 무거움(잘 빠짐), p 인형 값, q 흔한 정도
const LIST={
 berry:{n:"딸기 코롱",c:"#ff5d6c",r:27,w:0,p:3000,q:5},tang:{n:"귤 코롱",c:"#ff9d2e",r:26,w:0,p:3000,q:5},egg:{n:"달걀 코롱",c:"#fff7e6",r:27,w:0,p:3500,q:4},
 bread:{n:"붕어빵 코롱",c:"#d8924a",r:28,w:.05,p:4000,q:4},bee:{n:"꿀벌 코롱",c:"#ffd23e",r:27,w:0,p:4000,q:4},sushi:{n:"초밥 코롱",c:"#ffffff",r:29,w:.05,p:5000,q:3},
 shark:{n:"상어 코롱",c:"#7fa6c9",r:30,w:.08,p:6000,q:3},octo:{n:"문어 코롱",c:"#f0688a",r:29,w:.08,p:6000,q:3},melon:{n:"수박 코롱",c:"#43b565",r:34,w:.11,p:8000,q:2},
 star:{n:"별 코롱",c:"#ffe27a",r:29,w:.06,p:9000,q:2},ghost:{n:"유령 코롱",c:"#d9d2ff",r:28,w:.12,p:10000,q:1.5},gold:{n:"황금 코롱",c:"#ffc928",r:30,w:.14,p:30000,q:1}};
const KEYS=Object.keys(LIST);
// 황금은 한 판에 많아야 하나
function deal(rnd,n=PILE){const out=[];while(out.length<n){const bag=KEYS.filter(k=>k!=="gold"||!out.includes("gold"));let t=rnd()*bag.reduce((s,k)=>s+LIST[k].q,0);out.push(bag.find(k=>(t-=LIST[k].q)<0)||bag[0])}return out}
// 한 걸음: 떨어지고, 서로 밀고, 벽과 바닥에 닿는다
function settle(ds,dt){
 for(const d of ds){d.ox=d.x;d.oy=d.y;d.vy+=1500*dt;d.x+=d.vx*dt;d.y+=d.vy*dt}
 for(let k=0;k<8;k++){
  for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const a=ds[i],b=ds[j];let dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);const m=a.r+b.r;if(l>=m)continue;if(l<.01){dx=.01*(i%2?1:-1);dy=1;l=1}const q=(m-l)/l*.5;a.x-=dx*q;a.y-=dy*q;b.x+=dx*q;b.y+=dy*q}
  for(const d of ds){d.x=Math.max(L+d.r,Math.min(R-d.r,d.x));d.y=Math.min(FLOOR-d.r,d.y)}}
 for(const d of ds){d.vx=(d.x-d.ox)/dt*.93;d.vy=(d.y-d.oy)/dt*.96;if(Math.hypot(d.vx,d.vy)<14)d.vx=0;d.a+=(d.x-d.ox)/d.r*.8}}
// 집게가 x로 내려오면 무엇을 잡나. 한가운데일수록 꽉 잡는다. 둘 사이로 들어가면 둘 다 살짝 걸린다
function grab(ds,x){
 const c=ds.map(d=>({d,dx:d.x-x})).filter(o=>Math.abs(o.dx)<o.d.r*1.06).map(o=>({...o,top:o.d.y-Math.sqrt(Math.max(0,o.d.r**2-Math.min(o.d.r,Math.abs(o.dx))**2))})).sort((a,b)=>a.top-b.top);
 if(!c.length)return[];const a=c[0],b=c.find(o=>o!==a&&o.dx*a.dx<0&&Math.abs(o.dx)>o.d.r*.55&&Math.abs(a.dx)>a.d.r*.55&&Math.abs(o.d.y-a.d.y)<20);
 return b?[{d:a.d,q:.74},{d:b.d,q:.68}]:[{d:a.d,q:hold(a.dx,a.d.r,LIST[a.d.k].w)}]}
const hold=(dx,r,w)=>Math.max(0,1-(Math.abs(dx)/r)**1.5*1.25-w);
// 몇 초 매달려 있나. 꽉 잡았으면 끝까지
const FIRM=.72,hang=(q,rnd)=>q>=FIRM?Infinity:.1+q*2*(.5+rnd()*.8);
const won=v=>v.toLocaleString("ko-KR")+"원";
const line=(v,n,spent)=>n===0?`${won(spent)}을 기계에 기부했다`:n>=10?"사장님이 나왔다. 그만 와 달라고 한다":v<=spent?`${n}마리 뽑았다. 사는 게 더 쌌다`:`${n}마리! ${won(spent)} 넣고 ${won(v)}어치 들고 간다`;
return{L,R,FLOOR,CHUTE,TRIES,PILE,LIST,KEYS,FIRM,deal,settle,grab,hold,hang,line,won};
})();
if(typeof module!=="undefined")module.exports=CLAW;
