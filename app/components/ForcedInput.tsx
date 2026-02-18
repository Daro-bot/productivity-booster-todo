"use client";

import { useState } from "react";

interface ForcedInputProps {
  onComplete: (multiplyTask: string) => void;
}

export default function ForcedInput({ onComplete }: ForcedInputProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onComplete(input.trim());
    }
  };

  return (
    <div className="forced-input-container">
      {/* 상태 라인 */}
      <div className="forced-input-status">[ SYSTEM ACTIVE ]</div>

      {/* 메인 화면 */}
      <div className="forced-input-main">
        <h1 className="forced-input-title">대표님, 출근하셨습니까?</h1>

        <div className="forced-input-description">
          <p>
            우리 회사의 운명을 바꿀 <b>'곱하기(Leverage) 업무'</b> 딱 한 가지만
            적어보세요.
          </p>
          <p className="hint">오늘 가장 중요한 단 하나의 업무입니다.</p>
        </div>

        <form onSubmit={handleSubmit} className="forced-input-form">
          <label className="forced-input-label">[ LEVERAGE TASK INPUT ]</label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="예: 미국 수출 건 보고서 작성하기"
            className="forced-input-field"
            autoFocus
          />
          <div className="forced-input-hint">Enter를 눌러 시작하세요</div>
        </form>
      </div>

      {/* 통계 정보 */}
      <div className="forced-input-stats">
        <div className="forced-input-stats-item">
          DATE:{" "}
          <span className="forced-input-stats-value">
            {new Date().toISOString().split("T")[0].replace(/-/g, ".")}
          </span>
        </div>
        <div className="forced-input-stats-item">
          MODE: <span className="forced-input-stats-value">RUTHLESS</span>
        </div>
        <div className="forced-input-stats-item">
          STATUS: <span className="forced-input-stats-value">AWAITING</span>
        </div>
      </div>

      {/* 펄스 */}
      <div className="forced-input-pulse">
        <div className="pulse-dot" />
        <div className="pulse-text">SYSTEM ONLINE - AWAITING INPUT</div>
      </div>
    </div>
  );
}
