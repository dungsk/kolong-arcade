// 11. 코롱이 낚시: 그림자를 골라 찌를 던지고, "!!"에 채고, 꾹 눌러 감는다. 잡으면 도감에 남는다.
const DEX=(()=>{try{const v=JSON.parse(localStorage.getItem("kolong-fish-v1")),o={};for(const f of FISH.LIST){const a=v?.[f.k];if(Array.isArray(a)&&a[0]>0)o[f.k]=[+a[0]||1,+a[1]||0]}return o}catch{return{}}})();
const keepDex=()=>{try{localStorage.setItem("kolong-fish-v1",JSON.stringify(DEX))}catch{}};

/* 그림: 왼쪽을 보는 물고기. 가운데가 (0,0), 너비 약 100 */
const ART=(()=>{
// 수족관에서 오른쪽을 볼 때는 그림이 뒤집힌다. 글자만 한 번 더 뒤집어 바로 읽히게 한다
let back=false;const word=(s,x,y,...r)=>{if(!back)return txt(s,x,y,...r);cx.save();cx.translate(x,y);cx.scale(-1,1);txt(s,0,0,...r);cx.restore()};
const P=(f,d,lw=3)=>{cx.beginPath();d();if(f){cx.fillStyle=f;cx.fill()}if(lw){cx.strokeStyle=INK;cx.lineWidth=lw;cx.lineJoin=cx.lineCap="round";cx.stroke()}};
const line=(c,w,...p)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap=cx.lineJoin="round";cx.beginPath();for(let i=0;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.stroke()};
const eye=(x,y,r=5,m="")=>{ball(x,y,r,"#fff",2.4,false);ball(x-r*.22,y,r*.55,INK,0);ball(x-r*.4,y-r*.25,r*.2,"#fff",0);if(m==="tired")P("#b9c0d6",()=>{cx.arc(x,y,r,Math.PI,0);cx.closePath()},2.4)};
const cheek=(x,y)=>oval(x,y,5,3,"#ff8fa860");
const tag=(s,x,y,w,c="#fff",t=INK)=>{box(x-w/2,y-8,w,16,4,c,2.4);word(s,x,y+.5,11,t,null)};
const coin=(x,y,r=8)=>{ball(x,y,r,"#ffd13d",2.4,false);word("원",x,y+.5,r*1.15,"#a8700a",null)};
// 흔한 물고기 모양: 몸, 배, 꼬리, 지느러미
function body({c,b="#fff",w=78,h=36,t=c,top=c,mark,m="",ex=-26,ey=-4}){
  P(t,()=>{cx.moveTo(w*.4,0);cx.quadraticCurveTo(w*.56,-h*.2,w*.68,-h*.52);cx.quadraticCurveTo(w*.6,0,w*.68,h*.52);cx.quadraticCurveTo(w*.56,h*.2,w*.4,0)});
  P(top,()=>{cx.moveTo(-w*.1,-h*.42);cx.quadraticCurveTo(w*.1,-h*.86,w*.24,-h*.34);cx.closePath()});
  const s=()=>{cx.moveTo(-w*.5,h*.04);cx.bezierCurveTo(-w*.42,-h*.62,w*.2,-h*.64,w*.46,0);cx.bezierCurveTo(w*.2,h*.64,-w*.42,h*.6,-w*.5,h*.04)};
  P(c,s,0);cx.save();cx.beginPath();s();cx.clip();oval(-w*.06,h*.46,w*.5,h*.36,b);mark?.();oval(-w*.1,-h*.36,w*.3,h*.07,"#ffffff66");cx.restore();P(null,s);
  P(t,()=>{cx.moveTo(-w*.02,h*.1);cx.quadraticCurveTo(w*.12,h*.44,w*.2,h*.16);cx.closePath()},2.4);
  eye(ex,ey,5.4,m);cheek(ex+3,ey+10);line(INK,2.4,-w*.47,h*.16,-w*.4,h*.2,-w*.36,h*.14);
}
const legs=(n,c,y,len,sp=9)=>{for(let i=0;i<n;i++){const x=(i-(n-1)/2)*sp;cx.beginPath();cx.moveTo(x*.7,y);cx.bezierCurveTo(x,y+len*.5,x*1.5,y+len*.5,x*1.45+(i%2?5:-5),y+len);cx.lineCap="round";cx.strokeStyle=INK;cx.lineWidth=11;cx.stroke();cx.strokeStyle=c;cx.lineWidth=6;cx.stroke()}};
const D={
 jango(){body({c:"#3f7fc4",b:"#eef6fb",mark(){for(let i=0;i<6;i++)line("#1f4d86",3,-18+i*10,-20,-22+i*10,-12,-17+i*10,-6)}});tag("0원",8,24,32,"#fff8d8")},
 saeu(){const c="#ff9a76";P(null,()=>{cx.moveTo(-30,-20);cx.quadraticCurveTo(-58,-40,-50,8);},2.4);P(null,()=>{cx.moveTo(-28,-22);cx.quadraticCurveTo(-40,-52,-62,-22)},2.4);for(let i=5;i>=0;i--){const a=-2.5+i*.62,x=2+Math.cos(a)*26,y=8+Math.sin(a)*26;ball(x,y,15-i*1.5,i%2?"#ffb395":c,3,false)}P("#ff7a55",()=>{cx.moveTo(22,32);cx.lineTo(8,44);cx.lineTo(26,46);cx.closePath()});P(c,()=>cx.ellipse(-22,-8,19,15,.5,0,7));eye(-28,-10,4.8);cheek(-22,-1);tag("월세",-22,24,36,"#fff")},
 danta(){body({c:"#b9c9d8",b:"#fff",w:66,h:17,ex:-24,ey:-1,t:"#8fa4b8"});for(const y of[-14,0,14])line("#6fb7ff",3,50,y,70+Math.abs(y),y)},
 monday(){body({c:"#b7bfd6",b:"#e9ecf5",w:66,h:58,m:"tired",t:"#97a1bf",ex:-18,ey:-2});P("#8fd3ff",()=>cx.roundRect(-24,-38,30,16,7));line("#fff",2.4,-18,-32,-12,-32);line(INK,2.4,-33,12,-46,18);ball(-47,18,3.5,"#ff5d6c",2,false)},
 jogi(){body({c:"#f3c14b",b:"#fff2c4",h:34,t:"#e0a52c"});P("#e3243b",()=>{cx.moveTo(-30,-16);cx.lineTo(-4,-21);cx.lineTo(-4,-15);cx.lineTo(-30,-10);cx.closePath()},2.4);P("#e3243b",()=>{cx.moveTo(-5,-18);cx.lineTo(8,-30);cx.lineTo(14,-22);cx.closePath()},2.4);box(6,16,24,17,4,"#8a5530",2.6);P(null,()=>cx.arc(18,16,6,Math.PI,0),2.4)},
 can(){for(const s of[-1,1]){for(const y of[10,20])line(INK,4,s*22,y,s*38,y+10);line(INK,4,s*22,-4,s*38,-16);P("#ff6b5e",()=>{cx.arc(s*42,-24,12,-1.05,Math.PI*1.33);cx.lineTo(s*42,-22);cx.closePath()})}box(-24,-24,48,52,5,"#c9d1de",3.2);fillBox(-22.5,-10,45,24,"#ff6b5e");line("#9aa5b8",3,-16,-18,16,-18);line("#9aa5b8",3,-16,21,16,21);P("#e8edf4",()=>{cx.moveTo(-24,-24);cx.quadraticCurveTo(-8,-40,22,-36);cx.lineTo(24,-24);cx.closePath()});eye(-9,0,5.4);eye(9,0,5.4);line(INK,2.4,-4,9,0,7,4,9)},
 cut(){const s=()=>{cx.moveTo(-56,-2);cx.bezierCurveTo(-34,-22,-12,4,8,-8);cx.lineTo(8,8);cx.bezierCurveTo(-12,22,-34,-2,-50,8);cx.closePath()};P("#d5deea",s);line("#fff",3,-38,-5,-18,-1,0,-2);P("#d5deea",()=>{cx.moveTo(22,-9);cx.bezierCurveTo(38,-20,44,-4,60,-10);cx.bezierCurveTo(46,4,38,-2,22,7);cx.closePath()});for(let y=-18;y<20;y+=9)line("#e3243b",2.6,15,y,15,y+4);eye(-44,-2,4.4);for(const a of[-1,1])ball(15+a*7,30,5.5,"#ff8fa8",2.6,false);line(INK,3,11,25,20,10);line(INK,3,19,25,10,10)},
 floor(){P("#b98f5c",()=>{cx.moveTo(34,0);cx.lineTo(54,-15);cx.lineTo(54,15);cx.closePath()});P("#9c7443",()=>cx.ellipse(0,0,44,30,0,0,7));P("#c9a06b",()=>cx.ellipse(-2,0,36,21,0,0,7),2.4);for(const[x,y]of[[8,-10],[18,4],[2,11],[-8,-13]])ball(x,y,3,"#9c7443",0);eye(-24,-9,5.4);eye(-13,-12,5.4);line(INK,2.4,-36,5,-30,8);line("#2f6fe0",7,10,-8,10,10);P("#2f6fe0",()=>{cx.moveTo(-1,7);cx.lineTo(21,7);cx.lineTo(10,20);cx.closePath()},0)},
 tax(){cx.lineCap="round";for(const[c,w]of[[INK,25],["#5c4a5e",19]]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(-40,-6);cx.bezierCurveTo(-18,-34,0,32,22,4);cx.quadraticCurveTo(36,-12,48,2);cx.stroke()}line("#8a7590",3,-26,-11,-14,-2,0,10);eye(-42,-8,5);line(INK,2.4,-51,2,-42,4);cx.save();cx.translate(26,-22);cx.rotate(.25);box(-17,-10,34,20,4,"#fff",2.4);word("고지서",0,.5,10,"#e3243b",null);cx.restore()},
 short(){body({c:"#c08bd6",b:"#f6e7ff",t:"#9a62b5",mark(){for(let i=0;i<5;i++)ball(-6+i*9,-9+(i%2)*6,2.6,"#8a52a6",0)}});tag("빌림",2,25,36,"#ffe27a");line("#ffe27a",2.4,2,16,-4,8)},
 soul(){legs(8,"#e58aa6",2,34,8);P("#f0a0b8",()=>cx.ellipse(0,-18,19,23,0,0,7));eye(-8,-12,5);eye(8,-12,5);line(INK,2.4,-4,-2,0,-4,4,-2);cheek(-13,-4);cheek(13,-4);poly([-15,20,0,8,15,20],"#e3243b",2.6);box(-11,19,22,17,2,"#fff6d8",2.6);fillBox(-3,26,6,10,"#8a5530")},
 allin(){body({c:"#3c8f8a",b:"#f4f8e8",w:90,h:44,t:"#f0c23c",top:"#2d716d",mark(){fillBox(-50,-3,100,5,"#f0c23c")},ex:-32,ey:-9});tag("전부 다!",2,30,54,"#ff8fb1")},
 draw(){legs(7,"#ffd9cf",14,30,7);P("#ffc3b3",()=>{cx.moveTo(0,-48);cx.quadraticCurveTo(32,-34,20,-18);cx.lineTo(-20,-18);cx.quadraticCurveTo(-32,-34,0,-48)});P("#ffd9cf",()=>cx.roundRect(-17,-32,34,50,15));eye(-7,-2,5);eye(7,-2,5);line(INK,2.4,-4,9,0,6,4,9);P("#1d1836",()=>{cx.ellipse(-36,24,12,8,0,0,7)},0);ball(-46,16,4,INK,0);ball(34,18,11,"#fff",2.6,false);word("꽝",34,18.5,12,"#e3243b",null)},
 hold(){P("#8d93a8",()=>{cx.moveTo(-46,40);cx.quadraticCurveTo(-30,14,0,18);cx.quadraticCurveTo(34,14,46,40);cx.closePath()});legs(6,"#d8483f",4,24,13);P("#e85d52",()=>cx.ellipse(0,-16,27,27,0,0,7));P("#fff",()=>{cx.moveTo(-26,-28);cx.quadraticCurveTo(0,-38,26,-28);cx.lineTo(27,-18);cx.quadraticCurveTo(0,-28,-27,-18);cx.closePath()},2.4);word("버텨",0,-27.5,11,"#e3243b",null);eye(-10,-9,5.2);eye(10,-9,5.2);line(INK,2.8,-6,4,6,4)},
 jeonse(){P("#7a6a8e",()=>{cx.moveTo(-44,16);cx.bezierCurveTo(-50,-22,-10,-30,18,-22);cx.bezierCurveTo(48,-14,50,12,40,20);cx.closePath()});for(let i=0;i<4;i++){cx.beginPath();cx.arc(-30+i*17,16,12+i*4,Math.PI*1.1,Math.PI*1.8);cx.strokeStyle="#b7a3d0";cx.lineWidth=3;cx.stroke()}for(let i=0;i<4;i++)ball(-22+i*13,-9-i*2,2.6,INK,0);P("#ffe3c2",()=>cx.roundRect(-44,14,86,15,8));eye(-30,15,5);eye(-17,15,5);line(INK,2.4,-27,24,-20,24);poly([0,-26,18,-44,36,-22],"#1f4fd1",2.8);box(6,-28,24,14,2,"#fff",2.6);ball(18,-21,3,"#ffd13d",2,false)},
 gold(){P("#ffb03d",()=>{cx.moveTo(20,0);cx.bezierCurveTo(44,-40,64,-26,44,-4);cx.bezierCurveTo(68,16,48,38,20,4)});body({c:"#ffb42e",b:"#fff0b8",w:62,h:46,t:"#ff8c2e",ex:-18,ey:-5});coin(-38,28,8);coin(-18,34,8);coin(4,32,8)},
 rocket(){P("#eef0f6",()=>{cx.moveTo(34,-2);cx.lineTo(60,-28);cx.lineTo(52,0);cx.lineTo(60,18);cx.closePath()});P("#eef0f6",()=>{cx.moveTo(-8,-20);cx.lineTo(10,-44);cx.lineTo(20,-16);cx.closePath()});const s=()=>{cx.moveTo(-58,0);cx.bezierCurveTo(-36,-34,20,-30,44,-2);cx.bezierCurveTo(16,26,-32,26,-58,0)};P("#f7f4ee",s,0);cx.save();cx.beginPath();s();cx.clip();oval(-10,20,50,14,"#ffd9e2");cx.restore();P(null,s);P("#b3294f",()=>{cx.moveTo(-47,6);cx.quadraticCurveTo(-30,18,-14,9);cx.quadraticCurveTo(-30,8,-47,6)},2.4);for(let i=0;i<4;i++)rr(-42+i*7,7,5,5,2,"#fff");eye(-32,-7,5.4);P("#f7f4ee",()=>{cx.moveTo(0,12);cx.lineTo(16,32);cx.lineTo(18,8)},3);line("#e3243b",6,-4,4,10,-8,18,-2,32,-16);P("#e3243b",()=>{cx.moveTo(24,-19);cx.lineTo(38,-21);cx.lineTo(35,-7);cx.closePath()},0)},
 whale(){P("#3a5d9c",()=>{cx.moveTo(34,-4);cx.quadraticCurveTo(50,-8,50,-24);cx.quadraticCurveTo(30,-34,30,-46);cx.quadraticCurveTo(50,-46,55,-32);cx.quadraticCurveTo(62,-46,78,-42);cx.quadraticCurveTo(78,-28,60,-22);cx.quadraticCurveTo(60,2,40,8);cx.closePath()});const s=()=>{cx.moveTo(-56,2);cx.bezierCurveTo(-56,-42,20,-42,44,0);cx.bezierCurveTo(34,32,-48,36,-56,2)};P("#4a75bd",s,0);cx.save();cx.beginPath();s();cx.clip();oval(-20,30,48,22,"#e8f0fb");for(let i=0;i<5;i++)line("#b9c9e6",2.4,-44+i*12,14,-40+i*12,30);cx.restore();P(null,s);eye(-34,-3,5);cheek(-30,7);line("#6cc5ff",4,-14,-34,-14,-46);line("#6cc5ff",4,-14,-46,-24,-52);line("#6cc5ff",4,-14,-46,-4,-52);P("#fff",()=>{cx.roundRect(0,8,26,22,9)});for(let i=0;i<4;i++)P("#fff",()=>cx.roundRect(-1+i*7,28,7,12,3.5),2.4);P("#fff",()=>cx.roundRect(-10,12,13,8,4),2.4)},
 turn(){body({c:"#45b39d",b:"#eafff5",t:"#2d8a78",mark(){line("#f0c23c",4,-30,2,0,-3,36,0)}});fillBox(-37,-12,28,4,INK);for(const x of[-31,-16])P(INK,()=>cx.roundRect(x-6,-12,13,11,4),0);line("#9be7ff",2.4,-33,-8,-29,-8);for(let i=0;i<7;i++)ball(-18+i*6.4,17+Math.sin(i/6*3.14)*7,3.6,"#ffd13d",2,false);ball(1,27,6,"#ffd13d",2.4,false);for(const[x,y]of[[-44,-26],[34,-28]])star(x,y,6)},
 bone(){P("#ffe9a0",()=>{cx.moveTo(34,-5);cx.lineTo(50,-8);cx.arc(54,-15,8,2.4,6);cx.arc(62,-5,7,-1.4,1.4);cx.arc(54,8,8,0,3.8);cx.lineTo(34,5);cx.closePath()});P("#f0a500",()=>{cx.moveTo(-6,-20);cx.quadraticCurveTo(6,-42,16,-40);cx.lineTo(14,-17);cx.closePath()});const s=()=>{cx.moveTo(-54,2);cx.bezierCurveTo(-40,-32,18,-32,40,0);cx.bezierCurveTo(18,30,-38,30,-54,2)};P("#ffc928",s,0);cx.save();cx.beginPath();s();cx.clip();oval(-8,22,46,16,"#fff3c0");oval(-16,-14,24,4,"#ffffffa0");cx.restore();P(null,s);eye(-32,-5,6);cheek(-28,7);line(INK,2.4,-50,7,-42,10);for(const[x,y]of[[-50,-28],[-4,-46],[30,-34],[46,30],[-34,36]])star(x,y,7)}};
const star=(x,y,r)=>{cx.beginPath();for(let i=0;i<8;i++){const a=i*.7854,q=i%2?r*.35:r;cx.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}cx.closePath();cx.fillStyle="#fff3a0";cx.fill();cx.strokeStyle=INK;cx.lineWidth=1.8;cx.stroke()};
return(k,x,y,s=1,rot=0,mirrored=false)=>{back=mirrored;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);D[k]();cx.restore()};
})();

GAMES.fish={sub:"그림자 골라 낚기",name:"코롱이 낚시",how:"던지고, !!에 톡, 꾹 눌러 감기",unit:"원",img:"lying",col:"#a5dcf5",
 CASTS:6,SIZE:[[30,13],[46,18],[66,26],[104,40]],TOP:272,TIP:[232,176],
 init(){const h=new Date().getHours();this.sky=h<6||h>=20?"night":h<9?"dawn":h>=17?"dusk":"day";this.z=0;this.s=0;this.left=this.CASTS;this.got=[];this.ph="aim";this.sh=[];this.pulse=0;this.say="그림자 옆을 눌러 던져 봐";this.sayT=9;for(let i=0;i<6;i++)this.sh.push(this.born(i))},
 born(i){const r=Math.random(),big=i===0?0:r<.4?0:r<.74?1:r<.92?2:3,side=Math.random()<.5;return{big,x:rnd(40,320),y:rnd(this.TOP+50,560),d:side?1:-1,v:rnd(14,30)+(3-big)*6,w:rnd(0,6),turn:rnd(2,6)}},
 tell(s,t=2){this.say=s;this.sayT=t},
 down(x,y){
  if(this.ph==="aim"){
   if(y<this.TOP+16){this.tell("물에다 던져야지!");return}
   y=Math.min(y,566);this.bx=x;this.by=y;this.fly=0;this.ph="fly";this.left--;snd("zap",.7);this.tell("휘익~",.8);return}
  if(this.ph==="wait"){ // 너무 빨리 챘다
   if(this.bite>0){this.hook();return}
   if(this.sit<.35)return;
   snd("down",1.6);if(this.f){this.f.v=170;this.f.d=this.f.x<this.bx?-1:1;this.f.turn=2;this.f=null}this.tell(any(["성격 급하네. 도망갔다","!! 나올 때까지 참아","쉿, 기다려야지"]));this.back();return}
  if(this.ph==="show"){if(this.st>.5)this.st=9;return}
  if(this.ph==="reel")this.on=1},
 up(){this.on=0},
 back(){this.ph=this.left>0?"aim":"end";this.et=0},
 hook(){this.ph="reel";this.fish=FISH.pick(this.f.big,Math.random(),Math.random());this.dist=1;this.ten=.2;this.on=1;this.run=0;this.runT=rnd(.5,1);snd("up",1.5);shake(6);flash=.3;burst(this.bx,this.by,14,["#fff","#9be7ff"],260);pop("걸렸다!!",180,236,42,"#ffe27a");this.tell("꾹 눌러 감고, 빨개지면 놔!",2.4)},
 catch(){
  const f=this.fish;this.new=FISH.log(DEX,f);keepDex();this.s+=f.won;this.got.push(f.k);this.sh=this.sh.filter(q=>q!==this.f);this.f=null;this.sh.push(this.born(1));
  this.ph="show";this.st=0;snd("up",f.big>2?.8:1.2);if(f.big>1)snd("clang");flash=f.big>1?1:.5;shake(6+f.big*5);burst(180,250,14+f.big*8,["#ffe27a","#fff","#9be7ff","#ff8fb1"],380)},
 tick(dt){
  this.z+=dt;this.sayT-=dt;
  for(const q of this.sh){if(q===this.f&&this.ph!=="aim")continue;q.w+=dt*(2+q.v*.08);q.turn-=dt;if(q.turn<0){q.d*=-1;q.turn=rnd(3,7);q.v=rnd(14,30)+(3-q.big)*6}q.x+=q.d*q.v*dt;q.y+=Math.sin(q.w*.4)*6*dt;if(q.x<24){q.d=1;q.x=24}if(q.x>336){q.d=-1;q.x=336}q.y=clamp(q.y,this.TOP+44,566)}
  if(this.ph==="fly"){this.fly+=dt*2.6;if(this.fly>=1){this.ph="wait";this.sit=0;this.bite=0;snd("pop",.7);burst(this.bx,this.by,8,["#fff","#bfeaff"],170);
    // 가장 가까운 그림자가 온다. 멀면 오래 걸린다
    let b=null,bd=1e9;for(const q of this.sh){const d=Math.hypot(q.x-this.bx,(q.y-this.by)*1.3);if(d<bd){bd=d;b=q}}this.f=b;this.nib=1+(Math.random()*2|0)+(b.big>1?1:0);this.nt=0;this.dip=0}}
  else if(this.ph==="wait"){
   this.sit+=dt;this.dip=Math.max(0,this.dip-dt*3);const q=this.f,dx=this.bx-q.x,dy=this.by+10-q.y,d=Math.hypot(dx,dy);
   if(d>14&&!this.bite){const v=Math.min(d/dt,90+(3-q.big)*22);q.d=dx<0?-1:1;q.x+=dx/d*v*dt;q.y+=dy/d*v*dt;q.w+=dt*7;this.nt=rnd(.35,.8)}
   else if(this.bite>0){this.bite-=dt;this.dip=1;if(this.bite<=0){this.bite=0;q.v=150;q.d*=-1;q.turn=2;this.f=null;snd("down",1.5);this.tell(any(["미끼만 먹고 갔다","앗, 늦었다","배부르게 해 주고 끝났네"]));this.back()}}
   else{this.nt-=dt;if(this.nt<0){if(this.nib>0){this.nib--;this.nt=rnd(.45,1.1);this.dip=.45;snd("tick",.5);ring(this.bx,this.by,26,"#ffffff")}else{this.bite=q.big>2?.85:.75;snd("warn",1.8);snd("pop",.5);ring(this.bx,this.by,60,"#ffe27a")}}}}
  else if(this.ph==="reel"){
   const f=this.fish,p=.55+f.big*.24;this.runT-=dt;if(this.runT<0){this.run=this.run?0:1;this.runT=this.run?rnd(.4,.8):rnd(.7,1.5);if(this.run){snd("crash",1.8);burst(this.f.x,this.f.y,8,["#fff","#9be7ff"],240)}}
   if(this.on){this.dist-=dt*(this.run?.12:.5-f.big*.055);this.ten+=dt*(this.run?1.15*p+.35:.34*p)}else{this.dist=Math.min(1,this.dist+dt*(this.run?.16:.04));this.ten-=dt*.95}
   this.ten=Math.max(0,this.ten);this.rt=(this.rt||0)+dt;if(this.on&&this.rt>.09){this.rt=0;snd("tick",.8+this.ten)}
   const q=this.f,w=Math.sin(this.z*(this.run?13:6))*(this.run?34:16);q.x=clamp(this.bx+(180-this.bx)*(1-this.dist)+w,40,320);q.y=this.TOP+34+(this.by-this.TOP-20)*this.dist;q.d=Math.cos(this.z*(this.run?13:6))>0?1:-1;
   if(this.ten>=1){shake(14);snd("crash");snd("down");pop("뚝!! 끊어졌다",180,250,40,"#ff5d6c");this.tell(`놓친 건 ${f.big>1?"엄청 큰 놈이었는데":"작은 놈일 거야"}`,2.4);this.f.v=180;this.f=null;this.lost=(this.lost||0)+1;this.back()}
   else if(this.dist<=0)this.catch()}
  else if(this.ph==="show"){this.st+=dt;if(this.st>3.4)this.back()}
  else if(this.ph==="end"){this.et+=dt;if(this.et>.5){const n=Object.keys(DEX).length;finish(this.s,!this.got.length?"오늘은 물멍만 했다. 그것도 좋다":n>=20?"도감 완성! 바다가 텅 비었다":this.got.some(k=>FISH.get(k).big>2)?"바다가 한 번 들썩했다":`${this.got.length}마리! 도감 ${n}/20`,this.s>900?"hearts":this.got.length?"love":"mung",.3)}}},
 after(){const b=$("dex1");b.hidden=false;b.textContent=`물고기 도감 ${Object.keys(DEX).length}/20`},
 back0(){
  const S={day:[["#8fd6f7","#d6f2fb","#fff3d6"],["#3fb0d8","#1d6fb0"],"#8fcf8a"],dawn:[["#8fa9e8","#f8c9c9","#ffe6c0"],["#6aa7d6","#35639f"],"#86b58f"],dusk:[["#6b5bb5","#f08a8a","#ffcf8a"],["#7a6fc0","#34407f"],"#6f8f86"],night:[["#141a44","#2b3a7a","#51609f"],["#2a4383","#0f1c48"],"#33476a"]}[this.sky],T=this.TOP;
  bg("fish"+this.sky,()=>{fillBox(-20,-20,W+40,T+30,lg(0,T,...S[0]));if(this.sky==="night"){for(let i=0;i<34;i++)ball((i*97)%360,(i*53)%170,i%5?1.3:2.2,"#fff",0);cx.beginPath();cx.arc(290,72,24,-1.9,1.5);cx.quadraticCurveTo(306,72,282,49);cx.fillStyle="#fff3c0";cx.fill()}else{ball(296,76,26,"#fff6c9",0);cloud(90,86,.9,"#ffffffcc");cloud(214,128,.55,"#ffffffaa")}
   cx.fillStyle=S[2];cx.beginPath();cx.moveTo(-20,T);cx.quadraticCurveTo(60,T-64,150,T-18);cx.quadraticCurveTo(250,T-70,380,T-8);cx.lineTo(380,T+4);cx.lineTo(-20,T+4);cx.fill();
   fillBox(-20,T,W+40,H,lg(T,H,...S[1]));fillBox(-20,T,W+40,3,"#ffffff66");
   for(let i=0;i<26;i++)rr((i*83)%370-10,T+18+(i*i*7)%300,14+(i%4)*9,2.4,1.2,"#ffffff2b");
   // 나무 선착장
   for(const x of[40,128])fillBox(x,T-52,13,92,"#6b4630");box(-30,T-62,226,20,4,"#b07a4c",3.4);for(let x=10;x<190;x+=34)fillBox(x,T-60,2.4,16,"#7d5233")})},
 shadow(q){const[a,b]=this.SIZE[q.big],t=Math.sin(q.w*1.6)*.35;cx.save();cx.translate(q.x,q.y);cx.scale(-q.d,1);cx.globalAlpha=this.sky==="night"?.85:.42;cx.fillStyle=this.sky==="night"?"#081230":"#0c1a3c";cx.shadowColor="#8fb6ff";cx.shadowBlur=this.sky==="night"?5*cv.width/W:0;cx.beginPath();cx.ellipse(0,0,a/2,b/2,0,0,7);cx.fill();cx.beginPath();cx.moveTo(a*.4,0);cx.lineTo(a*.72,-b*.5+t*b);cx.lineTo(a*.72,b*.5+t*b);cx.closePath();cx.fill();cx.restore()},
 draw(){
  this.back0();const T=this.TOP;for(const q of this.sh)if(!(this.ph==="show"&&q===this.f))this.shadow(q);
  // 코롱이와 낚싯대
  const pull=this.ph==="reel",bob=Math.sin(this.z*2)*1.5,lean=pull?-.1-this.ten*.12:0;shade(96,T-60,96);put(pull?"surprised":this.ph==="show"?"love":this.ph==="wait"?"mung":"main",92,T-104+bob,pull?74:88,lean);
  const bend=pull?26+this.ten*30:this.ph==="wait"?3+this.dip*10:0,tx=this.TIP[0]-bend*.5,ty=this.TIP[1]-6+bend;cx.strokeStyle=INK;cx.lineWidth=7;cx.lineCap="round";cx.beginPath();cx.moveTo(122,T-76);cx.quadraticCurveTo(180,T-128,tx,ty);cx.stroke();cx.strokeStyle="#e8b04a";cx.lineWidth=3.6;cx.stroke();
  // 줄과 찌
  let ex,ey;if(this.ph==="fly"){const q=this.fly;ex=tx+(this.bx-tx)*q;ey=ty+(this.by-ty)*q-Math.sin(q*3.14)*90}else if(this.ph==="wait"){ex=this.bx;ey=this.by+this.dip*9+Math.sin(this.z*3)*2}else if(pull){ex=this.f.x;ey=this.f.y}else{ex=tx;ey=ty+34+Math.sin(this.z*2)*3}
  cx.strokeStyle=pull&&this.ten>.7?"#ff5d6c":"#ffffffd9";cx.lineWidth=pull?2.4:1.6;cx.beginPath();cx.moveTo(tx,ty);cx.quadraticCurveTo((tx+ex)/2,pull?(ty+ey)/2:Math.max(ty,ey)-(this.ph==="wait"?20:0),ex,ey);cx.stroke();
  if(!pull){if(this.ph==="wait"){cx.globalAlpha=.5;cx.strokeStyle="#fff";cx.lineWidth=2;cx.beginPath();cx.ellipse(ex,this.by+6,14+Math.sin(this.z*3)*3,5,0,0,7);cx.stroke();cx.globalAlpha=1}ball(ex,ey,8,"#fff",3,false);cx.beginPath();cx.arc(ex,ey,6.8,Math.PI,0);cx.fillStyle="#e3243b";cx.fill()}
  if(this.ph==="wait"&&this.bite>0){const z=1+Math.sin(this.z*30)*.08;txt("!!",ex,ey-46,58*z,"#ffe27a")}
  if(pull){ // 줄의 힘: 빨강 끝까지 가면 끊어진다
   box(24,556,312,26,13,"#ffffff",3.4);const c=this.ten>.72?"#e3243b":this.ten>.45?"#ffb03d":"#3fbf7f";rr(29,561,Math.max(8,302*Math.min(1,this.ten)),16,8,c);txt(this.ten>.72?"놔!! 끊어진다":this.run?"버둥버둥!":"꾹 누르기",180,569.5,16,INK,null);
   rr(326,T+10,10,200,5,"#ffffff55");rr(326,T+10,10,200*(1-this.dist),5,"#ffe27a")}
  // 위쪽 정보
  fillBox(-20,-20,W+40,58,"#1d1836d9");txt(num(this.s)+"원",14,19,21,"#ffe27a",null,"left");txt("미끼 "+"●".repeat(this.left)+"○".repeat(this.CASTS-this.left),346,19,16,"#fff",null,"right");
  if(this.sayT>0&&this.ph!=="show")txt(this.say,180,62,18,"#fff",INK,"center",330);
  if(this.ph==="show"){const f=this.fish,q=Math.min(1,this.st*5),e=1-(1-q)**3;cx.globalAlpha=q*.5;fillBox(-20,-20,W+40,H+40,INK);cx.globalAlpha=1;cx.save();cx.translate(180,300);cx.scale(.7+.3*e,.7+.3*e);cx.translate(-180,-300);
   box(26,150,308,310,26,"#fffdf2",4.5);rr(40,164,280,156,18,f.big>2?"#ffe9a8":"#cdeefb");cx.save();cx.beginPath();cx.roundRect(40,164,280,156,18);cx.clip();cx.translate(180,242);cx.rotate(this.st*.25);for(let i=0;i<10;i++){cx.rotate(.6283);cx.fillStyle="#ffffff66";cx.beginPath();cx.moveTo(0,0);cx.lineTo(-22,-220);cx.lineTo(22,-220);cx.fill()}cx.restore();
   ART(f.k,180,242+Math.sin(this.st*4)*4,1.62,Math.sin(this.st*3)*.05);txt(f.n,180,350,33,INK,null,"center",280);txt(`${f.cm}cm, ${num(f.won)}원`,180,382,18,"#1f4fd1",null);
   cx.font=`600 16px ${FONT}`;cx.fillStyle="#4b456b";cx.textAlign="center";wrap(f.d,262).forEach((l,i)=>cx.fillText(l,180,414+i*22));cx.restore();
   if(this.new==="new"){cx.save();cx.translate(70,162);cx.rotate(-.18);box(-40,-18,80,36,10,"#e3243b",3.4);txt("처음!",0,1,20,"#fff",null);cx.restore()}else if(this.new==="big"){cx.save();cx.translate(76,162);cx.rotate(-.15);box(-48,-17,96,34,10,"#1f4fd1",3.4);txt("최고 크기",0,1,17,"#fff",null);cx.restore()}}}};
function wrap(s,w){const o=[""];for(const q of s.split(" ")){const t=o.at(-1)?o.at(-1)+" "+q:q;if(cx.measureText(t).width>w&&o.at(-1))o.push(q);else o[o.length-1]=t}return o}

/* 도감 */
function dex(){
  $("over").hidden=true;$("play").hidden=true;$("menu").hidden=true;state="menu";cur=null;$("dex").hidden=false;
  const n=Object.keys(DEX).length;$("dn").textContent=`${n}/20`;
  $("dl").replaceChildren(...FISH.LIST.map(f=>{const o=DEX[f.k],b=document.createElement("button"),c=document.createElement("canvas"),t=document.createElement("b");b.type="button";c.width=208;c.height=176;const g=c.getContext("2d"),was=cx;cx=g;g.translate(98,88);g.scale(1.5,1.5);ART(f.k,0,0,1);cx=was;
   if(!o){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-in";g.fillStyle="#9fb6cf";g.fillRect(0,0,208,176)}
   t.textContent=o?f.n:"???";b.className=o?"":"no";b.append(c,t);b.onclick=()=>{for(const x of $("dl").children)x.classList.toggle("on",x===b);$("dd").textContent=o?`${f.n}: ${f.d}. ${o[0]}마리 잡음, 최고 ${o[1]}cm`:["작은 그림자에서 나온다","중간 그림자에서 나온다","큰 그림자에서 나온다","아주 큰 그림자에서 나온다"][f.big]};return b}));
  $("dd").textContent=n>=20?"바다를 다 외웠다. 코롱이 박사":"눌러 보면 어디서 나오는지 알려 줘요";
}
$("dex1").onclick=dex;$("dgo").onclick=()=>{$("dex").hidden=true;start("fish")};$("db").onclick=()=>{$("dex").hidden=true;menu()};
