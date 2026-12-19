// 30. 구독 썰기: 튀어 오르는 구독 카드를 긋고 월급봉투는 피한다. 규칙은 slice.js
GAMES.slice={sub:"안 쓰는 구독 해지하기",name:"구독 썰기",how:"구독을 쓱쓱 썰기. 월급봉투는 안 돼요!",unit:"원",img:"hearts",col:"#d8cdf7",
 init(){this.s=0;this.shown=0;this.bank=SLICE.START;this.bs=this.bank;this.z=0;this.n=0;this.nx=.6;this.c=[];this.half=[];this.tr=[];this.cut=[];this.ct=0;this.lx=null;this.fin=0;this.red=0;this.qn=0},
 throw(kind,i,m){const b=any(SLICE.SUBS),apex=rnd(150,265),f=SLICE.toss(apex),x=clamp(180+(i-(m-1)/2)*78+rnd(-26,26),56,304);this.c.push({kind,name:kind==="free"?"30일 무료 체험":kind==="pay"?"월급":b[0],p:kind==="free"?0:b[1],col:kind==="free"?"#22b8a8":kind==="pay"?"#ffcf33":b[2],x,y:SLICE.FLOOR+i*14,vx:(180-x)*.12+rnd(-22,22),vy:f.vy,a:rnd(-.3,.3),va:rnd(-.9,.9),hp:kind==="ask"?3:1,cd:0,hit:0})},
 down(x,y){this.lx=x;this.ly=y;this.tr=[{x,y,t:.16}];this.flush()},up(){this.lx=null;this.flush()},
 move(x,y){if(!held||this.lx==null||this.fin)return;const ax=this.lx,ay=this.ly,d=Math.hypot(x-ax,y-ay);if(d<5)return;this.lx=x;this.ly=y;this.tr.push({x,y,t:.16});const a=Math.atan2(y-ay,x-ax);
  for(const c of this.c){if(c.cd>0||c.dead||SLICE.near(ax,ay,x,y,c.x,c.y)>(c.kind==="pay"?27:38))continue;this.slash(c,a)}this.c=this.c.filter(c=>!c.dead)},
 slash(c,a){c.cd=.16;
  if(c.kind==="pay"){c.dead=true;this.split(c,a);this.bank-=SLICE.PAY;this.red=.6;shake(15);snd("zap",.7);navigator.vibrate?.([50,30,50]);pop("월급을 썰었다!!",180,230,36,"#ff8f9d");pop("-"+SLICE.won(SLICE.PAY),180,272,24,"#ffd0d6");burst(c.x,c.y,26,["#ffcf33","#7bd957","#fff"],380);return this.check()}
  c.hp--;c.hit=.15;if(c.hp>0){c.vy=Math.min(c.vy,-250);c.va=rnd(-2.5,2.5);snd("clang",1.1+.2*(3-c.hp));burst(c.x,c.y,5,["#fff","#cfd6ff"],200);navigator.vibrate?.(12);return}
  c.dead=true;this.split(c,a);this.cut.push(SLICE.price(c));this.ct=.16;snd("zap",1.5+this.cut.length*.18);snd("pop",.9+this.cut.length*.14);burst(c.x,c.y,9,[c.col,"#fff"],280);navigator.vibrate?.(14)},
 split(c,a){const q=a-c.a;for(const s of[-1,1]){const nx=-Math.sin(a)*s,ny=Math.cos(a)*s;this.half.push({c,q,s,x:c.x,y:c.y,vx:c.vx+nx*130,vy:Math.min(c.vy,0)*.35+ny*110-60,a:c.a,va:s*rnd(1.5,4),t:1.3})}},
 // 한 번 그은 것을 묶어서 센다
 flush(){if(!this.cut.length)return;const n=this.cut.length,v=SLICE.bundle(this.cut);this.cut=[];this.s+=v;this.qn+=n;pop(n>1?`${n}개 묶음 해지! +${SLICE.won(v)}`:"+"+SLICE.won(v),180,n>1?190:206,n>1?28:24,n>1?"#ffe27a":"#8df0b2");if(n>2){flash=.35;snd("up",1+n*.08)}},
 check(){if(this.bank<=0&&!this.fin){this.bank=0;this.flush();this.fin=.01;snd("down",.8)}},
 tick(dt){this.z+=dt;this.shown+=(this.s-this.shown)*Math.min(1,dt*9);if(Math.abs(this.s-this.shown)<60)this.shown=this.s;this.bs+=(this.bank-this.bs)*Math.min(1,dt*9);this.red=Math.max(0,this.red-dt);for(const p of this.tr)p.t-=dt;this.tr=this.tr.filter(p=>p.t>0);
  for(const h of this.half){h.t-=dt;h.vy+=SLICE.G*1.3*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.a+=h.va*dt}this.half=this.half.filter(h=>h.t>0&&h.y<720);
  if(this.fin){this.fin+=dt;if(this.fin>.9)finish(this.s,SLICE.line(this.s),this.s>=300000?"hearts":"mung",.05);return}
  if(this.cut.length&&(this.ct-=dt)<=0)this.flush();
  if((this.nx-=dt)<=0){const w=SLICE.wave(this.n,Math.random);w.sort(()=>Math.random()-.5).forEach((k,i)=>this.throw(k,i,w.length));this.n++;this.nx=SLICE.gap(this.n)+w.length*.12;snd("boing",.7)}
  for(const c of this.c){c.cd-=dt;c.hit-=dt;c.vy+=SLICE.G*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.a+=c.va*dt;if(c.x<40||c.x>320)c.vx*=-1,c.x=clamp(c.x,40,320);
   if(c.y>SLICE.FLOOR+30&&c.vy>0){c.dead=true;if(c.kind==="pay")continue;const v=SLICE.price(c);this.bank-=v;this.red=.4;snd("warn",.8);shake(5);pop((c.kind==="free"?"유료로 바뀌었습니다 -":"결제되었습니다 -")+SLICE.won(v),180,438,c.kind==="free"?19:20,"#ffb3bd")}}
  this.c=this.c.filter(c=>!c.dead);this.check()},
 card(c){if(c.kind==="pay"){box(-40,-26,80,52,6,"#ffe9a8",3.5);cx.beginPath();cx.moveTo(-38,-24);cx.lineTo(0,6);cx.lineTo(38,-24);cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();ball(0,4,13,"#ff6b5e",3,false);txt("월급",0,4.5,11.5,"#fff",null);return}
  box(-52,-32,104,64,10,"#fff",3.5);cx.save();cx.beginPath();cx.roundRect(-50,-30,100,60,8);cx.clip();fillBox(-50,-30,100,22,c.col);cx.restore();txt(c.kind==="free"?"공짜!":"자동 결제",-43,-18.5,11.5,"#fff",null,"left");ball(40,-19,4.5,"#ffffffb0",0);txt(c.name,0,3,14,INK,null,"center",94);txt(c.kind==="free"?"0원*":`월 ${c.p.toLocaleString("ko-KR")}원`,0,20,12.5,c.kind==="free"?"#22a093":"#6d6788",null,"center",94);
  if(c.kind==="ask"){cx.lineWidth=3;box(-58,-13,116,36,8,c.hit>0?"#ffe27a":"#eef0ff",3.5);txt(SLICE.ASK[Math.min(2,3-c.hp)]||"",0,4,11.5,INK,null,"center",106)}},
 draw(){
  bg("slice",()=>{fillBox(-20,-20,400,640,lg(60,600,"#43357d","#7a5bb5","#e39ab5"));cx.globalAlpha=.10;for(let i=0;i<7;i++){cx.beginPath();cx.moveTo(180,620);cx.arc(180,620,640,-2.9+i*.4,-2.7+i*.4);cx.closePath();cx.fillStyle="#fff";cx.fill()}cx.globalAlpha=1});
  const R=this.red>0;
  // 뒤에서 지켜보는 코롱이와 통장
  put(this.fin?"mung":R?"surprised":this.c.length>3?"curious":"main",180,504,150+Math.sin(this.z*3)*2);
  for(const h of this.half){cx.save();cx.translate(h.x,h.y);cx.rotate(h.a);cx.globalAlpha=Math.min(1,h.t*2);cx.beginPath();cx.save();cx.rotate(h.q);cx.rect(-90,h.s>0?0:-90,180,90);cx.restore();cx.clip();this.card(h.c);cx.restore()}
  for(const c of this.c){cx.save();cx.translate(c.x,c.y);cx.rotate(c.a);if(c.hit>0)cx.scale(1.12,1.12);this.card(c);cx.restore()}
  // 손가락 자국
  if(this.tr.length>1){cx.lineCap="round";cx.lineJoin="round";for(const[w,f]of[[13,"#ffffff70"],[5,"#fff"]])for(let i=1;i<this.tr.length;i++){const a=this.tr[i-1],b=this.tr[i];cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.strokeStyle=f;cx.lineWidth=w*b.t/.16;cx.stroke()}}
  box(14,556,332,34,12,R?"#ffd0d6":"#fff",4);txt("통장",30,573,14,"#6d6788",null,"left");const q=clamp(this.bs/SLICE.START,0,1);rr(72,567,150,12,6,"#e6e2f5");if(q>.02)rr(72,567,Math.max(12,150*q),12,6,q<.35?"#ff5d6c":"#36b37e");txt(SLICE.won(Math.max(0,Math.round(this.bs/100)*100)),334,573,16,R?"#d3324a":INK,null,"right");
  fillBox(-20,-20,400,84,"#1d1836");txt(SLICE.won(Math.round(this.shown/100)*100),18,32,28,"#ffe27a",null,"left",220);txt(this.qn+"개 해지",342,32,17,"#fff",null,"right")}};
