// 33. 까먹기 전에: 장대 위 접시(기억)를 떨어지기 직전에 돌린다. 규칙은 plate.js
GAMES.plate={sub:"떨어지기 직전에 돌리기",name:"까먹기 전에",how:"크게 흔들릴 때 톡 눌러 돌리기",unit:"점",img:"mung",col:"#f7c8c0",
 AT:[[66,214],[180,186],[294,214],[66,384],[180,356],[294,384]],
 init(){this.s=0;this.z=0;this.life=PLATE.LIVES;this.p=Array(6).fill(null);this.nx=.2;this.fall=[];this.up_=[];this.end=0;this.say="";this.sayT=0;this.kept=0;this.bag=[];this.combo=0},
 add(){const f=this.p.map((q,i)=>q?-1:i).filter(i=>i>=0);if(!f.length)return;if(!this.bag.length)this.bag=[...PLATE.LIST].sort(()=>Math.random()-.5);const used=new Set(this.p.filter(Boolean).map(q=>q.n));let k=this.bag.findIndex(b=>!used.has(b[0]));const[n,w]=this.bag.splice(Math.max(0,k),1)[0];this.p[any(f)]={n,w,m:1,lv:0,sp:9,in:0,ph:rnd(0,6)};snd("pop",1.1)},
 down(x,y){if(this.end)return;let b=-1,d=1e9;this.AT.forEach(([u,v],i)=>{if(!this.p[i])return;const q=Math.hypot(x-u,(y-v-14)*.8);if(q<d){d=q;b=i}});if(b<0||d>78)return;
  const q=this.p[b],[u,v]=this.AT[b],r=PLATE.spin(q.m,q.lv);q.sp=r.kind==="early"?q.sp+4:15;q.m=r.m;q.lv=r.lv;this.s+=r.pts;
  if(r.kind==="early"){this.combo=0;pop("아까 했잖아",u,v-44,18,"#d9d5ee");snd("tick",.8)}
  else if(r.kind==="ok"){this.combo=0;pop("+10",u,v-44,22,"#fff");snd("pop",1.4)}
  else{this.combo++;const bonus=Math.min(50,(this.combo-1)*10);this.s+=bonus;burst(u,v,16,["#ffe27a","#fff","#ff8fae"],300);shake(5);navigator.vibrate?.(15);snd("up",1+.12*q.lv);
   if(r.kind==="forever"){pop("평생 기억!",u,v-50,30,"#ffe27a");flash=.25;this.kept++;this.up_.push({n:q.n,x:u,y:v,t:0});this.p[b]=null;snd("crash",1.6)}else pop(`아슬아슬! +${r.pts+bonus}`,u,v-46,23,"#ffe27a")}},
 drop(i){const q=this.p[i],[u,v]=this.AT[i];this.p[i]=null;this.fall.push({x:u,y:v,v:-60,a:q.side*.5,r:q.side*5,c:this.hue(0),n:q.n});this.life--;this.combo=0;this.say=q.w;this.sayT=2.4;snd("down",1);
  if(this.life<=0){this.end=1.9}},
 tick(dt){this.z+=dt;this.sayT-=dt;for(const u of this.up_)u.t+=dt;this.up_=this.up_.filter(u=>u.t<1.1);
  for(const f of this.fall){f.v+=1100*dt;f.y+=f.v*dt;f.a+=f.r*dt;if(f.y>520&&!f.done){f.done=1;burst(f.x,518,18,["#fff","#ffd3d9","#9fd0ff"],330);snd("crash",.9);shake(13);navigator.vibrate?.(40)}}this.fall=this.fall.filter(f=>!f.done);
  if(this.end){if((this.end-=dt)<=0)finish(this.s,PLATE.line(this.s),this.s>=2500?"love":"mung",.05);return}
  this.nx-=dt;const n=this.p.filter(Boolean).length;if(this.nx<=0||!n){this.add();this.nx=PLATE.gap(this.z)}
  this.p.forEach((q,i)=>{if(!q)return;q.in=Math.min(1,q.in+dt*4);q.sp=Math.max(2,q.sp-dt*3);q.ph+=q.sp*dt;q.m-=dt/PLATE.span(q.lv)*PLATE.pace(this.z);const a=this.lean(q);q.side=Math.sign(a)||1;if(q.m<PLATE.SWEET&&!q.hot){q.hot=1;snd("tick",1.5)}if(q.m>PLATE.SWEET)q.hot=0;if(q.m<=0&&!this.end)this.drop(i)})},
 lean(q){const w=Math.pow(1-q.m,1.8);return Math.sin(this.z*(5+w*8)+q.ph*.05)*w*.62},
 hue(m){return m<PLATE.SWEET?"#ff7f8c":m<PLATE.EARLY?"#ffe08a":"#bfe6ff"},
 plate(x,y,a,c,ph,lv,k=1){cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(k,k);cx.lineWidth=3.5;cx.strokeStyle=INK;cx.beginPath();cx.ellipse(0,6,18,7,0,0,7);cx.fillStyle="#d8c9c0";cx.fill();cx.stroke();cx.beginPath();cx.ellipse(0,0,50,17,0,0,7);cx.fillStyle=c;cx.fill();cx.stroke();cx.beginPath();cx.ellipse(0,-1,32,9.5,0,0,7);cx.fillStyle="#fffdf8";cx.fill();cx.lineWidth=2;cx.stroke();
  // 도는 무늬: 잘 돌수록 빨리 돈다
  for(let i=0;i<5;i++){const t=ph+i*1.2566;oval(Math.cos(t)*41,Math.sin(t)*13,4.4,2.6,lv>0?"#fff":"#ffffffaa")}cx.restore()},
 draw(){
  bg("plate",()=>{fillBox(-20,-20,400,640,lg(60,520,"#5b2a5e","#a8476d","#ef8d78"));cx.globalAlpha=.16;for(const[x,k]of[[60,1],[300,-1]]){cx.beginPath();cx.moveTo(x,60);cx.lineTo(x+k*190,520);cx.lineTo(x+k*10,520);cx.closePath();cx.fillStyle="#fff3c9";cx.fill()}cx.globalAlpha=1;for(let i=0;i<9;i++){cx.beginPath();cx.moveTo(i*40,62);cx.lineTo(i*40+40,62);cx.quadraticCurveTo(i*40+20,108,i*40,62);cx.fillStyle=i%2?"#ffd66b":"#d7374f";cx.fill()}fillBox(-20,500,400,140,"#7a3b4c");fillBox(-20,500,400,6,"#b76a6a");for(let i=0;i<6;i++)fillBox(-20,524+i*18,400,2,"#68303f")});
  this.AT.forEach(([x,y],i)=>{const q=this.p[i],a=q?this.lean(q):0,by=i<3?506:528;cx.lineCap="round";cx.beginPath();cx.moveTo(x+(i<3?(x-180)*-.08:0),by);cx.quadraticCurveTo(x+a*26,(y+by)/2,x,y+9);cx.lineWidth=9;cx.strokeStyle=INK;cx.stroke();cx.lineWidth=4.5;cx.strokeStyle=i<3?"#d9a06a":"#f0c08a";cx.stroke()});
  this.AT.forEach(([x,y],i)=>{const q=this.p[i];if(!q)return;const a=this.lean(q),k=q.in<1?.5+.5*q.in:1,dx=a*14;this.plate(x+dx,y-(1-q.in)*60,a,this.hue(q.m),q.ph,q.lv,k);
   const w=clamp(26+q.n.length*14,64,112),hot=q.m<PLATE.SWEET;box(x+dx*2-w/2,y-45+Math.abs(a)*8,w,27,9,hot?"#fff":"#fffdf8",hot?3:2);txt(q.n,x+dx*2,y-31+Math.abs(a)*8,15,hot?"#c8203c":INK,null,"center",w-10);
   for(let j=0;j<q.lv;j++)star8(x-(q.lv-1)*8+j*16,y+27,7);if(hot)txt("!",x+dx*2+w/2+7,y-32,24+Math.sin(this.z*16)*3,"#ffe27a",INK)});
  for(const u of this.up_){cx.globalAlpha=Math.min(1,2.2-u.t*2);this.plate(u.x+(180-u.x)*u.t,u.y-u.t*u.t*260,u.t*9,"#ffe27a",u.t*20,3);cx.globalAlpha=1}
  for(const f of this.fall)this.plate(f.x,f.y,f.a,f.c,0,0);
  put(this.sayT>0||this.end?"surprised":this.p.some(q=>q&&q.m<PLATE.SWEET)?"curious":"main",180,520,86);
  if(this.sayT>0){const w=clamp(34+this.say.length*15,120,320);box(180-w/2,424,w,40,14,"#fff",3);txt(this.say,180,445,18,INK,null,"center",w-18)}
  fillBox(-20,-20,400,84,"#1d1836");txt(this.s+"점",18,32,30,"#ffe27a",null,"left");for(let i=0;i<PLATE.LIVES;i++){cx.globalAlpha=i<this.life?1:.25;this.plate(336-i*36,32,0,"#bfe6ff",0,0,.3);cx.globalAlpha=1}if(this.kept)txt(`평생 기억 ${this.kept}`,206,33,15,"#fff",null)}};
