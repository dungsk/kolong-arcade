// 6. 뚱뚱 코롱이: 먹을수록 커지고 느려진다. 너무 먹으면 풍선이 된다.
GAMES.fat={sp:1.2,sub:"먹다가 풍선 된다",name:"뚱뚱 코롱이",how:"좌우로 끌어 받아먹기. 당근은 살 빼기!",unit:"점",img:"love",col:"#c9f29b",
 FOOD:[["치킨",10],["피자",10],["케이크",15],["개껌",8],["붕어빵",12]],BAD:["주사","목욕","야근"],
 init(){this.x=this.tx=180;this.f=1;this.s=0;this.l=3;this.z=0;this.w=.3;this.it=[];this.sq=0;this.hurt=0;this.fly=0;this.n=0},
 down(x){this.tx=x},move(x){this.tx=x},
 spawn(){
  const q=Math.random(),bad=.2+Math.min(.16,this.z*.003),c=q<bad?"bad":q<bad+.13?"car":"food",f=any(this.FOOD);
  this.it.push({c,s:c==="bad"?any(this.BAD):c==="car"?"당근":f[0],p:f[1],x:rnd(32,328),y:-30,v:rnd(270,350)+Math.min(260,this.z*9),a:rnd(-.3,.3)})},
 tick(dt){
  this.z+=dt;this.w-=dt;this.sq=Math.max(0,this.sq-dt*5);this.hurt-=dt;if(this.w<0){this.spawn();this.w=Math.max(.19,.36-this.z*.007)}
  const hw=34*this.f,m=1700/this.f*dt;this.x=clamp(this.x+clamp(this.tx-this.x,-m,m),Math.min(hw,120),W-Math.min(hw,120));
  for(const o of this.it){
   o.y+=o.v*dt;o.a+=dt;if(o.y<492-this.f*26||o.y>560||Math.abs(o.x-this.x)>hw+14)continue;o.eat=1;const y=o.y-20;
   if(o.c==="bad"){this.l--;this.hurt=.5;shake(16);snd("crash");snd("down");pop(o.s+"!!!",o.x,y,38,"#ff5d6c");if(!this.l){finish(this.s,this.f>2?"뚱뚱하지만 행복했다":"입이 짧았다","sulky",.5);return}}
   else if(o.c==="car"){this.f=Math.max(1,this.f-.38);this.s+=5;snd("down",2);pop("맛없어…",o.x,y,27,"#ffab5e")}
   else{this.n++;this.f+=.075;this.sq=1;const g=Math.round(o.p*this.f);this.s+=g;snd("pop",1.3/this.f+.3);burst(o.x,y,7,["#fff","#ffd13d","#ff8fb1"],180);pop(this.f>2.2&&Math.random()<.4?any(["꺼억~","한 입만 더","옷이 안 맞아"]):"+"+g,o.x,y,24+this.f*4,"#ffe27a");
    if(this.f>=3){this.fly=.01;flash=1;shake(20);snd("boing",.6);pop("두둥실~~",180,200,56,"#fff");this.s+=100;finish(this.s,"배불러서 풍선이 되어 날아갔다","hearts",1.3);return}}}
  this.it=this.it.filter(o=>!o.eat&&o.y<H+40);
  if(this.f>2.6&&Math.random()<dt*2)pop("터진다!!",this.x,390,30,"#ff5d6c")},
 item(o){
  cx.save();cx.translate(o.x,o.y);cx.rotate(Math.sin(o.a*3)*.18);
  if(o.c==="bad")box(-31,-21,62,42,8,"#e3243b");
  else if(o.c==="car"){cx.beginPath();cx.moveTo(-13,-22);cx.lineTo(13,-22);cx.lineTo(0,27);cx.closePath();cx.fillStyle="#ff8c2e";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke();box(-7,-35,14,13,5,"#4fb85e",3)}
  else if(o.s==="피자"){cx.beginPath();cx.moveTo(-27,-19);cx.lineTo(27,-19);cx.lineTo(0,27);cx.closePath();cx.fillStyle="#ffd13d";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke();ball(-7,-7,5,"#e3243b",0);ball(8,-9,5,"#e3243b",0);ball(0,7,4,"#e3243b",0)}
  else if(o.s==="치킨"){box(-4,4,9,26,4,"#fff",3);cx.beginPath();cx.ellipse(0,-7,19,23,0,0,7);cx.fillStyle="#d9822b";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke()}
  else if(o.s==="케이크"){box(-24,-8,48,28,5,"#fff0d9");box(-24,-18,48,15,7,"#ff9fb8");ball(0,-24,7,"#e3243b",3)}
  else if(o.s==="개껌"){for(const a of[-19,19])for(const b of[-7,7])ball(a,b,8,"#fff",3);cx.fillStyle="#fff";cx.fillRect(-19,-7,38,14)}
  else{cx.beginPath();cx.ellipse(-4,0,25,15,0,0,7);cx.fillStyle="#d99a56";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke();cx.beginPath();cx.moveTo(18,0);cx.lineTo(33,-13);cx.lineTo(33,13);cx.closePath();cx.fill();cx.stroke();ball(-17,-3,2.5,INK,0)}
  if(o.c==="bad")txt(o.s,0,1,22,"#fff",null);cx.restore()},
 draw(){
  bg("fat",()=>{fillBox(-20,-20,W+40,H+40,lg(0,540,"#79d2ff","#e6f9ff"));ball(60,130,44,"#fff3b04d",0);ball(60,130,28,"#ffe27a",0);cloud(260,150,1.1);cloud(110,250,.8);cloud(320,300,.7);ball(60,610,170,"#a6e5b0",0);ball(310,640,190,"#8ad99a",0);fillBox(-20,535,W+40,90,"#fff6ee");for(let y=0;y<4;y++)for(let x=0;x<17;x++)if((x+y)%2)fillBox(x*24-20,535+y*24,24,24,"#ff8fa3");fillBox(-20,535,W+40,4,"#fff")});if(this.hurt>0){cx.globalAlpha=.4;fillBox(-20,-20,W+40,H+40,"#ff4d6d");cx.globalAlpha=1}shade(this.x,556,80*this.f);
  for(const o of this.it)this.item(o);
  let y=552-38*this.f;if(this.fly){this.fly+=.026;y-=this.fly*this.fly*260}
  const q=1+this.sq*.12;put(this.fly?"surprised":this.hurt>0?"sulky":this.f>2.2?"love":"head",this.x,y,88,this.fly?Math.sin(this.fly*7)*.3:0,this.f*q,(.55+this.f*.45)*(2-q));
  txt(num(this.s),16,30,34,"#fff",INK,"left");txt("목숨 "+"●".repeat(this.l)+"○".repeat(3-this.l),344,28,21,"#ff8fb1",INK,"right");
  box(100,52,160,16,8,"#fff",3);cx.fillStyle=this.f>2.4?"#e3243b":"#ffb03d";cx.fillRect(103,55,154*clamp((this.f-1)/2,0,1),10);txt(`${num(3+this.f*4)}kg`,180,84,19)}};

// 7. 탑 쌓기
GAMES.tower={sp:1.18,sub:"흔들흔들 톡 쌓기",name:"코롱이 탑 쌓기",how:"흔들릴 때 톡! 위에 얹는다",unit:"마리",img:"lying",col:"#d9c2ff",
 HH:54,
 init(){this.b=[{x:180,k:"head"}];this.amp=0;this.z=0;this.drop=null;this.cam=0;this.c=0;this.fall=0;this.k="mung";this.sq=0},
 sway(i){return Math.sin(this.z*1.7)*this.amp*(i+1)/this.b.length},
 hook(){const n=this.b.length;return 180+Math.sin(this.z*Math.min(4.2,2.4+n*.07))*(118-Math.min(20,n))},
 lim(){return Math.max(24,47-this.b.length*.7)}, // 높이 쌓을수록 홀쭉해져 얹기 어려워진다
 top(){return 500-this.b.length*this.HH},
 down(){if(this.drop)return;this.drop={x:this.hook(),y:this.cam+110,v:600};snd("tick")},
 tick(dt){
  this.z+=dt;this.sq=Math.max(0,this.sq-dt*5);const want=Math.min(0,this.top()-250);this.cam+=(want-this.cam)*Math.min(1,dt*12);const d=this.drop;if(!d)return;
  d.v+=5600*dt;d.y+=d.v*dt;if(d.y<this.top())return;
  const i=this.b.length-1,l=this.b[i],off=d.x-(l.x+this.sway(i)),n=this.b.length+1;this.drop=null;
  if(Math.abs(off)>this.lim()){this.fall=.01;this.dead={x:d.x,y:d.y};shake(22);snd("down");snd("crash",.7);pop(any(["와르르…","으악!!","어어어?!"]),180,200,52,"#ff5d6c");finish(n-1,n>30?"기네스북에서 전화가 왔다":n>15?"아파트 15층을 넘겼다":n>7?"꽤 높았는데 아깝다":"1층에서 무너졌다",n>15?"hearts":"surprised",.8);return}
  this.sq=1;const w=this.lim()/47;
  if(Math.abs(off)<Math.max(5,10-n*.12)){this.c++;this.amp*=.72;this.b.push({x:l.x,k:this.k,w});snd("up",.7+Math.min(1,this.c*.08));flash=.25;pop(this.c>1?`완벽 x${this.c}!!`:"딱!!",180,250,38+Math.min(16,this.c*2),"#ffe27a");burst(180,330,14,["#ffe27a","#fff","#ff8fb1"]);if(this.c%3===0){this.b.push({x:l.x,k:"hearts",w});snd("up",1.8);shake(8);pop("보너스 한 마리!",180,200,36,"#8ff0b0")}}
  else{this.c=0;this.amp=Math.min(38,this.amp+Math.abs(off)*.16+.5);this.b.push({x:l.x+off,k:this.k,w});snd("boing",1.2);shake(3);if(Math.abs(off)>this.lim()*.68)pop(any(["아슬아슬!","삐끗!","무거워…"]),180,250,32,"#ff9fb8")}
  if(n%10===0){pop(n+"마리!!!",180,170,56,"#8ff0b0");flash=.7}
  this.k=any(["head","mung","sulky","curious","love"])},
 draw(){
  const up=clamp(-this.cam/2200,0,1),mix=(a,b)=>Math.round(a+(b-a)*up);fillBox(-20,-20,W+40,H+40,lg(0,H,`rgb(${mix(148,10)},${mix(160,8)},${mix(255,40)})`,`rgb(${mix(255,62)},${mix(206,40)},${mix(214,120)})`));if(up>.4){cx.globalAlpha=Math.min(1,(up-.4)*3);ball(286,120,34,"#fff3c4",0);ball(298,112,7,"#eedc9c",0);ball(276,130,5,"#eedc9c",0);cx.globalAlpha=1}if(this.cam>-900)for(let i=0;i<9;i++){const h=70+i*53%110,x=i*46-24,y=527-this.cam*.6-h;fillBox(x,y,40,h+400,i%2?"#b79be0":"#a88ad6");cx.fillStyle="#ffe9a8";for(let k=0;k<h/24-1;k++)for(const q of[8,23])if((i*3+k+q)%3)cx.fillRect(x+q,y+12+k*24,9,11)}
  if(up>.45)for(let i=0;i<32;i++){cx.globalAlpha=(up-.45)*1.8;ball((i*97)%W,((i*61-this.cam*.1)%H+H)%H,1.6+i%3*.6,"#fff",0);cx.globalAlpha=1}
  cx.globalAlpha=.85-up*.65;for(let i=0;i<7;i++)cloud(30+i*83%320,((i*170-this.cam*.5)%1190+1190)%1190-200,.8+i%3*.2);cx.globalAlpha=1;
  cx.save();cx.translate(0,-this.cam);fillBox(-20,527,W+40,300,lg(527,640,"#8265cc","#5a3fa3"));fillBox(-20,527,W+40,5,"#b79cf0");
  if(this.fall)this.fall+=.016;const F=this.fall;
  this.b.forEach((o,i)=>{const y=500-i*this.HH;if(y-this.cam>H+80||y-this.cam<-80)return;const s=F?Math.sin(i*2.3):0,t=i===this.b.length-1?this.sq*.14:0;put(i<this.b.length-5&&i%3===0?"sulky":o.k,o.x+this.sway(i)+s*F*210,Math.min(y+F*F*500*(i/this.b.length),512),96,s*F*5,(1+t)*(o.w||1),1-t)});
  if(this.drop)put("surprised",this.drop.x,this.drop.y,84,0,this.lim()/47);if(F)put("surprised",this.dead.x+F*90,this.dead.y+F*F*700,84,F*8);cx.restore();
  if(!this.drop&&!F){const x=this.hook();cx.strokeStyle=INK;cx.lineWidth=5;cx.beginPath();cx.moveTo(180,-20);cx.lineTo(x,86);cx.stroke();put(this.k,x,110,96,(180-x)*.002,this.lim()/47)}
  txt(this.b.length+"마리",16,32,36,"#fff",INK,"left");if(this.amp>20&&!F)txt("흔들흔들",344,32,24,"#ff9fb8",INK,"right")}};
