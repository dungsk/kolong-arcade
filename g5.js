// 9. 투자법 달리기: 실제 코스피 3년을 12초에 돌린다. 한 마리에 100만원을 태우고, 중간에 세 번까지 갈아탄다. 계산은 invest.js
GAMES.race={sub:"실제 코스피 3년 경주",name:"투자법 달리기",how:"한 마리 고르고, 위험하면 갈아타기",unit:"만원",img:"curious",col:"#a8e6cf",
 DAYS:750,SEC:12,Y:150,LH:61,
 LOOK:{hold:["lying","#d9c2ff"],parts:["mung","#b6c2ff"],line:["walk","#9be8c0"],calm:["love","#ffc9d5"],forty:["curious","#ffe27a"],lev:["surprised","#ffab85"]},
 init(){
  this.c=this.c||KOSPI.map(b=>b[4]);this.from=250+Math.floor(Math.random()*(this.c.length-this.DAYS-251));this.r=INVEST.race(this.c,this.from,this.DAYS);
  this.ph="pick";this.t=0;this.d=0;this.me=-1;this.won=100;this.left=3;this.x={};this.z=0;this.cool=0;this.hop=0},
 lane(y){const i=Math.floor((y-this.Y)/this.LH);return i>=0&&i<6?i:-1},
 id(i){return INVEST.RUNNERS[i].id},
 down(x,y){
  const i=this.lane(y);
  if(this.ph==="done"){if(this.z>1)this.end();return}
  if(i<0)return;
  if(this.ph==="pick"){this.me=i;this.ph="run";this.hop=1;snd("up");pop("출발!!",180,300,60,"#ffe27a");return}
  if(i===this.me)return;
  if(!this.left){pop("그만 갈아타!",180,this.Y+i*this.LH+30,28,"#ff5d6c");snd("warn");return}
  this.left--;this.me=i;this.won*=.99;this.hop=1;snd("boing",1.3);pop(any(["갈아탔다!","환승이요!","배신이다!"]),180,this.Y+i*this.LH+28,30,"#ffe27a")},
 tick(dt){
  this.z+=dt;this.cool-=dt;this.hop=Math.max(0,this.hop-dt*2.5);if(this.ph!=="run")return;
  this.t+=dt*this.DAYS/this.SEC;const to=Math.min(this.DAYS,Math.floor(this.t)),my=this.r[this.id(this.me)];
  for(;this.d<to;this.d++){
   if(my[this.d]>0)this.won*=my[this.d+1]/my[this.d];
   const q=this.c[this.from+this.d+1]/this.c[this.from+this.d]-1;
   if(this.cool<0&&Math.abs(q)>.028){this.cool=1.1;if(q<0){shake(14);snd("crash");pop(any(["폭락!!","파란불!!","살려 줘!!"]),180,100,44,"#4aa8ff")}else{snd("up",1.2);pop(any(["급등!!","가즈아!!"]),180,100,44,"#ff5d6c")}}}
  if(this.d>=this.DAYS){this.ph="done";this.z=0;this.list=INVEST.RUNNERS.map((x,i)=>({i,n:x.name,v:this.r[x.id].at(-1),w:INVEST.worst(this.r[x.id])})).sort((a,b)=>b.v-a.v);snd("clang");flash=.8}},
 when(d){const s=String(KOSPI[this.from+d][0]);return`${s.slice(0,4)}년 ${+s.slice(4,6)}월`},
 end(){
  const top=this.list[0],hold=this.r.hold.at(-1),v=Math.round(this.won);
  finish(v,`1등 ${top.n} ${num(top.v)}, 버티기 ${num(hold)}`,v>=top.v*.97?"hearts":v>=hold?"love":v>=100?"curious":"sulky",.1)},
 chart(){
  const n=this.d,a=this.c.slice(this.from,this.from+n+1),lo=Math.min(...a),hi=Math.max(...a),sp=Math.max(hi-lo,a[0]*.08);
  box(12,66,336,74,12,"#fff",3);if(n<2){txt("어느 3년인지는 끝나면 알려 줌",180,103,17,"#625c7d",null);return}
  cx.beginPath();for(let i=0;i<=n;i+=Math.max(1,n/160|0)){cx.lineTo(20+320*i/this.DAYS,132-(a[i]-lo)/sp*58)}cx.strokeStyle=a[n]>=a[0]?"#e3243b":"#2f6fde";cx.lineWidth=2.5;cx.lineJoin="round";cx.stroke();ball(20+320*n/this.DAYS,132-(a[n]-lo)/sp*58,4,INK,0);txt("코스피",24,80,13,"#625c7d",null,"left")},
 draw(){
  bg("race",()=>{fillBox(-20,-20,W+40,H+40,lg(0,H,"#8fd3f4","#d4f5dd"));cloud(80,40,.7,"#fffc");cloud(300,52,.6,"#fffc")});
  const R=INVEST.RUNNERS,vals=R.map(x=>this.r[x.id][this.d]),lo=Math.min(...vals),sp=Math.max(Math.max(...vals)-lo,24);
  if(this.ph==="done")return this.board();
  this.chart();
  R.forEach((x,i)=>{
   const y=this.Y+i*this.LH,[im,c]=this.LOOK[x.id],mine=i===this.me;
   box(8,y,344,this.LH-6,12,mine?"#fff":c,mine?5:2.5);if(mine)rr(12,y+4,336,this.LH-14,9,c);
   if(this.ph==="pick"){put(im,44,y+28,50,Math.sin(this.z*5+i)*.06);txt(x.name,80,y+18,20,INK,null,"left");txt(x.say,80,y+40,15,"#4b456b",null,"left",262);return}
   txt(x.name,16,y+12,14,"#1d1836b0",null,"left");
   const want=40+(vals[i]-lo)/sp*232;this.x[i]=this.x[i]===undefined?40:this.x[i]+(want-this.x[i])*.18;
   const jump=Math.abs(Math.sin(this.z*13+i*1.3))*6+(mine?this.hop*22:0);fillBox(16,y+47,326,2,"#1d183626");
   put(im,this.x[i],y+31-jump,46,Math.sin(this.z*13+i)*.08);if(mine)txt("나",this.x[i],y+4-jump,17,"#ffe27a");
   txt(num(vals[i]),344,y+28,18,INK,null,"right")});
  if(this.ph==="pick"){txt("누구한테 100만원 태울래?",180,36,25,"#ffe27a",INK,"center",340);txt("과거 기록이에요. 앞으로도 그렇다는 뜻은 아니에요",180,542,14,"#4b456b",null)}
  else{txt(num(this.won)+"만원",16,34,36,this.won>=100?"#ffe27a":"#9be7ff",INK,"left");txt(`${Math.min(3,1+this.d/250|0)}년 차`,344,34,22,"#fff",INK,"right");
   txt(this.left?`다른 코롱이를 누르면 갈아타기 (${this.left}번, 수수료 1%)`:"이제 못 갈아타요. 기도하세요",180,545,17,"#fff",INK,"center",340)}},
 board(){
  txt(`${this.when(0)}부터 3년이었어!`,180,40,25,"#ffe27a",INK,"center",340);txt(`내 돈 ${num(this.won)}만원`,180,84,34,"#fff");
  txt("마지막 금액",252,124,13,"#4b456b",null,"right");txt("제일 많이 빠졌을 때",346,124,13,"#4b456b",null,"right",92);
  this.list.forEach((o,k)=>{const y=138+k*62,[im,c]=this.LOOK[this.id(o.i)];box(8,y,344,55,12,c,o.i===this.me?5:2.5);txt(k+1,24,y+28,20,INK,null);put(im,58,y+28,40);txt(o.n,84,y+28,17,INK,null,"left",108);txt(num(o.v)+"만",252,y+28,18,INK,null,"right");txt("-"+Math.round(o.w*100)+"%",342,y+28,18,o.w>.35?"#d4234b":"#4b456b",null,"right")});
  txt("탭하면 끝. 세금과 배당은 뺀 단순 계산",180,545,16,"#4b456b",null)}};
