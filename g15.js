// 18. 코롱이 목욕탕: 때 밀고, 물 끼얹고, 흔들어 말린다. 젖으면 홀쭉, 마르면 빵빵. 손님과 무게는 bath.js
GAMES.bath={sub:"젖으면 홀쭉해짐",name:"코롱이 목욕탕",how:"때 밀고, 물 좍, 좌우로 탈탈!",unit:"g",img:"love",col:"#bfeee8",
 SEC:45,X:180,Y:318,DW:236,ST:13,R:38,POUR:3,SHAKE:7,
 init(){this.s=0;this.tl=this.SEC;this.z=0;this.n=0;this.deck=[];this.tea=[];this.drop=[];this.fin=0;this.hand=null;this.next()},
 // 코롱이 그림의 투명하지 않은 곳만 때가 묻는다
 next(){
  if(!this.deck.length)this.deck=BATH.deal(Math.random).reverse();this.c=this.deck.pop();this.ph="rub";this.t=0;this.n++;this.loot=BATH.loot(Math.random);this.pour=0;this.sh=BATH.shaker();this.thin=1;this.rot=0;this.vr=0;this.wave=0;this.done=0;this.shot=rnd(.35,.8);snd("boing",1.1);
  const i=IMG.main,w=this.DW,h=this.DH=w*i.naturalHeight/i.naturalWidth,d=this.dirt||(this.dirt=document.createElement("canvas")),q=2;d.width=w*q;d.height=h*q;const g=d.getContext("2d",{willReadFrequently:true});
  g.globalCompositeOperation="source-over";g.drawImage(i,0,0,d.width,d.height);
  if(!this.cellsAt){const p=g.getImageData(0,0,d.width,d.height).data;this.cellsAt=[];for(let y=this.ST/2;y<h-34;y+=this.ST)for(let x=this.ST/2;x<w;x+=this.ST)if(p[((y*q|0)*d.width+(x*q|0))*4+3]>200)this.cellsAt.push([x,y])}
  g.globalCompositeOperation="source-in";g.fillStyle=this.c.col;g.fillRect(0,0,d.width,d.height);g.globalCompositeOperation="source-atop";
  for(let k=0;k<60;k++){g.globalAlpha=rnd(.08,.3);g.fillStyle=k%3?"#1d1836":"#fff";g.beginPath();g.ellipse(rnd(0,d.width),rnd(0,d.height),rnd(8,46),rnd(6,30),rnd(0,3),0,7);g.fill()}g.globalAlpha=1;
  this.cell=this.cellsAt.map(([x,y])=>({x,y,v:1}))},
 brush(){if(this.br)return this.br;const c=this.br=document.createElement("canvas");c.width=c.height=this.R*4;const g=c.getContext("2d"),r=this.R*2,a=g.createRadialGradient(r,r,r*.35,r,r,r);a.addColorStop(0,"#000");a.addColorStop(1,"#0000");g.fillStyle=a;g.fillRect(0,0,r*2,r*2);return c},
 down(x,y){this.hand=[x,y];if(this.ph==="pour")this.splash(x);if(this.ph==="rub")this.rub(x,y,14);if(this.ph==="shake")this.sh.lift()},
 move(x,y){
  const p=this.hand;this.hand=[x,y];if(!p)return;
  if(this.ph==="rub"&&held){const d=Math.hypot(x-p[0],y-p[1]),n=Math.min(8,Math.ceil(d/14));for(let i=1;i<=n;i++)this.rub(p[0]+(x-p[0])*i/n,p[1]+(y-p[1])*i/n,d/n)}
  if(this.ph==="shake"&&held){this.vr+=(x-p[0])*.02;if(this.sh.move(x))this.wag()}},
 up(){if(this.ph==="shake")this.sh.lift();this.hand=null},
 rub(x,y,d){
  if(!d)return;const lx=x-this.X+this.DW/2,ly=y-this.Y+this.DH/2,k=d*.036/this.c.hard,R=this.R;let got=0;
  for(const c of this.cell){if(!c.v)continue;const q=Math.hypot(c.x-lx,c.y-ly);if(q<R){const e=Math.min(c.v,k*(1.25-q/R));c.v-=e;if(c.v<.12){got+=c.v;c.v=0}got+=e}}
  if(!got)return;const g=this.dirt.getContext("2d");g.globalCompositeOperation="destination-out";g.globalAlpha=Math.min(1,k*1.05);g.drawImage(this.brush(),(lx-R)*2,(ly-R)*2,R*4,R*4);g.globalAlpha=1;
  this.s+=BATH.grams(got/this.cell.length,this.c.hard);this.vr+=rnd(-.12,.12);
  this.roll=(this.roll||0)+got;if(this.roll>2.2){this.roll=0;this.tea.push({x:x+rnd(-18,18),y:y+rnd(4,20),vx:rnd(-70,70),vy:rnd(-130,-20),a:rnd(0,6),l:rnd(12,26),b:rnd(-9,9),t:1.5});if(this.tea.length>46)this.tea.shift();snd("pop",rnd(.5,.9))}
  const left=this.cell.reduce((a,c)=>a+c.v,0)/this.cell.length;this.done=1-left;
  if(this.loot&&this.done>this.shot){const l=this.loot;this.loot=null;this.s+=l.g;pop(l.name+" 나옴! +"+l.g+"g",180,150,30,"#ffe27a");burst(x,y,14,["#ffe27a","#fff"],320);snd("up",1.2);navigator.vibrate?.(20)}
  if(left<.05){for(const c of this.cell){this.s+=BATH.grams(c.v/this.cell.length,this.c.hard);c.v=0}this.ph="pour";this.t=0;this.done=1;pop("때 끝!",180,200,40,"#fff");snd("up",1.5)}},
 splash(x){
  if(this.t<.12)return;this.t=0;this.pour++;this.wave=1;this.thin=1-.19*this.pour;shake(12);snd("crash",1.7);navigator.vibrate?.(25);
  for(let i=0;i<26;i++)this.wet(rnd(90,270),rnd(170,300),rnd(-260,260),rnd(-320,40));pop(["앗 차거!","으아아","홀쭉!!"][this.pour-1],180,150,[34,38,50][this.pour-1],"#c9f4ff");
  if(this.pour>=this.POUR){this.ph="shake";this.t=0;this.sh=BATH.shaker();snd("fart",1.6)}},
 wet(x,y,vx,vy){this.drop.push({x,y,vx,vy,r:rnd(3,8),t:rnd(.5,1.1)});if(this.drop.length>110)this.drop.shift()},
 wag(){
  const n=this.sh.n;this.t=0;snd("boing",1+n*.12);shake(4+n);this.vr+=(n%2?1:-1)*2.4;for(let i=0;i<14;i++){const a=rnd(0,6.3);this.wet(180+Math.cos(a)*40,310+Math.sin(a)*70,Math.cos(a)*rnd(200,460),Math.sin(a)*rnd(200,420)-90)}this.thin=.43+.02*n;
  if(n>=this.SHAKE){this.ph="poof";this.t=0;this.s+=30;flash=.8;shake(20);snd("up",.9);snd("crash",2.2);burst(180,310,44,["#fff","#e9fbff","#ffd9e6"],460);pop("뽀송!! +30g",180,140,46,"#fff");navigator.vibrate?.([20,30,40])}},
 tick(dt){
  this.z+=dt;this.t+=dt;this.wave=Math.max(0,this.wave-dt*2.6);this.vr+=-this.rot*90*dt;this.vr*=Math.exp(-7*dt);this.rot=clamp(this.rot+this.vr*dt,-.5,.5);
  for(const p of this.tea){p.t-=dt;p.vy+=760*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=4*dt}this.tea=this.tea.filter(p=>p.t>0&&p.y<468);
  for(const p of this.drop){p.t-=dt;p.vy+=820*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}this.drop=this.drop.filter(p=>p.t>0);
  if(this.ph==="poof"){if(this.t>.8)this.tl<=0?this.close():this.next();return}
  this.tl-=dt;if(this.tl<=5&&Math.ceil(this.tl)!==Math.ceil(this.tl+dt)&&this.tl>0)snd("tick");
  if(this.tl<=0){this.tl=0;this.close()}},
 close(){const k=this.n-(this.ph==="poof"?0:1);finish(this.s,`코롱이 ${k}마리 뽀송. 오늘 민 때는 ${BATH.noodles(this.s)}`,k>3?"hearts":k?"love":"sulky",.6)},
 tile(){
  fillBox(-20,-20,400,640,"#8fdcd5");for(let y=-20;y<470;y+=30)for(let x=-20;x<380;x+=30)rr(x+1.5,y+1.5,27,27,4,(x*7+y*3)%11===0?"#c9f3ee":(x+y)%4?"#a6e6df":"#b4ebe5");
  box(18,96,104,128,10,"#eafcff",4);cx.save();cx.beginPath();cx.roundRect(22,100,96,120,8);cx.clip();cx.fillStyle="#ffffffb0";cx.beginPath();cx.moveTo(30,220);cx.lineTo(80,100);cx.lineTo(104,100);cx.lineTo(54,220);cx.fill();cx.restore();
  box(246,96,98,92,8,"#fffdf2",4);txt("때밀이",295,116,20,"#e0393f",null);txt("전신 뼈다귀 1",295,142,13,INK,null);txt("외상 안 됨",295,164,13,INK,null);
  rr(254,206,82,8,4,"#7a5a3c");for(const[x,c]of[[268,"#ffe27a"],[292,"#ff9fc0"],[316,"#8ec5ff"]]){box(x-8,184,17,23,5,c,3);rr(x-4,179,9,6,2,"#fff")}
  fillBox(-20,468,400,160,"#5dbdb5");for(let x=-20;x<380;x+=40)for(let y=0;y<4;y++)rr(x+(y%2)*20+1.5,486+y*36,37,33,5,y%2?"#6bcac2":"#62c2ba")},
 arrow(){const q=Math.sin(this.z*7);cx.save();cx.globalAlpha=.95;if(this.ph==="rub"){const a=this.z*5;this.towel(180+Math.cos(a)*58,330+Math.sin(a*2)*44,.2*Math.cos(a))}else if(this.ph==="pour"){if(!this.wave)this.bowl(282,236+q*9,-.35)}else{txt("<",58+q*9,330,60,"#fff");txt(">",302+q*9,330,60,"#fff")}cx.restore()},
 towel(x,y,a){cx.save();cx.translate(x,y);cx.rotate(a);box(-27,-34,54,68,12,"#35b36b",4);cx.strokeStyle="#1f8a4e";cx.lineWidth=3;for(let i=-1;i<2;i++){cx.beginPath();cx.moveTo(-20,i*15);cx.lineTo(20,i*15);cx.stroke()}rr(-26,22,52,9,4,"#fff6c9");cx.restore()},
 bowl(x,y,a){cx.save();cx.translate(x,y);cx.rotate(a);cx.beginPath();cx.moveTo(-46,-16);cx.quadraticCurveTo(-36,32,0,32);cx.quadraticCurveTo(36,32,46,-16);cx.closePath();cx.fillStyle="#ffb43c";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();cx.beginPath();cx.ellipse(0,-16,46,12,0,0,7);cx.fillStyle="#bfeaff";cx.fill();cx.stroke();cx.restore()},
 dog(){
  const X=this.X,Y=this.Y,foot=Y+this.DH/2;cx.save();cx.translate(X,foot);cx.rotate(this.rot*.55);const en=this.n>1?clamp(this.t/.22,0,1):1;
  if(this.ph==="rub"){const b=this.t<.5?1+.12*Math.sin(this.t*18)*(1-this.t*2):1;cx.translate(0,(1-en)*60);cx.scale(1/b,b);put("main",0,-this.DH/2,this.DW);cx.globalCompositeOperation="multiply";cx.drawImage(this.dirt,-this.DW/2,-this.DH,this.DW,this.DH);cx.globalCompositeOperation="source-over"}
  else if(this.ph==="poof"){const q=clamp(this.t/.16,0,1),z=q<1?.5+.95*q:1.45-Math.min(.2,(this.t-.16)*.9)+.04*Math.sin(this.t*30);put("love",0,-this.DH*.5*Math.min(1.15,z),this.DW*.92,0,z,Math.min(1.25,z))}
  else{const w=this.thin,n=this.ph==="pour"&&!this.pour?"main":this.ph==="shake"&&this.t>.35?"sulky":"surprised",W0=n==="main"?this.DW:n==="sulky"?this.DW*1.12:this.DW*.86,h=W0*IMG[n].naturalHeight/IMG[n].naturalWidth,sy=n==="main"?1:n==="sulky"?1.12:.95;put(n,0,-h*sy/2+(n==="sulky"?14:8),W0,0,w,sy)}
  cx.restore()},
 draw(){
  bg("bath",()=>this.tile());
  cx.fillStyle="#ffffff30";for(let i=0;i<5;i++){const q=(this.z*.12+i*.2)%1;cx.globalAlpha=Math.sin(q*3.14)*.5;cloud(50+i*66+Math.sin(this.z+i)*14,460-q*330,.8+q*.7)}cx.globalAlpha=1;
  shade(180,470,240);this.dog();
  cx.lineCap="round";for(const p of this.tea){cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);for(const[w,c]of[[7,INK],[4,"#d8cfc0"]]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(-p.l/2,0);cx.quadraticCurveTo(0,p.b*2,p.l/2,0);cx.stroke()}cx.restore()}
  // 탕: 앞 테두리가 발을 가린다
  oval(180,452,158,20,"#d9f7ff");cx.strokeStyle="#fff";cx.lineWidth=2.5;for(let i=0;i<3;i++){cx.globalAlpha=.8;cx.beginPath();cx.ellipse(180,452,(50+(this.z*26+i*36)%100),5+(this.z*3+i*4)%11,0,0,7);cx.stroke()}cx.globalAlpha=1;
  box(14,456,332,78,24,"#ff9fb7",4);rr(24,464,312,12,6,"#ffd0dc");txt("코롱탕",180,503,26,"#fff");
  if(this.wave){const w=this.wave;cx.save();cx.globalAlpha=Math.min(1,w*1.4);cx.fillStyle="#a9e8ff";cx.beginPath();cx.moveTo(250-120*(1-w),70);cx.bezierCurveTo(330,130,260,220,290,430);cx.lineTo(70,430);cx.bezierCurveTo(90,260,130,200,250-160*(1-w),70);cx.fill();cx.strokeStyle="#fff";cx.lineWidth=7;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(110+i*44,190+i*8);cx.lineTo(100+i*50,390);cx.stroke()}cx.restore();this.bowl(292-60*(1-w),96,-2.1)}
  for(const p of this.drop){cx.save();cx.translate(p.x,p.y);cx.rotate(Math.atan2(p.vy,p.vx));cx.beginPath();cx.ellipse(0,0,p.r*1.5,p.r*.8,0,0,7);cx.fillStyle="#8fdcff";cx.fill();cx.strokeStyle="#e9fbff";cx.lineWidth=1.8;cx.stroke();cx.restore()}
  if(this.ph==="rub"&&held&&this.hand)this.towel(this.hand[0],this.hand[1],Math.sin(this.hand[0]*.05)*.3);
  else if(this.ph!=="poof"&&(this.ph!=="rub"||this.t>.9)&&!(this.ph==="shake"&&held))this.arrow();
  // 위: 손님이 왜 왔는지, 무게, 시간
  fillBox(-20,-20,400,84,"#1d1836");txt(num(this.s)+"g",18,32,30,"#ffe27a",null,"left");txt(Math.ceil(this.tl)+"초",342,32,24,this.tl<6?"#ff8090":"#fff",null,"right");
  rr(18,56,324*clamp(this.tl/this.SEC,0,1),5,3,this.tl<6?"#ff5d6c":"#7fe0d6");
  const say={rub:this.c.why,pour:"두드려서 물 끼얹기",shake:"좌우로 탈탈 흔들기",poof:"손님 나가십니다"}[this.ph];box(30,548,300,42,21,"#fff",4);txt(say,180,569,18,INK,null,"center",276);
  if(this.ph==="rub"){rr(60,74,240,10,5,"#1d183640");rr(60,74,240*this.done,10,5,"#fff")}
  if(this.ph==="shake"){for(let i=0;i<this.SHAKE;i++)ball(96+i*28,79,8,i<this.sh.n?"#ffe27a":"#1d183640",0)}}};
