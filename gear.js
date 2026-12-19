// 박살내기 도구와 꾸미기. 조각은 게임에서 부순 만큼 모이고 이 기기에만 저장된다.
// near: 같이 맞는 칸, dmg: 한 방 힘, boss: 보스 점수 배수
const row=i=>i/3|0,TOOLS={
 fist:{n:"맨손",d:"기본 솜방망이",p:0,dmg:1,boss:1,say:["와장창!","퍽!","콰직!","꺼져!","시원~","빠직!"]},
 mallet:{n:"뿅망치",d:"양옆까지 같이 뿅",p:100,dmg:1,boss:1.2,say:["뿅!","뿅뿅!","삑!","띠용!"],near:i=>[i-1,i+1].filter(j=>j>=0&&j<9&&row(j)===row(i))},
 pan:{n:"프라이팬",d:"무조건 한 방, 보스 2배",p:300,dmg:9,boss:2,say:["깡!!","땡!","까앙!","챙!"]},
 bolt:{n:"번개봉",d:"다른 2칸까지 감전",p:800,dmg:1,boss:2,say:["찌릿!","지지직!","번쩍!"],near:(i,g)=>g.o.map((o,j)=>o&&!o.good&&j!==i?j:-1).filter(j=>j>=0).sort(()=>Math.random()-.5).slice(0,2)},
 bomb:{n:"폭탄",d:"상하좌우 한꺼번에 펑",p:1600,dmg:9,boss:2.5,say:["펑!!","콰광!","쾅!!"],near:i=>[i-3,i+3,...[i-1,i+1].filter(j=>row(j)===row(i))].filter(j=>j>=0&&j<9)}},
HATS={none:{n:"그냥 코롱이",p:0},band:{n:"필승 머리띠",p:80},shade:{n:"선글라스",p:200},helmet:{n:"안전모",p:450},horn:{n:"악마 뿔",p:800},crown:{n:"왕관",p:1500}};
const GEAR={c:0,own:["fist","none"],tool:"fist",hat:"none"};
try{const v=JSON.parse(localStorage.getItem("kolong-smash-v1"));if(v){
 GEAR.c=Number.isSafeInteger(v.c)&&v.c>0?v.c:0;GEAR.own=[...new Set(["fist","none",...(Array.isArray(v.own)?v.own:[])])].filter(k=>Object.hasOwn(TOOLS,k)||Object.hasOwn(HATS,k));
 for(const[s,T]of[["tool",TOOLS],["hat",HATS]])if(GEAR.own.includes(v[s])&&Object.hasOwn(T,v[s]))GEAR[s]=v[s]}}catch{}
const keepGear=()=>{try{localStorage.setItem("kolong-smash-v1",JSON.stringify(GEAR))}catch{}};
const poly=(p,f,lw=3)=>{cx.beginPath();for(let i=0;i<p.length;i+=2)cx.lineTo(p[i],p[i+1]);cx.closePath();cx.fillStyle=f;cx.fill();if(lw){cx.strokeStyle=INK;cx.lineWidth=lw;cx.lineJoin="round";cx.stroke()}};
// 손잡이 끝이 (x,y), 머리가 위로 간다
function drawTool(k,x,y,rot=0,s=1){
 if(k==="fist")return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);
 if(k==="mallet"){box(-4,-58,9,64,4,"#ffd13d",4);box(-34,-90,68,38,12,"#ff4d5e",4);rr(-32,-88,11,34,6,"#ffd13d");rr(21,-88,11,34,6,"#ffd13d")}
 if(k==="pan"){box(-5,-44,10,50,5,"#8a4b34",4);ball(0,-68,30,"#6d7396",4);ball(0,-68,22,"#3f4463",0);oval(-8,-76,8,4,"#ffffff55")}
 if(k==="bolt"){box(-4,-50,9,56,4,"#6a4dff",4);poly([6,-104,-22,-66,-4,-66,-12,-38,20,-78,2,-78],"#ffe14d",3)}
 if(k==="bomb"){ball(0,-32,27,"#332d57",4);box(-8,-67,16,12,3,"#6d7396",3);cx.strokeStyle="#b98552";cx.lineWidth=4;cx.beginPath();cx.moveTo(0,-67);cx.quadraticCurveTo(4,-86,18,-82);cx.stroke();ball(20,-82,8,"#ff8c2e",0);ball(20,-82,4,"#fff3a0",0)}
 cx.restore()}
// 그림마다 정수리와 눈 위치가 달라 따로 적어 둔다. 단위는 그림 너비의 %
const FACE={head:[2,-30,5.8,6.3,-.17],sulky:[-9.8,-24.5,-5.8,8,-.25],surprised:[-1.7,-15.4,1.5,14.6,-.14]};
function wear(k,n,x,y,w,rot=0){
 const f=FACE[n];if(k==="none"||!f)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(w/100,w/100);
 if(k==="shade"){cx.translate(f[2],f[3]);cx.rotate(f[4]);fillBox(-30,-5,60,3.5,INK);for(const s of[-1,1]){cx.beginPath();cx.roundRect(s*11-9.5,-6,19,14,[3,3,8,8]);cx.fillStyle=INK;cx.fill();poly([s*11-5,-3,s*11,-3,s*11-5,4],"#8fb4ff",0)}}
 else{cx.translate(f[0],f[1]);cx.rotate(-.08);
  if(k==="band"){cx.beginPath();cx.moveTo(-27,9);cx.quadraticCurveTo(0,1,29,9);cx.lineTo(29,18);cx.quadraticCurveTo(0,10,-27,18);cx.closePath();cx.fillStyle="#fff";cx.fill();cx.strokeStyle=INK;cx.lineWidth=2;cx.stroke();ball(1,9.5,4,"#e3243b",0);poly([-27,10,-40,4,-37,13],"#fff",2);poly([-27,14,-41,17,-35,23],"#fff",2)}
  if(k==="helmet"){cx.beginPath();cx.arc(0,10,25,Math.PI,0);cx.closePath();cx.fillStyle="#ffc928";cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.4;cx.stroke();box(-5,-17,10,27,4,"#ffe27a",2.4);box(-32,8,64,7,3.5,"#ffb300",3);oval(-13,-4,5,3,"#ffffffaa")}
  if(k==="horn")for(const s of[-1,1]){cx.beginPath();cx.moveTo(s*9,8);cx.quadraticCurveTo(s*13,-9,s*28,-17);cx.quadraticCurveTo(s*31,0,s*22,12);cx.closePath();cx.fillStyle="#e3243b";cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.4;cx.stroke()}
  if(k==="crown"){poly([-22,9,-25,-15,-11,-4,0,-22,11,-4,25,-15,22,9],"#ffd13d",2.4);fillBox(-21,3,42,5,"#f0a500");ball(0,-22,3.5,"#ff5d6c",2);ball(-25,-15,3,"#6cc5ff",2);ball(25,-15,3,"#6cc5ff",2)}}
 cx.restore()}
const G2=GAMES.smash;
Object.assign(G2,{
 T(){return TOOLS[GEAR.tool]},
 // 옆으로 번진 한 방. 초록(좋은 것)은 절대 안 맞는다
 side(j,dmg){const o=this.o[j];if(!o||o.good)return false;const[a,b]=this.spot(j);o.hp-=dmg;o.hit=.15;if(o.hp>0)return true;this.o[j]=null;this.n++;this.k[o.s]=(this.k[o.s]||0)+1;this.s+=10*o.max+Math.min(this.c,30);burst(a,b,12,["#fff",o.c,INK,"#ffe27a"],380);return true},
 splash(i,x,y){const T=this.T();if(!T.near)return;this.zap=[];for(const j of T.near(i,this))if(this.side(j,T.dmg)&&GEAR.tool==="bolt")this.zap.push([x,y,...this.spot(j)]);this.zt=.14},
 hitSound(){const k=GEAR.tool;if(k==="mallet")snd("boing",rnd(1.3,1.8));if(k==="pan")snd("clang",rnd(.9,1.2));if(k==="bolt")snd("zap",rnd(.9,1.3));if(k==="bomb")snd("crash",.45);else snd("crash",rnd(.9,1.5))},
 kolong(m){
  if(this.zt>0&&this.zap?.length){cx.lineJoin="round";for(const[a,b,c,d]of this.zap)for(const[w,s]of[[9,"#fff"],[4,"#ffd13d"]]){cx.strokeStyle=s;cx.lineWidth=w;cx.beginPath();cx.moveTo(a,b);for(let q=1;q<5;q++)cx.lineTo(a+(c-a)*q/5+(q%2?9:-9),b+(d-b)*q/5+(q%2?-9:9));cx.lineTo(c,d);cx.stroke()}}
  const h=this.d.t>0,n=h?"surprised":m?"sulky":"head",w=h?112:m?120:100,k=GEAR.tool,x=h?this.d.x+(k==="fist"?0:14):180,y=h?this.d.y+(k==="fist"?0:22):545+Math.sin(this.t*9)*3,r=h&&k==="fist"?rnd(-.3,.3):0;
  put(n,x,y,w,r);wear(GEAR.hat,n,x,y,w,r);
  if(h)drawTool(k,x+32,y-4,-.15-.75*clamp(1-this.d.t/.16,0,1),1);else drawTool(k,252,y+36,.3+Math.sin(this.t*9)*.08,.95)},
 reward(){const g=this.n+Math.ceil(this.big.n/2);GEAR.c+=g;keepGear();return g},
 next(){return Object.entries({...TOOLS,...HATS}).filter(([k])=>!GEAR.own.includes(k)).sort((a,b)=>a[1].p-b[1].p)[0]?.[1]}});
// ---------- 가게
const paint=(c,w,h,fn)=>{const o=cx;c.width=w*2;c.height=h*2;cx=c.getContext("2d");cx.scale(2,2);try{fn()}finally{cx=o}};
function shop(msg=""){
 $("over").hidden=$("play").hidden=$("words").hidden=$("menu").hidden=true;state="menu";cur=null;$("shop").hidden=false;
 $("sc").textContent=num(GEAR.c);$("sm").textContent=msg||TOOLS[GEAR.tool].n+": "+TOOLS[GEAR.tool].d;
 paint($("sv"),180,130,()=>{shade(82,118,96);put("head",82,74,108);wear(GEAR.hat,"head",82,74,108);drawTool(GEAR.tool,138,114,.14,.8)});
 for(const[id,T,slot]of[["st",TOOLS,"tool"],["sh",HATS,"hat"]])$(id).replaceChildren(...Object.entries(T).map(([k,t])=>{
  const b=document.createElement("button"),c=document.createElement("canvas"),n=document.createElement("b"),s=document.createElement("small"),own=GEAR.own.includes(k),on=GEAR[slot]===k;
  paint(c,84,64,()=>{if(slot==="tool")k==="fist"?put("head",42,34,62):drawTool(k,38,60,.12,.58);else{put("head",42,38,62);wear(k,"head",42,38,62)}});
  b.type="button";b.dataset.k=k;b.className=on?"on":own?"":GEAR.c>=t.p?"can":"no";b.setAttribute("aria-pressed",on);n.textContent=t.n;s.textContent=on?"쓰는 중":own?"바꾸기":"조각 "+num(t.p);
  b.append(c,n,s);b.onclick=()=>pick(k,t,slot);return b}))}
function pick(k,t,slot){
 const own=GEAR.own.includes(k);
 if(!own){if(GEAR.c<t.p){snd("warn");return shop(`${t.n}${t.d?" ("+t.d+")":""}: 조각 ${num(t.p-GEAR.c)}개 더 필요해요`)}GEAR.c-=t.p;GEAR.own.push(k);snd("up",1.2)}else snd("pop",1.2);
 GEAR[slot]=k;keepGear();shop((own?"":"샀다! ")+t.n+(t.d?": "+t.d:""));document.querySelector(`#shop [data-k=${k}]`).focus({preventScroll:true})}
