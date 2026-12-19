// 28. 버그 아니고 기능입니다: 코드를 갉아 먹는 벌레 잡기. 이름표가 "기능"이면 건드리지 않는다. 규칙은 bug.js
const BUGSAY=["어제까지 됐는데요?","제 컴퓨터에선 되는데요","혹시 껐다 켜 보셨어요?","간단한 수정인데요","누가 고쳤어요? 저는 아니에요","한 글자만 바꿨는데요","고객님이 전화하셨습니다","이건 다음 버전에서..."];
GAMES.bug={sub:"코드 먹는 벌레 잡기",name:"버그 아니고 기능입니다",how:"벌레를 톡톡! 이름표가 '기능'이면 안 돼요",unit:"마리",img:"surprised",col:"#b9d7f2",
 init(){this.s=0;this.t=0;this.z=0;this.nx=.5;this.bugs=[];this.guts=[];this.wv=0;this.crash=0;this.boom=0;this.undo=null;this.un=16;this.say=BUGSAY[0];this.st=0;this.end=0;this.mad=0;this.ch=[];
  cx.font=`700 16px ${FONT}`;BUG.CODE.forEach((l,i)=>{let x=44;const y=116+i*31;for(const[s,c]of l)for(const a of s){const w=a===" "?5:cx.measureText(a).width+.6;if(a!==" ")this.ch.push({a,c,x:x+w/2,y,on:true,by:0});x+=w}});this.all=this.ch.length;this.left=this.all},
 hp(){return BUG.hp(this.left,this.all)},
 spawn(kind,x,y){const e=Math.random()*3|0;if(x==null){x=e===0?-18:e===1?378:rnd(40,320);y=e===2?462:rnd(100,440)}const b={kind,x,y,a:0,w:rnd(0,6),eat:0,to:null,tag:BUG.tag(kind,Math.random()),v:rnd(.85,1.15)*(kind==="big"?.7:1),age:0};
  if(kind==="feat"){const l=Math.random()<.5;b.x=l?-20:380;b.y=rnd(110,430);b.gx=l?400:-40;b.gy=rnd(110,430)}this.bugs.push(b);return b},
 aim(b){const on=this.ch.filter(c=>c.on);if(!on.length)return b.to=null;let best=null,d=1e9;for(let i=0;i<6;i++){const c=any(on),q=Math.hypot(c.x-b.x,c.y-b.y)+rnd(0,80);if(q<d){d=q;best=c}}b.to=best},
 down(x,y){if(this.crash>0||this.end)return;const u=this.undo;if(u&&Math.hypot(u.x-x,u.y-y)<40){this.undo=null;this.back(16);return}
  if(y>468||y<66)return;const h=BUG.hit(this.bugs,x,y);
  if(h.feat>=0){const f=this.bugs[h.feat];this.bugs.splice(h.feat,1);this.crash=1.35;shake(14);snd("zap",.7);navigator.vibrate?.([40,40,60]);burst(f.x,f.y,16,["#ffcf33","#fff","#4f7ff0"]);for(let i=0;i<6;i++)this.lose(any(this.ch.filter(c=>c.on)));return}
  if(!h.bugs.length){this.guts.push({x,y,t:.25,miss:true});snd("tick",.8);return}
  const dead=h.bugs.map(i=>this.bugs[i]);this.bugs=this.bugs.filter(b=>!dead.includes(b));for(const b of dead){this.s++;this.guts.push({x:b.x,y:b.y,t:1.1,k:b.kind,a:b.a});burst(b.x,b.y,b.kind==="big"?14:7,b.kind==="fake"?["#ffcf33","#fff"]:["#9be15d","#5fb52f","#fff"],200);if(b.kind==="big"){for(const d of[-1,1]){const n=this.spawn("bug",b.x+d*20,b.y+rnd(-8,8));n.hop=d;n.age=-.22}pop("하나 고쳤더니 두 개!",180,b.y-34,20,"#ffd0d6")}else if(b.kind==="fake")pop(`'${b.tag}' 딱 걸렸다`,180,b.y-34,22,"#ffe27a")}
  if(dead.length>1){this.s+=dead.length-1;pop(`한 번에 ${dead.length}마리!`,180,y-58,24,"#8df0b2")}snd("pop",.8+Math.random()*.5);navigator.vibrate?.(10)},
 back(n){const off=this.ch.filter(c=>!c.on);for(let i=0;i<n&&off.length;i++){const c=off.splice(Math.random()*off.length|0,1)[0];c.on=true;c.by=1;this.left++}flash=.4;snd("up",1.3);pop("되돌리기!",180,250,42,"#8df0b2")},
 lose(c){if(!c||!c.on)return;c.on=false;this.left--},
 tick(dt){this.z+=dt;for(const g of this.guts)g.t-=dt;this.guts=this.guts.filter(g=>g.t>0);for(const c of this.ch)if(c.by>0)c.by-=dt*2;
  if(this.end){this.end+=dt;if(this.end>.9)finish(this.s,BUG.line(this.s),this.s>=80?"love":"mung",.05);return}
  this.t+=dt;const t=this.t;this.crash=Math.max(0,this.crash-dt);this.boom=Math.max(0,this.boom-dt);this.st+=dt;if(this.st>4.5){this.st=0;this.say=any(BUGSAY)}
  if((this.nx-=dt)<=0){this.nx=BUG.gap(t)*rnd(.8,1.2);this.spawn(BUG.kind(t,Math.random()))}
  const w=BUG.waves(t);if(w>this.wv){this.wv=w;this.boom=1.9;this.q=BUG.crowd(w);this.qt=.5;this.say="배포했습니다! 저는 퇴근합니다";this.st=-1;snd("up",.6);shake(6)}
  if(this.q>0&&(this.qt-=dt)<=0){this.q--;this.qt=.13;this.spawn("bug")}
  if((this.un-=dt)<=0&&!this.undo&&this.hp()<.85){this.undo={x:rnd(70,290),y:rnd(130,400),t:4};this.un=15;snd("pop",1.5)}if(this.undo&&(this.undo.t-=dt)<=0)this.undo=null;
  for(const b of this.bugs){b.age+=dt;if(b.age<0){b.x=clamp(b.x+b.hop*dt*140,14,346);continue}const v=BUG.speed(t)*b.v;
   if(b.kind==="feat"){const d=Math.hypot(b.gx-b.x,b.gy-b.y);b.a=Math.atan2(b.gy-b.y,b.gx-b.x);b.x+=(b.gx-b.x)/d*v*dt;b.y+=(b.gy-b.y)/d*v*dt;if(d<12)b.gone=true;continue}
   if(!b.to||!b.to.on){b.eat=0;this.aim(b)}if(!b.to)continue;const c=b.to,d=Math.hypot(c.x-b.x,c.y-b.y);
   if(d>7){b.a=Math.atan2(c.y-b.y,c.x-b.x);const m=Math.min(d,v*dt);b.x+=(c.x-b.x)/d*m;b.y+=(c.y-b.y)/d*m}else if((b.eat+=dt)>(b.kind==="big"?.34:.64)){this.lose(c);b.to=null;b.eat=0;if(Math.random()<.4)snd("tick",1.6);parts.length<160&&parts.push({x:c.x,y:c.y,vx:rnd(-40,40),vy:-60,r:3,a:0,c:"#fff",t:.4,k:0})}}
  this.bugs=this.bugs.filter(b=>!b.gone);this.mad=this.hp()<.35?1:0;
  if(this.hp()<=0){this.end=.01;shake(16);snd("down",.7);burst(180,270,40,["#ff5d6c","#ffcf33","#fff"],420)}},
 bugAt(b,x,y){const big=b.kind==="big",tagd=b.tag,r=big?15:11,w=this.z*16+b.w;cx.save();cx.translate(x,y);cx.rotate(b.a);cx.strokeStyle="#8f99c4";cx.lineWidth=3;cx.lineCap="round";for(let i=-1;i<2;i++)for(const s of[-1,1]){const q=Math.sin(w+i*2+s)*4;cx.beginPath();cx.moveTo(i*r*.55,0);cx.lineTo(i*r*.75+q,s*(r+6));cx.stroke()}cx.beginPath();cx.moveTo(r,-3);cx.lineTo(r+9,-8);cx.moveTo(r,3);cx.lineTo(r+9,8);cx.stroke();cx.strokeStyle=INK;
  cx.beginPath();cx.ellipse(0,0,r*1.25,r,0,0,7);cx.fillStyle=tagd?"#ffcf33":big?"#b55ae0":"#ff6b5e";cx.fill();cx.stroke();cx.beginPath();cx.moveTo(-r*1.2,0);cx.lineTo(r*.5,0);cx.lineWidth=2;cx.stroke();if(!tagd){ball(-r*.3,-r*.45,r*.2,INK,0);ball(-r*.3,r*.45,r*.2,INK,0)}ball(r*.8,-r*.35,r*.3,"#fff",0);ball(r*.8,r*.35,r*.3,"#fff",0);ball(r*.92,-r*.35,r*.15,INK,0);ball(r*.92,r*.35,r*.15,INK,0);cx.restore();
  if(tagd){rr(x-27,y-44,54,27,8,INK);rr(x-25,y-42,50,23,7,"#fff");txt(tagd,x,y-30,18,INK,null)}},
 draw(){
  bg("bug",()=>{fillBox(-20,-20,400,640,"#2c3350");fillBox(-20,470,400,160,"#c99762");fillBox(-20,470,400,6,"#e6bb88");rr(8,72,344,400,14,"#11131f");rr(12,76,336,392,11,"#1e2233");cx.save();cx.beginPath();cx.roundRect(12,76,336,392,11);cx.clip();fillBox(12,76,336,20,"#353b55");fillBox(12,96,24,380,"#262b40");cx.restore();for(const[i,c]of[[0,"#ff6b5e"],[1,"#ffcf33"],[2,"#7bd957"]])ball(26+i*15,86,4.5,c,0);txt("진짜최종_v2(수정).js",180,87,12,"#c6cbe4",null);for(let i=0;i<BUG.CODE.length;i++)txt(String(i+1),24,116+i*31,11,"#6b7396",null);rr(150,470,60,14,4,"#11131f");rr(118,482,124,9,5,"#11131f")});
  const C={k:"#ff8fb3",f:"#7cc7ff",c:"#87ad7c",n:"#ffcf6b","":"#e9ecf8"};cx.font=`700 16px ${FONT}`;cx.textAlign="center";cx.textBaseline="middle";for(const c of this.ch){if(c.on){cx.fillStyle=c.by>0?"#fff":C[c.c];cx.fillText(c.a,c.x,c.y-(c.by>0?c.by*6:0))}else fillBox(c.x-4,c.y+7,8,2,"#3d4463")}
  for(const g of this.guts)if(g.miss){cx.globalAlpha=g.t*4;cx.beginPath();cx.arc(g.x,g.y,30-g.t*50,0,7);cx.strokeStyle="#fff";cx.lineWidth=2;cx.stroke();cx.globalAlpha=1}else{cx.globalAlpha=Math.min(.8,g.t);oval(g.x,g.y,15,11,g.k==="fake"?"#ffcf33":"#9be15d");oval(g.x+12,g.y+7,5,4,"#9be15d");oval(g.x-13,g.y-6,4,3,"#9be15d");cx.globalAlpha=1}
  const u=this.undo;if(u){const s=1+Math.sin(this.z*8)*.06;cx.save();cx.translate(u.x,u.y);cx.scale(s,s);box(-44,-22,88,44,10,"#8df0b2",4);txt("Ctrl+Z",0,0,20,INK,null);cx.restore()}
  for(const b of this.bugs)if(!b.tag)this.bugAt(b,b.x,b.y);for(const b of this.bugs)if(b.tag)this.bugAt(b,b.x,b.y);
  if(this.crash>0){rr(12,76,336,392,11,"#1667c9");txt(":(",48,176,72,"#fff",null,"left");txt("방금 그거 기능이었어요",48,256,23,"#fff",null,"left",280);txt(`고객이 찾아오는 중 ${Math.round((1-this.crash/1.35)*100)}%`,48,292,17,"#cfe3ff",null,"left",280)}
  else if(this.end){rr(12,76,336,392,11,"#08090f");txt("서버가 꺼졌습니다",180,260,28,"#ff8f8f",null);txt("코롱이도 꺼졌습니다",180,298,17,"#8f96b8",null)}
  else if(this.boom>0){const k=Math.min(1,(1.9-this.boom)*6,this.boom*4);cx.globalAlpha=k;fillBox(-20,222,400,76,"#ffcf33");for(let i=-2;i<16;i++){for(const y of[222,290]){cx.beginPath();cx.moveTo(i*28,y);cx.lineTo(i*28+14,y);cx.lineTo(i*28+6,y+8);cx.lineTo(i*28-8,y+8);cx.fillStyle=INK;cx.fill()}}txt("금요일 오후 6시 배포!",180,261,29,INK,null);cx.globalAlpha=1}
  put(this.end?"mung":this.crash>0?"surprised":this.mad?"sulky":"curious",64,536,112,0);
  cx.font=`800 17px ${FONT}`;const w=Math.min(214,cx.measureText(this.say).width+30);cx.beginPath();cx.moveTo(136,528);cx.lineTo(120,538);cx.lineTo(136,544);cx.fillStyle="#fff";box(130,512,w,44,16,"#fff",4);cx.beginPath();cx.moveTo(134,528);cx.lineTo(118,538);cx.lineTo(134,544);cx.closePath();cx.fillStyle="#fff";cx.fill();txt(this.say,130+w/2,533,17,INK,null,"center",w-22);
  fillBox(-20,-20,400,84,"#1d1836");txt(this.s+"마리",18,32,30,"#ffe27a",null,"left");const h=this.hp();txt("서버",206,32,15,"#cfcbe6",null,"right");rr(214,22,128,20,10,"#3b3466");if(h>0)rr(214,22,Math.max(20,128*h),20,10,h<.35?(Math.sin(this.z*14)>0?"#ff5d6c":"#ffb3ba"):"#8df0b2")}};
