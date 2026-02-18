"use client";

import { useState, useEffect } from "react";

interface ExecutionModeProps {
  multiplyTasks: string[];
  addTasks: string[];
  onComplete: (
    deepWorkMinutes: number,
    frictionLevel: "low" | "medium" | "high",
    completedCount: number,
    totalCount: number,
  ) => void;
  onGoBack: () => void;
}

export default function ExecutionMode({
  multiplyTasks,
  addTasks,
  onComplete,
  onGoBack,
}: ExecutionModeProps) {
  const [frictionLevel, setFrictionLevel] = useState<
    "low" | "medium" | "high" | null
  >(null);
  const [showCountdown, setShowCountdown] = useState(false);
  const [countdown, setCountdown] = useState(300); // 5분 = 300초
  const [deepWorkSeconds, setDeepWorkSeconds] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);
  const [completedMultiplyTasks, setCompletedMultiplyTasks] = useState<Set<number>>(new Set());
  const [completedAddTasks, setCompletedAddTasks] = useState<Set<number>>(new Set());

  // 5분 카운트다운 (시작 저항 '상' 선택 시)
  useEffect(() => {
    if (showCountdown && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (showCountdown && countdown === 0) {
      setShowCountdown(false);
      setTimerStarted(true);
    }
  }, [showCountdown, countdown]);

  // 딥워크 타이머
  useEffect(() => {
    if (timerStarted) {
      const timer = setInterval(() => {
        setDeepWorkSeconds((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timerStarted]);

  const handleFrictionSelect = (level: "low" | "medium" | "high") => {
    setFrictionLevel(level);
    if (level === "high") {
      setShowCountdown(true);
    } else {
      setTimerStarted(true);
    }
  };

  const handleEndDay = () => {
    const minutes = Math.floor(deepWorkSeconds / 60);
    const completedCount = completedMultiplyTasks.size + completedAddTasks.size;
    const totalCount = multiplyTasks.length + addTasks.length;
    onComplete(minutes, frictionLevel || "medium", completedCount, totalCount);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const toggleMultiplyTask = (index: number) => {
    setCompletedMultiplyTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const toggleAddTask = (index: number) => {
    setCompletedAddTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div
      className="execution-mode-container"
      style={{
        height: '100vh',
        overflowY: 'scroll',
        overflowX: 'hidden',
        position: 'relative'
      }}
    >
      <button onClick={onGoBack} className="back-button">
        ← 뒤로가기
      </button>
      {/* 시작 저항 측정 */}
      {!timerStarted && !showCountdown && (
        <div className="execution-mode-content" style={{ textAlign: 'center', maxWidth: '48rem' }}>
          <div className="execution-mode-header">
            <div className="execution-mode-badge">
              [ START FRICTION MEASUREMENT ]
            </div>
            <h2 className="execution-mode-title">
              오늘의 레버리지 업무,
              <br />
              시작하기 얼마나 싫은가요?
            </h2>
            <p className="task-triage-subtitle" style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>
              내 마음 속 시작 저항을 측정합니다
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <button
              onClick={() => handleFrictionSelect("high")}
              className="execution-friction-button"
              style={{
                background: '#dc2626',
                padding: '2rem 3rem',
                fontSize: '1.25rem',
                borderRadius: '4px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#b91c1c'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#dc2626'}
            >
              😡 High - 정말 하기 싫음
            </button>
            <button
              onClick={() => handleFrictionSelect("medium")}
              className="execution-friction-button"
              style={{
                background: '#ea580c',
                padding: '2rem 3rem',
                fontSize: '1.25rem',
                borderRadius: '4px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#c2410c'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#ea580c'}
            >
              🤔 Middle - 조금 망설여지나 시작 가능
            </button>
            <button
              onClick={() => handleFrictionSelect("low")}
              className="execution-friction-button"
              style={{
                background: '#10b981',
                padding: '2rem 3rem',
                fontSize: '1.25rem',
                borderRadius: '4px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#059669'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#10b981'}
            >
              😎 Low - 바로 시작 가능
            </button>
          </div>
        </div>
      )}

      {/* 5분 강제 카운트다운 */}
      {showCountdown && (
        <div className="execution-mode-content" style={{ textAlign: 'center', maxWidth: '48rem' }}>
          <div className="execution-mode-header">
            <div className="execution-mode-badge">
              [ FORCED START ]
            </div>
            <h2 className="execution-mode-title" style={{ fontSize: '2rem' }}>
              지금 바로 시작해서 5분만 유지하면
              <br />이 저항감은 사라집니다.
            </h2>
          </div>
          <div style={{
            fontSize: '6rem',
            fontWeight: '900',
            color: 'var(--war-room-red)',
            marginBottom: '3rem',
            textShadow: '0 0 40px rgba(255, 59, 59, 0.6)'
          }}>
            {formatTime(countdown)}
          </div>
          <p className="task-triage-subtitle">
            카운트다운이 끝날 때 까지만 집중해보세요!
          </p>
        </div>
      )}

      {/* 실행 화면 */}
      {timerStarted && (
        <div className="execution-mode-content" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* 타이머 헤더 */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div>
              <div className="execution-mode-badge">
                [ DEEP WORK ]
              </div>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '900',
                color: 'var(--war-room-red)'
              }}>
                ⏱️ {formatTime(deepWorkSeconds)}
              </div>
            </div>
            <button
              onClick={handleEndDay}
              className="end-work-button"
            >
              ❤️ 퇴근하기 ❤️
            </button>
          </div>

          {/* 곱하기 업무 */}
          <div className="execution-tasks-section" style={{ flex: '4', marginBottom: '1rem' }}>
            <div style={{
              background: 'rgba(255, 59, 59, 0.1)',
              border: '3px solid var(--war-room-red)',
              padding: '1.5rem',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderRadius: '4px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>⭐️</span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: 'var(--war-room-red)' }}>
                  곱하기(Leverage) 업무
                </h3>
              </div>
              <div className="execution-multiply-tasks">
                {multiplyTasks.map((task, index) => (
                  <div key={index} style={{
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '0.5rem',
                    textDecoration: completedMultiplyTasks.has(index) ? 'line-through' : 'none',
                    opacity: completedMultiplyTasks.has(index) ? 0.5 : 1
                  }}>
                    <input
                      type="checkbox"
                      checked={completedMultiplyTasks.has(index)}
                      onChange={() => toggleMultiplyTask(index)}
                      style={{
                        width: '1.25rem',
                        height: '1.25rem',
                        cursor: 'pointer',
                        accentColor: 'var(--war-room-red)'
                      }}
                    />
                    {task}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 더하기 업무 - 초록색 */}
          <div style={{
            flex: '3',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '2px solid #10b981',
            padding: '1.5rem',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <span style={{ fontSize: '1.25rem' }}>➕</span>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: 'bold',
                color: '#10b981',
                margin: 0
              }}>
                더하기(Maintenance) 업무 ({addTasks.length}개)
              </h3>
            </div>
            <div className="execution-add-tasks">
              {addTasks.map((task, index) => (
                <div
                  key={index}
                  style={{
                    color: '#d1d5db',
                    padding: '0.75rem 0',
                    borderBottom: '1px solid #1f2937',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    textDecoration: completedAddTasks.has(index) ? 'line-through' : 'none',
                    opacity: completedAddTasks.has(index) ? 0.5 : 1,
                    fontSize: '0.875rem'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={completedAddTasks.has(index)}
                    onChange={() => toggleAddTask(index)}
                    style={{
                      width: '1rem',
                      height: '1rem',
                      cursor: 'pointer',
                      accentColor: '#10b981'
                    }}
                  />
                  {task}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
