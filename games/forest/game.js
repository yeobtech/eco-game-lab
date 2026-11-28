'use strict';
const $ = id => document.getElementById(id);
const rain = [false,true,false,false,true,false];
let day, water, actions, plots, ended;
const buttons = Array.from({length:5}, (_,i) => {
  const b=document.createElement('button');
  b.onclick=()=>work(i);
  $('plots').append(b);
  return b;
});
function work(i) {
  const p=plots[i];
  if (ended || !actions || p.growth===2 || p.wet) return;
  if (p.growth===null) { p.growth=0; $('message').textContent=(i+1)+'구획에 묘목을 심었어요.'; }
  else if (!water || rain[day]) {
    $('message').textContent=rain[day]?'오늘은 비가 물을 줘요. 다른 빈 땅에 심을 수 있어요.':'저장한 물이 없어요. 다음 비 예보를 확인하세요.';
    return;
  } else { water--; p.wet=true; $('message').textContent=(i+1)+'구획에 물을 줬어요. 하루가 끝나면 자라요.'; }
  actions--; draw();
}
function draw() {
  $('stats').textContent=(day+1)+'일 / 6일　·　물 '+water+'통　·　오늘 남은 작업 '+actions+'회';
  $('weather').textContent='오늘 '+(rain[day]?'비':'맑음')+'　/　'+(day<5?'내일 '+(rain[day+1]?'비':'맑음'):'마지막 날');
  buttons.forEach((b,i)=>{
    const p=plots[i];
    const name=p.growth===null?'빈 땅 · 심기':p.growth===2?'복원된 나무':p.wet?'물을 받은 묘목':'묘목 · 물 주기';
    const symbol=p.growth===null?'＋':p.growth===2?'🌳':'<img alt="" src="'+(p.wet?'물뿌리개.png':'묘목.png')+'">';
    b.innerHTML='<small>'+ (i+1)+'구획</small><span>'+symbol+'</span><strong>'+name+'</strong><small>'+(p.growth===null?'':p.growth===2?'성장 완료':'성장 '+p.growth+'/2 · 건조 '+p.dry+'일')+'</small>';
    b.dataset.stage=p.growth===null?'soil':p.growth===2?'tree':'seedling';
    b.disabled=ended || !actions || p.growth===2 || p.wet;
  });
  $('advance').disabled=ended;
}
$('advance').onclick=()=>{
  if (ended) return;
  let wilt=0;
  for(const p of plots){
    if(p.growth===null||p.growth===2)continue;
    if(p.wet||rain[day]){p.growth++;p.dry=0;}
    else if(++p.dry===2){p.growth=null;p.dry=0;wilt++;}
    p.wet=false;
  }
  if(rain[day])water=Math.min(4,water+1);
  const trees=plots.filter(p=>p.growth===2).length;
  ended=trees>=3||day===5;
  $('message').textContent=trees>=3?'숲 복원 성공! 나무 '+trees+'그루가 자랐어요.':ended?'여섯 날이 지났어요. 자란 나무 '+trees+'그루. 비 오기 전에 심어 보세요.':'하루 결산 · 자란 나무 '+trees+'그루, 시든 묘목 '+wilt+'그루.';
  if(trees>=3)document.body.classList.add('restored');
  if(!ended){day++;actions=2;}
  draw();
};
function reset(){
  plots=buttons.map(()=>({growth:null,wet:false,dry:0})); day=0;water=2;actions=2;ended=false;
  document.body.classList.remove('restored');
  $('message').textContent='2일과 5일에 비가 와요. 비가 오면 물통에도 1통이 쌓여요.';
  draw();
}
$('reset').onclick=reset;
reset();
