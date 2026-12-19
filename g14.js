// 17. 묻지 마 결재: 상냥한 AI 코롱이가 명령을 들고 온다. 읽고 승인 아니면 반려. 서류는 stamp.js
GAMES.stamp={sub:"AI가 결재 올렸다",name:"묻지 마 결재",how:"검은 칸을 읽고 승인 아니면 반려 쾅!",unit:"점",img:"mung",col:"#cfd8f5",
 SEC:38,MAX:6,
 init(){this.s=0;this.tl=this.SEC;this.z=0;this.deck=[];this.run=0;this.n=0;this.hp=3;this.bad=[];this.slap=0;this.fire=[];this.next()},
 next(){if(!this.deck.length)this.deck=STAMP.deal(Math.random).reverse();this.c=this.deck.pop();this.ph="ask";this.t=0;this.n++;this.pick=-1;snd("boing",1.5)},
 down(x,y){
  if(this.ph==="show"){if(this.t>(this.good?.3:.8))this.t=99;return}
  if(this.ph==="report"){if(this.t>.8)this.t=99;return}
  if(this.ph!=="ask"||this.t<.12)return;if(y>330||Math.abs(x-180)>70)this.stamp(x>180?1:0)},
 stamp(ok){
  const c=this.c,max=this.MAX;this.pick=ok;this.good=ok===c.ok;this.slap=1;this.ph="show";const t=this.t;this.t=0;shake(9);snd("crash",1.3);navigator.vibrate?.(30);
  if(this.good){const v=STAMP.points(t,max,this.run);this.run++;this.s+=v;pop("+"+v,ok?285:75,470,36,"#8df0b2");snd("pop",1+Math.min(1,this.run*.07));if(this.run%5===0){pop(this.run+"장 연속!",180,150,34,"#ffe27a");snd("up",1.1)}}
  else{this.run=0;this.bad.push(c);
   if(ok){this.hp--;flash=1;shake(22);snd("fart",.7);snd("down",.8);burst(180,300,46,["#ff5d6c","#ffb03d","#fff"],560);for(let i=0;i<9;i++)this.fire.push({x:rnd(0,360),y:rnd(560,620),r:rnd(26,60),p:rnd(0,6)});pop(any(["사고 쳤다!!","안 돼에에!","누가 승인했어!!"]),180,150,42,"#ff5d6c")}
   else{this.tl=Math.max(.01,this.tl-3);snd("down",1.4);pop("멀쩡한 서류인데… -3초",180,150,28,"#ffb8c4")}}},
 tick(dt){
  this.z+=dt;this.t+=dt;this.slap=Math.max(0,this.slap-dt*7);
  if(this.ph==="ask"){this.tl-=dt;if(this.tl<=0){this.tl=0;this.close()}}
  else if(this.ph==="show"){if(this.t>(this.good?.85:2.3)){this.fire=[];if(this.hp<=0||this.tl<=0)this.close();else this.next()}}
  else if(this.t>1.2+Math.min(3,this.bad.length)*1.1){const a=this.bad.find(c=>!c.ok),n=this.n-1;
   finish(this.s,this.hp<=0?`마지막 사고: ${this.bad[this.bad.length-1].cmd}`:!this.bad.length?`${n}장 모두 정답. AI가 무서워하는 팀장`:a?`그래도 ${a.cmd}, 이건 막았어야지`:"꼼꼼한 건 좋은데 일이 안 끝난다",this.hp<=0?"surprised":this.bad.length?"curious":"hearts",.1)}},
 close(){if(!this.bad.length){this.t=99;this.ph="report";return}this.ph="report";this.t=0;snd("clang",.8)},
 code(s,x,y,size,c,w){const F=/[가-힣]/.test(s)?FONT:"Consolas,Menlo,monospace";cx.font=`700 ${size}px ${F}`;const k=cx.measureText(s).width;if(k>w)cx.font=`700 ${size*w/k}px ${F}`;cx.textAlign="center";cx.textBaseline="middle";cx.fillStyle=c;cx.fillText(s,x,y)},
 mark(ok,x,y,s,r){cx.save();cx.translate(x,y);cx.rotate(r);cx.scale(s,s);const c=ok?"#2f55d4":"#e3243b";cx.strokeStyle=c;cx.lineWidth=7;cx.beginPath();cx.roundRect(-62,-34,124,68,10);cx.stroke();cx.lineWidth=2.5;cx.beginPath();cx.roundRect(-54,-26,108,52,6);cx.stroke();txt(ok?"승인":"반려",0,2,42,c,null);cx.restore()},
 button(ok,x){const on=this.ph!=="ask"&&this.pick===ok,y=492+(on?this.slap*-26+8:0),c=ok?"#2f55d4":"#e3243b";shade(x,580,150);box(x-22,y-52,44,62,16,"#c98549",4);ball(x,y-56,24,"#e0a468",4);box(x-66,y+6,132,72,16,c,5);txt(ok?"승인":"반려",x,y+44,36,"#fff",null)},
 draw(){
  bg("stamp",()=>{fillBox(-20,-20,W+40,H+40,"#cfd8f5");for(let x=-20;x<400;x+=40)fillBox(x,-20,20,360,"#c5cff0");box(196,66,130,66,6,"#fff",4);fillBox(202,72,118,54,"#9fd4ff");cloud(250,110,.5);cloud(300,90,.4);fillBox(257,66,6,66,INK);
   fillBox(-20,330,W+40,300,"#a86b3f");fillBox(-20,328,W+40,6,INK);for(let y=372;y<620;y+=44)fillBox(-20,y,W+40,3,"#945a32")});
  if(this.ph==="report"){this.report();return}
  const c=this.c,q=Math.min(1,this.t*6),out=this.ph==="show"&&this.good?clamp((this.t-.6)/.25,0,1):0,boom=this.ph==="show"&&!this.good&&this.pick;
  // AI 코롱이: 넥타이를 매고 결과에 따라 표정이 바뀐다
  const f=this.ph==="ask"?(c.ok?"main":"main"):this.good?(c.ok?"hearts":"sulky"):boom?"surprised":"mung",hop=Math.abs(Math.sin(this.z*5))*-4;put(f,92,226+hop,f==="hearts"||f==="main"?150:130);if(f==="main"||f==="hearts"){cx.fillStyle="#e3243b";cx.strokeStyle=INK;cx.lineWidth=3;cx.beginPath();cx.moveTo(88,262+hop);cx.lineTo(102,262+hop);cx.lineTo(99,272+hop);cx.lineTo(106,296+hop);cx.lineTo(95,306+hop);cx.lineTo(84,296+hop);cx.lineTo(91,272+hop);cx.closePath();cx.fill();cx.stroke()}
  // 말풍선
  {const w=178,x=172,y=160;box(x,y,w,74,18,"#fff",4);cx.fillStyle="#fff";cx.beginPath();cx.moveTo(x+4,y+32);cx.lineTo(x-16,y+46);cx.lineTo(x+4,y+54);cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.8;cx.beginPath();cx.moveTo(x,y+32);cx.lineTo(x-16,y+46);cx.lineTo(x,y+54);cx.stroke();
   const s=c.say,cut=s.length>12?(()=>{const m=s.length/2;let b=-1;for(let i=0;i<s.length;i++)if(s[i]===" "&&Math.abs(i-m)<Math.abs(b-m))b=i;return b})():-1;if(cut>0){txt(s.slice(0,cut),x+w/2,y+25,19,INK,null,"center",w-20);txt(s.slice(cut+1),x+w/2,y+50,19,INK,null,"center",w-20)}else txt(s,x+w/2,y+38,20,INK,null,"center",w-20)}
  // 서류
  cx.save();cx.translate(180+(this.pick?1:-1)*out*420,(1-q)*-60);cx.rotate(-.015+out*.3*(this.pick?1:-1));cx.globalAlpha=q;box(-158,296,316,118,8,"#fffdf4",4);txt("결재 서류",-140,313,13,"#8a8399",null,"left");txt(`${this.n}번째`,140,313,13,"#8a8399",null,"right");
  rr(-144,326,288,50,9,INK);this.code(c.cmd,0,352,24,this.ph==="show"?(c.ok?"#8df0b2":"#ff8b97"):"#ffe27a",268);
  if(this.ph==="show")txt(c.why,0,395,18,c.ok?"#1f7a4a":"#d7263d",null,"center",296);else txt("실행해도 될까요?",0,395,17,INK,null);
  if(this.ph==="show"&&this.t>.04)this.mark(this.pick,this.pick?104:-104,318,.72+this.slap*1.2,this.pick?.16:-.2);cx.globalAlpha=1;cx.restore();
  this.button(0,92);this.button(1,268);
  for(const o of this.fire){const a=Math.sin(this.z*11+o.p)*7,h=o.r*(1.6+Math.sin(this.z*15+o.p)*.25);for(const[k,c]of[[1,"#ff5d3d"],[.62,"#ffb03d"],[.32,"#ffe27a"]]){cx.fillStyle=c;cx.beginPath();cx.moveTo(o.x-o.r*k,612);cx.quadraticCurveTo(o.x-o.r*k,612-h*k*.7,o.x+a,612-h*k*1.5);cx.quadraticCurveTo(o.x+o.r*k,612-h*k*.7,o.x+o.r*k,612);cx.fill()}}
  // 위: 점수, 남은 목숨, 시간
  txt(num(this.s),16,32,34,"#fff",INK,"left");for(let i=0;i<3;i++)put(i<this.hp?"head":"sulky",238+i*44,34,40,0,1,1);if(this.hp<3)for(let i=this.hp;i<3;i++)txt("X",238+i*44,34,30,"#ff5d6c");
  box(14,58,170,14,7,"#fff",3);const k=this.tl/this.SEC;rr(17,61,164*k,8,4,k<.2?"#e3243b":"#5b54d6");if(this.run>1)txt(this.run+"장 연속",16,92,20,"#ffe27a",INK,"left")},
 // 끝나면 틀린 서류를 다시 보여 준다. 여기서 외워진다
 report(){
  fillBox(-20,-20,W+40,H+40,"#1d183699");txt("오늘의 사고 보고서",180,76,34,"#ffe27a");
  this.bad.slice(-4).forEach((c,i)=>{const t=clamp((this.t-.2-i*.3)*6,0,1);if(!t)return;cx.save();cx.translate(180,166+i*108);cx.scale(t,t);box(-160,-46,320,94,10,"#fffdf4",4);rr(-148,-36,296,40,8,INK);this.code(c.cmd,0,-15,21,c.ok?"#8df0b2":"#ff8b97",280);txt((c.ok?"승인해도 됨. ":"")+c.why,0,26,17,c.ok?"#1f7a4a":"#d7263d",null,"center",300);cx.restore()});
  if(this.t>1)txt("누르면 넘어가요",180,590,15,"#fff",null)}};
