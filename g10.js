// 14. 얼마면 살래: 실제로 팔린 아파트 둘 중 비싼 쪽 고르기. 자료(trades.js)가 있을 때만 목록에 나온다.
if(TRADES.length)GAMES.price={sub:"실제로 팔린 값",name:"얼마면 살래",how:"둘 중에 더 비싸게 팔린 집을 톡!",unit:"점",img:"surprised",col:"#ffe27a",
 init(){this.r=0;this.s=0;this.c=0;this.life=3;this.ok=0;this.z=0;this.used=new Set;this.deal()},
 deal(){let p;for(let i=0;i<20;i++){p=TRADE.pair(TRADES,this.r);if(p&&!p.some(t=>this.used.has(t)))break}p.forEach(t=>this.used.add(t));this.p=p;this.pick=-1;this.t=0;this.tl=this.max=Math.max(3.6,8-this.r*.3);this.mood="curious"},
 down(x,y){if(this.pick>=0){if(this.t>.75)this.t=9;return}if(this.r+this.t<.12||y<96||y>520)return;this.judge(y<308?0:1)},
 judge(i){
  const[a,b]=this.p,hi=a.p>b.p?0:1;this.pick=i;this.hi=hi;this.t=0;this.line=TRADE.why(this.p[hi],this.p[1-hi]);
  if(i===hi){this.c++;this.ok++;const v=100+Math.round(this.tl*10)+Math.min(10,this.c)*10;this.s+=v;this.mood="love";snd("up",1+Math.min(10,this.c)*.05);burst(180,hi?414:202,16,["#ffe27a","#ff8fb1","#fff"],300);pop("+"+v,300,hi?340:128,30,"#ffe27a");if(this.c%5===0)pop(this.c+"번 연속!! 중개사 하자",180,308,32,"#8df0b4")}
  else{this.c=0;this.life--;this.mood="sulky";shake(14);snd("down");pop(i===9?"고민하다 팔렸다":any(["아니야!!","나도 몰랐어","세상에"]),180,308,38,"#ff5d6c")}},
 tick(dt){
  this.z+=dt;this.t+=dt;if(this.pick<0){this.tl-=dt;if(this.tl<=0){this.tl=0;this.judge(9)}return}
  if(this.t<2.1)return;this.r++;
  if(!this.life||this.r>=15){finish(this.s,!this.life?this.ok>=8?"눈은 좋은데 욕심이 많았다":"집값은 원래 어렵다":this.ok>=14?"동네 부동산이 긴장한다":"이 정도면 임장 좀 다닌 강아지",this.ok>=12?"hearts":this.ok>=6?"love":"sulky",.1);return}this.deal()},
 tip(){return Math.min(20,this.ok*2)},
 home(t,y,i){
  const shown=this.pick>=0,win=shown&&i===this.hi,q=Math.min(1,this.t*5),x=(1-q)*(i?260:-260)*(shown?0:1),col=win?"#ffe9a0":shown?"#e9e5f2":"#fff";
  cx.save();cx.translate(x,0);box(14,y,332,200,20,col,win?6:4);
  // 지은 지 얼마나 됐는지 집 그림으로
  const old=Math.max(0,(t.m/100|0)-t.b),c=old>30?"#c9a58a":old>15?"#d8c7a6":"#9fd0f5",h=Math.min(104,52+t.f*2.6),bx=30,by=y+146;
  box(bx,by-h,78,h,4,c,3);for(let r=0;r<h/17-1;r++)for(let k=0;k<4;k++)fillBox(bx+9+k*16,by-h+9+r*17,10,9,(r*3+k*5+t.f)%4?"#fff8d8":"#1d183655");if(old>30){cx.strokeStyle="#1d183688";cx.lineWidth=2;cx.beginPath();cx.moveTo(bx+60,by-h+2);cx.lineTo(bx+52,by-h+20);cx.lineTo(bx+62,by-h+34);cx.stroke()}if(old<6)star8(bx+78,by-h,9);
  txt(`${t.g} ${t.d}`,126,y+28,17,"#5d5670",null,"left",206);txt(t.n,126,y+56,24,INK,null,"left",206);
  txt(`${TRADE.pyeong(t.a)}평`,126,y+92,27,"#d7263d",null,"left");txt(`전용 ${Math.round(t.a)}㎡`,332,y+92,16,"#5d5670",null,"right",120);
  txt(old?`${old}년 된 집`:"올해 지은 집",126,y+122,18,INK,null,"left");txt(t.f+"층",332,y+122,18,INK,null,"right");
  if(shown){const v=t.p*Math.min(1,this.t*2.6);txt(TRADE.eok(Math.round(v/100)*100||100),180,y+172,34,win?"#d7263d":"#5d5670",null,"center",300)}else txt("얼마에 팔렸을까?",180,y+172,20,"#8b84a3",null);
  if(shown&&i===this.pick){ball(332,y+10,18,win?"#3fbf7f":"#ff5d6c",4,false);cx.strokeStyle="#fff";cx.lineWidth=5;cx.lineCap="round";cx.beginPath();if(win){cx.moveTo(324,y+10);cx.lineTo(330,y+17);cx.lineTo(341,y+3)}else{cx.moveTo(325,y+3);cx.lineTo(339,y+17);cx.moveTo(339,y+3);cx.lineTo(325,y+17)}cx.stroke()}cx.restore()},
 draw(){
  bg("price",()=>{fillBox(-20,-20,W+40,H+40,lg(0,H,"#8fd3ff","#fff0c9"));for(let i=0;i<11;i++){const h=60+i*47%120;fillBox(i*40-30,540-h,36,h+90,i%2?"#7fb6dd55":"#f2b67055")}});
  fillBox(-20,-20,W+40,98,"#1d1836");txt(num(this.s)+"점",14,22,23,"#ffe27a",null,"left");txt(`${Math.min(15,this.r+1)} / 15`,180,22,17,"#fff",null);txt("●".repeat(this.life)+"○".repeat(3-this.life),346,22,19,"#ff8fb1",null,"right");rr(14,48,332,12,6,"#ffffff26");rr(14,48,Math.max(12,332*this.tl/this.max),12,6,this.tl<2?"#ff5d6c":"#7be0c8");
  this.p.forEach((t,i)=>this.home(t,i?320:98,i));
  put(this.mood,42,562,64);box(80,538,268,46,16,"#fff",3);txt(this.pick<0?"더 비싼 집은?":this.line,214,562,17,INK,null,"center",250)}};
