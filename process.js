'use strict';
const guideTopic = window.ECO_TOPICS.find(t => t.id === new URLSearchParams(location.search).get('topic')) || window.ECO_TOPICS[0];
document.getElementById('selected-game-title').textContent = guideTopic.game;
const storyboard = document.getElementById('topic-storyboard');
for (const [role, label] of [['scene','게임 장면'], ['back','해결 전 배경'], ['player','플레이어'], ['clean','해결 후 배경']]) {
  const figure = document.createElement('figure');
  const image = document.createElement('img');
  image.src = exampleImage(guideTopic, role);
  image.alt = guideTopic.assets[role] || guideTopic.action;
  const caption = document.createElement('figcaption');
  const title = document.createElement('strong');
  title.textContent = label;
  caption.append(title, image.alt);
  figure.append(image, caption);
  storyboard.append(figure);
}
storyboard.insertAdjacentHTML('beforeend', objectFigures(guideTopic));
const statusMessage = document.querySelector('#copy-status');
let hideMessage;
function showCopyStatus(message) {
  clearTimeout(hideMessage);
  statusMessage.textContent = message;
  statusMessage.hidden = false;
  hideMessage = setTimeout(() => { statusMessage.hidden = true; }, 3500);
}
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-copy]');
  if (button) window.copyPromptText(document.getElementById(button.dataset.copy), showCopyStatus);
});
