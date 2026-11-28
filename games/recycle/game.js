'use strict';
const $=id=>document.getElementById(id);
const jobs=[
  ['금속 캔','음료가 남아 있어요.','캔',['비우기']],
  ['플라스틱병','빈 병에 필름 라벨이 붙어 있어요.','플라스틱',['라벨 떼기']],
  ['종이 상자','겉면에 포장 테이프가 붙어 있어요.','종이',['테이프 떼기']],
  ['플라스틱병','음료가 남고 라벨도 붙어 있어요.','플라스틱',['비우기','라벨 떼기']],
  ['금속 캔','이미 비우고 헹군 캔이에요.','캔',[]],
  ['종이 상자','깨끗하고 테이프도 없는 상자예요.','종이',[]]
];
let order,index,selected,corrections;
const tools=['비우기','라벨 떼기','테이프 떼기'];
for(const action of tools){
  const b=document.createElement('button');b.textContent=action;b.onclick=()=>{
    if(selected.has(action))selected.delete(action);else selected.add(action);
    draw();
  };
  $('prep').append(b);
}
for(const bin of ['캔','플라스틱','종이']){
  const b=document.createElement('button');b.textContent=bin+' 통';b.onclick=()=>sort(bin);$('bins').append(b);
}
function draw(){
  const finished=index===order.length;
  $('stats').textContent='검수 완료 '+index+' / 6건　·　재작업 '+corrections+'회';
  $('sample').hidden=finished;
  const marks={'비우기':'잔여 음료','라벨 떼기':'필름 라벨','테이프 떼기':'포장 테이프'};
  $('inspection').textContent=finished?'검수 완료':order[index][3].filter(a=>!selected.has(a)).map(a=>marks[a]).join(' · ') || '깨끗함';
  $('item').textContent=finished?'오늘의 검수 완료':order[index][0];
  $('condition').textContent=finished?'여섯 물건이 알맞은 통에 들어갔어요.':order[index][1];
  if(!finished){$('sample').src=order[index][0]+'.png';$('sample').alt=order[index][0];}
  for(const b of $('prep').children){b.disabled=finished;b.setAttribute('aria-pressed',selected.has(b.textContent));}
  for(const b of $('bins').children)b.disabled=finished;
}
function sort(bin){
  const [item,,correct,needed]=order[index];
  const missing=needed.filter(a=>!selected.has(a));
  const excess=[...selected].filter(a=>!needed.includes(a));
  if(missing.length||excess.length||bin!==correct){
    corrections++;
    $('message').textContent=missing.length?'준비가 덜 됐어요. 필요한 작업: '+missing.join(', '):excess.length?'상태를 다시 보세요. 이 물건에는 '+excess.join(', ')+' 작업이 필요 없어요.':item+'의 재질을 확인하고 '+correct+' 통으로 보내세요.';
  }else{
    index++;selected.clear();
    $('message').textContent=item+' 검수 통과 · '+correct+' 통으로 보냈어요.';
    if(index===order.length)document.body.classList.add('restored');
  }
  draw();
}
function reset(){
  order=[...jobs];for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  index=0;corrections=0;selected=new Set();
  document.body.classList.remove('restored');
  $('message').textContent='이미 준비된 물건은 바로 통으로 보내도 돼요.';draw();
}
$('reset').onclick=reset;reset();
