// 25. 인형 뽑기: 끌어서 조준, 놓으면 집게가 내려간다. 규칙은 claw.js
let PLUSH={};try{PLUSH=JSON.parse(localStorage.getItem("kolong-claw-v1"))||{}}catch{}
// 인형 옷 열두 벌. 얼굴은 늘 코롱이
function plush(k,x,y,r,a=0){
 const f=CLAW.LIST[k],O=()=>{cx.strokeStyle=INK;cx.lineWidth=Math.max(3,48/r);cx.lineJoin="round";cx.stroke()},C=(X,Y,R,c)=>{cx.beginPath();cx.arc(X,Y,R,0,7);cx.fillStyle=c;cx.fill()};cx.save();cx.translate(x,y);cx.rotate(a);const s=r/30;cx.scale(s,s);cx.lineWidth=3;
 const body=(c=f.c)=>{C(0,0,29,c);O();cx.save();cx.beginPath();cx.arc(0,0,28,0,7);cx.clip()},end=()=>cx.restore();
 if(k==="bee"){for(const d of[-1,1]){cx.beginPath();cx.ellipse(d*27,-10,13,9,d*-.5,0,7);cx.fillStyle="#e6f6ff";cx.fill();O()}cx.beginPath();cx.moveTo(-8,-26);cx.lineTo(-14,-38);cx.moveTo(8,-26);cx.lineTo(14,-38);O();C(-14,-38,4,INK);C(14,-38,4,INK)}
 if(k==="bread"){cx.beginPath();cx.moveTo(20,-4);cx.lineTo(43,-20);cx.lineTo(38,0);cx.lineTo(43,20);cx.lineTo(20,8);cx.closePath();cx.fillStyle=f.c;cx.fill();O()}
 if(k==="shark"){cx.beginPath();cx.moveTo(-12,-24);cx.quadraticCurveTo(-2,-46,12,-44);cx.quadraticCurveTo(6,-34,14,-23);cx.closePath();cx.fillStyle="#5f88ad";cx.fill();O()}
 if(k==="octo")for(const X of[-21,-7,7,21]){C(X,25,8.5,f.c);O()}
 if(k==="star"){cx.beginPath();for(let i=0;i<10;i++){const q=i*.6283-1.5708,R=i%2?24:38;cx.lineTo(Math.cos(q)*R,Math.sin(q)*R)}cx.closePath();cx.fillStyle=f.c;cx.fill();O();cx.save()}
 else if(k==="ghost"){cx.beginPath();cx.arc(0,-2,28,3.14,0);cx.lineTo(28,26);for(let i=0;i<4;i++)cx.quadraticCurveTo(28-i*14-3.5,i%2?20:36,28-(i+1)*14,26);cx.closePath();cx.fillStyle=f.c;cx.fill();O();cx.save()}
 else body();
 if(k==="berry")for(const[X,Y]of[[-20,-8],[20,-8],[-15,18],[0,23],[16,17],[-9,-21],[10,-20]]){cx.beginPath();cx.ellipse(X,Y,1.8,3,0,0,7);cx.fillStyle="#ffe9a0";cx.fill()}
 if(k==="tang"){cx.globalAlpha=.35;for(const[X,Y]of[[-19,10],[18,14],[4,22],[-9,20],[21,-4]])C(X,Y,2,"#b55a00");cx.globalAlpha=1}
 if(k==="egg"){cx.beginPath();cx.moveTo(-32,12);for(let i=0;i<8;i++)cx.lineTo(-28+i*8,i%2?8:17);cx.lineTo(34,40);cx.lineTo(-34,40);cx.fillStyle="#ffd89a";cx.fill();O()}
 if(k==="bread"){cx.strokeStyle="#a9642a";cx.lineWidth=2.4;for(const[X,Y]of[[-22,16],[-8,22],[8,22],[21,15]]){cx.beginPath();cx.arc(X,Y,7,0,3.14);cx.stroke()}}
 if(k==="bee")for(const Y of[-25,13,25])fillBox(-30,Y-3.5,60,7,INK);
 if(k==="sushi"){cx.fillStyle="#ff9466";cx.beginPath();cx.roundRect(-32,-32,64,21,8);cx.fill();O();cx.strokeStyle="#ffd9c6";cx.lineWidth=3;for(const X of[-18,-4,10,24]){cx.beginPath();cx.moveTo(X,-30);cx.lineTo(X-7,-14);cx.stroke()}fillBox(-5,-34,10,68,"#24402f")}
 if(k==="shark"){fillBox(-30,15,60,20,"#eaf3fa");cx.fillStyle="#fff";cx.strokeStyle=INK;cx.lineWidth=1.8;for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(-21+i*7,15);cx.lineTo(-17.5+i*7,22);cx.lineTo(-14+i*7,15);cx.closePath();cx.fill();cx.stroke()}}
 if(k==="octo")for(const[X,Y]of[[-19,-13],[18,-16],[21,6],[-22,7]])C(X,Y,3.4,"#ffb2c6");
 if(k==="melon"){cx.strokeStyle="#1f7a3d";cx.lineWidth=6;for(const X of[-24,-9,9,24]){cx.beginPath();cx.moveTo(X,-32);cx.quadraticCurveTo(X*1.35+4,-10,X,0);cx.quadraticCurveTo(X*1.35-4,14,X,32);cx.stroke()}}
 if(k==="gold"){const g=cx.createLinearGradient(-24,-24,24,24);g.addColorStop(0,"#fff3b0");g.addColorStop(.5,"#ffc928");g.addColorStop(1,"#c98500");C(0,0,30,g)}
 end();if(k!=="star"&&k!=="ghost"){cx.beginPath();cx.arc(0,0,29,0,7);O()}
 if(k==="berry"){cx.beginPath();for(let i=0;i<=8;i++)cx.lineTo(-18+i*4.5,i%2?-21:-35+Math.abs(i-4)*1.5);cx.lineTo(0,-19);cx.closePath();cx.fillStyle="#4fae58";cx.fill();O()}
 if(k==="tang"){cx.beginPath();cx.ellipse(9,-32,10,5,-.4,0,7);cx.fillStyle="#4fae58";cx.fill();O()}
 if(k==="gold"){cx.beginPath();cx.moveTo(-15,-24);cx.lineTo(-18,-42);cx.lineTo(-7,-33);cx.lineTo(0,-46);cx.lineTo(7,-33);cx.lineTo(18,-42);cx.lineTo(15,-24);cx.closePath();cx.fillStyle="#ff5d6c";cx.fill();O()}
 put("head",0,3,k==="star"?34:40);cx.restore()}
GAMES.claw={sub:"가다가 꼭 떨어진다",name:"인형 뽑기",how:"끌어서 조준, 놓으면 집게가 내려가요",unit:"원",img:"curious",col:"#ffc9de",
 init(){this.s=0;this.n=0;this.tr=CLAW.TRIES;this.used=0;this.z=0;this.X=210;this.to=210;this.v=0;this.th=0;this.w=0;this.Y=150;this.ph="aim";this.t=0;this.hand=[];this.ds=CLAW.deal(Math.random).map((k,i)=>({k,r:CLAW.LIST[k].r,x:130+i%5*42+rnd(-4,4),y:150-Math.floor(i/5)*74,vx:0,vy:0,a:rnd(-.5,.5)}));for(let i=0;i<150;i++)CLAW.settle(this.ds,1/60);this.won=null;this.fall=[];this.face="curious";this.ft=0;this.grip=0;this.drag=false},
 feel(f,t){this.face=f;this.ft=t},
 down(x){if(this.ph==="won"){if(this.t>.55)this.back();return}if(this.ph!=="aim"||this.tr<=0)return;this.drag=true;this.to=clamp(x,112,322);snd("tick",.8)},
 move(x){if(this.drag)this.to=clamp(x,112,322)},
 up(){if(!this.drag)return;this.drag=false;this.ph="go";this.t=0},
 hook(){return this.X+Math.sin(this.th)*58},
 back(){this.won=null;if(!this.ds.length||this.tr<=0){this.ph="end";this.t=0}else{this.ph="home";this.t=0}},
 take(){const x=this.gx,g=CLAW.grab(this.ds,x);this.hand=g.map(o=>({...o,dx:o.d.x-x,left:CLAW.hang(o.q,Math.random)}));const ds=new Set(g.map(o=>o.d));this.ds=this.ds.filter(d=>!ds.has(d));this.ph="shut";this.t=0;snd("clang",.9);if(!g.length){pop("허공을 잡았다",x,this.Y-30,24,"#cfe0ff");this.feel("mung",1)}else if(g.length>1)pop("두 마리 걸렸다!",180,230,32,"#ffe27a");else if(g[0].q>=CLAW.FIRM)pop("꽉!",x,this.Y-34,36,"#8df0b2");else pop(g[0].q>.55?"살짝 걸렸다":"귀만 잡았다",x,this.Y-34,24,"#ffd0a0")},
 slip(o){this.hand=this.hand.filter(h=>h!==o);const x=this.hook()+o.dx*.7;o.d.x=x;o.d.y=this.Y+30;o.d.vx=this.v*.5;o.d.vy=0;if(x<CLAW.L){this.fall.push(o.d)}else{o.d.x=Math.max(CLAW.L+o.d.r,x);this.ds.push(o.d);pop(any(["아아아!","아깝다!","거의 다 왔는데","집게가 힘이 없네"]),180,236,30,"#ffb0bd");snd("down",1.5);shake(8);this.feel("sulky",1.2);navigator.vibrate?.([15,30,15])}},
 win(d){const f=CLAW.LIST[d.k],fresh=!PLUSH[d.k];this.s+=f.p;this.n++;this.tr++;PLUSH[d.k]=(PLUSH[d.k]||0)+1;try{localStorage.setItem("kolong-claw-v1",JSON.stringify(PLUSH))}catch{}this.won={k:d.k,fresh};this.ph="won";this.t=0;this.hand=[];this.feel("love",2);burst(180,290,d.k==="gold"?60:30,[f.c,"#fff","#ffe27a"],520);flash=d.k==="gold"?1:.5;snd("up",d.k==="gold"?1.5:1.15);snd("pop",.8);navigator.vibrate?.(d.k==="gold"?[30,30,80]:25)},
 tick(dt){
  this.z+=dt;this.t+=dt;if((this.ft-=dt)<=0)this.face="curious";CLAW.settle(this.ds,1/60);
  // 위쪽 레일에서 움직이고, 움직인 만큼 흔들린다
  const px=this.v,go=to=>{const d=to-this.X,m=250;this.v+=clamp(clamp(d*7,-m,m)-this.v,-1500*dt,1500*dt);this.X+=this.v*dt;return Math.abs(d)<2&&Math.abs(this.v)<12};let there=false;
  if(this.ph==="aim"||this.ph==="go")there=go(this.to);else if(this.ph==="carry")there=go(CLAW.CHUTE);else if(this.ph==="home")there=go(210);else this.v*=.8;
  const ax=(this.v-px)/Math.max(dt,1e-6);this.w+=(-ax*.012-this.th*70-this.w*6)*dt;this.th=clamp(this.th+this.w*dt,-.6,.6);
  if(this.ph==="go"&&there){this.ph="drop";this.t=0;this.tr--;this.used++;this.gx=this.hook();const g=CLAW.grab(this.ds,this.gx);this.hy=g.length?Math.min(...g.map(o=>o.d.y))-20:CLAW.FLOOR-44;snd("down",2)}
  else if(this.ph==="drop"){this.Y=Math.min(this.hy,this.Y+430*dt);if(this.Y>=this.hy)this.take()}
  else if(this.ph==="shut"&&this.t>.28){this.ph="lift";this.t=0}
  else if(this.ph==="lift"){this.Y=Math.max(150,this.Y-250*dt);if(this.Y<=150){if(this.hand.length)this.ph="carry";else this.back()}}
  else if(this.ph==="carry"){if(!this.hand.length)this.back();else if(there){for(const o of this.hand)this.fall.push(Object.assign(o.d,{x:this.X+o.dx*.5,y:this.Y+30,vy:0,vx:0}));this.hand=[];this.ph="open";this.t=0;snd("clang",1.3)}}
  else if(this.ph==="open"){if(!this.fall.length&&this.t>.1)this.back()}
  else if(this.ph==="home"&&(there||this.t>.5)){this.ph="aim";this.to=this.X;if(!this.drag)this.t=0}
  else if(this.ph==="won"&&this.t>1.7)this.back();
  else if(this.ph==="end"&&this.t>.35&&!this.fall.length){finish(this.s,CLAW.line(this.s,this.n,this.used*1000)+`. 도감 ${CLAW.KEYS.filter(k=>PLUSH[k]).length}/${CLAW.KEYS.length}`,this.n>=3?"hearts":this.n?"love":"mung",.05);return}
  if(this.ph==="shut"||this.ph==="lift"||this.ph==="carry")for(const o of[...this.hand])if((o.left-=this.ph==="shut"?0:dt)<=0)this.slip(o);
  for(const d of[...this.fall]){d.vy+=1500*dt;d.y+=d.vy*dt;d.x+=(CLAW.CHUTE-d.x)*Math.min(1,dt*12);d.a+=dt*5;if(d.y>560){this.fall=this.fall.filter(o=>o!==d);this.win(d)}}},
 arm(){
  const hold=this.ph==="shut"?1-Math.min(1,this.t*7):this.ph==="lift"||this.ph==="carry"?(this.hand.length?.1:0):1,x=this.X,up=this.ph==="drop"||this.ph==="shut"||this.ph==="lift"&&this.Y>152,tx=up?(this.gx??x):this.hook();cx.lineCap="round";
  rr(x-24,100,48,20,7,"#ff7fa8");cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();cx.strokeStyle=INK;cx.lineWidth=7;cx.beginPath();cx.moveTo(x,120);cx.lineTo(tx,this.Y-16);cx.stroke();cx.strokeStyle="#c8cfe4";cx.lineWidth=3;cx.stroke();
  for(const o of this.hand){const sag=Math.min(1,Math.max(0,1-o.left/1.1))*9,wob=o.q<CLAW.FIRM?Math.sin(this.z*22)*.16*(1.2-Math.min(1,o.left)):0;plush(o.d.k,tx+o.dx*.7,this.Y+22+sag,o.d.r,o.d.a*.4+this.th*1.5+wob+o.dx*.012)}
  cx.save();cx.translate(tx,this.Y);cx.rotate(this.th*(up?.2:1));const a=14+hold*17;const prong=d=>{cx.beginPath();cx.moveTo(d*8,0);cx.quadraticCurveTo(d*(a+20),12,d*(a+10),34);cx.lineTo(d*(a+1),44)};for(const d of[-1,1]){cx.strokeStyle=INK;cx.lineWidth=11;prong(d);cx.stroke();cx.strokeStyle="#e9edf8";cx.lineWidth=5.5;prong(d);cx.stroke()}ball(0,-6,15,"#ffd23e",4);cx.restore()},
 draw(){
  bg("claw",()=>{fillBox(-20,-20,400,640,"#ff8fb5");for(let i=0;i<12;i++)ball(14+i*30.2,94,5,i%2?"#ffe27a":"#fff",2,false);rr(16,104,328,396,16,INK);cx.save();cx.beginPath();cx.roundRect(20,108,320,388,13);cx.clip();fillBox(20,108,320,388,lg(108,496,"#7b6bd8","#b9a7ff"));cx.globalAlpha=.16;for(let y=0;y<6;y++)for(let x=0;x<7;x++)put("head",44+x*50+(y%2)*25,150+y*62,24);cx.globalAlpha=1;fillBox(20,112,320,9,"#4b3f93");fillBox(20,430,72,70,"#2a2350");cx.restore();fillBox(-20,500,400,120,"#e0457f");fillBox(-20,500,400,5,INK);rr(22,516,72,66,10,INK);rr(28,522,60,54,7,"#3a2030");txt("나오는 곳",58,591,11,"#fff",null)});
  for(const d of this.ds)plush(d.k,d.x,d.y,d.r,d.a);for(const d of this.fall)if(d.y<500)plush(d.k,d.x,d.y,d.r,d.a);
  // 낙하구 칸막이와 유리
  rr(88,404,10,92,4,"#ffffffb8");cx.strokeStyle=INK;cx.lineWidth=2;cx.stroke();
  if(this.ph==="aim"&&this.tr>0){const x=this.hook();cx.strokeStyle="#ffffffa0";cx.lineWidth=3;cx.setLineDash([3,10]);cx.beginPath();cx.moveTo(x,208);cx.lineTo(x,486);cx.stroke();cx.setLineDash([])}
  this.arm();cx.globalAlpha=.16;cx.fillStyle="#fff";cx.beginPath();cx.moveTo(250,110);cx.lineTo(300,110);cx.lineTo(150,494);cx.lineTo(100,494);cx.fill();cx.globalAlpha=1;
  for(const d of this.fall)if(d.y>=500)plush(d.k,58,Math.min(d.y,552),d.r*.8,d.a);
  // 조작판
  const q=clamp((this.to-210)/110,-1,1);oval(150,560,30,11,"#1d183640");cx.strokeStyle=INK;cx.lineWidth=12;cx.lineCap="round";cx.beginPath();cx.moveTo(150,558);cx.lineTo(150+q*13,532);cx.stroke();ball(150+q*15,526,14,"#ffd23e",3);ball(212,556,19,this.ph==="aim"?"#ff3d55":"#9c2440",4);txt(this.ph==="aim"?"끌고 놓기":"제발...",182,590,12,"#fff",null);const b=IMG[this.face];put(this.face,300,540-(this.face==="love"?Math.abs(Math.sin(this.z*11))*9:0),88*(b.naturalWidth>b.naturalHeight?1:.86));
  if(this.won){const p=Math.min(1,this.t*5),k=this.won.k,f=CLAW.LIST[k];cx.fillStyle="#1d1836a8";cx.fillRect(-20,84,400,540);cx.save();cx.translate(180,300);cx.rotate(this.z*.5);cx.fillStyle="#ffe27a40";for(let i=0;i<10;i++){cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,320,i*.628,i*.628+.3);cx.fill()}cx.restore();plush(k,180,300,84*(p<1?.4+p*.75:1+Math.sin(this.z*6)*.03),Math.sin(this.z*4)*.1);txt(f.n,180,426,36,"#fff");txt("+"+CLAW.won(f.p),180,464,24,"#ffe27a");if(this.won.fresh){cx.save();cx.translate(262,206);cx.rotate(.16);box(-46,-18,92,36,18,"#ff5d6c",4);txt("처음!",0,0,20,"#fff",null);cx.restore()}txt("한 번 더 공짜",180,496,17,"#8df0b2")}
  // 위쪽: 남은 동전과 도감
  fillBox(-20,-20,400,106,"#1d1836");txt(CLAW.won(this.s),18,26,27,"#ffe27a",null,"left",170);txt("남은 횟수",250,26,14,"#cfcbe6",null,"right");for(let i=0;i<Math.min(6,this.tr);i++)ball(268+i*14,26,8,"#ffc928",2.5,false);if(this.tr>6)txt("+"+(this.tr-6),352,26,12,"#fff",null,"center");if(!this.tr)txt("0",268,26,17,"#fff",null);
  CLAW.KEYS.forEach((k,i)=>{const x=24+i*28.4;if(PLUSH[k])plush(k,x,64,11);else{ball(x,64,10,"#3b3466",0,false);txt("?",x,64.5,12,"#8b86a8",null)}})}};
