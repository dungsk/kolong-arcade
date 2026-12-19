// 코롱이 몽타주: 내가 그린 선이 진짜 윤곽과 얼마나 닮았나. 화면은 g28.js, 시험은 tests/montage.test.mjs
const MONTAGE=(()=>{
const LOOK=2.2,DRAW=11,NEAR=.1,ROUNDS=3;
// 선을 고른 간격의 점으로. lines: [[x,y],...]의 묶음
function dots(lines,gap=4){const out=[];for(const l of lines){if(!l.length)continue;let[px,py]=l[0],rest=0;out.push([px,py]);for(const[x,y]of l.slice(1)){const d=Math.hypot(x-px,y-py);let at=gap-rest;while(at<=d){out.push([px+(x-px)*at/d,py+(y-py)*at/d]);at+=gap}rest=d-(at-gap);px=x;py=y}}return out}
// 크게 그리든 구석에 그리든 같은 자리에 놓고 본다
function fit(p){const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.max(x1-x0,y1-y0)||1;return p.map(([x,y])=>[(x-(x0+x1)/2)/s,(y-(y0+y1)/2)/s])}
const thin=(p,n)=>p.length<=n?p:Array.from({length:n},(_,i)=>p[Math.floor(i*p.length/n)]);
const close=(a,b)=>a.reduce((s,[x,y])=>{let d=9;for(const[u,v]of b){const q=(x-u)*(x-u)+(y-v)*(y-v);if(q<d)d=q}return s+Math.max(0,1-Math.sqrt(d)/NEAR)},0)/a.length;
// 0~100. 내 선이 진짜 위에 있나, 진짜가 내 선으로 덮였나를 같이 본다. 마구 칠하면 선이 길어져 깎인다
function like(real,lines){const mine=dots(lines);if(mine.length<12)return 0;const a=thin(fit(mine),320),b=thin(fit(real),320),p=close(a,b),r=close(b,a),f=p+r?2*p*r/(p+r):0,s=span(lines),long=Math.max(1,s/6.5);return Math.round(100*Math.max(0,Math.min(1,(f/long**.7-.22)/.5)))}
// 그린 선의 길이가 그림 크기의 몇 배인가
function span(lines){const p=lines.flat();if(p.length<2)return 0;const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),size=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))||1;return lines.reduce((s,l)=>s+l.slice(1).reduce((t,[x,y],i)=>t+Math.hypot(x-l[i][0],y-l[i][1]),0),0)/size}
const word=p=>p>=80?"본인 등판":p>=62?"친척인 듯하다":p>=45?"목격자가 많이 놀랐다":p>=28?"구름을 그리셨네요":p>=12?"감자 수배합니다":"이건 무슨 사건이죠?";
const line=s=>s>=230?"코롱이가 알아서 자수했다":s>=160?"세 명 중 두 명은 잡겠다":s>=90?"동네 구름이 다 잡혀갔다":"경찰이 화가를 잡으러 온다";
return{LOOK,DRAW,ROUNDS,dots,fit,span,like,word,line};
})();
if(typeof module!=="undefined")module.exports=MONTAGE;
