// 21. 딱 5분만: 코롱이가 깨지 않게 모기, 알람, 전화, 햇빛, 이불 걷는 손을 막는다. 시간과 말은 nap.js
GAMES.nap={sub:"부장님 전화는 던지기",name:"딱 5분만",how:"모기는 톡, 알람이랑 전화는 휙 던지기!",unit:"분",img:"lying",col:"#c3cdf7",
 init(){this.min=0;this.wk=.12;this.t=0;this.z=0;this.next=.5;this.os=[];this.op=0;this.sun=false;this.pull=0;this.grab=null;this.cur=null;this.awake=false;this.gone=0;this.seen=new Set;this.bz=0;this.fl=0},
 add(k){
  const s={k,t:0,x:0,y:0,a:0};
  if(k==="bug")Object.assign(s,{x:any([-20,380]),y:rnd(250,400),p:rnd(0,6),v:rnd(1.5,2.2)});
  if(k==="clock")Object.assign(s,{x:rnd(60,300),y:505,lv:0,nap:0});
  if(k==="phone")Object.assign(s,{x:rnd(60,300),y:rnd(500,540),who:any(NAP.CALL)});
  if(k==="sheep")Object.assign(s,{x:410,y:440});
  if(k==="mom")Object.assign(s,{hp:5,say:any(NAP.MOM)});
  if(k==="sun")this.sun=true;else this.os.push(s);
  // 처음 보는 것은 어떻게 하는지 한 번만 말해 준다
  if(!this.seen.has(k)){this.seen.add(k);this.tip2=[{bug:"모기는 톡!",clock:"알람은 휙 던지기! 누르면 또 울려요",phone:"전화도 휙! 누르면 받아 버려요",sun:"커튼을 문질러서 닫기!",mom:"이불 뺏는 손을 마구 톡톡톡!",sheep:"양은 그냥 보내 주기"}[k],2.4]}return s},
 here(){return[...this.os.filter(o=>!o.out).map(o=>o.k),...(this.sun?["sun"]:[])]},
 wake(v){this.wk=Math.min(1,this.wk+v);shake(v*36)},
 calm2(v=.07){this.wk=Math.max(0,this.wk-v);this.gone++},
 hit(x,y){const f=(k,r,dx=0,dy=0)=>this.os.filter(o=>o.k===k&&!o.out&&Math.hypot(o.x+dx-x,o.y+dy-y)<r).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];return f("bug",42)||f("clock",52)||f("phone",54)||this.os.find(o=>o.k==="mom"&&!o.out&&Math.abs(y-o.y)<62&&x>o.x-50)||f("sheep",46)},
 down(x,y){
  if(this.awake)return;if(x<190&&y>70&&y<232&&this.op>0){this.cur=x;return}
  const o=this.hit(x,y);if(!o)return;
  if(o.k==="bug"){o.out=1;o.t=0;this.calm2(.05);snd("crash",2.6);burst(o.x,o.y,9,["#fff","#ff8fa3"],200);pop("찰싹",o.x,o.y-20,24);navigator.vibrate?.(12);return}
  if(o.k==="mom"){o.hp--;o.j=1;snd("boing",1.2+.12*(5-o.hp));burst(o.x-20,o.y,6,["#ff8fa3","#fff"],180);this.pull=Math.max(0,this.pull-.1);if(o.hp<=0){o.out=1;o.t=0;this.calm2(.1);pop("5분만요...",230,470,30,"#ffe27a");snd("up",.9)}return}
  if(o.k==="sheep"){o.out=2;o.vx=rnd(-500,-300);o.vy=-700;o.t=0;this.wake(.26);pop("메에에에!!",180,300,44,"#ff8090");snd("fart",1.5);return}
  this.grab={o,x,y}},
 move(x,y){
  if(this.cur!==null){this.op=Math.max(0,this.op-Math.abs(x-this.cur)/190);this.cur=x;if(!this.op&&this.sun){this.sun=false;this.cur=null;this.calm2(.1);snd("boing",.8);pop("다시 밤",98,150,30)}return}
  const g=this.grab;if(!g)return;const d=Math.hypot(x-g.x,y-g.y);if(d>26)this.toss(g.o,(x-g.x)/d,(y-g.y)/d)},
 toss(o,dx,dy){this.grab=null;o.out=3;o.t=0;o.vx=dx*1150;o.vy=dy*1150-120;this.calm2(.09);snd("zap",1.3);navigator.vibrate?.(18);pop(o.k==="clock"?any(["꺼져!","시끄러!","휙!"]):any(["안 받아!","부재중!","휙!"]),clamp(o.x,90,270),o.y-70,30,"#8df0b2")},
 up(){const g=this.grab;this.grab=null;this.cur=null;if(!g||g.o.out)return;const o=g.o;
  if(o.k==="clock"){if(o.nap)return;o.nap=3.2;o.lv++;snd("tick",.7);pop("5분 뒤 다시 울림",180,o.y-84,24,"#ffe27a")}
  else{o.out=1;o.t=0;this.wake(.3);pop(o.who==="070 광고"?"축하드립니다 고객님!!":o.who==="우리 팀 단톡방"?"까톡까톡까톡!!":`네 ${o.who}!!!!`,180,300,36,"#ff8090");snd("down",1.6)}},
 tick(dt){
  this.z+=dt;if(this.awake)return;this.t+=dt;
  const a=NAP.START+this.min;this.min+=NAP.SPEED[NAP.deep(this.wk)]*dt;const m=NAP.passed(a,NAP.START+this.min);if(m){pop(m,180,262,40,"#ffe27a");snd("up",1.2);burst(180,262,14,["#ffe27a","#fff"],300)}
  this.next-=dt;if(this.next<=0){this.next=NAP.gap(this.t)*rnd(.8,1.2);const k=NAP.pick(this.t,this.here(),Math.random);if(k)this.add(k)}
  if(this.tip2&&(this.tip2[1]-=dt)<=0)this.tip2=null;
  let n=0;const li=NAP.light(this.t),L=k=>NAP.KIND[k][2]*li;
  if(this.sun){this.op=Math.min(1,this.op+dt*.34);n+=L("sun")*this.op}
  let mom=false;
  for(const o of this.os){
   o.t+=dt;if(o.out){if(o.out>1){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=900*dt;o.a+=14*dt}continue}
   if(o.k==="bug"){const q=o.v*this.z+o.p,tx=180+Math.cos(q*1.3)*130,ty=360+Math.sin(q*2.1)*92;o.x+=(tx-o.x)*Math.min(1,dt*2.6);o.y+=(ty-o.y)*Math.min(1,dt*2.6);n+=L("bug")}
   if(o.k==="clock"){if(o.nap){o.nap=Math.max(0,o.nap-dt);if(!o.nap)o.t=0}else{n+=L("clock")*(1+o.lv*.5);o.x=clamp(o.x+Math.sin(this.z*1.7+o.lv)*70*dt,48,312);o.y=516-Math.abs(Math.sin(this.z*9))*(20+8*o.lv)}}
   if(o.k==="phone")n+=L("phone");
   if(o.k==="sheep"){o.x-=118*dt;o.y=452-Math.abs(Math.sin(o.x*.021))*76;if(o.x<-40){o.out=1;o.t=9;this.min+=10;pop("양 한 마리 +10분",110,390,24,"#8df0b2")}}
   if(o.k==="mom"){mom=true;o.j=Math.max(0,(o.j||0)-dt*6);this.pull=Math.min(1,this.pull+dt*.22);o.x=330-30*Math.min(1,o.t*4)+this.pull*20;o.y=478;n+=L("mom");if(this.pull>=1){o.out=1;o.t=0;this.wake(.34);this.pull=.99;pop("앗 추워!!!",180,300,46,"#9fe3ff");snd("crash",.8)}}}
  if(!mom)this.pull=Math.max(0,this.pull-dt*1.6);
  this.os=this.os.filter(o=>!(o.out&&(o.t>(o.out>1?1.2:.3))));
  this.wk=clamp(this.wk+(n?n:-.11)*dt,0,1);
  this.bz-=dt;if(this.bz<=0&&n){this.bz=.42;const h=this.here();h.includes("clock")&&this.os.some(o=>o.k==="clock"&&!o.nap&&!o.out)?snd("tick",1.6):h.includes("phone")?snd("warn",.8):h.includes("bug")&&snd("tick",.5)}
  if(this.wk>=1){this.awake=true;this.grab=null;this.cur=null;flash=1;shake(26);snd("crash",.7);snd("down",1.2);const s=Math.floor(this.min);pop(NAP.START+s<540?"깼다!!!":"지각이다!!!!",180,262,54,"#ff8090");burst(180,400,30,["#fff","#ffe27a","#ff8fa3"],460);finish(s,NAP.line(s),s>300?"love":s>120?"surprised":"sulky",1.1)}},
 tile(){
  fillBox(-20,-20,400,640,"#5463b8");for(let y=70;y<420;y+=44)for(let x=-20;x<390;x+=44){const a=x+(y/44%2|0)*22;ball(a,y,5,"#6b79cb",0);ball(a+2.5,y-2,4.4,"#5463b8",0)}
  box(18,76,160,150,10,"#f7e7c9",4);
  box(212,232,124,44,6,"#fffdf2",3);txt("월요일",274,248,17,"#e0393f",null);txt("주간 회의 9시",274,265,12,INK,null);
  box(-14,316,388,200,34,"#b9794a",4);for(let i=0;i<5;i++)rr(14+i*72,338,44,110,12,"#a5673b");
  fillBox(-20,470,400,160,"#f3f0ff");box(46,352,268,120,40,"#fff",4);rr(66,366,228,14,7,"#eceaff")},
 blanket(){const p=this.pull,x=-24+p*p*250;cx.save();cx.beginPath();cx.moveTo(x,446);cx.quadraticCurveTo(x+110,428+p*26,x+200,444);cx.quadraticCurveTo(x+310,458,x+430,440);cx.lineTo(x+430,640);cx.lineTo(x-10,640);cx.closePath();cx.fillStyle="#ff9d5c";cx.fill();cx.save();cx.clip();for(let i=0;i<8;i++)for(let j=0;j<4;j++){const a=x+20+i*56+(j%2)*28,b=486+j*38;cx.save();cx.translate(a,b);cx.rotate(.5);rr(-9,-3.5,18,7,3,"#ffc79b");for(const[u,v]of[[-9,-4],[-9,4],[9,-4],[9,4]])ball(u,v,4.4,"#ffc79b",0);cx.restore()}cx.restore();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();cx.strokeStyle="#fff";cx.lineWidth=12;cx.lineCap="round";cx.beginPath();cx.moveTo(x+8,456);cx.quadraticCurveTo(x+110,440+p*26,x+200,455);cx.quadraticCurveTo(x+310,469,x+424,452);cx.stroke();cx.restore()},
 // 안대. 깰수록 이마로 올라가서 눈이 보인다
 mask(x,y,a){cx.save();cx.translate(x,y);cx.rotate(a);cx.strokeStyle=INK;cx.lineWidth=5;cx.beginPath();cx.moveTo(-40,-2);cx.lineTo(-58,-9);cx.moveTo(40,-2);cx.lineTo(62,-11);cx.stroke();cx.beginPath();cx.moveTo(-44,-13);cx.quadraticCurveTo(0,-22,44,-13);cx.quadraticCurveTo(50,16,24,17);cx.quadraticCurveTo(8,17,0,7);cx.quadraticCurveTo(-8,17,-24,17);cx.quadraticCurveTo(-50,16,-44,-13);cx.fillStyle="#5b46c9";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();cx.strokeStyle="#ffe27a";cx.lineCap="round";for(const s of[-1,1]){cx.beginPath();cx.arc(s*22,-3,9,.35,2.79);cx.stroke()}cx.restore()},
 // 창문과 햇빛
 win(){
  const o=this.op;cx.save();cx.beginPath();cx.roundRect(26,84,144,134,6);cx.clip();fillBox(26,84,144,134,"#8fd8ff");cx.fillStyle="#ffe27a";for(let i=0;i<10;i++){cx.beginPath();cx.moveTo(98,150);const a=i*.628+this.z*.6;cx.lineTo(98+Math.cos(a-.13)*62,150+Math.sin(a-.13)*62);cx.lineTo(98+Math.cos(a+.13)*62,150+Math.sin(a+.13)*62);cx.fill()}ball(98,150,32,"#ffcf33",3);for(const k of[-1,1]){ball(98+k*11,146,3.5,INK,0)}cx.strokeStyle=INK;cx.lineWidth=3;cx.beginPath();cx.arc(98,153,10,.3,2.84);cx.stroke();
  const w=74*(1-o)+10;for(const s of[0,1]){const x=s?170-w:26;fillBox(x,84,w,134,"#ff8fa3");for(let i=0;i<4;i++)fillBox(x+w*(i+.55)/4,84,Math.max(2,w*.07),134,"#e8718a");fillBox(s?x:x+w-2.5,84,2.5,134,INK)}cx.restore();cx.strokeStyle=INK;cx.lineWidth=3;cx.strokeRect(26,84,144,134);rr(14,74,168,9,4,"#8a5a34");
  if(o>.05){cx.save();cx.globalAlpha=.5*o;cx.fillStyle="#fff2a8";cx.beginPath();cx.moveTo(98-50*o,215);cx.lineTo(98+50*o,215);cx.lineTo(290,440);cx.lineTo(90,440);cx.fill();cx.restore()}},
 wall(){const x=274,y=152,m=NAP.START+this.min,h=(a,l,w,c)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap="round";cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.sin(a)*l,y-Math.cos(a)*l);cx.stroke()};ball(x,y,56,"#fff",5,false);for(let i=0;i<12;i++){const a=i*.5236;ball(x+Math.sin(a)*45,y-Math.cos(a)*45,i%3?2:4,INK,0)}h(m/720*6.2832,26,7,INK);h(m/60*6.2832,40,4.5,"#e0393f");ball(x,y,5,INK,0)},
 thing(o){
  cx.save();cx.translate(o.x,o.y);const z=o.out===1?Math.max(.01,1-o.t*4):Math.min(1,.4+o.t*5);cx.scale(z,z);cx.rotate(o.a);
  if(o.k==="bug"){const f=Math.sin(this.z*70);for(const s of[-1,1]){cx.save();cx.rotate(s*(.5+f*.3));oval(s*11,-9,13,6,"#ffffffcc");cx.restore()}cx.strokeStyle=INK;cx.lineWidth=2.4;cx.beginPath();for(const i of[-6,0,6]){cx.moveTo(i,4);cx.lineTo(i-4,16)}cx.moveTo(-12,0);cx.lineTo(-25,6);cx.stroke();oval(2,1,13,7,"#4a4468");ball(-11,-1,8,"#4a4468",0);ball(-13,-3,4,"#fff",0);ball(-14,-3,2,"#e0263c",0);if(!o.out)txt("앵",20,-18,13,"#fff")}
  if(o.k==="clock"){const s=o.nap?.82:1+o.lv*.16;cx.scale(s,s);if(!o.nap&&!o.out)cx.rotate(Math.sin(this.z*50)*.13);for(const q of[-1,1]){ball(q*21,-30,13,"#ffcf33",3);cx.strokeStyle=INK;cx.lineWidth=6;cx.beginPath();cx.moveTo(q*18,24);cx.lineTo(q*26,36);cx.stroke()}ball(0,0,33,o.nap?"#a9b1d6":"#ff5d6c",4,false);ball(0,0,24,"#fff",0);cx.strokeStyle=INK;cx.lineWidth=3;if(o.nap){txt("z",0,0,24,"#5d5873",null)}else{ball(-9,-4,3.4,INK,0);ball(9,-4,3.4,INK,0);oval(0,9,8,7,INK);if(!o.out)for(const q of[-1,1]){cx.strokeStyle="#ffe27a";cx.lineWidth=4;for(let i=0;i<2;i++){cx.beginPath();cx.arc(0,-6,48+i*10,q>0?-.6:2.54,q>0?.2:3.74);cx.stroke()}}}}
  if(o.k==="phone"){if(!o.out)cx.rotate(Math.sin(this.z*44)*.1);box(-31,-50,62,100,13,"#1d1836",4);rr(-26,-42,52,84,7,"#2fbf71");txt(o.who,0,-22,15,"#fff",null,"center",48);ball(0,2,11,"#fff",0);txt("!",0,3,17,"#e0393f",null);rr(-21,22,42,15,7,"#e0393f");txt("거절",0,30,10,"#fff",null)}
  if(o.k==="sheep"){cx.strokeStyle=INK;cx.lineWidth=5;const l=Math.sin(o.x*.2)*5;cx.beginPath();cx.moveTo(-10,14);cx.lineTo(-13+l,28);cx.moveTo(12,14);cx.lineTo(14-l,28);cx.stroke();for(const p of[INK,"#fff"])for(const[a,b,r]of[[-14,0,14],[0,-9,16],[15,-2,15],[2,8,16]])ball(a,b,r+(p===INK?2.5:0),p,0);oval(-25,-6,10,12,"#4a4468");ball(-28,-8,2.2,"#fff",0);cx.strokeStyle="#fff";cx.lineWidth=2;cx.beginPath();cx.arc(-28,-2,4,.2,2.4);cx.stroke()}
  cx.restore()},
 glove(o){cx.save();const y=o.y,x=o.x+(o.out?o.t*500:0)+(o.j||0)*12;cx.translate(x,y);cx.rotate(Math.sin(this.z*13)*.05);box(24,-27,130,54,10,"#ffd9b8",4);box(8,-34,46,68,10,"#ff5d7a",4);for(let i=0;i<4;i++)box(-44,-32+i*16,62,18,9,"#ff5d7a",3);box(-18,-46,40,22,11,"#ff5d7a",3);rr(2,-24,20,50,6,"#ff5d7a");cx.restore();
  if(!o.out){box(176,518,176,36,18,"#fff",4);txt(o.say,264,536,17,"#d7263d",null,"center",160)}},
 draw(){
  bg("nap",()=>this.tile());this.win();this.wall();
  const d=NAP.deep(this.wk),z=this.z;
  if(this.awake){const q=performance.now()/1e3;put("surprised",180,366-Math.abs(Math.sin(q*9))*26,190)}
  else{const b=Math.sin(z*(d===2?1.8:3.4))*.025,j=this.wk>.6?Math.sin(z*40)*2.4*this.wk:0;put("lying",180+j,402-b*60,226,0,1-b,1+b);this.mask(183+j,416-b*60-this.wk*40,.04);
   // 얼마나 깊이 자는지 머리 위 글자로
   for(let i=0;i<=d;i++){const q=(z*.42+i/3)%1;cx.globalAlpha=Math.sin(q*3.14);txt("Z",236+q*48+Math.sin(z*2+i)*6,352-q*84,18+q*24,"#fff")}cx.globalAlpha=1}
  if(this.wk>.35){cx.save();cx.globalAlpha=clamp((this.wk-.35)*1.1,0,.6);cx.strokeStyle="#ff5d6c";cx.lineWidth=14+Math.sin(z*10)*4;cx.strokeRect(0,64,360,536);cx.restore()}
  this.blanket();const order=["sheep","clock","phone","bug"];for(const o of this.os)if(o.k==="mom")this.glove(o);for(const k of order)for(const o of this.os)if(o.k===k)this.thing(o);
  fillBox(-20,-20,400,84,"#1d1836");txt(NAP.hm(NAP.START+this.min),18,28,28,"#ffe27a",null,"left");txt(["비몽사몽","얕은 잠","꿀잠, 시간 순삭"][d],342,28,17,["#ff8090","#fff","#8df0b2"][d],null,"right");
  rr(18,48,324,9,5,"#3b3466");rr(18,48,Math.max(9,324*this.wk),9,5,["#ff5d6c","#ffcf33","#8df0b2"][d]);
  if(this.tip2&&!this.awake){box(24,558,312,36,18,"#ffe27a",4);txt(this.tip2[0],180,576,18,INK,null,"center",290)}}};
