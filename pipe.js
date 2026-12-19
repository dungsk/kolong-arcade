// 어디가 막혔지: 화면에서 서버를 지나 창고까지 가는 관. 화면은 g32.js, 시험은 tests/pipe.test.mjs
// 칸 하나는 뚫린 방향의 합이다: 위1 오른쪽2 아래4 왼쪽8
const PIPE=(()=>{
const C=5,R=6,LIVES=3,DIR=[[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]];
const turn=m=>((m<<1)|(m>>3))&15,back=b=>b<4?b<<2:b>>2,bits=m=>DIR.filter(d=>m&d[0]).length;
const ASK=["장바구니 보여 줘","내 사진 어디 갔어?","비밀번호 까먹었어","오늘 점심 뭐야?","주문한 거 왔어?","로그인할래","좋아요 몇 개야?","어제 쓴 글 보여 줘"];
const FAIL=["로딩 중… 로딩 중…","404 그런 건 없대","500 서버가 울고 있다","무한 동그라미","새로고침 백 번"];
// 위에서 들어와 아래로 나가는 길. 가운데쯤 곧게 지나는 한 칸은 돌릴 수 없는 서버
function path(rnd,min){for(let k=0;k<400;k++){let x=rnd()*C|0,y=0;const p=[[x,y]],seen=new Set([x+","+y]);while(true){if(y===R-1&&(p.length>=min||rnd()<.15))break;const o=DIR.filter(([b,dx,dy])=>{const u=x+dx,v=y+dy;return u>=0&&u<C&&v>=0&&v<R&&!seen.has(u+","+v)});if(!o.length)break;const[,dx,dy]=o[rnd()*o.length|0];x+=dx;y+=dy;p.push([x,y]);seen.add(x+","+y)}if(y===R-1&&p.length>=min&&p.length<=min+7)return p}return Array.from({length:R},(_,y)=>[0,y])}
const straight=(p,i)=>i>0&&i<p.length-1&&(p[i-1][0]===p[i+1][0]||p[i-1][1]===p[i+1][1]);
function make(n,rnd){let p,s=-1;while(s<0){p=path(rnd,Math.min(15,7+n));const mid=p.length/2,o=p.map((_,i)=>i).filter(i=>straight(p,i)).sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid));if(o.length)s=o[0]}
 const g=Array.from({length:R},()=>Array.from({length:C},()=>({m:rnd()<.45?5:3})));
 p.forEach(([x,y],i)=>{const a=p[i-1],b=p[i+1],to=q=>q?DIR.find(d=>d[1]===q[0]-x&&d[2]===q[1]-y)[0]:0;g[y][x].m=(a?to(a):1)|(b?to(b):4)});
 const want=p.map(([x,y])=>g[y][x].m),[sx,sy]=p[s];g[sy][sx].server=true;g.flat().forEach(t=>{if(!t.server)for(let k=rnd()*4|0;k--;)t.m=turn(t.m)});
 // 이미 이어져 있으면 할 일이 없다
 if(trace(g,p[0][0]).ok){const[x,y]=p[s===0?1:0];g[y][x].m=turn(g[y][x].m)}
 return{g,p,want,in:p[0][0]}}
// 지금 관대로 물이 어디까지 가나. 서버를 지나 맨 아래로 나가야 된 것이다
function trace(g,x,y=0,from=1){const way=[];let server=false;while(true){const t=g[y]?.[x];if(!t||!(t.m&from)||way.length>C*R)return{way,ok:false,server};server=server||!!t.server;const to=t.m&~from,[,dx,dy]=DIR.find(d=>d[0]===to);way.push({x,y,from,to});x+=dx;y+=dy;if(y===R)return{way,ok:server,server};from=back(to)}}
const wait=n=>Math.max(2.2,7.5-n*.85),speed=n=>Math.min(4.4,.9+n*.3);
const line=s=>s>=1500?"로딩이 뭔지 모르는 사이트":s>=800?"막힌 데를 바로 찾는다":s>=250?"가끔 동그라미가 돈다":"서버가 물에 잠겼다";
return{C,R,LIVES,DIR,ASK,FAIL,turn,back,bits,make,trace,wait,speed,line};
})();
if(typeof module!=="undefined")module.exports=PIPE;
