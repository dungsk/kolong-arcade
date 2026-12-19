// 32. 욕심은 바다로: 배에 떨어지는 기능을 집어 던져 가볍게 만들고, 별표 둘만 싣고 출시 섬에 닿는다. 규칙은 boat.js
GAMES.boat={sub:"기능 버리고 출시하기",name:"욕심은 바다로",how:"별표만 남기고 다 바다에 던지기",unit:"명",img:"curious",col:"#a8dcf0",SEA:430,
 init(){this.s=0;this.z=0;this.n=0;this.life=BOAT.LIVES;this.b=[];this.fx=[];this.lean=0;this.sink=0;this.low=0;this.end=0;this.say="";this.sayT=0;this.hi=0;this.sail(0)},
 sail(n){const l=BOAT.leg(n,Math.random);this.app=l.app;this.q=l.q;this.gap=l.gap;this.nx=.35;this.at=0;this.t=0;this.port=0;this.talk(l.app+" 만들자!")},
 talk(s){this.say=s;this.sayT=1.7},
 get deck(){return 366+this.sink},
 aboard(){return this.b.filter(b=>b.on)},
 drop(){if(!this.q.length){const[t,w]=any(BOAT.GREED);this.q.push({t,w,must:false})}const i=this.q.shift();const w=Math.max(64,24+i.t.length*15.5+(i.must?20:0)),b={...i,wd:w,x:rnd(-52,104),y:-30,h:0,v:0,on:false,a:rnd(-.1,.1),id:Math.random()};b.hgt=26+i.w*5;this.b.push(b);if(!i.must&&Math.random()<.45)this.talk(any(["이것도 넣자","이건 꼭 있어야 돼","금방 만들잖아","요즘 다 이거 있던데","이것까지만!"]))},
 where(b){return b.on?[180+b.x*Math.cos(this.lean)+b.h*Math.sin(this.lean),this.deck+b.x*Math.sin(this.lean)-b.h*Math.cos(this.lean)-b.hgt/2]:[180+b.x,b.y]},
 down(x,y){if(this.low||this.port)return;let g=null,d=1e9;for(const b of this.b){if(b.fly)continue;const[u,v]=this.where(b),dx=Math.abs(x-u)-b.wd/2,dy=Math.abs(y-v)-b.hgt/2;if(dx<14&&dy<14){const q=Math.max(0,dx)+Math.max(0,dy)+Math.abs(y-v)*.1;if(q<d){d=q;g=b}}}if(!g)return;const[u,v]=this.where(g);g.on=false;g.x=u-180;g.y=v;g.held=true;g.v=0;this.g=g;this.px=x;this.py=y;this.vx=this.vy=0;this.mt=this.z;snd("pop",1.2)},
 move(x,y){const g=this.g;if(!g||!held)return;const dt=Math.max(.008,this.z-this.mt);this.vx=this.vx*.5+(x-this.px)/dt*.5;this.vy=this.vy*.5+(y-this.py)/dt*.5;g.x+=x-this.px;g.y+=y-this.py;this.px=x;this.py=y;this.mt=this.z},
 up(){const g=this.g;this.g=null;if(!g||!g.held)return;g.held=false;const v=Math.hypot(this.vx,this.vy);if((v>260&&this.z-this.mt<.12)||Math.abs(g.x)>128||g.y>this.SEA-4)this.toss(g,clamp(this.vx,-900,900)||(g.x<0?-200:200),clamp(this.vy,-900,300));else g.v=0},
 toss(g,vx,vy){g.fly=true;g.on=false;g.vx=Math.abs(vx)<140?(g.x<0?-240:240):vx;g.v=Math.min(vy,-120);g.sp=rnd(-7,7);snd("up",1.5);if(g.must){this.talk(any(["그건 왜 버려!","그거 없으면 앱이 아니야"]));snd("warn",.8)}else if(Math.random()<.6)this.talk(any(["내 아이디어…","아깝다","다음에 넣자","휴, 가벼워졌다"]))},
 splash(b){const[x]=this.where(b);this.fx.push({x:clamp(x,0,360),t:0});burst(clamp(x,10,350),this.SEA+4,9,["#fff","#c9f0ff","#8fd6ee"],250);snd("boing",.55);b.dead=true;if(b.must&&!b.again){b.again=true;pop("별표는 남겨야 해!",180,210,24,"#ff8f9d");this.q.unshift({t:b.t,w:1,must:true});this.nx=Math.min(this.nx,1)}},
 tick(dt){
  this.z+=dt;this.sayT-=dt;for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<.6);
  for(const b of this.b){if(b.held||b.on)continue;b.v+=(b.fly?900:240)*dt;if(!b.fly)b.v=Math.min(b.v,210+this.n*26);b.y+=b.v*dt;if(b.fly){b.x+=b.vx*dt;b.a+=b.sp*dt;if(b.y>this.SEA+14||Math.abs(b.x)>330)this.splash(b)}}
  // 쌓기: 아래 있는 것부터 바닥을 찾는다
  const on=this.aboard().sort((p,q)=>p.h-q.h),low=[];
  for(const b of on){let f=0;for(const o of low)if(Math.abs(o.x-b.x)<(o.wd+b.wd)/2-9)f=Math.max(f,o.h+o.hgt);if(b.h>f)b.h=Math.max(f,b.h-420*dt);else b.h=f;b.a*=.8;low.push(b);
   const s=Math.abs(this.lean)-.075;if(s>0)b.x+=Math.sign(this.lean)*s*1100*dt;if(Math.abs(b.x)>132){b.on=false;[,b.y]=this.where(b);b.y=this.deck-b.h-b.hgt/2;this.toss(b,Math.sign(b.x)*160,-60)}}
  for(const b of this.b){if(b.on||b.fly||b.held||b.v<=0)continue;if(Math.abs(b.x)>134)continue;let f=0;for(const o of on)if(Math.abs(o.x-b.x)<(o.wd+b.wd)/2-9)f=Math.max(f,o.h+o.hgt);const top=this.deck+b.x*Math.sin(this.lean)-f-b.hgt/2;if(b.y>=top&&b.y<top+60){b.on=true;b.h=f;b.v=0;this.sink+=b.w*1.6;snd("clang",b.must?1.5:.9-b.w*.1);shake(b.w*1.5);if(b.must)pop("필수!",180+b.x,top-24,20,"#ffe27a")}else if(b.y>this.SEA+10){b.fly=true;this.splash(b)}}
  this.b=this.b.filter(b=>!b.dead);
  const w=BOAT.load(this.aboard());this.lean+=(BOAT.tilt(this.aboard())+Math.sin(this.z*1.7)*.012-this.lean)*Math.min(1,dt*5);this.sink+=((this.low?190:w*5.4)-this.sink)*Math.min(1,dt*(this.low?1.6:4));
  if(this.low){if((this.low-=dt)<=0&&!this.end){this.end=1;finish(this.s,BOAT.line(this.s),this.s>=900?"love":"mung",.05)}return}
  if(w>=BOAT.FULL){this.gone("꼬르륵…");return}
  if(this.port){this.port-=dt;if(this.port<=0){this.n++;this.sail(this.n)}return}
  this.t+=dt;this.at+=BOAT.speed(w)*dt;this.nx-=dt;if(this.nx<=0){this.nx=this.gap*rnd(.85,1.15);this.drop()}
  if(this.at>=BOAT.LEG)this.land()},
 gone(s){this.low=1.7;this.g=null;this.talk(s);shake(16);flash=.4;snd("fart",.7);snd("down",.7);navigator.vibrate?.(60)},
 land(){const m=this.aboard().filter(b=>b.must).length;this.g=null;for(const b of this.b){b.held=false}
  if(m>=2){const g=BOAT.guests(this.t);this.s+=g;this.port=1.5;this.hi=g;pop(`출시! 손님 ${g}명`,180,196,34,"#ffe27a");burst(180,250,40,["#ffe27a","#ff8fae","#fff","#8df0b2"],470);flash=.35;snd("up",1);snd("crash",1.5);this.talk(this.t<12?"벌써 다 만들었어?":"드디어 나왔다");this.b=[]}
  else{this.life--;shake(14);snd("down",.8);pop("별표를 안 싣고 왔다",180,200,28,"#ff8f9d");if(this.life<=0){this.gone("빈 배였다");return}this.port=1.5;this.b=[];this.talk("뭘 출시하지…")}},
 heart(x,y,r){cx.beginPath();cx.moveTo(x,y+r);cx.bezierCurveTo(x-r*2,y-r*.4,x-r*.8,y-r*1.5,x,y-r*.4);cx.bezierCurveTo(x+r*.8,y-r*1.5,x+r*2,y-r*.4,x,y+r);cx.fillStyle="#ff7c93";cx.fill()},
 crate(b){const c=b.must?"#ffe27a":["","#f6f1ff","#ffd3d9","#ff9ba6"][b.w];box(-b.wd/2,-b.hgt/2,b.wd,b.hgt,7,c,2);if(b.must){star8(-b.wd/2+17,0,10);txt(b.t,9,1,16,INK,null,"center",b.wd-36)}else txt(b.t,0,1,16,INK,null,"center",b.wd-12)},
 draw(){
  bg("boat",()=>{fillBox(-20,-20,400,640,lg(60,430,"#7fc8ec","#c9ecf7","#fff3d6"));for(const[x,y,r]of[[60,150,20],[300,210,16],[210,120,14]]){for(const k of[-1,0,1])oval(x+k*r*1.1,y+Math.abs(k)*5,r,r*.72,"#ffffffcc")}});
  const p=clamp(this.at/BOAT.LEG,0,1),w=BOAT.load(this.aboard());
  // 출시 섬은 가까워질수록 커진다
  const k=this.port?1:.18+.82*p*p,ix=330-40*p;cx.save();cx.translate(ix,this.SEA-2);cx.scale(k,k);oval(0,8,92,24,"#f2d49b");oval(0,-2,66,20,"#8fcf7a");cx.fillStyle="#8a5a3c";cx.fillRect(-4,-96,7,96);box(-40,-124,80,34,6,"#ff6f6f",2);txt("출시",0,-106,22,"#fff",null);cx.restore();
  // 배
  cx.save();cx.translate(180,this.deck);cx.rotate(this.lean);
  cx.beginPath();cx.moveTo(-158,0);cx.lineTo(158,0);cx.quadraticCurveTo(146,58,104,66);cx.lineTo(-104,66);cx.quadraticCurveTo(-146,58,-158,0);cx.closePath();cx.fillStyle="#b5603f";cx.fill();cx.lineWidth=4;cx.strokeStyle=INK;cx.stroke();fillBox(-150,12,300,7,"#8e4630");fillBox(-139,32,278,6,"#8e4630");box(-162,-6,324,14,6,"#e0a066",0);
  txt(this.app,0,48,17,"#ffe9c9",null,"center",200);
  put(this.low?"surprised":this.port&&this.hi?"love":w>6?"surprised":this.say&&this.sayT>0?"curious":"main",-118,-34,70);cx.restore();
  const sorted=[...this.b].sort((a,b)=>(a.held?1:0)-(b.held?1:0));for(const b of sorted){const[x,y]=this.where(b);cx.save();cx.translate(x,y);cx.rotate(b.on?this.lean+b.a:b.a);if(b.held)cx.scale(1.08,1.08);this.crate(b);cx.restore()}
  // 바다
  for(const[y,c,a,q]of[[0,"#4fb3d9",7,1],[26,"#2f93c2",8,-.8],[62,"#2277a8",9,.6]]){cx.beginPath();cx.moveTo(-20,620);for(let x=-20;x<=380;x+=12)cx.lineTo(x,this.SEA+y+Math.sin(x/34+this.z*2*q+y)*a*.5);cx.lineTo(380,620);cx.closePath();cx.globalAlpha=y?1:.86;cx.fillStyle=c;cx.fill();cx.globalAlpha=1}
  for(const f of this.fx){cx.globalAlpha=1-f.t/.6;cx.beginPath();cx.ellipse(f.x,this.SEA+6,12+f.t*60,4+f.t*16,0,0,7);cx.lineWidth=3;cx.strokeStyle="#fff";cx.stroke();cx.globalAlpha=1}
  if(this.sayT>0&&!this.low){const u=62+Math.max(0,this.say.length-6)*5,y=Math.max(118,this.deck-112);box(12,y-17,clamp(28+this.say.length*14.5,80,230),34,14,"#fff",2);txt(this.say,12+clamp(28+this.say.length*14.5,80,230)/2,y+1,16,INK,null)}
  // 무게와 남은 거리
  txt("짐",34,536,16,"#fff",null);rr(56,526,180,20,10,"#0d3f63");rr(56,526,Math.max(20,180*Math.min(1,w/BOAT.FULL)),20,10,w>7?"#ff6f6f":w>4?"#ffb85c":"#8df0b2");if(w>7&&Math.sin(this.z*14)>0)txt("가라앉는다!",146,536,14,INK,null);
  txt(w<3?"쌩쌩":w<6?"느릿":"엉금엉금",296,536,18,"#fff",INK);rr(40,566,280,8,4,"#0d3f63");rr(40,566,Math.max(8,280*p),8,4,"#ffe27a");oval(40+280*p,570,9,9,"#fff");
  fillBox(-20,-20,400,84,"#1d1836");txt(this.s+"명",18,32,30,"#ffe27a",null,"left");for(let i=0;i<BOAT.LIVES;i++){cx.globalAlpha=i<this.life?1:.22;this.heart(340-i*30,30,11);cx.globalAlpha=1}}};
