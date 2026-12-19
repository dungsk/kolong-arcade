// 공통: 화면, 소리, 파편, 글자, 입력. 좌표는 항상 360x600.
const W=360,H=600,INK="#1d1836",cv=document.getElementById("cv"),IMG={};let cx=cv.getContext("2d",{alpha:false});
for(const n of["main","hearts","curious","love","lying","surprised","walk","sulky","mung","head"]){IMG[n]=new Image();IMG[n].src=n+".webp"}
const GAMES={},$=id=>document.getElementById(id),rnd=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let cur=null,curId="",state="menu",parts=[],pops=[],quake=0,flash=0,ac=null,mute=false,over=null,overT=0,overAt=0;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const FONT='"Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif';
let cap=2,slow=0,rings=[];
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(cap,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}
// 큰 그림을 매번 줄이지 않도록 절반씩 줄인 사본을 만들어 둔다
const MIP={};
function mip(n,need){
  const i=IMG[n];if(!i.naturalWidth)return null;
  if(!MIP[n]){let a=[i],w=i.naturalWidth,h=i.naturalHeight;while(w>120){w=w>>1;h=h>>1;const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(a[a.length-1],0,0,w,h);a.push(c)}MIP[n]=a}
  let best=MIP[n][0];for(const c of MIP[n])if(c.width>=need)best=c;return best;
}
function put(n,x,y,w,rot=0,sx=1,sy=1){
  const i=IMG[n],m=mip(n,w*Math.max(Math.abs(sx),Math.abs(sy))*cv.width/W);if(!m)return;
  const h=w*i.naturalHeight/i.naturalWidth;
  cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(sx,sy);cx.drawImage(m,-w/2,-h/2,w,h);cx.restore();
}
function txt(s,x,y,size,fill="#fff",line=INK,al="center",max=0){
  s=String(s);cx.font=`800 ${size}px ${FONT}`;if(max){const w=cx.measureText(s).width;if(w>max){size*=max/w;cx.font=`800 ${size}px ${FONT}`}}
  cx.textAlign=al;cx.textBaseline="middle";cx.lineJoin="round";
  if(line){cx.strokeStyle=line;cx.lineWidth=Math.max(3,size*.16);cx.strokeText(s,x,y+size*.03)}
  cx.fillStyle=fill;cx.fillText(s,x,y);
}
// 배경은 한 번만 그려 두고 매 프레임 붙인다
const BG=new Map();
function bg(key,fn){
  if(!cv.width)return;const s=cv.width/W,k=key+cv.width;let c=BG.get(k);
  if(!c){if(BG.size>9)BG.clear();c=document.createElement("canvas");c.width=Math.ceil((W+40)*s);c.height=Math.ceil((H+40)*s);const o=cx;cx=c.getContext("2d",{alpha:false});cx.scale(s,s);cx.translate(20,20);fn();cx=o;BG.set(k,c)}
  // 크기가 같으면 픽셀을 그대로 복사한다. 늘려 그리는 것보다 훨씬 가볍다
  const t=cx.getTransform();if(Math.abs(t.a-s)>1e-6)return cx.drawImage(c,-20,-20,W+40,H+40);
  cx.save();cx.setTransform(1,0,0,1,Math.round(t.e-20*s),Math.round(t.f-20*s));cx.imageSmoothingEnabled=false;cx.drawImage(c,0,0);cx.restore();
}
function lg(y0,y1,...cs){const g=cx.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
const fillBox=(x,y,w,h,f)=>{cx.fillStyle=f;cx.fillRect(x,y,w,h)},rr=(x,y,w,h,r,f)=>{cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fillStyle=f;cx.fill()},oval=(x,y,a,b,f)=>{cx.beginPath();cx.ellipse(x,y,a,b,0,0,7);cx.fillStyle=f;cx.fill()};
const shade=(x,y,w)=>oval(x,y,w/2,w*.09,"#1d183626");
function cloud(x,y,s=1,c="#fff"){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,44*s,15*s,0,0,7);cx.ellipse(x-14*s,y-11*s,19*s,17*s,0,0,7);cx.ellipse(x+13*s,y-15*s,24*s,22*s,0,0,7);cx.fill("nonzero")}
function box(x,y,w,h,r,fill,lw=4){
  if(lw&&h>18)rr(x,y+4,w,h,r,"#1d183640");
  cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fillStyle=fill;cx.fill();
  if(lw&&w>30&&h>18){cx.save();cx.clip();fillBox(x,y+h-Math.min(9,h*.16),w,9,"#1d18361c");rr(x+7,y+4,w-14,Math.min(4,h*.08),2,"#ffffff59");cx.restore();cx.beginPath();cx.roundRect(x,y,w,h,r)}
  if(lw){cx.strokeStyle=INK;cx.lineWidth=lw*.7;cx.stroke()}
}
const GL=document.createElement("canvas");GL.width=GL.height=128;{const g=GL.getContext("2d"),a=g.createRadialGradient(54,46,28,64,64,64);a.addColorStop(0,"#1d183600");a.addColorStop(.72,"#1d183608");a.addColorStop(1,"#1d183640");g.fillStyle=a;g.beginPath();g.arc(64,64,63,0,7);g.fill();g.fillStyle="#ffffffa6";g.beginPath();g.ellipse(40,27,17,8,-.6,0,7);g.fill()}
const gloss=(x,y,r)=>cx.drawImage(GL,x-r,y-r,r*2,r*2);
function ball(x,y,r,fill,lw=4,gl=lw>0&&r>9){cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=fill;cx.fill();if(gl)gloss(x,y,r);if(lw){cx.beginPath();cx.arc(x,y,r,0,7);cx.strokeStyle=INK;cx.lineWidth=lw*.7;cx.stroke()}}
const ring=(x,y,r,c="#fff")=>{rings.push({x,y,r,c,t:1});if(rings.length>14)rings.shift()};
function burst(x,y,n,cs,p=260){if(n>=13)ring(x,y,p*.24,cs[0]);for(let k=0;k<n&&parts.length<220;k++){const a=rnd(0,6.3),v=rnd(.3,1)*p;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-p*.4,r:rnd(4,11),a:rnd(0,6),c:any(cs),t:rnd(.4,.85),k:Math.random()*3|0})}}
function pop(s,x,y,size=30,c="#fff"){cx.font=`800 ${size}px ${FONT}`;const w=cx.measureText(s).width;if(w>W-40)size*=(W-40)/w;const m=Math.min(W/2,Math.min(w,W-40)/2+12);pops=pops.filter(p=>Math.abs(p.y-y)>size*.75||Math.abs(p.x-x)>m);pops.push({s,x:clamp(x,m,W-m),y,size,c,t:.8});if(pops.length>6)pops.shift()}
const shake=n=>{if(!calm)quake=Math.max(quake,n)};
function snd(k,p=1){
  if(mute||!ac)return;
  const t=ac.currentTime,o=ac.createGain();o.connect(ac.destination);
  if(k==="crash"||k==="fart"){
    const len=k==="crash"?.22:.38,b=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++){const q=i/ac.sampleRate,f=1-i/d.length;
      d[i]=k==="crash"?(Math.random()*2-1)*f*f:(((q*(78-q*70))%1)*2-1+(Math.random()-.5)*.5)*f*(.6+.4*Math.sin(q*95))}
    const s=ac.createBufferSource();s.buffer=b;s.playbackRate.value=p;o.gain.value=.32;s.connect(o);s.start();return;
  }
  const[f0,f1,len,ty]={pop:[300,760,.13,"sine"],boing:[170,520,.28,"triangle"],up:[440,990,.3,"square"],down:[420,90,.55,"sawtooth"],tick:[900,901,.04,"square"],warn:[240,200,.18,"square"],clang:[1320,1180,.32,"triangle"],zap:[1900,130,.16,"sawtooth"]}[k],s=ac.createOscillator();
  s.type=ty;s.frequency.setValueAtTime(f0*p,t);s.frequency.exponentialRampToValueAtTime(f1*p,t+len);
  o.gain.setValueAtTime(ty==="sine"||ty==="triangle"?.28:.09,t);o.gain.exponentialRampToValueAtTime(.001,t+len);
  s.connect(o);s.start();s.stop(t+len);
}
let best={};try{best=JSON.parse(localStorage.getItem("kolong-arcade-v1"))||{}}catch{}
const num=v=>Math.round(v).toLocaleString("ko-KR");
// 월급: 명품관에서만 쓰는 돈. 판마다 조금씩, 하루 300원까지. 명품관(kolong-mall)이 열릴 때 가져간다
const DAYPAY=300;
function earn(v,top,extra){
  const d=new Date(),day=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  let s={};try{s=JSON.parse(localStorage.getItem("kolong-gamepay"))||{}}catch{}
  const had=s[day]||0,n=Math.min(DAYPAY-had,Math.round(20+60*clamp(top>0?v/top:v>0?1:0,0,1)+(v>top?20:0)+extra));
  s[day]=had+n;for(const k of Object.keys(s).sort().slice(0,-14))delete s[k];
  try{localStorage.setItem("kolong-gamepay",JSON.stringify(s))}catch{return{n:0,sum:had}}
  return{n,sum:s[day]};
}
// 돈 게임은 끝난 뒤 왜 그런지 읽을 글을 하나 권한다 (kolong-money의 글 제목과 같게)
const WHY={claw:[["lotto","로또 계산기: 매주 사면 1등까지 몇 년 걸릴까"]],slice:[["leak","줄줄 계산기: 내 월급은 1년에 얼마나 샐까"]],smash:[["nag","잔소리 계산서: 명절에 들은 말, 값을 매기면"]],gum:[["half","반토막이 나면 얼마나 올라야 본전일까"],["tendays","12년 중에 딱 열흘을 쉬었더니"]],fat:[["jar","적금 계산기: 5% 적금 이자는 붕어빵 몇 마리일까"]],tower:[["apt","청약 가점 계산기: 84층 아파트에서 나는 몇 층일까"]],sneak:[["quit","사표 계산기: 지금 그만두면 며칠 버틸 수 있을까"]],can:[["can","깡통 계산기: 내 전세 보증금은 돌려받을 수 있을까"],["papers","계약서에서 네 줄만 보자"],["movein","전입신고는 왜 이사한 날 바로 할까"],["rent","전세랑 월세, 뭐가 싼지 한 달 값으로 재 보자"]],pay:[["leak","줄줄 계산기: 내 월급은 1년에 얼마나 샐까"],["grow","첫 10년은 원래 심심하다"]],race:[["buy","살까 말까: 진짜 회사 장부 보고 1년 뒤 주가 맞히기"],["flat","지수는 제자리인데 2배 상품은 왜 잃었을까"],["race","투자법 여섯 개를 2,131번 경주시켰다"],["split","한 번에 살까, 나눠서 살까"],["grow","첫 10년은 원래 심심하다"],["fee","한 해 1%가 30년이면 26%"]],stock:[["buy","살까 말까: 진짜 회사 장부 보고 1년 뒤 주가 맞히기"],["chart","차트 점쟁이: 골든크로스가 뜨면 정말 오를까"],["half","반토막이 나면 얼마나 올라야 본전일까"],["tendays","12년 중에 딱 열흘을 쉬었더니"],["double","72를 이자로 나누면"]],house:[["papers","계약서에서 네 줄만 보자"],["movein","전입신고는 왜 이사한 날 바로 할까"],["twoyears","1년 계약서를 써도 2년 살 수 있다"],["rent","전세랑 월세, 뭐가 싼지 한 달 값으로 재 보자"]]};
function finish(v,line,img="sulky",wait=.5){if(over)return;over={v:Math.round(v),line,img};overT=wait}
function showOver(){
  state="over";const G=GAMES[curId],o=over,top=best[curId]||0,nw=o.v>top,w=earn(o.v,top,G.tip?.()||0);
  if(nw){best[curId]=o.v;try{localStorage.setItem("kolong-arcade-v1",JSON.stringify(best))}catch{}}
  $("oi").src=o.img+".webp";$("os").textContent=num(o.v)+G.unit;$("ol").textContent=o.line;
  {const sm=curId==="smash",t=sm&&G.next();$("smx").hidden=$("gain").hidden=!sm;if(sm){$("gain").textContent=`조각 +${num(G.gain)}`+(t?GEAR.c>=t.p?`. ${t.n} 살 수 있어요!`:`. ${t.n}까지 ${num(t.p-GEAR.c)}개`:"");$("shop2").className=t&&GEAR.c>=t.p?"hot":""}}{const p=WHY[curId],a=$("why");a.hidden=!p;if(p){const[k,t]=any(p);a.href="../kolong-money/"+k+".html";a.textContent=t}}$("dex1").hidden=true;G.after?.();jobOver(curId,o.v);$("pay").textContent=w.n>0?`월급 +${w.n}원 (오늘 ${w.sum}/${DAYPAY})`:"오늘 알바비는 다 벌었어요";$("ob").className=nw?"new":"";$("ob").textContent=nw?"최고 기록!!":`최고 ${num(best[curId]||0)}${G.unit}`;overAt=performance.now();if(nw)snd("up",1.3);$("over").hidden=false;$("again").focus({preventScroll:true});
}
function start(id){
  if(!ac)try{ac=new(window.AudioContext||window.webkitAudioContext)}catch{}
  ac?.resume?.();count("play-"+id);curId=id;cur=GAMES[id];over=null;parts=[];pops=[];rings=[];quake=flash=0;cur.init();state="play";jobHint(id);
  $("menu").hidden=true;$("over").hidden=true;$("play").hidden=false;$("how").textContent=cur.how;fit();
}
// 목록의 칸. 새 게임은 여기 한 곳에 넣는다 (tests/load.test.mjs가 빠진 게임을 알려 준다)
const SHELF=[["빵 터지는 판",["pipe","plate","boat","montage","slice","mochi","bug","stone","rush","leave","save","nap","subway","smash","order","stamp","sneak","fling","fat"]],["돈이 걸린 판",["sniff","gum","can","pay","stock","house","run","price","race"]],["손이 심심할 때",["claw","bath","merge","hair","wrap","tower"]],["느긋하게",["fish","ramen"]]];
function menu(){
  state="menu";cur=null;$("menu").hidden=false;$("play").hidden=true;$("over").hidden=true;
  jobMenu();{const ids=SHELF.flatMap(s=>s[1]).filter(k=>GAMES[k]),n=ids.filter(k=>k in best).length;$("ap").textContent=n<ids.length?`안 해 본 게임 ${ids.length-n}개 중에서`:`${ids.length}개 다 해 봤네요. 그래도 한 판`;$("ai").src="g/"+JOB.any(ids,best,curId,Math.random())+"-s.webp"}$("list").innerHTML=SHELF.map(([name,ids])=>`<h2>${name}</h2><div class="row">`+ids.filter(k=>GAMES[k]).map(k=>[k,GAMES[k]]).map(([k,G])=>`<button data-g="${k}"><img class="pic" src="g/${k}-s.webp" alt="" width="440" height="308" loading="lazy" style="background:${G.col}"><span class="tx"><b>${G.name}</b><small>${best[k]?"최고 "+num(best[k])+G.unit:G.sub}</small></span></button>`).join("")+"</div>").join("");
}
// 아무거나: 그림이 슬롯처럼 돌다가 멈춘 게임으로 들어간다
let spin=0;
$("any").onclick=()=>{if(spin)return;const ids=SHELF.flatMap(s=>s[1]).filter(k=>GAMES[k]),to=JOB.any(ids,best,curId,Math.random()),pic=k=>$("ai").src="g/"+k+"-s.webp";ac?.resume?.();
  if(calm)return start(to);let n=0;const turn=()=>{if(state!=="menu"){spin=0;return}if(n<9){pic(any(ids));snd("tick",.8+n*.06);spin=setTimeout(turn,45+n*9)}else if(n===9){pic(to);$("ap").textContent=GAMES[to].name+"!";snd("up",1.2);spin=setTimeout(turn,420)}else{spin=0;start(to)}n++};turn()};
let last=performance.now();
function frame(now){
  const raw=now-last,dt=Math.min(.04,Math.max(0,raw/1e3));last=now;requestAnimationFrame(frame);
  if(!cur||state==="menu"||document.hidden)return;
  // 느린 기기에서는 해상도를 낮춰 부드러움을 지킨다
  slow=raw>24&&raw<200?slow+1:Math.max(0,slow-.5);if(slow>40&&cap>1.5){cap=Math.max(1.5,Math.min(cap,devicePixelRatio||1)-.5);slow=0;fit()}
  if(state==="play"){if(over){overT-=dt;if(overT<=0)showOver()}else cur.tick(dt*(cur.sp||1))}
  for(const p of parts){p.t-=dt;p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=8*dt}
  parts=parts.filter(p=>p.t>0);for(const p of pops){p.t-=dt;p.y-=45*dt}pops=pops.filter(p=>p.t>0);for(const r of rings)r.t-=dt*3.2;rings=rings.filter(r=>r.t>0);
  quake=Math.max(0,quake-40*dt);flash=Math.max(0,flash-3*dt);
  cx.setTransform(cv.width/W,0,0,cv.height/H,0,0);cx.save();
  if(quake)cx.translate(rnd(-quake,quake),rnd(-quake,quake));
  if(quake>9){const z=1+Math.min(.035,quake*.0016);cx.translate(180,300);cx.scale(z,z);cx.translate(-180,-300)}
  cur.draw();
  // 링크로 들어오면 누를 때까지 기다린다. 그동안 시간이 가면 첫 판을 날린다
  if(state==="ready"){cx.fillStyle="#1d1836b8";cx.fillRect(-20,-20,W+40,H+40);put(cur.img,180,236,170);txt(cur.name,180,352,38,"#ffe27a",INK,"center",330);txt(cur.how,180,398,18,"#fff",INK,"center",330);rr(90,438,180,58,29,"#6a4dff");txt("톡 눌러서 시작",180,467,21,"#fff",null)}
  for(const r of rings){const q=1-r.t;cx.globalAlpha=r.t*.8;cx.strokeStyle=r.c;cx.lineWidth=2+r.t*9;cx.beginPath();cx.arc(r.x,r.y,r.r*(.25+q*(2-q)*.9),0,7);cx.stroke()}cx.globalAlpha=1;
  for(const p of parts){const r=p.r*Math.min(1,p.t*3);cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.beginPath();
   if(p.k===0)cx.roundRect(-r/2,-r*.35,r,r*.7,1.5);else if(p.k===1)cx.arc(0,0,r*.45,0,7);else for(let i=0;i<10;i++){const a=i*.6283,q=i%2?r*.32:r*.75;cx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}
   cx.fill();cx.restore()}
  for(const p of pops){const q=(.8-p.t)/.16,z=q<1?.5+.72*Math.sin(q*1.9):1.18-Math.min(.18,(q-1)*.2);cx.globalAlpha=Math.min(1,p.t*4);txt(p.s,p.x,p.y,p.size*z,p.c,INK,"center",W-14);cx.globalAlpha=1}
  cx.restore();
  if(flash&&!calm){cx.globalAlpha=Math.min(1,flash)*.38;cx.fillStyle="#fff";cx.fillRect(0,0,W,H);cx.globalAlpha=1}
}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
let held=false;
cv.addEventListener("pointerdown",e=>{e.preventDefault();ac?.resume?.();if(state==="ready"){state="play";return}if(state!=="play"||over)return;held=true;try{cv.setPointerCapture(e.pointerId)}catch{}cur.down?.(...at(e))});
cv.addEventListener("pointermove",e=>{if(state==="play"&&!over)cur.move?.(...at(e))});
const rel=e=>{if(!held)return;held=false;if(state==="play"&&!over)cur.up?.(...at(e))};
cv.addEventListener("pointerup",rel);cv.addEventListener("pointercancel",rel);cv.addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("resize",()=>cur&&fit());
addEventListener("blur",()=>{if(held){held=false;if(state==="play"&&!over)cur.up?.(0,0)}});
