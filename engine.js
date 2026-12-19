// 공통: 화면, 소리, 파편, 글자, 입력. 좌표는 항상 360x600.
const W=360,H=600,INK="#17132b",cv=document.getElementById("cv"),cx=cv.getContext("2d"),IMG={};
for(const n of["main","hearts","curious","love","lying","surprised","walk","sulky","mung","head"]){IMG[n]=new Image();IMG[n].src=n+".webp"}
const GAMES={},$=id=>document.getElementById(id),rnd=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let cur=null,curId="",state="menu",parts=[],pops=[],quake=0,flash=0,ac=null,mute=false,over=null,overT=0,overAt=0;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}
function put(n,x,y,w,rot=0,sx=1,sy=1){
  const i=IMG[n];if(!i.naturalWidth)return;
  const h=w*i.naturalHeight/i.naturalWidth;
  cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(sx,sy);cx.drawImage(i,-w/2,-h/2,w,h);cx.restore();
}
function txt(s,x,y,size,fill="#fff",line=INK,al="center"){
  cx.font=`${size}px "Black Han Sans","Malgun Gothic",sans-serif`;cx.textAlign=al;cx.textBaseline="middle";cx.lineJoin="round";
  if(line){cx.strokeStyle=line;cx.lineWidth=Math.max(4,size*.2);cx.strokeText(s,x,y)}
  cx.fillStyle=fill;cx.fillText(s,x,y);
}
function box(x,y,w,h,r,fill,lw=4){cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fillStyle=fill;cx.fill();if(lw){cx.strokeStyle=INK;cx.lineWidth=lw;cx.stroke()}}
function ball(x,y,r,fill,lw=4){cx.beginPath();cx.arc(x,y,r,0,7);cx.fillStyle=fill;cx.fill();if(lw){cx.strokeStyle=INK;cx.lineWidth=lw;cx.stroke()}}
function burst(x,y,n,cs,p=260){for(let k=0;k<n&&parts.length<260;k++){const a=rnd(0,6.3),v=rnd(.3,1)*p;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-p*.4,r:rnd(4,11),a:rnd(0,6),c:any(cs),t:rnd(.5,1)})}}
function pop(s,x,y,size=30,c="#fff"){const m=Math.min(W/2,size*s.length*.45);pops.push({s,x:clamp(x,m,W-m),y,size,c,t:.95});if(pops.length>8)pops.shift()}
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
  const[f0,f1,len,ty]={pop:[300,760,.13,"sine"],boing:[170,520,.28,"triangle"],up:[440,990,.3,"square"],down:[420,90,.55,"sawtooth"],tick:[900,901,.04,"square"],warn:[240,200,.18,"square"]}[k],s=ac.createOscillator();
  s.type=ty;s.frequency.setValueAtTime(f0*p,t);s.frequency.exponentialRampToValueAtTime(f1*p,t+len);
  o.gain.setValueAtTime(ty==="sine"||ty==="triangle"?.28:.09,t);o.gain.exponentialRampToValueAtTime(.001,t+len);
  s.connect(o);s.start();s.stop(t+len);
}
let best={};try{best=JSON.parse(localStorage.getItem("kolong-arcade-v1"))||{}}catch{}
const num=v=>Math.round(v).toLocaleString("ko-KR");
function finish(v,line,img="sulky",wait=.5){if(over)return;over={v:Math.round(v),line,img};overT=wait}
function showOver(){
  state="over";const G=GAMES[curId],o=over,nw=o.v>(best[curId]||0);
  if(nw){best[curId]=o.v;try{localStorage.setItem("kolong-arcade-v1",JSON.stringify(best))}catch{}}
  $("oi").src=o.img+".webp";$("os").textContent=num(o.v)+G.unit;$("ol").textContent=o.line;
  $("ob").textContent=nw?"최고 기록!!":`최고 ${num(best[curId]||0)}${G.unit}`;overAt=performance.now();if(nw)snd("up",1.3);$("over").hidden=false;$("again").focus({preventScroll:true});
}
function start(id){
  if(!ac)try{ac=new(window.AudioContext||window.webkitAudioContext)}catch{}
  ac?.resume?.();count("play-"+id);curId=id;cur=GAMES[id];over=null;parts=[];pops=[];quake=flash=0;cur.init();state="play";
  $("menu").hidden=true;$("over").hidden=true;$("play").hidden=false;$("how").textContent=cur.how;fit();
}
function menu(){
  state="menu";cur=null;$("menu").hidden=false;$("play").hidden=true;$("over").hidden=true;
  $("list").innerHTML=Object.entries(GAMES).map(([k,G])=>`<button data-g="${k}" style="background:${G.col}"><img src="${G.img}.webp" alt=""><span>${G.name}<small>${best[k]?"최고 "+num(best[k])+G.unit:G.how}</small></span></button>`).join("");
}
let last=performance.now();
function frame(now){
  const dt=Math.min(.033,Math.max(0,(now-last)/1e3));last=now;requestAnimationFrame(frame);
  if(!cur||state==="menu"||document.hidden)return;
  if(state==="play"){if(over){overT-=dt;if(overT<=0)showOver()}else cur.tick(dt)}
  for(const p of parts){p.t-=dt;p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=8*dt}
  parts=parts.filter(p=>p.t>0);for(const p of pops){p.t-=dt;p.y-=45*dt}pops=pops.filter(p=>p.t>0);
  quake=Math.max(0,quake-40*dt);flash=Math.max(0,flash-3*dt);
  cx.setTransform(cv.width/W,0,0,cv.height/H,0,0);cx.save();
  if(quake)cx.translate(rnd(-quake,quake),rnd(-quake,quake));
  cur.draw();
  for(const p of parts){cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/2,p.r,p.r);cx.restore()}
  for(const p of pops){cx.globalAlpha=Math.min(1,p.t*3);txt(p.s,p.x,p.y,p.size*(1+Math.max(0,p.t-.8)*2.4),p.c);cx.globalAlpha=1}
  cx.restore();
  if(flash&&!calm){cx.globalAlpha=Math.min(1,flash)*.6;cx.fillStyle="#fff";cx.fillRect(0,0,W,H);cx.globalAlpha=1}
}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
let held=false;
cv.addEventListener("pointerdown",e=>{e.preventDefault();if(state!=="play"||over)return;held=true;try{cv.setPointerCapture(e.pointerId)}catch{}cur.down?.(...at(e))});
cv.addEventListener("pointermove",e=>{if(state==="play"&&!over)cur.move?.(...at(e))});
const rel=e=>{if(!held)return;held=false;if(state==="play"&&!over)cur.up?.(...at(e))};
cv.addEventListener("pointerup",rel);cv.addEventListener("pointercancel",rel);cv.addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("resize",()=>cur&&fit());
addEventListener("blur",()=>{if(held){held=false;if(state==="play"&&!over)cur.up?.(0,0)}});
