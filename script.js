(() => {
  'use strict';

  const topics = window.ECO_TOPICS;
  const key = 'eco-game-lab.v1';
  const gemini = 'https://gemini.google.com/';
  const el = id => document.getElementById(id);
  const icon = (name, size = 18) => window.icon(name, size);
  const escape = value => String(value).replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  const styles = [
    ['실제 사진', 'photo'], ['2D 픽셀아트', 'pixel'], ['3D 게임 그래픽', '3d'],
    ['애니메이션', 'anime'], ['동화책 일러스트', 'story'], ['만화', 'comic'], ['수채화', 'water']
  ];

  const assetTypes = [
    ['back', '게임 배경', '캐릭터가 움직일 무대를 만들어요.', '어떤 장소인가요?', '쓰레기로 오염된 바닷속'],
    ['player', '플레이어 캐릭터', '움직이는 주인공이나 작업을 안내할 인물을 만들어요.', '어떤 인물이 등장하나요?', '수거 가방을 멘 바다거북'],
    ['clean', '환경 문제가 해결된 배경', '플레이어의 행동으로 달라진 모습을 보여 줘요.', '환경이 어떻게 달라졌나요?', '산호와 해초가 보이는 맑은 바다']
  ];
  const checks = [
    '환경 문제의 원인이 잘 드러나는가?', '환경 문제의 해결 방법이 게임에 반영되었는가?',
    '내가 정한 핵심 조작이 작동하는가?', '행동에 따라 자원·경로·판정 등 정해 둔 결과가 달라지는가?',
    '성공 및 실패 조건이 작동하는가?', '이미지와 게임의 분위기가 잘 어울리는가?',
    '친구들이 쉽게 조작할 수 있는가?', '각 물체를 한 번 조작하면 정해 둔 결과만 한 번 일어나는가?'
  ];
  function newObject(name = '', action = '', result = '') {
    return { id: 'obj-' + Array.from(crypto.getRandomValues(new Uint32Array(3)), n => n.toString(16).padStart(8, '0')).join(''), name, action, result };
  }
  const initial = () => ({
    topicId: 'ocean', artworkSlot: 'ocean', legacyImageTopic: 'ocean',
    scene: { problem: '', place: '', elements: '', situation: '', style: '', customStyle: '', mood: '', composition: '' },
    assets: { back: '', player: '', items: '', clean: '' },
    objects: [newObject(), newObject()],
    rules: { objective: '', mode: '', design: '', customMode: '', character: '', control: '', score: '', fail: '', win: '' },
    fix: { issue: '', wish: '' }, checks: checks.map(() => false), gallery: false
  });
  let state = initial();
  const previews = {};
  const imageInfo = {};
  const uploadVersions = {};
  let saveFailed = false;
  let toastTimer;
  const currentTopic = () => topics.find(topic => topic.id === state.topicId);
  const assetImageKey = (type, id = state.artworkSlot) =>
    key + '.image.' + (id === state.legacyImageTopic ? '' : id + '.') + type;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}') || {};
    state.topicId = savedExampleTopic(saved).id;
    state.artworkSlot = topics.some(t => t.id === saved.artworkSlot) ? saved.artworkSlot : state.topicId;
    state.legacyImageTopic = topics.some(t => t.id === saved.legacyImageTopic) ? saved.legacyImageTopic : state.topicId;
    for (const group of ['scene', 'assets', 'rules', 'fix']) {
      for (const field of Object.keys(state[group])) {
        if (typeof saved[group]?.[field] === 'string') state[group][field] = saved[group][field];
      }
    }
    if (state.rules.mode === "직접 입력") state.rules.mode = state.rules.customMode;
    if (Array.isArray(saved.objects)) {
      const seen = new Set();
      state.objects = saved.objects.filter(o => o && /^obj-[a-z0-9-]+$/.test(o.id) &&
        !seen.has(o.id) && seen.add(o.id) && ['name','action','result'].every(k => typeof o[k] === 'string'));
    }
    state.checks = checks.map((_, i) => saved.checks?.[i] === true);
    state.gallery = saved.gallery === true;
  } catch { saveFailed = true; }
  const artworkRoles = () => [...assetTypes.map(([id, label]) => [id, label]),
    ...state.objects.map((o,i) => [o.id, `물체 ${i + 1} · ${o.name.trim() || '이름 미입력'}`])];
  const isObject = type => type.startsWith('obj-');
  function loadTopicImages() {
    for (const [type] of [...artworkRoles(), ['items']]) {
      uploadVersions[type] = (uploadVersions[type] || 0) + 1;
      delete previews[type];
      delete imageInfo[type];
      try {
        const url = localStorage.getItem(assetImageKey(type));
        if (/^data:image\/(?:webp|png|jpeg);base64,/.test(url || '')) previews[type] = url;
        else if (url) {
          const record = JSON.parse(url);
          if (/^data:image\/(?:webp|png|jpeg);base64,/.test(record?.src || '') && typeof record.name === 'string') {
            previews[type] = record.src;
            imageInfo[type] = { name: record.name, transparency: record.transparency || '' };
          }
        }
      } catch { saveFailed = true; }
    }
  }
  loadTopicImages();

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      saveFailed = false;
    } catch {
      saveFailed = true;
    }
    showSaveState();
  }

  function showSaveState() {
    const node = el('saveStatus');
    if (node) node.textContent = saveFailed ? '이 기기에 저장할 수 없어요' : '이 브라우저에 자동 저장';
  }

  function toast(message) {
    const area = el('labToast');
    clearTimeout(toastTimer);
    area.textContent = message;
    area.hidden = false;
    toastTimer = setTimeout(() => { area.hidden = true; }, 3300);
  }

  function button(label, action, symbol, kind = 'soft', value = '') {
    return `<button type="button" class="btn btn-${kind}" data-action="${action}" data-value="${value}">${icon(symbol)}<span>${label}</span></button>`;
  }

  function cardTitle(title, symbol) {
    return `<h3 class="card-title">${icon(symbol, 21)}<span>${title}</span></h3>`;
  }

  function field(group, name, label, hint, wide = false, suggestions = false) {
    const id = group + '-' + name;
    if (group !== 'rules') hint = currentTopic()[group]?.[name] || hint;
    const examples = suggestions ? [...new Set(topics.map(t => t[group][name]))] : [];
    return `<div class="field${wide ? ' field-wide' : ''}"><label for="${id}">${label}</label>
      <input type="text" id="${id}" data-group="${group}" data-field="${name}" value="${escape(state[group][name])}" placeholder="예: ${escape(hint)}"${suggestions ? ` list="${id}-examples"` : ''}>
      ${suggestions ? `<datalist id="${id}-examples">${examples.map(s => `<option value="${escape(s)}"></option>`).join('')}</datalist>` : ''}</div>`;
  }

  function customField(group, name, label, hint, visible) {
    return `<div id="${group}-custom-wrap" class="field-wide" ${visible ? '' : 'hidden'}>${field(group, name, label, hint)}</div>`;
  }

  function stylePicker() {
    const cards = [...styles, ['직접 입력', '']].map(([name, file]) => {
      const picture = file ? `<img data-style-art="style-${file}" src="${exampleImage(currentTopic(), 'style-' + file)}" alt="${currentTopic().game} · ${name}" loading="lazy">` : `<span class="custom-art">${icon('wand-sparkles', 22)}</span>`;
      return `<label class="style-option${state.scene.style === name ? ' is-selected' : ''}">
        <input type="radio" name="scene-style" data-group="scene" data-field="style" value="${name}" ${state.scene.style === name ? 'checked' : ''}>
        ${picture}<span class="style-name">${name}</span></label>`;
    }).join('');
    return `<fieldset class="field field-wide style-field"><legend>그림체</legend><div class="style-options">${cards}</div></fieldset>
      ${customField('scene', 'customStyle', '나만의 그림체', '색종이 콜라주', state.scene.style === '직접 입력')}`;
  }

  const narrow = matchMedia('(max-width: 700px)');
  function reference(title, content) {
    return `<details class="preview-card ref" ${narrow.matches ? '' : 'open'}><summary>${title}</summary>${content}</details>`;
  }
  narrow.addEventListener('change', () => {
    for (const ref of document.querySelectorAll('details.ref')) ref.open = !narrow.matches;
  });
  function sceneReference() {
    return reference('참고할 장면 예시', `<div class="field field-wide"><label for="example-topic">참고할 예시 주제</label><select id="example-topic">${topics.map(t=>`<option value="${t.id}" ${t.id === state.topicId ? 'selected' : ''}>${t.title} · ${t.game}</option>`).join('')}</select></div>      <figure class="topic-scene"><img data-example-scene src="${exampleImage(currentTopic(), 'scene')}" alt="${currentTopic().action}"><figcaption data-example-caption>${currentTopic().game} · 장면 예시</figcaption></figure><p id="reference-sentence"></p>`);
  }
  function renderScene() {
    el('work1').innerHTML = `<div class="editor-grid"><div class="form-card">
      <div class="card-head">${cardTitle('내 장면 직접 쓰기', 'image')}
      <div class="tool-row">${button('예시 불러오기', 'example', 'wand-sparkles')}${button('입력 초기화', 'scene-reset', 'refresh-cw', 'ghost')}</div></div>
      <div class="fields">
      ${field('scene', 'problem', '환경 문제', '해양 쓰레기')}
      ${field('scene', 'place', '장소', '얕은 바닷속')}
      ${field('scene', 'elements', '등장 요소', '거북이, 비닐봉지')}
      ${field('scene', 'situation', '상황', '거북이가 쓰레기에 갇힌 모습')}
      ${stylePicker()}
      ${field('scene', 'mood', '색감과 분위기', '어둡고 탁한 청록빛')}
      ${field('scene', 'composition', '화면 구성', '가로 16:9, 정면 구도')}
      </div><h3 class="own-rules">내 이미지 프롬프트</h3><pre class="prompt-output" id="output-scene" tabindex="0"></pre>
      <div class="tool-row">${button('프롬프트 복사','copy','copy','primary','scene')}<a class="btn btn-outline" href="${gemini}" target="_blank" rel="noopener noreferrer">Gemini 열기</a></div>
      <p class="card-note">Gemini 이미지 생성에 복사한 문장을 붙여 넣고 결과를 저장하세요.</p></div>${sceneReference()}</div>`;
  }

  const alphaRequest = '내려받을 수 있는 RGBA PNG 파일로 내보내줘. 물체 사이와 바깥 여백은 완전히 투명하게(알파 0), 몸체와 밝은 무늬는 원래 색과 불투명도를 유지해줘. 체크무늬·단색 배경·그림자·글자는 그리지 마. 저장한 파일의 투명 픽셀을 검사할 수 있으면 결과를 알려줘. 검사할 수 없으면 “투명도 미확인”, 투명 파일 출력이 불가능하면 그 제한을 알려줘.';

  function assetControls(type, title) {
    return `<div class="tool-row">${button('프롬프트 복사', 'copy', 'copy', 'soft', type)}
      <label class="btn btn-outline upload-label">${icon('upload')} 이미지 선택
      <input class="visually-hidden" type="file" aria-label="${title} 이미지 선택" data-upload="${type}" accept="image/png,image/jpeg,image/webp,image/gif"></label>
      <button type="button" class="btn btn-ghost" id="remove-${type}" data-action="remove-image" data-value="${type}" hidden>내 이미지 해제</button></div>`;
  }
  function preview(type, transparent) {
    return `<img hidden class="asset-image ${transparent ? 'sprite-preview' : ''}" id="asset-img-${type}" alt="내 이미지">
      <p id="asset-file-${type}" class="card-note" hidden></p>
      ${transparent ? `<button hidden class="btn btn-outline" type="button" data-action="preview-background" data-value="${type}" id="preview-bg-${type}" aria-pressed="false">미리보기 어두운 바탕</button>` : ''}`;
  }
  function objectCard(o, i) {
    const fields = [['name','물체 이름', i === 0 ? '빗방울' : '배수관'], ['action','어떤 행동을 하나요?', i === 0 ? '받기' : '클릭해 회전하기'], ['result','그때 무엇이 달라지나요?', i === 0 ? '물통에 1L 추가' : '물길 방향 변경']];
    return `<article class="form-card object-card"><div class="card-head"><h4>내 물체 ${i + 1}</h4>
      ${button('물체 삭제','delete-object','x','ghost',o.id)}</div>
      <div class="fields">${fields.map(([k,label,hint]) => `<div class="field"><label for="${o.id}-${k}">${label}</label>
        <input id="${o.id}-${k}" data-object="${o.id}" data-property="${k}" value="${escape(o[k])}" placeholder="예: ${hint}"></div>`).join('')}</div>
      ${preview(o.id,true)}<pre tabindex="0" class="prompt-output" id="output-${o.id}"></pre>${assetControls(o.id, '물체 ' + (i+1))}</article>`;
  }
  function renderAssets() {
    const assetCards = assetTypes.map(([type, title, purpose, label, hint]) => `
      <article class="asset-card editor-grid"><div class="asset-body"><h3>${title}</h3><p>${purpose}</p>
      ${preview(type,type === 'player')}${field('assets', type, label, hint)}
      <pre tabindex="0" aria-label="${title} 프롬프트" class="prompt-output" id="output-${type}"></pre>
      ${assetControls(type,title)}<p class="card-note">첫 장면을 Gemini에 첨부하면 그림체를 맞출 수 있어요.</p></div>
      ${reference(title + ' 참고 예시', `<img class="asset-image" id="reference-img-${type}" alt=""><p id="reference-text-${type}"></p>`)}</article>`).join('');
    const legacy = state.assets.items || previews.items ? `<details class="form-card"><summary>이전 작품의 물체 모음 확인</summary>
      <p>${escape(state.assets.items)} · ${escape(imageInfo.items?.name || '파일명 미기록')}</p>
      ${previews.items ? `<img class="asset-image" src="${previews.items}" alt="이전 작품의 물체 모음">` : ''}
      <p>기존 그림을 참고해 아래에 물체별 파일을 연결하세요. 게임 제작 문장에는 개별 파일이 들어갑니다.</p></details>` : '';
    const objects = `<section class="object-editor editor-grid"><div><h3>내 게임에 등장할 물체</h3>
      <p>한 칸에 물체 하나를 쓰세요. 프롬프트를 각각 보내고 내려받은 투명 PNG를 같은 칸에 넣으세요.</p>
      ${legacy}${state.objects.map(objectCard).join('')}${button('물체 추가','add-object','plus','outline')}</div>
      ${reference('물체별 행동과 결과 예시','<div id="object-examples" class="object-examples"></div>')}</section>`;
    el('work2').innerHTML = `<p id="duplicate-files" role="status"></p><div class="asset-grid">${assetCards}</div>${objects}<div class="comparison form-card">
      <div class="card-head">${cardTitle('해결 전후 비교', 'image')}</div><div class="compare-grid">
      <figure><img id="compare-back" alt="환경 문제 해결 전" loading="lazy"><figcaption>해결 전 · 문제가 있는 환경</figcaption></figure>
      <figure><img id="compare-clean" alt="환경 문제 해결 후" loading="lazy"><figcaption>해결 후 · 복원된 환경</figcaption></figure></div></div>`;
  }

  // The design question follows the student's genre, independently of the reference topic.
  const genres = [
    ['2D 횡스크롤 게임', /횡스크롤|러너/, '무엇이 자동으로 움직이고, 언제 피하거나 수거하나요?', '누르고 있는 동안의 이동, 물체의 등장 간격과 접촉 직후 반응을 구현해줘.'],
    ['장애물 피하기 게임', /피하기|회피/, '위험이 오기 전에 어떤 신호를 주나요?', '위험 예고와 회피할 시간, 피격 뒤 다시 조작하는 순간을 보여줘.'],
    ['아이템 수집 게임', /수집|수거/, '무엇을 골라 모으고 어디에서 사용하나요?', '수집 대상과 사용처를 구분하고 이미 처리한 물체의 중복 처리를 막아줘.'],
    ['미로 탈출 게임', /미로/, '어떤 갈림길이나 단서가 출구를 찾게 하나요?', '벽과 통로를 구분하고 시작점에서 출구까지 실제로 도달할 수 있게 해줘.'],
    ['경로 계획 퍼즐', /퍼즐|경로|항로/, '어떤 규칙과 제한 안에서 풀이를 시도하고 고칠 수 있나요?', '풀 수 있는 판을 만들고 시도 결과, 막힌 이유와 다시 풀기를 제공해줘.'],
    ['퀴즈 게임', /퀴즈/, '어떤 질문과 그럴듯한 오답을 내고, 답의 이유를 언제 보여주나요?', '선택 전 정답을 숨기고 선택한 뒤 근거를 읽을 시간을 줘.'],
    ['분류 게임', /분류|선별/, '어떤 단서를 보고 분류하며, 틀린 물건은 어떻게 다시 처리하나요?', '서로 헷갈릴 수 있는 사례와 판정 기준을 보여주고 잘못 분류한 이유를 알려줘.'],
    ['배치 시뮬레이션', /배치|시뮬레이션/, '어떤 예측 정보를 보고 한정된 장비를 어디에 배치하나요?', '배치 전 예상 결과와 가동 후 실제 변화를 비교할 수 있게 해줘.'],
    ['자원 경영 게임', /경영|타이쿤/, '무엇이 부족하고 오늘의 선택이 다음 날에 어떤 영향을 주나요?', '자원 보유량과 소모량, 시간이 지나며 달라진 결과를 표시해줘.']
  ];
  const customGenre = ['', null, '이 장르에서 가장 중요한 선택과 그 결과는 무엇인가요?', '학생이 정한 핵심 행동과 그 결과를 직접 시험할 수 있게 해줘.'];
  const playtests = {
    '2D 횡스크롤 게임': '방향키를 계속 누르고 이동해 보세요. 놓으면 멈추는지, 물체 하나에 여러 번 점수가 붙지 않는지 살펴보세요.',
    '장애물 피하기 게임': '위험 예고를 본 뒤 피해 보고, 한 번은 일부러 닿아 회복 시간을 비교하세요.',
    '아이템 수집 게임': '아이템을 줍기 전과 후에 사용처를 방문하고, 한 번 쓴 아이템을 다시 쓸 수 있는지 확인하세요.',
    '미로 탈출 게임': '막다른 길에서 돌아 나와 출구에 도착해 보세요. 벽을 통과하는 곳이 있나요?',
    '경로 계획 퍼즐': '막히는 풀이를 먼저 시험하고 한 수를 고쳐 보세요. 처음부터 끝까지 풀리는 경로가 있나요?',
    '퀴즈 게임': '정답과 오답을 한 번씩 고르세요. 고르기 전 단서가 답을 누설하는지, 고른 뒤 이유를 읽을 수 있는지 보세요.',
    '분류 게임': '같은 재질이지만 상태가 다른 두 물건을 시험하세요. 잘못 보낸 물건의 수정 방법을 알 수 있나요?',
    '배치 시뮬레이션': '같은 조건에서 장비 위치만 바꿔 두 번 가동하세요. 예상과 실제 변화가 일치하나요?',
    '자원 경영 게임': '같은 시작 조건에서 자원을 일찍 쓰거나 아껴 보세요. 며칠 뒤 결과가 어떻게 달라지나요?'
  };
  function genreFor(mode) {
    return genres.find(([, pattern]) => pattern.test(mode)) || customGenre;
  }

  function renderRules() {
    el('work3').innerHTML = `<div class="editor-grid"><div class="form-card"><div class="card-head">${cardTitle('게임 규칙 설계', 'clipboard-list')}</div>
      <div class="fields">${field('rules', 'objective', '게임 목적 · 해결할 문제', '해양 쓰레기')}
      <div class="field"><label for="genre-choice">장르 목록에서 선택</label><select id="genre-choice"><option value="">직접 입력 또는 장르 선택</option>${[...genres.map(([name])=>name), '타이쿤 게임'].map(g=>`<option>${g}</option>`).join('')}</select></div>
      ${field('rules', 'mode', '게임 방식', '협동 퍼즐 게임')}
      ${field('rules', 'design', '장르 설계', '내가 정한 규칙과 결과', true)}
      ${field('rules', 'character', '플레이어 역할', '작품에서 맡을 역할')}${field('rules', 'control', '조작 방법', '방향키 또는 화면의 화살표 버튼')}
      ${field('rules', 'score', '행동하면 무엇이 달라지나요?', '물의 양, 작업 진척 또는 점수 변화', true)}
      ${field('rules', 'fail', '실패 또는 다시 시도할 조건', '준비가 덜 되면 이유를 보고 다시 시도해.', true)}
      ${field('rules', 'win', '성공 조건', '해결할 일을 모두 마치면 복원된 배경을 보여줘.', true)}</div><h3 class="card-title own-rules">내 게임 제작 프롬프트</h3>
      <pre class="prompt-output" id="output-rules" tabindex="0"></pre><div class="tool-row">${button('프롬프트 복사','copy','copy','primary','rules')}<a class="btn btn-outline" href="${gemini}" target="_blank" rel="noopener noreferrer">Gemini 열기</a></div>
      <a class="guide-link" href="#run-guide">그림으로 따라 하기 · 파일 준비부터 게임 실행까지 ↓</a></div>${reference('참고할 게임 규칙 예시', `<figure class="topic-scene"><img data-example-scene alt=""><figcaption data-example-caption></figcaption></figure><p class="prompt-output" id="rules-reference"></p>`)}</div>`;
  }

  function renderGallery() {
    const cards = topics.map(topic => `<article class="idea-card"><img class="idea-image" src="assets/${topic.id}.webp" alt="${topic.game} 장면" loading="lazy">
      <div class="idea-body"><span class="topic-tag">${topic.title} · ${topic.rules.mode}</span><h3>${topic.game}</h3><dl>
      <dt>게임 목표</dt><dd>${topic.goal}</dd><dt>핵심 행동</dt><dd>${topic.action}</dd><dt>실제 해결 방법</dt><dd>${topic.solution}</dd></dl>
      <div class="idea-actions"><a class="btn btn-primary" href="games/${topic.id}/gemini.html" target="_blank" rel="noopener" aria-label="${topic.game} · Gemini 게임 해보기 (새 탭)">${icon('play')}Gemini 게임 해보기</a>
      ${button('이 아이디어로 시작하기', 'topic', 'arrow-up-right', 'outline', topic.id)}</div>
      <a class="guide-link" href="${topic.id === 'ocean' ? '바다게임' : 'games/' + topic.id}/game.html" target="_blank" rel="noopener">기존 수업 예시 게임 열기 ↗</a></div></article>`).join('');
    el('work4').innerHTML = `<div class="gallery-grid">${cards}</div><label class="gallery-check"><input type="checkbox" data-gallery ${state.gallery ? 'checked' : ''}> 아이디어를 살펴봤어요</label>`;
  }

  function renderTest() {
    el('work5').innerHTML = `<div class="editor-grid"><div class="form-card"><div class="card-head">${cardTitle('게임 테스트 체크리스트', 'clipboard-list')}<span id="check-count"></span></div>
      <p class="genre-test" id="genre-test"></p><ul class="checklist">${checks.map((line, i) => `<li><label><input type="checkbox" data-check="${i}" ${state.checks[i] ? 'checked' : ''}><span>${line}</span></label></li>`).join('')}</ul></div>
      <div class="preview-card"><div class="card-head">${cardTitle('게임 수정 요청', 'wand-sparkles')}</div>
      <div class="fields">${field('fix', 'issue', '발견한 문제점', '같은 물건을 두 번 처리할 수 있어요.', true)}
      ${field('fix', 'wish', '원하는 변화', '한 번 처리한 물건은 완료로 표시해 주세요.', true)}</div>
      <pre tabindex="0" aria-label="게임 수정 프롬프트" class="prompt-output" id="output-fix"></pre><div class="tool-row">${button('수정 프롬프트 복사', 'copy', 'copy', 'primary', 'fix')}</div>
      <p class="card-note">게임을 만든 Gemini 대화에 붙여 넣고, 바뀐 게임에서 같은 동작을 다시 시험하세요.</p><a class="guide-link" href="process.html#case">이미지가 뒤섞였을 때의 수정 예시 →</a></div></div>`;
  }

  function particle(text, closed, open) {
    const syllable = text.trim().replace(/[\s\p{P}]+$/gu, '').slice(-1).charCodeAt(0);
    if (syllable < 0xac00 || syllable > 0xd7a3 || Number.isNaN(syllable)) return open;
    const coda = (syllable - 0xac00) % 28;
    if (closed === '으로' && coda === 8) return open;
    return coda ? closed : open;
  }

  function resolved(group, field, custom) {
    const value = state[group][field] === '직접 입력' ? state[group][custom] : state[group][field];
    return value.trim();
  }

  function sentence(text) {
    return /[.!?。！？]$/.test(text) ? text : text + '.';
  }

  function syncPrompts() {
    const s = state.scene, a = state.assets, r = state.rules;
    const ref = currentTopic().scene;
    el('reference-sentence').textContent = `예시 문장 · ${ref.place}에서 ${ref.situation}을 그려줘.`;
    const style = resolved('scene', 'style', 'customStyle');
    const mode = state.rules.mode.trim();
    const [genre, , question, request] = genreFor(mode);
    const picker = el('genre-choice');
    picker.value = [...picker.options].some(option => option.value === mode) ? mode : '';
    el('genre-test').textContent = playtests[genre] || '내가 만든 핵심 규칙을 서로 다른 두 선택으로 시험하고 결과를 비교하세요.';
    document.querySelector('label[for="rules-design"]').textContent = question;
    el('rules-design').placeholder = '내 작품에서 정한 방법을 적어 보세요';
    const val = (text, hint) => text.trim() || '[' + hint + ']';
    const scene = [
      `${val(s.problem, '환경 문제')}${particle(s.problem || '문제', '을', '를')} 표현해줘.`,
      `배경은 ${val(s.place, '장소')}${particle(s.place || '장소', '으로', '로')} 해줘.`,
      `${val(s.elements, '등장 요소')}${particle(s.elements || '요소', '이', '가')} 등장하게 해줘.`,
      `${val(s.situation, '나타낼 상황')}${particle(s.situation || '상황', '을', '를')} 표현해줘.`,
      `${val(style, '그림체')} 스타일로 만들어줘.`,
      `장면의 색과 분위기는 ${val(s.mood, '색감과 분위기')}${particle(s.mood || '분위기', '으로', '로')} 표현해줘.`,
      `화면은 ${val(s.composition, '화면 구성')}${particle(s.composition || '구성', '으로', '로')} 구성해줘.`
    ];
    const groups = new Map();
    for (const [type, label] of artworkRoles()) {
      const name = imageInfo[type]?.name;
      if (!name) continue;
      const id = name.normalize('NFC').toLowerCase();
      if (!groups.has(id)) groups.set(id, { name, labels: [] });
      groups.get(id).labels.push(label);
    }
    const warnings = [...groups.values()].filter(g => g.labels.length > 1).map(g => `파일명 확인 · ${g.name} — ${g.labels.join(' / ')}. 다른 파일이면 이름을 바꾸고 다시 선택하세요.`);
    el('duplicate-files').textContent = warnings.join(' ');
    const rules = [
      ...warnings,
      `${val(r.objective, '환경 문제')}${particle(r.objective || '문제', '을', '를')} 해결하는 게임을 만들어줘.`,
      `${val(mode, '게임 방식')}${particle(mode || '방식', '으로', '로')} 만들어줘.`,
      request,
      ...(r.design.trim() ? [sentence(r.design)] : []),
      `플레이어 역할은 ‘${val(r.character, '맡을 역할')}’이야.`,
      `게임 입력 방법은 ‘${val(r.control, '조작 방법')}’이야.`,
      sentence(val(r.score, '행동에 따라 무엇이 어떻게 변하는지')),
      sentence(val(r.fail, '어떤 조건에서 게임이 종료되는지')),
      sentence(val(r.win, '어떤 조건에서 승리하고 환경이 어떻게 달라지는지')),
      '내가 첨부한 이미지들을 활용해줘.', 'HTML 웹게임으로 만들어줘.',
      '먼저 아래 파일명과 실제 그림을 대조하고 역할표를 보여줘. 역할이 비어 있거나 그림과 맞지 않으면 코드를 쓰기 전에 내게 물어봐. 참고용 첫 장면은 게임에 배치하지 마.',
      ...(['back','clean'].some(id => /\.png$/i.test(imageInfo[id]?.name || '')) ? [
        '배경 PNG의 파일명은 내 컴퓨터에서 직접 선택한 이름이야. 첨부 미리보기에서 JPG로 표시되어도 같은 장면이면 역할이 일치해. 그 차이만으로 재질문하지 말고 아래 역할표의 로컬 파일명과 확장자를 그대로 이미지 경로에 넣어. HTML을 출력하기 전 배경 경로 두 개를 역할표와 글자 단위로 대조해줘.'
      ] : []),
      ...assetTypes.map(([type, title]) => `${title} → ${imageInfo[type]?.name || '[내 파일 미선택 · 새 파일 선택 필요]'}${a[type].trim() ? ' · ' + a[type].trim() : ''}${imageInfo[type]?.transparency ? ' · ' + imageInfo[type].transparency : ''}`),
      ...state.objects.map((o,i) => `물체 ${i+1} · ${val(o.name,'물체 이름')} → ${imageInfo[o.id]?.name || '[내 파일 미선택]'} → 행동: ${val(o.action,'행동')} → 결과: ${val(o.result,'결과')}${imageInfo[o.id]?.transparency ? ' · ' + imageInfo[o.id].transparency : ''}`),
      `게임에 쓸 이미지 ${artworkRoles().length}장 중 ${artworkRoles().filter(([id]) => imageInfo[id]?.name).length}장의 파일명이 연결됐어. 각 물체에는 그 물체의 파일 하나를 연결해줘. 배경에 있는 장식은 충돌 판정에서 제외해줘. 물체마다 지정한 행동을 했을 때 그 결과만 한 번 적용해줘.`,
      '더블클릭(file://)으로 실행할 수 있게 만들어줘. 캐릭터와 아이템은 실제 투명 PNG를 원래 밝기로 그려줘(source-over, globalAlpha=1). 투명도는 실제 픽셀 검사가 가능할 때만 확인됐다고 알려줘. 검사할 수 없으면 미확인으로 표시해줘. 워크북에서 불투명 경고가 나왔거나 그림에 체크무늬가 남으면 교체할 파일과 이유를 알려줘. getImageData로 배경을 지우거나 multiply로 어둡게 합성하지 마. 파일이 없으면 누락된 파일명을 표시해줘.',
      '첨부한 이미지의 원래 파일명을 그대로 사용하고 game.html과 같은 폴더에서 불러오게 해줘.',
      'CSS와 JavaScript를 game.html 안에 넣고, 완성된 HTML 전체를 코드 블록 하나로 보여줘.'
    ];
    const issue = state.fix.issue.trim(), wish = state.fix.wish.trim();
    const outputs = {
      scene: scene.join('\n'), rules: rules.join('\n'),
      back: `기존 그림체를 유지하고, 캐릭터가 없는 ${val(a.back, '장소')} 장소의 풍경만 만들어줘. 플레이어와 조작·수거·충돌할 물체는 빼고 빛과 주변 환경으로 문제를 보여줘. 가로 16:9 비율로 제작해줘.`,
      player: `게임에서 플레이어 역할을 나타낼 ${val(a.player, '캐릭터')}${particle(a.player || '캐릭터', '을', '를')} 한 개만 만들어줘. 기존 그림체를 유지하고 몸 전체가 보이게 해줘. ${alphaRequest}`,
      clean: `기존 배경의 구도와 그림체를 유지하면서 환경 문제가 해결된 깨끗한 모습을 만들어줘. ${val(a.clean, '해결 후의 모습')}${particle(a.clean || '모습', '을', '를')} 보여줘. 조작할 캐릭터와 게임 물체는 넣지 마.`,
      fix: `현재 게임에서 다음 문제를 발견했어.\n${val(issue, '문제점')}\n다음 내용을 반영해서 수정해줘.\n${val(wish, '원하는 방향')}\n기존에 정상적으로 작동하는 기능은 유지해줘.`
    };
    for (const o of state.objects) {
      outputs[o.id] = `게임용 물체 ‘${val(o.name,'물체 이름')}’ 한 개만 그려줘. 게임에서 할 행동은 ‘${val(o.action,'행동')}’, 결과는 ‘${val(o.result,'결과')}’야. 행동이나 결과를 글자나 다른 물체로 그리지 말고 이 물체만 한 파일에 담아줘. 첫 장면과 그림체를 맞춰줘. ${alphaRequest}`;
    }
    for (const [id, text] of Object.entries(outputs)) el('output-' + id).textContent = text;
  }

  function syncProgress() {
    const s = state.scene, r = state.rules;
    const complete = values => values.filter(value => typeof value === 'string' ? value.trim() : value).length / values.length;
    const progress = [
      complete([s.problem, s.place, s.elements, s.situation, resolved('scene', 'style', 'customStyle'), s.mood, s.composition]),
      complete([...assetTypes.map(([id]) => state.assets[id]), ...state.objects.flatMap(o => [o.name,o.action,o.result])]),
      complete([r.objective, state.rules.mode.trim(), r.character, r.control, r.score, r.fail, r.win]),
      Number(state.gallery), complete(state.checks)
    ];
    const percent = Math.round(progress.reduce((total, stage) => total + stage, 0) * 100 / progress.length);
    const value = el('progressValue'), bar = el('progressBar');
    if (value) value.textContent = percent + '%';
    if (bar) {
      bar.style.width = percent + '%';
      const meter = bar.closest('[role="progressbar"]');
      if (meter) meter.setAttribute('aria-valuenow', percent);
    }
    progress.forEach((fraction, i) => {
      const number = Math.round(fraction * 100);
      const section = el('step' + (i + 1));
      if (section) section.dataset.percent = String(number);
      document.querySelectorAll(`[data-step-progress="${i + 1}"]`).forEach(node => { node.textContent = number + '%'; });
    });
    el('check-count').textContent = state.checks.filter(Boolean).length + ' / ' + checks.length;
  }

  function render() {
    renderScene();
    renderAssets();
    renderRules();
    renderGallery();
    renderTest();
    refreshExampleArt();
    syncPrompts();
    syncProgress();
    showSaveState();
  }

  function syncImage(type) {
    const hasImage = Boolean(previews[type]);
    const img = el('asset-img-' + type);
    if (!img) return;
    const src = previews[type] || (isObject(type) ? '' : exampleImage(currentTopic(), type));
    img.hidden = !hasImage;
    if (src) img.src = src;
    else img.removeAttribute('src');
    const reference = el("reference-img-" + type);
    if (reference) {
      reference.src = exampleImage(currentTopic(), type);
      reference.alt = currentTopic().assets[type];
      el("reference-text-" + type).textContent = reference.alt;
    }
    img.alt = (artworkRoles().find(([id]) => id === type)?.[1] || '') + ' · 내 이미지';
    img.classList.toggle('uploaded', hasImage);
    const info = el('asset-file-' + type);
    const backgroundButton = el('preview-bg-' + type);
    if (backgroundButton) backgroundButton.hidden = !hasImage;
    info.hidden = !hasImage;
    info.textContent = imageInfo[type]
      ? [imageInfo[type].name, imageInfo[type].transparency].filter(Boolean).join(' · ')
      : '파일명을 기록하려면 원본을 다시 선택하세요.';
    el('remove-' + type).hidden = !hasImage;
    const comparison = el('compare-' + type);
    if (comparison) { comparison.src = src; comparison.alt = img.alt;
      comparison.nextElementSibling.textContent = (type === 'back' ? '해결 전 · ' : '해결 후 · ') + (hasImage ? '내 이미지 · ' + (imageInfo[type]?.name || '파일명 미기록') : '참고 예시 · 내 파일 미선택'); }
  }

  function refreshExampleArt() {
    const topic = currentTopic();
    el('example-topic').value = topic.id;
    const examples = objectExamples[topic.id];
    el('rules-reference').textContent = [topic.rules.mode, topic.rules.character, topic.rules.control, topic.rules.design,
      ...(topic.id === 'ocean' ? examples.slice(0,2) : examples).map(([name, action, result]) => `${name} → ${action} → ${result}`),
      topic.rules.score, topic.rules.fail, topic.rules.win].join('\n');
    for (const img of document.querySelectorAll('[data-example-scene]')) {
      img.src = exampleImage(topic, 'scene');
      img.alt = topic.action;
    }
    for (const caption of document.querySelectorAll('[data-example-caption]')) caption.textContent = topic.game + ' · 장면 예시';
    for (const img of document.querySelectorAll('[data-style-art]')) {
      img.src = exampleImage(topic, img.dataset.styleArt);
      img.alt = topic.game + ' · ' + img.closest('label').querySelector('input').value;
    }
    for (const input of document.querySelectorAll('input[data-group][data-field]')) {
      if (input.dataset.group === 'rules') continue;
      const hint = topic[input.dataset.group]?.[input.dataset.field];
      if (hint) input.placeholder = '예: ' + hint;
    }
    const hero = document.querySelector('.game-screen img');
    hero.src = topic.id === 'ocean' ? 'assets/hero.webp' : exampleImage(topic,'scene');
    hero.alt = topic.action;
    el('hero-game-name').textContent = topic.game;
    el('object-examples').innerHTML = objectFigures(topic) + (topic.id === 'ocean' ? '<a class="guide-link" target="_blank" rel="noopener" href="바다게임/game.html">거북이를 움직여 두 결과 비교하기 ↗</a>' : '');
    for (const [type] of artworkRoles()) syncImage(type);
    for (const link of document.querySelectorAll('a[href^="process.html"]')) {
      const url = new URL(link.href);
      if (topic.id === 'ocean') url.searchParams.delete('topic');
      else url.searchParams.set('topic', topic.id);
      link.href = 'process.html' + url.search + url.hash;
    }
  }

  function setTopic(id) {
    if (id === state.topicId) return;
    state.topicId = id;
  }

  function selectExampleTopic(id) {
    setTopic(id);
    refreshExampleArt();
    syncPrompts();
    save();
  }

  function clearImage(type) {
    uploadVersions[type] = (uploadVersions[type] || 0) + 1;
    delete previews[type];
    delete imageInfo[type];
    try { localStorage.removeItem(assetImageKey(type)); }
    catch { saveFailed = true; }
    syncImage(type);
    syncPrompts();
  }

  async function upload(input) {
    const file = input.files[0];
    if (!file) return;
    const type = input.dataset.upload;
    input.value = '';
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)) {
      toast('PNG, JPG, WebP 또는 GIF 이미지를 선택하세요.');
      return;
    }
    const version = uploadVersions[type] = (uploadVersions[type] || 0) + 1;
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
        image.src = url;
      });
      if (uploadVersions[type] !== version) return;
      const ratio = Math.min(1, 960 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      let transparency = '';
      if (type === 'player' || isObject(type)) {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let clearPixels = 0;
        let visiblePixels = 0;
        for (let i = 3; i < pixels.length; i += 4) {
          if (pixels[i] === 0) clearPixels++;
          else visiblePixels++;
        }
        transparency = !visiblePixels ? '미리보기 전체가 투명해요. 물체가 보이는 파일로 교체하세요.'
          : clearPixels ? '미리보기에서 투명 픽셀 확인 · 바탕색을 바꿔 물체 주변에 격자가 남는지 확인하세요.'
          : '미리보기에 완전히 투명한 픽셀이 없어요. 배경을 제거한 PNG로 교체하세요.';
      }
      imageInfo[type] = { name: file.name, transparency };
      previews[type] = canvas.toDataURL('image/webp', .78);
      syncImage(type);
      syncPrompts();
      try {
        localStorage.setItem(assetImageKey(type), JSON.stringify({ src: previews[type], ...imageInfo[type] }));
        toast('이미지 미리보기를 이 기기에 저장했어요.');
      } catch {
        toast('이미지를 표시했어요. 저장 공간이 부족해 새로 열면 이전 상태가 보일 수 있어요.');
      }
    } catch {
      if (uploadVersions[type] === version) toast('이미지를 읽지 못했어요. 다른 파일을 선택하세요.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  const hasText = group => Object.values(group).some(value => value.trim());
  function applyTopic(topic) {
    const hasFiles = Object.keys(previews).length > 0;
    if ((hasFiles || state.objects.some(o => o.name || o.action || o.result) || [state.scene, state.assets, state.rules].some(hasText)) &&
        !confirm('1~3단계를 선택한 예시로 채울까요? 기존 파일 연결을 해제합니다. 적용 후에는 새 파일을 선택하세요.')) return;
    for (const [type] of [...artworkRoles(), ['items']]) clearImage(type);
    const blank = initial();
    setTopic(topic.id);
    state.scene = { ...blank.scene, ...topic.scene };
    state.assets = { ...blank.assets, ...topic.assets };
    state.assets.items = '';
    const examples = objectExamples[topic.id];
    state.objects = (topic.id === 'ocean' ? examples.slice(0,2) : examples).map(([name,action,result]) => newObject(name,action,result));
    state.rules = { ...blank.rules, ...topic.rules };
    state.gallery = true;
    save();
    render();
    location.hash = 'step1';
    el('step1').scrollIntoView();
    el('scene-problem').focus({ preventScroll: true });
    toast('예시를 적용했어요. 2단계에서 새 파일을 선택하세요.');
  }

  function resetAll() {
    if (!confirm('작성한 내용, 선택한 이미지, 체크리스트를 이 기기에서 모두 지울까요?')) return;
    try {
      for (const type of Object.keys(uploadVersions)) uploadVersions[type]++;
      for (const k of Object.keys(localStorage)) if (k.startsWith(key + '.image.')) localStorage.removeItem(k);
      for (const k of Object.keys(previews)) { delete previews[k]; delete imageInfo[k]; }
    } catch { saveFailed = true; }
    state = initial();
    loadTopicImages();
    save();
    render();
    toast('모든 학습 내용을 초기화했어요.');
  }

  function onInput(event) {
    const target = event.target;
    const { group, field: name, check } = target.dataset;
    if (target.dataset.object) {
      const object = state.objects.find(o => o.id === target.dataset.object);
      object[target.dataset.property] = target.value;
    } else if (group && name) {
      state[group][name] = target.value;
      if (name === 'style') {
        el(group + '-custom-wrap').hidden = target.value !== '직접 입력';
        if (name === 'style') {
          document.querySelectorAll('.style-option').forEach(label =>
            label.classList.toggle('is-selected', label.querySelector('input').checked));
        }
      }
    } else if (check !== undefined) {
      state.checks[Number(check)] = target.checked;
    } else if ('gallery' in target.dataset) {
      state.gallery = target.checked;
    } else return;
    syncPrompts();
    syncProgress();
    save();
  }

  document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="labToast" role="status" aria-live="polite" hidden></div>');
  document.addEventListener('input', onInput);
  document.addEventListener('change', event => {
    if (event.target.id === 'genre-choice') {
      if (event.target.value) { el('rules-mode').value = event.target.value; el('rules-mode').dispatchEvent(new Event('input', { bubbles: true })); }
      el('rules-mode').focus();
    }
    if (event.target.id === 'example-topic') selectExampleTopic(event.target.value);
    if (event.target.matches('input[data-upload]')) upload(event.target);
  });
  document.addEventListener('click', event => {
    const source = event.target.closest('[data-action],#resetAll');
    if (!source) return;
    if (source.id === 'resetAll') { resetAll(); return; }
    const { action, value } = source.dataset;
    if (action === 'add-object' || action === 'delete-object') {
      const o = state.objects.find(o => o.id === value);
      if (action === 'delete-object') {
        if ((o.name || o.action || o.result || previews[value]) && !confirm('이 물체의 설명과 파일 연결을 지울까요?')) return;
        clearImage(value);
        state.objects = state.objects.filter(o => o.id !== value);
      } else state.objects.push(newObject());
      renderAssets(); refreshExampleArt(); syncPrompts(); syncProgress(); save();
      (action === 'add-object' ? el(state.objects.at(-1).id + '-name') : document.querySelector('[data-action="add-object"]')).focus();
      return;
    }
    if (action === 'preview-background') {
      const dark = source.getAttribute('aria-pressed') !== 'true';
      source.setAttribute('aria-pressed', String(dark));
      el('asset-img-' + value).classList.toggle('dark-mat', dark);
      return;
    }
    if (action === 'copy') { window.copyPromptText(el('output-' + value), toast); return; }
    if (action === 'topic') { applyTopic(topics.find(topic => topic.id === value)); return; }
    if (action === 'remove-image') { clearImage(value); toast('기본 예시 이미지로 돌렸어요.'); return; }
    if (action !== 'example' && action !== 'scene-reset') return;
    const message = action === 'example' ? `현재 장면 설명을 ${currentTopic().title} 예시로 바꿀까요?` : '1단계의 장면 설명을 지울까요?';
    if (hasText(state.scene) && !confirm(message)) return;
    state.scene = initial().scene;
    if (action === 'example') Object.assign(state.scene, currentTopic().scene);
    renderScene();
    document.querySelector(`#work1 [data-action="${action}"]`).focus({ preventScroll: true });
    syncPrompts();
    syncProgress();
    save();
    toast(action === 'example' ? currentTopic().title + ' 장면 예시를 불러왔어요.' : '1단계 입력을 초기화했어요.');
  });
  render();
})();
