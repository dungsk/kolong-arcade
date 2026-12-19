// 15. 월급 지키기: 월급날 사방에서 뻗어 오는 손을 앞발로 때린다. 누가 언제 오는지는 pay.js
GAMES.pay={sub:"월급은 스쳐 갈 뿐",name:"월급 지키기",how:"돈 집어 가는 손을 찰싹! 초록 손은 놔두기",unit:"만원",img:"surprised",col:"#ffd9a0",
 X:180,Y:352,RAGE:12,
 init(){this.t=0;this.z=0;this.won=PAY.PAY;this.show=this.won;this.m=PAY.open(Math.random);this.h=[];this.paw=[];this.bill=[];this.c=0;this.rage=0;this.wave=0;this.face="main";this.ft=0;this.hits=0;this.lost={};this.day=0},
 mood(f,t){this.face=f;this.ft=t},
 add(o){
  // 큰 손은 위에서, 나머지는 양옆과 아래에서. 최근에 나온 자리는 피한다
  let x,y,k=0;if(o.hp>1){x=180;y=-60}else do{const s=Math.random();if(s<.4){x=-40;y=rnd(170,520)}else if(s<.8){x=400;y=rnd(170,520)}else{x=rnd(50,310);y=650}}while(++k<9&&this.h.some(h=>!h.big&&Math.hypot(h.ox-x,h.oy-y)<95));
  const d=Math.hypot(this.X-x,this.Y-y);
  this.h.push({...o,ox:x,oy:y,d,p:o.hp>1?.12:0,big:o.hp>1,s:"in",slap:0,hurt:0,wob:rnd(0,6),c:o.good?"#37b26c":o.big||o.hp>1?"#7a3fd0":any(["#3b6fe0","#e8506a","#f08a24","#7d82a8","#b0589a"])});
  if(o.hp>1){snd("warn",.7);shake(6);pop(o.k==="rent"?"집주인 등장!":"지난달의 나 등장!",180,150,32,"#ffe27a");pop("마구 때려!",180,196,26,"#fff")}},
 at(h){const r=h.big?66:52,k=Math.max(0,h.p)*(h.d-r)/h.d;return[h.ox+(this.X-h.ox)*k,h.oy+(this.Y-h.oy)*k]},
 down(x,y){
  let hit=null,bd=1e9;
  for(const h of this.h){if(h.s==="off")continue;const[a,b]=this.at(h),dx=a-h.ox,dy=b-h.oy,q=dx*dx+dy*dy||1,t=clamp(((x-h.ox)*dx+(y-h.oy)*dy)/q,0,1),d=Math.min(Math.hypot(x-a,y-b)-(h.big?58:44),Math.hypot(x-h.ox-dx*t,y-h.oy-dy*t)-(h.big?44:27));if(d<0&&d<bd){bd=d;hit=h}}
  this.paw.push({x,y,t:.2,hit:!!hit});if(!hit){snd("tick",.5);return}
  const h=hit,[a,b]=this.at(h);h.hurt=.16;h.slap++;snd("crash",h.big?1.5:2.2);
  if(h.good){h.s="off";this.c=0;pop("그건 주러 온 손인데!",180,b<240?b+40:b-30,24,"#ff9fb8");snd("down",1.3);this.mood("sulky",.8);return}
  this.hits++;shake(h.big?6:4);burst(a,b,h.big?9:6,["#fff","#ffe27a"],220);
  if(h.big){h.p=Math.max(.12,h.p-(h.k==="card"?.045:.02));if(h.k==="rent"){if(h.slap%4===0)pop("월세 "+PAY.haggle(h.won,h.slap)+"만원!",180,160,26,"#ffe27a")}else if(h.slap>=h.hp){h.s="off";flash=.8;ring(a,b,90);pop("할부 끝!!",180,180,40,"#ffe27a");snd("up",1);this.mood("hearts",1)}return}
  if(h.s==="out"){this.won+=h.won;pop("도로 내놔! +"+h.won,a,b-24,24,"#8df0b2");snd("pop",1.4);this.spill(a,b,3)}else if(this.hits%4===1)pop(any(["찰싹!","안 돼!","어딜!","내 돈이야!","손 치워!"]),clamp(a,70,290),b-30,26,"#fff");
  h.s="off";this.c++;this.rage++;if(this.c%10===0){this.won+=5;pop(`${this.c}번 연속! 보너스 +5`,180,120,28,"#ffe27a");snd("up",1.5)}if(this.rage>=this.RAGE)this.roar()},
 // 열두 번 때리면 코롱이가 폭발해서 손을 전부 쫓아낸다
 roar(){this.rage=0;this.wave=.001;flash=1;shake(14);snd("clang",.6);snd("crash",.7);this.mood("sulky",1.1);pop("내 월급 건드리지 마!!",180,236,36,"#ff5d6c");
  for(const h of this.h)if(!h.good&&!h.big&&h.s!=="off"){if(h.s==="out")this.won+=h.won;h.s="off";const[a,b]=this.at(h);burst(a,b,8,["#ffe27a","#fff","#ff9fb8"],300)}},
 spill(x,y,n){for(let i=0;i<n&&this.bill.length<40;i++)this.bill.push({x,y,vx:(this.X-x)*1.4+rnd(-60,60),vy:rnd(-260,-120),a:rnd(0,6),t:.7})},
 grab(h){
  const n=Math.min(this.won,h.k==="rent"?PAY.haggle(h.won,h.slap):h.won);
  if(h.good){this.won+=h.won;h.s="off";h.gave=1;pop(`${h.n} +${h.won}`,180,250,28,"#8df0b2");snd("up",1.3);this.mood("hearts",.8);return}
  this.won-=n;h.won=n;h.s="out";this.c=0;this.lost[h.n]=(this.lost[h.n]||0)+n;pop(`${h.n} -${n}`,180,h.big?210:262,h.big?42:27,"#ff6b7d");snd("down",h.big?.8:1.6);shake(h.big?14:7);this.mood("surprised",.6);if(h.big)h.s="off",h.took=1;
  if(this.won<=0){this.won=0;snd("down",.6);pop("월급 로그아웃",180,300,44,"#ffe27a");finish(0,`${Math.floor(this.t)+1}일에 통장이 비었다. 라면은 남았다`,"sulky",1.3)}},
 tick(dt){
  this.z+=dt;this.t+=dt;this.ft-=dt;if(this.ft<=0)this.face=this.won<80?"surprised":"main";
  const d=Math.floor(this.t);if(d!==this.day&&d<PAY.DAYS){this.day=d;if(d===PAY.DAYS-3)pop("월급날까지 3일!",180,150,28,"#ffe27a")}
  for(const o of PAY.due(this.m,this.t))this.add(o);
  for(const h of this.h){h.hurt-=dt;
   if(h.s==="in"){h.p+=dt*h.v*(h.big?.62:.56)*(h.big?1:270/h.d);if(h.p>=1){h.p=1;this.grab(h);if(over)return}}
   else h.p-=dt*(h.s==="out"?1.05:h.big?1.5:3.4);
   // 들고 나가는 데 성공하면 그 돈은 끝이다
   if(h.s!=="in"&&h.p<=-.12)h.dead=1}
  this.h=this.h.filter(h=>!h.dead);for(const p of this.paw)p.t-=dt;this.paw=this.paw.filter(p=>p.t>0);
  for(const b of this.bill){b.t-=dt;b.vy+=900*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=dt*7}this.bill=this.bill.filter(b=>b.t>0);
  if(this.wave){this.wave+=dt*2.4;if(this.wave>1)this.wave=0}
  this.show+=(this.won-this.show)*Math.min(1,dt*12);
  if(this.t>=PAY.DAYS){const v=this.won,top=Object.entries(this.lost).sort((a,b)=>b[1]-a[1])[0];pop("월급날 생존!",180,200,44,"#ffe27a");snd("up",.9);burst(180,320,40,["#ffe27a","#8df0b2","#fff"],460);
   finish(v,v>=300?"월급이 늘었다. 이게 되네":v>=220?"통장이 낯설다. 잘못 들어온 돈 같다":v>=120?`제일 많이 가져간 손: ${top[0]}`:`${top[0]}에 ${top[1]}만원. 남은 돈은 컵라면으로`,v>=220?"hearts":v>=120?"love":"lying",1.2)}},
 note(x,y,a,s=1){cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(s,s);rr(-21,-11,42,22,3,INK);rr(-19,-9,38,18,2,"#8fd9a0");rr(-15,-6,30,12,2,"#b9ecc3");oval(0,0,5,5,"#4fae6b");cx.restore()},
 hand(h){
  const[x,y]=this.at(h),b=h.big?1.75:1,a=Math.atan2(this.Y-h.oy,this.X-h.ox),sh=h.hurt>0?Math.sin(h.hurt*90)*7:0,wig=h.s==="in"?Math.sin(this.z*13+h.wob)*.09:0;
  cx.save();cx.translate(x-Math.sin(a)*sh,y+Math.cos(a)*sh);cx.rotate(a+wig);cx.scale(b,b);cx.lineCap="round";
  // 소매와 팔
  cx.strokeStyle=INK;cx.lineWidth=38;cx.beginPath();cx.moveTo(-460,0);cx.lineTo(-34,0);cx.stroke();cx.strokeStyle=h.c;cx.lineWidth=31;cx.stroke();cx.strokeStyle="#ffffff3d";cx.lineWidth=5;cx.beginPath();cx.moveTo(-460,-9);cx.lineTo(-40,-9);cx.stroke();
  box(-34,-22,14,44,6,"#fff",3.6);
  const shut=h.s==="out"||h.took;if(shut)for(const[q,w]of[[-.5,6],[.1,14],[.6,4]])this.note(w+10,q*22,q+1.2,.95);else if(h.good&&!h.gave)this.note(22,0,1.5,1.1);
  // 손가락과 손바닥
  const F=shut||h.good?[[14,-13,20,-15],[18,-4,24,-5],[18,5,24,6],[14,13,20,15]]:[[8,-13,27,-22],[13,-5,35,-8],[13,5,35,6],[8,13,28,20]];
  for(const[w,c]of[[16,INK],[10.5,h.hurt>0?"#ffb3bf":"#fff"]]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(const[p,q,r,s]of F){cx.moveTo(p-8,q);cx.lineTo(r,s)}cx.moveTo(-6,-13);cx.lineTo(6,-27);cx.stroke()}
  ball(-2,0,19,h.hurt>0?"#ffb3bf":"#fff",0);cx.restore()},
 label(h){
  const[x,y]=this.at(h),a=Math.atan2(this.Y-h.oy,this.X-h.ox),s=h.big?23:16,t=h.n;cx.font=`800 ${s}px ${FONT}`;const w=cx.measureText(t).width+16,q=h.big?112:58,X=clamp(x-Math.cos(a)*q,w/2+4,W-w/2-4),Y=y-Math.sin(a)*q;if(Y<(h.big?20:86)||Y>590||h.p<.1&&!h.big)return;
  box(X-w/2,Y-s*.75,w,s*1.5,7,"#fff",3);txt(t,X,Y+1,s,h.good?"#1f8a4c":INK,null)},
 draw(){
  bg("pay",()=>{
   fillBox(-20,-20,W+40,H+40,"#ffd9a0");cx.save();cx.translate(this.X,this.Y);for(let i=0;i<14;i++){cx.rotate(Math.PI/7);cx.fillStyle="#ffcb80";cx.beginPath();cx.moveTo(0,0);cx.lineTo(-75,-640);cx.lineTo(75,-640);cx.fill()}cx.restore();
   oval(this.X,this.Y+76,132,36,"#1d183622");oval(this.X,this.Y+66,126,36,INK);oval(this.X,this.Y+64,122,33,"#e8506a");oval(this.X,this.Y+60,104,25,"#ff8fa3")});
  if(this.wave){cx.globalAlpha=1-this.wave;cx.strokeStyle="#ff5d6c";cx.lineWidth=26*(1-this.wave)+4;cx.beginPath();cx.arc(this.X,this.Y,this.wave*330,0,7);cx.stroke();cx.globalAlpha=1}
  for(const h of this.h)if(h.big)this.hand(h);
  // 코롱이와 돈더미: 남은 돈만큼 쌓인다
  const n=Math.ceil(clamp(this.show/PAY.PAY,0,1.15)*26),bob=Math.sin(this.z*(this.won<80?16:5))*2,mad=this.wave>0;put(this.face,this.X+(mad?rnd(-3,3):0),this.Y-18+bob,mad?146:126);
  for(let i=0;i<n;i++){const r=Math.floor(i/7),k=i%7;this.note(this.X+(k-3)*(27-r*2.6)+(r%2)*9,this.Y+68-r*11-Math.abs(k-3)*-1.5,Math.sin(i*7.3)*.34,1.04)}
  if(!n)txt("0원",this.X,this.Y+62,24,"#fff");
  for(const h of this.h)if(!h.big)this.hand(h);for(const h of this.h)this.label(h);
  for(const b of this.bill)this.note(b.x,b.y,b.a,.8);
  // 코롱이 앞발
  for(const p of this.paw){const q=p.t/.2,s=1+q*.5;cx.save();cx.translate(p.x,p.y+(1-q)*10);cx.scale(s,s);cx.rotate(-.35);cx.globalAlpha=Math.min(1,q*3);ball(0,0,20,"#fff",4,false);for(const[a,b]of[[-11,-15],[0,-19],[11,-15]])ball(a,b,7.5,"#fff",3.4,false);oval(0,3,8,6.5,"#ffb0c0");cx.restore()}
  // 위: 통장, 날짜, 버럭 게이지
  box(12,12,206,62,14,"#fff",4);txt("통장",30,30,14,"#6b6480",null,"left");txt(num(this.show)+"만원",206,50,31,this.won<80?"#d7263d":INK,null,"right",176);
  box(230,12,118,62,12,"#fff",4);rr(232,14,114,17,[10,10,0,0],"#d7263d");const d=Math.min(PAY.DAYS,Math.floor(this.t)+1);txt(d+"일",289,53,31,INK,null);
  box(12,566,336,20,10,"#fff",3);rr(15,569,Math.max(0,330*this.rage/this.RAGE),14,7,this.rage>this.RAGE*.7?"#ff3d55":"#ff9d3d");txt("버럭",28,576,13,INK,null,"left")}};
