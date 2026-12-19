// 13. 뽁뽁이: 누르거나 문질러서 다 터뜨린다. 자는 코롱이만 피한다.
// 문지르면 빠르지만 자는 코롱이를 건드리기 쉽다. 빠름과 조심 사이에서 고르는 것이 이 게임의 전부다.
GAMES.wrap={sub:"문지르면 다 터진다",name:"뽁뽁이",how:"다 터뜨려! 코롱이는 깨우지 말고",unit:"점",img:"lying",col:"#c9f0e6",
 LABEL:["월요일","카드값","밀린 답장","회의록","알람 소리","뱃살 걱정","읽씹","야근","환불 문의","단톡방 999+","층간 소음","퇴근 5분 전 호출"],
 SKIN:[["#9fe3d6","#e9fffa","#57b9a8"],["#ffc2d4","#fff1f5","#e985a3"],["#ffdf94","#fff9e6","#e0ad3c"],["#b9c8ff","#f0f3ff","#7f94e6"],["#d5bdf7","#f8f1ff","#a582d8"]],
 R:25.5,
 init(){this.z=0;this.tl=30;this.s=0;this.c=0;this.best=0;this.n=0;this.sheet=0;this.woke=0;this.hold=false;this.on=-1;this.quiet=0;this.names=[...this.LABEL].sort(()=>Math.random()-.5);this.next()},
 next(){
  const k=this.sheet++,spots=[];for(let r=0;r<9;r++)for(let i=0;i<(r%2?5:6);i++)spots.push({x:(r%2?64:35)+i*58,y:126+r*53,k:"n",hp:1,pop:0,sq:0,rot:rnd(0,6)});
  const free=[...spots].sort(()=>Math.random()-.5),give=(t,n,hp=1)=>{while(n-->0){const b=free.pop();b.k=t;b.hp=hp}};
  give("zzz",Math.min(6,1+k));give("fart",4);give("bomb",k?2:1);give("gold",2);give("tough",Math.min(6,1+k),3);
  this.b=spots;this.in=0;this.skin=this.SKIN[k%this.SKIN.length];this.label=this.names[k%this.names.length];this.on=-1},
 left(){return this.b.some(b=>!b.pop&&b.k!=="zzz")},
 hit(i,chain=0){
  const b=this.b[i];if(b.pop)return;b.sq=1;
  if(b.k==="zzz"){if(chain)return;b.pop=1;this.woke++;this.c=0;this.tl-=2;this.s=Math.max(0,this.s-50);snd("down",1.5);shake(10);pop("깨웠다!! -2초",b.x,b.y-34,26,"#ff5d6c");return}
  if(--b.hp>0&&!chain){snd("boing",1.5-b.hp*.2);pop(b.hp>1?"질기다!":"한 번 더!",b.x,b.y-30,18);return}
  b.pop=1;this.n++;this.c++;this.best=Math.max(this.best,this.c);this.quiet=.9;navigator.vibrate?.(7);
  const v={n:10,fart:30,bomb:40,gold:150,tough:60}[b.k]+Math.min(20,this.c/4|0);this.s+=v;const[a,w,d]=this.skin;
  if(b.k==="fart"){snd("fart",rnd(.9,1.7));pop(any(["뿡","뿌웅~","뽀옹","푸슉"]),b.x,b.y-26,24,"#d9f07a");burst(b.x,b.y,6,["#d9f07a","#b5d24a"],120)}
  else if(b.k==="gold"){snd("up",1.2);pop("+150",b.x,b.y-26,26,"#ffe27a");burst(b.x,b.y,13,["#ffe27a","#fff","#ffb02e"],240)}
  else if(b.k==="bomb"){snd("crash");shake(12);flash=.35;pop("펑!!",b.x,b.y,38,"#ff8a4c");burst(b.x,b.y,15,["#ff8a4c","#ffe27a","#fff"],340);this.b.forEach((o,j)=>{if(j!==i&&!o.pop&&Math.hypot(o.x-b.x,o.y-b.y)<64)this.hit(j,1)})}
  else{snd("pop",1+Math.min(24,this.c)*.028+rnd(-.05,.05));burst(b.x,b.y,b.k==="tough"?8:3,[w,d,"#fff"],b.k==="tough"?200:130)}
  if(this.c%25===0){pop(this.c+"번 연속!",180,300,36,"#ffe27a");snd("up",1.1)}
  if(!chain&&!this.left()&&!this.done){this.done=.55;this.s+=200;{const g=Math.max(.5,3.4-this.sheet*.4);this.tl=Math.min(30,this.tl+g);pop(`${this.label} 끝!! +${+g.toFixed(1)}초`,180,280,36,"#ffe27a")}flash=.6;snd("up",.9);const safe=this.b.filter(b=>b.k==="zzz"&&!b.pop).length;if(safe){this.s+=safe*50;pop(`잘 자는 코롱이 ${safe}마리 +${safe*50}`,180,330,22,"#9be7ff")}}},
 touch(x,y){const i=this.b.findIndex(b=>Math.hypot(b.x-x,b.y-y)<this.R-(b.k==="zzz"?5:0));if(i!==this.on){this.on=i;if(i>=0)this.hit(i)}},
 down(x,y){if(this.in<1||this.done)return;this.hold=true;this.on=-1;this.px=x;this.py=y;this.touch(x,y)},
 // 빨리 문지르면 점이 띄엄띄엄 오므로 사이를 채운다
 move(x,y){if(!this.hold||this.done)return;const d=Math.hypot(x-this.px,y-this.py),n=Math.ceil(d/10);for(let i=1;i<=n&&!this.done;i++)this.touch(this.px+(x-this.px)*i/n,this.py+(y-this.py)*i/n);this.px=x;this.py=y},
 up(){this.hold=false;this.on=-1},
 tick(dt){
  this.z+=dt;this.in=Math.min(1,this.in+dt*5);if(this.in>=1&&!this.done)this.tl-=dt;if(this.quiet>0&&(this.quiet-=dt)<=0)this.c=0;
  for(const b of this.b)b.sq=Math.max(0,b.sq-dt*6);
  if(this.done&&(this.done-=dt)<=0){this.done=0;this.hold=false;this.next()}
  if(this.tl<=0){this.tl=0;const k=this.sheet-1;finish(this.s,this.woke>=4?"코롱이가 한숨도 못 잤다":k>=5?"오늘 치 스트레스 완판":k>=3?`${this.names[0]}까지 다 터뜨렸다`:k?"속이 좀 시원해졌다":"손가락 풀고 다시 오기",this.woke>=4?"sulky":k>=5?"hearts":k>=3?"love":k?"main":"mung",.5)}},
 tip(){return Math.min(20,(this.sheet-1)*5)},
 draw(){
  const[a,w,d]=this.skin;bg("wrap",()=>{fillBox(-20,-20,W+40,H+40,"#f4e3c8");for(let i=0;i<14;i++)fillBox(-20,i*46-20,W+40,2,"#c9a97033");for(let i=0;i<9;i++)oval((i*97)%360,(i*71)%600,26,2,"#c9a97026")});
  const q=this.in*(2-this.in),o=this.done?Math.max(0,1-this.done/.28):0;cx.save();cx.translate((1-q)*400-o*o*420,0);cx.translate(180,320);cx.rotate((1-q)*.12-o*.1);cx.translate(-180,-320);
  box(5,66,350,522,16,a,4);for(let y=92;y<580;y+=53)fillBox(10,y,340,1.5,w+"66");
  txt(this.label,180,83,20,INK,null,"center",300);
  for(const b of this.b){const s=1-b.sq*.16;cx.save();cx.translate(b.x,b.y);cx.scale(s,s);
   if(b.pop){ // 터진 자리: 납작하게 구겨진 비닐
    cx.beginPath();cx.arc(0,0,this.R-2,0,7);cx.fillStyle=d+"55";cx.fill();cx.strokeStyle=d;cx.lineWidth=2;cx.stroke();cx.rotate(b.rot);cx.beginPath();cx.moveTo(-13,-5);cx.quadraticCurveTo(-3,3,12,-7);cx.moveTo(-9,10);cx.quadraticCurveTo(1,4,9,9);cx.strokeStyle=w+"cc";cx.lineWidth=2.4;cx.lineCap="round";cx.stroke();cx.restore();
    if(b.k==="zzz")put("surprised",b.x,b.y,40);continue}
   const R=this.R,c={n:w,fart:"#dff08a",bomb:"#ff8a5c",gold:"#ffd13d",tough:d,zzz:"#ffffff"}[b.k];
   oval(2,5,R,R-2,d+"88");cx.beginPath();cx.arc(0,0,R,0,7);cx.fillStyle=c;cx.fill();gloss(0,0,R);cx.beginPath();cx.arc(0,0,R,0,7);cx.strokeStyle=b.k==="n"?d:INK;cx.lineWidth=b.k==="n"?2:2.8;cx.stroke();
   if(b.k==="fart"){cx.strokeStyle="#6f8a1c";cx.lineWidth=3;cx.lineCap="round";for(const k of[-7,0,7]){cx.beginPath();cx.moveTo(k-2,10);cx.bezierCurveTo(k-7,3,k+6,-2,k,-10);cx.stroke()}}
   if(b.k==="bomb"){ball(0,3,11,INK,0);cx.strokeStyle=INK;cx.lineWidth=3;cx.beginPath();cx.moveTo(5,-6);cx.quadraticCurveTo(8,-14,14,-12);cx.stroke();ball(14,-12,3.4+Math.sin(this.z*20),"#ffe27a",0);oval(-4,-1,3,2,"#fff9")}
   if(b.k==="gold")txt("복",0,1,23,"#8a5200",null);
   if(b.k==="tough"){cx.strokeStyle=INK;cx.lineWidth=3;cx.lineCap="round";for(const k of[-1,1]){cx.beginPath();cx.moveTo(k*4,-6);cx.lineTo(k*12,-10);cx.stroke();ball(k*8,-2,2.6,INK,0)}cx.beginPath();cx.moveTo(-6,10);cx.lineTo(6,10);cx.stroke();if(b.hp<3){cx.lineWidth=2;cx.beginPath();cx.moveTo(-18,-10);cx.lineTo(-11,-14);cx.lineTo(-13,-4);if(b.hp<2){cx.moveTo(17,8);cx.lineTo(10,15);cx.lineTo(18,16)}cx.stroke()}}
   cx.restore();
   if(b.k==="zzz"){put("lying",b.x,b.y+2+Math.sin(this.z*2.4+b.rot),44);txt("z",b.x+15+Math.sin(this.z*2+b.rot)*2,b.y-17-(this.z*8+b.rot*3)%8,13,"#5a6db8","#fff")}}
  cx.restore();
  fillBox(-20,-20,W+40,78,"#1d1836");txt(num(this.s)+"점",14,20,23,"#ffe27a",null,"left");if(this.c>4)txt(this.c+"번 연속",180,20,18,"#ff8fb1",null);txt(Math.ceil(this.tl)+"초",346,20,21,this.tl<6?"#ff5d6c":"#fff",null,"right");
  rr(14,41,332,8,4,"#ffffff26");rr(14,41,Math.max(8,332*this.tl/30),8,4,this.tl<6?"#ff5d6c":"#7be0c8")}};
