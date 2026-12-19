// 24. 마주치면 회식: 퇴근하는 코롱이마다 손가락으로 길을 그려 준다. 둘이 마주치면 회식. 규칙은 leave.js
GAMES.leave={sub:"둘이 만나면 한잔하재",name:"마주치면 회식",how:"같은 색으로 끌어 주기. 만나면 회식!",unit:"명",img:"walk",col:"#c9d4ff",
 init(){this.p=[];this.s=0;this.n=0;this.left=LEAVE.LIVES;this.z=0;this.nx=.7;this.door=1;this.ding=0;this.pick=null;this.ph="go";this.t=0;this.out_=[];this.near=new Set();this.bn=14;this.talk=null;this.first=true},
 // ---- 길 그리기
 down(x,y){if(this.ph!=="go")return;let b=null,d=52;for(const p of this.p){if(p.way<0)continue;const q=Math.hypot(p.x-x,p.y-16-y);if(q<d){d=q;b=p}}if(!b){const o=this.p.find(p=>p.way<0&&Math.hypot(p.x-x,p.y-y)<50);if(o){pop("부장님은 못 말린다",o.x,o.y-60,20,"#ffb0bd")}return}this.pick=b;b.path=[];b.set=false;LEAVE.add(b.path,b.x,b.y);snd("pop",1.1)},
 move(x,y){const b=this.pick;if(!b)return;if(!this.p.includes(b)){this.pick=null;return}if(LEAVE.add(b.path,x,y)){const l=b.path[b.path.length-1],i=LEAVE.WAYS.findIndex(w=>Math.hypot(w.x-l[0],w.y-l[1])<w.r);if(i===b.way){b.path.push([LEAVE.WAYS[i].x,LEAVE.WAYS[i].y]);b.set=true;this.pick=null;snd("tick",1.4);ring(LEAVE.WAYS[i].x,LEAVE.WAYS[i].y,46,LEAVE.WAYS[i].c);navigator.vibrate?.(10)}else if(i>=0){this.pick=null;pop(`${LEAVE.WAYS[b.way].n} 탄대`,l[0],l[1]-34,20,"#fff");snd("warn")}}},
 up(){this.pick=null},
 // ---- 한 명씩 나온다
 enter(){const i=this.door,x=LEAVE.DOORS[i],n=this.n++,k=n<3?[0,1,2][n]:Math.random()*3|0,late=n>9&&Math.random()<.18;this.p.push({x,y:LEAVE.OUT,a:Math.PI/2+rnd(-.35,.35),path:[],way:k,v:LEAVE.speed(n)*(late?1.45:1),late,z:rnd(0,6),b:0})},
 boss(){const x=LEAVE.DOORS[1];this.p.push({x,y:LEAVE.OUT,a:Math.PI/2+rnd(-.8,.8),path:[],way:-1,v:36,z:0,b:0,life:13});pop("부장님 떴다!",180,230,34,"#ff8a98");snd("warn",.8);shake(6)},
 // 빈 엘리베이터를 고른다. 앞에 누가 있으면 기다린다
 free(){const f=LEAVE.DOORS.map((x,i)=>i).filter(i=>this.p.every(p=>Math.hypot(p.x-LEAVE.DOORS[i],p.y-LEAVE.OUT-20)>72));return f.length?any(f):-1},
 bump(a,b){
  const x=(a.x+b.x)/2,y=(a.y+b.y)/2,boss=a.way<0||b.way<0;this.pick=null;this.left--;this.talk={x:clamp(x,90,270),y:Math.max(176,y-96),s:boss?"어디 가? 한잔하지":"오, 한잔할까?",t:1.9};snd("fart",1.1);shake(14);navigator.vibrate?.([20,30,40]);
  if(this.left<0){this.ph="party";this.t=0;this.in_=[a,b];snd("down");return}
  this.talk.then=LEAVE.SAY[(LEAVE.LIVES-1-this.left)%LEAVE.SAY.length];
  // 핑계를 대고 둘 다 도망간다. 부장님은 계속 돌아다닌다
  for(const p of[a,b])if(p.way>=0){this.p=this.p.filter(o=>o!==p);this.out_.push({...p,vx:p.x<x?-320:320,t:.8,run:true})}else{p.a+=Math.PI;p.life=Math.min(p.life,5)}},
 tick(dt){
  this.z+=dt;this.t+=dt;for(const o of this.out_){o.t-=dt;if(o.run)o.x+=o.vx*dt}this.out_=this.out_.filter(o=>o.t>0);if(this.talk){const k=this.talk;if((k.t-=dt)<=0)this.talk=null;else if(k.then&&k.t<1.25){k.s=k.then;k.then="";k.c="#ffe27a";snd("boing",1.3)}}
  if(this.ph==="party"){if(this.t>2.3)finish(this.s,LEAVE.line(this.s),this.s>=15?"hearts":"mung",.05);return}
  this.nx-=dt;if(this.nx<.75&&!this.ding){const i=this.free();if(i<0)this.nx=.76;else{this.door=i;this.ding=1;snd("clang",1.2)}}if(this.nx<=0){this.enter();this.ding=0;this.nx=LEAVE.gap(this.n)}
  if(this.n>=LEAVE.BOSS){this.bn-=dt;if(this.bn<=0&&!this.p.some(p=>p.way<0)&&this.p.every(p=>Math.hypot(p.x-LEAVE.DOORS[1],p.y-LEAVE.OUT)>84)){this.bn=rnd(15,20);this.boss()}}
  for(const p of this.p){LEAVE.step(p,p.v*dt);p.z+=dt*p.v/5;p.b+=dt;if(p.way<0)p.life-=dt}
  const gone=this.p.filter(p=>p.way<0&&p.life<=0);if(gone.length){this.p=this.p.filter(p=>!gone.includes(p));for(const g of gone)this.out_.push({...g,t:.6})}
  for(const p of this.p.filter(LEAVE.home)){this.p=this.p.filter(o=>o!==p);if(this.pick===p)this.pick=null;this.s++;this.first=false;const w=LEAVE.WAYS[p.way];const w_=any(["퇴근!","잘 가!","내일 봐!","탈출!"]);pop(this.s%10===0?`${this.s}명 퇴근!!`:w_,clamp(w.x,70,290),w.y-58,this.s%10===0?38:26,this.s%10===0?"#ffe27a":"#fff");burst(w.x,w.y-10,this.s%10===0?26:10,[w.c,"#fff","#ffe27a"],300);snd("up",1+Math.min(.8,this.s*.012));this.out_.push({...p,t:.35,home:true})}
  const m=LEAVE.meet(this.p);if(m.near.size>this.near.size)snd("tick",.7);this.near=m.near;if(m.hit)this.bump(...m.hit)},
 // ---- 그림
 dog(p,al=1){
  const w=p.way>=0?LEAVE.WAYS[p.way]:{c:"#c8203c",t:"부장"},boss=p.way<0,dir=Math.cos(p.a)<0?-1:1,hop=Math.abs(Math.sin(p.z))*5,W0=boss?62:46,hi=this.near.has(p);cx.save();cx.globalAlpha=al;cx.translate(p.x,p.y);
  if(this.pick===p){cx.beginPath();cx.ellipse(0,2,30,15,0,0,7);cx.fillStyle="#ffffff70";cx.fill()}oval(0,3,W0*.42,W0*.17,w.c);cx.strokeStyle=hi?"#ff2d4a":INK;cx.lineWidth=hi?4:2;cx.stroke();
  put(boss?"sulky":"walk",0,-W0*.5-hop+(boss?4:0),boss?58:W0,Math.sin(p.z)*.07,boss?1:dir,1);
  if(boss){const y=-30-hop;cx.save();cx.translate(0,y+26);cx.beginPath();cx.moveTo(-5,-6);cx.lineTo(5,-6);cx.lineTo(8,10);cx.lineTo(0,17);cx.lineTo(-8,10);cx.closePath();cx.fillStyle="#c8203c";cx.fill();cx.strokeStyle=INK;cx.lineWidth=2;cx.stroke();cx.restore();box(-24,y-42,48,23,11,"#ff5d6c",3);txt("부장",0,y-30,14,"#fff",null)}
  else{cx.save();cx.scale(dir,1);cx.translate(0,-hop);rr(-12,-20,22,7,3.5,w.c);cx.strokeStyle=INK;cx.lineWidth=1.6;cx.stroke();rr(-15,-19,7,15,3,w.c);cx.stroke();cx.restore();ball(13*-dir,-W0-hop+2,11,w.c,3,false);txt(w.t,13*-dir,-W0-hop+3,13,"#fff",INK);if(p.late)for(let i=0;i<2;i++)oval(-dir*(24+i*8),-26-hop+i*9,3,5,"#8fd4ff")}
  if(hi){const y=-W0-(boss?44:20)-hop;txt("!",boss?30:dir*12,y,26,"#ff2d4a","#fff")}cx.restore()},
 route(p){if(!p.path.length)return;const c=LEAVE.WAYS[p.way].c;cx.lineCap=cx.lineJoin="round";const go=()=>{cx.beginPath();cx.moveTo(p.x,p.y);for(const[x,y]of p.path)cx.lineTo(x,y);cx.stroke()};cx.strokeStyle="#ffffffd8";cx.lineWidth=11;go();cx.strokeStyle=c;cx.lineWidth=5.5;cx.setLineDash(p.set?[]:[1,11]);go();cx.setLineDash([]);const l=p.path[p.path.length-1];if(!p.set)ball(l[0],l[1],7,c,3,false)},
 plaza(){
  fillBox(-20,-20,400,640,"#f3dfc6");for(let y=0;y<14;y++)for(let x=0;x<10;x++)if((x+y)%2)fillBox(-20+x*40,120+y*40,40,40,"#ecd3b4");
  // 화단은 모서리에만. 길을 막지 않는다
  for(const[x,y,s]of[[30,200,1],[334,196,1],[28,548,1.1],[338,540,1.1],[26,470,.8]]){oval(x,y+12*s,30*s,9*s,"#1d183622");for(const[a,b,r]of[[-13,0,14],[12,1,13],[0,-9,17]]){oval(x+a*s,y+b*s,r*s,r*s,"#69b36f")}oval(x-5*s,y-13*s,6*s,4*s,"#a4dc9c")}
  // 회사: 불 켜진 창과 엘리베이터 셋
  fillBox(-20,-20,400,164,"#4a4f86");fillBox(-20,138,400,7,INK);for(let x=0;x<9;x++)rr(8+x*40,90,26,15,3,x%3===1?"#ffe9a6":"#7c83c4");for(const x of LEAVE.DOORS){rr(x-27,109,54,33,4,INK);rr(x-23,113,46,29,2,"#8f96c9");fillBox(x-1,113,2,29,INK)}
  // 타는 곳
  const[s,b,t]=LEAVE.WAYS;const pad=w=>{oval(w.x,w.y+8,46,26,w.c+"55");cx.strokeStyle=w.c;cx.lineWidth=4;cx.setLineDash([8,7]);cx.stroke();cx.setLineDash([])};LEAVE.WAYS.forEach(pad);
  box(s.x-40,s.y-34,52,46,8,"#3a4a6e",3);for(let i=0;i<4;i++)rr(s.x-34+i*3,s.y-4-i*9,40-i*6,6,1,i%2?"#c8d3ea":"#eef3fc");box(s.x-36,s.y-62,58,24,8,s.c,3);txt("지하철",s.x-7,s.y-49,14,"#fff",null);
  box(b.x-16,b.y-36,52,50,9,b.c,3);rr(b.x-11,b.y-30,42,20,4,"#dff6ff");ball(b.x-5,b.y+14,7,"#333",3,false);ball(b.x+25,b.y+14,7,"#333",3,false);box(b.x-22,b.y-64,50,24,8,b.c,3);txt("버스",b.x+3,b.y-51,14,"#fff",null);
  box(t.x-32,t.y-14,64,26,10,t.c,3);box(t.x-19,t.y-30,38,20,8,"#fff3c4",3);ball(t.x-17,t.y+13,7,"#333",3,false);ball(t.x+17,t.y+13,7,"#333",3,false);box(t.x-26,t.y-56,52,24,8,t.c,3);txt("택시",t.x,t.y-43,14,INK,null)},
 party(){ // 고깃집: 분홍 불, 맥주잔
  const q=clamp(this.t*3,0,1);cx.globalAlpha=q;bg("leaveparty",()=>{fillBox(-20,-20,400,640,lg(0,600,"#5b1230","#2b0a1e"));for(let i=0;i<7;i++){ball(30+i*50,60+(i%2)*16,13,["#ffcf5c","#ff7f9e","#8fe0ff"][i%3],3)}rr(-30,404,420,240,26,"#8a4b2a");rr(-30,404,420,14,7,"#c17a45")});cx.globalAlpha=1;
  const b=Math.abs(Math.sin(this.t*7))*12;put("sulky",66,352-b*.4,96);put("hearts",180,322-b,124);put("mung",296,352-b*.6,92);const mug=(x,y,r)=>{cx.save();cx.translate(x,y);cx.rotate(r);cx.strokeStyle=INK;cx.lineWidth=9;cx.beginPath();cx.arc(23,0,13,-1.5,1.5);cx.stroke();cx.strokeStyle="#e8f4ff";cx.lineWidth=4;cx.stroke();box(-22,-28,44,58,7,"#ffc93c",3);for(const[a,c]of[[-14,9],[0,12],[14,9]])ball(a,-28,c,"#fff",2.5,false);cx.restore()},k=Math.min(1,this.t*2.4)*26;mug(120+k,452-b,-.18);mug(246-k,452-b,.18);rr(60,512,240,18,9,"#3b3040");for(let i=0;i<5;i++)rr(84+i*42,502,30,15,6,"#e0667a");
  if(this.t>.25){const s=Math.min(1,(this.t-.25)*6);cx.save();cx.translate(180,176);cx.rotate(-.05);cx.scale(2-s,2-s);txt("회식 확정",0,0,66,"#ffe27a",INK,"center",330);cx.restore()}if(this.t>.9){box(88,222,184,38,19,"#fff",3);txt("2차도 있대",180,241,20,INK,null)}},
 draw(){
  if(this.ph==="party"&&this.t>.5){cx.save();const o=this.t;this.t-=.5;this.party();this.t=o;cx.restore();return}
  bg("leave",()=>this.plaza());if(this.ding||this.n&&LEAVE.gap(this.n)-this.nx<.35){const x=LEAVE.DOORS[this.door],o=Math.min(1,(.75-this.nx)*3);rr(x-23,113,46,29,2,"#fff3b8");const g=this.ding?23*(1-clamp(o,0,1)):0;fillBox(x-23,113,g,29,"#8f96c9");fillBox(x+23-g,113,g,29,"#8f96c9");ball(x,104,5,"#ffe27a",2,false)}
  for(const p of this.p)if(p.way>=0)this.route(p);
  for(const o of this.out_)this.dog(o,o.home?o.t/.35:Math.min(1,o.t*2));for(const p of[...this.p].sort((a,b)=>a.y-b.y))this.dog(p);
  if(this.first&&this.p[0]&&!this.p[0].path.length){const p=this.p[0],w=LEAVE.WAYS[p.way],q=(this.z*.75)%1,x=p.x+(w.x-p.x)*q,y=p.y+(w.y-p.y)*q;cx.globalAlpha=Math.sin(q*3.14)*.9;cx.strokeStyle="#fff";cx.lineWidth=8;cx.lineCap="round";cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(x,y);cx.stroke();ball(x,y,14,"#fff",3,false);cx.globalAlpha=1}
  if(this.talk){const t=this.talk,w=t.s.length*15+28;box(clamp(t.x,w/2+8,352-w/2)-w/2,t.y-20,w,38,19,t.c||"#fff",4);txt(t.s,clamp(t.x,w/2+8,352-w/2),t.y,18,INK,null)}
  fillBox(-20,-20,400,102,"#1d1836");txt(`${this.s}명 퇴근`,18,32,30,"#ffe27a",null,"left",170);txt("회식 핑계",342,20,14,"#cfcbe6",null,"right");for(let i=0;i<LEAVE.LIVES;i++){const on=i<this.left;box(276+i*23,34,19,24,4,on?"#fff":"#3b3466",on?2.5:0);if(on){fillBox(280+i*23,41,11,2,"#8b86a8");fillBox(280+i*23,46,11,2,"#8b86a8");fillBox(280+i*23,51,7,2,"#8b86a8")}}txt(this.p.length>5?"광장이 북적북적":"끌어서 길 그리기",18,62,14,"#cfcbe6",null,"left")}};
