'use strict';

{
  const guide = document.querySelector('[data-alpha-guide]');
  const prompt = '체크무늬가 들어간 아래 두 파일은 배경 제거 도구로 배경을 지워줘. 그리고 각각 파일로 넣어줘.';
  const examples = [
    { key: 'bottle', name: '페트병', role: '수거물', detail: '병 둘레' },
    { key: 'net', name: '폐그물', role: '장애물', detail: '그물 둘레와 그물코 사이' }
  ];

  function pictures(after) {
    return examples.map(({ key, name, role, detail }) => {
      const stage = after ? '배경제거' : '원본';
      const url = 'assets/alpha-guide/' + key + (after ? '-after.png' : '-before.png');
      const filename = name + '-' + stage + '.png';
      const alt = after ? detail + '로 바탕색이 보이는 ' + name : '체크무늬가 그림에 들어 있는 ' + name;
      return `<figure><div class="alpha-picture"><img src="${url}" alt="${alt}" width="1376" height="768" loading="lazy"></div>
        <figcaption><strong>${name} · ${role}</strong><a href="${url}" download="${filename}">${filename} 받기 ↓</a></figcaption></figure>`;
    }).join('');
  }

  guide.innerHTML = `<section><h4>1. 체크무늬가 남은 원본 두 장을 첨부해요</h4>
    <p>바다 게임으로 연습하려면 아래 원본 두 장을 받으세요. 내 게임을 만들 때는 배경을 지울 내 물체 그림을 골라요.
    Gemini 입력창에서 <b>＋ → 파일 업로드</b>를 누르고, 보내기 전에 두 그림의 작은 미리보기가 보이는지 확인하세요.</p>
    <div class="alpha-pictures">${pictures(false)}</div></section>
    <section><h4>2. 두 그림과 함께 이 문장을 보내요</h4>
    <pre class="prompt-output" tabindex="0">${prompt}</pre><button type="button" class="btn btn-soft" data-alpha-copy>배경 제거 프롬프트 복사</button>
    <span class="alpha-status" role="status"></span></section>
    <section><h4>3. 결과를 각각 내려받고 바탕색을 바꿔 봐요</h4>
    <p>아래는 같은 원본으로 Gemini에서 받은 결과예요. 바탕색을 바꿔 페트병 둘레와 폐그물의 그물코 사이를 살펴보세요.</p>
    <button type="button" class="btn btn-outline" aria-pressed="false" data-alpha-toggle>어두운 바탕</button>
    <div class="alpha-pictures alpha-results">${pictures(true)}</div>
    <p>Gemini 응답에 같은 그림이 여러 번 나오면 물체별로 한 장씩 저장하세요. 워크북 2단계에서 <b>이미지 선택</b>을 눌러 수거물 칸에는 페트병을, 장애물 칸에는 폐그물을 넣어요. 내 게임에서는 내가 정한 역할에 연결하세요.</p>
    <p>각 칸의 <b>미리보기 어두운 바탕</b>을 눌러 보세요. 물체는 그대로 보이고 여백에 새 바탕색이 보이면 성공이에요. 체크무늬나 흰 사각형이 그대로면 그 파일을 다시 첨부해 배경 제거를 요청하세요.</p></section>`;

  const status = guide.querySelector('[role="status"]');
  guide.querySelector('[data-alpha-copy]').addEventListener('click', () => {
    window.copyPromptText(guide.querySelector('pre'), message => { status.textContent = message; });
  });
  const toggle = guide.querySelector('[data-alpha-toggle]');
  toggle.addEventListener('click', () => {
    const dark = guide.querySelector('.alpha-results').classList.toggle('dark');
    toggle.setAttribute('aria-pressed', String(dark));
  });
}
