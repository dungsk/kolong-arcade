// 16. 지옥철: 꾹 누르면 코롱이들이 밀려 들어간다. 터지기 전에 떼면 출발. 버티는 정도는 subway.js
GAMES.subway={sub:"한 명만 더! 한 명만!",name:"지옥철",how:"꾹 눌러 태우고, 터지기 전에 손 떼기",unit:"명",img:"surprised",col:"#bcd0ff",
 X0:26,X1:334,Y0:166,Y1:388,R:27,
 init(){this.s=0;this.z=0;this.d=-1;this.log=[];this.out=[];this.next()},
 next(){this.d++;this.day=SUBWAY.WEEK[this.d];this.max=SUBWAY.limit(this.d,Math.random);this.b=[];this.jump=[];this.load=0;this.heads=0;this.hold=false;this.ph="come";this.t=0;this.w=0;this.bul=0;this.door=0;this.roof=0;this.cr=0;this.left=this.day.hurry||0;snd("clang",.8)},
 down(){if(this.ph==="open"){this.hold=true;this.w=0}},
 up(){if(this.hold){this.hold=false;if(this.ph==="open"&&this.heads)this.shut()}},
 // 문이 닫힌다. 뛰어오르던 사람은 문에 부딪혀 튕겨 나간다
 shut(){for(const j of this.jump)this.out.push({x:j.x,y:400,vx:rnd(-160,160),vy:-rnd(280,460),a:0,w:rnd(-7,7),p:.6,f:"surprised",bag:j.bag});if(this.jump.length)snd("crash",1.8);this.jump=[];this.ph="shut";this.t=0;const k=this.load/this.max,n=SUBWAY.ride(this.load,this.max,this.heads);this.roof=n-this.heads;this.s+=n;this.log.push(n);snd("clang",1.4);shake(5);
  pop(k>=.92?"꽉꽉!! 지붕까지!":k>=.8?"빽빽하다!":k>=.55?"아직 자리 있는데?":"텅텅 비었다…",180,236,36,k>=.8?"#ffe27a":"#fff");pop("+"+n+"명",180,120,40,"#8df0b2");if(k>=.92){snd("up",1);burst(180,170,26,["#ffe27a","#fff","#8df0b2"],400)}},
 board(j){
  this.heads++;this.load+=j.bag?1.6:1;this.b.push({x:j.x,y:this.Y1-30,vx:rnd(-60,60),vy:-rnd(180,320),p:0,a:rnd(-.3,.3),f:j.f,bag:j.bag});snd("pop",.8+this.heads*.03);
  if(this.load>this.max)this.burst()},
 burst(){
  this.ph="boom";this.t=0;this.hold=false;this.log.push(0);flash=1;shake(26);snd("crash",.6);snd("fart",.8);navigator.vibrate?.(120);pop("펑!!!",180,250,84,"#ff5d6c");burst(180,280,60,["#ffe27a","#ff5d6c","#fff","#6f9bff"],640);
  for(const o of this.b)this.out.push({...o,vx:(o.x-180)*rnd(2.4,5)+rnd(-120,120),vy:rnd(-900,-320),w:rnd(-9,9)});this.b=[];this.jump=[]},
 physics(dt){
  const g=this.bul*24,x0=this.X0-g,x1=this.X1+g,y0=this.Y0-g,y1=this.Y1+g*.4,R=this.R,b=this.b;
  for(const o of b){o.vy+=900*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=.96;o.p*=.8;o.ox=o.x;o.oy=o.y}
  for(let k=0;k<4;k++){for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){const p=b[i],q=b[j],r=R*((p.bag?1.2:1)+(q.bag?1.2:1));let dx=q.x-p.x,dy=q.y-p.y;const d=dx*dx+dy*dy;if(d>=r*r)continue;const l=Math.sqrt(d)||1,m=(r-l)/l*.32;dx*=m;dy*=m;p.x-=dx;p.y-=dy;q.x+=dx;q.y+=dy;const f=(r-l)/r*.18;p.p+=f;q.p+=f}
   for(const o of b){const r=R*.8;o.x=clamp(o.x,x0+r,x1-r);o.y=clamp(o.y,y0+r,y1-r)}}
  for(const o of b){o.vx+=(o.x-o.ox)/dt*.3;o.vy+=(o.y-o.oy)/dt*.45;o.vx=clamp(o.vx,-500,500);o.vy=clamp(o.vy,-600,600)}},
 tick(dt){
  this.z+=dt;this.t+=dt;const st=SUBWAY.strain(this.load,this.max);
  this.door+=((this.ph==="open"?1:0)-this.door)*Math.min(1,dt*(this.ph==="open"?14:22));this.bul+=((this.ph==="boom"?0:st)-this.bul)*Math.min(1,dt*12);
  if(this.b.length)this.physics(Math.max(dt,.004));
  for(const o of this.out){o.vy+=1500*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.w*dt}this.out=this.out.filter(o=>o.y<720);
  if(this.ph==="come"){if(this.t>.5){this.ph="open";this.t=0;if(held)this.hold=true}}
  else if(this.ph==="open"){
   if(this.left){this.left-=dt;if(this.left<=0){this.left=0;pop("문 닫습니다!",180,300,32,"#ff9fb8");this.hold=false;this.shut();return}}
   if(this.hold){this.w-=dt;if(this.w<=0){this.w+=1/(this.day.rate*(1+Math.min(.5,this.t*.12)));this.jump.push({x:rnd(146,214),t:0,f:any(["head","head","sulky","mung","surprised"]),bag:Math.random()<(this.day.bag||0)})}}
   for(const j of this.jump){j.t+=dt*5.5;if(j.t>=1){j.done=1;this.board(j);if(this.ph!=="open")return}}this.jump=this.jump.filter(j=>!j.done);
   if(st>.25){this.cr-=dt*(1+st*5);if(this.cr<0){this.cr=.5;snd("tick",.16+st*.2);if(st>.5)shake(2+st*4);if(st>.62&&Math.random()<.5)pop(any(["삐걱","으윽","내 발!","숨 막혀","밀지 마요!","꺄악"]),rnd(80,280),rnd(190,330),22,"#ffe27a")}}}
  else if(this.t>(this.ph==="boom"?1.25:1.35)){if(this.d<4)this.next();else{const z=this.log.filter(n=>!n).length;this.ph="end";finish(this.s,z>2?`열차 ${z}대가 터졌다. 오늘은 걸어가자`:this.s>=170?"한 명도 못 내렸다":this.s>=110?"발이 바닥에 안 닿는다":"이 정도면 앉아서 가겠는데?",this.s>=170?"hearts":z>2?"sulky":"curious",.1)}}},
 // 지금 열차가 얼마나 옆으로 가 있나
 slide(){return this.ph==="come"?-420*(1-Math.min(1,this.t/.42))**2:this.ph==="shut"&&this.t>.6?((this.t-.6)/.7)**2*460:0},
 face(o,red){
  const s=clamp(o.p,0,1),w=this.R*2.95;if(o.bag){cx.save();cx.translate(o.x,o.y);cx.rotate(o.a);box(-41,-22,82,58,17,"#3fa37a",3.4);box(-22,6,44,22,7,"#2f8462",2.6);cx.restore()}
  put(red&&o.f==="head"?"sulky":o.f,o.x,o.y+(o.f==="surprised"?-9:0),o.f==="surprised"?w*.95:w,o.a,1+s*.16,1-s*.14)},
 draw(){
  const tint=["#dfe8ff","#e9f6dc","#cfd8e6","#ffe9cf","#ffdcec"][this.d];
  bg("sub"+this.d,()=>{
   fillBox(-20,-20,W+40,H+40,tint);for(let y=-20;y<430;y+=34)for(let x=-20;x<400;x+=58){cx.fillStyle="#ffffff66";cx.fillRect(x+(Math.round(y/34)%2)*29,y,55,31)}
   fillBox(-20,404,W+40,26,"#4b5270");for(let x=-20;x<400;x+=34)fillBox(x,404,16,26,"#39405c");
   fillBox(-20,430,W+40,220,"#c9cfde");fillBox(-20,430,W+40,5,INK);fillBox(-20,438,W+40,17,"#ffcf3f");for(let x=-14;x<380;x+=17)ball(x,446.5,4,"#e2ab1d",0,false);
   box(74,82,212,34,8,"#2f55d4",4);txt("코롱역",180,100,20,"#fff",null)});
  const dx=this.slide(),st=SUBWAY.strain(this.load,this.max),g=this.bul*24,jx=this.ph==="open"&&st>.3?rnd(-1,1)*st*3.4:0;
  if(this.ph!=="boom"){
   cx.save();cx.translate(dx+jx,0);
   // 지붕 손님
   for(let i=0;i<this.roof;i++)if(this.t>.12+i*.05)put("head",180+(i-(this.roof-1)/2)*36,126-g+Math.abs(Math.sin(this.z*9+i))*-7,44,Math.sin(this.z*8+i)*.12);
   // 바퀴와 몸통: 꽉 찰수록 배가 나온다
   for(const x of[62,110,250,298])ball(x,406,15,"#39405c",4);
   const X=14-g,Y=142-g,w=332+2*g,h=258+g*1.3,body=q=>{cx.beginPath();cx.moveTo(X+26,Y+q);cx.quadraticCurveTo(180,Y-g*1.1+q,X+w-26,Y+q);cx.quadraticCurveTo(X+w,Y+q,X+w,Y+30);cx.quadraticCurveTo(X+w+g*.9,Y+h/2,X+w,Y+h-14);cx.lineTo(X+w-12,Y+h);cx.lineTo(X+12,Y+h);cx.lineTo(X,Y+h-14);cx.quadraticCurveTo(X-g*.9,Y+h/2,X,Y+30);cx.quadraticCurveTo(X,Y+q,X+26,Y+q);cx.closePath()};
   body(0);cx.fillStyle="#34406b";cx.fill();cx.save();cx.clip();fillBox(-60,this.Y0-60,480,300,"#5a6796");
   for(const x of[70,130,230,290]){fillBox(x-2,130,4,46,"#cfd6ea");cx.lineWidth=4;cx.strokeStyle="#cfd6ea";cx.beginPath();cx.arc(x,184,9,0,7);cx.stroke()}
   for(const o of this.b)this.face(o,st>.4);
   if(st>.3){cx.fillStyle=`rgba(255,60,70,${(st-.3)*.36})`;cx.fillRect(-60,60,480,400)}
   if(this.day.fog){cx.fillStyle="#e6eef7d8";cx.fillRect(-60,60,480,400);txt(st>.5?"살려 줘":"ㅎㅎ",92,232,30,"#8fa3bd",null);txt("♡",270,250,40,"#8fa3bd",null)}
   cx.fillStyle="#ffffff2b";cx.beginPath();cx.moveTo(40,400);cx.lineTo(130,140);cx.lineTo(168,140);cx.lineTo(78,400);cx.fill();
   // 문 두 짝
   for(const s of[-1,1]){const x=180+s*(this.door*46)+(s<0?-47:0);cx.fillStyle="#ffffff24";cx.fillRect(x,176-g,47,240);cx.strokeStyle=INK;cx.lineWidth=4;cx.strokeRect(x,172-g,47,250);cx.strokeStyle="#ffffffa0";cx.lineWidth=2.4;cx.strokeRect(x+5,178-g,37,190)}
   fillBox(-60,Y+h-28,480,40,"#f4f6fd");fillBox(-60,Y+h-28,480,4,INK);fillBox(-60,Y+h-18,480,9,"#2f55d4");cx.restore();
   body(0);cx.strokeStyle=INK;cx.lineWidth=6;cx.stroke();
   box(X+16,Y+10,74,20,6,INK,0);txt(this.day.n,X+53,Y+20,13,"#ffb03d",null);
   if(st>.66){cx.strokeStyle=INK;cx.lineWidth=3;for(const[x,y,k]of[[X+w-40,Y+60,1],[X+30,Y+120,-1],[X+w-70,Y+200,1]]){cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+12*k,y+10);cx.lineTo(x+4*k,y+18);cx.lineTo(x+18*k,y+32);cx.stroke()}}
   cx.restore()}
  for(const j of this.jump){const q=j.t,y=520-(520-350)*q-Math.sin(q*3.1)*38;this.face({x:180+(j.x-180)*q+(j.x-180)*1.2*(1-q),y,p:0,a:(1-q)*.5,f:j.f,bag:j.bag})}
  // 줄 선 사람들
  for(let r=0;r<3;r++)for(let i=0;i<8;i++){const k=(i*5+r*3)%7,hop=this.hold?Math.abs(Math.sin(this.z*16+i*1.7+r))*9:Math.abs(Math.sin(this.z*3+i+r))*2;put(k===1?"sulky":k===4?"mung":"head",10+i*50+(r%2)*-24,496+r*42-hop,62)}
  if(this.ph==="open"&&!this.heads&&!this.hold&&!this.jump.length){const p=1+Math.sin(this.z*9)*.05;cx.save();cx.translate(180,292);cx.scale(p,p);box(-92,-34,184,68,22,"#ffe27a",5);txt("꾹 눌러!",0,2,36,INK,null);cx.restore()}
  if(this.ph==="come"||this.ph==="open"&&this.t<.7)txt(this.day.say,180,136,24,"#fff",INK,"center",320);
  for(const o of this.out)this.face(o,false);
  // 위: 지금까지 태운 사람, 이번 열차, 요일
  txt(num(this.s)+"명",16,32,34,"#fff",INK,"left");
  for(let i=0;i<5;i++){const x=222+i*29,n=this.log[i],on=i===this.d;box(x-13,15,26,32,7,n===0?"#ff6b7d":n?"#8df0b2":on?"#ffe27a":"#fff",3);txt("월화수목금"[i],x,32,15,INK,null)}
  if(this.ph==="open"&&this.heads)txt(this.heads,166,58,38+st*14,st>.6?"#ff5d6c":"#ffe27a");
  if(this.left&&this.ph==="open"){box(96,122,168,12,6,"#fff",3);rr(99,125,162*this.left/this.day.hurry,6,3,"#e3243b")}}};
