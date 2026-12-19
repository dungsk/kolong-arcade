// 코롱 미용실의 머리 모양과 채점. 화면을 모르는 순수한 계산이라 node로 시험한다 (tests/hair.test.mjs).
// 좌표는 얼굴 한가운데가 0,0. 모양은 점을 이은 다각형
const HAIR=(()=>{
const arc=(x,y,a,b,s,e,n=24)=>Array.from({length:n+1},(_,i)=>{const t=(s+(e-s)*i/n)*Math.PI/180;return[x+Math.cos(t)*a,y+Math.sin(t)*b]});
const mirror=p=>[...p,...[...p].reverse().map(([x,y])=>[-x,y])];
const LIST=[
 {k:"ball",n:"솜사탕",say:"동글동글하게요",p:arc(0,0,108,108,0,360,48)},
 {k:"heart",n:"하트",say:"오늘 소개팅 있어요",p:Array.from({length:61},(_,i)=>{const t=i/60*Math.PI*2;return[16*Math.sin(t)**3*8,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*8.1-4]})},
 {k:"bread",n:"식빵",say:"아침에 빵을 못 먹어서요",p:mirror([...arc(52,-72,58,52,-150,30),[94,-34],[96,92],[84,104]])},
 {k:"cat",n:"고양이 귀",say:"고양이 카페에 잠입해야 돼요",p:mirror([...arc(0,0,98,90,-74,-62,4),[92,-142],...arc(0,0,98,90,-22,90)])},
 {k:"crown",n:"왕관",say:"월급날이라 왕이에요",p:mirror([[0,-146],[44,-78],[112,-128],[100,30],...arc(0,30,100,66,10,90,10)])},
 {k:"mohawk",n:"모히칸",say:"어제 사표 냈어요",p:mirror([[0,-150],[14,-128],[32,-142],[34,-82],...arc(0,0,86,78,-52,90)])},
 {k:"mush",n:"버섯",say:"비 맞아도 되게요",p:mirror([...arc(0,-14,142,122,-90,0),[128,14],[84,18],...arc(0,20,80,78,5,90,12)])},
 {k:"star",n:"별",say:"데뷔가 내일이에요",p:Array.from({length:10},(_,i)=>{const a=(i*36-90)*Math.PI/180,r=i%2?88:152;return[Math.cos(a)*r,Math.sin(a)*r]})},
 {k:"tree",n:"트리",say:"크리스마스가 코앞이라서요",p:mirror([[0,-152],[62,-84],[40,-84],[104,-12],[80,-12],[138,82],[40,82],[40,112]])}];
function inside(p,x,y){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c}
// 얼굴에 가리는 털은 채점하지 않는다
const face=(x,y)=>(x/70)**2+(y/56)**2<1;
// 벌집 모양으로 심은 털 한 뭉치씩: t는 주문한 모양 안인지
const STEP=12;
function grow(p,wild=0){
  const out=[];for(let r=0,y=-156;y<=156;y+=STEP*.87,r++)for(let x=-150+(r%2)*STEP/2;x<=150;x+=STEP){
    const a=Math.atan2(y,x),lim=143+7*Math.sin(a*5+wild)+5*Math.sin(a*9+wild*2);if(Math.hypot(x,y)<=lim||inside(p,x,y))out.push({x,y,t:inside(p,x,y),f:face(x,y),on:true})}
  return out;
}
// 주문한 모양과 남은 털이 얼마나 겹치는가 (겹친 것 ÷ 둘 중 하나라도 있는 것)
function match(h){let both=0,any=0;for(const o of h){if(o.f)continue;if(o.on&&o.t)both++;if(o.on||o.t)any++}return any?Math.round(100*both/any):0}
const left=h=>h.filter(o=>!o.f&&o.on&&!o.t).length;
const pay=pct=>Math.max(0,pct-60)*5+(pct>=95?100:pct>=90?50:0);
return{LIST,inside,grow,match,left,pay,STEP};
})();
if(typeof module!=="undefined")module.exports=HAIR;
