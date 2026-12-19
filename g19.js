// 22. 거품 터지기 전에: 누르고 있으면 껌이 부풀고, 놓으면 판다. 터지면 반토막. 규칙은 gum.js
GAMES.gum={sub:"누르면 부풀고 놓으면 팔림",name:"거품 터지기 전에",how:"꾹 누르면 불고, 떨리면 놓기!",unit:"만 원",img:"main",col:"#ffd0e2",
 MX:199,MY:430,
 init(){this.money=GUM.START;this.shown=GUM.START;this.i=-1;this.z=0;this.pops_=0;this.deck=GUM.deal(Math.random);this.next()},
 next(){this.i++;if(this.i>=GUM.ROUNDS)return this.close();this.k=this.deck[this.i];this.f=GUM.LIST[this.k];this.peak=GUM.top(this.k,Math.random);this.end=this.k==="bank"?1e9:GUM.when(this.k,this.peak);this.ph="wait";this.t=0;this.b=0;this.m=1;this.word="";this.line_=[]},
 close(){finish(this.money,GUM.line(this.money,this.pops_),this.money<GUM.START?"mung":this.money>=1000?"hearts":"love",.5)},
 down(){if(this.ph==="wait"){if(this.t<.12)return;this.ph="blow";this.t=0;snd("boing",.8)}else if((this.ph==="sold"&&this.t>.5)||(this.ph==="pop"&&this.t>.8))this.next()},
 up(){if(this.ph!=="blow")return;if(this.t<.12){this.ph="wait";this.b=0;return}const was=this.money;this.money=GUM.sell(this.money,this.m);this.ph="sold";this.t=0;const n=this.money-was;pop("+"+GUM.won(n),180,292,40,"#8df0b2");burst(this.MX,this.MY-40,16,["#ffe27a","#ffcf33","#fff"],380);snd("up",Math.min(2,.8+this.m*.2));navigator.vibrate?.(15)},
 bang(){this.ph="pop";this.t=0;this.pops_++;this.money=GUM.burst(this.money);flash=.8;shake(24);snd("crash",1.4);snd("fart",.8);burst(this.MX,this.MY-30,36,[this.f.c,"#fff",this.f.c],560);pop("펑!!!",180,230,64,"#fff");navigator.vibrate?.([30,30,60])},
 // 떨림: 터지기 직전이거나, 코인맛이라 원래 떨거나
 trem(){if(this.ph!=="blow")return 0;const left=this.end-this.t,w=GUM.tell(this.k,this.i);return left<w?.55+.45*(1-left/w):this.k==="coin"?.3+.25*Math.sin(this.z*3.1):0},
 tick(dt){
  this.z+=dt;this.t+=dt;this.shown+=(this.money-this.shown)*Math.min(1,dt*9);if(Math.abs(this.money-this.shown)<.6)this.shown=this.money;
  if(this.ph==="blow"){if(this.t>=this.end)return this.bang();this.m=GUM.at(this.k,this.t);const w=GUM.talk(this.m);if(w!==this.word){this.word=w;snd("pop",.8+this.m*.15)}this.sq=(this.sq||0)-dt;if(this.sq<=0){const q=this.trem();this.sq=q>.5?.07:.26;q>.5?snd("tick",1.7):snd("pop",.45+this.m*.12)}this.line_.push(this.m);return}
  if(this.ph==="sold"&&this.t>1.25)this.next();else if(this.ph==="pop"&&this.t>1.6)this.next()},
 size(m){return Math.min(156,20+58*Math.log2(m))},
 chart(){const n=this.line_.length;if(!n)return;const X=i=>14+Math.min(1,i/Math.max(n,130))*300,Y=m=>470-Math.min(350,Math.log2(m)*150),q=this.ph==="pop";cx.lineJoin="round";cx.lineCap="round";cx.beginPath();cx.moveTo(14,470);for(let i=0;i<n;i+=3)cx.lineTo(X(i),Y(this.line_[i]));const x=X(n-1),y=Y(this.line_[n-1]);cx.lineTo(x,y);if(q)cx.lineTo(x+14,Math.min(560,y+this.t*1600));cx.strokeStyle=q?"#5b8ff0":"#ff5d6c";cx.lineWidth=7;cx.stroke();if(!q)ball(x,y,8,"#fff",4)},
 bubble(){
  const tr=this.trem(),out=this.ph==="sold"?Math.max(0,1-this.t*6):1,r=this.size(this.m)*out;if(r<3)return;const j=tr*5,x=this.MX+Math.sin(this.z*61)*j,y=this.MY-r*.42+Math.cos(this.z*53)*j,sx=1+Math.sin(this.z*(tr?38:5))*(.012+tr*.035);
  cx.save();cx.translate(x,y);cx.scale(sx,2-sx);cx.globalAlpha=.93-Math.min(.3,r/600)-tr*.12;ball(0,0,r,this.f.c,0,false);cx.globalAlpha=1;cx.beginPath();cx.arc(0,0,r,0,7);cx.strokeStyle=tr>.5?"#ff2d4a":INK;cx.lineWidth=tr>.5?5:3.5;cx.stroke();cx.strokeStyle="#ffffffd0";cx.lineWidth=Math.max(3,r*.08);cx.lineCap="round";cx.beginPath();cx.arc(0,0,r*.76,3.5,4.4);cx.stroke();cx.beginPath();cx.arc(0,0,r*.76,4.62,4.72);cx.stroke();
  if(r>38&&this.ph==="blow"){txt("x"+this.m.toFixed(2),0,-2,Math.min(46,r*.42),"#fff",INK,"center",r*1.7);if(r>60)txt(GUM.won(this.money*this.m),0,r*.36,Math.min(22,r*.2),"#fff",INK,"center",r*1.6)}cx.restore()},
 splat(){const q=Math.min(1,this.t*9),c=this.f.c;cx.save();cx.translate(this.MX-12,this.MY-46);cx.scale(q,q);cx.beginPath();for(let i=0;i<=60;i++){const a=i/60*6.2832,r=80+7*Math.sin(a*5+1)+5*Math.sin(a*8)+4*Math.sin(a*3+2);cx.lineTo(Math.cos(a)*r*1.06,Math.sin(a)*r*.82)}cx.fillStyle=c;cx.fill();cx.strokeStyle=INK;cx.lineWidth=3.5;cx.stroke();for(const[x,l]of[[-44,34],[-8,52],[38,28]]){const d=l*Math.min(1,this.t*1.4);rr(x-8,40,16,d+14,8,c);ball(x,54+d,10,c,0)}cx.globalAlpha=.7;oval(-34,-34,18,7,"#fff");cx.globalAlpha=1;
  const b=this.t%.9>.78;for(const x of[-27,27]){if(b){cx.strokeStyle=INK;cx.lineWidth=4;cx.beginPath();cx.moveTo(x-9,-6);cx.lineTo(x+9,-6);cx.stroke()}else{ball(x,-6,14,"#fff",3,false);ball(x+Math.sin(this.t*5)*4,-5,5.5,INK,0)}}cx.restore()},
 draw(){
  bg("gum",()=>{fillBox(-20,-20,400,640,"#40306e");cx.strokeStyle="#57458c";cx.lineWidth=2;for(let y=120;y<=470;y+=50){cx.beginPath();cx.moveTo(-20,y);cx.lineTo(380,y);cx.stroke()}for(let x=14;x<380;x+=48){cx.beginPath();cx.moveTo(x,90);cx.lineTo(x,470);cx.stroke()}fillBox(-20,512,400,120,"#ff8fb5");fillBox(-20,512,400,5,INK);for(let x=-20;x<380;x+=40)rr(x,524,22,90,0,"#ffa6c5")});
  this.chart();const tr=this.trem(),puff=this.ph==="blow"?1+Math.sin(this.z*16)*.012:1,face=this.ph==="sold"?"love":this.ph==="pop"?"main":"main";
  shade(180,520,190);const w=face==="love"?214:220,i=IMG[face],h=w*i.naturalHeight/i.naturalWidth;put(face,180+Math.sin(this.z*50)*tr*3,524-h/2*puff-(this.ph==="sold"?Math.abs(Math.sin(this.t*11))*16:0),w,0,2-puff,puff);
  if(this.ph==="pop")this.splat();else this.bubble();
  if(this.ph==="wait"){const q=Math.sin(this.z*6)*3;ball(this.MX,this.MY,11,this.f.c,3);box(40,118-q,280,112,24,"#fff",4);rr(56,136-q,64,76,10,this.f.c);rr(56,160-q,64,28,0,"#ffffff90");txt("껌",88,174-q,20,INK,null);txt(this.f.n,134,156-q,27,INK,null,"left",172);txt(this.f.say,134,190-q,14.5,"#5d5873",null,"left",176)}
  if(this.ph==="blow"&&this.word){box(60,84,240,38,19,"#fff",4);txt(this.word,180,103,18,INK,null,"center",214)}
  if(this.ph==="sold"){box(60,84,240,38,19,"#c9ffdd",4);const b=this.k==="bank";txt(b?"이자는 여기까지래":`x${this.m.toFixed(2)}에 팔았다`,180,103,18,INK,null,"center",214);if(!b&&this.t>.28){const gap=this.peak/this.m;txt(`꼭대기는 x${this.peak.toFixed(2)}`,180,154,gap>1.5?30:24,gap>1.5?"#ffb0bd":"#fff");if(gap<1.06)txt("기가 막힌 타이밍!",180,188,22,"#ffe27a");else if(gap>1.5)txt("조금만 더 불걸...",180,190,20,"#fff")}}
  if(this.ph==="pop"&&this.t>.25){box(60,84,240,38,19,"#ffe27a",4);txt("반토막! 껌이 얼굴에 붙었다",180,103,17,INK,null,"center",220)}
  box(40,546,280,42,21,this.ph==="blow"?(tr>.5?"#ff5d6c":"#ffe27a"):"#fff",4);txt({wait:"꾹 눌러서 불기",blow:this.k==="bank"&&this.m>=1.15?"이자 끝. 놓기":"손 떼면 팔기",sold:"다음 껌",pop:"다음 껌"}[this.ph],180,567,19,INK,null);
  fillBox(-20,-20,400,84,"#1d1836");txt(GUM.won(this.shown),18,30,28,this.ph==="pop"?"#8fb8ff":"#ffe27a",null,"left",226);txt(`껌 ${Math.min(GUM.ROUNDS,this.i+1)}/${GUM.ROUNDS}`,342,30,20,"#fff",null,"right");for(let i=0;i<GUM.ROUNDS;i++)rr(18+i*32.6,50,29,5,3,i<this.i?"#ff9fc0":i===this.i?"#ffe27a":"#3b3466")}};
