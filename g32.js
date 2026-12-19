// 35. 어디가 막혔지: 관을 톡톡 돌려 화면, 서버, 창고를 잇는다. 물이 새면 손님이 로딩을 본다. 규칙은 pipe.js
GAMES.pipe={sub:"관 돌려서 손님 요청 보내기",name:"어디가 막혔지",how:"관을 톡톡 돌려 창고까지 잇기",unit:"점",img:"curious",col:"#bfe3df",S:58,X:35,Y:140,
 init(){this.s=0;this.z=0;this.n=0;this.life=PIPE.LIVES;this.next()},
 next(){this.l=PIPE.make(this.n,Math.random);this.l.g.flat().forEach(t=>t.a=0);this.ask=any(PIPE.ASK.filter(a=>a!==this.ask));this.wait=PIPE.wait(this.n);this.max=this.wait;this.at=0;this.way=[];this.ph="go";this.t=0;this.fast=false;this.tr=PIPE.trace(this.l.g,this.l.in)},
 down(x,y){if(this.ph!=="go")return;const c=Math.floor((x-this.X)/this.S),r=Math.floor((y-this.Y)/this.S),t=this.l.g[r]?.[c];if(!t)return;if(this.way.some(w=>w.x===c&&w.y===r)||t.server){snd("tick",.6);t.no=.25;return}t.m=PIPE.turn(t.m);t.a-=Math.PI/2;snd("pop",.9+((c+r)%4)*.1);this.look()},
 look(){const ok=this.tr.ok;this.tr=PIPE.trace(this.l.g,this.l.in);if(this.tr.ok&&!ok){this.fast=true;const left=this.tr.way.length-Math.ceil(this.at);this.bonus=left*5+Math.round(this.wait*10);snd("up",1.2);pop("뚫렸다!",180,318,40,"#ffe27a");burst(180,318,18,["#fff","#8fd6ee","#ffe27a"],330)}},
 tick(dt){this.z+=dt;this.t+=dt;for(const t of this.l.g.flat()){t.a*=Math.max(0,1-dt*18);if(t.no)t.no=Math.max(0,t.no-dt)}
  if(this.ph==="go"){if(this.wait>0&&!this.fast){const w=this.wait;this.wait-=dt;if(this.wait<3&&Math.ceil(w)!==Math.ceil(this.wait))snd("tick",1.3);return}
   this.wait=0;this.at+=dt*(this.fast?17:PIPE.speed(this.n));const n=Math.min(this.tr.way.length,Math.floor(this.at)+1);this.way=this.tr.way.slice(0,n);
   if(this.at>=this.tr.way.length){this.way=this.tr.way;this.at=this.way.length;this.t=0;if(this.tr.ok){const g=60+this.way.length*5+(this.bonus||0);this.s+=g;this.bonus=0;this.ph="win";pop(`여기요! +${g}`,180,300,36,"#ffe27a");burst(180,500,30,["#ffe27a","#8df0b2","#fff","#8fd6ee"],460);flash=.22;snd("up",1+this.n*.03);snd("crash",1.5)}
    else{this.ph="leak";this.life--;this.say=any(PIPE.FAIL);shake(14);snd("fart",.8);snd("down",.8);navigator.vibrate?.(40)}}return}
  if(this.ph==="win"&&this.t>.75){this.n++;this.next();return}
  if(this.ph==="leak"){const w=this.way.at(-1);if(w&&Math.random()<dt*50){const[dx,dy]=PIPE.DIR.find(d=>d[0]===w.to).slice(1),x=this.X+(w.x+.5+dx*.5)*this.S,y=this.Y+(w.y+.5+dy*.5)*this.S;burst(x,y,3,["#8fd6ee","#fff"],230)}if(this.t>1.5){if(this.life<=0){this.ph="end";finish(this.s,PIPE.line(this.s),this.s>=800?"love":this.s>=250?"curious":"mung",.05)}else this.next()}}},
 limb(b,from,to,w,c){const h=this.S/2,[,dx,dy]=PIPE.DIR.find(d=>d[0]===b);cx.lineWidth=w;cx.strokeStyle=c;cx.beginPath();cx.moveTo(dx*h*from,dy*h*from);cx.lineTo(dx*h*to,dy*h*to);cx.stroke()},
 cell(t,x,y,w,q){const S=this.S,lit=w!=null;cx.save();cx.translate(this.X+(x+.5)*S,this.Y+(y+.5)*S);if(t.no)cx.translate(Math.sin(t.no*60)*3,0);
  rr(-S/2+2,-S/2+2,S-4,S-4,9,t.server?"#ffe9a8":(x+y)%2?"#2c6f73":"#327a7d");cx.rotate(t.a);cx.lineCap="round";
  const on=PIPE.DIR.filter(d=>t.m&d[0]);for(const d of on)this.limb(d[0],0,.93,25,INK);for(const d of on)this.limb(d[0],0,.93,17,t.server?"#f0b84a":lit?"#e8f4f6":"#b9c6cc");
  if(lit){const a=Math.min(1,q*2),b=Math.max(0,q*2-1);this.limb(w.from,1,1-a,10,"#35b4ea");if(b>0)this.limb(w.to,0,b,10,"#35b4ea")}
  for(const d of on){const[,dx,dy]=d;cx.save();cx.translate(dx*S*.41,dy*S*.41);cx.rotate(dx?0:Math.PI/2);box(-4,-15,8,30,3,t.server?"#ffd166":lit?"#fff":"#d6dfe3",2.5);cx.restore()}cx.restore();
  if(t.server){const u=this.X+(x+.5)*S,v=this.Y+(y+.5)*S;put(this.ph==="leak"?"sulky":lit?"love":"head",u,v-3,46);txt("서버",u,v+20,13,"#fff",INK)}},
 draw(){
  bg("pipe",()=>{fillBox(-20,-20,400,640,"#1f5558");for(let i=0;i<11;i++)for(let j=0;j<16;j++)if((i+j)%2)fillBox(i*36-18,j*38,36,38,"#235d60")});
  const g=this.l.g,S=this.S,X=this.X,Y=this.Y,w=S*PIPE.C,h=S*PIPE.R;
  // 위: 손님 화면, 아래: 창고
  const ix=X+(this.l.in+.5)*S,on=this.wait<=0;cx.lineCap="butt";for(const[W,c]of[[25,INK],[17,"#b9c6cc"],[on?10:0,"#35b4ea"]])if(W){cx.beginPath();cx.moveTo(ix,118);cx.lineTo(ix,Y+4);cx.lineWidth=W;cx.strokeStyle=c;cx.stroke()}
  const end=this.ph==="win"?this.way.at(-1):null;box(X-10,Y+h+8,w+20,64,12,"#a9744a",4);for(let i=0;i<5;i++){box(X+4+i*57,Y+h+20,48,40,5,end&&end.x===i?"#ffe27a":"#d6a06c",3);fillBox(X+22+i*57,Y+h+21,12,38,end&&end.x===i?"#ffc93c":"#c08a56")}if(this.ph!=="go"||this.wait>0||this.fast)txt("창고",X+w/2,Y+h+84,17,"#fff",INK);
  box(X-9,Y-7,w+18,h+14,12,"#173f42",4);
  const full=this.at;this.hi=new Map(this.way.map((v,i)=>[v.x+","+v.y,[v,clamp(full-i,0,1)]]));
  g.forEach((r,y)=>r.forEach((t,x)=>{const q=this.hi.get(x+","+y);this.cell(t,x,y,q?q[0]:null,q?q[1]:0)}));
  const bx=clamp(ix,104,256);box(bx-92,72,184,42,14,this.ph==="leak"?"#ffd3d9":"#fffdf4",3);txt(this.ph==="leak"?this.say:this.ph==="win"?"오, 나왔다!":this.ask,bx,94,17,INK,null,"center",168);
  if(this.ph==="go"&&this.wait>0&&!this.fast){const q=this.wait/this.max;rr(40,585,280,9,5,"#12393b");rr(40,585,Math.max(9,280*q),9,5,q<.35?"#ff7f8c":"#8fd6ee")}
  else if(this.ph==="go"&&!this.fast)txt("물 앞을 먼저 잇기!",180,576,19,"#ffe27a",INK);
  fillBox(-20,-20,400,84,"#1d1836");txt(this.s+"점",18,32,30,"#ffe27a",null,"left");txt(`손님 ${this.n+1}`,196,33,18,"#c9c3e6",null);for(let i=0;i<PIPE.LIVES;i++){cx.globalAlpha=i<this.life?1:.22;GAMES.boat.heart(340-i*30,30,11);cx.globalAlpha=1}}};
