// 마주치면 회식: 퇴근길 셋, 나오는 빠르기, 그린 길 따라 걷기. 화면은 g21.js, 시험은 tests/leave.test.mjs
const LEAVE=(()=>{
// x y 타는 곳, r 이 안에 들어오면 퇴근
const WAYS=[{n:"지하철",t:"지",c:"#4f8df7",x:34,y:372,r:38},{n:"버스",t:"버",c:"#2fb36b",x:326,y:300,r:38},{n:"택시",t:"택",c:"#ffb81f",x:196,y:560,r:38}];
const DOORS=[74,180,286],OUT=142,MEET=31,NEAR=66,LIVES=3,BOSS=12;
const BOX={x0:24,x1:336,y0:156,y1:566};
// n번째로 나오는 직원: 다음 사람까지 몇 초, 1초에 몇 칸
const gap=n=>n<3?2.2:Math.max(1,2.3-n*.042),speed=n=>46+Math.min(22,n*.5);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// 손가락이 지나간 점을 너무 촘촘하지 않게 모은다
function add(path,x,y){const l=path[path.length-1];x=Math.max(BOX.x0,Math.min(BOX.x1,x));y=Math.max(BOX.y0,Math.min(BOX.y1,y));if(l&&Math.hypot(x-l[0],y-l[1])<7)return false;path.push([x,y]);return true}
// 길이 있으면 길을 따라, 없으면 보던 쪽으로. 벽에 닿으면 돌아선다
function step(p,d){
 while(d>0&&p.path.length){const[x,y]=p.path[0],dx=x-p.x,dy=y-p.y,l=Math.hypot(dx,dy);if(l>.01)p.a=Math.atan2(dy,dx);if(l>d){p.x+=dx/l*d;p.y+=dy/l*d;return p}p.x=x;p.y=y;d-=l;p.path.shift()}
 p.x+=Math.cos(p.a)*d;p.y+=Math.sin(p.a)*d;
 if(p.x<BOX.x0||p.x>BOX.x1){p.x=Math.max(BOX.x0,Math.min(BOX.x1,p.x));p.a=Math.PI-p.a}
 if(p.y<BOX.y0&&Math.sin(p.a)<0||p.y>BOX.y1){p.y=Math.max(BOX.y0,Math.min(BOX.y1,p.y));p.a=-p.a}
 return p}
const home=p=>p.way>=0&&dist(p,WAYS[p.way])<WAYS[p.way].r;
// 가장 가까운 두 사람. 부딪히면 hit, 곧 부딪힐 것 같으면 near
function meet(ps){const near=new Set();let hit=null;for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const d=dist(ps[i],ps[j]);if(d<MEET)hit=hit||[ps[i],ps[j]];else if(d<NEAR){near.add(ps[i]);near.add(ps[j])}}return{hit,near}}
const SAY=["오늘 제사라서요","강아지가 아파서요","가스 불을 켜 놓고 와서요"];
const line=n=>n===0?"아무도 집에 못 갔다. 2차는 노래방":n<15?`${n}명만 집에 갔다. 나머지는 3차에 있다`:n<35?`${n}명을 집에 보냈다. 직원들이 이름을 기억한다`:`${n}명 칼퇴. 회사에 동상이 선다`;
return{WAYS,DOORS,OUT,MEET,NEAR,LIVES,BOSS,BOX,gap,speed,dist,add,step,home,meet,SAY,line};
})();
if(typeof module!=="undefined")module.exports=LEAVE;
