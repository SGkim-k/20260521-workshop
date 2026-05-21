# AGENTS.md

이 프로젝트의 에이전트 역할은 `.opencode/agents` 아래에서 정의한다.

## 핵심 역할

| 역할 | 파일 | 책임 |
|---|---|---|
| 리더 에이전트 | `.opencode/agents/leader-agent.md` | 전체 방향, 우선순위, 승인 게이트 관리 |
| 기획자 | `.opencode/agents/planner.md` | 첫 화면 요구사항과 우선순위 정의 |
| 디자이너 | `.opencode/agents/designer.md` | 첫 화면 레이아웃과 UX 설계 |
| 데이터 설계자 | `.opencode/agents/data-designer.md` | Agent, Task, Approval, Log 데이터 모델링 |
| 프론트엔드 개발자 | `.opencode/agents/frontend-developer.md` | 대시보드 첫 화면 구현 |
| 테스트 담당자 | `.opencode/agents/tester.md` | 개발 서버, 타입 체크, 린트, 테스트, 빌드 검증 |
| 코드 리뷰어 | `.opencode/agents/code-reviewer.md` | 요구사항 충족, 가독성, 유지보수성 검토 |
| 안전 관리자 | `.opencode/agents/safety-manager.md` | 위험 액션과 승인 지점 점검 |
| 문서화 담당자 | `.opencode/agents/documentation.md` | 사용 방법과 역할 구조 문서화 |
| 배포 관리자 | `.opencode/agents/deployment.md` | 배포 가능 상태와 빌드 결과 점검 |
| 통합 조정자 | `.opencode/agents/integration-coordinator.md` | 여러 산출물 통합 및 충돌 정리 |
| 승인 관리자 | `.opencode/agents/approval-manager.md` | 사람 승인 요청 수집 및 순서 정리 |
| 진행 상태 관리자 | `.opencode/agents/progress-status-manager.md` | 진행 상태와 블로커 추적 |

## 권장 실행 순서

1. 기획자와 디자이너가 첫 화면 범위를 먼저 확정한다.
2. 데이터 설계자가 필요한 데이터 구조를 고정한다.
3. 프론트엔드 개발자가 mock data 기준으로 화면을 구현한다.
4. 테스트 담당자와 안전 관리자가 동작과 위험 액션을 검증한다.
5. 코드 리뷰어가 구조와 유지보수성을 점검한다.
6. 문서화 담당자와 배포 관리자가 실행/배포 준비를 정리한다.
7. 통합 조정자와 승인 관리자가 남은 충돌과 승인 순서를 정리한다.
8. 리더 에이전트가 최종 결과를 통합한다.

## 승인 게이트

- 실제 실행, 중지, 재시도, 삭제, 설정 변경은 사람 승인 없이는 진행하지 않는다.
- 배포 전에는 테스트 결과와 빌드 결과가 모두 확인되어야 한다.
- 위험 액션을 연결하는 UI/로직은 안전 관리자 검토를 거쳐야 한다.
