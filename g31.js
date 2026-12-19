// 34. 돈 냄새 탐지기: 모래를 훑다가 손을 떼면 판다. 한결같이 울리는 곳에 지갑이 있다. 규칙은 sniff.js
GAMES.sniff={sub:"모래밭에서 지갑 찾기",name:"돈 냄새 탐지기",how:"훑다가 손 떼면 파기. 고르게 울리면 진짜",unit:"원",img:"curious",col:"#f6dfa8",
 init(){this.s=this.shown=0;this.z=0;this.tl=SNIFF.TIME;this.x=180;this.y=300;this.on=false;this.it=[];this.holes=[];this.dig=0;this.card=null;this.run=0;this.beep=0;this.id=0;this.lv=0;this.end=0;this.pain=[];this.talk_=[];this.used=false;for(let i=0;i<SNIFF.REAL;i++)this.bury(true);for(let i=0;i<SNIFF.FAKE;i++)this.bury(false)},
 bury(real){const k=real?"pain":"talk_",src=real?SNIFF.PAIN:SNIFF.TALK;if(!this[k].length)this[k]=[...src].sort(()=>Math.random()-.5);const avoid=[...this.it.map(i=>[i.x,i.y]),[this.x,this.y]],[x,y]=SNIFF.spot(Math.random,avoid);this.it.push({x,y,real,d:this[k].pop(),id:++this.id})},
 aim(x,y){this.x=clamp(x,30,330);this.y=clamp(y-46,104,452)},
 down(x,y){if(this.dig>0||this.end)return;this.on=true;this.used=true;this.aim(x,y);this.sx=this.x;this.sy=this.y;this.hold=0},
 move(x,y){if(held&&this.on)this.aim(x,y)},
 up(){if(!this.on)return;this.on=false;if(this.dig>0||this.end)return;if(this.hold<.16)return;this.scoop()},
 near(){let b=null,d=1e9;for(const i of this.it){const q=Math.hypot(i.x-this.x,i.y-this.y);if(q<d){d=q;b=i}}return[b,d]},
 scoop(){const[b,d]=this.near();this.dig=.62;burst(this.x,this.y,14,["#e2bb78","#c99a58","#f7dfa8"],250);shake(6);snd("boing",.6);this.holes.push([this.x,this.y,b&&d<SNIFF.HIT?(b.real?1:2):0]);this.holes=this.holes.slice(-9);
  if(!b||d>=SNIFF.HIT){this.run=0;pop(d<60?"조금 옆이었다":"모래뿐이다",this.x,this.y-44,22,"#fff");return}
  this.it=this.it.filter(i=>i!==b);this.bury(b.real);
  if(b.real){const w=SNIFF.worth(b.d[1],d,this.run);this.run++;this.s+=w;this.card={real:true,a:b.d[0],b:`+${w.toLocaleString()}원`,sharp:d<SNIFF.SHARP,t:0};this.dig=.95;flash=.22;burst(this.x,this.y,26,["#ffe27a","#8df0b2","#fff"],420);snd("up",1+this.run*.05);snd("crash",1.6);navigator.vibrate?.(25)}
  else{this.run=0;this.tl-=2;this.card={real:false,a:b.d[0],b:b.d[1],t:0};this.dig=1.15;shake(9);snd("fart",1);pop("-2초",300,130,24,"#ff8f9d")}},
 read(){let m=0,real=false;for(const i of this.it){const v=SNIFF.signal(Math.hypot(i.x-this.x,i.y-this.y))*SNIFF.shake(i.real,this.z,i.id);if(v>m){m=v;real=i.real}}return m},
 tick(dt){this.z+=dt;this.shown+=(this.s-this.shown)*Math.min(1,dt*9);if(this.card&&(this.card.t+=dt)>1.5)this.card=null;
  if(this.end){if((this.end-=dt)<=0)finish(this.s,SNIFF.line(this.s),this.s>=700000?"love":this.s>=250000?"curious":"mung",.05);return}
  this.tl-=dt;if(this.tl<=0){this.tl=0;this.end=.7;this.on=false;snd("warn",1);return}
  if(this.dig>0){this.dig-=dt;this.lv=0;return}
  if(this.on){this.hold+=dt;this.lv=this.read();this.beep-=dt*(.9+this.lv*11);if(this.lv>.04&&this.beep<=0){this.beep=1;snd("tick",.7+this.lv*1.1);if(this.lv>.72)navigator.vibrate?.(6)}}else this.lv*=.8},
 wallet(x,y,k){cx.save();cx.translate(x,y);cx.scale(k,k);box(-34,-22,68,46,8,"#9a5a34",3.5);fillBox(-26,-32,44,14,"#8df0b2");cx.strokeStyle=INK;cx.lineWidth=3;cx.strokeRect(-26,-32,44,12);box(-34,-20,68,44,8,"#b56c40",3.5);box(14,-6,24,16,6,"#ffe27a",3);ball(24,2,3,INK,0);cx.restore()},
 draw(){
  bg("sniff",()=>{fillBox(-20,-20,400,640,"#f3d695");for(let i=0;i<420;i++)oval(rnd(0,360),rnd(84,600),rnd(.8,2),rnd(.6,1.4),any(["#dcb56d","#fff0c8","#cfa45c"]));cx.strokeStyle="#e3bf7b";cx.lineWidth=3;for(let i=0;i<9;i++){const y=110+i*44;cx.beginPath();for(let x=-10;x<=370;x+=10)cx.lineTo(x,y+Math.sin(x/38+i*1.7)*7);cx.stroke()}fillBox(-20,-20,400,116,"#4fb3d9");cx.beginPath();cx.moveTo(-20,90);for(let x=-20;x<=380;x+=10)cx.lineTo(x,99+Math.sin(x/26)*5);cx.lineTo(380,84);cx.closePath();cx.fillStyle="#fff";cx.fill();fillBox(-20,488,400,140,"#3d2c5c");fillBox(-20,488,400,5,INK)});
  for(const[x,y,k]of this.holes){oval(x,y+3,21,14,"#b98a49");oval(x,y+5,16,10,"#8d6431");if(k)txt(k===1?"O":"X",x,y+5,14,k===1?"#8df0b2":"#ff9ba6",null)}
  if(this.lv>.02){for(const k of[1,.62]){cx.globalAlpha=this.lv*.5;cx.beginPath();cx.arc(this.x,this.y,30+((this.z*1.6+k)%1)*44*this.lv,0,7);cx.lineWidth=4;cx.strokeStyle="#e0393f";cx.stroke()}cx.globalAlpha=1}
  // 코롱이가 탐지기를 들고 따라온다
  const px=clamp(this.x+(this.x>190?-74:74),46,314),py=clamp(this.y+58,170,462),s=this.x>190?1:-1;
  cx.lineCap="round";cx.beginPath();cx.moveTo(px+s*20,py-8);cx.lineTo(this.x,this.y);cx.lineWidth=9;cx.strokeStyle=INK;cx.stroke();cx.lineWidth=4;cx.strokeStyle="#c9c3e6";cx.stroke();
  cx.beginPath();cx.ellipse(this.x,this.y,27,22,0,0,7);cx.lineWidth=12;cx.strokeStyle=INK;cx.stroke();cx.lineWidth=6;cx.strokeStyle=this.lv>.72?"#ff5a5a":this.lv>.35?"#ffb347":"#8de0c0";cx.stroke();
  put(this.card?(this.card.real?"love":"sulky"):this.lv>.6?"surprised":"curious",px,py-4+Math.abs(Math.sin(this.z*7))*(this.on?-3:0),74);
  if(!this.used)txt("모래를 꾹 누르고 훑어 보세요",180,440,21,"#fff",INK,"center",320);
  // 신호등: 열 칸이 한결같이 켜져 있나, 깜빡이나
  for(let i=0;i<12;i++){const on=this.lv*12>i+.35;box(24+i*26.2,508,22,46,6,on?(i>8?"#ff5a5a":i>4?"#ffb347":"#8df0b2"):"#5a4880",2.5)}
  txt(this.dig>0?"파는 중":this.lv>.72?"고르게 울리면 손 떼기":this.lv>.3?"가까워진다":this.on?"조용하다":"꾹 누르고 훑기",180,574,18,"#fff",null);
  if(this.card){const c=this.card,q=Math.min(1,c.t*7),y=250;cx.save();cx.translate(180,y);cx.scale(q,q);
   if(c.real){box(-152,-74,304,142,18,"#fffdf4",4);this.wallet(-100,-4,1.05);txt(c.a,32,-38,20,INK,null,"center",196);txt("이미 돈 쓰는 불편",32,-12,15,"#6d5f7c",null);txt(c.b,32,24,30,"#16834f",null,"center",196);if(c.sharp)txt("정확해서 1.5배",32,51,14,"#c8203c",null)}
   else{box(-146,-60,292,64,22,"#fff",4);txt("“"+c.a+"”",0,-27,21,INK,null,"center",268);txt("근데 "+c.b,0,34,30,"#ff8f9d",INK)}cx.restore()}
  fillBox(-20,-20,400,84,"#1d1836");txt(Math.round(this.shown).toLocaleString()+"원",18,32,29,"#ffe27a",null,"left",220);txt(Math.ceil(this.tl)+"초",342,32,27,this.tl<8?"#ff8f9d":"#fff",null,"right");if(this.run>1)txt(`연속 ${this.run}`,262,33,16,"#8df0b2",null)}};
