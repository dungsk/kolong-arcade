// 1. 합쳐서 키우기
GAMES.merge={sp:1.25,sub:"붙이면 커진다",name:"코롱이 합치기",how:"같은 코롱이끼리 붙이면 커진다",unit:"점",img:"head",col:"#ffd0dc",
 T:[["콩알",15,"#ffe27a","head"],["솜뭉치",21,"#ffb08a","head"],["찹쌀떡",28,"#ff8fb1","curious"],["호빵",36,"#c79bff","head"],["왕만두",45,"#8fb4ff","mung"],["삐진 떡",55,"#75dcd0","sulky"],["사랑 떡",66,"#9be37d","love"],["깜짝 떡",79,"#ffd13d","surprised"],["거대 코롱이",93,"#ff6f91","hearts"]],
 init(){this.b=[];this.add=[];this.s=0;this.x=180;this.n=0;this.nx=1;this.cd=0;this.bad=0;this.ch=0;this.ct=0;for(let i=0;i<7;i++){const k=1+i%3,r=this.T[k][1];this.b.push({x:40+i*46,y:560-r,vx:0,vy:0,k,r,a:0,age:0,sq:0})}},
 down(x){this.x=x},move(x){this.x=x},
 up(){
  if(this.cd>0)return;const r=this.T[this.n][1];
  this.b.push({x:clamp(this.x,12+r,348-r)+rnd(-.5,.5),y:74,vx:0,vy:700,k:this.n,r,a:0,age:0,sq:0});
  this.n=this.nx;this.nx=Math.random()*5|0;this.cd=.2;snd("tick")},
 tick(dt){
  this.cd-=dt;this.ct-=dt;if(this.ct<0)this.ch=0;const b=this.b,S=6,h=dt/S;
  for(let q=0;q<S;q++){
   for(const o of b){
    o.vy+=2800*h;o.vx*=.9985;o.x+=o.vx*h;o.y+=o.vy*h;o.a+=o.vx/o.r*h;
    if(o.x<12+o.r){o.x=12+o.r;o.vx=Math.abs(o.vx)*.25}
    if(o.x>348-o.r){o.x=348-o.r;o.vx=-Math.abs(o.vx)*.25}
    if(o.y>588-o.r){o.y=588-o.r;o.vy=-Math.abs(o.vy)*.12;o.vx*=.985}}
   for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){
    const p=b[i],o=b[j];if(p.dead||o.dead)continue;
    const dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy)||.01,m=p.r+o.r-d;if(m<=-.6)continue;
    if(p.k===o.k){this.join(p,o);continue}if(m<=0)continue;
    const nx=dx/d,ny=dy/d,mp=p.r*p.r,mo=o.r*o.r,t=mp+mo;
    p.x-=nx*m*mo/t*.8;p.y-=ny*m*mo/t*.8;o.x+=nx*m*mp/t*.8;o.y+=ny*m*mp/t*.8;
    const v=(o.vx-p.vx)*nx+(o.vy-p.vy)*ny;
    if(v<0){const J=-v*1.1/t;p.vx-=J*mo*nx;p.vy-=J*mo*ny;o.vx+=J*mp*nx;o.vy+=J*mp*ny}}
   for(let i=b.length;i--;)if(b[i].dead)b.splice(i,1);
   if(this.add.length){b.push(...this.add);this.add=[]}}
  let hi=false;for(const o of b){o.age+=dt;o.sq=Math.max(0,o.sq-dt*4);if(o.age>.8&&o.y-o.r<112)hi=true}
  this.bad=hi?this.bad+dt:0;
  if(this.bad>1.1){snd("down");shake(14);for(const o of b)burst(o.x,o.y,3,["#fff",this.T[o.k][2]]);
   const m=Math.max(...b.map(o=>o.k));finish(this.s,m>=7?"거의 우주급 떡집이었다":`${this.T[m][0]}에서 폐업했다`,m>=6?"hearts":"mung")}},
 join(p,o){
  p.dead=o.dead=1;const k=p.k+1,x=(p.x+o.x)/2,y=(p.y+o.y)/2;this.ch++;this.ct=.55;this.s+=k*(k+1)*Math.min(this.ch,8);
  burst(x,y,8+k*3,["#fff",this.T[p.k][2],"#ffe27a"],180+k*40);snd("pop",.7+k*.13+Math.min(this.ch,12)*.08);shake(k>3?k*1.3:0);
  if(k>=this.T.length){this.s+=500;flash=1;shake(20);pop("뻥!! +500",x,y,48,"#ffe27a");snd("crash",.6);return}
  const r=this.T[k][1];this.add.push({x:clamp(x,12+r,348-r),y:Math.min(y,588-r),vx:0,vy:-90,k,r,a:0,age:0,sq:1});
  if(k>=4)pop(this.T[k][0]+"!",x,y-r,24+k*2,this.T[k][2]);else if(this.ch>1)pop(this.ch+"연속!",x,y-20,24)},
 // 단계별 공 그림은 한 번만 만들어 두고 돌려 쓴다
 face(k){
  const key=k+"|"+cv.width,C=this.FC||(this.FC={});if(C[key])return C[key];
  const t=this.T[k],r=t[1],s=cv.width/W,c=document.createElement("canvas"),o=cx;c.width=c.height=Math.ceil((r*2+6)*s);cx=c.getContext("2d");cx.scale(s,s);cx.translate(r+3,r+3);
  ball(0,0,r,t[2],0,false);cx.save();cx.beginPath();cx.arc(0,0,r-1,0,7);cx.clip();put(t[3],0,r*.06,r*(t[3]==="hearts"?1.35:t[3]==="surprised"?1.2:1.7));cx.restore();
  cx.beginPath();cx.arc(0,0,r,0,7);cx.strokeStyle=INK;cx.lineWidth=Math.max(2.1,r*.056);cx.stroke();cx=o;if(IMG[t[3]].naturalWidth)C[key]=c;return c},
 one(o,x=o.x,y=o.y,r=o.r){
  const q=1+(o.sq||0)*.22,w=r*(1+3/this.T[o.k][1]);cx.save();cx.translate(x,y);cx.rotate(o.a||0);cx.scale(q,2-q);cx.drawImage(this.face(o.k),-w,-w,w*2,w*2);cx.restore();gloss(x,y,r)},
 draw(){
  bg("merge",()=>{fillBox(-20,-20,W+40,H+40,lg(0,H,"#ffe9ef","#ffd9c2"));for(let y=0;y<13;y++)for(let x=0;x<9;x++)ball(x*48+(y%2)*24-10,y*50,5,"#ffffff66",0);rr(4,100,352,520,18,"#e99a52");rr(4,100,352,520,18,lg(100,600,"#ffc98a","#e08f48"));rr(10,94,340,494,12,lg(100,590,"#fffaf1","#ffeed6"));fillBox(10,90,340,12,lg(90,102,"#ffd9c200","#fffaf1"));rr(1,94,12,20,6,"#ffdca8");rr(347,94,12,20,6,"#ffdca8")});
  cx.setLineDash([9,8]);cx.strokeStyle=this.bad>0?"#e3243b":"#d99a56";cx.lineWidth=this.bad>0?5:3;cx.beginPath();cx.moveTo(10,112);cx.lineTo(350,112);cx.stroke();cx.setLineDash([]);
  for(const o of this.b)this.one(o);
  const r=this.T[this.n][1],x=clamp(this.x,12+r,348-r);
  if(this.cd<=0){cx.strokeStyle="#1d183622";cx.lineWidth=3;cx.beginPath();cx.moveTo(x,78);cx.lineTo(x,588);cx.stroke();this.one({k:this.n},x,74,r)}
  txt(num(this.s),16,26,32,"#fff",INK,"left");txt("다음",290,22,16,INK,null);this.one({k:this.nx},328,24,15);
  if(this.bad>0)txt("넘친다!!",180,150,36,"#ff5d6c")}};

// 2. 박살내기
GAMES.smash={sub:"싫은 것 15초 박살",name:"다 박살내기",how:"부수고 싶은 말을 적고 15초 동안 박살!",unit:"점",img:"surprised",col:"#ffb08a",
 BAD:["월요일","야근","회의 3시간","카드값","읽씹","김부장","알람 6시","주차 딱지","다이어트","단톡 99+","보고서_최종2","층간소음","헬스장 1년권","전 애인"],GOOD:["퇴근","월급","치킨","주말"],
 mine:[],
 init(){this.big=null;this.k={};this.t=15;this.s=0;this.c=0;this.ct=0;this.n=0;this.o=Array(9).fill(null);this.w=0;this.d={x:180,y:545,t:0};for(let i=0;i<8;i++)this.spawn()},
 spot(i){return[65+i%3*115,165+(i/3|0)*118]},
 spawn(){
  const e=this.o.map((x,i)=>x?-1:i).filter(i=>i>=0);if(!e.length)return;
  const good=Math.random()<.17&&this.n>3,use=this.o.map(x=>x?.s),hp=good||this.t<5?1:any([1,1,1,2]),own=this.mine.filter(x=>!use.includes(x)),pool=good?this.GOOD:own.length&&Math.random()<.75?own:this.BAD,left=pool.filter(x=>!use.includes(x));
  if(left.length)this.o[any(e)]={s:any(left),good,hp,max:hp,age:0,hit:0,c:good?"#8ff0b0":any(["#b7c3ff","#ffd98a","#ffb3c7","#c9f1ff"])}},
 bash(x,y){
  const g=this.big;g.n++;this.c++;this.ct=1.1;this.s+=5+Math.min(20,this.c/2|0);g.hit=.1;this.d={x,y:y+34,t:.14};shake(6+Math.min(14,g.n*.5));snd("crash",rnd(.6,1.4));burst(x,y,9,["#fff","#ffd84d",INK],380);
  if(g.cr.length<46){const a=rnd(0,6.3);g.cr.push([x-180,y-290,x-180+Math.cos(a)*rnd(25,70),y-290+Math.sin(a)*rnd(25,70)])}
  if(g.n%8===0)pop(any(["으악!","살려줘!","항복!","잘못했어!","그만!"]),rnd(90,270),rnd(415,450),36,"#ffe27a")},
 down(x,y){
  if(this.big)return this.bash(x,y);
  for(let i=0;i<9;i++){
   const o=this.o[i],[a,b]=this.spot(i);if(!o||Math.abs(x-a)>56||Math.abs(y-b)>55)continue;
   this.d={x,y:y+30,t:.16};
   if(o.good){this.o[i]=null;this.c=0;this.s=Math.max(0,this.s-50);snd("down");shake(8);pop("안 돼 그건!!",a,b,34,"#ff5d6c");return}
   o.hp--;o.hit=.15;this.c++;this.ct=1.1;shake(4+Math.min(10,this.c*.4));snd("crash",rnd(.9,1.5));burst(x,y,6,["#fff",o.c]);
   if(o.hp<=0){this.o[i]=null;this.n++;this.k[o.s]=(this.k[o.s]||0)+1;this.s+=10*o.max+Math.min(this.c,30);burst(a,b,22,["#fff",o.c,INK,"#ffe27a"],420);
    pop(any(["와장창!","퍽!","콰직!","꺼져!","시원~","빠직!"]),a,b,30+Math.min(14,this.c*.5),"#ffe27a")}
   if(this.c%10===0)this.boom()
   return}
  this.c=0},
 boom(){
  let n=0;this.o.forEach((o,i)=>{if(!o||o.good)return;const[a,b]=this.spot(i);this.o[i]=null;n++;this.n++;this.k[o.s]=(this.k[o.s]||0)+1;burst(a,b,16,["#fff",o.c,INK,"#ffe27a"],480)});
  this.s+=n*25;flash=1;shake(18);snd("crash",.5);snd("up",1.2);pop(this.c+"콤보! 싹쓸이!!",180,290,44,"#ffe27a");for(let i=0;i<5;i++)this.spawn()},
 tick(dt){
  const p=this.t;this.t-=dt;if(p>5&&this.t<=5){flash=1;shake(12);pops=[];pop("최종 보스!!!",180,120,52,"#ffe27a");snd("down",.6);this.o.fill(null);this.big={s:this.mine[0]||any(this.BAD),n:0,hit:0,cr:[],z:0}}
  this.ct-=dt;if(this.ct<0)this.c=0;this.d.t-=dt;if(this.big){this.big.z+=dt;this.big.hit-=dt}else if((this.w-=dt)<0){this.spawn();this.w=rnd(.05,.13)}
  this.o.forEach((o,i)=>{if(!o)return;o.age+=dt;o.hit-=dt;if(o.good&&o.age>1.5)this.o[i]=null});
  if(this.t<=0){const g=this.big,w=g.s,n=g.n+(this.k[w]||0);g.dead=1;flash=1;shake(24);snd("crash",.4);snd("crash",.7);for(let i=0;i<6;i++)burst(rnd(60,300),rnd(170,410),26,["#fff","#ffd84d",INK,"#ff8fb1"],520);pop("박살!!!!!",180,290,66,"#ffe27a");this.word=w;finish(this.s,n?`“${w}” ${n}번 박살`:`“${w}”이(가) 비웃고 있다`,n>15?"hearts":"sulky",.8)}},
 draw(){
  const m=this.t<5;if(m){bg("boss",()=>{const g=cx.createRadialGradient(180,290,40,180,290,420);g.addColorStop(0,"#ff7a5c");g.addColorStop(1,"#a3123a");fillBox(-20,-20,W+40,H+40,g)});cx.save();cx.translate(180,290);cx.rotate(this.t*.7);cx.fillStyle="#ffffff17";cx.beginPath();for(let i=0;i<12;i++){const a=i*.5236;cx.moveTo(0,0);cx.lineTo(Math.cos(a)*560,Math.sin(a)*560);cx.lineTo(Math.cos(a+.26)*560,Math.sin(a+.26)*560)}cx.fill();cx.restore();rr(-30,500,W+60,140,20,"#7d1030")}
  else bg("smash",()=>{fillBox(-20,-20,W+40,H+40,lg(0,500,"#8fdcff","#d8f3ff"));for(let x=-20;x<400;x+=40)fillBox(x,-20,20,520,"#ffffff24");for(let i=0;i<3;i++){const y=220+i*118;rr(6,y+9,348,7,3,"#1d183622");rr(4,y,352,11,5,lg(y,y+11,"#ffd9a3","#d99a5b"))}fillBox(-20,495,W+40,130,lg(495,620,"#e8ad70","#c98549"));fillBox(-20,495,W+40,6,"#ffe0b0")});
  box(14,14,332,20,10,"#fff");cx.fillStyle=m?"#ffd84d":"#e3243b";cx.fillRect(18,18,324*clamp(this.t/15,0,1),12);
  txt(num(this.s),16,60,34,"#fff",INK,"left");if(this.c>2)txt(this.c+"콤보",344,60,26,"#ffe27a",INK,"right");
  this.o.forEach((o,i)=>{
   if(!o)return;const[x,y]=this.spot(i),q=Math.min(1,o.age*14)*(o.hit>0?.88:1);cx.save();cx.translate(x+(o.hit>0?rnd(-5,5):0),y);cx.scale(q,q);cx.rotate(Math.sin(i*9)*.06);
   rr(-7,34,14,16,2,"#565b86");rr(-24,48,48,8,4,"#6f759f");box(-52,-42,104,80,13,o.good?"#1f8f5a":"#454a75",4);rr(-45,-35,90,64,8,o.c);rr(-45,-35,90,26,8,"#ffffff40");txt(o.s,0,-3,26,INK,null,"center",80);
   if(o.hp<o.max){cx.strokeStyle=INK;cx.lineWidth=3;cx.beginPath();cx.moveTo(-40,-40);cx.lineTo(-16,-12);cx.lineTo(-30,8);cx.lineTo(-6,34);if(o.hp===1&&o.max===3){cx.moveTo(44,-34);cx.lineTo(18,-8);cx.lineTo(34,34)}cx.stroke()}
   cx.restore()});
  const g=this.big;
  if(g&&!g.dead){const q=Math.min(1,g.z*5)*(g.hit>0?.94:1);cx.save();cx.translate(180+(g.hit>0?rnd(-9,9):Math.sin(g.z*5)*5),290);cx.scale(q,q);
   box(-22,118,44,34,4,"#7d82a8",5);box(-80,146,160,18,7,"#7d82a8",5);box(-158,-125,316,248,26,g.n>20?"#ffb08a":"#ffd98a",8);
   const z=76;ball(-38,42,15,"#fff");ball(38,42,15,"#fff");ball(-35,45,5,INK,0);ball(35,45,5,INK,0);
   cx.strokeStyle=INK;cx.lineWidth=8;cx.beginPath();cx.moveTo(-62,18);cx.lineTo(-24,30);cx.moveTo(62,18);cx.lineTo(24,30);cx.stroke();cx.beginPath();if(g.n>12)cx.arc(0,96,17,Math.PI,0);else cx.arc(0,72,17,0,Math.PI);cx.stroke();
   cx.lineWidth=4;cx.beginPath();for(const l of g.cr){cx.moveTo(l[0],l[1]);cx.lineTo(l[2],l[3])}cx.stroke();txt(g.s,0,-44,z,"#fff",INK,"center",284);cx.restore();txt("마구 두드려!!",180,470,30,"#ffe27a")}
  const h=this.d.t>0;put(h?"surprised":m?"sulky":"head",h?this.d.x:180,h?this.d.y:545+Math.sin(this.t*9)*3,h?112:m?120:100,h?rnd(-.3,.3):0)}};

// 3. 몰래 딴짓하기
GAMES.sneak={sp:1.12,sub:"김부장 몰래 놀기",name:"몰래 딴짓하기",how:"꾹 눌러 놀기. 김부장이 보면 손 떼기!",unit:"점",img:"mung",col:"#b7c3ff",
 init(){this.s=0;this.h=0;this.hold=false;this.m="back";this.t=1;this.g=0;this.z=0;this.say=""},
 down(){this.hold=true;this.h=0},
 up(){if(this.hold&&this.m==="warn"&&this.h>.3){this.s+=30;snd("pop",1.4);pop("세이프! +30",180,390,28,"#8ff0b0")}this.hold=false},
 tick(dt){
  this.z+=dt;this.t-=dt;const lv=Math.min(1,this.s/1200);
  if(this.t<=0){
   if(this.m==="back"){this.m="warn";this.t=.6-lv*.2;this.say=any(["흠…","어디…","코롱 사원?","쎄한데…"]);snd("warn")}
   else if(this.m==="warn"&&Math.random()<.28){this.m="back";this.t=rnd(.3,.7);this.say="아니네"}
   else if(this.m==="warn"){this.m="face";this.t=rnd(.3,.75);this.g=.12;this.say=any(["일하나?","바쁘지?","커피 마실래?","월요일이네~","라떼는 말이야"]);snd("tick",.5)}
   else{this.m="back";this.t=rnd(.6,1.7-lv*.5);this.say=""}}
  if(!this.hold)return;
  this.h+=dt;this.s+=dt*(40+Math.min(160,this.h*80));
  if(this.m==="face"&&(this.g-=dt)<0){this.say="코롱 사원!!!";shake(22);flash=1;snd("crash",.5);snd("down");burst(180,430,24,["#fff","#ffe27a"]);
   finish(this.s,this.s>=1000?"딴짓으로 임원까지 갈 인재":this.s>=350?"경위서 3장 쓰는 중":"출근 10분 만에 걸렸다","surprised",.8)}},
 boss(){
  const f=this.m==="face"||over,k=this.m==="warn"?Math.sin(this.z*45)*3:0;cx.save();cx.translate(180+k,over?190:170);if(over)cx.scale(1.4,1.4);
  box(-58,42,116,90,26,"#4b5b8f",5);
  if(f){cx.fillStyle="#fff";cx.beginPath();cx.moveTo(-20,44);cx.lineTo(20,44);cx.lineTo(0,82);cx.fill();cx.fillStyle="#e3243b";cx.fillRect(-5,52,10,48)}
  ball(-47,5,12,"#f5bd91");ball(47,5,12,"#f5bd91");ball(0,0,48,"#ffd0a6",5);cx.fillStyle=cx.strokeStyle=INK;
  if(f){
   const e=over?9:6;cx.beginPath();cx.ellipse(-38,-22,12,20,.5,0,7);cx.ellipse(38,-22,12,20,-.5,0,7);cx.fill();
   cx.lineWidth=7;cx.beginPath();cx.moveTo(-30,-17);cx.lineTo(-8,over?-6:-13);cx.moveTo(30,-17);cx.lineTo(8,over?-6:-13);cx.stroke();
   ball(-17,4,e,"#fff",3);ball(17,4,e,"#fff",3);ball(-17,5,3,INK,0);ball(17,5,3,INK,0);
   cx.beginPath();if(over){cx.ellipse(0,28,17,13,0,0,7);cx.fillStyle="#b3122b";cx.fill();cx.lineWidth=4;cx.stroke()}else{cx.ellipse(0,21,20,6,0,0,7);cx.fill()}}
  else{
   cx.beginPath();cx.arc(0,0,46,0,7);cx.fill();ball(0,-15,22,"#ffd0a6",3);cx.lineWidth=2;
   for(const q of[-8,0,8]){cx.beginPath();cx.moveTo(q,-40);cx.quadraticCurveTo(q+6,-54,q+12,-46);cx.stroke()}
   if(this.m==="warn")txt("!",66,-38,50,"#ffe27a")}
  cx.restore()},
 draw(){
  const md=this.m;bg("sneak"+md,()=>{const c=md==="face"?["#ff8e86","#ffc3b5"]:md==="warn"?["#ffd27a","#ffedc2"]:["#a9e0ff","#e4f6ff"];fillBox(-20,-20,W+40,H+40,lg(0,300,...c));
   rr(16,100,92,112,10,"#fff");rr(23,107,78,98,6,lg(107,205,"#6cc5ff","#d6f1ff"));for(const[x,h]of[[28,38],[46,60],[66,46],[84,66]])fillBox(x,205-h,15,h,"#5c7fb866");fillBox(59,107,6,98,"#fff");fillBox(23,152,78,6,"#fff");
   rr(296,262,34,40,6,"#e98a5b");for(const a of[-.7,-.25,.25,.7]){cx.save();cx.translate(313,266);cx.rotate(a);oval(0,-26,9,28,a<0?"#3fa66b":"#58c183");cx.restore()}
   fillBox(-20,300,W+40,320,lg(300,600,"#e2ab76","#b97a48"));fillBox(-20,300,W+40,7,"#f7cfa0");for(let y=350;y<600;y+=54)fillBox(-20,y,W+40,2,"#8a552c30")});this.boss();
  if(this.say){const l=Math.max(80,this.say.length*19+26),x=352-l;box(x,62,l,40,14,"#fff");txt(this.say,x+l/2,83,19,over?"#e3243b":INK,null)}
  const z=this.z;
  if(over)put("surprised",180+rnd(-3,3),440,125);
  else if(this.hold){put("hearts",180+Math.sin(z*13)*20,410-Math.abs(Math.sin(z*13))*26,135,Math.sin(z*13)*.22);
   txt(["춤추는 중","게임하는 중","치킨 먹는 중","유튜브 보는 중"][Math.min(3,this.s/250|0)],180,545,27,"#ffe27a");if(this.h>.6)txt(`간 크기 x${Math.min(5,1+this.h*2).toFixed(1)}`,180,325,24,"#ff8fb1")}
  else{put("mung",180,415,110);txt("열일하는 척",180,545,27)}
  shade(180,522,210);box(88,470,184,44,10,"#3f4570",5);txt(this.hold&&!over?"ㅋㅋㅋㅋㅋ":"엑셀.xlsx",180,492,20,"#fff",null);txt(num(this.s),16,28,34,"#fff",INK,"left")}};
