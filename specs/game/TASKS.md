# Tasks: Geometry Dash

> PRD: [`specs/game/PRD.md`](PRD.md)  
> 상태: **완료** (2026-05-24)

구현 순서대로 정리했습니다. PRD의 FR·완료 기준과 1:1로 대응합니다.

---

## P0 — 핵심 플레이 (FR-1, FR-2)

- [x] `index.html` + Canvas 800×400, `npm start`로 로컬 서버
- [x] 게임 루프 (`requestAnimationFrame`), `src/game.js` ES module 진입
- [x] 플레이어: 자동 오른쪽 전진 (`MOVE_SPEED`), 중력·점프 (`GRAVITY`, `JUMP`)
- [x] Space 점프 (바닥·공중 플랫폼 위에서만), R 재시작
- [x] 바닥(`GROUND_Y`) 및 레벨 경계(폭 2400px)
- [x] 바닥 가시 쌍 배치 + AABB 충돌 → 실패 메시지
- [x] 공중 플랫폼 8개 — 착지·이동·점프 (`resolveLanding`)
- [x] GOAL 영역 충돌 → 클리어 메시지
- [x] 천장 플랫폼 4구간 + 하단 가시 (`ceilingPlatforms`, `spikeHitboxes`)
- [x] 천장 머리 박기 처리 (`resolveCeilingBonk`)

---

## P1 — 연출·사운드 (FR-3, FR-4)

- [x] 카메라 플레이어 추적 (`cameraX`, 뷰포트 클램프)
- [x] 공중 회전, 착지 시 90° 스냅 (`SPIN_SPEED`, quarter snap)
- [x] 전진 잔상 트레일 (`TRAIL_LENGTH`, `drawTrail`)
- [x] 지형·가시·GOAL·플레이어 렌더링 (네온 스타일 색상)
- [x] 플레이어 스프라이트 `src/assets/square.png` (로드 실패 시 노란 사각형 폴백)
- [x] `src/music.js` — Web Audio API, 160 BPM, 8분음표 32음 멜로디 루프
- [x] 첫 키/클릭 후 BGM 시작 (브라우저 autoplay 정책)

---

## P2 — 문서·워크플로

- [x] PRD 작성·`implemented` 상태 반영
- [x] `specs/STEERING.md` — 스펙 기반 워크플로 (게임 도메인)
- [x] `README.md` — 실행 방법, 조작, 구조, MCP 요약
- [x] 스펙 경로 `specs/game/` (기능명과 일치)

---

## 검증 체크리스트 (PRD §7)

| 항목 | 확인 |
|------|------|
| 자동 전진 + Space 점프 | [x] |
| 가시 충돌 실패 / GOAL 클리어 | [x] |
| 공중 플랫폼 착지·점프 | [x] |
| 점프 중 회전 + 이동 트레일 | [x] |
| BGM 160 BPM 루프 | [x] |
| 천장 플랫폼 + 하단 가시 구간 | [x] |

**수동 테스트:** `npm start` → http://localhost:3000 → Space로 점프, 가시·GOAL·R 재시작, BGM 재생 확인.

---

## 이후 확장 (Out of scope — 미착수)

- [ ] 멀티 레벨 / 레벨 선택
- [ ] 레벨 에디터
- [ ] 점수·타이머·리더보드
- [ ] 모바일 터치 조작
- [ ] 서버·DB·인증
