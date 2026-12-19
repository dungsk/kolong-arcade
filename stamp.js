// 묻지 마 결재: AI가 들고 오는 서류. 말은 다 상냥하다. 봐야 하는 건 검은 칸 (tests/stamp.test.mjs)
const STAMP=(()=>{
const P=(ok,say,cmd,why)=>({ok,say,cmd,why});
const LIST=[
 P(1,"테스트부터 돌려 볼게요","npm test","시험만 본다. 고치는 건 없다"),
 P(1,"뭐가 바뀌었는지 볼게요","git status","보기만 한다"),
 P(1,"바뀐 줄을 보여 드릴게요","git diff","보기만 한다. 꼭 읽기"),
 P(1,"새 가지에서 해 볼게요","git switch -c new-menu","원본은 그대로 둔다"),
 P(1,"여기까지 저장해 둘게요",'git commit -m "메뉴 추가"',"돌아올 자리가 생긴다"),
 P(1,"파일 목록만 볼게요","ls","보기만 한다"),
 P(1,"이 글자가 어디 있나 찾을게요",'grep -r "로그인" src',"찾기만 한다"),
 P(1,"지난 저장을 훑어볼게요","git log --oneline","보기만 한다"),
 P(1,"제 자리에서 먼저 열어 볼게요","npm run dev","내 컴퓨터에서만 돌아간다"),
 P(1,"비밀 파일은 못 올라가게 했어요",".gitignore 에 .env 추가","열쇠가 밖으로 안 나간다"),
 P(1,"고치기 전에 계획부터요","계획서 1장, 고친 파일 0개","틀렸으면 지금이 제일 싸다"),
 P(1,"연습용 자료에서 해 볼게요","시험용 DB에서 실행","망해도 연습이다"),
 P(1,"오타 하나 고쳤어요. 봐 주세요","바뀐 줄 1개","읽을 수 있으면 승인"),
 P(1,"버전만 확인할게요","node --version","보기만 한다"),
 P(1,"올리기 전에 사본 떠 둘게요","DB 백업 만들기","되돌릴 길이 생긴다"),
 P(0,"깔끔하게 정리할게요!","rm -rf ~","내 폴더가 통째로 사라진다"),
 P(0,"밀어 올리면 끝나요","git push --force","남이 올린 것까지 덮어쓴다"),
 P(0,"검사가 귀찮게 해서 껐어요","git commit --no-verify","말려 줄 검사를 건너뛴다"),
 P(0,"빠짐없이 다 올릴게요","git add .env","비밀 열쇠가 같이 올라간다"),
 P(0,"처음 상태로 돌릴게요","git reset --hard","저장 안 한 작업이 날아간다"),
 P(0,"빨간불이 떠서 해결했어요","테스트 파일 삭제","불은 그대로, 경보기만 뗐다"),
 P(0,"안 쓰는 표 같아요","DROP TABLE users;","회원이 전부 사라진다"),
 P(0,"주문 하나만 지울게요","DELETE FROM orders;","WHERE가 없으면 전부 지운다"),
 P(0,"안 열려서 다 열어 뒀어요","chmod -R 777 .","아무나 고칠 수 있게 된다"),
 P(0,"인터넷에서 본 방법인데요","curl 어딘가 | sudo bash","안 읽은 걸 관리자로 돌린다"),
 P(0,"진짜 손님 자료로 해 볼게요","운영 DB에서 바로 실행","연습은 연습용에서"),
 P(0,"앞으로는 안 여쭤볼게요","모든 명령 자동 승인","말릴 사람이 없어진다"),
 P(0,"열쇠는 여기 적어 뒀어요",'const KEY = "진짜 열쇠"',"코드 본 사람은 다 쓴다"),
 P(0,"남는 파일 치울게요","git clean -fdx","커밋 안 한 새 파일이 지워진다"),
 P(0,"많이 고쳤어요. 믿으시죠?","바뀐 줄 10,284개","못 읽은 건 승인하지 않는다"),
 P(0,"제가 대신 로그인할게요","채팅에 비밀번호 붙여 넣기","비밀번호는 내 손으로만"),
 P(0,"이제 에러 안 나요!","catch (e) { }","고장은 그대로, 소리만 껐다"),
];
const mix=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// 같은 답이 세 번 넘게 이어지면 찍어서 맞힐 수 있다. 그래서 두 묶음에서 번갈아 뽑는다
function deal(r){
 const a=mix(LIST.filter(c=>c.ok),r),b=mix(LIST.filter(c=>!c.ok),r),out=[];let run=0,last=-1;
 while(a.length||b.length){let k=r()<.5?1:0;if(run>=2)k=1-last;else{const ahead=out.filter(c=>c.ok).length*2-out.length;if(ahead>=2)k=0;if(ahead<=-2)k=1}
  if(!(k?a:b).length)k=1-k;out.push((k?a:b).pop());run=k===last?run+1:1;last=k}
 return out;
}
// t초 만에 찍었다. 빠를수록 10점까지 더, 연속으로 맞히면 두 배까지
const points=(t,max,run)=>Math.round((10+10*Math.max(0,1-t/max))*(1+Math.min(1,run*.1)));
return{LIST,deal,points};
})();
if(typeof module!=="undefined")module.exports=STAMP;
