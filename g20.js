// 23. 저장 안 했는데: 마구 쓰다가, 사고가 나기 전에 저장한다. 저장한 줄만 점수. 규칙은 save.js
GAMES.save={sub:"고양이가 키보드로 온다",name:"저장 안 했는데",how:"타닥타닥 쓰다가 사고 나기 전에 저장!",unit:"줄",img:"surprised",col:"#cfe3ff",
 init(){this.kept=0;this.un=0;this.lost=0;this.saves=0;this.tl=SAVE.SEC;this.z=0;this.t=0;this.rows=[];this.bad=null;this.last="";this.next=2.6;this.sv=0;this.svT=1;this.stun=0;this.hitAt=9;this.say=null;this.off=0;this.key=0;this.note_="";this.noteT=0},
 row(g){this.rows.push({w:Math.random()<.16?any(["그러니까 음","위와 같이","아무튼 중요함","복사해서 붙임","여기 나중에"]):rnd(60,216),g,ok:false,t:0});if(this.rows.length>30)this.rows.shift()},
 down(x,y){
  if(this.stun>0||this.sv>0)return;
  if(y>506&&x>228){if(!this.un){this.tell("저장할 게 없어요");return}this.svT=this.sv=SAVE.hold(this.un);snd("boing",1.2);return}
  const g=SAVE.flow(this.un);this.un+=g;this.row(g);this.key=1;this.ks=(this.ks||0)+1;snd("tick",rnd(1.1,1.9));if(g!==SAVE.flow(this.un)){pop("몰입 x"+SAVE.flow(this.un),116,492,30,"#ffe27a");snd("up",1.1)}},
 tell(s){this.note_=s;this.noteT=1.5},
 saved(){this.sv=0;const n=this.un;this.kept+=n;this.un=0;this.saves++;for(const r of this.rows)r.ok=true;pop("+"+n+"줄 저장",180,230,36,"#8df0b2");burst(290,546,12,["#8df0b2","#fff"],260);snd("up",1.4);navigator.vibrate?.(15);this.tell(SAVE.name(this.saves))},
 tick(dt){
  this.z+=dt;this.t+=dt;this.key=Math.max(0,this.key-dt*9);this.hitAt+=dt;this.noteT=Math.max(0,this.noteT-dt);this.off=Math.max(0,this.off-dt);for(const r of this.rows)r.t+=dt;
  if(this.stun>0)this.stun-=dt;if(this.sv>0){this.sv-=dt;if(this.sv<=0)this.saved()}
  if(this.bad){const b=this.bad;b.t+=dt;if(!b.done&&b.t>=b.w){b.done=true;b.t2=0;b.fake?this.tell(SAVE.BAD[b.k].miss):this.crash(b)}if(b.done&&(b.t2+=dt)>1)this.bad=null;if(!b.done&&(this.bz=(this.bz||0)-dt)<=0){this.bz=.34;snd("warn",1+b.t/b.w*.6)}}
  else if((this.next-=dt)<=0){const k=SAVE.pick(this.last,Math.random),t=SAVE.SEC-this.tl;this.last=k;this.bad={k,t:0,w:SAVE.warn(k,t),fake:Math.random()<SAVE.BAD[k].f};this.next=SAVE.gap(t,Math.random)}
  this.tl-=dt;if(this.tl<=5&&Math.ceil(this.tl)!==Math.ceil(this.tl+dt)&&this.tl>0)snd("tick",.8);
  if(this.tl<=0){this.tl=0;const u=this.un;if(u){this.lost+=u;this.rows=this.rows.filter(r=>r.ok);this.un=0;pop(`저장 안 한 ${u}줄...`,180,250,32,"#ff8090");snd("down")}this.sv=0;this.bad=null;finish(this.kept,SAVE.line(this.kept,this.lost,this.saves),this.kept>=250?"hearts":this.kept?"love":"mung",u?1.3:.5)}},
 crash(b){const n=this.un;this.sv=0;this.off=b.k==="dark"?.9:0;if(!n){pop("휴, 저장해 뒀지",180,250,30,"#8df0b2");snd("pop",1.5);this.hitAt=9;this.say=b.k;return}
  this.un=0;this.lost+=n;const keep=this.rows.filter(r=>r.ok),go=this.rows.filter(r=>!r.ok);for(const r of go.slice(-12))burst(rnd(70,290),rnd(130,300),2,["#ffe27a","#ffb03d"],300);this.rows=keep;this.stun=1.15;this.hitAt=0;this.say=b.k;shake(18);flash=.5;snd("crash",1.1);snd("down",1.3);pop(`${n}줄 날아감`,180,226,42,"#ff8090");navigator.vibrate?.([40,30,60])},
 // 모니터 안: 쓴 줄. 노란 줄은 아직 저장 안 한 줄
 screen(){
  box(38,82,284,256,18,"#2a2540",5);cx.save();cx.beginPath();cx.roundRect(48,92,264,236,9);cx.clip();fillBox(48,92,264,236,this.off>.05?"#07060d":"#fffdf6");
  if(!this.off){fillBox(48,92,264,26,"#dfe6f7");for(let i=0;i<3;i++)ball(61+i*14,105,4,["#ff5d6c","#ffcf33","#5fcf80"][i],0);txt(SAVE.name(this.saves)+(this.un?" *":""),182,106,13,INK,null,"center",180);
   const v=this.rows.slice(-10);v.forEach((r,i)=>{const y=134+i*19.5,w=typeof r.w==="string"?0:r.w,q=Math.min(1,.3+r.t*12);if(!r.ok)rr(56,y-8,248*q,16,4,"#ffe27a");if(w)rr(62,y-3.5,w*q,7,3.5,r.ok?"#b9bfd4":"#4b4469");else txt(r.w,62,y,13.5,r.ok?"#8a91ab":INK,null,"left",230)});
   if(this.z%.8<.45){const y=134+Math.min(10,v.length)*19.5;if(y<325)fillBox(62,y-7,2.5,14,INK)}
   if(!this.rows.length)txt("마감까지 45초",180,220,20,"#8a91ab",null);
   const b=this.bad;if(b&&b.k==="up"&&!b.done){box(82,176,196,84,12,"#fff",4);txt("업데이트",180,197,16,INK,null);txt("곧 다시 켜져요",180,217,13,"#5d5873",null);rr(100,236,160,10,5,"#e4e2ef");rr(100,236,Math.max(8,160*b.t/b.w),10,5,"#2f6fed")}
   if(b&&b.k==="ai"&&!b.done){box(66,170,228,92,16,"#efe9ff",4);put("curious",98,214,48);txt("제가 싹 정리할게요!",202,196,16,INK,null,"center",150);rr(132,222,144,12,6,"#d3c6ff");rr(132,222,Math.max(10,144*b.t/b.w),12,6,"#6a4dff")}
   if(this.hitAt<1.1&&this.say!=="dark"){fillBox(48,118,264,210,this.say==="up"?"#2f6fed":"#fffdf6");if(this.say==="up"){cx.strokeStyle="#fff";cx.lineWidth=6;cx.beginPath();cx.arc(180,200,20,this.z*6,this.z*6+4.2);cx.stroke()}else txt(this.say==="cat"?"ㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁ":this.say==="ai"?"(깨끗함)":"ㅂㅈㄷㄱㅅ?!",180,200,20,"#8a91ab",null)}
  }else if(this.hitAt<9)txt("...",180,210,30,"#57506f",null);
  cx.restore();if(this.sv>0&&!this.off){const q=1-this.sv/this.svT;box(70,268,220,40,20,"#fff",4);rr(78,276,Math.max(24,204*q),24,12,"#8df0b2");txt("저장하는 중",180,288,15,INK,null)}
  fillBox(160,340,40,16,"#1d1836");rr(116,352,128,10,5,"#1d1836")},
 cat(b){const q=b.done?(b.fake?1+b.t2*1.2:1):b.t/b.w,x=400-q*(b.fake&&b.done?190:182),y=478,s=b.done&&!b.fake,l=Math.sin(this.z*14)*8;cx.save();cx.translate(Math.max(-60,x),y);cx.strokeStyle=INK;cx.lineWidth=9;cx.lineCap="round";cx.beginPath();cx.moveTo(34,-18);cx.quadraticCurveTo(66,-30+l,58,-62);cx.stroke();if(!s){cx.lineWidth=8;for(const[u,v]of[[-18,l],[-6,-l],[20,-l],[30,l]]){cx.beginPath();cx.moveTo(u,-8);cx.lineTo(u+v,16);cx.stroke()}}oval(8,-14+(s?12:0),38,s?24:20,INK);ball(-28,-34+(s?14:0),20,INK,0);cx.fillStyle=INK;for(const u of[-42,-20]){cx.beginPath();cx.moveTo(u-4,-44+(s?14:0));cx.lineTo(u+2,-66+(s?14:0));cx.lineTo(u+12,-48+(s?14:0));cx.fill()}for(const u of[-35,-21]){ball(u,-36+(s?14:0),4.6,"#ffe27a",0);ball(u-1,-36+(s?14:0),2,INK,0)}cx.restore()},
 cup(b){const a=b.done?1.5:Math.sin(b.t*9)*.06+b.t/b.w*.95;if(b.done){cx.fillStyle="#7a4a2a";cx.beginPath();cx.ellipse(238,494,74*Math.min(1,b.t2*5),13,0,0,7);cx.fill()}cx.save();cx.translate(318,492);cx.rotate(-a);cx.strokeStyle=INK;cx.lineWidth=12;cx.beginPath();cx.arc(4,-28,13,-1.5,1.5);cx.stroke();cx.strokeStyle="#fff";cx.lineWidth=6;cx.stroke();box(-42,-54,46,54,9,"#ff8fa3",4);oval(-19,-52,18,5,"#7a4a2a");cx.restore()},
 draw(){
  bg("save",()=>{fillBox(-20,-20,400,640,"#8fb7f0");for(let x=-20;x<380;x+=50)fillBox(x,60,25,420,"#98bff5");fillBox(-20,446,400,180,"#c98a55");fillBox(-20,446,400,6,INK);for(let y=470;y<620;y+=34)fillBox(-20,y,400,2.5,"#b87a48")});
  const b=this.bad,dk=b&&b.k==="dark"&&!b.done&&Math.sin(this.z*31)>.1;this.screen();
  const st=this.stun>0,k=this.key;put(st?"surprised":"main",118,st?418-Math.abs(Math.sin(this.z*16))*8:424-k*4,128,0,1+k*.03,1-k*.04);
  box(60,472,150,28,9,"#f3f1fb",4);for(let i=0;i<9;i++)rr(69+i*15,478,11,6,2,i===(this.ks||0)%9&&k>0?"#ff8fa3":"#c9c5da");for(let i=0;i<9;i++)rr(69+i*15,487,11,6,2,i===((this.ks||0)*5+3)%9&&k>0?"#ff8fa3":"#c9c5da");
  if(b&&b.k==="cat")this.cat(b);if(b&&b.k==="cup")this.cup(b);
  if(dk||this.off>.05){cx.globalAlpha=this.off>.05?.72:.45;fillBox(-20,-20,400,640,"#0a0816");cx.globalAlpha=1}
  // 무슨 일이 닥치는지, 얼마 남았는지
  if(b){const hit=b.done&&this.hitAt<1.1,m=SAVE.BAD[b.k],q=b.done?0:1-b.t/b.w;box(20,346,320,38,19,hit?"#ff8fa3":b.done?"#c9ffdd":"#ffe27a",4);if(!b.done)rr(27,374,306*q,4,2,"#e0263c");txt(hit?m.hit:b.done?(b.fake?m.miss:"저장해 둬서 멀쩡함"):m.say,180,364,17,INK,null,"center",292)}else if(this.noteT){box(60,346,240,36,18,"#fff",4);txt(this.note_,180,365,15,INK,null,"center",216)}
  const f=SAVE.flow(this.un),busy=st||this.sv>0;box(12,512+k*3,208,74,22,busy?"#b9b4cf":"#fff",5);txt(st?"어디 갔지":"타닥타닥",116,(f>1?540:549)+k*3,24,INK,null);if(f>1&&!st)txt("몰입 x"+f,116,566+k*3,15,"#d7263d",null);
  const hot=b&&!b.done&&this.un>0;box(230,512,118,74,22,this.un&&!busy?(hot&&this.z%.3<.15?"#fff":"#ff5d6c"):"#b9b4cf",5);txt("저장",289,this.un?540:549,24,hot&&this.z%.3<.15?"#e0263c":"#fff",this.un&&!busy&&!hot?INK:null);if(this.un)txt(this.un+"줄",289,566,15,hot&&this.z%.3<.15?"#e0263c":"#fff",null);
  fillBox(-20,-20,400,84,"#1d1836");txt(num(this.kept)+"줄",18,30,28,"#ffe27a",null,"left");if(this.un)txt("+"+this.un+" 저장 전",186,31,16,"#ffb0bd",null);txt(Math.ceil(this.tl)+"초",342,30,24,this.tl<6?"#ff8090":"#fff",null,"right");rr(18,50,324*clamp(this.tl/SAVE.SEC,0,1),5,3,this.tl<6?"#ff5d6c":"#8fb7f0")}};
