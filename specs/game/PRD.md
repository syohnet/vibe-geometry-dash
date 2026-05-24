# PRD: Geometry Dash

> 상태: implemented  
> 작성일: 2026-05-24

---

## 1. 배경

Canvas + vanilla JS로 Geometry Dash 스타일의 2D 러너를 만든다. PRD를 기준으로 플레이어 이동, 장애물, 클리어 조건을 정의하고 구현한다.

---

## 2. 목표

- [x] 레벨 끝(GOAL)에 도달하면 클리어
- [x] 사각형이 자동으로 전진한다 (Geometry Dash 방식)
- [x] Space로 점프하며 장애물·공중 플랫폼을 넘는다
- [x] On some parts of the level, there should be platforms hanging from the top of the screen with spikes attached to the bottom


---

## 3. 사용자 / 사용 시나리오

| 사용자 | 시나리오 |
|--------|----------|
| 플레이어 | 게임 시작 후 자동 전진하는 사각형을 Space로 점프시켜 가시를 피하고 공중 플랫폼에 착지한다 |
| 플레이어 | GOAL 영역에 닿으면 클리어, 가시에 닿으면 실패 후 R로 재시작 |

---

## 4. 기능 요구사항

### FR-1: 이동
- SHALL 사각형은 항상 오른쪽으로 자동 전진한다
- SHALL Space 입력 시 점프한다 (바닥·플랫폼 위에서)
- SHALL R 입력 시 레벨을 처음부터 재시작한다

### FR-2: 레벨
- SHALL 바닥, 가시(쌍), 공중 플랫폼, 천장 플랫폼(하단 가시), GOAL 영역을 포함한다
- SHALL 가시 충돌 시 실패 처리한다
- SHALL GOAL 충돌 시 클리어 처리한다
- SHALL 공중 플랫폼 위에 착지·점프할 수 있다

### FR-3: 연출
- SHALL 공중에서 사각형이 회전하고, 착지 시 90° 단위로 정렬한다
- SHALL 전진 시 흰색 잔상 트레일을 표시한다
- SHALL 카메라가 플레이어를 따라간다

### FR-4: 사운드
- SHALL Web Audio API로 BGM을 재생한다 (160 BPM, 8분음표 32음 멜로디 루프)
- SHALL 브라우저 정책상 첫 클릭 또는 첫 키 입력 후 BGM이 시작한다

---

## 5. 비기능 / 제약

- 스택: HTML5 Canvas, vanilla JS (ES modules), `npm start`로 정적 서버
- 외부 게임 엔진·프레임워크 없음
- 별도 빌드 단계 없음

---

## 6. 범위

### In scope

- 단일 레벨 (폭 2400px)
- 가시 쌍(연속 2개 간격 ~8px), 공중 플랫폼 8개, 천장 플랫폼+하단 가시 4구간
- 점프·회전·트레일·BGM

### Out of scope

- 멀티 레벨 / 에디터
- 점수·리더보드
- 모바일 터치 UI
- 서버·DB·인증

---

## 7. 완료 기준 (Acceptance)

- [x] 사각형 자동 전진 + Space 점프 동작
- [x] 가시 충돌 실패, GOAL 도달 클리어
- [x] 공중 플랫폼 착지·점프
- [x] 점프 중 회전, 이동 중 흰색 트레일
- [x] BGM 160 BPM 멜로디 루프 재생
- [x] 천장 플랫폼 + 하단 가시 (점프 높이 조절 필요 구간)

---

## 8. 구현 참고

| 항목 | 위치 |
|------|------|
| 게임 로직 | `src/game.js` |
| BGM | `src/music.js` |
| 진입점 | `index.html` |

### 조작

| 키 | 동작 |
|----|------|
| Space | 점프 |
| R | 재시작 |

### BGM 멜로디 (8분음표 × 32)

```
c5 g6 c5 g6 c5 g6 c5 g6
g5 d6 g5 d6 g5 d6 g5 d6
a5 e6 a5 e6 a5 e6 a5 e6
f4 c5 f4 c5 f4 c5 f4 c5
```

---

## 9. Open Questions

- (없음)
