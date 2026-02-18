---
planStatus:
  planId: plan-build-productivity-booster
  title: Productivity Booster Web App Build Plan
  status: draft
  planType: feature
  priority: high
  owner: rosiepark
  stakeholders: []
  tags: [productivity, webapp, nextjs]
  created: "2026-02-18"
  updated: "2026-02-18T04:40:00.000Z"
  progress: 0
---

# Productivity Booster - 빌드 계획

## 개요

REQUIREMENTS.md를 기반으로 "전쟁 본부(War Room)" 스타일의 생산성 웹 앱을 구축합니다.

---

## 만들 파일 목록

### 1. 레이아웃 & 스타일 (기본 설정)

| 파일 | 설명 |
|------|------|
| `app/layout.tsx` | 수정 - 다크 모드, 모노스페이스 폰트, 한국어 설정 |
| `app/globals.css` | 수정 - 전쟁 본부 테마 (검은 배경, 붉은 그리드, 애니메이션) |

### 2. 페이지 (화면별)

| 파일 | 설명 |
|------|------|
| `app/page.tsx` | 메인 앱 - 모든 화면을 상태로 관리하는 컨트롤러 |

### 3. 컴포넌트 (기능별)

| 파일 | 설명 |
|------|------|
| `app/components/ForcedInput.tsx` | **아침 화면** - "대표님, 출근하셨습니까?" + 곱하기 업무 강제 입력 |
| `app/components/BrainDump.tsx` | **브레인 덤프** - 할 일 빠르게 입력, 카드 생성 |
| `app/components/TaskTriage.tsx` | **분류 화면** - 드래그 앤 드롭으로 곱하기/더하기 존 분류 |
| `app/components/ExecutionMode.tsx` | **실행 화면** - 곱하기 업무 거대 카드(70%) + 타이머 + 시작 저항 |
| `app/components/DailyReport.tsx` | **퇴근 화면** - 영수증 스타일 데일리 리포트 + 시스템 종료 |

---

## 앱 흐름 (5단계)

```
1. ForcedInput → 곱하기 업무 입력 (잠금 해제)
       ↓
2. BrainDump → 모든 할 일 빠르게 입력
       ↓
3. TaskTriage → 곱하기 존(1-2개) vs 더하기 존(나머지) 분류
       ↓
4. ExecutionMode → 시작 저항 측정 → 타이머 → 딥워크
       ↓
5. DailyReport → 점수 + 피드백 → 시스템 종료
```

---

## 스타일링 방침

**Style 4 (전쟁 본부):**
- 배경: `#0A0A0A` + 붉은 그리드 패턴
- 폰트: `Geist Mono` (이미 Next.js에 포함됨)
- 강조색: `#FF3B3B`
- 효과: 텍스트 글로우, 펄스 애니메이션, 그리드 배경
- 아이콘: ✖️ ➕ ⏱️ 🔥 🛑 🔋 이모지 사용

---

## 핵심 로직

### 상태 관리
- React useState로 현재 단계(phase) 관리
- localStorage로 오늘의 데이터 저장
- 매일 초기화 (날짜 비교)

### 드래그 앤 드롭
- HTML5 Drag & Drop API 사용 (외부 라이브러리 없이)
- 곱하기 존: 최대 2개 제한
- 더하기 존: 무제한

### 타이머
- setInterval 기반 타이머
- 딥워크 시간 추적
- 시작 저항 '상' 선택 시 5분 카운트다운

### 데일리 리포트 점수 계산
- 딥워크 시간 (목표 120분 기준)
- 시작 저항 레벨
- 완료된 업무 비율
- 100점 만점 + 등급 (A+~F)

### 피드백 메시지
- 미리 정의된 템플릿 (성과 기반 조합)
- "AI 본부장" 톤앤매너 (냉정하지만 인정해주는)

---

## 빌드 순서

1. **globals.css** - 전쟁 본부 테마 설정
2. **layout.tsx** - 다크 모드 + 폰트 설정
3. **ForcedInput** - 아침 화면 (가장 임팩트 있는 화면부터)
4. **BrainDump** - 할 일 입력
5. **TaskTriage** - 드래그 앤 드롭 분류
6. **ExecutionMode** - 타이머 + 시작 저항
7. **DailyReport** - 영수증 리포트 + 시스템 종료
8. **page.tsx** - 모든 컴포넌트 연결 + 상태 관리

---

## 기술 스택

- **Next.js 16** (이미 설치됨)
- **React 19** (이미 설치됨)
- **Tailwind CSS 4** (이미 설치됨)
- **TypeScript** (이미 설치됨)
- 추가 라이브러리: 없음 (순수 HTML5 + React)
