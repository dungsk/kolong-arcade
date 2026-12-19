// 29. 떡메 치기: 박자에 맞춰 치고, 뒤집는 손이 들어오면 멈춘다. 박자표는 mochi.js
GAMES.mochi={sub:"박자 맞춰 떡 치기",name:"떡메 치기",how:"동그라미에 오면 톡! 손은 치지 마요",unit:"개",img:"love",col:"#f6cfd8",
 init(){this.s=0;this.z=0;this.t=0;this.n=0;this.bars=[];this.at=1.5;this.prev="";this.left=5;this.combo=0;this.top=0;this.sq=0;this.sv=0;this.mal=1;this.ow=0;this.say="";this.st=0;this.fin=0;this.bg=0;this.done=[];this.more()},
 more(){while(this.at<this.t+4){const k=MOCHI.kind(this.n,Math.random(),this.prev),b=MOCHI.bar(this.n,k,this.at);this.bars.push({k,n:this.n,at:this.at,...b,hits:b.hits.map(t=>({t,g:""}))});this.prev=k;this.at=b.next;this.n++}},
 talk(s,t=.9){this.say=s;this.st=t},
 lose(why){this.left--;this.combo=0;navigator.vibrate?.([30,30,40]);if(this.left<=0){this.fin=.01;this.why=why}},
 // 손이 절구에 들어온 정도 0~1
 hand(){let v=0;for(const b of this.bars){const[a,c]=b.hand;if(this.t>a-.1&&this.t<c+.1)v=Math.max(v,Math.min(1,(this.t-a+.1)/.12,(c+.1-this.t)/.12))}return v},
 down(){if(this.fin)return;this.mal=0;let h=null;for(const b of this.bars)for(const q of b.hits)if(!q.g&&(!h||Math.abs(q.t-this.t)<Math.abs(h.t-this.t)))h=q;const g=h?MOCHI.judge(h.t-this.t):"";
  if(g){h.g=g;h.e=this.t;this.combo++;this.top=Math.max(this.top,this.combo);const p=MOCHI.score(g,this.combo);this.s+=p;this.sv=g==="perfect"?9:6;this.flash1=.2;snd("crash",g==="perfect"?.55:.7);snd("pop",.55+Math.min(.6,this.combo*.012));navigator.vibrate?.(g==="perfect"?22:12);
   if(p>2){pop(`${this.combo}번 연속! 콩고물 듬뿍`,180,196,27,"#ffe27a");burst(180,372,34,["#e8c27a","#ffe27a","#fff"],430);flash=.3}else pop(g==="perfect"?"쿵!":"콩",180,214,g==="perfect"?44:30,g==="perfect"?"#ffe27a":"#fff");burst(180,378,g==="perfect"?10:5,["#fff","#ffeef2"],g==="perfect"?260:170);return}
  if(this.hand()>.2){this.ow=.8;shake(13);snd("boing",1.8);pop("아야!!",232,236,44,"#ff8f9d");this.talk(any(["거긴 제 손인데요","손이에요 손!","떡 아니에요!","산재 처리 되나요"]),1.2);this.lose("hand")}
  else{snd("clang",.7);shake(6);pop("헛방",150,236,30,"#cfcbe6");this.talk(any(["너무 급해요","박자요 박자"]));this.lose("air")}},
 tick(dt){this.z+=dt;this.ow=Math.max(0,this.ow-dt);this.st=Math.max(0,this.st-dt);this.mal=Math.min(1,this.mal+dt*6);this.sv+=(-this.sq*420-this.sv*13)*dt;this.sq+=this.sv*dt;
  if(this.fin){this.fin+=dt;if(this.fin>.9)finish(this.s,`${MOCHI.line(this.s)}. 최고 ${this.top}번 연속`,this.s>=80?"love":"mung",.05);return}
  const was=this.t;this.t+=dt;this.more();
  for(const b of this.bars){if(b.k==="rest"&&was<b.at-.4&&this.t>=b.at-.4)this.talk("잠깐만요!",.8);if(b.k==="two"&&was<b.at-.4&&this.t>=b.at-.4)this.talk("두 번!",.7);if(was<b.at&&this.t>=b.at)snd("tick",b.k==="rest"?.5:b.n%4?.9:1.2);if(b.n&&b.n%8===0&&was<b.at&&this.t>=b.at){pop("더 빨리!",180,160,30,"#8df0b2")}
   for(const q of b.hits)if(!q.g&&this.t>q.t+MOCHI.GOOD){q.g="late";pop("떡이 식어요",180,214,26,"#b9d0ff");snd("down",1.3);this.lose("late")}}
  this.bars=this.bars.filter(b=>b.next>this.t-1)},
 draw(){
  bg("mochi",()=>{fillBox(-20,-20,400,640,lg(60,420,"#2a3566","#f0a0a0"));ball(286,132,30,"#ffe9b8",0);for(let i=0;i<26;i++)ball(rnd(0,360),rnd(70,210),rnd(.7,1.8),"#ffffffb0",0);oval(40,426,170,96,"#59608f");oval(310,430,190,84,"#4c5382");fillBox(-20,424,400,190,"#f4ead9");fillBox(-20,424,400,5,"#d9c6a6");// 기와집
   cx.fillStyle="#3a3f63";cx.beginPath();cx.moveTo(-10,300);cx.quadraticCurveTo(50,292,78,264);cx.lineTo(150,264);cx.quadraticCurveTo(176,292,200,300);cx.lineTo(200,312);cx.lineTo(-10,312);cx.fill();fillBox(6,312,180,112,"#e9d5b5");for(const x of[6,62,122,178])fillBox(x,312,8,112,"#8a5a3c");for(const x of[24,84,142]){fillBox(x,336,28,52,"#ffefc2");fillBox(x+13,336,2,52,"#8a5a3c");fillBox(x,361,28,2,"#8a5a3c")}for(let i=0;i<11;i++)ball(2+i*19,308,5,"#50567f",0)});
  const q=this.sq,h=this.hand(),H=this.ow>0;
  // 두 코롱이
  shade(70,452,110);put(this.fin?"mung":this.combo>=20?"hearts":"main",66,398,118,0,-1);shade(300,452,104);put(H?"surprised":this.say==="잠깐만요!"&&this.st>0?"sulky":this.combo>=10?"love":"curious",302,400-h*3,112);
  // 절구와 떡
  oval(180,470,82,14,"#1d183630");cx.beginPath();cx.moveTo(112,396);cx.lineTo(128,452);cx.quadraticCurveTo(132,470,150,470);cx.lineTo(210,470);cx.quadraticCurveTo(228,470,232,452);cx.lineTo(248,396);cx.closePath();cx.fillStyle="#a6764c";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke();cx.strokeStyle="#7f5635";cx.lineWidth=3;for(const[y,w]of[[420,54],[444,46]]){cx.beginPath();cx.moveTo(180-w,y);cx.quadraticCurveTo(180,y+7,180+w,y);cx.stroke()}cx.beginPath();cx.ellipse(180,396,68,17,0,0,7);cx.fillStyle="#6d4628";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke();
  const g=1+Math.min(.5,this.s/300),w=52*g**.4*(1+q*.5),t=26*g*(1-q*.85);cx.beginPath();cx.ellipse(180,394-t*.35,w,Math.max(7,t),0,0,7);cx.fillStyle=this.combo>=10?"#f5dfae":"#fff6f4";cx.fill();cx.stroke();if(t>12){cx.beginPath();cx.ellipse(162,386-t*.6,13,4,-.3,0,7);cx.fillStyle="#fff";cx.fill()}
  // 뒤집는 손: 코롱이 발
  if(h>0||H){const x=266-h*62+(H?rnd(-3,3):0),y=372+h*4;cx.lineCap="round";cx.beginPath();cx.moveTo(290,396);cx.quadraticCurveTo(276,366,x,y);cx.strokeStyle=INK;cx.lineWidth=27;cx.stroke();cx.strokeStyle=H?"#ffb3bd":"#fff";cx.lineWidth=20;cx.stroke();if(H){ball(x-2,y-13,9,"#ff6b7c",3)}}
  // 떡메
  const m=this.mal,a=m<1?(m<.25?0:(m-.25)/.75):1,A=-.06-a*a*(3-2*a)*1.05;cx.save();cx.translate(84,372);cx.rotate(A);box(0,-7,104,13,6,"#c98b54",3.5);box(78,-34,36,56,9,"#e3b078",4);fillBox(82,-14,28,4,"#b98450");cx.restore();
  if(this.st>0){cx.font=`800 18px ${FONT}`;const W2=cx.measureText(this.say).width+28,x=Math.min(344-W2/2,296);box(x-W2/2,300,W2,38,18,this.say==="잠깐만요!"?"#ffd0d6":this.say==="두 번!"?"#ffe27a":"#fff",4);txt(this.say,x,318,18,INK,null)}
  // 박자 줄
  box(14,494,332,90,20,"#1d1836",0);fillBox(30,537,300,4,"#3b3466");const X=t=>86+(t-this.t)*150;
  for(const b of this.bars){if(b.k==="rest"){const x=X(b.at);if(x>30&&x<336){txt("잠깐",x,539,17,"#ff8f9d",INK)}}
   for(const z of b.hits){const x=X(z.t);if(x<30||x>336)continue;if(z.g&&z.g!=="late")continue;const r=b.k==="two"?13:16;ball(x,539,r,z.g==="late"?"#6a6688":b.k==="two"?"#ffb84d":"#ffe27a",3)}}
  const near=this.bars.some(b=>b.hits.some(z=>!z.g&&Math.abs(z.t-this.t)<MOCHI.PERFECT));cx.beginPath();cx.arc(86,539,24,0,7);cx.strokeStyle=near?"#8df0b2":"#fff";cx.lineWidth=near?7:4;cx.stroke();
  fillBox(-20,-20,400,84,"#1d1836");txt(this.s+"개",18,32,30,"#ffe27a",null,"left");if(this.combo>2)txt(this.combo+"번 연속",180,32,17,"#8df0b2",null);for(let i=0;i<5;i++){const x=336-i*25,on=i<this.left;cx.globalAlpha=on?1:.25;ball(x,32,10,on?"#fff":"#6a6688",3,false);for(const d of[-6,0,6])ball(x+d,23,3.4,on?"#fff":"#6a6688",1.5,false);cx.globalAlpha=1}}};
