// 8. 명품 오픈런: 매장 문 열리기 전 20초. 톡 누르면 점프, 공중에서 또 누르면 방귀 점프.
GAMES.run={sp:1.15,sub:"문 열리면 뛰어!",name:"명품 오픈런",how:"톡 점프! 공중에서 또 톡, 방귀 점프",unit:"m",img:"walk",col:"#ffb3c7",
 GY:482,X:92,HIT:{case:["캐리어에 쾅","바퀴가 왜 나와"],tent:["텐트 철거","캠핑 온 거 아니지?"],cat:["뛰지 마세요옹!","경비냥에게 걸림"],bird:["비둘기 정면충돌","구구구!!"],dog:["밀지 마세요!","새치기 실패"]},
 init(){this.go=0;this.z=0;this.tl=20;this.d=0;this.px=0;this.v=0;this.y=0;this.vy=0;this.jn=0;this.jb=0;this.o=[];this.bags=[];this.next=520;this.c=0;this.n=0;this.g=0;this.dash=0;this.inv=0;this.rot=0;this.arr=0;this.smoke=[];this.cut=0},
 down(){
  if(this.arr)return;if(!this.go){this.go=1;this.v=240;snd("up");pop("문 열리기 전에 뛰어!!",180,210,34,"#ffe27a");return}
  if(this.jn===0){this.vy=780;this.jn=1;snd("boing",1.5)}
  else if(this.jn===1){this.vy=700;this.jn=2;this.rot=6.28;snd("fart",1.5);for(let i=0;i<7;i++)this.smoke.push({x:this.X-20-i*5,y:this.GY-this.y-12+rnd(-8,8),r:rnd(8,15),t:.6});if(Math.random()<.35)pop("뿡!",this.X,this.GY-this.y-90,28,"#c9f29b")}
  else this.jb=.13},
 spawn(){
  const hard=Math.min(1,this.z/14),k=this.z<2.5?"case":any(["case","case","tent","cat","cat","bird","dog"]),S={case:[38,50],tent:[104,74],cat:[42,52],bird:[46,28],dog:[62,50]}[k];
  const o={k,x:W+60,w:S[0],h:S[1],b:k==="bird"?rnd(86,104):0,m:k==="dog"?.62:k==="bird"?1.25:1,s:99,c:any(["#ff6b81","#4aa8ff","#ffb03d","#7d6bff"]),z:rnd(0,6)};this.o.push(o);
  // 쇼핑백은 넘어가는 길을 따라 놓는다. 비둘기 밑은 그냥 달리는 길
  const n=k==="bird"?3:5;if(Math.random()<.8)for(let i=0;i<n;i++){const q=(i-(n-1)/2)/2;this.bags.push({x:o.x+o.w/2+q*88,y:k==="bird"?26:Math.max(30,o.h+62-q*q*52),c:any(["#ff8fb1","#ffd13d","#a78bff","#5ad1a6"])})}
  this.next=this.v*rnd(1.02,1.5-hard*.3)+o.w+(k==="dog"?90:0)},
 hit(o){
  o.fly=1;o.vx=rnd(260,420);o.vy=-rnd(480,680);burst(this.X+30,this.GY-this.y-30,12,["#fff",o.c,"#ffd13d"],320);
  if(this.dash>0){this.c++;snd("crash",1.3);shake(8);pop(any(["비켜!!","번호표 1번!","죄송합니다~"]),190,this.GY-140,32,"#ffe27a");return}
  this.c=0;this.v=110;this.tl=Math.max(.01,this.tl-1.2);this.inv=1;shake(18);snd("crash");snd("down",1.4);pop(any(this.HIT[o.k])+" -1초",190,this.GY-150,32,"#ff5d6c")},
 tick(dt){
  this.z+=dt;for(const s of this.smoke){s.t-=dt;s.x-=this.v*dt*.8;s.r+=24*dt}this.smoke=this.smoke.filter(s=>s.t>0);
  if(!this.go)return;
  if(this.arr){this.arr+=dt;this.v=Math.max(0,this.v-900*dt);this.y=Math.max(0,this.y-420*dt);if(this.arr>1.05&&!this.cut){this.cut=1;snd("crash",.7);shake(12)}
   if(this.arr>1.3){const r=this.rank();finish(this.d,r===1?"대기 번호 1번! 문 열자마자 입장":r<=10?`대기 번호 ${r}번. 신상은 건졌다`:r<=50?`대기 번호 ${r}번. 영수증 구경만 했다`:`대기 번호 ${r}번. 내일 다시 오세요`,r<=10?"hearts":r<=50?"curious":"sulky",.45)}return}
  this.tl-=dt;this.inv-=dt;this.jb-=dt;this.dash=Math.max(0,this.dash-dt);
  const want=330+this.z*8+Math.min(14,this.c)*13+(this.dash>0?330:0);this.v+=clamp(want-this.v,-900*dt,(this.dash>0?1600:420)*dt);
  const s=this.v*dt;this.px+=s;this.d+=s/24;this.rot=Math.max(0,this.rot-dt*13);
  if(this.jn){this.y+=this.vy*dt;this.vy-=2150*dt;if(this.y<=0){this.y=0;this.vy=0;this.jn=0;this.rot=0;if(this.jb>0)this.down()}}
  this.next-=s;if(this.next<0&&this.tl>1.1)this.spawn();
  for(const o of this.o){
   if(o.fly){o.x+=o.vx*dt;o.b-=o.vy*dt;o.vy+=1900*dt;o.z+=dt*12;continue}
   o.x-=s*o.m;const near=o.x<this.X+19&&o.x+o.w>this.X-19,over_=this.y-o.b-o.h,under=o.b-this.y-58;
   if(near){o.s=Math.min(o.s,Math.max(over_,under));if(over_<-7&&under<-7&&(this.inv<0||this.dash>0)){this.hit(o);continue}}
   if(!o.ok&&o.x+o.w<this.X-19){o.ok=1;if(this.inv>0)continue;this.c++;const tight=o.s<15;
    if(o.k==="dog"){pop("새치기!!",170,this.GY-170,34,"#ffe27a");snd("up",1.4);this.d+=8}
    else if(tight){pop(any(["아슬아슬!","스쳤다!","휴~"]),170,this.GY-170,32,"#9be7ff");snd("pop",1.6);this.d+=4}
    else if(this.c%5===0){pop(this.c+"연속!",170,this.GY-170,32,"#ffe27a");snd("up",1+this.c*.02)}}}
  this.o=this.o.filter(o=>o.x>-140&&o.x<W+900&&o.b>-260);
  for(const b of this.bags){b.x-=s;if(Math.abs(b.x-this.X)<34&&b.y>this.y-18&&b.y<this.y+80){b.got=1;this.n++;this.g++;snd("pop",1+this.g*.1);burst(b.x,this.GY-b.y,5,[b.c,"#fff"],150);
    if(this.g>=12&&this.dash<=0){this.g=0;this.dash=2.3;flash=.9;snd("zap",.6);snd("up",1.5);pop("번호표 1번!!!",180,230,50,"#ffe27a")}}}
  this.bags=this.bags.filter(b=>!b.got&&b.x>-40);
  if(this.dash>0&&Math.random()<dt*30)parts.push({x:this.X-24,y:this.GY-this.y-rnd(6,60),vx:-260,vy:-60,r:rnd(5,10),a:0,c:any(["#ffe27a","#ff8fb1","#9be7ff"]),t:.45,k:2});
  if(this.tl<=0){this.tl=0;this.arr=.001;this.o=this.o.filter(o=>o.fly);this.bags=[];this.dash=0;this.inv=0;snd("warn");pop("문 닫는다!!",180,200,46,"#ff5d6c")}},
 rank(){return clamp(Math.round((515-this.d)/2.9),1,99)},
 tip(){return this.n},
 thing(o){
  cx.save();cx.translate(o.x+o.w/2,this.GY-o.b);if(o.fly){cx.translate(0,-o.h/2);cx.rotate(o.z);cx.translate(0,o.h/2)}const w=o.w,h=o.h;
  if(o.k==="case"){box(-8,-h-14,16,18,5,"#cfd3e6",3);box(-w/2,-h,w,h-5,9,o.c);fillBox(-w/2+10,-h+7,3,h-20,"#1d183640");fillBox(w/2-13,-h+7,3,h-20,"#1d183640");ball(-w/2+8,-4,5,INK,0);ball(w/2-8,-4,5,INK,0)}
  else if(o.k==="tent"){const p=c=>{cx.fillStyle=c;cx.fill();cx.strokeStyle=INK;cx.lineWidth=3.5;cx.lineJoin="round";cx.stroke()};cx.beginPath();cx.moveTo(-w/2,0);cx.lineTo(-6,-h);cx.lineTo(6,-h);cx.lineTo(w/2,0);cx.closePath();p(o.c);cx.beginPath();cx.moveTo(-20,0);cx.lineTo(0,-h+12);cx.lineTo(20,0);cx.closePath();p("#3a3560");txt("밤샘중",0,-9,14,"#fff",null)}
  else if(o.k==="cat"){const t=Math.sin(this.z*9+o.z)*3;box(-15,-28,30,28,10,"#3d5a9e",3);cx.fillStyle="#ffb56b";cx.strokeStyle=INK;cx.lineWidth=3;for(const a of[-1,1]){cx.beginPath();cx.moveTo(a*16,-40);cx.lineTo(a*15,-56);cx.lineTo(a*4,-48);cx.closePath();cx.fill();cx.stroke()}ball(0,-37,17,"#ffb56b",4,false);box(-15,-57,30,11,5,"#25407c",3);ball(-6,-37,2.4,INK,0);ball(6,-37,2.4,INK,0);ball(0,-31,2,"#e3243b",0);box(14,-30+t,16,9,4,"#ffb56b",3)}
  else if(o.k==="bird"){const f=Math.sin(this.z*22)*13;cx.strokeStyle=INK;cx.lineWidth=3;cx.beginPath();cx.ellipse(2,-14,21,12,0,0,7);cx.fillStyle="#9aa3bd";cx.fill();cx.stroke();ball(-17,-21,9,"#7f8aa8",4,false);ball(-20,-23,2,"#fff",0);cx.beginPath();cx.moveTo(-25,-21);cx.lineTo(-34,-17);cx.lineTo(-25,-16);cx.closePath();cx.fillStyle="#ffb03d";cx.fill();cx.stroke();cx.beginPath();cx.moveTo(-6,-17);cx.lineTo(8,-20-f);cx.lineTo(15,-14);cx.closePath();cx.fillStyle="#c6cce0";cx.fill();cx.stroke()}
  else{const r=Math.abs(Math.sin(this.z*14+o.z))*5;cx.translate(0,-r);for(const a of[-18,-9,9,18])box(a-4,-12,8,12+r*.6,3,"#a86b3c",2.5);box(-26,-32,50,24,12,"#c98a52",3.5);ball(22,-36,14,"#c98a52",4,false);box(11,-46,9,20,4,"#8a5530",3);ball(27,-39,2.3,INK,0);ball(35,-34,3,INK,0);box(-22,-58,32,14,5,"#fff",2.5);txt("줄 섬",-6,-51,10,INK,null)}
  cx.restore()},
 bag(b){const y=this.GY-b.y+Math.sin(this.z*6+b.x*.03)*3;cx.strokeStyle=INK;cx.lineWidth=2.5;cx.beginPath();cx.arc(b.x,y-9,5,Math.PI,0);cx.stroke();box(b.x-10,y-9,20,20,3,b.c,3)},
 street(){
  bg("run",()=>{fillBox(-20,-20,W+40,H+40,lg(0,480,"#ffb7a8","#ffe0b8","#fff3d6"));ball(292,118,52,"#fff3b066",0);ball(292,118,34,"#fff0a0",0);cloud(90,130,.9,"#fff9");cloud(210,190,.6,"#fff9");for(let i=0;i<8;i++)fillBox(-20+i*52,300-(i*37%80),44,200,"#e8a99c88");fillBox(-20,this.GY+14,W+40,200,"#8d86a8");fillBox(-20,this.GY-8,W+40,24,"#e6d8e8");fillBox(-20,this.GY+13,W+40,5,INK)});
  // 백화점 거리: 진열창이 천천히 지나간다
  const w=168,o=-(this.px*.45%(w*3));for(let i=0;i<6;i++){const x=o+i*w;if(x>W||x<-w)continue;const c=[["#8c4f74","멍르메숑"],["#4b6cb7","개렌시아가"],["#c0563f","뼈버리"]][i%3];
   fillBox(x,270,w,this.GY-278,c[0]);fillBox(x,270,4,this.GY-278,"#1d183655");fillBox(x+14,318,w-28,124,"#ffeec2");fillBox(x+14,318,w-28,124,"#ffffff55");fillBox(x+w/2-2,318,4,124,c[0]);rr(x+14,282,w-28,26,6,"#fff8ea");txt(c[1],x+w/2,296,17,c[0],null);
   ball(x+48,410,15,"#ff9db3",0,false);fillBox(x+38,418,20,24,"#ff9db3");rr(x+w-64,398,36,44,5,"#d9822b");cx.strokeStyle="#8a5530";cx.lineWidth=3;cx.beginPath();cx.arc(x+w-46,398,9,Math.PI,0);cx.stroke()}
  fillBox(-20,this.GY-8,W+40,24,"#f0e4ee");fillBox(-20,this.GY+13,W+40,4,INK);
  const q=-(this.px%90);for(let i=0;i<6;i++){fillBox(q+i*90,this.GY-8,2,21,"#c9b8cf");rr(q+i*90+10,this.GY+56,50,8,4,"#ffffffb0")}},
 store(){const a=Math.min(1,this.arr/.4),x=W+30-(1-(1-a)*(1-a))*200;box(x,232,230,this.GY-230,10,"#6d2c55");box(x+16,250,200,40,8,"#ffe27a");txt("코롱이 명품관",x+104,271,24,INK,null);fillBox(x+34,306,130,this.GY-308,"#fff3d0");
  return x},
 shutter(x){const h=(this.GY-308)*clamp((this.arr-.45)/.6,0,1);fillBox(x+34,306,130,h,"#b9bfd2");for(let y=10;y<h;y+=14)fillBox(x+34,306+y,130,3,"#8891ab");if(h>6)fillBox(x+34,300+h,130,7,INK);cx.strokeStyle=INK;cx.lineWidth=4;cx.strokeRect(x+34,306,130,this.GY-307)},
 draw(){
  this.street();let sx=this.X;const st=this.arr?this.store():0;if(this.arr){const late=this.rank()>50;sx=this.X+(st+(late?2:96)-this.X)*clamp((this.arr-.3)/(late?.8:.5),0,1);if(late)this.shutter(st)}
  for(const b of this.bags)this.bag(b);for(const o of this.o)this.thing(o);
  for(const s of this.smoke){cx.globalAlpha=Math.min(.8,s.t*1.6);ball(s.x,s.y,s.r,"#c9f29b",0,false)}cx.globalAlpha=1;
  if(this.dash>0)for(let i=0;i<7;i++){cx.globalAlpha=.55;const l=60+i*13%50;fillBox(W-((this.z*1500+i*97)%(W+120)),250+i*31,l,4,"#fff");cx.globalAlpha=1}
  const run=this.go&&!this.jn&&this.v>20,bob=run?Math.abs(Math.sin(this.z*17))*8:0,y=this.GY-this.y-bob;shade(sx,this.GY+4,64-Math.min(34,this.y*.2));
  if(!(this.inv>0&&Math.sin(this.z*40)>.3)){const r=this.jn?clamp(-this.vy/2600,-.25,.25)-this.rot:run?Math.sin(this.z*17)*.07+.06:0;if(this.dash>0){cx.globalAlpha=.5;ball(sx,y-38,50,"#ffe27a",0,false);cx.globalAlpha=1}put(this.inv>.5?"surprised":"walk",sx,y-39,this.inv>.5?62:66,r)}
  if(this.arr&&this.rank()<=50)this.shutter(st);
  if(!this.go){txt("탭하면 출발!",180,350,42,"#ffe27a");txt("쇼핑백 12개면 번호표 1번",180,392,20)}
  txt(num(this.d)+"m",16,32,36,"#fff",INK,"left");txt(Math.ceil(this.tl)+"초",344,30,28,this.tl<5?"#ff5d6c":"#fff",INK,"right");
  box(16,58,328,14,7,"#fff",3);fillBox(19,61,322*clamp(this.tl/20,0,1),8,this.tl<5?"#e3243b":"#ff8fb1");
  box(16,82,134,14,7,"#fff",3);fillBox(19,85,128*(this.dash>0?this.dash/2.3:this.g/12),8,"#ffd13d");txt(this.dash>0?"번호표 1번!":`쇼핑백 ${this.g}/12`,160,90,16,"#fff",INK,"left");if(this.c>2)txt(this.c+"연속",344,90,18,"#ffe27a",INK,"right")}};
