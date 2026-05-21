# Multi-Agent Orchestration Dashboard — Implementation Plan

## TL;DR

> **Quick Summary**: 순수 HTML + CSS + JS(vanilla)로 멀티 에이전트 오케스트레이션 관리 대시보드를 구현한다. 빌드 도구 없이 mock data 기반으로 4개 패널을 완성한다.
>
> **Deliverables**:
> - `index.html` — 전체 레이아웃 골격
> - `style.css` — 공통 스타일 시스템
> - `main.js` — mock data + 인터랙션 로직
>
> **Estimated Effort**: Medium (약 3~4시간, 10~20분 단위 태스크)
> **Parallel Execution**: YES — Wave 1 이후 각 패널은 병렬 구현 가능
> **Critical Path**: W1-01 → W1-02 → W2-02~W2-05 → W3-xx → W4-04

---

## Context

### Original Request
멀티 에이전트 오케스트레이션 관리 대시보드를 HTML+CSS+JS 스택으로 구현한다.

### Tech Stack
- **HTML** — 구조
- **CSS** — 스타일 (CSS Custom Properties 활용)
- **JS** — mock data + DOM 조작 + 이벤트 처리
- 빌드 도구, 패키지 매니저, 프레임워크 **없음**

### Existing Structure
```
C:\Users\82102\Desktop\20260521-workshop\
├── .git/
├── .omo/
├── .opencode/
│   └── agents/          ← 13개 에이전트 역할 정의 파일
├── AGENTS.md
└── role-card.md
```
현재 HTML/CSS/JS 파일 없음 → 처음부터 구현

---

## Work Objectives

### Core Objective
mock data 기반으로 4개 패널을 갖춘 멀티 에이전트 오케스트레이션 관리 대시보드를 구현한다.

### 4개 필수 패널
1. **에이전트 카드** — 이름, 역할, 상태, 모델, 최근 액션, 버튼
2. **작업 상태 목록** — 제목, 상태, 담당자, 우선순위, 진행률, 시간
3. **로그/메모 패널** — 실행 로그(색상 코딩), 메모 입력
4. **모델 사용 전략 체크리스트** — 5개 전략 선택

### Must Have
- mock data 기반 (백엔드 없음)
- 1280px+ 반응형
- 에이전트 카드: idle/running/waiting/error 상태 시각화
- 작업 상태: pending/in-progress/completed/blocked/failed 배지
- 로그 severity 색상: info/warn/error/success
- 전략: 위원회형, 리더형, 파이프라인형, 동료검토형, 전문가형

### Must NOT Have
- React, Vue, Angular 등 JS 프레임워크
- npm, yarn, pnpm 등 패키지 매니저
- 백엔드/API 연동
- 실시간 데이터 (simulated만 허용)

---

## File Structure

```
20260521-workshop/
├── index.html       ← 전체 레이아웃 + 패널 골격
├── style.css        ← 공통 스타일 시스템
├── main.js          ← mock data + 인터랙션
└── README.md        ← 선택사항
```

---

## Execution Strategy — 10~20분 단위 태스크

### Wave 1 — Foundation (기반 작업)

```
W1-01: 화면 정보 구조 정의          10분  (depends: 없음)
W1-02: HTML 골격 생성               15분  (depends: W1-01)
W1-03: 공통 스타일 시스템 구성      15분  (depends: W1-02)  ┐ 병렬
W1-04: mock data 정의               15분  (depends: W1-02)  ┘ 병렬
```

---

### Wave 2 — Core Panels (핵심 패널 구현)

```
W2-01: 상태 요약 바 구현            10분  (depends: W1-03, W1-04)
W2-02: Agent Cards 패널             15분  (depends: W1-03, W1-04)  ┐
W2-03: Task Status List 패널        15분  (depends: W1-03, W1-04)  │ 병렬
W2-04: Log & Memo 패널              20분  (depends: W1-03, W1-04)  │ 병렬
W2-05: Strategy Checklist 패널      15분  (depends: W1-03, W1-04)  ┘
```

---

### Wave 3 — Interactivity (인터랙션)

```
W3-01: Agent 카드 상태 렌더링       15분  (depends: W2-02)
W3-02: Task 상태/진행률 렌더링      15분  (depends: W2-03)
W3-03: 로그 필터 구현               20분  (depends: W2-04)         ┐
W3-04: 메모 입력/수정 구현          15분  (depends: W2-04)         │ 병렬
W3-05: 전략 선택 동작 구현          15분  (depends: W2-05)         ┘ 병렬
W3-06: Quick action 버튼 UI 처리    15분  (depends: W2-02)
```

---

### Wave 4 — Polish & Validation (다듬기 및 검증)

```
W4-01: 반응형 레이아웃 최적화       15분  (depends: W2~W3 all)
W4-02: empty/loading/error 상태     10분  (depends: W2~W3 all)
W4-03: 접근성/가독성 개선           15분  (depends: W4-01)
W4-04: 요구사항 최종 점검           10분  (depends: W4-01~W4-03)
```

---

## Detailed Task Descriptions

### W1-01 — 화면 정보 구조 정의 (10분)
**What**: 4개 패널의 우선순위와 배치 방향을 결정
- 좌측: Agent Cards (그리드)
- 우측 상단: Task Status List
- 우측 하단: Log & Memo / Strategy Checklist (탭 or 분할)
- 최상단: 상태 요약 바

---

### W1-02 — HTML 골격 생성 (15분)
**What**: `index.html` 생성
- `<header>` — 타이틀 + 상태 요약 바 자리
- `<main class="dashboard-grid">` — 4개 패널 컨테이너
- `<link rel="stylesheet" href="style.css">`
- `<script src="main.js" defer></script>`

---

### W1-03 — 공통 스타일 시스템 구성 (15분)
**What**: `style.css` — CSS Custom Properties 기반
```css
:root {
  --color-running: #22c55e;
  --color-error: #ef4444;
  --color-waiting: #f59e0b;
  --color-idle: #94a3b8;
  --color-bg: #0f172a;
  --color-card: #1e293b;
  --color-text: #f1f5f9;
}
```
- 카드 컴포넌트, 배지, 그리드 레이아웃, 버튼 스타일

---

### W1-04 — mock data 정의 (15분)
**What**: `main.js` 최상단에 mock data 객체 작성
```js
const AGENTS = [ { id, name, role, status, model, lastAction, lastTime } ]
const TASKS = [ { id, title, status, assignedAgent, priority, progress, createdAt } ]
const LOGS = [ { id, timestamp, agentId, severity, message } ]
const STRATEGIES = [ { id, name, description, isActive } ]
```

---

### W2-01 — 상태 요약 바 구현 (10분)
**What**: 헤더 하단에 요약 숫자 표시
- 총 에이전트 수, 실행 중, 대기 중, 오류
- 진행 중 작업 수, 완료, 블록됨
- 현재 활성 전략 이름

---

### W2-02 — Agent Cards 패널 (15분)
**What**: `AGENTS` mock data를 카드로 렌더링
- 에이전트 이름 + 역할 아이콘/배지
- 상태 인디케이터 (색상 점 + 텍스트)
- 모델명 (claude-sonnet, claude-haiku 등)
- 최근 액션 + 시간
- `[pause] [resume] [logs]` 버튼 (UI만)

---

### W2-03 — Task Status List 패널 (15분)
**What**: `TASKS` mock data를 테이블/리스트로 렌더링
- 제목 + 상태 배지 (색상 코딩)
- 담당 에이전트, 우선순위 (🔴🟡🟢)
- 진행률 바 (`<progress>` 또는 CSS bar)
- 생성/업데이트 시간

---

### W2-04 — Log & Memo 패널 (20분)
**What**: 로그 스트림 + 메모 구역
- `LOGS` mock data 렌더링 (역순, 최신 위)
- severity 색상: info=파란, warn=주황, error=빨간, success=초록
- 에이전트 태그 `[leader-agent]`
- 메모 입력 `<textarea>` + 저장 버튼 (localStorage)

---

### W2-05 — Strategy Checklist 패널 (15분)
**What**: 5개 전략 카드 렌더링
| 전략 | 설명 |
|---|---|
| 위원회형 | 여러 에이전트가 합의로 결정 |
| 리더형 | 리더 에이전트가 위임·조율 |
| 파이프라인형 | 순서대로 결과물을 넘김 |
| 동료검토형 | 에이전트 간 상호 검토 |
| 전문가형 | 도메인별 전문 에이전트 |

- 라디오 선택 or 강조 카드 UI

---

### W3-01 — Agent 카드 상태 렌더링 (15분)
**What**: 상태에 따라 CSS 클래스 동적 적용
- `.status-running` → 초록 점 + 애니메이션 pulse
- `.status-error` → 빨간 점 + 경고 아이콘
- `.status-waiting` → 주황 점
- `.status-idle` → 회색 점

---

### W3-02 — Task 상태/진행률 렌더링 (15분)
**What**: 상태 배지 색상 + 진행률 바 동적 반영
- `completed` → 초록, 100%
- `in-progress` → 파란, N%
- `blocked` → 빨간, N%
- `failed` → 어두운 빨간

---

### W3-03 — 로그 필터 구현 (20분)
**What**: 필터 UI + JS 필터링
- `<select>` 에이전트 선택
- `<select>` severity 선택
- 필터 변경 시 DOM 업데이트 (배열 `.filter()`)

---

### W3-04 — 메모 입력/수정 구현 (15분)
**What**: 메모 CRUD (localStorage 기반)
- 메모 저장 → `localStorage.setItem('memos', JSON.stringify(...))`
- 페이지 로드 시 복원
- 메모 삭제 버튼

---

### W3-05 — 전략 선택 동작 구현 (15분)
**What**: 전략 선택 시 상태 업데이트
- 선택 시 해당 카드 `.active` 클래스 토글
- 상태 요약 바에 활성 전략명 반영
- `localStorage`에 선택 저장

---

### W3-06 — Quick Action 버튼 UI 처리 (15분)
**What**: Agent 카드 버튼 인터랙션
- `pause` → 상태를 `waiting`으로 변경 (mock)
- `resume` → 상태를 `running`으로 변경 (mock)
- `logs` → 해당 에이전트 로그만 필터링해서 Log 패널로 포커스

---

### W4-01 — 반응형 레이아웃 최적화 (15분)
**What**: 1280px+ 기준 CSS Grid 정리
- `grid-template-columns: 1fr 2fr` 또는 `1fr 1fr`
- 패널 min-height 설정
- overflow scroll 처리

---

### W4-02 — empty/loading/error 상태 (10분)
**What**: 데이터 없을 때 대체 UI
- 빈 에이전트 목록 → "에이전트가 없습니다" 메시지
- 빈 로그 → "로그가 없습니다"
- (선택) 로딩 스피너 mock

---

### W4-03 — 접근성/가독성 개선 (15분)
**What**:
- 색상 대비 WCAG AA 확인
- 버튼에 `aria-label` 추가
- `<section>` `<h2>` 구조 확인
- 포커스 아웃라인 스타일

---

### W4-04 — 요구사항 최종 점검 (10분)
**What**: 4개 패널 체크리스트 검토
- [x] Agent Cards: 상태/모델/버튼 모두 표시
- [x] Task List: 배지/진행률/우선순위 모두 표시
- [x] Log & Memo: 필터/색상/메모 동작
- [x] Strategy: 선택/표시/저장 동작

---

## Enhancement Suggestions (보강 권장사항)

| 기능 | 난이도 | 효과 |
|---|---|---|
| 다크/라이트 모드 토글 | 쉬움 | UX 향상 |
| 패널 접기/펼치기 | 보통 | 집중 작업 지원 |
| 로그 텍스트 내보내기 | 쉬움 | 실용성 |
| Agent dependency graph (SVG) | 어려움 | 시각화 강화 |
| 키보드 단축키 | 보통 | 효율성 |
| Auto-scroll logs 토글 | 쉬움 | 실시간 느낌 |
| 시뮬레이션 로그 자동 추가 (setInterval) | 보통 | 라이브 느낌 |

---

## Success Criteria

- [x] 4개 패널 모두 표시
- [x] mock data가 정상적으로 렌더링됨
- [x] 로그 필터 동작
- [x] 전략 선택 저장됨 (localStorage)
- [x] 1280px 이상에서 레이아웃 깨짐 없음
- [x] 빌드 도구 없이 `index.html` 바로 브라우저에서 열림
