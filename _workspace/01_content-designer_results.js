/**
 * _workspace/01_content-designer_results.js
 * 설계 산출물 — 점심 처방전 results 배열 최종본 (2026-07-26)
 *
 * js/data.js의 results[] 전체를 이 배열로 교체하면 됨.
 * 병합 전 validator (validate-build 스킬) 통과 필수.
 *
 * ── DIFF 요약 ────────────────────────────────────────────────────
 *
 * [정식 승격]
 *   kimchijjigae: fallback: true 해제 → tags: ['mild','tired','normal']
 *   배치 근거: mild+tired 그룹의 normal 예산 경로 담당.
 *   "맵지도 기름지지도 않은 평범한 날, 통장도 극단적이지 않음 = 한국인 평균값" 컨셉.
 *   카피 전면 재작성: 기존 "모르겠으면 김치찌개" 범용 → "평범한 날의 디폴트값" 전용 메시지.
 *
 * [신규 추가 — 편의점 ×2]
 *   cvs-dosirak: tags: ['greasy','tired','normal']
 *     배치 근거: greasy+tired 그룹의 normal 예산 경로 담당.
 *     "기름진 것 당기는데 피곤해서 나가기 귀찮고 쿠폰 있는 날" 컨셉.
 *   cvs-ramen: tags: ['spicy','survive','broke']
 *     배치 근거: spicy+survive 그룹의 broke 예산 경로 담당.
 *     "버티는데 지갑까지 비었고 매운 것 당기면 편의점 컵라면" 컨셉.
 *
 * [새 fallback]
 *   chikin: tags: [], fallback: true
 *   id: 'kimchijjigae' 해제, id: 'chikin' 신규.
 *   "치킨은 호불호·취향·예산 불문 범용" 밈 에너지 사용.
 *
 * [기존 항목 태그 미세조정 — 3개, 이유 포함]
 *   pyeongnaengmyeon: ['mild','tired','broke','normal'] → ['mild','tired','broke']
 *     이유: normal 슬롯을 kimchijjigae에 양도. 평냉(broke) vs 김치찌개(normal) 분리가 자연스러움.
 *   budae-jjigae: ['greasy','tired','broke','normal'] → ['greasy','tired','broke']
 *     이유: normal 슬롯을 cvs-dosirak에 양도. "지갑 얇은 날 부대찌개(broke) vs 쿠폰 있는 날 편의점 도시락(normal)" 분리.
 *   malatang: ['spicy','survive','rich','broke'] → ['spicy','survive','rich']
 *     이유: broke 슬롯을 cvs-ramen에 양도. "여유 있는 날 마라탕(rich) vs 텅장에 버티는 날 컵라면(broke)" 분리.
 *
 * ── 27경로 매핑 표 ─────────────────────────────────────────────
 *   mild  + tired   + broke  → pyeongnaengmyeon
 *   mild  + tired   + normal → kimchijjigae        ★ 승격
 *   mild  + tired   + rich   → soondubu-jjigae
 *   mild  + angry   + broke  → bibimbap
 *   mild  + angry   + normal → oil-pasta
 *   mild  + angry   + rich   → oil-pasta
 *   mild  + survive + broke  → janchi-guksu
 *   mild  + survive + normal → janchi-guksu
 *   mild  + survive + rich   → salad
 *   spicy + tired   + broke  → maeun-ramyeon
 *   spicy + tired   + normal → maeun-ramyeon
 *   spicy + tired   + rich   → jjamppong
 *   spicy + angry   + broke  → tteokbokki
 *   spicy + angry   + normal → tteokbokki
 *   spicy + angry   + rich   → maeun-galbijjim
 *   spicy + survive + broke  → cvs-ramen           ★ 신규
 *   spicy + survive + normal → jeyuk-bokkeum
 *   spicy + survive + rich   → malatang
 *   greasy + tired  + broke  → budae-jjigae
 *   greasy + tired  + normal → cvs-dosirak         ★ 신규
 *   greasy + tired  + rich   → ramen
 *   greasy + angry  + broke  → gopchang
 *   greasy + angry  + normal → samgyeopsal
 *   greasy + angry  + rich   → gopchang
 *   greasy + survive + broke → wang-donkatsu
 *   greasy + survive + normal→ wang-donkatsu
 *   greasy + survive + rich  → cheese-donkatsu
 *
 * ── 경로별 결과 사용 횟수 ─────────────────────────────────────
 *   1경로: pyeongnaengmyeon, kimchijjigae, soondubu-jjigae, bibimbap, salad,
 *          jjamppong, maeun-galbijjim, cvs-ramen, jeyuk-bokkeum, malatang,
 *          budae-jjigae, cvs-dosirak, ramen, samgyeopsal, cheese-donkatsu (15개)
 *   2경로: oil-pasta, janchi-guksu, maeun-ramyeon, tteokbokki, gopchang, wang-donkatsu (6개)
 *   합계: 15×1 + 6×2 = 27경로, fallback 0, 동점 0
 */

export const results = [
  // ── 기존 (태그 조정 포함) ──────────────────────────────────────

  {
    id: 'pyeongnaengmyeon',
    tags: ['mild', 'tired', 'broke'],   // 변경: 'normal' 제거 → kimchijjigae에 양도
    emoji: '🍜',
    barcode: '5 9 5 9 · 0 0 0 1 · 1 2 3 0',
    menu: '평양냉면',
    message: '첫 입엔 무슨 맛인가 싶다가 결국 완냉하는 게 인생임. 자극 없는 게 제일 사치인 거, 오늘 알게 될 거임.',
    dosage: '면치기 금지, 천천히 음미',
    sideEffect: '"이게 맛있나?" 3분 후 중독',
    combo: '수육 한 점 (선택)',
    share: '결정장애로 30분 날리다 평양냉면 처방받음 🍜 슴슴한 게 어른의 맛이라며? #점심처방전 #평양냉면 #결정장애_치료완료',
  },
  {
    id: 'maeun-galbijjim',
    tags: ['spicy', 'angry', 'rich'],
    emoji: '🍖',
    barcode: '2 9 2 9 · 0 0 0 0 · 1 9 1 9',
    menu: '매운 갈비찜',
    message: '오늘 세상이 너한테 한 짓, 갈비 뜯으면서 다 갚아줄 거잖아. 단 내일 아침 화장실에서 2차 결전이 기다리고 있음.',
    dosage: '밥 두 공기 필수, 우유 대기',
    sideEffect: '내일 아침 2차 매운맛',
    combo: '아이스 음료 1.5L',
    share: '빡친 날엔 매운 갈비찜 처방 🌶️🔥 세상아 덤벼라 (입은 이미 항복함) #점심처방전 #매운갈비찜 #스트레스_혀로_해소',
  },
  {
    id: 'cheese-donkatsu',
    tags: ['greasy', 'survive', 'rich'],
    emoji: '🧀',
    barcode: '0 1 0 1 · 9 9 9 9 · 0 0 0 0',
    menu: '치즈 돈까스',
    message: '치즈 늘어나는 그 순간만큼은 버티는 게 보람 있음. 다이어트는 내일의 네가 알아서 함.',
    dosage: '치즈 늘어날 때 사진 필수',
    sideEffect: '오후 3시 식곤증 + 죄책감',
    combo: '제로콜라 (양심)',
    share: '버티는 중엔 치즈 돈까스 처방받음 🧀 다이어트는 내일의 내가 함 #점심처방전 #치즈돈까스 #느끼함이_답이다',
  },
  {
    id: 'tteokbokki',
    tags: ['spicy', 'angry', 'broke', 'normal'],
    emoji: '🌶️',
    barcode: '0 0 0 0 · 1 2 3 0 · 2 9 2 9',
    menu: '떡볶이',
    message: '통장은 바닥이고 속은 타들어가는 날, 그 감정 그대로 떡볶이집 가면 됨. 어묵 꼬치까지 얹으면 인생도 조금 나아지는 기분.',
    dosage: '국물 마지막 한 방울까지',
    sideEffect: '한 접시론 부족함 (치명적)',
    combo: '순대 or 튀김 1개',
    share: '지갑도 비고 속도 타는 날 떡볶이 처방받음 🌶️ 국물까지 마셔야 처방 완료 #점심처방전 #떡볶이 #통장이_문제가아니라_배가_문제',
  },
  {
    id: 'soondubu-jjigae',
    tags: ['mild', 'tired', 'rich'],
    emoji: '🥣',
    barcode: '1 2 3 0 · 5 9 5 9 · 0 0 0 0',
    menu: '순두부찌개',
    message: '번아웃엔 뜨끈한 뚝배기 앞에서 10분 멍 때리는 게 최고임. 두부처럼 스르르 넘어가다 보면 오늘 하루도 그냥 흘러감.',
    dosage: '뚝배기 식기 전에 섭취',
    sideEffect: '나른해서 오후 집중력 0',
    combo: '공깃밥 + 계란',
    share: '번아웃에 순두부찌개 처방받음 🥣 부드럽게 스르르 넘어가는 게 답이었음 #점심처방전 #순두부찌개 #번아웃엔_부드러운게_최고',
  },
  {
    id: 'jeyuk-bokkeum',
    tags: ['spicy', 'survive', 'normal'],
    emoji: '🥩',
    barcode: '2 5 2 5 · 1 2 3 0 · 0 0 0 1',
    menu: '제육볶음',
    message: '꾸역꾸역 버티는 몸에 고추장 제육 한 판 비벼 넣으면 오후 연료 충전됨. 밥이 자꾸 들어가는 게 이 메뉴의 유일한 단점.',
    dosage: '밥 비벼 먹기 (국룰)',
    sideEffect: '한 공기 추가 100% 확률',
    combo: '된장국 or 미소된장',
    share: '꾸역꾸역 버티는 날 제육볶음 처방받음 🥩 고추장 한 스푼이 오후 연료임 #점심처방전 #제육볶음 #생존식단',
  },
  {
    id: 'samgyeopsal',
    tags: ['greasy', 'angry', 'normal'],
    emoji: '🥓',
    barcode: '3 3 3 3 · 9 2 9 2 · 1 8 0 0',
    menu: '삼겹살',
    message: '불판 앞에서 쌈 싸다 보면 빡침이 어디 갔는지 모르게 됨. 직장 빡침은 회식 아닌 낮삼겹으로 푸는 거 아는 사람만 앎.',
    dosage: '불판 직화 굽기, 뒤집기 1회',
    sideEffect: '오후 내내 삼겹살 냄새',
    combo: '된장찌개 + 소주 (주의)',
    share: '빡친 날 삼겹살 처방받음 🥓 쌈장 올리면 세상이 용서됨 #점심처방전 #삼겹살 #낮삼겹은_치료제',
  },
  {
    id: 'salad',
    tags: ['mild', 'survive', 'rich'],
    emoji: '🥗',
    barcode: '1 0 0 4 · 0 0 0 0 · 0 1 0 1',
    menu: '샐러드',
    message: '오늘만큼은 진짜 어른인 척 해볼 수 있음. 드레싱은 반드시 따로 달라고 해라, 그게 샐러드 먹는 사람의 기본 자존심임.',
    dosage: '드레싱 뿌리지 말고 찍어 먹기',
    sideEffect: '2시간 후 또 배고픔 (치명적)',
    combo: '닭가슴살 or 계란 추가',
    share: '오늘만큼은 건강하게 샐러드 처방받음 🥗 드레싱은 따로 주세요 #점심처방전 #샐러드 #어른인척_프로젝트',
  },
  {
    id: 'budae-jjigae',
    tags: ['greasy', 'tired', 'broke'],   // 변경: 'normal' 제거 → cvs-dosirak에 양도
    emoji: '🍲',
    barcode: '0 6 2 5 · 1 9 4 5 · 2 0 2 5',
    menu: '부대찌개',
    message: '햄이랑 소시지랑 라면사리가 한 냄비에 다 들어가는 게 말이 됨? 냄비 바닥까지 긁어야 이 메뉴 제대로 먹은 거임.',
    dosage: '라면사리 추가는 필수',
    sideEffect: '나트륨 폭탄 (내일 얼굴)',
    combo: '공깃밥 + 김치',
    share: '지갑 얇은 날 부대찌개 처방받음 🍲 가성비 최강, 냄비 바닥까지 긁어야 진짜 #점심처방전 #부대찌개 #가성비_왕',
  },
  {
    id: 'bibimbap',
    tags: ['mild', 'angry', 'broke'],
    emoji: '🍚',
    barcode: '8 2 8 2 · 0 0 0 0 · 1 2 3 0',
    menu: '비빔밥',
    message: '빡쳤는데 슴슴한 게 당기는 거, 그게 진짜 지쳤다는 신호임. 고추장 넣고 빡침까지 있는 힘껏 비벼버려.',
    dosage: '밑에서부터 세게 비비기',
    sideEffect: '비빈 후 왜 화났는지 기억 안 남',
    combo: '달걀 프라이 (위에 올리기)',
    share: '빡치고 지갑도 비었을 때 비빔밥 처방받음 🥗 고추장이랑 빡침 같이 비볐더니 해결됨 #점심처방전 #비빔밥 #빡침은_비비면_해결',
  },
  {
    id: 'ramen',
    tags: ['greasy', 'tired', 'rich'],
    emoji: '🍥',
    barcode: '1 8 0 0 · 9 9 9 9 · 0 0 0 0',
    menu: '라멘',
    message: '차슈 올린 진국 한 숟가락이 링거보다 나음. 건강은 주말에 챙기고 오늘은 그냥 들이켜.',
    dosage: '면 먼저, 차슈는 마지막에',
    sideEffect: '나트륨 과다, 내일 붓기 보장',
    combo: '반숙란 추가 (필수)',
    share: '번아웃에 라멘 처방받음 🍜 차슈 올린 진국이 링거보다 나음 #점심처방전 #라멘 #피곤할땐_진국한그릇',
  },
  {
    id: 'malatang',
    tags: ['spicy', 'survive', 'rich'],   // 변경: 'broke' 제거 → cvs-ramen에 양도
    emoji: '🫕',
    barcode: '1 2 1 2 · 0 0 0 0 · 9 9 9 9',
    menu: '마라탕',
    message: '먹고 싶은 거 다 집어넣는 게 마라탕의 본질임. 마라 향 한 번 훅 들어가면 버티던 몸에 정신이 번쩍 남.',
    dosage: '마라도 3~4단계 (겁쟁이 아니면)',
    sideEffect: '입술 얼얼 24시간 지속',
    combo: '탕후루 or 흑당 버블티',
    share: '버티다 지쳐서 마라탕 처방받음 🌶️✨ 먹고 싶은 거 다 넣으면 인생이 조금 나아짐 #점심처방전 #마라탕 #버티는중엔_마라가_답',
  },
  {
    id: 'oil-pasta',
    tags: ['mild', 'angry', 'normal', 'rich'],
    emoji: '🍝',
    barcode: '4 4 0 0 · 2 9 2 9 · 1 2 3 0',
    menu: '오일파스타',
    message: '빡쳤는데 뭘 씹어 넘기기도 귀찮은 날엔 슴슴한 오일파스타가 답임. 마늘 향 훅 올라오면 빡침도 살짝 눌러짐.',
    dosage: '면 다 감아서 한입에 흡입',
    sideEffect: '마늘 냄새 오후 내내 동료 눈치',
    combo: '식전빵 or 스프 (있으면)',
    share: '빡친 날 조용히 오일파스타 처방받음 🍝 마늘향으로 화 눌러봄 #점심처방전 #오일파스타 #빡침은_마늘로_누른다',
  },
  {
    id: 'janchi-guksu',
    tags: ['mild', 'survive', 'broke', 'normal'],
    emoji: '🍜',
    barcode: '1 1 2 2 · 0 0 0 0 · 3 4 3 4',
    menu: '잔치국수',
    message: '버티는 것도 하루이틀이지 싶을 때, 뜨끈한 잔치국수 한 그릇이면 또 버텨짐. 자극 없는 국물이 은근히 사람 살림.',
    dosage: '국물 한 방울 안 남기기',
    sideEffect: '먹고 나면 괜히 눈물 한 방울',
    combo: '부추무침 (있으면)',
    share: '버티는 중엔 잔치국수 처방받음 🍜 자극 없는 국물이 은근 위로됨 #점심처방전 #잔치국수 #버티는중엔_따뜻한국물',
  },
  {
    id: 'maeun-ramyeon',
    tags: ['spicy', 'tired', 'broke', 'normal'],
    emoji: '🍜',
    barcode: '0 5 0 5 · 1 1 1 1 · 2 3 4 5',
    menu: '매운라면',
    message: '번아웃인데 통장까지 텅 비었으면 답은 매운라면임. 계란 하나 톡 풀면 그게 오늘의 최선임.',
    dosage: '면 꼬들하게, 국물 마지막까지',
    sideEffect: '라면 국물에 밥까지 말아먹는 배신',
    combo: '계란 or 치즈 (양자택일)',
    share: '번아웃+텅장 조합엔 매운라면 처방받음 🍜 계란 하나가 오늘의 최선이었음 #점심처방전 #매운라면 #텅장엔_라면이_국룰',
  },
  {
    id: 'jjamppong',
    tags: ['spicy', 'tired', 'rich'],
    emoji: '🍥',
    barcode: '3 1 4 1 · 5 9 2 6 · 0 0 0 0',
    menu: '얼큰짬뽕',
    message: '번아웃인데 오늘만큼은 돈 좀 써도 되는 날이면 얼큰짬뽕이 진리임. 해물 건더기 씹으면서 정신 좀 차려봐.',
    dosage: '국물 먼저 한 숟갈, 그다음 면',
    sideEffect: '속은 얼큰, 얼굴은 화끈',
    combo: '탕수육 소(小) (선택)',
    share: '번아웃인데 오늘은 좀 썼다, 얼큰짬뽕 처방받음 🍥 해물 건더기가 정신 차리게 해줌 #점심처방전 #짬뽕 #번아웃엔_얼큰하게',
  },
  {
    id: 'gopchang',
    tags: ['greasy', 'angry', 'broke', 'rich'],
    emoji: '🔥',
    barcode: '2 2 8 8 · 9 2 9 2 · 1 1 0 0',
    menu: '곱창',
    message: '빡친 날엔 불판 위에서 지글지글 곱창 뒤집으면서 스트레스 태워버리는 거임. 지갑 사정 상관없이 이건 진리.',
    dosage: '잘 익은 것부터 골라 먹기',
    sideEffect: '냄새는 하루 종일, 후회는 안 함',
    combo: '볶음밥 (마무리 필수)',
    share: '빡친 날 곱창 처방받음 🔥 지글지글 태우다 보면 화도 같이 탐 #점심처방전 #곱창 #빡침은_불판에서_해소',
  },
  {
    id: 'wang-donkatsu',
    tags: ['greasy', 'survive', 'broke', 'normal'],
    emoji: '🐷',
    barcode: '1 9 8 0 · 0 0 0 0 · 4 4 4 4',
    menu: '왕돈까스',
    message: '버티는 중에 돈까스는 못 참지, 근데 치즈까지 낼 여유는 없잖아. 기본 왕돈까스로 충분히 버텨짐.',
    dosage: '소스 듬뿍, 양배추 리필 필수',
    sideEffect: '돈까스 소스 옷에 튐 (국룰)',
    combo: '돈까스 소스 리필 (무한)',
    share: '버티는 중엔 왕돈까스 처방받음 🐷 기본기가 제일 든든함 #점심처방전 #왕돈까스 #버티는중엔_기본이_진리',
  },

  // ── 승격 / 신규 ────────────────────────────────────────────────

  // kimchijjigae — fallback에서 정식 결과로 승격
  // mild+tired 그룹, normal 예산 경로 담당
  // "맵지도 기름지지도 않은 보통 날, 통장도 극단적이지 않음 = 한국인 평균값의 점심"
  {
    id: 'kimchijjigae',
    tags: ['mild', 'tired', 'normal'],
    emoji: '🍲',
    barcode: '2 3 4 5 · 0 0 0 1 · 6 7 8 9',
    menu: '김치찌개',
    message: '맵지도 기름지지도 않은 오늘, 통장도 극단적이지 않음. 딱 한국인 평균값인 날의 점심은 김치찌개임. 평범하다고 낮춰보지 마라 — 매일 먹어도 질리지 않는 게 얼마나 어려운 건줄 알아?',
    dosage: '뚜껑 열리자마자 공깃밥 추가 주문',
    sideEffect: '내일도 또 먹고 싶어짐 (무한 반복)',
    combo: '계란말이 (있으면) + 공깃밥',
    share: '평범한 날엔 역시 김치찌개 처방받음 🍲 매일 먹어도 질리지 않는 게 어른의 맛 #점심처방전 #김치찌개 #평범한날의_정답',
  },

  // cvs-dosirak — 신규 추가
  // greasy+tired 그룹, normal 예산 경로 담당
  // "기름진 것 당기는데 피곤해서 나가기 귀찮고 쿠폰 있는 날 = 편의점 도시락"
  {
    id: 'cvs-dosirak',
    tags: ['greasy', 'tired', 'normal'],
    emoji: '🍱',
    barcode: '7 7 7 7 · 1 1 0 0 · 3 3 3 3',
    menu: '편의점 도시락 세트',
    message: '배달 쿠폰 있는데 나가기는 귀찮고 기름진 게 당기는 날, 답은 이미 정해져 있음. 편의점 도시락 전자레인지에 돌리고 계산대 앞에서 기다리는 그 1분 30초가 오늘의 점심 준비임.',
    dosage: '뚜껑 랩 뜯고 전자레인지 1분 30초',
    sideEffect: '먹다가 에어팟 낀 채로 졸음 (자연발생)',
    combo: '탄산음료 1캔 (아무거나)',
    share: '피곤한 날 편의점 도시락 처방받음 🍱 전자레인지 1분 30초가 오늘의 점심 준비 #점심처방전 #편의점도시락 #편의점도_점심이다',
  },

  // cvs-ramen — 신규 추가
  // spicy+survive 그룹, broke 예산 경로 담당
  // "버티는데 지갑까지 비었고 매운 것 당기면 = 편의점 컵라면 세트"
  {
    id: 'cvs-ramen',
    tags: ['spicy', 'survive', 'broke'],
    emoji: '🍜',
    barcode: '0 0 1 1 · 9 9 0 0 · 0 7 0 7',
    menu: '편의점 컵라면 세트',
    message: '지갑도 바닥인데 꾸역꾸역 버티는 오늘, 편의점 컵라면에 삼각김밥 하나면 그게 한 끼임. 누가 뭐래도. 뜨거운 물 붓고 3분 기다리는 동안 오늘의 빡침 정리하면 딱 맞음.',
    dosage: '뜨거운 물 선까지, 정확히 3분 기다리기',
    sideEffect: '뚜껑으로 저었다가 손 데임 (매년 반복)',
    combo: '삼각김밥 1개 (참치마요 국룰)',
    share: '텅장인데 버티는 날 컵라면 처방받음 🍜 3분 기다리는 게 오늘의 명상 #점심처방전 #컵라면 #텅장엔_컵라면이_약이다',
  },

  // ── 새 fallback ────────────────────────────────────────────────
  // 기존 kimchijjigae fallback 역할 대체.
  // "치킨은 취향·예산·맛 불문 범용" — 한국 인터넷 밈 에너지 활용.
  {
    fallback: true,
    id: 'chikin',
    tags: [],
    emoji: '🍗',
    barcode: '1 1 1 1 · 9 9 9 9 · 0 0 0 0',
    menu: '치킨',
    message: '메뉴 고민하다 점심시간 다 날린 거 실화임? 묻지도 따지지도 말고 치킨 시켜. 맛 불문, 취향 불문, 예산 불문 — 치킨은 거의 실패가 없음. 이건 과학임.',
    dosage: '양념·후라이드 반반 (국룰)',
    sideEffect: '콜라 없으면 미완성 (치명적)',
    combo: '치킨무 + 제로콜라',
    share: '점심 뭐 먹을지 못 정해서 치킨 처방받음 🍗 치킨은 틀린 적이 없음 (이건 과학) #점심처방전 #치킨 #결정장애의_최종해결사',
  },
];
