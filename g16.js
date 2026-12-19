// 19. 깡통 감별사: 집값과 빚을 보고 도장 찍을지 튈지 정한다. 틀리면 망치가 떨어진다. 집과 계산은 can.js
GAMES.can={sub:"이 전세, 찍어 튀어?",name:"깡통 감별사",how:"빚과 내 돈이 집에 다 들어가면 도장!",unit:"만 원",img:"surprised",col:"#ffd9a8",
 SEC:50,
 init(){this.s=0;this.tl=this.SEC;this.z=0;this.n=0;this.hp=3;this.run=0;this.miss=null;this.ok=0;this.next()},
 next(){this.h=CAN.house(this.n++,Math.random);this.ph="ask";this.t=0;this.heard=0;this.sign=-1;this.fall=0;this.dx=0},
 rows(){const h=this.h;return[["집값",h.price,"#fff"],["은행이 먼저",h.bank,"#9cc4ff"],h.prev&&["앞 세입자",h.prev,"#a5e6a0"],["내 보증금",h.mine,"#ffb3c8"]].filter(Boolean)},
 down(x,y){
  if(this.ph==="show"){if(this.t>(this.good?.45:1.1))this.t=99;return}if(this.t<.25)return;
  if(y>478)this.pick(x>180?1:0);else if(y>240&&Math.abs(x-180)<100){this.dx=1;snd("clang",rnd(.7,1.1));pop(any(["깡","텅","똑똑"]),x,y-20,26)}},
 pick(sign){
  const h=this.h;this.sign=sign;this.good=sign===(h.bad?0:1);this.ph="show";this.t=0;snd(sign?"crash":"boing",sign?1.4:1.3);shake(sign?10:3);navigator.vibrate?.(25);
  if(this.good){this.ok++;this.run++;const v=h.mine*1000;this.s+=v;pop("+"+CAN.won(h.mine),180,262,40,"#8df0b2");snd("up",1+Math.min(.5,this.run*.06));if(this.run%5===0)pop(this.run+"집 연속!",180,220,32,"#ffe27a")}
  else{this.run=0;if(sign){this.hp--;this.miss=h}else{this.tl=Math.max(.01,this.tl-3);pop("멀쩡한 집인데… -3초",180,262,28,"#ffb8c4");snd("down",1.4)}}},
 hit(){flash=1;shake(24);snd("clang",.6);snd("crash",.7);burst(180,300,36,["#ffd24a","#ff5d6c","#fff"],520);pop("깡!!!",180,262,70,"#ff5d6c");navigator.vibrate?.([60,40,90])},
 tick(dt){
  this.z+=dt;const p=this.t;this.t+=dt;this.dx=Math.max(0,this.dx-dt*5);
  if(this.ph==="ask"){const k=this.rows().length;for(let i=0;i<k;i++){const a=.1+i*.11;if(p<a&&this.t>=a)snd("tick",.5+i*.14)}this.tl-=dt;if(this.tl<=5&&Math.ceil(this.tl)!==Math.ceil(this.tl+dt)&&this.tl>0)snd("tick");if(this.tl<=0){this.tl=0;this.close()}return}
  const boom=this.sign===1&&this.h.bad;if(boom&&p<.3&&this.t>=.3)this.hit();
  if(this.t>(this.good?.95:boom?2.7:1.5)){if(this.hp<=0||this.tl<=0)this.close();else this.next()}},
 close(){finish(this.s,this.miss?`당한 집: ${this.miss.why}`:this.ok?`${this.ok}집 통과! 보증금을 전부 지켰다`:"집은 많다. 다음 집!",this.miss?"sulky":"love",.5)},
 street(){
  fillBox(-20,-20,400,640,lg(0,470,"#ffcf8f","#ffe9c9"));cloud(70,250,.8,"#fff6e6");cloud(316,232,.7,"#fff6e6");
  for(const[x,w,h,c]of[[-14,72,128,"#f2a97a"],[50,58,92,"#e79264"],[262,60,104,"#e79264"],[312,70,150,"#f2a97a"]]){rr(x,456-h,w,h+10,6,c);for(let a=x+12;a<x+w-14;a+=20)for(let b=470-h;b<430;b+=24)rr(a,b,10,13,2,"#ffe6b0")}
  fillBox(-20,448,400,180,"#8c6f63");fillBox(-20,448,400,8,"#1d183630")},
 // 집은 통조림. 높이가 곧 집값이고, 먼저 받는 돈부터 바닥에 쌓인다
 tin(open){
  const h=this.h,x=100,w=160,b=446,H=150,k=H/h.price,top=b-H,wob=Math.sin(this.z*40)*this.dx*.03;cx.save();cx.translate(180,b);cx.rotate(wob);cx.translate(-180,-b);
  shade(180,b+2,200);
  if(!open){box(x,top,w,H,14,"#cfd6e4",5);for(const y of[top+16,b-18]){cx.strokeStyle="#9aa5bd";cx.lineWidth=4;cx.beginPath();cx.moveTo(x+4,y);cx.lineTo(x+w-4,y);cx.stroke()}
   fillBox(x+2.5,top+28,w-5,H-58,"#e8543f");txt("코롱빌라",180,top+48,24,"#fff",null);txt(100+(h.price*37+this.n*13)%800+"호",180,top+71,15,"#ffe3c4",null);for(const q of[124,208])box(q,top+84,28,26,4,"#ffe9a0",3);box(166,top+86,28,36,4,"#7a3b2c",3)}
  else{const c=[[h.bank,"#6fa4f5","은행"],[h.prev,"#79cf73","앞 세입자"],[h.mine,"#ff8fae","나"]];let y=b;cx.globalAlpha=.35;rr(x,top,w,H,14,"#fff");cx.globalAlpha=1;
   const lost=h.bad&&this.sign===1?clamp((this.t-.3)*2.4,0,1):0;
   for(const[v,f,n]of c){if(!v)continue;const q=v*k;y-=q;const me=n==="나";if(me&&lost){cx.save();cx.translate(lost*210,-Math.sin(lost*3)*110);cx.globalAlpha=1-lost*.5}box(x+6,y,w-12,q,5,f,3);if(q>13)txt(n,180,y+q/2+1,Math.min(17,q-2),INK,null);if(me)put(lost||h.bad?"surprised":"love",180,y-24,h.bad?52:64,lost*5);if(me&&lost)cx.restore()}
   cx.strokeStyle=INK;cx.lineWidth=5;cx.beginPath();cx.roundRect(x,top,w,H,14);cx.stroke();
   const s=b-h.sold*k;cx.strokeStyle="#e0263c";cx.lineWidth=4;cx.setLineDash([10,7]);cx.beginPath();cx.moveTo(20,s);cx.lineTo(340,s);cx.stroke();cx.setLineDash([]);rr(8,s-28,86,24,8,"#e0263c");txt("경매로 팔면",51,s-16,14,"#fff",null)}
  cx.lineJoin="round";cx.beginPath();cx.ellipse(180,top-(open?8+Math.min(1,this.t*6)*10:0),w/2+6,9,open?-.16:0,0,7);if(!open||!h.bad){cx.fillStyle="#b9c2d6";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke()}
  cx.restore()},
 hammer(){const q=clamp(this.t/.3,0,1),a=-1.5+1.55*q*q,z=this.t>.9?clamp(1-(this.t-.9)*3,0,1):1;if(z<=0)return;cx.save();cx.globalAlpha=z;cx.translate(330,330);cx.rotate(a);box(-120,-9,124,18,8,"#b87333",4);box(-162,-38,50,76,10,"#8a4b22",5);cx.restore()},
 draw(){
  bg("can",()=>this.street());const h=this.h,show=this.ph==="show";
  // 종이: 집값이 맨 위, 아래로 먼저 받는 순서
  const R=this.rows(),nt=h.note?1:0,ph=20+R.length*27+nt*28;box(16,72,328,ph,14,"#fffdf4",4);
  R.forEach(([a,v,c],i)=>{const q=show?1:clamp((this.t-.1-i*.11)/.1,0,1);if(!q)return;const y=95+i*27;cx.globalAlpha=q;if(i)rr(26,y-12,308,24,7,c);txt(a,36,y,17,INK,null,"left");txt(CAN.won(v)+" 원",324,y,i?19:22,i?INK:"#c8322b",null,"right")});cx.globalAlpha=1;
  if(nt&&(show||this.t>.55))txt(h.note,180,95+R.length*27+2,17,show&&h.stop?"#e0263c":"#5d5873",null,"center",300);
  this.tin(show);if(show&&h.bad&&this.sign===1)this.hammer();
  if(!show){const b=Math.sin(this.z*6)*2;box(52,452+b,256,30,15,"#fff",3);txt('"'+h.push+'"',180,468+b,15,INK,null,"center",236)}
  for(const[x,c,t,i,im]of[[14,"#4f8df7","튄다",0,"walk"],[186,"#f0424f","도장 쾅",1,""]]){const on=this.sign===i;cx.globalAlpha=show&&!on?.35:1;box(x,494+(on?5:0),160,74,22,c,5);if(im)put(im,x+42,530,50);else{box(x+24,514,34,26,6,"#ffe27a",3);rr(x+34,503,14,14,4,"#ffe27a");rr(x+20,538,42,8,3,"#8a1f2a")}txt(t,x+(im?102:106),532,im?28:24,"#fff")}cx.globalAlpha=1;
  if(show&&(h.bad||!this.good)&&(this.t>.35||!this.sign)){const s=h.bad?h.why:`다 더해도 ${CAN.won(h.bank+h.prev+h.mine)} 원. 넉넉한 집`;box(14,574-2,332,28,10,"#1d1836",0);txt(s,180,587,15,"#ffe27a",null,"center",316)}
  fillBox(-20,-20,400,84,"#1d1836");txt(CAN.won(Math.round(this.s/1000)).replace("0,000만","0"),18,32,24,"#ffe27a",null,"left",170);for(let i=0;i<3;i++)txt("♥",204+i*24,32,22,i<this.hp?"#ff6b81":"#4a4468",null);txt(Math.ceil(this.tl)+"초",342,32,24,this.tl<6?"#ff8090":"#fff",null,"right");
  rr(18,56,324*clamp(this.tl/this.SEC,0,1),5,3,this.tl<6?"#ff5d6c":"#ffc14d")}};
