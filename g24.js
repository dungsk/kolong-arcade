// 27. 돌멩이 장사: 손님 말을 듣고 오기 전에 가격표를 맞춘다. 규칙은 stone.js
GAMES.stone={sub:"길에서 주운 돌 팔기",name:"돌멩이 장사",how:"손님 말 듣고 가격표 끌기. 비싸면 가요!",unit:"원",img:"hearts",col:"#cfe3b4",
 init(){this.s=0;this.shown=0;this.could=0;this.n=0;this.z=0;this.list=STONE.deal(Math.random);this.p=10000;this.f=.2;this.gone=[];this.streak=0;this.i=-1;this.next()},
 next(){this.i++;if(this.i>=this.list.length){this.ph="end";this.t=0;return}this.k=this.list[this.i];this.T=STONE.time(this.i);this.ph="come";this.t=0;snd("pop",.8+Math.random()*.4)},
 set(x){const p=STONE.at((x-40)/280);if(p!==this.p){if(Math.floor(p/2500)!==Math.floor(this.p/2500))snd("tick",.7+p/60000);this.p=p}},
 down(x,y){if(this.ph==="show"&&this.t>.45)return this.leave();if(y>380)this.set(x)},move(x){if(held)this.set(x)},
 leave(){this.gone.push({k:this.k,r:this.r,x:this.X(),t:0});this.next()},
 // 걸어오는 자리: 왼쪽 밖에서 가판대 앞까지
 X(){return this.ph==="come"?-50+190*Math.min(1,this.t/this.T*1.06):140},
 meet(){const c=this.k,r=STONE.judge(this.p,c.max);this.r={...r,price:this.p,max:c.max};this.could+=c.max;this.ph="show";this.t=0;
  if(r.free){pop("안 팔길 잘했다",180,178,28,"#8df0b2");snd("boing",.7);return}
  if(r.sold){this.s+=this.p;this.n++;this.streak=r.q>=.85?this.streak+1:0;pop("+"+STONE.won(this.p),180,176,r.q>=.85?40:32,r.q>=.85?"#ffe27a":"#fff");burst(236,400,r.q>=.85?30:10,["#ffe27a","#ffcf33","#fff"],r.q>=.85?480:260);snd("up",.8+r.q*.5+this.streak*.06);if(r.q>=.85){flash=.35;navigator.vibrate?.(20)}}
  else{this.streak=0;shake(9);snd("fart",1.1);navigator.vibrate?.([20,30,20])}},
 tick(dt){this.z+=dt;this.t+=dt;this.shown+=(this.s-this.shown)*Math.min(1,dt*10);if(Math.abs(this.s-this.shown)<60)this.shown=this.s;for(const g of this.gone){g.t+=dt;g.x+=dt*(g.r.sold?190:300)}this.gone=this.gone.filter(g=>g.x<430);
  if(this.ph==="come"&&this.t>=this.T)this.meet();else if(this.ph==="show"&&this.t>1.25)this.leave();else if(this.ph==="end"&&this.t>.5)finish(this.s,STONE.line(this.s,this.could),this.s/this.could>=.7?"hearts":this.s/this.could>=.45?"love":"mung",.05)},
 stone(x,y,w,love){cx.save();cx.translate(x,y);cx.scale(w/60,w/60);cx.beginPath();cx.moveTo(-28,14);cx.quadraticCurveTo(-34,-10,-12,-20);cx.quadraticCurveTo(10,-28,24,-10);cx.quadraticCurveTo(34,8,26,16);cx.quadraticCurveTo(0,24,-28,14);cx.closePath();cx.fillStyle="#a7a9b4";cx.fill();cx.strokeStyle=INK;cx.lineWidth=4;cx.stroke();cx.beginPath();cx.moveTo(-14,-11);cx.quadraticCurveTo(0,-20,12,-12);cx.strokeStyle="#d9dbe4";cx.lineWidth=4;cx.lineCap="round";cx.stroke();ball(-8,0,2.8,INK,0);ball(9,0,2.8,INK,0);cx.strokeStyle=INK;cx.lineWidth=2.4;cx.beginPath();love?cx.arc(0,4,4,.2,2.9):cx.moveTo(-4,7),love||cx.lineTo(5,7);cx.stroke();cx.restore()},
 guest(c,x,r){const ok=r?.sold,no=r&&!ok,img=ok?"love":no?"sulky":"walk",y=386-Math.abs(Math.sin(this.z*9+x*.03))*(r&&this.ph==="show"&&x===140&&!ok?0:7),w=img==="walk"?104:118;shade(x,440,110);put(img,x,y,w);
  // 차림은 얼굴이 옆을 볼 때(걸어올 때)만 얹는다
  if(img==="walk"){cx.save();cx.translate(x,y);cx.strokeStyle=INK;cx.lineWidth=3;cx.lineJoin="round";if(c.look==="shade"){rr(12,-21,30,14,6,INK);rr(16,-18,9,4,2,"#ffffff80");cx.beginPath();cx.moveTo(14,-15);cx.lineTo(-18,-18);cx.stroke()}
   if(c.look==="tie"){cx.beginPath();cx.moveTo(8,20);cx.lineTo(20,20);cx.lineTo(23,40);cx.lineTo(15,48);cx.lineTo(7,40);cx.closePath();cx.fillStyle="#d3324a";cx.fill();cx.stroke()}
   if(c.look==="bag"){box(-48,16,34,38,10,"#5b8ff0",3);fillBox(-42,34,22,3,INK)}
   if(c.look==="hat"){cx.beginPath();cx.ellipse(4,-40,44,9,0,0,7);cx.fillStyle="#d9a441";cx.fill();cx.stroke();cx.beginPath();cx.arc(4,-42,24,3.14,0);cx.closePath();cx.fill();cx.stroke();fillBox(-19,-49,46,7,"#d3324a")}cx.restore()}
  if(ok)this.stone(x+44,y+22,38,true)},
 draw(){
  bg("stone",()=>{fillBox(-20,-20,400,640,lg(60,420,"#bfe6f7","#eef8e4"));cloud(70,150,.8);cloud(300,128,.6);oval(60,440,190,90,"#a9d48b");oval(320,446,200,80,"#97c879");fillBox(-20,430,400,200,"#e9d6b2");fillBox(-20,430,400,5,"#c9ae7e");for(let i=0;i<16;i++)oval(rnd(0,360),rnd(446,480),rnd(2,5),2,"#c9ae7e")});
  for(const g of this.gone)this.guest(g.k,g.x,g.r);if(this.ph!=="end")this.guest(this.k,this.X(),this.ph==="show"?this.r:null);
  // 가판대와 주인
  put(this.ph==="show"?(this.r.sold?"hearts":this.r.free?"love":"mung"):"curious",304,322,92);box(222,372,150,100,8,"#c98445",4);fillBox(224,396,146,5,"#8a552c");for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(214+i*28,232);cx.lineTo(242+i*28,232);cx.lineTo(242+i*28,256);cx.arc(228+i*28,256,14,0,3.14);cx.closePath();cx.fillStyle=i%2?"#fff":"#ff6f6f";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke()}for(const x of[224,366]){fillBox(x-3,262,7,112,INK)}if(!(this.ph==="show"&&this.r.sold))this.stone(256,364,46);
  // 가격표
  const bad=this.ph==="show"&&!this.r.sold&&!this.r.free;cx.save();cx.translate(296,432);cx.rotate(Math.sin(this.z*3)*.02);box(-66,-24,132,48,9,bad?"#ffd0d6":"#fff",4);txt(STONE.won(this.ph==="show"?this.r.price:this.p),0,1,25,bad?"#d3324a":INK,null,"center",118);cx.restore();
  // 손님 말
  const x=this.X();if(this.ph==="come"||this.ph==="show"){const r=this.ph==="show"&&this.r,s=r?(r.free?"구독 취소할 거예요":r.sold?(r.q>=.85?"전 재산 다 썼다...":r.q>=.5?"괜찮네요!":"이렇게 싸다고요?"):this.p===0?"공짜는 무서운데...":r.price>r.max*2?"돌이잖아요!!":"너무 비싸요"):this.k.say;cx.font=`800 19px ${FONT}`;const w=Math.min(324,cx.measureText(s).width+34),bx=clamp(x,16+w/2,344-w/2);box(bx-w/2,268-62,w,44,20,r?(r.sold?"#c9ffdd":r.free?"#fff":"#ffd0d6"):"#fff",4);cx.beginPath();const tx=clamp(x,bx-w/2+22,bx+w/2-22);cx.moveTo(tx-9,248);cx.lineTo(tx+9,248);cx.lineTo(tx+2,264);cx.closePath();cx.fillStyle=r?(r.sold?"#c9ffdd":r.free?"#fff":"#ffd0d6"):"#fff";cx.fill();txt(s,bx,229,19,INK,null,"center",w-26)}
  // 끌기 막대
  box(16,492,328,92,20,"#1d1836",0);const X=40+280*this.p/STONE.TOP;rr(40,530,280,14,7,"#3b3466");rr(40,530,Math.max(14,X-40),14,7,"#ffe27a");for(const[v,l]of[[0,"0"],[10000,"1만"],[20000,"2만"],[30000,"3만"],[40000,"4만"],[50000,"5만"]])txt(l,40+280*v/STONE.TOP,570,13,"#cfcbe6",null);
  if(this.ph==="show"&&this.r.max){const m=40+280*this.r.max/STONE.TOP;fillBox(m-2,518,4,38,"#8df0b2");txt(`${STONE.won(this.r.max)}까지 낼 생각이었다`,clamp(m,104,256),508,14,"#8df0b2",null)}else if(this.ph==="come"){const q=1-this.t/this.T;rr(40,504,280*q,6,3,q<.3?"#ff5d6c":"#8df0b2")}
  ball(X,537,20,held?"#ffd23e":"#fff",4);
  fillBox(-20,-20,400,84,"#1d1836");txt(STONE.won(Math.round(this.shown/100)*100),18,32,28,"#ffe27a",null,"left",230);txt(`손님 ${Math.min(STONE.COUNT,this.i+1)}/${STONE.COUNT}`,342,32,17,"#fff",null,"right")}};
