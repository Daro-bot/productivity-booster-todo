"use client";

import { useState } from "react";

interface TaskTriageProps {
  tasks: string[];
  onComplete: (multiplyTasks: string[], addTasks: string[]) => void;
  onGoBack: () => void;
}

export default function TaskTriage({
  tasks,
  onComplete,
  onGoBack,
}: TaskTriageProps) {
  const [multiplyTasks, setMultiplyTasks] = useState<string[]>([tasks[0]]);
  const [addTasks, setAddTasks] = useState<string[]>(tasks.slice(1));
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  const [dragSource, setDragSource] = useState<"multiply" | "add" | null>(null);

  const handleDragStart = (task: string, source: "multiply" | "add") => {
    setDraggedTask(task);
    setDragSource(source);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropMultiply = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedTask && dragSource === "add" && multiplyTasks.length < 2) {
      setMultiplyTasks([...multiplyTasks, draggedTask]);
      setAddTasks(addTasks.filter((t) => t !== draggedTask));
    }
    setDraggedTask(null);
    setDragSource(null);
  };

  const handleDropAdd = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedTask && dragSource === "multiply" && multiplyTasks.length > 1) {
      setAddTasks([...addTasks, draggedTask]);
      setMultiplyTasks(multiplyTasks.filter((t) => t !== draggedTask));
    }
    setDraggedTask(null);
    setDragSource(null);
  };

  const handleComplete = () => {
    onComplete(multiplyTasks, addTasks);
  };

  return (
    <div
      className="task-triage-container"
      style={{
        height: "100vh",
        overflowY: "scroll",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <button onClick={onGoBack} className="back-button">
        ← 뒤로가기
      </button>
      <div className="task-triage-content">
        <div className="task-triage-header">
          <div className="task-triage-badge">[ TASK TRIAGE ]</div>
          <h2 className="task-triage-title">업무 중요도를 분류해봐요!</h2>
          <p className="task-triage-subtitle">
            Drag & Drop 으로 곱하기 업무 or 더하기 업무로 할 일들을 분류하세요
          </p>
        </div>

        <div className="task-triage-zones">
          {/* 곱하기(Leverage) 존 */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDropMultiply}
            className="multiply-zone"
          >
            <div className="multiply-zone-header">
              <span className="multiply-zone-icon">⭐️</span>
              <h3 className="multiply-zone-title">곱하기/Leverage(최대 2개)</h3>
              <span className="multiply-zone-description">
                오늘 반드시 끝낼 핵심 업무
              </span>
            </div>
            <div className="multiply-zone-tasks">
              {multiplyTasks.map((task, index) => (
                <div
                  key={index}
                  draggable={multiplyTasks.length > 1}
                  onDragStart={() => handleDragStart(task, "multiply")}
                  className="multiply-task-card"
                >
                  {task}
                </div>
              ))}
              {multiplyTasks.length < 2 && (
                <div className="multiply-drop-placeholder">
                  추가로 중요 업무가 있다면, 여기로 드래그하세요 (
                  {2 - multiplyTasks.length}개 추가 가능)
                </div>
              )}
            </div>
          </div>

          {/* 더하기 존 - 초록색 */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDropAdd}
            className="add-zone"
          >
            <div className="add-zone-header">
              <span className="add-zone-icon">➕</span>
              <h3 className="add-zone-title">더하기/Maintenance</h3>
              <span className="add-zone-description">
                - 빠르게 처리할 단순 업무들
              </span>
            </div>
            <div className="add-zone-tasks">
              {addTasks.map((task, index) => (
                <div
                  key={index}
                  draggable
                  onDragStart={() => handleDragStart(task, "add")}
                  className="add-task-card"
                >
                  {task}
                </div>
              ))}
              {addTasks.length === 0 && (
                <div className="add-zone-empty">
                  모든 업무가 곱하기 존에 있습니다
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 업무 개시 버튼 */}
        <button onClick={handleComplete} className="start-operation-button">
          💫 오늘의 업무 시작하기!
        </button>
      </div>
    </div>
  );
}
