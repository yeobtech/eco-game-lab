'use strict';
const $ = id => document.getElementById(id);
// Each forecast contains the three stacks' emissions and the downwind stack.
const forecast = [
  { dust: [4, 2, 1], wind: 1 }, { dust: [2, 1, 5], wind: 0 },
  { dust: [2, 3, 2], wind: 2 }, { dust: [1, 5, 3], wind: 0 },
  { dust: [4, 2, 1], wind: 2 }
];
const names = ['서쪽 공장', '중앙 공장', '동쪽 공장'];
let day, exposure, ended, installed, logs;
const stations = names.map((name, i) => {
  const button = document.createElement('button');
  button.onclick = () => {
    if (ended) return;
    if (installed.has(i)) installed.delete(i);
    else if (installed.size < 2) installed.add(i);
    else { $('message').textContent = '두 필터를 모두 사용했어요. 옮길 필터를 먼저 회수하세요.'; return; }
    $('message').textContent = '';
    draw();
  };
  $('stations').append(button);
  return button;
});
function impact(i) {
  return forecast[day].dust[i] * (forecast[day].wind === i ? 2 : 1);
}
function remaining() {
  return names.reduce((sum, _, i) => sum + (installed.has(i) ? 0 : impact(i)), 0);
}
function draw() {
  $('stats').textContent = '관측 '+(day+1)+' / 5일　·　남은 필터 '+(2-installed.size)+'개　·　누적 노출 '+exposure+' / 목표 10 이하';
  stations.forEach((button, i) => {
    const on = installed.has(i);
    button.setAttribute('aria-pressed', on);
    button.disabled = ended;
    button.style.setProperty('--load', Math.min(100, impact(i)*10)+'%');
    button.innerHTML = '<img alt="" src="'+(on?'필터 부품.png':'먼지 구름.png')+'"><strong>'+names[i]+'</strong><small>배출 '+forecast[day].dust[i]+' × '+(forecast[day].wind===i?'2 (마을 방향)':'1')+'</small><span>'+(on?'설치됨 · 영향 0':'노출 +'+impact(i))+'</span><i class="load-meter" aria-hidden="true"></i>';
  });
  $('forecast').textContent = ended ? '관측 종료' : '가동하면 마을 노출 +'+remaining();
  $('advance').disabled = ended;
  $('history').textContent = logs.length ? logs.join('　/　') : '하루 가동을 누르면 첫 기록이 생겨요.';
}
$('advance').onclick = () => {
  if (ended) return;
  const added = remaining();
  exposure += added;
  logs.push((day+1)+'일 +'+added);
  ended = exposure>10 || day===4;
  if (ended) {
    const won = exposure<=10;
    $('message').textContent = won ? '관측 성공! 5일간 마을 노출을 '+exposure+'로 지켰어요.' : '노출 예산을 초과했어요. 마을 방향의 배출량을 두 배로 계산해 다시 배치해 보세요.';
    if (won) document.body.classList.add('restored');
  } else {
    day++;
    $('message').textContent = '어제 노출 +'+added+'. 새 예보를 보고 필터를 옮길 수 있어요.';
  }
  draw();
};
function reset() {
  day=0; exposure=0; ended=false; installed=new Set(); logs=[];
  document.body.classList.remove('restored');
  $('message').textContent='5일 동안 누적 노출을 10 이하로 지키세요.';
  draw();
}
$('reset').onclick=reset;
reset();
