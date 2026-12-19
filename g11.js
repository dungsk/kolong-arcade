// 14. 코롱 미용실: 바리깡으로 털을 밀어 주문한 모양을 만든다. 모양과 채점은 hair.js
GAMES.hair={sub:"밀면 밀린다",name:"코롱 미용실",how:"점선 바깥 털만 쓱쓱 밀기",unit:"점",img:"sulky",col:"#bfe9dc",
 X:180,Y:292,SEC:35,OUT:17,IN:11,
 init(){this.tl=this.SEC;this.s=0;this.n=0;this.z=0;this.wall=[];this.fl=[];this.pile=[];this.ph="cut";this.bag=[];this.bz=0;this.hold=null;this.next()},
 next(){
  if(!this.bag.length)this.bag=[...HAIR.LIST].sort(()=>Math.random()-.5);
  // 첫 손님은 쉬운 모양으로
  if(!this.n){const i=this.bag.findIndex(s=>s.k==="ball");this.bag.push(...this.bag.splice(i,1))}
  this.st=this.bag.pop();this.h=HAIR.grow(this.st.p,rnd(0,6));this.n++;this.ph="cut";this.in=0;this.oops=0;this.face="head";this.fade=this.n>3?2.2:0;this.all=HAIR.left(this.h);snd("boing",1.2)},
 blade(x,y){return[x-this.X,y-this.Y-26]}, // 손가락에 가리지 않게 날이 조금 위에 있다
 down(x,y){
  if(this.ph==="wall"){if(this.in>.6)this.in=99;return}if(this.ph!=="cut"||this.in<.2)return;
  if(y>540){this.done();return}this.hold=this.blade(x,y);this.cut(this.hold,this.hold)},
 move(x,y){if(this.hold){const b=this.blade(x,y);this.cut(this.hold,b);this.hold=b}},
 up(){if(!this.hold)return;this.hold=null;if(this.ph==="cut"&&HAIR.left(this.h)<=this.all*.05)this.done()},
 cut([ax,ay],[bx,by]){
  const dx=bx-ax,dy=by-ay,q=dx*dx+dy*dy||1;let n=0,bad=0;
  for(const o of this.h){if(!o.on||o.f)continue;const t=clamp(((o.x-ax)*dx+(o.y-ay)*dy)/q,0,1),d=Math.hypot(o.x-ax-dx*t,o.y-ay-dy*t);
   if(d>(o.t?this.IN:this.OUT))continue;o.on=false;n++;if(o.t)bad++;
   if(this.fl.length<70)this.fl.push({x:this.X+o.x,y:this.Y+o.y,vx:rnd(-70,70),vy:rnd(-130,-20),a:rnd(0,6),r:rnd(6,11)})}
  if(n&&this.z-this.bz>.07){this.bz=this.z;snd("tick",rnd(.18,.24));shake(2)}
  if(bad){this.oops+=bad;if(this.oops>9){this.oops=-16;snd("warn",1.4);pop(any(["거긴 아닌데!","어? 어어?!","살살 해 주세요","제 털이에요!"]),180,150,28,"#ff5d6c")}}},
 done(){
  this.hold=null;const p=HAIR.match(this.h),w=HAIR.pay(p);this.ph="show";this.in=0;this.pct=p;this.s+=w;this.face=p>=88?"love":p>=75?"curious":p>=62?"surprised":"sulky";flash=.8;
  if(p>=88){snd("up",1.2);burst(180,290,34,["#ff8fb1","#ffe27a","#fff"],430)}else snd(p>=75?"pop":"down",1);
  pop(p>=95?"인생 머리!!":p>=88?"단골 할게요!":p>=75?"뭐… 괜찮네요":p>=62?"모자 있어요?":"사장님 나오라 그래!",180,484,32,p>=75?"#ffe27a":"#ff9fb8");if(w)pop("+"+w,180,210,44,"#fff");
  this.wall.push({c:this.photo(),p,n:this.st.n})},
 // 벽에 걸 사진: 지금 머리를 작은 그림으로 남긴다
 photo(){const c=document.createElement("canvas");c.width=c.height=240;const o=cx;cx=c.getContext("2d");cx.fillStyle=any(["#ffd0dc","#d9c2ff","#ffe9a8","#bfe3ff"]);cx.fillRect(0,0,240,240);cx.scale(.72,.72);cx.translate(166-this.X,166-this.Y);this.fur();put(this.face,this.X+2,this.Y-4,158);cx=o;return c},
 tick(dt){
  this.z+=dt;this.in+=dt;
  for(const f of this.fl){f.vy+=620*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=dt*4;if(f.y>520+f.r){f.dead=1;if(this.pile.length<130)this.pile.push([f.x,522-Math.random()*Math.min(20,this.pile.length*.16),f.r+2])}}this.fl=this.fl.filter(f=>!f.dead);
  if(this.ph==="cut"){if(this.in>.2)this.tl-=dt;if(this.tl<=0){this.tl=0;this.done()}}
  else if(this.ph==="show"){if(this.in>(this.tl?1:1.15)){if(this.tl)this.next();else{this.ph="wall";this.in=0;snd("clang")}}}
  else if(this.ph==="wall"&&this.in>1.1+Math.min(6,this.wall.length)*.22){const b=Math.max(...this.wall.map(w=>w.p)),a=this.wall.reduce((a,w)=>a+w.p,0)/this.wall.length;
   finish(this.s,a>=90?"예약이 석 달 치 밀렸다":a>=80?"손님 "+this.wall.length+"명, 환불 없음":a>=65?"최고 "+b+"점. 나머지는 모자로 가렸다":"강아지들이 모자를 사러 갔다",a>=90?"hearts":a>=80?"love":a>=65?"curious":"sulky",.1)}},
 fur(){
  const on=this.h.filter(o=>o.on);for(const[g,c]of[[12.5,INK],[10,"#fff"]]){cx.beginPath();for(const o of on){cx.moveTo(this.X+o.x+g,this.Y+o.y);cx.arc(this.X+o.x,this.Y+o.y,g,0,6.3)}cx.fillStyle=c;cx.fill("nonzero")}
  cx.strokeStyle="#c3cfe6";cx.lineWidth=2;cx.lineCap="round";cx.beginPath();on.forEach(o=>{const k=Math.abs(Math.round(o.x*7+o.y*13))%5;if(k)return;const x=this.X+o.x,y=this.Y+o.y;cx.moveTo(x+5,y);cx.arc(x,y,5,0,3.6)});cx.stroke()},
 guide(){const p=this.st.p;cx.save();cx.translate(this.X,this.Y);cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));cx.closePath();cx.setLineDash([9,8]);cx.lineDashOffset=-this.z*22;cx.lineJoin="round";cx.lineWidth=4;cx.strokeStyle="#e3243b";cx.stroke();cx.restore()},
 clip(){
  const[x,y]=this.hold||[118,196],k=this.hold?Math.sin(this.z*90)*1.6:0;cx.save();cx.translate(this.X+x+k,this.Y+y);if(!this.hold)cx.rotate(.5);
  box(-13,12,26,74,10,"#5b54d6",4);box(-9,34,18,9,4,"#ffd13d",2.4);box(-17,0,34,16,5,"#e9ecf7",4);cx.fillStyle=INK;for(let i=-13;i<=10;i+=6)cx.fillRect(i,-5,3,7);cx.restore()},
 draw(){
  bg("hair",()=>{
   fillBox(-20,-20,W+40,H+40,"#bfe9dc");for(let y=-20;y<500;y+=46)for(let x=-20+(Math.round(y/46)%2)*23;x<400;x+=46)fillBox(x,y,44,44,"#c9efe3");
   // 거울과 조명
   for(const r of[168,158])ball(180,292,r,r>160?"#ffcf6b":"#eafaff",r>160?5:3,false);cx.save();cx.beginPath();cx.arc(180,292,155,0,7);cx.clip();cx.fillStyle="#ffffff8a";cx.beginPath();cx.moveTo(40,300);cx.lineTo(210,130);cx.lineTo(250,130);cx.lineTo(60,330);cx.fill();cx.restore();
   fillBox(-20,500,W+40,140,"#e9b98c");fillBox(-20,498,W+40,4,INK);for(let i=0;i<9;i++)fillBox(i*46-12,502,2,120,"#cf9a6b")});
  // 돌아가는 이발소 등
  for(const x of[10,324]){box(x,150,26,110,9,"#fff",4);cx.save();cx.beginPath();cx.roundRect(x+2,153,22,104,7);cx.clip();for(let i=-2;i<8;i++){const y=150+i*26+(this.z*26)%26;for(const[c,o]of[["#e3243b",0],["#3b6fe0",13]]){cx.fillStyle=c;cx.beginPath();cx.moveTo(x,y+o);cx.lineTo(x+26,y+o-12);cx.lineTo(x+26,y+o-5);cx.lineTo(x,y+o+7);cx.fill()}}cx.restore();box(x-3,142,32,12,5,"#ffd13d",3);box(x-3,256,32,12,5,"#ffd13d",3)}
  if(this.ph==="wall"){this.gallery();return}
  for(const[x,y,r]of this.pile)ball(x,y,r,"#fff",2.4,false);
  // 의자와 가운
  box(162,470,36,44,6,"#7d82a8",4);const q=Math.min(1,this.in*6),bob=this.ph==="show"?Math.abs(Math.sin(this.in*9))*-6*(this.pct>=75):0;cx.save();cx.translate(0,(this.ph==="cut"&&q<1?(1-q)*60:0)+bob);
  cx.beginPath();cx.moveTo(150,332);cx.quadraticCurveTo(96,400,82,484);cx.quadraticCurveTo(180,512,278,484);cx.quadraticCurveTo(264,400,210,332);cx.closePath();cx.fillStyle="#ff8fb1";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke();cx.fillStyle="#ffffff70";for(const[x,y]of[[118,440],[160,470],[206,452],[244,470],[232,412],[130,400]])ball(x,y,5,"#ffd9e5",0);
  this.fur();put(this.face,this.X+2,this.Y-4,158);
  if(this.ph==="cut"&&(!this.fade||this.in<this.fade))this.guide();cx.restore();
  if(this.ph==="cut")this.clip();
  for(const f of this.fl){cx.save();cx.translate(f.x,f.y);cx.rotate(f.a);ball(0,0,f.r*.75,"#fff",2.4,false);ball(f.r*.6,2,f.r*.5,"#fff",2.4,false);cx.restore()}
  box(14,14,332,16,8,"#fff",3);const k=this.tl/this.SEC;rr(17,17,326*k,10,5,k<.2?"#e3243b":"#5b54d6");
  txt(num(this.s),16,52,30,"#fff",INK,"left");txt(`손님 ${this.n}`,344,52,20,"#fff",INK,"right");
  box(58,74,244,56,18,"#fff",4);txt(this.st.n+" 머리요",180,92,23,"#d7263d",null);txt(this.ph==="cut"&&this.fade&&this.in>this.fade?"점선이 사라졌다! 기억해서 밀기":this.st.say,180,116,15,INK,null,"center",226);
  if(this.ph==="cut"){box(110,546,140,44,14,"#ffe27a",4);txt("다 됐어요!",180,568,20,INK,null)}else txt(this.pct+"%",180,568,36,"#fff")},
 // 자랑하기에 같이 보낼 사진
 after(){this.shot=null;const c=document.createElement("canvas"),o=cx,z=this.in;c.width=W*2;c.height=H*2;cx=c.getContext("2d");cx.scale(2,2);fillBox(0,0,W,H,"#8fd0bd");this.in=99;this.gallery();this.in=z;txt("코롱 미용실",180,540,30,"#fff");txt("dungsk.github.io/kolong-arcade",180,574,15,"#fff",null);cx=o;c.toBlob(b=>{if(b)this.shot=new File([b],"korong-salon.png",{type:"image/png"})},"image/png")},
 gallery(){
  const a=this.wall.slice(-6),c=a.length>4?3:a.length>1?2:1,s=c===1?190:c===2?150:108;if(this.in<99)fillBox(-20,-20,W+40,H+40,"#1d183699");txt("오늘의 손님",180,64,40,"#ffe27a");
  a.forEach((w,i)=>{const t=clamp((this.in-i*.22)*6,0,1);if(!t)return;const r=Math.floor(i/c),x=180+(i%c-(Math.min(c,a.length-r*c)-1)/2)*(s+8),y=(a.length>c?190:280)+r*(s+46);cx.save();cx.translate(x,y);cx.rotate(Math.sin(i*5)*.05);cx.scale(t,t);box(-s/2,-s/2,s,s+34,4,"#fff",3);cx.drawImage(w.c,-s/2+6,-s/2+6,s-12,s-12);txt(`${w.n} ${w.p}%`,0,s/2+14,16,w.p>=75?INK:"#d7263d",null,"center",s-10);cx.restore()})}};
