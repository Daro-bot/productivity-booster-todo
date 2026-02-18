'use client';

interface DailyReportProps {
  deepWorkMinutes: number;
  frictionLevel: 'low' | 'medium' | 'high';
  multiplyTasks: string[];
  completedCount: number;
  totalCount: number;
}

export default function DailyReport({ deepWorkMinutes, frictionLevel, multiplyTasks, completedCount, totalCount }: DailyReportProps) {
  // 점수 계산
  const calculateScore = () => {
    let score = 50; // 기본 50점

    // 딥워크 시간 (최대 40점)
    if (deepWorkMinutes >= 120) score += 40;
    else if (deepWorkMinutes >= 90) score += 30;
    else if (deepWorkMinutes >= 60) score += 20;
    else score += 10;

    // 시작 저항 (낮을수록 보너스, 최대 10점)
    if (frictionLevel === 'low') score += 10;
    else if (frictionLevel === 'medium') score += 5;

    return Math.min(score, 100);
  };

  const getGrade = (score: number) => {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 85) return 'B+';
    if (score >= 80) return 'B';
    if (score >= 75) return 'C+';
    if (score >= 70) return 'C';
    return 'D';
  };

  const getFeedback = (score: number, deepWorkMinutes: number, frictionLevel: string) => {
    if (score >= 90) {
      return `"${multiplyTasks[0]}"를 끝까지 물고 늘어진 근성은 훌륭했습니다. 이 페이스를 유지하십시오.`;
    } else if (score >= 75) {
      return `목표는 달성했으나 시작 저항이 ${frictionLevel === 'high' ? '높았습니다' : '있었습니다'}. 내일은 더 빠르게 시작하세요.`;
    } else if (deepWorkMinutes < 60) {
      return `딥워크 시간이 부족합니다 (${deepWorkMinutes}분). 최소 120분을 목표로 하십시오.`;
    } else {
      return `집중도가 낮았습니다. 내일은 핸드폰을 끄고, 알림을 차단하세요.`;
    }
  };

  const score = calculateScore();
  const grade = getGrade(score);

  const frictionText = frictionLevel === 'high' ? '높음' : frictionLevel === 'medium' ? '중간' : '낮음';

  return (
    <div
      className="daily-report-container"
      style={{
        height: '100vh',
        overflowY: 'scroll',
        overflowX: 'hidden',
        position: 'relative'
      }}
    >
      <div className="daily-report-content">
        <div className="daily-report-header">
          <div className="daily-report-badge">
            [ DAILY PERFORMANCE REPORT ]
          </div>
          <h2 className="daily-report-title">오늘의 생산성 리포트</h2>
        </div>

        <div className="daily-report-receipt">
          <div className="daily-report-receipt-header">
            <div className="daily-report-shop-name">PRODUCTIVITY BOOSTER</div>
            <div className="daily-report-date">{new Date().toLocaleDateString('ko-KR')}</div>
          </div>

          <div className="daily-report-total">
            <div className="daily-report-total-label">오늘의 생산성 점수</div>
            <div className="daily-report-score">
              {score}점 ({grade})
            </div>
          </div>

          <div className="daily-report-items" style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
                🔥 딥워크(Deep Work)
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
                {deepWorkMinutes}분
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {deepWorkMinutes >= 120 ? '✅ 목표 달성!' : `⚠️ 목표 미달 (목표: 120분)`}
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
                🛑 시작 저항(Friction)
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
                {frictionText}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {frictionLevel === 'high' && '⚠️ 시작하는 데 오래 걸림'}
                {frictionLevel === 'medium' && '보통 수준'}
                {frictionLevel === 'low' && '✅ 빠른 시작!'}
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.875rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
                ✅ 달성률
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
                {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
              </div>
              <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                {completedCount}/{totalCount} 완료
              </div>
            </div>
          </div>

          <div style={{
            borderTop: '2px dashed #4b5563',
            paddingTop: '1.5rem',
            marginTop: '1.5rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '1rem', color: '#9ca3af' }}>
              AI 본부장의 피드백
            </div>
            <div className="daily-report-message">
              "{getFeedback(score, deepWorkMinutes, frictionLevel)}"
            </div>
          </div>

          <div className="daily-report-footer">
            <div style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.75rem', color: 'white' }}>
              수고하셨습니다.
            </div>
            <div style={{ fontSize: '0.875rem', marginBottom: '0.75rem', color: '#9ca3af' }}>
              시스템을 종료합니다.
            </div>
            <div style={{ fontSize: '0.625rem', color: '#4b5563' }}>
              [SYSTEM SHUTDOWN]
            </div>
          </div>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="daily-report-button"
        >
          내일 다시 시작하기
        </button>
      </div>
    </div>
  );
}
