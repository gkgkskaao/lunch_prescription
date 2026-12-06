# CLAUDE.md — 점심 처방전

점심 "결정장애"를 약국 처방전 콘셉트로 풀어주는 **단일 서비스** 모바일 웹앱. 3문항 퀴즈 → 메뉴 "처방" → SNS 공유. North Star = **공유율**.

상세 배경은 [research.md](research.md), 로드맵·진행상황은 [plan.md](plan.md) 참고.

## 실행

ES Module을 쓰므로 **정적 서버 필수** (`file://` 직접 열기는 CORS로 실패):

```bash
npx serve .          # 또는
python -m http.server 8080
```

빌드 도구·번들러 없음. 의존성은 런타임 CDN뿐(Tailwind, Kakao JS SDK, html-to-image via esm.sh).

## 구조

```
index.html        # 마크업 + Tailwind config + OG/카카오 스캐폴드. 진입은 <script>import('./js/app.js')</script>
css/style.css     # 처방전 커스텀 CSS (절취선·바코드·스피너·토스트). ※인라인 아님
js/
  data.js         # export const DATA, LOADING_MESSAGES — 콘텐츠는 여기만 수정
  engine.js       # export getResult(tags, results) — 순수 함수, DOM 의존 0
  ui.js           # DOM 조작 (show/showQuestion/showLoading/renderResult/toast)
  share.js        # shareImage(카드 PNG), shareKakao
  url.js          # buildShareUrl / getSharedResultId (?rx=<id> 공유 복원)
  analytics.js    # track(event, params) — gtag/dataLayer 래퍼
  app.js          # 진입점: 상태 + 이벤트 바인딩 + URL 복원
```

## 엔진 계약 (깨지 않도록 주의)

**데이터 필드** (`js/data.js`의 `results[]`) — `js/ui.js`가 DOM에 매핑:
`id`, `tags`, `menu`(→#result-menu), `message`(→#result-message), `dosage`(→#rx-dosage), `sideEffect`(→#rx-sideeffect), `combo`(→#rx-combo), `share`, `emoji`(선택, menu 앞에 붙음), `barcode`(→#barcode-num). fallback 항목은 `fallback: true` **정확히 1개**.

**필수 DOM ID 19개** (`index.html`) — 변경·삭제 금지:
`landing-screen, quiz-screen, loading-screen, result-screen, start-btn, progress-text, progress-dots, question-text, options, loading-msg, result-menu, result-message, rx-dosage, rx-sideeffect, rx-combo, barcode-num, share-kakao, share-insta, retry-btn`

**매칭 로직**: `getResult`는 누적 태그 ∩ 결과 태그의 교집합 점수로 순위를 매김. **q1(맛) 태그는 ×2 가중치**(맛이 1차 기준, 멘탈·예산은 tie-break), q2/q3 태그는 ×1. 최고점 반환, 동점은 무작위, 0점은 fallback.

## 알려진 특성 (버그 아님)

- **fallback(치킨, id `chikin`) 도달 불가**: q1(맛) 선택지가 항상 한 결과와 매칭 → 최소 점수 2(가중치 적용). fallback은 안전망으로만 유지(`?rx=chikin` 공유 링크로만 볼 수 있음). 김치찌개는 Phase 2.5(2026-07-26)에서 정식 결과로 승격되어 더는 fallback이 아님.
- **맛(q1) 가중치 ×2 적용됨** (Phase 2.1, 2026-06-24 완료).
- **완전 결정론적 매핑** (Phase 2.3, 2026-07-25 완료): 정식 결과 21개(+fallback 1개, 총 22개. Phase 2.3 당시 18개 → Phase 2.5에서 21개)가 27경로(맛3×멘탈3×예산3) 전부를 겹침 없이 나눠 가짐 — 같은 답변 조합은 항상 같은 메뉴. 동점 무작위 로직은 `engine.js`에 안전장치로 남아있지만 현재 데이터에서는 발동하지 않음. 새 결과 추가 시 태그가 기존 결과와 겹치면 다시 동점이 생길 수 있으니 `node`로 27경로 시뮬레이션 후 병합.

## 코드 규약

- **무빌드 ES Module.** 새 모듈은 `js/`에 두고 `import`/`export`로 연결. CDN 라이브러리는 동적 `import('https://esm.sh/...')`로 (초기 로드 비영향).
- **콘텐츠 수정은 `js/data.js`만.** 구조·`tags`·`export`·`fallback`은 보존.
- **B급 처방 문체**: 반말 2인칭, 공감→가벼운 팩폭→처방. `dosage/sideEffect/combo`는 약봉지 패러디, `share`는 1인칭 인증 + 해시태그 3개 내외(`#점심처방전 #{메뉴} #밈성태그`).
- **트래킹**: 사용자 행동 이벤트는 `track()` 경유. 새 인터랙션 추가 시 이벤트도 함께.

## 작업 도구 (.claude/)

콘텐츠/검증 작업은 하네스를 활용:
- **스킬** `design-menu-data`(데이터 설계 가이드), `update-copy`(카피만 수정), `validate-build`(정합성 체크리스트), `design-content`(결과 풀 확장 오케스트레이터).
- **에이전트** `content-designer`(데이터 설계), `validator`(정합성 검증).
- 데이터/카피 변경 후에는 `validate-build` 체크(DOM ID·모듈 계약·구조·태그 시뮬레이션·카드/트래킹 계약)를 돌린다.

## 검증 빠른 명령

```bash
# 모듈 계약 + 태그 시뮬레이션 (실제 엔진 import)
node -e "Promise.all([import('./js/data.js'),import('./js/engine.js')]).then(([d,e])=>{const{DATA}=d,{getResult}=e;const o=DATA.quiz.map(q=>q.options);function*P(i,a){if(i===o.length){yield a;return}for(const x of o[i])yield*P(i+1,a.concat(x.tags))}let t=0,f=0;for(const p of P(0,[])){t++;if(getResult(p,DATA.results).fallback)f++}console.log('paths',t,'fallback',f)})"
```

JS 파일 편집 시 PostToolUse 훅이 `node --check`로 구문을 자동 검증한다 (`.claude/settings.json`).

## 운영 정보 (코드·plan.md로 확인해 보충, 2026-12-06)

- **호스팅**: Vercel 정적 배포 (https://lunch-prescription.vercel.app). 저장소 github.com/gkgkskaao/lunch_prescription, 기본 브랜치 `master`.
- **데이터 저장**: 서버·DB 없음. 사용자 정보를 저장하지 않음(로그인·결제 없음). 콘텐츠는 `js/data.js` 한 파일.
- **외부 연동**: Kakao JS SDK(공유, 허용 도메인은 위 Vercel 주소 단일 등록), Google Analytics 4(측정 ID는 `index.html`, 이벤트 이름은 `js/app.js`·`js/share.js`의 `track()` 호출 참고), Tailwind CDN, html-to-image(esm.sh, 버전 고정).
- **용도**: 수익화가 아니라 B2B 제품 3sec-menu-recommender 영업 보조 증거(공유율 수치). 자세한 방향은 plan.md 상단.
