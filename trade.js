// 실거래가 맞히기의 계산. 화면도 네트워크도 모른다. tools/fetch_trades.mjs(자료 받기)와 g10.js(게임)가 같이 쓴다.
// 거래 하나: {g:구, d:동, n:단지, a:전용면적 m2, f:층, b:지은 해, p:값(만 원), m:계약한 달 202611}
const TRADE=(()=>{
 const tag=(x,k)=>{const m=x.match(new RegExp(`<${k}>([^<]*)</${k}>`));return m?m[1].trim().replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">"):""};
 // 국토교통부 응답(XML)에서 쓸 수 있는 거래만. 취소된 거래(cdealType O)와 값이 빈 줄은 뺀다
 function parse(xml,gu){
  const code=tag(xml,"resultCode");if(!/^0+$/.test(code))throw Error("api says "+(code||tag(xml,"returnReasonCode")||"nothing")+" "+(tag(xml,"resultMsg")||tag(xml,"returnAuthMsg")));
  return{total:+tag(xml,"totalCount")||0,list:[...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([,x])=>({g:gu,d:tag(x,"umdNm"),n:tag(x,"aptNm"),a:+tag(x,"excluUseAr"),f:+tag(x,"floor"),b:+tag(x,"buildYear"),p:+tag(x,"dealAmount").replace(/,/g,""),m:+(tag(x,"dealYear")+tag(x,"dealMonth").padStart(2,"0")),x:tag(x,"cdealType")})).filter(t=>t.n&&t.a>0&&t.p>0&&t.b>1900&&!t.x).map(({x,...t})=>t)}}
 // 단지마다 하나만 남긴다. 같은 단지가 자꾸 나오면 외워서 맞히게 된다
 function one(list){const m=new Map;for(const t of list){const k=t.g+t.d+t.n;if(!m.has(k)||t.m>m.get(k).m)m.set(k,t)}return[...m.values()]}
 // 판이 갈수록 값 차이가 작은 짝. 첫 판은 두 배쯤, 뒤로 갈수록 1.15배까지
 function pair(list,round,rnd=Math.random){
  const want=Math.max(1.15,2.2-round*.09);let best=null,gap=1e9;const a=list[rnd()*list.length|0];
  for(let i=0;i<60;i++){const b=list[rnd()*list.length|0];if(b===a||b.p===a.p||b.n===a.n)continue;const r=Math.max(a.p,b.p)/Math.min(a.p,b.p),d=r<1.06?9:Math.abs(r-want);if(d<gap){gap=d;best=b}}
  return best&&[a,best]}
 const eok=p=>{const e=Math.floor(p/1e4),r=Math.round(p%1e4);return[e&&e+"억",r&&r.toLocaleString("ko-KR")+"만"].filter(Boolean).join(" ")||"0"};
 const pyeong=a=>Math.round(a/3.3058);
 // 맞힌 뒤 한마디: 짐작과 다를 때만 짚어 준다
 function why(hi,lo){if(hi.a<lo.a*.8)return`${pyeong(lo.a)}평보다 ${pyeong(hi.a)}평이 더 비싸다`;if(hi.b<lo.b-12)return`${lo.b-hi.b}년 더 낡았는데 더 비싸다`;if(hi.g===lo.g&&hi.d===lo.d)return`같은 ${hi.d}인데 ${eok(hi.p-lo.p)} 차이`;if(hi.a>lo.a*1.5)return"넓은 쪽이 비쌌다";if(hi.b>lo.b+12)return"새집 쪽이 비쌌다";return`${hi.g}가 ${eok(hi.p-lo.p)} 더 비쌌다`}
 return{parse,one,pair,eok,pyeong,why}})();
if(typeof module!=="undefined")module.exports=TRADE;
