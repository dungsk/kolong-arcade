// 4. 던지기
GAMES.fling={sp:1.2,sub:"당겼다 놓으면 우주까지",name:"코롱이 던지기",how:"뒤로 쭉 당겼다 놓기. 날 때 누르면 방귀!",unit:"m",img:"walk",col:"#9be8c3",
 UP:[["새총","p"],["방귀","f"],["미끌","s"]],sv:{c:0,p:0,f:0,s:0},
 cost(k){return Math.round((k==="f"?150:100)*Math.pow(1.7,this.sv[k])/10)*10},full(k){return this.sv[k]>=(k==="f"?4:8)},
 save(){try{localStorage.setItem("kolong-fling-v1",JSON.stringify(this.sv))}catch{}},
 buy(i){const k=this.UP[i][1],c=this.cost(k);if(this.full(k))return pop("이미 최고!",180,470,28);if(this.sv.c<c){snd("warn");return pop("뼈다귀 부족!",180,470,28,"#ff9fb8")}this.sv.c-=c;this.sv[k]++;this.f=3+this.sv.f;this.save();snd("up");flash=.4;pop(this.UP[i][0]+" 강화!!",180,470,38,"#ffe27a")},
 pw(){return 8.4*(1+this.sv.p*.1)},
 init(){this.p={x:100,y:430,vx:0,vy:0,a:0};this.go=false;this.drag=null;this.it=[];this.nx=620;this.f=3+this.sv.f;this.far=0;this.slow=0;this.cam=0;this.cy=0;this.puff=[];this.tr=[]},
 down(x,y){
  if(!this.go){if(y>522)this.buy(clamp((x-8)/116|0,0,2));else this.drag=[x,y];return}if(this.f<1)return;
  this.f--;const p=this.p;p.vx+=190;p.vy=Math.min(p.vy,0)-430;this.slow=0;snd("fart",rnd(.8,1.3));shake(5);
  for(let i=0;i<9;i++)this.puff.push({x:p.x-22+rnd(-9,9),y:p.y+rnd(-5,14),r:rnd(9,20),t:1});
  pop(any(["뿡!","뿌웅~","빡!","부왁!"]),130,clamp(p.y-this.cy-50,130,500),40,"#d8f27a")},
 move(x,y){if(this.drag&&!this.go)this.drag=[x,y]},
 aim(){const[x,y]=this.drag||[100,430],dx=100-x,dy=430-y,d=Math.hypot(dx,dy)||1,m=Math.min(d,120);return[dx/d*m,dy/d*m,m]},
 up(){
  if(this.go||!this.drag)return;const[dx,dy,m]=this.aim();this.drag=null;if(m<25||dx<10)return;
  const p=this.p;p.x-=dx;p.y=Math.min(472,p.y-dy);p.vx=dx*this.pw();p.vy=dy*this.pw();this.go=true;snd("boing");pop("으아아악!!",180,200,44,"#ffe27a")},
 hit(o){
  const p=this.p,s=(a,c)=>pop(a,130,350,40,c);o.u=1;this.slow=0;
  if(o.k==="tr"){p.vy=-clamp(Math.abs(p.vy)*1.08,560,1050);p.vx*=1.02;snd("boing",1.3);s("띠용~","#8ff0b0")}
  if(o.k==="cat"){p.vy=-640;p.vx+=300;snd("crash");shake(12);s("냥펀치!!","#ffb08a")}
  if(o.k==="rk"){p.vy=-520;p.vx+=620;snd("up",.6);shake(16);flash=.7;s("슈우웅!!","#ff8fb1")}
  if(o.k==="bed"){p.vy=-90;p.vx*=.3;snd("down",1.6);s("포근…","#c9d1ff")}},
 tick(dt){
  if(!this.go)return;dt*=1.7;const p=this.p;p.vy+=900*dt;p.vx=Math.min(p.vx,2400);p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.vx*dt*.011;this.tr.push([p.x,p.y]);if(this.tr.length>13)this.tr.shift();
  while(this.nx<p.x+1300){this.it.push({x:this.nx,k:any(["tr","tr","cat","cat","bed","rk"])});this.nx+=rnd(150,290)+Math.min(350,p.x*.012)}
  this.it=this.it.filter(o=>o.x>p.x-400);
  if(p.y>=472){
   p.y=472;const o=this.it.find(o=>!o.u&&Math.abs(o.x-p.x)<44);
   if(o)this.hit(o);
   else if(p.vy>130){snd("boing",.7);p.vy*=-.55;p.vx*=.8+this.sv.s*.012;burst(p.x-this.cam,480,5,["#fff","#7fd08a"],120)}
   else{p.vy=0;p.vx*=Math.pow(.05,dt)}}
  this.far=Math.max(this.far,(p.x-100)/30);for(const q of this.puff){q.t-=dt*1.4;q.r+=dt*22}this.puff=this.puff.filter(q=>q.t>0);
  this.cam=Math.max(0,p.x-120);this.cy=Math.min(0,p.y-190);
  if(p.y>=471&&Math.abs(p.vx)<70){this.slow+=dt;if(this.slow>.25){const m=this.far;this.sv.c+=Math.round(m);this.save();pop("뼈다귀 +"+num(m),180,250,36,"#ffe27a");finish(m,m>=600?"대기권에서 연락이 왔다":m>=250?"옆 나라에서 발견됐다":m>=100?"옆 동네 마트에 떨어졌다":"코앞에 떨어졌다",m>=250?"hearts":"lying",.6)}}else this.slow=0},
 item(o){
  const x=o.x-this.cam,y=500-this.cy;if(x<-80||x>W+80)return;cx.save();cx.translate(x,y);
  if(o.k==="tr"){box(-38,-20,76,11,5,"#4fd08a");cx.strokeStyle=INK;cx.lineWidth=5;cx.beginPath();cx.moveTo(-28,-9);cx.lineTo(-18,0);cx.moveTo(28,-9);cx.lineTo(18,0);cx.stroke()}
  if(o.k==="bed"){box(-42,-20,84,20,8,"#c9d1ff");box(-40,-29,28,15,7,"#fff")}
  if(o.k==="rk"){cx.rotate(.5);box(-13,-52,26,48,13,"#ff6f91");ball(0,-35,6,"#fff",3);cx.fillStyle="#ffd84d";cx.fillRect(-7,-4,14,11)}
  if(o.k==="cat"){
   box(-19,-26,38,26,12,"#ffab5e");cx.fillStyle="#ffab5e";cx.lineWidth=4;cx.strokeStyle=INK;
   for(const s of[-1,1]){cx.beginPath();cx.moveTo(s*21,-44);cx.lineTo(s*20,-63);cx.lineTo(s*5,-52);cx.fill();cx.stroke()}
   ball(0,-40,21,"#ffab5e");ball(-8,-42,3,INK,0);ball(8,-42,3,INK,0);ball(26,-30,11,"#e3243b")}
  cx.restore()},
 draw(){
  const c=this.cam,cy=this.cy,p=this.p,still=this.go&&Math.abs(p.vx)<70&&p.y>470;const sp=clamp(-cy/1500,0,1),mx=(a,b)=>Math.round(a+(b-a)*sp);const hi=`rgb(${mx(88,12)},${mx(184,9)},${mx(255,46)})`,lo=`rgb(${mx(214,48)},${mx(242,32)},${mx(255,110)})`;if(sp)fillBox(-20,-20,W+40,H+40,lg(0,H,hi,lo));else bg("sky",()=>fillBox(-20,-20,W+40,H+40,lg(0,H,hi,lo)));if(sp<.6){cx.globalAlpha=1-sp/.6;ball(292,92-cy*.1,40,"#fff3b055",0);ball(292,92-cy*.1,27,"#ffe27a",0);cx.globalAlpha=1}
  if(sp>.35){cx.globalAlpha=Math.min(1,(sp-.35)*2);for(let i=0;i<36;i++)ball(((i*97-c*.05)%W+W)%W,((i*61-cy*.08)%H+H)%H,1.5+i%3*.6,"#fff",0);cx.globalAlpha=1}
  for(let i=0;i<5;i++){const x=((i*130-c*.25)%650+650)%650-100,y=70+i*47%130-cy*.35;cloud(x,y,.85+i%3*.2,"#ffffffe6")}
  for(let i=0;i<5;i++)ball(((i*170-c*.22)%850+850)%850-160,585-cy*.6,150,"#9fdcc0",0);for(let i=0;i<5;i++)ball(((i*150-c*.5)%750+750)%750-130,545-cy*.7,105,"#8fdc8b",0);for(let i=0;i<6;i++){const x=((i*118-c*.8)%708+708)%708-120,y=500-cy*.9;rr(x-4,y-26,8,30,3,"#a76b3d");ball(x,y-40,21,"#49b56b",0);ball(x-5,y-46,11,"#6fd086",0)}
  if(cy>-200){fillBox(-20,500-cy,W+40,300,lg(500-cy,610-cy,"#62cf7c","#2f9a58"));cx.fillStyle="#8be79a";for(let i=0;i<8;i++){cx.beginPath();cx.roundRect(((i*60-c)%480+480)%480-60,500-cy,32,9,[0,0,9,9]);cx.fill()}}
  for(const o of this.it)this.item(o);
  const x=100-c;
  if(x>-80){
   box(x-9,430-cy,15,72,4,"#9a5b2e");const[dx,dy]=this.go?[0,0]:this.aim(),px=x-dx,py=Math.min(472,430-dy);
   cx.strokeStyle="#b3122b";cx.lineWidth=8;cx.beginPath();cx.moveTo(x-12,430-cy);cx.lineTo(this.go?x:px,(this.go?440:py)-cy);cx.lineTo(x+12,430-cy);cx.stroke();
   if(!this.go){
    if(this.drag)for(let i=1;i<9;i++){const t=i*.07;ball(px+dx*this.pw()*t,py+dy*this.pw()*t+450*t*t,5-i*.4,"#fff",2)}
    put(this.drag?"surprised":"main",px,py-8,76);txt(this.drag?"놔!!!":"뒤로 쭉 당겨!",180,150,38,"#ffe27a");
    txt("뼈다귀 "+num(this.sv.c),180,40,28,"#ffe27a");
    if(!this.drag)this.UP.forEach(([n,k],i)=>{const f=this.full(k),ok=!f&&this.sv.c>=this.cost(k);box(8+i*116,526,112,62,12,ok?"#ffe27a":"#e9edf5");txt(`${n} Lv.${this.sv[k]+1}`,64+i*116,546,19,INK,null);txt(f?"최고":num(this.cost(k))+"개로 강화",64+i*116,571,14,INK,null)})}}
  for(const q of this.puff){cx.globalAlpha=q.t*.7;ball(q.x-c,q.y-cy,q.r,"#cbe86b",0);cx.globalAlpha=1}
  if(!this.go)return;
  this.tr.forEach(([x,y],i)=>{cx.globalAlpha=i/this.tr.length*.4;ball(x-c,y-cy,6+i*1.7,"#fff",0)});cx.globalAlpha=1;
  if(p.vx>900){cx.strokeStyle="#ffffff8c";cx.lineWidth=3;cx.beginPath();for(let i=0;i<9;i++){const x=rnd(0,W),y=rnd(40,480);cx.moveTo(x,y);cx.lineTo(x-p.vx*.05,y-p.vy*.05)}cx.stroke()}
  if(p.y>250)shade(p.x-c,502-cy,70);
  put(still?"lying":p.vy<0?"surprised":"head",p.x-c,p.y-cy-4,still?110:74,still?0:p.a);
  txt(num(this.far)+"m",180,40,44);txt("방귀 "+"●".repeat(this.f)+"○".repeat(3+this.sv.f-this.f),180,82,21,"#d8f27a");if(p.y<60)txt(`높이 ${num((472-p.y)/30)}m`,180,112,18)}};

try{Object.assign(GAMES.fling.sv,JSON.parse(localStorage.getItem("kolong-fling-v1")))}catch{}

// 5. 주식 맞추기. 캔들은 실제 코스피 일봉(kospi.js), 돈은 가짜다.
GAMES.stock={sp:1.25,sub:"진짜 코스피 맞추기",name:"어깨 걸어~",how:"실제 코스피 캔들! 5일 뒤 오를까 내릴까?",unit:"만 원",img:"curious",col:"#ffe27a",
 N:30,F:5,
 UP:["무조건 오른다!","지금이 바닥이야!","나 어제 샀어!","대출 받았다!"],DN:["난 다 팔았다!","이제 끝났어!","더 떨어진다!","도망쳐!"],
 ST:[["발톱",.1],["어깨",.5],["영혼",1]],
 init(){this.m=100;this.r=0;this.k=1;this.st=0;this.lost=[];this.deal()},
 deal(){
  this.r++;this.rise=Math.random()<.5;let i,c;
  do{i=this.N-1+(Math.random()*(KOSPI.length-this.N-this.F+1)|0);c=KOSPI[i+this.F][4]/KOSPI[i][4]-1}while(Math.abs(c)<.01||c>0!==this.rise);
  this.i=i;this.c=c;this.bars=KOSPI.slice(i-this.N+1,i+this.F+1);const kim=Math.random()<.3?this.rise:!this.rise;this.hint=!kim;this.say=any(kim?this.UP:this.DN);this.ph="pick";this.t=0;this.n=this.N},
 day(d){const s=String(d);return s.slice(0,4)+"."+s.slice(4,6)+"."+s.slice(6)},
 down(x,y){
  if(this.ph==="pick"){
   if(y>398&&y<460){this.k=clamp((x-12)/114|0,0,2);snd("tick")}
   if(y>470&&y<564){this.bet=x<180;this.stake=Math.max(1,Math.round(this.m*this.ST[this.k][1]));this.ph="run";this.t=0;pop(this.ST[this.k][0]+(this.k===2?" 걸어!!!":" 걸어~"),180,440,48,"#ffe27a");snd("up",.8);shake(6)}}
  else if(this.ph==="done"&&this.t>.3)this.next()},
 next(){if(this.r>=8)finish(this.m,this.m>=800?"개껌 재벌이 됐다":this.m>=100?"본전은 건졌다. 이만하면 천재":"김부장과 같이 물렸다",this.m>=100?"hearts":"sulky",.1);else this.deal()},
 tick(dt){
  this.t+=dt;if(this.ph==="done"&&this.t>1.15)return this.next();if(this.ph!=="run")return;
  const n=this.N+Math.min(this.F,this.t/.15|0);if(n>this.n){this.n=n;const b=this.bars[n-1],g=b[4]>=b[1];snd("pop",.7+(n-this.N)*.16);shake(3+(n-this.N)*1.5);const[x,y]=this.pt(n-1,b[4]);burst(x,y,8,[g?"#ff5d6c":"#4d8dff","#fff"],200)}
  if(this.t<(this.F+1)*.15)return;
  const w=this.win=this.bet===this.rise;this.ph="done";this.t=0;pops=[];
  if(w){this.st++;this.gain=Math.round(this.stake*(1+Math.min(4,this.st-1)*.25));this.m+=this.gain;flash=.6;burst(180,240,50,["#ffe27a","#fff","#ff8fb1"],470);snd("up",1+this.st*.08);pop(this.st>1?this.st+"연승!!! 보너스":any(["떡상!!!","가즈아!!!","나는 천재다"]),180,318,44,"#ffe27a")}
  else{this.st=0;this.gain=-this.stake;this.m-=this.stake;shake(18);snd("down");snd("crash",.6);const n=this.ST[this.k][0];if(!this.lost.includes(n))this.lost.push(n);pop(any(["떡락…","내 "+n+"!!!","존버할걸"]),180,318,44,"#9cc4ff")}
  if(this.m<1)finish(0,this.k===2?"영혼까지 털렸다":"발톱까지 다 압류됐다","sulky",.9)},
 // 아직 안 나온 캔들로 눈금이 바뀌면 답이 새므로 보이는 캔들만으로 눈금을 잡는다
 pt(i,v){const b=this.bars.slice(0,this.n),lo=Math.min(...b.map(q=>q[3])),hi=Math.max(...b.map(q=>q[2]));return[22+i*9.3,342-(v-lo)/(hi-lo||1)*196]},
 draw(){
  const ph=this.ph;bg("stock",()=>{fillBox(-20,-20,W+40,H+40,lg(0,H,"#171a3d","#2c2766"));const g=cx.createRadialGradient(180,470,10,180,470,260);g.addColorStop(0,"#6a5cff40");g.addColorStop(1,"#6a5cff00");fillBox(-20,200,W+40,420,g)});txt(num(this.m)+"만 원",16,30,32,"#ffe27a",INK,"left");if(this.st>1)txt(this.st+"연승",292,30,21,"#ff8fb1",INK,"right");txt(`${this.r}/8`,344,30,24,"#fff",INK,"right");
  box(12,54,336,44,12,"#fff");txt(`김부장: “${this.say}”`,180,77,21,INK,null);rr(12,106,336,250,14,"#0e1130");cx.strokeStyle="#ffffff12";cx.lineWidth=1;cx.beginPath();for(let y=150;y<350;y+=40){cx.moveTo(18,y);cx.lineTo(342,y)}for(let x=60;x<340;x+=47){cx.moveTo(x,110);cx.lineTo(x,352)}cx.stroke();
  cx.fillStyle="#ffffff14";cx.fillRect(22+this.N*9.3-5,110,this.F*9.3,242);if(ph==="pick")txt("?",22+(this.N+2)*9.3,230,40,"#ffe27a");
  for(let i=0;i<this.n;i++){const b=this.bars[i],up=b[4]>=b[1],c=up?"#ff5d6c":"#4d8dff",[x,h]=this.pt(i,b[2]),l=this.pt(i,b[3])[1],o=this.pt(i,b[1])[1],e=this.pt(i,b[4])[1];
   cx.strokeStyle=cx.fillStyle=c;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x,h);cx.lineTo(x,l);cx.stroke();rr(x-3.5,Math.min(o,e),7,Math.max(1.8,Math.abs(o-e)),1.5,c)}
  const b0=this.bars[this.N-1][4],y0=this.pt(0,b0)[1];cx.strokeStyle="#ffe27a99";cx.lineWidth=1.5;cx.setLineDash([5,5]);cx.beginPath();cx.moveTo(14,y0);cx.lineTo(346,y0);cx.stroke();cx.setLineDash([]);
  txt("코스피 "+this.bars[this.n-1][4].toLocaleString("ko-KR",{minimumFractionDigits:2}),22,122,17,"#fff",INK,"left");if(ph==="done")txt(this.day(this.bars[this.N-1][0])+"부터 5일",338,122,14,"#ffe27a",INK,"right");
  if(ph==="pick"){
   txt("무엇을 걸까?",180,378,20);
   this.ST.forEach((s,i)=>{const on=i===this.k;box(12+i*114,400,108,56,12,on?"#ffe27a":"#6d5bb5");txt(s[0],66+i*114,418,23,on?INK:"#fff",null);txt("가진 돈의 "+Math.round(s[1]*100)+"%",66+i*114,442,13,on?INK:"#fff",null)});
   box(12,474,162,84,16,"#ff5d6c",5);txt("▲ 올라!",93,516,32);box(186,474,162,84,16,"#4d8dff",5);txt("▼ 내려!",267,516,32)}
  else if(ph==="run"){txt(`${this.ST[this.k][0]} 걸고 ${this.bet?"올라":"내려"}!!!`,180,390,34,this.bet?"#ff8fa0":"#9cc4ff");put("surprised",180+rnd(-3,3),485,120)}
  else{
   txt(`코스피 ${this.c>0?"+":""}${(this.c*100).toFixed(1)}%`,180,380,25,this.c>0?"#ff8fa0":"#9cc4ff");txt((this.gain>0?"+":"-")+num(Math.abs(this.gain))+"만 원",180,416,38,this.win?"#ffe27a":"#9cc4ff");
   cx.globalAlpha=this.m<1?.4:1;put(this.win?"hearts":"sulky",180,500,110);cx.globalAlpha=1;const pos={발톱:[138,548],어깨:[238,512],영혼:[122,468]};
   for(const l of this.lost){const[a,b]=pos[l];cx.save();cx.translate(a,b);cx.rotate(-.18);box(-38,-14,76,28,4,"#e3243b",3);txt(l+" 압류",0,1,15,"#fff",null);cx.restore()}}
  txt("실제 코스피 과거 기록, 돈은 가짜. 투자 조언 아님",180,584,13,"#c9bfff",null)}};
