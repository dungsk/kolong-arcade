// 4. 던지기
GAMES.fling={name:"코롱이 던지기",how:"뒤로 쭉 당겼다 놓기. 날 때 누르면 방귀!",unit:"m",img:"walk",col:"#9be8c3",
 UP:[["새총","p"],["방귀","f"],["미끌","s"]],sv:{c:0,p:0,f:0,s:0},
 cost(k){return Math.round((k==="f"?150:100)*Math.pow(1.7,this.sv[k])/10)*10},full(k){return this.sv[k]>=(k==="f"?4:8)},
 save(){try{localStorage.setItem("kolong-fling-v1",JSON.stringify(this.sv))}catch{}},
 buy(i){const k=this.UP[i][1],c=this.cost(k);if(this.full(k))return pop("이미 최고!",180,470,28);if(this.sv.c<c){snd("warn");return pop("뼈다귀 부족!",180,470,28,"#ff9fb8")}this.sv.c-=c;this.sv[k]++;this.f=3+this.sv.f;this.save();snd("up");flash=.4;pop(this.UP[i][0]+" 강화!!",180,470,38,"#ffe27a")},
 pw(){return 8.4*(1+this.sv.p*.1)},
 init(){this.p={x:100,y:430,vx:0,vy:0,a:0};this.go=false;this.drag=null;this.it=[];this.nx=620;this.f=3+this.sv.f;this.far=0;this.slow=0;this.cam=0;this.cy=0;this.puff=[]},
 down(x,y){
  if(!this.go){if(y>522)this.buy(clamp((x-8)/116|0,0,2));else this.drag=[x,y];return}if(this.f<1)return;
  this.f--;const p=this.p;p.vx+=190;p.vy=Math.min(p.vy,0)-430;this.slow=0;snd("fart",rnd(.8,1.3));shake(5);
  for(let i=0;i<9;i++)this.puff.push({x:p.x-22+rnd(-9,9),y:p.y+rnd(-5,14),r:rnd(9,20),t:1});
  pop(any(["뿡!","뿌웅~","빡!","부왁!"]),130,clamp(p.y-this.cy-50,130,500),40,"#d8f27a")},
 move(x,y){if(this.drag&&!this.go)this.drag=[x,y]},
 aim(){const[x,y]=this.drag||[100,430],dx=100-x,dy=430-y,d=Math.hypot(dx,dy)||1,m=Math.min(d,120);return[dx/d*m,dy/d*m,m]},
 up(){
  if(this.go||!this.drag)return;const[dx,dy,m]=this.aim();this.drag=null;if(m<25||dx<10)return;
  const p=this.p;p.x-=dx;p.y=Math.min(472,p.y-dy);p.vx=dx*this.pw();p.vy=dy*this.pw();this.go=true;snd("boing");pop("으아아악!!",180,200,44,"#ffe27a")},
 hit(o){
  const p=this.p,s=(a,c)=>pop(a,130,350,40,c);o.u=1;this.slow=0;
  if(o.k==="tr"){p.vy=-clamp(Math.abs(p.vy)*1.08,560,1050);p.vx*=1.02;snd("boing",1.3);s("띠용~","#8ff0b0")}
  if(o.k==="cat"){p.vy=-640;p.vx+=300;snd("crash");shake(12);s("냥펀치!!","#ffb08a")}
  if(o.k==="rk"){p.vy=-520;p.vx+=620;snd("up",.6);shake(16);flash=.7;s("슈우웅!!","#ff8fb1")}
  if(o.k==="bed"){p.vy=-90;p.vx*=.3;snd("down",1.6);s("포근…","#c9d1ff")}},
 tick(dt){
  if(!this.go)return;const p=this.p;p.vy+=900*dt;p.vx=Math.min(p.vx,2400);p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.vx*dt*.011;
  while(this.nx<p.x+1300){this.it.push({x:this.nx,k:any(["tr","tr","cat","cat","bed","rk"])});this.nx+=rnd(210,390)+Math.min(350,p.x*.012)}
  this.it=this.it.filter(o=>o.x>p.x-400);
  if(p.y>=472){
   p.y=472;const o=this.it.find(o=>!o.u&&Math.abs(o.x-p.x)<44);
   if(o)this.hit(o);
   else if(p.vy>130){snd("boing",.7);p.vy*=-.55;p.vx*=.8+this.sv.s*.012;burst(p.x-this.cam,480,5,["#fff","#7fd08a"],120)}
   else{p.vy=0;p.vx*=Math.pow(.12,dt)}}
  this.far=Math.max(this.far,(p.x-100)/30);for(const q of this.puff){q.t-=dt*1.4;q.r+=dt*22}this.puff=this.puff.filter(q=>q.t>0);
  this.cam=Math.max(0,p.x-120);this.cy=Math.min(0,p.y-190);
  if(p.y>=471&&Math.abs(p.vx)<35){this.slow+=dt;if(this.slow>.45){const m=this.far;this.sv.c+=Math.round(m);this.save();pop("뼈다귀 +"+num(m),180,250,36,"#ffe27a");finish(m,m>=600?"대기권에서 연락이 왔다":m>=250?"옆 나라에서 발견됐다":m>=100?"옆 동네 마트에 떨어졌다":"코앞에 떨어졌다",m>=250?"hearts":"lying",1)}}else this.slow=0},
 item(o){
  const x=o.x-this.cam,y=500-this.cy;if(x<-80||x>W+80)return;cx.save();cx.translate(x,y);
  if(o.k==="tr"){box(-38,-20,76,11,5,"#4fd08a");cx.strokeStyle=INK;cx.lineWidth=5;cx.beginPath();cx.moveTo(-28,-9);cx.lineTo(-18,0);cx.moveTo(28,-9);cx.lineTo(18,0);cx.stroke()}
  if(o.k==="bed"){box(-42,-20,84,20,8,"#c9d1ff");box(-40,-29,28,15,7,"#fff")}
  if(o.k==="rk"){cx.rotate(.5);box(-13,-52,26,48,13,"#ff6f91");ball(0,-35,6,"#fff",3);cx.fillStyle="#ffd84d";cx.fillRect(-7,-4,14,11)}
  if(o.k==="cat"){
   box(-19,-26,38,26,12,"#ffab5e");cx.fillStyle="#ffab5e";cx.lineWidth=4;cx.strokeStyle=INK;
   for(const s of[-1,1]){cx.beginPath();cx.moveTo(s*21,-44);cx.lineTo(s*20,-63);cx.lineTo(s*5,-52);cx.fill();cx.stroke()}
   ball(0,-40,21,"#ffab5e");ball(-8,-42,3,INK,0);ball(8,-42,3,INK,0);ball(26,-30,11,"#e3243b")}
  cx.restore()},
 draw(){
  const c=this.cam,cy=this.cy,p=this.p,still=this.go&&Math.abs(p.vx)<35&&p.y>470;const sp=clamp(-cy/1500,0,1),mx=(a,b)=>Math.round(a+(b-a)*sp);cx.fillStyle=`rgb(${mx(143,18)},${mx(214,12)},${mx(255,62)})`;cx.fillRect(-20,-20,W+40,H+40);
  if(sp>.35){cx.globalAlpha=Math.min(1,(sp-.35)*2);for(let i=0;i<36;i++)ball(((i*97-c*.05)%W+W)%W,((i*61-cy*.08)%H+H)%H,1.5+i%3*.6,"#fff",0);cx.globalAlpha=1}
  for(let i=0;i<5;i++){const x=((i*130-c*.25)%650+650)%650-100,y=70+i*47%130-cy*.35;cx.fillStyle="#fff";cx.beginPath();cx.ellipse(x,y,42,17,0,0,7);cx.ellipse(x+18,y-13,23,18,0,0,7);cx.fill()}
  for(let i=0;i<5;i++)ball(((i*150-c*.5)%750+750)%750-130,540-cy*.7,105,"#a7e39a",0);
  cx.fillStyle="#58bf72";cx.fillRect(-20,500-cy,W+40,H+900);cx.fillStyle="#48a862";for(let i=0;i<8;i++)cx.fillRect(((i*60-c)%480+480)%480-60,500-cy,30,12);
  for(const o of this.it)this.item(o);
  const x=100-c;
  if(x>-80){
   box(x-9,430-cy,15,72,4,"#9a5b2e");const[dx,dy]=this.go?[0,0]:this.aim(),px=x-dx,py=Math.min(472,430-dy);
   cx.strokeStyle="#b3122b";cx.lineWidth=8;cx.beginPath();cx.moveTo(x-12,430-cy);cx.lineTo(this.go?x:px,(this.go?440:py)-cy);cx.lineTo(x+12,430-cy);cx.stroke();
   if(!this.go){
    if(this.drag)for(let i=1;i<9;i++){const t=i*.07;ball(px+dx*this.pw()*t,py+dy*this.pw()*t+450*t*t,5-i*.4,"#fff",2)}
    put(this.drag?"surprised":"main",px,py-8,76);txt(this.drag?"놔!!!":"뒤로 쭉 당겨!",180,150,38,"#ffe27a");
    txt("뼈다귀 "+num(this.sv.c),180,40,28,"#ffe27a");
    if(!this.drag)this.UP.forEach(([n,k],i)=>{const f=this.full(k),ok=!f&&this.sv.c>=this.cost(k);box(8+i*116,526,112,62,12,ok?"#ffe27a":"#e9edf5");txt(`${n} Lv.${this.sv[k]+1}`,64+i*116,546,19,INK,null);txt(f?"최고":num(this.cost(k))+"개로 강화",64+i*116,571,14,INK,null)})}}
  for(const q of this.puff){cx.globalAlpha=q.t*.7;ball(q.x-c,q.y-cy,q.r,"#cbe86b",0);cx.globalAlpha=1}
  if(!this.go)return;
  put(still?"lying":p.vy<0?"surprised":"head",p.x-c,p.y-cy-4,still?110:74,still?0:p.a);
  txt(num(this.far)+"m",180,40,44);txt("방귀 "+"●".repeat(this.f)+"○".repeat(3+this.sv.f-this.f),180,82,21,"#d8f27a");if(p.y<60)txt(`높이 ${num((472-p.y)/30)}m`,180,112,18)}};

try{Object.assign(GAMES.fling.sv,JSON.parse(localStorage.getItem("kolong-fling-v1")))}catch{}

// 5. 주식 맞추기. 회사도 돈도 가짜다.
GAMES.stock={name:"어깨 걸어~",how:"가짜 주식이 오를까 내릴까?",unit:"만 원",img:"curious",col:"#ffe27a",
 CO:["개껌전자","떡상제약","멍멍항공","존버건설","코롱우주","아몰랑식품","물린제과","가즈아중공업"],
 UP:["대표가 무릎을 탁 쳤다","신제품: 안 짖는 개껌","본사 구내식당에 랍스터","김부장이 팔자마자","우주에서 주문이 왔다","할머니가 “이건 된다”"],
 DN:["대표가 연락이 안 된다","김부장이 전 재산을 넣었다","“이번엔 다르다”고 발표","본사 앞에 이삿짐 트럭","옆집 아저씨가 강력 추천","사장님이 점을 보러 갔다"],
 ST:[["발톱",.1],["어깨",.5],["영혼",1]],
 init(){this.m=100;this.r=0;this.k=1;this.lost=[];this.deal()},
 deal(){
  this.r++;const u=this.hint=Math.random()<.5;this.co=any(this.CO);this.news=any(u?this.UP:this.DN);this.rise=Math.random()<.7?u:!u;this.ph="pick";this.t=0;
  const e=(this.rise?1:-1)*rnd(28,95),n=110;this.path=[];let v=0;
  for(let i=0;i<=n;i++){const q=i/n;v=(v+rnd(-9,9))*.93;this.path.push((q>.82?e*(q-.82)/.18:-e*.55*Math.sin(q/.82*Math.PI))+v*(1-q))}},
 down(x,y){
  if(this.ph==="pick"){
   if(y>398&&y<460){this.k=clamp((x-12)/114|0,0,2);snd("tick")}
   if(y>470&&y<564){this.bet=x<180;this.stake=Math.max(1,Math.round(this.m*this.ST[this.k][1]));this.ph="run";this.t=0;pop(this.ST[this.k][0]+(this.k===2?" 걸어!!!":" 걸어~"),180,300,54,"#ffe27a");snd("up",.8);shake(6)}}
  else if(this.ph==="done"&&this.t>.45){
   if(this.r>=8)finish(this.m,this.m>=800?"개껌 재벌이 됐다":this.m>=100?"본전은 건졌다. 이만하면 천재":"김부장과 같이 물렸다",this.m>=100?"hearts":"sulky",.1);else this.deal()}},
 tick(dt){
  this.t+=dt;if(this.ph!=="run")return;const a=this.t/3.4;if((this.t*9|0)!==((this.t-dt)*9|0))snd("tick",.5+a);if(a<1)return;
  const w=this.win=this.bet===this.rise;this.ph="done";this.t=0;this.m+=w?this.stake:-this.stake;
  if(w){flash=.6;burst(180,240,40,["#ffe27a","#fff","#ff8fb1"],430);snd("up");pop(any(["떡상!!!","가즈아!!!","나는 천재다"]),180,170,48,"#ff5d6c")}
  else{shake(18);snd("down");snd("crash",.6);const n=this.ST[this.k][0];if(!this.lost.includes(n))this.lost.push(n);pop(any(["떡락…","내 "+n+"!!!","존버할걸"]),180,170,46,"#8fb4ff")}
  if(this.m<1)finish(0,this.k===2?"영혼까지 털렸다":"발톱까지 다 압류됐다","sulky",2)},
 draw(){
  const ph=this.ph;cx.fillStyle="#2b1f5c";cx.fillRect(-20,-20,W+40,H+40);txt(num(this.m)+"만 원",16,30,32,"#ffe27a",INK,"left");txt(`${this.r}/8`,344,30,24,"#fff",INK,"right");
  box(12,56,336,62,12,"#fff");txt(this.co,180,74,19,"#e3243b",null);txt(this.news,180,100,18,INK,null);box(12,128,336,180,12,"#171035");
  const n=ph==="pick"?1:ph==="run"?Math.max(1,this.path.length*Math.min(1,this.t/3.4)|0):this.path.length,v=i=>218-this.path[i]*.78;
  cx.save();cx.beginPath();cx.rect(14,130,332,176);cx.clip();cx.strokeStyle="#4a3c8c";cx.lineWidth=2;cx.setLineDash([6,6]);cx.beginPath();cx.moveTo(12,218);cx.lineTo(348,218);cx.stroke();cx.setLineDash([]);
  cx.strokeStyle=this.path[n-1]>=0?"#ff5d6c":"#5ea2ff";cx.lineWidth=5;cx.lineJoin="round";cx.beginPath();for(let i=0;i<n;i++)cx.lineTo(26+i*2.75,v(i));cx.stroke();cx.restore();
  put(ph==="done"?(this.win?"hearts":"sulky"):ph==="run"?"surprised":"head",clamp(26+(n-1)*2.75,52,312),clamp(v(n-1),165,290)-18,54,ph==="run"?rnd(-.12,.12):0);
  if(ph==="pick"){
   txt("무엇을 걸까?",180,376,22);
   this.ST.forEach((s,i)=>{const on=i===this.k;box(12+i*114,400,108,56,12,on?"#ffe27a":"#6d5bb5");txt(s[0],66+i*114,418,23,on?INK:"#fff",null);txt("가진 돈의 "+Math.round(s[1]*100)+"%",66+i*114,442,13,on?INK:"#fff",null)});
   box(12,474,162,84,16,"#ff5d6c",5);txt("올라!",93,516,40);box(186,474,162,84,16,"#4d8dff",5);txt("내려!",267,516,40)}
  else if(ph==="run"){txt(`${this.ST[this.k][0]} 걸고 ${this.bet?"올라":"내려"}!!!`,180,360,34,this.bet?"#ff8fa0":"#9cc4ff");put("surprised",180+rnd(-3,3),470,120)}
  else{
   cx.globalAlpha=this.m<1?.4:1;put(this.win?"hearts":"sulky",180,440,130);cx.globalAlpha=1;const pos={발톱:[138,496],어깨:[232,462],영혼:[180,392]};
   for(const l of this.lost){const[a,b]=pos[l];cx.save();cx.translate(a,b);cx.rotate(-.18);box(-38,-14,76,28,4,"#e3243b",3);txt(l+" 압류",0,1,15,"#fff",null);cx.restore()}
   txt((this.win?"+":"-")+num(this.stake)+"만 원",180,342,38,this.win?"#ff8fa0":"#9cc4ff");if(this.m>=1&&this.t>.45)txt(this.r>=8?"눌러서 정산":"눌러서 다음 판",180,548,25)}
  txt("가짜 회사, 가짜 돈",180,584,14,"#c9bfff",null)}};
