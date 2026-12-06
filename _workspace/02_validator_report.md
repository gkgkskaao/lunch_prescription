# 02_validator_report.md
검증 일시: 2026-07-26  
대상: js/data.js (3차 수정 — kimchijjigae 승격 + cvs-dosirak/cvs-ramen 신규 + chikin fallback), index.html

---

## 1. 필수 DOM ID 19개

| 항목 | 결과 | 근거 |
|---|---|---|
| landing-screen, quiz-screen, loading-screen, result-screen, start-btn, progress-text, progress-dots, question-text, options, loading-msg, result-menu, result-message, rx-dosage, rx-sideeffect, rx-combo, barcode-num, share-kakao, share-insta, retry-btn | **PASS** | index.html grep — 19/19 전부 확인 (L61, L72, L80, L84, L86, L92, L93, L97, L99, L103, L123, L124, L133, L137, L141, L147, L156, L160, L166). 변경·누락 없음. |

---

## 2. 모듈 무결성

| 항목 | 결과 | 근거 |
|---|---|---|
| `export const DATA` | **PASS** | js/data.js L3, node 동적 import 성공 |
| `export const LOADING_MESSAGES` | **PASS** | js/data.js L307, import 후 `!= null` 확인 |
| `export function getResult` | **PASS** | js/engine.js L11, typeof === 'function' |
| DATA.quiz.length | **PASS** | 3 (q1/q2/q3) |
| DATA.results.length | **PASS** | 22 (정식 21 + fallback 1) |

---

## 3. results[] 필드 완결성

| 항목 | 결과 | 근거 |
|---|---|---|
| 필수 필드 (id/tags/menu/message/dosage/sideEffect/combo/share) | **PASS** | 22개 전수 검사 — FAIL 0건 |
| emoji (선택) | **PASS** | 22개 전부 존재 |
| barcode (→#barcode-num) | **PASS** | 22개 전부 존재 |
| tags가 Array | **PASS** | 22개 전부 배열 |

---

## 4. fallback 항목

| 항목 | 결과 | 근거 |
|---|---|---|
| fallback: true 항목 수 | **PASS** | 정확히 1개 (chikin) |
| fallback id | **PASS** | chikin |
| fallback tags | **PASS** | `[]` (빈 배열) |

---

## 5. 27경로 전수 시뮬레이션 (실제 엔진 import)

엔진: `getResult(path, DATA.results)` — q1 태그(mild/spicy/greasy) ×2 가중치 적용.  
각 경로를 20회 반복 실행, 반환 ID 집합으로 동점(무작위) 여부 판정.

| 항목 | 결과 | 근거 |
|---|---|---|
| 총 경로 수 | **PASS** | 27 (맛3 × 멘탈3 × 예산3) |
| fallback 도달 경로 | **PASS** | 0 |
| 동점(무작위) 경로 | **PASS** | 0 — 27경로 전부 결정론적 단일 승자 |
| 미사용 정식 결과 | **PASS** | 0 — 21개 전부 최소 1경로 이상 확보 |
| chikin 사용 경로 | **PASS** | 0 (안전망 역할, 정상) |

**경로별 승자 요약 (동점 분포 없음):**

| 결과 id | 승리 경로 수 |
|---|---|
| pyeongnaengmyeon | 1 |
| maeun-galbijjim | 1 |
| cheese-donkatsu | 1 |
| tteokbokki | 2 |
| soondubu-jjigae | 1 |
| jeyuk-bokkeum | 1 |
| samgyeopsal | 1 |
| salad | 1 |
| budae-jjigae | 1 |
| bibimbap | 1 |
| ramen | 1 |
| malatang | 1 |
| oil-pasta | 2 |
| janchi-guksu | 2 |
| maeun-ramyeon | 2 |
| jjamppong | 1 |
| gopchang | 2 |
| wang-donkatsu | 2 |
| kimchijjigae (승격) | 1 |
| cvs-dosirak (신규) | 1 |
| cvs-ramen (신규) | 1 |
| chikin / fallback | 0 |
| **합계** | **27** |

---

## 6. 신규 ID 충돌 검사

| 항목 | 결과 | 근거 |
|---|---|---|
| kimchijjigae | **PASS** | count=1, 고유 |
| cvs-dosirak | **PASS** | count=1, 고유 |
| cvs-ramen | **PASS** | count=1, 고유 |
| chikin | **PASS** | count=1, 고유 |
| 전체 ID 고유성 | **PASS** | Set(22) === Array.length(22) |

---

## 7. 카피 톤 일관성

| 항목 | 결과 | 근거 |
|---|---|---|
| B급 처방 문체 (반말 2인칭, 공감→팩폭→처방) | **PASS** | 신규 4개 전부 반말, 팩폭→처방 구조 |
| share 해시태그 3개 내외 | **PASS** | 22개 전수 검사 — 모든 항목 2~4개 범위 내 |
| share에 #점심처방전 포함 | **PASS** | 22개 전부 포함 |

---

## 최종 요약

| 검증 항목 | 결과 |
|---|---|
| DOM ID 19개 | PASS |
| 모듈 무결성 | PASS |
| 필드 완결성 | PASS |
| fallback 1개(chikin, tags:[]) | PASS |
| 27경로 시뮬레이션 (동점0/fallback0/미사용0) | PASS |
| 신규 ID 충돌 없음 | PASS |
| 카피 톤 일관성 | PASS |

**전 항목 PASS. 배포 가능.**
