// 31. 코롱이 몽타주: 2초 보고, 선이 사라지는 종이에 그린 다음, 수배 전단으로 확인한다. 닮은 정도는 montage.js
GAMES.montage={sub:"안 보고 그려서 수배하기",name:"코롱이 몽타주",how:"기억해서 그리기. 선은 사라져요",unit:"점",img:"surprised",col:"#e9dcc0",
 init(){this.s=0;this.z=0;this.n=0;this.pics=["main","curious","love","sulky","surprised","mung","lying","walk","hearts"].sort(()=>Math.random()-.5);this.pics.unshift("main");this.pics=[...new Set(this.pics)].slice(0,MONTAGE.ROUNDS);this.got=[];this.round()},
 round(){this.k=this.pics[this.n];this.ph="look";this.t=0;this.l=[];this.pen=null;this.p=0;this.beep=0;snd("pop",1)},
 // 원본 그림에서 남색 선이 있는 점만
 real(k){const i=IMG[k],c=document.createElement("canvas"),w=96,h=Math.round(96*i.naturalHeight/i.naturalWidth);c.width=w;c.height=h;const g=c.getContext("2d");g.drawImage(i,0,0,w,h);const d=g.getImageData(0,0,w,h).data,o=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=(y*w+x)*4;if(d[q+3]>140&&d[q]+d[q+1]+d[q+2]<330)o.push([x,y])}return o},
 down(x,y){if(this.ph==="show"&&this.t>.7)return this.go();if(this.ph==="look"&&this.t>.5){this.start();return}if(this.ph!=="draw")return;if(y>508){if(this.l.length&&x>190)this.done();return}if(y<84||y>500)return;this.pen=[[x,y,this.z]];this.l.push(this.pen)},
 move(x,y){if(!held||this.ph!=="draw"||!this.pen)return;const a=this.pen.at(-1);if(Math.hypot(x-a[0],y-a[1])<3)return;this.pen.push([clamp(x,22,338),clamp(y,86,498),this.z])},up(){this.pen=null},
 start(){this.ph="draw";this.t=0;this.pen=null;held=false;snd("up",1.4)},
 done(){this.ph="show";this.t=0;this.pen=null;this.p=MONTAGE.like(this.real(this.k),this.l.map(l=>l.map(a=>[a[0],a[1]])));this.s+=this.p;this.got.push(this.p);snd("crash",1.3);setTimeout(()=>state==="play"&&!over&&snd(this.p>=62?"up":this.p>=28?"boing":"fart",1),260);shake(this.p>=62?4:10);navigator.vibrate?.(30)},
 go(){this.n++;if(this.n>=this.pics.length){this.ph="end";this.t=0}else this.round()},
 tick(dt){this.z+=dt;this.t+=dt;if(this.ph==="look"&&this.t>=MONTAGE.LOOK)this.start();
  if(this.ph==="draw"){const q=MONTAGE.DRAW-this.t;if(q<3&&Math.ceil(q)!==this.beep){this.beep=Math.ceil(q);snd("tick",1.2)}if(q<=0)this.done()}
  if(this.ph==="show"){if(this.t-dt<.3&&this.t>=.3&&this.p>=62){flash=.4;burst(180,250,34,["#ffe27a","#ff8fae","#fff"],430)}if(this.t>3.4)this.go()}
  if(this.ph==="end"&&this.t>.15)finish(this.s,MONTAGE.line(this.s),this.s>=160?"hearts":this.s>=90?"curious":"mung",.05)},
 ink(w,c,f){cx.lineCap=cx.lineJoin="round";cx.lineWidth=w;cx.strokeStyle=c;for(const l of this.l){if(f){for(let i=1;i<l.length;i++){const q=1-(this.z-l[i][2])/.45;if(q<=0)continue;cx.globalAlpha=q;cx.beginPath();cx.moveTo(l[i-1][0],l[i-1][1]);cx.lineTo(l[i][0],l[i][1]);cx.stroke()}cx.globalAlpha=1;continue}cx.beginPath();cx.moveTo(l[0][0],l[0][1]);if(l.length===1)cx.lineTo(l[0][0]+.1,l[0][1]);for(const a of l)cx.lineTo(a[0],a[1]);cx.stroke()}},
 draw(){
  bg("montage",()=>{fillBox(-20,-20,400,640,"#6f8f86");for(let i=0;i<60;i++)oval(rnd(0,360),rnd(60,600),rnd(1,2.4),1.2,"#5f7e76");fillBox(-20,520,400,120,"#8a5a3c");fillBox(-20,520,400,6,"#b07c52")});
  const S=this.ph==="show"||this.ph==="end",dr=this.ph==="draw";
  if(S){// 수배 전단
   const q=Math.min(1,this.t*6),z=1.25-.25*q;cx.save();cx.translate(180,292);cx.rotate(-.025);cx.scale(z,z);cx.translate(-180,-292);box(22,76,316,436,4,"#f4e3bd",4);txt("수배",180,106,38,"#b3202f",null);
   // 그린 것을 전단 가운데 맞춰 놓는다
   const p=this.l.flat();cx.save();cx.beginPath();cx.rect(40,132,280,226);cx.fillStyle="#fffaf0";cx.fill();cx.strokeStyle=INK;cx.lineWidth=3;cx.stroke();cx.clip();if(p.length){const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(236/(x1-x0||1),190/(y1-y0||1),3);cx.translate(180,245);cx.scale(k,k);cx.translate(-(x0+x1)/2,-(y0+y1)/2);this.ink(6/k,"#0f3557")}else txt("(백지)",180,245,30,"#b9ab8a",null);cx.restore();
   txt(MONTAGE.word(this.p),180,384,25,INK,null,"center",290);txt("위 인물을 보신 분은 간식을 들고 오세요",180,409,13.5,"#6d5f45",null,"center",280);box(34,424,92,78,8,"#fff",3);put(this.k,80,464,66);box(27,415,42,22,6,"#b3202f",0);txt("본인",48,426,13,"#fff",null);cx.restore();
   const v=Math.round(this.p*Math.min(1,Math.max(0,(this.t-.15)/.45)));txt(v+"점",232,462,58,this.p>=62?"#ffe27a":this.p>=28?"#fff":"#ff9ba6",INK);
   if(this.t>.7){const c=Math.round(this.s);txt(this.n+1<this.pics.length?"톡 누르면 다음 범인":"톡 누르면 결과",180,562,19,"#fff",INK)}}
  else{box(16,80,328,424,10,"#fffdf6",4);for(const x of[60,300]){fillBox(x-22,70,44,20,"#ffe9a8cc")}
   if(this.ph==="look"){txt("잘 봐 두세요",180,116,24,INK,null);put(this.k,180,300,236+Math.sin(this.z*5)*3);const q=1-this.t/MONTAGE.LOOK;rr(50,474,260,12,6,"#e6ddc6");rr(50,474,Math.max(12,260*q),12,6,"#ff6f6f");txt(`범인 ${this.n+1}/${this.pics.length}`,180,562,20,"#fff",INK)}
   else{if(!this.l.length&&this.t<9){cx.globalAlpha=.35+Math.sin(this.z*5)*.1;txt("기억나는 대로 그리기",180,286,23,"#8a8067",null);cx.globalAlpha=1}this.ink(7,"#0f3557",true);if(this.pen){const a=this.pen.at(-1);ball(a[0],a[1],6,"#0f3557",0)}
    put("sulky",66,556,92);box(6,534,0,0,0,"#fff",0);txt("보면 안 돼",66,512,13,"#fff",INK);if(this.l.length){box(198,528,146,54,18,"#ffe27a",4);txt("다 그렸다",271,555,22,INK,null)}}}
  fillBox(-20,-20,400,84,"#1d1836");txt(this.s+"점",18,32,30,"#ffe27a",null,"left");if(dr){const q=MONTAGE.DRAW-this.t;txt(Math.ceil(q)+"초",342,32,26,q<3?"#ff8f9d":"#fff",null,"right")}else for(let i=0;i<this.pics.length;i++){const g=this.got[i];box(342-(this.pics.length-i)*46+4,16,42,32,8,g==null?"#3b3466":g>=62?"#ffe27a":g>=28?"#fff":"#ffb3ba",0);txt(g==null?"?":g,342-(this.pics.length-i)*46+25,33,16,g==null?"#8f88b5":INK,null)}}};
