// 20. 시킨 대로 했는데요: 코롱이는 말을 그대로 듣는다. 또렷하게 시켜야 고쳐진다. 말과 점수는 order.js
GAMES.order={sub:"말 그대로 해 버림",name:"시킨 대로 했는데요",how:"뭘 어떻게 고칠지 콕 집어 시키기",unit:"점",img:"curious",col:"#c6f0dc",
 SEC:55,PX:74,PY:124,PW:212,PH:268,
 init(){this.s=0;this.tl=this.SEC;this.z=0;this.deck=[];this.run=0;this.fixed=0;this.out=0;this.bad=null;this.page()},
 page(){if(!this.deck.length)this.deck=ORDER.deal(Math.random);this.p=this.deck.pop();this.st=[0,0,0];this.fx="";this.in=0;this.i=-1;this.ask()},
 ask(){this.i=this.st.findIndex(v=>v!==1);this.b=this.p.bugs[this.i];this.ts=ORDER.tiles(this.b,Math.random);this.ph="ask";this.t=0;this.pickd=-1;this.word="";snd("boing",1.4)},
 down(x,y){if(this.ph==="oops"&&this.t>.7){this.t=99;return}if(this.ph!=="ask"||this.t<.15)return;const i=Math.floor((y-404)/64);if(i>=0&&i<3&&!this.ts[i].used)this.pick(i)},
 pick(i){
  const o=this.ts[i];this.pickd=i;navigator.vibrate?.(15);
  if(o.ok){const v=ORDER.points(this.t,this.run);this.run++;this.fixed++;this.s+=v;this.st[this.i]=1;this.fx="";this.ph="good";this.t=0;snd("up",1+Math.min(.6,this.run*.07));pop("+"+v,180,250,38,"#8df0b2");burst(180,256,12,["#8df0b2","#fff","#ffe27a"],260);this.word="네! 고쳤어요";return}
  o.used=1;this.run=0;this.bad=this.b;this.ph="oops";this.t=0;this.tl=Math.max(.01,this.tl-3);this.word=o.did;pop("-3초",312,140,24,"#ff8090");snd("fart",rnd(.8,1.3));shake(12);
  if(o.trap)this.st[this.i]=2;else{this.fx=o.fx;if(o.fx==="reset"){this.st=[0,0,0];flash=1;snd("crash",.8)}}},
 tick(dt){
  this.z+=dt;this.t+=dt;this.in=Math.min(1,this.in+dt*5);
  if(this.ph==="good"){if(this.t>.55){if(this.st.every(v=>v===1)){this.ph="ship";this.t=0;this.out++;this.s+=ORDER.SHIP;this.word="배포합니다!";snd("up",.8);snd("crash",2);pop("배포! +"+ORDER.SHIP,180,220,48,"#ffe27a");burst(180,390,26,["#ffb03d","#fff","#ff5d6c"],420)}else this.ask()}return}
  if(this.ph==="ship"){if(this.t>.85){if(this.tl<=0)this.close();else this.page()}return}
  this.tl-=dt;if(this.tl<=5&&Math.ceil(this.tl)!==Math.ceil(this.tl+dt)&&this.tl>0)snd("tick");if(this.tl<=0){this.tl=0;this.close();return}
  if(this.ph==="oops"&&this.t>1.5){this.ph="ask";this.t=2;this.pickd=-1;if(this.fx==="reset")this.fx="";const i=this.st.findIndex(v=>v!==1);if(i!==this.i)this.ask()}},
 close(){finish(this.s,this.bad?`다음엔 이렇게: "${this.bad[1]}"`:this.fixed?`${this.fixed}개를 한 번에 고쳤다. 말을 참 잘한다`:"말을 아끼면 아무도 모른다",this.bad?"curious":"hearts",.5)},
 // 전화기 화면 하나씩. s는 고장마다 0 고장, 1 고침, 2 말 그대로
 SCREEN:{
  login(s,z){fillBox(0,0,212,268,"#fff");txt("로그인",106,34,24,INK,null);const f=(y,t,c)=>{rr(16,y,180,36,9,"#eeecf6");txt(t,28,y+19,16,c,null,"left")};f(58,"korong",INK);if(s[0]<2)f(102,s[0]?"● ● ● ● ● ● ●":"meong1234!",s[0]?INK:"#e0263c");else{cx.globalAlpha=.5;txt("(칸이 없어졌다)",106,121,14,"#8a849e",null);cx.globalAlpha=1}
   if(s[1]===2){rr(6,148,200,112,24,"#6a4dff");txt("들어가기",106,205,46,"#fff",null,"center",184)}else{rr(s[1]?16:128,150,180,42,12,"#6a4dff");txt("들어가기",s[1]?106:218,172,18,"#fff",null);
   if(s[2]===2){rr(16,150,180,42,12,"#8a849e");txt("평생 잠김",106,172,18,"#fff",null)}for(const y of s[2]===1?[206]:s[2]?[]:[202,233]){rr(16,y,180,27,8,"#ffe9b8");txt(s[2]===1?"가입 축하해요!":"가입 축하해요! 1만 원",106,y+14,14,INK,null)}}},
  shop(s,z){fillBox(0,0,212,268,"#fff");rr(12,12,188,112,12,"#ffe3ec");cx.save();cx.beginPath();cx.roundRect(12,12,188,s[0]===2?244:112,12);cx.clip();s[0]===1?put("main",106,70,92):s[0]?put("main",106,122,150,0,1.5,.62):put("main",106,88,100,0,1.7,.34);cx.restore();
   if(s[0]===2)return;txt("코롱이 인형",16,144,19,INK,null,"left");txt(["0원","29,000원","비밀"][s[1]],16,170,s[1]===2?24:22,s[1]===1?INK:"#e0263c",null,"left");
   if(s[2]===2){cx.save();cx.beginPath();cx.rect(0,182,212,86);cx.clip();txt("폭신폭신",150,226,92,INK,null);cx.restore();return}txt("폭신폭신하고 짖지 않아요",16,198,s[2]?16:4.5,INK,null,"left");rr(12,220,188,38,12,"#ff6b8f");txt("사기",106,240,18,"#fff",null)},
  board(s,z){fillBox(0,0,212,268,"#f3f7ff");fillBox(0,0,212,38,"#2f6fed");txt("멍멍 게시판",106,20,19,"#fff",null);const row=(y,h)=>rr(10,y,192,h,10,"#fff");row(46,62);
   if(s[0]===1)txt("오늘 산책 세 번 함",22,77,17,INK,null,"left");else if(s[0])for(const y of[60,77,94])txt("ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ",22,y,16,INK,null,"left");else for(const y of[58,77,96]){rr(22,y-6,130,12,4,"#e8e6f0");txt("빈 글",184,y,11,"#e0263c",null)}
   row(114,62);txt("배고프다",22,134,17,INK,null,"left");if(s[1]===2){ball(166,145,27,"#fff",4);cx.strokeStyle=INK;cx.lineWidth=4;cx.lineCap="round";cx.beginPath();cx.moveTo(166,145);cx.lineTo(166+Math.cos(z*6)*18,145+Math.sin(z*6)*18);cx.moveTo(166,145);cx.lineTo(166+Math.cos(z)*12,145+Math.sin(z)*12);cx.stroke()}txt(s[1]===1?"오늘 낮 3:20":s[1]?"째깍째깍":"어제 아침 6:20",22,157,14,s[1]===1?"#5d5873":"#e0263c",null,"left");
   row(182,76);txt(s[2]?"내 소중한 글":"(지워진 글)",22,202,17,s[2]?INK:"#a39fb5",null,"left");rr(22,216,168,32,9,["#e0263c","#e6edff","#8a849e"][s[2]]);txt(["아무나 지우기","내 글만 지우기","아무도 못 지움"][s[2]],106,233,15,s[2]===1?"#2f6fed":"#fff",null)},
  weather(s,z){fillBox(0,0,212,268,"#fff3c4");ball(176,36,20,"#ffd13d",3);const c=s[0]===1?INK:s[0]?`hsl(${z*900%360},100%,50%)`:"#fffbe9";txt("오늘 맑음",16,36,s[0]===2?30+Math.sin(z*30)*5:26,c,null,"left",136);txt("산책하기 좋은 날",16,68,16,c,null,"left");
   rr(12,90,188,78,12,"#fff");if(s[1]===1){txt("조금 늦어지네요",106,110,15,INK,null);rr(46,126,120,34,10,"#2f6fed");txt("다시 시도",106,144,16,"#fff",null)}else{const a=z*(s[1]?38:1.6);cx.strokeStyle="#2f6fed";cx.lineWidth=7;cx.lineCap="round";cx.beginPath();cx.arc(50,129,18,a,a+4.4);cx.stroke();txt(s[1]?"쌩쌩쌩쌩":"불러오는 중",138,120,16,INK,null);txt(s[1]?"그래도 안 옴":"3시간째",138,142,14,"#e0263c",null);if(s[1])for(let i=0;i<4;i++){cx.lineWidth=2;cx.beginPath();cx.arc(50,129,24+i*3,a+i,a+i+1);cx.stroke()}}
   rr(12,178,188,78,12,s[2]===2?"#0b0a12":"#fff");if(s[2]===1){txt("인터넷이 끊겼어요",106,204,16,INK,null);txt("연결되면 다시 보여 줄게요",106,229,13,"#5d5873",null)}else if(!s[2]){cx.globalAlpha=.4;txt("텅",106,218,15,"#c9c5d8",null);cx.globalAlpha=1}}},
 // 고장 난 곳의 네모 [x,y,w,h]
 SPOT:{login:[[12,98,188,44],[8,145,200,52],[12,198,188,66]],shop:[[8,8,196,120],[8,156,120,30],[8,184,196,30]],board:[[6,42,200,70],[6,110,200,70],[6,178,200,84]],weather:[[8,14,150,68],[8,86,196,86],[8,174,196,86]]},
 paint(){
  const f=this.fx,z=this.z,cw=this.PW,ch=this.PH;
  if(f==="glitter")for(let i=0;i<34;i++){const x=(i*67)%cw,y=(i*101+z*40)%ch,r=5+3*Math.sin(z*9+i);cx.fillStyle=["#ff5fa2","#ffd13d","#7fe0ff","#b58cff"][i%4];cx.beginPath();for(let k=0;k<8;k++){const a=k*.785+z,q=k%2?r*.35:r*1.5;cx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}cx.fill()}
  if(f==="dogs")for(let i=0;i<9;i++)put(["head","love","curious","main"][i%4],36+(i%3)*70,48+(i/3|0)*88,66,Math.sin(z*6+i)*.15);
  if(f==="locks")for(let i=0;i<9;i++){const x=36+(i%3)*70,y=52+(i/3|0)*84;cx.strokeStyle=INK;cx.lineWidth=7;cx.beginPath();cx.arc(x,y-10,12,3.14,6.28);cx.stroke();box(x-19,y-10,38,32,6,"#ffc53d",3);ball(x,y+5,4,INK,0)}},
 draw(){
  bg("order",()=>{fillBox(-20,-20,400,640,"#3f9d78");for(let y=-20;y<640;y+=34)for(let x=-20;x<380;x+=34)if((x/34+y/34|0)%2)fillBox(x,y,34,34,"#45a681");rr(-20,396,400,240,0,"#2c7558");fillBox(-20,396,400,5,"#1d183630")});
  const{PX,PY,PW,PH}=this,up=this.ph==="ship"?Math.pow(Math.max(0,this.t-.2),2)*1500:0,q=1-(1-this.in)*(1-this.in);
  cx.save();cx.translate(180+(1-q)*320,PY+PH/2-up);if(this.fx==="tilt")cx.rotate(.32+Math.sin(this.z*5)*.1);if(up){cx.fillStyle="#ffb03d";cx.beginPath();cx.moveTo(-40,PH/2);cx.lineTo(0,PH/2+70+rnd(0,40));cx.lineTo(40,PH/2);cx.fill()}cx.translate(-PW/2,-PH/2);
  box(-9,-11,PW+18,PH+22,24,"#1d1836",5);cx.save();cx.beginPath();cx.roundRect(0,0,PW,PH,14);cx.clip();this.SCREEN[this.p.k](this.st,this.z);this.paint();cx.restore();
  if(this.ph==="ask"){const[x,y,w,h]=this.SPOT[this.p.k][this.i],k=Math.sin(this.z*8)*2;cx.strokeStyle="#ff2d4a";cx.lineWidth=4;cx.beginPath();cx.roundRect(x-k,y-k,w+k*2,h+k*2,14);cx.stroke()}cx.restore();
  // 손님 말이 있던 자리에서 코롱이가 대답한다
  const sad=this.ph==="oops",say=this.ph==="ask"?this.b[0]:this.word;box(14,66,332,40,20,this.ph==="ask"?"#fff":sad?"#ffe27a":"#c9ffdd",4);txt(say,this.ph==="ask"?180:200,87,18,INK,null,"center",this.ph==="ask"?306:250);
  if(this.ph==="ask")put("curious",40,374-Math.abs(Math.sin(this.z*7))*5,66);else put(sad?"mung":"love",44,86-Math.abs(Math.sin(this.z*(sad?3:9)))*5,64);
  this.ts.forEach((o,i)=>{const y=404+i*64,on=this.pickd===i,a=this.ph==="ask"&&this.t<1?clamp(this.t*9-i*.8,0,1):1;cx.globalAlpha=(o.used&&!on?.35:1)*a;box(12+(1-a)*60,y+(on?4:0),336,56,18,on?(o.ok?"#8df0b2":"#ff9fae"):"#fff",4);txt('"'+o.say+'"',180+(1-a)*60,y+29+(on?4:0),18,INK,null,"center",312)});cx.globalAlpha=1;
  fillBox(-20,-20,400,80,"#1d1836");txt(num(this.s)+"점",18,30,28,"#ffe27a",null,"left");txt(this.p.name,188,30,16,"#bfe9d6",null);txt(Math.ceil(this.tl)+"초",342,30,24,this.tl<6?"#ff8090":"#fff",null,"right");rr(18,50,324*clamp(this.tl/this.SEC,0,1),5,3,this.tl<6?"#ff5d6c":"#8df0b2")}};
