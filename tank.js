// 코롱이 수족관: 낚시로 모은 물고기가 사는 곳. 점수도 시간도 없다. 목록에는 안 나오고 도감과 "코롱이 멍"에서 들어온다.
GAMES.tank={hide:true,sub:"",name:"코롱이 수족관",how:"물을 누르면 밥, 물고기를 누르면 인사",unit:"",img:"curious",col:"#a5dcf5",
 FLOOR:["can","floor","jeonse","hold","saeu"],TOP:74,BED:520,
 init(){
  this.z=0;this.food=[];this.bub=[];this.say=null;const fit=clamp(1.2-Object.keys(DEX).length*.025,.72,1);this.f=Object.entries(DEX).flatMap(([k,[n,cm]])=>{const s=FISH.get(k);return Array.from({length:n>=5&&s.big<2?2:1},(_,i)=>{const low=this.FLOOR.includes(k),size=[.5,.66,.9,1.25][s.big]*(k==="danta"?.8:1)*(i?.8:1)*fit;
   return{k,s:size,low,x:rnd(50,310),y:low?this.BED-26*size-rnd(0,14):rnd(this.TOP+50,this.BED-80),vx:rnd(-1,1)<0?-1:1,vy:0,d:1,w:rnd(0,7),sp:low?rnd(5,11):rnd(17,32)*(s.big>2?.6:1),turn:rnd(2,7),r:40*size,yum:0}})}).sort((a,b)=>b.s-a.s)},
 down(x,y){
  if(!this.f.length){start("fish");return}
  const f=[...this.f].reverse().find(f=>Math.hypot((f.x-x)/1.25,f.y-y)<f.r*.8+8);
  if(f){const s=FISH.get(f.k);f.yum=.5;f.vx=x>f.x?-1:1;f.turn=3;snd("pop",1.5-f.s*.6);this.say={f,n:s.n,l:`${s.d}`,cm:DEX[f.k][1],t:4.2};return}
  if(y<this.TOP||y>this.BED)return;this.say=null;snd("tick",1.4);for(let i=0;i<5&&this.food.length<30;i++)this.food.push({x:clamp(x+rnd(-18,18),16,344),y:Math.max(this.TOP+4,y+rnd(-10,10)),v:rnd(13,24),w:rnd(0,7),t:0})},
 tick(dt){
  this.z+=dt;if(this.say&&(this.say.t-=dt)<=0)this.say=null;
  if(Math.random()<dt*1.6)this.bub.push({x:any([58,62,300,rnd(20,340)]),y:this.BED,r:rnd(2,6),w:rnd(0,7)});for(const b of this.bub)b.y-=(30+b.r*7)*dt;this.bub=this.bub.filter(b=>b.y>this.TOP+4);
  for(const o of this.food){o.t+=dt;if(o.y<this.BED-4)o.y+=o.v*dt;o.x+=Math.sin(this.z*2+o.w)*7*dt}this.food=this.food.filter(o=>!o.eat&&o.t<26);
  for(const f of this.f){
   f.w+=dt*(2+f.sp*.06);f.yum=Math.max(0,f.yum-dt);f.turn-=dt;let tx=0,ty=0,best=null,bd=f.low?110:230;
   for(const o of this.food){if(f.low&&o.y<this.BED-60)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<bd){bd=d;best=o}}
   if(best){tx=best.x-(f.x-f.d*f.r*.8);ty=best.y-f.y;const l=Math.hypot(tx,ty)||1,v=f.sp*2.6+18;if(Math.abs(tx)>5)f.vx=tx>0?1:-1;f.x+=tx/l*v*dt;f.y+=ty/l*v*dt;
    if(l<f.r*.45+6){best.eat=1;f.yum=.6;snd("pop",1.9-f.s*.6);if(Math.random()<.3)pop(any(["냠","한 입 더","배당 들어왔다"]),f.x,f.y-f.r*.7,17,"#ffe27a")}}
   else{if(f.turn<0){f.turn=rnd(4,11);if(Math.random()<.45)f.vx*=-1;f.ty=f.low?this.BED-26*f.s-rnd(0,14):rnd(this.TOP+44,this.BED-50-f.r*.5)}f.x+=f.vx*f.sp*dt;if(f.ty)f.y+=clamp(f.ty-f.y,-1,1)*f.sp*.35*dt;f.y+=Math.sin(f.w)*(f.low?.6:3)*dt}
   const m=f.r*.8;if(f.x<m){f.x=m;f.vx=1}if(f.x>W-m){f.x=W-m;f.vx=-1}f.y=clamp(f.y,this.TOP+f.r*.6,this.BED-20*f.s);
   f.d+=clamp(-f.vx-f.d,-dt*4,dt*4)}}, // d: 1이면 왼쪽, -1이면 오른쪽. 그 사이는 몸을 돌리는 중
 weed(x,h,c,i){cx.strokeStyle=c;cx.lineWidth=9;cx.lineCap="round";cx.beginPath();cx.moveTo(x,this.BED+8);for(let k=1;k<=6;k++)cx.lineTo(x+Math.sin(this.z*1.1+k*.7+i)*k*2.4,this.BED+8-h*k/6);cx.stroke()},
 draw(){
  const T=this.TOP,B=this.BED;
  bg("tank",()=>{fillBox(-20,-20,W+40,H+40,"#f1e2cf");fillBox(-20,T,W+40,B,lg(T,B,"#9be4f2","#3aa6d6","#1d62ab"));
   cx.save();cx.beginPath();cx.rect(0,T,W,B-T);cx.clip();for(let i=0;i<5;i++){cx.globalAlpha=.1;cx.fillStyle="#fff";cx.beginPath();cx.moveTo(30+i*78,T);cx.lineTo(64+i*78,T);cx.lineTo(10+i*78,B);cx.lineTo(-60+i*78,B);cx.fill()}cx.globalAlpha=1;cx.restore();
   cx.beginPath();cx.moveTo(-20,B+30);for(let x=-20;x<=W+20;x+=10)cx.lineTo(x,B-6+Math.sin(x*.035)*7);cx.lineTo(W+20,B+30);cx.fillStyle="#f0d59a";cx.fill();for(let i=0;i<60;i++)ball((i*71)%360,B+4+(i*13)%22,1.3+i%3*.7,i%2?"#d8b877":"#fff0c9",0);
   // 가라앉은 보물 상자
   box(266,B-40,62,36,5,"#9a6136",3.4);box(262,B-58,70,22,8,"#b87742",3.4);box(289,B-44,16,17,3,"#ffd13d",2.6);for(const[x,y]of[[256,B-4],[336,B-3],[248,B+3]])ball(x,y,6,"#ffd13d",2.4,false)});
  for(const[x,h,c,i]of[[22,120,"#2f9a6a",0],[40,82,"#43b87f",2],[226,64,"#2f9a6a",4],[346,134,"#43b87f",1]])this.weed(x,h,c,i);
  for(const b of this.bub){cx.beginPath();cx.arc(b.x+Math.sin(b.y*.05+b.w)*5,b.y,b.r,0,7);cx.strokeStyle="#ffffffb5";cx.lineWidth=1.6;cx.stroke()}
  for(const o of this.food)ball(o.x,o.y,3,"#c8763a",1.6,false);
  for(const f of this.f){const k=1+Math.sin(f.yum*14)*f.yum*.2,d=Math.abs(f.d)<.12?.12:f.d;cx.save();cx.translate(f.x,f.y);cx.scale(d,1);
   ART(f.k,0,0,f.s*k,Math.sin(f.w)*.05,d<0);cx.restore()}
  // 어항 테두리와 바깥에서 구경하는 코롱이
  cx.globalAlpha=.18;cx.fillStyle="#fff";cx.beginPath();cx.moveTo(26,T+8);cx.lineTo(66,T+8);cx.lineTo(26,T+120);cx.fill();cx.globalAlpha=1;fillBox(-20,T-4,W+40,8,"#ffffffcc");fillBox(-20,T-6,W+40,3,INK);fillBox(-20,B+26,W+40,60,"#c48a5a");fillBox(-20,B+24,W+40,4,INK);
  const look=this.say?this.say.f:this.f[0];put(this.f.length?(this.food.length?"love":"curious"):"mung",64+(look?clamp((look.x-180)*.05,-8,8):0),B+30+Math.sin(this.z*1.4)*2,96,look?clamp((look.x-64)*.0004,-.08,.12):0);
  fillBox(-20,-20,W+40,T+10,"#1d1836");txt("코롱이 수족관",14,24,22,"#ffe27a",null,"left");txt(`${Object.keys(DEX).length}종 살고 있음`,346,24,16,"#fff",null,"right");txt("밥 주고, 멍하니 보고, 그게 다예요",14,50,15,"#c9c4e4",null,"left");
  if(!this.f.length){box(40,230,280,120,22,"#fff",4);txt("아직 아무도 안 산다",180,270,24,INK,null);txt("눌러서 낚시하러 가기",180,310,18,"#1f4fd1",null);return}
  if(this.say){const s=this.say;box(124,B+32,226,44,14,"#fff",3);txt(s.n,136,B+47,17,"#d7263d",null,"left",130);txt(s.cm+"cm",340,B+47,14,"#5d5670",null,"right");txt(s.l,136,B+65,13,INK,null,"left",204);
   cx.strokeStyle="#fff";cx.lineWidth=2.4;cx.setLineDash([4,5]);cx.beginPath();cx.ellipse(s.f.x,s.f.y,s.f.r*1.35,s.f.r*.95,0,0,7);cx.stroke();cx.setLineDash([])}}};
$("tank1").onclick=()=>{$("dex").hidden=true;start("tank")};
