// 12. 한밤의 라면집: 냄비를 누르면 끓고, 손님이 시킨 걸 넣고, 딱 익었을 때 냄비를 눌러 낸다.
// 줄이 셋이고 위아래가 한 짝이라 고를 것이 없다. 재료는 그걸 기다리는 냄비로 알아서 들어간다.
GAMES.ramen={sub:"딱 익었을 때 내기",name:"한밤의 라면집",how:"냄비 톡, 재료 톡, 초록일 때 냄비 톡",unit:"원",img:"hearts",col:"#ffc9a3",
 X:[64,180,296],TOP:["egg","leek","cheese","cake"],NAME:{egg:"계란",leek:"파",cheese:"치즈",cake:"떡"},
 // 익는 데 걸리는 시간, 딱 좋은 끝, 다 불어 버리는 때
 COOK:3.1,GOOD:2.6,SOGGY:7.6,
 WHO:[{n:"야근냥",c:"#8f97b5",t:"cat",s:["야근했다옹","컵라면은 싫다옹","퇴근하고 싶다옹"]},{n:"월급곰",c:"#b07a4c",t:"bear",s:["월급날이에요","통장이 비었어요","외상 되나요"]},{n:"다이어트 토끼",c:"#fff1f1",t:"rabbit",s:["내일부터 뺄게요","한 입만 먹을게요","국물은 안 마셔요"]},{n:"부장 오리",c:"#ffe27a",t:"duck",s:["라떼는 말이야","2차 왔어요","법인카드예요"]},{n:"취준 여우",c:"#ff9a52",t:"fox",s:["면접 붙었어요","떨어졌어요","자소서 쓰다 왔어요"]}],
 init(){this.z=0;this.tl=50;this.s=0;this.c=0;this.n=0;this.perfect=0;this.lane=[0,1,2].map(i=>({i,wait:.2+i*.9,who:null,pot:null}));this.last=-1;this.fly=[];this.out=[]},
 come(l){
  let w;do w=Math.random()*this.WHO.length|0;while(w===this.last);this.last=w;const hard=Math.min(1,(50-this.tl)/32),n=1+(Math.random()<.35+hard*.5?1:0)+(Math.random()<hard*.55?1:0),k=[...this.TOP].sort(()=>Math.random()-.5).slice(0,n);
  l.who={...this.WHO[w],want:k,at:0,max:15.5-hard*5,mood:"",talk:any(this.WHO[w].s),vip:Math.random()<.1};l.who.p=l.who.max;snd("pop",.8)},
 paid(l,q){ // q: 2 딱, 1 덜 또는 조금 불음, 0 퉁퉁
  const w=l.who,ok=w.want.every(t=>l.pot.in.includes(t)),miss=w.want.filter(t=>!l.pot.in.includes(t));let v=0;
  if(!ok){v=30;this.c=0;w.mood="bad";pop(`${this.NAME[miss[0]]} 어디 갔어요?`,this.X[l.i],210,22,"#ff5d6c");snd("down",1.4)}
  else if(q===2){this.c++;this.perfect++;v=100+w.want.length*40+Math.min(10,this.c)*15;w.mood="good";pop(any(["딱 좋다!!","이 맛이야!","면발 탱탱!"]),this.X[l.i],210,26,"#ffe27a");snd("up",1+Math.min(10,this.c)*.05);snd("pop",1.4);burst(this.X[l.i],262,14,["#ffe27a","#ff8fb1","#fff"],280)}
  else if(q===1){v=70+w.want.length*25;w.mood="ok";pop("조금 불었네",this.X[l.i],210,22,"#fff");snd("pop")}
  else{v=20;this.c=0;w.mood="bad";pop("이건 떡국이잖아!",this.X[l.i],210,22,"#ff5d6c");snd("fart",.8);shake(8)}
  if(w.vip&&ok&&q)v*=2;v=Math.round(v/10)*10;this.s+=v;this.n++;pop("+"+v,this.X[l.i],160,22,"#9be7ff");
  this.out.push({x:this.X[l.i],y:372,t:0,in:l.pot.in});l.pot=null;w.leave=.0001;if(this.c&&this.c%5===0){this.tl=Math.min(50,this.tl+3);flash=.5;pop(this.c+"그릇 연속! +3초",180,310,34,"#ffe27a")}},
 down(x,y){
  if(y>496){const i=clamp((x-6)/88|0,0,3),t=this.TOP[i];this.tap=[i,.14];
   // 그 재료를 기다리는 냄비 중 먼저 끓기 시작한 것
   const l=this.lane.filter(l=>l.pot&&l.who&&!l.who.leave&&l.who.want.includes(t)&&!l.pot.in.includes(t)).sort((a,b)=>b.pot.t-a.pot.t)[0];
   if(!l){snd("warn",1.4);pop(any(["시킨 사람 없어","냄비부터 올려!","그건 내가 먹을래"]),50+i*88,470,20,"#9be7ff");return}
   l.pot.in.push(t);this.fly.push({t,x:50+i*88,y:530,l:l.i,q:0});snd("pop",1.2+i*.1);return}
  if(y>286){const l=this.lane[x<122?0:x<238?1:2];
   if(!l.who||l.who.leave){if(!l.pot)pop("손님 기다리는 중",this.X[l.i],340,18,"#fff");return}
   if(!l.pot){l.pot={t:0,in:[]};snd("boing",.7);burst(this.X[l.i],380,7,["#fff","#bfeaff"],160);return}
   const t=l.pot.t;if(t<this.COOK){l.shake=.25;snd("tick",.7);pop("아직 딱딱해!",this.X[l.i],340,20,"#fff");return}
   this.paid(l,t<this.COOK+this.GOOD?2:t<this.SOGGY?1:0)}},
 tick(dt){
  this.z+=dt;if(this.tap)this.tap[1]-=dt;this.tl-=dt;
  for(const f of this.fly)f.q+=dt*4.5;this.fly=this.fly.filter(f=>f.q<1);for(const o of this.out)o.t+=dt*2.2;this.out=this.out.filter(o=>o.t<1);
  for(const l of this.lane){
   if(l.shake)l.shake=Math.max(0,l.shake-dt);
   if(l.pot){const was=l.pot.t;l.pot.t+=dt*(1+Math.min(.35,(50-this.tl)/110));if(was<this.COOK&&l.pot.t>=this.COOK)snd("clang",1+l.i*.12);if(was<this.SOGGY&&l.pot.t>=this.SOGGY)snd("warn")}
   const w=l.who;if(!w){l.wait-=dt;if(l.wait<0&&this.tl>3)this.come(l);continue}
   w.at+=dt;if(w.leave){w.leave+=dt;if(w.leave>.75){l.who=null;l.wait=rnd(.15,.6)}continue}
   w.p-=dt;if(w.p<=0){w.mood="bad";w.leave=.0001;l.pot=null;this.c=0;this.tl-=1;snd("down");pop("옆집 갈래요 -1초",this.X[l.i],210,22,"#ff5d6c");shake(8)}}
  if(this.tl<=0){this.tl=0;finish(this.s,this.s>=3200?"골목 끝까지 줄을 섰다":this.s>=1800?"단골이 생겼다. 또 온대":this.s>=700?"라면은 먹을 만했대":"사장님, 물은 끓여야죠",this.s>=3200?"hearts":this.s>=1800?"love":this.s>=700?"main":"sulky",.6)}},
 tip(){return Math.min(20,this.perfect)},
 thing(t,x,y,s=1){
  cx.save();cx.translate(x,y);cx.scale(s,s);
  if(t==="egg"){cx.beginPath();cx.ellipse(0,0,15,12,0,0,7);cx.fillStyle="#fff";cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.6;cx.stroke();ball(1,-1,6.5,"#ffb42e",0);oval(-1,-3,2,1.4,"#fff8")}
  if(t==="leek")for(const[a,b]of[[-8,3],[1,-5],[8,5]]){ball(a,b,6.4,"#6cc24a",2.4,false);ball(a,b,2.8,"#eaffdd",0)}
  if(t==="cheese"){poly([-15,-9,14,-12,16,9,-13,11],"#ffd13d",2.6);ball(-5,-2,2.8,"#f0a500",0);ball(6,3,3.4,"#f0a500",0)}
  if(t==="cake")for(const a of[-5,5]){cx.save();cx.translate(a,a*.5);cx.rotate(-.6);cx.beginPath();cx.roundRect(-12,-5.5,24,11,5.5);cx.fillStyle="#fffaf0";cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.6;cx.stroke();cx.restore()}
  cx.restore()},
 guest(w,x,y){
  const inn=Math.min(1,w.at*4),lv=w.leave?Math.min(1,w.leave/.75):0,dy=(1-inn)*60+(w.mood==="bad"?lv*70:lv>.5?(lv-.5)*140:-Math.sin(lv*6.3)*8),ang=w.p/w.max<.3&&!w.leave,sh=ang&&!calm?Math.sin(this.z*34)*1.6:0;
  cx.save();cx.beginPath();cx.rect(x-58,0,116,268);cx.clip();cx.translate(x+sh,y+dy);const c=w.c,st=(f,d)=>{cx.beginPath();d();cx.fillStyle=f;cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.lineJoin="round";cx.stroke()};
  st(c,()=>{cx.moveTo(-34,62);cx.quadraticCurveTo(-34,26,0,26);cx.quadraticCurveTo(34,26,34,62);cx.closePath()});
  for(const a of[-1,1]){if(w.t==="cat"||w.t==="fox"){st(c,()=>{cx.moveTo(a*30,-8);cx.lineTo(a*28,-38);cx.lineTo(a*8,-24);cx.closePath()});poly([a*25,-16,a*24,-29,a*14,-22],w.t==="fox"?"#fff":"#ffb3c7",0)}
   if(w.t==="bear"){ball(a*23,-22,10,c,3,false);ball(a*23,-22,4.5,"#d9a777",0)}if(w.t==="rabbit"){cx.save();cx.rotate(a*.16);st(c,()=>cx.ellipse(a*11,-42,8,24,0,0,7));oval(a*11,-42,3.4,16,"#ffb3c7");cx.restore()}}
  st(c,()=>cx.ellipse(0,0,31,28,0,0,7));if(w.t==="fox"){cx.save();cx.beginPath();cx.ellipse(0,0,29.6,26.6,0,0,7);cx.clip();oval(-18,17,20,14,"#fff");oval(18,17,20,14,"#fff");cx.restore()}if(w.t==="bear")oval(0,10,11,8,"#e8c49a");
  if(w.t==="duck")st(c,()=>{cx.moveTo(-4,-27);cx.quadraticCurveTo(-8,-40,4,-40);cx.quadraticCurveTo(0,-34,6,-27)});
  const bad=w.mood==="bad"||ang,good=w.mood==="good";cx.strokeStyle=INK;cx.lineWidth=3;cx.lineCap="round";
  for(const a of[-1,1]){if(good){cx.beginPath();cx.arc(a*11,0,5,Math.PI,0);cx.stroke()}else ball(a*11,-2,3.4,INK,0);if(bad){cx.beginPath();cx.moveTo(a*5,-9);cx.lineTo(a*17,-14);cx.stroke()}oval(a*19,8,5,3,"#ff8fa866")}
  if(w.t==="duck")st("#ff8c2e",()=>cx.ellipse(0,9,12,bad?4:6,0,0,7));else{ball(0,6,2.8,INK,0);cx.beginPath();bad?cx.arc(0,18,5,Math.PI*1.1,Math.PI*1.9):cx.arc(0,9,5,.2,Math.PI-.2);cx.stroke()}
  if(w.n==="부장 오리"){poly([-4,30,4,30,7,50,0,58,-7,50],"#e3243b",2.6)}if(w.n==="야근냥"){oval(-11,5,5,1.6,"#5a6183");oval(11,5,5,1.6,"#5a6183")}
  if(w.vip)star8(22,-30,11);cx.restore()},
 pot(l){
  const x=this.X[l.i]+(l.shake?Math.sin(this.z*60)*4:0),y=384,p=l.pot;
  // 화구
  rr(x-44,y+32,88,18,7,"#3a3560");if(p)for(let i=-2;i<3;i++){const h=12+Math.sin(this.z*18+i*2)*4;cx.beginPath();cx.moveTo(x+i*15-6,y+34);cx.quadraticCurveTo(x+i*15,y+34-h*1.8,x+i*15+6,y+34);cx.fillStyle=i%2?"#ffb03d":"#ff6b3d";cx.fill()}
  box(x-57,y-14,16,12,5,"#8d93a8",3);box(x+41,y-14,16,12,5,"#8d93a8",3);
  cx.beginPath();cx.moveTo(x-44,y-18);cx.lineTo(x-39,y+20);cx.quadraticCurveTo(x-37,y+30,x-26,y+30);cx.lineTo(x+26,y+30);cx.quadraticCurveTo(x+37,y+30,x+39,y+20);cx.lineTo(x+44,y-18);cx.closePath();cx.fillStyle="#e2b04a";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3.2;cx.lineJoin="round";cx.stroke();fillBox(x-36,y-2,7,18,"#fff6");
  const raw=!p,soup=raw?"#cfe9f7":p.t<this.COOK?"#ff9a5c":p.t<this.SOGGY?"#f0562f":"#b5502f";cx.beginPath();cx.ellipse(x,y-18,44,14,0,0,7);cx.fillStyle=soup;cx.fill();cx.stroke();
  if(raw){if(l.who&&!l.who.leave){const k=1+Math.sin(this.z*7)*.05;txt("눌러!",x,y-52,20*k,"#fff",INK)}return}
  cx.save();cx.beginPath();cx.ellipse(x,y-18,42,12.5,0,0,7);cx.clip();const fat=p.t>this.SOGGY?6:p.t>this.COOK+this.GOOD?4.4:3;cx.strokeStyle="#ffe08a";cx.lineWidth=fat;for(let i=0;i<6;i++){cx.beginPath();for(let k=0;k<7;k++)cx.lineTo(x-40+k*13,y-25+i*3.4+Math.sin(k*1.7+i+(p.t<this.SOGGY?this.z*5:0))*2.6);cx.stroke()}cx.restore();
  p.in.forEach((t,i)=>{if(!this.fly.some(f=>f.l===l.i&&f.t===t))this.thing(t,x+(i-(p.in.length-1)/2)*25,y-21+Math.sin(this.z*8+i)*1.5,.78)});
  for(let i=0;i<3;i++){const q=(this.z*1.1+i*.33)%1;cx.globalAlpha=.5*(1-q);ball(x-18+i*18+Math.sin(q*6+i)*5,y-34-q*34,5+q*6,"#fff",0)}cx.globalAlpha=1;
  // 익은 정도: 바늘이 초록 안에 있으면 딱
  const a=x-46,w=92,m=this.SOGGY+.8,f=v=>a+w*Math.min(1,v/m);box(a-3,y+56,w+6,17,8,"#fff",3);fillBox(a,y+59,w,11,"#ffd9b8");fillBox(f(this.COOK),y+59,f(this.COOK+this.GOOD)-f(this.COOK),11,"#3fbf7f");fillBox(f(this.SOGGY),y+59,a+w-f(this.SOGGY),11,"#ff5d6c");box(f(p.t)-3,y+52,7,25,3,INK,0);
  if(p.t>=this.COOK&&p.t<this.COOK+this.GOOD){const k=1+Math.sin(this.z*16)*.09;txt("지금!",x,y-58,24*k,"#8df0b4",INK)}},
 draw(){
  bg("ramen",()=>{fillBox(-20,-20,W+40,H+40,lg(0,300,"#1a1640","#3a2a5e","#6d3f63"));for(let i=0;i<22;i++)ball((i*83)%360,(i*47)%120+40,i%4?1.1:2,"#fff9",0);for(let i=0;i<7;i++){fillBox(-14+i*56,130-(i*37%60),46,180,"#221b48");for(let k=0;k<6;k++)if((i*7+k*3)%4===0)fillBox(-6+i*56+(k%2)*18,148-(i*37%60)+(k/2|0)*26,10,12,"#ffd97a")}
   // 포장마차 지붕과 등
   for(let i=0;i<10;i++){cx.beginPath();cx.moveTo(-20+i*40,38);cx.lineTo(20+i*40,38);cx.lineTo(20+i*40,62);cx.arc(i*40,62,20,0,Math.PI);cx.closePath();cx.fillStyle=i%2?"#fff3dc":"#e3243b";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke()}
   fillBox(-20,266,W+40,400,"#8a5530");box(-30,258,W+60,20,4,"#c98a52",4);for(let y=300;y<H;y+=34)fillBox(-20,y,W+40,2,"#1d183626");fillBox(-20,486,W+40,140,"#4b3350");fillBox(-20,484,W+40,4,INK)});
  for(const[x,s]of[[122,"라"],[238,"면"]]){const a=Math.sin(this.z*1.3+x)*.05;cx.save();cx.translate(x,78);cx.rotate(a);fillBox(-1.5,-8,3,12,INK);ball(0,20,17,"#ff6b3d",3,false);ball(0,20,24,"#ffcf6a33",0);txt(s,0,21,17,"#fff6d8",null);cx.restore()}
  for(const l of this.lane){const x=this.X[l.i],w=l.who;if(!w)continue;this.guest(w,x,210);
   if(!w.leave&&w.at>.2){const n=w.want.length,bw=Math.max(62,n*32+14);box(clamp(x-bw/2,4,W-bw-4),104,bw,42,14,w.vip?"#fff0a8":"#fff",3);const bx=clamp(x,bw/2+4,W-bw/2-4);w.want.forEach((t,i)=>{const X=bx+(i-(n-1)/2)*32,have=l.pot?.in.includes(t);cx.globalAlpha=have?.3:1;this.thing(t,X,124,.86);cx.globalAlpha=1;if(have){cx.strokeStyle="#1fa060";cx.lineWidth=5;cx.lineCap="round";cx.beginPath();cx.moveTo(X-8,124);cx.lineTo(X-2,131);cx.lineTo(X+10,116);cx.stroke()}});
    const q=w.p/w.max;rr(x-30,250,60,8,4,"#1d183688");rr(x-29,251,Math.max(3,58*q),6,3,q<.3?"#ff5d6c":q<.6?"#ffb03d":"#3fbf7f")}}
  for(const l of this.lane)this.pot(l);
  for(const o of this.out){const q=o.t,y=o.y-130*q;cx.globalAlpha=1-q*q;cx.beginPath();cx.arc(o.x,y,30,0,Math.PI);cx.closePath();cx.fillStyle="#fff";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();oval(o.x,y,30,9,"#f0562f");cx.beginPath();cx.ellipse(o.x,y,30,9,0,0,7);cx.stroke();o.in.forEach((t,i)=>this.thing(t,o.x+(i-(o.in.length-1)/2)*18,y-3,.6));cx.globalAlpha=1}
  this.TOP.forEach((t,i)=>{const x=50+i*87,d=this.tap&&this.tap[0]===i&&this.tap[1]>0?4:0,need=this.lane.some(l=>l.pot&&l.who&&!l.who.leave&&l.who.want.includes(t)&&!l.pot.in.includes(t));if(need)rr(x-42,500+d,84,92,20,"#ffe27a");box(x-38,504+d,76,82,16,"#fff8ea",3.4);this.thing(t,x,534+d,1.5);txt(this.NAME[t],x,570+d,16,INK,null)});
  for(const f of this.fly){const q=f.q,x=f.x+(this.X[f.l]-f.x)*q,y=f.y+(364-f.y)*q-Math.sin(q*3.14)*60;this.thing(f.t,x,y,1.3-q*.4)}
  fillBox(-20,-20,W+40,58,"#1d1836e6");txt(num(this.s)+"원",14,19,22,"#ffe27a",null,"left");if(this.c>1)txt(this.c+"그릇 연속",190,19,17,"#ff8fb1",null);txt(Math.ceil(this.tl)+"초",346,19,20,this.tl<8?"#ff5d6c":"#fff",null,"right")}};
function star8(x,y,r){cx.beginPath();for(let i=0;i<10;i++){const a=i*.6283,q=i%2?r*.45:r;cx.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}cx.closePath();cx.fillStyle="#ffd13d";cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.4;cx.stroke()}
