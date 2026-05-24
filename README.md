# Vibe Geometry Dash

Canvas와 vanilla JavaScript로 만든 **Geometry Dash** 스타일 2D 러너입니다.  
Cursor + MCP로 **스펙 기반(PRD → TASKS → 구현)** 개발 흐름을 연습하는 예제이며, 요구사항은 [`specs/game/PRD.md`](specs/game/PRD.md)를 기준으로 구현되었습니다.

## 플레이 방법

| 입력 | 동작 |
|------|------|
| **Space** | 점프 (바닥·플랫폼 위) |
| **R** | 레벨 재시작 |
| **클릭** / **키 입력** | BGM 잠금 해제 (브라우저 자동재생 정책) |

- 사각형은 **자동으로 오른쪽 전진**합니다.
- 가시에 닿으면 실패, 레벨 끝 **GOAL**에 도달하면 클리어입니다.
- 공중 플랫폼, 천장 플랫폼(하단 가시), 카메라 추적, 회전·잔상 트레일이 포함됩니다.

## 실행

```bash
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.  
(`npx serve`로 정적 파일을 제공합니다.)

## 기술 스택

- HTML5 Canvas, ES modules (vanilla JS)
- Web Audio API BGM (`src/music.js`)
- 외부 게임 엔진 없음

## 프로젝트 구조

```
├── index.html          # 게임 페이지
├── src/
│   ├── game.js         # 물리, 충돌, 렌더링, 입력
│   ├── music.js        # BGM (Web Audio)
│   └── assets/
│       └── square.png  # 플레이어 스프라이트
└── specs/
    ├── STEERING.md     # 워크플로·MCP·규칙
    └── game/
        ├── PRD.md      # 기능 요구사항
        └── TASKS.md    # 구현 작업 목록
```

## Cursor 워크플로 (요약)

게임 기능도 동일하게 PRD → TASKS → 구현 순서로 진행합니다.

| MCP / 도구 | 용도 |
|------------|------|
| **context7** | Canvas·Web Audio 등 API 문서 확인 |
| **GitHub** | PR 생성 |
| **파일 접근** | 스펙·소스 편집 |

- PRD: `specs/{feature}/PRD.md` (이 프로젝트는 `specs/game/`)
- 작업 순서: `specs/{feature}/TASKS.md`
- 커밋 메시지: `feat|fix|docs: 설명`

자세한 규칙은 [`specs/STEERING.md`](specs/STEERING.md)를 참고하세요.

## 라이선스

튜토리얼·학습용 프로젝트입니다.
