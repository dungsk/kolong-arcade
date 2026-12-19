// 10. 코롱이 임장: 집에서 하자 셋을 찾고, 계약서에서 함정을 찾는다. 세 집을 본다.
// 계약 내용의 근거: 주택임대차보호법(2026. 1. 2. 시행) 제3조, 제3조의7, 제4조와 찾기쉬운 생활법령정보. 확인한 것만 넣는다.
GAMES.house={sub:"집 보고 계약서 보기",name:"코롱이 임장",how:"수상한 곳 3개 찾고, 계약서 함정 찾기",unit:"점",img:"mung",col:"#ffd6a5",
 ADS:["역세권! 뛰어서 40분","채광 최고! 정전 안 되면","풀옵션! 벌레까지 포함","조용한 동네! 사람이 없음","리모델링 완료! 1994년에","숲세권! 화분 하나 있음"],
 CAT:["에이, 원래 다 그래요~","그건 감성이에요","살다 보면 정들어요","다른 손님 기다려요!","그 가격에 뭘 바라세요"],
 // 이름, 가운데 x y, 누르는 범위, 찾았을 때, 멀쩡할 때
 SPOT:{win:[82,178,50,"창문 열면 벽 전망","햇볕 잘 듦"],ceil:[238,96,38,"천장에서 물이 샌다","전등 멀쩡"],mold:[318,176,36,"액자 뒤에 곰팡이","그냥 그림"],wire:[196,338,26,"콘센트가 그을렸다","콘센트 멀쩡"],tap:[64,338,42,"수압이 눈물 수준","물 콸콸"],ball:[196,446,30,"바닥이 기울었다","공이 가만히 있음"],door:[304,330,46,"문틈으로 바람이 분다","문 튼튼"],crack:[190,196,38,"벽에 금이 갔다","그냥 달력"]},
 ROWS:{
  who:["소유자",[["등기부 김멍멍, 계약도 김멍멍"],["등기부 박몽실, 계약도 박몽실"]],[["등기부 김멍멍, 계약은 이야옹","등기부 소유자와 계약하는 사람이 같아야 해"],["등기부 최초코, 입금은 사촌 계좌","돈 받는 사람이 소유자가 맞는지부터 봐야 해"]]],
  debt:["빚",[["근저당 없음, 압류 없음"],["집값 4억, 보증금 2억, 빚 없음"]],[["가압류 1건 (별거 아님)","압류나 가압류가 있는 집은 피하자"],["집값 3억, 빚 2억 4천, 보증금 1억","빚과 보증금을 더하면 집값을 넘어. 못 돌려받을 수 있어"]]],
  tax:["세금",[["납세증명서 보여 줌"],["밀린 세금 열람에 동의함"]],[["\"세금은 묻지 마세요\"","집주인은 납세증명서를 보여 줘야 해 (제3조의7)"]]],
  deal:["특약",[["이사하는 날 바로 전입신고"],["고장 난 보일러는 집주인이 수리"]],[["전입신고는 하지 않기로 한다","이사하고 전입신고해야 다음 날부터 지켜져 (제3조)"],["전입신고는 석 달 뒤에 한다","그 석 달 동안은 법이 지켜 주지 않아 (제3조)"],["1년 뒤 무조건 나간다","2년보다 짧게 써도 2년으로 봐 (제4조)"]]]},
 init(){this.n=0;this.s=0;this.z=0;this.say="";this.sayT=0;this.ads=[...this.ADS].sort(()=>Math.random()-.5);this.room()},
 room(){
  this.n++;this.ph="look";this.tl=this.max=11-this.n;const k=Object.keys(this.SPOT).sort(()=>Math.random()-.5);this.bad=k.slice(0,3);this.seen=[];this.tone=any([["#ffe9c9","#d9a066"],["#dcecff","#b98b62"],["#e6f5dc","#c89a6a"]]);this.mood="curious"},
 paper(){
  this.ph="deal";this.tl=this.max=12-this.n;const ks=Object.keys(this.ROWS),t=Math.random()<.76?any(ks):null;
  this.rows=ks.map(k=>{const r=this.ROWS[k],q=k===t?any(r[2]):any(r[1]);return{k,t:r[0],s:q[0],why:q[1],trap:k===t}});this.trap=t;this.mood="curious"},
 tell(s,m){this.say=s;this.sayT=1.6;if(m)this.mood=m},
 wait(sec,f){this.ph2=this.ph;this.ph="wait";this.wt=sec;this.then=f},
 next(){if(this.n>=3){const s=Math.max(0,this.s);finish(s,s>=170?"사기꾼이 코롱이를 피해 다닌다":s>=100?"집 좀 볼 줄 아는 강아지":"보증금이 위험하다. 한 번 더 보자",s>=170?"hearts":s>=100?"love":"sulky",.2)}else this.room()},
 down(x,y){
  if(this.ph==="wait"){if(this.wt<1.1)this.wt=0;return}
  if(this.ph==="look"){
   let best=null,bd=1e9;for(const k in this.SPOT){const s=this.SPOT[k],d=Math.hypot(x-s[0],y-s[1])/(s[2]+12);if(d<1&&d<bd){best=k;bd=d}}
   if(!best||this.seen.includes(best))return;const s=this.SPOT[best];this.seen.push(best);
   if(this.bad.includes(best)){const p=10+Math.ceil(this.tl);this.s+=p;snd("pop",1.4);burst(s[0],s[1],10,["#ffe27a","#fff","#ff8fb1"],220);pop(s[3]+"!",180,s[1]>300?s[1]-60:s[1]+66,25,"#ffe27a");this.tell(any(this.CAT),"surprised");
    if(this.bad.every(b=>this.seen.includes(b))){snd("up",1.2);this.s+=10;this.wait(.9,()=>this.paper())}}
   else{this.tl-=1.5;snd("warn");pop(s[4]+" -1.5초",180,s[1]>300?s[1]-60:s[1]+66,22,"#9be7ff");this.mood="sulky"}
   return}
  const i=this.rows.findIndex((r,k)=>y>176+k*74&&y<242+k*74);
  if(i>=0)this.judge(this.rows[i]);else if(y>474&&y<536)this.judge(null)},
 judge(r){
  const right=r?r.trap:!this.trap;this.pick=r;
  if(right){const p=20+Math.ceil(this.tl);this.s+=p;snd("up",1.4);burst(180,r?208+this.rows.indexOf(r)*74:500,16,["#ffe27a","#ff8fb1","#9be7ff"],300);this.why=r?r.why:"함정 없는 집이었어. 좋은 계약!";this.tell(r?"들켰다옹…":"도장 감사합니다~","love");pop(r?"잡았다!!":"계약 성공!!",180,130,46,"#ffe27a")}
  else{this.s-=10;shake(16);snd("crash");snd("down");const t=this.rows.find(q=>q.trap);this.why=t?t.why:"거긴 멀쩡했어. 좋은 집을 놓쳤네";this.tell(t?"계약 감사합니다옹~":"까다로우시네옹","sulky");pop(t?"보증금이 위험해!!":"멀쩡한 집인데!",180,130,38,"#ff5d6c")}
  this.wait(2.6,()=>this.next())},
 tick(dt){
  this.z+=dt;this.sayT-=dt;if(this.ph==="wait"){this.wt-=dt;if(this.wt<=0)this.then();return}
  this.tl-=dt;if(this.tl>0)return;this.tl=0;
  if(this.ph==="look"){snd("warn");pop("시간 끝! 계약서 보자",180,260,32,"#ff8fb1");this.wait(.9,()=>this.paper())}
  else{this.pick=null;this.s-=10;const t=this.rows.find(q=>q.trap);this.why=t?t.why:"고민하다 다른 사람이 계약했어";snd("down");pop("너무 오래 봤다!",180,130,38,"#ff5d6c");this.mood="sulky";this.wait(2.6,()=>this.next())}},
 is(k){return this.bad.includes(k)},
 scene(){
  const[wall,wood]=this.tone,L=(a,c=INK,w=3)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.lineJoin=cx.lineCap="round";cx.beginPath();a.forEach((p,i)=>i?cx.lineTo(...p):cx.moveTo(...p));cx.stroke()};
  bg("house"+wall,()=>{fillBox(-20,-20,W+40,H+40,wall);for(let x=-10;x<W+20;x+=24)fillBox(x,70,2,330,"#ffffff66");fillBox(-20,398,W+40,10,"#fff");fillBox(-20,407,W+40,120,wood);for(let y=430;y<527;y+=24)fillBox(-20,y,W+40,2,"#1d183622");fillBox(-20,406,W+40,3,INK)});
  // 창문
  box(34,130,96,96,6,"#fff",4);if(this.is("win")){fillBox(42,138,80,80,"#b5654a");for(let r=0;r<5;r++)for(let c=0;c<3;c++)L([[42+(r%2*13)+c*27,138+r*16],[42+(r%2*13)+c*27,154+r*16]],"#7e4030",2);for(let r=1;r<5;r++)L([[42,138+r*16],[122,138+r*16]],"#7e4030",2)}else{fillBox(42,138,80,80,"#9be0ff");ball(104,156,10,"#ffe27a",0);cloud(72,196,.45)}L([[82,132],[82,224]],"#fff",5);
  // 천장
  if(this.is("ceil")){oval(238,82,46,12,"#b98b5280");oval(228,82,24,8,"#8f683880");const q=this.z*1.1%1;cx.globalAlpha=1-q;ball(238,92+q*q*120,5,"#5ac8fa",0);cx.globalAlpha=1}L([[238,74],[238,92]]);cx.beginPath();cx.moveTo(216,112);cx.lineTo(260,112);cx.lineTo(248,92);cx.lineTo(228,92);cx.closePath();cx.fillStyle="#ffd13d";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();
  // 액자
  if(this.is("mold"))for(const[a,b,r]of[[288,150,8],[296,204,11],[346,198,9],[342,146,10],[300,216,6],[350,170,6],[284,180,6]])oval(a,b,r,r*.8,"#2f4a3a99");cx.save();cx.translate(318,176);cx.rotate(this.is("mold")?.12:0);box(-24,-30,48,60,4,"#8a5530",3);fillBox(-17,-23,34,46,"#fff6d8");ball(0,-4,10,"#ff9db3",0);fillBox(-10,8,20,10,"#7fc98a");cx.restore();
  // 달력과 금
  if(this.is("crack")){L([[172,236],[164,262],[178,280],[168,302],[180,318]],"#1d1836bb",3);L([[164,262],[150,272]],"#1d1836bb",2);L([[212,160],[222,146],[216,130]],"#1d1836bb",3)}box(162,160,56,74,4,"#fff",3);fillBox(164,162,52,16,"#e3243b");for(let i=0;i<12;i++)fillBox(170+i%4*11,186+(i/4|0)*14,6,6,"#1d183655");
  // 싱크대
  box(22,356,88,44,6,"#eef2f7",3);L([[64,354],[64,320],[84,320],[84,332]],"#8891ab",7);if(this.is("tap")){const q=this.z*1.6%1;ball(84,338+q*16,3.2,"#5ac8fa",0)}else{fillBox(80,334,8,24,"#5ac8fa");oval(84,358,12,3,"#bfeaff")}
  // 콘센트
  if(this.is("wire")){oval(196,330,26,26,"#1d183666");oval(198,320,14,18,"#1d183688")}box(180,322,32,32,6,"#fff",3);ball(190,338,2.6,INK,0);ball(202,338,2.6,INK,0);if(this.is("wire")&&Math.sin(this.z*9)>.5)L([[210,318],[218,308],[214,306],[224,294]],"#ffb03d",3);
  // 문
  cx.save();cx.translate(304,400);if(this.is("door")){fillBox(-34,-128,72,126,"#1d1836");cx.rotate(-.06)}box(-34,-130,68,126,4,"#b9794a",4);box(-24,-118,48,44,3,"#a5683c",2);box(-24,-64,48,46,3,"#a5683c",2);ball(22,-62,4.5,"#ffd13d",2,false);cx.restore();if(this.is("door"))for(let i=0;i<3;i++){const q=(this.z*1.4+i*.33)%1;cx.globalAlpha=1-q;L([[268-q*30,388-i*9],[250-q*30,388-i*9]],"#fff",3);cx.globalAlpha=1}
  // 공
  const roll=this.is("ball")?(this.z*46)%130-65:0;shade(196+roll,462,30);cx.save();cx.translate(196+roll,446);cx.rotate(roll/15);ball(0,0,15,"#ff6b81",3);L([[-15,0],[15,0]],"#fff",3);cx.restore();
  for(const k of this.seen){const s=this.SPOT[k],g=this.is(k),x=k==="ball"?s[0]+roll:s[0];cx.beginPath();cx.arc(x,s[1],s[2]*.8,0,7);cx.strokeStyle=g?"#e3243b":"#ffffffb0";cx.lineWidth=g?5:3;cx.stroke()}},
 doc(){
  bg("doc",()=>{fillBox(-20,-20,W+40,H+40,"#8a6a52");for(let y=0;y<H;y+=40)fillBox(-20,y,W+40,2,"#1d183622")});box(14,84,332,462,10,"#fffdf4",4);txt("임대차 계약서",180,118,28,INK,null);txt("수상한 줄을 누르거나, 멀쩡하면 도장 쾅",180,150,15,"#625c7d",null);
  const end=this.ph==="wait";this.rows.forEach((r,i)=>{const y=176+i*74,hot=end&&r.trap;box(26,y,308,66,10,hot?"#ffd9de":end&&r===this.pick?"#e8e3f7":"#f3efe2",hot?4:2);txt(r.t,40,y+18,15,"#b3294f",null,"left");txt(r.s,40,y+43,18,INK,null,"left",284)});
  if(end){box(20,470,320,70,12,INK,0);txt(this.why,180,505,17,"#ffe27a",null,"center",300)}else{box(90,476,180,56,14,"#e3243b",4);txt("도장 쾅!",180,504,26,"#fff")}},
 draw(){
  const deal=this.ph==="deal"||this.ph==="wait"&&this.ph2==="deal";deal?this.doc():this.scene();
  fillBox(-20,-20,W+40,90,"#1d1836e6");txt(`${this.n}번 집`,14,20,18,"#ffe27a",null,"left");txt(this.ads[this.n-1],180,20,15,"#fff",null,"center",200);txt(num(Math.max(0,this.s))+"점",346,20,19,"#fff",null,"right");box(14,42,332,14,7,"#fff",0);rr(16,44,Math.max(0,328*this.tl/this.max),10,5,this.tl<3?"#e3243b":"#ff8fb1");
  if(!deal){fillBox(-20,527,W+40,100,"#1d1836e6");const f=this.bad.filter(b=>this.seen.includes(b)).length;put(this.mood,42,560,62);txt(this.sayT>0?"중개냥: "+this.say:"수상한 곳을 눌러 봐",84,548,17,"#fff",null,"left",264);txt("하자 "+"●".repeat(f)+"○".repeat(3-f),84,577,18,"#ffe27a",null,"left")}
  else{put(this.mood,40,570,50);txt(this.sayT>0?"중개냥: "+this.say:"읽고 나서 찍자",74,572,16,"#fff",INK,"left",276)}}};
