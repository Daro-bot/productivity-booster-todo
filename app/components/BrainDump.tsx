"use client";

import { useState } from "react";

interface BrainDumpProps {
  multiplyTask: string;
  onComplete: (tasks: string[]) => void;
  onGoBack: () => void;
}

export default function BrainDump({
  multiplyTask,
  onComplete,
  onGoBack,
}: BrainDumpProps) {
  const [tasks, setTasks] = useState<string[]>([multiplyTask]);
  const [input, setInput] = useState("");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setTasks([...tasks, input.trim()]);
      setInput("");
    }
  };

  const handleRemoveTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleComplete = () => {
    if (tasks.length > 0) {
      onComplete(tasks);
    }
  };

  return (
    <div className="brain-dump-container">
      <button onClick={onGoBack} className="back-button">
        ← 뒤로가기
      </button>
      <div className="brain-dump-content">
        <div className="brain-dump-header">
          <div className="brain-dump-badge">[ BRAIN DUMP ]</div>
          <h2 className="brain-dump-title">
            할 일로 산더미같이 가득 찬
            <br />
            생각을 여기에 비워내세요 🧠
          </h2>
          <p className="brain-dump-subtitle">
            오늘 해야 할 모든 일을 입력하세요! Enter로 추가할 수 있습니다.
          </p>
        </div>

        {/* 입력된 태스크 목록 */}
        <div className="brain-dump-tasks">
          {tasks.map((task, index) => (
            <div key={index} className="brain-dump-task">
              <div className="brain-dump-task-content">
                {index === 0 && (
                  <span className="brain-dump-task-icon">⭐️</span>
                )}
                <span
                  className={
                    index === 0
                      ? "brain-dump-task-text primary"
                      : "brain-dump-task-text"
                  }
                >
                  {task}
                </span>
              </div>
              {index !== 0 && (
                <button
                  onClick={() => handleRemoveTask(index)}
                  className="brain-dump-task-delete"
                  type="button"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        {/* 입력창 */}
        <form onSubmit={handleAddTask} className="brain-dump-input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="다음 할 일 입력... (예: 세무 신고, 릴스 편집)"
            className="brain-dump-input"
            autoFocus
          />
          <div className="brain-dump-input-hint" style={{ marginTop: '0.75rem', marginBottom: '0.75rem' }}>
            <b>👇🏻 모두 입력했으면 아래 버튼을 클릭해주세요 👇🏻</b>
          </div>
        </form>

        {/* 완료 버튼 */}
        <button
          onClick={handleComplete}
          disabled={tasks.length === 0}
          className="brain-dump-button"
          type="button"
        >
          다음 단계 넘어가기 (총 {tasks.length}개 업무)
        </button>
      </div>
    </div>
  );
}
