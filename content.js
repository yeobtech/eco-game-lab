// 각 예시는 장면, 게임 에셋, 게임 규칙에 같은 주제를 이어서 사용합니다.
window.ECO_TOPICS = [
  {
    id: "ocean",
    title: "해양 오염",
    game: "바닷속 쓰레기 수거 게임",
    goal: "떠다니는 쓰레기를 수거해 거북이가 헤엄칠 길을 열어요.",
    action: "폐그물을 피해 페트병과 비닐봉지를 수거해요.",
    solution: "일회용품 사용을 줄이고, 해변에 남긴 쓰레기를 되가져와요.",
    scene: {
      problem: "해양 쓰레기",
      place: "얕은 바닷속",
      elements: "초록 바다거북, 비닐봉지, 페트병, 폐그물",
      situation: "떠밀려 온 비닐봉지와 폐그물이 거북이의 길을 막는 모습",
      style: "2D 픽셀아트",
      mood: "탁한 청록빛의 답답한 분위기",
      composition: "가로 16:9, 거북이의 이동 경로가 보이는 옆면 구도"
    },
    assets: {
      back: "탁한 물빛에 햇빛이 흐리게 비치고 해초가 드문 얕은 바다",
      player: "작은 수거 가방을 멘 초록 바다거북",
      items: "수거할 페트병과 비닐봉지, 피해야 하는 폐그물",
      clean: "쓰레기가 사라져 물속으로 햇빛이 들고 해초 사이로 헤엄칠 길이 열린 바다"
    },
    rules: {
      objective: "해양 쓰레기",
      mode: "2D 횡스크롤 게임",
      character: "초록 바다거북",
      control: "방향키 또는 화면의 화살표 버튼",
      score: "수거 대상으로 정한 물체 하나를 모으면 10점을 얻어.",
      fail: "폐그물에 세 번 걸리면 게임이 종료돼.",
      win: "100점을 모으면 바다가 깨끗해지고 거북이가 집으로 돌아가며 승리해."
    }
  },
  {
    id: "air",
    title: "대기 오염",
    game: "도시의 오염물질 제거 게임",
    goal: "공장 굴뚝에서 나오는 먼지를 줄여 도시의 하늘을 되찾아요.",
    action: "정비 로봇을 움직여 필터를 모으고 굴뚝에 설치해요.",
    solution: "공장에서는 먼지를 걸러 내는 장치를 관리하고, 등하교할 때는 걷기나 대중교통을 선택해요.",
    scene: {
      problem: "공장 먼지로 인한 대기 오염",
      place: "공장과 주택이 이웃한 도시",
      elements: "정비 로봇, 연기가 나오는 굴뚝, 필터 부품",
      situation: "굴뚝에서 나온 회색 먼지가 주택가 쪽으로 퍼지는 모습",
      style: "2D 픽셀아트",
      mood: "회색 하늘과 주황색 건물이 대비되는 흐린 분위기",
      composition: "가로 16:9, 굴뚝 세 개가 한눈에 보이는 옆면 구도"
    },
    assets: {
      back: "먼지 낀 하늘 아래 세 공장과 주택이 보이는 도시",
      player: "등에 공구 상자를 단 노란 정비 로봇",
      items: "굴뚝에 설치할 파란 필터 부품, 피해야 하는 검은 먼지 구름",
      clean: "굴뚝에 먼지 필터가 설치되고 멀리 보이는 주택까지 또렷해진 도시"
    },
    rules: {
      objective: "공장 먼지로 인한 대기 오염",
      mode: "아이템 수집 게임",
      character: "노란 정비 로봇",
      control: "방향키 또는 화면의 화살표 버튼",
      score: "필터를 주워 아직 정비하지 않은 굴뚝에 닿으면 자동으로 설치되고 10점을 얻어.",
      fail: "검은 먼지 구름에 세 번 닿으면 게임이 종료돼.",
      win: "굴뚝 세 개에 필터를 한 개씩 설치하면 맑은 하늘이 나타나며 승리해."
    }
  },
  {
    id: "forest",
    title: "산림 파괴",
    game: "나무 심기와 숲 복원 게임",
    goal: "나무가 베어진 자리에 묘목을 심고 돌봐 숲을 복원해요.",
    action: "빈 땅을 선택해 묘목을 심은 뒤 물을 줘요.",
    solution: "종이를 아껴 쓰고, 나무를 심은 뒤에는 지역의 환경에 맞게 계속 돌봐요.",
    scene: {
      problem: "지나친 벌목으로 인한 산림 파괴",
      place: "그루터기만 남은 숲속 공터",
      elements: "숲지기, 그루터기, 묘목, 물뿌리개",
      situation: "나무를 베어 낸 자리에 맨흙과 그루터기만 남은 모습",
      style: "2D 픽셀아트",
      mood: "메마른 갈색 땅과 초록 묘목이 대비되는 분위기",
      composition: "가로 16:9, 심을 땅이 잘 보이는 비스듬한 위쪽 구도"
    },
    assets: {
      back: "그루터기 사이로 묘목을 심을 다섯 칸의 빈 땅이 보이는 공터",
      player: "초록 모자를 쓰고 장화를 신은 숲지기",
      items: "어린 묘목, 파란 물뿌리개, 새로 돋은 작은 나무",
      clean: "그루터기 사이에서 어린 나무와 풀이 자라 초록빛을 되찾은 숲"
    },
    rules: {
      objective: "지나친 벌목으로 인한 산림 파괴",
      mode: "타이쿤 게임",
      character: "초록 모자를 쓴 숲지기",
      control: "마우스나 터치로 땅을 직접 누르기, 또는 Tab으로 칸을 고르고 Enter로 행동하기",
      score: "어느 빈 땅이든 첫 클릭이나 터치 한 번에 바로 묘목을 심어. 같은 땅을 두 번째로 누르면 물을 줘서 나무가 자라고 10점을 얻어. 터치 한 번은 행동 한 번으로만 세어.",
      fail: "60초 안에 나무 다섯 그루를 키우지 못하면 게임이 종료돼.",
      win: "공터 다섯 칸에 나무를 한 그루씩 키우면 푸른 숲이 펼쳐지며 승리해."
    }
  },
  {
    id: "ice",
    title: "지구 온난화",
    game: "녹아가는 빙하 탈출 게임",
    goal: "북극곰을 안전한 얼음판으로 안내하며 온실가스를 줄이는 행동을 찾아요.",
    action: "얼음판을 건너며 두 생활 습관 중 온실가스를 덜 배출하는 쪽을 골라요.",
    solution: "가까운 거리는 걸어가고 빈 교실의 조명을 꺼서 연료와 전기 사용을 줄여요.",
    scene: {
      problem: "지구 온난화로 인한 북극 바다얼음 감소",
      place: "얼음판 사이로 물길이 넓어진 북극 바다",
      elements: "아기 북극곰, 갈라진 바다얼음, 멀리 보이는 빙하",
      situation: "북극곰이 작게 쪼개진 얼음판 끝에서 건너갈 길을 찾는 모습",
      style: "2D 픽셀아트",
      mood: "밝은 얼음색과 짙은 남색 바다가 대비되는 차가운 분위기",
      composition: "가로 16:9, 얼음 사이의 틈과 건너편이 보이는 옆면 구도"
    },
    assets: {
      back: "갈라진 바다얼음과 멀리 보이는 빙하가 있는 북극해",
      player: "둥근 귀와 큰 앞발이 있는 아기 북극곰",
      items: "갈라진 얼음판, 안전한 얼음판, 운동화와 자동차를 나타낸 선택 표지판",
      clean: "북극곰이 쉴 수 있는 넓은 얼음판과 고요한 북극 바다"
    },
    rules: {
      objective: "북극 바다얼음을 줄이는 지구 온난화",
      mode: "퀴즈 게임",
      character: "아기 북극곰",
      control: "왼쪽·오른쪽 방향키 또는 화면의 두 선택 버튼",
      score: "가까운 거리 걷기와 자동차 타기처럼 두 행동을 제시하고, 온실가스를 덜 배출하는 쪽을 고르면 얼음판을 건너며 10점을 얻어.",
      fail: "틀린 선택이 두 번 쌓이면 게임이 종료되고 더 나은 선택과 그 이유를 알려줘.",
      win: "다섯 문제를 맞히면 북극곰이 안전한 얼음판에 도착하며 승리해."
    }
  },
  {
    id: "recycle",
    title: "쓰레기 문제",
    game: "재활용품 분리배출 게임",
    goal: "비우고 헹군 재활용품을 알맞은 통에 넣어요.",
    action: "화면에 나온 물건의 재질을 확인하고 캔·플라스틱·종이 중 맞는 통을 골라요.",
    solution: "물건을 오래 사용하고, 재활용품은 내용물을 비운 뒤 지역의 배출 안내에 맞게 분리해요.",
    scene: {
      problem: "서로 다른 재질이 뒤섞인 쓰레기",
      place: "학교 운동장 옆 분리배출 장소",
      elements: "분리배출 도우미, 금속 캔, 플라스틱병, 종이 상자, 분리수거함",
      situation: "서로 다른 재질의 물건이 한 바구니에 뒤섞여 쌓인 모습",
      style: "2D 픽셀아트",
      mood: "선명한 색의 통이 돋보이는 밝은 낮 분위기",
      composition: "가로 16:9, 세 개의 통과 물건을 한눈에 보는 정면 구도"
    },
    assets: {
      back: "캔·플라스틱·종이 통이 나란히 놓인 학교 운동장 옆 분리배출 장소",
      player: "초록 조끼를 입은 분리배출 도우미",
      items: "내용물이 없는 금속 캔, 라벨을 뗀 투명 플라스틱병, 테이프를 뗀 종이 상자",
      clean: "재활용품이 재질별로 정리되고 통 주변 바닥이 깨끗해진 학교 분리배출 장소"
    },
    rules: {
      objective: "재활용품이 뒤섞이는 쓰레기 문제",
      mode: "분류 게임",
      character: "분리배출 도우미",
      control: "숫자 1·2·3 키 또는 화면의 캔·플라스틱·종이 버튼",
      score: "한 번에 한 물건씩 보여 주고 맞는 통을 고를 때마다 10점을 얻어.",
      fail: "잘못 분류할 때마다 알맞은 통을 알려 주고, 세 번 틀리면 게임이 종료돼.",
      win: "열 개를 바르게 분류하면 정리된 분리배출 장소가 나타나며 승리해."
    }
  },
  {
    id: "river",
    title: "수질 오염",
    game: "물고기가 돌아오는 하천 정화 게임",
    goal: "빗물에 떠밀려 온 쓰레기를 회수해 물고기의 물길을 열어요.",
    action: "청소 보트를 조종해 물고기를 피해 가며 하천 쓰레기를 건져요.",
    solution: "거리의 쓰레기가 빗물받이를 통해 하천에 들어가지 않도록 줍고, 빗물받이에는 쓰레기를 버리지 않아요.",
    scene: {
      problem: "빗물에 실려 온 쓰레기로 인한 하천 오염",
      place: "작은 다리 아래를 흐르는 동네 하천",
      elements: "청소 보트, 민물고기, 떠내려온 컵과 포장지",
      situation: "빗물받이에서 떠밀려 온 쓰레기가 물고기의 물길을 막는 모습",
      style: "2D 픽셀아트",
      mood: "탁한 물빛과 갈대의 초록빛이 섞인 흐린 분위기",
      composition: "가로 16:9, 강둑과 하천의 흐름이 보이는 위쪽 구도"
    },
    assets: {
      back: "탁한 물빛의 동네 하천과 작은 다리, 빗물 배출구",
      player: "앞쪽에 수거망이 달린 작은 청소 보트",
      items: "수거할 빈 컵과 과자 포장지, 보호해야 할 민물고기",
      clean: "쓰레기가 걷혀 갈대 사이로 물고기 떼가 다시 지나갈 수 있는 하천"
    },
    rules: {
      objective: "쓰레기로 인한 하천 오염",
      mode: "아이템 수집 게임",
      character: "수거망이 달린 청소 보트",
      control: "방향키 또는 화면의 화살표 버튼",
      score: "빈 컵이나 포장지를 하나 건져 올릴 때마다 10점을 얻어.",
      fail: "보트가 물고기에 세 번 닿으면 게임이 종료돼.",
      win: "쓰레기 여덟 개를 건져 80점을 모으면 물고기의 길이 열리며 승리해."
    }
  }
];

// 이름, 행동, 결과, 개별 그림. 해양 예시의 세 번째 물체는 확장 활동입니다.
const objectExamples = {
  ocean: [
    ['페트병', '수거하기', '페트병이 사라지고 10점 추가', 'bottle'],
    ['폐그물', '피하기', '닿으면 걸림 1회 증가, 점수 유지', 'net'],
    ['비닐봉지', '수거하기', '비닐봉지가 사라지고 10점 추가', 'bag']
  ],
  air: [['필터 부품', '주워 굴뚝에 설치하기', '설치하면 10점 추가', 'filter'], ['먼지 구름', '피하기', '닿으면 충돌 1회 증가', 'dust']],
  forest: [['묘목', '빈 땅에 심기', '땅에 묘목이 나타남', 'seed'], ['물뿌리개', '심은 땅에 물 주기', '나무가 자라고 10점 추가', 'water']],
  ice: [['갈라진 얼음판', '틀린 답 고르기', '얼음이 갈라지고 오답 1회 증가', 'crack'], ['안전한 얼음판', '온실가스를 덜 배출하는 답 고르기', '건너가며 10점 추가', 'ice']],
  recycle: [['금속 캔', '캔 통 고르기', '맞으면 10점 추가', 'can'], ['플라스틱병', '플라스틱 통 고르기', '맞으면 10점 추가', 'plastic'], ['종이 상자', '종이 통 고르기', '맞으면 10점 추가', 'box']],
  river: [['빈 컵', '건져 올리기', '컵이 사라지고 10점 추가', 'cup'], ['민물고기', '보호하며 피해 가기', '보트가 닿으면 충돌 1회 증가', 'fish'], ['포장지', '건져 올리기', '포장지가 사라지고 10점 추가', 'wrapper']]
};
function objectFigures(topic) {
  return objectExamples[topic.id].map(([name, action, result, art], i) =>
    `<figure><img loading="lazy" src="assets/objects/${art}.png" alt="${name}"><figcaption><strong>${name}</strong> · ${action}<br>${result}${topic.id === 'ocean' && i === 2 ? ' (추가 활동)' : ''}</figcaption></figure>`).join('');
}
// 해양 주제의 기존 파일 경로는 이전 배포본과 동일하게 사용합니다.
function exampleImage(topic, role) {
  if (topic.id === 'ocean' && role === 'back') return 'assets/objects/murky.webp';
  if (role === 'scene') return 'assets/' + topic.id + '.webp';
  const folder = topic.id === 'ocean' ? 'assets/' : 'assets/topics/' + topic.id + '/';
  return folder + role + '.webp';
}

function savedExampleTopic(saved) {
  const explicit = window.ECO_TOPICS.find(topic => topic.id === saved?.topicId);
  if (explicit) return explicit;
  // 이전 워크북은 주제 이름 없이 예시 문장만 저장했습니다.
  const ranked = window.ECO_TOPICS.map(topic => {
    let matches = 0;
    for (const group of ['scene', 'rules', 'assets']) {
      for (const [field, text] of Object.entries(topic[group])) {
        if (field !== 'style' && field !== 'mode' && saved?.[group]?.[field] === text) matches++;
      }
    }
    return { topic, matches };
  }).sort((a,b) => b.matches - a.matches);
  return ranked[0].matches > ranked[1].matches ? ranked[0].topic : window.ECO_TOPICS[0];
}
